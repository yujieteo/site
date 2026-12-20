### Inscribed polygons define arc length without staircase paradoxes

**Remember:** Arc length is the supremum of lengths of inscribed polygons with vertices on the curve, ruling out jagged paths.

*Rules out counterexamples. Confidence: medium.* Rank \#4855. MSC 53A04 (Curves in Euclidean and related spaces), 51M25. arXiv math.DG, math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The length of a continuous curve γ on \[a, b\] is the supremum of the lengths of its inscribed polygons. These are the chains through γ(t₀), …, γ(tₙ) for partitions a = t₀ &lt; ⋯ &lt; tₙ = b.

**Problem.** Arc length is well defined, and inscribed polygons approximate it.

**How the definition helps.** A supremum always exists, possibly infinite, and some inscribed polygons come arbitrarily close to it (our own). Polygons merely near the curve give no such control. Staircases of total length 2 converge to the diagonal of the unit square, of length √2 (our own).

**Wikipedia:** [Schwarz lantern](https://en.wikipedia.org/wiki/Schwarz_lantern). It says: “However, for this to work correctly, the vertices of the polygonal chains must lie on the given curve, rather than merely near it.”

**Sources:** none listed.

### Regular curves admit unit-speed parametrization

**Remember:** A C¹ curve is regular when its velocity never vanishes, making arc length smoothly invertible for unit speed.

*Rules out counterexamples.* Rank \#1254. MSC 53A04 (Curves in Euclidean and related spaces). arXiv math.DG. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A continuously differentiable curve is regular if its velocity is never zero.

**Problem.** Every regular continuously differentiable curve on a compact interval of positive length admits a continuously differentiable parametrization with speed one.

**How the definition helps.** The arc length of a regular curve has positive continuous derivative, the speed (our own). So arc length has a continuously differentiable inverse, and using arc length as the parameter gives speed one (our own proof). Regularity is needed: on the cusp t ↦ (t², t³), the unit tangents on the two sides of 0 point in opposite directions. So no continuously differentiable unit-speed parametrization of the cusp exists.

**Wikipedia:** [Curve](https://en.wikipedia.org/wiki/Curve). It says: “A differentiable curve is said to be regular if its derivative never vanishes.”

**Sources:** none listed.

### Regular surface patches have unique tangent planes

**Remember:** A regular patch is a C¹ homeomorphism with independent partials, so every curve velocity lies in their span.

*Rules out counterexamples.* Rank \#2103. MSC 53A05 (Surfaces in Euclidean and related spaces). arXiv math.DG. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A regular surface patch is a continuously differentiable, one-to-one map from an open set in the plane into space, with continuous inverse on its image. Its two partial derivative vectors must be linearly independent at every point.

**Problem.** A regular surface patch has a unique tangent plane at each point. It is the plane of all velocities of differentiable curves in the patch through that point.

**How the definition helps.** The two partial derivative vectors span a plane, and by the chain rule the velocity of every curve in the patch lies in that plane. The inverse function theorem writes the patch locally as a graph over two coordinates, so each such curve is differentiable in the parameters (our own). At the apex of the cone x² + y² = z², the lines through the apex span all three dimensions (our own).

**Wikipedia:** [Surface (mathematics)](https://en.wikipedia.org/wiki/Surface_%28mathematics%29). It says: “Such an irregular point, where the tangent plane is undefined, is said singular.”

**Sources:** none listed.

### The first fundamental form captures all intrinsic surface geometry

**Remember:** Restricting the ambient dot product to tangent planes gives the first fundamental form, fixing lengths and angles.

*True by definition.* Rank \#1227. MSC 53A05 (Surfaces in Euclidean and related spaces). arXiv math.DG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A smooth map between surfaces is a local isometry when its derivative keeps the dot product of tangent vectors, the first fundamental form.

**Problem.** A local isometry of regular surfaces preserves the lengths of curves and the angles at which curves meet.

**How the definition helps.** A local isometry keeps dot products, so it keeps the speed of every curve and the angle between any two velocities (our own). By the chain rule the derivative sends each velocity to the velocity of the image curve (our own). Length is the integral of speed, and the angle between curves comes from the dot product of their unit tangents (our own).

**Wikipedia:** [First fundamental form](https://en.wikipedia.org/wiki/First_fundamental_form). It says: “metric properties of a surface such as length and area”

**Sources:** none listed.

### The shape operator diagonalizes normal curvature into Euler's formula

**Remember:** Symmetric S = −dN has eigenvalues κ₁, κ₂, turning normal curvature into v·Sv = κ₁cos²θ + κ₂sin²θ.

*True by definition.* Rank \#753. MSC 53A05 (Surfaces in Euclidean and related spaces). arXiv math.DG. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The shape operator S is the negative derivative of the unit normal, and the normal curvature in a unit direction v is v·Sv. S is symmetric, so it has a perpendicular basis of eigenvectors, the principal directions, whose eigenvalues are the principal curvatures.

**Problem.** Take a perpendicular unit basis of principal directions with curvatures κ₁ and κ₂. At angle θ from the first direction, the normal curvature is κ₁ cos² θ + κ₂ sin² θ.

**How the definition helps.** In the principal basis S is diagonal and v has components cos θ and sin θ, so v·Sv = κ₁cos²θ + κ₂sin²θ with no mixed term (our own).

**Wikipedia:** [Principal curvature](https://en.wikipedia.org/wiki/Principal_curvature). It says: “Without reference to a particular orthonormal basis, the principal curvatures are the eigenvalues of the shape operator, and the principal directions are its eigenvectors.”

**Sources:** none listed.

### The hyperboloid model embeds ℍⁿ in Minkowski space with linear O⁺(n,1) isometries

**Remember:** Embedding ℍⁿ as ⟨x, x⟩ = −1 in Minkowski space makes isometries linear in O⁺(n,1) and geodesics plane slices.

*True by definition.* Rank \#1712. MSC 53A35 (Non-Euclidean differential geometry), 51M10. arXiv math.DG, math.MG. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The hyperboloid (Minkowski) model defines hyperbolic n-space ℍⁿ as the forward sheet S⁺ = {x ∈ ℝ<sup>n,1</sup> : −x₀² + x₁² + ⋯ + x<sub>n</sub>² = −1, x₀ &gt; 0} endowed with the induced Riemannian metric from Minkowski space.

**Problem.** In the hyperboloid model, hyperbolic distance satisfies cosh d(x, y) = −⟨x, y⟩, every hyperbolic isometry is a linear Lorentz map in O⁺(n,1), and projecting S⁺ recovers the Beltrami–Klein and Poincaré disk models at once.

**How the definition helps.** Just as embedding Sⁿ in ℝ<sup>n+1</sup> makes spherical trigonometry linear algebra in O(n+1), placing ℍⁿ in ℝ<sup>n,1</sup> turns hyperbolic geodesics into 2-plane intersections and isometries into matrices (our own). Checking that the induced metric on S⁺ is positive definite relies on the signature (−,+,…,+) orthogonal complement of a timelike vector.

**Wikipedia:** [Hyperboloid model](https://en.wikipedia.org/wiki/Hyperboloid_model). It says: “Hyperbolic space is embedded isometrically in Minkowski space; that is, the hyperbolic distance function is inherited from Minkowski space, analogous to the way spherical distance is inherited from Euclidean distance when the n-sphere is embedded in (n+1)-dimensional Euclidean space.”

**Sources:**

- J. G. Ratcliffe, Foundations of Hyperbolic Manifolds (2019), Ch. 3

### Frenet–Serret invariants determine a space curve up to rigid motion

**Remember:** When κ &gt; 0, the orthonormal Frenet frame (T, N, B) turns κ and τ into a linear ODE fixing the curve rigidly.

*True by definition.* Rank \#2083. MSC 53A04 (Curves in Euclidean and related spaces). arXiv math.DG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For a unit-speed space curve, let T be the velocity, N the acceleration scaled to unit length, and B = T × N. The curvature κ and the torsion τ are the coefficients in T′ = κN and B′ = −τN. This needs nonzero acceleration, which is the same as positive curvature.

**Problem.** For smooth functions κ &gt; 0 and τ on an interval, there is a smooth unit-speed space curve with curvature κ and torsion τ. It is unique up to rotation and translation.

**How the definition helps.** The equations T′ = κN, N′ = −κT + τB and B′ = −τN form a linear system for the frame (our own). Its solution exists and is unique for each starting frame, and the skew-symmetric coefficients keep the frame orthonormal (our own). Integrating T gives the curve, and another start changes it by a rotation and translation (our own).

**Wikipedia:** [Torsion of a curve](https://en.wikipedia.org/wiki/Torsion_of_a_curve). It says: “coefficients in the system of differential equations for the Frenet frame”

**Sources:** none listed.

### Tubular neighborhoods identify small collars around submanifolds with normal bundles

**Remember:** Extending the zero section of the normal bundle via normal geodesics embeds a collar that retracts onto S.

*Makes the theorem clean to state or prove.* Rank \#1164. MSC 53A07 (Higher-dimensional and -codimensional surfaces in Euclidean and related n-spaces), 57R40. arXiv math.DG, math.GT. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A tubular neighborhood of an embedded submanifold S ⊂ M is an open neighborhood T of S diffeomorphic to the normal bundle N of S via a map extending the zero section N<sub>0</sub> → S.

**Problem.** Every smooth embedded submanifold S of a Riemannian manifold admits a tubular neighborhood that strongly deformation retracts onto S, making normal-bundle cohomology and Thom isomorphism theorems geometric.

**How the definition helps.** By encoding proximity to S as a diffeomorphic copy of the linear normal bundle N, nonlinear ambient geometry near S becomes linear fiberwise geometry, giving a canonical retraction (our own). The hard work goes into applying the inverse function theorem along S and shrinking the radius continuously to prevent normal rays from crossing.

**Wikipedia:** [Tubular neighborhood](https://en.wikipedia.org/wiki/Tubular_neighborhood). It says: “In mathematics, a tubular neighborhood of a submanifold of a smooth manifold is an open set around it resembling the normal bundle. The tubular neighbourhood deformation retracts onto the submanifold.”

**Sources:**

- M. W. Hirsch, Differential Topology (1976), Ch. 4

### The Schwarzian derivative vanishes precisely on projective Möbius transformations

**Remember:** Taking (f″/f′)′ − ½(f″/f′)² kills every Möbius map, giving the fundamental projective differential invariant on ℙ¹.

*True by definition.* Rank \#1106. MSC 53A20 (Projective differential geometry), 30C55. arXiv math.DG, math.CV. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Schwarzian derivative of a C³ or holomorphic function f with f′ ≠ 0 is (Sf)(z) = (f″/f′)′ − ½(f″/f′)² = f‴/f′ − (3/2)(f″/f′)².

**Problem.** The Schwarzian derivative is invariant under post-composition with Möbius transformations and vanishes identically if and only if f(z) = (az + b)/(cz + d) is itself a Möbius transformation.

**How the definition helps.** The specific coefficient −½ cancels all projective reparametrization terms in the chain rule S(g ∘ f) = ((Sg) ∘ f)(f′)² + Sf, so Möbius maps are precisely the kernel of S (our own). Linking bounds on \|Sf\| to global univalence (Nehari's criterion) or Teichmüller space uses second-order Sturm–Liouville ODEs u″ + ½(Sf)u = 0.

**Wikipedia:** [Schwarzian derivative](https://en.wikipedia.org/wiki/Schwarzian_derivative). It says: “The Schwarzian derivative of any Möbius transformation g(z) = (az+b)/(cz+d) is zero. Conversely, the Möbius transformations are the only functions with this property. Thus, the Schwarzian derivative precisely measures the degree to which a function fails to be a Möbius transformation.”

**Sources:**

- V. Ovsienko and S. Tabachnikov, Projective Differential Geometry Old and New (2005)

### Isothermal coordinates turn any surface locally into a conformal plane

**Remember:** In isothermal coordinates g = φ(dx² + dy²), angles are Euclidean and every oriented surface is a Riemann surface.

*Makes the theorem clean to state or prove.* Rank \#3081. MSC 53A05 (Surfaces in Euclidean and related spaces), 53A10. arXiv math.DG, math.CV. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Isothermal (conformal) coordinates on a Riemannian surface are local coordinates (x, y) in which the metric takes the diagonal scalar form g = φ(x, y)(dx² + dy²) for a positive smooth function φ.

**Problem.** Every smooth oriented Riemannian 2-manifold admits isothermal coordinates around every point (Gauss, Korn–Lichtenstein), making it naturally a Riemann surface with a flat-up-to-scale Laplacian.

**How the definition helps.** Because transition maps between oriented isothermal charts preserve angles and orientation, they are automatically holomorphic (our own). The analytic work is solving the Beltrami equation locally to construct isothermal charts.

**Wikipedia:** [Isothermal coordinates](https://en.wikipedia.org/wiki/Isothermal_coordinates). It says: “In mathematics, specifically in differential geometry, isothermal coordinates on a Riemannian manifold are local coordinates where the metric is conformal to the Euclidean metric.”

**Sources:**

- C. F. Gauss, Allgemeine Auflösung der Aufgabe die Theile einer gegebnen Fläche auf einer andern gegebnen Fläche so abzubilden (1822)
- M. Spivak, A Comprehensive Introduction to Differential Geometry, Vol. 4 (1979)

### Normal-valued second fundamental forms extend surface curvature to any codimension

**Remember:** Projecting ambient derivatives into the normal bundle defines II(X, Y) in any codimension, unifying principal curvatures.

*Makes the theorem clean to state or prove.* Rank \#1356. MSC 53A07 (Higher-dimensional and -codimensional surfaces in Euclidean and related n-spaces), 53B25. arXiv math.DG. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** For an immersed submanifold S in a Riemannian manifold M, the second fundamental form II is the symmetric bilinear normal-bundle-valued tensor II(X, Y) = (∇̄<sub>X</sub> Y)<sup>⊥</sup> measuring how tangent vectors bend into the normal bundle.

**Problem.** Together with the induced metric, the normal-valued second fundamental form captures all extrinsic curvature in arbitrary dimension and codimension, yielding mean curvature vectors and the higher-codimension Gauss–Codazzi–Ricci equations.

**How the definition helps.** Replacing the scalar normal projection of hypersurfaces with a full vector in the normal bundle lets every codimension share one symmetric bilinear tensor whose trace is the mean curvature vector (our own). Recovering an immersion from prescribed first and second forms requires verifying the Gauss, Codazzi, and Ricci integrability equations.

**Wikipedia:** [Second fundamental form](https://en.wikipedia.org/wiki/Second_fundamental_form). It says: “Together with the first fundamental form, it serves to define extrinsic invariants of the surface, its principal curvatures. More generally, such a quadratic form is defined for a smooth immersed submanifold in a Riemannian manifold.”

**Sources:**

- M. P. do Carmo, Riemannian Geometry (1992), Ch. 6

### Gaussian curvature as Gauss-map Jacobian makes total curvature a degree

**Remember:** Defining K as the Jacobian of the unit-normal Gauss map makes ∫K dA equal 4π times its spherical degree.

*True by definition. Confidence: medium.* Rank \#905. MSC 53A05 (Surfaces in Euclidean and related spaces), 55M25. arXiv math.DG. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** For an oriented surface in ℝ³, the unit normal map sends each point to its unit normal on the sphere. Gaussian curvature is the Jacobian of this map, the signed factor by which the map scales area.

**Problem.** A closed oriented surface immersed in ℝ³ has total Gaussian curvature equal to 4π times the degree of its unit normal map.

**How the definition helps.** Total curvature is then the integral of the pulled-back area form of the sphere, which equals the degree times the sphere's area 4π. The work moves to the degree formula for integrals of pulled-back forms (our own comparison). Agreement with the product of principal curvatures holds because the derivative of the normal map is minus the shape operator (our own).

**Wikipedia:** [Gauss map](https://en.wikipedia.org/wiki/Gauss_map). It says: “The Jacobian determinant of the Gauss map is equal to Gaussian curvature”

**Sources:** none listed.

### Zero tangential acceleration turns surface geodesics into a second-order ODE

**Remember:** A surface geodesic has acceleration normal to the tangent plane, so initial position and velocity fix it uniquely.

*True by definition.* Rank \#903. MSC 53A05 (Surfaces in Euclidean and related spaces). arXiv math.DG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** On a smooth surface in space, a geodesic is a parametrized curve whose acceleration is perpendicular to the tangent plane.

**Problem.** On a smooth surface, a point and an initial tangent vector determine a unique local geodesic.

**How the definition helps.** In a chart, this condition says that the coordinates solve a smooth second-order differential equation (our own). The existence and uniqueness theorem for such equations gives exactly one local solution for each starting point and starting velocity.

**Wikipedia:** [Geodesic](https://en.wikipedia.org/wiki/Geodesic). It says: “It has a unique solution, given an initial position and an initial velocity.”

**Sources:** none listed.

### Constant mean curvature characterizes Delaunay surfaces and Alexandrov spheres

**Remember:** Constant mean curvature H makes bubbles area-critical at fixed volume, forcing compact embedded ones to be spheres.

*True by definition.* Rank \#7671. MSC 53A10 (Minimal surfaces in differential geometry, surfaces with prescribed mean curvature), 53C42. arXiv math.DG. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A constant-mean-curvature (CMC) surface in ℝ³ is an immersed surface whose mean curvature H = ½(κ₁ + κ₂) is constant everywhere, generalizing minimal surfaces (H = 0) to critical points of area under volume-preserving variations.

**Problem.** Every compact embedded CMC surface in ℝ³ is a round sphere (Alexandrov), every immersed genus-0 CMC surface is a round sphere (Hopf), and the rotational CMC surfaces are precisely Delaunay's conic roulettes.

**How the definition helps.** Fixing H = const turns the Young–Laplace equilibrium condition into a single elliptic equation whose quadratic Hopf differential is holomorphic and whose symmetry under plane reflections yields Alexandrov's theorem (our own). Constructing non-spherical immersed higher-genus CMC surfaces like Wente's torus requires delicate PDE gluing and integrable-systems methods.

**Wikipedia:** [Constant-mean-curvature surface](https://en.wikipedia.org/wiki/Constant-mean-curvature_surface). It says: “Subsequently, A. D. Alexandrov proved that a compact embedded surface in ℝ³ with constant mean curvature H≠0 must be a sphere, and H. Hopf proved that a sphere immersed in ℝ³ with constant mean curvature H≠0 must be a round sphere.”

**Sources:**

- H. Hopf, Differential Geometry in the Large (1983)

### Adding ∞ in Möbius geometry unifies circles and lines under conformal transformations

**Remember:** Compactifying ℝⁿ to Sⁿ via ∞ turns lines into circles through ∞ and makes conformal maps act transitively on spheres.

*Makes the theorem clean to state or prove.* Rank \#7437. MSC 53A31 (Differential geometry of submanifolds of Möbius space), 51B10. arXiv math.DG, math.MG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Möbius geometry studies submanifolds of the conformal sphere Sⁿ = ℝⁿ ∪ {∞} modulo the Möbius group generated by inversions in spheres and reflections in hyperplanes.

**Problem.** In Möbius geometry, straight lines become spheres passing through ∞, every angle-preserving transformation of Sⁿ (n ≥ 3) is a Möbius map (Liouville's theorem), and submanifolds acquire conformally invariant geometry.

**How the definition helps.** Adjoining a single point at infinity removes the artificial split between hyperplanes and spheres, placing both on equal footing as round hyperspheres in the projective light cone of ℝ<sup>n+1,1</sup> (our own). Proving Liouville's rigidity theorem in dimension n ≥ 3 requires computing the conformal compatibility equations.

**Wikipedia:** [Möbius geometry](https://en.wikipedia.org/wiki/M%C3%B6bius_geometry). It says: “In mathematics, Möbius geometry is a branch of geometry — specifically a subfield of conformal geometry — which deals with the study of geometric objects in the extended complex plane.”

**Sources:**

- U. Hertrich-Jeromin, Introduction to Möbius Differential Geometry (2003)

### Horospheres as infinite-radius hyperbolic spheres have flat Euclidean geometry

**Remember:** Taking the limit of tangent hyperbolic spheres as radius → ∞ yields horospheres that are intrinsically flat Euclidean spaces.

*True by definition.* Rank \#6749. MSC 53A35 (Non-Euclidean differential geometry), 53C20. arXiv math.DG, math.GT. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A horosphere in hyperbolic n-space ℍⁿ is the limit of a sequence of increasing hyperspheres sharing a fixed tangent hyperplane and point of tangency as their radii tend to infinity.

**Problem.** Although extrinsically curved with principal curvatures all equal to 1, every horosphere in ℍⁿ has zero intrinsic sectional curvature (is isometric to ℝ<sup>n−1</sup>) and meets every asymptotic geodesic orthogonally.

**How the definition helps.** In the upper half-space model, sending the tangency point to ∞ turns a horosphere into a horizontal hyperplane x<sub>n</sub> = c where the metric dx²/c² is visibly Euclidean (our own). This flat geometry of horospheres underpins cusp cross-sections of finite-volume hyperbolic manifolds via Margulis's lemma.

**Wikipedia:** [Horosphere](https://en.wikipedia.org/wiki/Horosphere). It says: “A horosphere can also be described as the limit of the hyperspheres that share a tangent hyperplane at a given point, as their radii go towards infinity. In Euclidean geometry, such a "hypersphere of infinite radius" would be a hyperplane, but in hyperbolic geometry it is a horosphere (a curved surface).”

**Sources:**

- W. P. Thurston, Three-Dimensional Geometry and Topology (1997)

### Geodesic energy turns Clairaut's relation into a conservation law

**Remember:** Variational path energy ½∫\|γ′\|² dt makes rotational symmetry yield Clairaut's constant ρ sin ψ along geodesics.

*True by definition.* Rank \#7783. MSC 53A05 (Surfaces in Euclidean and related spaces). arXiv math.DG. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The energy of a path is half the integral of its speed squared. Define a geodesic as a critical point of energy among paths with fixed endpoints.

**Problem.** Along a unit-speed geodesic on a surface of revolution away from its axis, ρ sin ψ stays constant. Here ρ is the distance from the axis, and ψ is the signed angle from the meridian to the geodesic tangent.

**How the definition helps.** On a surface of revolution, with meridian distance u and rotation angle φ, the energy integrand is ½(u′² + ρ(u)²φ′²), which does not involve φ. So the Euler–Lagrange equation for φ says that ρ²φ′ is constant (our own). At unit speed, ρφ′ is the velocity component along the parallel, which is sin ψ (our own), so ρ sin ψ is constant. That critical points of energy are geodesics in the usual sense is the first variation formula (our own).

**Wikipedia:** [Clairaut's relation (differential geometry)](https://en.wikipedia.org/wiki/Clairaut%27s_relation_%28differential_geometry%29). It says: “ρ sin ψ is constant along γ.”

**Sources:** none listed.

### Dual-vector screw axes turn Chasles's theorem into a single screw displacement

**Remember:** Pairing angular and linear velocity into a dual screw makes every 3D rigid motion a rotation plus slide on one axis.

*True by definition.* Rank \#5768. MSC 53A17 (Differential geometric aspects in kinematics), 70B10. arXiv math.DG, cs.RO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A screw (twist) in 3D rigid-body kinematics is a pair of vectors (ω, v) encoding a line's Plücker coordinates together with a pitch, unifying angular and linear velocities or forces and moments in one algebraic object.

**Problem.** By Chasles's theorem, every orientation-preserving rigid displacement in ℝ³ is a single screw motion—a rotation about a unique screw axis combined with a translation parallel to that axis.

**How the definition helps.** Encoding lines and pitches as dual vectors (elements of 𝔰𝔢(3)) lets rotation and translation compose inside one linear algebra, so decomposing any rigid motion into a screw axis is immediate (our own). Computing reciprocal screws and singularities of parallel mechanisms shifts the work to Grassmann–Cayley line geometry.

**Wikipedia:** [Screw theory](https://en.wikipedia.org/wiki/Screw_theory). It says: “Screw theory provides a mathematical formulation for the geometry of lines which is central to rigid body dynamics, where lines form the screw axes of spatial movement and the lines of action of forces. ... Chasles' theorem proves that any change between two rigid object poses can be performed by a single screw.”

**Sources:**

- R. S. Ball, A Treatise on the Theory of Screws (1900)

### Harmonic coordinates rule out compact minimal surfaces in ℝ³

**Remember:** A surface in ℝ³ is minimal iff its coordinates are harmonic, so the maximum principle forbids compact ones.

*True by definition.* Rank \#2427. MSC 53A10 (Minimal surfaces in differential geometry, surfaces with prescribed mean curvature), 53A05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Call a surface in ℝ³ minimal when its three position coordinates are harmonic functions on it, that is, they solve the surface Laplace equation.

**Problem.** There is no nonempty smooth compact minimal surface without boundary in three-dimensional Euclidean space.

**How the definition helps.** Harmonic functions obey the maximum principle: one that attains a maximum on a connected surface is constant. On a compact component each coordinate attains its maximum, so all three coordinates are constant (our own). Then the component is a single point, which is not a regular surface (our own). This agrees with the zero mean curvature definition, since the surface Laplacian of position is a multiple of the mean curvature vector (our own).

**Wikipedia:** [Minimal surface](https://en.wikipedia.org/wiki/Minimal_surface). It says: “there are no compact complete minimal surfaces in ℝ³”

**Sources:** none listed.

### The Darboux angular-velocity vector ω = τT + κB unifies Frenet–Serret frame motion

**Remember:** Defining the Darboux vector ω = τT + κB turns all three Frenet–Serret equations into E′ = ω × E.

*True by definition.* Rank \#9529. MSC 53A17 (Differential geometric aspects in kinematics), 53A04. arXiv math.DG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a unit-speed space curve with Frenet frame (T, N, B), curvature κ, and torsion τ, the Darboux vector is the angular velocity vector ω = τT + κB of the moving frame.

**Problem.** The entire Frenet–Serret system collapses to the single kinematic cross-product law T′ = ω × T, N′ = ω × N, B′ = ω × B, directly interpreting κ as rotation about B and τ as rotation about T.

**How the definition helps.** Since skew-symmetric 3×3 matrices act on ℝ³ by cross products with a unique axial vector, the skew-symmetric Frenet matrix immediately yields ω = τT + κB (our own). Integrating the frame evolution for prescribed κ(s) and τ(s) still requires solving a Riccati or matrix ODE.

**Wikipedia:** [Darboux vector](https://en.wikipedia.org/wiki/Darboux_vector). It says: “In terms of the Frenet–Serret apparatus, the Darboux vector ω can be expressed as ω = τT + κB and it has the following symmetrical properties: ω × T = T′, ω × N = N′, ω × B = B′.”

**Sources:**

- B. O'Neill, Elementary Differential Geometry (2006), Ch. 2

### Normal projection gives Meusnier's theorem for surface curves

**Remember:** Defining normal curvature as γ″·n makes it depend only on tangent direction, giving Meusnier's theorem at once.

*True by definition.* Rank \#7978. MSC 53A05 (Surfaces in Euclidean and related spaces). arXiv math.DG. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a unit-speed curve γ on a surface with unit normal n, the normal curvature is γ″·n, the part of the acceleration along n.

**Problem.** Two smooth unit-speed curves through the same surface point with the same tangent line have the same normal curvature. It is the signed curvature of the normal section, the curve cut by the plane through n and that tangent line.

**How the definition helps.** Differentiating γ′·n = 0 along the curve gives γ″·n = −v·Dn(v), where v = γ′ and Dn(v) is the derivative of n along v (our own). This expression depends only on v, and replacing v by −v leaves it unchanged (our own). The normal section accelerates along n, so its normal curvature is its signed curvature (our own).

**Wikipedia:** [Meusnier's theorem](https://en.wikipedia.org/wiki/Meusnier%27s_theorem). It says: “having the same tangent line at p also have the same normal curvature at p”

**Sources:** none listed.

### Ruled and doubly ruled surfaces capture projectively invariant line-swept geometry

**Remember:** Defining ruled surfaces as one-parameter sweeps of lines immediately makes them projectively invariant with K ≤ 0.

*True by definition.* Rank \#1565. MSC 53A25 (Differential line geometry), 53A05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A surface in ℝ³ (or ℙ³) is ruled if through every point lies a straight line contained in the surface, and doubly ruled if two distinct lines on the surface pass through each point.

**Problem.** Being ruled or doubly ruled is preserved by all projective maps, every smooth ruled surface has K ≤ 0, and the plane is the unique surface carrying at least three distinct lines through every point.

**How the definition helps.** Because each ruling has zero curvature in ℝ³, its normal curvature vanishes at every point, forcing principal curvatures of opposite sign (K ≤ 0) and projective invariance directly from lines mapping to lines (our own). Classifying all doubly ruled surfaces as nondegenerate quadrics (hyperbolic paraboloids and one-sheet hyperboloids) uses projective incidence geometry.

**Wikipedia:** [Ruled surface](https://en.wikipedia.org/wiki/Ruled_surface). It says: “A surface is doubly ruled if through every one of its points there are two distinct lines that lie on the surface. ... The plane is the only surface which contains at least three distinct lines through each of its points (Fuchs &amp; Tabachnikov 2007). The properties of being ruled or doubly ruled are preserved by projective maps.”

**Sources:**

- D. Fuchs and S. Tabachnikov, Mathematical Omnibus (2007)

### Signed curvature determines a plane curve through inflections

**Remember:** Signed curvature is the turning rate θ′ of a continuous tangent angle, fixing a plane curve even where κ = 0.

*True by definition.* Rank \#1774. MSC 53A04 (Curves in Euclidean and related spaces). arXiv math.DG. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a unit-speed plane curve, let θ be a continuous angle of its unit tangent. Its signed curvature is θ′, the rate of turning with left turns positive, so it records which way the curve turns (our own).

**Problem.** Every continuous function on an interval is the signed curvature of a twice continuously differentiable unit-speed plane curve. The curve is unique up to translation and rotation.

**How the definition helps.** Integrating the signed curvature gives the tangent angle up to a constant, which is a rotation (our own). Integrating the unit tangent (cos θ, sin θ) then gives the curve up to a translation (our own). A continuous angle exists because the tangent is continuous on an interval (our own).

**Wikipedia:** [Curvature](https://en.wikipedia.org/wiki/Curvature). It says: “Curvature measures the angular rate of change of the direction of the tangent line”

**Sources:** none listed.

### Sphere inversion makes stereographic projection preserve angles

**Remember:** Defining stereographic projection as radius-√2 sphere inversion makes conformality follow from inversion.

*True by definition.* Rank \#1474. MSC 53A05 (Surfaces in Euclidean and related spaces). arXiv math.DG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The inversion centred at a point N with radius √2 sends each point P ≠ N to N + 2(P − N)/\|P − N\|². Define stereographic projection from the pole N of the unit sphere as this inversion, restricted to the sphere minus N.

**Problem.** Stereographic projection preserves angles between smooth regular curves crossing away from the projection pole.

**How the definition helps.** The derivative of an inversion is a reflection times a positive scale, and both keep angles (our own). This inversion maps the sphere minus N onto the equatorial plane (our own). The point P and its image lie on one line through N, so the inversion is the usual projection (our own).

**Wikipedia:** [Stereographic projection](https://en.wikipedia.org/wiki/Stereographic_projection). It says: “Stereographic projection is conformal, meaning that it preserves the angles at which curves cross each other”

**Sources:** none listed.

### Asymptotic curves have tangent osculating planes, making them projectively invariant

**Remember:** Curves whose osculating plane matches the surface tangent plane have zero normal curvature and survive projective maps.

*True by definition.* Rank \#3475. MSC 53A20 (Projective differential geometry), 53A05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An asymptotic curve on a surface is a curve everywhere tangent to an asymptotic direction—a direction of zero normal curvature, equivalently a curve whose osculating plane at each point coincides with the surface's tangent plane.

**Problem.** Asymptotic curves exist precisely where Gaussian curvature K ≤ 0, remain invariant under every projective transformation of ℝℙ³, and form the characteristic coordinates of hyperbolic surfaces such as pseudospheres.

**How the definition helps.** Because projective transformations map lines to lines and preserve osculating-plane contact with a tangent plane, defining asymptotic curves by contact order makes projective invariance immediate (our own). Proving Beltrami–Enneper's formula τ² = −K along asymptotic curves requires differentiating the Frenet frame.

**Wikipedia:** [Asymptotic curve](https://en.wikipedia.org/wiki/Asymptotic_curve). It says: “An asymptotic direction is a direction along which the normal curvature is zero ... An asymptotic curve is a curve such that, at each point, the plane tangent to the surface is an osculating plane of the curve. Asymptotic directions can only occur when the Gaussian curvature is negative (or zero).”

**Sources:**

- M. P. do Carmo, Differential Geometry of Curves and Surfaces (1976), Ch. 3

### Polyhedral angular defect makes Descartes's theorem discrete Gauss–Bonnet

**Remember:** Angular defect 2π − Σθ concentrates all Gaussian curvature at vertices, summing to 2πχ on closed polyhedra.

*Makes the theorem clean to state or prove.* Rank \#7010. MSC 53A70 (Discrete differential geometry), 51M20, 52B70. arXiv math.DG, math.MG. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The angular defect at a vertex of a closed polyhedral surface is 2π minus the sum of the face angles there. It is the Gaussian curvature concentrated at that vertex, and the flat faces and edges carry none (our own).

**Problem.** On a polyhedral sphere the angular defects sum to 4π. On any closed polyhedral surface they sum to 2π times its Euler characteristic.

**How the definition helps.** Triangulate the faces, which keeps the defects, and count V vertices, E edges and F triangles (our own). The triangle angles sum to πF, so the total defect is 2πV − πF (our own). Each edge lies on two triangles, so 3F = 2E and the total is 2π(V − E + F). A sphere has Euler characteristic 2.

**Wikipedia:** [Angular defect](https://en.wikipedia.org/wiki/Angular_defect). It says: “the integral of curvature at a vertex is equal to the defect there (by definition).”

**Sources:** none listed.

### Stationary curvature lets circles satisfy the four-vertex theorem

**Remember:** Defining a vertex by κ′ = 0 lets constant-curvature circles satisfy the four-vertex theorem automatically.

*Makes the theorem clean to state or prove.* Rank \#4265. MSC 53A04 (Curves in Euclidean and related spaces). arXiv math.DG. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A vertex of a smooth regular plane curve is a point where the signed curvature has derivative zero with respect to arc length.

**Problem.** Every smooth regular simple closed plane curve has at least four distinct vertices.

**How the definition helps.** Every point of a circle, and of any arc of constant curvature, is a vertex. So the circle satisfies the theorem at once and needs no separate case. Curvature extremes are vertices, and a global argument finds four of them on curves whose curvature varies (our own).

**Wikipedia:** [Four vertex theorem](https://en.wikipedia.org/wiki/Four_vertex_theorem). It says: “In a circle, every point is both a local maximum and a local minimum of curvature, so there are infinitely many vertices.”

**Paper or page:** [Moon in a puddle and the four-vertex theorem](https://arxiv.org/abs/2107.08455v1). It says: “Any smooth regular simple plane curve is supported by its osculating circlines at 4 distinct points; two from inside and two from outside.”

**Sources:**

- [Anton Petrunin and Sergio Zamora Barrera, Moon in a Puddle and the Four-Vertex Theorem, Theorem 2](https://arxiv.org/abs/2107.08455v1)

### Defining Dupin cyclides by sphere inversion makes them double sphere-envelopes

**Remember:** Inverting a circular torus, cylinder, or cone produces every Dupin cyclide, preserving both families of tangent spheres.

*True by definition.* Rank \#7798. MSC 53A31 (Differential geometry of submanifolds of Möbius space), 53A05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Dupin cyclide is any surface in ℝ³ ∪ {∞} obtained from a circular torus, cylinder, or double cone by geometric inversion in a sphere.

**Problem.** Dupin cyclides are precisely the surfaces that are envelopes of one-parameter families of spheres (channel surfaces) in two distinct ways, with all curvature lines being circles or lines.

**How the definition helps.** Since sphere inversions map spheres and planes to spheres and planes while preserving tangency and curvature lines, inverting the two obvious sphere families of a torus immediately generates every Dupin cyclide (our own). Proving the converse—that every surface with circular curvature lines is a Dupin cyclide—requires Maxwell's and Dupin's classification.

**Wikipedia:** [Dupin cyclide](https://en.wikipedia.org/wiki/Dupin_cyclide). It says: “In mathematics, a Dupin cyclide or cyclide of Dupin is any geometric inversion of a standard torus, cylinder or double cone. ... The key property of a Dupin cyclide is that it is a channel surface (envelope of a one-parameter family of spheres) in two different ways.”

**Sources:**

- T. E. Cecil, Lie Sphere Geometry (2008)

### Signed area extends the isoperimetric inequality to crossings

**Remember:** Signed area ½∫(x dy − y dx) weights regions by winding number, so Green's theorem works on crossing loops.

*Makes the theorem clean to state or prove.* Rank \#1557. MSC 53A04 (Curves in Euclidean and related spaces). arXiv math.DG. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The signed area A of a closed plane curve is half the integral of x dy − y dx once around it. It counts each region as many times as the curve winds around it, so it needs no inside.

**Problem.** For a smooth regular closed plane curve of length L, 4π\|A\| ≤ L². Thus a circle encloses the largest area among simple closed curves of a fixed length.

**How the definition helps.** The signed area pairs the position with the rotated velocity, which needs no simple curve (our own). Center the mean position at zero and use unit speed (our own). Then Cauchy–Schwarz and Wirtinger’s inequality give \|A\| ≤ L²/(4π), and Green’s theorem makes \|A\| the ordinary area for simple curves (our own).

**Wikipedia:** [Green's theorem](https://en.wikipedia.org/wiki/Green%27s_theorem). It says: “Green's theorem can be used to compute area by line integral.”

**Sources:** none listed.

### Turning angles as vertex curvature extend Fenchel's theorem to polygons

**Remember:** Defining polygon vertex curvature as the turning angle makes total curvature the spherical tangent-loop length.

*Makes the theorem clean to state or prove.* Rank \#8948. MSC 53A04 (Curves in Euclidean and related spaces). arXiv math.DG, math.MG. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The curvature of a polygon at a vertex is its turning angle, the angle between the incoming and outgoing edge directions. Its total curvature is the sum of its turning angles.

**Problem.** Fenchel's theorem: a closed space curve, smooth or polygonal, has total curvature at least 2π. Equality holds exactly when the curve is planar and convex.

**How the definition helps.** Total curvature is the length of the tangent indicatrix, the path of the unit tangent on the unit sphere (our own). For a polygon, great-circle arcs join successive edge directions, and each arc has the length of one turning angle (our own). A closed curve's indicatrix lies in no open hemisphere, and such a closed spherical curve has length at least 2π (our own). So one proof covers smooth and polygonal curves.

**Paper or page:** [Discrete curvature](https://arxiv.org/abs/2502.09353), [Discrete curvature](https://arxiv.org/abs/2502.09353). It says: “The total curvature of a closed space curve is bigger or equal 2π: ∫ₐᵇ κ dt ≥ 2π, respectively ∑ᵢ₌₁ⁿ κᵢ ≥ 2π. The equality takes place if and only if the curve is planar and convex.”

**Sources:**

- [I. Izmestiev, Discrete curvature, Internationale Mathematische Nachrichten 250 (2022) 1–23, arXiv:2502.09353](https://arxiv.org/abs/2502.09353)
- [W. Fenchel, Über Krümmung und Windung geschlossener Raumkurven, Mathematische Annalen 101 (1929) 238–252](https://doi.org/10.1007/bf01454836)

### Riemannian metrics turn smooth manifolds into intrinsic metric spaces

**Remember:** A smooth inner product on each tangent space defines lengths, angles, volumes, and distance intrinsically.

*True by definition.* Rank \#323. MSC 53B20 (Local Riemannian geometry), 53C20. arXiv math.DG. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Riemannian metric g on a smooth manifold M is a smoothly varying positive-definite symmetric inner product g<sub>p</sub> on each tangent space T<sub>p</sub> M. The length of a smooth curve γ is ∫√g(γ′, γ′) dt, and Riemannian distance is the infimum of curve lengths between two points.

**Problem.** Every connected smooth manifold with a Riemannian metric becomes a metric space whose distance topology agrees with the manifold topology, enabling intrinsic geometry without an ambient space.

**How the definition helps.** Positive-definite tangent inner products reduce local metric estimates to Euclidean norms in charts, proving that infimal curve length separates distinct points and recovers open balls (our own). Every paracompact manifold admits a Riemannian metric via partitions of unity.

**Wikipedia:** [Riemannian manifold](https://en.wikipedia.org/wiki/Riemannian_manifold). It says: “Formally, a Riemannian metric (or just a metric) on a smooth manifold is a smoothly varying choice of inner product for each tangent space of the manifold.”

**Sources:**

- B. Riemann, Über die Hypothesen, welche der Geometrie zu Grunde liegen (1854)
- M. P. do Carmo, Riemannian Geometry (1992)

### Metric compatibility and zero torsion uniquely fix the Levi-Civita connection

**Remember:** Requiring a connection to preserve the metric and have zero torsion determines it uniquely via Koszul's formula.

*Makes the theorem clean to state or prove.* Rank \#137. MSC 53B05 (Linear and affine connections), 53B20. arXiv math.DG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A connection is metric-compatible when differentiating an inner product obeys the product rule, X(g(Y,Z)) = g(∇ₓY,Z) + g(Y,∇ₓZ). It is torsion-free when ∇ₓY − ∇ᵧX = \[X,Y\], the Lie bracket.

**Problem.** On any Riemannian manifold there is exactly one affine connection that is torsion-free and metric-compatible, the Levi-Civita connection.

**How the definition helps.** Cycling X, Y and Z in the product rule with zero torsion gives the Koszul formula for 2g(∇ₓY,Z) from g and brackets alone (our own). Nondegeneracy of g then fixes ∇ₓY. Conversely the Koszul formula defines a connection with both properties (our own).

**Wikipedia:** [Fundamental theorem of Riemannian geometry](https://en.wikipedia.org/wiki/Fundamental_theorem_of_Riemannian_geometry), [Levi-Civita connection](https://en.wikipedia.org/wiki/Levi-Civita_connection). It says: “on any Riemannian manifold (or pseudo-Riemannian manifold) there is a unique affine connection that is torsion-free and metric-compatible, called the Levi-Civita connection”

**Sources:**

- [T. Levi-Civita, Nozione di parallelismo in una varietà qualunque e conseguente specificazione geometrica della curvatura riemanniana, Rendiconti del Circolo Matematico di Palermo 42 (1917) 173–204](https://doi.org/10.1007/BF03014898)

### Intrinsic Gaussian curvature makes Gauss's Theorema Egregium immediate

**Remember:** Defining Gaussian curvature from the Levi-Civita connection makes invariance under local isometries automatic.

*True by definition.* Rank \#189. MSC 53B20 (Local Riemannian geometry), 53A05, 74K25. arXiv math.DG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Levi-Civita connection of a surface is the rule for differentiating tangent vector fields that the metric alone determines. Define the Gaussian curvature of the surface as the sectional curvature of this connection, a function that the metric alone determines.

**Problem.** A local isometry between surfaces in Euclidean three-space preserves Gaussian curvature. So it preserves the product of the principal curvatures.

**How the definition helps.** A local isometry preserves the metric, so it preserves the Levi-Civita connection and its curvature (our own argument). The Gauss equation, which equates this curvature with the product of the principal curvatures, does the remaining work.

**Wikipedia:** [Theorema Egregium](https://en.wikipedia.org/wiki/Theorema_Egregium). It says: “The Gaussian curvature of a surface is invariant under local isometry.”

**Sources:** none listed.

### Lorentzian signature partitions tangent spaces into causal light cones

**Remember:** Signature (−, +, …, +) splits tangent vectors intrinsically into timelike, null, and spacelike light cones.

*True by definition.* Rank \#1411. MSC 53B30 (Local differential geometry of Lorentz metrics, indefinite metrics), 53C50. arXiv math.DG, gr-qc. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A pseudo-Riemannian metric on a smooth manifold is a smoothly varying nondegenerate symmetric bilinear form on each tangent space. A Lorentzian metric has signature (−, +, …, +), classifying nonzero tangent vectors v as timelike (g(v,v) &lt; 0), null (g(v,v) = 0), or spacelike (g(v,v) &gt; 0).

**Problem.** Lorentzian signature intrinsically defines light cones and local causality on curved spacetime without coordinates, while preserving the unique Levi-Civita connection.

**How the definition helps.** Nondegeneracy alone suffices for Koszul's formula to produce a unique metric-compatible torsion-free connection, while the single negative eigenvalue creates a double light cone separating past and future at every event (our own).

**Wikipedia:** [Pseudo-Riemannian manifold](https://en.wikipedia.org/wiki/Pseudo-Riemannian_manifold). It says: “A special case used in general relativity is a four-dimensional Lorentzian manifold for modeling spacetime, where tangent vectors can be classified as timelike, null, and spacelike.”

**Sources:**

- B. O'Neill, Semi-Riemannian Geometry with Applications to Relativity (1983)

### Counting exterior corner angles extends Gauss–Bonnet to polygons

**Remember:** Adding signed exterior turning angles to boundary geodesic curvature extends Gauss–Bonnet to polygonal regions.

*Makes the theorem clean to state or prove.* Rank \#1625. MSC 53B20 (Local Riemannian geometry), 53C21. arXiv math.DG. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Orient a piecewise smooth regular boundary with the surface on its left. Its total geodesic curvature is the integral of signed geodesic curvature along smooth arcs plus the sum of signed exterior turning angles at corners.

**Problem.** For a compact oriented Riemannian surface with piecewise smooth regular boundary, integrated Gaussian curvature plus total boundary geodesic curvature equals 2π times its Euler characteristic. For a geodesic triangle bounding a disk, the interior angle sum is π plus the integrated Gaussian curvature inside.

**How the definition helps.** The signed corner terms let Gauss–Bonnet cover smooth boundaries and polygons in one formula (our own). On a geodesic triangle the smooth sides contribute zero, and each corner contributes π minus its interior angle. The disk has Euler characteristic one, giving the angle sum.

**Wikipedia:** [Gauss–Bonnet theorem](https://en.wikipedia.org/wiki/Gauss%E2%80%93Bonnet_theorem). It says: “plus the sum of the angles by which the smooth portions turn at the corners of the boundary.”

**Sources:** none listed.

### Pulling back the metric via FᵀF measures finite strain without rigid rotations

**Remember:** Defining finite strain from the metric pullback C = FᵀF cancels rigid rotations and vanishes iff the map is isometric.

*True by definition.* Rank \#6250. MSC 53B50 (Applications of local differential geometry to the sciences), 74B20. arXiv math.DG, physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In finite-strain continuum mechanics of a smooth deformation χ: Ω → ℝ³, the deformation gradient is F = Dχ and the right Cauchy–Green tensor C = FᵀF is the pullback χ\*g<sub>Euc</sub> of the spatial Euclidean metric to the reference body.

**Problem.** Because C = FᵀF is invariant under all spatial rigid motions χ ↦ Qχ + b (Q ∈ SO(3)), a deformation is locally a rigid body motion if and only if C = I (zero Green–Lagrange strain ½(C − I)).

**How the definition helps.** Pulling back the ambient Euclidean metric replaces displacement gradients with an intrinsic Riemannian metric on the reference body, so frame indifference is automatic (our own). Determining when a prescribed metric tensor C on a body comes from an actual embedding in ℝ³ is Saint-Venant's compatibility condition—vanishing of the Riemann curvature tensor of C.

**Wikipedia:** [Finite strain theory](https://en.wikipedia.org/wiki/Finite_strain_theory). It says: “The deformation gradient tensor is a quantity related to both the reference and current configuration, and expresses motion locally around a point. ... The material deformation gradient tensor F(X, t) is a second-order tensor that represents the gradient of the smooth and invertible mapping function χ(X, t), which describes the motion of a continuum.”

**Sources:**

- J. E. Marsden and T. J. R. Hughes, Mathematical Foundations of Elasticity (1983)

### Hopf–Rinow equates metric completeness with geodesic completeness

**Remember:** A connected Riemannian manifold is metrically complete iff all geodesics extend forever, giving shortest paths.

*Makes the theorem clean to state or prove.* Rank \#1732. MSC 53C22 (Geodesics in global differential geometry), 53C21. arXiv math.DG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A connected Riemannian manifold is metrically complete if every Cauchy sequence for its Riemannian distance converges in the manifold. It is geodesically complete if every geodesic extends to all values of its parameter.

**Problem.** On a connected finite-dimensional Riemannian manifold without boundary, metric completeness, compactness of every closed bounded set, and geodesic completeness are equivalent. Under these conditions a shortest geodesic joins any two points.

**How the definition helps.** The Hopf–Rinow theorem proves the equivalences and the existence of shortest geodesics. The metric definition names the condition that is easiest to check, for example on every compact manifold (our own).

**Wikipedia:** [Hopf–Rinow theorem](https://en.wikipedia.org/wiki/Hopf%E2%80%93Rinow_theorem). It says: “Let (M, g) be a connected and smooth Riemannian manifold without boundary. Then the following statements are equivalent”

**Sources:**

- [H. Hopf and W. Rinow, Ueber den Begriff der vollständigen differentialgeometrischen Fläche, Commentarii Mathematici Helvetici 3 (1931) 209–225](https://doi.org/10.1007/BF01601813)
- [C. J. Atkin, The Hopf–Rinow theorem is false in infinite dimensions, Bulletin of the London Mathematical Society 7 (1975) 261–266](https://doi.org/10.1112/blms/7.3.261)

### Minimizing energy instead of length picks out constant-speed geodesics

**Remember:** Energy ½∫\|γ′\|² penalizes uneven speed by Cauchy–Schwarz, so its critical points are constant-speed geodesics.

*Makes the theorem clean to state or prove.* Rank \#53. MSC 53C22 (Geodesics in global differential geometry), 58E10. arXiv math.DG. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a piecewise smooth path γ on \[a,b\], the length is L = ∫\|γ′\| dt and the energy is E = ½∫\|γ′\|² dt. Length ignores the pace of the path, but energy penalizes uneven speed.

**Problem.** Among paths between fixed endpoints on a fixed interval \[a,b\] with a &lt; b, energy minimizers are precisely constant-speed length minimizers. They satisfy the geodesic equation.

**How the definition helps.** By the Cauchy–Schwarz inequality, L² ≤ 2(b − a)E, with equality exactly at constant speed (our own). So an energy minimizer must have constant speed and least length, since a shorter path reparametrized at constant speed would have less energy (our own argument). Conversely a constant-speed length minimizer attains the least energy. The Euler–Lagrange equation of energy is the geodesic equation.

**Wikipedia:** [Geodesic](https://en.wikipedia.org/wiki/Geodesic). It says: “paths that are minima of L can be arbitrarily re-parameterized (without changing their length), while minima of E cannot.”

**Sources:** none listed.

### Splitting ribbon linking into writhe and twist makes DNA obey Lk = Wr + Tw

**Remember:** Modeling closed DNA as a framed space-curve ribbon splits topological linking into geometric writhe plus twist: Lk = Wr + Tw.

*True by definition.* Rank \#5971. MSC 53Z10 (Applications of differential geometry to biology), 53A04, 92C40. arXiv math.DG, q-bio.BM. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A smooth closed ribbon (X, U) pairs a closed space curve X(s) with a smooth unit normal vector field U(s) ⊥ X′(s), encoding two complementary edges X and X + εU (such as the two strands of circular DNA).

**Problem.** By the Călugăreanu–White–Fuller theorem, the topological Gauss linking number Lk of a closed ribbon equals the sum of its global axis writhe Wr and local strand twist Tw, so enzymes changing twist directly drive 3D DNA supercoiling.

**How the definition helps.** Because Lk is an integer topological invariant unchanged by smooth non-crossing deformations, decomposing it into the geometric integrals Tw and Wr immediately couples local helical winding to global 3D coiling (our own). Computing Lk = Tw + Wr evaluates the Gauss double integral on X × (X + εU) as ε → 0.

**Wikipedia:** [Ribbon (mathematics)](https://en.wikipedia.org/wiki/Ribbon_%28mathematics%29). It says: “A ribbon denoted by (X, U) includes a curve X ... and a unit vector U(s) perpendicular to ∂X/∂s at each point. Ribbons have seen particular application as regards DNA. ... The ribbon concept plays an important role in the Călugăreanu formula, that states that Lk = Wr + Tw.”

**Sources:**

- J. H. White, Self-linking and the Gauss integral in higher dimensions, Amer. J. Math. 91 (1969) 693–728

### Potential energy surfaces turn molecular reactions into saddles on shape space

**Remember:** Graphing electronic energy over mass-weighted nuclear coordinates makes molecules minima and transition states saddles.

*Makes the theorem clean to state or prove.* Rank \#3101. MSC 53Z15 (Applications of differential geometry to chemistry), 81V55. arXiv math.DG, physics.chem-ph. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A potential energy surface (PES) is the Born–Oppenheimer electronic energy function V(q) defined over the Riemannian configuration manifold of nuclear coordinates q (with mass-weighted kinetic metric).

**Problem.** In mass-weighted geometry, equilibrium molecular conformations are local minima of V, reaction transition states are index-1 Morse saddle points, and intrinsic reaction coordinates are coordinate-invariant steepest-descent paths.

**How the definition helps.** Separating fast electrons from slow nuclei turns quantum chemistry into Morse theory on a Riemannian energy landscape whose mass-weighted metric keeps kinetic energy isotropic (our own). Computing accurate reaction rates requires Hessian eigenvalues at saddles and tunneling corrections where Born–Oppenheimer breaks down.

**Wikipedia:** [Potential energy surface](https://en.wikipedia.org/wiki/Potential_energy_surface). It says: “A potential energy surface (PES) or energy landscape describes the potential energy of a bound physical system, especially a collection of atoms, in terms of certain parameters, normally the positions of the atoms. ... Geometrically, the energy landscape is the graph of the energy function across the configuration space of the system.”

**Sources:**

- K. Fukui, The path of chemical reactions—the IRC approach, Acc. Chem. Res. 14 (1981) 363–368

### The essential matrix encodes stereo camera pose as a single bilinear constraint

**Remember:** Combining \[t\]\_× and R into E = \[t\]\_×R turns stereo coplanarity into y′ᵀEy = 0, recovering 3D pose via SVD.

*True by definition.* Rank \#7070. MSC 53Z30 (Applications of differential geometry to engineering), 68T45. arXiv math.DG, cs.CV. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For two calibrated pinhole cameras related by rotation R ∈ SO(3) and translation t ∈ ℝ³, the essential matrix is the rank-2 3×3 matrix E = \[t\]\_× R relating normalized homogeneous image coordinates y and y′ of the same 3D scene point.

**Problem.** Corresponding image rays are coplanar iff y′ᵀEy = 0, and a 3×3 matrix is an essential matrix iff its singular values are (σ, σ, 0), allowing 3D camera motion and structure to be reconstructed from five or eight point correspondences.

**How the definition helps.** Packaging the cross-product coplanarity condition y′ · (t × Ry) = 0 into one 3×3 matrix E linearizes pose estimation in the entries of E and isolates the essential manifold inside ℝ<sup>3×3</sup> by its repeated singular values (our own). Resolving the fourfold cheirality ambiguity and solving the minimal 5-point problem uses algebraic geometry.

**Wikipedia:** [Essential matrix](https://en.wikipedia.org/wiki/Essential_matrix). It says: “In computer vision, the essential matrix is a 3×3 matrix, E that relates corresponding points in stereo images assuming that the cameras satisfy the pinhole camera model. More specifically, if y and y′ are homogeneous normalized image coordinates in image 1 and 2, respectively, then (y′)ᵀEy = 0 if y and y′ correspond to the same 3D point.”

**Sources:**

- R. Hartley and A. Zisserman, Multiple View Geometry in Computer Vision (2004), Ch. 9

### Cartan's moving frame turns submanifold equivalence into invariant differential forms

**Remember:** Adapting a Lie-group moving frame to a submanifold pulls back the Maurer–Cartan form to a complete set of invariants.

*Makes the theorem clean to state or prove.* Rank \#749. MSC 53A55 (Differential invariants (local theory), geometric objects), 53C10. arXiv math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A moving frame along a submanifold M in a homogeneous space G/H is a smooth lift from M into the symmetry group G (an adapted frame bundle section), generalizing the Frenet–Serret frame of a Euclidean space curve.

**Problem.** Two submanifolds in G/H are locally congruent under a transformation in G if and only if their adapted moving frames yield identical pulled-back Maurer–Cartan forms and differential invariants.

**How the definition helps.** Because the Maurer–Cartan form g⁻¹dg is left-G-invariant and uniquely determines a map into G up to left multiplication, normalizing frame ambiguities extracts all differential invariants systematically (our own). Computing higher-order frame normalizations and checking involutivity uses Cartan–Kähler exterior differential systems.

**Wikipedia:** [Moving frame](https://en.wikipedia.org/wiki/Moving_frame). It says: “In mathematics, a moving frame is a flexible generalization of the notion of a coordinate frame (an ordered basis of a vector space, in conjunction with an origin) often used to study the extrinsic differential geometry of smooth manifolds embedded in a homogeneous space.”

**Sources:**

- T. A. Ivey and J. M. Landsberg, Cartan for Beginners (2003)

### The Blaschke normal gives hypersurfaces an equiaffine metric without Euclidean angles

**Remember:** Choosing the unique volume-invariant Blaschke normal equips affine hypersurfaces with an equiaffine metric and cubic form.

*Makes the theorem clean to state or prove.* Rank \#10792. MSC 53A15 (Affine differential geometry). arXiv math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In equiaffine differential geometry of a locally strongly convex hypersurface in ℝ<sup>n+1</sup>, the Blaschke (affine) normal is the unique transverse vector field preserved by volume-preserving affine maps that makes the induced volume form match the affine fundamental form.

**Problem.** Without any ambient Euclidean inner product, the Blaschke normal canonically produces an equiaffine Riemannian metric, induced connection, shape operator, and Pick cubic form that determine the hypersurface up to equiaffine motion.

**How the definition helps.** Replacing Euclidean orthogonality with volume-preserving normalization picks a canonical transverse line at every point, so equiaffine invariants emerge automatically (our own). Proving the fundamental uniqueness theorem and characterizing quadrics (vanishing Pick cubic form) relies on equiaffine Gauss–Codazzi integrability.

**Wikipedia:** [Affine differential geometry](https://en.wikipedia.org/wiki/Affine_differential_geometry). It says: “In contrast with Euclidean differential geometry, which uses a metric and a unit normal vector, equiaffine differential geometry uses the affine or Blaschke normal, the induced affine connection, the affine fundamental form, the affine shape operator, and related invariants such as the cubic form.”

**Sources:**

- K. Nomizu and T. Sasaki, Affine Differential Geometry (1994)

### The Lie quadric embeds oriented spheres and gives Lie's line–sphere correspondence

**Remember:** Treating points as radius-0 spheres and planes as radius-∞ spheres embeds all spheres on the Lie quadric, matching Plücker's.

*Makes the theorem clean to state or prove.* Rank \#7036. MSC 53A40 (Other special differential geometries), 53A25, 51B25. arXiv math.DG, math.MG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Lie sphere geometry represents points, planes, and oriented spheres in ℝ³ uniformly as points on the Lie quadric in ℝℙ⁵ (signature (4, 2)), lifting surfaces to Legendrian contact elements to handle maps that send points to spheres.

**Problem.** Over ℂ, the Lie quadric of oriented spheres in 3-space is projectively equivalent to the Klein quadric of lines in ℙ³, yielding Lie's line–sphere correspondence that sends curvature lines to asymptotic curves.

**How the definition helps.** Including zero-radius points and infinite-radius planes closes the space of spheres into a smooth projective quadric where oriented tangency becomes a single bilinear orthogonality condition (our own). Handling non-point-preserving Lie transformations requires working on the contact manifold of tangent sphere-point pairs.

**Wikipedia:** [Lie sphere geometry](https://en.wikipedia.org/wiki/Lie_sphere_geometry). It says: “Lie noticed a remarkable similarity between the Lie quadric of spheres in 3-dimensions, and the space of lines in 3-dimensional projective space, which is also a quadric hypersurface in a 5-dimensional projective space, called the Plücker or Klein quadric. This similarity led Lie to his famous "line-sphere correspondence".”

**Sources:**

- T. E. Cecil, Lie Sphere Geometry (2008)

### Concurrent affine normals define affine spheres, the equiaffine model of spheres

**Remember:** Requiring all Blaschke affine normals to meet at one point defines affine spheres, solving Monge–Ampère equations.

*True by definition.* Rank \#12421. MSC 53A15 (Affine differential geometry), 35J96. arXiv math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An affine sphere is a nondegenerate hypersurface in affine space whose Blaschke affine normals all pass through a single center point (proper) or are all parallel (improper, meeting on the hyperplane at infinity).

**Problem.** Elliptic, parabolic, and hyperbolic affine spheres play the role of umbilical spheres in equiaffine geometry, with complete hyperbolic affine spheres in convex cones corresponding via Cheng–Yau to solutions of a Monge–Ampère equation.

**How the definition helps.** Defining affine spheres by concurrent affine normals equates them directly to constant scalar affine shape operators S = HI (our own). Classifying complete affine spheres (Calabi–Pogorelov and Cheng–Yau theorems) moves the hard analysis into global estimates for real Monge–Ampère PDEs.

**Wikipedia:** [Affine sphere](https://en.wikipedia.org/wiki/Affine_sphere). It says: “In affine differential geometry, an affine sphere is a hypersurface for which the affine normals all intersect in a single point. The term affine sphere is used because they play an analogous role in affine differential geometry to that of ordinary spheres in Euclidean differential geometry.”

**Sources:**

- W. Blaschke, Vorlesungen über Differentialgeometrie II: Affine Differentialgeometrie (1923)

### Orthogonal webs of foliations intrinsically characterize Hamilton–Jacobi separation

**Remember:** Defining an orthogonal web as n mutually orthogonal codimension-1 foliations captures separable coordinates intrinsically.

*Makes the theorem clean to state or prove.* Rank \#13065. MSC 53A60 (Differential geometry of webs), 53B20. arXiv math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** An orthogonal web (or Ricci grid) on an n-dimensional Riemannian manifold is a family of n pairwise transversal, mutually orthogonal codimension-1 foliations.

**Problem.** Orthogonal webs provide an intrinsic Riemannian characterization of coordinates in which the Hamilton–Jacobi equation separates additively, and in Blaschke's web geometry, vanishing curvature characterizes hexagonal 3-webs.

**How the definition helps.** Replacing explicit coordinate formulas by the invariant foliation geometry of coordinate hypersurfaces makes separation criteria coordinate-free tensor equations (Stäckel–Levi-Civita conditions) (our own). Classifying exceptional webs and their abelian relations connects web geometry to algebraic geometry and Abel's addition theorem.

**Wikipedia:** [Web (differential geometry)](https://en.wikipedia.org/wiki/Web_%28differential_geometry%29). It says: “In mathematics, a web permits an intrinsic characterization in terms of Riemannian geometry of the additive separation of variables in the Hamilton–Jacobi equation. An orthogonal web ... on a Riemannian manifold (M,g) of dimension n is a set S = (S<sub>1</sub>, ..., S<sub>n</sub>) of n pairwise transversal and orthogonal foliations of connected submanifolds of codimension 1.”

**Sources:**

- W. Blaschke and G. Bol, Geometrie der Gewebe (1938)

### Minimal surfaces as real parts of null curves give isometric families

**Remember:** Writing a minimal surface as Re(F) for holomorphic null F lets e<sup>iθ</sup>F rotate it through isometric surfaces.

*True by definition. Confidence: medium.* Rank \#10770. MSC 53A10 (Minimal surfaces in differential geometry, surfaces with prescribed mean curvature), 58E12. arXiv math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A null curve is a holomorphic map F from a domain of the complex plane to ℂ³ whose derivative F′ is nonzero and null. Null means that the squares of the three components of F′ sum to zero. Describe a conformal minimal surface in ℝ³ as the real part of a null curve.

**Problem.** Every conformal minimal immersion of a simply connected domain into ℝ³ belongs to a one-parameter family of isometric minimal immersions. On the catenoid’s universal cover, this family connects its lifted immersion to the helicoid.

**How the definition helps.** The metric of the real part of F is \|F′\|²/2 times the flat metric, so it depends only on the size of F′ (our own). Multiplying F by a complex number of modulus one keeps F′ null and keeps \|F′\|, so the new real part is an isometric minimal immersion (our own argument). The Weierstrass representation shows that real parts of null curves are exactly the conformal minimal immersions, and simple connectivity lets one integrate F′ globally. Multiplying by i turns the lifted catenoid into the helicoid.

**Paper or page:** [Loop Weierstrass Representation](https://arxiv.org/abs/2411.04626). It says: “is a conformal, minimal immersion into Euclidean space.”

**Sources:** none listed.

### The Riemann curvature tensor detects local flatness by commutator failure

**Remember:** Subtracting ∇<sub>\[X,Y\]</sub> from \[∇<sub>X</sub>, ∇<sub>Y</sub>\] makes curvature R(X,Y)Z tensorial, vanishing iff locally Euclidean.

*True by definition.* Rank \#458. MSC 53B20 (Local Riemannian geometry), 53C20. arXiv math.DG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Riemann curvature tensor of a connection ∇ is R(X, Y)Z = ∇<sub>X</sub> ∇<sub>Y</sub> Z − ∇<sub>Y</sub> ∇<sub>X</sub> Z − ∇<sub>\[X, Y\]</sub> Z. Subtracting the Lie-bracket term cancels all derivatives of scalar coefficients, making R(X, Y)Z depend only on pointwise values of X, Y, Z.

**Problem.** A Riemannian manifold is locally isometric to Euclidean space if and only if its Riemann curvature tensor vanishes identically.

**How the definition helps.** Zero curvature means covariant derivatives commute, allowing local parallel orthonormal frames whose dual 1-forms are closed and hence integrate to flat Cartesian coordinates (our own). The Lie-bracket correction is exactly what turns a second-order commutator into an invariant tensor.

**Wikipedia:** [Riemann curvature tensor](https://en.wikipedia.org/wiki/Riemann_curvature_tensor). It says: “It is a local invariant of Riemannian metrics that measures the failure of the second covariant derivatives to commute. A Riemannian manifold has zero curvature if and only if it is flat, i.e. locally isometric to the Euclidean space.”

**Sources:**

- B. Riemann, Über die Hypothesen, welche der Geometrie zu Grunde liegen (1854)
- J. M. Lee, Introduction to Riemannian Manifolds, 2nd ed. (2018)

### Geodesic normal coordinates kill Christoffel symbols at a point

**Remember:** Normal coordinates via exp<sub>p</sub>⁻¹ make g<sub>ij</sub> = δ<sub>ij</sub> and Γ<sup>k</sup><sub>ij</sub> = 0 at p, reducing tensor identities to flat calculus.

*True by definition.* Rank \#518. MSC 53B20 (Local Riemannian geometry). arXiv math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Geodesic normal coordinates at p ∈ M identify a neighborhood of p with a ball in T<sub>p</sub> M ≅ ℝⁿ via the inverse exponential map exp<sub>p</sub>⁻¹ using an orthonormal basis of T<sub>p</sub> M. Radial lines through the origin correspond to geodesics through p.

**Problem.** At the origin p of Riemannian normal coordinates, g<sub>ij</sub>(p) = δ<sub>ij</sub>, all first partial derivatives ∂<sub>k</sub> g<sub>ij</sub>(p) = 0, and all Christoffel symbols Γ<sup>k</sup><sub>ij</sub>(p) = 0, turning covariant derivatives at p into ordinary partial derivatives.

**How the definition helps.** Because straight lines x(t) = tv solve the geodesic equation ẍ<sup>k</sup> + Γ<sup>k</sup><sub>ij</sub> ẋ<sup>i</sup> ẋ<sup>j</sup> = 0 for every direction v, symmetry forces Γ<sup>k</sup><sub>ij</sub>(p) = 0 immediately (our own). Any tensor identity verified at p in normal coordinates holds universally by tensoriality.

**Wikipedia:** [Normal coordinates](https://en.wikipedia.org/wiki/Normal_coordinates). It says: “In a normal coordinate system, the Christoffel symbols of the connection vanish at the point p, thus often simplifying local calculations.”

**Sources:**

- J. M. Lee, Introduction to Riemannian Manifolds, 2nd ed. (2018)

### Tracing curvature to the Ricci tensor captures volume distortion and diameter

**Remember:** Tracing R into Ric(u,v) = tr(w ↦ R(w,u)v) averages sectional curvatures, bounding ball volumes and diameter.

*True by definition.* Rank \#269. MSC 53B20 (Local Riemannian geometry), 53C20. arXiv math.DG. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Ricci curvature tensor is the symmetric trace Ric(u, v) = tr(w ↦ R(w, u)v), so for a unit vector u, Ric(u, u) sums the sectional curvatures of n − 1 orthogonal 2-planes containing u. Its further trace with the metric is the scalar curvature R.

**Problem.** Bonnet–Myers and Bishop–Gromov: a lower bound Ric ≥ (n − 1)k g bounds the volume ratio of geodesic balls by the constant-curvature model space, and forces finite diameter ≤ π/√k when k &gt; 0.

**How the definition helps.** In the second variation of arc length and the Jacobian of exp<sub>p</sub>, the trace of the curvature operator enters directly, so a lower bound on Ric alone controls focal points and volume distortion without bounding individual sectional curvatures (our own).

**Wikipedia:** [Ricci curvature](https://en.wikipedia.org/wiki/Ricci_curvature). It says: “Formally, it is a symmetric rank-two tensor obtained by taking a trace of the Riemann curvature tensor of a Riemannian or pseudo-Riemannian metric. ... Bounds on Ricci curvature imply strong global geometric and topological consequences, as in Myers's theorem and related comparison theorems.”

**Sources:**

- S. B. Myers, Riemannian manifolds with positive mean curvature, Duke Math. J. 8 (1941) 401–404
- P. Petersen, Riemannian Geometry, 3rd ed. (2016)

### The trace-free Weyl tensor isolates conformal curvature in dim ≥ 4

**Remember:** Removing Ricci traces from R leaves the trace-free Weyl tensor, conformally invariant and zero iff conformally flat.

*True by definition.* Rank \#857. MSC 53B20 (Local Riemannian geometry), 53C18, 83C20. arXiv math.DG, gr-qc. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Weyl curvature tensor W is obtained from the Riemann curvature tensor R by subtracting the Kulkarni–Nomizu product of the Schouten (Ricci-trace) tensor with the metric, leaving the unique completely trace-free part of R.

**Problem.** Weyl's theorem: W is invariant under conformal metric rescalings g ↦ e<sup>2f</sup>g, and a Riemannian manifold of dimension n ≥ 4 is locally conformally flat if and only if W = 0.

**How the definition helps.** Conformal changes alter R solely by terms built from the metric and a symmetric 2-tensor, all of which vanish when projecting onto the trace-free component W (our own). Setting W = 0 forces the conformal factor PDE to be integrable in dimensions n ≥ 4.

**Wikipedia:** [Weyl tensor](https://en.wikipedia.org/wiki/Weyl_tensor). It says: “The Ricci curvature, or trace component of the Riemann tensor contains precisely the information about how volumes change in the presence of tidal forces, so the Weyl tensor is the traceless component of the Riemann tensor.”

**Sources:**

- H. Weyl, Reine Infinitesimalgeometrie, Math. Z. 2 (1918) 384–411
- A. L. Besse, Einstein Manifolds (1987)

### Sectional curvature of 2-planes determines the full Riemann tensor

**Remember:** Each 2-plane's geodesic-slice Gaussian curvature K(u∧v) determines the full Riemann curvature tensor uniquely.

*True by definition.* Rank \#439. MSC 53B20 (Local Riemannian geometry), 53C20. arXiv math.DG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The sectional curvature K(σ) of a 2-plane σ = span(u, v) in T<sub>p</sub> M is ⟨R(u, v)v, u⟩ / (\|u\|²\|v\|² − ⟨u, v⟩²), equal to the Gaussian curvature at p of the surface exp<sub>p</sub>(σ). It depends only on the plane σ, not the basis.

**Problem.** Knowing the scalar function K(σ) on all tangent 2-planes determines the entire four-index Riemann curvature tensor uniquely, and constant K(σ) = c forces the manifold to be locally a space form.

**How the definition helps.** By the algebraic symmetries and first Bianchi identity of R, polarization recovers every entry ⟨R(x, y)z, w⟩ from the values ⟨R(u, v)v, u⟩ (our own). Thus a geometric surface invariant controls all higher-dimensional curvature.

**Wikipedia:** [Sectional curvature](https://en.wikipedia.org/wiki/Sectional_curvature). It says: “It can be defined geometrically as the Gaussian curvature of the surface which has the plane σp as a tangent plane at p, obtained from geodesics which start at p in the directions of σp (in other words, the image of σp under the exponential map at p). ... The sectional curvature determines the Riemann curvature tensor completely.”

**Sources:**

- M. P. do Carmo, Riemannian Geometry (1992)

### Matrix-valued connection 1-forms turn curvature into Cartan's structure equations

**Remember:** Encoding covariant derivatives in a matrix of 1-forms ω collapses curvature to the 2-form Ω = dω + ω ∧ ω.

*Makes the theorem clean to state or prove.* Rank \#2483. MSC 53B05 (Linear and affine connections), 53C05. arXiv math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Relative to a local frame of a vector bundle, a connection form is a matrix ω = (ω<sup>i</sup><sub>j</sub>) of 1-forms encoding covariant differentiation ∇e<sub>j</sub> = ∑ ω<sup>i</sup><sub>j</sub> e<sub>i</sub>, with tensorial curvature 2-form Ω = dω + ω ∧ ω.

**Problem.** Connection forms express curvature and torsion without Christoffel-symbol clutter via Cartan's structure equations dθ + ω ∧ θ = Θ and Ω = dω + ω ∧ ω, streamlining local computations and gauge theory.

**How the definition helps.** Packaging connection coefficients as exterior 1-forms lets the antisymmetry of wedge products absorb all index permutations automatically, turning Ricci and Bianchi identities into exterior differentiation (our own). Verifying global bundle independence tracks the inhomogeneous gauge transformation ω′ = g⁻¹dg + g⁻¹ωg.

**Wikipedia:** [Connection form](https://en.wikipedia.org/wiki/Connection_form). It says: “A connection form associates to each basis of a vector bundle a matrix of differential forms. ... The main tensorial invariant of a connection form is its curvature form. In the presence of a solder form identifying the vector bundle with the tangent bundle, there is an additional invariant: the torsion form.”

**Sources:**

- S. Kobayashi and K. Nomizu, Foundations of Differential Geometry, Vol. I (1963)

### Splitting the ambient connection into II derives Gauss–Codazzi at once

**Remember:** Splitting ∇̄<sub>X</sub> Y = ∇<sub>X</sub> Y + II(X,Y) into tangent and normal parts yields Gauss–Codazzi curvature equations at once.

*True by definition.* Rank \#955. MSC 53B25 (Local submanifolds), 53C40. arXiv math.DG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For an immersed submanifold M of a Riemannian manifold (M̄, g), the second fundamental form II(X, Y) = (∇̄<sub>X</sub> Y)⊥ is the normal component of the ambient Levi-Civita covariant derivative of tangent vector fields X, Y.

**Problem.** The Gauss equation expresses intrinsic curvature purely via ambient curvature and II: ⟨R(X,Y)Z,W⟩ = ⟨R̄(X,Y)Z,W⟩ + ⟨II(X,W),II(Y,Z)⟩ − ⟨II(X,Z),II(Y,W)⟩, generalizing Theorema Egregium to all dimensions.

**How the definition helps.** Substituting ∇̄<sub>X</sub> Y = ∇<sub>X</sub> Y + II(X, Y) into the commutator definition of R̄ and separating tangential and normal components yields both the Gauss and Codazzi equations in one calculation (our own).

**Wikipedia:** [Gauss–Codazzi equations](https://en.wikipedia.org/wiki/Gauss%E2%80%93Codazzi_equations), [Second fundamental form](https://en.wikipedia.org/wiki/Second_fundamental_form). It says: “In Riemannian geometry and pseudo-Riemannian geometry, the Gauss–Codazzi equations ... are fundamental formulas that link together the induced metric and second fundamental form of a submanifold of (or immersion into) a Riemannian or pseudo-Riemannian manifold.”

**Sources:**

- M. P. do Carmo, Riemannian Geometry (1992)

### Local Kähler potentials write every Kähler metric as i/2 ∂∂̄ρ via one scalar function

**Remember:** A strictly plurisubharmonic scalar potential ρ encodes the entire local Kähler metric as ω = (i/2)∂∂̄ρ.

*True by definition.* Rank \#5339. MSC 53B35 (Local differential geometry of Hermitian and Kählerian structures), 32Q15. arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Kähler potential on an open set of a complex manifold is a smooth real-valued strictly plurisubharmonic function ρ whose complex Hessian gives the Kähler form ω = (i/2)∂∂̄ρ.

**Problem.** By the local ∂∂̄-lemma, every Kähler metric is locally determined by a single real scalar potential ρ, reducing Kähler–Einstein and Calabi–Yau curvature systems to scalar complex Monge–Ampère PDEs.

**How the definition helps.** Closedness dω = 0 of a real (1,1)-form integrates twice via the Poincaré and Dolbeault lemmas into a single real function ρ, collapsing an n × n metric matrix to one scalar unknown (our own). Solving the resulting global Monge–Ampère equation det(g<sub>i j̄</sub> + φ<sub>i j̄</sub>) = e<sup>F</sup> det(g<sub>i j̄</sub>) requires Yau's a priori C⁰, C², and C<sup>2,α</sup> estimates.

**Wikipedia:** [Kähler manifold](https://en.wikipedia.org/wiki/K%C3%A4hler_manifold). It says: “A smooth real-valued function ρ on a complex manifold is called strictly plurisubharmonic if the real closed (1,1)-form ω = (i/2)∂∂̄ρ is positive, that is, a Kähler form. ... The function ρ is called a Kähler potential for ω. Conversely, by the complex version of the Poincaré lemma, known as the local ∂∂̄-lemma, every Kähler metric can locally be described in this way.”

**Sources:**

- P. Griffiths and J. Harris, Principles of Algebraic Geometry (1978), Ch. 0.7

### The Ricci decomposition splits curvature into scalar, traceless Ricci, and Weyl

**Remember:** Decomposing the Riemann tensor into O(n)-irreducibles separates scalar, traceless Ricci, and Weyl curvature orthogonally.

*True by definition.* Rank \#6525. MSC 53B20 (Local Riemannian geometry). arXiv math.DG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Ricci decomposition expresses the algebraic Riemann curvature tensor as an orthogonal sum Rm = S + E + W of its scalar curvature part S, traceless Ricci part E (built from Z<sub>jk</sub> = R<sub>jk</sub> − (R/n)g<sub>jk</sub>), and trace-free Weyl part W.

**Problem.** Each summand transforms in a distinct irreducible representation of O(n), so \|Rm\|² = \|S\|² + \|E\|² + \|W\|² splits cleanly into constant-curvature, Einstein-defect, and conformal-curvature pieces.

**How the definition helps.** Grouping curvature by irreducible O(n) symmetry types immediately makes the three pieces mutually orthogonal, showing at a glance that Einstein means E = 0, conformally flat (n ≥ 4) means W = 0, and constant curvature means E = W = 0 (our own). Computing norms of curvature functionals like ∫\|Rm\|² in 4D Chern–Gauss–Bonnet directly exploits this orthogonal split.

**Wikipedia:** [Ricci decomposition](https://en.wikipedia.org/wiki/Ricci_decomposition). It says: “In the mathematical fields of Riemannian and pseudo-Riemannian geometry, the Ricci decomposition is a way of breaking up the Riemann curvature tensor of a Riemannian or pseudo-Riemannian manifold into pieces with special algebraic properties. This decomposition is of fundamental importance in Riemannian and pseudo-Riemannian geometry.”

**Sources:**

- A. L. Besse, Einstein Manifolds (1987), Ch. 1G

### Riemannian submersions project orthogonally and never decrease sectional curvature

**Remember:** Requiring df to be an isometry on horizontal spaces ker(df)⊥ yields O'Neill's formula K<sub>N</sub> ≥ K<sub>M</sub> immediately.

*True by definition.* Rank \#6835. MSC 53B25 (Local submanifolds), 53C20. arXiv math.DG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A smooth surjective submersion f: (M, g) → (N, h) between Riemannian manifolds is a Riemannian submersion if df<sub>x</sub> maps the horizontal subspace (ker df<sub>x</sub>)<sup>⊥</sup> isometrically onto T<sub>f(x)</sub>N at every point x ∈ M.

**Problem.** By O'Neill's curvature formula, a Riemannian submersion never decreases sectional curvature of horizontal 2-planes—K<sub>N</sub>(X, Y) = K<sub>M</sub>(X̄, Ȳ) + ¾\|V\[X̄, Ȳ\]\|² ≥ K<sub>M</sub>(X̄, Ȳ)—instantly constructing positively curved quotients like ℂℙⁿ from S<sup>2n+1</sup>.

**How the definition helps.** Splitting TM = V ⊕ H orthogonally turns vertical brackets of horizontal lifts into a nonnegative curvature bonus ¾\|A<sub>X</sub> Y\|², proving curvature increases on quotients by isometric group actions (our own). Computing all curvature components uses O'Neill's vertical and horizontal integrability tensors T and A.

**Wikipedia:** [Riemannian submersion](https://en.wikipedia.org/wiki/Riemannian_submersion). It says: “Then, f is called a Riemannian submersion if and only if, for all x ∈ M, the vector space isomorphism (df)<sub>x</sub> : ker(df<sub>x</sub>)<sup>⊥</sup> → T<sub>f(x)</sub>N is an isometry, or in other words it carries each vector to one of the same length. An example of a Riemannian submersion arises when a Lie group G acts isometrically, freely and properly on a Riemannian manifold (M, g).”

**Sources:**

- B. O'Neill, The fundamental equations of a submersion, Michigan Math. J. 13 (1966) 459–469

### Splitting congruences into expansion, shear, and twist exposes Raychaudhuri focusing

**Remember:** Decomposing ∇X into expansion θ, shear σ, and vorticity ω makes Ric(X,X) ≥ 0 force finite-time caustics via Raychaudhuri.

*Makes the theorem clean to state or prove.* Rank \#5004. MSC 53B30 (Local differential geometry of Lorentz metrics, indefinite metrics), 83C75. arXiv math.DG, gr-qc. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a timelike (or null) geodesic congruence with tangent field X, splitting the projected covariant derivative into trace (expansion θ), symmetric traceless (shear σ), and skew (vorticity ω) parts yields the Raychaudhuri equation θ̇ = −θ²/(D−1) − 2σ² + 2ω² − Ric(X, X).

**Problem.** For any hypersurface-orthogonal (ω = 0) geodesic congruence with Ric(X, X) ≥ 0, negative initial expansion θ₀ &lt; 0 forces θ → −∞ (a focal point) in finite proper time ≤ (D − 1)/\|θ₀\|.

**How the definition helps.** Isolating the three irreducible parts of ∇X makes shear and Ricci curvature both enter with negative signs, reducing focusing to the one-line Riccati inequality θ̇ ≤ −θ²/(D − 1) (our own). Turning local focal points into global spacetime incompleteness is the engine of the Penrose–Hawking singularity theorems.

**Wikipedia:** [Raychaudhuri equation](https://en.wikipedia.org/wiki/Raychaudhuri_equation). It says: “The equation is important as a fundamental lemma for the Penrose–Hawking singularity theorems ... Given a timelike unit vector field X, Raychaudhuri's equation in D spacetime dimensions can be written as θ̇ = −θ²/(D−1) − 2σ² + 2ω² − E\[X\]<sup>a</sup><sub>a</sub> + Ẋ<sup>a</sup><sub>;a</sub>.”

**Sources:**

- R. M. Wald, General Relativity (1984), Ch. 9

### Matching ∂̄ uniquely fixes the Chern connection with pure (1,1)-curvature

**Remember:** Metric compatibility and ∇<sup>0,1</sup> = ∂̄ uniquely fix the Chern connection and force pure (1,1)-curvature.

*True by definition.* Rank \#7187. MSC 53B35 (Local differential geometry of Hermitian and Kählerian structures), 32L05. arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** On a holomorphic vector bundle E with Hermitian metric h over a complex manifold, the Chern connection is the unique connection compatible with h whose (0, 1)-part equals the Dolbeault operator ∂̄<sub>E</sub>.

**Problem.** The curvature of the Chern connection is automatically a pure (1, 1)-form representing the bundle's Chern classes, and on the tangent bundle of a Kähler manifold it coincides with the Levi-Civita connection.

**How the definition helps.** Because ∂̄² = 0 kills the (0, 2)-curvature and skew-Hermiticity with respect to h conjugates away the (2, 0)-curvature, the curvature is purely of type (1, 1) in one line (our own). Computing local curvature in a holomorphic frame reduces directly to F = ∂̄(h⁻¹∂h).

**Wikipedia:** [Hermitian connection](https://en.wikipedia.org/wiki/Hermitian_connection). It says: “If X is a complex manifold, and the Hermitian vector bundle E on X is equipped with a holomorphic structure, then there is a unique Hermitian connection whose (0, 1)-part coincides with the Dolbeault operator ∂̄<sub>E</sub> on E associated to the holomorphic structure. This is called the Chern connection on E. The curvature of the Chern connection is a (1, 1)-form.”

**Sources:**

- D. Huybrechts, Complex Geometry: An Introduction (2005), Ch. 4

### Sufficient-statistic invariance uniquely selects the Fisher information metric

**Remember:** Demanding invariance under sufficient statistics uniquely fixes the Fisher metric, the Hessian of KL divergence.

*True by definition.* Rank \#6881. MSC 53B12 (Differential geometric aspects of statistical manifolds and information geometry), 62B10. arXiv math.DG, math.ST. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Fisher information metric on a smooth statistical manifold of probability distributions p(x\|θ) is the Riemannian metric g<sub>ij</sub>(θ) = E\[(∂<sub>i</sub> log p)(∂<sub>j</sub> log p)\], equal to the second derivative of Kullback–Leibler divergence along the diagonal.

**Problem.** By Chentsov's theorem, the Fisher information metric is the unique Riemannian metric on finite statistical models (up to constant scale) that is invariant under Markov morphisms / sufficient statistics.

**How the definition helps.** Characterizing statistical geometry by invariance under information-preserving coarse-grainings eliminates every rival metric, leaving the Fisher metric and its natural Hessian form ∇²A on exponential families (our own). Extending Chentsov's uniqueness theorem to infinite-dimensional nonparametric probability spaces requires careful functional-analytic topologies.

**Wikipedia:** [Fisher information metric](https://en.wikipedia.org/wiki/Fisher_information_metric). It says: “By Chentsov's theorem, the Fisher information metric on statistical models is the only Riemannian metric (up to rescaling) that is invariant under sufficient statistics. It can also be understood to be the infinitesimal form of the relative entropy (i.e., the Kullback–Leibler divergence); specifically, it is the Hessian of the divergence.”

**Sources:**

- N. N. Čencov, Statistical Decision Rules and Optimal Inference (1982)

### Fermi coordinates kill all Christoffel symbols along an entire geodesic

**Remember:** Shooting normal geodesics from a parallel-transported frame along γ kills every Γ<sup>a</sup><sub>bc</sub> along the whole geodesic.

*Makes the theorem clean to state or prove.* Rank \#10698. MSC 53B21 (Methods of local Riemannian geometry), 53B20. arXiv math.DG, gr-qc. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Fermi coordinates along a geodesic γ(τ) are built by parallel-transporting an orthonormal normal frame along γ and assigning coordinates (τ, v¹, …, v<sup>n−1</sup>) to the endpoint exp<sub>γ(τ)</sub>(∑ v<sup>i</sup> e<sub>i</sub>(τ)).

**Problem.** In Fermi coordinates, the metric equals the Euclidean (or Minkowski) metric and all Christoffel symbols vanish identically at every point along the entire geodesic γ, not merely at a single point.

**How the definition helps.** Because normal radial curves from γ are geodesics and the frame along γ is parallel, every first derivative of g<sub>ab</sub> vanishes on γ, turning tidal acceleration and tubular volume expansions into immediate Taylor series in curvature (our own). Extending Fermi coordinates to non-geodesic worldlines uses Fermi–Walker transport and retains the four-acceleration.

**Wikipedia:** [Fermi coordinates](https://en.wikipedia.org/wiki/Fermi_coordinates). It says: “If γ itself is a geodesic, then Fermi–Walker's transport becomes the standard parallel transport and Fermi's coordinates become standard Riemannian coordinates adapted to γ. In this case, using these coordinates in a neighbourhood T of γ, we have Γ<sup>a</sup><sub>bc</sub> = 0, all Christoffel symbols vanish exactly on γ.”

**Sources:**

- A. Gray, Tubes (2004), Ch. 2

### Bregman divergences give dually flat manifolds a generalized Pythagorean theorem

**Remember:** Defining divergence from a strictly convex potential gives statistical manifolds dual flat coordinates obeying Pythagoras.

*True by definition.* Rank \#8538. MSC 53B12 (Differential geometric aspects of statistical manifolds and information geometry), 62B11. arXiv math.DG, math.ST. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a strictly convex differentiable potential F on a convex domain Ω, the Bregman divergence is D<sub>F</sub>(p ‖ q) = F(p) − F(q) − ⟨∇F(q), p − q⟩, which induces a Hessian Riemannian metric ∇²F together with dual flat connections (∇, ∇\*).

**Problem.** Although neither symmetric nor obeying the triangle inequality, every Bregman divergence satisfies the generalized Pythagorean theorem D<sub>F</sub>(p ‖ r) = D<sub>F</sub>(p ‖ q) + D<sub>F</sub>(q ‖ r) whenever primal and dual geodesics meet orthogonally at q.

**How the definition helps.** Replacing symmetric Euclidean distance with the first-order Taylor remainder of a convex potential pairs primal coordinates θ with Legendre-dual coordinates η = ∇F(θ), making orthogonality cancel the cross term cleanly (our own). Extending this duality to exponential and mixture families underpins maximum-likelihood projection in information geometry.

**Wikipedia:** [Bregman divergence](https://en.wikipedia.org/wiki/Bregman_divergence). It says: “Bregman divergences are similar to metrics, but satisfy neither the triangle inequality (ever) nor symmetry (in general). However, they satisfy a generalization of the Pythagorean theorem, and in information geometry the corresponding statistical manifold is interpreted as a (dually) flat manifold.”

**Sources:**

- S. Amari, Information Geometry and Its Applications (2016)

### Constant holomorphic sectional curvature makes ℂℙⁿ the sharp quarter-pinched model

**Remember:** Restricting sectional curvature to J-invariant complex lines gives holomorphic sectional curvature, constant = 4 on ℂℙⁿ.

*True by definition.* Rank \#4299. MSC 53B35 (Local differential geometry of Hermitian and Kählerian structures), 53C55. arXiv math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The holomorphic sectional curvature of a Kähler manifold along a nonzero tangent vector v is the sectional curvature of the J-invariant 2-plane span{v, Jv}; the Fubini–Study metric on ℂℙⁿ has constant holomorphic sectional curvature 4.

**Problem.** Holomorphic sectional curvature uniquely determines the full Kähler curvature tensor, and ℂℙⁿ with Fubini–Study metric has real sectional curvatures in \[1, 4\], demonstrating sharpness of the quarter-pinched sphere theorem.

**How the definition helps.** Kähler symmetry R(JX, JY) = R(X, Y) lets polarization recover all curvature components from J-invariant planes alone, immediately forcing constant-c spaces to have real curvatures between c/4 and c (our own). Classifying simply connected complete complex space forms into ℂℙⁿ, ℂⁿ, and ℂℍⁿ mirrors the real Cartan–Ambrose–Hicks theorem.

**Wikipedia:** [Fubini–Study metric](https://en.wikipedia.org/wiki/Fubini%E2%80%93Study_metric). It says: “For this reason, the Fubini–Study metric is often said to have "constant holomorphic sectional curvature" equal to 4. This makes ℂℙⁿ a (non-strict) quarter pinched manifold; a celebrated theorem shows that a strictly quarter-pinched simply connected n-manifold must be homeomorphic to a sphere.”

**Sources:**

- S. Kobayashi and K. Nomizu, Foundations of Differential Geometry, Vol. II (1969), Ch. IX

### The third-order Cotton tensor detects local conformal flatness in dimension three

**Remember:** Where Weyl curvature vanishes in 3D, antisymmetrizing ∇P on the Schouten tensor detects local conformal flatness.

*Makes the theorem clean to state or prove.* Rank \#9391. MSC 53B20 (Local Riemannian geometry), 53C18. arXiv math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Cotton tensor of an n-dimensional pseudo-Riemannian manifold (n ≥ 3) is the third-order tensor C<sub>ijk</sub> = ∇k P{ij} − ∇j P{ik}, the exterior covariant derivative of the Schouten tensor P<sub>ij</sub> = (R<sub>ij</sub> − R g<sub>ij</sub>/(2(n−1)))/(n−2).

**Problem.** In dimension n = 3, where the Weyl tensor vanishes identically, a metric is locally conformally flat if and only if its Cotton tensor vanishes identically.

**How the definition helps.** Because the conformal transformation law of the Ricci tensor involves second derivatives of the conformal factor, taking one more antisymmetrized derivative cancels those derivatives in 3D and isolates the exact conformal integrability obstruction (our own). Proving sufficiency relies on the Frobenius integrability theorem for the conformal rescaling PDE.

**Wikipedia:** [Cotton tensor](https://en.wikipedia.org/wiki/Cotton_tensor). It says: “The vanishing of the Cotton tensor for n = 3 is necessary and sufficient condition for the manifold to be locally conformally flat. By contrast, in dimensions n ≥ 4, the vanishing of the Cotton tensor is necessary but not sufficient for the metric to be conformally flat.”

**Sources:**

- É. Cotton, Sur les variétés à trois dimensions, Ann. Fac. Sci. Toulouse (1899)

### Principal null directions classify 4D Lorentzian Weyl tensors into six Petrov types

**Remember:** Factoring the 4D self-dual Weyl spinor into four null roots partitions every Lorentzian spacetime into six Petrov types.

*True by definition.* Rank \#8098. MSC 53B30 (Local differential geometry of Lorentz metrics, indefinite metrics), 83C20, 83C60. arXiv math.DG, gr-qc. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Petrov classification classifies the algebraic symmetries of the Weyl curvature tensor at a point of a 4-dimensional Lorentzian manifold by the multiplicities of its four principal null directions (equivalently, Jordan forms of the complex self-dual Weyl operator).

**Problem.** Every 4D Lorentzian Weyl tensor falls into exactly one of six algebraic types (I, II, D, III, N, O), cleanly separating Schwarzschild/Kerr black holes (type D) from pure gravitational radiation (type N).

**How the definition helps.** Translating the 4D Weyl tensor into a symmetric 4-spinor turns algebraic classification into counting root multiplicities of a degree-4 polynomial on ℂℙ¹ (our own). Relating algebraic speciality to shear-free null geodesic congruences is the content of the Goldberg–Sachs theorem.

**Wikipedia:** [Petrov classification](https://en.wikipedia.org/wiki/Petrov_classification). It says: “In differential geometry and theoretical physics, the Petrov classification (also known as Petrov–Pirani–Penrose classification) describes the possible algebraic symmetries of the Weyl tensor at each event in a Lorentzian manifold.”

**Sources:**

- H. Stephani et al., Exact Solutions of Einstein's Field Equations (2003)

### Projective connections keep unparametrized geodesics while forgetting metric length

**Remember:** Modding out affine connections with the same unparametrized geodesics isolates straightness via projective curvature.

*True by definition.* Rank \#11323. MSC 53B10 (Projective connections), 53C10. arXiv math.DG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A projective connection (projective structure) on a smooth manifold is an equivalence class of torsion-free affine connections sharing the same unparametrized geodesics—equivalently, a normal Cartan connection modeled on projective space ℝℙⁿ.

**Problem.** Two torsion-free connections are projectively equivalent iff their difference is symmetrized by a 1-form, and a projective structure is locally flat (geodesics map to straight lines) iff its Weyl projective curvature tensor vanishes.

**How the definition helps.** Quotienting affine connections by geodesic reparametrizations strips away length and volume to isolate pure incidence of straight paths, leaving the projective Weyl tensor as the exact obstruction to projective flatness (our own). Constructing the canonical normal Cartan connection on the projective frame bundle carries the algebraic lifting work.

**Wikipedia:** [Projective connection](https://en.wikipedia.org/wiki/Projective_connection). It says: “In differential geometry, a projective connection is a geometric structure on a differentiable manifold that specifies a distinguished class of curves, called geodesics, up to projective reparametrization. Equivalently, in one common formulation, it is given by an equivalence class of torsion-free affine connections having the same unparametrized geodesics.”

**Sources:**

- É. Cartan, Sur les variétés à connexion projective, Bull. Soc. Math. France 52 (1924)

### Weyl connections preserve conformal classes and detect Levi-Civita metrics via dα = 0

**Remember:** Relaxing ∇g = 0 to ∇g = α<sub>g</sub> ⊗ g gives a conformally invariant connection that is locally Levi-Civita iff dα<sub>g</sub> = 0.

*True by definition.* Rank \#8554. MSC 53B15 (Other connections), 53C18. arXiv math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Weyl connection on a conformal manifold (M, \[g\]) is a torsion-free affine connection ∇ such that for each representative metric g ∈ \[g\] there is a 1-form α<sub>g</sub> satisfying ∇g = α<sub>g</sub> ⊗ g.

**Problem.** The skew-symmetric part of a Weyl connection's Ricci curvature is proportional to the conformally invariant 2-form dα<sub>g</sub>, so its Ricci tensor is symmetric if and only if ∇ is locally the Levi-Civita connection of some metric in \[g\].

**How the definition helps.** Under conformal rescaling h = e<sup>2γ</sup>g, the 1-form shifts by an exact differential α<sub>h</sub> = α<sub>g</sub> + 2dγ, so dα<sub>g</sub> is a conformal invariant and vanishes precisely when γ can be chosen locally to make α<sub>h</sub> = 0 by the Poincaré lemma (our own). Studying global Einstein–Weyl manifolds shifts the work to twistor theory and global topology.

**Wikipedia:** [Weyl connection](https://en.wikipedia.org/wiki/Weyl_connection). It says: “A Weyl connection is a torsion free affine connection on M such that, for any g ∈ \[g\], ∇g = α<sub>g</sub> ⊗ g where α<sub>g</sub> is a one-form depending on g. ... Thus, by the Poincaré lemma, the Ricci curvature is symmetric if and only if the Weyl connection is locally the Levi-Civita connection of some element of the conformal class.”

**Sources:**

- H. Weyl, Reine Infinitesimalgeometrie, Math. Z. 2 (1918) 384–411

### Torsion as Dθ makes the first Bianchi identity one differentiation

**Remember:** Writing torsion as Θ = Dθ for the solder form θ turns the first Bianchi identity into DΘ = D²θ = R ∧ θ.

*True by definition. Confidence: medium.* Rank \#6196. MSC 53B05 (Linear and affine connections), 53C05. arXiv math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The solder form θ is the identity map of the tangent bundle, viewed as a one-form with tangent-vector values. Define the torsion as Θ = Dθ, its exterior covariant derivative, which equals the usual ∇<sub>X</sub> Y − ∇<sub>Y</sub> X − \[X,Y\] (our own).

**Problem.** Let R be the curvature of a connection on the tangent bundle. If the torsion is zero, then R(X,Y)Z + R(Y,Z)X + R(Z,X)Y = 0 for all vector fields X, Y and Z.

**How the definition helps.** Applying D again gives DΘ = D²θ = Ω ∧ θ, where Ω is the curvature form. Zero torsion makes Ω ∧ θ vanish, and evaluating it on X, Y and Z gives the cyclic sum (our own calculation).

**Wikipedia:** [Torsion tensor](https://en.wikipedia.org/wiki/Torsion_tensor). It says: “the TM-valued one-form θ on M corresponding to the identity endomorphism of the tangent bundle”

**Sources:** none listed.

### Defining totally geodesic via geodesics makes isometry fixed sets qualify

**Remember:** A submanifold is totally geodesic if its geodesics stay ambient geodesics, making isometry fixed sets immediate.

*True by definition.* Rank \#10946. MSC 53B25 (Local submanifolds), 53C22. arXiv math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Call a submanifold totally geodesic when each of its own geodesics is also a geodesic of the ambient manifold.

**Problem.** Each connected component of the fixed set of an isometry of a Riemannian manifold is a totally geodesic submanifold.

**How the definition helps.** An isometry maps geodesics to geodesics, so the ambient geodesic from a fixed point with a fixed velocity is fixed pointwise and lies in the fixed set (our own argument). An ambient geodesic inside a submanifold is a geodesic of it, and uniqueness makes these all its geodesics (our own). Exponential coordinates show that the fixed set is a submanifold (our own).

**nLab:** [totally geodesic submanifold](https://ncatlab.org/nlab/show/totally+geodesic+submanifold). It says: “If in addition X is equipped with a Riemannian metric and G acts by isometries then the submanifold Xᴳ is a totally geodesic submanifold.”

**Sources:** none listed.

### Square-root coordinates turn the Fisher–Rao metric into the round sphere

**Remember:** Setting u<sub>i</sub> = √p<sub>i</sub> turns Fisher metric Σ dp<sub>i</sub>²/p<sub>i</sub> into 4Σ du<sub>i</sub>², making statistical distance a sphere angle.

*True by definition.* Rank \#11335. MSC 53B12 (Differential geometric aspects of statistical manifolds and information geometry), 62B11. arXiv math.ST, math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Fisher metric on positive probability vectors gives a small change dp the squared length Σ dpᵢ²/pᵢ.

**Problem.** For positive probability vectors p and q, the Fisher–Rao distance, the shortest path length in the Fisher metric, is 2·arccos(Σ√(pᵢqᵢ)).

**How the definition helps.** Since (d(2√pᵢ))² = dpᵢ²/pᵢ, the map p ↦ (2√p₁, …, 2√pₙ) is an isometry onto part of the sphere of radius 2 (our own). So the Fisher–Rao distance is arc length on that sphere, which is 2 times the angle between √p and √q (our own). The cosine of this angle is Σ√(pᵢqᵢ). The shorter great-circle arc stays in the positive part, since its points are positive combinations of the endpoints (our own).

**Wikipedia:** [Fisher information metric](https://en.wikipedia.org/wiki/Fisher_information_metric). It says: “That is, the Fisher information metric on a statistical manifold is simply (four times) the Euclidean metric restricted to the positive orthant of the sphere, after appropriate changes of variable.”

**Sources:** none listed.

### Invariant polynomials on curvature yield connection-independent Chern–Weil classes

**Remember:** Ad-invariant polynomials on curvature yield closed forms whose de Rham classes ignore the choice of connection.

*True by definition.* Rank \#1445. MSC 53C05 (Connections (general theory)), 57R20, 55R40. arXiv math.DG, math.AT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a principal G-bundle P → M with connection curvature Ω and an Ad(G)-invariant polynomial P on 𝔤, the Chern–Weil homomorphism sends P to the de Rham cohomology class \[P(Ω)\] ∈ H\*(M; ℝ).

**Problem.** Chern–Weil theorem: P(Ω) is a closed differential form on M whose cohomology class is completely independent of the chosen connection, computing topological characteristic classes from local curvature.

**How the definition helps.** Ad-invariance lets the exterior derivative move inside as d(P(Ω)) = D(P(Ω)), which vanishes by the Bianchi identity DΩ = 0; interpolating linearly between two connections changes P(Ω) by an exact transgression form (our own).

**Wikipedia:** [Chern–Weil homomorphism](https://en.wikipedia.org/wiki/Chern%E2%80%93Weil_homomorphism). It says: “In mathematics, the Chern–Weil homomorphism is a basic construction in Chern–Weil theory that computes topological invariants of vector bundles and principal bundles on a smooth manifold M in terms of connections and curvature representing classes in the de Rham cohomology rings of M.”

**Sources:**

- S.-S. Chern, Characteristic classes of Hermitian manifolds, Ann. of Math. 47 (1946) 85–121
- J. Milnor and J. Stasheff, Characteristic Classes (1974)

### Kähler positivity makes every complex submanifold symplectic

**Remember:** On a Kähler manifold, ω(v, Jv) &gt; 0 is a metric, so ω stays nondegenerate on every complex submanifold.

*Rules out counterexamples.* Rank \#347. MSC 53C55 (Global differential geometry of Hermitian and Kählerian manifolds), 53D05, 32Q15. arXiv math.SG, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Kähler manifold is a symplectic manifold (M, ω), with ω a closed nondegenerate 2-form, that has an integrable compatible complex structure J. Compatible means that ω(u, Jv) is a Riemannian metric, so ω(v, Jv) &gt; 0 for every nonzero tangent vector v.

**Problem.** Every complex submanifold of a Kähler manifold is symplectic, which means that ω stays nondegenerate on it (our own). In particular, every smooth complex projective variety is symplectic, with the restriction of the Fubini–Study form.

**How the definition helps.** A complex submanifold has J-invariant tangent spaces, so for tangent v the vector Jv is tangent too, and ω(v, Jv) &gt; 0 (our own). For ω = dx₁∧dy₁ + dx₂∧dy₂, setting J∂x₁ = ∂x₂ and J∂y₁ = ∂y₂ makes the x₁x₂-plane complex, though ω vanishes there (our own). The restricted form stays closed, because pullback commutes with d (our own).

**Wikipedia:** [Symplectic manifold](https://en.wikipedia.org/wiki/Symplectic_manifold). It says: “Any smooth complex projective variety V ⊂ ℂℙⁿ has a symplectic form which is the restriction of the Fubini—Study form on the projective space ℂℙⁿ.”

**Sources:** none listed.

### The exponential map is a radial isometry, so short geodesics minimize

**Remember:** exp<sub>p</sub> maps tangent spheres orthogonally to radial geodesics (Gauss's lemma), proving short geodesics minimize.

*Makes the theorem clean to state or prove.* Rank \#314. MSC 53C22 (Geodesics in global differential geometry), 53C20. arXiv math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The exponential map exp<sub>p</sub> sends each tangent vector v near 0 in T<sub>p</sub> M to γ<sub>v</sub>(1), where γ<sub>v</sub> is the unique geodesic with γ<sub>v</sub>(0) = p and γ<sub>v</sub>′(0) = v. It is a local diffeomorphism from a neighborhood of 0 in T<sub>p</sub> M onto a neighborhood of p.

**Problem.** Gauss's lemma: exp<sub>p</sub> maps concentric spheres in T<sub>p</sub> M orthogonally to all radial geodesics from p, implying that every sufficiently short geodesic segment is the unique shortest curve between its endpoints.

**How the definition helps.** Radial orthogonality splits any competing curve's speed into radial and spherical components, so its length is at least the radial geodesic length with equality only along the ray (our own). Gauss's lemma itself follows by computing the derivative of ⟨∂<sub>r</sub>, ∂<sub>s</sub>⟩ along a geodesic variation.

**Wikipedia:** [Gauss's lemma (Riemannian geometry)](https://en.wikipedia.org/wiki/Gauss%27s_lemma_%28Riemannian_geometry%29), [Exponential map (Riemannian geometry)](https://en.wikipedia.org/wiki/Exponential_map_%28Riemannian_geometry%29). It says: “The lemma allows the exponential map to be understood as a radial isometry, and is of fundamental importance in the study of geodesic convexity and normal coordinates.”

**Sources:**

- M. P. do Carmo, Riemannian Geometry (1992)
- J. M. Lee, Introduction to Riemannian Manifolds, 2nd ed. (2018)

### Involutive distributions characterize foliations by Frobenius's theorem

**Remember:** A tangent distribution integrates locally into a foliation of leaves iff it is closed under the Lie bracket.

*True by definition.* Rank \#1213. MSC 53C12 (Foliations (differential geometric aspects)), 58A30, 57R30. arXiv math.DG, math.DS. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A smooth k-dimensional distribution D ⊂ TM is involutive if the Lie bracket \[X, Y\] of any two vector fields tangent to D also lies in D. A foliation partitions M locally into parallel k-dimensional coordinate slices (leaves).

**Problem.** Frobenius's theorem: a constant-rank smooth distribution D is completely integrable (tangent to a foliation by k-dimensional leaves) if and only if D is involutive.

**How the definition helps.** Bracket closure lets one commute flows of a local basis of vector fields after a pointwise linear change, meshing their integral curves into coordinate grids for the leaves (our own). Necessity is immediate because Lie brackets of tangent vector fields stay tangent to any submanifold.

**Wikipedia:** [Frobenius theorem (differential topology)](https://en.wikipedia.org/wiki/Frobenius_theorem_%28differential_topology%29), [Foliation](https://en.wikipedia.org/wiki/Foliation). It says: “In modern geometric terms, given a family of vector fields, the theorem gives necessary and sufficient integrability conditions for the existence of a foliation by maximal integral manifolds whose tangent bundles are spanned by the given vector fields.”

**Sources:**

- F. G. Frobenius, Über das Pfaffsche Problem, J. Reine Angew. Math. 82 (1877) 230–315
- J. M. Lee, Introduction to Smooth Manifolds, 2nd ed. (2012)

### Curvature as F = D² makes the second Bianchi identity one line

**Remember:** Defining bundle curvature as F = D² makes DF = D∘D² − D²∘D = D³ − D³ = 0 immediate by associativity.

*True by definition.* Rank \#490. MSC 53C05 (Connections (general theory)), 81T13. arXiv math.DG, hep-th. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A connection gives an exterior covariant derivative D on forms with values in a bundle. Define its curvature F as D applied twice, F = D², which acts as multiplication by a two-form with values in linear maps (our own).

**Problem.** The second Bianchi identity says DF = 0, where the derivative here acts on the form with values in linear maps.

**How the definition helps.** On forms with values in linear maps, DF is the commutator D∘D² − D²∘D, and both terms equal D³, so it is zero (our own). The work is showing that D² is multiplication by a form and that its induced derivative is this commutator (our own).

**nLab:** [Bianchi identity](https://ncatlab.org/nlab/show/Bianchi+identity). It says: “It can be thought of as generalizing the equation d(dA) = 0 for a real-valued 1-form A to higher degree and nonabelian forms.”

**Wikipedia:** [Exterior covariant derivative](https://en.wikipedia.org/wiki/Exterior_covariant_derivative). It says: “The curvature of a connection on a vector bundle may be defined as the composition of the two exterior covariant derivatives”

**Sources:** none listed.

### Ehresmann horizontal subbundles make zero curvature equal integrability

**Remember:** Defining a connection as a horizontal subbundle makes curvature the Frobenius obstruction to horizontal leaves.

*True by definition.* Rank \#2070. MSC 53C05 (Connections (general theory)), 58A30. arXiv math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An Ehresmann connection on a smooth fibre bundle is a field of horizontal planes, a smooth subbundle complementary to the vertical tangent bundle. Its curvature takes two horizontal vector fields to the vertical part of their Lie bracket.

**Problem.** An Ehresmann connection on any fibre bundle is flat, meaning that a local horizontal section passes through every point, exactly when its curvature is zero.

**How the definition helps.** Zero curvature says the horizontal planes are closed under Lie bracket, so the Frobenius theorem gives local leaves tangent to them. These leaves are the local horizontal sections.

**Wikipedia:** [Ehresmann connection](https://en.wikipedia.org/wiki/Ehresmann_connection). It says: “Thus the curvature is the integrability condition for the horizontal subbundle to yield transverse sections of the fiber bundle E → M.”

**Sources:**

- [C. Ehresmann, Les connexions infinitésimales dans un espace fibré différentiable, Colloque de Topologie, Bruxelles (1950) 29–55](https://ehres.pagesperso-orange.fr/C.E.WORKS_fichiers/Ehresmann_C.-Oeuvres_I-1_et_I-2.pdf)

### Vanishing Nijenhuis tensor characterizes complex structures by Newlander–Nirenberg

**Remember:** The tensor N<sub>J</sub>(X,Y) = \[JX,JY\] − J\[JX,Y\] − J\[X,JY\] − \[X,Y\] vanishes iff an almost complex J comes from holomorphic charts.

*Makes the theorem clean to state or prove.* Rank \#1587. MSC 53C15 (General geometric structures on manifolds (almost complex, almost product structures, etc.)), 32Q60, 35N10. arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For an almost complex structure J (with J² = −I) on a smooth manifold M, its Nijenhuis tensor is N<sub>J</sub>(X, Y) = \[JX, JY\] − J\[JX, Y\] − J\[X, JY\] − \[X, Y\], equivalently ½\[J, J\] under the Frölicher–Nijenhuis bracket.

**Problem.** By the Newlander–Nirenberg theorem, an almost complex structure J is integrable (arises from a holomorphic atlas) if and only if its Nijenhuis tensor vanishes identically.

**How the definition helps.** Vanishing of N<sub>J</sub> says precisely that the −i-eigenbundle T<sup>0,1</sup>M is closed under the Lie bracket, making necessity immediate from Frobenius-like commutator algebra (our own). Proving sufficiency without real analyticity demands deep elliptic PDE estimates for the ∂̄-Neumann problem (Newlander–Nirenberg; Malgrange).

**Wikipedia:** [Almost complex manifold](https://en.wikipedia.org/wiki/Almost_complex_manifold). It says: “In terms of the Frölicher–Nijenhuis bracket, which generalizes the Lie bracket of vector fields, the Nijenhuis tensor N<sub>A</sub> is just one-half of \[A, A\]. The Newlander–Nirenberg theorem states that an almost complex structure J is integrable if and only if N<sub>J</sub> = 0.”

**Sources:**

- A. Newlander and L. Nirenberg, Complex analytic coordinates in almost complex manifolds, Ann. of Math. 65 (1957) 391–404

### Finite-volume hyperbolic metrics in dim ≥ 3 are uniquely rigid by Mostow's theorem

**Remember:** Complete finite-volume hyperbolic metrics in dim ≥ 3 admit no deformations, so π₁ determines the geometry uniquely.

*Rules out counterexamples.* Rank \#3421. MSC 53C24 (Rigidity results), 57K32. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A hyperbolic n-manifold is a complete Riemannian manifold of constant sectional curvature −1; it is strongly rigid (Mostow–Prasad rigid) if every isomorphism of fundamental groups is induced by a unique isometry.

**Problem.** Every homotopy equivalence between complete finite-volume hyperbolic n-manifolds of dimension n ≥ 3 is homotopic to a unique isometry, making volume and geodesic lengths topological invariants.

**How the definition helps.** Dimension n ≥ 3 lifts homotopy equivalences to quasi-isometries of ℍⁿ whose boundary maps on S<sup>n−1</sup> (dim ≥ 2) are quasiconformal and, by ergodicity of the geodesic flow, must be conformal Möbius maps extending to isometries (our own). The hypotheses dim ≥ 3 and finite volume precisely exclude 2D Teichmüller spaces and infinite-volume convex-cocompact deformations.

**Wikipedia:** [Mostow rigidity theorem](https://en.wikipedia.org/wiki/Mostow_rigidity_theorem). It says: “Mostow's rigidity theorem, or strong rigidity theorem, or Mostow–Prasad rigidity theorem, essentially states that the geometry of a complete, finite-volume hyperbolic manifold of dimension greater than two is determined by the fundamental group and hence unique.”

**Sources:**

- G. D. Mostow, Strong Rigidity of Locally Symmetric Spaces, Ann. of Math. Stud. 78 (1973)

### Squaring the spin Dirac operator obstructs positive scalar curvature

**Remember:** Lichnerowicz's D² = ∇\*∇ + R/4 forces ker D = 0 when scalar curvature R &gt; 0, obstructing metrics when Â(M) ≠ 0.

*True by definition.* Rank \#408. MSC 53C27 (Spin and Spin<sup>c</sup> geometry), 58J20. arXiv math.DG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** On a Riemannian spin manifold with spinor bundle S, the Dirac operator D = Σ e<sub>i</sub> · ∇<sub>e<sub>i</sub></sub> is a first-order elliptic self-adjoint operator whose square satisfies the Lichnerowicz formula D² = ∇\*∇ + (1/4) R, where R is scalar curvature.

**Problem.** Lichnerowicz's theorem: no closed spin manifold with nonzero Â-genus (such as a K3 surface) admits a Riemannian metric of strictly positive scalar curvature.

**How the definition helps.** Integrating ⟨D²ψ, ψ⟩ = ∫(\|∇ψ\|² + (R/4)\|ψ\|²) shows that R &gt; 0 forces ker D = 0, so ind(D) = 0; by Atiyah–Singer, ind(D) = Â(M), making Â(M) ≠ 0 an immediate obstruction (our own).

**Wikipedia:** [Lichnerowicz formula](https://en.wikipedia.org/wiki/Lichnerowicz_formula), [Dirac operator](https://en.wikipedia.org/wiki/Dirac_operator). It says: “Given a spin structure on a pseudo-Riemannian manifold M and a spinor bundle S, the Lichnerowicz formula states that on a section ψ of S, D²ψ = ∇\*∇ψ + (1/4) Sc ψ where Sc denotes the scalar curvature and ∇\*∇ is the connection Laplacian.”

**Sources:**

- A. Lichnerowicz, Spineurs harmoniques, C. R. Acad. Sci. Paris 257 (1963) 7–9
- H. B. Lawson and M.-L. Michelsohn, Spin Geometry (1989)

### Bochner–Weitzenböck forces harmonic 1-forms to be parallel when Ric ≥ 0

**Remember:** Splitting Δ = ∇\*∇ + Ric makes ∫(\|∇α\|² + Ric(α,α)) = 0 force harmonic 1-forms to be parallel when Ric ≥ 0.

*True by definition.* Rank \#5962. MSC 53C21 (Methods of global Riemannian geometry, including PDE methods; curvature restrictions), 58A14. arXiv math.DG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The rough Laplacian ∇\*∇ is the covariant derivative ∇ followed by its adjoint ∇\*. The Weitzenböck formula says that on 1-forms the Hodge Laplacian dδ + δd equals ∇\*∇ + Ric (our own). A 1-form is harmonic when the Hodge Laplacian sends it to zero.

**Problem.** On a closed Riemannian manifold with nonnegative Ricci curvature, every harmonic 1-form is parallel, so the first Betti number is at most the dimension. If the Ricci curvature is also positive at one point, the first Betti number is zero (Bochner).

**How the definition helps.** Pairing the formula with a harmonic 1-form ω and integrating gives 0 = ∫\|∇ω\|² + ∫Ric(ω, ω), a sum of two nonnegative terms (our own). So ∇ω = 0, which bounds the first Betti number by n through Hodge's theorem, and positive Ricci curvature at one point forces ω = 0 (our own). The Hodge Laplacian alone shows no curvature, so the work went into the pointwise computation behind the Weitzenböck formula (our own).

**Wikipedia:** [Weitzenböck identity](https://en.wikipedia.org/wiki/Weitzenb%C3%B6ck_identity). It says: “The Weitzenböck formula then asserts that Δ′ − Δ = A where A is a linear operator of order zero involving only the curvature.”

**Sources:**

- [S. Bochner, Vector fields and Ricci curvature, Bull. Amer. Math. Soc. 52 (1946) 776–797](https://doi.org/10.1090/s0002-9904-1946-08647-4)

### Strict quarter-pinching forces a complete simply connected manifold to be a sphere

**Remember:** Requiring strict quarter-pinching K ∈ (1, 4\] excludes ℂℙⁿ and forces every complete simply connected manifold to be a sphere.

*Rules out counterexamples.* Rank \#3108. MSC 53C20 (Global Riemannian geometry, including pinching), 53C21. arXiv math.DG. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A Riemannian manifold is strictly quarter-pinched if at every point all sectional curvatures lie in an open-closed interval (δ, 4δ\] for some δ &gt; 0 (or pointwise K<sub>min</sub> &gt; ¼K<sub>max</sub>).

**Problem.** By the Berger–Klingenberg sphere theorem and Brendle–Schoen's differentiable sphere theorem, every complete, simply connected, strictly quarter-pinched n-manifold is diffeomorphic to the standard sphere Sⁿ.

**How the definition helps.** Making the ¼ inequality strict rules out the compact rank-one symmetric spaces ℂℙⁿ, ℍℙⁿ, and Caℙ² (whose curvature ratio hits exactly ¼), enabling two balls of radius &gt; π/2 to cover M (Rauch–Berger–Klingenberg) or Ricci flow to converge to a round metric (Brendle–Schoen) (our own). Establishing the injectivity radius bound π/2 for even and odd dimensions was Klingenberg's key breakthrough.

**Wikipedia:** [Sphere theorem](https://en.wikipedia.org/wiki/Sphere_theorem). It says: “If M is a complete, simply-connected, n-dimensional Riemannian manifold with sectional curvature taking values in the interval (1, 4\] then M is homeomorphic to the n-sphere. ... The conclusion is false if the sectional curvatures are allowed to take values in the closed interval \[1, 4\]. The standard counterexample is complex projective space with the Fubini–Study metric.”

**Sources:**

- S. Brendle and R. Schoen, Manifolds with 1/4-pinched curvature are space forms, J. Amer. Math. Soc. 22 (2009) 287–307

### Gromov–Hausdorff distance metrizes the space of all compact metric spaces

**Remember:** Infimizing Hausdorff distance over isometric embeddings defines Gromov–Hausdorff distance on all metric spaces.

*True by definition.* Rank \#3186. MSC 53C23 (Global geometric and topological methods (à la Gromov); differential geometric analysis on metric spaces), 54E35. arXiv math.MG, math.GN. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Hausdorff distance between two subsets is the infimum of the r such that each lies within distance r of the other. The Gromov–Hausdorff distance between two metric spaces is the infimum of Hausdorff distances between distance-preserving copies of them in any common metric space.

**Problem.** For metric spaces X, Y and Z, the Gromov–Hausdorff distance d satisfies d(X, Z) ≤ d(X, Y) + d(Y, Z). Distances may be infinite, for example for unbounded spaces.

**How the definition helps.** Because any common space is allowed, glue a space holding X and Y to one holding Y and Z along Y (our own argument). Across the join, measure distance as the infimum through a point of Y, and identify points at distance zero. This keeps the distances inside each piece. The Hausdorff triangle inequality in the glued space then gives the bound, after taking infima.

**Paper or page:** [Lectures on Hausdorff and Gromov-Hausdorff Distance Geometry](https://arxiv.org/abs/2012.00756v1). It says: “The function dɢʜ satisfies the triangle inequality.”

**Sources:**

- [Alexey A. Tuzhilin, Lectures on Hausdorff and Gromov-Hausdorff Distance Geometry, arXiv:2012.00756v1 (2020)](https://arxiv.org/abs/2012.00756v1)

### Conjugate points mark the exact threshold where geodesics stop minimizing length

**Remember:** Points joined by a nontrivial Jacobi field vanishing at both ends mark where the second energy variation turns negative.

*True by definition.* Rank \#6057. MSC 53C20 (Global Riemannian geometry, including pinching), 53C22. arXiv math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Two points p = γ(0) and q = γ(b) along a geodesic γ are conjugate if there exists a nontrivial Jacobi field along γ vanishing at both 0 and b (equivalently, bγ′(0) is a critical point of exp<sub>p</sub>).

**Problem.** A geodesic segment minimizes length among nearby curves up to its first conjugate point and fails to minimize strictly past it; moreover, the Morse index of γ equals the total multiplicity of interior conjugate points.

**How the definition helps.** Identifying conjugate points with vanishing Jacobi fields ties them directly to the nullspace of the second variation index form, so rounding a corner at a conjugate point immediately yields a strictly shorter curve (our own). Proving the full Morse index theorem tracks eigenvalues of the index operator monotonically as the endpoint moves.

**Wikipedia:** [Conjugate points](https://en.wikipedia.org/wiki/Conjugate_points). It says: “In differential geometry, conjugate points or focal points are, roughly, points that can almost be joined by a 1-parameter family of geodesics. ... Another viewpoint is that conjugate points tell when the geodesics fail to be length-minimizing.”

**Sources:**

- J. Milnor, Morse Theory (1963), Part III

### Busemann functions turn infinite geodesic rays into convex splitting potentials

**Remember:** Renormalizing ray distance via B\_γ(x) = lim(d(x, γ(t)) − t) yields a 1-Lipschitz potential driving splitting theorems.

*Makes the theorem clean to state or prove.* Rank \#4813. MSC 53C20 (Global Riemannian geometry, including pinching), 53C23, 51F30. arXiv math.DG, math.MG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Given a unit-speed geodesic ray γ: \[0, ∞) → X in a metric space, its Busemann function is B\_γ(x) = lim<sub>t → ∞</sub> (d(γ(t), x) − t), which exists everywhere by the triangle inequality.

**Problem.** In a complete manifold with Ric ≥ 0 containing a line γ, the two opposite Busemann functions B<sub>γ⁺</sub> and B<sub>γ⁻</sub> are subharmonic and sum to 0, hence harmonic with parallel gradient, proving the Cheeger–Gromoll splitting theorem M ≅ ℝ × N.

**How the definition helps.** Subtracting t cancels the infinite distance to γ(t), turning the point at infinity into a concrete 1-Lipschitz function whose level sets are horospheres (our own). Proving B<sub>γ⁺</sub> + B<sub>γ⁻</sub> = 0 requires the Laplacian comparison theorem and the Calabi–Hopf strong maximum principle.

**Wikipedia:** [Busemann function](https://en.wikipedia.org/wiki/Busemann_function). It says: “Given a ray γ, the Busemann function B\_γ : X → ℝ is defined by B\_γ(x) = lim<sub>t→∞</sub>(d(γ(t), x) − t). ... Given a ray γ, its Busemann function is always well-defined.”

**Sources:**

- J. Cheeger and D. Gromoll, The splitting theorem for manifolds of nonnegative Ricci curvature, J. Differential Geom. 6 (1971) 119–128

### Calibrations make homological volume minimization a one-line Stokes proof

**Remember:** A closed k-form φ ≤ vol on unit k-planes makes any submanifold with φ = vol volume-minimizing by Stokes.

*True by definition.* Rank \#6208. MSC 53C38 (Calibrations and calibrated geometries), 49Q15. arXiv math.DG. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A calibration on a Riemannian manifold is a closed k-form φ whose value on every oriented unit tangent k-plane is at most one. An oriented k-dimensional submanifold is calibrated when φ restricts to its volume form.

**Problem.** A compact oriented calibrated submanifold without boundary has least volume among compact oriented submanifolds in its homology class.

**How the definition helps.** For a calibrated M and a homologous competitor N, vol(M) = ∫<sub>M</sub> φ = ∫<sub>N</sub> φ ≤ vol(N). The first equality holds because φ restricts to the volume form of M. The middle equality is Stokes' theorem, since φ is closed and M − N is a boundary. The inequality holds because φ is at most one on the unit tangent planes of N.

**Wikipedia:** [Calibrated geometry](https://en.wikipedia.org/wiki/Calibrated_geometry). It says: “calibrated closed submanifolds minimize volume within their homology class.”

**Sources:**

- [Reese Harvey and H. Blaine Lawson, Calibrated geometries (1982)](https://doi.org/10.1007/BF02392726)

### Einstein manifolds force constant scalar curvature via contracted Bianchi

**Remember:** Requiring Ric = λg makes λ automatically constant in dim ≥ 3 by Bianchi, characterizing critical total scalar curvature.

*True by definition.* Rank \#3556. MSC 53C25 (Special Riemannian manifolds (Einstein, Sasakian, etc.)), 53B20. arXiv math.DG, gr-qc. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Riemannian or pseudo-Riemannian manifold (M, g) is an Einstein manifold if its Ricci tensor is proportional to the metric: Ric = λg for a scalar function λ.

**Problem.** Schur's lemma for Einstein manifolds: on any connected Einstein manifold of dimension n ≥ 3, the proportionality factor λ and scalar curvature R = nλ are automatically constant; compact Einstein metrics are the critical points of volume-normalized total scalar curvature.

**How the definition helps.** Taking the divergence of Ric = λg and applying the contracted Bianchi identity div(Ric) = ½ dR gives (1 − n/2) dλ = 0, forcing dλ = 0 for all n ≥ 3 in two lines (our own).

**Wikipedia:** [Einstein manifold](https://en.wikipedia.org/wiki/Einstein_manifold). It says: “If M is the underlying n-dimensional manifold, and g is its metric tensor, the Einstein condition means that Ric=kg for some constant k, where Ric denotes the Ricci tensor of g.”

**Sources:**

- A. L. Besse, Einstein Manifolds (1987)

### Deleting the cut locus turns the exponential map into a global diffeomorphism

**Remember:** Removing the cut locus where shortest geodesics cease to be unique makes exp<sub>p</sub> a diffeomorphism onto M ∖ Cut(p).

*True by definition.* Rank \#2935. MSC 53C20 (Global Riemannian geometry, including pinching), 53C22. arXiv math.DG. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The cut locus Cut(p) of a point p in a complete Riemannian manifold M is the closure of the set of points joined to p by at least two distinct minimizing geodesics (equivalently, the endpoints where radial geodesics from p stop minimizing).

**Problem.** The exponential map exp<sub>p</sub> maps the interior star-shaped domain in T<sub>pM</sub> diffeomorphically onto M ∖ Cut(p), whose measure-zero complement Cut(p) encodes the global topology and injectivity radius of M.

**How the definition helps.** Cutting out exactly the points where geodesics cross or become conjugate turns M ∖ Cut(p) into a single contractible polar coordinate chart, making volume comparison integrals like Bishop–Gromov effortless (our own). Proving that Cut(p) has measure zero and characterizing cut points as either conjugate or doubly reached uses geodesic variation theory.

**Wikipedia:** [Cut locus](https://en.wikipedia.org/wiki/Cut_locus). It says: “In differential geometry, the cut locus of a point p on a manifold is the closure of the set of all other points on the manifold that are connected to p by two or more distinct shortest geodesics.”

**Sources:**

- T. Sakai, Riemannian Geometry (1996), Ch. III

### Totally convex souls reduce complete K ≥ 0 manifolds to compact normal bundles

**Remember:** Shrinking Busemann superlevel sets yields a compact totally geodesic soul S whose normal bundle is diffeomorphic to M.

*Makes the theorem clean to state or prove.* Rank \#6313. MSC 53C20 (Global Riemannian geometry, including pinching). arXiv math.DG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A soul of a complete noncompact Riemannian manifold M with nonnegative sectional curvature K ≥ 0 is a closed, totally convex, totally geodesic compact submanifold S ⊂ M obtained by iteratively minimizing the distance to the boundary of Busemann horoballs.

**Problem.** By the Cheeger–Gromoll soul theorem, every complete noncompact manifold with K ≥ 0 is diffeomorphic to the normal bundle of its soul S, and if K &gt; 0 at even one point then S is a point so M ≅ ℝⁿ (Perelman).

**How the definition helps.** Total convexity (containing every geodesic segment between its points) guarantees that the distance function to the boundary stays concave, letting one shrink sublevel sets until the interior disappears into the soul S (our own). Constructing the global diffeomorphism from the normal bundle to M uses critical-point theory for distance functions and Perelman's Sharafutdinov retraction.

**Wikipedia:** [Soul theorem](https://en.wikipedia.org/wiki/Soul_theorem). It says: “In mathematics, the soul theorem is a theorem of Riemannian geometry that largely reduces the study of complete manifolds of non-negative sectional curvature to that of the compact case. Jeff Cheeger and Detlef Gromoll proved the theorem in 1972.”

**Sources:**

- J. Cheeger and D. Gromoll, On the structure of complete manifolds of nonnegative curvature, Ann. of Math. 96 (1972) 413–443

### G-structures unify Riemannian, symplectic, and volume geometry as frame reductions

**Remember:** Reducing the frame bundle to G ⊂ GL(n,ℝ) unifies metrics (O(n)), volumes (SL(n)), and almost complex structures.

*True by definition.* Rank \#6930. MSC 53C10 (G-structures), 53C15, 58H05. arXiv math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a Lie subgroup G ⊂ GL(n, ℝ), a G-structure on an n-manifold M is a principal G-subbundle P of the tangent frame bundle FM. Equivalently, it restricts transition maps between preferred frames to take values in G.

**Problem.** Classical geometric structures correspond bijectively to G-structures (O(n) for Riemannian metrics, SL(n, ℝ) for volume forms, Sp(2m, ℝ) for almost symplectic forms, GL(m, ℂ) for almost complex structures), reducing their existence to classifying-space topology.

**How the definition helps.** A G-structure is literally a section of the associated fiber bundle FM/G → M, so existence reduces to bundle-section obstruction theory and local equivalence becomes Cartan's torsion problem for G-connections (our own).

**Wikipedia:** [G-structure on a manifold](https://en.wikipedia.org/wiki/G-structure_on_a_manifold). It says: “For example, for the orthogonal group, an O(n)-structure defines a Riemannian metric, and for the special linear group an SL(n,ℝ)-structure is the same as a volume form. ... Several structures on manifolds, such as a complex structure, a symplectic structure, or a Kähler structure, are G-structures with an additional integrability condition.”

**Sources:**

- S.-S. Chern, The geometry of G-structures, Bull. Amer. Math. Soc. 72 (1966) 167–219
- S. Kobayashi, Transformation Groups in Differential Geometry (1972)

### Using only contractible loops makes flatness equal to trivial holonomy

**Remember:** Restricted holonomy uses only contractible loops, so flat bundles on any manifold have trivial holonomy.

*Rules out counterexamples.* Rank \#3397. MSC 53C29 (Issues of holonomy in differential geometry), 53C05. arXiv math.DG. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** The restricted holonomy group at x of a vector bundle connection consists of the parallel transports around piecewise smooth contractible loops based at x. Such loops bound disks, so they detect only curvature, while other loops can also detect topology.

**Problem.** On a connected base, a connection is flat exactly when its restricted holonomy group at a base point is trivial.

**How the definition helps.** By the Ambrose–Singer theorem, curvature values, transported back to the base point along all paths, span the holonomy Lie algebra. So that Lie algebra vanishes exactly when the curvature does. Restricted holonomy is a connected Lie group, so a zero Lie algebra makes it trivial (our own argument). A flat Möbius line bundle reverses a vector around its noncontractible central loop, so the full holonomy can stay nontrivial (our own example).

**Wikipedia:** [Holonomy](https://en.wikipedia.org/wiki/Holonomy). It says: “∇ is flat (i.e. has vanishing curvature) if and only if Hol⁰(∇) is trivial. In this case, Hol(∇) may still be nontrivial.”

**Sources:**

- [W. Ambrose and I. M. Singer, A theorem on holonomy, Transactions of the American Mathematical Society 75 (1953) 428–443](https://doi.org/10.1090/S0002-9947-1953-0063739-1)

### Klein geometries model spaces as Lie cosets G/H so symmetry governs every invariant

**Remember:** Identifying a geometry with a transitive Lie-group coset G/H reduces invariant tensors and connections to H-representations.

*True by definition.* Rank \#5152. MSC 53C30 (Differential geometry of homogeneous manifolds), 51M10. arXiv math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Klein geometry is a homogeneous manifold X equipped with a transitive smooth action of a Lie group G, canonically identified with the coset space G/H where H is the stabilizer of a basepoint.

**Problem.** Every G-invariant tensor, metric, or reductive connection on G/H is determined uniquely by an Ad(H)-invariant algebraic datum at the single basepoint 𝔤/𝔥, unifying Euclidean, spherical, hyperbolic, projective, and conformal models.

**How the definition helps.** Transitivity of G transports any geometric quantity from the origin eH to every other point, collapsing global differential geometry to finite-dimensional representation theory of H on 𝔤/𝔥 (our own). Classifying curved manifolds modeled infinitesimally on G/H passes from Klein geometry to Cartan connections.

**Wikipedia:** [Klein geometry](https://en.wikipedia.org/wiki/Klein_geometry). It says: “In mathematics, a Klein geometry is a type of geometry motivated by Felix Klein in his influential Erlangen program. More specifically, it is a homogeneous space X together with a transitive action on X by a Lie group G, which acts as the symmetry group of the geometry.”

**Sources:**

- R. W. Sharpe, Differential Geometry: Cartan's Generalization of Klein's Erlangen Program (1997), Ch. 4

### Killing vector fields yield conserved quantities along every geodesic

**Remember:** A Killing field satisfies ℒ<sub>K</sub> g = 0, so its inner product g(K, γ′) remains constant along every geodesic.

*True by definition. Confidence: medium.* Rank \#2299. MSC 53C22 (Geodesics in global differential geometry), 53C05, 83C40. arXiv math.DG, gr-qc. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Killing field K is a vector field whose flow preserves the metric. Equivalently, its covariant derivative is antisymmetric, so g(∇<sub>U</sub> K, U) = 0 for every vector U.

**Problem.** On an affinely parametrized geodesic, a path whose tangent U is parallel along itself, the metric product g(K, U) stays constant.

**How the definition helps.** Along the geodesic, the derivative of g(K, U) is g(∇<sub>U</sub> K, U) + g(K, ∇<sub>U</sub> U). The first term vanishes by antisymmetry, and the second because U is parallel along the path (our own). A coordinate that does not appear in the metric gives the special case of a conserved momentum.

**Wikipedia:** [Killing vector field](https://en.wikipedia.org/wiki/Killing_vector_field). It says: “Each Killing vector corresponds to a quantity which is conserved along geodesics. This conserved quantity is the metric product between the Killing vector and the geodesic tangent vector.”

**Sources:** none listed.

### Point reflections make Riemannian symmetric spaces geodesically complete

**Remember:** A symmetric space has a geodesic-reversing isometry at each point, extending every geodesic forever by reflection.

*True by definition.* Rank \#1533. MSC 53C35 (Differential geometry of symmetric spaces), 53C30. arXiv math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A connected Riemannian manifold is symmetric if each point p has a point reflection. A point reflection at p is a global isometry that fixes p and has differential minus the identity at p.

**Problem.** A symmetric Riemannian manifold is geodesically complete, which means that every geodesic extends for all time.

**How the definition helps.** The point reflection at p reverses every geodesic through p (our own argument). So reflecting a geodesic in a point near one end of its interval gives a geodesic that runs past that end. Uniqueness of geodesics makes the two pieces agree on their overlap, so they join into a longer geodesic (our own).

**Wikipedia:** [Symmetric space](https://en.wikipedia.org/wiki/Symmetric_space). It says: “Every Riemannian symmetric space M is complete”

**Sources:**

- [Élie Cartan, Sur une classe remarquable d’espaces de Riemann (1926)](https://www.numdam.org/item/BSMF_1926__54__214_0/)

### Anti-self-dual connections automatically solve the Yang–Mills equation

**Remember:** In 4D, anti-self-duality ⋆F = −F turns Yang–Mills d<sub>A</sub>⋆F = 0 into the automatic Bianchi identity −d<sub>A</sub> F = 0.

*True by definition.* Rank \#2850. MSC 53C07 (Special connections and metrics on vector bundles (Hermite-Einstein, Yang-Mills)). arXiv math.DG, math-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** On an oriented Riemannian four-manifold, a connection with compact structure group is anti-self-dual when its curvature F satisfies ⋆F = −F. Here ⋆ is the Hodge star on two-forms. A Yang–Mills connection satisfies dₐ⋆F = 0, where dₐ differentiates forms using the connection.

**Problem.** Every smooth anti-self-dual connection is a Yang–Mills connection.

**How the definition helps.** For an anti-self-dual connection, the Yang–Mills equation dₐ⋆F = 0 reads −dₐF = 0 (our own). The Bianchi identity dₐF = 0 holds for every connection. So the first-order anti-self-dual condition implies the second-order Yang–Mills equation (our own).

**nLab:** [Yang-Mills equation](https://ncatlab.org/nlab/show/Yang-Mills+equation). It says: “The Bianchi identity dₐFₐ = 0 and the Yang-Mills equation δₐFₐ = 0 combine to:”

**Sources:**

- [Michael F. Atiyah, Nigel J. Hitchin and Isadore M. Singer, Self-duality in four-dimensional Riemannian geometry](https://doi.org/10.1098/rspa.1978.0143)

### Three simultaneous moment maps make the hyperkähler quotient hyperkähler

**Remember:** Reducing at the common zero level μ⁻¹(0)/G of three Kähler moment maps preserves all three Kähler forms at once.

*True by definition.* Rank \#6269. MSC 53C26 (Hyper-Kähler and quaternionic Kähler geometry, \`\`special'' geometry), 53D20. arXiv math.DG, math.SG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A moment map for a group action that preserves a Kähler form is a map to the dual Lie algebra whose components generate the action. A hyperkähler moment map μ = (μ₁, μ₂, μ₃) on a hyperkähler manifold M consists of equivariant moment maps for its three Kähler forms. For a compact group G acting on M, the hyperkähler quotient is μ⁻¹(0)/G.

**Problem.** If G acts freely on μ⁻¹(0), then the hyperkähler quotient μ⁻¹(0)/G is a hyperkähler manifold of dimension dim M − 4 dim G.

**How the definition helps.** For the first complex structure I, the map μ₂ + iμ₃ is holomorphic, so its zero set is a complex submanifold (our own). The quotient is the Kähler quotient of that submanifold by μ₁, and likewise for the structures J and K (our own). So the work moves into the Kähler reduction theorem, used three times on one quotient metric with IJ = K (our own). Reduction by one moment map alone gives dimension dim M − 2 dim G and only one complex structure (our own).

**Wikipedia:** [Hyperkähler quotient](https://en.wikipedia.org/wiki/Hyperk%C3%A4hler_quotient). It says: “the hyperkähler quotient of a hyperkähler manifold acted on by a Lie group G is the quotient of a fiber of a hyperkähler moment map M → 𝔤 ⊗ ℝ³ over a G-fixed point by the action of G.”

**Paper or page:** [Trihyperkahler reduction and instanton bundles on CP<sup>3</sup>](https://arxiv.org/abs/1103.4431). It says: “Let M be a hyperkähler manifold, and G a compact Lie group acting on M by hyperkähler automorphisms, and admitting a hyperkähler moment map. Then the hyperkähler quotient M///G is equipped with a natural hyperkähler structure.”

**Sources:**

- [N. J. Hitchin, A. Karlhede, U. Lindström, M. Roček, Hyperkähler metrics and supersymmetry, Comm. Math. Phys. 108 (1987) 535–589](https://doi.org/10.1007/BF01214418)

### Orbit circumcenters in CAT(0) spaces yield the Bruhat–Tits fixed point theorem

**Remember:** Thin CAT(0) triangles give every bounded set a unique circumcenter, fixed by any group with a bounded orbit.

*True by definition.* Rank \#6924. MSC 53C23 (Global geometric and topological methods (à la Gromov); differential geometric analysis on metric spaces), 20F67. arXiv math.MG, math.GR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The circumcentre of a bounded set S in a metric space is a point c that makes the radius sup{d(c,s) : s ∈ S} as small as possible. A complete CAT(0) space is a complete geodesic space whose triangles are no fatter than flat triangles with the same side lengths.

**Problem.** If a group acts by isometries on a nonempty complete CAT(0) space and one orbit is bounded, then the group fixes a point. In particular, every finite group of isometries has a fixed point, and so does every compact group that acts continuously.

**How the definition helps.** The circumcentre is defined by distances alone, so an isometry that maps a bounded set onto itself maps each circumcentre of the set to a circumcentre of the set. In a complete CAT(0) space every nonempty bounded set has exactly one circumcentre, so every element of the group fixes the circumcentre of the bounded orbit (our own wording). The work went into the uniqueness of circumcentres, which comes from the CAT(0) midpoint inequality and completeness.

**Wikipedia:** [Hadamard space](https://en.wikipedia.org/wiki/Hadamard_space). It says: “If Γ is the group of isometries of a Hadamard space leaving invariant B, then Γ fixes the circumcenter of B”

**Sources:**

- [F. Bruhat and J. Tits, Groupes réductifs sur un corps local: I. Données radicielles valuées, Publications Mathématiques de l'IHÉS 41 (1972), 5–251](https://doi.org/10.1007/BF02715544)
- [M. R. Bridson and A. Haefliger, Metric Spaces of Non-Positive Curvature, Grundlehren der mathematischen Wissenschaften 319, Springer, 1999](https://doi.org/10.1007/978-3-662-12494-9)

### Local geodesic reflections force locally symmetric curvature to be parallel

**Remember:** Defining local symmetry by isometric geodesic reflections exp<sub>p</sub>(v) ↦ exp<sub>p</sub>(−v) forces ∇R = 0 by parity.

*True by definition. Confidence: medium.* Rank \#7720. MSC 53C35 (Differential geometry of symmetric spaces), 53B20. arXiv math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Riemannian metric is locally symmetric if, near each point p, the geodesic reflection expₚ(v) ↦ expₚ(−v) is an isometry.

**Problem.** On a locally symmetric Riemannian manifold, the curvature tensor is parallel, which means that its covariant derivative is zero.

**How the definition helps.** The reflection is an isometry, so it preserves ∇R, the covariant derivative of the curvature tensor (our own argument). Its differential at p is minus the identity, so it negates all five arguments of ∇R at p, which negates the value. Invariance then forces ∇R = 0 at p, and p was arbitrary.

**Wikipedia:** [Symmetric space](https://en.wikipedia.org/wiki/Symmetric_space). It says: “This is equivalent to the vanishing of the covariant derivative of the curvature tensor.”

**Sources:** none listed.

### Cauchy surfaces make wave equations globally well posed on spacetimes

**Remember:** Defining global hyperbolicity by a Cauchy surface guarantees unique Green operators and global wave solutions.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#2581. MSC 53C50 (Global differential geometry of Lorentz manifolds, manifolds with indefinite metrics), 35L20, 83C05. arXiv math.DG, math-ph. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A spacetime is globally hyperbolic if it has a Cauchy surface, a hypersurface that every inextendible timelike curve meets exactly once.

**Problem.** On a smooth globally hyperbolic spacetime, the Klein–Gordon operator has unique advanced and retarded Green operators. Smooth Cauchy data on a smooth spacelike Cauchy surface determine a unique smooth solution of the homogeneous equation.

**How the definition helps.** A Cauchy surface supplies one initial surface for the entire spacetime (our own explanation). The global Cauchy and Green operator theorems of Bär, Ginoux and Pfäffle supply existence and uniqueness.

**nLab:** [globally hyperbolic Lorentzian manifold](https://ncatlab.org/nlab/show/globally+hyperbolic+Lorentzian+manifold), [Cauchy surface](https://ncatlab.org/nlab/show/Cauchy+surface), [Green hyperbolic partial differential equation](https://ncatlab.org/nlab/show/Green+hyperbolic+partial+differential+equation), [smooth Lorentzian space](https://ncatlab.org/nlab/show/smooth+Lorentzian+space). It says: “A Lorentzian manifold is called globally hyperbolic if it admits a well-defined time evolution from initial data of physical fields on it.”

**Sources:**

- [Christian Bär, Nicolas Ginoux, Frank Pfäffle, Wave equations on Lorentzian manifolds and quantization, EMS (2007), arXiv:0806.1036](https://arxiv.org/abs/0806.1036)
- [Robert Geroch, Domain of dependence, J. Math. Phys. 11 (1970) 437–449](https://doi.org/10.1063/1.1665157)

### Local CAT(0) nonpositive curvature makes fundamental groups torsion-free

**Remember:** Local CAT(0) triangle comparison makes the universal cover contractible, so π₁(X) has no finite-order elements.

*True by definition.* Rank \#3740. MSC 53C23 (Global geometric and topological methods (à la Gromov); differential geometric analysis on metric spaces), 20F67, 55P20. arXiv math.MG, math.GR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A metric space is nonpositively curved, or locally CAT(0), if each point has a neighbourhood in which any two points are joined by a geodesic and the CAT(0) midpoint inequality holds: d(z,m)<sup>2</sup> ≤ ½d(z,x)<sup>2</sup> + ½d(z,y)<sup>2</sup> − ¼d(x,y)<sup>2</sup>, where m is the midpoint of a geodesic from x to y.

**Problem.** A complete, connected, nonpositively curved metric space has a contractible universal cover, and its fundamental group is torsion-free.

**How the definition helps.** By the metric Cartan–Hadamard theorem the universal cover is a complete CAT(0) space, so it is contractible, and the fundamental group acts on it freely by isometries. An element of finite order generates a finite group of isometries, which fixes a point by the Bruhat–Tits fixed point theorem, so freeness makes the element trivial (our own). The work went into the Cartan–Hadamard theorem, which turns the local condition into the global CAT(0) inequality.

**Wikipedia:** [Cartan–Hadamard theorem](https://en.wikipedia.org/wiki/Cartan%E2%80%93Hadamard_theorem), [Aspherical space](https://en.wikipedia.org/wiki/Aspherical_space). It says: “the universal cover of a connected non-positively curved complete metric space X is a Hadamard space”

**Sources:**

- [M. R. Bridson and A. Haefliger, Metric Spaces of Non-Positive Curvature, Grundlehren der mathematischen Wissenschaften 319, Springer, 1999](https://doi.org/10.1007/978-3-662-12494-9)

### Jacobi fields as geodesic variations make every Killing field Jacobi

**Remember:** Defining a Jacobi field as the variation of a geodesic family makes restrictions of Killing fields Jacobi at once.

*True by definition. Confidence: medium.* Rank \#2349. MSC 53C22 (Geodesics in global differential geometry), 53B20. arXiv math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Jacobi field along a geodesic γ is the variation field, the derivative in s, of a smooth family of geodesics γₛ with γ₀ = γ.

**Problem.** The restriction of a Killing field, a vector field whose flow preserves the metric, to a geodesic is a Jacobi field.

**How the definition helps.** The local flow of a Killing field acts by isometries, so it moves γ through a family of geodesics whose variation field is the Killing field along γ (our own argument). The geodesic variation theorem identifies such fields with the solutions of the Jacobi equation J″ + R(J,γ′)γ′ = 0.

**Wikipedia:** [Jacobi field](https://en.wikipedia.org/wiki/Jacobi_field). It says: “Take a smooth one parameter family of geodesics”

**Sources:** none listed.

### The Gromov product makes equivalence at infinity transitive in δ-hyperbolic spaces

**Remember:** Defining δ-hyperbolicity by (x\|z) ≥ min((x\|y),(y\|z)) − δ makes boundary equivalence of rays immediately transitive.

*True by definition.* Rank \#10178. MSC 53C23 (Global geometric and topological methods (à la Gromov); differential geometric analysis on metric spaces), 20F67. arXiv math.MG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Fix a base point o in a metric space. The Gromov product (x\|y) = (d(o,x) + d(o,y) − d(x,y))/2 measures roughly how long paths from o to x and to y stay together. The space is δ-hyperbolic if (x\|z) ≥ min((x\|y), (y\|z)) − δ for all points x, y, z.

**Problem.** In a δ-hyperbolic space, say that a sequence converges to infinity if (xₙ\|xₘ) → ∞ as both indices grow. On such sequences, the relation defined by (xₙ\|yₙ) → ∞ is transitive.

**How the definition helps.** Applied to xₙ, yₙ, zₙ, the inequality gives (xₙ\|zₙ) ≥ min((xₙ\|yₙ), (yₙ\|zₙ)) − δ (our own argument). Both products on the right tend to ∞, so (xₙ\|zₙ) tends to ∞ too. With the thin-triangle definition, one must first prove this inequality. That proof is the theorem that the two definitions agree up to a change of δ (our own comparison).

**Wikipedia:** [Hyperbolic metric space](https://en.wikipedia.org/wiki/Hyperbolic_metric_space). It says: “converging to infinity are considered equivalent when”

**Sources:** none listed.

### Total absolute curvature ∫\|κ\| ds bounds knot complexity via Fenchel and Fáry–Milnor

**Remember:** Integrating \|κ\| ds equals the average number of projection extrema, giving 2π for closed curves and &gt; 4π for knotted ones.

*True by definition.* Rank \#6591. MSC 53C42 (Differential geometry of immersions (minimal, prescribed curvature, tight, etc.)), 53A04. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The total absolute curvature of a closed smooth curve γ in ℝⁿ is ∫\_γ \|κ(s)\| ds (generalizing via the Gauss map to ∫ \|K\| dA for higher-dimensional submanifolds, whose minimum characterizes tight immersions).

**Problem.** Every closed space curve has total absolute curvature ≥ 2π with equality iff planar convex (Fenchel's theorem), and every nontrivial smooth knot in ℝ³ has total absolute curvature &gt; 4π (Fáry–Milnor theorem).

**How the definition helps.** By Crofton's theorem on the sphere, (1/π)∫\|κ\| ds equals the average number of critical points of linear height functions along γ, so a nontrivial knot must have at least two maxima in almost every direction, giving &gt; 4π (our own). Extending this to surfaces and submanifolds yields the Chern–Lashof inequality ∫\|K\| ≥ ∑ b<sub>i</sub>(M).

**Wikipedia:** [Total absolute curvature](https://en.wikipedia.org/wiki/Total_absolute_curvature). It says: “The total absolute curvature may also be defined for curves in three-dimensional Euclidean space. Again, it is at least 2π (this is Fenchel's theorem), but may be larger. ... According to the Fáry–Milnor theorem, every nontrivial smooth knot must have total absolute curvature greater than 4π.”

**Sources:**

- J. W. Milnor, On the total curvature of knots, Ann. of Math. 52 (1950) 248–257

### Hermitian metrics unify complex and Riemannian structures in U(n) without dω = 0

**Remember:** Dropping closedness dω = 0 gives Hermitian metrics on every complex manifold, linking U(n)-structures to Kähler geometry.

*True by definition.* Rank \#4518. MSC 53C56 (Other complex differential geometry), 32Q15. arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Hermitian manifold is a complex manifold equipped with a smoothly varying Hermitian inner product on each holomorphic tangent space—equivalently, a Riemannian metric preserved by the integrable complex structure J, yielding a nondegenerate fundamental 2-form ω(X, Y) = g(JX, Y).

**Problem.** Unlike Kähler metrics (which fail to exist on non-Kähler complex manifolds like Hopf surfaces), Hermitian metrics exist on every complex manifold via partitions of unity and recover Kähler geometry precisely when dω = 0.

**How the definition helps.** Relaxing the closed-form condition dω = 0 while keeping U(n) compatibility lets every complex manifold carry canonical metrics, Chern connections, and Gauduchon representatives (∂∂̄ω<sup>n−1</sup> = 0) (our own). Extending Kähler Hodge theory and stability theorems to non-Kähler Hermitian manifolds requires controlling the torsion dω.

**Wikipedia:** [Hermitian manifold](https://en.wikipedia.org/wiki/Hermitian_manifold). It says: “More precisely, a Hermitian manifold is a complex manifold with a smoothly varying Hermitian inner product on each (holomorphic) tangent space. ... On any almost Hermitian manifold, we can introduce a fundamental 2-form ... If both the almost complex structure and the fundamental form are integrable, then we have a Kähler structure.”

**Sources:**

- D. Huybrechts, Complex Geometry: An Introduction (2005), Ch. 3

### Formal integrability of L ∩ L̄ = 0 abstracts real hypersurfaces into CR manifolds

**Remember:** A bracket-closed subbundle L ⊂ ℂTM with L ∩ L̄ = 0 defines a CR manifold and its tangential Cauchy–Riemann operator ∂̄<sub>b</sub>.

*True by definition.* Rank \#8934. MSC 53C15 (General geometric structures on manifolds (almost complex, almost product structures, etc.)), 32V05. arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A CR (Cauchy–Riemann) manifold is a smooth manifold M equipped with a complex subbundle L ⊂ ℂTM satisfying formal integrability \[L, L\] ⊆ L and L ∩ L̄ = {0}, which defines the tangential Cauchy–Riemann operator ∂̄<sub>b</sub> f = df\|<sub>L̄</sub>.

**Problem.** Every real hypersurface in ℂⁿ inherits a canonical CR structure whose CR functions ∂̄<sub>b</sub> f = 0 generalize boundary values of holomorphic functions, with the Levi form governing pseudoconvexity.

**How the definition helps.** Keeping only the holomorphic tangent vectors L = T<sup>1,0</sup>ℂⁿ ∩ ℂTM and their commutator closure extracts the intrinsic boundary geometry of complex domains without needing the ambient ℂⁿ (our own). Determining when an abstract CR manifold embeds locally in ℂⁿ (the Kuranishi–Akahori–Nirenberg problem) is subtle and fails in real dimension 3.

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “Formally, a CR manifold is a differentiable manifold M together with a preferred complex distribution L, or in other words a complex subbundle of the complexified tangent bundle ℂTM = TM ⊗\_ℝ ℂ such that \[L, L\] ⊆ L (L is formally integrable) and L ∩ L̄ = {0}.”

**Sources:**

- M. S. Baouendi, P. Ebenfelt, and L. P. Rothschild, Real Submanifolds in Complex Space and Their Mappings (1999)

### Harmonic coordinates make Ricci elliptic, proving Einstein metrics analytic

**Remember:** In harmonic coordinates Δxⁱ = 0, Ric = −½Δg + lower terms becomes elliptic, so Einstein metrics are real-analytic.

*Makes the theorem clean to state or prove.* Rank \#5341. MSC 53C21 (Methods of global Riemannian geometry, including PDE methods; curvature restrictions), 58J05, 53C25. arXiv math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Harmonic coordinates are local coordinates whose coordinate functions solve the Laplace equation of the metric.

**Problem.** An Einstein metric, with Ric = λg, is real analytic in harmonic coordinates. So every Einstein metric gives its manifold a real-analytic structure (DeTurck–Kazdan).

**How the definition helps.** In harmonic coordinates, the Ricci tensor equals −½ times the Laplacian of each metric component, plus terms in the metric and its first derivatives. So the Einstein equation is a quasilinear elliptic system for the metric components, with analytic dependence on them (our own). Elliptic regularity and Morrey's analyticity theorem make the solution analytic (our own). In general coordinates the Ricci operator is not elliptic, because pulling back by diffeomorphisms gives infinitely many solutions with the same curvature (our own).

**Wikipedia:** [Harmonic coordinates](https://en.wikipedia.org/wiki/Harmonic_coordinates). It says: “As a further application of Lanczos' formula, it follows that an Einstein metric is analytic in harmonic coordinates.”

**Sources:**

- [D. M. DeTurck and J. L. Kazdan, Some regularity theorems in Riemannian geometry, Ann. Sci. École Norm. Sup. 14 (1981) 249–260](https://doi.org/10.24033/asens.1405)

### Compact causal diamonds give globally hyperbolic spacetimes longest geodesics

**Remember:** Globally hyperbolic spacetimes lack causal loops and have compact diamonds J⁺(p)∩J⁻(q), trapping longest paths.

*Rules out counterexamples.* Rank \#5242. MSC 53C50 (Global differential geometry of Lorentz manifolds, manifolds with indefinite metrics). arXiv gr-qc. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A spacetime is globally hyperbolic if it has no closed causal paths and every causal diamond is compact. A causal path moves toward the future at or below light speed. The causal diamond from p to q is the set of events on causal paths from p to q.

**Problem.** In a smooth globally hyperbolic spacetime, any two events joined by a causal path are joined by a causal path of greatest elapsed clock time.

**How the definition helps.** Compact diamonds trap a sequence of causal paths whose elapsed times approach the supremum (our own outline). The limit-curve theorem gives a limiting causal path, and upper semicontinuity of elapsed time makes it a longest path. Without compactness this fails: remove the midpoint between two events on a stationary clock in flat spacetime of dimension at least two. Detours then approach the straight path's elapsed time, but none attains it (our own counterexample).

**Wikipedia:** [Globally hyperbolic spacetime](https://en.wikipedia.org/wiki/Globally_hyperbolic_spacetime). It says: “The spacetime is causal, and for every pair of points p and q in M, the subset J⁺(p) ∩ J⁻(q) is compact.”

**Sources:** none listed.

### Zero tension makes an isometric immersion harmonic if and only if minimal

**Remember:** Defining harmonic maps by vanishing tension trace(∇dφ) = 0 equates harmonic isometric immersions with H = 0.

*True by definition.* Rank \#4492. MSC 53C43 (Differential geometric aspects of harmonic maps), 53C42. arXiv math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A map φ between Riemannian manifolds is harmonic when its tension is zero. The tension is the trace of ∇dφ, the covariant derivative of the differential of φ.

**Problem.** An isometric immersion, which preserves lengths of tangent vectors, is harmonic exactly when it is minimal, that is, when its mean curvature vector vanishes.

**How the definition helps.** For an isometric immersion, ∇dφ is the second fundamental form, which measures how the image bends. Tracing it gives the domain dimension times the mean curvature vector (our own argument). So zero tension is the same as zero mean curvature.

**nLab:** [harmonic map](https://ncatlab.org/nlab/show/harmonic+map). It says: “is a harmonic map if and only if it has vanishing”

**Sources:**

- [James Eells and J. H. Sampson, Harmonic Mappings of Riemannian Manifolds (1964)](https://doi.org/10.2307/2373037)

### Horofunction boundaries are compact, basepoint-free, and isometry-invariant

**Remember:** Closing x ↦ d(·, x) − d(x<sub>0</sub>, x) compactifies any proper metric space canonically and isometry-invariantly.

*True by definition. Confidence: medium.* Rank \#8564. MSC 53C23 (Global geometric and topological methods (à la Gromov); differential geometric analysis on metric spaces), 20F67, 51F30. arXiv math.MG, math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let X be a proper geodesic metric space with base point x<sub>0</sub>, and send each point x to the function f<sub>x</sub>(y) = d(y,x) − d(x<sub>0</sub>,x). The horofunction compactification X̄ is the closure of these functions in the space of continuous functions on X, with uniform convergence on compact sets, and the horofunction boundary is ∂X = X̄ ∖ X.

**Problem.** For a proper geodesic metric space X, the space X̄ is compact and metrizable and contains X as an open dense subset. Up to a natural homeomorphism it does not depend on the base point, and every isometry of X extends to a homeomorphism of X̄; for a proper CAT(0) space, ∂X is the visual boundary, whose points are classes of geodesic rays.

**How the definition helps.** The functions f<sub>x</sub> are 1-Lipschitz and vanish at x<sub>0</sub>, so the Arzelà–Ascoli theorem gives compactness, and a new base point x<sub>1</sub> only replaces each function g by g − g(x<sub>1</sub>). An isometry φ acts by g ↦ g∘φ<sup>-1</sup> − g(φ<sup>-1</sup>x<sub>0</sub>), which is continuous for this topology (our own). With the definition by classes of geodesic rays, each of these facts needs its own proof (our own). The work went into showing that X is open in X̄ and, for a CAT(0) space, that each boundary function is the Busemann function of exactly one geodesic ray from x<sub>0</sub>.

**Wikipedia:** [Busemann function](https://en.wikipedia.org/wiki/Busemann_function). It says: “moreover compactifications arising from different choices of basepoint are naturally homeomorphic”

**Sources:**

- [P. Eberlein and B. O'Neill, Visibility manifolds, Pacific Journal of Mathematics 46 (1973), 45–109](https://doi.org/10.2140/pjm.1973.46.45)
- [M. R. Bridson and A. Haefliger, Metric Spaces of Non-Positive Curvature, Grundlehren der mathematischen Wissenschaften 319, Springer, 1999](https://doi.org/10.1007/978-3-662-12494-9)

### Dirichlet energy makes 2D harmonic maps conformally invariant

**Remember:** In 2D, conformal factors cancel in energy ½∫\|dφ\|² dA, so harmonic maps depend only on conformal structure.

*True by definition. Confidence: medium.* Rank \#5054. MSC 53C43 (Differential geometric aspects of harmonic maps), 53C18. arXiv math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A harmonic map φ between Riemannian manifolds is a stationary point of the energy under compactly supported variations. The energy is half the integral of \|dφ\|² over the domain.

**Problem.** A harmonic map from a surface stays harmonic when the metric on the surface is multiplied by a smooth positive function.

**How the definition helps.** On a surface, multiplying the metric by λ multiplies the area element by λ and \|dφ\|² by 1/λ (our own argument). The two factors cancel, so the rescaling leaves the energy of every map unchanged, and hence also its stationary points. With the definition by the tension field, one must instead track how the connection changes (our own comparison). The first variation formula shows that the two definitions agree.

**nLab:** [harmonic map](https://ncatlab.org/nlab/show/harmonic+map). It says: “which is a critical point of the Dirichlet kinetic energy functional”

**Sources:**

- [James Eells and J. H. Sampson, Harmonic Mappings of Riemannian Manifolds (1964)](https://doi.org/10.2307/2373037)

### Staying below Sⁿ's Yamabe constant prevents bubbling of minimizing sequences

**Remember:** Any bubbling point concentrates at least Sⁿ's Yamabe constant, so strict sub-sphere infima always attain minima.

*Rules out counterexamples.* Rank \#8384. MSC 53C21 (Methods of global Riemannian geometry, including PDE methods; curvature restrictions), 35J61, 58E11. arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Yamabe constant of a conformal class is the infimum over the class of total scalar curvature divided by volume to the power (n − 2)/n. For the round sphere Sⁿ it is 4(n − 1)/(n − 2) times the sharp Sobolev constant of ℝⁿ (our own). A bubble, a minimizing sequence that concentrates at a point, has quotient at least this value (our own).

**Problem.** If a closed manifold of dimension n ≥ 3 has Yamabe constant strictly less than that of the round sphere, the Yamabe quotient attains its minimum. The minimizer gives a conformal metric of constant scalar curvature (Trudinger and Aubin).

**How the definition helps.** A minimizing sequence that does not converge must concentrate, and then its quotient is at least the sphere's value by the sharp Sobolev inequality (our own). The sphere's Yamabe constant is 4(n − 1)/(n − 2) times the sharp Sobolev constant of ℝⁿ (our own). The strict inequality excludes concentration, so the sequence converges to a minimizer (our own). On the round sphere conformal maps push a minimizer into a bubble, and Schoen proved the strict inequality for every other conformal class (our own).

**Paper or page:** [A Variational Approach to the Yamabe Problem: Conformal Transformations and Scalar Curvature on Compact Riemannian Manifolds](https://arxiv.org/abs/2309.02397). It says: “Suppose λ(M)&lt;λ(Sⁿ). Then there exists a minimizer of λ(M) and hence a solution of the Yamabe problem on M.”

**Sources:**

- [J. M. Lee and T. H. Parker, The Yamabe problem, Bull. Amer. Math. Soc. 17 (1987) 37–91](https://doi.org/10.1090/s0273-0979-1987-15514-5)
- [R. Schoen, Conformal deformation of a Riemannian metric to constant scalar curvature, J. Differential Geom. 20 (1984) 479–495](https://doi.org/10.4310/jdg/1214439291)

### Chern–Simons transgressions add modulo exact forms

**Remember:** Integrating the cylinder Chern character modulo exact forms makes Chern–Simons transgressions additive.

*True by definition.* Rank \#8355. MSC 53C05 (Connections (general theory)), 57R20. arXiv math.DG, math.AT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Join two connections on a vector bundle by a smooth path, and form the cylinder connection, which has zero component along the interval. The Chern–Simons transgression is the integral of its Chern character form over the interval, taken modulo exact forms. The Chern character form of a connection is a closed form built from traces of powers of its curvature.

**Problem.** For connections A, B and C, the transgression from A to B plus that from B to C equals that from A to C.

**How the definition helps.** Modulo exact forms the transgression does not depend on the path, so only the two end connections matter. Integrating along two consecutive paths adds their forms, and the joined path gives the same class as the direct path. In our own proof, Stokes’ theorem on a triangle of connections makes the difference exact.

**nLab:** [differential K-theory](https://ncatlab.org/nlab/show/differential+K-theory). It says: “This is indeed well defined in that it is independent of the chosen concordance, up to an exact term.”

**Sources:**

- [James Simons and Dennis Sullivan, Structured vector bundles define differential K-theory, §1](https://www.math.stonybrook.edu/~dennis/publications/PDF/DS-pub-0126.pdf)

### Translation-invariant instantons become Bogomolny monopoles on 3-manifolds

**Remember:** Writing ℝ-invariant 4D connections as A + φ dt turns anti-self-duality directly into F<sub>A</sub> = ⋆d<sub>A</sub>φ.

*True by definition.* Rank \#9023. MSC 53C07 (Special connections and metrics on vector bundles (Hermite-Einstein, Yang-Mills)). arXiv math.DG, math-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** On ℝ × Y, for an oriented Riemannian three-manifold Y, a translation-invariant connection has the form A + φ dt. Here A is a connection on Y, and φ, the Higgs field, is a section of the adjoint bundle.

**Problem.** Give ℝ × Y the product metric and the time-first orientation. Then A + φ dt is anti-self-dual exactly when Fₐ = ⋆dₐφ on Y, where ⋆ is the Hodge star of Y.

**How the definition helps.** The curvature of A + φ dt has just two parts, Fₐ and dₐφ ∧ dt (our own). The four-dimensional Hodge star swaps spatial two-forms with mixed ones (our own calculation). Anti-self-duality says that this star sends the curvature to its negative. With this orientation, that pairs Fₐ with dₐφ ∧ dt and says Fₐ = ⋆dₐφ.

**nLab:** [Bogomolny equation](https://ncatlab.org/nlab/show/Bogomolny+equation). It says: “The Bogomolny equations are differential equations re-expressing the equations of motion of self-dual Yang-Mills theory”

**Wikipedia:** [Yang–Mills equations](https://en.wikipedia.org/wiki/Yang%E2%80%93Mills_equations). It says: “By requiring the anti-self-duality equations to be invariant under translations in a single direction of ℝ⁴, one obtains the Bogomolny equations”

**Sources:** none listed.

### Hilbert's cross-ratio distance makes straight segments geodesics in convex domains

**Remember:** Defining Hilbert distance as log cross-ratio along boundary chords makes every straight segment additive.

*True by definition. Confidence: medium.* Rank \#11406. MSC 53C60 (Global differential geometry of Finsler spaces and generalizations (areal metrics)), 52A20. arXiv math.MG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let Ω ⊂ ℝⁿ be a bounded open convex set. The line through distinct points A and B of Ω meets the boundary at X and Y, in the order X, A, B, Y. The Hilbert distance is d(A,B) = log((\|XB\|·\|AY\|)/(\|XA\|·\|BY\|)), the logarithm of a cross-ratio, and d(A,A) = 0.

**Problem.** If C lies on the segment from A to B, then d(A, B) = d(A, C) + d(C, B). Thus straight segments are shortest paths in the Hilbert metric.

**How the definition helps.** For C between A and B the boundary points X and Y are the same, and the cross-ratios multiply because \|XC\| and \|CY\| cancel (our own proof). Taking logarithms gives d(A,B) = d(A,C) + d(C,B). So the segment has length d(A,B), and by the triangle inequality no path is shorter.

**Wikipedia:** [Hilbert metric](https://en.wikipedia.org/wiki/Hilbert_metric). It says: “Then the Hilbert distance d(A, B) is the logarithm of the cross-ratio of this quadruple of points”

**Sources:**

- [David Hilbert, Ueber die gerade Linie als kürzeste Verbindung zweier Punkte, Mathematische Annalen 46 (1895)](https://doi.org/10.1007/BF02096204)

### Busemann convexity makes geodesic contractions continuous, proving contractibility

**Remember:** Requiring convex distance t ↦ d(c(t), c′(t)) between geodesics contracts any Busemann space continuously to a point.

*True by definition. Confidence: medium.* Rank \#10213. MSC 53C70 (Direct methods (G-spaces of Busemann, etc.)), 53C23. arXiv math.MG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A geodesic space is Busemann convex if the distance between any two constant-speed geodesics is a convex function of time. That is, for geodesics c and c′ on \[0,1\], the function t ↦ d(c(t), c′(t)) is convex.

**Problem.** Every Busemann convex geodesic space is contractible. In particular, every CAT(0) space is contractible.

**How the definition helps.** For geodesics c and c′ from a common start, convexity gives d(c(t), c′(t)) ≤ t·d(c(1), c′(1)) (our own). So geodesics are unique and depend continuously on their endpoint (our own argument). Sliding each point along its geodesic to a fixed base point is therefore a continuous contraction (our own). CAT(0) spaces are Busemann convex, which gives the second claim.

**Paper or page:** [A Gentle Introduction to CAT(0) Spaces](https://arxiv.org/abs/2406.09883). It says: “X is contractible”

**Sources:** none listed.

### Horizontal curves of bracket-generating distributions connect all points

**Remember:** Infimizing length along bracket-generating horizontal curves yields a finite Carnot–Carathéodory metric.

*True by definition.* Rank \#9936. MSC 53C17 (Sub-Riemannian geometry). arXiv math.DG, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A sub-Riemannian manifold equips a manifold M with a horizontal subbundle H ⊂ TM and an inner product on H. Its Carnot–Carathéodory distance is the infimum of lengths of piecewise smooth curves everywhere tangent to H.

**Problem.** Chow–Rashevskii theorem: if iterated Lie brackets of horizontal vector fields span TM everywhere, then every two points in a connected component are joined by a horizontal curve and Carnot–Carathéodory distance is finite and continuous.

**How the definition helps.** Non-commuting horizontal flows generate motion in missing bracket directions, so restricting paths to H still reaches an open neighborhood of every point and induces the manifold topology (our own).

**Wikipedia:** [Sub-Riemannian manifold](https://en.wikipedia.org/wiki/Sub-Riemannian_manifold). It says: “Roughly speaking, to measure distances in a sub-Riemannian manifold, you are allowed to go only along curves tangent to so-called horizontal subspaces. Sub-Riemannian manifolds (and so, a fortiori, Riemannian manifolds) carry a natural intrinsic metric called the metric of Carnot–Carathéodory.”

**Sources:**

- W.-L. Chow, Über Systeme von linearen partiellen Differentialgleichungen erster Ordnung, Math. Ann. 117 (1939) 98–105
- R. Montgomery, A Tour of Subriemannian Geometries, Their Geodesics and Applications (2002)

### Isoparametric submanifolds have constant principal curvatures and survive MCF

**Remember:** Flat normal bundle plus constant principal curvatures along parallel normals yield rigid focal families stable under MCF.

*True by definition.* Rank \#12609. MSC 53C40 (Global submanifolds), 53C42. arXiv math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An immersed submanifold of Euclidean space (or a sphere) is isoparametric if its normal bundle is flat and the principal curvatures along every parallel normal vector field are constant.

**Problem.** Isoparametric hypersurfaces in spheres have rigid numbers of distinct principal curvatures g ∈ {1, 2, 3, 4, 6} (Münzner's theorem), foliate the sphere by parallel hypersurfaces around two focal submanifolds, and remain isoparametric under mean curvature flow.

**How the definition helps.** Constancy of all principal curvatures makes parallel displacement along normal rays preserve the shape operator uniformly, reducing mean curvature flow to an ODE on the parallel family (our own). Proving Münzner's restriction g ∈ {1, 2, 3, 4, 6} uses the cohomology ring of the focal submanifolds.

**Wikipedia:** [Isoparametric manifold](https://en.wikipedia.org/wiki/Isoparametric_manifold). It says: “In Riemannian geometry, an isoparametric manifold is a type of (immersed) submanifold of Euclidean space whose normal bundle is flat and whose principal curvatures are constant along any parallel normal vector field. The set of isoparametric manifolds is stable under the mean curvature flow.”

**Sources:**

- R. S. Palais and C.-L. Terng, Critical Point Theory and Submanifold Geometry (1988)

### Randers Finsler metrics add a 1-form drift to encode Zermelo navigation geodesics

**Remember:** Perturbing a Riemannian norm by a 1-form β (\|β\| &lt; 1) defines Randers metrics, whose geodesics solve Zermelo's wind problem.

*True by definition.* Rank \#11233. MSC 53C60 (Global differential geometry of Finsler spaces and generalizations (areal metrics)), 53B40. arXiv math.DG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A Randers metric on a manifold M is an asymmetric Finsler norm of the form F(x, v) = √(a<sub>x</sub>(v, v)) + β<sub>x</sub>(v), where a is a Riemannian metric and β is a 1-form with Riemannian norm strictly less than 1.

**Problem.** Randers metrics are precisely the Finsler travel-time metrics of Zermelo's navigation problem on a Riemannian manifold under a wind vector field W (\|W\| &lt; 1), classifying all constant-flag-curvature Randers spaces via Killing winds.

**How the definition helps.** Adding a linear 1-form β to a Euclidean norm shifts the unit ball's center off the origin cleanly, matching the asymmetric unit-speed indicatrix of a swimmer moving in a steady current W (our own). Bao–Robles–Shen proved constant flag curvature holds iff the navigation metric has constant sectional curvature and W is a homothetic vector field.

**Wikipedia:** [Randers metric](https://en.wikipedia.org/wiki/Randers_metric). It says: “A Randers metric is a Finsler metric in which the length of a tangent vector is the sum of its Riemannian length and the value of a differential one-form on that vector. ... Randers metrics arise in Zermelo's navigation problem, which asks for paths of least travel time in the presence of a prescribed wind or current.”

**Sources:**

- D. Bao, C. Robles, and Z. Shen, Zermelo navigation on Riemannian manifolds, J. Differential Geom. 66 (2004) 377–435

### Modeling fields as U(1)-connections quantizes magnetic charge topologically

**Remember:** Treating electromagnetism as a U(1)-connection makes enclosed magnetic flux ∫F/2π an integer first Chern number.

*True by definition.* Rank \#8920. MSC 53C05 (Connections (general theory)), 81T13, 55R40. arXiv math-ph, math.DG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Away from the magnetic charges, model the electromagnetic field as a connection on a principal U(1)-bundle, with real curvature F and electric charge 1. The magnetic charge inside an oriented sphere S is ∫ₛ F/(2π).

**Problem.** Dirac charge quantization holds: in units where the electric charge is 1, the magnetic charge is an integer.

**How the definition helps.** The integral ∫ₛ F/(2π) is the first Chern number of the bundle over S, which counts how the bundle twists (our own). The first Chern number of a circle bundle over a sphere is an integer, so the magnetic charge is an integer (our own argument).

**nLab:** [Dirac charge quantization](https://ncatlab.org/nlab/show/Dirac+charge+quantization), [differential cohomology](https://ncatlab.org/nlab/show/differential+cohomology). It says: “Equivalently this means that the electromagnetic field is a cocycle in ordinary differential cohomology of degree 2.”

**Sources:**

- [P. A. M. Dirac, Quantised Singularities in the Electromagnetic Field, Proc. Roy. Soc. A 133 (1931) 60–72](https://doi.org/10.1098/rspa.1931.0130)
- [Daniel S. Freed, Dirac Charge Quantization and Generalized Differential Cohomology, Surveys in Differential Geometry 7 (2000) 129–194, arXiv:hep-th/0011220](https://arxiv.org/abs/hep-th/0011220)

### Slope polystability characterizes bundles with Hermite–Einstein metrics

**Remember:** Comparing degree/rank slopes defines polystability, the exact algebraic criterion for Hermite–Einstein metrics.

*Makes the theorem clean to state or prove.* Rank \#10339. MSC 53C07 (Special connections and metrics on vector bundles (Hermite-Einstein, Yang-Mills)), 32L05. arXiv math.DG, math.AG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Fix a Kähler form and define slope as degree with respect to that form divided by rank. A bundle is stable if every coherent subsheaf of positive smaller rank has strictly smaller slope. A polystable bundle is a direct sum of stable bundles of equal slope.

**Problem.** A holomorphic vector bundle over a compact Kähler manifold has a Hermite–Einstein metric exactly when it is polystable. Such a metric has curvature whose contraction with the Kähler form is a constant times the identity.

**How the definition helps.** Polystability includes stable bundles and their equal-slope direct sums in one condition (our own observation). The Donaldson–Uhlenbeck–Yau theorem proves that this condition is equivalent to existence of a Hermite–Einstein metric.

**Paper or page:** [Blowing-up Hermitian Yang--Mills connections](https://arxiv.org/abs/2301.00525), [Semi-stability and local wall-crossing for hermitian Yang-Mills connections](https://arxiv.org/abs/2304.05245). It says: “There exists a Hermite–Einstein metric on E with respect to ω if and only if E is polystable with respect to L”

**Sources:**

- [A. Clarke and C. Tipler, Blowing-up Hermitian Yang–Mills connections, arXiv:2301.00525 (2023)](https://arxiv.org/abs/2301.00525)
- [K. Uhlenbeck and S.-T. Yau, On the existence of hermitian-yang-mills connections in stable vector bundles, Communications on Pure and Applied Mathematics 39 (1986) S257–S293](https://doi.org/10.1002/cpa.3160390714)

### Simplicial volume bounds mapping degree by one triangle inequality

**Remember:** Infimizing ℓ¹-norm over real fundamental cycles defines simplicial volume ‖M‖, giving ‖M‖ ≥ \|deg f\|·‖N‖ at once.

*True by definition.* Rank \#10821. MSC 53C23 (Global geometric and topological methods (à la Gromov); differential geometric analysis on metric spaces), 57N65. arXiv math.GT, math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The norm of a real singular cycle is the sum of the absolute values of its coefficients. The simplicial volume ‖M‖ of a connected closed oriented manifold M is the infimum of the norms of cycles that represent its fundamental class.

**Problem.** For a map f from M to N between connected closed oriented manifolds of the same dimension, ‖M‖ ≥ \|deg f\| · ‖N‖. So a self-map of absolute degree greater than one forces zero simplicial volume.

**How the definition helps.** Pushing a cycle forward along f never increases its norm, because each simplex maps to one simplex (our own proof). The pushed-forward fundamental cycle of M represents deg f times the fundamental class of N (our own). Dividing by deg f ≠ 0 gives a fundamental cycle of N with norm at most the original norm over \|deg f\|. Taking the infimum gives ‖N‖ ≤ ‖M‖/\|deg f\|.

**Wikipedia:** [Simplicial volume](https://en.wikipedia.org/wiki/Simplicial_volume). It says: “one defines the simplicial norm by minimizing the sum of the absolute values of the coefficients over all singular chains homologous to a given cycle. The simplicial volume is the simplicial norm of the fundamental class.”

**Sources:**

- [Gromov, M. (1982). Volume and bounded cohomology. Publications Mathématiques de l'IHÉS 56, 5–99.](https://doi.org/10.5802/pmihes.3)

### Degree-two Deligne cocycles classify circle bundle gerbes with connection

**Remember:** Packaging triple-overlap circles, overlap 1-forms, and patch 2-forms into Deligne cocycles classifies gerbes.

*Makes the theorem clean to state or prove.* Rank \#11878. MSC 53C08 (Differential geometric aspects of gerbes and differential characters). arXiv math.DG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** On a good cover, a degree-two Deligne cocycle is the gluing data of a gerbe, a higher analogue of a line bundle. It has circle functions g on triple overlaps, real one-forms A on double overlaps, and two-forms B, the curving, on patches. With δ the alternating Čech coboundary, it satisfies δg = 1, δA = g⁻¹dg/(2πi) and δB = dA.

**Problem.** Degree-two Deligne cocycles modulo changes of local trivialization classify circle bundle gerbes with connection and curving up to stable isomorphism.

**How the definition helps.** The three equations are the gluing rules for the gerbe, its connection and its curving. Changes of local trivialization and patch connections change the cocycle by a coboundary (our own explanation). The classification theorem reconstructs the gerbe from these local data.

**Wikipedia:** [Bundle gerbe](https://en.wikipedia.org/wiki/Bundle_gerbe). It says: “a geometrical model of certain 1-gerbes with connection, or equivalently of a 2-class in Deligne cohomology.”

**Sources:**

- [M. K. Murray and D. Stevenson, Bundle Gerbes: Stable Isomorphism and Local Theory](https://doi.org/10.1112/s0024610700001551)
- [P. Gajer, Geometry of Deligne cohomology](https://doi.org/10.1007/s002220050118)

### Cheeger–Simons differential characters force integral curvature periods

**Remember:** Differential characters map cycles to ℝ/ℤ matching ∫ω mod ℤ on boundaries, forcing integral curvature periods.

*True by definition.* Rank \#11355. MSC 53C08 (Differential geometric aspects of gerbes and differential characters). arXiv math.DG, math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A degree-k differential character is an additive map h from smooth integral (k−1)-cycles to ℝ/ℤ. Its curvature is the k-form ω whose integral over each smooth integral k-chain C equals h(∂C) modulo integers.

**Problem.** The curvature of a differential character integrates to an integer on every smooth integral k-cycle.

**How the definition helps.** If C is a cycle, then ∂C = 0 and h(0) = 0 by additivity, so the integral of ω over C is zero modulo integers.

**nLab:** [Cheeger-Simons differential character](https://ncatlab.org/nlab/show/Cheeger-Simons+differential+character). It says: “this assignment coincides with the integral”

**Sources:**

- [Jeff Cheeger and James Simons, Differential characters and geometric invariants (1985), §1](https://doi.org/10.1007/BFb0075216)

### Closedness of ω is precisely why every Hamiltonian flow preserves it

**Remember:** A symplectic 2-form is closed and nondegenerate, so Cartan's formula makes ℒ<sub>X<sub>H</sub></sub>ω = ι(X<sub>H</sub>)dω = 0 for every H.

*True by definition.* Rank \#2886. MSC 53D05 (Symplectic manifolds (general theory)), 37J06, 70G45. arXiv math.SG, math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A nondegenerate 2-form ω lets each smooth function H define a Hamiltonian vector field Vₕ by ι(Vₕ)ω = dH, where ι(V)ω means ω(V, ·). The form is symplectic when it is also closed, dω = 0.

**Problem.** On a 2n-dimensional manifold with nondegenerate two-form ω, all local Hamiltonian flows preserve ω exactly when dω = 0. In that case they preserve the volume form ωⁿ, as in Liouville’s theorem.

**How the definition helps.** Cartan's formula for the Lie derivative ℒ gives ℒ(Vₕ)ω = d(dH) + ι(Vₕ)dω = ι(Vₕ)dω. At each point Hamiltonian fields reach every tangent vector, so all these contractions vanish exactly when dω = 0 (our own argument). Preserving ω also preserves its power ωⁿ.

**Wikipedia:** [Symplectic manifold](https://en.wikipedia.org/wiki/Symplectic_manifold). It says: “the requirement for the vanishing Lie derivative along flows of Vₕ corresponding to arbitrary smooth H is equivalent to the requirement that ω should be closed.”

**Sources:** none listed.

### Closedness of ω eliminates all local symplectic invariants via Darboux

**Remember:** Darboux coordinates write any closed nondegenerate 2-form locally as Σ dx<sub>i</sub> ∧ dy<sub>i</sub>, leaving zero local invariants.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#1645. MSC 53D05 (Symplectic manifolds (general theory)), 37J06, 37J39. arXiv math.SG, math.DS. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A symplectic manifold is a manifold with a closed, nondegenerate 2-form ω. Darboux coordinates are local coordinates x₁, …, xₙ, y₁, …, yₙ in which ω = dx₁∧dy₁ + … + dxₙ∧dyₙ.

**Problem.** Near every point of a 2n-dimensional symplectic manifold there are Darboux coordinates (Darboux's theorem). So any two symplectic manifolds of the same dimension are locally the same.

**How the definition helps.** Darboux coordinates give every symplectic form of one dimension the same formula, so nothing local tells two of them apart (our own explanation). Darboux's theorem supplies those coordinates. In Moser's proof, closedness gives local primitives for the deformation, and nondegeneracy turns them into a vector field.

**Wikipedia:** [Darboux's theorem](https://en.wikipedia.org/wiki/Darboux%27s_theorem). It says: “Darboux's theorem for symplectic manifolds implies that there are no local invariants in symplectic geometry”

**Sources:**

- [G. Darboux, Sur le problème de Pfaff, Bulletin des Sciences Mathématiques 6 (1882) 14–36, 49–68](http://gallica.bnf.fr/ark:/12148/bpt6k68005v)

### Dividing by the level's stabilizer makes symplectic reduction work generally

**Remember:** Quotienting μ⁻¹(α) by stabilizer G\_α kills exactly the null directions of ω, yielding a symplectic quotient.

*Rules out counterexamples.* Rank \#2412. MSC 53D20 (Momentum maps; symplectic reduction), 70H33. arXiv math.SG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let μ be an equivariant momentum map, a map to 𝔤\* that generates the action and satisfies μ(g·p) = Ad\*(g)μ(p). The reduced space at α in 𝔤\* is μ⁻¹(α)/Gα, where Gα is the subgroup of G that fixes α under the coadjoint action Ad\*.

**Problem.** If Gα acts freely and properly on μ⁻¹(α), then μ⁻¹(α)/Gα is a symplectic manifold. Its form pulls back to the restriction of ω to μ⁻¹(α).

**How the definition helps.** On the level, the directions that ω pairs to zero with the level are the Gα-orbit directions, so ω descends (our own). By equivariance, g carries μ⁻¹(α) onto μ⁻¹(g·α), so only Gα preserves the level, and dividing by all of G fails (our own). For rotations of space, only the rotations about a nonzero angular momentum vector preserve its level (our own).

**Paper or page:** [From Symplectic to Poisson. A Study of Reduction and a Proposal Towards Implosion](https://arxiv.org/abs/2202.05783v1), [From Symplectic to Poisson. A Study of Reduction and a Proposal Towards Implosion](https://arxiv.org/abs/2202.05783v1). It says: “Suppose that G\_α acts freely and properly on μ⁻¹(α). Then there is a unique symplectic structure ω\_α on M//\_αG := μ⁻¹(α)/G\_α such that i\*ω = π\*ω\_α”

**Sources:**

- [J. Marsden and A. Weinstein, Reduction of symplectic manifolds with symmetry, Reports on Mathematical Physics 5 (1974) 121–130](https://doi.org/10.1016/0034-4877(74)90021-4)

### Hamiltonian group actions turn Noether's conservation theorem into one line

**Remember:** An invariant H has {Φ(ξ), H} = 0, so skew-symmetry gives {H, Φ(ξ)} = 0: the momentum map Φ is conserved at once.

*True by definition.* Rank \#2060. MSC 53D20 (Momentum maps; symplectic reduction), 70H33. arXiv math.SG, math.MP. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Hamiltonian Lie algebra action on a symplectic manifold assigns each element ξ a smooth function Φ(ξ) linearly. It satisfies {Φ(ξ),Φ(η)} = Φ(\[ξ,η\]) for all ξ and η, and ξ acts by the Hamiltonian vector field of Φ(ξ).

**Problem.** If a Hamiltonian Lie algebra action preserves the energy H, every charge Φ(ξ) stays constant along the Hamiltonian flow of H.

**How the definition helps.** Energy invariance gives {Φ(ξ),H} = 0 for every ξ. Skew-symmetry gives {H,Φ(ξ)} = 0, so each charge has zero time derivative.

**nLab:** [Noether's theorem](https://ncatlab.org/nlab/show/Noether%27s+theorem). It says: “Hence the "Hamiltonian Noether theorem" is all captured already by the very notion of Hamiltonian action and the statement that the Poisson bracket is skew-symmetric (is a Lie algebra bracket).”

**Sources:**

- [Emmy Noether, Invariante Variationsprobleme, Nachr. Ges. Wiss. Göttingen, Math.-Phys. Kl. (1918) 235–257; English translation by M. A. Tavel, Invariant Variation Problems, arXiv:physics/0503066](https://arxiv.org/abs/physics/0503066)

### Fixed cohomology lets Moser's isotopy straighten families of symplectic forms

**Remember:** Keeping \[ω<sub>t</sub>\] constant makes dω<sub>t</sub>/dt exact, so Moser's time-dependent flow pulls every ω<sub>t</sub> back to ω<sub>0</sub>.

*Rules out counterexamples.* Rank \#3625. MSC 53D05 (Symplectic manifolds (general theory)). arXiv math.SG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A symplectic form is a closed nondegenerate two-form. A smooth path of symplectic forms ωₜ is cohomologous when every difference ωₜ − ωₛ is exact, that is, the derivative of a one-form.

**Problem.** On a compact manifold without boundary, a smooth path of cohomologous symplectic forms ωₜ admits a smooth family of diffeomorphisms φₜ starting at the identity. Each φₜ pulls ωₜ back to the initial form ω₀.

**How the definition helps.** Fixed cohomology makes the velocity exact: ∂ₜωₜ = dαₜ for one-forms αₜ that vary smoothly in t (our own). By Cartan's formula, the flow of the field Vₜ with ωₜ(Vₜ, ·) = −αₜ keeps the pullback of ωₜ constant (our own outline). Compactness lets the flow run for all t, and without fixed cohomology the result fails. On a product of two area-one tori, the forms tσ₁ + σ₂/t change the period over the first torus, which an isotopy must keep (our own example).

**Paper or page:** [Lectures on Symplectic Geometry, Poisson Geometry, Deformation Quantization and Quantum Field Theory](https://arxiv.org/abs/2012.14662v1). It says: “Then there exists an isotopy ρ ⦂ M × ℝ → M such that”

**Sources:** none listed.

### The coordinate-free tautological 1-form makes cotangent lifts symplectic

**Remember:** Defining θ\_α(v) = α(dπ(v)) on T\*M coordinate-freely makes every cotangent lift preserve both θ and ω = dθ.

*True by definition. Confidence: medium.* Rank \#1733. MSC 53D05 (Symplectic manifolds (general theory)). arXiv math.SG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The tautological one-form θ on a cotangent bundle T\*M acts on a tangent vector v at a covector α by θ(v) = α(dπ(v)). Here π is the projection of T\*M to M, so θ feeds the projected vector to α itself. The canonical symplectic form is dθ.

**Problem.** The cotangent lift of a diffeomorphism f from M to N sends a covector α at x to α ∘ (df)⁻¹ at f(x). This lift pulls the canonical symplectic form of T\*N back to that of T\*M.

**How the definition helps.** The cotangent lift preserves θ because the inverse derivative acting on covectors cancels the derivative acting on projected tangent vectors (our own check). Pullback commutes with exterior differentiation, so the lift preserves dθ.

**nLab:** [cotangent bundle](https://ncatlab.org/nlab/show/cotangent+bundle). It says: “The de Rham differential ω ≔ dθ is a symplectic form.”

**Sources:** none listed.

### The KKS form makes homogeneous Hamiltonian spaces cover coadjoint orbits

**Remember:** Equipping each coadjoint orbit O ⊂ 𝔤\* with the KKS form makes every transitive Hamiltonian space cover an orbit.

*True by definition.* Rank \#4286. MSC 53D20 (Momentum maps; symplectic reduction), 22E60. arXiv math.SG, math.RT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A coadjoint orbit O is an orbit of G in 𝔤\* under the coadjoint action, the dual of conjugation. Its Kirillov–Kostant–Souriau form is the unique symplectic form making the inclusion of O into 𝔤\* a momentum map. A momentum map μ for an action on (M, ω) satisfies d⟨μ, ξ⟩ = ω(ξ·p, ·), where ξ·p is the velocity of p under ξ.

**Problem.** If G acts transitively on (M, ω) with a momentum map μ satisfying μ(g·p) = Ad\*(g)μ(p), then μ covers a coadjoint orbit. It pulls the orbit's form back to ω.

**How the definition helps.** With this definition, ω and the pulled-back orbit form obey the same momentum map equation, so they agree on orbit directions, which span (our own). Equivariance puts the image in one coadjoint orbit, and nondegeneracy of ω makes dμ injective, so μ is a covering (our own). The usual formula ω(ξ·λ, η·λ) = ±⟨λ, \[ξ, η\]⟩ needs separate checks that it is well defined and closed (our own).

**Wikipedia:** [Momentum map](https://en.wikipedia.org/wiki/Momentum_map), [Coadjoint representation](https://en.wikipedia.org/wiki/Coadjoint_representation). It says: “Then there exists a unique symplectic structure on 𝒪(F) such that inclusion map 𝒪(F) ↪︎ 𝔤\* is a momentum map.”

**Sources:**

- [B. Kostant, Quantization and unitary representations, Lecture Notes in Mathematics 170 (1970)](https://doi.org/10.1007/bfb0079068)

### Lagrangian normal bundles are cotangent bundles, making neighborhoods standard

**Remember:** On a half-dimensional submanifold where ω = 0, ω identifies its normal bundle with T\*L, giving Weinstein's chart.

*Makes the theorem clean to state or prove.* Rank \#6577. MSC 53D12 (Lagrangian submanifolds; Maslov index), 53D05. arXiv math.SG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A symplectic manifold (M, ω) is a 2n-dimensional manifold with a closed 2-form ω that is nondegenerate at every point. A submanifold L is Lagrangian when it has dimension n and ω vanishes on its tangent spaces.

**Problem.** A diffeomorphism maps a neighbourhood of each compact Lagrangian L onto a neighbourhood of the zero section in T\*L, taking ω to the canonical form. So near L, the symplectic geometry depends only on L as a manifold.

**How the definition helps.** The Lagrangian condition makes v ↦ ω(v, ·) identify the normal bundle of L with T\*L, so T\*L is the natural local model (our own). A tubular neighbourhood map then matches the two forms at each point of L (our own). The real work is the relative Moser theorem, which makes two forms that agree along L equal near L (our own).

**Wikipedia:** [Weinstein's neighbourhood theorem](https://en.wikipedia.org/wiki/Weinstein%27s_neighbourhood_theorem). It says: “While Darboux's theorem identifies locally a symplectic manifold M with T\*L, Weinstein's theorem identifies locally a Lagrangian L with the zero section of T\*L.”

**Paper or page:** [Lectures on Symplectic Geometry, Poisson Geometry, Deformation Quantization and Quantum Field Theory](https://arxiv.org/abs/2012.14662), [Lectures on Symplectic Geometry, Poisson Geometry, Deformation Quantization and Quantum Field Theory](https://arxiv.org/abs/2012.14662). It says: “Then there exist neighborhoods 𝒰₀ of X in T\*X, 𝒰 of X in M and a diffeomorphism φ: 𝒰₀ → 𝒰 such that φ\*ω = ω₀”

**Sources:**

- [Alan Weinstein, Symplectic manifolds and their Lagrangian submanifolds, Advances in Mathematics 6 (1971), 329–346](https://doi.org/10.1016/0001-8708(71)90020-X)

### Broken Floer cylinders compactify moduli spaces so Floer's ∂² = 0

**Remember:** Index-2 Floer cylinder moduli end in pairs of index-1 broken cylinders, so signed boundary counts force ∂² = 0.

*Makes the theorem clean to state or prove.* Rank \#6680. MSC 53D40 (Symplectic aspects of Floer homology and cohomology), 57R58. arXiv math.SG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Floer cylinder is a solution of Floer's equation on ℝ × S¹ that runs from one periodic orbit of a Hamiltonian to another. A broken Floer trajectory is a chain of Floer cylinders, each ending at the orbit where the next one starts. The Floer differential ∂ counts, up to translation along ℝ, the Floer cylinders from an orbit x to each orbit of index one less.

**Problem.** On a semipositive manifold, where sphere bubbles cannot spoil the counts, the Floer differential mod 2 satisfies ∂∘∂ = 0. So Floer homology is defined.

**How the definition helps.** Up to translation, the cylinders between orbits with index difference 2 form a one-dimensional space, compactified by the once-broken trajectories. These boundary points are the broken pairs that ∂∂x counts, and a compact one-dimensional space has an even number of them (our own). The work goes into gluing and Gromov compactness, which say that limits of Floer cylinders are broken trajectories, possibly with sphere bubbles (our own). Semipositivity keeps sphere bubbles out of these one-dimensional spaces (our own).

**Wikipedia:** [Floer homology](https://en.wikipedia.org/wiki/Floer_homology). It says: “The Gromov compactness theorem is then used to show that the counts of flow lines defining the differential are finite, so that the differential is well-defined and squares to zero.”

**Sources:**

- [A. Floer, Symplectic fixed points and holomorphic spheres, Comm. Math. Phys. 120 (1989) 575–611](https://doi.org/10.1007/BF01260388)

### Equivariant closedness makes Duistermaat–Heckman an exact localization formula

**Remember:** Combining ω and Hamiltonian H into equivariantly closed ω + tH evaluates ∫ e<sup>(−tH)</sup> ωⁿ/n! purely at fixed points.

*True by definition.* Rank \#7649. MSC 53D20 (Momentum maps; symplectic reduction), 55N91. arXiv math.SG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a circle action with Hamiltonian H on a symplectic manifold, the equivariant symplectic form is ω plus tH, up to sign. Here t is the coordinate on the Lie algebra of the circle.

**Problem.** Let a circle of length 2π act on a compact symplectic 2n-manifold with Hamiltonian H and isolated fixed points. Then ∫ e⁻ᵗᴴ ωⁿ/n! is (2π)ⁿ times the sum over fixed points p of e⁻ᵗᴴ⁽ᵖ⁾/(tⁿ w(p)), where w(p) multiplies the weights at p.

**How the definition helps.** Because H is a moment map, the equivariant symplectic form is closed for the equivariant differential, and so is its exponential. The Atiyah–Bott–Berline–Vergne localization formula therefore reduces the integral of the exponential to the fixed points. At a fixed point p the exponential restricts to e⁻ᵗᴴ⁽ᵖ⁾, and the equivariant Euler class there is tⁿ w(p) (our own). The work went into the localization theorem, while Duistermaat and Heckman's own proof studied how reduced spaces vary (our own).

**Wikipedia:** [Duistermaat–Heckman formula](https://en.wikipedia.org/wiki/Duistermaat%E2%80%93Heckman_formula), [Localization formula for equivariant cohomology](https://en.wikipedia.org/wiki/Localization_formula_for_equivariant_cohomology). It says: “showed how to deduce the Duistermaat–Heckman formula from a localization theorem for equivariant cohomology.”

**Sources:**

- [J. J. Duistermaat and G. J. Heckman, On the variation in the cohomology of the symplectic form of the reduced phase space, Inventiones Mathematicae 69 (1982) 259–268](https://doi.org/10.1007/BF01399506)
- [M. F. Atiyah and R. Bott, The moment map and equivariant cohomology, Topology 23 (1984) 1–28](https://doi.org/10.1016/0040-9383(84)90021-1)

### The tautological contact form on UTM makes geodesic flow a Reeb flow

**Remember:** Restricting the tautological 1-form θ to UTM makes geodesic flow its Reeb flow, preserving Liouville volume.

*True by definition.* Rank \#2997. MSC 53D25 (Geodesic flows in symplectic geometry and contact geometry), 53D10, 37D40. arXiv math.SG, math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** On the unit tangent bundle UTM = {(x, v) ∈ TM : \|v\|<sub>g</sub> = 1} of a Riemannian manifold, the metric induces a canonical contact 1-form θ<sub>u</sub>(V) = g(dπ(V), u) whose Reeb vector field is the geodesic spray.

**Problem.** Geodesic flow on UTM is precisely the Reeb flow of θ, so it automatically preserves the contact structure ker θ and the Liouville volume form θ ∧ (dθ)<sup>n−1</sup>, linking closed geodesics directly to contact homology.

**How the definition helps.** Because the kinetic energy Hamiltonian H = ½\|v\|² has UTM as its regular level set H = ½, its Hamiltonian vector field restricts to the Reeb vector field of θ, making Liouville's volume-preservation theorem a one-line consequence of L<sub>R</sub> θ = 0 (our own). Proving ergodicity of geodesic flows on negatively curved manifolds uses Anosov hyperbolic splittings.

**Wikipedia:** [Unit tangent bundle](https://en.wikipedia.org/wiki/Unit_tangent_bundle). It says: “The metric on M induces a contact structure on UTM. This is given in terms of a tautological one-form ... The volume form θ ∧ dθ<sup>n−1</sup> defines a measure on M, known as the kinematic measure, or Liouville measure, that is invariant under the geodesic flow of M.”

**Sources:**

- G. P. Paternain, Geodesic Flows (1999), Ch. 1

### Normalized symplectic capacities make Gromov's non-squeezing theorem one line

**Remember:** Monotone symplectic capacities giving πr² on balls and cylinders force r ≤ R whenever B(r) embeds into Z(R).

*True by definition.* Rank \#5344. MSC 53D35 (Global theory of symplectic and contact manifolds). arXiv math.SG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A normalized symplectic capacity gives each symplectic manifold of dimension 2n a size c in \[0,∞\]. If M embeds symplectically in N then c(M) ≤ c(N), and multiplying the form by a &gt; 0 multiplies c by a. The radius-r ball and the radius-r cylinder over a conjugate coordinate plane both have size πr².

**Problem.** In standard symplectic space, a ball cannot embed symplectically into a cylinder of smaller radius over a conjugate coordinate plane.

**How the definition helps.** An embedding of the radius-r ball into the radius-R cylinder gives πr² ≤ πR² by monotonicity and normalization, so r ≤ R. The substantive input is that a normalized capacity exists (our own explanation).

**Wikipedia:** [Non-squeezing theorem](https://en.wikipedia.org/wiki/Non-squeezing_theorem). It says: “Given such a capacity, one can verify the non-squeezing theorem”

**Sources:** none listed.

### Symplectomorphisms are characterized by having Lagrangian graphs in M × N

**Remember:** Endowing M × N with (−ω<sub>M</sub>) ⊕ ω<sub>N</sub> makes φ a symplectomorphism if and only if its graph is Lagrangian.

*True by definition.* Rank \#4977. MSC 53D22 (Canonical transformations in symplectic and contact geometry). arXiv math.SG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Lagrangian submanifold is a half-dimensional submanifold on which the symplectic form restricts to zero. On the product M × N, the difference form is the pullback of ω<sub>N</sub> minus the pullback of ω<sub>M</sub>.

**Problem.** A diffeomorphism φ from (M, ω<sub>M</sub>) to (N, ω<sub>N</sub>) preserves the symplectic forms exactly when its graph is Lagrangian for the difference form.

**How the definition helps.** The difference form restricts on the graph to φ\*ω<sub>N</sub> − ω<sub>M</sub>, which vanishes exactly when φ preserves the form (our own calculation). The graph has half the product dimension because φ is a diffeomorphism.

**nLab:** [Lagrangian correspondence](https://ncatlab.org/nlab/show/Lagrangian+correspondence). It says: “The graph of any symplectomorphism induces a Lagrangian correspondence.”

**Sources:** none listed.

### Intersection generators make Floer cohomology of displaceable Lagrangians vanish

**Remember:** Generating HF(L₀, L₁) by L₀ ∩ L₁ forces HF(L, L) = 0 whenever L can be displaced, blocking Hamiltonian separation.

*True by definition.* Rank \#7553. MSC 53D40 (Symplectic aspects of Floer homology and cohomology), 53D12. arXiv math.SG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Lagrangian Floer cohomology HF(L₀,L₁) is the homology of a complex generated by the intersection points of L₀ and L₁. Its differential counts holomorphic strips, maps of ℝ × \[0,1\] with one edge on each Lagrangian.

**Problem.** If an unobstructed Lagrangian L, one whose Floer differential squares to zero, has HF(L,L) ≠ 0, no Hamiltonian diffeomorphism displaces L. When φ(L) meets L transversally, they meet in at least rank HF(L,L) points.

**How the definition helps.** If φ(L) misses L, the complex for L and φ(L) has no generators, so HF(L, φ(L)) = 0 (our own). Floer cohomology does not change under a Hamiltonian isotopy of either Lagrangian, so HF(L,L) = 0 too. The count bound holds because a complex has at least as many generators as its homology has rank (our own). The work moves into this invariance, which is proved by continuation maps (our own).

**Wikipedia:** [Floer homology](https://en.wikipedia.org/wiki/Floer_homology). It says: “The Floer homology of a pair of Lagrangian submanifolds may not always exist; when it does, it provides an obstruction to isotoping one Lagrangian away from the other using a Hamiltonian isotopy.”

**Paper or page:** [Lagrangian Floer theory on compact toric manifolds I](https://arxiv.org/abs/0802.1703). It says: “Let ψ : X → X be a Hamiltonian diffeomorphism such that ψ(L) is transversal to L′. Then we have \#(ψ(L) ∩ L′) ≥ rank\_Λnov HF((L,b),(L′,b′);Λnov).”

**Sources:**

- [A. Floer, Morse theory for Lagrangian intersections, J. Differential Geom. 28 (1988) 513–547](https://doi.org/10.4310/jdg/1214442477)
- [K. Fukaya, Y.-G. Oh, H. Ohta, K. Ono, Lagrangian Intersection Floer Theory: Anomaly and Obstruction, AMS/IP Studies in Advanced Mathematics 46 (2009)](https://doi.org/10.1090/amsip/046.1)

### The tautological 1-form makes graphs of closed 1-forms Lagrangian in T\*Q

**Remember:** Since θ pulls back to β on graph(β), ω = dθ vanishes on graph(β) if and only if dβ = 0.

*True by definition.* Rank \#8151. MSC 53D12 (Lagrangian submanifolds; Maslov index), 53D05. arXiv math.SG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The tautological 1-form θ on T∗Q is the one 1-form whose pullback along the graph of every 1-form β on Q is β itself. The symplectic form on T∗Q is dθ.

**Problem.** The graph of a 1-form β is Lagrangian in T∗Q, meaning half-dimensional with dθ vanishing on it, exactly when β is closed, dβ = 0.

**How the definition helps.** By definition θ pulls back along the graph of β to β, and pullback commutes with exterior differentiation, so dθ pulls back to dβ (our own). The graph has half the dimension of T∗Q, so it is Lagrangian exactly when dβ = 0.

**nLab:** [Liouville-Poincaré 1-form](https://ncatlab.org/nlab/show/Liouville-Poincar%C3%A9+1-form). It says: “for every smooth section σ ∈ Γ(T\* X) the identification σ\* θ = j(σ) between the pullback of θ along σ and the 1-form corresponding to σ under j.”

**Wikipedia:** [Tautological one-form](https://en.wikipedia.org/wiki/Tautological_one-form), [Symplectic manifold](https://en.wikipedia.org/wiki/Symplectic_manifold). It says: “The graph of a closed 1-form on M is a Lagrangian submanifold of T∗M. In particular, the graph of df is Lagrangian.”

**Sources:** none listed.

### Maximal nonintegrability caps Legendrian submanifolds at half dimension

**Remember:** A contact hyperplane field ξ = ker α has nondegenerate dα on ξ, capping Legendrian submanifolds at dimension n.

*True by definition.* Rank \#7262. MSC 53D10 (Contact manifolds (general theory)), 58A30. arXiv math.SG, math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A contact structure on a (2n + 1)-manifold is a hyperplane field ξ = ker α on which dα is nondegenerate. This is equivalent to the usual condition α∧(dα)ⁿ ≠ 0. So each hyperplane ξₚ with dα is a symplectic vector space, one with a nondegenerate antisymmetric form, of dimension 2n.

**Problem.** Every submanifold tangent to a contact structure on a (2n + 1)-manifold has dimension at most n. In particular, in dimension 3 no surface is tangent to the contact planes, even locally.

**How the definition helps.** If L is tangent to ξ, then α and hence dα vanish on L. So each tangent space of L is a subspace of ξ on which dα vanishes, and such subspaces have dimension at most n. The work sits in the equivalence of α∧(dα)ⁿ ≠ 0 with nondegeneracy of dα on ξ (our own).

**Wikipedia:** [Contact geometry](https://en.wikipedia.org/wiki/Contact_geometry). It says: “dαₚ is a symplectic form on the hyperplane at p. Yet, we must also have dα\|<sub>L</sub> = 0, so TₚL is a null space in the local hyperplane, which must have dimension at most n.”

**Sources:**

- [H. Geiges, An Introduction to Contact Topology, Cambridge Studies in Advanced Mathematics 109, Cambridge University Press, 2008](https://doi.org/10.1017/CBO9780511611438)

### Poisson bivectors with \[π, π\] = 0 make \[π, −\] a square-zero differential

**Remember:** Encoding Jacobi as the Schouten bracket \[π, π\] = 0 makes \[π, −\]² = 0 by graded Jacobi, defining Poisson cohomology.

*True by definition. Confidence: medium.* Rank \#9046. MSC 53D17 (Poisson manifolds; Poisson groupoids and algebroids). arXiv math.SG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Poisson bivector is a bivector field π whose Schouten–Nijenhuis bracket with itself vanishes, \[π,π\] = 0. This bracket extends the Lie bracket of vector fields to multivector fields.

**Problem.** On a Poisson manifold, the operator \[π,−\] on multivector fields squares to zero. Its cohomology is called Poisson cohomology.

**How the definition helps.** By the graded Jacobi identity, \[π,\[π,X\]\] = ½\[\[π,π\],X\], which is zero when \[π,π\] = 0 (our own step). Starting instead from the Jacobi identity for functions, one must first derive \[π,π\] = 0 by a coordinate calculation (our own comparison).

**Wikipedia:** [Poisson manifold](https://en.wikipedia.org/wiki/Poisson_manifold). It says: “the condition d\_π ∘ d\_π = 0 is equivalent to \[π,π\]=0”

**Sources:**

- [André Lichnerowicz, Les variétés de Poisson et leurs algèbres de Lie associées, Journal of Differential Geometry 12 (1977), 253–300](https://doi.org/10.4310/jdg/1214433987)

### Metric-compatible J form a contractible space, giving canonical Chern classes

**Remember:** Requiring ω(·, J·) to be a metric retracts compatible J onto convex metrics, making symplectic Chern classes unique.

*True by definition.* Rank \#7882. MSC 53D05 (Symplectic manifolds (general theory)), 53C15. arXiv math.SG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An almost complex structure J is a field of linear maps on the tangent spaces with J² = −1. It is compatible with a symplectic form ω when ω(u, Jv) is a Riemannian metric.

**Problem.** The space of almost complex structures that are compatible with a given symplectic form is non-empty and contractible.

**How the definition helps.** Each metric g gives a compatible J, the orthogonal polar factor of the map A with ω(u, v) = g(Au, v) (our own). This map from metrics to compatible structures is continuous and sends the metric ω(·, J·) back to J (our own). So the compatible structures form a retract of the convex, hence contractible, space of metrics (our own). The work is checking that the polar factor is compatible, and for tamed J, with only ω(v, Jv) &gt; 0, this retraction fails (our own).

**Wikipedia:** [Almost complex manifold](https://en.wikipedia.org/wiki/Almost_complex_manifold). It says: “For example, ω and J are compatible if and only if ω(•, J•) is a Riemannian metric.”

**Paper or page:** [Centralizers of Hamiltonian circle actions on rational ruled surfaces](https://arxiv.org/abs/2202.08255). It says: “The space 𝒥\_ω = 𝒥(M,ω) of all compatible almost complex structures on a symplectic manifold (M,ω) is non-empty and contractible.”

**Sources:**

- [Dusa McDuff and Dietmar Salamon, Introduction to Symplectic Topology, Oxford University Press (2017)](https://doi.org/10.1093/oso/9780198794899.001.0001)

### The loop-space symplectic action makes periodic orbits its critical points

**Remember:** Defining action A<sub>H</sub>(γ) = −∫<sub>D</sub> ω − ∫ H(γ)dt makes 1-periodic orbits of X<sub>H</sub> precisely the critical points of A<sub>H</sub>.

*Makes the theorem clean to state or prove.* Rank \#10197. MSC 53D40 (Symplectic aspects of Floer homology and cohomology), 37J46, 58E05. arXiv math.SG, math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The action functional of a Hamiltonian H is a function on contractible loops in M, each with a chosen disk that it bounds. Its value is minus the symplectic area of the disk minus the time integral of H along the loop, up to sign conventions.

**Problem.** The contractible 1-periodic orbits of a Hamiltonian flow are exactly the critical points of the action functional. So counting fixed points of the time-1 map becomes counting critical points, as in Morse theory.

**How the definition helps.** The first variation of the action vanishes in every direction exactly when the loop's velocity equals the Hamiltonian vector field (our own). The work now goes into a Morse theory for critical points with infinitely many downward and upward directions, which is Floer homology (our own).

**Wikipedia:** [Spectral invariants](https://en.wikipedia.org/wiki/Spectral_invariants). It says: “so that the fixed points of the Hamiltonian diffeomorphism correspond to the critical points of the action functional.”

**Sources:**

- [A. Floer, Symplectic fixed points and holomorphic spheres, Comm. Math. Phys. 120 (1989) 575–611](https://doi.org/10.1007/BF01260388)
- [C. C. Conley and E. Zehnder, The Birkhoff–Lewis fixed point theorem and a conjecture of V. I. Arnol'd, Invent. Math. 73 (1983) 33–49](https://doi.org/10.1007/BF01393824)

### An almost symplectic 2-form exists if and only if an almost complex structure exists

**Remember:** Dropping dω = 0 reduces Sp(2n, ℝ) to its maximal compact subgroup U(n), equating almost symplectic and almost complex.

*True by definition.* Rank \#9800. MSC 53D15 (Almost contact and almost symplectic manifolds), 53D05, 32Q60. arXiv math.SG, math.DG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An almost symplectic structure on a 2n-manifold is a nondegenerate 2-form, with no closedness condition. Equivalently, the tangent bundle gets transition maps in Sp(2n, ℝ), the group of linear maps that preserve a fixed nondegenerate 2-form.

**Problem.** A 2n-manifold carries a nondegenerate 2-form if and only if it carries an almost complex structure, a field of maps J with J² = −1. For example, the 4-sphere carries neither (our own).

**How the definition helps.** An almost complex structure gives transition maps in GL(n, ℂ), and Sp(2n, ℝ) and GL(n, ℂ) both deformation retract onto U(n) (our own). So a structure with either group is, up to homotopy, the same as one with group U(n). Concretely, polar decomposition turns ω and a metric into a J, and a J-invariant metric g turns J into the form g(Ju, v) (our own). The work is in these retractions, and the 4-sphere fact is a theorem of Ehresmann and Hopf (our own).

**nLab:** [almost Hermitian structure](https://ncatlab.org/nlab/show/almost+Hermitian+structure). It says: “Conversely, since the maximal compact subgroup inclusion is a homotopy equivalence, there is no obstruction to lifting an almost complex structure to an almost Hermitian structure.”

**Wikipedia:** [Almost symplectic manifold](https://en.wikipedia.org/wiki/Almost_symplectic_manifold). It says: “Almost symplectic manifolds. Can always be extended to an almost Hermitian structure.”

**Sources:** none listed.

### Defining flux on symplectic isotopies makes Ham(M) the kernel of a homomorphism

**Remember:** Integrating \[ω(X<sub>t</sub>, ·)\] ∈ H¹(M; ℝ) along isotopies identifies Hamiltonian diffeomorphisms as the zero-flux kernel.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8972. MSC 53D35 (Global theory of symplectic and contact manifolds), 53D22. arXiv math.SG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The flux of a symplectic isotopy ψₜ with vector fields Xₜ is the class in H¹(M; ℝ) of the time integral of ω(Xₜ, ·). An isotopy is Hamiltonian when every ω(Xₜ, ·) is exact. A symplectomorphism is Hamiltonian when a Hamiltonian isotopy joins the identity to it.

**Problem.** On a closed symplectic manifold, a symplectomorphism isotopic to the identity is Hamiltonian exactly when some symplectic isotopy to it has zero flux. So the Hamiltonian symplectomorphisms Ham(M) form a normal subgroup of Symp₀(M), the identity component, with abelian quotient.

**How the definition helps.** A Hamiltonian isotopy has zero flux because each ω(Xₜ, ·) is exact, which is the easy direction (our own). Flux is a homomorphism from the universal cover of Symp₀(M) to H¹(M; ℝ), so Symp₀(M)/Ham(M) is a quotient of this abelian group (our own). The converse, that zero flux makes ψ Hamiltonian, is a theorem of Banyaga (our own).

**Paper or page:** [On relative Hamiltonian diffeomorphisms](https://arxiv.org/abs/2510.13663). It says: “ψ ∈ Symp₀(M,L) is a Hamiltonian symplectomorphism if and only if there exists a symplectic isotopy ψₜ:\[0,1\]→Symp₀(M,L) such that ψ₀=id, ψ₁=ψ and Flux({ψₜ})=0.”

**Sources:**

- [A. Banyaga, Sur la structure du groupe des difféomorphismes qui préservent une forme symplectique, Comment. Math. Helv. 53 (1978), 174–227](https://doi.org/10.1007/bf02566074)

### Half-forms give the quantized harmonic oscillator its exact ½ħν ground-state energy

**Remember:** Twisting prequantum sections by square roots of canonical n-forms shifts Kähler oscillator levels to (n + ½)ħν.

*Rules out counterexamples.* Rank \#7995. MSC 53D50 (Geometric quantization), 81S10. arXiv math.SG, math-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A polarization picks half of the phase-space directions, and a quantum state must be constant along them. The half-form correction tensors the prequantum bundle by a square root of the polarization's canonical bundle, a bundle of n-forms on 2n-dimensional phase space. In the Kähler polarization of the plane this bundle is spanned by dz, and a quantum state becomes a holomorphic section times √dz.

**Problem.** With the half-form correction, the Kähler quantization of the harmonic oscillator with frequency ν has energy levels (n + ½)ħν. These are the levels that the Schrödinger equation gives.

**How the definition helps.** The oscillator's flow rotates the half-form √dz, and this rotation adds ħν/2 to every eigenvalue (our own). Without half-forms the same quantization gives the levels nħν, so the ground state wrongly has energy zero (our own). The correction removes this wrong ground state and changes nothing else in the method (our own).

**Wikipedia:** [Geometric quantization](https://en.wikipedia.org/wiki/Geometric_quantization). It says: “the half-form correction allows the quantization of the harmonic oscillator to reproduce the standard quantum mechanical formula for the energies, (n+1/2)ħω, with the "+1/2" coming courtesy of the half-forms.”

**Sources:**

- [B. C. Hall, Quantum Theory for Mathematicians, Graduate Texts in Mathematics 267, Springer, 2013](https://doi.org/10.1007/978-1-4614-7116-5)

### Hamiltonian vector fields partition every Poisson manifold into symplectic leaves

**Remember:** Maximal integral submanifolds of Hamiltonian fields form symplectic leaves where the Poisson bivector inverts.

*Makes the theorem clean to state or prove.* Rank \#2887. MSC 53D17 (Poisson manifolds; Poisson groupoids and algebroids), 53C12. arXiv math.SG, math.DG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A symplectic leaf of a Poisson manifold is a maximal connected immersed submanifold. At each point, its tangent space is spanned by the Hamiltonian vector fields there. The Hamiltonian vector field of f is the derivation g ↦ {f, g}.

**Problem.** Every Poisson manifold is a disjoint union of symplectic leaves, which may have different dimensions. On each leaf the Poisson bracket is the bracket of a symplectic form.

**How the definition helps.** Hamiltonian flows preserve the bracket, so they carry the span of Hamiltonian fields to itself; the Stefan–Sussmann theorem then makes this span integrable (our own). The leaf form must give {f, g} on Hamiltonian vectors, and it is nondegenerate because these vectors fill the leaf (our own). So the work sits in the Stefan–Sussmann theorem, or locally in the Weinstein splitting theorem (our own).

**nLab:** [symplectic leaf](https://ncatlab.org/nlab/show/symplectic+leaf). It says: “For (X, {-,-}) a Poisson manifold, a symplectic leaf is a maximal connected submanifold Y ↪︎ X on which the Poisson bracket restricts to a symplectic manifold structure.”

**Wikipedia:** [Poisson manifold](https://en.wikipedia.org/wiki/Poisson_manifold). It says: “A Poisson manifold is naturally partitioned into regularly immersed symplectic manifolds of possibly different dimensions, called its symplectic leaves. These arise as the maximal integral submanifolds of the completely integrable singular distribution spanned by the Hamiltonian vector fields.”

**Sources:**

- [A. Weinstein, The local structure of Poisson manifolds, J. Differential Geom. 18 (1983) 523–557](https://doi.org/10.4310/jdg/1214437787)

### Symplectic eigenvalues via ΩM make Williamson's normal form unique

**Remember:** Defining symplectic eigenvalues as moduli of ±id<sub>j</sub> of ΩM uniquely diagonalizes positive quadratics under Sp(2n).

*True by definition. Confidence: medium.* Rank \#11351. MSC 53D05 (Symplectic manifolds (general theory)), 15A21. arXiv math.SG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let M be a positive definite symmetric 2n × 2n matrix, and let Ω be the block matrix with rows (0, I) and (−I, 0). The eigenvalues of ΩM are ±i d₁, …, ±i dₙ, with each dⱼ &gt; 0. The numbers dⱼ are the symplectic eigenvalues of M (our own).

**Problem.** By Williamson's theorem, some symplectic matrix S, one with SᵀΩS = Ω, gives SMSᵀ = D ⊕ D with D positive and diagonal. The entries of D are the symplectic eigenvalues of M, so this normal form is unique up to order (our own).

**How the definition helps.** For symplectic S, the matrix Ω(SMSᵀ) equals S⁻ᵀ(ΩM)Sᵀ, so it is similar to ΩM and keeps its eigenvalues (our own). The matrix Ω(D ⊕ D) has eigenvalues ±i dⱼ, so D is read off from M (our own). If the dⱼ were defined as the entries of D, uniqueness would need its own proof, while existence still needs Williamson's theorem (our own).

**Wikipedia:** [Williamson theorem](https://en.wikipedia.org/wiki/Williamson_theorem). It says: “the theorem ensures the existence of a real symplectic matrix S ∈ Sp(2n,ℝ), and a diagonal positive real matrix D ∈ ℝⁿˣⁿ, such that SMSᵀ = I₂⊗D ≡ D⊕D,”

**Sources:**

- [John Williamson, On the Algebraic Problem Concerning the Normal Forms of Linear Dynamical Systems, American Journal of Mathematics 58 (1936), 141](https://doi.org/10.2307/2371062)

### Regular contact forms arise from prequantization circle bundles

**Remember:** Requiring the Reeb field to generate a free S¹-action makes Boothby–Wang quotients integral symplectic manifolds.

*True by definition.* Rank \#10911. MSC 53D10 (Contact manifolds (general theory)), 53D05. arXiv math.SG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Reeb field R of a contact form α is fixed by α(R) = 1 and dα(R, ·) = 0. The weak definition calls α regular when the space of Reeb orbits is a manifold. The strong definition asks that R generate a free circle action.

**Problem.** If R generates a free circle action on P, then M = P/S¹ has a unique symplectic form ω whose pullback to P is dα. This ω is integral, with integer periods, and every integral symplectic manifold arises this way, as the base of a prequantization circle bundle.

**How the definition helps.** The strong definition makes the Reeb flow a free circle action that preserves α, so dα descends to a closed form ω on M (our own). This ω is nondegenerate because ker α maps isomorphically onto TM, and Chern–Weil theory gives integrality (our own). The weak definition needs P compact to make all Reeb orbits circles of one period (our own).

**Wikipedia:** [Boothby-Wang construction](https://en.wikipedia.org/wiki/Boothby-Wang_construction). It says: “Let (P,α) be a compact regular contact manifold. Then π: P → M:= P/S¹ is a principal S¹-bundle and there is a unique integral symplectic form ω ∈ Ω²(M) such that dα = π\*ω. If one adopts the stronger condition of regularity, i.e. requires that the Reeb vector field generates a free S¹-action, the compactness hypothesis is not needed.”

**Sources:**

- [W. M. Boothby and H. C. Wang, On contact manifolds, Annals of Mathematics 68 (1958) 721–734](https://doi.org/10.2307/1970165)
- [H. Geiges, An Introduction to Contact Topology, Cambridge Studies in Advanced Mathematics 109, Cambridge University Press, 2008](https://doi.org/10.1017/CBO9780511611438)

### Multiplicativity makes the tangent Lie algebra of a Poisson–Lie group a Lie bialgebra

**Remember:** Requiring group multiplication to be a Poisson map differentiates to the Lie bialgebra cocycle on 𝔤.

*Makes the theorem clean to state or prove.* Rank \#5261. MSC 53D17 (Poisson manifolds; Poisson groupoids and algebroids), 17B62. arXiv math.SG, math.QA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Lie bialgebra is a Lie algebra 𝔤 with a Lie bracket on its dual 𝔤\*. Let δ: 𝔤 → 𝔤 ∧ 𝔤, the cobracket, be the transpose of that bracket. It must satisfy δ(\[x, y\]) = x · δ(y) − y · δ(x), where 𝔤 acts on 𝔤 ∧ 𝔤 by the adjoint action.

**Problem.** The Lie algebra of a Poisson–Lie group, a Lie group whose multiplication is a Poisson map, is a Lie bialgebra. For connected, simply connected groups, every Lie bialgebra comes from exactly one Poisson–Lie structure (Drinfeld).

**How the definition helps.** Multiplicativity of the Poisson bivector makes its right translate to the identity a group 1-cocycle (our own). The derivative of this cocycle at e is the cobracket δ, and it is a Lie algebra 1-cocycle, which is the bialgebra condition (our own). The dual bracket satisfies Jacobi because it is the linear part of the Poisson bivector at a zero (our own). The converse integrates the cocycle back to the group, which needs simple connectivity.

**Wikipedia:** [Lie bialgebra](https://en.wikipedia.org/wiki/Lie_bialgebra). It says: “The Lie algebra 𝔤 of a Poisson–Lie group G has a natural structure of Lie bialgebra.”

**Paper or page:** [On the classical and quantum momentum map](https://arxiv.org/abs/1203.4112v1). It says: “If (G,π<sub>G</sub>) is a Poisson Lie group, then the linearization of π<sub>G</sub> at e defines a Lie algebra structure on 𝔤\* such that (𝔤,𝔤\*) form a Lie bialgebra over 𝔤, called the tangent Lie bialgebra to (G,π<sub>G</sub>). Conversely, if G is connected and simply connected, then every Lie bialgebra (𝔤,𝔤\*) over 𝔤 defines a unique multiplicative Poisson structure π<sub>G</sub> on G such that (𝔤,𝔤\*) is the tangent Lie bialgebra to the Poisson Lie group (G,π<sub>G</sub>).”

**Sources:**

- [On the classical and quantum momentum map, arXiv:1203.4112v1](https://arxiv.org/abs/1203.4112v1)
- [V. G. Drinfel'd, Hamiltonian structures on Lie groups, Lie bialgebras and the geometric meaning of the classical Yang–Baxter equations, in Yang–Baxter Equation in Integrable Systems, World Scientific (1990) 222–225](https://doi.org/10.1142/9789812798336_0009)

### Delzant smoothness conditions let moment polytopes classify toric manifolds

**Remember:** A Delzant polytope has n edges at each vertex forming a ℤⁿ basis, classifying compact symplectic toric manifolds.

*Rules out counterexamples. Confidence: medium.* Rank \#11319. MSC 53D20 (Momentum maps; symplectic reduction), 52B20, 14M25. arXiv math.SG, math.CO. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A polytope in ℝⁿ is simple and rational when n edges meet at each vertex, each in the direction of an integer vector. A Delzant polytope is a simple rational polytope that is smooth: at each vertex the primitive edge vectors form a basis of the lattice ℤⁿ.

**Problem.** Every compact symplectic toric manifold has a Delzant moment polytope, and Delzant's construction turns every Delzant polytope into one. A simple rational polytope that is not smooth comes only from an orbifold, a space locally like ℂⁿ divided by a finite group.

**How the definition helps.** In Delzant's construction, the stabilizer of a point over a vertex is ℤⁿ modulo the span of the facet normals there (our own). This group is trivial exactly at smooth vertices (our own). For the triangle with vertices (0,0), (1,0) and (0,2), the normals (0,1) and (−2,−1) at (1,0) span a sublattice of index 2 (our own). Its toric space is the weighted projective plane ℂP(1,1,2), with a ℤ/2 orbifold point over (1,0) (our own).

**Wikipedia:** [Delzant's theorem](https://en.wikipedia.org/wiki/Delzant%27s_theorem). It says: “it is smooth polytope, i.e. for each vertex x, the corresponding vectors uᵢˣ form a ℤ-basis of ℤⁿ.”

**Sources:**

- [T. Delzant, Hamiltoniens périodiques et images convexes de l'application moment, Bulletin de la Société Mathématique de France 116 (1988) 315–339](https://doi.org/10.24033/bsmf.2100)
- [E. Lerman and S. Tolman, Hamiltonian torus actions on symplectic orbifolds and toric varieties, Transactions of the American Mathematical Society 349 (1997) 4201–4230](https://doi.org/10.1090/S0002-9947-97-01821-7)

### Zoll surfaces show non-round spheres can have all geodesics closed of equal length

**Remember:** Requiring all geodesics on S² to close with equal length defines Zoll surfaces, proving periodic flow need not be round.

*Rules out counterexamples.* Rank \#10283. MSC 53D25 (Geodesic flows in symplectic geometry and contact geometry), 53C22. arXiv math.DG, math.SG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Zoll surface is a Riemannian 2-sphere (S², g) all of whose geodesics are simple closed curves of the same common length.

**Problem.** Zoll surfaces form an infinite-dimensional family of non-isometric deformations of the round sphere, proving that a periodic geodesic flow (and a smooth contact quotient space of geodesics) does not force constant curvature.

**How the definition helps.** Expressing the periodic-geodesic condition as an odd-function perturbation of the standard sphere metric on surfaces of revolution (Zoll's trick) cancels the period integral identically without preserving constant curvature (our own). In contrast, Green's Blaschke-conjecture theorem shows that if every geodesic is also a minimal loop on ℝℙ², the metric must be round.

**Wikipedia:** [Zoll surface](https://en.wikipedia.org/wiki/Zoll_surface). It says: “A Zoll surface, named after Otto Zoll, is a surface homeomorphic to the 2-sphere, equipped with a Riemannian metric all of whose geodesics are closed and of equal length. While the usual unit-sphere metric on S² obviously has this property, it also has an infinite-dimensional family of geometrically distinct deformations that are still Zoll surfaces.”

**Sources:**

- A. L. Besse, Manifolds all of whose Geodesics are Closed (1978)

### Prequantum curvature iω/ħ turns Poisson brackets into operator commutators

**Remember:** A unitary connection of curvature iω/ħ makes Q(f) = −iħ∇<sub>X<sub>f</sub></sub> + f satisfy \[Q(f), Q(g)\] = iħ Q({f, g}) identically.

*True by definition. Confidence: medium.* Rank \#11514. MSC 53D50 (Geometric quantization), 81S10. arXiv math.SG, math-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A prequantum line bundle over (M,ω) is a Hermitian line bundle with a unitary connection ∇ of curvature iω/ħ in this convention. For smooth f, define X(f) by ι(X(f))ω = df and set Q(f) = −iħ∇ along X(f) plus multiplication by f.

**Problem.** On smooth sections, \[Q(f), Q(g)\] = iħQ({f, g}) for smooth f and g. Here \[A, B\] means AB − BA and {f, g} = ω(X(f), X(g)).

**How the definition helps.** In the commutator, the derivative parts give the derivative along \[X(f),X(g)\] = −X({f,g}), and curvature corrects the multiplication term (our own calculation). The two cross terms contribute 2iħ{f,g}, while curvature contributes −iħ{f,g}. Together these give iħQ({f,g}).

**Wikipedia:** [Geometric quantization](https://en.wikipedia.org/wiki/Geometric_quantization). It says: “Prequantization produces a natural Hilbert space together with a quantization procedure for observables that exactly transforms Poisson brackets on the classical side into commutators on the quantum side.”

**Sources:** none listed.

### Almost contact structures give odd manifolds an analogue of almost complex J

**Remember:** Pairing a hyperplane field Q, complex map J on Q, and transverse vector ξ reduces structure group to U(n) × 1 in dim 2n+1.

*True by definition.* Rank \#11248. MSC 53D15 (Almost contact and almost symplectic manifolds), 53C15. arXiv math.DG, math.SG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An almost contact structure on a (2n + 1)-dimensional manifold M is a triple (Q, J, ξ) consisting of a hyperplane distribution Q ⊂ TM, a linear complex structure J: Q → Q (J² = −I), and a transverse vector field ξ.

**Problem.** An odd-dimensional manifold admits an almost contact structure iff its tangent bundle reduces to U(n) × 1, providing the exact topological prerequisite for contact and Sasakian structures without requiring integrability.

**How the definition helps.** Splitting TM = Q ⊕ ℝξ cleanly separates the one odd direction ξ from an even-dimensional complex bundle Q, mirroring almost complex structures on even manifolds and allowing homotopy-theoretic h-principle methods (our own). Upgrading an almost contact structure to a genuine contact structure in dimensions ≥ 5 is the Borman–Eliashberg–Murphy theorem.

**Wikipedia:** [Almost contact manifold](https://en.wikipedia.org/wiki/Almost_contact_manifold). It says: “Given a smooth manifold M, an almost-contact structure is a triple (Q, J, ξ) of a hyperplane distribution Q, an almost-complex structure J on Q, and a vector field ξ which is transverse to Q. ... They can be considered as an odd-dimensional counterpart to almost complex manifolds.”

**Sources:**

- D. E. Blair, Riemannian Geometry of Contact and Symplectic Manifolds (2010)

### Defining contact structures modulo scaling makes Gray stability hold

**Remember:** A contact structure is ξ = ker α up to nonzero scale, making closed contact deformations isotopic by Gray.

*Rules out counterexamples.* Rank \#12004. MSC 53D10 (Contact manifolds (general theory)), 57R17. arXiv math.SG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A contact structure on a (2n + 1)-manifold is a field ξ of tangent hyperplanes, locally ξ = ker α with α∧(dα)ⁿ nowhere zero. Only the hyperplanes count, so α is fixed only up to multiplication by a nowhere-zero function.

**Problem.** On a closed manifold, every smooth path ξₜ of contact structures comes from an isotopy φₜ of diffeomorphisms carrying ξ₀ onto ξₜ. So deforming a contact structure never changes it up to isotopy.

**How the definition helps.** Gray's proof looks for the velocity Xₜ of φₜ inside ξₜ, and solves dαₜ(Xₜ, ·) = −α̇ₜ on ξₜ because dαₜ is nondegenerate there (our own). The leftover multiple of αₜ is harmless, since only the hyperplanes must match (our own). Forms fail because a form fixes a flow, its Reeb flow, and isotopic kernels on ellipsoids in ℂ² carry different closed orbits (our own).

**Wikipedia:** [Contact geometry](https://en.wikipedia.org/wiki/Contact_geometry). It says: “If M is a closed manifold, and αₜ is a smooth 1-parameter family of contact forms on M, then there exists an isotopy φₜ of M such that φₜ\*(ker αₜ) = ker α₀. The theorem does not hold for contact forms.”

**Sources:**

- [J. W. Gray, Some global properties of contact structures, Annals of Mathematics 69 (1959) 421–450](https://doi.org/10.2307/1970192)
- [H. Geiges, An Introduction to Contact Topology, Cambridge Studies in Advanced Mathematics 109, Cambridge University Press, 2008](https://doi.org/10.1017/CBO9780511611438)

### Formal star products bypass Groenewold–van Hove by relaxing exactness

**Remember:** Formal series fg + Σ ħᵏ B<sub>k</sub> with B₁ skew part i{f,g} quantize brackets without Hilbert-space obstructions.

*Rules out counterexamples.* Rank \#10305. MSC 53D55 (Deformation quantization, star products), 81S10. arXiv math.SG, math.QA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A differential star product is a unital associative formal product f ⋆ g = fg + ∑ ħᵏBₖ(f,g) on complex smooth functions. Each Bₖ, for k ≥ 1, is a bidifferential operator. The product quantizes a Poisson bracket when B₁(f,g) − B₁(g,f) = i{f,g}, with no condition on the higher terms.

**Problem.** Under the Groenewold–van Hove hypotheses, no map Q extending the Schrödinger position and momentum operators satisfies the exact Dirac rule \[Q(f),Q(g)\] = iħQ({f,g}) on polynomials. The Moyal product is a differential star product that quantizes the standard Poisson bracket on all smooth functions on ℝ²ⁿ.

**How the definition helps.** The first-order rule allows the higher commutator terms excluded by the exact Dirac rule (our own explanation). Groenewold’s incompatible bracket calculations for quartic observables obstruct exact quantization. The Moyal product is associative and its first commutator coefficient is i times the canonical Poisson bracket.

**Wikipedia:** [Moyal bracket](https://en.wikipedia.org/wiki/Moyal_bracket). It says: “Its algebraic isomorphism to the algebra of commutators bypasses the negative result of the Groenewold–van Hove theorem, which precludes such an isomorphism for the Poisson bracket”

**Sources:**

- [H. J. Groenewold, On the principles of elementary quantum mechanics, Physica 12 (1946) 405–460](https://doi.org/10.1016/S0031-8914(46)80059-4)

### Positive displacement energy makes Hofer's norm a true metric on Ham(M)

**Remember:** Hofer's norm infimizes ∫(max H − min H), and positive displacement energy of balls proves nondegeneracy on Ham(M).

*True by definition.* Rank \#11685. MSC 53D35 (Global theory of symplectic and contact manifolds), 53D22. arXiv math.SG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Hamiltonian diffeomorphism is the time-one map of the flow of a compactly supported, time-dependent function H. Its Hofer norm is the infimum, over all such H, of the time integral of max H − min H. The displacement energy e(A) of a set A is the infimum of the Hofer norms of maps that move A completely off itself.

**Problem.** Let φ₀ and φ₁ be compactly supported Hamiltonian diffeomorphisms of ℝ²ⁿ, and let their Hofer distance be the Hofer norm of φ₁φ₀⁻¹. This distance is zero only when φ₀ = φ₁, so it is a genuine metric.

**How the definition helps.** A map φ other than the identity moves some small ball B off itself, so ‖φ‖ ≥ e(B) by the definition of e (our own). Every set with nonempty interior has positive displacement energy, so the Hofer norm of φ is positive. The work thus moves from each map to one inequality about sets, e(B) &gt; 0, which needs variational or holomorphic-curve methods (our own).

**Paper or page:** [On a Theorem by Schlenk](https://arxiv.org/abs/2401.03456), [On a Theorem by Schlenk](https://arxiv.org/abs/2401.03456). It says: “For any subset A ⊆ ℝ²ⁿ with nonempty interior we have that e(A) &gt; 0.”

**Sources:**

- [H. Hofer, On the topological properties of symplectic maps, Proc. Roy. Soc. Edinburgh Sect. A 115 (1990), 25–38](https://doi.org/10.1017/S0308210500024549)
- [F. Lalonde and D. McDuff, The geometry of symplectic energy, Ann. of Math. 141 (1995), 349](https://doi.org/10.2307/2118524)

### Expanding Liouville flows cap Weinstein handle indices at half dimension

**Remember:** A Weinstein domain's Morse-gradient Liouville field expands ω, forcing stable manifolds to be isotropic of dim ≤ n.

*True by definition.* Rank \#11069. MSC 53D42 (Symplectic field theory; contact homology), 57R17. arXiv math.SG, math.GT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Weinstein domain is a compact symplectic manifold with a Liouville vector field X, whose time-t flow multiplies the symplectic form ω by eᵗ. The field X is gradient-like for a Morse function Ψ. So the flow expands ω while it climbs Ψ.

**Problem.** Every critical point of Ψ on a 2n-dimensional Weinstein domain has Morse index at most n. So the domain has handles of index at most n only, and its core is an isotropic complex of dimension at most n.

**How the definition helps.** On a stable manifold the flow shrinks vectors but scales ω by eᵗ, so ω vanishes there (our own). So the stable manifold is isotropic, and its dimension, the Morse index, is at most n (our own). For Stein manifolds, closed complex submanifolds of ℂᴺ, the usual proof needs a plurisubharmonic function, one subharmonic on complex lines (our own).

**Paper or page:** [Tight Contact Structures on Contact Mapping Tori and their Folded Sums](https://arxiv.org/abs/2312.05823). It says: “Any Weinstein domain (Σ,ω,X,Ψ) of dimension 2n admits a (Weinstein) handle decomposition whose handles have indices at most n, and so, its core Core(Σ,ω,X,Ψ) is a compact isotropic subcomplex of (Σ,ω) of dimension n.”

**Sources:**

- [K. Cieliebak and Y. Eliashberg, From Stein to Weinstein and Back, AMS Colloquium Publications 59 (2012)](https://doi.org/10.1090/coll/059)

### DeTurck's gauge term makes Ricci flow strictly parabolic for existence

**Remember:** Adding a Lie derivative to ∂g/∂t = −2Ric kills diffeomorphism degeneracy, turning Ricci flow into a parabolic PDE.

*Makes the theorem clean to state or prove.* Rank \#2192. MSC 53E20 (Ricci flows), 53C21, 35K45. arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Ricci flow evolves a Riemannian metric g by ∂g/∂t = −2 Ric(g). The Ricci–DeTurck flow adds to the right side the Lie derivative of g along a vector field W. Here W is the trace of the difference between the Levi-Civita connections of g and of a fixed background metric.

**Problem.** On a closed manifold, Ricci flow starting from any smooth metric has a unique smooth solution for a short time (Hamilton; DeTurck).

**How the definition helps.** The DeTurck term cancels the degenerate directions that diffeomorphism invariance creates, so the symbol becomes that of the Laplacian on each component (our own). Standard parabolic theory then gives a short-time solution, and pulling it back by the diffeomorphisms that W generates gives a Ricci flow (our own). Without the term, Ricci flow is only weakly parabolic, and Hamilton needed the Nash–Moser theorem (our own).

**Wikipedia:** [Ricci flow](https://en.wikipedia.org/wiki/Ricci_flow). It says: “Dennis DeTurck subsequently gave a proof of the above results which uses the Banach implicit function theorem instead.”

**Sources:**

- [D. M. DeTurck, Deforming metrics in the direction of their Ricci tensors, J. Differential Geom. 18 (1983) 157–162](https://doi.org/10.4310/jdg/1214509286)

### Mean curvature flow as the position heat equation bounds survival time

**Remember:** Writing mean curvature flow as ∂F/∂t = ΔF lets the maximum principle trap hypersurfaces inside shrinking spheres.

*True by definition.* Rank \#4372. MSC 53E10 (Flows related to mean curvature), 35K55. arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Mean curvature flow of a closed hypersurface F(·,t) in ℝⁿ⁺¹ can be written ∂F/∂t = ΔF. Here Δ is the Laplace–Beltrami operator of the metric induced at time t. This agrees with the usual definition, because the Laplacian of the position of any submanifold is its mean curvature vector.

**Problem.** A closed n-dimensional hypersurface that lies in a ball of radius R becomes singular under mean curvature flow by time R²/(2n). The shrinking round sphere of radius R shows that this bound is sharp.

**How the definition helps.** Each coordinate of F solves the heat equation along the flow, and \|∇F\|² = n, so \|F−x₀\|² + 2nt also solves it (our own). The maximum principle keeps this function at most R², so \|F−x₀\|² ≤ R² − 2nt, which is impossible after time R²/(2n) (our own). The sphere's radius √(R²−2nt) reaches zero exactly at that time.

**Wikipedia:** [Mean curvature flow](https://en.wikipedia.org/wiki/Mean_curvature_flow). It says: “The solution of this ODE (obtained, e.g., by separation of variables) is R(t) = √(R₀² − 2mt), which exists for t ∈ (−∞,R₀²/2m).”

**Sources:**

- [C. Mantegazza, Lecture Notes on Mean Curvature Flow, Birkhäuser, 2011](https://doi.org/10.1007/978-3-0348-0145-4)

### Local Lie-group invariance forces gauge connections into physical field Lagrangians

**Remember:** Upgrading global symmetry to local G-invariance forces D = d + A, predicting gauge bosons and curvature F.

*True by definition.* Rank \#577. MSC 53Z05 (Applications of differential geometry to physics), 53C05, 81T13. arXiv math.DG, hep-th. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A gauge theory is a field theory whose Lagrangian is invariant under pointwise (local) transformations in a Lie group G, achieved by replacing ordinary derivatives with the gauge covariant derivative D<sub>A</sub> = d + A of a principal-bundle connection A.

**Problem.** Demanding local gauge invariance automatically introduces the gauge fields (photons, gluons, weak bosons) as connection 1-forms and fixes their field strength as curvature F = dA + A ∧ A, underpinning the Standard Model.

**How the definition helps.** Because ordinary derivatives ∂\_μ(gψ) produce unwanted ∂\_μg terms under spacetime-dependent symmetry transformations g(x), compensating them forces a connection A transforming inhomogeneously so D<sub>A</sub>ψ transforms covariantly (our own). Quantizing non-abelian Yang–Mills gauge theories while fixing gauge redundancy carries the hard mathematical physics.

**Wikipedia:** [Gauge theory](https://en.wikipedia.org/wiki/Gauge_theory). It says: “In physics, a gauge theory is a type of field theory in which the Lagrangian, and hence the dynamics of the system itself, does not change under local transformations according to certain smooth families of operations (Lie groups). ... For each group generator there necessarily arises a corresponding field (usually a vector field) called the gauge field.”

**Sources:**

- C. N. Yang and R. L. Mills, Conservation of isotopic spin and isotopic gauge invariance, Phys. Rev. 96 (1954) 191–195

### Non-integrable Pfaffian velocity constraints govern rolling and steering control

**Remember:** Modeling rolling or car steering as a non-integrable subbundle D ⊂ TM lets Lie brackets prove parallel-parking reachability.

*True by definition.* Rank \#7263. MSC 53Z30 (Applications of differential geometry to engineering), 53C17, 70F25. arXiv math.DG, math.OC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A nonholonomic mechanical system has linear velocity constraints defined by a Pfaffian subbundle D ⊂ TM that is not Frobenius-integrable (so the constraints cannot be integrated to position equations).

**Problem.** Although velocity directions are restricted at every instant, non-integrability lets iterated Lie brackets of allowed velocities span missing directions (such as sideways motion when parallel-parking a car), enabling full controllability via Chow–Rashevskii.

**How the definition helps.** Encoding mechanical constraints as a geometric distribution D ⊂ TM makes Frobenius's theorem test immediately whether the system is trapped on a lower-dimensional submanifold or can reach the full configuration space (our own). Planning optimal trajectories and writing Lagrange–d'Alembert dynamics uses sub-Riemannian geometry and nonholonomic momentum.

**Wikipedia:** [Nonholonomic system](https://en.wikipedia.org/wiki/Nonholonomic_system). It says: “A system is a holonomic system if and only if all its constraints are Pfaffian and integrable. A system is a nonholonomic system, if and only if all its constraints are Pfaffian, but some are not integrable.”

**Sources:**

- A. M. Bloch, Nonholonomic Mechanics and Control (2003)

### The Stiefel manifold turns orthogonality constraints into Riemannian optimization

**Remember:** Viewing orthonormal k-frames XᵀX = I<sub>k</sub> as a homogeneous manifold replaces constrained matrix learning with geodesic descent.

*Makes the theorem clean to state or prove.* Rank \#6473. MSC 53Z50 (Applications of differential geometry to data and computer science), 65K05, 53C30. arXiv math.DG, math.OC. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The compact Stiefel manifold V<sub>k</sub>(ℝⁿ) = {X ∈ ℝ<sup>n×k</sup> : XᵀX = I<sub>k</sub>} ≅ O(n)/O(n − k) is the smooth homogeneous manifold of all ordered orthonormal k-frames in ℝⁿ.

**Problem.** Treating orthogonality constraints XᵀX = I<sub>k</sub> as points on the Riemannian manifold V<sub>k</sub>(ℝⁿ) converts PCA, independent component analysis, and orthogonal neural-network training into unconstrained Riemannian gradient descent using tangent projections and retractions.

**How the definition helps.** Because the tangent space at X is simply {Δ : XᵀΔ + ΔᵀX = 0}, projecting Euclidean gradients and stepping along cheap QR or Cayley retractions preserves XᵀX = I<sub>k</sub> exactly at every iteration without Lagrange multipliers (our own). Proving global convergence and escaping saddle points relies on Riemannian Hessian geometry of V<sub>k</sub>(ℝⁿ).

**Wikipedia:** [Stiefel manifold](https://en.wikipedia.org/wiki/Stiefel_manifold). It says: “In mathematics, the Stiefel manifold V<sub>k</sub>(ℝⁿ) is the set of all orthonormal k-frames in ℝⁿ; that is, the set of ordered orthonormal k-tuples of vectors in ℝⁿ.”

**Sources:**

- A. Edelman, T. A. Arias, and S. T. Smith, The geometry of algorithms with orthogonality constraints, SIAM J. Matrix Anal. Appl. 20 (1998) 303–353

### Diffusion maps embed point clouds by intrinsic Laplace–Beltrami eigenfunctions

**Remember:** Mapping data to scaled graph-diffusion eigenvectors makes Euclidean distance match intrinsic diffusion distance.

*True by definition.* Rank \#10003. MSC 53Z50 (Applications of differential geometry to data and computer science), 58J50, 68T09. arXiv math.DG, cs.LG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A diffusion map embeds a point cloud sampled from an unknown submanifold M ⊂ ℝ<sup>D</sup> into ℝ<sup>k</sup> using the top nontrivial eigenfunctions (λ<sub>1</sub><sup>t</sup> ψ<sub>1</sub>(x), …, λ<sub>k</sub><sup>t</sup> ψ<sub>k</sub>(x)) of a normalized graph Markov diffusion operator approximating the heat kernel on M.

**Problem.** Euclidean distance in the diffusion-map embedding equals the multi-path diffusion distance between random-walk distributions, recovering the intrinsic Riemannian manifold geometry robustly even under nonuniform sampling density.

**How the definition helps.** Normalizing the kernel by estimated density cancels sampling-density bias so the graph Laplacian converges to the intrinsic Laplace–Beltrami operator Δ<sub>M</sub>, whose spectral coordinates diagonalize heat diffusion (our own). Proving finite-sample spectral convergence rates as N → ∞ and bandwidth ε → 0 uses concentration inequalities and heat-kernel asymptotics.

**Wikipedia:** [Diffusion map](https://en.wikipedia.org/wiki/Diffusion_map). It says: “Diffusion maps is a dimensionality reduction or feature extraction algorithm introduced by Coifman and Lafon which computes a family of embeddings of a data set into Euclidean space ... whose coordinates can be computed from the eigenvectors and eigenvalues of a diffusion operator on the data. The Euclidean distance between points in the embedded space is equal to the "diffusion distance".”

**Sources:**

- R. R. Coifman and S. Lafon, Diffusion maps, Appl. Comput. Harmon. Anal. 21 (2006) 5–30

### Codimension-2 conical intersections drive photochemical funnels and Berry phases

**Remember:** Two-parameter eigenvalue degeneracies form codimension-2 seams inducing π Berry phase and ultrafast funnels.

*True by definition.* Rank \#9200. MSC 53Z15 (Applications of differential geometry to chemistry), 81V55. arXiv math.DG, physics.chem-ph. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A conical intersection is a codimension-2 seam (dimension 3N − 8 for N atoms) in nuclear configuration space where two Born–Oppenheimer potential energy surfaces meet conically in the remaining 2D branching plane.

**Problem.** Near a conical intersection, non-adiabatic vibronic coupling becomes singular, driving ultrafast radiationless transitions (vision, DNA photostability) and forcing electronic wavefunctions to change sign (geometric phase π) around any encircling loop.

**How the definition helps.** Because a real symmetric 2×2 Hamiltonian needs two independent conditions to become degenerate, intersections generically have codimension 2 and form cones whose local holonomy is −1 (our own). Modeling wave-packet branching through the singular seam requires non-adiabatic quantum dynamics beyond Born–Oppenheimer.

**Wikipedia:** [Conical intersection](https://en.wikipedia.org/wiki/Conical_intersection). It says: “In quantum chemistry, a conical intersection of two or more potential energy surfaces is the set of molecular geometry points where the potential energy surfaces are degenerate (intersect) and the non-adiabatic couplings between these states are non-vanishing. ... The singularity of vibronic coupling at conical intersections is responsible for the existence of Geometric phase.”

**Sources:**

- D. R. Yarkony, Diabolical conical intersections, Rev. Mod. Phys. 68 (1996) 985–1013

### Quotienting landmarks by similarity maps builds Riemannian shape space for biology

**Remember:** Modding out translation, scale, and rotation turns biological landmark sets into a Riemannian shape manifold for statistics.

*Makes the theorem clean to state or prove.* Rank \#10356. MSC 53Z10 (Applications of differential geometry to biology), 53C30, 62H35. arXiv math.DG, stat.ME. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** In statistical shape analysis (Kendall's shape space), the shape of k labeled landmarks in ℝ<sup>m</sup> is the equivalence class of configurations after removing translation, uniform scaling, and rotation, endowed with the quotient Riemannian (Procrustes) metric.

**Problem.** Factoring out rigid position and size gives biological shapes (skulls, organs, leaves) a genuine Riemannian manifold—complex projective space ℂℙ<sup>k−2</sup> in 2D—so Fréchet mean shapes and tangent-space PCA become geometrically well-defined.

**How the definition helps.** Because centering and normalizing landmarks maps them onto a preshape sphere S<sup>m(k−1)−1</sup>, quotienting by SO(m) produces a Riemannian submersion whose geodesics measure true shape change without pose artifacts (our own). Handling singularities when configurations become collinear requires stratified quotient geometry.

**Wikipedia:** [Statistical shape analysis](https://en.wikipedia.org/wiki/Statistical_shape_analysis). It says: “Statistical shape analysis is an analysis of the geometrical properties of some given set of shapes by statistical methods. For instance, it could be used to quantify differences between male and female gorilla skull shapes, normal and pathological bone shapes, leaf outlines ... Important aspects of shape analysis are to obtain a measure of distance between shapes, to estimate mean shapes.”

**Sources:**

- D. G. Kendall, Shape manifolds, Procrustean metrics, and complex projective spaces, Bull. London Math. Soc. 16 (1984) 81–121

### Triply periodic minimal surfaces model bicontinuous polymers and lipid crystals

**Remember:** Imposing rank-3 lattice periodicity on H = 0 surfaces gives gyroid and Schwarz phases minimizing interfacial area.

*True by definition.* Rank \#7440. MSC 53Z15 (Applications of differential geometry to chemistry), 53A10. arXiv math.DG, cond-mat.soft. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A triply periodic minimal surface (TPMS) is a minimal surface (zero mean curvature H = 0) in ℝ³ invariant under a rank-3 lattice of translations, dividing space into two interpenetrating labyrinths.

**Problem.** TPMS geometries such as the Schwarz P, D, and Schoen gyroid surfaces minimize interfacial area at equal volume fractions, explaining the bicontinuous microphases observed in block copolymers, surfactant bilayers, and crystal structures.

**How the definition helps.** Combining the minimal-surface condition H = 0 with crystallographic symmetry reduces an infinite surface to a compact minimal surface in the flat 3-torus T³ (our own). Constructing embedded TPMS families via Weierstrass data and checking embeddedness requires solving period-closing equations.

**Wikipedia:** [Triply periodic minimal surface](https://en.wikipedia.org/wiki/Triply_periodic_minimal_surface). It says: “In differential geometry, a triply periodic minimal surface (TPMS) is a minimal surface in ℝ³ that is invariant under a rank-3 lattice of translations. ... TPMS have been observed as biological membranes, as block copolymers, equipotential surfaces in crystals etc.”

**Sources:**

- S. Hyde et al., The Language of Shape (1997)

### Isometric embeddings realize every abstract Riemannian manifold in Euclidean space

**Remember:** Separating C¹ short maps from smooth free embeddings lets every Riemannian manifold embed isometrically in some ℝ<sup>N</sup>.

*Makes the theorem clean to state or prove.* Rank \#4748. MSC 53C42 (Differential geometry of immersions (minimal, prescribed curvature, tight, etc.)), 53C21. arXiv math.DG, math.AP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** An isometric embedding of a Riemannian manifold (M, g) into ℝ<sup>N</sup> is a smooth (or C¹) embedding f: M → ℝ<sup>N</sup> whose induced Euclidean metric f\*g<sub>Euc</sub> equals g, i.e., every curve keeps its exact arc length.

**Problem.** By the Nash–Kuiper and Nash embedding theorems, every Riemannian manifold admits C¹ isometric embeddings in low codimension (approximating any short map) and smooth C<sup>∞</sup> isometric embeddings into high-dimensional ℝ<sup>N</sup>.

**How the definition helps.** In the C¹ case, relaxing smoothness allows high-frequency corrugations (convex integration) to add length locally without altering macro-shape; in the C<sup>∞</sup> case, demanding 'free' embeddings with independent first and second derivatives makes the linearized metric map algebraic and right-invertible (our own). Overcoming derivative loss in the smooth iteration created the Nash–Moser implicit function theorem.

**Wikipedia:** [Nash embedding theorems](https://en.wikipedia.org/wiki/Nash_embedding_theorems). It says: “The Nash embedding theorems (or imbedding theorems), named after John Forbes Nash Jr., state that every Riemannian manifold can be isometrically embedded into some Euclidean space. Isometric means preserving the length of every path.”

**Sources:**

- J. Nash, The imbedding problem for Riemannian manifolds, Ann. of Math. 63 (1956) 20–63

### Asymptotically flat ADM mass makes positivity of gravitational energy a theorem

**Remember:** Defining ADM mass as a flux integral at infinity on asymptotically flat slices makes positive gravitational energy a theorem.

*Makes the theorem clean to state or prove.* Rank \#5872. MSC 53C21 (Methods of global Riemannian geometry, including PDE methods; curvature restrictions), 83C40. arXiv math.DG, gr-qc. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** An asymptotically flat Riemannian 3-manifold approaches Euclidean ℝ³ at infinity fast enough that its Arnowitt–Deser–Misner (ADM) mass m = (1/16π) lim<sub>r→∞</sub> ∫<sub>S<sub>r</sub></sub> (∂j g{ij} − ∂i g{jj}) dS<sup>i</sup> converges to a coordinate-invariant number.

**Problem.** By the Schoen–Yau and Witten positive energy theorems, every complete asymptotically flat manifold with nonnegative scalar curvature R ≥ 0 has m ≥ 0, with equality if and only if it is flat Euclidean ℝ³.

**How the definition helps.** Although local gravitational energy has no tensor density in general relativity, measuring metric decay as a boundary flux at spatial infinity yields a well-defined geometric invariant (our own). Proving m ≥ 0 takes minimal hypersurface stability (Schoen–Yau) or the Lichnerowicz formula on asymptotically constant spinors (Witten).

**Wikipedia:** [Positive energy theorem](https://en.wikipedia.org/wiki/Positive_energy_theorem). It says: “Given an asymptotically flat initial data set, one can define the energy-momentum of each infinite region as an element of Minkowski space. Provided that the initial data set is geodesically complete and satisfies the dominant energy condition, each such element must be in the causal future of the origin.”

**Sources:**

- R. Schoen and S.-T. Yau, On the proof of the positive mass conjecture in general relativity, Comm. Math. Phys. 65 (1979) 45–76

### The sign of c₁ and K-stability govern Kähler–Einstein metrics on complex manifolds

**Remember:** Requiring Ric = λg on a Kähler manifold reduces existence to c₁ &lt; 0, c₁ = 0 (Calabi–Yau), or K-polystability when c₁ &gt; 0.

*Makes the theorem clean to state or prove.* Rank \#4016. MSC 53C25 (Special Riemannian manifolds (Einstein, Sasakian, etc.)), 53C55, 32Q20. arXiv math.DG, math.AG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Kähler–Einstein metric on a complex manifold is a Kähler metric satisfying Ric(g) = λg for a constant λ ∈ ℝ, forcing the first Chern class c₁(M) to have definite sign (negative, zero, or positive).

**Problem.** Compact Kähler manifolds always admit Kähler–Einstein metrics when c₁ &lt; 0 (Aubin–Yau) or c₁ = 0 (Yau), and in the Fano case c₁ &gt; 0 if and only if they are K-polystable (Chen–Donaldson–Sun; Tian).

**How the definition helps.** Because the Ricci form of a Kähler metric represents 2πc₁(M), the Einstein condition Ric = λg aligns curvature directly with a single topological class (our own). In the positive Fano case, ruling out destabilizing test configurations requires linking Gromov–Hausdorff limits to algebraic K-stability.

**Wikipedia:** [Kähler–Einstein metric](https://en.wikipedia.org/wiki/K%C3%A4hler%E2%80%93Einstein_metric). It says: “When the first Chern class is negative, there is always a Kähler–Einstein metric, as Thierry Aubin and Shing-Tung Yau proved independently. When the first Chern class is zero, there is always a Kähler–Einstein metric, as Yau proved in the Calabi conjecture. ... In 2012, Xiuxiong Chen, Simon Donaldson, and Song Sun proved that in this case existence is equivalent to an algebro-geometric criterion called K-stability.”

**Sources:**

- X. Chen, S. Donaldson, and S. Sun, Kähler–Einstein metrics on Fano manifolds I–III, J. Amer. Math. Soc. 28 (2015)

### Calibrating by Re(Ω) makes special Lagrangians volume-minimizing in Calabi–Yau spaces

**Remember:** Defining special Lagrangians by ω\|<sub>L</sub> = 0 and Im(Ω)\|<sub>L</sub> = 0 makes Re(Ω) calibrate them, proving homological minimality.

*True by definition.* Rank \#12314. MSC 53C38 (Calibrations and calibrated geometries), 53D12. arXiv math.DG, math.SG. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** On a Calabi–Yau n-fold (X, ω, Ω) with normalized holomorphic volume form Ω, a special Lagrangian submanifold is a real n-dimensional submanifold calibrated by Re(Ω)—equivalently, ω\|<sub>L</sub> = 0 and Im(Ω)\|<sub>L</sub> = 0.

**Problem.** Every compact special Lagrangian submanifold minimizes volume in its homology class and has unobstructed smooth moduli space of dimension b₁(L) (McLean's theorem), forming the geometric core of SYZ mirror symmetry.

**How the definition helps.** Because Re(Ω) is a closed n-form bounded by the Riemannian volume on every n-plane, attaining equality Re(Ω)\|<sub>L</sub> = vol<sub>L</sub> replaces the second-order minimal-surface PDE with a first-order calibration equation (our own). Proving McLean's unobstructed deformation theorem identifies infinitesimal special Lagrangian deformations with harmonic 1-forms on L.

**Wikipedia:** [Calibrated geometry](https://en.wikipedia.org/wiki/Calibrated_geometry). It says: “On a Calabi–Yau manifold, the real part of a holomorphic volume form (suitably normalized) is a calibration, and the calibrated submanifolds are special Lagrangian submanifolds.”

**Sources:**

- R. Harvey and H. B. Lawson, Calibrated geometries, Acta Math. 148 (1982) 47–157

### Twistor space encodes 4D conformal fields as holomorphic geometry on a complex 3-fold

**Remember:** Projectivizing solutions of the conformal twistor equation turns 4D self-dual geometry into holomorphic data on ℂℙ³.

*Makes the theorem clean to state or prove.* Rank \#3628. MSC 53C28 (Twistor methods in differential geometry), 32L25. arXiv math.DG, hep-th. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Penrose's twistor space 𝕋 is the 4-dimensional complex vector space of solutions to the twistor equation ∇<sub>A′(A</sub>Ω<sub>B)</sub> = 0 on Minkowski space (or the complex 3-fold of compatible orthogonal complex structures on a self-dual Riemannian 4-manifold).

**Problem.** By the Penrose–Ward correspondence, anti-self-dual Yang–Mills connections and anti-self-dual conformal 4-manifolds correspond bijectively to holomorphic vector bundles and complex 3-folds with real structures.

**How the definition helps.** Encoding null rays in 4D spacetime as points of projective twistor space ℙ𝕋 replaces nonlinear conformally invariant PDEs with the linear Cauchy–Riemann condition ∂̄ = 0 (our own). Reconstructing the 4D metric from holomorphic curves in twistor space relies on Kodaira's deformation theory of rational curves.

**Wikipedia:** [Twistor space](https://en.wikipedia.org/wiki/Twistor_space). It says: “In mathematics and theoretical physics (especially twistor theory), twistor space is the complex vector space of solutions of the twistor equation ∇<sub>A′(A</sub>Ω<sub>B)</sub> = 0. It was described in the 1960s by Roger Penrose and Malcolm MacCallum.”

**Sources:**

- M. F. Atiyah, N. J. Hitchin, and I. M. Singer, Self-duality in four-dimensional Riemannian geometry, Proc. Roy. Soc. A 362 (1978) 425–461

### A parallel associative 3-form restricts 7D holonomy to G₂ and forces Ricci-flatness

**Remember:** A closed, coclosed octonionic 3-form φ on a 7-manifold restricts holonomy to G₂, giving calibrations and Ric = 0.

*True by definition.* Rank \#6857. MSC 53C29 (Issues of holonomy in differential geometry), 53C38. arXiv math.DG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A G₂-manifold (Joyce manifold) is a 7-dimensional Riemannian manifold whose holonomy group lies in the exceptional Lie group G₂ = Aut(𝕆), equivalently carrying a parallel nondegenerate associative 3-form φ (meaning dφ = 0 and d(⋆φ) = 0).

**Problem.** Every G₂-manifold is automatically Ricci-flat, and both φ and its Hodge dual coassociative 4-form ⋆φ are calibrations defining volume-minimizing 3- and 4-dimensional submanifolds.

**How the definition helps.** Because the G₂-stabilizer of a nondegenerate 3-form fixes a parallel spinor, the Lichnerowicz–Ricci identity forces Ric = 0 automatically, while dφ = d⋆φ = 0 turns φ and ⋆φ into calibrations (our own). Constructing compact manifolds with full holonomy G₂ (Joyce's theorem) requires resolving orbifold singularities of T⁷/Γ via delicate nonlinear PDE analysis.

**Wikipedia:** [G2 manifold](https://en.wikipedia.org/wiki/G2_manifold). It says: “In differential geometry, a G₂ manifold or Joyce manifold is a seven-dimensional Riemannian manifold with holonomy group contained in G₂. ... The Hodge dual, ψ = ⋆φ is then a parallel 4-form, the coassociative form. These forms are calibrations in the sense of Reese Harvey and H. Blaine Lawson.”

**Sources:**

- D. D. Joyce, Compact Manifolds with Special Holonomy (2000)

### Fefferman–Graham's ambient metric turns conformal invariants into Riemannian ones

**Remember:** Realizing an n-conformal manifold as the null boundary of a Ricci-flat (n+2)-metric linearizes conformal invariants.

*Makes the theorem clean to state or prove.* Rank \#12867. MSC 53C18 (Conformal structures on manifolds), 53A31. arXiv math.DG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The Fefferman–Graham ambient construction embeds the metric bundle of an n-dimensional conformal manifold (M, \[g\]) as a null hypersurface in an (n + 2)-dimensional pseudo-Riemannian manifold with a homogeneous Ricci-flat ambient metric g̃.

**Problem.** Riemannian curvature invariants and powers of the Laplacian of the ambient metric restrict to canonical conformal invariants (such as the Fefferman–Graham obstruction tensor) and conformally covariant GJMS operators on M.

**How the definition helps.** By lifting conformal rescalings of g on M into homogeneous dilations along rays of an (n+2)-dimensional cone, conformal invariance becomes ordinary Riemannian invariance of g̃ (our own). Solving Ric(g̃) = 0 formally to high order hits an exact obstruction tensor at order n/2 in even dimensions.

**Wikipedia:** [Ambient construction](https://en.wikipedia.org/wiki/Ambient_construction). It says: “In conformal geometry, the ambient construction refers to a construction of Charles Fefferman and Robin Graham for which a conformal manifold of dimension n is realized (ambiently) as the boundary of a certain Poincaré manifold, or alternatively as the celestial sphere of a certain pseudo-Riemannian manifold.”

**Sources:**

- C. Fefferman and C. R. Graham, The Ambient Metric, Ann. of Math. Stud. 178 (2012)

### Closed trapped surfaces force spacetime incompleteness in Penrose's theorem

**Remember:** A closed 2-surface whose outgoing and ingoing light rays both converge forces null geodesic incompleteness.

*Makes the theorem clean to state or prove.* Rank \#5259. MSC 53C50 (Global differential geometry of Lorentz manifolds, manifolds with indefinite metrics), 83C75. arXiv gr-qc, math.DG. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** A closed trapped surface in a 4D spacetime is a compact spacelike 2-surface without boundary whose future-directed outgoing and ingoing orthogonal null geodesic congruences both have strictly negative expansion (decreasing area).

**Problem.** Penrose's singularity theorem: a globally hyperbolic spacetime with a noncompact Cauchy surface, satisfying the null energy condition Ric(v,v) ≥ 0, cannot be null geodesically complete if it contains a closed trapped surface.

**How the definition helps.** Negative initial expansion plus Raychaudhuri's equation forces every orthogonal null geodesic to hit a focal point, capping the boundary of the surface's causal future as a compact set that cannot map homeomorphically onto a noncompact Cauchy slice (our own).

**Wikipedia:** [Trapped surface](https://en.wikipedia.org/wiki/Trapped_surface). It says: “Closed trapped surfaces are a concept used in black hole solutions of general relativity which describe the inner region of an event horizon. Roger Penrose defined the notion of closed trapped surfaces in 1965. A trapped surface is one where light is not moving away from the black hole.”

**Sources:**

- R. Penrose, Gravitational collapse and space-time singularities, Phys. Rev. Lett. 14 (1965) 57–59
- S. W. Hawking and G. F. R. Ellis, The Large Scale Structure of Space-Time (1973)

### Coulomb gauge turns curvature bounds into Uhlenbeck compactness

**Remember:** Gauge-fixing d\*a = 0 makes the curvature equation elliptic, so small L<sup>n/2</sup> curvature bounds Sobolev norms of a.

*Makes the theorem clean to state or prove.* Rank \#11855. MSC 53C07 (Special connections and metrics on vector bundles (Hermite-Einstein, Yang-Mills)), 58E15, 81T13. arXiv math.DG, math.AP. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A connection d + a over a ball is in Coulomb gauge when d\*a = 0. Uhlenbeck proved that if the curvature is small in Lⁿᐟ², the critical norm, a gauge change puts the connection in Coulomb gauge. Then, for n/2 ≤ p &lt; n, the W¹,ᵖ norm of a is at most a constant times the Lᵖ norm of the curvature.

**Problem.** On a compact n-dimensional Riemannian manifold, take p &gt; n/2 and a sequence of connections whose curvatures are bounded in Lᵖ. After gauge transformations, a subsequence converges weakly in W¹,ᵖ.

**How the definition helps.** In Coulomb gauge the curvature is da + a∧a and d\*a = 0, so the elliptic operator d + d\* controls all first derivatives of a (our own). For n/2 ≤ p &lt; n this bounds the W¹ᵖ norm of a by a constant times the Lᵖ norm of the curvature. Weak compactness in W¹ᵖ, after patching local gauges, then gives the limit (our own). The work moves into Uhlenbeck's theorem: when the curvature is small in Lⁿᐟ², a gauge change gives the Coulomb gauge (our own).

**Wikipedia:** [Uhlenbeck's compactness theorem](https://en.wikipedia.org/wiki/Uhlenbeck%27s_compactness_theorem). It says: “Then there exists a sequence uₘ ∈ 𝒢<sup>2,p</sup>(P) of gauge transformations, so that uₘ\*Aₘ converges weakly.”

**Sources:**

- [K. Uhlenbeck, Connections with Lᵖ bounds on curvature, Comm. Math. Phys. 83 (1982) 31–42](https://doi.org/10.1007/BF01947069)

### Optimal transport defines synthetic Ricci bounds closed under limits

**Remember:** RCD(K, N) combines Wasserstein entropy convexity with quadratic Cheeger energy, surviving Gromov–Hausdorff limits.

*Makes the theorem clean to state or prove.* Rank \#11502. MSC 53C23 (Global geometric and topological methods (à la Gromov); differential geometric analysis on metric spaces), 53C21, 49Q22. arXiv math.DG, math.MG. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A complete separable geodesic metric measure space is RCD(K,N) if it satisfies the Lott–Sturm–Villani condition CD(K,N) and its Cheeger energy Ch is quadratic. CD(K,N) is a convexity condition on entropy along optimal transport of measures. The Cheeger energy extends the Dirichlet energy, and quadratic means Ch(f+g) + Ch(f−g) = 2Ch(f) + 2Ch(g) for all f, g of finite energy.

**Problem.** Normalized pointed RCD(K,N) spaces are closed under pointed measured Gromov–Hausdorff convergence. This includes such limits of complete Riemannian manifolds with Ricci curvature at least K and dimension at most N.

**How the definition helps.** Both conditions make sense on any limit space because they use only distance, measure and energy. The RCD stability theorem shows that pointed measured Gromov–Hausdorff convergence preserves both the entropy condition and quadratic energy (our own explanation).

**Paper or page:** [On perimeter minimizing sets in manifolds with quadratic volume growth](https://arxiv.org/abs/2504.10413), [On the equivalence of distributional and synthetic Ricci curvature lower bounds](https://arxiv.org/abs/2402.06486). It says: “The class of pointed RCD(K,N) spaces with normalized measures is sequentially compact with respect to pointed measured Gromov-Hausdorff convergence.”

**Sources:**

- [A. Cucinotta and M. Magnabosco, On perimeter minimizing sets in manifolds with quadratic volume growth, arXiv:2504.10413 (2025)](https://arxiv.org/abs/2504.10413)
- [A. Mondino and V. Ryborz, On the equivalence of distributional and synthetic Ricci curvature lower bounds, arXiv:2402.06486 (2024)](https://arxiv.org/abs/2402.06486)
- [J. Lott and C. Villani, Ricci curvature for metric-measure spaces via optimal transport, Annals of Mathematics 169 (2009) 903–991](https://doi.org/10.4007/annals.2009.169.903)
- [K.-T. Sturm, On the geometry of metric measure spaces, Acta Mathematica 196 (2006) 65–131](https://doi.org/10.1007/s11511-006-0002-8)

### Tractor bundles give conformal manifolds a canonical linear covariant derivative

**Remember:** Associating a rank-(n+2) bundle to the conformal Cartan connection turns conformal PDEs into parallel-tractor equations.

*Makes the theorem clean to state or prove.* Rank \#13452. MSC 53C18 (Conformal structures on manifolds), 53B15. arXiv math.DG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The standard tractor bundle on an n-dimensional conformal manifold is the rank-(n + 2) vector bundle associated to the normal conformal Cartan connection via the defining representation of O(n + 1, 1), endowed with a canonical linear tractor connection and bundle metric.

**Problem.** Because conformal manifolds lack a canonical Levi-Civita connection on TM, tractor connections provide a genuine linear covariant calculus in which parallel tractors correspond to Einstein metrics in the conformal class.

**How the definition helps.** Passing from the nonlinear Cartan principal bundle to its associated linear tractor bundle turns overdetermined conformal PDEs like the Einstein-scale equation into simple covariant-constancy equations ∇<sup>T</sup> I = 0 (our own). Computing tractor curvature recovers the Weyl and Cotton tensors directly as its two components.

**Wikipedia:** [Tractor bundle](https://en.wikipedia.org/wiki/Tractor_bundle). It says: “In conformal geometry, the tractor bundle is a particular vector bundle constructed on a conformal manifold whose fibres form an effective representation of the conformal group ... introduced first by T. Y. Thomas as an alternative formulation of the Cartan conformal connection.”

**Sources:**

- T. N. Bailey, M. G. Eastwood, and A. R. Gover, Thomas's structure bundle for conformal, projective and related structures, Rocky Mountain J. Math. 24 (1994)

### Hitchin's mod 2 α-invariant forces harmonic spinors for every metric

**Remember:** The mod 2 Clifford-Dirac index α(M) ∈ ℤ/2 is metric-invariant, so α(M) ≠ 0 obstructs positive scalar curvature.

*True by definition. Confidence: medium.* Rank \#2193. MSC 53C27 (Spin and Spin<sup>c</sup> geometry), 58J20, 53C21. arXiv math.DG, math.GT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let M be a closed spin manifold of dimension 8k + 1 or 8k + 2. Hitchin's invariant α(M) in ℤ/2 is the mod 2 index of the real Clifford-linear Dirac operator. It is the parity of a suitable dimension of the space of harmonic spinors, the solutions of Dψ = 0.

**Problem.** If α(M) ≠ 0, then the Dirac operator has nonzero harmonic spinors for every Riemannian metric on M. In particular M has no metric of positive scalar curvature.

**How the definition helps.** The mod 2 index does not depend on the metric, so a nonzero value rules out a zero kernel for every metric. The Lichnerowicz formula D² = ∇\*∇ + s/4 shows that positive scalar curvature s forces a zero kernel (our own). The work moves into showing that α is a spin bordism invariant. It also moves into showing that some exotic spheres in these dimensions have α ≠ 0.

**Wikipedia:** [Scalar curvature](https://en.wikipedia.org/wiki/Scalar_curvature). It says: “Nigel Hitchin proved that in certain dimensions there are exotic spheres which do not have any Riemannian metrics of positive scalar curvature.”

**Sources:**

- [N. Hitchin, Harmonic spinors, Adv. Math. 14 (1974) 1–55](https://doi.org/10.1016/0001-8708(74)90021-8)

### Hyperkähler metric cones make every 3-Sasakian manifold Einstein

**Remember:** Defining 3-Sasakian manifolds by hyperkähler cones dr² + r²g makes them Ricci-flat-cone slices, hence Einstein.

*True by definition.* Rank \#12009. MSC 53C25 (Special Riemannian manifolds (Einstein, Sasakian, etc.)), 53D10. arXiv math.DG, math.SG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A Riemannian manifold (M, g) is Sasakian when its metric cone (0, ∞) × M, with metric dr² + r²g, is Kähler. It is 3-Sasakian when the cone is hyperkähler, Kähler for three complex structures I, J, K with IJ = K.

**Problem.** Every 3-Sasakian manifold of dimension 4n + 3 is an Einstein manifold, with Ricci curvature (4n + 2)g.

**How the definition helps.** Hyperkähler metrics are Ricci-flat, and a cone over an m-manifold is Ricci-flat exactly when Ric(g) = (m − 1)g (our own). So the Einstein property is read off the definition, and the work sits in the curvature formula for cones (our own). The older definition, by identities among three contact metric tensors, needs a direct curvature computation instead (our own).

**nLab:** [Sasakian manifold](https://ncatlab.org/nlab/show/Sasakian+manifold). It says: “When the Riemannian cone is a hyper-Kähler manifold, then one talks of a 3-Sasakian manifold. Such a manifold is then automatically Einstein and spin.”

**Wikipedia:** [Sasakian manifold](https://en.wikipedia.org/wiki/Sasakian_manifold). It says: “Any 3-Sasakian manifold is both an Einstein manifold and a spin manifold.”

**Sources:**

- [C. P. Boyer and K. Galicki, Sasakian Geometry, Oxford Mathematical Monographs, Oxford University Press, 2007](https://doi.org/10.1093/acprof:oso/9780198564959.001.0001)

### Thin homotopy makes parallel transport a smooth functor on paths

**Remember:** Quotienting paths by rank-≤1 thin homotopies makes connection holonomy a functor from paths to G-torsors.

*Makes the theorem clean to state or prove.* Rank \#4684. MSC 53C05 (Connections (general theory)), 58H05. arXiv math.DG, math.CT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Two paths with the same endpoints are thinly homotopic when a smooth homotopy with fixed endpoints and differential of rank at most one joins them. Such a homotopy sweeps out no area. The path groupoid of X has points as objects, smooth paths constant near their endpoints modulo thin homotopy as arrows, and concatenation as composition.

**Problem.** Parallel transport on a principal G-bundle with connection is a smooth functor from the path groupoid to G-torsors, the spaces with a free transitive G-action. The category of principal G-bundles with connection is equivalent to the category of such smooth transport functors, by a theorem of Schreiber and Waldorf.

**How the definition helps.** Parallel transport does not change under thin homotopy, so it is well defined on arrows and respects concatenation. Paths constant near their endpoints make concatenation smooth, and the quotient makes it associative. Schreiber and Waldorf prove that the functor determines the connection, and that equivalence is the real theorem.

**nLab:** [parallel transport](https://ncatlab.org/nlab/show/parallel+transport). It says: “noticed that the most elegant way to (re)state the maximal equivalence relation on paths which is respected by parallel transport is in terms of thin homotopy.”

**Sources:**

- [Urs Schreiber, Konrad Waldorf, Parallel Transport and Functors, J. Homotopy Relat. Struct. 4 (2009) 187–244, arXiv:0705.0452](https://arxiv.org/abs/0705.0452)
- [A. Caetano, Roger Picken, An axiomatic definition of holonomy, Int. J. Math. 5 (1994) 835–848](https://doi.org/10.1142/S0129167X94000425)

### Four-point Alexandrov curvature bounds survive Gromov–Hausdorff limits

**Remember:** Expressing Alexandrov curvature ≥ 0 as a pure four-point distance inequality makes it closed under metric limits.

*True by definition. Confidence: medium.* Rank \#12673. MSC 53C23 (Global geometric and topological methods (à la Gromov); differential geometric analysis on metric spaces), 51F99. arXiv math.MG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A length space is a metric space in which distance is the infimum of path lengths. A complete length space has nonnegative Alexandrov curvature if every four points p, x, y, z satisfy one inequality among their six distances. The inequality is 3(\|px\|² + \|py\|² + \|pz\|²) ≥ \|xy\|² + \|yz\|² + \|zx\|².

**Problem.** A compact Gromov–Hausdorff limit of compact length spaces of nonnegative Alexandrov curvature also has nonnegative Alexandrov curvature. Gromov–Hausdorff distance compares metric spaces by near-isometric matchings.

**How the definition helps.** The condition is a closed inequality in six distances. Gromov–Hausdorff matchings of small distortion approximate all six distances at once, so the inequality passes to the limit (our own argument). Compact Gromov–Hausdorff limits of compact length spaces remain length spaces. Lebedeva and Petrunin show that this four-point test is equivalent to triangle comparison.

**Paper or page:** [Curvature bounded below: a definition a la Berg--Nikolaev](https://arxiv.org/abs/1008.3318). It says: “Let X be a complete space with intrinsic metric. Then X is an Alexandrov space with curvature ≥ 0 if and only if any quadruple p,x,y,z ∈ X satisfies the following inequality”

**Sources:**

- [Yuri Burago, Mikhail Gromov, and Grigori Perelman, A.D. Alexandrov spaces with curvature bounded below (1992)](https://doi.org/10.1070/RM1992v047n02ABEH000877)

### Bounded integral curvature measures realize any total 2πχ on closed surfaces

**Remember:** Taking uniform limits of smooth metrics with bounded ∫\|K\| lets any measure of mass 2πχ arise conformally.

*Makes the theorem clean to state or prove.* Rank \#12942. MSC 53C45 (Global surface theory (convex surfaces à la A. D. Aleksandrov)), 53C23. arXiv math.DG, math.MG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A metric of bounded integral curvature on a closed surface is an intrinsic metric that is a uniform limit of smooth Riemannian distances. The total absolute Gaussian curvature of these Riemannian metrics must stay bounded. The curvature measure of the limit is the weak limit of their curvature measures, and it may have atoms at cone points.

**Problem.** Let ω be a signed Radon measure on a closed connected surface S with total mass 2πχ(S) and ω({x}) &lt; 2π at every point x. Then every conformal class on S contains a metric of bounded integral curvature with curvature measure ω.

**How the definition helps.** Curvature is now a measure, and Gauss–Bonnet passes to the weak limit, so the total mass must be 2πχ(S). An atom of mass less than 2π is a cone point of positive angle. The prescribed-curvature theorem for these surfaces constructs a conformal metric for any such measure (our own explanation).

**Paper or page:** [On Alexandrov's Surfaces with Bounded Integral Curvature](https://arxiv.org/abs/2201.03354), [On Alexandrov's Surfaces with Bounded Integral Curvature](https://arxiv.org/abs/2201.03354). It says: “For any conformal structure on a closed surface S and any signed Radon measure dω on S such that ∫ₛ dω = 2πχ(S) and ω({x}) &lt; 2π for any point x ∈ S, there exists an Alexandrov metric”

**Sources:**

- [M. Troyanov, On Alexandrov's Surfaces with Bounded Integral Curvature, arXiv:2201.03354 (2022)](https://arxiv.org/abs/2201.03354)

### Singular foliations as vector-field modules always admit holonomy groupoids

**Remember:** Defining a singular foliation as a bracket-closed C∞(M)-module guarantees a minimal holonomy groupoid.

*Makes the theorem clean to state or prove.* Rank \#12861. MSC 53C12 (Foliations (differential geometric aspects)), 58H05. arXiv math.DG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A singular foliation on a smooth manifold M is a C∞(M)-submodule F of the compactly supported smooth vector fields on M. It must be locally finitely generated and closed under the Lie bracket.

**Problem.** Every singular foliation F has a holonomy groupoid H(F), a topological groupoid whose orbits are the leaves of F. It is minimal: every source-connected Lie groupoid that integrates F maps onto H(F).

**How the definition helps.** Local generators give flows, and their compositions give local charts for the groupoid even near leaves of changing dimension. The Androulidakis–Skandalis holonomy groupoid theorem builds H(F) from these charts and proves its minimality (our own summary).

**Paper or page:** [The Holonomy Groupoids of Singularly Foliated Bundles](https://arxiv.org/abs/2006.14271). It says: “Let M be a manifold with a singular foliation F. Then there exists a topological groupoid H(F) for which the following hold. H(F) integrates the foliation F, in the sense that its orbits are the leaves of F.”

**Sources:**

- [L. E. MacDonald, The Holonomy Groupoids of Singularly Foliated Bundles, SIGMA 17 (2021), 043](https://arxiv.org/abs/2006.14271)
- [I. Androulidakis and G. Skandalis, The holonomy groupoid of a singular foliation, Journal für die reine und angewandte Mathematik 626 (2009) 1–37](https://doi.org/10.1515/crelle.2009.001)

### Enlargeability immediately obstructs positive scalar curvature on tori

**Remember:** An enlargeable spin manifold admits ε-contracting maps to Sⁿ, contradicting Lichnerowicz's Dirac lower bound.

*Makes the theorem clean to state or prove.* Rank \#1501. MSC 53C21 (Methods of global Riemannian geometry, including PDE methods; curvature restrictions), 58J22. arXiv math.DG, math.KT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A closed oriented Riemannian n-manifold is enlargeable if, for every ε &gt; 0, some spin covering space has an ε-contracting map to the unit n-sphere. An ε-contracting map is smooth and multiplies distances, measured in the pulled-back metric, by at most ε. The map must have nonzero degree and be constant outside a compact set.

**Problem.** No enlargeable closed spin manifold carries a metric of positive scalar curvature (Gromov–Lawson). In particular the n-torus carries no such metric.

**How the definition helps.** Pulling back a bundle from the sphere by such a map gives an almost flat bundle whose twisted Dirac operator has nonzero index (our own). Positive scalar curvature would kill that index by the Lichnerowicz formula, since the bundle's curvature is small, and infinite covers need the relative index theorem. The torus is enlargeable at a glance, since its large covers are big tori that map onto the sphere with little stretching (our own).

**Wikipedia:** [Scalar curvature](https://en.wikipedia.org/wiki/Scalar_curvature). It says: “introduces the homotopy-theoretic notion of enlargeability and says that an enlargeable spin manifold cannot have a Riemannian metric of positive scalar curvature.”

**Paper or page:** [The Gromov-Lawson index and the Baum-Connes assembly map](https://arxiv.org/abs/2103.03495v1). It says: “An enlargeable spin closed manifold cannot hold a PSC metric.”

**Sources:**

- [M. Gromov and H. B. Lawson, Positive scalar curvature and the Dirac operator on complete Riemannian manifolds, Publications Mathématiques de l'IHÉS (1983)](https://doi.org/10.1007/BF02953774)

### Twistor spaces turn hyperkähler metrics into holomorphic geometry

**Remember:** Packing all S² complex structures of a hyperkähler manifold into M × ℂP¹ converts its metric into holomorphic data.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13476. MSC 53C26 (Hyper-Kähler and quaternionic Kähler geometry, \`\`special'' geometry), 53C28. arXiv math.DG, math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The twistor space Z of a hyperkähler 4k-manifold M is M × S², where S² is the sphere of structures aI + bJ + cK. Its complex structure is L on the fibre over L and the standard one on S² = ℂP¹. On ℂP¹, O(m) is the line bundle whose sections are polynomials of degree m in the coordinate ζ.

**Problem.** By a theorem of Hitchin, Karlhede, Lindström and Roček, a hyperkähler metric on M is equivalent to holomorphic data on Z. The data are the fibration over ℂP¹, real sections with normal bundle 2k copies of O(1), an O(2)-twisted fibrewise symplectic form, and a real structure.

**How the definition helps.** The twistor space packs the three Kähler forms into one holomorphic form (ω₂ + iω₃) + 2ζω₁ − ζ²(ω₂ − iω₃), which is O(2)-twisted (our own). The complex structure on Z is integrable, as follows from Obata's theorem. Conversely, the points of M are the real sections, and the metric is read off from the twisted form (our own).

**Wikipedia:** [Hypercomplex manifold](https://en.wikipedia.org/wiki/Hypercomplex_manifold). It says: “This defines an almost complex structure on the manifold M×S², which is fibered over ℂP¹=S² with fibers identified with (M, L). This complex structure is integrable, as follows from Obata's theorem”

**Sources:**

- [N. J. Hitchin, A. Karlhede, U. Lindström, M. Roček, Hyperkähler metrics and supersymmetry, Comm. Math. Phys. 108 (1987) 535–589](https://doi.org/10.1007/BF01214418)

### Dirac structures unify closed 2-forms and Poisson bivectors in TM ⊕ T\*M

**Remember:** Maximal isotropic Courant-involutive subbundles of TM ⊕ T\*M capture closed 2-forms and Poisson bivectors as graphs.

*Makes the theorem clean to state or prove.* Rank \#9333. MSC 53D17 (Poisson manifolds; Poisson groupoids and algebroids), 53D05. arXiv math.SG, math.DG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A Dirac structure on M is a subbundle of TM ⊕ T\*M, maximal isotropic for ⟨(v, α), (w, β)⟩ = α(w) + β(v). It must also be closed under the Courant bracket. This bracket on pairs combines the Lie bracket of vector fields with Lie derivatives of forms.

**Problem.** The graph of a 2-form ω is a Dirac structure exactly when dω = 0. The graph of a bivector π is a Dirac structure exactly when \[π, π\] = 0, that is, when π is Poisson.

**How the definition helps.** Skew-symmetry makes the graph of ω or π isotropic of half dimension, so maximal isotropy is automatic (our own). For such subbundles, closure under the Courant bracket is measured by one 3-tensor (our own). It is dω on the graph of ω and a multiple of \[π, π\] on the graph of π (our own).

**Wikipedia:** [Dirac structure](https://en.wikipedia.org/wiki/Dirac_structure). It says: “Let ω be a symplectic form on a manifold M, then its graph is a (closed) Dirac structure. More generally, this is true for any closed 2-form.”

**Sources:**

- [T. J. Courant, Dirac manifolds, Trans. Amer. Math. Soc. 319 (1990) 631–661](https://doi.org/10.1090/S0002-9947-1990-0998124-1)

### Higgs fields as cotangent vectors make Hitchin's moduli space symplectic

**Remember:** Viewing Φ ∈ H⁰(End(F) ⊗ K) as a covector on bundle moduli embeds T\*N densely into Hitchin's integrable system.

*True by definition.* Rank \#9878. MSC 53D30 (Symplectic structures of moduli spaces), 14H60, 37J35. arXiv math.AG, math.SG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Over a Riemann surface of genus g ≥ 2, a Higgs field on a bundle F is a holomorphic section Φ of End(F) ⊗ K. Here K is the bundle of (1,0)-forms, and F is stable when proper subbundles have smaller degree per rank.

**Problem.** A stable bundle F with a Higgs field Φ is a cotangent vector at F to the moduli space N of stable bundles. So T\*N, with its canonical symplectic form, is dense and open in the Higgs moduli space.

**How the definition helps.** The tangent space of N at F is H¹(End(F)), and Serre duality makes H⁰(End(F) ⊗ K) its dual. So a Higgs field on F is a cotangent vector at F, and T\*N has its canonical symplectic form for free (our own). In the gauge-theory definition, Φ is part of a solution of Hitchin's equations, and this cotangent picture is hidden (our own). Stability of F is an open condition, so T\*N is open, and density needs a separate argument (our own).

**Wikipedia:** [Hitchin system](https://en.wikipedia.org/wiki/Hitchin_system). It says: “which by Serre duality is dual to Φ ∈ H⁰(End(F) ⊗ K), where K is the canonical bundle, so a pair (F, Φ) called a Hitchin pair or Higgs bundle, defines a point in the cotangent bundle.”

**Sources:**

- [N. J. Hitchin, Stable bundles and integrable systems, Duke Math. J. 54 (1987) 91–114](https://doi.org/10.1215/S0012-7094-87-05408-1)

### Kontsevich stable maps compactify curve moduli by allowing nodal domains

**Remember:** Allowing nodal domains with finite automorphisms compactifies curve moduli so Gromov–Witten counts are invariant.

*Makes the theorem clean to state or prove.* Rank \#7823. MSC 53D45 (Gromov-Witten invariants, quantum cohomology, Frobenius manifolds). arXiv math.SG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A stable holomorphic map is a holomorphic map from a connected nodal curve with distinct smooth marked points. It has only finitely many automorphisms that preserve the map and fix each mark. So every constant sphere component carries at least three special points, counting marks and node branches.

**Problem.** Fix a compact symplectic target without boundary and a compatible complex structure on its tangent spaces. Stable holomorphic maps of fixed genus, homology class, and number of marks form a compact space up to changes of domain coordinates.

**How the definition helps.** Stability lets colliding marks move onto a new constant sphere instead of becoming equal (our own example). That sphere carries both marks and the attaching node, so it is stable. Gromov compactness gives convergence of subsequences to such nodal stable maps.

**Wikipedia:** [Stable map](https://en.wikipedia.org/wiki/Stable_map). It says: “we attach a copy of ℙ¹ (a sphere), called a bubble, to the domain curve at the problematic point.”

**Sources:** none listed.

### The Dubrovin connection turns quantum product associativity into zero curvature

**Remember:** Adding z(X ∗ Y) to the flat connection on H\*(M) makes WDVV associativity equivalent to flatness for all z.

*Makes the theorem clean to state or prove.* Rank \#11198. MSC 53D45 (Gromov-Witten invariants, quantum cohomology, Frobenius manifolds), 14N35. arXiv math.SG, math.AG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The Dubrovin connection on the cohomology space H adds z times quantum multiplication to the flat connection. It sends Y along X to ∂Y/∂X + z X∗Y, where the product comes from a potential, the generating function of genus-zero invariants.

**Problem.** The big quantum product is commutative and associative exactly when the Dubrovin connection is torsion-free and flat for every z.

**How the definition helps.** The torsion is z times the commutator X∗Y − Y∗X, so it vanishes exactly when the product is commutative (our own). The curvature is z² times the associator, because its z term vanishes when the product comes from a potential (our own). The proof of associativity itself still uses the gluing of stable maps (our own).

**Wikipedia:** [Quantum cohomology](https://en.wikipedia.org/wiki/Quantum_cohomology). It says: “The quantum cup product can be viewed as a connection on the tangent bundle TH, called the Dubrovin connection. Commutativity and associativity of the quantum cup product then correspond to zero-torsion and zero-curvature conditions on this connection.”

**Sources:**

- [B. Dubrovin, Geometry of 2D topological field theories, Lecture Notes in Math. 1620 (1996) 120–348](https://doi.org/10.1007/BFb0094793)

### Multiplicative symplectic forms on groupoids induce Poisson structures on their bases

**Remember:** Requiring m\*ω = pr₁\*ω + pr₂\*ω on a symplectic groupoid equips its base uniquely with a Poisson structure.

*Makes the theorem clean to state or prove.* Rank \#12044. MSC 53D17 (Poisson manifolds; Poisson groupoids and algebroids), 22A22. arXiv math.SG, math.DG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A symplectic groupoid is a Lie groupoid with a symplectic form on its arrows that is multiplicative. On composable pairs, its pullback by multiplication is the sum of its pullbacks by the two projections. An anti-Poisson map reverses the sign of brackets.

**Problem.** The base of a symplectic groupoid has a unique Poisson structure making the source map Poisson and the target map anti-Poisson. The groupoid's Lie algebroid, its infinitesimal version, is then the cotangent algebroid of this structure.

**How the definition helps.** Multiplicativity forces each target fibre to be the ω-orthogonal complement of the source fibre through the same point (our own). Then target pullbacks are locally the functions commuting with all source pullbacks, and by Jacobi this set is closed under brackets (our own). Hence the bracket descends; authors with the opposite sign convention swap source and target (our own).

**Wikipedia:** [Poisson manifold](https://en.wikipedia.org/wiki/Poisson_manifold). It says: “base space of any symplectic groupoid admits a unique Poisson structure π such that the source map s: (𝒢, ω) → (M,π) and the target map t: (𝒢, ω) → (M,π) are, respectively, a Poisson map and an anti-Poisson map.”

**Sources:**

- [A. Weinstein, Symplectic groupoids and Poisson manifolds, Bull. Amer. Math. Soc. 16 (1987) 101–104](https://doi.org/10.1090/S0273-0979-1987-15473-5)

### Hofer energy forces finite-energy holomorphic punctures to converge to Reeb orbits

**Remember:** Taking sup\_φ ∫ d(φ(a)α) in symplectizations ℝ × M ensures finite-energy punctures asymptote to closed Reeb orbits.

*Makes the theorem clean to state or prove.* Rank \#10463. MSC 53D42 (Symplectic field theory; contact homology), 37J46. arXiv math.SG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Let u = (a, f) be a holomorphic curve in the symplectization ℝ × M of a contact manifold with contact form α. Its Hofer energy is the supremum, over increasing functions φ from ℝ to \[0, 1\], of the integral of d(φ(a)α) over u. Unlike the area for d(eᵗα), it is finite on cylinders over closed Reeb orbits.

**Problem.** A finite-Hofer-energy holomorphic half-cylinder in a symplectization either has a removable puncture or has loops converging along a sequence to a closed Reeb orbit. For Morse–Bott contact forms, the convergence is full and exponential.

**How the definition helps.** The supremum over bounded φ removes the exponential growth of the form d(eᵗα), so the expected limit cylinders have finite energy (our own). Finite dα-energy on long cylinders then forces the loops near the puncture to be close to closed Reeb orbits (our own). The work went into the convergence analysis, which Hofer used to find closed Reeb orbits on the 3-sphere (our own).

**Wikipedia:** [Weinstein conjecture](https://en.wikipedia.org/wiki/Weinstein_conjecture). It says: “A new approach without this assumption was discovered in dimension 3 by Hofer and is at the origin of contact homology.”

**Paper or page:** [Removal of singularities in Morse-Bott symplectizations](https://arxiv.org/abs/2509.17772). It says: “be a J-holomorphic map with finite Hofer energy. Then, u either has a removable singularity at ∞ or there exist constants c, δ&gt;0, a ∈ ℝ, a period T ∈ ℝ and a periodic Reeb orbit γ”

**Sources:**

- [H. Hofer, Pseudoholomorphic curves in symplectizations with applications to the Weinstein conjecture in dimension three, Inventiones Mathematicae 114 (1993) 515–563](https://doi.org/10.1007/BF01232679)

### Fedosov's characteristic class classifies symplectic star products up to equivalence

**Remember:** Assigning a closed formal 2-form class \[Ω\]/ħ ∈ \[ω\]/ħ + H²(M)\[\[ħ\]\] classifies every symplectic star product.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10697. MSC 53D55 (Deformation quantization, star products). arXiv math.SG, math.QA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A star product on a symplectic manifold M is an associative product on formal series in ħ that deforms the product of functions. Fedosov's construction builds one from a symplectic connection and a series Ω = ω + ħΩ₁ + ħ²Ω₂ + ⋯ of closed 2-forms. The Fedosov class of that product is \[Ω\]/ħ, an element of \[ω\]/ħ + H²(M)\[\[ħ\]\].

**Problem.** Every differential star product, one given by bidifferential operators, on a symplectic manifold is equivalent to a Fedosov product. Two Fedosov products are equivalent exactly when their Fedosov classes agree, so equivalence classes correspond to \[ω\]/ħ + H²(M)\[\[ħ\]\].

**How the definition helps.** Ω is free input, so every class occurs, and Fedosov showed that cohomologous choices of Ω give equivalent products. The converse, and the claim that every differential star product is equivalent to a Fedosov one, are due to Nest–Tsygan, Deligne and Bertelson–Cahen–Gutt (the classification statement is our own summary).

**nLab:** [Fedosov's deformation quantization](https://ncatlab.org/nlab/show/Fedosov%27s+deformation+quantization). It says: “Such ∇<sub>Fed</sub> exists, (non-uniquely), it is called a Fedosov connection.”

**Sources:**

- [Boris Fedosov, A simple geometrical construction of deformation quantization, Journal of Differential Geometry 40 (1994) 213–238](https://doi.org/10.4310/jdg/1214455536)
- [Mélanie Bertelson, Michel Cahen, Simone Gutt, Equivalence of star products, Classical and Quantum Gravity 14 (1997) A93–A107](https://doi.org/10.1088/0264-9381/14/1a/008)
- [Ryszard Nest, Boris Tsygan, Algebraic index theorem, Communications in Mathematical Physics 172 (1995) 223–262](https://doi.org/10.1007/bf02099427)

### L∞ quasi-isomorphisms make Kontsevich formality produce star products

**Remember:** L∞ quasi-isomorphisms transport Maurer–Cartan solutions across dg Lie algebras, giving star products for any π.

*Makes the theorem clean to state or prove.* Rank \#9947. MSC 53D55 (Deformation quantization, star products), 16E40, 17B55. arXiv math.QA, math.KT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** An L∞ morphism between differential graded Lie algebras is a sequence of multilinear maps that respects brackets and differentials up to coherent homotopies. Its first map is a chain map, and the morphism is a quasi-isomorphism if this map is an isomorphism on cohomology. A Maurer–Cartan element is a degree-one x with dx + ½\[x,x\] = 0.

**Problem.** On ℝᵈ, every Poisson structure has a deformation quantization, that is, an associative star product on power series of functions that deforms the usual product. Formal Poisson structures up to equivalence correspond to star products up to equivalence.

**How the definition helps.** An L∞ morphism carries Maurer–Cartan elements to Maurer–Cartan elements by its Taylor series, and a quasi-isomorphism matches them up to gauge after ħ-adic completion (our own). Maurer–Cartan elements of polyvector fields are formal Poisson tensors, and those of shifted polydifferential operators are differential star products (our own explanation). Kontsevich constructs the required quasi-isomorphism, and its linear term gives the prescribed first-order bracket.

**nLab:** [Kontsevich formality](https://ncatlab.org/nlab/show/Kontsevich+formality). It says: “The formality theorem (Kontsevich 97) states that there is an L-∞-algebra quasi-isomorphism from the dg-Lie algebra of polyvector fields (with zero differential and Schouten-Nijenhuis bracket) to the dg-Lie algebra of the shifted Hochschild cochain complex”

**Sources:**

- [M. Kontsevich, Deformation quantization of Poisson manifolds, Letters in Mathematical Physics 66 (2003)](https://doi.org/10.1023/b:math.0000027508.00421.bf)

### Quadratic generating functions turn Lagrangian intersections into critical points

**Remember:** Encoding L ⊂ T\*N via a generating function quadratic at infinity bounds \#(L ∩ N) by cup-length(N) + 1.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12095. MSC 53D12 (Lagrangian submanifolds; Maslov index), 58E05. arXiv math.SG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A generating function for a Lagrangian L in T\*N is a function S(q, ξ) on N × ℝᵏ. The map (q, ξ) ↦ (q, ∂S/∂q) sends the set where ∂S/∂ξ = 0 one-to-one onto L. S is quadratic at infinity if it equals a fixed nondegenerate quadratic form in ξ outside a compact set.

**Problem.** Let L be Hamiltonian isotopic to the zero section of T\*N, with N closed. Then L meets the zero section in at least cup-length(N) + 1 points (Hofer; Laudenbach–Sikorav).

**How the definition helps.** Points of L on the zero section are exactly the critical points of S, by the definition (our own). Being quadratic at infinity lets Lusternik–Schnirelmann theory on N × ℝᵏ work as on a compact manifold, which gives the bound (our own). The work moves into Sikorav's theorem that Hamiltonian isotopy keeps a generating function quadratic at infinity.

**Paper or page:** [Lagrangian intersections and cuplength in generalised cohomology theories](https://arxiv.org/abs/2211.07559v2), [Hamiltonian Braids via Generating Functions](https://arxiv.org/abs/2410.06495v2). It says: “If X = T\*L is a cotangent bundle with L the zero section, there is a lower bound \# L ∩ L′ ≥ c\_ℤ(L).”

**Sources:**

- [F. Laudenbach and J.-C. Sikorav, Persistance d'intersection avec la section nulle au cours d'une isotopie hamiltonienne dans un fibré cotangent, Invent. Math. 82 (1985) 349–357](https://doi.org/10.1007/BF01388807)

### A∞ polygon-breaking relations make the Fukaya category associative

**Remember:** Counting holomorphic (d+1)-gons gives A∞ maps μᵈ whose boundary breaking forces associativity on cohomology.

*True by definition. Confidence: medium.* Rank \#9817. MSC 53D37 (Symplectic aspects of mirror symmetry, homological mirror symmetry, and Fukaya category), 18G70. arXiv math.SG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The Fukaya category is an A∞ category whose objects are Lagrangian submanifolds and whose maps μᵈ count holomorphic polygons with d + 1 corners. Lagrangian submanifolds are half-dimensional submanifolds on which the symplectic form vanishes. The A∞ relations are identities among the μᵈ, with one term for each way a family of polygons can break in two.

**Problem.** The product on Lagrangian Floer cohomology, which counts holomorphic triangles, is associative.

**How the definition helps.** The A∞ relation with three inputs says that μ² is associative up to terms that contain μ¹, and these terms vanish on cohomology (our own). A direct proof on cohomology needs the same count of holomorphic 4-gons, so the A∞ definition moves that work rather than removing it (our own). The work goes into showing that the boundaries of the moduli spaces of polygons consist of broken polygons, which gives the relations.

**Wikipedia:** [Fukaya category](https://en.wikipedia.org/wiki/Fukaya_category). It says: “The sequence of higher compositions μ₁, μ₂, …, satisfy the A∞ relations because the boundaries of various moduli spaces of holomorphic polygons correspond to configurations of degenerate polygons.”

**Sources:**

- [P. Seidel, Fukaya Categories and Picard–Lefschetz Theory, Zurich Lectures in Advanced Mathematics, EMS, 2008](https://doi.org/10.4171/063)

### Generalized Kähler structures encode bihermitian geometry as two commuting maps

**Remember:** Two commuting generalized complex structures with −𝒥₁𝒥₂ &gt; 0 cleanly encode bihermitian metrics with torsion.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11857. MSC 53D18 (Generalized geometries (à la Hitchin)), 53C55. arXiv math.DG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A generalized Kähler structure is a pair of commuting generalized complex structures 𝒥₁ and 𝒥₂. The product −𝒥₁𝒥₂ must be a positive definite metric on TM ⊕ T\*M.

**Problem.** A generalized Kähler structure is the same as a bihermitian structure. This is a metric g, a 2-form b and two g-orthogonal integrable complex structures that obey the Gates–Hull–Roček torsion equations involving db.

**How the definition helps.** The two Courant integrability conditions become the torsion equations of Gates, Hull and Roček, by Gualtieri's theorem (our own). The metric −𝒥₁𝒥₂ splits TM ⊕ T\*M into two eigenbundles, the graphs of b + g and b − g over TM (our own). The structure 𝒥₁ preserves both, and its projections from them to TM are the two complex structures (our own).

**Wikipedia:** [Generalized complex structure](https://en.wikipedia.org/wiki/Generalized_complex_structure). It says: “Generalized Kähler manifolds, and their twisted counterparts, are equivalent to the bihermitian manifolds discovered by Sylvester James Gates, Chris Hull and Martin Roček in the context of 2-dimensional supersymmetric quantum field theories in 1984.”

**Sources:**

- [M. Gualtieri, Generalized Kähler geometry, Comm. Math. Phys. 331 (2014) 297–331](https://doi.org/10.1007/s00220-014-1926-z)
- [S. J. Gates, C. M. Hull and M. Roček, Twisted multiplets and new supersymmetric non-linear σ-models, Nuclear Phys. B 248 (1984) 157–186](https://doi.org/10.1016/0550-3213(84)90592-3)

### Generalized complex structures unify complex and symplectic geometry

**Remember:** An integrable orthogonal map 𝒥² = −1 on TM ⊕ T\*M interpolates smoothly between symplectic and complex structures.

*Makes the theorem clean to state or prove.* Rank \#8762. MSC 53D18 (Generalized geometries (à la Hitchin)), 53D05, 32G07. arXiv math.DG, math.SG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A generalized complex structure is a map 𝒥 of TM ⊕ T\*M with 𝒥² = −1 that preserves the pairing. Its +i eigenbundle L, a subbundle of the complexified bundle, must be closed under the Courant bracket. So integrability is one bracket condition on L, whatever kind of structure 𝒥 comes from.

**Problem.** A nondegenerate 2-form ω gives a generalized complex structure 𝒥(ω) exactly when dω = 0. An almost complex structure J gives a generalized complex structure 𝒥(J) exactly when J is integrable.

**How the definition helps.** For both examples the classical integrability condition is the Courant condition on L (our own). The +i eigenbundle of 𝒥(ω) is a graph of a multiple of iω, which is bracket-closed exactly when dω = 0 (our own). For 𝒥(J), closure means that the (0,1) vectors are closed under the Lie bracket, which is integrability of J (our own).

**nLab:** [generalized complex geometry](https://ncatlab.org/nlab/show/generalized+complex+geometry). It says: “The following shows that this is indeed a joint generalization of complex and symplectic structures.”

**Wikipedia:** [Generalized complex structure](https://en.wikipedia.org/wiki/Generalized_complex_structure). It says: “Thus symplectic manifolds are also generalized complex manifolds.”

**Sources:**

- [M. Gualtieri, Generalized complex geometry, Ann. of Math. 174 (2011) 75–123](https://doi.org/10.4007/annals.2011.174.1.3)
- [N. Hitchin, Generalized Calabi–Yau manifolds, Q. J. Math. 54 (2003) 281–308](https://doi.org/10.1093/qmath/hag025)

### Goldman's cup-product form makes twists the Hamiltonian flow of length

**Remember:** Goldman's cup-product symplectic form turns geodesic length's Hamiltonian flow into Fenchel–Nielsen twists.

*True by definition. Confidence: medium.* Rank \#11883. MSC 53D30 (Symplectic structures of moduli spaces), 30F60, 57K20. arXiv math.SG, math.GT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** View the Teichmüller space of a closed surface S of genus g ≥ 2 as a space of representations ρ of the fundamental group of S in PSL<sub>2</sub>(ℝ), up to conjugation. Its tangent space at ρ is the first cohomology group of S with coefficients in the Lie algebra of PSL<sub>2</sub>(ℝ), twisted by ρ. Goldman's symplectic form pairs two such classes by the cup product, followed by the Killing form on the Lie algebra and by evaluation on the fundamental class of S.

**Problem.** Let ℓ\_α be the function on Teichmüller space that gives the length of the closed geodesic in the class of a simple closed curve α. Its Hamiltonian flow, the flow of the vector field X with ω(X, ·) = dℓ\_α, is up to a constant factor the Fenchel–Nielsen twist flow along α, which cuts the surface along that geodesic and glues it back after a slide of length t (Wolpert). So the length functions of two disjoint curves Poisson-commute: each is constant along the flow of the other.

**How the definition helps.** With the cup-product form, the derivative of a function of ρ(α) is represented by a class that is carried by the curve α itself, so its Hamiltonian flow changes ρ only across α, by the one-parameter group through ρ(α); this is the twist (our own summary of Goldman's argument). The work went into Goldman's proof that his form is closed and that on Teichmüller space it equals the Weil–Petersson Kähler form up to a constant factor. Wolpert's first proof worked with the Weil–Petersson form directly and used the analytic theory of deformations of Riemann surfaces.

**Wikipedia:** [William Goldman (mathematician)](https://en.wikipedia.org/wiki/William_Goldman_%28mathematician%29), [Weil–Petersson metric](https://en.wikipedia.org/wiki/Weil%E2%80%93Petersson_metric). It says: “Traces of representations of the corresponding curves on the surfaces generate a Poisson algebra, whose Lie bracket has a topological description in terms of the intersections of curves. Furthermore, the Hamiltonian vector fields of these trace functions define flows generalizing the Fenchel–Nielsen flows on Teichmüller space.”

**Sources:**

- [Scott Wolpert, The Fenchel–Nielsen deformation, Annals of Mathematics 115 (1982) 501–528](https://doi.org/10.2307/2007011)
- [William M. Goldman, The symplectic nature of fundamental groups of surfaces, Advances in Mathematics 54 (1984) 200–225](https://doi.org/10.1016/0001-8708(84)90040-9)
- [William M. Goldman, Invariant functions on Lie groups and Hamiltonian flows of surface group representations, Inventiones Mathematicae 85 (1986) 263–302](https://doi.org/10.1007/BF01389091)

### Inverse mean curvature flow makes Hawking mass monotone for the Penrose inequality

**Remember:** Expanding a surface outward at speed 1/H makes Hawking mass monotone under R ≥ 0, proving the Penrose inequality.

*Makes the theorem clean to state or prove.* Rank \#8751. MSC 53E10 (Flows related to mean curvature), 53C21, 83C40. arXiv math.DG, gr-qc. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Inverse mean curvature flow (IMCF) evolves an immersed hypersurface with nonzero mean curvature H &gt; 0 outward along its normal with speed 1/H, i.e., ∂F/∂t = −H/\|H\|² (or weakly via level sets of a degenerate elliptic p-harmonic limit).

**Problem.** On an asymptotically flat 3-manifold with R ≥ 0, weak IMCF expands an outermost minimal black-hole horizon to large spheres while keeping Hawking mass nondecreasing, proving the Riemannian Penrose inequality m ≥ √(A / 16π) (Huisken–Ilmanen).

**How the definition helps.** Moving at speed 1/H makes surface area grow exponentially at rate \|Σ<sub>t</sub>\| = e<sup>t\|Σ</sup><sub>0</sub>\| while cancelling the leading term in the derivative of Hawking mass via Gauss–Bonnet (our own). Extending the flow past jumps where H → 0 required Huisken–Ilmanen's weak level-set variational formulation.

**Wikipedia:** [Inverse mean curvature flow](https://en.wikipedia.org/wiki/Inverse_mean_curvature_flow). It says: “Formally, given a pseudo-Riemannian manifold (M, g) and a smooth manifold S, an inverse mean curvature flow consists of an open interval I and a smooth map F from I × S into M such that ∂F/∂t = −H/\|H\|², where H is the mean curvature vector ... It has been used to prove a certain case of the Riemannian Penrose inequality.”

**Sources:**

- G. Huisken and T. Ilmanen, The inverse mean curvature flow and the Riemannian Penrose inequality, J. Differential Geom. 59 (2001) 353–437

### Perelman's κ-noncollapsing supplies the injectivity bound for compactness

**Remember:** Requiring balls with \|Rm\| ≤ r⁻² to have volume ≥ κrⁿ prevents collapse and feeds into Hamilton's compactness.

*Rules out counterexamples.* Rank \#8198. MSC 53E20 (Ricci flows), 53C21. arXiv math.DG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A Ricci flow is κ-noncollapsed at scale ρ if every ball of radius r &lt; ρ with \|Rm\| ≤ r⁻² has volume at least κrⁿ. Here Rm is the curvature tensor, bounded on the whole ball, and n is the dimension.

**Problem.** Rescale a Ricci flow on a closed manifold by the curvature at points where the curvature is largest so far, as a finite-time singularity forms. Then a subsequence converges smoothly to a complete ancient Ricci flow, called a singularity model.

**How the definition helps.** Hamilton's compactness theorem needs uniform curvature bounds and a uniform lower bound on the injectivity radius at the base points (our own). With a curvature bound, κ-noncollapsing gives that lower bound, by the theorem of Cheeger, Gromov and Taylor (our own). Perelman's monotone entropy shows that every flow on a closed manifold is κ-noncollapsed on finite time intervals (our own). The excluded collapse is seen in flat tori with one circle factor of length tending to zero, which converge to a lower-dimensional torus (our own).

**Wikipedia:** [Ricci flow](https://en.wikipedia.org/wiki/Ricci_flow). It says: “The noncollapsing theorem allows application of Hamilton's compactness theorem (Hamilton 1995) to construct "singularity models", which are Ricci flows on new three-dimensional manifolds.”

**Sources:**

- [R. S. Hamilton, A compactness property for solutions of the Ricci flow, Amer. J. Math. 117 (1995) 545–572](https://doi.org/10.2307/2375080)

### Ricci solitons generalize Einstein metrics as self-similar Ricci-flow models

**Remember:** Adding a Lie-derivative term Ric + ½ℒ<sub>V</sub> g = λg defines Ricci solitons, the exact self-similar blow-up limits of Ricci flow.

*True by definition.* Rank \#8969. MSC 53E20 (Ricci flows), 53C25. arXiv math.DG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A complete Riemannian manifold (M, g) is a Ricci soliton if Ric(g) + ½ℒ<sub>V</sub> g = λg for a constant λ ∈ ℝ and smooth vector field V (and a gradient Ricci soliton when V = ∇f, so Ric + ∇²f = λg).

**Problem.** Ricci solitons evolve under Ricci flow purely by scaling and diffeomorphisms, generalizing Einstein metrics (V = 0) and serving as the canonical singularity models of finite-time Ricci-flow blow-ups.

**How the definition helps.** Modding out diffeomorphism gauge freedom and constant rescaling turns fixed points of normalized Ricci flow into the single elliptic equation Ric + ½ℒ<sub>V</sub> g = λg (our own). Classifying 3D κ-noncollapsed shrinking gradient solitons into S³, ℝ³, and S² × ℝ was a crucial step in Perelman's proof of geometrization.

**Wikipedia:** [Ricci soliton](https://en.wikipedia.org/wiki/Ricci_soliton). It says: “In differential geometry, a complete Riemannian manifold (M, g) is called a Ricci soliton if, and only if, there exists a smooth vector field V such that Ric(g) = λg − ½ℒ<sub>V</sub> g, for some constant λ ∈ ℝ. ... Note that when V = 0 or f = 0 the above equations reduce to the Einstein equation. For this reason Ricci solitons are a generalization of Einstein manifolds.”

**Sources:**

- B. Chow et al., The Ricci Flow: Techniques and Applications, Part I (2007)

### Kähler–Ricci flow preserves Kählerity and reduces Ricci flow to scalar PDE

**Remember:** Restricting Ricci flow to Kähler metrics preserves dω = 0 and collapses the flow to a scalar Monge–Ampère PDE.

*True by definition.* Rank \#8604. MSC 53E30 (Flows related to complex manifolds (e.g., Kähler-Ricci flows, Chern-Ricci flows)), 32Q20. arXiv math.DG, math.AG. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** The Kähler–Ricci flow on a complex manifold evolves a Kähler form by ∂ω/∂t = −Ric(ω) (or normalized −Ric(ω) ± ω), reducing via the ∂∂̄-lemma to a scalar parabolic complex Monge–Ampère equation for the Kähler potential.

**Problem.** On compact Kähler manifolds with c₁ = 0 or c₁ &lt; 0, the normalized Kähler–Ricci flow exists for all time and converges to a Kähler–Einstein metric (Cao), and on general projective varieties performs analytic minimal-model contractions (Song–Tian).

**How the definition helps.** Because the Ricci form of a Kähler metric is a closed real (1, 1)-form, Ricci flow automatically stays Kähler, allowing a single scalar potential φ(t) to carry the entire metric evolution (our own). Proving long-time existence and convergence adapts Yau's elliptic Monge–Ampère estimates to the parabolic setting.

**Wikipedia:** [Huai-Dong Cao](https://en.wikipedia.org/wiki/Huai-Dong_Cao). It says: “In his Ph.D. thesis, published in 1985, he showed that Yau's estimates in the resolution of the Calabi conjecture could be modified to the Kähler-Ricci flow context, to prove a convergence theorem similar to Hamilton's original result.”

**Sources:**

- H.-D. Cao, Deformation of Kähler metrics to Kähler–Einstein metrics on compact Kähler manifolds, Invent. Math. 81 (1985) 359–372

### Lagrangian mean curvature flow preserves Lagrangians in Kähler–Einstein spaces

**Remember:** In Kähler–Einstein spaces, mean curvature flow keeps ω\|<sub>L</sub> = 0 intact and seeks special Lagrangians in a class.

*True by definition.* Rank \#8195. MSC 53E50 (Flows related to symplectic and contact structures), 53E10, 53D12. arXiv math.DG, math.SG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Lagrangian mean curvature flow is the mean curvature flow ∂F/∂t = H applied to a Lagrangian submanifold L in a Kähler–Einstein (especially Calabi–Yau) manifold, where the mean curvature 1-form ω(H, ·) is closed.

**Problem.** Because closedness of ω(H, ·) forces the symplectic form to stay identically zero along L<sub>t</sub> (Smoczyk's theorem), the flow remains within the Lagrangian class—and when zero-Maslov, within a Hamiltonian isotopy class—seeking special Lagrangian minima (Thomas–Yau).

**How the definition helps.** In a Kähler–Einstein ambient space, the mean curvature form satisfies H\_♭ = dθ for the Lagrangian phase angle θ, so ∂<sub>t</sub>(F\*ω) = d(F\*(ι<sub>H</sub> ω)) = 0 preserves the Lagrangian condition automatically (our own). Understanding finite-time singularities and linking long-time convergence to Bridgeland stability is the focus of the Thomas–Yau–Joyce program.

**Wikipedia:** [Mean curvature flow](https://en.wikipedia.org/wiki/Mean_curvature_flow). It says: “For manifolds embedded in a Kähler–Einstein manifold, if the surface is a Lagrangian submanifold, the mean curvature flow is of Lagrangian type, so the surface evolves within the class of Lagrangian submanifolds.”

**Sources:**

- K. Smoczyk, A canonical way to deform a Lagrangian submanifold, arXiv:dg-ga/9605005 (1996)

### Taking a supremum over centers and scales makes Colding–Minicozzi entropy monotone

**Remember:** Defining entropy λ(M) as sup of Gaussian area over all centers and scales makes λ monotone under mean curvature flow.

*True by definition.* Rank \#10186. MSC 53E10 (Flows related to mean curvature), 49Q20. arXiv math.DG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The Gaussian area of a k-dimensional submanifold M of ℝᴺ at center x₀ and scale t₀ &gt; 0 is (4πt₀)⁻ᵏᐟ² ∫ exp(−\|x − x₀\|²/4t₀) over M. The Colding–Minicozzi entropy λ(M) is the supremum of these over all centers and scales. It is a supremum of the quantities in Huisken's monotonicity formula.

**Problem.** Entropy is unchanged by translations and dilations, and it does not increase along mean curvature flow. So every tangent flow at a singularity is a self-shrinker whose entropy is at most that of the initial surface.

**How the definition helps.** A single Gaussian area depends on a chosen center and scale, but the supremum does not, so translations and dilations leave it unchanged (our own). Each Gaussian area is nonincreasing along the flow by Huisken's formula, where all the work lies, so the supremum is too (our own). Tangent flows are self-shrinkers by Huisken's formula, and entropy cannot jump up in such limits (our own).

**Paper or page:** [Curvature-Torsion Entropy for Twisted Curves under Curve Shortening Flow](https://arxiv.org/abs/2305.07171). It says: “Suppose that γ is a smooth curve whose entropy λ(γ)=sup<sub>x₀ ∈ ℝⁿ, t₀&gt;0</sub>(4πt₀)<sup>−1/2</sup> ∫<sub>γₜ</sub> e<sup>−\|x−x₀\|²/4t₀</sup> dμ satisfies λ(γ) ≤ 2”

**Sources:**

- [T. H. Colding and W. P. Minicozzi II, Generic mean curvature flow I; generic singularities, Ann. of Math. 175 (2012) 755–833](https://doi.org/10.4007/annals.2012.175.2.7)

### Hamilton's convex-set maximum principle reduces curvature preservation to an ODE

**Remember:** Diffusion stays inside invariant convex curvature cones, reducing Ricci flow curvature preservation to an ODE.

*Makes the theorem clean to state or prove.* Rank \#11134. MSC 53E20 (Ricci flows), 35B50, 53C21. arXiv math.DG, math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Under Ricci flow the curvature operator Rm evolves by a heat equation with a reaction term Q(Rm), a quadratic expression without derivatives. A curvature condition is a closed convex set of curvature operators that is invariant under rotations of the tangent space. The ODE dRm/dt = Q(Rm) preserves the condition if its solutions that start in the set stay in the set.

**Problem.** On a closed manifold, Ricci flow preserves nonnegative curvature operator in every dimension, and nonnegative Ricci curvature in dimension three.

**How the definition helps.** Hamilton's maximum principle says that Ricci flow on a closed manifold preserves every curvature condition that the ODE preserves. The reason is that diffusion only averages the curvature, and averages cannot leave a convex set (our own). So the proof is a finite-dimensional algebra check that Q points into the set at its boundary (our own). For nonnegative curvature operator, Q(Rm) = Rm² + Rm\#, and on a null eigenvector of Rm the first term vanishes and the second is nonnegative (our own).

**Wikipedia:** [Ricci flow](https://en.wikipedia.org/wiki/Ricci_flow). It says: “Hamilton (1986) found a novel formulation of the maximum principle in terms of trapping by convex sets”

**Sources:**

- [R. S. Hamilton, Four-manifolds with positive curvature operator, J. Differential Geom. 24 (1986) 153–179](https://doi.org/10.4310/jdg/1214440433)

### Calabi flow seeks extremal Kähler metrics by fourth-order scalar-curvature flow

**Remember:** Evolving ∂g<sub>αβ̄</sub>/∂t = ∂²R<sub>g</sub> / ∂z<sup>α</sup> ∂z̄<sup>β</sup> fixes the Kähler class while decreasing the L² Calabi energy ∫ R² monotonically.

*True by definition.* Rank \#11610. MSC 53E40 (Higher-order geometric flows), 53E30. arXiv math.DG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The Calabi flow on a compact Kähler manifold deforms a metric inside a fixed Kähler class by ∂g<sub>αβ̄</sub>/∂t = ∂²R<sub>g</sub> / (∂z<sup>α</sup> ∂z̄<sup>β</sup>), the fourth-order gradient flow of the Calabi functional ∫ R<sub>g</sub>² dV.

**Problem.** Calabi flow decreases the Calabi energy and Mabuchi K-energy monotonically while preserving the Kähler class, converging to constant-scalar-curvature metrics on Riemann surfaces (Chruściel) and seeking extremal Kähler metrics in higher dimensions.

**How the definition helps.** Taking the complex Hessian ∂∂̄R<sub>g</sub> keeps the cohomology class \[ω\] unchanged and ensures stationary points are precisely extremal metrics where grad<sup>1,0</sup>R<sub>g</sub> is holomorphic (our own). Because fourth-order flows lack a scalar maximum principle, global existence in complex dimension ≥ 2 remains a major frontier.

**Wikipedia:** [Calabi flow](https://en.wikipedia.org/wiki/Calabi_flow). It says: “Given a Kähler manifold M, the Calabi flow is given by ∂g<sub>αβ̄</sub>/∂t = ∂²R<sub>g</sub> / (∂z<sup>α</sup> ∂z̄<sup>β</sup>) ... This is a fourth-order geometric flow ... It is the gradient flow of the Calabi functional; extremal Kähler metrics are the critical points of the Calabi functional.”

**Sources:**

- E. Calabi, Extremal Kähler metrics, Ann. of Math. Stud. 102 (1982) 259–290

### Willmore flow relaxes closed surfaces by fourth-order L²-gradient of bending energy

**Remember:** Moving surfaces along the negative L²-gradient of ∫ H² dA converges smoothly to round spheres below energy 8π.

*True by definition.* Rank \#12640. MSC 53E40 (Higher-order geometric flows), 53C42. arXiv math.DG, math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The Willmore flow is the fourth-order geometric evolution equation given by the negative L²-gradient flow of the Willmore bending energy W(Σ) = ∫\_Σ H² dA, evolving with normal speed −Δ\_Σ H − 2H(H² − K).

**Problem.** By the Kuwert–Schätzle theorem, any embedded sphere in ℝ³ with initial Willmore energy strictly below 8π flows smoothly under Willmore flow for all time and converges exponentially to a round sphere.

**How the definition helps.** Casting the flow as the L²-gradient of the Möbius-invariant energy W guarantees monotone decay of W(Σ<sub>t</sub>), while staying below the 8π Li–Yau multiplicity-two threshold rules out self-intersections and concentration bubbles (our own). Controlling higher derivatives without a maximum principle requires integral energy-concentration estimates.

**Wikipedia:** [Willmore energy](https://en.wikipedia.org/wiki/Willmore_energy). It says: “One can find (local) minima for the Willmore energy by gradient descent, which in this context is called Willmore flow. ... The Willmore flow is the geometric flow corresponding to the Willmore energy; it is an L²-gradient flow.”

**Sources:**

- E. Kuwert and R. Schätzle, Removability of point singularities of Willmore surfaces, Ann. of Math. 160 (2004) 315–357

### Level-set viscosity solutions extend mean curvature flow past singularities

**Remember:** Evolving hypersurfaces as zero sets of a viscosity PDE uniquely continues mean curvature flow past singularities.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12799. MSC 53E10 (Flows related to mean curvature), 35D40. arXiv math.AP, math.DG. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** Take any continuous function u₀ with zero set Γ₀, and let u be the viscosity solution of uₜ = \|∇u\| div(∇u/\|∇u\|) from u₀. A viscosity solution is a weak solution, defined by comparison with smooth test functions. The level-set flow of Γ₀ is the family of zero sets of u(·, t).

**Problem.** Every compact set in ℝⁿ⁺¹ has a level-set flow that exists for all time, is unique, and does not depend on the choice of u₀. It agrees with the smooth mean curvature flow for as long as the smooth flow exists (Evans–Spruck; Chen–Giga–Goto).

**How the definition helps.** Viscosity solutions give existence, uniqueness and a comparison principle for this degenerate equation, so the flow continues past singularities (our own). The equation is geometric: if u solves it, so does φ(u) for every increasing function φ. So two choices of u₀ with the same zero set give the same zero sets later, by comparison (our own). The price is fattening: for some initial sets, the zero set later has interior points (our own).

**Paper or page:** [Mean Curvature Flow from Conical Singularities](https://arxiv.org/abs/2312.00759). It says: “Suppose that F is a closed subset of ℝⁿ⁺¹, and let ℳ ⊂ ℝⁿ⁺¹ × ℝ⁺ be its level set flow.”

**Sources:**

- [L. C. Evans and J. Spruck, Motion of level sets by mean curvature. I, J. Differential Geom. 33 (1991) 635–681](https://doi.org/10.4310/jdg/1214446559)

### Type I curvature bounds make Ricci flow blow-ups shrinking solitons

**Remember:** The Type I bound \|Rm\| ≤ C/(T−t) keeps rescaled curvature bounded, forcing blow-ups to be shrinking solitons.

*Makes the theorem clean to state or prove.* Rank \#12932. MSC 53E20 (Ricci flows), 53C25. arXiv math.DG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A finite-time singularity at time T of a Ricci flow is of Type I if \|Rm\| ≤ C/(T − t) for some constant C. A gradient shrinking Ricci soliton is a metric with Ric + Hess f = λg for some λ &gt; 0. Under Ricci flow it moves only by shrinking and diffeomorphisms.

**Problem.** At a Type I singularity, parabolic rescalings around a singular point subconverge to a nonflat gradient shrinking Ricci soliton (Naber; Enders–Müller–Topping).

**How the definition helps.** The Type I bound is exactly what keeps curvature bounded after rescaling by 1/(T − t), and Perelman's noncollapsing then gives a limit (our own). Perelman's reduced volume is monotone and invariant under rescaling, so in the limit it is constant (our own). Constant reduced volume holds only on gradient shrinking solitons, which identifies the limit (our own).

**Wikipedia:** [Ricci flow](https://en.wikipedia.org/wiki/Ricci_flow). It says: “It is known that the blow-up limits of Type I singularities are gradient shrinking Ricci solitons.”

**Sources:**

- [J. Enders, R. Müller and P. M. Topping, On Type-I singularities in Ricci flow, Comm. Anal. Geom. 19 (2011) 905–922](https://doi.org/10.4310/cag.2011.v19.n5.a4)
- [A. Naber, Noncompact shrinking four solitons with nonnegative curvature, J. Reine Angew. Math. 645 (2010) 125–153](https://doi.org/10.1515/crelle.2010.062)
