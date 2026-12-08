### Inversion preserves unsigned angles

**Remember:** Inversion in the unit circle sends each nonzero plane point x to x/‖x‖², on the same ray at reciprocal distance.

*True by definition.* MSC 51B10 (Möbius geometries). arXiv math.MG. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Inversion in the unit circle sends each nonzero point x of the plane to x/‖x‖², the point on the same ray at the reciprocal distance.

**Problem.** When two differentiable plane curves meet away from the origin with nonzero velocities, inversion preserves their unsigned angle and reverses their oriented angle.

**How the definition helps.** The derivative of inversion at x reverses the radial direction, keeps the perpendicular direction, and scales both by 1/‖x‖² (our own). So the derivative is a reflection times a positive scalar, which keeps the size of every angle and reverses its orientation (our own). The derivative carries the velocities of the two curves to the velocities of their images (our own).

**Wikipedia:** [Inversive geometry](https://en.wikipedia.org/wiki/Inversive_geometry). It says: “The circle inversion map is anticonformal, which means that at every point it preserves angles and reverses orientation”

**Sources:** none listed.

### Parallel glides square to a translation of twice the distance

**Remember:** A glide reflection reflects the plane across a line and then translates by a nonzero glide vector parallel to that line.

*Rules out counterexamples.* MSC 51F15 (Reflection groups, reflection geometries). arXiv math.MG, math.GR. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A glide reflection reflects the plane across a line and then shifts it by a nonzero vector parallel to that line, the glide vector. The reflection leaves the glide vector unchanged.

**Problem.** A glide reflection squared is a translation by twice its glide vector. In particular, a glide reflection has infinite order.

**How the definition helps.** The reflection leaves the glide vector unchanged, so the second application does not undo the shift (our own). The square is therefore translation by twice the glide vector (our own). Even powers are nonzero translations and odd powers reverse orientation, so no positive power is the identity (our own). A perpendicular shift would instead reverse under the reflection and cancel (our own).

**Wikipedia:** [Glide reflection](https://en.wikipedia.org/wiki/Glide_reflection). It says: “two applications of the same glide reflection result in a double translation”

**Sources:** none listed.

### Squared distances give the affine form of every Euclidean isometry

**Remember:** The dot product of two vectors u and v is defined from lengths by u·v = ½(\|u\|² + \|v\|² − \|u − v\|²), where \|u\| is distance from the origin.

*True by definition. Confidence: medium.* MSC 51F20 (Congruence and orthogonality in metric geometry), 20H15. arXiv math.GR, math.MG. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The dot product of two vectors u and v is defined from lengths by u·v = ½(\|u\|² + \|v\|² − \|u − v\|²). Here \|u\| is the distance from the origin to u. Expanding \|u − v\|² shows that the formula agrees with the coordinate dot product (our own).

**Problem.** Every distance-preserving map from a finite-dimensional Euclidean space to itself is an orthogonal linear map followed by a translation.

**How the definition helps.** The formula uses distances alone, so a distance-preserving map that fixes the origin preserves dot products (our own). Subtracting the image of the origin reduces every distance-preserving map to this case (our own). The map then sends the unit coordinate vectors to a perpendicular unit basis (our own). Dot products with that basis recover every coordinate, so the map is orthogonal and linear (our own).

**nLab:** [orthogonal group](https://ncatlab.org/nlab/show/orthogonal+group). It says: “This is isomorphic to the group of n × n orthogonal matrices.”

**Sources:** none listed.

### Cyclic order fixes Ptolemy’s diagonals

**Remember:** A cyclic quadrilateral ABCD consists of four distinct points ordered around a circle, so AC and BD join opposite vertices as diagonals.

*Rules out counterexamples.* MSC 51M04 (Elementary problems in Euclidean geometries). arXiv math.MG. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A cyclic quadrilateral ABCD has four distinct points on a circle, named in their order around the circle. This order makes AC and BD join opposite vertices, so they are the diagonals.

**Problem.** In a cyclic quadrilateral ABCD, the lengths obey AC × BD = AB × CD + BC × DA.

**How the definition helps.** The cyclic order makes AC and BD the diagonals, and Ptolemy’s equality is about the diagonals. The usual proof then uses similar triangles. Take a unit square with A, B at the bottom, C above A and D above B, which is not the cyclic order (our own). Then AC × BD = 1 but AB × CD + BC × DA = 3 (our own).

**Paper or page:** [Some Polynomial Conditions of Cyclic Quadrilaterals, Tilted Kites and Other Quadrilaterals](https://arxiv.org/abs/2302.10071v1). It says: “Let A, B, C, D be four points lying in counterclockwise or clockwise order on a circle, then P = 0.”

**Sources:** none listed.

### Defining angles by the dot product makes the law of cosines algebra

**Remember:** The angle between nonzero vectors u and v is the θ ∈ \[0, π\] with cos θ = u·v/(\|u\|\|v\|), where u·v sums coordinate products and \|u\| = √(u·u).

*True by definition.* MSC 51M04 (Elementary problems in Euclidean geometries), 15A63. arXiv math.MG, math.HO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The angle between nonzero vectors u and v is the number θ in \[0,π\] with cos θ = u·v/(\|u\|\|v\|). Here u·v is the sum of the products of matching coordinates, and \|u\| = √(u·u). The Cauchy–Schwarz inequality puts this quotient in \[−1,1\], so θ exists.

**Problem.** In a triangle with sides a, b and c, let C be the angle between the sides of lengths a and b. Then c² = a² + b² − 2ab cos C.

**How the definition helps.** With side vectors u and v from the vertex of C, the third side is u − v, and expanding gives \|u − v\|² = \|u\|² + \|v\|² − 2u·v (our own). Substituting u·v = ab cos C gives the law (our own). That this angle matches the triangle’s angle is the geometric content of the definition (our own).

**Wikipedia:** [Dot product](https://en.wikipedia.org/wiki/Dot_product), [Law of cosines](https://en.wikipedia.org/wiki/Law_of_cosines). It says: “In such a presentation, the notions of length and angle are defined by means of the dot product.”

**Paper or page:** [Law of Cosines](https://proofwiki.org/wiki/Law_of_Cosines). It says: “Then: c² = a² + b² − 2 a b cos C”

**Sources:** none listed.

### Equiangularity makes regular polygons cyclic

**Remember:** A regular convex polygon has both equal sides and equal angles, unlike a merely equilateral polygon.

*Rules out counterexamples.* MSC 51M04 (Elementary problems in Euclidean geometries). arXiv math.MG. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A regular convex polygon has equal sides and equal angles, so walking around it takes equal steps and the same turn at every vertex. Equal sides alone give only an equilateral polygon.

**Problem.** The vertices of a regular convex polygon lie on a single circle.

**How the definition helps.** Equal sides and equal angles let one rotation through the exterior angle carry each edge to the next and each vertex to the next (our own). Every vertex is then equally far from the centre of that rotation (our own). A rhombus with a 60° angle is equilateral but not cyclic, since its opposite angles do not sum to 180° (our own).

**Wikipedia:** [Regular polygon](https://en.wikipedia.org/wiki/Regular_polygon). It says: “All vertices of a regular polygon lie on a common circle”

**Paper or page:** [Regular Polygon is Cyclic](https://proofwiki.org/wiki/Regular_Polygon_is_Cyclic). It says: “Then P is a cyclic polygon.”

**Sources:** none listed.

### Equidistance defines perpendicular bisectors and makes them meet at the circumcentre

**Remember:** The perpendicular bisector of segment AB is the set of points P with PA = PB.

*True by definition.* MSC 51M04 (Elementary problems in Euclidean geometries). arXiv math.MG, math.HO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Define the perpendicular bisector of a segment AB as the set of points P with PA = PB. Subtracting the squared-distance equations in coordinates shows that this set is the line through the midpoint of AB at right angles to AB.

**Problem.** The perpendicular bisectors of the three sides of a nondegenerate triangle meet at one point. That point is the centre of a circle through the vertices.

**How the definition helps.** A point on the bisectors of AB and BC has PA = PB = PC, so it lies on the bisector of CA, and the circle centred there with radius PA passes through all three vertices. Two of the bisectors meet at exactly one point because the sides AB and BC are not parallel (our own).

**Wikipedia:** [Circumcircle](https://en.wikipedia.org/wiki/Circumcircle). It says: “Therefore any point which is simultaneously on two of the perpendicular bisectors must be equidistant from all three vertices.”

**Sources:** none listed.

### Equidistance makes angle bisectors meet

**Remember:** The internal angle bisector at a vertex consists of the vertex and all points inside the angle equidistant from its two side lines.

*True by definition.* MSC 51M04 (Elementary problems in Euclidean geometries). arXiv math.MG. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The internal angle bisector at a vertex is the vertex together with the points inside the angle equally distant from its two side lines. Congruent right triangles show that this agrees with splitting the angle into two equal angles (our own).

**Problem.** The three internal angle bisectors of a nondegenerate triangle meet at one point.

**How the definition helps.** The point where the bisectors at A and B meet is equally distant from AB and AC, and from AB and BC (our own). So it is equally distant from AC and BC (our own). It lies inside the triangle, hence inside the angle at C, so it is on the third bisector (our own).

**Paper or page:** [Angle Bisectors are Locus of Points Equidistant from Lines](https://proofwiki.org/wiki/Angle_Bisectors_are_Locus_of_Points_Equidistant_from_Lines). It says: “The locus of points which are equidistant from ℒ₁ and ℒ₂ are the angle bisectors of ℒ₁ and ℒ₂.”

**Sources:**

- [Euclid, Elements, Book IV, Proposition 4](https://mathcs.clarku.edu/~djoyce/java/elements/bookIV/propIV4.html)

### Midpoint averages give Varignon’s parallelogram

**Remember:** The midpoint of a segment PQ is the average (P + Q)/2 of its endpoints' position vectors.

*True by definition.* MSC 51M04 (Elementary problems in Euclidean geometries), 51N10. arXiv math.MG. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The midpoint of a segment PQ is the average (P + Q)/2 of the position vectors of its endpoints.

**Problem.** The successive side midpoints of a convex quadrilateral with no three collinear vertices form a parallelogram.

**How the definition helps.** Averaging twice shows that both segments joining midpoints of opposite sides of ABCD have the same midpoint, (A + B + C + D)/4. These two segments are the diagonals of the midpoint quadrilateral, and a quadrilateral whose diagonals bisect each other is a parallelogram (our own). The remaining work is checking that the vector average is the geometric halfway point (our own).

**Wikipedia:** [Varignon's theorem](https://en.wikipedia.org/wiki/Varignon%27s_theorem). It says: “the midpoints of the sides of an arbitrary quadrilateral form a parallelogram”

**Sources:** none listed.

### Signed lengths make the converse of Menelaus's theorem true

**Remember:** The signed length of AB on a directed line is the coordinate of B minus the coordinate of A.

*Makes the theorem clean to state or prove.* MSC 51M04 (Elementary problems in Euclidean geometries), 51A20. arXiv math.MG. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The signed length AB of a segment on a directed line is the coordinate of B minus the coordinate of A. So a ratio such as AF/FB is positive when F lies between A and B and negative when F lies outside.

**Problem.** Let D, E, F lie on the side lines BC, CA, AB of triangle ABC, away from the vertices. They are collinear if and only if (AF/FB)(BD/DC)(CE/EA) = −1, with signed lengths.

**How the definition helps.** A signed ratio AF/FB fixes the point F on line AB, but an unsigned ratio can fit one point inside the side and one outside (our own). If the line DE meets AB at F′, the direct theorem gives F′ the same signed ratio as F, so F′ = F (our own). With signed lengths the product is −1 exactly for collinear points, while Ceva’s theorem gives +1 for concurrent lines (our own comparison). Absolute values merge these two cases, so the unsigned converse fails.

**Wikipedia:** [Menelaus's theorem](https://en.wikipedia.org/wiki/Menelaus%27s_theorem). It says: “Note that the converse of the weaker, unsigned statement is not necessarily true.”

**Sources:**

- [J. Benítez, A unified proof of Ceva and Menelaus' theorems using projective geometry, Journal for Geometry and Graphics 11 (2007) 39–44](https://www.heldermann-verlag.de/jgg/jgg11/j11h1beni.pdf)

### The signed power of a point unifies secants and chords

**Remember:** The power of a point P for a circle with center O and radius r is \|PO\|² − r².

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 51M04 (Elementary problems in Euclidean geometries). arXiv math.MG. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a circle with center O and radius r, the power of P is Π(P) = \|PO\|² − r². It is positive outside, zero on the circle and negative inside.

**Problem.** Take any line through P that meets the circle at S₁ and S₂. Then \|PS₁\|·\|PS₂\| = \|Π(P)\|, so the product does not depend on the line.

**How the definition helps.** With M the midpoint of the chord, \|PS₁\|·\|PS₂\| = \|PM² − MS₁²\|, and Pythagoras gives PM² − MS₁² = PO² − r² (our own). So one number gives both the intersecting secants theorem and the intersecting chords theorem, with the tangent case S₁ = S₂. With signed distances along the line, both cases become PS₁ · PS₂ = Π(P) (our own remark).

**Wikipedia:** [Power of a point](https://en.wikipedia.org/wiki/Power_of_a_point). It says: “For the intersecting secants theorem and chord theorem the power of a point plays the role of an invariant”

**Sources:**

- [J. Steiner, Einige geometrische Betrachtungen, Journal für die reine und angewandte Mathematik 1 (1826), 161–184](https://doi.org/10.1515/crll.1826.1.161)
- [J. Steiner, Einige geometrische Betrachtungen, reprinted in Gesammelte Werke, vol. 1 (1881)](https://doi.org/10.1515/9783111506609.17)

### The vertex-average centroid makes the triangle medians meet

**Remember:** The centroid of triangle ABC is the average (A + B + C)/3 of its vertex position vectors.

*True by definition.* MSC 51M04 (Elementary problems in Euclidean geometries), 51N10. arXiv math.MG, math.HO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The centroid G of triangle ABC is the average (A + B + C)/3 of its vertices, taken as position vectors.

**Problem.** The three medians of a triangle meet at one point. That point divides each median in the ratio 2 to 1 from the vertex.

**How the definition helps.** Regrouping gives G = ⅓A + ⅔·(B + C)/2, the point two thirds of the way from A to the midpoint of BC (our own). The same regrouping at B and at C puts G two thirds along every median (our own). So the medians meet at G, and G divides each in the ratio 2 to 1 (our own).

**Wikipedia:** [Centroid](https://en.wikipedia.org/wiki/Centroid). It says: “The centroid divides each of the medians in the ratio 2:1, which is to say it is located ⅓ of the distance from each side to the opposite vertex”

**Paper or page:** [Medians of Triangle Meet at Centroid](https://proofwiki.org/wiki/Medians_of_Triangle_Meet_at_Centroid). It says: “Then the medians of △ABC meet at a single point.”

**Sources:** none listed.

### Triangle weights cancel in Ceva’s theorem

**Remember:** Positive vertex weights a, b, c give an interior point (aA + bB + cC)/(a + b + c) of a nondegenerate triangle, unique up to scale.

*True by definition.* MSC 51M04 (Elementary problems in Euclidean geometries), 51N10. arXiv math.MG. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Give the vertices of a nondegenerate triangle ABC positive weights a, b, c. Their weighted average is the point P = (aA + bB + cC)/(a + b + c). Every interior point is such a weighted average, for weights unique up to scale.

**Problem.** Let L, M, N be points inside the sides BC, CA, AB of a triangle ABC. The lines AL, BM, CN meet at one point exactly when (BL/LC)(CM/MA)(AN/NB) = 1.

**How the definition helps.** The line from A through the weighted average P meets BC at the point L with BL/LC = c/b (our own). So the three ratios are c/b, a/c and b/a, and their product is one (our own). Conversely, two ratios fix the weights up to scale, and product one forces the third ratio to match (our own). So the third line passes through the same point (our own).

**Paper or page:** [Ceva's Theorem](https://proofwiki.org/wiki/Ceva's_Theorem). It says: “BL/LC × CM/MA × AN/NB = 1”

**Sources:** none listed.

### Vector sums fix Euler’s ratio

**Remember:** The circumcenter of a triangle is the point equally far from its three vertices, giving vertex vectors of equal length from it.

*True by definition.* MSC 51M04 (Elementary problems in Euclidean geometries). arXiv math.MG. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The circumcenter of a triangle is the point equally far from its three vertices. With the origin there, the vertex vectors a, b, c have equal lengths.

**Problem.** In a nonequilateral triangle, the centroid is a third of the way from the circumcenter to the orthocenter, the point where the altitudes meet.

**How the definition helps.** The point h = a + b + c lies on every altitude, because h − a = b + c is perpendicular to b − c (our own). The perpendicularity holds because (b + c)·(b − c) = \|b\|² − \|c\|² = 0 (our own). So h is the orthocenter, and the centroid (a + b + c)/3 is h/3, a third of the way from the circumcenter (our own).

**Paper or page:** [Position of Centroid on Euler Line](https://proofwiki.org/wiki/Position_of_Centroid_on_Euler_Line). It says: “OG : GH = 1 : 2”

**Sources:** none listed.

### Congruence by isometries preserves corresponding measurements

**Remember:** Two labelled triangles are congruent when an isometry, a distance-preserving plane map, sends each vertex to its matching vertex.

*True by definition.* MSC 51M05 (Euclidean geometries (general) and generalizations), 97G40. arXiv math.MG, math.HO. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Two labelled triangles are congruent if an isometry, a map of the plane that preserves all distances, takes each vertex to its matching vertex.

**Problem.** Congruent triangles have equal corresponding side lengths, median lengths, and angles. They also have equal perimeters and areas.

**How the definition helps.** An isometry preserves side lengths and hence perimeters, and it preserves midpoints, so it preserves median lengths (our own). Plane isometries are compositions of translations, rotations and reflections, each of which keeps angle sizes and areas (our own).

**Wikipedia:** [Congruence (geometry)](https://en.wikipedia.org/wiki/Congruence_%28geometry%29). It says: “In this sense, the sentence "two plane figures are congruent" implies that their corresponding characteristics are congruent (or equal) including not just their corresponding sides and angles, but also their corresponding diagonals, perimeters, and areas.”

**Sources:** none listed.

### Exactly five convex solids have equal regular faces and equal corners

**Remember:** A regular polyhedron is a convex solid with congruent regular polygon faces and the same number meeting at every vertex.

*Rules out counterexamples.* MSC 51M20 (Polyhedra and polytopes; regular figures, division of spaces), 52B15. arXiv math.MG. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A regular polyhedron is a convex solid whose faces are congruent regular polygons, with the same number of faces meeting at every vertex.

**Problem.** Up to similarity, there are exactly five regular polyhedra, the Platonic solids.

**How the definition helps.** Convexity forces the face angles at each vertex to sum to less than 2π (our own). If q regular p-gons meet at each vertex, then q(1 − 2/p)π &lt; 2π with p, q ≥ 3 leaves only (3,3), (3,4), (3,5), (4,3) and (5,3) (our own). The classical classification realizes each pair by one solid up to similarity (our own). Congruent faces exclude the square pyramid, and equal vertex counts exclude the triangular bipyramid.

**Wikipedia:** [Regular polyhedron](https://en.wikipedia.org/wiki/Regular_polyhedron). It says: “This definition rules out, for example, the square pyramid (since although all the faces are regular, the square base is not congruent to the triangular sides), or the shape formed by joining two tetrahedra together”

**Sources:** none listed.

### Simple polygons have angle sum 2π and n − 2 triangles

**Remember:** A simple polygon is a closed chain of finitely many line segments that never crosses or touches itself.

*Rules out counterexamples. Confidence: medium.* MSC 51M20 (Polyhedra and polytopes; regular figures, division of spaces), 51M04. arXiv math.MG, cs.CG. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A simple polygon is a closed chain of finitely many line segments that does not cross or touch itself. So it is a Jordan curve made of segments, and it has one inside.

**Problem.** The signed exterior angles of a counterclockwise simple n-gon sum to 2π. Some n − 3 of its diagonals divide it into n − 2 triangles.

**How the definition helps.** A simple polygon with more than three sides has a diagonal that cuts off a triangle and leaves a smaller simple polygon (our own). Cutting off such triangles one at a time, as the two ears theorem allows, uses n − 3 diagonals and leaves n − 2 triangles. Their angles give interior angle sum (n − 2)π, so the signed exterior angles sum to 2π (our own). The pentagram crosses itself, and its signed turns sum to 4π in one orientation (our own).

**Wikipedia:** [Simple polygon](https://en.wikipedia.org/wiki/Simple_polygon). It says: “The sum of external angles of a simple polygon is 2π. Every simple polygon with n sides can be triangulated by n−3 of its diagonals”

**Sources:**

- [G. H. Meisters, Polygons have ears, American Mathematical Monthly 82 (1975) 648–651](https://doi.org/10.1080/00029890.1975.11993898)

### Affine maps defined by weighted combinations preserve midpoints and centroids

**Remember:** An affine map of real affine spaces satisfies f(∑wᵢPᵢ) = ∑wᵢf(Pᵢ) for all weights summing to 1, negative weights included.

*True by definition.* MSC 51N10 (Affine analytic geometry), 15A04. arXiv math.MG. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An affine map of real affine spaces is a map f with f(∑wᵢPᵢ) = ∑wᵢf(Pᵢ) whenever the weights wᵢ sum to 1, negative weights allowed. In coordinates these are exactly the maps x ↦ Ax + b.

**Problem.** Affine maps preserve midpoints and centroids, where a centroid is the average of the vertices.

**How the definition helps.** A midpoint has weights ½ and ½ and a centroid has equal weights, so f preserves both directly. The coordinate form follows since subtracting f(0) leaves a map that respects sums and scalar multiples, and conversely b enters a weighted combination once because the weights sum to 1 (our own).

**Wikipedia:** [Affine transformation](https://en.wikipedia.org/wiki/Affine_transformation). It says: “In other words, f preserves barycenters.”

**Sources:** none listed.

### Parallelogram diagonals share a midpoint

**Remember:** A parallelogram has ordered vertices p, p + u, p + u + v, p + v for a point p and independent edge vectors u, v.

*True by definition.* MSC 51N10 (Affine analytic geometry). arXiv math.MG. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A parallelogram is a quadrilateral with vertices p, p + u, p + u + v and p + v in order. Here p is a point, and u and v are independent vectors, the edge vectors. Its opposite sides are then parallel, two copies of u and two of v (our own).

**Problem.** The diagonals of a parallelogram bisect each other. A quadrilateral whose diagonals bisect each other is a parallelogram.

**How the definition helps.** Both diagonals have endpoint sum 2p + u + v, so they share the midpoint p + (u + v)/2 (our own). Conversely, if the diagonals of ABCD share a midpoint, then A + C = B + D, so D − A = C − B and the quadrilateral has this form (our own).

**Paper or page:** [Condition for Points in Complex Plane to form Parallelogram](https://proofwiki.org/wiki/Condition_for_Points_in_Complex_Plane_to_form_Parallelogram), [Quadrilateral with Bisecting Diagonals is Parallelogram](https://proofwiki.org/wiki/Quadrilateral_with_Bisecting_Diagonals_is_Parallelogram). It says: “Let the diagonals of ABCD bisect each other.”

**Sources:** none listed.

### Positive weights locate triangle interiors

**Remember:** The barycentric coordinates of P for nondegenerate triangle ABC are the signed area ratios of PBC, APC, and ABP to ABC.

*True by definition.* MSC 51N10 (Affine analytic geometry). arXiv math.MG. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The barycentric coordinates of a point P for a nondegenerate triangle ABC are three ratios of signed areas. The coordinate at A is the signed area of PBC divided by that of ABC, and likewise with P in place of B or C. Signed area is positive for counterclockwise order, negative for clockwise order and zero for collinear points.

**Problem.** A point is strictly inside a nondegenerate triangle exactly when all three of its barycentric coordinates are positive.

**How the definition helps.** The coordinate at A is positive exactly when P is on the same side of BC as A (our own). So the three coordinates test the three open half-planes whose intersection is the interior of the triangle (our own). These ratios are the usual barycentric coordinates, since each is affine in P, equal to one at its own vertex and zero at the others.

**Wikipedia:** [Barycentric coordinate system](https://en.wikipedia.org/wiki/Barycentric_coordinate_system). It says: “they are all positive if and only if the point is strictly inside the simplex.”

**Paper or page:** [Barycentric Coordinates of Point inside Triangle](https://proofwiki.org/wiki/Barycentric_Coordinates_of_Point_inside_Triangle). It says: “Let p be an arbitrary point inside T.”

**Sources:** none listed.

### A curved bisector is parabolic

**Remember:** The distance bisector of a circle with center O and a tangent line is the points equidistant from both, outside the open disk and on or on O's side of the line.

*True by definition.* MSC 51N20 (Euclidean analytic geometry), 51M04. arXiv math.MG. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Take a circle with center O and radius r, and a line tangent to it. Their distance bisector is the set of points equally distant from the circle and the line. Only points outside the open disk, on the line or on the same side of it as O, are taken.

**Problem.** The distance bisector is a parabola with the circle center as its focus. Its directrix is the tangent line shifted by one radius away from the center.

**How the definition helps.** For these points the distance to the circle is the distance to O minus r (our own). The distance to the line plus r is the distance to the line moved r further from O (our own). So the condition says distance to O equals distance to the shifted line, which is the focus and directrix test for a parabola (our own). Conversely, every point of that parabola lies on the chosen side and outside the open disk (our own).

**Paper or page:** [Bisecting horn angles](https://arxiv.org/abs/2206.09499v1). It says: “The metric bisector of a horn angle formed by a circle and a tangent is the parabola with focus at the center of the circle, focal distance equal to the circle’s radius, and directrix parallel to the tangent.”

**Sources:**

- [Sergiy Koshkin, Bisecting horn angles, Theorem 1](https://arxiv.org/abs/2206.09499v1)

### Circle equations bound intersections

**Remember:** The circle with center (a, b) and radius r &gt; 0 is the points (x, y) satisfying (x − a)² + (y − b)² = r².

*True by definition.* MSC 51N20 (Euclidean analytic geometry), 97G70. arXiv math.MG, math.HO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In coordinates, the circle with centre (a,b) and radius r &gt; 0 is the set of points (x,y) with (x − a)² + (y − b)² = r². This is the distance definition rewritten by the Pythagorean theorem.

**Problem.** Two distinct circles in the Euclidean plane share at most two points.

**How the definition helps.** Every circle equation has the same quadratic part x² + y², so the difference of two circle equations is linear. Distinct concentric circles have different radii and share no points (our own). Otherwise the difference of the two equations defines a line, and on that line either equation becomes a quadratic with at most two roots (our own).

**Paper or page:** [An analysis of Euclid's geometrical foundations](https://arxiv.org/abs/2501.17406). It says: “Distinct circles have at most two points in common.”

**Sources:**

- [Peter M Johnson, An analysis of Euclid's geometrical foundations](https://arxiv.org/abs/2501.17406)

### Focal distances explain parabolic reflection

**Remember:** A parabola is the set of points equidistant from a focus F and a directrix line not passing through F.

*Makes the theorem clean to state or prove.* MSC 51N20 (Euclidean analytic geometry). arXiv math.MG. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A parabola is the set of points equally distant from a focus F and a line, the directrix, that does not pass through F.

**Problem.** A ray travelling parallel to the axis toward a parabola from its open side reflects through the focus.

**How the definition helps.** A parabola point P with foot H on the directrix has PF = PH, so P lies on the perpendicular bisector of FH (our own). Every other parabola point is closer to F than to H, so this bisector touches the parabola only at P and is its tangent (our own). Reflection in it swaps the directions toward H and toward F, so a ray arriving parallel to the axis leaves through the focus (our own).

**Paper or page:** [Focal Property of Parabola](https://proofwiki.org/wiki/Focal_Property_of_Parabola). It says: “The tangent to 𝒦 at P bisects the angle between the straight line PF and the straight line through P perpendicular to D.”

**Sources:** none listed.

### Focal sums make ellipses convex

**Remember:** A filled ellipse is the points whose distances to two foci sum to at most a bound larger than the distance between the foci.

*True by definition.* MSC 51N20 (Euclidean analytic geometry). arXiv math.MG. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A filled ellipse is the set of points whose distances to two fixed points, the foci, sum to at most a fixed bound. The bound is larger than the distance between the foci.

**Problem.** The segment between any two points of a filled ellipse stays in the filled ellipse (our own).

**How the definition helps.** Each distance to a focus is a convex function of the point, by the triangle inequality (our own). So along a segment each focal distance is at most the weighted average of its endpoint values (our own). Adding the two bounds keeps the sum within the bound of the filled ellipse (our own). The remaining work is identifying this region with the usual quadratic region (our own).

**nLab:** [convex set](https://ncatlab.org/nlab/show/convex+set). It says: “the straight line segment connecting x with y in X is also contained in S.”

**Wikipedia:** [Ellipse](https://en.wikipedia.org/wiki/Ellipse). It says: “the ellipse is the set of points P such that the sum of the distances \|PF₁\|, \|PF₂\| is equal to 2a”

**Sources:** none listed.

### Orthonormal frames determine rigid motions

**Remember:** An orthonormal frame is a point with two perpendicular unit vectors, while a rigid motion is a distance-preserving map of the plane.

*True by definition.* MSC 51N20 (Euclidean analytic geometry), 97G70. arXiv math.MG, math.HO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An orthonormal frame is a point with two perpendicular unit vectors, and it gives each point of the plane unique coordinates (our own). A rigid motion is a map of the plane that preserves distances.

**Problem.** For any two orthonormal frames in the Euclidean plane, exactly one rigid motion takes the first frame to the second.

**How the definition helps.** Send each point to the point with the same coordinates in the second frame (our own). The distance formula in coordinates makes this map a rigid motion (our own). Any rigid motion between the frames fixes where the origin and both unit endpoints go (our own). Distances to these three points determine both coordinates, so the rigid motion is unique (our own).

**Paper or page:** [An analysis of Euclid's geometrical foundations](https://arxiv.org/abs/2501.17406). It says: “Any map as above between systems of axes (l, m) and (l′, m′) extends uniquely to a rigid motion of the plane.”

**Sources:**

- [Peter M Johnson, An analysis of Euclid's geometrical foundations](https://arxiv.org/abs/2501.17406)

### Projection pairs rational points

**Remember:** Stereographic projection maps each unit circle point (x, y) ≠ (0, 1) along the line through (0, 1) to x/(1 − y) on the horizontal axis.

*True by definition.* MSC 51N20 (Euclidean analytic geometry). arXiv math.MG. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Stereographic projection sends each point of the unit circle other than (0, 1) to the horizontal axis, along the line through (0, 1). The point (x, y) goes to t = x/(1 − y), and t comes back to (2t/(1 + t²), (t² − 1)/(1 + t²)).

**Problem.** Stereographic projection is a bijection between the points of the unit circle with rational coordinates, other than (0, 1), and the rational numbers.

**How the definition helps.** Both formulas use only rational operations, so they take rational points to rational numbers and back (our own). Angle coordinates would instead need to know when sine and cosine are both rational.

**Wikipedia:** [Stereographic projection](https://en.wikipedia.org/wiki/Stereographic_projection). It says: “The rational points on a circle correspond, under stereographic projection, to the rational points of the line.”

**Sources:** none listed.

### Signed areas give the shoelace formula

**Remember:** The signed area of an ordered triangle is its area, positive if counterclockwise, negative if clockwise, and zero if collinear.

*True by definition.* MSC 51N20 (Euclidean analytic geometry), 51M04. arXiv math.MG. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The signed area of a triangle with ordered vertices is its area with a sign. The sign is positive when the vertices run counterclockwise and negative when they run clockwise, and the signed area of collinear points is zero.

**Problem.** A simple polygon listed counterclockwise has area equal to the sum of signed triangle areas from the origin to each successive edge. Each term is half the determinant of the two endpoint vectors.

**How the definition helps.** Swapping two vertices flips the sign of a signed area, so an edge walked once each way contributes nothing (our own). For one counterclockwise triangle ABC and any origin O, the area equals \[OAB\] + \[OBC\] + \[OCA\], where \[OPQ\] is half the determinant of P and Q (our own). Adding this over a triangulation of the polygon cancels each interior edge, because its two neighbouring triangles traverse it in opposite directions (our own). Only the boundary edges remain (our own).

**Wikipedia:** [Shoelace formula](https://en.wikipedia.org/wiki/Shoelace_formula). It says: “The triangle formula sums up the oriented areas Aᵢ of triangles OPᵢPᵢ₊₁”

**Sources:** none listed.

### Two point reflections give a translation

**Remember:** Reflection in a point p maps each x to 2p − x, making p the midpoint of x and its image.

*True by definition.* MSC 51N20 (Euclidean analytic geometry). arXiv math.MG. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Reflection in a point p sends x to 2p − x, the point that makes p the midpoint of x and its image.

**Problem.** Reflection in p followed by reflection in q translates each point by twice the vector from p to q.

**How the definition helps.** The composite sends x to 2q − (2p − x) = x + 2(q − p), so the two minus signs cancel (our own). The shift 2(q − p) does not depend on x, so the composite is a translation.

**Wikipedia:** [Point reflection](https://en.wikipedia.org/wiki/Point_reflection). It says: “The composition of two point reflections is a translation.”

**Sources:** none listed.

### Unequal distance ratios give circles

**Remember:** An Apollonius circle is the set of points P with PA = k·PB for distinct fixed points A, B and a fixed ratio k &gt; 0, k ≠ 1.

*Rules out counterexamples.* MSC 51N20 (Euclidean analytic geometry). arXiv math.MG. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An Apollonius circle is the set of points P with PA = k·PB, for two distinct fixed points A and B and a fixed positive ratio k ≠ 1. The ratio must differ from one, because equal distances give the perpendicular bisector, a line (our own).

**Problem.** In the Euclidean plane, take distinct points A and B and a positive number k ≠ 1. The points P satisfying PA = k·PB form a circle.

**How the definition helps.** Squaring PA² = k²·PB² leaves the squared terms with coefficient 1 − k², which is nonzero, so dividing by it and completing the square gives a circle (our own). Its radius is k·AB/\|1 − k²\|, which is positive (our own). At k = 1 the squared terms cancel and only the perpendicular bisector of AB remains (our own).

**Wikipedia:** [Circles of Apollonius](https://en.wikipedia.org/wiki/Circles_of_Apollonius). It says: “a circle could be defined as the set of points P that have a given ratio of distances”

**Sources:** none listed.

### Desargues's theorem needs no special cases in the projective plane

**Remember:** The real projective plane adds one point per parallel direction, forming a line at infinity so any two distinct lines meet once.

*Makes the theorem clean to state or prove.* MSC 51A05 (General theory of linear incidence geometry and projective geometries), 51A20, 51N15. arXiv math.MG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The real projective plane is the Euclidean plane with one extra point for each direction of parallel lines, where all lines of that direction meet. The extra points form one new line, the line at infinity, so any two distinct lines meet in exactly one point.

**Problem.** Take two nondegenerate triangles in the real projective plane with six distinct vertices and distinct corresponding sides. If their three corresponding vertex joins are concurrent, the three corresponding side intersections are collinear.

**How the definition helps.** Every two distinct lines meet, so the three side intersections always exist and one statement covers every case (our own). If two corresponding sides are parallel, they meet at their shared direction point on the line at infinity.

**Wikipedia:** [Desargues's theorem](https://en.wikipedia.org/wiki/Desargues%27s_theorem). It says: “Commonly, to remove these exceptions, mathematicians "complete" the Euclidean plane by adding points at infinity, following Jean-Victor Poncelet.”

**Sources:** none listed.

### In the projective plane, Pascal's theorem needs no special cases

**Remember:** The real projective plane adds a point at infinity for each parallel direction, forming one new line so any two distinct lines meet in one point.

*Makes the theorem clean to state or prove.* MSC 51A05 (General theory of linear incidence geometry and projective geometries), 51A20, 14H50. arXiv math.MG, math.AG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The real projective plane is the Euclidean plane with one extra point for each direction of parallel lines, where all lines of that direction meet. The extra points form one new line, the line at infinity, so any two distinct lines meet in exactly one point.

**Problem.** Join six distinct points on a nondegenerate conic in the real projective plane in cyclic sequence to form a hexagon. The intersections of the three pairs of opposite sides lie on one line, the Pascal line.

**How the definition helps.** In the projective plane opposite sides always meet, so one statement covers every case. In the Euclidean plane, a parallel pair of opposite sides would need a separate statement that the Pascal line is parallel to them.

**Wikipedia:** [Pascal's theorem](https://en.wikipedia.org/wiki/Pascal%27s_theorem). It says: “The most natural setting for Pascal's theorem is in a projective plane since any two lines meet and no exceptions need to be made for parallel lines.”

**Sources:** none listed.

### Point and line duality turns Pascal into Brianchon

**Remember:** Projective duality swaps points and lines, sending concurrent lines to collinear points and a conic's tangents to a dual conic's points.

*True by definition.* MSC 51A05 (General theory of linear incidence geometry and projective geometries), 51N15. arXiv math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Projective duality swaps points and lines: each line becomes a point, each point becomes a line, and lines through one point become points on one line. The tangent lines of a nondegenerate conic become the points of another conic, its dual.

**Problem.** Let the six sides of a real projective hexagon touch a nondegenerate conic at six distinct points. The three lines joining opposite vertices pass through one point.

**How the definition helps.** Under duality the six tangent sides become six points on the dual conic, an inscribed hexagon, so Pascal’s theorem applies (our own). Pascal puts the three meeting points of opposite sides on one line. Back in the original plane, those meeting points are the three diagonals, and their common line is a common point.

**Wikipedia:** [Brianchon's theorem](https://en.wikipedia.org/wiki/Brianchon%27s_theorem). It says: “The polar reciprocal and projective dual of this theorem give Pascal's theorem.”

**Sources:**

- [C.-J. Brianchon, Mémoire sur les lignes du second ordre (1817), § XXXVI.](https://www.e-rara.ch/zut/download/pdf/15345060)

### Projective planes make the duality of points and lines a theorem

**Remember:** A projective plane has every two distinct points on one line, every two distinct lines meeting once, and four points with no three collinear.

*True by definition.* MSC 51A05 (General theory of linear incidence geometry and projective geometries), 51A10. arXiv math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A projective plane is a set of points and a set of lines with three axioms. Every two distinct points lie on exactly one line, and every two distinct lines meet in exactly one point. Also, some four points have no three on one line.

**Problem.** If an incidence statement holds in every projective plane, its dual also holds in every projective plane. The dual exchanges points with lines and reverses incidence.

**How the definition helps.** Exchanging points and lines turns the first two axioms into each other, so the dual of a projective plane is again a projective plane. A proof then dualizes step by step. The one check is that the dual of the four-point axiom, four lines with no three through one point, is a theorem.

**Wikipedia:** [Projective plane](https://en.wikipedia.org/wiki/Projective_plane). It says: “Thus any two distinct lines in a projective plane intersect at exactly one point.”

**Sources:** none listed.

### Ruling out degenerate projective planes gives every line the same size

**Remember:** A projective plane is points and lines where two distinct points lie on one line, two distinct lines meet once, and four points have no three collinear.

*Rules out counterexamples. Confidence: medium.* MSC 51A05 (General theory of linear incidence geometry and projective geometries), 51E15. arXiv math.MG, math.CO. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A projective plane is a system of points and lines with three properties. Every two distinct points lie on exactly one line, and every two distinct lines meet in exactly one point. Some four points have no three on one line.

**Problem.** In a projective plane, every line has the same number s + 1 of points and every point lies on s + 1 lines, where s is the order of the plane. A finite plane has s² + s + 1 points.

**How the definition helps.** The four-point property gives any two lines a point off both (our own). Projecting from that point is a bijection between the point sets of the two lines, so all lines have the same size (our own). Without the property, a near-pencil has one long line and all other lines of size two (our own). Counting the s + 1 lines through one point, each with s further points, gives s² + s + 1 (our own).

**Wikipedia:** [Projective plane](https://en.wikipedia.org/wiki/Projective_plane). It says: “The last condition excludes the so-called degenerate cases”

**Sources:** none listed.

### Swapping points and lines gives the converse of Desargues

**Remember:** Projective duality swaps points and lines while preserving incidence, turning collinear points into concurrent lines and vice versa.

*True by definition.* MSC 51A05 (General theory of linear incidence geometry and projective geometries), 51A20. arXiv math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Projective duality swaps points and lines and keeps incidence: a point lies on a line exactly when the dual line passes through the dual point. So collinear points become concurrent lines, and the reverse.

**Problem.** Take two triangles in the real projective plane with six distinct vertices and distinct corresponding sides. If the corresponding sides meet at three distinct points on one line, the lines joining corresponding vertices pass through one point.

**How the definition helps.** Dualizing turns the converse into Desargues’s theorem itself, because the dual of the real projective plane is again a real projective plane (our own). In the dual plane, the three collinear side meetings become three concurrent vertex joins, so Desargues makes the new side meetings collinear. Back in the original plane, that line is the common point of the original vertex joins.

**Paper or page:** [Desargues' Theorem/Converse](https://proofwiki.org/wiki/Desargues'_Theorem/Converse). It says: “Then the lines AA′, BB′ and CC′ intersect in the point O.”

**Sources:**

- [C.-J. Brianchon, Mémoire sur les lignes du second ordre (1817), § XIII, note.](https://www.e-rara.ch/zut/download/pdf/15345060)

### The quadrangle definition makes collineations preserve harmonic quadruples

**Remember:** A harmonic quadruple A, B, C, D comes from a quadrangle, four points with no three collinear, whose opposite side pairs meet at A, at B, and on AB at C and D.

*True by definition.* MSC 51A20 (Configuration theorems in linear incidence geometry), 51A30, 51N15. arXiv math.MG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Four distinct collinear points A, B, C, D of a projective plane form a harmonic quadruple when some quadrangle draws them. A quadrangle is four points with no three collinear, and its six joining lines form three opposite pairs. It draws them when one pair meets at A, another pair meets at B, and the third pair meets line AB at C and D.

**Problem.** Let the plane be a projective plane over a field of characteristic not two. Every collineation, a bijection of the plane that maps lines to lines, preserves harmonic quadruples.

**How the definition helps.** The definition uses only joins of points and meets of lines, which a collineation preserves (our own). So a collineation carries a quadrangle that draws four points to a quadrangle that draws their images (our own). That D does not depend on the chosen quadrangle follows from Desargues’s theorem. In coordinates, D is the fourth point with cross-ratio −1.

**Wikipedia:** [Projective harmonic conjugate](https://en.wikipedia.org/wiki/Projective_harmonic_conjugate). It says: “The point D does not depend on what point L is taken initially, nor upon what line through C is used to find M and N. This fact follows from Desargues theorem.”

**Sources:** none listed.

### Counting lines as circles removes the exceptions in inversion

**Remember:** A generalised circle in the plane extended by a point at infinity is any ordinary circle or any line, viewed as passing through infinity.

*Makes the theorem clean to state or prove.* MSC 51B10 (Möbius geometries), 30C20. arXiv math.MG, math.CV. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Add one point at infinity to the plane and let every line pass through it. A generalised circle is a circle or a line in this extended plane, so a line counts as a circle through infinity.

**Problem.** Inversions and Möbius transformations map generalised circles to generalised circles. Any three distinct points lie on exactly one generalised circle.

**How the definition helps.** Counting lines as circles absorbs both exceptions: inversion sends some circles to lines, and three collinear points lie on a line but on no circle. Under stereographic projection all generalised circles become ordinary circles on the sphere.

**Wikipedia:** [Generalised circle](https://en.wikipedia.org/wiki/Generalised_circle). It says: “Given any three distinct points in the extended plane, there exists precisely one generalised circle passing through all three.”

**Sources:** none listed.

### Four points share a Möbius-image circle exactly when their cross-ratio is real

**Remember:** A generalized circle on the Riemann sphere is a Möbius image of ℝ ∪ {∞}; the cross-ratio of four distinct points is the fourth's image when the first three map to 0, 1, ∞.

*True by definition.* MSC 51B10 (Möbius geometries), 30C20. arXiv math.CV, math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A generalized circle on the Riemann sphere is a Möbius image of the extended real line ℝ ∪ {∞}; these are the circles and the lines with ∞ added. The cross-ratio of four distinct points is the image of the fourth under the Möbius map sending the first three to 0, 1 and ∞.

**Problem.** Four distinct points lie on a generalized circle exactly when their cross-ratio is real.

**How the definition helps.** The normalizing map sends the circle through the first three points onto ℝ ∪ {∞}, since a real Möbius map already sends three real points to 0, 1 and ∞, and the map is unique (our own). So the fourth point lies on that circle exactly when its image, which is not ∞, is real (our own).

**nLab:** [Moebius transformation](https://ncatlab.org/nlab/show/Moebius+transformation). It says: “it turns out that the cross-ratio of a 4-tuple is a real number if and only if the four points lie on a circle (or a line which is a circle passing through ∞).”

**Wikipedia:** [Cross-ratio](https://en.wikipedia.org/wiki/Cross-ratio). It says: “Being on a circle means the four points are the image of four real points under a Möbius transformation, and hence the cross ratio is a real number.”

**Sources:** none listed.

### Normalizing three points makes the cross-ratio Möbius invariant

**Remember:** The cross-ratio of four distinct points on the Riemann sphere is the fourth's image under the unique Möbius map sending the first three to 0, 1, ∞.

*True by definition.* MSC 51B10 (Möbius geometries), 30C20. arXiv math.CV, math.MG. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The cross-ratio of four distinct points on the Riemann sphere is the image of the fourth under the unique Möbius map sending the first three to 0, 1 and ∞.

**Problem.** Möbius maps preserve the cross-ratio.

**How the definition helps.** If N normalizes the original triple and M is any Möbius map, then N∘M⁻¹ sends the transformed triple to 0, 1 and ∞, so by uniqueness it is the normalizing map (our own). It sends M(d) to N(d), so the cross-ratio does not change (our own).

**nLab:** [Moebius transformation](https://ncatlab.org/nlab/show/Moebius+transformation). It says: “This motivates the following definition: given a 4-tuple (a, b, c, d) of distinct points in ℙ¹(k), its cross-ratio is”

**Wikipedia:** [Cross-ratio](https://en.wikipedia.org/wiki/Cross-ratio). It says: “The action of the Möbius group is simply transitive on the set of triples of distinct points of the Riemann sphere”

**Sources:** none listed.

### Absolute geometry proves once what holds in Euclidean and hyperbolic planes

**Remember:** Absolute geometry is plane geometry built from Hilbert’s incidence, order, congruence, and continuity axioms with no parallel axiom.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 51F05 (Absolute planes in metric geometry), 51M05. arXiv math.MG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Absolute geometry is plane geometry from Hilbert’s incidence, order, congruence and continuity axioms, with no parallel axiom. Both the Euclidean and the hyperbolic plane satisfy all of these axioms.

**Problem.** Every theorem of absolute geometry holds in both Euclidean and hyperbolic geometry. Examples include the exterior angle theorem and the Saccheri–Legendre bound of π on a triangle’s angle sum.

**How the definition helps.** A theorem proved from the axioms holds in every model of them, and both planes are models (our own). The continuity axioms include the Archimedean axiom, which the Saccheri–Legendre bound needs (our own).

**Wikipedia:** [Absolute geometry](https://en.wikipedia.org/wiki/Absolute_geometry). It says: “The theorems of absolute geometry hold in hyperbolic geometry, which is a non-Euclidean geometry, as well as in Euclidean geometry.”

**Sources:** none listed.

### Conjugation gives the product of two plane reflections

**Remember:** Reflection in the line through p at angle α to the real axis sends z to p + (cos 2α + i sin 2α) times the conjugate of z − p.

*True by definition.* MSC 51F15 (Reflection groups, reflection geometries). arXiv math.MG, math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In complex coordinates, take the line through p at angle α to the real axis, and write w = z − p. The reflection in this line sends z to p + (cos 2α + i sin 2α)·w̄, where the bar is complex conjugation.

**Problem.** Two reflections in intersecting lines give a rotation about the intersection through twice the directed angle between the lines. Two reflections in parallel lines give a perpendicular translation by twice the displacement from the first line to the second.

**How the definition helps.** Two conjugations cancel, so the composite has the form z ↦ uz + c with \|u\| = 1 (our own). For mirrors through 0 at angles α then β, the composite multiplies by cos 2(β − α) + i sin 2(β − α), a rotation through twice the angle (our own). For horizontal mirrors at heights a then b, the composite adds 2i(b − a), a perpendicular translation (our own).

**Wikipedia:** [Dihedral group](https://en.wikipedia.org/wiki/Dihedral_group). It says: “Reflecting in one axis of symmetry followed by reflecting in another axis of symmetry produces a rotation through twice the angle between the axes.”

**Sources:** none listed.

### The moved subspace gives the shortest orthogonal reflection factorization

**Remember:** The moved subspace of an orthogonal linear map A on finite-dimensional Euclidean space is the set of all displacements x − Ax.

*Makes the theorem clean to state or prove.* MSC 51F15 (Reflection groups, reflection geometries). arXiv math.MG, math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The moved subspace of an orthogonal linear map A on finite-dimensional Euclidean space is the set of all displacements x − Ax.

**Problem.** The least number of reflections in hyperplanes through the origin whose composite is A equals the dimension of the moved subspace of A.

**How the definition helps.** A reflection moves only its normal direction, so composing with it changes the moved dimension by at most one, which gives the lower bound (our own). For Ax ≠ x, reflect in the hyperplane of vectors equally far from x and Ax (our own). This reflection fixes every vector that A fixes and sends Ax back to x, so the fixed space grows by one (our own). Repeating this reaches the identity after exactly as many steps as the moved dimension (our own).

**Wikipedia:** [Cartan–Dieudonné theorem](https://en.wikipedia.org/wiki/Cartan%E2%80%93Dieudonn%C3%A9_theorem). It says: “is a composition of at most n reflections.”

**Sources:**

- [Noel Brady and Jon McCammond, Factoring Euclidean Isometries, 2015, Theorem 5.7](https://web.math.ucsb.edu/~jon.mccammond/papers/euclid-isom.pdf)

### Orthogonal determinant-one matrices make compositions of rotations into rotations

**Remember:** A rotation of ℝ³ about the origin is a linear map whose matrix A satisfies AᵀA = I and det A = 1.

*True by definition.* MSC 51F25 (Orthogonal and unitary groups in metric geometry), 20G20. arXiv math.MG, math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A rotation of ℝ³ about the origin is a linear map whose matrix A has AᵀA = I and det A = 1. The first condition keeps lengths, and the second keeps orientation.

**Problem.** The composite of two rotations about axes through the same point is again a rotation about some axis through that point.

**How the definition helps.** Both conditions survive multiplication, since (AB)ᵀ(AB) = BᵀAᵀAB = I and det(AB) = det A · det B = 1. So the composite of two rotations is a rotation by definition. Euler’s rotation theorem turns the product back into a turn about an axis (our own). In three dimensions, determinant one forces an eigenvalue 1, whose eigenvector is the axis (our own).

**Wikipedia:** [Euler's rotation theorem](https://en.wikipedia.org/wiki/Euler%27s_rotation_theorem). It says: “It also means that the composition of two rotations is also a rotation.”

**Sources:** none listed.

### Proper orthogonal maps in three dimensions must fix an axis

**Remember:** A proper orthogonal map is a linear map that preserves dot products and has determinant +1.

*Rules out counterexamples.* MSC 51F25 (Orthogonal and unitary groups in metric geometry), 20H15. arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A proper orthogonal map is a linear map A that preserves dot products and has determinant +1, so it keeps lengths and handedness.

**Problem.** Every nonidentity proper orthogonal map in three dimensions is a rotation about a unique axis through the origin.

**How the definition helps.** In three dimensions all eigenvalues have absolute value 1, nonreal ones come in conjugate pairs, and their product is +1, so 1 is an eigenvalue and A fixes a line (our own). On the perpendicular plane A is a plane rotation, which fixes no other direction unless A is the identity (our own). Without the determinant condition, x ↦ −x fixes only the origin (our own).

**Wikipedia:** [Euler's rotation theorem](https://en.wikipedia.org/wiki/Euler%27s_rotation_theorem). It says: “The eigenvector corresponding to this eigenvalue is the axis of rotation connecting the two systems.”

**Sources:**

- [Leonhard Euler, Formulae generales pro translatione quacunque corporum rigidorum, 1776](https://www.17centurymaths.com/contents/euler/e478tr.pdf)

### Quaternion conjugation represents each rotation by exactly two signs

**Remember:** Quaternion conjugation by a unit quaternion q rotates a vector v ∈ ℝ³ with zero real part to qvq⁻¹.

*True by definition.* MSC 51F25 (Orthogonal and unitary groups in metric geometry), 20H15. arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Quaternion conjugation by a unit quaternion q sends a vector v of ℝ³, written as a quaternion with zero real part, to qvq⁻¹. Conjugation by q is a rotation of ℝ³ about the origin.

**Problem.** Each rotation of three-dimensional space about the origin is represented by exactly two unit quaternions, q and −q.

**How the definition helps.** The sign of q appears twice in qvq⁻¹ and cancels, so q and −q give the same rotation (our own). Conversely, if q and r give the same rotation, then r⁻¹q commutes with i, j and k (our own). So r⁻¹q is real and equal to 1 or −1 (our own). Every rotation arises, from cos(θ/2) + u sin(θ/2) for unit axis u and angle θ (our own).

**Wikipedia:** [Quaternions and spatial rotation](https://en.wikipedia.org/wiki/Quaternions_and_spatial_rotation). It says: “conjugation by q and by −q must produce the same rotational transformation”

**Sources:** none listed.

### Unit quaternion multiplication gives the axis of a composed rotation

**Remember:** The unit quaternion q = cos(θ/2) + u sin(θ/2) rotates vectors v with zero real part about unit axis u by θ via v ↦ qvq⁻¹.

*True by definition.* MSC 51F25 (Orthogonal and unitary groups in metric geometry), 20G20. arXiv math.MG, math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A unit quaternion q rotates a vector v, written as a quaternion with zero real part, by v ↦ qvq⁻¹. The rotation about unit axis u through angle θ comes from cos(θ/2) + u sin(θ/2), so the vector part points along the axis.

**Problem.** For two rotations given by unit quaternions q and p, the product pq represents the rotation that applies q first. Unless it is the identity, the product’s vector part points along its axis.

**How the definition helps.** Conjugation turns composition into multiplication, since (pq)v(pq)⁻¹ = p(qvq⁻¹)p⁻¹. The product pq is again a unit quaternion cos(φ/2) + w sin(φ/2), so its vector part points along the axis w. The vector part is zero only for the identity rotation (our own).

**Wikipedia:** [Quaternions and spatial rotation](https://en.wikipedia.org/wiki/Quaternions_and_spatial_rotation). It says: “It follows that conjugation by the product of two quaternions is the composition of conjugations by these quaternions”

**Sources:** none listed.

### Directed line angles give one test for four points on a circle

**Remember:** The directed angle from line ℓ to line m is the counterclockwise turn carrying ℓ onto m modulo 180°.

*Makes the theorem clean to state or prove.* MSC 51M04 (Elementary problems in Euclidean geometries), 97G40. arXiv math.MG, math.HO. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The directed angle from line ℓ to line m is the counterclockwise turn that carries ℓ onto m, counted modulo 180°. Turns that differ by 180° count as equal, since a line has no preferred direction.

**Problem.** Take four distinct points P₁, P₂, P₃, P₄ with no three on a line. They lie on one circle exactly when the directed angle from P₃P₁ to P₃P₂ equals the directed angle from P₄P₁ to P₄P₂.

**How the definition helps.** Directed angles merge the two cases of the inscribed-angle theorem into one equality (our own explanation). For P₃ and P₄ on the same side of P₁P₂ the ordinary angles agree; on opposite sides they sum to 180°, and their signed turns then agree modulo 180°. The inscribed-angle theorem and its converse give the criterion.

**Wikipedia:** [Ellipse](https://en.wikipedia.org/wiki/Ellipse), [Inscribed angle](https://en.wikipedia.org/wiki/Inscribed_angle). It says: “The four points are on a circle, if and only if the angles at P₃ and P₄ are equal.”

**Sources:**

- [R. A. Johnson, Directed angles in elementary geometry, American Mathematical Monthly 24 (1917) 101–105](https://doi.org/10.1080/00029890.1917.11998288)

### Equal powers define radical axes and make them meet

**Remember:** The radical axis of two circles with different centres is the set of points P sharing equal power \|PM\|² − r² for each centre M and radius r.

*True by definition.* MSC 51M04 (Elementary problems in Euclidean geometries), 51M15. arXiv math.MG, math.HO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The power of a point P for a circle with centre M and radius r is \|PM\|² − r². The radical axis of two circles with different centres is the set of points with equal power for both; it is a line perpendicular to the line of centres.

**Problem.** If the centres of three circles do not lie on one line, the three radical axes meet at one point, called the radical centre.

**How the definition helps.** A point on two radical axes has the same power for all three circles, so it lies on the third axis (our own). Two axes meet because they are perpendicular to two nonparallel lines of centres. Subtracting the two powers cancels the quadratic terms, which is why each axis is a line.

**Wikipedia:** [Radical axis](https://en.wikipedia.org/wiki/Radical_axis). It says: “If the centers of these circles are not collinear, their radical axes intersect in a common point R, the radical center of the three circles.”

**Sources:** none listed.

### Eudoxus’s ratio definition proves Euclid’s triangle area theorem

**Remember:** Eudoxus defines a:b = c:d for same-kind positive magnitudes when ma compares to nb just as mc compares to nd for all integers m, n ≥ 1.

*True by definition. Confidence: medium.* MSC 51M04 (Elementary problems in Euclidean geometries), 01A20. arXiv math.HO, math.MG. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Take positive magnitudes a, b of one kind and c, d of one kind. In Eudoxus’s definition, the ratios a:b and c:d are equal when a test holds for all positive integers m and n. The test is that ma is less than, equal to or greater than nb exactly as mc is to nd.

**Problem.** Triangles with the same height have areas in the same ratio as their bases. This is Book VI, Proposition 1 of Euclid’s Elements.

**How the definition helps.** By the definition it suffices to compare whole-number multiples (our own reading). At a fixed height, m copies of a base placed end to end give m times the triangle’s area. Equal bases at the same height give equal areas and a longer base gives a larger area, so each comparison of base multiples matches the comparison of area multiples.

**Wikipedia:** [Eudoxus of Cnidus](https://en.wikipedia.org/wiki/Eudoxus_of_Cnidus). It says: “This means that a/b = c/d if and only if the ratios n/m that are larger than a/b are the same as the ones that are larger than c/d, and likewise for "equal" and "smaller".”

**Paper or page:** [Areas of Triangles and Parallelograms Proportional to Base](https://proofwiki.org/wiki/Areas_of_Triangles_and_Parallelograms_Proportional_to_Base). It says: “Then: AC : CD = △ABC : △ACD = □EC : □CF”

**Sources:** none listed.

### Halving from the orthocenter puts nine points on one circle

**Remember:** The nine-point circle shrinks a triangle's circumcircle by half toward its orthocenter H, taking all midpoints of HP.

*True by definition.* MSC 51M04 (Elementary problems in Euclidean geometries). arXiv math.MG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let H be the orthocenter of a triangle, where its altitudes meet. The nine-point circle is the circumcircle shrunk by half toward H: the set of midpoints of HP for P on the circumcircle.

**Problem.** The nine-point circle contains the side midpoints, the altitude feet, and the midpoints from H to the vertices.

**How the definition helps.** Shrinking by half toward H maps the circumcircle to a circle, so each of the nine points needs only a matching circumcircle point (our own). The vertices give the midpoints from H; with the circumcentre at 0 and H = A + B + C, the point −A gives the midpoint of BC (our own). The reflection of H in each side lies on the circumcircle, and its midpoint with H is the altitude foot (our own).

**Paper or page:** [Nine Point Circle Theorem](https://proofwiki.org/wiki/Nine_Point_Circle_Theorem). It says: “The nine points consisting of the feet of the altitudes, the midpoints of the sides, and the midpoints of the segments from the vertices to the orthocenter all lie on a single circle.”

**Sources:** none listed.

### Inverting at a vertex makes Ptolemy a triangle inequality

**Remember:** Inversion in the unit circle about A maps each point X ≠ A to the point X′ on ray AX satisfying AX·AX′ = 1.

*True by definition.* MSC 51M04 (Elementary problems in Euclidean geometries), 51B10. arXiv math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Inversion in the unit circle about A sends each point X ≠ A to the point X′ on ray AX with AX·AX′ = 1.

**Problem.** For four distinct points A, B, C, D of the plane, AC × BD ≤ AB × CD + AD × BC. Equality holds exactly when C′ lies between B′ and D′, where the primes denote inversion about A.

**How the definition helps.** Inversion rescales distances by X′Y′ = XY/(AX·AY) (our own). With this rescaling, the triangle inequality B′D′ ≤ B′C′ + C′D′ becomes Ptolemy’s inequality after multiplying by AB·AC·AD. The rescaling formula follows from similar triangles, or from signed reciprocals when X and Y lie on one line through A (our own). Equality in the triangle inequality holds exactly when C′ lies between B′ and D′.

**Wikipedia:** [Ptolemy's inequality](https://en.wikipedia.org/wiki/Ptolemy%27s_inequality). It says: “the triangle equality for these three points (from which Ptolemy's inequality may be derived) also becomes an equality.”

**Paper or page:** [Ptolemy's Theorem](https://proofwiki.org/wiki/Ptolemy's_Theorem). It says: “AB × CD + AD × BC = AC × BD”

**Sources:** none listed.

### A continuity axiom is needed so Euclid's two circles meet

**Remember:** A line is Dedekind complete when every nonempty bounded-above set of its coordinates has a least upper bound.

*Rules out counterexamples.* MSC 51M05 (Euclidean geometries (general) and generalizations), 51F05. arXiv math.MG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A line is Dedekind complete when every nonempty set of its coordinates that is bounded above has a least upper bound. Completeness fills gaps such as √3, where circles over the rational line could pass through each other without meeting (our own).

**Problem.** In a Euclidean plane with complete coordinate lines, the two circles in Euclid’s first proposition meet. An equilateral triangle exists on every nonzero segment.

**How the definition helps.** Completeness supplies √3, which the rational line lacks (our own example). With segment endpoints (0, 0) and (1, 0), the point (1/2, √3/2) lies at distance 1 from both, so the two circles meet there.

**Wikipedia:** [Euclidean geometry](https://en.wikipedia.org/wiki/Euclidean_geometry), [Hilbert's axioms](https://en.wikipedia.org/wiki/Hilbert%27s_axioms). It says: “His axioms, however, do not guarantee that the circles actually intersect, because they do not assert the geometrical property of continuity, which in Cartesian terms is equivalent to the completeness property of the real numbers.”

**Sources:**

- [D. Hilbert, Grundlagen der Geometrie, Teubner, Leipzig (1899); English translation The Foundations of Geometry by E. J. Townsend (1902)](https://archive.org/details/abr1237.0180.001.umich.edu)

### Allowing ideal vertices lets hyperbolic triangles reach the maximal area π

**Remember:** An ideal vertex of a hyperbolic triangle is a point at infinity where two sides approach without meeting, counting as angle zero.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 51M09 (Elementary problems in hyperbolic and elliptic geometries), 51M25. arXiv math.MG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An ideal vertex of a hyperbolic triangle is a point at infinity where two sides approach each other but never meet. The angle at an ideal vertex counts as zero.

**Problem.** In the hyperbolic plane of curvature −1, the area of a triangle with angles A,B,C is π−A−B−C, including triangles with ideal vertices. Three ideal vertices give the maximum area π.

**How the definition helps.** With zero angles allowed, the area π − A − B − C reaches its bound π when all three vertices are ideal (our own explanation). Ordinary triangles have positive angles, so their area stays below π. The area formula comes from the Gauss–Bonnet theorem.

**Wikipedia:** [Hyperbolic triangle](https://en.wikipedia.org/wiki/Hyperbolic_triangle). It says: “The definition of a triangle can be generalized, permitting vertices on the ideal boundary of the plane while keeping the sides within the plane.”

**Sources:** none listed.

### Horizontal horocycles show why all horocycles are congruent

**Remember:** In the upper half-plane, a horocycle is a horizontal line if based at ∞, or a Euclidean circle tangent to the real axis minus its contact point.

*True by definition.* MSC 51M09 (Elementary problems in hyperbolic and elliptic geometries). arXiv math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In the upper half-plane, a horocycle based at a real boundary point is a Euclidean circle in the half-plane tangent to the real axis there, with the point of contact removed. A horocycle based at ∞ is a horizontal line.

**Problem.** Any two horocycles in the hyperbolic plane are congruent, meaning an isometry takes one to the other.

**How the definition helps.** An isometry that moves the base point to ∞ turns a horocycle into a horizontal line (our own). A dilation z ↦ λz with λ &gt; 0 then carries any horizontal line to any other. Both maps are real fractional linear maps with positive determinant, which are hyperbolic isometries (our own).

**Wikipedia:** [Horocycle](https://en.wikipedia.org/wiki/Horocycle). It says: “Any two horocycles are congruent, and can be superimposed by an isometry”

**Sources:** none listed.

### Klein chord lines give infinitely many parallels through a point

**Remember:** In the Beltrami–Klein model, points are interior disk points, lines are open chords between boundary points, and parallels never cross inside.

*True by definition.* MSC 51M09 (Elementary problems in hyperbolic and elliptic geometries), 51M10. arXiv math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In the Beltrami–Klein model, the points are the interior points of a Euclidean disk, and the lines are open chords, straight segments between two distinct boundary points. Two lines are parallel when their chords do not cross inside the disk.

**Problem.** Through a point off a given line, infinitely many lines miss the given line in the hyperbolic plane.

**How the definition helps.** In this model the claim is about straight segments in a disk (our own proof). The Euclidean parallel through the point misses the closed chord, and because the closed chord is compact, every nearby direction misses it too. The hard part is proving that the chord model is the hyperbolic plane.

**Wikipedia:** [Beltrami–Klein model](https://en.wikipedia.org/wiki/Beltrami%E2%80%93Klein_model). It says: “Many hyperbolic lines through point P not intersecting line a in the Beltrami–Klein model”

**Sources:**

- [Eugenio Beltrami, Teoria fondamentale degli spazii di curvatura costante, Annali di Matematica Pura ed Applicata 2 (1868)](https://doi.org/10.1007/BF02419615)

### Moving a boundary endpoint to infinity straightens hyperbolic geodesics

**Remember:** In the Poincaré half-plane y &gt; 0 with length ∫\|dz\|/y, an orthogonal arc is a vertical line or boundary-centered semicircle meeting the boundary at right angles.

*Makes the theorem clean to state or prove.* MSC 51M09 (Elementary problems in hyperbolic and elliptic geometries), 51B10. arXiv math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Poincaré half-plane is the upper half-plane y &gt; 0, where the length of a path is ∫\|dz\|/y. An orthogonal arc is a semicircle centered on the boundary or a vertical line. These are the arcs of circles or lines that meet the boundary at right angles.

**Problem.** Each shortest path between two points of the Poincaré half-plane is a segment of an orthogonal arc.

**How the definition helps.** An isometry that moves one endpoint of an orthogonal arc to ∞ turns the arc into a vertical line (our own). Real fractional linear maps with positive determinant preserve lengths and angles, so they reduce the claim to a vertical segment (our own). On a vertical line the segment is the unique shortest path, because every path costs at least the change in log height. Through two distinct points there is exactly one orthogonal arc, which finishes the proof (our own).

**Wikipedia:** [Poincaré half-plane model](https://en.wikipedia.org/wiki/Poincar%C3%A9_half-plane_model). It says: “Euclidean half-circles whose origin is on the x-axis”

**Sources:** none listed.

### Proper spherical triangles keep sides and angles below π for polar duality

**Remember:** A proper spherical triangle has vertices not on one great circle, shorter-arc sides, and angles &lt; π; its polar triangle takes each side's pole on the opposite vertex's side.

*Rules out counterexamples. Confidence: medium.* MSC 51M09 (Elementary problems in hyperbolic and elliptic geometries), 51M10. arXiv math.MG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** On the unit sphere, a proper triangle has three vertices not on one great circle and sides that are the shorter great-circle arcs between them. Its interior angles are below π. Its polar triangle has as vertices the poles of the three side circles, each on the same side as the opposite vertex.

**Problem.** A proper spherical triangle with sides a, b, c and opposite angles A, B, C has perimeter below 2π and angle sum strictly between π and 3π. Its polar triangle is proper, with angles π − a, π − b, π − c and opposite sides π − A, π − B, π − C.

**How the definition helps.** The convention picks one triangle from the regions that three great circles cut out; for it the bounds hold, and its polar is again proper. So each identity for proper triangles gives a dual one by replacing A with π − a and a with π − A. Without the convention, the same three points bound triangles with a side longer than π, and the formulas need case changes (our own point).

**Wikipedia:** [Spherical trigonometry](https://en.wikipedia.org/wiki/Spherical_trigonometry). It says: “By convention, the sides of proper spherical triangles are less than π radians”

**Sources:**

- [I. Todhunter, Spherical Trigonometry, for the Use of Colleges and Schools, Macmillan (1878 edition)](https://archive.org/details/sphericaltrigon06todhgoog)

### Scaling every direction equally preserves angles in the Poincaré disk

**Remember:** The Poincaré disk scales every tangent vector at z equally by 2/(1 − \|z\|²) times its Euclidean length.

*True by definition.* MSC 51M09 (Elementary problems in hyperbolic and elliptic geometries). arXiv math.MG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Poincaré disk measures a tangent vector at z by its Euclidean length times 2/(1 − \|z\|²). The factor is the same in every direction at z.

**Problem.** Two smooth curves meeting with nonzero tangent vectors in the Poincaré disk have the same hyperbolic and Euclidean angle.

**How the definition helps.** The hyperbolic inner product at z is the Euclidean one times a positive number, and that number cancels in the cosine formula for angles (our own). The work lies in proving that this disk models the hyperbolic plane (our own).

**Wikipedia:** [Beltrami–Klein model](https://en.wikipedia.org/wiki/Beltrami%E2%80%93Klein_model). It says: “This is in contrast to the Poincaré disk model, which is conformal.”

**Sources:** none listed.

### The disk boundary gives exactly two limiting parallels

**Remember:** In the Klein model, ideal points are the boundary ends of open-chord lines, and two distinct lines are limiting parallel when they share an ideal endpoint.

*True by definition.* MSC 51M09 (Elementary problems in hyperbolic and elliptic geometries). arXiv math.MG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In the Klein model, a line is an open chord of a disk, and its two boundary endpoints are ideal points. Two distinct lines are limiting parallel when they share an ideal endpoint.

**Problem.** Through a point off a hyperbolic line there are exactly two lines limiting parallel to it.

**How the definition helps.** A limiting parallel through the point must end at one of the line’s two endpoints, and joining the point to each endpoint gives exactly one chord (our own). The two chords are distinct because the point is off the line (our own). The work is checking that the chord model matches the intrinsic notion of limiting parallels (our own).

**Wikipedia:** [Beltrami–Klein model](https://en.wikipedia.org/wiki/Beltrami%E2%80%93Klein_model). It says: “Chords that meet on the boundary circle are limiting parallel lines.”

**Sources:** none listed.

### The half-plane length rule makes vertical segments shortest

**Remember:** The hyperbolic length of a piecewise smooth path in the upper half-plane y &gt; 0 is ∫\|dz\|/y, its Euclidean arc length divided by height.

*True by definition.* MSC 51M09 (Elementary problems in hyperbolic and elliptic geometries). arXiv math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The hyperbolic length of a piecewise smooth path in the upper half-plane y &gt; 0 is the integral ∫\|dz\|/y. This is the integral of its Euclidean arc length divided by its height.

**Problem.** Between two points on a vertical line, the vertical segment is the unique shortest path, up to its parametrization. Its length is the absolute difference of the logarithms of their heights.

**How the definition helps.** The bound \|dz\| ≥ \|dy\| makes each path at least as long as the absolute change of ln y between its ends (our own). The vertical segment attains this bound. Equality forces a constant horizontal coordinate and monotone height, which gives uniqueness.

**Wikipedia:** [Poincaré half-plane model](https://en.wikipedia.org/wiki/Poincar%C3%A9_half-plane_model). It says: “straight Euclidean vertical rays”

**Sources:** none listed.

### Identifying antipodal points makes two points determine one line

**Remember:** The elliptic plane identifies antipodal points on a sphere as points and takes great circles as lines.

*Makes the theorem clean to state or prove.* MSC 51M10 (Hyperbolic and elliptic geometries (general) and generalizations), 51M09. arXiv math.MG. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The elliptic plane is the sphere with each pair of antipodal (opposite) points glued into one point, and its lines are the great circles. Equivalently, its points are the lines through the sphere’s centre and its lines are the planes through the centre.

**Problem.** In the elliptic plane, any two distinct points lie on exactly one line, and any two distinct lines meet in exactly one point.

**How the definition helps.** Two distinct lines through the centre span exactly one plane, and two distinct planes through the centre meet in exactly one line (our own explanation). These are the two incidence statements.

**Wikipedia:** [Elliptic geometry](https://en.wikipedia.org/wiki/Elliptic_geometry). It says: “For example, the first and fourth of Euclid's postulates, that there is a unique line between any two points and that all right angles are equal, hold in elliptic geometry.”

**Sources:** none listed.

### Archimedean solids need vertex-transitive symmetry to number thirteen

**Remember:** An Archimedean solid is a vertex-transitive convex polyhedron with regular faces, excluding Platonic solids, prisms, and antiprisms.

*Rules out counterexamples.* MSC 51M20 (Polyhedra and polytopes; regular figures, division of spaces), 52B15. arXiv math.MG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An Archimedean solid is a convex polyhedron with regular faces whose symmetries carry any vertex to any other vertex. The Platonic solids, the prisms and the antiprisms are left out. The same arrangement of faces at every vertex is not enough.

**Problem.** Up to similarity, there are exactly thirteen Archimedean solids.

**How the definition helps.** The symmetry condition removes the elongated square gyrobicupola. It has one triangle and three squares at every vertex, but its symmetries do not carry every vertex to every other. With only the local condition, it would be a fourteenth solid.

**Wikipedia:** [Archimedean solid](https://en.wikipedia.org/wiki/Archimedean_solid), [Elongated square gyrobicupola](https://en.wikipedia.org/wiki/Elongated_square_gyrobicupola). It says: “If only thirteen polyhedra are to be listed, the definition must use global symmetries of the polyhedron rather than local neighborhoods.”

**Sources:**

- [B. Grünbaum, An enduring error, Elemente der Mathematik 64 (2009) 89–101](https://doi.org/10.4171/EM/120)

### The Schläfli symbol {p, q, r} turns the regular polytopes of dimension 4 into an angle count with six solutions

**Remember:** The Schläfli symbol {p, q, r} builds a regular 4-polytope recursively: regular p-gons {p}, q per vertex in cell {p, q}, and r cells per edge.

*Makes the theorem clean to state or prove.* MSC 51M20 (Polyhedra and polytopes; regular figures, division of spaces), 52B15, 52B11. arXiv math.MG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Schläfli symbol is defined one dimension at a time. {p} is the regular polygon with p sides. {p, q} is the regular polyhedron whose faces are {p}, with q of them at each vertex; the cube is {4, 3}. {p, q, r} is the regular polytope of dimension 4 whose 3-dimensional faces, called cells, are {p, q}, with r of them around each edge; the cube of dimension 4 is {4, 3, 3}.

**Problem.** Schläfli's theorem: there are exactly six convex regular polytopes of dimension 4, with the symbols {3, 3, 3}, {4, 3, 3}, {3, 3, 4}, {3, 4, 3}, {5, 3, 3} and {3, 3, 5}. A symbol {p, q, r} can occur only if r times the dihedral angle of {p, q} (the angle between two faces at an edge) is less than 2π, that is, if sin(π/p) sin(π/r) &gt; cos(π/q).

**How the definition helps.** The symbol turns the question into arithmetic (our own calculation). The r cells around an edge must leave a gap to fold into the fourth dimension, as the q faces at a vertex of a polyhedron do. The dihedral angles of the tetrahedron, cube, octahedron, dodecahedron and icosahedron are about 70.5°, 90°, 109.5°, 116.6° and 138.2°. So r is 3, 4 or 5 for the tetrahedron, only 3 for the other three, and impossible for the icosahedron: six symbols. Four cubes fill exactly 2π and tile space as {4, 3, 4}. The work is to build each polytope, above all {3, 4, 3}, {5, 3, 3} and {3, 3, 5}, with 24, 120 and 600 cells. Schläfli found them in 1850–1852, and his book appeared in 1901.

**Wikipedia:** [Schläfli symbol](https://en.wikipedia.org/wiki/Schl%C3%A4fli_symbol), [Regular 4-polytope](https://en.wikipedia.org/wiki/Regular_4-polytope). It says: “A regular 4-dimensional polytope, with r {p,q} regular polyhedral cells around each edge is represented by {p,q,r}.”

**Sources:**

- [L. Schläfli, Theorie der vielfachen Kontinuität, Birkhäuser, Basel, 1901 (written 1850–1852)](https://doi.org/10.1007/978-3-0348-5118-3)

### Affine combination operations make barycentres independent of an origin

**Remember:** An affine space over a field is a nonempty set with unit-sum weighted combination maps Cᵣ where unit weight picks one point and nested combinations multiply weights.

*True by definition.* MSC 51N10 (Affine analytic geometry), 08B99. arXiv math.MG, math.CT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An affine space over a field is a nonempty set with an operation Cᵣ for each finite list r of weights that sum to 1. The operation Cᵣ sends a list of points, one per weight, to one point, their weighted combination. Weight 1 at one place and 0 elsewhere returns that point, and a combination of combinations is one combination with the weights multiplied out.

**Problem.** For any finite list of points and weights summing to 1, their weighted combination, or barycentre, is unique and needs no choice of origin.

**How the definition helps.** The barycentre is the value of the operation for the given weights, so no origin appears. In the definition by translations, o + ∑λᵢ(pᵢ − o) does not depend on o because the weights sum to 1 (our own comparison). The work in this definition is recovering the vector space of translations from the rules.

**nLab:** [affine space](https://ncatlab.org/nlab/show/affine+space). It says: “An affine space over the field k is an inhabited set A together with, for every natural number n ≥ 0 and every (n+1)-tuple (r₀,…,rₙ) of elements of k such that r₀ + ⋯ + rₙ = 1, a function”

**Paper or page:** [Barycenter Exists and is Well Defined](https://proofwiki.org/wiki/Barycenter_Exists_and_is_Well_Defined). It says: “Then the barycentre of p₁, …, pₙ with weights λ₁, …, λₙ exists and is unique.”

**Sources:** none listed.

### Affine spaces as level sets give unique linear extensions

**Remember:** An affine space is the value-1 level set of a linear map onto k, and an affine map restricts a linear map preserving that value.

*True by definition.* MSC 51N10 (Affine analytic geometry), 15A04. arXiv math.MG, math.CT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** An affine space is the level set where a linear map from a vector space onto its field k equals 1. An affine map is the restriction of a linear map that preserves the value in k. The affine space kⁿ is the slice t = 1 of kⁿ⁺¹, where t is the last coordinate.

**Problem.** Every affine map from kⁿ to kᵐ extends uniquely to a linear map from kⁿ⁺¹ to kᵐ⁺¹ that preserves the last coordinate. Composition then uses ordinary matrix multiplication.

**How the definition helps.** The map (x, t) ↦ (Ax + tb, t) is linear, preserves the last coordinate and agrees with x ↦ Ax + b on t = 1 (our own). The slice t = 1 spans kⁿ⁺¹, so its values determine the extension. Composition of affine maps then becomes composition of linear maps, that is, matrix multiplication.

**nLab:** [affine space](https://ncatlab.org/nlab/show/affine+space). It says: “Note that this definition embeds the category Aff of (inhabited) affine spaces fully-faithfully in the slice category Vect/k.”

**Sources:** none listed.

### Ellipses as affine circle images align parallel chord midpoints

**Remember:** An ellipse is the image of the unit circle under an invertible affine map x ↦ Ax + b.

*True by definition.* MSC 51N10 (Affine analytic geometry), 51M04. arXiv math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** An ellipse is the image of the unit circle under an invertible affine map x ↦ Ax + b. Such maps preserve midpoints, lines and parallel directions.

**Problem.** The midpoints of all parallel chords in a given direction in an ellipse lie on a line through its centre.

**How the definition helps.** Affine maps preserve midpoints, lines and parallelism, so the circle result transfers to the ellipse. On a circle, reflection in the diameter perpendicular to the chords swaps the two ends of each chord, so their midpoints lie on that diameter. The harder step is showing that affine images of the circle are exactly the ellipses of the two-focus definition (our own comparison).

**Wikipedia:** [Ellipse](https://en.wikipedia.org/wiki/Ellipse). It says: “The midpoints of parallel chords lie on a diameter.”

**Paper or page:** [Locus of Midpoints of Parallel Chords of Central Conic passes through Center](https://proofwiki.org/wiki/Locus_of_Midpoints_of_Parallel_Chords_of_Central_Conic_passes_through_Center). It says: “Let 𝒟 be the locus of the midpoints of a system of parallel chords of 𝒦. Then 𝒟 passes through the center of 𝒦.”

**Sources:** none listed.

### Ellipses as affine circle images give tangent parallelograms equal areas

**Remember:** An ellipse of semi-axes a, b is a rigid motion of (x, y) ↦ (ax, by) on the unit circle, with conjugate diameters each bisecting chords parallel to the other.

*True by definition.* MSC 51N10 (Affine analytic geometry), 51M25. arXiv math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** An ellipse with semi-axes a and b is the image of the unit circle under the stretch (x,y) ↦ (ax,by), up to a rigid motion. Two diameters are conjugate when each bisects the chords parallel to the other.

**Problem.** The four tangents at the ends of any two conjugate diameters of an ellipse bound a parallelogram of area 4ab. Here a and b are the semi-axis lengths.

**How the definition helps.** The stretch multiplies all areas by ab (our own calculation). It preserves tangents, midpoints and parallelism, so conjugate diameters are the images of perpendicular diameters of the circle (our own). Their four tangents bound a square of area 4, which becomes a parallelogram of area 4ab.

**Wikipedia:** [Ellipse](https://en.wikipedia.org/wiki/Ellipse). It says: “The parallelogram of tangents adjacent to the given conjugate diameters has the Area₁₂ = 4ab.”

**Sources:** none listed.

### Three noncollinear points determine an affine transformation

**Remember:** An affine transformation of ℝ² is x ↦ Mx + b with M invertible linear, and an affine frame is three ordered noncollinear points.

*Rules out counterexamples.* MSC 51N10 (Affine analytic geometry). arXiv math.MG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An affine transformation of the real plane is a map x ↦ Mx + b with M an invertible linear map. An affine frame is an ordered triple of noncollinear points, so the two differences from its first point form a basis.

**Problem.** Exactly one affine transformation sends any given affine frame to any other affine frame.

**How the definition helps.** The first point fixes the translation and the two differences fix M on a basis, so the map exists and is unique (our own). If the points were collinear, every map (x, y) ↦ (x, ky) with k ≠ 0 would fix three points on the horizontal axis (our own).

**Wikipedia:** [Affine transformation](https://en.wikipedia.org/wiki/Affine_transformation). It says: “the composition of a linear transformation of X (viewed as a vector space) and a translation of X.”

**Sources:** none listed.

### A basis and its sum determine a projective map

**Remember:** In the real projective plane, an invertible linear map induces a projective map, and a projective frame is three basis-vector points followed by their sum.

*True by definition.* MSC 51N15 (Projective analytic geometry), 51A05. arXiv math.MG. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In the real projective plane, a point is a nonzero vector up to scaling, and an invertible linear map induces a projective map. An ordered projective frame is the points of three basis vectors followed by the point of their sum. The sum fixes the relative scales of the three basis vectors.

**Problem.** Exactly one projective map takes one ordered frame to another. Equivalently, two ordered sets of four points with no three collinear determine one such map.

**How the definition helps.** The linear map sending one basis to the other also sends sum to sum, which gives existence (our own). A map fixing the three basis points can rescale each basis vector, but fixing their sum forces one common scale, which fixes every point. For four points with no three collinear, the fourth has three nonzero coefficients, which can be absorbed into the basis vectors (our own).

**nLab:** [projective frame](https://ncatlab.org/nlab/show/projective+frame). It says: “and such that p₀ = p(e₁+…+eₙ₊₁).”

**Sources:** none listed.

### An invertible conic matrix gives each point one tangent

**Remember:** A nondegenerate real projective conic is pᵀQp = 0 for invertible symmetric Q, and its tangent at p meets the restricted equation with a double root.

*Rules out counterexamples.* MSC 51N15 (Projective analytic geometry), 51N35. arXiv math.MG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A real projective conic is pᵀQp = 0 in homogeneous coordinates with Q symmetric, and it is nondegenerate when Q is invertible. A tangent at a conic point p is a line through p on which the restricted equation has a double root at p.

**Problem.** Every point p of a nondegenerate real projective conic has just one tangent, given by pᵀQx = 0.

**How the definition helps.** On the line through p in direction v, the equation becomes 2t·pᵀQv + t²·vᵀQv = 0, so t = 0 is a double root exactly when pᵀQv = 0, and the equation is not identically zero since a nondegenerate conic contains no line (our own). Invertibility makes Qp nonzero, so pᵀQx = 0 is exactly one line. For the degenerate conic xy = 0, every line through the crossing point gives a double root there (our own).

**nLab:** [conic section](https://ncatlab.org/nlab/show/conic+section). It says: “the projective dual of p on C is its tangent line”

**Sources:** none listed.

### In the projective plane, ellipse, parabola and hyperbola are one curve

**Remember:** A real nondegenerate conic is a nonempty set of projective points \[x\] satisfying xᵀQx = 0 for an invertible symmetric real matrix Q.

*Makes the theorem clean to state or prove.* MSC 51N15 (Projective analytic geometry), 14H50. arXiv math.MG, math.AG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A real nondegenerate conic is a nonempty set of projective points \[x\] with xᵀQx = 0, for an invertible symmetric real matrix Q.

**Problem.** A projective transformation carries any nondegenerate conic in the real projective plane to any other. Once a line at infinity is chosen, the conic is an ellipse, parabola or hyperbola as it misses, touches or crosses that line.

**How the definition helps.** Because the conic is nonempty, Q has two eigenvalues of one sign and one of the other (our own). Sylvester’s law of inertia then brings Q, up to sign, to diag(1, 1, −1), so a projective map carries any of these conics to any other. The affine type then depends only on whether the conic misses, touches or crosses the chosen line at infinity (our own explanation).

**Wikipedia:** [Conic section](https://en.wikipedia.org/wiki/Conic_section). It says: “By extending the Euclidean plane to include a line at infinity, obtaining a projective plane, the apparent difference vanishes”

**Sources:** none listed.

### Preserving the line at infinity characterizes affine transformations

**Remember:** A projective transformation is an invertible 3×3 matrix on scaled triples \[x:y:z\], separating affine points \[x:y:1\] from the line at infinity \[x:y:0\].

*True by definition.* MSC 51N15 (Projective analytic geometry), 51N10. arXiv math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Real projective points are nonzero triples up to scaling; the affine plane is the points \[x:y:1\] and the line at infinity is the points \[x:y:0\]. A projective transformation is given by an invertible 3 × 3 matrix.

**Problem.** A real projective transformation preserves the line at infinity exactly when it restricts to an invertible affine map on the remaining points. Every invertible affine map arises this way.

**How the definition helps.** A matrix preserves the line at infinity exactly when its last row is (0, 0, c) with c ≠ 0 (our own). Dividing by c, it sends \[x:y:1\] to \[Ax + b : 1\], an invertible affine map (our own). Conversely, the block matrix with rows (A \| b) and (0 0 1) extends any invertible affine map (our own).

**Wikipedia:** [Affine transformation](https://en.wikipedia.org/wiki/Affine_transformation). It says: “the projective transformations of that projective space that leave the hyperplane at infinity invariant”

**Sources:** none listed.

### Projective lines defined by subspaces always meet in a plane

**Remember:** In the projective plane over a field k, points are 1-dimensional subspaces of k³, lines are 2-dimensional subspaces, and incidence is containment.

*True by definition.* MSC 51N15 (Projective analytic geometry), 51A05. arXiv math.MG, math.AG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In the projective plane over a field k, points are the one-dimensional subspaces of k³ and lines are the two-dimensional subspaces, and a point lies on a line when it is contained in it.

**Problem.** Any two distinct lines of a projective plane over a field meet in exactly one point.

**How the definition helps.** Two distinct two-dimensional subspaces span k³, so by the dimension formula their intersection has dimension 2 + 2 − 3 = 1 (our own proof). That intersection is exactly one projective point.

**Wikipedia:** [Projective space](https://en.wikipedia.org/wiki/Projective_space). It says: “For example, in affine geometry, two distinct lines in a plane intersect in at most one point, while, in projective geometry, they intersect in exactly one point.”

**Sources:** none listed.

### Symmetric matrix polars make La Hire’s theorem a symmetry

**Remember:** For a real projective conic xᵀMx = 0 with invertible symmetric M, the polar of \[p\] is the line of points \[x\] satisfying pᵀMx = 0.

*True by definition.* MSC 51N15 (Projective analytic geometry), 51A50. arXiv math.MG, math.AG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Represent each real projective point by a nonzero vector up to scaling. For a conic xᵀMx = 0 with M symmetric and invertible, the polar of \[p\] is the line of points \[x\] with pᵀMx = 0.

**Problem.** La Hire’s theorem says that P lies on the polar of Q exactly when Q lies on the polar of P.

**How the definition helps.** The two incidences say qᵀMp = 0 and pᵀMq = 0, which are the same equation because M is symmetric (our own proof). The work is matching this polar with the tangent construction: the tangent at a conic point t is tᵀMx = 0, so it passes through p exactly when t lies on the polar of p.

**Wikipedia:** [Pole and polar](https://en.wikipedia.org/wiki/Pole_and_polar). It says: “If a point P lies on the polar of a point Q, then Q lies on the polar of P. (La Hire's theorem)”

**Paper or page:** [Reciprocal Property of Pole and Polar](https://proofwiki.org/wiki/Reciprocal_Property_of_Pole_and_Polar). It says: “if P lies on the polar of Q, then Q lies on the polar of P”

**Sources:** none listed.

### The cross-ratio classifies four points on a projective line

**Remember:** The cross-ratio of four distinct points on a real projective line is where the fourth lands after the unique projective map sends the first three to ∞, 0, 1.

*True by definition.* MSC 51N15 (Projective analytic geometry). arXiv math.MG. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** On a real projective line, send the first three of four distinct points to ∞, 0 and 1 by the unique projective map that does so. The cross-ratio is the point where the fourth lands.

**Problem.** Two ordered quadruples of distinct points have equal cross-ratios exactly when a projective map matches them point for point.

**How the definition helps.** If two quadruples have the same cross-ratio, the first normalizing map followed by the inverse of the second matches them point for point (our own). Conversely, if a projective map M matches them, the second normalizing map composed with M normalizes the first quadruple, so by uniqueness both fourth points land at the same place. The work lies in proving that the three-point map exists and is unique (our own).

**Wikipedia:** [Projective frame](https://en.wikipedia.org/wiki/Projective_frame). It says: “In the case of a projective line, a frame consists of three distinct points.”

**Sources:** none listed.

### The inverse conic matrix describes all its tangents

**Remember:** In the dual projective plane, each point is a projective line ℓᵀx = 0 represented by its coefficient vector ℓ up to nonzero scaling.

*Makes the theorem clean to state or prove.* MSC 51N15 (Projective analytic geometry), 51N35. arXiv math.MG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The dual projective plane has the lines of the projective plane as its points. The line ℓᵀx = 0 is the point represented by its coefficient vector ℓ, up to a nonzero scalar.

**Problem.** For a real conic pᵀQp = 0 with Q symmetric and invertible, its tangent lines form the dual conic ℓᵀQ⁻¹ℓ = 0.

**How the definition helps.** The tangent at a point p of the conic has coefficient vector ℓ = Qp (our own). Then p = Q⁻¹ℓ, and pᵀQp = 0 becomes ℓᵀQ⁻¹ℓ = 0 (our own). Conversely, each solution ℓ gives the conic point Q⁻¹ℓ, whose tangent has coefficients ℓ. The tangent formula comes from expanding the quadratic along a line through p (our own).

**Wikipedia:** [Conic section](https://en.wikipedia.org/wiki/Conic_section). It says: “Such an envelope is called a line conic (or dual conic).”

**Sources:** none listed.

### The tangent completes projection from a point on a conic

**Remember:** Projection from a point P on a nondegenerate real projective conic maps each other point Q to line PQ and maps P to its twice-meeting tangent.

*Makes the theorem clean to state or prove.* MSC 51N15 (Projective analytic geometry). arXiv math.MG. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Projection from a point P of a nondegenerate real projective conic sends each other conic point Q to the line PQ. It sends P itself to the tangent at P, the line that meets the conic at P twice.

**Problem.** Projection from P is a bijection from the conic to the set of lines through P.

**How the definition helps.** Each line through P meets the conic in one further point, counted as P itself for the tangent, so the map is a bijection (our own). On such a line the conic’s equation is a quadratic with the known root P, not identically zero because a nondegenerate conic contains no line, so it has exactly one other root (our own). Without the tangent, the projection would miss one line (our own).

**nLab:** [conic section](https://ncatlab.org/nlab/show/conic+section). It says: “the unique line L(p, q) incident to p and q intersects L in exactly one point”

**Sources:** none listed.

### When do the three diagonal points lie on one line?

**Remember:** For four projective points with no three collinear, each of the three splits into two pairs gives a diagonal point where the two pair-lines meet.

*True by definition.* MSC 51N15 (Projective analytic geometry), 51A05. arXiv math.MG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Take four points in a projective plane over a field, no three on a line, and split them into two pairs. The diagonal point of the split is where the line joining one pair meets the line joining the other. The three splits give three diagonal points.

**Problem.** The three diagonal points lie on one line exactly when 1 + 1 = 0 in the field.

**How the definition helps.** A projective transformation moves any four points with no three on a line to (1,0,0), (0,1,0), (0,0,1) and (1,1,1) (our own). The three diagonal points are then (1,1,0), (1,0,1) and (0,1,1) (our own). They lie on one line exactly when their determinant vanishes, and that determinant is −2 (our own). So collinearity happens exactly when 2 = 0, as in the seven-point Fano plane.

**nLab:** [projective plane](https://ncatlab.org/nlab/show/projective+plane). It says: “It satisfies Fano's axiom iff the characteristic of F is ≠ 2.”

**Sources:** none listed.

### Quadratic equations put any five points on a projective conic

**Remember:** A projective conic is the zero set of a nonzero homogeneous quadratic ax² + by² + cz² + dxy + exz + fyz, allowing degenerate cases.

*True by definition.* MSC 51N35 (Questions of classical algebraic geometry), 51N15, 14N05. arXiv math.MG, math.AG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A projective conic is the zero set of a nonzero homogeneous quadratic ax² + by² + cz² + dxy + exz + fyz, so it has six coefficients up to scale. Degenerate conics, such as pairs of lines, are allowed.

**Problem.** Any five distinct points of the real projective plane lie on a conic. When no three are collinear, the conic is unique and nondegenerate.

**How the definition helps.** Each point on the conic gives one linear equation in the six coefficients, so five points leave a nonzero solution (our own). When no three points are collinear, for each point a pair of lines through the other four misses it. So the five conditions are independent, and the conic is unique up to scale. A degenerate real conic lies in at most two lines, which cannot hold five points with no three collinear.

**Wikipedia:** [Five points determine a conic](https://en.wikipedia.org/wiki/Five_points_determine_a_conic). It says: “Indeed, given any five points there is a conic passing through them, but if three of the points are collinear the conic will be degenerate (reducible, because it contains a line), and may not be unique”

**Sources:** none listed.

### Holomorphicity excludes projective field twists

**Remember:** A holomorphic collineation of complex projective space is a locally complex-differentiable bijection preserving lines; a homography comes from an invertible complex-linear map.

*Rules out counterexamples.* MSC 51A10 (Homomorphism, automorphism and dualities in linear incidence geometry). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A holomorphic collineation of complex projective space is a bijection that sends lines to lines and is complex differentiable in local coordinates. A homography is a map induced by an invertible complex-linear map.

**Problem.** Every holomorphic collineation of complex projective space of dimension at least two is a homography.

**How the definition helps.** The fundamental theorem of projective geometry writes a collineation, in dimension at least two, as a homography composed with a field automorphism applied to each coordinate. Holomorphicity makes that automorphism a holomorphic function on a coordinate line that fixes the rationals, so the identity theorem makes it the identity (our own proof). Complex conjugation of coordinates is a collineation that is not a homography (our own).

**Wikipedia:** [Homography](https://en.wikipedia.org/wiki/Homography). It says: “the composition of an automorphic collineation and a homography”

**Sources:** none listed.

### Hermitian forms make Möbius maps preserve generalized circles

**Remember:** On the Riemann sphere of nonzero vectors w ∈ ℂ² up to scaling, a generalized circle is where w\*Hw = 0 for a Hermitian matrix H with det H &lt; 0.

*True by definition.* MSC 51B10 (Möbius geometries), 30C20. arXiv math.CV, math.MG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Write points of the Riemann sphere as nonzero vectors w in ℂ² up to scaling, on which Möbius maps act by invertible 2×2 matrices. A generalized circle is the set where w\*Hw = 0, for a Hermitian matrix H, one equal to its conjugate transpose H\*, with det H &lt; 0.

**Problem.** A Möbius map sends every generalized circle to a generalized circle.

**How the definition helps.** Substituting w = Gv, with G the inverse Möbius matrix, gives v\*(G\*HG)v = 0, and G\*HG is again Hermitian (our own calculation). Its determinant is \|det G\|² det H, so it stays negative. Completing the square shows that these zero sets are exactly the circles and the lines completed by ∞.

**Wikipedia:** [Generalised circle](https://en.wikipedia.org/wiki/Generalised_circle). It says: “apply the inverse of the Möbius transformation 𝔊 = ℌ⁻¹ to the vector z in the implicit equation”

**Sources:** none listed.

### Thickness excludes finite generalized pentagons

**Remember:** A thick generalized n-gon has incidence graph diameter n and shortest cycle 2n, with at least three lines on every point and at least three points on every line.

*Rules out counterexamples.* MSC 51E12 (Generalized quadrangles and generalized polygons in finite geometry). arXiv math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A generalized n-gon is a geometry of points and lines whose incidence graph has diameter n and shortest cycle length 2n. The incidence graph joins each point to the lines through it. The geometry is thick if every point lies on at least three lines and every line has at least three points.

**Problem.** A finite thick generalized n-gon can exist only for n equal to 2, 3, 4, 6 or 8.

**How the definition helps.** Thickness removes the ordinary n-gons, which are generalized n-gons for every n ≥ 3 with two lines on each point and two points on each line (our own example). For thick finite ones, the Feit–Higman theorem, an eigenvalue argument on the incidence graph, leaves only n = 2, 3, 4, 6 or 8.

**Wikipedia:** [Generalized polygon](https://en.wikipedia.org/wiki/Generalized_polygon). It says: “s ≥ 2, t ≥ 2 can exist only for the following values of n: 2, 3, 4, 6 or 8.”

**Sources:**

- [Walter Feit and Graham Higman, The nonexistence of certain generalized polygons (1964)](https://doi.org/10.1016/0021-8693(64)90028-6)

### Weyl distances measure shortest galleries

**Remember:** A Weyl distance δ(A,B) in a Coxeter group is 1 iff A = B; if δ(A,C) = s for generator s and w = δ(A,B), δ(C,B) is w or sw, with sw occurring for some C and for all C if longer.

*True by definition.* MSC 51E24 (Buildings and the geometry of diagrams). arXiv math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Weyl distance gives each pair of chambers A, B an element δ(A,B) of a Coxeter group W, which is 1 exactly when A = B. For a generator s, an s-neighbor C of A has δ(A,C) = s, and then δ(C,B) is w or sw, where w = δ(A,B). Some s-neighbor always gives sw, and every s-neighbor gives sw when sw has greater word length than w.

**Problem.** A gallery from A to B is a chain of chambers in which each step goes to an s-neighbor for some generator s. Its least possible length is the word length of δ(A,B), and each shortest generator word for δ(A,B) is realized by a gallery.

**How the definition helps.** One step changes the Weyl distance to B by at most one generator, so its word length changes by at most one (our own proof). So a gallery from A to B needs at least as many steps as the word length of δ(A,B) (our own proof). For a shortest word w = s₁⋯sₖ, the last rule gives an s₁-neighbor C with δ(C,B) = s₁w = s₂⋯sₖ. Repeating until the distance is 1 reaches B along a gallery of type s₁⋯sₖ.

**nLab:** [building](https://ncatlab.org/nlab/show/building). It says: “If in addition l<sub>S</sub>(sw) = l<sub>S</sub>(w) + 1, then δ(C, B) = sw.”

**Sources:**

- [Jacques Tits, Twin buildings and groups of Kac-Moody type (1992)](https://doi.org/10.1017/cbo9780511629259.023)

### Cone order makes maps nonexpansive

**Remember:** For a closed convex cone K with K ∩ −K = {0} and order v ≤ w when w − v ∈ K, the Hilbert distance of interior points v, w is log(M/m) for least M and greatest m with mw ≤ v ≤ Mw.

*True by definition.* MSC 51F30 (Lipschitz and coarse geometry of metric spaces). arXiv math.MG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let K be a closed convex cone with nonempty interior in a finite-dimensional real space, with K and −K meeting only at zero. Write v ≤ w when w − v ∈ K. The Hilbert distance of interior vectors v, w is log(M/m), for the least M and greatest m with mw ≤ v ≤ Mw.

**Problem.** A linear map that sends one such cone into another, and interior to interior, does not increase Hilbert distance.

**How the definition helps.** A linear map T with T(K) ⊆ K′ keeps every inequality, so mw ≤ v ≤ Mw gives mTw ≤ Tv ≤ MTw (our own proof). The best constants for Tv and Tw are therefore at least as tight, and log(M/m) can only shrink. The geometric work is identifying this formula with the cross-ratio distance on a bounded slice of the cone.

**Wikipedia:** [Hilbert metric](https://en.wikipedia.org/wiki/Hilbert_metric). It says: “M(v/w) = inf{λ : v ≤ₖ λw}, m(v/w) = sup{μ : μw ≤ₖ v}.”

**Sources:** none listed.

### Defining tight spans by minimal functions makes self-maps fixing X the identity

**Remember:** The tight span of a metric space (X, d) is the pointwise-minimal functions f on X satisfying f(x) + f(y) ≥ d(x, y), equipped with the supremum distance.

*True by definition. Confidence: medium.* MSC 51F30 (Lipschitz and coarse geometry of metric spaces), 54E35. arXiv math.MG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The tight span of a metric space (X,d) is the set of minimal functions f on X with f(x) + f(y) ≥ d(x,y) for all x, y. Minimal means that no value of f can be lowered without breaking an inequality. The tight span carries the supremum distance, and each x ∈ X embeds as the function d(x,·).

**Problem.** A short map, one that does not increase distances, from the tight span to itself that fixes each point of X is the identity.

**How the definition helps.** The distance from f to the embedded point x is f(x) (our own argument). So a short map that fixes X sends f to a function g in the tight span with g(x) ≤ f(x) for every x. Minimality of f forces g = f (our own).

**Wikipedia:** [Tight span](https://en.wikipedia.org/wiki/Tight_span). It says: “none of these distances can be reduced without violating the triangle inequality.”

**Sources:** none listed.

### Quasi-isometry lets a group be compared with the space it acts on

**Remember:** A quasi-isometry is a map f with d(x,y)/A − B ≤ d(f(x),f(y)) ≤ A·d(x,y) + B for some A ≥ 1, B ≥ 0 such that every target point lies within B of the image.

*Makes the theorem clean to state or prove.* MSC 51F30 (Lipschitz and coarse geometry of metric spaces), 20F65. arXiv math.MG, math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A quasi-isometry is a map f between metric spaces that keeps distances within a fixed factor A ≥ 1 and additive error B ≥ 0: d(x,y)/A − B ≤ d(f(x),f(y)) ≤ A·d(x,y) + B. Also every target point lies within B of the image.

**Problem.** Švarc–Milnor lemma: let G act by isometries on a proper geodesic space X, properly discontinuously and with compact quotient. Then G is finitely generated and quasi-isometric to X.

**How the definition helps.** Because only bounded errors are allowed, the orbit map g ↦ g·x₀ can match a word metric on G with distances in X (our own). Compact quotient puts every point of X within bounded distance of the orbit. The elements that move a large ball to meet itself form a finite set, because the action is properly discontinuous and X is proper (our own). They generate G, and cutting a geodesic into short pieces bounds word length by distance in X (our own).

**Wikipedia:** [Quasi-isometry](https://en.wikipedia.org/wiki/Quasi-isometry), [Hyperbolic group](https://en.wikipedia.org/wiki/Hyperbolic_group). It says: “More generally, the Švarc–Milnor lemma states that if a group G acts properly discontinuously with compact quotient on a proper geodesic space X then G is quasi-isometric to X (meaning that any Cayley graph for G is).”

**Sources:**

- [J. Milnor, A note on curvature and fundamental group, Journal of Differential Geometry 2 (1968) 1–7](https://doi.org/10.4310/jdg/1214501132)

### Flat comparisons force inner products

**Remember:** A geodesic space is CAT(0) when any two points on a geodesic triangle are no farther apart than matching points on a Euclidean triangle with the same side lengths.

*Makes the theorem clean to state or prove.* MSC 51F99 (Metric geometry). arXiv math.MG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A geodesic metric space is CAT(0) if its triangles are no fatter than Euclidean ones. For any two points on the sides of a geodesic triangle, their distance is at most that between the matching points of a Euclidean triangle with the same side lengths.

**Problem.** If a real normed vector space with its norm distance is CAT(0), its norm comes from an inner product.

**How the definition helps.** Comparing the midpoint of \[x, y\] with the vertex 0 gives ‖x+y‖² + ‖x−y‖² ≤ 2‖x‖² + 2‖y‖² (our own proof). Applying this to x+y and x−y gives the reverse inequality. The resulting parallelogram law gives an inner product by the Jordan–von Neumann theorem.

**Wikipedia:** [CAT(k) space](https://en.wikipedia.org/wiki/CAT%28k%29_space). It says: “if a real normed vector space is a CAT(k) space for some real k, then it is an inner product space.”

**Sources:**

- [P. Jordan and J. von Neumann, On Inner Products in Linear, Metric Spaces (1935)](https://doi.org/10.2307/1968653)

### Hyperconvexity aligns Čech and Rips

**Remember:** A space is hyperconvex when closed balls B(xᵢ,rᵢ) with d(xᵢ,xⱼ) ≤ rᵢ + rⱼ always share a point, matching Rips faces of pairwise distance ≤ r with Čech faces where r/2-balls meet.

*Rules out counterexamples.* MSC 51F99 (Metric geometry). arXiv math.MG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A metric space is hyperconvex if the closed balls B(xᵢ,rᵢ) of any family share a point whenever d(xᵢ,xⱼ) ≤ rᵢ + rⱼ for every pair. At scale r, sites span a Rips face if their pairwise distances are at most r. They span a Čech face if their closed balls of radius r/2 share a point.

**Problem.** At every scale r ≥ 0, any finite set of sites in a hyperconvex space has identical Rips and Čech complexes.

**How the definition helps.** For a Rips face the balls of radius r/2 satisfy the pairwise condition, so hyperconvexity gives a common point and a Čech face. Conversely, a common point lies within r/2 of each site, so the triangle inequality bounds pairwise distances by r (our own). In the Euclidean plane an equilateral triangle of side r &gt; 0 spans a Rips face but no Čech face.

**Paper or page:** [Geometry of Data](https://arxiv.org/abs/2203.07208v1). It says: “In a hyperconvex space, all simplices that are filled in the Vietoris-Rips complex are also filled in the Čech complex.”

**Sources:**

- [Geometry of Data, Lemma 5.1](https://arxiv.org/abs/2203.07208v1)
- [N. Aronszajn and P. Panitchpakdi, Extension of uniformly continuous transformations and hyperconvex metric spaces (1956)](https://doi.org/10.2140/pjm.1956.6.405)

### Local compactness saves shortest paths

**Remember:** A locally compact length space is a metric space where each point has a compact neighborhood and every distance is the infimum of connecting path lengths.

*Rules out counterexamples.* MSC 51F99 (Metric geometry). arXiv math.MG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A length space is a metric space in which the distance between two points is the infimum of the lengths of paths joining them. It is locally compact if each point has a compact neighborhood.

**Problem.** Every pair of points in a complete, locally compact length space has a shortest path.

**How the definition helps.** Completeness and local compactness make closed balls compact, by the metric Hopf–Rinow theorem. Nearly shortest paths between two points stay in a compact closed ball, so by Arzelà–Ascoli a subsequence converges to a path of minimal length (our own explanation). Without local compactness, join two points by edges of lengths 1 + 1/n for every n ≥ 1 (our own example). This space is complete and the points are at distance 1, but every joining path is longer.

**Paper or page:** [A Gentle Introduction to CAT(0) Spaces](https://arxiv.org/abs/2406.09883v1). It says: “If (X,d) is complete and locally compact, then”

**Sources:** none listed.

### Simple connectedness excludes flat cylinders

**Remember:** A locally CAT(0) space has geodesic triangles no fatter than Euclidean ones in a neighborhood of each point, and is simply connected when path connected with every loop contractible.

*Rules out counterexamples.* MSC 51F99 (Metric geometry). arXiv math.MG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A CAT(0) space is a geodesic space whose triangles are no fatter than Euclidean triangles with the same side lengths. A space is locally CAT(0) if this comparison holds in a neighborhood of each point. It is simply connected if it is path connected and every loop contracts to a point.

**Problem.** A complete, simply connected, locally CAT(0) length space is CAT(0) everywhere.

**How the definition helps.** Simple connectedness makes the space its own universal cover, which is CAT(0) by the metric Cartan–Hadamard theorem. A flat cylinder is locally CAT(0) but opposite points on a circular cross section have two shortest paths (our own example). CAT(0) spaces have unique shortest paths, so the cylinder is not CAT(0).

**Paper or page:** [A Gentle Introduction to CAT(0) Spaces](https://arxiv.org/abs/2406.09883v1). It says: “then (X̃,d̃) is a (globally) CAT(0) space.”

**Sources:** none listed.

### Correspondences control diameters

**Remember:** The Gromov–Hausdorff distance of compact spaces is half the infimal distortion sup \|d(x,x′) − d(y,y′)\| over correspondences matching every point of each space with the other.

*True by definition.* MSC 51K05 (General theory of distance geometry). arXiv math.MG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A correspondence between compact metric spaces X and Y pairs every point of each space with at least one point of the other. Its distortion is the supremum of \|d(x,x′) − d(y,y′)\| over paired couples (x,y) and (x′,y′). The Gromov–Hausdorff distance is half the infimum of distortions.

**Problem.** The diameters of two nonempty compact metric spaces differ by at most twice their Gromov–Hausdorff distance.

**How the definition helps.** Each distance in one space is paired with a distance in the other that differs by at most the distortion, so the diameters differ by at most the distortion (our own proof). Taking the infimum over correspondences gives twice the Gromov–Hausdorff distance. This uses the standard fact that the correspondence formula agrees with the definition by embeddings.

**Paper or page:** [Lectures on Hausdorff and Gromov-Hausdorff Distance Geometry](https://arxiv.org/abs/2012.00756v1). It says: “in fact, diam Xₖ → diam Y”

**Sources:** none listed.

### Uniform covers give convergent subsequences

**Remember:** A family of metric spaces is uniformly totally bounded if one diameter bound D and, for each ε &gt; 0, one cover count N(ε) of ε-balls hold across all members.

*Rules out counterexamples.* MSC 51K05 (General theory of distance geometry). arXiv math.MG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A family of metric spaces is uniformly totally bounded if two bounds hold for all members at once. Every diameter is at most one number D. For each ε &gt; 0, at most N(ε) balls of radius ε cover each member, where N(ε) does not depend on the member.

**Problem.** A uniformly totally bounded family of nonempty compact metric spaces has compact closure for Gromov–Hausdorff distance. This distance measures how far two compact metric spaces are from being isometric.

**How the definition helps.** The ball centers approximate every member within ε by at most N(ε) points, so the family is totally bounded for Gromov–Hausdorff distance (our own explanation). The space of compact metric spaces is complete for this distance, so the closure is compact, which is Gromov's compactness theorem. Without a uniform count, finite spaces with all distances one have bounded diameter but no convergent subsequence as their sizes grow (our own example).

**Paper or page:** [Lectures on Hausdorff and Gromov-Hausdorff Distance Geometry](https://arxiv.org/abs/2012.00756v1). It says: “There is a number D ≥ 0 and a function N : (0,∞) → ℕ such that for all X ∈ 𝒞 we have diam X ≤ D and cov(X,ε) ≤ N(ε).”

**Sources:** none listed.

### Stating geometry in first-order logic makes it decidable

**Remember:** Tarski's elementary Euclidean geometry is the first-order theory of points with only betweenness and equal distance, restricting continuity to first-order definable sets.

*Makes the theorem clean to state or prove.* MSC 51M05 (Euclidean geometries (general) and generalizations), 03C10, 03B25. arXiv math.LO, math.MG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Tarski's elementary Euclidean geometry is the first-order theory of points with only two basic relations, betweenness and equal distance. Its continuity axiom is a schema that speaks only about first-order definable sets (our own).

**Problem.** Tarski's elementary Euclidean geometry is consistent, complete and decidable. An algorithm decides, for every statement, whether it is provable or refutable.

**How the definition helps.** Coordinates turn each statement into a first-order statement about real closed fields, which quantifier elimination decides (our own explanation). The real plane is a model, which gives consistency. Tarski's coordinatization shows that every model is a plane over a real closed field, which gives completeness.

**Wikipedia:** [Tarski's axioms](https://en.wikipedia.org/wiki/Tarski%27s_axioms). It says: “Using his axiom system, Tarski was able to show that the first-order theory of Euclidean geometry is consistent, complete and decidable”

**Sources:**

- [A. Tarski and S. Givant, Tarski's system of geometry, Bulletin of Symbolic Logic 5 (1999) 175–214](https://doi.org/10.2307/421089)

### Defining distance by the Minkowski form makes Lorentz maps isometries

**Remember:** Hyperbolic space is the sheet B(x,x) = −1 with x₀ &gt; 0 for the Minkowski form B(u,v) = −u₀v₀ + u₁v₁ + ⋯ + uₙvₙ on ℝⁿ⁺¹, with distance d(u,v) = arcosh(−B(u,v)).

*True by definition.* MSC 51M10 (Hyperbolic and elliptic geometries (general) and generalizations), 22E43. arXiv math.MG, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Hyperbolic space is the sheet B(x,x) = −1 with x₀ &gt; 0, for the Minkowski form B(u,v) = −u₀v₀ + u₁v₁ + ⋯ + uₙvₙ on ℝⁿ⁺¹. Its distance is d(u,v) = arcosh(−B(u,v)), so it is computed from B alone.

**Problem.** Every linear map that preserves B and the chosen sheet preserves all hyperbolic distances on that sheet.

**How the definition helps.** A linear map that preserves B and the sheet preserves −B(u,v), and hence its arcosh. Defining distance by shortest paths would instead require proving this formula and identifying the metric as the one of curvature −1 (our own comparison).

**Wikipedia:** [Hyperboloid model](https://en.wikipedia.org/wiki/Hyperboloid_model). It says: “which acts on S⁺ by linear automorphisms and preserves the hyperbolic distance.”

**Sources:** none listed.

### Buekenhout's projective lines take the central collineations as given data

**Remember:** A Buekenhout projective line is a set ℓ equipped with a permutation group Λ(p,q) for each pair p, q, and is Desarguesian when each Λ(p,q) acts transitively off {p, q}.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 51A05 (General theory of linear incidence geometry and projective geometries), 51M35. arXiv math.MG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A projective line in Buekenhout's sense is a set ℓ with a given permutation group Λ(p,q) of ℓ for each pair of points p, q. It is Desarguesian if each Λ(p,q) is transitive on the points other than p and q.

**Problem.** Every Desarguesian projective line in Buekenhout's sense comes from a division ring. So it embeds in a Desarguesian projective plane.

**How the definition helps.** Because the symmetries are given as data, the Desarguesian condition is a transitivity statement on the line itself (our own explanation). Buekenhout's coordinatization theorem builds the division ring from these groups. The line over a division ring embeds in the projective plane over it.

**nLab:** [projective line](https://ncatlab.org/nlab/show/projective+line). It says: “Conversely, every Desarguesian projective line arises from a division ring in this way.”

**Sources:**

- [Francis Buekenhout, Foundations of one dimensional projective geometry based on perspectivities, Abh. Math. Sem. Univ. Hamburg 43 (1975) 21–29](https://doi.org/10.1007/BF02995931)

### Coarse amenability at infinity of box spaces characterizes coarsely amenable groups

**Remember:** Coarse amenability at infinity gives S &gt; 0 for R, ε &gt; 0 so L-bounded finite F outside K(L) carry probability measures μₓ supported within S of x with ‖μₓ − μᵧ‖₁ ≤ ε for d(x,y) ≤ R.

*Makes the theorem clean to state or prove.* MSC 51F30 (Lipschitz and coarse geometry of metric spaces), 20F69, 20E26. arXiv math.GR, math.MG. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** A space is coarsely amenable at infinity if for all R, ε &gt; 0 there is S &gt; 0 with the following property. Each finite set F of diameter at most L, outside a finite set K that depends on L, carries probability measures μₓ on F. There is one μₓ for each point x of F, supported within S of x, with ‖μₓ − μᵧ‖₁ ≤ ε whenever d(x,y) ≤ R.

**Problem.** A box space of G is a far-apart union of finite quotients G/Nₖ, for a chain of normal subgroups Nₖ with trivial intersection. A finitely generated, residually finite group G is coarsely amenable exactly when one box space, or equivalently every box space, is coarsely amenable at infinity.

**How the definition helps.** Far out in a box space, each bounded region is isometric to a region of the group, so local estimates move between them (our own explanation). The finite exceptional set may depend on L, which absorbs the small quotients where this fails. The box-space characterization theorem carries the estimates in both directions.

**Paper or page:** [Coarse amenability at infinity](https://arxiv.org/abs/1812.11745v1). It says: “All (or equivalently one) box spaces of G are coarsely amenable at infinity.”

**Sources:**

- [Thibault Pillon, Coarse amenability at infinity, arXiv:1812.11745v1 (2018)](https://arxiv.org/abs/1812.11745v1)

### Equilateral comparisons detect diameter partitions

**Remember:** Gromov–Hausdorff distance is half the least distortion, the largest \|d(x,x′) − d(y,y′)\| over paired points of a correspondence giving every point of both spaces a partner.

*Makes the theorem clean to state or prove.* MSC 51K05 (General theory of distance geometry), 52A37. arXiv math.MG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A correspondence pairs points of two metric spaces so that every point has a partner. Its distortion is the largest difference \|d(x,x′) − d(y,y′)\| over paired couples (x,y) and (x′,y′). Gromov–Hausdorff distance is half the least distortion.

**Problem.** Let X have finite diameter D and at least m points, with m ≥ 2 and 0 &lt; λ &lt; D, and let E be the m-point space with all distances λ. Then X partitions into m pieces of diameter below D exactly when its Gromov–Hausdorff distance to E is below D/2.

**How the definition helps.** A correspondence between X and E labels each point of X with one or more of m labels and uses every label. Two points with a common label have distance at most the distortion, so distortion below D gives each label's set of points diameter below D (our own proof). Give each point one label, discard empty pieces, and split pieces until there are m, which \|X\| ≥ m allows; conversely, label each point by its piece. Errors within a piece stay below D, and errors between pieces are at most max(λ, D − λ) &lt; D.

**Paper or page:** [Lectures on Hausdorff and Gromov-Hausdorff Distance Geometry](https://arxiv.org/abs/2012.00756v1). It says: “then X can be partitioned into m subsets having strictly smaller diameters if and only if”

**Sources:** none listed.

### Densities make Euler's formula hold for star polyhedra

**Remember:** Face or vertex-figure density is winding count around the center; polyhedron density is how often radially projected faces cover a generic point of the circumsphere.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 51M20 (Polyhedra and polytopes; regular figures, division of spaces), 55M25. arXiv math.MG. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The density of a face or vertex figure of a regular polyhedron is how many times it winds around its center; a pentagram has density 2. The density of the polyhedron is how many times its faces, projected radially onto the circumscribed sphere, cover a generic point.

**Problem.** Cayley's formula d<sub>v</sub>·V − E + d<sub>f</sub>·F = 2D holds for all nine regular polyhedra, convex and star. Here d<sub>v</sub> is the vertex-figure density and d<sub>f</sub> is the face density.

**How the definition helps.** Cayley's generalized Euler formula weights each vertex and face by its winding number, and twice the covering count D replaces the usual 2 on the right. For the small stellated dodecahedron, with pentagram faces and density 3, it reads 12 − 30 + 2·12 = 6 = 2·3 (our own check). For convex polyhedra all densities are one, which gives Euler's formula.

**Wikipedia:** [Kepler–Poinsot polyhedron](https://en.wikipedia.org/wiki/Kepler%E2%80%93Poinsot_polyhedron), [Euler characteristic](https://en.wikipedia.org/wiki/Euler_characteristic). It says: “This version holds both for convex polyhedra (where the densities are all 1) and the non-convex Kepler–Poinsot polyhedra.”

**Sources:**

- [A. Cayley, On Poinsot's four new regular solids, Philosophical Magazine 17 (1859) 123–128](https://doi.org/10.1080/14786445908642635)
