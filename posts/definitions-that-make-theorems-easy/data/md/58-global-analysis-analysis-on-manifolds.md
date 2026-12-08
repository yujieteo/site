### Compatible charts give each atlas a unique completion

**Remember:** The completion of a smooth atlas is the set of all charts smoothly compatible with every chart already in the atlas.

*True by definition.* MSC 58A05 (Differentiable manifolds, foundations). arXiv math.DG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A smooth atlas covers a manifold by charts whose coordinate changes are smooth in both directions. Its completion is the set of all charts that are smoothly compatible with every chart of the atlas.

**Problem.** Every smooth atlas extends to exactly one maximal smooth atlas.

**How the definition helps.** Any smooth atlas containing the original lies inside the completion, so the completion is the unique maximal atlas once it is an atlas (our own). Its charts are compatible with each other: near each point, the change between two new charts factors through an original chart, so it is smooth (our own).

**Wikipedia:** [Differentiable manifold](https://en.wikipedia.org/wiki/Differentiable_manifold). It says: “A differentiable atlas determines a maximal differentiable atlas, consisting of all charts which are differentiably compatible with the given atlas.”

**Sources:** none listed.

### Curve velocities give tangent spaces their dimension

**Remember:** A tangent vector at a point is a class of smooth curves through it whose velocities at time zero agree in a chart.

*True by definition.* MSC 58A05 (Differentiable manifolds, foundations). arXiv math.DG. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A tangent vector at a point is a class of smooth curves through it. Two curves are in the same class when their velocities at time zero agree in a chart. So a chart sends each class to one velocity vector in ℝⁿ.

**Problem.** At each point of a smooth n-dimensional manifold, any chart identifies its tangent space linearly with ℝⁿ.

**How the definition helps.** In a chart, the map from a class to its velocity is injective by definition and surjective because a straight line realizes each velocity (our own). Addition and scaling are defined by moving velocities (our own). The chain rule makes chart changes act on velocities by invertible matrices, so this linear structure does not depend on the chart (our own).

**nLab:** [tangent bundle](https://ncatlab.org/nlab/show/tangent+bundle). It says: “to the set of tangent vectors at x”

**Paper or page:** [Tangent Space is Vector Space](https://proofwiki.org/wiki/Tangent_Space_is_Vector_Space). It says: “Then Tₘ M is a real vector space of dimension n”

**Sources:** none listed.

### Defining cotangent vectors as I/I² makes the product rule automatic

**Remember:** The cotangent space at x is Iₓ/Iₓ², smooth functions vanishing at x modulo sums of products of two such functions, with df the class of f − f(x).

*True by definition. Confidence: medium.* MSC 58A05 (Differentiable manifolds, foundations), 14A15. arXiv math.DG, math.AG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The cotangent space at x is Iₓ/Iₓ², the smooth functions vanishing at x modulo sums of products of two such functions. The differential df is the class of f − f(x), so it keeps the first-order part of f and drops all second-order terms.

**Problem.** At each point x, the differential satisfies the product rule d(fg) = f(x) dg + g(x) df.

**How the definition helps.** The product rule follows from fg − f(x)g(x) = f(x)(g − g(x)) + g(x)(f − f(x)) + (f − f(x))(g − g(x)) (our own). The last term lies in Iₓ², so it vanishes in the quotient (our own). The hard part is the isomorphism with the dual of the tangent space, which needs Hadamard's lemma (our own).

**Wikipedia:** [Cotangent space](https://en.wikipedia.org/wiki/Cotangent_space). It says: “the cotangent space can be defined as the quotient space T\*ₓM = Iₓ/Iₓ² by showing that the two spaces are isomorphic to each other.”

**Sources:** none listed.

### Half-space charts give the boundary its own smooth structure

**Remember:** A manifold with boundary uses half-space charts whose transitions extend smoothly to ℝⁿ, and its boundary consists of the points mapped to the flat face of last coordinate zero.

*True by definition.* MSC 58A05 (Differentiable manifolds, foundations), 57R40. arXiv math.DG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A smooth manifold with boundary has charts onto open subsets of the closed half-space, where the last coordinate is at least zero. Chart changes must extend smoothly to open sets of ℝⁿ. Its boundary is the set of points that charts send to the flat face, where the last coordinate is zero.

**Problem.** The nonempty boundary of a smooth n-dimensional manifold with boundary is a smooth manifold of dimension n − 1 without boundary.

**How the definition helps.** Restricting each half-space chart to the flat face gives a chart of the boundary into ℝⁿ⁻¹ (our own). The inverse function theorem stops a chart change from sending an interior point to the face, so chart changes map the face to the face (our own). The restricted changes are restrictions of smooth maps, so they are smooth (our own).

**nLab:** [manifold with boundary](https://ncatlab.org/nlab/show/manifold+with+boundary). It says: “A manifold with boundary is a topological space that is locally isomorphic either to an ℝⁿ or to a half-space”

**Sources:**

- [John Milnor, Topology from the Differentiable Viewpoint](https://people.dm.unipi.it/benedett/MILNOR-TDVPOINT.pdf)

### Hausdorff and paracompact manifolds have partitions of unity

**Remember:** A manifold here is locally homeomorphic to ℝⁿ, Hausdorff so distinct points have disjoint neighborhoods, and paracompact so every open cover has a locally finite open refinement.

*Rules out counterexamples. Confidence: medium.* MSC 58A05 (Differentiable manifolds, foundations), 54D20. arXiv math.DG, math.GT. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Here a manifold is a space locally homeomorphic to ℝⁿ with two extra conditions. It is Hausdorff, so distinct points have disjoint neighborhoods, and paracompact, so every open cover has a locally finite open refinement.

**Problem.** Every open cover of a smooth manifold admits a subordinate smooth partition of unity. Its nonnegative functions have locally finite supports, each inside a cover member, and sum to one.

**How the definition helps.** These two conditions give a locally finite refinement by coordinate balls whose shrunken versions still cover (our own summary). Put a smooth bump on each shrunken ball and divide by the sum, which is finite and positive everywhere. The line with two origins is not Hausdorff, and there the cover by its two copies of ℝ has no partition of unity (our own).

**nLab:** [topological manifold](https://ncatlab.org/nlab/show/topological+manifold), [partition of unity](https://ncatlab.org/nlab/show/partition+of+unity), [line with two origins](https://ncatlab.org/nlab/show/line+with+two+origins). It says: “Paracompact smooth manifolds admit locally finite smooth partitions of unity subordinate to any open cover”

**Sources:**

- [Ryszard Engelking, General Topology, Sigma Series in Pure Mathematics 6, Heldermann (1989), Chapter 5 (paracompact spaces)](https://www.heldermann.de/SSPM/SSPM06/sspm06.htm)

### Outward vectors give boundary orientations without choosing a metric

**Remember:** A boundary basis is positively oriented when placing an outward vector, one with negative last half-space coordinate, in front of it yields a positive basis of the manifold.

*True by definition.* MSC 58A05 (Differentiable manifolds, foundations), 57R19. arXiv math.DG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An orientation consistently picks out the positive ordered bases of each tangent space. An outward vector at a boundary point has negative last coordinate in a half-space chart. A boundary basis is positive when putting an outward vector in front of it gives a positive basis of the manifold.

**Problem.** An oriented smooth manifold of dimension at least two induces an orientation on its boundary. This orientation does not depend on a metric or on the choice of outward vector.

**How the definition helps.** Any two outward vectors differ by a positive scale and a boundary tangent vector, and neither changes the sign of the determinant (our own). So no metric or perpendicular unit vector is needed (our own). Half-space charts give smooth local outward vectors, so the signs fit together into an orientation (our own).

**nLab:** [orientation](https://ncatlab.org/nlab/show/orientation). It says: “two bases are considered equivalent if the transformation matrix from one to the other has positive determinant”

**Sources:**

- [John Milnor, Topology from the Differentiable Viewpoint](https://people.dm.unipi.it/benedett/MILNOR-TDVPOINT.pdf)

### Product charts make smoothness a componentwise test

**Remember:** The product of two smooth manifolds carries the product topology and product charts pairing charts from each factor side by side, so a map into it reads componentwise.

*True by definition.* MSC 58A05 (Differentiable manifolds, foundations), 57R35. arXiv math.DG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The product of two smooth manifolds has the product topology, and its charts are pairs of charts that list the coordinates of the two factors side by side. So a map into the product, read in a product chart, is its two component maps read in charts.

**Problem.** A map into a product of smooth manifolds is smooth exactly when both component maps are smooth.

**How the definition helps.** In a product chart, the coordinate expression of a map is the pair of coordinate expressions of its components (our own). A map into Euclidean space is smooth exactly when each block of components is smooth (our own). The same fact shows that product charts are smoothly compatible (our own).

**nLab:** [product manifold](https://ncatlab.org/nlab/show/product+manifold). It says: “its underlying topological space is the product topological space and its charts are the Cartesian product of the given charts”

**Sources:** none listed.

### Second countability lets smooth functions determine maps of manifolds (Milnor's exercise)

**Remember:** A smooth manifold is second countable if its topology has a countable base, and here manifolds are finite-dimensional, Hausdorff, and second countable.

*Rules out counterexamples.* MSC 58A05 (Differentiable manifolds, foundations), 54D70, 26E10. arXiv math.DG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A smooth manifold is second countable if its topology has a countable base. Here every manifold is finite-dimensional, Hausdorff and second countable.

**Problem.** For finite-dimensional Hausdorff second-countable smooth manifolds M and N, every unital ℝ-algebra map C∞(N) → C∞(M) is pullback along a unique smooth map M → N.

**How the definition helps.** With a countable base, every unital algebra map C∞(N) → ℝ is evaluation at a unique point of N, by Milnor's exercise (our own). So each point evaluation on M, composed with the given algebra map, is evaluation at one point of N, which defines the map M → N (our own). Coordinate functions localized by bump functions show that this map is smooth (our own). The countable base excludes a discrete manifold of measurable cardinality, where a countably complete nonprincipal ultrafilter gives a unital algebra map to ℝ that is no point evaluation.

**nLab:** [embedding of smooth manifolds into formal duals of R-algebras](https://ncatlab.org/nlab/show/embedding+of+smooth+manifolds+into+formal+duals+of+R-algebras), [topological manifold](https://ncatlab.org/nlab/show/topological+manifold). It says: “If one drops the second countability assumption on manifolds, allowing sets of connected components to have the cardinality of a measurable cardinal”

**Sources:**

- [John Milnor, James Stasheff, Characteristic Classes, Problem 1-C, Annals of Mathematics Studies 76, Princeton University Press (1974)](https://doi.org/10.1515/9781400881826)
- [Eduardo Dubuc, Sur les modèles de la géométrie différentielle synthétique, Cahiers de Topologie et Géométrie Différentielle Catégoriques 20 (1979) 231–279, Prop. 0.7](http://www.numdam.org/item?id=CTGDC_1979__20_3_231_0)

### Tangent vectors as derivations give the chain rule without charts

**Remember:** A tangent vector at x is a derivation at x: an ℝ-linear map D: C∞(M) → ℝ obeying D(fg) = g(x)D(f) + f(x)D(g).

*True by definition. Confidence: medium.* MSC 58A05 (Differentiable manifolds, foundations), 57R35. arXiv math.DG. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A tangent vector at x is a derivation at x: an ℝ-linear map D: C∞(M) → ℝ that obeys the product rule D(fg) = g(x)D(f) + f(x)D(g).

**Problem.** Define the differential of a smooth map φ by dφₓ(D)(f) = D(f ∘ φ). Then the chain rule d(ψ ∘ φ)ₓ = dψ\_φ(x) ∘ dφₓ holds.

**How the definition helps.** Both sides, applied to D and tested on f, equal D(f ∘ ψ ∘ φ), by associativity of composition (our own).

**Wikipedia:** [Tangent space](https://en.wikipedia.org/wiki/Tangent_space). It says: “While the definition via the velocity of curves is intuitively the simplest, it is also the most cumbersome to work with.”

**Sources:** none listed.

### Velocity coordinates make the tangent map smooth

**Remember:** The tangent bundle TM pairs all tangent vectors with their base points, and each chart on M gives a bundle chart recording base coordinates alongside velocity coordinates.

*True by definition.* MSC 58A05 (Differentiable manifolds, foundations), 57R35. arXiv math.DG. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The tangent bundle TM is the set of all tangent vectors, each paired with its base point. A chart on M gives a bundle chart on TM that records the base point's coordinates and the vector's velocity in those coordinates.

**Problem.** The derivative of a smooth map defines a smooth map between the tangent bundles.

**How the definition helps.** In bundle charts, the derivative sends (x, v) to (f(x), Df(x)v), where f is read in coordinates and Df is its matrix of first derivatives (our own). Both entries depend smoothly on (x, v) (our own). The chain rule shows that bundle charts are compatible, so this local smoothness is enough (our own).

**nLab:** [tangent bundle](https://ncatlab.org/nlab/show/tangent+bundle). It says: “and then gluing these local constructions together via transition functions”

**Sources:** none listed.

### With tangent vectors as classes of curves, the chain rule is associativity

**Remember:** With tangent vectors at x defined as classes \[γ\] of smooth curves through x sharing a chart velocity at zero, the differential of f pushes curves forward via df\[γ\] = \[f ∘ γ\].

*True by definition.* MSC 58A05 (Differentiable manifolds, foundations). arXiv math.DG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A tangent vector at x is a class \[γ\] of smooth curves with γ(0) = x. Two curves are in the same class when their velocities at zero agree in a chart. The differential of a smooth map f pushes a curve forward: df\[γ\] = \[f ∘ γ\].

**Problem.** For smooth maps f: X → Y and g: Y → Z, d(g ∘ f) = dg ∘ df. So differentiation is a functor on smooth manifolds.

**How the definition helps.** Both d(g ∘ f) and dg ∘ df send \[γ\] to \[g ∘ f ∘ γ\], so the chain rule is associativity of composition. The identity map fixes every class. The ordinary chain rule in coordinates shows that df does not depend on the chart or the representative curve (our own).

**nLab:** [chain rule](https://ncatlab.org/nlab/show/chain+rule). It says: “If one thinks of a tangent vector v ∈ T<sub>x</sub> X to be an equivalence class of a smooth path γ<sub>v</sub> : \[−ε,ε\] → X, for some ε &gt; 0, with γ(0) = x, then the chain rule is the associativity”

**Sources:** none listed.

### A radial integral gives the Poincaré lemma on star-shaped sets

**Remember:** On a star-shaped open set containing segments from a, the radial homotopy operator K pulls ω back along a + t(x − a), inserts the time direction first, and integrates t over \[0, 1\].

*True by definition.* MSC 58A10 (Differential forms in global analysis). arXiv math.DG. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** An open set in ℝⁿ is star-shaped about a if it contains the segment from a to each of its points. The radial homotopy operator K acts on a form ω on such a set. It pulls ω back along H(t,x) = a + t(x − a), inserts the time direction first, and integrates over t from 0 to 1.

**Problem.** Let ω be a smooth form of positive degree on an open set that is star-shaped about a. If ω is closed, meaning dω = 0, then d(Kω) = ω for the radial homotopy operator K.

**How the definition helps.** The homotopy formula gives dK + Kd = (pullback at time 1) − (pullback at time 0), by the fundamental theorem of calculus (our own). At time 1 the map is the identity, and at time 0 it is constant, which kills every form of positive degree (our own). So for closed ω, d(Kω) = ω, and Kω is an explicit primitive (our own).

**nLab:** [Poincaré lemma](https://ncatlab.org/nlab/show/Poincar%C3%A9+lemma). It says: “an explicit formula for a form λ with dλ = ω is given by”

**Sources:** none listed.

### Closed forms give the same line integral along deformed paths

**Remember:** A 1-form α is closed when dα = 0, and a fixed-endpoint deformation is a smooth square moving one path to the other with ends fixed.

*Rules out counterexamples.* MSC 58A10 (Differential forms in global analysis). arXiv math.DG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A 1-form α is closed when its exterior derivative dα vanishes. A deformation with fixed endpoints is a smooth map from a square that moves one path to the other without moving the start or finish.

**Problem.** The integrals of a smooth closed 1-form along two paths agree if a smooth deformation connects the paths and keeps both endpoints fixed.

**How the definition helps.** By Stokes’s theorem, the change in the integral equals the integral of dα over the square swept by the deformation, since the endpoint edges stay fixed (our own). Closedness makes that integral zero (our own). Without it the claim fails: for α = x dy, the two unit semicircles from (1,0) to (−1,0) give integrals differing by π (our own).

**nLab:** [closed differential form](https://ncatlab.org/nlab/show/closed+differential+form). It says: “is called closed if the de Rham differential d ∶ Ωᵖ(X) → Ωᵖ⁺¹(X) sends it to zero”

**Sources:** none listed.

### Defining cube boundaries as signed face sums makes ∂∂ = 0 automatic

**Remember:** A smooth k-cube maps \[0,1\]ᵏ into the manifold, and the boundary of an integer chain of cubes gives each xᵢ = a face sign (−1)ⁱ⁺ᵃ for a ∈ {0,1}.

*True by definition. Confidence: medium.* MSC 58A10 (Differential forms in global analysis), 55N10. arXiv math.DG. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A smooth k-cube is a smooth map from \[0,1\]ᵏ into the manifold. Its boundary is the signed sum of its 2k faces, where the face xᵢ = a gets sign (−1)ⁱ⁺ᵃ for a ∈ {0,1}. Extend this linearly to chains, finite integer sums of cubes.

**Problem.** For every chain c of smooth cubes, the boundary of the boundary of c is zero.

**How the definition helps.** In our own calculation, fixing two different coordinates in either order gives the same face. Removing the earlier coordinate lowers the later index by one. The two coefficients therefore have opposite signs and cancel.

**Paper or page:** [Theorem 5.5. (The boundary of the boundary is empty)](https://venhance.github.io/napkin/Napkin.pdf). It says: “∂² = 0, in the sense that for any k-chain c we have ∂²(c) = 0.”

**Sources:**

- [Evan Chen, An Infinitely Large Napkin, Theorem 5.5 on Stokes’ theorem](https://venhance.github.io/napkin/Napkin.pdf)

### Differential forms turn the classical integral theorems into one theorem

**Remember:** A smooth differential k-form assigns an alternating k-linear function to each tangent space with smooth chart coefficients.

*Makes the theorem clean to state or prove.* MSC 58A10 (Differential forms in global analysis), 26B20. arXiv math.DG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A smooth differential k-form assigns to each tangent space an alternating k-linear function, with smooth coefficients in every chart. So it is something that can be integrated over oriented k-dimensional pieces, and functions, line elements, flux elements and volume elements are all forms.

**Problem.** Let ω be a smooth compactly supported (n−1)-form on an oriented n-manifold Ω with boundary ∂Ω. Then the integral of ω over ∂Ω equals the integral of its exterior derivative dω over Ω.

**How the definition helps.** Because all the classical integrands are forms, one statement covers them all. The generalized Stokes theorem pairs a boundary integral with an integral of the exterior derivative, and forms of the right degrees recover each classical formula (our own). The fundamental theorem of calculus, Green's theorem, the Kelvin–Stokes theorem and the divergence theorem are its cases in dimensions 1, 2 and 3.

**Wikipedia:** [Generalized Stokes theorem](https://en.wikipedia.org/wiki/Generalized_Stokes_theorem). It says: “is a statement about the integration of differential forms on manifolds, which both simplifies and generalizes several theorems from vector calculus.”

**Sources:** none listed.

### Nonzero top forms give a global test for orientability

**Remember:** A volume form on an n-manifold is a nowhere-zero smooth n-form that declares an ordered tangent basis positive when it evaluates positively.

*True by definition.* MSC 58A10 (Differential forms in global analysis). arXiv math.DG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A volume form on an n-dimensional manifold is a smooth n-form that is nonzero at every point. Declare an ordered tangent basis positive when the form evaluates to a positive number on it.

**Problem.** A positive-dimensional smooth manifold is orientable exactly when it has a volume form. On a connected orientable manifold, the volume form and its negative give the two orientations.

**How the definition helps.** The volume form gives every ordered tangent basis a sign at once, so no chart-by-chart sign choices are needed (our own). Conversely, an orientation gives local positive volume forms, which smooth weights summing to one glue into a global one (our own). On a connected manifold, the ratio of two volume forms is continuous and never zero, so it has one sign (our own).

**nLab:** [volume form](https://ncatlab.org/nlab/show/volume+form). It says: “A volume form defines an orientation on X, the one relative to which it is positive definite.”

**Sources:** none listed.

### One exterior derivative explains two zero identities

**Remember:** The exterior derivative d sends k-forms to (k + 1)-forms, acting on ℝ³ functions, dot-product forms, and flux forms as gradient, curl, and divergence.

*True by definition.* MSC 58A10 (Differential forms in global analysis). arXiv math.DG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The exterior derivative d sends forms of degree k to forms of degree k + 1. In ℝ³ the forms of degrees 0 to 3 are functions, dot-product forms v ↦ F · v, flux forms (u,v) ↦ det(F,u,v), and multiples of the volume form. On them d acts as gradient, then curl, then divergence.

**Problem.** In ℝ³, the curl of a smooth gradient is zero. The divergence of the curl of a smooth vector field is also zero.

**How the definition helps.** Both identities say that applying d twice gives zero (our own). That holds because equal mixed partial derivatives cancel in pairs (our own).

**Paper or page:** [Curl of Gradient is Zero](https://proofwiki.org/wiki/Curl_of_Gradient_is_Zero), [Divergence of Curl is Zero](https://proofwiki.org/wiki/Divergence_of_Curl_is_Zero). It says: “curl grad U = 𝟎”

**Sources:**

- [Michael Spivak, Calculus on Manifolds (1965), Chapter 5, The Classical Theorems](https://web.math.ucsb.edu/~bigelow/books/spivak.pdf)

### Signed volume shows why curl reverses sign under reflection

**Remember:** In oriented Euclidean ℝ³, the curl of F is defined from α(u) = F · u by dα(u,v) = det(curl F,u,v).

*True by definition.* MSC 58A10 (Differential forms in global analysis). arXiv math.DG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In oriented Euclidean three-space, let α(u) = F · u and define curl F by dα(u,v) = det(curl F,u,v). So curl is read off through the determinant, a signed volume that changes sign with the orientation.

**Problem.** Reversing the orientation negates the curl of a smooth field F. For a linear reflection R in a fixed orientation, the reflected field G satisfies G(Rx) = RF(x) and curl G(Rx) = −R(curl F(x)).

**How the definition helps.** Reversing the orientation negates the determinant but not the dot product, so the curl changes sign (our own). A reflection keeps dot products and reverses signed volume, which gives the minus sign in curl G(Rx) = −R(curl F(x)). The proof also uses that d commutes with pullback (our own).

**Wikipedia:** [Curl (mathematics)](https://en.wikipedia.org/wiki/Curl_%28mathematics%29). It says: “Although expressed in terms of coordinates, the result is invariant under proper rotations of the coordinate axes but the result inverts under reflection.”

**Sources:** none listed.

### Star-shaped domains give divergence-free fields vector potentials

**Remember:** A vector potential for F is a field A with curl A = F, and a star-shaped set contains every segment from one fixed point to its other points.

*Rules out counterexamples.* MSC 58A10 (Differential forms in global analysis). arXiv math.DG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A vector potential for a field F is a field A with curl A = F. A star-shaped set contains every segment from one fixed point to its other points.

**Problem.** Every smooth field with zero divergence on a star-shaped open set in ℝ³ has a smooth vector potential.

**How the definition helps.** Zero divergence says dβ = 0 for the flux form β(u,v) = det(F,u,v) (our own). On a star-shaped set, the Poincaré lemma gives a one-form α(u) = A · u with dα = β, which says curl A = F (our own). The condition is needed: on ℝ³ minus the origin, x/\|x\|³ has zero divergence but outward flux 4π through the unit sphere (our own). Every curl has zero flux through that sphere by Stokes’s theorem (our own).

**nLab:** [Poincaré lemma](https://ncatlab.org/nlab/show/Poincar%C3%A9+lemma). It says: “for ω any closed form on X in positive degree”

**Sources:** none listed.

### The product rule makes exterior differentiation commute with pullback

**Remember:** The exterior derivative is the ℝ-linear degree-1 operator extending function differentials with d² = 0 and d(α ∧ β) = dα ∧ β + (−1)ᵖα ∧ dβ for p-forms α.

*True by definition.* MSC 58A10 (Differential forms in global analysis). arXiv math.DG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The exterior derivative is the ℝ-linear operator of degree one on smooth forms that extends the differential of functions and satisfies d² = 0. It obeys d(α ∧ β) = dα ∧ β + (−1)ᵖα ∧ dβ for a p-form α. These rules fix d from its values on functions (our own).

**Problem.** For every smooth map and smooth form, taking the exterior derivative before or after pullback gives the same form.

**How the definition helps.** By these rules, it suffices to compare both sides on functions and on coordinate differentials (our own). On functions, pullback is composition, so the chain rule gives agreement (our own). A coordinate differential dx pulls back to the differential d(x ∘ φ), and both sides then give zero by d² = 0 (our own).

**nLab:** [pullback of a differential form](https://ncatlab.org/nlab/show/pullback+of+a+differential+form). It says: “Pullback of differential forms commutes with the de Rham differential”

**Sources:**

- [Michael Spivak, Calculus on Manifolds (1965), Theorem 4-10](https://web.math.ucsb.edu/~bigelow/books/spivak.pdf)

### Wedge products give the divergence rule for cross products

**Remember:** The wedge product of 1-forms α, β is (α ∧ β)(u,v) = α(u)β(v) − α(v)β(u), which for A · u and B · u in ℝ³ is the flux form det(A × B,u,v).

*True by definition.* MSC 58A10 (Differential forms in global analysis). arXiv math.DG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The wedge product of two one-forms α and β is the two-form (α ∧ β)(u,v) = α(u)β(v) − α(v)β(u). For α(u) = A · u and β(u) = B · u in ℝ³, it is the flux form of A × B, that is, (u,v) ↦ det(A × B,u,v).

**Problem.** For smooth fields A and B in ℝ³, div(A × B) = B · curl A − A · curl B.

**How the definition helps.** The signed product rule d(α ∧ β) = dα ∧ β − α ∧ dβ is the identity, read in vector language (our own). The left side is div(A × B) times volume, and dα, dβ are the flux forms of curl A and curl B (our own). A flux form wedged with a dot-product form is their dot product times volume, which gives B · curl A − A · curl B (our own).

**Paper or page:** [Divergence of Vector Cross Product](https://proofwiki.org/wiki/Divergence_of_Vector_Cross_Product). It says: “div(A × B) = B · curl A − A · curl B”

**Sources:** none listed.

### A closed form that is not exact shows that the first de Rham cohomology of the punctured plane is not zero

**Remember:** A form is closed when dω = 0 and exact when ω = dη; de Rham cohomology is the closed forms modulo the exact forms.

*True by definition.* MSC 58A12 (de Rham theory in global analysis), 58A10. arXiv math.DG, math.AT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let M be a smooth manifold. The exterior derivative d sends k-forms to (k + 1)-forms, and d ∘ d = 0. A k-form ω is closed if dω = 0. It is exact if ω = dη for some (k − 1)-form η. Every exact form is closed. The k-th de Rham cohomology Hᵏ(M) is the real vector space of closed k-forms modulo the exact k-forms.

**Problem.** On the plane without the origin, the 1-form ω = (x dy − y dx)/(x² + y²) is closed and not exact. So the first de Rham cohomology of the punctured plane is not zero. In fact it has dimension 1, and the class of ω spans it.

**How the definition helps.** The definition turns a fact of calculus into a nonzero class, and one integral proves it. A direct computation gives dω = 0. On the unit circle x = cos t, y = sin t, the form ω is dt, so its integral around the circle is 2π. The integral of an exact form df around a closed curve is 0, by the fundamental theorem of calculus. So ω is not exact (our own account). On the right half-plane, ω is the differential of the polar angle arctan(y/x). But no angle function is continuous on the whole punctured plane. The dimension 1 takes more work: a closed 1-form whose integral around the circle is 0 is exact.

**Wikipedia:** [Closed and exact differential forms](https://en.wikipedia.org/wiki/Closed_and_exact_differential_forms). It says: “A simple example of a form that is closed but not exact is the 1-form dθ given by the derivative of argument on the punctured plane ℝ²∖{0}. … The form dθ generates the de Rham cohomology group H¹<sub>dR</sub>(ℝ²∖{0}) ≅ ℝ, meaning that any closed form ω is the sum of an exact form df and a multiple of dθ”

**Sources:**

- [R. Bott and L. W. Tu, Differential Forms in Algebraic Topology, Graduate Texts in Mathematics, Springer, 1982](https://doi.org/10.1007/978-1-4757-3951-0)

### A continuous unit normal makes signed surface flux well defined

**Remember:** Orient a smooth ℝ³ surface by a continuous length-one normal n perpendicular to the tangent plane; the signed flux of F is the surface integral of F · n.

*Rules out counterexamples.* MSC 58C35 (Integration on manifolds; measures on manifolds). arXiv math.DG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Orient a smooth surface in ℝ³ by choosing a unit normal n, a length-one vector perpendicular to the tangent plane, that varies continuously over the whole surface. The signed flux of a field F is the surface integral of F · n.

**Problem.** The signed flux of a continuous field on a compact oriented surface is unchanged by reparametrizations that use the chosen normal.

**How the definition helps.** Because n is chosen once on the surface, F · n has the same value in any two overlapping charts (our own). The change-of-variables formula for surface area then gives the same integral in each chart (our own). On a Möbius strip, a normal carried around the central loop returns reversed, so no continuous choice exists (our own).

**Wikipedia:** [Orientability](https://en.wikipedia.org/wiki/Orientability). It says: “For surfaces embedded in Euclidean space, an orientation is specified by the choice of a continuously varying surface normal n at every point.”

**Sources:** none listed.

### Compactly supported primitives rule out boundary terms at infinity

**Remember:** A compactly supported primitive of ω is a smooth form α satisfying dα = ω that vanishes outside a compact set.

*Rules out counterexamples.* MSC 58C35 (Integration on manifolds; measures on manifolds). arXiv math.DG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A smooth form α is a compactly supported primitive of ω if dα = ω and α vanishes outside a compact set.

**Problem.** On an oriented smooth manifold without boundary, a form of degree equal to the dimension integrates to zero if it has a compactly supported primitive.

**How the definition helps.** Stokes’s theorem applies because α has compact support (our own). It turns the integral of ω = dα into an integral of α over the empty boundary, which is zero (our own). Compact support of ω alone is not enough: on ℝ, a smooth step from 0 (left of 0) to 1 (right of 1) has derivative with integral one (our own).

**Paper or page:** [General Stokes' Theorem](https://proofwiki.org/wiki/General_Stokes'_Theorem). It says: “Let ω be a smooth (n − 1)-form with compact support on a smooth n-dimensional oriented manifold X.”

**Sources:** none listed.

### Null sets on smooth manifolds are defined chart by chart

**Remember:** In a smooth n-manifold, a set is null if every chart maps its intersection with the chart domain to a Lebesgue-null set in ℝⁿ, and full if its complement is null.

*Rules out counterexamples. Confidence: medium.* MSC 58C35 (Integration on manifolds; measures on manifolds), 28A05. arXiv math.DG, math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In a smooth n-manifold, a set A is null if every chart sends its part in the chart domain to a Lebesgue-null set in ℝⁿ. A is full if its complement is null.

**Problem.** On a smooth manifold, a set that is null in the charts of one atlas covering it is null in every chart. So null and full sets, and 'almost everywhere', make sense without a chosen measure.

**How the definition helps.** Smooth coordinate changes are locally Lipschitz, so they send null sets to null sets. Each chart domain is second countable, so countably many atlas overlaps cover it, and a countable union of null sets is null (our own). Smoothness matters: a homeomorphism can send a null set to a set of positive measure.

**nLab:** [null subset](https://ncatlab.org/nlab/show/null+subset). It says: “If A is covered by an atlas (φᵢ: Uᵢ → X)ᵢ, then A is null or full as soon as φᵢ\*(A) is null/full in Uᵢ for every index i. … This fact depends on the smoothness and fails for topological manifolds.”

**Sources:**

- [John M. Lee, Introduction to Smooth Manifolds, 2nd ed., Graduate Texts in Mathematics 218, Springer (2013), Chapter 6](https://doi.org/10.1007/978-1-4419-9982-5)

### Pseudoforms can be integrated on any manifold, with no orientation

**Remember:** A top-degree pseudoform assigns a coefficient ρₓ to each chart x that transforms on overlaps by ρᵧ(y) = ρₓ(x(y)) \|det(∂x/∂y)\|.

*Rules out counterexamples.* MSC 58C35 (Integration on manifolds; measures on manifolds), 58A10. arXiv math.DG. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A top-degree pseudoform gives a coefficient ρₓ in each coordinate chart x. On overlaps with coordinates y it changes by the absolute Jacobian, ρᵧ(y) = ρₓ(x(y)) \|det(∂x/∂y)\|, which is exactly the factor in the change-of-variables formula.

**Problem.** On any smooth n-manifold, chart integration of an absolutely integrable continuous n-pseudoform is independent of the charts and partition of unity. The integral is linear.

**How the definition helps.** The absolute Jacobian is exactly the change-of-variables factor, even for a chart that reverses orientation, so the chart integrals agree (our own). A common refinement compares two partitions of unity, and linearity follows from linearity of ordinary integrals (our own).

**nLab:** [pseudoform](https://ncatlab.org/nlab/show/pseudoform), [integration of differential forms](https://ncatlab.org/nlab/show/integration+of+differential+forms), [volume form](https://ncatlab.org/nlab/show/volume+form). It says: “For a top-dimension pseudoform, this has the effect that at any given point, the form has a consistent sign regardless of the orientation of the coordinates.”

**Sources:**

- [Raoul Bott, Loring W. Tu, Differential Forms in Algebraic Topology, Graduate Texts in Mathematics 82, Springer (1982)](https://doi.org/10.1007/978-1-4757-3951-0)

### Pullback integrals ignore changes of parameter that preserve orientation

**Remember:** Integrating a k-form α over a parametrization c means taking the ordinary integral of α on the ordered partial derivatives of c.

*True by definition.* MSC 58C35 (Integration on manifolds; measures on manifolds). arXiv math.DG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The integral of a k-form α over a parametrization c is the ordinary integral of α evaluated on the ordered partial derivatives of c.

**Problem.** For a convergent form integral, a smooth change of parameters with smooth inverse preserves the integral if it preserves orientation. It negates the integral if it reverses orientation.

**How the definition helps.** Since α is alternating, a change of parameters multiplies the integrand by the signed Jacobian determinant (our own). Ordinary change of variables uses the absolute value of the Jacobian, so it cancels the magnitude and leaves only the sign (our own). A positive sign preserves the integral, and a negative sign negates it (our own).

**Paper or page:** [Diffgeo: Stokes](https://venhance.github.io/napkin/Napkin.pdf). It says: “Let c be a k-cell, α a k-form, and φ a reparametrization.”

**Sources:**

- [Michael Spivak, Calculus on Manifolds (1965), Theorems 4-9 and 5-4](https://web.math.ucsb.edu/~bigelow/books/spivak.pdf)

### Signed cube faces reduce Stokes to one variable at a time

**Remember:** A k-cube's boundary sums its faces in the remaining ordered coordinates, signing direction i's upper face (−1)ⁱ⁻¹ and lower opposite, while d(f dx<sub>I</sub>) = df ∧ dx<sub>I</sub>.

*True by definition.* MSC 58C35 (Integration on manifolds; measures on manifolds), 58A10. arXiv math.DG. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The boundary of a k-cube is the signed sum of its faces, each parametrized by the other coordinates in order. In direction i, the upper face gets sign (−1)ⁱ⁻¹ and the lower face the opposite sign. The exterior derivative is written d(f dx<sub>I</sub>) = df ∧ dx<sub>I</sub>, with the differential in front.

**Problem.** Let c be a smooth parametrized cube of dimension k, and let α be a smooth form of degree k − 1. The integral of dα over c equals the integral of α over its signed boundary.

**How the definition helps.** In α, only the term missing dxᵢ survives on the two faces in direction i, since the others contain the fixed coordinate’s differential (our own). Fubini’s theorem and the fundamental theorem of calculus in xᵢ give the upper value minus the lower value, with sign (−1)ⁱ⁻¹ on both sides (our own). Pullback commutes with d, so the calculation carries over to a parametrized cube (our own).

**Paper or page:** [Diffgeo: Stokes](https://venhance.github.io/napkin/Napkin.pdf). It says: “∫₍c₎ dα = ∫₍∂c₎ α.”

**Sources:**

- [Michael Spivak, Calculus on Manifolds (1965), Theorem 4-13](https://web.math.ucsb.edu/~bigelow/books/spivak.pdf)

### Manifolds with corners make products of manifolds with boundary smooth again

**Remember:** A smooth n-manifold with corners is a second-countable Hausdorff space with charts onto relatively open sets of \[0,∞)ᵏ × ℝⁿ⁻ᵏ whose transitions extend smoothly in ℝⁿ.

*True by definition. Confidence: medium.* MSC 58A05 (Differentiable manifolds, foundations), 57R55. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A smooth n-manifold with corners is a second-countable Hausdorff space with charts onto relatively open subsets of the models \[0,∞)ᵏ × ℝⁿ⁻ᵏ, for 0 ≤ k ≤ n. Chart changes extend smoothly near each point to open sets of ℝⁿ. A product of two such models is again such a model, after reordering coordinates.

**Problem.** The product of two smooth manifolds with corners is a manifold with corners. Examples are the square \[0,1\] × \[0,1\] and W × \[0,1\] for a cobordism W, a manifold whose boundary is two closed manifolds.

**How the definition helps.** Product charts land in products of corner models, which are corner models (our own). Products of smooth extensions extend the product chart changes smoothly (our own). This covers the four corner charts of the square, which are modelled on \[0,∞)².

**Wikipedia:** [Manifold](https://en.wikipedia.org/wiki/Manifold). It says: “If in addition we are considering differentiable manifolds, then a square with interior is not a manifold with boundary. The four vertices are neither locally diffeomorphic to Euclidean space nor to Euclidean half-space.”

**Sources:**

- [Dominic Joyce, On manifolds with corners, arXiv:0910.3518 (2009)](https://arxiv.org/abs/0910.3518)

### Connected fibers let forms descend

**Remember:** A surjective submersion hits every point and is locally a coordinate projection; an upstairs form is basic if it kills fiber vectors and is invariant under fiber flows.

*Rules out counterexamples.* MSC 58A10 (Differential forms in global analysis). arXiv math.DG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A surjective submersion is a smooth map that looks locally like a coordinate projection and hits every point. A form upstairs is basic when it vanishes whenever one argument is tangent to a fiber and is unchanged by flows within fibers.

**Problem.** For a surjective submersion with connected fibers, every basic form is the pullback of a unique form downstairs.

**How the definition helps.** Vanishing on fiber directions leaves only base differentials, and invariance makes their coefficients locally constant along each fiber (our own). Connected fibers make them constant on each fiber, and local sections then give a unique smooth form downstairs (our own). On two disjoint copies of the base, a function equal to different constants on the copies is basic but does not descend (our own).

**nLab:** [basic differential form](https://ncatlab.org/nlab/show/basic+differential+form). It says: “If the fibers of p are connected (otherwise the characterization given below is valid only locally in E)”

**Sources:** none listed.

### Defining Lie derivatives by flows makes the wedge product rule immediate

**Remember:** The Lie derivative ℒₓω of a form ω along a vector field X is the derivative at t = 0 of its pullback φₜ⁎ω along the flow φₜ of X.

*True by definition. Confidence: medium.* MSC 58A10 (Differential forms in global analysis), 57R25. arXiv math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Lie derivative ℒₓω is the rate of change of ω as it is pulled back along the flow φₜ of the vector field X. Precisely, it is the derivative of φₜ\*ω at t = 0.

**Problem.** For a fixed smooth vector field X, ℒₓ(α ∧ β) = ℒₓα ∧ β + α ∧ ℒₓβ for all smooth forms α and β.

**How the definition helps.** Pullback respects wedge products, so φₜ\*(α ∧ β) = φₜ\*α ∧ φₜ\*β. Differentiating at t = 0 gives the rule by bilinearity of the wedge product (our own).

**nLab:** [Lie derivative](https://ncatlab.org/nlab/show/Lie+derivative). It says: “is the linearization of the pullback of ω along the flow”

**Sources:**

- [T. J. Willmore, The definition of Lie derivative, Proceedings of the Edinburgh Mathematical Society 12 (1960), 27–29](https://doi.org/10.1017/S0013091500025013)

### Divergence as volume change makes volume preservation immediate

**Remember:** The divergence div X of a smooth vector field X for a nowhere-zero top form μ satisfies ℒₓμ = (div X)μ, measuring the flow's rate of volume change.

*True by definition.* MSC 58A10 (Differential forms in global analysis), 37C10. arXiv math.DS, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The divergence of a smooth vector field X relative to a nowhere-zero top form μ is the function div X with ℒₓμ = (div X)μ. Here ℒₓμ is the rate at which μ changes when pulled back along the flow, so divergence is the rate of change of volume.

**Problem.** A smooth vector field has zero divergence relative to μ exactly when its flow preserves μ wherever it is defined.

**How the definition helps.** Zero divergence means that the volume form has zero rate of change at time zero (our own). By the flow law, the rate at time t is the time-zero rate pulled back by the time-t map, so it is zero at every time. Conversely, a flow that preserves μ has zero derivative at time zero.

**Wikipedia:** [Divergence](https://en.wikipedia.org/wiki/Divergence). It says: “This means that the divergence measures the rate of expansion of a unit of volume (a volume element) as it flows with the vector field.”

**Sources:** none listed.

### Lie and exterior derivatives commute

**Remember:** The Lie derivative of a form along a smooth vector field is the t = 0 derivative of its pullback along the field's local flow.

*True by definition.* MSC 58A10 (Differential forms in global analysis). arXiv math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Lie derivative of a form along a smooth vector field is the derivative at time zero of the form's pullback along the field's local flow.

**Problem.** Taking a Lie derivative and taking an exterior derivative commute on smooth forms.

**How the definition helps.** In our own proof, exterior differentiation commutes with pullback by each local flow map. It also commutes with time differentiation of smooth coefficients. Differentiating the pullback identity at zero gives the claim.

**nLab:** [Lie derivative](https://ncatlab.org/nlab/show/Lie+derivative). It says: “the linearization of the pullback of ω along the flow exp(X −)”

**Sources:** none listed.

### A partition of unity makes the Mayer–Vietoris sequence of differential forms exact

**Remember:** For open U ∪ V = M, the Mayer–Vietoris sequence 0 → Ωᵏ(M) → Ωᵏ(U) ⊕ Ωᵏ(V) → Ωᵏ(U ∩ V) → 0 restricts forms then takes β − α, with each image equal to the next kernel.

*True by definition.* MSC 58A12 (de Rham theory in global analysis), 58A10. arXiv math.DG, math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let M be a smooth manifold and U, V open subsets with M = U ∪ V. Write Ωᵏ(W) for the smooth k-forms on W. The Mayer–Vietoris sequence of forms is 0 → Ωᵏ(M) → Ωᵏ(U) ⊕ Ωᵏ(V) → Ωᵏ(U ∩ V) → 0. The first map restricts a form to U and to V. The second map sends (α, β) to β − α on U ∩ V. A sequence is exact if the image of each map is the kernel of the next map. The de Rham cohomology Hᵏ is the closed k-forms (dω = 0) modulo the exact ones (ω = dη).

**Problem.** The sequence of forms is exact for all such U and V. So there is a long exact sequence … → Hᵏ(M) → Hᵏ(U) ⊕ Hᵏ(V) → Hᵏ(U ∩ V) → Hᵏ⁺¹(M) → …. For n ≥ 1 it gives Hᵏ(Sⁿ) ≅ ℝ for k = 0 and k = n, and Hᵏ(Sⁿ) = 0 for all other k.

**How the definition helps.** Only the last map needs an idea, and a partition of unity gives it. Take smooth functions ρ<sub>U</sub> and ρ<sub>V</sub> with ρ<sub>U</sub> + ρ<sub>V</sub> = 1, where ρ<sub>U</sub> is zero outside a closed subset of M that lies in U, and ρ<sub>V</sub> likewise for V. Let ω be a form on U ∩ V. Then ρ<sub>V</sub> ω extends by zero to a form on U, and ρ<sub>U</sub> ω extends by zero to a form on V. The pair (−ρ<sub>V</sub> ω, ρ<sub>U</sub> ω) maps to ω. The rest holds because two forms that agree on U ∩ V glue to a form on M. Homological algebra then gives the long exact sequence. The work is the existence of partitions of unity, which uses that M is Hausdorff and second countable. For Sⁿ, remove each pole in turn. Each piece is diffeomorphic to ℝⁿ, which has the cohomology of a point by the Poincaré lemma. The two pieces meet in a set with the cohomology of Sⁿ⁻¹, so induction on n applies (our own account).

**Wikipedia:** [Mayer–Vietoris sequence](https://en.wikipedia.org/wiki/Mayer%E2%80%93Vietoris_sequence). It says: “Then ρ<sub>V</sub> ω extends by zero to a p-form on U, and ρ<sub>U</sub> ω extends by zero to a p-form on V. … The same computation applied to the short exact sequences of vector spaces of differential forms 0 → Ωⁿ(X) → Ωⁿ(U) ⊕ Ωⁿ(V) → Ωⁿ(U∩V) → 0 yields the Mayer–Vietoris sequence for de Rham cohomology.”

**Sources:**

- [R. Bott and L. W. Tu, Differential Forms in Algebraic Topology, Graduate Texts in Mathematics, Springer, 1982](https://doi.org/10.1007/978-1-4757-3951-0)

### Closed twists square to zero

**Remember:** For a closed real 3-form H with dH = 0, the twisted exterior derivative on parity-graded smooth real forms is Dα = dα + H ∧ α.

*Rules out counterexamples.* MSC 58A12 (de Rham theory in global analysis). arXiv math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a real three-form H with dH = 0, the twisted exterior derivative on smooth real forms, graded by parity, is Dα = dα + H ∧ α.

**Problem.** The twisted exterior derivative has square zero and hence defines cohomology.

**How the definition helps.** Expanding gives D²α = dH ∧ α + H ∧ H ∧ α, since the two mixed terms cancel by the product rule with H odd. H ∧ H = 0 because H has odd degree, and dH = 0 by closedness. Without closedness the claim fails: for H = x₁ dx₂ ∧ dx₃ ∧ dx₄ on ℝ⁴, D²1 = dx₁ ∧ dx₂ ∧ dx₃ ∧ dx₄ (our own).

**nLab:** [twisted de Rham cohomology](https://ncatlab.org/nlab/show/twisted+de+Rham+cohomology). It says: “Notice that this is nilpotent, due to the odd degree of H, such that H ∧ H = 0, and the closure of H, d H = 0.”

**Sources:** none listed.

### Invariance makes Cartan differentials square to zero

**Remember:** On polynomials in a degree-2 variable u with circle-invariant form coefficients, the Cartan differential is D = d − uι, where ι inserts the rotation vector field.

*Rules out counterexamples.* MSC 58A12 (de Rham theory in global analysis). arXiv math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a circle acting smoothly on a manifold, take polynomials in a degree-two variable u whose coefficients are differential forms fixed by the action. The Cartan differential on them is D = d − uι, where ι inserts the vector field generated by the rotation.

**Problem.** The Cartan differential has square zero on invariant forms, so its cohomology is defined.

**How the definition helps.** Cartan’s formula gives D² = −u(dι + ιd) = −uℒ, where ℒ is the Lie derivative along the rotation (our own). Invariant coefficients have ℒ = 0, so D² = 0. On the rotating circle, the function sin θ is not invariant and has D² sin θ = −u cos θ (our own).

**nLab:** [equivariant de Rham cohomology](https://ncatlab.org/nlab/show/equivariant+de+Rham+cohomology). It says: “Equip this graded vector space Ω•(G, 𝔥∗\[1\])ᴳ with a differential d by”

**Sources:** none listed.

### Smoothly homotopic maps induce the same map on de Rham cohomology

**Remember:** For a smooth map f : M → N, the pullback f⁎ω evaluates ω on df-images of tangent vectors, commutes with d, and descends to Hᵏ(N) → Hᵏ(M) on closed modulo exact forms.

*True by definition.* MSC 58A12 (de Rham theory in global analysis), 58A10. arXiv math.DG, math.AT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let f : M → N be a smooth map of smooth manifolds and ω a k-form on N. The pullback f<sup>\*</sup>ω is the k-form on M whose value on tangent vectors v₁, …, vₖ at a point p is the value of ω on their images under the derivative of f at p. Pullback commutes with the exterior derivative: f<sup>\*</sup>(dω) = d(f<sup>\*</sup>ω). So it sends closed forms (dω = 0) to closed forms and exact forms (ω = dη) to exact forms. Thus it gives a linear map f<sup>\*</sup> : Hᵏ(N) → Hᵏ(M) on de Rham cohomology, the closed k-forms modulo the exact ones.

**Problem.** Let f, g : M → N be smoothly homotopic: there is a smooth map H : M × \[0, 1\] → N with H(x, 0) = f(x) and H(x, 1) = g(x). Then f<sup>\*</sup> = g<sup>\*</sup> on de Rham cohomology. So smoothly homotopy equivalent manifolds have isomorphic de Rham cohomology. For example, Hᵏ(ℝⁿ ∖ {0}) ≅ Hᵏ(Sⁿ⁻¹), and ℝⁿ has the de Rham cohomology of a point.

**How the definition helps.** Since pullback commutes with d, it is enough to find linear maps K from k-forms on N to (k − 1)-forms on M with g<sup>\*</sup>ω − f<sup>\*</sup>ω = dKω + Kdω. Then for a closed form ω the difference g<sup>\*</sup>ω − f<sup>\*</sup>ω is d(Kω), which is exact. To get Kω, pull ω back along H, insert the vector field ∂/∂t in the first slot, and integrate in t from 0 to 1. The work is the proof of the formula for K, by the fundamental theorem of calculus in t (our own account; the quote only names the method). For ℝⁿ ∖ {0}, the inclusion of the unit sphere and the map x ↦ x/\|x\| are inverse to each other up to the smooth homotopy (x, t) ↦ tx + (1 − t)x/\|x\| (our own).

**Wikipedia:** [Pullback (differential geometry)](https://en.wikipedia.org/wiki/Pullback_%28differential_geometry%29), [Closed and exact differential forms](https://en.wikipedia.org/wiki/Closed_and_exact_differential_forms). It says: “It is compatible with the exterior derivative d: if α is a differential form on N then φ<sup>\*</sup>(dα) = d(φ<sup>\*</sup>α). … Using contracting homotopies similar to the one used in the proof of the Poincaré lemma, it can be shown that de Rham cohomology is homotopy-invariant.”

**Sources:**

- [R. Bott and L. W. Tu, Differential Forms in Algebraic Topology, Graduate Texts in Mathematics, Springer, 1982](https://doi.org/10.1007/978-1-4757-3951-0)

### Boundary Hodge spectra pair up

**Remember:** Absolute boundary conditions zero the boundary normal parts of α and dα, while relative boundary conditions zero the tangential parts of α and d⁎α, for d⁎ adjoint to d.

*True by definition. Confidence: medium.* MSC 58A14 (Hodge theory in global analysis). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Absolute boundary conditions require the normal parts of α and dα to vanish on the boundary. Relative boundary conditions require the tangential parts of α and d⁎α to vanish, where d⁎ is the formal adjoint of d.

**Problem.** Let M be a compact oriented Riemannian n-manifold with smooth boundary. The Laplacian on k-forms with absolute boundary conditions and the Laplacian on (n − k)-forms with relative boundary conditions have the same spectrum, with multiplicities.

**How the definition helps.** The Hodge star swaps normal and tangential parts, and swaps d with d⁎ up to sign. So it maps the absolute eigenvalue problem in degree k onto the relative one in degree n − k and commutes with the Laplacian (our own). Boundary elliptic theory gives the operator domains on which this holds.

**Paper or page:** [Well-Posedness of the Hodge Wave Equation on a Compact Manifold](https://arxiv.org/abs/2502.01514v2). It says: “Moreover, we have the following relations between the spaces of weakly differentiable forms: ⋆(HΩᵏ(M)) = H⋆Ωⁿ⁻ᵏ(M)”

**Sources:** none listed.

### Defining harmonic as closed and coclosed shows the Hodge star preserves it

**Remember:** On a closed oriented Riemannian manifold, a form ω is harmonic when dω = 0 and d⁎ω = 0 for the formal adjoint d⁎ of d.

*True by definition. Confidence: medium.* MSC 58A14 (Hodge theory in global analysis), 58A10. arXiv math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a closed oriented Riemannian manifold, a form ω is harmonic when dω = 0 and d\*ω = 0, where d\* is the formal adjoint of d.

**Problem.** On a compact oriented Riemannian manifold without boundary, the Hodge star sends harmonic forms to harmonic forms of complementary degree.

**How the definition helps.** The Hodge star swaps d and d\* up to sign, so it swaps the two equations and keeps ω harmonic (our own). With the Laplacian definition, one must instead check that the star commutes with the Laplacian (our own comparison). The definitions agree because pairing the Laplacian of ω with ω gives the sum of the squared norms of dω and d\*ω (our own).

**nLab:** [harmonic differential form](https://ncatlab.org/nlab/show/harmonic+differential+form). It says: “if it is in the kernel of the Laplace operator”

**Sources:** none listed.

### Form degrees preserve Hodge filtration

**Remember:** Stage p of a complex manifold's Hodge filtration is the image in complex cohomology of the hypercohomology of the holomorphic de Rham complex truncated below degree p.

*True by definition.* MSC 58A14 (Hodge theory in global analysis), 32Q15. arXiv math.DG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Stage p of the Hodge filtration of a complex manifold is a subspace of its complex cohomology. Take the holomorphic de Rham complex with degrees below p removed, and its hypercohomology, the cohomology of a complex of sheaves. Stage p is the image of that hypercohomology in complex cohomology.

**Problem.** Pullback along a holomorphic map of complex manifolds sends each stage of the Hodge filtration into the same stage.

**How the definition helps.** Pullback keeps form degrees and commutes with d, so it maps each truncated complex to the matching truncated complex (our own). Passing to cohomology, it maps each stage into the same stage (our own). On compact Kähler manifolds, Hodge theory matches these stages with harmonic forms having at least p holomorphic factors in every term.

**nLab:** [holomorphic de Rham complex](https://ncatlab.org/nlab/show/holomorphic+de+Rham+complex). It says: “If X happens to be a Kähler manifold then the Frölicher spectral sequence shows that this coincides with the more traditional definition via harmonic differential forms”

**Sources:** none listed.

### Harmonic representatives minimize the norm

**Remember:** On a closed Riemannian manifold, a form ω is harmonic when dω = 0 and d⁎ω = 0 for the L² adjoint d⁎, meaning ω is L²-orthogonal to every exact form.

*True by definition.* MSC 58A14 (Hodge theory in global analysis). arXiv math.DG, math.SP. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** On a closed Riemannian manifold, a form ω is harmonic when dω = 0 and d\*ω = 0. Here d\* is the adjoint of d for the L² inner product, so the second condition says that ω is L²-orthogonal to every exact form dα.

**Problem.** On a closed Riemannian manifold, each real cohomology class is a set of closed forms differing by exact forms. Its harmonic form uniquely minimizes the L² norm in that class.

**How the definition helps.** Since ⟨ω, dα⟩ = ⟨d\*ω, α⟩ = 0, ω is orthogonal to every exact form (our own). Any other representative is ω + dα with dα ≠ 0, so Pythagoras gives a strictly larger norm (our own). The Hodge theorem supplies the harmonic representative (our own).

**Wikipedia:** [Hodge theory](https://en.wikipedia.org/wiki/Hodge_theory). It says: “the harmonic representative is the unique closed form of minimum L² norm that represents a given cohomology class.”

**Sources:** none listed.

### Harmonic stars give the signature

**Remember:** On an oriented Riemannian manifold, the Hodge star obeys α ∧ ⋆β = ⟨α,β⟩ vol, and in middle degree on a 4m-manifold forms with ⋆α = ±α are self-dual and anti-self-dual.

*True by definition.* MSC 58A14 (Hodge theory in global analysis). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Hodge star ⋆ on an oriented Riemannian manifold is defined by α ∧ ⋆β = ⟨α,β⟩ vol, with vol the metric volume form. In middle degree on a 4m-manifold it squares to one. A middle-degree form α is self-dual if ⋆α = α and anti-self-dual if ⋆α = −α.

**Problem.** On a closed oriented Riemannian 4m-manifold, the intersection signature equals the dimension of self-dual harmonic forms minus the dimension of anti-self-dual harmonic forms.

**How the definition helps.** The integral of α ∧ α is ‖α‖² on self-dual forms and −‖α‖² on anti-self-dual ones (our own). So the intersection pairing is positive definite on self-dual harmonic forms and negative definite on anti-self-dual ones (our own). The two spaces are orthogonal for the pairing (our own), and the Hodge theorem identifies their sum with middle cohomology. So the signature is the difference of their dimensions, with no diagonalization needed.

**nLab:** [Hodge star operator](https://ncatlab.org/nlab/show/Hodge+star+operator). It says: “α ∧ ⋆β = (α ∣ β) vol₍g₎”

**Sources:** none listed.

### Integrating heat gives Green operators

**Remember:** The Green operator G scales each positive-eigenvalue λ Hodge-Laplacian eigenform by 1/λ and kills harmonic ones, while time-t heat evolution scales it by exp(−tλ).

*True by definition.* MSC 58A14 (Hodge theory in global analysis). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Green operator G divides each eigenform of the Hodge Laplacian with positive eigenvalue λ by λ, and kills the harmonic forms. Heat evolution for time t multiplies an eigenform of eigenvalue λ by exp(−tλ).

**Problem.** On a closed Riemannian manifold, let ω be an L² form orthogonal to the harmonic forms. Then integrating its heat evolution exp(−tΔ)ω over all t &gt; 0 gives Gω.

**How the definition helps.** Since the integral of exp(−tλ) over t &gt; 0 is 1/λ for λ &gt; 0, the heat integral acts on each eigenform exactly as G does (our own). The spectral theorem gives an orthonormal basis of eigenforms and a positive lower bound on the positive eigenvalues, so the integral converges in L².

**Paper or page:** [On linking numbers and Biot-Savart kernels](https://arxiv.org/abs/2509.02802v1). It says: “G<sub>k</sub>(\\omega )=\\int \_0<sup>\\infty </sup>e<sup>-t\\Delta </sup>\\omega \~  dt”

**Sources:** none listed.

### Product Hodge Laplacians add

**Remember:** The Hodge Laplacian is Δ = (d + d⁎)², and on a product metric M × N we have d + d⁎ = D<sub>M</sub> + εD<sub>N</sub> with D = d + d⁎ on each factor and ε = (−1)ᵖ for M-degree p.

*True by definition.* MSC 58A14 (Hodge theory in global analysis). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Hodge Laplacian is Δ = (d + d⁎)², where d⁎ is the adjoint of d. On a product M × N with the product metric, d + d⁎ = D<sub>M</sub> + εD<sub>N</sub>. Here D<sub>M</sub> = d<sub>M</sub> + d<sub>M</sub>⁎ and D<sub>N</sub> = d<sub>N</sub> + d<sub>N</sub>⁎ act on the two factors, and ε is (−1)ᵖ on forms of degree p in the M directions.

**Problem.** Let M and N be closed Riemannian manifolds. The Hodge Laplacian on forms of M × N with the product metric is Δ<sub>M</sub> + Δ<sub>N</sub>, the sum of the two factor Laplacians.

**How the definition helps.** Squaring gives Δ<sub>M</sub> + Δ<sub>N</sub> plus the mixed terms D<sub>M</sub> εD<sub>N</sub> + εD<sub>N</sub> D<sub>M</sub> (our own). D<sub>M</sub> changes the parity of the M degree, so D<sub>M</sub> ε = −εD<sub>M</sub>, and the mixed terms cancel (our own).

**Paper or page:** [On linking numbers and Biot-Savart kernels](https://arxiv.org/abs/2509.02802v1). It says: “Δ = Δₓ + Δᵧ”

**Sources:** none listed.

### Reduced classes have harmonic representatives

**Remember:** Reduced L² cohomology quotients square-integrable forms with dω = 0 by the L²-closure of derivatives dα, and harmonic forms are those orthogonal to every derivative.

*Rules out counterexamples.* MSC 58A14 (Hodge theory in global analysis). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Reduced L² cohomology of a Riemannian manifold starts from the square-integrable forms ω with dω = 0. It divides them by the closure, in the L² norm, of the space of derivatives dα. A harmonic form is such an ω that is orthogonal to every derivative.

**Problem.** Every reduced L² cohomology class contains exactly one harmonic form.

**How the definition helps.** The forms with dω = 0 split orthogonally into the harmonic forms and the closure of the derivatives, so each class has exactly one harmonic member. Without the closure the result fails. On the real line, the indicator of (0,1) times dx is a limit of derivatives but not a derivative (our own example). So its unreduced class is nonzero and contains no harmonic form (our own).

**Paper or page:** [Geometric singularities and Hodge theory](https://arxiv.org/abs/2407.01170v3). It says: “We have that $\\ker (\\Gamma ) = \\ker (\\Pi ) \\oplus \\overline{\\mathrm{ran}(\\Gamma )}$”

**Sources:** none listed.

### Exterior closure detects integrable planes

**Remember:** A constant-rank distribution E smoothly assigns tangent planes whose vanishing 1-forms generate an ideal, closed under d when each such dα vanishes on pairs of E-vectors.

*Rules out counterexamples.* MSC 58A17 (Pfaffian systems). arXiv math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A distribution E of constant rank is a smooth choice of a subspace, called a plane, in each tangent space. Its ideal consists of the differential forms generated locally by the one-forms that vanish on E. The ideal is closed under d when dα vanishes on pairs of vectors in E for each such one-form α.

**Problem.** An integral leaf of E is a submanifold whose tangent spaces are the planes of E. A local integral leaf passes through every point exactly when the ideal of E is closed under d.

**How the definition helps.** For vector fields X, Y in E and a one-form α vanishing on E, dα(X,Y) = −α(\[X,Y\]). So the ideal is closed under d exactly when E is closed under brackets, and the Frobenius theorem then gives the leaves. In our own counterexample, d(dz − x dy) = −dx∧dy is nonzero on the planes where dz − x dy vanishes.

**nLab:** [exterior differential system](https://ncatlab.org/nlab/show/exterior+differential+system). It says: “Frobenius systems are in bijection with involutive subbundles of the tangent bundle of X”

**Sources:** none listed.

### Defining current boundaries by duality makes pushforward commute with boundary

**Remember:** A current is a continuous linear functional on compactly supported smooth forms, with boundary ∂T(ω) = T(dω) and proper-map pushforward f♯T(η) = T(f⁎η).

*True by definition. Confidence: medium.* MSC 58A25 (Currents in global analysis), 49Q15. arXiv math.DG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A current is a continuous linear functional on compactly supported smooth forms, and both its boundary and its pushforward act by changing the test form. So ∂T(ω) = T(dω), and for a proper smooth map f, f♯T(η) = T(f\*η), where properness keeps f\*η compactly supported.

**Problem.** For a proper smooth map f and any current T, ∂(f♯T) = f♯(∂T).

**How the definition helps.** Both sides send ω to T applied to f\*(dω) = d(f\*ω), so they agree because pullback commutes with d (our own computation).

**Wikipedia:** [Current (mathematics)](https://en.wikipedia.org/wiki/Current_%28mathematics%29). It says: “we can define a boundary operator on arbitrary currents”

**Sources:** none listed.

### Defining the boundary of a current by duality makes its square zero

**Remember:** The boundary ∂T of an m-current T acts on each compactly supported smooth (m−1)-form ω by (∂T)(ω) = T(dω).

*True by definition.* MSC 58A25 (Currents in global analysis). arXiv math.DG, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An m-current T is a continuous linear functional on compactly supported smooth m-forms. Its boundary ∂T applies T to the exterior derivative of the test form: (∂T)(ω) = T(dω) for each compactly supported smooth (m−1)-form ω.

**Problem.** For every current T of degree at least two, ∂∂T = 0.

**How the definition helps.** Applying the boundary twice applies T to d(dω), which is zero because d² = 0 (our own calculation).

**Wikipedia:** [Current (mathematics)](https://en.wikipedia.org/wiki/Current_%28mathematics%29). It says: “In view of this formula we can define a boundary operator on arbitrary currents”

**Sources:** none listed.

### Half-densities make pullbacks unitary

**Remember:** A half-density transforms under a coordinate change by multiplying by the square root of the absolute Jacobian determinant.

*True by definition.* MSC 58A32 (Natural bundles). arXiv math.DG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A half-density is a quantity that a coordinate change multiplies by the square root of the absolute Jacobian determinant. So the product of a half-density with the conjugate of another is a density, which one can integrate without choosing a measure.

**Problem.** A diffeomorphism gives a unitary pullback on square-integrable half-densities. The pullback by its inverse is the adjoint.

**How the definition helps.** In the inner product the two square roots supply exactly the change-of-variables factor, so pullback by a diffeomorphism preserves inner products. Pullback by the inverse map inverts it, so the pullback is unitary and its adjoint is the inverse pullback. Scalar functions would need a separately chosen measure (our own explanation).

**nLab:** [canonical Hilbert space of half-densities](https://ncatlab.org/nlab/show/canonical+Hilbert+space+of+half-densities). It says: “whose inner product is given by tensoring two half-densities to an actual density and then integrating that over X.”

**Sources:** none listed.

### Diffeological spaces make spaces of smooth maps smooth again

**Remember:** A diffeological space chooses smooth plots from Euclidean open sets, and p: U → C∞(X,Y) is a plot when (u,x) ↦ p(u)(x) is smooth.

*Makes the theorem clean to state or prove.* MSC 58A40 (Differential spaces), 18F15. arXiv math.DG, math.CT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A diffeological space is a set with chosen plots, which are maps from open subsets of Euclidean spaces that count as smooth. A map of such spaces is smooth if it sends plots to plots. In the functional diffeology on C∞(X,Y), a family p: U → C∞(X,Y) is a plot exactly when (u,x) ↦ p(u)(x) is smooth.

**Problem.** Diffeological spaces form a cartesian closed category. The smooth maps X → Y form a diffeological space C∞(X, Y), and C∞(Z × X, Y) ≅ C∞(Z, C∞(X, Y)).

**How the definition helps.** By this rule a smooth map Z → C∞(X,Y) is the same as a smooth map Z × X → Y, which is the exponential law (our own argument). Products take componentwise plots, and the one-point space is terminal.

**nLab:** [diffeological space](https://ncatlab.org/nlab/show/diffeological+space), [manifold structure of mapping spaces](https://ncatlab.org/nlab/show/manifold+structure+of+mapping+spaces). It says: “The category of smooth manifolds is not cartesian closed, even when infinite-dimensional manifolds are allowed.”

**Sources:**

- [Jean-Marie Souriau, Groupes différentiels, Lecture Notes in Math. 836, Springer (1980) 91–128](https://doi.org/10.1007/BFb0089728)
- [Patrick Iglesias-Zemmour, Diffeology, Mathematical Surveys and Monographs 185, AMS (2013)](https://doi.org/10.1090/surv/185)

### Quotient plots detect smoothness

**Remember:** A plot of a quotient Q by a surjection π: X → Q is a map p: U → Q that locally equals π ∘ q for a plot q of X.

*True by definition.* MSC 58A40 (Differential spaces). arXiv math.DG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A diffeological space is a set with chosen plots, which are maps from open subsets of Euclidean spaces that count as smooth. A map of such spaces is smooth if it sends plots to plots. A plot of the quotient Q of X by a surjection π is a map p: U → Q that locally equals π ∘ q for a plot q of X.

**Problem.** A map out of a diffeological quotient is smooth exactly when its composite with the quotient map is smooth.

**How the definition helps.** If fπ is smooth, then near each point of U the map f ∘ p equals (fπ) ∘ q, which is a plot (our own argument). Plots glue, so f ∘ p is a plot and f is smooth (our own argument). Conversely, π is smooth, so a smooth f gives a smooth fπ.

**Paper or page:** [Diffeological Principal Bundles and Principal Infinity Bundles](https://arxiv.org/abs/2202.11023v4). It says: “is smooth if and only if f π is”

**Sources:**

- [Emilio Minichiello, Diffeological Principal Bundles and Principal Infinity Bundles](https://arxiv.org/abs/2202.11023v4)

### Banach charts give unique local flows

**Remember:** A smooth Banach manifold is a Hausdorff space with charts into complete normed spaces whose transitions have continuous Fréchet derivatives of every order.

*Rules out counterexamples.* MSC 58B10 (Differentiability questions for infinite-dimensional manifolds). arXiv math.DG, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Banach space is a complete normed vector space. A smooth Banach manifold is a Hausdorff space covered by charts onto open subsets of Banach spaces, with smooth transition maps. Here smooth means that Fréchet derivatives of every order exist and are continuous.

**Problem.** Every smooth vector field on a Banach manifold has a unique smooth local flow.

**How the definition helps.** In a chart a smooth vector field is locally Lipschitz, so Picard's contraction argument gives a unique local solution, smooth in the initial value. The contraction argument needs the completeness of the norm. Without a norm the result fails: on all real sequences with the product topology, the left shift field has the zero solution (our own counterexample). It also has the solution whose entries are the successive derivatives of a smooth function that is flat at 0 and positive for positive times (our own).

**nLab:** [Fréchet manifold](https://ncatlab.org/nlab/show/Fr%C3%A9chet+manifold). It says: “The existence and uniqueness theorems for ordinary differential equations fail in infinite dimensions”

**Sources:**

- [Andreas Kriegl and Peter W. Michor, The Convenient Setting of Global Analysis (1997)](https://www.mat.univie.ac.at/~michor/apbookh.pdf)

### Strong metrics give smooth gradients

**Remember:** A strong Riemannian metric on a Hilbert manifold smoothly assigns inner products whose norms induce each tangent space's topology.

*Rules out counterexamples.* MSC 58B20 (Riemannian, Finsler and other geometric structures on infinite-dimensional manifolds), 58B10. arXiv math.DG, math.FA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A strong Riemannian metric on a Hilbert manifold is a smooth choice of inner products whose norms give each tangent space its own topology. So sending each tangent vector v to the functional ⟨v,·⟩ is a bundle isomorphism onto the cotangent bundle.

**Problem.** With a strong metric, every smooth real function has a unique smooth gradient. Its inner product with each tangent vector gives the derivative in that direction.

**How the definition helps.** The gradient is the tangent vector that this isomorphism assigns to the differential, so it exists, is unique and is smooth. Our own counterexample is the weak metric ∑ xₙyₙ/n on square-summable sequences. The continuous functional with coefficients 1/n would need the gradient (1, 1, 1, …), which is not square-summable.

**Paper or page:** [On Mañé's Critical Value for Tonelli Lagrangians on Half Lie-Groups](https://arxiv.org/abs/2511.13428). It says: “is a bundle isomorphism.”

**Sources:**

- [On Mañé's Critical Value for Tonelli Lagrangians on Half Lie-Groups](https://arxiv.org/abs/2511.13428)

### Dirac commutators recover geodesic distance

**Remember:** The spectral distance between x and y is sup \|f(x) − f(y)\| over smooth real f with Dirac commutator operator norm ‖\[D,f\]‖ ≤ 1.

*Makes the theorem clean to state or prove.* MSC 58B34 (Noncommutative geometry (à la Connes)), 46L87. arXiv math.OA, math-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** On a closed Riemannian spin manifold, let D be the Dirac operator, a first-order differential operator on spinor fields. The spectral distance between points x and y is the supremum of \|f(x) − f(y)\| over smooth real functions f with ‖\[D,f\]‖ ≤ 1. Here \[D,f\] = Df − fD, and ‖·‖ is the operator norm.

**Problem.** On a connected closed Riemannian spin manifold, spectral distance equals the infimum of the lengths of paths joining the points.

**How the definition helps.** \[D,f\] is Clifford multiplication by the gradient of f, and its norm is the largest length of that gradient (our own explanation). So the tests are the smooth functions with slope at most one (our own). Integrating along paths bounds each test by path length, and smooth approximations of the distance from x reach that bound.

**Wikipedia:** [Spectral triple](https://en.wikipedia.org/wiki/Spectral_triple). It says: “From the knowledge of these objects one is able to recover the original manifold as a metric space:”

**Sources:**

- [Connes, Noncommutative geometry and reality](https://doi.org/10.1063/1.531241)

### Disconnected spin components have infinite distance

**Remember:** On a finite disjoint union of closed spin manifolds, spectral distance sup \|f(x) − f(y)\| over smooth real f with ‖\[D,f\]‖ ≤ 1 may be infinite.

*True by definition.* MSC 58B34 (Noncommutative geometry (à la Connes)), 46L87. arXiv math.OA, math-ph. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** On a finite disjoint union of closed Riemannian spin manifolds, D acts as the Dirac operator on each piece. Spectral distance is the supremum of \|f(x) − f(y)\| over smooth real functions f with ‖\[D,f\]‖ ≤ 1, and it may be infinite.

**Problem.** The spectral distance between points in different components is infinite.

**How the definition helps.** A function that is constant on each component commutes with D, so it passes the test at any size (our own argument). Multiples of the indicator of one component give arbitrarily large differences between points in different components.

**Wikipedia:** [Spectral triple](https://en.wikipedia.org/wiki/Spectral_triple). It says: “In general, the Connes metric can indeed take the value ∞”

**Sources:**

- [Connes, Noncommutative geometry and reality](https://doi.org/10.1063/1.531241)

### Invariant Dirac operators preserve distance

**Remember:** The spectral distance between norm-one positive functionals φ and ψ is sup \|φ(a) − ψ(a)\| over self-adjoint algebra elements a with ‖\[D,a\]‖ ≤ 1.

*True by definition.* MSC 58B34 (Noncommutative geometry (à la Connes)), 46L87. arXiv math.OA, math-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Take a unital algebra of bounded operators on a Hilbert space and a self-adjoint operator D. The tests are the self-adjoint algebra elements a with ‖\[D,a\]‖ ≤ 1. The spectral distance between two states, positive linear functionals φ and ψ of norm one, is the supremum of \|φ(a) − ψ(a)\| over the tests.

**Problem.** Suppose a group acts on the algebra by conjugation with unitaries that commute with D. The induced action on states preserves spectral distance, including infinite distances.

**How the definition helps.** A unitary u that commutes with D has \[D,uau\*\] = u\[D,a\]u\*, so conjugation by u sends tests to tests. It is a bijection of the set of tests, so moving both states does not change the supremum (our own deduction from Lemma 3.11).

**Paper or page:** [Real Spectral Triples on Crossed Products](https://arxiv.org/abs/2012.15698). It says: “then the action is Lip-isometric in the sense that”

**Sources:**

- [Real Spectral Triples on Crossed Products](https://arxiv.org/abs/2012.15698)
- [Connes, Noncommutative geometry and reality](https://doi.org/10.1063/1.531241)

### Local compactness admits Euclidean Dirac operators

**Remember:** A locally compact spectral triple pairs a faithful ∗-algebra with self-adjoint D so each a preserves D's domain, \[D,a\] extends boundedly, and a(D + i)⁻¹ is compact.

*Makes the theorem clean to state or prove.* MSC 58B34 (Noncommutative geometry (à la Connes)), 46L87. arXiv math.OA, math-ph. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A locally compact spectral triple is a ∗-algebra represented faithfully on a Hilbert space, with a self-adjoint operator D. Each algebra element a must preserve the domain of D, and \[D,a\] must extend to a bounded operator. Also a(D + i)⁻¹ must be compact for each a, but (D + i)⁻¹ itself need not be.

**Problem.** On positive-dimensional Euclidean space let smooth compactly supported functions multiply square-integrable differential forms, and let D equal exterior differentiation plus its adjoint. These data form a locally compact spectral triple although (D + i)⁻¹ is not compact.

**How the definition helps.** Multiplying by a compactly supported function confines the resolvent output to a bounded region, where compact Sobolev embedding gives compactness (our own explanation). The commutator differentiates only the multiplier, so it is bounded. Translates of a fixed nonzero form, moved off to infinity, have resolvent images with no convergent subsequence, so (D + i)⁻¹ is not compact.

**Paper or page:** [The Connes character formula for locally compact spectral triples](https://arxiv.org/abs/1803.01551). It says: “is an even spectral triple satisfying”

**Sources:**

- [The Connes character formula for locally compact spectral triples](https://arxiv.org/abs/1803.01551)

### The junk ideal lets differentiation descend

**Remember:** The junk ideal is K + dK, where K is the universal forms mapped to zero when a₀ da₁ ⋯ daₖ becomes a₀\[D,a₁\] ⋯ \[D,aₖ\].

*Rules out counterexamples.* MSC 58B34 (Noncommutative geometry (à la Connes)), 46L87. arXiv math.OA, math-ph. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A spectral triple is an algebra of operators on a Hilbert space with a self-adjoint operator D. A universal form a₀ da₁ ⋯ daₖ is represented by the operator a₀\[D,a₁\] ⋯ \[D,aₖ\], and K is the set of universal forms represented by zero. The junk ideal is K + dK, and the represented calculus is the universal differential algebra divided by it.

**Problem.** The quotient of the universal differential algebra by the junk ideal inherits a multiplication and a differential. The differential satisfies the graded product rule and d² = 0.

**How the definition helps.** Because dK is discarded with K, the differential descends, and the graded product rule makes K + dK a two-sided ideal (our own explanation). Without dK it fails. For a smooth real function f on a closed spin manifold, f df − df f represents zero. But its derivative represents 2\[D,f\]², which is nonzero wherever df ≠ 0.

**Paper or page:** [On two notions of torsion and metric compatibility of connections in noncommutative geometry](https://arxiv.org/abs/2509.11888). It says: “is a ∗-differential calculus.”

**Sources:**

- [On two notions of torsion and metric compatibility of connections in noncommutative geometry](https://arxiv.org/abs/2509.11888)

### Total boundedness gives weak star convergence

**Remember:** The self-adjoint tests a with ‖\[D,a\]‖ ≤ 1 are totally bounded if, for one state μ and every ε &gt; 0, finitely many ε-balls cover all a − μ(a)1.

*Rules out counterexamples.* MSC 58B34 (Noncommutative geometry (à la Connes)), 46L87. arXiv math.OA, math-ph. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a unital spectral triple, the tests are the self-adjoint algebra elements a with ‖\[D,a\]‖ ≤ 1. The spectral distance between states φ and ψ is the supremum of \|φ(a) − ψ(a)\| over the tests. The tests are totally bounded if, for one state μ and every ε &gt; 0, finitely many norm balls of radius ε cover the centered tests a − μ(a)1.

**Problem.** If the tests are totally bounded in this sense, spectral distance is a finite metric on states. It induces the weak star topology, pointwise convergence on the completed algebra.

**How the definition helps.** Centering does not change state differences, and states have norm one. So a finite ε-net bounds the distance and turns pointwise convergence into uniform convergence over all tests (our own proof). Conversely, rescaled tests include every self-adjoint algebra element, which separates states and gives pointwise convergence on the dense algebra, hence on its completion. Without the condition, D = 0 on two points gives infinite distance between distinct states.

**Wikipedia:** [Spectral triple](https://en.wikipedia.org/wiki/Spectral_triple). It says: “topologizes the weak\* topology on the state space”

**Sources:**

- [Rieffel, Metrics on state spaces](https://doi.org/10.4171/DM/68)

### Absolute differential forms give the triangle inequality for integrals

**Remember:** An absolute p-form assigns scalars to tangent p-frames, vanishes on dependent tuples, and scales by \|det A\| under frame change A.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58C35 (Integration on manifolds; measures on manifolds), 58A10. arXiv math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An absolute p-form assigns a scalar to each ordered tangent p-frame and vanishes on dependent tuples. It changes by the factor \|det A\| when the frame changes by a matrix A. So it ignores orientation, and \|ω\|, the absolute value of an ordinary form ω taken on each frame, is an absolute form.

**Problem.** For an integrable p-form ω on an oriented p-dimensional submanifold R, \|∫<sub>R</sub> ω\| ≤ ∫\_\|R\| \|ω\|. Here \|R\| denotes the same submanifold with its orientation forgotten.

**How the definition helps.** An absolute form integrates over a submanifold without an orientation, so both sides of the inequality make sense. In each oriented chart the ordinary triangle inequality for integrals gives \|∫ ω\| ≤ ∫ \|ω\| (our own argument).

**nLab:** [absolute differential form](https://ncatlab.org/nlab/show/absolute+differential+form), [integration of differential forms](https://ncatlab.org/nlab/show/integration+of+differential+forms). It says: “I call these absolute forms. The term 'absolute' suggests a lack of additional required structure, in this case some sort of orientation on the domain of integration.”

**Sources:**

- [Juan Carlos Álvarez Paiva, answer to 'Why do I need densities in order to integrate on a non-orientable manifold?', MathOverflow (2012)](https://mathoverflow.net/questions/90455/) (link not checked)

### Momentum classes conserve circulation

**Remember:** The momentum class of a velocity field is its metric-dual one-form taken modulo differentials of functions.

*True by definition. Confidence: medium.* MSC 58D05 (Groups of diffeomorphisms and homeomorphisms as manifolds). arXiv math.DG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The metric dual of a velocity field is the one-form that takes the inner product with it. The momentum class of the velocity is this one-form modulo differentials of functions.

**Problem.** For smooth incompressible Euler flow on a closed Riemannian manifold, pulling the momentum class back along the particle flow keeps it constant. Thus the integral of velocity around each moving closed loop stays constant.

**How the definition helps.** Euler's equation says the time derivative of the pulled-back one-form is a differential, which the class ignores, so the class stays constant (our own derivation). Differentials integrate to zero on closed loops, so loop integrals depend only on the class, and circulation is conserved.

**Paper or page:** [Two-Point Boundary Value Problems on Diffeomorphism Groups](https://arxiv.org/abs/2110.12278). It says: “then we have the following conservation law:”

**Sources:**

- [Patrick Heslin, Two-Point Boundary Value Problems on Diffeomorphism Groups, Lemma 3.4](https://arxiv.org/abs/2110.12278)

### Smooth curves make inversion smooth

**Remember:** In convenient calculus, smooth maps send smooth curves to smooth curves, and a curve of diffeomorphisms is smooth when evaluation is jointly smooth.

*True by definition.* MSC 58D05 (Groups of diffeomorphisms and homeomorphisms as manifolds). arXiv math.DG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** In convenient calculus a map is smooth if it takes smooth curves to smooth curves. On the diffeomorphism group of a closed manifold, a curve of maps is smooth exactly when evaluation depends smoothly on time and position together.

**Problem.** Inversion is smooth on the Fréchet manifold of smooth diffeomorphisms of a closed manifold.

**How the definition helps.** So inversion is smooth if each jointly smooth family f(t,y) of diffeomorphisms has a jointly smooth inverse family g(t,x) (our own proof). The implicit function theorem gives this, since g solves f(t,g(t,x)) = x and each spatial derivative of f is invertible.

**Wikipedia:** [Convenient vector space](https://en.wikipedia.org/wiki/Convenient_vector_space). It says: “inversion maps smooth curves to smooth curves”

**Sources:**

- [Andreas Kriegl and Peter W. Michor, The Convenient Setting of Global Analysis (1997)](https://www.mat.univie.ac.at/~michor/apbookh.pdf)

### Mapping tangents are pointwise fields

**Remember:** A local addition Σ near TN's zero section has Σ(0ᵧ) = y with (π,Σ) a diffeomorphism onto a diagonal neighborhood in N × N, charting maps via Σ ∘ ξ.

*True by definition.* MSC 58D15 (Manifolds of mappings), 58B10. arXiv math.DG, math.FA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A local addition on N is a smooth map Σ from a neighborhood of the zero section of TN to N with Σ(0ᵧ) = y. With the bundle projection π, the pair (π,Σ) must map that neighborhood diffeomorphically onto a neighborhood of the diagonal in N × N. It charts the mapping space near f by sending a small vector field ξ along f to the map Σ ∘ ξ.

**Problem.** For a closed manifold M and a finite-dimensional manifold N, the tangent bundle of the smooth mapping space C∞(M,N) is C∞(M,TN). Its fiber over f is the space of smooth vector fields along f, the maps ξ: M → TN with ξ(x) in the tangent space at f(x).

**How the definition helps.** The charts are modelled on vector fields along f, so velocities of curves through f are such vector fields. Differentiating a curve of maps in time at each point gives the identification, and chart compatibility makes it a smooth bundle isomorphism (our own proof).

**nLab:** [tangent spaces of mapping spaces](https://ncatlab.org/nlab/show/tangent+spaces+of+mapping+spaces). It says: “The claim of this page is that this is a diffeomorphism, and further a vector bundle isomorphism”

**Sources:**

- [Andreas Kriegl and Peter W. Michor, The Convenient Setting of Global Analysis (1997)](https://www.mat.univie.ac.at/~michor/apbookh.pdf)

### Category bounds critical point counts

**Remember:** The Lusternik–Schnirelmann category of a manifold is the fewest open sets covering it that each contract to a point inside the manifold.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58E05 (Abstract critical point theory (Morse theory, Lyusternik-Shnirel'man theory, etc.) in infinite-dimensional spaces). arXiv math.DG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Lusternik–Schnirelmann category of a manifold is the least number of open sets covering it that can each contract to a point inside the manifold. It is infinite if no finite cover works. A function satisfies the Palais–Smale condition if every sequence with bounded values and derivative norms tending to zero has a convergent subsequence.

**Problem.** Suppose a bounded-below, twice continuously differentiable function on a complete Riemannian Hilbert manifold satisfies the Palais–Smale condition. It has at least as many critical points as the Lusternik–Schnirelmann category of the manifold.

**How the definition helps.** The Palais–Smale condition lets the gradient flow deform sublevel sets across intervals without critical values (our own). So the category of a sublevel set can grow only at critical values (our own). Each critical point raises it by at most one, because a small ball around it contracts (our own).

**nLab:** [Lusternik-Schnirelmann category](https://ncatlab.org/nlab/show/Lusternik-Schnirelmann+category). It says: “A topological space X has Lusternik–Schnirelmann category ≤ n if there is an open cover of X by at most n sets for which the inclusion maps U ↪︎ X are nullhomotopic.”

**Sources:**

- [Mónica Clapp and Dieter Puppe, Invariants of the Lusternik-Schnirelmann type and the topology of critical sets (1986)](https://doi.org/10.1090/S0002-9947-1986-0860382-0)
- [Richard S. Palais, Morse theory on Hilbert manifolds (1963)](https://doi.org/10.1016/0040-9383(63)90013-2)

### Compactness clears regular bands

**Remember:** The Palais–Smale condition requires every sequence with bounded function values and derivative norms tending to zero to have a convergent subsequence.

*Rules out counterexamples. Confidence: medium.* MSC 58E05 (Abstract critical point theory (Morse theory, Lyusternik-Shnirel'man theory, etc.) in infinite-dimensional spaces). arXiv math.DG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A differentiable function satisfies the Palais–Smale condition if its almost-critical sequences cannot escape: every sequence with bounded values and derivative norms tending to zero has a convergent subsequence.

**Problem.** Suppose a twice continuously differentiable Palais–Smale function on a complete Riemannian Hilbert manifold has no critical points with values in \[a,b\]. One can continuously deform {f ≤ b} onto {f ≤ a} while fixing {f ≤ a} throughout.

**How the definition helps.** On the band a ≤ f ≤ b, Palais–Smale bounds the gradient norm away from zero, since vanishing gradients would converge to a critical point there (our own proof). The flow of −∇f/‖∇f‖² then lowers f at unit rate, and completeness lets it run down to level a. Without the condition, exp(x) on ℝ has no critical points, yet {exp ≤ 1} is nonempty and {exp ≤ 0} is empty.

**Wikipedia:** [Palais–Smale compactness condition](https://en.wikipedia.org/wiki/Palais%E2%80%93Smale_compactness_condition). It says: “In the calculus of variations, where one is typically interested in infinite-dimensional function spaces, the condition is necessary because some extra notion of compactness beyond simple boundedness is needed.”

**Sources:**

- [Richard S. Palais, Morse theory on Hilbert manifolds (1963)](https://doi.org/10.1016/0040-9383(63)90013-2)
- [Richard S. Palais and Stephen Smale, A generalized Morse theory (1964)](https://doi.org/10.1090/S0002-9904-1964-11062-4)

### Compactness prevents mountain-pass escape

**Remember:** A function f satisfies Palais–Smale at height c when every sequence with f → c and derivative norms tending to zero has a convergent subsequence.

*Rules out counterexamples.* MSC 58E05 (Abstract critical point theory (Morse theory, Lyusternik-Shnirel'man theory, etc.) in infinite-dimensional spaces). arXiv math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A differentiable function f satisfies the Palais–Smale condition at height c if every Palais–Smale sequence at c has a convergent subsequence. Such a sequence has values of f tending to c and derivative norms tending to zero.

**Problem.** For a continuously differentiable function on a Hilbert space, let c be the infimum of maximum heights along continuous paths between two given points. If c exceeds both endpoint values and the Palais–Smale condition holds at height c, some point has value c and derivative zero.

**How the definition helps.** A deformation argument gives a Palais–Smale sequence at c, since otherwise paths could be pushed below c (our own). The condition gives a convergent subsequence, and its limit has value c and derivative zero (our own). Without the condition it fails: f(x,y) = (x² − 1)² + exp(−y) has pass value 1 between (−1,1) and (1,1), yet its y-derivative never vanishes (our own).

**Wikipedia:** [Mountain pass theorem](https://en.wikipedia.org/wiki/Mountain_pass_theorem). It says: “then the conclusion of the theorem is that c is a critical value of I.”

**Sources:**

- [Antonio Ambrosetti and Paul H. Rabinowitz, Dual variational methods in critical point theory and applications (1973)](https://doi.org/10.1016/0022-1236(73)90051-7)
- [Richard S. Palais and Stephen Smale, A generalized Morse theory (1964)](https://doi.org/10.1090/S0002-9904-1964-11062-4)

### Evenness and growing spheres give infinitely many critical values

**Remember:** Symmetric mountain pass geometry for an even C¹ functional I requires I(0) = 0, I ≥ μ &gt; 0 on a sphere around 0, and I ≤ 0 outside a ball on every finite-dimensional subspace.

*Makes the theorem clean to state or prove.* MSC 58E05 (Abstract critical point theory (Morse theory, Lyusternik-Shnirel'man theory, etc.) in infinite-dimensional spaces), 35J20. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** An even C¹ functional I has symmetric mountain pass geometry if I(0) = 0 and I ≥ μ &gt; 0 on some sphere about 0. It also requires that, on each finite-dimensional subspace, I ≤ 0 outside a large ball. A functional satisfies the Palais–Smale condition if every sequence with bounded values and derivative norms tending to zero has a convergent subsequence.

**Problem.** On an infinite-dimensional Banach space, every even C¹ functional with symmetric mountain pass geometry and the Palais–Smale condition has an unbounded sequence of critical values. For example, −Δu = \|u\|ᵖ⁻²u with zero boundary values on a bounded domain in ℝᴺ, N ≥ 3, has infinitely many solutions when 2 &lt; p &lt; 2N/(N − 2).

**How the definition helps.** The k-th level minimizes max I over symmetric sets of genus at least k built from odd images of balls (our own). Here the Krasnoselskii genus of a symmetric set is the least k with a continuous odd map from the set into ℝᵏ minus 0. A Borsuk–Ulam argument makes each such set meet the sphere where I ≥ μ, so every level is at least μ (our own). Odd deformations make each level critical, and a genus count shows that the levels are unbounded (our own).

**Paper or page:** [Fractional double phase Robin problem involving variable order-exponents without Ambrosetti-Rabinowitz condition](https://arxiv.org/abs/2102.00304). It says: “Then Φ poses an unbounded sequence of critical values characterized by a minimax argument.”

**Sources:**

- [A. Ambrosetti and P. H. Rabinowitz, Dual variational methods in critical point theory and applications, J. Funct. Anal. 14 (1973) 349–381](https://doi.org/10.1016/0022-1236(73)90051-7)
- [T. Bartsch, Infinitely many solutions of a symmetric Dirichlet problem, Nonlinear Anal. 20 (1993) 1205–1216](https://doi.org/10.1016/0362-546X(93)90151-H)
- [P. H. Rabinowitz, Minimax Methods in Critical Point Theory with Applications to Differential Equations, CBMS Regional Conference Series in Mathematics 65, AMS (1986)](https://doi.org/10.1090/cbms/065)

### Fixed directions suffice for criticality

**Remember:** The fixed subspace of a linear symmetry group holds the vectors fixed by every element, while an invariant function keeps the same value under every symmetry.

*Makes the theorem clean to state or prove.* MSC 58E05 (Abstract critical point theory (Morse theory, Lyusternik-Shnirel'man theory, etc.) in infinite-dimensional spaces). arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The fixed subspace of a group of linear symmetries consists of the vectors that every group element leaves unchanged. An invariant function takes the same value after any symmetry.

**Problem.** Let a compact group act continuously and linearly on a Banach space and preserve a continuously differentiable function. A critical point of the function restricted to the fixed subspace is critical on the full space.

**How the definition helps.** At a fixed point, the derivative of an invariant function does not change when a symmetry moves the direction (our own). Averaging a direction over the group, with the invariant probability measure that compactness provides, gives a fixed direction with the same derivative (our own). At a restricted critical point the derivative vanishes on fixed directions, so it vanishes on every direction (our own).

**Paper or page:** [Nonlocal problem with critical exponential nonlinearity of convolution type: A non-resonant case](https://arxiv.org/abs/2408.00654). It says: “If J : X → ℝ is an H-invariant, C¹ functional”

**Sources:**

- [Richard S. Palais, The principle of symmetric criticality (1979)](https://doi.org/10.1007/BF01941322)
- [Suman Kanungo, Pawan Kumar Mishra, Nonlocal problem with critical exponential nonlinearity of convolution type: A non-resonant case](https://arxiv.org/abs/2408.00654)

### Invertible Hessians give Morse coordinates

**Remember:** A critical point on a Hilbert manifold is strongly nondegenerate when its Hessian maps the tangent space onto its dual as a bounded linear isomorphism.

*Rules out counterexamples. Confidence: medium.* MSC 58E05 (Abstract critical point theory (Morse theory, Lyusternik-Shnirel'man theory, etc.) in infinite-dimensional spaces). arXiv math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** At a critical point the Hessian is the second derivative, a bounded bilinear form on the tangent space. On a Hilbert manifold the critical point is strongly nondegenerate if the Hessian gives a bounded linear isomorphism from the tangent space onto its dual. So the Hessian must have a bounded inverse, and not only zero kernel.

**Problem.** Let a smooth function on a Hilbert manifold have a strongly nondegenerate critical point. Near it, coordinates u and v in two orthogonal subspaces of a Hilbert space make the function equal its critical value plus ‖u‖² − ‖v‖².

**How the definition helps.** A bounded inverse keeps the Hessian spectrum away from zero, which the Hilbert space Morse lemma needs (our own). The function ∑ xₙ²/n on square-summable sequences has a Hessian with zero kernel but no bounded inverse (our own). A smooth coordinate change keeps the Hessian invertible at a critical point, so this function has no Morse coordinates (our own).

**nLab:** [Morse theory](https://ncatlab.org/nlab/show/Morse+theory). It says: “Morse theory is the method of studying the topology of a smooth manifold M by the study of Morse functions M → ℝ and their associated gradient flows.”

**Sources:**

- [Richard S. Palais, Morse theory on Hilbert manifolds (1963)](https://doi.org/10.1016/0040-9383(63)90013-2)

### Linking finds solutions of superlinear problems at every eigenvalue level

**Remember:** In X = Y ⊕ Z with dim Y &lt; ∞, a small Z-sphere links ∂Q for the half-cylinder Q of y + tz with t ≥ 0 and norm ≤ R: every boundary-fixing deformation of Q meets it.

*Makes the theorem clean to state or prove.* MSC 58E05 (Abstract critical point theory (Morse theory, Lyusternik-Shnirel'man theory, etc.) in infinite-dimensional spaces), 35J20. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Split a Banach space X = Y ⊕ Z with Y finite-dimensional, and fix a unit vector z in Z. Let Q be the half-cylinder of points y + tz with y ∈ Y, t ≥ 0 and norm at most R. A small sphere about 0 in Z links the boundary of Q: every deformation of Q that fixes its boundary meets the sphere.

**Problem.** Let Ω ⊂ ℝᴺ, N ≥ 3, be bounded, let 2 &lt; p &lt; 2N/(N − 2), and let λ be real. Then −Δu = λu + \|u\|ᵖ⁻²u with zero boundary values has a nonzero solution, even when λ exceeds the first eigenvalue.

**How the definition helps.** Solutions are the critical points of the energy I(u) = ∫(\|∇u\|² − λu²)/2 − ∫\|u\|ᵖ/p (our own). Take Y spanned by the Dirichlet eigenfunctions with eigenvalue at most λ, which makes I ≤ 0 on the boundary of Q for large R (our own). Then I &gt; 0 on a small sphere in Z, which links the boundary of Q, so the minimax of I over deformations of Q is positive (our own). The Ambrosetti–Rabinowitz bound gives the Palais–Smale condition, so this level is critical (our own).

**Paper or page:** [Existence of solution for two classes of quasilinear systems defined on a non-reflexive Orlicz-Sobolev Spaces](https://arxiv.org/abs/2401.13955). It says: “(The linking theorem) Let X be a real Banach space with X = Y ⊕ Z, where Y is finite dimensional.”

**Sources:**

- [P. H. Rabinowitz, Minimax Methods in Critical Point Theory with Applications to Differential Equations, CBMS Regional Conference Series in Mathematics 65, AMS (1986)](https://doi.org/10.1090/cbms/065)

### Metric slopes find almost critical points

**Remember:** The strong slope of f at x is lim sup max(f(x) − f(y), 0)/d(x,y) as y → x with y ≠ x, or 0 if x is isolated.

*Makes the theorem clean to state or prove.* MSC 58E05 (Abstract critical point theory (Morse theory, Lyusternik-Shnirel'man theory, etc.) in infinite-dimensional spaces). arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The strong slope of f at a point x with finite value is its steepest local rate of descent. It is the limit superior of max(f(x) − f(y), 0)/d(x,y) as y tends to x with y ≠ x. It is zero at an isolated point.

**Problem.** Let f be lower semicontinuous, bounded below, and finite somewhere on a complete metric space, allowing the value +∞. There are points whose values approach its infimum and whose strong slopes approach zero.

**How the definition helps.** Ekeland's variational principle gives, for each ε &gt; 0, a near-minimizer x with f(x) − f(y) ≤ ε d(x,y) for every y (our own). Dividing by d(x,y) bounds the strong slope at x by ε, while the values approach the infimum (our own).

**Paper or page:** [Slopes and Moreau-Rockafellar Theorem](https://arxiv.org/abs/2309.03505). It says: “Let (M, ρ) be a complete metric space and let f : M → ℝ ∪ {+∞} be a proper lower semicontinuous and bounded below function.”

**Sources:**

- [Milen Ivanov, Nadia Zlateva, Slopes and Moreau-Rockafellar Theorem](https://arxiv.org/abs/2309.03505)

### Palais–Smale compactness gives minimizers

**Remember:** The Palais–Smale condition requires every sequence with bounded values and derivative norms tending to zero to have a convergent subsequence.

*Rules out counterexamples.* MSC 58E05 (Abstract critical point theory (Morse theory, Lyusternik-Shnirel'man theory, etc.) in infinite-dimensional spaces). arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Palais–Smale condition asks for compactness only along nearly stationary sequences: every sequence with bounded values and derivative norms tending to zero has a convergent subsequence.

**Problem.** Let f be a continuously differentiable real-valued function on a real Hilbert space. If f is bounded below and satisfies the Palais–Smale condition, it attains its infimum.

**How the definition helps.** Ekeland's variational principle gives a minimizing sequence that is also nearly stationary, so the condition gives a convergent subsequence, and continuity makes its limit a minimizer (our own). On the real line exp(−x) is bounded below but has no minimum, because its nearly stationary sequences escape to infinity (our own).

**Wikipedia:** [Palais–Smale compactness condition](https://en.wikipedia.org/wiki/Palais%E2%80%93Smale_compactness_condition). It says: “if every sequence {uₖ} ⊂ H such that: {I\[uₖ\]} is bounded, and I′\[uₖ\] → 0 in H has a convergent subsequence in H.”

**Sources:** none listed.

### Ray maxima give Nehari minimax

**Remember:** For f(u) = ‖u‖²/2 − B(u)/p with p &gt; 2 and p-homogeneous positive B, the Nehari set consists of all nonzero u where ‖u‖² = B(u).

*True by definition.* MSC 58E05 (Abstract critical point theory (Morse theory, Lyusternik-Shnirel'man theory, etc.) in infinite-dimensional spaces). arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let f(u) = ‖u‖²/2 − B(u)/p be an energy on a nonzero real Banach space, with p &gt; 2. Here B is continuous, positive away from zero, and satisfies B(tu) = tᵖB(u) for t &gt; 0. The Nehari set is the set of nonzero u with ‖u‖² = B(u).

**Problem.** Among continuous paths from zero to a nonzero point of nonpositive energy, the infimum of the path maxima of f equals the infimum of f on the Nehari set.

**How the definition helps.** Along each ray t ↦ tu the energy rises to one maximum and then falls without bound, and that maximum lies on the Nehari set (our own). So a ray continued past its peak to negative energy is an admissible path whose maximum is a Nehari value, which gives one inequality (our own). Conversely, homogeneity gives ‖u‖² &gt; B(u) for small nonzero u, while an endpoint of nonpositive energy has ‖u‖² &lt; B(u) (our own). So every admissible path crosses the Nehari set, where its energy is at least the Nehari infimum (our own).

**Paper or page:** [Entire Nodal Solutions with Prescribed Symmetry to Caffarelli-Kohn-Nirenberg Equations](https://arxiv.org/abs/2511.11543). It says: “beginning at 0 with non-trivial endpoint of non-positive energy”

**Sources:**

- [Edward Chernysh, Entire Nodal Solutions with Prescribed Symmetry to Caffarelli-Kohn-Nirenberg Equations](https://arxiv.org/abs/2511.11543)

### Broken geodesics retain sublevel topology

**Remember:** A broken geodesic for a time partition is a path that runs along a shortest constant-speed geodesic on each subinterval between its endpoints.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58E10 (Variational problems in applications to the theory of geodesics (problems in one independent variable)). arXiv math.DG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Fix a partition of the time interval. A broken geodesic is a path that, on each interval of the partition, is the shortest geodesic at constant speed between its two end values.

**Problem.** Fix endpoints and an energy bound E for H¹ paths on a compact Riemannian manifold without boundary, with energy the integral of squared speed. For a sufficiently fine partition, this sublevel deformation retracts onto its broken geodesics in the H¹ topology.

**How the definition helps.** Replacing each piece of a path by the shortest geodesic keeps the joints and does not raise energy (our own). Replacing a growing initial part of each piece gives a continuous deformation onto broken geodesics in the H¹ topology, the norm on the path and its first derivative (our own). The energy bound makes each piece short for a fine partition, so the shortest replacement is unique and depends smoothly on its endpoints (our own).

**nLab:** [geodesic](https://ncatlab.org/nlab/show/geodesic). It says: “A geodesic may not globally minimize the distance between its end points.”

**Sources:**

- [Richard S. Palais, Morse theory on Hilbert manifolds (1963)](https://doi.org/10.1016/0040-9383(63)90013-2)
- [Wilhelm Klingenberg, Lectures on Closed Geodesics (1978)](https://doi.org/10.1007/978-3-642-61881-9)

### Bumpiness makes bounded geodesic counts finite

**Remember:** A metric is bumpy if every periodic Jacobi field along any nonconstant closed geodesic is a constant multiple of its velocity.

*Rules out counterexamples. Confidence: medium.* MSC 58E10 (Variational problems in applications to the theory of geodesics (problems in one independent variable)). arXiv math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Jacobi field along a geodesic is a solution of the linearized geodesic equation. A metric is bumpy if, on every nonconstant closed geodesic, each periodic Jacobi field is a constant multiple of the velocity.

**Problem.** On a compact Riemannian manifold without boundary, a bumpy metric has finitely many closed unit-speed geodesics below each length bound, up to time shift.

**How the definition helps.** A family of nearby closed geodesics would give another periodic Jacobi field, so bumpiness isolates each closed geodesic up to time shift (our own). Periods are bounded below by the injectivity radius, so compactness makes infinitely many orbits of bounded length accumulate at a closed orbit, which contradicts isolation. On the round sphere the great circles vary continuously with their planes (our own counterexample).

**Paper or page:** [Morse Index bound of simple closed geodesics on 2-spheres and strong Morse Inequalities](https://arxiv.org/abs/2303.00644). It says: “This induces a nontrivial Jacobi field of w and contradicts to the fact that the metric is bumpy.”

**Sources:**

- [Wilhelm Klingenberg, Lectures on Closed Geodesics (1978)](https://doi.org/10.1007/978-3-642-61881-9)
- [Dongyeong Ko, Morse Index bound of simple closed geodesics on 2-spheres and strong Morse Inequalities](https://arxiv.org/abs/2303.00644)

### Conjugate endpoints detect Hessian nullity

**Remember:** The conjugate multiplicity at v is the dimension of the kernel of the exponential map's derivative at v.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58E10 (Variational problems in applications to the theory of geodesics (problems in one independent variable)). arXiv math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The exponential map sends an initial velocity v to the point at time one on the geodesic with that velocity. The conjugate multiplicity at v is the dimension of the kernel of the derivative of this map at v. The kernel consists of the changes of initial velocity that leave the endpoint fixed to first order (our own).

**Problem.** Along a Riemannian geodesic with fixed endpoints, the dimension of the kernel of the energy Hessian equals the conjugate multiplicity at the final endpoint.

**How the definition helps.** Each such change of initial velocity differentiates to a Jacobi field, a solution of the linearized geodesic equation, that is zero at both ends (our own). The second variation formula shows that these Jacobi fields are exactly the kernel of the fixed-endpoint energy Hessian (our own).

**Paper or page:** [On the Cut Locus of Submanifolds of a Finsler Manifold](https://arxiv.org/abs/2307.11045). It says: “J is a Jacobi field along γ, satisfying J(0) = 0 = J(t).”

**Sources:**

- [Wilhelm Klingenberg, Lectures on Closed Geodesics (1978)](https://doi.org/10.1007/978-3-642-61881-9)
- [Aritra Bhowmick, Sachchidanand Prasad, On the Cut Locus of Submanifolds of a Finsler Manifold](https://arxiv.org/abs/2307.11045)

### Constant loops give Morse–Bott minima

**Remember:** A submanifold C of minima is Morse–Bott if at each x ∈ C the Hessian has kernel TₓC and is a bounded isomorphism from TₓC's orthogonal complement to its dual.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58E10 (Variational problems in applications to the theory of geodesics (problems in one independent variable)). arXiv math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A submanifold C of minima is Morse–Bott if, at each x in C, the Hessian vanishes exactly on the directions along C and is nondegenerate across C. That is, it has kernel TₓC and gives a bounded isomorphism from the orthogonal complement of TₓC onto that complement's dual.

**Problem.** For loops of square integrable speed on a closed Riemannian manifold, the constant loops form a Morse–Bott submanifold of energy minima.

**How the definition helps.** Moving the base point keeps a loop constant and its energy zero, so these directions form the kernel (our own). Across C the Hessian is a positive multiple of the integral of the squared derivative of the variation field (our own). The periodic Poincaré inequality bounds every mean-zero field by that integral, which gives invertibility (our own).

**nLab:** [Morse theory](https://ncatlab.org/nlab/show/Morse+theory). It says: “Morse theory is the method of studying the topology of a smooth manifold M by the study of Morse functions M → ℝ and their associated gradient flows.”

**Sources:**

- [Wolfgang Ziller, The free loop space of globally symmetric spaces (1977)](https://doi.org/10.1007/BF01390161)
- [Wilhelm Klingenberg, Lectures on Closed Geodesics (1978)](https://doi.org/10.1007/978-3-642-61881-9)

### Free homotopy prevents constant minimizers

**Remember:** Loops are freely homotopic if one continuously deforms into the other with a moving base point, and their class is nontrivial if it holds no constant loop.

*Rules out counterexamples.* MSC 58E10 (Variational problems in applications to the theory of geodesics (problems in one independent variable)). arXiv math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Two loops are freely homotopic if one deforms continuously into the other while the base point may move. A free homotopy class is nontrivial if it contains no constant loop.

**Problem.** Every nontrivial free homotopy class on a closed Riemannian manifold has an energy-minimizing closed geodesic.

**How the definition helps.** By the Cauchy–Schwarz inequality, loops of bounded energy are equicontinuous, so a minimizing sequence has a uniformly convergent subsequence (our own). The limit stays in the class because uniformly close loops are homotopic, and lower semicontinuity of energy makes it a minimizer (our own). Variations may move the base point, so the first variation makes the minimizer a smooth closed geodesic (our own). In the trivial class the minimizer is a constant loop, which is not a closed geodesic (our own).

**Paper or page:** [On the space of metrics with non-positive curvature](https://arxiv.org/abs/2506.19983). It says: “in particular there is a smooth closed geodesic γ₁ ∈ β.”

**Sources:**

- [Wilhelm Klingenberg, Lectures on Closed Geodesics (1978)](https://doi.org/10.1007/978-3-642-61881-9)

### Free loop variations rule out corners

**Remember:** Free loop energy integrates squared speed over one period for loops with square-integrable speed, while variations may move the common start-end join.

*Rules out counterexamples.* MSC 58E10 (Variational problems in applications to the theory of geodesics (problems in one independent variable)). arXiv math.DG. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Free loop energy is the integral of squared speed over one period of a loop with square-integrable speed on a Riemannian manifold. Its variations may move the join, the common starting and ending point, as well as the rest of the loop.

**Problem.** Every critical point of the free loop energy is a smooth periodic geodesic, possibly constant. A single geodesic arc meeting its starting point with a different velocity cannot be critical.

**How the definition helps.** Variations away from the join give the geodesic equation, so the loop is a smooth geodesic on the open interval (our own). Integration by parts pairs the difference of the outgoing and incoming velocities with the displacement of the join, so criticality for all displacements forces the velocities to agree (our own).

**Wikipedia:** [Closed geodesic](https://en.wikipedia.org/wiki/Closed_geodesic). It says: “closed geodesics of period 1 are precisely the critical points of the energy function E : ΛM → ℝ”

**Sources:**

- [Wilhelm Klingenberg, Lectures on Closed Geodesics (1978)](https://doi.org/10.1007/978-3-642-61881-9)

### Jacobi interpolation gives a matrix index

**Remember:** A broken Jacobi field along a geodesic is a continuous variation field vanishing at both endpoints that solves the Jacobi equation on each partition interval.

*True by definition.* MSC 58E10 (Variational problems in applications to the theory of geodesics (problems in one independent variable)). arXiv math.DG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A broken Jacobi field along a geodesic is a continuous variation field that vanishes at both endpoints. On each interval of a chosen partition it solves the Jacobi equation, which is the linearized geodesic equation.

**Problem.** For a sufficiently fine partition, the fixed-endpoint energy Hessian along a Riemannian geodesic has the same index on broken Jacobi fields as on all variations. The index is the largest dimension of a space on which the Hessian is negative definite.

**How the definition helps.** Every variation is its broken Jacobi interpolant plus a field vanishing at every joint, and integration by parts makes the two parts orthogonal for the Hessian (our own). On short segments with fixed ends the Hessian is positive, so the second part adds no negative directions and the index is unchanged (our own). For a fine partition the values at the joints determine a broken Jacobi field, so the index is that of a finite matrix (our own).

**Wikipedia:** [Jacobi field](https://en.wikipedia.org/wiki/Jacobi_field). It says: “values of J and D/dt J at one point of γ uniquely determine the Jacobi field.”

**Paper or page:** [The Morse index theorem in the case of two variable endpoints in conic Finsler manifolds](https://arxiv.org/abs/2302.00611). It says: “Equality holds only if u(t) = v(t) for all t ∈ \[a,b\].”

**Sources:**

- [Wilhelm Klingenberg, Lectures on Closed Geodesics (1978)](https://doi.org/10.1007/978-3-642-61881-9)
- [Guangcun Lu, The Morse index theorem in the case of two variable endpoints in conic Finsler manifolds](https://arxiv.org/abs/2302.00611)

### Relative sweepouts find nonconstant geodesics

**Remember:** A relative sweepout maps a disk into H¹ loops with constant-loop boundary, and its class's width is the infimum over deformed sweepouts of peak energy.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58E10 (Variational problems in applications to the theory of geodesics (problems in one independent variable)). arXiv math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A relative sweepout is a continuous map from a disk into H¹ loops, those with square-integrable velocity, that sends the boundary circle to constant loops. Its class consists of the sweepouts that deformations reach while they keep the boundary in constant loops and fix one marked boundary value. The width of a class is the infimum over its sweepouts of the largest energy reached.

**Problem.** On a compact Riemannian manifold without boundary, every nonzero relative sweepout class has positive width, equal to the energy of a nonconstant closed geodesic. A class is zero when it contains a sweepout made only of constant loops.

**How the definition helps.** All loops of small enough energy retract continuously onto the constant loops, so a class whose sweepouts all stay low would deform into constants and be zero (our own). So every nonzero class has positive width, and Palais–Smale compactness with the deformation theorem gives a nonconstant closed geodesic at that height (our own).

**Wikipedia:** [Lyusternik–Fet theorem](https://en.wikipedia.org/wiki/Lyusternik%E2%80%93Fet_theorem). It says: “on every compact Riemannian manifold there exists a closed geodesic.”

**Sources:**

- [Wilhelm Klingenberg, Lectures on Closed Geodesics (1978)](https://doi.org/10.1007/978-3-642-61881-9)

### Volume normalization makes Einstein metrics the critical points of total scalar curvature

**Remember:** On a closed n-manifold, the normalized total scalar curvature of g is ∫R dV divided by volume to the power (n − 2)/n so constant rescalings leave it unchanged.

*Makes the theorem clean to state or prove.* MSC 58E11 (Critical metrics), 53C25, 53C21. arXiv math.DG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** On a closed n-manifold, the normalized total scalar curvature of g is ∫R dV divided by the volume to the power (n − 2)/n. The power is chosen so that multiplying g by a constant does not change the value.

**Problem.** For n ≥ 3, a metric is a critical point of this functional exactly when it is Einstein, that is, Ric = λg for a constant λ. Among metrics in one conformal class, the critical points are exactly the metrics of constant scalar curvature.

**How the definition helps.** The volume factor adds a multiple of g to the gradient of the functional, so Einstein metrics with λ ≠ 0 can be critical (our own). The gradient is (R/2 − c)g − Ric for a constant c, so a critical metric has Ric equal to a function times g (our own). Schur's lemma makes that function constant for n ≥ 3 (our own). In a conformal class only variations φg are allowed, and criticality then says only that R is constant (our own).

**Wikipedia:** [Yamabe invariant](https://en.wikipedia.org/wiki/Yamabe_invariant). It says: “The exponent in the denominator is chosen so that the functional is scale-invariant: for every positive real constant c, it satisfies ℰ(cg) = ℰ(g).”

**Sources:**

- [J. M. Lee and T. H. Parker, The Yamabe problem, Bull. Amer. Math. Soc. 17 (1987) 37–91](https://doi.org/10.1090/s0273-0979-1987-15514-5)

### Free boundary coordinates are Steklov eigenfunctions

**Remember:** A free boundary minimal surface in the unit ball has zero mean curvature and meets the sphere orthogonally; a Steklov σ-eigenfunction u is harmonic with outward normal derivative σu.

*True by definition.* MSC 58E12 (Variational problems concerning minimal surfaces (problems in two independent variables)). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A free boundary minimal surface in the unit ball has zero mean curvature and meets the boundary sphere at right angles. A Steklov eigenfunction with eigenvalue σ is a harmonic function whose outward normal derivative equals σ times its boundary value.

**Problem.** Each nonzero coordinate function of a compact free boundary minimal surface in the Euclidean unit ball has Steklov eigenvalue one for the induced metric.

**How the definition helps.** The surface meets the sphere at right angles, so its outward unit conormal, tangent to the surface and normal to its boundary, is the position vector. The outward derivative of each coordinate is that coordinate of the conormal, which is the coordinate itself, so σ = 1 (our own explanation). Each coordinate is harmonic on the surface because the Laplacian of the position vector is the mean curvature vector, which is zero.

**Paper or page:** [Non planar free boundary minimal disks into ellipsoids](https://arxiv.org/abs/2304.12111v2). It says: “free boundary minimal immersion such that”

**Sources:**

- [A. Fraser and R. Schoen, Sharp eigenvalue bounds and minimal surfaces in the ball](https://doi.org/10.1007/s00222-015-0604-x)

### Positive curvature makes stable surfaces spherical

**Remember:** A two-sided minimal surface has zero first variation of area and a continuous unit normal, and is stable if every normal variation has nonnegative second derivative of area.

*True by definition.* MSC 58E12 (Variational problems concerning minimal surfaces (problems in two independent variables)). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A minimal surface, one with zero first variation of area, is two-sided if it has a continuous unit normal. A two-sided minimal surface is stable if every normal variation has nonnegative second derivative of area.

**Problem.** In an oriented three-manifold of positive scalar curvature, each component of a closed two-sided stable minimal surface is a sphere.

**How the definition helps.** On a closed surface the constant normal speed is allowed, and it removes the derivative term from the second derivative of area. Stability and the Gauss equation then give that twice the total Gauss curvature is at least the integral of the positive scalar curvature (our own explanation). Each component is orientable, so the Gauss–Bonnet theorem makes it a sphere.

**Paper or page:** [Minimal surfaces and comparison geometry](https://arxiv.org/abs/2510.04481v1). It says: “then each component of a closed two-sided stable minimal surface”

**Sources:**

- [R. Schoen and S.-T. Yau, Existence of Incompressible Minimal Surfaces and the Topology of Three Dimensional Manifolds with Non-Negative Scalar Curvature (1979)](https://doi.org/10.2307/1971247)

### Strict convexity makes minimal graphs unique

**Remember:** A minimal graph is the graph of u whose area ∫√(1 + \|∇u\|²) has integrand strictly convex in ∇u and zero first derivative for every smooth boundary-fixing variation.

*True by definition.* MSC 58E12 (Variational problems concerning minimal surfaces (problems in two independent variables)). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A minimal graph is the graph of a function u that is stationary for the area ∫√(1 + \|∇u\|²). Stationary means that every smooth variation fixing the boundary values has zero first derivative of area. The area integrand is strictly convex in ∇u.

**Problem.** On a bounded connected planar domain with smooth boundary, two scalar minimal graphs smooth up to the boundary coincide if their boundary values agree.

**How the definition helps.** Take two such graphs u and v with equal boundary values. The area of u + t(v − u) is strictly convex in t unless ∇u = ∇v everywhere (our own explanation). A strictly convex function cannot have zero derivative at both t = 0 and t = 1. Hence ∇u = ∇v, and equal boundary values on a connected domain force u = v.

**Paper or page:** [The Dirichlet problem for the minimal surface system on smooth domains](https://arxiv.org/abs/2506.23245v1). It says: “Then there exists a unique solution”

**Sources:**

- [H. Jenkins and J. Serrin, Variational problems of minimal surface type II. Boundary value problems for the minimal surface equation (1966)](https://doi.org/10.1007/bf00282252)

### Three boundary points prevent disk collapse

**Remember:** A Plateau disk for a simple closed curve Γ harmonically extends a uniform limit of one-way circle homeomorphisms onto Γ, normalized by fixing three cyclic-order images.

*Rules out counterexamples. Confidence: medium.* MSC 58E12 (Variational problems concerning minimal surfaces (problems in two independent variables)). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A Plateau disk for a simple closed curve Γ in Euclidean space is the harmonic extension of a boundary map from the circle onto Γ. The boundary map must be a uniform limit of homeomorphisms that run around Γ in one direction. The disk is normalized if it sends three fixed points of the circle to three prescribed points of Γ in the same cyclic order.

**Problem.** Every sequence of normalized Plateau disks spanning the same curve with uniformly bounded Dirichlet energy has a uniformly convergent subsequence on the closed disk.

**How the definition helps.** Without the three points, conformal maps of the disk can squeeze almost the whole boundary towards one point without changing the energy (our own explanation). With them, the Courant–Lebesgue estimate on short arcs and the monotone boundary maps give uniform continuity across the family. The Arzelà–Ascoli theorem then gives a uniformly convergent subsequence on the boundary, and the maximum principle carries this convergence into the disk.

**Wikipedia:** [Plateau's problem](https://en.wikipedia.org/wiki/Plateau%27s_problem). It says: “Douglas minimized the now-named Douglas integral, while Radó minimized the "energy".”

**Sources:**

- [J. Douglas, Solution of the problem of Plateau (1931)](https://doi.org/10.1090/s0002-9947-1931-1501590-9)

### Finite energy removes punctures

**Remember:** A finite-energy harmonic map on a punctured disk has finite Dirichlet energy, half the integral of its squared derivative, and is critical under variations supported inside.

*Rules out counterexamples.* MSC 58E20 (Harmonic maps, etc.). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Dirichlet energy of a map is half the integral of its squared derivative. A harmonic map on a punctured disk is a critical point of this energy under changes supported inside the domain. It has finite energy if this integral over the punctured disk is finite.

**Problem.** A smooth harmonic map from a punctured disk to a closed Riemannian manifold extends smoothly across the puncture if its energy is finite.

**How the definition helps.** Finite energy makes the energy on disks shrinking to the puncture tend to zero. Small energy on small disks is what the small-energy regularity theorem needs, so the map extends with continuous first derivatives (our own explanation). The harmonic map equation then gives smoothness (our own explanation). The circle map with angle log \|z\| winds endlessly near zero and has infinite energy (our own example).

**Paper or page:** [Compactness of harmonic maps of surfaces with regular nodes](https://arxiv.org/abs/2012.14040v2). It says: “then f can be extended to D in C¹.”

**Sources:**

- [J. Sacks and K. Uhlenbeck, The Existence of Minimal Immersions of 2-Spheres (1981)](https://doi.org/10.2307/1971131)

### Gradient flow dissipates map energy

**Remember:** Harmonic map heat flow moves a map along the negative L² gradient of Dirichlet energy, half the integrated squared derivative, with L² integrating pointwise velocity inner products.

*True by definition.* MSC 58E20 (Harmonic maps, etc.). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Dirichlet energy of a map is half the integral of its squared derivative. Harmonic map heat flow moves a map along the negative gradient of this energy. The gradient uses the L² inner product, which integrates the pointwise inner product of two velocities.

**Problem.** Along a smooth harmonic map heat flow on a compact domain without boundary, the energy derivative equals minus the integral of squared speed.

**How the definition helps.** The velocity is minus the gradient, so the chain rule gives the energy derivative as minus the integrated squared speed (our own explanation). The first variation formula identifies the velocity with the tension field, the trace of the second derivative, which gives the usual heat equation.

**Wikipedia:** [Harmonic map](https://en.wikipedia.org/wiki/Harmonic_map). It says: “the Laplacian of f can be thought of as the gradient of the Dirichlet energy”

**Sources:**

- [J. Eells Jr. and J. H. Sampson, Harmonic Mappings of Riemannian Manifolds (1964)](https://doi.org/10.2307/2373037)

### Harmonic forms classify harmonic circle maps

**Remember:** A harmonic one-form on a Riemannian manifold is closed and divergence-free; differentiating a unit-circle map's local angles, up to 2πℤ constants, gives a global closed one-form.

*Makes the theorem clean to state or prove.* MSC 58E20 (Harmonic maps, etc.). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A harmonic one-form on a Riemannian manifold is a closed one-form with zero divergence. For a map to the unit circle, local choices of angle differ by constants in 2πℤ, so their derivatives form one global closed one-form.

**Problem.** Each homotopy class of maps from a connected closed Riemannian manifold to the unit circle contains exactly one harmonic map up to rotation.

**How the definition helps.** A circle map is harmonic exactly when the one-form of its angle derivatives is a harmonic form. So harmonic maps match harmonic one-forms whose loop integrals, the angle changes, lie in 2πℤ and fix the homotopy class (our own explanation). The Hodge theorem gives exactly one harmonic form with those integrals, and integrating it modulo 2π recovers the map up to its starting angle.

**nLab:** [Hodge theorem](https://ncatlab.org/nlab/show/Hodge+theorem). It says: “has precisely one harmonic cocycle reprentative.”

**Sources:** none listed.

### Hopf differentials make harmonic spheres conformal

**Remember:** The Hopf differential of a surface map u is the dz² part of its pullback metric in complex coordinate z, vanishing exactly where du scales all directions equally, possibly by zero.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58E20 (Harmonic maps, etc.). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Hopf differential of a surface map u is the dz² part of the pulled-back metric in a complex coordinate z. It vanishes exactly where the derivative scales all directions equally, possibly by zero, so it measures the failure of weak conformality (our own explanation).

**Problem.** Every smooth harmonic map from the Riemann sphere to a Riemannian manifold is weakly conformal, meaning its derivative is conformal or zero.

**How the definition helps.** The harmonic map equation makes the Hopf differential holomorphic. On the Riemann sphere every holomorphic quadratic differential is zero, so the map is weakly conformal.

**Paper or page:** [New examples of harmonic maps to the hyperbolic plane via Bäcklund transformation](https://arxiv.org/abs/2112.06601v3). It says: “the Hopf differential of u is holomorphic”

**Sources:** none listed.

### Kähler splitting makes holomorphic maps minimize energy

**Remember:** For u from a Riemann surface to a Kähler manifold, the antiholomorphic energy is ∫ ½\|b − Ja\|² in positive-frame derivatives a, b, and u is holomorphic exactly when b = Ja.

*True by definition. Confidence: medium.* MSC 58E20 (Harmonic maps, etc.). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let u map a Riemann surface with a compatible metric to a Kähler manifold with Kähler form ω(v,w) = g(Jv,w). Let a and b be the derivatives of u along a positively oriented orthonormal frame. The antiholomorphic energy of u is ∫ ½\|b − Ja\|², and u is holomorphic exactly when b = Ja.

**Problem.** A holomorphic map from a closed Riemann surface to a Kähler manifold minimizes Dirichlet energy among all smoothly homotopic maps.

**How the definition helps.** Expanding the square shows that the Dirichlet energy equals ∫ u\*ω plus the antiholomorphic energy (our own explanation). By Stokes' theorem ∫ u\*ω depends only on the homotopy class. A holomorphic map has b = Ja, so its antiholomorphic energy is zero and it minimizes.

**Wikipedia:** [Calibrated geometry](https://en.wikipedia.org/wiki/Calibrated_geometry). It says: “the calibrated submanifolds are the complex submanifolds.”

**Sources:** none listed.

### Nonpositive target curvature keeps the harmonic map heat flow from blowing up

**Remember:** Harmonic map heat flow follows the tension field, minus Dirichlet energy gradient; for target sectional curvature ≤ 0, energy density e has (∂/∂t − Δ)e ≤ Ce, C ≥ 0, domain Ricci ≥ −C.

*Rules out counterexamples.* MSC 58E20 (Harmonic maps, etc.), 53E99, 35K55. arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The harmonic map heat flow moves a map in the direction of its tension field, the negative gradient of the Dirichlet energy. Let the target have nonpositive sectional curvature. Then the energy density e satisfies (∂/∂t − Δ)e ≤ Ce along the flow, where C bounds the negative part of the domain's Ricci curvature.

**Problem.** For closed M and N with N of nonpositive sectional curvature, the flow from every smooth map exists for all time and subconverges to a homotopic harmonic map (Eells–Sampson). Without the curvature condition the flow can blow up in finite time.

**How the definition helps.** When the target has nonpositive sectional curvature, e satisfies (∂/∂t − Δ)e ≤ Ce along the flow, where C bounds the negative part of the domain's Ricci curvature. Together with the decreasing energy, this inequality bounds the gradient for all time by a mean-value argument, so the flow never blows up (our own). Chang, Ding and Ye found flows from the disk into the round 2-sphere, with fixed boundary values, that blow up in finite time (our own). There a harmonic sphere bubbles off, and a target of nonpositive curvature has no nonconstant harmonic spheres (our own).

**Wikipedia:** [Harmonic map](https://en.wikipedia.org/wiki/Harmonic_map). It says: “Then for any continuously differentiable map f from M to N, the maximal harmonic map heat flow { fₜ : 0 &lt; t &lt; T } with initial data f has T = ∞”

**Sources:**

- [J. Eells and J. H. Sampson, Harmonic mappings of Riemannian manifolds, Amer. J. Math. 86 (1964) 109–160](https://doi.org/10.2307/2373037)
- [K.-C. Chang, W. Y. Ding and R. Ye, Finite-time blow-up of the heat flow of harmonic maps from surfaces, J. Differential Geom. 36 (1992) 507–515](https://doi.org/10.4310/jdg/1214448751)

### Product energy separates harmonic maps

**Remember:** A harmonic map is critical for Dirichlet energy, half the integrated squared derivative, which into a sum-metric product equals the sum of the two component energies.

*True by definition.* MSC 58E20 (Harmonic maps, etc.). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A harmonic map is a critical point of Dirichlet energy, half the integral of the squared derivative. Into a product with the sum metric, the energy of a map is the sum of the energies of its two components.

**Problem.** A smooth map from a closed Riemannian manifold into a Riemannian product is harmonic exactly when both component maps are harmonic.

**How the definition helps.** Varying one component at a time tests each energy derivative independently, so the map is critical exactly when each component is (our own explanation).

**nLab:** [harmonic map](https://ncatlab.org/nlab/show/harmonic+map). It says: “which is a critical point of the Dirichlet kinetic energy functional”

**Sources:**

- [J. Eells Jr. and J. H. Sampson, Harmonic Mappings of Riemannian Manifolds (1964)](https://doi.org/10.2307/2373037)

### Subcritical energy preserves homotopy in limits

**Remember:** On a fixed closed Riemannian surface, the Sacks–Uhlenbeck energy ∫ (1 + \|du\|²)ᵅ with α &gt; 1 bounds du in L²ᵅ, with 2α above dimension 2.

*Rules out counterexamples. Confidence: medium.* MSC 58E20 (Harmonic maps, etc.). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** On a fixed closed Riemannian surface, the Sacks–Uhlenbeck energy of a map u is ∫ (1 + \|du\|²)ᵅ with α &gt; 1. A bound on it bounds the derivative in L²ᵅ, with exponent 2α above the surface dimension 2.

**Problem.** Fix α &gt; 1 and a closed Riemannian target, and consider continuous maps from the surface with weak derivative in L²ᵅ. Every sequence of such maps with uniformly bounded Sacks–Uhlenbeck energy has a uniformly convergent subsequence, whose maps are eventually homotopic to its limit.

**How the definition helps.** An energy bound bounds the derivatives in L²ᵅ with 2α above the dimension 2, so the Sobolev embedding makes the maps uniformly Hölder continuous (our own explanation). The Arzelà–Ascoli theorem then gives a uniformly convergent subsequence. Maps uniformly close to the limit are homotopic to it by joining values with short geodesics. At α = 1 this fails, because conformal automorphisms of the round sphere can concentrate at a point.

**Paper or page:** [Existence and Stability of α-harmonic Maps](https://arxiv.org/abs/2208.07995v1). It says: “it has a vanishing α-tension field.”

**Sources:**

- [J. Sacks and K. Uhlenbeck, The Existence of Minimal Immersions of 2-Spheres (1981)](https://doi.org/10.2307/1971131)

### Surface rescaling preserves harmonic morphisms

**Remember:** A harmonic morphism is a smooth map φ between Riemannian manifolds such that f ∘ φ is harmonic whenever f is harmonic on a target open set.

*True by definition.* MSC 58E20 (Harmonic maps, etc.). arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A harmonic morphism is a smooth map φ between Riemannian manifolds that pulls harmonic functions back to harmonic functions. That is, f ∘ φ is harmonic whenever f is harmonic on an open set of the target.

**Problem.** Multiplying the metric of a target surface by any smooth positive function preserves every harmonic morphism into that surface.

**How the definition helps.** On a surface, multiplying the metric by a positive function λ multiplies the Laplacian by 1/λ, so the harmonic functions stay the same (our own explanation). The definition tests only these functions, so every harmonic morphism stays one.

**Wikipedia:** [Harmonic morphism](https://en.wikipedia.org/wiki/Harmonic_morphism). It says: “This means that, at least for local studies, the codomain can be chosen to be the complex plane with its standard flat metric.”

**Sources:**

- [B. Fuglede, Harmonic morphisms between Riemannian manifolds (1978)](https://doi.org/10.5802/aif.691)
- [T. Ishihara, A mapping of Riemannian manifolds which preserves harmonic functions (1979)](https://doi.org/10.1215/kjm/1250522428)

### Clifford multiplication makes Dirac operators elliptic

**Remember:** A first-order operator is Dirac-type when its principal symbol σ(ξ), replacing derivatives by covector ξ without i, satisfies σ(ξ)² = −\|ξ\|² times the identity.

*True by definition. Confidence: medium.* MSC 58J05 (Elliptic equations on manifolds, general theory). arXiv math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The principal symbol σ(ξ) of a first-order operator replaces its derivatives by a covector ξ, here without a factor of i. The operator is Dirac-type if σ(ξ)² = −\|ξ\|² times the identity for every covector ξ.

**Problem.** Every Riemannian Dirac-type operator is elliptic, meaning its symbol is invertible for every nonzero covector.

**How the definition helps.** For ξ ≠ 0, the map −σ(ξ)/\|ξ\|² is an inverse of σ(ξ), so the symbol is invertible. This Riemannian argument is our own generalization of the cited Euclidean example.

**nLab:** [Dirac operator](https://ncatlab.org/nlab/show/Dirac+operator). It says: “In Euclidean space the Dirac operator is elliptic, but not in Minkowski space.”

**Sources:** none listed.

### Defining the Laplacian as d\*d makes it symmetric and nonnegative

**Remember:** The nonnegative Laplacian is Δ = d\*d for the differential d and its formal adjoint d\*, so ∫ (Δf) g = ∫ ⟨df, dg⟩ for compactly supported smooth f and g.

*True by definition.* MSC 58J05 (Elliptic equations on manifolds, general theory), 35J05. arXiv math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Define the nonnegative Laplacian as Δ = d\*d, where d sends a function to its differential and d\* is its formal adjoint. So ∫ (Δf) g = ∫ ⟨df, dg⟩ for compactly supported smooth f and g (our own).

**Problem.** On smooth compactly supported functions on a Riemannian manifold, the nonnegative Laplacian is symmetric, and its quadratic form is nonnegative.

**How the definition helps.** The pairing ⟨df, dg⟩ is symmetric in f and g and nonnegative when f = g, which proves both claims at once (our own argument). With the divergence definition each claim needs Green's formula (our own).

**Wikipedia:** [Laplace–Beltrami operator](https://en.wikipedia.org/wiki/Laplace%E2%80%93Beltrami_operator). It says: “are formal adjoints, in the sense that for a compactly supported function”

**Sources:** none listed.

### The commutator definition makes first-order symbols independent of coordinates

**Remember:** The symbol of a first-order linear differential operator D on vector bundle sections is σ<sub>D</sub>(x, ξ)u(x) = D(fu)(x) − f(x)Du(x) for dfₓ = ξ and any smooth section u.

*True by definition. Confidence: medium.* MSC 58J05 (Elliptic equations on manifolds, general theory), 35S05. arXiv math.AP, math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The symbol of a first-order linear differential operator D on sections of a vector bundle E is its commutator with multiplication by a function. At a point x, for a covector ξ, choose f with dfₓ = ξ; then σ<sub>D</sub>(x,ξ)u(x) = D(fu)(x) − f(x)Du(x) for every smooth section u.

**Problem.** At each x, the commutator depends only on the differential df at x and acts linearly on the fiber Eₓ. So the first-order symbol does not depend on the choice of coordinates.

**How the definition helps.** The commutator uses no coordinates, so once it is well defined it is the same in every chart (our own argument). In local coordinates the product rule cancels every derivative of u and every term of order zero, so the result depends only on dfₓ and linearly on u(x).

**nLab:** [symbol of a differential operator](https://ncatlab.org/nlab/show/symbol+of+a+differential+operator). It says: “where in the commutator on the right we regard multiplication by f as an endomorphism of Γ(E).”

**Sources:** none listed.

### Compact graph domains give finiteness

**Remember:** A Hilbert complex chains Hilbert spaces via closed densely defined d with d² = 0, and is compact when boundedness of x, dx, and adjoint d⁎x forces a convergent subsequence.

*Rules out counterexamples.* MSC 58J10 (Differential complexes). arXiv math.AP, math.DG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Hilbert complex is a chain of Hilbert spaces linked by closed, densely defined maps d with d² = 0. It is compact when every sequence x with x, dx and d⁎x all bounded has a convergent subsequence, where d⁎ is the adjoint of d.

**Problem.** A compact Hilbert complex with finitely many spaces has closed ranges of d and finite-dimensional cohomology.

**How the definition helps.** Compactness makes the unit ball of the harmonic space, the joint kernel of d and d⁎, compact, so that space is finite-dimensional. In our own argument, suppose unit vectors x perpendicular to the harmonic space have ‖dx‖ + ‖d⁎x‖ → 0. A subsequence would converge to a harmonic unit vector perpendicular to the harmonic space, which is impossible. So ‖dx‖ + ‖d⁎x‖ ≥ c‖x‖ on the perpendicular vectors, which closes the ranges and identifies cohomology with the harmonic space.

**Paper or page:** [Families of Annihilating Skew-Selfadjoint Operators and their Connection to Hilbert Complexes](https://arxiv.org/abs/2307.00946v2). It says: “compact if and only if the embedding dom(S) ↪︎ H is compact.”

**Sources:**

- [J. Brüning and M. Lesch, Hilbert complexes (1992)](https://doi.org/10.1016/0022-1236(92)90147-b)

### Completeness gives one derivative domain

**Remember:** The maximal exterior derivative acts on all L² forms with L² weak derivative; the minimal one acts only on L² limits of compactly supported smooth forms with L²-convergent derivatives.

*Rules out counterexamples.* MSC 58J10 (Differential complexes). arXiv math.AP, math.DG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The maximal exterior derivative acts on every L² form whose weak derivative is also L². The minimal one acts only on L² limits of compactly supported smooth forms whose derivatives also converge in L².

**Problem.** On a complete Riemannian manifold without boundary, the minimal and maximal exterior derivatives on L² forms coincide.

**How the definition helps.** The two derivatives agree if every form of the maximal domain can be cut off to compact support with little change in its derivative. On a complete manifold, distance cutoffs χ have \|∇χ\| ≤ 1/R, so χα → α and d(χα) = χdα + dχ∧α → dα in L². Our own proof then smooths the compactly supported forms. On the incomplete interval (0,1), the constant 1 lies in the maximal domain, but minimal-domain functions vanish at the ends.

**Paper or page:** [Lipschitz-homotopy invariants:L²-cohomology, Roe index and ρ-class](https://arxiv.org/abs/2109.07400v1). It says: “Then the maximal and the minimal domain of the exterior derivative coincide”

**Sources:**

- [M. P. Gaffney, The Heat Equation Method of Milgram and Rosenbloom for Open Riemannian Manifolds (1954)](https://doi.org/10.2307/1969846)

### Exact symbols make Laplacians elliptic

**Remember:** A differential complex is elliptic when its principal symbols, top-order parts with derivatives replaced by ξ, have each image equal to the next kernel at every covector ξ ≠ 0.

*True by definition.* MSC 58J10 (Differential complexes). arXiv math.AP, math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The principal symbol of a differential operator at a covector ξ is its top-order part with each derivative replaced by ξ. A differential complex is elliptic when its sequence of principal symbols is exact at every nonzero covector. That is, each symbol image equals the next symbol kernel.

**Problem.** In a first-order elliptic complex with bundle metrics, the Laplacian DD⁎ + D⁎D has invertible symbol at every nonzero covector. Here D is the differential and D⁎ its adjoint.

**How the definition helps.** The quadratic form of the Laplacian symbol is \|σv\|² + \|τ⁎v\|², where σ is the outgoing symbol and τ the incoming one. So a null vector v lies in ker σ, which exactness makes equal to im τ, and is perpendicular to im τ. Hence v = 0 (our own proof).

**Wikipedia:** [Elliptic complex](https://en.wikipedia.org/wiki/Elliptic_complex). It says: “Elliptic complexes isolate those features common to the de Rham complex and the Dolbeault complex which are essential for performing Hodge theory.”

**Sources:** none listed.

### Antipodal symmetry of symbols makes indices vanish in odd dimensions

**Remember:** The topological index comes from the compactly supported cotangent K-theory class of an elliptic operator's principal symbol, which for order m obeys σ(x, −ξ) = (−1)ᵐσ(x, ξ).

*True by definition.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds), 19L64. arXiv math.DG, math.KT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The topological index of an elliptic operator is computed from the K-theory class of its principal symbol on the cotangent bundle, which has compact support. For a differential operator of order m, the symbol satisfies σ(x, −ξ) = (−1)ᵐσ(x, ξ).

**Problem.** On a closed odd-dimensional manifold, every elliptic differential operator has index zero.

**How the definition helps.** In odd dimension the map ξ ↦ −ξ reverses the orientation of the cotangent bundle, so it changes the sign of the topological index. It fixes the symbol class, because multiplication by (−1)ᵐ is homotopic to the identity through unit complex numbers (our own). So the topological index equals its own negative. The work moves into the index theorem; pseudodifferential symbols need not have this symmetry.

**Wikipedia:** [Atiyah–Singer index theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Singer_index_theorem). It says: “It also vanishes if the manifold X has odd dimension, though there are pseudodifferential elliptic operators whose index does not vanish in odd dimensions.”

**Sources:** none listed.

### Eta phases forget the filling

**Remember:** The reduced eta invariant of boundary Dirac operator D is (η(0) + dim ker D)/2 mod ℤ, using the analytic continuation to s = 0 of η(s) = ∑ sign(λ)\|λ\|⁻ˢ over nonzero eigenvalues.

*True by definition.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds), 58J28. arXiv math.DG, math-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The reduced eta invariant of the boundary Dirac operator D is (η(0) + dim ker D)/2 modulo integers. Here η(s) = ∑ sign(λ)\|λ\|⁻ˢ over nonzero eigenvalues, continued analytically to s = 0, measures the spectral asymmetry of D. It depends only on data on the boundary.

**Problem.** Take two compact spin fillings with the same oriented boundary metric, spin structure and Hermitian bundle with unitary connection, all of product form near the boundary. Their integrals of the index density, the top part of Â times the Chern character, agree modulo integers.

**How the definition helps.** The Atiyah–Patodi–Singer theorem says each integral equals an integer index plus the reduced eta invariant of the same boundary operator. So both integrals equal that invariant modulo integers (our own argument).

**nLab:** [eta invariant](https://ncatlab.org/nlab/show/eta+invariant). It says: “as the boundary correction term for the index formula on a manifold with boundary”

**Sources:**

- [Michael F. Atiyah, Vijay K. Patodi and Isadore M. Singer, Spectral asymmetry and Riemannian Geometry. I (1975)](https://doi.org/10.1017/S0305004100049410)

### Graded tensor products make indices of product operators multiply

**Remember:** Write elliptic P as odd self-adjoint D<sub>P</sub> = \[\[0, P\*\], \[P, 0\]\] with index the even-minus-odd superdimension of ker D<sub>P</sub>, and product of P, Q as D<sub>P</sub> ⊗ 1 + ε ⊗ D<sub>Q</sub> for grading ε.

*True by definition.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds), 19K56. arXiv math.DG, math.KT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Write a first-order elliptic operator P as the odd self-adjoint operator D<sub>P</sub> = \[\[0, P\*\], \[P, 0\]\] on a graded space. Its index is the superdimension of ker D<sub>P</sub>, the even dimension minus the odd dimension. The product of P and Q is D = D<sub>P</sub> ⊗ 1 + ε ⊗ D<sub>Q</sub>, with ε the grading operator.

**Problem.** Let P and Q be first-order elliptic operators on closed manifolds X and Y. Their graded product on X × Y is elliptic, and its index is ind(P)·ind(Q).

**How the definition helps.** The sign ε makes the cross terms cancel, so D² = D<sub>P</sub>² ⊗ 1 + 1 ⊗ D<sub>Q</sub>². Both squares are nonnegative, so ker D = ker D<sub>P</sub> ⊗ ker D<sub>Q</sub>, and superdimension is multiplicative on graded tensor products (our own). The work moves into showing that the product operator is elliptic and Fredholm. This multiplicativity is one of the properties used in the cobordism and K-theory proofs of the index theorem.

**Wikipedia:** [Atiyah–Singer index theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Singer_index_theorem). It says: “Then one checks that these two functions are in fact both ring homomorphisms.”

**Sources:** none listed.

### Hodge–Dirac index counts Euler characteristic

**Remember:** The even-to-odd Hodge–Dirac operator is d + d⁎ from even-degree to odd-degree forms, with kernel the even harmonic forms and adjoint kernel the odd harmonic forms.

*True by definition.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds), 58J10. arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The even-to-odd Hodge–Dirac operator is d + d⁎ on even-degree forms, with values in odd-degree forms. Its kernel is the even harmonic forms, and the kernel of its adjoint is the odd harmonic forms.

**Problem.** On a closed oriented Riemannian manifold, the index of the even-to-odd Hodge–Dirac operator is the Euler characteristic.

**How the definition helps.** The index is the number of independent even harmonic forms minus the number of odd ones. The Hodge theorem gives one harmonic form per cohomology class, so this is ∑(−1)ᵏbₖ, the Euler characteristic (our own argument).

**nLab:** [Hodge theorem](https://ncatlab.org/nlab/show/Hodge+theorem). It says: “Harmonic forms are precisely those in the kernel of d + d\*, which are precisely those in the joint kernel of d and d\*.”

**Sources:** none listed.

### Index characters vanish without fixed points

**Remember:** For an elliptic operator on a closed manifold commuting with a compact Lie group action, the index character at g is the trace of g on the kernel minus its trace on the cokernel.

*Makes the theorem clean to state or prove.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds). arXiv math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let a compact Lie group act on a closed manifold, and let an elliptic operator commute with the action. The index character at a group element g is the trace of g on the kernel minus its trace on the cokernel.

**Problem.** If g fixes no point of the manifold, the index character at g vanishes.

**How the definition helps.** The equivariant index theorem writes the index character at g as a sum of contributions from the fixed-point components of g. With no fixed points the sum is empty, so the character is zero. Our own example is the Euler operator on two points exchanged by an involution. Its index is two, but the exchange has trace zero.

**Wikipedia:** [Atiyah–Singer index theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Singer_index_theorem). It says: “Moreover, one gets generalizations of the Lefschetz fixed-point theorem, with terms coming from fixed-point submanifolds of the group G.”

**Sources:**

- [Michael F. Atiyah and Graeme Segal, The Index of Elliptic Operators II (1968)](https://doi.org/10.2307/1970716)

### Positive scalar curvature kills the Dirac index

**Remember:** On a closed even-dimensional spin manifold, the first-order Dirac operator D exchanges positive and negative spinors, and chiral Dirac operator D⁺ restricts D to positive spinors.

*True by definition.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds). arXiv math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** On a closed even-dimensional spin manifold, the Dirac operator D is a first-order operator on spinors that exchanges positive and negative spinors. The chiral Dirac operator D⁺ is D restricted to positive spinors.

**Problem.** A closed even-dimensional spin manifold that admits a metric of positive scalar curvature has zero Â genus. The Â genus is a rational number computed from the Pontryagin classes.

**How the definition helps.** The Lichnerowicz formula D² = ∇⁎∇ + R/4, with R the scalar curvature, gives ‖Dψ‖² = ‖∇ψ‖² + ∫R\|ψ\|²/4. If R &gt; 0, this is positive for every nonzero spinor ψ, so D has no kernel and both chiral kernels vanish. By the index theorem the Â genus is the index of D⁺, which is then zero (our own argument).

**nLab:** [Lichnerowicz formula](https://ncatlab.org/nlab/show/Lichnerowicz+formula). It says: “The crucial point of the formula is that it shows a scalar summand (i.e. 0th order derivative) proportional to the scalar curvature.”

**Sources:**

- [Michael F. Atiyah and Isadore M. Singer, The Index of Elliptic Operators I (1968)](https://doi.org/10.2307/1970715)

### Quaternionic spinors force signature divisibility

**Remember:** On a closed spin four-manifold, the spinor bundles carry fiberwise quaternion actions that commute with the chiral Dirac operator mapping positive spinors to negative spinors.

*True by definition.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds). arXiv math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** On a closed spin four-manifold, the spinor bundles carry quaternionic structures: the quaternions act on each fiber. The chiral Dirac operator, which maps positive spinors to negative spinors, commutes with this action.

**Problem.** On a closed smooth spin four-manifold, the signature of the intersection form on second cohomology is divisible by 16.

**How the definition helps.** The kernel and cokernel of the chiral Dirac operator are then quaternionic vector spaces, so its complex index is even (our own explanation). The index and signature theorems give complex index = −σ/8, where σ is the signature. So 16 divides σ.

**Wikipedia:** [Atiyah–Singer index theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Singer_index_theorem). It says: “In dimension 4 this result implies Rochlin's theorem that the signature of a 4-dimensional spin manifold is divisible by 16”

**Sources:**

- [Michael F. Atiyah and Isadore M. Singer, The Index of Elliptic Operators I (1968)](https://doi.org/10.2307/1970715)

### Spin makes Â integral

**Remember:** A spin structure on an oriented Riemannian n-manifold lifts its oriented orthonormal frame bundle via Spin(n) → SO(n), giving spinor bundles and an integer-index Dirac operator.

*Rules out counterexamples.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds). arXiv math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A spin structure on an oriented Riemannian n-manifold lifts its oriented orthonormal frame bundle through the double cover Spin(n) → SO(n). The lift supplies spinor bundles and so a Dirac operator, whose index is an integer.

**Problem.** The Â genus of a closed spin manifold is an integer. The spin requirement excludes the complex projective plane, whose Â genus is −1/8.

**How the definition helps.** In even dimensions, the Atiyah–Singer theorem equates the Â genus with the chiral Dirac index, an integer (our own explanation). In odd dimensions the Â genus is zero, since Â has no term of odd degree. The plane ℂP² is not spin, since w₂ ≠ 0, and its Pontryagin number 3 gives Â = −3/24 = −1/8.

**Wikipedia:** [Atiyah–Singer index theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Singer_index_theorem). It says: “The Â genus is a rational number defined for any manifold, but is in general not an integer.”

**Sources:**

- [Michael F. Atiyah and Isadore M. Singer, The Index of Elliptic Operators I (1968)](https://doi.org/10.2307/1970715)

### Topological indices ignore the embedding

**Remember:** Embedding closed X in ℝᴺ puts T⁎X in ℝ²ᴺ, and the topological index pushes the elliptic symbol's compact K-theory class via normal Thom map and zero extension into K<sub>c</sub>(ℝ²ᴺ) ≅ ℤ.

*True by definition.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds). arXiv math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Embed the closed manifold X in some ℝᴺ, so T⁎X sits in T⁎ℝᴺ = ℝ²ᴺ. The topological index pushes the compactly supported K-theory class of the elliptic symbol into ℝ²ᴺ, by the normal Thom map and extension by zero. Bott periodicity, K<sub>c</sub>(ℝ²ᴺ) ≅ ℤ, turns the result into an integer.

**Problem.** The topological index of a symbol on a closed manifold does not depend on the chosen Euclidean embedding.

**How the definition helps.** The pushforward respects composition and smooth deformation of embeddings, so it suffices to compare embeddings inside one larger space. In our own comparison, embeddings i and j give (i,0) ≃ (i,j) ≃ (0,j) in ℝᴺ⁺ᴹ by scaling one factor. Each deformation preserves the index, and (i,0) and (0,j) give the same integers as i and j.

**Wikipedia:** [Atiyah–Singer index theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Singer_index_theorem). It says: “This map is independent of the embedding of X in Euclidean space.”

**Sources:**

- [Michael F. Atiyah and Isadore M. Singer, The Index of Elliptic Operators I (1968)](https://doi.org/10.2307/1970715)

### When higher Dolbeault cohomology vanishes, every holomorphic self-map has a fixed point

**Remember:** The holomorphic Lefschetz number of holomorphic f on compact complex manifold M is the Dolbeault-complex alternating trace Σ<sub>q</sub> (−1)<sup>q</sup> tr(f\* on H<sup>0,q</sup>(M)).

*True by definition.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds), 32H50. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The holomorphic Lefschetz number of a holomorphic map f of a compact complex manifold M is Σ<sub>q</sub> (−1)<sup>q</sup> tr(f\* on H<sup>0,q</sup>(M)). It is the Atiyah–Bott Lefschetz number of the Dolbeault complex, where H<sup>0,q</sup> is Dolbeault cohomology.

**Problem.** Let M be a compact connected complex manifold with H<sup>0,q</sup>(M) = 0 for all q &gt; 0, such as a projective space or a rational surface. Then every holomorphic map from M to M has a fixed point.

**How the definition helps.** On such M the only cohomology is H<sup>0,0</sup>, the constants, where f\* acts as the identity, so the Lefschetz number is 1 (our own). A map with no fixed points is transverse, and the Atiyah–Bott formula then gives the empty sum 0 (our own). So a fixed point exists. The work sits in the Atiyah–Bott fixed-point theorem for the Dolbeault complex.

**Wikipedia:** [Atiyah–Bott fixed-point theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Bott_fixed-point_theorem). It says: “which by definition is the alternating sum of its traces on each graded part of the homology of the elliptic complex.”

**Sources:**

- [M. F. Atiyah and R. Bott, A Lefschetz fixed point formula for elliptic complexes I, Annals of Mathematics 86 (1967) 374–407](https://doi.org/10.2307/1970694)

### Reversing orientation conjugates the exponentiated eta invariant

**Remember:** On closed odd-dimensional spin Riemannian M, Dirac's eta invariant η is a regularized count of positive minus negative eigenvalues, reduced to ξ = (η + dim ker D)/2.

*True by definition.* MSC 58J28 (Eta-invariants, Chern-Simons invariants), 53C27. arXiv math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The eta invariant η of the Dirac operator D on a closed odd-dimensional spin Riemannian manifold M is a regularized count of positive minus negative eigenvalues. The reduced invariant is ξ = (η + dim ker D)/2. Write M̄ for M with the opposite orientation.

**Problem.** The reduced invariant satisfies ξ(M̄) ≡ −ξ(M) modulo ℤ, so exp(2πiξ(M̄)) is the complex conjugate of exp(2πiξ(M)). If M has an orientation-reversing isometry compatible with its spin structure, then 2ξ(M) is an integer.

**How the definition helps.** Reversing the orientation replaces the Dirac operator D by an operator equivalent to −D. Negating D negates every eigenvalue, so η(−D) = −η(D), while dim ker D is unchanged; hence ξ(M̄) = −ξ(M) + dim ker D (our own). Such an isometry gives ξ(M) = ξ(M̄), so 2ξ(M) ≡ 0 modulo ℤ (our own). The work moves into the spinor fact that the two Clifford modules in odd dimensions give the Dirac operators D and −D (our own).

**Wikipedia:** [Eta invariant](https://en.wikipedia.org/wiki/Eta_invariant). It says: “is formally the number of positive eigenvalues minus the number of negative eigenvalues”

**Sources:**

- [Michael F. Atiyah, V. K. Patodi and I. M. Singer, Spectral asymmetry and Riemannian geometry. I, Mathematical Proceedings of the Cambridge Philosophical Society 77 (1975) 43–69](https://doi.org/10.1017/S0305004100049410)

### Signed heat traces recover eta

**Remember:** For positive-order self-adjoint elliptic D on a closed manifold, η(s) = ∑<sub>λ≠0</sub> sign(λ)\|λ\|⁻ˢ continued and odd heat trace Tr(D exp(−tD²)) = ∑ λ exp(−tλ²) keep the same signs.

*Makes the theorem clean to state or prove.* MSC 58J28 (Eta-invariants, Chern-Simons invariants), 58J35. arXiv math.SP, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a self-adjoint elliptic differential operator D of positive order on a closed manifold, η(s) = ∑ sign(λ)\|λ\|⁻ˢ over the nonzero eigenvalues λ, continued analytically. It counts negative eigenvalues with a minus sign. The odd heat trace Tr(D exp(−tD²)) = ∑ λ exp(−tλ²) keeps the same signs.

**Problem.** For sufficiently large real part of s, Γ((s+1)/2)η(s) equals the integral over t &gt; 0 of t to the power (s−1)/2 times Tr(D exp(−tD²)).

**How the definition helps.** For each nonzero eigenvalue, ∫₀<sup>∞</sup> t<sup>((s−1)/2)</sup> λ exp(−tλ²) dt = Γ((s+1)/2) sign(λ)\|λ\|⁻ˢ (our own calculation). Summing over eigenvalues gives the identity. For large real part of s the sum converges absolutely, which permits termwise integration.

**nLab:** [eta invariant](https://ncatlab.org/nlab/show/eta+invariant). It says: “The eta function is a kind of odd version of the Mellin transform of an odd version of the theta function”

**Sources:** none listed.

### A ground state removes heat killing

**Remember:** For H = Δ + V with nonnegative Δ, smooth real V, and positive lowest-eigenvalue eigenfunction h for λ, the ground state transform is f ↦ h⁻¹(H − λ)(hf) with h²-weighted volume.

*True by definition. Confidence: medium.* MSC 58J35 (Heat and other parabolic equation methods for PDEs on manifolds). arXiv math.SP, math.DG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** On a closed connected Riemannian manifold, take H = Δ + V with Δ the nonnegative Laplacian and V smooth and real. Let h be a positive eigenfunction for the lowest eigenvalue λ of H. The ground state transform of H is the operator f ↦ h⁻¹(H − λ)(hf), with volume weighted by h².

**Problem.** The ground state transform of H is the weighted Laplacian f ↦ −h⁻²div(h²∇f), and its heat flow preserves the constant function one.

**How the definition helps.** Our own product calculation gives h⁻¹(H − λ)(hf) = −h⁻²div(h²∇f), because (H − λ)h = 0. This operator kills constants, so its heat flow fixes the function one. The ground state theorem gives h &gt; 0 everywhere, so division by h is valid.

**Wikipedia:** [Doob's h-transform](https://en.wikipedia.org/wiki/Doob%27s_h-transform). It says: “The key advantage of Doob's h-transform is that the transition probabilities of the transformed process are explicitly given as functions of h.”

**Sources:** none listed.

### Conformal surfaces share heat recurrence

**Remember:** A Riemannian surface is parabolic when every compact K has zero capacity, the infimum of ∫\|∇f\|² over compactly supported smooth f ≥ 1 near K.

*True by definition.* MSC 58J35 (Heat and other parabolic equation methods for PDEs on manifolds). arXiv math.DG, math.SP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The capacity of a compact set K in a Riemannian surface is the infimum of the gradient energy ∫\|∇f\|². Here f runs over the smooth compactly supported functions that are at least 1 near K. The surface is parabolic when every compact set has zero capacity.

**Problem.** On complete connected surfaces without boundary, two conformally related metrics are either both parabolic or both not. Equivalently, Brownian motion is recurrent for both or for neither: it almost surely returns to each neighborhood of its start at arbitrarily late times.

**How the definition helps.** Under g′ = e²ᵘg on a surface, \|∇f\|² gains the factor e⁻²ᵘ and area gains e²ᵘ, so ∫\|∇f\|² dA is unchanged (our own calculation). Hence both metrics give the same capacities. The capacity criterion equates zero capacity of every compact set with Brownian recurrence.

**Paper or page:** [Parabolicity of invariant Surfaces](https://arxiv.org/abs/2312.02837). It says: “In dimension 2, parabolicity is preserved under conformal changes in the metric tensor.”

**Sources:**

- [Andrea Del Prete, Vicent Gimeno i Garcia, Parabolicity of invariant Surfaces](https://arxiv.org/abs/2312.02837)

### Diffusion distances use twice the heat time

**Remember:** The diffusion distance between x and y at time t is the L² distance between heat profiles Kₜ(x,·) and Kₜ(y,·), where Kₜ(z,·) is time-t temperature from a unit point source at z.

*True by definition. Confidence: medium.* MSC 58J35 (Heat and other parabolic equation methods for PDEs on manifolds). arXiv math.SP, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The heat profile Kₜ(x,·) is the temperature at time t from a unit point source at x. The diffusion distance between x and y at time t is the L² distance between their heat profiles.

**Problem.** On a closed Riemannian manifold, squared diffusion distance equals K₂ₜ(x,x)+K₂ₜ(y,y)−2K₂ₜ(x,y) for every t &gt; 0.

**How the definition helps.** Expanding the squared distance gives three inner products of profiles (our own calculation). Kernel symmetry and the semigroup law ∫Kₜ(x,z)Kₜ(z,y)dz = K₂ₜ(x,y) turn each one into a kernel value at time 2t.

**Wikipedia:** [Diffusion map](https://en.wikipedia.org/wiki/Diffusion_map). It says: “Dₜ(xᵢ,xⱼ)² = ∑ᵧ (p(y,t\|xᵢ)−p(y,t\|xⱼ))²/ϕ₀(y)”

**Sources:**

- [Ronald Coifman and Stéphane Lafon, Diffusion Maps (2006)](https://doi.org/10.1016/j.acha.2006.04.006)

### Heat traces multiply on products

**Remember:** The heat operator at t scales Laplace λ-eigenfunctions by exp(−tλ), giving heat kernel ∑ exp(−tλ)φ(x)φ(y) over an orthonormal eigenbasis and heat trace ∑ exp(−tλ) on diagonal x = y.

*True by definition. Confidence: medium.* MSC 58J35 (Heat and other parabolic equation methods for PDEs on manifolds). arXiv math.SP, math.DG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The heat operator at time t multiplies each Laplace eigenfunction of eigenvalue λ by exp(−tλ). Its heat kernel is ∑ exp(−tλ)φ(x)φ(y) over an orthonormal eigenbasis φ. The heat trace is ∑ exp(−tλ), the integral of the heat kernel over the diagonal x = y.

**Problem.** On a product of closed Riemannian manifolds with the product metric, the scalar heat kernel equals the product of the two heat kernels. Their heat traces multiply as well.

**How the definition helps.** The product Laplacian is the sum of the factor Laplacians. So products of eigenfunctions of the two factors form an eigenbasis of the product, with eigenvalues λ + μ (our own calculation). Then exp(−t(λ+μ)) = exp(−tλ)exp(−tμ), so the series factors. Setting x = y and integrating gives the product of the traces.

**nLab:** [heat kernel](https://ncatlab.org/nlab/show/heat+kernel). It says: “The heat kernel K for P is then the kernel of an integral operator representing the heat operator”

**Sources:** none listed.

### Iterated energy controls heat gradients

**Remember:** With Γ(f) = \|∇f\|² and heat generator L, the iterated energy is Γ₂(f) = ½(LΓ(f) − 2⟨∇f, ∇Lf⟩).

*True by definition.* MSC 58J35 (Heat and other parabolic equation methods for PDEs on manifolds). arXiv math.SP, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let Lf = div(∇f) − ⟨∇V,∇f⟩ generate the heat flow Pₜ on a closed Riemannian manifold with smooth weight V. The gradient energy is Γ(f) = \|∇f\|², and its iteration is Γ₂(f) = ½(LΓ(f) − 2⟨∇f,∇Lf⟩). The iteration measures how the heat flow changes the gradient energy.

**Problem.** If Γ₂(f) ≥ KΓ(f) for all smooth f, then Γ(Pₜf) ≤ exp(−2Kt)PₜΓ(f) at every point and every time t ≥ 0.

**How the definition helps.** The definition of Γ₂ makes F(s) = PₛΓ(Pₜ₋ₛf) satisfy F′(s) = 2PₛΓ₂(Pₜ₋ₛf) for 0 ≤ s ≤ t. The hypothesis and positivity of heat flow then give F′(s) ≥ 2KF(s), so F(0) ≤ exp(−2Kt)F(t) (our own calculation). This is the inequality Γ(Pₜf) ≤ exp(−2Kt)PₜΓ(f).

**Paper or page:** [A Bakry-Émery approach to Lipschitz transportation on manifolds](https://arxiv.org/abs/2310.02478). It says: “Γ(Pₜf) ≤ exp(−2ρt) Pₜ(Γ(f)).”

**Sources:** none listed.

### Spectral gaps set heat decay

**Remember:** The spectral gap λ is the largest constant with ∫\|∇f\|² ≥ λ∫\|f\|² for all smooth mean-zero functions f.

*True by definition. Confidence: medium.* MSC 58J35 (Heat and other parabolic equation methods for PDEs on manifolds). arXiv math.SP, math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** On a closed connected Riemannian manifold, the spectral gap λ is the largest constant with ∫\|∇f\|² ≥ λ∫\|f\|² for every smooth mean-zero function f. It equals the first positive Laplace eigenvalue.

**Problem.** On square-integrable mean-zero functions, the heat operator at time t ≥ 0 has norm exactly exp(−tλ).

**How the definition helps.** Along heat flow u, d/dt ‖u‖² = −2∫\|∇u\|² ≤ −2λ‖u‖², and the flow keeps the mean zero. Integrating gives ‖u(t)‖ ≤ exp(−tλ)‖u(0)‖ (our own proof). An eigenfunction of the first positive eigenvalue attains equality.

**Paper or page:** [Asymptotics and zeta functions on compact nilmanifolds](https://arxiv.org/abs/2112.01246). It says: “\|θ(t) − 1\| ≤ Cγ exp(−γt), for any t ≥ 1”

**Sources:** none listed.

### Wave propagation localizes heat

**Remember:** The wave formula writes heat flow exp(−tΔ) as the average of waves cos(s√Δ) weighted by a centered Gaussian of variance 2t.

*True by definition. Confidence: medium.* MSC 58J35 (Heat and other parabolic equation methods for PDEs on manifolds). arXiv math.SP, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The wave formula writes heat flow as an average of waves. It says exp(−tΔ) is the average over s of the wave operators cos(s√Δ), weighted by a centered Gaussian of variance 2t. Here Δ is the nonnegative scalar Laplacian, and its waves cos(s√Δ)f travel at speed at most one.

**Problem.** Suppose square-integrable functions f and g on a closed Riemannian manifold have supports at distance r. At t &gt; 0, their heat pairing \|⟨exp(−tΔ)f,g⟩\| is at most exp(−r²/(4t)) times their L² norms multiplied together.

**How the definition helps.** A wave cos(s√Δ)f stays within distance \|s\| of the support of f, so it pairs to zero with g when \|s\| &lt; r. Each remaining wave has norm at most one (our own proof). The Gaussian weight of \|s\| ≥ r is at most exp(−r²/(4t)), which gives the bound.

**Paper or page:** [The Gromov-Lawson index and the Baum-Connes assembly map](https://arxiv.org/abs/2103.03495). It says: “Moreover, it has finite propagation ≤ t \|x\|.”

**Sources:** none listed.

### Canonical relations track singular directions

**Remember:** The canonical relation of a nondegenerate phase φ pairs (x, ∂ₓφ) with (y, −∂ᵧφ) where ∂\_θ φ = 0 and θ ≠ 0.

*Makes the theorem clean to state or prove.* MSC 58J40 (Pseudodifferential and Fourier integral operators on manifolds). arXiv math.AP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Fourier integral operator A has kernel ∫ exp(iφ(x,y,θ)) a(x,y,θ) dθ, an oscillatory integral with a nondegenerate phase φ that is homogeneous in θ. Its stationary points are the points where ∂θφ = 0 and θ ≠ 0. Its canonical relation C pairs the output covector (x,∂ₓφ) with the input covector (y,−∂ᵧφ) at those points.

**Problem.** Suppose both covectors in every pair of C are nonzero, and let f be a compactly supported distribution. Then C pairs each wave front covector of Af, a position and direction where Af is not smooth, with a wave front covector of f.

**How the definition helps.** The wave front set of the kernel lies in the twisted canonical relation, so the wave front calculus for kernels gives WF(Af) ⊂ C ∘ WF(f). The condition that neither covector is zero removes the extra terms where the kernel alone creates singularities (our own explanation).

**Paper or page:** [Ellipsoidal and hyperbolic Radon transforms; microlocal properties and injectivity](https://arxiv.org/abs/2212.00243v1). It says: “WF(Af) ⊂ C ∘ WF(f).”

**Sources:**

- [Lars Hörmander, Fourier integral operators. I (1971)](https://doi.org/10.1007/BF02392052)

### Characteristic sets locate hidden singularities

**Remember:** The characteristic set of a pseudodifferential operator is the nonzero covectors where its leading symbol vanishes.

*Makes the theorem clean to state or prove.* MSC 58J40 (Pseudodifferential and Fourier integral operators on manifolds). arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The characteristic set of a pseudodifferential operator A is the set of nonzero covectors where its leading symbol vanishes. The leading symbol is the top-order term of A in the frequency variable.

**Problem.** Let A be a properly supported scalar classical pseudodifferential operator. Outside the characteristic set of A, a distribution u and its image Au have the same wave front set, their singular positions and directions.

**How the definition helps.** Off the characteristic set one can divide by the leading symbol, which builds a local inverse B of A up to a smoothing error. Then BAu = u up to an error smooth in those directions, so A cannot hide a singularity there. Pseudolocality, WF(Au) ⊂ WF(u), gives the other inclusion. Proper support makes these compositions defined (our own explanation).

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “WF(Au) ⊂ WF u ⊂ WF(Au) ∪ Char A.”

**Sources:**

- [Lars Hörmander, Fourier integral operators. I (1971)](https://doi.org/10.1007/BF02392052)

### Defining semiclassical measures by symbol tests makes their flow invariance immediate

**Remember:** A semiclassical measure μ on T\*M of a bounded L² family uₕ satisfies (Opₕ(a)uₕ, uₕ) → ∫ a dμ along a subsequence h → 0 for all compactly supported symbols a.

*Makes the theorem clean to state or prove.* MSC 58J40 (Pseudodifferential and Fourier integral operators on manifolds), 81Q20, 35S05. arXiv math.AP, math-ph. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A semiclassical measure of a bounded family uₕ in L² is a measure μ on the cotangent bundle T\*M, the phase space. It satisfies (Opₕ(a)uₕ, uₕ) → ∫ a dμ along a subsequence h → 0, for every compactly supported symbol a. Here Opₕ(a) quantizes a with Planck constant h.

**Problem.** Let Pₕ be self-adjoint and semiclassical with real principal symbol p on a compact manifold, and let (Pₕ − E)uₕ = o(h) with ‖uₕ‖ = 1. Then every semiclassical measure of uₕ lies on {p = E} and is invariant under the Hamiltonian flow of p.

**How the definition helps.** By definition, ∫{p, a} dμ is the limit of the expectation of (i/h)\[Pₕ, Opₕ(a)\], whose symbol is {p, a} up to O(h) (our own). That expectation is o(1), since Pₕ is self-adjoint and (Pₕ − E)uₕ = o(h), so ∫{p, a} dμ = 0, which is invariance (our own). The work went into the symbol calculus for the commutator and into the positivity that makes the limits measures (our own).

**Paper or page:** [Sharp decay rate for the damped wave equation with convex-shaped damping](https://arxiv.org/abs/2106.11782v3), [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “The semiclassical measure μ is invariant by the flow φₜ, i.e. φₜ\*μ=μ.”

**Sources:**

- [Gérard, P. (1991). Microlocal defect measures. Communications in Partial Differential Equations 16, 1761–1794.](https://doi.org/10.1080/03605309108820822)
- [Sharp decay rate for the damped wave equation with convex-shaped damping, arXiv:2106.11782v3](https://arxiv.org/abs/2106.11782v3)

### Invertible symbols give Fredholm operators

**Remember:** A classical pseudodifferential operator is elliptic when its leading symbol is invertible at every nonzero covector.

*Makes the theorem clean to state or prove.* MSC 58J40 (Pseudodifferential and Fourier integral operators on manifolds). arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A classical pseudodifferential operator is elliptic when its leading symbol is invertible at every nonzero covector. The leading symbol is the top-order term of the operator in the frequency variable.

**Problem.** On a compact manifold without boundary, a classical pseudodifferential operator of order m is Fredholm from Hˢ to Hˢ⁻ᵐ exactly when it is elliptic. Here Hˢ is a Sobolev space, and Fredholm means closed range and finite-dimensional kernel and cokernel.

**How the definition helps.** Dividing by the invertible symbol builds an inverse up to a smoothing error. On a compact manifold smoothing errors are compact, so this approximate inverse makes the operator Fredholm. Conversely, if the symbol is singular at some covector, high-frequency wave packets in that direction violate the Fredholm estimate (our own explanation).

**Paper or page:** [Analysis on noncompact manifolds and Index Theory: Fredholm conditions and Pseudodifferential operators](https://arxiv.org/abs/2308.06225v1). It says: “Then P : Hˢ(M; E) → Hˢ⁻ᵐ(M; F) is Fredholm if, and only if, it is elliptic.”

**Sources:**

- [Michael F. Atiyah and Isadore M. Singer, The Index of Elliptic Operators I (1968)](https://math.uchicago.edu/~shmuel/tom-readings/ASI.pdf)

### Proper support preserves compact tests

**Remember:** A kernel has proper support when restricting either variable to a compact set confines the other to a compact set.

*Rules out counterexamples. Confidence: medium.* MSC 58J40 (Pseudodifferential and Fourier integral operators on manifolds). arXiv math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A kernel has proper support if restricting either variable to a compact set confines the other to a compact set. So the operator and its transpose both keep compact supports compact.

**Problem.** A properly supported pseudodifferential operator acts on all distributions, meaning generalized functions, and carries compactly supported distributions to compactly supported distributions.

**How the definition helps.** Au is defined by ⟨Au,φ⟩ = ⟨u,Aᵗφ⟩, which needs Aᵗφ to be a test function, and proper support gives this (our own argument). The other half of the condition keeps compact supports compact. On the real line the constant kernel fails, because Aᵗφ is the constant ∫φ, not a test function when ∫φ ≠ 0.

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “Tσ₁ is properly supported”

**Sources:**

- [Lars Hörmander, Fourier integral operators. I (1971)](https://doi.org/10.1007/BF02392052)

### Strong ellipticity bounds energy below

**Remember:** A scalar classical operator of order 2m is strongly elliptic when its leading symbol has positive real part on every unit covector.

*Rules out counterexamples.* MSC 58J40 (Pseudodifferential and Fourier integral operators on manifolds). arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A scalar classical operator of order 2m is strongly elliptic when the real part of its leading symbol is positive on every unit covector. Since unit covectors form a compact set, this real part is then at least some c &gt; 0 there.

**Problem.** On a compact manifold without boundary, a strongly elliptic operator A of order 2m &gt; 0 satisfies Re ⟨Au,u⟩ ≥ c‖u‖²ₘ − C‖u‖²₀ for every smooth u. Here c &gt; 0 and C ≥ 0 are fixed, and the norms measure square-integrable regularity of the indicated orders.

**How the definition helps.** The uniform bound on the leading symbol gives the main term of the energy estimate, and lower-order terms cost only C‖u‖²₀ (our own explanation). On the circle, d²/dθ² is elliptic but sends eⁱⁿᶿ to −n²eⁱⁿᶿ, so its energy is negative and violates the bound.

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “and the symbol a ∈ S²ᵐ is strongly elliptic.”

**Sources:** none listed.

### Causal subtraction gives skew adjoints

**Remember:** The causal propagator G⁺ − G⁻ subtracts the causal-past inverse G⁻ of P from the causal-future inverse G⁺ on compactly supported smooth f.

*True by definition.* MSC 58J45 (Hyperbolic equations on manifolds). arXiv math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A retarded Green operator G⁺ of a differential operator P satisfies PG⁺f = G⁺Pf = f for compactly supported smooth f. Also G⁺f is supported in the causal future of the support of f. The advanced operator G⁻ uses the causal past instead, and the causal propagator is G⁺ − G⁻.

**Problem.** Let P be formally self-adjoint and Green-hyperbolic, meaning it has both Green operators, on a globally hyperbolic spacetime. Then its causal propagator G is formally skew adjoint: ⟨Gf,g⟩ = −⟨f,Gg⟩ for compactly supported smooth f and g.

**How the definition helps.** For formally self-adjoint P, the formal adjoint of G⁺ is G⁻, so taking adjoints swaps the two terms and flips the sign. In our own explanation, ⟨G⁺f,g⟩ = ⟨f,G⁻g⟩ follows by integrating by parts in ⟨G⁺f,PG⁻g⟩. Global hyperbolicity makes the causal future of supp f meet the causal past of supp g in a compact set, so no boundary terms appear.

**nLab:** [Green hyperbolic partial differential equation](https://ncatlab.org/nlab/show/Green+hyperbolic+partial+differential+equation). It says: “are formally adjoint differential operators, up to a sign”

**Sources:**

- [Christian Bär, Green-Hyperbolic Operators on Globally Hyperbolic Spacetimes](https://doi.org/10.1007/s00220-014-2097-7)

### Wave fronts follow Hamiltonian flows

**Remember:** A real leading symbol p has real principal type when its Hamiltonian velocity (∂\_ξp, −∂ₓp) never points radially where p = 0 at nonzero frequency.

*Makes the theorem clean to state or prove.* MSC 58J47 (Propagation of singularities; initial value problems on manifolds), 58J40. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The wave front set of u lists the positions and directions where u is not smooth. A real leading symbol p generates the Hamiltonian flow with velocity (∂ξp, −∂ₓp), which keeps p constant. Real principal type asks that this velocity never point in the radial frequency direction where p = 0 at nonzero frequency.

**Problem.** Suppose a properly supported scalar classical pseudodifferential operator P has real principal type and Pu is smooth. The wave front set of u consists of entire Hamiltonian trajectories in the zero set of its leading symbol.

**How the definition helps.** Off the zero set of p, elliptic regularity makes u smooth wherever Pu is. On the zero set, the propagation estimate moves smoothness along each trajectory in both directions (our own explanation). So a singular point brings its whole trajectory with it.

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “WF(u) is made of null bicharacteristic curves”

**Sources:**

- [J. J. Duistermaat and Lars Hörmander, Fourier integral operators. II (1972)](https://doi.org/10.1007/BF02392165)

### Boundary-fixed conformal changes preserve Steklov spectra

**Remember:** The Steklov spectrum consists of the eigenvalues of the Dirichlet-to-Neumann map sending boundary values to the harmonic extension's outward normal derivative.

*True by definition. Confidence: medium.* MSC 58J50 (Spectral problems; spectral geometry; scattering theory on manifolds). arXiv math.SP, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Dirichlet-to-Neumann operator extends boundary values to the harmonic function, one with zero Laplacian, that has those values. It returns the outward normal derivative of that function at the boundary. Its eigenvalues with multiplicities form the Steklov spectrum.

**Problem.** On a compact connected Riemannian surface with smooth nonempty boundary, a conformal change preserving the boundary metric preserves this operator and its Steklov spectrum.

**How the definition helps.** On a surface, a conformal change g′ = e²ᵘg multiplies the Laplacian by e⁻²ᵘ, so harmonic functions stay harmonic. Uniqueness gives the same extension, and the unit normal agrees because eᵘ = 1 on the boundary (our own proof).

**Wikipedia:** [Poincaré–Steklov operator](https://en.wikipedia.org/wiki/Poincar%C3%A9%E2%80%93Steklov_operator). It says: “to the normal derivative ∂u/∂n on the boundary of Ω.”

**Sources:** none listed.

### Energy domains bracket eigenvalues

**Remember:** The Neumann Laplacian uses ∫\|∇f\|² on L² functions with L² weak first derivatives, while the Dirichlet domain restricts to zero boundary trace.

*True by definition. Confidence: medium.* MSC 58J50 (Spectral problems; spectral geometry; scattering theory on manifolds). arXiv math.SP, math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Define each Laplacian by the gradient energy ∫\|∇f\|² on a domain of functions. The Neumann domain is all square-integrable functions with square-integrable weak first derivatives; the Dirichlet domain keeps those with zero boundary trace.

**Problem.** Cut a closed Riemannian manifold along a smooth separating hypersurface and combine the spectra of the pieces with multiplicity. At each index the Neumann eigenvalue is at most the uncut eigenvalue, which is at most the Dirichlet eigenvalue.

**How the definition helps.** After cutting, Dirichlet functions on the pieces glue to uncut functions, and uncut functions restrict to Neumann functions on the pieces. The min-max formula raises eigenvalues when the energy domain shrinks, which gives both inequalities. The trace theorem identifies uncut functions with pairs whose traces match (our own proof).

**Wikipedia:** [Min-max theorem](https://en.wikipedia.org/wiki/Min-max_theorem). It says: “The min-max theorem also applies to (possibly unbounded) self-adjoint operators.”

**Sources:** none listed.

### Gauge equivalence preserves magnetic spectra

**Remember:** Two unitary connections ∇ and ∇′ on a complex line bundle are gauge equivalent when ∇′ = u∇u⁻¹ for a smooth function u with \|u\| = 1.

*Rules out counterexamples. Confidence: medium.* MSC 58J50 (Spectral problems; spectral geometry; scattering theory on manifolds). arXiv math.SP, math.DG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A unitary connection on a complex line bundle differentiates sections while preserving inner products. Two connections ∇ and ∇′ are gauge equivalent when ∇′ = u∇u⁻¹ for some smooth function u with \|u\| = 1. Multiplication by u is a unitary change of each fiber.

**Problem.** On a closed Riemannian manifold, gauge-equivalent connections have the same connection Laplacian spectrum, including multiplicities. Connections with equal curvature can have different spectra.

**How the definition helps.** The same unitary change carries ∇ and its adjoint to ∇′ and its adjoint, so the two Laplacians are unitarily conjugate. Our own counterexample uses d and d + iα dθ on the circle of length 2π, both of zero curvature. Their eigenvalues are n² and (n+α)² over integers n, and only the first contains zero when α is not an integer.

**nLab:** [holonomy](https://ncatlab.org/nlab/show/holonomy). It says: “its parallel transport around some loop γ : \[0,1\] → X”

**Sources:** none listed.

### Heat coefficients identify zeta poles

**Remember:** For eigenvalues λ &gt; 0, the heat trace H(t) = ∑ exp(−tλ) and zeta function ζ(s) = ∑ λ⁻ˢ satisfy Γ(s)ζ(s) = ∫<sub>0</sub><sup>∞</sup> H(t)tˢ⁻¹ dt for large Re(s).

*True by definition. Confidence: medium.* MSC 58J50 (Spectral problems; spectral geometry; scattering theory on manifolds). arXiv math.SP, math.DG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a strictly positive operator of Laplace type, let λ run over the eigenvalues with multiplicity. The heat trace is H(t) = ∑ exp(−tλ), and the zeta function is ζ(s) = ∑ λ⁻ˢ. They are linked by Γ(s)ζ(s) = ∫₀<sup>∞</sup> H(t)tˢ⁻¹ dt for large real part of s.

**Problem.** On a closed manifold, a term c times t to the power −a in the small-time expansion of H gives Γ(s)ζ(s) a pole with residue c at s = a. The nonzero coefficients give precisely the poles, all simple.

**How the definition helps.** On (0,1) a heat term ct⁻ᵃ integrates against tˢ⁻¹ to c/(s−a) (our own calculation). After subtracting enough terms, the remainder of the expansion gives an integral analytic near a. The integral over (1,∞) is entire, because H decays exponentially.

**nLab:** [zeta function of an elliptic differential operator](https://ncatlab.org/nlab/show/zeta+function+of+an+elliptic+differential+operator). It says: “The zeta function of H is the holomorphic function defined by the series”

**Sources:** none listed.

### Heat content hears eigenfunctions

**Remember:** Dirichlet heat content Q(t) is a region's total heat at time t starting from temperature 1 with boundary held at 0, giving ∑ exp(−tλ)(∫φ)².

*Makes the theorem clean to state or prove.* MSC 58J50 (Spectral problems; spectral geometry; scattering theory on manifolds). arXiv math.SP, math.DG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Dirichlet heat content Q(t) of a region is its total heat at time t. The region starts at temperature one, and its boundary stays at temperature zero. In an orthonormal Dirichlet eigenbasis φ, Q(t) = ∑ exp(−tλ)(∫φ)².

**Problem.** Two bounded planar sets can have the same Dirichlet eigenvalues, including multiplicities, and different heat contents.

**How the definition helps.** Heat content sees the integrals of the eigenfunctions, which the spectrum does not record (our own calculation). The cited Chapman sets have equal Dirichlet spectra but different heat contents.

**Paper or page:** [Torsional rigidity and isospectral planar sets](https://arxiv.org/abs/2105.07477). It says: “The Chapman domains C₁ and C₂ are distinguished by heat content.”

**Sources:**

- [Joseph Comer, Patrick McDonald, Torsional rigidity and isospectral planar sets](https://arxiv.org/abs/2105.07477)

### Heat traces recover area

**Remember:** The heat trace of a closed hyperbolic surface is H(t) = ∑ exp(−tλ), summing over all Laplace eigenvalues λ with multiplicity.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58J50 (Spectral problems; spectral geometry; scattering theory on manifolds), 11F72. arXiv math.SP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** On a closed oriented surface X of curvature −1, the heat trace is H(t) = ∑ exp(−tλ). The sum runs over the eigenvalues λ of the nonnegative Laplacian, with multiplicity.

**Problem.** As t decreases to zero, tH(t) tends to area(X)/(4π).

**How the definition helps.** The Selberg trace formula splits H(t) into an identity term given by area and one term for each closed geodesic. The identity term is asymptotic to area(X)/(4πt) as t decreases to zero. Each geodesic of length ℓ carries a factor exp(−ℓ²/(4t)) (our own derivation). A positive shortest length and at most exponential growth in geodesic counts make these terms negligible.

**Wikipedia:** [Selberg trace formula](https://en.wikipedia.org/wiki/Selberg_trace_formula). It says: “By suitable choices of the test function, the trace formula yields asymptotic information about eigenvalues of the Laplacian”

**Sources:**

- [Dennis A. Hejhal, The Selberg Trace Formula for PSL(2,ℝ), volume I (1976).](https://doi.org/10.1007/BFb0079608)

### Heat traces recover multiplicities

**Remember:** The heat trace of a closed Riemannian manifold is ∑ m exp(−tλ) for t &gt; 0, summing each distinct Laplace eigenvalue λ weighted by multiplicity m.

*True by definition. Confidence: medium.* MSC 58J50 (Spectral problems; spectral geometry; scattering theory on manifolds). arXiv math.SP, math.DG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The heat trace of a closed Riemannian manifold is the function ∑ m exp(−tλ) of t &gt; 0. The sum runs over the distinct eigenvalues λ of the nonnegative Laplacian, each with its multiplicity m.

**Problem.** Two closed Riemannian manifolds have identical Laplace eigenvalues with multiplicity exactly when their heat traces agree at every positive time.

**How the definition helps.** Distinct exponentials are linearly independent, so the trace determines each λ and its m. In our own argument, the slowest term as t → ∞ gives the least eigenvalue and its multiplicity; subtract it and repeat. Convergence at each positive time justifies each limit.

**Paper or page:** [Asymptotics and zeta functions on compact nilmanifolds](https://arxiv.org/abs/2112.01246). It says: “The function θ = θℛₘ defined by the heat trace: θ(t) := Tr(exp(−tℛₘ)), t &gt; 0, is positive valued, decreasing and smooth on (0,∞).”

**Sources:** none listed.

### Heat constants control determinant scaling

**Remember:** The zeta determinant of A is exp(−ζ′(0)), where ζ(s) analytically continues ∑ λ⁻ˢ over the positive eigenvalues λ of A with multiplicity.

*True by definition. Confidence: medium.* MSC 58J52 (Determinants and determinant bundles, analytic torsion), 58J35. arXiv math.SP, math.DG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The spectral zeta function ζ(s) of a nonnegative operator A continues ∑ λ⁻ˢ analytically from the region where the sum converges. The sum runs over the positive eigenvalues λ of A, counted with multiplicity. The zeta determinant of A is exp(−ζ′(0)).

**Problem.** For a nonnegative operator A of Laplace type on a closed manifold, scaling A by c &gt; 0 multiplies its zeta determinant by cᵃ⁻ᵏ. Here a is the constant term of the heat trace expansion, and k counts zero eigenvalues with multiplicity.

**How the definition helps.** Scaling A by c multiplies ζ(s) by c⁻ˢ. Differentiating c⁻ˢζ(s) at zero then multiplies the determinant by c to the power ζ(0) (our own calculation). The integral relating the heat trace to ζ gives ζ(0) = a − k, since zero eigenvalues appear in the heat trace but not in ζ.

**nLab:** [zeta function of an elliptic differential operator](https://ncatlab.org/nlab/show/zeta+function+of+an+elliptic+differential+operator). It says: “detᵣₑg H ≔ exp(−ζ′ₕ(0)).”

**Sources:** none listed.

### Almost conjugate subgroups preserve spectra

**Remember:** Subgroups H and J of a finite group G are almost conjugate when they meet every conjugacy class of G in the same number of elements.

*True by definition.* MSC 58J53 (Isospectrality). arXiv math.SP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let a finite group G act freely by isometries on a closed hyperbolic surface X. Subgroups H and J are almost conjugate if they contain the same number of elements of each conjugacy class of G.

**Problem.** If H and J are almost conjugate, the quotient surfaces X/H and X/J have the same Laplace eigenvalues, including multiplicities.

**How the definition helps.** The eigenfunctions on X/H are the H-fixed eigenfunctions on X. The dimension of the H-fixed part of an eigenspace is the average over H of its character (our own argument). That average depends only on class counts, so each eigenspace of X has H-fixed and J-fixed parts of equal dimension.

**Wikipedia:** [Isospectral](https://en.wikipedia.org/wiki/Isospectral). It says: “are subgroups of G meeting each conjugacy class of G in the same number of elements”

**Sources:**

- [Toshikazu Sunada, Riemannian Coverings and Isospectral Manifolds (1985).](https://doi.org/10.2307/1971195)

### Fiberwise nondegeneracy preserves parameters

**Remember:** A critical point of x ↦ F(u, x) for fixed parameter u is fiberwise nondegenerate when the Hessian of F in x alone is invertible there.

*Rules out counterexamples.* MSC 58K05 (Critical points of functions and mappings on manifolds). arXiv math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let F(u,x) be a smooth real function of a parameter u and a variable x. A fiber critical point is a critical point of x ↦ F(u,x) for fixed u. It is fiberwise nondegenerate if the Hessian of F in x alone is invertible there.

**Problem.** Near a fiberwise nondegenerate critical point, the fiber critical points form a smooth graph x = c(u). Coordinates that fix u express F as its value on the graph plus a fixed sum of signed squares.

**How the definition helps.** The invertible fiber Hessian lets the implicit function theorem solve ∂ₓF(u,x) = 0 as x = c(u) (our own argument). The Morse lemma with parameters, after centering on the graph and subtracting F(u,c(u)), gives the signed squares. For F(u,x) = ux the full Hessian is invertible, but ∂ₓF = u vanishes only on u = 0, not on a graph over u.

**nLab:** [Morse lemma](https://ncatlab.org/nlab/show/Morse+lemma). It says: “The Morse lemma states that for any nondegenerate critical point p of f there is a chart φ: U → ℝⁿ around p such that the function in these coordinates is quadratic”

**Paper or page:** [Local intersections of Lagrangian manifolds correspond to catastrophe theory](https://arxiv.org/abs/1811.10165v5). It says: “There exists a change of coordinates K on a neighbourhood of 0”

**Sources:** none listed.

### Normal nondegeneracy excludes quartics

**Remember:** A smooth real function is Morse–Bott along a critical submanifold when the kernel of its Hessian there equals the tangent space.

*Rules out counterexamples.* MSC 58K05 (Critical points of functions and mappings on manifolds). arXiv math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A smooth real function is Morse–Bott along a submanifold of critical points if the kernel of its Hessian there is exactly the tangent space. The Hessian is the quadratic form of second derivatives, so it is then nondegenerate in the normal directions.

**Problem.** Near each point of that submanifold, smooth coordinates express the function as its critical value plus signed squares of the normal coordinates.

**How the definition helps.** The Morse lemma with parameters, applied in the normal directions, gives coordinates that vary smoothly along the submanifold (our own explanation). For y⁴ the critical line y = 0 is smooth, but the normal Hessian vanishes and y⁴ is not a signed square.

**Paper or page:** [Gradient Flow in Morse and Analytic Settings](https://arxiv.org/abs/2311.09968v1). It says: “Let f: M → ℝ be Morse–Bott and N a l-dimensional critical submanifold of f with index λ.”

**Sources:**

- [Raoul Bott, Nondegenerate Critical Manifolds](https://doi.org/10.2307/1969631)

### Distinct critical values give stability

**Remember:** An excellent Morse function has an invertible Hessian at every critical point and assigns distinct values to distinct critical points.

*Rules out counterexamples. Confidence: medium.* MSC 58K25 (Stability theory for manifolds), 58K05. arXiv math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An excellent Morse function has an invertible Hessian at every critical point and gives distinct critical points distinct values.

**Problem.** On a closed smooth manifold, every sufficiently small smooth perturbation of an excellent Morse function differs from it by source and target coordinate changes.

**How the definition helps.** Distinct values let one target coordinate change move each critical value independently (our own explanation). Morse coordinates handle the critical points, and integrating a vector field handles the rest. For cos(2θ) on the circle, raising one of the two equal maxima changes the number of critical values, which no coordinate change can undo.

**Wikipedia:** [Morse theory](https://en.wikipedia.org/wiki/Morse_theory). It says: “two critical points are at the same height, which can be resolved by a slight perturbation of f.”

**Sources:**

- [Martin Golubitsky and Victor Guillemin, Stable Mappings and Their Singularities](https://doi.org/10.1007/978-1-4615-7904-5)

### Multijets rule out quadruple points

**Remember:** The order-zero four-point multijet evaluates a map at four distinct ordered source points, detecting quadruple points where all four values agree.

*Rules out counterexamples.* MSC 58K30 (Global theory of singularities), 57R35. arXiv math.GT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The four-point multijet of order zero records the values of a map at four distinct ordered source points. A quadruple point is where all four values agree, so the multijet lands in the diagonal of the fourth power of the target.

**Problem.** For a generic smooth map from a surface to a three-manifold, the four-point multijet is transverse to the diagonal and there are no quadruple points. Here generic means on a set containing a countable intersection of open dense sets in the smooth Whitney topology.

**How the definition helps.** The multijet transversality theorem makes the multijet of a generic map transverse to the diagonal. Four points on a surface give a space of dimension eight, and the diagonal has codimension nine, so transverse means disjoint. Distinct source points matter, because the tuple (x,x,x,x) would be a coincidence for every map (our own explanation).

**nLab:** [transversal maps](https://ncatlab.org/nlab/show/transversal+maps). It says: “Maps f: X → Z, g: Y → Z with dim(X)+dim(Y) &lt; dim(Z) are transversal iff their images are disjoint.”

**Sources:**

- [John N. Mather, Stability of C∞ Mappings V. Transversality](https://doi.org/10.1016/0001-8708(70)90028-9)

### Intrinsic Hessians recognize folds

**Remember:** Where a smooth map to dimension p ≤ n has rank p − 1, a fold point has nondegenerate second derivative on the kernel modulo the derivative's image.

*Rules out counterexamples.* MSC 58K40 (Classification; finite determinacy of map germs). arXiv math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let a smooth map go from dimension n to dimension p ≤ n, with derivative of rank p − 1 at a point. Its intrinsic second derivative is the second derivative on kernel directions, read modulo the image of the first derivative. The point is a fold if this quadratic form is nondegenerate.

**Problem.** Near a fold point, smooth source and target coordinates put the map in the form (u,x) ↦ (u,Q(x)) for a nondegenerate quadratic form Q.

**How the definition helps.** After straightening the first p − 1 outputs, the intrinsic second derivative becomes the Hessian of the last output in the remaining variables (our own argument). The Morse lemma with parameters makes that output quadratic after subtracting its critical value. At the origin of (u,x) ↦ (u,x³ + ux), the rank is p − 1, but the intrinsic second derivative vanishes.

**Paper or page:** [Local intersections of Lagrangian manifolds correspond to catastrophe theory](https://arxiv.org/abs/1811.10165v5). It says: “There exists a change of coordinates K on a neighbourhood of 0”

**Sources:**

- [Martin Golubitsky and Victor Guillemin, Stable Mappings and Their Singularities](https://doi.org/10.1007/978-1-4615-7904-5)

### In smooth sets, every differential form comes from one universal form

**Remember:** A smooth set X is a sheaf on Cartesian spaces ℝᵏ, an n-form on X is a sheaf map X → Ωⁿ, and the identity of Ωⁿ is the universal n-form.

*True by definition.* MSC 58A03 (Topos-theoretic approach to differentiable manifolds), 58A10. arXiv math.DG, math.CT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A smooth set is a sheaf on the Cartesian spaces ℝᵏ and the smooth maps between them. The sheaf Ωⁿ assigns to each Cartesian space its smooth n-forms, with pullback along smooth maps. An n-form on a smooth set X is a morphism of sheaves X → Ωⁿ, and the identity of Ωⁿ is the universal n-form.

**Problem.** For every smooth set X, each differential n-form on X is the pullback of one universal n-form along a map X → Ωⁿ. For n ≥ 1, Ωⁿ is a smooth set but not a diffeological space, a smooth set whose plots are determined by their maps of points.

**How the definition helps.** Any form α: X → Ωⁿ is the pullback of the universal form along α, since id ∘ α = α (our own explanation). For n ≥ 1, Ωⁿ has one point but many plots, such as the zero and volume forms on ℝⁿ. A diffeological plot is determined by its point map, so Ωⁿ is not diffeological.

**nLab:** [geometry of physics -- smooth sets](https://ncatlab.org/nlab/show/geometry+of+physics+--+smooth+sets), [smooth set](https://ncatlab.org/nlab/show/smooth+set). It says: “This statement is of course in a way a big tautology. Nevertheless it is a very useful tautology to make explicit.”

**Sources:**

- [Urs Schreiber, Differential cohomology in a cohesive infinity-topos (2013), arXiv:1310.7930](https://arxiv.org/abs/1310.7930)

### Covers with overlaps diffeomorphic to ℝⁿ make Čech nerves cofibrant

**Remember:** In a differentiably good open cover, every nonempty finite overlap is diffeomorphic to ℝⁿ, and its Čech nerve puts (k+1)-fold overlaps in degree k.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58A05 (Differentiable manifolds, foundations), 18N40, 18F20. arXiv math.DG, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A differentiably good open cover of a smooth manifold is one in which every nonempty finite intersection is diffeomorphic to ℝⁿ. Its Čech nerve is the simplicial presheaf whose k-simplices are the disjoint union of the (k+1)-fold intersections.

**Problem.** The Čech nerve of a differentiably good open cover is cofibrant in the projective local model structure on simplicial presheaves on Cartesian spaces. So it is a cofibrant resolution of the manifold.

**How the definition helps.** Each nonempty intersection is a copy of ℝⁿ, so it is a representable presheaf on Cartesian spaces. The Čech nerve is then built by attaching representable simplices along their boundaries, one for each nondegenerate index tuple. Such cell attachments are cofibrant in the projective structure, and localizing keeps cofibrations (our own explanation). The cover condition makes the map to the manifold a local weak equivalence.

**nLab:** [good open cover](https://ncatlab.org/nlab/show/good+open+cover), [function algebras on infinity-stacks](https://ncatlab.org/nlab/show/function+algebras+on+infinity-stacks). It says: “The point is that with this definition, the Cech nerve C(U) ∈ \[ThCartSpᵒᵖ, sSet\]<sub>proj</sub> is cofibrant, by the characterization of cofibrant objects in the projective model structure.”

**Sources:**

- [Domenico Fiorenza, Urs Schreiber, Jim Stasheff, Čech cocycles for differential characteristic classes, Adv. Theor. Math. Phys. 16 (2012) 149–250, arXiv:1011.4735](https://arxiv.org/abs/1011.4735)

### Diffeology gives orbit spaces a tangent space equal to the stratified one

**Remember:** The internal tangent space at q ∈ M/G sums tangent spaces of locally lifting plots through q, identifying v in r ∘ φ with dφ(v) in r.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58A05 (Differentiable manifolds, foundations), 57M60. arXiv math.DG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A plot of an orbit space M/G is a map from an open set of ℝᵏ that lifts locally to a smooth map into M. The internal tangent space at an orbit q is the direct sum of the tangent spaces at the basepoints of all plots through q. In it, v in the summand of r ∘ φ is identified with dφ(v) in the summand of r, for each smooth pointed reparametrization φ.

**Problem.** Let a Lie group G act properly on a manifold M, and give M/G the quotient diffeology. At each orbit, the internal tangent space is isomorphic to the tangent space of its orbit-type stratum, the manifold of nearby orbits with conjugate stabilizers.

**How the definition helps.** This quotient defines a tangent space at every orbit, even a singular one, using only plots (our own explanation). The cited comparison theorem for proper actions identifies it with the tangent space of the orbit-type stratum.

**Paper or page:** [The Structure of the Internal Tangent Space to a Point of the Orbit Space of a Manifold under a Proper Lie Group Action](https://arxiv.org/abs/2511.06415). It says: “the internal tangent space to \[x\]∈M/G viewed as a diffeological space with the quotient diffeology is isomorphic to the stratified tangent space to \[x\]∈M/G viewed as a stratified space with induced orbit-type stratification.”

**Sources:**

- [I. Cinzori, The Structure of the Internal Tangent Space to a Point of the Orbit Space of a Manifold under a Proper Lie Group Action, arXiv:2511.06415 (2025)](https://arxiv.org/abs/2511.06415)

### In derived manifolds, the cobordism cup product is always intersection

**Remember:** The derived intersection A ×ʰ<sub>X</sub> B of embeddings into X is their homotopy pullback in derived manifolds, matching ordinary intersection when transverse.

*Makes the theorem clean to state or prove.* MSC 58A05 (Differentiable manifolds, foundations), 14A30, 55N22. arXiv math.DG, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For embeddings A → X and B → X, their derived intersection A ×ʰ<sub>X</sub> B is the homotopy pullback in derived smooth manifolds. It always exists, and it is the ordinary intersection when A and B are transverse.

**Problem.** Let A and B be closed embedded submanifolds of X. In unoriented cobordism of X, their classes satisfy \[A\] ⌣ \[B\] = \[A ×ʰ<sub>X</sub> B\], even without transversality.

**How the definition helps.** Spivak’s theorem identifies the cobordism class of the derived intersection with the cup product \[A\] ⌣ \[B\] (our own explanation). No transversality is needed, because the homotopy pullback exists for every pair of embeddings.

**nLab:** [derived smooth manifold](https://ncatlab.org/nlab/show/derived+smooth+manifold). It says: “By using derived smooth manifolds instead of ordinary smooth manifolds here, the condition that f be transversal to B could be dropped.”

**Sources:**

- [David I. Spivak, Derived smooth manifolds, Duke Math. J. 153 (2010), arXiv:0810.5174](https://arxiv.org/abs/0810.5174)

### A curl defined by the target measure describes all measure-preserving diffusions

**Remember:** For a positive volume form P on an oriented n-manifold, d(ι<sub>Y</sub> P) = divᴾ(Y)P defines P-divergence, and ι<sub>Z</sub> P = d(ι<sub>A</sub> P) defines Z = curlᴾ(A).

*Makes the theorem clean to state or prove.* MSC 58A10 (Differential forms in global analysis), 60J60, 53A45. arXiv math.PR, math.DG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let P be a positive volume form on an oriented n-manifold. The P-divergence of a vector field Y is defined by d(ι<sub>Y</sub> P) = divᴾ(Y)P. The P-curl of a bivector field A is the vector field with ι<sub>curlᴾ(A)</sub>P = d(ι<sub>A</sub> P), so every P-curl has zero P-divergence.

**Problem.** Consider a smooth Stratonovich diffusion with drift X and noises Yᵢ on a closed oriented n-manifold, n ≥ 2, with volume form P. Then P is stationary exactly when X − ½∑ᵢ divᴾ(Yᵢ)Yᵢ is locally a P-curl, and globally a P-curl plus a field whose contraction with P represents its de Rham class.

**How the definition helps.** Stationarity says the corrected drift has zero P-divergence, so its contraction with P is a closed (n−1)-form (our own explanation). The Poincaré lemma makes that form locally exact, of the form d(ι<sub>A</sub> P), which is a P-curl. Globally, subtracting a representative of its cohomology class leaves an exact form.

**Paper or page:** [A Unifying and Canonical Description of Measure-Preserving Diffusions](https://arxiv.org/abs/2105.02845v1), [A Unifying and Canonical Description of Measure-Preserving Diffusions](https://arxiv.org/abs/2105.02845v1). It says: “there is no need to introduce other structures such as a Riemannian metric, local coordinates, or a reference measure.”

**Sources:**

- [Alessandro Barp, So Takao, Michael Betancourt, Alexis Arnaudon, Mark Girolami, A Unifying and Canonical Description of Measure-Preserving Diffusions, arXiv:2105.02845 (2021)](https://arxiv.org/abs/2105.02845v1)

### A second differential gives formality

**Remember:** On a complex manifold with dᶜ = i(∂̄ − ∂), a formal algebra links to its cohomology via product-preserving maps inducing cohomology isomorphisms.

*True by definition.* MSC 58A14 (Hodge theory in global analysis). arXiv math.DG, math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** On a complex manifold put dᶜ = i(∂̄ − ∂). The dᶜ-closed forms are an algebra with differential d, which maps into all forms by inclusion and onto dᶜ-cohomology by projection. An algebra is formal when maps like these, preserving products and inducing isomorphisms on cohomology, link it to its cohomology.

**Problem.** The real de Rham algebra of a compact Kähler manifold is formal.

**How the definition helps.** On a compact Kähler manifold the ddᶜ lemma says a form closed under d and dᶜ and exact for one of them is ddᶜ of a form. It makes d induce zero on dᶜ-cohomology and makes both maps isomorphisms on cohomology (our own explanation). So no multiplicative choice of harmonic representatives is needed.

**Wikipedia:** [Kähler manifold](https://en.wikipedia.org/wiki/K%C3%A4hler_manifold). It says: “A related result is that every compact Kähler manifold is formal in the sense of rational homotopy theory.”

**Sources:**

- [P. Deligne, P. Griffiths, J. Morgan, and D. Sullivan, Real homotopy theory of Kähler manifolds (1975)](https://doi.org/10.1007/BF01389853)

### Equivalent metrics preserve reduced cohomology

**Remember:** Reduced L² cohomology is L² closed forms modulo the L² closure of exact forms, and uniformly equivalent metrics bound each other by constants.

*True by definition.* MSC 58A14 (Hodge theory in global analysis). arXiv math.DG, math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Reduced L² cohomology is the square-integrable closed forms modulo the L² closure of the exact forms. Two metrics are uniformly equivalent when each is at most a constant times the other at every point.

**Problem.** For a fixed closed exterior derivative, uniformly equivalent metrics give the same reduced L² cohomology. Their harmonic spaces are canonically isomorphic.

**How the definition helps.** Uniformly equivalent metrics give the same L² forms with equivalent norms. Equivalent norms have the same convergent sequences, so they give the same closure of the derivatives and the same quotient. For each metric, orthogonal projection picks the representative perpendicular to that closure, the harmonic form (our own argument). So the harmonic spaces are canonically isomorphic through the quotient.

**Paper or page:** [Geometric singularities and Hodge theory](https://arxiv.org/abs/2407.01170v3). It says: “also mutually bounded and yield equivalent L²-spaces which are equal as sets.”

**Sources:** none listed.

### Green operators give current primitives

**Remember:** On currents, forms with distribution coefficients, the Green operator G vanishes on harmonic forms and inverts the Hodge Laplacian Δ orthogonal to them.

*True by definition.* MSC 58A14 (Hodge theory in global analysis). arXiv math.DG, math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Currents are differential forms with distribution coefficients. The Green operator G inverts the Hodge Laplacian Δ on the forms perpendicular to the harmonic forms. It is zero on harmonic forms, so ΔG is the identity minus harmonic projection.

**Problem.** On a closed oriented Riemannian manifold, each exact current S satisfies S = d(d⁎GS), where d⁎ is the adjoint of d.

**How the definition helps.** An exact current has no harmonic part, so (dd⁎ + d⁎d)GS = S. Since G commutes with d and dS = 0, the term d⁎dGS = d⁎GdS vanishes, leaving S = d(d⁎GS). Elliptic theory extends these identities to currents (our own derivation).

**Paper or page:** [On linking numbers and Biot-Savart kernels](https://arxiv.org/abs/2509.02802v1). It says: “Let S = dT be an exact current with S ∈ 𝒟′ₖ(M). Then in fact S = d(d\*G(S)).”

**Sources:** none listed.

### Harmonic duality reverses twists

**Remember:** For a closed real 1-form θ, a θ-twisted harmonic form is killed by d\_θα = dα + θ∧α and its adjoint d⁎ + ι\_θ.

*True by definition.* MSC 58A14 (Hodge theory in global analysis). arXiv math.DG, math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For a closed real one-form θ, the twisted derivative is d\_θα = dα + θ∧α. A θ-twisted harmonic form is killed by d\_θ and by its adjoint d⁎ + ι\_θ, where ι\_θ is contraction with the vector dual to θ.

**Problem.** On a closed oriented Riemannian n-manifold, the Hodge star bijects θ-twisted harmonic k-forms with (−θ)-twisted harmonic (n − k)-forms.

**How the definition helps.** In a local orthonormal frame, d = ∑eᵢ∧∇ᵢ has adjoint −∑ιᵢ∇ᵢ, while θ∧ has adjoint +ι\_θ, so only the derivative term gains a minus sign. The star turns each eᵢ∧ into ιᵢ with a sign depending only on degree. So it turns the two equations for θ into the two equations for −θ (our own calculation).

**Paper or page:** [Morse-Novikov cohomology on foliated manifolds](https://arxiv.org/abs/2202.04508v1). It says: “the Hodge star operator ⋆𝓕 satisfies ⋆𝓕 Δ𝓕,ω = Δ𝓕,−ω ⋆𝓕.”

**Sources:** none listed.

### Lefschetz harmonic forms preserve symmetry

**Remember:** In a graded Lefschetz complex where differential d and degree ±2 operators L, Λ form an sl₂ action, a vector is Lefschetz harmonic when d and dΛ − Λd kill it.

*True by definition.* MSC 58A14 (Hodge theory in global analysis). arXiv math.DG, math.AP. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A Lefschetz complex is a graded complex with differential d and operators L and Λ that change degree by +2 and −2. The operators make the space a representation of sl₂, the Lie algebra of traceless two-by-two matrices. A vector is Lefschetz harmonic when d and the commutator dΛ − Λd both kill it.

**Problem.** Suppose d commutes with L in a Lefschetz complex centered at degree n. Then Lⁿ⁻ᵏ maps the Lefschetz harmonic vectors of degree k bijectively onto those of degree 2n − k, for 0 ≤ k ≤ n.

**How the definition helps.** In our own argument, the commutator identities show that L and Λ preserve the Lefschetz harmonic vectors, so these form an sl₂ representation. In a graded sl₂ representation centered at degree n, Lⁿ⁻ᵏ is a bijection from degree k to degree 2n − k. So no choice of cohomology representatives is needed.

**Paper or page:** [HKT manifolds: Hodge theory, formality and balanced metrics](https://arxiv.org/abs/2207.09168v2). It says: “the space of Lefschetz harmonic p-forms”

**Sources:** none listed.

### Nonlinear classes have unique minimizers

**Remember:** Reduced Lᵖ cohomology quotients weakly closed forms with \|·\|ᵖ integrable by the Lᵖ closure of dβ for Lᵖ forms β with dβ in Lᵖ.

*True by definition.* MSC 58A14 (Hodge theory in global analysis). arXiv math.DG, math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** An Lᵖ form is a form whose length to the pth power is integrable. Reduced Lᵖ cohomology is the weakly closed Lᵖ forms modulo the Lᵖ closure of the exact ones. The exact ones are the derivatives dβ of Lᵖ forms β with Lᵖ derivative.

**Problem.** On a complete Riemannian manifold, each reduced Lᵖ class has a unique form of least norm when 1 &lt; p &lt; ∞.

**How the definition helps.** Each reduced class is a closed affine subspace of Lᵖ, because the exact forms are replaced by their closure. For 1 &lt; p &lt; ∞, Lᵖ is uniformly convex, so each closed affine subspace has a unique point nearest zero (our own argument). Differentiating the pth power of the norm along exact forms gives the equation d⁎(\|h\|ᵖ⁻²h) = 0.

**Paper or page:** [Lp -cohomology and the geometry of p-harmonic forms](https://arxiv.org/abs/2403.19481v2). It says: “such that \[h\]ᵣₑ𝒹 = φ, and d\*(\|h\|ᵖ⁻²h) = 0.”

**Sources:** none listed.

### Nonlinear stars swap conjugate exponents

**Remember:** For 1 &lt; p &lt; ∞, the nonlinear Hodge star is ⋆(\|h\|ᵖ⁻²h), and a p-harmonic form has dh = 0 and d⁎(\|h\|ᵖ⁻²h) = 0 weakly.

*True by definition.* MSC 58A14 (Hodge theory in global analysis). arXiv math.DG, math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For 1 &lt; p &lt; ∞, the nonlinear Hodge star sends a k-form h to ⋆(\|h\|ᵖ⁻²h), the ordinary Hodge star of h rescaled by \|h\|ᵖ⁻². A p-harmonic form h is weakly closed, dh = 0, and weakly coclosed after rescaling, d⁎(\|h\|ᵖ⁻²h) = 0.

**Problem.** On a complete oriented Riemannian n-manifold, the nonlinear star bijects Lᵖ p-harmonic k-forms with Lᑫ q-harmonic (n − k)-forms. Here q = p/(p − 1).

**How the definition helps.** If ω = ⋆(\|h\|ᵖ⁻²h), then \|ω\|ᑫ⁻²ω = ±⋆h, because (p − 1)(q − 2) + (p − 2) = 0 (our own calculation). So dω = 0 is the rescaled coclosed equation for h, and the q-coclosed equation for ω is dh = 0. Also \|ω\|ᑫ = \|h\|ᵖ, so Lᵖ forms go to Lᑫ forms.

**Paper or page:** [Lp -cohomology and the geometry of p-harmonic forms](https://arxiv.org/abs/2403.19481v2). It says: “Then ⋆ₚ defines a bijective”

**Sources:** none listed.

### Jet pullbacks classify formal solutions

**Remember:** The infinite prolongation of E ⊆ J∞Y pulls J∞E → J∞J∞Y back along jet comultiplication, picking jets whose own jet is in J∞E.

*True by definition.* MSC 58A20 (Jets in global analysis). arXiv math.DG. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Let J∞Y be the bundle of infinite jets, the formal Taylor series of sections of a bundle Y. The infinite prolongation of an equation E ⊆ J∞Y is the pullback of J∞E → J∞J∞Y along the jet comultiplication J∞Y → J∞J∞Y. Its points are the infinite jets whose own jet lies in J∞E, so the equation and all its derivatives hold.

**Problem.** Every parametrized family of formal solutions factors uniquely through the universal family over the infinite prolongation.

**How the definition helps.** A family of formal solutions is a family of jets whose own jets satisfy E. This is exactly a compatible pair of maps into the two factors of the pullback (our own explanation). The universal property of the pullback then gives the unique factorization.

**Paper or page:** [Synthetic geometry of differential equations: I. Jets and comonad structure](https://arxiv.org/abs/1701.06238v1). It says: “Every parametrized family of formal solutions of this PDE factors uniquely through a universal one”

**Sources:**

- [Igor Khavkine and Urs Schreiber, Synthetic geometry of differential equations: I. Jets and comonad structure](https://arxiv.org/abs/1701.06238v1)

### Constant rank along flows makes involutive singular distributions integrable

**Remember:** A smooth singular distribution D is locally spanned by smooth vector fields in D, with constant rank along flows when dim D is constant on their integral curves.

*Rules out counterexamples. Confidence: medium.* MSC 58A30 (Vector distributions (subbundles of the tangent bundles)), 53C12. arXiv math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A smooth singular distribution D assigns to each point a tangent subspace, spanned locally by smooth vector fields that lie in D. It has constant rank along flows if dim D stays constant along each integral curve of each such vector field.

**Problem.** A smooth singular distribution D is integrable exactly when it is involutive, that is closed under Lie brackets, and has constant rank along flows. Integrable means that each point lies on an immersed submanifold whose tangent spaces equal D.

**How the definition helps.** An integral curve of a vector field in D stays in one leaf, and a leaf has one dimension, so constant rank along flows is necessary. The Stefan–Sussmann theorem shows that constant rank along flows and involutivity together suffice. Involutivity alone is not enough: on ℝ², take horizontal directions at x ≤ 0 and the whole plane at x &gt; 0 (our own example). Brackets close, but a horizontal flow crosses the rank jump.

**Paper or page:** [A Stefan-Sussmann theorem for normal distributions on manifolds with boundary](https://arxiv.org/abs/2109.04845). It says: “The following are equivalent. D is integrable. D is involutive and has constant rank along the integral curves of local D-sections.”

**Sources:**

- [D. Perrella, D. Pfefferlé and L. Stoyanov, A Stefan-Sussmann theorem for normal distributions on manifolds with boundary, arXiv:2109.04845 (2021)](https://arxiv.org/abs/2109.04845)

### Plotwise triviality survives pullback

**Remember:** A diffeological principal G-bundle P → B has a fiber-preserving right G-action, pulls back equivariantly to U × G over each plot U → B, and makes pg = q smooth in (p,q).

*True by definition.* MSC 58A40 (Differential spaces). arXiv math.DG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A diffeological principal G-bundle is a smooth surjection P → B with a fiber-preserving right action of a diffeological group G. Over every plot, a smooth map U → B from an open set of some ℝᵏ, the pullback of P must be equivariantly diffeomorphic to U × G. Also, the unique g with pg = q must depend smoothly on each pair (p,q) in one fiber.

**Problem.** Pulling a diffeological principal bundle back along a smooth map gives another principal bundle. Pullback assigns to each new base point the fiber over its image.

**How the definition helps.** A plot of the new base composed with the base map is a plot of the old base. Pulling back twice equals pulling back along the composite, so the new bundle is trivial over every plot (our own proof). The smooth map giving the unique g restricts to the new fibers, which are copies of the old ones (our own).

**Paper or page:** [Diffeological Principal Bundles and Principal Infinity Bundles](https://arxiv.org/abs/2202.11023v4). It says: “the pullback p₀∗P is trivial”

**Sources:**

- [Emilio Minichiello, Diffeological Principal Bundles and Principal Infinity Bundles](https://arxiv.org/abs/2202.11023v4)

### Maps from the odd line make 0\|1 field theories closed differential forms

**Remember:** A 0\|1-dimensional topological field theory over X is an automorphism-invariant function on maps ℝ<sup>0\|1</sup> → X; concordance comes from one over X × ℝ.

*True by definition. Confidence: medium.* MSC 58A50 (Supermanifolds and graded manifolds), 58A10, 81T45. arXiv math.AT, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A 0\|1-dimensional topological field theory over a manifold X assigns numbers to the odd line ℝ<sup>0\|1</sup> with maps to X, invariantly under its automorphisms. Such data is a function on the supermanifold of maps ℝ<sup>0\|1</sup> → X. Two theories are concordant if one theory over X × ℝ restricts to them at 0 and 1.

**Problem.** Degree-n 0\|1-dimensional topological field theories over X are the closed n-forms on X (Hohnhold–Kreck–Stolz–Teichner). Their concordance classes are the de Rham cohomology group Hⁿ(X).

**How the definition helps.** The mapping supermanifold is the odd tangent bundle ΠTX, and its functions are the differential forms on X (our own explanation). Odd translations of ℝ<sup>0\|1</sup> act on them by the exterior derivative d, so invariance means closedness (our own). For concordance, a closed form on X × ℝ joining two forms is a de Rham homotopy between them (our own).

**nLab:** [shifted tangent bundle](https://ncatlab.org/nlab/show/shifted+tangent+bundle). It says: “ΠTX = \[ℝ<sup>0\|1</sup>, X\] is the internal hom object in the category of supermanifolds of maps from ℝ<sup>0\|1</sup> to X.”

**Sources:**

- [H. Hohnhold, M. Kreck, S. Stolz and P. Teichner, Differential forms and 0-dimensional supersymmetric field theories, Quantum Topology 2 (2011), 1–41](https://doi.org/10.4171/QT/12)

### Maps of graded manifolds are detected by probes with one ordinary point

**Remember:** A graded point is a ℤ₂ⁿ-manifold with one ordinary point and finitely many nonzero-degree formal coordinates; morphisms S → M form M's restricted functor of points.

*Makes the theorem clean to state or prove.* MSC 58A50 (Supermanifolds and graded manifolds), 18A22. arXiv math.DG, math.CT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A ℤ₂ⁿ-manifold is a manifold with extra formal coordinates whose degrees lie in ℤ₂ⁿ. A graded point is a ℤ₂ⁿ-manifold with a single ordinary point and finitely many formal coordinates of nonzero degree. The restricted functor of points of a ℤ₂ⁿ-manifold M assigns to each graded point S the set of morphisms S → M.

**Problem.** Restrict to natural transformations whose components are smooth over each probe's degree-zero scalar algebra. Then the restricted functor of points of ℤ₂ⁿ-manifolds is fully faithful, so each such transformation comes from a unique morphism of ℤ₂ⁿ-manifolds.

**How the definition helps.** A morphism of ℤ₂ⁿ-manifolds is fixed by what it does to formal coordinates at each point, and graded points record exactly that data (our own explanation). The restricted functor-of-points theorem rebuilds the morphism from these values, using smoothness over the degree-zero scalars.

**Paper or page:** [The Schwarz-Voronov Embedding of ℤ₂ⁿ-Manifolds](https://arxiv.org/abs/1906.09834v2). It says: “We show that it is sufficient to consider ℤ₂ⁿ-points, i.e., trivial ℤ₂ⁿ-manifolds for which the reduced manifold is just a single point, as 'probes' when employing the functor of points.”

**Sources:**

- [Andrew James Bruce, Eduardo Ibarguengoytia, Norbert Poncin, The Schwarz-Voronov Embedding of ℤ₂ⁿ-Manifolds, arXiv:1906.09834v2 (2020), SIGMA 16 (2020), 002, 47 pages](https://arxiv.org/abs/1906.09834v2)

### On supermanifolds, integrate integral forms instead of top-degree forms

**Remember:** A top integral form is a Berezinian-bundle section changing locally by the super-determinant, integrated via its all-odd coefficient over even coordinates.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58A50 (Supermanifolds and graded manifolds), 58C35. arXiv math.DG, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** On a smooth supermanifold, a top integral form is a section of the Berezinian bundle. Locally it is one coefficient function, which changes by the Berezinian, the super-determinant, of each coordinate change. Berezin integration integrates the coefficient of the product of all odd coordinates over the even ones.

**Problem.** On an oriented smooth supermanifold of positive odd dimension, every compactly supported top integral form has a well-defined integral. Ordinary differential forms have no top degree.

**How the definition helps.** Since Berezin integration and top integral forms change by the same Berezinian, the local integrals agree in all oriented charts (our own explanation). Differential forms cannot serve: dθ for an odd coordinate θ is even, so its powers never vanish and there is no top degree.

**nLab:** [integration over supermanifolds](https://ncatlab.org/nlab/show/integration+over+supermanifolds). It says: “apparently for integration it is not really essential that a form is a top power, what is rather essential is that it is, locally, the wedge product of a basis of 1-forms.”

**Sources:**

- [Edward Witten, Notes On Supermanifolds and Integration (2012), arXiv:1209.2199](https://arxiv.org/abs/1209.2199)

### Symmetric multiple vector bundles are exactly the graded bundles, by full linearization

**Remember:** Full linearization turns a degree-k graded bundle with weights 1 to k into a k-fold vector bundle splitting weight-j coordinates across j-subsets of k directions with permutations.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58A50 (Supermanifolds and graded manifolds), 58A32. arXiv math.DG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A degree-k graded bundle has fiber coordinates of weights 1 to k, which change by weight-preserving polynomials. Its full linearization is a k-fold vector bundle, which has k separate linear directions. It splits each weight-j coordinate into components, one for each j-element subset of the directions, and it keeps the action of permutations of the directions.

**Problem.** Full linearization and diagonalization give an equivalence of categories between graded bundles of degree k and symmetric k-fold vector bundles. The symmetry maps, indexed by the symmetric group, are part of the data.

**How the definition helps.** Diagonalization, which sets all k directions equal, returns the graded bundle, and the permutation maps record which linear components came from one coordinate (our own). For example, a weight-two coordinate becomes a component linear in each of two directions, symmetric under swapping them. The theorem's work is to show that these symmetry data also recover all morphisms.

**Paper or page:** [Polarisation of Graded Bundles](https://arxiv.org/abs/1512.02345v2). It says: “We fully characterise the image of the full linearisation functor and show that we obtain a subcategory of k-fold vector bundles consisting of symmetric k-fold vector bundles equipped with a family of morphisms indexed by the symmetric group Sₖ.”

**Sources:**

- [Andrew James Bruce, Janusz Grabowski, Mikolaj Rotkiewicz, Polarisation of Graded Bundles, arXiv:1512.02345v2 (2016), SIGMA 12 (2016), 106, 30 pages](https://arxiv.org/abs/1512.02345v2)

### A local addition makes the space of smooth maps a manifold

**Remember:** A local addition η on M maps a neighborhood U of TM's zero section to M with η(0<sub>p</sub>) = p so (base(v), η(v)) maps U diffeomorphically onto a diagonal neighborhood in M × M.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58B10 (Differentiability questions for infinite-dimensional manifolds), 46T05. arXiv math.DG, math.FA. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A local addition on a manifold M is a smooth map η from an open neighborhood U of the zero section in TM to M. It sends the zero vector at each point p to p. Also v ↦ (base point of v, η(v)) maps U diffeomorphically onto an open neighborhood of the diagonal in M × M.

**Problem.** Take a compact manifold N and a manifold M, possibly infinite-dimensional, that has a local addition. Then the space C∞(N, M) of smooth maps from N to M is a smooth manifold.

**How the definition helps.** A map near g: N → M is the same as a small section s of the pulled-back tangent bundle g\*TM, through s ↦ η ∘ s. So spaces of sections give charts (our own explanation). Kriegl and Michor's mapping-space theorem shows, in convenient calculus, that the chart changes are smooth when N is compact.

**nLab:** [local addition](https://ncatlab.org/nlab/show/local+addition). It says: “if M is a manifold (possibly infinite dimensional) admitting a local addition, and if N is a compact manifold (possibly with boundary) then C<sup>∞</sup>(N,M) can be given the structure of a smooth manifold”

**Sources:**

- [Andreas Kriegl, Peter W. Michor, The Convenient Setting of Global Analysis, AMS Mathematical Surveys and Monographs 53, 1997 (§42)](https://doi.org/10.1090/surv/053)

### Curve tangents exclude higher derivations

**Remember:** A kinematic tangent vector is the velocity of a smooth curve, while an operational tangent vector is a bounded linear functional on smooth function germs obeying the product rule.

*Rules out counterexamples.* MSC 58B10 (Differentiability questions for infinite-dimensional manifolds). arXiv math.DG, math.FA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A kinematic tangent vector at a point is the velocity of a smooth curve through it. An operational tangent vector is a derivation there. A derivation is a bounded linear functional on germs of smooth functions at the point that obeys the product rule.

**Problem.** In an infinite-dimensional real Hilbert space, every kinematic tangent vector gives a distinct operational tangent vector. Some operational tangent vectors come from no kinematic tangent vector.

**How the definition helps.** A kinematic tangent vector acts by a first derivative, so linear functions tell these vectors apart (our own). At the origin, apply to f''(0) a Hahn–Banach functional that is one on the identity and zero on compact operators. This is a derivation, since the extra terms of the product rule have finite rank. It gives 2 on the squared norm, which every kinematic tangent vector sends to 0.

**nLab:** [operational tangent space](https://ncatlab.org/nlab/show/operational+tangent+space). It says: “For more general smooth spaces, these are no longer equivalent.”

**Sources:**

- [Andreas Kriegl and Peter W. Michor, The Convenient Setting of Global Analysis (1997)](https://www.mat.univie.ac.at/~michor/apbookh.pdf)

### Dual evaluation is conveniently smooth

**Remember:** A map is conveniently smooth if it preserves smooth curves; a Fréchet space is complete under countably many seminorms, and its dual carries uniform convergence on bounded sets.

*Makes the theorem clean to state or prove.* MSC 58B10 (Differentiability questions for infinite-dimensional manifolds), 46A20. arXiv math.FA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A map is conveniently smooth if it sends smooth curves to smooth curves. A Fréchet space is a complete vector space whose topology comes from countably many seminorms. Give its dual the topology of uniform convergence on bounded sets.

**Problem.** Evaluation, which sends a vector and a continuous linear functional to the functional’s value there, is conveniently smooth for every Fréchet space. For real sequences with the product topology, evaluation fails to be jointly continuous.

**How the definition helps.** Bounded bilinear maps are conveniently smooth, and this dual topology makes evaluation bounded on products of bounded sets. For real sequences with the product topology, each basic neighborhood of zero leaves some coordinate free (our own example). Every dual neighborhood contains a nonzero multiple of evaluation at that coordinate. So the pairing is unbounded on every product of two neighborhoods.

**Wikipedia:** [Convenient vector space](https://en.wikipedia.org/wiki/Convenient_vector_space). It says: “Multilinear mappings are smooth if and only if they are bounded”

**Sources:**

- [Andreas Kriegl and Peter W. Michor, The Convenient Setting of Global Analysis (1997)](https://www.mat.univie.ac.at/~michor/apbookh.pdf)

### Strong symplectic forms straighten locally

**Remember:** A closed two-form ω on a Banach manifold is strongly symplectic when v ↦ ω(v, ·) maps each tangent space isomorphically onto its continuous dual with bounded inverse.

*Rules out counterexamples.* MSC 58B20 (Riemannian, Finsler and other geometric structures on infinite-dimensional manifolds), 53D05. arXiv math.DG, math.FA. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A closed two-form ω on a Banach manifold is strongly symplectic if the pairing map v ↦ ω(v, ·) is an isomorphism at each point. It must map the tangent space onto its continuous dual, with bounded inverse. So every one-form α equals ω(X, ·) for exactly one vector field X.

**Problem.** Every strong symplectic form on a Banach manifold is constant in suitable local coordinates.

**How the definition helps.** Moser's argument must solve ω<sub>t</sub>(X<sub>t</sub>, ·) = −α for a vector field, and the invertible pairing allows this (our own account). Interpolate from ω to its constant value at a chart center; nearby pairings stay invertible, and the flow of X<sub>t</sub> gives the coordinates. For a weak form, whose pairing is only injective, Marsden gave an example with no such chart.

**nLab:** [Darboux's theorem](https://ncatlab.org/nlab/show/Darboux%27s+theorem). It says: “for (X, ω) a symplectic manifold there are local charts in which the symplectic form ω takes the form”

**Sources:**

- [Jerrold E. Marsden, Darboux’s Theorem Fails for Weak Symplectic Forms (1972)](https://doi.org/10.2307/2037864)

### Ellwood freeness equals the algebraic Galois condition on Peter–Weyl elements

**Remember:** For fixed subalgebra B and Peter–Weyl algebra P = {a ∈ A : δ(a) ∈ A ⊗ O(G)}, δ is Peter–Weyl–Galois when p ⊗ q ↦ (p ⊗ 1)δ(q) is a bijection P ⊗<sub>B</sub> P → P ⊗ O(G).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58B32 (Geometry of quantum groups), 46L67, 46L55. arXiv math.QA, math.OA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let δ be a coaction of a compact quantum group on a unital C\*-algebra A, and let O(G) be its Hopf algebra of matrix coefficients. The Peter–Weyl algebra P is the set of elements a of A with δ(a) in the algebraic tensor product A ⊗ O(G). The coaction is Peter–Weyl–Galois if the map p ⊗ q ↦ (p ⊗ 1)δ(q) from P ⊗<sub>B</sub> P to P ⊗ O(G) is bijective, where B is the fixed algebra.

**Problem.** A coaction δ of a compact quantum group on a unital C\*-algebra A is Peter–Weyl–Galois exactly when it satisfies the Ellwood condition. That condition asks that the elements (a ⊗ 1)δ(b) span a dense subspace of A ⊗ C(G).

**How the definition helps.** The Galois map on P is the algebraic form of the products (a ⊗ 1)δ(b), so on the Peter–Weyl algebra density becomes exact surjectivity (our own explanation). The Baum–De Commer–Hajac theorem proves that the two conditions are equivalent.

**Paper or page:** [Part III, Free Actions of Compact Quantum Groups on C\*-Algebras](https://arxiv.org/abs/1701.05895). It says: “has dense range or, equivalently, is surjective. (c) The C\*-dynamical system (𝒜,G,α) satisfies the Ellwood condition.”

**Sources:**

- [P. F. Baum, K. De Commer and P. M. Hajac, Free actions of compact quantum groups on unital C\*-algebras, Documenta Mathematica 22 (2017) 825–849](https://doi.org/10.4171/dm/579)
- [Part III, Free Actions of Compact Quantum Groups on C\*-Algebras (arXiv 1701.05895)](https://arxiv.org/abs/1701.05895)

### Strong connections make associated modules of quantum bundles projective

**Remember:** A strong connection on a right H-comodule algebra A is a unital linear map ℓ: H → A ⊗ A, colinear on both sides, with (m ⊗ id)(id ⊗ δ)ℓ(h) = 1 ⊗ h.

*True by definition. Confidence: medium.* MSC 58B32 (Geometry of quantum groups), 16T05, 16D40. arXiv math.QA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let A be a right H-comodule algebra with coaction δ and coinvariants B, where the Hopf algebra H has bijective antipode. A strong connection is a unital linear map ℓ: H → A ⊗ A that is colinear on both sides. It must satisfy (m ⊗ id)(id ⊗ δ)ℓ(h) = 1 ⊗ h for every h, where m is multiplication.

**Problem.** Let A be a principal right H-comodule algebra over B, that is, one that admits a strong connection, where H has bijective antipode. For each finite-dimensional left H-comodule V, the associated left B-module A □ V, the cotensor product, is finitely generated projective.

**How the definition helps.** For a finite-dimensional comodule V, the strong connection gives an idempotent matrix over B whose image is A □ V (our own explanation). An idempotent image is a direct summand of a finite free module, so A □ V is finitely generated projective. Principality guarantees that a strong connection exists.

**Paper or page:** [Some interactions between Hopf Galois extensions and noncommutative rings](https://arxiv.org/abs/2103.12860). It says: “A is a principal H-comodule algebra if and only if it admits a strong connection form, that is, if there exists a map ω: H → A⊗A such that ω(1)=1⊗1,”

**Sources:**

- [P. M. Hajac, Strong connections on quantum principal bundles, Communications in Mathematical Physics 182 (1996) 579–617](https://doi.org/10.1007/BF02506418)

### The Ellwood density condition is exactly freeness for commutative algebras

**Remember:** A coaction δ: A → A ⊗ C(G) satisfies the Ellwood condition when the products (a ⊗ 1)δ(b) span a dense subspace of A ⊗ C(G).

*Makes the theorem clean to state or prove.* MSC 58B32 (Geometry of quantum groups), 46L55, 46L85. arXiv math.OA, math.QA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let δ: A → A ⊗ C(G) be a coaction of a compact quantum group on a unital C\*-algebra A. It satisfies the Ellwood condition when the products (a ⊗ 1)δ(b) span a dense subspace of A ⊗ C(G). For a group G acting on a space X, these products are the functions (x,g) ↦ f(x)h(xg) on X × G.

**Problem.** Let a compact group G act continuously on a compact Hausdorff space X. The action is free exactly when the induced coaction on C(X) satisfies the Ellwood condition.

**How the definition helps.** The functions f(x)h(xg) span a unital self-adjoint subalgebra of C(X × G). It separates points exactly when (x,g) ↦ (x,xg) is injective, that is, when the action is free (our own argument). The Stone–Weierstrass theorem then turns point separation into density.

**Paper or page:** [Noncommutative numerable principal bundles from group actions on C\*-algebras](https://arxiv.org/abs/2203.14677). It says: “The G-action on X is free if and only if span{ f₁α₍·₎(f₂) : f₁,f₂∈C<sub>c</sub>(X) } is κ-dense in C(G,C(X)),”

**Sources:**

- [D. A. Ellwood, A new characterisation of principal actions, Journal of Functional Analysis 173 (2000) 49–60](https://doi.org/10.1006/jfan.2000.3561)

### A heat-trace condition removes the Fubini counterexample for Dixmier traces

**Remember:** A (p,∞)-summable spectral triple (A,H,D) has a clean heat-trace expansion if tᵖ Tr(T exp(−t²D²)) = c(T) + O(tᵋ) as t → 0⁺ for all T ∈ A and some ε &gt; 0.

*Rules out counterexamples. Confidence: medium.* MSC 58B34 (Noncommutative geometry (à la Connes)), 46L51. arXiv math.OA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let (A,H,D) be a (p,∞)-summable spectral triple, with algebra A and Dirac operator D. It has a clean heat-trace expansion if, for every T in A, tᵖ Tr(T exp(−t²D²)) = c(T) + O(tᵋ) as t decreases to zero. Here c(T) is a constant and ε &gt; 0.

**Problem.** If two spectral triples have clean heat-trace expansions, the noncommutative integral of T₁ ⊗ T₂ on the product triple is the product of the two integrals. This holds, with fixed Gamma-function constants, for every normalised trace on L¹'∞.

**How the definition helps.** On the product triple the heat traces multiply, so the leading coefficients c multiply (our own explanation). The heat-trace Fubini theorem turns each coefficient into the noncommutative integral times a fixed gamma-function factor, for every normalised trace. The cited unitary example breaks multiplicativity, so its factors cannot both have clean heat-trace expansions.

**Paper or page:** [Fubini theorem in noncommutative geometry](https://arxiv.org/abs/1612.04012), [Fubini theorem in noncommutative geometry](https://arxiv.org/abs/1612.04012). It says: “There exists a (1,∞)−summable spectral triple (𝒜,H,D) such that D has simple spectrum ℤ₊. 𝒜 is generated by a unitary operator U and is finite dimensional.”

**Sources:**

- [F. Sukochev and D. Zanin, Fubini theorem in noncommutative geometry, Journal of Functional Analysis 272 (2017)](https://doi.org/10.1016/j.jfa.2016.10.016)

### A trace valued in bounded sequences modulo null sequences removes the limit

**Remember:** For T ∈ ℒ₁,∞ with nth singular value O(1/n), τ(T) ∈ ℓ∞/ℓ₀ is the sequence of sums of its first N decreasing-modulus eigenvalues divided by log N, modulo null sequences.

*True by definition. Confidence: medium.* MSC 58B34 (Noncommutative geometry (à la Connes)), 46L51, 47B10. arXiv math.OA, math.FA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let T be in the weak trace class ℒ₁,∞, the compact operators with nth singular value O(1/n). List the eigenvalues of T by decreasing modulus with multiplicity, padding with zeros, and divide the sum of the first N by log N. The trace τ(T) is this sequence in N ≥ 2 modulo sequences tending to zero, so it lies in ℓ∞/ℓ₀.

**Problem.** The map τ is a positive continuous linear trace on ℒ₁,∞ that vanishes on the operators whose singular values are o(1/n). Every Dixmier trace is a generalised limit applied to τ, so every Dixmier trace has the same properties.

**How the definition helps.** The main step is that eigenvalue sums are additive up to a bounded error, which division by log N removes (our own). So τ is linear, positive and a trace before any limit is chosen. A generalised limit vanishes on null sequences, so it is well defined on the class τ(T) (our own). Hence every Dixmier trace inherits these properties.

**Paper or page:** [Connes' integration and Weyl's laws](https://arxiv.org/abs/2107.01242). It says: “The map τ : ℒ₁,∞ → ℓ∞/ℓ₀ is a positive continuous linear trace. It is annihilated by operators in (ℒ₁,∞)₀, including infinitesimal operators of order &gt;1.”

**Sources:**

- [Raphaël Ponge, Connes' integration and Weyl's laws, Journal of Noncommutative Geometry (2023)](https://doi.org/10.4171/jncg/509)

### Connes' 2-cocycle gives integer Chern numbers on the noncommutative torus

**Remember:** On the noncommutative torus A(θ) with VU = exp(2πiθ)UV, the Chern cocycle is φ(a,b,c) = τ(a(δ₁b δ₂c − δ₂b δ₁c))/(2πi) for constant-term τ and Fourier derivations δ₁, δ₂.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58B34 (Noncommutative geometry (à la Connes)), 46L87, 19D55. arXiv math.OA, math.KT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The smooth noncommutative torus A(θ) consists of the rapidly decaying series in unitaries U and V with VU = exp(2πiθ)UV. Let τ take the constant Fourier coefficient, and let δ₁ and δ₂ multiply UᵐVⁿ by 2πim and 2πin. The Chern cocycle is φ(a,b,c) = τ(a(δ₁b δ₂c − δ₂b δ₁c))/(2πi), applied to matrices entrywise with the matrix trace.

**Problem.** For every projection e in matrices over A(θ), the Chern number φ(e, e, e) is an integer. By contrast, the trace τ(e) can be irrational, since τ takes the values ℤ + θℤ on K₀.

**How the definition helps.** Connes' index theorem identifies φ(e,e,e) with the Fredholm index of an operator twisted by e, so it is an integer (our own explanation). The trace τ has no such index form: it takes the values ℤ + θℤ on K₀, so τ(e) can be irrational for irrational θ.

**Wikipedia:** [Noncommutative torus](https://en.wikipedia.org/wiki/Noncommutative_torus). It says: “But as an ordered group, K₀ ≃ Z + θZ.”

**Paper or page:** [A combinatorial integration on the Cantor dust](https://arxiv.org/abs/2209.03537). It says: “the Connes’ pairing of the cyclic 2-cocycle \[φ\] with \[p\] is expressed as follows”

**Sources:** none listed.

### Connes' trace theorem turns the Dixmier trace into a local integral

**Remember:** The residue of a scalar classical pseudodifferential operator of order −n on a closed n-manifold integrates its degree −n symbol over the unit cosphere bundle with no (2π)⁻ⁿ factor.

*Makes the theorem clean to state or prove.* MSC 58B34 (Noncommutative geometry (à la Connes)), 58J42, 46L51. arXiv math.OA, math.DG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Take a scalar classical pseudodifferential operator of order −n on a closed n-manifold. Its residue is the integral of its symbol term of homogeneous degree −n over the unit cosphere bundle. The integral uses the canonical density and no factor (2π)⁻ⁿ, and it sees only that one symbol term.

**Problem.** On a closed n-manifold with n &gt; 0, every Dixmier trace of a scalar classical operator of order −n equals its residue divided by n(2π)ⁿ. Thus the Dixmier trace of f(1 + Δ)⁻ⁿᐟ² is a constant times the integral of smooth f against Riemannian volume.

**How the definition helps.** Connes' trace theorem does the real work: it equates every Dixmier trace with the residue divided by n(2π)ⁿ. The residue reads one symbol term, so the Dixmier trace becomes a local integral (our own explanation). For f(1 + Δ)⁻ⁿᐟ² the degree −n symbol on the unit cosphere is f. Integrating over each cosphere fiber gives a constant times the integral of f against Riemannian volume.

**Wikipedia:** [Singular trace](https://en.wikipedia.org/wiki/Singular_trace). It says: “Connes (1988) showed that Wodzicki's noncommutative residue (Wodzicki 1984) of a pseudodifferential operator on a manifold M of order -dim(M) is equal to its Dixmier trace.”

**Sources:**

- [Alain Connes, The action functional in noncommutative geometry, Communications in Mathematical Physics 117 (1988)](https://doi.org/10.1007/BF01218391)
- [Mariusz Wodzicki, Local invariants of spectral asymmetry, Inventiones Mathematicae 75 (1984)](https://doi.org/10.1007/BF01403095)

### Dimension spectrum makes the Connes–Moscovici index formula local

**Remember:** The dimension spectrum of (A,H,D) is the poles of z ↦ Tr(b\|D\|⁻ᶻ) off ker D as b ranges over the algebra generated by A, \[D,A\], and their iterated commutators with \|D\|.

*Makes the theorem clean to state or prove.* MSC 58B34 (Noncommutative geometry (à la Connes)), 19K56, 58J20. arXiv math.OA, math.KT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The dimension spectrum of a spectral triple (A,H,D) is the set of poles of the zeta functions z ↦ Tr(b\|D\|⁻ᶻ). Here b runs over the algebra generated by A, \[D,A\] and their iterated commutators with \|D\|, and \|D\|⁻ᶻ is taken off the kernel of D. The dimension spectrum is simple and discrete if these poles are simple and form a discrete set.

**Problem.** For a regular finitely summable spectral triple with simple discrete dimension spectrum, the Connes–Moscovici local cocycle represents the periodic Chern character. Its components are residues of products of algebra elements, iterated commutators and powers of \|D\|, plus a finite-part term in degree zero.

**How the definition helps.** The Connes–Moscovici cocycle is built from residues of these zeta functions, and the dimension spectrum says where they can have poles (our own explanation). A residue ignores trace-class errors, so it is local (our own). The Connes–Moscovici local index theorem proves that this residue cocycle represents the Chern character.

**Wikipedia:** [Spectral triple](https://en.wikipedia.org/wiki/Spectral_triple), [Noncommutative geometry](https://en.wikipedia.org/wiki/Noncommutative_geometry). It says: “The local index formula of Connes and Moscovici gives a way to compute index pairings for suitable spectral triples using local expressions in cyclic cohomology.”

**Sources:**

- [A. Connes, H. Moscovici, The local index formula in noncommutative geometry, Geom. Funct. Anal. 5 (1995) 174–243](https://doi.org/10.1007/BF01895667)

### Dirac operators on matrix algebras make them converge to coadjoint orbits

**Remember:** The Dirac Lip-norm of a is Lᴰ(a) = ‖\[D,a\]‖, a Lipschitz-like seminorm making an algebra into a compact quantum metric space.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58B34 (Noncommutative geometry (à la Connes)), 46L89, 81R60. arXiv math.OA, math.MP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Dirac Lip-norm of an element a of an algebra with a Dirac operator D is Lᴰ(a) = ‖\[D,a\]‖, the norm of its commutator. It measures how much a varies, as a Lipschitz constant does for a function. An algebra with such a seminorm is a compact quantum metric space, under conditions that we omit.

**Problem.** Let λ be an integral dominant weight of a compact connected semisimple Lie group, and use Rieffel's Dirac Lip-norms. As m grows, the matrix algebras of highest weight mλ converge in Latrémolière's propinquity to the continuous functions on the coadjoint orbit of λ.

**How the definition helps.** The Dirac Lip-norms make the matrix algebras and the orbit algebra compact quantum metric spaces, so the propinquity, a distance between such spaces, is defined (our own explanation). Rieffel proves convergence by building bridges between them whose lengths tend to zero.

**Paper or page:** [Dirac operators for matrix algebras converging to coadjoint orbits](https://arxiv.org/abs/2108.01136). It says: “Thus the sequence {(ℬᵐ, Lᴰᵐ)} of compact C\*-metric spaces converges to the compact C\*-metric space {(𝒜, Lᴰᴬ)} for Latrémolière's propinquity.”

**Sources:**

- [Marc A. Rieffel, Dirac operators for matrix algebras converging to coadjoint orbits, Communications in Mathematical Physics 401 (2023)](https://doi.org/10.1007/s00220-023-04682-0)
- [Marc A. Rieffel, Gromov–Hausdorff distance for quantum metric spaces; Matrix algebras converge to the sphere for quantum Gromov–Hausdorff distance, Memoirs of the AMS 168, no. 796 (2004)](https://doi.org/10.1090/memo/0796)

### Dirac weights detect polynomial growth

**Remember:** For a weight ℓ on G with finite {\|ℓ\| ≤ R} and bounded left shifts, D multiplies ℓ²(G) by ℓ and is finitely summable when Σ<sub>g</sub> (1 + ℓ(g)²)⁻ˢ &lt; ∞ for some s &gt; 0.

*True by definition.* MSC 58B34 (Noncommutative geometry (à la Connes)), 46L87. arXiv math.OA, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** On a discrete group G, let ℓ be a real weight with finite sets {\|ℓ\| ≤ R} and bounded change under each fixed left translation. The Dirac operator D multiplies square-summable functions on G by ℓ, so its eigenvalues are the values ℓ(g). It is finitely summable if the sum of (1 + ℓ(g)²)⁻ˢ over all g converges for some s &gt; 0.

**Problem.** The operator D is finitely summable exactly when the number of group elements with \|ℓ(g)\| ≤ R grows at most polynomially in R.

**How the definition helps.** The sum counts group elements by weight, so it converges exactly when the number N(R) of elements with \|ℓ(g)\| ≤ R grows polynomially (our own explanation). If the sum converges, it bounds N(R)(1 + R²)⁻ˢ. Conversely, group the weights between consecutive powers of two; when 2s exceeds the growth exponent, a geometric series dominates the sum.

**Paper or page:** [A Note on Twisted Crossed Products and Spectral Triples](https://arxiv.org/abs/2110.05345). It says: “is finitely summable iff G has polynomial growth w.r.t. the proper translation bounded function ℓ.”

**Sources:**

- [A Note on Twisted Crossed Products and Spectral Triples](https://arxiv.org/abs/2110.05345)

### Entire cyclic cohomology gives theta-summable spectral triples a Chern character

**Remember:** An even spectral triple is θ-summable if Tr(exp(−tD²)) &lt; ∞ for every t &gt; 0; an entire cyclic cocycle is a sequence of even-degree cochains obeying a norm growth bound.

*Makes the theorem clean to state or prove.* MSC 58B34 (Noncommutative geometry (à la Connes)), 19D55, 46L87. arXiv math.OA, math.KT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An even spectral triple is θ-summable if its heat trace Tr(exp(−tD²)) is finite for every t &gt; 0. An entire cyclic cocycle is an infinite sequence of cochains, one in each even degree, whose norms obey a growth bound.

**Problem.** For a θ-summable even spectral triple, the JLO cocycle Φₜ, built from heat operators exp(−stD²) and commutators \[D, a\], is an entire cyclic cocycle. Its class does not depend on t, and its pairing with an idempotent e is the index of D twisted by e.

**How the definition helps.** Finite heat traces make each simplex integral in the JLO cochain converge, and the JLO estimates give the entire growth bound and the cocycle identity (our own explanation). The heat operators do not stop the cochain at a finite degree, so it lives in entire cyclic cohomology (our own). Homotopy invariance gives independence of t &gt; 0, and the JLO index pairing gives the twisted index.

**Wikipedia:** [JLO cocycle](https://en.wikipedia.org/wiki/JLO_cocycle), [Spectral triple](https://en.wikipedia.org/wiki/Spectral_triple). It says: “The cohomology class defined by Φt(D) is independent of the value of t”

**Sources:**

- [A. Jaffe, A. Lesniewski, K. Osterwalder, Quantum K-theory I. The Chern character, Comm. Math. Phys. 118 (1988) 1–14](https://doi.org/10.1007/BF01218474)
- [A. Connes, Entire cyclic cohomology of Banach algebras and characters of θ-summable Fredholm modules, K-Theory 1 (1988) 519–548](https://doi.org/10.1007/bf00533785)

### Finite summability lets a trace formula compute the index pairing

**Remember:** A normalized even Fredholm module over A is a graded Hilbert space representation with an odd self-adjoint involution F, p-summable when every \[F,a\] has p-summable singular values.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58B34 (Noncommutative geometry (à la Connes)), 19K56, 19D55. arXiv math.OA, math.KT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A normalized even Fredholm module over an algebra A is a representation of A on a graded Hilbert space with an odd self-adjoint involution F. It is p-summable if each commutator \[F,a\] lies in the Schatten class Lᵖ. That class holds the operators whose singular values have finite p-th power sum.

**Problem.** For even n ≥ p − 1, put τₙ(a₀,…,aₙ) = cₙ Tr(γF\[F,a₀\]⋯\[F,aₙ\]), using the grading γ and Connes’ normalization cₙ. Then τₙ is a cyclic cocycle whose pairing with an idempotent e equals the index of eFe from eH₊ to eH₋.

**How the definition helps.** By Hölder's inequality, summability makes the product of n + 1 commutators trace class, so τₙ is a finite trace (our own). The index of eFe equals a trace of a power of its defect, and that trace is ⟨τₙ, e⟩ (our own summary of Connes). Without summability, F still gives a K-homology class but no such trace formula.

**nLab:** [Fredholm module](https://ncatlab.org/nlab/show/Fredholm+module). It says: “an odd Fredholm module over A is a representation π : A → B(H) of A on a Hilbert space H together with a Fredholm operator F on H such that \[F,π(a)\] ∈ K(H) for all a ∈ A.”

**Paper or page:** [Finitely Summable K-homology, the Index Pairing, and Cantor Minimal Systems](https://arxiv.org/abs/2505.24135). It says: “then any index pairing between a class in K⁰(A) and one in K₀(A) can be computed using Connes’ trace formulas for p-summable cycles.”

**Sources:**

- [A. Connes, Non-commutative differential geometry, Publ. Math. IHÉS 62 (1985) 41–144](https://doi.org/10.1007/BF02698807)

### First order forces additive weights

**Remember:** For D multiplying by a weight ℓ on a discrete group, the first-order condition means each commutator of D with a left translation commutes with every right translation.

*Rules out counterexamples.* MSC 58B34 (Noncommutative geometry (à la Connes)), 46L87. arXiv math.OA, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** On a discrete group, let ℓ be a real weight with finite sets {\|ℓ\| ≤ R} and bounded change under each fixed left translation. The Dirac operator D multiplies square-summable functions on the group by ℓ. It meets the first-order condition when each commutator of D with a left translation commutes with every right translation.

**Problem.** Assume complex conjugation followed by group inversion gives a real structure, so ℓ under inversion equals either ℓ everywhere or −ℓ everywhere. The first-order condition holds exactly when ℓ is constant or an additive homomorphism.

**How the definition helps.** The commutator of D with translation by g is that translation followed by multiplication by ℓ(x) − ℓ(g⁻¹x). A multiplication operator commutes with all right translations only if its function is constant, so each difference is constant in x (our own calculation). Putting x = e shows that ℓ − ℓ(e) is additive, so evenness or oddness leaves only a constant or a homomorphism, and both pass. The even weight ℓ(n) = \|n\| on ℤ fails, since \|n\| − \|n − 1\| is not constant.

**Paper or page:** [Real Spectral Triples on Crossed Products](https://arxiv.org/abs/2012.15698). It says: “satisfies the first order condition if and only if ℓ is either a constant or a homomorphism.”

**Sources:**

- [Real Spectral Triples on Crossed Products](https://arxiv.org/abs/2012.15698)

### KO-dimension defines dimension mod 8 from three signs

**Remember:** The KO-dimension n mod 8 of a real spectral triple is selected by the signs (ε, ε′, ε″) in J² = ε, JD = ε′DJ, and in even degree Jγ = ε″γJ.

*Makes the theorem clean to state or prove.* MSC 58B34 (Noncommutative geometry (à la Connes)), 19K33, 46L87. arXiv math.OA, math.KT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A real spectral triple has an antiunitary real structure J with J² = ε, JD = ε′DJ and, in even degree, Jγ = ε″γJ. Its KO-dimension is the number n mod 8 that the signs ε, ε′, ε″ select, in Connes' Euclidean convention. The sign rows for n = 0 to 7 are (+++), (+−), (−+−), (−+), (−++), (−−), (++−), (++).

**Problem.** For a closed spin manifold of dimension n with its charge conjugation J, the KO-dimension is n mod 8. The definition also applies where classical dimension fails: the finite space of the Standard Model has KO-dimension 6 but classical dimension 0.

**How the definition helps.** The three signs exist for every real spectral triple, even one with no points, so the dimension is always defined. On a spin manifold the signs come from the real Clifford algebras, which repeat with period 8, and they match the row for n mod 8 (our own).

**nLab:** [KO-dimension](https://ncatlab.org/nlab/show/KO-dimension). It says: “For classical Riemannian manifolds KO-dimension coincides with the traditional concept of dimension of manifolds, modulo 8.”

**Sources:**

- [Alain Connes, Noncommutative geometry and reality, Journal of Mathematical Physics 36 (1995)](https://doi.org/10.1063/1.531241)

### Operator systems let Peter–Weyl truncations converge to compact quantum groups

**Remember:** An operator system is a unital self-adjoint operator space, and the Peter–Weyl truncation {PaP : a ∈ C(𝔾)} compresses C(𝔾) by a projection P onto finitely many irreducibles.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58B34 (Noncommutative geometry (à la Connes)), 46L89, 46L67. arXiv math.OA, math.QA. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** An operator system is a self-adjoint space of operators that contains 1 but need not be closed under products. For a compact quantum group 𝔾, let P be the projection onto a finite set Λ of irreducible representations. The Peter–Weyl truncation is the operator system {PaP : a ∈ C(𝔾)}, which keeps adjoints and the unit but not products.

**Problem.** Take a coamenable compact quantum group with a bi-invariant regular Lip-norm. Its Peter–Weyl truncations converge to it in Kerr's complete Gromov–Hausdorff distance as Λ grows to include every representation.

**How the definition helps.** Truncations are operator systems, not algebras, so the theorem needs a distance between operator systems, and Kerr's complete Gromov–Hausdorff distance is one. The proof builds a state whose slice map nearly inverts compression in Lip-norm, using coamenability (our own explanation).

**Paper or page:** [Convergence of Peter--Weyl Truncations of Compact Quantum Groups](https://arxiv.org/abs/2409.16698). It says: “We prove convergence of such nets in terms of Kerr's complete Gromov–Hausdorff distance. An important tool is the choice of an appropriate state whose induced slice map gives an approximate inverse of the compression map C(𝔾) ∋ a ↦ PaP in Lip-norm.”

**Sources:**

- [Malte Leimbach, Convergence of Peter–Weyl truncations of compact quantum groups, Journal of Noncommutative Geometry (2025)](https://doi.org/10.4171/jncg/634)

### Product Dirac operators add summability exponents

**Remember:** For self-adjoint D, E with compact resolvent and self-adjoint 2 × 2 matrices σ² = τ² = 1, στ = −τσ, the product operator is the closure of D ⊗ 1 ⊗ σ + 1 ⊗ E ⊗ τ.

*True by definition.* MSC 58B34 (Noncommutative geometry (à la Connes)), 46L87. arXiv math.OA, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let D and E be self-adjoint operators with compact resolvent. Let σ and τ be self-adjoint 2 × 2 matrices that square to 1 and anticommute. The product operator of D and E is the closure of D ⊗ 1 ⊗ σ + 1 ⊗ E ⊗ τ.

**Problem.** Call an operator p-summable when the eigenvalues of (1 + D²)⁻¹ raised to the power p/2 have finite sum. If D is p-summable and E is q-summable for positive p and q, their product operator is (p + q)-summable.

**How the definition helps.** Anticommutation of σ and τ cancels the mixed terms, so the square of the product operator is D² ⊗ 1 + 1 ⊗ E², tensored with the identity matrix. So the product operator has eigenvalues ±√(x² + y²) for eigenvalues x of D and y of E (our own explanation). Since 1 + x² + y² is at least 1 + x² and at least 1 + y², its −(p+q)/2 power is at most (1 + x²)⁻ᵖᐟ²(1 + y²)⁻ᑫᐟ². So the double sum is at most twice the product of the two finite sums.

**Paper or page:** [Real Spectral Triples on Crossed Products](https://arxiv.org/abs/2012.15698). It says: “is (p+q)-summable.”

**Sources:**

- [Real Spectral Triples on Crossed Products](https://arxiv.org/abs/2012.15698)

### Propinquity zero gives an isomorphism, unlike Rieffel's distance

**Remember:** Latrémolière's C-strongly Leibniz propinquity measures distance between Lip-normed C\*-algebras by tunnels surjecting onto both with quotient Lip-norms obeying C-Leibniz rules.

*Rules out counterexamples. Confidence: medium.* MSC 58B34 (Noncommutative geometry (à la Connes)), 46L89. arXiv math.OA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A quantum metric space is a C\*-algebra with a Lip-norm, a seminorm that acts as a Lipschitz constant. A tunnel from A to B is a third such space with surjective \*-homomorphisms onto A and B that make their Lip-norms quotient seminorms. Latrémolière's C-strongly Leibniz propinquity measures the distance between A and B by tunnels whose Lip-norms obey Leibniz product rules with constant C.

**Problem.** For each C ≥ 1, the C-strongly Leibniz propinquity is a metric on C-strongly Leibniz compact quantum metric spaces, up to full quantum isometry. So distance zero gives a \*-isomorphism that preserves the Lip-norms.

**How the definition helps.** Because tunnels use \*-homomorphisms, the full quantum isometry theorem recovers a multiplicative isomorphism at distance zero (our own explanation). Rieffel's order-unit distance sees only the ordered self-adjoint part with its seminorm, which is the same for an algebra and its opposite. So Phillips' algebra, which is not \*-isomorphic to its opposite, has Rieffel distance zero from it.

**Paper or page:** [The strongly Leibniz property and the Gromov--Hausdorff propinquity](https://arxiv.org/abs/2301.05692). It says: “For all C ≥ 1, the C-strongly Leibniz propinquity Λ\*SLC is a metric on 𝒮ℒC.”

**Sources:**

- [Konrad Aguilar, Stephan Ramon Garcia, Elena Kim and Frédéric Latrémolière, The strongly Leibniz property and the Gromov–Hausdorff propinquity, Journal of Mathematical Analysis and Applications 529 (2024)](https://doi.org/10.1016/j.jmaa.2023.127572)
- [Frédéric Latrémolière, The quantum Gromov–Hausdorff propinquity, Transactions of the AMS 368 (2016)](https://doi.org/10.1090/tran/6334)
- [N. Christopher Phillips, A simple separable C\*-algebra not isomorphic to its opposite algebra, Proceedings of the AMS 132 (2004)](https://doi.org/10.1090/s0002-9939-04-07330-7)

### Spectral action on a product space gives gravity plus Standard Model

**Remember:** In an almost commutative geometry—a spin manifold times a finite spectral triple—the fluctuated spectral action is Tr f((D + A + JAJ⁻¹)/Λ) for self-adjoint A = Σ a\[D,b\].

*Makes the theorem clean to state or prove.* MSC 58B34 (Noncommutative geometry (à la Connes)), 81T13, 81R60. arXiv math.MP, math.OA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An almost commutative geometry is a spin manifold times a finite spectral triple, a matrix algebra with a matrix Dirac operator. Its one-forms are the finite sums A of terms a\[D,b\], with a and b in the algebra and D the Dirac operator. The fluctuated spectral action is Tr f((D + A + JAJ⁻¹)/Λ), for a self-adjoint one-form A, charge conjugation J, Λ &gt; 0 and an even Schwartz function f.

**Problem.** Take a closed Riemannian spin four-manifold times the Standard Model finite triple, with algebra ℂ ⊕ ℍ ⊕ M₃(ℂ), and f with nonzero relevant moments. As Λ grows, the fluctuated spectral action expands into the Einstein–Hilbert action, a cosmological term and the bosonic Standard Model Lagrangian with the Higgs potential.

**How the definition helps.** The one-form A carries the gauge and Higgs fields, so these fields are parts of the fluctuated Dirac operator. The one gravity functional Tr f(D/Λ) therefore already contains their actions. The heat-kernel expansion of the trace extracts the terms, and the choice of the finite space fixes the particle content (our own).

**Wikipedia:** [Noncommutative standard model](https://en.wikipedia.org/wiki/Noncommutative_standard_model). It says: “The full Lagrangian (in Euclidean signature) of the Standard Model minimally coupled to gravity is obtained as pure gravity over that product space.”

**Sources:**

- [Ali H. Chamseddine and Alain Connes, The spectral action principle, Communications in Mathematical Physics 186 (1997)](https://doi.org/10.1007/s002200050126)

### Summability shows the free group C\*-algebra has no nontrivial projections

**Remember:** A Fredholm module represents an algebra with self-adjoint F, F² = 1, and compact \[F,a\]; it is 1-summable if each \[F,a\] is trace class, as for the Cayley tree of Fₙ.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58B34 (Noncommutative geometry (à la Connes)), 46L80, 22D25. arXiv math.OA, math.KT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Fredholm module over an algebra is a Hilbert space representation with a self-adjoint operator F, F² = 1, whose commutators \[F,a\] are compact. It is 1-summable if every commutator \[F,a\] is trace class. The tree Fredholm module of a free group Fₙ comes from its Cayley tree, and its commutators have finite rank on the group algebra ℂFₙ.

**Problem.** The reduced group C\*-algebra C\*ᵣ(Fₙ) of a free group has no projections other than 0 and 1 (Pimsner–Voiculescu). This holds because its canonical trace τ takes only integer values on K₀, the group of classes of matrix projections.

**How the definition helps.** 1-summability turns the index pairing of a projection e with the Fredholm module into a trace formula (our own summary of Connes). For the tree module this trace is τ(e), so τ(e) is a Fredholm index and an integer (our own summary of Connes). This passes from ℂFₙ to C\*ᵣ(Fₙ) through a smooth subalgebra with the same K-theory (our own). A projection has 0 ≤ τ(e) ≤ 1 and τ is faithful, so e = 0 or e = 1.

**Wikipedia:** [Kaplansky's conjectures](https://en.wikipedia.org/wiki/Kaplansky%27s_conjectures). It says: “The idempotent conjecture has a generalisation, the Kadison idempotent conjecture, also known as the Kadison–Kaplansky conjecture, for elements in the reduced group C\*-algebra.”

**Sources:** none listed.

### The entropy of a free fermion state is a spectral action

**Remember:** A spectral action of a self-adjoint operator D is Tr h(D), summing a real function h over the eigenvalues of D with multiplicity.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58B34 (Noncommutative geometry (à la Connes)), 81T75, 82B10. arXiv math.MP, math.OA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A spectral action of a self-adjoint operator D is Tr h(D) for a real function h. It is the sum of h over the eigenvalues of D, counted with multiplicity, whenever the sum converges.

**Problem.** Let free fermions have one-particle energy operator D, inverse temperature β &gt; 0 and zero chemical potential. If their Gibbs state has finite entropy, this entropy is the spectral action Tr h(βD), with h(x) = log(1 + e⁻ˣ) + x/(1 + eˣ).

**How the definition helps.** Free fermion modes, one for each eigenvalue λ of D, are independent, and the mode at λ is occupied with probability p(λ) = 1/(1 + exp(βλ)). Entropy adds over independent modes, so it is a sum of binary entropies, one per eigenvalue (our own zero-chemical-potential calculation). Substituting p(λ) into −p log p − (1−p) log(1−p) gives h(βλ). Writing h through the heat kernel carries a heat-trace expansion over to the entropy as β decreases to zero, when remainder bounds allow termwise integration.

**Paper or page:** [Second Quantization and the Spectral Action](https://arxiv.org/abs/1903.09624). It says: “For μ&lt;0 we then have the following expansion for the entropy: 𝒮(ρf) = Tr(hβμ(βD))”

**Sources:**

- [Ali H. Chamseddine, Alain Connes and Walter D. van Suijlekom, Entropy and the spectral action, Communications in Mathematical Physics 373 (2019)](https://doi.org/10.1007/s00220-019-03297-8)
- [Rui Dong, Masoud Khalkhali and Walter D. van Suijlekom, Second quantization and the spectral action, Journal of Geometry and Physics 167 (2021)](https://doi.org/10.1016/j.geomphys.2021.104285)

### The spectral action reduces to the Einstein–Hilbert action on manifolds

**Remember:** The spectral action of a Dirac operator D is Tr f(D/Λ) for a positive even Schwartz function f and scale Λ &gt; 0, smoothly counting eigenvalues up to Λ.

*Makes the theorem clean to state or prove.* MSC 58B34 (Noncommutative geometry (à la Connes)), 58J35, 81T75. arXiv math.MP, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The spectral action of a Dirac operator D is Tr f(D/Λ), for a positive even Schwartz function f and an energy scale Λ &gt; 0. It counts the eigenvalues of D up to about Λ with smooth weights, so it depends only on the spectrum.

**Problem.** For the Dirac operator of a closed spin 4-manifold, Tr f(D/Λ) has an expansion as Λ → ∞. Up to constants that depend on f, its Λ⁴ term is the volume and its Λ² term is the integral of the scalar curvature.

**How the definition helps.** Since f is even, Tr f(D/Λ) is a function of D², and its large-Λ expansion comes from the heat-kernel coefficients of D² (our own). The first coefficient gives the volume, and the Lichnerowicz formula D² = ∇\*∇ + R/4 puts the scalar curvature R into the second (our own).

**nLab:** [spectral action](https://ncatlab.org/nlab/show/spectral+action). It says: “And indeed, on spectral triples corresponding to ordinary Riemannian geometry the spectral action reduces to the Einstein-Hilbert action plus a series of integrals over higher curvature invariants.”

**Sources:**

- [Ali H. Chamseddine and Alain Connes, The spectral action principle, Communications in Mathematical Physics 186 (1997)](https://doi.org/10.1007/s002200050126)

### Tame estimates permit local inversion

**Remember:** A map P on smooth periodic functions is tame if locally ‖P(f)‖ₙ ≤ Cₙ(1 + ‖f‖ₙ₊ᵣ) for fixed r and all large n, and smooth tame if all its derivatives obey such bounds.

*Makes the theorem clean to state or prove.* MSC 58C15 (Implicit function theorems; global Newton methods on manifolds), 58B10. arXiv math.FA, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** On smooth periodic functions, let ‖f‖ₙ be the largest absolute value of f and its first n derivatives. A map P is tame if it loses at most a fixed number r of derivatives: locally ‖P(f)‖ₙ ≤ Cₙ(1 + ‖f‖ₙ₊ᵣ) for all large n. A smooth tame map has such bounds for itself and all its derivatives.

**Problem.** A smooth tame map between open sets of smooth periodic functions has smooth tame local inverses if its derivatives have smoothly tame inverses. This condition concerns the map sending a base function and a right-hand side to the solution of the linearized equation.

**How the definition helps.** Smooth tameness turns the loss of derivatives into a fixed shift r in the estimates (our own explanation). Hamilton's Nash–Moser inverse function theorem uses smoothing operators to make up this fixed loss at each Newton step, and gives the local inverse.

**Wikipedia:** [Nash–Moser theorem](https://en.wikipedia.org/wiki/Nash%E2%80%93Moser_theorem). It says: “Then P is locally invertible, and each local inverse P⁻¹ is a smooth tame map.”

**Sources:**

- [Richard S. Hamilton, The Inverse Function Theorem of Nash and Moser (1982)](https://www.ams.org/bull/1982-07-01/S0273-0979-1982-15004-2)

### Diffeomorphisms integrate time-dependent fields

**Remember:** A Lie group is regular when every smooth Lie algebra curve X(t) integrates to a group curve g(t) from the identity with right-translated velocity X(t) and smooth g(1).

*Makes the theorem clean to state or prove.* MSC 58D05 (Groups of diffeomorphisms and homeomorphisms as manifolds). arXiv math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Lie group is regular if each smooth curve X(t) in its Lie algebra, the tangent space at the identity, integrates to a curve g(t). This means g(0) is the identity and the velocity of g at time t, right translated to the identity, is X(t). Also g(1) must depend smoothly on X.

**Problem.** The smooth diffeomorphism group of a closed finite-dimensional manifold M is regular.

**How the definition helps.** For the diffeomorphism group of M, X(t) is a time-dependent vector field and g(t) is its flow. An ordinary differential equation gives this flow one point at a time. Compactness of M makes the flow exist for all t in \[0,1\] (our own account). Smooth dependence of solutions on parameters gives smooth dependence of g(1) on X, which is the curve test for smoothness.

**Wikipedia:** [Convenient vector space](https://en.wikipedia.org/wiki/Convenient_vector_space). It says: “For each compact manifold M, the diffeomorphism group Diff(M) is a regular Lie group.”

**Sources:**

- [Andreas Kriegl and Peter W. Michor, The Convenient Setting of Global Analysis (1997)](https://www.mat.univie.ac.at/~michor/apbookh.pdf)

### Extra Sobolev derivatives permit smooth inversion

**Remember:** For s &gt; n/2 + 1, the Sobolev diffeomorphism group 𝒟ˢ on a closed n-manifold consists of diffeomorphisms and inverses with square-integrable weak derivatives through order s.

*Rules out counterexamples.* MSC 58D05 (Groups of diffeomorphisms and homeomorphisms as manifolds). arXiv math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** On a closed n-manifold, fix an integer s &gt; n/2 + 1. The Sobolev diffeomorphism group 𝒟ˢ consists of the diffeomorphisms that, with their inverses, have square-integrable weak derivatives through order s.

**Problem.** For each nonnegative integer k, the inversion map φ ↦ φ⁻¹ from 𝒟ˢ⁺ᵏ to 𝒟ˢ is k times continuously differentiable.

**How the definition helps.** Differentiating φ⁻¹ with respect to φ produces a factor D(φ⁻¹), so each derivative of inversion uses up one spatial derivative (our own). The k extra input derivatives therefore pay for k derivatives of inversion (our own). On the circle, rotating the output of φ translates the argument of φ⁻¹, and differentiating a translation in the order-s norm needs one more derivative. Sobolev estimates for composition prove the positive result.

**Paper or page:** [Two-Point Boundary Value Problems on Diffeomorphism Groups](https://arxiv.org/abs/2110.12278). It says: “𝒟ˢ⁺ᵏ(M) → 𝒟ˢ(M) ; ϕ ↦ ϕ⁻¹ is Cᵏ-smooth.”

**Sources:**

- [Two-Point Boundary Value Problems on Diffeomorphism Groups](https://arxiv.org/abs/2110.12278)

### Fixed volume gives a retract

**Remember:** The μ-preserving subgroup consists of the diffeomorphisms φ whose pullback φ\*μ equals the fixed positive volume form μ.

*Makes the theorem clean to state or prove.* MSC 58D05 (Groups of diffeomorphisms and homeomorphisms as manifolds). arXiv math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The μ-preserving subgroup, for a fixed positive volume form μ, consists of the diffeomorphisms φ whose pullback φ∗μ equals μ. For an orientation-preserving φ, the form φ∗μ is positive and has the same total volume as μ (our own).

**Problem.** On a closed connected oriented manifold, the orientation-preserving diffeomorphism group deforms continuously onto the μ-preserving subgroup while fixing that subgroup throughout.

**How the definition helps.** The positive forms of fixed total volume form a convex set, which contracts to μ along straight lines. Moser's construction picks, continuously in the form ν, a diffeomorphism ψ(ν) with ψ(ν)∗μ = ν and ψ(μ) the identity (our own proof). Write φ = (φ ∘ ψ⁻¹) ∘ ψ with ψ = ψ(φ∗μ), so that φ ∘ ψ⁻¹ preserves μ. Moving the form φ∗μ to μ along the line deforms ψ to the identity while the first factor stays fixed.

**nLab:** [volume preserving diffeomorphism](https://ncatlab.org/nlab/show/volume+preserving+diffeomorphism). It says: “This inclusion is a weak homotopy equivalence, in fact a deformation retract.”

**Sources:**

- [Jürgen Moser, On the Volume Elements on a Manifold (1965)](https://doi.org/10.1090/S0002-9947-1965-0182927-5)

### Invariant charts model bundle automorphisms

**Remember:** A principal bundle automorphism is a total-space diffeomorphism Φ that commutes with the structure group action, Φ(pg) = Φ(p)g.

*Makes the theorem clean to state or prove.* MSC 58D05 (Groups of diffeomorphisms and homeomorphisms as manifolds). arXiv math.DG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A principal bundle automorphism is a diffeomorphism Φ of the total space that commutes with the action of the structure group G. That is, Φ(pg) = Φ(p)g for all points p and all g in G.

**Problem.** For a compact structure group and closed base, bundle automorphisms form a closed smooth subgroup of all diffeomorphisms of the total space. Its tangent vectors at the identity are exactly the smooth vector fields preserved by the structure group.

**How the definition helps.** In exponential charts of a G-invariant metric, each diffeomorphism Φ near the identity comes from a vector field (our own). Then Φ commutes with G exactly when that field is G-invariant, because G maps geodesics to geodesics (our own proof). Averaging over the compact group supplies the metric. Averaging also projects onto invariant fields, which form a closed linear subspace, so the automorphisms form a closed smooth subgroup.

**Paper or page:** [The local moduli space of the Einstein-Yang-Mills system](https://arxiv.org/abs/2311.07572). It says: “is a closed tame Fréchet Lie subgroup of Diff(P)”

**Sources:**

- [The local moduli space of the Einstein-Yang-Mills system](https://arxiv.org/abs/2311.07572)

### Orientation covers carry fluid geodesics

**Remember:** The lifted volume-preserving group consists of volume-preserving diffeomorphisms of the two-point orientation cover commuting with its sheet-exchanging involution σ.

*Makes the theorem clean to state or prove.* MSC 58D05 (Groups of diffeomorphisms and homeomorphisms as manifolds). arXiv math.DG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The orientation cover of a manifold has two points over each point, one for each local orientation, exchanged by an involution σ. The lifted volume-preserving group consists of the volume-preserving diffeomorphisms of the cover that commute with σ, that is, the fixed points of conjugation by σ.

**Problem.** For a closed nonorientable Riemannian manifold, the lifted volume-preserving group is totally geodesic for the cover’s kinetic-energy metric. Every geodesic starting tangent to that subgroup stays in it while it exists.

**How the definition helps.** Conjugation by σ preserves the kinetic-energy metric, and its fixed set is the lifted group (our own proof). A geodesic starting tangent to that set and its conjugate share initial data, so uniqueness for the fluid equation makes them equal. So the geodesic stays in the lifted group.

**Paper or page:** [Curvature of Measure-Preserving Diffeomorphism Groups of Non-Orientable Surfaces](https://arxiv.org/abs/2501.06599). It says: “is a totally geodesic submanifold”

**Sources:**

- [Curvature of Measure-Preserving Diffeomorphism Groups of Non-Orientable Surfaces](https://arxiv.org/abs/2501.06599)

### Slices keep asymmetry open

**Remember:** A slice at x is a stabilizer-preserved local submanifold through x whose translates fill a neighborhood and which only stabilizer elements move to meet itself.

*True by definition.* MSC 58D05 (Groups of diffeomorphisms and homeomorphisms as manifolds). arXiv math.DG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A slice at a configuration x, for a group action, is a local submanifold through x that the stabilizer of x preserves. The stabilizer consists of the group elements that fix x. The translates of the slice fill a neighborhood of x, and only stabilizer elements move the slice to meet itself.

**Problem.** A configuration is a pair of a Riemannian metric and a principal bundle connection over a closed manifold, with compact structure group. The configurations fixed only by the identity bundle automorphism form an open set.

**How the definition helps.** A group element fixing a configuration on the slice moves the slice to meet itself, so it lies in the stabilizer of the original configuration. So if the original configuration has trivial stabilizer, so does every configuration on the slice and every translate, whose stabilizer is a conjugate (our own proof). The slice theorem for metrics and connections supplies such a slice, and its translates form an open neighborhood.

**Paper or page:** [The local moduli space of the Einstein-Yang-Mills system](https://arxiv.org/abs/2311.07572). It says: “The subset of elements of Conf(P) with a trivial symmetry group is open in Conf(P).”

**Sources:**

- [The local moduli space of the Einstein-Yang-Mills system](https://arxiv.org/abs/2311.07572)

### Smooth curves keep compact support

**Remember:** Compactly supported vector fields carry the finest locally convex topology making fixed-support inclusions continuous, charting diffeomorphisms trivial outside a compact set.

*True by definition.* MSC 58D05 (Groups of diffeomorphisms and homeomorphisms as manifolds), 46A13. arXiv math.DG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A compactly supported diffeomorphism equals the identity outside some compact set. The group of these maps has charts in the space of compactly supported vector fields with the inductive limit topology. This is the finest locally convex topology that makes continuous each inclusion of the fields supported in a fixed compact set.

**Problem.** For a smooth curve of compactly supported diffeomorphisms on a second-countable finite-dimensional manifold, one compact set contains every support on a compact time interval.

**How the definition helps.** In the inductive limit topology, every bounded set lies in one fixed-support space. A smooth curve on a compact time interval has bounded image in each chart, so its chart vectors share one compact support (our own proof). Finitely many charts cover the interval, and the union of their supports with those of the chart centers is compact.

**nLab:** [compactly supported mapping space](https://ncatlab.org/nlab/show/compactly+supported+mapping+space). It says: “on those maps that have compact support.”

**Sources:**

- [Andreas Kriegl and Peter W. Michor, The Convenient Setting of Global Analysis (1997)](https://www.mat.univie.ac.at/~michor/apbookh.pdf)

### Sobolev inverses restrict to smooth data

**Remember:** The smooth volume-preserving group on the flat two-torus is the intersection over s &gt; 2 of the groups Gˢ with square-integrable derivatives up to order s, topologized by inclusions.

*Makes the theorem clean to state or prove.* MSC 58D05 (Groups of diffeomorphisms and homeomorphisms as manifolds). arXiv math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For each integer s &gt; 2, let Gˢ be the group of volume-preserving diffeomorphisms of the flat two-torus with square-integrable derivatives through order s. The smooth volume-preserving group is the intersection of all Gˢ, with the topology induced by all the inclusions.

**Problem.** With the kinetic-energy metric on the smooth volume-preserving group, the map from a small initial velocity to its time-one geodesic endpoint has a local inverse. Both maps are continuously differentiable in the Fréchet sense.

**How the definition helps.** The smooth group is the intersection of all Gˢ, so inverses that agree on every Gˢ restrict to an inverse on it (our own). The regularity theorem for the Euler exponential on the torus gives a local inverse on each Gˢ, on one common neighborhood (our own explanation). It also shows that the map and its inverse preserve higher regularity, so these inverses agree. The derivative estimates on every level give continuous differentiability in the smooth topology.

**Paper or page:** [Two-Point Boundary Value Problems on Diffeomorphism Groups](https://arxiv.org/abs/2110.12278). It says: “admits a well-defined exponential map which is a local C¹ꜰ-diffeomorphism at the identity.”

**Sources:**

- [Two-Point Boundary Value Problems on Diffeomorphism Groups](https://arxiv.org/abs/2110.12278)

### Normal graphs chart unparametrized submanifolds

**Remember:** A normal graph over a compact embedded submanifold is the set reached by displacing each point along a short normal vector field inside a tubular neighborhood.

*Makes the theorem clean to state or prove.* MSC 58D10 (Spaces of embeddings and immersions), 58D05. arXiv math.DG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A normal graph over a compact embedded submanifold is the set reached by moving each point along a short normal vector, inside a tubular neighborhood. The normal vectors form a small normal field, which also gives a parametrization of the graph.

**Problem.** Smooth embeddings of a closed manifold into a finite-dimensional manifold form a principal bundle over their images. Locally each embedding corresponds smoothly to an image and a diffeomorphism of the source.

**How the definition helps.** Each nearby image, an unparametrized submanifold, is the normal graph of exactly one small normal field, and that field picks one parametrization of it. Any embedding with that image differs from this parametrization by a unique diffeomorphism of the source. Tubular coordinates and smooth inversion of diffeomorphisms make both factors depend smoothly on the embedding (our own account).

**Wikipedia:** [Convenient vector space](https://en.wikipedia.org/wiki/Convenient_vector_space). It says: “is a principal fiber bundle”

**Sources:**

- [Andreas Kriegl and Peter W. Michor, The Convenient Setting of Global Analysis (1997)](https://www.mat.univie.ac.at/~michor/apbookh.pdf)

### Local additions make spaces of smooth maps manifold-like

**Remember:** A local addition is a smooth map η: TX → X sending each zero vector to its base with identity derivative so v ↦ (π(v), η(v)) diffeomorphically maps onto a diagonal neighborhood.

*True by definition. Confidence: medium.* MSC 58D15 (Manifolds of mappings), 46T10. arXiv math.DG, math.FA. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A local addition on a smooth space X is a smooth map η from the tangent bundle TX to X. It sends the zero vector at each point x to x, with identity derivative there. The map v ↦ (π(v), η(v)), with π the tangent projection, must be a diffeomorphism from TX onto an open neighborhood of the diagonal.

**Problem.** Let S be smoothly compact: C∞(S,U) is open in C∞(S,Y) for every smooth space Y and open U ⊆ Y. If X admits a local addition, then the space C∞(S,X) of smooth maps admits a local addition, and its tangent bundle is C∞(S,TX).

**How the definition helps.** The local addition identifies the tangent bundle of C∞(S,X) with C∞(S,TX) (our own explanation). Applying C∞(S, −) to η and to the map v ↦ (π(v), η(v)) then gives a local addition on the mapping space. Smooth compactness of S keeps the diagonal neighborhood open.

**nLab:** [locally additive space](https://ncatlab.org/nlab/show/locally+additive+space). It says: “Let X be a locally kinematic space and S a smoothly compact space. Then C∞(S,X) is again a locally kinematic space.”

**Sources:** none listed.

### Postcomposition is smooth

**Remember:** A local addition η smoothly maps a zero-section neighborhood in TM to M, sending zeros to their base points, so v ↦ (base, η(v)) is a diffeomorphism onto a diagonal neighborhood.

*Makes the theorem clean to state or prove.* MSC 58D15 (Manifolds of mappings), 58B10. arXiv math.DG, math.FA. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A local addition on M is a smooth map η from a neighborhood of the zero section in the tangent bundle TM to M. It sends the zero vector at each point x to x. The map v ↦ (base point of v, η(v)) must be a diffeomorphism onto a neighborhood of the diagonal.

**Problem.** Let X be a closed manifold and let M and N be smooth manifolds with local additions. Each smooth map f from M to N induces a smooth map g ↦ f ∘ g on smooth maps from X.

**How the definition helps.** A local addition gives charts on C∞(X,M) in which a map near g is a small vector field along g. In these charts, g ↦ f ∘ g acts on a vector field along g one point at a time, by a smooth fiber map (our own explanation). A smooth fiber-preserving map acts smoothly on spaces of smooth sections over a closed manifold, so postcomposition is smooth.

**Paper or page:** [The Stacey-Roberts Lemma for Banach Manifolds](https://arxiv.org/abs/2411.00587). It says: “If f : M → N is smooth, then the pushforward f∗ : C∞(X,M) → C∞(X,N), f∗(g) = f ∘ g, is smooth.”

**Sources:**

- [The Stacey-Roberts Lemma for Banach Manifolds](https://arxiv.org/abs/2411.00587)

### Submersions lift to mapping spaces

**Remember:** Local additions η on M and θ on N, fixing zeros and diffeomorphic onto diagonal neighborhoods when paired with projection, are p-compatible if p(η(v)) = θ(Tp(v)) for small v.

*Makes the theorem clean to state or prove.* MSC 58D15 (Manifolds of mappings), 58B10. arXiv math.DG, math.FA. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A local addition η on M maps small tangent vectors of M smoothly to M and sends each zero vector to its base point. Paired with the tangent projection, it must be a diffeomorphism onto a neighborhood of the diagonal in M × M. Local additions η on M and θ on N are compatible with a map p from M to N if p(η(v)) = θ(Tp(v)) for small v.

**Problem.** Let p be a smooth surjective submersion between Banach manifolds admitting smooth partitions of unity. For every closed manifold X, composition g ↦ p ∘ g is a submersion on smooth maps from X.

**How the definition helps.** Compatibility makes composition with p carry the charts that η gives on maps into M to the charts that θ gives on maps into N. In these charts, g ↦ p ∘ g becomes the linear map that applies the derivative Tp to a vector field along g. This map is surjective at each point because p is a submersion. The work is to build compatible additions and a smooth linear right inverse of this map (our own account).

**Paper or page:** [The Stacey-Roberts Lemma for Banach Manifolds](https://arxiv.org/abs/2411.00587). It says: “If p : M → N is a smooth surjective submersion, then the pushforward p∗ : C∞(X,M) → C∞(X,N), p∗(f) = p ∘ f is a submersion.”

**Sources:**

- [The Stacey-Roberts Lemma for Banach Manifolds](https://arxiv.org/abs/2411.00587)

### Clarke's generalized gradient extends the mountain pass theorem to Lipschitz energies

**Remember:** For locally Lipschitz I, the Clarke generalized gradient ∂I(u) consists of functionals bounded by lim sup (I(w + tv) − I(w))/t as w → u, t ↓ 0, and u is critical when 0 ∈ ∂I(u).

*Makes the theorem clean to state or prove.* MSC 58E05 (Abstract critical point theory (Morse theory, Lyusternik-Shnirel'man theory, etc.) in infinite-dimensional spaces), 49J52, 35J20. arXiv math.AP, math.FA. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** The Clarke derivative of a locally Lipschitz I at u in direction v is lim sup (I(w + tv) − I(w))/t over w → u, t ↓ 0. The generalized gradient ∂I(u) is the convex set of functionals that this derivative bounds. A critical point is a u with 0 ∈ ∂I(u).

**Problem.** Let a locally Lipschitz I have mountain pass geometry and satisfy the nonsmooth Palais–Smale condition at its mountain pass level c. Then some u has I(u) = c and 0 ∈ ∂I(u), so elliptic problems with discontinuous nonlinearities have solutions as differential inclusions.

**How the definition helps.** The least norm in ∂I replaces ‖I′‖, and it is lower semicontinuous, so a Lipschitz pseudo-gradient field exists where it stays positive (our own). Its flow lowers I uniformly near level c, which contradicts the minimax definition unless c is critical (our own). For a discontinuous f, the inclusion 0 ∈ ∂I(u) puts −Δu between the lower and upper limits of f at u (our own).

**Paper or page:** [On a quasilinear elliptic problem involving the 1-laplacian operator and a discontinuous nonlinearity](https://arxiv.org/abs/2210.10889). It says: “Then c ≥ α and there is a sequence (uₙ) ⊂ E satisfying I(uₙ) → c and Λ<sub>I</sub>(uₙ) → 0. If, in addition, I satisfies the nonsmooth (PS)<sub>c</sub>-condition, then c is a critical value of I.”

**Sources:**

- [K.-C. Chang, Variational methods for non-differentiable functionals and their applications to partial differential equations, J. Math. Anal. Appl. 80 (1981) 102–129](https://doi.org/10.1016/0022-247X(81)90095-0)

### Coincident genus levels force critical pairs

**Remember:** A symmetric set avoiding 0 has genus the least k with an odd continuous map into ℝᵏ \\ {0}, and the kth genus level of f is inf max f over compact such sets of genus ≥ k.

*Makes the theorem clean to state or prove.* MSC 58E05 (Abstract critical point theory (Morse theory, Lyusternik-Shnirel'man theory, etc.) in infinite-dimensional spaces). arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The genus of a symmetric set A without 0 is the least k with a continuous odd map h from A into ℝᵏ minus 0. Odd means h(−x) = −h(x), and the genus is 0 for the empty set and infinite if no k works. The kth genus level of f is the infimum of max f over compact symmetric sets of genus at least k that avoid 0.

**Problem.** For an even continuously differentiable Hilbert space function f, suppose genus levels k through k+r coincide at finite c &lt; f(0). If every sequence with values approaching c and derivatives approaching zero has a convergent subsequence, the critical set there has genus at least r+1.

**How the definition helps.** Removing a set of genus r lowers the genus by at most r (our own). If levels k to k+r agree at c, take a test set of genus at least k+r whose maximum is near c (our own). If the critical set at c had genus at most r, removing a symmetric neighborhood of the same genus would leave genus at least k (our own). An odd deformation, available by the compactness condition, would then push the rest below c, contradicting the kth level (our own).

**Paper or page:** [Existence of Eigenvalues for Anisotropic and Fractional Anisotropic Problems via Ljusternik-Schnirelmann Theory](https://arxiv.org/abs/2309.14301). It says: “such that φ(u) = c has genus ≥ k + 1.”

**Sources:**

- [I. Ceresa Dussel, J. Fernandez Bonder, Existence of Eigenvalues for Anisotropic and Fractional Anisotropic Problems via Ljusternik-Schnirelmann Theory](https://arxiv.org/abs/2309.14301)
- [Charles V. Coffman, A minimum-maximum principle for a class of non-linear integral equations (1969)](https://doi.org/10.1007/BF02786802)

### Homotopy-stable families localize minimax sequences

**Remember:** A homotopy-stable family with boundary B is a collection of compact sets containing B closed under continuous deformations fixing B, with minimax value c = inf max f over the family.

*Makes the theorem clean to state or prove.* MSC 58E05 (Abstract critical point theory (Morse theory, Lyusternik-Shnirel'man theory, etc.) in infinite-dimensional spaces). arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A homotopy-stable family with boundary B is a collection of compact sets, called tests, that each contain the closed set B. Every continuous deformation that starts at the identity and fixes B must send tests to tests. For a continuously differentiable f on a complete connected Riemannian Hilbert manifold, the minimax value c is the infimum over tests of max f.

**Problem.** Suppose c is finite, a closed set F meets every test outside B, and sup f(B) ≤ c ≤ inf f(F). For tests Aₙ with maxima approaching c, there are xₙ approaching F and Aₙ in distance, with f(xₙ) → c and ‖df(xₙ)‖ → 0.

**How the definition helps.** Deformations fixing B keep tests in the family, so every deformed test still meets F outside B (our own). Suppose no point near F and near a nearly optimal test had f near c and small derivative. Then the localized deformation lemma would push that test below c near F (our own). The deformed test still meets F, where f ≥ c, which is a contradiction (our own).

**Paper or page:** [Normalized solutions to a class of Kirchhoff equations with Sobolev critical exponent](https://arxiv.org/abs/2103.08106). It says: “Let φ be a C¹-functional on a complete connected C¹-Finsler manifold X and consider a homotopy-stable family ℱ with an extended closed boundary B.”

**Sources:**

- [Gongbao Li, Xiao Luo, Tao Yang, Normalized solutions to a class of Kirchhoff equations with Sobolev critical exponent](https://arxiv.org/abs/2103.08106)

### Monotone families give bounded Palais–Smale sequences for almost every parameter

**Remember:** A monotone family I\_λ = A − λB with B ≥ 0 decreases in λ, and its mountain pass level c(λ) is the infimum of path maxima strictly above I\_λ at two fixed endpoints.

*Makes the theorem clean to state or prove.* MSC 58E05 (Abstract critical point theory (Morse theory, Lyusternik-Shnirel'man theory, etc.) in infinite-dimensional spaces), 35J20. arXiv math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A monotone family of energies is Iλ(u) = A(u) − λB(u), with B ≥ 0 and λ in an interval, so Iλ decreases as λ grows. Its mountain pass level c(λ) is the infimum, over paths joining two fixed points, of the maximum of Iλ on the path. Each Iλ must have mountain pass geometry: c(λ) is greater than the values of Iλ at those two points.

**Problem.** Suppose A(u) → +∞ or B(u) → +∞ as ‖u‖ → ∞. Then for almost every λ, there is a bounded sequence uₙ with Iλ(uₙ) → c(λ) and derivative Iλ′(uₙ) → 0, a bounded Palais–Smale sequence.

**How the definition helps.** Since Iλ decreases in λ, the function c(λ) is monotone, so it is differentiable at almost every λ. At such a λ, the difference quotient of c controls B along nearly optimal paths for nearby parameters (our own). Near the top of such a path, B is at most about −c′(λ), so A is bounded too (our own). The growth assumption then bounds the norm, and the work moves to reaching the wanted λ, often through Pohozaev's identity (our own).

**Paper or page:** [Dual variational methods for a nonlinear Helmholtz equation with sign-changing nonlinearity](https://arxiv.org/abs/2011.07808). It says: “Then for almost all ν ∈ M there is a bounded Palais-Smale sequence (BPS) for I\_ν at the level c\_ν.”

**Sources:**

- [L. Jeanjean, On the existence of bounded Palais–Smale sequences and application to a Landesman–Lazer-type problem set on ℝᴺ, Proc. Roy. Soc. Edinburgh Sect. A 129 (1999) 787–809](https://doi.org/10.1017/S0308210500013147)

### Morse–Bott perturbations add indices

**Remember:** A critical submanifold is Morse–Bott when the Hessian has kernel equal to the tangent space and is invertible normally, with index counted on normal directions.

*Makes the theorem clean to state or prove.* MSC 58E05 (Abstract critical point theory (Morse theory, Lyusternik-Shnirel'man theory, etc.) in infinite-dimensional spaces). arXiv math.DG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A critical submanifold is Morse–Bott if the Hessian, the second derivative, has kernel exactly its tangent space and is invertible on normal directions. So the Hessian sees only normal directions, and its index, the largest dimension on which it is negative definite, is a normal index.

**Problem.** Near a compact Morse–Bott critical submanifold of finite index in Hilbert space, add a small positive multiple of a smooth function of nearest-point projection. At each nondegenerate critical point of the added function on the submanifold, the new index equals the normal index plus its tangent index.

**How the definition helps.** The original Hessian acts only on normal directions, by the Morse–Bott condition. Nearest-point projection makes the Hessian of the added function act only on tangent directions at its critical points, so the negative dimensions add (our own). The perturbation theorem gives a neighborhood where these are all the critical points, when the added function has nondegenerate critical points on the submanifold (our own).

**Paper or page:** [Morse theory for the Allen-Cahn functional](https://arxiv.org/abs/2310.17096). It says: “the Morse index of fδ at any x₀ ∈ C is ind(f,x₀) + ind(gᵢ,x₀)”

**Sources:**

- [Jingwen Chen, Pedro Gaspar, Morse theory for the Allen-Cahn functional](https://arxiv.org/abs/2310.17096)

### Bott twists split iteration indices

**Remember:** For \|z\| = 1, a z-twisted field along a closed geodesic satisfies V(1) = zV(0), and the z-twisted index counts negative directions of the energy's second derivative on such fields.

*True by definition.* MSC 58E10 (Variational problems in applications to the theory of geodesics (problems in one independent variable)). arXiv math.DG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** For a unit complex number z, a z-twisted field along a closed geodesic is a complex variation field V over one period with V(1) = zV(0). The z-twisted index is the number of negative directions of the second derivative of the energy on these fields.

**Problem.** The index of a closed geodesic traversed m times equals the sum of its twisted indices over all mth roots of unity.

**How the definition helps.** The shift by one period has order m on the variations of the m-fold iterate (our own). So these variations split into eigenspaces of the shift, one for each mth root of unity z, and the z-eigenspace consists of the z-twisted fields (our own). The second derivative of the energy commutes with the shift, and on the z-eigenspace it is a positive multiple of the z-twisted one-period form (our own). So the negative dimensions add over the roots of unity (our own).

**Wikipedia:** [Closed geodesic](https://en.wikipedia.org/wiki/Closed_geodesic). It says: “If γ is a critical point of E, so are the reparametrized curves γᵐ, for each m ∈ ℕ, defined by γᵐ(t) := γ(mt).”

**Sources:**

- [Raoul Bott, On the iteration of closed geodesics and the Sturm intersection theory (1956)](https://doi.org/10.1002/cpa.3160090204)

### Negative bundles describe sublevel crossings

**Remember:** Over a Morse–Bott family of critical loops, where the Hessian's kernel is tangent to the family, the negative bundle spans its negative-eigenvalue eigenvectors with rank λ.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58E10 (Variational problems in applications to the theory of geodesics (problems in one independent variable)). arXiv math.DG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Morse–Bott family of critical loops has energy Hessian whose kernel is exactly tangent to the family and which is invertible on normal directions. Its negative bundle assigns to each loop the span of the eigenvectors of the Hessian with negative eigenvalues (our own). This is a vector bundle over the family, and λ denotes its rank.

**Problem.** Suppose a single compact connected Morse–Bott family accounts for all critical loops at an isolated energy level on a closed Riemannian manifold. With coefficients modulo two, relative homology across that level in degree j equals the homology of the family in degree j−λ.

**How the definition helps.** Crossing the level attaches the disk bundle of the negative bundle along its sphere bundle, by the Morse–Bott attachment theorem (our own). So relative homology across the level is the homology of the disk bundle modulo its boundary (our own). The Thom isomorphism shifts this by λ, with no orientation needed for coefficients modulo two (our own).

**Wikipedia:** [Morse theory](https://en.wikipedia.org/wiki/Morse_theory). It says: “the kernel of the Hessian at a critical point equals the tangent space to the critical submanifold.”

**Sources:**

- [Raoul Bott, Nondegenerate Critical Manifolds (1954)](https://doi.org/10.2307/1969631)
- [Wolfgang Ziller, The free loop space of globally symmetric spaces (1977)](https://doi.org/10.1007/BF01390161)

### Bubble trees restore compactness

**Remember:** A harmonic bubble tree joins a harmonic surface map with finitely many harmonic sphere maps at points where values agree, with energy the sum of their Dirichlet energies.

*Makes the theorem clean to state or prove.* MSC 58E20 (Harmonic maps, etc.). arXiv math.DG, math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A harmonic map is a critical point of Dirichlet energy. A harmonic bubble tree is a harmonic map on the original surface together with finitely many harmonic maps from spheres, attached at points. The maps agree at each attachment point, and the energy of the tree is the sum of their energies.

**Problem.** Take a sequence of harmonic maps from a fixed closed Riemannian surface to a closed Riemannian manifold with uniformly bounded energies. After rescaling, a subsequence converges to a harmonic bubble tree whose energy equals the limit of its energies.

**How the definition helps.** The tree has a place for every piece of energy: the limit on the surface and the energy that appears only after rescaling (our own explanation). The compactness theorem extracts the spheres at the right scales (our own explanation). It also shows that the neck regions between scales lose no energy and leave no gaps in the image (our own explanation).

**Paper or page:** [Compactness of harmonic maps of surfaces with regular nodes](https://arxiv.org/abs/2012.14040v2). It says: “to a smooth harmonic bubble tree map”

**Sources:**

- [T. H. Parker, Bubble tree convergence for harmonic maps (1996)](https://doi.org/10.4310/jdg/1214459224)

### Curvature comparison makes boundary minimizers unique

**Remember:** A CAT(0) space is a complete space with shortest paths where triangle side-points are no farther apart than matching points in a same-sides Euclidean triangle.

*Rules out counterexamples.* MSC 58E20 (Harmonic maps, etc.). arXiv math.DG, math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A CAT(0) space is a complete space with shortest paths whose triangles are no fatter than flat ones. Precisely, points on the sides of a triangle are no farther apart than the matching points of the Euclidean triangle with the same side lengths.

**Problem.** Fix boundary values on a bounded connected Riemannian domain with nonempty boundary locally given by Lipschitz graphs. Any two finite-energy maps minimizing Dirichlet energy into a CAT(0) space with these boundary values agree almost everywhere.

**How the definition helps.** Thin triangles make the midpoint of two maps cost less energy than the average of their energies (our own explanation). The Korevaar–Schoen inequality gives the saving as a term in the gradient of the distance between the maps. Two minimizers cannot save energy, so their distance has zero gradient and vanishes at the boundary. For a spherical target, even smooth boundary data can admit distinct minimizers.

**Paper or page:** [Harmonic maps in singular geometry and rigidity](https://arxiv.org/abs/2510.13708v1). It says: “Then there exists a unique”

**Sources:**

- [N. J. Korevaar and R. M. Schoen, Sobolev spaces and harmonic maps for metric space targets (1993)](https://doi.org/10.4310/cag.1993.v1.n4.a4)
- [A. Detaille and K. Mazowiecka, Generic non-uniqueness of minimizing harmonic maps from a ball to a sphere](https://arxiv.org/abs/2403.12662v1)

### Distance-based energy lets harmonic map theory work for nonpositively curved metric targets

**Remember:** The Korevaar–Schoen energy of a map u into a metric space integrates over x the ε → 0 limit of the average of d(u(x), u(y))²/ε² over the ε-sphere around x.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58E20 (Harmonic maps, etc.), 53C23, 53C43. arXiv math.DG, math.MG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Korevaar–Schoen energy of a map u from a Riemannian domain into a metric space is a limit as ε → 0. One averages d(u(x), u(y))²/ε² over y on the sphere of radius ε around x, then integrates over x. It uses only distances, so it makes sense for targets such as trees and buildings.

**Problem.** Let the target be a complete metric space of nonpositive curvature in Alexandrov's sense, where triangles are no fatter than flat ones. Then the Dirichlet problem for the Korevaar–Schoen energy has a minimizer, and every minimizer is locally Lipschitz in the interior (Korevaar–Schoen).

**How the definition helps.** Only distances enter the energy, so the variational problem makes sense for singular targets, and lower semicontinuity gives a minimizer (our own). In such a space the squared distance to a point is convex (our own). Composed with a minimizer it gives a subharmonic function, which drives the Lipschitz bound (our own). Gromov and Schoen had built this theory for maps into buildings, where it gave p-adic superrigidity for lattices (our own).

**Wikipedia:** [Harmonic map](https://en.wikipedia.org/wiki/Harmonic_map). It says: “Mikhael Gromov and Richard Schoen extended much of the theory of harmonic maps to allow (N, h) to be replaced by a metric space.”

**Sources:**

- [N. J. Korevaar and R. M. Schoen, Sobolev spaces and harmonic maps for metric space targets, Comm. Anal. Geom. 1 (1993) 561–659](https://doi.org/10.4310/cag.1993.v1.n4.a4)
- [M. Gromov and R. Schoen, Harmonic maps into singular spaces and p-adic superrigidity for lattices in groups of rank one, Publ. Math. IHÉS 76 (1992) 165–246](https://doi.org/10.1007/bf02699433)

### Half-harmonic maps become free boundary equations

**Remember:** A circle-valued map on ℝ is half-harmonic if its bounded harmonic half-plane extension U has finite energy ½∫\|∇U\|² critical under compactly supported circle-valued variations.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58E20 (Harmonic maps, etc.). arXiv math.AP, math.DG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The Poisson extension U of a circle-valued map u on ℝ is the bounded harmonic function on the upper half-plane with boundary values u. The half-energy of u is the Dirichlet energy ½∫\|∇U\|² of U. A map of finite half-energy is half-harmonic when every smooth compactly supported variation through circle-valued maps has zero first variation of half-energy.

**Problem.** A smooth map with finite half-energy is half-harmonic exactly when its extension’s outward normal derivative is perpendicular to the circle at each boundary value.

**How the definition helps.** Since U is harmonic, integration by parts turns the first variation into a boundary integral of the outward normal derivative of U against the variation (our own explanation). This vanishes for every tangent variation exactly when the derivative is perpendicular to the circle. The Fourier transform identifies this boundary derivative with the square root of the positive Laplace operator.

**Paper or page:** [Non-degeneracy and quantitative stability of half-harmonic maps from ℝ to 𝕊](https://arxiv.org/abs/2107.08521v1). It says: “Let U be the harmonic extension of u”

**Sources:** none listed.

### Monotone normalized energy makes tangent maps homogeneous and bounds singular sets

**Remember:** For an energy minimizer with fixed boundary values, the normalized energy on B(x, r) is r²⁻ⁿ times the Dirichlet energy, and a tangent map is an r → 0 limit of y ↦ u(x + ry).

*Makes the theorem clean to state or prove.* MSC 58E20 (Harmonic maps, etc.), 35B65, 49Q20. arXiv math.AP, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An energy-minimizing map u on an n-dimensional domain minimizes the Dirichlet energy among maps with the same boundary values. Its normalized energy at x and radius r is r²⁻ⁿ times the energy in the ball B(x, r). A tangent map at x is a limit of the rescaled maps y ↦ u(x + ry) as r → 0.

**Problem.** Every tangent map of an energy-minimizing map into a compact Riemannian manifold is homogeneous of degree zero. The singular set of the map has Hausdorff dimension at most n − 3 (Schoen–Uhlenbeck).

**How the definition helps.** The normalized energy is nondecreasing in r, and for u at radius r it equals that of the rescaled map at radius 1 (our own). So tangent maps have constant normalized energy (our own). In the monotonicity formula the radial derivative then vanishes, so the tangent map is homogeneous of degree zero (our own). Federer's dimension reduction, an induction on dimension through tangent maps, then gives the bound n − 3, because minimizers in dimension two are smooth (our own).

**Paper or page:** [Geometric Analysis of Energy Minimizing Maps: Tangent Maps and Singularities](https://arxiv.org/abs/2405.09661). It says: “dim sing(u) ≤ n−3, and if N is a 2-dimensional surface of genus ≥ 1, then dim sing(u) ≤ n−4.”

**Sources:**

- [R. Schoen and K. Uhlenbeck, A regularity theory for harmonic maps, J. Differential Geom. 17 (1982) 307–335](https://doi.org/10.4310/jdg/1214436923)

### Requiring decreasing energy makes weak harmonic map flow on surfaces unique

**Remember:** Freire's class of weak harmonic map heat flows from a closed surface consists of finite-energy distributional solutions whose Dirichlet energy never increases in time.

*Rules out counterexamples. Confidence: medium.* MSC 58E20 (Harmonic maps, etc.), 35K55, 53E99. arXiv math.AP, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A weak solution of the harmonic map heat flow from a closed surface has finite energy and solves the flow in the sense of distributions. Freire's class adds one condition: the Dirichlet energy never increases in time.

**Problem.** For maps from a closed surface into a closed manifold, every initial map of finite energy has exactly one weak solution with nonincreasing energy (Freire). It is Struwe's solution, smooth away from finitely many points in space-time.

**How the definition helps.** Struwe's solution has nonincreasing energy, and Freire proved that this condition pins down the weak solution uniquely (our own). At a singular point of Struwe's solution a harmonic sphere bubbles off, and the energy drops (our own). Topping, and Bertsch, Dal Passo and van der Hout on the disk, built weak solutions that glue a bubble back in (our own).

**Paper or page:** [Lojasiewicz inequalities for maps of the 2-sphere](https://arxiv.org/abs/2312.16686). It says: “Given a Struwe solution u(t) : S² → S² of harmonic map flow with E(u(0)) ≤ 4πk, pass to any subsequence such that u(tᵢ) → u∞, where u∞ is harmonic.”

**Sources:**

- [M. Struwe, On the evolution of harmonic mappings of Riemannian surfaces, Comment. Math. Helv. 60 (1985) 558–581](https://doi.org/10.1007/bf02567432)
- [A. Freire, Uniqueness for the harmonic map flow in two dimensions, Calc. Var. Partial Differential Equations 3 (1995) 95–105](https://doi.org/10.1007/bf01190893)
- [M. Bertsch, R. Dal Passo and R. van der Hout, Nonuniqueness for the heat flow of harmonic maps on the disk, Arch. Ration. Mech. Anal. 161 (2002) 93–112](https://doi.org/10.1007/s002050100171)

### Requiring stationarity excludes everywhere discontinuous weakly harmonic maps

**Remember:** A stationary weakly harmonic map is a finite-energy distributional solution of the harmonic map equation whose energy is also critical under domain reparametrizations.

*Rules out counterexamples. Confidence: medium.* MSC 58E20 (Harmonic maps, etc.), 35B65, 35J47. arXiv math.AP, math.DG. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** A weakly harmonic map has finite Dirichlet energy and solves the harmonic map equation in the sense of distributions. It is stationary if the energy is also critical under reparametrizations of the domain.

**Problem.** A stationary weakly harmonic map from an n-dimensional domain into a closed manifold is smooth outside a closed set of zero (n − 2)-dimensional measure. Weakly harmonic maps need not be: Rivière built weakly harmonic maps from the 3-ball into the 2-sphere that are discontinuous everywhere.

**How the definition helps.** Stationarity gives the monotonicity formula: the normalized energy, r²⁻ⁿ times the energy in the ball B(x, r), does not decrease as r grows (our own). So small normalized energy on one ball stays small on all smaller balls, and the ε-regularity theorem of Evans and Bethuel then gives smoothness there (our own). The points where the normalized energy stays above ε form a set of zero (n − 2)-dimensional measure by a covering argument (our own). Rivière's maps solve the equation weakly but are not stationary, so they fail monotonicity and are the counterexample removed (our own).

**Wikipedia:** [Tristan Rivière](https://en.wikipedia.org/wiki/Tristan_Rivi%C3%A8re). It says: “Everywhere discontinuous Harmonic Maps into Spheres.”

**Sources:**

- [T. Rivière, Everywhere discontinuous harmonic maps into spheres, Acta Math. 175 (1995) 197–226](https://doi.org/10.1007/bf02393305)
- [F. Bethuel, On the singular set of stationary harmonic maps, Manuscripta Math. 78 (1993) 417–443](https://doi.org/10.1007/bf02599324)
- [L. C. Evans, Partial regularity for stationary harmonic maps into spheres, Arch. Ration. Mech. Anal. 116 (1991) 101–113](https://doi.org/10.1007/bf00375587)

### Siu's strongly negative curvature makes harmonic maps between Kähler manifolds holomorphic

**Remember:** A Kähler manifold has Siu's strongly negative curvature when its curvature tensor is negative on every nonzero A ⊗ B̄ − C ⊗ D̄ built from (1,0)-tangent vectors.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58E20 (Harmonic maps, etc.), 53C55, 32Q15. arXiv math.DG, math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Kähler manifold is a complex manifold with a compatible Riemannian metric whose 2-form is closed. It has strongly negative curvature, in Siu's sense, if its curvature tensor is negative on every nonzero vector of the form A ⊗ B̄ − C ⊗ D̄. Here A, B, C and D are complex tangent vectors of type (1,0).

**Problem.** Let f be a harmonic map between compact Kähler manifolds whose target has strongly negative curvature, with df of real rank at least four somewhere. Then f is holomorphic or antiholomorphic, so homotopy equivalent such manifolds of complex dimension at least two are biholomorphic or antibiholomorphic (Siu).

**How the definition helps.** Siu's ∂∂̄-Bochner formula integrates a form built from ∂̄f, and strong negativity is exactly the sign that makes its curvature term useful (our own). The formula then makes f pluriharmonic, and the rank condition makes it holomorphic or antiholomorphic (our own). Eells and Sampson's theorem gives a harmonic map homotopic to the homotopy equivalence, which gives the rigidity statement (our own).

**Wikipedia:** [Harmonic map](https://en.wikipedia.org/wiki/Harmonic_map). It says: “Yum-Tong Siu found an important complex-analytic version of the Bochner formula, asserting that a harmonic map between Kähler manifolds must be holomorphic, provided that the target manifold has appropriately negative curvature.”

**Sources:**

- [Y.-T. Siu, The complex-analyticity of harmonic maps and the strong rigidity of compact Kähler manifolds, Ann. of Math. 112 (1980) 73–111](https://doi.org/10.2307/1971321)

### Small energy excludes harmonic sphere bubbles

**Remember:** The sphere energy gap of a closed Riemannian target is the infimum of Dirichlet energies of nonconstant critical maps from the round sphere, or ∞ if none exist.

*Rules out counterexamples.* MSC 58E20 (Harmonic maps, etc.). arXiv math.DG, math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A harmonic sphere in a closed Riemannian target is a map from the round sphere that is a critical point of Dirichlet energy. The sphere energy gap of the target is the infimum of the energies of its nonconstant harmonic spheres. The gap is infinite if there are none.

**Problem.** Consider harmonic maps from a fixed closed Riemannian surface into a closed Riemannian target. If their energies share a finite upper bound strictly below the sphere energy gap, a subsequence converges smoothly.

**How the definition helps.** Every bubble that forms in a limit of harmonic maps is a nonconstant harmonic sphere, so it costs at least the gap (our own). An energy bound strictly below the gap leaves no room for even one bubble (our own explanation). The bubble compactness theorem therefore gives smooth convergence everywhere along a subsequence. At energy equal to the gap, conformal automorphisms of the round sphere can concentrate at one point.

**Paper or page:** [Compactness of harmonic maps of surfaces with regular nodes](https://arxiv.org/abs/2012.14040v2). It says: “There is a constant ε′₀ &gt; 0 depending only on (X,h)”

**Sources:**

- [T. H. Parker, Bubble tree convergence for harmonic maps (1996)](https://doi.org/10.4310/jdg/1214459224)

### Asking nondegeneracy only across orbits makes Morse theory work on stacks

**Remember:** A Lie groupoid morphism to ℝ is an orbit-constant smooth base function, and it is Morse when at each critical point the Hessian kernel equals the orbit's tangent space.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58H05 (Pseudogroups and differentiable groupoids), 57R70. arXiv math.DG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Lie groupoid morphism to ℝ is a smooth function on the base that is constant on each orbit. Its Hessian at a critical point therefore vanishes along the orbit. The morphism is Morse when, at each critical point, the kernel of the Hessian is exactly the tangent space to the orbit.

**Problem.** Being a Morse Lie groupoid morphism is invariant under Morita equivalence, the relation between Lie groupoids that present the same differentiable stack. So Morse functions on differentiable stacks are well defined.

**How the definition helps.** The Morse condition only sees the Hessian on the normal space to the orbit. Morita equivalence identifies these normal spaces and their Hessian forms at corresponding critical points (our own explanation). So nondegeneracy passes between all presentations of the stack.

**Paper or page:** [Morse theory on Lie groupoids](https://arxiv.org/abs/2207.07594), [Morse theory on Lie groupoids](https://arxiv.org/abs/2207.07594). It says: “In this paper we introduce Morse Lie groupoid morphisms and study their main properties. We show that this notion is Morita invariant which gives rise to a well defined notion of Morse function on differentiable stacks.”

**Sources:**

- [C. Ortiz and F. Valencia, Morse theory on Lie groupoids, arXiv:2207.07594 (2022)](https://arxiv.org/abs/2207.07594)

### Differentiable stacks make Morita equivalence of Lie groupoids plain equivalence

**Remember:** A differentiable stack is equivalent to sending manifolds S to principal G-bundles for a Lie groupoid G; a bibundle has commuting groupoid actions, right-principal on the second.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58H05 (Pseudogroups and differentiable groupoids), 18F20. arXiv math.DG, math.CT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** The stack presented by a Lie groupoid G sends each manifold S to the groupoid of principal G-bundles over S, with pullback along smooth maps. A differentiable stack is a stack equivalent to one of this form. A bibundle between two Lie groupoids is a manifold with commuting actions of both, called right-principal if it is a principal bundle for the second.

**Problem.** Lie groupoids with isomorphism classes of right-principal bibundles form a category equivalent to differentiable stacks with morphisms up to natural isomorphism. Two Lie groupoids are therefore Morita equivalent, meaning isomorphic in this category, exactly when they present equivalent stacks.

**How the definition helps.** A right-principal bibundle turns principal bundles of one groupoid into principal bundles of the other, so it is a map of stacks (our own explanation). The equivalence of categories is cited to Blohmann and Carchedi. In our reading, a statement made about the stack, such as an orbifold invariant, therefore needs no separate check of Morita invariance.

**nLab:** [differentiable stack](https://ncatlab.org/nlab/show/differentiable+stack), [Lie groupoid](https://ncatlab.org/nlab/show/Lie+groupoid). It says: “This means that looking at a Lie groupoid in terms of the stack it presents provides a direct way to recognizing the right notion of equivalence of these objects.”

**Sources:**

- [Kai Behrend, Ping Xu, Differentiable stacks and gerbes, J. Symplectic Geom. 9 (2011) 285–341, arXiv:math/0605694](https://arxiv.org/abs/math/0605694)

### Loop transport takes values in a quotient group

**Remember:** A crossed module ∂: H → G with G-action satisfying ∂(g·h) = g∂(h)g⁻¹ and ∂(h)·k = hkh⁻¹ defines a strict Lie 2-group with objects g ∈ G and arrows g → ∂(h)g for h ∈ H.

*True by definition.* MSC 58H05 (Pseudogroups and differentiable groupoids), 18N10. arXiv math.DG, math.CT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A crossed module is a Lie group homomorphism ∂ from H to G with a smooth action of G on H by automorphisms. The action satisfies ∂(g·h) = g∂(h)g⁻¹ and ∂(h)·k = hkh⁻¹. Its strict Lie 2-group has the elements g of G as objects and, for each h in H, an arrow from g to ∂(h)g.

**Problem.** For a quasi-principal 2-bundle with strict connection over a Lie groupoid, choosing a fiber object identifies thin loop transport values with elements of G/∂(H).

**How the definition helps.** An arrow joins g to ∂(h)g, so two objects are isomorphic exactly when they lie in the same coset of ∂(H). Two labels in G describe isomorphic transports exactly when an arrow joins them, so only their coset modulo ∂(H) matters. The transport theorem constructs these transports for paths in the groupoid, modulo deformations that sweep out no area.

**Paper or page:** [Parallel transport on a Lie 2-group bundle over a Lie groupoid along Haefliger paths](https://arxiv.org/abs/2309.05355v1). It says: “the group Aut̅(𝔼) is isomorphic to the quotient group G/τ(H).”

**Sources:**

- [Chatterjee and Chaudhuri, Parallel transport on a Lie 2-group bundle over a Lie groupoid along Haefliger paths, Proposition 5.17](https://arxiv.org/abs/2309.05355v1)

### Cone ellipticity excludes critical weights

**Remember:** On a d-dimensional cone, an operator is cone elliptic at weight γ when its interior and rescaled tip symbols are invertible and its tip model is invertible on Re z = d/2 − γ.

*Rules out counterexamples.* MSC 58J05 (Elliptic equations on manifolds, general theory), 58J40. arXiv math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The tip model of an operator on a cone freezes coefficients at the tip and replaces the radial derivative −t∂ₜ by a complex number z. The operator is cone elliptic at weight γ when its leading frequency symbol is invertible, in the interior and after radial rescaling at the tip. Also the tip model must be invertible for every z on the weight line Re z = d/2 − γ, where d is the cone dimension.

**Problem.** On a compact manifold with isolated cone tips, cone ellipticity makes an order-m cone differential operator Fredholm between the weighted Sobolev spaces. Its target has regularity s − m and weight γ − m when its domain has regularity s and weight γ.

**How the definition helps.** Roots of the tip model, where it fails to be invertible, give powers of t that live at the tip and escape interior estimates (our own explanation). Keeping them off the weight line lets the tip model be inverted there. The cone inverse construction then leaves compact errors, giving closed range and finite-dimensional kernel and cokernel.

**Paper or page:** [A Short Introduction to the Analysis on Manifolds with Conical Singularities](https://arxiv.org/abs/2311.07746v2). It says: “In particular, A then is a Fredholm operator.”

**Sources:** none listed.

### Support control closes the range

**Remember:** The transpose P\* is support convex when for every compact K there is a compact L such that any compactly supported distribution v with supp(P\*v) ⊂ K has supp(v) ⊂ L.

*Makes the theorem clean to state or prove.* MSC 58J05 (Elliptic equations on manifolds, general theory). arXiv math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The transpose P\* is support convex when its solutions cannot spread far from their sources. For each compact set K there is a compact set L such that every compactly supported distribution v with P\*v supported in K is itself supported in L.

**Problem.** A second-order elliptic differential operator P has closed range on smooth functions if its transpose satisfies support convexity. Convergence here means uniform convergence of every derivative on compact sets.

**How the definition helps.** Support convexity confines every relevant preimage under P\* to one compact region L for each test region K. Ellipticity gives local regularity estimates on L (our own explanation). The functional analytic closed-range theorem turns these estimates and the support bound into closed range.

**Paper or page:** [Elliptic operators on non-compact manifolds have closed range](https://arxiv.org/abs/2203.07534v1). It says: “we see that M is P\*-convex. By Petersen’s functional analytic argument, it follows that P has closed range.”

**Sources:** none listed.

### Averaged pullback preserves square integrability

**Remember:** The Hilsum–Skandalis pullback along f pulls a form back via the exponential map on small tangent disks at f(x), weights by a closed unit-integral disk-bundle form, and integrates.

*Rules out counterexamples.* MSC 58J10 (Differential complexes). arXiv math.AP, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For a smooth map f between closed oriented Riemannian manifolds, the Hilsum–Skandalis pullback averages a form over a small tangent disk at each point f(x). It first pulls the form back through the exponential map on these disks. It then multiplies by a smooth closed form of integral one on each disk, supported in the disk bundle, and integrates over each disk.

**Problem.** The Hilsum–Skandalis pullback gives a bounded operator on square-integrable forms and commutes with the exterior derivative on smooth forms.

**How the definition helps.** Averaging avoids evaluating a square-integrable form only on the image of f, which may have measure zero. The exponential map from the disk bundle to the target has surjective derivative, so with compact support it bounds the integral (our own explanation). The averaging form is closed, so Stokes’ theorem makes the pullback commute with the exterior derivative.

**Paper or page:** [Stability of L²-invariants on stratified spaces](https://arxiv.org/abs/2310.05721v3). It says: “are well-defined and extend to bounded maps on the corresponding L² completions”

**Sources:** none listed.

### Symbol exactness makes de Rham elliptic

**Remember:** A differential complex is elliptic when its leading symbols form an exact sequence at every nonzero covector.

*True by definition.* MSC 58J10 (Differential complexes). arXiv math.DG, math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The leading symbol of a differential operator keeps the highest-order derivatives and replaces differentiation in each coordinate by the corresponding component of a covector. A differential complex is elliptic when its leading symbols form an exact sequence at every nonzero covector. Exact means that each symbol image equals the next symbol kernel, including the zero spaces at the ends.

**Problem.** The de Rham complex, the sequence of exterior derivatives, is elliptic on any smooth manifold without boundary.

**How the definition helps.** The symbol of d at ξ is the exterior product ω ↦ ξ ∧ ω, so ellipticity means this product is exact for ξ ≠ 0 (our own). Choose a vector v with ξ(v) = 1 and let ι insert v into a form (our own). The identity ι(ξ ∧ ω) + ξ ∧ ιω = ω then writes every ω with ξ ∧ ω = 0 as ξ ∧ ιω (our own).

**nLab:** [elliptic chain complex](https://ncatlab.org/nlab/show/elliptic+chain+complex). It says: “Let X be a compact smooth manifold. Then the de Rham complex is an elliptic complex.”

**Sources:** none listed.

### Witt links remove boundary modes

**Remember:** A cone tip satisfies the Witt condition when its cross-section link is odd-dimensional or has zero middle real cohomology.

*Rules out counterexamples. Confidence: medium.* MSC 58J10 (Differential complexes). arXiv math.AP, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The link of a cone tip is the closed manifold that forms the cross-section of the cone. A cone tip satisfies the Witt condition when its link is odd-dimensional, or has zero real cohomology in the middle degree.

**Problem.** Consider a compact space with isolated exact cone tips that satisfy the Witt condition, and no other boundary. After sufficiently shrinking the link metrics, d + d⁎ on smooth forms supported away from the tips has a unique self-adjoint extension.

**How the definition helps.** Separation of variables on the cone shows that only middle-degree link harmonic forms and small link eigenvalues need boundary data at the tip (our own explanation). The Witt condition removes the first kind, because harmonic forms represent cohomology, and shrinking the links moves the nonzero eigenvalues out of that range (our own). A torus link keeps its harmonic one-forms under every rescaling.

**Paper or page:** [Smooth atlas stratified spaces, K-Homology Orientations, and Gysin maps](https://arxiv.org/abs/2505.14952v1). It says: “satisfies the analytic Witt condition and therefore admits a closed self-adjoint extension”

**Sources:**

- [P. Albin, É. Leichtnam, R. Mazzeo, and P. Piazza, Hodge theory on Cheeger spaces (2018)](https://doi.org/10.1515/crelle-2015-0095)

### Witten deformation preserves de Rham cohomology

**Remember:** The Witten differential dₜω = exp(−tf)d(exp(tf)ω) conjugates the exterior derivative by exp(tf) for smooth real f and real t.

*True by definition.* MSC 58J10 (Differential complexes). arXiv math.DG, math.SP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Witten differential is the exterior derivative d conjugated by multiplication by exp(tf): dₜω = exp(−tf)d(exp(tf)ω), for a smooth real function f and a real parameter t.

**Problem.** The Witten differential dₜ squares to zero. Its cohomology, the kernel modulo the preceding image, is isomorphic to de Rham cohomology.

**How the definition helps.** Since dₜ is a conjugate of d, its square is the conjugate of d² = 0 (our own). Multiplication by exp(−tf) is invertible and carries kernels and images of d to those of dₜ, so it gives the isomorphism (our own).

**Paper or page:** [Witten Deformation and Its Application toward Morse Inequalities](https://arxiv.org/abs/1710.09579v1). It says: “is a vector space isomorphism for all j = 0, ⋯, n.”

**Sources:**

- [Edward Witten, Supersymmetry and Morse theory (1982)](https://doi.org/10.4310/jdg/1214437492)

### Borel–Weil makes Weyl's character formula a fixed-point sum on flag varieties

**Remember:** For compact connected G, the Borel–Weil model of V\_λ is holomorphic sections H⁰(G/B, L\_λ), with Lefschetz number Σ<sub>q</sub> (−1)<sup>q</sup> tr(t on H<sup>q</sup>(G/B, L\_λ)).

*True by definition. Confidence: medium.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds), 22E46, 14M15. arXiv math.RT, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Borel–Weil model of the irreducible representation V\_λ of a compact connected Lie group G is H⁰(G/B, L\_λ), the holomorphic sections of a line bundle on the flag variety G/B. The holomorphic Lefschetz number of a torus element t is Σ<sub>q</sub> (−1)<sup>q</sup> tr(t on H<sup>q</sup>(G/B, L\_λ)).

**Problem.** For a regular element t of the maximal torus, the character of V\_λ at t is Σ over the Weyl group W of e<sup>wλ</sup>(t) / ∏<sub>α&gt;0</sub> (1 − e<sup>−wα</sup>(t)). This is the Weyl character formula.

**How the definition helps.** The higher cohomology of L\_λ vanishes by the Borel–Weil–Bott theorem, so the holomorphic Lefschetz number of t is the character of V\_λ at t. A regular t has the \|W\| isolated fixed points wB on G/B, and each is transverse (our own). At wB the Atiyah–Bott formula gives the weight of t on the fibre of L\_λ, divided by a product of factors 1 − e<sup>−wα</sup>(t) from the tangent weights (our own). Weyl's own proof used his integration formula on the group; here the work moves into the Borel–Weil–Bott vanishing theorem and the holomorphic Lefschetz formula.

**Wikipedia:** [Atiyah–Bott fixed-point theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Bott_fixed-point_theorem). It says: “A famous application of the Atiyah–Bott theorem is a simple proof of the Weyl character formula in the theory of Lie groups.”

**Sources:**

- [M. F. Atiyah and R. Bott, A Lefschetz fixed point formula for elliptic complexes II. Applications, Annals of Mathematics 88 (1968) 451–491](https://doi.org/10.2307/1970721)

### Boundary indices add by spectral flow

**Remember:** Spectral flow counts signed zero-crossings along a continuous self-adjoint Fredholm path, summing final minus initial \[0, a) ranks over pieces where a &gt; 0 avoids the spectrum.

*True by definition.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds), 58J30, 58J32. arXiv math.SP. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Spectral flow is the signed count of eigenvalues crossing zero along a continuous self-adjoint Fredholm path, computed as a sum over the pieces of a subdivision. Each piece has a cutoff a &gt; 0 that avoids the spectrum throughout it, with finite-rank spectral space for \[0,a\]. The piece contributes its final rank minus its initial rank of the spectral space for \[0,a).

**Problem.** For a continuously differentiable self-adjoint family A(t) with compact resolvent and common domain, let D = d/dt − iA(t) carry negative initial and nonnegative final spectral boundary conditions. If D is Fredholm on each subinterval, its index on \[r,t\] equals the sum of its indices on \[r,s\] and \[s,t\] for r ≤ s ≤ t.

**How the definition helps.** Spectral flow is a sum over pieces, so a subdivision containing s splits it into the flows on \[r,s\] and \[s,t\] (our own argument). Ronge proves that each boundary index equals the spectral flow under the stated hypothesis. This avoids gluing bases for the kernels and cokernels at the cut.

**Paper or page:** [Index Theory for Globally Hyperbolic Spacetimes](https://arxiv.org/abs/1910.10452v1). It says: “ind((D\|\[r,t\])ₐₚₛ) = ind((D\|\[r,s\])ₐₚₛ) + ind((D\|\[s,t\])ₐₚₛ)”

**Sources:**

- [Lennart Ronge, Index Theory for Globally Hyperbolic Spacetimes (2019)](https://arxiv.org/abs/1910.10452v1)
- [Koen van den Dungen and Lennart Ronge, The APS-index and the spectral flow (2021)](https://files.ele-math.com/articles/oam-15-87.pdf)

### Callias potentials restore Fredholmness

**Remember:** The Callias operator pairs D + iΦ and D − iΦ off-diagonally, with Φ dominating at infinity when Φ² ≥ (‖\[D, Φ\]‖ + c)I outside a compact set for c &gt; 0.

*Rules out counterexamples.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds), 58J05. arXiv math.DG, math-ph. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Let D be a Dirac operator on a complete Riemannian manifold, and Φ a self-adjoint potential whose commutator \[D, Φ\] is a bundle map. The Callias operator is the self-adjoint operator on pairs of sections with off-diagonal entries D + iΦ and D − iΦ. The potential Φ dominates at infinity if Φ² ≥ (‖\[D, Φ\]‖ + c)I outside a compact set, for some c &gt; 0.

**Problem.** If Φ dominates at infinity, the Callias operator is Fredholm. Domination everywhere makes it invertible, so in the odd symmetric case the parity index of its off-diagonal operator vanishes.

**How the definition helps.** The square of the Callias operator is D² + Φ² ± i\[D, Φ\] on the diagonal (our own). Domination makes this square at least c outside a compact set, so the operator is Fredholm (our own explanation). Domination everywhere gives the bound globally and rules out a kernel for the operator and its adjoint (our own calculation). Our own counterexample is −i d/dx on ℝ, which is elliptic but has zero in its essential spectrum.

**Paper or page:** [On the Z<sub>2</sub>-valued index of elliptic odd symmetric operators on non-compact manifolds](https://arxiv.org/abs/2403.13999v3). It says: “If the essential support of F is empty, then indτ ℬ = 0.”

**Sources:**

- [Maxim Braverman and Ahmad Reza Haj Saeedi Sadegh, On the ℤ₂-valued index of elliptic odd symmetric operators on non-compact manifolds (2024)](https://doi.org/10.1007/s40316-024-00228-5)

### Compact resolvent alone does not suffice

**Remember:** A family A(t) is uniformly bounded below when A(t) ≥ cI for one c, while d/dt − iA(t) takes initial values in the negative and final in the nonnegative spectral space.

*Rules out counterexamples.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds), 58J32. arXiv math.SP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Let A(t) be a continuously differentiable family of self-adjoint operators with compact resolvent and a common domain, on a compact interval. It is uniformly bounded below if A(t) ≥ cI for one real c and all t. The boundary operator D = d/dt − iA(t) takes initial values in the negative spectral space and final values in the nonnegative one.

**Problem.** If A is uniformly bounded below, the boundary operator D is Fredholm. Its index equals the spectral flow of A, the net number of eigenvalues crossing zero toward positive values.

**How the definition helps.** The lower bound and compact resolvent leave each A(t) only finitely many negative eigenvalues, so each negative spectral space is finite-dimensional (our own explanation). Ronge identifies the boundary index with the index of a map between these finite negative endpoint spaces and proves that it equals spectral flow. He also gives a compact-resolvent family without the lower bound whose boundary operator is not Fredholm.

**Paper or page:** [Index Theory for Globally Hyperbolic Spacetimes](https://arxiv.org/abs/1910.10452v1). It says: “If A is uniformly bounded from below and sp(A) is discrete with only finite multiplicities, Dₐₚₛ is Fredholm”

**Sources:**

- [Lennart Ronge, Index Theory for Globally Hyperbolic Spacetimes (2019)](https://arxiv.org/abs/1910.10452v1)
- [Koen van den Dungen and Lennart Ronge, The APS-index and the spectral flow (2021)](https://files.ele-math.com/articles/oam-15-87.pdf)

### Equivariant index forms pull back

**Remember:** At scale t &gt; 0, the equivariant Chern character is the even minus odd trace of exp(−Bₜ²) for the equivariant Bismut superconnection Bₜ in a Lie algebra variable.

*Makes the theorem clean to state or prove.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds), 19L10. arXiv math.DG, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let a compact Lie group G act on an even graded geometric Dirac family and preserve its data. The equivariant Chern character at scale t &gt; 0 is the even trace minus the odd trace of exp(−Bₜ²), for the equivariant Bismut superconnection Bₜ. It depends on a variable in the Lie algebra of G, for which the curvature of a connection can later be substituted (our own).

**Problem.** Every principal G-bundle with connection produces an associated family by twisting the original family by that bundle. The Chern–Weil map sends the equivariant Chern character at scale t to the associated family’s Bismut Chern character at the same scale.

**How the definition helps.** The Chern–Weil map substitutes a connection and its curvature for the Lie algebra variable. So one equivariant form gives the index form of every associated family. Wedeen proves that this substitution gives the geometric superconnection of the associated family. Our own comparison uses that the construction respects the heat operator and graded trace.

**Paper or page:** [Equivariant Chern Weil Forms and The Families Index Theorem](https://arxiv.org/abs/2208.05521v1). It says: “f<sub>S</sub><sup>\\ast</sup> \\operatorname{ch}(\\mathbb B<sup>t</sup><sub>G</sub>) = \\operatorname{ch}(\\mathbb B<sup>t</sup><sub>Q</sub>)”

**Sources:**

- [Richard Wedeen, Equivariant Chern Weil Forms and The Families Index Theorem (2022)](https://arxiv.org/abs/2208.05521v1)

### Flat twists give bordism characters

**Remember:** For equal-rank flat Hermitian bundles on a closed odd-dimensional spin manifold, the reduced eta difference is ξ(D₁) − ξ(D₂) ∈ ℝ/ℤ, where ξ = (η + dim ker)/2.

*True by definition.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds), 58J28. arXiv math.DG, math-ph. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The reduced eta invariant is ξ(D) = (η(D) + dim ker D)/2, where η(D) is the regularized count of positive minus negative eigenvalues of D. Take two flat Hermitian bundles of equal rank on a closed odd-dimensional Riemannian spin manifold, with twisted spin Dirac operators D₁ and D₂. Their reduced eta difference is ξ(D₁) − ξ(D₂) in ℝ/ℤ.

**Problem.** The reduced eta difference defines a homomorphism from spin bordism with the two specified flat bundles to ℝ/ℤ. Here a bordism must extend the spin structure and both flat connections, and addition means disjoint union.

**How the definition helps.** Equal rank and flatness give the two twisted operators the same local index density (our own). On a spin bordism the two index integrals therefore cancel, and the Atiyah–Patodi–Singer theorem makes the reduced eta difference of the boundary an integer (our own argument). Bordant manifolds therefore have the same difference in ℝ/ℤ. Disjoint union adds spectra and hence adds the differences.

**nLab:** [eta invariant](https://ncatlab.org/nlab/show/eta+invariant). It says: “as the boundary correction term for the index formula on a manifold with boundary”

**Sources:**

- [Michael F. Atiyah, Vijay K. Patodi and Isadore M. Singer, Spectral asymmetry and Riemannian Geometry. I (1975)](https://doi.org/10.1017/S0305004100049410)

### Getzler's grading makes the small-time heat supertrace the Â form

**Remember:** Getzler's grading assigns degree 1 to derivatives and Clifford actions, −1 to coordinates, and 2 to time, while the spinor supertrace picks out top Clifford degree.

*True by definition. Confidence: medium.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds), 58J35, 53C27. arXiv math.DG, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Getzler's grading gives each derivative and each Clifford multiplication degree one, each coordinate degree minus one, and time degree two. Under it a Clifford element is weighed like a differential form of the same degree. The supertrace on spinors, the trace on even spinors minus the trace on odd spinors, sees only the top-degree Clifford part.

**Problem.** Let D be a spin Dirac operator twisted by a Hermitian bundle W on a closed even-dimensional spin manifold M. As t → 0, the pointwise heat-kernel supertrace of D² tends to the top-degree part of Â(TM)·ch(W), up to powers of 2πi.

**How the definition helps.** In this grading every singular term of the small-time expansion has degree below the dimension (our own). The supertrace kills such terms, so the limit exists and is local, with no invariance theory as in Atiyah–Bott–Patodi. The rescaled limit of D² is a harmonic oscillator whose frequencies are the curvature two-forms (our own). The work moves into Mehler's formula, whose square-root determinant gives Â, and into the Lichnerowicz formula.

**Wikipedia:** [Atiyah–Singer index theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Singer_index_theorem). It says: “gave a short proof of the local index theorem for operators that are locally Dirac operators”

**Sources:**

- [E. Getzler, A short proof of the local Atiyah–Singer index theorem, Topology 25 (1986) 111–117](https://doi.org/10.1016/0040-9383(86)90008-X)

### Heat supertraces give Lefschetz numbers

**Remember:** A commuting map's Lefschetz number is its alternating cohomology trace, and its heat supertrace is the alternating trace of exp(−t(dd⁎ + d⁎d)) followed by the map.

*True by definition. Confidence: medium.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds), 58J10. arXiv math.AP, math.DG. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Lefschetz number of a map commuting with the differential of a complex is its alternating trace on cohomology. Its heat supertrace at time t is the alternating trace, over the spaces of the complex, of heat evolution followed by the map. Heat evolution multiplies each eigenspace of the Laplacian dd⁎ + d⁎d, with eigenvalue λ, by exp(−tλ).

**Problem.** On a closed manifold, let a geometric lift of a smooth map commute with a first-order elliptic complex. Its heat supertrace equals its Lefschetz number at every positive time.

**How the definition helps.** On each Laplacian eigenspace with λ &gt; 0, the identity dd⁎ + d⁎d = λ makes the complex exact (our own proof). So the alternating trace of the lift, projected back onto that eigenspace, vanishes there (our own proof). Only the harmonic forms remain, and they represent cohomology. Elliptic heat theory justifies summing these traces.

**Wikipedia:** [Atiyah–Bott fixed-point theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Bott_fixed-point_theorem). It says: “the alternating sum of its traces on each graded part of the homology of the elliptic complex.”

**Sources:**

- [M. F. Atiyah and R. Bott, A Lefschetz Fixed Point Formula for Elliptic Complexes: I (1967)](https://doi.org/10.2307/1970694)

### Nondegenerate points give finite weights

**Remember:** A fixed point x of a smooth map f is nondegenerate when I − Df is invertible on the tangent space at x, equivalently det(I − Df) ≠ 0.

*Rules out counterexamples.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds), 58J10. arXiv math.AP, math.DG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A fixed point x of a smooth map f is nondegenerate when I − Df is invertible on the tangent space at x. Equivalently, det(I − Df) is nonzero at x.

**Problem.** Suppose a geometric lift of f, which pulls sections back along f and applies bundle maps, commutes with an elliptic complex on a closed manifold. If all fixed points are nondegenerate, its alternating cohomology trace equals the sum of alternating fiber traces divided by \|det(I − Df)\| at those points.

**How the definition helps.** Nondegeneracy makes each denominator nonzero and each fixed point isolated, so compactness makes the sum finite. Our own counterexample is the identity map on a circle, where every point is fixed and every denominator vanishes. The Atiyah–Bott theorem identifies the local sum with the trace on cohomology.

**Wikipedia:** [Atiyah–Bott fixed-point theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Bott_fixed-point_theorem). It says: “the non-vanishing of this is a consequence of transversality”

**Sources:**

- [M. F. Atiyah and R. Bott, A Lefschetz Fixed Point Formula for Elliptic Complexes: I (1967)](https://doi.org/10.2307/1970694)

### Spectral cutoffs handle jumping kernels

**Remember:** Over where λ &gt; 0 avoids the spectrum, a 1\|1-Euclidean field theory's cutoff bundle collects squared-generator eigenspaces below λ, restricting the partition form.

*Rules out counterexamples.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds), 58J35. arXiv math-ph, math.AT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** Take a degree-zero 1\|1-dimensional Euclidean field theory with smooth index bundles in the sense of Berwick-Evans, and a cutoff λ &gt; 0. Its cutoff bundle collects the eigenspaces of the squared generator below λ, over the open set where λ avoids the spectrum. The cutoff partition form is the partition form of the theory restricted to this bundle.

**Problem.** On the open set where λ avoids the spectrum, the partition form minus the cutoff partition form equals the exterior derivative of a differential form. The two closed forms therefore represent the same de Rham cohomology class.

**How the definition helps.** The cutoff bundle only asks λ to avoid the spectrum, so it has locally constant rank, even where the kernel jumps. Our own example is a two-state odd supercharge with off-diagonal entries t. Its kernel jumps at t = 0, but near t = 0 its cutoff bundle is the whole two-state space. The cutoff theorem gives the discarded contribution as the exterior derivative of an eta form.

**Paper or page:** [The families analytic index for 1∣1-dimensional Euclidean field theories](https://arxiv.org/abs/2303.09207v1). It says: “The partition function of E and the partition function of the λ-cutoff theory are related by”

**Sources:**

- [Daniel Berwick-Evans, The families analytic index for 1∣1-dimensional Euclidean field theories (2023)](https://arxiv.org/abs/2303.09207v1)

### Spectral sections require zero index

**Remember:** A spectral section of a self-adjoint family is a smooth orthogonal-projection family keeping eigenvectors above R and discarding those below −R for some R &gt; 0.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds), 58J30. arXiv math.DG. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A spectral section of a self-adjoint family is a smooth family of orthogonal projections that agrees with the positive spectral projection far from zero. For some cutoff R &gt; 0 it keeps every eigenvector above R and discards every eigenvector below −R, and between −R and R it can vary.

**Problem.** Over a compact base, a smooth Dirac family on closed odd-dimensional spin fibers admits a spectral section exactly when its odd family index vanishes.

**How the definition helps.** A spectral section is one continuous global choice of the positive part of the spectrum, with freedom near zero (our own explanation). The Melrose–Piazza spectral section theorem shows that the odd family index is exactly the obstruction to that choice.

**nLab:** [spectral flow](https://ncatlab.org/nlab/show/spectral+flow). It says: “the change of spectrum of an operator as that operator continuously varies with a parameter.”

**Sources:**

- [Melrose and Piazza, Families of Dirac operators, boundaries and the b-calculus (1997)](https://math.mit.edu/~rbm/papers/fdobbc.abstract/fdobbc.abstract.html)

### The heat supertrace counts index

**Remember:** On an even-odd split space, the supertrace of an operator preserving both parts with a trace on each is the even trace minus the odd trace.

*True by definition.* MSC 58J20 (Index theory and related fixed-point theorems on manifolds). arXiv math.SP. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Split a space of sections into an even part and an odd part. The supertrace of an operator that preserves both parts, and has a trace on each, is the even trace minus the odd trace.

**Problem.** Let D be a self-adjoint Dirac operator exchanging even and odd sections on a closed Riemannian manifold. For every t &gt; 0, the supertrace of exp(−tD²) equals the index of D: the dimension of its even kernel minus that of its odd kernel.

**How the definition helps.** On each eigenspace of D² with positive eigenvalue, D² is a nonzero scalar, so D maps the even and odd parts bijectively onto each other (our own). Their heat contributions therefore cancel in the supertrace (our own). The unmatched zero eigenspaces give the difference of kernel dimensions (our own).

**Paper or page:** [Some Modifications of Getzler's Grading technique](https://arxiv.org/abs/2201.00379v1). It says: “In particular, the supertrace of the heat kernel is constant in t.”

**Sources:**

- [H. P. McKean Jr. and I. M. Singer, Curvature and the eigenvalues of the Laplacian (1967)](https://doi.org/10.4310/jdg/1214427880)
- [Peter B. Gilkey, Curvature and the eigenvalues of the Laplacian for elliptic complexes (1973)](https://doi.org/10.1016/0001-8708(73)90119-9)

### Roe's partitioned index turns coarse index theory into curvature obstructions

**Remember:** When a compact hypersurface splits a complete odd Riemannian manifold M, the partitioned index is the coarse Mayer–Vietoris boundary of D's Roe-algebra K-theory index.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58J22 (Exotic index theories on manifolds), 19K56, 53C21. arXiv math.DG, math.KT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let a compact hypersurface N split a complete odd-dimensional Riemannian manifold M with Dirac operator D into two parts. The coarse index of D is a class in the K-theory of the Roe algebra of M, an algebra that records M at large scale. The partitioned index is the image of the coarse index under the coarse Mayer–Vietoris boundary map of the splitting, an integer because N is compact.

**Problem.** With the induced Dirac operator and boundary orientation, the index of N equals the partitioned index of D. For closed spin N, a complete metric of uniformly positive scalar curvature on N × ℝ forces the spin Dirac index of N to vanish.

**How the definition helps.** The partition only extracts a number from the coarse index of the whole manifold, so the hard analysis is done once. Uniformly positive scalar curvature makes D invertible, so its coarse index and hence the partitioned index vanish (our own). Cutting N × ℝ along N gives the stated obstruction (our own).

**Paper or page:** [A partitioned manifold index theorem for noncompact hypersurfaces](https://arxiv.org/abs/2507.16591v2), [A partitioned manifold index theorem for noncompact hypersurfaces](https://arxiv.org/abs/2507.16591v2). It says: “Then Ind(D<sub>N</sub>) = Ind(D;N) after identifying both K-theory groups with ℤ.”

**Sources:**

- [J. Roe, Partitioning non-compact manifolds and the dual Toeplitz problem, in Operator Algebras and Applications, Cambridge University Press (1989)](https://doi.org/10.1017/cbo9780511662270.012)
- [P. Hochs and T. de Kok, A partitioned manifold index theorem for noncompact hypersurfaces, arXiv:2507.16591](https://arxiv.org/abs/2507.16591v2)

### Von Neumann dimension gives a finite index on infinite coverings

**Remember:** On a Galois Γ-cover, the Γ-dimension of a closed Γ-invariant L² subspace is its projection's Γ-trace, integrating the diagonal fiber trace of its kernel over one fundamental domain.

*Makes the theorem clean to state or prove.* MSC 58J22 (Exotic index theories on manifolds), 58J20. arXiv math.DG, math.OA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** For a Galois cover with deck group Γ, the Γ-dimension of a closed Γ-invariant L² subspace measures its size per fundamental domain. It is the Γ-trace of the orthogonal projection, which for a smoothing projection integrates the diagonal fiber trace of its kernel over one fundamental domain.

**Problem.** Let D be an elliptic operator on a closed manifold M, and D̃ its lift to a Galois covering M̃ with group Γ. Then the Γ-dimension of the kernel of D̃ minus that of its adjoint equals the ordinary index of D (Atiyah's L²-index theorem).

**How the definition helps.** Measuring per fundamental domain makes the Γ-dimensions of the lifted kernels finite, even when the kernels are infinite-dimensional, so their difference is a covering index (our own explanation). Atiyah’s L²-index theorem identifies this difference with the index of D downstairs.

**Wikipedia:** [Atiyah–Singer index theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Singer_index_theorem). It says: “it is possible to get a finite index using the dimension of a module over a von Neumann algebra; this index is in general real rather than integer valued.”

**Sources:**

- [M. F. Atiyah, Elliptic operators, discrete groups and von Neumann algebras, Astérisque 32–33 (1976) 43–72](https://mathscinet.ams.org/mathscinet-getitem?mr=0420729)

### Defining the Witten genus by twisted Dirac indices makes its q-expansion integral

**Remember:** The Witten genus of a closed d-dimensional spin manifold M is the q-series of Dirac indices twisted by ⊗<sub>n≥1</sub> Sym(qⁿ; T\_ℂM − d).

*True by definition.* MSC 58J26 (Elliptic genera), 58J20. arXiv math.AT, math.DG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let M be a closed spin manifold of dimension d, and write Sym(t; V) = ∑ tʲ Symʲ(V). Define the Witten genus as the q-series of Dirac indices twisted by the tensor product over n ≥ 1 of Sym(qⁿ; T\_ℂM − d). So the coefficient of qᵐ is the Dirac index twisted by an explicit virtual vector bundle Eₘ.

**Problem.** For every closed spin manifold, each coefficient of the q-expansion of its Witten genus is an integer. The constant term is the Â-genus.

**How the definition helps.** Each coefficient is the index of a Dirac operator twisted by a virtual bundle, a difference of kernel dimensions, so it is an integer. The work moves into the Atiyah–Singer index theorem, which equates each index with ⟨Â(M) ch(Eₘ), \[M\]⟩. It also moves into expanding the product over n, which turns this q-series into the characteristic series of the Witten genus (our own).

**nLab:** [(2\|1)-dimensional Euclidean field theories and tmf](https://ncatlab.org/nlab/show/%282%7C1%29-dimensional+Euclidean+field+theories+and+tmf). It says: “where a<sub>k</sub> = index(D<sub>X</sub> ⊗ E<sub>k</sub>) where E<sub>k</sub> is some explicit vector bundle over X.”

**Sources:**

- [Edward Witten, Elliptic genera and quantum field theory, Comm. Math. Phys. 109 (1987) 525–536](https://doi.org/10.1007/BF01208956)

### Eisenstein series make the Witten genus modular when p₁ vanishes

**Remember:** The Witten genus has characteristic series (z/2)/sinh(z/2) ∏<sub>n≥1</sub> (1 − qⁿ)²/((1 − qⁿeᶻ)(1 − qⁿe⁻ᶻ)), whose log is ∑<sub>k≥1</sub> 2G₂ₖ(q)z²ᵏ/(2k)!.

*True by definition.* MSC 58J26 (Elliptic genera), 11F11, 57R20. arXiv math.AT, math.NT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Witten genus is the genus with characteristic series (z/2)/sinh(z/2) times the product over n ≥ 1 of (1 − qⁿ)²/((1 − qⁿeᶻ)(1 − qⁿe⁻ᶻ)). The logarithm of this series is the sum over k ≥ 1 of 2G₂ₖ(q)z²ᵏ/(2k)!, where G₂ₖ is the Eisenstein series of weight 2k. Here a genus is a ring map from a cobordism ring, computed from a power series by the splitting principle.

**Problem.** Let M be a closed spin manifold of dimension 4m whose first Pontryagin class p₁(M) is zero in rational cohomology. Then the Witten genus of M is a modular form of weight 2m for SL₂(ℤ).

**How the definition helps.** The only Eisenstein series that is not modular is G₂. In the Eisenstein form, ⟨exp(∑ 2G₂ₖs₂ₖ/(2k)!), \[M\]⟩ with s₂ₖ = ∑ xᵢ²ᵏ in the Pontryagin roots, G₂ multiplies s₂ = p₁ = 0 (our own). Each remaining term has weight equal to half its cohomological degree, so the top part has weight 2m (our own). The work moves into the identity between the product form and the Eisenstein form, a computation with the Weierstrass sigma function (Zagier).

**Wikipedia:** [Genus of a multiplicative sequence](https://en.wikipedia.org/wiki/Genus_of_a_multiplicative_sequence). It says: “The Witten genus of a 4k dimensional compact oriented smooth spin manifold with vanishing first Pontryagin class is a modular form of weight 2k, with integral Fourier coefficients.”

**Sources:**

- [Don Zagier, Note on the Landweber–Stong elliptic genus, in Elliptic Curves and Modular Forms in Algebraic Topology, Lecture Notes in Mathematics 1326 (1988) 216–224](https://doi.org/10.1007/BFb0078047)

### Elliptic logarithms show the signature and Â-genus vanish on projective bundles

**Remember:** A genus φ of oriented manifolds has logarithm Σₙ φ(ℂP²ⁿ)u²ⁿ⁺¹/(2n+1), and is elliptic when this equals ∫₀ᵘ (1 − 2δt² + εt⁴)<sup>−1/2</sup> dt.

*True by definition. Confidence: medium.* MSC 58J26 (Elliptic genera), 57R20. arXiv math.AT, math.DG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The logarithm of a genus φ of oriented manifolds is the power series Σₙ φ(ℂP²ⁿ) u²ⁿ⁺¹/(2n+1). Call a genus elliptic when its logarithm is ∫₀ᵘ (1 − 2δt² + εt⁴)<sup>−1/2</sup> dt for constants δ and ε. Let ℂP(ξ) be the bundle of complex lines in a complex vector bundle ξ.

**Problem.** The signature and the Â-genus both vanish on ℂP(ξ) for every complex vector bundle ξ of even rank over a closed oriented manifold.

**How the definition helps.** With δ = ε = 1 the integral is ∫ dt/(1 − t²) = artanh u, the logarithm of the L-genus, which gives the signature. With δ = −1/8 and ε = 0 it is ∫ dt/√(1 + t²/4) = 2 arsinh(u/2), the logarithm of the Â-genus (our own). So both are elliptic by one integral each. The work moves into Ochanine's theorem: the elliptic genera are exactly the genera that vanish on every ℂP(ξ), for ξ of even rank over a closed oriented manifold.

**nLab:** [elliptic genus](https://ncatlab.org/nlab/show/elliptic+genus). It says: “an genus of oriented manifolds is called an elliptic genus if it vanishes on manifolds which are projective spaces of the form ℂP(ξ) for ξ an even-dimensional complex vector bundle over an oriented closed manifold.”

**Wikipedia:** [Genus of a multiplicative sequence](https://en.wikipedia.org/wiki/Genus_of_a_multiplicative_sequence). It says: “δ = ε = 1, f(z) = tanh(z). This is the L-genus.”

**Sources:**

- [Serge Ochanine, Sur les genres multiplicatifs définis par des intégrales elliptiques, Topology 26 (1987) 143–151](https://doi.org/10.1016/0040-9383(87)90055-3)

### Weighted parameters δ and ε make elliptic genera Γ₀(2) modular forms

**Remember:** The universal elliptic genus of oriented manifolds has logarithm ∫₀ᵘ (1 − 2δt² + εt⁴)<sup>−1/2</sup> dt with indeterminate δ of weight 2 and ε of weight 4.

*True by definition.* MSC 58J26 (Elliptic genera), 11F11, 57R20. arXiv math.AT, math.NT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An elliptic genus, in Ochanine's sense, is a genus of oriented manifolds with logarithm ∫₀ᵘ (1 − 2δt² + εt⁴)<sup>−1/2</sup> dt for parameters δ, ε. The universal elliptic genus keeps δ and ε as indeterminates, with δ of weight 2 and ε of weight 4.

**Problem.** Let δ and ε be the standard Γ₀(2) modular forms of weights 2 and 4, from the Jacobi quartic Y² = 1 − 2δX² + εX⁴. Then the elliptic genus of every closed oriented 4n-manifold is a modular form of weight 2n for Γ₀(2).

**How the definition helps.** The universal elliptic genus of a 4n-manifold is a homogeneous polynomial in δ and ε of weight 2n. So substituting modular forms gives a modular form at once (our own); for example, ℍP² has genus ε. The work moves into showing that the upper half plane parametrizes the Jacobi quartic, with δ and ε as Γ₀(2) forms. It also moves into matching this with the q-series of twisted signature operators of Witten and Landweber–Stong (Zagier).

**nLab:** [elliptic genus](https://ncatlab.org/nlab/show/elliptic+genus). It says: “Viewed this way the collection of all elliptic genera provides a single genus with coefficients in this ring MF•(Γ₀(2)) of modular forms”

**Sources:**

- [Serge Ochanine, Sur les genres multiplicatifs définis par des intégrales elliptiques, Topology 26 (1987) 143–151](https://doi.org/10.1016/0040-9383(87)90055-3)
- [Peter S. Landweber and Robert E. Stong, Circle actions on spin manifolds and characteristic numbers, Topology 27 (1988) 145–161](https://doi.org/10.1016/0040-9383(88)90034-1)
- [Don Zagier, Note on the Landweber–Stong elliptic genus, in Elliptic Curves and Modular Forms in Algebraic Topology, Lecture Notes in Mathematics 1326 (1988) 216–224](https://doi.org/10.1007/BFb0078047)

### A vanishing anomaly polynomial makes exponentiated eta a bordism invariant

**Remember:** The anomaly theory assigns exp(−2πiξ(Y)) with ξ = (η + dim ker)/2 to closed (n+1)-manifolds Y, and the anomaly polynomial sums the degree-(n+2) Â times Chern character.

*True by definition.* MSC 58J28 (Eta-invariants, Chern-Simons invariants), 81T50, 55N22. arXiv math-ph, hep-th. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For a system of fermions in n dimensions, the anomaly theory assigns to a closed (n+1)-manifold Y the phase exp(−2πiξ(Y)). Here ξ = (η + dim ker)/2 for the Dirac operator on Y, and η is its eta invariant. The anomaly polynomial I is the index density of degree n + 2, Â times the Chern character, summed over the fermions.

**Problem.** If the anomaly polynomial I vanishes identically, then exp(−2πiξ(Y)) does not depend on the metric or the connection, and it depends only on the bordism class of Y. It defines a homomorphism Ωᴴₙ₊₁ → U(1), where the structure H includes the background gauge fields.

**How the definition helps.** The Atiyah–Patodi–Singer theorem gives ind = ∫<sub>X</sub> I − ξ(Y) for X with boundary Y and product metric near Y. With I = 0, ξ(Y) is an integer whenever Y bounds, so the phase is 1 on boundaries (our own). The variation of ξ modulo integers is the integral of a form built from I, so it vanishes too (our own). The work sits in the APS theorem and its variation formula.

**Wikipedia:** [Anomaly (physics)](https://en.wikipedia.org/wiki/Anomaly_%28physics%29). It says: “This eta invariant is a cobordism invariant whenever the perturbative local anomalies vanish.”

**Sources:**

- [Michael F. Atiyah, V. K. Patodi and I. M. Singer, Spectral asymmetry and Riemannian geometry. I, Mathematical Proceedings of the Cambridge Philosophical Society 77 (1975) 43–69](https://doi.org/10.1017/S0305004100049410)
- [Edward Witten and Kazuya Yonekura, Anomaly inflow and the η-invariant, Memorial Volume for Shoucheng Zhang (2021) 283–352](https://doi.org/10.1142/9789811231711_0014)

### Boundary eta varies covariantly

**Remember:** On a compact odd spin manifold with collar metric, exp(2πiξ) with ξ = (η + dim ker)/2 rescales with boundary conditions, defining τ in the inverse determinant line.

*Makes the theorem clean to state or prove.* MSC 58J28 (Eta-invariants, Chern-Simons invariants). arXiv math-ph. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** On a compact odd-dimensional spin manifold with product metric near its boundary, each spectral boundary condition gives a phase exp(2πiξ). Here ξ is half the sum of the kernel dimension and the eta invariant, a regularized count of positive minus negative eigenvalues. A change of condition rescales it like a change of frame, so the intrinsic phase τ lies in the inverse determinant line of the boundary.

**Problem.** In a smooth geometric family, the covariant derivative of τ equals 2πiωτ. The one-form ω is the degree-one part of the fiber integral of Â, the curvature polynomial of the vertical tangent bundle.

**How the definition helps.** Since τ is a section of a line bundle, its derivative needs a connection that accounts for changes of frame (our own explanation). The Dai–Freed variation theorem computes that derivative for the natural Bismut–Freed connection.

**nLab:** [eta invariant](https://ncatlab.org/nlab/show/eta+invariant). It says: “In fact, this is a smooth section of the determinant line bundle as X varies.”

**Sources:**

- [Dai and Freed, η-invariants and determinant lines (1994)](https://web.math.ucsb.edu/~dai/paper/dfJMP.pdf)

### Boundary zero modes affect the index

**Remember:** The reduced eta invariant is ξ = (η + dim ker D)/2, where η evaluates at s = 0 the analytic continuation of ∑ sign(λ)\|λ\|⁻ˢ over nonzero eigenvalues of D.

*Rules out counterexamples. Confidence: medium.* MSC 58J28 (Eta-invariants, Chern-Simons invariants). arXiv math.DG. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The reduced eta invariant of the self-adjoint boundary Dirac operator D is ξ = (η + dim ker D)/2. Here η is the regularized count of positive minus negative eigenvalues of D. Precisely, η is the value at s = 0 of the analytic continuation of ∑ sign(λ)\|λ\|⁻ˢ over nonzero eigenvalues λ, with multiplicities.

**Problem.** On a compact even-dimensional spin manifold with product metric near the boundary, impose the boundary condition that excludes all nonnegative modes. The chiral Dirac index equals the integral of the Â curvature form minus ξ.

**How the definition helps.** The boundary condition excludes the zero modes, and the kernel term in ξ corrects for them (our own explanation). On a product cylinder the two signed eta contributions cancel, but together the kernel terms subtract one full cross-sectional kernel dimension. The Atiyah–Patodi–Singer index theorem proves the formula.

**nLab:** [eta invariant](https://ncatlab.org/nlab/show/eta+invariant). It says: “regularized number of positive minus negative eigenvalues of D.”

**Sources:**

- [Atiyah, Patodi and Singer, Spectral asymmetry and Riemannian Geometry. I (1975)](https://doi.org/10.1017/S0305004100049410)

### Corrected eta forms compose

**Remember:** The corrected eta class subtracts the integrated transgression between the vertical and split Â forms from the eta form, modulo exact forms and K⁰ Chern characters.

*True by definition.* MSC 58J28 (Eta-invariants, Chern-Simons invariants). arXiv math.DG. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** A composite odd-dimensional spin family has an eta form and two connections on its vertical tangent bundle, the vertical connection and the split connection. Its corrected eta class is the eta form minus the integral of the transgression form between the Â forms of the two connections. The class is taken modulo exact forms and modulo forms representing the Chern character of a K⁰ class.

**Problem.** For closed odd inner and even outer spin fibers, assume the inner Dirac operators are invertible and the composite kernels form a bundle. The corrected untwisted composite eta class equals the outer fiber integral of the inner eta form times the outer Â form.

**How the definition helps.** Subtraction absorbs the connection change, and the quotient absorbs the index class (our own explanation). Liu’s composition theorem supplies both terms before these operations. Inner invertibility removes the kernel contribution.

**Paper or page:** [Bismut-Cheeger eta form and higher spectral flow](https://arxiv.org/abs/2105.01926v2). It says: “such that modulo exact forms on B”

**Sources:**

- [Bo Liu, Bismut-Cheeger eta form and higher spectral flow](https://arxiv.org/abs/2105.01926v2)

### Determinants isolate secondary eta invariants

**Remember:** With reduced eta ξ = (η + dim ker)/2, a flat unitary bundle's rank-corrected eta invariant is the twisted reduced eta minus rank times the untwisted one.

*Makes the theorem clean to state or prove.* MSC 58J28 (Eta-invariants, Chern-Simons invariants), 57R20. arXiv math.DG, math.AT. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The reduced eta invariant of a Dirac operator is half the regularized count of positive minus negative eigenvalues, plus half the kernel dimension. For a flat unitary bundle, twist the spin Dirac operator by the bundle. The rank-corrected eta invariant of the bundle is the reduced eta invariant of the twisted operator, minus the rank times that of the untwisted operator.

**Problem.** Let the base be a closed oriented spin three-manifold with the rational homology of a sphere. Modulo integers, the second secondary Chern number of the bundle equals its rank-corrected eta invariant minus that of its determinant line.

**How the definition helps.** Rank correction cancels trivial summands, and subtracting the determinant line’s invariant cancels the first Chern class. Our own explanation applies the index comparison for this formal difference of bundles. The cited theorem identifies the remaining spectral difference with the second secondary Chern number in its sign convention.

**Paper or page:** [Classification of indecomposable reflexive modules on quotient singularities through Atiyah--Patodi--Singer theory](https://arxiv.org/abs/2504.21204). It says: “ĉᵨ,₂(\[L\]) = ξ̃ᵨ(D) − ξ̃det(ρ)(D).”

**Sources:**

- [José Antonio Arciniega Nevárez, José Luis Cisneros-Molina and Agustín Romano Velázquez, Classification of indecomposable reflexive modules on quotient singularities through Atiyah–Patodi–Singer theory (2025)](https://arxiv.org/abs/2504.21204)

### Eta measures the signature defect

**Remember:** The eta invariant η of the odd signature operator on even boundary forms is the value at s = 0 of the analytic continuation of ∑ sign(λ)/\|λ\|ˢ over nonzero eigenvalues.

*Makes the theorem clean to state or prove.* MSC 58J28 (Eta-invariants, Chern-Simons invariants). arXiv math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The eta invariant η of the odd signature operator on even-degree boundary forms measures how far its spectrum is from symmetric. It is the value at zero of the analytic continuation of ∑ sign(λ)/\|λ\|ˢ over nonzero eigenvalues, with multiplicities.

**Problem.** For a compact oriented Riemannian 4k-manifold with product metric near its boundary, the signature of its intersection form equals ∫ L − η. Here L is the Hirzebruch form computed from curvature.

**How the definition helps.** Eta packages the imbalance between positive and negative boundary eigenvalues into one number (our own explanation). The Atiyah–Patodi–Singer theorem identifies that number with the difference between the curvature integral and the signature.

**Wikipedia:** [Eta invariant](https://en.wikipedia.org/wiki/Eta_invariant). It says: “who used it to extend the Hirzebruch signature theorem to manifolds with boundary.”

**Sources:**

- [Atiyah, Patodi and Singer, Spectral asymmetry and Riemannian Geometry. I (1975), Theorem 4.14](https://doi.org/10.1017/S0305004100049410)

### Eta phases sew along determinant lines

**Remember:** The Dai–Freed phase of an odd spin manifold with collar lies in the boundary chiral Dirac's dual determinant line, equaling exp(πi(η(Dₜ) + dim ker Dₜ)) in boundary frame T.

*Makes the theorem clean to state or prove.* MSC 58J28 (Eta-invariants, Chern-Simons invariants), 58J52. arXiv math.DG, math-ph. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The Dai–Freed phase of a compact odd-dimensional spin manifold with product collar lies in the dual determinant line of its boundary chiral Dirac operator. An admissible unitary spectral boundary condition T gives a frame of this line and a self-adjoint Dirac operator Dₜ. In this frame the phase is exp(πi(η(Dₜ) + dim ker Dₜ)), where η is the eta invariant, a regularized count of positive minus negative eigenvalues.

**Problem.** Cut a closed odd-dimensional Riemannian spin manifold along a separating hypersurface with product metric near the cut. The Dai–Freed phases of the two pieces lie in dual lines, and their pairing is the phase of the closed manifold.

**How the definition helps.** The two pieces give elements of dual lines, so they pair to a number without a choice of basis. Two scalar eta computations would instead need compatible boundary choices (our own comparison). Dai and Freed prove that the line element is independent of those choices and that the pairing gives the uncut phase.

**nLab:** [eta invariant](https://ncatlab.org/nlab/show/eta+invariant). It says: “These sections, given by the exponentiated eta invariant, satisfy the sewing law.”

**Sources:**

- [Xianzhe Dai and Daniel S. Freed, η-invariants and determinant lines (1994)](https://doi.org/10.1063/1.530747)

### Eta winding counts spectral flow

**Remember:** The eta phase of a self-adjoint Dirac operator is exp(2πiξ), with ξ half the regularized signed eigenvalue count plus half the kernel dimension.

*True by definition. Confidence: medium.* MSC 58J28 (Eta-invariants, Chern-Simons invariants). arXiv math.DG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The eta phase of a self-adjoint Dirac operator is exp(2πiξ), where ξ is half the regularized signed eigenvalue count plus half the kernel dimension.

**Problem.** For a smooth loop of such operators on a closed odd-dimensional manifold with only simple transverse crossings, the phase winding equals minus the spectral flow. Spectral flow counts upward zero crossings positively and downward crossings negatively.

**How the definition helps.** An eigenvalue crossing zero changes ξ by an integer, so the phase stays continuous and its winding counts the jumps (our own explanation). Each upward crossing raises ξ by one, so a continuous real lift subtracts one there. The endpoint spectra agree, leaving minus the total signed crossing count as the change in the lift.

**nLab:** [spectral flow](https://ncatlab.org/nlab/show/spectral+flow). It says: “the change of spectrum of an operator as that operator continuously varies with a parameter.”

**Paper or page:** [Bismut-Cheeger eta form and higher spectral flow](https://arxiv.org/abs/2105.01926v2). It says: “is the spectral flow between D₀ and D₁.”

**Sources:**

- [Bo Liu, Bismut-Cheeger eta form and higher spectral flow](https://arxiv.org/abs/2105.01926v2)

### Free symmetries simplify eta variation

**Remember:** For an isometry h with a commuting spin lift on a closed odd spin manifold, the equivariant eta invariant continues ∑ sign(λ)\|λ\|⁻ˢ tr(h\|Eλ) to s = 0.

*Makes the theorem clean to state or prove.* MSC 58J28 (Eta-invariants, Chern-Simons invariants), 58J20. arXiv math.DG, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The equivariant eta invariant at an isometry h weights the sign of each eigenvalue by the trace of h on its eigenspace. It is the value at zero of the analytic continuation of ∑ sign(λ)\|λ\|⁻ˢ tr(h\|Eλ) over distinct nonzero eigenvalues λ with eigenspaces Eλ. Here h acts through a spin lift commuting with the spin Dirac operator of a closed odd-dimensional Riemannian spin manifold.

**Problem.** Suppose a finite group acts freely with a chosen spin lift. For every nonidentity element h, its equivariant eta invariant stays constant along every smooth path of invariant metrics with positive scalar curvature.

**How the definition helps.** Inserting h restricts the local variation formula to the points fixed by h, and a free action leaves none. Our own argument uses the spinor square formula to exclude zero eigenvalues throughout the path, so there are no jumps. The analytic work lies in the equivariant variation formula.

**Paper or page:** [Equivariant Spectral Flow for Families of Dirac-type Operators](https://arxiv.org/abs/2403.00575v3). It says: “assume moreover that G acts freely on M and h ≠ e. Then, we have ηₕ(D₀) = ηₕ(D₁).”

**Sources:**

- [Peter Hochs and Aquerman Yanes, Equivariant spectral flow for families of Dirac-type operators (2025)](https://doi.org/10.2140/akt.2025.10.189)

### Grading makes eta forms subtract

**Remember:** The graded eta form of a twisting bundle E = E⁺ ⊕ E⁻ with grading-preserving connection uses the signed trace: the trace on E⁺ minus the trace on E⁻.

*True by definition.* MSC 58J28 (Eta-invariants, Chern-Simons invariants), 19L50. arXiv math.DG, math.KT. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** A graded twisting bundle E = E⁺ ⊕ E⁻ has a connection that preserves both parts. Its graded eta form is the eta form computed with the signed trace, the trace on E⁺ minus the trace on E⁻.

**Problem.** For closed even-dimensional Spinᶜ fibers with compatible metrics and connections, the graded eta form equals η(E⁺) − η(E⁻), modulo exact forms. The finite bundles representing the two indices combine with the second grading reversed.

**How the definition helps.** Reversing the grading swaps the two parts, so it changes the sign of every signed trace. The graded eta form splits into the E⁺ term plus the E⁻ term with grading reversed, and reversal changes its sign (our own). Ho constructs compatible finite-dimensional representatives so the two terms split before integration.

**Paper or page:** [An extended variational formula for the Bismut-Cheeger eta form and its applications](https://arxiv.org/abs/2209.00502). It says: “denotes the ℤ₂-graded complex vector bundle with the opposite grading of”

**Sources:**

- [Man-Ho Ho, An extended variational formula for the Bismut-Cheeger eta form and its applications, Theorem 1.2](https://arxiv.org/abs/2209.00502)

### Odd indices over points record eta

**Remember:** The reduced eta class of a self-adjoint Spinᶜ Dirac operator D on a closed odd manifold is (η(D) + dim ker D)/2 mod ℤ, with η(D) the regularized signed eigenvalue count.

*Makes the theorem clean to state or prove.* MSC 58J28 (Eta-invariants, Chern-Simons invariants), 19L50. arXiv math.DG, math.KT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The reduced eta class of a self-adjoint Spinᶜ Dirac operator D on a closed odd-dimensional manifold is (η(D) + dim ker D)/2 modulo integers. Here η(D) is its eta invariant, the regularized number of positive minus negative eigenvalues.

**Problem.** On a closed odd-dimensional Riemannian Spinᶜ manifold, the differential index of a Hermitian bundle with unitary connection is its reduced eta class. Here the Dirac operator is twisted by the bundle and uses the chosen Spinᶜ connection, and the input has zero auxiliary form.

**How the definition helps.** The differential index has a target that keeps the fractional part of a spectral invariant, which is what the reduced eta class records (our own). Freed and Lott identify it by computing parallel transport around an extra circle and taking a limit that stretches the base metric.

**nLab:** [fiber integration in differential K-theory](https://ncatlab.org/nlab/show/fiber+integration+in+differential+K-theory). It says: “The special case of fiber integration in differential cohomology for the case of differential K-theory.”

**Wikipedia:** [Eta invariant](https://en.wikipedia.org/wiki/Eta_invariant). It says: “the eta invariant of a self-adjoint elliptic differential operator on a compact manifold is formally the number of positive eigenvalues minus the number of negative eigenvalues.”

**Sources:**

- [Daniel S. Freed and John Lott, An index theorem in differential K-theory (2010), Corollary 9.39](https://math.berkeley.edu/~lott/gt-2010-14-021p.pdf)

### Quotients remove eta perturbation dependence

**Remember:** Invertible smoothing perturbations make a Dirac family invertible via smooth-kernel additions, and the eta class identifies eta forms differing by a closed odd K¹ Chern character.

*True by definition.* MSC 58J28 (Eta-invariants, Chern-Simons invariants). arXiv math.DG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** An invertible smoothing perturbation of a Dirac family adds a family of operators with smooth kernels that makes every operator invertible. Each such perturbation gives an eta form. The eta class identifies two such forms when their difference is closed and represents the odd Chern character of a K¹ class.

**Problem.** For a closed even-dimensional geometric Dirac family with fixed geometry and zero family index, every admissible invertible smoothing perturbation gives the same eta class.

**How the definition helps.** Two perturbations differ by their higher spectral flow, a K¹ class that compares them. Liu’s variation formula gives the change of eta form, modulo exact forms, as the Chern character of this class. The quotient discards exactly this change (our own explanation).

**Paper or page:** [Bismut-Cheeger eta form and higher spectral flow](https://arxiv.org/abs/2105.01926v2). It says: “For any g ∈ G, modulo exact forms on B, we have”

**Sources:**

- [Bo Liu, Bismut-Cheeger eta form and higher spectral flow](https://arxiv.org/abs/2105.01926v2)

### Reduced eta stays smooth

**Remember:** The reduced eta invariant of the spin Dirac operator D on a closed odd spin manifold is ξ = (η + dim ker D)/2 ∈ ℝ/ℤ, where η is the regularized signed eigenvalue count.

*Rules out counterexamples.* MSC 58J28 (Eta-invariants, Chern-Simons invariants), 58J20. arXiv math.DG, math-ph. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The reduced eta invariant of the spin Dirac operator D on a closed odd-dimensional Riemannian spin manifold is ξ = (η + dim ker D)/2 in ℝ/ℤ. Here η counts positive minus negative eigenvalues of D, by analytic continuation.

**Problem.** For a smooth family of such Dirac operators, exp(2πiξ) is smooth even where the kernel changes dimension.

**How the definition helps.** The kernel term makes a zero eigenvalue count as ½, like a positive one, so a crossing changes ξ only by an integer (our own). So each small eigenmode contributes the factor −1 to the phase whether its eigenvalue is negative, zero or positive (our own calculation). Without the kernel term a zero mode would contribute 1 instead, as for the twisted circle operators −i d/dx + a. A local spectral cutoff separates these finitely many modes, and the cutoff eta smoothness theorem handles the rest.

**nLab:** [eta invariant](https://ncatlab.org/nlab/show/eta+invariant). It says: “In fact, this is a smooth section of the determinant line bundle as X varies.”

**Sources:**

- [Xianzhe Dai and Daniel S. Freed, η-invariants and determinant lines (1994)](https://doi.org/10.1063/1.530747)

### Reducing eta removes spectral flow

**Remember:** The reduced eta invariant of a self-adjoint Dirac operator D is ξ = (η + dim ker D)/2 modulo ℤ, where η is the regularized positive minus negative eigenvalue count.

*True by definition.* MSC 58J28 (Eta-invariants, Chern-Simons invariants). arXiv math.DG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The reduced eta invariant of a self-adjoint Dirac operator D is ξ = (η + dim ker D)/2 modulo integers. Here η is the regularized count of positive minus negative eigenvalues of D.

**Problem.** Along a smooth path of metrics and unitary connections on a closed odd-dimensional spin manifold, the change in ξ equals the cylinder integral modulo integers. The integrand is the product of the Â and Chern character forms computed from curvature, using product data near both ends.

**How the definition helps.** As a real number, ξ jumps by an integer each time an eigenvalue crosses zero (our own). Reduction modulo integers discards these jumps, whose signed count is the spectral flow (our own explanation). The Atiyah–Patodi–Singer variation formula identifies the remaining change with the curvature integral.

**Paper or page:** [Bismut-Cheeger eta form and higher spectral flow](https://arxiv.org/abs/2105.01926v2). It says: “The difference of two reduced eta invariants”

**Sources:**

- [Bo Liu, Bismut-Cheeger eta form and higher spectral flow](https://arxiv.org/abs/2105.01926v2)

### Tamed families represent eta form classes

**Remember:** A geometric cycle pairs a Dirac family with a form modulo exact forms, and two cycles pair when a smoothing taming of their difference has eta form matching the form difference.

*True by definition.* MSC 58J28 (Eta-invariants, Chern-Simons invariants), 19L50. arXiv math.DG, math.KT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A geometric cycle consists of a family of Dirac operators and a differential form modulo exact forms. A taming adds smoothing operators to make the family invertible, and its eta form measures the resulting spectral asymmetry. Two cycles pair when a taming of their difference has eta form equal to the difference of their forms.

**Problem.** A tamed family with zero auxiliary form equals the empty family with auxiliary form −η in differential K-theory. Here η denotes the chosen taming’s eta form.

**How the definition helps.** Apply the pairing rule to the tamed family and the empty family: the required difference of forms is exactly the eta form of the given taming (our own). The work lies in proving that the relation generated by pairing models differential K-theory.

**nLab:** [differential K-theory](https://ncatlab.org/nlab/show/differential+K-theory). It says: “a differential-geometric cocycle model of differential K-theory where cocycles are given by smooth families of Dirac operators.”

**Sources:**

- [Ulrich Bunke and Thomas Schick, Smooth K-theory (2009), Definitions 2.7 and 2.10 and equation (6)](https://www.numdam.org/item/AST_2009__328__45_0.pdf)

### Half spectral flow retains parity

**Remember:** Half spectral flow of a τ-symmetric 2π-periodic self-adjoint family is the signed count of zero crossings from t = 0 to π, mod 2.

*Makes the theorem clean to state or prove.* MSC 58J30 (Spectral flows), 58J20. arXiv math.DG, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let A(t) be a 2π-periodic smooth family of self-adjoint operators with compact resolvent and common domain, with A(0) and A(π) invertible. Assume an antiunitary τ with τ² = −I preserves the domain and satisfies τA(t)τ⁻¹ = A(−t). Half spectral flow is the signed count of eigenvalues crossing zero from t = 0 to t = π, reduced modulo two.

**Problem.** The complex dimension of the kernel of d/dt + A(t) on periodic sections equals the half spectral flow modulo two.

**How the definition helps.** The symmetry τA(t)τ⁻¹ = A(−t) makes the second half of the loop mirror the first (our own). So each upward crossing on one half has a downward partner on the other half, and the full signed count vanishes (our own explanation). The first half still keeps a parity. The index theorem identifies this parity with that of the periodic kernel.

**Paper or page:** [The Z<sub>2</sub>-valued spectral flow of a symmetric family of Toeplitz operators](https://arxiv.org/abs/2409.15534v3). It says: “is equal to the half-spectral flow”

**Sources:**

- [Maxim Braverman and Ahmad Reza Haj Saeedi Sadegh, The ℤ₂-valued spectral flow of a symmetric family of Toeplitz operators (2026)](https://doi.org/10.4171/jst/605)

### Higher spectral flow telescopes

**Remember:** A spectral section keeps modes above R and kills those below −R, and higher spectral flow is \[Q₁ − P₁\] − \[Q₀ − P₀\] against a continuous reference P.

*True by definition.* MSC 58J30 (Spectral flows), 58J20. arXiv math.DG, math-ph. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** A spectral section of a self-adjoint family is a family of projections that keeps all eigenvectors above some R &gt; 0 and kills all below −R. Along a path of self-adjoint elliptic families over a compact base, fix endpoint spectral sections Q₀, Q₁ and a continuous reference spectral section P. The higher spectral flow is \[Q₁ − P₁\] − \[Q₀ − P₀\], where each bracket is a class that compares two projections on finitely many low modes.

**Problem.** Suppose two paths share their middle endpoint section and a reference section along their concatenation. Then the higher spectral flow of the concatenation is the sum of their higher spectral flows.

**How the definition helps.** In the concatenation the middle bracket appears once with each sign, because both paths use the same endpoint and reference sections there, so it cancels (our own calculation). This replaces following individual eigenvalues across the parameter space. The work lies in constructing spectral sections and proving independence of the reference.

**Paper or page:** [Equivariant Toeplitz index theory on odd-dimensional manifolds with boundary](https://arxiv.org/abs/2101.00193v3). It says: “The H-equivariant higher spectral flow of the pairs (D₀,Q₀) and (D₁,Q₁) can also be computed via an equivariant generalised total spectral section”

**Sources:**

- [Johnny Lim and Hang Wang, Equivariant Toeplitz index theory on odd-dimensional manifolds with boundary (2022)](https://doi.org/10.1007/s00209-022-03091-8)

### Nonzero spectral flow prevents taming

**Remember:** A taming of a Dirac family A is a smooth self-adjoint smoothing family Q making every Aₓ + Qₓ invertible; spectral flow counts signed zero crossings.

*Rules out counterexamples.* MSC 58J30 (Spectral flows), 19L50. arXiv math.DG, math.KT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A taming of a smooth self-adjoint Dirac family A is a smooth self-adjoint smoothing family Q such that every operator Aₓ + Qₓ is invertible. The spectral flow of a loop of self-adjoint operators is the signed number of eigenvalues that cross zero around the loop.

**Problem.** A smooth loop of Dirac operators on closed odd-dimensional fibers with nonzero spectral flow admits no taming.

**How the definition helps.** A tamed loop has no zero crossings, so its spectral flow is zero, and adding the perturbations continuously preserves spectral flow (our own). For example, take the circle Dirac operators with eigenvalues n + t, for integers n. As t goes from 0 to 1 they form a loop, by shifting eigenvectors, with spectral flow one.

**nLab:** [differential K-theory](https://ncatlab.org/nlab/show/differential+K-theory). It says: “a differential-geometric cocycle model of differential K-theory where cocycles are given by smooth families of Dirac operators.”

**Sources:**

- [Ulrich Bunke and Thomas Schick, Smooth K-theory (2009), Section 2.2.2](https://www.numdam.org/item/AST_2009__328__45_0.pdf)

### Spectral flow adds across joins

**Remember:** Spectral flow counts signed zero crossings along a self-adjoint Fredholm path by summing local rank changes of spectral projections onto \[0, a).

*True by definition.* MSC 58J30 (Spectral flows). arXiv math.SP, math.FA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Spectral flow is the signed count of eigenvalues crossing zero along a norm-continuous path of bounded self-adjoint Fredholm operators. Subdivide the path so that each piece has a cutoff a &gt; 0 with ±a outside the spectrum and finite-rank spectral projection onto \[−a,a\] throughout. Spectral flow is the sum, over pieces, of the final rank minus the initial rank of the projection onto \[0,a).

**Problem.** Spectral flow along two joined paths is the sum of their spectral flows.

**How the definition helps.** Spectral flow is already a sum over pieces, so a subdivision containing the join splits it into the two flows (our own). The work lies in proving that local cutoffs exist and that the sum does not depend on them (our own).

**nLab:** [spectral flow](https://ncatlab.org/nlab/show/spectral+flow). It says: “by spectral flow one refers to the change of spectrum of an operator as that operator continuously varies with a parameter.”

**Sources:**

- [John Phillips, Self-Adjoint Fredholm Operators and Spectral Flow (1996)](https://doi.org/10.4153/CMB-1996-054-4)

### Heat kernels descend by periodization

**Remember:** Periodization sums a Lie-group kernel over lattice translates of the source point, while a Rockland operator is injective in all nontrivial irreducible unitary representations.

*True by definition.* MSC 58J35 (Heat and other parabolic equation methods for PDEs on manifolds). arXiv math.SP, math.DG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A lattice in a Lie group is a discrete subgroup, here one with compact quotient. The periodization of a kernel on the group is the kernel on the quotient that sums it over all lattice translates of the source point. A Rockland operator on a graded nilpotent Lie group is a left-invariant homogeneous differential operator that is injective in every nontrivial irreducible unitary representation.

**Problem.** On a graded nilpotent Lie group, a positive Rockland operator of positive degree has a smooth heat kernel. On a compact lattice quotient, the heat kernel of the operator is the periodization of this kernel.

**How the definition helps.** Heat flow on the quotient lifts a function to a periodic function on the group, applies the heat operator there, and reads off the result. Because the lift is periodic, the convolution with the group kernel splits into integrals over lattice translates of one fundamental domain (our own derivation). Heat-kernel theory for positive Rockland operators gives a smooth, rapidly decreasing kernel at each positive time. Rapid decay permits summation, and uniqueness identifies the resulting kernel downstairs.

**Paper or page:** [Asymptotics and zeta functions on compact nilmanifolds](https://arxiv.org/abs/2112.01246). It says: “Kₜ(ẋ,ẏ) = ∑<sub>γ ∈ Γ</sub> pₜ(y⁻¹γx),”

**Sources:**

- [Veronique Fischer, Asymptotics and zeta functions on compact nilmanifolds](https://arxiv.org/abs/2112.01246)

### Stochastic completeness rules out unprescribed heat

**Remember:** A Riemannian manifold is stochastically complete when its minimal heat evolution preserves the constant function 1, losing no heat to infinity.

*Rules out counterexamples.* MSC 58J35 (Heat and other parabolic equation methods for PDEs on manifolds). arXiv math.DG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A Riemannian manifold is stochastically complete when no heat is lost to infinity. That is, the minimal heat evolution, the limit of heat flow on expanding bounded regions with boundary temperature zero, preserves the constant function one.

**Problem.** Take a smooth, connected, noncompact Riemannian manifold without boundary whose negative Laplacian is subcritical, meaning it admits a positive Green function. Stochastic completeness holds exactly when every bounded classical heat solution with zero initial data vanishes on every finite time interval.

**How the definition helps.** One minus the minimal evolution of one is the lost heat, a bounded solution with zero initial data. Conversely, comparison on bounded regions bounds any such solution by its supremum times this loss (our own explanation). On the open half-line the missing endpoint absorbs heat, with loss erfc(x/(2√t)), where erfc is the complementary error function (our own example).

**Paper or page:** [Stochastic completeness and L¹-Liouville property for second-order elliptic operators](https://arxiv.org/abs/2203.06493v1). It says: “has a bounded solution in M × (0, T), then necessarily v = 0.”

**Sources:**

- [Debdip Ganguly, Yehuda Pinchover, and Prasun Roychowdhury, Stochastic completeness and L¹-Liouville property for second-order elliptic operators](https://arxiv.org/abs/2203.06493v1)

### Twisted heat decays without fixed points

**Remember:** The twisted heat trace of an isometry g is the trace of heat flow followed by g, obtained by integrating the heat kernel Kₜ(gx, x) over x.

*True by definition. Confidence: medium.* MSC 58J35 (Heat and other parabolic equation methods for PDEs on manifolds). arXiv math.SP, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The twisted heat trace of an isometry g is the trace of heat flow followed by composition with g. It integrates the heat kernel Kₜ(gx,x) over x, so it only samples the kernel at pairs of points that g joins.

**Problem.** For a fixed-point-free isometry of a closed Riemannian manifold, the twisted scalar heat trace decays faster than every positive power of time near zero.

**How the definition helps.** With no fixed points on a compact manifold, the distance from gx to x has a positive minimum. Our own argument applies the small-time Gaussian bound on the heat kernel at that distance. Integrating this bound gives decay faster than every power of t.

**nLab:** [heat kernel](https://ncatlab.org/nlab/show/heat+kernel). It says: “the kernel of an integral operator representing the heat operator”

**Sources:**

- [Harold Donnelly, Spectrum and the Fixed Point Sets of Isometries. I (1976)](https://doi.org/10.1007/BF01436198)

### Bolker injectivity blocks mirror artifacts

**Remember:** A generalized Radon transform satisfies the Bolker condition when its canonical relation projects injectively with injective derivative onto data frequencies.

*Rules out counterexamples. Confidence: medium.* MSC 58J40 (Pseudodifferential and Fourier integral operators on manifolds). arXiv math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A generalized Radon transform, which integrates over a smooth family of surfaces, satisfies the Bolker condition when each data frequency comes from only one object frequency. Precisely, the projection from its canonical relation, which pairs object frequencies with the data frequencies they produce, onto data frequencies is one-to-one with injective derivative.

**Problem.** For a smoothly localized, properly supported generalized Radon transform satisfying the Bolker condition, the transform followed by its adjoint is pseudodifferential.

**How the definition helps.** The adjoint sends each data frequency back to the object frequencies that produced it, so injectivity pairs each object frequency only with itself (our own argument). The derivative condition makes the composed relation smooth, and the Fourier integral composition theorem shows the operator is pseudodifferential. Circles centred on a line fail the condition, because reflected points produce identical measurements.

**Paper or page:** [Ellipsoidal and hyperbolic Radon transforms; microlocal properties and injectivity](https://arxiv.org/abs/2212.00243v1). It says: “is an FIO satisfying the Bolker condition if D is disjoint from every tangent plane to S.”

**Sources:**

- [James W. Webber, Sean Holman and Eric Todd Quinto, Ellipsoidal and hyperbolic Radon transforms; microlocal properties and injectivity (2023)](https://doi.org/10.1016/j.jfa.2023.110056)

### Eigenlines detect failed diagonalization

**Remember:** For a simple eigenvalue of a Hermitian leading symbol, the eigenline bundle collects its one-dimensional complex eigenspaces over all nonzero covectors.

*Makes the theorem clean to state or prove.* MSC 58J40 (Pseudodifferential and Fourier integral operators on manifolds). arXiv math.AP, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Hermitian leading symbol is a matrix of highest-order frequency terms, depending on a nonzero covector, that equals its conjugate transpose. Suppose one of its eigenvalues is simple at every nonzero covector. The eigenline bundle of that eigenvalue collects its one-dimensional complex eigenspaces over all nonzero covectors.

**Problem.** A smooth global unit eigenvector exists exactly when the eigenline bundle has zero first Chern class, the integer cohomology class classifying complex line bundles.

**How the definition helps.** A smooth global unit eigenvector is a nowhere-zero section of the eigenline bundle (our own). A nowhere-zero section makes a line bundle trivial, so a global unit eigenvector exists exactly when the eigenline bundle is trivial (our own explanation). The classification theorem for complex line bundles turns triviality into vanishing of the first Chern class.

**Paper or page:** [Topological obstructions to the diagonalisation of pseudodifferential systems](https://arxiv.org/abs/2203.16957v3). It says: “the Euler class e ∈ H²(ℂPᵐ⁻¹) of the circle bundle”

**Sources:**

- [Matteo Capoferri, Grigori Rozenblum, Nikolai Saveliev and Dmitri Vassiliev, Topological obstructions to the diagonalisation of pseudodifferential systems (2022)](https://doi.org/10.1090/bproc/147)

### Invertibility at infinity prevents escape

**Remember:** On a manifold with cylindrical ends, an operator is fully elliptic when its leading symbol is invertible off zero and its limit operators are Sobolev-invertible.

*Rules out counterexamples.* MSC 58J40 (Pseudodifferential and Fourier integral operators on manifolds). arXiv math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** On a manifold with straight cylindrical ends, the limit operator of an operator is its model far along each end, obtained by translation. The operator is fully elliptic when two tests pass. Its leading frequency symbol is invertible in every nonzero direction, and its limit operator is invertible between the corresponding Sobolev spaces.

**Problem.** Consider a classical operator invariant under translations far down each straight cylindrical end, up to a rapidly decaying smoothing remainder. With compact core and cross sections, it is Fredholm between the corresponding Sobolev spaces exactly when fully elliptic.

**How the definition helps.** The limit operator tests sequences that move down the cylinder and escape every compact set, which the symbol cannot see. In our own example, slowly varying functions along an infinite cylinder defeat the Laplacian despite its invertible leading symbol. The inverse construction uses both tests to obtain closed range and finite-dimensional kernel and cokernel.

**Paper or page:** [Layer potentials and essentially translation invariant pseudodifferential operators on manifolds with cylindrical ends](https://arxiv.org/abs/2308.06308v3). It says: “is Fredholm if, and only, if”

**Sources:**

- [Mirela Kohr, Victor Nistor and Wolfgang L. Wendland, Layer potentials and essentially translation invariant pseudodifferential operators on manifolds with cylindrical ends (2023)](https://arxiv.org/abs/2308.06308v3)

### Noninteger orders avoid trace ambiguity

**Remember:** The canonical trace density integrates a scalar symbol over a growing frequency ball with Fourier normalization and multiplies the constant term by the volume density.

*Rules out counterexamples.* MSC 58J40 (Pseudodifferential and Fourier integral operators on manifolds). arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The canonical trace density of a classical scalar pseudodifferential operator is defined in a coordinate chart from its symbol. Integrate the symbol over a frequency ball, with the Fourier normalization, and keep the constant term as the radius grows. Then multiply by the coordinate volume density.

**Problem.** For an operator of noninteger real order on a closed manifold, the canonical trace densities of different coordinate charts agree. Below order minus the dimension, their integral equals the ordinary operator trace.

**How the definition helps.** Noninteger order excludes a homogeneous symbol term of degree minus the dimension, the only degree that adds a logarithm of the radius (our own). Such a logarithm would change the constant term under rescaling (our own explanation), and the coordinate-change theorem handles general chart changes. At sufficiently low order the frequency integral converges.

**Paper or page:** [A groupoid approach to the Wodzicki residue and the Kontsevich-Vishik trace](https://arxiv.org/abs/2312.10415v2). It says: “the Kontsevich-Vishik density of u₁ at x ∈ M is equal to Ψᵤ(x,1).”

**Sources:**

- [Maxim Kontsevich and Simeon Vishik, Determinants of elliptic pseudo-differential operators (1994)](https://www.ihes.fr/~maxim/TEXTS/determinants_elliptic_11.pdf)

### Representation-valued symbols turn maximal hypoellipticity into an injectivity test

**Remember:** For an operator built from bracket-spanning vector fields, its principal symbol at x gives an operator for each irreducible unitary representation of a local nilpotent Lie group.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58J40 (Pseudodifferential and Fourier integral operators on manifolds), 35H20, 35R03. arXiv math.AP, math.DG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Take vector fields whose iterated brackets span every tangent space, and a differential operator D built from them. The principal symbol σ̃(D, x, π) of D at x is an operator, one for each π in a set of representations attached to x. These π are irreducible unitary representations of nilpotent Lie groups that model the fields near x.

**Problem.** D is maximally hypoelliptic if and only if σ̃(D, x, π) is injective on smooth vectors for every x and every nontrivial π. Maximal hypoellipticity means that Du ∈ H̃ˢ forces u ∈ H̃ˢ⁺ᵏ, in Sobolev spaces adapted to the fields, where k is the order of D.

**How the definition helps.** With this symbol, the theorem takes the elliptic form, where an invertible principal symbol gives regularity and a Fredholm operator (our own). The work went into building a pseudodifferential calculus whose principal symbols are these representation families (our own). The equivalence was conjectured by Helffer and Nourrigat, and the quoted paper proves it.

**Paper or page:** [A pseudodifferential calculus for maximally hypoelliptic operators and the Helffer-Nourrigat conjecture](https://arxiv.org/abs/2201.12060v2). It says: “For every x∈M and π∈𝒯\*ₓℱ∖{0}, σ̃(D,x,π) is injective on C∞(π). For every (or for some) s∈ℝ, and every distribution u on M, Du∈H̃ˢ(M) implies u∈H̃ˢ⁺ᵏ(M).”

**Sources:**

- [A pseudodifferential calculus for maximally hypoelliptic operators and the Helffer-Nourrigat conjecture, arXiv:2201.12060v2](https://arxiv.org/abs/2201.12060v2)

### Spectral and heat-kernel fractional Laplacians differ only through lost heat mass

**Remember:** A manifold M is stochastically complete when its minimal heat kernel satisfies ∫<sub>M</sub> pₜ(x, y) dvol(y) = 1; otherwise the mass loss at (x, t) is 1 minus that integral.

*True by definition. Confidence: medium.* MSC 58J40 (Pseudodifferential and Fourier integral operators on manifolds), 35R11, 58J35. arXiv math.AP, math.DG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A Riemannian manifold M is stochastically complete if its minimal heat kernel conserves heat: ∫<sub>M</sub> pₜ(x,y) dvol(y) = 1 for every x ∈ M and t &gt; 0. The mass loss at x and time t is the heat that has escaped, one minus this integral.

**Problem.** On a complete Riemannian manifold, take the spectral and heat-kernel formulas for a fractional or logarithmic Laplacian of f, where both converge. They differ at x by f(x) times a weighted time integral of the mass loss, so they agree on a stochastically complete manifold.

**How the definition helps.** At each time t, f(x) − exp(tΔ)f(x) equals ∫<sub>M</sub> pₜ(x,y)(f(x) − f(y)) dvol(y) plus f(x) times the mass loss (our own calculation). Both formulas integrate these quantities against the same weight in t, so they differ by f(x) times the weighted integral of the mass loss. This is zero when heat is conserved.

**Paper or page:** [Logarithmic Laplacian on General Riemannian Manifolds](https://arxiv.org/abs/2506.19311v1). It says: “We further compare spectral versus heat kernel definitions of both fractional and logarithmic Laplacians, showing that their discrepancy is governed by the mass loss function and hence by stochastic completeness.”

**Sources:**

- [Rui Chen, Logarithmic Laplacian on General Riemannian Manifolds, arXiv:2506.19311v1 (2025)](https://arxiv.org/abs/2506.19311v1)

### The residue measures failed scaling

**Remember:** For an order −d tangent-groupoid kernel 𝕜 extending a classical kernel, the scaling defect under groupoid dilation αₛ is the smooth density sᵈ(αₛ)∗𝕜 − 𝕜.

*True by definition.* MSC 58J40 (Pseudodifferential and Fourier integral operators on manifolds). arXiv math.AP, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let 𝕜 be an essentially homogeneous tangent-groupoid kernel of order −d that extends a classical operator kernel on a d-dimensional manifold. Dilation by s &gt; 0 fixes 𝕜 up to a smooth density, the scaling defect sᵈ(αₛ)∗𝕜 − 𝕜, where (αₛ)∗ is pushforward by groupoid dilation.

**Problem.** At each zero tangent vector, the scaling defect divided by the logarithm of the positive dilation factor gives the Wodzicki residue density. The dilation factor must differ from one.

**How the definition helps.** At a fixed zero vector, the defects of successive dilations add (our own explanation). By continuity, the defect is then a constant multiple of log s. The identification theorem equates that constant with the usual frequency integral of the degree −d symbol.

**Paper or page:** [A groupoid approach to the Wodzicki residue](https://arxiv.org/abs/2303.15787v2). It says: “Resₓᵂ(P) = 1/log(s) (sᵈ αₛ\*𝕜 − 𝕜)\|(x,0,0)”

**Sources:**

- [Nathan Couchet and Robert Yuncken, A groupoid approach to the Wodzicki residue (2024)](https://doi.org/10.1016/j.jfa.2023.110268)

### Completeness plus finite wave speed makes the Laplacian essentially self-adjoint

**Remember:** A Riemannian manifold is complete when every closed bounded subset is compact.

*Rules out counterexamples.* MSC 58J45 (Hyperbolic equations on manifolds), 47B25, 35L05. arXiv math.AP, math.SP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A Riemannian manifold is complete when its closed bounded sets are compact.

**Problem.** On a complete Riemannian manifold M, the Laplacian on smooth compactly supported functions has exactly one self-adjoint extension in L²(M). On the incomplete half-line (0, ∞), −d²/dx² has many, one for each boundary condition at 0.

**How the definition helps.** Waves travel at finite speed, and on a complete manifold closed bounded sets are compact, so waves with smooth compactly supported data stay compactly supported. So the smooth compactly supported functions are invariant under the wave group (our own). Chernoff showed that such an invariant dense set determines the closure of the generator. On the half-line, waves reach the missing end point, where Dirichlet and each Robin condition u′(0) = βu(0) give different self-adjoint extensions (our own).

**Paper or page:** [Logarithmic Laplacian on General Riemannian Manifolds](https://arxiv.org/abs/2506.19311). It says: “If (M,g) is complete, the operator −Δ defined on C∞c(M) is essentially self-adjoint”

**Sources:**

- [P. R. Chernoff, Essential self-adjointness of powers of generators of hyperbolic equations, J. Funct. Anal. 12 (1973) 401–414](https://doi.org/10.1016/0022-1236(73)90003-7)

### Aperiodicity removes the sphere’s Weyl obstruction

**Remember:** A unit tangent vector is periodic if its geodesic returns to it after positive time, and periodic directions are negligible when they have Liouville measure zero.

*Rules out counterexamples.* MSC 58J50 (Spectral problems; spectral geometry; scattering theory on manifolds). arXiv math.SP, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A unit tangent vector is periodic if its geodesic returns to that same vector after some positive time. Periodic directions are negligible if they form a set of Liouville measure zero in the unit tangent bundle. Then almost no geodesic closes up, unlike on a round sphere.

**Problem.** On a closed n-dimensional Riemannian manifold M with negligible periodic directions, let N(λ) count Laplace eigenvalues at most λ with multiplicity. As λ → ∞, N(λ) = (2π)⁻ⁿ vol(M) vol(Bⁿ) λ<sup>(n/2)</sup> + o(λ<sup>((n−1)/2)</sup>), where Bⁿ is the Euclidean unit ball.

**How the definition helps.** The condition excludes round spheres, where every geodesic closes and large multiplicities make N(λ) jump by amounts of order λ<sup>((n−1)/2)</sup> (our own comparison). The Duistermaat–Guillemin theorem, which relates periodic geodesics to the wave trace, proves the sharper error under this condition.

**Wikipedia:** [Weyl law](https://en.wikipedia.org/wiki/Weyl_law). It says: “when the set of periodic bicharacteristics has measure 0.”

**Sources:**

- [Johannes Duistermaat and Victor Guillemin, The Spectrum of Positive Elliptic Operators and Periodic Bicharacteristics (1975)](https://doi.org/10.1007/BF01405172)

### Energy closure preserves cone dilation

**Remember:** On an infinite cone, the Friedrichs Laplacian is the nonnegative operator for ‖∇u‖² whose form domain completes smooth functions supported off the tip in √(‖u‖² + ‖∇u‖²).

*True by definition.* MSC 58J50 (Spectral problems; spectral geometry; scattering theory on manifolds). arXiv math.SP, math.DG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** On an infinite cone, the Friedrichs Laplacian is the nonnegative self-adjoint operator associated with the gradient energy ‖∇u‖². Its form domain is the completion of smooth functions supported away from the tip in the norm √(‖u‖² + ‖∇u‖²), with L² norms.

**Problem.** On an exact infinite cone, every radial dilation, normalized to preserve the L² norm, preserves the domain of the Friedrichs Laplacian. For dilation U that evaluates functions at radius ρr, the Laplacian satisfies ΔU = ρ²UΔ.

**How the definition helps.** Dilation by ρ keeps the L² norm and multiplies the energy by ρ² (our own calculation). So it preserves the form domain and scales the form by ρ². The theorem that associates an operator with a closed form turns this into invariance of the operator domain and ΔU = ρ²UΔ.

**Paper or page:** [Extensions of symmetric operators that are invariant under scaling and applications to indicial operators](https://arxiv.org/abs/2107.01239). It says: “In particular, the Friedrichs extension Aꜰ = A\*\|𝒟ꜰ : 𝒟ꜰ ⊂ H → H, 𝒟ꜰ = 𝒟ₘₐₓ ∩ ℋꜰ is invariant.”

**Sources:**

- [Thomas Krainer, Extensions of symmetric operators that are invariant under scaling and applications to indicial operators](https://arxiv.org/abs/2107.01239)

### Energy excludes logarithmic cone modes

**Remember:** At a flat cone tip, the Friedrichs Laplacian closes smooth functions supported off the tip under L² plus gradient energy, forcing finite gradient energy near the tip.

*Rules out counterexamples. Confidence: medium.* MSC 58J50 (Spectral problems; spectral geometry; scattering theory on manifolds). arXiv math.SP, math.DG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** At a flat cone tip, the Friedrichs Laplacian is built from the closure of smooth functions supported away from the tip. The closure uses the norm whose square is the gradient energy plus the squared L² norm. So every function in its domain has finite gradient energy near the tip.

**Problem.** On a compact flat cone surface, the angular average of a function in the Friedrichs operator domain has no logarithmic term at the tip.

**How the definition helps.** The function log r has radial derivative 1/r, so its energy near the tip is a multiple of the divergent integral ∫dr/r (our own calculation). Finite energy therefore excludes a logarithmic term. Square integrability alone would not, because a cutoff logarithm and its Laplacian on the punctured cone are both square integrable.

**Paper or page:** [Compact polyhedral surfaces of an arbitrary genus and determinants of Laplacians](https://arxiv.org/abs/0906.0717). It says: “Let Δ be the Friedrichs extension of the Laplacian defined on functions from C∞₀(𝒳 ∖ {P₁,…,Pₙ}).”

**Sources:** none listed.

### Wave traces are singular only at lengths of closed geodesics

**Remember:** The wave trace S(t) = ∑ⱼ exp(−itλⱼ) is the trace of exp(−it√Δ) for Laplace eigenvalues λⱼ² on a compact manifold.

*Makes the theorem clean to state or prove.* MSC 58J50 (Spectral problems; spectral geometry; scattering theory on manifolds), 58J40, 35P20. arXiv math.AP, math.SP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The wave trace S(t) = ∑ⱼ exp(−itλⱼ) is the trace of the wave group exp(−it√Δ), where λⱼ² are the Laplace eigenvalues of a compact manifold.

**Problem.** The wave trace S(t) is smooth away from 0 and from plus or minus the lengths of closed geodesics (Duistermaat–Guillemin). For nondegenerate closed geodesics of length T, the singularity at T has a leading term computed from their Poincaré maps and Maslov indices.

**How the definition helps.** The wave group is a Fourier integral operator, and the map it induces on covectors is the geodesic flow at time t. The trace restricts the Schwartz kernel to the diagonal and integrates, so singularities appear only at times when the flow has fixed points (our own). Those times are the lengths of closed geodesics (our own). Nondegeneracy makes the fixed-point set clean, so stationary phase gives the leading term (our own).

**Paper or page:** [Steklov isospectrality of conformal metrics](https://arxiv.org/abs/2501.15535v2). It says: “S(t):=Tr(U(t)) is a tempered distribution on ℝ admitting an isolated singularity in t=T given by a Lagrangian distribution e<sub>T</sub> with Suppsing(e<sub>T</sub>)={T}”

**Sources:**

- [Duistermaat, J. J.; Guillemin, V. W. (1975). The spectrum of positive elliptic operators and periodic bicharacteristics. Inventiones Mathematicae 29, 39–79.](https://doi.org/10.1007/BF01405172)

### A density-one exceptional set lets quantum ergodicity survive scarred eigenfunctions

**Remember:** A density-one subsequence keeps fraction → 1 of the first N eigenvalues; φⱼ equidistribute when (Op(a)φⱼ, φⱼ) tends to the unit-covector symbol average for order-zero Op(a).

*Rules out counterexamples.* MSC 58J51 (Relations between spectral theory and ergodic theory, e.g., quantum unique ergodicity), 81Q50, 58J40. arXiv math.AP, math.SP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A subsequence of eigenvalues has density one when the proportion of the first N eigenvalues that it contains tends to 1. Eigenfunctions φⱼ equidistribute when (Op(a)φⱼ, φⱼ) tends to the average of a's principal symbol over unit covectors, for every order-zero pseudodifferential operator Op(a).

**Problem.** Quantum ergodicity theorem: if the geodesic flow of a compact Riemannian manifold is ergodic, then a density-one subsequence of any orthonormal Laplace eigenbasis equidistributes. Shnirelman, Zelditch and Colin de Verdière proved it.

**How the definition helps.** The proof bounds the average over j of \|(Op(a)φⱼ, φⱼ) − ∫a\|², and a small average controls all but a density-zero set (our own). Hassell proved that almost every Bunimovich stadium, an ergodic billiard where the theorem also holds, has eigenfunctions that fail to equidistribute (our own). So the density-one clause cannot be removed in general (our own).

**Wikipedia:** [Quantum ergodicity](https://en.wikipedia.org/wiki/Quantum_ergodicity). It says: “tends weakly to the uniform distribution on the unit cotangent bundle as n → ∞ in a subset of the natural numbers of natural density equal to one.”

**Paper or page:** [Semiclassical analysis on compact nilmanifolds](https://arxiv.org/abs/2101.07027v3). It says: “There exists a subsequence (jₖ) of density one”

**Sources:**

- [Zelditch, S. (1987). Uniform distribution of eigenfunctions on compact hyperbolic surfaces. Duke Mathematical Journal 55, 919–941.](https://doi.org/10.1215/S0012-7094-87-05546-3)
- [Colin de Verdière, Y. (1985). Ergodicité et fonctions propres du laplacien. Communications in Mathematical Physics 102, 497–502.](https://doi.org/10.1007/BF01209296)
- [Hassell, A. (2010). Ergodic billiards that are not quantum unique ergodic. Annals of Mathematics 171, 605–618.](https://doi.org/10.4007/annals.2010.171.605)

### Bounding spin removes holonomy signs

**Remember:** A circle's bounding spin structure extends over a disk with antiperiodic spinors, and reduced eta ξ is half the regularized signed eigenvalue count plus half the kernel dimension.

*Rules out counterexamples.* MSC 58J52 (Determinants and determinant bundles, analytic torsion). arXiv math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The bounding spin structure on a circle is the one that extends across a disk. Its spinor fields are antiperiodic: they change sign after one turn. The reduced eta invariant ξ of a Dirac operator is half its regularized signed eigenvalue count plus half its kernel dimension.

**Problem.** Pull a family of spin Dirac operators with closed even-dimensional fibers back around a loop, and give the base circle the bounding spin structure. Transport around the loop in the inverse determinant line is the limit of exp(2πiξ) on the total space as the circle stretches.

**How the definition helps.** The bounding spin structure supplies the sign that the parity of the fiber index would otherwise contribute (our own explanation). For a constant family whose fiber is one positive point, periodic spinors give phase −1 and antiperiodic spinors give the correct value 1. Dai and Freed identify the antiperiodic phase with holonomy.

**Wikipedia:** [Quillen metric](https://en.wikipedia.org/wiki/Quillen_metric). It says: “were used by Bismut and Freed to compute the holonomy of certain determinant line bundles of Dirac operators”

**Sources:**

- [Dai and Freed, η-invariants and determinant lines (1994)](https://web.math.ucsb.edu/~dai/paper/dfJMP.pdf)
- [Bismut and Freed, The analysis of elliptic families II (1986), Theorem 3.16](https://doi.org/10.1007/BF01206955)

### Cusp subtraction regularizes analytic torsion

**Remember:** Finski’s torsion subtracts zero modes and 1/3 of a thrice-punctured sphere per cusp from the heat trace, multiplying exp(−ζ′(0)/2) by a cube root of the sphere’s torsion per cusp.

*Rules out counterexamples.* MSC 58J52 (Determinants and determinant bundles, analytic torsion). arXiv math.DG. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Finski’s torsion regularizes the heat trace: remove zero modes and subtract, for each cusp, one third of the contribution of the thrice-punctured sphere. Let ζ be the gamma-normalized continued Mellin transform of this trace. The torsion is exp(−ζ′(0)/2) times, for each cusp, one cube root of the Takhtajan–Zograf torsion of that sphere.

**Problem.** For the trivial line on a complete finite-area hyperbolic surface with cusps and scalar curvature −1, Finski’s torsion equals the Takhtajan–Zograf torsion from closed geodesics.

**How the definition helps.** Subtracting the model at each cusp removes the divergence that prevents an ordinary heat trace (our own explanation). Finski proves continuation of the resulting zeta function and identifies the normalized value with the geodesic formula.

**Paper or page:** [Quillen metric for singular families of Riemann surfaces with cusps and compact perturbation theorem](https://arxiv.org/abs/1911.09087v1). It says: “our definition of the analytic torsion is compatible with the definition of Takhtajan-Zograf.”

**Sources:**

- [Siarhei Finski, Quillen metric for singular families of Riemann surfaces with cusps and compact perturbation theorem](https://arxiv.org/abs/1911.09087v1)
- [Finski, Quillen metric theory for surfaces with cusps](https://proceedings.centre-mersenne.org/item/10.5802/tsg.372.pdf)

### Cylinder eta gives parallel transport

**Remember:** A pullback spin cylinder’s cylinder map between end inverse determinant lines exponentiates reduced eta, half the regularized signed eigenvalue count plus half the kernel dimension.

*Makes the theorem clean to state or prove.* MSC 58J52 (Determinants and determinant bundles, analytic torsion). arXiv math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Pull a family of closed spin manifolds back along a path to get a cylinder, a manifold with two boundary ends. The reduced eta invariant is half the regularized signed eigenvalue count plus half the kernel dimension. The cylinder map is the exponentiated reduced eta invariant of this cylinder, a linear map between the inverse determinant lines at the two ends.

**Problem.** For a smooth geometric family of closed even-dimensional spin manifolds, the cylinder map tends to Bismut–Freed parallel transport as the path metric stretches. The path is constant near its ends.

**How the definition helps.** A cylinder has two ends, so its eta invariant maps one end’s line to the other’s, like a parallel transport (our own explanation). Dai and Freed use gluing to compose these maps and variation formulas to identify their limiting connection.

**nLab:** [eta invariant](https://ncatlab.org/nlab/show/eta+invariant). It says: “These sections, given by the exponentiated eta invariant, satisfy the sewing law.”

**Sources:**

- [Dai and Freed, η-invariants and determinant lines (1994)](https://web.math.ucsb.edu/~dai/paper/dfJMP.pdf)

### Determinant lines carry the first Chern class of the index bundle

**Remember:** For a Fredholm family Dₜ, the determinant line det Dₜ = Λᵗᵒᵖ ker Dₜ ⊗ (Λᵗᵒᵖ coker Dₜ)\* forms det ind(D), where det(E − F) = det E ⊗ (det F)\*.

*True by definition.* MSC 58J52 (Determinants and determinant bundles, analytic torsion), 19K56. arXiv math.DG, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For a family of Fredholm operators Dₜ over a space X, the determinant line is det Dₜ = Λᵗᵒᵖ ker Dₜ ⊗ (Λᵗᵒᵖ coker Dₜ)\*. Together these lines form det ind(D), the determinant of the index class ker D − coker D in K(X). Here the determinant of a virtual bundle is det(E − F) = det E ⊗ (det F)\*.

**Problem.** Over a compact space X, the determinant line bundle of a Fredholm family has the first Chern class of the index bundle in H²(X; ℤ). For Dirac families, the families index theorem gives this class in real cohomology as the degree-two part of the fibre integral of Â·ch.

**How the definition helps.** The class c₁ is additive on virtual bundles and satisfies c₁(det E) = c₁(E), so the equality holds for every K-theory class (our own). The work moves into two theorems. Quillen’s construction makes the lines a genuine line bundle although the kernels jump. The families index theorem of Atiyah and Singer computes c₁ of the index bundle.

**Wikipedia:** [Quillen metric](https://en.wikipedia.org/wiki/Quillen_metric). It says: “This genuine line bundle over the topological space X has the same first Chern class as the virtual index bundle, and this may be computed from the index theorem.”

**Sources:**

- [Daniel Quillen, Determinants of Cauchy-Riemann operators over a Riemann surface, Functional Analysis and Its Applications 19 (1985) 31–34](https://doi.org/10.1007/BF01086022)
- [Jean-Michel Bismut and Daniel S. Freed, The analysis of elliptic families. I. Metrics and connections on determinant bundles, Communications in Mathematical Physics 106 (1986) 159–176](https://doi.org/10.1007/BF01210930)

### Determinant sections detect noninvertibility

**Remember:** An index-zero Cauchy–Riemann operator D has determinant line (det ker D)\* ⊗ det coker D, whose family determinant section reduces locally to a square-matrix determinant.

*True by definition.* MSC 58J52 (Determinants and determinant bundles, analytic torsion), 58J20. arXiv math.DG, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let D be an index-zero Cauchy–Riemann operator on a closed Riemann surface. Its determinant line is (det ker D)\* ⊗ det coker D, where det is the top exterior power. In a smooth family, the determinant section is locally the determinant of a square matrix to which the family reduces.

**Problem.** The determinant section vanishes precisely where an operator in the family is not invertible.

**How the definition helps.** A square matrix has nonzero determinant exactly when it is invertible, and the reduced matrix is invertible exactly where the operator is (our own argument). The finite-dimensional reduction and the determinant gluing theorem make these local sections agree on overlaps.

**nLab:** [determinant line bundle](https://ncatlab.org/nlab/show/determinant+line+bundle). It says: “Now one has a family ℒᴅ depending on D, which determines a holomorphic line bundle over 𝒜.”

**Sources:**

- [Daniel Quillen, Determinants of Cauchy-Riemann operators over a Riemann surface (1985)](https://doi.org/10.1007/BF01086022)

### Even-dimensional analytic torsion cancels

**Remember:** Analytic torsion multiplies Dₚ to the −(−1)ᵖ p/2 power over degrees p, where Dₚ = exp(−ζₚ′(0)) uses the positive-eigenvalue zeta function ζₚ(s) = ∑ λ⁻ˢ of the degree-p Laplacian.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58J52 (Determinants and determinant bundles, analytic torsion), 58J50. arXiv math.SP, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Analytic torsion is the product over form degrees p of Dₚ<sup>(−(−1)ᵖp/2)</sup>. Here Dₚ = exp(−ζₚ′(0)) is the zeta-regularized determinant of the degree-p Laplacian, and ζₚ(s) is the sum of λ⁻ˢ over its positive eigenvalues λ, analytically continued.

**Problem.** On a closed oriented Riemannian manifold of even dimension, the analytic torsion of the ordinary differential forms equals one.

**How the definition helps.** The Hodge star gives degrees p and n − p the same spectrum, so Dₚ = Dₙ₋ₚ (our own). In even dimension n, pairing p with n − p replaces each weight (−1)ᵖp by its average (−1)ᵖn/2 (our own calculation). So log torsion is a multiple of ∑(−1)ᵖ log Dₚ. On each positive eigenvalue the eigenspaces form an exact sequence under exterior differentiation, so this alternating sum is zero.

**nLab:** [analytic torsion](https://ncatlab.org/nlab/show/analytic+torsion). It says: “given by a product of powers of the functional determinants”

**Sources:**

- [Daniel Ray and Isadore Singer, R-Torsion and the Laplacian on Riemannian Manifolds (1971)](https://doi.org/10.1016/0001-8708(71)90045-4)

### Finite stabilization makes determinant lines a locally trivial bundle

**Remember:** For Fredholm D: H₀ → H₁ and finite-dimensional F ⊂ H₁ with im D + F = H₁, det D = Λᵗᵒᵖ ker D ⊗ (Λᵗᵒᵖ coker D)\* is canonically isomorphic to Λᵗᵒᵖ D⁻¹(F) ⊗ (Λᵗᵒᵖ F)\*.

*True by definition.* MSC 58J52 (Determinants and determinant bundles, analytic torsion), 47A53. arXiv math.DG, math.FA. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The determinant line of a Fredholm operator D: H₀ → H₁ is det D = Λᵗᵒᵖ ker D ⊗ (Λᵗᵒᵖ coker D)\*. Let F ⊂ H₁ be a finite-dimensional subspace with im D + F = H₁. The exact sequence 0 → ker D → D⁻¹(F) → F → coker D → 0 gives a canonical isomorphism det D ≅ Λᵗᵒᵖ D⁻¹(F) ⊗ (Λᵗᵒᵖ F)\*.

**Problem.** For a continuous family of Fredholm operators Dₜ over X, the determinant lines det Dₜ form a locally trivial line bundle. This holds even where the dimension of ker Dₜ jumps.

**How the definition helps.** Near a point t₀, one subspace F with im Dₜ₀ + F = H₁ also works for all nearby t, because this condition is open (our own). Then Dₜ⁻¹(F) has the constant dimension dim F + index and forms a vector bundle, so Λᵗᵒᵖ Dₜ⁻¹(F) ⊗ (Λᵗᵒᵖ F)\* is a line bundle near t₀ (our own). The work moves into checking that the canonical isomorphisms agree when F changes, so that the local pieces glue (our own).

**Wikipedia:** [Quillen metric](https://en.wikipedia.org/wiki/Quillen_metric). It says: “the dimension of the kernel and cokernel may jump discontinuously for a family of differential operators”

**Sources:**

- [Daniel Quillen, Determinants of Cauchy-Riemann operators over a Riemann surface, Functional Analysis and Its Applications 19 (1985) 31–34](https://doi.org/10.1007/BF01086022)

### Odd genera give self-dual torsion

**Remember:** A torsion theory’s additive genus is the formal real power series S classifying it relative to homogeneous torsion, and it is odd when S(−x) = −S(x) so all even coefficients vanish.

*True by definition.* MSC 58J52 (Determinants and determinant bundles, analytic torsion), 14G40. arXiv math.AG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Each generalized analytic torsion theory has an additive genus, the formal real power series S that classifies it relative to homogeneous torsion. The genus is odd if S(−x) = −S(x), which means every even coefficient, the constant term included, is zero (our own).

**Problem.** A generalized analytic torsion theory agrees with its dual exactly when its additive genus is odd, including the requirement that its constant term vanish.

**How the definition helps.** Duality acts on genera by S(x) ↦ −S(−x), so a theory equals its dual exactly when its genus is odd (our own). The substantive steps are the classification of the theories and the computation of duality on their genera (our own).

**Paper or page:** [Generalized holomorphic analytic torsion](https://arxiv.org/abs/1011.3702v2). It says: “is self-dual if and only if aₙ = 0 for n even.”

**Sources:**

- [J. I. Burgos Gil, G. Freixas i Montplet and R. Litcanu, Generalized holomorphic analytic torsion](https://arxiv.org/abs/1011.3702v2)

### Pfaffian patching gives square roots

**Remember:** The Pfaffian line is locally the dual top exterior power of positive-chirality spinors below a squared-Dirac gap, glued by the skew block’s Pfaffian squaring to its determinant.

*True by definition.* MSC 58J52 (Determinants and determinant bundles, analytic torsion). arXiv math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Pfaffian of a skew matrix is a polynomial in its entries whose square is the determinant. Locally, the Pfaffian line is the dual top exterior power of the positive-chirality spinor space below a positive gap in the squared Dirac spectrum. The local lines for two gaps are joined by the Pfaffian of the skew block between them.

**Problem.** For spin fibers of dimension 8k + 2 with real twisting bundle, the resulting Pfaffian line squares canonically to the determinant line. In index zero, its canonical section squares to the determinant section.

**How the definition helps.** Squaring each Pfaffian gives the determinant that joins the ordinary determinant lines (our own explanation). The real twisting bundle supplies the skew blocks, and Freed proves that the local identifications agree on overlaps.

**nLab:** [Pfaffian line bundle](https://ncatlab.org/nlab/show/Pfaffian+line+bundle). It says: “this has a canonical square root line bundle, the Pfaffian line bundle.”

**Sources:**

- [Freed, On determinant line bundles (1987), §3](https://abel.math.harvard.edu/~dafr/detsur.pdf)

### Quaternionic eta retains holonomy signs

**Remember:** A self-adjoint Dirac operator D has quaternionic symmetry when antiunitary J with J² = −I commutes with D, and its reduced eta mod 2 is ξ = (η(D) + dimℂ ker D)/2 in ℝ/2ℤ.

*Makes the theorem clean to state or prove.* MSC 58J52 (Determinants and determinant bundles, analytic torsion). arXiv math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A self-adjoint Dirac operator D has quaternionic symmetry if an antiunitary J commutes with D and J² = −I. Its reduced eta modulo two is ξ = (η(D) + dimℂ ker D)/2 in ℝ/2ℤ, where η(D) is the regularized count of positive minus negative eigenvalues.

**Problem.** For closed spin fibers of dimension 8k + 2 with real twisting bundle, transport around a loop in the Pfaffian line equals the limiting exp(−πiξ). Here ξ is computed on the total space as the base circle stretches, with the spin structure on the circle that extends across a disk.

**How the definition helps.** The symmetry J makes every eigenspace of D have even complex dimension (our own). So eigenvalues cross zero in pairs, ξ changes by even integers, and exp(−πiξ) is well defined (our own explanation). Freed’s holonomy theorem identifies this phase with transport in the canonical square root of the determinant line.

**nLab:** [Pfaffian line bundle](https://ncatlab.org/nlab/show/Pfaffian+line+bundle). It says: “this has a canonical square root line bundle, the Pfaffian line bundle.”

**Sources:**

- [Freed, On determinant line bundles (1987), §3](https://abel.math.harvard.edu/~dafr/detsur.pdf)

### Quillen norms survive kernel jumps

**Remember:** The Quillen norm on D’s determinant line, (Λᵗᵒᵖ ker D)\* ⊗ Λᵗᵒᵖ coker D, scales the induced L² norm by the square root of the zeta-regularized product of positive D∗D eigenvalues.

*Rules out counterexamples.* MSC 58J52 (Determinants and determinant bundles, analytic torsion). arXiv math.DG. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The determinant line of D is the dual top exterior power of its kernel tensored with the top exterior power of its cokernel. The Quillen norm is the induced L² norm on this line times the square root of the zeta-regularized product of positive eigenvalues of D∗D.

**Problem.** For smoothly varying Dolbeault operators on a fixed compact Riemann surface with fixed Hermitian data, the Quillen norm stays smooth when the kernel dimension changes.

**How the definition helps.** When a positive eigenvalue tends to zero, it leaves the spectral product just as the kernel grows, and the two changes cancel (our own explanation). For multiplication by z on ℂ, the determinant section is z times a smooth frame of induced norm 1/\|z\|, and the spectral factor \|z\| cancels this. Quillen proves smoothness of the remaining spectral product.

**Wikipedia:** [Quillen metric](https://en.wikipedia.org/wiki/Quillen_metric). It says: “does not define a smooth Hermitian metric.”

**Sources:**

- [Quillen, Determinants of Cauchy-Riemann operators over a Riemann surface (1985)](https://doi.org/10.1007/BF01086022)

### String structures trivialize surface Pfaffians

**Remember:** A geometric string structure on a spin bundle trivializes its differential half Pontryagin class p₁/2, including a three-form H whose derivative is the curvature form of p₁/2.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58J52 (Determinants and determinant bundles, analytic torsion). arXiv math-ph. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A geometric string structure on a spin bundle trivializes its differential half Pontryagin class, the class p₁/2 refined to differential cohomology. Part of the data is a three-form H whose derivative is the curvature form representing that class.

**Problem.** Consider a geometric family of closed spin surfaces with a spin twisting bundle of rank at least three. A geometric string structure on that bundle gives a unit section of the relative Pfaffian line.

**How the definition helps.** Integrating the trivialization along each surface of the family gives a trivialization on the base (our own explanation). Bunke identifies the resulting line with the relative Pfaffian line, which compares the twisted Dirac family with the trivial twist of equal rank.

**nLab:** [differential string structure](https://ncatlab.org/nlab/show/differential+string+structure). It says: “is the trivialization of this class refined to ordinary differential cohomology”

**Sources:**

- [Bunke, String Structures and Trivialisations of a Pfaffian Line Bundle (2011)](https://doi.org/10.1007/s00220-011-1348-0)

### The Quillen determinant line on curves is the determinant of cohomology

**Remember:** For a holomorphic bundle E on a compact Riemann surface, the Quillen determinant line is det ker ∂̄<sub>E</sub> ⊗ (det coker ∂̄<sub>E</sub>)\* and the determinant of cohomology is det H⁰(E) ⊗ (det H¹(E))\*.

*True by definition.* MSC 58J52 (Determinants and determinant bundles, analytic torsion), 14C40, 14H10. arXiv math.AG, math.DG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let E be a holomorphic bundle on a compact Riemann surface. The Quillen determinant line of E is the determinant line of the Dolbeault operator ∂̄<sub>E</sub>: the top exterior power of its kernel, tensor the dual of that of its cokernel. The determinant of cohomology of E is det H⁰(E) ⊗ (det H¹(E))\*, where det is the top exterior power.

**Problem.** For a holomorphic family of curves π: 𝒞 → S with a bundle E on 𝒞, the Quillen determinant line bundle is det Rπ\_\*E. By Grothendieck–Riemann–Roch, its first Chern class is the codimension-one part of π\_\*(ch(E) td(T\_π)), with T\_π the relative tangent bundle.

**How the definition helps.** Dolbeault’s theorem identifies the kernel and cokernel of ∂̄<sub>E</sub> with H⁰(E) and H¹(E) on each fibre (our own). So the determinant line bundle is det Rπ\_\*E by definition, and Grothendieck–Riemann–Roch applies (our own). The work moves into matching Quillen’s analytic metric and its curvature with this algebraic line (our own).

**Wikipedia:** [Quillen metric](https://en.wikipedia.org/wiki/Quillen_metric). It says: “The Quillen metric was used by Quillen to give a differential-geometric interpretation of the ample line bundle over the moduli space of vector bundles on a compact Riemann surface”

**Sources:**

- [Daniel Quillen, Determinants of Cauchy-Riemann operators over a Riemann surface, Functional Analysis and Its Applications 19 (1985) 31–34](https://doi.org/10.1007/BF01086022)

### Torsion corrects the harmonic norm

**Remember:** On the even-and-dual-odd cohomology determinant line, the Ray–Singer norm divides the harmonic norm by T, where log T = ½∑ₚ(−1)ᵖp ζₚ′(0) from degree-p Laplace zeta functions.

*Rules out counterexamples.* MSC 58J52 (Determinants and determinant bundles, analytic torsion). arXiv math.DG. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The cohomology determinant line tensors the top exterior powers of even cohomology groups with the duals of those in odd degrees. Its Ray–Singer norm is the harmonic norm divided by the analytic torsion T. Here log T = ½∑ₚ(−1)ᵖp ζₚ′(0), with ζₚ the zeta function of the positive degree-p Laplace eigenvalues.

**Problem.** For a closed oriented Riemannian manifold with unitary flat coefficients, the Ray–Singer norm equals the Reidemeister norm computed from cellular cochains.

**How the definition helps.** Analytic torsion cancels the metric dependence of the harmonic representatives (our own explanation). On a circle of length L, the integral basis has harmonic norm L and the torsion is L, so their ratio is the Reidemeister value 1. The Cheeger–Müller theorem proves the equality in general.

**Wikipedia:** [Analytic torsion](https://en.wikipedia.org/wiki/Analytic_torsion). It says: “This Cheeger–Müller theorem (that the two notions of torsion are equivalent)”

**Sources:**

- [Cheeger, Analytic Torsion and the Heat Equation (1979)](https://doi.org/10.2307/1971113)

### Zeta regularization defines the determinant of a Laplacian

**Remember:** The zeta-regularized determinant is exp(−ζ′(0)), where ζ(s) = ∑ aₙ⁻ˢ meromorphically continues the sum over positive eigenvalues aₙ with multiplicity, omitting the kernel.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 58J52 (Determinants and determinant bundles, analytic torsion). arXiv math.SP, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let A have discrete positive eigenvalues aₙ, counted with multiplicity, and let ζ(s) = ∑ aₙ⁻ˢ for large real s, continued meromorphically and regular at zero. The zeta-regularized determinant is exp(−ζ′(0)), which is the ordinary product when the list is finite. For a nonnegative Laplacian, omit the kernel.

**Problem.** Analytic torsion, built from zeta-regularized determinants of form Laplacians, is a well-defined number on every closed Riemannian manifold. For orthogonal flat coefficients, its norm on the cohomology determinant line equals the Reidemeister norm from a triangulation (our own).

**How the definition helps.** For finite matrices −ζ′(0) is the sum of the logarithms of the eigenvalues, so the definition extends the ordinary determinant (our own). It stays finite when the eigenvalue product diverges, so torsion exists. The comparison with Reidemeister torsion is the Cheeger–Müller theorem (our own).

**Wikipedia:** [Zeta function regularization](https://en.wikipedia.org/wiki/Zeta_function_regularization). It says: “Another method defines the possibly divergent infinite product a₁a₂.... to be exp(−ζ′A(0)).”

**Sources:**

- [D. B. Ray and I. M. Singer, R-Torsion and the Laplacian on Riemannian manifolds, Advances in Mathematics 7 (1971)](https://doi.org/10.1016/0001-8708(71)90045-4)

### Birth–death points connect Morse functions

**Remember:** A generalized Morse function has invertible-Hessian Morse points and birth–death points with a 1D Hessian kernel and nonzero third derivative.

*Makes the theorem clean to state or prove.* MSC 58K05 (Critical points of functions and mappings on manifolds). arXiv math.GT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A generalized Morse function allows two kinds of critical point. At a Morse point the Hessian is invertible. At a birth–death point the Hessian has a one-dimensional kernel along which the third derivative is nonzero, as for x³ at zero.

**Problem.** On a closed smooth manifold, every smooth path between Morse functions admits arbitrarily close smooth paths of generalized Morse functions with the same endpoints.

**How the definition helps.** A generic path of functions meets only these two kinds of critical point (our own explanation). Jet transversality lets a path avoid all worse degeneracies, which have codimension at least two (our own). In x³ + tx, two critical points merge and vanish as t passes zero.

**nLab:** [framed generalized Morse function](https://ncatlab.org/nlab/show/framed+generalized+Morse+function). It says: “whose critical points either have a nondegenerate Hessian or a Hessian with a 1-dimensional kernel K such that the third derivative of f along K is nonzero.”

**Sources:**

- [Kiyoshi Igusa, Higher Singularities of Smooth Functions are Unnecessary](https://doi.org/10.2307/2006962)

### Boardman strata give expected codimension

**Remember:** Boardman strata sort jets by kernel dimensions of the derivative and its restrictions, and a Thom–Boardman map’s jet extension meets each stratum transversely.

*Rules out counterexamples.* MSC 58K05 (Critical points of functions and mappings on manifolds). arXiv math.DG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Boardman strata sort jets, a map’s values and derivatives through a fixed order, by the kernel dimensions of the derivative and its successive restrictions. A Thom–Boardman map has a jet extension that meets each stratum transversely, so its derivative supplies every direction normal to the stratum.

**Problem.** For a Thom–Boardman map, the set of source points whose jets lie in a given Boardman stratum is empty or a smooth submanifold. Its codimension equals that of the stratum.

**How the definition helps.** Transversality transfers the codimension from jet space to the source by the preimage theorem (our own explanation), and Boardman proves the strata are smooth. Without transversality this fails: a constant plane map has rank zero everywhere, though rank zero has codimension four among plane jets (our own example).

**Paper or page:** [Multiple-point residue formulas for holomorphic maps](https://arxiv.org/abs/2112.15502v1). It says: “Assume that the k-jet extension jᵏf of the map f: M → N is transverse to the manifolds Σᴵ (we call these maps Thom-Boardman maps).”

**Sources:**

- [John M. Boardman, Singularities of differentiable maps](https://doi.org/10.1007/BF02684585)

### Divided differences keep colliding points

**Remember:** For a finite holomorphic germ (x,t) ↦ (x,h(x,t)) with scalar t, the double point space sets divided differences (hⱼ(x,t) − hⱼ(x,s))/(t − s) = 0, equaling the t derivative at s = t.

*Rules out counterexamples.* MSC 58K05 (Critical points of functions and mappings on manifolds). arXiv math.AG, math.CV. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Consider a finite holomorphic map germ (x,t) ↦ (x,h(x,t)), with t one variable. Its double point space has one equation per component of h: (hⱼ(x,t) − hⱼ(x,s))/(t − s) = 0. These divided differences stay holomorphic at s = t, where they equal the t derivative.

**Problem.** For a family in these coordinates, each member’s double point space equals the corresponding fiber of the family’s double point space.

**How the definition helps.** Because the equations are defined everywhere, they commute with substituting a parameter value, even where source points collide (our own explanation). For t ↦ (t², t³ + ut), distinct points with equal image merge at zero as u tends to zero. The central map has no distinct pair, yet its divided differences still vanish there.

**Paper or page:** [Cohomological connectivity of perturbations of map-germs](https://arxiv.org/abs/2103.14685v1). It says: “unlike 𝒟ᵏ(f), the spaces Dᵏ(f) behave well under deformations”

**Sources:**

- [Yongqiang Liu, Guillermo Peñafort Sanchis, Matthias Zach, Cohomological connectivity of perturbations of map-germs](https://arxiv.org/abs/2103.14685v1)

### Whitney A keeps transversality open

**Remember:** A stratification satisfies Whitney condition A when every limit of tangent planes from a higher stratum approaching a lower one contains the lower tangent space.

*True by definition.* MSC 58K05 (Critical points of functions and mappings on manifolds). arXiv math.DG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A stratification divides a closed set into locally finitely many smooth strata, whose boundaries consist of lower strata. Whitney condition A requires that, at points of a higher stratum approaching a lower one, every limit of tangent planes contains the lower tangent space.

**Problem.** For a compact source, smooth maps whose order-k jets meet every stratum transversely form an open set in the smooth topology. Here the stratified set lies in the space of jets, which record values and derivatives through order k, and satisfies Whitney condition A.

**How the definition helps.** Whitney condition A carries transversality across changes of stratum (our own explanation). If nearby maps failed transversality, compactness would give failure points converging to a point of the same or a lower stratum, with converging tangent planes. The limiting plane contains the tangent space of the stratum there, so the limit is transverse, and transversality near it contradicts the failures.

**Paper or page:** [Multiple-point residue formulas for holomorphic maps](https://arxiv.org/abs/2112.15502v1). It says: “the set of maps f: M → N whose k-jet is transversal to all strata of the stratification is open”

**Sources:**

- [David Trotman, Stability of transversality to a stratification implies Whitney (a)-regularity](https://doi.org/10.1007/BF01410081)

### Infinitesimal coordinate changes yield stability

**Remember:** A smooth map f is infinitesimally stable when every vector field w along f splits as df(X) + Y ∘ f for source and target vector fields X and Y.

*Makes the theorem clean to state or prove.* MSC 58K25 (Stability theory for manifolds). arXiv math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A smooth map f is infinitesimally stable if first-order coordinate changes absorb every first-order change of f, a smooth vector field w along f. That is, w = df(X) + Y ∘ f for some vector field X on the source and Y on the target.

**Problem.** For smooth manifolds without boundary and compact source, infinitesimal stability is equivalent to stability. Stability means all sufficiently close smooth maps differ from f by smooth source and target coordinate changes.

**How the definition helps.** Infinitesimal stability replaces the search for coordinate changes with a linear equation for their velocities (our own explanation). Mather’s theorem turns these first-order solutions into actual coordinate changes when the source is compact.

**Paper or page:** [Unfoldings of maps, the first results on stable maps, and results of Mather-Yau/Gaffney-Hauser type in arbitrary characteristic](https://arxiv.org/abs/2209.05071v1). It says: “If f is stable then it is infinitesimally stable”

**Sources:**

- [John N. Mather, Stability of C∞ Mappings II. Infinitesimal Stability Implies Stability](https://doi.org/10.2307/1970668)

### Contact changes preserve local algebras

**Remember:** A germ’s local algebra is holomorphic germs at the origin modulo its component ideal, and contact equivalence changes source coordinates and applies an invertible matrix.

*Makes the theorem clean to state or prove.* MSC 58K40 (Classification; finite determinacy of map germs). arXiv math.CV. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The local algebra of a holomorphic map germ is the ring of holomorphic function germs at the source origin modulo the ideal of its components. Contact equivalence changes source coordinates and multiplies the components by an invertible matrix of holomorphic functions.

**Problem.** For finitely determined germs with fixed source and target dimensions, contact equivalence is equivalent to isomorphism of their local complex algebras. Finite determinacy means derivatives through some finite order determine the contact class.

**How the definition helps.** An invertible matrix only changes the generators of the ideal, so a contact change keeps the ideal up to the coordinate change (our own explanation). It therefore induces an isomorphism of local algebras (our own explanation). Mather’s theorem supplies the converse, recovering the contact class from the algebra.

**Paper or page:** [Multiple-point residue formulas for holomorphic maps](https://arxiv.org/abs/2112.15502v1). It says: “Hence two finitely determined map germs are K-equivalent if and only if their local algebras (or equivalently, their quotient algebras) are isomorphic.”

**Sources:** none listed.

### Finite determinacy makes equivalence smooth

**Remember:** A smooth germ is k-determined if matching its value and derivatives through order k forces left–right equivalence via smooth source and target coordinate changes.

*Rules out counterexamples. Confidence: medium.* MSC 58K40 (Classification; finite determinacy of map germs). arXiv math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A smooth map germ is k-determined if every smooth germ with the same value and derivatives through order k is left–right equivalent to it. Left–right equivalent means that smooth source and target coordinate changes near zero carry one germ to the other.

**Problem.** For a finitely determined germ, equivalence by invertible formal power series implies smooth left–right equivalence.

**How the definition helps.** Only terms through order k matter, so we truncate the formal coordinate changes at an order at least k and at least one (our own proof). The polynomial truncations are invertible and give the transformed germ the right k-jet, hence smooth equivalence. Without determinacy, the zero germ and the flat germ exp(−1/x²) have identical series but different zero sets.

**nLab:** [jet bundle](https://ncatlab.org/nlab/show/jet+bundle). It says: “where two germs are considered equivalent if their first k partial derivatives at x coincide.”

**Sources:** none listed.

### Immersed lifts distinguish cuspidal edges

**Remember:** A front is a surface f in three-space with smooth unit normal ν making (f,ν) an immersion, and a singular point is nondegenerate when det(fₓ,fᵧ,ν) has nonzero derivative.

*Rules out counterexamples.* MSC 58K40 (Classification; finite determinacy of map germs). arXiv math.DG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A front is a surface map f into three-space with a smooth unit normal ν such that the lift (f,ν) is an immersion. So the normal still moves where f loses rank. A singular point is nondegenerate if the signed area density det(fₓ,fᵧ,ν) has nonzero derivative there.

**Problem.** At a nondegenerate singular point of a front, smooth coordinates give the cuspidal edge (x,y²,y³) exactly when the derivative kernel crosses the singular curve transversely.

**How the definition helps.** Because the lift is immersed, the normal turns along the kernel direction (our own explanation). The front recognition theorem then gives a cuspidal edge when that kernel crosses the singular curve. The map (x,y²,0) has the same kernel and singular line but a constant normal, and it is not a cuspidal edge.

**Paper or page:** [Null surfaces of pseudo-spherical spacelike framed curves in the anti-de Sitter 3-space](https://arxiv.org/abs/2305.04230v1). It says: “The germ of f at p is locally diffeomorphic to the cuspidal edge if and only if ξ(s₀) is transversal to c′(s₀)”

**Sources:** none listed.

### Stable germs need only contact equivalence

**Remember:** A germ is stable if every unfolding is trivial via parameter-preserving coordinate changes, and contact equivalence changes source coordinates and applies an invertible matrix.

*Rules out counterexamples.* MSC 58K40 (Classification; finite determinacy of map germs). arXiv math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A holomorphic map germ is stable if every unfolding, a family of maps through it, is trivial up to parameter-preserving coordinate changes. Contact equivalence is coarser than equivalence by coordinate changes: it changes source coordinates and multiplies the components by an invertible matrix of holomorphic functions.

**Problem.** For stable holomorphic germs with fixed source and target dimensions, contact equivalence implies equivalence by source and target coordinate changes.

**How the definition helps.** Mather’s classification of stable germs shows that the contact class determines a stable germ up to source and target coordinate changes. Without stability this fails (our own): (x,y³) and (x,y³ + xy) are contact equivalent, but their critical values form a line and a cusp.

**Paper or page:** [Unfoldings of maps, the first results on stable maps, and results of Mather-Yau/Gaffney-Hauser type in arbitrary characteristic](https://arxiv.org/abs/2209.05071v1). It says: “Two stable maps are 𝒜-equivalent iff they are 𝒦-equivalent.”

**Sources:** none listed.

### Contact directions count stable parameters

**Remember:** For a smooth germ f, the space N quotients vector germs along f by derivatives df(X), component-ideal multiples, and constant vectors.

*Makes the theorem clean to state or prove.* MSC 58K60 (Deformation of singularities), 58K25, 58K40. arXiv math.DG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** For a smooth map germ f, the space N is a quotient of the vector-valued germs along f. It removes three kinds of variation: derivatives df(X) along source vector fields X, vectors with entries in the ideal of f’s components, and constant vectors. So N holds the changes that neither coordinate changes nor target translations can absorb (our own).

**Problem.** If the quotient by the first two kinds of variations is finite-dimensional, dim N is the least parameter count for a stable unfolding. Such an unfolding includes its parameters among its outputs and absorbs small perturbations by source and target coordinate changes locally.

**How the definition helps.** By the stability criterion, the parameter derivatives of a stable unfolding must span N, so it needs at least dim N parameters (our own explanation). Adding basis representatives of N with independent coefficients attains that number.

**Paper or page:** [A note on 1-parameter stable unfoldings](https://arxiv.org/abs/2410.10321v1). It says: “is a minimal stable unfolding of f.”

**Sources:**

- [Ignacio Breva Ribes, Raúl Oset Sinha, A note on 1-parameter stable unfoldings](https://arxiv.org/abs/2410.10321v1)

### Infinitesimal versality counts parameters

**Remember:** An unfolding of f is infinitesimally versal when its parameter derivatives span formal vector series along f modulo df(X) + Y ∘ f for formal vector fields X and Y.

*Makes the theorem clean to state or prove.* MSC 58K60 (Deformation of singularities), 58K40. arXiv math.AG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** For a formal map germ f at zero over ℂ, quotient the vector-valued series along f by all df(X) + Y ∘ f. Here X and Y are formal source and target vector fields, constants included. An unfolding, a family of maps through f, is infinitesimally versal if its parameter derivatives at f span this quotient.

**Problem.** If the quotient has finite dimension, its dimension is the minimum number of parameters for formal versality. Formal versality means every formal family of the map comes from parameter substitution and parameter-dependent source and target coordinate changes.

**How the definition helps.** The quotient holds the directions that coordinate changes cannot absorb, and spanning a space of dimension d needs at least d parameter derivatives (our own explanation). Adding d independent parameters times basis representatives attains that count, by the formal versality theorem.

**Paper or page:** [Unfoldings of maps, the first results on stable maps, and results of Mather-Yau/Gaffney-Hauser type in arbitrary characteristic](https://arxiv.org/abs/2209.05071v1). It says: “is the minimal number of parameters in a 𝒢-versal unfolding.”

**Sources:**

- [Dmitry Kerner, Unfoldings of maps, the first results on stable maps, and results of Mather-Yau/Gaffney-Hauser type in arbitrary characteristic](https://arxiv.org/abs/2209.05071v1)

### Unfoldings preserve local algebras

**Remember:** An unfolding of f is (x,u) ↦ (g(x,u),u) with g(x,0) = f(x), and its local algebra quotients source germs in (x,u) by all output components including u.

*True by definition.* MSC 58K60 (Deformation of singularities), 58K40. arXiv math.CV. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** An unfolding of a holomorphic germ f is a germ (x,u) ↦ (g(x,u),u) with g(x,0) = f(x), so the parameters u appear among its outputs. Its local algebra is the ring of source germs in (x,u) modulo the ideal of all output components, the u included.

**Problem.** Every unfolding has a local algebra isomorphic to that of its original map germ.

**How the definition helps.** Because the parameters are outputs, the quotient sets u = 0 and leaves functions of x modulo g(x,0) = f(x) (our own explanation). Dropping the parameter outputs can change the answer. For g(x,u) = x² + u alone the quotient still has a free variable, whereas including u gives the relation x² = 0.

**Paper or page:** [Multiple-point residue formulas for holomorphic maps](https://arxiv.org/abs/2112.15502v1). It says: “If Ψ̂ is an unfolding of Ψ”

**Sources:** none listed.

### Universal jet classes pull back

**Remember:** The Thom polynomial of a closed coordinate-invariant pure-codimension complex jet locus is its dual cohomology class in the universal jet bundle.

*True by definition.* MSC 58K65 (Topological invariants on manifolds), 58K05. arXiv math.AG, math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Take a closed complex algebraic locus of jets, the values and derivatives through a fixed order, of pure codimension and preserved by coordinate changes. Its Thom polynomial is the cohomology class dual to the locus in the universal bundle of jets.

**Problem.** For a holomorphic map whose jets meet every smooth stratum of the locus transversely, the Thom polynomial gives the class of its singularity locus. One pulls it back by the map classifying the jet coordinate bundle.

**How the definition helps.** Transverse inverse images preserve the class dual to a locus, so one universal computation serves every map (our own explanation). Computing the universal class itself requires a separate calculation.

**Paper or page:** [Thom polynomials for singularities of maps](https://arxiv.org/abs/2502.16727v2). It says: “where W(s):=s⁻¹(W(E)) and ρ: M → BG is the classifying map”

**Sources:** none listed.
