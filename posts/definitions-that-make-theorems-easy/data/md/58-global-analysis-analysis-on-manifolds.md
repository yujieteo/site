### Differential forms unify all classical integral theorems into Stokes

**Remember:** Alternating k-linear fields on tangent spaces unify line, flux, and volume integrals under one Stokes theorem.

*Makes the theorem clean to state or prove.* Rank \#411. MSC 58A10 (Differential forms in global analysis), 26B20. arXiv math.DG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A smooth differential k-form assigns to each tangent space an alternating k-linear function, with smooth coefficients in every chart. So it is something that can be integrated over oriented k-dimensional pieces, and functions, line elements, flux elements and volume elements are all forms.

**Problem.** Let ω be a smooth compactly supported (n−1)-form on an oriented n-manifold Ω with boundary ∂Ω. Then the integral of ω over ∂Ω equals the integral of its exterior derivative dω over Ω.

**How the definition helps.** Because all the classical integrands are forms, one statement covers them all. The generalized Stokes theorem pairs a boundary integral with an integral of the exterior derivative, and forms of the right degrees recover each classical formula. The fundamental theorem of calculus, Green's theorem, the Kelvin–Stokes theorem and the divergence theorem are its cases in dimensions 1, 2 and 3.

**Wikipedia:** [Generalized Stokes theorem](https://en.wikipedia.org/wiki/Generalized_Stokes_theorem). It says: “is a statement about the integration of differential forms on manifolds, which both simplifies and generalizes several theorems from vector calculus.”

**Sources:** none listed.

### Tangent vectors as derivations give the chain rule without charts

**Remember:** A tangent vector at x is a derivation D: C∞(M) → ℝ obeying the product rule, so pushforward is composition.

*True by definition. Confidence: medium.* Rank \#330. MSC 58A05 (Differentiable manifolds, foundations), 57R35. arXiv math.DG. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A tangent vector at x is a derivation at x: an ℝ-linear map D: C∞(M) → ℝ that obeys the product rule D(fg) = g(x)D(f) + f(x)D(g).

**Problem.** Define the differential of a smooth map φ by dφₓ(D)(f) = D(f ∘ φ). Then the chain rule d(ψ ∘ φ)ₓ = dψ\_φ(x) ∘ dφₓ holds.

**How the definition helps.** Both sides, applied to D and tested on f, equal D(f ∘ ψ ∘ φ), by associativity of composition.

**Wikipedia:** [Tangent space](https://en.wikipedia.org/wiki/Tangent_space). It says: “While the definition via the velocity of curves is intuitively the simplest, it is also the most cumbersome to work with.”

**Sources:** none listed.

### One exterior derivative explains two zero identities

**Remember:** The single exterior derivative d encodes grad, curl, and div, so d² = 0 proves curl(grad) = 0 and div(curl) = 0.

*True by definition.* Rank \#702. MSC 58A10 (Differential forms in global analysis). arXiv math.DG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The exterior derivative d sends forms of degree k to forms of degree k + 1. In ℝ³ the forms of degrees 0 to 3 are functions, dot-product forms v ↦ F · v, flux forms (u,v) ↦ det(F,u,v), and multiples of the volume form. On them d acts as gradient, then curl, then divergence.

**Problem.** In ℝ³, the curl of a smooth gradient is zero. The divergence of the curl of a smooth vector field is also zero.

**How the definition helps.** Both identities say that applying d twice gives zero. That holds because equal mixed partial derivatives cancel in pairs.

**Paper or page:** [Curl of Gradient is Zero](https://proofwiki.org/wiki/Curl_of_Gradient_is_Zero), [Divergence of Curl is Zero](https://proofwiki.org/wiki/Divergence_of_Curl_is_Zero). It says: “curl grad U = 𝟎”

**Sources:**

- [Michael Spivak, Calculus on Manifolds (1965), Chapter 5, The Classical Theorems](https://web.math.ucsb.edu/~bigelow/books/spivak.pdf)

### de Rham cohomology turns obstructions to exactness into topology

**Remember:** Quotienting closed forms (dω = 0) by exact forms (ω = dη) detects global holes via path and surface integrals.

*True by definition.* Rank \#1064. MSC 58A12 (de Rham theory in global analysis), 58A10. arXiv math.DG, math.AT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let M be a smooth manifold. The exterior derivative d sends k-forms to (k + 1)-forms, and d ∘ d = 0. A k-form ω is closed if dω = 0. It is exact if ω = dη for some (k − 1)-form η. Every exact form is closed. The k-th de Rham cohomology Hᵏ(M) is the real vector space of closed k-forms modulo the exact k-forms.

**Problem.** On the plane without the origin, the 1-form ω = (x dy − y dx)/(x² + y²) is closed and not exact. So the first de Rham cohomology of the punctured plane is not zero. In fact it has dimension 1, and the class of ω spans it.

**How the definition helps.** The definition turns a fact of calculus into a nonzero class, and one integral proves it. A direct computation gives dω = 0. On the unit circle x = cos t, y = sin t, the form ω is dt, so its integral around the circle is 2π. The integral of an exact form df around a closed curve is 0, by the fundamental theorem of calculus. So ω is not exact. On the right half-plane, ω is the differential of the polar angle arctan(y/x). But no angle function is continuous on the whole punctured plane. The dimension 1 takes more work: a closed 1-form whose integral around the circle is 0 is exact.

**Wikipedia:** [Closed and exact differential forms](https://en.wikipedia.org/wiki/Closed_and_exact_differential_forms). It says: “A simple example of a form that is closed but not exact is the 1-form dθ given by the derivative of argument on the punctured plane ℝ²∖{0}. … The form dθ generates the de Rham cohomology group H¹<sub>dR</sub>(ℝ²∖{0}) ≅ ℝ, meaning that any closed form ω is the sum of an exact form df and a multiple of dθ”

**Sources:**

- [R. Bott and L. W. Tu, Differential Forms in Algebraic Topology, Graduate Texts in Mathematics, Springer, 1982](https://doi.org/10.1007/978-1-4757-3951-0)

### Hausdorff and paracompact manifolds admit partitions of unity

**Remember:** Requiring Hausdorff and paracompact topology guarantees smooth partitions of unity to glue local data globally.

*Rules out counterexamples. Confidence: medium.* Rank \#703. MSC 58A05 (Differentiable manifolds, foundations), 54D20. arXiv math.DG, math.GT. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Here a manifold is a space locally homeomorphic to ℝⁿ with two extra conditions. It is Hausdorff, so distinct points have disjoint neighborhoods, and paracompact, so every open cover has a locally finite open refinement.

**Problem.** Every open cover of a smooth manifold admits a subordinate smooth partition of unity. Its nonnegative functions have locally finite supports, each inside a cover member, and sum to one.

**How the definition helps.** These two conditions give a locally finite refinement by coordinate balls whose shrunken versions still cover. Put a smooth bump on each shrunken ball and divide by the sum, which is finite and positive everywhere. The line with two origins is not Hausdorff, and there the cover by its two copies of ℝ has no partition of unity.

**nLab:** [topological manifold](https://ncatlab.org/nlab/show/topological+manifold), [partition of unity](https://ncatlab.org/nlab/show/partition+of+unity), [line with two origins](https://ncatlab.org/nlab/show/line+with+two+origins). It says: “Paracompact smooth manifolds admit locally finite smooth partitions of unity subordinate to any open cover”

**Sources:**

- [Ryszard Engelking, General Topology, Sigma Series in Pure Mathematics 6, Heldermann (1989), Chapter 5 (paracompact spaces)](https://www.heldermann.de/SSPM/SSPM06/sspm06.htm)

### Cartan's magic formula makes flows act trivially on cohomology

**Remember:** With interior contraction ι<sub>X</sub>, Cartan's formula ℒ<sub>X</sub> = dι<sub>X</sub> + ι<sub>Xd</sub> makes Lie derivatives exact on closed forms.

*True by definition.* Rank \#1418. MSC 58A10 (Differential forms in global analysis), 58A12. arXiv math.DG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The interior product ι<sub>X</sub> ω of a k-form ω with a vector field X is the (k − 1)-form inserting X into the first slot of ω. Cartan's magic formula expresses the Lie derivative as the graded anticommutator ℒ<sub>X</sub> = d ι<sub>X</sub> + ι<sub>X</sub> d.

**Problem.** For any vector field X, ℒ<sub>X</sub> commutes with d, and every flow of diffeomorphisms isotopic to the identity acts as the identity on de Rham cohomology.

**How the definition helps.** Because d² = 0, applying d on either side of ℒ<sub>X</sub> = dι<sub>X</sub> + ι<sub>Xd</sub> yields dι<sub>Xd</sub>, proving dℒ<sub>X</sub> = ℒ<sub>Xd</sub> in one line. On a closed form (dω = 0), ℒ<sub>X</sub> ω = d(ι<sub>X</sub> ω) is exact, so integrating along a flow shifts ω only by an exact form.

**Wikipedia:** [Interior product](https://en.wikipedia.org/wiki/Interior_product). It says: “The interior product relates the exterior derivative and Lie derivative of differential forms by the Cartan formula (also known as the Cartan identity or Cartan homotopy formula): ... where the anticommutator was used.”

**Sources:**

- Raoul Bott and Loring W. Tu, Differential Forms in Algebraic Topology (1982)
- John M. Lee, Introduction to Smooth Manifolds, 2nd ed. (2013), Ch. 14

### A nowhere-zero top form gives a global test for orientability

**Remember:** A manifold is orientable iff it admits a nowhere-zero top n-form declaring which tangent bases are positive.

*True by definition.* Rank \#460. MSC 58A10 (Differential forms in global analysis). arXiv math.DG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A volume form on an n-dimensional manifold is a smooth n-form that is nonzero at every point. Declare an ordered tangent basis positive when the form evaluates to a positive number on it.

**Problem.** A positive-dimensional smooth manifold is orientable exactly when it has a volume form. On a connected orientable manifold, the volume form and its negative give the two orientations.

**How the definition helps.** The volume form gives every ordered tangent basis a sign at once, so no chart-by-chart sign choices are needed. Conversely, an orientation gives local positive volume forms, which smooth weights summing to one glue into a global one. On a connected manifold, the ratio of two volume forms is continuous and never zero, so it has one sign.

**nLab:** [volume form](https://ncatlab.org/nlab/show/volume+form). It says: “A volume form defines an orientation on X, the one relative to which it is positive definite.”

**Sources:** none listed.

### Cotangent vectors as I/I² make the product rule automatic

**Remember:** Defining T\*ₓM = Iₓ/Iₓ² kills quadratic remainders, making d(fg) = f(x)dg + g(x)df immediate.

*True by definition. Confidence: medium.* Rank \#704. MSC 58A05 (Differentiable manifolds, foundations), 14A15. arXiv math.DG, math.AG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The cotangent space at x is Iₓ/Iₓ², the smooth functions vanishing at x modulo sums of products of two such functions. The differential df is the class of f − f(x), so it keeps the first-order part of f and drops all second-order terms.

**Problem.** At each point x, the differential satisfies the product rule d(fg) = f(x) dg + g(x) df.

**How the definition helps.** The product rule follows from fg − f(x)g(x) = f(x)(g − g(x)) + g(x)(f − f(x)) + (f − f(x))(g − g(x)). The last term lies in Iₓ², so it vanishes in the quotient. The hard part is the isomorphism with the dual of the tangent space, which needs Hadamard's lemma.

**Wikipedia:** [Cotangent space](https://en.wikipedia.org/wiki/Cotangent_space). It says: “the cotangent space can be defined as the quotient space T\*ₓM = Iₓ/Iₓ² by showing that the two spaces are isomorphic to each other.”

**Sources:** none listed.

### A radial homotopy integral proves the Poincaré lemma directly

**Remember:** Integrating a pullback along radial segments gives K with dK + Kd = id, making closed forms exact on star sets.

*True by definition.* Rank \#4992. MSC 58A10 (Differential forms in global analysis). arXiv math.DG. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** An open set in ℝⁿ is star-shaped about a if it contains the segment from a to each of its points. The radial homotopy operator K acts on a form ω on such a set. It pulls ω back along H(t,x) = a + t(x − a), inserts the time direction first, and integrates over t from 0 to 1.

**Problem.** Let ω be a smooth form of positive degree on an open set that is star-shaped about a. If ω is closed, meaning dω = 0, then d(Kω) = ω for the radial homotopy operator K.

**How the definition helps.** The homotopy formula gives dK + Kd = (pullback at time 1) − (pullback at time 0), by the fundamental theorem of calculus. At time 1 the map is the identity, and at time 0 it is constant, which kills every form of positive degree. So for closed ω, d(Kω) = ω, and Kω is an explicit primitive.

**nLab:** [Poincaré lemma](https://ncatlab.org/nlab/show/Poincar%C3%A9+lemma). It says: “an explicit formula for a form λ with dλ = ω is given by”

**Sources:** none listed.

### Outward normals orient manifold boundaries without choosing a metric

**Remember:** Prepending any outward vector to a boundary basis defines boundary orientation, making Stokes metric-free.

*True by definition.* Rank \#3527. MSC 58A05 (Differentiable manifolds, foundations), 57R19. arXiv math.DG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An orientation consistently picks out the positive ordered bases of each tangent space. An outward vector at a boundary point has negative last coordinate in a half-space chart. A boundary basis is positive when putting an outward vector in front of it gives a positive basis of the manifold.

**Problem.** An oriented smooth manifold of dimension at least two induces an orientation on its boundary. This orientation does not depend on a metric or on the choice of outward vector.

**How the definition helps.** Any two outward vectors differ by a positive scale and a boundary tangent vector, and neither changes the sign of the determinant. So no metric or perpendicular unit vector is needed. Half-space charts give smooth local outward vectors, so the signs fit together into an orientation.

**nLab:** [orientation](https://ncatlab.org/nlab/show/orientation). It says: “two bases are considered equivalent if the transformation matrix from one to the other has positive determinant”

**Sources:**

- [John Milnor, Topology from the Differentiable Viewpoint](https://people.dm.unipi.it/benedett/MILNOR-TDVPOINT.pdf)

### Half-space charts give the boundary its own smooth structure

**Remember:** Using half-space charts whose overlaps extend smoothly makes the boundary a smooth (n−1)-manifold automatically.

*True by definition.* Rank \#1179. MSC 58A05 (Differentiable manifolds, foundations), 57R40. arXiv math.DG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A smooth manifold with boundary has charts onto open subsets of the closed half-space, where the last coordinate is at least zero. Chart changes must extend smoothly to open sets of ℝⁿ. Its boundary is the set of points that charts send to the flat face, where the last coordinate is zero.

**Problem.** The nonempty boundary of a smooth n-dimensional manifold with boundary is a smooth manifold of dimension n − 1 without boundary.

**How the definition helps.** Restricting each half-space chart to the flat face gives a chart of the boundary into ℝⁿ⁻¹. The inverse function theorem stops a chart change from sending an interior point to the face, so chart changes map the face to the face. The restricted changes are restrictions of smooth maps, so they are smooth.

**nLab:** [manifold with boundary](https://ncatlab.org/nlab/show/manifold+with+boundary). It says: “A manifold with boundary is a topological space that is locally isomorphic either to an ℝⁿ or to a half-space”

**Sources:**

- [John Milnor, Topology from the Differentiable Viewpoint](https://people.dm.unipi.it/benedett/MILNOR-TDVPOINT.pdf)

### Second countability lets smooth function algebras determine manifold maps

**Remember:** Requiring a countable basis lets partitions of unity separate points, so ℝ-algebra maps C∞(N) → C∞(M) come from maps.

*Rules out counterexamples.* Rank \#4599. MSC 58A05 (Differentiable manifolds, foundations), 54D70, 26E10. arXiv math.DG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A smooth manifold is second countable if its topology has a countable base. Here every manifold is finite-dimensional, Hausdorff and second countable.

**Problem.** For finite-dimensional Hausdorff second-countable smooth manifolds M and N, every unital ℝ-algebra map C∞(N) → C∞(M) is pullback along a unique smooth map M → N.

**How the definition helps.** With a countable base, every unital algebra map C∞(N) → ℝ is evaluation at a unique point of N, by Milnor's exercise. So each point evaluation on M, composed with the given algebra map, is evaluation at one point of N, which defines the map M → N. Coordinate functions localized by bump functions show that this map is smooth. The countable base excludes a discrete manifold of measurable cardinality, where a countably complete nonprincipal ultrafilter gives a unital algebra map to ℝ that is no point evaluation.

**nLab:** [embedding of smooth manifolds into formal duals of R-algebras](https://ncatlab.org/nlab/show/embedding+of+smooth+manifolds+into+formal+duals+of+R-algebras), [topological manifold](https://ncatlab.org/nlab/show/topological+manifold). It says: “If one drops the second countability assumption on manifolds, allowing sets of connected components to have the cardinality of a measurable cardinal”

**Sources:**

- [John Milnor, James Stasheff, Characteristic Classes, Problem 1-C, Annals of Mathematics Studies 76, Princeton University Press (1974)](https://doi.org/10.1515/9781400881826)
- [Eduardo Dubuc, Sur les modèles de la géométrie différentielle synthétique, Cahiers de Topologie et Géométrie Différentielle Catégoriques 20 (1979) 231–279, Prop. 0.7](http://www.numdam.org/item?id=CTGDC_1979__20_3_231_0)

### Transversality makes intersections smooth and stable

**Remember:** Map f is transverse to submanifold Z if im(df) + TZ spans TN, making f⁻¹(Z) a smooth submanifold.

*Makes the theorem clean to state or prove.* Rank \#1180. MSC 58C25 (Differentiable maps on manifolds), 57R40. arXiv math.DG, math.GT. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A smooth map f: M → N is transverse to a submanifold Z ⊂ N if dfₓ(TₓM) + T<sub>f(x)</sub>Z = T<sub>f(x)</sub>N at every x ∈ f⁻¹(Z). Two submanifolds meet transversely when their tangent spaces span the ambient tangent space at every intersection point.

**Problem.** If f: M → N is transverse to an embedded submanifold Z ⊂ N, then f⁻¹(Z) is a smooth embedded submanifold of M of the same codimension as Z, and transversality is open and dense under perturbation.

**How the definition helps.** Composing f locally with defining equations of Z turns transversality into y = 0 being a regular value, so the preimage theorem applies immediately. Because surjectivity of linear maps is an open condition, transverse intersections persist under small perturbations and Sard's theorem makes them generic.

**Wikipedia:** [Transversality](https://en.wikipedia.org/wiki/Transversality). It says: “Two submanifolds of a given finite-dimensional smooth manifold are said to intersect transversally if at every point of intersection, their separate tangent spaces at that point together generate the tangent space of the ambient manifold at that point.”

**Sources:**

- Victor Guillemin and Alan Pollack, Differential Topology (1974), Ch. 1
- Morris W. Hirsch, Differential Topology (1976), Ch. 3

### An invertible differential forces a smooth map to be a local diffeomorphism

**Remember:** When df<sub>p</sub> is an invertible linear map, Banach contraction on x − df<sub>p</sub>⁻¹(f(x) − y) builds a smooth local inverse.

*Makes the theorem clean to state or prove.* Rank \#360. MSC 58C15 (Implicit function theorems; global Newton methods on manifolds), 26B10. arXiv math.CA, math.DG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A C¹ map f: M → N between manifolds (or Banach spaces) is locally invertible at p if an open neighborhood of p maps diffeomorphically onto an open neighborhood of f(p).

**Problem.** The inverse function theorem guarantees that if df<sub>p</sub> is a linear isomorphism (with bounded inverse in Banach spaces), then f is a local Cᵏ diffeomorphism near p with d(f⁻¹)<sub>f(p)</sub> = (df<sub>p</sub>)⁻¹.

**How the definition helps.** Invertibility of df<sub>p</sub> turns solving f(x) = y into finding a fixed point of x ↦ x − df<sub>p</sub>⁻¹(f(x) − y), which is a strict contraction on a small ball by continuity of df. The hard work is bootstrapping continuity of the inverse to Cᵏ regularity via the Neumann series for nearby linear operators.

**Wikipedia:** [Inverse function theorem](https://en.wikipedia.org/wiki/Inverse_function_theorem). It says: “In mathematical analysis, the inverse function theorem gives sufficient conditions for a function to have an inverse function. The essential idea is that if the best linear approximation to the function at a point is invertible, then with sufficient regularity assumptions, the function should also be invertible near that point.”

**Sources:**

- M. Spivak, Calculus on Manifolds (1965)

### Signed cube faces reduce Stokes' theorem to one variable at a time

**Remember:** Alternating face signs (−1)ⁱ⁻¹ on cubes reduce Stokes' theorem directly to Fubini and one-variable FTC.

*True by definition.* Rank \#1181. MSC 58C35 (Integration on manifolds; measures on manifolds), 58A10. arXiv math.DG. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The boundary of a k-cube is the signed sum of its faces, each parametrized by the other coordinates in order. In direction i, the upper face gets sign (−1)ⁱ⁻¹ and the lower face the opposite sign. The exterior derivative is written d(f dx<sub>I</sub>) = df ∧ dx<sub>I</sub>, with the differential in front.

**Problem.** Let c be a smooth parametrized cube of dimension k, and let α be a smooth form of degree k − 1. The integral of dα over c equals the integral of α over its signed boundary.

**How the definition helps.** In α, only the term missing dxᵢ survives on the two faces in direction i, since the others contain the fixed coordinate’s differential. Fubini’s theorem and the fundamental theorem of calculus in xᵢ give the upper value minus the lower value, with sign (−1)ⁱ⁻¹ on both sides. Pullback commutes with d, so the calculation carries over to a parametrized cube.

**Paper or page:** [Diffgeo: Stokes](https://venhance.github.io/napkin/Napkin.pdf). It says: “∫₍c₎ dα = ∫₍∂c₎ α.”

**Sources:**

- [Michael Spivak, Calculus on Manifolds (1965), Theorem 4-13](https://web.math.ucsb.edu/~bigelow/books/spivak.pdf)

### Surjective differentials straighten maps locally into coordinate projections

**Remember:** A surjective differential straightens f locally into (x₁,…,x<sub>m</sub>) ↦ (x₁,…,x<sub>n</sub>), making fibers smooth manifolds.

*Makes the theorem clean to state or prove.* Rank \#1182. MSC 58C25 (Differentiable maps on manifolds), 57R35. arXiv math.DG, math.GT. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A smooth map f: M → N is a submersion if its differential df<sub>p</sub>: T<sub>p</sub> M → T<sub>f(p)</sub> N is surjective at every point p ∈ M.

**Problem.** Every submersion is locally a coordinate projection in suitable charts, is an open map, and every fiber f⁻¹(q) (and every regular level set) is an embedded smooth submanifold of codimension dim N.

**How the definition helps.** Complementing a surjective differential with extra coordinate functions creates a square invertible differential, so the inverse function theorem immediately turns f into a linear projection. The hard work is the inverse function theorem itself and showing regular values are generic via Sard's theorem.

**Wikipedia:** [Submersion (mathematics)](https://en.wikipedia.org/wiki/Submersion_%28mathematics%29). It says: “In mathematics, a submersion is a differentiable map between differentiable manifolds whose differential pushforward is everywhere surjective. It is a basic concept in differential topology, dual to that of an immersion.”

**Sources:**

- V. Guillemin &amp; A. Pollack, Differential Topology (1974)

### Injective differentials guarantee every immersion is locally an embedding

**Remember:** An injective differential lets the inverse function theorem straighten f locally into (x₁,…,x<sub>m</sub>) ↦ (x₁,…,x<sub>m</sub>, 0,…,0).

*Makes the theorem clean to state or prove.* Rank \#1708. MSC 58C25 (Differentiable maps on manifolds), 57R42. arXiv math.DG, math.GT. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A smooth map f: M → N is an immersion if its differential df<sub>p</sub>: T<sub>p</sub> M → T<sub>f(p)</sub> N is injective at every point p ∈ M.

**Problem.** Every immersion looks locally like the canonical coordinate inclusion ℝᵐ ↪︎ ℝⁿ in suitable charts, and an injective proper immersion is automatically a global smooth embedding.

**How the definition helps.** Extending df<sub>p</sub> by transverse target coordinates produces an invertible map so the inverse function theorem flattens f locally into a linear inclusion. The hard work in global differential topology is ruling out self-intersections and non-closed images to upgrade immersions to embeddings.

**Wikipedia:** [Immersion (mathematics)](https://en.wikipedia.org/wiki/Immersion_%28mathematics%29). It says: “In mathematics, an immersion is a differentiable function between differentiable manifolds whose differential pushforward is everywhere injective. Equivalently, f is an immersion if its derivative has constant rank equal to the dimension of M: rank Dpf=dim M. The function f itself need not be injective, only its derivative must be.”

**Sources:**

- M. W. Hirsch, Differential Topology (1976)

### Hadamard's lemma factors smooth functions vanishing at a point into coordinates

**Remember:** Integrating d/dt f(tx) from 0 to 1 writes f(x) = f(0) + ∑ x<sub>i</sub> g<sub>i</sub>(x) smoothly, proving derivations are tangent vectors.

*True by definition.* Rank \#4993. MSC 58C05 (Real-valued functions on manifolds), 58A05. arXiv math.DG, math.CA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Hadamard's lemma writes any smooth function f on a star-shaped neighborhood of 0 in ℝⁿ as f(x) = f(0) + ∑ x<sub>i</sub> g<sub>i</sub>(x), where g<sub>i</sub>(x) = ∫<sub>0</sub><sup>1</sup> (∂<sub>i</sub> f)(tx) dt are explicit smooth functions with g<sub>i</sub>(0) = ∂<sub>i</sub> f(0).

**Problem.** Every point derivation on C∞(ℝⁿ) is a linear combination of partial derivatives ∂/∂x<sub>i</sub>, identifying algebraic derivations with geometric tangent spaces.

**How the definition helps.** Applying the fundamental theorem of calculus along radial rays produces explicit smooth factors g<sub>i</sub>, so the Leibniz rule kills every x<sub>i</sub>(g<sub>i</sub> − g<sub>i</sub>(0)) term at 0 immediately. Note that the smooth integral trick fails for finite Cᵏ regularity, where one derivative is lost.

**Wikipedia:** [Hadamard's lemma](https://en.wikipedia.org/wiki/Hadamard%27s_lemma). It says: “In mathematics, Hadamard's lemma, named after Jacques Hadamard, is essentially a first-order form of Taylor's theorem, in which we can express a smooth, real-valued function exactly in a convenient manner.”

**Sources:**

- J. M. Lee, Introduction to Smooth Manifolds (2nd ed., 2013)

### Chart-by-chart null sets make Sard's theorem metric-free

**Remember:** A set on a manifold is null if every chart maps it to a Lebesgue-null set, making measure zero coordinate-free.

*Rules out counterexamples. Confidence: medium.* Rank \#5838. MSC 58C35 (Integration on manifolds; measures on manifolds), 58C25. arXiv math.DG, math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In a smooth n-manifold, a set A is null if every chart sends its part in the chart domain to a Lebesgue-null set in ℝⁿ. A is full if its complement is null.

**Problem.** On a smooth manifold, a set that is null in the charts of one atlas covering it is null in every chart. So null and full sets, and 'almost everywhere', make sense without a chosen measure.

**How the definition helps.** Smooth coordinate changes are locally Lipschitz, so they send null sets to null sets. Each chart domain is second countable, so countably many atlas overlaps cover it, and a countable union of null sets is null. Smoothness matters: a homeomorphism can send a null set to a set of positive measure.

**nLab:** [null subset](https://ncatlab.org/nlab/show/null+subset). It says: “If A is covered by an atlas (φᵢ: Uᵢ → X)ᵢ, then A is null or full as soon as φᵢ\*(A) is null/full in Uᵢ for every index i. … This fact depends on the smoothness and fails for topological manifolds.”

**Sources:**

- [John M. Lee, Introduction to Smooth Manifolds, 2nd ed., Graduate Texts in Mathematics 218, Springer (2013), Chapter 6](https://doi.org/10.1007/978-1-4419-9982-5)

### Densities integrate on any manifold with no orientation needed

**Remember:** A top density transforms by \|det J\| across charts, matching change of variables without needing an orientation.

*Rules out counterexamples.* Rank \#6808. MSC 58C35 (Integration on manifolds; measures on manifolds), 58A10. arXiv math.DG. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A top-degree pseudoform gives a coefficient ρₓ in each coordinate chart x. On overlaps with coordinates y it changes by the absolute Jacobian, ρᵧ(y) = ρₓ(x(y)) \|det(∂x/∂y)\|, which is exactly the factor in the change-of-variables formula.

**Problem.** On any smooth n-manifold, chart integration of an absolutely integrable continuous n-pseudoform is independent of the charts and partition of unity. The integral is linear.

**How the definition helps.** The absolute Jacobian is exactly the change-of-variables factor, even for a chart that reverses orientation, so the chart integrals agree. A common refinement compares two partitions of unity, and linearity follows from linearity of ordinary integrals.

**nLab:** [pseudoform](https://ncatlab.org/nlab/show/pseudoform), [integration of differential forms](https://ncatlab.org/nlab/show/integration+of+differential+forms), [volume form](https://ncatlab.org/nlab/show/volume+form). It says: “For a top-dimension pseudoform, this has the effect that at any given point, the form has a consistent sign regardless of the orientation of the coordinates.”

**Sources:**

- [Raoul Bott, Loring W. Tu, Differential Forms in Algebraic Topology, Graduate Texts in Mathematics 82, Springer (1982)](https://doi.org/10.1007/978-1-4757-3951-0)

### The first variation turns action extrema into Euler–Lagrange PDEs

**Remember:** Testing an action integral against compactly supported variations integrates by parts into a local PDE.

*True by definition.* Rank \#705. MSC 58E30 (Variational principles in infinite-dimensional spaces), 49S05, 70S05. arXiv math.DG, math-ph. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** For an action functional J\[u\] = ∫ L(x, u, Du) dx, its first variation at u in direction η is δJ\[u\](η) = d/dε\|<sub>ε=0</sub> J\[u + εη\]. A critical point satisfies δJ\[u\](η) = 0 for all smooth compactly supported test variations η.

**Problem.** Every smooth critical point of J\[u\] = ∫ L(x, u, Du) dx solves the local Euler–Lagrange equation ∂L/∂u − div(∂L/∂Du) = 0.

**How the definition helps.** Integrating the Dη term by parts moves the derivative off η, while compact support kills the boundary term. Because the remaining integral vanishes against every smooth test function η, the fundamental lemma of the calculus of variations forces the integrand to vanish pointwise.

**Wikipedia:** [Functional derivative](https://en.wikipedia.org/wiki/Functional_derivative). It says: “If a function f is varied by adding to it another function δf that is arbitrarily small, and the resulting integrand is expanded in powers of δf, the coefficient of δf in the first order term is called the functional derivative.”

**Sources:**

- I. M. Gelfand and S. V. Fomin, Calculus of Variations (1963)
- Jürgen Jost and Xianqing Li-Jost, Calculus of Variations (1998)

### Non-dominance defines multiobjective optimality without arbitrary scalar weights

**Remember:** Calling a state Pareto efficient if no goal improves without hurting another defines multiobjective optima intrinsically.

*True by definition.* Rank \#5393. MSC 58E17 (Multiobjective variational problems, Pareto optimality, applications to economics, etc.), 90C29. arXiv math.OC. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** In a multiobjective problem minimizing F = (f₁,…,f<sub>k</sub>) on a feasible set X, a point x\* ∈ X is Pareto efficient (on the Pareto frontier) if no x ∈ X satisfies f<sub>i</sub>(x) ≤ f<sub>i</sub>(x\*) for all i with at least one strict inequality.

**Problem.** In economics and vector optimization, competitive equilibria are Pareto efficient (First Welfare Theorem), and every Pareto optimum of a smooth problem satisfies a weighted Lagrange-multiplier condition ∑ λ<sub>i</sub> df<sub>i</sub>(x\*) = 0.

**How the definition helps.** Replacing a single real objective by the componentwise partial order defines optimality without choosing subjective exchange rates between goals, while keeping a clean cone-separation test at optimal points. The hard work is separating the attainable objective cone from the negative orthant in infinite dimensions.

**Wikipedia:** [Pareto frontier](https://en.wikipedia.org/wiki/Pareto_frontier). It says: “In multi-objective optimization, the Pareto frontier (also called the Pareto front, Pareto set, Pareto boundary or Pareto curve) is the set of all Pareto efficient solutions. That is to say, the frontier is the set of choices where it is impossible to choose another option that is better in some way without being worse in another.”

**Sources:**

- M. Ehrgott, Multicriteria Optimization (2nd ed., 2005)

### The Faraday 2-form collapses all four Maxwell equations into dF = 0 and d\*F = J

**Remember:** Packaging E and B as a spacetime 2-form F collapses Maxwell's PDEs to dF = 0, d\*F = J, making conservation d² = 0.

*Makes the theorem clean to state or prove.* Rank \#2708. MSC 58J90 (Applications of PDEs on manifolds), 78A25, 58A10. arXiv math-ph, math.DG. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** On a 4-dimensional Lorentzian spacetime, the Faraday 2-form F assembles the electric and magnetic fields into a single antisymmetric 2-form, and the current 3-form J encodes charge and current density.

**Problem.** All four Maxwell equations collapse into two coordinate-free equations dF = 0 and d\*F = J, immediately proving Lorentz covariance, local existence of a gauge potential F = dA by the Poincaré lemma, and charge conservation dJ = d²(\*F) = 0.

**How the definition helps.** Packaging fields into differential forms lets the metric-free identity d² = 0 deliver gauge potentials and continuity equations in one stroke. Solving the inhomogeneous wave system in curved spacetimes still requires hyperbolic PDE estimates.

**Wikipedia:** [Mathematical descriptions of the electromagnetic field](https://en.wikipedia.org/wiki/Mathematical_descriptions_of_the_electromagnetic_field). It says: “Maxwell's equations simplify considerably once the language of differential geometry and differential forms is used. The electric and magnetic fields are now jointly described by a 2-form F in a 4-dimensional spacetime manifold.”

**Sources:**

- C. W. Misner, K. S. Thorne &amp; J. A. Wheeler, Gravitation (1973)

### Nondegenerate Hessians reduce critical points to quadratic handle attachments

**Remember:** An invertible Hessian puts f locally in signed-squares form (Morse lemma), making sublevel crossings attach index-λ handles.

*Makes the theorem clean to state or prove.* Rank \#1183. MSC 58K05 (Critical points of functions and mappings on manifolds), 57R70. arXiv math.GT, math.DG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A critical point p of a smooth function f: M → ℝ is nondegenerate if its Hessian matrix (∂²f/∂x<sub>i</sub>∂x<sub>j</sub>)(p) is invertible; its Morse index λ is the dimension of the maximal subspace on which the Hessian is negative definite.

**Problem.** Near a nondegenerate critical point of index λ, smooth coordinates write f(x) = f(p) − x<sub>1</sub>² − ⋯ − x\_λ² + x<sub>λ+1</sub>² + ⋯ + x<sub>n</sub>² (Morse lemma), so crossing that critical value changes the sublevel set's homotopy type by attaching a single λ-cell.

**How the definition helps.** Excluding zero Hessian eigenvalues eliminates higher-order degeneracy like x³ so a smooth change of coordinates absorbs all remainder terms into pure squares. Global CW decompositions and Morse inequalities then assemble handle by handle from gradient flows.

**Wikipedia:** [Morse theory](https://en.wikipedia.org/wiki/Morse_theory). It says: “the index of a non-degenerate critical point p of f is the dimension of the largest subspace of the tangent space to M at p on which the Hessian of f is negative definite... Morse theory allows one to find CW structures and handle decompositions on manifolds and to obtain substantial information about their homology.”

**Sources:**

- J. Milnor, Morse Theory (1963)

### Local vector-field zero indices sum over a closed manifold to χ(M)

**Remember:** Defining a zero's index as the degree of v/‖v‖ on a small sphere makes the index sum equal χ(M) for every vector field.

*Makes the theorem clean to state or prove.* Rank \#862. MSC 58K45 (Singularities of vector fields, topological aspects), 57R25, 55M25. arXiv math.GT, math.DG. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** At an isolated zero p of a continuous vector field v on an n-manifold M, the local Poincaré–Hopf index ind<sub>p</sub>(v) ∈ ℤ is the Brouwer degree of the normalized Gauss map x ↦ v(x)/‖v(x)‖ from a small coordinate sphere around p to S<sup>n−1</sup>.

**Problem.** On any compact manifold M (with v pointing outward on ∂M), the sum of indices over all isolated zeros of v equals the Euler characteristic χ(M) regardless of v; in particular, every continuous vector field on an even-dimensional sphere S<sup>2k</sup> must vanish somewhere.

**How the definition helps.** Because Brouwer degree is homotopy-invariant, any two vector fields have the same total index (deforming them through a single Morse gradient recovers the alternating sum of Morse critical points = χ(M)). Invariance of the local index under orientation-preserving coordinate changes follows from degree invariance.

**Wikipedia:** [Poincaré–Hopf theorem](https://en.wikipedia.org/wiki/Poincar%C3%A9%E2%80%93Hopf_theorem). It says: “the Poincaré–Hopf theorem... relates zeros of continuous vector field on compact differentiable manifold to Euler characteristic of that manifold... illustrated by the special case of the hairy ball theorem, which simply states that there is no continuous vector field on an even-dimensional n-sphere having no zeros.”

**Sources:**

- J. Milnor, Topology from the Differentiable Viewpoint (1965)

### Harmonic forms are the unique norm minimizers in cohomology

**Remember:** Defining harmonic as dω = 0 and d\*ω = 0 makes harmonic forms orthogonal to exact forms and unique L² minimizers.

*True by definition.* Rank \#2171. MSC 58A14 (Hodge theory in global analysis). arXiv math.DG, math.SP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** On a closed Riemannian manifold, a form ω is harmonic when dω = 0 and d\*ω = 0. Here d\* is the adjoint of d for the L² inner product, so the second condition says that ω is L²-orthogonal to every exact form dα.

**Problem.** On a closed Riemannian manifold, each real cohomology class is a set of closed forms differing by exact forms. Its harmonic form uniquely minimizes the L² norm in that class.

**How the definition helps.** Since ⟨ω, dα⟩ = ⟨d\*ω, α⟩ = 0, ω is orthogonal to every exact form. Any other representative is ω + dα with dα ≠ 0, so Pythagoras gives a strictly larger norm. The Hodge theorem supplies the harmonic representative.

**Wikipedia:** [Hodge theory](https://en.wikipedia.org/wiki/Hodge_theory). It says: “the harmonic representative is the unique closed form of minimum L² norm that represents a given cohomology class.”

**Sources:** none listed.

### Hodge star duality splits middle forms to give the signature

**Remember:** The Hodge star α ∧ ⋆β = ⟨α,β⟩ vol splits middle 4m-forms into ⋆ = ±1 eigenspaces computing the signature.

*True by definition.* Rank \#4806. MSC 58A14 (Hodge theory in global analysis). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Hodge star ⋆ on an oriented Riemannian manifold is defined by α ∧ ⋆β = ⟨α,β⟩ vol, with vol the metric volume form. In middle degree on a 4m-manifold it squares to one. A middle-degree form α is self-dual if ⋆α = α and anti-self-dual if ⋆α = −α.

**Problem.** On a closed oriented Riemannian 4m-manifold, the intersection signature equals the dimension of self-dual harmonic forms minus the dimension of anti-self-dual harmonic forms.

**How the definition helps.** The integral of α ∧ α is ‖α‖² on self-dual forms and −‖α‖² on anti-self-dual ones. So the intersection pairing is positive definite on self-dual harmonic forms and negative definite on anti-self-dual ones. The two spaces are orthogonal for the pairing, and the Hodge theorem identifies their sum with middle cohomology. So the signature is the difference of their dimensions, with no diagonalization needed.

**nLab:** [Hodge star operator](https://ncatlab.org/nlab/show/Hodge+star+operator). It says: “α ∧ ⋆β = (α ∣ β) vol₍g₎”

**Sources:** none listed.

### Partitions of unity make the Mayer–Vietoris form sequence exact

**Remember:** Splitting a form on U ∩ V with a partition of unity makes 0 → Ω(M) → Ω(U) ⊕ Ω(V) → Ω(U ∩ V) → 0 exact.

*True by definition.* Rank \#1107. MSC 58A12 (de Rham theory in global analysis), 58A10. arXiv math.DG, math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let M be a smooth manifold and U, V open subsets with M = U ∪ V. Write Ωᵏ(W) for the smooth k-forms on W. The Mayer–Vietoris sequence of forms is 0 → Ωᵏ(M) → Ωᵏ(U) ⊕ Ωᵏ(V) → Ωᵏ(U ∩ V) → 0. The first map restricts a form to U and to V. The second map sends (α, β) to β − α on U ∩ V. A sequence is exact if the image of each map is the kernel of the next map. The de Rham cohomology Hᵏ is the closed k-forms (dω = 0) modulo the exact ones (ω = dη).

**Problem.** The sequence of forms is exact for all such U and V. So there is a long exact sequence … → Hᵏ(M) → Hᵏ(U) ⊕ Hᵏ(V) → Hᵏ(U ∩ V) → Hᵏ⁺¹(M) → …. For n ≥ 1 it gives Hᵏ(Sⁿ) ≅ ℝ for k = 0 and k = n, and Hᵏ(Sⁿ) = 0 for all other k.

**How the definition helps.** Only the last map needs an idea, and a partition of unity gives it. Take smooth functions ρ<sub>U</sub> and ρ<sub>V</sub> with ρ<sub>U</sub> + ρ<sub>V</sub> = 1, where ρ<sub>U</sub> is zero outside a closed subset of M that lies in U, and ρ<sub>V</sub> likewise for V. Let ω be a form on U ∩ V. Then ρ<sub>V</sub> ω extends by zero to a form on U, and ρ<sub>U</sub> ω extends by zero to a form on V. The pair (−ρ<sub>V</sub> ω, ρ<sub>U</sub> ω) maps to ω. The rest holds because two forms that agree on U ∩ V glue to a form on M. Homological algebra then gives the long exact sequence. The work is the existence of partitions of unity, which uses that M is Hausdorff and second countable. For Sⁿ, remove each pole in turn. Each piece is diffeomorphic to ℝⁿ, which has the cohomology of a point by the Poincaré lemma. The two pieces meet in a set with the cohomology of Sⁿ⁻¹, so induction on n applies.

**Wikipedia:** [Mayer–Vietoris sequence](https://en.wikipedia.org/wiki/Mayer%E2%80%93Vietoris_sequence). It says: “Then ρ<sub>V</sub> ω extends by zero to a p-form on U, and ρ<sub>U</sub> ω extends by zero to a p-form on V. … The same computation applied to the short exact sequences of vector spaces of differential forms 0 → Ωⁿ(X) → Ωⁿ(U) ⊕ Ωⁿ(V) → Ωⁿ(U∩V) → 0 yields the Mayer–Vietoris sequence for de Rham cohomology.”

**Sources:**

- [R. Bott and L. W. Tu, Differential Forms in Algebraic Topology, Graduate Texts in Mathematics, Springer, 1982](https://doi.org/10.1007/978-1-4757-3951-0)

### Exterior closure of annihilating 1-forms detects integrability

**Remember:** A distribution is Frobenius-integrable iff the differential ideal of 1-forms vanishing on it is closed under d.

*Rules out counterexamples.* Rank \#2597. MSC 58A17 (Pfaffian systems). arXiv math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A distribution E of constant rank is a smooth choice of a subspace, called a plane, in each tangent space. Its ideal consists of the differential forms generated locally by the one-forms that vanish on E. The ideal is closed under d when dα vanishes on pairs of vectors in E for each such one-form α.

**Problem.** An integral leaf of E is a submanifold whose tangent spaces are the planes of E. A local integral leaf passes through every point exactly when the ideal of E is closed under d.

**How the definition helps.** For vector fields X, Y in E and a one-form α vanishing on E, dα(X,Y) = −α(\[X,Y\]). So the ideal is closed under d exactly when E is closed under brackets, and the Frobenius theorem then gives the leaves. In our own counterexample, d(dz − x dy) = −dx∧dy is nonzero on the planes where dz − x dy vanishes.

**nLab:** [exterior differential system](https://ncatlab.org/nlab/show/exterior+differential+system). It says: “Frobenius systems are in bijection with involutive subbundles of the tangent bundle of X”

**Sources:** none listed.

### Maximal non-integrability makes every contact manifold locally flat

**Remember:** Requiring α ∧ (dα)ⁿ ≠ 0 makes a hyperplane field maximally non-integrable so all contact manifolds look flat.

*Makes the theorem clean to state or prove.* Rank \#2598. MSC 58A30 (Vector distributions (subbundles of the tangent bundles)), 53D10, 58A17. arXiv math.SG, math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A contact structure on a (2n + 1)-manifold is a hyperplane distribution locally given as ker α for a 1-form α satisfying the maximal non-integrability condition α ∧ (dα)ⁿ ≠ 0 everywhere.

**Problem.** By Darboux's theorem, every contact (2n + 1)-manifold has local coordinates in which α = dz − ∑ yᵢ dxᵢ, so contact structures have no local geometric invariants.

**How the definition helps.** Non-degeneracy of dα on ker α gives a unique Reeb vector field and lets Moser's homotopy trick flow any deformation of α back to the standard form. Being the exact opposite of Frobenius integrability forces complete local rigidity while keeping global classification rich.

**Wikipedia:** [Contact geometry](https://en.wikipedia.org/wiki/Contact_geometry). It says: “By Darboux's theorem, all contact structures of the same dimension are locally diffeomorphic. ... The non-integrability condition can be given explicitly in exterior calculus: α ∧ (dα)ⁿ ≠ 0.”

**Sources:**

- Hansjörg Geiges, An Introduction to Contact Topology (2008)
- V. I. Arnold, Mathematical Methods of Classical Mechanics, 2nd ed. (1989), Appendix 4

### Duality boundaries on currents make pushforward commute with ∂

**Remember:** Defining currents as functionals on forms with ∂T(ω) = T(dω) gives ∂² = 0 and f♯∂ = ∂f♯ by pure duality.

*True by definition. Confidence: medium.* Rank \#4807. MSC 58A25 (Currents in global analysis), 49Q15. arXiv math.DG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A current is a continuous linear functional on compactly supported smooth forms, and both its boundary and its pushforward act by changing the test form. So ∂T(ω) = T(dω), and for a proper smooth map f, f♯T(η) = T(f\*η), where properness keeps f\*η compactly supported.

**Problem.** For a proper smooth map f and any current T, ∂(f♯T) = f♯(∂T).

**How the definition helps.** Both sides send ω to T applied to f\*(dω) = d(f\*ω), so they agree because pullback commutes with d.

**Wikipedia:** [Current (mathematics)](https://en.wikipedia.org/wiki/Current_%28mathematics%29). It says: “we can define a boundary operator on arbitrary currents”

**Sources:** none listed.

### Closed differential ideals with regular flags guarantee local PDE integral manifolds

**Remember:** Closing an exterior differential ideal under d and checking regular polar flags yields analytic integral manifolds.

*Makes the theorem clean to state or prove.* Rank \#4808. MSC 58A15 (Exterior differential systems (Cartan theory)), 35N10. arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** An exterior differential system (M, I) is a manifold with a graded ideal I of differential forms closed under exterior differentiation d; an integral manifold is a submanifold on which every form in I pulls back to zero.

**Problem.** In the real-analytic category, Cartan–Kähler's theorem extends any k-dimensional regular integral manifold P of (M, I) to a locally unique (k + 1)-dimensional integral manifold inside a transverse analytic slice R.

**How the definition helps.** Closing I under d builds all first-order integrability conditions directly into the ideal, so regular polar rank lets Cauchy–Kovalevskaya step up dimension one at a time. The hard work lies in verifying involution via Cartan's test and prolonging non-involutive systems.

**Wikipedia:** [Cartan–Kähler theorem](https://en.wikipedia.org/wiki/Cartan%E2%80%93K%C3%A4hler_theorem). It says: “Let (M,I) be a real analytic EDS. Assume that P⊆M is a connected, k-dimensional, real analytic, regular integral manifold of I with r(P)≥0 (i.e., the tangent spaces TpP are "extendable" to higher dimensional integral elements). Then there exists a (locally) unique connected, (k+1)-dimensional, real analytic integral manifold X⊆M of I that satisfies P⊆X⊆R. The Cauchy-Kovalevskaya theorem is used in the proof, so the analyticity is necessary.”

**Sources:**

- R. Bryant, S.-S. Chern, R. Gardner, H. Goldschmidt &amp; P. Griffiths, Exterior Differential Systems (1991)

### Countably rectifiable sets keep tangent planes almost everywhere without smoothness

**Remember:** Covering a set up to null measure by countably many Lipschitz images restores approximate tangent planes almost everywhere.

*Makes the theorem clean to state or prove.* Rank \#6132. MSC 58A25 (Currents in global analysis), 49Q15. arXiv math.DG, math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A k-rectifiable set in ℝⁿ is a subset covered, up to k-dimensional Hausdorff measure zero, by countably many Lipschitz images of subsets of ℝᵏ.

**Problem.** Every k-rectifiable set admits an approximate tangent k-plane at almost every point, allowing Federer–Fleming compactness for integral currents and solving generalized Plateau problems.

**How the definition helps.** Replacing global smooth charts by countable Lipschitz pieces lets Rademacher's theorem supply tangent planes almost everywhere while keeping the class closed under weak mass-bounded limits. The hard work lies in the Federer–Fleming closure theorem proving limits of rectifiable currents remain rectifiable.

**Wikipedia:** [Rectifiable set](https://en.wikipedia.org/wiki/Rectifiable_set). It says: “In mathematics, a rectifiable set is a set that is smooth in a certain measure-theoretic sense. It is an extension of the idea of a rectifiable curve to higher dimensions; loosely speaking, a rectifiable set is a rigorous formulation of a piece-wise smooth set. As such, it has many of the desirable properties of smooth manifolds, including tangent spaces that are defined almost everywhere.”

**Sources:**

- H. Federer, Geometric Measure Theory (1969)

### Convergent power-series atlases enforce rigid analytic continuation on manifolds

**Remember:** Requiring transition maps to equal local Taylor series makes vanishing on an open set force global vanishing.

*Rules out counterexamples.* Rank \#8568. MSC 58A07 (Real-analytic and Nash manifolds), 32C05. arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A real-analytic (C<sup>ω</sup>) manifold is a differentiable manifold whose chart transitions are real-analytic—locally equal to their convergent Taylor series at every point.

**Problem.** Two analytic maps between connected real-analytic manifolds that agree on any nonempty open set agree everywhere, excluding smooth bump functions and analytic partitions of unity.

**How the definition helps.** Because every transition preserves convergent power series, the set where all derivatives agree is both open (by Taylor expansion) and closed (by continuity), hence the whole connected component. The hard work shifts to global existence theorems like Grauert's embedding, which cannot use analytic partitions of unity.

**Wikipedia:** [Analytic manifold](https://en.wikipedia.org/wiki/Analytic_manifold). It says: “In mathematics, an analytic manifold, also known as a Cω manifold, is a differentiable manifold with analytic transition maps. The requirement that the transition maps be analytic is significantly more restrictive than that they be infinitely differentiable; the analytic manifolds are a proper subset of the smooth, i.e. C∞, manifolds. There are many similarities between the theory of analytic and smooth manifolds, but a critical difference is that analytic manifolds do not admit analytic partitions of unity, whereas smooth partitions of unity are an essential tool in the study of smooth manifolds.”

**Sources:**

- S. Krantz &amp; H. Parks, A Primer of Real Analytic Functions (2nd ed., 2002)

### Lie-derivative divergence makes volume preservation by flows immediate

**Remember:** Defining div X by ℒ<sub>X</sub> μ = (div X)μ turns Liouville's volume-preservation theorem into integrating zero.

*True by definition.* Rank \#2371. MSC 58A10 (Differential forms in global analysis), 37C10, 53A45. arXiv math.DS, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The divergence of a smooth vector field X relative to a nowhere-zero top form μ is the function div X with ℒₓμ = (div X)μ. Here ℒₓμ is the rate at which μ changes when pulled back along the flow, so divergence is the rate of change of volume.

**Problem.** A smooth vector field has zero divergence relative to μ exactly when its flow preserves μ wherever it is defined.

**How the definition helps.** Zero divergence means that the volume form has zero rate of change at time zero. By the flow law, the rate at time t is the time-zero rate pulled back by the time-t map, so it is zero at every time. Conversely, a flow that preserves μ has zero derivative at time zero.

**Wikipedia:** [Divergence](https://en.wikipedia.org/wiki/Divergence). It says: “This means that the divergence measures the rate of expansion of a unit of volume (a volume element) as it flows with the vector field.”

**Sources:** none listed.

### Whitney conditions A and B make stratified spaces locally topologically trivial

**Remember:** Controlling limiting tangent planes and secants between strata forces stratified spaces to be locally trivial products.

*Rules out counterexamples.* Rank \#9070. MSC 58A35 (Stratified sets), 57N80, 32K15. arXiv math.GT, math.DG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Whitney stratification partitions a space into smooth manifold strata such that whenever a sequence in a larger stratum Y approaches a smaller stratum X, the limiting tangent plane contains both T<sub>x</sub> X (condition A) and every limiting secant line (condition B).

**Problem.** By Thom's first isotopy lemma, every proper stratified submersion from a Whitney-stratified space is a locally trivial topological fiber bundle, and each stratum has a conical neighborhood.

**How the definition helps.** Condition B prevents the normal link from pinching or twisting wildly as one slides along a stratum, allowing controlled vector fields to integrate into stratum-preserving homeomorphisms. The hard work is constructing Thom–Mather tube data and integrating controlled flows across singular strata.

**Wikipedia:** [Whitney conditions](https://en.wikipedia.org/wiki/Whitney_conditions). It says: “A stratification of a topological space is a finite filtration by closed subsets Fi, such that the difference between successive members Fi and Fi −1 of the filtration is either empty or a smooth submanifold of dimension i. The connected components of the difference Fi − Fi −1 are the strata of dimension i. A stratification is called a Whitney stratification if all pairs of strata satisfy the Whitney conditions A and B, as defined below.”

**Sources:**

- M. Goresky &amp; R. MacPherson, Stratified Morse Theory (1988)

### Flow-defined Lie derivatives make the wedge product rule immediate

**Remember:** Defining ℒ<sub>X</sub> ω as d/dt\|<sub>t=0</sub> φₜ\*ω makes the Leibniz rule for wedge products follow from pullback multiplicativity.

*True by definition. Confidence: medium.* Rank \#3112. MSC 58A10 (Differential forms in global analysis), 57R25. arXiv math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Lie derivative ℒₓω is the rate of change of ω as it is pulled back along the flow φₜ of the vector field X. Precisely, it is the derivative of φₜ\*ω at t = 0.

**Problem.** For a fixed smooth vector field X, ℒₓ(α ∧ β) = ℒₓα ∧ β + α ∧ ℒₓβ for all smooth forms α and β.

**How the definition helps.** Pullback respects wedge products, so φₜ\*(α ∧ β) = φₜ\*α ∧ φₜ\*β. Differentiating at t = 0 gives the rule by bilinearity of the wedge product.

**nLab:** [Lie derivative](https://ncatlab.org/nlab/show/Lie+derivative). It says: “is the linearization of the pullback of ω along the flow”

**Sources:**

- [T. J. Willmore, The definition of Lie derivative, Proceedings of the Edinburgh Mathematical Society 12 (1960), 27–29](https://doi.org/10.1017/S0013091500025013)

### Jet bundles turn partial differential equations into submanifolds

**Remember:** A k-jet bundles a map's Taylor derivatives, turning any order-k PDE into a coordinate-free submanifold.

*Makes the theorem clean to state or prove.* Rank \#8569. MSC 58A20 (Jets in global analysis), 58A15. arXiv math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Two smooth sections of a fiber bundle have the same k-jet at x if their values and partial derivatives through order k agree at x in any chart. Collecting all k-jets forms the k-jet bundle JᵏE, and each section s lifts to its k-jet prolongation jᵏs.

**Problem.** Every k-th order PDE becomes a submanifold R ⊂ JᵏE independent of coordinates, and Thom's jet transversality theorem makes generic maps meet any jet singularity stratum transversely.

**How the definition helps.** Quotienting map germs by order-k tangency packages higher derivatives canonically without needing a connection. Lifting maps to jᵏf turns higher-order genericity and differential equations into ordinary geometric transversality and submanifold problems on Jᵏ.

**Wikipedia:** [Jet bundle](https://en.wikipedia.org/wiki/Jet_bundle). It says: “In differential topology, the jet bundle is a certain construction that makes a new smooth fiber bundle out of a given smooth fiber bundle. It makes it possible to write differential equations on sections of a fiber bundle in an invariant form. Jets may also be seen as the coordinate free versions of Taylor expansions.”

**Sources:**

- David J. Saunders, The Geometry of Jet Bundles (1989)
- Martin Golubitsky and Victor Guillemin, Stable Mappings and Their Singularities (1973)

### Finite-group local quotients keep rational de Rham cohomology and duality intact

**Remember:** Modeling singularities on ℝⁿ/G for finite G lets group averaging preserve forms, de Rham cohomology, and duality.

*Makes the theorem clean to state or prove.* Rank \#6133. MSC 58A40 (Differential spaces), 57R18. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** An orbifold (Satake's V-manifold) is a Hausdorff space locally modeled on quotients U/G of open Euclidean balls by smooth actions of finite groups G, with compatible equivariant embeddings on overlaps.

**Problem.** Compact oriented orbifolds still satisfy de Rham's theorem, Hodge decomposition, and Poincaré duality over ℝ and ℚ despite having quotient singularities.

**How the definition helps.** Because each local stabilizer G is finite, averaging differential forms over G is an exact projector onto G-invariant forms, so the Poincaré lemma and integration carry over chart by chart. The hard work lies in defining morphisms of orbifolds cleanly via Lie groupoids or stacks rather than naive maps of quotient spaces.

**Wikipedia:** [Orbifold](https://en.wikipedia.org/wiki/Orbifold). It says: “In the mathematical disciplines of topology and geometry, an orbifold (for "orbit-manifold") is a generalization of a manifold. Roughly speaking, an orbifold is a topological space that is locally a finite group quotient of a Euclidean space.”

**Sources:**

- I. Satake, On a generalization of the notion of manifold (1956)
- A. Adem, J. Leida &amp; Y. Ruan, Orbifolds and Stringy Topology (2007)

### Coframe bundle normalization decides when two geometric structures are equivalent

**Remember:** Lifting a G-structure to adapted coframes reduces diffeomorphism equivalence to comparing exterior derivatives.

*Makes the theorem clean to state or prove.* Rank \#8073. MSC 58A17 (Pfaffian systems), 58A15. arXiv math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Cartan's equivalence method lifts a geometric structure on M to a G-bundle of adapted coframes carrying a tautological 1-form, then normalizes structure-group parameters by absorbing torsion.

**Problem.** Two geometric structures—such as Riemannian metrics, CR structures, or differential equations—are locally diffeomorphic exactly when their normalized coframe bundles carry matching structure invariants.

**How the definition helps.** Lifting to the coframe bundle replaces arbitrary coordinate changes by an explicit G-action on 1-forms, turning diffeomorphism equivalence into an algebraic torsion-absorption algorithm. The hard work is prolonging the bundle when the structure group does not reduce to the identity.

**Wikipedia:** [Cartan's equivalence method](https://en.wikipedia.org/wiki/Cartan%27s_equivalence_method). It says: “In mathematics, Cartan's equivalence method is a technique in differential geometry for determining whether two geometrical structures are the same up to a diffeomorphism. The equivalence method is an essentially algorithmic procedure for determining when two geometric structures are identical.”

**Sources:**

- R. Gardner, The Method of Equivalence and Its Applications (1989)

### Half-densities make diffeomorphism pullbacks unitary on L²

**Remember:** Scaling by \|det J\|<sup>1/2</sup> under coordinate changes makes inner products metric-free and pullbacks unitary.

*True by definition.* Rank \#8074. MSC 58A32 (Natural bundles). arXiv math.DG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A half-density is a quantity that a coordinate change multiplies by the square root of the absolute Jacobian determinant. So the product of a half-density with the conjugate of another is a density, which one can integrate without choosing a measure.

**Problem.** A diffeomorphism gives a unitary pullback on square-integrable half-densities. The pullback by its inverse is the adjoint.

**How the definition helps.** In the inner product the two square roots supply exactly the change-of-variables factor, so pullback by a diffeomorphism preserves inner products. Pullback by the inverse map inverts it, so the pullback is unitary and its adjoint is the inverse pullback. Scalar functions would need a separately chosen measure.

**nLab:** [canonical Hilbert space of half-densities](https://ncatlab.org/nlab/show/canonical+Hilbert+space+of+half-densities). It says: “whose inner product is given by tensoring two half-densities to an actual density and then integrating that over X.”

**Sources:** none listed.

### Nilpotent infinitesimals turn tangent vectors into representable functors

**Remember:** Enlarging manifolds into a topos with nilpotent line D makes tangent spaces Mᴰ and derivatives pure algebra.

*Makes the theorem clean to state or prove.* Rank \#7609. MSC 58A03 (Topos-theoretic approach to differentiable manifolds), 18F15. arXiv math.DG, math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Synthetic differential geometry embeds smooth manifolds into a topos containing an infinitesimal object D of square-zero elements, representing dual numbers so that every map D → R is uniquely affine.

**Problem.** Tangent bundles, jet bundles, and differential operators become representable mapping objects Mᴰ, turning chain rules and naturality into elementary functorial identities.

**How the definition helps.** Once nilpotent infinitesimals exist inside a smooth topos, taking a derivative needs no limits—every map out of D is linear by the Kock–Lawvere axiom. The hard work goes into building well-adapted topos models from rings of smooth functions that preserve classical manifolds faithfully.

**Wikipedia:** [Synthetic differential geometry](https://en.wikipedia.org/wiki/Synthetic_differential_geometry). It says: “In mathematics, synthetic differential geometry is a formalization of the theory of differential geometry in the language of topos theory. The second insight is that the operation of assigning a bundle of jets to a smooth manifold is functorial in nature. The third insight is that over a certain category, these are representable functors. Furthermore, their representatives are related to the algebras of dual numbers, so that smooth infinitesimal analysis may be used.”

**Sources:**

- A. Kock, Synthetic Differential Geometry (2nd ed., 2006)

### Diffeomorphism functoriality forces natural bundles to factor through finite jets

**Remember:** Requiring a bundle to lift local diffeomorphisms functorially forces its transitions to depend only on finite r-jets.

*True by definition.* Rank \#9970. MSC 58A32 (Natural bundles), 58A20. arXiv math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A natural bundle is a functor assigning a fiber bundle F(M) → M to every n-manifold and lifting every local diffeomorphism φ: M → N to a bundle map F(φ): F(M) → F(N), equivalently associated to an rth-order frame bundle Fʳ(M).

**Problem.** By the Palais–Terng theorem, every natural bundle automatically has finite order r, so all coordinate transitions depend only on partial derivatives up to order r.

**How the definition helps.** Locality and functoriality force transition maps to factor through germs of diffeomorphisms at the origin, and continuity kills infinite-order jets via Peetre's theorem. The hard work is proving automatic continuity and extracting the finite order bound from the group of jet diffeomorphisms.

**Wikipedia:** [Natural bundle](https://en.wikipedia.org/wiki/Natural_bundle). It says: “In differential geometry, a field in mathematics, a natural bundle is any fiber bundle associated to the higher order frame bundle Fr(M), for some r≥1. In other words, its transition functions depend functionally on local changes of coordinates in the base manifold M together with their partial derivatives up to order at most r.”

**Sources:**

- I. Kolář, P. W. Michor &amp; J. Slovák, Natural Operations in Differential Geometry (1993)

### Invariance makes Cartan's equivariant differential square to zero

**Remember:** On circle-invariant forms tensored with ℝ\[u\], D = d − uι obeys D² = −uℒ<sub>X</sub> = 0, defining equivariant cohomology.

*Rules out counterexamples.* Rank \#9971. MSC 58A12 (de Rham theory in global analysis). arXiv math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a circle acting smoothly on a manifold, take polynomials in a degree-two variable u whose coefficients are differential forms fixed by the action. The Cartan differential on them is D = d − uι, where ι inserts the vector field generated by the rotation.

**Problem.** The Cartan differential has square zero on invariant forms, so its cohomology is defined.

**How the definition helps.** Cartan’s formula gives D² = −u(dι + ιd) = −uℒ, where ℒ is the Lie derivative along the rotation. Invariant coefficients have ℒ = 0, so D² = 0. On the rotating circle, the function sin θ is not invariant and has D² sin θ = −u cos θ.

**nLab:** [equivariant de Rham cohomology](https://ncatlab.org/nlab/show/equivariant+de+Rham+cohomology). It says: “Equip this graded vector space Ω•(G, 𝔥∗\[1\])ᴳ with a differential d by”

**Sources:** none listed.

### Diffeological plots make mapping spaces and quotients smooth

**Remember:** Defining smoothness by smooth plots from Euclidean domains makes C∞(X,Y) and quotients smooth automatically.

*Makes the theorem clean to state or prove.* Rank \#6603. MSC 58A40 (Differential spaces), 18F15. arXiv math.DG, math.CT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A diffeological space is a set with chosen plots, which are maps from open subsets of Euclidean spaces that count as smooth. A map of such spaces is smooth if it sends plots to plots. In the functional diffeology on C∞(X,Y), a family p: U → C∞(X,Y) is a plot exactly when (u,x) ↦ p(u)(x) is smooth.

**Problem.** Diffeological spaces form a cartesian closed category. The smooth maps X → Y form a diffeological space C∞(X, Y), and C∞(Z × X, Y) ≅ C∞(Z, C∞(X, Y)).

**How the definition helps.** By this rule a smooth map Z → C∞(X,Y) is the same as a smooth map Z × X → Y, which is the exponential law. Products take componentwise plots, and the one-point space is terminal.

**nLab:** [diffeological space](https://ncatlab.org/nlab/show/diffeological+space), [manifold structure of mapping spaces](https://ncatlab.org/nlab/show/manifold+structure+of+mapping+spaces). It says: “The category of smooth manifolds is not cartesian closed, even when infinite-dimensional manifolds are allowed.”

**Sources:**

- [Jean-Marie Souriau, Groupes différentiels, Lecture Notes in Math. 836, Springer (1980) 91–128](https://doi.org/10.1007/BFb0089728)
- [Patrick Iglesias-Zemmour, Diffeology, Mathematical Surveys and Monographs 185, AMS (2013)](https://doi.org/10.1090/surv/185)

### Manifolds with corners close manifolds with boundary under products

**Remember:** Charts into \[0,∞)ᵏ × ℝⁿ⁻ᵏ make products of manifolds with boundary smooth manifolds with corners.

*True by definition. Confidence: medium.* Rank \#2599. MSC 58A05 (Differentiable manifolds, foundations), 57R55. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A smooth n-manifold with corners is a second-countable Hausdorff space with charts onto relatively open subsets of the models \[0,∞)ᵏ × ℝⁿ⁻ᵏ, for 0 ≤ k ≤ n. Chart changes extend smoothly near each point to open sets of ℝⁿ. A product of two such models is again such a model, after reordering coordinates.

**Problem.** The product of two smooth manifolds with corners is a manifold with corners. Examples are the square \[0,1\] × \[0,1\] and W × \[0,1\] for a cobordism W, a manifold whose boundary is two closed manifolds.

**How the definition helps.** Product charts land in products of corner models, which are corner models. Products of smooth extensions extend the product chart changes smoothly. This covers the four corner charts of the square, which are modelled on \[0,∞)².

**Wikipedia:** [Manifold](https://en.wikipedia.org/wiki/Manifold). It says: “If in addition we are considering differentiable manifolds, then a square with interior is not a manifold with boundary. The four vertices are neither locally diffeomorphic to Euclidean space nor to Euclidean half-space.”

**Sources:**

- [Dominic Joyce, On manifolds with corners, arXiv:0910.3518 (2009)](https://arxiv.org/abs/0910.3518)

### Contractibility of GL(H) makes every infinite-dimensional Hilbert bundle trivial

**Remember:** In an infinite-dimensional separable Hilbert space, GL(H) is contractible, so every Hilbert vector bundle trivializes.

*Makes the theorem clean to state or prove.* Rank \#5641. MSC 58B05 (Homotopy and topological questions for infinite-dimensional manifolds), 46T05, 46M20. arXiv math.AT, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For an infinite-dimensional separable real or complex Hilbert space H, GL(H) is the group of bounded invertible linear operators on H with the operator norm topology.

**Problem.** Kuiper's theorem proves that GL(H) is contractible, which immediately implies that every locally trivial vector bundle with fiber H over a paracompact base is globally trivial.

**How the definition helps.** Hilbert-space swindling creates infinite room to deform any family of operators into the identity on complementary subspaces, killing all clutching obstructions to bundle triviality. The hard work is constructing the finite-dimensional step deformations and Eilenberg swindle uniformly in operator norm.

**Wikipedia:** [Kuiper's theorem](https://en.wikipedia.org/wiki/Kuiper%27s_theorem). It says: “In mathematics, Kuiper's theorem (after Nicolaas Kuiper) is a result on the topology of operators on an infinite-dimensional, complex Hilbert space H. It states that the space GL(H) of invertible bounded endomorphisms of H is such that all maps from any finite complex Y to GL(H) are homotopic to a constant, for the norm topology on operators. A significant corollary, also referred to as Kuiper's theorem, is that this group is weakly contractible, ie. all its homotopy groups are trivial.”

**Sources:**

- N. H. Kuiper, The homotopy type of the unitary group of Hilbert space (1965)

### Pointwise circle maps turn loop groups into infinite-dimensional Lie groups

**Remember:** Pointwise multiplication makes LG = C∞(S¹, G) a Fréchet Lie group whose central extensions classify Kac–Moody algebras.

*Makes the theorem clean to state or prove.* Rank \#4421. MSC 58B25 (Group structures and generalizations on infinite-dimensional manifolds), 22E67. arXiv math.DG, math.RT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a compact Lie group G, the loop group LG = C∞(S¹, G) is the infinite-dimensional Fréchet Lie group of smooth maps S¹ → G under pointwise multiplication, with Lie algebra L𝔤 = C∞(S¹, 𝔤).

**Problem.** Central S¹-extensions of LG carry a positive-energy representation theory parallel to compact Lie groups, connecting affine Kac–Moody algebras, conformal field theory, and Bott periodicity via ΩG.

**How the definition helps.** Pointwise composition inherits charts directly from exp: 𝔤 → G, while the based loop space ΩG = LG / G behaves as an infinite-dimensional Kähler manifold. The hard work lies in constructing the central extension cocycle and proving the Birkhoff factorization theorem on LG.

**Wikipedia:** [Loop group](https://en.wikipedia.org/wiki/Loop_group). It says: “In mathematics, a loop group is, in the most common Lie-theoretic sense, the group LG = C∞(S1, G) of smooth maps from the circle S1 to a Lie group G, with multiplication defined pointwise. When G is a compact Lie group, LG is a basic example of an infinite-dimensional Lie group, with Lie algebra L𝔤 = C∞(S1, 𝔤). The subgroup ΩG of based loops is fundamental in homotopy theory, while central extensions of loop groups and their projective representations are closely related to affine Kac–Moody algebras, conformal field theory, and the Verlinde formula.”

**Sources:**

- A. Pressley &amp; G. Segal, Loop Groups (1986)

### Fredholm maps lift Sard's theorem to Banach manifolds

**Remember:** Requiring each differential to have finite kernel and cokernel lifts Sard's theorem to infinite dimensions.

*Makes the theorem clean to state or prove.* Rank \#2600. MSC 58B15 (Fredholm structures on infinite-dimensional manifolds), 58C25, 32K05. arXiv math.FA, math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A smooth map f: X → Y between Banach manifolds is a Fredholm map if at every x ∈ X its derivative dfₓ: TₓX → T<sub>f(x)</sub>Y is a bounded linear operator with finite-dimensional kernel and finite-dimensional cokernel; its index is dim ker dfₓ − dim coker dfₓ.

**Problem.** Smale's infinite-dimensional Sard theorem: the regular values of a smooth Fredholm map between separable Banach manifolds form a residual (comeager, dense) subset, and every regular preimage is a finite-dimensional manifold of dimension ind(f).

**How the definition helps.** Splitting off the finite-dimensional kernel and cokernel via Lyapunov–Schmidt reduction locally turns f into a map between finite-dimensional spaces plus the identity on a Banach complement. Classical Sard's theorem then applies on each finite slice, making moduli spaces of nonlinear elliptic PDEs generically smooth.

**Wikipedia:** [Fredholm operator](https://en.wikipedia.org/wiki/Fredholm_operator), [Sard's theorem](https://en.wikipedia.org/wiki/Sard%27s_theorem). It says: “The index of a Fredholm operator is the integer ind T := dim ker T − dim coker T.”

**Sources:**

- Stephen Smale, An infinite dimensional version of Sard's theorem, Amer. J. Math. 87 (1965) 861–866
- Dusa McDuff and Dietmar Salamon, J-holomorphic Curves and Symplectic Topology (2004), Appendix A

### Tangent Minkowski norms generalize Riemannian geodesics without inner products

**Remember:** Equipping each tangent space with a positively homogeneous Minkowski norm keeps curve length, geodesics, and Hopf–Rinow.

*Makes the theorem clean to state or prove.* Rank \#4422. MSC 58B20 (Riemannian, Finsler and other geometric structures on infinite-dimensional manifolds), 53B40. arXiv math.DG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Finsler manifold is a smooth manifold equipped with a smoothly varying (possibly asymmetric) Minkowski norm F(x, v) on each tangent space, defining curve length as ∫ F(γ(t), γ′(t)) dt.

**Problem.** Finsler manifolds retain geodesic equations, Chern–Rund connections, flag curvature, and the Hopf–Rinow completeness theorem without requiring an inner product—extending naturally to Banach manifolds.

**How the definition helps.** Positive homogeneity of degree one makes ∫ F(γ, γ′) dt reparametrization-invariant while strict convexity of F² makes the Legendre transform invertible for geodesic flows. The hard work is that connections and curvature live on the pullback tangent bundle over TM \\ {0} rather than on M alone.

**Wikipedia:** [Finsler manifold](https://en.wikipedia.org/wiki/Finsler_manifold). It says: “In mathematics, particularly differential geometry, a Finsler manifold is a differentiable manifold M where a (possibly asymmetric) Minkowski norm F(x, −) is provided on each tangent space TxM, that enables one to define the length of any smooth curve γ : \[a, b\] → M as L(γ)=∫abF(γ(t),γ˙(t))dt. Despite their generality, many concepts in Riemannian geometry still exist, including length, geodesics, curvature, connections, covariant derivative, and Cartan structural equations.”

**Sources:**

- D. Bao, S.-S. Chern &amp; Z. Shen, An Introduction to Riemann–Finsler Geometry (2000)

### Banach charts carry over local flows and the inverse function theorem

**Remember:** Modeling manifold charts on complete normed spaces preserves unique local flows and the inverse function theorem.

*Rules out counterexamples.* Rank \#10683. MSC 58B10 (Differentiability questions for infinite-dimensional manifolds). arXiv math.DG, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Banach space is a complete normed vector space. A smooth Banach manifold is a Hausdorff space covered by charts onto open subsets of Banach spaces, with smooth transition maps. Here smooth means that Fréchet derivatives of every order exist and are continuous.

**Problem.** Every smooth vector field on a Banach manifold has a unique smooth local flow.

**How the definition helps.** In a chart a smooth vector field is locally Lipschitz, so Picard's contraction argument gives a unique local solution, smooth in the initial value. The contraction argument needs the completeness of the norm. Without a norm the result fails: on all real sequences with the product topology, the left shift field has the zero solution. It also has the solution whose entries are the successive derivatives of a smooth function that is flat at 0 and positive for positive times.

**nLab:** [Fréchet manifold](https://ncatlab.org/nlab/show/Fr%C3%A9chet+manifold). It says: “The existence and uniqueness theorems for ordinary differential equations fail in infinite dimensions”

**Sources:**

- [Andreas Kriegl and Peter W. Michor, The Convenient Setting of Global Analysis (1997)](https://www.mat.univie.ac.at/~michor/apbookh.pdf)

### Fréchet atlases model smooth mapping spaces where Banach norms fail

**Remember:** Replacing a single norm by a countable family of seminorms lets Fréchet atlases chart C∞ mapping and diffeomorphism spaces.

*Makes the theorem clean to state or prove.* Rank \#6134. MSC 58B10 (Differentiability questions for infinite-dimensional manifolds), 46T05, 32K05. arXiv math.DG, math.FA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Fréchet manifold is a Hausdorff space covered by coordinate charts valued in complete metrizable locally convex spaces (Fréchet spaces) whose transition maps are smooth.

**Problem.** Spaces of smooth sections, smooth maps C∞(M, N), and diffeomorphism groups Diff(M) cannot carry Banach-manifold structures, yet they form smooth Fréchet manifolds.

**How the definition helps.** Allowing countably many derivative seminorms captures all Cᵏ topologies simultaneously without artificially fixing a finite Sobolev order. The hard work moves to replacing the ordinary inverse function theorem (which fails on Fréchet spaces) with Nash–Moser tame estimates.

**Wikipedia:** [Fréchet manifold](https://en.wikipedia.org/wiki/Fr%C3%A9chet_manifold). It says: “More precisely, a Fréchet manifold consists of a Hausdorff space X with an atlas of coordinate charts over Fréchet spaces whose transitions are smooth mappings. Thus X has an open cover {Uα}α∈I, and a collection of homeomorphisms ϕα:Uα→Fα onto their images, where Fα are Fréchet spaces, such that ϕαβ:=ϕα∘ϕβ−1\|ϕβ(Uβ∩Uα) is smooth for all pairs of indices α,β.”

**Sources:**

- R. S. Hamilton, The inverse function theorem of Nash and Moser (1982)

### Smooth bump functions separate which Banach manifolds admit partitions of unity

**Remember:** Admitting a Fréchet-smooth bump function separates Hilbert and L²ᵏ spaces from C\[0,1\] for Banach partitions of unity.

*Rules out counterexamples.* Rank \#4809. MSC 58B10 (Differentiability questions for infinite-dimensional manifolds), 46B20. arXiv math.FA, math.DG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Cᵏ bump function on a Banach space E is a nonzero k-times Fréchet-differentiable real function with bounded support; a Banach manifold admits Cᵏ partitions of unity when its model space has Cᵏ bump functions and is separable.

**Problem.** By the Bonic–Frampton theorem, separable Hilbert spaces and L²ᵏ spaces admit C∞ partitions of unity, whereas C(\[0, 1\]) admits no C¹ bump function at all.

**How the definition helps.** Because the squared Hilbert norm is smooth, composing it with a 1D cutoff yields a smooth bump function that patches local metrics and connections globally; non-smooth norms obstruct localizing even C¹ maps. The hard work is proving the sharp norm-differentiability obstructions of Bonic–Frampton and Toruńczyk.

**Wikipedia:** [Bump function](https://en.wikipedia.org/wiki/Bump_function). It says: “In mathematical analysis, a bump function is a localized auxiliary function, usually chosen to be smooth and to have compact support. Bump functions are commonly used as cutoff functions, for example functions that are equal to 1 on a prescribed set and vanish outside a larger set.”

**Sources:**

- R. Bonic &amp; J. Frampton, Smooth functions on Banach manifolds (1966)

### Complex differentiability forces convergent Taylor series in complex Banach charts

**Remember:** Requiring complex-linear differentials in Banach charts makes every holomorphic map automatically C∞ and analytic.

*True by definition.* Rank \#7096. MSC 58B12 (Questions of holomorphy and infinite-dimensional manifolds), 32K05. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A holomorphic map between complex Banach manifolds is a map whose chart representations are Fréchet complex-differentiable at every point, matching a bounded ℂ-linear differential.

**Problem.** Just as in finite dimensions, complex differentiability on a complex Banach manifold automatically implies infinite differentiability, local power-series expansion, and the identity principle on connected domains.

**How the definition helps.** Applying the one-variable Cauchy integral formula along complex lines through each point yields all higher derivatives and geometric tail bounds directly from first-order complex differentiability. The hard work is extending Hartogs-type phenomena and Cartan's uniqueness theorem to infinite-dimensional bounded symmetric domains.

**Wikipedia:** [Holomorphic function](https://en.wikipedia.org/wiki/Holomorphic_function). It says: “In mathematics, a holomorphic function is a complex-valued function of one or more complex variables that is complex differentiable in a neighbourhood of each point in a domain in complex coordinate space ℂn. The existence of a complex derivative in a neighbourhood is a very strong condition: It implies that a holomorphic function is infinitely differentiable and locally equal to its own Taylor series (is analytic).”

**Sources:**

- J. Mujica, Complex Analysis in Banach Spaces (1986)

### Alternating homology traces detect fixed points without solving equations

**Remember:** The Lefschetz number ∑(−1)ᵏ Tr(f\_\* \| H<sub>k</sub>) equals the signed fixed-point count, forcing a fixed point whenever it is nonzero.

*Makes the theorem clean to state or prove.* Rank \#2831. MSC 58C30 (Fixed-point theorems on manifolds), 55M20, 37C25. arXiv math.AT, math.DS. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Lefschetz number Λ(f) of a continuous self-map f: X → X on a compact manifold or finite complex is the alternating sum ∑k (−1)<sup>k</sup> Tr(f\*: H<sub>k</sub>(X; ℚ) → H<sub>k</sub>(X; ℚ)).

**Problem.** By the Lefschetz fixed-point theorem, if Λ(f) ≠ 0 then f has at least one fixed point; for transverse smooth maps, Λ(f) equals the sum of local fixed-point indices sgn det(I − df<sub>x</sub>).

**How the definition helps.** By the Hopf trace formula, the alternating trace on homology equals the alternating trace on simplicial chains, which vanishes if a fixed-point-free map moves every small simplex off itself. The hard work is subdividing fine enough to separate f(σ) from σ and proving the geometric intersection identity.

**Wikipedia:** [Lefschetz fixed-point theorem](https://en.wikipedia.org/wiki/Lefschetz_fixed-point_theorem). It says: “In mathematics, the Lefschetz fixed-point theorem is a formula that counts the fixed points of a continuous mapping from a compact triangulable topological space X to itself by means of traces of the induced mappings on the homology groups of X. The weak version shows only the existence of a fixed point when a expression dependent on traces for a mapping is nonzero.”

**Sources:**

- V. Guillemin &amp; A. Pollack, Differential Topology (1974)

### Splitting d into ∂ + ∂̄ turns holomorphic obstructions into (p,q)-cohomology

**Remember:** Grading complex forms by (p,q) splits d = ∂ + ∂̄ with ∂̄² = 0, computing sheaf cohomology of holomorphic p-forms.

*True by definition.* Rank \#1348. MSC 58C10 (Holomorphic maps on manifolds), 32C35. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** On a complex manifold M, complex k-forms split into (p, q)-forms and d = ∂ + ∂̄; Dolbeault cohomology H<sup>p,q</sup>(M) is ker ∂̄ / im ∂̄ on (p, q)-forms.

**Problem.** By Dolbeault's theorem, H<sup>p,q</sup>(M) is canonically isomorphic to the sheaf cohomology H<sup>q</sup>(M, Ω<sup>p</sup>) of holomorphic p-forms, linking PDE solvability of ∂̄u = f to complex geometry.

**How the definition helps.** Because ∂̄-closed (p, 0)-forms are precisely holomorphic p-forms and the ∂̄-Poincaré lemma makes the Dolbeault complex a fine resolution of Ω<sup>p</sup>, sheaf cohomology equals ∂̄-cohomology immediately. The hard work is proving the ∂̄-Poincaré lemma on polydisks via the Cauchy–Pompeiu integral formula.

**Wikipedia:** [Dolbeault cohomology](https://en.wikipedia.org/wiki/Dolbeault_cohomology). It says: “In mathematics, in particular in algebraic geometry and differential geometry, Dolbeault cohomology (named after Pierre Dolbeault) is an analog of de Rham cohomology for complex manifolds. Let M be a complex manifold. Then the Dolbeault cohomology groups Hp,q(M,ℂ) depend on a pair of integers p and q and are realized as a subquotient of the space of complex differential forms of degree (p,q).”

**Sources:**

- P. Griffiths &amp; J. Harris, Principles of Algebraic Geometry (1978)

### Proper surjective submersions automatically form locally trivial fiber bundles

**Remember:** Properness keeps horizontal lifts complete, turning every proper surjective submersion into a fiber bundle.

*Rules out counterexamples.* Rank \#5642. MSC 58C25 (Differentiable maps on manifolds), 55R10, 58K15. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A proper surjective submersion f: M → N is a smooth map whose differential is everywhere surjective and whose preimages of compact sets are compact.

**Problem.** Ehresmann's fibration theorem proves that every proper surjective submersion is a locally trivial smooth fiber bundle, so all fibers over a connected base are diffeomorphic.

**How the definition helps.** Surjectivity of df lifts base coordinate vector fields horizontally via a Riemannian metric, and properness guarantees these lifts are complete so their flows trivialize f over coordinate balls. The hard work is using properness to prevent integral curves from escaping the fiber before reaching the target point.

**Wikipedia:** [Ehresmann's lemma](https://en.wikipedia.org/wiki/Ehresmann%27s_lemma). It says: “In mathematics, or specifically, in differential topology, Ehresmann's lemma or Ehresmann's fibration theorem states that if a smooth mapping f:M→N, where M and N are smooth manifolds, is a surjective submersion, and a proper map (in particular, this condition is always satisfied if M is compact), then it is a locally trivial fibration.”

**Sources:**

- C. Ehresmann, Les connexions infinitésimales dans un espace fibré différentiable (1950)

### Compatible Taylor jets on closed sets extend to global smooth functions

**Remember:** A Whitney jet satisfies uniform Taylor remainder bounds across a closed set, guaranteeing a global Cᵐ extension.

*Makes the theorem clean to state or prove.* Rank \#6135. MSC 58C05 (Real-valued functions on manifolds), 26B05, 32K15. arXiv math.CA, math.DG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Whitney Cᵐ-jet on a closed subset A ⊂ ℝⁿ is a collection of continuous functions {f<sup>α}</sup><sub>\|α\|≤m</sub> on A whose Taylor remainders between nearby points x, y ∈ A vanish as o(\|x − y\|<sup>m−\|α\|</sup>).

**Problem.** Whitney's extension theorem proves that every Whitney Cᵐ-jet on any closed set A ⊂ ℝⁿ extends to a Cᵐ function on all of ℝⁿ whose derivatives match f<sup>α</sup> on A.

**How the definition helps.** Encoding the exact compatibility between Taylor polynomials at nearby points of A lets a Whitney cube decomposition of ℝⁿ \\ A patch local polynomials together seamlessly. The hard work is constructing the dyadic Whitney partition of unity whose derivative blow-ups cancel the Taylor remainders.

**Wikipedia:** [Whitney extension theorem](https://en.wikipedia.org/wiki/Whitney_extension_theorem). It says: “In mathematics, in particular in mathematical analysis, the Whitney extension theorem is a partial converse to Taylor's theorem. Roughly speaking, the theorem asserts that if A is a closed subset of a Euclidean space, then it is possible to extend a given function of A in such a way as to have prescribed derivatives at the points of A. It is a result of Hassler Whitney.”

**Sources:**

- H. Whitney, Analytic extensions of differentiable functions defined in closed sets (1934)

### Defining odd integration as differentiation makes Grassmann integrals shift-invariant

**Remember:** Setting ∫ 1 dθ = 0 and ∫ θ dθ = 1 makes Grassmann integrals shift-invariant and turns Gaussians into Pfaffians.

*True by definition.* Rank \#6136. MSC 58C50 (Analysis on supermanifolds or graded manifolds), 58A50, 46S60. arXiv math-ph, math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Berezin integral on a Grassmann algebra Λ(θ₁,…,θ<sub>n</sub>) is the linear functional extracting the top-degree coefficient θ<sub>n</sub> ⋯ θ₁, equivalently acting as ∂/∂θ₁ ⋯ ∂/∂θ<sub>n</sub>.

**Problem.** Berezin integration is invariant under odd shifts θ ↦ θ + α, transforms by the inverse Jacobian determinant under linear changes of odd variables, and evaluates fermionic Gaussian integrals ∫ exp(½ θᵀAθ) dθ = Pf(A).

**How the definition helps.** Because any function of one Grassmann variable is affine a + bθ, requiring shift invariance ∫(a + b(θ + α)) dθ = ∫(a + bθ) dθ forces ∫ 1 dθ = 0 uniquely up to scaling, making odd integration identical to odd differentiation. The hard work is combining even and odd changes of variables into the Berezinian superdeterminant.

**Wikipedia:** [Berezin integral](https://en.wikipedia.org/wiki/Berezin_integral). It says: “In mathematical physics, the Berezin integral, named after Felix Berezin (also known as Grassmann integral, after Hermann Grassmann) is a way to define integration for functions of Grassmann variables (elements of the exterior algebra). It is not an integral in the Lebesgue sense; the word "integral" is used because the Berezin integral has properties analogous to the Lebesgue integral and because it extends the path integral in physics, where it is used as a sum over histories for fermions.”

**Sources:**

- F. A. Berezin, Introduction to Superanalysis (1987)

### Gromov's h-principle reduces immersion spaces to bundle-level homotopy theory

**Remember:** Under an h-principle, any formal bundle solution deforms into a genuine solution, turning sphere eversion into homotopy.

*Makes the theorem clean to state or prove.* Rank \#5217. MSC 58D10 (Spaces of embeddings and immersions), 57R42. arXiv math.GT, math.DG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A partial differential relation R ⊂ Jʳ(M, N) satisfies the homotopy principle (h-principle) if the inclusion of genuine solutions (holonomic sections) into formal sections of R is a weak homotopy equivalence.

**Problem.** By the Smale–Hirsch theorem (the prototype h-principle), differentiating maps Imm(M, N) → Mono(TM, TN) is a weak homotopy equivalence for dim M &lt; dim N, making sphere eversion a pure homotopy calculation.

**How the definition helps.** Replacing an analytic PDE with its space of formal jet solutions turns geometric existence into algebraic topology, once openness and flexibility let formal sections be wiggled into holonomic ones. The hard work is proving the h-principle itself via convex integration or holomorphic/covering homotopy.

**Wikipedia:** [Homotopy principle](https://en.wikipedia.org/wiki/Homotopy_principle). It says: “In mathematics, the homotopy principle (or h-principle) is a very general way to solve partial differential equations (PDEs), and more generally partial differential relations (PDRs). The h-principle is good for underdetermined PDEs or PDRs, such as the immersion problem, isometric immersion problem, fluid dynamics, and other areas. It was based on earlier results that reduced partial differential relations to homotopy, particularly for immersions.”

**Sources:**

- M. Gromov, Partial Differential Relations (1986)
- Y. Eliashberg &amp; N. Mishachev, Introduction to the h-Principle (2002)

### High-order Sobolev norms embed into continuous maps to chart mapping manifolds

**Remember:** Choosing kp &gt; dim M makes W<sup>k,p</sup> maps continuous, so target coordinate charts turn W<sup>k,p</sup>(M, N) into a Banach manifold.

*Rules out counterexamples.* Rank \#1236. MSC 58D15 (Manifolds of mappings), 46E35. arXiv math.DG, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Sobolev space W<sup>k,p</sup>(M, N) consists of maps whose weak derivatives up to order k are Lᵖ-integrable; in the supercritical regime kp &gt; dim M, every element has a continuous representative.

**Problem.** For compact M and kp &gt; dim M, W<sup>k,p</sup>(M, N) is a well-defined Banach (or Hilbert for p = 2) manifold whose smooth structure is independent of the embedding or metric on N.

**How the definition helps.** Without continuity, a map's image cannot stay inside target coordinate charts, so crossing the Sobolev threshold kp &gt; dim M is the exact condition making composition with smooth chart transitions continuous and smooth. The hard work is proving the omega lemma that smooth postcomposition is smooth on W<sup>k,p</sup> sections.

**Wikipedia:** [Sobolev space](https://en.wikipedia.org/wiki/Sobolev_space). It says: “In mathematics, a Sobolev space is a vector space of functions equipped with a norm that is a combination of Lp-norms of the function together with its derivatives up to a given order. The derivatives are understood in a suitable weak sense to make the space complete, i.e. a Banach space.”

**Sources:**

- R. S. Palais, Foundations of Global Non-Linear Analysis (1968)

### Preserving a symplectic form shapes symplectomorphisms into a rigid infinite group

**Remember:** Requiring φ\*ω = ω makes Symp(M, ω) a Fréchet Lie group whose C⁰-closure still preserves ω by Gromov–Eliashberg.

*Makes the theorem clean to state or prove.* Rank \#2832. MSC 58D05 (Groups of diffeomorphisms and homeomorphisms as manifolds), 53D05. arXiv math.SG, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A symplectomorphism of a symplectic manifold (M, ω) is a diffeomorphism φ: M → M satisfying φ\*ω = ω; the group Symp(M, ω) has Lie algebra equal to closed 1-forms (symplectic vector fields).

**Problem.** Unlike volume-preserving maps, symplectomorphisms are C⁰-rigid (Gromov–Eliashberg): any smooth diffeomorphism that is a uniform limit of symplectomorphisms is itself symplectic, and Hamiltonian isotopies form the kernel of the flux homomorphism.

**How the definition helps.** Closedness of ω ties local area preservation to the global cohomology class of paths via the flux homomorphism and Weinstein's Lagrangian neighborhood charts for Symp(M, ω). The hard work is proving C⁰-rigidity via Gromov's non-squeezing theorem or symplectic capacities.

**Wikipedia:** [Symplectomorphism](https://en.wikipedia.org/wiki/Symplectomorphism). It says: “In mathematics, a symplectomorphism or symplectic map is an isomorphism in the category of symplectic manifolds. In classical mechanics, a symplectomorphism represents a transformation of phase space that is volume-preserving and preserves the symplectic structure of phase space, and is called a canonical transformation.”

**Sources:**

- D. McDuff &amp; D. Salamon, Introduction to Symplectic Topology (3rd ed., 2017)

### Positive-definite symmetric tensors form an open convex cone of Riemannian metrics

**Remember:** Convexity of positive-definite 2-tensors makes Riemannian metrics Met(M) a contractible cone with an L² slice.

*True by definition.* Rank \#2833. MSC 58D17 (Manifolds of metrics (especially Riemannian)), 53C20. arXiv math.DG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The space Met(M) of Riemannian metrics on a compact smooth manifold M is the open convex cone of smooth positive-definite symmetric (0, 2)-tensor fields inside the Fréchet space of all symmetric 2-tensors.

**Problem.** Every smooth manifold admits a Riemannian metric, Met(M) is contractible, and under Ebin's L² DeWitt metric the diffeomorphism action Diff(M) admits a local slice around every metric.

**How the definition helps.** Convexity lets partitions of unity average local Euclidean inner products into a global positive-definite metric and linearly contract any two metrics together. The hard work in Ebin's slice theorem is proving the L²-orthogonal complement to Lie-derivative orbits gives an elliptic splitting in Sobolev completions.

**Wikipedia:** [Riemannian manifold](https://en.wikipedia.org/wiki/Riemannian_manifold). It says: “Formally, a Riemannian metric (or just a metric) on a smooth manifold is a smoothly varying choice of inner product for each tangent space of the manifold. A Riemannian manifold is a smooth manifold together with a Riemannian metric.”

**Sources:**

- D. G. Ebin, The manifold of Riemannian metrics (1970)

### Local additions identify mapping-space tangents with vector fields

**Remember:** A local addition charts nearby maps via short tangent vectors, making T<sub>f</sub> C∞(M,N) pointwise fields along f.

*True by definition.* Rank \#9972. MSC 58D15 (Manifolds of mappings), 58B10. arXiv math.DG, math.FA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A local addition on N is a smooth map Σ from a neighborhood of the zero section of TN to N with Σ(0ᵧ) = y. With the bundle projection π, the pair (π,Σ) must map that neighborhood diffeomorphically onto a neighborhood of the diagonal in N × N. It charts the mapping space near f by sending a small vector field ξ along f to the map Σ ∘ ξ.

**Problem.** For a closed manifold M and a finite-dimensional manifold N, the tangent bundle of the smooth mapping space C∞(M,N) is C∞(M,TN). Its fiber over f is the space of smooth vector fields along f, the maps ξ: M → TN with ξ(x) in the tangent space at f(x).

**How the definition helps.** The charts are modelled on vector fields along f, so velocities of curves through f are such vector fields. Differentiating a curve of maps in time at each point gives the identification, and chart compatibility makes it a smooth bundle isomorphism.

**nLab:** [tangent spaces of mapping spaces](https://ncatlab.org/nlab/show/tangent+spaces+of+mapping+spaces). It says: “The claim of this page is that this is a diffeomorphism, and further a vector bundle isomorphism”

**Sources:**

- [Andreas Kriegl and Peter W. Michor, The Convenient Setting of Global Analysis (1997)](https://www.mat.univie.ac.at/~michor/apbookh.pdf)

### Coercivity and weak lower semicontinuity guarantee global variational minimizers

**Remember:** Coercivity traps minimizing sequences in a weakly compact ball, and weak lower semicontinuity keeps the limit at the infimum.

*Makes the theorem clean to state or prove.* Rank \#3391. MSC 58E30 (Variational principles in infinite-dimensional spaces), 49J45, 35A15. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A functional I: X → ℝ ∪ {+∞} on a reflexive Banach space is coercive if I(u) → +∞ as ‖u‖ → ∞, and sequentially weakly lower semicontinuous if u<sub>n</sub> ⇀ u implies I(u) ≤ lim inf I(u<sub>n</sub>).

**Problem.** By Tonelli's direct method in the calculus of variations, every coercive, weakly lower semicontinuous functional on a weakly closed nonempty subset of a reflexive Banach space attains its global minimum.

**How the definition helps.** Coercivity bounds a minimizing sequence so Banach–Alaoglu/Eberlein–Šmulian extracts a weakly convergent subsequence, and weak lower semicontinuity forces the weak limit's value to be ≤ inf I immediately. The hard work is characterizing weak lower semicontinuity of integral functionals via convexity or quasiconvexity.

**Wikipedia:** [Direct method in the calculus of variations](https://en.wikipedia.org/wiki/Direct_method_in_the_calculus_of_variations). It says: “In mathematics, the direct method in the calculus of variations is a general method for constructing a proof of the existence of a minimizer for a given functional, introduced by Stanisław Zaremba and David Hilbert around 1900. The method relies on methods of functional analysis and topology.”

**Sources:**

- B. Dacorogna, Direct Methods in the Calculus of Variations (2nd ed., 2008)

### Palais–Smale compactness prevents minimax sequences from escaping

**Remember:** Requiring sequences with f → c and ‖df‖ → 0 to have convergent subsequences guarantees critical points exist.

*Rules out counterexamples.* Rank \#3694. MSC 58E05 (Abstract critical point theory (Morse theory, Lyusternik-Shnirel'man theory, etc.) in infinite-dimensional spaces), 49J27, 47J30. arXiv math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A differentiable function f satisfies the Palais–Smale condition at height c if every Palais–Smale sequence at c has a convergent subsequence. Such a sequence has values of f tending to c and derivative norms tending to zero.

**Problem.** For a continuously differentiable function on a Hilbert space, let c be the infimum of maximum heights along continuous paths between two given points. If c exceeds both endpoint values and the Palais–Smale condition holds at height c, some point has value c and derivative zero.

**How the definition helps.** A deformation argument gives a Palais–Smale sequence at c, since otherwise paths could be pushed below c. The condition gives a convergent subsequence, and its limit has value c and derivative zero. Without the condition it fails: f(x,y) = (x² − 1)² + exp(−y) has pass value 1 between (−1,1) and (1,1), yet its y-derivative never vanishes.

**Wikipedia:** [Mountain pass theorem](https://en.wikipedia.org/wiki/Mountain_pass_theorem). It says: “then the conclusion of the theorem is that c is a critical value of I.”

**Sources:**

- [Antonio Ambrosetti and Paul H. Rabinowitz, Dual variational methods in critical point theory and applications (1973)](https://doi.org/10.1016/0022-1236(73)90051-7)
- [Richard S. Palais and Stephen Smale, A generalized Morse theory (1964)](https://doi.org/10.1090/S0002-9904-1964-11062-4)

### Mountain pass geometry forces saddle points in infinite dimensions

**Remember:** A high barrier ring separating two valleys forces a saddle critical point at the lowest peak over joining paths.

*Makes the theorem clean to state or prove.* Rank \#4423. MSC 58E05 (Abstract critical point theory (Morse theory, Lyusternik-Shnirel'man theory, etc.) in infinite-dimensional spaces), 35J20, 49J27. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A C¹ functional I on a Banach space has mountain pass geometry if two points u₀, u₁ are separated by a closed barrier sphere on which I ≥ α &gt; max(I(u₀), I(u₁)). The mountain pass level is c = inf\_γ max<sub>t</sub> I(γ(t)) over all continuous paths γ from u₀ to u₁.

**Problem.** If I has mountain pass geometry and satisfies the Palais–Smale condition at c, then c is a critical value of I, yielding nontrivial saddle solutions to nonlinear PDEs.

**How the definition helps.** If c were not critical, negative gradient flow fixing the endpoints would deform every near-minimal path below c, contradicting the minimax definition of c. This minimax envelope finds unstable saddle solutions even when the functional is unbounded below.

**Wikipedia:** [Mountain pass theorem](https://en.wikipedia.org/wiki/Mountain_pass_theorem). It says: “The mountain pass theorem is an existence theorem from the calculus of variations, originally due to Antonio Ambrosetti and Paul Rabinowitz. Given certain conditions on a function, the theorem demonstrates the existence of a saddle point.”

**Sources:**

- Antonio Ambrosetti and Paul H. Rabinowitz, Dual variational methods in critical point theory and applications, J. Funct. Anal. 14 (1973) 349–381
- Michael Struwe, Variational Methods, 4th ed. (2008), Ch. II

### Nonpositive target curvature keeps harmonic map heat flow global

**Remember:** Following minus Dirichlet gradient deforms any map into a curvature ≤ 0 target smoothly to a harmonic map.

*Rules out counterexamples.* Rank \#811. MSC 58E20 (Harmonic maps, etc.), 53E99, 35K55. arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The harmonic map heat flow moves a map in the direction of its tension field, the negative gradient of the Dirichlet energy. Let the target have nonpositive sectional curvature. Then the energy density e satisfies (∂/∂t − Δ)e ≤ Ce along the flow, where C bounds the negative part of the domain's Ricci curvature.

**Problem.** For closed M and N with N of nonpositive sectional curvature, the flow from every smooth map exists for all time and subconverges to a homotopic harmonic map (Eells–Sampson). Without the curvature condition the flow can blow up in finite time.

**How the definition helps.** When the target has nonpositive sectional curvature, e satisfies (∂/∂t − Δ)e ≤ Ce along the flow, where C bounds the negative part of the domain's Ricci curvature. Together with the decreasing energy, this inequality bounds the gradient for all time by a mean-value argument, so the flow never blows up. Chang, Ding and Ye found flows from the disk into the round 2-sphere, with fixed boundary values, that blow up in finite time. There a harmonic sphere bubbles off, and a target of nonpositive curvature has no nonconstant harmonic spheres.

**Wikipedia:** [Harmonic map](https://en.wikipedia.org/wiki/Harmonic_map). It says: “Then for any continuously differentiable map f from M to N, the maximal harmonic map heat flow { fₜ : 0 &lt; t &lt; T } with initial data f has T = ∞”

**Sources:**

- [J. Eells and J. H. Sampson, Harmonic mappings of Riemannian manifolds, Amer. J. Math. 86 (1964) 109–160](https://doi.org/10.2307/2373037)
- [K.-C. Chang, W. Y. Ding and R. Ye, Finite-time blow-up of the heat flow of harmonic maps from surfaces, J. Differential Geom. 36 (1992) 507–515](https://doi.org/10.4310/jdg/1214448751)

### Ekeland's principle finds almost-critical points without compactness

**Remember:** Tilting a lower semicontinuous energy by ε d(x, x\_ε) yields a perturbed minimizer with slope ≤ ε, no compactness needed.

*Makes the theorem clean to state or prove.* Rank \#4058. MSC 58E30 (Variational principles in infinite-dimensional spaces), 49J53, 47J30. arXiv math.FA, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Ekeland's variational principle considers a lower semicontinuous function f: X → ℝ ∪ {+∞} bounded below on a complete metric space (X, d), and tilts it by small cone penalties ε d(·, x).

**Problem.** For any point x₀ with f(x₀) ≤ inf f + ε, there exists x\_ε within distance √ε of x₀ satisfying f(x\_ε) ≤ f(x₀) and f(y) &gt; f(x\_ε) − √ε d(y, x\_ε) for all y ≠ x\_ε—producing Palais–Smale sequences and proving Caristi's fixed-point theorem.

**How the definition helps.** Inductively picking points that drop f faster than the cone slope shrinks the remaining sublevel sets to a Cauchy sequence whose limit x\_ε exists by completeness and automatically obeys the tilted minimum inequality. The hard work in applications is pairing Ekeland's almost-critical sequence with compactness (like Palais–Smale) to pass to a true critical point.

**Wikipedia:** [Ekeland's variational principle](https://en.wikipedia.org/wiki/Ekeland%27s_variational_principle). It says: “In mathematical analysis, Ekeland's variational principle, discovered by Ivar Ekeland, is a theorem that asserts that there exist nearly optimal solutions to some optimization problems. Ekeland's principle can be used when the lower level set of a minimization problems is not compact, so that the Bolzano–Weierstrass theorem cannot be applied. The principle relies on the completeness of the metric space.”

**Sources:**

- I. Ekeland, On the variational principle (1974)

### Dynamic programming turns global optimal control into a PDE for the value function

**Remember:** Defining V(x, t) as optimal remaining cost turns Bellman's principle into a first-order PDE synthesizing controls.

*Makes the theorem clean to state or prove.* Rank \#4424. MSC 58E25 (Applications of variational problems to control theory), 49L20. arXiv math.OC, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The value function V(x, t) of an optimal control problem is the infimum of total running plus terminal cost starting from state x at time t; it obeys the Hamilton–Jacobi–Bellman (HJB) equation ∂<sub>t</sub> V + inf<sub>u</sub> (L(x, u) + ⟨∇V, f(x, u)⟩) = 0.

**Problem.** Any smooth (or viscosity) solution of the HJB equation yields both necessary and sufficient conditions for global optimality, synthesizing feedback controls directly from ∇V(x, t).

**How the definition helps.** Bellman's principle of optimality splits a trajectory into an infinitesimal step \[t, t + dt\] plus optimal continuation V(x(t + dt), t + dt), so Taylor-expanding in dt produces the HJB equation immediately. The hard work is handling kinks where V is non-differentiable via Crandall–Lions viscosity solutions.

**Wikipedia:** [Hamilton–Jacobi–Bellman equation](https://en.wikipedia.org/wiki/Hamilton%E2%80%93Jacobi%E2%80%93Bellman_equation). It says: “The Hamilton-Jacobi-Bellman (HJB) equation is a nonlinear partial differential equation that provides necessary and sufficient conditions for optimality of a control with respect to a loss function. Its solution is the value function of the optimal control problem which, once known, can be used to obtain the optimal control by taking the maximizer (or minimizer) of the Hamiltonian involved in the HJB equation.”

**Sources:**

- W. H. Fleming &amp; H. M. Soner, Controlled Markov Processes and Viscosity Solutions (2nd ed., 2006)

### Volume normalization makes Einstein metrics critical for scalar curvature

**Remember:** Dividing ∫R dV by Vol<sup>(n−2)/n</sup> removes scaling so its exact critical metrics are the Einstein metrics.

*Makes the theorem clean to state or prove.* Rank \#8075. MSC 58E11 (Critical metrics), 53C25, 53C21. arXiv math.DG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** On a closed n-manifold, the normalized total scalar curvature of g is ∫R dV divided by the volume to the power (n − 2)/n. The power is chosen so that multiplying g by a constant does not change the value.

**Problem.** For n ≥ 3, a metric is a critical point of this functional exactly when it is Einstein, that is, Ric = λg for a constant λ. Among metrics in one conformal class, the critical points are exactly the metrics of constant scalar curvature.

**How the definition helps.** The volume factor adds a multiple of g to the gradient of the functional, so Einstein metrics with λ ≠ 0 can be critical. The gradient is (R/2 − c)g − Ric for a constant c, so a critical metric has Ric equal to a function times g. Schur's lemma makes that function constant for n ≥ 3. In a conformal class only variations φg are allowed, and criticality then says only that R is constant.

**Wikipedia:** [Yamabe invariant](https://en.wikipedia.org/wiki/Yamabe_invariant). It says: “The exponent in the denominator is chosen so that the functional is scale-invariant: for every positive real constant c, it satisfies ℰ(cg) = ℰ(g).”

**Sources:**

- [J. M. Lee and T. H. Parker, The Yamabe problem, Bull. Amer. Math. Soc. 17 (1987) 37–91](https://doi.org/10.1090/s0273-0979-1987-15514-5)

### Testing variations along feasible convex directions solves unilateral equilibria

**Remember:** Requiring a(u, v − u) ≥ ⟨f, v − u⟩ for all v in a convex set K generalizes Lax–Milgram to unilateral constraints.

*Makes the theorem clean to state or prove.* Rank \#899. MSC 58E35 (Variational inequalities (global problems) in infinite-dimensional spaces), 49J40, 65K15. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A variational inequality on a closed convex subset K of a Hilbert space H seeks u ∈ K such that a(u, v − u) ≥ ⟨f, v − u⟩ for all v ∈ K, where a is a continuous coercive bilinear form.

**Problem.** By the Lions–Stampacchia theorem, every continuous coercive bilinear form on a closed convex set K has a unique variational-inequality solution depending Lipschitz-continuously on f, solving contact and Signorini problems.

**How the definition helps.** On a convex set K, feasible perturbations v − u can only move inward, replacing vanishing first variation with a nonnegativity inequality; for symmetric a this is equivalent to minimizing ½a(u, u) − ⟨f, u⟩ on K, and for nonsymmetric a metric projection turns it into a contraction. The hard work is proving higher Sobolev regularity across the active-constraint boundary.

**Wikipedia:** [Variational inequality](https://en.wikipedia.org/wiki/Variational_inequality). It says: “In mathematics, a variational inequality is an inequality involving a functional, which has to be solved for all possible values of a given variable, belonging usually to a convex set. The mathematical theory of variational inequalities was initially developed to deal with equilibrium problems, precisely the Signorini problem: in that model problem, the functional involved was obtained as the first variation of the involved potential energy.”

**Sources:**

- J.-L. Lions &amp; G. Stampacchia, Variational inequalities (1967)

### Gauge-covariant quartic energies explain superconducting vortices and quantized flux

**Remember:** Coupling ψ to a U(1) gauge field in ∫(\|∇<sub>A</sub> ψ\|² + \|F<sub>A</sub>\|² + λ(\|ψ\|² − 1)²) forces integer-quantized vortices.

*Makes the theorem clean to state or prove.* Rank \#4425. MSC 58E50 (Applications of variational problems in infinite-dimensional spaces to the sciences), 35Q56. arXiv math.AP, math-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Ginzburg–Landau functional couples a complex order-parameter section ψ and a U(1) gauge connection A via E(ψ, A) = ½∫(\|∇<sub>A</sub> ψ\|² + \|F<sub>A</sub>\|² + (λ/2)(\|ψ\|² − 1)²).

**Problem.** Finite-energy solutions on ℝ² carry integer-quantized magnetic flux 2πN equal to the winding number of ψ at infinity, and at critical coupling λ = 1 Bogomol'nyi completion turns minimizers into first-order vortex equations.

**How the definition helps.** Requiring finite potential energy forces \|ψ\| → 1 at infinity so ψ defines a winding degree N ∈ ℤ, and at λ = 1 completing the square bounds E(ψ, A) ≥ π\|N\| by a topological integral. The hard work is Taubes' theorem classifying all N-vortex solutions uniquely by their N zero locations and Bethuel–Brezis–Hélein's singular limit as ε → 0.

**Wikipedia:** [Ginzburg–Landau theory](https://en.wikipedia.org/wiki/Ginzburg%E2%80%93Landau_theory). It says: “In physics, Ginzburg–Landau theory, often called Landau–Ginzburg theory, named after Vitaly Ginzburg and Lev Landau, is a mathematical physical theory used to describe superconductivity. The theory can also be given a general geometric setting, placing it in the context of Riemannian geometry, where in many cases exact solutions can be given.”

**Sources:**

- A. Jaffe &amp; C. Taubes, Vortices and Monopoles (1980)
- F. Bethuel, H. Brezis &amp; F. Hélein, Ginzburg–Landau Vortices (1994)

### A simple eigenvalue crossing zero transversely forces a smooth bifurcating branch

**Remember:** When a simple zero eigenvalue crosses transversely, dividing out the trivial branch yields a smooth bifurcation curve.

*Makes the theorem clean to state or prove.* Rank \#3695. MSC 58E07 (Variational problems in abstract bifurcation theory in infinite-dimensional spaces), 47J15, 35B32. arXiv math.AP, math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A bifurcation point (0, λ₀) of F(x, λ) = 0 with F(0, λ) ≡ 0 is a parameter value where nontrivial solutions branch off the trivial curve; the Crandall–Rabinowitz condition asks that D<sub>x</sub> F(0, λ₀) have a 1D kernel and codimension-1 range with D<sub>xλ</sub> F(0, λ₀)v₀ ∉ ran D<sub>x</sub> F(0, λ₀).

**Problem.** By the Crandall–Rabinowitz theorem, simple-eigenvalue transversality guarantees a unique smooth curve of nontrivial solutions branching from (0, λ₀), while Rabinowitz's global theorem continues odd-multiplicity branches globally.

**How the definition helps.** After Lyapunov–Schmidt reduces the problem to a scalar equation g(s, λ) = 0 with g(0, λ) ≡ 0, dividing by s removes the trivial branch and the transversality hypothesis satisfies the ordinary implicit function theorem for g(s, λ)/s = 0. The hard work in the global Rabinowitz theorem is using Leray–Schauder degree jump across odd eigenvalues.

**Wikipedia:** [Bifurcation theory](https://en.wikipedia.org/wiki/Bifurcation_theory). It says: “Most commonly applied to the mathematical study of dynamical systems, a bifurcation occurs when a small smooth change made to the parameter values (the bifurcation parameters) of a system causes a sudden "qualitative" or topological change in its behavior. Bifurcations occur in both continuous systems (described by ordinary, delay or partial differential equations) and discrete systems (described by maps).”

**Sources:**

- M. G. Crandall &amp; P. H. Rabinowitz, Bifurcation from simple eigenvalues (1971)

### Conformal invariance of Willmore energy makes round spheres unique minimizers

**Remember:** Integrating H² dA gives a Möbius-invariant bending energy bounded below by 4π, uniquely minimized by round spheres.

*Makes the theorem clean to state or prove.* Rank \#4059. MSC 58E15 (Variational problems concerning extremal problems in several variables; Yang-Mills functionals), 53A10, 35G20. arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Willmore energy of a closed immersed surface Σ ⊂ ℝ³ is W(Σ) = ∫\_Σ H² dA (equivalently ∫\_Σ (H² − K) dA + 2πχ(Σ)), measuring squared mean-curvature deviation from a round sphere.

**Problem.** Willmore energy is invariant under all conformal Möbius transformations of ℝ³ ∪ {∞}, obeys W(Σ) ≥ 4π with equality only for round spheres, and obeys W(Σ) ≥ 2π² for every torus (Marques–Neves proof of the Willmore conjecture).

**How the definition helps.** Pointwise (H² − K) dA is conformally invariant, and applying Gauss–Bonnet over the region where K ≥ 0 covers the unit sphere once so ∫ H² dA ≥ ∫<sub>K≥0</sub> K dA ≥ 4π immediately. The hard work for higher genus is Marques–Neves's 5-parameter Almgren–Pitts sweepout proving the Clifford torus minimizes genus-1 Willmore energy.

**Wikipedia:** [Willmore energy](https://en.wikipedia.org/wiki/Willmore_energy). It says: “In differential geometry, the Willmore energy is a quantitative measure of how much a given surface deviates from a round sphere. Mathematically, the Willmore energy of a smooth closed surface embedded in three-dimensional Euclidean space is defined to be the integral of the square of the mean curvature minus the Gaussian curvature.”

**Sources:**

- T. J. Willmore, Riemannian Geometry (1993)
- F. C. Marques &amp; A. Neves, Min-max theory and the Willmore conjecture (2014)

### Kähler energy splitting makes holomorphic maps absolute Dirichlet minimizers

**Remember:** Splitting energy into ∂̄-energy plus a topological Kähler integral proves every holomorphic map minimizes energy.

*True by definition. Confidence: medium.* Rank \#9071. MSC 58E20 (Harmonic maps, etc.). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let u map a Riemann surface with a compatible metric to a Kähler manifold with Kähler form ω(v,w) = g(Jv,w). Let a and b be the derivatives of u along a positively oriented orthonormal frame. The antiholomorphic energy of u is ∫ ½\|b − Ja\|², and u is holomorphic exactly when b = Ja.

**Problem.** A holomorphic map from a closed Riemann surface to a Kähler manifold minimizes Dirichlet energy among all smoothly homotopic maps.

**How the definition helps.** Expanding the square shows that the Dirichlet energy equals ∫ u\*ω plus the antiholomorphic energy. By Stokes' theorem ∫ u\*ω depends only on the homotopy class. A holomorphic map has b = Ja, so its antiholomorphic energy is zero and it minimizes.

**Wikipedia:** [Calibrated geometry](https://en.wikipedia.org/wiki/Calibrated_geometry). It says: “the calibrated submanifolds are the complex submanifolds.”

**Sources:** none listed.

### Conjugate points compute the Morse index of a geodesic

**Remember:** Counting conjugate points (kernels of d exp) along a geodesic equals the negative index of the energy Hessian.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#7097. MSC 58E10 (Variational problems in applications to the theory of geodesics (problems in one independent variable)). arXiv math.DG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The exponential map sends an initial velocity v to the point at time one on the geodesic with that velocity. The conjugate multiplicity at v is the dimension of the kernel of the derivative of this map at v. The kernel consists of the changes of initial velocity that leave the endpoint fixed to first order.

**Problem.** Along a Riemannian geodesic with fixed endpoints, the dimension of the kernel of the energy Hessian equals the conjugate multiplicity at the final endpoint.

**How the definition helps.** Each such change of initial velocity differentiates to a Jacobi field, a solution of the linearized geodesic equation, that is zero at both ends. The second variation formula shows that these Jacobi fields are exactly the kernel of the fixed-endpoint energy Hessian.

**Paper or page:** [On the Cut Locus of Submanifolds of a Finsler Manifold](https://arxiv.org/abs/2307.11045). It says: “J is a Jacobi field along γ, satisfying J(0) = 0 = J(t).”

**Sources:**

- [Wilhelm Klingenberg, Lectures on Closed Geodesics (1978)](https://doi.org/10.1007/978-3-642-61881-9)
- [Aritra Bhowmick, Sachchidanand Prasad, On the Cut Locus of Submanifolds of a Finsler Manifold](https://arxiv.org/abs/2307.11045)

### Second variation stability constrains minimal surfaces in positive curvature

**Remember:** A minimal surface has zero first area variation; nonnegative second variation forces topological rigidity.

*True by definition.* Rank \#6604. MSC 58E12 (Variational problems concerning minimal surfaces (problems in two independent variables)). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A minimal surface, one with zero first variation of area, is two-sided if it has a continuous unit normal. A two-sided minimal surface is stable if every normal variation has nonnegative second derivative of area.

**Problem.** In an oriented three-manifold of positive scalar curvature, each component of a closed two-sided stable minimal surface is a sphere.

**How the definition helps.** On a closed surface the constant normal speed is allowed, and it removes the derivative term from the second derivative of area. Stability and the Gauss equation then give that twice the total Gauss curvature is at least the integral of the positive scalar curvature. Each component is orientable, so the Gauss–Bonnet theorem makes it a sphere.

**Paper or page:** [Minimal surfaces and comparison geometry](https://arxiv.org/abs/2510.04481v1). It says: “then each component of a closed two-sided stable minimal surface”

**Sources:**

- [R. Schoen and S.-T. Yau, Existence of Incompressible Minimal Surfaces and the Topology of Three Dimensional Manifolds with Non-Negative Scalar Curvature (1979)](https://doi.org/10.2307/1971247)

### Axial isotropy subgroups guarantee symmetry-breaking branches of solutions

**Remember:** Restricting equivariant equations to a 1D fixed subspace Fix(Σ) collapses symmetry breaking to 1D bifurcation.

*Makes the theorem clean to state or prove.* Rank \#2834. MSC 58E09 (Group-invariant bifurcation theory in infinite-dimensional spaces), 58E40. arXiv math.DS, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Spontaneous symmetry breaking occurs when a G-invariant energy functional or G-equivariant equation admits solutions whose isotropy subgroup Σ ⊊ G is strictly smaller than G; Σ is axial if dim Fix(Σ) = 1 in the critical kernel.

**Problem.** By the equivariant branching lemma (Cicogna–Vanderbauwhede), every axial isotropy subgroup Σ yields a bifurcating branch of solutions with symmetry Σ, even when the critical eigenvalue has high multiplicity.

**How the definition helps.** Equivariance preserves every fixed-point subspace Fix(Σ), so restricting to an axial Σ collapses a high-multiplicity kernel down to dimension one where Crandall–Rabinowitz applies immediately. The hard work is classifying the isotropy lattice of a group representation to find all axial subgroups.

**Wikipedia:** [Spontaneous symmetry breaking](https://en.wikipedia.org/wiki/Spontaneous_symmetry_breaking). It says: “In particular, it can describe systems where the equations of motion or the Lagrangian obey symmetries, but the lowest-energy vacuum solutions or ground states do not exhibit that same symmetry. When the system goes to one of those vacuum solutions, the symmetry is broken for perturbations around that vacuum even though the entire Lagrangian retains that symmetry.”

**Sources:**

- M. Golubitsky, I. Stewart &amp; D. G. Schaeffer, Singularities and Groups in Bifurcation Theory, Vol. II (1988)

### Three-point normalization prevents disk collapse in Plateau's problem

**Remember:** Pinning three boundary points kills Möbius rescalings, making energy-bounded Plateau disks precompact.

*Rules out counterexamples. Confidence: medium.* Rank \#3113. MSC 58E12 (Variational problems concerning minimal surfaces (problems in two independent variables)). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A Plateau disk for a simple closed curve Γ in Euclidean space is the harmonic extension of a boundary map from the circle onto Γ. The boundary map must be a uniform limit of homeomorphisms that run around Γ in one direction. The disk is normalized if it sends three fixed points of the circle to three prescribed points of Γ in the same cyclic order.

**Problem.** Every sequence of normalized Plateau disks spanning the same curve with uniformly bounded Dirichlet energy has a uniformly convergent subsequence on the closed disk.

**How the definition helps.** Without the three points, conformal maps of the disk can squeeze almost the whole boundary towards one point without changing the energy. With them, the Courant–Lebesgue estimate on short arcs and the monotone boundary maps give uniform continuity across the family. The Arzelà–Ascoli theorem then gives a uniformly convergent subsequence on the boundary, and the maximum principle carries this convergence into the disk.

**Wikipedia:** [Plateau's problem](https://en.wikipedia.org/wiki/Plateau%27s_problem). It says: “Douglas minimized the now-named Douglas integral, while Radó minimized the "energy".”

**Sources:**

- [J. Douglas, Solution of the problem of Plateau (1931)](https://doi.org/10.1090/s0002-9947-1931-1501590-9)

### Morse–Bott nondegeneracy handles symmetric critical manifolds

**Remember:** Requiring the Hessian to be invertible normal to a critical submanifold extends Morse theory to symmetric energies.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#2601. MSC 58E10 (Variational problems in applications to the theory of geodesics (problems in one independent variable)). arXiv math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A submanifold C of minima is Morse–Bott if, at each x in C, the Hessian vanishes exactly on the directions along C and is nondegenerate across C. That is, it has kernel TₓC and gives a bounded isomorphism from the orthogonal complement of TₓC onto that complement's dual.

**Problem.** For loops of square integrable speed on a closed Riemannian manifold, the constant loops form a Morse–Bott submanifold of energy minima.

**How the definition helps.** Moving the base point keeps a loop constant and its energy zero, so these directions form the kernel. Across C the Hessian is a positive multiple of the integral of the squared derivative of the variation field. The periodic Poincaré inequality bounds every mean-zero field by that integral, which gives invertibility.

**nLab:** [Morse theory](https://ncatlab.org/nlab/show/Morse+theory). It says: “Morse theory is the method of studying the topology of a smooth manifold M by the study of Morse functions M → ℝ and their associated gradient flows.”

**Sources:**

- [Wolfgang Ziller, The free loop space of globally symmetric spaces (1977)](https://doi.org/10.1007/BF01390161)
- [Wilhelm Klingenberg, Lectures on Closed Geodesics (1978)](https://doi.org/10.1007/978-3-642-61881-9)

### The Nehari manifold turns mountain-pass saddles into constrained minimizers

**Remember:** Restricting to nonzero u where ⟨f′(u), u⟩ = 0 picks each ray's peak, reducing mountain-pass minimax to infimum.

*True by definition.* Rank \#8570. MSC 58E05 (Abstract critical point theory (Morse theory, Lyusternik-Shnirel'man theory, etc.) in infinite-dimensional spaces). arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let f(u) = ‖u‖²/2 − B(u)/p be an energy on a nonzero real Banach space, with p &gt; 2. Here B is continuous, positive away from zero, and satisfies B(tu) = tᵖB(u) for t &gt; 0. The Nehari set is the set of nonzero u with ‖u‖² = B(u).

**Problem.** Among continuous paths from zero to a nonzero point of nonpositive energy, the infimum of the path maxima of f equals the infimum of f on the Nehari set.

**How the definition helps.** Along each ray t ↦ tu the energy rises to one maximum and then falls without bound, and that maximum lies on the Nehari set. So a ray continued past its peak to negative energy is an admissible path whose maximum is a Nehari value, which gives one inequality. Conversely, homogeneity gives ‖u‖² &gt; B(u) for small nonzero u, while an endpoint of nonpositive energy has ‖u‖² &lt; B(u). So every admissible path crosses the Nehari set, where its energy is at least the Nehari infimum.

**Paper or page:** [Entire Nodal Solutions with Prescribed Symmetry to Caffarelli-Kohn-Nirenberg Equations](https://arxiv.org/abs/2511.11543). It says: “beginning at 0 with non-trivial endpoint of non-positive energy”

**Sources:**

- [Edward Chernysh, Entire Nodal Solutions with Prescribed Symmetry to Caffarelli-Kohn-Nirenberg Equations](https://arxiv.org/abs/2511.11543)

### Lusternik–Schnirelmann category bounds critical points without Morse

**Remember:** The fewest contractible open sets covering a manifold gives a topology-only lower bound on critical points.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8571. MSC 58E05 (Abstract critical point theory (Morse theory, Lyusternik-Shnirel'man theory, etc.) in infinite-dimensional spaces). arXiv math.DG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Lusternik–Schnirelmann category of a manifold is the least number of open sets covering it that can each contract to a point inside the manifold. It is infinite if no finite cover works. A function satisfies the Palais–Smale condition if every sequence with bounded values and derivative norms tending to zero has a convergent subsequence.

**Problem.** Suppose a bounded-below, twice continuously differentiable function on a complete Riemannian Hilbert manifold satisfies the Palais–Smale condition. It has at least as many critical points as the Lusternik–Schnirelmann category of the manifold.

**How the definition helps.** The Palais–Smale condition lets the gradient flow deform sublevel sets across intervals without critical values. So the category of a sublevel set can grow only at critical values. Each critical point raises it by at most one, because a small ball around it contracts.

**nLab:** [Lusternik-Schnirelmann category](https://ncatlab.org/nlab/show/Lusternik-Schnirelmann+category). It says: “A topological space X has Lusternik–Schnirelmann category ≤ n if there is an open cover of X by at most n sets for which the inclusion maps U ↪︎ X are nullhomotopic.”

**Sources:**

- [Mónica Clapp and Dieter Puppe, Invariants of the Lusternik-Schnirelmann type and the topology of critical sets (1986)](https://doi.org/10.1090/S0002-9947-1986-0860382-0)
- [Richard S. Palais, Morse theory on Hilbert manifolds (1963)](https://doi.org/10.1016/0040-9383(63)90013-2)

### Positive linear scalarization recovers every Pareto optimum on convex problems

**Remember:** Minimizing positive sums ∑ w<sub>i</sub> f<sub>i</sub> reduces convex multiobjective optimization to scalar variational problems.

*Makes the theorem clean to state or prove.* Rank \#4426. MSC 58E17 (Multiobjective variational problems, Pareto optimality, applications to economics, etc.), 90C29. arXiv math.OC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Linear scalarization replaces a vector objective (f₁,…,f<sub>k</sub>) by the scalar functional ∑<sub>i=1</sub><sup>k</sup> w<sub>i</sub> f<sub>i</sub>(x) with weights w<sub>i</sub> ≥ 0 (not all zero).

**Problem.** Every minimizer with strictly positive weights w<sub>i</sub> &gt; 0 is Pareto efficient, and conversely when the feasible set and objectives are convex, every Pareto efficient solution minimizes some nonzero nonnegative weighted sum.

**How the definition helps.** Convexity lets Hahn–Banach separate the epigraph of the objective images from the negative orthant at a Pareto point, and the separating hyperplane's normal vector supplies the exact scalarization weights w. The hard work in nonconvex problems is that non-supported Pareto points lie in dents invisible to linear weights.

**Wikipedia:** [Multi-objective optimization](https://en.wikipedia.org/wiki/Multi-objective_optimization). It says: “In multiple-criteria decision making, multi-objective optimization or Pareto optimization (also known as multi-objective programming, vector optimization, multicriteria optimization, or multiattribute optimization) is concerned with mathematical optimization problems involving more than one objective function to be optimized simultaneously.”

**Sources:**

- J. Jahn, Vector Optimization: Theory, Applications, and Extensions (2nd ed., 2011)

### Palais' symmetric criticality reduces critical points to fixed points

**Remember:** For a group-invariant functional, vanishing along fixed-subspace directions implies criticality on the whole space.

*Makes the theorem clean to state or prove.* Rank \#9561. MSC 58E05 (Abstract critical point theory (Morse theory, Lyusternik-Shnirel'man theory, etc.) in infinite-dimensional spaces). arXiv math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The fixed subspace of a group of linear symmetries consists of the vectors that every group element leaves unchanged. An invariant function takes the same value after any symmetry.

**Problem.** Let a compact group act continuously and linearly on a Banach space and preserve a continuously differentiable function. A critical point of the function restricted to the fixed subspace is critical on the full space.

**How the definition helps.** At a fixed point, the derivative of an invariant function does not change when a symmetry moves the direction. Averaging a direction over the group, with the invariant probability measure that compactness provides, gives a fixed direction with the same derivative. At a restricted critical point the derivative vanishes on fixed directions, so it vanishes on every direction.

**Paper or page:** [Nonlocal problem with critical exponential nonlinearity of convolution type: A non-resonant case](https://arxiv.org/abs/2408.00654). It says: “If J : X → ℝ is an H-invariant, C¹ functional”

**Sources:**

- [Richard S. Palais, The principle of symmetric criticality (1979)](https://doi.org/10.1007/BF01941322)
- [Suman Kanungo, Pawan Kumar Mishra, Nonlocal problem with critical exponential nonlinearity of convolution type: A non-resonant case](https://arxiv.org/abs/2408.00654)

### Holomorphic Hopf differentials force harmonic 2-spheres to be conformal

**Remember:** The dz² part of a harmonic map's pullback metric is holomorphic, so on S² it vanishes and makes the map conformal.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9072. MSC 58E20 (Harmonic maps, etc.). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Hopf differential of a surface map u is the dz² part of the pulled-back metric in a complex coordinate z. It vanishes exactly where the derivative scales all directions equally, possibly by zero, so it measures the failure of weak conformality.

**Problem.** Every smooth harmonic map from the Riemann sphere to a Riemannian manifold is weakly conformal, meaning its derivative is conformal or zero.

**How the definition helps.** The harmonic map equation makes the Hopf differential holomorphic. On the Riemann sphere every holomorphic quadratic differential is zero, so the map is weakly conformal.

**Paper or page:** [New examples of harmonic maps to the hyperbolic plane via Bäcklund transformation](https://arxiv.org/abs/2112.06601v3). It says: “the Hopf differential of u is holomorphic”

**Sources:** none listed.

### Broken geodesics reduce loop-space Morse theory to finite dimensions

**Remember:** Piecewise shortest geodesics deform sublevel path spaces onto finite-dimensional manifolds of breakpoints.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#2602. MSC 58E10 (Variational problems in applications to the theory of geodesics (problems in one independent variable)). arXiv math.DG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Fix a partition of the time interval. A broken geodesic is a path that, on each interval of the partition, is the shortest geodesic at constant speed between its two end values.

**Problem.** Fix endpoints and an energy bound E for H¹ paths on a compact Riemannian manifold without boundary, with energy the integral of squared speed. For a sufficiently fine partition, this sublevel deformation retracts onto its broken geodesics in the H¹ topology.

**How the definition helps.** Replacing each piece of a path by the shortest geodesic keeps the joints and does not raise energy. Replacing a growing initial part of each piece gives a continuous deformation onto broken geodesics in the H¹ topology, the norm on the path and its first derivative. The energy bound makes each piece short for a fine partition, so the shortest replacement is unique and depends smoothly on its endpoints.

**nLab:** [geodesic](https://ncatlab.org/nlab/show/geodesic). It says: “A geodesic may not globally minimize the distance between its end points.”

**Sources:**

- [Richard S. Palais, Morse theory on Hilbert manifolds (1963)](https://doi.org/10.1016/0040-9383(63)90013-2)
- [Wilhelm Klingenberg, Lectures on Closed Geodesics (1978)](https://doi.org/10.1007/978-3-642-61881-9)

### Lie algebroids linearize Lie groupoids via an anchor and Leibniz bracket

**Remember:** A bundle bracket plus anchor ρ: A → TM obeying a Leibniz rule linearizes Lie groupoids, foliations, and Poisson manifolds.

*Makes the theorem clean to state or prove.* Rank \#2372. MSC 58H05 (Pseudogroups and differentiable groupoids), 53D17, 20L05. arXiv math.DG, math.SG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A Lie algebroid over a manifold M is a vector bundle A → M equipped with a Lie bracket on its smooth sections Γ(A) and a bundle map ρ: A → TM (the anchor) satisfying the Leibniz rule \[X, fY\] = f\[X, Y\] + (ρ(X)f)Y.

**Problem.** Every Lie groupoid differentiates to a canonical Lie algebroid on the vertical bundle of its source map along the units, unifying Lie algebras, tangent bundles, integrable distributions, and cotangent bundles of Poisson manifolds in one infinitesimal calculus.

**How the definition helps.** Requiring the Leibniz rule forces the anchor ρ to be a Lie algebra homomorphism and builds a Cartan–Chevalley–Eilenberg differential d<sub>A</sub> on Λ•A\*. Global integrability is subtle: unlike Lie's third theorem for Lie algebras, Crainic–Fernandes obstructions determine which Lie algebroids integrate to Lie groupoids.

**Wikipedia:** [Lie algebroid](https://en.wikipedia.org/wiki/Lie_algebroid). It says: “a Lie algebroid is a vector bundle A→M together with a Lie bracket on its space of sections Γ(A) and a vector bundle morphism ρ:A→TM, satisfying a Leibniz rule. Lie algebroids play a similar role in the theory of Lie groupoids that Lie algebras play in the theory of Lie groups: reducing global problems to infinitesimal ones.”

**Sources:**

- K. C. H. Mackenzie, General Theory of Lie Groupoids and Lie Algebroids (2005)

### Pseudogroups axiomatize local geometric structures on manifolds

**Remember:** Closing local homeomorphisms under restriction, composition, inverses, and gluing axiomatizes geometric atlases.

*Makes the theorem clean to state or prove.* Rank \#9562. MSC 58H05 (Pseudogroups and differentiable groupoids), 22F05. arXiv math.DG. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A pseudogroup on a space X is a collection of homeomorphisms between open subsets of X containing the identity and closed under restriction to open subsets, composition where defined, inversion, and gluing across open covers.

**Problem.** Complex, symplectic, foliated, and affine manifold structures are all uniformly defined as maximal atlases whose chart transitions belong to a fixed pseudogroup.

**How the definition helps.** By allowing partially defined maps while enforcing sheaf-like gluing, pseudogroups capture local symmetries that do not extend to global diffeomorphisms. Any pseudogroup Γ immediately generates a category of Γ-manifolds and local equivalence invariants without rebuilding atlas theory each time.

**Wikipedia:** [Pseudogroup](https://en.wikipedia.org/wiki/Pseudogroup). It says: “In mathematics, a pseudogroup is a set of homeomorphisms between open sets of a space, satisfying group-like and sheaf-like properties.”

**Sources:**

- Shoshichi Kobayashi, Transformation Groups in Differential Geometry (1972)
- I. M. Singer and S. Sternberg, The infinite groups of Lie and Cartan (1965)

### Factoring the Laplacian as d\*d makes it symmetric and nonnegative

**Remember:** Writing Δ = d\*d gives ∫(Δf)g = ∫⟨df, dg⟩, proving symmetry and nonnegativity immediately without Green's formula.

*True by definition.* Rank \#1972. MSC 58J05 (Elliptic equations on manifolds, general theory), 35J05. arXiv math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Define the nonnegative Laplacian as Δ = d\*d, where d sends a function to its differential and d\* is its formal adjoint. So ∫ (Δf) g = ∫ ⟨df, dg⟩ for compactly supported smooth f and g.

**Problem.** On smooth compactly supported functions on a Riemannian manifold, the nonnegative Laplacian is symmetric, and its quadratic form is nonnegative.

**How the definition helps.** The pairing ⟨df, dg⟩ is symmetric in f and g and nonnegative when f = g, which proves both claims at once. With the divergence definition each claim needs Green's formula.

**Wikipedia:** [Laplace–Beltrami operator](https://en.wikipedia.org/wiki/Laplace%E2%80%93Beltrami_operator). It says: “are formal adjoints, in the sense that for a compactly supported function”

**Sources:** none listed.

### K-theory pushforward defines the topological index independent of embedding

**Remember:** Pushing an elliptic symbol's K-theory class into K<sub>c</sub>(ℝ²ᴺ) ≅ ℤ defines the topological index intrinsically.

*True by definition.* Rank \#986. MSC 58J20 (Index theory and related fixed-point theorems on manifolds), 19L64. arXiv math.DG, math.KT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Embed the closed manifold X in some ℝᴺ, so T⁎X sits in T⁎ℝᴺ = ℝ²ᴺ. The topological index pushes the compactly supported K-theory class of the elliptic symbol into ℝ²ᴺ, by the normal Thom map and extension by zero. Bott periodicity, K<sub>c</sub>(ℝ²ᴺ) ≅ ℤ, turns the result into an integer.

**Problem.** The topological index of a symbol on a closed manifold does not depend on the chosen Euclidean embedding.

**How the definition helps.** The pushforward respects composition and smooth deformation of embeddings, so it suffices to compare embeddings inside one larger space. In our own comparison, embeddings i and j give (i,0) ≃ (i,j) ≃ (0,j) in ℝᴺ⁺ᴹ by scaling one factor. Each deformation preserves the index, and (i,0) and (0,j) give the same integers as i and j.

**Wikipedia:** [Atiyah–Singer index theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Singer_index_theorem). It says: “This map is independent of the embedding of X in Euclidean space.”

**Sources:**

- [Michael F. Atiyah and Isadore M. Singer, The Index of Elliptic Operators I (1968)](https://doi.org/10.2307/1970715)

### Invertible leading symbols make pseudodifferential operators Fredholm

**Remember:** A pseudodifferential operator with invertible principal symbol off ξ = 0 admits a parametrix and is Fredholm.

*Makes the theorem clean to state or prove.* Rank \#1973. MSC 58J40 (Pseudodifferential and Fourier integral operators on manifolds). arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A classical pseudodifferential operator is elliptic when its leading symbol is invertible at every nonzero covector. The leading symbol is the top-order term of the operator in the frequency variable.

**Problem.** On a compact manifold without boundary, a classical pseudodifferential operator of order m is Fredholm from Hˢ to Hˢ⁻ᵐ exactly when it is elliptic. Here Hˢ is a Sobolev space, and Fredholm means closed range and finite-dimensional kernel and cokernel.

**How the definition helps.** Dividing by the invertible symbol builds an inverse up to a smoothing error. On a compact manifold smoothing errors are compact, so this approximate inverse makes the operator Fredholm. Conversely, if the symbol is singular at some covector, high-frequency wave packets in that direction violate the Fredholm estimate.

**Paper or page:** [Analysis on noncompact manifolds and Index Theory: Fredholm conditions and Pseudodifferential operators](https://arxiv.org/abs/2308.06225v1). It says: “Then P : Hˢ(M; E) → Hˢ⁻ᵐ(M; F) is Fredholm if, and only if, it is elliptic.”

**Sources:**

- [Michael F. Atiyah and Isadore M. Singer, The Index of Elliptic Operators I (1968)](https://math.uchicago.edu/~shmuel/tom-readings/ASI.pdf)

### Wave front sets tell exactly when distributions multiply and pull back

**Remember:** Tracking position and bad frequencies in T\*M \\ 0 tells exactly when distributions pull back or multiply.

*Makes the theorem clean to state or prove.* Rank \#1468. MSC 58J47 (Propagation of singularities; initial value problems on manifolds), 35A27, 32A45. arXiv math.AP, math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The wave front set WF(u) ⊂ T\*M \\ 0 of a distribution u consists of covectors (x, ξ) near which no smooth cutoff φu has rapid Fourier decay in a conic neighborhood of ξ. Its base projection is the classical singular support.

**Problem.** Two distributions u and v have a canonical product whenever WF(u) + WF(v) misses the zero section, and u pulls back along f whenever the conormal bundle of f misses WF(u).

**How the definition helps.** Refining singular support by frequency direction in T\*M \\ 0 separates colliding singularities that oscillate in non-canceling directions. In Fourier space, avoiding opposite singular cones prevents high-frequency convolution blowup, making pullback and multiplication functorial on manifolds.

**Wikipedia:** [Wave front set](https://en.wikipedia.org/wiki/Wave_front_set). It says: “In mathematical analysis, more precisely in microlocal analysis, the wave front (set) WF(f) characterizes the singularities of a generalized function f, not only in space, but also with respect to its Fourier transform at each point.”

**Sources:**

- Lars Hörmander, The Analysis of Linear Partial Differential Operators I (1983), Ch. VIII
- J. J. Duistermaat, Fourier Integral Operators (1996)

### Weyl's law recovers manifold volume and dimension from Laplacian eigenvalues

**Remember:** Counting Laplacian eigenvalues N(λ) below λ asymptotically matches phase-space volume (2π)<sup>−d</sup> ω<sub>d</sub> vol(M) λ<sup>d/2</sup>.

*Makes the theorem clean to state or prove.* Rank \#3696. MSC 58J50 (Spectral problems; spectral geometry; scattering theory on manifolds), 35P20. arXiv math.SP, math.DG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For the nonnegative Laplace–Beltrami operator Δ on a compact d-dimensional Riemannian manifold M (or bounded domain with Dirichlet boundary), the eigenvalue counting function is N(λ) = \#{k: λ<sub>k</sub> ≤ λ}, counted with multiplicity.

**Problem.** As λ → ∞, N(λ) / λ<sup>d/2</sup> converges to (2π)<sup>−d</sup> ω<sub>d</sub> vol(M), where ω<sub>d</sub> is the volume of the unit ball in ℝ<sup>d</sup>, so the spectrum uniquely determines both the dimension and volume of M.

**How the definition helps.** Partitioning M into nearly flat cubes and using Dirichlet–Neumann bracketing (or applying Karamata's Tauberian theorem to the short-time heat trace) translates local Euclidean Fourier counts directly into volume. Controlling sharp error terms requires microlocal wave-equation analysis of closed geodesics.

**Wikipedia:** [Weyl law](https://en.wikipedia.org/wiki/Weyl_law). It says: “Weyl's law describes the asymptotic behavior of eigenvalues of the Laplace–Beltrami operator... the number, N(λ), of Dirichlet eigenvalues (counting their multiplicities) less than or equal to λ satisfies lim<sub>λ→∞</sub> N(λ)/λ<sup>d/2</sup> = (2π)<sup>−d</sup> ω<sub>d</sub> vol(Ω) where ω<sub>d</sub> is a volume of the unit ball in ℝd.”

**Sources:**

- H. Weyl, Das asymptotische Verteilungsgesetz der Eigenwerte linearer partieller Differentialgleichungen, Math. Ann. (1912)

### Heat traces multiply on products and reveal local curvature

**Remember:** Scaling λ-eigenmodes by e<sup>−tλ</sup> defines heat trace ∑ e<sup>−tλ</sup>, multiplying on products with local t → 0 terms.

*True by definition. Confidence: medium.* Rank \#1616. MSC 58J35 (Heat and other parabolic equation methods for PDEs on manifolds). arXiv math.SP, math.DG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The heat operator at time t multiplies each Laplace eigenfunction of eigenvalue λ by exp(−tλ). Its heat kernel is ∑ exp(−tλ)φ(x)φ(y) over an orthonormal eigenbasis φ. The heat trace is ∑ exp(−tλ), the integral of the heat kernel over the diagonal x = y.

**Problem.** On a product of closed Riemannian manifolds with the product metric, the scalar heat kernel equals the product of the two heat kernels. Their heat traces multiply as well.

**How the definition helps.** The product Laplacian is the sum of the factor Laplacians. So products of eigenfunctions of the two factors form an eigenbasis of the product, with eigenvalues λ + μ. Then exp(−t(λ+μ)) = exp(−tλ)exp(−tμ), so the series factors. Setting x = y and integrating gives the product of the traces.

**nLab:** [heat kernel](https://ncatlab.org/nlab/show/heat+kernel). It says: “The heat kernel K for P is then the kernel of an integral operator representing the heat operator”

**Sources:** none listed.

### Lichnerowicz positivity kills the Dirac index under positive scalar curvature

**Remember:** Squaring D to ∇\*∇ + R/4 forces harmonic spinors and the Â-genus to vanish whenever scalar curvature is positive.

*True by definition.* Rank \#5218. MSC 58J20 (Index theory and related fixed-point theorems on manifolds). arXiv math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** On a closed even-dimensional spin manifold, the Dirac operator D is a first-order operator on spinors that exchanges positive and negative spinors. The chiral Dirac operator D⁺ is D restricted to positive spinors.

**Problem.** A closed even-dimensional spin manifold that admits a metric of positive scalar curvature has zero Â genus. The Â genus is a rational number computed from the Pontryagin classes.

**How the definition helps.** The Lichnerowicz formula D² = ∇⁎∇ + R/4, with R the scalar curvature, gives ‖Dψ‖² = ‖∇ψ‖² + ∫R\|ψ\|²/4. If R &gt; 0, this is positive for every nonzero spinor ψ, so D has no kernel and both chiral kernels vanish. By the index theorem the Â genus is the index of D⁺, which is then zero.

**nLab:** [Lichnerowicz formula](https://ncatlab.org/nlab/show/Lichnerowicz+formula). It says: “The crucial point of the formula is that it shows a scalar summand (i.e. 0th order derivative) proportional to the scalar curvature.”

**Sources:**

- [Michael F. Atiyah and Isadore M. Singer, The Index of Elliptic Operators I (1968)](https://doi.org/10.2307/1970715)

### Clifford squaring makes Dirac-type operators automatically elliptic

**Remember:** Requiring σ(ξ)² = −\|ξ\|² gives explicit inverse −σ(ξ)/\|ξ\|², making every Riemannian Dirac operator elliptic.

*True by definition. Confidence: medium.* Rank \#1469. MSC 58J05 (Elliptic equations on manifolds, general theory). arXiv math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The principal symbol σ(ξ) of a first-order operator replaces its derivatives by a covector ξ, here without a factor of i. The operator is Dirac-type if σ(ξ)² = −\|ξ\|² times the identity for every covector ξ.

**Problem.** Every Riemannian Dirac-type operator is elliptic, meaning its symbol is invertible for every nonzero covector.

**How the definition helps.** For ξ ≠ 0, the map −σ(ξ)/\|ξ\|² is an inverse of σ(ξ), so the symbol is invertible. This Riemannian argument is our own generalization of the cited Euclidean example.

**nLab:** [Dirac operator](https://ncatlab.org/nlab/show/Dirac+operator). It says: “In Euclidean space the Dirac operator is elliptic, but not in Minkowski space.”

**Sources:** none listed.

### Coercive weak bilinear forms solve elliptic boundary problems via Lax–Milgram

**Remember:** Integrating by parts into a coercive bilinear form on H¹₀ turns elliptic boundary value problems into unique weak solutions.

*True by definition.* Rank \#2603. MSC 58J32 (Boundary value problems on manifolds), 35J25. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a second-order elliptic PDE on a domain Ω with zero Dirichlet boundary data, the weak formulation seeks u ∈ H¹₀(Ω) such that A(u, φ) = F(φ) for all test functions φ ∈ H¹₀(Ω). The bilinear form A is coercive if A(u, u) ≥ α‖u‖²<sub>H¹</sub> for some constant α &gt; 0.

**Problem.** Whenever A is continuous and coercive on H¹₀(Ω), the Lax–Milgram theorem guarantees a unique weak solution u ∈ H¹₀(Ω) for every continuous linear functional F, depending continuously on F.

**How the definition helps.** Testing against Sobolev functions absorbs one derivative by integration by parts and turns the PDE into inverting a coercive operator on a Hilbert space. Upgrading weak H¹₀ solutions to smooth classical solutions up to the boundary is the separate elliptic regularity step.

**Wikipedia:** [Elliptic boundary value problem](https://en.wikipedia.org/wiki/Elliptic_boundary_value_problem). It says: “We say that the map A is coercive if there is an α&gt;0 for all u,φ∈H01(Ω)... One may show, via the Lax–Milgram lemma, that whenever A(u,φ) is coercive and F(φ) is continuous, then there exists a unique solution u∈H01(Ω) to the weak problem.”

**Sources:**

- L. C. Evans, Partial Differential Equations (2010)

### The even-to-odd Hodge–Dirac index equals the Euler characteristic

**Remember:** Packaging d + d\* from even to odd forms matches its analytic index to the alternating Betti sum χ(M).

*True by definition.* Rank \#3114. MSC 58J20 (Index theory and related fixed-point theorems on manifolds), 58J10. arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The even-to-odd Hodge–Dirac operator is d + d⁎ on even-degree forms, with values in odd-degree forms. Its kernel is the even harmonic forms, and the kernel of its adjoint is the odd harmonic forms.

**Problem.** On a closed oriented Riemannian manifold, the index of the even-to-odd Hodge–Dirac operator is the Euler characteristic.

**How the definition helps.** The index is the number of independent even harmonic forms minus the number of odd ones. The Hodge theorem gives one harmonic form per cohomology class, so this is ∑(−1)ᵏbₖ, the Euler characteristic.

**nLab:** [Hodge theorem](https://ncatlab.org/nlab/show/Hodge+theorem). It says: “Harmonic forms are precisely those in the kernel of d + d\*, which are precisely those in the joint kernel of d and d\*.”

**Sources:** none listed.

### Cheeger's isoperimetric bottleneck bounds the first Laplacian eigenvalue below

**Remember:** Minimizing cut-area over smaller-side volume defines h(M) and immediately bounds the spectral gap via λ₁ ≥ h(M)²/4.

*Makes the theorem clean to state or prove.* Rank \#2172. MSC 58J50 (Spectral problems; spectral geometry; scattering theory on manifolds), 53C20, 49R05. arXiv math.DG, math.SP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Cheeger constant of a closed Riemannian manifold M is h(M) = inf<sub>S</sub> area(S) / min(vol(A), vol(B)), where S ranges over all smooth hypersurfaces dividing M into two disjoint open pieces A and B.

**Problem.** The first nonzero eigenvalue λ₁ of the Laplace–Beltrami operator satisfies Cheeger's universal lower bound λ₁(M) ≥ h(M)²/4, linking spectral gaps directly to geometric bottlenecks.

**How the definition helps.** Applying the coarea formula to the level sets of the first eigenfunction f² turns ∫ \|∇f²\| into an integral of level-set areas bounded below by h(M) times volume, and Cauchy–Schwarz finishes the inequality in lines. Proving Buser's converse upper bound requires Ricci curvature bounds.

**Wikipedia:** [Cheeger constant](https://en.wikipedia.org/wiki/Cheeger_constant). It says: “the Cheeger isoperimetric constant of a compact Riemannian manifold M is a positive real number h(M) defined in terms of the minimal area of a hypersurface that divides M into two disjoint pieces. In 1971, Jeff Cheeger proved an inequality that related the first nontrivial eigenvalue of the Laplace–Beltrami operator on M to h(M).”

**Sources:**

- J. Cheeger, A lower bound for the smallest eigenvalue of the Laplacian, Problems in Analysis (1970)

### Spin structures force integrality of the Â-genus via Dirac index

**Remember:** Lifting frames from SO(n) to Spin(n) builds a chiral Dirac operator whose integer index equals the Â-genus.

*Rules out counterexamples.* Rank \#4810. MSC 58J20 (Index theory and related fixed-point theorems on manifolds). arXiv math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A spin structure on an oriented Riemannian n-manifold lifts its oriented orthonormal frame bundle through the double cover Spin(n) → SO(n). The lift supplies spinor bundles and so a Dirac operator, whose index is an integer.

**Problem.** The Â genus of a closed spin manifold is an integer. The spin requirement excludes the complex projective plane, whose Â genus is −1/8.

**How the definition helps.** In even dimensions, the Atiyah–Singer theorem equates the Â genus with the chiral Dirac index, an integer. In odd dimensions the Â genus is zero, since Â has no term of odd degree. The plane ℂP² is not spin, since w₂ ≠ 0, and its Pontryagin number 3 gives Â = −3/24 = −1/8.

**Wikipedia:** [Atiyah–Singer index theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Singer_index_theorem). It says: “The Â genus is a rational number defined for any manifold, but is in general not an integer.”

**Sources:**

- [Michael F. Atiyah and Isadore M. Singer, The Index of Elliptic Operators I (1968)](https://doi.org/10.2307/1970715)

### Quaternionic spinors force spin 4-manifold signatures to be multiples of 16

**Remember:** Quaternionic structure on 4D spinors makes the chiral Dirac index even, forcing the signature to be divisible by 16.

*True by definition.* Rank \#6137. MSC 58J20 (Index theory and related fixed-point theorems on manifolds). arXiv math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a closed spin four-manifold, the spinor bundles carry quaternionic structures: the quaternions act on each fiber. The chiral Dirac operator, which maps positive spinors to negative spinors, commutes with this action.

**Problem.** On a closed smooth spin four-manifold, the signature of the intersection form on second cohomology is divisible by 16.

**How the definition helps.** The kernel and cokernel of the chiral Dirac operator are then quaternionic vector spaces, so its complex index is even. The index and signature theorems give complex index = −σ/8, where σ is the signature. So 16 divides σ.

**Wikipedia:** [Atiyah–Singer index theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Singer_index_theorem). It says: “In dimension 4 this result implies Rochlin's theorem that the signature of a 4-dimensional spin manifold is divisible by 16”

**Sources:**

- [Michael F. Atiyah and Isadore M. Singer, The Index of Elliptic Operators I (1968)](https://doi.org/10.2307/1970715)

### Characteristic sets pinpoint where operators can hide singularities

**Remember:** The characteristic set where the leading symbol vanishes bounds WF(u) \\ WF(Au), giving microlocal elliptic regularity.

*Makes the theorem clean to state or prove.* Rank \#6605. MSC 58J40 (Pseudodifferential and Fourier integral operators on manifolds). arXiv math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The characteristic set of a pseudodifferential operator A is the set of nonzero covectors where its leading symbol vanishes. The leading symbol is the top-order term of A in the frequency variable.

**Problem.** Let A be a properly supported scalar classical pseudodifferential operator. Outside the characteristic set of A, a distribution u and its image Au have the same wave front set, their singular positions and directions.

**How the definition helps.** Off the characteristic set one can divide by the leading symbol, which builds a local inverse B of A up to a smoothing error. Then BAu = u up to an error smooth in those directions, so A cannot hide a singularity there. Pseudolocality, WF(Au) ⊂ WF(u), gives the other inclusion. Proper support makes these compositions defined.

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “WF(Au) ⊂ WF u ⊂ WF(Au) ∪ Char A.”

**Sources:**

- [Lars Hörmander, Fourier integral operators. I (1971)](https://doi.org/10.1007/BF02392052)

### Commutators define first-order symbols without coordinates

**Remember:** Defining σ<sub>D</sub>(x, df)u = \[D, f\]u cancels lower terms and makes the principal symbol intrinsically coordinate-free.

*True by definition. Confidence: medium.* Rank \#5643. MSC 58J05 (Elliptic equations on manifolds, general theory), 35S05. arXiv math.AP, math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The symbol of a first-order linear differential operator D on sections of a vector bundle E is its commutator with multiplication by a function. At a point x, for a covector ξ, choose f with dfₓ = ξ; then σ<sub>D</sub>(x,ξ)u(x) = D(fu)(x) − f(x)Du(x) for every smooth section u.

**Problem.** At each x, the commutator depends only on the differential df at x and acts linearly on the fiber Eₓ. So the first-order symbol does not depend on the choice of coordinates.

**How the definition helps.** The commutator uses no coordinates, so once it is well defined it is the same in every chart. In local coordinates the product rule cancels every derivative of u and every term of order zero, so the result depends only on dfₓ and linearly on u(x).

**nLab:** [symbol of a differential operator](https://ncatlab.org/nlab/show/symbol+of+a+differential+operator). It says: “where in the commutator on the right we regard multiplication by f as an endomorphism of Γ(E).”

**Sources:** none listed.

### Canonical relations of Fourier integral operators track singular directions

**Remember:** Stationary-phase covectors of a Fourier integral kernel form a Lagrangian relation that maps input wavefront sets to outputs.

*Makes the theorem clean to state or prove.* Rank \#7610. MSC 58J40 (Pseudodifferential and Fourier integral operators on manifolds). arXiv math.AP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Fourier integral operator A has kernel ∫ exp(iφ(x,y,θ)) a(x,y,θ) dθ, an oscillatory integral with a nondegenerate phase φ that is homogeneous in θ. Its stationary points are the points where ∂θφ = 0 and θ ≠ 0. Its canonical relation C pairs the output covector (x,∂ₓφ) with the input covector (y,−∂ᵧφ) at those points.

**Problem.** Suppose both covectors in every pair of C are nonzero, and let f be a compactly supported distribution. Then C pairs each wave front covector of Af, a position and direction where Af is not smooth, with a wave front covector of f.

**How the definition helps.** The wave front set of the kernel lies in the twisted canonical relation, so the wave front calculus for kernels gives WF(Af) ⊂ C ∘ WF(f). The condition that neither covector is zero removes the extra terms where the kernel alone creates singularities.

**Paper or page:** [Ellipsoidal and hyperbolic Radon transforms; microlocal properties and injectivity](https://arxiv.org/abs/2212.00243v1). It says: “WF(Af) ⊂ C ∘ WF(f).”

**Sources:**

- [Lars Hörmander, Fourier integral operators. I (1971)](https://doi.org/10.1007/BF02392052)

### Strong ellipticity yields Gårding's lower Sobolev energy bound

**Remember:** Positivity of the leading symbol's real part on unit covectors turns compactness into Gårding's lower energy inequality.

*Rules out counterexamples.* Rank \#8076. MSC 58J40 (Pseudodifferential and Fourier integral operators on manifolds). arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A scalar classical operator of order 2m is strongly elliptic when the real part of its leading symbol is positive on every unit covector. Since unit covectors form a compact set, this real part is then at least some c &gt; 0 there.

**Problem.** On a compact manifold without boundary, a strongly elliptic operator A of order 2m &gt; 0 satisfies Re ⟨Au,u⟩ ≥ c‖u‖²ₘ − C‖u‖²₀ for every smooth u. Here c &gt; 0 and C ≥ 0 are fixed, and the norms measure square-integrable regularity of the indicated orders.

**How the definition helps.** The uniform bound on the leading symbol gives the main term of the energy estimate, and lower-order terms cost only C‖u‖²₀. On the circle, d²/dθ² is elliptic but sends eⁱⁿᶿ to −n²eⁱⁿᶿ, so its energy is negative and violates the bound.

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “and the symbol a ∈ S²ᵐ is strongly elliptic.”

**Sources:** none listed.

### Real principal type forces singularities along Hamiltonian flows

**Remember:** When a real principal symbol's Hamiltonian flow is non-radial, wave front sets propagate along bicharacteristics.

*Makes the theorem clean to state or prove.* Rank \#8572. MSC 58J47 (Propagation of singularities; initial value problems on manifolds), 58J40. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The wave front set of u lists the positions and directions where u is not smooth. A real leading symbol p generates the Hamiltonian flow with velocity (∂ξp, −∂ₓp), which keeps p constant. Real principal type asks that this velocity never point in the radial frequency direction where p = 0 at nonzero frequency.

**Problem.** Suppose a properly supported scalar classical pseudodifferential operator P has real principal type and Pu is smooth. The wave front set of u consists of entire Hamiltonian trajectories in the zero set of its leading symbol.

**How the definition helps.** Off the zero set of p, elliptic regularity makes u smooth wherever Pu is. On the zero set, the propagation estimate moves smoothness along each trajectory in both directions. So a singular point brings its whole trajectory with it.

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “WF(u) is made of null bicharacteristic curves”

**Sources:**

- [J. J. Duistermaat and Lars Hörmander, Fourier integral operators. II (1972)](https://doi.org/10.1007/BF02392165)

### Iterated carré du champ encodes Ricci curvature in heat flows

**Remember:** Bakry–Émery's Γ₂(f) = ½(L\|∇f\|² − 2⟨∇f, ∇Lf⟩) encodes Ricci lower bounds directly in the heat generator.

*True by definition.* Rank \#8573. MSC 58J35 (Heat and other parabolic equation methods for PDEs on manifolds). arXiv math.SP, math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let Lf = div(∇f) − ⟨∇V,∇f⟩ generate the heat flow Pₜ on a closed Riemannian manifold with smooth weight V. The gradient energy is Γ(f) = \|∇f\|², and its iteration is Γ₂(f) = ½(LΓ(f) − 2⟨∇f,∇Lf⟩). The iteration measures how the heat flow changes the gradient energy.

**Problem.** If Γ₂(f) ≥ KΓ(f) for all smooth f, then Γ(Pₜf) ≤ exp(−2Kt)PₜΓ(f) at every point and every time t ≥ 0.

**How the definition helps.** The definition of Γ₂ makes F(s) = PₛΓ(Pₜ₋ₛf) satisfy F′(s) = 2PₛΓ₂(Pₜ₋ₛf) for 0 ≤ s ≤ t. The hypothesis and positivity of heat flow then give F′(s) ≥ 2KF(s), so F(0) ≤ exp(−2Kt)F(t). This is the inequality Γ(Pₜf) ≤ exp(−2Kt)PₜΓ(f).

**Paper or page:** [A Bakry-Émery approach to Lipschitz transportation on manifolds](https://arxiv.org/abs/2310.02478). It says: “Γ(Pₜf) ≤ exp(−2ρt) Pₜ(Γ(f)).”

**Sources:** none listed.

### Symbol-tested semiclassical measures are invariant under Hamiltonian flow

**Remember:** Defining semiclassical measures via symbol expectations turns \[P<sub>h</sub>, Op<sub>h</sub>(a)\] = (h/i){p,a} into immediate flow invariance.

*Makes the theorem clean to state or prove.* Rank \#7611. MSC 58J40 (Pseudodifferential and Fourier integral operators on manifolds), 81Q20, 35S05. arXiv math.AP, math-ph. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A semiclassical measure of a bounded family uₕ in L² is a measure μ on the cotangent bundle T\*M, the phase space. It satisfies (Opₕ(a)uₕ, uₕ) → ∫ a dμ along a subsequence h → 0, for every compactly supported symbol a. Here Opₕ(a) quantizes a with Planck constant h.

**Problem.** Let Pₕ be self-adjoint and semiclassical with real principal symbol p on a compact manifold, and let (Pₕ − E)uₕ = o(h) with ‖uₕ‖ = 1. Then every semiclassical measure of uₕ lies on {p = E} and is invariant under the Hamiltonian flow of p.

**How the definition helps.** By definition, ∫{p, a} dμ is the limit of the expectation of (i/h)\[Pₕ, Opₕ(a)\], whose symbol is {p, a} up to O(h). That expectation is o(1), since Pₕ is self-adjoint and (Pₕ − E)uₕ = o(h), so ∫{p, a} dμ = 0, which is invariance. The work went into the symbol calculus for the commutator and into the positivity that makes the limits measures.

**Paper or page:** [Sharp decay rate for the damped wave equation with convex-shaped damping](https://arxiv.org/abs/2106.11782v3), [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “The semiclassical measure μ is invariant by the flow φₜ, i.e. φₜ\*μ=μ.”

**Sources:**

- [Gérard, P. (1991). Microlocal defect measures. Communications in Partial Differential Equations 16, 1761–1794.](https://doi.org/10.1080/03605309108820822)
- [Sharp decay rate for the damped wave equation with convex-shaped damping, arXiv:2106.11782v3](https://arxiv.org/abs/2106.11782v3)

### Dirichlet and Neumann energy domains bracket eigenvalues across cuts

**Remember:** Ordering form domains H¹₀ ⊂ H¹(M) ⊂ H¹(M\\Σ) makes min-max immediately sandwich closed-manifold eigenvalues between cuts.

*True by definition. Confidence: medium.* Rank \#10336. MSC 58J50 (Spectral problems; spectral geometry; scattering theory on manifolds). arXiv math.SP, math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Define each Laplacian by the gradient energy ∫\|∇f\|² on a domain of functions. The Neumann domain is all square-integrable functions with square-integrable weak first derivatives; the Dirichlet domain keeps those with zero boundary trace.

**Problem.** Cut a closed Riemannian manifold along a smooth separating hypersurface and combine the spectra of the pieces with multiplicity. At each index the Neumann eigenvalue is at most the uncut eigenvalue, which is at most the Dirichlet eigenvalue.

**How the definition helps.** After cutting, Dirichlet functions on the pieces glue to uncut functions, and uncut functions restrict to Neumann functions on the pieces. The min-max formula raises eigenvalues when the energy domain shrinks, which gives both inequalities. The trace theorem identifies uncut functions with pairs whose traces match.

**Wikipedia:** [Min-max theorem](https://en.wikipedia.org/wiki/Min-max_theorem). It says: “The min-max theorem also applies to (possibly unbounded) self-adjoint operators.”

**Sources:** none listed.

### Geodesic completeness forces minimal and maximal L² derivatives to agree

**Remember:** Complete metrics admit bounded-gradient cutoffs, forcing minimal and maximal L² exterior derivatives to coincide.

*Rules out counterexamples.* Rank \#9073. MSC 58J10 (Differential complexes). arXiv math.AP, math.DG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The maximal exterior derivative acts on every L² form whose weak derivative is also L². The minimal one acts only on L² limits of compactly supported smooth forms whose derivatives also converge in L².

**Problem.** On a complete Riemannian manifold without boundary, the minimal and maximal exterior derivatives on L² forms coincide.

**How the definition helps.** The two derivatives agree if every form of the maximal domain can be cut off to compact support with little change in its derivative. On a complete manifold, distance cutoffs χ have \|∇χ\| ≤ 1/R, so χα → α and d(χα) = χdα + dχ∧α → dα in L². Our own proof then smooths the compactly supported forms. On the incomplete interval (0,1), the constant 1 lies in the maximal domain, but minimal-domain functions vanish at the ends.

**Paper or page:** [Lipschitz-homotopy invariants:L²-cohomology, Roe index and ρ-class](https://arxiv.org/abs/2109.07400v1). It says: “Then the maximal and the minimal domain of the exterior derivative coincide”

**Sources:**

- [M. P. Gaffney, The Heat Equation Method of Milgram and Rosenbloom for Open Riemannian Manifolds (1954)](https://doi.org/10.2307/1969846)

### Subtracting retarded and advanced Green operators builds a causal propagator

**Remember:** Taking G = G⁺ − G⁻ on a globally hyperbolic spacetime yields a formally skew-adjoint propagator encoding all wave solutions.

*True by definition.* Rank \#9074. MSC 58J45 (Hyperbolic equations on manifolds). arXiv math.DG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A retarded Green operator G⁺ of a differential operator P satisfies PG⁺f = G⁺Pf = f for compactly supported smooth f. Also G⁺f is supported in the causal future of the support of f. The advanced operator G⁻ uses the causal past instead, and the causal propagator is G⁺ − G⁻.

**Problem.** Let P be formally self-adjoint and Green-hyperbolic, meaning it has both Green operators, on a globally hyperbolic spacetime. Then its causal propagator G is formally skew adjoint: ⟨Gf,g⟩ = −⟨f,Gg⟩ for compactly supported smooth f and g.

**How the definition helps.** For formally self-adjoint P, the formal adjoint of G⁺ is G⁻, so taking adjoints swaps the two terms and flips the sign. In our own explanation, ⟨G⁺f,g⟩ = ⟨f,G⁻g⟩ follows by integrating by parts in ⟨G⁺f,PG⁻g⟩. Global hyperbolicity makes the causal future of supp f meet the causal past of supp g in a compact set, so no boundary terms appear.

**nLab:** [Green hyperbolic partial differential equation](https://ncatlab.org/nlab/show/Green+hyperbolic+partial+differential+equation). It says: “are formally adjoint differential operators, up to a sign”

**Sources:**

- [Christian Bär, Green-Hyperbolic Operators on Globally Hyperbolic Spacetimes](https://doi.org/10.1007/s00220-014-2097-7)

### Sunada's almost-conjugate subgroups build isospectral manifolds

**Remember:** Subgroups meeting every conjugacy class equally force their quotient covers to share identical Laplace spectra.

*True by definition.* Rank \#10684. MSC 58J53 (Isospectrality). arXiv math.SP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let a finite group G act freely by isometries on a closed hyperbolic surface X. Subgroups H and J are almost conjugate if they contain the same number of elements of each conjugacy class of G.

**Problem.** If H and J are almost conjugate, the quotient surfaces X/H and X/J have the same Laplace eigenvalues, including multiplicities.

**How the definition helps.** The eigenfunctions on X/H are the H-fixed eigenfunctions on X. The dimension of the H-fixed part of an eigenspace is the average over H of its character. That average depends only on class counts, so each eigenspace of X has H-fixed and J-fixed parts of equal dimension.

**Wikipedia:** [Isospectral](https://en.wikipedia.org/wiki/Isospectral). It says: “are subgroups of G meeting each conjugacy class of G in the same number of elements”

**Sources:**

- [Toshikazu Sunada, Riemannian Coverings and Isospectral Manifolds (1985).](https://doi.org/10.2307/1971195)

### Stationary phase localizes oscillatory integrals to critical-point Hessians

**Remember:** Rapid oscillations cancel away from ∇f = 0, localizing ∫ g e<sup>ikf</sup> to O(k<sup>−n/2</sup>) sums weighted by \|det Hess f\|<sup>−1/2</sup>.

*Makes the theorem clean to state or prove.* Rank \#2373. MSC 58K55 (Asymptotic behavior of solutions to equations on manifolds), 41A60, 58J37. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An oscillatory integral I(k) = ∫<sub>M</sub> g(x) exp(i k f(x)) dx has stationary points where the phase gradient ∇f vanishes. A stationary point x<sub>0</sub> is nondegenerate if det Hess f(x<sub>0</sub>) ≠ 0, with Hessian signature sgn Hess f(x<sub>0</sub>).

**Problem.** As k → ∞, away from stationary points I(k) decays faster than every power of k, and each nondegenerate critical point contributes (2π/k)<sup>n/2</sup> \|det Hess f(x<sub>0</sub>)\|<sup>−1/2</sup> exp(ikf(x<sub>0</sub>) + (iπ/4) sgn Hess f(x<sub>0</sub>)) g(x<sub>0</sub>) + O(k<sup>−n/2−1</sup>).

**How the definition helps.** Repeated integration by parts using L = (∇f · ∇)/(ik\|∇f\|²) kills regions with ∇f ≠ 0 rapidly, while the Morse lemma reduces each nondegenerate critical point to an exact Fresnel Gaussian integral. Degenerate critical points yield slower decay exponents governed by Arnold's singularity oscillation index.

**Wikipedia:** [Stationary phase approximation](https://en.wikipedia.org/wiki/Stationary_phase_approximation). It says: “Letting Σ denote the set of critical points of the function f (i.e. points where ∇f=0), under the assumption that g is either compactly supported or has exponential decay, and that all critical points are nondegenerate (i.e. det(Hess(f(x0))) ≠ 0 for x0∈Σ) we have the following asymptotic formula, as k→∞... Here Hess(f) denotes the Hessian of f, and sgn(Hess(f)) denotes the signature of the Hessian.”

**Sources:**

- L. Hörmander, The Analysis of Linear Partial Differential Operators I (1983)

### Thom's seven elementary catastrophes classify stable bifurcations up to codimension 4

**Remember:** Structural stability with ≤ 4 control parameters restricts all generic gradient bifurcations to seven explicit polynomials.

*Makes the theorem clean to state or prove.* Rank \#3115. MSC 58K35 (Catastrophe theory), 58K60. arXiv math.DG, math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In catastrophe theory, an elementary catastrophe is a structurally stable r-parameter unfolding V(x; c) of a degenerate critical point of a smooth potential function V: ℝ<sup>n</sup> → ℝ, studied up to parameter-dependent diffeomorphism.

**Problem.** For r ≤ 4 control parameters (e.g., spacetime), every structurally stable local bifurcation of equilibria is equivalent to a quadratic Morse part plus one of Thom's seven elementary catastrophes: fold, cusp, swallowtail, butterfly, and the hyperbolic, elliptic, and parabolic umbilics.

**How the definition helps.** Codimension ≤ 4 bounds the corank to at most 2 via Thom's splitting lemma and bounds the Jacobian algebra dimension to ≤ 5, yielding a finite list of universal unfoldings. Proving that no continuous moduli appear until codimension 6 requires Mather's finite determinacy and versality machinery.

**Wikipedia:** [Catastrophe theory](https://en.wikipedia.org/wiki/Catastrophe_theory). It says: “Catastrophe theory analyzes degenerate critical points of the potential function... If the potential function depends on two or fewer active variables, and four or fewer active parameters, then there are only seven generic structures for these bifurcation geometries, with corresponding standard forms.”

**Sources:**

- R. Thom, Structural Stability and Morphogenesis (1972)

### Thom's splitting lemma isolates the degenerate corank of any critical point

**Remember:** Splitting off nondegenerate Hessian directions writes any germ as a Morse quadratic plus a higher-order residual.

*Makes the theorem clean to state or prove.* Rank \#5219. MSC 58K05 (Critical points of functions and mappings on manifolds), 58K40. arXiv math.DG, math.AG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Given a smooth function germ f: (ℝ<sup>n</sup>, 0) → (ℝ, 0) with a degenerate critical point at 0 whose Hessian has kernel W of dimension c (the corank) and complementary nondegenerate subspace V, a splitting coordinates diffeomorphism Φ(x, y) = (ϕ(x, y), y) decouples V from W.

**Problem.** Every smooth function germ near a critical point of corank c is smoothly equivalent to a sum of signed squares in n − c variables plus a residual smooth function h(y) on the c-dimensional kernel whose 2-jet vanishes.

**How the definition helps.** Applying the parameterized Morse lemma to the nondegenerate directions V strips away all quadratic variables cleanly, leaving singularity classification to depend only on the corank c. Classifying the residual higher-order germ h(y) on W is where finite determinacy and Arnold's lists begin.

**Wikipedia:** [Splitting lemma (functions)](https://en.wikipedia.org/wiki/Splitting_lemma_%28functions%29). It says: “Let f:(ℝn,0)→(ℝ,0) be a smooth function germ, with a critical point at 0... Let V be a subspace of ℝn such that the restriction f\|V is non-degenerate... Let W be any complementary subspace to V. Then there is a change of coordinates Φ(x,y) = (ϕ(x,y), y) with x∈V, y∈W, and a smooth function h on W.”

**Sources:**

- T. Bröcker &amp; L. Lander, Differentiable Germs and Catastrophes (1975)

### Folds and cusps exhaust all generic singularities of maps from surfaces to the plane

**Remember:** For a surface mapped to ℝ², restricting kernel tangencies to at most first order leaves only folds and cusps.

*Makes the theorem clean to state or prove.* Rank \#3697. MSC 58K30 (Global theory of singularities), 58K40. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a smooth map f: M² → ℝ², a fold point has local form (x, y) ↦ (x, y²), while a cusp (pleat) point has local form (x, y) ↦ (x, xy + y³), where the derivative kernel becomes simply tangent to the fold curve and the image curve reverses direction in a cusp.

**Problem.** By Whitney's theorem (1955), an open dense set of smooth maps from a closed surface to the plane has only regular points, fold curves, and isolated cusp points as singularities.

**How the definition helps.** Codimension counting in 2-jet space shows rank-0 points have codimension 4 (&gt; 2) and higher kernel tangencies have codimension ≥ 3 (&gt; 2), leaving only folds (codimension 1) and cusps (codimension 2). Putting these germs into exact polynomial normal forms requires smooth coordinate changes via Malgrange preparation.

**Wikipedia:** [Cusp (singularity)](https://en.wikipedia.org/wiki/Cusp_%28singularity%29). It says: “a cusp, sometimes called spinode in old texts, is a point on a curve where a moving point must reverse direction. A cusp is thus a type of singular point of a curve... Cusps are local singularities in the sense that they involve only one value of the parameter t, in contrast to self-intersection points.”

**Sources:**

- H. Whitney, On singularities of mappings of Euclidean spaces I: Mappings of the plane into the plane, Ann. of Math. (1955)

### The Whitney umbrella models the unique stable pinch-point of surfaces in 3-space

**Remember:** The cross-cap map (u, v) ↦ (u, uv, v²) is smoothly stable and models every generic rank-1 singularity of a surface in ℝ³.

*Makes the theorem clean to state or prove.* Rank \#8077. MSC 58K25 (Stability theory for manifolds), 58K40. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Whitney umbrella (cross-cap) is the singular surface in ℝ³ parametrized by (u, v) ↦ (u, uv, v²), cutting out the implicit locus x²z = y² where a line of double points terminates at an isolated pinch point at the origin.

**Problem.** By Whitney's theorem on maps of surfaces into 3-manifolds, every generic smooth map from a surface into ℝ³ has only immersions, transverse double curves, triple points, and isolated pinch points locally diffeomorphic to the Whitney umbrella.

**How the definition helps.** Checking infinitesimal stability directly on (u, uv, v²) confirms that small perturbations only shift the pinch point without destroying it. Proving that no other singularity survives generically uses jet transversality to classify codimension-2 rank drops.

**Wikipedia:** [Whitney umbrella](https://en.wikipedia.org/wiki/Whitney_umbrella). It says: “the Whitney umbrella or Whitney's umbrella, named after American mathematician Hassler Whitney... is a specific self-intersecting ruled surface placed in three dimensions.”

**Sources:**

- H. Whitney, The singularities of a smooth n-manifold in (2n−1)-space, Ann. of Math. (1944)

### Distinct critical values make a Morse function smoothly stable

**Remember:** Requiring Morse critical points to take distinct values prevents target collisions, making excellent Morse functions stable.

*Rules out counterexamples. Confidence: medium.* Rank \#10685. MSC 58K25 (Stability theory for manifolds), 58K05. arXiv math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An excellent Morse function has an invertible Hessian at every critical point and gives distinct critical points distinct values.

**Problem.** On a closed smooth manifold, every sufficiently small smooth perturbation of an excellent Morse function differs from it by source and target coordinate changes.

**How the definition helps.** Distinct values let one target coordinate change move each critical value independently. Morse coordinates handle the critical points, and integrating a vector field handles the rest. For cos(2θ) on the circle, raising one of the two equal maxima changes the number of critical values, which no coordinate change can undo.

**Wikipedia:** [Morse theory](https://en.wikipedia.org/wiki/Morse_theory). It says: “two critical points are at the same height, which can be resolved by a slight perturbation of f.”

**Sources:**

- [Martin Golubitsky and Victor Guillemin, Stable Mappings and Their Singularities](https://doi.org/10.1007/978-1-4615-7904-5)

### Multijet transversality rules out generic quadruple points of surfaces

**Remember:** Evaluating maps on tuples of distinct points lets diagonal transversality rule out quadruple points of surfaces in ℝ³.

*Rules out counterexamples.* Rank \#9075. MSC 58K30 (Global theory of singularities), 57R35. arXiv math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The four-point multijet of order zero records the values of a map at four distinct ordered source points. A quadruple point is where all four values agree, so the multijet lands in the diagonal of the fourth power of the target.

**Problem.** For a generic smooth map from a surface to a three-manifold, the four-point multijet is transverse to the diagonal and there are no quadruple points. Here generic means on a set containing a countable intersection of open dense sets in the smooth Whitney topology.

**How the definition helps.** The multijet transversality theorem makes the multijet of a generic map transverse to the diagonal. Four points on a surface give a space of dimension eight, and the diagonal has codimension nine, so transverse means disjoint. Distinct source points matter, because the tuple (x,x,x,x) would be a coincidence for every map.

**nLab:** [transversal maps](https://ncatlab.org/nlab/show/transversal+maps). It says: “Maps f: X → Z, g: Y → Z with dim(X)+dim(Y) &lt; dim(Z) are transversal iff their images are disjoint.”

**Sources:**

- [John N. Mather, Stability of C∞ Mappings V. Transversality](https://doi.org/10.1016/0001-8708(70)90028-9)

### Fiberwise Hessian nondegeneracy preserves parameters in Morse coordinates

**Remember:** Invertibility of the fiber Hessian makes critical points a smooth graph and puts F(u,x) into parameter-fixing Morse form.

*Rules out counterexamples.* Rank \#8574. MSC 58K05 (Critical points of functions and mappings on manifolds). arXiv math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let F(u,x) be a smooth real function of a parameter u and a variable x. A fiber critical point is a critical point of x ↦ F(u,x) for fixed u. It is fiberwise nondegenerate if the Hessian of F in x alone is invertible there.

**Problem.** Near a fiberwise nondegenerate critical point, the fiber critical points form a smooth graph x = c(u). Coordinates that fix u express F as its value on the graph plus a fixed sum of signed squares.

**How the definition helps.** The invertible fiber Hessian lets the implicit function theorem solve ∂ₓF(u,x) = 0 as x = c(u). The Morse lemma with parameters, after centering on the graph and subtracting F(u,c(u)), gives the signed squares. For F(u,x) = ux the full Hessian is invertible, but ∂ₓF = u vanishes only on u = 0, not on a graph over u.

**nLab:** [Morse lemma](https://ncatlab.org/nlab/show/Morse+lemma). It says: “The Morse lemma states that for any nondegenerate critical point p of f there is a chart φ: U → ℝⁿ around p such that the function in these coordinates is quadratic”

**Paper or page:** [Local intersections of Lagrangian manifolds correspond to catastrophe theory](https://arxiv.org/abs/1811.10165v5). It says: “There exists a change of coordinates K on a neighbourhood of 0”

**Sources:** none listed.

### The ddᶜ differential proves compact Kähler manifolds are formal

**Remember:** Introducing dᶜ = i(∂̄ − ∂) links a compact Kähler manifold's de Rham algebra directly to its cohomology.

*True by definition.* Rank \#3743. MSC 58A14 (Hodge theory in global analysis). arXiv math.DG, math.AP. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** On a complex manifold put dᶜ = i(∂̄ − ∂). The dᶜ-closed forms are an algebra with differential d, which maps into all forms by inclusion and onto dᶜ-cohomology by projection. An algebra is formal when maps like these, preserving products and inducing isomorphisms on cohomology, link it to its cohomology.

**Problem.** The real de Rham algebra of a compact Kähler manifold is formal.

**How the definition helps.** On a compact Kähler manifold the ddᶜ lemma says a form closed under d and dᶜ and exact for one of them is ddᶜ of a form. It makes d induce zero on dᶜ-cohomology and makes both maps isomorphisms on cohomology. So no multiplicative choice of harmonic representatives is needed.

**Wikipedia:** [Kähler manifold](https://en.wikipedia.org/wiki/K%C3%A4hler_manifold). It says: “A related result is that every compact Kähler manifold is formal in the sense of rational homotopy theory.”

**Sources:**

- [P. Deligne, P. Griffiths, J. Morgan, and D. Sullivan, Real homotopy theory of Kähler manifolds (1975)](https://doi.org/10.1007/BF01389853)

### In smooth sets, every differential form pulls back from one universal form

**Remember:** A smooth set is a sheaf on Cartesian spaces ℝᵏ; an n-form is a map to Ωⁿ, so Yoneda makes id\_Ωⁿ universal.

*True by definition.* Rank \#10512. MSC 58A03 (Topos-theoretic approach to differentiable manifolds), 58A10. arXiv math.DG, math.CT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A smooth set is a sheaf on the Cartesian spaces ℝᵏ and the smooth maps between them. The sheaf Ωⁿ assigns to each Cartesian space its smooth n-forms, with pullback along smooth maps. An n-form on a smooth set X is a morphism of sheaves X → Ωⁿ, and the identity of Ωⁿ is the universal n-form.

**Problem.** For every smooth set X, each differential n-form on X is the pullback of one universal n-form along a map X → Ωⁿ. For n ≥ 1, Ωⁿ is a smooth set but not a diffeological space, a smooth set whose plots are determined by their maps of points.

**How the definition helps.** Any form α: X → Ωⁿ is the pullback of the universal form along α, since id ∘ α = α. For n ≥ 1, Ωⁿ has one point but many plots, such as the zero and volume forms on ℝⁿ. A diffeological plot is determined by its point map, so Ωⁿ is not diffeological.

**nLab:** [geometry of physics -- smooth sets](https://ncatlab.org/nlab/show/geometry+of+physics+--+smooth+sets), [smooth set](https://ncatlab.org/nlab/show/smooth+set). It says: “This statement is of course in a way a big tautology. Nevertheless it is a very useful tautology to make explicit.”

**Sources:**

- [Urs Schreiber, Differential cohomology in a cohesive infinity-topos (2013), arXiv:1310.7930](https://arxiv.org/abs/1310.7930)

### Derived intersections represent cobordism cup products without transversality

**Remember:** Taking homotopy pullbacks in derived smooth manifolds makes \[A\] ⌣ \[B\] = \[A ×ʰ<sub>X</sub> B\] hold with no transversality.

*Makes the theorem clean to state or prove.* Rank \#10138. MSC 58A05 (Differentiable manifolds, foundations), 14A30, 55N22. arXiv math.DG, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For embeddings A → X and B → X, their derived intersection A ×ʰ<sub>X</sub> B is the homotopy pullback in derived smooth manifolds. It always exists, and it is the ordinary intersection when A and B are transverse.

**Problem.** Let A and B be closed embedded submanifolds of X. In unoriented cobordism of X, their classes satisfy \[A\] ⌣ \[B\] = \[A ×ʰ<sub>X</sub> B\], even without transversality.

**How the definition helps.** Spivak’s theorem identifies the cobordism class of the derived intersection with the cup product \[A\] ⌣ \[B\]. No transversality is needed, because the homotopy pullback exists for every pair of embeddings.

**nLab:** [derived smooth manifold](https://ncatlab.org/nlab/show/derived+smooth+manifold). It says: “By using derived smooth manifolds instead of ordinary smooth manifolds here, the condition that f be transversal to B could be dropped.”

**Sources:**

- [David I. Spivak, Derived smooth manifolds, Duke Math. J. 153 (2010), arXiv:0810.5174](https://arxiv.org/abs/0810.5174)

### Spectral triples reconstruct Riemannian spin manifolds from operator spectra

**Remember:** Packaging an algebra A, Hilbert space H, and Dirac operator D with compact resolvent encodes spin geometry algebraically.

*Makes the theorem clean to state or prove.* Rank \#4872. MSC 58B34 (Noncommutative geometry (à la Connes)), 46L87, 58J42. arXiv math.OA, math.DG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** A spectral triple (A, H, D) consists of an involutive algebra A represented on a Hilbert space H together with an unbounded self-adjoint operator D having compact resolvent and bounded commutators \[D, a\] for all a ∈ A.

**Problem.** By Connes' reconstruction theorem, a commutative spectral triple satisfying regularity, orientability, finiteness, and Poincaré-duality axioms is canonically isomorphic to (C∞(M), L²(S), D<sub>M</sub>) for a unique compact Riemannian spin manifold M.

**How the definition helps.** Encoding coordinates in A and the metric in \[D, a\] moves differential geometry entirely into Hilbert-space operator theory, where noncommutative algebras work on the same footing as manifolds. The hard work in Connes' reconstruction theorem is building smooth local charts from the Hochschild orientation cycle.

**Wikipedia:** [Spectral triple](https://en.wikipedia.org/wiki/Spectral_triple). It says: “In noncommutative geometry and related branches of mathematics and mathematical physics, a spectral triple is a set of data which encodes a geometric phenomenon in an analytic way. The definition typically involves a Hilbert space, an algebra of operators on it and an unbounded self-adjoint operator, endowed with supplemental structures. It was conceived by Alain Connes who was motivated by the Atiyah-Singer index theorem and sought its extension to 'noncommutative' spaces.”

**Sources:**

- A. Connes, Noncommutative Geometry (1994)
- A. Connes, On the spectral characterization of manifolds (2013)

### Connes' trace theorem turns the Dixmier trace into a local integral

**Remember:** For order −n pseudodifferential operators, the singular Dixmier trace equals the local cosphere symbol residue.

*Makes the theorem clean to state or prove.* Rank \#8727. MSC 58B34 (Noncommutative geometry (à la Connes)), 58J42, 46L51. arXiv math.OA, math.DG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Take a scalar classical pseudodifferential operator of order −n on a closed n-manifold. Its residue is the integral of its symbol term of homogeneous degree −n over the unit cosphere bundle. The integral uses the canonical density and no factor (2π)⁻ⁿ, and it sees only that one symbol term.

**Problem.** On a closed n-manifold with n &gt; 0, every Dixmier trace of a scalar classical operator of order −n equals its residue divided by n(2π)ⁿ. Thus the Dixmier trace of f(1 + Δ)⁻ⁿᐟ² is a constant times the integral of smooth f against Riemannian volume.

**How the definition helps.** Connes' trace theorem does the real work: it equates every Dixmier trace with the residue divided by n(2π)ⁿ. The residue reads one symbol term, so the Dixmier trace becomes a local integral. For f(1 + Δ)⁻ⁿᐟ² the degree −n symbol on the unit cosphere is f. Integrating over each cosphere fiber gives a constant times the integral of f against Riemannian volume.

**Wikipedia:** [Singular trace](https://en.wikipedia.org/wiki/Singular_trace). It says: “Connes (1988) showed that Wodzicki's noncommutative residue (Wodzicki 1984) of a pseudodifferential operator on a manifold M of order -dim(M) is equal to its Dixmier trace.”

**Sources:**

- [Alain Connes, The action functional in noncommutative geometry, Communications in Mathematical Physics 117 (1988)](https://doi.org/10.1007/BF01218391)
- [Mariusz Wodzicki, Local invariants of spectral asymmetry, Inventiones Mathematicae 75 (1984)](https://doi.org/10.1007/BF01403095)

### C\*-algebraic coproducts give compact quantum groups Haar states and Peter–Weyl

**Remember:** Axiomatizing a unital C\*-algebra with a coassociative dense-cancellation coproduct guarantees a unique Haar state.

*Makes the theorem clean to state or prove.* Rank \#9716. MSC 58B32 (Geometry of quantum groups), 46L67. arXiv math.OA, math.QA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A compact quantum group (Woronowicz) is a unital C\*-algebra A with a unital \*-homomorphism Δ: A → A ⊗ A that is coassociative and satisfies the cancellation density conditions Δ(A)(1 ⊗ A) and Δ(A)(A ⊗ 1) dense in A ⊗ A.

**Problem.** Every compact quantum group admits a unique left- and right-invariant Haar state, and its finite-dimensional unitary corepresentations decompose completely via a noncommutative Peter–Weyl theorem.

**How the definition helps.** Replacing points by a noncommutative algebra of continuous functions turns group multiplication into a coproduct Δ, and Woronowicz's cancellation axioms substitute for group inverses to force Haar-state convergence. The hard work is constructing the Haar state by convolution averaging and proving unitarizability of corepresentations.

**Wikipedia:** [Compact quantum group](https://en.wikipedia.org/wiki/Compact_quantum_group). It says: “In mathematics, compact quantum groups are generalisations of compact groups, where the commutative C∗-algebra of continuous complex-valued functions on a compact group is generalised to an abstract structure on a not-necessarily commutative unital C∗-algebra, which plays the role of the "algebra of continuous complex-valued functions on the compact quantum group".”

**Sources:**

- S. L. Woronowicz, Compact matrix pseudogroups (1987)

### Discrete dimension spectra make the Connes–Moscovici index formula local

**Remember:** Poles of zeta traces Tr(b\|D\|⁻ᶻ) localize the Chern character into residues, giving an algebraic index formula.

*Makes the theorem clean to state or prove.* Rank \#3744. MSC 58B34 (Noncommutative geometry (à la Connes)), 19K56, 58J20. arXiv math.OA, math.KT. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The dimension spectrum of a spectral triple (A,H,D) is the set of poles of the zeta functions z ↦ Tr(b\|D\|⁻ᶻ). Here b runs over the algebra generated by A, \[D,A\] and their iterated commutators with \|D\|, and \|D\|⁻ᶻ is taken off the kernel of D. The dimension spectrum is simple and discrete if these poles are simple and form a discrete set.

**Problem.** For a regular finitely summable spectral triple with simple discrete dimension spectrum, the Connes–Moscovici local cocycle represents the periodic Chern character. Its components are residues of products of algebra elements, iterated commutators and powers of \|D\|, plus a finite-part term in degree zero.

**How the definition helps.** The Connes–Moscovici cocycle is built from residues of these zeta functions, and the dimension spectrum says where they can have poles. A residue ignores trace-class errors, so it is local. The Connes–Moscovici local index theorem proves that this residue cocycle represents the Chern character.

**Wikipedia:** [Spectral triple](https://en.wikipedia.org/wiki/Spectral_triple), [Noncommutative geometry](https://en.wikipedia.org/wiki/Noncommutative_geometry). It says: “The local index formula of Connes and Moscovici gives a way to compute index pairings for suitable spectral triples using local expressions in cyclic cohomology.”

**Sources:**

- [A. Connes, H. Moscovici, The local index formula in noncommutative geometry, Geom. Funct. Anal. 5 (1995) 174–243](https://doi.org/10.1007/BF01895667)

### The spectral action recovers the Einstein–Hilbert action from Dirac eigenvalues

**Remember:** Summing a cutoff f(D/Λ) over Dirac eigenvalues expands asymptotically into volume plus Einstein–Hilbert gravity.

*Makes the theorem clean to state or prove.* Rank \#7218. MSC 58B34 (Noncommutative geometry (à la Connes)), 58J35, 81T75. arXiv math.MP, math.DG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The spectral action of a Dirac operator D is Tr f(D/Λ), for a positive even Schwartz function f and an energy scale Λ &gt; 0. It counts the eigenvalues of D up to about Λ with smooth weights, so it depends only on the spectrum.

**Problem.** For the Dirac operator of a closed spin 4-manifold, Tr f(D/Λ) has an expansion as Λ → ∞. Up to constants that depend on f, its Λ⁴ term is the volume and its Λ² term is the integral of the scalar curvature.

**How the definition helps.** Since f is even, Tr f(D/Λ) is a function of D², and its large-Λ expansion comes from the heat-kernel coefficients of D². The first coefficient gives the volume, and the Lichnerowicz formula D² = ∇\*∇ + R/4 puts the scalar curvature R into the second.

**nLab:** [spectral action](https://ncatlab.org/nlab/show/spectral+action). It says: “And indeed, on spectral triples corresponding to ordinary Riemannian geometry the spectral action reduces to the Einstein-Hilbert action plus a series of integrals over higher curvature invariants.”

**Sources:**

- [Ali H. Chamseddine and Alain Connes, The spectral action principle, Communications in Mathematical Physics 186 (1997)](https://doi.org/10.1007/s002200050126)

### Strong symplectic forms obey Darboux's theorem on Banach manifolds

**Remember:** Requiring v ↦ ω(v, ·) to invert onto T\*M lets Moser's flow straighten closed 2-forms in Banach charts.

*Rules out counterexamples.* Rank \#4873. MSC 58B20 (Riemannian, Finsler and other geometric structures on infinite-dimensional manifolds), 53D05. arXiv math.DG, math.FA. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A closed two-form ω on a Banach manifold is strongly symplectic if the pairing map v ↦ ω(v, ·) is an isomorphism at each point. It must map the tangent space onto its continuous dual, with bounded inverse. So every one-form α equals ω(X, ·) for exactly one vector field X.

**Problem.** Every strong symplectic form on a Banach manifold is constant in suitable local coordinates.

**How the definition helps.** Moser's argument must solve ω<sub>t</sub>(X<sub>t</sub>, ·) = −α for a vector field, and the invertible pairing allows this. Interpolate from ω to its constant value at a chart center; nearby pairings stay invertible, and the flow of X<sub>t</sub> gives the coordinates. For a weak form, whose pairing is only injective, Marsden gave an example with no such chart.

**nLab:** [Darboux's theorem](https://ncatlab.org/nlab/show/Darboux%27s+theorem). It says: “for (X, ω) a symplectic manifold there are local charts in which the symplectic form ω takes the form”

**Sources:**

- [Jerrold E. Marsden, Darboux’s Theorem Fails for Weak Symplectic Forms (1972)](https://doi.org/10.2307/2037864)

### Kinematic curve velocities exclude exotic derivations in infinite dimensions

**Remember:** Defining tangent vectors as smooth curve velocities rather than derivations keeps T<sub>x</sub> H isomorphic to H.

*Rules out counterexamples.* Rank \#11062. MSC 58B10 (Differentiability questions for infinite-dimensional manifolds). arXiv math.DG, math.FA. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** A kinematic tangent vector at a point is the velocity of a smooth curve through it. An operational tangent vector is a derivation there. A derivation is a bounded linear functional on germs of smooth functions at the point that obeys the product rule.

**Problem.** In an infinite-dimensional real Hilbert space, every kinematic tangent vector gives a distinct operational tangent vector. Some operational tangent vectors come from no kinematic tangent vector.

**How the definition helps.** A kinematic tangent vector acts by a first derivative, so linear functions tell these vectors apart. At the origin, apply to f''(0) a Hahn–Banach functional that is one on the identity and zero on compact operators. This is a derivation, since the extra terms of the product rule have finite rank. It gives 2 on the squared norm, which every kinematic tangent vector sends to 0.

**nLab:** [operational tangent space](https://ncatlab.org/nlab/show/operational+tangent+space). It says: “For more general smooth spaces, these are no longer equivalent.”

**Sources:**

- [Andreas Kriegl and Peter W. Michor, The Convenient Setting of Global Analysis (1997)](https://www.mat.univie.ac.at/~michor/apbookh.pdf)

### Tame estimates recover the inverse function theorem on Fréchet spaces

**Remember:** Bounding derivative loss linearly across Sobolev scales lets Nash–Moser iteration invert nonlinear Fréchet maps.

*Makes the theorem clean to state or prove.* Rank \#4487. MSC 58C15 (Implicit function theorems; global Newton methods on manifolds), 58B10, 46A61. arXiv math.FA, math.DG. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** On smooth periodic functions, let ‖f‖ₙ be the largest absolute value of f and its first n derivatives. A map P is tame if it loses at most a fixed number r of derivatives: locally ‖P(f)‖ₙ ≤ Cₙ(1 + ‖f‖ₙ₊ᵣ) for all large n. A smooth tame map has such bounds for itself and all its derivatives.

**Problem.** A smooth tame map between open sets of smooth periodic functions has smooth tame local inverses if its derivatives have smoothly tame inverses. This condition concerns the map sending a base function and a right-hand side to the solution of the linearized equation.

**How the definition helps.** Smooth tameness turns the loss of derivatives into a fixed shift r in the estimates. Hamilton's Nash–Moser inverse function theorem uses smoothing operators to make up this fixed loss at each Newton step, and gives the local inverse.

**Wikipedia:** [Nash–Moser theorem](https://en.wikipedia.org/wiki/Nash%E2%80%93Moser_theorem). It says: “Then P is locally invertible, and each local inverse P⁻¹ is a smooth tame map.”

**Sources:**

- [Richard S. Hamilton, The Inverse Function Theorem of Nash and Moser (1982)](https://www.ams.org/bull/1982-07-01/S0273-0979-1982-15004-2)

### Pairing fields with antifields turns gauge invariance into the BV master equation

**Remember:** Doubling fields by opposite-parity antifields gives an odd Laplacian Δ² = 0 whose master equation encodes gauge invariance.

*Makes the theorem clean to state or prove.* Rank \#10513. MSC 58C50 (Analysis on supermanifolds or graded manifolds), 81T70. arXiv math-ph, math.SG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The Batalin–Vilkovisky (BV) formalism equips an odd symplectic supermanifold of fields and antifields with an odd Poisson antibracket (·, ·) and second-order square-zero odd Laplacian Δ.

**Problem.** A quantum action S solves the BV quantum master equation ½(S, S) − iℏΔS = 0 (equivalently Δ exp(iS/ℏ) = 0) if and only if its path integral is invariant under deformations of the gauge-fixing Lagrangian submanifold.

**How the definition helps.** Lifting gauge symmetries to an odd cotangent bundle encodes both equations of motion and gauge redundancies in one nilpotent differential Δ, so gauge-fixing independence becomes Stokes' theorem on Lagrangian submanifolds. The hard work is solving the master equation recursively in powers of ghosts and renormalizing Δ in infinite dimensions.

**Wikipedia:** [Batalin–Vilkovisky formalism](https://en.wikipedia.org/wiki/Batalin%E2%80%93Vilkovisky_formalism). It says: “The BV formalism, based on an action that contains both fields and "antifields", can be thought of as a vast generalization of the original BRST formalism for pure Yang–Mills theory to an arbitrary Lagrangian gauge theory.”

**Sources:**

- A. Schwarz, Geometry of Batalin–Vilkovisky quantization (1993)

### Area-bounded J-holomorphic maps compactify into moduli defining symplectic invariants

**Remember:** A tamed J bounds energy by topological area, compactifying J-holomorphic curves modulo nodal sphere bubbles.

*Makes the theorem clean to state or prove.* Rank \#5293. MSC 58D27 (Moduli problems for differential geometric structures), 53D45. arXiv math.SG, math.DG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A pseudoholomorphic (J-holomorphic) curve is a smooth map u: (Σ, j) → (M, J) from a Riemann surface to an almost complex manifold obeying the nonlinear Cauchy–Riemann equation du + J ∘ du ∘ j = 0.

**Problem.** When J is tamed by a symplectic form ω, Gromov's compactness theorem compactifies the moduli space of J-holomorphic curves of fixed homology class by adding nodal sphere bubbles—yielding non-squeezing, Floer homology, and Gromov–Witten invariants.

**How the definition helps.** For a tamed J, the Dirichlet energy of a J-holomorphic curve equals its symplectic area ∫ u\*ω, which depends only on homology class and rules out unbounded energy blow-up except at isolated finite-energy bubbles. The hard work is elliptic regularity, bubbling analysis, and transversality of the moduli space.

**Wikipedia:** [Pseudoholomorphic curve](https://en.wikipedia.org/wiki/Pseudoholomorphic_curve). It says: “In mathematics, specifically in topology and geometry, a pseudoholomorphic curve (or J-holomorphic curve) is a smooth map, from a Riemann surface into an almost complex manifold, that satisfies the Cauchy–Riemann equations. Introduced in 1985 by Mikhail Gromov, pseudoholomorphic curves have since revolutionized the study of symplectic manifolds. In particular, they lead to the Gromov–Witten invariants and Floer homology.”

**Sources:**

- M. Gromov, Pseudo holomorphic curves in symplectic manifolds (1985)
- D. McDuff &amp; D. Salamon, J-holomorphic Curves and Symplectic Topology (2012)

### Restricting to irreducible connections makes gauge moduli smooth

**Remember:** Discarding reducible connections removes stabilizer jumps so the gauge quotient 𝒜\*/𝒢 is a smooth Banach manifold.

*Rules out counterexamples.* Rank \#4488. MSC 58D27 (Moduli problems for differential geometric structures), 58E15, 57K41. arXiv math.DG, math.GT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** On a principal G-bundle P → X, a connection A ∈ 𝒜 is irreducible if its stabilizer in the gauge group 𝒢 equals the center of G. The irreducible orbit space ℬ\* = 𝒜\*/𝒢 quotients irreducible connections by 𝒢/Z(G), and the instanton moduli space ℳ\* sits inside it.

**Problem.** While the full quotient 𝒜/𝒢 has singularities at reducible connections, ℬ\* is a smooth Hausdorff Banach manifold and generic ASD instanton moduli spaces are smooth finite-dimensional manifolds proving Donaldson's theorem.

**How the definition helps.** Because 𝒢/Z(G) acts freely on irreducible connections, the Coulomb gauge slice gives genuine manifold charts with no orbifold singularities. Reducible connections then appear as explicit cone points whose links force definite intersection forms of closed 4-manifolds to be diagonalizable.

**Wikipedia:** [Yang–Mills equations](https://en.wikipedia.org/wiki/Yang%E2%80%93Mills_equations). It says: “The set ℬ = 𝒜/𝒢 classifies all connections modulo gauge transformations, and the moduli space ℳ of Yang–Mills connections is a subset. In general neither ℬ or ℳ is Hausdorff or a smooth manifold. However, by restricting to irreducible connections...”

**Sources:**

- S. K. Donaldson and P. B. Kronheimer, The Geometry of Four-Manifolds (1990), Ch. 4
- Daniel S. Freed and Karen K. Uhlenbeck, Instantons and Four-Manifolds (1984)

### Self-dual instanton moduli turn gauge PDEs into smooth 4-manifold invariants

**Remember:** Quotienting finite-action self-dual connections by gauge equivalence yields finite-dimensional moduli probing 4-manifolds.

*Makes the theorem clean to state or prove.* Rank \#5727. MSC 58D27 (Moduli problems for differential geometric structures), 57K41. arXiv math.DG, math.GT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** An instanton on a Riemannian 4-manifold is a finite-action solution of the self-dual (or anti-self-dual) Yang–Mills equation \*F<sub>A</sub> = ±F<sub>A</sub>; its moduli space ℳ quotients these connections by the gauge group.

**Problem.** Donaldson's theorem uses the compactified moduli space of SU(2) instantons to prove that any definite intersection form of a smooth closed simply connected 4-manifold must be diagonalizable over ℤ.

**How the definition helps.** Combining the first-order anti-self-dual equation with Coulomb gauge fixing makes the linearization elliptic Fredholm, so ℳ is finite-dimensional and Uhlenbeck compactness closes its ends by point-concentrated instantons. The hard work is Uhlenbeck's bubbling compactness and Taubes' gluing of concentrated instantons.

**Wikipedia:** [Instanton](https://en.wikipedia.org/wiki/Instanton). It says: “An instanton is a classical solution to equations of motion with a finite, non-zero action, either in quantum mechanics or in quantum field theory. More precisely, it is a solution to the equations of motion of the classical field theory on a Euclidean spacetime. In such quantum theories, solutions to the equations of motion may be thought of as critical points of the action.”

**Sources:**

- S. K. Donaldson &amp; P. B. Kronheimer, The Geometry of Four-Manifolds (1990)

### Integration by parts on Wiener space proves smoothness of diffusion densities

**Remember:** Differentiating Wiener functionals along Cameron–Martin paths yields an integration-by-parts formula certifying smooth laws.

*Makes the theorem clean to state or prove.* Rank \#4874. MSC 58D20 (Measures (Gaussian, cylindrical, etc.) on manifolds of maps), 60H07, 35R60. arXiv math.PR, math.AP. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Malliavin calculus defines a Sobolev derivative D along Cameron–Martin directions on Wiener space together with its L²-adjoint divergence δ (Skorokhod integral) and the Malliavin covariance matrix σ<sub>F</sub> = ⟨DF, DF⟩<sub>H</sub>.

**Problem.** If a smooth Wiener functional F has an invertible Malliavin covariance matrix with inverse in all Lᵖ, then the probability law of F has a C∞ density—giving a probabilistic proof of Hörmander's hypoellipticity theorem.

**How the definition helps.** Inverting σ<sub>F</sub> lets one rewrite E\[∂<sup>α</sup> φ(F)\] = E\[φ(F) H\_α\] by iterating Gaussian integration by parts, bounding all derivatives of the distribution law directly without PDE parametrices. The hard work is proving Lp-integrability of det(σ<sub>F</sub>)⁻¹ under Hörmander's bracket condition.

**Wikipedia:** [Malliavin calculus](https://en.wikipedia.org/wiki/Malliavin_calculus). It says: “In probability theory and related fields, Malliavin calculus is a set of mathematical techniques and ideas that extend the mathematical field of calculus of variations from deterministic functions to stochastic processes. In particular, it allows the computation of derivatives of random variables. Malliavin calculus is also called the stochastic calculus of variations.”

**Sources:**

- D. Nualart, The Malliavin Calculus and Related Topics (2nd ed., 2006)

### Regular Lie groups integrate smooth time-dependent velocity fields

**Remember:** Requiring smooth curves in the Lie algebra to integrate smoothly makes Diff(M) act like a finite Lie group.

*Makes the theorem clean to state or prove.* Rank \#11490. MSC 58D05 (Groups of diffeomorphisms and homeomorphisms as manifolds). arXiv math.DG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A Lie group is regular if each smooth curve X(t) in its Lie algebra, the tangent space at the identity, integrates to a curve g(t). This means g(0) is the identity and the velocity of g at time t, right translated to the identity, is X(t). Also g(1) must depend smoothly on X.

**Problem.** The smooth diffeomorphism group of a closed finite-dimensional manifold M is regular.

**How the definition helps.** For the diffeomorphism group of M, X(t) is a time-dependent vector field and g(t) is its flow. An ordinary differential equation gives this flow one point at a time. Compactness of M makes the flow exist for all t in \[0,1\]. Smooth dependence of solutions on parameters gives smooth dependence of g(1) on X, which is the curve test for smoothness.

**Wikipedia:** [Convenient vector space](https://en.wikipedia.org/wiki/Convenient_vector_space). It says: “For each compact manifold M, the diffeomorphism group Diff(M) is a regular Lie group.”

**Sources:**

- [Andreas Kriegl and Peter W. Michor, The Convenient Setting of Global Analysis (1997)](https://www.mat.univie.ac.at/~michor/apbookh.pdf)

### Right-invariant flow metrics on diffeomorphisms turn shape matching into geodesics

**Remember:** Right-invariant Sobolev metrics on Diff(Ω) induce a genuine distance on shape orbits, matching anatomy by geodesic shooting.

*Makes the theorem clean to state or prove.* Rank \#11358. MSC 58D30 (Applications of manifolds of mappings to the sciences), 58D05. arXiv math.DG, cs.CV. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Large deformation diffeomorphic metric mapping (LDDMM) equips the diffeomorphism group Diff(Ω) with a right-invariant Riemannian metric derived from a reproducing-kernel Hilbert space of velocity fields, inducing a quotient metric on orbits of images or shapes.

**Problem.** Choosing a high-order Sobolev norm prevents metric collapse (unlike L² on Diff(Ω)), guaranteeing minimizing geodesics between shapes governed by the EPDiff Euler–Poincaré equation.

**How the definition helps.** Right invariance reduces the geodesic equation on the infinite-dimensional group to an equation on initial momenta in the Lie algebra, so optimal warps are determined entirely by their initial velocity. The hard work is verifying the Sobolev embedding threshold that guarantees smooth global flows and positive geodesic distance.

**Wikipedia:** [Large deformation diffeomorphic metric mapping](https://en.wikipedia.org/wiki/Large_deformation_diffeomorphic_metric_mapping). It says: “The distinction between the two is that diffeomorphic metric maps satisfy the property that the length associated to their flow away from the identity induces a metric on the group of diffeomorphisms, which in turn induces a metric on the orbit of shapes and forms within the field of computational anatomy.”

**Sources:**

- L. Younes, Shapes and Diffeomorphisms (2nd ed., 2019)

### High Sobolev regularity makes diffeomorphisms a Hilbert manifold

**Remember:** Taking s &gt; n/2 + 1 gives Sobolev diffeomorphisms 𝒟ˢ a Hilbert manifold structure with smooth composition.

*Rules out counterexamples.* Rank \#11246. MSC 58D05 (Groups of diffeomorphisms and homeomorphisms as manifolds). arXiv math.DG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** On a closed n-manifold, fix an integer s &gt; n/2 + 1. The Sobolev diffeomorphism group 𝒟ˢ consists of the diffeomorphisms that, with their inverses, have square-integrable weak derivatives through order s.

**Problem.** For each nonnegative integer k, the inversion map φ ↦ φ⁻¹ from 𝒟ˢ⁺ᵏ to 𝒟ˢ is k times continuously differentiable.

**How the definition helps.** Differentiating φ⁻¹ with respect to φ produces a factor D(φ⁻¹), so each derivative of inversion uses up one spatial derivative. The k extra input derivatives therefore pay for k derivatives of inversion. On the circle, rotating the output of φ translates the argument of φ⁻¹, and differentiating a translation in the order-s norm needs one more derivative. Sobolev estimates for composition prove the positive result.

**Paper or page:** [Two-Point Boundary Value Problems on Diffeomorphism Groups](https://arxiv.org/abs/2110.12278). It says: “𝒟ˢ⁺ᵏ(M) → 𝒟ˢ(M) ; ϕ ↦ ϕ⁻¹ is Cᵏ-smooth.”

**Sources:**

- [Two-Point Boundary Value Problems on Diffeomorphism Groups](https://arxiv.org/abs/2110.12278)

### Volume-preserving diffeomorphisms form a geodesic submanifold for fluids

**Remember:** Restricting to diffeomorphisms with φ\*μ = μ carves out a submanifold whose geodesics are ideal Euler fluid flows.

*Makes the theorem clean to state or prove.* Rank \#9246. MSC 58D05 (Groups of diffeomorphisms and homeomorphisms as manifolds). arXiv math.DG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** The μ-preserving subgroup, for a fixed positive volume form μ, consists of the diffeomorphisms φ whose pullback φ∗μ equals μ. For an orientation-preserving φ, the form φ∗μ is positive and has the same total volume as μ.

**Problem.** On a closed connected oriented manifold, the orientation-preserving diffeomorphism group deforms continuously onto the μ-preserving subgroup while fixing that subgroup throughout.

**How the definition helps.** The positive forms of fixed total volume form a convex set, which contracts to μ along straight lines. Moser's construction picks, continuously in the form ν, a diffeomorphism ψ(ν) with ψ(ν)∗μ = ν and ψ(μ) the identity. Write φ = (φ ∘ ψ⁻¹) ∘ ψ with ψ = ψ(φ∗μ), so that φ ∘ ψ⁻¹ preserves μ. Moving the form φ∗μ to μ along the line deforms ψ to the identity while the first factor stays fixed.

**nLab:** [volume preserving diffeomorphism](https://ncatlab.org/nlab/show/volume+preserving+diffeomorphism). It says: “This inclusion is a weak homotopy equivalence, in fact a deformation retract.”

**Sources:**

- [Jürgen Moser, On the Volume Elements on a Manifold (1965)](https://doi.org/10.1090/S0002-9947-1965-0182927-5)

### Inductive-limit charts keep curves of compactly supported diffeomorphisms local

**Remember:** Topologizing Diff<sub>c</sub>(M) as an inductive limit over compact sets forces every smooth path to stay in one compact set.

*True by definition.* Rank \#10829. MSC 58D05 (Groups of diffeomorphisms and homeomorphisms as manifolds), 46A13. arXiv math.DG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A compactly supported diffeomorphism equals the identity outside some compact set. The group of these maps has charts in the space of compactly supported vector fields with the inductive limit topology. This is the finest locally convex topology that makes continuous each inclusion of the fields supported in a fixed compact set.

**Problem.** For a smooth curve of compactly supported diffeomorphisms on a second-countable finite-dimensional manifold, one compact set contains every support on a compact time interval.

**How the definition helps.** In the inductive limit topology, every bounded set lies in one fixed-support space. A smooth curve on a compact time interval has bounded image in each chart, so its chart vectors share one compact support. Finitely many charts cover the interval, and the union of their supports with those of the chart centers is compact.

**nLab:** [compactly supported mapping space](https://ncatlab.org/nlab/show/compactly+supported+mapping+space). It says: “on those maps that have compact support.”

**Sources:**

- [Andreas Kriegl and Peter W. Michor, The Convenient Setting of Global Analysis (1997)](https://www.mat.univie.ac.at/~michor/apbookh.pdf)

### Local slices linearize gauge quotients and keep asymmetry open

**Remember:** A stabilizer-invariant local slice models orbit spaces and proves trivial-symmetry configurations are open.

*True by definition.* Rank \#11247. MSC 58D19 (Group actions and symmetry properties), 58D05. arXiv math.DG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A slice at a configuration x, for a group action, is a local submanifold through x that the stabilizer of x preserves. The stabilizer consists of the group elements that fix x. The translates of the slice fill a neighborhood of x, and only stabilizer elements move the slice to meet itself.

**Problem.** A configuration is a pair of a Riemannian metric and a principal bundle connection over a closed manifold, with compact structure group. The configurations fixed only by the identity bundle automorphism form an open set.

**How the definition helps.** A group element fixing a configuration on the slice moves the slice to meet itself, so it lies in the stabilizer of the original configuration. So if the original configuration has trivial stabilizer, so does every configuration on the slice and every translate, whose stabilizer is a conjugate. The slice theorem for metrics and connections supplies such a slice, and its translates form an open neighborhood.

**Paper or page:** [The local moduli space of the Einstein-Yang-Mills system](https://arxiv.org/abs/2311.07572). It says: “The subset of elements of Conf(P) with a trivial symmetry group is open in Conf(P).”

**Sources:**

- [The local moduli space of the Einstein-Yang-Mills system](https://arxiv.org/abs/2311.07572)

### Normal graphs chart the manifold of unparametrized submanifolds

**Remember:** Displacing along small normal fields charts unparametrized submanifolds as the base of the embedding bundle.

*Makes the theorem clean to state or prove.* Rank \#11492. MSC 58D10 (Spaces of embeddings and immersions), 58D05. arXiv math.DG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A normal graph over a compact embedded submanifold is the set reached by moving each point along a short normal vector, inside a tubular neighborhood. The normal vectors form a small normal field, which also gives a parametrization of the graph.

**Problem.** Smooth embeddings of a closed manifold into a finite-dimensional manifold form a principal bundle over their images. Locally each embedding corresponds smoothly to an image and a diffeomorphism of the source.

**How the definition helps.** Each nearby image, an unparametrized submanifold, is the normal graph of exactly one small normal field, and that field picks one parametrization of it. Any embedding with that image differs from this parametrization by a unique diffeomorphism of the source. Tubular coordinates and smooth inversion of diffeomorphisms make both factors depend smoothly on the embedding.

**Wikipedia:** [Convenient vector space](https://en.wikipedia.org/wiki/Convenient_vector_space). It says: “is a principal fiber bundle”

**Sources:**

- [Andreas Kriegl and Peter W. Michor, The Convenient Setting of Global Analysis (1997)](https://www.mat.univie.ac.at/~michor/apbookh.pdf)

### Self-duality turns Yang–Mills into first-order absolute minimizers

**Remember:** Requiring F<sub>A</sub> = ±⋆F<sub>A</sub> solves Yang–Mills by Bianchi and hits the topological lower bound on curvature energy.

*True by definition.* Rank \#2635. MSC 58E15 (Variational problems concerning extremal problems in several variables; Yang-Mills functionals), 53C07, 58D27. arXiv math.DG, math-ph. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** On an oriented Riemannian 4-manifold, a connection A on a principal G-bundle is self-dual if its curvature satisfies F<sub>A</sub> = ⋆F<sub>A</sub>, and anti-self-dual (an instanton) if F<sub>A</sub> = −⋆F<sub>A</sub>.

**Problem.** Every self-dual or anti-self-dual connection automatically solves the second-order Yang–Mills equation d<sub>A</sub>(⋆F<sub>A</sub>) = 0 and achieves the absolute minimum of the Yang–Mills energy ‖F<sub>A</sub>‖² in its topological bundle class.

**How the definition helps.** Since F<sub>A</sub> = ±⋆F<sub>A</sub>, the Bianchi identity d<sub>A</sub> F<sub>A</sub> = 0 immediately forces d<sub>A</sub>(⋆F<sub>A</sub>) = 0 without computing a second derivative. Splitting F<sub>A</sub> = F⁺ + F⁻ makes ‖F<sub>A</sub>‖² = ‖F⁺‖² + ‖F⁻‖² while ‖F⁺‖² − ‖F⁻‖² is a fixed Chern number, so killing one half minimizes energy globally.

**Wikipedia:** [Yang–Mills equations](https://en.wikipedia.org/wiki/Yang%E2%80%93Mills_equations). It says: “If a connection A on a principal G-bundle over a four-manifold X satisfies either F<sub>A</sub> = ⋆F<sub>A</sub> or F<sub>A</sub> = −⋆F<sub>A</sub>, then by (2), the connection is a Yang–Mills connection. These connections are called either self-dual connections or anti-self-dual connections.”

**Sources:**

- M. F. Atiyah, N. J. Hitchin, and I. M. Singer, Self-duality in four-dimensional Riemannian geometry, Proc. Roy. Soc. A 362 (1978) 425–461
- S. K. Donaldson and P. B. Kronheimer, The Geometry of Four-Manifolds (1990), Ch. 2

### Perelman's entropy turns Ricci flow into a gradient flow ruling out breathers

**Remember:** Coupling metrics with a density f makes Ricci flow a gradient flow of Perelman's ℱ-functional, ruling out breathers.

*Makes the theorem clean to state or prove.* Rank \#4109. MSC 58E11 (Critical metrics), 53E20. arXiv math.DG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Ricci flow evolves a Riemannian metric by ∂<sub>t</sub> g = −2 Ric(g); Perelman's ℱ-functional ∫ (R + \|∇f\|²) e⁻ᶠ dV (and scale-invariant 𝒲-entropy) pairs g with a volume density e⁻ᶠ.

**Problem.** Because ℱ and 𝒲 increase strictly along Ricci flow up to diffeomorphism, closed manifolds admit no nontrivial steady or expanding Ricci breathers and enjoy local non-collapsing—key steps in proving the Poincaré and Geometrization conjectures.

**How the definition helps.** Ricci flow is not a gradient flow on metrics alone, but coupling it to a backward heat equation for f makes it the exact gradient flow of ℱ modulo diffeomorphisms, making monotonicity automatic. The hard work is deriving the exact variation formula and proving the non-collapsing estimate from 𝒲-monotonicity.

**Wikipedia:** [Ricci flow](https://en.wikipedia.org/wiki/Ricci_flow). It says: “In differential geometry and geometric analysis, the Ricci flow, sometimes also referred to as Hamilton's Ricci flow, is a certain partial differential equation for a Riemannian metric. It is often said to be analogous to the diffusion of heat and the heat equation, due to formal similarities in the mathematical structure of the equation.”

**Sources:**

- G. Perelman, The entropy formula for the Ricci flow and its geometric applications (2002)

### Sweepouts of varifolds extend minimax theory to build minimal hypersurfaces

**Remember:** Replacing smooth surfaces by measure-valued varifolds restores compactness so sweepouts build minimal hypersurfaces.

*Makes the theorem clean to state or prove.* Rank \#8728. MSC 58E12 (Variational problems concerning minimal surfaces (problems in two independent variables)), 49Q15. arXiv math.DG. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A varifold is a Radon measure on the Grassmannian bundle of tangent k-planes of a manifold; Almgren–Pitts min-max theory minimizes maximal area over homotopy classes of sweepouts of cycles, extracting a stationary integral varifold.

**Problem.** Every closed Riemannian manifold of dimension 3 ≤ n ≤ 7 contains an embedded closed minimal hypersurface (Almgren–Pitts–Schoen–Simon), and in fact infinitely many (Marques–Neves, Song).

**How the definition helps.** Varifolds keep area and first variation while discarding orientation cancellations and smooth-chart requirements, giving instant weak compactness for min-max sequences. The hard work is the Schoen–Simon–Pitts regularity theory upgrading an almost-minimizing stationary varifold to a smooth embedded hypersurface.

**Wikipedia:** [Almgren–Pitts min-max theory](https://en.wikipedia.org/wiki/Almgren%E2%80%93Pitts_min-max_theory). It says: “In mathematics, the Almgren–Pitts min-max theory (named after Frederick J. Almgren, Jr. and his student Jon T. Pitts) is an analogue of Morse theory for hypersurfaces. It is a collection of global variational methods for constructing critical points of functionals. The theory started with the efforts for generalizing George David Birkhoff's method for the construction of simple closed geodesics on the sphere, to allow the construction of embedded minimal surfaces in arbitrary 3-manifolds.”

**Sources:**

- J. T. Pitts, Existence and Regularity of Minimal Surfaces on Riemannian Manifolds (1981)

### Monotone normalized energy makes tangent maps homogeneous and bounds singularities

**Remember:** Scaling energy by r²⁻ⁿ makes it monotone in r, forcing blow-up tangent maps to be cones and bounding singular dimension.

*Makes the theorem clean to state or prove.* Rank \#6728. MSC 58E20 (Harmonic maps, etc.), 35B65, 49Q20. arXiv math.AP, math.DG. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** An energy-minimizing map u on an n-dimensional domain minimizes the Dirichlet energy among maps with the same boundary values. Its normalized energy at x and radius r is r²⁻ⁿ times the energy in the ball B(x, r). A tangent map at x is a limit of the rescaled maps y ↦ u(x + ry) as r → 0.

**Problem.** Every tangent map of an energy-minimizing map into a compact Riemannian manifold is homogeneous of degree zero. The singular set of the map has Hausdorff dimension at most n − 3 (Schoen–Uhlenbeck).

**How the definition helps.** The normalized energy is nondecreasing in r, and for u at radius r it equals that of the rescaled map at radius 1. So tangent maps have constant normalized energy. In the monotonicity formula the radial derivative then vanishes, so the tangent map is homogeneous of degree zero. Federer's dimension reduction, an induction on dimension through tangent maps, then gives the bound n − 3, because minimizers in dimension two are smooth.

**Paper or page:** [Geometric Analysis of Energy Minimizing Maps: Tangent Maps and Singularities](https://arxiv.org/abs/2405.09661). It says: “dim sing(u) ≤ n−3, and if N is a 2-dimensional surface of genus ≥ 1, then dim sing(u) ≤ n−4.”

**Sources:**

- [R. Schoen and K. Uhlenbeck, A regularity theory for harmonic maps, J. Differential Geom. 17 (1982) 307–335](https://doi.org/10.4310/jdg/1214436923)

### Calabi's squared scalar curvature functional selects canonical Kähler metrics

**Remember:** Minimizing ∫ S(ω)² ωⁿ over a Kähler class yields extremal metrics, unifying Kähler–Einstein and cscK metrics.

*Makes the theorem clean to state or prove.* Rank \#9717. MSC 58E11 (Critical metrics), 32Q15. arXiv math.DG, math.AG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The Calabi functional assigns ∫<sub>M</sub> S(ω)² ωⁿ/n! to every Kähler metric ω in a fixed cohomology class; its critical points are extremal Kähler metrics, with constant scalar curvature Kähler (cscK) metrics as absolute minimizers when obstructions vanish.

**Problem.** By the Yau–Tian–Donaldson correspondence (proved for Kähler–Einstein Fano manifolds by Chen–Donaldson–Sun), existence of a cscK or Kähler–Einstein metric is governed by an algebro-geometric K-polystability condition.

**How the definition helps.** Because ∫ S(ω) ωⁿ is topologically fixed in a Kähler class, Cauchy–Schwarz makes any constant-scalar-curvature metric an absolute minimum of the Calabi functional. The hard work is the fourth-order nonlinear PDE and connecting analytic coercivity of the Mabuchi K-energy to algebraic K-stability.

**Wikipedia:** [Constant scalar curvature Kähler metric](https://en.wikipedia.org/wiki/Constant_scalar_curvature_K%C3%A4hler_metric). It says: “In differential geometry, a constant scalar curvature Kähler metric (cscK metric) is a Kähler metric on a complex manifold whose scalar curvature is constant. A special case is a Kähler–Einstein metric, and a more general case is an extremal Kähler metric. Donaldson (2002), Tian and Yau conjectured that the existence of a cscK metric on a polarised projective manifold is equivalent to the polarised manifold being K-polystable.”

**Sources:**

- E. Calabi, Extremal Kähler metrics (1982)

### Harmonic bubble trees restore compactness at energy concentrations

**Remember:** Attaching rescaled harmonic spheres at blowup points preserves total Dirichlet energy in surface map limits.

*Makes the theorem clean to state or prove.* Rank \#9718. MSC 58E20 (Harmonic maps, etc.). arXiv math.DG, math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A harmonic map is a critical point of Dirichlet energy. A harmonic bubble tree is a harmonic map on the original surface together with finitely many harmonic maps from spheres, attached at points. The maps agree at each attachment point, and the energy of the tree is the sum of their energies.

**Problem.** Take a sequence of harmonic maps from a fixed closed Riemannian surface to a closed Riemannian manifold with uniformly bounded energies. After rescaling, a subsequence converges to a harmonic bubble tree whose energy equals the limit of its energies.

**How the definition helps.** The tree has a place for every piece of energy: the limit on the surface and the energy that appears only after rescaling. The compactness theorem extracts the spheres at the right scales. It also shows that the neck regions between scales lose no energy and leave no gaps in the image.

**Paper or page:** [Compactness of harmonic maps of surfaces with regular nodes](https://arxiv.org/abs/2012.14040v2). It says: “to a smooth harmonic bubble tree map”

**Sources:**

- [T. H. Parker, Bubble tree convergence for harmonic maps (1996)](https://doi.org/10.4310/jdg/1214459224)

### Bott's twisted indices decompose the Morse index of iterated geodesics

**Remember:** Splitting variations by roots-of-unity monodromy V(1) = zV(0) writes the m-fold geodesic index as a finite sum.

*True by definition.* Rank \#4489. MSC 58E10 (Variational problems in applications to the theory of geodesics (problems in one independent variable)). arXiv math.DG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** For a unit complex number z, a z-twisted field along a closed geodesic is a complex variation field V over one period with V(1) = zV(0). The z-twisted index is the number of negative directions of the second derivative of the energy on these fields.

**Problem.** The index of a closed geodesic traversed m times equals the sum of its twisted indices over all mth roots of unity.

**How the definition helps.** The shift by one period has order m on the variations of the m-fold iterate. So these variations split into eigenspaces of the shift, one for each mth root of unity z, and the z-eigenspace consists of the z-twisted fields. The second derivative of the energy commutes with the shift, and on the z-eigenspace it is a positive multiple of the z-twisted one-period form. So the negative dimensions add over the roots of unity.

**Wikipedia:** [Closed geodesic](https://en.wikipedia.org/wiki/Closed_geodesic). It says: “If γ is a critical point of E, so are the reparametrized curves γᵐ, for each m ∈ ℕ, defined by γᵐ(t) := γ(mt).”

**Sources:**

- [Raoul Bott, On the iteration of closed geodesics and the Sturm intersection theory (1956)](https://doi.org/10.1002/cpa.3160090204)

### Differential graded Lie algebras organize deformations by Maurer–Cartan

**Remember:** Encoding deformations by dα + ½\[α,α\] = 0 modulo gauge makes deformation functors quasi-isomorphism invariant.

*Makes the theorem clean to state or prove.* Rank \#3745. MSC 58H15 (Deformations of general structures on manifolds), 13D10, 32G05. arXiv math.AG, math.DG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A differential graded Lie algebra (DGLA) is a graded vector space L = ⊕ L<sup>k</sup> with a degree-+1 differential d (d² = 0) and a graded Lie bracket obeying the graded Leibniz rule. Its Maurer–Cartan elements α ∈ L¹ satisfy dα + ½\[α, α\] = 0, acted on by the gauge group exp(L⁰).

**Problem.** Quasi-isomorphic DGLAs define naturally isomorphic deformation functors, unifying Kodaira–Spencer complex deformations, flat connections, and associative-algebra deformations; in particular, formality implies quadratic Kuranishi obstruction maps.

**How the definition helps.** Packaging infinitesimal deformations (L¹), symmetries (L⁰), and obstructions (L²) into one compatible bracket-and-differential complex makes first-order deformations H¹(L) and primary obstructions the bracket on H¹(L) → H²(L). Constructing quasi-isomorphisms (like Kontsevich's formality for Poisson deformations) carries the deep work.

**Wikipedia:** [Differential graded Lie algebra](https://en.wikipedia.org/wiki/Differential_graded_Lie_algebra). It says: “a differential graded Lie algebra (or dg Lie algebra, or dgla) is a graded vector space with added Lie algebra and chain complex structures that are compatible. Such objects have applications in deformation theory and rational homotopy theory.”

**Sources:**

- M. Manetti, Lie Methods in Deformation Theory (2022)

### Spencer cohomology tests formal integrability of PDEs algebraically

**Remember:** Cohomology of the formal symbol complex (Spencer δ-cohomology) turns formal PDE integrability into linear algebra.

*Makes the theorem clean to state or prove.* Rank \#9247. MSC 58H10 (Cohomology of classifying spaces for pseudogroup structures (Spencer, Gelfand-Fuks, etc.)), 58A20. arXiv math.DG, math.AP. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Given a linear differential equation R<sub>k</sub> ⊂ J<sup>kE</sup> inside a jet bundle, its Spencer δ-complex applies formal differentiation across symmetric powers of T\*M to the symbol subspaces g<sub>k+r</sub>. Spencer cohomology H<sup>m,j</sup>(g<sub>k</sub>) is the cohomology of this algebraic symbol complex.

**Problem.** By the Cartan–Kähler / Goldschmidt–Spencer criterion, if R<sub>k</sub> is formally integrable through one prolongation and its symbol is 2-acyclic (H<sup>m,2</sup>(g<sub>k</sub>) = 0 for all m ≥ 0), then all higher compatibility obstructions vanish automatically and formal power-series solutions exist at every point.

**How the definition helps.** Isolating the highest-order symbol into an algebraic Koszul-type complex lets finite-dimensional cohomology vanishing guarantee surjective prolongations at every order. The analytical hard work is passing from formal integrability to smooth or analytic local solutions (Cartan–Kähler in the analytic category, counterexamples like Lewy in the smooth category).

**Wikipedia:** [Spencer cohomology](https://en.wikipedia.org/wiki/Spencer_cohomology). It says: “Spencer cohomology is cohomology of a manifold with coefficients in the sheaf of solutions of a linear partial differential operator. It was introduced by Donald C. Spencer in 1969.”

**Sources:**

- D. C. Spencer, Overdetermined systems of linear partial differential equations, Bull. AMS (1969)

### Gelfand–Fuks cohomology builds universal characteristic classes of foliations

**Remember:** Restricting vector-field cochains to continuous forms makes H\*(Vect(M)) computable and yields foliation classes.

*Makes the theorem clean to state or prove.* Rank \#11359. MSC 58H10 (Cohomology of classifying spaces for pseudogroup structures (Spencer, Gelfand-Fuks, etc.)), 57R32. arXiv math.AT, math.DG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** The Gelfand–Fuks cohomology of a smooth manifold M is the Chevalley–Eilenberg Lie algebra cohomology of the infinite-dimensional Lie algebra of smooth vector fields Vect(M), computed using continuous ℝ-multilinear alternating cochains in the C<sup>∞</sup> topology.

**Problem.** For formal vector fields on ℝ<sup>q</sup>, continuous cohomology is finite-dimensional and yields secondary characteristic classes of codimension-q foliations, including the Godbillon–Vey class in H³.

**How the definition helps.** Requiring continuity in the C<sup>∞</sup> topology forces cochains to be supported on finite diagonals of M<sup>k</sup>, collapsing an intractable algebraic complex to finite jet calculations. Computing the full cohomology still requires spectral sequences and Bott's comparison with classifying spaces of foliations.

**Wikipedia:** [Gelfand–Fuks cohomology](https://en.wikipedia.org/wiki/Gelfand%E2%80%93Fuks_cohomology). It says: “Gelfand–Fuks cohomology, introduced by Israel Gelfand and Dmitry Fuchs in (Gel'fand &amp; Fuks 1969–70), is a cohomology theory for Lie algebras of smooth vector fields. It differs from the Lie algebra cohomology of Chevalley-Eilenberg in that its cochains are taken to be continuous ℝ−multilinear alternating forms on the Lie algebra of smooth vector fields where the latter is given the C∞ topology.”

**Sources:**

- D. B. Fuchs, Cohomology of Infinite-Dimensional Lie Algebras (1986)

### Courant algebroids unify symplectic, Poisson, and foliation geometries

**Remember:** Equipping TM ⊕ T\*M with a pairing and bracket unites symplectic, Poisson, and foliation geometries as Dirac subbundles.

*Makes the theorem clean to state or prove.* Rank \#10830. MSC 58H05 (Pseudogroups and differentiable groupoids), 53D17. arXiv math.DG, math.SG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A Courant algebroid is a vector bundle E → M (prototypically TM ⊕ T\*M) with a nondegenerate symmetric pairing, an anchor E → TM, and a bilinear bracket satisfying a Jacobi-like Leibniz identity and metric compatibility. A Dirac structure is a maximal isotropic subbundle closed under the bracket.

**Problem.** Graphs of closed 2-forms (presymplectic structures), Poisson bivectors, and involutive distributions are all realized uniformly as Dirac structures inside the standard Courant algebroid TM ⊕ T\*M.

**How the definition helps.** Doubling TM to TM ⊕ T\*M puts vectors and covectors on equal footing so integrability of both 2-forms and bivectors becomes a single bracket-closure test. Classifying exact Courant algebroids up to isomorphism reduces to the Ševera class in H³(M, ℝ).

**Wikipedia:** [Courant algebroid](https://en.wikipedia.org/wiki/Courant_algebroid). It says: “a Courant algebroid is a vector bundle together with an inner product and a compatible bracket more general than that of a Lie algebroid. It is named after Theodore Courant, who had implicitly devised in 1990 the standard prototype of Courant algebroid through his discovery of a skew-symmetric bracket on TM⊕T\*M.”

**Sources:**

- Z.-J. Liu, A. Weinstein &amp; P. Xu, Manin triples for Lie bialgebroids, J. Diff. Geom. (1997)

### Ricci flow diffuses Riemannian curvature like a geometric heat equation

**Remember:** Evolving metrics by ∂<sub>t</sub> g = −2 Ric(g) makes curvature obey a reaction-diffusion PDE that uniformizes 3-manifolds and spheres.

*Makes the theorem clean to state or prove.* Rank \#1480. MSC 58J60 (Relations of PDEs with special manifold structures (Riemannian, Finsler, etc.)), 53E20, 35K55. arXiv math.DG, math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Hamilton's Ricci flow evolves a Riemannian metric g(t) by the geometric evolution equation ∂t g = −2 Ric(g), which in harmonic coordinates has leading term equal to the heat operator Δ g{ij}.

**Problem.** Ricci flow deforms closed 3-manifolds of positive Ricci curvature to round space forms (Hamilton), proves the differentiable 1/4-pinched sphere theorem (Brendle–Schoen), and with surgery resolves Thurston's geometrization and the Poincaré conjecture (Perelman).

**How the definition helps.** Coupling the flow with DeTurck's diffeomorphism gauge kills diffeomorphism degeneracy to prove short-time parabolicity, and the tensor maximum principle preserves positive curvature cones. Controlling finite-time singularities required Perelman's entropy monotonicity and non-collapsing theorems.

**Wikipedia:** [Ricci flow](https://en.wikipedia.org/wiki/Ricci_flow). It says: “the Ricci flow... is a certain partial differential equation for a Riemannian metric. It is often said to be analogous to the diffusion of heat and the heat equation, due to formal similarities in the mathematical structure of the equation... Later extensions of Hamilton's methods by various authors resulted in new applications to geometry, including the resolution of the differentiable sphere conjecture by Simon Brendle and Richard Schoen... In 2002 and 2003, Grigori Perelman presented a proof of the geometrization conjecture.”

**Sources:**

- R. S. Hamilton, Three-manifolds with positive Ricci curvature, J. Diff. Geom. (1982)

### McKean–Singer heat supertraces cancel nonzero modes to give index

**Remember:** Taking even minus odd heat trace cancels all positive eigenvalues pairwise, equaling the index at every t &gt; 0.

*True by definition.* Rank \#2864. MSC 58J20 (Index theory and related fixed-point theorems on manifolds). arXiv math.SP. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Split a space of sections into an even part and an odd part. The supertrace of an operator that preserves both parts, and has a trace on each, is the even trace minus the odd trace.

**Problem.** Let D be a self-adjoint Dirac operator exchanging even and odd sections on a closed Riemannian manifold. For every t &gt; 0, the supertrace of exp(−tD²) equals the index of D: the dimension of its even kernel minus that of its odd kernel.

**How the definition helps.** On each eigenspace of D² with positive eigenvalue, D² is a nonzero scalar, so D maps the even and odd parts bijectively onto each other. Their heat contributions therefore cancel in the supertrace. The unmatched zero eigenspaces give the difference of kernel dimensions.

**Paper or page:** [Some Modifications of Getzler's Grading technique](https://arxiv.org/abs/2201.00379v1). It says: “In particular, the supertrace of the heat kernel is constant in t.”

**Sources:**

- [H. P. McKean Jr. and I. M. Singer, Curvature and the eigenvalues of the Laplacian (1967)](https://doi.org/10.4310/jdg/1214427880)
- [Peter B. Gilkey, Curvature and the eigenvalues of the Laplacian for elliptic complexes (1973)](https://doi.org/10.1016/0001-8708(73)90119-9)

### The Selberg trace formula equates hyperbolic spectra with closed geodesic lengths

**Remember:** Evaluating an invariant kernel's trace spectrally and over conjugacy classes equates eigenvalues to geodesic lengths.

*Makes the theorem clean to state or prove.* Rank \#1987. MSC 58J50 (Spectral problems; spectral geometry; scattering theory on manifolds), 11F72. arXiv math.SP, math.NT. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** On a compact hyperbolic surface Γ \\ ℍ², an invariant integral operator with radial kernel k(d(x, y)) descends by periodization ∑<sub>γ∈Γ</sub> k(d(x, γy)). Its trace can be evaluated either as a sum ∑ h(r<sub>j</sub>) over Laplacian eigenvalues or by grouping Γ into conjugacy classes (each corresponding to a closed geodesic).

**Problem.** The Selberg trace formula equates the spectral sum over Laplacian eigenvalues exactly to an area term plus an explicit geometric sum over all closed geodesics and their lengths.

**How the definition helps.** Because ℍ² is symmetric, every radial integral operator commutes with Δ and acts by a scalar Selberg transform h(r<sub>j</sub>) on each eigenspace, while orbital integrals over hyperbolic conjugacy classes collapse to geodesic lengths. Extending the trace formula to noncompact finite-area quotients requires subtracting the continuous Eisenstein spectrum.

**Wikipedia:** [Selberg trace formula](https://en.wikipedia.org/wiki/Selberg_trace_formula). It says: “When Γ is the fundamental group of a Riemann surface, the Selberg trace formula describes the spectrum of differential operators such as the Laplacian in terms of geometric data involving the lengths of geodesics on the Riemann surface.”

**Sources:**

- A. Selberg, Harmonic analysis and discontinuous groups in weakly symmetric Riemannian spaces, J. Indian Math. Soc. (1956)

### Witten's conjugation localizes harmonic forms at Morse critical points

**Remember:** Conjugating d<sub>t</sub> = e<sup>−tf</sup> d e<sup>tf</sup> preserves cohomology while trapping low eigenforms at critical points as t → ∞.

*True by definition.* Rank \#4490. MSC 58J10 (Differential complexes). arXiv math.DG, math.SP. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** The Witten differential is the exterior derivative d conjugated by multiplication by exp(tf): dₜω = exp(−tf)d(exp(tf)ω), for a smooth real function f and a real parameter t.

**Problem.** The Witten differential dₜ squares to zero. Its cohomology, the kernel modulo the preceding image, is isomorphic to de Rham cohomology.

**How the definition helps.** Since dₜ is a conjugate of d, its square is the conjugate of d² = 0. Multiplication by exp(−tf) is invertible and carries kernels and images of d to those of dₜ, so it gives the isomorphism.

**Paper or page:** [Witten Deformation and Its Application toward Morse Inequalities](https://arxiv.org/abs/1710.09579v1). It says: “is a vector space isomorphism for all j = 0, ⋯, n.”

**Sources:**

- [Edward Witten, Supersymmetry and Morse theory (1982)](https://doi.org/10.4310/jdg/1214437492)

### Regular holonomic D-modules match perverse sheaves via Riemann–Hilbert

**Remember:** Restricting holonomic D-modules to regular singularities makes the solution functor an equivalence with perverse sheaves.

*Makes the theorem clean to state or prove.* Rank \#7732. MSC 58J15 (Relations of PDEs on manifolds with hyperfunctions), 32C38, 14F10. arXiv math.AG, math.RT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A holonomic D-module on a complex manifold X has regular singularities if its solutions exhibit at most moderate (polynomial) growth near singular strata, generalizing Fuchsian ODEs. Its de Rham functor DR(ℳ) sends ℳ to its complex of holomorphic horizontal sections.

**Problem.** The Kashiwara–Mebkhout Riemann–Hilbert correspondence establishes an equivalence of categories between regular holonomic D-modules on X and perverse constructible sheaves (generalizing monodromy representations of π₁).

**How the definition helps.** Excluding irregular exponential Stokes phenomena isolates exactly the differential systems determined globally by topological monodromy data. Constructing the inverse functor uses tempered/moderate-growth cohomology and Hironaka's resolution of singularities.

**Wikipedia:** [Riemann–Hilbert correspondence](https://en.wikipedia.org/wiki/Riemann%E2%80%93Hilbert_correspondence). It says: “Hilbert's 21st problem asks whether every suitable monodromy representation arises from a linear differential equation with regular singularities. Modern research on the Riemann–Hilbert correspondence generalizes this, from ordinary differential equations (on the Riemann sphere) to systems of partial differential equations on higher-dimensional manifolds.”

**Sources:**

- R. Hotta, K. Takeuchi &amp; T. Tanisaki, D-Modules, Perverse Sheaves, and Representation Theory (2008)

### The eta invariant measures the boundary signature defect

**Remember:** Analytically continuing ∑ sign(λ)\|λ\|<sup>−s</sup> to s = 0 captures spectral asymmetry for the APS index theorem.

*Makes the theorem clean to state or prove.* Rank \#9248. MSC 58J28 (Eta-invariants, Chern-Simons invariants). arXiv math.DG. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The eta invariant η of the odd signature operator on even-degree boundary forms measures how far its spectrum is from symmetric. It is the value at zero of the analytic continuation of ∑ sign(λ)/\|λ\|ˢ over nonzero eigenvalues, with multiplicities.

**Problem.** For a compact oriented Riemannian 4k-manifold with product metric near its boundary, the signature of its intersection form equals ∫ L − η. Here L is the Hirzebruch form computed from curvature.

**How the definition helps.** Eta packages the imbalance between positive and negative boundary eigenvalues into one number. The Atiyah–Patodi–Singer theorem identifies that number with the difference between the curvature integral and the signature.

**Wikipedia:** [Eta invariant](https://en.wikipedia.org/wiki/Eta_invariant). It says: “who used it to extend the Hirzebruch signature theorem to manifolds with boundary.”

**Sources:**

- [Atiyah, Patodi and Singer, Spectral asymmetry and Riemannian Geometry. I (1975), Theorem 4.14](https://doi.org/10.1017/S0305004100049410)

### Getzler's grading turns the small-time heat supertrace into the Â-form

**Remember:** Grading derivatives and Clifford variables turns the t → 0 Dirac heat kernel into a harmonic oscillator giving Â.

*True by definition. Confidence: medium.* Rank \#7219. MSC 58J20 (Index theory and related fixed-point theorems on manifolds), 58J35, 53C27. arXiv math.DG, math-ph. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Getzler's grading gives each derivative and each Clifford multiplication degree one, each coordinate degree minus one, and time degree two. Under it a Clifford element is weighed like a differential form of the same degree. The supertrace on spinors, the trace on even spinors minus the trace on odd spinors, sees only the top-degree Clifford part.

**Problem.** Let D be a spin Dirac operator twisted by a Hermitian bundle W on a closed even-dimensional spin manifold M. As t → 0, the pointwise heat-kernel supertrace of D² tends to the top-degree part of Â(TM)·ch(W), up to powers of 2πi.

**How the definition helps.** In this grading every singular term of the small-time expansion has degree below the dimension. The supertrace kills such terms, so the limit exists and is local, with no invariance theory as in Atiyah–Bott–Patodi. The rescaled limit of D² is a harmonic oscillator whose frequencies are the curvature two-forms. The work moves into Mehler's formula, whose square-root determinant gives Â, and into the Lichnerowicz formula.

**Wikipedia:** [Atiyah–Singer index theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Singer_index_theorem). It says: “gave a short proof of the local index theorem for operators that are locally Dirac operators”

**Sources:**

- [E. Getzler, A short proof of the local Atiyah–Singer index theorem, Topology 25 (1986) 111–117](https://doi.org/10.1016/0040-9383(86)90008-X)

### Global spectral boundary conditions make Dirac operators Fredholm

**Remember:** Zeroing all nonnegative eigenmodes of the boundary Dirac operator yields a Fredholm problem when local BCs fail.

*Makes the theorem clean to state or prove.* Rank \#7733. MSC 58J32 (Boundary value problems on manifolds), 58J20. arXiv math.DG, math.AP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** For a Dirac-type operator D = ∂<sub>u</sub> + A near the boundary ∂M of a compact manifold M with boundary operator A, the Atiyah–Patodi–Singer (APS) boundary condition requires the boundary value of a section to lie in the negative eigenspace of A.

**Problem.** Even when topological obstructions forbid any local elliptic boundary condition for D, the global APS spectral projection makes D Fredholm with index equal to the local integral minus (η(A) + dim ker A)/2.

**How the definition helps.** Splitting boundary sections by the sign of A's eigenvalues forces solutions on an attached cylinder to decay exponentially at infinity, restoring finite-dimensional kernel and cokernel. The mismatch between positive and negative boundary modes then appears directly as the eta correction in the index formula.

**Wikipedia:** [Atiyah–Singer index theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Singer_index_theorem), [Eta invariant](https://en.wikipedia.org/wiki/Eta_invariant). It says: “If the manifold is allowed to have boundary, then some restrictions must be put on the domain of the elliptic operator in order to ensure a finite index. These conditions can be local (like demanding that the sections in the domain vanish at the boundary) or more complicated global conditions.”

**Sources:**

- M. F. Atiyah, V. K. Patodi, and I. M. Singer, Spectral asymmetry and Riemannian geometry I, Math. Proc. Cambridge Philos. Soc. 77 (1975) 43–69
- Richard B. Melrose, The Atiyah–Patodi–Singer Index Theorem (1993)

### Wave trace singularities occur only at lengths of closed geodesics

**Remember:** The wave trace ∑ e<sup>−itλⱼ</sup> is smooth away from closed-geodesic lengths, linking Laplace spectra to geometry.

*Makes the theorem clean to state or prove.* Rank \#7734. MSC 58J50 (Spectral problems; spectral geometry; scattering theory on manifolds), 58J40, 35P20. arXiv math.AP, math.SP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The wave trace S(t) = ∑ⱼ exp(−itλⱼ) is the trace of the wave group exp(−it√Δ), where λⱼ² are the Laplace eigenvalues of a compact manifold.

**Problem.** The wave trace S(t) is smooth away from 0 and from plus or minus the lengths of closed geodesics (Duistermaat–Guillemin). For nondegenerate closed geodesics of length T, the singularity at T has a leading term computed from their Poincaré maps and Maslov indices.

**How the definition helps.** The wave group is a Fourier integral operator, and the map it induces on covectors is the geodesic flow at time t. The trace restricts the Schwartz kernel to the diagonal and integrates, so singularities appear only at times when the flow has fixed points. Those times are the lengths of closed geodesics. Nondegeneracy makes the fixed-point set clean, so stationary phase gives the leading term.

**Paper or page:** [Steklov isospectrality of conformal metrics](https://arxiv.org/abs/2501.15535v2). It says: “S(t):=Tr(U(t)) is a tempered distribution on ℝ admitting an isolated singularity in t=T given by a Lagrangian distribution e<sub>T</sub> with Suppsing(e<sub>T</sub>)={T}”

**Sources:**

- [Duistermaat, J. J.; Guillemin, V. W. (1975). The spectrum of positive elliptic operators and periodic bicharacteristics. Inventiones Mathematicae 29, 39–79.](https://doi.org/10.1007/BF01405172)

### Nondegenerate fixed points localize Atiyah–Bott traces to finite sums

**Remember:** Requiring det(I − Df) ≠ 0 at fixed points lets the Atiyah–Bott formula compute Lefschetz traces by finite local weights.

*Rules out counterexamples.* Rank \#8729. MSC 58J20 (Index theory and related fixed-point theorems on manifolds), 58J10. arXiv math.AP, math.DG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A fixed point x of a smooth map f is nondegenerate when I − Df is invertible on the tangent space at x. Equivalently, det(I − Df) is nonzero at x.

**Problem.** Suppose a geometric lift of f, which pulls sections back along f and applies bundle maps, commutes with an elliptic complex on a closed manifold. If all fixed points are nondegenerate, its alternating cohomology trace equals the sum of alternating fiber traces divided by \|det(I − Df)\| at those points.

**How the definition helps.** Nondegeneracy makes each denominator nonzero and each fixed point isolated, so compactness makes the sum finite. Our own counterexample is the identity map on a circle, where every point is fixed and every denominator vanishes. The Atiyah–Bott theorem identifies the local sum with the trace on cohomology.

**Wikipedia:** [Atiyah–Bott fixed-point theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Bott_fixed-point_theorem). It says: “the non-vanishing of this is a consequence of transversality”

**Sources:**

- [M. F. Atiyah and R. Bott, A Lefschetz Fixed Point Formula for Elliptic Complexes: I (1967)](https://doi.org/10.2307/1970694)

### Finite stabilization makes Fredholm determinant lines a smooth bundle

**Remember:** Adding a finite-dimensional space F covering coker D<sub>t</sub> patches determinant lines smoothly across kernel dimension jumps.

*True by definition.* Rank \#10514. MSC 58J52 (Determinants and determinant bundles, analytic torsion), 47A53. arXiv math.DG, math.FA. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The determinant line of a Fredholm operator D: H₀ → H₁ is det D = Λᵗᵒᵖ ker D ⊗ (Λᵗᵒᵖ coker D)\*. Let F ⊂ H₁ be a finite-dimensional subspace with im D + F = H₁. The exact sequence 0 → ker D → D⁻¹(F) → F → coker D → 0 gives a canonical isomorphism det D ≅ Λᵗᵒᵖ D⁻¹(F) ⊗ (Λᵗᵒᵖ F)\*.

**Problem.** For a continuous family of Fredholm operators Dₜ over X, the determinant lines det Dₜ form a locally trivial line bundle. This holds even where the dimension of ker Dₜ jumps.

**How the definition helps.** Near a point t₀, one subspace F with im Dₜ₀ + F = H₁ also works for all nearby t, because this condition is open. Then Dₜ⁻¹(F) has the constant dimension dim F + index and forms a vector bundle, so Λᵗᵒᵖ Dₜ⁻¹(F) ⊗ (Λᵗᵒᵖ F)\* is a line bundle near t₀. The work moves into checking that the canonical isomorphisms agree when F changes, so that the local pieces glue.

**Wikipedia:** [Quillen metric](https://en.wikipedia.org/wiki/Quillen_metric). It says: “the dimension of the kernel and cokernel may jump discontinuously for a family of differential operators”

**Sources:**

- [Daniel Quillen, Determinants of Cauchy-Riemann operators over a Riemann surface, Functional Analysis and Its Applications 19 (1985) 31–34](https://doi.org/10.1007/BF01086022)

### Analytic torsion corrects harmonic norms to recover topology

**Remember:** Combining Laplace zeta determinants across degrees via ½∑(−1)ᵖp ζₚ′(0) recovers Reidemeister torsion analytically.

*Rules out counterexamples.* Rank \#11063. MSC 58J52 (Determinants and determinant bundles, analytic torsion). arXiv math.DG. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The cohomology determinant line tensors the top exterior powers of even cohomology groups with the duals of those in odd degrees. Its Ray–Singer norm is the harmonic norm divided by the analytic torsion T. Here log T = ½∑ₚ(−1)ᵖp ζₚ′(0), with ζₚ the zeta function of the positive degree-p Laplace eigenvalues.

**Problem.** For a closed oriented Riemannian manifold with unitary flat coefficients, the Ray–Singer norm equals the Reidemeister norm computed from cellular cochains.

**How the definition helps.** Analytic torsion cancels the metric dependence of the harmonic representatives. On a circle of length L, the integral basis has harmonic norm L and the torsion is L, so their ratio is the Reidemeister value 1. The Cheeger–Müller theorem proves the equality in general.

**Wikipedia:** [Analytic torsion](https://en.wikipedia.org/wiki/Analytic_torsion). It says: “This Cheeger–Müller theorem (that the two notions of torsion are equivalent)”

**Sources:**

- [Cheeger, Analytic Torsion and the Heat Equation (1979)](https://doi.org/10.2307/1971113)

### The Wodzicki residue gives the unique trace on classical pseudodifferential operators

**Remember:** Integrating a symbol's order-(−n) homogeneous term over the cosphere bundle defines the unique trace on classical ΨDOs.

*True by definition.* Rank \#11248. MSC 58J42 (Noncommutative global analysis, noncommutative residues), 58J40. arXiv math.DG, math.OA. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a classical pseudodifferential operator A on a closed n-manifold M with asymptotic symbol expansion ∑ a<sub>j</sub>(x, ξ), its Wodzicki (noncommutative) residue density is (2π)<sup>−n</sup> (∫<sub>S\*xM</sub> a{−n}(x, ξ) σ\_ξ) dx, and its residue Res(A) is the integral of this density over M.

**Problem.** On a connected closed manifold of dimension n ≥ 2, the Wodzicki residue vanishes on all commutators \[A, B\] and is the unique trace (up to a scalar multiple) on the algebra of all classical pseudodifferential operators.

**How the definition helps.** Isolating the log-divergent homogeneous degree −n term makes coordinate-change remainders exact divergences on S\*M, so the integral is globally well-defined and cyclic. Proving uniqueness among all traces requires constructing explicit commutator decompositions of lower-order symbols.

**Wikipedia:** [Noncommutative residue](https://en.wikipedia.org/wiki/Noncommutative_residue). It says: “noncommutative residue, defined independently by M. Wodzicki (1984) and Guillemin (1985), is a certain trace on the algebra of pseudodifferential operators on a compact differentiable manifold that is expressed via a local density.”

**Sources:**

- M. Wodzicki, Noncommutative residue, Lecture Notes in Math. 1289 (1987)

### Negligible periodic geodesics sharpen the Weyl law remainder

**Remember:** When periodic geodesic directions have measure zero, Duistermaat–Guillemin shrinks the Weyl remainder to o(λ<sup>(n−1)/2</sup>).

*Rules out counterexamples.* Rank \#9249. MSC 58J50 (Spectral problems; spectral geometry; scattering theory on manifolds). arXiv math.SP, math.DG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A unit tangent vector is periodic if its geodesic returns to that same vector after some positive time. Periodic directions are negligible if they form a set of Liouville measure zero in the unit tangent bundle. Then almost no geodesic closes up, unlike on a round sphere.

**Problem.** On a closed n-dimensional Riemannian manifold M with negligible periodic directions, let N(λ) count Laplace eigenvalues at most λ with multiplicity. As λ → ∞, N(λ) = (2π)⁻ⁿ vol(M) vol(Bⁿ) λ<sup>(n/2)</sup> + o(λ<sup>((n−1)/2)</sup>), where Bⁿ is the Euclidean unit ball.

**How the definition helps.** The condition excludes round spheres, where every geodesic closes and large multiplicities make N(λ) jump by amounts of order λ<sup>((n−1)/2)</sup>. The Duistermaat–Guillemin theorem, which relates periodic geodesics to the wave trace, proves the sharper error under this condition.

**Wikipedia:** [Weyl law](https://en.wikipedia.org/wiki/Weyl_law). It says: “when the set of periodic bicharacteristics has measure 0.”

**Sources:**

- [Johannes Duistermaat and Victor Guillemin, The Spectrum of Positive Elliptic Operators and Periodic Bicharacteristics (1975)](https://doi.org/10.1007/BF01405172)

### Density-one subsequences let quantum ergodicity survive scars

**Remember:** Allowing a density-zero exceptional subsequence lets ergodic geodesic flows force eigenfunction equidistribution.

*Rules out counterexamples.* Rank \#8212. MSC 58J51 (Relations between spectral theory and ergodic theory, e.g., quantum unique ergodicity), 81Q50, 58J40. arXiv math.AP, math.SP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A subsequence of eigenvalues has density one when the proportion of the first N eigenvalues that it contains tends to 1. Eigenfunctions φⱼ equidistribute when (Op(a)φⱼ, φⱼ) tends to the average of a's principal symbol over unit covectors, for every order-zero pseudodifferential operator Op(a).

**Problem.** Quantum ergodicity theorem: if the geodesic flow of a compact Riemannian manifold is ergodic, then a density-one subsequence of any orthonormal Laplace eigenbasis equidistributes. Shnirelman, Zelditch and Colin de Verdière proved it.

**How the definition helps.** The proof bounds the average over j of \|(Op(a)φⱼ, φⱼ) − ∫a\|², and a small average controls all but a density-zero set. Hassell proved that almost every Bunimovich stadium, an ergodic billiard where the theorem also holds, has eigenfunctions that fail to equidistribute. So the density-one clause cannot be removed in general.

**Wikipedia:** [Quantum ergodicity](https://en.wikipedia.org/wiki/Quantum_ergodicity). It says: “tends weakly to the uniform distribution on the unit cotangent bundle as n → ∞ in a subset of the natural numbers of natural density equal to one.”

**Paper or page:** [Semiclassical analysis on compact nilmanifolds](https://arxiv.org/abs/2101.07027v3). It says: “There exists a subsequence (jₖ) of density one”

**Sources:**

- [Zelditch, S. (1987). Uniform distribution of eigenfunctions on compact hyperbolic surfaces. Duke Mathematical Journal 55, 919–941.](https://doi.org/10.1215/S0012-7094-87-05546-3)
- [Colin de Verdière, Y. (1985). Ergodicité et fonctions propres du laplacien. Communications in Mathematical Physics 102, 497–502.](https://doi.org/10.1007/BF01209296)
- [Hassell, A. (2010). Ergodic billiards that are not quantum unique ergodic. Annals of Mathematics 171, 605–618.](https://doi.org/10.4007/annals.2010.171.605)

### Von Neumann Γ-dimension gives finite indices on infinite coverings

**Remember:** Integrating a projection's diagonal kernel over one fundamental domain defines finite L² indices on Galois covers.

*Makes the theorem clean to state or prove.* Rank \#10515. MSC 58J22 (Exotic index theories on manifolds), 58J20. arXiv math.DG, math.OA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** For a Galois cover with deck group Γ, the Γ-dimension of a closed Γ-invariant L² subspace measures its size per fundamental domain. It is the Γ-trace of the orthogonal projection, which for a smoothing projection integrates the diagonal fiber trace of its kernel over one fundamental domain.

**Problem.** Let D be an elliptic operator on a closed manifold M, and D̃ its lift to a Galois covering M̃ with group Γ. Then the Γ-dimension of the kernel of D̃ minus that of its adjoint equals the ordinary index of D (Atiyah's L²-index theorem).

**How the definition helps.** Measuring per fundamental domain makes the Γ-dimensions of the lifted kernels finite, even when the kernels are infinite-dimensional, so their difference is a covering index. Atiyah’s L²-index theorem identifies this difference with the index of D downstairs.

**Wikipedia:** [Atiyah–Singer index theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Singer_index_theorem). It says: “it is possible to get a finite index using the dimension of a module over a von Neumann algebra; this index is in general real rather than integer valued.”

**Sources:**

- [M. F. Atiyah, Elliptic operators, discrete groups and von Neumann algebras, Astérisque 32–33 (1976) 43–72](https://mathscinet.ams.org/mathscinet-getitem?mr=0420729)

### The variational bicomplex turns Euler–Lagrange and conservation laws into cohomology

**Remember:** Splitting d = d<sub>H</sub> + d<sub>V</sub> on jet space puts Lagrangians, Euler–Lagrange forms, and conservation laws in one exact bicomplex.

*Makes the theorem clean to state or prove.* Rank \#9719. MSC 58J70 (Invariance and symmetry properties for PDEs on manifolds), 58A20, 58E30. arXiv math.DG, math-ph. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** On the infinite jet bundle J<sup>∞</sup>E of a fiber bundle E → M, the exterior derivative splits canonically into horizontal and vertical differentials d = d<sub>H</sub> + d<sub>V</sub> satisfying d<sub>H</sub>² = d<sub>V</sub>² = d<sub>Hd</sub><sub>V</sub> + d<sub>Vd</sub><sub>H</sub> = 0, forming the variational bicomplex Ω<sup>p,q</sup>(J<sup>∞</sup>E).

**Problem.** Locally, exactness of the variational bicomplex characterizes null Lagrangians as total divergences (im d<sub>H</sub>), solves the inverse problem of the calculus of variations via the Helmholtz operator, and encodes Noether's correspondence between symmetries and horizontal cohomology (conservation laws).

**How the definition helps.** Separating spacetime derivatives d<sub>H</sub> from field variations d<sub>V</sub> turns integration by parts into an algebraic homotopy operator on forms over J<sup>∞</sup>E. Global obstructions to exactness depend on the de Rham cohomology of the total space E.

**Wikipedia:** [Variational bicomplex](https://en.wikipedia.org/wiki/Variational_bicomplex). It says: “The variational bicomplex is a cochain complex of the differential graded algebra of exterior forms on jet manifolds of sections of a fiber bundle. Lagrangians and Euler–Lagrange operators on a fiber bundle are defined as elements of this bicomplex. Cohomology of the variational bicomplex leads to the global first variational formula and first Noether's theorem.”

**Sources:**

- I. M. Anderson, Introduction to the variational bicomplex, Contemp. Math. 132 (1992)

### Vanishing anomaly polynomials make exponentiated eta bordism-invariant

**Remember:** When the local anomaly polynomial vanishes, Dai–Freed's exp(−2πiξ) loses metric dependence and becomes a bordism invariant.

*True by definition.* Rank \#8730. MSC 58J28 (Eta-invariants, Chern-Simons invariants), 81T50, 55N22. arXiv math-ph, hep-th. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** For a system of fermions in n dimensions, the anomaly theory assigns to a closed (n+1)-manifold Y the phase exp(−2πiξ(Y)). Here ξ = (η + dim ker)/2 for the Dirac operator on Y, and η is its eta invariant. The anomaly polynomial I is the index density of degree n + 2, Â times the Chern character, summed over the fermions.

**Problem.** If the anomaly polynomial I vanishes identically, then exp(−2πiξ(Y)) does not depend on the metric or the connection, and it depends only on the bordism class of Y. It defines a homomorphism Ωᴴₙ₊₁ → U(1), where the structure H includes the background gauge fields.

**How the definition helps.** The Atiyah–Patodi–Singer theorem gives ind = ∫<sub>X</sub> I − ξ(Y) for X with boundary Y and product metric near Y. With I = 0, ξ(Y) is an integer whenever Y bounds, so the phase is 1 on boundaries. The variation of ξ modulo integers is the integral of a form built from I, so it vanishes too. The work sits in the APS theorem and its variation formula.

**Wikipedia:** [Anomaly (physics)](https://en.wikipedia.org/wiki/Anomaly_%28physics%29). It says: “This eta invariant is a cobordism invariant whenever the perturbative local anomalies vanish.”

**Sources:**

- [Michael F. Atiyah, V. K. Patodi and I. M. Singer, Spectral asymmetry and Riemannian geometry. I, Mathematical Proceedings of the Cambridge Philosophical Society 77 (1975) 43–69](https://doi.org/10.1017/S0305004100049410)
- [Edward Witten and Kazuya Yonekura, Anomaly inflow and the η-invariant, Memorial Volume for Shoucheng Zhang (2021) 283–352](https://doi.org/10.1142/9789811231711_0014)

### Stochastic completeness rules out heat escaping to infinity

**Remember:** Requiring ∫ p<sub>t</sub>(x, y) dy = 1 guarantees no heat leaks to infinity, forcing bounded heat-equation solutions to be unique.

*Rules out counterexamples.* Rank \#11249. MSC 58J35 (Heat and other parabolic equation methods for PDEs on manifolds). arXiv math.DG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A Riemannian manifold is stochastically complete when no heat is lost to infinity. That is, the minimal heat evolution, the limit of heat flow on expanding bounded regions with boundary temperature zero, preserves the constant function one.

**Problem.** Take a smooth, connected, noncompact Riemannian manifold without boundary whose negative Laplacian is subcritical, meaning it admits a positive Green function. Stochastic completeness holds exactly when every bounded classical heat solution with zero initial data vanishes on every finite time interval.

**How the definition helps.** One minus the minimal evolution of one is the lost heat, a bounded solution with zero initial data. Conversely, comparison on bounded regions bounds any such solution by its supremum times this loss. On the open half-line the missing endpoint absorbs heat, with loss erfc(x/(2√t)), where erfc is the complementary error function.

**Paper or page:** [Stochastic completeness and L¹-Liouville property for second-order elliptic operators](https://arxiv.org/abs/2203.06493v1). It says: “has a bounded solution in M × (0, T), then necessarily v = 0.”

**Sources:**

- [Debdip Ganguly, Yehuda Pinchover, and Prasun Roychowdhury, Stochastic completeness and L¹-Liouville property for second-order elliptic operators](https://arxiv.org/abs/2203.06493v1)

### Horizontal frame lifts define Brownian motion intrinsically on manifolds

**Remember:** Lifting Euclidean Brownian motion horizontally to the frame bundle builds Δ<sub>M</sub>-diffusion without charts.

*Makes the theorem clean to state or prove.* Rank \#8731. MSC 58J65 (Diffusion processes and stochastic analysis on manifolds), 60J65. arXiv math.PR, math.DG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The Eells–Elworthy–Malliavin stochastic development solves the canonical Stratonovich SDE driven by ℝⁿ Brownian motion along the n horizontal vector fields of the Levi-Civita connection on the orthonormal frame bundle O(M), then projects to M.

**Problem.** Even when M is non-parallelizable, the projected process is intrinsically defined Brownian motion on M whose infinitesimal generator is ½Δ<sub>M</sub> and whose transition density is the minimal heat kernel.

**How the definition helps.** Although TM may have no global frame, the horizontal subbundle of O(M) is canonically trivialized by the n standard horizontal fields, so one global Stratonovich SDE works everywhere. Projecting Bochner's horizontal Laplacian Δ<sub>O(M)</sub> directly recovers the Laplace–Beltrami operator Δ<sub>M</sub>.

**Wikipedia:** [Stochastic analysis on manifolds](https://en.wikipedia.org/wiki/Stochastic_analysis_on_manifolds). It says: “Using this, we can consider an SDE on the orthonormal frame bundle of a Riemannian manifold, whose solution is Brownian motion, and projects down to the (base) manifold via stochastic development.”

**Sources:**

- Elton P. Hsu, Stochastic Analysis on Manifolds, Graduate Studies in Mathematics 38 (2002)
- K. David Elworthy, Stochastic Differential Equations on Manifolds (1982)

### Eisenstein series make the Witten genus modular when p₁ vanishes

**Remember:** Writing the Witten genus logarithm via Eisenstein series makes vanishing p₁ cancel the quasi-modular E₂ anomaly.

*True by definition.* Rank \#11360. MSC 58J26 (Elliptic genera), 11F11, 57R20. arXiv math.AT, math.NT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The Witten genus is the genus with characteristic series (z/2)/sinh(z/2) times the product over n ≥ 1 of (1 − qⁿ)²/((1 − qⁿeᶻ)(1 − qⁿe⁻ᶻ)). The logarithm of this series is the sum over k ≥ 1 of 2G₂ₖ(q)z²ᵏ/(2k)!, where G₂ₖ is the Eisenstein series of weight 2k. Here a genus is a ring map from a cobordism ring, computed from a power series by the splitting principle.

**Problem.** Let M be a closed spin manifold of dimension 4m whose first Pontryagin class p₁(M) is zero in rational cohomology. Then the Witten genus of M is a modular form of weight 2m for SL₂(ℤ).

**How the definition helps.** The only Eisenstein series that is not modular is G₂. In the Eisenstein form, ⟨exp(∑ 2G₂ₖs₂ₖ/(2k)!), \[M\]⟩ with s₂ₖ = ∑ xᵢ²ᵏ in the Pontryagin roots, G₂ multiplies s₂ = p₁ = 0. Each remaining term has weight equal to half its cohomological degree, so the top part has weight 2m. The work moves into the identity between the product form and the Eisenstein form, a computation with the Weierstrass sigma function (Zagier).

**Wikipedia:** [Genus of a multiplicative sequence](https://en.wikipedia.org/wiki/Genus_of_a_multiplicative_sequence). It says: “The Witten genus of a 4k dimensional compact oriented smooth spin manifold with vanishing first Pontryagin class is a modular form of weight 2k, with integral Fourier coefficients.”

**Sources:**

- [Don Zagier, Note on the Landweber–Stong elliptic genus, in Elliptic Curves and Modular Forms in Algebraic Topology, Lecture Notes in Mathematics 1326 (1988) 216–224](https://doi.org/10.1007/BFb0078047)

### Spectral flow counts signed zero-crossings and adds across joins

**Remember:** Summing local jumps of \[0, a)-spectral projections along a self-adjoint Fredholm path makes spectral flow additive.

*True by definition.* Rank \#10831. MSC 58J30 (Spectral flows). arXiv math.SP, math.FA. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Spectral flow is the signed count of eigenvalues crossing zero along a norm-continuous path of bounded self-adjoint Fredholm operators. Subdivide the path so that each piece has a cutoff a &gt; 0 with ±a outside the spectrum and finite-rank spectral projection onto \[−a,a\] throughout. Spectral flow is the sum, over pieces, of the final rank minus the initial rank of the projection onto \[0,a).

**Problem.** Spectral flow along two joined paths is the sum of their spectral flows.

**How the definition helps.** Spectral flow is already a sum over pieces, so a subdivision containing the join splits it into the two flows. The work lies in proving that local cutoffs exist and that the sum does not depend on them.

**nLab:** [spectral flow](https://ncatlab.org/nlab/show/spectral+flow). It says: “by spectral flow one refers to the change of spectrum of an operator as that operator continuously varies with a parameter.”

**Sources:**

- [John Phillips, Self-Adjoint Fredholm Operators and Spectral Flow (1996)](https://doi.org/10.4153/CMB-1996-054-4)

### Twisted Dirac indices make the Witten genus q-expansion integral

**Remember:** Defining the Witten genus as a q-series of twisted Dirac indices makes every q-coefficient automatically integral.

*True by definition.* Rank \#11064. MSC 58J26 (Elliptic genera), 58J20. arXiv math.AT, math.DG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let M be a closed spin manifold of dimension d, and write Sym(t; V) = ∑ tʲ Symʲ(V). Define the Witten genus as the q-series of Dirac indices twisted by the tensor product over n ≥ 1 of Sym(qⁿ; T\_ℂM − d). So the coefficient of qᵐ is the Dirac index twisted by an explicit virtual vector bundle Eₘ.

**Problem.** For every closed spin manifold, each coefficient of the q-expansion of its Witten genus is an integer. The constant term is the Â-genus.

**How the definition helps.** Each coefficient is the index of a Dirac operator twisted by a virtual bundle, a difference of kernel dimensions, so it is an integer. The work moves into the Atiyah–Singer index theorem, which equates each index with ⟨Â(M) ch(Eₘ), \[M\]⟩. It also moves into expanding the product over n, which turns this q-series into the characteristic series of the Witten genus.

**nLab:** [(2\|1)-dimensional Euclidean field theories and tmf](https://ncatlab.org/nlab/show/%282%7C1%29-dimensional+Euclidean+field+theories+and+tmf). It says: “where a<sub>k</sub> = index(D<sub>X</sub> ⊗ E<sub>k</sub>) where E<sub>k</sub> is some explicit vector bundle over X.”

**Sources:**

- [Edward Witten, Elliptic genera and quantum field theory, Comm. Math. Phys. 109 (1987) 525–536](https://doi.org/10.1007/BF01208956)

### Vanishing cycles turn complex monodromy into Picard–Lefschetz reflections

**Remember:** Tracking the sphere δ that shrinks to a complex Morse node turns loop monodromy into the reflection γ ↦ γ ± ⟨γ, δ⟩δ.

*Makes the theorem clean to state or prove.* Rank \#8732. MSC 58K10 (Monodromy on manifolds), 14D05, 32S30. arXiv math.AG, math.SG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a holomorphic function f on a (k+1)-dimensional complex manifold with a nondegenerate critical point at 0, the vanishing cycle δ ∈ H<sub>k</sub>(Y<sub>c</sub>) is the k-sphere in a nearby regular fiber Y<sub>c</sub> that collapses to the critical point as c → 0.

**Problem.** Going once around the critical value acts on the fiber homology H<sub>k</sub>(Y<sub>c</sub>) by the Picard–Lefschetz reflection T(γ) = γ + (−1)<sup>(k+1)(k+2)/2</sup> ⟨γ, δ⟩ δ, completely determining the monodromy of a Lefschetz fibration from intersection pairings.

**How the definition helps.** Because a complex Morse point locally looks like ∑ z<sub>j</sub>² = c (whose real slice is a shrinking sphere S<sup>k</sup>), the local monodromy is a Dehn twist supported in a neighborhood of δ. Computing global monodromy groups of complicated varieties requires tracking how multiple vanishing cycles intersect.

**Wikipedia:** [Picard–Lefschetz theory](https://en.wikipedia.org/wiki/Picard%E2%80%93Lefschetz_theory). It says: “The Picard–Lefschetz formula describes the monodromy at a critical point... to each point xi there is a vanishing cycle in the homology Hk(Yx) of the fiber Yx = f−1(x). The monodromy action of π1(P1 − {x1, ..., xn}, x) on Hk(Yx) is described as follows by the Picard–Lefschetz formula.”

**Sources:**

- V. I. Arnold, S. M. Gusein-Zade &amp; A. N. Varchenko, Singularities of Differentiable Maps II (1988)

### Milnor fibrations count vanishing spheres via the Jacobian algebra

**Remember:** The local fibration f/\|f\|: S\_ε \\ f⁻¹(0) → S¹ has fiber homotopy equivalent to a wedge of μ = dim 𝒪/(∂f) spheres.

*Makes the theorem clean to state or prove.* Rank \#7735. MSC 58K10 (Monodromy on manifolds), 32S55, 14B05. arXiv math.AG, math.GT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** For a holomorphic function f: (ℂⁿ, 0) → (ℂ, 0) with an isolated critical point at 0, the Milnor fiber F is the smooth level set f⁻¹(c) ∩ B\_ε for 0 &lt; \|c\| ≪ ε ≪ 1, and the Milnor number μ(f) is the complex dimension of the Jacobian quotient ℂ{z₁,…,zₙ}/(∂f/∂z₁,…,∂f/∂zₙ).

**Problem.** The map f/\|f\| fibers S\_ε \\ f⁻¹(0) smoothly over S¹, and its Milnor fiber F has the homotopy type of a bouquet of exactly μ(f) spheres Sⁿ⁻¹.

**How the definition helps.** Isolating the critical point makes small nearby level sets smooth manifolds whose Morse topology concentrates in middle dimension n − 1. Equating the sphere count with the algebraic dimension of the Jacobian quotient turns singular topology into a finite polynomial computation.

**Wikipedia:** [Milnor number](https://en.wikipedia.org/wiki/Milnor_number), [Milnor map](https://en.wikipedia.org/wiki/Milnor_map). It says: “The Milnor fiber F is a smooth manifold of dimension 2(n−1) and has the same homotopy type as a bouquet of μ(f) spheres S<sup>n−1</sup>.”

**Sources:**

- John Milnor, Singular Points of Complex Hypersurfaces, Annals of Mathematics Studies 61 (1968)
- V. I. Arnold, S. M. Gusein-Zade, and A. N. Varchenko, Singularities of Differentiable Maps, Vol. II (1988)

### Thom's first isotopy lemma makes proper stratified submersions locally trivial

**Remember:** Proper maps that are submersions on every stratum of a Whitney stratified set are locally trivial fibrations.

*Makes the theorem clean to state or prove.* Rank \#10516. MSC 58K15 (Topological properties of mappings on manifolds), 57N80, 32S60. arXiv math.GT, math.AG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a closed Whitney stratified subset S ⊂ M and a smooth map f: M → N, f\|<sub>S</sub> is a stratified submersion if its restriction f\|<sub>A</sub>: A → N to every individual smooth stratum A of S is a submersion.

**Problem.** If f\|<sub>S</sub> is a proper stratified submersion on a Whitney stratified set S, then f\|<sub>S</sub>: S → N is a locally trivial topological fibration preserving all strata (Thom's first isotopy lemma).

**How the definition helps.** Whitney condition B provides compatible tubular data that lets base vector fields lift to controlled rug-preserving vector fields whose continuous flows trivialize S across strata. The trivializations are homeomorphisms rather than diffeomorphisms, which is why topological stability succeeds where smooth stability fails.

**Wikipedia:** [Thom's first isotopy lemma](https://en.wikipedia.org/wiki/Thom%27s_first_isotopy_lemma). It says: “Thom's first isotopy lemma states: given a smooth map f:M→N between smooth manifolds and S⊂M a closed Whitney stratified subset, if f\|S is proper and f\|A is a submersion for each stratum A of S, then f\|S is a locally trivial fibration... The local trivializations that the lemma provide preserve the strata.”

**Sources:**

- J. N. Mather, Notes on topological stability, Bull. AMS (2012; circulated 1970)

### The Bernstein–Sato polynomial analytically continues singular powers f<sup>s</sup>

**Remember:** The minimal polynomial b(s) in P(s)f<sup>s+1</sup> = b(s)f<sup>s</sup> shifts exponents upward, giving meromorphic continuation of f<sup>s</sup>.

*True by definition.* Rank \#7220. MSC 58K20 (Algebraic and analytic properties of mappings on manifolds), 32S40, 14F10. arXiv math.AG, math.AP. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** For a polynomial (or analytic germ) f(x), the Bernstein–Sato polynomial (b-function) is the monic polynomial b(s) of minimal degree admitting a differential operator P(s) with polynomial coefficients such that P(s) f(x)<sup>s+1</sup> = b(s) f(x)<sup>s</sup>.

**Problem.** Iterating the functional equation continues f(x)<sup>s</sup> from Re(s) &gt; 0 to a meromorphic distribution on all of ℂ with poles only at shifted roots of b(s), and by Kashiwara's theorem every root of b(s) is a negative rational number encoding monodromy eigenvalues.

**How the definition helps.** Dividing by b(s) replaces f<sup>s</sup> by P(s)f<sup>s+1</sup>/b(s), pushing Re(s) arbitrarily far left in one algebraic step. Proving existence of b(s) uses holonomic D-modules, and proving rationality of its roots requires resolution of singularities.

**Wikipedia:** [Bernstein–Sato polynomial](https://en.wikipedia.org/wiki/Bernstein%E2%80%93Sato_polynomial). It says: “If f(x) is a polynomial in several variables, then there are a non-zero polynomial b(s) and a differential operator P(s) with polynomial coefficients such that \[P(s)f(x)<sup>s+1</sup> = b(s)f(x)<sup>s</sup>\]. The Bernstein–Sato polynomial is the monic polynomial of smallest degree amongst such polynomials b(s)... Kashiwara (1976) proved that all roots of the Bernstein–Sato polynomial are negative rational numbers.”

**Sources:**

- M. Kashiwara, B-functions and holonomic systems, Invent. Math. (1976)

### Birth–death points connect any two Morse functions along generic paths

**Remember:** Allowing cubic x³ birth–death points makes generalized Morse functions dense along paths connecting Morse functions.

*Makes the theorem clean to state or prove.* Rank \#9720. MSC 58K05 (Critical points of functions and mappings on manifolds). arXiv math.GT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A generalized Morse function allows two kinds of critical point. At a Morse point the Hessian is invertible. At a birth–death point the Hessian has a one-dimensional kernel along which the third derivative is nonzero, as for x³ at zero.

**Problem.** On a closed smooth manifold, every smooth path between Morse functions admits arbitrarily close smooth paths of generalized Morse functions with the same endpoints.

**How the definition helps.** A generic path of functions meets only these two kinds of critical point. Jet transversality lets a path avoid all worse degeneracies, which have codimension at least two. In x³ + tx, two critical points merge and vanish as t passes zero.

**nLab:** [framed generalized Morse function](https://ncatlab.org/nlab/show/framed+generalized+Morse+function). It says: “whose critical points either have a nondegenerate Hessian or a Hessian with a 1-dimensional kernel K such that the third derivative of f along K is nonzero.”

**Sources:**

- [Kiyoshi Igusa, Higher Singularities of Smooth Functions are Unnecessary](https://doi.org/10.2307/2006962)

### Lagrangian projections classify optical caustics by generating families

**Remember:** Viewing caustics as critical values of Lagrangian projections classifies generic optical envelopes by generating families.

*Makes the theorem clean to state or prove.* Rank \#9250. MSC 58K35 (Catastrophe theory), 53D12, 58K40. arXiv math.SG, math.DG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A Lagrangian map is the composition π ∘ i: L → B of a Lagrangian immersion i: L ↪︎ T\*B with the cotangent projection π: T\*B → B. Its caustic is the set of critical values of π ∘ i in B, where rays focus into an envelope.

**Problem.** Every Lagrangian map germ is generated locally by a Morse family of functions S(x, q) via p = ∂S/∂q, ∂S/∂x = 0, so generic caustics in low dimensions are classified by Arnold's ADE singularities (A<sub>2</sub> folds, A<sub>3</sub> cusps, A<sub>4</sub> swallowtails, D<sub>4</sub> purses and pyramids).

**How the definition helps.** Lifting a singular optical envelope in B to a smooth Lagrangian manifold L ⊂ T\*B resolves the singularity and turns Lagrangian equivalence into stable equivalence of generating families. Proving that generating families determine the Lagrangian germ uniquely up to symplectomorphism is Hörmander and Arnold's theorem.

**Wikipedia:** [Caustic (mathematics)](https://en.wikipedia.org/wiki/Caustic_%28mathematics%29). It says: “especially as applied to symplectic geometry and singularity theory, a caustic is the critical value set of a Lagrangian mapping (π ∘ i) : L ↪︎ M ↠ B; where i : L ↪︎ M is a Lagrangian immersion of a Lagrangian submanifold L into a symplectic manifold M, and π : M ↠ B is a Lagrangian fibration of the symplectic manifold M.”

**Sources:**

- V. I. Arnold, Normal forms for functions near degenerate critical points, the Weyl groups A<sub>k</sub>, D<sub>k</sub>, E<sub>k</sub> and Lagrangian singularities, Funct. Anal. Appl. (1972)

### Infinitesimal stability turns map stability into linear algebra

**Remember:** A smooth map f is infinitesimally stable if every field along f splits as df(X) + Y ∘ f, implying global stability.

*Makes the theorem clean to state or prove.* Rank \#10517. MSC 58K25 (Stability theory for manifolds). arXiv math.DG. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A smooth map f is infinitesimally stable if first-order coordinate changes absorb every first-order change of f, a smooth vector field w along f. That is, w = df(X) + Y ∘ f for some vector field X on the source and Y on the target.

**Problem.** For smooth manifolds without boundary and compact source, infinitesimal stability is equivalent to stability. Stability means all sufficiently close smooth maps differ from f by smooth source and target coordinate changes.

**How the definition helps.** Infinitesimal stability replaces the search for coordinate changes with a linear equation for their velocities. Mather’s theorem turns these first-order solutions into actual coordinate changes when the source is compact.

**Paper or page:** [Unfoldings of maps, the first results on stable maps, and results of Mather-Yau/Gaffney-Hauser type in arbitrary characteristic](https://arxiv.org/abs/2209.05071v1). It says: “If f is stable then it is infinitesimally stable”

**Sources:**

- [John N. Mather, Stability of C∞ Mappings II. Infinitesimal Stability Implies Stability](https://doi.org/10.2307/1970668)

### Whitney condition A keeps transversality open on stratified spaces

**Remember:** Requiring limit tangent planes to contain lower strata makes transversality open on stratified singular spaces.

*True by definition.* Rank \#11065. MSC 58K05 (Critical points of functions and mappings on manifolds). arXiv math.DG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A stratification divides a closed set into locally finitely many smooth strata, whose boundaries consist of lower strata. Whitney condition A requires that, at points of a higher stratum approaching a lower one, every limit of tangent planes contains the lower tangent space.

**Problem.** For a compact source, smooth maps whose order-k jets meet every stratum transversely form an open set in the smooth topology. Here the stratified set lies in the space of jets, which record values and derivatives through order k, and satisfies Whitney condition A.

**How the definition helps.** Whitney condition A carries transversality across changes of stratum. If nearby maps failed transversality, compactness would give failure points converging to a point of the same or a lower stratum, with converging tangent planes. The limiting plane contains the tangent space of the stratum there, so the limit is transverse, and transversality near it contradicts the failures.

**Paper or page:** [Multiple-point residue formulas for holomorphic maps](https://arxiv.org/abs/2112.15502v1). It says: “the set of maps f: M → N whose k-jet is transversal to all strata of the stratification is open”

**Sources:**

- [David Trotman, Stability of transversality to a stratification implies Whitney (a)-regularity](https://doi.org/10.1007/BF01410081)

### Finite determinacy reduces smooth germ equivalence to k-jets

**Remember:** A k-determined germ depends only on its order-k Taylor polynomial, so formal equivalence forces smooth equivalence.

*Rules out counterexamples. Confidence: medium.* Rank \#11462. MSC 58K40 (Classification; finite determinacy of map germs). arXiv math.DG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A smooth map germ is k-determined if every smooth germ with the same value and derivatives through order k is left–right equivalent to it. Left–right equivalent means that smooth source and target coordinate changes near zero carry one germ to the other.

**Problem.** For a finitely determined germ, equivalence by invertible formal power series implies smooth left–right equivalence.

**How the definition helps.** Only terms through order k matter, so we truncate the formal coordinate changes at an order at least k and at least one. The polynomial truncations are invertible and give the transformed germ the right k-jet, hence smooth equivalence. Without determinacy, the zero germ and the flat germ exp(−1/x²) have identical series but different zero sets.

**nLab:** [jet bundle](https://ncatlab.org/nlab/show/jet+bundle). It says: “where two germs are considered equivalent if their first k partial derivatives at x coincide.”

**Sources:** none listed.

### Thom polynomials compute singularity loci by universal pullback

**Remember:** The universal jet-bundle class of a singularity pulls back to compute the dual class for any generic map.

*True by definition.* Rank \#11066. MSC 58K65 (Topological invariants on manifolds), 58K05. arXiv math.AG, math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Take a closed complex algebraic locus of jets, the values and derivatives through a fixed order, of pure codimension and preserved by coordinate changes. Its Thom polynomial is the cohomology class dual to the locus in the universal bundle of jets.

**Problem.** For a holomorphic map whose jets meet every smooth stratum of the locus transversely, the Thom polynomial gives the class of its singularity locus. One pulls it back by the map classifying the jet coordinate bundle.

**How the definition helps.** Transverse inverse images preserve the class dual to a locus, so one universal computation serves every map. Computing the universal class itself requires a separate calculation.

**Paper or page:** [Thom polynomials for singularities of maps](https://arxiv.org/abs/2502.16727v2). It says: “where W(s):=s⁻¹(W(E)) and ρ: M → BG is the classifying map”

**Sources:** none listed.

### Seiberg–Witten monopole equations make 4-manifold gauge moduli compact

**Remember:** Coupling a Spinᶜ spinor to self-dual curvature gives an L<sup>∞</sup> bound keeping monopole moduli compact without bubbling.

*Rules out counterexamples.* Rank \#4491. MSC 58Z05 (Applications of global analysis to the sciences), 57K41, 58D27. arXiv math.DG, math.GT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** On a closed oriented Riemannian 4-manifold X with a Spinᶜ structure, the Seiberg–Witten equations pair a U(1) connection A and a positive spinor ψ by D<sub>A</sub> ψ = 0 and F<sub>A</sub><sup>+</sup> = q(ψ), where q(ψ) is a quadratic self-dual 2-form.

**Problem.** Unlike SU(2) Yang–Mills instantons, the moduli space of Seiberg–Witten monopoles modulo gauge is automatically compact (no bubbling!), yielding smooth 4-manifold invariants that swiftly prove the Thom conjecture and distinguish exotic smooth structures.

**How the definition helps.** Applying the Weitzenböck formula to D<sub>A</sub>²ψ = 0 yields a pointwise maximum-principle bound \|ψ\|² ≤ max(−R<sub>g</sub>, 0), which bounds F<sub>A</sub><sup>+</sup> uniformly and prevents energy-concentration bubbles. Establishing wall-crossing when b<sub>2</sub><sup>+</sup>(X) = 1 and relating invariants to Gromov–Witten theory (Taubes) require deep global analysis.

**Wikipedia:** [Seiberg–Witten invariants](https://en.wikipedia.org/wiki/Seiberg%E2%80%93Witten_invariants). It says: “Seiberg–Witten invariants are similar to Donaldson invariants and can be used to prove similar (but sometimes slightly stronger) results about smooth 4-manifolds. They are technically much easier to work with than Donaldson invariants; for example, the Seiberg–Witten moduli space of solutions of the Seiberg–Witten equations up to gauge tends to be compact, so one avoids the hard problems involved in compactifying the Yang–Mills moduli space.”

**Sources:**

- E. Witten, Monopoles and four-manifolds, Math. Res. Lett. (1994)

### Chern–Simons functionals make flat connections metric-free extrema

**Remember:** Integrating the 3-form tr(A ∧ dA + (2/3)A³) needs no metric, and its critical points are exactly flat connections.

*True by definition.* Rank \#6729. MSC 58Z05 (Applications of global analysis to the sciences), 58J28, 57K16. arXiv math-ph, math.GT. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** For a connection 1-form A on a trivialized principal G-bundle over a closed oriented 3-manifold M, the Chern–Simons action is CS(A) = (1/4π) ∫<sub>M</sub> tr(A ∧ dA + (2/3) A ∧ A ∧ A), well-defined modulo integers under gauge transformations.

**Problem.** Because CS(A) uses only wedge products and no Riemannian metric, its Euler–Lagrange equation is F<sub>A</sub> = 0 (flat connections), and its quantization yields topological 3-manifold and knot invariants.

**How the definition helps.** Varying A gives δCS(A) = (1/2π) ∫<sub>M</sub> tr(δA ∧ F<sub>A</sub>) after integrating by parts, so criticality is identically vanishing curvature F<sub>A</sub> = 0. Complete absence of a metric makes both classical critical points and the formal path integral topological invariants of M.

**Wikipedia:** [Chern–Simons theory](https://en.wikipedia.org/wiki/Chern%E2%80%93Simons_theory). It says: “In the Chern–Simons theory, the action is proportional to the integral of the Chern–Simons 3-form. ... The classical equations of motion are therefore satisfied if and only if the curvature vanishes everywhere, in which case the connection is said to be flat.”

**Sources:**

- S.-S. Chern and J. Simons, Characteristic forms and geometric invariants, Ann. of Math. 99 (1974) 48–69
- Edward Witten, Quantum field theory and the Jones polynomial, Comm. Math. Phys. 121 (1989) 351–399
