### Playfair's axiom makes parallelism an equivalence relation

**Remember:** Requiring a unique parallel through each off-line point makes parallelism transitive and adds points at infinity.

*True by definition.* Rank \#3926. MSC 51A15 (Linear incidence geometric structures with parallelism), 51A05. arXiv math.MG. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An affine plane is a system of points and lines where every two distinct points lie on one line, four points have no three collinear, and Playfair's axiom holds: through any point off a line there is a unique disjoint line. Two lines are parallel if they are equal or disjoint.

**Problem.** In any affine plane, parallelism is an equivalence relation on lines, and adjoining one point at infinity per parallel class completes the plane to a projective plane.

**How the definition helps.** If lines a and b are both parallel to c and met at a point P, then P would lie on two distinct parallels to c, contradicting Playfair's axiom (our own). So parallelism partitions lines into equivalence classes of directions (our own). Adding one ideal point per class makes parallel lines meet once while preserving all existing incidences (our own).

**Wikipedia:** [Affine plane (incidence geometry)](https://en.wikipedia.org/wiki/Affine_plane_%28incidence_geometry%29). It says: “Parallelism is an equivalence relation on the lines of an affine plane.”

**Sources:**

- D. R. Hughes and F. C. Piper, Projective Planes (1973)
- H. S. M. Coxeter, Introduction to Geometry (1961)

### Circle inversion preserves unsigned angles

**Remember:** Inversion x ↦ x/‖x‖² has derivative equal to a scaled reflection, keeping every unsigned angle unchanged.

*True by definition.* Rank \#7001. MSC 51B10 (Möbius geometries). arXiv math.MG. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Inversion in the unit circle sends each nonzero point x of the plane to x/‖x‖², the point on the same ray at the reciprocal distance.

**Problem.** When two differentiable plane curves meet away from the origin with nonzero velocities, inversion preserves their unsigned angle and reverses their oriented angle.

**How the definition helps.** The derivative of inversion at x reverses the radial direction, keeps the perpendicular direction, and scales both by 1/‖x‖² (our own). So the derivative is a reflection times a positive scalar, which keeps the size of every angle and reverses its orientation (our own). The derivative carries the velocities of the two curves to the velocities of their images (our own).

**Wikipedia:** [Inversive geometry](https://en.wikipedia.org/wiki/Inversive_geometry). It says: “The circle inversion map is anticonformal, which means that at every point it preserves angles and reverses orientation”

**Sources:** none listed.

### PG(2, 2)'s seven points and seven lines form the smallest projective plane

**Remember:** Seven nonzero vectors of 𝔽₂³ give PG(2, 2), the minimal projective plane realizing PSL(2, 7) and octonion products.

*True by definition.* Rank \#3969. MSC 51E15 (Finite affine and projective planes (geometric aspects)), 51A05. arXiv math.CO, math.GR. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Fano plane PG(2, 2) is the projective plane over the two-element field 𝔽₂, consisting of 7 points and 7 lines with 3 points on every line and 3 lines through every point.

**Problem.** The Fano plane is the unique smallest projective plane (and smallest non-trivial Steiner triple system S(2, 3, 7)), its collineation group is the simple group GL(3, 2) ≅ PSL(2, 7) of order 168, and orienting its lines encodes octonion multiplication.

**How the definition helps.** Requiring at least 3 points per line (order q ≥ 2) forces at least q² + q + 1 = 7 points, which PG(2, 2) attains uniquely (our own). Because every complete quadrangle has collinear diagonal points in char 2, the Fano plane also provides the canonical forbidden subplane of Fano's axiom (our own).

**Wikipedia:** [Fano plane](https://en.wikipedia.org/wiki/Fano_plane). It says: “In finite geometry, the Fano plane (named after Gino Fano) is a finite projective plane with the smallest possible number of points and lines: 7 points and 7 lines, with 3 points on every line and 3 lines through every point.”

**Sources:**

- J. W. P. Hirschfeld, Projective Geometries over Finite Fields (2nd ed., 1998)

### Stripping geometry down to a point-block flag relation defines incidence structures

**Remember:** Keeping only points P, blocks B, and flags I ⊆ P × B makes duality a transpose and proves incidence theorems once.

*True by definition.* Rank \#8059. MSC 51E30 (Other finite incidence structures (geometric aspects)), 51A05, 05B30. arXiv math.CO, math.MG. Level 1: early undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** An incidence structure is a triple (P, B, I) of a point set P, a block set B, and an incidence relation I ⊆ P × B whose pairs are called flags.

**Problem.** Every theorem proved purely from an incidence structure (P, B, I) remains valid in every enriched metric, ordered, or topological geometry—and its dual holds automatically in (B, P, I⁻¹).

**How the definition helps.** By discarding length, angle, and betweenness, incidence becomes a bare bipartite graph or 0-1 matrix M where swapping points and blocks is literally matrix transposition Mᵀ (our own). Double counting flags ∑<sub>p</sub> r<sub>p</sub> = \|I\| = ∑<sub>b</sub> k<sub>b</sub> then becomes the universal first lemma of finite geometry (our own).

**Wikipedia:** [Incidence structure](https://en.wikipedia.org/wiki/Incidence_structure). It says: “In mathematics, an incidence structure is an abstract system consisting of two types of objects and a single relationship between these types of objects. ... Incidence structures are most often considered in the geometrical context where they are abstracted from, and hence generalize, planes (such as affine, projective, and Möbius planes)”

**Sources:**

- P. Dembowski, Finite Geometries (1968), Ch. 1

### Polarization makes every Euclidean isometry affine and orthogonal

**Remember:** Recovering u·v = ½(\|u\|² + \|v\|² − \|u − v\|²) from lengths forces origin-fixing isometries to be orthogonal.

*True by definition. Confidence: medium.* Rank \#4548. MSC 51F20 (Congruence and orthogonality in metric geometry), 20H15. arXiv math.GR, math.MG. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The dot product of two vectors u and v is defined from lengths by u·v = ½(\|u\|² + \|v\|² − \|u − v\|²). Here \|u\| is the distance from the origin to u. Expanding \|u − v\|² shows that the formula agrees with the coordinate dot product (our own).

**Problem.** Every distance-preserving map from a finite-dimensional Euclidean space to itself is an orthogonal linear map followed by a translation.

**How the definition helps.** The formula uses distances alone, so a distance-preserving map that fixes the origin preserves dot products (our own). Subtracting the image of the origin reduces every distance-preserving map to this case (our own). The map then sends the unit coordinate vectors to a perpendicular unit basis (our own). Dot products with that basis recover every coordinate, so the map is orthogonal and linear (our own).

**nLab:** [orthogonal group](https://ncatlab.org/nlab/show/orthogonal+group). It says: “This is isomorphic to the group of n × n orthogonal matrices.”

**Sources:** none listed.

### Parallel glides square to a translation of twice the distance

**Remember:** Requiring a glide vector parallel to its mirror stops cancellation, so its square doubles the translation.

*Rules out counterexamples.* Rank \#10246. MSC 51F15 (Reflection groups, reflection geometries). arXiv math.MG, math.GR. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A glide reflection reflects the plane across a line and then shifts it by a nonzero vector parallel to that line, the glide vector. The reflection leaves the glide vector unchanged.

**Problem.** A glide reflection squared is a translation by twice its glide vector. In particular, a glide reflection has infinite order.

**How the definition helps.** The reflection leaves the glide vector unchanged, so the second application does not undo the shift (our own). The square is therefore translation by twice the glide vector (our own). Even powers are nonzero translations and odd powers reverse orientation, so no positive power is the identity (our own). A perpendicular shift would instead reverse under the reflection and cancel (our own).

**Wikipedia:** [Glide reflection](https://en.wikipedia.org/wiki/Glide_reflection). It says: “two applications of the same glide reflection result in a double translation”

**Sources:** none listed.

### Hyperplane half-spaces turn linear inequalities into convex regions

**Remember:** Defining a half-space by a linear inequality a·x &gt; b makes half-spaces and all their intersections convex.

*True by definition.* Rank \#8096. MSC 51G05 (Ordered geometries (ordered incidence structures, etc.)), 52A20, 97H30. arXiv math.MG, math.OC. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An open (or closed) half-space in an n-dimensional affine space is one of the two sides cut out by a hyperplane, specified in coordinates by a strict (or weak) linear inequality a·x &gt; b (or a·x ≥ b).

**Problem.** Every half-space is convex, and any segment connecting points on opposite sides of a hyperplane intersects the hyperplane.

**How the definition helps.** Because a linear functional is affine along segments, a·((1−t)x + ty) = (1−t)(a·x) + t(a·y) stays above b whenever both endpoints do, proving convexity in one line (our own). When endpoints lie on opposite sides, linear interpolation hits b at a unique t ∈ (0, 1) (our own).

**Wikipedia:** [Half-space (geometry)](https://en.wikipedia.org/wiki/Half-space_%28geometry%29). It says: “the points that are not incident to the hyperplane are partitioned into two convex sets (i.e., half-spaces), such that any subspace connecting a point in one set to a point in the other must intersect the hyperplane.”

**Sources:**

- B. Grünbaum, Convex Polytopes (1967)

### Ternary cyclic order cuts into a linear order at any deleted point

**Remember:** Axiomatizing circular order by a ternary relation \[a, b, c\] makes deleting any element yield a strict total order.

*Makes the theorem clean to state or prove.* Rank \#11446. MSC 51G05 (Ordered geometries (ordered incidence structures, etc.)), 06A06. arXiv math.MG, math.CO. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A cyclic order on a set is a ternary relation \[a, b, c\] ('after a, one reaches b before c') that is cyclic, asymmetric, transitive, and connected on distinct triples.

**Problem.** For any fixed element p in a cyclically ordered set, defining b &lt; c iff \[p, b, c\] yields a strict linear order on the remaining elements, and every linear order closes up into a unique cyclic order.

**How the definition helps.** Fixing the first slot p immediately turns ternary asymmetry and transitivity into binary irreflexivity, asymmetry, and transitivity on the complement, with connectedness giving totality (our own). Conversely, wrapping a linear order around a circle requires checking cyclic shift invariance across the wrap-around cut (our own).

**Wikipedia:** [Cyclic order](https://en.wikipedia.org/wiki/Cyclic_order). It says: “a cyclic order is defined as a ternary relation \[a, b, c\], meaning "after a, one reaches b before c".”

**Sources:**

- E. V. Huntington, Sets of completely independent postulates for cyclic order (1916)

### A single line-of-sight vantage point makes every star domain contractible

**Remember:** Requiring segments inside S from just one vantage point s₀ immediately gives a straight-line contraction.

*True by definition.* Rank \#11788. MSC 51G05 (Ordered geometries (ordered incidence structures, etc.)), 52A05. arXiv math.MG. Level 1: early undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A subset S of ℝⁿ (or an ordered affine space) is a star domain (star-shaped set) if there exists a vantage point s₀ ∈ S such that for every s ∈ S, the entire line segment from s₀ to s lies in S.

**Problem.** Every star domain is path-connected and contractible (hence simply connected), and a set is convex iff it is star-shaped from every one of its points.

**How the definition helps.** The straight-line homotopy H(s, t) = (1 − t)s + t s₀ stays inside S by the defining line-of-sight condition, contracting S to the point s₀ without constructing paths (our own). Convexity is simply the special case where the kernel of vantage points equals all of S (our own).

**Wikipedia:** [Star domain](https://en.wikipedia.org/wiki/Star_domain). It says: “a set S in the Euclidean space ℝn is called a star domain (or star-convex set, star-shaped set or radially convex set) if there exists an origin point within set S (s0∈S) such that for all points within the set (s∈S), the line segment from s0 to s lies in S.”

**Sources:**

- F. A. Valentine, Convex Sets (1964)

### Glide reflections complete the fourfold classification of plane Euclidean motions

**Remember:** Combining a line reflection with a parallel shift captures every fixed-point-free indirect isometry of ℝ².

*Makes the theorem clean to state or prove.* Rank \#9634. MSC 51J05 (General theory of incidence groups), 51F15. arXiv math.MG. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A glide reflection in the Euclidean plane is the commuting composition of reflection across a straight line (the glide axis) and a translation parallel to that line.

**Problem.** Every Euclidean isometry of the plane is exactly one of four types: a translation, a rotation, a reflection, or a glide reflection (and every indirect isometry is a product of three reflections reducing to a glide reflection).

**How the definition helps.** Every indirect isometry reverses orientation and has determinant −1, so writing it as three line reflections and rotating two intersecting mirrors lets two perpendicular reflections cancel into a parallel shift along the third mirror (our own). Its square is simply twice the glide translation, recovering the axis cleanly (our own).

**Wikipedia:** [Glide reflection](https://en.wikipedia.org/wiki/Glide_reflection). It says: “a glide reflection or transflection is a geometric transformation that consists of a reflection across a hyperplane and a translation ("glide") in a direction parallel to that hyperplane, combined into a single transformation.”

**Sources:**

- H. S. M. Coxeter, Introduction to Geometry (1961)

### Defining angles by the dot product makes the law of cosines algebra

**Remember:** Defining cos θ = u·v/(\|u\|\|v\|) turns the law of cosines into expanding \|u − v\|² = \|u\|² + \|v\|² − 2u·v.

*True by definition.* Rank \#357. MSC 51M04 (Elementary problems in Euclidean geometries), 15A63. arXiv math.MG, math.HO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The angle between nonzero vectors u and v is the number θ in \[0,π\] with cos θ = u·v/(\|u\|\|v\|). Here u·v is the sum of the products of matching coordinates, and \|u\| = √(u·u). The Cauchy–Schwarz inequality puts this quotient in \[−1,1\], so θ exists.

**Problem.** In a triangle with sides a, b and c, let C be the angle between the sides of lengths a and b. Then c² = a² + b² − 2ab cos C.

**How the definition helps.** With side vectors u and v from the vertex of C, the third side is u − v, and expanding gives \|u − v\|² = \|u\|² + \|v\|² − 2u·v (our own). Substituting u·v = ab cos C gives the law (our own). That this angle matches the triangle’s angle is the geometric content of the definition (our own).

**Wikipedia:** [Dot product](https://en.wikipedia.org/wiki/Dot_product), [Law of cosines](https://en.wikipedia.org/wiki/Law_of_cosines). It says: “In such a presentation, the notions of length and angle are defined by means of the dot product.”

**Paper or page:** [Law of Cosines](https://proofwiki.org/wiki/Law_of_Cosines). It says: “Then: c² = a² + b² − 2 a b cos C”

**Sources:** none listed.

### Congruence by isometries preserves all geometric measurements

**Remember:** Defining congruence via a distance-preserving map preserves sides, angles, medians, and areas at once.

*True by definition.* Rank \#1566. MSC 51M05 (Euclidean geometries (general) and generalizations), 97G40. arXiv math.MG, math.HO. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Two labelled triangles are congruent if an isometry, a map of the plane that preserves all distances, takes each vertex to its matching vertex.

**Problem.** Congruent triangles have equal corresponding side lengths, median lengths, and angles. They also have equal perimeters and areas.

**How the definition helps.** An isometry preserves side lengths and hence perimeters, and it preserves midpoints, so it preserves median lengths (our own). Plane isometries are compositions of translations, rotations and reflections, each of which keeps angle sizes and areas (our own).

**Wikipedia:** [Congruence (geometry)](https://en.wikipedia.org/wiki/Congruence_%28geometry%29). It says: “In this sense, the sentence "two plane figures are congruent" implies that their corresponding characteristics are congruent (or equal) including not just their corresponding sides and angles, but also their corresponding diagonals, perimeters, and areas.”

**Sources:** none listed.

### Regularity and convexity leave exactly five Platonic solids

**Remember:** Equal regular faces and vertex counts force q(1 − 2/p) &lt; 2, leaving only five convex Platonic solids.

*Rules out counterexamples.* Rank \#1602. MSC 51M20 (Polyhedra and polytopes; regular figures, division of spaces), 52B15. arXiv math.MG. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A regular polyhedron is a convex solid whose faces are congruent regular polygons, with the same number of faces meeting at every vertex.

**Problem.** Up to similarity, there are exactly five regular polyhedra, the Platonic solids.

**How the definition helps.** Convexity forces the face angles at each vertex to sum to less than 2π (our own). If q regular p-gons meet at each vertex, then q(1 − 2/p)π &lt; 2π with p, q ≥ 3 leaves only (3,3), (3,4), (3,5), (4,3) and (5,3) (our own). The classical classification realizes each pair by one solid up to similarity (our own). Congruent faces exclude the square pyramid, and equal vertex counts exclude the triangular bipyramid.

**Wikipedia:** [Regular polyhedron](https://en.wikipedia.org/wiki/Regular_polyhedron). It says: “This definition rules out, for example, the square pyramid (since although all the faces are regular, the square base is not congruent to the triangular sides), or the shape formed by joining two tetrahedra together”

**Sources:** none listed.

### The signed power of a point unifies secants and chords

**Remember:** Defining a point's power as \|PO\|² − r² merges the chord, secant, and tangent theorems into one invariant.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10284. MSC 51M04 (Elementary problems in Euclidean geometries). arXiv math.MG. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a circle with center O and radius r, the power of P is Π(P) = \|PO\|² − r². It is positive outside, zero on the circle and negative inside.

**Problem.** Take any line through P that meets the circle at S₁ and S₂. Then \|PS₁\|·\|PS₂\| = \|Π(P)\|, so the product does not depend on the line.

**How the definition helps.** With M the midpoint of the chord, \|PS₁\|·\|PS₂\| = \|PM² − MS₁²\|, and Pythagoras gives PM² − MS₁² = PO² − r² (our own). So one number gives both the intersecting secants theorem and the intersecting chords theorem, with the tangent case S₁ = S₂. With signed distances along the line, both cases become PS₁ · PS₂ = Π(P) (our own remark).

**Wikipedia:** [Power of a point](https://en.wikipedia.org/wiki/Power_of_a_point). It says: “For the intersecting secants theorem and chord theorem the power of a point plays the role of an invariant”

**Sources:**

- [J. Steiner, Einige geometrische Betrachtungen, Journal für die reine und angewandte Mathematik 1 (1826), 161–184](https://doi.org/10.1515/crll.1826.1.161)
- [J. Steiner, Einige geometrische Betrachtungen, reprinted in Gesammelte Werke, vol. 1 (1881)](https://doi.org/10.1515/9783111506609.17)

### Signed lengths make the converse of Menelaus's theorem true

**Remember:** Signed ratios distinguish internal from external division, making the Menelaus product −1 an exact test.

*Makes the theorem clean to state or prove.* Rank \#11041. MSC 51M04 (Elementary problems in Euclidean geometries), 51A20. arXiv math.MG. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The signed length AB of a segment on a directed line is the coordinate of B minus the coordinate of A. So a ratio such as AF/FB is positive when F lies between A and B and negative when F lies outside.

**Problem.** Let D, E, F lie on the side lines BC, CA, AB of triangle ABC, away from the vertices. They are collinear if and only if (AF/FB)(BD/DC)(CE/EA) = −1, with signed lengths.

**How the definition helps.** A signed ratio AF/FB fixes the point F on line AB, but an unsigned ratio can fit one point inside the side and one outside (our own). If the line DE meets AB at F′, the direct theorem gives F′ the same signed ratio as F, so F′ = F (our own). With signed lengths the product is −1 exactly for collinear points, while Ceva’s theorem gives +1 for concurrent lines (our own comparison). Absolute values merge these two cases, so the unsigned converse fails.

**Wikipedia:** [Menelaus's theorem](https://en.wikipedia.org/wiki/Menelaus%27s_theorem). It says: “Note that the converse of the weaker, unsigned statement is not necessarily true.”

**Sources:**

- [J. Benítez, A unified proof of Ceva and Menelaus' theorems using projective geometry, Journal for Geometry and Graphics 11 (2007) 39–44](https://www.heldermann-verlag.de/jgg/jgg11/j11h1beni.pdf)

### Barycentric vertex weights make ratios cancel in Ceva's theorem

**Remember:** Writing an interior point as (aA + bB + cC)/(a + b + c) turns Ceva's product into (c/b)(a/c)(b/a) = 1.

*True by definition.* Rank \#11063. MSC 51M04 (Elementary problems in Euclidean geometries), 51N10. arXiv math.MG. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Give the vertices of a nondegenerate triangle ABC positive weights a, b, c. Their weighted average is the point P = (aA + bB + cC)/(a + b + c). Every interior point is such a weighted average, for weights unique up to scale.

**Problem.** Let L, M, N be points inside the sides BC, CA, AB of a triangle ABC. The lines AL, BM, CN meet at one point exactly when (BL/LC)(CM/MA)(AN/NB) = 1.

**How the definition helps.** The line from A through the weighted average P meets BC at the point L with BL/LC = c/b (our own). So the three ratios are c/b, a/c and b/a, and their product is one (our own). Conversely, two ratios fix the weights up to scale, and product one forces the third ratio to match (our own). So the third line passes through the same point (our own).

**Paper or page:** [Ceva's Theorem](https://proofwiki.org/wiki/Ceva's_Theorem). It says: “BL/LC × CM/MA × AN/NB = 1”

**Sources:** none listed.

### Circumcenter vectors fix Euler's 1:2 line ratio

**Remember:** Placing the origin at the circumcenter makes H = a + b + c the orthocenter and G = H/3 immediate.

*True by definition.* Rank \#11464. MSC 51M04 (Elementary problems in Euclidean geometries). arXiv math.MG. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The circumcenter of a triangle is the point equally far from its three vertices. With the origin there, the vertex vectors a, b, c have equal lengths.

**Problem.** In a nonequilateral triangle, the centroid is a third of the way from the circumcenter to the orthocenter, the point where the altitudes meet.

**How the definition helps.** The point h = a + b + c lies on every altitude, because h − a = b + c is perpendicular to b − c (our own). The perpendicularity holds because (b + c)·(b − c) = \|b\|² − \|c\|² = 0 (our own). So h is the orthocenter, and the centroid (a + b + c)/3 is h/3, a third of the way from the circumcenter (our own).

**Paper or page:** [Position of Centroid on Euler Line](https://proofwiki.org/wiki/Position_of_Centroid_on_Euler_Line). It says: “OG : GH = 1 : 2”

**Sources:** none listed.

### Equidistance defines perpendicular bisectors and yields the circumcenter

**Remember:** Defining a perpendicular bisector by PA = PB makes PA = PB = PC give the circumcenter in one line.

*True by definition.* Rank \#12398. MSC 51M04 (Elementary problems in Euclidean geometries). arXiv math.MG, math.HO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Define the perpendicular bisector of a segment AB as the set of points P with PA = PB. Subtracting the squared-distance equations in coordinates shows that this set is the line through the midpoint of AB at right angles to AB.

**Problem.** The perpendicular bisectors of the three sides of a nondegenerate triangle meet at one point. That point is the centre of a circle through the vertices.

**How the definition helps.** A point on the bisectors of AB and BC has PA = PB = PC, so it lies on the bisector of CA, and the circle centred there with radius PA passes through all three vertices. Two of the bisectors meet at exactly one point because the sides AB and BC are not parallel (our own).

**Wikipedia:** [Circumcircle](https://en.wikipedia.org/wiki/Circumcircle). It says: “Therefore any point which is simultaneously on two of the perpendicular bisectors must be equidistant from all three vertices.”

**Sources:** none listed.

### Simple polygons have exterior angle sum 2π and n − 2 triangles

**Remember:** Forbidding self-crossings makes a closed polygonal chain triangulate cleanly into n − 2 triangles.

*Rules out counterexamples. Confidence: medium.* Rank \#12712. MSC 51M20 (Polyhedra and polytopes; regular figures, division of spaces), 51M04. arXiv math.MG, cs.CG. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A simple polygon is a closed chain of finitely many line segments that does not cross or touch itself. So it is a Jordan curve made of segments, and it has one inside.

**Problem.** The signed exterior angles of a counterclockwise simple n-gon sum to 2π. Some n − 3 of its diagonals divide it into n − 2 triangles.

**How the definition helps.** A simple polygon with more than three sides has a diagonal that cuts off a triangle and leaves a smaller simple polygon (our own). Cutting off such triangles one at a time, as the two ears theorem allows, uses n − 3 diagonals and leaves n − 2 triangles. Their angles give interior angle sum (n − 2)π, so the signed exterior angles sum to 2π (our own). The pentagram crosses itself, and its signed turns sum to 4π in one orientation (our own).

**Wikipedia:** [Simple polygon](https://en.wikipedia.org/wiki/Simple_polygon). It says: “The sum of external angles of a simple polygon is 2π. Every simple polygon with n sides can be triangulated by n−3 of its diagonals”

**Sources:**

- [G. H. Meisters, Polygons have ears, American Mathematical Monthly 82 (1975) 648–651](https://doi.org/10.1080/00029890.1975.11993898)

### Stereographic projection pairs rational points on the circle with ℚ

**Remember:** Projecting (x, y) from (0, 1) to t = x/(1 − y) uses only rational algebra, pairing circle points with ℚ.

*True by definition.* Rank \#2531. MSC 51N20 (Euclidean analytic geometry). arXiv math.MG. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Stereographic projection sends each point of the unit circle other than (0, 1) to the horizontal axis, along the line through (0, 1). The point (x, y) goes to t = x/(1 − y), and t comes back to (2t/(1 + t²), (t² − 1)/(1 + t²)).

**Problem.** Stereographic projection is a bijection between the points of the unit circle with rational coordinates, other than (0, 1), and the rational numbers.

**How the definition helps.** Both formulas use only rational operations, so they take rational points to rational numbers and back (our own). Angle coordinates would instead need to know when sine and cosine are both rational.

**Wikipedia:** [Stereographic projection](https://en.wikipedia.org/wiki/Stereographic_projection). It says: “The rational points on a circle correspond, under stereographic projection, to the rational points of the line.”

**Sources:** none listed.

### Dandelin spheres turn cone slices into focal distance laws by equal tangents

**Remember:** Spheres tangent to both cone and cutting plane equate focal distances to cone rulings between tangent circles.

*True by definition.* Rank \#3163. MSC 51N05 (Descriptive geometry), 51N20. arXiv math.MG. Level 1: early undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The Dandelin spheres of a conic section are the one or two spheres inscribed inside a circular cone that are simultaneously tangent to the cone along a circle and tangent to the cutting plane at a point (a focus).

**Problem.** Every planar slice of a circular cone is an ellipse (constant sum of focal distances), hyperbola (constant difference), or parabola (equal distance to focus and directrix), unifying Greek solid slices with metric loci.

**How the definition helps.** For any point P on the conic, the segment from P to a sphere's plane tangency point F and the cone ruling from P to the sphere's circle of tangency are both tangents from P to the same sphere, hence equal in length (our own). Adding (or subtracting) the two ruling segments yields the constant distance between the two parallel circles on the cone (our own).

**Wikipedia:** [Dandelin spheres](https://en.wikipedia.org/wiki/Dandelin_spheres). It says: “the Dandelin spheres are one or two spheres that are tangent both to a plane and to a cone that intersects the plane. The intersection of the cone and the plane is a conic section, and the point at which either sphere touches the plane is a focus of the conic section”

**Sources:**

- G. P. Dandelin, Mémoire sur quelques propriétés remarquables de la focale parabolique (1822)

### Signed areas give the shoelace formula

**Remember:** Orienting triangle areas flips signs on reversed edges, so interior edges cancel in the shoelace sum.

*True by definition.* Rank \#4581. MSC 51N20 (Euclidean analytic geometry), 51M04, 97G30. arXiv math.MG, math.HO. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The signed area of a triangle with ordered vertices is its area with a sign. The sign is positive when the vertices run counterclockwise and negative when they run clockwise, and the signed area of collinear points is zero.

**Problem.** A simple polygon listed counterclockwise has area equal to the sum of signed triangle areas from the origin to each successive edge. Each term is half the determinant of the two endpoint vectors.

**How the definition helps.** Swapping two vertices flips the sign of a signed area, so an edge walked once each way contributes nothing (our own). For one counterclockwise triangle ABC and any origin O, the area equals \[OAB\] + \[OBC\] + \[OCA\], where \[OPQ\] is half the determinant of P and Q (our own). Adding this over a triangulation of the polygon cancels each interior edge, because its two neighbouring triangles traverse it in opposite directions (our own). Only the boundary edges remain (our own).

**Wikipedia:** [Shoelace formula](https://en.wikipedia.org/wiki/Shoelace_formula). It says: “The triangle formula sums up the oriented areas Aᵢ of triangles OPᵢPᵢ₊₁”

**Sources:** none listed.

### Affine maps defined by unit-sum weights preserve midpoints and centroids

**Remember:** Defining affine maps by f(∑wᵢPᵢ) = ∑wᵢf(Pᵢ) for ∑wᵢ = 1 makes midpoint and centroid preservation automatic.

*True by definition.* Rank \#4619. MSC 51N10 (Affine analytic geometry), 15A04. arXiv math.MG. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An affine map of real affine spaces is a map f with f(∑wᵢPᵢ) = ∑wᵢf(Pᵢ) whenever the weights wᵢ sum to 1, negative weights allowed. In coordinates these are exactly the maps x ↦ Ax + b.

**Problem.** Affine maps preserve midpoints and centroids, where a centroid is the average of the vertices.

**How the definition helps.** A midpoint has weights ½ and ½ and a centroid has equal weights, so f preserves both directly. The coordinate form follows since subtracting f(0) leaves a map that respects sums and scalar multiples, and conversely b enters a weighted combination once because the weights sum to 1 (our own).

**Wikipedia:** [Affine transformation](https://en.wikipedia.org/wiki/Affine_transformation). It says: “In other words, f preserves barycenters.”

**Sources:** none listed.

### Paired orthographic plan and elevation views solve 3D geometry in the plane

**Remember:** Folding plan and elevation onto one sheet encodes every 3D point by aligned 2D pairs for planar constructions.

*Makes the theorem clean to state or prove.* Rank \#10316. MSC 51N05 (Descriptive geometry). arXiv math.MG. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Multiview orthographic projection (Monge's method) represents every point (x, y, z) ∈ ℝ³ by its orthogonal projections onto perpendicular horizontal (plan) and vertical (elevation) planes, then unfolds those planes onto a single drawing sheet along their hinge line.

**Problem.** Every 3D point, line, and plane is uniquely determined by its aligned plan and elevation views, reducing 3D incidence, true lengths, and dihedral angles to 2D ruler-and-compass constructions.

**How the definition helps.** Because the plan records (x, y) and the elevation records (x, z) along the same projector line perpendicular to the fold, no coordinate is lost when flattening ℝ³ into ℝ² (our own). Rotating auxiliary projection planes parallel to a segment or face then reveals its true length or angle directly in the drawing (our own).

**Wikipedia:** [Multiview orthographic projection](https://en.wikipedia.org/wiki/Multiview_orthographic_projection). It says: “a multiview projection is a technique of illustration by which a standardized series of orthographic two-dimensional pictures are constructed to represent the form of a three-dimensional object.”

**Sources:**

- G. Monge, Géométrie descriptive (1799)

### Focus-directrix equidistance explains parabolic reflection

**Remember:** Equidistance from focus F and directrix makes the bisector of FH tangent, reflecting axial rays to F.

*Makes the theorem clean to state or prove.* Rank \#12043. MSC 51N20 (Euclidean analytic geometry). arXiv math.MG. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A parabola is the set of points equally distant from a focus F and a line, the directrix, that does not pass through F.

**Problem.** A ray travelling parallel to the axis toward a parabola from its open side reflects through the focus.

**How the definition helps.** A parabola point P with foot H on the directrix has PF = PH, so P lies on the perpendicular bisector of FH (our own). Every other parabola point is closer to F than to H, so this bisector touches the parabola only at P and is its tangent (our own). Reflection in it swaps the directions toward H and toward F, so a ray arriving parallel to the axis leaves through the focus (our own).

**Paper or page:** [Focal Property of Parabola](https://proofwiki.org/wiki/Focal_Property_of_Parabola). It says: “The tangent to 𝒦 at P bisects the angle between the straight line PF and the straight line through P perpendicular to D.”

**Sources:** none listed.

### Unequal distance ratios PA = k·PB give Apollonius circles

**Remember:** Requiring k ≠ 1 in PA = k·PB keeps quadratic terms nonzero, producing a circle instead of a bisector line.

*Rules out counterexamples.* Rank \#13193. MSC 51N20 (Euclidean analytic geometry). arXiv math.MG. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An Apollonius circle is the set of points P with PA = k·PB, for two distinct fixed points A and B and a fixed positive ratio k ≠ 1. The ratio must differ from one, because equal distances give the perpendicular bisector, a line (our own).

**Problem.** In the Euclidean plane, take distinct points A and B and a positive number k ≠ 1. The points P satisfying PA = k·PB form a circle.

**How the definition helps.** Squaring PA² = k²·PB² leaves the squared terms with coefficient 1 − k², which is nonzero, so dividing by it and completing the square gives a circle (our own). Its radius is k·AB/\|1 − k²\|, which is positive (our own). At k = 1 the squared terms cancel and only the perpendicular bisector of AB remains (our own).

**Wikipedia:** [Circles of Apollonius](https://en.wikipedia.org/wiki/Circles_of_Apollonius). It says: “a circle could be defined as the set of points P that have a given ratio of distances”

**Sources:** none listed.

### Symmetric projective axioms make point-line duality a theorem

**Remember:** Two points fix a line and two lines fix a point: symmetric axioms dualize every projective proof for free.

*True by definition.* Rank \#655. MSC 51A05 (General theory of linear incidence geometry and projective geometries), 51A10. arXiv math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A projective plane is a set of points and a set of lines with three axioms. Every two distinct points lie on exactly one line, and every two distinct lines meet in exactly one point. Also, some four points have no three on one line.

**Problem.** If an incidence statement holds in every projective plane, its dual also holds in every projective plane. The dual exchanges points with lines and reverses incidence.

**How the definition helps.** Exchanging points and lines turns the first two axioms into each other, so the dual of a projective plane is again a projective plane. A proof then dualizes step by step. The one check is that the dual of the four-point axiom, four lines with no three through one point, is a theorem.

**Wikipedia:** [Projective plane](https://en.wikipedia.org/wiki/Projective_plane). It says: “Thus any two distinct lines in a projective plane intersect at exactly one point.”

**Sources:** none listed.

### Dimension ≥ 3 makes every projective space automatically Desarguesian

**Remember:** With Veblen–Young axioms in dimension ≥ 3, lifting triangles out of the plane forces Desargues and a division ring.

*True by definition.* Rank \#843. MSC 51A05 (General theory of linear incidence geometry and projective geometries), 51A30. arXiv math.MG. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A Veblen–Young projective space is a point-line system where two points lie on a unique line, every line has at least three points, and any line meeting two sides of a triangle meets the third.

**Problem.** Veblen–Young theorem: every projective space of dimension at least 3 is Desarguesian and isomorphic to the subspace lattice of a vector space over a unique division ring.

**How the definition helps.** In dimension ≥ 3, two perspective triangles can be lifted to two planes meeting along a single line, where the three side intersections automatically lie on that intersection line — proving Desargues's theorem for free (our own). Desargues then builds addition and multiplication of coordinates into a division ring, whereas dimension 2 allows wild non-Desarguesian planes (our own).

**Wikipedia:** [Veblen–Young theorem](https://en.wikipedia.org/wiki/Veblen%E2%80%93Young_theorem). It says: “a projective space of dimension at least 3 can be constructed as the projective space associated to a vector space over a division ring”

**Sources:**

- O. Veblen and J. W. Young, Projective Geometry, Vol. 1 (1910)
- A. Beutelspacher and U. Rosenbaum, Projective Geometry: From Foundations to Applications (1998)

### Semilinear twists capture every collineation in dimension ≥ 2

**Remember:** Allowing a field automorphism θ in T(λv) = θ(λ)T(v) captures every projective collineation in dim ≥ 2.

*Makes the theorem clean to state or prove.* Rank \#1766. MSC 51A10 (Homomorphism, automorphism and dualities in linear incidence geometry), 51A05. arXiv math.MG, math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A semilinear map T : V → W over a field or division ring K is an additive map satisfying T(λv) = θ(λ)T(v) for a fixed automorphism θ of K. Invertible semilinear maps form the general semilinear group ΓL(V).

**Problem.** By the fundamental theorem of projective geometry, every collineation between projective spaces PG(V) and PG(W) of dimension at least 2 is induced by an invertible semilinear map.

**How the definition helps.** Pure linear maps miss Frobenius twists and complex conjugation, which still preserve all subspaces (our own). Adding one field automorphism θ enlarges GL(V) to ΓL(V), the exact algebraic counterpart of incidence-preserving bijections. Reconstructing θ and proving additivity from collinearity carries the proof via cross-ratios and Pappus/Desargues coordinates (our own).

**Wikipedia:** [Semilinear map](https://en.wikipedia.org/wiki/Semilinear_map). It says: “In linear algebra, particularly projective geometry, a semilinear map between vector spaces V and W over a field K is a function that is a linear map "up to a twist", hence semi-linear, where "twist" means "field automorphism of K".”

**Sources:**

- E. Artin, Geometric Algebra (1957), Ch. II

### Modding out nonzero scalars turns GL(V) into the projective group PGL(V)

**Remember:** Quotienting GL(V) by its scalar center Z(V) makes PGL(V) act faithfully on projective space P(V).

*True by definition.* Rank \#2716. MSC 51A10 (Homomorphism, automorphism and dualities in linear incidence geometry), 51A05, 20H30. arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The projective linear group PGL(V) is the quotient GL(V) / Z(V), where Z(V) is the subgroup of nonzero scalar transformations of V. Analogously, PSL(V) = SL(V) / SZ(V) quotients out unit-determinant scalars.

**Problem.** The natural action of PGL(V) on the projective space P(V) is faithful, and PSL(n, K) is a simple group for every n ≥ 2 except PSL(2, 2) and PSL(2, 3).

**How the definition helps.** A linear map fixes every 1-dimensional subspace iff it is a nonzero scalar multiple of the identity, so Z(V) is precisely the kernel of GL(V) acting on P(V). Dividing out Z(V) makes the action faithful by definition, while proving simplicity of PSL(n, K) relies on transvections generating SL(V) and Iwasawa's lemma (our own).

**Wikipedia:** [Projective linear group](https://en.wikipedia.org/wiki/Projective_linear_group). It says: “Explicitly, the projective linear group is the quotient group PGL(V) = GL(V) / Z(V) where GL(V) is the general linear group of V and Z(V) is the subgroup of all nonzero scalar transformations of V; these are quotiented out because they act trivially on the projective space and they form the kernel of the action”

**Sources:**

- E. Artin, Geometric Algebra (1957), Ch. IV

### Points at infinity remove all parallel exceptions in Desargues's theorem

**Remember:** Completing the plane with one line at infinity ensures every pair of sides meets, unifying Desargues's cases.

*Makes the theorem clean to state or prove.* Rank \#3333. MSC 51A05 (General theory of linear incidence geometry and projective geometries), 51A20, 51N15. arXiv math.MG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The real projective plane is the Euclidean plane with one extra point for each direction of parallel lines, where all lines of that direction meet. The extra points form one new line, the line at infinity, so any two distinct lines meet in exactly one point.

**Problem.** Take two nondegenerate triangles in the real projective plane with six distinct vertices and distinct corresponding sides. If their three corresponding vertex joins are concurrent, the three corresponding side intersections are collinear.

**How the definition helps.** Every two distinct lines meet, so the three side intersections always exist and one statement covers every case (our own). If two corresponding sides are parallel, they meet at their shared direction point on the line at infinity.

**Wikipedia:** [Desargues's theorem](https://en.wikipedia.org/wiki/Desargues%27s_theorem). It says: “Commonly, to remove these exceptions, mathematicians "complete" the Euclidean plane by adding points at infinity, following Jean-Victor Poncelet.”

**Sources:** none listed.

### Pappus's hexagon axiom characterizes projective planes over fields

**Remember:** Pappus's collinearity of opposite hexagon meets holds iff the coordinate division ring is a commutative field.

*True by definition.* Rank \#3369. MSC 51A30 (Desarguesian and Pappian geometries), 51A20. arXiv math.MG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A projective plane is Pappian if whenever A, B, C lie on one line and a, b, c on another, the three intersections Ab ∩ aB, Ac ∩ aC, and Bc ∩ bC are collinear.

**Problem.** A projective plane over a division ring D satisfies Pappus's theorem if and only if D is commutative (a field); moreover, by Hessenberg's theorem, every Pappian plane is automatically Desarguesian.

**How the definition helps.** In coordinates, the collinearity of the three Pappus intersections translates directly into ab = ba for arbitrary ring elements a and b (our own). Thus one incidence configuration isolates commutativity of coordinates, separating field planes from skew-field planes such as the quaternionic projective plane (our own).

**Wikipedia:** [Pappus's hexagon theorem](https://en.wikipedia.org/wiki/Pappus%27s_hexagon_theorem). It says: “It holds in a projective plane over any field, but fails for projective planes over any noncommutative division ring.”

**Sources:**

- G. Hessenberg, Beweis des Desarguesschen Satzes aus dem Pascalschen, Math. Ann. 61 (1905) 161–172
- R. Hartshorne, Foundations of Projective Geometry (1967)

### In the projective plane, Pascal's theorem needs no special cases

**Remember:** Adjoining the line at infinity makes every pair of opposite hexagon sides meet, unifying Pascal's theorem.

*Makes the theorem clean to state or prove.* Rank \#4834. MSC 51A05 (General theory of linear incidence geometry and projective geometries), 51A20, 14H50. arXiv math.MG, math.AG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The real projective plane is the Euclidean plane with one extra point for each direction of parallel lines, where all lines of that direction meet. The extra points form one new line, the line at infinity, so any two distinct lines meet in exactly one point.

**Problem.** Join six distinct points on a nondegenerate conic in the real projective plane in cyclic sequence to form a hexagon. The intersections of the three pairs of opposite sides lie on one line, the Pascal line.

**How the definition helps.** In the projective plane opposite sides always meet, so one statement covers every case. In the Euclidean plane, a parallel pair of opposite sides would need a separate statement that the Pascal line is parallel to them.

**Wikipedia:** [Pascal's theorem](https://en.wikipedia.org/wiki/Pascal%27s_theorem). It says: “The most natural setting for Pascal's theorem is in a projective plane since any two lines meet and no exceptions need to be made for parallel lines.”

**Sources:** none listed.

### Defining affine space by a transitive translation vector space linearizes parallels

**Remember:** Equipping points with a sharply transitive vector space of translations turns affine geometry into linear algebra.

*True by definition.* Rank \#6264. MSC 51A15 (Linear incidence geometric structures with parallelism), 51A05. arXiv math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An affine space over a field K is a nonempty set of points A equipped with a free, transitive action of a K-vector space V of translations, so any two points p, q determine a unique displacement vector q − p ∈ V.

**Problem.** Every affine transformation of A decomposes uniquely as a translation composed with a linear map on V, and preserves parallelism and ratios along parallel lines.

**How the definition helps.** Making the translation group V part of the definition separates direction vectors from points, so choosing any basepoint turns A into V while intrinsic statements stay origin-free (our own). Proving that synthetic Desarguesian affine axioms recover this vector space of translations carries the classical work (our own).

**Wikipedia:** [Affine geometry](https://en.wikipedia.org/wiki/Affine_geometry). It says: “In this context an affine space is a set of points equipped with a set of transformations (that is bijective mappings), the translations, which forms a vector space (over a given field, commonly the real numbers)”

**Sources:**

- M. Berger, Geometry I (1987), Ch. 2

### Point and line duality turns Pascal into Brianchon

**Remember:** Projective duality swaps points with lines and conic tangents with dual points, turning Pascal into Brianchon.

*True by definition.* Rank \#6302. MSC 51A05 (General theory of linear incidence geometry and projective geometries), 51N15. arXiv math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Projective duality swaps points and lines: each line becomes a point, each point becomes a line, and lines through one point become points on one line. The tangent lines of a nondegenerate conic become the points of another conic, its dual.

**Problem.** Let the six sides of a real projective hexagon touch a nondegenerate conic at six distinct points. The three lines joining opposite vertices pass through one point.

**How the definition helps.** Under duality the six tangent sides become six points on the dual conic, an inscribed hexagon, so Pascal’s theorem applies (our own). Pascal puts the three meeting points of opposite sides on one line. Back in the original plane, those meeting points are the three diagonals, and their common line is a common point.

**Wikipedia:** [Brianchon's theorem](https://en.wikipedia.org/wiki/Brianchon%27s_theorem). It says: “The polar reciprocal and projective dual of this theorem give Pascal's theorem.”

**Sources:**

- [C.-J. Brianchon, Mémoire sur les lignes du second ordre (1817), § XXXVI.](https://www.e-rara.ch/zut/download/pdf/15345060)

### Involutory polarities define absolute points and von Staudt conics

**Remember:** An order-two duality S ↦ S⊥ makes self-conjugate points P ∈ P⊥ define conics and polarities synthetically.

*True by definition.* Rank \#7215. MSC 51A10 (Homomorphism, automorphism and dualities in linear incidence geometry), 51A50. arXiv math.MG. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A polarity of a projective space is an order-two inclusion-reversing bijection S ↦ S⊥ satisfying S⊥⊥ = S on subspaces. A point P is absolute if it lies on its own polar hyperplane P⊥.

**Problem.** In a Pappian projective plane of odd characteristic, the absolute points of a hyperbolic polarity form a nondegenerate conic, and every polarity of PG(n, K) arises from a reflexive sesquilinear form.

**How the definition helps.** Requiring the duality to be an involution makes the relation 'P lies on Q⊥' symmetric, so polarity behaves like orthogonality without needing a metric (our own). Classifying polarities via symmetric, alternating, or Hermitian forms transfers the work to Birkhoff–von Neumann's sesquilinear representation theorem (our own).

**Wikipedia:** [Duality (projective geometry)](https://en.wikipedia.org/wiki/Duality_%28projective_geometry%29). It says: “A duality that is an involution (has order two) is called a polarity.”

**Sources:**

- H. S. M. Coxeter, Projective Geometry (1964), Ch. 6

### Projective line pencils generate nondegenerate conics without coordinates

**Remember:** Intersecting corresponding lines of two non-perspective projective pencils defines conics even in char 2.

*True by definition.* Rank \#8278. MSC 51A20 (Configuration theorems in linear incidence geometry), 51A05. arXiv math.MG. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Steiner conic in a Pappian projective plane is the set of intersection points of corresponding lines under a projective, non-perspective bijection between the line pencils B(U) and B(V) at two distinct points U and V.

**Problem.** Over any field—including characteristic 2, where von Staudt's polarity definition fails—the Steiner conics are precisely the nondegenerate projective quadratic curves.

**How the definition helps.** Excluding perspectivities avoids degenerate unions of two lines while keeping the definition purely projective and invariant under collineations (our own). Verifying that the locus is independent of the chosen basepoints U, V and satisfies a quadratic equation uses Pappus's theorem and cross-ratio preservation (our own).

**Wikipedia:** [Steiner conic](https://en.wikipedia.org/wiki/Steiner_conic). It says: “Given two pencils B(U),B(V) of lines at two points U,V (all lines containing U and V resp.) and a projective but not perspective mapping π of B(U) onto B(V). Then the intersection points of corresponding lines form a non-degenerate projective conic section”

**Sources:**

- H. S. M. Coxeter, Projective Geometry (1964), Ch. 7

### Quadrangle construction makes collineations preserve harmonic quadruples

**Remember:** Defining harmonic quadruples purely by joins and meets of a quadrangle makes every collineation preserve them.

*True by definition.* Rank \#11918. MSC 51A20 (Configuration theorems in linear incidence geometry), 51A30, 51N15. arXiv math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Four distinct collinear points A, B, C, D of a projective plane form a harmonic quadruple when some quadrangle draws them. A quadrangle is four points with no three collinear, and its six joining lines form three opposite pairs. It draws them when one pair meets at A, another pair meets at B, and the third pair meets line AB at C and D.

**Problem.** Let the plane be a projective plane over a field of characteristic not two. Every collineation, a bijection of the plane that maps lines to lines, preserves harmonic quadruples.

**How the definition helps.** The definition uses only joins of points and meets of lines, which a collineation preserves (our own). So a collineation carries a quadrangle that draws four points to a quadrangle that draws their images (our own). That D does not depend on the chosen quadrangle follows from Desargues’s theorem. In coordinates, D is the fourth point with cross-ratio −1.

**Wikipedia:** [Projective harmonic conjugate](https://en.wikipedia.org/wiki/Projective_harmonic_conjugate). It says: “The point D does not depend on what point L is taken initially, nor upon what line through C is used to find M and N. This fact follows from Desargues theorem.”

**Sources:** none listed.

### Counting lines as circles removes all exceptions in inversion

**Remember:** Adding ∞ turns lines into circles through ∞, so inversions preserve generalized circles without exception.

*Makes the theorem clean to state or prove.* Rank \#5589. MSC 51B10 (Möbius geometries), 30C20. arXiv math.MG, math.CV. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Add one point at infinity to the plane and let every line pass through it. A generalised circle is a circle or a line in this extended plane, so a line counts as a circle through infinity.

**Problem.** Inversions and Möbius transformations map generalised circles to generalised circles. Any three distinct points lie on exactly one generalised circle.

**How the definition helps.** Counting lines as circles absorbs both exceptions: inversion sends some circles to lines, and three collinear points lie on a line but on no circle. Under stereographic projection all generalised circles become ordinary circles on the sphere.

**Wikipedia:** [Generalised circle](https://en.wikipedia.org/wiki/Generalised_circle). It says: “Given any three distinct points in the extended plane, there exists precisely one generalised circle passing through all three.”

**Sources:** none listed.

### Four points share a generalized circle iff their cross-ratio is real

**Remember:** Sending three points to 0, 1, ∞ maps their circle to ℝ ∪ {∞}, so the fourth lies on it iff cross-ratio is real.

*True by definition.* Rank \#6339. MSC 51B10 (Möbius geometries), 30C20. arXiv math.CV, math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A generalized circle on the Riemann sphere is a Möbius image of the extended real line ℝ ∪ {∞}; these are the circles and the lines with ∞ added. The cross-ratio of four distinct points is the image of the fourth under the Möbius map sending the first three to 0, 1 and ∞.

**Problem.** Four distinct points lie on a generalized circle exactly when their cross-ratio is real.

**How the definition helps.** The normalizing map sends the circle through the first three points onto ℝ ∪ {∞}, since a real Möbius map already sends three real points to 0, 1 and ∞, and the map is unique (our own). So the fourth point lies on that circle exactly when its image, which is not ∞, is real (our own).

**nLab:** [Moebius transformation](https://ncatlab.org/nlab/show/Moebius+transformation). It says: “it turns out that the cross-ratio of a 4-tuple is a real number if and only if the four points lie on a circle (or a line which is a circle passing through ∞).”

**Wikipedia:** [Cross-ratio](https://en.wikipedia.org/wiki/Cross-ratio). It says: “Being on a circle means the four points are the image of four real points under a Möbius transformation, and hence the cross ratio is a real number.”

**Sources:** none listed.

### Miquel's circle incidence characterizes classical ovoidal Möbius planes

**Remember:** Miquel's cyclic-quadrilateral incidence plays the role of Desargues, characterizing Möbius planes over fields.

*Makes the theorem clean to state or prove.* Rank \#7255. MSC 51B10 (Möbius geometries), 51B05. arXiv math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Miquel's configuration asserts that whenever six circles meet in the incidence pattern of the faces and vertices of a cube—equivalently, three circles pass through each vertex of a triangle and points on its adjacent sides—the remaining four intersection points are concyclic.

**Problem.** By the van der Waerden–Smid theorem, an abstract Möbius plane satisfies Miquel's theorem if and only if it is isomorphic to the classical Möbius plane over a quadratic field extension.

**How the definition helps.** In the Euclidean plane, cyclic-quadrilateral angle chasing proves Miquel's point exists in one line; inversely, taking Miquel's incidence as an axiom forces the derived affine planes to be Pappian and pins down the quadratic extension (our own). Thus Miquel is the exact nonlinear counterpart of Pappus's theorem (our own).

**Wikipedia:** [Miquel's theorem](https://en.wikipedia.org/wiki/Miquel%27s_theorem). It says: “Miquel's theorem states that these circles intersect in a single point M, called the Miquel point.”

**Sources:**

- B. L. van der Waerden and L. J. Smid, Eine Axiomatik der Kreisgeometrie und der Laguerregeometrie, Math. Ann. 110 (1935)

### Signed inverse radii turn four mutually tangent circles into one quadratic

**Remember:** Defining signed bend k = ±1/r with lines at k = 0 makes Descartes's (∑ kᵢ)² = 2 ∑ kᵢ² hold across all tangencies.

*Makes the theorem clean to state or prove.* Rank \#8924. MSC 51B10 (Möbius geometries), 51M04. arXiv math.MG. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The bend (signed curvature) of a circle of radius r is k = +1/r if it is externally tangent to the others, k = −1/r if it encloses them internally, and k = 0 if it degenerates to a straight line.

**Problem.** Descartes's theorem: the bends k₁, k₂, k₃, k₄ of any four mutually tangent generalized circles satisfy (k₁ + k₂ + k₃ + k₄)² = 2(k₁² + k₂² + k₃² + k₄²).

**How the definition helps.** Using signed inverse radius instead of unsigned radius removes every case split between internal tangency, external tangency, and tangent lines, and turns generating Apollonian packings into linear Vieta jumping k₄ + k₄′ = 2(k₁ + k₂ + k₃) (our own). The proof is an explicit quadratic-form identity in Lorentzian/inversive coordinates (our own).

**Wikipedia:** [Descartes's theorem](https://en.wikipedia.org/wiki/Descartes%27s_theorem). It says: “Special cases of the theorem apply when one or two of the circles is replaced by a straight line (with zero bend) or when the bends are integers or square numbers.”

**Sources:**

- J. C. Lagarias, C. L. Mallows, and A. R. Wilks, Beyond the Descartes circle theorem, Amer. Math. Monthly 109 (2002)

### Inverting two disjoint circles into concentric ones proves Steiner's porism

**Remember:** Circle inversion sends any two disjoint circles to concentric rings, turning Steiner's porism into rotation.

*Makes the theorem clean to state or prove.* Rank \#10460. MSC 51B10 (Möbius geometries), 51M04. arXiv math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Steiner chain is a cyclic sequence of n circles, each tangent to its two neighbors and to two fixed non-intersecting circles α and β.

**Problem.** Steiner's porism: if two non-intersecting circles admit one closed Steiner chain of n circles, then any circle tangent to both α and β starts a closed chain of n circles.

**How the definition helps.** Because circle inversion preserves generalized circles and tangency, inverting about a limiting point of the pencil of α and β maps α and β to concentric circles (our own). In the concentric frame all chain circles have equal radius and rotate freely, proving the porism immediately (our own).

**Wikipedia:** [Steiner chain](https://en.wikipedia.org/wiki/Steiner_chain). It says: “If at least one closed Steiner chain of n circles exists for two given circles α and β, then there is an infinite number of closed Steiner chains of n circles; and any circle tangent to α and β in the same way is a member of such a chain.”

**Sources:**

- H. S. M. Coxeter and S. L. Greitzer, Geometry Revisited (1967), Ch. 5

### Adjoining a nilpotent square ε² = 0 turns ring geometry into Laguerre line geometry

**Remember:** Truncating at ε² = 0 builds the simplest Artinian local ring, encoding infinitesimal neighbors and oriented lines.

*True by definition.* Rank \#7285. MSC 51C05 (Ring geometry (Hjelmslev, Barbilian, etc.)), 51B15. arXiv math.MG, math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The dual numbers are the 2-dimensional commutative ℝ-algebra ℝ\[ε\]/(ε²) of expressions a + bε with ε² = 0 and ε ≠ 0, forming an Artinian local ring with unique maximal ideal (ε).

**Problem.** The projective line P¹(ℝ\[ε\]) models the classical Laguerre plane (oriented lines and cycles), and its neighbor relation (difference in (ε)) models the canonical Hjelmslev/Klingenberg projection onto P¹(ℝ).

**How the definition helps.** Setting ε² = 0 creates nilpotent zero divisors that carry first-order infinitesimal offsets without altering the base real coordinate a (our own). Quotienting by (ε) immediately projects neighboring points to ordinary real projective points, turning ring homographies into axial geometry (our own).

**Wikipedia:** [Dual number](https://en.wikipedia.org/wiki/Dual_number). It says: “The dual numbers form a commutative algebra of dimension two over the reals, and also an Artinian local ring. They are one of the simplest examples of a ring that has nonzero nilpotent elements.”

**Sources:**

- W. Benz, Vorlesungen über Geometrie der Algebren (1973)

### Setting j² = 1 with j ≠ ±1 splits a quadratic ring into Minkowski plane geometry

**Remember:** Adjoining j² = 1 gives a split norm x² − y² whose zero divisors become the two null rulings of Minkowski geometry.

*True by definition.* Rank \#8951. MSC 51C05 (Ring geometry (Hjelmslev, Barbilian, etc.)), 51B20. arXiv math.MG, math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The split-complex (hyperbolic) numbers are the commutative ℝ-algebra D = ℝ\[j\]/(j² − 1) of elements z = x + yj with norm N(z) = zz\* = x² − y², isomorphic as a ring to ℝ × ℝ via x + yj ↦ (x − y, x + y).

**Problem.** The projective line P¹(D) over the split-complex numbers is isomorphic to P¹(ℝ) × P¹(ℝ) and models the classical Minkowski plane, with zero-divisor differences corresponding to the two parallelisms.

**How the definition helps.** Because D ≅ ℝ × ℝ splits into two idempotent factors, unimodular pairs in P¹(D) factor cleanly into independent pairs on two projective lines, while N(wz) = N(w)N(z) turns multiplication into Lorentz boosts (our own). Thus the algebra's zero divisors encode light-cone parallelism directly (our own).

**Wikipedia:** [Split-complex number](https://en.wikipedia.org/wiki/Split-complex_number). It says: “In algebra, a split-complex number (or hyperbolic number, also perplex number, double number) is based on a hyperbolic unit j satisfying j2=1, where j≠±1. ... Since j2=1, the product of a number z with its conjugate is N(z):=zz∗=x2−y2, an isotropic quadratic form.”

**Sources:**

- W. Benz, Vorlesungen über Geometrie der Algebren (1973)

### Odd-isometry axes make Hjelmslev's midpoint collinearity hold without parallels

**Remember:** Factoring plane isometries into reflections puts all segment midpoints PP′ on one axis, without needing parallels.

*Makes the theorem clean to state or prove.* Rank \#10491. MSC 51C05 (Ring geometry (Hjelmslev, Barbilian, etc.)), 51F05. arXiv math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Given an isometry mapping points P, Q, R, … of one line to points P′, Q′, R′, … of another, the Hjelmslev line is the locus of midpoints of the segments PP′, QQ′, RR′, ….

**Problem.** Hjelmslev's theorem: in any Euclidean or hyperbolic plane (without assuming the parallel postulate), the midpoints of PP′, QQ′, RR′, … are always collinear (or coincide).

**How the definition helps.** For any odd isometry (a reflection or glide reflection), the midpoint of every point and its image lies on the mirror axis automatically; for an even isometry, precomposing with reflection across line PQR makes it odd without moving P, Q, R (our own). Hjelmslev's parallel-free proof also laid the groundwork for his study of planes with neighboring points (our own).

**Wikipedia:** [Hjelmslev's theorem](https://en.wikipedia.org/wiki/Hjelmslev%27s_theorem). It says: “If the given isometry is odd, in which case it is necessarily either a reflection in a line or a glide-reflection (the product of three reflections in a line and two perpendiculars to it), then the statement is true of any points in the plane whatsoever”

**Sources:**

- J. Hjelmslev, Neue Begründung der ebenen Geometrie, Math. Ann. 64 (1907), 449–474

### Mac Lane–Steinitz exchange gives every closure basis the same size

**Remember:** Adding exchange to a closure operator forces all bases to share one size, unifying linear and affine dimension.

*True by definition.* Rank \#410. MSC 51D10 (Abstract geometries with exchange axiom), 51D20, 05B35. arXiv math.CO, math.MG. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A finite matroid (combinatorial geometry) is defined by a closure operator cl on subsets of E satisfying extensivity, monotonicity, idempotence, and the Mac Lane–Steinitz exchange property: if y ∈ cl(X ∪ {x}) \\ cl(X), then x ∈ cl(X ∪ {y}).

**Problem.** Every two bases (minimal spanning sets, or maximal independent sets) of a matroid have the same cardinality, defining a canonical rank function.

**How the definition helps.** The exchange property lets one swap elements of one basis into another one by one while keeping the set spanning, matching their sizes by induction (our own). Because linear span, affine hull, algebraic closure, and graph forests all obey this single axiom, one proof establishes well-defined dimension across linear algebra, projective geometry, and field theory simultaneously (our own).

**Wikipedia:** [Matroid](https://en.wikipedia.org/wiki/Matroid). It says: “It is a basic result of matroid theory, directly analogous to a similar theorem of bases in linear algebra, that any two bases of a matroid M have the same number of elements.”

**Sources:**

- H. Whitney, On the abstract properties of linear dependence, Amer. J. Math. 57 (1935) 509–533
- S. Mac Lane, Some interpretations of abstract linear dependence in terms of projective geometry, Amer. J. Math. 58 (1936) 236–240

### The modular law a ≤ b ⇒ a ∨ (x ∧ b) = (a ∨ x) ∧ b abstracts subspace lattices

**Remember:** The self-dual modular law captures the subspace dimension formula and characterizes projective geometric lattices.

*True by definition.* Rank \#1793. MSC 51D25 (Lattices of subspaces and geometric closure systems), 06C05. arXiv math.CO, math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A lattice is modular if whenever a ≤ b, every element x satisfies a ∨ (x ∧ b) = (a ∨ x) ∧ b—equivalently, it contains no pentagon sublattice N₅.

**Problem.** In any modular lattice, intervals \[a ∧ b, b\] and \[a, a ∨ b\] are isomorphic (diamond isomorphism theorem), and a geometric lattice is modular if and only if it is a direct product of projective geometries and Boolean algebras.

**How the definition helps.** Modularity is strictly weaker than distributivity (which fails for vector subspaces) yet strong enough to enforce the dimension law r(A) + r(B) = r(A ∨ B) + r(A ∧ B) and Jordan–Hölder chain lengths (our own). Adding irreducibility and height ≥ 4 recovers classical projective spaces via Birkhoff–Menger–Frink (our own).

**Wikipedia:** [Modular lattice](https://en.wikipedia.org/wiki/Modular_lattice). It says: “In the branch of mathematics called order theory, a modular lattice is a lattice that satisfies the following self-dual condition, Modular law a ≤ b implies a ∨ (x ∧ b) = (a ∨ x) ∧ b ... For example, the subspaces of a vector space (and more generally the submodules of a module over a ring) form a modular lattice.”

**Sources:**

- G. Birkhoff, Lattice Theory (3rd ed., 1967), Ch. IV

### Submodular rank axioms turn matroid structure into integer set-function algebra

**Remember:** Axiomatizing matroids by unit-step submodular rank r(A ∪ B) + r(A ∩ B) ≤ r(A) + r(B) unlocks polyhedral duality.

*True by definition.* Rank \#2752. MSC 51D10 (Abstract geometries with exchange axiom), 05B35. arXiv math.CO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A matroid rank function r : P(E) → ℤ≥0 satisfies r(∅) = 0, unit growth r(A) ≤ r(A ∪ {x}) ≤ r(A) + 1, and submodularity r(A ∪ B) + r(A ∩ B) ≤ r(A) + r(B).

**Problem.** The rank axioms are cryptomorphic to matroid independence, and submodularity makes the independent-set polytope totally dual integral and yields Edmonds's matroid union and intersection theorems.

**How the definition helps.** Replacing combinatorial exchange by the single inequality r(A ∪ B) + r(A ∩ B) ≤ r(A) + r(B) turns closures into maximal sets of fixed rank and puts matroids directly inside convex/submodular optimization (our own). Proving equivalence with independent sets r(A) = \|A\| is a short induction (our own).

**Wikipedia:** [Matroid rank](https://en.wikipedia.org/wiki/Matroid_rank). It says: “The rank function is one of the fundamental concepts of matroid theory via which matroids may be axiomatized. Matroid rank functions form an important subclass of the submodular set functions.”

**Sources:**

- J. Oxley, Matroid Theory (2nd ed., 2011), Ch. 1.3

### Extensivity, monotonicity, and idempotence pair closure operators with Moore families

**Remember:** Extensivity, monotonicity, and idempotence biject closure operators with intersection-closed lattices.

*True by definition.* Rank \#3415. MSC 51D05 (Abstract (Maeda) geometries), 06A15. arXiv math.CO, math.LO. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A closure operator on a set S is a map cl : P(S) → P(S) that is extensive (X ⊆ cl(X)), monotone (X ⊆ Y ⇒ cl(X) ⊆ cl(Y)), and idempotent (cl(cl(X)) = cl(X)). Its image is a closure system (Moore family).

**Problem.** Closure operators on S correspond bijectively to Moore families (families of subsets closed under arbitrary intersections), and the closed sets always form a complete lattice.

**How the definition helps.** Defining the closed sets directly as cl(X) makes the intersection of any closed family closed again, so cl(X) is simply the meet of all closed supersets of X (our own). Linear span, affine hull, convex hull, and subgroup generation all become instances of one lattice theorem (our own).

**Wikipedia:** [Closure operator](https://en.wikipedia.org/wiki/Closure_operator). It says: “Closure operators are determined by their closed sets, i.e., by the sets of the form cl(X), since the closure cl(X) of a set X is the smallest closed set containing X. Such families of "closed sets" are sometimes called closure systems or "Moore families".”

**Sources:**

- G. Birkhoff, Lattice Theory (3rd ed., 1967), Ch. V

### Parallel direction classes axiomatize affine closure without origin or metric

**Remember:** Keeping parallel directions while forgetting origin and metric defines affine flats and their closure.

*True by definition.* Rank \#6377. MSC 51D15 (Abstract geometries with parallelism), 51A15. arXiv math.MG, math.CO. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** An affine space is a geometric closure system of points and flats equipped with a parallelism relation on lines (coplanar disjoint lines share a direction) satisfying Playfair's unique parallel axiom.

**Problem.** Affine flats form a geometric closure system with parallelism whose lattice is obtained from a projective subspace lattice by removing a single hyperplane at infinity.

**How the definition helps.** Forgetting the zero vector removes artificial basepoint dependence while preserving parallel classes, barycentric combinations (sum of weights 1), and ratios along parallel segments (our own). In abstract closure theory, adding parallelism to an exchange geometry characterizes affine geometries via the Dilworth–Maeda axioms (our own).

**Wikipedia:** [Affine space](https://en.wikipedia.org/wiki/Affine_space). It says: “Affine space is characterized by a notion of pairs of parallel lines that lie within the same plane but never meet each other (non-parallel lines within the same plane intersect in a point). Given any line, a line parallel to it can be drawn through any point in the space, and the equivalence class of parallel lines are said to share a direction.”

**Sources:**

- M. K. Bennett, Affine and Projective Geometry (1995)

### Using all points of PG(r − 1, 2) as parity columns builds perfect Hamming codes

**Remember:** Taking all points of PG(r − 1, 2) as parity columns forces distance 3 and perfect 1-error correction.

*True by definition.* Rank \#3458. MSC 51E22 (Linear codes and caps in Galois spaces), 94B05. arXiv math.CO, math.IT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The binary Hamming code of redundancy r ≥ 2 is the linear \[2<sup>r</sup> − 1, 2<sup>r</sup> − r − 1, 3\]<sub>2</sub> code whose r × (2<sup>r</sup> − 1) parity-check matrix H has all nonzero vectors of 𝔽₂<sup>r—the</sup> points of PG(r − 1, 2)—as its columns.

**Problem.** Hamming codes have minimum distance 3 and are perfect single-error-correcting codes, packing radius-1 Hamming balls with zero wasted space across 𝔽₂<sup>2<sup>r</sup> − 1</sup>.

**How the definition helps.** Because the columns of H are distinct nonzero vectors over 𝔽₂, no one or two columns sum to zero, forcing minimum distance 3 immediately; moreover, the syndrome Hx of any single-bit error literally equals the error column (our own). Counting 1 + (2<sup>r</sup> − 1) = 2<sup>r</sup> syndrome states verifies perfection in one line (our own).

**Wikipedia:** [Hamming code](https://en.wikipedia.org/wiki/Hamming_code). It says: “Hamming codes are perfect codes, that is, they achieve the highest possible rate for codes with their block length and minimum distance of three. ... For each integer r ≥ 2 there is a code-word with block length n = 2r − 1 and message length k = 2r − r − 1.”

**Sources:**

- F. J. MacWilliams and N. J. A. Sloane, The Theory of Error-Correcting Codes (1977), Ch. 1

### Equality v = b in Fisher's bound makes symmetric designs self-dual

**Remember:** Setting b = v makes the incidence matrix square and forces any two blocks to meet in exactly λ points.

*True by definition.* Rank \#4167. MSC 51E05 (General block designs in finite geometry), 05B05. arXiv math.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A symmetric 2-(v, k, λ) design (SBIBD) is a balanced incomplete block design attaining equality b = v in Fisher's inequality, so each point lies in k blocks and each block has k points.

**Problem.** In every symmetric design, any two distinct blocks intersect in exactly λ points, so the dual structure (swapping points and blocks) is again a symmetric 2-(v, k, λ) design.

**How the definition helps.** Because the incidence matrix M is square and invertible (k &gt; λ) while commuting with the all-ones matrix J, MMᵀ = (k − λ)I + λJ implies MᵀM = (k − λ)I + λJ in two lines of matrix algebra (our own). That immediately proves constant block intersection λ and design duality (our own).

**Wikipedia:** [Block design](https://en.wikipedia.org/wiki/Block_design). It says: “The case of equality in Fisher's inequality, that is, a 2-design with an equal number of points and blocks, is called a symmetric design. Symmetric designs have the smallest number of blocks among all the 2-designs with the same number of points.”

**Sources:**

- T. Beth, D. Jungnickel, and H. Lenz, Design Theory (2nd ed., 1999), Ch. II

### Complete sets of n − 1 mutually orthogonal Latin squares equal projective planes

**Remember:** Superimposing n − 1 mutually orthogonal Latin squares supplies the parallel classes of an order-n projective plane.

*Makes the theorem clean to state or prove.* Rank \#4877. MSC 51E14 (Finite partial geometries (general), nets, partial spreads), 51E15, 05B15. arXiv math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Two n × n Latin squares are orthogonal if superimposing them produces all n² ordered symbol pairs once each; a set of n − 1 pairwise orthogonal Latin squares is a complete set of MOLS(n).

**Problem.** A finite projective plane (equivalently affine plane) of order n exists if and only if there exists a complete set of n − 1 mutually orthogonal Latin squares of order n, and k − 2 MOLS(n) correspond bijectively to k-nets of order n.

**How the definition helps.** Rows give one parallel class, columns give a second, and each Latin square's symbol classes give one more parallel class; orthogonality is literally the axiom that non-parallel lines meet in a unique cell (our own). Normalizing the top rows immediately caps the number of MOLS at n − 1 (our own).

**Wikipedia:** [Mutually orthogonal Latin squares](https://en.wikipedia.org/wiki/Mutually_orthogonal_Latin_squares). It says: “By putting a set of MOLS(n) in standard form and examining the entries in the second row and first column of each square, it can be seen that no more than n − 1 squares can exist. A set of n − 1 MOLS(n) is called a complete set of MOLS.”

**Sources:**

- R. C. Bose, On the application of the properties of Galois fields to the problem of construction of Hyper-Graeco-Latin squares, Sankhyā 3 (1938)

### Attaining the Singleton bound d = n − k + 1 matches MDS codes with projective arcs

**Remember:** Equality d = n − k + 1 in the Singleton bound makes generator columns an n-arc in PG(k − 1, q) (an MDS code).

*True by definition.* Rank \#4920. MSC 51E22 (Linear codes and caps in Galois spaces), 94B05. arXiv math.CO, math.IT. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A linear \[n, k, d\]<sub>q</sub> code is maximum distance separable (MDS) if it attains equality d = n − k + 1 in the Singleton bound d ≤ n − k + 1.

**Problem.** An \[n, k\]<sub>q</sub> linear code is MDS if and only if the n columns of its k × n generator matrix form an n-arc in PG(k − 1, q) (no k points lie in a hyperplane), turning Reed–Solomon codes into normal rational curves and framing the MDS conjecture.

**How the definition helps.** Minimum distance d = n − k + 1 means no nonzero codeword has k zero coordinates, which means every k columns of the generator matrix are linearly independent—the exact definition of an arc in PG(k − 1, q) (our own). Thus Segre's arc bounds translate directly into code-length limits (our own).

**Wikipedia:** [Singleton bound](https://en.wikipedia.org/wiki/Singleton_bound). It says: “In coding theory, the Singleton bound, named after the American mathematician Richard Collom Singleton (1928–2007), is a relatively crude upper bound on the size of an arbitrary block code C with block length n, size M and minimum distance d.”

**Sources:**

- S. Ball, Finite Geometry and Combinatorial Applications (2015), Ch. 7

### Dropping uniform line size defines linear spaces where De Bruijn–Erdős gives b ≥ v

**Remember:** Keeping unique two-point joins without constant line size still forces at least as many lines as points.

*Makes the theorem clean to state or prove.* Rank \#4956. MSC 51E26 (Other finite linear geometries), 51A05. arXiv math.CO, math.MG. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A linear space is an incidence structure of points and lines (each of size at least 2) in which every pair of distinct points lies on a unique line, without requiring all lines to have the same size.

**Problem.** De Bruijn–Erdős theorem: every finite linear space with at least two lines has at least as many lines as points (b ≥ v), with equality if and only if it is a projective plane or a near-pencil.

**How the definition helps.** Removing constant block size extends Fisher's inequality beyond balanced 2-designs to arbitrary point-line configurations (our own). Conway's one-paragraph double-counting proof compares point degrees and line sizes for non-incident pairs to establish b ≥ v with equality characterization directly (our own).

**Wikipedia:** [Linear space (geometry)](https://en.wikipedia.org/wiki/Linear_space_%28geometry%29). It says: “Linear spaces can be seen as a generalization of projective and affine planes, and more broadly, of 2-(v,k,1) block designs, where the requirement that every block contains the same number of points is dropped and the essential structural characteristic is that 2 points are incident with exactly 1 line.”

**Sources:**

- N. G. de Bruijn and P. Erdős, On a combinatorial problem, Indag. Math. 10 (1948), 421–423

### Uniform group differences turn one subset's translates into a symmetric design

**Remember:** Requiring every non-identity element of G to occur λ times as d₁d₂⁻¹ makes the translates of D a symmetric design.

*True by definition.* Rank \#6410. MSC 51E05 (General block designs in finite geometry), 05B10. arXiv math.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A (v, k, λ) difference set in a group G of order v is a k-element subset D ⊆ G such that every non-identity element of G has exactly λ representations of the form d₁d₂⁻¹ with d₁, d₂ ∈ D.

**Problem.** The translates {gD : g ∈ G} of a (v, k, λ) difference set form a symmetric (v, k, λ) design with G acting regularly on points and blocks (and for λ = 1, a finite projective plane, like {1, 2, 4} in ℤ/7ℤ).

**How the definition helps.** Two elements x, y lie in gD iff g⁻¹x, g⁻¹y ∈ D, which happens once for each representation xy⁻¹ = d₁d₂⁻¹ (our own). Thus the difference-set axiom turns a single subset D into an entire symmetric design automatically, while Singer's theorem builds cyclic difference sets for every PG(n, q) (our own).

**Wikipedia:** [Difference set](https://en.wikipedia.org/wiki/Difference_set). It says: “The set of all translates of a difference set D forms a symmetric block design, called the development of D and denoted by dev(D). ... In particular, if λ=1, then the difference set gives rise to a projective plane. An example of a (7,3,1) difference set in the group ℤ/7ℤ is the subset {1,2,4}. The translates of this difference set form the Fano plane.”

**Sources:**

- T. Beth, D. Jungnickel, and H. Lenz, Design Theory (2nd ed., 1999), Ch. VI

### Balanced incidence turns Fisher's inequality b ≥ v into matrix rank

**Remember:** Constant block size k &lt; v and pair-count λ make MMᵀ = (r − λ)I + λJ invertible, forcing block count b ≥ v.

*True by definition.* Rank \#8318. MSC 51E05 (General block designs in finite geometry), 05B05. arXiv math.CO, math.MG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A balanced incomplete block design (BIBD) on v points and b blocks gives each block k &lt; v points, each point r blocks, and every pair of distinct points exactly λ common blocks.

**Problem.** Fisher's inequality: every balanced incomplete block design has at least as many blocks as points, b ≥ v.

**How the definition helps.** Let M be the v × b point-block incidence matrix; the balance axioms give MMᵀ = (r − λ)I + λJ immediately (our own). Because k &lt; v, we have r &gt; λ, so all eigenvalues of MMᵀ are strictly positive and rank(MMᵀ) = v (our own). Since rank(MMᵀ) ≤ rank(M) ≤ b, Fisher's inequality b ≥ v follows in two lines (our own).

**Wikipedia:** [Fisher's inequality](https://en.wikipedia.org/wiki/Fisher%27s_inequality). It says: “To be a balanced incomplete block design it is required that: k different varieties are in each block, 1 ≤ k &lt; v; no variety occurs twice in any one block; any two varieties occur together in exactly λ blocks; each variety occurs in exactly r blocks. Fisher's inequality states simply that b ≥ v.”

**Sources:**

- R. A. Fisher, An examination of the different possible solutions of a problem in incomplete blocks, Ann. Eugenics 10 (1940) 52–75
- R. C. Bose, A note on Fisher's inequality for balanced incomplete block designs, Ann. Math. Statist. 20 (1949) 619–620

### Nondegenerate projective planes give every line the same size

**Remember:** Requiring four points with no three collinear lets projection biject any two lines, forcing s² + s + 1 points.

*Rules out counterexamples. Confidence: medium.* Rank \#8994. MSC 51E15 (Finite affine and projective planes (geometric aspects)), 51A05. arXiv math.MG, math.CO. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A projective plane is a system of points and lines with three properties. Every two distinct points lie on exactly one line, and every two distinct lines meet in exactly one point. Some four points have no three on one line.

**Problem.** In a projective plane, every line has the same number s + 1 of points and every point lies on s + 1 lines, where s is the order of the plane. A finite plane has s² + s + 1 points.

**How the definition helps.** The four-point property gives any two lines a point off both (our own). Projecting from that point is a bijection between the point sets of the two lines, so all lines have the same size (our own). Without the property, a near-pencil has one long line and all other lines of size two (our own). Counting the s + 1 lines through one point, each with s further points, gives s² + s + 1 (our own).

**Wikipedia:** [Projective plane](https://en.wikipedia.org/wiki/Projective_plane). It says: “The last condition excludes the so-called degenerate cases”

**Sources:** none listed.

### Any three skew lines in PG(3, q) sweep out a unique regulus and opposite regulus

**Remember:** The q + 1 transversals to three skew lines in PG(3, q) form the opposite ruling of a unique hyperbolic quadric.

*True by definition.* Rank \#9026. MSC 51E20 (Combinatorial structures in finite projective spaces), 51A05. arXiv math.CO, math.MG. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A regulus R in PG(3, K) is a set of pairwise skew lines such that every transversal meeting three lines of R meets every line of R, and every point on a line of R lies on a unique transversal; the transversals form the opposite regulus R<sup>opp</sup>.

**Problem.** Any three pairwise skew lines in PG(3, K) determine a unique regulus R and opposite regulus R<sup>opp</sup> sweeping out a hyperbolic quadric (with q + 1 lines each in PG(3, q)), enabling derivation of spreads and non-Desarguesian planes.

**How the definition helps.** Through any point P on the first skew line, the planes joining P to the other two lines intersect in a unique transversal line (our own). Replacing a regulus inside a line spread of PG(3, q) by its opposite regulus R<sup>opp</sup> covers the exact same points, immediately yielding new spreads and Hall planes (our own).

**Wikipedia:** [Regulus (geometry)](https://en.wikipedia.org/wiki/Regulus_%28geometry%29). It says: “Any 3 skew lines generate a pair of reguli: The set of lines that intersect all 3 of them sweeps out a quadratic surface. This ruling of this quadratic surface is the regulus. ... In a finite geometry PG(3, q), a regulus has q + 1 lines.”

**Sources:**

- J. W. P. Hirschfeld, Finite Projective Spaces of Three Dimensions (1985), Ch. 15

### Forbidding three collinear points defines k-arcs and bounds them by q + 2

**Remember:** Requiring no three points collinear caps planar k-arcs at q + 1 (odd q) or q + 2 (even q, via the conic's nucleus).

*Rules out counterexamples.* Rank \#9070. MSC 51E21 (Blocking sets, ovals, k-arcs), 51E20. arXiv math.CO. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A k-arc in a projective plane of order q is a set of k points such that no three points are collinear; an arc of maximum size q + 1 is an oval, and a (q + 2)-arc (possible only when q is even) is a hyperoval.

**Problem.** Every k-arc in a projective plane of order q satisfies k ≤ q + 1 for odd q and k ≤ q + 2 for even q, because for even q all q + 1 tangent lines to an oval concur at a unique nucleus point.

**How the definition helps.** Counting the q + 1 lines through one point P of the arc—each holding at most one other point of the arc—gives k ≤ q + 2 in one line, while parity of the remaining tangent count forces k ≤ q + 1 when q is odd (our own). In even PG(2, q), adjoining the nucleus turns every conic into a (q + 2)-arc hyperoval (our own).

**Wikipedia:** [Arc (projective geometry)](https://en.wikipedia.org/wiki/Arc_%28projective_geometry%29). It says: “A (simple) arc in finite projective geometry is a set of points which satisfies, in an intuitive way, a feature of curved figures in continuous geometries. ... In this finite setting it is typical to include the number of points in the set in the name, so these simple arcs are called k-arcs.”

**Sources:**

- J. W. P. Hirschfeld, Projective Geometries over Finite Fields (2nd ed., 1998), Ch. 8

### Uniform t-column projections unify designs, Latin squares, and error codes

**Remember:** Requiring every t columns of a table to show each ordered t-tuple equally often unifies MOLS, designs, and codes.

*True by definition.* Rank \#9829. MSC 51E05 (General block designs in finite geometry), 05B15. arXiv math.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An orthogonal array OA(N, k, s, t) of strength t is an N × k array over an s-element alphabet in which every N × t subarray contains each of the s<sup>t</sup> ordered t-tuples equally often (λ = N / s<sup>t</sup> times).

**Problem.** Orthogonal arrays of strength 2 with λ = 1 correspond bijectively to sets of k − 2 mutually orthogonal Latin squares of order s, and strength-t arrays bound the size of error-correcting codes via the Rao and Bush bounds.

**How the definition helps.** Reading rows as points and column values as parallel-class labels turns orthogonal-array balance directly into transversal designs and affine incidence structures (our own). In coding theory, the dual of a linear code of minimum distance d has orthogonal-array strength d − 1 (our own).

**Wikipedia:** [Orthogonal array](https://en.wikipedia.org/wiki/Orthogonal_array). It says: “an orthogonal array (more specifically, a fixed-level orthogonal array) is a table ("array") whose entries come from a fixed finite set of symbols ... arranged in such a way that there is an integer t so that for every selection of t columns of the table, all ordered t-tuples of the symbols, formed by taking the entries in each row restricted to these columns, appear the same number of times.”

**Sources:**

- A. S. Hedayat, N. J. A. Sloane, and J. Stufken, Orthogonal Arrays (1999)

### Allowing two points at most one line unifies graphs, planes, and polar spaces

**Remember:** Relaxing joins to at-most-one line makes partial linear spaces unify hypergraphs, polar spaces, and nets.

*True by definition.* Rank \#9863. MSC 51E26 (Other finite linear geometries), 51A45. arXiv math.CO, math.MG. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A partial linear space (semilinear space) is an incidence structure of points and lines (each with at least 2 points) in which any two distinct points lie on at most one line—equivalently, a linear hypergraph.

**Problem.** Partial linear spaces provide the unified axiomatic setting for projective spaces, polar spaces, partial geometries, near polygons, and Grassmann spaces, where collinearity defines a meaningful point graph.

**How the definition helps.** Dropping the demand that every pair of points be collinear creates a nontrivial collinearity graph while forbidding multiple lines through two points (which would break line geometry) (our own). Adding one extra axiom—such as one-or-all collinearity or constant off-line transversals—then recovers each classical family (our own).

**Wikipedia:** [Partial linear space](https://en.wikipedia.org/wiki/Partial_linear_space). It says: “A partial linear space (also semilinear or near-linear space) is a basic incidence structure in the field of incidence geometry, that carries slightly less structure than a linear space. The notion is equivalent to that of a linear hypergraph.”

**Sources:**

- L. M. Batten, Combinatorics of Finite Geometries (2nd ed., 1997)

### Unique t-subset blocks enforce exact divisibility in Steiner systems

**Remember:** Requiring every t-subset to lie in a unique k-block forces exact binomial divisibility and unifies finite planes.

*True by definition.* Rank \#10525. MSC 51E10 (Steiner systems in finite geometry), 05B05. arXiv math.CO, math.MG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Steiner system S(t, k, n) is an n-element set together with a family of k-element subsets (blocks) such that every t-element subset lies in exactly one block.

**Problem.** In any Steiner system S(t, k, n), the number of blocks containing any i-element subset (0 ≤ i &lt; t) is C(n − i, t − i) / C(k − i, t − i), which must be an integer; for S(2, 3, n) this forces n ≡ 1 or 3 (mod 6).

**How the definition helps.** Double counting t-subsets extending a fixed i-subset partitions the remaining t − i choices cleanly among the blocks containing it, since each t-subset picks out one unique block (our own). Setting t = 2 recovers finite affine planes S(2, q, q²) and projective planes S(2, q + 1, q² + q + 1), while S(5, 8, 24) yields the Mathieu group M₂₄ (our own).

**Wikipedia:** [Steiner system](https://en.wikipedia.org/wiki/Steiner_system). It says: “A Steiner system with parameters t, k, n, written S(t,k,n), is an n-element set S together with a set of k-element subsets of S (called blocks) with the property that each t-element subset of S is contained in exactly one block.”

**Sources:**

- J. Steiner, Combinatorische Aufgabe, J. Reine Angew. Math. 45 (1853) 181–182
- P. Keevash, The existence of designs, arXiv:1401.3665 (2014)

### Partitioning Steiner triples into parallel classes defines resolvable Kirkman systems

**Remember:** Splitting Steiner triples into disjoint parallel classes defines Kirkman systems with v ≡ 3 (mod 6).

*Makes the theorem clean to state or prove.* Rank \#10562. MSC 51E10 (Steiner systems in finite geometry), 05B07. arXiv math.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Kirkman triple system KTS(v) is a Steiner triple system S(2, 3, v) whose blocks partition into parallel classes, each partitioning the v points into v/3 disjoint triples.

**Problem.** A Kirkman triple system of order v exists if and only if v ≡ 3 (mod 6) (Ray-Chaudhuri–Wilson, 1971), resolving Kirkman's 1850 fifteen-schoolgirl problem (v = 15) and every higher order.

**How the definition helps.** Splitting blocks into parallel classes imposes the extra divisibility 3 \| v alongside the Steiner condition (v − 1) even, immediately forcing v ≡ 3 (mod 6) (our own). Proving sufficiency for all v ≡ 3 (mod 6) required recursive Wilson-type constructions (our own).

**Wikipedia:** [Kirkman's schoolgirl problem](https://en.wikipedia.org/wiki/Kirkman%27s_schoolgirl_problem). It says: “Fifteen young ladies in a school walk out three abreast for seven days in succession: it is required to arrange them daily so that no two shall walk twice abreast.”

**Sources:**

- D. K. Ray-Chaudhuri and R. M. Wilson, Solution of Kirkman's schoolgirl problem, Proc. Symp. Pure Math. 19 (1971)

### Proper orthogonal maps in ℝ³ must fix a rotation axis

**Remember:** Length preservation and det A = +1 force an eigenvalue 1 in ℝ³, proving Euler's rotation theorem immediately.

*Rules out counterexamples.* Rank \#1399. MSC 51F25 (Orthogonal and unitary groups in metric geometry), 20H15. arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A proper orthogonal map is a linear map A that preserves dot products and has determinant +1, so it keeps lengths and handedness.

**Problem.** Every nonidentity proper orthogonal map in three dimensions is a rotation about a unique axis through the origin.

**How the definition helps.** In three dimensions all eigenvalues have absolute value 1, nonreal ones come in conjugate pairs, and their product is +1, so 1 is an eigenvalue and A fixes a line (our own). On the perpendicular plane A is a plane rotation, which fixes no other direction unless A is the identity (our own). Without the determinant condition, x ↦ −x fixes only the origin (our own).

**Wikipedia:** [Euler's rotation theorem](https://en.wikipedia.org/wiki/Euler%27s_rotation_theorem). It says: “The eigenvector corresponding to this eigenvalue is the axis of rotation connecting the two systems.”

**Sources:**

- [Leonhard Euler, Formulae generales pro translatione quacunque corporum rigidorum, 1776](https://www.17centurymaths.com/contents/euler/e478tr.pdf)

### Unit quaternion conjugation double-covers 3D rotations by ±q

**Remember:** Rotating v ↦ qvq⁻¹ cancels q's sign, making unit quaternions S³ an exact 2-to-1 homomorphism onto SO(3).

*True by definition.* Rank \#1423. MSC 51F25 (Orthogonal and unitary groups in metric geometry), 20H15. arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Quaternion conjugation by a unit quaternion q sends a vector v of ℝ³, written as a quaternion with zero real part, to qvq⁻¹. Conjugation by q is a rotation of ℝ³ about the origin.

**Problem.** Each rotation of three-dimensional space about the origin is represented by exactly two unit quaternions, q and −q.

**How the definition helps.** The sign of q appears twice in qvq⁻¹ and cancels, so q and −q give the same rotation (our own). Conversely, if q and r give the same rotation, then r⁻¹q commutes with i, j and k (our own). So r⁻¹q is real and equal to 1 or −1 (our own). Every rotation arises, from cos(θ/2) + u sin(θ/2) for unit axis u and angle θ (our own).

**Wikipedia:** [Quaternions and spatial rotation](https://en.wikipedia.org/wiki/Quaternions_and_spatial_rotation). It says: “conjugation by q and by −q must produce the same rotational transformation”

**Sources:** none listed.

### The moved subspace gives the shortest reflection factorization

**Remember:** Tracking dim(im(I − A)) gives both the lower bound and exact mirror count in Cartan–Dieudonné factorization.

*Makes the theorem clean to state or prove.* Rank \#2100. MSC 51F15 (Reflection groups, reflection geometries). arXiv math.MG, math.GR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The moved subspace of an orthogonal linear map A on finite-dimensional Euclidean space is the set of all displacements x − Ax.

**Problem.** The least number of reflections in hyperplanes through the origin whose composite is A equals the dimension of the moved subspace of A.

**How the definition helps.** A reflection moves only its normal direction, so composing with it changes the moved dimension by at most one, which gives the lower bound (our own). For Ax ≠ x, reflect in the hyperplane of vectors equally far from x and Ax (our own). This reflection fixes every vector that A fixes and sends Ax back to x, so the fixed space grows by one (our own). Repeating this reaches the identity after exactly as many steps as the moved dimension (our own).

**Wikipedia:** [Cartan–Dieudonné theorem](https://en.wikipedia.org/wiki/Cartan%E2%80%93Dieudonn%C3%A9_theorem). It says: “is a composition of at most n reflections.”

**Sources:**

- [Noel Brady and Jon McCammond, Factoring Euclidean Isometries, 2015, Theorem 5.7](https://web.math.ucsb.edu/~jon.mccammond/papers/euclid-isom.pdf)

### Archimedean absolute geometry caps every triangle's angle sum at 180°

**Remember:** The Archimedean axiom without parallels caps triangle angle sums at 180°, so one 180° triangle gives Euclid.

*Rules out counterexamples.* Rank \#6442. MSC 51F10 (Absolute spaces in metric geometry), 51F05. arXiv math.MG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** In absolute geometry (Euclid's axioms minus the parallel postulate), the Archimedean axiom asserts that any positive segment or angle can be exceeded by finitely many copies of any smaller positive one.

**Problem.** Saccheri–Legendre theorem: in Archimedean absolute geometry, every triangle has angle sum at most 180°; moreover, if even one triangle has angle sum 180°, then Euclid's parallel postulate holds everywhere.

**How the definition helps.** Repeatedly doubling a median creates a sequence of triangles with the same angle sum whose smallest angle halves each step; the Archimedean axiom drives that angle below any claimed excess over 180°, forcing a contradiction (our own). Dehn's non-Archimedean semi-Euclidean planes show that dropping Archimedes genuinely allows angle sums &gt; 180° (our own).

**Wikipedia:** [Saccheri–Legendre theorem](https://en.wikipedia.org/wiki/Saccheri%E2%80%93Legendre_theorem). It says: “In absolute geometry, the Saccheri–Legendre theorem states that the sum of the angles in a triangle is at most 180°. ... The existence of at least one triangle with angle sum of 180 degrees in absolute geometry implies Euclid's parallel postulate.”

**Sources:**

- R. Hartshorne, Geometry: Euclid and Beyond (2000), Ch. 6

### Conjugation gives the product of two plane reflections

**Remember:** Writing mirror reflection via complex conjugation makes two reflections cancel to a rotation or shift.

*True by definition.* Rank \#7326. MSC 51F15 (Reflection groups, reflection geometries). arXiv math.MG, math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In complex coordinates, take the line through p at angle α to the real axis, and write w = z − p. The reflection in this line sends z to p + (cos 2α + i sin 2α)·w̄, where the bar is complex conjugation.

**Problem.** Two reflections in intersecting lines give a rotation about the intersection through twice the directed angle between the lines. Two reflections in parallel lines give a perpendicular translation by twice the displacement from the first line to the second.

**How the definition helps.** Two conjugations cancel, so the composite has the form z ↦ uz + c with \|u\| = 1 (our own). For mirrors through 0 at angles α then β, the composite multiplies by cos 2(β − α) + i sin 2(β − α), a rotation through twice the angle (our own). For horizontal mirrors at heights a then b, the composite adds 2i(b − a), a perpendicular translation (our own).

**Wikipedia:** [Dihedral group](https://en.wikipedia.org/wiki/Dihedral_group). It says: “Reflecting in one axis of symmetry followed by reflecting in another axis of symmetry produces a rotation through twice the angle between the axes.”

**Sources:** none listed.

### Absolute geometry proves once what holds in Euclidean and hyperbolic planes

**Remember:** Omitting the parallel axiom from Hilbert's system proves shared theorems for Euclidean and hyperbolic planes once.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11602. MSC 51F05 (Absolute planes in metric geometry), 51M05. arXiv math.MG. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Absolute geometry is plane geometry from Hilbert’s incidence, order, congruence and continuity axioms, with no parallel axiom. Both the Euclidean and the hyperbolic plane satisfy all of these axioms.

**Problem.** Every theorem of absolute geometry holds in both Euclidean and hyperbolic geometry. Examples include the exterior angle theorem and the Saccheri–Legendre bound of π on a triangle’s angle sum.

**How the definition helps.** A theorem proved from the axioms holds in every model of them, and both planes are models (our own). The continuity axioms include the Archimedean axiom, which the Saccheri–Legendre bound needs (our own).

**Wikipedia:** [Absolute geometry](https://en.wikipedia.org/wiki/Absolute_geometry). It says: “The theorems of absolute geometry hold in hyperbolic geometry, which is a non-Euclidean geometry, as well as in Euclidean geometry.”

**Sources:** none listed.

### Closest-point normals give hyperplane separation of disjoint convex sets

**Remember:** Separating convex sets by a·x &lt; c &lt; a·y lets the shortest connecting vector build a separating hyperplane.

*Makes the theorem clean to state or prove.* Rank \#2125. MSC 51G05 (Ordered geometries (ordered incidence structures, etc.)), 52A20. arXiv math.MG. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A hyperplane {x : a·x = c} strictly separates two subsets A and B of ℝⁿ if a·x &lt; c &lt; a·y for all x ∈ A and y ∈ B, placing them in opposite open half-spaces.

**Problem.** Hyperplane separation theorem: any two disjoint nonempty closed convex sets in ℝⁿ, at least one of which is compact, are strictly separated by a hyperplane (and even by a parallel slab).

**How the definition helps.** Compactness and closedness yield a closest pair (x₀, y₀) ∈ A × B with v = y₀ − x₀ ≠ 0; convexity keeps any segment in A or B from moving closer to the other set, so first-order variation gives v·x ≤ v·x₀ &lt; v·y₀ ≤ v·y (our own). The parallel slab sits between v·x₀ and v·y₀ (our own).

**Wikipedia:** [Hyperplane separation theorem](https://en.wikipedia.org/wiki/Hyperplane_separation_theorem). It says: “if both these sets are closed and at least one of them is compact, then there is a hyperplane in between them and even two parallel hyperplanes in between them separated by a gap.”

**Sources:**

- R. T. Rockafellar, Convex Analysis (1970)

### Positive cones characterize ordered fields and orderable Desarguesian planes

**Remember:** Ordering a field by a closed positive cone forces squares positive and rules out finite fields and ℂ.

*True by definition.* Rank \#3500. MSC 51G05 (Ordered geometries (ordered incidence structures, etc.)), 12J15. arXiv math.MG, math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** An ordered field is a field F equipped with a total order compatible with addition and multiplication—equivalently, a subset P of positive elements closed under addition and multiplication that partitions F \\ {0} into P and −P.

**Problem.** Every nonzero square in an ordered field is strictly positive, so neither ℂ nor any finite field can be ordered, and a Pappian affine plane admits a linear order iff its coordinate field is orderable.

**How the definition helps.** By trichotomy any nonzero x lies in P or −P, and closure under multiplication makes x² = (−x)² ∈ P, whence 1 = 1² &gt; 0 and sums of 1s never vanish (forcing characteristic 0) while −1 cannot be a square (our own). In geometry, Hilbert's segment arithmetic transfers plane betweenness to a positive cone on the coordinate field (our own).

**Wikipedia:** [Ordered field](https://en.wikipedia.org/wiki/Ordered_field). It says: “Squares are necessarily non-negative in an ordered field. This implies that the complex numbers cannot be ordered since the square of the imaginary unit i is −1 (which is negative in any ordered field). Finite fields cannot be ordered.”

**Sources:**

- D. Hilbert, Grundlagen der Geometrie (1899)

### Bending negative-slope lines builds an ordered non-Desarguesian plane

**Remember:** Doubling negative slopes across the y-axis yields an ordered affine plane where Desargues's theorem fails.

*Rules out counterexamples.* Rank \#6490. MSC 51G05 (Ordered geometries (ordered incidence structures, etc.)), 51A35. arXiv math.MG. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Moulton plane has point set ℝ² and lines consisting of all vertical, horizontal, and positive-slope Euclidean lines together with bent lines whose negative slope doubles upon crossing the y-axis into the right half-plane.

**Problem.** The Moulton plane satisfies all axioms of an ordered affine plane (including incidence, betweenness, Pasch, and Playfair's parallel axiom), yet Desargues's theorem fails in it.

**How the definition helps.** Because the slope-doubling map is a homeomorphism of each bent line onto ℝ preserving order, any two points still fix a unique line and Pasch holds (our own). Placing one vertex of a Desargues configuration across the y-axis bends one secant while leaving the others straight, breaking collinearity of the three intersection points (our own).

**Wikipedia:** [Moulton plane](https://en.wikipedia.org/wiki/Moulton_plane). It says: “The points of the Moulton plane are simply the points in the real plane R2 and the lines are the regular lines as well with the exception that for lines with a negative slope, the slope doubles when they pass the y-axis.”

**Sources:**

- F. R. Moulton, A simple non-Desarguesian plane geometry (1902)

### Pasch's axiom forces every line to split the plane into two sides

**Remember:** Requiring a line entering one side of a triangle to exit another proves plane separation into two half-planes.

*Rules out counterexamples.* Rank \#7365. MSC 51G05 (Ordered geometries (ordered incidence structures, etc.)), 51M05. arXiv math.MG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Pasch's axiom is the plane order axiom stating that if a line meets the interior of one side of a triangle and avoids all three vertices, then it must intersect one of the other two sides.

**Problem.** Given the remaining incidence and linear-order axioms, Pasch's axiom is logically equivalent to the plane separation theorem: every line partitions the remaining points of the plane into two convex half-planes.

**How the definition helps.** Define two off-line points to be on the same side when their segment misses the line; Pasch's axiom applied to a triangle makes 'same side' transitive and 'opposite side' cancel in pairs, leaving exactly two equivalence classes (our own). Without Pasch's axiom, incidence and one-dimensional order cannot guarantee that a segment crossing a triangle exits it, closing a gap left implicit in Euclid (our own).

**Wikipedia:** [Pasch's axiom](https://en.wikipedia.org/wiki/Pasch%27s_axiom). It says: “Given the remaining axioms in Hilbert's system, it can be shown that Pasch's axiom is logically equivalent to the plane separation axiom.”

**Sources:**

- M. Pasch, Vorlesungen über neuere Geometrie (1882)
- D. Hilbert, Grundlagen der Geometrie (1899)

### Point-pair separation defines projective order without infinity

**Remember:** Quaternary alternation (a, c \| b, d) orders projective lines without infinity and stays projectively invariant.

*Makes the theorem clean to state or prove.* Rank \#9104. MSC 51G05 (Ordered geometries (ordered incidence structures, etc.)), 51A05. arXiv math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a cyclically ordered line such as the real projective line, two point pairs (a, c) and (b, d) separate each other if they alternate along the cycle. This quaternary separation relation requires no distinguished point at infinity or orientation.

**Problem.** Projective transformations (homographies) of the real projective line preserve point-pair separation, and harmonic conjugates always separate the base pair.

**How the definition helps.** Because separation depends only on the sign of the cross-ratio (negative iff pairs separate), every projectivity preserves it even when reversing cyclic orientation or sending finite points to infinity (our own). The underlying work is showing that Vailati's separation axioms recover linear betweenness after deleting any one point (our own).

**Wikipedia:** [Point-pair separation](https://en.wikipedia.org/wiki/Point-pair_separation). It says: “two pairs of points in a cyclic order such as the real projective line separate each other when they occur alternately in the order. Thus the ordering a b c d of four points has (a,c) and (b,d) as separating pairs. This point-pair separation is an invariant of projectivities of the line.”

**Sources:**

- H. S. M. Coxeter, The Real Projective Plane (1949)

### Pointed convex cones axiomatize ordered vector spaces cleanly

**Remember:** Defining x ≤ y by y − x ∈ C for a pointed convex cone C makes translations and positive scalings preserve order.

*True by definition.* Rank \#9140. MSC 51G05 (Ordered geometries (ordered incidence structures, etc.)), 06F20. arXiv math.MG, math.FA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** An ordered vector space is a real vector space V with a partial order compatible with vector addition and nonnegative scalar multiplication—equivalently determined by its positive cone C = {v ∈ V : v ≥ 0}, which satisfies C + C ⊆ C, ℝ<sub>≥0</sub>C ⊆ C, and C ∩ (−C) = {0}.

**Problem.** Compatible partial orders on a real vector space V correspond bijectively to pointed convex cones in V, and order-preserving linear maps correspond to linear maps sending one cone into another.

**How the definition helps.** Writing x ≤ y as y − x ∈ C turns reflexivity into 0 ∈ C, antisymmetry into C ∩ (−C) = {0}, transitivity into C + C ⊆ C, and translation/scaling invariance into the cone axioms automatically (our own). The deeper theory begins when requiring lattices (Riesz spaces) or Krein–Rutman positivity (our own).

**Wikipedia:** [Ordered vector space](https://en.wikipedia.org/wiki/Ordered_vector_space). It says: “an ordered vector space or partially ordered vector space is a real vector space equipped with a partial order that is compatible with the vector space operations.”

**Sources:**

- C. D. Aliprantis and R. Tourky, Cones and Duality (2007)

### Ordered geometry proves Sylvester–Gallai from betweenness alone

**Remember:** Axiomatizing geometry purely by ternary betweenness \[ABC\] proves Sylvester–Gallai without distance or parallels.

*Makes the theorem clean to state or prove.* Rank \#9895. MSC 51G05 (Ordered geometries (ordered incidence structures, etc.)), 51A20. arXiv math.MG, math.CO. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Ordered geometry takes points and a single ternary betweenness relation \[ABC\] ('B lies between A and C') satisfying Pasch's axiom and linear order axioms, omitting congruence, distance, and parallel axioms.

**Problem.** In any ordered plane, the Sylvester–Gallai theorem holds: every finite noncollinear set of points determines at least one ordinary line containing exactly two of the points.

**How the definition helps.** By stripping away length and parallels, a single order-theoretic proof using Pasch's axiom and extremal segments applies simultaneously to Euclidean, affine, and hyperbolic planes (our own). In contrast, projective geometry has no linear betweenness, and the complex projective plane admits finite Hesse configurations with no ordinary line (our own).

**Wikipedia:** [Ordered geometry](https://en.wikipedia.org/wiki/Ordered_geometry). It says: “The Sylvester–Gallai theorem can be proven within ordered geometry.”

**Sources:**

- H. S. M. Coxeter, Introduction to Geometry (1961)
- O. Veblen, A system of axioms for geometry, Trans. Amer. Math. Soc. 5 (1904) 343–384

### Ruler and protractor bijections compress Euclidean order into four axioms

**Remember:** Postulating ruler and protractor maps to ℝ packs betweenness, continuity, and congruence into four axioms.

*Makes the theorem clean to state or prove.* Rank \#9928. MSC 51G05 (Ordered geometries (ordered incidence structures, etc.)), 51M05. arXiv math.MG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Birkhoff's axioms characterize the Euclidean plane by four postulates: a line-measure (ruler) bijection from each line to ℝ, unique lines through two points, an angle-measure (protractor) map mod 2π, and SAS similarity.

**Problem.** From Birkhoff's four postulates alone, all of Hilbert's incidence, order, congruence, parallel, and Dedekind continuity axioms follow as theorems.

**How the definition helps.** Pulling back the order and completeness of ℝ along each ruler bijection gives linear betweenness, Archimedean measurement, and Dedekind cuts for free, bypassing synthetic order foundations (our own). The trade-off is importing the real number continuum upfront rather than constructing it from geometric axioms (our own).

**Wikipedia:** [Birkhoff's axioms](https://en.wikipedia.org/wiki/Birkhoff%27s_axioms). It says: “In 1932, G. D. Birkhoff created a set of four postulates of Euclidean geometry in the plane, sometimes referred to as Birkhoff's axioms. These postulates are all based on basic geometry that can be confirmed experimentally with a scale and protractor.”

**Sources:**

- G. D. Birkhoff, A set of postulates for plane geometry, based on scale and protractor (1932)

### Half-plane angle interiors make the crossbar theorem follow from Pasch

**Remember:** Defining an angle's interior as two overlapping half-planes makes interior rays cross the opposite side by Pasch.

*True by definition.* Rank \#10604. MSC 51G05 (Ordered geometries (ordered incidence structures, etc.)), 51M05. arXiv math.MG. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Given a nondegenerate angle ∠BAC in an ordered plane, its interior is the intersection of the open half-plane of line AB containing C with the open half-plane of line AC containing B; a ray AD lies between rays AB and AC when D lies in this interior.

**Problem.** Crossbar theorem: if ray AD lies between rays AB and AC, then ray AD intersects the open segment BC.

**How the definition helps.** Extend ray AB backwards past A to E so A lies between E and B; then line AD meets side EB of triangle EBC at A, so Pasch's axiom forces it to exit through segment BC or EC, while half-plane membership rules out EC and the opposite ray of AD (our own). The hard work is deriving plane separation from Pasch's axiom first (our own).

**Wikipedia:** [Crossbar theorem](https://en.wikipedia.org/wiki/Crossbar_theorem). It says: “the crossbar theorem states that if ray AD is between ray AC and ray AB, then ray AD intersects line segment BC.”

**Sources:**

- M. J. Greenberg, Euclidean and Non-Euclidean Geometries (1993)

### Complex homogeneous lines give ℂℙ² a three-cell structure with positive intersections

**Remember:** Quotienting ℂ³ \\ {0} by ℂ\* splits ℂℙ² into ℂ² ∪ ℂℙ¹, yielding even cells and intersection ring ℤ\[h\]/(h³).

*True by definition.* Rank \#2154. MSC 51H20 (Topological geometries on manifolds), 51H30. arXiv math.AG, math.GT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The complex projective plane ℂℙ² is the compact complex 2-manifold of complex lines through the origin in ℂ³, given by nonzero triples \[Z₁ : Z₂ : Z₃\] modulo nonzero complex scaling.

**Problem.** ℂℙ² is simply connected with cohomology ring H\*(ℂℙ²; ℤ) ≅ ℤ\[h\]/(h³), so any two algebraic curves of degrees d and e intersect in d·e points counted with multiplicity.

**How the definition helps.** Splitting ℂℙ² into the affine chart {Z₃ ≠ 0} ≅ ℂ² and the line at infinity ℂℙ¹ ≅ S² builds a CW complex with one cell each in real dimensions 0, 2, and 4—so all boundary maps vanish and H₂ ≅ ℤ (our own). Complex orientation makes every transverse intersection positive, giving Bézout's product d·e (our own).

**Wikipedia:** [Complex projective plane](https://en.wikipedia.org/wiki/Complex_projective_plane). It says: “the complex projective plane, usually denoted ⁠ℙ2(ℂ)⁠ or ⁠ℂℙ2,⁠ is the two-dimensional complex projective space. It is a complex manifold of complex dimension 2, described by three complex coordinates (Z1,Z2,Z3)∈ℂ3,(Z1,Z2,Z3)≠(0,0,0) where, however, the triples differing by an overall rescaling are identified”

**Sources:**

- P. Griffiths and J. Harris, Principles of Algebraic Geometry (1978)

### Antipodal identification makes ℝℙ² a compact non-orientable surface

**Remember:** Quotienting S² by antipodes builds a compact 2-manifold ℝℙ² where every projective line is a one-sided Möbius core.

*True by definition.* Rank \#2786. MSC 51H20 (Topological geometries on manifolds), 51H10. arXiv math.MG, math.GT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The real projective plane ℝℙ² is the quotient of the 2-sphere S² identifying antipodal points x ∼ −x (equivalently the space of lines through the origin in ℝ³), with projective lines given by images of great circles.

**Problem.** ℝℙ² is a closed, connected, non-orientable 2-manifold with Euler characteristic 1 in which any two distinct projective lines intersect transversely in exactly one point.

**How the definition helps.** Because the antipodal map on S² is a fixed-point-free orientation-reversing involution, the quotient is a smooth compact surface that reverses orientation along every projective line, and any two great circles meet in one antipodal pair—a single point of ℝℙ² (our own). Embedding it smoothly without self-intersection requires ℝ⁴ (our own).

**Wikipedia:** [Real projective plane](https://en.wikipedia.org/wiki/Real_projective_plane). It says: “every pair of points determines a unique line passing through both, but unlike in the Euclidean case in projective geometry every pair of lines also determines a unique point at their intersection”

**Sources:**

- W. S. Massey, Algebraic Topology: An Introduction (1967)

### Symmetric quadratic forms classify projective quadrics by rank and signature

**Remember:** Writing a projective quadric as xᵀQx = 0 classifies all quadrics up to collineation by rank and signature.

*True by definition.* Rank \#4997. MSC 51H30 (Geometries with algebraic manifold structure), 51N15. arXiv math.AG, math.MG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A projective quadric hypersurface in ℙⁿ is the zero locus of a nonzero homogeneous quadratic polynomial xᵀQx = 0 (with Q symmetric over a field of char ≠ 2), generalizing plane conics and 3D quadric surfaces.

**Problem.** Over ℂ every nondegenerate quadric in ℙⁿ is projectively equivalent to ∑ x<sub>i</sub>² = 0, while over ℝ Sylvester's law of inertia classifies all projective quadrics completely by rank and signature (up to overall sign).

**How the definition helps.** Changing projective coordinates x = Py transforms Q to PᵀQP by congruence, so diagonalization reduces every quadric to a sum of squares with ±1 coefficients in one step (our own). The maximal dimension of linear subspaces contained in the quadric is then read off directly as the Witt index min(p, q) − 1 (our own).

**Wikipedia:** [Quadric](https://en.wikipedia.org/wiki/Quadric). It says: “a quadric hypersurface (of dimension D) embedded in a higher dimensional space (of dimension D + 1) is defined as the zero set of an irreducible polynomial of degree two in D + 1 variables”

**Sources:**

- M. Berger, Geometry II (1987)

### Adding one point at infinity makes the real projective line a compact circle

**Remember:** Defining ℝℙ¹ as lines through 0 in ℝ² compactifies ℝ into S¹ and makes every PGL(2, ℝ) map a homeomorphism.

*Makes the theorem clean to state or prove.* Rank \#5627. MSC 51H10 (Topological linear incidence structures), 51H20. arXiv math.MG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The real projective line ℝℙ¹ is the space of one-dimensional linear subspaces of ℝ² with the quotient topology, equivalently ℝ ∪ {∞} obtained by one-point compactification.

**Problem.** ℝℙ¹ is homeomorphic to the circle S¹, and every linear fractional transformation x ↦ (ax + b)/(cx + d) with ad − bc ≠ 0 extends uniquely to a homeomorphism of ℝℙ¹.

**How the definition helps.** Viewing ℝℙ¹ as lines in ℝ² lets any invertible 2×2 matrix act linearly and continuously on ℝ² \\ {0} without ever dividing by zero, eliminating pole singularities at x = −d/c (our own). Identifying antipodal points of S¹ gives the homeomorphism ℝℙ¹ ≅ S¹ (our own).

**Wikipedia:** [Real projective line](https://en.wikipedia.org/wiki/Real_projective_line). It says: “a real projective line P(R) is defined as the set of all one-dimensional linear subspaces of a two-dimensional vector space over the reals. The automorphisms of a real projective line are called projective transformations, homographies, or linear fractional transformations. They form the projective linear group PGL(2, R).”

**Sources:**

- M. Berger, Geometry I (1987)

### The affine group splits every affine motion into a linear map and a translation

**Remember:** Defining the affine group as V ⋊ GL(V) makes translations a normal sharply transitive subgroup.

*True by definition.* Rank \#5033. MSC 51J05 (General theory of incidence groups), 51N10. arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The general affine group Aff(V) of an affine space over a vector space V is the group of all invertible maps x ↦ Ax + b with A ∈ GL(V) and b ∈ V, structured as the semidirect product V ⋊ GL(V).

**Problem.** The translations form a normal subgroup acting sharply transitively on points, with quotient Aff(V)/V ≅ GL(V), and over ℝ every bijection sending lines to lines belongs to Aff(ℝⁿ) for n ≥ 2 (Fundamental Theorem of Affine Geometry).

**How the definition helps.** Conjugating a translation x ↦ x + v by x ↦ Ax + b yields x ↦ x + Av, so translations are normal immediately, while fixing the origin isolates GL(V) as a complementary point stabilizer (our own). Proving that line-preserving bijections are automatically semilinear is the deep synthetic work (our own).

**Wikipedia:** [Affine group](https://en.wikipedia.org/wiki/Affine_group). It says: “the affine group or general affine group of any affine space is the group of all invertible affine transformations from the space into itself. In the case of a Euclidean space (where the associated field of scalars is the real numbers), the affine group consists of those functions from the space to itself such that the image of every line is a line.”

**Sources:**

- M. Berger, Geometry I (1987)

### Sharply transitive group actions turn incidence geometries into coset spaces

**Remember:** A sharply transitive group action identifies points with group elements so lines become subgroup cosets.

*True by definition.* Rank \#6530. MSC 51J05 (General theory of incidence groups), 20B05. arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A group action of G on a set S is a homomorphism G → Sym(S); the action is regular (sharply transitive) if for every pair of points x, y ∈ S there is a unique g ∈ G with g·x = y.

**Problem.** Whenever a group G acts regularly on the points of an incidence geometry by automorphisms, choosing a basepoint identifies the point set with G and turns every line family into left cosets of subsets of G (an incidence group).

**How the definition helps.** Sharp transitivity makes the orbit map g ↦ g·x₀ a G-equivariant bijection G → S, so the group multiplication itself transfers lines through x₀ to all points by left translation (our own). Characterizing which partitions of G into subgroups give projective or kinematic spaces is the core theory of incidence groups (our own).

**Wikipedia:** [Group action](https://en.wikipedia.org/wiki/Group_action). It says: “an action of a group G on a set S is, loosely speaking, an operation that takes an element of G and an element of S and produces another element of S. More formally, it is a group homomorphism from G to the automorphism group of S”

**Sources:**

- H. Karzel and H.-J. Kroll, Geschichte der Geometrie seit Hilbert (1988)

### Dual numbers lift spherical trigonometry into spatial screw kinematics

**Remember:** Adjoining ε² = 0 turns angles and shifts into dual angles θ + εd, lifting spherical laws to 3D screws.

*Makes the theorem clean to state or prove.* Rank \#7405. MSC 51J15 (Kinematic spaces), 51K10. arXiv math.MG, math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The dual numbers are the 2-dimensional commutative real algebra ℝ\[ε\]/(ε²) of elements a + bε with ε² = 0 and ε ≠ 0, satisfying (a + bε)(c + dε) = ac + (ad + bc)ε.

**Problem.** Kotelynikov–Study transference principle: replacing real angles θ by dual angles θ + εd automatically transforms every theorem of spherical trigonometry into a theorem on spatial lines and rigid screw motions.

**How the definition helps.** Because ε² = 0 truncates every analytic function at first order, f(a + bε) = f(a) + b f′(a)ε carries both a rotation angle and its paired translational pitch along the same axis simultaneously (our own). Unit dual vectors then encode directed lines in ℝ³ as points on the dual unit sphere (our own).

**Wikipedia:** [Dual number](https://en.wikipedia.org/wiki/Dual_number). It says: “They are expressions of the form a + bε, where a and b are real numbers, and ε is a symbol taken to satisfy ε2=0 with ε≠0. Dual numbers can be added component-wise, and multiplied by the formula (a+bε)(c+dε)=ac+(ad+bc)ε”

**Sources:**

- E. Study, Geometrie der Dynamen (1903)

### Double-centering a squared-distance matrix tests Euclidean embeddability

**Remember:** Storing squared distances d<sub>ij</sub>² lets double-centering −½ JDJ recover the Gram matrix to test PSD.

*True by definition.* Rank \#2187. MSC 51K05 (General theory of distance geometry), 15B48. arXiv math.MG, math.OC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Euclidean distance matrix of points x₁, …, x<sub>n</sub> ∈ ℝ<sup>k</sup> is the symmetric n×n matrix D with entries D<sub>ij</sub> = ‖x<sub>i</sub> − x<sub>j</sub>‖², the squares of the pairwise Euclidean distances.

**Problem.** Schoenberg's theorem: a symmetric hollow matrix D is a Euclidean distance matrix in ℝ<sup>k</sup> iff its double-centered matrix G = −½ J D J (where J = I − (1/n)11ᵀ) is positive semidefinite of rank at most k, and the point configuration is unique up to rigid motion.

**How the definition helps.** Using squared distances turns ‖x<sub>i</sub> − x<sub>j</sub>‖² = ‖x<sub>i</sub>‖² + ‖x<sub>j</sub>‖² − 2⟨x<sub>i</sub>, x<sub>j</sub>⟩ into a rank-2 border plus −2 times the Gram matrix; multiplying on both sides by the centering projector J kills the rank-2 terms and isolates the Gram matrix G = XᵀX (our own). Eigendecomposition of G then directly reconstructs the coordinates X (our own).

**Wikipedia:** [Euclidean distance matrix](https://en.wikipedia.org/wiki/Euclidean_distance_matrix). It says: “Euclidean distance matrices are closely related to Gram matrices (matrices of dot products, describing norms of vectors and angles between them). The latter are easily analyzed using methods of linear algebra. This allows to characterize Euclidean distance matrices and recover the points x1,x2,…,xn that realize it.”

**Sources:**

- I. J. Schoenberg, Remarks to Maurice Fréchet's article (1935)

### The Cayley–Menger determinant tests Euclidean embeddability and volume

**Remember:** Bordering the squared-distance matrix with 1s computes n-simplex volume and decides Euclidean embeddability.

*True by definition.* Rank \#6576. MSC 51K05 (General theory of distance geometry), 51M25. arXiv math.MG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For n + 1 points with pairwise distances dᵢⱼ, the Cayley–Menger matrix borders the (n + 1)×(n + 1) squared-distance matrix (dᵢⱼ²) by a top row and left column of 1s with 0 in the corner; its determinant is the Cayley–Menger determinant.

**Problem.** The squared volume of a Euclidean n-simplex is ((−1)ⁿ⁺¹ / (2ⁿ (n!)²)) times its Cayley–Menger determinant, generalizing Heron's formula, and alternating principal minor signs characterize Euclidean distance matrices (Menger–Schoenberg).

**How the definition helps.** Expressing dᵢⱼ² = ‖xᵢ‖² + ‖xⱼ‖² − 2xᵢ·xⱼ and subtracting the first row/column converts the bordered determinant directly into the Gram determinant of edge vectors (our own). Positive semidefiniteness of that Gram matrix both computes the squared simplex volume and gives exact necessary and sufficient conditions for metric embedding into ℝⁿ (our own).

**Wikipedia:** [Cayley–Menger determinant](https://en.wikipedia.org/wiki/Cayley%E2%80%93Menger_determinant). It says: “These relations served multiple purposes, such as generalising Heron's Formula, as well as computing the content of an n-dimensional simplex, and ultimately, in the field of distance geometry, determining whether any real symmetric matrix is a Euclidean distance matrix for some n+1 points.”

**Sources:**

- A. Cayley, On a theorem in the geometry of position, Cambridge Math. J. 2 (1841) 267–271
- K. Menger, Untersuchungen über allgemeine Metrik, Math. Ann. 100 (1928) 75–163

### Zero Gaussian curvature makes every developable surface locally flat and ruled

**Remember:** Setting Gaussian curvature K = 0 forces a smooth surface to be locally flat and ruled by straight lines.

*True by definition.* Rank \#5067. MSC 51L20 (Geometry of orders of surfaces), 53A05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A developable surface in ℝ³ is a smooth surface whose Gaussian curvature vanishes identically (K ≡ 0)—equivalently the envelope of a one-parameter family of tangent planes.

**Problem.** Every smooth developable surface in ℝ³ is locally isometric to the Euclidean plane and decomposes on open dense pieces into planes, cylinders, cones, and tangent developables of space curves.

**How the definition helps.** Since K = κ₁κ₂ = 0, the Gauss map has rank at most 1, so its fibers are straight rulings along which the tangent plane is constant, allowing the surface to unroll onto ℝ² without stretching (our own). Classifying how the rulings' envelope degenerates yields the four local models (our own).

**Wikipedia:** [Developable surface](https://en.wikipedia.org/wiki/Developable_surface). It says: “a developable surface (historically called a torse) is a smooth surface with zero Gaussian curvature. That is, it is a surface that can be flattened onto a plane without distortion”

**Sources:**

- M. P. do Carmo, Differential Geometry of Curves and Surfaces (1976)

### All-umbilic surfaces must be planes or spheres, and χ ≠ 0 forces an umbilic

**Remember:** Defining umbilics by κ₁ = κ₂ makes all-umbilic surfaces spheres or planes and forces one whenever χ ≠ 0.

*True by definition.* Rank \#5668. MSC 51L20 (Geometry of orders of surfaces), 53A05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An umbilical point on a smooth surface in ℝ³ is a point where all normal curvatures are equal, so the two principal curvatures coincide (κ₁ = κ₂) and every tangent direction is principal.

**Problem.** Every connected smooth all-umbilic surface in ℝ³ is an open subset of a plane or sphere, and every smoothly embedded closed surface with nonzero Euler characteristic has at least one umbilical point.

**How the definition helps.** When κ₁ = κ₂ everywhere, the shape operator is λI and the Codazzi–Mainardi equations force dλ = 0 immediately, giving constant curvature λ (a plane if λ = 0 or a sphere of radius 1/\|λ\|) (our own). Away from umbilics, principal directions define a smooth line field whose singularities must sum to χ(S) by Poincaré–Hopf, forcing an umbilic whenever χ ≠ 0 (our own).

**Wikipedia:** [Umbilical point](https://en.wikipedia.org/wiki/Umbilical_point). It says: “The sphere is the only surface with non-zero curvature where every point is umbilic.”

**Sources:**

- M. P. do Carmo, Differential Geometry of Curves and Surfaces (1976)

### Supporting lines define convex curves without differentiability

**Remember:** Requiring a supporting line at every point characterizes convex curves and gives finite length without C¹.

*True by definition.* Rank \#7449. MSC 51L05 (Geometry of orders of nondifferentiable curves), 52A10. arXiv math.MG. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A convex curve is a plane curve that admits a supporting line through each of its points—a line meeting the curve at that point with the entire curve lying in one closed half-plane.

**Problem.** Every bounded convex curve has well-defined finite arc length, admits left and right tangents everywhere (unique tangents outside a countable set), and meets any straight line not containing a segment of it in at most two points.

**How the definition helps.** Supporting lines force the tangent angle to be monotone along the curve, so monotone-function theory immediately grants one-sided tangents everywhere, unique tangents almost everywhere, and bounded total turning ≤ 2π without assuming C¹ smoothness (our own). Inscribed polygons then converge monotonically in length to the curve's perimeter (our own).

**Wikipedia:** [Convex curve](https://en.wikipedia.org/wiki/Convex_curve). It says: “a convex curve is a plane curve that has a supporting line through each of its points.”

**Sources:**

- T. Bonnesen and W. Fenchel, Theorie der konvexen Körper (1934)

### Three-point circle limits define osculating circles and curvature synthetically

**Remember:** Defining the osculating circle as the 3-point circumcircle limit gives direct curvature and 4-point vertices.

*True by definition.* Rank \#7491. MSC 51L10 (Directly differentiable curves in geometric order structures), 53A04. arXiv math.MG, math.DG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The osculating circle of a plane curve at a point p is the limit of the unique circle passing through p and two nearby curve points q, r as q, r → p (degenerate to the tangent line at an inflection point).

**Problem.** At every regular point, the osculating circle achieves at least 3-point contact with the curve and crosses the curve at p except at vertices (where contact order reaches at least 4).

**How the definition helps.** Because any three noncollinear points determine a unique circle, taking the limit defines curvature κ = 1/R synthetically without coordinates; crossing vs. non-crossing follows immediately from whether the signed curvature is locally monotone or attains an extremum (our own). Proving existence of this direct limit characterizes twice-differentiable curves in geometric order theory (our own).

**Wikipedia:** [Osculating circle](https://en.wikipedia.org/wiki/Osculating_circle). It says: “the osculating circle of a sufficiently smooth plane curve at a given point p on the curve has been traditionally defined as the circle passing through p and a pair of additional points on the curve infinitesimally close to p.”

**Sources:**

- O. Haupt and H. Künneth, Geometrische Ordnungen (1967)

### Curvature extrema give every simple closed curve at least four vertices

**Remember:** Calling local curvature extrema vertices forces a simple closed curve to have at least two maxima and two minima.

*Makes the theorem clean to state or prove.* Rank \#9177. MSC 51L15 (n-vertex theorems via direct methods), 53A04. arXiv math.DG, math.MG. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A vertex of a smooth plane curve is a point where its signed curvature κ attains a local extremum (so κ′ = 0 with a sign change).

**Problem.** Four-vertex theorem: every simple, closed, smooth plane curve has at least four vertices — at least two local maxima and at least two local minima of curvature.

**How the definition helps.** On a closed curve, continuous curvature attains a global maximum and minimum; if there were no other vertices, the curve would split into two arcs of monotone curvature (our own). On a convex curve, integrating κ′ times a linear function vanishing at those two points gives a nonzero integral against zero by integration by parts, forcing a third and hence fourth sign change (our own). Kneser's circle-nesting argument extends the theorem to all simple closed curves (our own).

**Wikipedia:** [Four vertex theorem](https://en.wikipedia.org/wiki/Four_vertex_theorem). It says: “In geometry, the four vertex theorem states that the curvature along a simple, closed, smooth plane curve has at least four local extrema (specifically, at least two local maxima and at least two local minima).”

**Sources:**

- S. Mukhopadhyaya, New methods in the geometry of a plane arc I, Bull. Calcutta Math. Soc. 1 (1909) 31–37
- D. DeTurck, H. Gluck, D. Pomerleano, and D. S. Vick, The four vertex theorem and its converse, Notices AMS 54 (2007) 192–207

### Constant width fixes every perpendicular chord length and forces six vertices

**Remember:** Keeping parallel supporting lines at fixed width w makes normal chords doubly normal and fixes perimeter πw.

*True by definition.* Rank \#9218. MSC 51L05 (Geometry of orders of nondifferentiable curves), 52A10. arXiv math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A curve of constant width w is a simple closed plane curve for which the distance between every pair of parallel supporting lines equals the constant w in all directions.

**Problem.** Every curve of constant width w is convex, every chord connecting opposite supporting contact points is perpendicular to both supporting lines of length w, its perimeter equals πw (Barbier), and if smooth it has at least six vertices.

**How the definition helps.** Because the support function satisfies h(θ) + h(θ + π) = w, differentiating once gives h′(θ) + h′(θ + π) = 0 so opposite contact points share a common normal line, and integrating gives perimeter ∫ h(θ) dθ = πw (our own). Differentiating twice shows opposite radii of curvature sum to w, forcing alternating extrema in antipodal pairs—at least six vertices (our own).

**Wikipedia:** [Curve of constant width](https://en.wikipedia.org/wiki/Curve_of_constant_width). It says: “a curve of constant width is a simple closed curve in the plane whose width (the distance between parallel supporting lines) is the same in all directions.”

**Sources:**

- H. Martini, L. Montejano, and D. Oliveros, Bodies of Constant Width (2019)

### Three-point plane limits define osculating planes and spatial flattening points

**Remember:** Taking the limit of 3-point planes captures second-order contact directly and detects torsion zeros.

*True by definition.* Rank \#10637. MSC 51L10 (Directly differentiable curves in geometric order structures), 53A04. arXiv math.DG, math.MG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The osculating plane of a space curve at a point p with nonzero curvature is the limiting plane through p and two converging curve points (equivalently spanned by the tangent and principal normal vectors), having second-order contact with the curve.

**Problem.** A connected space curve of nonzero curvature lies in a single plane iff its osculating plane is constant (torsion τ ≡ 0), and the curve crosses its osculating plane whenever τ ≠ 0, failing to cross only at flattening points (4-point plane contact).

**How the definition helps.** Expanding the curve in its Frenet frame makes distance from the osculating plane behave like (κτ/6)s³, so nonzero torsion forces a cubic sign change across the plane while τ = 0 raises contact to order 4 (our own). Direct 3-point plane limits define this contact structure even for curves in projective 3-space (our own).

**Wikipedia:** [Osculating plane](https://en.wikipedia.org/wiki/Osculating_plane). It says: “an osculating plane is a plane in a Euclidean space or affine space which meets a submanifold at a point in such a way as to have a second order of contact at the point.”

**Sources:**

- M. P. do Carmo, Differential Geometry of Curves and Surfaces (1976)

### Evolute arc length nests osculating circles on monotone-curvature arcs

**Remember:** Osculating-circle centers trace the evolute with arc length \|R₂ − R₁\|, exceeding center distance so circles nest.

*True by definition.* Rank \#12486. MSC 51L05 (Geometry of orders of nondifferentiable curves), 53A04. arXiv math.DG, math.MG. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The osculating circle of a smooth plane curve at p is the tangent circle matching its curvature κ(p), with radius R = 1/\|κ(p)\| and center on the inner normal; the locus of centers is the evolute.

**Problem.** Tait–Kneser theorem: along any smooth plane curve arc whose curvature is strictly monotone, the osculating circles are pairwise disjoint and strictly nested inside one another.

**How the definition helps.** When curvature is strictly monotone, the evolute arc length between two centers equals the exact radius difference \|R₂ − R₁\| (our own). Since a curved evolute arc is strictly longer than the straight chord between its endpoints, the center distance is less than \|R₂ − R₁\|, which is the exact condition for one circle to lie strictly inside the other (our own).

**Wikipedia:** [Tait–Kneser theorem](https://en.wikipedia.org/wiki/Tait%E2%80%93Kneser_theorem). It says: “For curves with monotone curvature, the arc length along the evolute between two centers equals the difference in radii of the corresponding circles.”

**Sources:**

- P. G. Tait, Note on the circles of curvature of a plane curve, Proc. Edinburgh Math. Soc. 14 (1896) 403
- A. Kneser, Bemerkungen über die Anzahl der Extrema der Krümmung auf geschlossenen Kurven (1912)

### Quadratic towers prove doubling the cube and angle trisection impossible

**Remember:** Characterizing constructible lengths by iterated square roots forces \[ℚ(α):ℚ\] = 2ʳ, ruling out degree-3 roots.

*True by definition.* Rank \#1059. MSC 51M15 (Geometric constructions in real or complex geometry), 12F05. arXiv math.MG, math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A real number α is constructible with compass and straightedge from a unit segment if and only if it lies in a finite tower of quadratic field extensions ℚ = K₀ ⊂ K₁ ⊂ ⋯ ⊂ Kₙ with \[Kⱼ : Kⱼ₋₁\] = 2.

**Problem.** Wantzel's theorem: doubling the cube (constructing ∛2) and trisecting a 60° angle (constructing cos 20°) are impossible with compass and straightedge.

**How the definition helps.** Every line-line, line-circle, or circle-circle intersection solves at most a quadratic equation over existing coordinates, so each step multiplies the field degree by 1 or 2 (our own). By the tower law, every constructible number has degree a power of two over ℚ (our own). Since x³ − 2 and 8x³ − 6x − 1 are irreducible cubics over ℚ, their degree 3 is not a power of 2, ending two-millennia-old geometric problems in one line (our own).

**Wikipedia:** [Constructible number](https://en.wikipedia.org/wiki/Constructible_number). It says: “It follows from this decomposition that the degree of the field extension \[ℚ(γ):ℚ\] is 2ʳ, where r counts the number of quadratic extension steps.”

**Sources:**

- P. L. Wantzel, Recherches sur les moyens de reconnaître si un problème de géométrie peut se résoudre avec la règle et le compas, J. Math. Pures Appl. 2 (1837) 366–372
- R. Courant and H. Robbins, What Is Mathematics? (1941)

### Inverting at a vertex turns Ptolemy into the triangle inequality

**Remember:** Inversion about A rescales XY to XY/(AX·AY), turning the triangle inequality B′D′ ≤ B′C′ + C′D′ into Ptolemy.

*True by definition.* Rank \#3540. MSC 51M04 (Elementary problems in Euclidean geometries), 51B10. arXiv math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Inversion in the unit circle about A sends each point X ≠ A to the point X′ on ray AX with AX·AX′ = 1.

**Problem.** For four distinct points A, B, C, D of the plane, AC × BD ≤ AB × CD + AD × BC. Equality holds exactly when C′ lies between B′ and D′, where the primes denote inversion about A.

**How the definition helps.** Inversion rescales distances by X′Y′ = XY/(AX·AY) (our own). With this rescaling, the triangle inequality B′D′ ≤ B′C′ + C′D′ becomes Ptolemy’s inequality after multiplying by AB·AC·AD. The rescaling formula follows from similar triangles, or from signed reciprocals when X and Y lie on one line through A (our own). Equality in the triangle inequality holds exactly when C′ lies between B′ and D′.

**Wikipedia:** [Ptolemy's inequality](https://en.wikipedia.org/wiki/Ptolemy%27s_inequality). It says: “the triangle equality for these three points (from which Ptolemy's inequality may be derived) also becomes an equality.”

**Paper or page:** [Ptolemy's Theorem](https://proofwiki.org/wiki/Ptolemy's_Theorem). It says: “AB × CD + AD × BC = AC × BD”

**Sources:** none listed.

### Steiner symmetrization shrinks perimeter while keeping area fixed

**Remember:** Centering perpendicular chords across a mirror keeps area fixed while shrinking perimeter unless circular.

*True by definition.* Rank \#3578. MSC 51M16 (Inequalities and extremum problems in real or complex geometry), 52A40. arXiv math.MG. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given a compact plane region K and a line ℓ, the Steiner symmetrization of K across ℓ replaces each nonempty intersection of K with a line perpendicular to ℓ by a centered closed segment of the same total length.

**Problem.** Isoperimetric inequality: among all closed plane curves of length L, the circle encloses the unique maximum area A = L²/(4π), so 4πA ≤ L² with equality only for circles.

**How the definition helps.** By Cavalieri's principle, sliding each slice preserves total area, while centering top and bottom arcs strictly lowers arc length by the triangle inequality unless K is already symmetric across ℓ (our own). Any maximizer must therefore be symmetric across every direction, forcing it to be a disk (our own). The analytical work shifts to proving that a maximizer exists, via Blaschke's selection theorem (our own).

**Wikipedia:** [Isoperimetric inequality](https://en.wikipedia.org/wiki/Isoperimetric_inequality). It says: “The first progress toward the solution was made by Swiss geometer Jakob Steiner in 1838, using a geometric method later named Steiner symmetrisation. Steiner showed that if a solution existed, then it must be the circle.”

**Sources:**

- J. Steiner, Einfache Beweise der isoperimetrischen Hauptsätze, J. Reine Angew. Math. 18 (1838) 281–296
- R. Osserman, The isoperimetric inequality, Bull. Amer. Math. Soc. 84 (1978) 1182–1238

### Beltrami–Klein chords give infinitely many hyperbolic parallels

**Remember:** Taking open disk chords as hyperbolic lines makes infinitely many disjoint parallels through a point visual.

*True by definition.* Rank \#4201. MSC 51M09 (Elementary problems in hyperbolic and elliptic geometries), 51M10. arXiv math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In the Beltrami–Klein model, the points are the interior points of a Euclidean disk, and the lines are open chords, straight segments between two distinct boundary points. Two lines are parallel when their chords do not cross inside the disk.

**Problem.** Through a point off a given line, infinitely many lines miss the given line in the hyperbolic plane.

**How the definition helps.** In this model the claim is about straight segments in a disk (our own proof). The Euclidean parallel through the point misses the closed chord, and because the closed chord is compact, every nearby direction misses it too. The hard part is proving that the chord model is the hyperbolic plane.

**Wikipedia:** [Beltrami–Klein model](https://en.wikipedia.org/wiki/Beltrami%E2%80%93Klein_model). It says: “Many hyperbolic lines through point P not intersecting line a in the Beltrami–Klein model”

**Sources:**

- [Eugenio Beltrami, Teoria fondamentale degli spazii di curvatura costante, Annali di Matematica Pura ed Applicata 2 (1868)](https://doi.org/10.1007/BF02419615)

### Sending an endpoint to ∞ straightens Poincaré half-plane geodesics

**Remember:** Möbius isometries turn any orthogonal semicircle into a vertical line, where ∫\|dz\|/y ≥ \|Δ ln y\| proves shortest.

*Makes the theorem clean to state or prove.* Rank \#5100. MSC 51M09 (Elementary problems in hyperbolic and elliptic geometries), 51B10. arXiv math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Poincaré half-plane is the upper half-plane y &gt; 0, where the length of a path is ∫\|dz\|/y. An orthogonal arc is a semicircle centered on the boundary or a vertical line. These are the arcs of circles or lines that meet the boundary at right angles.

**Problem.** Each shortest path between two points of the Poincaré half-plane is a segment of an orthogonal arc.

**How the definition helps.** An isometry that moves one endpoint of an orthogonal arc to ∞ turns the arc into a vertical line (our own). Real fractional linear maps with positive determinant preserve lengths and angles, so they reduce the claim to a vertical segment (our own). On a vertical line the segment is the unique shortest path, because every path costs at least the change in log height. Through two distinct points there is exactly one orthogonal arc, which finishes the proof (our own).

**Wikipedia:** [Poincaré half-plane model](https://en.wikipedia.org/wiki/Poincar%C3%A9_half-plane_model). It says: “Euclidean half-circles whose origin is on the x-axis”

**Sources:** none listed.

### Dedekind completeness guarantees Euclid's two circles meet

**Remember:** Requiring least upper bounds on coordinate lines supplies √3 so Euclid's first-proposition circles intersect.

*Rules out counterexamples.* Rank \#6611. MSC 51M05 (Euclidean geometries (general) and generalizations), 51F05. arXiv math.MG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A line is Dedekind complete when every nonempty set of its coordinates that is bounded above has a least upper bound. Completeness fills gaps such as √3, where circles over the rational line could pass through each other without meeting (our own).

**Problem.** In a Euclidean plane with complete coordinate lines, the two circles in Euclid’s first proposition meet. An equilateral triangle exists on every nonzero segment.

**How the definition helps.** Completeness supplies √3, which the rational line lacks (our own example). With segment endpoints (0, 0) and (1, 0), the point (1/2, √3/2) lies at distance 1 from both, so the two circles meet there.

**Wikipedia:** [Euclidean geometry](https://en.wikipedia.org/wiki/Euclidean_geometry), [Hilbert's axioms](https://en.wikipedia.org/wiki/Hilbert%27s_axioms). It says: “His axioms, however, do not guarantee that the circles actually intersect, because they do not assert the geometrical property of continuity, which in Cartesian terms is equivalent to the completeness property of the real numbers.”

**Sources:**

- [D. Hilbert, Grundlagen der Geometrie, Teubner, Leipzig (1899); English translation The Foundations of Geometry by E. J. Townsend (1902)](https://archive.org/details/abr1237.0180.001.umich.edu)

### Eudoxus's ratio test proves Euclid's triangle area theorem

**Remember:** Testing a:b = c:d by all integer comparisons ma ⋛ nb turns proportional areas into comparing stacked copies.

*True by definition. Confidence: medium.* Rank \#7536. MSC 51M04 (Elementary problems in Euclidean geometries), 01A20. arXiv math.HO, math.MG. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Take positive magnitudes a, b of one kind and c, d of one kind. In Eudoxus’s definition, the ratios a:b and c:d are equal when a test holds for all positive integers m and n. The test is that ma is less than, equal to or greater than nb exactly as mc is to nd.

**Problem.** Triangles with the same height have areas in the same ratio as their bases. This is Book VI, Proposition 1 of Euclid’s Elements.

**How the definition helps.** By the definition it suffices to compare whole-number multiples (our own reading). At a fixed height, m copies of a base placed end to end give m times the triangle’s area. Equal bases at the same height give equal areas and a longer base gives a larger area, so each comparison of base multiples matches the comparison of area multiples.

**Wikipedia:** [Eudoxus of Cnidus](https://en.wikipedia.org/wiki/Eudoxus_of_Cnidus). It says: “This means that a/b = c/d if and only if the ratios n/m that are larger than a/b are the same as the ones that are larger than c/d, and likewise for "equal" and "smaller".”

**Paper or page:** [Areas of Triangles and Parallelograms Proportional to Base](https://proofwiki.org/wiki/Areas_of_Triangles_and_Parallelograms_Proportional_to_Base). It says: “Then: AC : CD = △ABC : △ACD = □EC : □CF”

**Sources:** none listed.

### The Schläfli symbol {p, q, r} reduces regular 4-polytopes to six

**Remember:** Encoding regular 4-polytopes by {p, q, r} turns existence into dihedral sum r·θ &lt; 2π, leaving six solutions.

*Makes the theorem clean to state or prove.* Rank \#7571. MSC 51M20 (Polyhedra and polytopes; regular figures, division of spaces), 52B15, 52B11. arXiv math.MG. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Schläfli symbol is defined one dimension at a time. {p} is the regular polygon with p sides. {p, q} is the regular polyhedron whose faces are {p}, with q of them at each vertex; the cube is {4, 3}. {p, q, r} is the regular polytope of dimension 4 whose 3-dimensional faces, called cells, are {p, q}, with r of them around each edge; the cube of dimension 4 is {4, 3, 3}.

**Problem.** Schläfli's theorem: there are exactly six convex regular polytopes of dimension 4, with the symbols {3, 3, 3}, {4, 3, 3}, {3, 3, 4}, {3, 4, 3}, {5, 3, 3} and {3, 3, 5}. A symbol {p, q, r} can occur only if r times the dihedral angle of {p, q} (the angle between two faces at an edge) is less than 2π, that is, if sin(π/p) sin(π/r) &gt; cos(π/q).

**How the definition helps.** The symbol turns the question into arithmetic (our own calculation). The r cells around an edge must leave a gap to fold into the fourth dimension, as the q faces at a vertex of a polyhedron do. The dihedral angles of the tetrahedron, cube, octahedron, dodecahedron and icosahedron are about 70.5°, 90°, 109.5°, 116.6° and 138.2°. So r is 3, 4 or 5 for the tetrahedron, only 3 for the other three, and impossible for the icosahedron: six symbols. Four cubes fill exactly 2π and tile space as {4, 3, 4}. The work is to build each polytope, above all {3, 4, 3}, {5, 3, 3} and {3, 3, 5}, with 24, 120 and 600 cells. Schläfli found them in 1850–1852, and his book appeared in 1901.

**Wikipedia:** [Schläfli symbol](https://en.wikipedia.org/wiki/Schl%C3%A4fli_symbol), [Regular 4-polytope](https://en.wikipedia.org/wiki/Regular_4-polytope). It says: “A regular 4-dimensional polytope, with r {p,q} regular polyhedral cells around each edge is represented by {p,q,r}.”

**Sources:**

- [L. Schläfli, Theorie der vielfachen Kontinuität, Birkhäuser, Basel, 1901 (written 1850–1852)](https://doi.org/10.1007/978-3-0348-5118-3)

### Isotropic scaling makes the Poincaré disk preserve Euclidean angles

**Remember:** Scaling tangents at z by 2/(1 − \|z\|²) cancels in the cosine ratio, keeping hyperbolic and Euclidean angles equal.

*True by definition.* Rank \#8359. MSC 51M09 (Elementary problems in hyperbolic and elliptic geometries). arXiv math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Poincaré disk measures a tangent vector at z by its Euclidean length times 2/(1 − \|z\|²). The factor is the same in every direction at z.

**Problem.** Two smooth curves meeting with nonzero tangent vectors in the Poincaré disk have the same hyperbolic and Euclidean angle.

**How the definition helps.** The hyperbolic inner product at z is the Euclidean one times a positive number, and that number cancels in the cosine formula for angles (our own). The work lies in proving that this disk models the hyperbolic plane (our own).

**Wikipedia:** [Beltrami–Klein model](https://en.wikipedia.org/wiki/Beltrami%E2%80%93Klein_model). It says: “This is in contrast to the Poincaré disk model, which is conformal.”

**Sources:** none listed.

### Identifying antipodal points makes two elliptic points fix one line

**Remember:** Gluing opposite sphere points turns points into 1D lines through 0, so every two points span one great circle.

*Makes the theorem clean to state or prove.* Rank \#9961. MSC 51M10 (Hyperbolic and elliptic geometries (general) and generalizations), 51M09. arXiv math.MG. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The elliptic plane is the sphere with each pair of antipodal (opposite) points glued into one point, and its lines are the great circles. Equivalently, its points are the lines through the sphere’s centre and its lines are the planes through the centre.

**Problem.** In the elliptic plane, any two distinct points lie on exactly one line, and any two distinct lines meet in exactly one point.

**How the definition helps.** Two distinct lines through the centre span exactly one plane, and two distinct planes through the centre meet in exactly one line (our own explanation). These are the two incidence statements.

**Wikipedia:** [Elliptic geometry](https://en.wikipedia.org/wiki/Elliptic_geometry). It says: “For example, the first and fourth of Euclid's postulates, that there is a unique line between any two points and that all right angles are equal, hold in elliptic geometry.”

**Sources:** none listed.

### Directed line angles mod 180° give one test for concyclicity

**Remember:** Measuring line turns modulo 180° merges same-side and opposite-side inscribed angles into one circle test.

*Makes the theorem clean to state or prove.* Rank \#11630. MSC 51M04 (Elementary problems in Euclidean geometries), 97G40. arXiv math.MG, math.HO. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The directed angle from line ℓ to line m is the counterclockwise turn that carries ℓ onto m, counted modulo 180°. Turns that differ by 180° count as equal, since a line has no preferred direction.

**Problem.** Take four distinct points P₁, P₂, P₃, P₄ with no three on a line. They lie on one circle exactly when the directed angle from P₃P₁ to P₃P₂ equals the directed angle from P₄P₁ to P₄P₂.

**How the definition helps.** Directed angles merge the two cases of the inscribed-angle theorem into one equality (our own explanation). For P₃ and P₄ on the same side of P₁P₂ the ordinary angles agree; on opposite sides they sum to 180°, and their signed turns then agree modulo 180°. The inscribed-angle theorem and its converse give the criterion.

**Wikipedia:** [Ellipse](https://en.wikipedia.org/wiki/Ellipse), [Inscribed angle](https://en.wikipedia.org/wiki/Inscribed_angle). It says: “The four points are on a circle, if and only if the angles at P₃ and P₄ are equal.”

**Sources:**

- [R. A. Johnson, Directed angles in elementary geometry, American Mathematical Monthly 24 (1917) 101–105](https://doi.org/10.1080/00029890.1917.11998288)

### Proper spherical triangles make polar duality swap sides and angles

**Remember:** Restricting sides and angles below π makes each polar triangle proper and swaps sides a with π − A cleanly.

*Rules out counterexamples. Confidence: medium.* Rank \#12135. MSC 51M09 (Elementary problems in hyperbolic and elliptic geometries), 51M10. arXiv math.MG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** On the unit sphere, a proper triangle has three vertices not on one great circle and sides that are the shorter great-circle arcs between them. Its interior angles are below π. Its polar triangle has as vertices the poles of the three side circles, each on the same side as the opposite vertex.

**Problem.** A proper spherical triangle with sides a, b, c and opposite angles A, B, C has perimeter below 2π and angle sum strictly between π and 3π. Its polar triangle is proper, with angles π − a, π − b, π − c and opposite sides π − A, π − B, π − C.

**How the definition helps.** The convention picks one triangle from the regions that three great circles cut out; for it the bounds hold, and its polar is again proper. So each identity for proper triangles gives a dual one by replacing A with π − a and a with π − A. Without the convention, the same three points bound triangles with a side longer than π, and the formulas need case changes (our own point).

**Wikipedia:** [Spherical trigonometry](https://en.wikipedia.org/wiki/Spherical_trigonometry). It says: “By convention, the sides of proper spherical triangles are less than π radians”

**Sources:**

- [I. Todhunter, Spherical Trigonometry, for the Use of Colleges and Schools, Macmillan (1878 edition)](https://archive.org/details/sphericaltrigon06todhgoog)

### Ideal vertices let hyperbolic triangles attain the maximal area π

**Remember:** Allowing boundary vertices with angle 0 lets the defect formula π − A − B − C reach its exact supremum π.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12506. MSC 51M09 (Elementary problems in hyperbolic and elliptic geometries), 51M25. arXiv math.MG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An ideal vertex of a hyperbolic triangle is a point at infinity where two sides approach each other but never meet. The angle at an ideal vertex counts as zero.

**Problem.** In the hyperbolic plane of curvature −1, the area of a triangle with angles A,B,C is π−A−B−C, including triangles with ideal vertices. Three ideal vertices give the maximum area π.

**How the definition helps.** With zero angles allowed, the area π − A − B − C reaches its bound π when all three vertices are ideal (our own explanation). Ordinary triangles have positive angles, so their area stays below π. The area formula comes from the Gauss–Bonnet theorem.

**Wikipedia:** [Hyperbolic triangle](https://en.wikipedia.org/wiki/Hyperbolic_triangle). It says: “The definition of a triangle can be generalized, permitting vertices on the ideal boundary of the plane while keeping the sides within the plane.”

**Sources:** none listed.

### Halving toward the orthocenter puts nine points on one circle

**Remember:** Shrinking the circumcircle by ½ toward orthocenter H lands directly on all nine special triangle points.

*True by definition.* Rank \#12864. MSC 51M04 (Elementary problems in Euclidean geometries). arXiv math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let H be the orthocenter of a triangle, where its altitudes meet. The nine-point circle is the circumcircle shrunk by half toward H: the set of midpoints of HP for P on the circumcircle.

**Problem.** The nine-point circle contains the side midpoints, the altitude feet, and the midpoints from H to the vertices.

**How the definition helps.** Shrinking by half toward H maps the circumcircle to a circle, so each of the nine points needs only a matching circumcircle point (our own). The vertices give the midpoints from H; with the circumcentre at 0 and H = A + B + C, the point −A gives the midpoint of BC (our own). The reflection of H in each side lies on the circumcircle, and its midpoint with H is the altitude foot (our own).

**Paper or page:** [Nine Point Circle Theorem](https://proofwiki.org/wiki/Nine_Point_Circle_Theorem). It says: “The nine points consisting of the feet of the altitudes, the midpoints of the sides, and the midpoints of the segments from the vertices to the orthocenter all lie on a single circle.”

**Sources:** none listed.

### Vertex-transitive symmetry cuts Archimedean solids to thirteen

**Remember:** Requiring global vertex-transitivity — not just matching local corners — excludes the 14th pseudo-solid.

*Rules out counterexamples.* Rank \#12879. MSC 51M20 (Polyhedra and polytopes; regular figures, division of spaces), 52B15. arXiv math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An Archimedean solid is a convex polyhedron with regular faces whose symmetries carry any vertex to any other vertex. The Platonic solids, the prisms and the antiprisms are left out. The same arrangement of faces at every vertex is not enough.

**Problem.** Up to similarity, there are exactly thirteen Archimedean solids.

**How the definition helps.** The symmetry condition removes the elongated square gyrobicupola. It has one triangle and three squares at every vertex, but its symmetries do not carry every vertex to every other. With only the local condition, it would be a fourteenth solid.

**Wikipedia:** [Archimedean solid](https://en.wikipedia.org/wiki/Archimedean_solid), [Elongated square gyrobicupola](https://en.wikipedia.org/wiki/Elongated_square_gyrobicupola). It says: “If only thirteen polyhedra are to be listed, the definition must use global symmetries of the polyhedron rather than local neighborhoods.”

**Sources:**

- [B. Grünbaum, An enduring error, Elemente der Mathematik 64 (2009) 89–101](https://doi.org/10.4171/EM/120)

### Winding densities restore Euler's formula for star polyhedra

**Remember:** Weighting vertices, faces, and sphere coverage by winding density turns V − E + F = 2 into Cayley's star formula.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13222. MSC 51M20 (Polyhedra and polytopes; regular figures, division of spaces), 55M25. arXiv math.MG. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The density of a face or vertex figure of a regular polyhedron is how many times it winds around its center; a pentagram has density 2. The density of the polyhedron is how many times its faces, projected radially onto the circumscribed sphere, cover a generic point.

**Problem.** Cayley's formula d<sub>v</sub>·V − E + d<sub>f</sub>·F = 2D holds for all nine regular polyhedra, convex and star. Here d<sub>v</sub> is the vertex-figure density and d<sub>f</sub> is the face density.

**How the definition helps.** Cayley's generalized Euler formula weights each vertex and face by its winding number, and twice the covering count D replaces the usual 2 on the right. For the small stellated dodecahedron, with pentagram faces and density 3, it reads 12 − 30 + 2·12 = 6 = 2·3 (our own check). For convex polyhedra all densities are one, which gives Euler's formula.

**Wikipedia:** [Kepler–Poinsot polyhedron](https://en.wikipedia.org/wiki/Kepler%E2%80%93Poinsot_polyhedron), [Euler characteristic](https://en.wikipedia.org/wiki/Euler_characteristic). It says: “This version holds both for convex polyhedra (where the densities are all 1) and the non-convex Kepler–Poinsot polyhedra.”

**Sources:**

- [A. Cayley, On Poinsot's four new regular solids, Philosophical Magazine 17 (1859) 123–128](https://doi.org/10.1080/14786445908642635)

### The Erlangen program defines each geometry by its symmetry group

**Remember:** Defining a geometry as invariants of a group G acting on X unifies Euclidean, affine, and projective hierarchies.

*Makes the theorem clean to state or prove.* Rank \#40. MSC 51N25 (Analytic geometry with other transformation groups), 51F25. arXiv math.MG, math.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In Felix Klein's Erlangen program, a geometry is a space X equipped with a transformation group G; its geometric properties and theorems are precisely the invariants preserved by G.

**Problem.** Subgroup inclusions Isom(ℝⁿ) ⊂ Aff(ℝⁿ) ⊂ PGL(n + 1, ℝ) organize Euclidean, affine, hyperbolic, and projective geometries into one hierarchy where every theorem of a larger group automatically holds in every smaller one.

**How the definition helps.** Shifting focus from axioms of points and lines to symmetry groups makes comparing geometries pure group theory (our own). Enlarging the group discards fragile invariants like length while revealing deeper ones like cross-ratio, and hyperbolic or elliptic geometries appear immediately as subgroups of projective transformations fixing a quadric (our own).

**Wikipedia:** [Erlangen program](https://en.wikipedia.org/wiki/Erlangen_program). It says: “Projective geometry was emphasized as the unifying frame for all other geometries considered by him. In particular, Euclidean geometry was more restrictive than affine geometry, which in turn is more restrictive than projective geometry.”

**Sources:**

- F. Klein, Vergleichende Betrachtungen über neuere geometrische Forschungen (Erlanger Programm) (1872)
- R. W. Sharpe, Differential Geometry: Cartan's Generalization of Klein's Erlangen Program (1997)

### Subspace coordinates make any two projective lines meet once

**Remember:** Defining ℙ²(k) points and lines as 1D and 2D subspaces of k³ makes 2 + 2 − 3 = 1 prove every pair meets once.

*True by definition.* Rank \#315. MSC 51N15 (Projective analytic geometry), 51A05. arXiv math.MG, math.AG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In the projective plane over a field k, points are the one-dimensional subspaces of k³ and lines are the two-dimensional subspaces, and a point lies on a line when it is contained in it.

**Problem.** Any two distinct lines of a projective plane over a field meet in exactly one point.

**How the definition helps.** Two distinct two-dimensional subspaces span k³, so by the dimension formula their intersection has dimension 2 + 2 − 3 = 1 (our own proof). That intersection is exactly one projective point.

**Wikipedia:** [Projective space](https://en.wikipedia.org/wiki/Projective_space). It says: “For example, in affine geometry, two distinct lines in a plane intersect in at most one point, while, in projective geometry, they intersect in exactly one point.”

**Sources:** none listed.

### Three-point normalization makes the cross-ratio classify four points

**Remember:** Sending three collinear points to ∞, 0, 1 leaves the fourth's image as the sole projective invariant.

*True by definition.* Rank \#2224. MSC 51N15 (Projective analytic geometry). arXiv math.MG. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** On a real projective line, send the first three of four distinct points to ∞, 0 and 1 by the unique projective map that does so. The cross-ratio is the point where the fourth lands.

**Problem.** Two ordered quadruples of distinct points have equal cross-ratios exactly when a projective map matches them point for point.

**How the definition helps.** If two quadruples have the same cross-ratio, the first normalizing map followed by the inverse of the second matches them point for point (our own). Conversely, if a projective map M matches them, the second normalizing map composed with M normalizes the first quadruple, so by uniqueness both fourth points land at the same place. The work lies in proving that the three-point map exists and is unique (our own).

**Wikipedia:** [Projective frame](https://en.wikipedia.org/wiki/Projective_frame). It says: “In the case of a projective line, a frame consists of three distinct points.”

**Sources:** none listed.

### In the projective plane, ellipse, parabola, and hyperbola are one curve

**Remember:** Nonempty xᵀQx = 0 has signature (2, 1), so all conics are projectively equivalent and differ only at infinity.

*Makes the theorem clean to state or prove.* Rank \#2818. MSC 51N15 (Projective analytic geometry), 14H50. arXiv math.MG, math.AG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A real nondegenerate conic is a nonempty set of projective points \[x\] with xᵀQx = 0, for an invertible symmetric real matrix Q.

**Problem.** A projective transformation carries any nondegenerate conic in the real projective plane to any other. Once a line at infinity is chosen, the conic is an ellipse, parabola or hyperbola as it misses, touches or crosses that line.

**How the definition helps.** Because the conic is nonempty, Q has two eigenvalues of one sign and one of the other (our own). Sylvester’s law of inertia then brings Q, up to sign, to diag(1, 1, −1), so a projective map carries any of these conics to any other. The affine type then depends only on whether the conic misses, touches or crosses the chosen line at infinity (our own explanation).

**Wikipedia:** [Conic section](https://en.wikipedia.org/wiki/Conic_section). It says: “By extending the Euclidean plane to include a line at infinity, obtaining a projective plane, the apparent difference vanishes”

**Sources:** none listed.

### A basis and its sum fix a unique projective transformation

**Remember:** Adding the basis-sum point locks relative homogeneous scales, so four general points fix one projective map.

*True by definition.* Rank \#7608. MSC 51N15 (Projective analytic geometry), 51A05. arXiv math.MG. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In the real projective plane, a point is a nonzero vector up to scaling, and an invertible linear map induces a projective map. An ordered projective frame is the points of three basis vectors followed by the point of their sum. The sum fixes the relative scales of the three basis vectors.

**Problem.** Exactly one projective map takes one ordered frame to another. Equivalently, two ordered sets of four points with no three collinear determine one such map.

**How the definition helps.** The linear map sending one basis to the other also sends sum to sum, which gives existence (our own). A map fixing the three basis points can rescale each basis vector, but fixing their sum forces one common scale, which fixes every point. For four points with no three collinear, the fourth has three nonzero coefficients, which can be absorbed into the basis vectors (our own).

**nLab:** [projective frame](https://ncatlab.org/nlab/show/projective+frame). It says: “and such that p₀ = p(e₁+…+eₙ₊₁).”

**Sources:** none listed.

### Affine spaces as level sets give unique linear extensions

**Remember:** Viewing kⁿ as the t = 1 slice of kⁿ⁺¹ extends every affine map uniquely to a matrix.

*True by definition.* Rank \#7643. MSC 51N10 (Affine analytic geometry), 15A04. arXiv math.MG, math.CT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** An affine space is the level set where a linear map from a vector space onto its field k equals 1. An affine map is the restriction of a linear map that preserves the value in k. The affine space kⁿ is the slice t = 1 of kⁿ⁺¹, where t is the last coordinate.

**Problem.** Every affine map from kⁿ to kᵐ extends uniquely to a linear map from kⁿ⁺¹ to kᵐ⁺¹ that preserves the last coordinate. Composition then uses ordinary matrix multiplication.

**How the definition helps.** The map (x, t) ↦ (Ax + tb, t) is linear, preserves the last coordinate and agrees with x ↦ Ax + b on t = 1 (our own). The slice t = 1 spans kⁿ⁺¹, so its values determine the extension. Composition of affine maps then becomes composition of linear maps, that is, matrix multiplication.

**nLab:** [affine space](https://ncatlab.org/nlab/show/affine+space). It says: “Note that this definition embeds the category Aff of (inhabited) affine spaces fully-faithfully in the slice category Vect/k.”

**Sources:** none listed.

### Homogeneous quadratics put any five projective points on a conic

**Remember:** Six quadratic coefficients give five linear equations for five points, leaving a unique conic when no three align.

*True by definition.* Rank \#8397. MSC 51N35 (Questions of classical algebraic geometry), 51N15, 14N05. arXiv math.MG, math.AG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A projective conic is the zero set of a nonzero homogeneous quadratic ax² + by² + cz² + dxy + exz + fyz, so it has six coefficients up to scale. Degenerate conics, such as pairs of lines, are allowed.

**Problem.** Any five distinct points of the real projective plane lie on a conic. When no three are collinear, the conic is unique and nondegenerate.

**How the definition helps.** Each point on the conic gives one linear equation in the six coefficients, so five points leave a nonzero solution (our own). When no three points are collinear, for each point a pair of lines through the other four misses it. So the five conditions are independent, and the conic is unique up to scale. A degenerate real conic lies in at most two lines, which cannot hold five points with no three collinear.

**Wikipedia:** [Five points determine a conic](https://en.wikipedia.org/wiki/Five_points_determine_a_conic). It says: “Indeed, given any five points there is a conic passing through them, but if three of the points are collinear the conic will be degenerate (reducible, because it contains a line), and may not be unique”

**Sources:** none listed.

### The inverse conic matrix describes all its tangents

**Remember:** Representing lines ℓᵀx = 0 as dual points turns tangents of pᵀQp = 0 into the dual conic ℓᵀQ⁻¹ℓ = 0.

*Makes the theorem clean to state or prove.* Rank \#8430. MSC 51N15 (Projective analytic geometry), 51N35. arXiv math.MG. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The dual projective plane has the lines of the projective plane as its points. The line ℓᵀx = 0 is the point represented by its coefficient vector ℓ, up to a nonzero scalar.

**Problem.** For a real conic pᵀQp = 0 with Q symmetric and invertible, its tangent lines form the dual conic ℓᵀQ⁻¹ℓ = 0.

**How the definition helps.** The tangent at a point p of the conic has coefficient vector ℓ = Qp (our own). Then p = Q⁻¹ℓ, and pᵀQp = 0 becomes ℓᵀQ⁻¹ℓ = 0 (our own). Conversely, each solution ℓ gives the conic point Q⁻¹ℓ, whose tangent has coefficients ℓ. The tangent formula comes from expanding the quadratic along a line through p (our own).

**Wikipedia:** [Conic section](https://en.wikipedia.org/wiki/Conic_section). It says: “Such an envelope is called a line conic (or dual conic).”

**Sources:** none listed.

### Preserving the line at infinity characterizes affine transformations

**Remember:** Fixing z = 0 forces a 3×3 projective matrix's bottom row to (0, 0, c), isolating affine maps x ↦ Ax + b.

*True by definition.* Rank \#9254. MSC 51N15 (Projective analytic geometry), 51N10. arXiv math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Real projective points are nonzero triples up to scaling; the affine plane is the points \[x:y:1\] and the line at infinity is the points \[x:y:0\]. A projective transformation is given by an invertible 3 × 3 matrix.

**Problem.** A real projective transformation preserves the line at infinity exactly when it restricts to an invertible affine map on the remaining points. Every invertible affine map arises this way.

**How the definition helps.** A matrix preserves the line at infinity exactly when its last row is (0, 0, c) with c ≠ 0 (our own). Dividing by c, it sends \[x:y:1\] to \[Ax + b : 1\], an invertible affine map (our own). Conversely, the block matrix with rows (A \| b) and (0 0 1) extends any invertible affine map (our own).

**Wikipedia:** [Affine transformation](https://en.wikipedia.org/wiki/Affine_transformation). It says: “the projective transformations of that projective space that leave the hyperplane at infinity invariant”

**Sources:** none listed.

### Symmetric matrix polars make La Hire's theorem an algebraic transpose

**Remember:** Defining P's polar by pᵀMx = 0 with symmetric M makes qᵀMp = pᵀMq prove La Hire's reciprocity in one step.

*True by definition.* Rank \#9292. MSC 51N15 (Projective analytic geometry), 51A50. arXiv math.MG, math.AG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Represent each real projective point by a nonzero vector up to scaling. For a conic xᵀMx = 0 with M symmetric and invertible, the polar of \[p\] is the line of points \[x\] with pᵀMx = 0.

**Problem.** La Hire’s theorem says that P lies on the polar of Q exactly when Q lies on the polar of P.

**How the definition helps.** The two incidences say qᵀMp = 0 and pᵀMq = 0, which are the same equation because M is symmetric (our own proof). The work is matching this polar with the tangent construction: the tangent at a conic point t is tᵀMx = 0, so it passes through p exactly when t lies on the polar of p.

**Wikipedia:** [Pole and polar](https://en.wikipedia.org/wiki/Pole_and_polar). It says: “If a point P lies on the polar of a point Q, then Q lies on the polar of P. (La Hire's theorem)”

**Paper or page:** [Reciprocal Property of Pole and Polar](https://proofwiki.org/wiki/Reciprocal_Property_of_Pole_and_Polar). It says: “if P lies on the polar of Q, then Q lies on the polar of P”

**Sources:** none listed.

### Pohlke's theorem turns any three coplanar segments into an axonometric frame

**Remember:** Allowing oblique parallel projection makes any three noncollinear planar rays the image of a scaled 3D triad.

*Makes the theorem clean to state or prove.* Rank \#9332. MSC 51N05 (Descriptive geometry), 51N10. arXiv math.MG. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** An axonometric projection is a parallel (orthographic or oblique) projection of a 3D Cartesian coordinate frame (O; e₁, e₂, e₃) onto an image plane.

**Problem.** Pohlke's fundamental theorem of axonometry: any three line segments OA′, OB′, OC′ in a plane that do not all lie on one line are a parallel projection of three equal mutually perpendicular edges of a cube (up to a single uniform scale factor).

**How the definition helps.** Expressing parallel projection as a surjective rank-2 linear map ℝ³ → ℝ² reduces the claim to finding a scalar λ &gt; 0 and an ellipse circumscribed about the projected unit sphere; Schwarz's proof constructs a cylinder through the projected quadric whose circular cross-section supplies the orthogonal triad (our own). Thus every sensible 3-axis sketch represents a true scaled 3D coordinate system (our own).

**Wikipedia:** [Pohlke's theorem](https://en.wikipedia.org/wiki/Pohlke%27s_theorem). It says: “Pohlke's theorem is the fundamental theorem of axonometry. It was established 1853 by the German painter and teacher of descriptive geometry Karl Wilhelm Pohlke.”

**Sources:**

- H. A. Schwarz, Elementarer Beweis des Pohlkeschen Fundamentalsatzes der Axonometrie (1864)

### Three noncollinear points fix a unique affine transformation

**Remember:** Noncollinear triples supply an origin plus a basis, making each affine frame fix a unique affine map.

*Rules out counterexamples.* Rank \#11658. MSC 51N10 (Affine analytic geometry). arXiv math.MG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An affine transformation of the real plane is a map x ↦ Mx + b with M an invertible linear map. An affine frame is an ordered triple of noncollinear points, so the two differences from its first point form a basis.

**Problem.** Exactly one affine transformation sends any given affine frame to any other affine frame.

**How the definition helps.** The first point fixes the translation and the two differences fix M on a basis, so the map exists and is unique (our own). If the points were collinear, every map (x, y) ↦ (x, ky) with k ≠ 0 would fix three points on the horizontal axis (our own).

**Wikipedia:** [Affine transformation](https://en.wikipedia.org/wiki/Affine_transformation). It says: “the composition of a linear transformation of X (viewed as a vector space) and a translation of X.”

**Sources:** none listed.

### Diagonal points of a quadrangle are collinear iff char k = 2

**Remember:** Moving a quadrangle to standard basis points makes its diagonal determinant −2, vanishing iff 1 + 1 = 0.

*True by definition.* Rank \#12295. MSC 51N15 (Projective analytic geometry), 51A05. arXiv math.MG. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Take four points in a projective plane over a field, no three on a line, and split them into two pairs. The diagonal point of the split is where the line joining one pair meets the line joining the other. The three splits give three diagonal points.

**Problem.** The three diagonal points lie on one line exactly when 1 + 1 = 0 in the field.

**How the definition helps.** A projective transformation moves any four points with no three on a line to (1,0,0), (0,1,0), (0,0,1) and (1,1,1) (our own). The three diagonal points are then (1,1,0), (1,0,1) and (0,1,1) (our own). They lie on one line exactly when their determinant vanishes, and that determinant is −2 (our own). So collinearity happens exactly when 2 = 0, as in the seven-point Fano plane.

**nLab:** [projective plane](https://ncatlab.org/nlab/show/projective+plane). It says: “It satisfies Fano's axiom iff the characteristic of F is ≠ 2.”

**Sources:** none listed.

### Ellipses as stretched circles make tangent parallelograms have area 4ab

**Remember:** Viewing an ellipse as (x, y) ↦ (ax, by) on the unit circle scales tangent squares of area 4 straight to 4ab.

*True by definition.* Rank \#12523. MSC 51N10 (Affine analytic geometry), 51M25. arXiv math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** An ellipse with semi-axes a and b is the image of the unit circle under the stretch (x,y) ↦ (ax,by), up to a rigid motion. Two diameters are conjugate when each bisects the chords parallel to the other.

**Problem.** The four tangents at the ends of any two conjugate diameters of an ellipse bound a parallelogram of area 4ab. Here a and b are the semi-axis lengths.

**How the definition helps.** The stretch multiplies all areas by ab (our own calculation). It preserves tangents, midpoints and parallelism, so conjugate diameters are the images of perpendicular diameters of the circle (our own). Their four tangents bound a square of area 4, which becomes a parallelogram of area 4ab.

**Wikipedia:** [Ellipse](https://en.wikipedia.org/wiki/Ellipse). It says: “The parallelogram of tangents adjacent to the given conjugate diameters has the Area₁₂ = 4ab.”

**Sources:** none listed.

### The Minkowski interval turns special relativity into pseudo-Euclidean geometry

**Remember:** Unifying space and time by ds² = c²dt² − ‖dx‖² turns time dilation and length contraction into metric geometry.

*Makes the theorem clean to state or prove.* Rank \#514. MSC 51P05 (Classical or axiomatic geometry and physics), 83A05. arXiv gr-qc, math-ph. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Minkowski spacetime is the 4-dimensional real affine space ℝ<sup>1,3</sup> equipped with the nondegenerate indefinite quadratic form Δs² = c²Δt² − Δx² − Δy² − Δz² (the spacetime interval).

**Problem.** Every inertial frame change is an isometry of Minkowski spacetime (a Poincaré transformation), so all observers agree on proper time intervals while time dilation, length contraction, and the twin paradox follow directly from pseudo-Euclidean geometry.

**How the definition helps.** Replacing separate Euclidean 3-space and absolute time by one signature-(1, 3) inner product space turns Einstein's two postulates into a single isometry condition η(Λu, Λv) = η(u, v) (our own). The reversed Cauchy–Schwarz inequality for future timelike vectors then makes straight worldlines maximize proper time (our own).

**Wikipedia:** [Minkowski spacetime](https://en.wikipedia.org/wiki/Minkowski_spacetime). It says: “The model helps show how a spacetime interval between any two events is independent of the inertial frame of reference in which they are recorded.”

**Sources:**

- H. Minkowski, Raum und Zeit (1909)

### The light cone splits spacetime into invariant causal regions

**Remember:** Defining the light cone as the null locus c²t² = ‖x‖² splits spacetime into Lorentz-invariant causal regions.

*True by definition.* Rank \#2260. MSC 51P05 (Classical or axiomatic geometry and physics), 83A05. arXiv gr-qc, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** At an event p in Minkowski spacetime, the light cone (null cone) is the quadric cone of all events reachable from or able to reach p at light speed, where the squared spacetime interval c²Δt² − ‖Δx‖² vanishes.

**Problem.** Because Lorentz transformations preserve the light cone, the division of events into timelike future, timelike past, null cone, and spacelike elsewhere is strictly observer-independent, making causal order objective.

**How the definition helps.** Writing causality as the sign of the invariant quadratic form Q(Δx) = c²Δt² − ‖Δx‖² guarantees that any linear map preserving light rays preserves the cone interior (timelike) and exterior (spacelike) (our own). Relativity of simultaneity then appears geometrically as tilting spacelike hyperplanes inside the cone exterior (our own).

**Wikipedia:** [Light cone](https://en.wikipedia.org/wiki/Light_cone). It says: “a light cone (or null cone) is the path that a flash of light, emanating from a single event — localized to a single point in space and a single moment in time — and traveling in all directions, would take through spacetime.”

**Sources:**

- H. Minkowski, Raum und Zeit (1909)

### Absolute time slices make Galilean relativity a degenerate affine geometry

**Remember:** Axiomatizing Newtonian spacetime by a clock 1-form dt and spatial fiber metrics yields the Galilean group.

*True by definition.* Rank \#5711. MSC 51P05 (Classical or axiomatic geometry and physics), 70A05. arXiv math-ph, math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Galilean spacetime is a 4-dimensional affine space equipped with a nonzero clock functional dt (foliating spacetime into simultaneous 3D hyperplanes) and a Euclidean metric on each simultaneous fiber; its symmetries are the Galilean transformations.

**Problem.** Galilean geometry preserves time intervals, spatial distances between simultaneous events, and straight inertial worldlines without picking out an absolute rest frame, and arises as the c → ∞ group contraction of the Poincaré group.

**How the definition helps.** Using a degenerate fiberwise metric instead of a 4D Euclidean metric forbids comparing spatial positions at different times while still measuring simultaneous lengths and inertial accelerations (our own). Taking c → ∞ flattens the Minkowski light cone onto the hyperplane dt = 0, contracting Lorentz boosts directly into Galilean shears (our own).

**Wikipedia:** [Galilean transformation](https://en.wikipedia.org/wiki/Galilean_transformation). It says: “The Galilean group is the group of motions of Galilean relativity acting on the four dimensions of space and time, forming the Galilean geometry.”

**Sources:**

- V. I. Arnold, Mathematical Methods of Classical Mechanics (1978)

### Optical path length turns refractive ray optics into conformal geodesic geometry

**Remember:** Weighting arc length by refractive index ∫ n ds turns light rays into geodesics of the conformal metric n²g.

*True by definition.* Rank \#6645. MSC 51P05 (Classical or axiomatic geometry and physics), 78A05. arXiv physics.optics, math-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The optical path length of a curve C in an optical medium with refractive index n(x) is the weighted integral Λ(C) = ∫<sub>C</sub> n(x) ds, equal to the arc length in the conformally rescaled optical metric g<sub>opt</sub> = n(x)² g<sub>Eucl</sub>.

**Problem.** Light rays obeying Fermat's stationary-time principle are precisely the geodesics of the conformal metric n(x)² g<sub>Eucl</sub>, yielding Snell's law at interfaces and Hamilton's eikonal equation ‖∇S‖ = n.

**How the definition helps.** Absorbing refractive index into the line element ds<sub>opt</sub> = n ds eliminates the speed-of-light medium factor and reduces optics directly to Riemannian geodesic variation (our own). Across a jump discontinuity in n, matching the tangential derivative of Λ gives n₁ sin θ₁ = n₂ sin θ₂ in two lines (our own).

**Wikipedia:** [Optical path length](https://en.wikipedia.org/wiki/Optical_path_length). It says: “If the refractive index varies along the path, the OPL is given by a line integral Λ=∫Cnds, where n is the local refractive index as a function of position along the path C.”

**Sources:**

- M. Born and E. Wolf, Principles of Optics (1959)

### Spherical wavelet envelopes turn wavefront propagation into contact geometry

**Remember:** Advancing a wavefront as the envelope of secondary spherical wavelets makes ray optics a flow of contact elements.

*Makes the theorem clean to state or prove.* Rank \#8477. MSC 51P05 (Classical or axiomatic geometry and physics), 78A05. arXiv math-ph, math.DG. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Huygens–Fresnel construction treats every point of a wavefront as the center of an expanding secondary wavelet sphere, defining the subsequent wavefront as the common tangent envelope of all these spheres.

**Problem.** In geometrical optics, Huygens's envelope construction is equivalent to advancing co-oriented contact elements along orthogonal rays (a contactomorphism flow), naturally resolving wavefront singularities (caustics) as smooth Legendrian lifts.

**How the definition helps.** Because the envelope of equal-radius spheres around a surface is tangent to each sphere orthogonally to its radius, the ray direction is uniquely fixed by the tangent hyperplane (contact element) (our own). Lifting wavefronts into the space of contact elements keeps the evolution smooth even when the projected envelope develops cusps and caustics (our own).

**Wikipedia:** [Huygens–Fresnel principle](https://en.wikipedia.org/wiki/Huygens%E2%80%93Fresnel_principle). It says: “every point on a wavefront is itself the source of spherical wavelets and that the secondary wavelets emanating from different points mutually interfere. The sum of these spherical wavelets forms a new wavefront.”

**Sources:**

- V. I. Arnold, Mathematical Methods of Classical Mechanics (1978)

### Grassmannians embed all k-subspaces as points of an ambient projective space

**Remember:** Representing k-subspaces of V as points of Gr<sub>k</sub>(V) turns subspace incidence into projective algebraic geometry.

*Makes the theorem clean to state or prove.* Rank \#2456. MSC 51A45 (Incidence structures embeddable into projective geometries), 14M15. arXiv math.AG, math.MG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Grassmannian Gr<sub>k</sub>(V) parameterizes all k-dimensional linear subspaces of an n-dimensional vector space V; via exterior products it embeds into ℙ(∧<sup>k</sup> V) as a nonsingular projective variety of dimension k(n − k).

**Problem.** Incidence questions about flats in projective space—such as how many lines meet four skew lines in ℙ³—become intersection calculations in the cohomology ring of Gr<sub>k</sub>(V).

**How the definition helps.** Turning every k-plane into a single point of a projective variety makes pencils of k-planes into lines on Gr<sub>k</sub>(V), embedding Grassmann incidence spaces into projective space (our own). Schubert calculus on the resulting cell decomposition then solves enumerative subspace counts algebraically (our own).

**Wikipedia:** [Grassmannian](https://en.wikipedia.org/wiki/Grassmannian). It says: “a Grassmann manifold, is a differentiable manifold that parameterizes the set of all k-dimensional linear subspaces of an n-dimensional vector space V over a field K that has a differentiable structure.”

**Sources:**

- J. Harris, Algebraic Geometry: A First Course (1992), Ch. 6

### Desargues's theorem is the exact incidence axiom for division-ring coordinates

**Remember:** A projective plane comes from a vector space over a division ring iff it satisfies Desargues's configuration axiom.

*Makes the theorem clean to state or prove.* Rank \#3018. MSC 51A25 (Algebraization in linear incidence geometry), 51A30. arXiv math.MG, math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A projective plane is Desarguesian if whenever two triangles are perspective from a point, the intersections of their corresponding sides are collinear.

**Problem.** A projective plane satisfies Desargues's theorem if and only if it is isomorphic to the projective plane PG(2, D) over some division ring D.

**How the definition helps.** Desargues's configuration supplies the exact geometric proof of associativity and distributivity in Hilbert's segment algebra, whereas omitting it allows non-associative ternary rings (our own). Constructing the coordinate division ring from central collineations carries the proof (our own).

**Wikipedia:** [Desargues's theorem](https://en.wikipedia.org/wiki/Desargues%27s_theorem). It says: “The importance of Desargues's theorem in abstract projective geometry is due especially to the fact that a projective space satisfies that theorem if and only if it is isomorphic to a projective space defined over a field or division ring.”

**Sources:**

- D. Hilbert, Grundlagen der Geometrie (1899), Ch. V

### Wedderburn's theorem forces every finite Desarguesian plane to be Pappian

**Remember:** Every finite division ring is a commutative field, so finite Desarguesian planes automatically satisfy Pappus.

*True by definition.* Rank \#5304. MSC 51A30 (Desarguesian and Pappian geometries), 16K40. arXiv math.RA, math.MG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A division ring (skew field) is a nontrivial associative ring in which every nonzero element has a multiplicative inverse, without requiring multiplication to commute.

**Problem.** Every finite Desarguesian projective plane is Pappian, because by Wedderburn's little theorem every finite division ring is commutative.

**How the definition helps.** Once Desarguesian planes are identified with division rings and Pappian planes with commutative fields, the geometric implication collapses to Wedderburn's algebraic theorem (our own). Proving commutativity uses the class equation and cyclotomic polynomial divisibility on the multiplicative group of D (our own).

**Wikipedia:** [Division ring](https://en.wikipedia.org/wiki/Division_ring). It says: “Wedderburn's little theorem asserts that all finite division rings are commutative and therefore finite fields.”

**Sources:**

- D. R. Hughes and F. C. Piper, Projective Planes (1973), Ch. II

### The one-or-all collinearity axiom captures all classical polar spaces

**Remember:** Requiring each off-line point to see one or all points on a line axiomatizes classical polar spaces.

*True by definition.* Rank \#8680. MSC 51A50 (Polar geometry, symplectic spaces, orthogonal spaces), 51E24. arXiv math.MG, math.CO. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A polar space (in the Buekenhout–Shult formulation) is a partial linear space (P, L) satisfying the one-or-all axiom: for every point p and line ℓ not containing p, p is collinear with either exactly one point or every point of ℓ.

**Problem.** Tits–Veldkamp theorem: every thick irreducible polar space of rank at least 3 arises from the totally isotropic subspaces of a classical quadric, symplectic, or Hermitian form (or a specific rank-3 octonion form).

**How the definition helps.** The one-or-all axiom distills the exact incidence shadow of a reflexive sesquilinear or quadratic form: the perpendicular hyperplane of p either contains ℓ or cuts ℓ in one point (our own). Working purely from this single point-line rule recovers the full projective ambient space and classifying form in rank ≥ 3 (our own).

**Wikipedia:** [Polar space](https://en.wikipedia.org/wiki/Polar_space). It says: “a polar space is a partial linear space (P,L), so that for each point p ∈ P and each line l ∈ L, the set of points of l collinear to p is either a singleton or the whole l.”

**Sources:**

- F. Buekenhout and E. Shult, On the foundations of polar geometry, Geom. Dedicata 3 (1974) 155–170
- J. Tits, Buildings of Spherical Type and Finite BN-Pairs, Lecture Notes in Math. 386 (1974)

### Lifting inscribed-circumscribed pairs to an elliptic curve proves Poncelet's porism

**Remember:** Pairing a point on C₁ with a tangent to C₂ turns Poncelet stepping into translation on an elliptic curve.

*Makes the theorem clean to state or prove.* Rank \#9528. MSC 51A20 (Configuration theorems in linear incidence geometry), 14N05. arXiv math.AG, math.MG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For two smooth plane conics C₁ and C₂ in general position, the incidence curve E consists of pairs (p, L) where p ∈ C₁ and L is a line through p tangent to C₂; two involutions swap the second point of L ∩ C₁ and the second tangent from p to C₂.

**Problem.** Poncelet's closure theorem: if one n-gon is inscribed in C₁ and circumscribed about C₂, then every point of C₁ starts such a closed n-gon.

**How the definition helps.** One polygon step composes two involutions on the smooth genus-1 curve E, which is a fixed translation x ↦ x + a in its group law (our own). Closing after n steps means n·a = 0, a condition independent of the starting point x! The hard work is showing E is a smooth elliptic curve and involutions compose to translations (our own).

**Wikipedia:** [Poncelet's closure theorem](https://en.wikipedia.org/wiki/Poncelet%27s_closure_theorem). It says: “Poncelet's porism can be proved by an argument using an elliptic curve, whose points represent a combination of a line tangent to one conic and a crossing point of that line with the other conic.”

**Sources:**

- P. Griffiths and J. Harris, On Cayley's explicit solution to Poncelet's porism, Enseign. Math. 24 (1978)

### Lenz–Barlotti point-line transitivity sorts all projective planes into 53 types

**Remember:** Recording which point-line pairs (P, L) have transitive central collineations stratifies every projective plane.

*Makes the theorem clean to state or prove.* Rank \#10815. MSC 51A35 (Non-Desarguesian affine and projective planes), 51A10. arXiv math.MG, math.CO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Lenz–Barlotti figure of a projective plane is the set of all point-line pairs (P, L) for which the group of central collineations with center P and axis L acts transitively on the points of any other line through P (except P and its meet with L).

**Problem.** Every projective plane falls into one of 53 possible Lenz–Barlotti transitivity classes (7 coarse Lenz classes for incident elation pairs), matching the hierarchy from general ternary rings up to fields.

**How the definition helps.** Because central collineations compose cleanly and preserve the transitivity figure under all automorphisms, only a tightly constrained list of point-line configurations can arise (our own). Determining which of the 53 classes actually exist as finite or infinite planes drives the classification program (our own).

**Wikipedia:** [Non-Desarguesian plane](https://en.wikipedia.org/wiki/Non-Desarguesian_plane). It says: “This classification scheme is based on the types of point–line transitivity permitted by the collineation group of the plane and is known as the Lenz–Barlotti classification of projective planes.”

**Sources:**

- P. Dembowski, Finite Geometries (1968), Ch. 3

### Dropping one distributive law turns quasifields into translation-plane coordinates

**Remember:** Keeping addition and one distributive law in a quasifield coordinatizes precisely the translation planes.

*True by definition.* Rank \#10854. MSC 51A40 (Translation planes and spreads in linear incidence geometry), 51A25. arXiv math.MG, math.CO. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A right quasifield is an algebraic structure (Q, +, ·) where (Q, +) is an abelian group, (Q \\ {0}, ·) is a loop, right distributivity (a + b)c = ac + bc holds, and ax = bx + c has a unique solution when a ≠ b.

**Problem.** A projective plane is a translation plane with respect to the line at infinity if and only if its associated planar ternary rings are right quasifields.

**How the definition helps.** Linearity T(a, b, c) = ab + c plus one-sided distributivity makes the translations (x, y) ↦ (x + u, y + v) preserve all lines y = xm + b automatically (our own). Classifying the kernel (the skew field of elements distributing on both sides) turns every finite translation plane into a vector space over its kernel (our own).

**Wikipedia:** [Quasifield](https://en.wikipedia.org/wiki/Quasifield). It says: “A projective plane is a translation plane with respect to the line at infinity if and only if any (or all) of its associated planar ternary rings are right quasifields.”

**Sources:**

- H. Lüneburg, Translation Planes (1980), Ch. 1

### Spreads of half-dimensional subspaces build every finite translation plane

**Remember:** A translation plane's transitive elation group turns points into a vector space and lines into cosets of a spread.

*True by definition.* Rank \#12378. MSC 51A40 (Translation planes and spreads in linear incidence geometry), 51E23. arXiv math.CO, math.MG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A translation plane is a projective plane with a line ℓ whose elations (collineations fixing ℓ pointwise and all lines through a center on ℓ) act transitively on points off ℓ; a spread of PG(2n + 1, K) partitions it into pairwise disjoint n-subspaces.

**Problem.** André–Bruck–Bose theorem: every finite translation plane arises by taking cosets of a spread of subspaces in PG(2n + 1, K) inside PG(2n + 2, K), and the plane is Desarguesian iff the spread is regular (for q &gt; 2).

**How the definition helps.** Because the translation group acts sharply transitively on affine points, it turns the point set into an abelian group — in fact a vector space over its kernel K — and the lines through the origin become half-dimensional subspaces partitioning the nonzero vectors (our own). Constructing non-Desarguesian planes then reduces to swapping reguli in a spread (our own).

**Wikipedia:** [Translation plane](https://en.wikipedia.org/wiki/Translation_plane). It says: “Any translation plane which is coordinatized by a quasifield that is finite-dimensional over its kernel K (K is necessarily a division ring) can be generated from a spread of PG(2n+1, K) using the Bruck-Bose construction”

**Sources:**

- J. André, Über nicht-Desarguessche Ebenen mit transitiver Translationsgruppe, Math. Z. 60 (1954) 156–186
- R. H. Bruck and R. C. Bose, The construction of translation planes from projective spaces, J. Algebra 1 (1964) 85–102

### Holomorphicity excludes projective field twists

**Remember:** Requiring a complex collineation to be holomorphic forces its coordinate field automorphism to be the identity.

*Rules out counterexamples.* Rank \#13304. MSC 51A10 (Homomorphism, automorphism and dualities in linear incidence geometry). arXiv math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A holomorphic collineation of complex projective space is a bijection that sends lines to lines and is complex differentiable in local coordinates. A homography is a map induced by an invertible complex-linear map.

**Problem.** Every holomorphic collineation of complex projective space of dimension at least two is a homography.

**How the definition helps.** The fundamental theorem of projective geometry writes a collineation, in dimension at least two, as a homography composed with a field automorphism applied to each coordinate. Holomorphicity makes that automorphism a holomorphic function on a coordinate line that fixes the rationals, so the identity theorem makes it the identity (our own proof). Complex conjugation of coordinates is a collineation that is not a homography (our own).

**Wikipedia:** [Homography](https://en.wikipedia.org/wiki/Homography). It says: “the composition of an automorphic collineation and a homography”

**Sources:** none listed.

### Tangent-hyperplane axioms make 3D ovoids construct abstract Möbius planes

**Remember:** Forbidding three collinear points and requiring tangent lines to fill a plane makes ovoid sections Möbius planes.

*Rules out counterexamples.* Rank \#7865. MSC 51B10 (Möbius geometries), 51E25, 51H15. arXiv math.CO, math.MG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An ovoid O in PG(d, K) (d ≥ 3) is a point set containing no lines such that every line meets O in at most two points and the tangent lines at each point P ∈ O cover a unique hyperplane.

**Problem.** Non-tangent plane sections of any ovoid in PG(3, K) form an abstract Möbius plane, and in finite PG(3, q) with q odd every ovoid is an elliptic quadric (Barlotti–Panella).

**How the definition helps.** Requiring tangent lines to fill a hyperplane rules out singular cones, and forbidding lines rules out hyperbolic quadrics, leaving pure sphere-like surfaces whose plane sections satisfy the Möbius touching axiom (our own). For q = 2<sup>2n+1</sup>, Tits's non-quadric ovoids produce non-Miquelian finite Möbius planes (our own).

**Wikipedia:** [Ovoid (projective geometry)](https://en.wikipedia.org/wiki/Ovoid_%28projective_geometry%29). It says: “In projective geometry, an ovoid is a spherelike pointset (surface) in a projective space of dimension d ≥ 3. ... Ovoids play an essential role in constructing examples of Möbius planes and higher-dimensional Möbius geometries.”

**Sources:**

- P. Dembowski, Finite Geometries (1968), Ch. 1 &amp; 6

### Touching axioms and derived affine planes axiomatize abstract Möbius planes

**Remember:** Requiring three points per cycle and a unique touching cycle makes every point-punctured Möbius plane affine.

*True by definition.* Rank \#8721. MSC 51B05 (General theory of nonlinear incidence geometry), 51B10. arXiv math.MG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An abstract Möbius (inversive) plane is a set of points and cycles such that every three distinct points lie on a unique cycle, and for any cycle z, point P ∈ z, and point Q ∉ z there is a unique cycle z′ through P and Q meeting z only at P.

**Problem.** Deleting any point P from a Möbius plane and keeping cycles through P as lines yields an affine plane, where two lines are parallel iff their completed cycles touch at P.

**How the definition helps.** Replacing collinearity with three-point cycles and parallelism with single-point touching makes the point at infinity indistinguishable from every other point (our own). Proving which abstract Möbius planes arise as plane sections of ovoids in PG(3, K) shifts the work to Miquel's theorem and Dembowski's theorem for finite even order (our own).

**Wikipedia:** [Möbius plane](https://en.wikipedia.org/wiki/M%C3%B6bius_plane). It says: “for any cycle z, point P on z and any point Q not on z there is exactly one cycle z′ containing points P,Q and touching z”

**Sources:**

- P. Dembowski, Finite Geometries (1968), Ch. 6

### Common touching axioms unify Möbius, Laguerre, and Minkowski into Benz planes

**Remember:** Unique 3-point circles, tangency, and affine derivations unify Möbius, Laguerre, and Minkowski planes.

*Makes the theorem clean to state or prove.* Rank \#9565. MSC 51B05 (General theory of nonlinear incidence geometry), 51B10, 51B15. arXiv math.MG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Benz plane is an incidence structure of points and cycles (circles), together with zero, one, or two equivalence relations of parallel points, such that three pairwise non-parallel points determine a unique cycle and the derived structure at every point is an affine plane.

**Problem.** Möbius planes (0 parallelisms), Laguerre planes (1 parallelism), and Minkowski planes (2 parallelisms) are the exact three families of Benz planes, corresponding to the quadratic algebras ℂ, ℝ\[ε\], and ℝ\[j\].

**How the definition helps.** Expressing classical tangency purely as single-point intersection z ∩ z′ = {P} generalizes Playfair's parallel axiom to circle geometries uniformly (our own). Classifying the Miquelian Benz planes then reduces all three geometries to projective lines over the three 2D quadratic algebras over a field (our own).

**Wikipedia:** [Benz plane](https://en.wikipedia.org/wiki/Benz_plane). It says: “The term was applied to a group of objects that arise from a common axiomatization of certain structures and split into three families, which were introduced separately: Möbius planes, Laguerre planes, and Minkowski planes.”

**Sources:**

- W. Benz, Vorlesungen über Geometrie der Algebren (1973)

### Hermitian forms make Möbius maps preserve generalized circles

**Remember:** Encoding generalized circles as w\*Hw = 0 with det H &lt; 0 turns Möbius invariance into G\*HG staying negative-det.

*True by definition.* Rank \#10896. MSC 51B10 (Möbius geometries), 30C20. arXiv math.CV, math.MG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Write points of the Riemann sphere as nonzero vectors w in ℂ² up to scaling, on which Möbius maps act by invertible 2×2 matrices. A generalized circle is the set where w\*Hw = 0, for a Hermitian matrix H, one equal to its conjugate transpose H\*, with det H &lt; 0.

**Problem.** A Möbius map sends every generalized circle to a generalized circle.

**How the definition helps.** Substituting w = Gv, with G the inverse Möbius matrix, gives v\*(G\*HG)v = 0, and G\*HG is again Hermitian (our own calculation). Its determinant is \|det G\|² det H, so it stays negative. Completing the square shows that these zero sets are exactly the circles and the lines completed by ∞.

**Wikipedia:** [Generalised circle](https://en.wikipedia.org/wiki/Generalised_circle). It says: “apply the inverse of the Möbius transformation 𝔊 = ℌ⁻¹ to the vector z in the implicit equation”

**Sources:** none listed.

### Contact lifts let Lie sphere maps transform points into spheres cleanly

**Remember:** Lifting surfaces to tangent contact elements keeps Lie sphere maps smooth even when points become spheres.

*Makes the theorem clean to state or prove.* Rank \#10926. MSC 51B25 (Lie geometries in nonlinear incidence geometry), 51M30. arXiv math.DG, math.MG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The contact lift of an oriented curve or surface maps each point to the pencil of oriented spheres tangent to it there—represented as a Legendrian line on the Lie quadric Q<sup>n+1,2</sup>.

**Problem.** Although Lie sphere transformations do not preserve points—they freely map points to spheres and planes—they act smoothly on contact lifts, preserving osculating circles, curvature spheres, and Dupin cyclides.

**How the definition helps.** Points alone fail to be invariant under Lie transformations, breaking naive point-to-point geometry (our own). Lifting to contact elements (lines of mutually tangent spheres on the Lie quadric) restores exact invariance and makes parallel surfaces and curvature spheres linear objects (our own).

**Wikipedia:** [Lie sphere geometry](https://en.wikipedia.org/wiki/Lie_sphere_geometry). It says: “This geometry can be difficult to visualize because Lie transformations do not preserve points in general: points can be transformed into circles (or spheres). To handle this, curves in the plane and surfaces in space are studied using their contact lifts, which are determined by their tangent spaces.”

**Sources:**

- T. E. Cecil, Lie Sphere Geometry (1992), Ch. 2

### Dual-number homographies act on oriented lines as Laguerre transformations

**Remember:** Identifying oriented plane lines with the dual-number projective line turns Laguerre geometry into PGL₂(ℝ\[ε\]).

*True by definition.* Rank \#11340. MSC 51B15 (Laguerre geometries), 51C05. arXiv math.MG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Laguerre transformation (axial homography) is a linear-fractional map z ↦ (az + b)/(cz + d) on the projective line over the dual numbers ℝ\[ε\]/(ε²), whose cylinder of points represents the oriented lines of ℝ².

**Problem.** Laguerre transformations preserve oriented tangency of oriented lines and cycles (oriented circles), include all Euclidean isometries, and solve Apollonius's tangency problem by dilating circles to points.

**How the definition helps.** Encoding an oriented line's angle and signed distance into one dual number makes oriented-circle tangency algebraic, just as Möbius maps over ℂ preserve point-circle incidence (our own). The cylinder topology of P¹(ℝ\[ε\]) matches Blaschke's cylinder model of the Laguerre plane (our own).

**Wikipedia:** [Laguerre transformations](https://en.wikipedia.org/wiki/Laguerre_transformations). It says: “The Laguerre transformations or axial homographies are an analogue of Möbius transformations over the dual numbers. When studying these transformations, the dual numbers are often interpreted as representing oriented lines on the plane.”

**Sources:**

- I. M. Yaglom, Complex Numbers in Geometry (1968)

### Doubly-channelled sphere envelopes make Dupin cyclides Lie-sphere invariants

**Remember:** Characterizing Dupin cyclides as two-way envelopes of spheres puts tori, cones, and cylinders in one Lie orbit.

*True by definition.* Rank \#11777. MSC 51B25 (Lie geometries in nonlinear incidence geometry), 51M30. arXiv math.DG, math.MG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Dupin cyclide is a surface in ℝ³ that is the envelope of a one-parameter family of spheres (a channel surface) in two distinct ways—equivalently, every line of curvature is a circle or straight line.

**Problem.** Every Dupin cyclide is the image of a standard circular torus, circular cylinder, or double cone under a Möbius inversion or Lie sphere transformation.

**How the definition helps.** Defining Dupin cyclides purely by sphere envelopes makes the class manifestly closed under all Lie sphere transformations (our own). In the Lie quadric, the two families of curvature spheres become two orthogonal conics, immediately reducing every Dupin cyclide to one projective normal form (our own).

**Wikipedia:** [Dupin cyclide](https://en.wikipedia.org/wiki/Dupin_cyclide). It says: “The key property of a Dupin cyclide is that it is a channel surface (envelope of a one-parameter family of spheres) in two different ways. This property means that Dupin cyclides are natural objects in Lie sphere geometry.”

**Sources:**

- T. E. Cecil, Lie Sphere Geometry (1992), Ch. 3

### Laguerre completion turns plane parabolas into cylinder sections

**Remember:** Adjoining slope points (∞, a) to parabolas y = ax² + bx + c identifies them with cylinder plane sections.

*Makes the theorem clean to state or prove.* Rank \#13037. MSC 51B15 (Laguerre geometries). arXiv math.MG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The classical Laguerre plane completes the real affine plane by adjoining points (∞, a) to curves y = ax² + bx + c (parabolas and lines), equipping points with parallel classes of vertical generators.

**Problem.** Every three pairwise non-parallel points lie on a unique completed parabola/line (cycle), and the completed incidence structure is isomorphic to the non-vertical plane sections of a circular cylinder.

**How the definition helps.** Stereographic projection onto a cylinder maps vertical lines to generators and completed parabolas/lines to planar elliptical sections, removing the distinction between lines (a = 0) and parabolas (a ≠ 0) (our own). Together with Möbius (sphere) and Minkowski (hyperboloid) planes, Laguerre planes complete the three classical Benz circle geometries (our own).

**Wikipedia:** [Laguerre plane](https://en.wikipedia.org/wiki/Laguerre_plane). It says: “A further advantage of this completion is that the plane geometry of the completed parabolas/lines is isomorphic to the geometry of the plane sections of a cylinder”

**Sources:**

- W. Benz, Vorlesungen über Geometrie der Algebren (1973)
- E. Laguerre, Sur la géométrie de direction, Bull. Soc. Math. France 8 (1880) 196–207

### Minkowski completion turns hyperbolas into sections of a hyperboloid

**Remember:** Completing ℝ² to (ℝ ∪ {∞})² with two parallelisms turns hyperbolas and lines into sections of a hyperboloid.

*Makes the theorem clean to state or prove.* Rank \#13045. MSC 51B20 (Minkowski geometries in nonlinear incidence geometry). arXiv math.MG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The classical real Minkowski plane has point set (ℝ ∪ {∞})² with two equivalence relations (+)-parallel and (−)-parallel (same first or second coordinate), and cycles given by graphs of fractional linear maps y = (ax + b)/(cx + d).

**Problem.** Every three pairwise non-parallel points determine a unique cycle, and the incidence structure is isomorphic to the non-degenerate plane sections of a one-sheeted hyperboloid.

**How the definition helps.** In null coordinates, pseudo-Euclidean circles (x₁ − x₂)(y₁ − y₂) = r are axis-aligned hyperbolas; completing both axes by ∞ merges hyperbolas with non-vertical lines as graphs of PGL₂(ℝ) maps (our own). Identifying (ℝ ∪ {∞})² with ℙ¹ × ℙ¹ embeds the plane as a doubly-ruled quadric in ℙ³ where cycles are plane sections (our own).

**Wikipedia:** [Minkowski plane](https://en.wikipedia.org/wiki/Minkowski_plane). It says: “The following completion (see Möbius and Laguerre planes) homogenizes the geometry of hyperbolas”

**Sources:**

- W. Benz, Vorlesungen über Geometrie der Algebren (1973)
- H. Mäurer, Ein axiomatischer Aufbau der mindestens 3-dimensionalen Möbius-Geometrie (1968)

### Direct summands of free modules let projective geometry work over general rings

**Remember:** Replacing vector spaces with direct summands of free modules defines projective points and lines over any ring.

*True by definition.* Rank \#3767. MSC 51C05 (Ring geometry (Hjelmslev, Barbilian, etc.)), 13C10. arXiv math.AC, math.MG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A module P over a ring R is projective if it is a direct summand of a free R-module; a point of the projective space over a free module Rⁿ is a rank-1 free (or projective) direct summand.

**Problem.** Defining points and lines as direct summands makes projective geometry well-behaved over arbitrary rings, and by the Quillen–Suslin theorem every finitely generated projective module over a polynomial ring k\[x₁, …, x<sub>n</sub>\] is free.

**How the definition helps.** Over a ring with zero divisors or non-PIDs, arbitrary submodules fail to split off complements, breaking subspace incidence (our own). Restricting to direct summands (projective modules) restores splitting and guarantees that unimodular rows extend to invertible matrices when stable-range conditions hold (our own).

**Wikipedia:** [Projective module](https://en.wikipedia.org/wiki/Projective_module). It says: “Every free module is a projective module, but the converse fails to hold over some rings, such as Dedekind rings that are not principal ideal domains. However, every projective module is a free module if the ring is a principal ideal domain such as the integers, or a (multivariate) polynomial ring over a field (this is the Quillen–Suslin theorem).”

**Sources:**

- F. D. Veldkamp, Projective ring planes and their homomorphisms, in Rings and Geometry (1985)

### Hua's algebraic identity forces inverse-preserving maps to be Jordan homomorphisms

**Remember:** Expressing aba via inverses a − (a⁻¹ + (b⁻¹ − a)⁻¹)⁻¹ forces harmonic maps on P¹(D) to be ring (anti)homomorphisms.

*Makes the theorem clean to state or prove.* Rank \#5905. MSC 51C05 (Ring geometry (Hjelmslev, Barbilian, etc.)), 51A10, 16K40. arXiv math.RA, math.MG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Hua's identity states that for elements a, b in a division ring with ab ≠ 0, 1, one has a − (a⁻¹ + (b⁻¹ − a)⁻¹)⁻¹ = aba.

**Problem.** Hua's theorem: any additive map σ between division rings with σ(1) = 1 and σ(a⁻¹) = σ(a)⁻¹ is either a homomorphism or an antihomomorphism, proving the fundamental theorem of projective geometry for P¹(D) and matrix spaces.

**How the definition helps.** Because aba is written purely using addition, subtraction, and inversion, any map preserving those operations automatically preserves aba and hence squares and Jordan products (our own). Showing a Jordan homomorphism into a division ring must be either a homomorphism or an antihomomorphism completes Hua's theorem (our own).

**Wikipedia:** [Hua's identity](https://en.wikipedia.org/wiki/Hua%27s_identity). It says: “The identity is used in a proof of Hua's theorem, which states that if σ is a function between division rings satisfying ... then σ is a homomorphism or an antihomomorphism. This theorem is connected to the fundamental theorem of projective geometry.”

**Sources:**

- L.-K. Hua, On the automorphisms of a sfield, Proc. Nat. Acad. Sci. USA 35 (1949), 386–389

### Totally ordered ideal chains make uniserial rings the coordinates of Hjelmslev planes

**Remember:** A ring whose ideals form a single chain (like ℤ/pⁿℤ) stratifies neighbor degrees in Hjelmslev geometries.

*True by definition.* Rank \#10956. MSC 51C05 (Ring geometry (Hjelmslev, Barbilian, etc.)), 16P20. arXiv math.RA, math.MG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A ring R is right (resp. left) uniserial—also called a chain ring—if its right (resp. left) ideals are totally ordered by inclusion, such as ℤ/pⁿℤ for a prime power pⁿ.

**Problem.** Finite Desarguesian projective Hjelmslev planes of level n are coordinatized by finite chain rings, where the unique chain of ideals 0 = 𝔪ⁿ ⊂ ⋯ ⊂ 𝔪 ⊂ R gives n nested levels of point-line neighbor relations.

**How the definition helps.** Total ordering of ideals guarantees that any two elements are comparable by divisibility, so two neighboring points still lie on at least one (and a well-determined number of) joining lines (our own). This exact ideal chain makes finite Hjelmslev geometries behave like refined towers of projective planes (our own).

**Wikipedia:** [Serial module](https://en.wikipedia.org/wiki/Serial_module). It says: “A ring R is called a right uniserial ring if it is uniserial as a right module over itself, and likewise called a right serial ring if it is a right serial module over itself. ... An easy motivating example is the quotient ring ℤ/nℤ for any integer n&gt;1. This ring is always serial, and is uniserial when n is a prime power.”

**Sources:**

- W. Klingenberg, Desarguessche Ebenen mit Nachbarelementen, Abh. Math. Sem. Univ. Hamburg 20 (1955)

### Unimodular pairs extend projective homographies over rings with zero divisors

**Remember:** Defining P¹(A) points as unit-scaled pairs U\[a, b\] with aA + bA = A lets GL₂(A) act globally across zero divisors.

*Makes the theorem clean to state or prove.* Rank \#13128. MSC 51C05 (Ring geometry (Hjelmslev, Barbilian, etc.)). arXiv math.MG, math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Over a unital ring A with unit group A×, the projective line P¹(A) consists of equivalence classes U\[a, b\] of pairs generating the unit ideal aA + bA = A, modulo left multiplication by units u ∈ A×.

**Problem.** The ring embeds in P¹(A) via a ↦ U\[a, 1\], inversion u ↦ u⁻¹ on units extends to a global homography on P¹(A), and GL₂(A) acts on P¹(A) by linear-fractional transformations.

**How the definition helps.** Requiring aA + bA = A instead of merely (a, b) ≠ (0, 0) discards non-unimodular zero-divisor pairs that invertible 2×2 matrices could not map to standard points (our own). Because invertible matrices preserve unimodular rows, GL₂(A) acts cleanly on P¹(A), turning ring geometry over local or Artinian rings (such as Hjelmslev and Barbilian geometries) into projective matrix geometry (our own).

**Wikipedia:** [Projective line over a ring](https://en.wikipedia.org/wiki/Projective_line_over_a_ring). It says: “P¹(A) = { U\[a, b\] \| aA + bA = A }, that is, U\[a, b\] is in the projective line if the one-sided ideal generated by a and b is all of A.”

**Sources:**

- F. D. Veldkamp, Geometry over rings, in Handbook of Incidence Geometry (1995) 1033–1084
- A. Blunck and H. Havlicek, Projective representations I: Projective lines over rings, Abh. Math. Sem. Univ. Hamburg 70 (2000) 287–299

### The Tutte polynomial is the universal deletion-contraction invariant of matroids

**Remember:** The Tutte polynomial is universal for deletion-contraction, specializing to chromatic and Jones invariants.

*True by definition.* Rank \#2482. MSC 51D20 (Combinatorial geometries and geometric closure systems), 05B35. arXiv math.CO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The Tutte polynomial T<sub>M</sub>(x, y) of a matroid M on E is ∑<sub>A ⊆ E</sub> (x − 1)<sup>r(E) − r(A)</sup> (y − 1)<sup>\|A\| − r(A)</sup>, uniquely determined by the recursion T<sub>M</sub> = T<sub>M \\ e</sub> + T<sub>M / e</sub> on non-loop, non-coloop elements.

**Problem.** Every matroid invariant satisfying a linear deletion-contraction recursion and multiplicativity on direct sums is a specialization of T<sub>M</sub>(x, y), including chromatic polynomials, flow polynomials, reliability, and Jones polynomials of alternating links.

**How the definition helps.** Using the rank-nullity exponents makes T<sub>M</sub> manifestly independent of element ordering and satisfies T<sub>M\*</sub>(x, y) = T<sub>M</sub>(y, x) by inspection (our own). Proving universality then reduces dozens of counting identities to plugging constants into (x, y) (our own).

**Wikipedia:** [Tutte polynomial](https://en.wikipedia.org/wiki/Tutte_polynomial). It says: “Though originally studied in algebraic graph theory as a generalization of counting problems related to graph coloring and nowhere-zero flow, it contains several famous other specializations from other sciences such as the Jones polynomial from knot theory and the partition functions of the Potts model from statistical physics.”

**Sources:**

- T. Brylawski and J. Oxley, The Tutte polynomial and its applications, in Matroid Applications (1992)

### Signed circuit axioms abstract real hyperplane arrangements and LP duality

**Remember:** Attaching ± signs to matroid circuits abstracts real vector orientation, proving Farkas's lemma combinatorially.

*Makes the theorem clean to state or prove.* Rank \#4401. MSC 51D20 (Combinatorial geometries and geometric closure systems), 05B35, 52C35. arXiv math.CO, math.MG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** An oriented matroid equips the circuits (minimal dependent sets) of a matroid with a partition into positive and negative parts satisfying symmetry and signed elimination, abstracting linear dependencies over ordered fields.

**Problem.** Oriented matroids obey topological representation by pseudosphere arrangements (Folkman–Lawrence) and purely combinatorial versions of Farkas's lemma and Bland's simplex pivoting rule.

**How the definition helps.** Ordinary matroids forget sign patterns and cannot distinguish sides of a hyperplane (our own). Keeping just the ± signs of minimal dependencies restores convexity, half-spaces, and linear programming duality without coordinates, even for non-realizable pseudoline arrangements (our own).

**Wikipedia:** [Oriented matroid](https://en.wikipedia.org/wiki/Oriented_matroid). It says: “An oriented matroid is a mathematical structure that abstracts the properties of directed graphs, vector arrangements over ordered fields, and hyperplane arrangements over ordered fields.”

**Sources:**

- A. Björner et al., Oriented Matroids (2nd ed., 1999)

### Rank-sum partition bounds solve two-matroid intersection exactly

**Remember:** Partitioning E into A and E \\ A gives Edmonds's min-max identity max \|I\| = min(r₁(A) + r₂(E \\ A)).

*Makes the theorem clean to state or prove.* Rank \#5341. MSC 51D10 (Abstract geometries with exchange axiom), 05B35. arXiv math.CO. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given two matroids M₁ = (E, I₁) and M₂ = (E, I₂) on the same ground set with rank functions r₁, r₂, the matroid intersection problem seeks a largest set in I₁ ∩ I₂.

**Problem.** Edmonds's matroid intersection theorem: max<sub>I ∈ I₁ ∩ I₂</sub> \|I\| = min<sub>A ⊆ E</sub> (r₁(A) + r₂(E \\ A)), unifying König's bipartite matching theorem and directed spanning arborescences.

**How the definition helps.** Weak duality \|I\| = \|I ∩ A\| + \|I \\ A\| ≤ r₁(A) + r₂(E \\ A) is immediate from subadditivity of independent sets; the augmenting-path algorithm in the exchange graph constructs a witness achieving equality in polynomial time (our own). Three-matroid intersection, by contrast, is already NP-hard (our own).

**Wikipedia:** [Matroid intersection](https://en.wikipedia.org/wiki/Matroid_intersection). It says: “In other words, there is always a simple upper bound proof, consisting of a partitioning of the ground set amongst the two matroids, whose value (the sum of the respective ranks) equals the size of a maximum common independent set.”

**Sources:**

- J. Edmonds, Submodular functions, matroids, and certain polyhedra (1970)

### Commuting deletion and contraction classify matroid families by forbidden minors

**Remember:** Closing matroids under deletion and contraction lets forbidden-minor lists characterize representability.

*Makes the theorem clean to state or prove.* Rank \#5938. MSC 51D20 (Combinatorial geometries and geometric closure systems), 05B35. arXiv math.CO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A minor of a matroid M is any matroid obtained from M by a sequence of deletions (restrictions) and contractions; these operations commute and are dual under M\*.

**Problem.** A matroid is binary iff it has no U<sub>2,4</sub> minor (Tutte), graphic iff it avoids U<sub>2,4</sub>, F₇, F₇\*, M\*(K₅), M\*(K<sub>3,3</sub>), and by Rota's conjecture (proved by Geelen–Gerards–Whittle) representability over any finite field 𝔽<sub>q</sub> has finitely many excluded minors.

**How the definition helps.** Representability over a field F passes automatically to subspaces (deletions) and quotients (contractions), so minor-closedness is built in (our own). Identifying the exact minimal obstructions then yields structural characterizations analogous to Kuratowski's theorem (our own).

**Wikipedia:** [Matroid minor](https://en.wikipedia.org/wiki/Matroid_minor). It says: “The theory of matroid minors leads to structural decompositions of matroids, and characterizations of matroid families by forbidden minors, analogous to the corresponding theory in graphs.”

**Sources:**

- J. Oxley, Matroid Theory (2nd ed., 2011), Ch. 3 &amp; 10

### Intersection semilattices capture hyperplane arrangements combinatorially

**Remember:** Ordering nonempty hyperplane intersections by reverse inclusion lets one Möbius function count regions.

*Makes the theorem clean to state or prove.* Rank \#6849. MSC 51D15 (Abstract geometries with parallelism), 52C35. arXiv math.CO, math.AT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** The intersection semilattice L(A) of a finite hyperplane arrangement A consists of all nonempty intersections of subsets of A, ordered by reverse inclusion (so the ambient space is the bottom element and parallel hyperplanes have no join).

**Problem.** Zaslavsky's theorem counts the regions of a real hyperplane arrangement purely from the Möbius function of L(A), and the Orlik–Solomon theorem determines the cohomology ring of a complex arrangement's complement from L(A) alone.

**How the definition helps.** Excluding the empty intersection in affine arrangements makes L(A) a geometric semilattice rather than a full lattice, cleanly recording parallelism (our own). All region counts and Betti numbers then collapse to evaluations of the characteristic polynomial of L(A) (our own).

**Wikipedia:** [Arrangement of hyperplanes](https://en.wikipedia.org/wiki/Arrangement_of_hyperplanes). It says: “The intersection semilattice of A, written L(A), is the set of all subspaces that are obtained by intersecting some of the hyperplanes; among these subspaces are S itself, all the individual hyperplanes, all intersections of pairs of hyperplanes, etc. (excluding, in the affine case, the empty set). These intersection subspaces of A are also called the flats of A. The intersection semilattice L(A) is partially ordered by reverse inclusion.”

**Sources:**

- P. Orlik and H. Terao, Arrangements of Hyperplanes (1992)

### Representability over every field characterizes totally unimodular regular matroids

**Remember:** Representability over every field matches total unimodularity and binary-plus-ternary representability.

*Makes the theorem clean to state or prove.* Rank \#6884. MSC 51D20 (Combinatorial geometries and geometric closure systems), 05B35. arXiv math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A matroid is regular if it can be represented by a matrix of vectors over every field.

**Problem.** Tutte's theorem: a matroid is regular iff it is representable over both 𝔽₂ and 𝔽₃, iff it is represented by a totally unimodular matrix; by Seymour's decomposition theorem, every regular matroid glues from graphic matroids, cographic matroids, and one 10-element matroid R₁₀.

**How the definition helps.** Requiring representation over all fields eliminates characteristic-dependent coincidences like the Fano plane F₇ (char 2 only) and its dual F₇\* (our own). Seymour's theorem then gives a polynomial-time test for total unimodularity of matrices (our own).

**Wikipedia:** [Regular matroid](https://en.wikipedia.org/wiki/Regular_matroid). It says: “In mathematics, a regular matroid is a matroid that can be represented over all fields.”

**Sources:**

- P. D. Seymour, Decomposition of regular matroids, J. Combin. Theory Ser. B 28 (1980), 305–359

### Anti-exchange closure operators axiomatize convex geometries and extreme points

**Remember:** Replacing Steinitz exchange with anti-exchange gives every closed set a unique basis of extreme points.

*True by definition.* Rank \#7894. MSC 51D05 (Abstract (Maeda) geometries), 52A01. arXiv math.CO, math.MG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A finite closure operator τ on U defines a convex geometry (complementary to an antimatroid) if it satisfies the anti-exchange axiom: for any closed set C and distinct x, y ∉ C, if x ∈ τ(C ∪ {y}) then y ∉ τ(C ∪ {x}).

**Problem.** In every convex geometry, each closed set C is the closure of a unique minimal generating subset ex(C) of extreme points—a combinatorial Krein–Milman theorem.

**How the definition helps.** Whereas Steinitz exchange makes bases non-unique of equal size, reversing it to anti-exchange forbids two points outside C from mutually generating each other, forcing extreme-point representations to be unique (our own). Complementing closed sets recovers antimatroids and shelling orders (our own).

**Wikipedia:** [Antimatroid](https://en.wikipedia.org/wiki/Antimatroid). It says: “The axioms defining antimatroids as set systems are very similar to those of matroids, but whereas matroids are defined by an exchange axiom, antimatroids are defined instead by an anti-exchange axiom, from which their name derives. ... Antimatroids are equivalent, by complementation, to convex geometries, a combinatorial abstraction of convex sets in geometry.”

**Sources:**

- P. H. Edelman and R. E. Jamison, The theory of convex geometries, Geom. Dedicata 19 (1985), 247–270

### Group-labeled Dowling geometries play the role of projective spaces for finite groups

**Remember:** Encoding a group G into a rank-n geometric lattice builds universal matroids recovering G for n ≥ 3.

*Makes the theorem clean to state or prove.* Rank \#11794. MSC 51D20 (Combinatorial geometries and geometric closure systems), 05B35. arXiv math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For any group G and integer n ≥ 1, the Dowling geometry Q<sub>n</sub>(G) is the rank-n simple matroid (equivalently geometric lattice) on coordinate axes and G-labeled pair-lines generalizing the partition lattice (G = 1).

**Problem.** For n ≥ 3, the Dowling geometry Q<sub>n</sub>(G) uniquely determines the group G, and Q<sub>n</sub>(G) is representable over a field F iff G embeds into the multiplicative group F×.

**How the definition helps.** Because the rank-3 flats encode the group multiplication table via coordinate-triangle dependencies, the lattice of flats remembers G up to isomorphism when n ≥ 3 (our own). Kahn and Kung showed Dowling geometries and projective spaces are the only universal varieties of combinatorial geometries (our own).

**Wikipedia:** [Dowling geometry](https://en.wikipedia.org/wiki/Dowling_geometry). It says: “In combinatorial mathematics, a Dowling geometry, named after Thomas A. Dowling, is a matroid associated with a group. There is a Dowling geometry of each rank for each group. If the rank is at least 3, the Dowling geometry uniquely determines the group.”

**Sources:**

- T. A. Dowling, A class of geometric lattices based on finite groups, J. Combin. Theory Ser. B 14 (1973), 61–86

### Gluing Coxeter apartments so any two simplices share one defines Tits buildings

**Remember:** Covering a chamber complex by Coxeter apartments where any two chambers share one unifies Lie-type geometries.

*Makes the theorem clean to state or prove.* Rank \#1185. MSC 51E24 (Buildings and the geometry of diagrams), 20E42. arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Tits building is a simplicial complex expressed as a union of subcomplexes called apartments (each isomorphic to a fixed Coxeter complex) such that any two simplices lie in a common apartment and any two apartments sharing two simplices admit a simplex-fixing isomorphism.

**Problem.** Tits's classification theorem: every thick irreducible spherical building of rank at least 3 arises from a simple algebraic or classical group (generalizing the Veblen–Young theorem from projective spaces to all Dynkin types).

**How the definition helps.** Forcing any two chambers into a shared Coxeter apartment lets metric and incidence comparisons reduce to a single Coxeter reflection group (our own). Just as dimension ≥ 3 kills non-Desarguesian planes, rank ≥ 3 forces every spherical building to be algebraic (our own).

**Wikipedia:** [Building (mathematics)](https://en.wikipedia.org/wiki/Building_%28mathematics%29). It says: “In mathematics, a building (also Tits building, named after Jacques Tits) is a combinatorial and geometric structure which simultaneously generalizes certain aspects of flag manifolds, finite projective planes, and Riemannian symmetric spaces. Buildings were initially introduced by Jacques Tits as a means to understand the structure of isotropic reductive linear algebraic groups over arbitrary fields.”

**Sources:**

- J. Tits, Buildings of Spherical Type and Finite BN-Pairs, Lecture Notes in Math. 386 (1974)

### Constant adjacent and non-adjacent neighbor counts force a three-eigenvalue spectrum

**Remember:** Constant λ edge-neighbors and μ non-edge-neighbors force A² into span{I, A, J} with integer multiplicities.

*True by definition.* Rank \#3058. MSC 51E30 (Other finite incidence structures (geometric aspects)), 05E30. arXiv math.CO. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A strongly regular graph srg(v, k, λ, μ) is a k-regular graph on v vertices in which every two adjacent vertices share λ common neighbors and every two non-adjacent vertices share μ common neighbors.

**Problem.** A finite connected non-complete regular graph is strongly regular iff its adjacency matrix has exactly three distinct eigenvalues; requiring their multiplicities to be positive integers yields the sharp integrality conditions ruling out almost all parameter tuples (including the Hoffman–Singleton theorem for Moore graphs).

**How the definition helps.** The two common-neighbor parameters translate verbatim into the quadratic matrix equation A² + (μ − λ)A + (μ − k)I = μJ (our own). Diagonalizing A immediately solves for the two non-trivial eigenvalues r, s and forces their multiplicities f, g to be integers (our own).

**Wikipedia:** [Strongly regular graph](https://en.wikipedia.org/wiki/Strongly_regular_graph). It says: “a strongly regular graph is a finite regular graph that has exactly three eigenvalues, only one of which is equal to the degree k, of multiplicity 1.”

**Sources:**

- A. E. Brouwer and H. Van Maldeghem, Strongly Regular Graphs (2022)

### Incidence-matrix congruence rules out symmetric designs via quadratic forms

**Remember:** Reading MMᵀ = (k − λ)I + λJ as a rational quadratic-form congruence rules out infinitely many finite planes.

*Makes the theorem clean to state or prove.* Rank \#3803. MSC 51E05 (General block designs in finite geometry), 51E15, 05B05. arXiv math.CO, math.NT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a symmetric (v, k, λ)-design with incidence matrix M, the matrix identity MMᵀ = (k − λ)I + λJ makes the identity form congruent over ℚ to the quadratic form (k − λ)I + λJ.

**Problem.** Bruck–Ryser–Chowla theorem: if a symmetric (v, k, λ)-design exists, then k − λ is a square when v is even, and x² − (k − λ)y² − (−1)<sup>(v−1)/2</sup> λ z² = 0 has a nontrivial integer solution when v is odd (ruling out projective planes of orders 6, 14, 21, …).

**How the definition helps.** Encoding incidence in a 0-1 matrix M turns an existential combinatorial search into a determinant and Hilbert-symbol congruence over ℚ (our own). Taking determinants gives the even-v square condition immediately, while Lagrange's four-square identity and Witt cancellation deliver the odd-v Diophantine equation (our own).

**Wikipedia:** [Bruck–Ryser–Chowla theorem](https://en.wikipedia.org/wiki/Bruck%E2%80%93Ryser%E2%80%93Chowla_theorem). It says: “It states that if a (v, b, r, k, λ)-design exists with v = b (implying k = r and λ(v − 1) = k(k − 1)), then: if v is even, then k − λ is a square; if v is odd, then the following Diophantine equation has a nontrivial solution: x2 − (k − λ)y2 − (−1)(v−1)/2 λ z2 = 0.”

**Sources:**

- R. H. Bruck and H. J. Ryser, The nonexistence of certain finite projective planes, Canad. J. Math. 1 (1949), 88–93

### Closing relation matrices under multiplication forms the Bose–Mesner algebra

**Remember:** Symmetric relations with constant triangle counts form a commutative algebra powering Delsarte's LP bound.

*Makes the theorem clean to state or prove.* Rank \#3840. MSC 51E30 (Other finite incidence structures (geometric aspects)), 05E30. arXiv math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A symmetric association scheme on a finite set X is a partition of X × X into symmetric relations R₀, R₁, …, R<sub>d</sub> (with R₀ the diagonal) whose 0-1 adjacency matrices A<sub>i</sub> satisfy A<sub>i</sub> A<sub>j</sub> = ∑k p{ij}<sup>k</sup> A<sub>k</sub> for intersection numbers p<sub>ij</sub><sup>k</sup>.

**Problem.** The matrices A<sub>i</sub> generate a commutative (d + 1)-dimensional Bose–Mesner algebra closed under both matrix and entrywise products, whose dual eigenmatrices yield Delsarte's linear programming bound for codes, designs, and cliques in finite geometry.

**How the definition helps.** Because the A<sub>i</sub> are symmetric and commute, they diagonalize simultaneously into orthogonal idempotent eigenspaces E<sub>j</sub>, giving nonnegativity constraints (Krein parameters) on every subset's inner distribution (our own). Delsarte's theorem turns those linear inequalities into the sharpest known bounds for error-correcting codes and spherical designs (our own).

**Wikipedia:** [Association scheme](https://en.wikipedia.org/wiki/Association_scheme). It says: “The algebra formed with the matrix product is called the Bose–Mesner algebra of the association scheme.”

**Sources:**

- P. Delsarte, An algebraic approach to the association schemes of coding theory, Philips Res. Rep. Suppl. 10 (1973)

### The extended \[24, 12, 8\]₂ binary Golay code constructs the Witt design and M₂₄

**Remember:** Puncturing the self-dual \[24, 12, 8\]₂ Golay code yields perfect G₂₃, while its 759 octads form the Witt design W₂₄.

*Makes the theorem clean to state or prove.* Rank \#4434. MSC 51E22 (Linear codes and caps in Galois spaces), 51E10, 20D08. arXiv math.CO, math.GR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The extended binary Golay code G₂₄ is the unique doubly-even self-dual \[24, 12, 8\]₂ linear code over 𝔽₂; puncturing one coordinate yields the perfect \[23, 12, 7\]₂ binary Golay code G₂₃.

**Problem.** G₂₃ achieves exact radius-3 sphere packing in 𝔽₂²³, the 759 weight-8 codewords (octads) of G₂₄ form the unique Witt Steiner system S(5, 8, 24), and its coordinate automorphism group is the sporadic simple Mathieu group M₂₄.

**How the definition helps.** Doubly-even self-duality with minimum weight 8 forces all codeword weights into {0, 8, 12, 16, 24} and guarantees every 5-bit vector is covered by a unique octad (our own). Thus one 12 × 24 binary matrix constructs the Leech lattice, S(5, 8, 24), and M₂₄ simultaneously (our own).

**Wikipedia:** [Binary Golay code](https://en.wikipedia.org/wiki/Binary_Golay_code). It says: “The extended binary Golay code, G24 (sometimes just called the "Golay code" in finite group theory) encodes 12 bits of data in a 24-bit word in such a way that any 3-bit errors can be corrected or any 7-bit errors can be detected. ... In standard coding notation, the codes have parameters \[24, 12, 8\] and \[23, 12, 7\]”

**Sources:**

- J. H. Conway and N. J. A. Sloane, Sphere Packings, Lattices and Groups (3rd ed., 1999), Ch. 10

### Weyl distances measure shortest galleries in a building

**Remember:** Assigning chamber pairs a Coxeter element δ(A, B) makes shortest gallery length equal word length ℓ(δ(A, B)).

*True by definition.* Rank \#5979. MSC 51E24 (Buildings and the geometry of diagrams). arXiv math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Weyl distance gives each pair of chambers A, B an element δ(A,B) of a Coxeter group W, which is 1 exactly when A = B. For a generator s, an s-neighbor C of A has δ(A,C) = s, and then δ(C,B) is w or sw, where w = δ(A,B). Some s-neighbor always gives sw, and every s-neighbor gives sw when sw has greater word length than w.

**Problem.** A gallery from A to B is a chain of chambers in which each step goes to an s-neighbor for some generator s. Its least possible length is the word length of δ(A,B), and each shortest generator word for δ(A,B) is realized by a gallery.

**How the definition helps.** One step changes the Weyl distance to B by at most one generator, so its word length changes by at most one (our own proof). So a gallery from A to B needs at least as many steps as the word length of δ(A,B) (our own proof). For a shortest word w = s₁⋯sₖ, the last rule gives an s₁-neighbor C with δ(C,B) = s₁w = s₂⋯sₖ. Repeating until the distance is 1 reaches B along a gallery of type s₁⋯sₖ.

**nLab:** [building](https://ncatlab.org/nlab/show/building). It says: “If in addition l<sub>S</sub>(sw) = l<sub>S</sub>(w) + 1, then δ(C, B) = sw.”

**Sources:**

- [Jacques Tits, Twin buildings and groups of Kac-Moody type (1992)](https://doi.org/10.1017/cbo9780511629259.023)

### Forbidding three collinear points in 𝔽₃ⁿ defines caps and distance-4 linear codes

**Remember:** Forbidding three collinear points in 𝔽₃ⁿ or PG(n, q) defines caps bounding distance-4 linear codes.

*Rules out counterexamples.* Rank \#6021. MSC 51E22 (Linear codes and caps in Galois spaces), 94B05. arXiv math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A cap in a finite affine or projective space is a subset of points with no three collinear; in AG(n, 3) = 𝔽₃ⁿ (a cap set), three distinct points are collinear iff they sum to zero.

**Problem.** Projective caps correspond to linear codes of minimum distance at least 4 (via parity-check columns), and the Ellenberg–Gijswijt polynomial-method theorem proves every cap set in 𝔽₃ⁿ has exponentially small size O(2.756ⁿ).

**How the definition helps.** Over 𝔽₃, collinearity simplifies to x + y + z = 0, turning a geometric incidence restriction into an additive-combinatorics equation solvable by Croot–Lev–Pach slice rank (our own). In projective spaces PG(n, q), maximal caps also produce optimal distance-4 codes like the Hill 56-cap in PG(5, 3) (our own).

**Wikipedia:** [Cap set](https://en.wikipedia.org/wiki/Cap_set). It says: “In affine geometry, a cap set is a subset of the affine space ℤ3n (the n-dimensional affine space over the three-element field) where no three elements sum to the zero vector. ... Caps are defined more generally as subsets of a finite affine or projective space with no three in a line.”

**Sources:**

- J. S. Ellenberg and D. Gijswijt, On large subsets of 𝔽<sub>q</sub>ⁿ with no three-term arithmetic progression, Ann. of Math. 185 (2017)

### The perfect \[11, 6, 5\]₃ ternary Golay code realizes the Witt design S(5, 6, 12)

**Remember:** Sphere-packing equality over 𝔽₃ gives perfect G₁₁, whose extended weight-6 supports form Witt's S(5, 6, 12).

*Makes the theorem clean to state or prove.* Rank \#6065. MSC 51E22 (Linear codes and caps in Galois spaces), 51E10, 94B05. arXiv math.CO, math.GR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The ternary Golay code G₁₁ is the unique \[11, 6, 5\]₃ linear code over 𝔽₃, and its zero-sum extension G₁₂ is the self-dual \[12, 6, 6\]₃ code.

**Problem.** G₁₁ is one of only two nontrivial sporadic perfect codes (alongside binary G₂₃), its parity-check columns form a remarkable 11-cap in PG(4, 3), and the supports of weight-6 words in G₁₂ form the Witt Steiner system S(5, 6, 12) with automorphism group M₁₂.

**How the definition helps.** Because the radius-2 Hamming ball in 𝔽₃¹¹ has size 1 + 22 + 220 = 243 = 3⁵, the 3⁶ codewords partition 𝔽₃¹¹ exactly (our own). That tight packing forces every 5-subset of the 12 extended coordinates to lie in a unique weight-6 support, yielding S(5, 6, 12) and M₁₂ directly (our own).

**Wikipedia:** [Ternary Golay code](https://en.wikipedia.org/wiki/Ternary_Golay_code). It says: “The code generally known simply as the ternary Golay code is an \[11,6,5\]3-code, that is, it is a linear code over a ternary alphabet; the relative distance of the code is as large as it possibly can be for a ternary code, and hence, the ternary Golay code is a perfect code.”

**Sources:**

- J. H. Conway and N. J. A. Sloane, Sphere Packings, Lattices and Groups (3rd ed., 1999), Ch. 10

### Segre's theorem forces every oval in odd PG(2, q) to be a conic

**Remember:** Requiring only that no three of q + 1 points in odd PG(2, q) are collinear already forces them onto a conic.

*True by definition.* Rank \#6925. MSC 51E21 (Blocking sets, ovals, k-arcs), 51E15. arXiv math.CO, math.MG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An oval in a finite projective plane of order q is a set of q + 1 points such that no three are collinear (equivalently, every line meets it in 0, 1, or 2 points, with one tangent at each point).

**Problem.** Segre's theorem: in the finite projective plane PG(2, q) over a finite field of odd order q, every oval is a nondegenerate algebraic conic.

**How the definition helps.** Defining an oval purely by 2-point incidence drops all polynomial equations, yet over a finite field of odd order q, multiplying all nonzero field elements gives −1 and turns the tangents at any three oval points into a 3-point Pascal configuration (our own). That purely combinatorial identity forces the entire (q + 1)-set to satisfy one quadratic equation (our own).

**Wikipedia:** [Segre's theorem](https://en.wikipedia.org/wiki/Segre%27s_theorem). It says: “Any oval in a finite pappian projective plane of odd order is a nondegenerate projective conic section.”

**Sources:**

- B. Segre, Ovals in a finite projective plane, Canad. J. Math. 7 (1955) 414–416
- J. W. P. Hirschfeld, Projective Geometries over Finite Fields (1998)

### Forbidding triangles with unique line projections defines generalized quadrangles

**Remember:** Requiring one collinear point on each off-line rules out triangles and characterizes rank-2 polar spaces.

*Rules out counterexamples.* Rank \#6961. MSC 51E12 (Generalized quadrangles and generalized polygons in finite geometry), 51A50. arXiv math.CO, math.MG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A generalized quadrangle GQ(s, t) is a partial linear space with s + 1 points per line and t + 1 lines per point such that for every point p not on a line L, there is a unique point on L collinear with p.

**Problem.** Generalized quadrangles are precisely the rank-2 polar spaces and partial geometries pg(s, t, 1); their collinearity graphs are strongly regular, forcing Higman's inequality t ≤ s² (and s ≤ t²) when s, t &gt; 1.

**How the definition helps.** Requiring a unique collinear point on L forbids triangles (which would give ≥ 2 collinear points) while guaranteeing many quadrangles (our own). Counting paths of length 2 and applying Krein/variance bounds on the strongly regular point graph then proves Higman's sharp bound t ≤ s² (our own).

**Wikipedia:** [Generalized quadrangle](https://en.wikipedia.org/wiki/Generalized_quadrangle). It says: “In geometry, a generalized quadrangle is an incidence structure whose main feature is the lack of any (non-degenerate) triangles yet containing many quadrangles. A generalized quadrangle is by definition a polar space of rank two. They are the generalized n-gons with n = 4 and near 2n-gons with n = 2. They are also precisely the partial geometries pg(s,t,α) with α = 1.”

**Sources:**

- S. E. Payne and J. A. Thas, Finite Generalized Quadrangles (2nd ed., 2009)

### Constant off-line transversal count α makes partial geometries strongly regular

**Remember:** Requiring exactly α lines through any off-line point to meet a line forces the point graph to be strongly regular.

*True by definition.* Rank \#7937. MSC 51E14 (Finite partial geometries (general), nets, partial spreads), 05E30. arXiv math.CO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A partial geometry pg(s, t, α) is a partial linear space with s + 1 points per line and t + 1 lines per point such that for any non-incident point p and line L, exactly α lines through p intersect L.

**Problem.** The collinearity graph of every pg(s, t, α) is strongly regular with parameters v = (s + 1)(st + α)/α, k = s(t + 1), λ = s − 1 + t(α − 1), μ = α(t + 1), unifying Steiner 2-designs (α = s + 1), dual designs (α = t + 1), nets (α = t), and generalized quadrangles (α = 1).

**How the definition helps.** Fixing the transversal count α directly fixes the number of common neighbors of any two non-collinear points at α(t + 1), making strong regularity an immediate double count (our own). Eigenvalue integrality of that strongly regular graph then gives sharp divisibility conditions on (s, t, α) (our own).

**Wikipedia:** [Partial geometry](https://en.wikipedia.org/wiki/Partial_geometry). It says: “Each line is incident with s+1 points. Each point is incident with t+1 lines. If a point p and a line l are not incident, there are exactly α pairs”

**Sources:**

- R. C. Bose, Strongly regular graphs, partial geometries and partially balanced designs, Pacific J. Math. 13 (1963), 389–419

### Partitioning PG(d, q) into disjoint r-subspaces succeeds iff r + 1 divides d + 1

**Remember:** Covering every point of PG(d, q) by a unique r-space needs (q<sup>r+1</sup> − 1) \| (q<sup>d+1</sup> − 1), i.e., (r + 1) \| (d + 1).

*True by definition.* Rank \#7975. MSC 51E23 (Spreads and packing problems in finite geometry), 51A40. arXiv math.CO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An r-spread of a projective space PG(d, K) is a partition of its point set into pairwise disjoint r-dimensional subspaces.

**Problem.** An r-spread of PG(d, q) exists if and only if (r + 1) divides (d + 1), and every spread of (t − 1)-subspaces in PG(2t − 1, q) builds a finite translation plane of order q<sup>t</sup> (André–Bruck–Bose).

**How the definition helps.** Point counting forces (q<sup>r+1</sup> − 1)/(q − 1) to divide (q<sup>d+1</sup> − 1)/(q − 1), which holds iff (r + 1) \| (d + 1); conversely, viewing 𝔽\_{q<sup>d+1</sup>} as a vector space over the subfield 𝔽\_{q<sup>r+1</sup>} produces a regular r-spread immediately by field-line partitioning (our own).

**Wikipedia:** [Spread (projective geometry)](https://en.wikipedia.org/wiki/Spread_%28projective_geometry%29). It says: “In these papers, it is shown that a spread of r-dimensional subspaces of the finite projective space PG(d,q) exists if and only if r+1∣d+1.”

**Sources:**

- J. André, Über nicht-Desarguessche Ebenen mit transitiver Translationsgruppe, Math. Z. 60 (1954), 156–186

### Meeting every line without containing one defines nontrivial blocking sets

**Remember:** Forbidding a full line inside a line-hitting set rules out trivialities and forces Bruen's lower bound q + √q + 1.

*Rules out counterexamples.* Rank \#8762. MSC 51E21 (Blocking sets, ovals, k-arcs), 51E15. arXiv math.CO. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A nontrivial blocking set in a projective plane is a set of points that intersects every line in at least one point and contains no entire line.

**Problem.** Bruen's theorem: every nontrivial blocking set in a projective plane of order q has size at least q + √q + 1, with equality if and only if it is a Baer subplane.

**How the definition helps.** Without excluding full lines, any single line trivially hits all lines with q + 1 points (our own). Forbidding a contained line forces a nontrivial jump in size, which Bruen bounded by counting secant lines and Baer-subplane incidences (our own).

**Wikipedia:** [Blocking set](https://en.wikipedia.org/wiki/Blocking_set). It says: “In geometry, specifically projective geometry, a blocking set is a set of points in a projective plane that every line intersects and that does not contain an entire line.”

**Sources:**

- A. A. Bruen, Baer subplanes and blocking sets, Bull. AMS 76 (1970), 342–344

### Suzuki–Tits ovoids realize the only finite simple groups of order indivisible by 3

**Remember:** A non-quadric ovoid in PG(3, 2<sup>2n+1</sup>) builds a finite Möbius plane with Suzuki simple group symmetry.

*Makes the theorem clean to state or prove.* Rank \#9593. MSC 51E25 (Other finite nonlinear geometries), 20D06. arXiv math.GR, math.CO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For q = 2<sup>2n+1</sup> (n ≥ 1), the Suzuki group Sz(q) = ²B₂(q) is the doubly transitive automorphism group of the Suzuki–Tits ovoid—a non-quadric (q² + 1)-ovoid in PG(3, q) defining a non-Miquelian finite Möbius plane.

**Problem.** The Suzuki groups Sz(2<sup>2n+1</sup>) are the only finite non-abelian simple groups whose orders are not divisible by 3, and they act sharply as the automorphism groups of the only known non-classical finite ovoidal Möbius planes.

**How the definition helps.** Using the Frobenius square-root twist σ(x) = x<sup>{2</sup><sup>n+1</sup>} inside the symplectic polarity W(3, q) constructs a fixed-point ovoid of size q² + 1 without any quadratic equation (our own). Its plane sections form an exotic finite nonlinear geometry whose symmetry group is Sz(q) (our own).

**Wikipedia:** [Suzuki groups](https://en.wikipedia.org/wiki/Suzuki_groups). It says: “In the area of modern algebra known as group theory, the Suzuki groups, denoted by Sz(22n+1), 2B2(22n+1), Suz(22n+1), or G(22n+1), form an infinite family of groups of Lie type found by Suzuki (1960), that are simple for n ≥ 1. These simple groups are the only finite non-abelian ones with orders not divisible by 3.”

**Sources:**

- J. Tits, Ovoïdes et groupes de Suzuki, Arch. Math. 13 (1962), 187–198

### Thickness restricts finite generalized n-gons to n = 2, 3, 4, 6, 8

**Remember:** Requiring ≥ 3 points per line and ≥ 3 lines per point excludes ordinary n-gons, leaving n ∈ {2, 3, 4, 6, 8}.

*Rules out counterexamples.* Rank \#10149. MSC 51E12 (Generalized quadrangles and generalized polygons in finite geometry). arXiv math.CO. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A generalized n-gon is a geometry of points and lines whose incidence graph has diameter n and shortest cycle length 2n. The incidence graph joins each point to the lines through it. The geometry is thick if every point lies on at least three lines and every line has at least three points.

**Problem.** A finite thick generalized n-gon can exist only for n equal to 2, 3, 4, 6 or 8.

**How the definition helps.** Thickness removes the ordinary n-gons, which are generalized n-gons for every n ≥ 3 with two lines on each point and two points on each line (our own example). For thick finite ones, the Feit–Higman theorem, an eigenvalue argument on the incidence graph, leaves only n = 2, 3, 4, 6 or 8.

**Wikipedia:** [Generalized polygon](https://en.wikipedia.org/wiki/Generalized_polygon). It says: “s ≥ 2, t ≥ 2 can exist only for the following values of n: 2, 3, 4, 6 or 8.”

**Sources:**

- [Walter Feit and Graham Higman, The nonexistence of certain generalized polygons (1964)](https://doi.org/10.1016/0021-8693(64)90028-6)

### Hermitian curves embed 2-(q³ + 1, q + 1, 1) unitals inside PG(2, q²)

**Remember:** Requiring lines to meet a (q³ + 1)-set in 1 or q + 1 points abstracts Hermitian curves to unitals.

*True by definition.* Rank \#10188. MSC 51E20 (Combinatorial structures in finite projective spaces), 51E05. arXiv math.CO. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A unital of order n is a 2-(n³ + 1, n + 1, 1) Steiner design; an embedded unital in a projective plane of order n² is a set of n³ + 1 points met by every line in either 1 (tangent) or n + 1 (secant) points.

**Problem.** The absolute points of a nondegenerate Hermitian polarity in PG(2, q²) form the classical unital U<sub>H</sub>(q) with automorphism group PΓU(3, q), while non-classical Buekenhout–Metz unitals also exist for every q &gt; 2.

**How the definition helps.** Isolating the 1-or-(n + 1) line-intersection spectrum turns the algebraic equation x<sup>q+1</sup> + y<sup>q+1</sup> + z<sup>q+1</sup> = 0 into a pure incidence property (our own). That immediately makes the secant lines form a 2-(q³ + 1, q + 1, 1) design and lets unitary groups act doubly transitively on it (our own).

**Wikipedia:** [Unital (geometry)](https://en.wikipedia.org/wiki/Unital_%28geometry%29). It says: “In this case of embedded unitals, every line of the plane intersects the unital in either 1 or n + 1 points. In the Desarguesian planes, PG(2,q2), the classical examples of unitals are given by nondegenerate Hermitian curves.”

**Sources:**

- S. Barwick and G. Ebert, Unitals in Projective Planes (2008)

### Unique closest points on lines generalize even polygons to near polygons

**Remember:** Demanding a unique nearest point on every line turns dual polar spaces and even polygons into near polygons.

*Makes the theorem clean to state or prove.* Rank \#11375. MSC 51E12 (Generalized quadrangles and generalized polygons in finite geometry), 51E30. arXiv math.CO, math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A near polygon is a connected partial linear space in which for every point p and every line L, there is a unique point on L nearest to p in the collinearity graph.

**Problem.** Every generalized 2n-gon and every dual polar space is a near polygon, and regular near polygons realize sporadic simple groups including the Mathieu groups and the Hall–Janko group.

**How the definition helps.** Replacing the strict girth-2n condition of generalized polygons with unique nearest-point projections on lines preserves distance-regularity while admitting higher-rank dual polar spaces (our own). Shult and Yanushka used this axiom to classify tetrahedrally closed line systems in Euclidean space (our own).

**Wikipedia:** [Near polygon](https://en.wikipedia.org/wiki/Near_polygon). It says: “These structures generalise the notion of generalized polygon as every generalized 2n-gon is a near 2n-gon of a particular kind. Near polygons were extensively studied and connection between them and dual polar spaces was shown in 1980s and early 1990s. Some sporadic simple groups, for example the Hall-Janko group and the Mathieu groups, act as automorphism groups of near polygons.”

**Sources:**

- E. E. Shult and A. Yanushka, Near n-gons and line systems, Geom. Dedicata 9 (1980), 1–72

### Nearfield matrices build self-dual non-Desarguesian Hughes planes of order q²

**Remember:** Acting with a regular nearfield Singer group on a Desarguesian Baer subplane constructs self-dual Hughes planes.

*Makes the theorem clean to state or prove.* Rank \#12050. MSC 51E15 (Finite affine and projective planes (geometric aspects)), 51A35. arXiv math.CO, math.MG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Hughes plane of order q² (q an odd prime power) is a non-Desarguesian projective plane built from a regular nearfield N of order q² whose kernel and center coincide with 𝔽<sub>q</sub>.

**Problem.** Hughes planes are finite non-Desarguesian, non-translation projective planes of Lenz–Barlotti type I.1 that are self-dual and contain a Desarguesian Baer subplane PG(2, q) whose orthogonal polarities extend to the whole plane.

**How the definition helps.** Replacing the field 𝔽<sub>q²</sub> with a nearfield N while keeping a Singer-type group action from GL(3, q) breaks all central collineations (type I.1) yet preserves self-duality and the Baer subplane PG(2, q) (our own). Together with translation planes, Hughes planes were the first infinite family of finite non-Desarguesian planes (our own).

**Wikipedia:** [Hughes plane](https://en.wikipedia.org/wiki/Hughes_plane). It says: “The construction of a Hughes plane is based on a nearfield N of order p2n for p an odd prime whose kernel K has order pn and coincides with the center of N. ... has a Desarguesian Baer subplane H0, ... is a self-dual plane”

**Sources:**

- D. R. Hughes, A class of non-Desarguesian projective planes, Canad. J. Math. 9 (1957), 378–388

### Quasi-isometry equates a group with the space it acts on

**Remember:** Allowing bounded multiplicative and additive metric errors makes orbit maps prove the Švarc–Milnor lemma.

*Makes the theorem clean to state or prove.* Rank \#605. MSC 51F30 (Lipschitz and coarse geometry of metric spaces), 20F65. arXiv math.MG, math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A quasi-isometry is a map f between metric spaces that keeps distances within a fixed factor A ≥ 1 and additive error B ≥ 0: d(x,y)/A − B ≤ d(f(x),f(y)) ≤ A·d(x,y) + B. Also every target point lies within B of the image.

**Problem.** Švarc–Milnor lemma: let G act by isometries on a proper geodesic space X, properly discontinuously and with compact quotient. Then G is finitely generated and quasi-isometric to X.

**How the definition helps.** Because only bounded errors are allowed, the orbit map g ↦ g·x₀ can match a word metric on G with distances in X (our own). Compact quotient puts every point of X within bounded distance of the orbit. The elements that move a large ball to meet itself form a finite set, because the action is properly discontinuous and X is proper (our own). They generate G, and cutting a geodesic into short pieces bounds word length by distance in X (our own).

**Wikipedia:** [Quasi-isometry](https://en.wikipedia.org/wiki/Quasi-isometry), [Hyperbolic group](https://en.wikipedia.org/wiki/Hyperbolic_group). It says: “More generally, the Švarc–Milnor lemma states that if a group G acts properly discontinuously with compact quotient on a proper geodesic space X then G is quasi-isometric to X (meaning that any Cayley graph for G is).”

**Sources:**

- [J. Milnor, A note on curvature and fundamental group, Journal of Differential Geometry 2 (1968) 1–7](https://doi.org/10.4310/jdg/1214501132)

### δ-slim triangles make Gromov hyperbolicity a large-scale invariant

**Remember:** Requiring each triangle side to stay within δ of the other two makes hyperbolicity coarse and tree-like.

*Makes the theorem clean to state or prove.* Rank \#615. MSC 51F30 (Lipschitz and coarse geometry of metric spaces), 20F67. arXiv math.MG, math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A geodesic metric space is Gromov δ-hyperbolic (in Rips's formulation) if every geodesic triangle is δ-slim: each side lies within the δ-neighborhood of the union of the other two sides.

**Problem.** Gromov hyperbolicity is invariant under quasi-isometries (via the Morse lemma that quasi-geodesics stay uniformly close to geodesics), and every finite subset of a δ-hyperbolic space approximates a metric tree up to O(δ log n).

**How the definition helps.** Replacing exact negative sectional curvature with a single additive thickness constant δ discards local smooth structure while keeping exponential divergence of geodesics (our own). Trees are 0-hyperbolic, classical hyperbolic space is log(1 + √2)-hyperbolic, and hyperbolic groups inherit a canonical boundary at infinity (our own).

**Wikipedia:** [Hyperbolic metric space](https://en.wikipedia.org/wiki/Hyperbolic_metric_space). It says: “A definition of a δ-hyperbolic space is then a geodesic metric space all of whose geodesic triangles are δ-slim. This definition is generally credited to Eliyahu Rips.”

**Sources:**

- M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publ. 8 (1987) 75–263
- M. R. Bridson and A. Haefliger, Metric Spaces of Non-Positive Curvature (1999)

### CAT(0) triangle comparison forces normed spaces to have inner products

**Remember:** Requiring triangles no fatter than Euclidean ones forces the parallelogram law on norms, giving an inner product.

*Makes the theorem clean to state or prove.* Rank \#772. MSC 51F99 (Metric geometry). arXiv math.MG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A geodesic metric space is CAT(0) if its triangles are no fatter than Euclidean ones. For any two points on the sides of a geodesic triangle, their distance is at most that between the matching points of a Euclidean triangle with the same side lengths.

**Problem.** If a real normed vector space with its norm distance is CAT(0), its norm comes from an inner product.

**How the definition helps.** Comparing the midpoint of \[x, y\] with the vertex 0 gives ‖x+y‖² + ‖x−y‖² ≤ 2‖x‖² + 2‖y‖² (our own proof). Applying this to x+y and x−y gives the reverse inequality. The resulting parallelogram law gives an inner product by the Jordan–von Neumann theorem.

**Wikipedia:** [CAT(k) space](https://en.wikipedia.org/wiki/CAT%28k%29_space). It says: “if a real normed vector space is a CAT(k) space for some real k, then it is an inner product space.”

**Sources:**

- [P. Jordan and J. von Neumann, On Inner Products in Linear, Metric Spaces (1935)](https://doi.org/10.2307/1968653)

### Abstract reflection relations classify every finite Coxeter group

**Remember:** Presenting a group by involutions (sᵢsⱼ)<sup>mᵢⱼ</sup> = 1 classifies finite Euclidean reflection groups by one matrix.

*True by definition.* Rank \#962. MSC 51F15 (Reflection groups, reflection geometries), 20F55. arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Coxeter group is a group generated by a set S of involutions subject only to pairwise order relations (sᵢsⱼ)<sup>mᵢⱼ</sup> = 1, where mᵢᵢ = 1 and mᵢⱼ = mⱼᵢ ∈ {2, 3, …, ∞} for i ≠ j.

**Problem.** Coxeter's theorem: the finite Coxeter groups are precisely the finite Euclidean reflection groups, completely classified by positive-definite Coxeter–Dynkin diagrams.

**How the definition helps.** Abstracting reflections into generators with pairwise dihedral angles π/mᵢⱼ defines a canonical symmetric bilinear form B(eᵢ, eⱼ) = −cos(π/mᵢⱼ) (our own). Tits's geometric representation acts faithfully by reflections preserving B, and finiteness holds exactly when B is positive definite — reducing classification to elementary graph inequalities (our own).

**Wikipedia:** [Coxeter group](https://en.wikipedia.org/wiki/Coxeter_group). It says: “Indeed, the finite Coxeter groups are precisely the finite Euclidean reflection groups; for example, the symmetry group of each regular polyhedron is a finite Coxeter group.”

**Sources:**

- H. S. M. Coxeter, Discrete groups generated by reflections, Ann. of Math. 35 (1934) 588–621
- J. E. Humphreys, Reflection Groups and Coxeter Groups (1990)

### Constant curvature classifies complete space forms as quotients of Sⁿ, ℝⁿ, or ℍⁿ

**Remember:** Completeness plus constant curvature classifies all nD metric space forms as quotients of Sⁿ, ℝⁿ, or ℍⁿ.

*Makes the theorem clean to state or prove.* Rank \#1953. MSC 51F10 (Absolute spaces in metric geometry), 51F05. arXiv math.DG, math.MG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A space form is a complete connected Riemannian manifold of constant sectional curvature K (positive, zero, or negative).

**Problem.** Killing–Hopf theorem: every complete connected n-dimensional space form is isometric to a quotient of the sphere Sⁿ, Euclidean space ℝⁿ, or hyperbolic space ℍⁿ by a discrete isometry group acting freely and properly discontinuously.

**How the definition helps.** Completeness prevents excised holes and guarantees via Cartan–Ambrose–Hicks that the universal cover is globally isometric to the unique simply connected model of curvature K (our own). Thus classifying absolute/constant-curvature spaces in any dimension reduces to classifying free discrete subgroups of O(n + 1), E(n), or O⁺(n, 1) (our own).

**Wikipedia:** [Killing–Hopf theorem](https://en.wikipedia.org/wiki/Killing%E2%80%93Hopf_theorem). It says: “In geometry, the Killing–Hopf theorem states that complete connected Riemannian manifolds of constant curvature are isometric to a quotient of a sphere, Euclidean space, or hyperbolic space by a group acting freely and properly discontinuously. These manifolds are called space forms.”

**Sources:**

- J. A. Wolf, Spaces of Constant Curvature (6th ed., 2011), Ch. 2

### Simple connectedness lifts local CAT(0) curvature to global CAT(0)

**Remember:** Adding simple connectedness eliminates flat cylinders, making a complete locally CAT(0) space globally CAT(0).

*Rules out counterexamples.* Rank \#4474. MSC 51F99 (Metric geometry). arXiv math.MG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A CAT(0) space is a geodesic space whose triangles are no fatter than Euclidean triangles with the same side lengths. A space is locally CAT(0) if this comparison holds in a neighborhood of each point. It is simply connected if it is path connected and every loop contracts to a point.

**Problem.** A complete, simply connected, locally CAT(0) length space is CAT(0) everywhere.

**How the definition helps.** Simple connectedness makes the space its own universal cover, which is CAT(0) by the metric Cartan–Hadamard theorem. A flat cylinder is locally CAT(0) but opposite points on a circular cross section have two shortest paths (our own example). CAT(0) spaces have unique shortest paths, so the cylinder is not CAT(0).

**Paper or page:** [A Gentle Introduction to CAT(0) Spaces](https://arxiv.org/abs/2406.09883v1). It says: “then (X̃,d̃) is a (globally) CAT(0) space.”

**Sources:** none listed.

### Bounded-multiplicity covers define Gromov's large-scale asymptotic dimension

**Remember:** Uniformly bounded covers of R-ball multiplicity ≤ n + 1 define a coarse invariant proving Yu's Novikov theorem.

*Makes the theorem clean to state or prove.* Rank \#5381. MSC 51F30 (Lipschitz and coarse geometry of metric spaces), 20F69, 53C23. arXiv math.MG, math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A metric space X has asymptotic dimension at most n if for every scale R &gt; 0 there exists a uniformly bounded cover U of X such that every ball of radius R meets at most n + 1 sets of U.

**Problem.** Asymptotic dimension is a quasi-isometry (and coarse) invariant of metric spaces and finitely generated groups, and by Guoliang Yu's theorem every group of finite homotopy type with finite asymptotic dimension satisfies the Novikov conjecture.

**How the definition helps.** Dualizing Lebesgue's small-scale covering dimension to large R-balls turns topology into coarse geometry: coarse maps inflate bounded sets to bounded sets and preserve cover multiplicity automatically (our own). Finite asymptotic dimension yields coarse embeddings into Hilbert space and proves Yu's coarse Baum–Connes isomorphism (our own).

**Wikipedia:** [Asymptotic dimension](https://en.wikipedia.org/wiki/Asymptotic_dimension). It says: “In metric geometry, asymptotic dimension of a metric space is a large-scale analog of Lebesgue covering dimension. The notion of asymptotic dimension was introduced by Mikhail Gromov in his 1993 monograph Asymptotic invariants of infinite groups in the context of geometric group theory, as a quasi-isometry invariant of finitely generated groups. As shown by Guoliang Yu, finitely generated groups of finite homotopy type with finite asymptotic dimension satisfy the Novikov conjecture.”

**Sources:**

- M. Gromov, Asymptotic invariants of infinite groups (1993)

### Local compactness saves shortest paths in complete length spaces

**Remember:** Complete locally compact length spaces have compact closed balls, so Arzelà–Ascoli extracts a shortest geodesic.

*Rules out counterexamples.* Rank \#6103. MSC 51F99 (Metric geometry). arXiv math.MG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A length space is a metric space in which the distance between two points is the infimum of the lengths of paths joining them. It is locally compact if each point has a compact neighborhood.

**Problem.** Every pair of points in a complete, locally compact length space has a shortest path.

**How the definition helps.** Completeness and local compactness make closed balls compact, by the metric Hopf–Rinow theorem. Nearly shortest paths between two points stay in a compact closed ball, so by Arzelà–Ascoli a subsequence converges to a path of minimal length (our own explanation). Without local compactness, join two points by edges of lengths 1 + 1/n for every n ≥ 1 (our own example). This space is complete and the points are at distance 1, but every joining path is longer.

**Paper or page:** [A Gentle Introduction to CAT(0) Spaces](https://arxiv.org/abs/2406.09883v1). It says: “If (X,d) is complete and locally compact, then”

**Sources:** none listed.

### Cone order makes positive linear maps nonexpansive in Hilbert's metric

**Remember:** Defining Hilbert distance via log(M/m) for mw ≤ v ≤ Mw makes cone-preserving linear maps shrink distances.

*True by definition.* Rank \#12234. MSC 51F30 (Lipschitz and coarse geometry of metric spaces). arXiv math.MG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let K be a closed convex cone with nonempty interior in a finite-dimensional real space, with K and −K meeting only at zero. Write v ≤ w when w − v ∈ K. The Hilbert distance of interior vectors v, w is log(M/m), for the least M and greatest m with mw ≤ v ≤ Mw.

**Problem.** A linear map that sends one such cone into another, and interior to interior, does not increase Hilbert distance.

**How the definition helps.** A linear map T with T(K) ⊆ K′ keeps every inequality, so mw ≤ v ≤ Mw gives mTw ≤ Tv ≤ MTw (our own proof). The best constants for Tv and Tw are therefore at least as tight, and log(M/m) can only shrink. The geometric work is identifying this formula with the cross-ratio distance on a bounded slice of the cone.

**Wikipedia:** [Hilbert metric](https://en.wikipedia.org/wiki/Hilbert_metric). It says: “M(v/w) = inf{λ : v ≤ₖ λw}, m(v/w) = sup{μ : μw ≤ₖ v}.”

**Sources:** none listed.

### Minimal-function tight spans make X-fixing short maps the identity

**Remember:** Defining the tight span by minimal f(x) + f(y) ≥ d(x, y) stops any X-fixing short map from shrinking f.

*True by definition. Confidence: medium.* Rank \#13141. MSC 51F30 (Lipschitz and coarse geometry of metric spaces), 54E35. arXiv math.MG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The tight span of a metric space (X,d) is the set of minimal functions f on X with f(x) + f(y) ≥ d(x,y) for all x, y. Minimal means that no value of f can be lowered without breaking an inequality. The tight span carries the supremum distance, and each x ∈ X embeds as the function d(x,·).

**Problem.** A short map, one that does not increase distances, from the tight span to itself that fixes each point of X is the identity.

**How the definition helps.** The distance from f to the embedded point x is f(x) (our own argument). So a short map that fixes X sends f to a function g in the tight span with g(x) ≤ f(x) for every x. Minimality of f forces g = f (our own).

**Wikipedia:** [Tight span](https://en.wikipedia.org/wiki/Tight_span). It says: “none of these distances can be reduced without violating the triangle inequality.”

**Sources:** none listed.

### Hyperconvexity aligns Vietoris–Rips and Čech complexes at every scale

**Remember:** Requiring pairwise-meeting balls to share a common point makes every Rips simplex an automatic Čech simplex.

*Rules out counterexamples.* Rank \#13311. MSC 51F99 (Metric geometry). arXiv math.MG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A metric space is hyperconvex if the closed balls B(xᵢ,rᵢ) of any family share a point whenever d(xᵢ,xⱼ) ≤ rᵢ + rⱼ for every pair. At scale r, sites span a Rips face if their pairwise distances are at most r. They span a Čech face if their closed balls of radius r/2 share a point.

**Problem.** At every scale r ≥ 0, any finite set of sites in a hyperconvex space has identical Rips and Čech complexes.

**How the definition helps.** For a Rips face the balls of radius r/2 satisfy the pairwise condition, so hyperconvexity gives a common point and a Čech face. Conversely, a common point lies within r/2 of each site, so the triangle inequality bounds pairwise distances by r (our own). In the Euclidean plane an equilateral triangle of side r &gt; 0 spans a Rips face but no Čech face.

**Paper or page:** [Geometry of Data](https://arxiv.org/abs/2203.07208v1). It says: “In a hyperconvex space, all simplices that are filled in the Vietoris-Rips complex are also filled in the Čech complex.”

**Sources:**

- [Geometry of Data, Lemma 5.1](https://arxiv.org/abs/2203.07208v1)
- [N. Aronszajn and P. Panitchpakdi, Extension of uniformly continuous transformations and hyperconvex metric spaces (1956)](https://doi.org/10.2140/pjm.1956.6.405)

### Continuous non-zero division restricts real algebras to dimensions 1, 2, 4, and 8

**Remember:** Requiring continuous division without zero divisors restricts real division algebras to dimensions 1, 2, 4, 8.

*Rules out counterexamples.* Rank \#1206. MSC 51H10 (Topological linear incidence structures), 17A35. arXiv math.AT, math.RA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A real division algebra is a finite-dimensional real vector space with a bilinear multiplication (not assumed associative or commutative) in which left and right multiplication by any nonzero element are invertible.

**Problem.** Bott–Milnor–Kervaire theorem: a finite-dimensional real division algebra exists only in dimensions 1, 2, 4, and 8, matching the line dimensions of classical compact projective planes.

**How the definition helps.** Invertible multiplication by unit vectors makes the sphere S<sup>n−1</sup> parallelizable (and constructs a map S<sup>2n−1</sup> → S<sup>n</sup> of Hopf invariant one), which Adams's K-theory theorem permits only for n ∈ {1, 2, 4, 8} (our own). Dropping associativity allows non-classical planes in dim 4, 8, 16, yet the topological dimension barrier remains intact (our own).

**Wikipedia:** [Division algebra](https://en.wikipedia.org/wiki/Division_algebra). It says: “a division algebra is, roughly speaking, an algebra over a field in which division, except by zero, is always possible. The multiplication operation of a division algebra is not assumed to be necessarily either commutative or associative.”

**Sources:**

- J. F. Adams, On the non-existence of elements of Hopf invariant one (1960)

### The Grassmannian turns k-dimensional subspaces into a smooth projective manifold

**Remember:** Parametrizing k-planes in Kⁿ by row-reduced charts makes subspace incidence a compact manifold of dim k(n−k).

*Makes the theorem clean to state or prove.* Rank \#1224. MSC 51H30 (Geometries with algebraic manifold structure), 14M15. arXiv math.AG, math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Grassmannian Gr<sub>k</sub>(V) is the parameter space of all k-dimensional linear subspaces of an n-dimensional vector space V, given affine charts by k×(n−k) matrices over each k-column pivot choice.

**Problem.** Over ℝ or ℂ, Gr<sub>k</sub>(Kⁿ) is a compact smooth manifold of dimension k(n − k) and a nonsingular projective algebraic variety (via the Plücker embedding into ℙ(Λ<sup>k</sup> V)).

**How the definition helps.** Row-echelon normalization against each k-subset of coordinates supplies explicit rational transition maps of dimension k(n − k), while compactness follows from representing subspaces by orthonormal frames O(n)/(O(k) × O(n−k)) (our own). Subspace incidence conditions then become algebraic subvarieties (Schubert varieties) (our own).

**Wikipedia:** [Grassmannian](https://en.wikipedia.org/wiki/Grassmannian). It says: “a Grassmannian 𝐆𝐫k(V), also known as a Grassmann manifold, is a differentiable manifold that parameterizes the set of all k-dimensional linear subspaces of an n-dimensional vector space V over a field K that has a differentiable structure.”

**Sources:**

- J. Harris, Algebraic Geometry: A First Course (1992)

### Apartments of Coxeter complexes unify topological flags and symmetric spaces

**Remember:** Covering a chamber complex by Coxeter apartments puts any two chambers in one flat, unifying flag geometries.

*Makes the theorem clean to state or prove.* Rank \#1976. MSC 51H05 (General theory of topological geometry), 51E24. arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Tits building is a simplicial chamber complex covered by a family of isomorphic Coxeter complexes (apartments) such that any two chambers lie in a common apartment and any two apartments sharing chambers are isomorphic fixing their overlap.

**Problem.** Buildings simultaneously axiomatize projective spaces, polar spaces, flag manifolds of reductive Lie groups, and Bruhat–Tits geometries, reducing incidence classification to spherical or affine Coxeter diagrams.

**How the definition helps.** Placing any two chambers inside a single flat apartment turns global incidence questions into finite Coxeter reflection combinatorics (our own). The deep theorem of Tits classifies all thick irreducible spherical buildings of rank ≥ 3 as arising from algebraic or classical groups (our own).

**Wikipedia:** [Building (mathematics)](https://en.wikipedia.org/wiki/Building_%28mathematics%29). It says: “a building (also Tits building, named after Jacques Tits) is a combinatorial and geometric structure which simultaneously generalizes certain aspects of flag manifolds, finite projective planes, and Riemannian symmetric spaces.”

**Sources:**

- J. Tits, Buildings of Spherical Type and Finite BN-Pairs (1974)

### Cartan connections model curved manifolds pointwise on Klein geometries G/H

**Remember:** A 𝔤-valued Cartan form soldering a principal H-bundle to M makes local equivalence to G/H mean vanishing curvature.

*Makes the theorem clean to state or prove.* Rank \#2509. MSC 51H25 (Geometries with differentiable structure), 53B15, 58H05. arXiv math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Cartan connection of type (G, H) on a smooth manifold M is an H-equivariant 𝔤-valued 1-form ω on a principal H-bundle P → M that maps each tangent space T<sub>p</sub> P isomorphically onto the Lie algebra 𝔤 and reproduces fundamental vertical vectors.

**Problem.** A manifold equipped with a Cartan connection of type (G, H) is locally isomorphic to the flat Klein homogeneous geometry G/H if and only if its Cartan curvature Ω = dω + ½\[ω, ω\] vanishes identically.

**How the definition helps.** When Ω = 0, ω satisfies the Maurer–Cartan equation of G, so Frobenius integrability immediately yields a local developing map P → G descending to a local isomorphism M → G/H (our own). Thus conformal, projective, and Riemannian geometries all become instances of one moving-frame framework (our own).

**Wikipedia:** [Cartan connection](https://en.wikipedia.org/wiki/Cartan_connection). It says: “a Cartan connection is a flexible generalization of the notion of an affine connection. It may also be regarded as a specialization of the general concept of a principal connection, in which the geometry of the principal bundle is tied to the geometry of the base manifold using a solder form. Cartan connections describe the geometry of manifolds modelled on homogeneous spaces.”

**Sources:**

- R. W. Sharpe, Differential Geometry: Cartan's Generalization of Klein's Erlangen Program (1997)

### Transitive symmetry turns incidence geometries into coset manifolds G/H

**Remember:** Identifying a transitive geometry X with cosets G/H gives points and flags a canonical quotient topology.

*True by definition.* Rank \#3098. MSC 51H05 (General theory of topological geometry), 51H20. arXiv math.MG, math.DG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A homogeneous space for a topological or Lie group G is a space X on which G acts transitively, so picking a basepoint x₀ identifies X with the coset space G/H where H is the stabilizer of x₀.

**Problem.** If a Lie group G acts transitively and continuously on a locally compact geometry X, then X carries a unique G-invariant smooth manifold structure diffeomorphic to G/H, and incidence between points and blocks reduces to coset intersection.

**How the definition helps.** By the closed subgroup theorem, H is an embedded Lie subgroup and G/H acquires a canonical quotient topology and smooth atlas where G acts by diffeomorphisms (our own). Incidence of a point gH and a line kK simply tests whether gH ∩ kK ≠ ∅, turning topological geometry into Lie group structure (our own).

**Wikipedia:** [Homogeneous space](https://en.wikipedia.org/wiki/Homogeneous_space). It says: “a homogeneous space for a group G is a non-empty manifold or topological space X on which G acts transitively.”

**Sources:**

- H. Salzmann et al., Compact Projective Planes (1995)

### Local triviality makes flag projections yield exact homotopy sequences

**Remember:** Requiring incidence maps to look locally like B × F unlocks exact homotopy sequences constraining dimensions.

*Makes the theorem clean to state or prove.* Rank \#3883. MSC 51H05 (General theory of topological geometry), 55R10. arXiv math.GT, math.MG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A fiber bundle π: E → B with fiber F is a continuous surjection that is locally homeomorphic over open sets U ⊆ B to the product projection U × F → U.

**Problem.** Every fiber bundle over a paracompact base has the homotopy lifting property, yielding a long exact sequence in homotopy groups that tightly constrains the topology of topological planes and spheres.

**How the definition helps.** Local triviality lets paths and homotopies in the base lift piece by piece into E, producing the connecting homomorphism π<sub>k</sub>(B) → π<sub>k−1</sub>(F) (our own). In topological geometry, applying this to Hopf-like line pencils restricts compact projective planes to dimensions 2, 4, 8, and 16 (our own).

**Wikipedia:** [Fiber bundle](https://en.wikipedia.org/wiki/Fiber_bundle). It says: “a fiber bundle (Commonwealth English: fibre bundle) is a space that is locally a product space, but globally may have a different topological structure.”

**Sources:**

- N. Steenrod, The Topology of Fibre Bundles (1951)

### The octonionic Cayley plane is the maximal 16-dimensional Moufang plane

**Remember:** Building 𝕆ℙ² from rank-1 Hermitian octonion matrices yields a 16D Moufang plane that cannot embed in any 𝕆ℙ³.

*Makes the theorem clean to state or prove.* Rank \#3931. MSC 51H20 (Topological geometries on manifolds), 51H10. arXiv math.DG, math.MG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Cayley plane 𝕆ℙ² is the 16-dimensional compact projective plane over the nonassociative octonions 𝕆, realized geometrically as the homogeneous symmetric space F₄ / Spin(9) (or rank-1 projections in the 3×3 Hermitian octonion Jordan algebra).

**Problem.** 𝕆ℙ² is a compact connected 16-dimensional non-Desarguesian Moufang projective plane, and no octonionic projective space 𝕆ℙⁿ exists for n ≥ 3.

**How the definition helps.** Because 𝕆 is alternative rather than associative, homogeneous triples fail to define consistent lines directly, so rank-1 Jordan idempotents supply the points and lines cleanly while guaranteeing Moufang symmetry (our own). By the Veblen–Young theorem, any 3-space forces Desargues and hence associativity, barring 𝕆ℙ³ (our own).

**Wikipedia:** [Cayley plane](https://en.wikipedia.org/wiki/Cayley_plane). It says: “the Cayley plane (or octonionic projective plane) P2(O) is a projective plane over the octonions. The Cayley plane was discovered in 1933 by Ruth Moufang”

**Sources:**

- J. C. Baez, The Octonions (2002)

### Making every line a translation line classifies Moufang planes by alternative rings

**Remember:** Requiring transitive elations along every line makes Moufang planes correspond to alternative division rings.

*True by definition.* Rank \#4509. MSC 51H10 (Topological linear incidence structures), 51A35, 17D05. arXiv math.MG, math.RA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Moufang plane is a projective plane in which every line is a translation line, meaning that for every line ℓ the group of elations with axis ℓ acts transitively on points outside ℓ.

**Problem.** Moufang–Bruck–Kleinfeld theorem: every Moufang plane is coordinatized by an alternative division ring, and the only connected locally compact topological Moufang planes are those over ℝ, ℂ, ℍ, and 𝕆.

**How the definition helps.** Transitive elations along every axis force the planar ternary ring to satisfy both distributive laws and the Moufang identities, which define alternative division rings (our own). In the connected locally compact setting, Pontryagin–Skornyakov classification leaves only ℝ, ℂ, ℍ, and 𝕆 (our own).

**Wikipedia:** [Moufang plane](https://en.wikipedia.org/wiki/Moufang_plane). It says: “A translation plane is a projective plane that has a translation line, that is, a line with the property that the group of automorphisms that fixes every point of the line acts transitively on the points of the plane not on the line. A translation plane is Moufang if every line of the plane is a translation line.”

**Sources:**

- D. R. Hughes and F. C. Piper, Projective Planes (1973)

### Quaternionic lines build compact 4n-manifolds whose projective line is S⁴

**Remember:** Taking quaternionic lines in ℍⁿ⁺¹ produces closed 4n-manifolds ℍℙⁿ with ℍℙ¹ ≅ S⁴ and cohomology concentrated in 4k.

*True by definition.* Rank \#6997. MSC 51H20 (Topological geometries on manifolds), 51H10. arXiv math.GT, math.MG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Quaternionic projective space ℍℙⁿ is the compact 4n-dimensional manifold of 1-dimensional right ℍ-subspaces of ℍⁿ⁺¹, realized as the quotient S<sup>4n+3</sup> / S³ under unit-quaternion scaling.

**Problem.** ℍℙ¹ is homeomorphic to the 4-sphere S⁴, ℍℙⁿ has cells only in dimensions 0, 4, …, 4n, and ℍℙ² is the unique classical compact 8-dimensional projective plane.

**How the definition helps.** Adding a point at infinity to ℍ ≅ ℝ⁴ via homogeneous coordinates \[q : 1\] compactifies ℝ⁴ directly into ℍℙ¹ ≅ S⁴ and yields the quaternionic Hopf fibration S³ → S⁷ → S⁴ (our own). Noncommutativity of ℍ prevents Pappus's theorem, yet associativity allows ℍℙⁿ to exist in every dimension n (our own).

**Wikipedia:** [Quaternionic projective space](https://en.wikipedia.org/wiki/Quaternionic_projective_space). It says: “Quaternionic projective space of dimension n is usually denoted by ℍℙn and is a closed manifold of (real) dimension 4n. It is a homogeneous space for a Lie group action, in more than one way. The quaternionic projective line ℍℙ1 is homeomorphic to the 4-sphere.”

**Sources:**

- H. Salzmann et al., Compact Projective Planes (1995)

### One-point circle completion turns inversions into automorphisms of a Möbius plane

**Remember:** Adjoining ∞ to ℝ² and merging lines with circles makes every three distinct points lie on a unique Möbius circle.

*Makes the theorem clean to state or prove.* Rank \#8016. MSC 51H15 (Topological nonlinear incidence structures), 51B10. arXiv math.MG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Möbius (inversive) plane is an incidence structure of points and circles in which every three distinct points lie on a unique circle, every tangent circle is unique at a point-circle pair, and the classical model is ℝ² ∪ {∞} ≅ S².

**Problem.** Deleting any point of a Möbius plane produces an affine plane, and in the classical topological Möbius plane every circle inversion is a homeomorphic automorphism.

**How the definition helps.** Treating straight lines as circles through ∞ removes all parallel and center-of-inversion exceptions so three points always determine a unique circle and inversion swaps ∞ with the center smoothly (our own). Stereographic projection identifies these circles with nontrivial plane sections of S² (our own).

**Wikipedia:** [Möbius plane](https://en.wikipedia.org/wiki/M%C3%B6bius_plane). It says: “the classical Möbius plane (named after August Ferdinand Möbius) is the Euclidean plane supplemented by a single point at infinity. It is also called the inversive plane because it is closed under inversion with respect to any generalized circle”

**Sources:**

- P. Dembowski, Finite Geometries (1968)

### The rational normal curve puts every n + 1 points in general linear position

**Remember:** Mapping \[s : t\] to degree-n monomials puts every n + 1 points of the rational normal curve in general position.

*True by definition.* Rank \#8054. MSC 51H30 (Geometries with algebraic manifold structure), 51N35. arXiv math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The rational normal curve of degree n in ℙⁿ is the image of ℙ¹ under the Veronese map \[s : t\] ↦ \[sⁿ : sⁿ⁻¹t : … : tⁿ\], whose affine trace is the moment curve t ↦ (t, t², …, tⁿ).

**Problem.** Any n + 1 distinct points on a rational normal curve in ℙⁿ are linearly independent, every hyperplane meets the curve in n points (counted with multiplicity), and any n + 3 points in general position lie on a unique rational normal curve.

**How the definition helps.** Evaluating n + 1 distinct points produces a Vandermonde matrix whose determinant ∏(t<sub>i</sub> − t<sub>j</sub>) is automatically nonzero, proving general linear position in one line (our own). Projective uniqueness follows from normalizing n + 2 points to the standard projective frame (our own).

**Wikipedia:** [Rational normal curve](https://en.wikipedia.org/wiki/Rational_normal_curve). It says: “the rational normal curve is a smooth, rational curve C of degree n in projective n-space Pn. It is a simple example of a projective variety; formally, it is the Veronese variety when the domain is the projective line.”

**Sources:**

- J. Harris, Algebraic Geometry: A First Course (1992)

### Continuous join and meet restrict compact projective planes to dim 2, 4, 8, 16

**Remember:** Making join and meet continuous on a compact connected projective plane restricts dim P to 2, 4, 8, 16.

*True by definition.* Rank \#12403. MSC 51H10 (Topological linear incidence structures), 51H20. arXiv math.GT, math.MG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A topological projective plane is a projective plane whose point set P and line set L carry topologies such that joining distinct points and intersecting distinct lines are continuous maps.

**Problem.** Salzmann's topology theorem: a compact connected topological projective plane of finite dimension has dim P = 2m with m ∈ {1, 2, 3, 4}; if Aut(P) acts transitively on points, P is classical over ℝ, ℂ, ℍ, or 𝕆.

**How the definition helps.** Continuity of join and meet turns every line into a homotopy sphere Sᵐ and gives a Hopf-fibration-like bundle over the plane, so Adams's Hopf invariant one theorem restricts m to 1, 2, 4, or 8 (dim P = 2, 4, 8, 16) (our own). Compactness then makes Aut(P) a locally compact transformation group, letting Lie group methods classify homogeneous and high-symmetry planes (our own).

**Wikipedia:** [Topological geometry](https://en.wikipedia.org/wiki/Topological_geometry). It says: “If the dimension of the point space P of a compact connected projective plane is finite, then dim P = 2m with m ∈ {1, 2, 3, 4}.”

**Sources:**

- H. Salzmann, D. Betten, T. Grundhöfer, H. Hähl, R. Löwen, and M. Stroppel, Compact Projective Planes (1995)
- L. A. Skornyakov, Topological projective planes, Trudy Moskov. Mat. Obšč. 3 (1954) 347–373

### Quaternion multiplication makes Clifford parallels fibrate elliptic 3-space

**Remember:** Left and right products in S³/{±1} ≅ ℝℙ³ generate equidistant Clifford parallels and a two-sided group.

*True by definition.* Rank \#6138. MSC 51J10 (Projective incidence groups), 51M10. arXiv math.MG, math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** In 3-dimensional elliptic space ℝℙ³ ≅ S³ / {±1}, two skew projective lines are Clifford parallel (left or right paratactic) if the elliptic perpendicular distance between them is constant along their entire length.

**Problem.** Through every point outside a line ℓ in elliptic 3-space pass exactly one left and one right Clifford parallel to ℓ, partitioning ℝℙ³ into equidistant great-circle fibers (the Hopf–Clifford fibration) and making SO(3) a two-sided projective incidence group.

**How the definition helps.** Identifying elliptic 3-space with unit quaternions modulo ±1 makes lines cosets of circle subgroups, and left or right multiplication is an elliptic isometry translating any line onto an equidistant skew line (our own). Because left and right translations commute, two distinct parallelism classes emerge directly from quaternion noncommutativity (our own).

**Wikipedia:** [Clifford parallel](https://en.wikipedia.org/wiki/Clifford_parallel). It says: “In elliptic geometry, two lines are Clifford parallel or paratactic lines if the perpendicular distance between them is constant from point to point.”

**Sources:**

- H. S. M. Coxeter, Non-Euclidean Geometry (1942)

### Unit biquaternions realize the Lorentz group as a projective group

**Remember:** Complexifying quaternions into ℂ ⊗\_ℝ ℍ makes the unit quadric SL(2, ℂ), double-covering the Lorentz group.

*True by definition.* Rank \#10981. MSC 51J10 (Projective incidence groups), 51J15. arXiv math.MG, math-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The biquaternions are the complexified quaternion algebra ℂ ⊗\_ℝ ℍ ≅ M₂(ℂ) of elements w + xi + yj + zk with complex coefficients, equipped with the complex quadratic norm N(q) = w² + x² + y² + z².

**Problem.** The multiplicative group of unit biquaternions (N(q) = 1) is isomorphic to SL(2, ℂ) and double-covers the proper orthochronous Lorentz group SO⁺(1, 3) (and the Möbius group PSL(2, ℂ)).

**How the definition helps.** Identifying ℂ ⊗\_ℝ ℍ with 2×2 complex matrices turns the biquaternion norm directly into the determinant, so unit biquaternions equal SL(2, ℂ) and act on Hermitian 2×2 spacetime matrices by congruence q X q† preserving det X (our own). Quotienting by ±1 realizes SO⁺(1, 3) inside a complex projective quadric (our own).

**Wikipedia:** [Biquaternion](https://en.wikipedia.org/wiki/Biquaternion). It says: “the unit quasi-sphere of the biquaternions provides a representation of the Lorentz group, which is the foundation of special relativity. The algebra of biquaternions can be considered as a tensor product C ⊗R H”

**Sources:**

- W. R. Hamilton, Lectures on Quaternions (1853)

### Hall quasifields construct non-Desarguesian translation planes of order q²

**Remember:** Twisting multiplication on a quadratic extension of 𝔽<sub>q</sub> builds Hall quasifields and planes of order q².

*True by definition.* Rank \#11003. MSC 51J20 (Representation by near-fields and near-algebras), 51A40. arXiv math.CO, math.MG. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Hall plane of order q² (q &gt; 2 a prime power) is the finite translation plane coordinatized by a Hall quasifield—equivalently obtained from the Desarguesian plane PG(2, q²) by replacing one regulus of its spread by the opposite regulus (derivation).

**Problem.** For every prime power q &gt; 2, there exists a finite non-Desarguesian translation plane of order q², proving Desargues's theorem fails even in finite translation planes of prime-power square order.

**How the definition helps.** Swapping a regulus inside the regular spread of PG(3, q) preserves the partition of vectors into 2-dimensional subspaces, so André's spread construction immediately yields a valid translation plane while breaking linearity over 𝔽<sub>q²</sub> (our own). The smallest Hall plane has order 9, the minimal order of any non-Desarguesian plane (our own).

**Wikipedia:** [Hall plane](https://en.wikipedia.org/wiki/Hall_plane). It says: “a Hall plane is a non-Desarguesian projective plane constructed by Marshall Hall Jr. (1943). There are examples of order p2n for every prime p and every positive integer n provided p2n &gt; 4.”

**Sources:**

- M. Hall Jr., Projective planes (1943)

### Homogeneous triples over a regular near-field build self-dual Hughes planes

**Remember:** Homogeneous triples over a regular near-field build self-dual non-Desarguesian planes with no translation line.

*True by definition.* Rank \#11025. MSC 51J20 (Representation by near-fields and near-algebras), 51A35. arXiv math.CO, math.MG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Hughes plane of odd square order q² is a finite projective plane whose points are nonzero right-homogeneous triples over a regular Dickson near-field K of order q² (with center 𝔽<sub>q</sub>) and whose lines are images of x + ty + z = 0 under GL(3, 𝔽<sub>q</sub>).

**Problem.** For every odd prime power q, the Hughes plane of order q² is a finite self-dual non-Desarguesian projective plane that is neither a translation plane nor dual to one (Lenz–Barlotti class I.1).

**How the definition helps.** Because K is a 2-dimensional vector space over its center 𝔽<sub>q</sub>, GL(3, 𝔽<sub>q</sub>) acts naturally on homogeneous K-triples and generates a full set of lines from one base equation x + ty + z = 0 without needing left distributivity (our own). The center 𝔽<sub>q</sub> embeds as a canonical Baer subplane PG(2, q) invariant under all collineations (our own).

**Wikipedia:** [Hughes plane](https://en.wikipedia.org/wiki/Hughes_plane). It says: “a Hughes plane is one of the non-Desarguesian projective planes found by Hughes (1957). There are examples of order p2n for every odd prime p and every positive integer n.”

**Sources:**

- D. R. Hughes, A class of non-Desarguesian projective planes (1957)

### Unit split-quaternions realize hyperbolic and Lorentzian kinematic spaces

**Remember:** Setting i² = −1, j² = k² = +1 gives an indefinite norm whose unit group SL(2, ℝ) covers hyperbolic motions.

*True by definition.* Rank \#11406. MSC 51J15 (Kinematic spaces), 51N30. arXiv math.MG, math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The split-quaternions are the 4-dimensional real associative algebra spanned by {1, i, j, k} with i² = −1, j² = k² = +1, and ijk = −1, equipped with the signature-(2, 2) quadratic norm w² + x² − y² − z².

**Problem.** The split-quaternion algebra is isomorphic to M₂(ℝ), and its unit-norm elements form SL(2, ℝ), double-covering the orientation-preserving motion group PSL(2, ℝ) ≅ SO⁺(1, 2) of the hyperbolic plane and (2+1)-dimensional Minkowski space.

**How the definition helps.** Unlike Hamilton's quaternions, the indefinite norm splits the algebra into M₂(ℝ) with determinant equal to the quaternion norm, so norm-1 multiplication composes hyperbolic isometries and Lorentz boosts algebraically (our own). Projectivizing the algebra yields the anti-de Sitter kinematic quadric (our own).

**Wikipedia:** [Split-quaternion](https://en.wikipedia.org/wiki/Split-quaternion). It says: “the split-quaternions or coquaternions form an algebraic structure introduced by James Cockle in 1849 under the latter name. They form an associative algebra of dimension four over the real numbers.”

**Sources:**

- J. Cockle, On systems of algebra involving more than one imaginary (1849)

### Norm-indexed Galois twists build André quasifields and near-field planes

**Remember:** Norm-indexed Galois twists a ∘ b = a<sup>{q</sup><sup>λ(N(b))</sup>}·b turn 𝔽<sub>q<sup>d</sup></sub> into André quasifields and near-field planes.

*True by definition.* Rank \#11428. MSC 51J20 (Representation by near-fields and near-algebras), 51A40. arXiv math.CO, math.MG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An André quasifield is obtained from a finite field 𝔽<sub>q<sup>d</sup></sub> by keeping ordinary addition and redefining multiplication as a ∘ b = a<sup>{q</sup><sup>λ(N(b))</sup>} b, where λ chooses a Galois exponent depending on the norm N(b) ∈ 𝔽<sub>q</sub>\*; its translation plane is an André plane.

**Problem.** André planes unify Desarguesian planes, Hall planes, and two-dimensional regular near-field planes in one Galois-twist family, producing exponentially many non-isomorphic finite translation planes.

**How the definition helps.** Because the exponent depends only on the norm N(b), right distributivity (a₁ + a₂) ∘ b = a₁ ∘ b + a₂ ∘ b holds automatically by linearity of the Frobenius automorphism, and solving a ∘ x = b reduces to finding N(x) first (our own). Choosing λ to be a group homomorphism makes multiplication associative, yielding Dickson near-fields (our own).

**Wikipedia:** [André plane](https://en.wikipedia.org/wiki/Andr%C3%A9_plane). It says: “André planes are a class of finite translation planes found by André. The Desarguesian plane and the Hall planes are examples of André planes; the two-dimensional regular nearfield planes are also André planes.”

**Sources:**

- J. André, Über nicht-Desarguessche Ebenen mit transitiver Translationsgruppe (1954)

### Correspondences make Gromov–Hausdorff distance control diameters

**Remember:** Halving infimal correspondence distortion sup \|d(x, x′) − d(y, y′)\| bounds diameter differences by 2 d<sub>GH</sub>.

*True by definition.* Rank \#1252. MSC 51K05 (General theory of distance geometry). arXiv math.MG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A correspondence between compact metric spaces X and Y pairs every point of each space with at least one point of the other. Its distortion is the supremum of \|d(x,x′) − d(y,y′)\| over paired couples (x,y) and (x′,y′). The Gromov–Hausdorff distance is half the infimum of distortions.

**Problem.** The diameters of two nonempty compact metric spaces differ by at most twice their Gromov–Hausdorff distance.

**How the definition helps.** Each distance in one space is paired with a distance in the other that differs by at most the distortion, so the diameters differ by at most the distortion (our own proof). Taking the infimum over correspondences gives twice the Gromov–Hausdorff distance. This uses the standard fact that the correspondence formula agrees with the definition by embeddings.

**Paper or page:** [Lectures on Hausdorff and Gromov-Hausdorff Distance Geometry](https://arxiv.org/abs/2012.00756v1). It says: “in fact, diam Xₖ → diam Y”

**Sources:** none listed.

### Uniform ε-cover counts give Gromov–Hausdorff compactness

**Remember:** Uniform diameter and ε-ball cover bounds approximate every space by finite nets, yielding Gromov compactness.

*Rules out counterexamples.* Rank \#1575. MSC 51K05 (General theory of distance geometry). arXiv math.MG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A family of metric spaces is uniformly totally bounded if two bounds hold for all members at once. Every diameter is at most one number D. For each ε &gt; 0, at most N(ε) balls of radius ε cover each member, where N(ε) does not depend on the member.

**Problem.** A uniformly totally bounded family of nonempty compact metric spaces has compact closure for Gromov–Hausdorff distance. This distance measures how far two compact metric spaces are from being isometric.

**How the definition helps.** The ball centers approximate every member within ε by at most N(ε) points, so the family is totally bounded for Gromov–Hausdorff distance (our own explanation). The space of compact metric spaces is complete for this distance, so the closure is compact, which is Gromov's compactness theorem. Without a uniform count, finite spaces with all distances one have bounded diameter but no convergent subsequence as their sizes grow (our own example).

**Paper or page:** [Lectures on Hausdorff and Gromov-Hausdorff Distance Geometry](https://arxiv.org/abs/2012.00756v1). It says: “There is a number D ≥ 0 and a function N : (0,∞) → ℕ such that for all X ∈ 𝒞 we have diam X ≤ D and cov(X,ε) ≤ N(ε).”

**Sources:** none listed.

### Unique geodesic arcs define real trees as 0-hyperbolic metric spaces

**Remember:** Requiring a unique embedded arc between every two points makes real trees exactly the 0-hyperbolic geodesic spaces.

*True by definition.* Rank \#5413. MSC 51K05 (General theory of distance geometry), 51F99. arXiv math.MG, math.GR. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A real tree (ℝ-tree) is a metric space in which every pair of points is joined by a unique topological arc, and that arc is an isometric copy of a real interval.

**Problem.** A connected metric space is an ℝ-tree iff it is geodesic and 0-hyperbolic (satisfies the four-point condition d(x, y) + d(z, w) ≤ max(d(x, z) + d(y, w), d(x, w) + d(y, z))), and asymptotic cones of hyperbolic spaces are ℝ-trees.

**How the definition helps.** Uniqueness of arcs forces every geodesic triangle to be a tripod (all three sides meet at a single center), which makes Gromov's thinness constant δ = 0 immediately (our own). Conversely, the four-point inequality prevents metric loops and turns any finite tree metric into a unique minimal ℝ-tree (Buneman's theorem) (our own).

**Wikipedia:** [Real tree](https://en.wikipedia.org/wiki/Real_tree). It says: “real trees (also called ℝ-trees) are a class of metric spaces generalising simplicial trees. They arise naturally in many mathematical contexts, in particular geometric group theory and probability theory. They are also the simplest examples of Gromov hyperbolic spaces.”

**Sources:**

- J. W. Morgan and P. B. Shalen, Valuations, trees, and degenerations of hyperbolic structures (1984)

### Local geodesic extension axiomatizes Busemann G-spaces without calculus

**Remember:** Adding finite compactness and unique local geodesic extension to Menger convexity gives synthetic straight lines.

*Makes the theorem clean to state or prove.* Rank \#10231. MSC 51K05 (General theory of distance geometry), 53C70. arXiv math.MG, math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Busemann G-space is a finitely compact, Menger-convex metric space in which every short segment extends locally beyond its endpoints and geodesic extensions are unique.

**Problem.** In any Busemann G-space, every local geodesic extends to a globally defined local isometry ℝ → X, every point has the same local topology (homogeneity), and for dimensions ≤ 4 every G-space is a topological manifold.

**How the definition helps.** Menger convexity plus finite compactness supplies shortest segments, while unique local extension prevents branching so geodesics behave like smooth exponential curves without a differentiable structure (our own). Whether every higher-dimensional G-space is a manifold remains the celebrated Busemann conjecture (our own).

**Wikipedia:** [Busemann G-space](https://en.wikipedia.org/wiki/Busemann_G-space). It says: “Every Busemann G-space is a homogeneous space. The Busemann conjecture states that every Busemann G-space is a topological manifold.”

**Sources:**

- H. Busemann, The Geometry of Geodesics (1955)

### Intrinsic cone-angle metrics uniquely determine convex polyhedra in ℝ³

**Remember:** A flat metric on S² with cone angles &lt; 2π uniquely realizes as a convex polyhedron in ℝ³ up to isometry.

*Makes the theorem clean to state or prove.* Rank \#2538. MSC 51L20 (Geometry of orders of surfaces), 52B10, 52A15. arXiv math.MG, math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A convex polyhedral metric on the 2-sphere S² is a geodesic metric locally isometric to the Euclidean plane away from finitely many vertices, each having total cone angle strictly less than 2π.

**Problem.** Alexandrov's uniqueness and existence theorem: every convex polyhedral metric on S² is realized by a convex polyhedron (possibly a doubly covered polygon) in ℝ³, unique up to Euclidean rigid motion.

**How the definition helps.** Encoding polyhedra purely by their intrinsic flat-with-cone-defects metric lets Cauchy's combinatorial rigidity theorem prove uniqueness while a continuity argument (invariance of domain on the moduli space of vertex metrics) proves global existence (our own). The hard work is showing the realization map is proper and open on the space of metrics (our own).

**Wikipedia:** [Alexandrov's theorem on polyhedra](https://en.wikipedia.org/wiki/Alexandrov%27s_theorem_on_polyhedra). It says: “Alexandrov's theorem on polyhedra is a rigidity theorem in mathematics, describing three-dimensional convex polyhedra in terms of the distances between points on their surfaces. It implies that convex polyhedra with distinct shapes from each other also have distinct metric spaces of surface distances”

**Sources:**

- A. D. Alexandrov, Convex Polyhedra (1950)

### Total curvature bounds every closed space curve by at least 2π

**Remember:** Measuring total curvature as spherical tangent-curve length proves ∫ κ ds ≥ 2π via hemisphere containment.

*Makes the theorem clean to state or prove.* Rank \#3973. MSC 51L05 (Geometry of orders of nondifferentiable curves), 53A04. arXiv math.DG, math.MG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The total absolute curvature of a closed smooth space curve γ is ∫ κ(s) ds (extended to nondifferentiable curves as the supremum of turning-angle sums of inscribed polygons), equal to the length of its unit tangent indicatrix on S².

**Problem.** Fenchel's theorem: every closed space curve has total curvature at least 2π, with equality if and only if it is a plane convex curve.

**How the definition helps.** Because γ is closed, ∫ T(s) ds = 0, so the tangent indicatrix T(s) on S² cannot lie in any open hemisphere; by Crofton's or Horn's spherical lemma, any closed curve on S² not contained in an open hemisphere has length at least 2π (our own). Equality forces the indicatrix to be a great circle, pinning γ to a plane convex curve (our own).

**Wikipedia:** [Fenchel's theorem](https://en.wikipedia.org/wiki/Fenchel%27s_theorem). It says: “Fenchel's theorem is an inequality on the total absolute curvature of a closed smooth space curve, stating that it is always at least 2π.”

**Sources:**

- W. Fenchel, Über Krümmung und Windung geschlossener Raumkurven (1929)

### Polygonal total curvature forces every knotted space curve to turn past 4π

**Remember:** Averaging local-maxima counts over all projection directions shows total curvature ≤ 4π forces a 1-bridge unknot.

*Makes the theorem clean to state or prove.* Rank \#4554. MSC 51L05 (Geometry of orders of nondifferentiable curves), 57K10. arXiv math.GT, math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a closed space curve γ, the Milnor total curvature is the supremum of exterior turning-angle sums over all inscribed polygons, which equals ∫ κ ds for smooth curves and equals π times the average number of local maxima of linear height functions.

**Problem.** Fáry–Milnor theorem: every nontrivially knotted simple closed space curve has total curvature strictly greater than 4π.

**How the definition helps.** Integrating the count of local maxima of x ↦ u·γ(s) over unit directions u ∈ S² equals (1/π) ∫ κ ds; if total curvature is ≤ 4π, some direction u has at most one local maximum and one local minimum, allowing the curve to be swept across level planes and unknotted (our own). This directly links geometric plane-intersection order (≥ 4) to knot topology (our own).

**Wikipedia:** [Fáry–Milnor theorem](https://en.wikipedia.org/wiki/F%C3%A1ry%E2%80%93Milnor_theorem). It says: “the Fáry–Milnor theorem, named after István Fáry and John Milnor, states that three-dimensional smooth curves with small total curvature must be unknotted.”

**Sources:**

- J. W. Milnor, On the total curvature of knots (1950)

### Area bisection on the sphere forces at least four spherical inflection points

**Remember:** Bisecting S² area forces geodesic curvature ∫ κ<sub>g</sub> ds = 0 and rules out hemispheres, guaranteeing ≥ 4 inflections.

*Makes the theorem clean to state or prove.* Rank \#7033. MSC 51L15 (n-vertex theorems via direct methods), 53A04. arXiv math.DG, math.SG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An inflection point of a smooth curve on the unit sphere S² is a point where its geodesic curvature changes sign—equivalently where the curve crosses its tangent great circle.

**Problem.** Arnold's tennis ball theorem: every smooth simple closed curve on S² that divides the sphere into two equal-area regions has at least four inflection points (and centrally symmetric ones have at least six).

**How the definition helps.** By Gauss–Bonnet, bisecting the 4π area makes ∫ κ<sub>g</sub> ds = 2π − 2π = 0, forcing sign changes; moreover, the curve cannot lie in any closed hemisphere, so a Sturm–Segre intersection count with great circles forbids having only two inflections (our own). This is the spherical counterpart of the planar four-vertex theorem (our own).

**Wikipedia:** [Tennis ball theorem](https://en.wikipedia.org/wiki/Tennis_ball_theorem). It says: “the tennis ball theorem states that any smooth curve on the surface of a sphere that divides the sphere into two equal-area subsets without touching or crossing itself must have at least four inflection points”

**Sources:**

- V. I. Arnold, Topological Invariants of Plane Curves and Caustics (1994)

### Secant-ray limits build tangent cones for nonsmooth curves and surfaces

**Remember:** Collecting all limit directions of secant rays from p defines the tangent cone even at corners and singular points.

*Makes the theorem clean to state or prove.* Rank \#9624. MSC 51L10 (Directly differentiable curves in geometric order structures), 53A04. arXiv math.MG, math.DG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The (Bouligand contingent) tangent cone to a set or curve S at a point p ∈ S is the closed cone of all limit vectors lim<sub>n→∞</sub> t<sub>n</sub>(x<sub>n</sub> − p) with x<sub>n</sub> ∈ S converging to p and t<sub>n</sub> &gt; 0.

**Problem.** Every point of an arbitrary subset of ℝⁿ has a well-defined closed tangent cone, which reduces to the classical tangent space at smooth points and yields first-order optimality conditions at nonsmooth corners.

**How the definition helps.** Replacing linear derivative approximations by limits of secant rays requires zero differentiability assumptions while staying invariant under diffeomorphisms (our own). On a convex curve or polyhedral surface, the tangent cone cleanly captures the exact angle between left and right tangents (our own).

**Wikipedia:** [Tangent cone](https://en.wikipedia.org/wiki/Tangent_cone). It says: “the tangent cone is a generalization of the notion of the tangent space (applied to manifolds in the usual differential geometry setting) to irregular surfaces, that may contain singularities such as angular corners.”

**Sources:**

- G. Bouligand, Introduction à la géométrie infinitésimale directe (1932)

### Circular curvature lines classify Dupin cyclides as inversions of tori

**Remember:** Double channel envelopes of spheres classify Dupin cyclides as Möbius inversions of tori, cones, and cylinders.

*True by definition.* Rank \#10267. MSC 51L20 (Geometry of orders of surfaces), 53A05. arXiv math.DG, math.MG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Dupin cyclide is a surface in ℝ³ that is a channel surface (envelope of a one-parameter family of spheres) in two different ways—equivalently a surface all of whose lines of curvature are circles or straight lines.

**Problem.** Maxwell–Dupin theorem: every Dupin cyclide is the image of a standard circular torus, circular cylinder, or double circular cone under a sphere inversion (Möbius transformation).

**How the definition helps.** Because sphere inversion preserves both spheres and lines of curvature, sending one singular focal point (or sphere-contact point) to infinity straightens one family of circular curvature lines into straight generators or meridian circles of a torus/cylinder/cone (our own). Thus Möbius symmetry collapses all algebraic quartic cyclides into three elementary shapes (our own).

**Wikipedia:** [Dupin cyclide](https://en.wikipedia.org/wiki/Dupin_cyclide). It says: “a Dupin cyclide or cyclide of Dupin is any geometric inversion of a standard torus, cylinder or double cone.”

**Sources:**

- T. E. Cecil, Lie Sphere Geometry (1992)

### The Laguerre–Forsyth cubic differential detects sextactic points on ovals

**Remember:** Normalizing a curve's 3rd-order ODE isolates the Laguerre–Forsyth invariant, vanishing at sextactic points.

*Makes the theorem clean to state or prove.* Rank \#11051. MSC 51L15 (n-vertex theorems via direct methods), 53A20, 53C75. arXiv math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a smooth plane projective curve p: ℙ¹ → ℙ², normalizing its associated linear third-order ODE to x‴ + Rx = 0 defines the Laguerre–Forsyth invariant P(dt)³, a projectively invariant cubic differential whose zeros are sextactic points (where the osculating conic has 6-point contact).

**Problem.** The Laguerre–Forsyth invariant vanishes identically iff the curve is a conic, and every smooth closed convex plane curve has at least six sextactic points (Mukhopadhyaya's six-vertex theorem).

**How the definition helps.** Eliminating the lower-order terms of the 3rd-order ODE leaves a single projective invariant measuring deviation from conics (just as κ′ measures deviation from circles) (our own). Integrating against the 5-dimensional space of quadratic forms forces at least six sign changes on any oval (our own).

**Wikipedia:** [Laguerre–Forsyth invariant](https://en.wikipedia.org/wiki/Laguerre%E2%80%93Forsyth_invariant). It says: “After a change of variables of the form t→f(t),x→g(t)−1x, this equation can be further reduced to an equation without first or second derivative terms x‴+Rx=0. The invariant P=(f′)2R is the Laguerre–Forsyth invariant.”

**Sources:**

- V. Ovsienko and S. Tabachnikov, Projective Differential Geometry Old and New (2005)

### The Dehn invariant solves Hilbert's third problem in one calculation

**Remember:** Tensoring edge lengths with dihedral angles mod πℚ stays invariant under cutting, separating cube from tetrahedron.

*Makes the theorem clean to state or prove.* Rank \#791. MSC 51M25 (Length, area and volume in real or complex geometry), 52B45. arXiv math.MG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Dehn invariant of a Euclidean 3-polyhedron P is D(P) = ∑ ℓ(e) ⊗ (θ(e) mod πℚ) in the tensor product ℝ ⊗\_ℤ (ℝ/πℚ), summed over all edges e with length ℓ(e) and dihedral angle θ(e).

**Problem.** Dehn–Sydler theorem (Hilbert's third problem): two polyhedra are scissors-congruent iff they have equal volume and equal Dehn invariant; in particular, a cube and a regular tetrahedron of equal volume cannot be cut and reassembled into each other.

**How the definition helps.** Cutting a polyhedron splits old edges additively in ℓ and creates new interior edges whose dihedral angles sum to π or 2π, which vanish modulo πℚ in the tensor product (our own). Thus D(P) is scissors-invariant; the cube has dihedral angles π/2 so D = 0, while the regular tetrahedron has arccos(1/3) ∉ πℚ so D ≠ 0 (our own).

**Wikipedia:** [Dehn invariant](https://en.wikipedia.org/wiki/Dehn_invariant). It says: “Two polyhedra have a dissection into polyhedral pieces that can be reassembled into either one, if and only if their volumes and Dehn invariants are equal.”

**Sources:**

- M. Dehn, Über den Rauminhalt, Math. Ann. 55 (1901) 465–478
- J.-P. Sydler, Conditions nécessaires et suffisantes pour l'équivalence des polyèdres de l'espace euclidien à trois dimensions, Comment. Math. Helv. 40 (1965) 43–80

### First-order axioms make Tarski's Euclidean geometry decidable

**Remember:** Restricting continuity to first-order definable sets matches real closed fields and makes geometry decidable.

*Makes the theorem clean to state or prove.* Rank \#1279. MSC 51M05 (Euclidean geometries (general) and generalizations), 03C10, 03B25. arXiv math.LO, math.MG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Tarski's elementary Euclidean geometry is the first-order theory of points with only two basic relations, betweenness and equal distance. Its continuity axiom is a schema that speaks only about first-order definable sets (our own).

**Problem.** Tarski's elementary Euclidean geometry is consistent, complete and decidable. An algorithm decides, for every statement, whether it is provable or refutable.

**How the definition helps.** Coordinates turn each statement into a first-order statement about real closed fields, which quantifier elimination decides (our own explanation). The real plane is a model, which gives consistency. Tarski's coordinatization shows that every model is a plane over a real closed field, which gives completeness.

**Wikipedia:** [Tarski's axioms](https://en.wikipedia.org/wiki/Tarski%27s_axioms). It says: “Using his axiom system, Tarski was able to show that the first-order theory of Euclidean geometry is consistent, complete and decidable”

**Sources:**

- [A. Tarski and S. Givant, Tarski's system of geometry, Bulletin of Symbolic Logic 5 (1999) 175–214](https://doi.org/10.2307/421089)

### Minkowski hyperboloid distance makes Lorentz maps hyperbolic isometries

**Remember:** Defining hyperbolic distance on B(x, x) = −1 by arcosh(−B(u, v)) makes every Lorentz map an isometry instantly.

*True by definition.* Rank \#1612. MSC 51M10 (Hyperbolic and elliptic geometries (general) and generalizations), 22E43. arXiv math.MG, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Hyperbolic space is the sheet B(x,x) = −1 with x₀ &gt; 0, for the Minkowski form B(u,v) = −u₀v₀ + u₁v₁ + ⋯ + uₙvₙ on ℝⁿ⁺¹. Its distance is d(u,v) = arcosh(−B(u,v)), so it is computed from B alone.

**Problem.** Every linear map that preserves B and the chosen sheet preserves all hyperbolic distances on that sheet.

**How the definition helps.** A linear map that preserves B and the sheet preserves −B(u,v), and hence its arcosh. Defining distance by shortest paths would instead require proving this formula and identifying the metric as the one of curvature −1 (our own comparison).

**Wikipedia:** [Hyperboloid model](https://en.wikipedia.org/wiki/Hyperboloid_model). It says: “which acts on S⁺ by linear automorphisms and preserves the hyperbolic distance.”

**Sources:** none listed.

### Plücker coordinates turn lines in ℙ³ into points on the Klein quadric

**Remember:** Encoding each line in ℙ³ by its 2×2 minors maps all lines onto a quadric in ℙ⁵ where meeting is bilinear.

*True by definition.* Rank \#3136. MSC 51M30 (Line geometries and their generalizations), 14M15, 53A25. arXiv math.AG, math.MG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Plücker coordinates of the line in ℙ³ joining homogeneous points x and y are the six 2×2 minors pᵢⱼ = xᵢyⱼ − xⱼyᵢ (1 ≤ i &lt; j ≤ 4), viewed as a point in ℙ⁵.

**Problem.** Plücker coordinates give a bijection between lines in ℙ³ and points on the Klein quadric p₁₂p₃₄ − p₁₃p₂₄ + p₁₄p₂₃ = 0 in ℙ⁵, and two lines meet iff their Plücker vectors are orthogonal for its bilinear form.

**How the definition helps.** Replacing a line by the decomposable bivector x ∧ y ∈ ⋀²k⁴ removes the choice of two spanning points up to a single scalar (our own). The decomposability condition ω ∧ ω = 0 is the single quadratic Klein equation, and two lines x ∧ y and z ∧ w meet iff x ∧ y ∧ z ∧ w = 0, a single bilinear pairing (our own).

**Wikipedia:** [Plücker coordinates](https://en.wikipedia.org/wiki/Pl%C3%BCcker_coordinates). It says: “Because they satisfy a quadratic constraint, they establish a one-to-one correspondence between the 4-dimensional space of lines in ℙ³ and points on a quadric in ℙ⁵ (projective 5-space).”

**Sources:**

- J. Plücker, On a new geometry of space, Phil. Trans. Roy. Soc. 155 (1865) 725–791
- W. V. D. Hodge and D. Pedoe, Methods of Algebraic Geometry, Vol. 1 (1947)

### Clifford algebras encode all reflections and Spin groups by v² = Q(v)

**Remember:** Generating an associative algebra by v² = Q(v) makes every reflection −rvr⁻¹ and builds Spin(n) in all dimensions.

*True by definition.* Rank \#989. MSC 51N30 (Geometry of classical groups), 15A66. arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Clifford algebra Cl(V, Q) of a quadratic space (V, Q) is the universal associative unital algebra containing V subject to the single relation v² = Q(v)·1 for all v ∈ V.

**Problem.** Every anisotropic vector r ∈ V acts on V by hyperplane reflection v ↦ −rvr⁻¹, and products of unit vectors generate the Pin and Spin double covers of the orthogonal groups O(V, Q) and SO(V, Q).

**How the definition helps.** Polarizing v² = Q(v) yields rv + vr = 2B(r, v), so −rvr⁻¹ = v − 2(B(r, v)/Q(r))r is literally the orthogonal reflection across r⊥ (our own). By Cartan–Dieudonné, composing these reflections inside Cl(V, Q) builds the Pin and Spin groups uniformly in every dimension and signature, generalizing complex numbers and quaternions at once (our own).

**Wikipedia:** [Clifford algebra](https://en.wikipedia.org/wiki/Clifford_algebra). It says: “The Lipschitz group contains all elements r of V for which Q(r) is invertible in K, and these act on V by the corresponding reflections that take v to v − (⟨r, v⟩ + ⟨v, r⟩)r/Q(r).”

**Sources:**

- W. K. Clifford, Applications of Grassmann's extensive algebra, Amer. J. Math. 1 (1878) 350–358
- M. F. Atiyah, R. Bott, and A. Shapiro, Clifford modules, Topology 3 (1964) 3–38

### The Cayley–Klein metric unifies Euclidean, elliptic, and hyperbolic distance

**Remember:** Defining distance as c·log(cross-ratio on a fixed quadric) unifies hyperbolic, elliptic, and Euclidean metrics.

*Makes the theorem clean to state or prove.* Rank \#2007. MSC 51N25 (Analytic geometry with other transformation groups), 51M10, 53A40. arXiv math.MG, math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Given a fixed quadric Q (the absolute) in projective space, the Cayley–Klein distance between two points P, R is c·log(P, R; A, B), where A and B are where line PR meets Q.

**Problem.** Every projective collineation preserving the absolute Q is an isometry, and varying the signature or degeneracy of Q recovers hyperbolic, elliptic, and (as a limit) Euclidean geometry inside projective geometry.

**How the definition helps.** Because projective transformations preserve cross-ratios, any collineation stabilizing Q automatically preserves the Cayley–Klein distance (our own). Choosing Q to be a real oval gives Beltrami–Klein hyperbolic distance, an imaginary quadric gives elliptic distance, and a degenerate pair of circular points at infinity recovers Euclidean angles (our own).

**Wikipedia:** [Cayley–Klein metric](https://en.wikipedia.org/wiki/Cayley%E2%80%93Klein_metric). It says: “The Cayley–Klein metrics are a unifying idea in geometry since the method is used to provide metrics in hyperbolic geometry, elliptic geometry, and Euclidean geometry.”

**Sources:**

- A. Cayley, A sixth memoir upon quantics, Phil. Trans. Roy. Soc. 149 (1859) 61–90
- F. Klein, Über die sogenannte Nicht-Euklidische Geometrie, Math. Ann. 4 (1871) 573–625

### Spinors double-cover rotations and factor null vectors as algebraic square roots

**Remember:** Defining spinors via Spin(p, q) turns 360° rotations into sign flips and factors null rays quadratically.

*Makes the theorem clean to state or prove.* Rank \#1313. MSC 51P05 (Classical or axiomatic geometry and physics), 51N30. arXiv math-ph, math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Spinors are vectors in the fundamental representation space of a Spin group (or Clifford algebra)—for 4D Minkowski space, two-component complex vectors transforming under SL(2, ℂ) ≅ Spin⁺(1, 3), negating under a 360° spatial rotation.

**Problem.** Every future-directed null vector in Minkowski spacetime factors uniquely (up to phase) as the quadratic outer product ξ<sup>A</sup> ξ̄<sup>A'</sup> of a two-component spinor, linearizing the celestial sphere's Lorentz action into Möbius maps.

**How the definition helps.** Identifying Minkowski vectors with 2×2 Hermitian matrices turns determinant into the Minkowski norm, so rank-1 positive Hermitian matrices (null rays) automatically factor as ξ ξ† (our own). Acting by A ∈ SL(2, ℂ) via A ξ preserves the null cone while ±A act identically on vectors, exposing the topological double cover (our own).

**Wikipedia:** [Spinor](https://en.wikipedia.org/wiki/Spinor). It says: “Spinors are therefore often described heuristically as "square roots" of (geometric) vectors, and a geometric vector can be constructed quadratically from a spinor.”

**Sources:**

- R. Penrose and W. Rindler, Spinors and Space-Time, Vol. 1 (1984)

### Minkowski causal order alone forces the Lorentz group

**Remember:** Preserving only the light-cone causal order x ≺ y in dim ≥ 3 forces every bijection to be Lorentz up to scale.

*True by definition.* Rank \#2576. MSC 51P05 (Classical or axiomatic geometry and physics), 83A05. arXiv math-ph, math.MG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In Minkowski spacetime ℝ¹˒ⁿ (n ≥ 2), event x causally precedes y (x ≺ y) if y − x is future-directed timelike or null, i.e., (y₀ − x₀)² ≥ ‖y⃗ − x⃗‖² with y₀ &gt; x₀.

**Problem.** Alexandrov–Zeeman theorem: every bijection of Minkowski spacetime of dimension ≥ 3 (no continuity or linearity assumed) that preserves causal order is an orthochronous Lorentz transformation composed with a dilation and translation.

**How the definition helps.** The causal order alone reconstructs light rays as maximal totally ordered chains on light-cone boundaries, and hence reconstructs straight lightlike lines and planes (our own). By the fundamental theorem of affine geometry in dimension ≥ 3, preserving light cones forces the map to be affine and preserve the Minkowski form up to a positive scale (our own).

**Wikipedia:** [Derivations of the Lorentz transformations](https://en.wikipedia.org/wiki/Derivations_of_the_Lorentz_transformations). It says: “In a 1964 paper, Erik Christopher Zeeman showed that the causality-preserving property, a condition that is weaker in a mathematical sense than the invariance of the speed of light, is enough to assure that the coordinate transformations are the Lorentz transformations.”

**Sources:**

- E. C. Zeeman, Causality implies the Lorentz group, J. Math. Phys. 5 (1964) 490–493
- A. D. Alexandrov, On Lorentz transformations, Uspekhi Mat. Nauk 5 (1950) 187

### Chronological diamonds stratify curved spacetimes into a causal hierarchy

**Remember:** Defining chronological and causal futures I±, J± classifies spacetimes and recovers topology if strongly causal.

*Makes the theorem clean to state or prove.* Rank \#3168. MSC 51P05 (Classical or axiomatic geometry and physics), 83C75. arXiv gr-qc, math.DG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The causal structure of a time-oriented Lorentzian manifold consists of its chronological relation p ≪ q (joined by a future-directed timelike curve) and causal relation p ≺ q (joined by a future-directed causal curve), generating open chronological diamonds I⁺(p) ∩ I⁻(q).

**Problem.** Malament–Hawking–King–McCarthy theorem: the chronological diamonds generate the manifold topology iff the spacetime is strongly causal, and any bijection preserving causal order between distinguishing spacetimes is a smooth conformal diffeomorphism.

**How the definition helps.** Defining open neighborhoods directly from light-cone intersections links order theory to point-set topology; strong causality rules out almost-closed timelike loops that would make diamonds fail to shrink to points (our own). Once the manifold topology and light cones are recovered, the Lorentzian metric is fixed up to a conformal scale factor (our own).

**Wikipedia:** [Causal structure](https://en.wikipedia.org/wiki/Causal_structure). It says: “the causal structure of a Lorentzian manifold describes the possible causal relationships between points in the manifold. Lorentzian manifolds can be classified according to the types of causal structures they admit (causality conditions).”

**Sources:**

- S. W. Hawking and G. F. R. Ellis, The Large Scale Structure of Space-Time (1973)

### Curving the Galilean connection geometrizes Newtonian gravity via free fall

**Remember:** Absorbing the gravitational field −∇φ into a curved Galilean connection turns Newtonian free fall into geodesics.

*Makes the theorem clean to state or prove.* Rank \#8091. MSC 51P05 (Classical or axiomatic geometry and physics), 83D05, 70A05. arXiv gr-qc, math-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Newton–Cartan spacetime replaces flat Galilean spacetime with a smooth manifold carrying a closed clock 1-form τ, a degenerate spatial inverse metric h<sup>ab</sup> with h<sup>ab</sup>τ<sub>b</sub> = 0, and a torsion-free affine connection ∇ compatible with both (∇τ = 0, ∇h = 0).

**Problem.** Cartan–Friedrichs theorem: Newtonian gravity with potential φ is equivalent to geodesic motion in a curved Newton–Cartan connection whose Ricci tensor satisfies the geometric Poisson equation R<sub>ab</sub> = 4πGρ τ<sub>a</sub> τ<sub>b</sub>, arising as the rigorous c → ∞ limit of general relativity.

**How the definition helps.** Because compatibility with a degenerate metric leaves room for a spatial force term in the Christoffel symbols, absorbing −∂i φ into Γ<sup>i{00}</sup> makes all freely falling particles follow geodesics regardless of mass (the equivalence principle) (our own). Curvature then encodes tidal gravitational gradients directly without an external force field (our own).

**Wikipedia:** [Newton–Cartan theory](https://en.wikipedia.org/wiki/Newton%E2%80%93Cartan_theory). It says: “Newton–Cartan theory (or geometrized Newtonian gravitation) is a geometrical re-formulation, as well as a generalization, of Newtonian gravity first introduced by Élie Cartan in 1923”

**Sources:**

- É. Cartan, Sur les variétés à connexion affine et la théorie de la relativité généralisée (1923)

### Locally finite partial orders encode discrete spacetime geometry and volume

**Remember:** Modeling discrete spacetime as a locally finite poset captures conformal causal order while counts give volume.

*Makes the theorem clean to state or prove.* Rank \#11454. MSC 51P05 (Classical or axiomatic geometry and physics), 06A06. arXiv gr-qc, math-ph. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A causal set is a locally finite partially ordered set (C, ≺)—meaning every order interval {z ∈ C : x ≺ z ≺ y} is finite—interpreted as discrete spacetime events ordered by causality.

**Problem.** In continuum limits of Poisson sprinklings into a Lorentzian manifold, the causal order recovers the conformal metric while cardinality of order intervals recovers the missing spacetime volume factor ('order + number = geometry').

**How the definition helps.** Since Malament's theorem shows continuum causal order determines the metric up to a local conformal scale, adding discrete atomicity fixes the remaining scale factor simply by counting elements per unit volume (our own). Local finiteness prevents infinitely many events from packing into a finite causal diamond (our own).

**Wikipedia:** [Causal sets](https://en.wikipedia.org/wiki/Causal_sets). It says: “Its founding principles are that spacetime is fundamentally discrete (a collection of discrete spacetime points, called the elements of the causal set) and that spacetime events are related by a partial order.”

**Sources:**

- L. Bombelli, J. Lee, D. Meyer, and R. D. Sorkin, Space-time as a causal set (1987)

### Buekenhout's projective lines take central collineations as given data

**Remember:** Equipping a line with point-pair permutation groups makes Desarguesian coordinatization pure transitivity.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12903. MSC 51A05 (General theory of linear incidence geometry and projective geometries), 51M35. arXiv math.MG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A projective line in Buekenhout's sense is a set ℓ with a given permutation group Λ(p,q) of ℓ for each pair of points p, q. It is Desarguesian if each Λ(p,q) is transitive on the points other than p and q.

**Problem.** Every Desarguesian projective line in Buekenhout's sense comes from a division ring. So it embeds in a Desarguesian projective plane.

**How the definition helps.** Because the symmetries are given as data, the Desarguesian condition is a transitivity statement on the line itself (our own explanation). Buekenhout's coordinatization theorem builds the division ring from these groups. The line over a division ring embeds in the projective plane over it.

**nLab:** [projective line](https://ncatlab.org/nlab/show/projective+line). It says: “Conversely, every Desarguesian projective line arises from a division ring in this way.”

**Sources:**

- [Francis Buekenhout, Foundations of one dimensional projective geometry based on perspectivities, Abh. Math. Sem. Univ. Hamburg 43 (1975) 21–29](https://doi.org/10.1007/BF02995931)

### Rank-one idempotents of the 27-dimensional Albert algebra build the Cayley plane

**Remember:** Using trace-1 idempotent 3 × 3 octonion Hermitian matrices builds 𝕆ℙ² cleanly despite octonion non-associativity.

*Makes the theorem clean to state or prove.* Rank \#9060. MSC 51C05 (Ring geometry (Hjelmslev, Barbilian, etc.)), 17C40, 51A35. arXiv math.RA, math.MG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The Albert algebra is the 27-dimensional exceptional Jordan algebra H₃(𝕆) of 3 × 3 self-adjoint matrices over the octonions with the symmetric Jordan product x ∘ y = ½(xy + yx).

**Problem.** The trace-1 idempotents of H₃(𝕆) form the points (and dual lines) of the octonionic Cayley plane 𝕆ℙ², with incidence given by x ∘ y = 0 and collineation group containing the exceptional Lie group F₄.

**How the definition helps.** Because the octonions are non-associative, naive homogeneous coordinates \[x : y : z\] fail to scale consistently on 𝕆³ (our own). Switching to rank-one projection matrices in the Jordan algebra H₃(𝕆) bypasses scalar-multiplication ambiguity completely and displays F₄ symmetry directly (our own).

**Wikipedia:** [Albert algebra](https://en.wikipedia.org/wiki/Albert_algebra). It says: “In mathematics, an Albert algebra is a 27-dimensional exceptional Jordan algebra. ... Over any algebraically closed field, there is just one Albert algebra, and its automorphism group G is the simple split group of type F4.”

**Sources:**

- H. Freudenthal, Oktaven, Ausnahmegruppen und Oktavengeometrie, Geom. Dedicata 19 (1985)

### Dropping atoms lets von Neumann's continuous geometry take dimensions in \[0, 1\]

**Remember:** Dropping atoms from complemented modular completeness lets dimension span the whole interval \[0, 1\].

*Makes the theorem clean to state or prove.* Rank \#3471. MSC 51D30 (Continuous geometries, geometric closure systems and related topics), 06C20. arXiv math.OA, math.RA. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A continuous geometry is a complete, complemented, modular lattice whose meet and join operations are order-continuous, without assuming the existence of minimal nonzero elements (atoms/points).

**Problem.** Every irreducible continuous geometry admits a unique dimension function taking values either in {0, 1/n, …, 1} (projective space) or continuously across the entire interval \[0, 1\], as realized by projections of a type II₁ von Neumann factor.

**How the definition helps.** Projective geometry axioms in lattice form rely on points (atoms) to build integer dimensions (our own). Deleting the atomicity axiom while retaining modularity and order-continuity lets von Neumann construct a continuous trace-like dimension purely from perspectivity equivalence of lattice elements (our own).

**Wikipedia:** [Continuous geometry](https://en.wikipedia.org/wiki/Continuous_geometry). It says: “Von Neumann was motivated by his discovery of von Neumann algebras with a dimension function taking a continuous range of dimensions, and the first example of a continuous geometry other than projective space was the projections of the hyperfinite type II factor.”

**Sources:**

- J. von Neumann, Continuous Geometry (1960)

### Smoothness sharply drops non-classical projective automorphism dimensions

**Remember:** Requiring smooth join and meet rules out Moulton planes and lowers non-classical symmetry bounds by at least 2.

*Rules out counterexamples.* Rank \#13428. MSC 51H25 (Geometries with differentiable structure), 51H10. arXiv math.DG, math.MG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A smooth projective plane is a compact connected topological projective plane whose point and line spaces are smooth manifolds such that joining points and intersecting lines are smooth maps.

**Problem.** If a compact 2m-dimensional projective plane is smooth and non-classical, its automorphism group dimension drops strictly below the topological maximum (for instance, dim Aut P ≤ 2 in dim 2, ruling out Moulton planes), and complex-analyticity forces ℂℙ².

**How the definition helps.** Differentiability linearizes collineation stabilizers on tangent spaces, prohibiting the piecewise-defined bends used in Moulton and shift planes (our own). In each dimension 2m ∈ {2, 4, 8, 16}, smoothness forces dim Aut P ≤ c<sub>m</sub> − 2 below the sharp topological bound c<sub>m</sub> (our own).

**Wikipedia:** [Smooth projective plane](https://en.wikipedia.org/wiki/Smooth_projective_plane). It says: “If c<sub>m</sub> is the largest value of dim Aut P, where P is a non-classical compact 2m-dimensional topological projective plane, then dim Aut P ≤ c<sub>m</sub> − 2 whenever P is even smooth.”

**Sources:**

- R. Bödi, Smooth Stable Planes, PhD thesis, Universität Tübingen (1996)
- H. Salzmann, Compact planes, mostly 8-dimensional: A retrospect, arXiv:1402.0304 (2014)

### Jets package k-th order Taylor contact coordinate-independently

**Remember:** Equating maps that agree to order k at p turns truncated Taylor series into coordinate-free jet bundles.

*True by definition.* Rank \#5756. MSC 51K10 (Synthetic differential geometry), 58A20. arXiv math.DG, math.CT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The k-jet j<sub>p</sub><sup>k</sup> f of a smooth map f: M → N at a point p is its equivalence class under the relation of having the same partial derivatives up to order k at p in any (hence every) local coordinate chart.

**Problem.** The collection J<sup>k</sup>(M, N) of all k-jets forms a smooth functorial fiber bundle over M × N, allowing partial differential equations to be defined intrinsically as submanifolds of J<sup>k</sup> without choosing coordinates.

**How the definition helps.** Because the chain rule preserves agreement of derivatives up to order k, the equivalence class is intrinsic and functorial under composition (and in synthetic differential geometry is simply a map from the k-th order infinitesimal neighborhood D<sub>k</sub>(p)) (our own). Computing jet prolongations and integrability conditions then reduces PDEs to geometric distributions (our own).

**Wikipedia:** [Jet (mathematics)](https://en.wikipedia.org/wiki/Jet_%28mathematics%29). It says: “the jet is an operation that takes a differentiable function f and produces a polynomial, the Taylor polynomial (truncated Taylor series) of f, at each point of its domain.”

**Sources:**

- C. Ehresmann, Les prolongements d'une variété différentiable (1951)

### Representable infinitesimal objects make tangent bundles exponential functors M<sup>D</sup>

**Remember:** Defining tangent vectors as maps D → M turns TM into M<sup>D</sup> and vector fields into infinitesimal flows.

*True by definition.* Rank \#9921. MSC 51K10 (Synthetic differential geometry), 18F15. arXiv math.CT, math.DG. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** In synthetic differential geometry, a tangent vector to a space M is simply a map t: D → M from the nilsquare infinitesimal object D = {d ∈ R : d² = 0}, making the tangent bundle TM the function space M<sup>D</sup>.

**Problem.** By Cartesian closedness, vector fields M → M<sup>D</sup> correspond bijectively to infinitesimal flows D × M → M (equivalently D → M<sup>M</sup>), and every smooth map f: M → N automatically induces df: M<sup>D</sup> → N<sup>D</sup> by post-composition.

**How the definition helps.** Turning tangent vectors into genuine maps from a representable object D makes the chain rule d(g ∘ f) = dg ∘ df nothing but associativity of function composition, while currying M → M<sup>D</sup> gives flows M × D → M in one step (our own). The heavy machinery goes into building smooth topos models (like the Cahiers topos) where D is representable and microlinear (our own).

**Wikipedia:** [Synthetic differential geometry](https://en.wikipedia.org/wiki/Synthetic_differential_geometry). It says: “The second insight is that the operation of assigning a bundle of jets to a smooth manifold is functorial in nature. The third insight is that over a certain category, these are representable functors. Furthermore, their representatives are related to the algebras of dual numbers, so that smooth infinitesimal analysis may be used.”

**Sources:**

- A. Kock, Synthetic Differential Geometry (1981)

### Nilsquare infinitesimals make every function smooth and algebraic

**Remember:** Admitting nilsquare infinitesimals d² = 0 via the Kock–Lawvere axiom makes every function linear on D and smooth.

*Makes the theorem clean to state or prove.* Rank \#12795. MSC 51K10 (Synthetic differential geometry), 18F99. arXiv math.CT, math.DG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** In synthetic differential geometry (smooth infinitesimal analysis), the smooth line R contains nilsquare infinitesimals D = {d ∈ R : d² = 0} obeying the Kock–Lawvere microaffineness axiom: every map f: D → R has a unique b ∈ R with f(d) = f(0) + b·d for all d ∈ D.

**Problem.** Every function f: R → R is automatically infinitely differentiable, and differentiation obeys exact algebraic rules (such as the product and chain rules) without ε-δ limits.

**How the definition helps.** Because d² = 0 kills all higher-order terms, expanding f(x + d) = f(x) + f′(x)d extracts the derivative algebraically by uniqueness of slope on D (our own). To avoid contradiction, the framework lives in intuitionistic logic inside smooth toposes, where models built from dual-number algebras realize microaffineness rigorously (our own).

**Wikipedia:** [Smooth infinitesimal analysis](https://en.wikipedia.org/wiki/Smooth_infinitesimal_analysis). It says: “Every function whose domain is R, the real numbers, is continuous and infinitely differentiable.”

**Sources:**

- A. Kock, Synthetic Differential Geometry (1981)
- I. Moerdijk and G. E. Reyes, Models for Smooth Infinitesimal Analysis (1991)

### Equilateral Gromov–Hausdorff comparisons detect diameter partitions

**Remember:** Halving correspondence distortion to an m-point simplex tests splitting X into m pieces of smaller diameter.

*Makes the theorem clean to state or prove.* Rank \#13013. MSC 51K05 (General theory of distance geometry), 52A37. arXiv math.MG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A correspondence pairs points of two metric spaces so that every point has a partner. Its distortion is the largest difference \|d(x,x′) − d(y,y′)\| over paired couples (x,y) and (x′,y′). Gromov–Hausdorff distance is half the least distortion.

**Problem.** Let X have finite diameter D and at least m points, with m ≥ 2 and 0 &lt; λ &lt; D, and let E be the m-point space with all distances λ. Then X partitions into m pieces of diameter below D exactly when its Gromov–Hausdorff distance to E is below D/2.

**How the definition helps.** A correspondence between X and E labels each point of X with one or more of m labels and uses every label. Two points with a common label have distance at most the distortion, so distortion below D gives each label's set of points diameter below D (our own proof). Give each point one label, discard empty pieces, and split pieces until there are m, which \|X\| ≥ m allows; conversely, label each point by its piece. Errors within a piece stay below D, and errors between pieces are at most max(λ, D − λ) &lt; D.

**Paper or page:** [Lectures on Hausdorff and Gromov-Hausdorff Distance Geometry](https://arxiv.org/abs/2012.00756v1). It says: “then X can be partitioned into m subsets having strictly smaller diameters if and only if”

**Sources:** none listed.

### Twistor incidence maps Minkowski points to projective lines in ℂℙ³

**Remember:** Incidence ω<sup>A</sup> = i x<sup>AA'</sup> π<sub>A'</sub> maps spacetime points to lines in ℂℙ³ and null pairs to intersecting lines.

*Makes the theorem clean to state or prove.* Rank \#4889. MSC 51P05 (Classical or axiomatic geometry and physics), 83C60. arXiv math-ph, math.DG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Projective twistor space ℙ𝕋 ≅ ℂℙ³ is linked to complexified compactified Minkowski space via the Klein correspondence: a twistor Z = (ω<sup>A</sup>, π<sub>A'</sub>) is incident with spacetime point x iff ω<sup>A</sup> = i x<sup>AA'</sup> π<sub>A'</sub>.

**Problem.** Two spacetime points are null-separated iff their corresponding projective lines in ℂℙ³ intersect, turning conformally invariant null geometry into complex projective geometry and massless field PDEs into sheaf cohomology.

**How the definition helps.** By the Plücker–Klein correspondence, lines in ℂℙ³ form the 4-dimensional complex quadric (conformal Minkowski space) where line intersection is precisely vanishing of the Minkowski squared distance (our own). Conformal transformations of spacetime then become ordinary linear maps PGL(4, ℂ) on twistor space (our own).

**Wikipedia:** [Twistor theory](https://en.wikipedia.org/wiki/Twistor_theory). It says: “Penrose's idea was that twistor space should be the basic arena for physics from which space-time itself should emerge.”

**Sources:**

- R. Penrose, Twistor algebra (1967)
