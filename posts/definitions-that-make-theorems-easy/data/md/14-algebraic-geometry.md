### Adjoining an inverse makes each basic affine open affine

**Remember:** Make nonzero into an equation by asking for an inverse.

*Makes the theorem clean to state or prove.* MSC 14A10 (Varieties and morphisms). arXiv math.AG. Level 2: later undergraduate.

**Definition.** A basic open set D(f) of an affine variety X is the set of points where f is nonzero. Adjoining an inverse turns this into an equation (our own): add a variable t and impose ft = 1.

**Problem.** The basic open set D(f) is isomorphic to the affine set of pairs (x,t) with x in X and f(x)t = 1.

**How the definition helps.** The equation ft = 1 holds for some t exactly where f is nonzero, and then t = 1/f(x) (our own). So projection (x, t) ↦ x and its inverse x ↦ (x, 1/f(x)) are regular, since f has no zero on D(f) (our own).

**Paper or page:** [Alg Geom: Quasi Proj, Theorem 5.2. (Distinguished open subsets of affines are affine)](https://venhance.github.io/napkin/Napkin.pdf). It says: “Define W = V(f₁, …, fₘ, y · f − 1) ⊆ 𝔸ⁿ⁺¹ where y is the (n+1)st coordinate of 𝔸ⁿ⁺¹. Then X ≅ W.”

**Sources:** none listed.

### Affine charts reduce projective equations to ordinary polynomial equations

**Remember:** Divide by the coordinate you know is nonzero.

*True by definition.* MSC 14A10 (Varieties and morphisms). arXiv math.AG. Level 2: later undergraduate.

**Definition.** A projective point is a nonzero coordinate vector up to a nonzero scalar. Its ith affine chart consists of the points with nonzero ith coordinate, which can then be scaled to 1.

**Problem.** The n + 1 affine charts cover every variety in projective n-space. Setting the chosen coordinate to 1 gives ordinary polynomial equations for each piece.

**How the definition helps.** Every point has some nonzero coordinate, so the n + 1 charts cover it, and in chart i it has a unique representative with xᵢ = 1 (our own). Homogeneous equations keep their zeros under rescaling, so setting xᵢ = 1 gives ordinary polynomial equations (our own).

**Wikipedia:** [Projective variety](https://en.wikipedia.org/wiki/Projective_variety). It says: “Thus, X is an algebraic variety covered by (n+1) open affine charts X ∩ Uᵢ.”

**Sources:** none listed.

### Denominator ideals make regular functions on affine varieties polynomial

**Remember:** A denominator ideal with no common zero contains 1.

*Makes the theorem clean to state or prove.* MSC 14A10 (Varieties and morphisms). arXiv math.AG. Level 2: later undergraduate.

**Definition.** Let r be a rational function on an irreducible affine variety. Its denominator ideal is the set of polynomial functions g with gr polynomial, so r is regular at a point exactly when some g in this ideal is nonzero there.

**Problem.** Over an algebraically closed field, a rational function regular everywhere on an irreducible affine variety is a polynomial function. Regular means that at each point it has some denominator that is nonzero there.

**How the definition helps.** If r is regular everywhere, the denominator ideal has no common zero (our own). The weak Nullstellensatz then puts 1 in it, so r = 1·r is polynomial (our own).

**Paper or page:** [Alg Geom: Zariski, Theorem 7.1. (Regular functions on distinguished open sets)](https://venhance.github.io/napkin/Napkin.pdf). It says: “In particular, 𝒪ᵥ(V) = 𝒪ᵥ(D(1)) ≅ ℂ\[V\].”

**Sources:** none listed.

### Descending chains give affine algebraic sets finitely many components

**Remember:** If a split kept failing, it would give an endless descending chain.

*Makes the theorem clean to state or prove.* MSC 14A10 (Varieties and morphisms). arXiv math.AG. Level 2: later undergraduate.

**Definition.** A space is Noetherian if every descending chain of closed subsets stops changing. A nonempty closed set is irreducible if it is not the union of two proper closed subsets.

**Problem.** Every affine algebraic set is the union of finitely many irreducible components, the maximal irreducible closed subsets.

**How the definition helps.** A closed set that is no finite union of irreducible sets would, by the chain condition, contain a minimal such set, but that set splits into two smaller ones that are finite unions (our own). Affine algebraic sets satisfy the chain condition by Hilbert's basis theorem, since smaller closed sets have larger ideals (our own). Discarding pieces inside others leaves the components (our own).

**nLab:** [noetherian topological space](https://ncatlab.org/nlab/show/noetherian+topological+space). It says: “Every noetherian topological space is a closed union of a finitely many irreducible topological spaces (its irreducible components).”

**Sources:** none listed.

### Elimination ideals give the closure of a projection

**Remember:** Keep the equations in the coordinates you keep.

*Makes the theorem clean to state or prove.* MSC 14A10 (Varieties and morphisms), 13P10. arXiv math.AG. Level 2: later undergraduate.

**Definition.** Let I be an ideal of polynomials in two groups of variables x and y over a field k. The elimination ideal I ∩ k\[y\] consists of the polynomials in I that involve only the variables y.

**Problem.** Let k be algebraically closed, and let P be the projection of the zero set V(I) onto the y coordinates. The Zariski closure of P, the smallest zero set that contains P, is the zero set of I ∩ k\[y\].

**How the definition helps.** A polynomial in y vanishes on the projection exactly when it vanishes on V(I), and the strong Nullstellensatz then puts a power of it in I ∩ k\[y\] (our own). The projection itself need not be closed, since xy = 1 projects onto the line minus zero (our own).

**Wikipedia:** [Gröbner basis](https://en.wikipedia.org/wiki/Gr%C3%B6bner_basis). It says: “the (Zariski closure of) the projection of the algebraic set defined by the ideal I into the Y-subspace is defined by the ideal I ∩ K\[Y\].”

**Sources:** none listed.

### Homogenizing the whole ideal removes false points at infinity

**Remember:** At infinity, keep every equation that held before.

*Rules out counterexamples.* MSC 14A10 (Varieties and morphisms). arXiv math.AG. Level 2: later undergraduate.

**Definition.** To homogenize a nonzero polynomial of degree d, multiply each term of degree e by z raised to d−e. The homogenization of an ideal I is the ideal generated by the homogenizations of all nonzero polynomials in I.

**Problem.** The projective closure of an affine algebraic set is the projective zero set of the homogenization of its vanishing ideal.

**How the definition helps.** This homogenization contains every homogeneous polynomial that vanishes on the affine set in the chart z = 1, so it cuts out exactly the closure (our own). Homogenizing generators alone can fail: y and xy − x generate the ideal of the origin, but y and xy − xz vanish at \[1:0:0\] (our own). The full ideal contains x, whose homogenization excludes that point (our own).

**Wikipedia:** [Projective variety](https://en.wikipedia.org/wiki/Projective_variety). It says: “the defining ideal of this closure is the homogeneous ideal”

**Sources:** none listed.

### Irreducible spaces are nonempty, so prime radical ideals match irreducible varieties

**Remember:** The whole ring is not prime; the empty set is not irreducible.

*Rules out counterexamples.* MSC 14A10 (Varieties and morphisms), 13A15. arXiv math.AG, math.AC. Level 2: later undergraduate.

**Definition.** A space is irreducible if it is nonempty and cannot be expressed as a union of two proper closed subsets.

**Problem.** For a radical ideal I of ℂ\[x₁, …, xₙ\], I is prime exactly when its zero set V(I) is irreducible. Here V(I) has the Zariski topology, whose closed sets are the zero sets of ideals.

**How the definition helps.** Nonemptiness matches the rule that a prime ideal is proper, since the whole ring has an empty zero set (our own). For radical I, the Nullstellensatz makes I the ideal of all polynomials that vanish on V(I) (our own). Then ab ∈ I with a, b ∉ I splits V(I) into the proper closed sets V(I) ∩ V(a) and V(I) ∩ V(b), and the converse runs backward (our own).

**Wikipedia:** [Hyperconnected space](https://en.wikipedia.org/wiki/Hyperconnected_space). It says: “However some authors, especially those interested in applications to algebraic geometry, add an explicit condition that an irreducible space must be nonempty.”

**Paper or page:** [An Infinitely Large Napkin: Alg Geom: Affine Var](https://venhance.github.io/napkin/Napkin.pdf). It says: “Let I be a radical ideal, and V = 𝕍(I) a nonempty variety. Then I is prime if and only if V is irreducible.”

**Sources:**

- [Evan Chen, An Infinitely Large Napkin (open textbook)](https://venhance.github.io/napkin/Napkin.pdf)

### Leaving out the irrelevant ideal makes the projective Nullstellensatz a bijection

**Remember:** The origin is not a projective point, so its ideal is irrelevant.

*Rules out counterexamples.* MSC 14A10 (Varieties and morphisms), 13A02, 13A15. arXiv math.AG, math.AC. Level 2: later undergraduate.

**Definition.** The projective zero set of a homogeneous ideal in ℂ\[x₀,…,xₙ\] is the set of lines through the origin on which all its polynomials vanish. The irrelevant ideal (x₀,…,xₙ) vanishes only at the origin, so its projective zero set is empty.

**Problem.** Projective varieties in ℂPⁿ correspond bijectively to the homogeneous radical ideals of ℂ\[x₀, …, xₙ\] other than the irrelevant ideal.

**How the definition helps.** The whole ring and the irrelevant ideal are both radical with empty projective zero set, so removing the irrelevant ideal leaves one ideal for the empty variety (our own). The affine Nullstellensatz, applied to the cone over each variety in ℂⁿ⁺¹, gives the bijection for the rest (our own).

**Paper or page:** [An Infinitely Large Napkin: Alg Geom: Proj Var](https://venhance.github.io/napkin/Napkin.pdf). It says: “Thus there is a natural bijection between: projective varieties in ℂPⁿ, and homogeneous radical ideals of ℂ\[x₀, …, xₙ\] except for the irrelevant ideal.”

**Sources:**

- [Evan Chen, An Infinitely Large Napkin (open textbook)](https://venhance.github.io/napkin/Napkin.pdf)

### Polynomial equations make polynomial maps Zariski continuous

**Remember:** To pull back a zero set, substitute in its equations.

*True by definition.* MSC 14A10 (Varieties and morphisms). arXiv math.AG. Level 2: later undergraduate.

**Definition.** In the Zariski topology on an affine variety, the closed sets are the common zero sets of polynomial functions.

**Problem.** Every polynomial map between affine varieties is continuous for the Zariski topology.

**How the definition helps.** The inverse image of a zero set is cut out by substituting the map's coordinate polynomials into its equations (our own). The results are still polynomials, so the inverse image is closed (our own).

**nLab:** [Zariski topology](https://ncatlab.org/nlab/show/Zariski+topology). It says: “These subsets are called the Zariski closed subsets.”

**Sources:** none listed.

### Polynomial functions give the coordinate ring as a quotient

**Remember:** Quotient out exactly what vanishes.

*True by definition.* MSC 14A10 (Varieties and morphisms). arXiv math.AG. Level 2: later undergraduate.

**Definition.** The coordinate ring of an affine algebraic set X is the ring of polynomial functions on X, where two polynomials count as the same function if they agree at every point of X.

**Problem.** For an affine algebraic set X over a field k, its coordinate ring is the polynomial ring modulo the vanishing ideal I(X).

**How the definition helps.** Two polynomials give the same function on X exactly when their difference lies in I(X), so polynomial functions on X are the classes of the quotient (our own).

**Paper or page:** [Alg Geom: Zariski, Theorem 5.3. (Coordinate rings correspond to ideal)](https://venhance.github.io/napkin/Napkin.pdf). It says: “Then ℂ\[V\] ≅ ℂ\[x₁, …, xₙ\] / I.”

**Sources:** none listed.

### Polynomial functions turn maps of affine varieties into reverse ring maps

**Remember:** To pull a function back, substitute the map.

*Makes the theorem clean to state or prove.* MSC 14A10 (Varieties and morphisms). arXiv math.AG. Level 2: later undergraduate.

**Definition.** The coordinate ring k\[X\] consists of polynomial functions on the affine variety X over k. A map is polynomial if each output coordinate is a polynomial function.

**Problem.** For affine varieties X and Y over an algebraically closed field k, polynomial maps X → Y correspond to k-algebra maps k\[Y\] → k\[X\].

**How the definition helps.** Substitution along a polynomial map sends each function on Y to a function on X, which gives a k-algebra map (our own). Conversely, a k-algebra map sends the coordinates of Y to functions on X that satisfy the equations of Y, so they define a polynomial map X → Y (our own). The two constructions are inverse because the coordinates generate k\[Y\] (our own).

**nLab:** [affine variety](https://ncatlab.org/nlab/show/affine+variety). It says: “the algebra can be recovered as the coordinate ring of the variety; this correspondence is an equivalence of categories, if the morphisms are properly defined.”

**Sources:** none listed.

### Polynomial inverses keep a cusp from being an affine line

**Remember:** A polynomial parametrization need not have a polynomial inverse.

*Rules out counterexamples.* MSC 14A10 (Varieties and morphisms), 14H50. arXiv math.AG. Level 2: later undergraduate.

**Definition.** An affine isomorphism is a polynomial map, one whose coordinates are polynomials, with a polynomial inverse.

**Problem.** Over an algebraically closed field, the map t ↦ (t²,t³) is a polynomial bijection onto the cusp y² = x³. It is not an isomorphism.

**How the definition helps.** An inverse would write t as a polynomial in x = t² and y = t³, but such polynomials have no linear term, so they differ from t on an infinite field (our own). The map is still bijective, since each nonzero cusp point has the unique parameter y/x and the origin has parameter 0 (our own).

**Wikipedia:** [Affine variety](https://en.wikipedia.org/wiki/Affine_variety). It says: “A morphism, or regular map, of affine varieties is a function between affine varieties that is polynomial in each coordinate:”

**Sources:**

- [Miles Reid, Undergraduate Algebraic Geometry, Corollary 4.5 and its example.](https://margalit.droppages.net/classes/math6421Fall2021/Reid.pdf)

### Radical ideals give each affine algebraic set one ideal

**Remember:** Taking powers changes equations, not their zeros.

*Rules out counterexamples.* MSC 14A10 (Varieties and morphisms). arXiv math.AG. Level 2: later undergraduate.

**Definition.** An ideal I is radical if f lies in I whenever some power fⁿ lies in I. Such an ideal never separates f from fⁿ, which have the same zeros (our own).

**Problem.** Over an algebraically closed field, affine algebraic sets correspond to radical ideals in the polynomial ring. The correspondence reverses inclusion.

**How the definition helps.** The strong Nullstellensatz says that the polynomials vanishing on V(I) form the radical √I, so each zero set comes from exactly one radical ideal. The ideals (x) and (x²) have the same zeros, but only (x) is radical (our own).

**Paper or page:** [Alg Geom: Affine Var, Theorem 4.4. (Hilbert's Nullstellensatz)](https://venhance.github.io/napkin/Napkin.pdf). It says: “Given an affine variety V = V(I), the set of polynomials which vanish on all points of V is precisely √I.”

**Sources:** none listed.

### Vanishing ideals give the smallest closed set containing the points

**Remember:** Use every equation the points satisfy to get their closure.

*True by definition.* MSC 14A10 (Varieties and morphisms). arXiv math.AG. Level 2: later undergraduate.

**Definition.** The vanishing ideal I(S) is the set of all polynomials that are zero at every point of S, that is, every equation that S satisfies.

**Problem.** The Zariski closure of any subset S of affine space is the common zero set of I(S).

**How the definition helps.** Every Zariski closed set containing S is cut out by equations that vanish on S, so it contains V(I(S)) (our own). And V(I(S)) is itself closed and contains S, so it is the smallest such set (our own).

**Paper or page:** [Zero Locus of Vanishing Ideal is Closure](https://proofwiki.org/wiki/Zero_Locus_of_Vanishing_Ideal_is_Closure). It says: “V(I(S)) = S̄”

**Sources:** none listed.

### Counting complex points at infinity makes Bézout's count exact

**Remember:** Count every meeting point, at infinity too, by its local dimension.

*Makes the theorem clean to state or prove.* MSC 14C17 (Intersection theory, characteristic classes, intersection multiplicities in algebraic geometry), 14H50. arXiv math.AG. Level 2: later undergraduate.

**Definition.** Let P be a common point of two complex projective plane curves with no common component. In an affine chart around P, the local ring at P consists of the polynomial fractions whose denominators are nonzero at P. The intersection multiplicity at P is the dimension over ℂ of this local ring modulo both curve equations.

**Problem.** For complex projective plane curves of degrees m and n without a common component, the sum of their intersection multiplicities is mn.

**How the definition helps.** The definition counts complex points, points at infinity and tangencies, each with the right weight, so no intersection is lost. Bézout’s theorem is the deep fact that these weights add up to mn, the product of the degrees (our own). Without complex points, points at infinity and weights, the circle x² + y² = 1 and the line y = 2 would not meet at all (our own).

**Wikipedia:** [Bézout's theorem](https://en.wikipedia.org/wiki/B%C3%A9zout%27s_theorem). It says: “To properly account for all intersection points, it may be necessary to allow complex coordinates and include the points on the infinite line in the projective plane.”

**Sources:**

- [J.-P. Serre, Algèbre locale · multiplicités, Lecture Notes in Mathematics 11, Springer (1965; 3rd edition 1975)](https://doi.org/10.1007/978-3-540-37123-6)

### Birational varieties share a field of rational functions

**Remember:** Shrinking to a nonempty open set does not change rational functions.

*True by definition. Confidence: medium.* MSC 14E05 (Rational and birational maps), 14A10. arXiv math.AG. Level 2: later undergraduate.

**Definition.** A rational function on an irreducible variety is a regular function on some nonempty open set. Two rational functions are equal if they agree on a smaller nonempty open set. Two irreducible varieties over k are birational if they have isomorphic nonempty open subsets.

**Problem.** Birational irreducible varieties over k have isomorphic fields of rational functions over k.

**How the definition helps.** Any two nonempty open sets of an irreducible variety meet, so rational functions can be added, multiplied and inverted, and they form a field (our own). An isomorphism between nonempty open subsets pulls regular functions back in both directions, so it identifies the two fields of rational functions (our own). Shrinking to the open subset loses nothing, because each rational function lives on some smaller open set anyway (our own).

**nLab:** [rational function on an affine variety](https://ncatlab.org/nlab/show/rational+function+on+an+affine+variety). It says: “A rational function is any element of the field of fractions of 𝒪(X), that is the function field of the variety.”

**Sources:** none listed.

### Graded quotients make the plane Bézout count a dimension calculation

**Remember:** Keep the equations and count what remains in large degrees.

*Makes the theorem clean to state or prove.* MSC 14H50 (Plane and space curves), 14C17. arXiv math.AG. Level 2: later undergraduate.

**Definition.** Let F and G be homogeneous equations of two plane curves over a field k. Their Hilbert function gives, for each degree d, the dimension over k of the degree-d part of k\[x,y,z\]/(F,G).

**Problem.** For two curves over an algebraically closed field with no common component, the Hilbert function equals the product of their degrees in every large degree d. This number is their total intersection multiplicity.

**How the definition helps.** When F and G have no common factor, multiplication by G is injective modulo F, so each dimension is an alternating sum of monomial counts (our own). In large degrees this sum is a second difference of a quadratic count, which equals mn (our own). The remaining work identifies mn with the sum of local intersection multiplicities (our own).

**Paper or page:** [Alg Geom: Bezout, Theorem 5.5. (Bézout's theorem)](https://venhance.github.io/napkin/Napkin.pdf). It says: “Then deg(I + (f)) = k deg I.”

**Sources:** none listed.

### Keeping the equation on the curve makes the singularity test valid

**Remember:** Check that the point lies on the curve before checking derivatives.

*Rules out counterexamples.* MSC 14H50 (Plane and space curves). arXiv math.AG. Level 2: later undergraduate.

**Definition.** Take a plane curve equation F with no repeated factor over an algebraically closed field. A point is singular if it lies on the curve and F, written in coordinates centred at that point, has no linear term.

**Problem.** For a homogeneous plane curve equation F, a projective point is singular exactly when F and its three first partial derivatives vanish there.

**How the definition helps.** In the chart z = 1 the linear terms are ∂F/∂x and ∂F/∂y, and Euler’s identity d·F = x∂F/∂x + y∂F/∂y + z∂F/∂z then forces ∂F/∂z = 0 (our own). The condition that the point lies on the curve is needed: in characteristic p all partial derivatives of xᵖ + yzᵖ⁻¹ vanish at \[1:0:0\], which is off the curve (our own).

**Wikipedia:** [Singular point of a curve](https://en.wikipedia.org/wiki/Singular_point_of_a_curve). It says: “The singular points are those points on the curve where both partial derivatives vanish”

**Sources:**

- [William Fulton, Algebraic Curves, §5.1, problem 5.1, and §3.1.](https://www.ms.uky.edu/~sohum/ma561/affgeom/CurveBook.pdf)

### Local quotients let one count all affine intersections at once

**Remember:** Keep both equations and the quotient adds the local counts.

*Makes the theorem clean to state or prove.* MSC 14H50 (Plane and space curves), 14C17. arXiv math.AG. Level 2: later undergraduate.

**Definition.** Let P be a common point of two plane curves F = 0 and G = 0 with no common component, over an algebraically closed field k. The local ring 𝒪<sub>P</sub> consists of the polynomial fractions whose denominators are nonzero at P. The intersection multiplicity at P is the dimension over k of 𝒪<sub>P</sub>/(F,G).

**Problem.** Take two affine plane curves F = 0 and G = 0 over an algebraically closed field k, with no common component. The sum of their intersection multiplicities over all common points is the dimension over k of k\[x,y\]/(F,G).

**How the definition helps.** The quotient k\[x,y\]/(F,G) is finite dimensional and, by the Chinese remainder theorem, splits into one local quotient 𝒪<sub>P</sub>/(F,G) for each intersection point (our own). Its dimension is therefore the sum of the local multiplicities (our own).

**Wikipedia:** [Intersection number](https://en.wikipedia.org/wiki/Intersection_number). It says: “the dimension is dimension as a k-vector space.”

**Sources:**

- [William Fulton, Algebraic Curves, §3.3, property (9).](https://www.ms.uky.edu/~sohum/ma561/affgeom/CurveBook.pdf)

### Local quotients preserve intersection multiplicity under coordinate changes

**Remember:** The quotient keeps the two equations, not the choice of axes.

*True by definition.* MSC 14H50 (Plane and space curves), 14C17. arXiv math.AG. Level 2: later undergraduate.

**Definition.** Let P be an isolated intersection point of two affine plane curves over an algebraically closed field k. The local ring at P consists of the polynomial fractions whose denominators are nonzero at P. The intersection multiplicity at P is the dimension over k of this local ring modulo both curve equations.

**Problem.** An invertible affine change of coordinates preserves the intersection multiplicity of two plane curves at corresponding isolated intersection points.

**How the definition helps.** An affine coordinate change is a ring isomorphism of k\[x,y\] that carries each equation and each allowed denominator to its partner (our own). So the two quotients are isomorphic and have the same dimension (our own).

**Wikipedia:** [Intersection number](https://en.wikipedia.org/wiki/Intersection_number). It says: “the dimension is dimension as a k-vector space.”

**Sources:**

- [William Fulton, Algebraic Curves, §3.3, Theorem 3.](https://www.ms.uky.edu/~sohum/ma561/affgeom/CurveBook.pdf)

### On a line the local quotient counts the root order

**Remember:** On a line, intersection multiplicity is the usual root multiplicity.

*True by definition.* MSC 14H50 (Plane and space curves), 14C17. arXiv math.AG. Level 2: later undergraduate.

**Definition.** Let P be an isolated intersection point of two affine plane curves over an algebraically closed field k. The local ring at P consists of the polynomial fractions whose denominators are nonzero at P. The intersection multiplicity at P is the dimension over k of this local ring modulo both curve equations.

**Problem.** Let a line meet a plane curve at a point P, and let the line not be a component of the curve. The intersection multiplicity at P equals the order of the root at P of the curve equation restricted to the line.

**How the definition helps.** Imposing the line equation leaves one coordinate t, vanishing at the point, and the curve equation becomes tᵐ times a unit, where m is the root order (our own). The quotient then has basis 1, t, …, tᵐ⁻¹, so its dimension is m (our own).

**Wikipedia:** [Algebraic curve](https://en.wikipedia.org/wiki/Algebraic_curve). It says: “The multiplicity of an intersection point is the multiplicity of the corresponding root.”

**Sources:**

- [William Fulton, Algebraic Curves, §3.3, Theorem 3.](https://www.ms.uky.edu/~sohum/ma561/affgeom/CurveBook.pdf)

### The chord rule identifies flexes with points killed by three

**Remember:** A triple tangent means three copies of the point sum to zero.

*True by definition.* MSC 14H52 (Elliptic curves), 14H50. arXiv math.AG. Level 2: later undergraduate.

**Definition.** A flex of a smooth plane cubic is a point where the tangent line meets the cubic with multiplicity three at that point. With a flex O as the identity, any three points on one line sum to O, counted with multiplicity.

**Problem.** A point P on the smooth cubic is a flex if and only if P + P + P = O.

**How the definition helps.** The tangent at P meets the cubic at P, P and a third point R, so P + P + R = O (our own). Thus P + P + P = O exactly when R = P, which says that P is a flex (our own).

**Wikipedia:** [Elliptic curve](https://en.wikipedia.org/wiki/Elliptic_curve). It says: “In the projective plane, each line will intersect a cubic at three points when accounting for multiplicity.”

**Sources:** none listed.

### The point at infinity gives the chord-tangent rule an identity

**Remember:** Every line meets the cubic three times, so addition always works.

*Makes the theorem clean to state or prove.* MSC 14H52 (Elliptic curves), 11G05. arXiv math.AG, math.NT. Level 2: later undergraduate.

**Definition.** Take the smooth cubic Y²Z = X³ + aXZ² + bZ³ over a field k of characteristic not 2 or 3. The chord-tangent rule draws the line through two points of the cubic, or the tangent line if the two points are equal. The sum of the two points is the third point where this line meets the cubic, reflected by Y ↦ −Y.

**Problem.** The chord-tangent rule makes the points of the cubic an abelian group with identity O = \[0:1:0\]. The points with coordinates in k form a subgroup.

**How the definition helps.** Bézout’s theorem gives every line three intersections with the cubic, counted with multiplicity, so the sum is always defined (our own). The line through P and O is vertical, so its third point is the reflection of P, and P + O = P (our own). Associativity follows by sending P to the divisor class of P − O and using Riemann–Roch (our own). For points with coordinates in k, the line, the third point and the reflection are all defined over k (our own).

**Wikipedia:** [Elliptic curve](https://en.wikipedia.org/wiki/Elliptic_curve). It says: “In the projective plane, each line will intersect a cubic at three points when accounting for multiplicity.”

**Sources:** none listed.

### Defining geometric reducedness by all field extensions makes it survive base change

**Remember:** Every extension of the new field also extends the old one.

*True by definition.* MSC 14A05 (Relevant commutative algebra), 13B02. arXiv math.AC, math.AG. Level 3: graduate.

**Definition.** A k-algebra S is geometrically reduced if K ⊗ₖ S has no nonzero nilpotent element for every field extension K of k.

**Problem.** If S is geometrically reduced over k and k′ is a field extension of k, then k′ ⊗ S is geometrically reduced over k′.

**How the definition helps.** For every field extension K of k′, tensor associativity identifies K ⊗ₖ′ (k′ ⊗ₖ S) with K ⊗ₖ S (our own). This is reduced since K extends k (our own).

**Paper or page:** [Varieties, Lemma 33.6.6.](https://stacks.math.columbia.edu/tag/0384), [Algebra, Lemma 10.44.4.](https://stacks.math.columbia.edu/tag/030V). It says: “In particular, X is geometrically reduced over k if and only if Xₖ′ is geometrically reduced over k′.”

**Sources:** none listed.

### For spaces with functions, being a morphism is a local property

**Remember:** A morphism is a map that pulls functions back to functions.

*True by definition. Confidence: medium.* MSC 14A10 (Varieties and morphisms), 14F06. arXiv math.AG. Level 3: graduate.

**Definition.** A space with functions is a topological space with a sheaf of k-valued functions. This is a k-algebra of functions on each open set, closed under restriction, where membership is a local condition. A continuous map f is a morphism if φ ∘ f is in the sheaf on f⁻¹(V) for each φ in the sheaf on each open V.

**Problem.** Let f be a continuous map between spaces with functions, and let open covers Uᵢ and Vᵢ satisfy f(Uᵢ) ⊂ Vᵢ. Then f is a morphism exactly when each restriction Uᵢ → Vᵢ is a morphism.

**How the definition helps.** Membership in a sheaf is a local condition, so φ ∘ f belongs to the sheaf on f⁻¹(V) as soon as it does on each piece Uᵢ ∩ f⁻¹(V) (our own). The restricted morphisms Uᵢ → Vᵢ give exactly this, and the converse holds because restrictions of pullbacks are pullbacks (our own).

**nLab:** [algebraic variety](https://ncatlab.org/nlab/show/algebraic+variety). It says: “The advantage of this notion of morphism between spaces with k-valued functions is that it is a property, rather than additional data (as in a morphism of ringed spaces).”

**Sources:**

- [U. Görtz, T. Wedhorn, Algebraic Geometry I: Schemes, Springer (2020)](https://doi.org/10.1007/978-3-658-30733-2)

### Affine diagonals give affine intersections

**Remember:** Pull the diagonal back to intersect two affine opens.

*Rules out counterexamples.* MSC 14A15 (Schemes and morphisms). arXiv math.AG. Level 3: graduate.

**Definition.** The diagonal map of a scheme X is the map X → X × X, x ↦ (x, x). The scheme X has affine diagonal if this map pulls every affine open subset of X × X back to an affine open subset of X.

**Problem.** In a scheme with affine diagonal, any two affine opens have affine intersection.

**How the definition helps.** If U and V are affine, so is U × V, and the diagonal pulls it back to U ∩ V (our own). Without the condition it fails: glue two affine planes along the plane minus its origin, and they meet in the punctured plane, which is not affine (our own).

**Paper or page:** [Coherent, Lemma 30.2.5.](https://stacks.math.columbia.edu/tag/0BDX). It says: “for U, V ⊂ X affine open, the intersection U ∩ V is affine”

**Sources:** none listed.

### Allowing the zero ring makes the empty scheme affine

**Remember:** The zero ring has no proper ideals, so its spectrum has no points.

*True by definition.* MSC 14A15 (Schemes and morphisms), 13A99. arXiv math.AG. Level 3: graduate.

**Definition.** An affine scheme is the spectrum of any commutative ring, the zero ring included. Its points are the prime ideals, which by definition are proper.

**Problem.** The empty scheme is affine, because it is the spectrum of the zero ring.

**How the definition helps.** In the zero ring 0 = 1, so every ideal is the whole ring and none is prime (our own). Its spectrum therefore has no points and is the empty scheme (our own).

**Wikipedia:** [Zero ring](https://en.wikipedia.org/wiki/Zero_ring). It says: “The spectrum of the zero ring is the empty scheme.”

**Sources:** none listed.

### Closed immersions are exactly the proper monomorphisms of schemes

**Remember:** Closed immersions are the proper maps that are injective on maps from every scheme.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14A15 (Schemes and morphisms), 18A20. arXiv math.AG. Level 3: graduate.

**Definition.** A monomorphism of schemes is a morphism X → S such that two maps from any scheme T to X are equal whenever their composites to S are equal. A proper morphism is separated, of finite type and universally closed, meaning closed after every base change.

**Problem.** A morphism of schemes is a closed immersion exactly when it is a proper monomorphism. It is also one exactly when it is proper, unramified and universally injective, that is, injective on points after every base change.

**How the definition helps.** Two maps into X with equal composites to S are equal, so each fibre of a monomorphism has at most one point (our own). A proper map with finite fibres is finite by Zariski’s main theorem, and a finite monomorphism is a closed immersion (our own). For the third condition, an unramified map has an open immersion as its diagonal, and universal injectivity makes the diagonal surjective (our own). So the diagonal is an isomorphism, which says that the map is a monomorphism (our own).

**Paper or page:** [Stacks Project, Etale, Lemma 41.7.2](https://stacks.math.columbia.edu/tag/04XV). It says: “Let f : X → S be a morphism of schemes. The following are equivalent: (1) f is a closed immersion, (2) f is a proper monomorphism, (3) f is proper, unramified, and universally injective”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 04XV (Etale, Lemma 41.7.2)](https://stacks.math.columbia.edu/tag/04XV)

### Defining a bundle's total space by its symmetric algebra makes points sections

**Remember:** Maps out of the symmetric algebra are determined by its linear generators.

*True by definition. Confidence: medium.* MSC 14A15 (Schemes and morphisms), 14F06. arXiv math.AG. Level 3: graduate.

**Definition.** Let ℰ be a vector bundle on a scheme S, that is, a locally free sheaf of finite rank. Its total space is the relative spectrum of Sym(ℰ∨), the symmetric algebra on the dual of ℰ. A map over S from f: T → S to this relative spectrum is an algebra map f\*Sym(ℰ∨) → 𝒪<sub>T</sub> (our own).

**Problem.** Maps over S from a scheme T to the total space match the global sections of the pullback of ℰ to T.

**How the definition helps.** Algebra maps Sym(f\*ℰ∨) → 𝒪<sub>T</sub> are the same as linear maps f\*ℰ∨ → 𝒪<sub>T</sub>, by the universal property of the symmetric algebra (our own). Since ℰ is finite locally free, these linear maps are the global sections of f\*ℰ (our own).

**nLab:** [relative spectrum](https://ncatlab.org/nlab/show/relative+spectrum). It says: “However, one can construct their total spaces, using the symmetric algebra over the structure sheaf, obtaining a sheaf of algebras and then use the relative spectrum.”

**Sources:** none listed.

### Defining affine schemes as dual rings makes fiber products tensor products

**Remember:** Reverse the ring maps and a tensor product becomes a fiber product.

*True by definition. Confidence: medium.* MSC 14A15 (Schemes and morphisms). arXiv math.AG. Level 3: graduate.

**Definition.** Define the category of affine schemes as the opposite of the category of commutative rings, so that each ring map A → B becomes a map Spec B → Spec A.

**Problem.** For ring maps R → A and R → B, the fiber product of Spec A and Spec B over Spec R is Spec(A ⊗<sub>R</sub> B). It is also the fiber product among all locally ringed spaces (Stacks Project).

**How the definition helps.** The pushout of commutative rings is the tensor product, so reversing arrows makes Spec(A ⊗<sub>R</sub> B) the fiber product (our own). Maps from any locally ringed space X to Spec C match ring maps C → Γ(X,𝒪<sub>X</sub>), so the same object is the fiber product there too (our own).

**Paper or page:** [Schemes, Lemma 26.6.7](https://stacks.math.columbia.edu/tag/01I4). It says: “Moreover, the products and fibre products in the category of affine schemes are the same as in the category of locally ringed spaces.”

**Sources:** none listed.

### Defining closed immersions by surjective ring maps makes base change immediate

**Remember:** Changing the base changes the coefficients but keeps the equations.

*True by definition. Confidence: medium.* MSC 14A15 (Schemes and morphisms). arXiv math.AG. Level 3: graduate.

**Definition.** A morphism X → S is a closed immersion if over each affine open Spec R of S it is Spec(R/I) → Spec R for some ideal I, the map given by the quotient R → R/I.

**Problem.** A closed immersion stays a closed immersion after any base change, that is, after pullback along any map into its target.

**How the definition helps.** Over an affine chart, base change along Spec B → Spec R gives B ⊗<sub>R</sub> R/I ≅ B/IB, again a quotient (our own). Being a closed immersion can be checked on an affine cover of the target, so the pullback is a closed immersion (our own).

**Paper or page:** [Morphisms, Lemma 29.2.4](https://stacks.math.columbia.edu/tag/01QR). It says: “The base change of a closed immersion is a closed immersion.”

**Sources:** none listed.

### Defining projective bundles by line quotients makes twisting by line bundles harmless

**Remember:** Twist every quotient line by ℒ, and untwist it with the dual.

*True by definition. Confidence: medium.* MSC 14A15 (Schemes and morphisms), 14C20. arXiv math.AG. Level 3: graduate.

**Definition.** The projective bundle of a vector bundle ℰ on S is the scheme over S that represents line quotients of ℰ. This means that a map to it from f: T → S over S is a surjection f\*ℰ → Q onto a line bundle Q, up to isomorphism of quotients.

**Problem.** For a vector bundle ℰ and a line bundle ℒ, the projective bundles of ℰ and ℰ ⊗ ℒ are canonically isomorphic.

**How the definition helps.** Tensoring with f\*ℒ turns a line quotient of f\*ℰ into one of f\*(ℰ ⊗ ℒ), and tensoring with its dual undoes this (our own). The bijection is natural in T, so the two representing schemes are canonically isomorphic (our own).

**Paper or page:** [Constructions, Lemma 27.20.1](https://stacks.math.columbia.edu/tag/02NC). It says: “There is a canonical isomorphism”

**Sources:** none listed.

### Defining relative normalization by a universal property makes it functorial

**Remember:** The normalization is the first integral stop between Y and X.

*True by definition. Confidence: medium.* MSC 14A15 (Schemes and morphisms), 13B22. arXiv math.AG. Level 3: graduate.

**Definition.** For a quasi-compact quasi-separated map Y → X, the relative normalization is the initial factorization Y → X′ → X with X′ integral over X. Every other such factorization Y → Z → X receives a unique compatible map X′ → Z.

**Problem.** Take a commutative square with maps Y₂ → Y₁ and X₂ → X₁, and vertical maps Y₂ → X₂ and Y₁ → X₁ that are quasi-compact and quasi-separated. Then a unique map X′₂ → X′₁ between the normalizations makes the diagram commute.

**How the definition helps.** Pull X′₁ back along X₂ → X₁: the result is integral over X₂ and receives Y₂, so the initial property of X′₂ gives the unique map (our own). The real work is proving that the integral closure has this universal property (our own).

**Paper or page:** [Morphisms, Lemma 29.53.5](https://stacks.math.columbia.edu/tag/035J). It says: “Then there exists a unique arrow X′₂ → X′₁ fitting into a commutative diagram”

**Sources:** none listed.

### Defining relative spectra by their test maps makes base change automatic

**Remember:** Pulling back in two steps equals pulling back in one step.

*True by definition. Confidence: medium.* MSC 14A15 (Schemes and morphisms). arXiv math.AG. Level 3: graduate.

**Definition.** The relative spectrum of a quasi-coherent 𝒪<sub>S</sub>-algebra 𝒜 represents the functor that sends each f: T → S to the set of 𝒪<sub>T</sub>-algebra maps f\*𝒜 → 𝒪<sub>T</sub>.

**Problem.** Let g be a map from S′ to S. The relative spectrum of g\*𝒜 over S′ is the fiber product of S′ with the relative spectrum of 𝒜 over S.

**How the definition helps.** For T over S′, pulling 𝒜 back to S′ and then to T gives the same algebra as pulling it straight back to T, so both sides have the same T-points (our own). The real work is showing that a scheme represents this functor, by gluing affine spectra (our own).

**Paper or page:** [Constructions, Lemma 27.4.1](https://stacks.math.columbia.edu/tag/01LS). It says: “Let F′ be the functor associated to (S′, 𝒜′) above. Then there is a canonical isomorphism”

**Sources:** none listed.

### Defining separatedness by a closed diagonal makes agreement loci closed

**Remember:** Two maps agree exactly where the pair lands on the diagonal.

*True by definition. Confidence: medium.* MSC 14A15 (Schemes and morphisms). arXiv math.AG. Level 3: graduate.

**Definition.** A morphism Y → S is separated if the diagonal Y → Y ×<sub>S</sub> Y is a closed immersion.

**Problem.** Let a and b be maps from X to Y over S, with Y separated over S. Then X has a closed subscheme Z such that a map into X factors through Z exactly when its composites with a and b agree.

**How the definition helps.** Z is the pullback of the diagonal along (a,b): X → Y ×<sub>S</sub> Y, and pullbacks of closed immersions are closed immersions (our own). By the pullback property, a map into X factors through Z exactly when its composites with a and b agree (our own).

**Paper or page:** [Schemes, Lemma 26.21.5](https://stacks.math.columbia.edu/tag/01KM). It says: “Moreover, if Y is separated over S, then Z is a closed subscheme.”

**Sources:** none listed.

### Defining Weil restriction by points makes it commute with base change

**Remember:** The R-points of a Weil restriction are X-points over L ⊗ R.

*True by definition. Confidence: medium.* MSC 14A15 (Schemes and morphisms). arXiv math.AG. Level 3: graduate.

**Definition.** Let L/K be a finite field extension and X a quasi-projective L-variety. Its Weil restriction represents the functor sending each K-algebra R to X(L ⊗<sub>K</sub> R).

**Problem.** Let K′ be an extension of K, and let L′ = L ⊗ K′, a finite K′-algebra that need not be a field. Then the Weil restriction of X, base changed to K′, is the Weil restriction from L′ to K′ of X base changed to L′.

**How the definition helps.** For every K′-algebra R, associativity identifies (L ⊗<sub>K</sub> K′) ⊗<sub>K</sub>′ R with L ⊗<sub>K</sub> R (our own). The two schemes therefore represent naturally isomorphic point functors and are canonically isomorphic (our own).

**Wikipedia:** [Weil restriction](https://en.wikipedia.org/wiki/Weil_restriction). It says: “From the standpoint of sheaves of sets, restriction of scalars is just a pushforward”

**Sources:**

- [Siegfried Bosch, Werner Lütkebohmert and Michel Raynaud, Néron Models, §7.6 (1990)](https://doi.org/10.1007/978-3-642-51438-8)

### Every commutative ring gives a scheme, so schemes form a nice category

**Remember:** Cover the space by spectra, allowing every commutative ring.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14A15 (Schemes and morphisms), 18A35. arXiv math.AG. Level 3: graduate.

**Definition.** A scheme is a locally ringed space covered by open subspaces isomorphic to spectra of commutative rings with their structure sheaves.

**Problem.** Finite limits, for example fiber products, exist in the category of schemes.

**How the definition helps.** Affine fiber products use tensor products, which are again commutative rings (our own). The scheme fiber product theorem glues these affine constructions for general schemes (our own). Together with the terminal scheme Spec ℤ, fiber products give all finite limits (our own).

**nLab:** [dichotomy between nice objects and nice categories](https://ncatlab.org/nlab/show/dichotomy+between+nice+objects+and+nice+categories). It says: “If the decision to let every commutative ring define a scheme gives standing to bizarre schemes, allowing it gives a category of schemes with nice properties”

**Sources:** none listed.

### Geometric integrality keeps products integral

**Remember:** One geometrically integral factor keeps the whole product integral.

*Rules out counterexamples.* MSC 14A15 (Schemes and morphisms). arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** An affine scheme over a field k is geometrically integral if its coordinate ring S stays an integral domain after tensoring with every field extension K of k.

**Problem.** The product over a field of an integral affine scheme and a geometrically integral affine scheme is integral.

**How the definition helps.** Tensoring over a field preserves injections, so R ⊗ₖ S embeds in K ⊗ₖ S, where R is the domain and K its fraction field (our own). That ring is a domain by geometric integrality (our own). Plain integrality is not enough: ℂ is a domain, but ℂ ⊗\_ℝ ℂ ≅ ℂ × ℂ has zero divisors (our own).

**Paper or page:** [Algebra, Lemma 10.49.3.](https://stacks.math.columbia.edu/tag/0FWF), [Algebra, Lemma 10.49.4.](https://stacks.math.columbia.edu/tag/09P9). It says: “Let k be a field. Let S be a geometrically integral k-algebra. Let R be a k-algebra and an integral domain. Then R ⊗ₖ S is an integral domain.”

**Sources:** none listed.

### Integral morphisms are exactly the affine universally closed morphisms

**Remember:** Affine locally, every element satisfies a monic equation over the base.

*Makes the theorem clean to state or prove.* MSC 14A15 (Schemes and morphisms), 13B21. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** A morphism is integral if it is affine and, over each affine open Spec A of the target, every element of the source ring satisfies a monic polynomial over A. It is universally closed if every base change sends closed sets to closed sets.

**Problem.** A morphism of schemes is integral exactly when it is affine and universally closed.

**How the definition helps.** Integral maps stay integral after base change and are closed by going up, so they are universally closed (our own). Plain closedness is too weak: Spec k\[x\] → Spec k is closed, yet k\[x\] is not integral over k (our own). Its base change to the line projects the hyperbola xy = 1 onto the punctured line, which is not closed.

**Paper or page:** [Stacks Project, Morphisms, Lemma 29.44.7](https://stacks.math.columbia.edu/tag/01WM). It says: “Let f : X → S be a morphism of schemes. The following are equivalent (1) f is integral, and (2) f is affine and universally closed.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 01WM (Morphisms, Lemma 29.44.7)](https://stacks.math.columbia.edu/tag/01WM)

### Local maps on stalks make morphisms into Spec A equal ring maps

**Remember:** Local stalk maps recover the image prime by pulling back the maximal ideal.

*Rules out counterexamples.* MSC 14A15 (Schemes and morphisms), 13B10, 18A40. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** A locally ringed space is a topological space with a sheaf of rings whose stalks are local rings. A morphism of locally ringed spaces must give local maps on stalks. A local map is a ring map that pulls the maximal ideal back to the maximal ideal.

**Problem.** For every locally ringed space X, morphisms X → Spec(A) of locally ringed spaces correspond bijectively to ring maps A → Γ(X, 𝒪ₓ). So Spec is right adjoint to global sections.

**How the definition helps.** Take a ring map A → Γ(X,𝒪<sub>X</sub>). Locality forces each point x to go to the prime of A pulled back from the maximal ideal of the stalk at x (our own). Localization then fixes the sheaf map (our own). Without locality, the inclusion of a valuation ring V into its fraction field K gives a second ringed-space map Spec K → Spec V, onto the closed point (our own).

**Paper or page:** [Stacks Project, Schemes, Lemma 26.6.4](https://stacks.math.columbia.edu/tag/01I1). It says: “Let X be a locally ringed space. Let Y be an affine scheme. The map Mor(X, Y) ⟶ Hom(Γ(Y, 𝒪), Γ(X, 𝒪)) which maps f to f♯ (on global sections) is bijective.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 01I1 (Schemes, Lemma 26.6.4)](https://stacks.math.columbia.edu/tag/01I1)

### Proper quasi-finite maps are finite

**Remember:** Finite fibres need properness to give a finite map.

*Rules out counterexamples.* MSC 14A15 (Schemes and morphisms). arXiv math.AG. Level 3: graduate.

**Definition.** A map of schemes is finite if preimages of affine opens are affine, with coordinate rings that are finite modules over the base rings. It is proper if it is separated, of finite type and universally closed.

**Problem.** A morphism of schemes is finite if and only if it is proper and has finite fibres.

**How the definition helps.** Zariski’s Main Theorem factors the map as an open immersion followed by a finite map, and properness makes that open immersion also closed, hence finite (our own). Conversely, finite maps are proper with finite fibres (our own). Properness is needed: the inclusion of the punctured line into the line has finite fibres but is not finite (our own).

**Paper or page:** [More Morphisms, Lemma 37.44.1.](https://stacks.math.columbia.edu/tag/02LS). It says: “Let f : X → S be a morphism of schemes. The following are equivalent: f is finite, f is proper with finite fibres, f is proper and locally quasi-finite”

**Sources:** none listed.

### Quasi-compact, quasi-separated morphisms push quasi-coherent sheaves to quasi-coherent sheaves

**Remember:** Finitely many affines and overlaps keep pushforwards quasi-coherent.

*Rules out counterexamples.* MSC 14A15 (Schemes and morphisms), 14F06. arXiv math.AG. Level 3: graduate.

**Definition.** A morphism is quasi-compact if every quasi-compact open has quasi-compact inverse image. It is quasi-separated if its diagonal is quasi-compact. A sheaf of modules is quasi-coherent if on each affine open Spec A it comes from an A-module.

**Problem.** For a quasi-compact quasi-separated morphism f, the direct image f\_\*ℱ of every quasi-coherent sheaf ℱ is quasi-coherent.

**How the definition helps.** Above each affine open, finitely many affines cover the preimage and its overlaps, so sections form a kernel of finite products, which localization preserves (our own). Without these finiteness conditions it fails: for infinitely many disjoint copies of Spec ℤ, the direct image is ∏ℤ (our own). Localizing ∏ℤ at 2 misses the section (1/2ⁿ)ₙ≥₁ over D(2) (our own).

**Paper or page:** [Stacks Project, Schemes, Lemma 26.24.1](https://stacks.math.columbia.edu/tag/01LC). It says: “Let f : X → S be a morphism of schemes. If f is quasi-compact and quasi-separated then f⁎ transforms quasi-coherent 𝒪ₓ-modules into quasi-coherent 𝒪ₛ-modules.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 01LC (Schemes, Lemma 26.24.1)](https://stacks.math.columbia.edu/tag/01LC)

### Separated and proper morphisms use the diagonal in the product of schemes

**Remember:** A closed diagonal makes limits unique; universal closedness makes them exist.

*Makes the theorem clean to state or prove.* MSC 14A15 (Schemes and morphisms). arXiv math.AG. Level 3: graduate.

**Definition.** A morphism X → Y is separated if its diagonal X → X ×ᵧ X is a closed immersion. It is proper if it is separated, of finite type, and closed after every base change.

**Problem.** For a quasi-separated finite type morphism X → Y, test every valuation ring A with fraction field K and every map Spec K → X over Spec A → Y. The morphism is separated exactly when each such diagram has at most one lift Spec A → X, and proper exactly when it has exactly one.

**How the definition helps.** The valuative criteria (EGA II 7.2.3 and 7.3.8) turn the closed diagonal into uniqueness of limits along valuation rings, and universal closedness into their existence. The diagonal uses the scheme fibre product, not the product of spaces, so it works although separated schemes are typically not Hausdorff.

**nLab:** [separated morphism of schemes](https://ncatlab.org/nlab/show/separated+morphism+of+schemes), [valuative criterion of separatedness](https://ncatlab.org/nlab/show/valuative+criterion+of+separatedness), [valuative criterion of properness](https://ncatlab.org/nlab/show/valuative+criterion+of+properness), [proper morphism](https://ncatlab.org/nlab/show/proper+morphism). It says: “For example, the underlying topological space of a separated scheme is typically not Hausdorff.”

**Sources:**

- [Alexander Grothendieck, Éléments de géométrie algébrique II: Étude globale élémentaire de quelques classes de morphismes, Publ. Math. IHÉS 8 (1961) 5–222](http://www.numdam.org/item?id=PMIHES_1961__8__5_0)

### Unique generic points match points with irreducible closed sets

**Remember:** One irreducible closed set, one generic point, no more and no fewer.

*True by definition.* MSC 14A15 (Schemes and morphisms), 54D10. arXiv math.AG, math.GN. Level 3: graduate.

**Definition.** A generic point of a closed set Z is a point whose closure is all of Z.

**Problem.** Every irreducible closed subset of a scheme has exactly one generic point. A constructible subset of an irreducible variety, meaning a finite union of locally closed subsets, contains the generic point exactly when it contains a dense open subset.

**How the definition helps.** In Spec A the closure of a prime p is V(p), the set of primes containing p, so p is the only generic point of V(p) (our own). An affine open meeting Z meets it in a dense irreducible closed subset V(p) of that affine open (our own). Any generic point of Z lies in every open set meeting Z, so it lies in this affine open and equals p (our own). The second claim uses that a dense constructible set in an irreducible variety contains a dense open set (our own).

**Wikipedia:** [Generic point](https://en.wikipedia.org/wiki/Generic_point). It says: “Oscar Zariski, a colleague of Weil's at São Paulo just after World War II, always insisted that generic points should be unique.”

**Sources:** none listed.

### Universally injective morphisms are those injective on field-valued points

**Remember:** Test injectivity on points with values in fields, not on points.

*Rules out counterexamples.* MSC 14A15 (Schemes and morphisms), 12F15. arXiv math.AG. Level 3: graduate.

**Definition.** A morphism f : X → S is universally injective if every base change of f is injective on underlying points. It is radicial if it is injective on points and each residue field extension is purely inseparable. A K-valued point of X, for a field K, is a map Spec K → X.

**Problem.** For a morphism of schemes, three conditions are equivalent: it is injective on K-valued points for every field K, it is universally injective, and it is radicial.

**How the definition helps.** A K-valued point of X is a point with an embedding of its residue field into K, so injectivity on all K-points tests both points and residue fields (our own). Each embedding extends in at most one way, for every K, exactly when the residue field extension is purely inseparable (our own). Radicial maps stay radicial under base change, hence universally injective, and base change to Spec K turns universal injectivity into injectivity on K-points (our own).

**Paper or page:** [Stacks Project, Morphisms, Lemma 29.10.2](https://stacks.math.columbia.edu/tag/01S4). It says: “The following are equivalent: (1) For every field K the induced map Mor(Spec(K), X) → Mor(Spec(K), S) is injective. (2) The morphism f is universally injective. (3) The morphism f is radicial.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 01S4 (Morphisms, Lemma 29.10.2)](https://stacks.math.columbia.edu/tag/01S4)

### Using irrelevant modules, not torsion modules, extends Serre's theorem to all gradings

**Remember:** Quotient by modules with zero sheaf, not by modules killed by powers.

*Rules out counterexamples.* MSC 14A15 (Schemes and morphisms), 14A22, 16W50. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** A finite graded module M over a commutative Noetherian nonnegatively graded ring A is irrelevant if its sheaf on Proj A is zero. Concretely, the degree-zero part of M\[1/f\] is zero for every homogeneous f of positive degree (our own). A torsion module is one killed by a power of the ideal of positive-degree elements.

**Problem.** For every commutative Noetherian nonnegatively graded ring A, the finite graded modules modulo the irrelevant modules form a category equivalent to coherent sheaves on Proj A. With torsion modules in place of irrelevant modules, this needs extra hypotheses such as generation in degree one.

**How the definition helps.** Coherent sheaves are the quotient of finite graded modules by the kernel of sheafification, and that kernel is exactly the irrelevant modules (our own). For A = k\[x\] with deg x = 2, the shift A(1) lives in odd degrees even after inverting x, so it sheafifies to zero though no power of x kills it (our own).

**Paper or page:** [Coherent, Proposition 30.15.3](https://stacks.math.columbia.edu/tag/0BXF), [Coherent, Proposition 30.14.4](https://stacks.math.columbia.edu/tag/0BXD). It says: “Let A be a Noetherian graded ring. Set X = Proj(A). The functor M ↦ M̃ induces an equivalence Mod<sup>fg</sup><sub>A</sub>/Mod<sup>fg</sup><sub>A, irrelevant</sub> ⟶ Coh(𝒪<sub>X</sub>)”

**Sources:** none listed.

### Using prime ideals, not maximal ideals, makes Spec a functor

**Remember:** Pull back a prime and you get a prime, so maps go backwards.

*Makes the theorem clean to state or prove.* MSC 14A15 (Schemes and morphisms), 13A15. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** The spectrum Spec R is the set of prime ideals of a commutative ring R, with closed sets V(I), the primes containing I. A ring map R → S sends each prime of S back to its inverse image, which is again prime.

**Problem.** Every ring homomorphism R → S gives a continuous map Spec S → Spec R. So Spec is a functor that reverses arrows, and with the structure sheaf, affine schemes are commutative rings with the arrows reversed.

**How the definition helps.** Inverse images of primes are prime and compose in reverse order, so Spec reverses arrows (our own). The inverse image of V(I) is V(IS), so the map is continuous (our own). Maximal ideals do not work: under ℤ → ℚ the maximal ideal (0) pulls back to a prime that is not maximal (our own).

**Wikipedia:** [Spectrum of a ring](https://en.wikipedia.org/wiki/Spectrum_of_a_ring). It says: “since the inverse image of a prime ideal by a ring homomorphism is always a prime ideal.”

**Sources:** none listed.

### Using the valuative criterion as the definition makes projective space proper

**Remember:** Divide by a coordinate that divides all the others.

*True by definition. Confidence: medium.* MSC 14A15 (Schemes and morphisms). arXiv math.AG. Level 3: graduate.

**Definition.** Let X → S be a quasi-separated morphism of finite type, and let R be any valuation ring with fraction field K. The valuative criterion says that each map Spec K → X over a given map Spec R → S extends uniquely to Spec R → X. Take this criterion as the definition of a proper morphism.

**Problem.** Projective n-space over any base scheme S is proper over S.

**How the definition helps.** Dividing the homogeneous coordinates of a K-point by an entry of smallest valuation gives coordinates in R with one entry 1 (our own). This is an extension over Spec R, and any two extensions differ by a unit of R, so it is unique (our own). Projective space is quasi-separated and of finite type over S, so the criterion makes it proper (our own).

**Paper or page:** [Constructions, Lemma 27.13.4](https://stacks.math.columbia.edu/tag/01NH). It says: “satisfies the existence and uniqueness parts of the valuative criterion”

**Sources:** none listed.

### Algebraic spaces allow quotients by free finite group actions

**Remember:** Present the quotient by an equivalence relation with étale projections.

*Makes the theorem clean to state or prove.* MSC 14A20 (Generalizations (algebraic spaces, stacks)), 14L30. arXiv math.AG. Level 3: graduate.

**Definition.** An algebraic space is the quotient of a scheme U by an equivalence relation R ⇉ U whose two projections are étale, taken as a sheaf in the étale topology. An étale map is the algebraic analogue of a local homeomorphism.

**Problem.** The quotient of an algebraic space by a free action of a finite group is an algebraic space. The quotient of a scheme by such an action need not be a scheme.

**How the definition helps.** A free finite group action gives an equivalence relation whose two projections are étale (our own). Pulling the relation back to a scheme atlas gives an étale scheme presentation of the quotient (our own). Hironaka’s example, a threefold with a free involution, has a quotient that is not a scheme (our own).

**Wikipedia:** [Algebraic space](https://en.wikipedia.org/wiki/Algebraic_space), [Hironaka's example](https://en.wikipedia.org/wiki/Hironaka%27s_example). It says: “the quotient of an algebraic space by a discrete group acting freely is an algebraic space, but the quotient of a scheme by a discrete group acting freely need not be a scheme (even if the group is finite).”

**Sources:**

- [Donald Knutson, Algebraic Spaces, Lecture Notes in Mathematics 203 (1971)](https://doi.org/10.1007/BFb0059750)

### Moduli stacks give fine moduli spaces for objects with automorphisms

**Remember:** A stack remembers the automorphisms that a space would have to forget.

*Makes the theorem clean to state or prove.* MSC 14A20 (Generalizations (algebraic spaces, stacks)), 14D22. arXiv math.AG. Level 3: graduate.

**Definition.** A moduli stack assigns to each test scheme S the groupoid of families over S, that is, the families together with their isomorphisms. Families pull back along maps of test schemes. Families and isomorphisms glue along covers, a property called descent.

**Problem.** A moduli problem with a nontrivial automorphism, such as that of elliptic curves, has no scheme whose maps from S match the groupoid of families over S. The moduli stack does: families over S match maps from S, and isomorphisms of families match isomorphisms of maps.

**How the definition helps.** Maps from S to a scheme form a set, a groupoid with only identity arrows, so they cannot match a groupoid with a nonidentity automorphism (our own). The stack retains these arrows, and the groupoid form of Yoneda identifies its S-families with maps from S (our own).

**nLab:** [moduli space](https://ncatlab.org/nlab/show/moduli+space), [Deligne-Mumford stack](https://ncatlab.org/nlab/show/Deligne-Mumford+stack), [algebraic stack](https://ncatlab.org/nlab/show/algebraic+stack). It says: “A type of objects that has nontrivial automorphisms cannot have a fine moduli space.”

**Sources:**

- [Pierre Deligne, David Mumford, The irreducibility of the space of curves of given genus, Publications Mathématiques de l'IHÉS 36 (1969) 75–109](https://doi.org/10.1007/BF02684599)

### Quotient stacks remember equivariant cohomology

**Remember:** The quotient stack keeps the stabilisers that the orbit space throws away.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14A20 (Generalizations (algebraic spaces, stacks)), 14L30, 14F43. arXiv math.AG, math.AT. Level 3: graduate.

**Definition.** For a Lie group G acting on X, the quotient stack \[X/G\] assigns to U principal G-bundles over U with equivariant maps to X. Its arrows are bundle isomorphisms over U commuting with those maps.

**Problem.** Let a Lie group G act on a manifold X, not necessarily freely. The cohomology of the quotient stack \[X/G\] is the equivariant cohomology of X.

**How the definition helps.** The action groupoid presents the quotient stack, so its classifying space computes stack cohomology (our own). The bar construction identifies that space up to homotopy with EG ×<sub>G</sub> X, whose cohomology defines Borel equivariant cohomology (our own).

**nLab:** [derived stack](https://ncatlab.org/nlab/show/derived+stack), [quotient stack](https://ncatlab.org/nlab/show/quotient+stack). It says: “The cohomology of the stack is then indeed the equivariant cohomology of the original manifold.”

**Sources:**

- [Jochen Heinloth, Notes on differentiable stacks, Mathematisches Institut, Seminars, Universität Göttingen (2004–05) 1–32](https://math.nyu.edu/~tschinke/WS04/pdf/heinloth.pdf)

### Nilpotents let tangent vectors be maps from the dual numbers

**Remember:** A tangent vector is a point that remembers one first-order direction.

*True by definition.* MSC 14B10 (Infinitesimal methods in algebraic geometry), 14A15. arXiv math.AG. Level 3: graduate.

**Definition.** The tangent space at a K-rational point x is the dual of 𝔪/𝔪², where 𝔪 is the maximal ideal of the local ring at x. The dual numbers K\[ε\]/(ε²) have ε² = 0, so maps from them see 𝔪 only modulo 𝔪².

**Problem.** K-maps from Spec K\[ε\]/(ε²) to a K-scheme X correspond to K-rational points equipped with tangent vectors. Every K-morphism therefore induces maps on tangent spaces at corresponding rational points.

**How the definition helps.** A local K-algebra map to K\[ε\]/(ε²) has the form a ↦ a(x) + ελ(a − a(x)), and it respects products exactly when λ is a functional on 𝔪 that kills 𝔪² (our own). Composition then gives the maps on tangent spaces (our own).

**Wikipedia:** [Zariski tangent space](https://en.wikipedia.org/wiki/Zariski_tangent_space). It says: “morphisms from Spec K\[t\]/(t²) to a scheme X over K correspond to a choice of a rational point x ∈ X(k) and an element of the tangent space at x.”

**Sources:** none listed.

### Schlessinger's criterion uses hulls instead of representability

**Remember:** A hull covers all deformations and matches them at first order.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14B12 (Local deformation theory, Artin approximation, etc.), 14D15. arXiv math.AG. Level 3: graduate.

**Definition.** A hull of a deformation functor F on local Artin k-algebras is a complete Noetherian local k-algebra R with a map Hom(R,−) → F. The map must be formally smooth, lifting along surjections, and bijective on the dual numbers k\[ε\]/(ε²).

**Problem.** A deformation functor F has a hull exactly when Schlessinger’s conditions hold: the gluing conditions H1 and H2, and H3, a finite-dimensional tangent space. F is prorepresentable, that is, isomorphic to some Hom(R,−), exactly when the stronger gluing condition H4 holds as well.

**How the definition helps.** A hull asks only for smooth lifting and a match on tangent spaces, not for a bijection on every Artin algebra (our own). So Schlessinger can give a hull exactly under H1–H3, while full prorepresentability needs the extra uniqueness condition H4 (our own).

**nLab:** [deformation functor](https://ncatlab.org/nlab/show/deformation+functor). It says: “The main theorem of Schlessinger's paper says that (H1), (H2), and (H3) are satisfied if and only if F has a hull.”

**Sources:**

- [Michael Schlessinger, Functors of Artin rings, Transactions of the American Mathematical Society 130 (1968) 208–222](https://doi.org/10.1090/S0002-9947-1968-0217093-3)

### Defining supported cohomology as a mapping fiber makes the localization sequence automatic

**Remember:** A mapping fiber always comes with its long exact sequence.

*True by definition. Confidence: medium.* MSC 14B15 (Local cohomology and algebraic geometry), 14F06. arXiv math.AG. Level 3: graduate.

**Definition.** Let Z be closed in X with open complement U, and let ℱ be a sheaf of abelian groups on X. The supported cohomology complex is the mapping fiber of restriction RΓ(X,ℱ) → RΓ(U,ℱ\|U), that is, its cone shifted by −1.

**Problem.** Cohomology with support in Z fits in a long exact sequence with the cohomology of X and of U. In derived terms, the three form a distinguished triangle.

**How the definition helps.** Every mapping fiber sits in a distinguished triangle with the map’s source and target, so the long exact sequence comes for free (our own). The real work is showing that this fiber is the derived functor of sections supported in Z (our own). On an injective sheaf, restriction to U is onto, so the kernel already computes the fiber (our own).

**Paper or page:** [Cohomology, Lemma 20.34.5](https://stacks.math.columbia.edu/tag/0G71). It says: “There is a distinguished triangle”

**Sources:** none listed.

### Defining smoothness by lifting makes base change stability automatic

**Remember:** Lift across every affine nilpotent thickening and require local finite presentation.

*True by definition.* MSC 14B25 (Local structure of morphisms in algebraic geometry: étale, flat, etc.), 14B10. arXiv math.AG. Level 3: graduate.

**Definition.** An S-scheme X is smooth if it is locally of finite presentation and lifts along nilpotent thickenings. That is, for every affine S-scheme T and closed subscheme T₀ cut out by a nilpotent ideal, every S-map T₀ → X extends to T.

**Problem.** Smooth morphisms are stable under base change and composition.

**How the definition helps.** After base change, lift the X-component and pair it with the given map to the new base (our own). For a composite, lift first to the intermediate scheme, then over that lift to the source (our own). Local finite presentation is stable under both operations (our own).

**Wikipedia:** [Smooth morphism](https://en.wikipedia.org/wiki/Smooth_morphism), [Étale morphism](https://en.wikipedia.org/wiki/%C3%89tale_morphism). It says: “One can define smoothness without reference to geometry.”

**Sources:**

- [Alexander Grothendieck, Éléments de géométrie algébrique IV, quatrième partie, Publications Mathématiques de l'IHÉS 32 (1967)](https://doi.org/10.1007/BF02732123)

### Flatness keeps fibre dimension and Hilbert polynomial constant in families

**Remember:** Flat means tensoring with every stalk keeps injections injective.

*Makes the theorem clean to state or prove.* MSC 14B25 (Local structure of morphisms in algebraic geometry: étale, flat, etc.), 14D05. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** A morphism f from X to S is flat if 𝒪<sub>X</sub>,x is flat over 𝒪<sub>S</sub>,f(x) for every x ∈ X. An A-module is flat if tensoring with it preserves every injection of A-modules.

**Problem.** For a flat morphism of locally Noetherian schemes, the local dimension at a point x is the local dimension of the base plus that of the fibre. In a flat family of closed subschemes of projective space over a connected locally Noetherian base, all fibres have the same Hilbert polynomial.

**How the definition helps.** Flat local maps satisfy going down, which gives the dimension formula (our own). For a flat projective family, the pushforward of the m-th twist of the structure sheaf is locally free for large m (our own). Its rank is the value at m of the Hilbert polynomial of each fibre, so this polynomial is locally constant, and constant on a connected base (our own). The coefficients of the Hilbert polynomial determine degree and arithmetic genus, so all fibres share these too (our own).

**Wikipedia:** [Flat morphism](https://en.wikipedia.org/wiki/Flat_morphism). It says: “Another non-example of a flat morphism is a blowup since a flat morphism necessarily has equi-dimensional fibers.”

**Sources:**

- [Jean-Pierre Serre, Géométrie algébrique et géométrie analytique, Annales de l'Institut Fourier 6 (1956) 1–42](https://doi.org/10.5802/aif.59)

### Open immersions are exactly the universally injective étale morphisms

**Remember:** Étale and injective after every base change means an open subscheme.

*Rules out counterexamples.* MSC 14B25 (Local structure of morphisms in algebraic geometry: étale, flat, etc.), 14A15. arXiv math.AG. Level 3: graduate.

**Definition.** A morphism is étale if it is flat, locally of finite presentation, and its fibres are disjoint unions of spectra of finite separable field extensions. It is universally injective if it stays injective on points after every base change. A monomorphism is a morphism f such that two maps into its source are equal whenever their composites with f are equal.

**Problem.** A morphism of schemes is an open immersion exactly when it is étale and universally injective. It is also one exactly when it is a flat monomorphism, locally of finite presentation.

**How the definition helps.** Universal injectivity makes the diagonal surjective, and an étale map has an open immersion as its diagonal (our own). So the diagonal is an isomorphism, which says that the map is a monomorphism (our own). A flat map locally of finite presentation is open, so a flat monomorphism X → Y of this kind maps onto an open subscheme U (our own). The pullback of X → U along itself is an isomorphism, and faithfully flat descent then makes X → U an isomorphism (our own).

**Paper or page:** [Stacks Project, Etale, Theorem 41.14.1](https://stacks.math.columbia.edu/tag/025G). It says: “Let f : X → Y be a morphism of schemes. The following are equivalent: (1) f is an open immersion, (2) f is universally injective and étale, and (3) f is a flat monomorphism, locally of finite presentation.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 025G (Etale, Theorem 41.14.1)](https://stacks.math.columbia.edu/tag/025G)

### The étale topology gives algebraic geometry an inverse function theorem

**Remember:** Étale maps are local isomorphisms once étale maps count as neighbourhoods.

*Makes the theorem clean to state or prove.* MSC 14B25 (Local structure of morphisms in algebraic geometry: étale, flat, etc.), 14F20. arXiv math.AG. Level 3: graduate.

**Definition.** A morphism is étale if it is flat, locally of finite presentation and unramified, which means that its relative differentials vanish. A family of étale maps covers its target in the étale topology if their images together contain every point.

**Problem.** For a morphism between smooth varieties over a field, an invertible differential at a geometric point makes the morphism an étale-local isomorphism there. A finite étale morphism becomes a disjoint union of copies of the base étale-locally.

**How the definition helps.** The differential criterion makes the morphism étale near the chosen point (our own). After pulling an étale morphism back along itself, its diagonal is an open section giving a local inverse (our own). The étale splitting theorem trivializes all sheets of a finite étale map on a common étale cover (our own).

**Wikipedia:** [Étale morphism](https://en.wikipedia.org/wiki/%C3%89tale_morphism). It says: “However, there is no (Zariski-)local inverse of f, just because the square root is not an algebraic map, not being given by polynomials. However, there is a remedy for this situation, using the étale topology.”

**Sources:**

- [Alexander Grothendieck, Michèle Raynaud, Revêtements étales et groupe fondamental (SGA 1), Lecture Notes in Mathematics 224 (1971)](https://doi.org/10.1007/BFb0058656)

### Unique lifts cancel formally unramified maps from formally étale composites

**Remember:** Étale means exactly one lift; unramified means at most one.

*True by definition.* MSC 14B25 (Local structure of morphisms in algebraic geometry: étale, flat, etc.), 13B40. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** For a map X → Y, take an affine scheme T′ and a closed subscheme T cut out by an ideal of square zero. A lifting problem gives maps T → X and T′ → Y that agree on T, and asks for a map T′ → X compatible with both. The map X → Y is formally étale if every lifting problem has exactly one solution, and formally unramified if each has at most one.

**Problem.** Let X → Y → Z be maps of schemes. If Y → Z is formally unramified and X → Z is formally étale, then X → Y is formally étale.

**How the definition helps.** Given a problem over Y, compose to Z and use formal étaleness of X → Z to get a lift T′ → X (our own). Its composite T′ → Y agrees with the given one on T and over Z, so formal unramifiedness of Y → Z makes them equal (our own). A second lift over Y would be a second lift over Z, so the lift is unique (our own).

**nLab:** [formally étale morphism](https://ncatlab.org/nlab/show/formally+%C3%A9tale+morphism). It says: “If there exists at most one such extension, it is called a formally unramified morphism. The formally étale morphisms are precisely those that are both formally smooth and formally unramified.”

**Paper or page:** [Spaces More Morphisms, Lemma 76.13.8](https://stacks.math.columbia.edu/tag/04G5). It says: “If b ∘ a is formally étale then a is formally étale.”

**Sources:**

- [The Stacks Project, Lemma 76.13.8, Tag 04G5](https://stacks.math.columbia.edu/tag/04G5)
- [The Stacks Project, Lemma 37.8.9, Tag 02HM](https://stacks.math.columbia.edu/tag/02HM)

### Unique lifts split formal étaleness into formal smoothness and formal unramifiedness

**Remember:** Exactly one lift is at least one lift and at most one lift.

*True by definition.* MSC 14B25 (Local structure of morphisms in algebraic geometry: étale, flat, etc.), 13B40. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** For every square-zero closed immersion of affine schemes T ⊂ T′, take a Y-map T → X and a compatible map T′ → Y. A lift is a Y-map T′ → X extending the first map. Formal smoothness requires existence, formal unramifiedness requires uniqueness whenever lifts exist, and formal étaleness requires exactly one lift in every diagram.

**Problem.** A map of schemes is formally étale exactly when it is formally smooth and formally unramified.

**How the definition helps.** In each diagram, exactly one lift exists precisely when at least one exists and at most one exists.

**nLab:** [formally étale morphism](https://ncatlab.org/nlab/show/formally+%C3%A9tale+morphism). It says: “If there exists at least one such infinitesimal extension, it is called a formally smooth morphism. If there exists at most one such extension, it is called a formally unramified morphism.”

**Paper or page:** [More Morphisms, Lemma 37.11.4](https://stacks.math.columbia.edu/tag/02HH). It says: “Then f is formally étale if and only if f is formally smooth and formally unramified.”

**Sources:**

- [The Stacks Project, Lemma 37.11.4, Tag 02HH](https://stacks.math.columbia.edu/tag/02HH)
- [The Stacks Project, Lemma 37.8.9, Tag 02HM](https://stacks.math.columbia.edu/tag/02HM)
- [The Stacks Project, Lemma 37.11.7, Tag 02H6](https://stacks.math.columbia.edu/tag/02H6)
- [The Stacks Project, Lemma 37.6.8, Tag 02HE](https://stacks.math.columbia.edu/tag/02HE)

### Unramified with finite type only makes every closed immersion unramified

**Remember:** Finite type and zero differentials suffice, while G-unramified also requires finite presentation.

*True by definition.* MSC 14B25 (Local structure of morphisms in algebraic geometry: étale, flat, etc.), 14A15, 13N05. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** A scheme morphism is unramified if it is locally of finite type and its sheaf of relative differentials vanishes. A G-unramified morphism also has local finite presentation.

**Problem.** Every closed immersion is unramified. A closed immersion is G-unramified, which is the definition of unramified in EGA, exactly when its ideal sheaf is of finite type.

**How the definition helps.** Locally a closed immersion comes from a quotient A → A/I, which needs no algebra generators and has zero relative differentials (our own). This quotient has finite presentation over A exactly when I is finitely generated.

**Wikipedia:** [Unramified morphism](https://en.wikipedia.org/wiki/Unramified_morphism). It says: “an unramified morphism is a morphism f: X → Y of schemes such that (a) it is locally of finite presentation and (b)”

**Paper or page:** [Stacks Project, Morphisms, Lemma 29.35.8](https://stacks.math.columbia.edu/tag/02GC). It says: “A closed immersion i : Z → X is unramified. It is G-unramified if and only if the associated quasi-coherent sheaf of ideals … is of finite type (as an 𝒪ₓ-module).”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 02GC (Morphisms, Lemma 29.35.8)](https://stacks.math.columbia.edu/tag/02GC)
- [M. Raynaud, Anneaux locaux henséliens, Lecture Notes in Mathematics 169, Springer (1970)](https://doi.org/10.1007/bfb0069571)

### Flat subschemes with fixed Hilbert polynomial form the Hilbert functor

**Remember:** Classify flat families of closed subschemes with fixed Hilbert polynomial.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14C05 (Parametrization (Chow and Hilbert schemes)), 14D20. arXiv math.AG. Level 3: graduate.

**Definition.** Fix projective space over a field and a polynomial P. The Hilbert functor assigns each base scheme T the flat, finitely presented closed subschemes of projective space over T with fibrewise Hilbert polynomial P.

**Problem.** The Hilbert functor is represented by a projective scheme, the Hilbert scheme (Grothendieck). So every flat family of closed subschemes with Hilbert polynomial P is pulled back from one universal family.

**How the definition helps.** Grothendieck’s theorem gives a projective scheme H representing the functor, and its identity map corresponds to a universal family. Every flat family over T is then the pullback along its map T → H. Flatness allows nonreduced fibres, such as the double point formed when two points collide (our own example).

**Wikipedia:** [Hilbert scheme](https://en.wikipedia.org/wiki/Hilbert_scheme). It says: “H is universal with respect to all flat families of subschemes of X having Hilbert polynomial P.”

**Sources:**

- [Alexander Grothendieck, Techniques de construction et théorèmes d'existence en géométrie algébrique IV, les schémas de Hilbert, Séminaire Bourbaki 6 (1960–1961), exposé 221](http://www.numdam.org/item/SB_1960-1961__6__249_0/)

### Pure motives are the universal target of Weil cohomologies

**Remember:** A motive is a variety cut into pieces by idempotent correspondences.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14C15 ((Equivariant) Chow groups and rings; motives). arXiv math.AG. Level 3: graduate.

**Definition.** A rational Chow motive (X,p) is a smooth projective variety X of pure dimension d with a projector p. Here p is a correspondence, that is, a rational Chow class of codimension d on X × X, with p ∘ p = p under composition. Finite direct sums and integer Tate twists of such pairs are also motives, and maps between motives are correspondences.

**Problem.** Every Weil cohomology, a cohomology theory with Poincaré duality, a Künneth formula and cycle classes, factors through rational Chow motives. The factorization is unique up to canonical isomorphism, compatibly with its action on correspondences.

**How the definition helps.** Every Weil cohomology lets correspondences act through the cycle class map, so it can send (X,p) to the image of p acting on the cohomology of X (our own). A Tate twist goes to the matching cohomological twist. These rules fix the realization functor up to canonical isomorphism.

**nLab:** [pure motive](https://ncatlab.org/nlab/show/pure+motive), [motive](https://ncatlab.org/nlab/show/motive), [Chow motive](https://ncatlab.org/nlab/show/Chow+motive). It says: “such that every good cohomology theory factors through the functor M.”

**Sources:**

- [Tony Scholl, Classical motives, in: Motives, Seattle 1991, Proc. Symp. Pure Math. 55 part 1 (1994) 163–187](https://www.dpmms.cam.ac.uk/~ajs1005/preprints/classical_motives.pdf)
- [James S. Milne, Motives — Grothendieck's Dream (2012)](https://www.jmilne.org/math/xnotes/MOT.pdf)

### Rational equivalence makes Chow groups match K-theory rationally

**Remember:** Identify cycles differing by sums of divisors of rational functions.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14C15 ((Equivariant) Chow groups and rings; motives), 14C35, 14C40. arXiv math.AG, math.KT. Level 3: graduate.

**Definition.** The Chow group is algebraic cycles, finite integer sums of subvarieties, modulo rational equivalence. A cycle is rationally equivalent to zero when it is a sum of divisors of rational functions on subvarieties one dimension higher.

**Problem.** For a smooth quasi-projective scheme X over a field, the Chern character identifies K₀(X) ⊗ ℚ with CH\*(X) ⊗ ℚ. Here K₀(X) is the group generated by vector bundles, with a relation for each short exact sequence, and CH\*(X) is the sum of the Chow groups.

**How the definition helps.** Rational equivalence is the relation K-theory already imposes: the divisor of a function f on W is the leading term of the class of 𝒪<sub>W</sub>/f, which is zero in K₀ (our own). The Chern character, made an isomorphism rationally by Riemann–Roch for smooth X, then gives the identification.

**Wikipedia:** [Chow group](https://en.wikipedia.org/wiki/Chow_group). It says: “This isomorphism shows the importance of rational equivalence, compared to any other adequate equivalence relation on algebraic cycles.”

**Sources:**

- [Armand Borel, Jean-Pierre Serre, Le théorème de Riemann-Roch, Bulletin de la Société Mathématique de France (1958) 97–136](https://doi.org/10.24033/bsmf.1500)

### Virtual classes of zero loci push forward to top Chern classes

**Remember:** Excess zero loci still count c<sub>top</sub> of the bundle.

*True by definition.* MSC 14C17 (Intersection theory, characteristic classes, intersection multiplicities in algebraic geometry), 14N35. arXiv math.AG. Level 3: graduate.

**Definition.** Let s be a section of a rank-r vector bundle E on a smooth variety Y, with zero scheme X. The virtual class \[X\]<sup>vir</sup> of X is Fulton's localized top Chern class. It is the normal cone of X in Y, which lies inside E restricted to X, intersected with the zero section.

**Problem.** The pushforward of \[X\]<sup>vir</sup> to Y is c<sub>r</sub>(E) ∩ \[Y\], where c<sub>r</sub> is the top Chern class, whatever the actual dimension of X. So after pushforward the virtual class does not depend on the section, and it equals \[X\] when s meets the zero section transversely.

**How the definition helps.** The localized class refines the self-intersection of the zero section of E. So pushing it to Y forgets the refinement and leaves c<sub>r</sub>(E) ∩ \[Y\], which is Fulton's Proposition 14.1 (our own). The work went into Fulton and MacPherson's deformation to the normal cone, which builds such refined intersections (our own). Behrend and Fantechi showed that their general virtual class, for the obstruction theory \[E<sup>∨\|<sub>X</sub></sup> → Ω<sub>Y</sub>\|<sub>X</sub>\], agrees with this one (our own).

**nLab:** [virtual fundamental class](https://ncatlab.org/nlab/show/virtual+fundamental+class). It says: “The correct class to work with is then the top Chern class of the vector bundle (cf. Fulton ch.14), which could be called the virtual class of the zero locus.”

**Sources:**

- [W. Fulton, Intersection Theory, 2nd ed., Springer (1998)](https://doi.org/10.1007/978-1-4612-1700-8)
- [K. Behrend, B. Fantechi, The intrinsic normal cone, Invent. Math. 128 (1997) 45–88](https://doi.org/10.1007/s002220050136)

### Ampleness through powers can be tested by intersection numbers

**Remember:** Take effective curves, identify equal degrees, and close their cone.

*Makes the theorem clean to state or prove.* MSC 14C20 (Divisors, linear systems, invertible sheaves), 14C17. arXiv math.AG. Level 3: graduate.

**Definition.** The closed cone of curves of a projective scheme is the closure of the cone spanned by effective curves, in the real space of curve classes. Two curves give the same class when every line bundle has the same degree on them. A line bundle is ample if some positive tensor power of it embeds the scheme in projective space.

**Problem.** On a projective scheme, a line bundle is ample exactly when it is positive on every nonzero class in the closed cone of curves (Kleiman). So ampleness depends only on the degrees of the bundle on curves.

**How the definition helps.** Degree is a linear function on this space, so positivity on the cone depends only on degrees on curves (our own). Kleiman’s criterion says that strict positivity on its nonzero classes is equivalent to ampleness.

**Wikipedia:** [Ample line bundle](https://en.wikipedia.org/wiki/Ample_line_bundle). It says: “An ample line bundle on a projective variety X has positive degree on every curve in X. The converse is not quite true, but there are corrected versions of the converse, the Nakai–Moishezon and Kleiman criteria for ampleness.”

**Sources:**

- [Steven L. Kleiman, Toward a numerical theory of ampleness, Annals of Mathematics 84 (1966) 293–344](https://doi.org/10.2307/1970447)

### Asking relative divisors to be flat lets them restrict to fibres

**Remember:** Flat over the base, so every fibre gets a divisor.

*Rules out counterexamples. Confidence: medium.* MSC 14C20 (Divisors, linear systems, invertible sheaves), 14B25. arXiv math.AG. Level 3: graduate.

**Definition.** A relative effective Cartier divisor for X → S is a closed subscheme D of X cut out locally by one non-zero-divisor, such that D is flat over S.

**Problem.** Let D be a relative effective Cartier divisor for X → S. After any base change S′ → S, the pullback of D is again an effective Cartier divisor, so D restricts to a divisor on each fibre.

**How the definition helps.** Flatness of D keeps the sequence 0 → 𝒪(−D) → 𝒪<sub>X</sub> → 𝒪<sub>D</sub> → 0 exact after base change, so the pulled-back equation is still a non-zero-divisor (our own). Without flatness this fails: over the x-axis, the divisor x = 0 in the plane has equation zero on the fibre over 0 (our own).

**Wikipedia:** [Divisor (algebraic geometry)](https://en.wikipedia.org/wiki/Divisor_%28algebraic_geometry%29). It says: “A relative effective Cartier divisor for X over S is an effective Cartier divisor D on X which is flat over S.”

**Sources:** none listed.

### Defining twists as tensor powers of 𝒪(1) makes their degrees add

**Remember:** Twists are powers of 𝒪(1), so exponents add.

*True by definition. Confidence: medium.* MSC 14C20 (Divisors, linear systems, invertible sheaves), 14A15. arXiv math.AG. Level 3: graduate.

**Definition.** On projective space, define 𝒪(n) as the nth tensor power of the line bundle 𝒪(1), using the dual of 𝒪(1) for negative n.

**Problem.** On projective space, 𝒪(a) ⊗ 𝒪(b) ≅ 𝒪(a + b) for all integers a and b.

**How the definition helps.** Then 𝒪(a) ⊗ 𝒪(b) has a + b factors of 𝒪(1) after cancelling copies of 𝒪(1) against its dual, a tensor inverse because 𝒪(1) is a line bundle (our own). The work moves into the Stacks Project comparison: this tensor power agrees with the graded shift of the polynomial ring when degree-one elements cover the space.

**Wikipedia:** [Coherent sheaf](https://en.wikipedia.org/wiki/Coherent_sheaf). It says: “We can also find that the tensor product of the line bundles 𝒪ₓ(a) ⊗ 𝒪ₓ(b) ≅ 𝒪ₓ(a+b)”

**Paper or page:** [Constructions, Lemma 27.10.3](https://stacks.math.columbia.edu/tag/01MT). It says: “In particular, these maps induce isomorphisms 𝒪ₓ(1)⊗ⁿ ≅ 𝒪ₓ(n)”

**Sources:** none listed.

### Defining zero schemes by test maps makes them commute with pullback

**Remember:** A map lands in the zero scheme when it kills the section.

*True by definition. Confidence: medium.* MSC 14C20 (Divisors, linear systems, invertible sheaves), 14A15. arXiv math.AG. Level 3: graduate.

**Definition.** The zero scheme Z(s) of a section s of a line bundle ℒ on X is defined by test maps: a map f into X factors through Z(s) exactly when the pullback f\*s is zero.

**Problem.** Take any map f from Y to X. The zero scheme of f\*s is the fiber product of Y with Z(s) over X.

**How the definition helps.** A map T → Y kills the pullback of f\*s exactly when the composite T → X kills the pullback of s, so both schemes have the same test maps and are equal (our own). The work moves into showing that the local equations of s cut out a closed subscheme with this property, also for test schemes with nilpotents (Stacks Project, Divisors, Lemma 31.14.9).

**Paper or page:** [Divisors, Lemma 31.14.9](https://stacks.math.columbia.edu/tag/02OR). It says: “we have f∗s = 0 in Γ(Y, f∗ℒ) if and only if f factors through Z(s).”

**Sources:** none listed.

### Determinants give hypersurface adjunction

**Remember:** Ambient top forms equal top forms of D times the conormal line.

*True by definition.* MSC 14C20 (Divisors, linear systems, invertible sheaves), 32L05. arXiv math.AG, math.CV. Level 3: graduate.

**Definition.** The canonical bundle is the line bundle of top-degree holomorphic forms, the determinant of the cotangent bundle. For a smooth hypersurface D, the conormal bundle, functions vanishing on D modulo products of two such, is the line bundle 𝒪(−D) restricted to D.

**Problem.** Let D be a smooth hypersurface in a complex manifold X. Its canonical bundle is the restriction to D of the ambient canonical bundle tensored with the line bundle of D.

**How the definition helps.** Determinants multiply along exact sequences, so the conormal sequence 0 → 𝒪(−D)\|<sub>D</sub> → Ω<sub>X</sub>\|<sub>D</sub> → Ω<sub>D</sub> → 0 gives K<sub>X</sub>\|<sub>D</sub> ≅ 𝒪(−D)\|<sub>D</sub> ⊗ K<sub>D</sub> (our own). Moving the conormal factor across gives K<sub>D</sub> ≅ (K<sub>X</sub> ⊗ 𝒪(D))\|<sub>D</sub>.

**Wikipedia:** [Adjunction formula](https://en.wikipedia.org/wiki/Adjunction_formula). It says: “The conormal bundle I/I² is i\*O(−D), which, combined with the formula above, gives”

**Paper or page:** [Lipschitz geometry of complex surface germs via inner rates of primary ideals](https://arxiv.org/abs/2407.14265v2). It says: “Let S be a complex surface and C ⊂ S be a compact Riemann surface embedded in S.”

**Sources:** none listed.

### Factorial schemes make Weil divisors and Cartier divisors the same

**Remember:** Unique factorization gives every codimension-one prime one local equation.

*Makes the theorem clean to state or prove.* MSC 14C20 (Divisors, linear systems, invertible sheaves), 14M05, 14C22. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** A Noetherian scheme is locally factorial if every local ring is a unique factorization domain. A Weil divisor is an integer sum of prime divisors, which are the integral closed subschemes of codimension one. A Cartier divisor is a divisor that locally has one equation.

**Problem.** On a locally factorial Noetherian scheme, every Weil divisor is Cartier. So if the scheme is also integral and separated, its divisor class group equals its Picard group, which can fail on singular schemes.

**How the definition helps.** In a unique factorization domain each height-one prime has one generator, and a product of powers of these generators is a local equation for any Weil divisor. On an integral separated scheme, Cartier divisors modulo principal ones classify line bundles (our own). On the quadric cone xy = z², the line x = z = 0 is not Cartier (our own).

**Wikipedia:** [Divisor (algebraic geometry)](https://en.wikipedia.org/wiki/Divisor_%28algebraic_geometry%29). It says: “On singular varieties, this property can also fail, and so one has to distinguish between codimension-1 subvarieties and varieties which can locally be defined by one equation.”

**Sources:** none listed.

### Removing codimension-two sets keeps divisor classes, so canonical divisors exist

**Remember:** Divisors only see codimension one, so small bad sets do not matter.

*Makes the theorem clean to state or prove.* MSC 14C20 (Divisors, linear systems, invertible sheaves), 14M05. arXiv math.AG. Level 3: graduate.

**Definition.** On a normal variety X, the class group Cl(X) is the group of integer sums of prime divisors, the codimension-one subvarieties, modulo divisors of nonzero rational functions.

**Problem.** For a closed subset Z of codimension at least two in a normal variety X, restriction identifies Cl(X) with Cl(X − Z). Over a perfect field, the canonical class of the smooth locus therefore extends uniquely to X.

**How the definition helps.** Removing Z of codimension at least two keeps every prime divisor, its local ring and the function field, so restriction is a bijection on divisors and on principal relations (our own). Over a perfect field a normal variety is smooth in codimension one, so the singular locus has codimension at least two and the canonical class extends.

**Wikipedia:** [Divisor (algebraic geometry)](https://en.wikipedia.org/wiki/Divisor_%28algebraic_geometry%29). It says: “If Z has codimension at least 2 in X, then the restriction Cl(X) → Cl(X − Z) is an isomorphism.”

**Sources:**

- [Oscar Zariski, Some results in the arithmetic theory of algebraic varieties, American Journal of Mathematics 61 (1939) 249–294](https://doi.org/10.2307/2371499)

### Treating Cartier divisors as line bundles with sections makes sums tensor products

**Remember:** Multiplying local equations is tensoring their sections.

*True by definition. Confidence: medium.* MSC 14C20 (Divisors, linear systems, invertible sheaves). arXiv math.AG. Level 3: graduate.

**Definition.** View an effective Cartier divisor D as a line bundle 𝒪(D) with a section whose local equations are non-zero-divisors, up to isomorphism preserving the section. The sum D₁ + D₂ is then the tensor product of the bundles, with the product of the sections.

**Problem.** For effective Cartier divisors D₁ and D₂, exactly one isomorphism 𝒪(D₁) ⊗ 𝒪(D₂) ≅ 𝒪(D₁ + D₂) carries their tensor section to the canonical section.

**How the definition helps.** Under this view the tensor product of the two pairs is the pair for D₁ + D₂, which gives the isomorphism (our own). It is unique because a local unit u with u·s = s must be 1, as the local equation s is a non-zero-divisor (our own).

**Paper or page:** [Divisors, Lemma 31.14.4](https://stacks.math.columbia.edu/tag/02OP). It says: “Let D = D₁ + D₂. Then there is a unique isomorphism”

**Sources:** none listed.

### Properness algebraizes holomorphic line bundles

**Remember:** Proper means compact analytically, and compactness is where GAGA works.

*Rules out counterexamples.* MSC 14C22 (Picard groups), 32L05. arXiv math.AG, math.CV. Level 3: graduate.

**Definition.** A complex variety is proper exactly when its analytic space, the same space with holomorphic functions allowed in place of regular ones, is compact.

**Problem.** Every holomorphic line bundle on the analytic space of a proper complex variety comes from an algebraic line bundle. This fails on the product of two punctured complex lines.

**How the definition helps.** Proper GAGA turns holomorphic line bundles on a compact analytic space into algebraic ones. On (ℂ\*)², algebraic line bundles are trivial because the Laurent polynomial ring is factorial (our own). Analytic line bundles there form H²((ℂ\*)², ℤ) ≅ ℤ, by Cartan’s theorem B and the exponential sequence (our own).

**nLab:** [GAGA](https://ncatlab.org/nlab/show/GAGA). It says: “Typically GAGA-type theorems hold for proper (compact) varieties, but not for non-proper varieties.”

**Sources:**

- [Jean-Pierre Serre, Géométrie algébrique et géométrie analytique (1956), Théorèmes 2 and 3](https://doi.org/10.5802/aif.59)

### The relative Picard functor divides out line bundles from the base

**Remember:** Divide out line bundles from the base, because they vanish locally there.

*Rules out counterexamples.* MSC 14C22 (Picard groups), 14A15. arXiv math.AG. Level 3: graduate.

**Definition.** The relative Picard functor of f: X → S sends an S-scheme T to the line bundles on X<sub>T</sub> = X ×<sub>S</sub> T modulo those pulled back from T, and then sheafifies in the fppf topology.

**Problem.** The functor T ↦ Pic(X<sub>T</sub>) can fail to be a sheaf and hence fail to be representable. For projective flat families of finite presentation with geometrically integral fibres over a locally Noetherian base, the relative Picard functor is representable by a scheme.

**How the definition helps.** When X = S, a nontrivial line bundle on T becomes trivial on a cover, so the naive functor T ↦ Pic(X<sub>T</sub>) breaks the sheaf condition (our own). Dividing out pulled-back bundles and sheafifying removes this failure. Grothendieck’s Picard scheme theorem then gives representability under the stated hypotheses.

**nLab:** [Picard scheme](https://ncatlab.org/nlab/show/Picard+scheme). It says: “has no hope of being representable as it is not even a sheaf.”

**Sources:**

- [Steven L. Kleiman, The Picard scheme, in: Fundamental Algebraic Geometry: Grothendieck's FGA Explained, AMS (2005); arXiv:math/0504020](https://arxiv.org/abs/math/0504020)

### Viewing line bundles as unit torsors makes H¹ of units classify them

**Remember:** First cohomology of the units records how local frames glue.

*True by definition. Confidence: medium.* MSC 14C22 (Picard groups), 14F06. arXiv math.AG. Level 3: graduate.

**Definition.** The frame sheaf of a line bundle sends each open set to the bases of the bundle there. It is an 𝒪\*-torsor: it has sections locally, and any two frames on the same open set differ by a unique unit.

**Problem.** Isomorphism classes of line bundles on a scheme X match the elements of H¹(X, 𝒪\*), the first sheaf cohomology of the units. This group is the Picard group of X.

**How the definition helps.** So line bundles are 𝒪\*-torsors, and for any abelian sheaf ℋ, ℋ-torsors up to isomorphism match H¹(X, ℋ) (Stacks Project, Cohomology, Lemma 20.4.3). A torsor gives back its line bundle by gluing copies of 𝒪 along the units, so frames and bundles determine each other (our own).

**Paper or page:** [Cohomology, Lemma 20.4.3](https://stacks.math.columbia.edu/tag/02FQ). It says: “There is a canonical bijection between the set of isomorphism classes of ℋ-torsors and H¹(X, ℋ).”

**Sources:** none listed.

### Admissible faces make boundaries square-zero

**Remember:** Test every face, so faces of faces stay allowed.

*Rules out counterexamples.* MSC 14C25 (Algebraic cycles), 14F42. arXiv math.AG. Level 3: graduate.

**Definition.** Let Δⁿ be the algebraic simplex, the affine space of points whose n+1 coordinates sum to one. A face F of Δⁿ sets some coordinates to zero. A codimension-r cycle on X × Δⁿ is allowed if it meets X × F in codimension at least r for every face F.

**Problem.** On a smooth variety X over a field, the boundary is the alternating sum of restrictions to the faces of codimension one. It maps allowed cycles to allowed cycles, and applying it twice gives zero.

**How the definition helps.** A face of a face is a face, so the restriction of an allowed cycle to a facet is again allowed, and the boundary stays in the complex. Each double restriction appears twice with opposite signs, so the boundary squared is zero. Our own example: for X a point, the line t₁ + t₂ = 0 in Δ² meets each edge properly but passes through a vertex, so its restriction to the edge t₁ = 0 is not allowed.

**Wikipedia:** [Bloch's higher Chow group](https://en.wikipedia.org/wiki/Bloch%27s_higher_Chow_group). It says: “the subgroup generated by closed subvarieties that intersect properly with X × F for each face F of Δᑫ.”

**Sources:**

- [Spencer Bloch, Algebraic cycles and higher K-theory (1986)](https://doi.org/10.1016/0001-8708(86)90081-2)

### Higher Chow groups extend localization

**Remember:** Bound dimension on every face, then take homology of alternating face restrictions.

*Makes the theorem clean to state or prove.* MSC 14C25 (Algebraic cycles), 14F42. arXiv math.AG. Level 3: graduate.

**Definition.** For a quasi-projective variety X over a field, the higher Chow groups are the homology of Bloch’s chain complex. In degree n, its elements are cycles of dimension r + n on X × Δⁿ, where Δⁿ is the algebraic simplex. Each cycle must meet X × F in dimension at most r + dim F for every face F, and the boundary is the alternating sum of face restrictions.

**Problem.** For Z closed in X with complement U, and for each r, the higher Chow groups of Z, X and U form a long exact sequence. In degree zero it ends with the ordinary sequence CH(Z) → CH(X) → CH(U) → 0.

**How the definition helps.** Cycles supported on Z form a subcomplex, so dividing by it gives a long exact sequence in homology (our own). Bloch’s localization theorem says that this quotient computes the higher Chow groups of U. In degree zero the sequence is the ordinary one CH(Z) → CH(X) → CH(U) → 0.

**Wikipedia:** [Bloch's higher Chow group](https://en.wikipedia.org/wiki/Bloch%27s_higher_Chow_group). It says: “it yields the long exact sequence for higher Chow groups (called the localization sequence).”

**Sources:**

- [Carlo Mazza, Vladimir Voevodsky and Charles Weibel, Lecture Notes on Motivic Cohomology (2006)](https://www.claymath.org/library/monographs/cmim02.pdf)
- [Spencer Bloch, Algebraic cycles and higher K-theory (1986)](https://doi.org/10.1016/0001-8708(86)90081-2)

### Motivic maps pull higher cycles back

**Remember:** Precompose with the map of motives to pull a class back.

*True by definition.* MSC 14C25 (Algebraic cycles), 14F42. arXiv math.AG. Level 3: graduate.

**Definition.** For a smooth variety X over a perfect field, motivic cohomology Hᵖ(X, ℤ(q)) is the group of maps from the motive M(X) to ℤ(q)\[p\]. Here M(X) is the object that X defines in Voevodsky’s category of motives, and ℤ(q)\[p\] is a shifted Tate object there.

**Problem.** Every morphism between smooth schemes over a perfect field induces a functorial pullback on higher Chow groups. The pullback preserves codimension and degree.

**How the definition helps.** A morphism X → Y gives a map of motives M(X) → M(Y), and composing with it pulls classes back with p and q unchanged. A comparison theorem identifies Hᵖ(X, ℤ(q)) with the higher Chow group CHᵠ(X, 2q−p), and so moves this pullback to higher Chow groups. Naive pullback of cycles fails (our own): pulling the origin of the line back along its own inclusion gives the whole point, so codimension drops from one to zero.

**Wikipedia:** [Bloch's higher Chow group](https://en.wikipedia.org/wiki/Bloch%27s_higher_Chow_group). It says: “whenever Y is smooth, any map to Y is contravariant.”

**Sources:**

- [Carlo Mazza, Vladimir Voevodsky and Charles Weibel, Lecture Notes on Motivic Cohomology (2006)](https://www.claymath.org/library/monographs/cmim02.pdf)

### Opposite filtrations split Hodge–Tate fibers

**Remember:** Opposite weight and Hodge steps pick one lift of each grade.

*True by definition. Confidence: medium.* MSC 14C30 (Transcendental methods, Hodge theory (algebro-geometric aspects)). arXiv math.AG. Level 3: graduate.

**Definition.** A mixed Hodge–Tate structure has an increasing weight filtration W and a decreasing Hodge filtration F, with only even weight quotients. On the quotient of weight 2p, the Hodge step Fᵖ is everything and Fᵖ⁺¹ is zero.

**Problem.** Projection maps W₂ₚ ∩ Fᵖ isomorphically onto the weight quotient of weight 2p. These subspaces split the weight filtration over ℂ, and maps of mixed Hodge–Tate structures preserve the splitting.

**How the definition helps.** On the weight-2p quotient Fᵖ is everything, so W₂ₚ ∩ Fᵖ maps onto that quotient (our own). On every lower weight quotient Fᵖ is zero, so W₂ₚ ∩ Fᵖ meets lower weights only in zero, and the projection is injective (our own). So these subspaces split W over ℂ (our own). Maps preserve both filtrations, hence each intersection, so they preserve the splitting (our own).

**Wikipedia:** [Mixed Hodge structure](https://en.wikipedia.org/wiki/Mixed_Hodge_structure). It says: “are pure Hodge structures of weight k.”

**Sources:** none listed.

### Pure weights stop later differentials

**Remember:** Different pure weights cannot exchange differentials.

*True by definition.* MSC 14C30 (Transcendental methods, Hodge theory (algebro-geometric aspects)). arXiv math.AG. Level 3: graduate.

**Definition.** A pure Hodge structure of weight w is a real vector space whose complexification splits into pieces Hᵃᵇ with a + b = w, swapped by complex conjugation. In a mixed Hodge complex, the nth cohomology of the weight-graded piece m is a pure Hodge structure of weight m + n.

**Problem.** For a mixed Hodge complex, the weight spectral sequence degenerates at page two: every differential from page two onward vanishes.

**How the definition helps.** A Hodge morphism between pure Hodge structures of different weights is zero, because it sends Hᵃᵇ to the piece with the same a and b (our own). Deligne shows that the differentials are Hodge morphisms and that E₂ in position (p,q) is pure of weight q. For r ≥ 2, the differential dᵣ goes to a term of weight q + 1 − r, a different weight, so it vanishes and purity persists (our own).

**Paper or page:** [Variation of mixed Hodge structure and its applications](https://arxiv.org/abs/2304.00672). It says: “The spectral sequence associated to (K𝒪, W) degenerates at E₂-terms.”

**Sources:** none listed.

### Integral lattices ensure finite monodromy in type (0, 0)

**Remember:** A lattice has finitely many vectors of each length.

*Rules out counterexamples. Confidence: medium.* MSC 14D07 (Variation of Hodge structures (algebro-geometric aspects)), 32G20. arXiv math.AG. Level 3: graduate.

**Definition.** A polarized integral variation of Hodge structure of type (0, 0) is a local system of rational vector spaces with one Hodge component. Its monodromy preserves a positive definite form and a full lattice in each fibre.

**Problem.** A polarized integral variation of type (0, 0) on a connected complex manifold has finite monodromy. With rational coefficients alone, the monodromy group can be infinite.

**How the definition helps.** Monodromy then lies in the isometry group of a lattice, which is finite because a lattice has finitely many vectors of each length (our own). Without the lattice it fails: on an elliptic curve, send one loop to the rotation with cosine 3/5 and sine 4/5 and the other to the identity (our own). This rotation preserves the rational form but has infinite order, since its trace 6/5 is not an algebraic integer (our own).

**Paper or page:** [On exact sequences of Hodge theoretic fundamental groups](https://arxiv.org/abs/2503.13307). It says: “Then 𝕍 is of finite monodromy.”

**Sources:** none listed.

### Deligne–Mumford stacks are exactly the stacks with unramified diagonal

**Remember:** Discrete, reduced stabilizer groups give an étale cover by a scheme.

*Makes the theorem clean to state or prove.* MSC 14D23 (Stacks and moduli problems), 14B25. arXiv math.AG. Level 3: graduate.

**Definition.** An algebraic stack is Deligne–Mumford if some scheme maps onto it by an étale surjective map. The diagonal 𝒳 → 𝒳 × 𝒳 of a stack records the automorphism groups of its objects, which are called stabilizer groups.

**Problem.** An algebraic stack is Deligne–Mumford exactly when its diagonal is unramified. Equivalently, the stabilizer at every geometric point is discrete and reduced.

**How the definition helps.** For an étale cover U → 𝒳, the diagonal pulls back to U ×\_𝒳 U → U × U, which is unramified because its composite to U is étale (our own). The hard direction builds an étale cover from a smooth cover by a slicing argument (our own). ‘Reduced’ cannot be dropped: in characteristic p, μₚ is finite but not reduced, and its classifying stack is not Deligne–Mumford (our own example). So the moduli stack of stable curves of genus at least 2, with finite reduced automorphism groups, is Deligne–Mumford (our own).

**Paper or page:** [J. Alper, Stacks and Moduli, Theorem 2.3 (Characterization of Deligne–Mumford Stacks)](https://sites.math.washington.edu//~jarod/moduli.pdf). It says: “Let 𝒳 be an algebraic stack. The following are equivalent: (1) the stack 𝒳 is a Deligne–Mumford; (2) the diagonal 𝒳 → 𝒳 × 𝒳 is unramified; and (3) every point of 𝒳 has a discrete and reduced stabilizer group.”

**Sources:**

- [J. Alper, Stacks and Moduli (lecture notes), theorem titled Characterization of Deligne–Mumford Stacks](https://sites.math.washington.edu//~jarod/moduli.pdf)
- [P. Deligne, D. Mumford, The irreducibility of the space of curves of given genus, Publ. Math. IHÉS 36 (1969) 75–109](https://doi.org/10.1007/bf02684599)

### Lattice bases show that simple Hecke modifications at a point form a projective space

**Remember:** Multiply one basis vector by t, and remember which hyperplane you kept.

*True by definition. Confidence: medium.* MSC 14D24 (Geometric Langlands program (algebro-geometric aspects)), 14H60. arXiv math.AG, math.RT. Level 3: graduate.

**Definition.** Let E be a rank n vector bundle on a curve, and let t be a function that vanishes to first order at a point x. A Hecke modification of E at x is a bundle E′ with an isomorphism to E away from x, and in the simplest case E′ is a subsheaf of E with E/E′ one-dimensional. In a basis near x this replaces (e<sub>1</sub>, e<sub>2</sub>, …, e<sub>n</sub>) by (te<sub>1</sub>, e<sub>2</sub>, …, e<sub>n</sub>), and away from x the two bases span the same bundle because t is invertible there.

**Problem.** The modifications E′ ⊂ E at x with one-dimensional quotient correspond exactly to the hyperplanes in the fibre E<sub>x</sub>, so they form a projective space of dimension n − 1. Over a field with q elements and at a rational point x, a rank 2 bundle has exactly q + 1 of them, each of degree deg E − 1.

**How the definition helps.** The quotient E/E′ is one-dimensional, so t acts on it as zero and tE ⊂ E′ ⊂ E (our own). So E′ is fixed by its image in E/tE, which is the fibre E<sub>x</sub>, and this image is a hyperplane, spanned by e<sub>2</sub>, …, e<sub>n</sub> in the basis above (our own). The quoted page counts three sublattices of index 2 in a lattice of rank 2, which is q + 1 for q = 2. The usual route counts the q + 1 cosets in a double coset of GL₂ over a local field, and here the work moves into the translation between bundles near x and lattices over power series (our own).

**Wikipedia:** [Hecke operator](https://en.wikipedia.org/wiki/Hecke_operator). It says: “For example, with n = 2 and two dimensions, there are three such Λ′.”

**Sources:**

- [Edward Frenkel, Lectures on the Langlands Program and Conformal Field Theory (2005)](https://arxiv.org/abs/hep-th/0512172)

### Defining the blowup by a universal property makes it intrinsic

**Remember:** The blowup is the first place where the centre becomes a divisor.

*True by definition.* MSC 14E05 (Rational and birational maps), 14A15. arXiv math.AG. Level 3: graduate.

**Definition.** The blowup of X along a closed subscheme with ideal sheaf I is the universal morphism π to X that makes I locally principal, generated by a non-zero-divisor. Every other morphism with this property factors through π in exactly one way.

**Problem.** The blowup of X along a closed subscheme is unique up to unique isomorphism, so it does not depend on coordinates or on an embedding. The blowup of an open subset U is the restriction of the blowup of X over U.

**How the definition helps.** Universal factorization gives inverse maps between any two blowups, unique over X (our own). Whether a test scheme over U makes the ideal invertible does not depend on viewing it over U or over X, so the restriction is the blowup of U (our own).

**Wikipedia:** [Blowing up](https://en.wikipedia.org/wiki/Blowing_up). It says: “From this perspective, a blowup is the universal (in the sense of category theory) way to turn a subvariety into a Cartier divisor.”

**Sources:** none listed.

### Asking that local kernels be finitely generated makes coherent sheaves abelian

**Remember:** Every finite list of local sections has finitely generated relations.

*Rules out counterexamples. Confidence: medium.* MSC 14F06 (Sheaves in algebraic geometry), 18F20. arXiv math.AG. Level 3: graduate.

**Definition.** A sheaf of modules F on a ringed space is coherent if it is locally finitely generated and satisfies a kernel condition. The condition is that for every open U and every finite p, each map 𝒪<sub>U</sub>ᵖ → F\|<sub>U</sub> has a locally finitely generated kernel.

**Problem.** On any ringed space, coherent sheaves form an abelian category that is closed under extensions. If two terms of a short exact sequence are coherent, so is the third.

**How the definition helps.** The kernel condition is what survives kernels, cokernels and extensions on any ringed space, so the abelian category and the two-out-of-three property follow (Serre). Finitely presented sheaves lack it outside Noetherian schemes, and even the structure sheaf can fail to be coherent. For example, in k\[x, y₁, y₂, …\]/(xy₁, xy₂, …) the kernel of multiplication by x is the ideal (y₁, y₂, …), which is not finitely generated (our own). On Noetherian schemes the two notions agree.

**nLab:** [coherent sheaf](https://ncatlab.org/nlab/show/coherent+sheaf). It says: “this is not true on a general scheme or general analytic space; sometimes even the structure sheaf”

**Sources:**

- [Jean-Pierre Serre, Faisceaux algébriques cohérents, Annals of Mathematics 61 (1955) 197–278](https://doi.org/10.2307/1969915)

### Local presentations make quasi-coherent modules stay quasi-coherent under pullback

**Remember:** Pullback preserves free modules and quotients by images.

*True by definition.* MSC 14F06 (Sheaves in algebraic geometry), 14A15. arXiv math.AG. Level 3: graduate.

**Definition.** A sheaf of modules on a ringed space is quasi-coherent if locally it is the cokernel of a map between free modules.

**Problem.** For a map of ringed spaces from X to Y, the pullback to X of a quasi-coherent module on Y is quasi-coherent.

**How the definition helps.** Pullback is right exact and sends free modules to free modules, so it sends a local presentation to a local presentation (our own account of the Stacks result).

**Paper or page:** [Modules, Lemma 17.10.4](https://stacks.math.columbia.edu/tag/01BG), [Modules, Lemma 17.16.3](https://stacks.math.columbia.edu/tag/01CC). It says: “The pullback \\(f<sup>\*\\mathcal{G}\\</sup>) of a quasi-coherent \\(\\mathcal{O}<sub>Y</sub>\\)-module is quasi-coherent.”

**Sources:**

- [The Stacks Project, Lemma 17.10.4, Tag 01BG](https://stacks.math.columbia.edu/tag/01BG)
- [The Stacks Project, Lemma 17.16.3, Tag 01CC](https://stacks.math.columbia.edu/tag/01CC)
- [The Stacks Project, Lemma 26.7.3, Tag 01I9](https://stacks.math.columbia.edu/tag/01I9)
- [The Stacks Project, Lemma 26.7.5, Tag 01IB](https://stacks.math.columbia.edu/tag/01IB)

### Čech cochains make cohomology of quasi-coherent sheaves commute with flat base change

**Remember:** Flat tensoring carries cycles and boundaries to the new base.

*True by definition. Confidence: medium.* MSC 14F06 (Sheaves in algebraic geometry), 14B25. arXiv math.AG. Level 3: graduate.

**Definition.** Take a finite affine cover of a quasi-compact separated scheme. In degree p, the Čech complex of a sheaf is the product of its sections over the intersections of p+1 charts. Its differential is the alternating sum of restrictions, and Čech cohomology is the cohomology of this complex.

**Problem.** Let ℱ be a quasi-coherent sheaf on a quasi-compact separated scheme X over a ring A, and let B be a flat A-algebra. Then Hⁱ(X, ℱ) ⊗<sub>A</sub> B is Hⁱ(X′, ℱ′) for every i, where X′ and ℱ′ are the base changes to B.

**How the definition helps.** The scheme is separated, so every intersection of charts is affine, and base change tensors the sections over an affine with B. So the Čech complex for X′ is the complex for X tensored with B, and flat tensoring commutes with cohomology (our own). The work moves into the theorem that Čech cohomology equals sheaf cohomology for quasi-coherent sheaves on separated schemes, which rests on vanishing on affines (our own).

**Paper or page:** [Coherent, Lemma 30.5.2](https://stacks.math.columbia.edu/tag/02KH). It says: “Hⁱ(X, ℱ) ⊗ₐ B = Hⁱ(X′, ℱ′).”

**Sources:**

- [Jean-Pierre Serre, Faisceaux algébriques cohérents, Annals of Mathematics 61 (1955)](https://doi.org/10.2307/1969915)

### A full strong exceptional collection makes Dᵇ(X) a derived category of modules

**Remember:** No higher self-extensions, so the endomorphism ring is an ordinary algebra.

*Makes the theorem clean to state or prove.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 18G80, 16E35. arXiv math.AG, math.RT. Level 3: graduate.

**Definition.** A full strong exceptional collection is an ordered list of objects E₁,…,Eₘ that generates a k-linear triangulated category. It must have End(Eᵢ) = k and no maps from a later Eⱼ to an earlier Eᵢ. It must also have Hom(Eᵢ, Eⱼ\[t\]) = 0 for all i, j and all t ≠ 0, which is the meaning of strong.

**Problem.** Let a smooth projective X over k have a full strong exceptional collection in Dᵇ(X), the bounded derived category of coherent sheaves, with sum T. Then RHom(T,−) identifies Dᵇ(X) with the bounded derived category of finitely generated right End(T)-modules.

**How the definition helps.** The conditions say that the sum T of the Eᵢ generates and has Hom(T, T\[t\]) = 0 for t ≠ 0 (our own). So End(T) is an ordinary algebra and Bondal’s tilting theorem applies (our own). It sends T to the free module End(T) and gives the equivalence. For Beilinson’s collection on ℙⁿ, End(T) is a quiver path algebra with relations.

**nLab:** [exceptional collection](https://ncatlab.org/nlab/show/exceptional+collection). It says: “It is a full exceptional collection if in addition it generates the category.”

**Wikipedia:** [Derived noncommutative algebraic geometry](https://en.wikipedia.org/wiki/Derived_noncommutative_algebraic_geometry). It says: “is a strong exceptional collection if in addition, for any ℓ ≠ 0 and any i, j, we have Hom(Eᵢ, Eⱼ\[+ℓ\]) = 0”

**Sources:**

- [A. I. Bondal, Representation of associative algebras and coherent sheaves, Mathematics of the USSR-Izvestiya 34 (1990) 23–42](https://doi.org/10.1070/im1990v034n01abeh000583)
- [A. A. Beilinson, Coherent sheaves on Pⁿ and problems of linear algebra, Functional Analysis and Its Applications 12 (1978) 214–216](https://doi.org/10.1007/bf01681436)

### Fourier–Mukai kernels compose by convolution, so composites stay transforms

**Remember:** Pull, tensor, push, twice, is one pull, tensor, push.

*True by definition.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 18G80. arXiv math.AG, math.CT. Level 3: graduate.

**Definition.** A Fourier–Mukai transform with kernel K on X ×<sub>S</sub> Y pulls a complex back from X, tensors it with K, and pushes it forward to Y: M ↦ Rp₂\*(Lp₁\*M ⊗ᴸ K).

**Problem.** Let X,Y,Z be quasi-compact separated schemes over S, with Y flat and X and Z Tor-independent over S. For quasi-coherent derived kernels K on X ×<sub>S</sub> Y and K′ on Y ×<sub>S</sub> Z, the composite of their transforms is the transform of a kernel on X ×<sub>S</sub> Z.

**How the definition helps.** Base change and the projection formula merge two pull–tensor–push steps into one on X ×<sub>S</sub> Y ×<sub>S</sub> Z, where pᵢⱼ projects to factors i and j (our own). The composite kernel is Rp₁₃\*(Lp₁₂\*K ⊗ᴸ Lp₂₃\*K′) (our own). The flatness and Tor-independence hypotheses make the base change step valid.

**Wikipedia:** [Fourier–Mukai transform](https://en.wikipedia.org/wiki/Fourier%E2%80%93Mukai_transform). It says: “Given two kernels K₁ ∈ Dᵇ(X×Y) and K₂ ∈ Dᵇ(Y×Z), the composed functor ΦK₂ ∘ ΦK₁ is also a Fourier-Mukai transform.”

**Paper or page:** [Derived Categories of Varieties, Lemma 57.8.3](https://stacks.math.columbia.edu/tag/0FYS). It says: “If X and Z are tor independent over S and Y → S is flat, then Φ<sub>K</sub>′ ∘ Φ<sub>K</sub> = Φ<sub>K</sub>″”

**Sources:**

- [S. Mukai, Duality between D(X) and D(X̂) with its application to Picard sheaves, Nagoya Mathematical Journal 81 (1981) 153–175](https://doi.org/10.1017/S002776300001922X)
- [D. Huybrechts, Fourier–Mukai Transforms in Algebraic Geometry, Oxford University Press (2006)](https://doi.org/10.1093/acprof:oso/9780199296866.001.0001)

### Full exceptional collections make K₀ free, which excludes curves of positive genus

**Remember:** A full exceptional collection is a basis for K₀.

*True by definition.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 18F30, 18G80. arXiv math.AG, math.KT. Level 3: graduate.

**Definition.** A full exceptional collection is an ordered list of objects E₁, …, Eₘ that generates a k-linear triangulated category. There are no maps of any degree from a later Eⱼ to an earlier Eᵢ. Each Eᵢ is exceptional, which means Hom(Eᵢ, Eᵢ) = k and Hom(Eᵢ, Eᵢ\[t\]) = 0 for t ≠ 0.

**Problem.** If Dᵇ(X) of a smooth projective X has a full exceptional collection E₁, …, Eₘ, then K₀(X) is the free abelian group on \[E₁\], …, \[Eₘ\]. So a smooth projective complex curve of positive genus has no full exceptional collection.

**How the definition helps.** Each exceptional Eᵢ spans a copy of the derived category of vector spaces, whose K₀ is ℤ (our own). The collection splits the category into these m copies, and K₀ adds over such a splitting, so each piece gives one free generator \[Eᵢ\] (our own). A curve C of positive genus has K₀(C) ≅ ℤ ⊕ Pic(C), which contains the uncountable Jacobian and so is not finitely generated (our own).

**Wikipedia:** [Semiorthogonal decomposition](https://en.wikipedia.org/wiki/Semiorthogonal_decomposition). It says: “In particular, if X is a smooth projective variety such that Dᵇ(X) has a full exceptional collection E₁,…,Eₘ, then the Grothendieck group of algebraic vector bundles on X is the free abelian group on the classes of these objects”

**Sources:**

- [A. I. Bondal and M. M. Kapranov, Representable functors, Serre functors, and mutations, Mathematics of the USSR-Izvestiya 35 (1990) 519–541](https://doi.org/10.1070/IM1990v035n03ABEH000716)
- [D. Huybrechts, Fourier–Mukai Transforms in Algebraic Geometry, Oxford University Press (2006)](https://doi.org/10.1093/acprof:oso/9780199296866.001.0001)

### Kernels make the adjoint of a Fourier–Mukai transform another explicit transform

**Remember:** Adjoin each of pull, tensor, push, and you get a transform back.

*True by definition.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 18G80. arXiv math.AG, math.CT. Level 3: graduate.

**Definition.** A Fourier–Mukai transform with kernel K pulls back from X to X × Y, tensors with K, and pushes forward to Y. A kernel K is perfect if it is locally a bounded complex of vector bundles, and its dual is K∨ = RHom(K, 𝒪).

**Problem.** Let Y be flat, proper and Gorenstein over Noetherian S, with relative dualizing complex ω, and X of finite type over S. For a perfect kernel K on X ×<sub>S</sub> Y, the transform from Y to X with kernel K∨ ⊗ p<sub>Y</sub>\*ω is left adjoint to the transform with kernel K.

**How the definition helps.** Each of the three steps has a left adjoint, and composing them in reverse order gives pull–tensor–push again (our own). Pullback to X × Y is left adjoint to push forward to Y, and tensoring with K∨ is left adjoint to tensoring with K (our own). Grothendieck duality for the proper projection to X, using the Gorenstein condition, makes push forward twisted by ω left adjoint to pullback from X (our own).

**Wikipedia:** [Fourier–Mukai transform](https://en.wikipedia.org/wiki/Fourier%E2%80%93Mukai_transform). It says: “Fourier-Mukai transforms always have left and right adjoints, both of which are also kernel transformations.”

**Paper or page:** [Derived Categories of Varieties, Lemma 57.8.8](https://stacks.math.columbia.edu/tag/0FYX). It says: “There is a canonical isomorphism Hom<sub>Y</sub>(N, Φ(M)) → Hom<sub>X</sub>(Φ′(N), M) functorial in M”

**Sources:**

- [D. Huybrechts, Fourier–Mukai Transforms in Algebraic Geometry, Oxford University Press (2006)](https://doi.org/10.1093/acprof:oso/9780199296866.001.0001)

### Resolving the diagonal kernel shows n + 1 line bundles generate Dᵇ(Pⁿ)

**Remember:** Resolve the identity's kernel, and every object resolves the same way.

*True by definition.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 18G80, 14N05. arXiv math.AG, math.CT. Level 3: graduate.

**Definition.** A kernel K on X × X acts on Dᵇ(X) by F ↦ Rp₁\*(K ⊗ᴸ Lp₂\*F). A resolution of the diagonal is a resolution of 𝒪\_Δ, the structure sheaf of the diagonal, by kernels of the form E ⊠ G. Here E ⊠ G is the tensor product of the pullbacks of E and G from the two factors.

**Problem.** On projective space ℙⁿ, the line bundles 𝒪(−n), …, 𝒪(−1), 𝒪 form a full strong exceptional collection, with no maps between them in nonzero degrees (Beilinson). So every object of Dᵇ(ℙⁿ) is built from them by shifts, sums and cones.

**How the definition helps.** The kernel 𝒪\_Δ acts as the identity, and E ⊠ G sends F to E with coefficients RΓ(F ⊗ G) (our own). So a resolution of the diagonal builds every F from the objects E (our own). Beilinson resolves 𝒪\_Δ on ℙⁿ × ℙⁿ by the kernels 𝒪(−i) ⊠ Ωⁱ(i) for 0 ≤ i ≤ n, so every F is built from the 𝒪(−i), which gives generation (our own). The cohomology of line bundles on ℙⁿ gives the vanishing that makes the collection strong and exceptional (our own).

**Wikipedia:** [Derived noncommutative algebraic geometry](https://en.wikipedia.org/wiki/Derived_noncommutative_algebraic_geometry). It says: “In the derived category Dᵇ(ℙⁿ) the line bundles 𝒪(−n), 𝒪(−n+1), …, 𝒪(−1), 𝒪 form a full strong exceptional collection.”

**Paper or page:** [Derived Categories of Varieties, Lemma 57.9.3](https://stacks.math.columbia.edu/tag/0FZ2). It says: “There exists a resolution … → ℰ₂ ⊠ 𝒢₂ → ℰ₁ ⊠ 𝒢₁ → ℰ₀ ⊠ 𝒢₀ → 𝒪\_Δ → 0 where each ℰᵢ and 𝒢ᵢ is a finite locally free 𝒪<sub>X</sub>-module.”

**Sources:**

- [A. A. Beilinson, Coherent sheaves on Pⁿ and problems of linear algebra, Functional Analysis and Its Applications 12 (1978) 214–216](https://doi.org/10.1007/bf01681436)

### The intrinsic Serre functor makes derived equivalent varieties have equal dimension

**Remember:** Equivalences respect Serre functors, and the Serre functor shifts by the dimension.

*True by definition.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 18G80. arXiv math.AG, math.CT. Level 3: graduate.

**Definition.** A Serre functor on a k-linear category with finite-dimensional Hom spaces is an autoequivalence S with natural isomorphisms Hom(A,B) ≅ Hom(B,SA)\*. The star is the k-linear dual.

**Problem.** If smooth projective varieties X and Y have equivalent bounded derived categories of coherent sheaves, then X and Y have the same dimension.

**How the definition helps.** A Serre functor is defined by Hom spaces alone, so an equivalence F from Dᵇ(X) to Dᵇ(Y) commutes with the Serre functors. Serre duality computes these as E ↦ E ⊗ ω\[dim\] (our own). With n = dim X, the skyscraper k(x) satisfies S(k(x)) ≅ k(x)\[n\], so P = F(k(x)) satisfies P ⊗ ω<sub>Y</sub>\[m\] ≅ P\[n\] with m = dim Y (our own). Tensoring with a line bundle keeps the degrees where the cohomology sheaves of P live, so n = m (our own).

**nLab:** [Serre functor](https://ncatlab.org/nlab/show/Serre+functor). It says: “Any autoequivalence F : 𝒜 → 𝒜 commutes with a Serre functor: there is a natural graded isomorphism of functors F ∘ S ⥲ S ∘ F.”

**Sources:**

- [A. Bondal and D. Orlov, Reconstruction of a variety from the derived category and groups of autoequivalences, Compositio Mathematica 125 (2001) 327–344](https://doi.org/10.1023/A:1002470302976)
- [D. Huybrechts, Fourier–Mukai Transforms in Algebraic Geometry, Oxford University Press (2006)](https://doi.org/10.1093/acprof:oso/9780199296866.001.0001)

### The Serre functor packages Serre duality on a proper Gorenstein scheme

**Remember:** Serre duality for every pair of complexes is one functor.

*Makes the theorem clean to state or prove.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 18G80, 14F06. arXiv math.AG, math.CT. Level 3: graduate.

**Definition.** A Serre functor on a triangulated category over a field is an equivalence S with natural isomorphisms Hom(K, L) ≅ Hom(L, S K)\*. A scheme is Gorenstein if its local rings have finite injective dimension over themselves. Its dualizing complex ω• is then locally a shifted line bundle.

**Problem.** Let X be a proper Gorenstein scheme over a field k. Then K ↦ ω• ⊗ K is a Serre functor on perfect complexes, so Hom(K, L) ≅ Hom(L, ω• ⊗ K)\* for all perfect complexes K and L.

**How the definition helps.** The Serre functor packs Serre duality, for every pair of complexes and every degree, into one functor. Grothendieck duality for the map from X to a point supplies ω• and the duality isomorphism (our own). The Gorenstein condition makes ω• locally a shifted line bundle, so tensoring with it is an equivalence on perfect complexes (our own). On a smooth projective variety this functor is E ↦ E ⊗ ω\[n\].

**nLab:** [Serre functor](https://ncatlab.org/nlab/show/Serre+functor). It says: “In the derived category of coherent sheaves on a smooth projective variety X, the functor (· ⊗ ω<sub>X</sub>)\[n\] is a Serre functor, in view of Serre-Grothendieck duality, where ω<sub>X</sub> is the canonical sheaf and n is the dimension of X.”

**Paper or page:** [Derived Categories of Varieties, Lemma 57.4.1](https://stacks.math.columbia.edu/tag/0FY8). It says: “Then the functor S : D<sub>perf</sub>(𝒪<sub>X</sub>) ⟶ D<sub>perf</sub>(𝒪<sub>X</sub>), K ⟼ S(K) = ω<sub>X•</sub> ⊗ K is a Serre functor.”

**Sources:**

- [A. I. Bondal and M. M. Kapranov, Representable functors, Serre functors, and mutations, Mathematics of the USSR-Izvestiya 35 (1990) 519–541](https://doi.org/10.1070/IM1990v035n03ABEH000716)

### The dualizing sheaf extends Serre duality to Cohen–Macaulay schemes

**Remember:** Replace n-forms by the dualizing sheaf, and duality survives mild singularities.

*Makes the theorem clean to state or prove.* MSC 14F10 (Differentials and other special sheaves; D-modules; Bernstein-Sato ideals and polynomials), 14M05. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** For a Cohen–Macaulay scheme X of pure dimension n over a field, the normalized dualizing complex has cohomology only in degree −n, and the dualizing sheaf ω is that one sheaf. On smooth X, ω is the sheaf of top differential forms.

**Problem.** Let X be proper, Cohen–Macaulay and of pure dimension n over a field, with dualizing sheaf ω. For every coherent sheaf E, Hⁱ(X, E) is dual to Extⁿ⁻ⁱ(E, ω), even for singular X such as complete intersections.

**How the definition helps.** Since the dualizing complex is ω\[n\], Grothendieck duality for the proper map to the point gives Hⁱ(X,E)\* ≅ Extⁿ⁻ⁱ(E,ω) in each degree (our own).

**Wikipedia:** [Serre duality](https://en.wikipedia.org/wiki/Serre_duality). It says: “As a first step in generalizing Serre duality, Grothendieck showed that this version works for schemes with mild singularities, Cohen–Macaulay schemes, not just smooth schemes.”

**Sources:**

- [Jean-Pierre Serre, Un théorème de dualité, Commentarii Mathematici Helvetici 29 (1955) 9–26](https://doi.org/10.1007/BF02564268)
- [Robin Hartshorne, Residues and Duality, Lecture Notes in Mathematics 20 (1966)](https://doi.org/10.1007/BFb0080482)

### The product rule excludes torsion, so finitely generated D-modules are bundles with connection

**Remember:** If you can differentiate it, it cannot live at one point and stay small.

*Rules out counterexamples.* MSC 14F10 (Differentials and other special sheaves; D-modules; Bernstein-Sato ideals and polynomials), 16S32. arXiv math.AG, math.RA. Level 3: graduate.

**Definition.** A D-module on the line is a vector space M on which polynomials act by multiplication and an operator D acts by differentiation, with the product rule D(fm) = f′m + f·Dm. The simplest example is the space of polynomials, with X acting as multiplication by x and D as d/dx. On a smooth variety over a field of characteristic zero, a D-module is a sheaf of modules over the sheaf of differential operators.

**Problem.** A D-module that is finitely generated as a module over the functions is locally free, so it is a vector bundle with a flat connection. On the line it is the space of vectors of n polynomials, with D acting as d/dx + A(x) for a matrix of polynomials A(x).

**How the definition helps.** A finitely generated module over the polynomials can have torsion, such as a space supported at one point a, and the product rule excludes this (our own). If (x − a)m = 0 and m ≠ 0, then (x − a)<sup>j</sup> D<sup>j</sup> m = (−1)<sup>j</sup> j! m ≠ 0, so no fixed power of x − a kills every D<sup>j</sup> m (our own). So a D-module with torsion is never finitely generated over the functions, and a finitely generated module without torsion over the polynomials is free (our own). The delta module at a point, spanned by the D<sup>j</sup> m, is the example that the hypothesis excludes (our own).

**Wikipedia:** [D-module](https://en.wikipedia.org/wiki/D-module). It says: “A D<sub>X</sub>-module that is coherent as an O<sub>X</sub>-module can be shown to be necessarily locally free (of finite rank).”

**Sources:** none listed.

### Coordinate crossings allow small poles

**Remember:** Independent coordinates let each pole face its own integrability test.

*Rules out counterexamples. Confidence: medium.* MSC 14F18 (Multiplier ideals). arXiv math.CV, math.AG. Level 3: graduate.

**Definition.** A divisor ∑ aⱼDⱼ with positive coefficients has simple normal crossings when, near each point, its components are distinct coordinate hyperplanes zⱼ = 0 in suitable local coordinates. Its multiplier ideal consists of the holomorphic f with \|f\|² ∏ⱼ\|zⱼ\|<sup>(−2aⱼ)</sup> locally integrable, a test that splits into one test per coordinate.

**Problem.** A divisor with simple normal crossings has the whole local function ring as its multiplier ideal everywhere exactly when every coefficient is below one.

**How the definition helps.** For f = 1 the integral is a product of one-variable integrals of \|z\|<sup>(−2a)</sup>, each finite exactly when a &lt; 1. Without normal crossings this fails (our own): three lines through the origin of ℂ², each with coefficient ¾, have nontrivial multiplier ideal. After blowing up the origin, the exceptional curve has coefficient 9/4 and Jacobian order 1, and 1 − 9/4 &lt; −1, so the integral diverges.

**Wikipedia:** [Multiplier ideal](https://en.wikipedia.org/wiki/Multiplier_ideal). It says: “measures singularities coming from the fractional parts of D.”

**Sources:** none listed.

### Integrability computes resolved multiplier ideals

**Remember:** The change of volume supplies the relative canonical divisor.

*True by definition.* MSC 14F18 (Multiplier ideals). arXiv math.CV, math.AG. Level 3: graduate.

**Definition.** The multiplier ideal of an ideal generated locally by g₁,…,gₘ at c &gt; 0 consists of the holomorphic f with \|f\|²/(∑ⱼ\|gⱼ\|²)ᶜ integrable near each point. A resolution of the ideal is a proper birational map π from a smooth variety. After π, the ideal and the Jacobian of π are locally generated by monomials in coordinates zⱼ.

**Problem.** On a smooth complex variety, let π be a resolution of the ideal, with the ideal of order mⱼ and the Jacobian of order kⱼ along zⱼ = 0. Then f lies in the multiplier ideal exactly when ordⱼ(f∘π) + kⱼ ≥ ⌊cmⱼ⌋ for every j.

**How the definition helps.** Changing variables along the resolution multiplies the integrand by the squared Jacobian, so the test becomes one-variable tests along the coordinate divisors (our own). Each converges exactly when ordⱼ(f∘π) + kⱼ − cmⱼ &gt; −1, which for integers is the stated bound. The deep step is the existence of the resolution, which is Hironaka’s theorem (our own).

**Wikipedia:** [Multiplier ideal](https://en.wikipedia.org/wiki/Multiplier_ideal). It says: “where the fᵢ are a finite set of local generators of the ideal.”

**Sources:** none listed.

### Multiplier ideals extend off hypersurfaces

**Remember:** The multiplier condition is exactly the norm condition for extension.

*Makes the theorem clean to state or prove.* MSC 14F18 (Multiplier ideals), 32U05. arXiv math.CV, math.AG. Level 3: graduate.

**Definition.** A plurisubharmonic weight φ is an upper semicontinuous function that is subharmonic on complex lines. Its multiplier ideal 𝒥(φ) consists of the local holomorphic f with \|f\|² exp(−2φ) locally integrable.

**Problem.** Let Y be a smooth hypersurface in a complex manifold, and let the restriction of φ to Y not be identically minus infinity on any component of Y. Then every germ of 𝒥(φ\|<sub>Y</sub>) extends to a germ of 𝒥(φ), that is, 𝒥(φ\|<sub>Y</sub>) ⊂ 𝒥(φ)\|<sub>Y</sub>.

**How the definition helps.** Membership in a multiplier ideal is a finite weighted L² norm, which is the input and the output of the Ohsawa–Takegoshi extension theorem. The theorem extends a holomorphic function on Y with finite weighted L² norm to one on the ambient manifold with finite norm, so 𝒥(φ\|<sub>Y</sub>) ⊂ 𝒥(φ)\|<sub>Y</sub>. A definition by vanishing orders would instead need comparing resolutions on two different spaces (our own).

**Paper or page:** [Analyticity theorems for parameter-dependent plurisubharmonic functions](https://arxiv.org/abs/2405.07786v1). It says: “\\mathcal{I} (\\varphi \|<sub>Y</sub>) \\subset \\mathcal{I} (\\varphi ) \|<sub>Y</sub> .”

**Sources:**

- [T. Ohsawa and K. Takegoshi, On the extension of L² holomorphic functions (1987)](https://doi.org/10.1007/BF01166457)
- [J.-P. Demailly, L. Ein and R. Lazarsfeld, A subadditivity property of multiplier ideals (2000)](https://www-fourier.univ-grenoble-alpes.fr/~demailly/manuscripts/subaddmult.pdf)

### Compact direct images sum traces

**Remember:** Push a trace function forward by summing it over each fiber.

*Makes the theorem clean to state or prove.* MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies). arXiv math.AG. Level 3: graduate.

**Definition.** Let K be a bounded constructible ℓ-adic complex on a variety over a finite field, with ℓ not the characteristic. Its trace function sends each rational point x to the alternating sum of the traces of geometric Frobenius on the stalk cohomology of K at x.

**Problem.** Let f be a morphism of varieties over a finite field, K such a complex on its source, and y a rational point of the target. The trace function of the compact direct image Rf!K at y is the sum of the trace function of K over the rational points above y.

**How the definition helps.** The trace function uses only stalks, and proper base change makes the stalk of Rf!K at y the compactly supported cohomology of the fibre (our own). The Grothendieck trace formula turns the alternating Frobenius trace on that cohomology into the sum of trace values over the rational points of the fibre. The same holds over every finite extension of the field, with the trace functions of that extension.

**Wikipedia:** [Grothendieck trace formula](https://en.wikipedia.org/wiki/Grothendieck_trace_formula). It says: “where the cohomology groups are replaced by cohomology with coefficients in the sheaf.”

**Sources:** none listed.

### Compact support by zero extension turns excision into a short exact sequence

**Remember:** Extend by zero, and open plus closed gives an exact sequence.

*True by definition. Confidence: medium.* MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 14F06. arXiv math.AG. Level 3: graduate.

**Definition.** Let F be a torsion étale sheaf on a separated variety X, and let j: X → X̄ be an open immersion into a proper variety. Compactly supported cohomology is Hⁱ<sub>c</sub>(X,F) = Hⁱ(X̄, j!F), where j! extends a sheaf by zero.

**Problem.** Let Z be a closed subvariety of X with open complement U. For torsion coefficients, compactly supported cohomology of U, X and Z fits into a long exact sequence.

**How the definition helps.** With U open and Z its closed complement, F contains the extension by zero of F restricted to U, with quotient the pushforward of F restricted to Z (our own). Extension by zero is exact, so extending to X̄ keeps this sequence exact, and its cohomology gives the long exact sequence. Proper base change shows the groups do not depend on the compactification (our own).

**Paper or page:** [Etale Cohomology, Lemma 59.70.8](https://stacks.math.columbia.edu/tag/095L). It says: “there is a canonical short exact sequence”

**Sources:**

- [The Stacks Project, Lemma 59.70.8](https://stacks.math.columbia.edu/tag/095L)

### Galois cohomology as derived invariants equals étale cohomology of a field

**Remember:** On the étale site of a field, global sections are Galois fixed elements.

*True by definition.* MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 12G05. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** Galois cohomology of a field K consists of the right derived functors of G-invariants on discrete G-modules, where G = Gal(Kˢ/K) for a separable closure Kˢ. A G-module is discrete if every element has an open stabilizer.

**Problem.** For an abelian sheaf on the small étale site of K, étale cohomology equals Galois cohomology of the corresponding discrete G-module.

**How the definition helps.** Taking the stalk at Kˢ makes étale sheaves on K the same as discrete G-modules, and global sections become invariants. Both theories derive the same functor under this stalk equivalence of the Stacks Project, so they agree (our own). With continuous cochains, one would need a separate theorem that cochains compute these derived functors (our own).

**Paper or page:** [Etale Cohomology, Lemma 59.59.1](https://stacks.math.columbia.edu/tag/04JQ). It says: “The stalk functor induces an equivalence of categories”

**Sources:**

- [The Stacks Project, Lemma 59.59.1](https://stacks.math.columbia.edu/tag/04JQ)

### Local quasi-compactness in fpqc coverings makes every Zariski covering count

**Remember:** Ask quasi-compactness over each affine, and infinite open covers still count.

*Makes the theorem clean to state or prove.* MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 18F20. arXiv math.AG, math.CT. Level 3: graduate.

**Definition.** A family of maps {Tᵢ → T} is an fpqc covering, in the sense of the Stacks Project, if the maps are flat and their images cover T. Also, each affine open of T must be the image of a quasi-compact open of the disjoint union of the Tᵢ.

**Problem.** With this definition, every Zariski, étale, smooth and fppf covering is an fpqc covering, including infinite open covers. Every representable functor is a sheaf for the fpqc topology.

**How the definition helps.** The last condition is local over the affine opens of T, so an infinite open cover passes. Flat maps locally of finite presentation are open, so over each affine of T finitely many affine opens of the sources cover it (our own). So Zariski, étale, smooth and fppf covers are fpqc. Faithfully flat descent of morphisms makes every representable functor a sheaf (our own).

**Paper or page:** [Stacks Project, Topologies, Lemma 34.9.7](https://stacks.math.columbia.edu/tag/022C), [Stacks Project, Descent, Lemma 35.13.7](https://stacks.math.columbia.edu/tag/023Q). It says: “Any fppf covering is an fpqc covering, and a fortiori, any syntomic, smooth, étale or Zariski covering is an fpqc covering.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 022C (Topologies, Lemma 34.9.7)](https://stacks.math.columbia.edu/tag/022C)
- [The Stacks Project Authors, The Stacks Project, Tag 023Q (Descent, Lemma 35.13.7)](https://stacks.math.columbia.edu/tag/023Q)

### The Nisnevich topology sits between the Zariski and étale topologies

**Remember:** Étale covers that catch every point without changing its residue field.

*Makes the theorem clean to state or prove.* MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 14F42. arXiv math.AG, math.KT. Level 3: graduate.

**Definition.** A Nisnevich covering of U is a family of étale maps Vᵢ → U such that every point u of U has a point v above it in some Vᵢ with the same residue field, κ(u) ≅ κ(v).

**Problem.** On finite-dimensional Noetherian schemes, nonconnective K-theory of perfect complexes satisfies Nisnevich and Zariski descent, while étale descent can fail. Nisnevich cohomological dimension is at most the Krull dimension, and Nisnevich neighbourhoods give étale excision.

**How the definition helps.** Each point lifts with no residue field extension, as in a Zariski cover, so the étale neighbourhoods keep the points where excision takes place (our own). The Thomason–Trobaugh descent theorem supplies K-theory descent, and the Nisnevich cohomological dimension theorem supplies the bound.

**nLab:** [Nisnevich site](https://ncatlab.org/nlab/show/Nisnevich+site), [motivic homotopy theory](https://ncatlab.org/nlab/show/motivic+homotopy+theory). It says: “Algebraic K-theory satisfies descent over the Nisnevich site -- as is true for the Zariski site but not in full generality for the etale site”

**Sources:**

- [Yevsey Nisnevich, The completely decomposed topology on schemes and associated descent spectral sequences in algebraic K-theory, in: Algebraic K-Theory: Connections with Geometry and Topology, NATO ASI Ser. C 279, Kluwer (1989) 241–342](https://doi.org/10.1007/978-94-009-2399-7_11)

### Twisting by roots of unity makes Poincaré duality canonical

**Remember:** Twist by roots of unity, and orientations come for free.

*Makes the theorem clean to state or prove.* MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies). arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** Over a field of characteristic other than ℓ, the Tate module ℤℓ(1) is the inverse limit of the ℓ-power roots of unity, with its Galois action. The twist A(k) tensors A with k copies of ℤℓ(1), or −k copies of its dual for k &lt; 0, so no generator is chosen.

**Problem.** In ℓ-adic cohomology, Poincaré duality, the Thom isomorphism and the cycle map hold canonically when written with Tate twists, with no choice of orientation. They also commute with the Galois action.

**How the definition helps.** The trace identifies H² of the geometric projective line with coefficients in ℤℓ(1) canonically with ℤℓ, with no choice of a root of unity (our own). Étale duality and purity then give the duality, Thom and cycle class maps, all compatible with the Galois action.

**nLab:** [Tate twist](https://ncatlab.org/nlab/show/Tate+twist). It says: “Tate twists play an important role in cohomology theories with this dual geometric and arithmetic aspect, allowing one to express Poincaré duality canonically, that is, without choosing an orientation of one's geometric object”

**Sources:**

- [P. Deligne, Cohomologie étale (SGA 4½), Lecture Notes in Mathematics 569, Springer (1977)](https://doi.org/10.1007/BFb0091516)

### Weil cohomology gives rationality and the functional equation of zeta functions

**Remember:** Count points as Frobenius fixed points, and zeta becomes a polynomial ratio.

*True by definition.* MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 14G10. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** The zeta function of a smooth projective variety X over 𝔽<sub>q</sub> is Z(X,t) = exp(∑ₙ≥₁ \#X(𝔽<sub>qⁿ</sub>)tⁿ/n). A Weil cohomology gives each such variety finite-dimensional graded vector spaces with cycle classes, a Künneth formula and Poincaré duality.

**Problem.** Given a Weil cohomology theory, the zeta function of a smooth projective variety over a finite field is rational and satisfies a functional equation.

**How the definition helps.** These axioms give the Lefschetz formula, which counts the points over 𝔽<sub>qⁿ</sub> as an alternating sum of traces of the nth power of Frobenius. Putting this formula into the series turns Z into an alternating product of determinants det(1 − tF), one per cohomology degree, hence rational (our own). Poincaré duality pairs the Frobenius eigenvalues in degree i with those in degree 2d − i, which gives the functional equation.

**nLab:** [Weil cohomology theory](https://ncatlab.org/nlab/show/Weil+cohomology+theory), [Weil conjectures](https://ncatlab.org/nlab/show/Weil+conjectures), [Lefschetz trace formula](https://ncatlab.org/nlab/show/Lefschetz+trace+formula). It says: “It was realized that the all except one of the conjectures (the Riemann hypothesis) would follow formally from the existence of a suitable cohomology theory on algebraic varieties”

**Sources:**

- [James S. Milne, Lectures on Étale Cohomology (course notes)](https://www.jmilne.org/math/CourseNotes/lec.html)

### Étale root-extracting covers make first μₙ-cohomology capture n-torsion line bundles

**Remember:** Units have nth roots étale-locally, so μₙ-torsors see n-torsion line bundles.

*Rules out counterexamples. Confidence: medium.* MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 14C22. arXiv math.AG. Level 3: graduate.

**Definition.** For n invertible on a scheme X, μₙ is the étale sheaf of nth roots of unity. Its sections over an étale map U → X are the functions on U whose nth power is 1.

**Problem.** Let n be invertible on a scheme X. Then the first étale cohomology of μₙ maps onto the group of line bundles whose nth power is trivial, with kernel the global units modulo nth powers.

**How the definition helps.** Every unit a becomes an nth power on the étale cover made by adjoining a root of Tⁿ − a, so 1 → μₙ → units → units → 1 is exact on the étale site. Its long exact sequence gives global units modulo nth powers, then H¹ of μₙ, then the n-torsion of H¹ of the units (our own). Hilbert’s Theorem 90 makes étale H¹ of the units the group of line bundles (our own). In the Zariski topology this fails: for X = Spec ℚ and n = 2 the group is zero, but ℚ\* modulo squares is not (our own).

**nLab:** [Kummer sequence](https://ncatlab.org/nlab/show/Kummer+sequence). It says: “then if n is invertible over the site then there is a short exact sequence”

**Sources:**

- [James S. Milne, Étale Cohomology, Chapter III (1980)](https://doi.org/10.1515/9781400883981)

### Crystalline cohomology does not depend on the smooth presentation

**Remember:** Any smooth presentation works, because the crystalline site does not see it.

*Makes the theorem clean to state or prove.* MSC 14F30 (p-adic cohomology, crystalline cohomology), 14F40. arXiv math.AG. Level 3: graduate.

**Definition.** Divided powers on an ideal are operations γₙ that behave like xⁿ/n!, and a divided power thickening is a closed immersion whose ideal has them. For X = Spec C over a divided power base S = Spec A, crystalline cohomology is derived global sections on the site Cris(X/S) of such thickenings of opens of X. For a surjection P′ → C, the divided power envelope D′ is the universal P′-algebra in which the kernel has divided powers, completed p-adically.

**Problem.** Let A be a divided power base over ℤ₍ₚ₎ compatible with the divided powers on (p), and let p be nilpotent on C. For any smooth A-algebra P′ surjecting onto C, the completed divided power de Rham complex of D′ with coefficients in a quasi-coherent crystal ℱ computes RΓ(Cris(X/S),ℱ).

**How the definition helps.** Because the cohomology is defined without a presentation, each de Rham complex is compared with it directly, as the Stacks Project does for one presentation (Proposition 64.21.3). Two presentations P′ and P″ compare through P′ ⊗ P″, which is again smooth, and the divided power Poincaré lemma shows the extra variables add no cohomology (our own).

**Paper or page:** [Crystalline, Lemma 64.21.4](https://stacks.math.columbia.edu/tag/07LH). It says: “Then the complex M′ ⊗<sup>∧<sub>D′</sub></sup> Ω\*<sub>D′</sub> computes RΓ(Cris(X/S), ℱ).”

**Sources:**

- [The Stacks Project, Crystalline cohomology, Lemma 64.21.4 (Tag 07LH)](https://stacks.math.columbia.edu/tag/07LH)

### Crystalline Frobenius needs no lift

**Remember:** Use all thickenings so Frobenius acts without choosing a lift.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F30 (p-adic cohomology, crystalline cohomology). arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** The crystalline site of a scheme X over 𝔽ₚ, relative to ℤ/pⁿ, consists of all divided power thickenings of opens of X. A divided power thickening is a closed immersion whose ideal has operations that behave like xᵏ/k!. Crystalline cohomology over ℤₚ is the derived inverse limit over n of the derived global sections of the structure sheaf on these sites.

**Problem.** For a smooth scheme over 𝔽ₚ, absolute Frobenius induces a natural endomorphism on its crystalline cohomology over ℤₚ. No lift of Frobenius on a characteristic-zero model is required.

**How the definition helps.** The definition chooses no lift of X, so every map of 𝔽ₚ-schemes acts on crystalline cohomology by pullback. Absolute Frobenius, raising functions to the pth power, is a map of schemes over 𝔽ₚ, so it acts by pullback (our own explanation). On a smooth lift, the crystalline comparison theorem computes this action through differential forms (our own explanation).

**nLab:** [crystalline cohomology](https://ncatlab.org/nlab/show/crystalline+cohomology). It says: “Crystalline cohomology is the abelian sheaf cohomology with respect to the crystalline site of a scheme.”

**Sources:** none listed.

### Divided power envelopes descend through quotients

**Remember:** To kill a relation in an envelope, kill all its divided powers.

*True by definition.* MSC 14F30 (p-adic cohomology, crystalline cohomology). arXiv math.AG. Level 3: graduate.

**Definition.** Divided powers on an ideal are operations γₙ that obey the rules of xⁿ/n!, even where n! cannot be inverted. The divided power envelope of an ideal J of B is the universal B-algebra in which J lands in a divided power ideal compatible with the base.

**Problem.** Let B′ → B be a surjection of algebras over a divided power base, with kernel K, and let J′ be the inverse image of an ideal J of B that contains the base ideal. Then the envelope of J is the envelope of J′ modulo all γₙ(k) with n ≥ 1 and k in K.

**How the definition helps.** A map out of the envelope of J′ factors through B exactly when it kills K, and respecting divided powers it must then kill every γₙ(k) (our own explanation). The work is showing that these relations suffice for the operations to descend to the quotient (our own argument).

**Paper or page:** [Lemma 64.2.3.](https://stacks.math.columbia.edu/tag/07HB). It says: “where K′ is the ideal generated by the elements γ̄ₙ(k) for n ≥ 1 and k ∈ K.”

**Sources:**

- [The Stacks Project Authors, Lemma 64.2.3.](https://stacks.math.columbia.edu/tag/07HB)

### Divided powers make the Poincaré lemma hold in characteristic p

**Remember:** Every monomial form x⁽ⁿ⁾dx has the primitive x⁽ⁿ⁺¹⁾.

*Rules out counterexamples.* MSC 14F30 (p-adic cohomology, crystalline cohomology), 13N05. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** The divided power algebra k⟨x⟩ is free over k on symbols x⁽ⁿ⁾, standing for xⁿ/n!, with x⁽ⁿ⁾x⁽ᵐ⁾ = binom(n+m, n) x⁽ⁿ⁺ᵐ⁾. Its differential sends x⁽ⁿ⁾ to x⁽ⁿ⁻¹⁾dx for n ≥ 1 and kills x⁽⁰⁾ = 1, so every x⁽ⁿ⁾dx has the primitive x⁽ⁿ⁺¹⁾.

**Problem.** For every ring k, the divided power de Rham complex of k⟨x⟩ has cohomology k in degree 0 and nothing in degree 1. Over the ordinary polynomial ring 𝔽ₚ\[x\], this fails: xᵖ is a nonconstant closed function and xᵖ⁻¹dx is a closed form with no primitive.

**How the definition helps.** Integration term by term needs no division, so every one-form is exact, and a function is closed only when it is constant. In 𝔽ₚ\[x\], d(xᵖ) = pxᵖ⁻¹dx = 0, and a primitive of xᵖ⁻¹dx would need xᵖ/p (our own example).

**Wikipedia:** [Crystalline cohomology](https://en.wikipedia.org/wiki/Crystalline_cohomology). It says: “in order to prove exactness of the de Rham complex, one needs some sort of Poincaré lemma, whose proof in turn uses integration, and integration requires various divided powers, which exist in characteristic 0 but not always in characteristic p.”

**Sources:**

- [P. Berthelot and A. Ogus, Notes on Crystalline Cohomology, Princeton University Press (1978)](https://doi.org/10.1515/9781400867318)

### The crystal condition gives an integrable connection

**Remember:** A crystal identifies the two pullbacks, and their difference is a derivative.

*True by definition.* MSC 14F30 (p-adic cohomology, crystalline cohomology). arXiv math.AG. Level 3: graduate.

**Definition.** The site Cris(X/S) consists of the divided power thickenings of opens of X. A crystal on it is a sheaf of modules ℱ with a rigidity condition. For every morphism of thickenings U′ → U, the comparison map from the pullback of ℱ on U to ℱ on U′ is an isomorphism.

**Problem.** Every crystal in 𝒪X/S-modules on the crystalline site comes with a canonical integrable connection.

**How the definition helps.** A crystal identifies the two pullbacks of ℱ to the first-order neighbourhood of the diagonal. Under this identification, the difference of the two pullbacks of a section is its differential, which defines the connection (our own). The identifications agree on triple products, which makes the curvature zero (our own).

**Paper or page:** [Crystalline, Lemma 64.15.1](https://stacks.math.columbia.edu/tag/07J6). It says: “Let ℱ be a crystal in 𝒪<sub>X/S</sub>-modules on Cris(X/S). Then ℱ comes equipped with a canonical integrable connection.”

**Sources:**

- [The Stacks Project, Crystalline cohomology, Lemma 64.15.1 (Tag 07J6)](https://stacks.math.columbia.edu/tag/07J6)

### Defining π₁ by unramified Galois extensions makes the function-field Galois map surjective

**Remember:** Restricting automorphisms to a Galois subextension gives a quotient.

*True by definition.* MSC 14F35 (Homotopy theory and fundamental groups in algebraic geometry), 11R32. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** Let X be a normal integral scheme with function field K and separable closure Kˢ. Call a finite Galois extension L of K unramified over X if the normalization of X in L is finite étale over X. Let M be the compositum in Kˢ of these extensions, and define the étale fundamental group of X as Gal(M/K).

**Problem.** The absolute Galois group of K maps onto the étale fundamental group of X, based at a geometric point over the generic point.

**How the definition helps.** The map is restriction of automorphisms from Kˢ to the Galois subextension M, and such a restriction is always onto (our own). With Grothendieck’s definition, the Stacks Project must first identify the map with this quotient, by recovering each cover as the normalization of X in a finite extension inside M (our own).

**Paper or page:** [Pione, Proposition 58.11.3](https://stacks.math.columbia.edu/tag/0BQM). It says: “is identified with the quotient map”

**Sources:**

- [The Stacks Project, Proposition 58.11.3](https://stacks.math.columbia.edu/tag/0BQM)

### Algebraic forms detect irregular periods

**Remember:** An entire integrating factor can erase algebraic classes.

*Rules out counterexamples.* MSC 14F40 (de Rham cohomology and algebraic geometry). arXiv math.AG. Level 3: graduate.

**Definition.** On the complex affine line, twist by the weight exp(−x³): the twisted derivative is Dg = (g′ − 3x²g) dx, which raises the degree of any nonzero polynomial g by two. Algebraic twisted de Rham cohomology in degree one is polynomial one-forms modulo the forms Dg with g a polynomial.

**Problem.** The form dx is nonzero in algebraic twisted de Rham cohomology. It becomes exact in the complex of entire forms with the same twisted differential.

**How the definition helps.** Since Dg has degree at least 2 for every nonzero polynomial g, dx is not of this form, so its class is nonzero (our own). The entire function g(x) = exp(x³)∫₀ˣ exp(−t³)dt satisfies Dg = dx, as differentiation shows (our own).

**Paper or page:** [Une introduction aux périodes](https://arxiv.org/abs/2210.03407v1). It says: “L'intégration induit un accouplement parfait”

**Sources:**

- [Hien and Roucairol, Integral representations for solutions of exponential Gauß-Manin systems](https://doi.org/10.24033/bsmf.2564)

### Cohomology rank bounds period equations

**Remember:** Derivatives stay in an r-dimensional space, so r+1 must be dependent.

*True by definition.* MSC 14F40 (de Rham cohomology and algebraic geometry). arXiv math.AG. Level 3: graduate.

**Definition.** Take a smooth projective family over a curve with function field K, and a derivation ∂ of K. The Gauss–Manin connection ∇ is a map on the relative de Rham cohomology of the family, an r-dimensional K-space, with ∇(av) = ∂(a)v + a∇v. Integrating ∇v over a transported cycle gives the derivative of the period of v.

**Problem.** Fix a nonzero derivation of the base function field and a cohomology degree of rank r. All periods of any given rational section satisfy one nonzero linear differential equation over that field of order at most r.

**How the definition helps.** The section and its first r derivatives lie in one r-dimensional space, so they are linearly dependent over the function field (our own). Integration over transported cycles commutes with the connection, so this one dependence is a differential equation for every period.

**Wikipedia:** [Picard–Fuchs equation](https://en.wikipedia.org/wiki/Picard%E2%80%93Fuchs_equation). It says: “In algebraic geometry, this equation has been shown to be a very special case of a general phenomenon, the Gauss–Manin connection.”

**Sources:**

- [Katz and Oda, On the differentiation of De Rham cohomology classes with respect to parameters](https://doi.org/10.1215/kjm/1250524135)

### Relative classes cancel endpoint terms

**Remember:** Whatever df adds along the path, f subtracts at the endpoints.

*True by definition.* MSC 14F40 (de Rham cohomology and algebraic geometry). arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** A relative de Rham class on a smooth affine curve X over ℚ, relative to a finite set of points D, is a pair (ω, g). Here ω is a regular one-form on X and g is a function on D. The pairs (ω, g) and (ω + df, g + f restricted to D) are the same class for every regular function f on X.

**Problem.** For a path chain γ with rational coefficients and endpoints in D, the value ∫γ ω − g(∂γ) depends only on the relative class. Here g(∂γ) sums the signed values of g at the endpoints.

**How the definition helps.** By Stokes’ theorem, adding df changes the integral by f(∂γ), and the change in g removes exactly that amount (our own). The affine relative de Rham theorem says that these explicit pairs compute the relative cohomology group.

**Paper or page:** [An Introduction to Motivic Feynman Integrals](https://arxiv.org/abs/2009.00426v2). It says: “if Y ⊂ X is closed subvariety, we have comp: H•dR(X, Y, 𝕂) ⊗𝕂 ℂ ≅ H•B(X, Y, ℚ) ⊗ℚ ℂ.”

**Sources:**

- [Huber and Müller-Stach, Periods and Nori Motives](https://link.springer.com/book/10.1007/978-3-319-50926-6)

### Top forms represent relative periods

**Remember:** A top form has nothing left to restrict to the boundary.

*True by definition.* MSC 14F40 (de Rham cohomology and algebraic geometry). arXiv math.AG. Level 3: graduate.

**Definition.** Let X be a smooth affine variety of dimension n over a subfield of ℂ, and D a union of smooth hypersurfaces that meet like coordinate hyperplanes. The relative de Rham complex consists of the regular forms on X that pull back to zero on every component of D. Relative de Rham cohomology is the cohomology of this complex.

**Problem.** Every relative de Rham class in degree n has a representative that is a single regular n-form on X.

**How the definition helps.** A degree n class is the class of an n-form in the relative complex. Every n-form lies in this complex, because each component of D has dimension n − 1 (our own). A local calculation on coordinate hyperplanes shows that this complex computes relative cohomology, and affineness lets global forms do so.

**Paper or page:** [An Introduction to Motivic Feynman Integrals](https://arxiv.org/abs/2009.00426v2). It says: “Each class in the top-degree cohomology group HⁿdR(X,D,𝕂) has a representative in Ωⁿ(X).”

**Sources:**

- [Huber and Müller-Stach, Periods and Nori Motives](https://link.springer.com/book/10.1007/978-3-319-50926-6)

### Zero periods force algebraic primitives

**Remember:** On affine varieties, a zero class means a global algebraic primitive.

*True by definition.* MSC 14F40 (de Rham cohomology and algebraic geometry). arXiv math.AG. Level 3: graduate.

**Definition.** The algebraic de Rham cohomology of a smooth affine variety over a field k ⊂ ℂ is the cohomology of its complex of global algebraic differential forms over k. So a closed form has zero class exactly when it is d of a global algebraic form over k.

**Problem.** Let p ≥ 1. If a closed algebraic p-form over k integrates to zero over every rational p-cycle of the complex variety, it is d of an algebraic (p−1)-form over k.

**How the definition helps.** Once the class is zero, the affine definition gives a primitive over k. Grothendieck’s comparison theorem and the perfect integration pairing turn zero periods into a zero class over ℂ. Extending scalars from k to ℂ is injective, so the class is already zero over k (our own).

**Paper or page:** [Une introduction aux périodes](https://arxiv.org/abs/2210.03407v1). It says: “Soit X ⊂ 𝔸ⁿ une variété affine lisse. L'intégration induit un accouplement parfait”

**Sources:**

- [Grothendieck, On the de Rham cohomology of algebraic varieties](https://doi.org/10.1007/BF02684807)

### A base point splits torus motives

**Remember:** Each torus coordinate contributes one unit and one Tate twist.

*True by definition.* MSC 14F42 (Motivic cohomology; motivic homotopy theory). arXiv math.AG. Level 3: graduate.

**Definition.** The Tate motive ℤ(1) over a perfect field is defined by the splitting M(𝔾ₘ) = ℤ ⊕ ℤ(1)\[1\] of the motive of 𝔾ₘ, the line minus the origin. Here ℤ is the unit summand cut out by the point 1, and \[1\] is the degree shift. The motive ℤ(j) is the jth tensor power of ℤ(1).

**Problem.** The split torus with r coordinates is the product of r copies of 𝔾ₘ. Its motive is the direct sum of the motives ℤ(j)\[j\] for 0 ≤ j ≤ r, each with multiplicity r choose j.

**How the definition helps.** The motive of a product is the tensor product of the motives, so the motive of the split torus is the rth tensor power of ℤ ⊕ ℤ(1)\[1\] (our own). Each choice of the second summand in j of the r factors gives one copy of ℤ(j)\[j\] (our own).

**nLab:** [motivic cohomology](https://ncatlab.org/nlab/show/motivic+cohomology). It says: “the multiplicative group 𝔾ₘ := 𝔸¹ − {0}”

**Sources:**

- [Carlo Mazza, Vladimir Voevodsky and Charles Weibel, Lecture Notes on Motivic Cohomology (2006)](https://www.claymath.org/library/monographs/cmim02.pdf)
- [Vladimir Voevodsky, Cancellation Theorem (2010)](https://doi.org/10.4171/DMS/5/20)

### Cycle degrees bound motivic cohomology

**Remember:** Motivic degree p is cycle degree 2q − p, never negative.

*True by definition.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14C25. arXiv math.AG. Level 3: graduate.

**Definition.** Bloch’s cycle complex of a smooth variety X in weight q ≥ 0 has chains only in degrees n ≥ 0. A chain of degree n is a codimension-q cycle on X × Δⁿ that meets each face X × F in codimension at least q. Motivic cohomology H(p,q) is the homology of this complex in degree 2q − p.

**Problem.** For smooth varieties over a field, integral motivic cohomology H(p,q) vanishes when q ≥ 0 and p &gt; 2q.

**How the definition helps.** If p &gt; 2q, then 2q − p is negative, and the complex has no chains there (our own). Voevodsky’s comparison theorem identifies motivic cohomology with this cycle homology.

**nLab:** [motivic cohomology](https://ncatlab.org/nlab/show/motivic+cohomology). It says: “Hᵖ,ᑫ(X,ℤ) = CHᑫ(X,2q−p).”

**Sources:**

- [Carlo Mazza, Vladimir Voevodsky and Charles Weibel, Lecture Notes on Motivic Cohomology (2006)](https://www.claymath.org/library/monographs/cmim02.pdf)

### Derived coefficients retain roots of unity

**Remember:** Derived reduction modulo n keeps what multiplication by n kills.

*Rules out counterexamples.* MSC 14F42 (Motivic cohomology; motivic homotopy theory). arXiv math.AG. Level 3: graduate.

**Definition.** Motivic cohomology modulo n tensors the weight-q complex with the two-term complex ℤ → ℤ, multiplication by n, in degrees −1 and 0. This derived reduction keeps the kernel of multiplication by n one degree lower, as well as the cokernel.

**Problem.** For every field k and n ≥ 2, H(0,1) with ℤ/n coefficients is the group of n-th roots of unity in k.

**How the definition helps.** In weight one the complex is the units k\* in degree one, so the reduction puts the kernel of u ↦ uⁿ in degree zero (our own). That kernel is the group of n-th roots of unity. Reducing the integral degree-zero group, which is zero, would lose them (our own).

**Wikipedia:** [Motivic cohomology](https://en.wikipedia.org/wiki/Motivic_cohomology). It says: “The theories with different coefficients are related by the universal coefficient theorem, as in topology.”

**Sources:**

- [Carlo Mazza, Vladimir Voevodsky and Charles Weibel, Lecture Notes on Motivic Cohomology (2006)](https://www.claymath.org/library/monographs/cmim02.pdf)

### Nisnevich squares give motivic excision

**Remember:** Keep the complement unchanged and the square gives excision.

*Rules out counterexamples.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14F20. arXiv math.AG. Level 3: graduate.

**Definition.** A distinguished Nisnevich square covers X by an open U and an étale map V → X that is an isomorphism over the closed complement of U. Precisely, V ×<sub>X</sub> Z → Z is an isomorphism for Z the reduced complement, and W = U ×<sub>X</sub> V.

**Problem.** For every distinguished Nisnevich square, the motives form an exact triangle M(W) → M(U) ⊕ M(V) → M(X) → M(W)\[1\], where \[1\] is the degree shift.

**How the definition helps.** Motives satisfy Nisnevich descent, and such a square is a Nisnevich cover, so the triangle follows. The complement condition excludes U empty with V → X equal to Spec ℂ → Spec ℝ (our own). The triangle would then give M(Spec ℂ) ≅ M(Spec ℝ), which fails after extension to ℂ: two points against one (our own).

**nLab:** [motive](https://ncatlab.org/nlab/show/motive). It says: “whose underlying presheaves on Sm/S are (∞,1)-sheaves for the Nisnevich topology”

**Sources:**

- [Carlo Mazza, Vladimir Voevodsky and Charles Weibel, Lecture Notes on Motivic Cohomology (2006)](https://www.claymath.org/library/monographs/cmim02.pdf)

### The diagonal gives cup products

**Remember:** Tensor the classes, then pull them back along the diagonal.

*True by definition.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14C25. arXiv math.AG. Level 3: graduate.

**Definition.** For smooth X over a perfect field, a motivic class of bidegree (p,q) is a map M(X) → ℤ(q)\[p\]. The cup product of two classes is their tensor product precomposed with the diagonal M(X) → M(X) ⊗ M(X).

**Problem.** Motivic cup products are associative. Swapping classes of cohomological degrees p and p′ changes the product by the sign (−1) to the power pp′.

**How the definition helps.** The diagonal is coassociative and symmetric, so both properties pass to the product. Both ways to double the diagonal give x ↦ (x,x,x), which gives associativity. The sign comes from the symmetry of shifted complexes, which gives −1 exactly when both degrees are odd (our own).

**Wikipedia:** [Motivic cohomology](https://en.wikipedia.org/wiki/Motivic_cohomology). It says: “the motivic cohomology groups Hⁱ(X,ℤ(j)) form a bigraded ring for every scheme X of finite type over a field.”

**Sources:**

- [Carlo Mazza, Vladimir Voevodsky and Charles Weibel, Lecture Notes on Motivic Cohomology (2006)](https://www.claymath.org/library/monographs/cmim02.pdf)

### Weight one gives units and line bundles

**Remember:** Weight one shifts the units sheaf up one degree.

*True by definition.* MSC 14F42 (Motivic cohomology; motivic homotopy theory). arXiv math.AG. Level 3: graduate.

**Definition.** On a smooth variety X over a field, weight-one motivic cohomology is computed by the Zariski sheaf of invertible regular functions placed in degree one. So H(p,1) is the cohomology of the units sheaf in degree p − 1.

**Problem.** The group H(1,1) is the group of global units, and H(2,1) is the group of line bundles up to isomorphism.

**How the definition helps.** Degree p − 1 = 0 gives the global units. Degree one cohomology of the units sheaf classifies line bundles, glued from trivial bundles by unit transition functions (our own). The comparison theorem identifies this model with Voevodsky’s complex built from cycles.

**Wikipedia:** [Motivic cohomology](https://en.wikipedia.org/wiki/Motivic_cohomology). It says: “the shift \[−1\] means that this sheaf is viewed as a complex in degree 1.”

**Sources:**

- [Carlo Mazza, Vladimir Voevodsky and Charles Weibel, Lecture Notes on Motivic Cohomology (2006)](https://www.claymath.org/library/monographs/cmim02.pdf)

### Extra terms force holomorphic flatness

**Remember:** One more form in the complex forces the connection to be flat.

*Rules out counterexamples.* MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)), 53C08. arXiv math.AG, math.DG. Level 3: graduate.

**Definition.** A degree-two holomorphic Deligne cocycle consists of nowhere-zero functions gᵢⱼ with gᵢⱼgⱼₖ=gᵢₖ and holomorphic one-forms Aᵢ with Aⱼ−Aᵢ=dlog(gᵢⱼ), on the overlaps of an open cover. This is the local data of a line bundle with connection. In weight three the complex has one more term, which adds the condition dAᵢ=0 for every i.

**Problem.** Degree-two holomorphic Deligne classes in weight three classify holomorphic line bundles with flat holomorphic connection up to isomorphism. Weight two classifies all holomorphic line bundles with holomorphic connection.

**How the definition helps.** The condition dAᵢ=0 is exactly flatness of the connection (our own). For example, z dw on the trivial line over ℂ² has derivative dz∧dw ≠ 0, so it counts only in weight two (our own). Gluing the frames and connection forms gives the classification (our own).

**nLab:** [Deligne cohomology](https://ncatlab.org/nlab/show/Deligne+cohomology). It says: “using holomorphic differential forms”

**Wikipedia:** [Deligne cohomology](https://en.wikipedia.org/wiki/Deligne_cohomology). It says: “For q = p = 2, it is the group of isomorphism classes of C×-bundles with connection.”

**Sources:**

- [Helmut Hamm and Lê Dũng Tráng, Picard groups for line bundles with connections, Lemma 1.13.](https://doi.org/10.5427/jsing.2018.18j)

### Finite coefficients erase the Hodge term

**Remember:** Reducing modulo m leaves the lattice and removes the forms.

*True by definition. Confidence: medium.* MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)). arXiv math.AG. Level 3: graduate.

**Definition.** The weight-p Deligne complex on a complex manifold is (2πi)ᵖℤ → 𝒪 → Ω¹ → … → Ωᵖ⁻¹, the inclusion followed by exterior derivatives. Here 𝒪 is the sheaf of holomorphic functions and Ωʲ is the sheaf of holomorphic j-forms. Its reduction modulo m is the cone of multiplication by m.

**Problem.** On a complex manifold, weight p Deligne cohomology with coefficients modulo m equals ordinary cohomology with coefficients (2πi)ᵖℤ modulo m, for p,m ≥ 1.

**How the definition helps.** Every term is torsion-free, so the cone equals the termwise quotient by m (our own). Holomorphic functions and forms are complex vector spaces, so their quotient by m is zero. Only (2πi)ᵖℤ modulo m remains, in degree zero, which gives ordinary cohomology (our own).

**Wikipedia:** [Deligne cohomology](https://en.wikipedia.org/wiki/Deligne_cohomology). It says: “or of holomorphic forms, respectively”

**Sources:**

- [Hélène Esnault and Eckart Viehweg, Deligne–Beilinson cohomology, §1.1](https://archive.mpim-bonn.mpg.de/2980/1/preprint_1987_2.pdf)

### The Deligne cone gives the Jacobian kernel

**Remember:** The cone puts the period quotient one degree higher.

*True by definition.* MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)). arXiv math.AG. Level 3: graduate.

**Definition.** Let Z(p) = (2πi)ᵖℤ, and let Ω•/Fᵖ be the complex of holomorphic forms of degree below p. Weight p Deligne cohomology is the cohomology of the cone of Z(p) → Ω•/Fᵖ, shifted by −1.

**Problem.** On a smooth projective complex variety, degree 2p Deligne cohomology of weight p maps onto the integral classes whose complex images have type (p,p). Its kernel is the intermediate Jacobian: degree 2p−1 complex cohomology modulo Fᵖ and the image of cohomology with Z(p) coefficients.

**How the definition helps.** In the cone’s long exact sequence, the Jacobian quotient comes just before degree 2p Deligne cohomology and integral classes come after it (our own). The holomorphic de Rham theorem and Hodge degeneration identify the cohomology of Ω•/Fᵖ with complex cohomology modulo Fᵖ (our own). Hodge decomposition shows that an integral class dies there exactly when its image has type (p,p), torsion included (our own).

**nLab:** [intermediate Jacobian](https://ncatlab.org/nlab/show/intermediate+Jacobian). It says: “is characterised as being the fiber of a canonical map from (complex analytic) Deligne cohomology”

**Sources:**

- [Hélène Esnault and Eckart Viehweg, Deligne–Beilinson cohomology, §§2 and 7](https://archive.mpim-bonn.mpg.de/2980/1/preprint_1987_2.pdf)

### Weight one classifies line bundles

**Remember:** The exponential turns a two-term complex into transition functions.

*True by definition.* MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)). arXiv math.AG. Level 3: graduate.

**Definition.** The weight-one Deligne complex on a complex manifold is the inclusion 2πiℤ → 𝒪 in degrees zero and one. The exponential identifies its quotient 𝒪/2πiℤ with the sheaf 𝒪\* of nowhere-zero holomorphic functions.

**Problem.** Degree two Deligne cohomology of weight one classifies holomorphic line bundles up to isomorphism, with addition corresponding to tensor product.

**How the definition helps.** Local logarithms make 0 → 2πiℤ → 𝒪 → 𝒪\* → 0 exact, so the complex equals 𝒪\* in degree one (our own). Degree one classes of 𝒪\* are transition functions that glue line bundles, and products glue tensor products (our own).

**Wikipedia:** [Deligne cohomology](https://en.wikipedia.org/wiki/Deligne_cohomology). It says: “the group of isomorphism classes of smooth (or holomorphic, depending on the context) principal C×-bundles”

**Sources:**

- [Hélène Esnault and Eckart Viehweg, Deligne–Beilinson cohomology, §1.4](https://archive.mpim-bonn.mpg.de/2980/1/preprint_1987_2.pdf)

### Constructible sets are exactly what images of morphisms produce

**Remember:** Finite unions of open-minus-open pieces, which images of morphisms preserve.

*Makes the theorem clean to state or prove.* MSC 14F45 (Topological properties in algebraic geometry), 14A15. arXiv math.AG. Level 3: graduate.

**Definition.** A constructible set is a finite union of differences U minus V of retrocompact open sets, those whose intersection with every quasi-compact open is quasi-compact. In a Noetherian space, these are the finite unions of locally closed sets.

**Problem.** Chevalley's theorem says that a finitely presented morphism of schemes sends locally constructible sets to locally constructible sets. A set is locally constructible if it is constructible in each member of some open cover.

**How the definition helps.** Images need finite unions: (x,y) ↦ (x,xy) has image the open set x≠0 plus the origin, which is not locally closed (our own). Chevalley’s theorem shows that these unions are stable under finitely presented images. The general definition needs the opens to be retrocompact.

**Wikipedia:** [Constructible set (topology)](https://en.wikipedia.org/wiki/Constructible_set_%28topology%29). It says: “Chevalley's theorem in the generality stated above would fail if the simplified definition of constructible sets (without restricting to retrocompact open sets in the definition) were used.”

**Sources:**

- [Alexander Grothendieck, Éléments de géométrie algébrique IV, première partie, Publications Mathématiques de l'IHÉS 20 (1964), Théorème 1.8.4](https://doi.org/10.1007/BF02684747)

### Products over closed points make arithmetic zeta multiply over pieces

**Remember:** Partition the closed points, and the product splits into matching factors.

*True by definition.* MSC 14G10 (Zeta functions and related questions in algebraic geometry (e.g., Birch-Swinnerton-Dyer conjecture)), 11M41. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** The arithmetic zeta function of a nonempty scheme X of finite type over ℤ is the product, over its closed points x, of (1 − N(x)⁻ˢ)⁻¹. Here N(x) is the size of the finite residue field at x.

**Problem.** For a closed part U of X with open complement V, ζ(X, s) = ζ(U, s)ζ(V, s) when the real part of s exceeds dim X. In the same range, ζ(X, s) is the product of the zeta functions of the reductions of X modulo all primes p.

**How the definition helps.** Each closed point lies in exactly one of U and V, and over exactly one prime p, so both identities regroup the same factors. Regrouping is valid because the product converges absolutely when the real part of s exceeds dim X (our own).

**Wikipedia:** [Arithmetic zeta function](https://en.wikipedia.org/wiki/Arithmetic_zeta_function). It says: “the zeta function of X is the product of the ones of the reduction of X modulo the primes p”

**Sources:** none listed.

### Zeta coefficients count symmetric powers

**Remember:** An effective zero-cycle is a multiset of geometric points fixed by Frobenius.

*True by definition.* MSC 14G10 (Zeta functions and related questions in algebraic geometry (e.g., Birch-Swinnerton-Dyer conjecture)), 14G15. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** An effective zero-cycle on a variety over a finite field is a finite formal sum of closed points with nonnegative multiplicities. Its degree counts each closed point with its residue degree e, and such a point is one Frobenius orbit of e geometric points. The nth zeta coefficient is the number of effective zero-cycles of degree n.

**Problem.** For a quasi-projective variety over a finite field, its nth zeta coefficient counts rational points of its nth symmetric power, which parametrizes unordered n-tuples.

**How the definition helps.** A rational point of the nth symmetric power is an unordered n-tuple of geometric points that Frobenius preserves (our own). Such a multiset has constant multiplicity on each Frobenius orbit, so it is exactly an effective zero-cycle of degree n.

**Paper or page:** [A MacDonald formula for zeta functions of varieties over finite fields](https://arxiv.org/abs/1707.03479). It says: “For X a quasi-projective variety over 𝔽q, Nᵣ(Symⁿ X) = φ(Nᵣ(X), N₂ᵣ(X), …, Nₙᵣ(X))”

**Sources:**

- [Jonathan Huang, A MacDonald formula for zeta functions of varieties over finite fields](https://arxiv.org/abs/1707.03479)

### Zeta numerators count Jacobian points

**Remember:** Set t to one, and det(1 − F) counts Frobenius-fixed Jacobian points.

*True by definition.* MSC 14G10 (Zeta functions and related questions in algebraic geometry (e.g., Birch-Swinnerton-Dyer conjecture)), 11G20. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** For a smooth projective geometrically connected curve over a field of size q, the zeta numerator is det(1 − tF). Here F is the q-power Frobenius on the ℓ-adic Tate module of the Jacobian tensored with ℚ, for a prime ℓ other than the characteristic.

**Problem.** The value of this numerator at one equals the number of rational points of the Jacobian.

**How the definition helps.** At t = 1 this is det(1 − F), the degree of the isogeny 1 − F of the Jacobian (our own explanation). The differential of 1 − F is the identity, so its degree counts its kernel. That kernel is the set of Frobenius-fixed points, which are the rational points.

**Paper or page:** [The Torelli locus and Newton polygons](https://arxiv.org/abs/2509.00998). It says: “The characteristic polynomial of the Frobenius endomorphism of Jac(C) is P(Jac(C)/𝔽q,T) = T²ᵍL(C/𝔽q,T⁻¹).”

**Sources:** none listed.

### Brauer evaluations constrain rational points

**Remember:** Evaluations of a global point must cancel across all places.

*Makes the theorem clean to state or prove.* MSC 14G12 (Hasse principle, weak and strong approximation, Brauer-Manin obstruction), 14G05. arXiv math.NT, math.AG. Level 3: graduate.

**Definition.** The Brauer–Manin set of a variety over a number field contains the families of local points, one in each completion and integral at almost all primes, that pass every Brauer test. A family passes the test of a Brauer class when the invariants in ℚ/ℤ of its local evaluations sum to zero.

**Problem.** Every rational point gives a family in the Brauer–Manin set. An empty Brauer–Manin set therefore rules out a rational point even when points exist in every completion.

**How the definition helps.** A rational point evaluates each Brauer class to a global class, so global reciprocity makes the local invariants sum to zero (our own). So the family given by a rational point passes every test.

**Paper or page:** [Pullback Method with Applications to Severi-Brauer Fibrations](https://arxiv.org/abs/2410.15125v3). It says: “Moreover, the obstruction is captured by a single Brauer class of order p.”

**Sources:**

- [Pullback Method with Applications to Severi-Brauer Fibrations](https://arxiv.org/abs/2410.15125v3)

### Tate–Shafarevich detects Hasse failures

**Remember:** Keep the torsors that acquire an origin over every completion.

*True by definition.* MSC 14G12 (Hasse principle, weak and strong approximation, Brauer-Manin obstruction), 11G10. arXiv math.NT, math.AG. Level 3: graduate.

**Definition.** Let A be an abelian variety over a number field k. An A-torsor is a k-variety with an A-action that becomes A acting on itself by translations over an algebraic closure. The Tate–Shafarevich group consists of the isomorphism classes of A-torsors that have a point over every completion of k.

**Problem.** The Tate–Shafarevich group of A is zero exactly when every A-torsor with a point over every completion of k has a k-point.

**How the definition helps.** A k-point serves as an origin, so a torsor has a k-point exactly when it is isomorphic to A, the zero class (our own). So every such torsor has a k-point exactly when the group has no nonzero class.

**Wikipedia:** [Tate–Shafarevich group](https://en.wikipedia.org/wiki/Tate%E2%80%93Shafarevich_group). It says: “the group measures the extent to which the Hasse principle fails to hold for rational equations”

**Sources:**

- [Serge Lang and John Tate, Principal Homogeneous Spaces Over Abelian Varieties (1958)](https://doi.org/10.2307/2372778)

### Connected groups have trivial finite-field torsors

**Remember:** Connected groups cannot hide a torsor from a finite field.

*Rules out counterexamples.* MSC 14G15 (Finite ground fields in algebraic geometry), 14G05. arXiv math.NT, math.AG. Level 3: graduate.

**Definition.** A torsor under an algebraic group G over a finite field is a space with a G-action that becomes G acting on itself by translations over an algebraic closure. Here G must be smooth and stay connected over the algebraic closure.

**Problem.** Every torsor under a smooth connected algebraic group over a finite field has a rational point.

**How the definition helps.** For connected G, Lang’s theorem writes every element a as g⁻¹F(g), with F the Frobenius. Pick a geometric point t with F(t) = ta; then tg⁻¹ is fixed by Frobenius, a rational point (our own). Connectedness excludes the constant group of order two, whose torsor from the quadratic extension has no rational point (our own).

**Wikipedia:** [Lang's theorem](https://en.wikipedia.org/wiki/Lang%27s_theorem). It says: “and, consequently, any G-bundle on Spec 𝔽q is isomorphic to the trivial one.”

**Sources:**

- [Serge Lang, Algebraic Groups Over Finite Fields (1956)](https://doi.org/10.2307/2372673)

### Tensor products count Weil restriction points

**Remember:** To count points of a Weil restriction, split the tensor product of fields.

*True by definition.* MSC 14G15 (Finite ground fields in algebraic geometry), 11T30. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** The Weil restriction of a variety X from a field L to a subfield k is defined by its points. Over a k-algebra R, its points are the points of X over R ⊗ₖ L.

**Problem.** Let X be quasi-projective over the degree d extension of 𝔽q, with M points over the extension of degree lcm(d,n). Over the degree n extension of 𝔽q, the Weil restriction of X to 𝔽q has M raised to the power gcd(d,n) points.

**How the definition helps.** Over the degree n extension of 𝔽q, the tensor product with the degree d field splits into gcd(d,n) copies of the degree lcm(d,n) field (our own). Each factor gives M points, since the embeddings differ only by Frobenius. The representability theorem supplies a variety with this functor of points.

**Wikipedia:** [Weil restriction](https://en.wikipedia.org/wiki/Weil_restriction). It says: “(In particular, the k-rational points of \\operatorname{Res}<sub>L/k</sub>X are the L-rational points of X.)”

**Sources:** none listed.

### Group schemes retain supersingular torsion

**Remember:** One geometric point can carry many copies in its coordinate algebra.

*Makes the theorem clean to state or prove.* MSC 14G17 (Positive characteristic ground fields in algebraic geometry), 14H52. arXiv math.NT, math.AG. Level 3: graduate.

**Definition.** For an elliptic curve E in characteristic p, the kernel E\[pⁿ\] is the scheme-theoretic fibre of multiplication by pⁿ over the origin. Its length is the dimension of its coordinate algebra, so it counts points with multiplicity. E is supersingular when E\[p\] has only the origin as a geometric point.

**Problem.** For every positive integer n, the kernel E\[pⁿ\] has length p²ⁿ. On a supersingular elliptic curve, it has only one geometric point.

**How the definition helps.** Multiplication by pⁿ has degree p²ⁿ, so its fibre over the origin has length p²ⁿ. On a supersingular curve, a geometric point killed by pⁿ is the origin, by induction from E\[p\]. So one point carries the whole length (our own).

**nLab:** [the Barsotti-Tate group of an abelian variety](https://ncatlab.org/nlab/show/the+Barsotti-Tate+group+of+an+abelian+variety). It says: “Then A(p) := ⋃ⱼ ker pʲ idₐ is a p-divisible group.”

**Wikipedia:** [Supersingular elliptic curve](https://en.wikipedia.org/wiki/Supersingular_elliptic_curve). It says: “an elliptic curve is supersingular if and only if the group of geometric points of order p is trivial.”

**Sources:** none listed.

### A closed subset of a product of intervals makes the Berkovich spectrum compact and Hausdorff

**Remember:** Bounded multiplicative seminorms sit in a product of closed intervals.

*True by definition.* MSC 14G22 (Rigid analytic geometry), 46J20, 54D30. arXiv math.AG, math.FA. Level 3: graduate.

**Definition.** Let R be a seminormed ring: a commutative ring with a unit and a map \|·\|<sub>R</sub> to the real numbers ≥ 0 with \|0\|<sub>R</sub> = 0, \|−1\|<sub>R</sub> ≤ 1, \|xy\|<sub>R</sub> ≤ \|x\|<sub>R</sub> \|y\|<sub>R</sub> and \|x + y\|<sub>R</sub> ≤ \|x\|<sub>R</sub> + \|y\|<sub>R</sub>. The Berkovich spectrum ℳ(R) is the set of maps ‖·‖ : R → ℝ<sub>≥0</sub> with ‖0‖ = 0, ‖1‖ = 1, ‖xy‖ = ‖x‖‖y‖ and ‖x + y‖ ≤ ‖x‖ + ‖y‖ that are bounded by the seminorm: ‖r‖ ≤ \|r\|<sub>R</sub>. Its topology is that of a subspace of the product of the closed intervals \[0, \|r\|<sub>R</sub>\], one for each r in R.

**Problem.** For every seminormed ring R, the Berkovich spectrum ℳ(R) is a compact Hausdorff space.

**How the definition helps.** The product of the closed intervals \[0, \|r\|<sub>R</sub>\] is compact and Hausdorff by Tychonoff's theorem. Each condition in the definition is an equation or a weak inequality between at most three coordinates, so it gives a closed subset (our own step). A closed subset of a compact Hausdorff space is compact and Hausdorff. The definition gives no reason for the spectrum to have a point. The work moves there: Theorem 2.14 of the paper shows that ℳ(R) is not empty when \|1\|<sub>R</sub> = 1. Its proof passes to a quotient field and chooses a minimal seminorm on it.

**Paper or page:** [Berkovich Motives, Definition 2.13](https://arxiv.org/abs/2412.03382). It says: “By its definition, ℳ(R) is a compact Hausdorff space.”

**Sources:**

- [V. G. Berkovich, Spectral Theory and Analytic Geometry over Non-Archimedean Fields, Mathematical Surveys and Monographs 33, American Mathematical Society, 1990](https://doi.org/10.1090/surv/033)
- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### A finite intersection of rational subsets is rational: multiply the generators

**Remember:** Multiply the numerators, and multiply the denominators.

*True by definition.* MSC 14G22 (Rigid analytic geometry), 13A18. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** Let X = Spa(A, A<sup>+</sup>) be the adic spectrum of a Huber pair: its points x are the continuous valuations f ↦ \|f(x)\| on the topological ring A that are at most 1 on the subring A<sup>+</sup>. Let s be an element of A and T a finite subset of A such that the ideal T·A generated by T is open in A. The rational subset U(T/s) is the set of points x of X with \|t(x)\| ≤ \|s(x)\| ≠ 0 for all t in T.

**Problem.** The intersection of two rational subsets of Spa(A, A<sup>+</sup>) is a rational subset. If the two subsets are given by (T, s) and (T′, s′), then their intersection is the set where \|tt′\|, \|ts′\| and \|st′\| are at most \|ss′\| ≠ 0, for all t in T and t′ in T′.

**How the definition helps.** The definition uses only inequalities between absolute values, and absolute values are multiplicative. So the conditions \|t\| ≤ \|s\| ≠ 0 and \|t′\| ≤ \|s′\| ≠ 0 together say the same as the conditions on the products. One point needs care: the new finite set must generate an open ideal. The ideals T·A and T′·A both contain an ideal of definition I, so the products tt′ generate an ideal that contains I<sup>2</sup>, and this ideal is open. The work lies in the next theorem of the text, from Huber: a rational subset is the adic spectrum of a complete Huber pair that has a universal property.

**Paper or page:** [Definition 3.1.1 and Proposition 3.1.2](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “The intersection of finitely many rational subsets is again rational.”

**Sources:**

- [R. Huber, Continuous valuations, Math. Z. 212 (1993)](https://doi.org/10.1007/BF02571668)
- [R. Huber, A generalization of formal schemes and rigid analytic varieties, Math. Z. 217 (1994)](https://doi.org/10.1007/BF02571959)

### A function on a complete Huber pair is a unit exactly when it vanishes at no point

**Remember:** No zero on Spa means a unit, as on Spec.

*Makes the theorem clean to state or prove.* MSC 14G22 (Rigid analytic geometry), 13A18. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** Let (A, A<sup>+</sup>) be a Huber pair: a Huber ring A with an open, integrally closed subring A<sup>+</sup> of power-bounded elements. A continuous valuation on A is a map a ↦ \|a\| from A to Γ ∪ {0}, for a totally ordered abelian group Γ, with \|ab\| = \|a\|\|b\|, \|a+b\| ≤ max(\|a\|, \|b\|), \|0\| = 0, \|1\| = 1, and with the set {a : \|a\| &lt; γ} open for each γ in the image; two such maps are equivalent if they order the elements of A in the same way. The adic spectrum Spa(A, A<sup>+</sup>) is the set of equivalence classes of continuous valuations with \|f\| ≤ 1 for all f in A<sup>+</sup>, with the topology generated by the sets {x : \|f(x)\| ≤ \|g(x)\| ≠ 0} for f and g in A.

**Problem.** Let (A, A<sup>+</sup>) be a complete Huber pair. If A is not the zero ring, then Spa(A, A<sup>+</sup>) is not empty. An element f of A is invertible if and only if \|f(x)\| ≠ 0 at every point x of Spa(A, A<sup>+</sup>).

**How the definition helps.** A point x gives each element f a value \|f(x)\|, so the phrase that f vanishes at no point has a meaning, as it does for the prime ideals of a ring. The second claim follows from the first. Let f be not invertible. Then 1 is not in the closure of the ideal (f): otherwise fg − 1 is topologically nilpotent for some g, and then fg is invertible. So the separated completion of A/f is not zero. A point of its adic spectrum gives a point of Spa(A, A<sup>+</sup>) where f vanishes. The work is the first claim, that a nonzero complete Huber pair has a continuous valuation. The text cites Huber's Proposition 3.6 for it.

**Paper or page:** [Definition 2.3.2 and Proposition 2.3.10](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “An element f ∈ A is invertible if and only if for all x ∈ X, \|f(x)\| ≠ 0.”

**Sources:**

- [R. Huber, Continuous valuations, Math. Z. 212 (1993)](https://doi.org/10.1007/BF02571668)

### A ring of integral elements is the set of functions bounded by 1 on its adic spectrum

**Remember:** A<sup>+</sup> records which inequalities \|f\| ≤ 1 hold at every point.

*Makes the theorem clean to state or prove.* MSC 14G22 (Rigid analytic geometry), 13A18, 13B22. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** Let A be a Huber ring: a topological ring with an open subring whose topology is given by the powers of a finitely generated ideal. A ring of integral elements of A is a subring A<sup>+</sup> that is open, is integrally closed in A, and lies in the ring A° of power-bounded elements (elements whose powers form a bounded set); the pair (A, A<sup>+</sup>) is then called a Huber pair. Its adic spectrum Spa(A, A<sup>+</sup>) is the set of equivalence classes of continuous valuations x on A with \|f(x)\| ≤ 1 for all f in A<sup>+</sup>.

**Problem.** Let (A, A<sup>+</sup>) be a complete Huber pair and X = Spa(A, A<sup>+</sup>). Then A<sup>+</sup> is the set of all f in A with \|f(x)\| ≤ 1 for every point x of X. So the set X of valuations determines A<sup>+</sup>, and two different rings of integral elements of A have different adic spectra.

**How the definition helps.** The definition asks for properties that a set of the form {f : \|f(x)\| ≤ 1 for all x in X} has, so such an equality can hold. Such a set is a subring, by the rules \|fg\| = \|f\|\|g\| and \|f+g\| ≤ max(\|f\|, \|g\|). It is integrally closed: if f<sup>n</sup> + a<sub>1</sub> f<sup>n−1</sup> + … + a<sub>n</sub> = 0 and every \|a<sub>i</sub>(x)\| ≤ 1, then \|f(x)\| &gt; 1 is impossible, because f<sup>n</sup> would be the largest term (our own check). The work is the converse, which the text cites from Huber's Lemma 3.3: an element with \|f(x)\| ≤ 1 at every point lies in A<sup>+</sup>. Proposition 3.3.1 of the same text turns this into a bijection between rings of integral elements and the sets of continuous valuations cut out by conditions \|f\| ≤ 1 for f in A°.

**Paper or page:** [Definition 2.2.12 and Proposition 2.3.10](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “One has A<sup>+</sup> = {f ∈ A \| \|f(x)\| ≤ 1, for all x ∈ X}.”

**Sources:**

- [R. Huber, Continuous valuations, Math. Z. 212 (1993)](https://doi.org/10.1007/BF02571668)

### A Tate ring is a ring of definition with one topologically nilpotent element inverted

**Remember:** One small unit gives the topology, and its inverse gives the ring.

*True by definition.* MSC 14G22 (Rigid analytic geometry), 13J99, 46J05. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** A Huber ring is a topological ring A with an open subring A<sub>0</sub>, called a ring of definition, whose topology is given by the powers of a finitely generated ideal. A Tate ring is a Huber ring that contains a topologically nilpotent unit: an invertible element g whose powers g<sup>n</sup> tend to 0. For example, ℚ<sub>p</sub> and ℚ<sub>p</sub>⟨T⟩ are Tate rings with g = p, but ℤ<sub>p</sub> and ℤ<sub>p</sub>\[\[T\]\] are not.

**Problem.** Let A be a Tate ring with a topologically nilpotent unit g, and let A<sub>0</sub> be any ring of definition of A. Then g<sup>n</sup> lies in A<sub>0</sub> for some n. For such n, the powers of g<sup>n</sup> A<sub>0</sub> form a basis of neighbourhoods of 0 in A<sub>0</sub>, and A = A<sub>0</sub>\[1/g<sup>n</sup>\]. So one element generates an ideal of definition, and A arises from A<sub>0</sub> when that element is inverted.

**How the definition helps.** The unit g gives both facts in a few lines. For x in A, the products g<sup>n</sup> x tend to 0 and A<sub>0</sub> is open, so they lie in A<sub>0</sub> for large n. Thus x lies in A<sub>0</sub>\[1/g\]. Next, replace g by a power that lies in an ideal of definition I. Multiplication by 1/g is continuous, so gA<sub>0</sub> is open and contains some I<sup>m</sup>. Then g<sup>m</sup> A<sub>0</sub> ⊂ I<sup>m</sup> ⊂ gA<sub>0</sub>, so g and I give the same topology. So in a Tate ring no ideal has to be chosen: one element gives the topology. The proof uses only the definition, and later results rest on it, for example that every map out of a Tate ring is adic (Lemma 5.1.2 of the same text).

**Paper or page:** [Definition 2.2.5 and Proposition 2.2.6](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “there exists n large enough so that g<sup>n</sup> ∈ A<sub>0</sub>, and then A<sub>0</sub> is g<sup>n</sup>-adic. Furthermore A = A<sub>0</sub>\[(g<sup>n</sup>)<sup>−1</sup>\].”

**Sources:**

- [R. Huber, Continuous valuations, Math. Z. 212 (1993)](https://doi.org/10.1007/BF02571668)
- [P. Scholze and J. Weinstein, Berkeley Lectures on p-adic Geometry, Princeton University Press, 2020](https://doi.org/10.23943/princeton/9780691202082.001.0001)

### A uniform separated Tate ring has no nilpotent elements

**Remember:** A nilpotent element stays power-bounded under every division by g.

*True by definition.* MSC 14G22 (Rigid analytic geometry), 13J99, 46J05. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** Let A be a Huber ring: a topological ring with an open subring whose topology is given by the powers of a finitely generated ideal. An element x of A is power-bounded if for each open neighbourhood U of 0 there is an open neighbourhood V of 0 with V·x<sup>n</sup> ⊂ U for all n ≥ 0. The ring A is uniform if the subring A° of power-bounded elements is bounded, that is, for each U some V has V·A° ⊂ U.

**Problem.** Let A be a uniform Huber ring that is separated (Hausdorff) and Tate, which means that A has a unit g whose powers tend to 0. Then A is reduced: its only nilpotent element is 0. The ring ℚ<sub>p</sub>\[T\]/T<sup>2</sup> with the p-adic topology is not uniform, because its power-bounded elements form the unbounded ring ℤ<sub>p</sub> ⊕ ℚ<sub>p</sub> T.

**How the definition helps.** Let x be nilpotent. Then g<sup>−n</sup>x is nilpotent for every n. A nilpotent element has only finitely many distinct powers, so it is power-bounded. Hence g<sup>−n</sup>x lies in A°, and x lies in g<sup>n</sup> A° for all n. Because A° is bounded, it is a ring of definition, and it carries the g-adic topology. Because A is separated, the sets g<sup>n</sup> A° meet only in 0, so x = 0. A stronger fact needs real work. For an analytic Huber pair with A uniform, Theorem 5.2.1 of the same text, from Berkovich, says that A maps homeomorphically onto its image in the product of the completed residue fields K(x) of the points x of its adic spectrum.

**Paper or page:** [Definition 2.2.11 and the remark after it](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “We remark that if A is separated, Tate, and uniform, then A is reduced.”

**Sources:**

- [P. Scholze and J. Weinstein, Berkeley Lectures on p-adic Geometry, Princeton University Press, 2020](https://doi.org/10.23943/princeton/9780691202082.001.0001)

### Along an adic map of Huber pairs, the preimage of a rational subset is rational

**Remember:** Open ideals stay open, so rational stays rational.

*True by definition.* MSC 14G22 (Rigid analytic geometry), 13J99. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** A Huber ring is a topological ring A with an open subring A<sub>0</sub>, called a ring of definition, and a finitely generated ideal I of A<sub>0</sub>, called an ideal of definition, whose powers form a basis of open neighbourhoods of 0. A continuous homomorphism f : A → B of Huber rings is adic if, for rings of definition A<sub>0</sub> and B<sub>0</sub> with f(A<sub>0</sub>) ⊂ B<sub>0</sub> and an ideal of definition I of A<sub>0</sub>, the ideal of B<sub>0</sub> generated by f(I) is an ideal of definition. If this holds for one choice of A<sub>0</sub>, B<sub>0</sub> and I, it holds for every choice.

**Problem.** Let (A, A<sup>+</sup>) → (B, B<sup>+</sup>) be an adic map of Huber pairs. Then the preimage of each rational subset of Spa(A, A<sup>+</sup>) under the map Spa(B, B<sup>+</sup>) → Spa(A, A<sup>+</sup>) is a rational subset of Spa(B, B<sup>+</sup>). A rational subset is a set {x : \|t(x)\| ≤ \|s(x)\| ≠ 0 for all t in T} for a finite set T that generates an open ideal.

**How the definition helps.** The definition makes open ideals stay open. The preimage of the set given by T and s is the set given by f(T) and f(s), because \|a(y)\| for a in A is \|f(a)(y)\|. It remains to check that f(T) generates an open ideal of B. The ideal T·A contains an ideal of definition I. Because f is adic, f(I) generates an ideal of definition of B<sub>0</sub>, which is open, and the ideal generated by f(T) contains it. The claim fails for ℤ<sub>p</sub> → ℤ<sub>p</sub>\[\[T\]\], which is not adic. The preimage of the rational subset {p ≠ 0} of Spa ℤ<sub>p</sub> is the open unit disc, which is not quasi-compact, while rational subsets are quasi-compact (our own combination of statements of the text).

**Paper or page:** [Definition 5.1.1 and Proposition 5.1.5](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “If (A, A<sup>+</sup>) → (B, B<sup>+</sup>) is adic, then pullback along the associated map of topological spaces Spa(B, B<sup>+</sup>) → Spa(A, A<sup>+</sup>) preserves rational subsets.”

**Sources:**

- [R. Huber, Continuous valuations, Math. Z. 212 (1993)](https://doi.org/10.1007/BF02571668)
- [P. Scholze and J. Weinstein, Berkeley Lectures on p-adic Geometry, Princeton University Press, 2020](https://doi.org/10.23943/princeton/9780691202082.001.0001)

### Berkovich spectra give p-adic analytic spaces that are locally connected

**Remember:** A Berkovich point measures the size of functions, not just where they vanish.

*Makes the theorem clean to state or prove.* MSC 14G22 (Rigid analytic geometry), 54D05. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** The Berkovich spectrum of an affinoid algebra A over a nonarchimedean field is the set of bounded multiplicative seminorms on A. Each seminorm must extend the absolute value of the field. The topology is the weakest one that makes each map x ↦ \|a\|ₓ continuous, where \|a\|ₓ is the value of the seminorm x at a.

**Problem.** Smooth Berkovich analytic spaces over ℚₚ are locally contractible and hence locally connected. Domains in ℚₚⁿ with their subspace topology are totally disconnected.

**How the definition helps.** Seminorms can vary continuously, for example the sup norms on discs of growing radius, so the space has paths (our own). Berkovich’s theorem proves that smooth spaces are locally contractible. In ℚₚⁿ, clopen balls separate any two distinct points (our own).

**nLab:** [analytic spectrum](https://ncatlab.org/nlab/show/analytic+spectrum), [p-adic number](https://ncatlab.org/nlab/show/p-adic+number), [Berkovich space](https://ncatlab.org/nlab/show/Berkovich+space). It says: “Moreover, one may sensibly assign to an p-adic domain a topological space which is well behaved (in particular locally connected and even locally contractible), this is the analytic spectrum construction.”

**Sources:**

- [Vladimir G. Berkovich, Spectral Theory and Analytic Geometry over Non-Archimedean Fields, Mathematical Surveys and Monographs 33, American Mathematical Society (1990)](https://doi.org/10.1090/surv/033)

### Coefficients that tend to 0 allow Weierstrass division, so Tate algebras are noetherian

**Remember:** Coefficients that tend to 0 leave a last largest term to divide by.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14G22 (Rigid analytic geometry), 12J27, 13J05. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** Let K be a field that is complete for a nontrivial nonarchimedean absolute value, such as the field ℚ<sub>p</sub> of p-adic numbers. The Tate algebra T<sub>n</sub> = K⟨ξ<sub>1</sub>, …, ξ<sub>n</sub>⟩ is the ring of formal power series ∑ a<sub>α</sub>ξ<sup>α</sup> in n variables with coefficients in K such that \|a<sub>α</sub>\| tends to 0 as the degree of the monomial ξ<sup>α</sup> grows. These are the power series that converge on the closed unit polydisc, and the Gauss norm of such a series is its largest \|a<sub>α</sub>\|.

**Problem.** The Tate algebra T<sub>n</sub> is a noetherian unique factorization domain of Krull dimension n. So every ideal of T<sub>n</sub> is finitely generated, and every ideal of the Tate algebra K⟨ξ⟩ in one variable is generated by one element.

**How the definition helps.** Because the coefficients tend to 0, a nonzero series has a largest coefficient, and only finitely many coefficients are that large. After a change of variables, a series g is distinguished in ξ<sub>n</sub>: as a series in ξ<sub>n</sub> over T<sub>n−1</sub>, its coefficient of ξ<sub>n</sub><sup>s</sup> is a unit with the Gauss norm of g, and later coefficients are smaller. Weierstrass division by g then makes T<sub>n</sub>/(g) a finite T<sub>n−1</sub>-module, and induction on n gives the noetherian property. In one variable, each series is a unit times a polynomial, so each ideal is principal. These summaries are our own; the work is Weierstrass division. On the open disc this fails: the factors of log(1+T) give a strictly increasing chain of principal ideals (our own).

**Wikipedia:** [Restricted power series](https://en.wikipedia.org/wiki/Restricted_power_series), [Weierstrass preparation theorem](https://en.wikipedia.org/wiki/Weierstrass_preparation_theorem). It says: “As consequence of the division, preparation theorems and Noether normalization, T<sub>n</sub> is a Noetherian unique factorization domain of Krull dimension n.”

**Paper or page:** [Example 3.1.9](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “But ℂ<sub>p</sub>⟨T<sub>1</sub>, …, T<sub>n</sub>⟩ is noetherian, so case 3 applies.”

**Sources:**

- [J. Tate, Rigid analytic spaces, Invent. Math. 12 (1971)](https://doi.org/10.1007/BF01403307)
- [S. Bosch, U. Güntzer and R. Remmert, Non-Archimedean Analysis, Grundlehren der mathematischen Wissenschaften 261, Springer, 1984](https://doi.org/10.1007/978-3-642-52229-1)

### Completing a Huber pair does not change its adic spectrum

**Remember:** A continuous valuation cannot tell a ring from its completion.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14G22 (Rigid analytic geometry), 13J10, 13A18. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** Let (A, A<sup>+</sup>) be a Huber pair, and let A<sub>0</sub> be a ring of definition of A: an open subring whose topology is given by the powers of a finitely generated ideal I. The completion of A is Â = Â<sub>0</sub> ⊗ A, with the tensor product over A<sub>0</sub>, where Â<sub>0</sub> is the inverse limit of the rings A<sub>0</sub>/I<sup>n</sup>. The completion of the pair is (Â, Â<sup>+</sup>), where Â<sup>+</sup> is the closure of the image of A<sup>+</sup> in Â.

**Problem.** For every Huber pair (A, A<sup>+</sup>), the natural map from Spa(Â, Â<sup>+</sup>) to Spa(A, A<sup>+</sup>) is a homeomorphism. This map restricts a continuous valuation on Â to A. So a Huber pair and its completion have the same points and the same open sets.

**How the definition helps.** Completion adds only limits of elements of A, and a continuous valuation is fixed by its values on a dense subring. So the restriction map from Spa(Â, Â<sup>+</sup>) to Spa(A, A<sup>+</sup>) is one-to-one (our own check, using that the sets {\|a\| &lt; γ} are open). The real work is that every point of Spa(A, A<sup>+</sup>) extends to Â and that the open sets match. The text cites Huber's Proposition 3.9 for the whole statement. The text does not define Â<sup>+</sup>; we take the closure of the image of A<sup>+</sup>, the usual convention (our own reading). The result is used at once: it shows that a rational subset is the adic spectrum of its ring of functions (Theorem 3.1.3 of the same text).

**Paper or page:** [Proposition 2.3.9](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “Then the natural map is a homeomorphism Spa(Â, Â<sup>+</sup>) ≅ Spa(A, A<sup>+</sup>).”

**Sources:**

- [R. Huber, Continuous valuations, Math. Z. 212 (1993)](https://doi.org/10.1007/BF02571668)

### Linear factors fix a point of the Berkovich line by the sizes of T − a, which gives four types of points

**Remember:** A point of the line is a nested family of discs, and the type says how the family ends.

*True by definition.* MSC 14G22 (Rigid analytic geometry), 32P05, 12J25. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** Let C be an algebraically closed field that is complete for a nontrivial nonarchimedean absolute value. The Berkovich affine line over C is the set of multiplicative seminorms on the polynomial ring C\[T\] that extend the absolute value of C. Its topology is the weakest one for which x ↦ ‖f‖<sub>x</sub> is continuous for every polynomial f. Each a in C gives the point f ↦ \|f(a)\|. The points with ‖T‖<sub>x</sub> ≤ 1 form the closed unit disc, which is the Berkovich spectrum of the Tate algebra C⟨T⟩<sub>1</sub>.

**Problem.** A point x of the closed unit disc is determined by the numbers x<sub>a</sub> = ‖T − a‖<sub>x</sub> for a in C with \|a\| ≤ 1. The points have four types. Type 1: some x<sub>a</sub> is 0. Type 2: the smallest x<sub>a</sub> is positive and is the absolute value of an element of C. Type 3: the smallest x<sub>a</sub> is positive and is not such a value. Type 4: no x<sub>a</sub> is smallest. The closed unit disc is an inverse limit of finite trees.

**How the definition helps.** C is algebraically closed, so every polynomial is a constant times a product of factors T − a. A multiplicative seminorm is therefore fixed by its values on these factors. The ultrametric inequality limits the values: x<sub>a</sub> ≤ max(x<sub>b</sub>, \|a − b\|) and \|a − b\| ≤ max(x<sub>a</sub>, x<sub>b</sub>). For finitely many a these inequalities give a finite tree, and the disc is the inverse limit. A point is thus a nested family of discs with centre a and radius x<sub>a</sub>, and the type says how the family ends (our own picture). That the disc is the spectrum of C⟨T⟩<sub>1</sub> is our own check. The work is to show that every solution of the inequalities comes from a point, and to find the residue field of each type.

**Wikipedia:** [Berkovich space](https://en.wikipedia.org/wiki/Berkovich_space). It says: “the n-dimensional Berkovich affine space over k, denoted 𝔸ⁿ<sub>k</sub>, is the set of multiplicative seminorms on k\[x<sub>1</sub>, …, x<sub>n</sub>\] extending the norm on k.”

**Paper or page:** [Berkovich Motives, Section 2.4](https://arxiv.org/abs/2412.03382). It says: “any point is determined by the collection of norms ‖T − a‖ with a ∈ C.”

**Sources:**

- [V. G. Berkovich, Spectral Theory and Analytic Geometry over Non-Archimedean Fields, Mathematical Surveys and Monographs 33, American Mathematical Society, 1990](https://doi.org/10.1090/surv/033)
- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### Maps between affinoid adic spaces are maps of complete Huber pairs in the other direction

**Remember:** A ringed space with a valuation at every point.

*Makes the theorem clean to state or prove.* MSC 14G22 (Rigid analytic geometry), 14A15. arXiv math.AG. Level 3: graduate.

**Definition.** Consider triples of a topological space X, a sheaf 𝒪<sub>X</sub> of topological rings on X, and for each point x an equivalence class of continuous valuations on the stalk of 𝒪<sub>X</sub> at x. A morphism of triples is a continuous map of spaces with a continuous map of the sheaves of rings that is compatible with the valuations at each point. An adic space is a triple with an open cover by triples isomorphic to Spa(A, A<sup>+</sup>), the adic spectrum of a sheafy Huber pair (one whose structure presheaf is a sheaf) with its structure sheaf and its valuations.

**Problem.** The functor (A, A<sup>+</sup>) ↦ Spa(A, A<sup>+</sup>) from sheafy complete Huber pairs to adic spaces is fully faithful. So the morphisms of adic spaces from Spa(B, B<sup>+</sup>) to Spa(A, A<sup>+</sup>) are the same as the continuous ring homomorphisms A → B that map A<sup>+</sup> into B<sup>+</sup>.

**How the definition helps.** The valuations in a triple do the job that the word local does for locally ringed spaces. A morphism of triples gives a continuous ring homomorphism A → B on global sections. Compatibility with the valuations makes the map of spaces the one that this homomorphism induces. The homomorphism sends A<sup>+</sup> into B<sup>+</sup>, because A<sup>+</sup> is the set of functions with absolute value at most 1 at all points (our own sketch). The work is to show that the map of sheaves is the induced one too; the text cites Huber's Proposition 2.1. The sheaf condition matters: for a pair that is not sheafy, with the sheafified presheaf, the statement fails (appendix to lecture 3 of the same text).

**Paper or page:** [Definition 3.2.1 and Proposition 3.2.2](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “The functor (A, A<sup>+</sup>) ↦ Spa(A, A<sup>+</sup>) from sheafy complete Huber pairs to adic spaces is fully faithful.”

**Sources:**

- [R. Huber, A generalization of formal schemes and rigid analytic varieties, Math. Z. 217 (1994)](https://doi.org/10.1007/BF02571959)

### Maps out of the free uniform Banach algebra on T with \|T\| ≤ 1 are the elements of norm at most 1

**Remember:** A map out of the ring of the unit ball picks one element of size at most 1.

*True by definition.* MSC 14G22 (Rigid analytic geometry), 46J05, 32P05. arXiv math.AG. Level 3: graduate.

**Definition.** For a Banach ring A, the closed unit ball over A is given by the ring A⟨T⟩<sub>1</sub>, the free uniform Banach A-algebra on one element T with \|T\| ≤ 1. To build it, give the polynomial ring A\[T\] the norm \|∑ a<sub>i</sub> T<sup>i</sup>\| = ∑ \|a<sub>i</sub>\|<sub>A</sub>. Then take the uniform completion: complete for the seminorm x ↦ lim \|x<sup>n</sup>\|<sup>1/n</sup>. A Banach ring is uniform when its norm is the supremum over its Berkovich spectrum. By Proposition 2.21, this holds exactly when \|x<sup>n</sup>\| = \|x\|<sup>n</sup> for all x and all n ≥ 1.

**Problem.** Let B be a uniform Banach ring with a map A → B of Banach rings. The maps of Banach A-algebras A⟨T⟩<sub>1</sub> → B correspond one to one to the elements b of B with \|b\|<sub>B</sub> ≤ 1: the map sends T to b. The bound is needed, because there is no free seminormed A-algebra on an element whose size has no bound.

**How the definition helps.** The correspondence is what 'free' means, so it holds by the definition once the ring is built. The check has two steps (our own details). First, the map ∑ a<sub>i</sub> T<sup>i</sup> ↦ ∑ a<sub>i</sub> b<sup>i</sup> does not increase the norm ∑ \|a<sub>i</sub>\|<sub>A</sub>, by the triangle inequality and \|b<sup>i</sup>\|<sub>B</sub> ≤ 1. Second, a map from a Banach ring to a uniform Banach ring does not increase lim \|x<sup>n</sup>\|<sup>1/n</sup>, so it extends to the uniform completion. The paper uses A⟨T⟩<sub>1</sub> to define ball-invariant sheaves, which take the same value on A and on A⟨T⟩<sub>1</sub>. The work is in the uniform completion: Proposition 2.21 shows that the completed ring is uniform. The remark on the bound is from Section 2.1 of the paper.

**Paper or page:** [Berkovich Motives, Definition 5.1](https://arxiv.org/abs/2412.03382). It says: “Here A⟨T⟩<sub>1</sub> is the free uniform Banach A-algebra on a variable T with \|T\| ≤ 1.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### One open adic subring makes discrete rings, adic rings and Banach algebras all Huber rings

**Remember:** The adic topology is asked of an open subring, not of the whole ring.

*True by definition.* MSC 14G22 (Rigid analytic geometry), 13J99. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** A Huber ring is a topological ring A (a ring with a topology in which addition and multiplication are continuous) that has an open subring A<sub>0</sub> and a finitely generated ideal I of A<sub>0</sub> such that the powers I<sup>n</sup>, for n ≥ 0, form a basis of open neighbourhoods of 0. Such a subring A<sub>0</sub> is called a ring of definition, and I is called an ideal of definition. Neither A<sub>0</sub> nor A has to be complete.

**Problem.** Three kinds of rings are Huber rings: every ring with the discrete topology, every ring with the I-adic topology for a finitely generated ideal I, and every Banach algebra over a nonarchimedean field. So the rings behind schemes, formal schemes and rigid spaces are rings of one kind.

**How the definition helps.** The definition asks for an adic topology only on one open subring, so each case needs one choice. For a discrete ring, take A<sub>0</sub> = A and I = 0. For a ring with the I-adic topology, take A<sub>0</sub> = A. For a Banach algebra, take A<sub>0</sub> to be the unit ball and I = gA<sub>0</sub>, where g is a nonzero element of the field with \|g\| &lt; 1. The work comes later. The text sets as its goal that formal schemes and rigid spaces become full subcategories of adic spaces, but it states only that Spa is fully faithful on sheafy complete Huber pairs (Proposition 3.2.2, from Huber). The two embeddings are proved in Huber's 1994 paper (our own pointer).

**Paper or page:** [Definition 2.2.1 and Example 2.2.2](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “We give three examples to indicate that adic spaces encompass schemes, formal schemes, and rigid spaces, respectively.”

**Sources:**

- [R. Huber, Continuous valuations, Math. Z. 212 (1993)](https://doi.org/10.1007/BF02571668)
- [R. Huber, A generalization of formal schemes and rigid analytic varieties, Math. Z. 217 (1994)](https://doi.org/10.1007/BF02571959)

### Restricting which covers count gives analytic geometry over the p-adic numbers

**Remember:** Change which covers count, and a totally disconnected field gives connected spaces.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14G22 (Rigid analytic geometry), 14F20. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** A covering of an affinoid space by open subsets is admissible when finitely many affinoid domains, each inside a member, already cover the space. A covering of a rigid analytic space is admissible when its pullback to every affinoid space is admissible.

**Problem.** With admissible coverings only, the functions on affinoid domains form a sheaf, by Tate's acyclicity theorem. The closed unit disc over ℚₚ is then connected: no admissible covering splits it into two disjoint nonempty open pieces.

**How the definition helps.** Tate’s acyclicity theorem proves the sheaf property for finite coverings by affinoid domains, and every admissible covering refines to such a covering (our own). A split of the disc into two disjoint admissible pieces would give an idempotent other than 0 and 1 in ℚₚ⟨T⟩, which is a domain. For example, the open disc \|T\| &lt; 1 and the circle \|T\| = 1 cover the closed disc, but no finite set of affinoid domains inside them does.

**nLab:** [rigid analytic geometry](https://ncatlab.org/nlab/show/rigid+analytic+geometry), [Berkovich space](https://ncatlab.org/nlab/show/Berkovich+space). It says: “regarded with their subspace topology, fails, as also all these domains are totally disconnected.”

**Sources:**

- [John Tate, Rigid analytic spaces, Inventiones Mathematicae 12 (1971) 257–289](https://doi.org/10.1007/BF01403307)
- [Brian Conrad, Several approaches to non-archimedean geometry, in: p-adic Geometry, University Lecture Series 45, AMS (2008)](https://math.stanford.edu/~conrad/papers/aws.pdf)

### Sections with \|f\| ≤ 1 at every point form the integral structure presheaf, a sheaf when 𝒪<sub>X</sub> is

**Remember:** A bound that is tested at each point glues for free.

*True by definition.* MSC 14G22 (Rigid analytic geometry), 14F06. arXiv math.AG. Level 3: graduate.

**Definition.** Let X = Spa(A, A<sup>+</sup>) be the adic spectrum of a Huber pair, with a ring of definition A<sub>0</sub> and an ideal of definition I. For a rational subset U = {x : \|t(x)\| ≤ \|s(x)\| ≠ 0 for all t in T}, the ring 𝒪<sub>X</sub>(U) is the completion of A\[1/s\] for the topology given by the powers of the ideal I·A<sub>0</sub>\[t/s : t ∈ T\], and 𝒪<sub>X</sub><sup>+</sup>(U) is the closure in it of the integral closure of the image of A<sup>+</sup>\[t/s : t ∈ T\] in A\[1/s\]. For an open set W, 𝒪<sub>X</sub>(W) and 𝒪<sub>X</sub><sup>+</sup>(W) are the inverse limits of these rings over the rational subsets U in W; 𝒪<sub>X</sub> is the structure presheaf and 𝒪<sub>X</sub><sup>+</sup> the integral structure presheaf.

**Problem.** For every open subset U of X = Spa(A, A<sup>+</sup>), the ring 𝒪<sub>X</sub><sup>+</sup>(U) is the set of all f in 𝒪<sub>X</sub>(U) with \|f(x)\| ≤ 1 at every point x of U. So if the structure presheaf 𝒪<sub>X</sub> is a sheaf, then 𝒪<sub>X</sub><sup>+</sup> is a sheaf too.

**How the definition helps.** The condition \|f(x)\| ≤ 1 is tested at one point at a time, so it passes to inverse limits and to gluing. Take sections of 𝒪<sub>X</sub><sup>+</sup> on the sets of an open cover that agree on the overlaps. If 𝒪<sub>X</sub> is a sheaf, they glue to one section f of 𝒪<sub>X</sub>, and \|f(x)\| ≤ 1 holds at each point because it holds on a set of the cover (our own wording). The formula needs a check only on rational subsets. There it is this fact: for a complete Huber pair (B, B<sup>+</sup>), the ring B<sup>+</sup> is the set of f with \|f\| ≤ 1 at all points of Spa(B, B<sup>+</sup>). This fact carries the work, and the text cites Huber for it (Proposition 2.3.10).

**Paper or page:** [Definition 3.1.6 and Proposition 3.1.7](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “In particular 𝒪<sub>X</sub><sup>+</sup> is a sheaf if 𝒪<sub>X</sub> is.”

**Sources:**

- [R. Huber, A generalization of formal schemes and rigid analytic varieties, Math. Z. 217 (1994)](https://doi.org/10.1007/BF02571959)

### Seminorms on the polynomial ring make Berkovich affine space Hausdorff and locally compact

**Remember:** Affine space is a growing union of compact balls.

*True by definition. Confidence: medium.* MSC 14G22 (Rigid analytic geometry), 32P05, 54D45. arXiv math.AG. Level 3: graduate.

**Definition.** Let k be a field that is complete for a nonarchimedean absolute value, and let X be an affine variety over k with ring of functions A. The Berkovich analytification of X is the set of multiplicative seminorms on A that extend the absolute value of k, with the weakest topology for which x ↦ ‖f‖<sub>x</sub> is continuous for every f in A. For A = k\[x<sub>1</sub>, …, x<sub>n</sub>\] this is the Berkovich affine space of dimension n. A general variety is covered by affine pieces, and their analytifications are glued.

**Problem.** The Berkovich affine space of dimension n over k is Hausdorff and locally compact, and it is not compact. It is the increasing union of the closed balls ‖x<sub>1</sub>‖ ≤ r, …, ‖x<sub>n</sub>‖ ≤ r. Each ball is the Berkovich spectrum of a ring of power series that converge on the ball.

**How the definition helps.** If one copies the complex definition and uses the points of k<sup>n</sup>, the space is totally disconnected, because k is, and there is no good analytic theory. Berkovich's definition puts the space inside a product of copies of ℝ, one for each polynomial, so it is Hausdorff by the definition (our own step). On the ball where all ‖x<sub>i</sub>‖ ≤ r, each ‖f‖ is at most the sum of \|a\|·r<sup>d</sup> over the terms a·x<sup>I</sup> of f, where d is the degree of the term. So the ball is a closed subset of a product of closed intervals, and Tychonoff's theorem makes it compact (our own detail). Each point lies in an open set where all ‖x<sub>i</sub>‖ &lt; r, inside such a ball, so the space is locally compact. The function ‖x<sub>1</sub>‖ has no bound, so the space is not compact (our own). An affine variety gives the closed subset of seminorms that vanish on its equations, so it is Hausdorff and locally compact too (our own). The work that remains is the sheaf of analytic functions and the gluing of affine pieces, which Berkovich's book carries out.

**Wikipedia:** [Berkovich space](https://en.wikipedia.org/wiki/Berkovich_space). It says: “This is not a Berkovich spectrum, but is an increasing union of the Berkovich spectra of rings of power series that converge in some ball (so it is locally compact).”

**Sources:**

- [V. G. Berkovich, Spectral Theory and Analytic Geometry over Non-Archimedean Fields, Mathematical Surveys and Monographs 33, American Mathematical Society, 1990](https://doi.org/10.1090/surv/033)

### The Berkovich spectrum of ℤ joins all primes and the real place in one compact tree

**Remember:** One branch for each prime, one for the real numbers, all meeting at the trivial norm.

*Makes the theorem clean to state or prove.* MSC 14G22 (Rigid analytic geometry), 12J20, 54F50. arXiv math.NT, math.AG. Level 3: graduate.

**Definition.** The Berkovich spectrum ℳ(ℤ) of the integers is the set of maps ‖·‖ : ℤ → ℝ<sub>≥0</sub> with ‖0‖ = 0, ‖1‖ = 1, ‖mn‖ = ‖m‖‖n‖ and ‖m + n‖ ≤ ‖m‖ + ‖n‖. Each such map is at most the usual absolute value. The topology is the weakest one for which the map ‖·‖ ↦ ‖n‖ is continuous for every integer n.

**Problem.** ℳ(ℤ) is a compact space made of branches that meet at one point. For each prime p there is a branch of seminorms \|·\|<sub>p,ε</sub> with \|p\| = ε and 0 ≤ ε &lt; 1. For ε = 0 the seminorm is 0 on the multiples of p and 1 elsewhere. One more branch holds the powers \|·\|<sup>ε</sup> of the usual absolute value, 0 &lt; ε ≤ 1. All branches meet at the trivial norm, which is 1 on every nonzero integer. An open set that contains the trivial norm contains all but finitely many branches.

**How the definition helps.** Ostrowski's theorem lists the points, so the content of the definition is the topology. On a branch, ‖n‖ is continuous in ε for each n. So a branch is a copy of an interval, and its end is the trivial norm, at ε → 1 for a prime and at ε → 0 for the usual absolute value (our own check). A basic open set around the trivial norm restricts ‖n‖ for finitely many n, and these n have only finitely many prime factors. So the set contains every other prime branch whole (our own). This is why infinitely many branches still give a compact space. The word tree is our own. The work is Ostrowski's theorem, extended to the seminorms that vanish on a prime ideal.

**Wikipedia:** [Berkovich space](https://en.wikipedia.org/wiki/Berkovich_space), [Ostrowski's theorem](https://en.wikipedia.org/wiki/Ostrowski%27s_theorem). It says: “For each p (prime or infinity) we get a branch which is homeomorphic to a real interval, the branches meet at the point corresponding to the trivial valuation.”

**Sources:**

- [A. Ostrowski, Über einige Lösungen der Funktionalgleichung φ(x)·φ(y) = φ(xy), Acta Math. 41 (1916)](https://doi.org/10.1007/BF02422947)
- [V. G. Berkovich, Spectral Theory and Analytic Geometry over Non-Archimedean Fields, Mathematical Surveys and Monographs 33, American Mathematical Society, 1990](https://doi.org/10.1090/surv/033)

### The generic fibre of Spa ℤ<sub>p</sub>\[\[T\]\] is a union of closed discs that is not quasi-compact

**Remember:** At each point the powers of T fall below p, but at no common rate.

*Makes the theorem clean to state or prove.* MSC 14G22 (Rigid analytic geometry), 13J05. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** Give the ring ℤ<sub>p</sub>\[\[T\]\] the topology in which the powers of the ideal (p, T) form a basis of neighbourhoods of 0. Its adic spectrum X = Spa(ℤ<sub>p</sub>\[\[T\]\], ℤ<sub>p</sub>\[\[T\]\]) is the space of continuous valuations x on ℤ<sub>p</sub>\[\[T\]\] with \|f(x)\| ≤ 1 for all f. The adic open unit disc over ℚ<sub>p</sub> is the open subset of X where \|p(x)\| ≠ 0; it is the generic fibre of X over Spa ℤ<sub>p</sub>, the preimage of the point of Spa ℤ<sub>p</sub> where p does not vanish.

**Problem.** The adic open unit disc over ℚ<sub>p</sub> is the increasing union of the rational subsets {x : \|T<sup>n</sup>(x)\| ≤ \|p(x)\| ≠ 0} of X for n ≥ 1. The set for n is the closed disc Spa ℚ<sub>p</sub>⟨T, T<sup>n</sup>/p⟩, where \|T\| ≤ \|p\|<sup>1/n</sup>. The open unit disc is not quasi-compact, so it is not the adic spectrum of a Huber pair.

**How the definition helps.** The adic definition makes the generic fibre an honest open subset, so a cover by rational subsets can be read off. The element T is topologically nilpotent in ℤ<sub>p</sub>\[\[T\]\] and valuations are continuous, so \|T<sup>n</sup>(x)\| tends to 0 at each point x. On the disc \|p(x)\| ≠ 0, so \|T<sup>n</sup>(x)\| ≤ \|p(x)\| for some n. The set for this n is rational, because the ideal (T<sup>n</sup>, p) is open. The work is a continuous surjective map κ from X without its one non-analytic point to \[0, ∞\], which compares \|T\| with \|p\| (Proposition 4.2.6 of the same text). The disc is the preimage of (0, ∞\], which is not compact, so the disc is not quasi-compact.

**Paper or page:** [Section 4.2](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “It is not quasi-compact (otherwise its image under κ would lie in a compact interval), and in particular it is not affinoid.”

**Sources:**

- [P. Scholze and J. Weinstein, Berkeley Lectures on p-adic Geometry, Princeton University Press, 2020](https://doi.org/10.23943/princeton/9780691202082.001.0001)

### The image of a pseudo-uniformizer is a pseudo-uniformizer, so every map out of a Tate ring is adic

**Remember:** Units go to units, and small goes to small.

*True by definition.* MSC 14G22 (Rigid analytic geometry), 13J99. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** A Huber ring is a topological ring with an open subring, called a ring of definition, whose topology is given by the powers of a finitely generated ideal, called an ideal of definition. A pseudo-uniformizer of a Huber ring A is a unit ϖ of A that is topologically nilpotent: its powers ϖ<sup>n</sup> tend to 0. A Huber ring with a pseudo-uniformizer is called a Tate ring; for example, in ℚ<sub>p</sub> every nonzero element of pℤ<sub>p</sub> is a pseudo-uniformizer.

**Problem.** Let A be a Tate ring and f : A → B a continuous ring homomorphism to a Huber ring B. Then f(ϖ) is a pseudo-uniformizer of B for each pseudo-uniformizer ϖ of A. So B is a Tate ring, and f is adic: for suitable rings of definition, f maps an ideal of definition of A to generators of an ideal of definition of B.

**How the definition helps.** The definition uses only two properties, and a continuous ring homomorphism keeps both. It maps units to units. It maps a sequence that tends to 0 to a sequence that tends to 0. So f(ϖ) is a topologically nilpotent unit of B. The work is Proposition 2.2.6 of the same text: in a Tate ring, a power of a pseudo-uniformizer generates an ideal of definition of each ring of definition. Apply it to ϖ in A and to f(ϖ) in B. The claim fails when A has no such unit: the map ℤ<sub>p</sub> → ℤ<sub>p</sub>\[\[T\]\] is not adic (Remark 5.1.7 of the same text).

**Paper or page:** [Definition 2.2.5 and Lemma 5.1.2](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “If A contains a topologically nilpotent unit ϖ, then f(ϖ) ∈ B is also a topologically nilpotent unit, and thus B is Tate as well.”

**Sources:**

- [P. Scholze and J. Weinstein, Berkeley Lectures on p-adic Geometry, Princeton University Press, 2020](https://doi.org/10.23943/princeton/9780691202082.001.0001)
- [R. Huber, Continuous valuations, Math. Z. 212 (1993)](https://doi.org/10.1007/BF02571668)

### The word spectral lets one say that every adic spectrum has the shape of a prime spectrum

**Remember:** Spectral means: it has the shape of some Spec R.

*Makes the theorem clean to state or prove.* MSC 14G22 (Rigid analytic geometry), 54B35. arXiv math.AG, math.GN. Level 3: graduate.

**Definition.** A topological space is spectral if it has three properties. It is quasi-compact: every open cover has a finite subcover. It has a basis of quasi-compact open sets that is closed under finite intersections. It is sober: every irreducible closed subset is the closure of exactly one point.

**Problem.** Let (A, A<sup>+</sup>) be a Huber pair: A is a topological ring with an open subring whose topology comes from the powers of a finitely generated ideal, and A<sup>+</sup> is an open, integrally closed subring of elements whose powers stay bounded. Its adic spectrum Spa(A, A<sup>+</sup>), the space of continuous valuations on A that are at most 1 on A<sup>+</sup>, is spectral (Huber). By Hochster's theorem a spectral space is homeomorphic to the prime spectrum Spec R of some commutative ring R, and also to an inverse limit of finite T<sub>0</sub> spaces. So each adic spectrum is, as a topological space, a prime spectrum, although its points are valuations and no ring R comes with it.

**How the definition helps.** The word spectral packs three topological properties into one. So Huber's theorem takes one line to state, and the topological facts about prime spectra pass to adic spectra. For example, Spa(A, A<sup>+</sup>) is quasi-compact, and each irreducible closed subset has exactly one generic point (our own examples). The definition does not make the theorem easy to prove. The work is in Huber's proof that Spa(A, A<sup>+</sup>) has the three properties, and in Hochster's proof that the three properties are enough to build a ring R.

**Wikipedia:** [Spectral space](https://en.wikipedia.org/wiki/Spectral_space). It says: “a spectral space is a topological space that is homeomorphic to the spectrum of a commutative ring”

**Paper or page:** [Theorem 2.3.3](https://doi.org/10.23943/princeton/9780691202082.001.0001), [Definition 2.3.4](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “The topological space Spa(A, A<sup>+</sup>) is spectral.”

**Sources:**

- [M. Hochster, Prime ideal structure in commutative rings, Trans. Amer. Math. Soc. 142 (1969)](https://doi.org/10.1090/S0002-9947-1969-0251026-X)
- [R. Huber, Continuous valuations, Math. Z. 212 (1993)](https://doi.org/10.1007/BF02571668)

### Finite covers detect Galois

**Remember:** If every cover stays fixed, every algebraic j-invariant stays fixed.

*Makes the theorem clean to state or prove.* MSC 14G32 (Universal profinite groups (relationship to moduli spaces, projective and moduli towers, Galois theory)). arXiv math.NT, math.AG. Level 3: graduate.

**Definition.** The geometric fundamental group of the thrice-punctured line over ℚ̄, at a fixed geometric base point, is the group of compatible permutations of the fibres of all finite étale covers. A field automorphism acts on it by conjugating the covers.

**Problem.** Every nonidentity automorphism of the algebraic numbers over ℚ acts on this fundamental group by a map that is not conjugation by any group element.

**How the definition helps.** Conjugation by a group element fixes the isomorphism class of every connected cover (our own). By Belyi’s theorem, an elliptic curve whose j-invariant the automorphism moves becomes such a cover after removing finitely many points. Its conjugate cover has a different j-invariant, so it is not isomorphic, and the action is not such a conjugation (our own).

**Paper or page:** [Lecture Notes on Modular Infinity Operads and Grothendieck-Teichmueller Theory](https://arxiv.org/abs/2210.13640). It says: “There is an injection Gal(ℚ) ↪︎ GT̂.”

**Sources:**

- [Yasutaka Ihara, Profinite braid groups, Galois representations and complex multiplications (1986)](https://annals.math.princeton.edu/1986/123-1/p03)
- [Hiroaki Nakamura, Arithmetic and Combinatorics in Galois fundamental groups, §0 (2019)](https://www.kurims.kyoto-u.ac.jp/~kyodo/kokyuroku/contents/pdf/2120-09.pdf)
- [Gennadiĭ Belyĭ, On Galois extensions of a maximal cyclotomic field (1980)](https://doi.org/10.1070/IM1980v014n02ABEH001096)

### Torsion bases remove automorphisms

**Remember:** A full torsion basis prevents any nonidentity change of coordinates.

*Rules out counterexamples.* MSC 14G35 (Modular and Shimura varieties), 11F23. arXiv math.NT, math.AG. Level 3: graduate.

**Definition.** A level-N structure on an elliptic curve over ℂ, for N ≥ 3, is an ordered basis of its N-torsion, the group of points killed by N.

**Problem.** For N ≥ 3, every family of elliptic curves with marked N-torsion bases is the pullback of one universal marked family, along a unique map. The j-line has no such universal family for unmarked curves.

**How the definition helps.** Only the identity automorphism of an elliptic curve fixes a basis of its N-torsion when N ≥ 3 (our own). Objects without nonidentity automorphisms can have a universal family, and the full-level moduli theorem constructs it (our own). Without markings, gluing a constant curve to itself by −1 along a connected double cover gives a nonconstant family with constant j (our own). So the j-line carries no universal family.

**nLab:** [modular curve](https://ncatlab.org/nlab/show/modular+curve). It says: “A modular curve is a moduli space of elliptic curves over the complex numbers equipped with level-n structure, for some n ∈ ℕ.”

**Sources:**

- [Nicholas M. Katz and Barry Mazur, Arithmetic Moduli of Elliptic Curves (1985)](https://doi.org/10.1515/9781400881710)

### Arithmetic principal divisors have degree zero

**Remember:** The finite and infinite contributions of a principal divisor cancel.

*True by definition. Confidence: medium.* MSC 14G40 (Arithmetic varieties and schemes; Arakelov theory; heights), 11G50. arXiv math.NT, math.AG. Level 3: graduate.

**Definition.** An arithmetic divisor on a number field has an integer at each finite prime, almost all zero, and a conjugation-invariant real number at each complex embedding. Its degree sums the prime coefficients times log of the residue field size, plus the embedding coefficients. A nonzero a gives the principal divisor with coefficients ord\_𝔭(a) and −log\|σ(a)\|.

**Problem.** Every principal arithmetic divisor has degree zero. So the arithmetic degree is well defined on classes of arithmetic divisors.

**How the definition helps.** The product formula makes the finite and infinite terms cancel (our own). The prime terms sum to log\|Norm(a)\|, and the embedding terms sum to −log\|Norm(a)\|.

**nLab:** [arithmetic Chow group](https://ncatlab.org/nlab/show/arithmetic+Chow+group). It says: “pairs consisting of a codimension p subvariety of X together with a Green current for it.”

**Sources:**

- [Henri Gillet and Christophe Soulé, Arithmetic intersection theory (1990)](https://doi.org/10.1007/bf02699132)

### Forgetting currents recovers Chow groups

**Remember:** Forget the current: relations lift, and a smooth form remains.

*Makes the theorem clean to state or prove.* MSC 14G40 (Arithmetic varieties and schemes; Arakelov theory; heights). arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** An arithmetic cycle of codimension p is a pair (Z, g) of a cycle Z and a Green current g for Z. A Green current is a real current g of type (p−1,p−1), taken modulo ∂- and ∂̄-exact terms, with ddᶜg + δ<sub>Z</sub> smooth. The arithmetic Chow group divides out the pairs (div f, −log\|f\|²) for rational functions f on subvarieties of codimension p−1.

**Problem.** On a regular projective arithmetic variety, forgetting the Green current maps arithmetic Chow classes onto ordinary Chow classes. The kernel consists exactly of the classes of pairs (0, g) with g a smooth form.

**How the definition helps.** The cycle of each divided-out pair is rationally equivalent to zero, so forgetting g is well defined (our own). Every cycle has a Green current, so the map is onto (our own). In the kernel the cycle is a sum of divisors div f, so subtracting their pairs leaves (0, g) with ddᶜg smooth (our own). Analytic regularity makes this g a smooth form modulo the allowed terms (our own).

**Paper or page:** [The arithmetic Grothendieck-Riemann-Roch theorem for general projective morphisms](https://arxiv.org/abs/1211.1783v1). It says: “\\widetilde{C}<sup>2p-1</sup>(p)\\overset {\\operatorname{a}<sub>C</sub>}{\\longrightarrow } \\operatorname{\\widehat{CH}}<sup>p</sup>(\\mathcal{X},C) \\overset {\\zeta <sub>C</sub>}{\\longrightarrow } \\operatorname{CH}<sup>p</sup>(\\mathcal{X})\\to 0”

**Sources:**

- [Henri Gillet and Christophe Soulé, Arithmetic intersection theory (1990)](https://www.numdam.org/item/PMIHES_1990__72__93_0/)
- [José Ignacio Burgos Gil, Gerard Freixas i Montplet and Razvan Litcanu, The arithmetic Grothendieck-Riemann-Roch theorem for general projective morphisms](https://arxiv.org/abs/1211.1783v1)

### Green functions recover line metrics

**Remember:** The logarithmic part gives the divisor, and the smooth part gives the metric.

*True by definition.* MSC 14G40 (Arithmetic varieties and schemes; Arakelov theory; heights). arXiv math.AG. Level 3: graduate.

**Definition.** An arithmetic divisor is a pair (D, g) of a divisor D and a real, conjugation-invariant function g defined off D. For every local equation f of D, the function g + log\|f\|² must be smooth. Arithmetic divisor classes divide out the pairs (div u, −log\|u\|²) for nonzero rational functions u.

**Problem.** On a smooth projective integral variety over an arithmetic field, isometry classes of hermitian line bundles correspond one-to-one to arithmetic divisor classes. The map sends a bundle with nonzero rational section s to the class of (div s, −log‖s‖²).

**How the definition helps.** Give the canonical section of 𝒪(D) the squared norm exp(−g), which is a smooth metric because g + log\|f\|² is smooth for each local equation f (our own). A pair (div u, −log\|u\|²) changes the section by u and leaves the metric the same up to isometry (our own). Conversely, a rational section s of a hermitian line bundle gives (div s, −log‖s‖²), and the two constructions are inverse (our own).

**Paper or page:** [Arithmetic Cycles with Modulus](https://arxiv.org/abs/2501.03408v1). It says: “The assignment (ℒ, ‖·‖) ↦ ĉ₁(ℒ, ‖·‖) defines a group isomorphism”

**Sources:**

- [Henri Gillet and Christophe Soulé, Arithmetic intersection theory (1990)](https://www.numdam.org/item/PMIHES_1990__72__93_0/)
- [Souvik Goswami and Rahul Gupta, Arithmetic Cycles with Modulus](https://arxiv.org/abs/2501.03408v1)

### Section changes preserve Chern classes

**Remember:** A new section shifts the pair by a principal pair, zero.

*True by definition. Confidence: medium.* MSC 14G40 (Arithmetic varieties and schemes; Arakelov theory; heights). arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** A hermitian line bundle has a smooth norm on each complex fibre, compatible with conjugation. Its first arithmetic Chern class is the pair (div s, −log‖s‖²) for a nonzero rational section s. The arithmetic Chow group sets (div u, −log\|u\|²) to zero for each nonzero rational function u.

**Problem.** On a regular integral arithmetic variety, every nonzero rational section of a hermitian line bundle gives the same first arithmetic Chern class.

**How the definition helps.** Replacing s by us adds exactly (div u, −log\|u\|²), which the Chow group sets to zero (our own). The Poincaré–Lelong formula shows that −log‖s‖² is a Green current for div s, so the pair is a valid class (our own).

**Wikipedia:** [Arakelov theory](https://en.wikipedia.org/wiki/Arakelov_theory). It says: “is the quotient of this group by the subgroup generated by certain "trivial" cycles.”

**Sources:**

- [Henri Gillet and Christophe Soulé, Arithmetic intersection theory (1990)](https://www.numdam.org/item/PMIHES_1990__72__93_0/)

### Zero mean fixes Green functions

**Remember:** The equation leaves one constant, and the mean fixes it.

*Rules out counterexamples. Confidence: medium.* MSC 14G40 (Arithmetic varieties and schemes; Arakelov theory; heights). arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** Fix a compact connected Riemann surface and a smooth positive area form μ of mass one. The normalized Green function of a divisor D solves the Poisson equation with source deg(D)μ − δ(D), where δ(D) puts each multiplicity of D at its point. It must also have mean zero for μ, which fixes the free additive constant.

**Problem.** Each divisor D has exactly one normalized Green function for μ.

**How the definition helps.** Two solutions differ by a harmonic function, which on a compact connected surface is constant, and zero mean picks one (our own). A solution exists because the source has total mass zero (our own). Without the mean condition, every constant solves the equation for the zero divisor (our own).

**nLab:** [Arakelov geometry](https://ncatlab.org/nlab/show/Arakelov+geometry). It says: “he defined the intersection numbers using the complementary piece at infinity.”

**Sources:**

- [Suren J. Arakelov, Intersection theory of divisors on an arithmetic surface (1974)](https://doi.org/10.1070/IM1974v008n06ABEH002141)

### Residue codes give evaluation duals

**Remember:** The residue theorem turns a dot product into zero.

*True by definition. Confidence: medium.* MSC 14G50 (Applications to coding theory and cryptography of arithmetic geometry), 11T71. arXiv math.AG. Level 3: graduate.

**Definition.** Take a smooth projective geometrically connected curve over a finite field, a sum D of distinct rational points, and a divisor G avoiding them. The evaluation code is the vectors of values at D of f = 0 and of functions with div(f) ≥ −G. The residue code is the vectors of residues at D of ω = 0 and of differentials with div(ω) ≥ G − D.

**Problem.** If 2g − 2 &lt; deg(G) &lt; deg(D), the residue code equals the ordinary dot-product dual of the evaluation code. Here g is the genus of the curve.

**How the definition helps.** For such f and ω, fω has at most simple poles, only at D, so the dot product of their vectors is the sum of all residues of fω (our own). The residue theorem makes this sum zero. In the stated degree range, Riemann–Roch gives dimensions deg(G)+1−g and deg(D)−deg(G)−1+g, which sum to the code length.

**Paper or page:** [Weierstrass Semigroup, Pure Gaps and Codes on Function Fields](https://arxiv.org/abs/2304.02128). It says: “Given the AG codes $C<sub>\\mathcal L</sub>(D, G)$ and $C<sub>\\Omega</sub>(D, G)$ with parameters $\[N, k, d\]$ and $\[N, k<sub>\\Omega</sub>, d<sub>\\Omega</sub>\]$ respectively, we have that if $2g-2&lt;{  deg}(G)&lt;N$, then
$$
k={  deg}(G)+1-g\\quad \\text{and}\\quad d\\geq N-{  deg}(G),
$$
and
$$k<sub>\\Omega</sub>=N-{  deg}(G)-1+g\\quad \\text{and}\\quad d<sub>\\Omega</sub>\\geq {  deg}(G)-(2g-2).
$$”

**Sources:** none listed.

### Double covers of the sphere count the moduli of hyperelliptic curves as 2g − 1

**Remember:** A double cover is its set of branch points.

*True by definition.* MSC 14H10 (Families, moduli of curves (algebraic)), 14H45. arXiv math.AG. Level 3: graduate.

**Definition.** A hyperelliptic curve of genus g ≥ 2 is a compact Riemann surface with a holomorphic map of degree two to the Riemann sphere. The other definition asks that the canonical map, which the holomorphic 1-forms define, is not an embedding.

**Problem.** The hyperelliptic curves of genus g form a set of dimension 2g − 1 in the moduli space of curves of genus g, which has dimension 3g − 3. So for g ≥ 3 a general curve is not hyperelliptic.

**How the definition helps.** A double cover of the sphere is determined by its branch points, and the Riemann–Hurwitz formula gives exactly 2g + 2 of them for genus g. The Möbius maps of the sphere, a group of dimension three, move the branch points without changing the curve, which leaves (2g + 2) − 3 parameters. With the canonical-map definition this count is not visible (our own). The work goes into the theorem that for g ≥ 2 the degree-two map of a hyperelliptic curve is unique up to Möbius maps of the sphere, so that different branch sets up to Möbius maps give different curves (our own).

**Wikipedia:** [Hyperelliptic curve](https://en.wikipedia.org/wiki/Hyperelliptic_curve). It says: “Counting constants, with n = 2g + 2, the collection of n points subject to the action of the automorphisms of the projective line has (2g + 2) − 3 degrees of freedom, which is less than 3g − 3, the number of moduli of a curve of genus g, unless g is 2.”

**Sources:** none listed.

### Stability removes blowup models

**Remember:** Every rational component must meet the rest at least three times.

*Rules out counterexamples.* MSC 14H10 (Families, moduli of curves (algebraic)), 14G20. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** A stable model of a curve of genus at least two over a discrete valuation field is a proper flat family over the valuation ring with the curve as generic fibre. Its geometric fibres are connected nodal curves in which every genus-zero component of the normalization contains at least three preimages of nodes.

**Problem.** A smooth projective geometrically connected curve of genus at least two has at most one stable model up to unique isomorphism fixing the original curve.

**How the definition helps.** Blowing up a smooth rational point of the special fibre gives another model, but the new projective line meets the rest only once, so stability excludes it (our own). The uniqueness theorem for stable models handles all other competing models.

**Paper or page:** [Moduli Curves](https://stacks.math.columbia.edu/tag/0E97). It says: “there exists a unique isomorphism X → X′ of models.”

**Sources:** none listed.

### Stable curves give the Deligne–Mumford compactification of the moduli of curves

**Remember:** Allow nodes so limits exist; demand finite symmetry.

*Rules out counterexamples. Confidence: medium.* MSC 14H10 (Families, moduli of curves (algebraic)), 14D23. arXiv math.AG. Level 3: graduate.

**Definition.** A stable n-pointed curve of genus g is a proper geometrically connected nodal curve of arithmetic genus g with n distinct smooth marked points. It must have only finitely many automorphisms that fix the marked points.

**Problem.** The stack M̄(g, n) of stable n-pointed curves of genus g is a smooth proper Deligne–Mumford stack. It contains the stack M(g, n) of smooth curves as an open substack.

**How the definition helps.** Allowing nodes lets every family acquire a stable limit, which gives properness, and finite automorphisms give the Deligne–Mumford property (our own). Deformation theory of nodes gives smoothness. The definition excludes a rational component with fewer than three special points, nodes or markings, which has infinitely many automorphisms.

**nLab:** [basic ideas of moduli stacks of curves and Gromov-Witten theory](https://ncatlab.org/nlab/show/basic+ideas+of+moduli+stacks+of+curves+and+Gromov-Witten+theory), [Deligne-Mumford compactification](https://ncatlab.org/nlab/show/Deligne-Mumford+compactification), [stable map](https://ncatlab.org/nlab/show/stable+map). It says: “Deligne and Mumford were able to prove many theorems about the ordinary moduli space of curves by studying instead the compactification. For example they were able to prove that M<sub>g</sub>,n is irreducible.”

**Sources:**

- [Pierre Deligne, David Mumford, The irreducibility of the space of curves of given genus, Publ. Math. IHÉS 36 (1969) 75–109](https://doi.org/10.1007/BF02684599)
- [William Fulton, Rahul Pandharipande, Notes on stable maps and quantum cohomology, 1996, arXiv:alg-geom/9608011](https://arxiv.org/abs/alg-geom/9608011)

### Arithmetic genus makes Riemann–Roch hold on singular Gorenstein curves

**Remember:** Use the genus from cohomology, and singular curves obey Riemann–Roch too.

*Makes the theorem clean to state or prove.* MSC 14H20 (Singularities of curves, local rings), 14C40, 13H10. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** The arithmetic genus of a projective curve C over a field is 1 − χ(C,𝒪<sub>C</sub>), computed from cohomology rather than from a smooth model. For a geometrically integral curve it equals dim H¹(C,𝒪<sub>C</sub>).

**Problem.** For an integral projective Gorenstein curve over an algebraically closed field and a Cartier divisor D, ℓ(D)−ℓ(K−D)=deg(D)+1−g. Here g is the arithmetic genus and K is a canonical Cartier divisor.

**How the definition helps.** Riemann–Roch for Euler characteristics gives χ(𝒪(D)) = deg(D) + 1 − g with this g, whether or not C is singular. Gorenstein duality identifies the dual of H¹(C,𝒪(D)) with H⁰(C,𝒪(K−D)), which gives the formula (our own).

**Wikipedia:** [Riemann–Roch theorem](https://en.wikipedia.org/wiki/Riemann%E2%80%93Roch_theorem), [Arithmetic genus](https://en.wikipedia.org/wiki/Arithmetic_genus). It says: “the same statement as above holds, provided that the geometric genus as defined above is replaced by the arithmetic genus”

**Sources:**

- [Robin Hartshorne, Generalized divisors on Gorenstein curves and a theorem of Noether, Journal of Mathematics of Kyoto University 26 (1986) 375–386](https://doi.org/10.1215/kjm/1250520873)

### Keeping the principal polarization lets the Jacobian determine the curve

**Remember:** The torus alone forgets; the pairing of loops remembers.

*Rules out counterexamples.* MSC 14H40 (Jacobians, Prym varieties), 32G20. arXiv math.AG. Level 3: graduate.

**Definition.** The Jacobian of a compact Riemann surface C of genus g is a complex torus of dimension g: the dual of the space of holomorphic 1-forms on C, divided by the lattice of the functionals that integrate a form along a closed loop. The intersection number of loops gives this lattice an integer symplectic form, the principal polarization, and the Jacobian is defined as the torus together with this form.

**Problem.** Two compact Riemann surfaces are isomorphic exactly when their Jacobians are isomorphic as tori with principal polarization (Torelli's theorem). Without the polarization the statement fails: some non-isomorphic curves of genus two have Jacobians that are isomorphic as complex tori, for example products E × E of an elliptic curve E with complex multiplication carrying two principal polarizations (our own).

**How the definition helps.** The polarization picks out a hypersurface in the torus, the theta divisor, up to translation, and the curve can be rebuilt from the geometry of this hypersurface (our own). A complex torus can carry several principal polarizations that no automorphism of the torus exchanges, and these can come from different curves (our own). The work goes into the rebuilding step, for which Andreotti used the tangent hyperplanes of the theta divisor.

**Wikipedia:** [Torelli theorem](https://en.wikipedia.org/wiki/Torelli_theorem), [Jacobian variety](https://en.wikipedia.org/wiki/Jacobian_variety). It says: “In mathematics, the Torelli theorem, named after Ruggiero Torelli, is a classical result of algebraic geometry over the complex number field, stating that a non-singular projective algebraic curve (compact Riemann surface) C is determined by its Jacobian variety J(C), when the latter is given in the form of a principally polarized abelian variety.”

**Sources:**

- [A. Andreotti, On a theorem of Torelli, American Journal of Mathematics 80 (1958), no. 4, 801–828](https://doi.org/10.2307/2372835)

### Reading theta parity as an Arf invariant counts the even theta characteristics

**Remember:** Even theta characteristics are the quadratic forms with Arf invariant zero.

*True by definition. Confidence: medium.* MSC 14H42 (Theta functions and curves; Schottky problem), 57R15. arXiv math.AG, math.GT. Level 3: graduate.

**Definition.** A theta characteristic on a curve C of genus g is a line bundle L whose square is the canonical bundle. It is even or odd as dim H⁰(L) is even or odd. Each L gives a quadratic form q<sub>L</sub> on H¹(C, ℤ/2), and the Arf invariant of q<sub>L</sub> is the value q<sub>L</sub> takes on most vectors.

**Problem.** A compact Riemann surface of genus g has exactly 2ᵍ⁻¹(2ᵍ + 1) even and 2ᵍ⁻¹(2ᵍ − 1) odd theta characteristics.

**How the definition helps.** The theorem of Atiyah and Mumford says that the parity of L equals the Arf invariant of q<sub>L</sub>, so the count becomes a count of quadratic forms. The forms q<sub>L</sub> are exactly the quadratic forms on H¹(C, ℤ/2) whose bilinear form is the intersection form, a symplectic form in dimension 2g (our own). An induction on g, splitting off one hyperbolic plane at a time, gives 2ᵍ⁻¹(2ᵍ + 1) such forms of Arf invariant zero (our own).

**Wikipedia:** [Theta characteristic](https://en.wikipedia.org/wiki/Theta_characteristic). It says: “It turns out that on C there are 2ᵍ⁻¹(2ᵍ + 1) even and 2ᵍ⁻¹(2ᵍ − 1) odd theta characteristics.”

**Sources:**

- [D. Mumford, Theta characteristics of an algebraic curve, Ann. Sci. École Norm. Sup. (4) 4 (1971) 181–192](https://doi.org/10.24033/asens.1209)

### With arithmetic genus, every plane curve has genus (d−1)(d−2)/2

**Remember:** Degree alone fixes the arithmetic genus of a plane curve.

*Rules out counterexamples.* MSC 14H50 (Plane and space curves), 14H20. arXiv math.AG. Level 3: graduate.

**Definition.** For an integral projective curve C over an algebraically closed field, the arithmetic genus is 1 − χ(C,𝒪<sub>C</sub>), so it depends only on the cohomology of the structure sheaf. The geometric genus is the genus of the normalization.

**Problem.** An integral projective plane curve of degree d over an algebraically closed field has arithmetic genus (d−1)(d−2)/2. Its geometric genus is smaller whenever it is singular.

**How the definition helps.** The equation gives 0 → 𝒪(−d) → 𝒪 → 𝒪<sub>C</sub> → 0 on the plane, so χ(𝒪<sub>C</sub>) depends only on d and gives (d−1)(d−2)/2 (our own). At a singular point the normalization’s structure sheaf is strictly larger, and this extra length lowers the geometric genus (our own).

**Wikipedia:** [Genus–degree formula](https://en.wikipedia.org/wiki/Genus%E2%80%93degree_formula). It says: “If the curve is non-singular, then the geometric genus and the arithmetic genus are equal, but if the curve is singular, with only ordinary singularities, then the geometric genus is smaller.”

**Sources:** none listed.

### A marked point is part of an elliptic curve

**Remember:** A genus-one curve becomes a group once you mark its origin.

*Rules out counterexamples. Confidence: medium.* MSC 14H52 (Elliptic curves), 11G05. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** An elliptic curve over K is a smooth projective geometrically integral curve of genus one with a specified K-rational point O.

**Problem.** An elliptic curve is an abelian variety with the marked point as identity. Over a number field its rational points form a finitely generated group (the Mordell–Weil theorem).

**How the definition helps.** The marked point identifies the curve with its Jacobian by P ↦ \[P−O\], giving the group law (our own). Selmer’s genus-one curve 3x³+4y³+5z³=0 has no rational point over ℚ, so it admits no such marking (our own). Mordell–Weil gives finite generation over a number field.

**Wikipedia:** [Elliptic curve](https://en.wikipedia.org/wiki/Elliptic_curve). It says: “If P has degree four and is square-free this equation again describes a plane curve of genus one; however, it has no natural choice of identity element.”

**Sources:**

- [Ernst S. Selmer, The diophantine equation ax³ + by³ + cz³ = 0, Acta Mathematica 85 (1951) 203–362](https://doi.org/10.1007/BF02395746)

### Elliptic curves as lattice quotients have n² points killed by n

**Remember:** Points killed by n form an n-by-n grid modulo the lattice.

*True by definition.* MSC 14H52 (Elliptic curves), 33E05. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** Over ℂ, an elliptic curve is ℂ/Λ, where Λ is the integer span of two ℝ-linearly independent complex numbers. A point z is killed by n exactly when nz lies in Λ.

**Problem.** For a positive integer n, the points P with nP = 0 form a group isomorphic to (ℤ/nℤ) × (ℤ/nℤ). Thus there are n² such points.

**How the definition helps.** In a basis of Λ, nz ∈ Λ means both coordinates of z lie in (1/n)ℤ, taken modulo ℤ. This gives two independent coordinates in ℤ/nℤ (our own computation). The real work is identifying the complex cubic with this lattice quotient.

**Wikipedia:** [Elliptic curve](https://en.wikipedia.org/wiki/Elliptic_curve). It says: “This also allows an easy understanding of the torsion points on an elliptic curve: if the lattice Λ is spanned by the fundamental periods ω₁ and ω₂, then the n-torsion points are the (equivalence classes of) points of the form”

**Sources:** none listed.

### Excluding singular cubics makes rational points finitely generated

**Remember:** Cusps and nodes give groups too large to be finitely generated.

*Rules out counterexamples. Confidence: medium.* MSC 14H52 (Elliptic curves), 11G05. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** Over a field of characteristic other than 2 and 3, an elliptic curve is a nonsingular projective closure of y² = x³ + ax + b, with origin at infinity. Nonsingular means free of cusps and nodes, which holds exactly when 4a³ + 27b² ≠ 0.

**Problem.** The Mordell–Weil theorem says that the group of rational points of an elliptic curve over ℚ is finitely generated.

**How the definition helps.** Nonsingularity removes cubics whose smooth points form the additive or multiplicative group of ℚ, which are not finitely generated. On y² = x³ the smooth rational points form ℚ under addition, and on y² = x²(x + 1) they form ℚ\* (our own examples). Mordell–Weil itself still needs the weak theorem and heights.

**Wikipedia:** [Elliptic curve](https://en.wikipedia.org/wiki/Elliptic_curve). It says: “The curve is required to be non-singular, which means that the curve has no cusps or self-intersections.”

**Sources:** none listed.

### Points as ideal classes make the elliptic curve group law associative

**Remember:** Embed points in a known group, and associativity comes for free.

*True by definition.* MSC 14H52 (Elliptic curves), 13C20. arXiv cs.LO, math.AG. Level 3: graduate.

**Definition.** The class map of a Weierstrass elliptic curve over a field F sends each affine F-point (x,y) to the class of the ideal (X−x, Y−y). This class lies in the class group of the affine coordinate ring, the group of invertible fractional ideals modulo principal ones. The map sends the origin at infinity to the identity class.

**Problem.** The chord-and-tangent addition on the points of a Weierstrass elliptic curve over any field is associative, so the points form an abelian group.

**How the definition helps.** Points become elements of a known abelian group, so associativity carries over once the map is injective and turns addition of points into multiplication of classes. One lemma shows that the map turns chord-and-tangent addition into multiplication of classes. A second lemma shows that the map is injective, by a computation with norms and degrees that works in any characteristic (our own remark).

**Paper or page:** [An Elementary Formal Proof of the Group Law on Weierstrass Elliptic Curves in any Characteristic](https://arxiv.org/abs/2302.10640v2), [An Elementary Formal Proof of the Group Law on Weierstrass Elliptic Curves in any Characteristic](https://arxiv.org/abs/2302.10640v2). It says: “The function W(F) → Cl(F\[W\]) is injective.”

**Sources:**

- [An Elementary Formal Proof of the Group Law on Weierstrass Elliptic Curves in any Characteristic, arXiv:2302.10640 (2023)](https://arxiv.org/abs/2302.10640v2)

### Translation-defined Weil pairings take values in nth roots of unity

**Remember:** Translate n times and the product of the constant ratios is one.

*True by definition.* MSC 14H52 (Elliptic curves), 14K05. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** Let n be invertible in the field, and let P and Q be geometric n-torsion points of an elliptic curve. Choose a function F with divisor \[n\]\*((P)−(O)), the pullback of (P)−(O) under multiplication by n. The Weil pairing of P and Q is the ratio F(X+Q)/F(X), which does not depend on the point X.

**Problem.** The Weil pairing of two n-torsion points P and Q is an nth root of unity.

**How the definition helps.** The ratio is constant in X because translation by Q preserves the pulled-back divisor (our own). Multiplying the ratio over X, X+Q, …, X+(n−1)Q gives F(X+nQ)/F(X), which is the nth power of the constant (our own). Since nQ = O, this equals one (our own).

**Wikipedia:** [Weil pairing](https://en.wikipedia.org/wiki/Weil_pairing). It says: “then by construction G has the same divisor”

**Sources:**

- [Joseph H. Silverman, The Arithmetic of Elliptic Curves, Chapter III, §8 (2009)](https://doi.org/10.1007/978-0-387-09494-6)

### Minus degree plus i times rank as central charge recovers slope stability

**Remember:** The slope is minus the cotangent of the phase, so they rise together.

*True by definition.* MSC 14H60 (Vector bundles on curves and their moduli), 14F08, 18G80. arXiv math.AG. Level 3: graduate.

**Definition.** On a smooth projective curve C, the central charge is Z(E) = −deg E + i·rank E on coherent sheaves. An object is semistable for Z when no nonzero subobject has larger phase, where the phase is the argument of Z divided by π.

**Problem.** Every nonzero coherent sheaf E on C has Z(E) in the upper half-plane or on the negative real axis, so its phase lies in (0, 1\]. A vector bundle is semistable for Z exactly when it is slope semistable, which means that no nonzero subsheaf has larger slope deg/rank.

**How the definition helps.** For rank r &gt; 0 we have Z(E) = r(−μ + i) with slope μ = deg/r, so the phase increases with μ (our own). A torsion sheaf has rank 0 and positive degree, so it lands on the negative real axis (our own). So comparing phases of subsheaves is comparing slopes. The work moves into the Harder–Narasimhan theorem, which gives the filtrations that make this a Bridgeland stability condition on Dᵇ(C).

**nLab:** [Bridgeland stability condition](https://ncatlab.org/nlab/show/Bridgeland+stability+condition). It says: “One can immediately see that a vector bundle/coherent sheaf is slope (semi-)stable if and only if it is (semi-)stable with respect to this stability function”

**Wikipedia:** [Bridgeland stability condition](https://en.wikipedia.org/wiki/Bridgeland_stability_condition). It says: “This inequality of slopes can be equivalently stated by saying the complex number Z(W) = −deg(W) + i rank(W) has a greater argument than analogously defined Z(V).”

**Sources:**

- [Tom Bridgeland, Stability conditions on triangulated categories, Annals of Mathematics 166 (2007) 317–345](https://doi.org/10.4007/annals.2007.166.317)

### Stability is exactly what lets a bundle come from a unitary representation

**Remember:** No subbundle may be steeper than the whole bundle.

*Makes the theorem clean to state or prove.* MSC 14H60 (Vector bundles on curves and their moduli), 32L05. arXiv math.AG, math.DG. Level 3: graduate.

**Definition.** The slope of a vector bundle on a curve is its degree divided by its rank. A bundle is stable when every proper nonzero subbundle has strictly smaller slope.

**Problem.** On a compact Riemann surface of positive genus with a fixed point, a rank-n degree-d holomorphic bundle is stable exactly when it comes from an irreducible unitary representation of the punctured surface group. The loop around the point goes to the prescribed scalar for degree d, so the representation descends projectively to the closed surface group.

**How the definition helps.** Narasimhan–Seshadri proves both directions, and the strict slope test is exactly its bundle condition for irreducible representations (our own). In degree zero, 𝒪(p) ⊕ 𝒪(−p) fails the test because it contains a line of positive degree (our own).

**Wikipedia:** [Narasimhan–Seshadri theorem](https://en.wikipedia.org/wiki/Narasimhan%E2%80%93Seshadri_theorem). It says: “says that a holomorphic vector bundle over a compact Riemann surface is stable if and only if it comes from an irreducible projective unitary representation of the fundamental group.”

**Paper or page:** [The Narasimhan-Seshadri Theorem revisited](https://arxiv.org/abs/2509.24617v1), [The Narasimhan-Seshadri Theorem revisited](https://arxiv.org/abs/2509.24617v1). It says: “If E is a stable holomorphic vector bundle on X of rank n and degree m, then there exists an irreducible representation ρ : π₁(X − x, y) → U(n) … such that E is isomorphic to E(ρ).”

**Sources:**

- [The Narasimhan-Seshadri Theorem revisited, arXiv:2509.24617v1 (2025)](https://arxiv.org/abs/2509.24617v1)
- [M. S. Narasimhan, C. S. Seshadri, Stable and unitary vector bundles on a compact Riemann surface, Annals of Mathematics 82 (1965)](https://doi.org/10.2307/1970710)

### Testing only Higgs-invariant subbundles lets unstable bundles solve Hitchin's equations

**Remember:** Test only the subbundles the Higgs field keeps.

*Rules out counterexamples.* MSC 14H60 (Vector bundles on curves and their moduli), 53C07, 53D30. arXiv math.DG, math.AG. Level 3: graduate.

**Definition.** A Higgs bundle on a compact Riemann surface is a holomorphic bundle E with a holomorphic map φ: E → E ⊗ K, where K is the canonical bundle. It is stable when every nonzero proper subbundle F with φ(F) ⊂ F ⊗ K has smaller slope, degree over rank, than E. Polystable means a direct sum of stable Higgs bundles of equal slope.

**Problem.** Let (E,φ) be a degree-zero Higgs bundle on a compact Riemann surface. It is polystable exactly when a Hermitian metric solves Hitchin’s equations for its Chern connection and Higgs field.

**How the definition helps.** The Hitchin–Simpson correspondence uses exactly this invariant-subbundle slope test (our own). In genus at least two take L² = K and E = L ⊕ L⁻¹, with φ mapping L isomorphically onto L⁻¹ ⊗ K and killing L⁻¹. The only invariant line subbundle is L⁻¹, of negative degree, so (E,φ) is stable though L destabilizes E (our own).

**Paper or page:** [The Algebraic and Analytic Compactifications of the Hitchin Moduli Space](https://arxiv.org/abs/2304.08198), [The moduli space of solutions to the Extended Bogomolny equations on Σ×ℝ₊](https://arxiv.org/abs/2401.10999). It says: “A Higgs bundle (E,φ) is polystable if and only if there exists a Hermitian metric H such that the corresponding Chern connection A and Higgs field ϕ=φ+φ† solve the Hitchin equations”

**Sources:**

- [S. He, R. Mazzeo, X. Na and R. Wentworth, The Algebraic and Analytic Compactifications of the Hitchin Moduli Space, Moduli 1 (2024) e2](https://arxiv.org/abs/2304.08198)
- [N. J. Hitchin, The Self-Duality Equations on a Riemann Surface, Proceedings of the London Mathematical Society s3-55 (1987)](https://doi.org/10.1112/plms/s3-55.1.59)

### Transition matrices turn bundles on the projective line into one matrix factorization

**Remember:** A bundle on the sphere is one matrix of Laurent polynomials, and it can be made diagonal.

*Makes the theorem clean to state or prove.* MSC 14H60 (Vector bundles on curves and their moduli), 32L05. arXiv math.AG. Level 3: graduate.

**Definition.** A vector bundle of rank n on a curve attaches an n-dimensional vector space to every point, in a way that varies smoothly with the point. On each small patch of the curve one can choose a basis, and on the overlap of two patches an invertible matrix of functions g<sub>ij</sub> changes one basis into the other. These matrices satisfy g<sub>ij</sub>g<sub>jk</sub> = g<sub>ik</sub>, and two sets of them give the same bundle when they differ by a change of basis on each patch.

**Problem.** Every holomorphic vector bundle on the complex projective line is a direct sum 𝒪(a<sub>1</sub>) ⊕ … ⊕ 𝒪(a<sub>n</sub>) of line bundles, and the integers a<sub>i</sub> are unique up to order. In matrix terms, every invertible matrix g(t) of Laurent polynomials factors as A(t)·diag(t<sup>a<sub>1</sub></sup>, …, t<sup>a<sub>n</sub></sup>)·B(1/t), where A is invertible over the polynomials in t and B is invertible over the polynomials in 1/t.

**How the definition helps.** The projective line has two patches, where t is finite and where 1/t is finite, and every bundle on either patch has a basis (our own). So a bundle is one transition matrix g(t) on the overlap, and a change of basis on the two patches replaces g(t) by A(t)g(t)B(1/t) (our own). The classification of bundles becomes a normal form for matrices. The work is the factorization itself, which is Birkhoff factorization (our own).

**Wikipedia:** [Birkhoff–Grothendieck theorem](https://en.wikipedia.org/wiki/Birkhoff%E2%80%93Grothendieck_theorem). It says: “every holomorphic vector bundle over ℂℙ¹ is a direct sum of holomorphic line bundles”

**Sources:**

- [A. Grothendieck, Sur la classification des fibrés holomorphes sur la sphère de Riemann, Amer. J. Math. 79 (1957)](https://doi.org/10.2307/2372388)

### A holomorphic volume form makes Calabi–Yau threefold complex moduli number h<sup>(2,1)</sup>

**Remember:** Feeding vectors into the volume form turns tangent vectors into 2-forms.

*True by definition.* MSC 14J32 (Calabi-Yau manifolds (algebro-geometric aspects)), 32G05, 14J33. arXiv math.AG, math.DG. Level 3: graduate.

**Definition.** A Calabi–Yau threefold X is a compact Kähler threefold with a nowhere-vanishing holomorphic 3-form Ω, so its canonical bundle is trivial. First-order deformations of its complex structure form H¹(X, T<sub>X</sub>).

**Problem.** For a Calabi–Yau threefold X, the space H¹(X, T<sub>X</sub>) of first-order complex deformations has dimension h<sup>(2,1)</sup>(X), the dimension of H¹(X, Ω²<sub>X</sub>).

**How the definition helps.** Contraction with Ω identifies T<sub>X</sub> with Ω²<sub>X</sub>, so H¹(T<sub>X</sub>) ≅ H¹(Ω²) = H<sup>(2,1)</sup> (our own). The work moves into the Bogomolov–Tian–Todorov theorem, which says these deformations are unobstructed, so the moduli space is smooth of this dimension.

**Wikipedia:** [Serre duality](https://en.wikipedia.org/wiki/Serre_duality). It says: “Since the Calabi–Yau property ensures K<sub>X</sub> ≅ 𝒪<sub>X</sub> Serre duality shows us that H¹(X,TX) ≅ H²(X, 𝒪<sub>X</sub>⊗Ω<sub>X</sub>) ≅ H²(X, Ω<sub>X</sub>) showing the number of complex moduli is equal to h<sup>(2,1)</sup> in the Hodge diamond.”

**Sources:**

- [A. N. Todorov, The Weil–Petersson geometry of the moduli space of SU(n ≥ 3) (Calabi–Yau) manifolds I, Communications in Mathematical Physics 126 (1989), 325–346](https://doi.org/10.1007/BF02125128)

### Defining isogeny degree by function fields makes degrees multiply under composition

**Remember:** Compose the maps, then multiply the degrees in the tower of fields.

*True by definition. Confidence: medium.* MSC 14K02 (Isogeny), 14K05. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** An isogeny is a surjective homomorphism of abelian varieties with finite kernel. Its degree is the degree of the function field extension it induces by pullback, which also counts inseparable parts such as Frobenius.

**Problem.** The degree of a composite of isogenies is the product of their degrees, also in positive characteristic.

**How the definition helps.** With field degrees, multiplicativity is the tower law for K(C) ⊂ K(B) ⊂ K(A) (our own). Counting kernel points misses the inseparable degree: the p-power Frobenius of an elliptic curve has degree p but no nonzero kernel points (our own).

**Wikipedia:** [Isogeny](https://en.wikipedia.org/wiki/Isogeny). It says: “The degree of the extension K(A) / im f\* is called degree of isogeny”

**Sources:**

- [Joseph H. Silverman, The Arithmetic of Elliptic Curves, Chapter III (2009)](https://doi.org/10.1007/978-0-387-09494-6)

### Complete connected algebraic groups are automatically commutative

**Remember:** Complete and connected: the commutator map has nowhere to go.

*Rules out counterexamples.* MSC 14K05 (Algebraic theory of abelian varieties), 14L10. arXiv math.AG. Level 3: graduate.

**Definition.** An abelian variety over an algebraically closed field is a connected smooth algebraic group that is proper (complete) over the field.

**Problem.** Every complete connected algebraic group over an algebraically closed field is commutative.

**How the definition helps.** The rigidity lemma says that a map from X × Y with X complete, constant on one slice, is constant on all parallel slices. The commutator map (x,y) ↦ xyx⁻¹y⁻¹ is constant on the slices x = e and y = e, so rigidity makes it constant, equal to e (our own proof). Finite noncommutative groups show that connectedness is needed, and GL₂ shows that properness is needed (our own examples).

**nLab:** [abelian variety](https://ncatlab.org/nlab/show/abelian+variety). It says: “gives at least two proofs that every complete algebraic group over an algebraically closed field is automatically abelian.”

**Sources:**

- [David Mumford, Abelian varieties, Tata Institute of Fundamental Research Studies in Mathematics 5, Oxford University Press (1970)](https://wstein.org/edu/Fall2003/252/references/mumford-abvar/Mumford-Abelian_Varieties.pdf)

### Defining duals by pulling back line bundles makes duality reverse composition

**Remember:** Pull back bundles in reverse order, and the dual maps follow.

*True by definition.* MSC 14K05 (Algebraic theory of abelian varieties), 14K02. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** The dual of an abelian variety A parametrizes the classes of line bundles on A that deform to the trivial bundle. The dual of a homomorphism f: A → B sends each such class on B to its pullback along f.

**Problem.** The dual of g ∘ f is the dual of f composed with the dual of g.

**How the definition helps.** Pulling a bundle back along g ∘ f first pulls it back along g and then along f (our own explanation).

**Wikipedia:** [Dual abelian variety](https://en.wikipedia.org/wiki/Dual_abelian_variety). It says: “it is contravariant functorial”

**Sources:**

- [Joseph H. Silverman, The Arithmetic of Elliptic Curves, Chapter III, §6 (2009)](https://doi.org/10.1007/978-0-387-09494-6)
- [James S. Milne, Abelian Varieties, §8](https://www.jmilne.org/math/CourseNotes/AV.pdf)

### Defining Weil restriction by points makes its Tate module an induced module

**Remember:** Each embedding of the larger field supplies one copy of the torsion data.

*True by definition. Confidence: medium.* MSC 14K15 (Arithmetic ground fields for abelian varieties), 11F80. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** Let A be an abelian variety over a finite separable extension L of a field K. Its Weil restriction is the variety over K whose points over each K-algebra R are A(L ⊗<sub>K</sub> R).

**Problem.** For every prime ℓ invertible in K, the Weil restriction has Tate module induced from Tℓ(A), from the Galois group of L to that of K. As a group it is a sum of copies of Tℓ(A), one per K-embedding of L into a separable closure.

**How the definition helps.** Over a separable closure K̄ of K, L ⊗<sub>K</sub> K̄ splits into one copy of K̄ per K-embedding of L (our own). So the points of the Weil restriction are one copy of A per embedding (our own). Galois permutes these copies, and the stabilizer of one copy acts on it through the usual action on the torsion of A (our own). Taking ℓ-power torsion and inverse limits gives the induced module (our own).

**nLab:** [Tate module](https://ncatlab.org/nlab/show/Tate+module). It says: “of the directed diagram given by kernels of the endomorphisms of A defined by multiplication by pⁿ”

**Sources:**

- [Siegfried Bosch, Werner Lütkebohmert and Michel Raynaud, Néron Models, §7.6 (1990)](https://doi.org/10.1007/978-3-642-51438-8)

### Néron's mapping property makes rational points extend by definition

**Remember:** Define the model by what maps into it, and points extend.

*True by definition.* MSC 14K15 (Arithmetic ground fields for abelian varieties), 14G40. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** Let R be a Dedekind domain with fraction field K, and A an abelian variety over K. A Néron model of A is a smooth separated R-scheme N of finite type with generic fibre A and the following property. For every smooth R-scheme X, each K-map from the generic fibre of X to A extends uniquely to an R-map X → N.

**Problem.** Every K-point of A extends uniquely to an R-point of its Néron model. A Néron model, if it exists, is unique up to unique isomorphism, so its fibre at each prime gives a well-defined reduction of A.

**How the definition helps.** Taking X = Spec R extends points (our own). Taking X to be either model extends the generic identity in both directions. Uniqueness makes the composites identities.

**Wikipedia:** [Néron model](https://en.wikipedia.org/wiki/N%C3%A9ron_model). It says: “If a Néron model exists then it is unique up to unique isomorphism.”

**Sources:**

- [André Néron, Modèles minimaux des variétés abéliennes sur les corps locaux et globaux, Publications Mathématiques de l'IHÉS 21 (1964) 5–128](https://doi.org/10.1007/BF02684271)

### A universal-property Albanese makes an abelian variety its own Albanese

**Remember:** Every pointed map to an abelian variety factors uniquely through the Albanese.

*True by definition.* MSC 14K30 (Picard schemes, higher Jacobians), 14K05. arXiv math.AG. Level 3: graduate.

**Definition.** The Albanese of a pointed variety X is an abelian variety with a pointed morphism a from X. Every pointed morphism from X to an abelian variety factors uniquely through a by a homomorphism.

**Problem.** The Albanese variety of an abelian variety, pointed at its identity, is that same abelian variety.

**How the definition helps.** With the universal property, one only checks that the identity of A is universal. It is, because every pointed map between abelian varieties is a homomorphism, by the rigidity lemma (our own). A Picard construction would instead need biduality, the theorem that the dual of the dual of A is A (our own).

**nLab:** [Albanese variety](https://ncatlab.org/nlab/show/Albanese+variety). It says: “Moreover, the Albanese variety of the Albanese variety is the Albanese variety.”

**Sources:**

- [James S. Milne, Abelian Varieties (course notes)](https://www.jmilne.org/math/CourseNotes/AV.pdf)

### The Lazard ring carries the universal formal group law by definition

**Remember:** Free coefficients, only the forced relations: that is the Lazard ring.

*True by definition.* MSC 14L05 (Formal groups, p-divisible groups), 55N22. arXiv math.AG, math.AT. Level 3: graduate.

**Definition.** The Lazard ring L is the polynomial ring on the coefficients aᵢⱼ of a general power series F(x,y) = x+y+∑ᵢ,ⱼ≥₁ aᵢⱼxⁱyʲ, divided by exactly the relations that make F commutative and associative.

**Problem.** Every one-dimensional commutative formal group law over a commutative ring R comes from F by a unique ring map L → R.

**How the definition helps.** A ring map L → R is a choice of values for the aᵢⱼ that obeys exactly these relations, which is a formal group law over R (our own explanation). The map is unique because its values on the aᵢⱼ are the coefficients of the law (our own explanation).

**nLab:** [formal group](https://ncatlab.org/nlab/show/formal+group), [Lazard ring](https://ncatlab.org/nlab/show/Lazard+ring). It says: “But this is guaranteed by the vary choice of relations imposed in the definition of the Lazard ring.”

**Sources:**

- [Michel Lazard, Sur les groupes de Lie formels à un paramètre, Bulletin de la Société Mathématique de France 83 (1955) 251](https://doi.org/10.24033/bsmf.1462)
- [Daniel Quillen, On the formal group laws of unoriented and complex cobordism theory, Bulletin of the American Mathematical Society 75 (1969) 1293–1298](https://doi.org/10.1090/S0002-9904-1969-12401-8)

### As a group scheme, p-torsion always has order p²

**Remember:** Count the dimension of the coordinate ring, including nilpotents.

*Makes the theorem clean to state or prove.* MSC 14L15 (Group schemes), 14H52. arXiv math.AG, math.NT. Level 3: graduate.

**Definition.** The order of a finite group scheme over a field k is the dimension over k of its coordinate ring, so it counts nilpotent functions as well as points.

**Problem.** For an elliptic curve E over a field and a prime p, the p-torsion E\[p\] is a finite flat group scheme of order p². This holds in every characteristic, even when E\[p\] has fewer than p² points.

**How the definition helps.** E\[p\] is the kernel of multiplication by p, a finite flat map of degree p², so its coordinate ring has dimension p² (our own). When points are missing, nilpotent functions make up the count (our own).

**Wikipedia:** [Group scheme](https://en.wikipedia.org/wiki/Group_scheme). It says: “it is a finite flat group scheme of order p² that has either p connected components (if the curve is ordinary) or one connected component (if the curve is supersingular).”

**Sources:** none listed.

### Commutative Hopf algebras as group objects make affine group points groups

**Remember:** Maps into a group object always form a group.

*True by definition.* MSC 14L15 (Group schemes), 16T05. arXiv math.QA, math.AG. Level 3: graduate.

**Definition.** A commutative Hopf k-algebra is a commutative k-algebra H whose spectrum Spec H is a group object, a scheme with multiplication, identity and inverse morphisms that obey the group axioms.

**Problem.** Let H be a commutative Hopf algebra over k. For each commutative k-algebra R, the algebra maps H → R form a group, naturally in R.

**How the definition helps.** An algebra map H → R is a point of Spec H with values in R, and the group morphisms act on these points (our own). The group axioms are identities of morphisms, so they hold on points, naturally in R (our own).

**nLab:** [Hopf algebra](https://ncatlab.org/nlab/show/Hopf+algebra). It says: “A commutative Hopf monoid in a symmetric monoidal category V is the same as a group object in the opposite category CMon(V)ᵒᵖ”

**Sources:** none listed.

### Keeping only stable points gives group quotients that are varieties

**Remember:** Invariant sections see semistable points; stable ones have closed orbits, finite stabilisers.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14L24 (Geometric invariant theory), 14L30. arXiv math.AG. Level 3: graduate.

**Definition.** Let a reductive group act on a projective variety with a linearised ample line bundle L, a line bundle with a lift of the action. A point is semistable if some invariant section of a positive power of L is nonzero there. It is stable if, in addition, its orbit is closed among semistable points and its stabiliser is finite.

**Problem.** Let a reductive group act on a projective variety with a linearised ample line bundle. Then the semistable points have a quotient that is a projective variety, and its points over the stable points are exactly the orbits of stable points.

**How the definition helps.** The invariant sections serve as homogeneous coordinates of the quotient, so they define it exactly on the semistable points, and Mumford’s theorem makes it a projective variety (our own summary). Closed orbits make each fibre over a stable point a single orbit (our own).

**nLab:** [geometric invariant theory](https://ncatlab.org/nlab/show/geometric+invariant+theory). It says: “such that the quotient stack on these is "close" to being represented by another projective variety”

**Sources:**

- [David Mumford, John Fogarty, Frances Kirwan, Geometric Invariant Theory, 3rd edition, Ergebnisse der Mathematik 34, Springer (1994; first edition by Mumford, 1965)](https://doi.org/10.1007/978-3-642-57916-5)

### Polystable orbits are exactly those that meet the moment map's zero set

**Remember:** Polystable: a lift's orbit is closed, so it has a shortest vector.

*Rules out counterexamples.* MSC 14L24 (Geometric invariant theory), 53D20. arXiv math.DG, math.AG. Level 3: graduate.

**Definition.** For a complex reductive group acting on projective space through a representation, a point is polystable if the orbit of a nonzero lift in the vector space is closed.

**Problem.** Use the moment map μ of the linearisation and a Hermitian metric invariant under a maximal compact subgroup K. A projective orbit is polystable exactly when it meets μ⁻¹(0), and the intersection is then one K-orbit.

**How the definition helps.** By Kempf–Ness, the moment map vanishes exactly at the shortest vectors of the orbit of a lift (our own summary). A closed orbit contains shortest vectors, and they form one K-orbit (our own summary). With weights 1, −1, 0, the orbit of the lift (1,0,1) approaches (0,0,1) without reaching it, so that point is not polystable (our own example).

**Paper or page:** [Stability conditions and canonical metrics](https://arxiv.org/abs/2302.04966), [Stability conditions and canonical metrics](https://arxiv.org/abs/2302.04966). It says: “A point x∈X is GIT polystable for the G action if and only if G·x intersects μ⁻¹(0). Furthermore, if x is polystable then G·x intersects μ⁻¹(0) is a unique K-orbit.”

**Sources:**

- [J. B. McCarthy, Stability conditions and canonical metrics, arXiv:2302.04966 (2023)](https://arxiv.org/abs/2302.04966)
- [G. Kempf and L. Ness, The length of vectors in representation spaces, Algebraic Geometry, Lecture Notes in Mathematics 732 (1979) 233–243](https://doi.org/10.1007/bfb0066647)

### Normality fills codimension-two holes

**Remember:** On a normal variety, a hole of codimension two hides no poles.

*Rules out counterexamples.* MSC 14M05 (Varieties defined by ring conditions (factorial, Cohen-Macaulay, seminormal)), 13B22. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** An affine integral variety is normal if its coordinate ring, a domain, contains every fraction that satisfies a monic polynomial over the ring.

**Problem.** Remove a closed subset of codimension at least two from a normal affine integral variety. Every regular function on the remainder extends uniquely across the missing set.

**How the definition helps.** For a normal ring, a fraction lies in the ring once it has no pole along any irreducible hypersurface (our own). Removing a set of codimension two deletes no hypersurface, so a function on the remainder has no pole along any hypersurface and lies in the coordinate ring. In our own example, the polynomials in ℚ\[x, y\] with no linear terms form a ring that is not normal. Off the origin x = x³/x² = xy²/y² is regular, but x is not in the ring.

**Paper or page:** [Algebra, Lemma 10.157.6.](https://stacks.math.columbia.edu/tag/031T). It says: “R = \\bigcap\\nolimits\_{\\text{height}(\\mathfrak p) = 1} R<sub>\\mathfrak p</sub>”

**Sources:** none listed.

### Normality rules out finite birational maps that glue or pinch

**Remember:** Every integral fraction is already there, so finite birational covers add nothing.

*Rules out counterexamples.* MSC 14M05 (Varieties defined by ring conditions (factorial, Cohen-Macaulay, seminormal)), 14E05. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** A variety is normal if each local ring is a domain that contains every fraction satisfying a monic polynomial over it.

**Problem.** A birational morphism with finite fibres between integral varieties over an algebraically closed field is an open immersion if the target is normal. A normal point has only one branch, which means one point of the normalization above it.

**How the definition helps.** A finite birational map onto a normal variety is an isomorphism, because its functions are fractions integral over the target (our own). Zariski’s main theorem factors the morphism as an open immersion followed by such a finite birational map (our own). A normal variety is its own normalization, so a normal point has one branch (our own). The cusp x² = y³ shows the need: t ↦ (t³, t²) is finite and birational but not an isomorphism.

**Wikipedia:** [Normal scheme](https://en.wikipedia.org/wiki/Normal_scheme), [Zariski's main theorem](https://en.wikipedia.org/wiki/Zariski%27s_main_theorem). It says: “the cuspidal cubic curve X in the affine plane A² defined by x² = y³ is not normal, because there is a finite birational morphism A¹ → X (namely, t maps to (t³, t²)) which is not an isomorphism.”

**Sources:**

- [Oscar Zariski, Foundations of a general theory of birational correspondences, Transactions of the American Mathematical Society 53 (1943) 490–542](https://doi.org/10.1090/S0002-9947-1943-0008468-9)
- [Oscar Zariski, Some results in the arithmetic theory of algebraic varieties, American Journal of Mathematics 61 (1939) 249–294](https://doi.org/10.2307/2371499)

### Bounded lattices make the affine Grassmannian of GLₙ ind-projective

**Remember:** A bounded lattice is a t-stable subspace of a finite-dimensional quotient.

*True by definition.* MSC 14M15 (Grassmannians, Schubert varieties, flag manifolds), 22E67. arXiv math.AG, math.RT. Level 3: graduate.

**Definition.** A lattice is a free ℂ\[\[t\]\]-submodule Λ of rank n in ℂ((t))ⁿ. The affine Grassmannian of GLₙ is the space of all lattices, made precise as a functor that sends a ring R to the R-families of lattices. A lattice Λ is bounded by N when tᴺℂ\[\[t\]\]ⁿ ⊂ Λ ⊂ t⁻ᴺℂ\[\[t\]\]ⁿ.

**Problem.** The affine Grassmannian of GLₙ is an increasing union of projective schemes. So it is an ind-projective ind-scheme.

**How the definition helps.** A lattice bounded by N is the same as a t-stable subspace of the finite-dimensional space t⁻ᴺℂ\[\[t\]\]ⁿ/tᴺℂ\[\[t\]\]ⁿ (our own). Being t-stable is a closed condition in an ordinary Grassmannian, which is projective. Every lattice is bounded by some N, so these closed pieces exhaust the affine Grassmannian (our own). For a general reductive G the work moves into showing that a faithful representation gives a closed embedding of affine Grassmannians (our own).

**nLab:** [affine Grassmannian](https://ncatlab.org/nlab/show/affine+Grassmannian). It says: “An R-family of lattices in k((t))ⁿ is a finitely generated projective submodule Λ of R((t))ⁿ such that Λ ⊗<sub>R</sub>\[\[t\]\] R((t)) = R((t))ⁿ.”

**Wikipedia:** [Affine Grassmannian](https://en.wikipedia.org/wiki/Affine_Grassmannian). It says: “When G is a reductive group, Gr<sub>G</sub> is in fact ind-projective, i.e., an inductive limit of projective schemes.”

**Sources:** none listed.

### Lattices in Laurent series are bundles on a curve with a basis away from one point

**Remember:** A lattice is the trivial bundle, changed at one point.

*Makes the theorem clean to state or prove.* MSC 14M15 (Grassmannians, Schubert varieties, flag manifolds), 14D24, 22E67. arXiv math.AG, math.RT. Level 3: graduate.

**Definition.** Let k((t)) be the field of Laurent series and k\[\[t\]\] the ring of power series. A lattice is a k\[\[t\]\]-submodule of k((t))<sup>n</sup> spanned by n vectors that are also a basis of k((t))<sup>n</sup>, and the affine Grassmannian of GLₙ is the space of all lattices. An invertible matrix g of Laurent series gives the lattice g·k\[\[t\]\]<sup>n</sup>, so the lattices are the cosets GLₙ(k((t)))/GLₙ(k\[\[t\]\]).

**Problem.** Fix a smooth curve X over k, a k-point x and a coordinate t that vanishes to first order at x. Then lattices correspond exactly to pairs of a rank n bundle E on X and a basis of E on X without x, up to isomorphism. So the affine Grassmannian is the space of all modifications of the trivial bundle at x.

**How the definition helps.** Given the pair, the basis away from x writes each section of E near x as a vector of Laurent series, and these vectors form a lattice (our own). Given a lattice, glue the trivial bundle on X without x to the lattice on the formal disc at x. The formal disc is not an open set, so ordinary gluing of bundles does not apply (our own). The work is the Beauville–Laszlo theorem, which allows this gluing.

**Wikipedia:** [Affine Grassmannian](https://en.wikipedia.org/wiki/Affine_Grassmannian), [Beauville–Laszlo theorem](https://en.wikipedia.org/wiki/Beauville%E2%80%93Laszlo_theorem). It says: “By the Beauville–Laszlo theorem, it is also possible to specify this data by fixing an algebraic curve X over k, a k-point x on X, and taking E to be a G-bundle on X<sub>A</sub> and φ a trivialization on (X − x)<sub>A</sub>.”

**Sources:** none listed.

### Plücker coordinates make the Grassmannian a projective variety

**Remember:** A subspace becomes one wedge, up to scale.

*Makes the theorem clean to state or prove.* MSC 14M15 (Grassmannians, Schubert varieties, flag manifolds), 15A75. arXiv math.AG, math.RA. Level 3: graduate.

**Definition.** The Plücker map sends a k-dimensional subspace W of V to the line spanned by w₁ ∧ ⋯ ∧ wₖ, for any basis w₁, …, wₖ of W. A change of basis multiplies this wedge by a nonzero determinant, so the line depends only on W (our own).

**Problem.** The Plücker map is injective, so the Grassmannian is a subset of projective space. Its image is cut out by homogeneous quadratic equations, the Plücker relations, so the Grassmannian is a projective algebraic variety.

**How the definition helps.** The wedge u determines W as the set of v with v ∧ u = 0, so the map is injective (our own). The Plücker relations are quadratic equations that hold exactly for wedges of k vectors.

**Wikipedia:** [Plücker embedding](https://en.wikipedia.org/wiki/Pl%C3%BCcker_embedding), [Exterior algebra](https://en.wikipedia.org/wiki/Exterior_algebra). It says: “This is an embedding of the Grassmannian into the projectivization ℙ(⋀ᵏ V). The image can be completely characterized as the intersection of a number of quadrics, the Plücker quadrics”

**Sources:** none listed.

### Counting roots in the torus makes the Bernstein–Kushnirenko count exact

**Remember:** Leave out the coordinate axes, and polytope volumes count roots exactly.

*Makes the theorem clean to state or prove.* MSC 14M25 (Toric varieties, Newton polyhedra, Okounkov bodies), 52A39. arXiv math.AG, math.MG. Level 3: graduate.

**Definition.** The algebraic torus (ℂ∖{0})ⁿ is the set of points with no coordinate zero. A Laurent polynomial is a polynomial that allows negative exponents, and its Newton polytope is the convex hull of its exponents. The Bernstein–Kushnirenko count is the number of solutions of n Laurent equations in the torus.

**Problem.** For generic coefficients on fixed supports, n Laurent equations in n variables have as many torus solutions as the mixed volume of their Newton polytopes. Normalize mixed volume so that n copies of one polytope give its volume multiplied by n factorial.

**How the definition helps.** Multiplying a Laurent polynomial by a monomial translates its Newton polytope, which keeps mixed volume, and changes no solution in the torus (our own). So both sides of the count behave alike. Outside the torus they do not: on the line, multiplying x − 1 by x adds the root zero (our own example). Bernstein’s theorem gives the count for generic coefficients (our own summary).

**Wikipedia:** [Bernstein–Kushnirenko theorem](https://en.wikipedia.org/wiki/Bernstein%E2%80%93Kushnirenko_theorem). It says: “the number of nonzero complex solutions of a system of Laurent polynomial equations f₁ = ⋯ = fₙ = 0 is equal to the mixed volume of the Newton polytopes of such polynomials”

**Sources:**

- [David N. Bernstein, The number of roots of a system of equations, Functional Analysis and Its Applications 9 (1975) 183–185](https://doi.org/10.1007/BF01075595)
- [A. G. Kouchnirenko, Polyèdres de Newton et nombres de Milnor, Inventiones Mathematicae 32 (1976) 1–31](https://doi.org/10.1007/BF01389769)

### Requiring normality makes toric varieties correspond exactly to fans

**Remember:** Normal toric charts are cones, and the cones glue into a fan.

*Rules out counterexamples.* MSC 14M25 (Toric varieties, Newton polyhedra, Okounkov bodies). arXiv math.AG. Level 3: graduate.

**Definition.** A normal toric variety is a normal separated variety that contains a split torus as a dense open subset, such that the torus action on itself extends to the variety. A fan is a finite set of strongly convex rational cones in the cocharacter space of the torus. It is closed under taking faces, and any two of its cones meet in a common face.

**Problem.** For a fixed split torus, fans in its cocharacter lattice classify normal toric varieties up to isomorphism restricting to the identity on the torus.

**How the definition helps.** Normality makes each torus-invariant affine chart the semigroup ring of the characters in a rational cone, and the dual cones form the fan (our own). Without normality the cusp, which has a dense torus, gives a chart from a non-saturated semigroup and no cone (our own). The fundamental theorem of toric geometry recovers the fan from the charts and glues the charts of a fan back into the variety (our own summary).

**Wikipedia:** [Toric variety](https://en.wikipedia.org/wiki/Toric_variety). It says: “This correspondence is called the fundamental theorem for toric geometry, and it gives a one-to-one correspondence between normal toric varieties and fans of strongly convex rational cones.”

**Sources:**

- [Michel Demazure, Sous-groupes algébriques de rang maximum du groupe de Cremona, Annales scientifiques de l'École Normale Supérieure 3 (1970) 507–588](https://doi.org/10.24033/asens.1201)
- [G. Kempf, F. Knudsen, D. Mumford, B. Saint-Donat, Toroidal Embeddings I, Lecture Notes in Mathematics 339 (1973)](https://doi.org/10.1007/BFb0070318)

### Toric line bundles turn lattice-point counts into Hilbert polynomials

**Remember:** Each lattice point of the polytope is one section of the bundle.

*True by definition.* MSC 14M25 (Toric varieties, Newton polyhedra, Okounkov bodies), 52B20. arXiv math.AG, math.CO. Level 3: graduate.

**Definition.** A full-dimensional lattice polytope P gives a toric variety X, built from its normal fan, and an ample line bundle L on X. Ample means that some power of L embeds X in projective space.

**Problem.** For a full-dimensional lattice polytope P in ℝⁿ, the number of lattice points in kP is a polynomial in k for k ≥ 0. It has degree n, and its leading coefficient is the volume of P.

**How the definition helps.** The sections of Lᵏ have a basis of torus eigensections, one per lattice point of kP. So the count is the dimension of the space of sections of Lᵏ (our own). Higher cohomology of an ample toric line bundle vanishes, so this dimension is the Euler characteristic of Lᵏ, a polynomial in k (our own). The leading coefficient follows from a Riemann-sum count (our own).

**Wikipedia:** [Ehrhart polynomial](https://en.wikipedia.org/wiki/Ehrhart_polynomial). It says: “If X is the toric variety corresponding to the normal fan of P, then P defines an ample line bundle on X, and the Ehrhart polynomial of P coincides with the Hilbert polynomial of this line bundle.”

**Sources:**

- [D. A. Cox, J. B. Little and H. K. Schenck, Toric Varieties, Graduate Studies in Mathematics 124, American Mathematical Society (2011)](https://doi.org/10.1090/gsm/124)

### Convexity makes genus-zero stable map spaces smooth of expected dimension

**Remember:** Convex targets leave genus-zero curves no room for obstructions.

*Rules out counterexamples.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 14D23. arXiv math.AG. Level 3: graduate.

**Definition.** A smooth projective variety X is convex when H¹(P¹, f\*TX) = 0 for every map f from the projective line to X. Homogeneous spaces such as projective spaces, Grassmannians and flag varieties are convex.

**Problem.** For convex X, the space of genus-zero stable maps with n marked points in curve class β is a smooth proper orbifold. Its complex dimension is dim X + c₁(β) + n − 3, where c₁(β) is the degree of the tangent bundle of X on β.

**How the definition helps.** Deformations of a stable map are obstructed in H¹(C, f\*TX), so vanishing makes the space smooth of expected dimension (our own). Excluded is a rigid rational curve in a Calabi–Yau threefold, whose degree-d covers form a family of dimension 2d − 2, not zero (our own). The work went into the deformation theory of stable maps (our own).

**Wikipedia:** [Stable map](https://en.wikipedia.org/wiki/Stable_map). It says: “However, when X is convex - that is, when h¹(C, f\*TX) = 0 for every genus 0 stable map (C, p₁, …, pₙ, f) - the space M̄<sub>0</sub>,n(X, β) is well-behaved”

**Sources:**

- [W. Fulton and R. Pandharipande, Notes on stable maps and quantum cohomology, Proc. Sympos. Pure Math. 62.2 (1997) 45–96](https://doi.org/10.1090/pspum/062.2/1492534)

### Counting plane curves as stable maps gives Kontsevich's recursion

**Remember:** Make curve counts coefficients of one associative product.

*Makes the theorem clean to state or prove.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 14N10, 53D45. arXiv math.AG, math.SG. Level 3: graduate.

**Definition.** N(d) is the number of rational plane curves of degree d through 3d − 1 general points, defined as a genus-zero Gromov–Witten invariant. This invariant is an intersection number on the compact space of stable maps. A stable map is a map from a nodal curve that has finitely many automorphisms.

**Problem.** The numbers N(d) satisfy Kontsevich's recursion, which computes every N(d) from N(1) = 1. For example, N(2) = 1, N(3) = 12 and N(4) = 620.

**How the definition helps.** The numbers N(d) are the coefficients of the quantum product of the projective plane (our own). The WDVV equation, which says that this product is associative, becomes Kontsevich's recursion when read coefficient by coefficient (our own). The work went into associativity, and into showing that for the projective plane these invariants count actual curves (our own).

**Wikipedia:** [Gromov–Witten invariant](https://en.wikipedia.org/wiki/Gromov%E2%80%93Witten_invariant). It says: “the rest of these numbers can be calculated using a recursive formula, obtained through intersection theory in the moduli space of stable maps”

**Sources:**

- [M. Kontsevich and Yu. Manin, Gromov–Witten classes, quantum cohomology, and enumerative geometry, Comm. Math. Phys. 164 (1994) 525–562](https://doi.org/10.1007/BF02101490)
- [W. Fulton and R. Pandharipande, Notes on stable maps and quantum cohomology, Proc. Sympos. Pure Math. 62.2 (1997) 45–96](https://doi.org/10.1090/pspum/062.2/1492534)

### Degree-zero stable maps make the classical genus-zero potential cubic

**Remember:** Constant maps give only the triple cup product.

*True by definition.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 53D45. arXiv math.AG. Level 3: graduate.

**Definition.** M̄<sub>0,n</sub>(X, 0) is the moduli space of degree-zero stable maps to X from genus-zero curves with n marked points. Such a map is constant, so it is a stable marked curve together with a point of X. Hence for n ≥ 3 the space is M̄<sub>0,n</sub> × X, with M̄<sub>0,n</sub> the space of stable marked curves, and evaluation maps project to X.

**Problem.** Genus-zero Gromov–Witten invariants of degree zero vanish when there are four or more insertions, and with three insertions they equal ∫<sub>X</sub> a ∪ b ∪ c. So the degree-zero part of the genus-zero potential is the cubic (1/6)∫<sub>X</sub> t ∪ t ∪ t.

**How the definition helps.** All insertions are pulled back from the factor X, so the integrand has no degree on the factor M̄<sub>0,n</sub> (our own). That factor has dimension n − 3, so the integral is zero unless n = 3, where M̄<sub>0,3</sub> is a point (our own). The work went into knowing that the space is unobstructed (our own). H¹ of the trivial bundle on a tree of rational curves is zero, so the virtual class is the ordinary one (our own).

**Wikipedia:** [Stable map](https://en.wikipedia.org/wiki/Stable_map). It says: “When β = 0, the image of a stable map is just a point in X, so we have M̄<sub>g,n</sub>(X, 0) ≅ M̄<sub>g,n</sub> × X via the map (C, p₁, …, pₙ, f) → (C, f(C)).”

**Sources:**

- [M. Kontsevich, Yu. Manin, Gromov–Witten classes, quantum cohomology, and enumerative geometry, Comm. Math. Phys. 164 (1994) 525–562](https://doi.org/10.1007/BF02101490)

### Forgetful maps make the fundamental class the quantum identity

**Remember:** Forgetting a point and contracting unstable parts keeps maps stable.

*True by definition.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 53D45. arXiv math.AG, math.SG. Level 3: graduate.

**Definition.** Gromov–Witten invariants are integrals over moduli spaces of stable maps, and these spaces carry forgetful maps that drop a marked point and stabilize the domain. Inserting the unit class 1 at a marked point means integrating a class pulled back along this map.

**Problem.** A genus-zero invariant with the unit class inserted vanishes unless the curve class is zero and there are three marked points. So the unit class 1 is the identity element of the quantum product.

**How the definition helps.** The integrand is pulled back along the forgetful map from a space of real dimension two less, so its integral is zero (our own). The usual proof counts curves through a cycle dual to the unit and needs general position; the forgetful map avoids this (our own). The exception is constant maps with three marked points, where the invariant is the cup product (our own).

**Wikipedia:** [Quantum cohomology](https://en.wikipedia.org/wiki/Quantum_cohomology). It says: “The identity element 1 ∈ H⁰(X) is also the identity element for small quantum cohomology.”

**Paper or page:** [Gromov-Witten invariants in family and quantum cohomology](https://arxiv.org/abs/2408.06616v2). It says: “The following holds: T₀\*Tᵢ = Tᵢ = Tᵢ\*T₀ for all 0 ≤ i ≤ m.”

**Sources:**

- [M. Kontsevich and Yu. Manin, Gromov–Witten classes, quantum cohomology, and enumerative geometry, Comm. Math. Phys. 164 (1994) 525–562](https://doi.org/10.1007/BF02101490)

### Forgetting a marked point gives the divisor axiom

**Remember:** Forgetting a point and contracting unstable parts keeps maps stable.

*True by definition.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 53D45. arXiv math.AG, math.SG. Level 3: graduate.

**Definition.** Genus-zero Gromov–Witten invariants are integrals over moduli spaces of stable maps, which allow contracted sphere components with at least three special points. So there is a forgetful map that drops the last marked point and contracts any component that becomes unstable.

**Problem.** For a degree-two class D and a nonzero curve class A, inserting D into a genus-zero invariant multiplies it by the intersection number D·A. So invariants with divisor insertions reduce to invariants with fewer marked points.

**How the definition helps.** The fibre of the forgetful map over a stable map f is its domain curve, so integrating D over it gives D·A (our own). The usual count of points where each curve meets a cycle dual to D needs general position; the forgetful map avoids this (our own). The work went into showing that the virtual class pulls back along the forgetful map (our own).

**Paper or page:** [On the quantum parameter in the quantum cohomology of a family of odd symplectic partial flag varieties](https://arxiv.org/abs/2502.15550v2). It says: “Then the divisor axiom states I<sub>d</sub>(τ\_λ, τ\_δ, τ<sub>Div</sub><sub>i</sub>) = (τ<sub>Div</sub><sub>i</sub>, d) I<sub>d</sub>(τ\_λ, τ\_δ).”

**Sources:**

- [M. Kontsevich and Yu. Manin, Gromov–Witten classes, quantum cohomology, and enumerative geometry, Comm. Math. Phys. 164 (1994) 525–562](https://doi.org/10.1007/BF02101490)

### Four marks give quantum associativity

**Remember:** Two splittings of the same four marks give two bracketings.

*Makes the theorem clean to state or prove.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 53D45. arXiv math.AG, math.SG. Level 3: graduate.

**Definition.** The small quantum product a ∗ b on the cohomology of a smooth complex projective variety is defined by its pairings (a ∗ b, c) = ∑\_β qᵝ⟨a,b,c⟩\_β. The sum runs over effective curve classes β, and ⟨a,b,c⟩\_β is a genus-zero three-point Gromov–Witten invariant.

**Problem.** The small quantum product of a smooth complex projective variety is associative.

**How the definition helps.** Paired with a fourth class, each bracketing of a ∗ b ∗ c is a sum of products of two three-point invariants (our own). Each bracketing corresponds to one way that a sphere with four marks splits into two spheres. The stable four-marked spheres form a projective line, and two of its splitting points have equal cohomology classes, so the two sums agree (our own). The splitting axiom of Gromov–Witten theory identifies each boundary contribution with these products (our own).

**Paper or page:** [Gromov-Witten invariants in family and quantum cohomology](https://arxiv.org/abs/2408.06616v2). It says: “T<sub>i</sub>\*(T<sub>j</sub> \* T<sub>k</sub>)\\  =\\  (T<sub>i</sub> \*T<sub>j</sub>)\*T<sub>k</sub>.”

**Sources:**

- [Gromov-Witten invariants in family and quantum cohomology](https://arxiv.org/abs/2408.06616v2)
- [Fulton and Pandharipande, Notes on stable maps and quantum cohomology](https://doi.org/10.1090/pspum/062.2/1492534)

### Stability removes infinite component symmetries

**Remember:** Finite symmetry: three special points on contracted spheres, one on contracted tori.

*Rules out counterexamples.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 53D45. arXiv math.AG. Level 3: graduate.

**Definition.** A stable map is a map from a connected projective nodal curve with distinct smooth marks that has only finitely many automorphisms. An automorphism is a reparametrization of the curve that fixes each mark and commutes with the map.

**Problem.** Stability holds exactly when every contracted genus-zero component has at least three special points and every contracted genus-one component has at least one. Special points are the marks and the preimages of nodes, and a component is contracted when its image is a point.

**How the definition helps.** On a contracted component the map imposes no condition, so its symmetries are those of the curve fixing its special points (our own). Only the identity of a sphere fixes three points, an elliptic curve has finitely many automorphisms fixing one point, and higher genus has finitely many anyway (our own). On a nonconstant component the map itself leaves only finitely many symmetries (our own).

**Wikipedia:** [Stable map](https://en.wikipedia.org/wiki/Stable_map). It says: “The above stability condition is then equivalent to saying that the group of automorphisms of f is finite.”

**Sources:**

- [Fulton and Pandharipande, Notes on stable maps and quantum cohomology](https://doi.org/10.1090/pspum/062.2/1492534)

### Real radical ideals are determined by their real zeros

**Remember:** If a sum of squares belongs, all its unsquared terms belong.

*Rules out counterexamples.* MSC 14P05 (Real algebraic sets), 13A15. arXiv math.AG, math.AC. Level 3: graduate.

**Definition.** An ideal I in ℝ\[x₁,…,xₙ\] is real radical if, for every finite list of polynomials, ∑ⱼ fⱼ² ∈ I implies every fⱼ ∈ I.

**Problem.** Let I be a real radical ideal in a polynomial ring in finitely many variables over ℝ. Then I consists exactly of the polynomials vanishing on all common real zeros of I.

**How the definition helps.** A sum of real squares is zero only when each square is, so the ideal of all polynomials vanishing on a real set is real radical. The real Nullstellensatz gives the converse (our own). The prime ideal (x² + y²) is not real radical: it misses x, although x vanishes at its only real zero (our own example).

**Wikipedia:** [Real radical](https://en.wikipedia.org/wiki/Real_radical). It says: “However, one can recover a similar theorem, the real Nullstellensatz, by using the real radical in place of the (ordinary) radical.”

**Sources:** none listed.

### Allowing inequalities makes projections of real algebraic sets stay in the class

**Remember:** Shadows of curves need inequalities to describe them.

*Rules out counterexamples.* MSC 14P10 (Semialgebraic sets and related spaces), 03C64, 03C10. arXiv math.AG, math.LO. Level 3: graduate.

**Definition.** A semialgebraic set in ℝⁿ is a finite union of sets, each defined by finitely many polynomial equations and strict polynomial inequalities.

**Problem.** The Tarski–Seidenberg theorem: the projection of a semialgebraic set is semialgebraic. Equivalently, the theory of real closed fields has quantifier elimination.

**How the definition helps.** Inequalities allow a projection to omit a point. The hyperbola xy = 1 projects onto {x : x² &gt; 0}, which no polynomial equations alone describe in ℝ. Projection amounts to existential quantification, and Tarski’s elimination theorem supplies the general result (our own).

**Wikipedia:** [Tarski–Seidenberg theorem](https://en.wikipedia.org/wiki/Tarski%E2%80%93Seidenberg_theorem). It says: “If we only define sets using polynomial equations and not inequalities then we define algebraic sets rather than semialgebraic sets. For these sets the theorem fails, i.e. projections of algebraic sets need not be algebraic.”

**Sources:**

- [Seidenberg, A. (1954). A new decision method for elementary algebra. Annals of Mathematics 60, 365–374.](https://doi.org/10.2307/1969640)

### The tropical hypersurface is where the minimum is attained twice

**Remember:** Every vanishing polynomial must have a tie for least valuation.

*Makes the theorem clean to state or prove.* MSC 14T10 (Foundations of tropical geometry and relations with algebra), 14T20. arXiv math.AG. Level 3: graduate.

**Definition.** Let f = ∑ᵤ aᵤxᵘ be a Laurent polynomial over a valued field. Its tropical hypersurface is the set of weight vectors w where the minimum of val(aᵤ) + u·w over the terms of f is attained at least twice. The tropical variety of a torus subvariety with ideal I is the intersection of the tropical hypersurfaces of all nonzero f in I.

**Problem.** Over an algebraically closed field with a nontrivial real valuation, the tropical variety is the closure of the coordinatewise valuations of the points of the subvariety. It is also the set of weight vectors whose initial ideal contains no monomial.

**How the definition helps.** At a zero of f, a unique term of least valuation could never cancel (our own). The minimum terms form the initial form, linking ties to initial ideals (our own). The fundamental theorem of tropical geometry identifies both descriptions with the closure of valuation vectors.

**Wikipedia:** [Tropical geometry](https://en.wikipedia.org/wiki/Tropical_geometry). It says: “The equivalence of these definitions is referred to as the Fundamental Theorem of Tropical Geometry.”

**Sources:**

- [Manfred Einsiedler, Mikhail Kapranov, Douglas Lind, Non-archimedean amoebas and tropical varieties, Journal für die reine und angewandte Mathematik 601 (2006) 139–157, arXiv math/0408311](https://arxiv.org/abs/math/0408311)

### If 𝔽₁-modules are pointed sets, K(𝔽₁) is the sphere spectrum

**Remember:** Over 𝔽₁, a vector space is just its basis plus a zero point.

*True by definition. Confidence: medium.* MSC 14A15 (Schemes and morphisms), 19D23, 55P42. arXiv math.AG, math.KT. Level 4: research.

**Definition.** In this model a finite-dimensional 𝔽₁-vector space is a finite pointed set. Its isomorphisms are pointed bijections, and its direct sum joins the two sets at their basepoints.

**Problem.** If finite-dimensional 𝔽₁-vector spaces are pointed finite sets, then the algebraic K-theory K(𝔽₁) is the sphere spectrum 𝕊. So algebraic K-theory over 𝔽₁ is stable cohomotopy.

**How the definition helps.** Deleting the basepoint identifies this symmetric monoidal groupoid with finite sets and bijections under disjoint union (our own). Its group completion gives the sphere spectrum by the Barratt–Priddy–Quillen theorem (our own).

**nLab:** [field with one element](https://ncatlab.org/nlab/show/field+with+one+element), [K-theory of a permutative category](https://ncatlab.org/nlab/show/K-theory+of+a+permutative+category). It says: “With the identification 𝔽₁ Mod ≃ FinSet∗/ from above it follows that the algebraic K-theory over 𝔽₁ is stable cohomotopy”

**Sources:**

- [Chenghao Chu, Oliver Lorscheid, Rekha Santhanam, Sheaves and K-theory for 𝔽₁-schemes, Advances in Mathematics 229 (2012), arXiv:1010.2896](https://arxiv.org/abs/1010.2896)
- [Anton Deitmar, Remarks on zeta functions and K-theory over F1, 2006, arXiv:math/0605429](https://arxiv.org/abs/math/0605429)
- [Graeme Segal, Categories and cohomology theories, Topology 13 (1974) 293–312](https://doi.org/10.1016/0040-9383(74)90022-6)

### Remembering the tensor product makes quasi-coherent sheaves a full invariant of a scheme

**Remember:** The ring is the endomorphisms of the unit; the tensor category remembers the gluing too.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14A15 (Schemes and morphisms), 18M05, 14A30. arXiv math.AG, math.CT. Level 4: research.

**Definition.** For a scheme X let QCoh(X) be the category of quasi-coherent sheaves with its tensor product; for X = Spec A it is the category of A-modules. Regard QCoh(X) as a symmetric monoidal presentable abelian category, and take as maps the functors that preserve colimits and the tensor product.

**Problem.** On quasi-compact quasi-separated schemes the functor X ↦ QCoh(X) is fully faithful: maps of schemes Y → X are the same as tensor functors QCoh(X) → QCoh(Y) that preserve colimits (Brandenburg–Chirvasitu). Stefanich extended this to quasi-compact quasi-separated Artin stacks with affine diagonal. By contrast, the ring of global functions cannot tell the projective line from a point.

**How the definition helps.** With the tensor product kept, the structure sheaf is the unit object and its endomorphisms are the global functions, so the category contains the ring and much more (our own). An affine scheme is recovered because the category of A-modules with its tensor product determines A; the theorem extends this to glued objects (our own). The work is in the proof that every tensor functor is pullback along a map, which uses the quasi-compact and quasi-separated hypotheses (our own; the notes only cite the theorems). This is the first step on the way to Stefanich rings: replace a ring by a category with a tensor product, and then by a string of such categories, one for each level.

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “we can fully capture the geometry of (qcqs) schemes”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)
- [M. Brandenburg and A. Chirvasitu, Tensor functors between categories of quasi-coherent sheaves, Journal of Algebra 399 (2014) 675–692](https://doi.org/10.1016/j.jalgebra.2013.09.050)
- [G. Stefanich, Tannaka duality and 1-affineness, arXiv:2311.04515 (2023)](https://arxiv.org/abs/2311.04515)

### Treat Spec A as a locale or ∞-topos, not a topological space

**Remember:** Keep the lattice of opens of Spec A; forget whether it has enough points.

*Makes the theorem clean to state or prove.* MSC 14A15 (Schemes and morphisms), 18F70, 18N60. arXiv math.AG, math.CT. Level 4: research.

**Definition.** The Zariski locale of a commutative ring A keeps only the lattice of open sets of Spec A, without points. It is presented by one basic open D(f) for each f ∈ A, with relations D(0)=0, D(1)=1, D(fg)=D(f)∧D(g) and D(f+g)≤D(f)∨D(g).

**Problem.** The Zariski locale of A is constructed without the axiom of choice, and with choice it is the lattice of open sets of the usual space Spec A (our own). Schemes built from such locales and their ∞-topos versions are exactly the ordinary schemes in the 0-truncated, 0-localic case (Lurie, Structured Spaces, Proposition 4.2.9).

**How the definition helps.** The presentation uses only ring operations, so it needs no prime ideals and hence no axiom of choice (our own). With choice, enough prime ideals exist to tell the elements of the lattice apart, so it is the lattice of open sets of Spec A (our own). Lurie’s comparison theorem recovers ordinary schemes in the 0-truncated, 0-localic case (our own).

**nLab:** [scheme as a locally affine structured (infinity,1)-topos](https://ncatlab.org/nlab/show/scheme+as+a+locally+affine+structured+%28infinity%2C1%29-topos). It says: “it is in some sense coincidental that Spec A is described by a topological space. What arises more canonically is the lattice of open subsets of Spec A”

**Sources:**

- [Jacob Lurie, Derived Algebraic Geometry V: Structured Spaces (2009), arXiv:0905.0459](https://arxiv.org/abs/0905.0459)

### Geometric stacks are recovered from their tensor categories of quasi-coherent sheaves

**Remember:** A point of X is a tensor functor out of QC(X).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14A20 (Generalizations (algebraic spaces, stacks)), 18M05, 14D23. arXiv math.AG, math.CT. Level 4: research.

**Definition.** A geometric stack is an algebraic stack that is quasi-compact and has affine diagonal. A tensor functor from QC(X), the category of quasi-coherent sheaves on X, to the A-modules is a symmetric monoidal functor that preserves colimits. It is tame when it sends flat objects to flat objects and preserves short exact sequences that end in a flat object.

**Problem.** For a geometric stack X and a commutative ring A, the groupoid X(A) of maps Spec A → X is equivalent to the groupoid of tame tensor functors from QC(X) to the A-modules. So X is determined by the tensor category QC(X).

**How the definition helps.** With these definitions, pullback along any point Spec A → X is a tame tensor functor, because pullback preserves colimits and tensor products, keeps flat objects flat and keeps exact the short exact sequences that end in a flat object (our own). So the theorem can be stated as a precise converse. The converse is the real work, Lurie’s Theorem 5.11, and it is there that quasi-compactness and the affine diagonal are used: they give X enough quasi-coherent sheaves.

**nLab:** [Tannaka duality for geometric stacks](https://ncatlab.org/nlab/show/Tannaka+duality+for+geometric+stacks). It says: “X(Spec A) ≃ Hom\_⊗(QC(X), QC(Spec A))”

**Sources:**

- [Jacob Lurie, Tannaka duality for geometric stacks, arXiv:math/0412266 (2004)](https://arxiv.org/abs/math/0412266)

### Gluing a formal model to its generic fibre works for algebraic spaces

**Remember:** Glue the rigid generic fibre to an open part of the algebraic generic piece.

*Makes the theorem clean to state or prove.* MSC 14A20 (Generalizations (algebraic spaces, stacks)), 14G22, 14D15. arXiv math.AG. Level 4: research.

**Definition.** Over a complete discrete valuation ring with fraction field K, a separated gluing triple has three parts. The first two are a separated algebraic space U over K and a separated formal algebraic space over the ring, both locally of finite type. The third is an open embedding of the formal space’s rigid generic fibre into the analytification of U.

**Problem.** Over a complete discrete valuation ring, separated gluing triples are equivalent to separated algebraic spaces of locally finite type. Some gluings give an algebraic space that is not a scheme, even when U and the special fibre are projective.

**How the definition helps.** The triple records an algebraic space by its generic part, its formal completion along the special fibre, and their overlap. The gluing theorem rebuilds the space by Nagata compactification and Artin contraction (our own summary). Matsumoto’s examples show that the result can fail to be a scheme even when U and the special fibre are projective.

**Paper or page:** [Beauville-Laszlo gluing of algebraic spaces](https://arxiv.org/abs/2410.20500v1), [Beauville-Laszlo gluing of algebraic spaces](https://arxiv.org/abs/2410.20500v1). It says: “Examples due to Matsumoto imply that the result of such a gluing might be a genuine algebraic space (not a scheme) even if U and the special fiber of 𝔛 are projective.”

**Sources:**

- [Piotr Achinger, Alex Youcis, Beauville-Laszlo gluing of algebraic spaces, arXiv:2410.20500 (2024)](https://arxiv.org/abs/2410.20500v1)

### Derived binomial rings give an integral formula for cohomology of log spaces

**Remember:** Map the coaugmented generators, and the map of derived binomial rings follows.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14A21 (Logarithmic algebraic geometry, log schemes), 13D03, 14F25. arXiv math.AG, math.AT. Level 4: research.

**Definition.** A derived binomial ring is a homotopy-theoretic version of a commutative ring with operations x ↦ (x choose n). The free coaugmented derived binomial ring B(C) on a coaugmented complex C is the derived binomial ring generated by C. Maps B(C) → D to any derived binomial ring D correspond naturally to coaugmentation-preserving maps from C to D.

**Problem.** Let X be an fs log complex analytic space, and let π map its Kato–Nakayama space, the space of boundary angles, to X. Then Rπ∗ℤ is the free coaugmented derived binomial ring on the two-term exponential complex from 𝒪 to the group completion of the log structure.

**How the definition helps.** Freeness expresses the integral pushforward using one complex of generators (our own explanation). The integral comparison theorem identifies that free object with the Kato–Nakayama cochains and extends Steenbrink’s rational formula.

**Paper or page:** [Derived binomial rings I: integral Betti cohomology of log schemes](https://arxiv.org/abs/2308.01110v1). It says: “This gives an extension of Steenbrink's formula and its generalization by the second author to ℤ-coefficients.”

**Sources:**

- [Dmitry Kubrak, Georgii Shuklin, Alexander Zakharov, Derived binomial rings I: integral Betti cohomology of log schemes, arXiv:2308.01110 (2023)](https://arxiv.org/abs/2308.01110v1)

### Endomorphism algebras of tilting bundles are Calabi–Yau exactly on Calabi–Yau varieties

**Remember:** The bimodule dual must recover the algebra shifted by its dimension.

*True by definition. Confidence: medium.* MSC 14A22 (Noncommutative algebraic geometry), 16E35, 14J32. arXiv math.AG, math.RA. Level 4: research.

**Definition.** An algebra A over a field is d-Calabi–Yau if two conditions hold. First, A is perfect as a module over A ⊗ Aᵒᵖ, that is, as a bimodule. Second, its bimodule dual RHom(A, A ⊗ Aᵒᵖ) is isomorphic to A\[−d\] as a complex of bimodules.

**Problem.** Let X be a smooth connected variety of dimension d, projective over an affine variety, with a tilting generator ℰ. Then End ℰ is Calabi–Yau of dimension d exactly when the canonical sheaf of X is trivial.

**How the definition helps.** Under tilting, A corresponds to the diagonal structure sheaf, and its bimodule dual corresponds to the shifted inverse canonical bundle on the diagonal (our own). Thus the required isomorphism amounts to triviality of the canonical bundle, as in Ginzburg’s Proposition 3.3.1.

**nLab:** [Calabi-Yau algebra](https://ncatlab.org/nlab/show/Calabi-Yau+algebra). It says: “Then End ℰ is a Calabi-Yau algebra of dimension d precisely if X is a Calabi-Yau manifold of dimension d.”

**Sources:**

- [V. Ginzburg, Calabi–Yau algebras, arXiv:math/0612139](https://arxiv.org/abs/math/0612139)

### Every noncommutative projective line is the ordinary projective line

**Remember:** Quantum planes are twists of k\[x,y\], so their projective lines agree.

*True by definition.* MSC 14A22 (Noncommutative algebraic geometry), 16S38. arXiv math.RA, math.AG. Level 4: research.

**Definition.** A noncommutative projective line is the category QGr A of graded A-modules modulo torsion modules, with the image πA of A. Here A is an Artin–Schelter regular algebra of global dimension 2 generated in degree one. Such an algebra is graded and has the homological properties of the polynomial ring k\[x,y\].

**Problem.** Over an algebraically closed field, every noncommutative projective line is equivalent to ℙ¹ with its structure sheaf. This includes the quantum planes k⟨x,y⟩/(xy−qyx) for q ≠ 0 and the Jordan plane k⟨x,y⟩/(xy−yx−x²).

**How the definition helps.** The dimension-two classification identifies each coordinate algebra as a Zhang twist of k\[x,y\] (our own). Twisting preserves the graded module category, torsion modules and the distinguished free module (our own). Serre’s equivalence therefore identifies the quotient pair with sheaves on ℙ¹ and their structure sheaf (our own).

**Paper or page:** [Automorphism groupoids in noncommutative projective geometry](https://arxiv.org/abs/1807.06383). It says: “We analyse this automorphism groupoid, showing that in dimension 1 it is connected, so that every noncommutative ℙ¹ is isomorphic to commutative ℙ¹.”

**Sources:**

- [N. Cooney and J. E. Grabowski, Automorphism groupoids in noncommutative projective geometry, arXiv:1807.06383](https://arxiv.org/abs/1807.06383)
- [J. J. Zhang, Twisted graded algebras and equivalences of graded categories, Proceedings of the London Mathematical Society s3-72 (1996) 281–311](https://doi.org/10.1112/plms/s3-72.2.281)
- [M. Artin and W. F. Schelter, Graded algebras of global dimension 3, Advances in Mathematics 66 (1987) 171–216](https://doi.org/10.1016/0001-8708(87)90034-X)

### Keeping the structure object and shift lets Artin–Zhang recover the graded ring

**Remember:** Remember the structure sheaf and its twists, and the ring comes back.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14A22 (Noncommutative algebraic geometry), 16S38, 16W50. arXiv math.AG, math.RA. Level 4: research.

**Definition.** A projective triple (C,O,s) consists of a k-linear abelian category C, an object O and an autoequivalence s. Its coordinate ring has degree-n piece Hom(O,sⁿO) for n ≥ 0, with multiplication by shifted composition. The main example is (QGr A, πA, shift), where QGr A is graded A-modules modulo torsion modules and πA is the image of A.

**Problem.** For connected noetherian Artin–Schelter regular A of dimension at least two, the coordinate ring of (QGr A, πA, shift) recovers A. If (C,O,s) is ample, C and O are noetherian and each Hom(O,M) is finite over End(O), then C is equivalent to qgr of its coordinate ring, the finitely generated version of QGr.

**How the definition helps.** The triple supplies both the graded pieces and their multiplication (our own). For connected noetherian Artin–Schelter regular A of dimension at least two, the first two local cohomology groups vanish, giving the stated identification (our own). Artin–Zhang reconstruction gives the categorical equivalence (our own).

**Paper or page:** [Automorphism groupoids in noncommutative projective geometry](https://arxiv.org/abs/1807.06383), [Automorphism groupoids in noncommutative projective geometry](https://arxiv.org/abs/1807.06383). It says: “The graded endomorphism algebra of πA in QGr A, GrEnd(πA) = ⨁<sub>n∈ℤ</sub> Hom<sub>QGr A</sub>(πA,(πA)(n)) is isomorphic as graded k-algebras to A.”

**Sources:**

- [M. Artin and J. J. Zhang, Noncommutative projective schemes, Advances in Mathematics 109 (1994) 228–287](https://doi.org/10.1006/aima.1994.1087)
- [N. Cooney and J. E. Grabowski, Automorphism groupoids in noncommutative projective geometry, arXiv:1807.06383](https://arxiv.org/abs/1807.06383)

### Quasi-free algebras have smooth representation schemes in every dimension

**Remember:** Lifting through all nilpotent extensions includes lifting through matrix rings.

*True by definition.* MSC 14A22 (Noncommutative algebraic geometry), 16E40. arXiv math.RA, math.AG. Level 4: research.

**Definition.** An associative algebra A over a field k is quasi-free if every k-algebra map A → E/N lifts to E, for every associative k-algebra E and every nilpotent two-sided ideal N.

**Problem.** If A is finitely generated and quasi-free, then for each n the scheme Repₙ(A) of n-dimensional representations is smooth. This scheme sends a commutative ring C to the algebra maps from A to the matrix ring Mₙ(C).

**How the definition helps.** For every square-zero ideal J of a commutative k-algebra C, reduction of matrices has square-zero kernel Mₙ(J) (our own). Quasi-freeness thus lifts each representation over C/J to one over C (our own). Finite generation makes the representation scheme finite type over k, so the infinitesimal criterion gives smoothness (our own).

**nLab:** [quasi-free algebra](https://ncatlab.org/nlab/show/quasi-free+algebra), [Kontsevich-Rosenberg principle](https://ncatlab.org/nlab/show/Kontsevich-Rosenberg+principle). It says: “However most commutative formally smooth algebras are not formally smooth in the associative noncommutative sense.”

**Wikipedia:** [Quasi-free algebra](https://en.wikipedia.org/wiki/Quasi-free_algebra). It says: “In particular, a polynomial ring over a field is quasi-free if and only if the number of variables is at most one.”

**Sources:**

- [J. Cuntz and D. Quillen, Algebra extensions and nonsingularity, Journal of the American Mathematical Society 8 (1995) 251–289](https://doi.org/10.1090/s0894-0347-1995-1303029-0)
- [M. Kontsevich and A. L. Rosenberg, Noncommutative smooth spaces, The Gelfand Mathematical Seminars 1996–1999, Birkhäuser (2000) 85–108](https://doi.org/10.1007/978-1-4612-1340-6_5)

### Schematic algebras let noncommutative Proj be glued from Ore localizations

**Remember:** Enough Ore localizations give noncommutative charts, and Serre's theorem follows.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14A22 (Noncommutative algebraic geometry), 16S38, 16P40. arXiv math.RA, math.AG. Level 4: research.

**Definition.** A connected graded noetherian algebra R is schematic if finitely many Ore localizations, its noncommutative rings of fractions, cover it as affine charts cover Proj. Precisely, R has finitely many homogeneous left Ore sets that meet R₊, the part of positive degree. Any choice of one element from each set generates a left ideal that contains a power of R₊.

**Problem.** For a schematic algebra R, coherent sheaves on the noncommutative site of its Ore localizations form a category equivalent to Proj R. Here Proj R means finitely generated graded modules modulo torsion modules.

**How the definition helps.** The covering condition detects torsion by simultaneous vanishing on all the charts (our own). The Serre–Artin–Zhang–Verevkin theorem identifies the resulting quotient category with coherent sheaves.

**Paper or page:** [Noncommutative scheme theory and the Serre-Artin-Zhang-Verevkin theorem for semi-graded rings](https://arxiv.org/abs/2301.07815), [Noncommutative scheme theory and the Serre-Artin-Zhang-Verevkin theorem for semi-graded rings](https://arxiv.org/abs/2301.07815). It says: “(Serre-Artin-Zhang-Verevkin theorem). The category of coherent sheaves is equivalent to Proj(R).”

**Sources:**

- [F. Van Oystaeyen and L. Willaert, Grothendieck topology, coherent sheaves and Serre's theorem for schematic algebras, Journal of Pure and Applied Algebra 104 (1995) 109–122](https://doi.org/10.1016/0022-4049(94)00118-3)
- [Noncommutative scheme theory and the Serre-Artin-Zhang-Verevkin theorem for semi-graded rings, arXiv:2301.07815](https://arxiv.org/abs/2301.07815)

### Taking Serre's theorem as the definition of Proj makes truncation harmless

**Remember:** Finite-dimensional differences are torsion, so qgr cannot see them.

*True by definition.* MSC 14A22 (Noncommutative algebraic geometry), 16W50, 14A15. arXiv math.AG, math.RA. Level 4: research.

**Definition.** Let A be a noetherian connected graded algebra over a field k, not necessarily commutative. The category qgr A is the category of finitely generated graded A-modules modulo torsion modules. A module is torsion when each element is killed by the part of A in degrees at least n, for some n.

**Problem.** Two finitely generated graded A-modules that agree in all large degrees become isomorphic in qgr A. In particular, a module M and each truncation M≥n give the same object.

**How the definition helps.** The quotient inverts the inclusion of each high-degree truncation because its cokernel is torsion (our own). Modules with isomorphic high-degree truncations therefore become isomorphic (our own).

**nLab:** [noncommutative algebraic geometry](https://ncatlab.org/nlab/show/noncommutative+algebraic+geometry). It says: “Serre's theorem on Proj of a graded ring is taken as a definition in the noncommutative case: quasicoherent sheaves over a Proj of a graded ring is the category of graded modules modulo the modules of finite length.”

**Paper or page:** [Coherent, Proposition 30.14.4](https://stacks.math.columbia.edu/tag/0BXD). It says: “Set X = Proj(A). The functor M ↦ M̃ induces an equivalence Mod<sup>fg</sup><sub>A</sub>/Mod<sup>fg</sup><sub>A, torsion</sub> ⟶ Coh(𝒪<sub>X</sub>)”

**Sources:**

- [M. Artin and J. J. Zhang, Noncommutative projective schemes, Advances in Mathematics 109 (1994) 228–287](https://doi.org/10.1006/aima.1994.1087)

### Tilting bundles on crepant resolutions give noncommutative crepant resolutions

**Remember:** Read a crepant resolution through a tilting bundle to get a noncommutative one.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14A22 (Noncommutative algebraic geometry), 14E15, 16S38. arXiv math.AG, math.RA. Level 4: research.

**Definition.** Let R be a normal noetherian Gorenstein domain and M a nonzero finitely generated reflexive R-module. The algebra End<sub>R</sub>(M) is a noncommutative crepant resolution of R if it has finite global dimension and is maximal Cohen–Macaulay as an R-module.

**Problem.** Let R be a normal Gorenstein domain, and let Y → Spec R be a projective crepant resolution with a tilting bundle 𝒯. Then End 𝒯 is a noncommutative crepant resolution of R, derived equivalent to Y.

**How the definition helps.** Tilting identifies the derived categories, and smoothness gives finite global dimension (our own). Crepancy and duality give the Cohen–Macaulay condition (our own). The tilting-bundle theorem identifies the algebra with the endomorphisms of the reflexive pushforward.

**Paper or page:** [Mutations of noncommutative crepant resolutions in geometric invariant theory](https://arxiv.org/abs/2310.11057), [Non-commutative crepant resolutions, an overview](https://arxiv.org/abs/2207.09703). It says: “Let R be a normal Gorenstein algebra and f : 𝔜 → Spec R is a stacky crepant resolution. Assume that 𝔜 admits a tilting bundle 𝒯. Then the reflexive R-module f♯𝒯 gives an NCCR of Y”

**Sources:**

- [M. Van den Bergh, Non-commutative crepant resolutions, in The Legacy of Niels Henrik Abel, Springer (2004) 749–770](https://doi.org/10.1007/978-3-642-18908-1_26)

### Twisted homogeneous coordinate rings carry Serre's theorem to an automorphism twist

**Remember:** Twist the multiplication by σ, and Serre's theorem still holds.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14A22 (Noncommutative algebraic geometry), 16S38, 16W50. arXiv math.AG, math.RA. Level 4: research.

**Definition.** For a line bundle L and automorphism σ of a projective k-scheme X, the twisted homogeneous coordinate ring has degree-n piece the sections of Lₙ = L ⊗ σ\*L ⊗ ⋯ ⊗ (σⁿ⁻¹)\*L. A degree-m section a and a degree-n section b multiply to a ⊗ (σᵐ)\*b. L is σ-ample if, for each coherent F and every i &gt; 0, Hⁱ(X, F ⊗ Lₙ) vanishes for all large n.

**Problem.** For σ-ample L, the twisted section ring B is noetherian and qgr B is equivalent to coherent sheaves on X. For a three-dimensional elliptic Sklyanin algebra S, a central element g annihilates the point modules and S/gS is the corresponding twisted section ring.

**How the definition helps.** Twisted multiplication identifies the section spaces as the graded pieces of a ring (our own). Twisted Serre vanishing supplies the hypothesis of Artin–Van den Bergh’s equivalence (our own). The elliptic quotient is the Artin–Tate–Van den Bergh description of the three-dimensional Sklyanin algebra (our own).

**Wikipedia:** [Sklyanin algebra](https://en.wikipedia.org/wiki/Sklyanin_algebra). It says: “then there exists an element g ∈ S which annihilates all point modules i.e. Mg = 0 for all point modules M of S.”

**Paper or page:** [Automorphism groupoids in noncommutative projective geometry](https://arxiv.org/abs/1807.06383). It says: “Let ℒ be an ample line bundle on a projective scheme X. Then Γ̄<sub>h</sub> defines an equivalence of categories between QCoh(X) and QGr B.”

**Sources:**

- [M. Artin and M. Van den Bergh, Twisted homogeneous coordinate rings, Journal of Algebra 133 (1990)](https://doi.org/10.1016/0021-8693(90)90269-t)
- [M. Artin, J. Tate and M. Van den Bergh, Some algebras associated to automorphisms of elliptic curves, The Grothendieck Festschrift, Vol. I, Progress in Mathematics 86 (1990); Birkhäuser reprint 2007](https://doi.org/10.1007/978-0-8176-4574-8_3)

### A quasi-smooth derived structure gives a perfect obstruction theory by definition

**Remember:** Derived structure first; the obstruction theory comes free.

*True by definition.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 14N35, 14D23. arXiv math.AG. Level 4: research.

**Definition.** A derived scheme X is quasi-smooth when its cotangent complex L<sub>X</sub> is locally a two-term complex of vector bundles in degrees −1 and 0. Its classical truncation t₀X is an ordinary scheme with an inclusion j: t₀X → X, which gives a map j\*L<sub>X</sub> → L<sub>t₀X</sub>. A perfect obstruction theory is a map from such a complex to the cotangent complex that is an isomorphism on h⁰ and onto on h⁻¹.

**Problem.** For quasi-smooth X, the map j\*L<sub>X</sub> → L<sub>t₀X</sub> is a perfect obstruction theory on the classical scheme t₀X. So any moduli space that is the truncation of a quasi-smooth derived moduli space gets a virtual class.

**How the definition helps.** The inclusion j is an isomorphism on π₀ of structure sheaves, so its relative cotangent complex lives in degrees −2 and below (our own). Hence the map is an isomorphism on h⁰ and onto on h⁻¹, which is the definition of an obstruction theory (our own). The work moved into constructing the derived moduli space and proving it is quasi-smooth (our own).

**nLab:** [perfect obstruction theory](https://ncatlab.org/nlab/show/perfect+obstruction+theory). It says: “This morphism of quasicoherent sheaves is a perfect obstruction theory.”

**Wikipedia:** [Perfect obstruction theory](https://en.wikipedia.org/wiki/Perfect_obstruction_theory). It says: “a morphism φ: E → 𝐋<sub>X</sub>, where 𝐋<sub>X</sub> is the cotangent complex of X, that induces an isomorphism on h⁰ and an epimorphism on h⁻¹.”

**Sources:**

- [B. Toën, Derived algebraic geometry, EMS Surv. Math. Sci. 1 (2014) 153–240](https://doi.org/10.4171/EMSS/4)

### Affineness of a map of Gestalten can be checked on a cover

**Remember:** Glue the rings by a limit, level by level, and the algebra glues with them.

*True by definition.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 18F20, 14G22. arXiv math.AG, math.CT. Level 4: research.

**Definition.** A map X′ → X of Gestalten is a cover (an effective epimorphism) if X is the colimit of the Čech nerve of the map: X′, the fibre product of X′ with itself over X, and so on. No topology is chosen; this is the tautological topology. A map Y → X is n-affine if Y is given over X by one commutative algebra in the category O(X)<sub>n+1</sub>.

**Problem.** Let X′ → X be a cover. A map f: Y → X is n-affine if and only if its base change to X′ is n-affine; the same holds for n-prim, n-proper, n-suave and n-étale. For example, let X be the closed unit disc of dimension 2 over ℚ<sub>p</sub>, seen as a Gestalt over the solid p-adic numbers, and let U be the part where \|x<sub>1</sub>\| ≥ 1/p or \|x<sub>2</sub>\| ≥ 1/p. Then U is not affinoid, since it has cohomology in degree 1, but as a Gestalt U is 0-affine, given by the nonconnective E<sub>∞</sub>-algebra of its global functions.

**How the definition helps.** A countable colimit of Gestalten is a countable limit of Stefanich rings, and that limit is computed level by level. So the mth category of O(X) is the limit of the mth categories over the Čech nerve, and a compatible family of commutative algebras on the nerve is a commutative algebra in the limit. That is the proof for n-affine; the other cases use that the adjoints commute with base change. For schemes with the fpqc topology, the same statement for affine maps is a theorem of descent theory (our own), and in rigid geometry there is no good notion of affine map at all. In the example, three rational subsets cover X, and U meets each of them in an affinoid set or the empty set. That such classical covers are covers of Gestalten comes from the map from analytic stacks to Gestalten (our own).

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “the properties of morphisms introduced above are local with respect to the tautological topology.”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)

### An exact Liouville form makes shifted cotangent stacks closed by construction

**Remember:** An exact form needs no closing homotopies.

*True by definition. Confidence: medium.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 53D05. arXiv math.AG, math.SG. Level 4: research.

**Definition.** For a derived Artin stack X, the n-shifted cotangent stack T\*\[n\]X is the total space of the cotangent complex shifted by n. It carries a tautological Liouville 1-form λ. An n-shifted symplectic form is a nondegenerate closed 2-form of degree n, where a closed form carries extra data called closing homotopies.

**Problem.** For every derived Artin stack X locally of finite presentation and every integer n, the form dλ makes T\*\[n\]X an n-shifted symplectic stack.

**How the definition helps.** A shifted closed form needs a whole tower of closing homotopies, but an exact form dλ comes with them for free, so closedness holds by construction (our own). The work moves into nondegeneracy, which Calaque proves by comparing the tangent complex of T\*\[n\]X with its shifted dual.

**Wikipedia:** [Glossary of symplectic geometry](https://en.wikipedia.org/wiki/Glossary_of_symplectic_geometry). It says: “A generalization of symplectic structure, defined on derived Artin stacks and characterized by an integer degree”

**Sources:**

- [Damien Calaque, Shifted cotangent stacks are shifted symplectic, Ann. Fac. Sci. Toulouse Math. 28 (2019) 67–90](https://doi.org/10.5802/afst.1593)

### Asking affineness at every level makes the diagonal lower it by exactly one

**Remember:** One step to the diagonal, one level less of affineness.

*Makes the theorem clean to state or prove.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 14A20, 18N65. arXiv math.AG, math.CT. Level 4: research.

**Definition.** A map f: Y → X of Gestalten is n-affine if Y is given over X by one commutative algebra in the category O(X)<sub>n+1</sub>, with all higher levels of O(Y) its iterated module categories. In the literature, 1-affineness (Gaitsgory) is a statement about one level only: sheaves of categories on Y are the modules over the category of quasi-coherent sheaves. The definition for Gestalten asks the same at every higher level.

**Problem.** Let f be a map of Gestalten that is n-proper. Then f is (n+1)-affine if and only if its diagonal is n-affine. For example, over the rational numbers the classifying object Bⁿ⁺¹(ℤ/2) is not n-affine for any n ≥ 0.

**How the definition helps.** With affineness asked at every level, the notion is stable under base change and diagonals, so the statement can be an equivalence and can be used in an induction (our own). One direction is a short lemma: a map that is (n+1)-affine and n-prim and has an (n+1)-affine section is n-affine. The other direction is where the work is; it uses that the map from Y to its (n+1)-affine truncation is surjective. The result extends theorems of Gaitsgory on 1-affineness and results in Stefanich's thesis. The example follows by induction from the fact that B(ℤ/2) is not 0-affine: over ℚ its algebra of functions is just ℚ, as for a point, because 2 is invertible.

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “passing to the diagonal drops the level of affineness by precisely one”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)
- [D. Gaitsgory, Sheaves of categories and the notion of 1-affineness, in Stacks and Categories in Geometry, Topology, and Algebra, Contemporary Mathematics 643 (2015) 127–225](https://doi.org/10.1090/conm/643/12899)

### Asking every diagonal to be prim gives proper maps a cancellation rule

**Remember:** Proper means prim, with the diagonal prim, and its diagonal prim, and so on.

*Rules out counterexamples.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 14A20, 18N65. arXiv math.AG, math.CT. Level 4: research.

**Definition.** A map f: A → B of Stefanich rings is n-prim if pushforward along f is a right adjoint to pullback inside the higher categories of A, from level n+1 on. It is n-proper if f and all its iterated diagonals (the multiplication map from B ⊗<sub>A</sub> B to B, then the diagonal of that map, and so on) are n-prim.

**Problem.** Let f: A → B be n-proper and let g: B → C be any map. Then g is n-proper if and only if the composite A → C is n-proper, and the same holds with n-prim in place of n-proper. Also n-proper maps are stable under base change and under countable colimits. The diagonals are needed: the notes state, without proof, that the de Rham stack of a variety over a field of characteristic 0 is 0-prim over the field, but its diagonal is not 0-prim.

**How the definition helps.** The diagonals are in the definition because the proof needs them. The map g factors as B → B ⊗<sub>A</sub> C → C. The first map is a base change of A → C. The second is a base change of the diagonal of f. So g is prim once the composite and the diagonal of f are prim, and the diagonal of f is prim by definition. Separated morphisms of schemes have the same cancellation rule for the same reason (our own comparison). The work is in the stability of n-prim maps under base change and composition. An n-affine, countably presented map is n-proper, because n-affine maps are stable under diagonals.

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “the notion of n-prim is not stable under passing to diagonals”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)

### Asking every diagonal to be suave keeps étale Stefanich algebras closed under countable limits

**Remember:** Étale means suave, with the diagonal suave, and its diagonal suave, and so on.

*Makes the theorem clean to state or prove.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 18N65, 18B25. arXiv math.AG, math.CT. Level 4: research.

**Definition.** A map of Stefanich rings is n-suave if pullback has a left adjoint inside the higher categories from level n+1 on, with one more adjoint for the coalgebra that results. The map is n-étale if it and all its iterated diagonals are n-suave.

**Problem.** Every countable limit of n-étale algebras over a Stefanich ring A is n-étale over A, and base change commutes with these limits. So the n-étale Gestalten (Stefanich rings with the arrows reversed) over a base are closed under countable gluing; this is the key step in the theorem that they form a countable version of an ∞-topos, a category that behaves like a category of sheaves. Every bi-countably presented fpqc stack is 1-étale, so in practice one fixed small n is enough.

**How the definition helps.** A limit of suave algebras is suave, but a topos also needs fibre products, and the fibre product of two maps involves their diagonals. With the diagonals in the definition, the proof shows two things: every map between n-étale Gestalten over the base is n-suave, and functions on a fibre product are the tensor product of the functions (a Künneth formula). Then the condition on diagonals holds for the limit too. The work is in that proof, which goes by descent from representable objects. Étale maps also have a cancellation rule: if f is n-étale, then g is n-étale if and only if the composite of f and g is n-étale.

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “Any countable limit of n-étale Stefanich A-algebras is itself n-étale over A.”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)

### Asking for the right adjoint inside the next level makes proper base change automatic

**Remember:** An adjunction inside a 2-category survives every 2-functor.

*True by definition.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 18N10, 14F08. arXiv math.AG, math.CT. Level 4: research.

**Definition.** Let f: A → B be a map of Stefanich rings. At each level, pullback is a functor from A<sub>m</sub> to B<sub>m</sub>, and it has a right adjoint, pushforward, as a plain functor. The map f is n-prim if, for all m ≥ n+1, this adjunction exists inside the higher category A<sub>m+1</sub>: the unit map from 1 to the algebra (B/A)<sub>m</sub>, which is a map between two objects of A<sub>m+1</sub>, has a right adjoint there. Then pushforward preserves colimits and is linear over A<sub>m</sub>.

**Problem.** If f: A → B is n-prim and g: A → C is any map of Stefanich rings, then the base change of f along g is n-prim, and pushforward along f commutes with base change along g at all levels m ≥ n. Composites of n-prim maps are n-prim.

**How the definition helps.** An adjunction inside a 2-category is a unit, a counit and two triangle identities, so every functor of 2-categories carries it to an adjunction. Base change along g is such a functor from A<sub>m+1</sub> to C<sub>m+1</sub>. It sends the adjunction for f to the adjunction for the base change of f, and that is the base change formula. In algebraic geometry, base change and the projection formula for pushforward are separate theorems with hypotheses; here their formal part comes with the definition (our own comparison). The work is in the check that the base-changed algebras again form a Stefanich ring, with each level the endomorphisms of the unit of the next. Every n-affine and countably presented map is n-prim.

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “In particular, n-prim maps are stable under base change and composition.”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)

### Blow-ups defined by virtual Cartier divisors commute with every base change

**Remember:** A point of the blow-up is a divisor lying over the centre, and divisors pull back.

*True by definition. Confidence: low.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 14E05. arXiv math.AG. Level 4: research.

**Definition.** Let Z → X be a quasi-smooth closed immersion of derived schemes: locally, Z is the derived zero locus of finitely many functions on X. A virtual Cartier divisor over Z on an X-scheme S is a closed derived subscheme D of S that is locally the derived zero locus of one function, with a map D → Z over X that is surjective on conormal sheaves and for which D and S ×<sub>X</sub> Z have the same underlying classical scheme. The derived blow-up Bl<sub>Z</sub> X is the functor that sends S to the space of these divisors.

**Problem.** The derived blow-up Bl<sub>Z</sub> X is a derived scheme, and it commutes with every base change X′ → X when Z is replaced by the derived fibre product Z ×<sub>X</sub> X′. For a regular closed immersion of ordinary schemes it is the usual blow-up.

**How the definition helps.** A functor defined by data that pull back commutes with base change for free (our own summary of Khan and Rydh). The usual blow-up commutes with flat base change but not with base change in general: base change along Z → X itself gives the empty blow-up of Z along Z, while the derived blow-up gives the exceptional divisor, the projectivized normal bundle of Z (our own example). The work moves into showing that the functor is a derived scheme, and into the comparison with the usual blow-up.

**nLab:** [derived blow-up](https://ncatlab.org/nlab/show/derived+blow-up). It says: “The notion of derived blow up is the generalization to derived algebraic geometry and generally to derived geometry of the notion of blow-up in ordinary algebraic geometry.”

**Sources:**

- [Adeel A. Khan and David Rydh, Virtual Cartier divisors and blow-ups, arXiv:1802.05702 (2018)](https://arxiv.org/abs/1802.05702)

### Cohesive, nilcomplete and integrable functors let Artin’s criterion be stated for E∞-rings

**Remember:** A functor that behaves like a stack on thickenings, towers and completions is a stack.

*Makes the theorem clean to state or prove.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 14D23, 14D15. arXiv math.AG. Level 4: research.

**Definition.** Let X be a functor from connective E∞-rings (commutative ring spectra with no negative homotopy groups) to spaces. It is infinitesimally cohesive when it preserves pullbacks of ring maps that are surjective on π₀ with nilpotent kernel, and nilcomplete when X(A) is the limit of the spaces X(τ<sub>≤n</sub>A). It is integrable when its value on a complete local Noetherian ring is determined by the formal spectrum of that ring.

**Problem.** Let R be a Noetherian E∞-ring whose π₀R is a Grothendieck ring. A functor X from connective R-algebras to spaces is represented by a spectral Deligne–Mumford n-stack locally almost of finite presentation over R exactly when it meets five conditions: it is an étale sheaf; its values on ordinary rings are n-truncated; it is nilcomplete, integrable and infinitesimally cohesive; it has a connective cotangent complex; and it is locally almost of finite presentation over R.

**How the definition helps.** Each condition names, in the language of E∞-rings, a property that every such stack has, so the list can be stated and is necessary (our own). That the list is sufficient is Lurie’s theorem, and that is the real work. Unlike Artin’s classical criterion, no obstruction theory is supplied by hand: its role is played by the cotangent complex, whose existence is one of the conditions and which can be defined because X is a functor on derived rings (our own).

**nLab:** [Artin-Lurie representability theorem](https://ncatlab.org/nlab/show/Artin-Lurie+representability+theorem), [cohesive (∞,1)-presheaf on E-∞ rings](https://ncatlab.org/nlab/show/cohesive+%28%E2%88%9E%2C1%29-presheaf+on+E-%E2%88%9E+rings). It says: “𝓕 is nilcomplete, integrable, and an infinitesimally cohesive (∞,1)-presheaf on E-∞ rings.”

**Sources:**

- [Jacob Lurie, Derived Algebraic Geometry XIV: Representability Theorems (2012 preprint)](https://www.math.ias.edu/~lurie/papers/DAG-XIV.pdf)

### Countably generated linear categories descend along every faithfully flat cover

**Remember:** Put the countability on the categories, and the covers need none.

*Rules out counterexamples.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 14F08, 18F20. arXiv math.AG, math.CT. Level 4: research.

**Definition.** For an E<sub>∞</sub>-ring A let 1Pr<sub>A</sub> be the category of D(A)-linear categories that are ℵ₁-presentable, with the linear functors that preserve colimits and ℵ₁-compact objects, and let (n+1)Pr<sub>A</sub> be the modules over nPr<sub>A</sub>. The usual definition takes all presentable D(A)-linear categories and all colimit-preserving linear functors.

**Problem.** For every n ≥ 0 the functor A ↦ nPr<sub>A</sub> (with 0Pr<sub>A</sub> = D(A)) is a hypersheaf for the fpqc topology: for every faithfully flat hypercover of A, the category nPr<sub>A</sub> is the limit of the categories on the cover. There is no countability condition on the cover. With the usual definition this fails already for n = 1; the notes cite counterexamples of Zelich and of Aoki.

**How the definition helps.** The size condition moves from the covers to the categories. A faithfully flat map is an ℵ₁-filtered colimit of countably presented faithfully flat maps, and in 1Pr such colimits commute with countable limits, so the theorem reduces to covers that are countably presented. For such covers the proof goes by induction on n. For n = 0 it is descent for modules, in a strong form that also gives descent along the exceptional pullback functors (the right adjoints of pushforward). For n ≥ 1 pullback has a linear left adjoint. For n = 1 the strong form for modules finishes the step; for n ≥ 2 a duality argument reduces it to level n − 1. The work is in the case n = 0, which follows arguments of Mathew.

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “we do not need to put it on the fpqc covers”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)
- [A. Mathew, The Galois group of a stable homotopy theory, Advances in Mathematics 291 (2016) 403–541](https://doi.org/10.1016/j.aim.2015.12.017)

### Covers of Gestalten are the descendable maps, by a theorem and not by a choice

**Remember:** A map is a cover when the unit can be built from its pushforward in finitely many steps.

*Makes the theorem clean to state or prove.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 18F10, 55P43. arXiv math.AG, math.AT. Level 4: research.

**Definition.** A map Y → X of Gestalten is surjective if it is an effective epimorphism: X is the colimit of the Čech nerve of the map. A map is 0-prim if pullback has a right adjoint inside the Stefanich ring at every categorical level above 0, and eventually suave if pullback has suitable left adjoints at all levels above some m. A commutative algebra R in a stable category with a tensor product is descendable (Mathew) if the unit object can be built from objects of the form R ⊗ M by finitely many cofibres, shifts and retracts.

**Problem.** Let X be a 0-prim Gestalt whose category O(X)<sub>1</sub> is stable, and let f: Y → X be 0-prim and eventually suave. Then f is surjective if and only if the pushforward of the unit, an algebra in O(X)<sub>1</sub>, is descendable. For example, over a stable base, the closed immersion of affine schemes defined by a nilpotent ideal is a cover of Gestalten, since Mathew showed that it is descendable.

**How the definition helps.** In scheme theory one first chooses which maps are covers, for example the faithfully flat ones, and then proves descent for them. For Gestalten the covers are fixed by the category, so the question of which maps are covers has a theorem as its answer. Mathew showed that descendable maps satisfy descent for modules; the theorem says that, under the conditions above, they are exactly the covers. The work is in a criterion for suave maps: f is surjective if pullback to Y detects isomorphisms, and, one level down, it is enough that the unit is a retract of an object in the image of the exceptional pushforward from Y. That step uses a lemma on retracts in presentable (∞,2)-categories, and a reduction to the case that f is 0-affine.

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “Now we can also relate surjectivity to the notion of descendability of Mathew”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)
- [A. Mathew, The Galois group of a stable homotopy theory, Advances in Mathematics 291 (2016) 403–541](https://doi.org/10.1016/j.aim.2015.12.017)

### Defining complete modules by orthogonality makes completion a left adjoint

**Remember:** Complete means: only the zero map comes in from a local module.

*True by definition. Confidence: medium.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 13B35, 55P60. arXiv math.AG, math.AC. Level 4: research.

**Definition.** Let A be an E∞-ring (a commutative ring spectrum) and I a finitely generated ideal of π₀A. An A-module is I-torsion when each element of its homotopy groups is killed by a power of each element of I, and I-local when it receives only the zero map from every I-torsion module. An A-module N is I-complete when the mapping space Hom<sub>A</sub>(L, N) is contractible for every I-local module L.

**Problem.** The I-complete modules are closed under all limits in the ∞-category of A-modules. Their inclusion has a left adjoint, the I-completion M ↦ M<sup>∧<sub>I</sub></sup>, which preserves exact (cofibre) sequences.

**How the definition helps.** A class of modules cut out by conditions Hom<sub>A</sub>(L, −) ≃ ∗ is closed under limits for free. Because I is generated by finitely many elements x<sub>1</sub>, …, x<sub>k</sub>, a module N is I-complete exactly when Hom<sub>A</sub>(A\[x<sub>i</sub>⁻¹\], N) ≃ ∗ for each i, so the class is cut out by a small set of conditions, and the adjoint functor theorem gives the left adjoint; it preserves cofibre sequences because the class is closed under shifts and fibres (our own). By contrast, the classical completion M ↦ lim M/IⁿM is not exact on all modules. The work moves into Lurie’s comparison theorem: for a finitely generated module over a Noetherian ring, this completion is the classical one.

**nLab:** [completion of a module](https://ncatlab.org/nlab/show/completion+of+a+module). It says: “An ∞-module N over A is 𝔞-complete if for all 𝔞-local ∞-modules L then Hom<sub>A</sub>(L,N) ≃ ∗.”

**Sources:**

- [Jacob Lurie, Derived Algebraic Geometry XII: Proper Morphisms, Completions, and the Grothendieck Existence Theorem (2011 preprint)](https://www.math.ias.edu/~lurie/papers/DAG-XII.pdf)

### Defining Gestalten as the opposite of Stefanich rings removes the choice of a topology

**Remember:** Every Gestalt is affine, and gluing Gestalten is taking a limit of their rings.

*Makes the theorem clean to state or prove.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 18N65, 18F10. arXiv math.AG, math.CT. Level 4: research.

**Definition.** A Stefanich ring is a sequence A = (A<sub>0</sub>, A<sub>1</sub>, A<sub>2</sub>, …) in which A<sub>n</sub> is a symmetric monoidal presentable (∞,n)-category (for n = 0, a commutative monoid in spaces), and A<sub>n</sub> is identified with the endomorphisms of the unit object of A<sub>n+1</sub>; an ordinary ring R gives (R, D(R), …), with D(R) the derived category of R-modules. The category Gest of Gestalten is the opposite of the category StRing of Stefanich rings, and O(X) is the Stefanich ring of a Gestalt X. This copies the definition of affine schemes as the opposite of commutative rings. For schemes one must then choose a Grothendieck topology (Zariski, étale, fpqc and others) and pass to sheaves in order to glue.

**Problem.** For every Stefanich ring A and every n ≥ 0, the opposite of the category of n-étale A-algebras is a countably (∞,1)-topos, a topos in Lurie's sense in which only countable colimits are asked for (Scholze–Stefanich). Here n-étale means that pullback has well-behaved left adjoints at every categorical level above n, for the map and all its iterated diagonals. So Gestalten that are n-étale over a fixed base can be glued along countable diagrams inside the category, gluing commutes with base change, and the covers are the effective epimorphisms of this topos.

**How the definition helps.** The duality between geometry and algebra holds by definition, as it does for affine schemes. The new point is that no colimits need to be added: a countable colimit of Gestalten is a countable limit of Stefanich rings, which exists and is computed level by level. The work is the theorem that such limits of n-étale algebras stay n-étale and commute with base change. For ordinary commutative rings both statements are very false. The notes name ambidexterity, the agreement of left and right adjoints of pullback one categorical level up, as the key phenomenon. Schemes and stacks map to Gestalten by X ↦ (O(X), D(X), …).

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “it is no longer necessary to choose a Grothendieck topology, or pass to sheaves”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)

### Defining n-affine maps as an essential image makes them closed under colimits

**Remember:** An n-affine algebra is one algebra at level n; every higher level is its modules.

*True by definition.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 18N65, 18N70. arXiv math.AG, math.CT. Level 4: research.

**Definition.** Let A be a Stefanich ring. A commutative algebra R in the category A<sub>n+1</sub> gives an A-algebra: at the next level take the image in A<sub>n+2</sub> of the category of R-modules in A<sub>n+1</sub>, then do the same again, and so on. This functor from CAlg(A<sub>n+1</sub>) to Stefanich rings under A is fully faithful and is a left adjoint. An A-algebra B is n-affine if it lies in the essential image; then B is known from one algebra, written (B/A)<sub>n</sub>, in A<sub>n+1</sub>.

**Problem.** The n-affine A-algebras are closed under all small colimits, in particular under tensor products. They are also stable under base change, and for maps f: A → B and g: B → C with f n-affine, g is n-affine if and only if the composite A → C is. So n-affine maps are stable under composition, base change and passage to diagonals. If B is n-affine over A, then for every m ≥ n the category B<sub>m+1</sub> is the category of modules over the algebra (B/A)<sub>m</sub> in A<sub>m+1</sub>.

**How the definition helps.** A left adjoint preserves colimits, so the image of a colimit of algebras in A<sub>n+1</sub> is the colimit of the images; the notes call this step clear. Base change follows from a commutative square of such functors. The work is in the proof that the functor is fully faithful (Proposition 6.2). That proof uses that A<sub>n</sub> is the endomorphisms of the unit of A<sub>n+1</sub>, and that a functor of 2-categories keeps adjunctions. The statement about B<sub>m+1</sub> also uses that module categories over countably presented algebras are dualizable. Over the Stefanich ring of a commutative ring k, a 0-affine algebra is a commutative algebra in the derived category D(k), so the notion extends affine morphisms of schemes (our own).

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “In particular, n-affine maps are stable under composition, base change, and passage to diagonals.”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)

### Defining quasi-coherent sheaves as a limit of module categories makes pullback automatic

**Remember:** A sheaf on X is a compatible family of modules, one for each affine over X.

*True by definition. Confidence: medium.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 14F08, 18F20. arXiv math.AG, math.CT. Level 4: research.

**Definition.** For a derived stack X, written as a colimit of affine derived schemes Spec A that map to it, the ∞-category QC(X) of quasi-coherent sheaves is the limit of the ∞-categories Mod<sub>A</sub> of A-modules. So a quasi-coherent sheaf is a module M<sub>A</sub> for each map Spec A → X, with compatible equivalences M<sub>A</sub> ⊗<sub>A</sub> B ≃ M<sub>B</sub>. The older definition uses sheaves of modules on a site that are locally presented by free modules.

**Problem.** Every map f: X → Y of derived stacks has a pullback functor f<sup>\*</sup>: QC(Y) → QC(X) that preserves colimits and tensor products, and (g∘f)<sup>\*</sup> ≃ f<sup>\*g^\*</sup>. The ∞-category QC(X) is stable and has all colimits.

**How the definition helps.** A map f turns each affine over X into an affine over Y, so f<sup>\*</sup> only restricts the family of modules; and a limit of stable ∞-categories with colimits, along functors that preserve colimits, is again one (our own). The work moves into two places. One is descent for modules, which shows that for a scheme this limit is the usual derived category of quasi-coherent sheaves. The other is the pushforward f\_\*, which exists as an adjoint but behaves well only under conditions on f.

**nLab:** [geometric infinity-function theory](https://ncatlab.org/nlab/show/geometric+infinity-function+theory), [perfect infinity-stack](https://ncatlab.org/nlab/show/perfect+infinity-stack). It says: “where QC(U) for an affine stack U = Spec A is simply defined as Mod<sub>A</sub>.”

**Sources:**

- [David Ben-Zvi, John Francis and David Nadler, Integral transforms and Drinfeld centers in derived algebraic geometry, Journal of the American Mathematical Society 23 (2010) 909–966](https://doi.org/10.1090/S0894-0347-10-00669-7)

### Derived Azumaya algebras realize the whole bigger Brauer group

**Remember:** A derived Azumaya algebra has a module category invertible under tensor product.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 16H05. arXiv math.AG, math.RA. Level 4: research.

**Definition.** A derived Azumaya algebra over a connective E∞ ring R is an R-algebra A whose module ∞-category is invertible under the tensor product of R-linear ∞-categories. Such algebras modulo Morita equivalence form the derived Brauer group.

**Problem.** For a quasi-compact, quasi-separated scheme X, every class in étale H²(X, 𝔾ₘ) is represented by a derived Azumaya algebra, including the non-torsion classes (Toën). Classical Azumaya algebras give at most the torsion part.

**How the definition helps.** Invertibility under tensor product gives a Brauer group of derived Morita classes (our own). Toën’s derived representability theorem realizes each étale H² class on a quasi-compact, quasi-separated scheme in that group (our own). Classical Azumaya classes are torsion (our own).

**nLab:** [Brauer group](https://ncatlab.org/nlab/show/Brauer+group), [Azumaya algebra](https://ncatlab.org/nlab/show/Azumaya+algebra). It says: “as the "actual" Brauer group. This has been called the "bigger Brauer group”

**Sources:**

- [Benjamin Antieau, David Gepner, Brauer groups and étale cohomology in derived algebraic geometry, Geom. Topol. 18 (2014) 1149–1244, arXiv:1210.0290](https://arxiv.org/abs/1210.0290)
- [Bertrand Toën, Derived Azumaya algebras and generators for twisted derived categories, Invent. Math. 189 (2012) 581–652, arXiv:1002.2599](https://arxiv.org/abs/1002.2599)

### Derived completion lets Beauville–Laszlo gluing work for every module

**Remember:** A module is its part away from f, glued to its completion along f.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 13B35, 14D15. arXiv math.AG, math.AC. Level 4: research.

**Definition.** For a commutative ring A and an element f, the derived f-completion of a complex M of A-modules is the limit, formed in the derived category, of the cones of the maps fⁿ: M → M. Write Â for the derived completion of A; it is a derived ring, which can have homology in positive degrees. The classical completion is the limit of the quotient modules M/fⁿM.

**Problem.** For every commutative ring A and every element f, the derived ∞-category of A is equivalent to the ∞-category of triples: a complex over A\[1/f\], a complex over the derived completion Â, and an isomorphism between them over Â\[1/f\]. The classical Beauville–Laszlo theorem needs f to be a non-zero-divisor and covers only modules with no f-torsion.

**How the definition helps.** The derived completion has the property that A → Â becomes an isomorphism after the derived quotient by f. So for every complex M, the maps M → M\[1/f\] and M ⊗<sub>A</sub> Â → (M ⊗<sub>A</sub> Â)\[1/f\] have the same fibre, the derived f-power torsion of M, and M is the pullback of M\[1/f\] and M ⊗<sub>A</sub> Â over (M ⊗<sub>A</sub> Â)\[1/f\] (our own). The same fibre computation shows that every triple glues to a complex over A, so no torsion condition is needed (our own). Bhatt proves the equivalence; the remaining work is to see that Â is the classical completion when the f-power torsion of A is bounded, for example when f is a non-zero-divisor.

**Wikipedia:** [Beauville–Laszlo theorem](https://en.wikipedia.org/wiki/Beauville%E2%80%93Laszlo_theorem). It says: “The technical condition that G has no f-torsion is referred to by the authors as "f-regularity".”

**Sources:**

- [Bhargav Bhatt, Algebraization and Tannaka duality, Cambridge Journal of Mathematics 4 (2016) 403–461](https://doi.org/10.4310/CJM.2016.v4.n4.a1)
- [Jacob Lurie, Spectral Algebraic Geometry (2018 preprint)](https://www.math.ias.edu/~lurie/papers/SAG-rootfile.pdf)

### Derived fibre products make base change hold without flatness

**Remember:** Keep the higher Tor groups in the fibre product, and base change always holds.

*True by definition.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 14F08. arXiv math.AG. Level 4: research.

**Definition.** The derived fibre product of affine schemes Spec A and Spec B′ over Spec B is the spectrum of the derived tensor product A ⊗<sup>L<sub>B</sub></sup> B′, a ring up to homotopy whose homotopy groups are the groups Tor<sub>i</sub><sup>B</sup>(A, B′). Derived schemes are glued from such spectra. The ordinary fibre product keeps only Tor₀.

**Problem.** Let f: X → S and g: S′ → S be maps of quasi-compact, quasi-separated derived schemes, and let f′: X′ → S′ and g′: X′ → X be the projections from the derived fibre product. Then g<sup>\*f\_\*</sup> ≅ f′\_\*g′<sup>\*</sup> on quasi-coherent sheaves, with derived pullback and pushforward and with no flatness assumption.

**How the definition helps.** For affine schemes both sides send an A-module M to M ⊗<sub>B</sub> B′, because M ⊗<sub>A</sub> (A ⊗<sub>B</sub> B′) ≅ M ⊗<sub>B</sub> B′ by associativity of the derived tensor product. The work moves into reducing to this case with finite affine covers, which is where quasi-compact and quasi-separated are used. With the ordinary fibre product the formula fails unless the higher Tor groups vanish, as they do when g is flat.

**Wikipedia:** [Base change theorems](https://en.wikipedia.org/wiki/Base_change_theorems). It says: “Derived algebraic geometry provides a means to drop the flatness assumption, provided that the pullback X' is replaced by the homotopy pullback.”

**Sources:**

- [David Ben-Zvi, John Francis and David Nadler, Integral transforms and Drinfeld centers in derived algebraic geometry, Journal of the American Mathematical Society 23 (2010) 909–966](https://doi.org/10.1090/S0894-0347-10-00669-7)

### Derived intersections give the right intersection count without transversality

**Remember:** Intersect with Tor, not with the tensor product, and the count comes out right.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 14C17. arXiv math.AG. Level 4: research.

**Definition.** In derived geometry, two subschemes intersect in their derived fibre product, whose functions are the derived tensor product of their structure sheaves. Its homotopy groups are the Tor groups, so the higher Tor terms that correct the naive count are built in.

**Problem.** Let complementary-dimensional subvarieties of a smooth complex projective variety meet in finitely many points. The sum of their local alternating Tor lengths equals the degree of the product of their cohomology classes.

**How the definition helps.** The derived tensor product has the local Tor modules as its homotopy groups (our own). Its Euler characteristic is therefore the alternating length in Serre’s intersection formula (our own). Compatibility of the cycle class map with products identifies the resulting degree with the cohomological degree (our own).

**nLab:** [intersection theory](https://ncatlab.org/nlab/show/intersection+theory), [derived algebraic geometry](https://ncatlab.org/nlab/show/derived+algebraic+geometry), [derived stack](https://ncatlab.org/nlab/show/derived+stack). It says: “the cup product of two virtual fundamental classes of mid-dimensional subspaces equals the fundamental class of their derived intersection”

**Sources:**

- [Jacob Lurie, Derived Algebraic Geometry V: Structured Spaces, arXiv:0905.0459](https://arxiv.org/abs/0905.0459)

### Flatness defined on homotopy groups makes base change of E∞-modules computable

**Remember:** Flat means the higher homotopy groups are the ones of A, base-changed from π₀.

*True by definition. Confidence: medium.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 55P43. arXiv math.AG, math.AT. Level 4: research.

**Definition.** Let A be an E∞-ring, that is, a ring spectrum that is commutative up to all higher homotopies. An A-module M is flat when π₀M is a flat module over the ordinary ring π₀A and each natural map πₙA ⊗<sub>π₀A</sub> π₀M → πₙM is an isomorphism. The classical test, that tensoring with M is exact, says nothing here, because every functor N ↦ N ⊗<sub>A</sub> M preserves cofibre sequences.

**Problem.** If M is a flat A-module, then πₙ(N ⊗<sub>A</sub> M) ≅ πₙN ⊗<sub>π₀A</sub> π₀M for every A-module N and every n.

**How the definition helps.** The definition says that π\_\*M ≅ π\_\*A ⊗<sub>π₀A</sub> π₀M, which is a flat module over the graded ring π\_\*A. So the Tor spectral sequence, which starts from the Tor groups over π\_\*A of π\_\*N and π\_\*M and converges to π\_\*(N ⊗<sub>A</sub> M), has only its bottom row, and that row is the formula (our own). The work moves into building the Tor spectral sequence and proving that it converges.

**nLab:** [flat morphism in derived geometry](https://ncatlab.org/nlab/show/flat+morphism+in+derived+geometry). It says: “For each n, the induced map πₙA ⊗<sub>π₀A</sub> π₀M → πₙM is an isomorphism.”

**Sources:**

- [Jacob Lurie, Higher Algebra (2017 preprint)](https://www.math.ias.edu/~lurie/papers/HA.pdf)

### Flatness on homotopy groups reduces descent for E∞-rings to the classical Amitsur complex

**Remember:** Flatness turns the cobar complex of ring spectra into Amitsur’s complex, one homotopy group at a time.

*True by definition. Confidence: medium.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 55P43, 13B40. arXiv math.AG, math.AT. Level 4: research.

**Definition.** A map A → B of E∞-rings (commutative ring spectra) is faithfully flat when π₀A → π₀B is faithfully flat and each map πₙA ⊗<sub>π₀A</sub> π₀B → πₙB is an isomorphism. Its Amitsur complex is the cosimplicial E∞-ring B, B ⊗<sub>A</sub> B, B ⊗<sub>A</sub> B ⊗<sub>A</sub> B, and so on.

**Problem.** If A → B is a faithfully flat map of E∞-rings, then every A-module M is the limit (totalization) of the cosimplicial module M ⊗<sub>A</sub> B, M ⊗<sub>A</sub> B ⊗<sub>A</sub> B, and so on. In particular A is the limit of the Amitsur complex of B.

**How the definition helps.** By flatness, the t-th homotopy groups of the cosimplicial module form the classical Amitsur complex of π₀A → π₀B with coefficients in πₜM (our own). Grothendieck’s theorem says that this complex is exact for a faithfully flat ring map, so the spectral sequence of the cosimplicial module has only one column and gives π\_\*M. The work moves into that classical theorem.

**Wikipedia:** [Amitsur complex](https://en.wikipedia.org/wiki/Amitsur_complex). It says: “When the homomorphism is faithfully flat, the Amitsur complex is exact (thus determining a resolution), which is the basis of the theory of faithfully flat descent.”

**Sources:**

- [Jacob Lurie, Spectral Algebraic Geometry (2018 preprint)](https://www.math.ias.edu/~lurie/papers/SAG-rootfile.pdf)

### From sheaves of categories upward, the Künneth formula holds for all countably glued stacks

**Remember:** One level up all maps are étale; two levels up all maps are proper.

*Makes the theorem clean to state or prove.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 14F08, 14A20. arXiv math.AG, math.CT. Level 4: research.

**Definition.** For a commutative ring A let D(A) be its derived category, let 1Pr<sub>A</sub> be the category of D(A)-linear presentable categories, and let (n+1)Pr<sub>A</sub> be the modules over nPr<sub>A</sub>. These satisfy descent for faithfully flat covers. So for a stack X one defines nPr<sub>X</sub> as the limit over the affine schemes that map to X; 1Pr<sub>X</sub> is the category of sheaves of categories on X. The string (O(X), D(X), 1Pr<sub>X</sub>, 2Pr<sub>X</sub>, …) is the Stefanich ring of X.

**Problem.** Let Y → X ← Y′ be maps of fpqc stacks that are countable colimits of affine schemes. For n ≥ 2 the tensor product of (n−1)Pr<sub>Y</sub> and (n−1)Pr<sub>Y′</sub> over nPr<sub>X</sub> is (n−1)Pr of the fibre product Y ×<sub>X</sub> Y′. So the functor from such stacks to Gestalten (Stefanich rings with the arrows reversed) preserves fibre products and countable colimits. The notes point out that the same formula for D, or for functions, needs strong assumptions on Y and Y′.

**How the definition helps.** The reason is a gain of adjoints with the level. For a bi-countably presented map f (over each affine scheme, a countable colimit of countably presented affine schemes), pullback on nPr has a linear left adjoint when n ≥ 1, and when n ≥ 2 this left adjoint is also the right adjoint (Theorem 5.2). A pushforward that is linear and commutes with base change gives the Künneth formula by the formal argument of six-functor formalisms. General maps of countable colimits of affines are approximated by bi-countably presented ones, and the properties pass to the limit (Corollary 5.4). The work is in the affine case and in the descent theorem, which rests on arguments of Mathew. The slogan is that everything becomes affine after enough categorification. It is not literally true: the stack BⁿG<sub>m</sub> is n-affine and not (n−1)-affine.

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “Thus, for n ≥ 1 “all maps are étale”, while for n ≥ 2 “all maps are proper”.”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)
- [D. Gaitsgory, Sheaves of categories and the notion of 1-affineness, in Stacks and Categories in Geometry, Topology, and Algebra, Contemporary Mathematics 643 (2015) 127–225](https://doi.org/10.1090/conm/643/12899)

### Hochschild homology is functions on the derived self-intersection of the diagonal

**Remember:** Intersect the diagonal with itself using the derived fibre product.

*True by definition. Confidence: medium.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 13D03. arXiv math.AG, math.KT. Level 4: research.

**Definition.** For affine X over a field k, its derived loop space is the derived self-intersection of the diagonal X → X ×ₖ X.

**Problem.** For X = Spec A over a field k, the functions on its derived loop space give the Hochschild chains of A over k.

**How the definition helps.** Affine derived fibre products give derived tensor products of coordinate rings (our own). For X = Spec A, both diagonal maps correspond to multiplication A ⊗ₖ A → A. Their derived tensor product is the Hochschild chain complex of A over k.

**nLab:** [derived geometry](https://ncatlab.org/nlab/show/derived+geometry), [derived loop space](https://ncatlab.org/nlab/show/derived+loop+space). It says: “To some extent this is just the tautological dual reformulation of Hochschild homology as the (∞,1)-categorical (derived) tensor product”

**Sources:**

- [Bertrand Toën, Gabriele Vezzosi, S¹-equivariant simplicial algebras and de Rham theory, 2009, arXiv:0904.3256](https://arxiv.org/abs/0904.3256)
- [David Ben-Zvi, David Nadler, Loop spaces and connections, Journal of Topology 5 (2012), arXiv:1002.3636](https://arxiv.org/abs/1002.3636)

### In Gestalten the de Rham stack is the 0-truncation of the variety

**Remember:** Nilpotent directions are homotopy, and truncation removes them.

*Makes the theorem clean to state or prove.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 14F40, 14F10. arXiv math.AG. Level 4: research.

**Definition.** Let X be a variety over a field k of characteristic 0. Its de Rham stack X<sub>dR</sub> is the stack made from the functor that sends a k-algebra R to X(R<sub>red</sub>), where R<sub>red</sub> is R modulo its nilpotent elements; quasi-coherent sheaves on X<sub>dR</sub> are D-modules on X. In an (∞,1)-topos every object X has a 0-truncation π<sub>0</sub> X, the universal map from X to an object with no higher homotopy. Here X is regarded as a Gestalt over the Gestalt of the derived category D(k).

**Problem.** The map X → X<sub>dR</sub> identifies X<sub>dR</sub> with the 0-truncation π<sub>0</sub> X in Gestalten.

**How the definition helps.** In Gestalten a closed immersion defined by a nilpotent ideal is a cover, because Mathew showed that it is descendable, and descendable maps are covers. So X → X<sub>dR</sub> is surjective: every point of X<sub>dR</sub> lifts to X after such a cover. In the same way X maps onto the formal completion of the diagonal in X × X. That completion is a sub-Gestalt of X × X, so the 0-truncation of X is the quotient of X by it, and this quotient is X<sub>dR</sub>. With the fpqc topology on schemes, a nilpotent immersion is not a cover, so the de Rham stack is a separate construction there (our own). The work is in the descendability of nilpotent immersions and in the theorem that descendable maps are covers of Gestalten.

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “identifies X<sub>dR</sub> as the 0-truncation X<sub>dR</sub> = π<sub>0</sub> X in Gestalten”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)
- [A. Mathew, The Galois group of a stable homotopy theory, Advances in Mathematics 291 (2016) 403–541](https://doi.org/10.1016/j.aim.2015.12.017)

### In K-theory, the virtual class is the class of the structure sheaf

**Remember:** The virtual class of a derived scheme is the derived scheme itself.

*True by definition. Confidence: medium.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 19E08, 14C35. arXiv math.AG, math.KT. Level 4: research.

**Definition.** Let X be a derived scheme with underlying ordinary scheme t₀X, and let G₀ be the Grothendieck group of coherent sheaves. Pushforward gives an isomorphism G₀(t₀X) ≅ G₀(X), called dévissage. The K-theoretic virtual class of X is the class in G₀(t₀X) that maps to \[𝒪<sub>X</sub>\].

**Problem.** If the homotopy sheaves πᵢ𝒪<sub>X</sub> are coherent and vanish for large i, exactly one class in G₀(t₀X) maps to \[𝒪<sub>X</sub>\]. It equals ∑ᵢ (−1)ⁱ\[πᵢ𝒪<sub>X</sub>\].

**How the definition helps.** Dévissage gives uniqueness, and the finite Postnikov filtration gives the formula (our own). Each layer is the corresponding homotopy sheaf shifted by its index, producing the alternating signs (our own).

**nLab:** [virtual fundamental class](https://ncatlab.org/nlab/show/virtual+fundamental+class). It says: “In our hearts we all know that the fundamental class should be something tautological”

**Sources:**

- [Bertrand Toën, Derived algebraic geometry, EMS Surveys in Mathematical Sciences 1 (2014) 153–240, arXiv:1401.1044](https://arxiv.org/abs/1401.1044)
- [Bertrand Toën, Higher and derived stacks: a global overview, arXiv:math/0604504](https://arxiv.org/abs/math/0604504)

### Infinitesimal cohesion makes the tangent spaces of a moduli functor a spectrum

**Remember:** Cohesion turns each thickened point into the loop space of a thicker one.

*True by definition. Confidence: medium.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 14D15, 14B10. arXiv math.AG, math.AT. Level 4: research.

**Definition.** A functor X from connective E∞-rings (commutative ring spectra with no negative homotopy groups) to spaces is infinitesimally cohesive when it preserves pullback squares of rings in which the maps are surjective on π₀ with nilpotent kernel. For a point x of X over a field k, let Tₙ be the space of lifts of x to the trivial square-zero extension k ⊕ Σⁿk.

**Problem.** If X is infinitesimally cohesive, then Tₙ ≃ ΩTₙ₊₁ for every n ≥ 0. So the spaces Tₙ form a spectrum, the tangent complex of X at x.

**How the definition helps.** The ring k ⊕ Σⁿk is the pullback of two copies of the zero section k → k ⊕ Σⁿ⁺¹k, and this section is an isomorphism on π₀, so cohesion applies and gives Tₙ ≃ ΩTₙ₊₁ (our own). This replaces Schlessinger’s conditions, which make the classical tangent space a vector space. The work moves into checking cohesion for each moduli problem. It also moves into Lurie’s theorem that, in characteristic zero, the shifted tangent complex is a Lie algebra that determines X near x.

**nLab:** [cohesive (∞,1)-presheaf on E-∞ rings](https://ncatlab.org/nlab/show/cohesive+%28%E2%88%9E%2C1%29-presheaf+on+E-%E2%88%9E+rings). It says: “If at least those fiber products whose kernels are nilpotent ideals are preserved, then X is called infinitesimally cohesive.”

**Sources:**

- [Jacob Lurie, Derived Algebraic Geometry XIV: Representability Theorems (2012 preprint)](https://www.math.ias.edu/~lurie/papers/DAG-XIV.pdf)

### Keeping every categorical level tells B²G<sub>m</sub> apart from a point

**Remember:** A stack that hides at level n shows itself at level n+1.

*Rules out counterexamples. Confidence: medium.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 14A20, 14D23. arXiv math.AG, math.CT. Level 4: research.

**Definition.** The Stefanich ring of a stack X is the whole string (O(X), D(X), 1Pr<sub>X</sub>, 2Pr<sub>X</sub>, …): functions, quasi-coherent sheaves, sheaves of categories, sheaves of 2-categories, and so on. Earlier proposals for geometry built on categories keep one level only, usually D(X) with its tensor product.

**Problem.** A map between countably presented presheaves on analytic rings becomes an isomorphism of analytic stacks if and only if it gives an isomorphism of Stefanich rings; the notes state this as a Fact. No fixed level is enough. Over a field k, with the étale topology, pullback along the map from B²G<sub>m</sub> to a point is an equivalence on quasi-coherent sheaves, and pullback along the map from B³G<sub>m</sub> to a point is an equivalence on sheaves of categories.

**How the definition helps.** The stack BⁿG<sub>m</sub> carries a canonical invertible sheaf of linear (∞,n−1)-categories, the analogue of the tautological line bundle on BG<sub>m</sub>. It is an object of (n−1)Pr<sub>X</sub>, and the notes show for n = 2 and 3 that the levels below do not see BⁿG<sub>m</sub>. So any fixed finite number of levels misses some stack, and the definition must keep them all. With all levels kept, the passage from geometry to algebra loses no isomorphisms; the notes state this as a Fact and do not prove it there. The stack B²G<sub>m</sub> occurs in practice: a map from a scheme X to it is a class in H²(X, G<sub>m</sub>), which for regular X is a Brauer class.

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “the only possibility to reflect all geometric objects in terms of (higher) algebra”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)

### Keeping the tensor product lets perfect complexes recover the scheme

**Remember:** A prime tensor ideal contains a product only if it contains a factor.

*Rules out counterexamples.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 14F08, 18G80. arXiv math.AG, math.CT. Level 4: research.

**Definition.** The points of the Balmer spectrum of perfect complexes are the prime tensor ideals, the proper thick tensor ideals P such that a ⊗ b ∈ P forces a ∈ P or b ∈ P. Its closed sets are generated by the supports {P : a ∉ P} of perfect complexes a.

**Problem.** For a noetherian scheme X, the Balmer spectrum of the perfect complexes on X is homeomorphic to X. With its natural structure sheaf it is isomorphic to X as a scheme.

**How the definition helps.** Thomason’s classification of thick tensor ideals by supports makes the prime ones the points of X, and Balmer recovers the structure sheaf from localized categories (our own). Without the tensor product this fails: Mukai’s equivalence identifies the derived categories of an abelian variety and its dual, which need not be isomorphic (our own).

**nLab:** [spectrum of a tensor triangulated category](https://ncatlab.org/nlab/show/spectrum+of+a+tensor+triangulated+category). It says: “If one restricts to perfect complexes then often the variety may be reconstructed from the spectrum of its category of coherent sheaves.”

**Sources:**

- [Paul Balmer, Presheaves of triangulated categories and reconstruction of schemes, Math. Ann. 324 (2002) 557–580](https://doi.org/10.1007/s00208-002-0353-1)
- [Shigeru Mukai, Duality between D(X) and D(X̂) with its application to Picard sheaves, Nagoya Math. J. 81 (1981) 153–175](https://doi.org/10.1017/s002776300001922x)
- [Alexei Bondal and Dmitri Orlov, Reconstruction of a variety from the derived category and groups of autoequivalences, Compositio Math. 125 (2001) 327–344](https://doi.org/10.1023/A:1002470302976)

### Left-exact functors give rings for free, and covers make them local

**Remember:** Left exactness makes the values rings; preserving covers makes them local.

*True by definition. Confidence: medium.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 18N60, 14A15. arXiv math.AG, math.CT. Level 4: research.

**Definition.** A Zariski structure on X is a finite-limit-preserving functor from the opposite category of finitely presented commutative rings to sheaves of sets on X. For every finite family generating the unit ideal, the basic opens must map to a jointly surjective family, so locally one element is invertible.

**Problem.** For the Zariski geometry of commutative rings, finite-limit-preserving functors to sheaves of sets on X correspond to sheaves of rings. Imposing the covering condition gives exactly those ring sheaves whose stalks are local rings.

**How the definition helps.** Finite-limit preservation gives a sheaf of rings. Joint surjectivity means that whenever finitely many elements generate the unit ideal in a stalk, one is invertible (our own). The empty cover of the zero ring excludes zero stalks, completing the local ring criterion (our own).

**nLab:** [structured (infinity,1)-topos](https://ncatlab.org/nlab/show/structured+%28infinity%2C1%29-topos). It says: “Since rings can be identified with left-exact functors (Ringᶠⁱⁿ)ᵒᵖ → Set, we don't need to impose any admissibility structure in order to recover the notion of a sheaf of rings, since left-exactness is part of the definition of a "structure sheaf.”

**Sources:**

- [Jacob Lurie, Derived Algebraic Geometry V: Structured Spaces, 2009, arXiv:0905.0459](https://arxiv.org/abs/0905.0459)

### On Gestalten, a line bundle with trivial swap is locally trivial

**Remember:** Even shifts of the unit are trivial on a periodic cover; only the sign of the swap survives.

*Makes the theorem clean to state or prove.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 14C22, 55P43. arXiv math.AG, math.AT. Level 4: research.

**Definition.** Work over the Gestalt of the derived category D(ℚ). The Picard object Pic sends a Gestalt Y to the space of invertible objects of the level-one category of O(Y), the “line bundles” on Y. For a line bundle L, the exchange of the two factors of L ⊗ L is an automorphism of square 1; this gives a map from Pic to μ<sub>2</sub>, the group of square roots of 1.

**Problem.** The maps from the classifying object of G<sub>m</sub> to Pic and from Pic to μ<sub>2</sub> form a fibre sequence of sheaves of spectra on Gestalten over D(ℚ). So a line bundle whose swap is the identity is trivial on a cover. For example, the shifted complex ℚ\[2n\] is a locally trivial line bundle, and ℚ\[1\] is not.

**How the definition helps.** Let L have trivial swap. Then the symmetric groups act trivially on the tensor powers of L, so the sum B of all tensor powers of L, positive and negative, is a commutative algebra, and L becomes trivial over B. The map from the Gestalt of B to the base is a cover because the unit splits off B. In scheme theory this cover is not available: for the Zariski or fpqc topology on Spec ℚ, the complex ℚ\[2\] is an invertible object that no cover makes trivial (our own). The covers of Gestalten are fixed by the category, and they include this periodic algebra. The work is in the criterion that a split unit gives a cover, and in the vanishing of the symmetric group actions, which uses that the base is rational.

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “However, the proof shows that for even n, these classes are locally trivial in Gestalten.”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)

### Open and closed immersions of Gestalten are coidempotent coalgebras and idempotent algebras

**Remember:** A closed piece is an algebra with A ⊗ A = A; the open complement is what is left of the unit.

*Makes the theorem clean to state or prove.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 18M05, 18N65. arXiv math.AG, math.CT. Level 4: research.

**Definition.** A map Y → X of Gestalten is an injection if its diagonal Y → Y ×<sub>X</sub> Y is an isomorphism. An open immersion is a 0-étale injection, and a closed immersion is a 0-proper injection; 0-étale and 0-proper ask that pullback has suitable left or right adjoints at every categorical level, for the map and all its diagonals. An idempotent algebra in a category with a tensor product is a commutative algebra A whose multiplication A ⊗ A → A is an isomorphism, and a coidempotent coalgebra C is one whose comultiplication C → C ⊗ C is an isomorphism.

**Problem.** The n-proper injections into a Gestalt X correspond exactly to the idempotent algebras in the category O(X)<sub>n+1</sub>, and the n-étale injections correspond exactly to the coidempotent coalgebras. Let C be the coalgebra of an n-étale injection Y → X, and suppose that n ≥ 1 or that O(X)<sub>1</sub> has a zero object. Then the cofibre A of C → 1 is an idempotent algebra, and its Gestalt is the complement of Y in X: the maps S → X with S ×<sub>X</sub> Y empty.

**How the definition helps.** For an injection the diagonal is an isomorphism, so the conditions on diagonals hold automatically: n-étale is the same as n-suave, and n-proper is the same as n-prim and as n-affine. The tensor square of the algebra of Y over X describes Y ×<sub>X</sub> Y, which is Y, so the algebra is idempotent; the same argument works for the coalgebra. For the complement, A ⊗ C = 0, so a map S → X factors through the Gestalt of A exactly when C vanishes on S, that is, when S misses Y. The work is in the converse: every coidempotent coalgebra comes from an injection. For schemes, open subsets come from a topology on a set of points; here they are described by algebra alone (our own).

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “An open immersion of Gestalten is a 0-étale injection.”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)

### Over an E∞-ring, the monoid ring on ℕ is a flat polynomial ring and the free algebra is not

**Remember:** The free algebra on one generator carries all the symmetric groups; the monoid ℕ carries none.

*Rules out counterexamples. Confidence: medium.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 55P43, 55S12. arXiv math.AG, math.AT. Level 4: research.

**Definition.** Over an E∞-ring R (a commutative ring spectrum) there are two polynomial rings in one variable. The free E∞-algebra R{x} = Sym<sub>R</sub>(R) is the sum over n of the homotopy orbits R ∧ (BΣₙ)₊ of the symmetric groups. The monoid algebra R\[x\] = R ∧ Σ<sup>∞</sup>ℕ₊ is a sum of copies of R, one for each power of x.

**Problem.** The ring R\[x\] is flat over R, with π\_\*(R\[x\]) ≅ (π\_\*R)\[x\], and it agrees with R{x} when R is a ℚ-algebra. The free algebra R{x} is not flat in general: for R = 𝔽<sub>p</sub> its homotopy groups are the mod p homology groups of all the symmetric groups.

**How the definition helps.** A sum of copies of R is flat, and its homotopy groups are a sum of copies of π\_\*R (our own). The homotopy groups of 𝔽<sub>p</sub>{x} contain the mod p homology of the symmetric groups, which is not zero in positive degrees, so they are not base-changed from π₀ (our own). The work moves into mapping properties: a map R{x} → B is just a point of the underlying space of B, but a map R\[x\] → B is a map of E∞-monoids from ℕ to B under multiplication, which is harder to describe (our own).

**nLab:** [spectral symmetric algebra](https://ncatlab.org/nlab/show/spectral+symmetric+algebra), [spectral affine line](https://ncatlab.org/nlab/show/spectral+affine+line). It says: “Beware that there is a similar construction that is in general different”

**Sources:**

- [Jacob Lurie, Spectral Algebraic Geometry (2018 preprint)](https://www.math.ias.edu/~lurie/papers/SAG-rootfile.pdf)

### Suave maps of Stefanich rings make limits commute with base change

**Remember:** A suave algebra has a coalgebra behind it, and limits of algebras are colimits of coalgebras.

*True by definition.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 18N10, 18N65. arXiv math.AG, math.CT. Level 4: research.

**Definition.** A map f: A → B of Stefanich rings is n-suave if, for all m ≥ n+1, the unit map from 1 to the algebra (B/A)<sub>m</sub> has a left adjoint inside the higher category A<sub>m+1</sub>, and the counit of the coalgebra that these left adjoints produce has a right adjoint. The coalgebra is the image of the unit under the left adjoint of pullback one level up. Its dual is the algebra (B/A)<sub>m</sub>, and it plays the part of homology (our own gloss).

**Problem.** A countable limit of n-suave A-algebras is n-suave. For every map A → C of Stefanich rings, base change from A to C commutes with countable limits of n-suave A-algebras. The notes remark that such statements are very false for ordinary commutative rings; for example, a tensor product does not commute with infinite products (our own example).

**How the definition helps.** For a suave algebra, base change is computed on the coalgebra: pull the coalgebra back and then take the dual. A limit of algebras corresponds to a colimit of coalgebras, and pullback functors preserve colimits. So the limit commutes with base change because, on the coalgebra side, it is a colimit. The work is in a lemma on presentable (∞,2)-categories: a map into a countable limit has a left adjoint when each component has one, and that left adjoint is the colimit of the component adjoints. In geometric terms, a countable colimit of n-suave Gestalten over X is again n-suave and commutes with pullback.

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “At the level of usual commutative rings, such statements are very false.”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)

### The affine line of Gestalten represents the functions at level zero

**Remember:** A map to the affine line is a function, because the free algebra on x maps to any element.

*True by definition.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 55P43, 18N70. arXiv math.AG, math.AT. Level 4: research.

**Definition.** Over a base Gestalt X = Gest(A), the affine line A¹ is the 0-affine Gestalt of the free commutative (E<sub>∞</sub>-) algebra on one generator x over A<sub>0</sub>; 0-affine means that it is given by one commutative algebra at the lowest level. A second version, G<sub>a</sub>, is the Gestalt of the polynomial algebra over A<sub>0</sub>. The multiplicative versions GL<sub>1</sub> and G<sub>m</sub> are defined in the same way with x made invertible.

**Problem.** For every Gestalt Y over X, the maps from Y to A¹ over X form the space O(Y)<sub>0</sub> of level-zero functions on Y, and the maps to GL<sub>1</sub> form its invertible elements. Both A¹ and G<sub>a</sub> are 0-affine, and hence 0-proper and 1-étale. Over ℚ the two versions agree. Over ℤ they differ: the free E<sub>∞</sub>-algebra on x contains the group homology of all symmetric groups.

**How the definition helps.** A map of commutative algebras out of the free algebra on x is a choice of one element; that is the definition of free. A map from Y to a 0-affine Gestalt over X is the same as a map from its algebra to the level-zero algebra of Y over X, because the functor from algebras to Stefanich rings is left adjoint to taking that level-zero algebra. So the statement is the universal property, read in Gestalten. The other choice, the polynomial algebra G<sub>a</sub>, represents this functor only after base change to ℚ (our own). The two differ because, in homotopy theory, a strictly commuting polynomial variable is not free: in the free E<sub>∞</sub>-algebra the part of degree n is the homotopy orbits of the symmetric group Σ<sub>n</sub>.

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “After base change to Q, the two versions of the polynomial algebra agree.”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)

### The cotangent complex of a map of E∞-rings detects equivalences above π₀

**Remember:** The same π₀ and no differentials means the same ring.

*True by definition. Confidence: medium.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 55P43, 13D03. arXiv math.AG, math.AT. Level 4: research.

**Definition.** For a map A → B of E∞-rings (commutative ring spectra), the relative cotangent complex L<sub>B/A</sub> is the B-module that classifies derivations: maps of B-modules L<sub>B/A</sub> → M are the same as maps of A-algebras B → B ⊕ M that split the projection. It replaces the module of Kähler differentials, and this universal property replaces the definition by resolutions.

**Problem.** A map A → B of connective E∞-rings is an equivalence when it is an isomorphism on π₀ and L<sub>B/A</sub> is zero.

**How the definition helps.** Each stage τ<sub>≤n+1</sub>A → τ<sub>≤n</sub>A of the Postnikov tower of A is a square-zero extension of A-algebras, so the space of A-algebra maps from B into τ<sub>≤n+1</sub>A differs from the space of maps into τ<sub>≤n</sub>A only by maps out of L<sub>B/A</sub>, and these spaces of maps are contractible (our own). Since A is the limit of its Postnikov tower, A-algebra maps B → A are the same as A-algebra maps B → π₀A, which are ring maps π₀B → π₀A over π₀A; so there is exactly one, the inverse of the given isomorphism (our own). The same argument applied to the Postnikov tower of B shows that the only A-algebra map B → B is the identity, so this map is inverse to A → B (our own). The work moves into the theorem that Postnikov stages are square-zero extensions; Lurie’s own proof instead uses connectivity estimates for the cotangent complex.

**nLab:** [cotangent complex](https://ncatlab.org/nlab/show/cotangent+complex). It says: “A map of connective E∞-rings is an equivalence, if it induces an isomorphism at the level of π₀ plus a condition on the relative cotangent complex.”

**Sources:**

- [Jacob Lurie, Higher Algebra (2017 preprint)](https://www.math.ias.edu/~lurie/papers/HA.pdf)

### The Koszul model makes derived critical loci classical when ∂f is regular

**Remember:** Contracting with df is the Koszul complex of the partial derivatives.

*True by definition.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 13D02. arXiv math.AG, math.AC. Level 4: research.

**Definition.** For a function f on a smooth n-dimensional variety M, the derived critical locus is the derived fibre product of the zero section and the graph of df in T\*M. Its functions are the polyvector fields, with ∧<sup>i</sup> T<sub>M</sub> in degree −i and differential given by contraction with df.

**Problem.** The degree-0 cohomology of the derived critical locus is the Jacobian ring 𝒪<sub>M</sub>/(∂f/∂x₁, …, ∂f/∂xₙ), the functions on the ordinary critical locus. All other cohomology vanishes exactly when the partial derivatives form a regular sequence near each critical point, for example when the critical points are isolated.

**How the definition helps.** In local coordinates, contraction with df on polyvector fields is the Koszul complex of the sequence ∂f/∂x₁, …, ∂f/∂xₙ. So degree 0 is the quotient by these, and the Koszul complex is exact in negative degrees exactly for a regular sequence. The work moves into the theory of Koszul complexes and into the fact that this resolution computes the derived fibre product.

**nLab:** [derived critical locus](https://ncatlab.org/nlab/show/derived+critical+locus). It says: “The concept of derived critical locus is the refinement of the notion of critical locus from geometry to derived geometry.”

**Wikipedia:** [Derived scheme](https://en.wikipedia.org/wiki/Derived_scheme). It says: “The derived enhancement of Crit(f), the derived critical locus, is given by the differential graded scheme (M, 𝒜•, Q) where the underlying graded ring are the polyvector fields”

**Sources:** none listed.

### The real number object of Gestalten is sheaves on the real line

**Remember:** Build the reals by Cauchy sequences inside the topos, and get the real line as a space.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 18B25, 26E40. arXiv math.AG, math.CT. Level 4: research.

**Definition.** Every topos with an object of natural numbers has an object of Cauchy real numbers: the object of Cauchy sequences of rational numbers with a fixed rate of convergence, divided by the null sequences, all formed inside the topos. Work in Gestalten over the Gestalt of D(𝕊), the category of modules over the sphere spectrum. A space T such as ℝ gives the 1-affine Gestalt whose level-one category is the category of sheaves on T with values in D(𝕊); 1-affine means that the Gestalt is determined by that category.

**Problem.** The object of Cauchy real numbers in Gestalten over D(𝕊) is the Gestalt of the category of sheaves on the real line ℝ with values in D(𝕊). It is 1-affine, and it is the image of ℝ under the functor from light condensed anima to Gestalten.

**How the definition helps.** The theorem can be stated because Gestalten form a topos, in which the construction of the real numbers makes sense, and because a category of sheaves is the level-one part of a Stefanich ring. The internal object of Cauchy sequences is the Gestalt of sheaves on the space of Cauchy sequences, a closed part of a countable product of 1-affine Gestalten. Its map to the real line is surjective, because a cover of ℝ by Cantor sets factors through it, and the fibre over 0 is the object of null sequences. The work is in the descendability of the pushforward along this cover, which the notes check with a criterion of Clausen. It needs the stable base D(𝕊): over the base of spaces, the notes do not know whether the map is surjective.

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “As an important example, we can identify the internal real number object.”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)

### Torsion modules and complete modules over an E∞-ring form equivalent categories

**Remember:** Torsion and complete are the two orthogonals of local, so they match.

*True by definition. Confidence: medium.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 13D45, 55P60. arXiv math.AG, math.AT. Level 4: research.

**Definition.** Let A be an E∞-ring (a commutative ring spectrum) and I a finitely generated ideal of π₀A. An A-module is I-torsion when each element of its homotopy groups is killed by a power of each element of I. It is I-local when it receives only the zero map from I-torsion modules, and I-complete when it receives only the zero map from I-local modules.

**Problem.** I-completion restricts to an equivalence from the ∞-category of I-torsion A-modules to the ∞-category of I-complete A-modules. Its inverse takes the I-torsion part of a complete module.

**How the definition helps.** Both categories are copies of the quotient of all A-modules by the I-local ones: the torsion modules are the modules with no maps to local modules, and the complete modules are the modules with no maps from them (our own). When the inclusion of a subcategory of a stable ∞-category has both adjoints, its two orthogonals are equivalent. The work moves into showing that the I-torsion part of a module exists and is given by tensoring with a fixed module, which uses that I is finitely generated. For ordinary rings this is the theorem of Greenlees–May and Dwyer–Greenlees.

**nLab:** [fracture theorem](https://ncatlab.org/nlab/show/fracture+theorem). It says: “the equivalence of (∞,1)-categories on the left is induced by the restriction of Π\_𝔞 and ♭\_𝔞”

**Sources:**

- [W. G. Dwyer and J. P. C. Greenlees, Complete modules and torsion modules, American Journal of Mathematics 124 (2002) 199–220](https://doi.org/10.1353/ajm.2002.0001)
- [Jacob Lurie, Derived Algebraic Geometry XII: Proper Morphisms, Completions, and the Grothendieck Existence Theorem (2011 preprint)](https://www.math.ias.edu/~lurie/papers/DAG-XII.pdf)

### Working over D(k), not its connective part, makes Zariski covers into covers of Gestalten

**Remember:** To glue from open pieces you need a shift, and only a stable category has one.

*Rules out counterexamples.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 18G80, 18F10. arXiv math.AG, math.CT. Level 4: research.

**Definition.** Let k be a field. The base Gestalt can be the Gestalt of the full derived category D(k), which is stable, or the Gestalt of its connective part D<sub>≥0</sub>(k), the complexes in non-negative homological degrees. A map of Gestalten is surjective if it is an effective epimorphism.

**Problem.** Cover the affine line Spec k\[T\] by the two open sets where T ≠ 0 and where T ≠ 1. Over D<sub>≥0</sub>(k), the map from the disjoint union of the two Gestalten to the Gestalt of k\[T\] is not surjective. After base change to D(k) it is surjective.

**How the definition helps.** For a surjection of this kind, the objects pushed forward from the cover must generate the target category under colimits. The module k\[T\] receives no nonzero map from a connective module over either of the two localized rings, so no colimit of such modules is k\[T\]. In D(k) the module k\[T\] is the fibre of a map between such modules, and in a stable category a fibre is a shifted cofibre, hence a colimit (our own gloss). So the choice of the base decides the outcome: over the stable base, the fpqc descent theorem shows that Zariski covers, and fpqc covers in general, become covers of Gestalten. The work is in that descent theorem, essentially due to Mathew, and in the criterion for surjectivity. Most later examples in the notes are over a stable base.

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “Zariski covers are not usually covers in D<sub>≥0</sub>(k)”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)

### Étale maps of E∞-rings are determined by what they do on π₀

**Remember:** Étale over A is the same as étale over π₀A.

*Makes the theorem clean to state or prove.* MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 55P43, 13B40. arXiv math.AG, math.AT. Level 4: research.

**Definition.** A map A → B of E∞-rings (ring spectra that are commutative up to all higher homotopies) is étale when the map of ordinary rings π₀A → π₀B is étale and B is flat over A. Flat means that each map πₙA ⊗<sub>π₀A</sub> π₀B → πₙB is an isomorphism.

**Problem.** For every E∞-ring A, the functor B ↦ π₀B is an equivalence from the étale A-algebras to the étale π₀A-algebras. So every étale π₀A-algebra lifts to an étale A-algebra in an essentially unique way.

**How the definition helps.** The flatness condition fixes every homotopy group of B from π₀B, since πₙB ≅ πₙA ⊗<sub>π₀A</sub> π₀B, so an étale A-algebra has no room for data beyond π₀B; this is what lets the theorem be stated (our own). The proof is real work, in Lurie’s Higher Algebra, Theorem 7.5.0.6. For connective A one lifts along the Postnikov tower of A one stage at a time, and each lift exists and is unique because the cotangent complex of an étale map is zero; the general case reduces to the connective cover of A (our own summary).

**nLab:** [étale morphism of E-∞ rings](https://ncatlab.org/nlab/show/%C3%A9tale+morphism+of+E-%E2%88%9E+rings). It says: “étale morphisms of underlying rings lift essentially uniquely to étale morphisms of E-∞ rings”

**Sources:**

- [Jacob Lurie, Higher Algebra (2017 preprint)](https://www.math.ias.edu/~lurie/papers/HA.pdf)

### Differentiating d² = W makes the Jacobian ideal kill morphisms of factorizations

**Remember:** Differentiate d² = W, and each ∂ᵢd becomes a homotopy for ∂ᵢW.

*True by definition.* MSC 14B05 (Singularities in algebraic geometry), 13D02. arXiv math.AG, math.AC. Level 4: research.

**Definition.** Let W be a polynomial over a field k of characteristic not 2. A matrix factorization (E, d) of W is a ℤ/2-graded free module E with a map d that swaps the two parts and has d² = W·1. A morphism in the homotopy category is a grading-preserving map f with d′f = fd, modulo maps Dh = d′h + hd, where h swaps the parts.

**Problem.** Every morphism space between matrix factorizations of W in the homotopy category is a finitely generated module over the Tjurina algebra k\[x\]/(W, ∂₁W, …, ∂ₙW). So when that algebra is finite-dimensional, for example for an isolated singularity, every morphism space is finite-dimensional.

**How the definition helps.** Differentiating d² = W in xᵢ gives (∂ᵢd)d + d(∂ᵢd) = ∂ᵢW, so multiplication by ∂ᵢW is D(∂ᵢd), a null-homotopic map (our own). Likewise W·1 = D(d/2) (our own). Composing a closed map with a null-homotopic one gives a null-homotopic map, so these elements act by zero (our own). The work moves into finiteness of the Hom complexes and into Dyckerhoff's identification of Hochschild homology with the Jacobian ring.

**nLab:** [matrix factorization](https://ncatlab.org/nlab/show/matrix+factorization). It says: “Dyckerhoff has proved that the Hochschild homology of the matrix factorizations category of an isolated singularity is the Jacobian ring of the singularity.”

**Wikipedia:** [Jacobian ideal](https://en.wikipedia.org/wiki/Jacobian_ideal). It says: “In mathematics, the Jacobian ideal or gradient ideal is the ideal generated by the Jacobian of a function or function germ.”

**Sources:**

- [Tobias Dyckerhoff, Compact generators in categories of matrix factorizations, Duke Math. J. 159 (2011) 223–274](https://doi.org/10.1215/00127094-1415869)

### Smooth hypersurfaces have contractible matrix factorizations

**Remember:** Differentiate the square to find a homotopy.

*Rules out counterexamples. Confidence: medium.* MSC 14B05 (Singularities in algebraic geometry), 81T30. arXiv math.AG. Level 4: research.

**Definition.** For a nonzero complex polynomial W, a finite free matrix factorization consists of even and odd free polynomial modules of finite rank. A polynomial operator d exchanges the two modules and satisfies d² = W·1. Call the factorization contractible if some operator h exchanging the modules satisfies dh + hd = 1.

**Problem.** If the hypersurface defined by W is smooth as a scheme, every finite free matrix factorization of W is contractible.

**How the definition helps.** Smoothness makes W and its partial derivatives generate the unit ideal, and each is null-homotopic: ∂d is a homotopy for ∂W, and d/2 is one for W (our own). Combining these homotopies with the polynomial coefficients that express 1 gives a contraction (our own). For W = x², which is not smooth, the factorization with both maps x is not contractible at zero (our own).

**nLab:** [matrix factorization](https://ncatlab.org/nlab/show/matrix+factorization). It says: “For example, matrix factorization categories are related to derived categories of singularities.”

**Sources:**

- [Orlov, Triangulated categories of singularities and equivalences between Landau-Ginzburg models](https://doi.org/10.1070/sm2006v197n12abeh003824)

### Total transforms preserve nodal gluing

**Remember:** Keep the exceptional curve to keep the two branches joined.

*Rules out counterexamples.* MSC 14B05 (Singularities in algebraic geometry), 32S35. arXiv math.AG, math.CV. Level 4: research.

**Definition.** For a blow-up π and a closed subscheme X, the reduced total transform is the entire inverse image π⁻¹(X) with its reduced scheme structure.

**Problem.** Let X be the union of the two coordinate axes in the plane, and blow up the origin. Then the functions on the reduced total transform push forward to exactly the functions on X.

**How the definition helps.** The exceptional projective line meets both strict transforms, and every regular function on that line is constant (our own example). Thus the branch values at the origin agree. Conversely, matching branch functions extend by their common value along the exceptional line, exactly the gluing rule for X (our own).

**Wikipedia:** [Du Bois singularity](https://en.wikipedia.org/wiki/Du_Bois_singularity). It says: “let E be the reduced preimage of X in Z”

**Sources:**

- [Karl Schwede, A simple characterization of Du Bois singularities (2007), Theorem 4.6](https://doi.org/10.1112/S0010437X07003004)

### Formal moduli problems are the same as differential graded Lie algebras

**Remember:** A deformation problem that respects gluing of thickenings is a Lie algebra in disguise.

*Makes the theorem clean to state or prove.* MSC 14B12 (Local deformation theory, Artin approximation, etc.), 14A30, 17B70. arXiv math.AG, math.AT. Level 4: research.

**Definition.** Over a field k, a formal moduli problem is a functor F from augmented connective derived Artinian k-algebras with residue field k to spaces. It takes k to a contractible space and preserves pullbacks A ×<sub>B</sub> C whenever π₀(A) → π₀(B) is surjective.

**Problem.** Over a field of characteristic zero, formal moduli problems are equivalent to differential graded Lie algebras. Thus a differential graded Lie algebra governs each deformation functor satisfying the formal moduli conditions.

**How the definition helps.** Pullback preservation links values on successive infinitesimal extensions. The Pridham–Lurie theorem identifies functors satisfying this condition and the point condition with differential graded Lie algebras in characteristic zero (our own).

**nLab:** [formal moduli problem](https://ncatlab.org/nlab/show/formal+moduli+problem). It says: “The clause about pullbacks is what makes the behaviour at arbitrary infinitesimal order be all controlled by that at first order”

**Sources:**

- [Jonathan P. Pridham, Unifying derived deformation theories, Adv. Math. 224 (2010) 772–826, arXiv:0705.0344](https://arxiv.org/abs/0705.0344)

### Fixing each cohomology dimension separately gives a moduli space of subschemes

**Remember:** Fix every cohomology dimension separately, not only their alternating sum.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14C05 (Parametrization (Chow and Hilbert schemes)), 14D22, 14B12. arXiv math.AG. Level 4: research.

**Definition.** A fibre-full family is a flat family of closed subschemes of projective space, with projection π, in which every cohomology dimension is fixed. For all i and m, Rⁱπ∗𝒪(m) is locally free of the given rank hᵢ(m) and commutes with base change.

**Problem.** For fixed cohomology functions, a quasi-projective scheme represents fibre-full families with the prescribed dimensions. It is locally closed in the Hilbert scheme.

**How the definition helps.** These ranks distinguish changes in adjacent degrees that cancel in the Hilbert polynomial (our own). The fibre-full representability theorem realizes these simultaneous conditions on the Hilbert scheme (our own).

**Paper or page:** [A local study of the fiber-full scheme](https://arxiv.org/abs/2202.06652v4), [A local study of the fiber-full scheme](https://arxiv.org/abs/2202.06652v4). It says: “We study some of the local properties of the fiber-full scheme, which is a fine moduli space that generalizes the Hilbert scheme by parametrizing closed subschemes with prescribed cohomological data.”

**Sources:**

- [Yairon Cid-Ruiz and Ritvik Ramkumar, A local study of the fiber-full scheme, arXiv:2202.06652 (2022)](https://arxiv.org/abs/2202.06652v4)
- [Yairon Cid-Ruiz and Ritvik Ramkumar, The fiber-full scheme, Journal of Pure and Applied Algebra (2025)](https://doi.org/10.1016/j.jpaa.2025.108045)

### Logarithmic Chow rings prove multi-fold double ramification cycles are tautological

**Remember:** Multiply ramification classes on a common blow-up of the boundary.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14C15 ((Equivariant) Chow groups and rings; motives), 14H10, 14C17. arXiv math.AG. Level 4: research.

**Definition.** The logarithmic Chow ring is the direct limit of Chow rings over logarithmic blow-ups, with pullback as transition map. To multiply two classes, pull their representatives to any common refinement and multiply there.

**Problem.** For degree-zero line bundles L₁,…,Lᵣ on the universal stable curve, the r-fold double ramification cycle lies in the tautological Chow ring.

**How the definition helps.** A common refinement allows the logarithmic double ramification classes to be multiplied before pushforward (our own). The logarithmic tautological ring contains the factors and is closed under products (our own). The pushforward theorem puts the resulting multiple ramification cycle in the ordinary tautological ring (our own).

**Paper or page:** [Logarithmic intersections of double ramification cycles](https://arxiv.org/abs/2104.11450v1), [Logarithmic intersections of double ramification cycles](https://arxiv.org/abs/2104.11450v1). It says: “We describe a theory of logarithmic Chow rings and tautological subrings for logarithmically smooth algebraic stacks, via a generalisation of the notion of piecewise-polynomial functions.”

**Sources:**

- [David Holmes, Rosa Schwarz, Logarithmic intersections of double ramification cycles, arXiv:2104.11450 (2021)](https://arxiv.org/abs/2104.11450v1)

### Numerical equivalence makes the category of motives semisimple

**Remember:** Numerically equivalent cycles have identical intersection degrees against every complementary cycle.

*Makes the theorem clean to state or prove.* MSC 14C15 ((Equivariant) Chow groups and rings; motives), 14C25. arXiv math.AG. Level 4: research.

**Definition.** Cycles of the same dimension on a smooth projective variety are numerically equivalent if their intersection degrees agree against every complementary-dimensional cycle.

**Problem.** With coefficients in a field of characteristic 0, numerical motives form a semisimple abelian category (Jannsen). Conversely, numerical equivalence is the only adequate relation whose motives form a semisimple abelian category.

**How the definition helps.** The intersection pairing detects exactly the correspondences that disappear in numerical motives (our own). Jannsen’s semisimplicity theorem proves both the semisimplicity statement and its converse for adequate relations.

**nLab:** [numerical motive](https://ncatlab.org/nlab/show/numerical+motive), [pure motive](https://ncatlab.org/nlab/show/pure+motive). It says: “numerical equivalence is precisely the only adequate equivalence relation relation that gives the category of pure motives this property.”

**Sources:**

- [Uwe Jannsen, Motives, numerical equivalence, and semi-simplicity, Inventiones Mathematicae 107 (1992) 447–452](https://epub.uni-regensburg.de/26642/)

### Pairing against tautological classes splits every cycle class on abelian-variety moduli

**Remember:** Match every tautological pairing to find the tautological part.

*True by definition.* MSC 14C15 ((Equivariant) Chow groups and rings; motives), 14K10, 14C17. arXiv math.AG. Level 4: research.

**Definition.** Tautological classes on the moduli space 𝒜 of principally polarized abelian varieties are generated by the Chern classes of the Hodge bundle. The pairing of a cycle with a tautological class integrates their product times the top Chern class of the Hodge bundle over a compactification. The tautological projection is the tautological class with the same pairings.

**Problem.** Every cycle class with rational coefficients on 𝒜 decomposes canonically as a tautological part plus a part that pairs to zero with every tautological class.

**How the definition helps.** The decomposition is orthogonal projection onto the tautological ring, which works because the pairing is nondegenerate there (our own). The new result is that the top Chern class of the Hodge bundle vanishes on the boundary of every toroidal compactification, so the pairing does not depend on the compactification.

**Paper or page:** [Tautological projection for cycles on the moduli space of abelian varieties](https://arxiv.org/abs/2401.15768v4), [Tautological projection for cycles on the moduli space of abelian varieties](https://arxiv.org/abs/2401.15768v4). It says: “every cycle class decomposes canonically as a sum of a tautological and a non-tautological part.”

**Sources:**

- [Samir Canning, Sam Molcho, Dragos Oprea, Rahul Pandharipande, Tautological projection for cycles on the moduli space of abelian varieties, arXiv:2401.15768 (2025)](https://arxiv.org/abs/2401.15768v4)

### Shifts change Bott–Chern signs

**Remember:** Swap even and odd, and the secondary class changes sign.

*True by definition.* MSC 14C17 (Intersection theory, characteristic classes, intersection multiplicities in algebraic geometry), 14G40. arXiv math.AG. Level 4: research.

**Definition.** The secondary Chern character of a bounded exact hermitian holomorphic complex is a class of forms modulo ∂- and ∂̄-exact terms. Its ddᶜ is the alternating sum of the Chern character forms, with the chosen sign convention. The assignment commutes with pullbacks and vanishes on orthogonally split complexes.

**Problem.** Shifting a bounded exact complex of hermitian holomorphic bundles by one degree negates its secondary Chern character. Shifting by two degrees preserves it.

**How the definition helps.** The axioms determine the shifted class without repeating the integral construction (our own). One shift reverses the signed sum while preserving pullback compatibility and orthogonal splitting (our own). The negative of the original class therefore satisfies all three axioms, and the uniqueness theorem identifies it with the shifted class (our own).

**Paper or page:** [Singular Bott-Chern classes and the arithmetic Grothendieck-Riemann-Roch theorem for closed immersions](https://arxiv.org/abs/0902.0430v2). It says: “\\widetilde {\\phi }(\\overline {E}<sub>\\ast </sub>\[k\])=(-1)<sup>k</sup>\\widetilde {\\phi }(\\overline {E}<sub>\\ast </sub>).”

**Sources:**

- [J. I. Burgos Gil and R. Litcanu, Singular Bott-Chern classes and the arithmetic Grothendieck-Riemann-Roch theorem for closed immersions](https://arxiv.org/abs/0902.0430v2)

### The virtual fundamental class always has the expected dimension

**Remember:** The virtual class has the dimension that naive counting predicts.

*Makes the theorem clean to state or prove.* MSC 14C17 (Intersection theory, characteristic classes, intersection multiplicities in algebraic geometry), 14N35, 14A30. arXiv math.AG. Level 4: research.

**Definition.** The virtual fundamental class of a space with a perfect obstruction theory of amplitude \[−1,0\] is defined in two steps. Place the intrinsic normal cone of the space inside the vector bundle stack that the obstruction theory gives. Then intersect the cone with the zero section.

**Problem.** The moduli stack of stable maps of fixed genus, markings and curve class to a smooth complex projective variety carries a virtual fundamental class of the expected dimension. Integration against it defines Gromov–Witten invariants even when components exceed that dimension.

**How the definition helps.** Intersection with the zero section lands in the Chow group of degree equal to the virtual rank, which is the expected dimension, whatever the actual dimension of the space (our own). The Behrend–Fantechi construction applies to the standard obstruction theory of stable maps to a smooth projective target, and properness allows integration (our own).

**nLab:** [virtual fundamental class](https://ncatlab.org/nlab/show/virtual+fundamental+class), [perfect obstruction theory](https://ncatlab.org/nlab/show/perfect+obstruction+theory), [hidden smoothness principle](https://ncatlab.org/nlab/show/hidden+smoothness+principle). It says: “The virtual fundamental class always lives in the expected dimension.”

**Sources:**

- [Maxim Kontsevich, Enumeration of rational curves via torus actions, in: The moduli space of curves, Progr. Math. 129 (1995), arXiv:hep-th/9405035](https://arxiv.org/abs/hep-th/9405035)
- [Kai Behrend, Barbara Fantechi, The intrinsic normal cone, Invent. Math. 128 (1997) 45–88, arXiv:alg-geom/9601010](https://arxiv.org/abs/alg-geom/9601010)

### Normalized cycles let regulator cuts vary

**Remember:** One boundary face means one list of cuts survives.

*Rules out counterexamples.* MSC 14C25 (Algebraic cycles), 19F27. arXiv math.AG. Level 4: research.

**Definition.** A normalized cubical cycle meets all faces properly and restricts to zero on each codimension-one face except possibly the last infinity face. Li requires proper intersection with the rotated cut intersections on every face for every allowed angle list. For some ε&gt;0, these lists satisfy 0&lt;θ₁&lt;ε and 0&lt;θⱼ₊₁&lt;exp(−1/θⱼ) at each subsequent step.

**Problem.** For a smooth quasi-projective variety over a subfield of ℂ, these cycles give Li's integral regulator, a map from higher Chow groups to Deligne cohomology.

**How the definition helps.** Only the last face contributes to the boundary, so its cut list is obtained by deleting the last angle (our own). Li’s exhaustion and regulator comparison theorems turn the compatible chain maps into an integral regulator (our own).

**Paper or page:** [Integral Regulators for Higher Chow Complexes](https://arxiv.org/abs/1805.04646), [Integral Regulators for Higher Chow Complexes](https://arxiv.org/abs/1805.04646). It says: “is a morphism of complexes.”

**Sources:**

- [Muxi Li, Integral Regulators for Higher Chow Complexes (2018)](https://arxiv.org/abs/1805.04646)

### Reduced modulus recovers Suslin homology

**Remember:** Repeated boundary points can retain a derivative as well as a value.

*Rules out counterexamples.* MSC 14C25 (Algebraic cycles), 14F42. arXiv math.AG. Level 4: research.

**Definition.** Let D be a nonzero effective divisor on a smooth projective curve C over a perfect field. The modulus Chow group is the group of zero-cycles outside D modulo divisors of rational functions congruent to one along D. For each point appearing with multiplicity m in D, this congruence requires ord(f−1) ≥ m there.

**Problem.** If every multiplicity of D is one, this group equals the zeroth Suslin homology of C − D. The equality can fail when a multiplicity exceeds one.

**How the definition helps.** With multiplicity one, the modulus condition tests only values at the missing points, which is exactly the relation in Suslin’s calculation for curves. If the point at infinity on the projective line over ℚ is doubled, the condition also fixes a first derivative, and an extra copy of ℚ appears in the modulus group (our own example). The affine line has zeroth Suslin homology only ℤ, since Suslin homology is invariant under the affine line (our own).

**nLab:** [Chow groups with modulus](https://ncatlab.org/nlab/show/Chow+groups+with+modulus). It says: “Chow groups with modulus are a non-homotopy invariant variant of Chow groups.”

**Sources:**

- [Kay Rülling and Takao Yamazaki, Suslin homology of relative curves with modulus (2016)](https://doi.org/10.1112/jlms/jdw006)
- [Carlo Mazza, Vladimir Voevodsky and Charles Weibel, Lecture Notes on Motivic Cohomology (2006)](https://www.claymath.org/library/monographs/cmim02.pdf)

### Jacobians measure Hodge splitting failure

**Remember:** Subtract an integral lift from a Hodge lift.

*True by definition.* MSC 14C30 (Transcendental methods, Hodge theory (algebro-geometric aspects)), 14F43. arXiv math.AG. Level 4: research.

**Definition.** For a torsion-free integral Hodge structure H of weight minus one, its Jacobian is its complex vector space modulo two subgroups. These are the integral lattice and F⁰, the sum of components whose first Hodge index is nonnegative.

**Problem.** For a smooth projective complex variety, take H from degree 2p−1 integral cohomology by removing torsion and lowering both Hodge indices by p. The Jacobian of H classifies mixed Hodge extensions with subobject H and quotient the weight-zero line ℤ(0).

**How the definition helps.** Two lifts of 1, one integral and one in F⁰, differ by an element of the complex space of H (our own). Changing lifts adds exactly the two subgroups in the Jacobian quotient (our own). Carlson’s inverse construction recovers the extension filtration from this difference (our own).

**nLab:** [Abel-Jacobi map](https://ncatlab.org/nlab/show/Abel-Jacobi+map). It says: “By a theorem of Carlson, the Jacobian is identified with the following group of extensions in the abelian category of mixed Hodge structures”

**Sources:**

- [James Carlson, The geometry of the extension class of a mixed Hodge structure](https://doi.org/10.1090/pspum/046.2/927981)

### Defining the virtual class through the Todd class makes virtual Riemann–Roch immediate

**Remember:** Put the inverse Todd class in the definition; Riemann–Roch follows.

*True by definition. Confidence: medium.* MSC 14C40 (Riemann-Roch theorems), 14A30, 19E08. arXiv math.AG, math.KT. Level 4: research.

**Definition.** Let X be a quasi-smooth derived scheme, whose cotangent complex is perfect in degrees −1 and 0, with virtual tangent bundle T<sup>vir</sup>. Toën defines the virtual class \[X\]<sup>vir</sup> as Td(T<sup>vir</sup>)⁻¹ ∩ τ(\[X\]). Here \[X\] is the K-theoretic virtual class and τ is the Riemann–Roch map from coherent K-theory to rational Chow groups.

**Problem.** If the underlying classical scheme t₀X is proper, then every vector bundle V on it satisfies the virtual Riemann–Roch formula χ(\[X\] ⊗ V) = ∫<sub>\[X\]<sup>vir</sub></sup> ch(V) Td(T<sup>vir</sup>).

**How the definition helps.** The Riemann–Roch map satisfies τ(F ⊗ V) = ch(V) τ(F), and its degree-zero part computes χ(F) on a proper scheme (our own). Substituting τ(\[X\]) = Td(T<sup>vir</sup>) ∩ \[X\]<sup>vir</sup> gives the formula in one line (our own). The work moved into showing that this class agrees with the Behrend–Fantechi virtual class (our own). For that class, Fantechi and Göttsche, and also Ciocan-Fontanine and Kapranov, proved virtual Riemann–Roch directly (our own).

**nLab:** [virtual fundamental class](https://ncatlab.org/nlab/show/virtual+fundamental+class). It says: “With the above assumptions and notation, the virtual fundamental class of X is the evaluation of the inverse of the Todd class Td(𝕋<sup>vir</sup>) on τ(\[X\])”

**Sources:**

- [B. Toën, Derived algebraic geometry, EMS Surv. Math. Sci. 1 (2014) 153–240](https://doi.org/10.4171/EMSS/4)
- [B. Fantechi, L. Göttsche, Riemann–Roch theorems and elliptic genus for virtually smooth schemes, Geom. Topol. 14 (2010) 83–115](https://doi.org/10.2140/gt.2010.14.83)
- [I. Ciocan-Fontanine, M. Kapranov, Virtual fundamental classes via dg-manifolds, Geom. Topol. 13 (2009) 1779–1804](https://doi.org/10.2140/gt.2009.13.1779)

### Homogeneous torsion removes genus corrections

**Remember:** Homogeneous analytic torsion is the correction theory whose additive genus is zero.

*True by definition.* MSC 14C40 (Riemann-Roch theorems), 14G40. arXiv math.AG, math.NT. Level 4: research.

**Definition.** Analytic torsion supplies a metric correction when sending a complex of vector bundles forward along a projective map. Such correction theories are classified by a real power series called their additive genus. Homogeneous torsion is the theory corresponding to the zero series.

**Problem.** For metrized projective maps of regular arithmetic varieties, homogeneous torsion gives the arithmetic Riemann–Roch identity in rational arithmetic Chow groups with currents. The Chern character of the direct image equals the direct image of the Chern character multiplied first by the relative Todd class.

**How the definition helps.** The general formula has an extra term linear in the genus, which vanishes identically for homogeneous torsion (our own). The classification of torsion theories and the general arithmetic Riemann–Roch theorem supply the substantive steps (our own).

**Paper or page:** [The arithmetic Grothendieck-Riemann-Roch theorem for general projective morphisms](https://arxiv.org/abs/1211.1783v1). It says: “satisfies an exact Grothendieck-Riemann-Roch type formula:”

**Sources:**

- [José Ignacio Burgos Gil, Gerard Freixas i Montplet and Razvan Litcanu, The arithmetic Grothendieck-Riemann-Roch theorem for general projective morphisms](https://arxiv.org/abs/1211.1783v1)
- [Burgos Gil, Freixas i Montplet and Lițcanu, The arithmetic Grothendieck-Riemann-Roch theorem for general projective morphisms, Corollary 6.4](https://www.numdam.org/item/AFST_2014_6_23_3_513_0/)

### Relative Todd classes compose

**Remember:** Compose with the tangent triangle to multiply the two Todd classes.

*True by definition.* MSC 14C40 (Riemann-Roch theorems), 14G40. arXiv math.AG, math.NT. Level 4: research.

**Definition.** A metrized projective map is a projective map with a hermitian structure on its relative tangent complex. The composite of metrized projective maps f and g is g ∘ f, with the hermitian structure induced by the tangent triangle T<sub>f</sub> → T\_(g ∘ f) → f\*T<sub>g</sub>. This choice makes the triangle tight, which means that its metrics introduce no secondary correction (our own).

**Problem.** For composable metrized projective maps of regular arithmetic varieties, the relative arithmetic Todd classes multiply in the rational arithmetic Chow ring. The first factor is the class of the first map, and the second is its pullback of the next map’s class.

**How the definition helps.** Using the induced metric puts the tangent complexes in a tight triangle, one whose metrics introduce no secondary correction (our own). An independently chosen metric on the composite would require accounting for its discrepancy (our own). Multiplicativity then follows from the Todd class theorem for tight triangles (our own).

**Paper or page:** [The arithmetic Grothendieck-Riemann-Roch theorem for general projective morphisms](https://arxiv.org/abs/1211.1783v1). It says: “Td̂(ḡ ∘ f̄) = f⁎Td̂(ḡ) · Td̂(f̄)”

**Sources:**

- [José Ignacio Burgos Gil, Gerard Freixas i Montplet and Razvan Litcanu, The arithmetic Grothendieck-Riemann-Roch theorem for general projective morphisms](https://arxiv.org/abs/1211.1783v1)

### Hodge cosets classify path torsors

**Remember:** Compare the Frobenius point with any Hodge point.

*Makes the theorem clean to state or prove.* MSC 14D07 (Variation of Hodge structures (algebro-geometric aspects)), 14F35. arXiv math.NT, math.AG. Level 4: research.

**Definition.** Let U be the unipotent de Rham group of a pointed curve over a p-adic field K. In Kim’s classification, an admissible right U-torsor T has a distinguished Frobenius-fixed point p and a Hodge part F⁰T, a torsor under the subgroup F⁰U. Its comparison class is the coset uF⁰U, where h = pu for any K-point h of F⁰T.

**Problem.** Let the curve be smooth and proper with good reduction. Then the comparison class gives a bijection from the K-isomorphism classes of admissible U-torsors to U(K)/F⁰U(K).

**How the definition helps.** Replacing h by hf for f ∈ F⁰U replaces u by uf, so the left coset is intrinsic (our own). Kim’s torsor classification proves that these cosets exhaust the isomorphism classes without repetition (our own).

**Paper or page:** [The de Rham period map for punctured elliptic curves and the KZB equation](https://arxiv.org/abs/2306.02171). It says: “the map T ↦ \[T\] defines a bijection”

**Sources:**

- [Minhyong Kim, The Unipotent Albanese Map and Selmer Varieties for Curves (2009)](https://doi.org/10.2977/prims/1234361156)

### Polylogarithm quotients simplify puncture monodromy

**Remember:** One puncture acts only on the generator.

*True by definition.* MSC 14D07 (Variation of Hodge structures (algebro-geometric aspects)), 33B30. arXiv math.AG. Level 4: research.

**Definition.** Let A be the completed rational group algebra of the fundamental group of the thrice-punctured sphere, based tangentially at 0 toward 1. Let a and b be positive loops around 0 and 1, and let J be the augmentation ideal. The polylogarithm quotient of level n ≥ 1 is A modulo the right ideal generated by a − 1, J(b − 1) and Jⁿ.

**Problem.** In the polylogarithm quotient, right multiplication by a fixes the class of 1. Right multiplication by b − 1 has rank at most one and square zero.

**How the definition helps.** Every element is a scalar plus an element of J, and J(b − 1) is zero in the quotient (our own). So right multiplication by b − 1 sees only the scalar, and its rank is at most one (our own). Its square is zero because b − 1 lies in J, and a fixes the class of 1 because a − 1 is zero (our own). Hain’s comparison theorem identifies this quotient with the system of classical polylogarithms (our own).

**Paper or page:** [Chern-Simons invariants of hyperbolic three-manifolds, mixed Tate motives, and motivic path torsor of augmented character varieties](https://arxiv.org/abs/2502.11950). It says: “The polylogarithm variation ℳ⁽ⁿ⁾ is the quotient of the variation of mixed Hodge structure”

**Sources:**

- [Richard Hain, Classical polylogarithms (1994)](https://doi.org/10.1090/pspum/055.2/1265550)

### The elliptic Hodge subgroup is additive

**Remember:** Hodge degree zero leaves just one letter.

*True by definition.* MSC 14D07 (Variation of Hodge structures (algebro-geometric aspects)), 14F35. arXiv math.AG. Level 4: research.

**Definition.** In the series model of a once-punctured elliptic curve in characteristic zero, a formal loop is a group-like series in noncommuting letters A and B. Group-like means constant term one and coproduct f ⊗ f, where the coproduct sends each letter X to X ⊗ 1 + 1 ⊗ X. The zeroth Hodge subgroup consists of the formal loops in which no word contains A.

**Problem.** The zeroth Hodge subgroup is isomorphic to the additive group. The parameter c corresponds to exp(cB).

**How the definition helps.** A group-like series with no word containing A involves only B, so it is f(B) with f(x + y) = f(x)f(y) by the coproduct (our own). In characteristic zero the logarithm of f is additive, hence linear, so f = exp(cB) (our own). Matching this word rule to the geometric Hodge filtration uses the elliptic connection theorem (our own).

**Paper or page:** [The de Rham period map for punctured elliptic curves and the KZB equation](https://arxiv.org/abs/2306.02171). It says: “\\text{words }w \\text{ in }A, B \\text{ s.t. }\\mathrm{deg}<sub>A</sub>w\\leq -j”

**Sources:**

- [Ben Moore, The de Rham period map for punctured elliptic curves and the KZB equation](https://arxiv.org/abs/2306.02171)

### Scaling the derivative by ℏ joins flat connections to Higgs fields

**Remember:** Turn ℏ down to zero and the derivative goes away, but the matrix stays.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14D20 (Algebraic moduli problems, moduli of vector bundles), 53C07. arXiv math.AG, math.DG. Level 4: research.

**Definition.** Let ℏ be a number. An ℏ-connection on a vector bundle, also called a λ-connection, is a rule ∇ on sections with the scaled product rule ∇(fv) = ℏf′v + f∇v, and on a coordinate patch with a basis it is ℏD + A(x), where D is differentiation and A(x) is a matrix of functions. At ℏ = 1 it is a connection. At ℏ = 0 the rule becomes ∇(fv) = f∇v, so ∇ is multiplication by the matrix A(x) in that coordinate, and such a ∇ is called a Higgs field.

**Problem.** For ℏ ≠ 0, dividing by ℏ turns the ℏ-connections on a bundle into its connections, one to one, and the ℏ-connections at ℏ = 0 are exactly the Higgs fields. So on a compact Riemann surface the bundles with an ℏ-connection, for all ℏ at once, form one family over the ℏ-line that joins bundles with a connection at ℏ = 1 to Higgs bundles at ℏ = 0.

**How the definition helps.** Both statements follow from the scaled product rule in one line (our own). If ℏ ≠ 0, then ∇/ℏ obeys the usual product rule, and if ℏ = 0, then ∇ commutes with multiplication by functions, so it is a matrix of functions in each basis (our own). Simpson reads Deligne's space of λ-connections as the Hodge filtration on the moduli of flat connections, and building that space as a moduli space is where the work goes. The harmonic metrics of Corlette and Simpson give a deeper link, a homeomorphism between the two moduli spaces, and that needs hard analysis (our own).

**Paper or page:** [The Hodge filtration on nonabelian cohomology](https://arxiv.org/abs/alg-geom/9604005). It says: “the interpretation of Deligne's space of λ-connections as the Hodge filtration of the nonabelian de Rham cohomology”

**Sources:**

- [C. Simpson, The Hodge filtration on nonabelian cohomology (1996)](https://arxiv.org/abs/alg-geom/9604005)

### An equivariant-integral definition makes the Nekrasov partition function a sum over partitions

**Remember:** Fixed sheaves are tuples of Young diagrams, so instanton sums become partition sums.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14D21 (Applications of vector bundles and moduli spaces in mathematical physics (twistor theory, instantons, quantum field theory)), 81T13, 05E10. arXiv math.AG, hep-th. Level 4: research.

**Definition.** Let M(r,n) be the moduli space of framed torsion-free sheaves of rank r and second Chern class n on the projective plane. A torus T of dimension r + 2 acts on it, with Lie algebra coordinates ε₁, ε₂ and a = (a₁, …, a<sub>r</sub>). The Nekrasov partition function is Z = Σ<sub>n</sub> qⁿ ∫<sub>M(r,n)</sub> 1, where the localization formula over the T-fixed points defines each integral.

**Problem.** Each coefficient of Z is a finite sum of rational functions of ε₁, ε₂ and a over r-tuples of Young diagrams with n boxes in all. Moreover ε₁ε₂ log Z tends to the instanton part of the Seiberg–Witten prepotential as ε₁, ε₂ → 0.

**How the definition helps.** The fixed points of T are the direct sums of r monomial ideals, one for each Young diagram, and they are isolated (our own). So the localization definition gives a finite sum of inverse tangent weights, with no compactness needed. With Z defined this way, Nekrasov's conjecture about its limit is a precise claim. Nekrasov and Okounkov, and Nakajima and Yoshioka, proved it.

**Wikipedia:** [Seiberg–Witten theory](https://en.wikipedia.org/wiki/Seiberg%E2%80%93Witten_theory). It says: “The Seiberg–Witten prepotential can then be extracted using the localization approach of Nikita Nekrasov. It arises in the flat space limit ε₁, ε₂ → 0, of the partition function of the theory subject to the so-called Ω-background.”

**Sources:**

- [N. A. Nekrasov, Seiberg–Witten prepotential from instanton counting, Advances in Theoretical and Mathematical Physics 7 (2003) 831–864](https://doi.org/10.4310/ATMP.2003.v7.n5.a4)
- [H. Nakajima and K. Yoshioka, Instanton counting on blowup. I. 4-dimensional pure gauge theory, Inventiones Mathematicae 162 (2005) 313–355](https://doi.org/10.1007/s00222-005-0444-1)
- [N. A. Nekrasov and A. Okounkov, Seiberg–Witten theory and random partitions, in The Unity of Mathematics, Progress in Mathematics 244 (2006) 525–596](https://doi.org/10.1007/0-8176-4467-9_15)

### Connections form an affine space, so gauge-equivariant cohomology is that of B𝒢

**Remember:** Divide a contractible space by a group and get its classifying space.

*True by definition.* MSC 14D21 (Applications of vector bundles and moduli spaces in mathematical physics (twistor theory, instantons, quantum field theory)), 55N91, 53C07. arXiv math.AG, math.DG. Level 4: research.

**Definition.** The Borel equivariant cohomology of a G-space X is H\*<sub>G</sub>(X) = H\*(EG ×<sub>G</sub> X), where EG is a contractible space with a free G-action. The classifying space is BG = EG/G. Atiyah and Bott apply this to the gauge group 𝒢 of a bundle P over a Riemann surface Σ, acting on the space 𝒜 of connections on P.

**Problem.** For a principal U(n)-bundle P over a closed Riemann surface Σ, H\*\_𝒢(𝒜) is the cohomology of B𝒢. Here B𝒢 is homotopy equivalent to the component of the mapping space Map(Σ, BU(n)) that classifies P.

**How the definition helps.** 𝒜 is an affine space, so it is contractible, and then E𝒢 ×\_𝒢 𝒜 ≃ B𝒢 by the definition of the homotopy quotient. B𝒢 is a component of Map(Σ, BU(n)) because 𝒢 acts freely on the contractible space of U(n)-equivariant maps P → EU(n) (our own). The work moves into the Yang–Mills stratification of 𝒜, which Atiyah and Bott prove is equivariantly perfect. This gives the Betti numbers of moduli spaces of stable bundles (our own).

**Wikipedia:** [Equivariant cohomology](https://en.wikipedia.org/wiki/Equivariant_cohomology). It says: “If X is contractible, it reduces to the cohomology ring of the classifying space BG”

**Sources:**

- [M. F. Atiyah and R. Bott, The Yang–Mills equations over Riemann surfaces, Philosophical Transactions of the Royal Society A 308 (1983) 523–615](https://doi.org/10.1098/rsta.1983.0017)

### Shifting the ADHM moment map level gives smooth moduli and U(1) instantons

**Remember:** A nonzero level frees the U(k) action and resolves the singularities.

*True by definition. Confidence: medium.* MSC 14D21 (Applications of vector bundles and moduli spaces in mathematical physics (twistor theory, instantons, quantum field theory)), 53C26, 14C05. arXiv math.AG, hep-th. Level 4: research.

**Definition.** ADHM data of rank r and charge k are k × k matrices B₁, B₂ and maps I: ℂʳ → ℂᵏ and J: ℂᵏ → ℂʳ. The moment maps are μ\_ℂ = \[B₁,B₂\] + IJ and μ\_ℝ = \[B₁,B₁†\] + \[B₂,B₂†\] + II† − J†J. The deformed moduli space takes μ\_ℂ = 0 and μ\_ℝ = ζ·1 with ζ ≠ 0, modulo U(k), instead of ζ = 0.

**Problem.** For ζ ≠ 0 the deformed ADHM moduli space is a smooth hyperkähler manifold of real dimension 4kr. For r = 1 it is the Hilbert scheme of k points in ℂ², so it is nonempty, although ordinary U(1) instantons of nonzero charge on ℝ⁴ do not exist.

**How the definition helps.** At a nonzero level, U(k) acts freely on the solutions, so the hyperkähler quotient is smooth of dimension 4(k² + kr) − 4k² (our own). For r = 1, the data with ζ &gt; 0 force J = 0 and make the image of I generate ℂᵏ under B₁ and B₂ (our own). Such data are exactly the ideals of colength k in ℂ\[x, y\]. The work moves into this stability argument (Nakajima's lectures, chapter 1) and into the identification of the quotient with framed sheaves on the projective plane.

**Wikipedia:** [ADHM construction](https://en.wikipedia.org/wiki/ADHM_construction). It says: “the moment map μ⃗ is set equal to the self-dual projection of the noncommutativity matrix of the spacetime times the identity matrix. In this case instantons exist even when the gauge group is U(1).”

**Sources:**

- [N. Nekrasov and A. Schwarz, Instantons on noncommutative ℝ⁴, and (2,0) superconformal six dimensional theory, Communications in Mathematical Physics 198 (1998) 689–703](https://doi.org/10.1007/s002200050490)
- [H. Nakajima, Lectures on Hilbert schemes of points on surfaces, University Lecture Series 18, American Mathematical Society (1999)](https://doi.org/10.1090/ulect/018)

### Defining good moduli spaces by exact invariants gives their geometry for free

**Remember:** Exact pushforward that keeps every function: a stack behaves like a quotient.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14D23 (Stacks and moduli problems), 14D22, 14L24. arXiv math.AG. Level 4: research.

**Definition.** A good moduli space is a map π : 𝒳 → X from an algebraic stack to an algebraic space that behaves like taking invariants. Precisely, π is quasi-compact, π∗ is exact on quasi-coherent sheaves, and 𝒪<sub>X</sub> → π∗𝒪\_𝒳 is an isomorphism.

**Problem.** Let π : 𝒳 → X be a good moduli space with X quasi-separated. Then π is surjective and universally closed, and it gives a bijection between the closed points of 𝒳 and of X. If 𝒳 is Noetherian, π is also universal for maps to algebraic spaces.

**How the definition helps.** Exactness makes images of closed substacks closed and keeps disjoint closed substacks apart, which gives universal closedness and the bijection on closed points (our own). Alper’s good moduli space theorem derives these properties and the universal property from these conditions (our own).

**Paper or page:** [J. Alper, Stacks and Moduli, Theorem 2.9 (good moduli spaces)](https://sites.math.washington.edu//~jarod/moduli.pdf). It says: “If π : 𝒳 → X is a good moduli space with X quasi-separated, then (1) π is surjective and universally closed; … In particular, π induces a bijection between closed points in 𝒳 and closed points in X”

**Sources:**

- [J. Alper, Stacks and Moduli (lecture notes), main theorem on properties of good moduli spaces](https://sites.math.washington.edu//~jarod/moduli.pdf)
- [J. Alper, Good moduli spaces for Artin stacks, Annales de l'Institut Fourier 63 (2013) 2349–2402](https://doi.org/10.5802/aif.2833)

### Derived local systems on M have virtual dimension −χ(M)·dim G

**Remember:** Count cells, multiply by dim G, and change the sign.

*True by definition. Confidence: medium.* MSC 14D23 (Stacks and moduli problems), 14A30. arXiv math.AG, math.GT. Level 4: research.

**Definition.** The derived stack of G-local systems on a finite CW complex M is the mapping stack from the constant stack of M to BG. Its tangent complex at a local system ρ is the cochain complex C•(M, ad ρ) shifted by one. Its virtual dimension is the Euler characteristic of the tangent complex.

**Problem.** The derived stack of G-local systems on M has virtual dimension −χ(M)·dim G at every point. For a closed surface of genus g this is (2g − 2)·dim G, and for a closed odd-dimensional manifold it is 0.

**How the definition helps.** The Euler characteristic of the cochains C•(M, ad ρ) is χ(M) times the rank dim 𝔤 of the local system, by counting cells, and the shift by one changes its sign (our own). The work moves into identifying the tangent complex of the mapping stack with these shifted cochains.

**nLab:** [moduli space of flat connections](https://ncatlab.org/nlab/show/moduli+space+of+flat+connections). It says: “Given a space X and a group G, a G-flat connection or G-local system is a map X → ♭BG, or equivalently a map Π(X) → BG.”

**Sources:** none listed.

### Fixed points with chosen isomorphisms give the real points of a stack

**Remember:** Fixed means fixed up to a chosen isomorphism, not fixed on the nose.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14D23 (Stacks and moduli problems), 14P25, 18N10. arXiv math.AG. Level 4: research.

**Definition.** A fixed object of a groupoid with involution σ is an object x with a chosen isomorphism φ : x → σ(x) satisfying σ(φ)φ = id<sub>x</sub>. A map (x,φ) → (y,ψ) is an arrow u with ψu = σ(u)φ.

**Problem.** Let 𝒳 be a separated Deligne–Mumford stack of finite type over ℝ, and let complex conjugation act on its complex groupoid. Then the isomorphism classes of fixed objects, with the quotient topology, are homeomorphic to the real points of 𝒳 with the real analytic topology.

**How the definition helps.** A pair (x,φ) is exactly descent data from ℂ to ℝ, so a fixed object is a real point (our own). For the classifying stack of a group of order two, one complex point has two real forms, which fixing on the nose would merge (our own). The cited fixed-locus theorem identifies the topologies.

**Paper or page:** [Topological groupoids with involution and real algebraic stacks](https://arxiv.org/abs/2504.02760v2), [Topological groupoids with involution and real algebraic stacks](https://arxiv.org/abs/2504.02760v2). It says: “We prove that when the topological groupoid with involution arises from a Deligne-Mumford stack over ℝ, this fixed locus coincides with the real locus of the stack.”

**Sources:**

- [Emiliano Ambrosi, Olivier de Gaay Fortman, Topological groupoids with involution and real algebraic stacks, arXiv:2504.02760 (2025)](https://arxiv.org/abs/2504.02760v2)

### Keeping automorphisms gives the moduli of rank n bundles the constant dimension n<sup>2</sup>(g − 1)

**Remember:** Count deformations, then subtract symmetries.

*Makes the theorem clean to state or prove.* MSC 14D23 (Stacks and moduli problems), 14H60, 14D20. arXiv math.AG. Level 4: research.

**Definition.** Fix a smooth connected projective curve X over an algebraically closed field. The moduli stack Bun<sub>n</sub> sends each test space S to the rank n vector bundles on X × S together with their isomorphisms. So a point of Bun<sub>n</sub> is a bundle with its group of automorphisms, as a vector space comes with its invertible self-maps, and Bun<sub>G</sub> does the same for principal G-bundles, with Bun<sub>n</sub> the case G = GLₙ.

**Problem.** Let X have genus g. Then Bun<sub>n</sub> is a smooth algebraic stack of dimension n<sup>2</sup>(g − 1), and for a connected reductive group G, Bun<sub>G</sub> is smooth of dimension (g − 1) dim G. For g = 0 the dimension is −n<sup>2</sup>, and the trivial bundle shows why: it has no deformations, and its automorphism group GLₙ has dimension n<sup>2</sup>.

**How the definition helps.** The dimension of a stack at a point is the dimension of the deformations minus the dimension of the automorphisms, here h<sup>1</sup>(X, End E) − h<sup>0</sup>(X, End E) (our own). The bundle End E has rank n<sup>2</sup> and degree 0, so the Riemann–Roch theorem gives n<sup>2</sup>(g − 1) for every E, while each of the two numbers jumps from bundle to bundle (our own). There are no obstructions, because H<sup>2</sup> vanishes on a curve (our own). The work is in showing that Bun<sub>n</sub> is an algebraic stack.

**Wikipedia:** [Moduli stack of principal bundles](https://en.wikipedia.org/wiki/Moduli_stack_of_principal_bundles). It says: “It is known that Bun<sub>G</sub>(X) is a smooth stack of dimension (g(X) − 1) dim G where g(X) is the genus of X.”

**Sources:** none listed.

### Regular stacks are those where every bounded coherent complex is perfect

**Remember:** Regular means every coherent sheaf has a finite vector bundle resolution.

*True by definition. Confidence: medium.* MSC 14D23 (Stacks and moduli problems), 14F08. arXiv math.AG. Level 4: research.

**Definition.** A Noetherian algebraic stack is regular if it has a smooth cover by a regular scheme. A complex on it is perfect if it is locally quasi-isomorphic to a bounded complex of vector bundles.

**Problem.** A decent, quasi-compact, locally Noetherian algebraic stack is regular exactly when every complex with bounded coherent cohomology is perfect. This is Serre’s regularity theorem moved from local rings to stacks.

**How the definition helps.** Serre’s theorem says that every finitely generated module over a regular local ring has a finite free resolution (our own). Perfectness is local for the smooth topology, so on a regular cover this theorem makes bounded coherent complexes perfect (our own). The converse needs the authors’ comparison of the cover definition with this derived test.

**Paper or page:** [Regularity and bounded t-structures for algebraic stacks](https://arxiv.org/abs/2504.02813v1). It says: “such a stack is regular if and only if all complexes with bounded and coherent cohomology are perfect. This naturally enables us to extend various statements known for schemes to algebraic stacks.”

**Sources:**

- [Timothy De Deyn, Pat Lank, Kabeer Manali Rahul, Fei Peng, Regularity and bounded t-structures for algebraic stacks, arXiv:2504.02813v1 (2025)](https://arxiv.org/abs/2504.02813v1)

### S-equivalence says exactly which semistable bundles the moduli space identifies

**Remember:** Bundles with the same stable pieces land on the same point.

*Makes the theorem clean to state or prove.* MSC 14D23 (Stacks and moduli problems), 14H60. arXiv math.AG. Level 4: research.

**Definition.** A semistable bundle has a Jordan–Hölder filtration, whose successive quotients are stable bundles of the same slope. Two semistable bundles are S-equivalent if the direct sums of these stable quotients are isomorphic. Two points of a stack are quasi-S-equivalent if filtrations, which are maps from \[𝔸¹/𝔾ₘ\], degenerate them to isomorphic associated graded points.

**Problem.** Two semistable bundles on a smooth projective curve have the same image in the moduli space exactly when they are S-equivalent. For locally reductive stacks of finite type with an adequate moduli space, the same holds with quasi-S-equivalence.

**How the definition helps.** A filtration joins a point to its associated graded point, so the moduli map gives both the same image (our own). For bundles the associated graded point is the direct sum of the stable quotients (our own). Zhang’s comparison theorem supplies the converse for locally reductive stacks (our own).

**Paper or page:** [S-equivalence for algebraic stacks](https://arxiv.org/abs/2411.04053v1). It says: “Two semistable vector bundles are identified in the adequate moduli space if and only if they are S-equivalent.”

**Sources:**

- [Xucheng Zhang, S-equivalence for algebraic stacks, arXiv:2411.04053v1 (2024)](https://arxiv.org/abs/2411.04053v1)
- [C. S. Seshadri, Space of unitary vector bundles on a compact Riemann surface, Annals of Mathematics 85 (1967)](https://doi.org/10.2307/1970444)

### A Tannakian definition makes Hecke eigenvalues local systems for the dual group

**Remember:** Eigenvalues that respect tensor products are a dual-group local system.

*True by definition. Confidence: medium.* MSC 14D24 (Geometric Langlands program (algebro-geometric aspects)), 22E57. arXiv math.AG, math.RT. Level 4: research.

**Definition.** For a group H, an H-local system on a curve X can be defined as an exact tensor functor from representations of H to local systems on X. Let Bun<sub>G</sub> be the moduli stack of G-bundles on X, with a Hecke functor H<sub>V</sub> for each representation V of the dual group ᴸG. A Hecke eigensheaf is a sheaf F on Bun<sub>G</sub> with isomorphisms H<sub>V</sub>(F) ≅ E<sub>V</sub> ⊠ F, where each E<sub>V</sub> is a local system on X.

**Problem.** The eigenvalues V ↦ E<sub>V</sub> of a Hecke eigensheaf, with their compatibilities with tensor products, form an ᴸG-local system on X.

**How the definition helps.** The compatibilities make V ↦ E<sub>V</sub> an exact tensor functor. By the Tannakian definition, rather than one by principal bundles, such a functor is an ᴸG-local system (our own). The work goes into geometric Satake, which makes the Hecke functors compose like tensor products of representations (our own). Without it, the compatibilities could not even be stated.

**nLab:** [Hecke eigensheaf](https://ncatlab.org/nlab/show/Hecke+eigensheaf). It says: “A Hecke eigensheaf is an object that is taken to a tensor-multiple of itself under the integral transform induced by a Hecke correspondence.”

**Sources:**

- [E. Frenkel, Lectures on the Langlands program and conformal field theory, in Frontiers in Number Theory, Physics, and Geometry II, Springer (2007) 387–533](https://doi.org/10.1007/978-3-540-30308-4_11)

### Bundles trivialized off finite sets make the Beilinson–Drinfeld Grassmannian factorize

**Remember:** Distinct points carry independent local data, coincident points carry one.

*True by definition.* MSC 14D24 (Geometric Langlands program (algebro-geometric aspects)), 14M15, 22E67. arXiv math.AG, math.RT. Level 4: research.

**Definition.** Fix a smooth curve X and a group G. Over points x₁, …, xₙ of X, the Beilinson–Drinfeld Grassmannian classifies G-bundles on X with a trivialization off {x₁, …, xₙ}. For n = 1 this is the affine Grassmannian at x₁.

**Problem.** Over pairwise distinct points the fibre is a product of n affine Grassmannians, and over the small diagonal it is one affine Grassmannian. More generally the fibre has one factor for each distinct point, which makes the Beilinson–Drinfeld Grassmannian a factorization space.

**How the definition helps.** Because the definition uses bundles on the whole curve, the local data sit on formal discs around the points (our own). By the Beauville–Laszlo theorem, such a bundle is the trivial bundle off the points, glued to bundles on these discs. Distinct points have disjoint discs, so the data split into one piece per point. The work moves into the Beauville–Laszlo gluing theorem.

**Wikipedia:** [Affine Grassmannian](https://en.wikipedia.org/wiki/Affine_Grassmannian). It says: “By the Beauville–Laszlo theorem, it is also possible to specify this data by fixing an algebraic curve X over k, a k-point x on X, and taking E to be a G-bundle on X<sub>A</sub>”

**Sources:**

- [Alexander Beilinson, Vladimir Drinfeld, Chiral Algebras, AMS Colloquium Publications 51 (2004)](https://doi.org/10.1090/coll/051)

### Equal Weyl groups give dual groups the same Hitchin base

**Remember:** Same Weyl group, same invariant degrees, same Hitchin base.

*True by definition.* MSC 14D24 (Geometric Langlands program (algebro-geometric aspects)), 14H60, 14H70. arXiv math.AG, hep-th. Level 4: research.

**Definition.** Let d₁, …, d<sub>r</sub> be the degrees of the basic invariant polynomials on the Lie algebra 𝔤 of a reductive group G. The Hitchin base of G on a curve X is ⊕ᵢ H⁰(X, K<sup>dᵢ</sup>), where K is the canonical bundle.

**Problem.** A reductive group G and its Langlands dual ᴸG have isomorphic Hitchin bases. So their Hitchin fibrations sit over the same space.

**How the definition helps.** By Chevalley's theorem, the invariant polynomials on 𝔤 are the Weyl-group invariants on a Cartan subalgebra 𝔱. The dual group has Cartan subalgebra 𝔱\* with the same Weyl group acting dually (our own). A finite reflection group has the same invariant degrees on a representation and on its dual, so the degrees dᵢ and the bases agree (our own). The work moves into the Donagi–Pantev theorem that the generic fibres over a common point are dual abelian varieties (our own summary).

**nLab:** [Kapustin-Witten TQFT](https://ncatlab.org/nlab/show/Kapustin-Witten+TQFT). It says: “S-duality manifests as mirror symmetry between ℳ<sub>H</sub>(G) and ℳ<sub>H</sub>(ᴸG), where ᴸG is the Langlands dual group of G.”

**Sources:**

- [R. Donagi, T. Pantev, Langlands duality for Hitchin systems, Inventiones mathematicae 189 (2012) 653–735](https://doi.org/10.1007/s00222-012-0373-8)
- [A. Kapustin, E. Witten, Electric-magnetic duality and the geometric Langlands program, Communications in Number Theory and Physics 1 (2007) 1–236](https://doi.org/10.4310/CNTP.2007.v1.n1.a1)

### Feigin–Frenkel duality inverts the shifted level, so the Virasoro charge is the same at t and 1/t

**Remember:** Twist by a level on one side, and by the inverse level on the dual side.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14D24 (Geometric Langlands program (algebro-geometric aspects)), 17B69, 81R10. arXiv math.AG, math.QA. Level 4: research.

**Definition.** A twisted D-module on Bun<sub>G</sub> is a module over the differential operators that act on sections of a power of a line bundle, where the power may be any complex number. The twist is measured by a level, an invariant symmetric bilinear form on the Lie algebra of G, which is one number for a simple group. Quantum geometric Langlands is the conjecture that the twisted D-modules on Bun<sub>G</sub> at a level are equivalent to the twisted D-modules on Bun of the dual group at the dual level, which after a shift by the critical level is the inverse of the level, up to a sign and a factor fixed by conventions.

**Problem.** Feigin and Frenkel proved a local form of this duality. For a simple Lie algebra 𝔤 and a generic level k, the W-algebra of 𝔤 at level k is isomorphic to the W-algebra of the Langlands dual Lie algebra at the level ǩ with r(k + h<sup>∨</sup>)(ǩ + ȟ<sup>∨</sup>) = 1, where h<sup>∨</sup> and ȟ<sup>∨</sup> are the dual Coxeter numbers of the two algebras and r is the largest number of lines joining two nodes of the Dynkin diagram. For 𝔰𝔩₂ the W-algebra is the Virasoro algebra of central charge 13 − 6t − 6/t with t = k + 2, which is the same for t and 1/t.

**How the definition helps.** The level is what makes the duality statable, since without a twist there is no parameter to invert (our own). For 𝔰𝔩₂ the check is one line: the Virasoro algebra depends only on its central charge, and the quoted formula at N = 2 gives 1 − 6(1/t + t − 2) = 13 − 6t − 6/t (our own). The link from this local theorem to the conjecture on Bun<sub>G</sub> is our own remark. The quoted paper of Zhao builds the space of levels and the twisted D-modules for every level, and the work for general 𝔤 is the proof of Feigin and Frenkel.

**Wikipedia:** [W-algebra](https://en.wikipedia.org/wiki/W-algebra). It says: “The central charge of the W(N) algebra is given in terms of the level k of the affine Lie algebra by c<sub>W(N)</sub> = (N − 1)(1 − N(N + 1)(1/(k + N) + k + N − 2))”

**Paper or page:** [Quantum parameters of the geometric Langlands theory](https://arxiv.org/abs/1708.05108). It says: “whose module categories give rise to twisted D-modules on Bun<sub>G</sub> as well as quasi-coherent sheaves on the DG stack LocSys<sub>G</sub>”

**Sources:**

- [Yifei Zhao, Quantum parameters of the geometric Langlands theory (2017)](https://arxiv.org/abs/1708.05108)
- [B. Feigin, E. Frenkel, Duality in W-algebras, Internat. Math. Res. Notices 1991, no. 6, 75–82](https://doi.org/10.1155/S1073792891000119)

### Hecke eigensheaves state geometric Langlands for GLₙ, where a local system is the eigenvalue

**Remember:** Tv = λv, with a sheaf for v and a fibre of a local system for λ.

*Makes the theorem clean to state or prove.* MSC 14D24 (Geometric Langlands program (algebro-geometric aspects)), 11R39. arXiv math.AG, math.RT. Level 4: research.

**Definition.** Let E be a local system of rank n on a curve X. A Hecke eigensheaf with eigenvalue E is a nonzero sheaf F on Bun<sub>n</sub> with an isomorphism H(F) ≅ E ⊠ F, where H is the standard Hecke functor taken at all points of X at once. At one point x it reads H<sub>x</sub>(F) ≅ E<sub>x</sub> ⊗ F, which is Tv = λv with the fibre E<sub>x</sub> in the place of the number λ.

**Problem.** Let X be a smooth, projective, geometrically connected curve over a finite field. Let E be an ℓ-adic local system of rank n on X that stays irreducible over the algebraic closure of the field. Then there is a perverse sheaf on Bun<sub>n</sub>, irreducible on each connected component, that is a Hecke eigensheaf with eigenvalue E.

**How the definition helps.** The theorem says that every eigenvalue of this kind has an eigenvector, so it cannot be stated without the definition. A number cannot record how the eigenvalue changes with x, and the local system E does (our own). Deligne proved the case n = 1 and Drinfeld the case n = 2. Frenkel, Gaitsgory and Vilonen reduced the general case to a vanishing statement and proved that over finite fields with results of Lafforgue, and Gaitsgory later proved the vanishing statement in general (our own summary).

**Wikipedia:** [Geometric Langlands correspondence](https://en.wikipedia.org/wiki/Geometric_Langlands_correspondence). It says: “The geometric Langlands conjecture was proved for GL(1) by Pierre Deligne and for GL(2) by Drinfeld in 1983.”

**Paper or page:** [On the geometric Langlands conjecture](https://arxiv.org/abs/math/0012255). It says: “we prove this vanishing conjecture, and hence the geometric Langlands conjecture, in the case when the ground field is finite”

**Sources:**

- [E. Frenkel, D. Gaitsgory, K. Vilonen, On the geometric Langlands conjecture, J. Amer. Math. Soc. 15 (2002)](https://doi.org/10.1090/S0894-0347-01-00388-5)
- [V. G. Drinfeld, Two-dimensional ℓ-adic representations of the fundamental group of a curve over a finite field and automorphic forms on GL(2), Amer. J. Math. 105 (1983)](https://doi.org/10.2307/2374382)
- [D. Gaitsgory, On a vanishing conjecture appearing in the geometric Langlands correspondence (2002)](https://arxiv.org/abs/math/0204081)

### Multiplicative local systems on the Picard variety are Hecke eigensheaves for GL₁

**Remember:** Translation by 𝒪(x) multiplies a character sheaf by its value at 𝒪(x).

*True by definition.* MSC 14D24 (Geometric Langlands program (algebro-geometric aspects)), 14H40. arXiv math.AG, math.NT. Level 4: research.

**Definition.** For G = GL₁, bundles are line bundles, so Bun<sub>G</sub> is the Picard variety Pic(X). The Hecke functor at a point x pulls back along L ↦ L ⊗ 𝒪(x). A character sheaf on Pic(X) is a rank-one local system A with m\*A ≅ A ⊠ A, where m is tensor product of line bundles.

**Problem.** Let E be a rank-one local system on a smooth projective curve X, and let A be a character sheaf on Pic(X) whose pullback along x ↦ 𝒪(x) is E. Then A is a Hecke eigensheaf with eigenvalue E, which means that the Hecke functor at each point x sends A to E<sub>x</sub> ⊗ A.

**How the definition helps.** Multiplicativity turns the Hecke functor at x, pullback by translation by 𝒪(x), into tensoring with the stalk of A at 𝒪(x), which is E<sub>x</sub> (our own). The work is Deligne's construction of A from E (our own summary). For d &gt; 2g − 2, the map Sym<sup>d</sup> X → Pic<sup>d</sup>(X) has projective spaces as fibres, so the d-th symmetric power of E descends to Pic<sup>d</sup>(X).

**nLab:** [Hecke correspondence](https://ncatlab.org/nlab/show/Hecke+correspondence). It says: “instead of X₀ we have the Hecke stack Hck, which parametrizes pairs of bundles ℰ₁, ℰ₂ together with a modification which is an isomorphism between ℰ₁ and ℰ₂ away from some points”

**Wikipedia:** [Geometric Langlands correspondence](https://en.wikipedia.org/wiki/Geometric_Langlands_correspondence). It says: “The geometric Langlands conjecture was proved for GL(1) by Pierre Deligne and for GL(2) by Drinfeld in 1983.”

**Sources:**

- [E. Frenkel, Lectures on the Langlands program and conformal field theory, in Frontiers in Number Theory, Physics, and Geometry II, Springer (2007) 387–533](https://doi.org/10.1007/978-3-540-30308-4_11)

### Nilpotent singular support makes the geometric Langlands equivalence true

**Remember:** Add only sheaves with nilpotent singular support, and the sides match.

*Makes the theorem clean to state or prove.* MSC 14D24 (Geometric Langlands program (algebro-geometric aspects)), 14F10, 14D23. arXiv math.AG, math.RT. Level 4: research.

**Definition.** The nilpotent spectral category consists of ind-coherent sheaves on the derived stack of Langlands-dual de Rham local systems whose singular support lies in the global nilpotent cone. Singular support measures how far a sheaf is from quasi-coherent, so this adds to quasi-coherent sheaves only the nilpotent directions.

**Problem.** Fix a connected reductive group and a smooth projective complex curve. The de Rham geometric Langlands equivalence identifies the half-canonically twisted D-modules on the bundle stack with the nilpotent spectral category.

**How the definition helps.** Quasi-coherent sheaves alone are too few, as Lafforgue’s example with SL₂ on ℙ¹ shows (our own summary). Nilpotent singular support adds exactly the objects the automorphic side needs (our own). The proof of the geometric Langlands conjecture gives the equivalence (our own).

**nLab:** [geometric Langlands correspondence](https://ncatlab.org/nlab/show/geometric+Langlands+correspondence). It says: “A refined formulation of the conjecture due to Arinkin &amp; Gaitsgory 12, meant to fix this failure, replaces plain quasicoherent sheaves with certain "nilpotent" ind-objects of quasicoherent sheaves”

**Sources:**

- [D. Arinkin, D. Gaitsgory, Singular support of coherent sheaves, and the geometric Langlands conjecture, arXiv:1201.6343 (2012)](https://arxiv.org/abs/1201.6343)
- [D. Gaitsgory, S. Raskin, Proof of the geometric Langlands conjecture I: construction of the functor, arXiv:2405.03599 (2024)](https://arxiv.org/abs/2405.03599)

### Pull and push along the Hecke correspondence gives the Hecke operator on Frobenius traces

**Remember:** Pull back to the edges, then push forward to the other end.

*True by definition. Confidence: medium.* MSC 14D24 (Geometric Langlands program (algebro-geometric aspects)), 11F25. arXiv math.AG, math.RT. Level 4: research.

**Definition.** The Hecke operator at x sends a function f on bundles to the function whose value at E is the sum of f(E′) over the allowed modifications E′ of E at x. This is multiplication by the matrix that counts edges. The Hecke functor H<sub>x</sub> does the same to a sheaf F on Bun<sub>n</sub>: it pulls F back to the Hecke correspondence along the map to E′ and pushes it forward along the map to E, with compact supports and a shift and twist that we omit.

**Problem.** Let the curve be smooth, projective and geometrically connected over a finite field, let x be a rational point, and let F be a complex of ℓ-adic sheaves on Bun<sub>n</sub> whose trace-of-Frobenius function on bundles is f<sub>F</sub>. Then the function of H<sub>x</sub>(F) is the Hecke operator at x applied to f<sub>F</sub>, up to the sign and power of q that come from the shift and twist.

**How the definition helps.** Defining the Hecke functor by pull and push, rather than stalk by stalk, makes the comparison follow from two general rules (our own). Pull back turns a function into its composite with the map, and push forward sums over the rational points of each fibre, by the Grothendieck–Lefschetz trace formula and proper base change (our own). The fibre over E is the projective space of modifications of E, so the sum is the sum over neighbours, and no matrix entries are computed (our own).

**Wikipedia:** [Hecke eigensheaf](https://en.wikipedia.org/wiki/Hecke_eigensheaf). It says: “It is an object that is a tensor-multiple of itself when formed under the integral transform of a Hecke correspondence.”

**Sources:**

- [Edward Frenkel, Lectures on the Langlands Program and Conformal Field Theory (2005)](https://arxiv.org/abs/hep-th/0512172)

### Generalized pairs make adjunction hold for log canonical centers of any codimension

**Remember:** Restricting to a center leaves a boundary plus a nef moduli part.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14E30 (Minimal model program (Mori theory, extremal rays)), 14B05. arXiv math.AG. Level 4: research.

**Definition.** A generalized pair on a normal variety Z is a boundary divisor B plus a nef part M, with K<sub>Z</sub>+B+M ℝ-Cartier. Here M is the pushforward of a nef ℝ-Cartier divisor on a higher birational model. The pair is generalized log canonical if, after pullback with the nef data to every higher model, all boundary coefficients are at most one.

**Problem.** Let W be a log canonical center of a pair (X, Δ), of any codimension, with normalization Z. Then (X, Δ) is log canonical near W exactly when the induced generalized pair on Z is generalized log canonical (Fujino–Hashizume).

**How the definition helps.** Adjunction along the normalization ν : Z → W gives a generalized pair on Z with ν\*(K<sub>X</sub>+Δ) ∼ℝ K<sub>Z</sub>+B+M (our own). Adjunction to a center of high codimension produces the nef moduli part M, which a plain boundary cannot record (our own). Fujino–Hashizume prove that generalized log canonicity of this pair matches log canonicity of (X, Δ) near W.

**Paper or page:** [Adjunction and inversion of adjunction](https://arxiv.org/abs/2105.14531v2), [Adjunction and inversion of adjunction](https://arxiv.org/abs/2105.14531v2). It says: “We establish adjunction and inversion of adjunction for log canonical centers of arbitrary codimension in full generality.”

**Sources:**

- [Osamu Fujino, Kenta Hashizume, Adjunction and inversion of adjunction, arXiv:2105.14531v2 (2022)](https://arxiv.org/abs/2105.14531v2)

### Adequate modules repair the failure of quasi-coherent modules on big sites

**Remember:** Make kernels part of the definition, then divide by the parasites.

*Rules out counterexamples. Confidence: medium.* MSC 14F06 (Sheaves in algebraic geometry), 18E10. arXiv math.AG, math.CT. Level 4: research.

**Definition.** On the big site of S, a quasi-coherent sheaf F on S gives the module that sends f : T → S to Γ(T, f\*F). An adequate module is, locally on S, the kernel of a map between two such modules. It is parasitic if it vanishes on every flat S-scheme.

**Problem.** Adequate modules on the big site form an abelian category, and the inclusion into all 𝒪-modules is exact. Quasi-coherent sheaves on S are the Serre quotient of adequate modules by parasitic ones.

**How the definition helps.** Quasi-coherent modules on the big site are not closed under kernels, because base change is not exact (our own). Multiplication by p over ℤ has a kernel that vanishes on flat schemes but not over 𝔽ₚ, so it is parasitic (our own). The theorem on adequate functors gives the exact abelian category and identifies the quotient by parasitic modules with quasi-coherent sheaves.

**Paper or page:** [Adequate, Lemma 46.5.11](https://stacks.math.columbia.edu/tag/06VQ), [Adequate, Lemma 46.6.2](https://stacks.math.columbia.edu/tag/06ZN). It says: “The subcategory 𝒞 ⊂ Adeq(𝒪) of parasitic adequate modules is a Serre subcategory. Moreover, the functor v induces an equivalence of categories Adeq(𝒪) / 𝒞 = QCoh(𝒪<sub>S</sub>).”

**Sources:** none listed.

### Codim-2-saturated surfaces can be rebuilt from their reflexive sheaves

**Remember:** Reflexive sheaves ignore single points, so fill in every missing point first.

*Rules out counterexamples.* MSC 14F06 (Sheaves in algebraic geometry), 14J17. arXiv math.AG. Level 4: research.

**Definition.** A normal surface X is codim-2-saturated if every open embedding of X into a normal surface with finite complement is an isomorphism. A reflexive sheaf is a coherent sheaf that equals its double dual.

**Problem.** Every normal surface has a canonical codim-2-saturated model. This model can be rebuilt from the category of reflexive sheaves on the surface.

**How the definition helps.** Reflexive sheaves extend uniquely across finitely many points, so the definition removes exactly the surfaces they cannot tell apart. In our own example, the affine plane with and without the origin have equivalent categories of reflexive sheaves. The proof shows that the category is quasi-abelian and uses weakly localising Serre subcategories.

**Paper or page:** [Reconstruction of a surface from the category of reflexive sheaves](https://arxiv.org/abs/2302.04635v3). It says: “We reconstruct the codim-2-saturated model of a normal surface X from the additive category of reflexive sheaves on X.”

**Sources:**

- [Agnieszka Bodzenta, Alexey Bondal, Reconstruction of a surface from the category of reflexive sheaves, arXiv:2302.04635v3 (2023)](https://arxiv.org/abs/2302.04635v3)

### Reflexive pullbacks push back unchanged

**Remember:** Take the double dual before pushing back.

*True by definition.* MSC 14F06 (Sheaves in algebraic geometry), 32C35. arXiv math.AG. Level 4: research.

**Definition.** A coherent sheaf is reflexive if it equals its double dual. The reflexive pullback of a sheaf is the double dual of its ordinary pullback.

**Problem.** Let f be a proper birational morphism between normal varieties and F a reflexive coherent sheaf on the target. Then the pushforward along f of the reflexive pullback of F is F.

**How the definition helps.** Off a closed set Z of codimension at least two in the target, f is an isomorphism, so the two sheaves agree there (our own). Sections of the pushforward over U then sit between F(U) and F(U minus Z) (our own). A reflexive sheaf on a normal variety is determined by its sections off Z, so these two are equal and the pushforward is F (our own).

**Paper or page:** [Rational singularities and q-birational morphism](https://arxiv.org/abs/2301.04262v5). It says: “Suppose that $\\mathcal {F}$ is any reflexive sheaf on $X$. Then $\\mathcal {F}\\cong f\_\*(f<sup>\*\\mathcal</sup> {F})<sup>DD</sup>$.”

**Sources:**

- [Donghyeon Kim, Rational singularities and q-birational morphism, Lemma 3.6 (2024 preprint)](https://arxiv.org/abs/2301.04262v5)

### Sheaves on the generic fiber are sheaves on the family modulo torsion

**Remember:** Kill what vanishes at the generic point.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F06 (Sheaves in algebraic geometry), 18E35, 14F08. arXiv math.AG, math.CT. Level 4: research.

**Definition.** For a finite-type family over a noetherian integral domain R, an R-torsion coherent sheaf is one whose restriction to the generic fibre vanishes. The Serre quotient by these sheaves inverts maps with R-torsion kernel and cokernel.

**Problem.** For a smooth separated finite-type family over a regular noetherian domain R, coherent sheaves on the generic fibre form the Serre quotient by R-torsion sheaves.

**How the definition helps.** Restriction to the generic fibre kills exactly the R-torsion sheaves (our own). Coherent localization extends generic sheaves and morphisms after clearing denominators, giving the equivalence with the Serre quotient (our own).

**Paper or page:** [Categorical generic fiber](https://arxiv.org/abs/2111.00239v4), [Categorical generic fiber](https://arxiv.org/abs/2111.00239v4). It says: “For flat proper families of algebraic varieties with a smooth fiber, we describe the abelian category of coherent sheaves on the generic fiber as a Serre quotient.”

**Sources:**

- [Hayato Morimura, Categorical generic fiber, arXiv:2111.00239 (2024)](https://arxiv.org/abs/2111.00239v4)

### The functor of points defines quasicoherent sheaves on stacks

**Remember:** Assign modules on affines and identify each base change with its pullback.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F06 (Sheaves in algebraic geometry), 14A20, 14A30. arXiv math.AG. Level 4: research.

**Definition.** A quasicoherent sheaf on a presheaf X on affine schemes assigns an R-module M<sub>R</sub> to each map Spec R → X. It also gives coherent identifications S ⊗<sub>R</sub> M<sub>R</sub> ≃ M<sub>S</sub> for each base change R → S. The category QC(X) of these sheaves is the limit of the module categories over all maps Spec R → X.

**Problem.** For a scheme X, QC(X) agrees with the classical category of quasicoherent sheaves. The same definition applies to any presheaf or stack, including ind-schemes and derived stacks.

**How the definition helps.** The definition uses only maps from affine schemes, so it applies to any presheaf or stack, and each ingredient has a derived version. Descent theorems do the real work. They show that the limit agrees with the classical category on schemes and behaves well for flat covers of stacks (Hollander).

**nLab:** [quasicoherent sheaf](https://ncatlab.org/nlab/show/quasicoherent+sheaf). It says: “all notions involved, sheaf, stack, morphism of stacks, have natural, immediate and well understood generalizations to higher category theory.”

**Sources:**

- [Sharon Hollander, Descent for quasi-coherent sheaves on stacks, Algebraic and Geometric Topology 7 (2007) 411–438, arXiv:0708.2475](https://arxiv.org/abs/0708.2475)

### A shift Serre functor makes Calabi–Yau semiorthogonal decompositions trivial

**Remember:** When the Serre functor is a shift, one-way orthogonality becomes two-way.

*True by definition.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 18G80, 14J32. arXiv math.AG, math.CT. Level 4: research.

**Definition.** A semiorthogonal decomposition ⟨A,B⟩ consists of full triangulated subcategories satisfying Hom(b,a)=0 for every b ∈ B and a ∈ A. Each object x must fit into a triangle b → x → a → b\[1\] with b ∈ B and a ∈ A.

**Problem.** Let X be a connected smooth projective variety of dimension n with trivial canonical bundle. Then every semiorthogonal decomposition ⟨A, B⟩ of Dᵇ(X) has A = 0 or B = 0.

**How the definition helps.** Triviality of the canonical bundle makes the Serre functor the shift \[n\] (our own). Serre duality gives Hom(a,b) ≅ Hom(b,a\[n\])\* = 0, since A contains a\[n\] (our own). The decomposition is therefore orthogonal, and connectedness excludes a nontrivial orthogonal decomposition.

**Wikipedia:** [Semiorthogonal decomposition](https://en.wikipedia.org/wiki/Semiorthogonal_decomposition). It says: “for an (irreducible) smooth projective variety X over a field, the bounded derived category Dᵇ(X) of coherent sheaves never has a nontrivial orthogonal decomposition”

**Sources:**

- [A. I. Bondal and M. M. Kapranov, Representable functors, Serre functors, and mutations, Mathematics of the USSR-Izvestiya 35 (1990) 519–541](https://doi.org/10.1070/IM1990v035n03ABEH000716)

### An ample or anti-ample canonical bundle leaves only the standard autoequivalences

**Remember:** Autoequivalences must permute points and line bundles, so they come from geometry.

*Rules out counterexamples.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 18G80. arXiv math.AG, math.CT. Level 4: research.

**Definition.** Point objects and invertible objects are defined from the triangulated structure and the Serre functor S alone. A point object P has S(P) ≅ P\[n\], End(P) = k and Hom(P,P\[i\]) = 0 for i &lt; 0. An invertible object L has, for each point object P, exactly one i with Hom(L,P\[i\]) nonzero, and that space has dimension one.

**Problem.** Let X be a connected smooth projective variety over an algebraically closed field k with ample or anti-ample canonical bundle. Every k-linear exact autoequivalence of Dᵇ(X) is a composite of pullback by an automorphism, tensor with a line bundle and a shift, so their group is (Pic(X) ⋊ Aut(X)) × ℤ.

**How the definition helps.** Ample or anti-ample canonical bundle identifies point objects with shifted skyscrapers and invertible objects with shifted line bundles. These intrinsic tests are preserved by k-linear equivalences (our own). Bondal–Orlov reconstruction identifies the residual equivalence after removing the shift and line bundle twist with pullback by an automorphism (our own). Without ampleness the statement fails: on an elliptic curve the Fourier–Mukai transform sends skyscrapers to line bundles (our own).

**nLab:** [Bondal-Orlov reconstruction theorem](https://ncatlab.org/nlab/show/Bondal-Orlov+reconstruction+theorem). It says: “If all point objects of Dᵇ(X), for a smooth projective variety X, are translations of skyscraper sheaves of closed points, then all invertible objects of Dᵇ(X) are translations of invertible sheaves on X.”

**Wikipedia:** [Derived noncommutative algebraic geometry](https://en.wikipedia.org/wiki/Derived_noncommutative_algebraic_geometry). It says: “One nice application of the proof of this theorem is the identification of autoequivalences of the derived category of a smooth projective variety with ample (anti-)canonical sheaf.”

**Sources:**

- [A. Bondal and D. Orlov, Reconstruction of a variety from the derived category and groups of autoequivalences, Compositio Mathematica 125 (2001) 327–344](https://doi.org/10.1023/A:1002470302976)

### Composing kernels reduces Mukai's equivalence to cohomology of the Poincaré bundle

**Remember:** Convolve the Poincaré bundle with itself and get the antidiagonal.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 14K05, 18G80. arXiv math.AG, math.CT. Level 4: research.

**Definition.** Let A be an abelian variety of dimension g with dual Â, and let P be the normalized Poincaré bundle on A × Â. Its restriction to A × {ξ} is the line bundle ξ. The Fourier–Mukai transform S sends a complex F on A to Rp₂∗(p₁\*F ⊗ P), and the reverse transform Ŝ uses P with its factors exchanged.

**Problem.** The composite of S and Ŝ is (−1)\* \[−g\], the pullback by x ↦ −x followed by a shift by −g. In particular S is an equivalence from Dᵇ(A) to Dᵇ(Â) (Mukai).

**How the definition helps.** The composite is a transform whose kernel at (a,b) computes the cohomology of the line bundle on Â given by a+b (our own). A nontrivial algebraically trivial line bundle has no cohomology, so the kernel lives on the antidiagonal (our own). Mukai’s calculation identifies it with the antidiagonal’s structure sheaf shifted by −g (our own).

**Wikipedia:** [Fourier–Mukai transform](https://en.wikipedia.org/wiki/Fourier%E2%80%93Mukai_transform). It says: “The Fourier–Mukai transformation is nearly involutive”

**Sources:**

- [S. Mukai, Duality between D(X) and D(X̂) with its application to Picard sheaves, Nagoya Mathematical Journal 81 (1981) 153–175](https://doi.org/10.1017/S002776300001922X)
- [D. Huybrechts, Fourier–Mukai Transforms in Algebraic Geometry, Oxford University Press (2006)](https://doi.org/10.1093/acprof:oso/9780199296866.001.0001)

### Covers for a six-functor formalism are covers of Gestalten

**Remember:** Descent for sheaves with compact support is surjectivity after transmutation.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 18F10, 14A30. arXiv math.AG, math.CT. Level 4: research.

**Definition.** Let D be a six-functor formalism on a category C, and let \[X\]<sub>D</sub> be the transmutation of X, a Gestalt whose level-one category is D(X). A family of maps Y<sub>i</sub> → X satisfies universal !-descent if, after every pullback, D(X) is the limit of the categories D on the Čech nerve of the family, taken along the exceptional pullback functors.

**Problem.** If a family Y<sub>i</sub> → X satisfies universal !-descent, then the map from the disjoint union of the Gestalten \[Y<sub>i</sub>\]<sub>D</sub> to \[X\]<sub>D</sub> is an effective epimorphism. So the transmutation extends to the countably presented sheaves for the D-topology, the Grothendieck topology that Scholze's earlier six-functor lectures attach to D, and the extension preserves countable colimits and finite limits.

**How the definition helps.** A 1-étale map of Gestalten is surjective exactly when a certain colimit over its Čech nerve, formed in the level-two category, is the unit. For a transmutation the level-two category is the category of kernels, which is generated by the objects that come from C. Testing the colimit against these objects gives the !-descent condition, so !-descent gives a cover. For an uncountable family, the unit is countably compact, so a countable subfamily already gives a cover. The work is in the general criterion for surjectivity of suave maps. The D-topology was first introduced as extra structure for each D; the notes remark that it was secretly the canonical topology of Gestalten.

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “one was actually secretly already seeing the canonical topology on Gestalten.”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)

### Defining Hochschild homology through the category makes Hodge diagonals derived invariants

**Remember:** An invariant of the category cannot tell derived equivalent varieties apart.

*True by definition.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 16E40, 14A22. arXiv math.AG, math.KT. Level 4: research.

**Definition.** Define the Hochschild homology HH\_\*(X) of a smooth projective variety X as the Hochschild homology of its dg category of perfect complexes. Then it depends only on that category up to quasi-equivalence.

**Problem.** Let smooth projective complex varieties X and Y have equivalent bounded derived categories. Then for every integer i, the sums of Hodge numbers h<sup>(p,q)</sup> with p − q = i agree for X and Y.

**How the definition helps.** The categorical definition makes HH\_\* the same for X and Y once the equivalence lifts to dg categories (our own). Orlov's theorem gives the lift, since the equivalence is a Fourier–Mukai transform. Then the Hochschild–Kostant–Rosenberg isomorphism HH<sub>i</sub>(X) ≅ ⊕\_(p−q=i) H<sup>q</sup>(X, Ωᵖ) finishes the proof (Căldăraru).

**nLab:** [cyclic homology](https://ncatlab.org/nlab/show/cyclic+homology). It says: “Like Hochschild homology, cyclic homology is an additive invariant of dg-categories or stable infinity-categories, in the sense of noncommutative motives.”

**Wikipedia:** [Hochschild homology](https://en.wikipedia.org/wiki/Hochschild_homology). It says: “In the smooth case, i.e. for a smooth algebra A, the Hochschild-Kostant-Rosenberg theorem states there is an isomorphism Ωⁿ\_(A/k) ≅ HH<sub>n</sub>(A/k) for every n ≥ 0.”

**Sources:**

- [Andrei Căldăraru, The Mukai pairing II: the Hochschild–Kostant–Rosenberg isomorphism, Advances in Mathematics 194 (2005) 34–66](https://doi.org/10.1016/j.aim.2004.05.012)

### Defining mutations as projections keeps exceptional pairs exceptional

**Remember:** Mutate by projecting away from E, and the pair stays exceptional.

*True by definition. Confidence: medium.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 18G80. arXiv math.AG, math.CT. Level 4: research.

**Definition.** An exceptional pair (E,F) has RHom(E,E) = RHom(F,F) = k and RHom(F,E) = 0. Its left mutation L<sub>E</sub>(F) is the cone of evaluation RHom(E,F) ⊗ E → F, which removes from F exactly the part that E sees.

**Problem.** If (E, F) is an exceptional pair, then (L<sub>E</sub>(F), E) is again an exceptional pair, and it generates the same subcategory as (E, F). Repeating mutations along a full exceptional collection gives an action of the braid group on such collections.

**How the definition helps.** Applying RHom(E,−) to the defining triangle gives RHom(E, L<sub>E</sub>(F)) = 0, and the other two checks follow the same way (our own). The triangle recovers either pair from the other, so they generate the same subcategory (our own). The braid action uses the braid relations theorem for mutations (our own).

**Paper or page:** [Full exceptional collections on Fano threefolds and groups generated by spherical twists on K3 surfaces](https://arxiv.org/abs/2412.06023). It says: “Then the action of the semidirect product B₄ ⋌ ℤ⁴ by mutations and shifts on the set of full exceptional collections in 𝒟ᵇ(X) is transitive and free.”

**Sources:**

- [A. I. Bondal and M. M. Kapranov, Representable functors, Serre functors, and mutations, Mathematics of the USSR-Izvestiya 35 (1990) 519–541](https://doi.org/10.1070/IM1990v035n03ABEH000716)

### Defining spherical twists by cones makes them Picard–Lefschetz reflections on K-theory

**Remember:** The class of a cone is a difference, so the twist subtracts copies of S.

*True by definition.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 53D37, 14D05. arXiv math.AG, math.SG. Level 4: research.

**Definition.** An object S of an n-Calabi–Yau category is spherical when Ext\*(S, S) is isomorphic to the cohomology of the n-sphere. Seidel and Thomas define the twist T<sub>S</sub>(F) as the cone of the evaluation map Hom•(S, F) ⊗ S → F.

**Problem.** On the Grothendieck group, the twist acts by \[T<sub>S</sub> F\] = \[F\] − χ(S, F)\[S\], where χ is the Euler form Σᵢ (−1)ⁱ dim Extⁱ. For even n, χ(S, S) = 2 and the twist acts as the reflection in \[S\], the algebraic Picard–Lefschetz formula.

**How the definition helps.** In an exact triangle A → F → T<sub>S</sub> F, the classes satisfy \[T<sub>S</sub> F\] = \[F\] − \[A\] (our own). The class of Hom•(S, F) ⊗ S is χ(S, F)\[S\], the Euler characteristic of a graded vector space times \[S\] (our own). The work moves into Seidel and Thomas's theorem that T<sub>S</sub> is an autoequivalence, and into Seidel's comparison with Dehn twists.

**nLab:** [Picard-Lefschetz theory](https://ncatlab.org/nlab/show/Picard-Lefschetz+theory). It says: “The starting point is the Picard-Lefschetz formula describing monodromy at a critical point.”

**Sources:**

- [Paul Seidel and Richard Thomas, Braid group actions on derived categories of coherent sheaves, Duke Mathematical Journal 108 (2001) 37–108](https://doi.org/10.1215/S0012-7094-01-10812-0)

### Every six-functor formalism is quasi-coherent sheaves on a Gestalt

**Remember:** Build the Gestalt whose level-one category is D(X), then read D back off.

*True by definition.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 14A30, 18N65. arXiv math.AG, math.CT. Level 4: research.

**Definition.** A six-functor formalism D on a category C of spaces gives each X a presentable category D(X) with a tensor product, with pullbacks and with pushforwards with compact support, and these satisfy base change. Its category of kernels K<sub>D</sub> has the objects of C as objects and D(X × Y) as the category of maps from X to Y. The transmutation of X is the Gestalt \[X\]<sub>D</sub> of the Stefanich ring (D(X), K<sub>D,X</sub>, …), where K<sub>D,X</sub> is the category of kernels over X and the higher terms repeat the construction. The construction is due to Stefanich.

**Problem.** The functor X ↦ \[X\]<sub>D</sub> from C to Gestalten preserves finite limits. For every map f in C, the map \[f\]<sub>D</sub> is 1-étale and 1-proper. The level-one category of functions on \[X\]<sub>D</sub> is D(X), with its pullbacks and its tensor product. So the pullback and tensor part of D is the composite of the transmutation and the functor that takes a Gestalt to its level-one category, its “quasi-coherent sheaves”.

**How the definition helps.** The Stefanich ring is built with D(X) at level one, so the last statement holds by construction. Before, such factorizations were found one formalism at a time, for example D-modules through the de Rham stack (our own example). With Gestalten as the geometric objects, the factorization always exists and involves no choice. The work is in showing that the iterated categories of kernels form a Stefanich ring and that fibre products go to fibre products. The second point needs the higher levels, because a Künneth formula can fail at the level of kernels. Whether the !-functors can also be read off the Gestalt is only partly answered in the notes.

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “in fact completely canonical, when taking Gestalten as the notion of geometric objects”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)
- [G. Stefanich, Categorification of sheaf theory, arXiv:2511.09553 (2025)](https://arxiv.org/abs/2511.09553)

### Point objects let Dᵇ(X) determine X with ample or anti-ample ω

**Remember:** Points are defined inside the category, so equivalences must match points.

*Rules out counterexamples.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 18G80. arXiv math.AG, math.CT. Level 4: research.

**Definition.** For a smooth projective n-fold with Serre functor S, a point object P satisfies S(P) ≅ P\[n\], End(P) is a field, and Hom(P,P\[i\])=0 for i&lt;0.

**Problem.** Let X and Y be smooth projective varieties over an algebraically closed field k, with canonical bundle of X ample or anti-ample. A k-linear exact equivalence Dᵇ(X) ≃ Dᵇ(Y) implies X ≅ Y.

**How the definition helps.** When the canonical bundle or its inverse is ample, the point objects are exactly the shifted skyscraper sheaves, and every equivalence preserves point objects. Bondal–Orlov reconstruct the section ring using the Serre functor or its inverse, choosing the ample direction (our own). Taking Proj recovers the variety (our own). Without ampleness the statement fails: an abelian variety and its dual are derived equivalent but generally not isomorphic.

**nLab:** [Bondal-Orlov reconstruction theorem](https://ncatlab.org/nlab/show/Bondal-Orlov+reconstruction+theorem). It says: “Bondal and Orlov show how to reconstruct a smooth variety from its derived category of coherent sheaves when its canonical sheaf is ample or anti-ample, using only the graded structure (i.e. the translation functor).”

**Wikipedia:** [Derived noncommutative algebraic geometry](https://en.wikipedia.org/wiki/Derived_noncommutative_algebraic_geometry). It says: “Since an abelian variety is generally not isomorphic to its dual, there are derived equivalent derived categories without isomorphic underlying varieties.”

**Sources:**

- [A. Bondal and D. Orlov, Reconstruction of a variety from the derived category and groups of autoequivalences, Compositio Mathematica 125 (2001) 327–344](https://doi.org/10.1023/A:1002470302976)
- [S. Mukai, Duality between D(X) and D(X̂) with its application to Picard sheaves, Nagoya Mathematical Journal 81 (1981) 153–175](https://doi.org/10.1017/S002776300001922X)

### Spanning classes reduce full faithfulness to Ext groups between skyscraper sheaves

**Remember:** Check a functor on points, and it is checked everywhere.

*Makes the theorem clean to state or prove.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 18G80. arXiv math.AG, math.CT. Level 4: research.

**Definition.** A spanning class Ω in a triangulated category detects zero objects from both sides. If Hom(ω,X\[i\]) = 0 for all ω ∈ Ω and all integers i, or if Hom(X,ω\[i\]) = 0 for all of them, then X = 0.

**Problem.** Let F : Perf(X) → Perf(Y) be a k-linear exact functor between proper k-schemes, with X regular. It is fully faithful exactly when it induces isomorphisms on every Ext group between every pair of closed-point skyscrapers.

**How the definition helps.** Regularity makes the closed-point skyscrapers perfect, and they form a spanning class (our own). Representability for the proper regular source gives the adjoints of the k-linear functor (our own). Bridgeland’s criterion then tests full faithfulness on that spanning class (our own).

**nLab:** [Bondal-Orlov reconstruction theorem](https://ncatlab.org/nlab/show/Bondal-Orlov+reconstruction+theorem). It says: “But {𝒪<sub>y</sub> : y ∈ Y} form a spanning class of Dᵇ(Y) which implies that P = 0.”

**Paper or page:** [Derived Categories of Varieties, Lemma 57.11.5](https://stacks.math.columbia.edu/tag/0G25). It says: “Assume X is regular. Then a k-linear exact functor F : D<sub>perf</sub>(𝒪<sub>X</sub>) → D<sub>perf</sub>(𝒪<sub>Y</sub>) is fully faithful if and only if for any closed points x, x′ ∈ X the maps”

**Sources:**

- [T. Bridgeland, Equivalences of triangulated categories and Fourier–Mukai transforms, Bulletin of the London Mathematical Society 31 (1999) 25–34](https://doi.org/10.1112/s0024609398004998)

### The spherical condition makes a twist an autoequivalence, unlike exceptional objects

**Remember:** Spheres twist the category; exceptional objects collapse under the same twist.

*Rules out counterexamples.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 18G80. arXiv math.AG, math.CT. Level 4: research.

**Definition.** Let S be the Serre functor of the derived category of a smooth projective n-fold, with n&gt;0. A spherical object E satisfies S(E)≅E\[n\] and has one-dimensional self-Ext in degrees zero and n only, with all other degrees zero. Its twist sends F to the functorial cone of the evaluation RHom(E,F) ⊗ E → F.

**Problem.** For a spherical object E, the twist is an exact autoequivalence of the derived category (Seidel and Thomas). For an exceptional object E, whose only self-Ext is one-dimensional in degree zero, the same cone sends E to zero and is not an equivalence.

**How the definition helps.** The two self-Ext groups give T(E) ≅ E\[1−n\], and the twist acts identically on E⊥ (our own). Seidel–Thomas prove equivalence by checking the twist on the spanning class formed by E and E⊥ (our own). For exceptional E, evaluation at E is an isomorphism, so the cone vanishes (our own).

**Paper or page:** [Invariant stability conditions on local P¹ × P¹ (after Del Monte-Longhi)](https://arxiv.org/abs/2404.05232), [Number of full exceptional collections modulo spherical twists for elliptic orbifolds](https://arxiv.org/abs/2311.11110). It says: “Let S be a spherical object in 𝒟. Then Tw<sub>S</sub> is an exact autoequivalence of 𝒟.”

**Sources:**

- [P. Seidel and R. Thomas, Braid group actions on derived categories of coherent sheaves, Duke Mathematical Journal 108 (2001) 37–108](https://doi.org/10.1215/s0012-7094-01-10812-0)

### The support property makes Bridgeland stability conditions deform continuously

**Remember:** One positive lower bound controls charge divided by class size for every semistable object.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 18G80. arXiv math.AG. Level 4: research.

**Definition.** The support property says that semistable objects cannot have small central charge compared with the size of their class. Precisely, for a norm on the real span of the finite-rank charge lattice, some C &gt; 0 satisfies \|Z(v(E))\| ≥ C‖v(E)‖ for every nonzero semistable object E.

**Problem.** Every small enough change of the central charge lifts to a nearby stability condition with the support property. So the space of such stability conditions is a complex manifold (Bridgeland’s deformation theorem).

**How the definition helps.** A perturbation of operator norm below C keeps every formerly semistable class away from zero charge relative to its norm (our own). Bridgeland’s deformation theorem supplies the nearby slicing and gives local complex coordinates through the central charge (our own).

**Paper or page:** [On a deformation of gluing stability conditions](https://arxiv.org/abs/2107.13367v2). It says: “Here the deformation property is weaker than the support property which is the standard solution for the continuousness.”

**Sources:**

- [Kotaro Kawatani, On a deformation of gluing stability conditions, arXiv:2107.13367v2 (2021)](https://arxiv.org/abs/2107.13367v2)
- [T. Bridgeland, Stability conditions on triangulated categories, Annals of Mathematics 166 (2007)](https://doi.org/10.4007/annals.2007.166.317)

### Thomason filtrations classify compactly generated tensor t-structures

**Remember:** One Thomason subset per degree describes a tensor t-structure.

*True by definition. Confidence: medium.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 14A30, 18G80. arXiv math.AG, math.CT. Level 4: research.

**Definition.** A Thomason subset of X is a union of closed sets with quasi-compact open complements. A Thomason filtration of X assigns to each integer i a Thomason subset φ(i), with φ(i) ⊇ φ(i+1). A tensor aisle is the nonpositive part of a t-structure, closed under derived tensor with every complex that has no positive cohomology.

**Problem.** For a noetherian scheme X, compactly generated tensor t-structures on D(Qcoh X) correspond to Thomason filtrations of X. The filtration φ gives the aisle of complexes whose i-th cohomology sheaf has support in φ(i).

**How the definition helps.** Tensor closure makes support compatible with membership in a compactly generated aisle (our own). The tensor t-structure classification identifies the aisle by the supports of its cohomology sheaves in each degree. Its proof reduces to the affine classification by locality of compact generation (our own).

**Paper or page:** [Compactly generated tensor t-structures on the derived category of a Noetherian scheme](https://arxiv.org/abs/2204.05015). It says: “Let X be a Noetherian scheme. There is a one-to-one correspondence between Thomᶠⁱˡ(X) and Aisleᶜᵖ⊗(X).”

**Sources:**

- [Compactly generated tensor t-structures on the derived category of a Noetherian scheme, arXiv:2204.05015 (2022)](https://arxiv.org/abs/2204.05015)

### Thomason's classification needs tensor ideals, as the projective line shows

**Remember:** Support sees tensor ideals; on ℙ¹ it cannot see thick subcategories.

*Rules out counterexamples.* MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 14A30, 18G80. arXiv math.AG, math.CT. Level 4: research.

**Definition.** A thick subcategory of perfect complexes is a full triangulated subcategory closed under direct summands. It is a tensor ideal if it is also closed under tensoring with every perfect complex. The support of a complex is the set of points where its cohomology sheaves are not zero.

**Problem.** For a quasi-compact quasi-separated scheme X, taking the union of supports bijects thick tensor ideals of perfect complexes with Thomason subsets. These subsets are unions of closed sets with quasi-compact open complements.

**How the definition helps.** Closure under tensoring makes a thick subcategory depend only on supports, and Thomason’s classification proves this (our own). Without it the bijection fails: on ℙ¹ the thick subcategory generated by 𝒪 has full support but omits 𝒪(1) (our own example).

**Paper or page:** [Thick subcategories on weighted projective curves and nilpotent representations of quivers](https://arxiv.org/abs/2407.01207). It says: “Assume that 𝕏 is a weighted projective line: that is, X≅ℙ¹. Then any admissible subcategory 𝒯 ⊂ Dᵇ(coh 𝕏) is generated by an exceptional collection.”

**Sources:**

- [R. W. Thomason, The classification of triangulated subcategories, Compositio Math. 105 (1997) 1–27](https://doi.org/10.1023/A:1017932514274)

### With crystalline differential operators, D-modules are flat connections in characteristic p

**Remember:** Crystalline operators are just vector fields and functions, with bracket and Leibniz rules.

*True by definition.* MSC 14F10 (Differentials and other special sheaves; D-modules; Bernstein-Sato ideals and polynomials), 13N10, 14F30. arXiv math.AG. Level 4: research.

**Definition.** On a smooth k-scheme, crystalline differential operators form the enveloping algebra of the tangent Lie algebroid. It is generated by functions and vector fields, respecting their module structure, with commutators \[v,f\]=v(f) and \[v,w\] equal to the Lie bracket.

**Problem.** On a smooth scheme over a field of any characteristic, modules over crystalline differential operators are exactly the O-modules with a flat connection. For Grothendieck's full ring of differential operators this fails in characteristic p.

**How the definition helps.** An action of vector fields satisfying the function commutator is a connection, and the bracket relation is flatness. Conversely, these relations extend the action uniquely to the enveloping algebra. Grothendieck’s differential operators in positive characteristic also impose higher divided-power data (our own).

**nLab:** [D-module](https://ncatlab.org/nlab/show/D-module), [crystalline differential operator](https://ncatlab.org/nlab/show/crystalline+differential+operator). It says: “In contrast, modules over the ring of crystalline differential operators are tautologically O<sub>X</sub>-modules equipped with an integrable connection.”

**Sources:**

- [Roman Bezrukavnikov, Ivan Mirković, Dmitriy Rumynin, Localization of modules for a semisimple Lie algebra in prime characteristic, Annals of Mathematics 167 (2008), arXiv:math/0205144](https://arxiv.org/abs/math/0205144)

### Bounded changes preserve multiplier ideals

**Remember:** Bound the weight difference to bound each integrand by a multiple of the other.

*True by definition.* MSC 14F18 (Multiplier ideals), 32U05. arXiv math.AG, math.CV. Level 4: research.

**Definition.** For a holomorphic ideal with nonzero local generators f₁,…,fᵣ, take the weight φ = (c/2) log(Σ \|fⱼ\|²), with c positive. Its multiplier ideal consists of local holomorphic functions h for which \|h\|² exp(−2φ) has finite integral nearby.

**Problem.** Two such weights give the same multiplier ideal if they differ by bounded amounts locally, including near their common set of infinite values.

**How the definition helps.** If two weights differ by at most C, their exponential factors differ by a factor between exp(−2C) and exp(2C), so the same functions are integrable (our own proof). The common zero set of the generators has measure zero, so it does not affect the integrals.

**Wikipedia:** [Multiplier ideal](https://en.wikipedia.org/wiki/Multiplier_ideal). It says: “is locally integrable, where the fᵢ are a finite set of local generators of the ideal.”

**Sources:**

- [Andrew Nadel, Multiplier ideal sheaves and existence of Kähler–Einstein metrics of positive scalar curvature (1989)](https://doi.org/10.1073/pnas.86.19.7299)

### Diagonal restriction gives multiplier subadditivity

**Remember:** Separate the weights before you restrict to the diagonal.

*Makes the theorem clean to state or prove.* MSC 14F18 (Multiplier ideals). arXiv math.CV, math.AG. Level 4: research.

**Definition.** A plurisubharmonic weight is upper semicontinuous and subharmonic along complex lines in local coordinates. Its multiplier ideal 𝒥(φ) collects local holomorphic functions f for which \|f\|² exp(−2φ) is locally integrable.

**Problem.** For two such weights on a complex manifold, 𝒥(φ+ψ) is contained in the product ideal 𝒥(φ)𝒥(ψ).

**How the definition helps.** On X × X, the weight φ(x)+ψ(y) has multiplier ideal equal to the product of the two ideals (our own summary). On the diagonal this weight becomes φ+ψ, and the Ohsawa–Takegoshi restriction theorem gives the inclusion.

**Wikipedia:** [Multiplier ideal](https://en.wikipedia.org/wiki/Multiplier_ideal). It says: “is locally integrable, where the fᵢ are a finite set of local generators of the ideal.”

**Sources:**

- [J.-P. Demailly, L. Ein and R. Lazarsfeld, A subadditivity property of multiplier ideals (2000)](https://www-fourier.univ-grenoble-alpes.fr/~demailly/manuscripts/subaddmult.pdf)

### Generic slices preserve multiplier ideals

**Remember:** One inclusion comes from slicing and the other from extension.

*Makes the theorem clean to state or prove.* MSC 14F18 (Multiplier ideals), 32U05. arXiv math.CV, math.AG. Level 4: research.

**Definition.** A quasi-plurisubharmonic weight φ is locally the sum of a smooth function and a plurisubharmonic function. Its multiplier ideal consists of holomorphic germs f for which \|f\|² exp(−2φ) is locally integrable.

**Problem.** On a positive-dimensional smooth complex projective variety, a general member H of a base-point-free linear system satisfies 𝒥(φ\|<sub>H</sub>) = 𝒥(φ)\|<sub>H</sub>. The exceptional members lie in a pluripolar subset of the parameter space.

**How the definition helps.** Fubini’s theorem gives one inclusion for almost every member, and weighted Ohsawa–Takegoshi extension gives the other (our own summary). Xia’s analytic Bertini theorem improves “almost every” to “outside a pluripolar set”.

**Paper or page:** [Analytic Bertini theorem](https://arxiv.org/abs/2110.14971v2). It says: “Then there is a pluripolar subset Σ ⊆ Λ”

**Sources:**

- [Mingchen Xia, Analytic Bertini theorem](https://arxiv.org/abs/2110.14971v2)

### Newton polyhedra compute multiplier ideals

**Remember:** Add one to each exponent, then test the interior of cP.

*True by definition.* MSC 14F18 (Multiplier ideals). arXiv math.CV, math.AG. Level 4: research.

**Definition.** The Newton polyhedron P of a nonzero monomial ideal is the convex hull of the exponents of its monomials. For generators gⱼ, its multiplier ideal at c &gt; 0 consists of holomorphic germs f with \|f\|²/(∑ⱼ\|gⱼ\|²)ᶜ locally integrable.

**Problem.** For a monomial ideal in complex affine space, its multiplier ideal at c is generated by monomials xᵛ with v+(1,…,1) inside cP. Here “inside” excludes the boundary.

**How the definition helps.** In logarithmic coordinates, \|xᵛ\|²/(∑ⱼ\|gⱼ\|²)ᶜ is integrable exactly when v+(1,…,1) lies in the interior of cP, the extra one coming from the volume element (our own calculation). The torus symmetry in each coordinate splits the test into separate monomials, so the ideal is monomial (our own).

**Paper or page:** [Multiplicities of Jumping Numbers](https://arxiv.org/abs/2102.07080v3). It says: “denotes the interior of the scaled Newton polyhedron P(c·𝔞).”

**Sources:**

- [J. A. Howald, Multiplier ideals of monomial ideals (2001)](https://doi.org/10.1090/S0002-9947-01-02720-9)

### A lifting rule for valuation rings makes every proper surjective map a v-cover

**Remember:** A v-cover lifts every valuation ring, after the ring is enlarged.

*True by definition.* MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 13F30. arXiv math.AG. Level 4: research.

**Definition.** A valuation ring is a domain V such that, for each nonzero x in its fraction field, x or 1/x lies in V; a valuation ring W extends V when V ⊂ W and the maximal ideal of W meets V in the maximal ideal of V. A map f: X → Y of quasi-compact quasi-separated schemes is a v-cover if, for each valuation ring V and each map Spec V → Y, there are a valuation ring W that extends V and a map Spec W → X that lifts the given map. The v-topology is the Grothendieck topology with these covers.

**Problem.** Every proper surjective map of quasi-compact quasi-separated schemes is a v-cover, and so is every faithfully flat map. More generally, every universally closed surjective map is a v-cover, for example the map X<sub>perf</sub> → X from the perfection of a scheme X of characteristic p.

**How the definition helps.** The definition is a lifting rule for valuation rings, and the valuative criterion for universally closed maps is also a lifting rule. Let K be the fraction field of V. A surjective map has a point x of X over the image of Spec K. Take a field L over K that also receives the residue field of x, and a valuation ring W of L that extends V. The valuative criterion then lifts Spec W → Y to X after W is replaced by a valuation ring that extends W, and so extends V (our own argument). The flat case uses that flat maps lift generalizations (our own). Rydh first defined these maps by a condition on their underlying topology (universally subtrusive maps) and proved that it agrees with the lifting rule (our own summary, not quoted). The real work is two classical facts: the valuative criterion, and the fact that a valuation ring extends to every larger field.

**Wikipedia:** [V-topology](https://en.wikipedia.org/wiki/V-topology). It says: “Examples of v-covers include faithfully flat maps, proper surjective maps.”

**Sources:**

- [D. Rydh, Submersions and effective descent of étale morphisms, Bull. Soc. Math. France 138 (2010), no. 2, 181–230](https://doi.org/10.24033/bsmf.2588)
- [B. Bhatt and P. Scholze, Projectivity of the Witt vector affine Grassmannian, Invent. Math. 209 (2017), no. 2, 329–423](https://doi.org/10.1007/s00222-016-0710-4)

### A tameness condition removes the properness hypothesis for unramified cohomology

**Remember:** On an open variety, forbid wild ramification at infinity.

*Rules out counterexamples. Confidence: medium.* MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 14F42, 14C25. arXiv math.AG. Level 4: research.

**Definition.** An unramified class on a smooth variety X is a cohomology class of its function field that extends over each codimension-one point of X. It is curve-tame if, after any finitely generated field extension, its pullback to every normal curve over X is tamely ramified at infinity.

**Problem.** Let X be smooth and geometrically connected over a field k of characteristic p. Suppose degree identifies zeroth Suslin homology with ℤ over every finitely generated extension of k. Then for each i, the curve-tame unramified classes of degree i + 1 with coefficients ℤ/p(i) all come from k.

**How the definition helps.** Curve-tameness ensures the evaluation pairing descends to Suslin homology (our own summary of Theorem 5.2). Universal degree-one generation lets that pairing recover each class from the base field (our own). On the affine line, yᵖ−y=t is unramified but wild at infinity, so it fails the extra test (our own).

**Paper or page:** [On the mod p unramified cohomology of varieties having universally trivial Chow group of zero-cycles](https://arxiv.org/abs/2010.03808v3), [On the mod p unramified cohomology of varieties having universally trivial Chow group of zero-cycles](https://arxiv.org/abs/2010.03808v3). It says: “We also see that the properness assumption on the variety X can be dropped off by using the Suslin homology together with a certain tame subgroup of the unramified cohomology group.”

**Sources:**

- [Shusuke Otabe, On the mod p unramified cohomology of varieties having universally trivial Chow group of zero-cycles, arXiv:2010.03808 (2022)](https://arxiv.org/abs/2010.03808v3)

### Counting only finitary sheaves bounds the cohomological dimension by a space part plus a Galois part

**Remember:** Dimension of the space plus dimension of the worst Galois group.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 14G22, 12G10. arXiv math.AG. Level 4: research.

**Definition.** Let X be a small arc-stack, a sheaf of anima on Banach rings for the arc-topology, whose covers are the maps that are surjective on Berkovich spectra; a sheaf of abelian groups over X is finitary if it commutes with filtered colimits of strictly totally disconnected Banach rings. The cohomological dimension d(X) is the cohomological dimension of the functor of sections M ↦ M(X) on finitary sheaves. So d(X) is the least d such that H<sup>i</sup>(X, M) = 0 for each i &gt; d and each finitary sheaf M in degree 0.

**Problem.** Let A be an analytic Banach ring, which means that no residue field of A has the discrete norm, and let X = ℳ<sub>arc</sub>(A) be its arc-sheaf. Then d(X) is at most the sum of two numbers. The first is the cohomological dimension of the compact Hausdorff space ℳ(A). The second is the supremum, over the points x of ℳ(A), of the cohomological dimension of the absolute Galois group of the residue field K(x).

**How the definition helps.** For a finitary sheaf, cohomology is computed in two steps, and the definition counts only such sheaves. Push M forward to the space ℳ(A); the stalk at x is M(K(x)) (Proposition 4.16). Because A is analytic, each K(x) is not discrete, so M(K(x)) is the continuous cohomology of the Galois group of K(x) with coefficients in M(C(x)), where C(x) is a completed algebraic closure (Proposition 4.15). For M in degree 0, M(C(x)) is in degree 0, since C(x) is strictly totally disconnected (Theorem 4.1). So the stalks lie in degrees up to the Galois bound, and the cohomology of the space adds at most its own dimension (our own account; the paper gives no proof). For example, the closed unit disc over an algebraically closed non-archimedean field has dimension at most 3: its spectrum is a tree, of dimension 1, and the Galois groups have dimension at most 2 (Lemma 5.3). The work is in the two propositions.

**Paper or page:** [Berkovich Motives, Corollary 4.18](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Definition 4.17](https://arxiv.org/abs/2412.03382). It says: “d(X) is bounded by the sum of the cohomological dimension of the compact Hausdorff space ℳ(A), and the supremum over all x ∈ ℳ(A) of the cohomological dimension of G<sub>K(x)</sub>.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### For torsion sheaves, ball-invariant means the same value at every algebraically closed field

**Remember:** An étale sheaf gives the same answer at every algebraically closed field over a point.

*Makes the theorem clean to state or prove.* MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 14F42, 14G22. arXiv math.AG, math.NT. Level 4: research.

**Definition.** Let M be a finitary arc-sheaf of complexes over a base X. That is, M is a sheaf on the Banach rings (complete normed rings) over X for the arc-topology, and it commutes with filtered colimits of strictly totally disconnected Banach rings: uniform rings with a profinite Berkovich spectrum and algebraically closed, non-discrete residue fields. The covers of the arc-topology are the finite families of maps that are jointly surjective on Berkovich spectra. A Banach field is a Banach ring that is a field with a multiplicative norm. The sheaf M is invariant under change of algebraically closed field if M(C) → M(C′) is an isomorphism for every map C → C′ of algebraically closed Banach fields over X. The paper uses this condition in place of an étale site, to single out the étale sheaves among the finitary arc-sheaves.

**Problem.** Let n be an integer with \|n\| ≥ 1 at every point of X, and let M be a finitary arc-sheaf of complexes of ℤ/n-modules over X. Then M is ball-invariant if and only if M is invariant under change of algebraically closed field. Ball-invariant means that M(A) → M(A⟨T⟩<sub>1</sub>) is an isomorphism for all A, where A⟨T⟩<sub>1</sub> is the ring of functions on the closed unit ball over A.

**How the definition helps.** The condition describes étale sheaves by their values at points, so the theorem can say that torsion sheaves are ball-invariant exactly when they are étale. One direction (Proposition 5.9 of the paper) reduces to the constant sheaf ℤ/n on the closed ball over an algebraically closed field C, whose Berkovich spectrum is an infinite tree; the paper computes its cohomology with Kummer covers, or cites Berkovich. The other direction is harder: it reduces to the free motivic sheaves ℤ<sub>mot</sub>\[U\]/n (Proposition 5.13) and then uses Theorem 6.1 and the presheaves with transfer behind it. The condition \|n\| ≥ 1 is needed: in characteristic p the constant sheaf 𝔽<sub>p</sub> is invariant under change of algebraically closed field but not ball-invariant, because ball-invariance forces 𝔽<sub>p</sub> = 0 there (our own remark, from Theorem 6.7).

**Paper or page:** [Berkovich Motives, Proposition 5.9](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Corollary 6.6](https://arxiv.org/abs/2412.03382). It says: “Then M is ball-invariant if and only if M is invariant under change of algebraically closed field.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)
- [V. G. Berkovich, Étale cohomology for non-Archimedean analytic spaces, Publ. Math. Inst. Hautes Études Sci. 78 (1993), 5–161](https://doi.org/10.1007/BF02712916)

### Linear phases isolate zero fibers

**Remember:** A nonzero linear phase kills the whole fiber.

*Makes the theorem clean to state or prove.* MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 11T23. arXiv math.AG, math.NT. Level 4: research.

**Definition.** For a rank-r vector bundle E with section s in characteristic p, define g on E∨ by g(x,y)=y(s(x)). The phase coefficients are g\*ℒψ for the Artin–Schreier sheaf of a nontrivial additive character ψ of 𝔽ₚ.

**Problem.** Work over the algebraic closure with ℓ-adic coefficients for a prime ℓ different from p. Let Z be the zero locus of s and give Z constant coefficients. Its degree-j compactly supported cohomology is isomorphic to degree-(j + 2r) compactly supported cohomology of the dual bundle with the phase coefficients.

**How the definition helps.** A nonzero linear phase has vanishing compactly supported fibre cohomology (our own). Over Z the coefficients are constant, and the vector bundle trace gives one Tate-twisted copy in degree 2r (our own). Base change and extension by zero give the stated comparison as vector spaces over the algebraic closure (our own).

**Paper or page:** [Betti number bounds for varieties and exponential sums](https://arxiv.org/abs/2501.12623). It says: “In the situation above, we have an isomorphism of ℚ̄ℓ vector spaces Hʲ𝚌(V; ℚ̄ℓ) ≃ Hʲ⁺²ʳ𝚌(E∨; g∗ℒψ).”

**Sources:**

- [Betti number bounds for varieties and exponential sums](https://arxiv.org/abs/2501.12623)

### Lisse sheaves as dualizable objects give one theory for all coefficient rings

**Remember:** Lisse means dualizable; constructible means lisse on each stratum.

*Makes the theorem clean to state or prove.* MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 14F06. arXiv math.AG. Level 4: research.

**Definition.** A complex of proétale sheaves of modules is lisse if it has a tensor dual with evaluation and coevaluation satisfying the triangle identities. It is constructible if, on every affine open, some finite stratification by constructible locally closed subschemes makes its restrictions lisse.

**Problem.** This single definition of lisse and constructible sheaves works for every coefficient ring, including topological and condensed rings. It reproduces and extends the older definitions of constructible ℓ-adic sheaves.

**How the definition helps.** Tensor duality and restriction to strata make sense for condensed coefficient rings, including those arising from topological rings (our own). The comparison theorems of Hemo, Richarz and Scholbach recover the classical constructible ℓ-adic categories in their usual setting (our own).

**Paper or page:** [Constructible sheaves on schemes](https://arxiv.org/abs/2305.18131v1). It says: “This is accomplished by defining lisse sheaves to be the dualizable objects in the derived infinity-category of proétale sheaves, while constructible sheaves are those that are lisse on a stratification.”

**Sources:**

- [Tamir Hemo, Timo Richarz, Jakob Scholbach, Constructible sheaves on schemes, arXiv:2305.18131v1 (2023)](https://arxiv.org/abs/2305.18131v1)

### Strict local rings are what the étale topos of Spec ℤ classifies

**Remember:** Say “some root is simple” as “these coefficients generate 1”.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 03G30. arXiv math.AG, math.LO. Level 4: research.

**Definition.** A strict local ring is a local ring in which every unramifiable monic polynomial of positive degree has a simple root, a root r with p′(r) invertible. Here p is unramifiable when the nonconstant coefficients of ∏ᵢ(1+p′(sᵢ)x), over its formal roots sᵢ, generate the unit ideal.

**Problem.** The étale topos of Spec ℤ classifies strict local rings. So its points are the strict Henselian local rings (Hakim, Wraith).

**How the definition helps.** Both conditions, generating the unit ideal and having a root with invertible derivative, are geometric formulas, so strict local rings form a geometric theory (our own). The Hakim–Wraith theorem identifies its classifying topos with the étale topos of Spec ℤ (our own).

**nLab:** [strict local ring](https://ncatlab.org/nlab/show/strict+local+ring), [classifying topos](https://ncatlab.org/nlab/show/classifying+topos). It says: “We need to knead the definition of strict Henselian ring into being geometric.”

**Sources:**

- [Monique Hakim, Topos annelés et schémas relatifs, Ergebnisse der Mathematik 64, Springer (1972)](https://doi.org/10.1007/978-3-662-59155-0)
- [Gavin Wraith, Generic Galois theory of local rings, in: Applications of Sheaves, Lecture Notes in Mathematics 753, Springer (1979)](https://doi.org/10.1007/bfb0061844)

### Testing covers on valuation rings of rank at most 1 gives a topology for which étale cohomology is a sheaf

**Remember:** Lift every arc, that is, every valuation ring of rank at most 1.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 13F30. arXiv math.AG, math.KT. Level 4: research.

**Definition.** A valuation ring is a domain V such that, for each nonzero x in its fraction field, x or 1/x lies in V; it has rank at most 1 when V is a field or its value group embeds in the real numbers. A map Y → X of quasi-compact quasi-separated schemes is an arc-cover if each map Spec V → X, with V a valuation ring of rank at most 1, lifts to a map Spec W → Y for some valuation ring W of rank at most 1 that contains V and whose maximal ideal meets V in the maximal ideal of V. The arc-topology is the Grothendieck topology with these covers; the v-topology asks the same for valuation rings of every rank, so it has fewer covers.

**Problem.** Étale cohomology is a sheaf for the arc-topology. So for an arc-cover Y → X, the étale cohomology of X is computed from that of Y, of Y ×<sub>X</sub> Y and of the higher fibre products, and étale cohomology turns several kinds of squares of schemes into pullback squares, among them the excision squares of algebraic K-theory.

**How the definition helps.** Fewer valuation rings to test means more covers, so an arc-sheaf must satisfy more gluing rules than a v-sheaf. The abstract says that arc-sheaves are forced to satisfy excision in the sense of algebraic K-theory. One extra cover (our own check): for a valuation ring R of rank 2 with middle prime ideal 𝔭, the map Spec(R/𝔭) ⊔ Spec(R<sub>𝔭</sub>) → Spec(R) is an arc-cover, because each map from a valuation ring of rank at most 1 to R factors through R/𝔭 or through R<sub>𝔭</sub>. The Wikipedia article on the h topology lists this map as one that is not a v-cover. With the definition, the descent theorem is one sentence and the pullback squares follow from it. The work is the proof of arc-descent, which the abstract does not describe. The abstract does not name the coefficients of étale cohomology; the exact conditions are in the body of the paper, which this record does not quote.

**Wikipedia:** [V-topology](https://en.wikipedia.org/wiki/V-topology), [H topology](https://en.wikipedia.org/wiki/H_topology). It says: “have introduced the arc-topology, which is similar in its definition, except that only valuation rings of rank ≤ 1 are considered in the definition.”

**Paper or page:** [The arc-topology, abstract](https://arxiv.org/abs/1807.04725). It says: “This topology is a refinement of the v-topology (the pro-version of Voevodsky's h-topology) where covers are tested via rank ≤ 1 valuation rings.”

**Sources:**

- [B. Bhatt and A. Mathew, The arc-topology, Duke Math. J. 170 (2021), no. 9, 1899–1988](https://doi.org/10.1215/00127094-2020-0088)

### The pro-étale site makes ℓ-adic coefficients genuine sheaves

**Remember:** Allow pro-finite étale covers, and ℤℓ becomes an honest sheaf.

*Makes the theorem clean to state or prove.* MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 14B25. arXiv math.AG. Level 4: research.

**Definition.** The pro-étale site of X has weakly étale X-schemes, those flat with flat diagonal, and fpqc covering families. On it, ℤℓ = lim ℤ/ℓⁿ is a genuine sheaf, and ℚℓ = ℤℓ\[1/ℓ\].

**Problem.** For a quasi-compact quasi-separated scheme X, ℓ-adic cohomology with rational coefficients is the sheaf cohomology of ℚℓ on its pro-étale site. This computes it directly from one coefficient sheaf.

**How the definition helps.** The pro-étale site admits enough weakly contractible affines for the inverse system of coefficient sheaves to compute the derived limit (our own). The pro-étale comparison theorem identifies the resulting sheaf cohomology with ℓ-adic cohomology (our own).

**nLab:** [pro-étale site](https://ncatlab.org/nlab/show/pro-%C3%A9tale+site), [ℓ-adic cohomology](https://ncatlab.org/nlab/show/%E2%84%93-adic+cohomology). It says: “This is rectified by passing to pro-étale cohomology.”

**Sources:**

- [Bhargav Bhatt, Peter Scholze, The pro-étale topology for schemes, Astérisque 369 (2015) 99–201, arXiv:1309.1198](https://arxiv.org/abs/1309.1198)

### Trace mean squares detect irreducibility

**Remember:** The largest limiting mean square counts geometric endomorphisms.

*Makes the theorem clean to state or prove.* MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 11T23. arXiv math.AG, math.NT. Level 4: research.

**Definition.** The trace mean square of F is the limit superior of q⁻ⁿ∑ₓ\|tr(Frobₓ on Fₓ)\|², summed over x ∈ U(𝔽\_(qⁿ)). Here F is a weight-zero lisse ℚ̄ℓ-sheaf of positive rank on a nonempty open U ⊆ 𝔸¹ over 𝔽<sub>q</sub>, with ℓ prime to q and a fixed complex embedding.

**Problem.** The trace mean square of F equals the dimension of the space of endomorphisms of F over the algebraic closure of 𝔽<sub>q</sub>. It equals one exactly when F is geometrically irreducible.

**How the definition helps.** By purity, \|tr(Frobₓ)\|² is the Frobenius trace on End(F) (our own). The trace formula and Deligne’s bound reduce the mean to the trace on geometric endomorphisms, whose eigenvalues have modulus one, so the limit superior counts them (our own). Geometric semisimplicity and Schur’s lemma turn dimension one into irreducibility (our own).

**Wikipedia:** [Grothendieck trace formula](https://en.wikipedia.org/wiki/Grothendieck_trace_formula). It says: “Taking logarithmic derivatives of both formal power series produces a statement on sums of traces for each finite field extension E of the base field k:”

**Sources:**

- [Fouvry, Kowalski, Michel and Sawin, Lectures on applied ℓ-adic cohomology](https://people.math.ethz.ch/~kowalski/applied-ell-adic.pdf)
- [Deligne, La conjecture de Weil II](https://www.numdam.org/item/PMIHES_1980__52__137_0/)

### Étale sheaves defined inside v-sheaves make sense on every small v-stack and can be tested on one v-cover

**Remember:** An étale sheaf is a v-sheaf that looks étale on every strictly totally disconnected test space.

*Makes the theorem clean to state or prove.* MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 14G45, 14G22. arXiv math.AG, math.NT. Level 4: research.

**Definition.** The v-topology on perfectoid spaces of characteristic p is a very fine topology: a family of maps is a cover if each quasi-compact open subset of the target is the union of the images of finitely many quasi-compact open subsets of the sources. A small v-stack Y is a stack for this topology with a size bound (it receives a surjective map from a perfectoid space), and D(Y<sub>v</sub>, Λ) is the derived category of sheaves of Λ-modules on perfectoid spaces over Y, for a ring Λ. The category D<sub>ét</sub>(Y, Λ) is the full subcategory of the objects A such that, for each strictly totally disconnected perfectoid space X (one on which every étale cover splits) and each map f: X → Y, the pullback f<sup>\*</sup> A lies in the derived category D(X<sub>ét</sub>, Λ) of the étale site of X.

**Problem.** Whether an object lies in D<sub>ét</sub>(Y, Λ) can be checked on one v-cover of Y. If Y is a locally spatial diamond (a quotient of a perfectoid space by a pro-étale equivalence relation, with a condition on its topological space), then the bounded-below part of D<sub>ét</sub>(Y, Λ) is D<sup>+</sup>(Y<sub>ét</sub>, Λ) and D<sub>ét</sub>(Y, Λ) is the left-completion of D(Y<sub>ét</sub>, Λ); if Y is a strictly totally disconnected perfectoid space, then D<sub>ét</sub>(Y, Λ) = D(Y<sub>ét</sub>, Λ).

**How the definition helps.** The category is cut out of the v-sheaves by a condition on test spaces, so it makes sense on every small v-stack, even one with no étale site of its own (our own remark). The v-local test is Theorem 14.12: on locally spatial diamonds, a v-sheaf that comes from the étale site after pullback to a v-cover already comes from the étale site. The comparison with the usual étale derived category uses Proposition 14.10, which says that pullback from the étale site to the v-site is fully faithful on bounded-below objects, and Proposition 14.15 for the left-completion. Because v-sheaves glue along v-hypercovers (Proposition 17.3) and the condition is tested on a cover, D<sub>ét</sub> glues along v-hypercovers too (Remark 17.4). The finitary sheaves of the Berkovich motives paper follow this model as a full subcategory of arc-sheaves (Remark 1.4 there).

**Paper or page:** [Étale cohomology of diamonds, Remark 14.14](https://arxiv.org/abs/1709.07343), [Étale cohomology of diamonds, Definition 14.13](https://arxiv.org/abs/1709.07343), [Étale cohomology of diamonds, Theorem 14.12](https://arxiv.org/abs/1709.07343), [Étale cohomology of diamonds, Remark 17.4](https://arxiv.org/abs/1709.07343). It says: “By Theorem 14.12, it suffices to check the condition for one v-cover of Y. If Y is a locally spatial diamond, D<sub>ét</sub><sup>+</sup>(Y, Λ) = D<sup>+</sup>(Y<sub>ét</sub>, Λ)”

**Sources:**

- [P. Scholze, Étale cohomology of diamonds, arXiv:1709.07343 (2017)](https://arxiv.org/abs/1709.07343)

### A single chart turns Cartier–Witt sheaves into modules with one operator

**Remember:** One infinitesimal symmetry of the chart gives one operator Θ.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F30 (p-adic cohomology, crystalline cohomology), 14D23. arXiv math.AG, math.NT. Level 4: research.

**Definition.** Over R = ℤₚ\[\[λ\]\]/(λⁿ), a module with operator is a complex M of R-modules with a ℤₚ-linear operator Θ satisfying Θ(λx) = λx + λΘ(x). Let WCartₙ be the closed part of the Cartier–Witt stack cut out by the n-th power of its Hodge–Tate ideal (our own). Liu’s chart ρ turns a sheaf ℰ on WCartₙ into such a pair (ρ\*ℰ, Θ), with Θ the derivative of the chart’s infinitesimal automorphism.

**Problem.** For n ≤ p, ℰ ↦ (ρ\*ℰ, Θ) is fully faithful, with image the ℤₚ-complete objects on which Θᵖ − Θ is locally nilpotent modulo p. Cohomology on WCartₙ is the fibre of Θ.

**How the definition helps.** The operator records infinitesimal descent along Liu’s chart, so cohomology is the fibre of Θ (our own). For 1 ≤ n ≤ p, Liu’s comparison theorem identifies the essential image by the stated nilpotence and completeness conditions (our own).

**Paper or page:** [On the prismatization of 𝒪K beyond the Hodge-Tate locus](https://arxiv.org/abs/2409.02051), [On the prismatization of 𝒪K beyond the Hodge-Tate locus](https://arxiv.org/abs/2409.02051), [On the prismatization of 𝒪K beyond the Hodge-Tate locus](https://arxiv.org/abs/2409.02051), [On the prismatization of 𝒪K beyond the Hodge-Tate locus](https://arxiv.org/abs/2409.02051). It says: “Let n≤p, then for any ℰ∈𝒟(WCart<sub>n</sub>), the natural morphism RΓ(WCart<sub>n</sub>, ℰ)→ρ<sup>\*ℰ</sup> induces a canonical identification RΓ(WCart<sub>n</sub>, ℰ)=fib(ρ<sup>\*ℰ</sup> →Θ\_ℰ ρ<sup>\*ℰ</sup>).”

**Sources:**

- [Zeyu Liu, On the prismatization of 𝒪K beyond the Hodge-Tate locus, preprint (2024), arXiv:2409.02051](https://arxiv.org/abs/2409.02051)
- [B. Bhatt and J. Lurie, Absolute prismatic cohomology, preprint (2022), arXiv:2201.06120](https://arxiv.org/abs/2201.06120)

### A weakly final object turns prismatic cohomology into a Čech complex

**Remember:** One weakly final object and products give a Čech complex.

*True by definition.* MSC 14F30 (p-adic cohomology, crystalline cohomology), 18F10. arXiv math.AG, math.NT. Level 4: research.

**Definition.** An object X is weakly final if every object Y admits a map Y → X.

**Problem.** In a category with finite nonempty products and a weakly final X, the Čech complex ℱ(X) → ℱ(X × X) → ⋯ computes presheaf cohomology. So the prismatic cohomology of a smooth algebra is an explicit complex of rings.

**How the definition helps.** At Y the Čech nerve consists of tuples of maps Y → X. Choosing one such map contracts the augmented nerve by prepending it to every tuple (our own argument). The resulting resolution by representables computes presheaf cohomology. In the prismatic application the products come from prismatic envelopes (our own summary).

**Paper or page:** [Overconvergent prismatic cohomology](https://arxiv.org/abs/2308.09423), [Hodge--Tate prismatic crystals and Sen theory](https://arxiv.org/abs/2311.07024). It says: “Assume there exists a weakly final object X∈𝒞, i.e. Hom(X,Y)≠0 for all Y∈𝒞. Then RΓ(𝒞,ℱ) is computed by the chain complex (the totalisation of) attached to ℱ(X)→ℱ(X×X)⇉ℱ(X×X×X)”

**Sources:**

- [B. Bhatt and P. Scholze, Prisms and prismatic cohomology, Annals of Mathematics 196 (2022) 1135–1275](https://doi.org/10.4007/annals.2022.196.3.5)
- [Overconvergent prismatic cohomology, arXiv preprint 2308.09423 (2023)](https://arxiv.org/abs/2308.09423)

### Ainf-cohomology agrees with étale cohomology after inverting μ

**Remember:** Décalage only rescales by powers of μ, so inverting μ undoes it.

*True by definition.* MSC 14F30 (p-adic cohomology, crystalline cohomology), 14G45. arXiv math.NT, math.AG. Level 4: research.

**Definition.** Let 𝒪 be the integers of a complete algebraically closed extension of ℚₚ, and let Ainf = W(𝒪♭). Let μ = \[ε\] − 1 in Ainf, for a compatible system ε of primitive p-power roots of unity. The relative Ainf complex AΩ is the décalage Lη(μ) of the derived pushforward of the pro-étale sheaf 𝔸inf along the relative period map.

**Problem.** Let f be a proper smooth map of flat p-adic formal schemes locally of finite type over 𝒪. After inverting μ, relative Ainf-cohomology identifies with relative p-adic étale cohomology of the generic fibers derived-tensored with the base period sheaf 𝔸inf\[1/μ\].

**How the definition helps.** Décalage Lη(μ) replaces a complex K by one whose degree-i term lies in μⁱKⁱ, so it becomes an isomorphism once μ is inverted. Inverting μ therefore leaves the pro-étale pushforward of 𝔸inf. Relative primitive comparison identifies this with étale cohomology tensored with 𝔸inf, up to modules killed by W(𝔪♭). That ideal contains μ, so inverting μ kills those modules (our own explanation).

**Paper or page:** [Relative $A<sub>\\rm inf</sub>$-cohomology](https://arxiv.org/abs/2206.07983), [Relative $A<sub>\\rm inf</sub>$-cohomology](https://arxiv.org/abs/2206.07983). It says: “Let 𝔛 and 𝔜 be flat p-adic formal schemes locally of finite type over 𝒪, and let f : 𝔛 → 𝔜 be a proper smooth morphism. Then RΓ<sub>A<sub>inf</sub></sub>(𝔛/𝔜) ⊗ᴸ<sub>A<sub>inf</sub></sub> A<sub>inf</sub>\[1/μ\] ≅ RΓ<sub>A<sub>inf</sub></sub>(𝔛/𝔜)<sup>∧</sup> ⊗ᴸ<sub>A<sub>inf</sub></sub> A<sub>inf</sub>\[1/μ\] ≅ Rf<sub>η, proét\*</sub>Ẑ<sub>p</sub> ⊗ᴸ<sub>Ẑ<sub>p</sub></sub> 𝔸<sub>inf,Y</sub>\[1/μ\]”

**Sources:**

- [Ildar Gaisin and Teruhisa Koshikawa, Relative Ainf-cohomology, arXiv:2206.07983 (2022)](https://arxiv.org/abs/2206.07983)
- [Bhargav Bhatt, Matthew Morrow and Peter Scholze, Integral p-adic Hodge theory, Publications Mathématiques de l'IHÉS (2018)](https://doi.org/10.1007/s10240-019-00102-z)

### Crystalline prisms make the crystalline comparison a statement about one complex

**Remember:** In a crystalline prism, p generates the prism ideal.

*Makes the theorem clean to state or prove.* MSC 14F30 (p-adic cohomology, crystalline cohomology). arXiv math.AG, math.NT. Level 4: research.

**Definition.** A crystalline prism is a pair (A,(p)) where A is a p-adically complete ring without p-torsion that carries a δ-structure. For such A, a δ-structure is a ring homomorphism φ : A → A that lifts the Frobenius of A/p.

**Problem.** Let (A, (p)) be a crystalline prism and R a smooth A/p-algebra. The completed Frobenius pullback of the prismatic cohomology of R is the crystalline cohomology of R over A, compatibly with Frobenius.

**How the definition helps.** Since A has no p-torsion, the ideal (p) has canonical divided powers, so A is also a base for crystalline cohomology of A/p-algebras (our own). The crystalline comparison theorem identifies the two complexes after completed Frobenius pullback.

**nLab:** [prismatic cohomology](https://ncatlab.org/nlab/show/prismatic+cohomology). It says: “Let A,(p) be a bounded prism and let R be a smooth A/p-algebra. There exists a canonical isomorphism φ<sub>A</sub><sup>\*Δ<sub>R</sup>/A</sub><sup>∧</sup> ≅ RΓ<sub>crys</sub>(R/A) in D(A), compatible with the action of Frobenius on both sides.”

**Paper or page:** [Comparison of prismatic cohomology and derived de Rham cohomology](https://arxiv.org/abs/2012.14064). It says: “Let (A,I,γ) be a bounded PD prism. Then for any p-completely smooth A/I-algebra R, there is a natural isomorphism in CAlg(A): RΓ\_Δ(R/A) ⊗̂<sub>A,φ<sub>A</sub></sub> A ≅ RΓ<sub>crys</sub>(R/(A,I,γ)),”

**Sources:**

- [B. Bhatt and P. Scholze, Prisms and prismatic cohomology, Annals of Mathematics 196 (2022) 1135–1275](https://doi.org/10.4007/annals.2022.196.3.5)
- [S. Li and T. Liu, Comparison of prismatic cohomology and derived de Rham cohomology, arXiv preprint 2012.14064](https://arxiv.org/abs/2012.14064)

### Décalage along ζₚ − 1 turns Hodge–Tate cohomology into twisted differential forms

**Remember:** Décalage along ζₚ − 1 turns pro-étale cohomology into twisted forms.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F30 (p-adic cohomology, crystalline cohomology), 14G45. arXiv math.NT, math.AG. Level 4: research.

**Definition.** Décalage Lη(f) replaces a complex K without f-torsion by the complex of degree-i elements x of fⁱKⁱ with dx in fⁱ⁺¹Kⁱ⁺¹. The relative Hodge–Tate complex Ω̃ is Lη(ζₚ − 1)Rν∗Ô⁺, for a primitive p-th root of unity ζₚ. Here Rν∗Ô⁺ is the integral completed structure sheaf pushed forward along the relative pro-étale period map ν.

**Problem.** Let 𝔛 → 𝔜 be smooth over 𝒪, the integers of a complete algebraically closed extension of ℚₚ. For each i ≥ 0, Hⁱ(Ω̃) agrees with the pulled-back relative i-forms twisted by {−i}, up to modules killed by the maximal ideal of 𝒪. This identification is exact when 𝔜 is locally of finite type over 𝒪.

**How the definition helps.** Décalage removes the part of cohomology killed by ζₚ − 1 and rescales degree i, which gives the twist {−i} (our own explanation). The relative Hodge–Tate comparison, using Faltings’s local computation, identifies the result with differential forms.

**Paper or page:** [Relative $A<sub>\\rm inf</sub>$-cohomology](https://arxiv.org/abs/2206.07983), [Cohomology](https://stacks.math.columbia.edu/tag/0F8N). It says: “induces an Ô⁺ᵃ<sub>D</sub>-module identification q\*Ωⁱ<sub>𝔛/𝔜</sub>{−i}ᵃ → Hⁱ(Ω̃<sub>𝔛/𝔜</sub>)ᵃ, for every i ≥ 0. If in addition 𝔜 is locally of finite type over 𝒪, then the almost can be dropped.”

**Sources:**

- [Ildar Gaisin and Teruhisa Koshikawa, Relative Ainf-cohomology, arXiv:2206.07983 (2022)](https://arxiv.org/abs/2206.07983)
- [Bhargav Bhatt, Matthew Morrow and Peter Scholze, Integral p-adic Hodge theory, Publications Mathématiques de l'IHÉS (2018)](https://doi.org/10.1007/s10240-019-00102-z)

### Décalage along μ turns perfectoid torus cohomology into the q-de Rham complex

**Remember:** Fractional exponents give μ-torsion, and décalage along μ deletes it.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F30 (p-adic cohomology, crystalline cohomology), 14F40. arXiv math.NT, math.AG. Level 4: research.

**Definition.** Décalage along μ keeps in degree i the elements divisible by μⁱ whose differential is divisible by μⁱ⁺¹: (ημK)ⁱ = {x ∈ μⁱKⁱ : dx ∈ μⁱ⁺¹Kⁱ⁺¹} for K without μ-torsion. Lη(μ) applies this to a torsion-free model, with μ = \[ε\] − 1 for compatible primitive p-power roots of unity ε.

**Problem.** Let R be a small smooth algebra with torus coordinates, and let R∞ adjoin all p-power roots of the coordinates. Then Lη(μ) of the continuous ℤₚᵈ-cohomology of Ainf(R∞) is the q-de Rham complex of the coordinate lift of R, with q = \[ε\]. Locally this complex maps to Ainf-cohomology with cone cohomology killed by W(𝔪♭).

**How the definition helps.** Décalage kills the fractional-exponent summands because μ kills their cohomology (our own explanation). On integral exponents it divides each Koszul operator γᵢ − 1 by μ, giving the q-differentials. Almost purity enters the comparison with the pro-étale complex (our own summary).

**Paper or page:** [Relative $A<sub>\\rm inf</sub>$-cohomology](https://arxiv.org/abs/2206.07983), [Relative $A<sub>\\rm inf</sub>$-cohomology](https://arxiv.org/abs/2206.07983), [Relative $A<sub>\\rm inf</sub>$-cohomology](https://arxiv.org/abs/2206.07983). It says: “such that the cohomology groups of Cone(Lη\_μ(e)) are killed by W(𝔪♭) ⊂ A<sub>inf</sub>. Moreover if (R<sub>∞</sub>\[1/p\])° = R<sub>∞</sub>, then this morphism is an isomorphism.”

**Sources:**

- [Ildar Gaisin and Teruhisa Koshikawa, Relative Ainf-cohomology, arXiv:2206.07983 (2022)](https://arxiv.org/abs/2206.07983)
- [Bhargav Bhatt, Matthew Morrow and Peter Scholze, Integral p-adic Hodge theory, Publications Mathématiques de l'IHÉS (2018)](https://doi.org/10.1007/s10240-019-00102-z)

### Décalage is multiplicative, which gives the Frobenius structure on Ainf-cohomology

**Remember:** Décalage along fg is décalage along g, then along f.

*True by definition. Confidence: medium.* MSC 14F30 (p-adic cohomology, crystalline cohomology), 13D09. arXiv math.AG, math.NT. Level 4: research.

**Definition.** For a complex M without f-torsion, the décalage ηf M is the subcomplex of M\[1/f\] of elements x ∈ fⁱMⁱ with dx ∈ fⁱ⁺¹Mⁱ⁺¹. Ainf-cohomology is AΩ = Lη(μ)Rν∗Ainf, the décalage along μ = \[ε\] − 1 of the pro-étale period sheaf Ainf = W(𝒪♭) pushed to the Zariski site.

**Problem.** If fg is a nonzerodivisor on every term of M, then ηf ηg M = ηfg M. So the Frobenius φ of Ainf gives an isomorphism from the Frobenius twist of AΩ onto Lη(ξ̃) AΩ, where ξ̃ = φ(μ)/μ.

**How the definition helps.** Applying both divisibility tests requires x ∈ (fg)ⁱMⁱ and dx ∈ (fg)ⁱ⁺¹Mⁱ⁺¹. These are exactly the tests for ηfg. Frobenius carries μ to μξ̃, so the same identity gives the asserted Frobenius isomorphism (our own argument).

**Paper or page:** [More Algebra](https://stacks.math.columbia.edu/tag/0F7U). It says: “Let M• be a complex of A-modules such that fg is a nonzerodivisor on all Mⁱ. Then η<sub>f</sub>η<sub>gM•</sub> = η<sub>fgM•</sub>.”

**Sources:**

- [The Stacks Project, Tag 0F7U](https://stacks.math.columbia.edu/tag/0F7U)
- [Bhargav Bhatt, Matthew Morrow and Peter Scholze, Integral p-adic Hodge theory, Publications Mathématiques de l'IHÉS (2018)](https://doi.org/10.1007/s10240-019-00102-z)

### Filtered prismatization turns the Nygaard filtration into a pushforward

**Remember:** A filtration is a sheaf on 𝔸¹/𝔾ₘ, so push forward.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F30 (p-adic cohomology, crystalline cohomology), 14D23. arXiv math.AG, math.NT. Level 4: research.

**Definition.** The Rees equivalence identifies a filtered complex with a quasi-coherent complex on 𝔸¹/𝔾ₘ, the line modulo scaling. The corresponding graded module has Filⁿ in degree n, and the coordinate acts by the filtration maps (our own description). The filtered prismatization of a p-adic formal scheme X is a stack with a map to 𝔸¹/𝔾ₘ, whose construction we omit.

**Problem.** Let X be a bounded, p-quasisyntomic, quasi-compact and quasi-separated p-adic formal scheme. Pushing the structure sheaf of its filtered prismatization along its map to 𝔸¹/𝔾ₘ gives Nygaard-filtered absolute prismatic cohomology.

**How the definition helps.** Because 𝔸¹/𝔾ₘ stores a filtration as a sheaf, the Nygaard filtration can be the pushforward of one structure sheaf. Functoriality and multiplicativity then come from pushforward (our own). Hauck’s theorem identifies this pushforward with Nygaard-filtered prismatic cohomology.

**nLab:** [prismatization](https://ncatlab.org/nlab/show/prismatization). It says: “The filtered prismatization of X is the stack X<sup>𝒩</sup> over ℤ<sub>p</sub><sup>𝒩</sup> obtained via transmutation from 𝔾<sub>a</sub><sup>𝒩→ℤ<sub>p</sub>^𝒩</sup>”

**Paper or page:** [An arithmetic étale-crystalline comparison with coefficients in crystalline local systems](https://arxiv.org/abs/2505.03294), [An arithmetic étale-crystalline comparison with coefficients in crystalline local systems](https://arxiv.org/abs/2505.03294). It says: “Let X be a bounded p-adic formal scheme. Assume that X is p-quasisyntomic and qcqs. Then t<sub>X</sub>,\* 𝒪<sub>X</sub><sup>N</sup> identifies with Fil<sup>•<sub>N</sub></sup> RΓ\_Δ(X) in 𝒟𝓕̂(ℤ<sub>p</sub>) under the Rees equivalence.”

**Sources:**

- [M. Hauck, An arithmetic étale-crystalline comparison with coefficients in crystalline local systems, preprint (2025), arXiv:2505.03294](https://arxiv.org/abs/2505.03294)
- [B. Bhatt and J. Lurie, Absolute prismatic cohomology, preprint (2022), arXiv:2201.06120](https://arxiv.org/abs/2201.06120)

### Frobenius perfection is universal

**Remember:** First invert Frobenius, then complete so maps still land in prisms.

*True by definition.* MSC 14F30 (p-adic cohomology, crystalline cohomology), 14G45. arXiv math.AG, math.NT. Level 4: research.

**Definition.** For a prism (A,I) with Frobenius φ, form the direct limit of A → A → ⋯ using φ at every step. Its derived (p,I)-completion, with the extended ideal I, is the perfection of (A,I).

**Problem.** A prism is perfect if its Frobenius is an isomorphism. Every map from a prism to a perfect prism factors uniquely through the perfection of the first prism.

**How the definition helps.** The colimit makes Frobenius invertible, and the substantive theorem shows the completion is a perfect prism. A map to a perfect prism B extends at stage n by composing with the nth inverse power of B’s Frobenius, and these extensions are forced (our own argument). Completeness of B extends the common map to the completion (our own argument).

**Paper or page:** [Galois representations, (φ, Γ)-modules and prismatic F-crystals](https://arxiv.org/abs/2104.12105v4). It says: “Moreover, it is the universal perfect prism over (A, I).”

**Sources:**

- [Galois representations, (φ, Γ)-modules and prismatic F-crystals](https://arxiv.org/abs/2104.12105v4)
- [Bhargav Bhatt and Peter Scholze, Prisms and Prismatic Cohomology (2022)](https://doi.org/10.4007/annals.2022.196.3.5)

### Hodge–Tate crystals over p-adic integers have cohomology in degrees 0 and 1

**Remember:** One operator θ, so cohomology is the two-term complex of θ.

*Makes the theorem clean to state or prove.* MSC 14F30 (p-adic cohomology, crystalline cohomology), 11S25. arXiv math.NT, math.AG. Level 4: research.

**Definition.** A Hodge–Tate crystal on 𝒪 assigns a finite projective A/I-module to each prism (A,I) over 𝒪, with base-change isomorphisms compatible with composition. Its value M on a Breuil–Kisin prism carries one operator θ, which records all the gluing data (our own summary).

**Problem.** Let 𝒪 be the integers of a finite extension of ℚₚ. For a Hodge–Tate crystal with Breuil–Kisin pair (M,θ), the complex M → M with differential θ computes prismatic cohomology in degrees zero and one. Vector bundle crystals with full prismatic coefficients also have vanishing cohomology above degree one.

**How the definition helps.** On the self-products of the Breuil–Kisin prism the gluing data reduce to θ, so cohomology is the cone of θ and lives in degrees zero and one (our own summary). The vanishing above degree one for full prismatic coefficients is a separate theorem in the same paper.

**Paper or page:** [Hodge--Tate prismatic crystals and Sen theory](https://arxiv.org/abs/2311.07024), [Hodge--Tate prismatic crystals and Sen theory](https://arxiv.org/abs/2311.07024), [Hodge--Tate prismatic crystals and Sen theory](https://arxiv.org/abs/2311.07024), [Hodge--Tate prismatic crystals and Sen theory](https://arxiv.org/abs/2311.07024). It says: “Let 𝕄 ∈ Vect((𝒪<sub>K</sub>)\_Δ,\*, 𝒪\_Δ) (a such object is called a crystal). Then H<sup>i</sup>((𝒪<sub>K</sub>)\_Δ, 𝕄) = 0, ∀ i ≥ 2”

**Sources:**

- [H. Gao, Y. Min and Y. Wang, Hodge–Tate prismatic crystals and Sen theory, preprint (2023), arXiv:2311.07024](https://arxiv.org/abs/2311.07024)

### Laurent F-crystals are étale ℤₚ-local systems on the generic fibre

**Remember:** Invert I, keep Frobenius invertible, and you get étale local systems.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F30 (p-adic cohomology, crystalline cohomology), 11F80, 14G45. arXiv math.AG, math.NT. Level 4: research.

**Definition.** A Laurent F-crystal on X assigns each prism (A,I) over X a finite projective module over the p-adic completion of A\[1/I\]. It supplies compatible base-change isomorphisms and an isomorphism from the Frobenius pullback to the module.

**Problem.** For a bounded p-adic formal scheme X, Laurent F-crystals on X are equivalent to ℤₚ-local systems on the adic generic fibre of X. These are étale sheaves of finite free ℤₚ-modules, a family version of Galois representations.

**How the definition helps.** The Frobenius isomorphism makes the module an étale φ-module, and étale φ-modules over Witt rings are local systems (our own). On a perfect prism the completed A\[1/I\] is such a Witt ring, and Katz’s Artin–Schreier–Witt theory gives the match (our own). Bhatt–Scholze reduce the general case to perfect prisms (our own summary).

**Paper or page:** [Prismatic F-crystals and Lubin-Tate (φq,Γ)-modules](https://arxiv.org/abs/2303.07620). It says: “Let X be a bounded formal scheme adic over Spf ℤ<sub>p</sub> with adic generic fiber X\_η. Then there is an equivalence Vect(X\_Δ, 𝒪\_Δ\[1/ℐ\]<sup>∧\_</sup>(p))<sup>φ = 1</sup> ≃ Loc\_ℤ<sub>p</sub>(X\_η).”

**Sources:**

- [B. Bhatt and P. Scholze, Prismatic F-crystals and crystalline Galois representations, Cambridge Journal of Mathematics 11 (2023)](https://doi.org/10.4310/cjm.2023.v11.n2.a3)

### Locally filtered free F-crystals are exactly vector bundles on the syntomification

**Remember:** F-gauges are F-crystals whose Nygaard filtration has a local basis.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F30 (p-adic cohomology, crystalline cohomology), 11F80. arXiv math.AG, math.NT. Level 4: research.

**Definition.** A prismatic F-crystal is locally filtered free if its Nygaard-filtered Frobenius pullback locally splits as a finite sum of shifted filtered free lines. For the prism (A,I), the standard line has filtration Iⁿ for n ≥ 0 and A for n &lt; 0 (our own gloss). An F-gauge on 𝔛 is a vector bundle on the syntomification of 𝔛.

**Problem.** Over a base formal W-scheme 𝔛, forgetting structure gives an equivalence from F-gauges to locally filtered free prismatic F-crystals, exact in both directions. Effective F-crystals of height at most p − 2 are automatically locally filtered free.

**How the definition helps.** The condition asks the Nygaard filtration to have a local basis, which is the extra structure an F-gauge records. The height bound p − 2 lets Imai, Kato and Youcis check this condition directly (Proposition 3.3).

**Paper or page:** [An integral analogue of Fontaine's crystalline functor](https://arxiv.org/abs/2504.16282), [An integral analogue of Fontaine's crystalline functor](https://arxiv.org/abs/2504.16282), [An integral analogue of Fontaine's crystalline functor](https://arxiv.org/abs/2504.16282). It says: “The equivalence R\_𝔛: 𝐕𝐞𝐜𝐭(𝔛<sup>syn</sup>) ⥲ 𝐕𝐞𝐜𝐭<sup>φ,lff</sup>(𝔛\_Δ) given by the forgetful functor is bi-exact.”

**Sources:**

- [N. Imai, H. Kato and A. Youcis, An integral analogue of Fontaine's crystalline functor, preprint (2025), arXiv:2504.16282](https://arxiv.org/abs/2504.16282)

### One Ainf-cohomology shows étale torsion is at most crystalline torsion

**Remember:** One décalage complex specializes to both étale and crystalline cohomology.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F30 (p-adic cohomology, crystalline cohomology), 14F20. arXiv math.AG, math.NT. Level 4: research.

**Definition.** Ainf-cohomology of a smooth proper formal scheme over 𝒪 is RΓ(Lη(μ)Rν∗𝔸inf), one complex that specializes both to étale and to crystalline cohomology. Here 𝒪 is the valuation ring of a complete algebraically closed extension of ℚₚ, and μ comes from compatible primitive p-power roots of unity.

**Problem.** Let 𝒳 be a smooth proper formal scheme over the integers of a p-adic field K, with perfect residue field k. The torsion in étale Hⁱ of the geometric generic fibre has length at most that of the torsion in crystalline Hⁱ(𝒳k/W(k)).

**How the definition helps.** Inverting μ gives étale cohomology tensored with Ainf\[1/μ\], and base change to W(k̄) gives crystalline cohomology, so both come from one module. Its cohomology groups are Breuil–Kisin–Fargues modules, whose torsion can only grow at the closed point (our own summary of Bhatt–Morrow–Scholze). The étale and crystalline comparison theorems for RΓ(Ainf) do the work.

**Paper or page:** [Bounding crystalline torsion from étale torsion](https://arxiv.org/abs/2506.13543). It says: “There is an inequality length(Hⁱ\_ét(𝒳<sub>K</sub>̄, ℤ<sub>p</sub>)<sub>tors</sub>) ≤ length(Hⁱ<sub>crys</sub>(𝒳<sub>k</sub>/W(k))<sub>tors</sub>). In particular, if Hⁱ<sub>crys</sub>(𝒳<sub>k</sub>/W(k))<sub>tors</sub> = 0, then Hⁱ\_ét(𝒳<sub>K</sub>̄, ℤ<sub>p</sub>)<sub>tors</sub> = 0.”

**Sources:**

- [Bhargav Bhatt, Matthew Morrow and Peter Scholze, Integral p-adic Hodge theory, Publications Mathématiques de l'IHÉS (2018)](https://doi.org/10.1007/s10240-019-00102-z)
- [Bounding crystalline torsion from étale torsion, arXiv:2506.13543 (2025)](https://arxiv.org/abs/2506.13543)

### Overconvergence gives the affine line primitives

**Remember:** Extra radius absorbs the denominators from integration.

*Rules out counterexamples. Confidence: medium.* MSC 14F30 (p-adic cohomology, crystalline cohomology), 11S80. arXiv math.AG, math.NT. Level 4: research.

**Definition.** A p-adic power series is overconvergent when it converges on some disc of radius greater than one, not only on the closed unit disc. Monsky–Washnitzer cohomology of the affine line over 𝔽ₚ uses such series over ℚₚ, so its first group is overconvergent forms f(x) dx modulo derivatives.

**Problem.** Every overconvergent one-form in one variable over ℚₚ has an overconvergent primitive. Thus the first Monsky–Washnitzer cohomology of the affine line over 𝔽ₚ vanishes.

**How the definition helps.** Integration divides the coefficient of xⁿ⁻¹ by n, which multiplies its size by at most n, and any smaller radius still above one absorbs that growth (our own proof). On the closed unit disc alone this fails. Coefficients pᵏ in degrees p²ᵏ − 1 integrate to p⁻ᵏ, which do not tend to zero (our own example).

**nLab:** [Monsky-Washnitzer cohomology](https://ncatlab.org/nlab/show/Monsky-Washnitzer+cohomology). It says: “Monsky-Washnitzer cohomology is a cohomology theory for affine algebraic schemes over fields of positive characteristic.”

**Sources:**

- [Paul Monsky and Gerard Washnitzer, Formal Cohomology I (1968)](https://doi.org/10.2307/1970571)

### Prismatic cohomology preserves derived pushouts

**Remember:** A left adjoint carries a derived pushout to a derived pushout.

*True by definition.* MSC 14F30 (p-adic cohomology, crystalline cohomology). arXiv math.AG, math.NT. Level 4: research.

**Definition.** Fix a bounded prism (A,I). Derived prismatic cohomology of a derived A/I-algebra R is the universal derived (p,I)-complete δ-algebra P over A with a map R → P ⊗ᴸ<sub>A</sub> A/I, so it is left adjoint to reduction modulo I.

**Problem.** The derived prismatic construction sends pushouts of derived A/I-algebras to pushouts of complete derived δ-rings over A.

**How the definition helps.** A left adjoint preserves all colimits, pushouts included (our own proof). The comparison theorem identifies this construction on p-complete animated algebras, that is derived commutative rings, with Bhatt and Scholze’s derived prismatic cohomology.

**Paper or page:** [Derived δ-Rings and Relative Prismatic Cohomology](https://arxiv.org/abs/2303.17447v1). It says: “is left adjoint to $- \\otimes <sub>A</sub> \\overline{A}$.”

**Sources:**

- [Derived δ-Rings and Relative Prismatic Cohomology](https://arxiv.org/abs/2303.17447v1)

### Prismatic Dieudonné crystals classify p-divisible groups over quasi-syntomic rings

**Remember:** One crystal on all prisms replaces many Dieudonné theories.

*Makes the theorem clean to state or prove.* MSC 14F30 (p-adic cohomology, crystalline cohomology), 14L05. arXiv math.AG, math.NT. Level 4: research.

**Definition.** A prismatic Dieudonné crystal assigns a finite projective A-module M to every prism (A,I) over R, compatibly with base change. Its linearized Frobenius φ∗M → M becomes invertible after inverting I and has cokernel killed by I.

**Problem.** For quasi-syntomic R, sending a p-divisible group to its prismatic Dieudonné crystal is contravariant and fully faithful, meaning bijective on maps. It is an anti-equivalence, an equivalence that reverses arrows, when R has a quasi-syntomic cover by a perfectoid ring.

**How the definition helps.** One definition works over every quasi-syntomic base, so one theorem covers bases that earlier Dieudonné theories treated one at a time. Over perfectoid rings its value at Fontaine’s prism agrees with the Scholze–Weinstein and Lau modules. The Anschütz–Le Bras proof descends from quasiregular semiperfectoid rings (our own summary).

**Wikipedia:** [Dieudonné module](https://en.wikipedia.org/wiki/Dieudonn%C3%A9_module). It says: “Very recently, the notion of prismatic cohomology (due to Bhatt and Scholze) has been used by Anschütz-Le Bras, Madapusi-Mondal, and Mondal to obtain generalisations of the notion of Dieudonné crystal in mixed characteristic.”

**Paper or page:** [The prismatic realization functor for Shimura varieties of abelian type](https://arxiv.org/abs/2310.08472), [An integral analogue of Fontaine's crystalline functor](https://arxiv.org/abs/2504.16282). It says: “The functor ℳ\_Δ defines a contravariant fully faithful embedding ℳ\_Δ: 𝐁𝐓<sub>p</sub>(R) → 𝐕𝐞𝐜𝐭<sup>φ\_</sup>\[0,1\](R\_Δ), which is an anti-equivalence if R admits a quasi-syntomic cover R → R̃ with R̃ perfectoid.”

**Sources:**

- [J. Anschütz and A.-C. Le Bras, Prismatic Dieudonné theory, Forum of Mathematics, Pi 11 (2023) e2](https://doi.org/10.1017/fmp.2022.22)

### Quasiregular semiperfectoid rings give prismatic sites a final object

**Remember:** For quasiregular semiperfectoid rings, prismatic cohomology is just one prism.

*Makes the theorem clean to state or prove.* MSC 14F30 (p-adic cohomology, crystalline cohomology), 14G45. arXiv math.AG, math.NT. Level 4: research.

**Definition.** A quasiregular semiperfectoid ring is a p-complete quasisyntomic ring R that receives a map from a perfectoid ring and has Frobenius surjective on R/p. Quasisyntomic means that R has bounded p-power torsion and that the cotangent complex L(R/ℤₚ) ⊗ᴸ<sub>R</sub> R/p has Tor amplitude in degrees −1 and 0.

**Problem.** Let (A, I) be a perfect prism and R a quasiregular semiperfectoid A/I-algebra. Then the prismatic cohomology Δ(R/A) is a ring in degree 0. It is a prism over (A, I), and it is the final object of the prismatic site of R.

**How the definition helps.** Bhatt and Scholze construct a universal prism over R and identify its ring with discrete relative prismatic cohomology (Proposition 7.10). Universality gives finality because arrows in the prismatic site reverse prism maps (our own explanation).

**Paper or page:** [Derived δ-Rings and Relative Prismatic Cohomology](https://arxiv.org/abs/2303.17447). It says: “Then Δ<sub>R</sub>/A is discrete and naturally admits the structure of a prism over (A,I). Moreover, it is the final object in the relative (or absolute) prismatic site of R.”

**Sources:**

- [B. Bhatt and P. Scholze, Prisms and prismatic cohomology, Annals of Mathematics 196 (2022)](https://doi.org/10.4007/annals.2022.196.3.5)

### Sheaves on the Cartier–Witt stack are prismatic crystals

**Remember:** Each prism is a point of the stack, so sheaves are crystals.

*Makes the theorem clean to state or prove.* MSC 14F30 (p-adic cohomology, crystalline cohomology), 14D23, 14A30. arXiv math.AG, math.NT. Level 4: research.

**Definition.** A prismatic crystal of complexes on X assigns a derived (p,I)-complete A-complex to each prism (A,I) over X. Each prism map identifies the target complex with completed derived base change of the source, coherently under composition.

**Problem.** For a quasi-syntomic p-adic formal scheme X, quasi-coherent complexes on the prismatization of X are the same as prismatic crystals on X. The same holds over A/Iⁿ, for the closed part cut out by Iⁿ.

**How the definition helps.** Each prism (A,I) over X gives a chart Spf A of the prismatization of X (our own explanation). Restriction of a quasi-coherent complex to these charts gives exactly the compatible base changes of a crystal (our own explanation). Bhatt–Lurie flat descent proves that the charts recover the complex, also after reduction modulo Iⁿ.

**nLab:** [prismatization](https://ncatlab.org/nlab/show/prismatization), [prismatic cohomology](https://ncatlab.org/nlab/show/prismatic+cohomology). It says: “When X is quasi-syntomic, one can identify the ∞-category of crystals of (p,I\_Δ)-complete complexes on (X\_Δ,𝒪\_Δ) with the derived ∞-category of quasi-coherent sheaves on WCart<sub>X</sub>”

**Paper or page:** [On the prismatization of 𝒪K beyond the Hodge-Tate locus](https://arxiv.org/abs/2409.02051), [On the prismatization of 𝒪K beyond the Hodge-Tate locus](https://arxiv.org/abs/2409.02051). It says: “Assume that X is a quasi-syntomic p-adic formal scheme, then there is an equivalence 𝒟<sub>qc</sub>(X<sub>n</sub><sup>Δ</sup>) ⥲ lim\_(A, I)∈X\_Δ 𝒟̂(A/I<sup>n</sup>) =: 𝒟<sub>crys</sub>(X\_Δ, 𝒪\_Δ/ℐ\_Δ<sup>n</sup>) of symmetric monoidal stable ∞-categories.”

**Sources:**

- [B. Bhatt and J. Lurie, Absolute prismatic cohomology, preprint (2022), arXiv:2201.06120](https://arxiv.org/abs/2201.06120)
- [V. Drinfeld, Prismatization, Selecta Mathematica (2024)](https://doi.org/10.1007/s00029-024-00937-3)
- [B. Bhatt, Algebraic geometry in mixed characteristic, preprint (2021), arXiv:2112.12010](https://arxiv.org/abs/2112.12010)

### Syntomic cohomology is the fiber of canonical minus Frobenius

**Remember:** Syntomic cohomology: degree-zero sections where both routes to M\[1/t\] agree.

*True by definition. Confidence: medium.* MSC 14F30 (p-adic cohomology, crystalline cohomology), 19D55. arXiv math.AG, math.NT. Level 4: research.

**Definition.** Over 𝔽ₚ, a perfect prismatic F-gauge is a perfect graded complex M over ℤₚ\[t,u\]/(tu − p), with t of degree −1 and u of degree 1. It carries a Frobenius identification of the degree-zero parts of M\[1/u\] and M\[1/t\]. Its syntomic cohomology is its complex of sections on the stack that this identification glues (our own description).

**Problem.** For such a gauge M, syntomic cohomology is the fiber of the difference of two maps from M⁰ to M\[1/t\]⁰. The first localizes at t, and the second localizes at u and applies the Frobenius identification.

**How the definition helps.** Sections on a stack glued from two pieces form the homotopy equalizer of the two restriction maps. In a stable category this equalizer is the fiber of the difference of the two maps (our own explanation).

**Paper or page:** [Special Values without Semi-Simplicity Via K-Theory](https://arxiv.org/abs/2404.18367). It says: “the syntomic cohomology of a given M ∈ F-Gauge<sup>perf\_Δ</sup> is computed by RΓ<sub>syn</sub>(M) = fib(M⁰ —(t<sup>∞</sup> − φ∘u<sup>∞</sup>)→ M\[1/t\])”

**Sources:**

- [Logan Hyslop, Special Values without Semi-Simplicity Via K-Theory, arXiv:2404.18367 (2025)](https://arxiv.org/abs/2404.18367)

### Truncated Barsotti–Tate groups are bundles on the syntomification

**Remember:** Weights zero and one on the syntomic stack give truncated p-divisible groups.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F30 (p-adic cohomology, crystalline cohomology), 14L05. arXiv math.AG, math.NT. Level 4: research.

**Definition.** An F-gauge on X is a vector bundle on its syntomification Xˢʸⁿ, one stack that holds Dieudonné-type data over every base. Modulo pⁿ, it has weights in {0,1} if its Hodge–Tate graded restriction vanishes in every other weight (our own description).

**Problem.** Under the base hypotheses of Theorem C, for every n ≥ 1, level-n Barsotti–Tate groups correspond to vector bundles on Xˢʸⁿ modulo pⁿ. The bundles have Hodge–Tate weights in {0,1}, and the equivalence respects Cartier duality.

**How the definition helps.** The weights 0 and 1 match the two Hodge–Tate weights of a p-divisible group, so these bundles are the right linear data (our own). The group attached to a bundle M has as points over C the truncated syntomic cohomology of C with coefficients in M. Theorem C of the paper shows that this functor is represented by a truncated Barsotti–Tate group.

**Paper or page:** [An algebraicity conjecture of Drinfeld and the moduli of p-divisible groups](https://arxiv.org/abs/2412.10226), [An algebraicity conjecture of Drinfeld and the moduli of p-divisible groups](https://arxiv.org/abs/2412.10226). It says: “Then there is a canonical equivalence of categories 𝒢ₙ : Vect<sub>0,1</sub>(X<sup>syn</sup> ⊗ ℤ/pⁿℤ) ≃→ BTₙ(X) compatible with Cartier duality.”

**Sources:**

- [An algebraicity conjecture of Drinfeld and the moduli of p-divisible groups, arXiv:2412.10226](https://arxiv.org/abs/2412.10226)

### Augmentation powers bound integral length

**Remember:** Each factor γ − 1 eats at least one form.

*Makes the theorem clean to state or prove.* MSC 14F35 (Homotopy theory and fundamental groups in algebraic geometry), 58A12. arXiv math.AG. Level 4: research.

**Definition.** Fix a base point on a smooth complex algebraic curve and take the real group algebra of its fundamental group. Its augmentation ideal J is spanned by the differences γ − 1 of a loop and the constant loop, and Jˢ⁺¹ is spanned by the products of s + 1 such differences (our own).

**Problem.** Every deformation-invariant linear combination of iterated integrals of length at most s (at most s one-forms integrated in order along the loop) vanishes on Jˢ⁺¹. So it defines a linear functional on the quotient of the group algebra by Jˢ⁺¹.

**How the definition helps.** Chen’s formula splits an integral of r forms over a product of loops into consecutive blocks of forms, one block per factor (our own). Each factor γ − 1 cancels the empty block, so it needs at least one form (our own). So s forms cannot supply s + 1 factors, and the integral vanishes on Jˢ⁺¹ (our own).

**Paper or page:** [Higher order modular forms and mixed Hodge theory](https://arxiv.org/abs/0909.0714). It says: “⟨∫ ω₁ … ωᵣ, ∏ᵢ₌₁ˢ (αᵢ − 1)⟩ = { ∏ᵢ₌₁ˢ ∫αⱼ ωⱼ if r = s; 0 if r &lt; s }.”

**Sources:**

- [Kuo-Tsai Chen, Iterated integrals, fundamental groups and covering spaces (1975)](https://doi.org/10.1090/S0002-9947-1975-0377960-0)

### Length two detects puncture commutators

**Remember:** Ordered integrals notice which puncture is circled first.

*Makes the theorem clean to state or prove.* MSC 14F35 (Homotopy theory and fundamental groups in algebraic geometry), 58A12. arXiv math.AG. Level 4: research.

**Definition.** On ℂ minus 0 and 1, the ordered integral of α = dz/(2πiz) then β = dz/(2πi(z − 1)) along a path integrates α at an earlier time and β at a later time. Take positive based loops a and b around 0 and 1, each with zero winding around the other puncture.

**Problem.** The ordered integral on the loop aba⁻¹b⁻¹ equals one, although every ordinary integral of a closed one-form on that loop vanishes.

**How the definition helps.** Chen’s formula I(uv) = I(u) + I(v) + A(u)B(v), with A and B the single integrals of α and β, makes the ordered integral depend on order. On the commutator the terms leave A(a)B(b) − A(b)B(a) = 1 (our own calculation). Ordinary closed-form integrals are additive, so they vanish on commutators.

**Paper or page:** [Higher order modular forms and mixed Hodge theory](https://arxiv.org/abs/0909.0714). It says: “⟨∫ ω₁ … ωᵣ, ∏ᵢ₌₁ˢ (αᵢ − 1)⟩ = { ∏ᵢ₌₁ˢ ∫αⱼ ωⱼ if r = s; 0 if r &lt; s }.”

**Sources:**

- [Kuo-Tsai Chen, Iterated integrals, fundamental groups and covering spaces (1975)](https://doi.org/10.1090/S0002-9947-1975-0377960-0)

### One connection gives all unipotent transports

**Remember:** Carry the marked vector once and map it to every bundle.

*True by definition.* MSC 14F35 (Homotopy theory and fundamental groups in algebraic geometry). arXiv math.AG. Level 4: research.

**Definition.** A universal pointed unipotent connection is a pro-object U with a vector e at the base point. For every vector v at the base point of any unipotent connection V, one filtered by subconnections with trivial quotients, exactly one connection map U → V sends e to v.

**Problem.** Transporting the universal marked vector determines transport of every starting vector in every unipotent connection on the curve.

**How the definition helps.** A connection map commutes with transport along every path, so transporting e and mapping it to V gives the transport of v (our own). The substantive theorem identifies the explicit elliptic Knizhnik–Zamolodchikov–Bernard equation, marked by 1, with this universal object.

**Paper or page:** [The de Rham period map for punctured elliptic curves and the KZB equation](https://arxiv.org/abs/2306.02171). It says: “represents the universal unipotent pointed connection on X.”

**Sources:**

- [Ben Moore, The de Rham period map for punctured elliptic curves and the KZB equation](https://arxiv.org/abs/2306.02171)

### Ainf-cohomology specializes to de Rham cohomology at q equal to 1

**Remember:** Set q = 1 in the q-de Rham complex and you get de Rham.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F40 (de Rham cohomology and algebraic geometry), 14F30. arXiv math.NT, math.AG. Level 4: research.

**Definition.** The relative AΩ complex applies Lη(μ) to the derived direct image of the pro-étale Ainf sheaf, where μ = q − 1 and q = \[ε\] for compatible primitive p-power roots of unity ε. In a torus coordinate T it is locally a q-de Rham complex, whose q-derivative sends Tⁿ to \[n\]q Tⁿ⁻¹ with \[n\]q = 1 + q + ⋯ + qⁿ⁻¹.

**Problem.** Let 𝔛 → 𝔜 be a smooth map of p-adic formal schemes over 𝒪, the integers of a complete algebraically closed extension of ℚₚ. Derived base change of AΩ along Fontaine’s map θ : Ainf → 𝒪 gives the relative de Rham complex, up to modules killed by the maximal ideal of 𝒪. When 𝔜 is locally of finite type over 𝒪, the comparison is exact.

**How the definition helps.** Fontaine’s map θ sends q to one, so \[n\]q specializes to n and the q-derivative becomes ordinary differentiation (our own calculation). Gaisin–Koshikawa’s de Rham comparison supplies the local model and the required derived base change.

**Paper or page:** [Relative $A<sub>\\rm inf</sub>$-cohomology](https://arxiv.org/abs/2206.07983), [Relative $A<sub>\\rm inf</sub>$-cohomology](https://arxiv.org/abs/2206.07983). It says: “There is a morphism in D(D, 𝒪) q\*Ω•<sub>𝔛/𝔜</sub> → AΩ<sub>𝔛/𝔜</sub> ⊗ᴸ<sub>A<sub>inf</sub>, θ</sub> 𝒪. whose image in D(D, 𝒪ᵃ) is an almost isomorphism.”

**Sources:**

- [Ildar Gaisin and Teruhisa Koshikawa, Relative Ainf-cohomology, arXiv:2206.07983 (2022)](https://arxiv.org/abs/2206.07983)
- [Bhargav Bhatt, Matthew Morrow and Peter Scholze, Integral p-adic Hodge theory, Publications Mathématiques de l'IHÉS (2018)](https://doi.org/10.1007/s10240-019-00102-z)

### Defining periods by integrals over semi-algebraic sets makes them a ring

**Remember:** Multiply periods by taking the product of their domains.

*True by definition.* MSC 14F40 (de Rham cohomology and algebraic geometry), 11J81. arXiv math.AG, math.NT. Level 4: research.

**Definition.** A complex number is a period if each of its real and imaginary parts is an absolutely convergent integral of a rational function over ℚ. Each integration domain must be a semialgebraic subset of some ℝⁿ, that is, a set given by polynomial inequalities with rational coefficients.

**Problem.** The periods form a subring of the complex numbers that contains the rational numbers.

**How the definition helps.** Real periods are exactly the differences of volumes of bounded semialgebraic sets defined over ℚ, so it suffices to add and multiply volumes. A product of domains multiplies volumes by Fubini, and a disjoint union adds them after padding dimensions with unit intervals (our own argument). Rationals are lengths of intervals, and the usual complex arithmetic formulas then give closure for complex periods.

**Wikipedia:** [Period (number theory)](https://en.wikipedia.org/wiki/Period_%28number_theory%29). It says: “Sums and products of periods remain periods, so that the periods form a ring”

**Paper or page:** [Une introduction aux périodes](https://arxiv.org/abs/2210.03407v1), [Une introduction aux périodes](https://arxiv.org/abs/2210.03407v1). It says: “Les périodes forment un sous-anneau de celui des nombres complexes contenant les nombres rationnels.”

**Sources:**

- [Une introduction aux périodes, arXiv:2210.03407v1 (2022)](https://arxiv.org/abs/2210.03407v1)
- [M. Kontsevich, D. Zagier, Periods, in Mathematics Unlimited – 2001 and Beyond, Springer (2001)](https://doi.org/10.1007/978-3-642-56478-9_39)

### Derived de Rham cohomology is the largest filtered divided power thickening

**Remember:** The universal filtered divided power thickening maps uniquely to every other one over A.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F40 (de Rham cohomology and algebraic geometry), 13D03, 14F30. arXiv math.AG, math.AC. Level 4: research.

**Definition.** A filtered divided power thickening of A is a filtered derived divided power R-algebra that maps to A, with conditions that we omit. The largest such thickening is the initial one: the space of filtration-preserving divided power maps over A from it to any other thickening is contractible.

**Problem.** For a derived commutative algebra A over R, derived de Rham cohomology with its Hodge filtration is the largest filtered divided power thickening of A. For a smooth map R → A it agrees with the classical de Rham complex.

**How the definition helps.** An initial object is unique up to unique equivalence, so derived de Rham cohomology defined this way needs no choices. The older definition, due to Illusie, uses a chosen resolution of A (our own explanation). The abstract says the approach recovers Illusie’s derived de Rham cohomology.

**Paper or page:** [Divided Powers and Derived De Rham Cohomology](https://arxiv.org/abs/2405.05153v2). It says: “together with the Hodge filtration on it, in terms of the universal property as the largest filtered divided power thickening of A.”

**Sources:**

- [Kirill Magidson, Divided Powers and Derived De Rham Cohomology, arXiv:2405.05153 (2024)](https://arxiv.org/abs/2405.05153v2)

### Derived de Rham cohomology makes the prismatic de Rham comparison functorial

**Remember:** Derived de Rham works for every algebra, even the quotient A/I.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F40 (de Rham cohomology and algebraic geometry), 14F30. arXiv math.AG, math.NT. Level 4: research.

**Definition.** Derived de Rham cohomology dR(B/A) extends the de Rham complex to every A-algebra B, including non-smooth ones such as A/I. It resolves B by simplicial polynomial A-algebras, applies the de Rham complex degreewise, realizes the result, and takes its derived p-completion.

**Problem.** Let (A, I) be a bounded prism and X a smooth proper formal scheme over A/I. The Frobenius twist of prismatic cohomology of X, tensored with dR((A/I)/A), is dR(X/A).

**How the definition helps.** Because dR is defined for the quotient map A → A/I, it can serve as the coefficient algebra of the comparison. After Frobenius pullback, prismatic cohomology tensored with this algebra gives dR(X/A), functorially in X (our own explanation).

**Paper or page:** [Comparison of prismatic cohomology and derived de Rham cohomology](https://arxiv.org/abs/2012.14064). It says: “Let (A,I) be a bounded prism, and let X be a smooth proper (p-adic) formal scheme over Spf(A/I). Then we have a functorial isomorphism RΓ\_Δ(X/A) ⊗ᴸ<sub>A, φ<sub>A</sub></sub> A ⊗ᴸ<sub>A</sub> dR<sup>∧<sub></sup>(A/I)/A</sub> ≅ RΓ(X, dR<sup>∧<sub>−</sup>/A</sub>),”

**Sources:**

- [Shizhang Li and Tong Liu, Comparison of prismatic cohomology and derived de Rham cohomology, arXiv:2012.14064 (2022)](https://arxiv.org/abs/2012.14064)

### Derived F-zips exist for every smooth proper map in characteristic p

**Remember:** Filter the de Rham complex itself, not its cohomology.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F40 (de Rham cohomology and algebraic geometry), 14F30, 14C30. arXiv math.AG. Level 4: research.

**Definition.** A derived F-zip in characteristic p is a perfect complex with a finite descending and a finite ascending filtration by perfect complexes. For each index it has an equivalence from the Frobenius pullback of the descending graded piece to the ascending graded piece.

**Problem.** Every smooth proper morphism in characteristic p gives a derived F-zip. This derived F-zip is strong exactly when the Hodge–de Rham spectral sequence degenerates and the Hodge sheaves are locally free.

**How the definition helps.** The de Rham complex carries the Hodge and conjugate filtrations at the level of complexes, before taking cohomology. The Cartier isomorphism identifies their graded pieces after Frobenius pullback (our own explanation). The strongness criterion then tests degeneration and local freeness on cohomology.

**Paper or page:** [Derived F-zips](https://arxiv.org/abs/2208.01517v5), [Derived F-zips](https://arxiv.org/abs/2208.01517v5). It says: “As there are Enriques-surfaces in characteristic 2 with non-degenerate Hodge-de Rham spectral sequence, this gives a new approach, which could previously not be obtained by the classical theory of F-zips.”

**Sources:**

- [Can Yaylali, Derived F-zips, arXiv:2208.01517 (2024), Épijournal de Géométrie Algébrique, Volume 8 (April 11, 2024) epiga:10375](https://arxiv.org/abs/2208.01517v5)

### Middle cohomology inherits perfect duality

**Remember:** Passing to the image removes exactly the pairing kernels.

*True by definition.* MSC 14F40 (de Rham cohomology and algebraic geometry). arXiv math.AG. Level 4: research.

**Definition.** On a smooth projective complex curve minus finitely many points, take a vector bundle with a flat algebraic connection. Its middle de Rham cohomology is the image of compactly supported cohomology in ordinary cohomology.

**Problem.** Middle cohomology in degree one pairs perfectly with middle cohomology of the dual connection. A perfect pairing identifies either space with the linear dual of the other.

**How the definition helps.** Taking the image removes exactly the classes that pair to zero with everything on the other side (our own linear algebra argument). Duality pairs compactly supported cohomology of a connection with ordinary cohomology of its dual, and the maps that forget supports are transposes for these pairings. Their kernels are the classes divided out, so the pairing on images is perfect (our own).

**Paper or page:** [Quadratic relations between periods of connections](https://arxiv.org/abs/2005.11525v4). It says: “These pairings are non-degenerate and their matrices satisfy the following relations”

**Sources:**

- [Javier Fresán, Claude Sabbah, Jeng-Daw Yu, Quadratic relations between periods of connections](https://arxiv.org/abs/2005.11525v4)

### Period pairings make Bessel matrices invertible

**Remember:** Perfect pairings have invertible matrices, and Bessel moments form one.

*True by definition.* MSC 14F40 (de Rham cohomology and algebraic geometry). arXiv math.AG. Level 4: research.

**Definition.** For a connection whose de Rham cohomology and rapid decay homology are paired perfectly by integration, the period matrix records the integral of each basis form over each basis cycle.

**Problem.** Fix k ≥ 1 and put n = ⌊(k − 1)/2⌋. The matrix indexed by 0 ≤ b,j ≤ n with entries ∫₀∞ I₀(t)ᵇ K₀(t)ᵏ⁻ᵇ t²ʲ dt is invertible. Here I₀ and K₀ are the order-zero modified Bessel functions.

**How the definition helps.** The matrix of a perfect pairing is invertible in any bases. Corollary 26 identifies the Bessel matrix with this period matrix up to nonzero row and column factors, which keep it invertible (our own). The substantive work is finding the bases and computing the integrals.

**Paper or page:** [On the Periods of Twisted Moments of the Kloosterman Connection](https://arxiv.org/abs/2306.15216v2). It says: “Moreover, P is invertible.”

**Sources:**

- [Ping-Hsun Chuang, Jeng-Daw Yu, On the Periods of Twisted Moments of the Kloosterman Connection](https://arxiv.org/abs/2306.15216v2)

### Period torsors give Galois coactions

**Remember:** Compose comparisons with symmetries to act on periods.

*True by definition.* MSC 14F40 (de Rham cohomology and algebraic geometry), 14C15, 18M25. arXiv math.AG, math.NT. Level 4: research.

**Definition.** The period torsor is the scheme of tensor-natural isomorphisms from the de Rham to the Betti fiber functor on a neutral Tannakian category of motives over ℚ. The Betti motivic Galois group, the tensor-natural automorphisms of the Betti functor, acts on it by composition.

**Problem.** The algebra of formal periods has a coaction, an algebra map describing how its functions change under Betti symmetries.

**How the definition helps.** A Betti symmetry acts on every comparison by composition, and evaluating a function after this action gives the coaction (our own argument). Associativity of composition gives its composition law. The torsor theorem identifies this function algebra with formal periods given by geometric generators and relations.

**nLab:** [motivic Galois group](https://ncatlab.org/nlab/show/motivic+Galois+group). It says: “We show that the spectrum of Kontsevich's algebra of formal periods is a torsor under the motivic Galois group for mixed motives over the rational numbers.”

**Paper or page:** [Functional Transcendence of Periods and the Geometric André–Grothendieck Period Conjecture](https://arxiv.org/abs/2208.05182v2). It says: “The scheme Spec ℙ̃(k) is naturally a torsor for the motivic Galois group Gₘₒₜ(k, γ) base-changed to k.”

**Sources:**

- [Huber and Müller-Stach, Periods and Nori Motives](https://link.springer.com/book/10.1007/978-3-319-50926-6)
- [Ben Bakker, Jacob Tsimerman, Functional Transcendence of Periods and the Geometric André–Grothendieck Period Conjecture](https://arxiv.org/abs/2208.05182v2)

### Rapid decay recovers missing periods

**Remember:** Paths may run to infinity, but only where the weight dies.

*Makes the theorem clean to state or prove.* MSC 14F40 (de Rham cohomology and algebraic geometry). arXiv math.AG, math.NT. Level 4: research.

**Definition.** On a smooth complex affine curve with a regular function f, rapid decay homology uses paths that may run off to the points at infinity. They may end there only in directions where the weight exp(−f) tends to zero faster than every power of the local distance.

**Problem.** The complex affine line has zero ordinary first homology. For f(x) = x², its rapid decay homology contains a class with nonzero integral.

**How the definition helps.** Rapid decay admits both ends of the real axis, so this unbounded path becomes a cycle. In our own example, integrating exp(−x²) dx along it gives √π. The rapid decay pairing theorem makes this value depend only on the class, so the cycle represents a nonzero class.

**Paper or page:** [Une introduction aux périodes](https://arxiv.org/abs/2210.03407v1). It says: “L'intégration induit un accouplement parfait”

**Sources:**

- [Hien and Roucairol, Integral representations for solutions of exponential Gauß-Manin systems](https://doi.org/10.24033/bsmf.2564)

### Tate inversion extends the period algebra

**Remember:** Invert the Tate line, and its period 2πi gets inverted.

*True by definition.* MSC 14F40 (de Rham cohomology and algebraic geometry), 14C15. arXiv math.AG, math.NT. Level 4: research.

**Definition.** The full category of Nori motives over ℚ is the tensor localization of effective Nori motives at the Tate line. This line has period 2πi, obtained by integrating dz/z around the positive unit circle.

**Problem.** The numerical period algebra of all Nori motives over ℚ is the effective period algebra with 1/(2πi) adjoined.

**How the definition helps.** Tensor products multiply periods, so inverting the Tate line inverts its period 2πi. Every full motive is an effective one tensored with an inverse power of the Tate line, so its periods are effective periods divided by powers of 2πi (our own calculation). Nori’s theorem shows that this construction gives a category with duals.

**Paper or page:** [Functional Transcendence of Periods and the Geometric André–Grothendieck Period Conjecture](https://arxiv.org/abs/2208.05182v2). It says: “by inverting ℋ¹ι(𝔾ₘ, {1}) is a rigid tensor category with fiber functor Hι.”

**Sources:**

- [Huber and Müller-Stach, Periods and Nori Motives](https://link.springer.com/book/10.1007/978-3-319-50926-6)
- [Ben Bakker, Jacob Tsimerman, Functional Transcendence of Periods and the Geometric André–Grothendieck Period Conjecture](https://arxiv.org/abs/2208.05182v2)

### Tensor comparisons multiply motivic periods

**Remember:** Tensor the vectors and the functionals to multiply their periods.

*True by definition.* MSC 14F40 (de Rham cohomology and algebraic geometry), 14C15, 18M25. arXiv math.AG, math.NT. Level 4: research.

**Definition.** A motivic period of an object M is the function that sends each tensor-natural comparison T from de Rham to Betti realization, after scalar extension, to λ(Tv). Here v is a de Rham vector of M and λ is a Betti linear functional on M.

**Problem.** Multiplying two motivic periods gives the period of the tensor product, with vector v ⊗ w and functional λ ⊗ μ.

**How the definition helps.** In our own calculation, T sends v ⊗ w to Tv ⊗ Tw, so applying λ ⊗ μ multiplies the two values. Proposition 5.22 identifies these functions with motivic periods presented by symbols and relations.

**Paper or page:** [An Introduction to Motivic Feynman Integrals](https://arxiv.org/abs/2009.00426v2). It says: “𝒫ᵐ is isomorphic to the space of regular functions on the affine ℚ-scheme Isom⊗(ωdR, ωB).”

**Sources:**

- [Huber and Müller-Stach, Periods and Nori Motives](https://link.springer.com/book/10.1007/978-3-319-50926-6)

### Twisted exactness kills weighted integrals

**Remember:** Differentiate the exponential weight as well as the form.

*True by definition.* MSC 14F40 (de Rham cohomology and algebraic geometry). arXiv math.AG, math.NT. Level 4: research.

**Definition.** For a regular function f on a smooth complex affine variety, the twisted derivative Dω = dω − df ∧ ω is the one with exp(−f)Dω = d(exp(−f)ω) (our own calculation). A rapid decay cycle may approach infinity only where exp(−f) decays faster than every power of the distance to the boundary.

**Problem.** The weighted integral of a twisted exact form on a rapid decay cycle is zero. Ordinary exactness cannot replace twisted exactness because dx integrates to √π with weight exp(−x²) on the real line.

**How the definition helps.** The weighted integral of Dω is the integral of an exact form, so Stokes’ theorem gives zero. On a rapid decay cycle the boundary term vanishes, because the weight beats the growth of every algebraic form (our own).

**Paper or page:** [Une introduction aux périodes](https://arxiv.org/abs/2210.03407v1). It says: “L'intégration induit un accouplement parfait”

**Sources:**

- [Hien and Roucairol, Integral representations for solutions of exponential Gauß-Manin systems](https://doi.org/10.24033/bsmf.2564)

### Wedging with dW makes the top twisted cohomology the Jacobian ring

**Remember:** Wedging an (n−1)-form with dW produces exactly the Jacobian ideal.

*True by definition.* MSC 14F40 (de Rham cohomology and algebraic geometry), 32S25. arXiv math.AG, math.AC. Level 4: research.

**Definition.** For a polynomial W on ℂⁿ, take the complex of algebraic differential forms with differential ω ↦ dW ∧ ω. This is the Koszul complex of the partial derivatives ∂ᵢW, written with forms.

**Problem.** The top cohomology Ωⁿ / dW ∧ Ωⁿ⁻¹ equals the Jacobian ring ℂ\[x\]/(∂₁W, …, ∂ₙW) times dx₁ ∧ ⋯ ∧ dxₙ. When W has finitely many critical points, this is the only nonzero cohomology, and its dimension is the total Milnor number.

**How the definition helps.** Each (n − 1)-form is a sum of gᵢ times the volume form with dxᵢ left out (our own). Wedging with dW gives ±gᵢ ∂ᵢW dx₁ ∧ ⋯ ∧ dxₙ, so the image is the Jacobian ideal times the volume form (our own). The work moves into the vanishing of the lower cohomology, which needs the partial derivatives to form a regular sequence. It also moves into Dyckerhoff's theorem that the Hochschild homology of matrix factorizations is this Jacobian ring.

**nLab:** [matrix factorization](https://ncatlab.org/nlab/show/matrix+factorization). It says: “this result has been anticipated for some time, as the closed state space of a Landau-Ginzburg B-model is the Jacobian ring.”

**Sources:**

- [Tobias Dyckerhoff, Compact generators in categories of matrix factorizations, Duke Math. J. 159 (2011) 223–274](https://doi.org/10.1215/00127094-1415869)

### Allowing the discrete norm lets Berkovich motives over a field recover Voevodsky's étale motives

**Remember:** A field with the trivial norm is a Banach ring too.

*Makes the theorem clean to state or prove.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 19E15, 14G22. arXiv math.AG, math.KT. Level 4: research.

**Definition.** A discrete field is a field k with the discrete norm: \|a\| = 1 for a ≠ 0 and \|0\| = 0. It is a Banach ring, so the general definition applies to it. D<sub>mot</sub>(k) is the category of motivic sheaves on the arc-sheaf ℳ<sub>arc</sub>(k) that k represents: the finitary, ball-invariant sheaves of complexes on Banach k-algebras for the arc-topology, with the Tate twist inverted. The field k has no element of norm strictly between 0 and 1. But the map from k to the Laurent series field k((T)) with \|T\| = 1/2 is an arc-cover, so results descend from this analytic field to k.

**Problem.** Let k be an algebraically closed discrete field. Then D<sub>mot</sub>(k) is generated by the compact dualizable objects ℤ<sub>mot</sub>\[X\](−j), where X is a smooth projective variety over k and j is an integer. The comparison functor from Voevodsky's category of étale motives over k to D<sub>mot</sub>(k) is an equivalence of symmetric monoidal categories.

**How the definition helps.** Because discrete rings are Banach rings, smooth schemes over k give objects of D<sub>mot</sub>(k), and the two theories can be compared at all. Voevodsky's category is the free presentable stable category on smooth schemes over k, subject to étale descent, 𝔸¹-invariance and invertibility of the Tate twist. These hold in D<sub>mot</sub>(k), so the comparison functor exists by the universal property. The work is to show that it is an equivalence. Generation comes from the Laurent series field K = k((T)) with \|T\| = 1/2, which is an arc-cover of k, and from Proposition 10.1 over its completed algebraic closure. Then the paper computes the maps from ℤ<sub>mot</sub>\[X\](−j) to ℤ. Rationally they are the weight j part of the K-theory of X for the Adams operations. After profinite completion away from the characteristic they are pro-étale cohomology. Voevodsky's category has the same description, and Remark 11.2 of the paper uses this to conclude.

**Paper or page:** [Berkovich Motives, Proposition 1.13](https://arxiv.org/abs/2412.03382). It says: “The symmetric monoidal presentable stable ∞-category D<sub>mot</sub>(k) agrees with the one of étale motives over k defined by Voevodsky.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024), Theorem 11.1 and Remark 11.2](https://arxiv.org/abs/2412.03382)

### Arc-descent reduces cancellation over any base to geometric points

**Remember:** A sheaf statement on a very fine topology is checked at points.

*True by definition.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14G22, 19E15. arXiv math.AG, math.KT. Level 4: research.

**Definition.** An effective motivic sheaf over a small arc-stack X is a sheaf of complexes of abelian groups on the Banach rings over X for the arc-topology. In this topology, a family A → B<sub>i</sub> is a cover when finitely many of the Berkovich spectra ℳ(B<sub>i</sub>) together map onto ℳ(A). The sheaf must be finitary (on strictly totally disconnected test rings, whose Berkovich spectrum is a profinite set with algebraically closed non-discrete residue fields, it commutes with filtered colimits) and ball-invariant (its values on each Y over X and on the closed unit ball over Y agree). The Tate twist ℤ(1) is the reduced motive of the multiplicative group 𝔾<sub>m</sub>, shifted down by one degree. Cancellation is the statement that the functor M ↦ M ⊗ ℤ(1) on effective motivic sheaves is fully faithful: it gives a bijection from maps M → N to maps M ⊗ ℤ(1) → N ⊗ ℤ(1).

**Problem.** For every small arc-stack X, cancellation over X follows formally from cancellation over the geometric points ℳ<sub>arc</sub>(C) of X, where C is an algebraically closed non-discrete Banach field. Cancellation holds at every geometric point (Theorem 7.1), so it holds over every base. In algebraic and rigid-analytic motives, cancellation is true only over fields.

**How the definition helps.** The definition makes effective motivic sheaves sheaves for the arc-topology, and this is what makes the reduction formal. To show that M → Hom(ℤ(1), M ⊗ ℤ(1)) is an isomorphism, the paper first notes that this internal Hom agrees with the internal Hom of all arc-sheaves (by its Theorem 4.20). Then it is enough to check the map on strictly totally disconnected test rings. There both sides are global sections of sheaves on the profinite set ℳ(A), and ℤ(1) is compact, so the check reduces to one point. In other motivic settings, algebraic or rigid-analytic, cancellation is true only over fields, so no such reduction exists there. Only the reduction is formal. The case of one algebraically closed nonarchimedean field with rational coefficients is hard: the paper calls it its most difficult part, and the proof follows Voevodsky's argument with a version of presheaves with transfers.

**Paper or page:** [Berkovich Motives, Remark 1.10](https://arxiv.org/abs/2412.03382). It says: “the result for any X reduces formally to strictly totally disconnected spaces and then even to geometric points”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024), Theorem 7.1](https://arxiv.org/abs/2412.03382)
- [V. Voevodsky, Cancellation theorem, Doc. Math., Extra Volume Suslin (2010), 671–685](https://doi.org/10.4171/dms/5/20)

### Ball-invariance of a finitary sheaf can be checked over algebraically closed fields

**Remember:** A ball-invariant sheaf cannot tell a space from the closed unit ball over it.

*True by definition.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14G22, 14F20. arXiv math.AG, math.KT. Level 4: research.

**Definition.** A Banach ring is a commutative ring that is complete for a norm with \|xy\| ≤ \|x\|\|y\|. Its Berkovich spectrum ℳ(A) is the compact space of bounded multiplicative seminorms on A. An arc-sheaf M over a base X gives a set, a group or a complex M(A) for each Banach ring A over X. It glues along arc-covers: finite families of maps A → B<sub>i</sub> for which the spectra ℳ(B<sub>i</sub>) together map onto ℳ(A). The arc-sheaf M is ball-invariant if M(A) → M(A⟨T⟩<sub>1</sub>) is an isomorphism for every Banach ring A over X. Here A⟨T⟩<sub>1</sub> is the free uniform Banach A-algebra on one variable T with \|T\| ≤ 1, the ring of functions on the closed unit ball over A.

**Problem.** Let M be a finitary arc-sheaf of complexes of abelian groups over X. Finitary means that M commutes with filtered colimits of strictly totally disconnected Banach rings: uniform rings with a profinite Berkovich spectrum and algebraically closed, non-discrete residue fields. If M(C) → M(C⟨T⟩<sub>1</sub>) is an isomorphism for every non-discrete algebraically closed Banach field C over X, then M is ball-invariant.

**How the definition helps.** Ball-invariance asks one map to be an isomorphism, and the finitary condition lets this be tested at points. By arc-descent one may take A strictly totally disconnected, since these rings form a basis of the arc-topology (Corollary 3.12 of the paper). Then both sides are sheaves on the profinite set ℳ(A), and because both are finitary, their stalks are the values at the algebraically closed residue fields. The paper asks for commutation with filtered colimits only on strictly totally disconnected rings, and this choice is what makes stalks equal to values at fields. The work is in the proper base change theorem (Theorem 4.20), which shows that A ↦ M(A⟨T⟩<sub>1</sub>) is again finitary. The ball takes the place that the affine line 𝔸¹ has for motives of schemes (our own remark).

**Wikipedia:** [A¹ homotopy theory](https://en.wikipedia.org/wiki/A%C2%B9_homotopy_theory). It says: “replacing the unit interval \[0, 1\], which is not an algebraic variety, with the affine line A¹, which is”

**Paper or page:** [Berkovich Motives, Definition 5.1](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Corollary 5.4](https://arxiv.org/abs/2412.03382). It says: “Then Y is ball-invariant if for all Banach rings A over X, the map Y(A) → Y(A⟨T⟩<sub>1</sub>) is an isomorphism.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)
- [F. Morel and V. Voevodsky, A¹-homotopy theory of schemes, Publ. Math. Inst. Hautes Études Sci. 90 (1999), 45–143](https://doi.org/10.1007/BF02698831)

### Ball-localization is a Verdier quotient, so effective motives get exactly one tensor product

**Remember:** Average a sheaf over all simplices made of balls, and it stops seeing balls.

*True by definition.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 18E35, 18M05. arXiv math.AG, math.KT. Level 4: research.

**Definition.** Let D<sub>fin</sub>(X, ℤ) be the category of finitary arc-sheaves of complexes over a base X. An arc-sheaf is a sheaf on Banach rings (complete normed rings) for the arc-topology, whose covers are the finite families of maps that are jointly surjective on Berkovich spectra. Finitary means that the sheaf commutes with filtered colimits of strictly totally disconnected Banach rings: uniform rings with a profinite Berkovich spectrum and algebraically closed, non-discrete residue fields. The ball-invariant sheaves, those with M(A) ≅ M(A⟨T⟩<sub>1</sub>) for the ring A⟨T⟩<sub>1</sub> of functions on the closed unit ball over A, form the subcategory D<sub>mot</sub><sup>eff</sup>(X). The ball-localization functor L<sub>𝔹</sub> is the left adjoint of the inclusion of D<sub>mot</sub><sup>eff</sup>(X) into D<sub>fin</sub>(X, ℤ); the paper gives it no name. On a strictly totally disconnected A, L<sub>𝔹</sub>(M)(A) is the colimit of the simplicial object n ↦ M(A⟨Δ<sup>n</sup>⟩). Here A⟨Δ<sup>n</sup>⟩ is the ring of functions on the n-dimensional unit ball, used as the n-simplex.

**Problem.** The functor L<sub>𝔹</sub> from D<sub>fin</sub>(X, ℤ) to D<sub>mot</sub><sup>eff</sup>(X) is a Verdier quotient: the quotient by its kernel. The kernel is the tensor ideal generated by the 𝔹-contractible finitary sheaves. These are the sheaves M with a map from the ball 𝔹 to End(M) that sends 1 to the identity and 0 to zero. So there is exactly one way to give D<sub>mot</sub><sup>eff</sup>(X) and L<sub>𝔹</sub> a symmetric monoidal structure together.

**How the definition helps.** The explicit simplicial formula shows what L<sub>𝔹</sub> kills. The kernel is generated under colimits by the cones of the maps M → Hom(𝔹ⁿ, M), and multiplication on 𝔹ⁿ makes each of these cones 𝔹-contractible. A tensor product of a 𝔹-contractible sheaf with any finitary sheaf is again 𝔹-contractible, so the kernel is a tensor ideal, and a general theorem on such quotients (Nikolaus and Scholze, Theorem I.3.6) gives the unique tensor product. The work is in Proposition 5.6, which proves that the simplicial formula gives a ball-invariant sheaf and the left adjoint, using homotopies between cosimplicial objects and the proper base change theorem (Theorem 4.20).

**Paper or page:** [Berkovich Motives, Proposition 5.6](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Proposition 5.8](https://arxiv.org/abs/2412.03382). It says: “The functor L<sub>𝔹</sub> : D<sub>fin</sub>(X, ℤ) → D<sub>mot</sub><sup>eff</sup>(X) is a Verdier quotient whose kernel is the ⊗-ideal generated by all 𝔹-contractible finitary sheaves.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)
- [T. Nikolaus and P. Scholze, On topological cyclic homology, Acta Math. 221 (2018), 203–409](https://doi.org/10.4310/ACTA.2018.v221.n2.a1)

### Building motives by inverting affine-line projections makes M(X × 𝔸¹) ≅ M(X)

**Remember:** Invert the affine-line projections, and adding an affine line changes nothing.

*True by definition. Confidence: medium.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14C15. arXiv math.AG. Level 4: research.

**Definition.** Over the given base field, form the derived category of Nisnevich sheaves with transfers. Effective motives arise by localizing at the maps induced by X × 𝔸¹ → X for all smooth X.

**Problem.** For a smooth variety X, the projection X × 𝔸¹ → X induces an isomorphism of effective motives.

**How the definition helps.** The projection is one of the maps made invertible, so the isomorphism holds by definition. The work moves into the theorem that this model is equivalent to the one built from 𝔸¹-invariant complexes. That theorem uses Voevodsky’s results on homotopy-invariant sheaves with transfers (our own).

**Paper or page:** [Integral cohomology of dual boundary complexes is motivic](https://arxiv.org/abs/2408.17301v1). It says: “M(X × 𝔸¹) ≅ M(X)”

**Sources:**

- [Tao Su, Integral cohomology of dual boundary complexes is motivic, Theorem 1.1](https://arxiv.org/abs/2408.17301v1)

### Cancellation embeds effective motivic sheaves in the category where ℤ(1) is inverted

**Remember:** A motivic sheaf is a sequence in which each term is the untwist of the next.

*True by definition.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14G22, 18M05. arXiv math.AG, math.KT. Level 4: research.

**Definition.** Let X be a small arc-stack, and let D<sub>mot</sub><sup>eff</sup>(X) be the category of effective motivic sheaves on X: the finitary, ball-invariant arc-sheaves of complexes of abelian groups over X. The Tate twist ℤ(1) is the reduced motive of the multiplicative group 𝔾<sub>m</sub>, shifted down by one degree. The category of motivic sheaves D<sub>mot</sub>(X) is D<sub>mot</sub><sup>eff</sup>(X) with ℤ(1) made invertible for the tensor product. Concretely, a motivic sheaf is a sequence M<sub>0</sub>, M<sub>1</sub>, M<sub>2</sub>, … of effective motivic sheaves with equivalences M<sub>n</sub> ≅ Hom(ℤ(1), M<sub>n+1</sub>), where Hom is the internal Hom.

**Problem.** For every small arc-stack X, the functor D<sub>mot</sub><sup>eff</sup>(X) → D<sub>mot</sub>(X) that sends M to the sequence M<sub>n</sub> = M ⊗ ℤ(n) is fully faithful. Here ℤ(n) is the n-th tensor power of ℤ(1). So no maps between effective motivic sheaves are gained or lost when the Tate twist is inverted.

**How the definition helps.** A sequence is a motivic sheaf when each M<sub>n</sub> is Hom(ℤ(1), M<sub>n+1</sub>). For M<sub>n</sub> = M ⊗ ℤ(n) this says M ⊗ ℤ(n) ≅ Hom(ℤ(1), M ⊗ ℤ(n) ⊗ ℤ(1)), which is the cancellation theorem applied to M ⊗ ℤ(n). The maps between two such sequences are the limit of the maps M ⊗ ℤ(n) → N ⊗ ℤ(n), and cancellation says that all these groups equal the maps M → N (our own step). The work is the cancellation theorem, which holds here over every base. In other settings of motives it is known only over a field, so there the inclusion is not known to be fully faithful over a general base (our own).

**Paper or page:** [Berkovich Motives, Definition 9.1](https://arxiv.org/abs/2412.03382). It says: “sending any M to the sequence M<sub>n</sub> = M(n) = M ⊗ ℤ(n) (with the equivalences coming from the cancellation theorem)”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024), Definition 9.1](https://arxiv.org/abs/2412.03382)

### Closure under sums gives Tate approximation

**Remember:** Allow arbitrary sums so each motive has a universal Tate approximation.

*Makes the theorem clean to state or prove.* MSC 14F42 (Motivic cohomology; motivic homotopy theory). arXiv math.AG. Level 4: research.

**Definition.** The localizing category of mixed Tate motives is the smallest subcategory of rational motives that contains the Tate motives ℚ(n) for every integer n and is closed under shifts, cones and arbitrary direct sums.

**Problem.** Over a perfect field, each rational motive M receives a universal map T → M from a mixed Tate motive. Every map from a mixed Tate motive to M factors uniquely through it.

**How the definition helps.** Closure under arbitrary sums, with the compact generators ℚ(n), lets Brown representability apply. For each motive M, the functor Hom(−,M) on mixed Tate motives is cohomological and sends sums to products, so a Tate motive T represents it (our own argument). The representing map T → M is the universal one.

**nLab:** [mixed Tate motive](https://ncatlab.org/nlab/show/mixed+Tate+motive). It says: “it follows from a theorem of Amnon Neeman that the inclusion admits a right adjoint.”

**Sources:**

- [Burt Totaro, Adjoint functors on the derived category of motives (2018)](https://doi.org/10.1017/S1474748016000104)

### Defined inside arc-sheaves, effective motivic sheaves over ℂ are complexes of abelian groups

**Remember:** An effective motive is an arc-sheaf that is finitary and blind to the unit ball.

*True by definition.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14G22, 18F10. arXiv math.AG, math.KT. Level 4: research.

**Definition.** Let X be a base, for example the arc-sheaf of a Banach ring, which is a commutative ring that is complete for a norm with \|xy\| ≤ \|x\|\|y\|. Let D(X<sub>arc</sub>, ℤ) be the derived category of sheaves of abelian groups on the Banach rings over X for the arc-topology, whose covers are the finite families of maps that are jointly surjective on Berkovich spectra. An effective motivic sheaf over X is an object M of D(X<sub>arc</sub>, ℤ) that is finitary and ball-invariant. Finitary means that M commutes with filtered colimits of strictly totally disconnected Banach rings: uniform rings with a profinite Berkovich spectrum and algebraically closed, non-discrete residue fields. Ball-invariant means that M(A) → M(A⟨T⟩<sub>1</sub>) is an isomorphism for all A, where A⟨T⟩<sub>1</sub> is the ring of functions on the closed unit ball over A. These M form the full subcategory D<sub>mot</sub><sup>eff</sup>(X).

**Problem.** Let X = ℳ<sub>arc</sub>(ℂ), the point given by the complex numbers. Then every finitary arc-sheaf over X is ball-invariant, and D<sub>mot</sub><sup>eff</sup>(X) is equivalent to the derived category D(ℤ) of abelian groups.

**How the definition helps.** Because the definition uses all Banach rings, ℂ itself is a test ring, and finitary arc-sheaves over a Banach ℂ-algebra A are the ordinary sheaves on the compact space ℳ(A) (Theorem 4.14 of the paper). For A = ℂ this space is a point, which gives D(ℤ). Ball-invariance then holds for free: it can be tested at ℂ (Corollary 5.4), the Berkovich spectrum of ℂ⟨T⟩<sub>1</sub> is the closed unit disc, and a contractible space has the cohomology of a point (our own step; the paper states the result without proof). By contrast, Voevodsky's motives of complex varieties with rational coefficients are far from plain complexes of vector spaces (our own comparison). The work is in Theorem 4.14, which reduces by descent to strictly totally disconnected rings, a basis of the arc-topology (Corollary 3.12).

**Paper or page:** [Berkovich Motives, Definition 1.2](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Proposition 1.5](https://arxiv.org/abs/2412.03382). It says: “The stable ∞-category of effective motivic sheaves over X is the full subcategory D<sub>mot</sub><sup>eff</sup>(X) ⊂ D(X<sub>arc</sub>, ℤ) of all finitary and ball-invariant sheaves.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)
- [B. Bhatt and A. Mathew, The arc-topology, Duke Math. J. 170 (2021), 1899–1988](https://doi.org/10.1215/00127094-2020-0088)

### Dividing the units by the 1-units gives a ball-invariant sheaf

**Remember:** A unit near 1 can wobble on a ball, so divide those units out.

*Rules out counterexamples.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14G22, 12J25. arXiv math.AG, math.NT. Level 4: research.

**Definition.** Work over the nonarchimedean locus \|2\| ≤ 1. There every uniform Banach ring, a complete normed ring whose norm is the supremum over its points, satisfies \|x + y\| ≤ max(\|x\|, \|y\|). Let 𝔾<sub>m</sub> be the sheaf of units A ↦ A<sup>×</sup>. The 1-units are the elements 1 + a with \|a\| &lt; 1, and they form a subsheaf 1 + 𝒪<sub>&lt;1</sub>. The reduced group of units is the quotient 𝔾<sub>m</sub>/(1 + 𝒪<sub>&lt;1</sub>), taken in arc-sheaves of abelian groups. These are the sheaves for the arc-topology, whose covers are the finite families of maps that are jointly surjective on Berkovich spectra.

**Problem.** Over a nonarchimedean base, the reduced group of units 𝔾<sub>m</sub>/(1 + 𝒪<sub>&lt;1</sub>) is finitary and ball-invariant, so it is an effective motivic sheaf. Finitary means that it commutes with filtered colimits of strictly totally disconnected Banach rings: uniform rings with a profinite Berkovich spectrum and algebraically closed, non-discrete residue fields. Ball-invariant means that its values on A and on the ring A⟨T⟩<sub>1</sub> of functions on the closed unit ball over A agree.

**How the definition helps.** Dividing by the 1-units removes the units that vary on a ball. The bad case is 𝔾<sub>m</sub> itself. Take an algebraically closed nonarchimedean field C with an element π, 0 &lt; \|π\| &lt; 1. The function 1 + πT is a unit of C⟨T⟩<sub>1</sub> with value 1 at T = 0 and 1 + π at T = 1. Ball-invariance would force these two evaluations to agree, so 𝔾<sub>m</sub> is not ball-invariant (our own example). This unit is a 1-unit, and every unit of C⟨T⟩<sub>1</sub> is a constant times a 1-unit, so such sections become constant in the quotient (our own remark). The work is to show that the quotient sheaf has the right sections and no higher cohomology on the ball over C, whose Berkovich spectrum is an infinite tree: modulo a prime ℓ the paper uses Proposition 5.9 on étale sheaves, and with rational coefficients it uses Pic(C⟨T⟩<sub>1</sub>) = 0 and harmonic functions on the tree.

**Paper or page:** [Berkovich Motives, Definition 5.15](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Theorem 5.16](https://arxiv.org/abs/2412.03382). It says: “where the quotient is taken in arc-sheaves of abelian groups.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### Dual motives give Poincaré duality

**Remember:** A motive’s dual is itself, twisted down by its dimension.

*True by definition.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14C15. arXiv math.AG. Level 4: research.

**Definition.** Let X be a smooth projective variety of pure dimension d over a perfect field, with motive M. Motivic cohomology Hᵖ˒ᑫ(X) is Hom(M,ℤ(q)\[p\]), and motivic homology Hₚ˒ᑫ(X) is Hom(ℤ(q)\[p\],M). A dual of M is a motive M\* with natural bijections Hom(N ⊗ M, P) ≅ Hom(N, P ⊗ M\*) for all motives N and P.

**Problem.** The motivic cohomology Hᵖ˒ᑫ(X) is canonically isomorphic to the motivic homology of X in degree 2d − p and weight d − q.

**How the definition helps.** The motive M has the dual M(−d)\[−2d\]. Dualizing turns a map M → ℤ(q)\[p\] into a map ℤ(−q)\[−p\] → M(−d)\[−2d\]. Twisting by d and shifting by 2d gives a map ℤ(d−q)\[2d−p\] → M (our own deduction).

**Wikipedia:** [Motivic cohomology](https://en.wikipedia.org/wiki/Motivic_cohomology). It says: “there is a Poincaré duality isomorphism”

**Sources:**

- [Carlo Mazza, Vladimir Voevodsky and Charles Weibel, Lecture Notes on Motivic Cohomology (2006)](https://www.claymath.org/library/monographs/cmim02.pdf)

### Each cohomology sheaf of an effective motivic sheaf is again ball-invariant

**Remember:** Each cohomology sheaf of a motive is a motive.

*True by definition. Confidence: medium.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 18G80, 14G22. arXiv math.AG, math.KT. Level 4: research.

**Definition.** For a complex M of sheaves and an integer n, the truncation τ<sub>≤n</sub>M keeps the cohomology sheaves of M in degrees at most n and replaces the others by zero. The truncation τ<sub>≥n</sub>M keeps the degrees at least n. A subcategory is stable under truncations if it contains every truncation of each of its objects. Here the truncations are taken in the finitary arc-sheaves D<sub>fin</sub>(X, ℤ) over a base X. These are the sheaves on Banach rings (complete normed rings) for the arc-topology that commute with filtered colimits of strictly totally disconnected Banach rings: uniform rings with a profinite Berkovich spectrum and algebraically closed, non-discrete residue fields. The covers of the arc-topology are the finite families of maps that are jointly surjective on Berkovich spectra.

**Problem.** Let X be any small arc-stack. An effective motivic sheaf over X is a finitary arc-sheaf that takes the same value on A and on the ring A⟨T⟩<sub>1</sub> of functions on the closed unit ball over A. Each truncation of an effective motivic sheaf over X is again an effective motivic sheaf. So each cohomology sheaf of an effective motivic sheaf is ball-invariant. And D<sub>mot</sub><sup>eff</sup>(X) inherits a t-structure from the finitary arc-sheaves, which the paper calls the homotopy t-structure.

**How the definition helps.** Ball-invariance is tested on the closed unit ball over algebraically closed fields C (Corollary 5.4), which has small cohomological dimension. With rational coefficients, sections over it have cohomological dimension 1, so a spectral sequence with two columns degenerates and shows that each cohomology sheaf of a ball-invariant M is ball-invariant (Proposition 5.10). With torsion coefficients, ball-invariance is invariance under change of algebraically closed field (Corollary 6.6, with Theorem 6.7 for the primes p with \|p\| &lt; 1), and this passes to cohomology sheaves. The work for integral coefficients (Corollary 6.9) is to join the two parts through M → M ⊗ ℚ → M ⊗ ℚ/ℤ: the image of a map from a rational to a torsion effective motivic sheaf, both in degree 0, is again ball-invariant. In Voevodsky's algebraic theory the homotopy t-structure needs his hard theorem on homotopy-invariant presheaves with transfers over a perfect field (our own comparison).

**Paper or page:** [Berkovich Motives, Proposition 5.10](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Corollary 6.9](https://arxiv.org/abs/2412.03382). It says: “For any small arc-stack X, the subcategory D<sub>mot</sub><sup>eff</sup>(X) ⊂ D<sub>fin</sub>(X, ℤ) is stable under truncations.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### Every open annulus has the same free motivic sheaf as 𝔾<sub>m</sub>

**Remember:** Thin or thick, an annulus is a circle to a motive.

*Makes the theorem clean to state or prove.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14G22, 12J25. arXiv math.AG, math.NT. Level 4: research.

**Definition.** Let 𝔾<sub>m</sub> be the multiplicative group over a base X: its points over a Banach ring A (a commutative ring complete for a submultiplicative norm) are the units T of A. For real numbers 0 &lt; r<sub>1</sub> &lt; r<sub>2</sub> &lt; ∞, the open annulus 𝕋(r<sub>1</sub>, r<sub>2</sub>) is the open subset of 𝔾<sub>m</sub> where r<sub>1</sub> &lt; \|T\| &lt; r<sub>2</sub> at every point of the Berkovich spectrum ℳ(A).

**Problem.** For every open annulus 𝕋 = 𝕋(r<sub>1</sub>, r<sub>2</sub>), the inclusion into 𝔾<sub>m</sub> gives an isomorphism ℤ<sub>mot</sub>\[𝕋\] → ℤ<sub>mot</sub>\[𝔾<sub>m</sub>\] of free motivic sheaves. Here ℤ<sub>mot</sub>\[U\] is the free arc-sheaf of abelian groups on U, made ball-invariant. An arc-sheaf is a sheaf on Banach rings for the arc-topology, whose covers are the finite families of maps that are jointly surjective on Berkovich spectra. A ball-invariant sheaf takes the same value on A and on the ring A⟨T⟩<sub>1</sub> of functions on the closed unit ball over A.

**How the definition helps.** An annulus is cut out by the size of T alone, so its symmetric powers can be described by Newton polygons. Over a nonarchimedean field, a monic polynomial of degree n with a given constant term has all its roots in 𝕋 exactly when the slopes of its Newton polygon lie in the interval (r<sub>1</sub>, r<sub>2</sub>), and this is a strict bound on each middle coefficient. So the map Sym<sup>n</sup>(𝕋) → 𝕋(r<sub>1</sub><sup>n</sup>, r<sub>2</sub><sup>n</sup>), which sends n points to the constant term of the polynomial with these roots (their product up to sign), is surjective with open balls as fibres, and ball-invariant sheaves do not see it. After a rescaling to r<sub>1</sub> &lt; 1 &lt; r<sub>2</sub>, the annuli 𝕋(r<sub>1</sub><sup>n</sup>, r<sub>2</sub><sup>n</sup>) fill 𝔾<sub>m</sub> as n grows. The work is the description of ℤ<sub>mot</sub>\[𝔾<sub>m</sub>\]/ℤ<sub>mot</sub>\[∗\] as a colimit of symmetric powers (Proposition 5.17); over ℂ the paper calls the statement clear.

**Paper or page:** [Berkovich Motives, Proposition 5.19](https://arxiv.org/abs/2412.03382). It says: “For any open annulus 𝕋 = 𝕋(r<sub>1</sub>, r<sub>2</sub>) ⊂ 𝔾<sub>m</sub> (with 0 &lt; r<sub>1</sub> &lt; r<sub>2</sub> &lt; ∞), the map ℤ<sub>mot</sub>\[𝕋\] → ℤ<sub>mot</sub>\[𝔾<sub>m</sub>\] is an isomorphism.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### For the projective line, homology along the fibres is cohomology twisted by ℤ(1)\[2\]

**Remember:** The projective line is a point plus one twist, and the twist is invertible.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14G22, 14F20. arXiv math.AG, math.KT. Level 4: research.

**Definition.** Let X be a small arc-stack and f: ℙ¹<sub>X</sub> → X the projection from the projective line over X. The pullback f<sup>\*</sup> on motivic sheaves has a left adjoint f<sub>♯</sub>, homology along the fibres, and a right adjoint f<sub>\*</sub>, cohomology along the fibres. The motive of the projective line is ℤ<sub>mot</sub>\[ℙ¹<sub>X</sub>\] = f<sub>♯</sub>ℤ. Two affine lines that meet in the multiplicative group 𝔾<sub>m</sub> cover ℙ¹, and the affine line has the motive of a point, so ℤ<sub>mot</sub>\[ℙ¹<sub>X</sub>\] = ℤ ⊕ ℤ(1)\[2\]. Here the Tate twist ℤ(1) is, by definition, the reduced motive of 𝔾<sub>m</sub> shifted down by one degree.

**Problem.** For the projection f: ℙ¹<sub>X</sub> → X over a small arc-stack X, there is a natural isomorphism f<sub>♯</sub> ≅ f<sub>\*</sub> ⊗ ℤ(1)\[2\] of functors from D<sub>mot</sub>(ℙ¹<sub>X</sub>) to D<sub>mot</sub>(X). So f<sub>\*</sub> satisfies the projection formula f<sub>\*</sub>(M ⊗ f<sup>\*</sup>N) ≅ f<sub>\*</sub>M ⊗ N.

**How the definition helps.** The motive of ℙ¹ splits off ℤ(1)\[2\], and this object names the twist by which the two adjoints of f<sup>\*</sup> differ. Once the isomorphism f<sub>♯</sub> ≅ f<sub>\*</sub> ⊗ ℤ(1)\[2\] is known, the projection formula for f<sub>\*</sub> is free: ℤ(1)\[2\] is invertible in D<sub>mot</sub>(X), and f<sub>♯</sub> satisfies the projection formula. The isomorphism itself is the work. The counit comes from the definition of ℤ(1): the reduced cohomology of ℙ¹ is that of 𝔾<sub>m</sub> up to a shift, and maps out of the reduced motive of 𝔾<sub>m</sub> are maps out of ℤ(1)\[1\]. The unit comes from the line bundle O(Δ) of the diagonal Δ in ℙ¹ × ℙ¹, which is trivial away from Δ. The paper checks on geometric fibres that the two composites are isomorphisms. This one computation carries the projection formula for proper pushforward in general (Theorem 9.2). The splitting ℤ ⊕ ℤ(1)\[2\] in the definition is our own computation, in the way the paper treats ℙⁿ.

**Paper or page:** [Berkovich Motives, Proposition 9.3](https://arxiv.org/abs/2412.03382). It says: “using that f<sub>♯</sub> satisfies the projection formula, we see that f<sub>\*</sub> satisfies the projection formula on D<sub>mot</sub>”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024), Proposition 9.3](https://arxiv.org/abs/2412.03382)

### Free motivic sheaves turn fibre products into tensor products

**Remember:** ℤ<sub>mot</sub>\[U\] is the homology of U, made blind to balls.

*True by definition.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14G22, 18M05. arXiv math.AG, math.KT. Level 4: research.

**Definition.** Let U be an open subset of an affine space 𝔸ⁿ<sub>X</sub> over a base X. An arc-sheaf is a sheaf on the Banach rings (complete normed rings) over X for the arc-topology, whose covers are the finite families of maps that are jointly surjective on Berkovich spectra. An arc-sheaf M is ball-invariant if M(A) → M(A⟨T⟩<sub>1</sub>) is an isomorphism for all A, where A⟨T⟩<sub>1</sub> is the ring of functions on the closed unit ball over A. The free motivic sheaf ℤ<sub>mot</sub>\[U\] is the free ball-invariant arc-sheaf of complexes of abelian groups on U. So maps from ℤ<sub>mot</sub>\[U\] to a ball-invariant sheaf M are the sections M(U).

**Problem.** The sheaf ℤ<sub>mot</sub>\[U\] is finitary: it commutes with filtered colimits of strictly totally disconnected Banach rings: uniform rings with a profinite Berkovich spectrum and algebraically closed, non-discrete residue fields. So it is an effective motivic sheaf that represents M ↦ M(U). Its formation commutes with base change in X. And ℤ<sub>mot</sub>\[U ×<sub>X</sub> V\] ≅ ℤ<sub>mot</sub>\[U\] ⊗ ℤ<sub>mot</sub>\[V\] for open subsets U and V of affine spaces over X.

**How the definition helps.** As a free object, ℤ<sub>mot</sub>\[U\] represents sections by definition, and the free sheaf on a fibre product is the tensor product of the free sheaves. Making a sheaf ball-invariant is a symmetric monoidal Verdier quotient that commutes with pullback, so both facts pass to ℤ<sub>mot</sub>\[U\]. The paper also gives an explicit formula by symmetric powers (Theorem 6.1), but the free definition is what makes these facts formal (our own remark). The work is in Lemma 5.11, which shows that the free ball-invariant sheaf on U is already finitary: two maps into U that are close enough are joined by the straight line between them, which stays in U because U is open, and this line is a homotopy through the ball.

**Paper or page:** [Berkovich Motives, Proposition 5.12](https://arxiv.org/abs/2412.03382). It says: “the formation of ℤ<sub>mot</sub>\[U\] commutes with base change and sends fibre products over X to tensor products.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### Gestalten let motives be stated as a moduli problem of rings

**Remember:** A theory of motives is an affine line: smooth, contractible, and cut into 0 and the units.

*Makes the theorem clean to state or prove. Confidence: low.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14A30, 14D23. arXiv math.AG, math.KT. Level 4: research.

**Definition.** A Ringgestalt over a Gestalt S is a commutative ring object in Gestalten over S. The stable motivic homotopy theory SH of Morel and Voevodsky is a six-functor formalism on separated schemes of finite type over ℤ, and its transmutation gives a Gestalt \[Spec ℤ\]<sub>SH</sub>. Open and closed immersions and 1-affine maps of Gestalten are defined by adjoints in the Stefanich ring, and cohomologically smooth means 0-suave with an invertible dualizing complex, using the six-functor formalism on Gestalten from the appendix to Lecture IX.

**Problem.** The Gestalt \[Spec ℤ\]<sub>SH</sub> represents the functor that sends a Gestalt S over D(𝕊) to the space of Ringgestalten R over S with two properties. First, R is 1-affine, cohomologically smooth and homologically contractible over S. Second, the zero section is a closed immersion, the inclusion of the units of R is an open immersion, and each of the two is the complement of the other. This is a theorem of Aoki, which the notes announce for his thesis.

**How the definition helps.** SH is the initial six-functor formalism that is stable, satisfies excision and makes the affine line contractible (Drew–Gallauer). The conditions on R say the same things about one ring object: contractible is invariance under the affine line, and the division into 0 and the units is excision (our own reading). The statement needs a category of geometric objects in which a six-functor formalism is itself an object and in which these words have a meaning; Gestalten are such a category. The work is Aoki's proof, which is not in the notes. A first step is in the notes: \[Spec ℤ\]<sub>SH</sub> is 2-affine, and its level-two category is generated by the affine spaces, from which an injection into the moduli of Ringgestalten follows.

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “giving a precise sense in which the whole theory of motives comes from Ringgestalten.”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)

### Nearby cycles turn a motivic sheaf over C into a motivic sheaf over the residue field with a nilpotent operator

**Remember:** Over the big field: a motive over the small field plus a monodromy operator.

*Makes the theorem clean to state or prove.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14G22, 19E15. arXiv math.AG, math.NT. Level 4: research.

**Definition.** Let k be an algebraically closed discrete field, C the completed algebraic closure of the Laurent series field k((T)) with \|T\| = 1/2, and f: ℳ<sub>arc</sub>(C) → ℳ<sub>arc</sub>(k) the projection. Then D<sub>mot</sub>(C) is the category of modules over the algebra f<sub>\*</sub>ℤ in D<sub>mot</sub>(k). Choose a pseudouniformizer π of C, that is, a nonzero element of norm less than 1, with compatible roots π<sup>1/n</sup> for all n prime to the residue characteristic. This choice gives a map of algebras f<sub>\*</sub>ℤ → ℤ. The motivic nearby cycles functor Ψ: D<sub>mot</sub>(C) → D<sub>mot</sub>(k) is base change of modules along this map.

**Problem.** Let k be an algebraic closure of 𝔽<sub>p</sub> and C the completed algebraic closure of k((T)), with π and its roots chosen as above. Then the functor Ψ gives a symmetric monoidal equivalence between D<sub>mot</sub>(C) and the category of pairs (A, N), where A is a motivic sheaf over k and N: A → A ⊗ ℚ(−1) is a locally nilpotent map. Here ℚ(−1) is the inverse of the rational Tate twist. With rational coefficients, the choice of π alone is enough.

**How the definition helps.** The functor Ψ is defined as base change along a map of algebras, so it is symmetric monoidal by construction, and a motivic sheaf over C is a motivic sheaf over k with an action of f<sub>\*</sub>ℤ. The fibre of f<sub>\*</sub>ℤ → ℤ is ℚ(−1)\[−1\], so the action adds one piece of data, the map N. It plays the part of the monodromy operator (our own gloss). Without the module description and the map f<sub>\*</sub>ℤ → ℤ, there is no functor from motivic sheaves over C to those over k, so the equivalence could not be stated (our own). The work is to identify f<sub>\*</sub>ℤ as an algebra. The paper does this inside mixed Tate sheaves, which it describes by quasicoherent sheaves on an explicit stack. The input is that the rational K-theory of the algebraic closure of 𝔽<sub>p</sub> is ℚ in degree 0, so there are no rational maps between different Tate twists.

**Paper or page:** [Berkovich Motives, Corollary 11.10](https://arxiv.org/abs/2412.03382). It says: “The functor Ψ induces an equivalence D<sub>mot</sub>(C) ≅ {(A, N) \| A ∈ D<sub>mot</sub>(k), N : A → A ⊗ ℚ(−1) locally nilpotent}.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024), Definition 11.3 and Corollary 11.10](https://arxiv.org/abs/2412.03382)
- [F. Binda, M. Gallauer and A. Vezzani, Motivic monodromy and p-adic cohomology theories, J. Eur. Math. Soc. (2025)](https://doi.org/10.4171/jems/1634)

### On free motivic sheaves f<sub>♯</sub> only forgets the base, so the projection formula holds

**Remember:** f<sub>♯</sub> keeps the space and forgets that it lay over Y.

*Makes the theorem clean to state or prove.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14F20, 14G22. arXiv math.AG, math.KT. Level 4: research.

**Definition.** An effective motivic sheaf over a base X is a sheaf of complexes of abelian groups on the Banach rings (complete normed rings) over X, for the arc-topology, that is finitary and ball-invariant. The covers of the arc-topology are the finite families of maps that are jointly surjective on Berkovich spectra. Finitary means that the sheaf commutes with filtered colimits of strictly totally disconnected Banach rings. Ball-invariant means that it takes the same value on A and on the ring A⟨T⟩<sub>1</sub> of functions on the closed unit ball over A. These sheaves form the category D<sub>mot</sub><sup>eff</sup>(X). For a map f: Y → X, the pullback f<sup>\*</sup> restricts a sheaf on Banach rings over X to Banach rings over Y. The functor f<sub>♯</sub>: D<sub>mot</sub><sup>eff</sup>(Y) → D<sub>mot</sub><sup>eff</sup>(X) is the left adjoint of f<sup>\*</sup>, when it exists, so that Hom(f<sub>♯</sub>N, M) = Hom(N, f<sup>\*</sup>(M)).

**Problem.** Let f be a composite Y → 𝔸ⁿ<sub>X</sub> → X of a finitary map and the projection from an affine space. A map is finitary when, relative to X, its points commute with filtered colimits of strictly totally disconnected Banach rings: uniform rings with a profinite Berkovich spectrum and algebraically closed, non-discrete residue fields. Every open immersion is finitary. Then f<sup>\*</sup> has a left adjoint f<sub>♯</sub>. It commutes with base change in X and satisfies the projection formula f<sub>♯</sub>(N ⊗ f<sup>\*</sup>(M)) ≅ f<sub>♯</sub>N ⊗ M.

**How the definition helps.** The definition as an adjoint says what f<sub>♯</sub> must do on free objects: for Y = 𝔸ⁿ<sub>X</sub> and V open in an affine space over Y, f<sub>♯</sub> sends ℤ<sub>mot</sub>\[V/Y\] to ℤ<sub>mot</sub>\[V/X\], so on these generators it only forgets that V lay over Y. This rule commutes with base change, and on generators the projection formula is the fact that free motivic sheaves send fibre products to tensor products (Proposition 5.12). The definition does not give existence, and that is the theorem. The work is in three places: Proposition 4.24 treats the finitary part of f, Proposition 5.13 shows that free motivic sheaves generate over a strictly totally disconnected base, and hyperdescent passes from such bases to all bases.

**Paper or page:** [Berkovich Motives, Theorem 5.14](https://arxiv.org/abs/2412.03382). It says: “admits a left adjoint f<sub>♯</sub> : D<sub>mot</sub><sup>eff</sup>(Y) → D<sub>mot</sub><sup>eff</sup>(X) that commutes with base change and satisfies the projection formula.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### One ring stack with an absolute value freely generates the 2-category of Berkovich motives

**Remember:** To map out of Berkovich motives, give one ring with a norm.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 18N10, 14G22. arXiv math.AG, math.CT. Level 4: research.

**Definition.** Fix a presentably symmetric monoidal 2-category C: a 2-category with a symmetric tensor product and all colimits. A stack over C is a commutative algebra object of C, read in the opposite direction. A ring stack over C is a commutative ring object R among these stacks: a functor from the category of polynomial rings ℤ\[T<sub>1</sub>, …, T<sub>n</sub>\] to commutative algebras in C that preserves finite coproducts. An absolute value on R is a multiplicative map N from R to the half-line \[0, ∞), seen as a stack through its sheaves, with N(0) = 0 and N(x + y) ≤ N(x) + N(y), such that only 0 has value 0 and the elements of nonzero value are exactly the units. A normed ring stack is a ring stack with an absolute value.

**Problem.** The 2-category 2D<sub>mot</sub>(ℤ; 𝕊) of Berkovich motives with coefficients in the sphere spectrum 𝕊 is freely generated, as a stable presentably symmetric monoidal 2-category, by a ring stack with an absolute value that is smooth, homologically trivial and Kummer–Artin–Schreier, and whose open unit disk is homologically trivial.

**How the definition helps.** The universal property cannot be stated without the notion: it says that a symmetric monoidal functor from 2D<sub>mot</sub>(ℤ; 𝕊) to a stable presentably symmetric monoidal 2-category C is the same as one such ring stack over C (our own unpacking of 'freely generated'). The objects of 2D<sub>mot</sub>(ℤ; 𝕊) come from uniform Banach rings topologically of finite presentation, and the maps from one object to another are the Berkovich motivic sheaves on the product (our own gloss of 'category of kernels'). The ring stack is the image of the affine line. The absolute value cuts out the discs, since the closed disc of radius r is the part of R where N ≤ r. Homologically trivial is homotopy invariance for R. The Kummer and Artin–Schreier conditions say that x ↦ x<sup>l</sup> on the units of R\[1/l\] and x ↦ x<sup>p</sup> − x on R/p are covers, and they encode étale descent. The work is the proof that the two 2-categories agree, with functors built in both directions. The paper's text says 'ring stack with an absolute value'; reading the title's 'normed ring stack' as the same notion is our own, and the title of Section 10.5, which proves Theorem D, supports it.

**Paper or page:** [Berkovich 2-motives and normed ring stacks, Theorem D](https://arxiv.org/abs/2603.01877). It says: “is freely generated by a Kummer–Artin–Schreier homologically trivial smooth ring stack with an absolute value whose open unit disk is homologically trivial”

**Sources:**

- [K. Aoki, Berkovich 2-motives and normed ring stacks, arXiv:2603.01877 (2026), Definition 4.31 and Theorem D](https://arxiv.org/abs/2603.01877)

### Over an algebraically closed Banach field, compact and dualizable motivic sheaves are the same

**Remember:** A compact unit makes duals compact; smooth projective motives make compacts dual.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 18M05, 14G22. arXiv math.AG, math.CT. Level 4: research.

**Definition.** An object M of a category with a symmetric tensor product is dualizable if there is an object M<sup>∨</sup> with maps 1 → M ⊗ M<sup>∨</sup> and M<sup>∨</sup> ⊗ M → 1 that satisfy the two triangle identities, where 1 is the unit. This is the pattern of a finite-dimensional vector space and its dual space. A dualizable motivic sheaf is a dualizable object of the category D<sub>mot</sub>(X) of motivic sheaves. An object M is compact if Hom(M, −) commutes with filtered colimits.

**Problem.** Let C be an algebraically closed Banach field; Section 10 of the paper treats the non-discrete case. Then D<sub>mot</sub>(C) is compactly generated, the unit is compact, and all compact objects are dualizable. As the unit is compact, all dualizable objects are compact, so the two notions agree. If C has equal characteristic and k → C splits its residue field k, then the twisted motives ℤ<sub>mot</sub>\[X<sub>C</sub>\](−j), for X a smooth projective variety over k and j ≥ 0, generate. For an algebraically closed discrete field, Theorem 11.1 gives generation by compact dualizable motives ℤ<sub>mot</sub>\[X\](−j), j ∈ ℤ, and so the same conclusion.

**How the definition helps.** The theorem compares two finiteness conditions, and the notion of a dual object is what lets it be stated for categories of motivic sheaves. One direction is formal: the unit is compact, and Hom(M, −) = Hom(1, M<sup>∨</sup> ⊗ −) for a dualizable M, so every dualizable motivic sheaf is compact. The motive of a smooth projective variety is dualizable, because in any six-functor formalism pushforward along a proper and cohomologically smooth map preserves dualizable objects. The work is to show that these motives and their twists generate D<sub>mot</sub>(C). The paper first reduces to equal characteristic by tilting. It then uses induction on the transcendence degree of extensions of C, the types of points of the Berkovich line, and alterations. Once they generate, every compact object is a retract of a finite colimit of generators, so it is dualizable (our own step). For a discrete field the conclusion follows from Theorem 11.1 in the same way (our own step).

**Wikipedia:** [Dual object](https://en.wikipedia.org/wiki/Dual_object), [Compact object (mathematics)](https://en.wikipedia.org/wiki/Compact_object_%28mathematics%29). It says: “An object admitting a dual is called a dualizable object.”

**Paper or page:** [Berkovich Motives, Proposition 10.1](https://arxiv.org/abs/2412.03382). It says: “the category D<sub>mot</sub>(C) is compactly generated, the unit is compact, and all compact objects are dualizable”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024), Proposition 10.1](https://arxiv.org/abs/2412.03382)

### Permutations act trivially on ℤ(1)<sup>⊗n</sup>, so the symmetric power of ℚ(1) is ℚ(n)

**Remember:** If every shuffle of the factors does nothing, the symmetric part is everything.

*True by definition.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 19E15. arXiv math.AG, math.KT. Level 4: research.

**Definition.** The first Tate twist is ℤ(1) = (ℤ<sub>mot</sub>\[𝔾<sub>m</sub>\]/ℤ<sub>mot</sub>\[∗\])\[−1\]: the reduced motive of the multiplicative group 𝔾<sub>m</sub>, shifted down by one degree. Here ℤ<sub>mot</sub>\[U\] is the free motivic sheaf on U. It is an effective motivic sheaf, that is, a finitary and ball-invariant sheaf of complexes on Banach rings. The higher Tate twist is the tensor power ℤ(n) = ℤ(1)<sup>⊗n</sup> for n ≥ 0, and ℚ(n) is ℤ(n) with rational coefficients. The symmetric group Σ<sub>n</sub> acts on ℤ(n) by permuting the n factors.

**Problem.** For every n ≥ 0, the n-th symmetric power Sym<sup>n</sup>(ℚ(1)) is ℚ(n). The reason is that every permutation in Σ<sub>n</sub> acts trivially on ℤ(1)<sup>⊗n</sup>.

**How the definition helps.** With rational coefficients, the symmetric power is the direct summand of the tensor power on which Σ<sub>n</sub> acts trivially. One could take either the tensor power or the symmetric power as the weight n twist; the corollary says that the two choices agree (our own framing). The twist ℤ(n) is defined as a tensor power and every permutation acts on it as the identity, so this summand is all of ℚ(n). The work is the triviality of the action (Lemma 7.3). It reduces to the swap of the two factors of ℤ(2). The sheaf ℤ(2)\[3\] is the reduced motive of the plane 𝔸² minus the origin, on which GL<sub>2</sub> acts. Up to an element of SL<sub>2</sub>, the swap is the diagonal matrix with entries −1 and 1. The group SL<sub>2</sub> is generated by unipotent matrices, which act trivially by homotopy invariance, and −1 acts trivially on the reduced motive of 𝔾<sub>m</sub>.

**Paper or page:** [Berkovich Motives, Corollary 8.1](https://arxiv.org/abs/2412.03382). It says: “rationally symmetric powers are the direct summand of tensor powers on which Σ<sub>n</sub> acts trivially”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024), Lemma 7.3 and Corollary 8.1](https://arxiv.org/abs/2412.03382)

### Proper motives agree with compact supports

**Remember:** Properness makes the quasi-finite cycle projections finite.

*Rules out counterexamples.* MSC 14F42 (Motivic cohomology; motivic homotopy theory). arXiv math.AG. Level 4: research.

**Definition.** For smooth integral U, finite correspondences to X are integral combinations of integral closed subschemes of U × X finite and surjective over U. For compact supports, use integral closed subschemes dominant and quasi-finite over U.

**Problem.** For proper smooth X, the inclusion of finite correspondences induces an isomorphism from the ordinary motive to the compactly supported motive.

**How the definition helps.** Properness of X makes each projection from such a closed subscheme proper. A proper quasi-finite morphism is finite, and a proper dominant morphism is surjective. The two cycle groups therefore agree on every test variety (our own argument). For the affine line they differ: its ordinary motive is ℤ and its compactly supported motive is ℤ(1)\[2\] (our own).

**Wikipedia:** [Motivic cohomology](https://en.wikipedia.org/wiki/Motivic_cohomology). It says: “the two are isomorphic if X is proper over k.”

**Sources:**

- [Carlo Mazza, Vladimir Voevodsky and Charles Weibel, Lecture Notes on Motivic Cohomology (2006)](https://www.claymath.org/library/monographs/cmim02.pdf)

### Proper pushforward with base change and the projection formula gives motivic sheaves six functors

**Remember:** Three properties of proper pushforward buy all six functors.

*Makes the theorem clean to state or prove.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14G22, 14F20. arXiv math.AG, math.KT. Level 4: research.

**Definition.** A six-functor formalism gives a category D(X) for each space X, with a tensor product and an internal Hom. Each map f: Y → X gives a pullback f<sup>\*</sup> and its right adjoint f<sub>\*</sub>. Each map in a chosen class, called the !-able maps, gives a pushforward with compact support f<sub>!</sub> and its right adjoint f<sup>!</sup>. Base change and the projection formula must hold for f<sub>!</sub>. The six-functor formalism for motivic sheaves is such a structure on X ↦ D<sub>mot</sub>(X). Here X runs over the small arc-stacks, which are stacks on Banach rings for the arc-topology, and D<sub>mot</sub>(X) is the category of motivic sheaves on X.

**Problem.** Let f: ℳ<sub>arc</sub>(B) → ℳ<sub>arc</sub>(A) be a map of finite cohomological dimension between the arc-sheaves of Banach rings B and A, such that ℳ<sub>arc</sub>(B) embeds into a finite-dimensional ball over ℳ<sub>arc</sub>(A). Then f<sub>\*</sub> on motivic sheaves commutes with all colimits and with base change, and it satisfies the projection formula. As a consequence, X ↦ D<sub>mot</sub>(X) is a six-functor formalism on all small arc-stacks, for a certain class of !-able maps, and for an open immersion j the functor j<sub>!</sub> is the left adjoint of j<sup>\*</sup>.

**How the definition helps.** A six-functor formalism can be built from a class of proper maps whose pushforward f<sub>\*</sub> has these three properties: one sets f<sub>!</sub> = f<sub>\*</sub> for them, and general extension results then define f<sub>!</sub> for more maps and on all small arc-stacks. So the language of six functors turns the whole structure into one checkable theorem about f<sub>\*</sub>. Commutation with colimits and base change come from the paper's Theorem 4.20 on pushforward of effective motivic sheaves. The work is the projection formula. It is checked at geometric points, reduced to a one-dimensional ball inside the projective line, and proved there by showing that the left and right adjoints of pullback along ℙ¹<sub>X</sub> → X agree up to the twist ℤ(1)\[2\].

**Wikipedia:** [Six operations](https://en.wikipedia.org/wiki/Six_operations). It says: “The functors f<sup>\*</sup> and f<sub>\*</sub> form an adjoint functor pair, as do f<sub>!</sub> and f<sup>!</sup>.”

**Paper or page:** [Berkovich Motives, Theorem 9.2](https://arxiv.org/abs/2412.03382). It says: “right adjoint to pullback f<sup>\*</sup>, commutes with all colimits, base change, and satisfies the projection formula”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024), Theorem 9.2 and Proposition 9.4](https://arxiv.org/abs/2412.03382)

### Rigid-analytic motives over a general base have six functors, by reduction to algebraic motives

**Remember:** Voevodsky's recipe, with the closed unit ball in place of the affine line.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14G22, 19E15. arXiv math.AG, math.KT. Level 4: research.

**Definition.** Let S be a rigid analytic space, the nonarchimedean analogue of a complex analytic space. A rigid-analytic motive over S is an object of the category built by Ayoub's recipe: take sheaves of complexes, for the étale topology, on the smooth rigid analytic spaces over S; keep the sheaves that take the same value on Y and on the closed unit ball over Y; then make the Tate twist invertible. This is Voevodsky's construction of motives with the closed unit ball in the place of the affine line.

**Problem.** Rigid-analytic motives over general rigid analytic spaces have a six-functor formalism: pullback, pushforward, pushforward with compact support and exceptional pullback, with tensor product and internal Hom. The key ingredient is an extended proper base change theorem. It is proved by reduction to algebraic motives, and no noetherian hypothesis on the spaces is needed.

**How the definition helps.** Six functors relate the categories over different bases, so they can be stated only once motives are defined over every rigid analytic space S and not only over a field. The work is proper base change. The authors reduce it, and many other questions, to algebraic motives through formal models, in Raynaud's approach to rigid geometry. Scholze's Berkovich motives are a parallel theory built without this reduction. The description of the category in the definition is our own summary; the abstract does not spell it out.

**Paper or page:** [The six-functor formalism for rigid analytic motives, abstract](https://arxiv.org/abs/2010.15004), [Berkovich Motives, Introduction](https://arxiv.org/abs/2412.03382). It says: “We offer a systematic study of rigid analytic motives over general rigid analytic spaces, and we develop their six-functor formalism.”

**Sources:**

- [J. Ayoub, M. Gallauer and A. Vezzani, The six-functor formalism for rigid analytic motives, Forum Math. Sigma 10 (2022), e61](https://doi.org/10.1017/fms.2022.55)
- [J. Ayoub, Motifs des variétés analytiques rigides, Mém. Soc. Math. Fr. 140–141 (2015)](https://doi.org/10.24033/msmf.449)

### Smooth analytic spaces without boundary are cohomologically smooth, because they are locally étale over affine space

**Remember:** Smooth means: the two pullbacks differ only by an invertible twist.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14G22, 14F20. arXiv math.AG. Level 4: research.

**Definition.** In a six-functor formalism, a map f: Y → X is cohomologically smooth if the exceptional pullback f<sup>!</sup> is the ordinary pullback f<sup>\*</sup> tensored with an invertible object, and this stays true after every base change. The exceptional pullback f<sup>!</sup> is the right adjoint of the pushforward with compact support f<sub>!</sub>. Scholze's definition for étale sheaves on diamonds has this form, with coefficients modulo a prime ℓ. For motivic sheaves the functors are those of X ↦ D<sub>mot</sub>(X) on small arc-stacks.

**Problem.** Let K be a Banach field, that is, a field that is complete for a multiplicative norm. Let X be a smooth K-analytic space without boundary, in the sense of Berkovich. Then X is cohomologically smooth over K for motivic sheaves.

**How the definition helps.** Corollary 9.6 compares a geometric notion (smooth without boundary, in Berkovich's sense) with a cohomological one, so it can only be stated once cohomological smoothness is defined for motivic sheaves. The proof is then short. The condition is local on the source and holds for composites (our own; these are standard properties), so it is enough to know it for affine space 𝔸ⁿ and for étale maps: every smooth space is locally étale over 𝔸ⁿ. Étale maps are cohomologically étale, so their two pullbacks agree. The work is the case of the line. For the projection f from the projective line, the paper proves that the left adjoint of f<sup>\*</sup> is f<sub>\*</sub> ⊗ ℤ(1)\[2\], and this gives f<sup>!</sup> = f<sup>\*</sup> ⊗ ℤ(1)\[2\] with the invertible Tate twist ℤ(1) (our own reading). The affine line is open in the projective line, and 𝔸ⁿ follows by composition (our own). The resulting formula f<sup>!</sup> = f<sup>\*</sup> ⊗ ℤ(n)\[2n\] is Poincaré duality for smooth spaces of dimension n (our own gloss). The wording of the definition for a general six-functor formalism is also our own, modelled on Definition 23.8 of Étale cohomology of diamonds.

**Paper or page:** [Berkovich Motives, Corollary 9.6](https://arxiv.org/abs/2412.03382), [Étale cohomology of diamonds, Definition 23.8](https://arxiv.org/abs/1709.07343). It says: “Any smooth space is locally étale over 𝔸ⁿ, reducing us to the previous result”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024), Corollary 9.6](https://arxiv.org/abs/2412.03382)
- [P. Scholze, Étale cohomology of diamonds, arXiv:1709.07343 (2017), Definition 23.8](https://arxiv.org/abs/1709.07343)

### Stabilization makes Tate twists cancel

**Remember:** Invert the Tate object and tensoring by it becomes reversible.

*True by definition.* MSC 14F42 (Motivic cohomology; motivic homotopy theory). arXiv math.AG. Level 4: research.

**Definition.** Stable motives are formed from effective motives by formally making the Tate twist invertible, where the twist tensors with ℤ(1) and ℤ(1)\[2\] is the reduced motive of the projective line.

**Problem.** Tensoring both source and target with ℤ(1) preserves all groups of maps between stable motives.

**How the definition helps.** In stable motives, tensoring by ℤ(1) has an inverse, so it is a bijection on every group of maps. Voevodsky’s cancellation theorem proves the harder fact that passing to stable motives preserves the groups of maps between effective motives.

**nLab:** [motive](https://ncatlab.org/nlab/show/motive). It says: “at the Tate motive ℤ(1)\[2\].”

**Sources:**

- [Vladimir Voevodsky, Cancellation Theorem (2010)](https://doi.org/10.4171/DMS/5/20)

### Symmetric powers of U, tested on simplices made of balls, compute the free motivic sheaf

**Remember:** Count unordered finite lists of points, then let them move through balls.

*Makes the theorem clean to state or prove.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 55S15, 14G22. arXiv math.AG, math.KT. Level 4: research.

**Definition.** Let U be an arc-sheaf of sets over a base X: a sheaf on the Banach rings (complete normed rings) over X for the arc-topology, whose covers are the finite families of maps that are jointly surjective on Berkovich spectra. The free arc-sheaf of commutative monoids ℕ\[U\] is the arc-sheaf of commutative monoids with a map from U that is universal among such maps. It is the arc-sheaf made from the disjoint union over n ≥ 0 of the symmetric powers Sym<sup>n</sup>(U) = U<sup>n</sup>/Σ<sub>n</sub>. So a section is locally a finite unordered list of points of U, and two lists add by joining them.

**Problem.** Let A be a strictly totally disconnected Banach ring over X: a uniform ring with a profinite Berkovich spectrum and algebraically closed, non-discrete residue fields. Let U be finitary, which means that its points commute with filtered colimits of such rings. Invert all primes p with \|p\| &lt; 1 somewhere on ℳ(A). Then the A-valued points of the free motivic sheaf ℤ<sub>mot</sub>\[U\] are the group completion of the colimit of the simplicial monoid n ↦ ℕ\[U\](A⟨Δ<sup>n</sup>⟩). Here ℤ<sub>mot</sub>\[U\] is the free arc-sheaf of abelian groups on U, made ball-invariant, and A⟨Δ<sup>n</sup>⟩ is the ring of functions on the n-dimensional unit ball over A.

**How the definition helps.** The monoid ℕ\[U\] is explicit, and maps between such monoids are the transfers: they send a point to a finite sum of points. So each homology presheaf of the simplicial formula is a finitary ball-invariant presheaf with transfer, by construction. The work is Theorem 6.3 of the paper, which shows that arc-sheafification keeps such a presheaf ball-invariant once the primes p with \|p\| &lt; 1 are inverted. The formula is a relative of the Dold–Thom theorem, which reads the homology of a connected space from the homotopy of its infinite symmetric product (our own comparison).

**Wikipedia:** [Dold–Thom theorem](https://en.wikipedia.org/wiki/Dold%E2%80%93Thom_theorem). It says: “the homotopy groups of the infinite symmetric product of a connected CW complex are the same as its reduced homology groups”

**Paper or page:** [Berkovich Motives, Theorem 6.1](https://arxiv.org/abs/2412.03382). It says: “the A-valued points of the free motivic sheaf ℤ<sub>mot</sub>\[U\] are given by the group completion of L<sub>𝔹</sub><sup>pre</sup>(ℕ\[U\])(A).”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)
- [A. Dold and R. Thom, Quasifaserungen und unendliche symmetrische Produkte, Ann. of Math. (2) 67 (1958), 239–281](https://doi.org/10.2307/1970005)

### Testing at geometric points makes mixed Tate motivic sheaves an arc-sheaf of categories

**Remember:** Mixed Tate is a condition on fibres, so it glues.

*True by definition. Confidence: medium.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14G22, 19E15. arXiv math.AG, math.KT. Level 4: research.

**Definition.** Let X be a small arc-stack. A motivic sheaf M on X is mixed Tate if, for every geometric point ℳ<sub>arc</sub>(C) → X with C an algebraically closed non-discrete Banach field, the fibre of M at this point lies in the subcategory of D<sub>mot</sub>(C) generated by the Tate twists ℤ(n) for all integers n. Here the generated subcategory is the smallest full subcategory that contains these twists and is closed under colimits and shifts (our own reading of 'generated'). The mixed Tate sheaves form the full subcategory D<sub>MT</sub>(X) of D<sub>mot</sub>(X). The condition is on points only, so the paper remarks that mixed Artin–Tate would be the more exact name.

**Problem.** The assignment X ↦ D<sub>MT</sub>(X) is a sheaf of categories for the arc-topology: a motivic sheaf that is mixed Tate on an arc-cover is mixed Tate. If X is strictly totally disconnected, then D<sub>MT</sub>(X) is the full subcategory of D<sub>mot</sub>(X) generated by the Tate twists ℤ(n), n ∈ ℤ.

**How the definition helps.** The condition is tested on geometric points. So it is stable under pullback and tensor product at once, and descent reduces to one case: a cover ℳ<sub>arc</sub>(C′) → ℳ<sub>arc</sub>(C) of one geometric point by another. This case is a real argument, not a formality. The paper writes C′ as a completed colimit of fields of finite transcendence degree over C, and then of smooth C-algebras B<sub>k</sub>. It finds the mixed Tate objects and the needed factorizations over some B<sub>k</sub>, and uses a section B<sub>k</sub> → C. For strictly totally disconnected X the second claim is short. The inclusion of the subcategory generated by the twists has a right adjoint R that commutes with colimits. For a mixed Tate sheaf M, the map R(M) → M is an isomorphism at every point, so it is an isomorphism.

**Paper or page:** [Berkovich Motives, Definition 10.7](https://arxiv.org/abs/2412.03382). It says: “its fibre at all geometric points ℳ<sub>arc</sub>(C) → X, C a nondiscrete algebraically closed Banach field, lies in the subcategory generated by all Tate twists ℤ(n), n ∈ ℤ”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024), Definition 10.7, Propositions 10.8 and 10.9](https://arxiv.org/abs/2412.03382)

### The discrete norm makes every field a Banach ring, so Berkovich motives can be compared with Voevodsky's

**Remember:** Give every nonzero element size 1, and any ring is a Banach ring.

*Makes the theorem clean to state or prove.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14G22. arXiv math.AG. Level 4: research.

**Definition.** The discrete norm on a ring A sets \|a\|<sub>A</sub> = 1 for every a ≠ 0 and \|0\|<sub>A</sub> = 0. A Cauchy sequence for this norm is constant from some point on. So A with this norm is a Banach ring, which is a ring with a norm for which every Cauchy sequence has a limit. A ring with the discrete norm is called a discrete ring.

**Problem.** Let k be an algebraically closed field with the discrete norm. Scholze's category D<sub>mot</sub>(k) of motivic sheaves over the Banach ring k agrees with Voevodsky's category of étale motives over k.

**How the definition helps.** The category D<sub>mot</sub> is defined for Banach rings. The discrete norm makes k a Banach ring, so D<sub>mot</sub>(k) is defined and the comparison can be stated. The paper works mostly in the analytic setting, where a unit T with 0 &lt; \|T\| &lt; 1 exists, and a ring with the discrete norm has no such unit. The paper adds one. The map from k to the Laurent series field k((T)) with \|T\| = 1/2 is an arc-cover, which means that the map of Berkovich spectra is surjective, and results descend along arc-covers. The work is the comparison of the maps in the two categories. The paper does it with algebraic K-theory (Theorem 11.1 and Remark 11.2).

**Paper or page:** [Berkovich Motives, Section 1](https://arxiv.org/abs/2412.03382). It says: “Any ring A admits the discrete norm \|a\|<sub>A</sub> = 1 for a ≠ 0, embedding discrete rings into Banach rings.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### The group-algebra filtration splits the motive of ∗/𝔾<sub>m</sub> into the twists ℚ(n)\[2n\]

**Remember:** One line bundle, one twist for each power of its first Chern class.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 19E15, 14A20. arXiv math.AG, math.KT. Level 4: research.

**Definition.** The classifying stack ∗/𝔾<sub>m</sub> sends a test object to the groupoid of torsors under the multiplicative group 𝔾<sub>m</sub> on it, that is, of line bundles. Its rational motive ℚ<sub>mot</sub>\[∗/𝔾<sub>m</sub>\] is the free motivic sheaf with rational coefficients on this stack. Free motivic sheaves ℚ<sub>mot</sub>\[U\] are first defined for U smooth over the base X, as the image of the unit under the left adjoint of pullback along U → X. They are extended to smooth Artin stacks such as ∗/𝔾<sub>m</sub> by left Kan extension.

**Problem.** There is a canonical decomposition of ℚ<sub>mot</sub>\[∗/𝔾<sub>m</sub>\] as the direct sum of ℚ(n)\[2n\] over n ≥ 0, where ℚ(n) is the n-th rational Tate twist. For each n, the map ℙⁿ → ∗/𝔾<sub>m</sub> that classifies the line bundle O(1) identifies ℚ<sub>mot</sub>\[ℙⁿ\] with the sum of the terms ℚ(i)\[2i\] for 0 ≤ i ≤ n.

**How the definition helps.** The decomposition needs free motives of stacks. The paper extends ℚ<sub>mot</sub> from smooth spaces to smooth Artin stacks such as ∗/𝔾<sub>m</sub> by left Kan extension; without this, the object ℚ<sub>mot</sub>\[∗/𝔾<sub>m</sub>\] does not exist. The stack ∗/𝔾<sub>m</sub> is the classifying space of a commutative group, so its motive is a group algebra ℤ\[M\] of an abelian group object M. A group algebra has a descending filtration by powers of the augmentation ideal, and its graded pieces are the symmetric powers Sym<sup>n</sup>(M). The filtration converges because M is 1-connective. Here the graded pieces are Sym<sup>n</sup>(ℚ(1))\[2n\] = ℚ(n)\[2n\] (the reading M = ℤ(1)\[2\] is our own). The work sits in two places. The equality Sym<sup>n</sup>(ℚ(1)) = ℚ(n) needs that permutations act trivially on ℤ(1)<sup>⊗n</sup>. The splitting of the filtration comes from the cells of projective space: the cofibre of ℤ<sub>mot</sub>\[ℙ<sup>n−1</sup>\] → ℤ<sub>mot</sub>\[ℙⁿ\] is ℤ(n)\[2n\].

**Paper or page:** [Berkovich Motives, Corollary 8.2](https://arxiv.org/abs/2412.03382). It says: “the group algebra ℤ\[M\] has a descending filtration whose graded pieces are given by Sym<sup>n</sup>(M)”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024), Corollary 8.2](https://arxiv.org/abs/2412.03382)

### The Kummer pair gives an extension

**Remember:** Kummer motive: the loop class plus a path between two points.

*True by definition.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 11G55. arXiv math.AG, math.KT. Level 4: research.

**Definition.** Over S = ℙ¹ℤ ∖ {0,1,∞} with coordinate z, the Kummer motive is the cohomological motive of 𝔾ₘ over S relative to the two sections t = 1 and t = 1/z, shifted by one.

**Problem.** The Kummer motive is an extension of the weight −1 Tate object ℚ(−1) by the unit ℚ(0) in the abelian category of mixed Tate motives.

**How the definition helps.** The nested-pair sequence first takes cohomology relative to t = 1, giving ℚ(−1) after the shift. Adding the disjoint section t = 1/z contributes one copy of ℚ(0) as the kernel (our own explanation).

**Paper or page:** [A construction of the polylogarithm motive](https://arxiv.org/abs/2305.00789). It says: “The Kummer motive 𝒦 belongs to the subcategory MT(S) and fits into a short exact sequence”

**Sources:**

- [Clément Dupont and Javier Fresán, A construction of the polylogarithm motive (2025)](https://arxiv.org/abs/2305.00789)

### The quadric ∑xᵢyᵢ = z(1−z) gives motivic spheres in every characteristic

**Remember:** Use one integral quadric instead of a model for each characteristic.

*Makes the theorem clean to state or prove.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14M17. arXiv math.AG, math.AT. Level 4: research.

**Definition.** For each n ≥ 1, Q₂ₙ is the affine quadric ∑ᵢ₌₁ⁿ xᵢyᵢ = z(1 − z) in (2n + 1)-space over ℤ.

**Problem.** Over every field, including fields of characteristic 2, Q₂ₙ satisfies affine representability (Theorem 2). That is, 𝔸¹-homotopy classes of maps from a smooth affine scheme into Q₂ₙ are naive homotopy classes.

**How the definition helps.** The same equation is smooth in every characteristic, unlike a sum of squares equal to 1, which is singular in characteristic 2 (our own explanation). The paper’s identification of Q₂ₙ as a homogeneous space for SO₂ₙ₊₁ then gives affine representability.

**Paper or page:** [Affine representability of quadrics revisited](https://arxiv.org/abs/2104.08208v2). It says: “the identification as a homogeneous space allows us to give a characteristic independent affine representability statement for motivic spheres.”

**Sources:**

- [Aravind Asok, Affine representability of quadrics revisited, arXiv:2104.08208 (2022)](https://arxiv.org/abs/2104.08208v2)

### The Tate heart classifies motivic extensions

**Remember:** An extension in the heart is a degree-one map in the derived category.

*Makes the theorem clean to state or prove.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 19E15. arXiv math.AG, math.KT. Level 4: research.

**Definition.** For rational Tate motives over S, the mixed Tate heart is the abelian category of objects lying in both halves of the motivic t-structure, that is, in motivic cohomological degree zero.

**Problem.** Let S be a nonempty open subscheme of the spectrum of the integers of a number field. For each integer n, rational motivic cohomology H¹(S,ℚ(n)) classifies extensions of ℚ(0) by ℚ(n) in the mixed Tate heart.

**How the definition helps.** In the heart of any t-structure, extensions of A by B correspond bijectively to maps A → B\[1\] in the triangulated category. With A = ℚ(0) and B = ℚ(n), these maps form rational motivic cohomology H¹(S,ℚ(n)) by definition (our own deduction).

**Paper or page:** [Mixed Artin-Tate motives over number rings](https://arxiv.org/abs/1003.1267). It says: “Both categories enjoy a non-degenerate t-structure called motivic t-structure.”

**Sources:**

- [Jakob Scholbach, Mixed Artin-Tate motives over number rings](https://arxiv.org/abs/1003.1267)

### The Tate twist ℤ(1) is ℤ over ℂ and the units modulo 1-units over nonarchimedean fields

**Remember:** ℤ(1) is what 𝔾<sub>m</sub> has beyond a point, shifted by one place.

*True by definition.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 19E15, 14G22. arXiv math.AG, math.KT. Level 4: research.

**Definition.** Over a base X, the first Tate twist is ℤ(1) = (ℤ<sub>mot</sub>\[𝔾<sub>m</sub>\]/ℤ<sub>mot</sub>\[∗\])\[−1\]. It is the reduced homology of the group of units 𝔾<sub>m</sub>, shifted by one place; ∗ is the point 1 of 𝔾<sub>m</sub>. Here ℤ<sub>mot</sub>\[U\] is the free motivic sheaf on U: the free arc-sheaf of abelian groups on U, made ball-invariant. An arc-sheaf is a sheaf on Banach rings (complete normed rings) for the arc-topology, whose covers are the finite families of maps that are jointly surjective on Berkovich spectra. A ball-invariant sheaf takes the same value on A and on the ring A⟨T⟩<sub>1</sub> of functions on the closed unit ball over A.

**Problem.** Over ℂ, the first Tate twist ℤ(1) is isomorphic to ℤ. Over a nonarchimedean base, ℤ(1) is isomorphic to 𝔾<sub>m</sub>/(1 + 𝒪<sub>&lt;1</sub>), placed in degree 1. This quotient is the units modulo the 1-units 1 + a with \|a\| &lt; 1. At an algebraically closed nonarchimedean field C its value is C<sup>×</sup>/(1 + C<sub>&lt;1</sub>).

**How the definition helps.** The definition asks only for the homology of 𝔾<sub>m</sub> as ball-invariant sheaves see it, as in topology. Over ℂ, effective motivic sheaves are complexes of abelian groups (Proposition 1.5 (i)), ℤ<sub>mot</sub>\[𝔾<sub>m</sub>\] becomes the homology of ℂ<sup>×</sup>, and ℂ<sup>×</sup> contracts onto a circle, whose reduced homology is ℤ in degree 1 (our own step; the paper states only the result). Over a nonarchimedean base the work is Proposition 5.17: it writes ℤ<sub>mot</sub>\[𝔾<sub>m</sub>\]/ℤ<sub>mot</sub>\[∗\] as a colimit of symmetric powers Sym<sup>n</sup>(𝔾<sub>m</sub>), the characteristic polynomial identifies Sym<sup>n</sup>(𝔾<sub>m</sub>) with 𝔸<sup>n−1</sup> × 𝔾<sub>m</sub>, and ball-invariant sheaves see neither the affine factor nor the 1-units. Modulo a prime ℓ other than the residue characteristic, ℤ(1) becomes the sheaf of ℓ-th roots of unity in degree 0, as for the classical Tate twist (our own remark, from the proof of Theorem 5.16).

**Wikipedia:** [Tate twist](https://en.wikipedia.org/wiki/Tate_twist). It says: “Q<sub>p</sub>(1) is the p-adic cyclotomic character (i.e. the Tate module of the group of roots of unity in the separable closure K<sup>s</sup> of K)”

**Paper or page:** [Berkovich Motives, Definition 5.18](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Proposition 1.6](https://arxiv.org/abs/2412.03382). It says: “The first Tate twist is ℤ(1) = (ℤ<sub>mot</sub>\[𝔾<sub>m</sub>\]/ℤ<sub>mot</sub>\[∗\])\[−1\], i.e. a shift of the reduced homology of 𝔾<sub>m</sub>.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### Torsion effective motivic sheaves prime to the residue characteristic are étale sheaves

**Remember:** Away from the residue characteristic, torsion motives are étale sheaves.

*True by definition.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14F20, 19E15. arXiv math.AG, math.KT. Level 4: research.

**Definition.** An effective motivic sheaf over a base X is an arc-sheaf M of complexes of abelian groups on the Banach rings (complete normed rings) over X that is finitary and ball-invariant. An arc-sheaf is a sheaf for the arc-topology, whose covers are the finite families of maps that are jointly surjective on Berkovich spectra. Finitary means that M commutes with filtered colimits of strictly totally disconnected Banach rings: uniform rings with a profinite Berkovich spectrum and algebraically closed, non-discrete residue fields. Ball-invariant means that M takes the same value on A and on the ring A⟨T⟩<sub>1</sub> of functions on the closed unit ball over A. Such an M is torsion if M ⊗ ℚ = 0. It is p-power torsion, for a prime p, if M becomes zero when p is inverted, so that M is a colimit of objects killed by powers of p. These are the standard meanings in our own wording; the paper uses 'p-power torsion objects' without a definition.

**Problem.** Let A be a Banach ring and p a prime with \|p\| ≥ 1 at every point of the Berkovich spectrum ℳ(A). Then the p-power torsion effective motivic sheaves over A form a category equivalent to the left-completed derived category of p-power torsion étale sheaves. In particular, let C be an algebraically closed nonarchimedean field and n an integer invertible in its residue field. Then the effective motivic sheaves of ℤ/n-modules over C are the complexes of ℤ/n-modules.

**How the definition helps.** By Corollary 6.6 of the paper, a finitary sheaf of ℤ/n-modules with \|n\| ≥ 1 is ball-invariant exactly when it is invariant under change of algebraically closed field, and the paper takes this condition as its description of étale sheaves. The theorem then follows by arc-descent in a few lines: over a strictly totally disconnected A, both sides are the p-power torsion sheaves on the profinite set ℳ(A). The work is in Corollary 6.6, which rests on the computation of free motivic sheaves with transfers (Theorems 6.1 and 6.3). The statement is a rigidity theorem in the style of Suslin, who proved that K-theory modulo n does not change between algebraically closed fields (our own comparison).

**Wikipedia:** [Rigidity (K-theory)](https://en.wikipedia.org/wiki/Rigidity_%28K-theory%29). It says: “the invariance of mod-n algebraic K-theory under the base change between two algebraically closed fields”

**Paper or page:** [Berkovich Motives, Theorem 6.7](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Proposition 1.5](https://arxiv.org/abs/2412.03382). It says: “the subcategory of p-power torsion objects on D<sub>mot</sub><sup>eff</sup>(ℳ(A)) is equivalent to the left-completed derived category of p-power torsion étale sheaves.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)
- [A. Suslin, On the K-theory of algebraically closed fields, Invent. Math. 73 (1983), 241–245](https://doi.org/10.1007/BF01394024)

### Truncation measures the étale defect

**Remember:** Keep the discarded étale degrees to measure what motivic cohomology misses.

*Makes the theorem clean to state or prove.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14F20. arXiv math.AG. Level 4: research.

**Definition.** Push étale cohomology with μₘ⊗ⁿ coefficients to the Zariski site of X, giving K = Rε∗μₘ⊗ⁿ. Cut K at degree n: τ≤ₙK keeps its cohomology sheaves up to degree n, τ&gt;ₙK keeps those above, and τ≤ₙK → K → τ&gt;ₙK is a triangle.

**Problem.** Let X be smooth over a perfect field, with m invertible there and n ≥ 0. Mod-m weight-n cohomology fits in a long exact sequence: motivic in degree i, étale motivic in degree i, refined unramified in degree i with index i − n − 1, motivic in degree i + 1.

**How the definition helps.** Hypercohomology takes the truncation triangle to a long exact sequence. Beilinson–Lichtenbaum identifies the lower truncation with the motivic complex. Alexandrou and Schreieder identify the upper term with refined unramified cohomology, interpreted as zero at negative indices.

**Paper or page:** [Truncated pushforwards and refined unramified cohomology](https://arxiv.org/abs/2406.07092). It says: “Then there is a natural long exact sequence”

**Sources:**

- [Theodosis Alexandrou and Stefan Schreieder, Truncated pushforwards and refined unramified cohomology](https://arxiv.org/abs/2406.07092)
- [Vladimir Voevodsky, On motivic cohomology with ℤ/ℓ coefficients (2011)](https://annals.math.princeton.edu/2011/174-1/p11)

### Where \|p\| &lt; 1, the Artin–Schreier sequence on the ball makes p invertible on effective motives

**Remember:** The ball is contractible and x<sup>p</sup> − x maps it onto itself, so 𝔽<sub>p</sub> must vanish.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14G45, 14G22. arXiv math.AG, math.NT. Level 4: research.

**Definition.** A Banach ring A is a commutative ring that is complete for a norm \|·\|<sub>A</sub> with \|xy\|<sub>A</sub> ≤ \|x\|<sub>A</sub> \|y\|<sub>A</sub>. Its points form the Berkovich spectrum ℳ(A). For a prime number p, the condition \|p\|<sub>A</sub> &lt; 1 says that p has norm less than 1 in A. The paper writes this condition and gives it no name. It implies \|p\| &lt; 1 at every point of ℳ(A). So each residue field has characteristic p or is nonarchimedean with residue characteristic p (our own remark). Examples are the p-adic numbers ℚ<sub>p</sub> and every nonzero Banach ring of characteristic p.

**Problem.** Let p be a prime and A a Banach ring with \|p\|<sub>A</sub> &lt; 1. Then multiplication by p is an isomorphism on every effective motivic sheaf over A. An effective motivic sheaf is an arc-sheaf of complexes on Banach rings over A that commutes with filtered colimits of strictly totally disconnected rings and takes the same value on B and on the functions on the closed unit ball over B.

**How the definition helps.** The condition reduces the question to characteristic p, where the Artin–Schreier sequence lives. The claim can be checked at algebraically closed Banach fields, which are perfectoid here; their arc-site does not change under tilting, and ball-invariance passes to the tilt through the perfectoid ball. In characteristic p, the map x ↦ x<sup>p</sup> − x sends the additive group of the closed unit ball 𝔹 onto itself with kernel 𝔽<sub>p</sub>, which is the Artin–Schreier sequence 0 → 𝔽<sub>p</sub> → 𝔹 → 𝔹 → 0. Scaling by t in 𝔹 contracts the additive sheaf 𝔹, so it becomes zero in ball-invariant sheaves, and then so does 𝔽<sub>p</sub>; hence ℤ/p = 0 and p is invertible (this reading is our own; the paper says only that the sequence shows 𝔽<sub>p</sub> = 0). The work is in the tilting equivalence for perfectoid rings (Étale cohomology of diamonds, Theorems 3.12 and 3.13).

**Wikipedia:** [Artin–Schreier theory](https://en.wikipedia.org/wiki/Artin%E2%80%93Schreier_theory). It says: “any polynomial of the form X<sup>p</sup> − X − α, for α in K, is called an Artin–Schreier polynomial”

**Paper or page:** [Berkovich Motives, Theorem 6.7](https://arxiv.org/abs/2412.03382). It says: “If \|p\|<sub>A</sub> &lt; 1, then p is invertible in D<sub>mot</sub><sup>eff</sup>(ℳ(A)).”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)
- [P. Scholze, Perfectoid spaces, Publ. Math. Inst. Hautes Études Sci. 116 (2012), 245–313](https://doi.org/10.1007/s10240-012-0042-x)

### With transfers, arc-sheafification keeps a finitary presheaf ball-invariant

**Remember:** A transfer sends a point to a finite sum of points.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14F42 (Motivic cohomology; motivic homotopy theory), 19E15, 14G22. arXiv math.AG, math.KT. Level 4: research.

**Definition.** Let X be strictly totally disconnected: a uniform Banach ring with a profinite Berkovich spectrum and algebraically closed, non-discrete residue fields. A Banach ring is a complete normed ring, and it is uniform when its norm is the supremum over the points of its spectrum. Make a new category whose objects are the uniform Banach algebras A over X. In it, the maps from A to B are the maps of arc-sheaves of commutative monoids ℕ\[ℳ<sub>arc</sub>(A)/X\] → ℕ\[ℳ<sub>arc</sub>(B)/X\]. Here ℕ\[ℳ<sub>arc</sub>(A)/X\] is the free arc-sheaf of commutative monoids on the space of A, and its sections are finite sums of points. A presheaf of abelian groups with transfer over X is an additive functor A ↦ M(A) from this category to abelian groups.

**Problem.** Let M be a presheaf of abelian groups with transfer over a strictly totally disconnected X. Suppose that M is finitary: it commutes with all filtered colimits of Banach algebras over X. Suppose also that M is ball-invariant: it takes the same value on A and on the ring A⟨T⟩<sub>1</sub> of functions on the closed unit ball over A. Then the derived arc-sheafification of M is again ball-invariant, after inverting each prime p with \|p\| &lt; 1 somewhere on X. Modulo any integer n ≥ 1, it is invariant under change of algebraically closed field.

**How the definition helps.** A map of these monoid sheaves sends a point to a finite sum of points, as a finite correspondence does in Voevodsky's presheaves with transfers (our own comparison), so M comes with trace maps. A ring map A → B gives a map ℳ<sub>arc</sub>(B) → ℳ<sub>arc</sub>(A), which is a map from B to A in the new category, so for M to extend an ordinary presheaf it must turn a map from A to B into M(B) → M(A) (our own reading; the paper says only 'additive functor'). With rational coefficients the trace maps give finite étale descent, and the paper checks a Mayer–Vietoris sequence on the affine line over an algebraically closed field, whose Berkovich spectrum is a tree. With torsion coefficients, Lemma 6.4 joins two points x and x′ of a curve U by a homotopy through the ball inside ℕ\[U\], after adding p times other points to each. The work is in Lemmas 6.4 and 6.5.

**Wikipedia:** [Presheaf with transfers](https://en.wikipedia.org/wiki/Presheaf_with_transfers). It says: “a contravariant additive functor from the category of finite correspondences (defined below) to the category of abelian groups”

**Paper or page:** [Berkovich Motives, Definition 6.2](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Theorem 6.3](https://arxiv.org/abs/2412.03382). It says: “A presheaf M of abelian groups with transfer over X is an additive functor A ↦ M(A) from this category towards abelian groups.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)
- [V. Voevodsky, Cohomological theory of presheaves with transfers, in Cycles, Transfers, and Motivic Homology Theories, Ann. of Math. Stud. 143, Princeton University Press, 2000, 87–137](https://doi.org/10.1515/9781400837120.87)

### Étale truncation locates the comparison range

**Remember:** Keep étale cohomology sheaves up to the weight.

*True by definition.* MSC 14F42 (Motivic cohomology; motivic homotopy theory). arXiv math.AG. Level 4: research.

**Definition.** Push étale cohomology with μℓ⊗ʲ coefficients to the Zariski site of X, giving K = Rε∗μℓ⊗ʲ. Its truncation τ≤ⱼK keeps exactly the cohomology sheaves of K in degrees up to j and none above.

**Problem.** Let X be smooth over a field, with ℓ a prime invertible there and j ≥ 0. In weight j the mod-ℓ motivic-to-étale cycle map is bijective through degree j and injective in degree j + 1.

**How the definition helps.** The cone of τ≤ⱼK → K has cohomology sheaves only above degree j, so its hypercohomology vanishes through degree j. The long exact sequence then gives bijections through degree j and an injection in degree j + 1. Beilinson–Lichtenbaum identifies τ≤ⱼK with the mod-ℓ motivic complex, so this map is the cycle map (our own deduction).

**Wikipedia:** [Motivic cohomology](https://en.wikipedia.org/wiki/Motivic_cohomology). It says: “is an isomorphism for all j ≥ i and is injective for all j ≥ i − 1.”

**Sources:**

- [Vladimir Voevodsky, On motivic cohomology with ℤ/ℓ coefficients (2011)](https://annals.math.princeton.edu/2011/174-1/p11)

### Atlas cochains retain stabilizer characters

**Remember:** Keep the overlaps to keep the stabilizers.

*Rules out counterexamples. Confidence: medium.* MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)), 14D23. arXiv math.AG. Level 4: research.

**Definition.** The classifying stack of a finite group G is a point modulo G. Its atlas nerve has Gⁿ in degree n, where faces drop an end entry or multiply neighbouring entries, and degeneracies insert the identity. Atlas cochains are cochains on this nerve, and they are the group cochains of G.

**Problem.** For the classifying stack of the complex m-th roots of unity, degree two integral Deligne–Beilinson cohomology of weight one is ℤ/m. The ordinary point has zero in that degree and weight.

**How the definition helps.** Atlas cochains compute group cohomology, which keeps the symmetry group that the ordinary point forgets (our own). Averaging over the group kills positive-degree complex cohomology, so what remains in degree two and weight one is H²(μₘ,ℤ) = ℤ/m (our own). The descent theorem justifies computing on the atlas nerve (our own).

**Paper or page:** [Deligne-Beilinson cohomology of the universal K3 surface](https://arxiv.org/abs/2201.02367v1). It says: “Let 𝒳 be a Deligne-Mumford stack of finite type over ℂ. Then there is an exact sequence”

**Sources:**

- [Zhiyuan Li and Xun Zhang, Deligne-Beilinson cohomology of the universal K3 surface](https://arxiv.org/abs/2201.02367v1)

### Correspondences commute with Abel–Jacobi

**Remember:** Apply the correspondence before or after taking the Deligne class.

*True by definition.* MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)), 14C25. arXiv math.AG. Level 4: research.

**Definition.** For a cycle with zero integral cohomology class, its Abel–Jacobi invariant is its Deligne cycle class in the intermediate Jacobian, a complex torus. A correspondence is a cycle on a product acting by pullback, product with the cycle, and pushforward.

**Problem.** Between smooth projective complex varieties, applying a correspondence of degree r before taking the Abel–Jacobi invariant gives the same result as applying it afterwards. The target uses codimension p+r for an input of codimension p.

**How the definition helps.** The Abel–Jacobi invariant is a Deligne cycle class, and Deligne cycle classes respect pullback, products and pushforward, the three steps of a correspondence (our own). This replaces a comparison of integrals on bounding chains (our own). Identifying the Deligne class with Griffiths’s invariant still uses the comparison theorem (our own).

**Paper or page:** [Vanishing criteria for Ceresa cycles](https://arxiv.org/abs/2406.03891v2). It says: “Moreover for every α ∈ CHᵖ(X)ₕₒₘ, γ∗(AJₓᵖ(α)) = AJʏᵖ⁺ʳ(γ∗(α)).”

**Sources:**

- [Hélène Esnault and Eckart Viehweg, Deligne–Beilinson cohomology, §7](https://archive.mpim-bonn.mpg.de/2980/1/preprint_1987_2.pdf)
- [Jef Laga and Ari Shnidman, Vanishing criteria for Ceresa cycles](https://arxiv.org/abs/2406.03891v2)

### Deligne cycle classes recover Abel–Jacobi

**Remember:** When the ordinary class vanishes, the Deligne lift is the Abel–Jacobi class.

*Makes the theorem clean to state or prove.* MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)), 14C25. arXiv math.AG. Level 4: research.

**Definition.** For a smooth projective complex variety X, the p-th intermediate Jacobian is H²ᵖ⁻¹(X,ℂ) modulo FᵖH²ᵖ⁻¹(X,ℂ) and the image of H²ᵖ⁻¹(X,ℤ(p)). Integral Deligne cohomology of weight p is the cohomology of the homotopy fiber of the difference map from ℤ(p)-cochains and Fᵖ forms to complex cochains. A cycle of codimension p has a Deligne cycle class in degree 2p and weight p, which lifts its integral cohomology class.

**Problem.** For a cycle whose integral cohomology class vanishes, the Deligne cycle class lies in the intermediate Jacobian. There it equals Griffiths’s Abel–Jacobi invariant.

**How the definition helps.** The Deligne exact sequence identifies the intermediate Jacobian with the kernel of the map from Deligne cohomology to integral cohomology in degree 2p. So a zero integral class puts the Deligne cycle class directly in the intermediate Jacobian. Griffiths instead integrates forms over a chain bounded by the cycle (our own). The comparison of the two answers is Esnault and Viehweg’s Theorem 7.11.

**nLab:** [Abel-Jacobi map](https://ncatlab.org/nlab/show/Abel-Jacobi+map). It says: “this induces a map from cycles to intermediate Jacobians. This is the Abel-Jacobi map”

**Sources:**

- [Hélène Esnault and Eckart Viehweg, Deligne–Beilinson cohomology, §7, comparison with the Abel–Jacobi map](https://archive.mpim-bonn.mpg.de/2980/1/preprint_1987_2.pdf)

### Deligne duality shifts degree by one

**Remember:** Dualizing the comparison swaps its terms and shifts degree.

*True by definition.* MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)). arXiv math.AG. Level 4: research.

**Definition.** In weight p, the real Deligne complex is the homotopy fiber of the comparison FᵖΩ• → C•(X,ℂ/ℝ(p)). Here Fᵖ uses forms of holomorphic degree at least p and ℝ(p) = (2πi)ᵖℝ.

**Problem.** On a smooth projective complex variety of dimension d, degree n real Deligne cohomology of weight p is dual to degree 2d−n+1 of weight d−p+1.

**How the definition helps.** Dualizing the cone exchanges its terms, so the cochain placed one degree lower accounts for the extra degree (our own). Poincaré duality pairs complementary ordinary degrees (our own). The annihilator of the p-th holomorphic filtration step is step d−p+1 in the dual degree (our own).

**Paper or page:** [Semipurity of tempered Deligne cohomology](https://arxiv.org/abs/1011.3714v1). It says: “Let X be a proper complex algebraic manifold, equidimensional of dimension d. Then there is a perfect duality”

**Sources:**

- [J. I. Burgos Gil, Semipurity of tempered Deligne cohomology](https://arxiv.org/abs/1011.3714v1)

### High twists remove filtered cochains

**Remember:** Below the Hodge cutoff, only the shifted real part remains.

*True by definition. Confidence: medium.* MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)). arXiv math.AG. Level 4: research.

**Definition.** Take a smooth projective compactification of X with normal crossings boundary D. Real Deligne–Beilinson cohomology of weight p is the cohomology of the homotopy fiber of FᵖΩ•(log D) → complex cochains modulo ℝ(p). Here ℝ(p) = (2πi)ᵖℝ, and FᵖΩ•(log D) consists of the logarithmic forms of degree at least p.

**Problem.** On a smooth complex quasi-projective variety, take n &lt; p. Degree n real Deligne–Beilinson cohomology of weight p equals ordinary degree n−1 cohomology with coefficients ℝ(p−1).

**How the definition helps.** Below degree p only the shifted quotient term contributes, so degree n gives degree n − 1 cohomology with coefficients ℂ/ℝ(p) ≅ ℝ(p−1) (our own). Replacing the logarithmic de Rham complex by ordinary complex cochains uses the de Rham comparison theorem (our own).

**Paper or page:** [The Mahler measure of exact polynomials and special L-values of K3 surfaces](https://arxiv.org/abs/2412.00893v3). It says: “Then it defines a class in Deligne cohomology”

**Sources:**

- [Hélène Esnault and Eckart Viehweg, Deligne–Beilinson cohomology, §§2.14–2.16](https://archive.mpim-bonn.mpg.de/2980/1/preprint_1987_2.pdf)
- [Thu Ha Trieu, The Mahler measure of exact polynomials and special L-values of K3 surfaces](https://arxiv.org/abs/2412.00893v3)

### Hodge extensions yield two-step exactness

**Remember:** Only Hodge classes and one layer of extensions survive.

*True by definition. Confidence: medium.* MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)). arXiv math.AG. Level 4: research.

**Definition.** Rational absolute Hodge cohomology is the group of derived maps from the weight-zero line ℚ(0) into the cochains of the variety with their mixed Hodge structure. A mixed Hodge structure has a weight filtration and a Hodge filtration, with a pure Hodge decomposition on each weight quotient. A twist by p lowers both Hodge indices by p.

**Problem.** In degree n, rational absolute Hodge cohomology surjects onto filtration-preserving maps from ℚ(0) to the twisted degree n cohomology of a complex algebraic variety. Its kernel classifies extensions with quotient ℚ(0) and subobject the twisted degree n−1 cohomology.

**How the definition helps.** Rational mixed Hodge structures have no extensions beyond degree one, so derived maps split into ordinary maps and single extensions (our own). This gives the two-step sequence, with Hodge classes in degree n and extensions from degree n − 1 (our own).

**Paper or page:** [Nori motives (and mixed Hodge modules) with integral coefficients](https://arxiv.org/abs/2407.01462v2). It says: “then we recover the absolute Hodge cohomology groups of Beilinson”

**Sources:**

- [Alexander Beilinson, Notes on absolute Hodge cohomology](https://doi.org/10.1090/conm/055.1/862628)
- [Raphaël Ruimy and Swann Tubach, Nori motives (and mixed Hodge modules) with integral coefficients](https://arxiv.org/abs/2407.01462v2)

### Hyperplane powers split Deligne cohomology

**Remember:** Split both sides of the comparison with the same hyperplane class.

*True by definition.* MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)). arXiv math.AG. Level 4: research.

**Definition.** Let π: ℙ(E) → X be the bundle of one-dimensional quotients of the fibers of a rank-r bundle E. Its hyperplane class h = c₁ᴰ(𝒪(1)) is the Deligne first Chern class of the tautological quotient line, and summand j is the image of α ↦ hʲ ∪ π∗α (our own description).

**Problem.** Over a smooth complex quasi-projective variety, the projective bundle of a rank r vector bundle has r summands in Deligne–Beilinson degree n and weight p. Pullback followed by multiplication by hʲ identifies summand j with base cohomology in degree n−2j and weight p−j, for 0 ≤ j &lt; r.

**How the definition helps.** The same hyperplane powers split both inputs to the cone and respect the comparison map (our own). The ordinary and filtered projective bundle formulas supply the splittings (our own). Compatibility of the Deligne product transfers them to the cone exact sequence (our own).

**nLab:** [Beilinson–Deligne cup product](https://ncatlab.org/nlab/show/Beilinson%E2%80%93Deligne+cup+product). It says: “It is a morphism of complexes, so it induces a cup product in Deligne cohomology.”

**Sources:**

- [Hélène Esnault and Eckart Viehweg, Deligne–Beilinson cohomology, Proposition 8.5](https://archive.mpim-bonn.mpg.de/2980/1/preprint_1987_2.pdf)

### Jacobian classes have square zero

**Remember:** Two pure comparison terms have nothing to multiply.

*True by definition.* MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)). arXiv math.AG. Level 4: research.

**Definition.** In weight p, the integral Deligne complex is the homotopy fiber of the difference map from ℤ(p)-cochains and Fᵖ forms to complex cochains. So a degree-n element consists of an integral cochain, a form, and a comparison cochain of degree n − 1. Intermediate Jacobian classes are those represented by a comparison cochain alone (our own).

**Problem.** On a smooth projective complex variety, the intermediate Jacobians form an ideal in the integral Deligne ring restricted to degrees twice the weights. Every product of two elements of this ideal vanishes.

**How the definition helps.** In the Deligne product a comparison cochain multiplies only the other two components, so two pure comparison representatives multiply to zero (our own). The cone sequence identifies these classes with the kernel of the map to ordinary cohomology (our own). Comparing this product with the product on truncated holomorphic complexes takes a separate argument (our own).

**nLab:** [Beilinson–Deligne cup product](https://ncatlab.org/nlab/show/Beilinson%E2%80%93Deligne+cup+product). It says: “It is a morphism of complexes, so it induces a cup product in Deligne cohomology.”

**Sources:**

- [Hélène Esnault and Eckart Viehweg, Deligne–Beilinson cohomology, §3 and Proposition 7.10](https://archive.mpim-bonn.mpg.de/2980/1/preprint_1987_2.pdf)

### Logarithmic classes select algebraic units

**Remember:** Logarithmic differentials allow zeros and poles but not essential singularities.

*Rules out counterexamples.* MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)). arXiv math.AG. Level 4: research.

**Definition.** For a smooth compactification with normal crossings boundary D, logarithmic one-forms are locally generated by regular one-forms and dzᵢ/zᵢ for local equations of D. In weight one, Deligne–Beilinson cohomology compares integral ℤ(1)-cochains with logarithmic forms starting in degree one.

**Problem.** For a smooth complex quasi-projective variety, degree one integral Deligne–Beilinson cohomology of weight one is the group of invertible regular functions.

**How the definition helps.** Among nowhere-zero holomorphic functions f, the logarithmic condition keeps those whose df/f has only logarithmic poles along D, and these are the algebraic units (our own). On the affine line, exp(z) fails because dz has a double pole at infinity (our own). Esnault and Viehweg prove the test by extending such functions meromorphically across the boundary.

**Wikipedia:** [Deligne cohomology](https://en.wikipedia.org/wiki/Deligne_cohomology). It says: “a cohomology theory for algebraic varieties”

**Sources:**

- [Hélène Esnault and Eckart Viehweg, Deligne–Beilinson cohomology, §§2.12–2.13](https://archive.mpim-bonn.mpg.de/2980/1/preprint_1987_2.pdf)

### Odd Deligne groups recover higher Brauer groups

**Remember:** A missing odd Betti group leaves a period quotient.

*True by definition.* MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)). arXiv math.AG. Level 4: research.

**Definition.** Cohomology of K3 type in degree 2p has types (p−1,p+1), (p,p), and (p+1,p−1), with both outer pieces one-dimensional. Its higher analytic Brauer group is the first piece modulo the projection of integral cohomology. The Deligne cone compares integral cochains with complex forms modulo holomorphic degrees at least p.

**Problem.** Suppose a smooth projective complex variety has K3 type in degree 2p and zero integral cohomology in degrees 2p−1 and 2p+1. Its degree 2p+1 integral Deligne cohomology of weight p equals the higher analytic Brauer group in degree 2p.

**How the definition helps.** The cone exact sequence leaves just the degree 2p quotient because the next integral group vanishes (our own). Hodge decomposition removes the two types with first index at least p (our own). Dividing the remaining line by projected periods recovers the analytic Brauer description (our own).

**Paper or page:** [Twists of intermediate Jacobian fibrations](https://arxiv.org/abs/2411.01953v2). It says: “is a Hodge structure of K3 type. Then we have canonical isomorphisms”

**Sources:**

- [Hélène Esnault and Eckart Viehweg, Deligne–Beilinson cohomology, §2](https://archive.mpim-bonn.mpg.de/2980/1/preprint_1987_2.pdf)
- [Yajnaseni Dutta, Dominique Mattei and Evgeny Shinder, Twists of intermediate Jacobian fibrations](https://arxiv.org/abs/2411.01953v2)

### Supported Deligne lifts are unique

**Remember:** Keep the support until the lift is unique.

*Rules out counterexamples.* MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)), 14C25. arXiv math.AG. Level 4: research.

**Definition.** For Z closed in X, cohomology with support in Z uses the homotopy fiber of restriction from X to X ∖ Z. Applying this construction to the weight-p Deligne complex defines supported Deligne cohomology.

**Problem.** Let Z be the support of a pure codimension-p cycle on a smooth projective complex variety. The cycle’s integral and filtered fundamental classes lift together to a unique supported Deligne class in degree 2p and weight p.

**How the definition helps.** Keeping the support kills the degree 2p−1 complex cohomology that measures ambiguity in the lift (our own). This vanishing uses the real codimension bound, and existence uses agreement of the two fundamental classes over ℂ (our own). Without support, a point on an elliptic curve has a whole Jacobian of possible lifts (our own).

**nLab:** [Abel-Jacobi map](https://ncatlab.org/nlab/show/Abel-Jacobi+map). It says: “the refinement to Deligne cohomology”

**Sources:**

- [Hélène Esnault and Eckart Viehweg, Deligne–Beilinson cohomology, §7.1](https://archive.mpim-bonn.mpg.de/2980/1/preprint_1987_2.pdf)

### Weak Hodge cochains recover Deligne cohomology

**Remember:** Forget weights and retain the real and filtered comparison.

*True by definition.* MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)). arXiv math.AG. Level 4: research.

**Definition.** A weak Hodge complex compares real cochains with complex cochains filtered by holomorphic degree. Weak Hodge cohomology takes derived maps from the real line of type (0,0) into this comparison. It forgets the weight filtration.

**Problem.** For a smooth projective complex variety, weak Hodge cohomology of its real Hodge complex agrees with real Deligne cohomology in every degree and twist.

**How the definition helps.** A derived map gives real and filtered cochains together with a cochain witnessing their agreement (our own). These are precisely the three entries of the Deligne cone (our own). The de Rham comparison identifies the complex of forms used here with complex cochains (our own).

**Paper or page:** [Special L-values of geometric motives](https://arxiv.org/abs/1003.1215v3). It says: “Weak Hodge cohomology identifies with Deligne cohomology”

**Sources:**

- [Alexander Beilinson, Notes on absolute Hodge cohomology](https://doi.org/10.1090/conm/055.1/862628)
- [Hélène Esnault and Eckart Viehweg, Deligne–Beilinson cohomology, §2](https://archive.mpim-bonn.mpg.de/2980/1/preprint_1987_2.pdf)
- [Jakob Scholbach, Special L-values of geometric motives](https://arxiv.org/abs/1003.1215v3)

### Weights reject the torus top class

**Remember:** Meeting the Hodge cutoff does not make a class weight zero.

*Rules out counterexamples. Confidence: medium.* MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)). arXiv math.AG. Level 4: research.

**Definition.** Rational absolute Hodge cohomology takes derived maps from the weight-zero rational line into cochains carrying weight and Hodge filtrations. A twist by one lowers each Hodge index by one and the weight by two. Deligne–Beilinson cohomology imposes the Hodge cutoff alone.

**Problem.** For the algebraic torus (ℂ∖{0})², rational absolute Hodge cohomology vanishes in degree two and weight one. Rational Deligne–Beilinson cohomology in that degree and weight has dimension one.

**How the definition helps.** Preserving weights excludes the top class because its twisted weight is two (our own). Its original type (2,2) passes the Deligne cutoff requiring first index at least one (our own). Twisted first cohomology has only type (0,0), so it supplies neither an extension nor a Deligne quotient (our own).

**Paper or page:** [Nori motives (and mixed Hodge modules) with integral coefficients](https://arxiv.org/abs/2407.01462v2). It says: “then we recover the absolute Hodge cohomology groups of Beilinson”

**Sources:**

- [Alexander Beilinson, Notes on absolute Hodge cohomology](https://doi.org/10.1090/conm/055.1/862628)
- [Hélène Esnault and Eckart Viehweg, Deligne–Beilinson cohomology, §2](https://archive.mpim-bonn.mpg.de/2980/1/preprint_1987_2.pdf)
- [Raphaël Ruimy and Swann Tubach, Nori motives (and mixed Hodge modules) with integral coefficients](https://arxiv.org/abs/2407.01462v2)

### Étale cycle maps extend to stacks

**Remember:** A map of étale complexes still acts on an atlas.

*True by definition.* MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)), 19E15, 14D23. arXiv math.AG, math.KT. Level 4: research.

**Definition.** Given an étale atlas U → 𝒳 of a stack, its Čech nerve has the (k + 1)-fold fiber product of U over 𝒳 in degree k. Cohomology of 𝒳 with coefficients in an étale complex is the totalization of that complex over these fiber products (our own description).

**Problem.** For a smooth finite-type Deligne–Mumford stack over ℂ, rational codimension p cycles modulo rational equivalence map to degree 2p Deligne–Beilinson cohomology of weight p. On smooth schemes this gives Bloch’s cycle class map.

**How the definition helps.** A natural map of étale complexes gives compatible maps on all these fiber products, and hence on their totalizations (our own). This replaces constructing classes separately on each stack (our own). The comparison theorems identify the source with rational Chow groups and the target with Deligne–Beilinson cohomology (our own).

**Paper or page:** [Deligne-Beilinson cohomology of the universal K3 surface](https://arxiv.org/abs/2201.02367v1). It says: “If 𝒳 is a smooth scheme, the cycle class map clᴰᴮ agrees with the Deligne-Beilinson cycle class map defined in”

**Sources:**

- [Zhiyuan Li and Xun Zhang, Deligne-Beilinson cohomology of the universal K3 surface](https://arxiv.org/abs/2201.02367v1)

### Witt Frobenius handles field extensions

**Remember:** Witt Frobenius keeps only point counts over degrees divisible by r.

*True by definition.* MSC 14G10 (Zeta functions and related questions in algebraic geometry (e.g., Birch-Swinnerton-Dyer conjecture)), 14G15. arXiv math.AG, math.NT. Level 4: research.

**Definition.** For a variety over a finite field with zeta series Z, the nth ghost coordinate, the coefficient of tⁿ in tZ′/Z, counts points over the degree-n extension. The rth Witt Frobenius makes old ghost coordinate rn the new coordinate n.

**Problem.** For each positive integer r, the rth Witt Frobenius gives the zeta series after extending the base field by degree r.

**How the definition helps.** A degree-n extension of the degree-r field is the degree-rn extension of the original field, so the shifted coordinates are exactly the new point counts (our own explanation). The Witt construction realizes this shift on integral series, where the ghost coordinates determine the series.

**Paper or page:** [A MacDonald formula for zeta functions of varieties over finite fields](https://arxiv.org/abs/1707.03479). It says: “Moreover, the Frobenius operator Frᵣ on W(ℤ) corresponds to base change”

**Sources:**

- [Jonathan Huang, A MacDonald formula for zeta functions of varieties over finite fields](https://arxiv.org/abs/1707.03479)

### Witt multiplication matches variety products

**Remember:** Multiply point counts to multiply zeta functions in the Witt ring.

*True by definition.* MSC 14G10 (Zeta functions and related questions in algebraic geometry (e.g., Birch-Swinnerton-Dyer conjecture)), 14G15. arXiv math.AG, math.NT. Level 4: research.

**Definition.** For a variety over a finite field with zeta series Z, the nth ghost coordinate, the coefficient of tⁿ in tZ′/Z, counts points over the degree-n extension. Witt multiplication of integral series with constant term one multiplies ghost coordinates term by term.

**Problem.** The zeta function of a product of varieties over a finite field is the Witt product of their zeta functions.

**How the definition helps.** A point of a product is a pair of points, so point counts multiply over every extension (our own explanation). Witt multiplication multiplies exactly these ghost coordinates, so it gives the product variety’s zeta series. Constructing this multiplication on integral series takes work, and there the ghost coordinates determine the series.

**Paper or page:** [A MacDonald formula for zeta functions of varieties over finite fields](https://arxiv.org/abs/1707.03479). It says: “For X and Y ∈ Var(𝔽q), the zeta function X ×𝔽q Y is given by the Witt product”

**Sources:**

- [Jonathan Huang, A MacDonald formula for zeta functions of varieties over finite fields](https://arxiv.org/abs/1707.03479)

### A definition by fibres gives each analytic Banach ring a quasi-pro-étale cover that is strictly totally disconnected

**Remember:** Over each geometric point, the map is a profinite set of copies of the point.

*Makes the theorem clean to state or prove.* MSC 14G22 (Rigid analytic geometry), 14F20, 46J05. arXiv math.AG. Level 4: research.

**Definition.** A map A → B of Banach rings (rings complete for a norm) is quasi-pro-étale if the following holds for each map from A to an algebraically closed Banach field C (a field complete for a multiplicative norm). The uniform completion of B ⊗<sub>A</sub> C is isomorphic to Cont(S, C), the ring of continuous functions from some profinite set S to C. The uniform completion replaces the norm by the supremum over the points of the Berkovich spectrum, the space of bounded multiplicative seminorms.

**Problem.** Let A be an analytic Banach ring, which means that no residue field of A has the discrete norm. Then there is a quasi-pro-étale map A → B that is surjective on Berkovich spectra and such that B is strictly totally disconnected: B is uniform, ℳ(B) is a profinite set, and the residue fields of B are algebraically closed and not discrete. If A is strictly totally disconnected, then B ↦ ℳ(B) is an equivalence from quasi-pro-étale A-algebras B that are strictly totally disconnected to profinite sets over ℳ(A).

**How the definition helps.** The definition looks only at the fibres over algebraically closed fields. So a map that changes the spectrum and keeps the residue fields is quasi-pro-étale at once. For a profinite set S with a map to ℳ(A), the proof builds a uniform A-algebra A<sub>S</sub> with ℳ(A<sub>S</sub>) = S and with the same residue fields. Take S that maps onto ℳ(A). Then a limit of finite étale covers makes the residue fields algebraically closed. The work is the construction of A<sub>S</sub>. It uses transfinite induction and splits the spectrum along the sets {\|f\| ≤ r} and {\|f\| ≥ s}.

**Paper or page:** [Berkovich Motives, Lemma 4.4](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Definition 4.3](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Lemma 4.5](https://arxiv.org/abs/2412.03382). It says: “Let A be an analytic Banach ring. Then there is a quasi-pro-étale cover A → B such that B is strictly totally disconnected.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### A functor that commutes with finite products and filtered colimits is an arc-sheaf with nothing more to check

**Remember:** Finite products and filtered colimits in, sheaf out.

*Makes the theorem clean to state or prove.* MSC 14G22 (Rigid analytic geometry), 14F20, 18F20. arXiv math.AG. Level 4: research.

**Definition.** Fix a Banach ring A (a ring complete for a norm); a Banach A-algebra B is strictly totally disconnected if its norm is the supremum over the points of its Berkovich spectrum ℳ(B) (the space of bounded multiplicative seminorms), ℳ(B) is a profinite set, and each residue field is algebraically closed and not discrete. A functor F from these algebras to sets, to abelian groups or to anima (spaces up to homotopy) is finitary if it commutes with finite products and with filtered colimits. That is, F(B<sub>1</sub> × B<sub>2</sub>) = F(B<sub>1</sub>) × F(B<sub>2</sub>), and F of a completed filtered colimit of algebras B<sub>i</sub> is the colimit of the F(B<sub>i</sub>).

**Problem.** A finitary functor F on the strictly totally disconnected Banach A-algebras is a sheaf for the arc-topology, in which a map B → B′ is a cover when ℳ(B′) → ℳ(B) is surjective. It is even a hypercomplete sheaf. If F has values in abelian groups, then the cohomology of F on each strictly totally disconnected B is zero in positive degrees.

**How the definition helps.** On these rings each cover is built from maps that have a section. An arc-cover B → B′ of a strictly totally disconnected ring is a completed filtered colimit of B-algebras B<sub>i</sub> such that each map B → B<sub>i</sub> has a section (Lemma 4.8), and descent along a map with a section is formal. The B<sub>i</sub> are not strictly totally disconnected, so the proof first extends F to all Banach algebras by quasi-pro-étale sheafification, which keeps the two rules (Lemmas 4.4 to 4.7). It also truncates F, so that each descent diagram is a finite limit, which commutes with the filtered colimit. The work is Lemma 4.8 and Lemma 4.9: an open subset of affine space over B that maps onto ℳ(B) contains a section. That step uses the algebraically closed residue fields.

**Paper or page:** [Berkovich Motives, Theorem 4.1](https://arxiv.org/abs/2412.03382). It says: “that commutes with finite products and with filtered colimits. Then F is a hypercomplete arc-sheaf.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### A Huber ring is analytic exactly when every point of its adic spectrum is analytic

**Remember:** There is no point where all the small elements vanish.

*True by definition.* MSC 14G22 (Rigid analytic geometry), 13J99. arXiv math.AG, math.AC. Level 4: research.

**Definition.** A Huber ring A (a topological ring with an open subring whose topology is given by the powers of a finitely generated ideal) is analytic if its topologically nilpotent elements, those whose powers tend to 0, generate the unit ideal. That means 1 = a<sub>1</sub> f<sub>1</sub> + … + a<sub>n</sub> f<sub>n</sub> for some elements a<sub>i</sub> of A and topologically nilpotent elements f<sub>i</sub>. Every Tate ring is analytic, because it has a topologically nilpotent unit.

**Problem.** Let (A, A<sup>+</sup>) be a complete Huber pair. A point x of the adic spectrum Spa(A, A<sup>+</sup>) is called analytic if the kernel of its valuation, the set of f with \|f(x)\| = 0, is not open in A. Then the ring A is analytic if and only if every point of Spa(A, A<sup>+</sup>) is analytic.

**How the definition helps.** The definition is a condition on the ideal I that the topologically nilpotent elements generate. If the kernel at x is open, each topologically nilpotent f has f<sup>n</sup> in the kernel for large n, so \|f(x)\| = 0. If all of them vanish at x, the kernel contains an ideal of definition and is open. So x is analytic exactly when I does not vanish at x. If I = A, then 1 = a<sub>1</sub> f<sub>1</sub> + … + a<sub>n</sub> f<sub>n</sub>, so this holds at every x. If I ≠ A, a maximal ideal over I is open, and the trivial valuation on its residue field is a point with open kernel. These steps are our own, because the text's proof has a slip. The work is part 2: an analytic point has a rational neighbourhood whose ring of functions is Tate, so analytic is the pointwise form of Tate.

**Paper or page:** [Remark 2.2.7 and Proposition 4.3.1](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “Then a point x ∈ X is analytic if and only if x does not lie in the vanishing locus of I.”

**Sources:**

- [P. Scholze and J. Weinstein, Berkeley Lectures on p-adic Geometry, Princeton University Press, 2020](https://doi.org/10.23943/princeton/9780691202082.001.0001)

### A rank-2 point lies between \|T\| = 1 and \|T\| &lt; 1, so these two open sets do not cover the adic disc

**Remember:** Infinitely close to radius 1 from inside, yet below it by no real amount.

*True by definition.* MSC 14G22 (Rigid analytic geometry), 12J25, 54D05. arXiv math.AG, math.NT. Level 4: research.

**Definition.** Let K be a field that is complete for an absolute value with \|a + b\| ≤ max(\|a\|, \|b\|), whose values on nonzero elements are all of ℝ<sub>&gt;0</sub>. Let X = Spa(K⟨T⟩, 𝒪<sub>K</sub>⟨T⟩) be the adic closed unit disc: the space of continuous valuations on the ring K⟨T⟩ of convergent power series that are at most 1 on 𝒪<sub>K</sub>⟨T⟩. Let Γ = ℝ<sub>&gt;0</sub> × γ<sup>ℤ</sup> with the lexicographic order, so that γ is greater than 1 but less than every real number greater than 1. For x in K with \|x\| ≤ 1, r in (0, 1\] and a sign ±, the rank-2 point x<sub>r±</sub> sends f = ∑ a<sub>n</sub> (T − x)<sup>n</sup> to max \|a<sub>n</sub>\| r<sup>n</sup> γ<sup>±n</sup>. The sign + is not allowed for r = 1.

**Problem.** In X, the sets U = {y : \|T(y)\| = 1} and V = ⋃<sub>ε&gt;0</sub> {y : \|T(y)\| ≤ 1 − ε} are open and disjoint, and each real-valued point of X lies in U or in V. But U and V do not cover X. For x in K with \|x\| &lt; 1, the rank-2 point x<sub>1−</sub> lies in neither. The adic disc X is connected.

**How the definition helps.** By the definition, \|T\| = γ<sup>−1</sup> at the point x<sub>1−</sub>, because T = x + (T − x) and \|x\| &lt; 1. This value is less than 1 and greater than each real number 1 − ε, so the point is in neither set. A real-valued point has \|T\| = 1 or \|T\| ≤ 1 − ε for some ε &gt; 0, so it is in U or in V (our own step). The condition on the values of K makes each set {\|T\| ≤ 1 − ε} a rational open set {\|T\| ≤ \|c\| ≠ 0}. It also makes each x<sub>r±</sub> a point of rank 2, because r = \|c\| for some c and so \|(T − x)/c\| = γ<sup>±1</sup> (our own). So the rank-2 points stop this attempt to split the disc. In rigid geometry the same two sets cover all classical points, and a rule on which covers count must exclude them. The work went into the proof that X is connected. The text states this fact and does not prove it.

**Paper or page:** [Example 2.3.7](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “But neither subset contains the rank 2 point x<sub>1−</sub>, where x ∈ K is any element with \|x\| &lt; 1.”

**Sources:**

- [R. Huber, A generalization of formal schemes and rigid analytic varieties, Math. Z. 217 (1994)](https://doi.org/10.1007/BF02571959)
- [J. Tate, Rigid analytic spaces, Invent. Math. 12 (1971)](https://doi.org/10.1007/BF01403307)

### A totally disconnected Banach ring splits along each open and closed splitting of its spectrum

**Remember:** Profinite spectrum plus supremum norm: the ring is cut wherever the space is cut.

*True by definition.* MSC 14G22 (Rigid analytic geometry), 46J05, 13J07. arXiv math.AG. Level 4: research.

**Definition.** Let A be a Banach ring (a ring complete for a norm), and let ℳ(A) be its Berkovich spectrum, the compact Hausdorff space of bounded multiplicative seminorms on A. Each point x gives a residue field K(x), a field complete for a multiplicative norm. The ring A is totally disconnected if it is analytic (no K(x) has the discrete norm), uniform (the norm of each element is the supremum of its norms in the fields K(x)), and ℳ(A) is a profinite set, that is, its open and closed subsets form a basis.

**Problem.** Let A be a totally disconnected Banach ring. Each splitting of ℳ(A) into two open and closed parts comes from a splitting A = A<sub>1</sub> × A<sub>2</sub> of Banach rings, and the norm of A is the maximum of the two norms. For each point x of ℳ(A), the map A → K(x) is surjective.

**How the definition helps.** For every Banach ring, the open and closed subsets of the spectrum correspond to the idempotents of the ring (Theorem 2.18). So any splitting of ℳ(A) splits A, but in general only as a ring. The uniform condition makes the splitting keep the norm, because the norm of a uniform ring is a supremum over points. The profinite condition gives enough splittings: each point x is the intersection of its open and closed neighbourhoods. So A → K(x) is a completed filtered colimit of projections of A onto factors, and these are surjective. The work is Theorem 2.18. Its proof glues idempotents along the pieces {\|f\| ≤ r} and {\|f\| ≥ r} of the spectrum.

**Paper or page:** [Berkovich Motives, Definition 3.10](https://arxiv.org/abs/2412.03382). It says: “any disconnection of ℳ(A) yields a decomposition A = A<sub>1</sub> × A<sub>2</sub> of Banach rings. This is necessarily an isometry, as A is uniform.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### A unit of norm 1/2 makes every residue field nondiscrete, so every Banach ring has an analytic arc-cover

**Remember:** Adjoin a unit T of size one half and every point becomes nondiscrete.

*True by definition.* MSC 14G22 (Rigid analytic geometry), 46J05, 18F10. arXiv math.AG. Level 4: research.

**Definition.** A Banach ring A is analytic if, for every point x of its Berkovich spectrum ℳ(A), the residue field K(x) is not discrete. The points of ℳ(A) are the multiplicative seminorms on A that are bounded by the norm of A. The field K(x) is the complete field with a multiplicative norm that the point x defines. It is not discrete when some element π of K(x) has 0 &lt; \|π\| &lt; 1.

**Problem.** Every nonzero Banach ring A has an arc-cover by an analytic Banach ring B. Here B is the completion of the ring A\[T, T<sup>−1</sup>\] with the norm for which \|T\| = 1/2 and \|T<sup>−1</sup>\| = 2. An arc-cover is a map A → B for which the map ℳ(B) → ℳ(A) is surjective.

**How the definition helps.** The definition is a test at each point, and one element passes the test at all points at once. At every point x of ℳ(B) we have ‖T‖<sub>x</sub> ≤ 1/2 and ‖T<sup>−1</sup>‖<sub>x</sub> ≤ 2, and the product of the two is ‖1‖<sub>x</sub> = 1. So ‖T‖<sub>x</sub> = 1/2 (our own step). Every residue field of B then has an element of norm strictly between 0 and 1, and B is analytic. The paper states the arc-cover property without proof. It holds because each point x of ℳ(A) extends to B: send T to an element of norm 1/2 in a larger complete field, for example with the Gauss norm ∑ a<sub>i</sub> T<sup>i</sup> ↦ max ‖a<sub>i</sub>‖<sub>x</sub> 2<sup>−i</sup> when x is nonarchimedean (our own check). So a statement that descends along arc-covers may assume such a unit T. The work moves to descent: one must prove that the invariants of interest can be recovered from an arc-cover.

**Paper or page:** [Berkovich Motives, Example 3.4](https://arxiv.org/abs/2412.03382). It says: “Any nonzero Banach ring A admits an arc-cover by the completion of the free seminormed ring A\[T<sup>±1</sup>\]<sub>1/2</sub>”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)
- [K. S. Kedlaya and R. Liu, Relative p-adic Hodge theory: Foundations, Astérisque 371 (2015)](https://doi.org/10.24033/ast.957)

### Affinoid fields turn the points of an adic spectrum into maps to fields, as for Spec

**Remember:** A point of Spa is a field together with a chosen ring of integers.

*Makes the theorem clean to state or prove.* MSC 14G22 (Rigid analytic geometry), 13A18, 12J25. arXiv math.AG, math.NT. Level 4: research.

**Definition.** An affinoid field is a pair (K, K<sup>+</sup>). Here K is a field that is either discrete or nonarchimedean; nonarchimedean means complete, not discrete, and with a topology given by a real-valued norm with \|a + b\| ≤ max(\|a\|, \|b\|). And K<sup>+</sup> is a valuation ring of K, that is a subring that contains f or f<sup>−1</sup> for each nonzero f, which is open and bounded in K.

**Problem.** Let (A, A<sup>+</sup>) be a Huber pair: a topological ring of the kind used in adic geometry with a subring of integral elements. The points of the adic spectrum Spa(A, A<sup>+</sup>) are in bijection with the continuous maps A → K that send A<sup>+</sup> into K<sup>+</sup>, where (K, K<sup>+</sup>) is an affinoid field and the subfield generated by the image of A is dense in K. Two such maps count as one when an isomorphism of the targets carries one to the other.

**How the definition helps.** A point of Spec A is a map from A to a field that the image generates. The definition adds the two things that a continuous valuation needs: a topology on K, and the ring K<sup>+</sup> of elements of size at most 1. Given a map, the value of a is the class of its image in K<sup>×</sup> modulo the units of K<sup>+</sup>, or 0. Given a point x, the field K is the residue field at x, completed when x is analytic, and K<sup>+</sup> is its ring of elements of value at most 1. The text notes that the definition makes crucial use of the second part of the pair. The work went into showing that the completed residue field at an analytic point is a nonarchimedean field. This needs a real-valued valuation that x gives.

**Paper or page:** [Proposition 4.2.5](https://doi.org/10.23943/princeton/9780691202082.001.0001), [Definition 4.2.4](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “Points of Spa(A, A<sup>+</sup>) are in bijection with maps (A, A<sup>+</sup>) → (K, K<sup>+</sup>) to affinoid fields such that the subfield of K generated by the image of A → K is dense.”

**Sources:**

- [R. Huber, Étale Cohomology of Rigid Analytic Varieties and Adic Spaces, Aspects of Mathematics E30, Vieweg, 1996](https://doi.org/10.1007/978-3-663-09991-8)

### Analytic points have Tate neighbourhoods because a small function is a unit near them

**Remember:** Analytic means that some function with powers tending to 0 does not vanish at the point.

*Makes the theorem clean to state or prove.* MSC 14G22 (Rigid analytic geometry), 13J07, 13A18. arXiv math.AG, math.NT. Level 4: research.

**Definition.** Let (A, A<sup>+</sup>) be a Huber pair: A is a topological ring with an open subring A<sub>0</sub> whose topology is given by the powers of a finitely generated ideal I, and A<sup>+</sup> is an open, integrally closed subring of elements whose powers stay bounded. A point x of the adic spectrum Spa(A, A<sup>+</sup>) is a continuous valuation on A that is at most 1 on A<sup>+</sup>. The point x is non-analytic if the set of a in A with \|a(x)\| = 0 is open in A. Otherwise x is analytic.

**Problem.** Let (A, A<sup>+</sup>) be a complete Huber pair. A point x of Spa(A, A<sup>+</sup>) is analytic if and only if x has a rational neighbourhood U whose ring of functions 𝒪<sub>X</sub>(U) is Tate, which means that it contains a unit whose powers tend to 0. All points are analytic if and only if the elements of A whose powers tend to 0 generate the unit ideal.

**How the definition helps.** The pointwise definition makes sense on every Huber pair, not only on Tate rings, which contain a unit whose powers tend to 0. So one can state that it agrees with the definition by Tate neighbourhoods, which the text then uses for any pre-adic space. If the set of zeros of x is not open, it does not contain I, so some f in I has \|f(x)\| ≠ 0. The powers of f tend to 0. Choose n so that \|g(x)\| ≤ \|f(x)\| for all g in I<sup>n</sup>, and let g<sub>1</sub>, …, g<sub>k</sub> generate I<sup>n</sup>. The set U of points y with \|g<sub>i</sub>(y)\| ≤ \|f(y)\| ≠ 0 for all i is a rational neighbourhood of x. The function f vanishes nowhere on U, so it is a unit there, and its powers still tend to 0. Conversely, a continuous valuation with an open set of zeros gives value 0 to a high power of each such unit, which is impossible. The work went into the theorem that a rational set U is the adic spectrum of a complete ring 𝒪<sub>X</sub>(U), in which a function that vanishes nowhere is a unit.

**Paper or page:** [Proposition 4.3.1](https://doi.org/10.23943/princeton/9780691202082.001.0001), [Definition 4.2.1](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “A point x ∈ Spa(A, A<sup>+</sup>) is analytic if and only if there is a rational neighborhood U ⊂ Spa(A, A<sup>+</sup>) of x such that 𝒪<sub>X</sub>(U) is Tate.”

**Sources:**

- [R. Huber, A generalization of formal schemes and rigid analytic varieties, Math. Z. 217 (1994)](https://doi.org/10.1007/BF02571959)

### Arc-covers are stable under base change because the spectrum of a pushout maps onto the fibre product

**Remember:** A cover is a finite family whose spectra fill the spectrum below.

*True by definition.* MSC 14G22 (Rigid analytic geometry), 46J05, 18F20. arXiv math.AG. Level 4: research.

**Definition.** A Banach ring is a ring that is complete for a norm, and its Berkovich spectrum ℳ(A) is the compact Hausdorff space of multiplicative seminorms on A that are bounded by the norm. A point of ℳ(A) is the same as a map from A to a Banach field (a field complete for a multiplicative norm) whose image generates a dense subfield. A family of maps of Banach rings A → B<sub>i</sub> is an arc-cover if, for some finite set of the indices i, the spectra ℳ(B<sub>i</sub>) together map onto ℳ(A).

**Problem.** Arc-covers are stable under base change: if A → B is an arc-cover and A → C is any map of Banach rings, then C → B ⊗<sub>A</sub> C is an arc-cover, where B ⊗<sub>A</sub> C is the completed pushout. So the opposite of the category of Banach rings (of size below a fixed cardinal), with arc-covers, is a site in which every object is quasi-compact and quasi-separated.

**How the definition helps.** The definition asks only for a surjective map of compact Hausdorff spaces. So base change needs one fact about spectra: the map ℳ(B ⊗<sub>A</sub> C) → ℳ(B) ×<sub>ℳ(A)</sub> ℳ(C) is surjective (Proposition 3.2). Then a point of ℳ(C) maps to ℳ(A), lifts to ℳ(B) because A → B is a cover, and the pair lifts to ℳ(B ⊗<sub>A</sub> C) (our own two-line step; the paper's proof says "Clear"). The finite set of indices makes every object quasi-compact (our own). The work is Proposition 3.2. Its proof reduces to a pushout of three Banach fields and shows that 1 keeps norm 1 there, so the pushout is not zero.

**Paper or page:** [Berkovich Motives, Proposition 3.3](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Definition 3.1](https://arxiv.org/abs/2412.03382). It says: “The opposite of the category of Banach rings, endowed with the notion of arc-covers, forms a site where all objects are quasicompact and quasiseparated.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)
- [V. G. Berkovich, Spectral Theory and Analytic Geometry over Non-Archimedean Fields, Mathematical Surveys and Monographs 33, American Mathematical Society, 1990](https://doi.org/10.1090/surv/033)

### Complete Huber pairs from schemes, noetherian formal schemes and rigid spaces are sheafy

**Remember:** Glue only what is a sheaf; noetherian conditions give a sheaf.

*Makes the theorem clean to state or prove.* MSC 14G22 (Rigid analytic geometry), 14F06, 13E05. arXiv math.AG. Level 4: research.

**Definition.** Let (A, A<sup>+</sup>) be a Huber pair and X = Spa(A, A<sup>+</sup>) its adic spectrum, the space of continuous valuations on A that are at most 1 on A<sup>+</sup>. The structure presheaf 𝒪<sub>X</sub> gives each rational subset U of X a complete topological ring 𝒪<sub>X</sub>(U) of functions on U, and gives each open set the inverse limit over the rational subsets in it. The pair (A, A<sup>+</sup>) is sheafy if 𝒪<sub>X</sub> is a sheaf of topological rings: sections on the sets of an open cover that agree on the overlaps glue to exactly one section, and the topology on the sections is the one that the cover induces.

**Problem.** A complete Huber pair (A, A<sup>+</sup>) is sheafy in each of three cases. First, A is discrete. Second, A is finitely generated over a noetherian ring of definition. Third, A is a Tate ring that is strongly noetherian: the rings A⟨T<sub>1</sub>, …, T<sub>n</sub>⟩ of power series with coefficients that tend to 0 are noetherian for all n ≥ 0. The cases cover schemes, noetherian formal schemes and rigid spaces.

**How the definition helps.** The word sheafy lets the theorem say exactly what gluing needs. Not every Huber pair is sheafy: the text names examples of Rost, at the end of section 1 of Huber's paper, and points to further examples of Buzzard and Verberkmoes and of Mihara. Spaces of the form Spa(A, A<sup>+</sup>) can be glued only when their structure presheaves are sheaves, so adic spaces are built from sheafy pairs. The work is Huber's proof that the pairs in the three cases are sheafy. The field ℂ<sub>p</sub> falls under the third case but not the second: ℂ<sub>p</sub>⟨T<sub>1</sub>, …, T<sub>n</sub>⟩ is noetherian, but the ring of integers of ℂ<sub>p</sub> is not (Example 3.1.9 of the same text).

**Paper or page:** [Theorem 3.1.8, Remark 3.1.10 and Definition 3.1.11](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “There are examples due to Rost (see \[Hub94\], end of §1) where 𝒪<sub>X</sub> is not a sheaf.”

**Sources:**

- [R. Huber, A generalization of formal schemes and rigid analytic varieties, Math. Z. 217 (1994)](https://doi.org/10.1007/BF02571959)
- [K. Buzzard and A. Verberkmoes, Stably uniform affinoids are sheafy, J. reine angew. Math. 740 (2018)](https://doi.org/10.1515/crelle-2015-0089)

### Dualizable solid modules are perfect complexes, so vector bundles glue

**Remember:** Dualizability is formal, so it glues whenever the module categories glue.

*True by definition. Confidence: medium.* MSC 14G22 (Rigid analytic geometry), 14F06, 46S10. arXiv math.AG, math.NT. Level 4: research.

**Definition.** A solid module M is dualizable if some solid module N admits maps 𝟙 → M ⊗ N and N ⊗ M → 𝟙. Inserting the first map and applying the second must give the identity on both M and N, in their respective triangle identities.

**Problem.** For every Huber pair (A, A⁺), the dualizable solid modules are exactly the perfect complexes over A. So perfect complexes and vector bundles glue on adic spaces, which recovers and slightly generalizes the gluing results of Kedlaya and Liu.

**How the definition helps.** The dual and the two structure maps glue by descent for solid modules. The triangle identities can be checked locally (our own argument). Theorem 14.9 identifies dualizable objects with perfect complexes, and Remark 14.10 gives the vector bundle case.

**nLab:** [solid module](https://ncatlab.org/nlab/show/solid+module). It says: “Using the notion of adic spaces, we can glue together solid modules”

**Sources:**

- [Peter Scholze, Lectures on Analytic Geometry (all results joint with Dustin Clausen), lecture notes, University of Bonn (2019–2020)](https://www.math.uni-bonn.de/people/scholze/Analytic.pdf)

### Each analytic point has exactly one rank-1 generization, which gives the map to the Berkovich space

**Remember:** Drop the infinitesimal part of every value and keep the real part.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14G22 (Rigid analytic geometry), 14G45, 13A18. arXiv math.AG, math.NT. Level 4: research.

**Definition.** Let x be an analytic point of an adic spectrum Spa(A, A<sup>+</sup>), with value group Γ. Analytic means that some f in A whose powers tend to 0 has γ = \|f(x)\| ≠ 0. Exactly one order-preserving homomorphism from Γ to the positive real numbers ℝ<sub>&gt;0</sub> sends γ to 1/2. The rank-1 generization x̃ of x is the valuation a ↦ \|a(x)\| followed by this homomorphism. It is a continuous valuation with real values.

**Problem.** The point x̃ is a generization of x, which means that the closure of x̃ contains x. It is the largest generization of x, and the only one of rank 1. Let X = Spa(R, R<sup>+</sup>) be an affinoid perfectoid space, which is an adic spectrum of a special kind, and fix a unit ϖ of R whose powers tend to 0. Its Berkovich space is the space of bounded multiplicative real-valued seminorms on R with \|ϖ\| = 1/2. The map that sends x to x̃, made with f = ϖ, is continuous from X onto this Berkovich space. The Berkovich space is compact and Hausdorff, and it is the largest Hausdorff quotient of X.

**How the definition helps.** The rank-1 generization lets one state how an adic spectrum maps onto a Berkovich space, point by point. The powers of f tend to 0 and x is continuous, so the powers γ<sup>n</sup> fall below every element of Γ. This is the only condition in the lemma that gives the homomorphism to ℝ<sub>&gt;0</sub>, so the definition applies to every analytic point. The kernel of the homomorphism is the largest convex subgroup other than Γ: the elements that are infinitely close to 1. The generizations of x come from the convex subgroups other than Γ, so x̃ is the largest one, and no other has rank 1 (our own step from the cited proposition). The work went into Huber's proposition on generizations, into the lemma, which the text leaves as an exercise, and into Scholze's proof of the statement on the Berkovich space in his paper on diamonds.

**Paper or page:** [Proposition 4.2.5](https://doi.org/10.23943/princeton/9780691202082.001.0001), [Lemma 4.2.2](https://doi.org/10.23943/princeton/9780691202082.001.0001), [Étale cohomology of diamonds, Proposition 13.9](https://arxiv.org/abs/1709.07343). It says: “the maximal generalization corresponds to the rank-1-valuation x̃ introduced above”

**Sources:**

- [P. Scholze, Étale cohomology of diamonds, arXiv:1709.07343](https://arxiv.org/abs/1709.07343)
- [V. G. Berkovich, Spectral Theory and Analytic Geometry over Non-Archimedean Fields, Mathematical Surveys and Monographs 33, American Mathematical Society, 1990](https://doi.org/10.1090/surv/033)

### Finitary arc-sheaves are closed under all colimits because they are functors with two rules

**Remember:** Test filtered colimits only where every cover nearly splits.

*True by definition.* MSC 14G22 (Rigid analytic geometry), 14F20, 18F20. arXiv math.AG. Level 4: research.

**Definition.** Let X be a small arc-stack, a sheaf of anima (spaces up to homotopy) on Banach rings for the arc-topology, whose covers are the maps that are surjective on Berkovich spectra, and let D(X<sub>arc</sub>, ℤ) be the ∞-category of arc-hypersheaves over X with values in complexes of abelian groups. An object M of D(X<sub>arc</sub>, ℤ) is finitary if its restriction to strictly totally disconnected Banach rings over X commutes with filtered colimits; these are the Banach rings with supremum norm, profinite spectrum and algebraically closed, non-discrete residue fields. The finitary objects form the full subcategory D<sub>fin</sub>(X, ℤ).

**Problem.** The category D<sub>fin</sub>(X, ℤ) is equivalent to the category of functors from strictly totally disconnected Banach rings over X to D(ℤ) that commute with finite products and with filtered colimits. So D<sub>fin</sub>(X, ℤ) is closed under all colimits and under truncations in D(X<sub>arc</sub>, ℤ), and it is left-complete: each object is the limit of its truncations.

**How the definition helps.** A functor on strictly totally disconnected Banach rings that commutes with finite products and filtered colimits is already an arc-sheaf (Theorem 4.1). So a finitary sheaf is such a functor and nothing more. Colimits and truncations of these functors are taken value by value, and they keep the two rules (our own step; the paper says "immediate"). The work is Theorem 4.1. The test uses only strictly totally disconnected rings for a reason: on all Banach rings, limits of truncations may not converge fast enough for unbounded complexes (Remark 4.11).

**Paper or page:** [Berkovich Motives, Proposition 4.13](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Proposition 4.12](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Definition 4.10](https://arxiv.org/abs/2412.03382). It says: “The subcategory D<sub>fin</sub>(X, ℤ) ⊂ D(X<sub>arc</sub>, ℤ) is stable under all colimits, truncations, and is left-complete.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### Finitary sheaves satisfy excision for an open immersion of arc-stacks

**Remember:** On a profinite spectrum an open set is a union of open and closed pieces.

*Makes the theorem clean to state or prove.* MSC 14G22 (Rigid analytic geometry), 14F20. arXiv math.AG. Level 4: research.

**Definition.** A small arc-stack is a sheaf of spaces on Banach rings (rings complete for a norm) for the arc-topology, in which the covers are the maps that are surjective on Berkovich spectra. Each Banach ring A gives such a sheaf ℳ<sub>arc</sub>(A). A map j: U → X of small arc-stacks is an open immersion if, for each map ℳ<sub>arc</sub>(A) → X, the fibre product U ×<sub>X</sub> ℳ<sub>arc</sub>(A) is the subsheaf of ℳ<sub>arc</sub>(A) that comes from an open subset of the Berkovich spectrum ℳ(A), the compact Hausdorff space of bounded multiplicative seminorms on A.

**Problem.** Let j: U → X be an open immersion of small arc-stacks. Let i: Z → X be the closed complement, whose points over a Banach ring A are the points of X that do not meet U. Let M be a finitary arc-sheaf on X, that is, an object of D(X<sub>arc</sub>, ℤ) that commutes with filtered colimits of strictly totally disconnected Banach rings. Then the triangle j<sub>!</sub> j<sup>\*</sup> M → M → i<sub>\*</sub> i<sup>\*</sup> M is exact, where j<sub>!</sub> is the left adjoint of j<sup>\*</sup>.

**How the definition helps.** The definition is tested after pullback to each Banach ring, and the terms of the triangle satisfy descent. So the proof may take X = ℳ<sub>arc</sub>(A) with A strictly totally disconnected. Then ℳ(A) is profinite, and the open set U is an increasing union of subsets U<sub>k</sub> that are open and closed. For each U<sub>k</sub> the triangle comes from a splitting of the space into two open and closed parts. A finitary sheaf commutes with the filtered colimit over k, and this gives the triangle for U. The work is in two earlier results: strictly totally disconnected Banach rings form a basis (Corollary 3.12), and open immersions are finitary maps, so that j<sub>!</sub> keeps finitary sheaves (Lemma 4.23 and Proposition 4.24).

**Paper or page:** [Berkovich Motives, Proposition 4.25](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Definition 4.21](https://arxiv.org/abs/2412.03382). It says: “Then the triangle j<sub>!</sub> j<sup>\*</sup> M → M → i<sub>\*</sub> i<sup>\*</sup> M is exact for all M ∈ D<sub>fin</sub>(X, ℤ).”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### On a sheafy analytic affinoid adic space, vector bundles are finite projective modules

**Remember:** Locally free on Spa(A, A<sup>+</sup>) means projective over A.

*Makes the theorem clean to state or prove.* MSC 14G22 (Rigid analytic geometry), 13C10, 14F06. arXiv math.AG. Level 4: research.

**Definition.** Let X be an adic space with its sheaf of rings 𝒪<sub>X</sub>. A vector bundle on X is a sheaf of 𝒪<sub>X</sub>-modules that is locally finite free: each point of X has an open neighbourhood U on which the sheaf is isomorphic to a direct sum of n copies of the restriction of 𝒪<sub>X</sub> to U, for some n ≥ 0. A finite projective module over a ring A is a direct summand of a free module A<sup>n</sup>.

**Problem.** Let (A, A<sup>+</sup>) be a complete Huber pair that is sheafy (its structure presheaf is a sheaf) and analytic (the topologically nilpotent elements of A generate the unit ideal). Let X = Spa(A, A<sup>+</sup>). Then the functor that sends a finite projective A-module M to the sheaf M ⊗ 𝒪<sub>X</sub>, with the tensor product over A, is an equivalence from finite projective A-modules to vector bundles on X.

**How the definition helps.** The definition is local on X, as for schemes, and asks nothing of the ring A. The theorem says that on an affinoid space this local notion is plain algebra over A. The work is a gluing theorem of Kedlaya and Liu. The proof reduces each cover to simple covers, such as the cover of X by {\|f\| ≤ 1} and {\|f\| ≥ 1}. Then it glues modules as Beauville and Laszlo did for a ring and its completion along one element. That gluing does not follow from flat descent, because the completion map need not be flat for a ring that is not noetherian. The text does not say complete. We add it (our own), because for ℚ with the p-adic topology the functor is not full: global sections of 𝒪<sub>X</sub> give ℚ<sub>p</sub>, not ℚ.

**Paper or page:** [Theorem 5.2.8](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “The functor from finite projective A-modules to locally finite free 𝒪<sub>X</sub>-modules is an equivalence.”

**Sources:**

- [K. S. Kedlaya and R. Liu, Relative p-adic Hodge theory: Foundations, Astérisque 371 (2015)](https://doi.org/10.24033/ast.957)
- [P. Scholze and J. Weinstein, Berkeley Lectures on p-adic Geometry, Princeton University Press, 2020](https://doi.org/10.23943/princeton/9780691202082.001.0001)

### Over ℂ, sheaves for the arc-topology are sheaves on compact Hausdorff spaces

**Remember:** Over ℂ a Banach algebra counts only through its compact space of characters.

*True by definition.* MSC 14G22 (Rigid analytic geometry), 46J10, 18F10. arXiv math.AG, math.FA. Level 4: research.

**Definition.** A Banach ℂ-algebra is a complex algebra that is complete for a norm. Its Berkovich spectrum ℳ(A) is the compact Hausdorff space of bounded multiplicative seminorms on A. The arc-site of Banach ℂ-algebras is the opposite of the category of Banach ℂ-algebras, with arc-covers as covers: a family A → B<sub>i</sub> is an arc-cover if finitely many of the spaces ℳ(B<sub>i</sub>) together map onto ℳ(A).

**Problem.** The arc-site of Banach ℂ-algebras has the same category of sheaves as the site of compact Hausdorff spaces, in which a cover is a finite family of maps that are jointly surjective. This is the site that defines condensed sets. Also, for a Banach ℂ-algebra A, the finitary arc-sheaves over A are the sheaves on the space ℳ(A): the category D<sub>fin</sub>(ℳ<sub>arc</sub>(A), ℤ) is the left-completed derived category of sheaves of abelian groups on ℳ(A).

**How the definition helps.** An arc-cover is defined by a surjective map of compact Hausdorff spaces, so A ↦ ℳ(A) sends covers to covers. Let B = Cont(ℳ(A), ℂ) be the ring of continuous functions. The map A → B is an arc-cover, and the uniform completion of B ⊗<sub>A</sub> B is B again (Example 3.8). So A and B give the same arc-sheaf, and each Banach ℂ-algebra can be replaced by a ring of continuous functions on a compact Hausdorff space. The paper calls the theorem immediate from this example. The work is the example, which rests on the Gelfand–Mazur theorem: each residue field is ℂ (our own remark). The second statement reduces by descent to profinite ℳ(A).

**Wikipedia:** [Condensed mathematics](https://en.wikipedia.org/wiki/Condensed_mathematics). It says: “A condensed set is a sheaf of sets on the site of profinite sets, with the Grothendieck topology given by finite, jointly surjective collections of maps.”

**Paper or page:** [Berkovich Motives, Proposition 3.9](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Theorem 4.14](https://arxiv.org/abs/2412.03382). It says: “The arc-site on Banach ℂ-algebras is Morita equivalent to the site of compact Hausdorff spaces, with finite collections of jointly surjective maps as covers.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### Proper means quasi-compact and quasi-separated, and base change for such maps is formal

**Remember:** Spectra are already compact Hausdorff, so proper only has to mean finite in size.

*True by definition.* MSC 14G22 (Rigid analytic geometry), 14F20. arXiv math.AG. Level 4: research.

**Definition.** A small arc-stack is a sheaf of anima (spaces up to homotopy) on Banach rings for the arc-topology, whose covers are the maps that are surjective on Berkovich spectra. A map f: Y → X of small arc-stacks is proper if it is 0-truncated (its fibres are sheaves of sets), quasi-compact and quasi-separated. Here quasi-compact means that the pullback of Y to the sheaf of each Banach ring is covered by the sheaves of finitely many Banach rings, and quasi-separated means that the diagonal of f is quasi-compact.

**Problem.** Let f: Y → X be a proper map of small arc-sheaves with finite cohomological dimension, which means that the cohomological dimensions of its fibres are bounded. Then the pushforward f<sub>\*</sub> sends finitary arc-sheaves on Y (those that commute with filtered colimits of strictly totally disconnected Banach rings) to finitary arc-sheaves on X, and on finitary sheaves f<sub>\*</sub> commutes with every base change X′ → X.

**How the definition helps.** For schemes, proper base change in étale cohomology is a hard theorem. Here base change for f<sub>\*</sub> on all arc-sheaves is formal: each Banach ring over X is an object of the site of X, so the value of f<sub>\*</sub>M on it is the value of M on the pullback of Y (our own reading of the paper's remark that everything is a slice). The content is that f<sub>\*</sub>M is finitary. Quasi-compact and quasi-separated are what the proof needs: Y is resolved by sheaves of Banach rings, and a bounded-below finitary sheaf extends to all uniform Banach rings and still commutes with filtered colimits (Lemma 4.7). That lemma carries the work. Finite cohomological dimension lets the proof pass from bounded-below complexes to all complexes. No closedness is asked, because Berkovich spectra are already compact Hausdorff (our own remark). The projection formula can still fail for proper maps (Example 4.26).

**Paper or page:** [Berkovich Motives, Definition 4.19](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Theorem 4.20](https://arxiv.org/abs/2412.03382). It says: “A 0-truncated map f : Y → X of small arc-stacks is proper if it is qcqs.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### Sheaves on Banach rings replace a category of Berkovich spaces, and a size bound makes them a category

**Remember:** A space is what it does to Banach rings; small means built from a set of them.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14G22 (Rigid analytic geometry), 18F20, 14A20. arXiv math.AG. Level 4: research.

**Definition.** An arc-sheaf is a functor from Banach rings (rings complete for a norm) to sets that satisfies the sheaf condition for arc-covers, the families A → B<sub>i</sub> for which finitely many of the Berkovich spectra ℳ(B<sub>i</sub>), the spaces of bounded multiplicative seminorms, together map onto ℳ(A); an arc-stack is the same with values in anima (spaces up to homotopy), which include groupoids. Each Banach ring A gives the arc-sheaf ℳ<sub>arc</sub>(A), the arc-sheafification of B ↦ Hom(A, B). An arc-sheaf or arc-stack is small if it is a colimit of the ℳ<sub>arc</sub>(A) over a diagram indexed by a set.

**Problem.** For each uncountable regular cardinal κ, the Banach rings with fewer than κ elements form a site with the arc-covers. When κ grows, the pullback functor on arc-sheaves is fully faithful, and its image is the arc-sheaves that commute with κ-filtered colimits. So the small arc-sheaves, the union over all κ, form a category that contains ℳ<sub>arc</sub>(A) for every Banach ring A; they are the arc-sheaves that commute with κ-filtered colimits for some κ.

**How the definition helps.** The definition takes a space to be a sheaf on Banach rings. So no category of Berkovich spaces has to be built by gluing, and a construction on Banach rings that satisfies descent for arc-covers extends to every small arc-stack (our own summary of how the paper uses the definition). The size bound is needed because all Banach rings do not form a set. The work is the comparison between two cardinals. The paper says that the arguments of Waterhouse for the fpqc topology adapt, and that they are easier here because arc-covers are easier to produce. The paper does not define the word arc-stack in a numbered statement; it speaks of stacks on Banach rings and of an arc-sheaf of anima (Definition 5.1), and the reading as a sheaf of anima is our own.

**Paper or page:** [Berkovich Motives, Introduction, text after Definition 1.1](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Proposition 3.3](https://arxiv.org/abs/2412.03382). It says: “We will work with the union of these categories over all κ; this is the category of small arc-sheaves, i.e. those that are a small colimit of ℳ<sub>arc</sub>(A)'s.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)
- [W. C. Waterhouse, Basically bounded functors and flat sheaves, Pacific J. Math. 57 (1975), no. 2, 597–610](https://doi.org/10.2140/pjm.1975.57.597)

### Strictly totally disconnected Banach rings form a basis of the arc-topology

**Remember:** A profinite set of geometric points, with the supremum norm.

*Makes the theorem clean to state or prove.* MSC 14G22 (Rigid analytic geometry), 46J05, 14F20. arXiv math.AG. Level 4: research.

**Definition.** Let A be a Banach ring (a ring complete for a norm), let ℳ(A) be its Berkovich spectrum, the compact Hausdorff space of bounded multiplicative seminorms on A, and let K(x) be the residue field at a point x, a field complete for a multiplicative norm. The ring A is strictly totally disconnected if it is uniform (the norm of each element is the supremum of its norms in the fields K(x)), ℳ(A) is a profinite set, and each K(x) is algebraically closed and not discrete. So each K(x) is ℂ or an algebraically closed non-archimedean field.

**Problem.** Every Banach ring has an arc-cover by a strictly totally disconnected Banach ring; here a map A → B is an arc-cover when ℳ(B) → ℳ(A) is surjective. So the strictly totally disconnected Banach rings form a basis of the arc-topology, and an arc-sheaf is determined by its values on them.

**How the definition helps.** The definition lists what a bounded product of algebraically closed fields has. The paper states the corollary without proof; the following assembly is our own. Start with a Banach ring A. Adjoin an invertible T with \|T\| = 1/2, so that no residue field is discrete (Example 3.4). Then map A to the bounded product of the fields C(x), where x runs over ℳ(A) and C(x) is a completed algebraic closure of K(x). Each point of ℳ(A) is hit, so this is an arc-cover (as in Example 3.6, with the fields enlarged). The product is strictly totally disconnected by Proposition 3.11. The work is that proposition: the spectrum of the product is the set of ultrafilters on the index set, and each residue field is an ultraproduct, which is again algebraically closed.

**Paper or page:** [Berkovich Motives, Corollary 3.12](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Definition 1.3](https://arxiv.org/abs/2412.03382). It says: “There is a basis for the arc-topology consisting of strictly totally disconnected Banach rings.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### The left adjoint of pullback keeps finitary sheaves because finitary maps compose

**Remember:** A point defined in the limit, over a base point defined at a finite stage, is defined at a finite stage.

*True by definition.* MSC 14G22 (Rigid analytic geometry), 14F20, 18F20. arXiv math.AG. Level 4: research.

**Definition.** A small arc-stack is a sheaf of anima (spaces up to homotopy) on Banach rings for the arc-topology, whose covers are the maps that are surjective on Berkovich spectra. A map f: Y → X of small arc-stacks is finitary if, for each completed filtered colimit A = colim A<sub>i</sub> of strictly totally disconnected Banach rings (rings with supremum norm, profinite spectrum and algebraically closed, non-discrete residue fields), the square with corners colim Y(A<sub>i</sub>), Y(A), colim X(A<sub>i</sub>) and X(A) is cartesian. In words, a point of Y over A whose image in X comes from some A<sub>i</sub> itself comes from some A<sub>i</sub>, in a unique way up to passing further along the colimit.

**Problem.** Let f: Y → X be a finitary map of small arc-stacks. The pullback f<sup>\*</sup> on derived categories of arc-sheaves of abelian groups has a left adjoint f<sub>♯</sub>, and f<sub>♯</sub> sends finitary sheaves to finitary sheaves. So f<sub>♯</sub>: D<sub>fin</sub>(Y, ℤ) → D<sub>fin</sub>(X, ℤ) is left adjoint to f<sup>\*</sup>. It satisfies the projection formula f<sub>♯</sub>(M ⊗ f<sup>\*</sup> N) ≅ f<sub>♯</sub>M ⊗ N.

**How the definition helps.** For sheaves of spaces, f<sub>♯</sub> sends a sheaf Z over Y to the same Z, now over X through f (our own description). The paper notes that a map Z → Y is finitary exactly when Z is a finitary arc-sheaf over Y. So the image of a finitary sheaf of spaces under f<sub>♯</sub> is the composite Z → Y → X, and a composite of finitary maps is finitary because cartesian squares paste (Lemma 4.23). The paper says that the proposition is this assertion. The work is to show that useful maps are finitary. Each open immersion is finitary, because the norm on a filtered colimit is the infimum of the norms on the terms.

**Paper or page:** [Berkovich Motives, Proposition 4.24](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Definition 4.22](https://arxiv.org/abs/2412.03382). It says: “This is even true unstably, and then it is simply the assertion that a composite of two finitary maps is finitary.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### Valuations of any rank give the adic closed unit disc five types of points

**Remember:** Points, discs, discs of odd radius, vanishing nests of discs, and discs with a side.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14G22 (Rigid analytic geometry), 12J25, 32P05. arXiv math.AG, math.NT. Level 4: research.

**Definition.** Let K be an algebraically closed field that is complete for a nontrivial absolute value with \|a + b\| ≤ max(\|a\|, \|b\|). Let K⟨T⟩ be the ring of power series ∑ a<sub>n</sub> T<sup>n</sup> with a<sub>n</sub> → 0, and 𝒪<sub>K</sub> the ring of a with \|a\| ≤ 1. The adic closed unit disc X = Spa(K⟨T⟩, 𝒪<sub>K</sub>⟨T⟩) is the set of continuous valuations on K⟨T⟩ that are at most 1 on 𝒪<sub>K</sub>⟨T⟩, up to equivalence. A point has type 1 if it is f ↦ \|f(x)\| for some x in K with \|x\| ≤ 1. It has type 2 or 3 if it is f ↦ sup \|f(y)\| over a disc D(x, r) = {y : \|y − x\| ≤ r} with 0 &lt; r ≤ 1, where r is a value of K (type 2) or is not (type 3). It has type 4 if it is the infimum of such sup valuations over a nested family of discs with empty intersection. It has type 5 if it is not equivalent to a real-valued valuation; then it has rank 2.

**Problem.** Every point of X has exactly one of the five types. Suppose that K is also spherically complete, which means that every nested family of discs has a common point, and that its value group is ℝ<sub>&gt;0</sub>. Then only the types 1, 2 and 5 occur. The points of types 1 and 5 are closed, the closure of a point of type 2 adds only points of type 5, and X has Krull dimension 1: its longest chains of points, each in the closure of the one before, have two points.

**How the definition helps.** The definition of X asks for all continuous valuations, with any totally ordered value group. So the list must include points that no real-valued absolute value gives. This is why a fifth type exists and why the classification is a list of valuations. Types 3 and 4 need a radius outside the value group or nested discs with empty intersection, so the two extra conditions remove them. The text gives formulas for the three types of the special case and refers to Wedhorn's notes for the general list. The wording of types 3 and 4 above is our own. The work is the proof that X has no other points, which the text does not give.

**Paper or page:** [Example 2.3.7](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “If K is algebraically closed, is spherically complete, and has valuation group ℝ<sub>&gt;0</sub>, then there are only three classes of points”

**Sources:**

- [R. Huber, A generalization of formal schemes and rigid analytic varieties, Math. Z. 217 (1994)](https://doi.org/10.1007/BF02571959)
- [V. G. Berkovich, Spectral Theory and Analytic Geometry over Non-Archimedean Fields, Mathematical Surveys and Monographs 33, American Mathematical Society, 1990](https://doi.org/10.1090/surv/033)

### Zariski-constructible sheaves give rigid spaces six functors and perverse sheaves

**Remember:** Cut into locally closed analytic strata with finite locally constant stalks.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14G22 (Rigid analytic geometry), 14F20. arXiv math.AG. Level 4: research.

**Definition.** A sheaf of ℤ/n-modules on the étale site of a rigid space is Zariski-constructible if it admits a locally finite Zariski stratification. On every locally closed stratum its restriction must be locally constant with finite stalks.

**Problem.** On rigid spaces over a non-archimedean field of characteristic zero, the six operations keep Zariski-constructible sheaves with coefficients ℤ/n. This needs conditions on the maps, such as properness for pushforward, and it gives a perverse t-structure (Bhatt–Hansen).

**How the definition helps.** One stratification condition defines the coefficient category on every rigid space involved. Bhatt and Hansen prove the preservation results for the applicable morphisms and construct the perverse t-structure (our own summary).

**Paper or page:** [The six functors for Zariski-constructible sheaves in rigid geometry](https://arxiv.org/abs/2101.09759v2). It says: “As an application, we develop a six functor formalism for Zariski-constructible étale sheaves on characteristic zero rigid spaces. Among other things, this implies that characteristic zero rigid spaces support a well-behaved theory of perverse sheaves.”

**Sources:**

- [Bhargav Bhatt, David Hansen, The six functors for Zariski-constructible sheaves in rigid geometry, arXiv:2101.09759v2 (2021)](https://arxiv.org/abs/2101.09759v2)

### Étale maps of arc-stacks are locally disjoint unions of open subsets, so they are cohomologically étale

**Remember:** Finitary with finite fibres: locally a finite stack of open pieces.

*True by definition. Confidence: medium.* MSC 14G22 (Rigid analytic geometry), 14F20, 14F42. arXiv math.AG. Level 4: research.

**Definition.** A map f: Y → X of small arc-stacks is étale if it is finitary and has finite geometric fibres. Finitary means that Y commutes with filtered colimits of strictly totally disconnected Banach rings, relative to X; these are the test rings whose Berkovich spectrum is a profinite set with algebraically closed fields at its points. A geometric fibre is the pullback of Y to a point ℳ<sub>arc</sub>(C) → X, where C is an algebraically closed non-discrete Banach field. An étale map need not be separated: two points of a fibre may collide.

**Problem.** Every étale map f of small arc-stacks is !-able and cohomologically étale for motivic sheaves. So the pushforward with compact support f<sub>!</sub> is defined, and, roughly, the exceptional pullback f<sup>!</sup> agrees with the pullback f<sup>\*</sup>, as it does for an open immersion.

**How the definition helps.** The definition asks only for two conditions that are easy to check, and the proof in the paper is one line: étale locally on the target, an étale map is covered by disjoint unions of open subsets. For an open immersion j the functor j<sub>!</sub> exists and is the left adjoint of j<sup>\*</sup> (Proposition 9.4), so j<sup>!</sup> = j<sup>\*</sup>. Both properties are local on the target, so they pass to every étale map (our own unpacking). The work is in Proposition 9.4, in the general rules that extend the class of !-able maps along local covers, and in the local description itself, which the paper does not prove in detail; one step toward it is that a finitary injection is an open immersion (Lemma 4.23, our own pointer). The paper does not define cohomologically étale. The precise definition is in Scholze's lectures on six-functor formalisms (arXiv:2510.26269), which are not on disk. The gloss f<sup>!</sup> = f<sup>\*</sup> is our own and gives only the main consequence of the definition.

**Paper or page:** [Berkovich Motives, Proposition 9.5](https://arxiv.org/abs/2412.03382). It says: “All étale maps (i.e. finitary maps with finite geometric fibres) are !-able and cohomologically étale.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024), Propositions 9.4 and 9.5](https://arxiv.org/abs/2412.03382)

### Arithmetic restriction selects Galois-finite functions

**Remember:** Finite span under both actions is the condition for arithmetic extension.

*True by definition.* MSC 14G32 (Universal profinite groups (relationship to moduli spaces, projective and moduli towers, Galois theory)), 14F35. arXiv math.NT, math.AG. Level 4: research.

**Definition.** For a topological group H, a representative function is a continuous ℚₚ-valued function whose left translates span a finite-dimensional space. For a Galois action on H, a function is Galois-finite if its Galois translates also span a finite-dimensional space.

**Problem.** Let H be the geometric fundamental group of ℙ¹ ∖ {0,1,∞} over a number field, with Galois acting through a rational tangential base point. A representative function on H extends to a representative function on the arithmetic fundamental group exactly when it is Galois-finite.

**How the definition helps.** Galois acts on H by conjugation inside the arithmetic group, so each Galois translate of a restricted function is the restriction of a two-sided translate. Those translates span a finite-dimensional space, so a restricted function is Galois-finite (our own proof). Conversely, extend a Galois-finite function f to the semidirect product of H with the Galois group by ignoring the Galois coordinate. Each left translate of the extension comes from a translate of a Galois translate of f, and these all lie in one finite-dimensional space (our own proof).

**Paper or page:** [Universality of the Galois action on the fundamental group of ℙ¹ ∖ {0,1,∞}](https://arxiv.org/abs/2109.09301). It says: “is finite-dimensional”

**Sources:**

- [Alexander Petrov, Universality of the Galois action on the fundamental group of ℙ¹ ∖ {0,1,∞}](https://arxiv.org/abs/2109.09301)

### Associators differ by one symmetry

**Remember:** Compose one comparison with the inverse of the other.

*True by definition.* MSC 14G32 (Universal profinite groups (relationship to moduli spaces, projective and moduli towers, Galois theory)). arXiv math.AG, math.NT. Level 4: research.

**Definition.** In the operad description, a normalized associator is an object-fixing isomorphism from completed parenthesized braids to completed parenthesized chord diagrams preserving the prescribed normalized crossing. It must respect all operad compositions and the symmetric group actions.

**Problem.** Over a characteristic-zero field, any two normalized associators differ by exactly one graded Grothendieck–Teichmüller symmetry of scale one. In the operad description, such a symmetry is an object-fixing automorphism of the completed parenthesized chord diagrams that preserves the crossing.

**How the definition helps.** Two isomorphisms with the same source and target differ by exactly one automorphism of the target: compose the second with the inverse of the first (our own explanation). This automorphism preserves the prescribed crossing. Bar-Natan identifies these isomorphisms with solutions of the associator equations and these automorphisms with the scale-one group.

**nLab:** [Drinfeld associator](https://ncatlab.org/nlab/show/Drinfeld+associator). It says: “This acts freely on the set of Drinfeld associators.”

**Sources:**

- [Dror Bar-Natan, On associators and the Grothendieck–Teichmüller group I (1998)](https://www.math.toronto.edu/drorbn/papers/GT1/GT1.pdf)

### Cover cycles give Ihara’s scalar

**Remember:** The boundary kernel has one basis vector, the lifted commutator.

*True by definition.* MSC 14G32 (Universal profinite groups (relationship to moduli spaces, projective and moduli towers, Galois theory)), 14F35. arXiv math.NT, math.AG. Level 4: research.

**Definition.** In the pro-ℓ abelian cover tower of the three-punctured line, the deck generators γ₀ and γ₁ give u = γ₀ − 1 and v = γ₁ − 1. Cycles are the pairs (A,B) over ℤℓ\[\[u,v\]\] with uA + vB = 0. The reduced Gassner cocycle of a Galois element σ is the scalar s with σ(−v,u) = s·(−v,u).

**Problem.** In the basis given by the lifted commutator of the two loops, the reduced Gassner cocycle equals Ihara’s power series. Ihara’s power series is the scalar by which a Galois element multiplies the class of that commutator.

**How the definition helps.** Since u and v are relatively prime, uA + vB = 0 forces (A,B) to be a multiple of (−v,u), so the action is one scalar (our own calculation). Kodani, Morishita and Terashima identify (−v,u) with the lifted loop commutator and compute its scalar as Ihara’s power series.

**Wikipedia:** [Iwasawa algebra](https://en.wikipedia.org/wiki/Iwasawa_algebra). It says: “More precisely, Λ(G) is the inverse limit of the group rings Zₚ(G/H) as H runs through the open normal subgroups of G.”

**Sources:**

- [Yasutaka Ihara, Profinite braid groups, Galois representations and complex multiplications (1986)](https://annals.math.princeton.edu/1986/123-1/p03)
- [Hisatoshi Kodani, Masanori Morishita and Yuji Terashima, Arithmetic Topology in Ihara Theory (2017)](https://ems.press/journals/prims/articles/15057)

### Cyclic coordinates give Ihara’s cocycle

**Remember:** One basis vector turns composition of Galois actions into a cocycle.

*True by definition.* MSC 14G32 (Universal profinite groups (relationship to moduli spaces, projective and moduli towers, Galois theory)). arXiv math.NT, math.AG. Level 4: research.

**Definition.** The commutator module is the abelianized closed commutator subgroup of the pro-ℓ fundamental group of the projective line minus 0, 1 and ∞. It is a module over the completed group ring of the abelianized group, and it contains the commutator c of the loops around 0 and 1. For a Galois element σ, Ihara’s series b(σ) is the element of that ring with σ(c) = b(σ)c.

**Problem.** Let Galois act through the base point given by the tangent from 0 toward 1. Then b(στ) = b(σ)σ(b(τ)) for all Galois elements σ and τ, so Ihara’s series is a cocycle.

**How the definition helps.** The commutator module is free over the completed group ring with basis c, so each b(σ) exists and is unique. Applying σ to τ(c) = b(τ)c changes both the coefficient and the basis vector, giving σ(b(τ))b(σ)c (our own calculation). Comparing with στ(c) = b(στ)c gives the formula (our own calculation). The substantive result is the freeness.

**Wikipedia:** [Iwasawa algebra](https://en.wikipedia.org/wiki/Iwasawa_algebra). It says: “More precisely, Λ(G) is the inverse limit of the group rings Zₚ(G/H) as H runs through the open normal subgroups of G.”

**Sources:**

- [Yasutaka Ihara, Profinite braid groups, Galois representations and complex multiplications (1986)](https://annals.math.princeton.edu/1986/123-1/p03)
- [Hiroaki Nakamura, Arithmetic and Combinatorics in Galois fundamental groups, §0 (2019)](https://www.kurims.kyoto-u.ac.jp/~kyodo/kokyuroku/contents/pdf/2120-09.pdf)
- [Hisatoshi Kodani, Masanori Morishita and Yuji Terashima, Arithmetic Topology in Ihara Theory (2017)](https://ems.press/journals/prims/articles/15057)

### Genus-zero gluing composes symmetries

**Remember:** Compose gluing symmetries as maps, not as pairs of parameters.

*True by definition.* MSC 14G32 (Universal profinite groups (relationship to moduli spaces, projective and moduli towers, Galois theory)). arXiv math.AG, math.NT. Level 4: research.

**Definition.** The profinite genus-zero surface operad is a family of profinite groupoids built from genus-zero surfaces with boundary, with operations that glue surfaces along boundary circles (our own description). An object-fixing endomorphism of it is a continuous functor on each groupoid that acts identically on objects. These functors must preserve identities, permutations and every gluing operation (our own description).

**Problem.** Multiplication in the profinite Grothendieck–Teichmüller group becomes composition of object-fixing endomorphisms of the profinite genus-zero surface operad.

**How the definition helps.** Endomorphisms are maps, and composition of maps is associative, so the multiplication needs no formula. In Drinfeld’s description by pairs satisfying equations, multiplication has a separate formula (our own comparison). Proposition 4.26 identifies the two descriptions.

**Paper or page:** [Lecture Notes on Modular Infinity Operads and Grothendieck-Teichmueller Theory](https://arxiv.org/abs/2210.13640). It says: “There is an isomorphism GT̂ ≅ End₀(Ŝ₀).”

**Sources:**

- [Olivia Borghi and Marcy Robertson, Lecture Notes on Modular Infinity Operads and Grothendieck-Teichmueller Theory](https://arxiv.org/abs/2210.13640)

### Ihara’s series specializes to Jacobi sums

**Remember:** One power series scales the commutator; characters turn it into Jacobi sums.

*Makes the theorem clean to state or prove.* MSC 14G32 (Universal profinite groups (relationship to moduli spaces, projective and moduli towers, Galois theory)), 11L05. arXiv math.NT, math.AG. Level 4: research.

**Definition.** Ihara’s series B(σ) is the scalar by which a Galois element σ multiplies the commutator c of the two standard loops of the three-punctured line. Here c lies in the pro-ℓ commutator module, the abelianized commutator subgroup of the pro-ℓ fundamental group. The series B(σ) lies in ℤℓ\[\[u,v\]\], where the two loops act as 1 + u and 1 + v.

**Problem.** Let ℓ be an odd prime, m a power of ℓ, ζ a primitive mth root of unity, and σ the arithmetic Frobenius at a prime of ℚ(ζ) away from ℓ. If a, b and a + b are nonzero modulo m and a or b is prime to ℓ, then B(σ) at (ζᵃ − 1, ζᵇ − 1) is the corresponding Jacobi sum.

**How the definition helps.** Setting u = ζᵃ − 1 and v = ζᵇ − 1 makes the two loops act by ζᵃ and ζᵇ, so it picks out one character part of the commutator module. That part is a piece of Fermat curve homology, where Weil’s theorem says Frobenius acts by the Jacobi sum (our own summary of Ihara’s argument).

**Wikipedia:** [Iwasawa algebra](https://en.wikipedia.org/wiki/Iwasawa_algebra). It says: “More precisely, Λ(G) is the inverse limit of the group rings Zₚ(G/H) as H runs through the open normal subgroups of G.”

**Sources:**

- [Yasutaka Ihara, Profinite braid groups, Galois representations and complex multiplications (1986)](https://annals.math.princeton.edu/1986/123-1/p03)
- [Hisatoshi Kodani, Masanori Morishita and Yuji Terashima, Arithmetic Topology in Ihara Theory (2017)](https://ems.press/journals/prims/articles/15057)

### Open subgroups admit zero extension

**Remember:** Finite spans under translation and Galois survive extension by zero.

*True by definition.* MSC 14G32 (Universal profinite groups (relationship to moduli spaces, projective and moduli towers, Galois theory)), 14F35. arXiv math.NT, math.AG. Level 4: research.

**Definition.** A representative function on a geometric fundamental group is a continuous ℚₚ-valued function whose translates span a finite-dimensional space. It is Galois-finite if its Galois conjugates also span a finite-dimensional space.

**Problem.** Take a finite unbranched cover of geometrically connected smooth curves over a number field, with compatible rational base points. Every Galois-finite representative function on the cover’s group extends to one on the base curve’s group.

**How the definition helps.** The cover identifies its group with an open subgroup of finite index that Galois preserves, so extension by zero keeps both spans finite (our own proof). Each of the finitely many cosets adds one translated copy of the original span.

**Paper or page:** [Universality of the Galois action on the fundamental group of ℙ¹ ∖ {0,1,∞}](https://arxiv.org/abs/2109.09301). It says: “If (X,x) → (Y,y) is a finite etale cover of K-schemes equipped with base points”

**Sources:**

- [Alexander Petrov, Universality of the Galois action on the fundamental group of ℙ¹ ∖ {0,1,∞}](https://arxiv.org/abs/2109.09301)

### Quadratic terms detect nonzero braiding

**Remember:** The xy coefficient is the hexagon parameter squared over 24.

*Rules out counterexamples.* MSC 14G32 (Universal profinite groups (relationship to moduli spaces, projective and moduli towers, Galois theory)). arXiv math.NT, math.AG. Level 4: research.

**Definition.** Let Φ be a series in the completed free algebra on x and y over an algebraically closed field of characteristic zero. It is group-like if its constant term is one and ΔΦ = Φ ⊗ Φ, for the coproduct Δ that makes x and y primitive. The quadratic coefficient c of Φ is the coefficient of the word xy.

**Problem.** Let Φ be group-like with c ≠ 0, and let Φ satisfy Drinfeld’s pentagon equation. Then Φ satisfies Drinfeld’s two hexagon equations, which express compatibility with exchanging inputs, for a nonzero parameter unique up to sign.

**How the definition helps.** Furusho proves that the pentagon implies both hexagons for a parameter μ with μ² = 24c. So c ≠ 0 gives μ ≠ 0, unique up to sign. Our own example Φ = 1 satisfies the pentagon but allows only μ = 0.

**nLab:** [Drinfeld associator](https://ncatlab.org/nlab/show/Drinfeld+associator). It says: “The set of "0-associators" is what is called the Grothendieck-Teichmueller group.”

**Sources:**

- [Hidekazu Furusho, Pentagon and hexagon equations (2010)](https://annals.math.princeton.edu/wp-content/uploads/annals-v171-n1-p13-p.pdf)

### Bott–Chern forms restore character additivity

**Remember:** Put the failure of additivity into the relations.

*True by definition.* MSC 14G40 (Arithmetic varieties and schemes; Arakelov theory; heights), 19E08. arXiv math.AG, math.NT. Level 4: research.

**Definition.** Arithmetic K₀ is generated by hermitian vector bundles and classes of differential forms. For each exact sequence of hermitian bundles A → B → C, it imposes the relation \[A\] − \[B\] + \[C\] = a(η). Here a(η) is the class of the secondary Bott–Chern form η, which measures how the Chern character forms fail to add (our own).

**Problem.** On a regular projective arithmetic variety, the arithmetic Chern character gives a group homomorphism from arithmetic K₀ to rational arithmetic Chow groups.

**How the definition helps.** The arithmetic Chern character of an exact sequence fails to add by exactly the Bott–Chern form η, which the relation already contains (our own). So the character respects every relation and is a homomorphism (our own).

**Paper or page:** [The arithmetic Grothendieck-Riemann-Roch theorem for general projective morphisms](https://arxiv.org/abs/1211.1783v1). It says: “φ̂(ℱ∗) − φ̂(𝒢∗) + φ̂(ℋ∗) = a(φ̃(τ̄))”

**Sources:**

- [José Ignacio Burgos Gil, Gerard Freixas i Montplet and Razvan Litcanu, The arithmetic Grothendieck-Riemann-Roch theorem for general projective morphisms](https://arxiv.org/abs/1211.1783v1)

### Compatible wavefront bounds permit current products

**Remember:** Products exist when no singular direction meets its opposite.

*Rules out counterexamples.* MSC 14G40 (Arithmetic varieties and schemes; Arakelov theory; heights). arXiv math.AG, math.NT. Level 4: research.

**Definition.** A current is a generalized differential form. A wavefront bound for a current is a closed cone of nonzero covectors, invariant under complex conjugation, that contains each singular direction of the current. Two bounds S and T are compatible if, at each point, no covector in S has its negative in T.

**Problem.** On a regular arithmetic variety, compatible bounds S and T give a product of arithmetic Chow classes with rational coefficients. Its bound is S ∪ T ∪ (S + T), where addition pairs covectors at the same point.

**How the definition helps.** Compatibility rules out opposite singular directions that could cancel, so the product theorem for distributions applies (our own). A point mass has opposite singular directions and has no canonical square (our own). The arithmetic theorem also checks that the product respects the cycle relations (our own).

**Paper or page:** [The arithmetic Grothendieck-Riemann-Roch theorem for general projective morphisms](https://arxiv.org/abs/1211.1783v1). It says: “Moreover, if S ∩ (−S′) = ∅, there is a graded bilinear map”

**Sources:**

- [José Ignacio Burgos Gil, Gerard Freixas i Montplet and Razvan Litcanu, The arithmetic Grothendieck-Riemann-Roch theorem for general projective morphisms](https://arxiv.org/abs/1211.1783v1)

### Currents make proper pushforwards compose

**Remember:** Push a test form back twice to push its current forward twice.

*True by definition.* MSC 14G40 (Arithmetic varieties and schemes; Arakelov theory; heights). arXiv math.AG, math.NT. Level 4: research.

**Definition.** Arithmetic Chow groups with current coefficients pair cycles with currents, generalized differential forms defined by their action on smooth test forms. The direct image of a current T under a proper map f sends a test form ω to T(f\*ω).

**Problem.** For composable proper maps between regular arithmetic varieties, successive direct images of arithmetic Chow classes with current coefficients equal the direct image along the composite.

**How the definition helps.** For a composite g ∘ f, the direct image tests (g ∘ f)\*ω = f\*g\*ω, which is what two successive direct images test (our own). Currents are needed because the direct image of a smooth form can be singular. The arithmetic theorem also checks the cycle relations and controls the singular directions of the result (our own).

**Paper or page:** [The arithmetic Grothendieck-Riemann-Roch theorem for general projective morphisms](https://arxiv.org/abs/1211.1783v1). It says: “Furthermore, the relation (g ∘ f)∗ = g∗ ∘ f∗ is satisfied.”

**Sources:**

- [José Ignacio Burgos Gil, Gerard Freixas i Montplet and Razvan Litcanu, The arithmetic Grothendieck-Riemann-Roch theorem for general projective morphisms](https://arxiv.org/abs/1211.1783v1)

### Deligne classes determine compatible lifts

**Remember:** Curvature carries the cycle’s class; shifting the Green current moves within it.

*Makes the theorem clean to state or prove.* MSC 14G40 (Arithmetic varieties and schemes; Arakelov theory; heights). arXiv math.AG, math.NT. Level 4: research.

**Definition.** An arithmetic cycle (Z,g) of codimension p is a cycle Z with a Green current g, a current for which δ<sub>Z</sub> + ddᶜg is a smooth form. Here δ<sub>Z</sub> is the current that integrates over Z. The curvature of (Z,g) is the smooth form ω = δ<sub>Z</sub> + ddᶜg.

**Problem.** On a regular projective arithmetic variety, take a Chow class and a closed real Deligne form of matching degree. Some arithmetic cycle has this Chow class and this form as its curvature exactly when their Deligne classes agree.

**How the definition helps.** The curvature always has the Deligne class of the cycle Z, so agreement of classes is necessary (our own). Conversely, a closed form in that class differs from ω by some ddᶜη, and replacing g by g + η adds ddᶜη to ω (our own).

**Paper or page:** [The arithmetic Grothendieck-Riemann-Roch theorem for general projective morphisms](https://arxiv.org/abs/1211.1783v1). It says: “CHᵖ(𝒳) ⊕ ZC²ᵖ(p) ⟶ H²ᵖ(C∗(p)) ⟶ 0”

**Sources:**

- [Henri Gillet and Christophe Soulé, Arithmetic intersection theory (1990)](https://www.numdam.org/item/PMIHES_1990__72__93_0/)
- [José Ignacio Burgos Gil, Gerard Freixas i Montplet and Razvan Litcanu, The arithmetic Grothendieck-Riemann-Roch theorem for general projective morphisms](https://arxiv.org/abs/1211.1783v1)

### Exact terms make Green products commute

**Remember:** Swapping the factors changes only terms killed in the Green quotient.

*True by definition.* MSC 14G40 (Arithmetic varieties and schemes; Arakelov theory; heights). arXiv math.AG, math.NT. Level 4: research.

**Definition.** A Green current for a cycle Z of codimension p is a current g with ddᶜg + δ<sub>Z</sub> smooth, where δ<sub>Z</sub> integrates over Z. Its Green term is its class modulo currents ∂u + ∂̄v, with u of bidegree (p−2,p−1) and v of bidegree (p−1,p−2).

**Problem.** For properly intersecting cycles on a smooth projective variety over an arithmetic field, the star product of their Green currents is a Green current for the intersection. Its Green term is the same in either order of the factors.

**How the definition helps.** Swapping the two factors in the star product changes the result only by terms ∂u + ∂̄v, which the quotient discards (our own). On representatives the formula treats the factors unequally, so commutativity holds only in the quotient (our own). The analytic work uses logarithmic representatives to justify integration by parts (our own).

**nLab:** [arithmetic Chow group](https://ncatlab.org/nlab/show/arithmetic+Chow+group). It says: “pairs consisting of a codimension p subvariety of X together with a Green current for it.”

**Sources:**

- [Henri Gillet and Christophe Soulé, Arithmetic intersection theory (1990)](https://www.numdam.org/item/PMIHES_1990__72__93_0/)

### Green products multiply curvatures

**Remember:** The cycle term cancels, leaving the product of the two curvature forms.

*True by definition. Confidence: medium.* MSC 14G40 (Arithmetic varieties and schemes; Arakelov theory; heights). arXiv math.AG. Level 4: research.

**Definition.** A Green current g<sub>Z</sub> for Z has smooth curvature ω<sub>Z</sub> = ddᶜg<sub>Z</sub> + δ<sub>Z</sub>, where δ<sub>Z</sub> denotes integration over Z. For properly intersecting cycles and admissible representatives, the star product is g<sub>Z</sub> ∗ g<sub>W</sub> = g<sub>Z</sub> δ<sub>W</sub> + ω<sub>Z</sub> g<sub>W</sub>.

**Problem.** For properly intersecting cycles on a smooth projective variety over an arithmetic field, the Green star product multiplies their curvature forms.

**How the definition helps.** Applying ddᶜ gives (ω<sub>Z</sub> − δ<sub>Z</sub>)δ<sub>W</sub> + ω<sub>Z</sub>(ω<sub>W</sub> − δ<sub>W</sub>). The mixed terms cancel, and adding δ<sub>Z⋅W</sub> leaves ω<sub>Z</sub>ω<sub>W</sub> (our own calculation). The intersection theorem justifies this computation with logarithmic representatives.

**Paper or page:** [Arithmetic Cycles with Modulus](https://arxiv.org/abs/2501.03408v1). It says: “Assume that the cycles α and β intersect properly.”

**Sources:**

- [Henri Gillet and Christophe Soulé, Arithmetic intersection theory (1990)](https://www.numdam.org/item/PMIHES_1990__72__93_0/)
- [Souvik Goswami and Rahul Gupta, Arithmetic Cycles with Modulus](https://arxiv.org/abs/2501.03408v1)

### Self-dual torsion lifts Grothendieck duality

**Remember:** Choose torsion that obeys the same duality as the complexes.

*Makes the theorem clean to state or prove.* MSC 14G40 (Arithmetic varieties and schemes; Arakelov theory; heights), 58J52. arXiv math.AG. Level 4: research.

**Definition.** An arithmetic complex is a complex of bundles with metrics, together with a differential form or current. A theory of analytic torsion assigns to each metrized projective map a correction for how the direct image of such complexes depends on the metrics. It is self-dual if dualizing, with the relative dualizing twist and the sign on forms, turns each correction into the correction of the dual.

**Problem.** For a metrized projective map between smooth complex varieties, self-dual torsion makes arithmetic duality commute with direct image up to natural isomorphism. On the source one tensors the dual with the relative dualizing complex, which accounts for duality along the fibers.

**How the definition helps.** Self-duality gives the same metric correction on both sides of Grothendieck’s duality isomorphism, so that isomorphism lifts to arithmetic complexes (our own).

**Paper or page:** [Generalized holomorphic analytic torsion](https://arxiv.org/abs/1011.3702v2). It says: “Let T be a self-dual theory of generalized analytic torsion classes.”

**Sources:**

- [J. I. Burgos Gil, G. Freixas i Montplet and R. Litcanu, Generalized holomorphic analytic torsion](https://arxiv.org/abs/1011.3702v2)

### Smooth curvature detects ordinary classes

**Remember:** Ordinary classes are exactly those with smooth curvature.

*Makes the theorem clean to state or prove.* MSC 14G40 (Arithmetic varieties and schemes; Arakelov theory; heights). arXiv math.AG, math.NT. Level 4: research.

**Definition.** The curvature of an arithmetic cycle (Z,g) with current coefficients is ω = ddᶜg + δ<sub>Z</sub>, where δ<sub>Z</sub> integrates over Z; ordinary cycles have smooth curvature. Its singular class is ω modulo smooth forms, which vanishes exactly when the curvature is smooth.

**Problem.** Suppose an arithmetic variety has projective generic fiber, the variety obtained over the base field of fractions. Ordinary arithmetic Chow homology embeds in the version with currents, with image exactly the classes whose curvature vanishes modulo smooth forms.

**How the definition helps.** Ordinary classes have smooth curvature, so they land in the stated image (our own). The comparison theorem proves injectivity and gives every class with smooth curvature an ordinary representative (our own).

**Paper or page:** [Semipurity of tempered Deligne cohomology](https://arxiv.org/abs/1011.3714v1). It says: “denotes the subspace of currents that can be represented by smooth differential forms.”

**Sources:**

- [J. I. Burgos Gil, Semipurity of tempered Deligne cohomology](https://arxiv.org/abs/1011.3714v1)

### Tight triangles multiply Todd classes

**Remember:** Tight triangles carry the cone metric, so no secondary correction appears.

*Rules out counterexamples.* MSC 14G40 (Arithmetic varieties and schemes; Arakelov theory; heights), 14C17. arXiv math.AG, math.NT. Level 4: research.

**Definition.** A metrized distinguished triangle is tight if its third complex carries the metric of the cone of its first arrow, up to a tight isomorphism. A tight isomorphism is one whose hermitian cone is meager, a technical condition that ensures it carries no secondary characteristic classes (our own).

**Problem.** On a regular arithmetic variety, the rational arithmetic Todd class of the middle complex in a tight triangle equals the product for the outer complexes.

**How the definition helps.** Tightness makes the Bott–Chern secondary class of the triangle vanish, and that class is the only correction to multiplicativity of Todd classes (our own). Even an identity map between lines carries a secondary class if the two norms differ (our own).

**Paper or page:** [The arithmetic Grothendieck-Riemann-Roch theorem for general projective morphisms](https://arxiv.org/abs/1211.1783v1). It says: “In particular, if τ̄ is tightly distinguished, the equality”

**Sources:**

- [José Ignacio Burgos Gil, Gerard Freixas i Montplet and Razvan Litcanu, The arithmetic Grothendieck-Riemann-Roch theorem for general projective morphisms](https://arxiv.org/abs/1211.1783v1)
- [José Ignacio Burgos Gil, Gerard Freixas i Montplet and Răzvan Lițcanu, Hermitian structures on the derived category of coherent sheaves](https://perso.pages.math.cnrs.fr/users/gerard.freixas/Articles/Burgos-Freixas-Litcanu-JMPA.pdf)

### Wavefront bounds permit arithmetic pullbacks

**Remember:** A pullback cannot collapse a permitted singular direction.

*Rules out counterexamples.* MSC 14G40 (Arithmetic varieties and schemes; Arakelov theory; heights). arXiv math.AG, math.NT. Level 4: research.

**Definition.** A current is a generalized differential form. A wavefront bound S is a closed cone of nonzero covectors, invariant under complex conjugation, that contains each singular direction of a current. A map f is transverse to S if its derivative pulls no covector in S back to zero.

**Problem.** Let a map between regular arithmetic varieties be transverse to S. It pulls arithmetic Chow classes with current coefficients and wavefront bound S back to classes bounded by the pulled-back cone.

**How the definition helps.** Transversality means f kills no permitted singular direction, so the pullback theorem for distributions applies (our own). Restricting a point mass to its own point fails this test, since it would need a point value (our own). The arithmetic theorem then checks the cycle relations (our own).

**Paper or page:** [The arithmetic Grothendieck-Riemann-Roch theorem for general projective morphisms](https://arxiv.org/abs/1211.1783v1). It says: “If $N<sub>f</sub>\\cap S=\\emptyset $, then there is a pull-back morphism”

**Sources:**

- [José Ignacio Burgos Gil, Gerard Freixas i Montplet and Razvan Litcanu, The arithmetic Grothendieck-Riemann-Roch theorem for general projective morphisms](https://arxiv.org/abs/1211.1783v1)

### A principal kernel of θ makes perfectoid rings of characteristic p perfect

**Remember:** In characteristic p, the principal θ-kernel is p, forcing perfection.

*Rules out counterexamples. Confidence: medium.* MSC 14G45 (Perfectoid spaces and mixed characteristic), 13A35. arXiv math.AG, math.AC. Level 4: research.

**Definition.** A ring R is integral perfectoid if three conditions hold. It is π-adically complete for some π with πᵖ dividing p, and Frobenius is surjective on R/p. The kernel of Fontaine’s map θ from the Witt vectors W(R♭) to R is principal, where R♭ is the inverse limit of R/p under Frobenius.

**Problem.** A ring of characteristic p is integral perfectoid if and only if it is perfect, which means that its Frobenius map is bijective.

**How the definition helps.** In characteristic p the kernel of θ contains p, and a principal kernel is then generated by p (our own). So R = W(R♭)/p = R♭ is perfect (our own). Without this condition, adjoining all p-power roots of x to 𝔽ₚ\[x\] and killing x gives a semiperfect ring with nilpotents (our own example). Conversely, a perfect R is its own tilt, and W(R) → R has kernel (p).

**nLab:** [perfect ring](https://ncatlab.org/nlab/show/perfect+ring). It says: “A ring R of characteristic p is said to be perfect if the Frobenius map φ: R → R is an isomorphism. If instead φ is merely assumed to be surjective, R is said to be semiperfect.”

**Sources:**

- [B. Bhatt and P. Scholze, Prisms and prismatic cohomology, Annals of Mathematics 196 (2022)](https://doi.org/10.4007/annals.2022.196.3.5)
- [B. Bhatt, M. Morrow and P. Scholze, Integral p-adic Hodge theory, Publications Mathématiques de l'IHÉS 128 (2018)](https://doi.org/10.1007/s10240-019-00102-z)

### A space on which every étale cover splits is a profinite family of geometric points

**Remember:** Every étale cover has a section, so nothing étale is left to see.

*Makes the theorem clean to state or prove.* MSC 14G45 (Perfectoid spaces and mixed characteristic), 14G22, 14F20. arXiv math.AG, math.NT. Level 4: research.

**Definition.** A perfectoid space is an adic space that is covered by adic spectra Spa(R, R<sup>+</sup>) of perfectoid rings; these are complete topological rings in which, roughly, each element has a p-th root up to a small error. A perfectoid space X is strictly totally disconnected if it is quasi-compact and quasi-separated and every étale cover of X splits, that is, has a section. It is totally disconnected if the same holds for every open cover.

**Problem.** A quasi-compact quasi-separated perfectoid space is strictly totally disconnected if and only if each connected component is of the form Spa(C, C<sup>+</sup>) with C an algebraically closed perfectoid field. Every affinoid perfectoid space X has an affinoid pro-étale surjective map X̃ → X from a strictly totally disconnected space X̃.

**How the definition helps.** The definition is a splitting rule, so the cover is built to satisfy it. Take the inverse limit of all affinoid étale covers of X, and repeat this countably many times. An étale cover of the limit comes from a finite stage, and it splits at the next stage (Étale cohomology of diamonds, Lemma 7.18). For the components: a finite extension L of a perfectoid field K gives an étale cover of Spa(K, K<sup>+</sup>) with no section, so K must be algebraically closed (Proposition 7.16 there). The work is in two results of that paper: an étale map to an inverse limit of affinoid perfectoid spaces comes from a finite stage, and a totally disconnected space has components of the form Spa(K, K<sup>+</sup>).

**Paper or page:** [Definition 9.1.6](https://doi.org/10.23943/princeton/9780691202082.001.0001), [Étale cohomology of diamonds, Lemma 7.18](https://arxiv.org/abs/1709.07343). It says: “for strictly totally disconnected spaces, one has in addition that K is algebraically closed; cf. \[Sch17, Lemma 7.3, Proposition 7.16\], and this property characterizes these spaces.”

**Sources:**

- [P. Scholze and J. Weinstein, Berkeley Lectures on p-adic Geometry, Annals of Mathematics Studies 207, Princeton University Press, 2020](https://doi.org/10.23943/princeton/9780691202082.001.0001)
- [P. Scholze, Étale cohomology of diamonds, arXiv:1709.07343 (2017)](https://arxiv.org/abs/1709.07343)

### Almost modules make the integral structure sheaf acyclic on perfectoid spaces

**Remember:** Ignore anything that the small ideal kills.

*True by definition. Confidence: medium.* MSC 14G45 (Perfectoid spaces and mixed characteristic), 18E35, 13C60. arXiv math.AG, math.NT. Level 4: research.

**Definition.** Over the valuation ring 𝒪<sub>K</sub> of a perfectoid field K, with maximal ideal 𝔪, almost modules treat every module killed by 𝔪 as zero. Formally, they are the quotient of 𝒪<sub>K</sub>-modules by these almost zero modules.

**Problem.** Let X be an affinoid perfectoid space over K, and let 𝒪⁺ be its sheaf of functions of absolute value at most one. For a nonzero π in 𝔪, every positive-degree cohomology group of 𝒪⁺/π on X vanishes in almost modules.

**How the definition helps.** Almost modules send every module killed by 𝔪 to zero, and Scholze’s almost vanishing theorem says that 𝔪 kills these cohomology groups (our own explanation).

**nLab:** [solid module](https://ncatlab.org/nlab/show/solid+module), [almost module](https://ncatlab.org/nlab/show/almost+module). It says: “The theory of almost modules is necessary in order to make the structure sheaf 𝒪ₓ⁺/π acyclic on affinoid perfectoid spaces”

**Sources:**

- [Peter Scholze, Perfectoid spaces, Publ. Math. IHÉS 116 (2012), arXiv:1111.4914](https://arxiv.org/abs/1111.4914)
- [Lucas Mann, A p-adic 6-functor formalism in rigid-analytic geometry, arXiv:2206.02022](https://arxiv.org/abs/2206.02022)

### As diamonds, a perfectoid space and its tilt are the same

**Remember:** A diamond sees X only through untilts of characteristic p spaces.

*True by definition.* MSC 14G45 (Perfectoid spaces and mixed characteristic), 14G22. arXiv math.AG, math.NT. Level 4: research.

**Definition.** An untilt of a characteristic-p perfectoid space T is a perfectoid space U whose tilt is identified with T. The diamond X♢ of an analytic adic space X over ℤₚ is a functor on such spaces T. It sends T to the set of untilts U of T with a map U → X, up to isomorphism.

**Problem.** For a perfectoid space X, the diamond X♢ is represented by the tilt X♭. For any analytic adic space X over ℤₚ, the diamond has the same underlying space and the same étale site as X.

**How the definition helps.** When X is perfectoid, tilting turns a map U → X from an untilt U of T into a map T → X♭ (our own argument). The tilting equivalence makes this a bijection, so X♭ represents X♢ (our own argument). For general X, Scholze’s comparison theorem identifies the underlying spaces and étale sites.

**Paper or page:** [On the Unipotent p-adic Simpson Correspondence](https://arxiv.org/abs/2403.04565). It says: “The associated diamond functor preserves étaleness, and induces an equivalence of (finite) étale sites X\_ét ≅ X♢\_ét, X<sub>f</sub>ét ≅ X♢<sub>f</sub>ét.”

**Sources:**

- [P. Scholze, Étale cohomology of diamonds (2020)](https://doi.org/10.2139/ssrn.3542189)

### Building the Fargues–Fontaine curve from Witt vectors makes untilts into points

**Remember:** Each untilt is a point; Frobenius glues its twists.

*Makes the theorem clean to state or prove.* MSC 14G45 (Perfectoid spaces and mixed characteristic), 14G22, 11S20. arXiv math.NT, math.AG. Level 4: research.

**Definition.** Let C be an algebraically closed perfectoid field of characteristic p, and choose ϖ with 0 &lt; \|ϖ\| &lt; 1. Let Y be the part of Spa W(𝒪<sub>C</sub>), the adic spectrum of the Witt vectors, where neither p nor \[ϖ\] vanishes. The analytic Fargues–Fontaine curve is Y modulo the powers of Witt Frobenius.

**Problem.** The closed points of the Fargues–Fontaine curve correspond, up to Frobenius, to the characteristic-0 untilts of C, the perfectoid fields whose tilt is C. The residue field at each point is the corresponding untilt.

**How the definition helps.** Each untilt gives a surjection θ from W(𝒪<sub>C</sub>) onto its valuation ring, and the kernel of θ defines a point of Y (our own explanation). Frobenius moves this point to the point of the Frobenius-twisted untilt (our own explanation). Fargues and Fontaine’s classification of closed points gives the converse and identifies the residue fields.

**nLab:** [Fargues-Fontaine curve](https://ncatlab.org/nlab/show/Fargues-Fontaine+curve). It says: “The Fargues-Fontaine curve X<sub>C</sub> is a complete algebraic curve whose closed points parametrize the untilts of C. Such an untilt may be recovered as the residue field of the corresponding point.”

**Sources:**

- [L. Fargues and J.-M. Fontaine, Courbes et fibrés vectoriels en théorie de Hodge p-adique, Astérisque 406 (2018)](https://doi.org/10.24033/ast.1056)

### Defined on the arc-site, effective motivic sheaves on X and on its tilt agree

**Remember:** Tilting keeps the arc-site, so it keeps the motives.

*True by definition. Confidence: medium.* MSC 14G45 (Perfectoid spaces and mixed characteristic), 14F42, 14G22. arXiv math.AG, math.NT. Level 4: research.

**Definition.** Fix a prime p. An arc-stack is a sheaf of groupoids on Banach rings (complete normed rings) for the arc-topology, whose covers are the finite families of maps that are jointly surjective on Berkovich spectra. Let X be an arc-stack with \|p\| &lt; 1 everywhere. A perfectoid Banach ring B has a tilt B<sup>♭</sup>: the limit of B along x ↦ x<sup>p</sup>, made into a perfect ring of characteristic p. An untilt of a perfectoid ring R of characteristic p is a perfectoid ring B with an isomorphism B<sup>♭</sup> ≅ R. The tilt X<sup>♭</sup> is the arc-stack in characteristic p whose points over such an R are the pairs of an untilt B of R and a point of X over B. The paper uses X<sup>♭</sup> without a numbered definition; this wording, modelled on Scholze's diamonds, is our own.

**Problem.** Let X be an arc-stack with \|p\| &lt; 1 everywhere, with tilt X<sup>♭</sup>. Then tilting gives an equivalence between the effective motivic sheaves on X and on X<sup>♭</sup>, and p is invertible in both categories. Effective motivic sheaves are the arc-sheaves of complexes that commute with filtered colimits of strictly totally disconnected Banach rings and take the same value on a ring and on the closed unit ball over it. For instance, the effective motivic sheaves over an algebraically closed field C of mixed characteristic and over C<sup>♭</sup> agree.

**How the definition helps.** Effective motivic sheaves are sheaves on the arc-site, and tilting identifies the arc-site of X with the arc-site of X<sup>♭</sup>, so the two categories can differ only in what ball-invariance means. Under tilting, ball-invariance over X<sup>♭</sup> becomes invariance under the perfectoid ball over X, the ball with all p-power roots of the coordinate T adjoined, so the work is to compare the two balls. The map T ↦ T<sup>p</sup> of the ball has a trace map, and the trace divided by p splits the pullback on sections; this needs p to be invertible, which holds by Theorem 6.7. Going up the tower of p-th roots, invariance under the perfectoid ball then gives invariance under the ball. The equivalence of arc-sites rests on the tilting equivalence for perfectoid rings.

**Wikipedia:** [Perfectoid space](https://en.wikipedia.org/wiki/Perfectoid_space). It says: “the tilting functor (-)<sup>♭</sup> induces an equivalence of categories between perfectoid spaces over K and perfectoid spaces over K<sup>♭</sup>”

**Paper or page:** [Berkovich Motives, Proposition 6.8](https://arxiv.org/abs/2412.03382). It says: “The arc-sites are equivalent under tilting; thus, the only difference is a priori the condition of ball-invariance.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)
- [A. Vezzani, A motivic version of the theorem of Fontaine and Wintenberger, Compos. Math. 155 (2019), 38–88](https://doi.org/10.1112/S0010437X18007595)

### Frobenius descent identifies sections with eigenvectors

**Remember:** A twist turns a fixed-section condition into an eigenvalue condition.

*True by definition. Confidence: medium.* MSC 14G45 (Perfectoid spaces and mixed characteristic), 14F30. arXiv math.AG, math.NT. Level 4: research.

**Definition.** The analytic Fargues–Fontaine curve is a period space Y modulo its Frobenius automorphism φ. The twist of degree n is the line bundle made by gluing the trivial bundle on Y along Frobenius orbits through the action p⁻ⁿφ (our own).

**Problem.** Global sections of the twist of degree n on the analytic Fargues–Fontaine curve are functions f on Y that satisfy φ(f) = pⁿf.

**How the definition helps.** A global section is a function on Y fixed by the gluing action p⁻ⁿφ, and p⁻ⁿφ(f) = f says φ(f) = pⁿf (our own explanation). The work lies in constructing Y and descending the bundle to the quotient (our own).

**nLab:** [Fargues-Fontaine curve](https://ncatlab.org/nlab/show/Fargues-Fontaine+curve). It says: “The (relative) Fargues-Fontaine curve $X<sub>S</sub>$ is then defined to be $Y<sub>S</sub>/\\phi<sub>S</sub><sup>{\\mathbb{Z}}$</sup>, where $\\phi<sub>S</sub>$ is the Frobenius on $S$.”

**Sources:** none listed.

### Motivic sheaves on a v-stack give, with torsion coefficients, the overconvergent étale sheaves

**Remember:** The arc-topology forgets higher rank points, so its sheaves are overconvergent.

*Makes the theorem clean to state or prove.* MSC 14G45 (Perfectoid spaces and mixed characteristic), 14F42, 14F20. arXiv math.AG, math.NT. Level 4: research.

**Definition.** A small v-stack is a stack on perfectoid spaces of characteristic p for the v-topology. A v-cover Spa(S, S<sup>+</sup>) → Spa(R, R<sup>+</sup>) must be surjective on all points, including the points given by valuations of higher rank (there is also a quasicompactness condition). The arc-topology on the same test objects asks for surjectivity only on the points of rank 1, so it has more covers. Each small v-stack X has a corresponding small arc-stack Y, its sheafification for the arc-topology. Motivic sheaves on X are taken to be motivic sheaves on Y, so the category attached to X is D<sub>mot</sub>(Y); Scholze's later paper on local Langlands writes it D<sub>mot</sub><sup>oc</sup>(X), for overconvergent.

**Problem.** Let X be a small v-stack with corresponding small arc-stack Y, and let n be an integer prime to p. Then D<sub>mot</sub>(Y, ℤ/n) is the category D<sub>et</sub>(Y, ℤ/n) of étale sheaves, and it embeds fully faithfully into the category D<sub>et</sub>(X, ℤ/n) of étale sheaves on X. The image consists of the overconvergent sheaves: those whose fibre at each geometric point Spa(C, C<sup>+</sup>) of higher rank agrees with the stalk at its generic point Spa(C, O<sub>C</sub>). The embedding commutes with pullback, tensor products and pushforward along proper maps of finite cohomological dimension.

**How the definition helps.** The map Spa(R, R°) → Spa(R, R<sup>+</sup>) is a cover for the arc-topology, where R° is the ring of power-bounded elements. So a sheaf on Y takes the same value on both spaces and cannot see the points of higher rank. This is why the image is the overconvergent part, and the definition through Y is what lets the comparison be stated. By descent the claim reduces to strictly totally disconnected X. There the functor is the inclusion of sheaves on the profinite set π<sub>0</sub> X into étale sheaves on X, which is taken from the theory of diamonds. The other input is the comparison of motivic sheaves with torsion coefficients and étale sheaves (our own pointer: Proposition 1.5 of the paper treats geometric points).

**Paper or page:** [Berkovich Motives, Proposition 12.3](https://arxiv.org/abs/2412.03382). It says: “whose essential image consists of all overconvergent étale sheaves”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024), Proposition 12.3](https://arxiv.org/abs/2412.03382)
- [P. Scholze, Étale cohomology of diamonds, arXiv:1709.07343 (2017)](https://arxiv.org/abs/1709.07343)
- [P. Scholze, Geometrization of the local Langlands correspondence, motivically, arXiv:2501.07944, Section 2](https://arxiv.org/abs/2501.07944)

### Perfect prisms are the same thing as integral perfectoid rings

**Remember:** A perfect prism is Witt vectors of a tilt, cut by θ.

*Makes the theorem clean to state or prove.* MSC 14G45 (Perfectoid spaces and mixed characteristic), 14F30, 13F35. arXiv math.AG, math.NT. Level 4: research.

**Definition.** A prism (A, I) is a δ-ring A, roughly a ring with a lift φ of Frobenius, with an invertible ideal I. It must satisfy p ∈ I + φ(I)A, and A must be derived (p,I)-complete. A prism is perfect if φ is bijective.

**Problem.** The functor (A, I) ↦ A/I is an equivalence from perfect prisms to integral perfectoid rings. Its inverse sends R to the Witt vectors W(R♭) of the tilt, with the kernel of Fontaine’s map θ from W(R♭) to R as ideal.

**How the definition helps.** Bijective Frobenius and completeness make A the Witt vectors W(A/p) of the perfect ring A/p. So the quotient A/I is integral perfectoid with tilt A/p, and I is the kernel of θ. Bhatt and Scholze prove that the two constructions are inverse (our own summary).

**nLab:** [prismatic cohomology](https://ncatlab.org/nlab/show/prismatic+cohomology). It says: “A prism (A,I) is perfect if A is perfect. The category of perfect prisms is equivalent to the category of integral perfectoid rings”

**Paper or page:** [Galois representations, (φ, Γ)-modules and prismatic F-crystals](https://arxiv.org/abs/2104.12105). It says: “The category of perfect prisms is equivalent to the category of integral perfectoid rings. The equivalence functors are (A,I) → A/I, and R → (W(R♭), Ker(θ)).”

**Sources:**

- [B. Bhatt and P. Scholze, Prisms and prismatic cohomology, Annals of Mathematics 196 (2022)](https://doi.org/10.4007/annals.2022.196.3.5)

### Perfectoid fields share their Galois group with their tilt

**Remember:** Tilt by taking Frobenius roots modulo p; Galois groups stay the same.

*Makes the theorem clean to state or prove.* MSC 14G45 (Perfectoid spaces and mixed characteristic), 12J25. arXiv math.AG, math.NT. Level 4: research.

**Definition.** A perfectoid field K is a complete nonarchimedean field with nondiscrete rank-one valuation and residue characteristic p. Frobenius must be surjective on 𝒪<sub>K</sub>/p. Its tilt is the fraction field of the inverse limit of 𝒪<sub>K</sub>/p along Frobenius.

**Problem.** For any perfectoid field K, the absolute Galois groups of K and of its tilt are isomorphic. So a question about a mixed characteristic field becomes one about a characteristic p field.

**How the definition helps.** Scholze’s tilting theorem, proved with almost purity, identifies finite étale algebras over K and over K♭. Choosing compatible geometric points then identifies their absolute Galois groups (our own argument).

**Wikipedia:** [Perfectoid space](https://en.wikipedia.org/wiki/Perfectoid_space). It says: “the almost purity theorem implies that for any perfectoid field K the absolute Galois groups of K and K♭ are isomorphic.”

**Sources:**

- [Peter Scholze, Perfectoid spaces, Publications Mathématiques de l'IHÉS 116 (2012)](https://doi.org/10.1007/s10240-012-0042-x)

### Perfectoid rings are stably uniform, so their adic spectra are sheafy

**Remember:** Every rational localization stays uniform, so the presheaf glues.

*Rules out counterexamples.* MSC 14G45 (Perfectoid spaces and mixed characteristic), 14G22. arXiv math.AG, math.NT. Level 4: research.

**Definition.** A Tate ring A is uniform if its power-bounded elements form a bounded subset. A Huber pair (A,A⁺) is stably uniform if A and every rational localization of it are uniform.

**Problem.** For a perfectoid Huber pair (A,A⁺), the structure presheaf on Spa(A,A⁺) is a sheaf. Its positive-degree Čech cohomology vanishes for rational covers of rational opens.

**How the definition helps.** The acyclicity theorem for stably uniform Tate rings gives sheafiness, and perfectoid pairs are stably uniform because rational localizations of perfectoid rings stay perfectoid. The nonsheafy examples of Buzzard and Verberkmoes fail stable uniformity (our own summary).

**Paper or page:** [Adic spaces](https://arxiv.org/abs/2405.06435), [Adic spaces](https://arxiv.org/abs/2405.06435), [Adic spaces](https://arxiv.org/abs/2405.06435). It says: “Every perfectoid Huber pair (A,A⁺) is sheafy and the structure sheaf is acyclic.”

**Sources:**

- [K. Buzzard and A. Verberkmoes, Stably uniform affinoids are sheafy, Journal für die reine und angewandte Mathematik (2016)](https://doi.org/10.1515/crelle-2015-0089)
- [P. Scholze, Perfectoid spaces, Publications Mathématiques de l'IHÉS 116 (2012)](https://doi.org/10.1007/s10240-012-0042-x)

### Perfectoid rings let you move étale problems to characteristic p

**Remember:** Uniformity and Frobenius modulo a pseudo-uniformizer define a perfectoid Tate ring.

*Makes the theorem clean to state or prove.* MSC 14G45 (Perfectoid spaces and mixed characteristic), 14G22. arXiv math.AG, math.NT. Level 4: research.

**Definition.** A perfectoid ring is a complete Tate ring A whose power-bounded elements A° form a bounded set. It has a pseudo-uniformizer ϖ with ϖᵖ dividing p in A°, such that Frobenius from A°/ϖ to A°/ϖᵖ is an isomorphism. Its tilt A♭ is the limit of A under x ↦ xᵖ, made into a ring of characteristic p.

**Problem.** For a perfectoid ring R, tilting gives an equivalence between finite étale R-algebras and finite étale R♭-algebras. For a perfectoid space X, it gives an equivalence between the étale sites of X and of its tilt X♭.

**How the definition helps.** Scholze’s tilting theorem, proved with almost purity, identifies finite étale algebras over R and R♭, and the étale sites of X and X♭. Since the tilt has characteristic p, étale questions move there (our own summary).

**nLab:** [perfectoid space](https://ncatlab.org/nlab/show/perfectoid+space). It says: “this is generalized by the statement that the perfectoid spaces over fields related this way are equivalent.”

**Sources:**

- [Peter Scholze, Perfectoid spaces, arXiv:1111.4914](https://arxiv.org/abs/1111.4914)

### Requiring 𝔪² = 𝔪 makes almost zero modules a Serre subcategory

**Remember:** Two ideal factors in an extension collapse to one when 𝔪² equals 𝔪.

*Rules out counterexamples.* MSC 14G45 (Perfectoid spaces and mixed characteristic), 13D99, 18E35. arXiv math.AG, math.AC. Level 4: research.

**Definition.** Fix a commutative ring V and an ideal 𝔪 with 𝔪² = 𝔪. A V-module M is almost zero if 𝔪M = 0. Almost modules form the quotient by the almost zero modules.

**Problem.** For such V and 𝔪, the almost zero modules form a Serre subcategory, which means a class closed under submodules, quotients and extensions. So the category of almost modules is an abelian quotient category with a tensor product.

**How the definition helps.** For an extension of almost zero modules, 𝔪 sends the middle module into the submodule, so 𝔪² = 𝔪 kills it. With 𝔪 = (p), the extension ℤ/p² of ℤ/p by itself fails this test (our own example). Annihilation passes to submodules, quotients and tensor products with arbitrary modules, giving the stated quotient and tensor product (our own argument).

**nLab:** [almost scheme](https://ncatlab.org/nlab/show/almost+scheme), [almost module](https://ncatlab.org/nlab/show/almost+module). It says: “One starts with a "basic setup" consisting of a fixed commutative unital ("base") ring V containing an ideal I such that I² = I.”

**Sources:**

- [O. Gabber and L. Ramero, Almost Ring Theory, Lecture Notes in Mathematics 1800, Springer (2003)](https://doi.org/10.1007/b10047)

### Restricting to absolutely weakly normal schemes makes the diamond functor fully faithful

**Remember:** Diamonds cannot see a cusp, so cusps must be excluded.

*Rules out counterexamples. Confidence: medium.* MSC 14G45 (Perfectoid spaces and mixed characteristic), 14G22, 14B05. arXiv math.AG, math.NT. Level 4: research.

**Definition.** A universal homeomorphism is a map of schemes that stays a homeomorphism after every base change. A reduced scheme X is absolutely weakly normal if every universal homeomorphism Y → X from a reduced scheme Y is an isomorphism. For formal schemes, ask this of the coordinate rings of affine formal charts.

**Problem.** Let O be the integers of a p-adic field. The diamond functor into v-sheaves over Spd O is fully faithful on flat, separated, absolutely weakly normal formal schemes topologically of finite type over O.

**How the definition helps.** Diamonds cannot tell apart two schemes joined by a universal homeomorphism, such as a cusp and its normalization (our own example). Absolute weak normality removes such pairs, and the quoted full-faithfulness theorem recovers morphisms on what remains.

**Paper or page:** [On the p-adic theory of local models](https://arxiv.org/abs/2201.01234), [On the p-adic theory of local models](https://arxiv.org/abs/2201.01234), [Morphisms, Lemma 29.47.7.](https://stacks.math.columbia.edu/tag/0EUS). It says: “The functor X ↦ X♢ from the category of absolute weakly normal formal schemes flat, separated and topologically of finite type over O, to v-sheaves over Spd O is fully faithful.”

**Sources:**

- [J. Anschütz, I. Gleason, J. Lourenço and T. Richarz, On the p-adic theory of local models (arXiv 2201.01234)](https://arxiv.org/abs/2201.01234)

### Tilted line bundles encode tensor roots

**Remember:** A tilted unit is a tower of pth roots.

*Makes the theorem clean to state or prove.* MSC 14G45 (Perfectoid spaces and mixed characteristic). arXiv math.AG, math.NT. Level 4: research.

**Definition.** On a perfectoid space X, a unit of the tilt over an open set U is a sequence of units u₀, u₁, … of X over U. Each uᵢ must equal the pth power of uᵢ₊₁ (our own description).

**Problem.** Suppose the ring of global functions of the perfectoid space X is itself perfectoid. The Picard group of its tilt is the group of sequences of line bundle classes on X linked by pth tensor power.

**How the definition helps.** Applied to gluing functions, this turns a line bundle on the tilt into a sequence of line bundles on X, each the pth tensor power of the next (our own explanation). The converse needs the perfectoid hypothesis on global functions to produce compatible gluing data (our own explanation).

**Paper or page:** [Untilting Line Bundles on Perfectoid Spaces](https://arxiv.org/abs/2102.04354v3). It says: “Then θ : Pic X♭ → lim Pic X is an isomorphism.”

**Sources:**

- [Untilting Line Bundles on Perfectoid Spaces](https://arxiv.org/abs/2102.04354v3)

### Defining tautological rings as the smallest family closed under pushforward makes the ψ, κ and boundary classes tautological

**Remember:** Ask for the smallest family closed under the natural maps.

*True by definition.* MSC 14H10 (Families, moduli of curves (algebraic)), 14C15, 14C17. arXiv math.AG. Level 4: research.

**Definition.** The Chow ring of a space is the ring of its algebraic cycles up to rational equivalence, with intersection as the product. The tautological rings are the smallest family of subrings of the Chow rings of the moduli spaces of stable curves, for all genera and all numbers of marked points at once, that is closed under pushforward, which sends a cycle to its image, along the maps that forget a marked point and the maps that glue two marked points together.

**Problem.** The class of every boundary stratum, the set of curves with a given pattern of nodes, is tautological, and so is every ψ class and every κ class. Here ψ<sub>k</sub> is the first Chern class of the line bundle of cotangent lines at the k-th marked point, and κ<sub>i</sub> is the pushforward of the power ψ<sup>i+1</sup> at an extra marked point along the map that forgets this point.

**How the definition helps.** Each of these classes is built from the class 1 by the allowed maps: a boundary stratum is the image of a gluing map, ψ<sub>k</sub> is minus the pushforward of the square of a boundary divisor class, and κ<sub>i</sub> is a pushforward of ψ<sup>i+1</sup>. Mumford's first definition, the ring generated by the κ classes on the smooth curves of one genus, could not relate different genera (our own). The work goes into the theorem that these classes span the tautological rings, and that the rings are also closed under pullback (Faber and Pandharipande, Graber and Pandharipande).

**Wikipedia:** [Tautological ring](https://en.wikipedia.org/wiki/Tautological_ring). It says: “The tautological rings R<sup>•</sup>(M̄<sub>g,n</sub>) are simultaneously defined as the smallest subrings of the Chow rings closed under pushforward by forgetful and gluing maps.”

**Sources:**

- [C. Faber, R. Pandharipande, Relative maps and tautological classes, Journal of the European Mathematical Society 7 (2005), no. 1, 13–49](https://doi.org/10.4171/JEMS/20)
- [T. Graber, R. Pandharipande, Constructions of nontautological classes of moduli spaces of curves, Michigan Mathematical Journal 51 (2003), no. 1, 93–110](https://doi.org/10.1307/mmj/1049832895)
- [D. Mumford, Towards an enumerative geometry of the moduli space of curves, in Arithmetic and Geometry, vol. II, Birkhäuser (1983), 271–328](https://doi.org/10.1007/978-1-4757-9286-7_12)

### Dual graphs describe each boundary stratum of the moduli of stable curves as a product of smaller moduli spaces

**Remember:** Cut the nodes, and the pieces are smaller stable curves.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14H10 (Families, moduli of curves (algebraic)), 14D23. arXiv math.AG. Level 4: research.

**Definition.** A stable curve is a compact connected complex curve whose only singular points are nodes, where two branches cross, and which, with its distinct smooth marked points, has only finitely many automorphisms. Its dual graph has one vertex for each irreducible component, labelled by the genus g<sub>v</sub> of that component after its nodes are separated, one edge for each node and one numbered loose half-edge for each marked point.

**Problem.** In the moduli space of stable curves of genus g with n marked points, the curves with a given dual graph Γ form the product, over the vertices v of Γ, of the moduli spaces of smooth curves of genus g<sub>v</sub> with n<sub>v</sub> marked points, divided by the finite group of automorphisms of Γ. Here n<sub>v</sub> counts the half-edges at v, the codimension of this set is the number of edges of Γ, and g is the sum of the g<sub>v</sub> plus the number of independent cycles of Γ.

**How the definition helps.** Separating the two branches at every node turns a curve with dual graph Γ into one smooth curve for each vertex, marked at the points that the half-edges name, and gluing those points in pairs gives the curve back (our own). The only choice is the naming of the pieces and of the points, and two namings differ by an automorphism of Γ. The quote states this for the closure with the compactified spaces M̄<sub>g<sub>v</sub>,n<sub>v</sub></sub>; there the gluing map is only finite onto the closure and is its normalization, since a curve with two nodes of the same kind is glued in two ways (our own). The work goes into the construction of the moduli space of stable curves, and of the gluing maps as maps between moduli spaces (Deligne and Mumford, Knudsen).

**Wikipedia:** [Moduli of algebraic curves](https://en.wikipedia.org/wiki/Moduli_of_algebraic_curves). It says: “The closure of the locus of curves with a given dual graph in M̄<sub>g,n</sub> is isomorphic to the stack quotient of a product ∏<sub>v</sub> M̄<sub>g<sub>v</sub>,n<sub>v</sub></sub> of compactified moduli spaces of curves by a finite group.”

**Sources:**

- [P. Deligne, D. Mumford, The irreducibility of the space of curves of given genus, Publications Mathématiques de l'IHÉS 36 (1969), 75–109](https://doi.org/10.1007/BF02684599)
- [F. F. Knudsen, The projectivity of the moduli space of stable curves, II: The stacks M<sub>g,n</sub>, Mathematica Scandinavica 52 (1983), 161–199](https://doi.org/10.7146/math.scand.a-12001)

### Even stabilizers preserve Weil pairings

**Remember:** Odd stabilizers at nonseparating nodes break the two-torsion pairing.

*Rules out counterexamples.* MSC 14H10 (Families, moduli of curves (algebraic)), 14H40. arXiv math.AG. Level 4: research.

**Definition.** A balanced tame twisted curve is a nodal curve whose nodes may carry cyclic stabilizer groups, with conditions on the groups that we omit. A node is nonseparating if separating its two branches leaves the curve connected. The even-order condition asks that every nonseparating node have a stabilizer of even order.

**Problem.** Consider a proper connected balanced tame twisted curve without markings over an algebraically closed field of characteristic different from two. The Weil pairing on its two-torsion line bundles is nondegenerate exactly when the even-order condition holds.

**How the definition helps.** Proposition 5.9 shows that an odd stabilizer at a nonseparating node is exactly what makes the Weil pairing degenerate. Gluing two distinct points of a smooth connected projective curve gives such a node with trivial stabilizer (our own example).

**Paper or page:** [Weil pairing on twisted curves](https://arxiv.org/abs/2310.09012v1). It says: “The Weil pairing on 𝒳 is non-degenerate if and only if the stabilizers of the non-separating nodes are of even order”

**Sources:**

- [Weil pairing on twisted curves](https://arxiv.org/abs/2310.09012v1)

### Disconnected curves keep Galois closures inside the theory

**Remember:** Drop connectedness, and Galois closures of curves stay curves.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14H30 (Coverings of curves, fundamental group), 14H40. arXiv math.NT, math.AG. Level 4: research.

**Definition.** Over a field of characteristic zero, a curve here is a smooth proper scheme of pure dimension one (our own). It need not be connected, and it need not stay connected after extension to an algebraic closure (our own).

**Problem.** Let a finite group G act on a curve X, freely on a dense open subset; then X/G is again a curve. On Jacobians, pushforward after pullback multiplies by \|G\|, and pullback after pushforward sums the actions of G.

**How the definition helps.** Allowing several components keeps Galois closures inside the class of curves, so one statement covers the case where G permutes the components (our own). The paper reduces to the connected case, where the norm and pullback identities apply.

**Paper or page:** [On Galois covers of curves and arithmetic of Jacobians](https://arxiv.org/abs/2407.18258). It says: “it is convenient to work throughout with curves that are not assumed to be geometrically connected (or even connected); such curves arise naturally when taking Galois closures of covers of curves.”

**Sources:**

- [Alexandros Konstantinou, Adam Morgan, On Galois covers of curves and arithmetic of Jacobians, arXiv:2407.18258 (2024)](https://arxiv.org/abs/2407.18258)

### Leading terms lift tangential points

**Remember:** A ramified map acts on tangent directions by its first nonzero term.

*Rules out counterexamples.* MSC 14H30 (Coverings of curves, fundamental group), 14F35. arXiv math.AG, math.NT. Level 4: research.

**Definition.** Let f be a finite nonconstant map between smooth curves over a field of characteristic zero. Take local coordinates u at a rational point x and t at f(x), and let auᵉ be the first nonzero term of t ∘ f. The leading-term action of f sends the tangent with coordinate v at x to the tangent with coordinate avᵉ at f(x).

**Problem.** Under the leading-term action, every nonzero tangent at f(x) is the image of a tangent at x, after a finite extension of the ground field.

**How the definition helps.** Lifting a tangent w means solving avᵉ = w, which needs only one adjoined root (our own explanation). The ordinary derivative fails: for t = u² at zero, it sends every tangent to zero.

**Paper or page:** [Universality of the Galois action on the fundamental group of ℙ¹ ∖ {0,1,∞}](https://arxiv.org/abs/2109.09301). It says: “there exists a tangential base point xᵥ defined over a finite Kummer extension of F”

**Sources:**

- [Alexander Petrov, Universality of the Galois action on the fundamental group of ℙ¹ ∖ {0,1,∞}](https://arxiv.org/abs/2109.09301)

### Reduced pole orders determine genus

**Remember:** Reduce the poles before reading the ramification from their orders.

*Rules out counterexamples.* MSC 14H30 (Coverings of curves, fundamental group), 11G20. arXiv math.AG, math.NT. Level 4: research.

**Definition.** An Artin–Schreier cover of the line in characteristic p has equation yᵖ − y = f(x), with f a rational function. Replacing y by y + h changes f by hᵖ − h and gives the same cover. The equation is reduced if, over the algebraic closure, every pole of f has order prime to p (our own).

**Problem.** For a connected degree p cover of the projective line with a reduced equation, the genus g satisfies 2g = (p − 1)(∑(m + 1) − 2). The sum is over the geometric poles of f, and m is the order of each pole.

**How the definition helps.** For a reduced equation, each pole order m is the ramification jump at that pole (our own). The ramification theorem then gives each pole a contribution (p − 1)(m + 1) to the Riemann–Hurwitz formula (our own explanation). For example, in odd characteristic xᵖ + x² reduces to x + x² by subtracting xᵖ − x, so the jump at infinity is two (our own).

**Paper or page:** [A Mass Formula For Artin--Schreier Curves Over Finite Fields](https://arxiv.org/abs/2203.10187). It says: “Let π be an Artin–Schreier cover with equation yᵖ − y = u(x)”

**Sources:** none listed.

### Tangential fibers keep unramified sheets

**Remember:** A nonzero tangent picks a coordinate to first order at the puncture.

*Makes the theorem clean to state or prove.* MSC 14H30 (Coverings of curves, fundamental group), 14F35. arXiv math.AG, math.NT. Level 4: research.

**Definition.** Let x be a rational point of a smooth connected curve C over a field of characteristic zero. A tangential base point at x is a nonzero tangent vector v at x. It selects sheets of covers of C minus x through compatible roots of a local coordinate with derivative one along v.

**Problem.** The fundamental group of C minus x based at v maps onto the fundamental group of C based at x. These groups describe symmetries of finite unbranched algebraic covers.

**How the definition helps.** The tangent gives a base point on the punctured curve whose sheets match those at x for every cover that extends across x (Petrov). Surjectivity follows because a connected covering curve stays connected after removing finitely many points (our own explanation).

**Paper or page:** [Universality of the Galois action on the fundamental group of ℙ¹ ∖ {0,1,∞}](https://arxiv.org/abs/2109.09301). It says: “the geometric fibers of U at x and of U\|C∖x at xᵥ are canonically identified.”

**Sources:**

- [Alexander Petrov, Universality of the Galois action on the fundamental group of ℙ¹ ∖ {0,1,∞}](https://arxiv.org/abs/2109.09301)

### Tangents make puncture filling canonical

**Remember:** Use a tangent to recover a fiber at the missing point.

*Makes the theorem clean to state or prove.* MSC 14H30 (Coverings of curves, fundamental group), 14F35. arXiv math.AG. Level 4: research.

**Definition.** Let x be a rational point on a smooth geometrically connected curve C over a characteristic-zero field k. Let v be a nonzero rational tangent at x, and t a local parameter at x with dt(v) = 1. The tangential fiber of a cover of C minus x is its fiber over the point given by the union of the fields k̄((t¹⁄ⁿ)).

**Problem.** After extending scalars to an algebraic closure, filling x gives a canonical surjection from the punctured curve’s étale fundamental group to that of C. These groups act on the sheets of all finite étale covers.

**How the definition helps.** For every cover extending across x, the tangential fiber agrees with the ordinary fiber at x. Each connected cover of C stays connected after deleting the points above x, so the induced map of groups is surjective (our own).

**Paper or page:** [Universality of the Galois action on the fundamental group of $\\mathbb{P}<sup>1\\setminus\\{0</sup>,1,\\infty\\}$](https://arxiv.org/abs/2109.09301). It says: “the geometric fibers of U at x and of U\|C∖x at xᵥ are canonically identified.”

**Sources:**

- [Pierre Deligne, Le groupe fondamental de la droite projective moins trois points (1989)](https://doi.org/10.1007/978-1-4613-9649-9_3)

### G-normal models give curves with group scheme actions a unique good model

**Remember:** Ask each orbit, not each point, to be cut out by one equation.

*Makes the theorem clean to state or prove.* MSC 14H37 (Automorphisms of curves), 14L15. arXiv math.AG. Level 4: research.

**Definition.** For a finite group scheme G acting on an integral curve, G-normality means each closed point's scheme-theoretic orbit has an invertible ideal sheaf.

**Problem.** Every curve with an action of a finite group scheme G has a unique projective G-normal model. A normal projective model with the action need not exist.

**How the definition helps.** The orbit condition allows a projective model to retain the action even when ordinary normalization loses it (our own). Brion's equivariant model and G-normalization theorems give existence and uniqueness up to equivariant isomorphism over the original function field (our own).

**Paper or page:** [Actions of finite group schemes on curves](https://arxiv.org/abs/2207.08209v2). It says: “Every action of a finite group scheme G on a variety admits a projective equivariant model, but not necessarily a normal one. As a remedy, we introduce and explore the notion of G-normalization.”

**Sources:**

- [Michel Brion, Actions of finite group schemes on curves, arXiv:2207.08209v2 (2024)](https://arxiv.org/abs/2207.08209v2)

### Theta characteristics as spin structures make their parity deformation invariant

**Remember:** Sections of a square root of K flip parity only in pairs.

*True by definition. Confidence: medium.* MSC 14H42 (Theta functions and curves; Schottky problem), 58J20, 53C27. arXiv math.AG, math.DG. Level 4: research.

**Definition.** A theta characteristic on a compact Riemann surface is a holomorphic line bundle L with L ⊗ L ≅ K, the canonical bundle. Atiyah read L as a spin structure, so H⁰(L) is the kernel of the chiral Dirac operator. In dimension two this operator, combined with a conjugate-linear structure from L² ≅ K, becomes a real skew-adjoint elliptic operator.

**Problem.** Let a compact Riemann surface and a theta characteristic L on it vary continuously in a family. Then dim H⁰(L) modulo 2 stays constant along the family.

**How the definition helps.** Atiyah's definition makes the parity of dim H⁰(L) a mod 2 index of a real skew-adjoint elliptic operator (our own summary). Such an index cannot change under deformation. The work moves into identifying theta characteristics with spin structures and into building the skew-adjoint operator. Mumford gave an algebraic proof for families of algebraic curves.

**Wikipedia:** [Theta characteristic](https://en.wikipedia.org/wiki/Theta_characteristic). It says: “for a compact complex manifold, choices of theta characteristics correspond bijectively to spin structures”

**Sources:**

- [M. F. Atiyah, Riemann surfaces and spin structures, Ann. Sci. École Norm. Sup. (4) 4 (1971) 47–62](https://doi.org/10.24033/asens.1205)
- [D. Mumford, Theta characteristics of an algebraic curve, Ann. Sci. École Norm. Sup. (4) 4 (1971) 181–192](https://doi.org/10.24033/asens.1209)

### A determinant Euler form makes elliptic curve autoequivalences act through SL(2,ℤ)

**Remember:** Equivalences keep the Euler form, and here the Euler form is a determinant.

*True by definition.* MSC 14H52 (Elliptic curves), 14F08, 14J33. arXiv math.AG, math.SG. Level 4: research.

**Definition.** Record each object F of the derived category of an elliptic curve X by its rank and degree v(F) = (r, d) in ℤ². The Euler form χ(F, G) is the alternating sum of the dimensions of Hom(F, G\[i\]). By Riemann–Roch on a curve of genus one, χ(F, G) = r(F)d(G) − d(F)r(G), the determinant of the two vectors.

**Problem.** Every exact autoequivalence of Dᵇ(X) acts on the lattice ℤ² of ranks and degrees by a matrix in SL(2, ℤ). On the mirror torus, Dehn twists act on first homology through the same group.

**How the definition helps.** An exact equivalence keeps Hom groups and shifts, so it keeps χ (our own). So it acts on ℤ², which is K₀ modulo the kernel of χ (our own). An integer matrix that keeps the determinant form has determinant 1 (our own). That every matrix occurs comes from tensoring by 𝒪(p) and from Mukai's transform with the Poincaré bundle (our own).

**nLab:** [Dehn twist](https://ncatlab.org/nlab/show/Dehn+twist). It says: “Here the canonical map MCG(Σ) → Aut(π₁(Σ)) ≅ Aut(ℤ × ℤ) is an isomorphism (where automorphisms of ℤ are required to preserve orientation, i.e., are elements of the group SL₂(ℤ)”

**Wikipedia:** [Bridgeland stability condition](https://en.wikipedia.org/wiki/Bridgeland_stability_condition). It says: “There is an analysis by Bridgeland for the case of elliptic curves. He finds there is an equivalence Stab(X)/Aut(X) ≅ GL⁺(2,ℝ)/SL(2,ℤ)”

**Sources:**

- [Tom Bridgeland, Stability conditions on triangulated categories, Annals of Mathematics 166 (2007) 317–345](https://doi.org/10.4007/annals.2007.166.317)

### Phases and Serre duality leave stable elliptic bundles one Ext group

**Remember:** Duality and phase order leave only one nonzero Ext group between stable bundles.

*True by definition.* MSC 14H52 (Elliptic curves), 14J33, 53D37. arXiv math.AG, math.SG. Level 4: research.

**Definition.** The slope of a vector bundle on an elliptic curve X is μ = d/r, its degree divided by its rank. A bundle is stable if every proper nonzero subbundle has smaller slope. Its phase is a number in (0, 1) that increases with the slope.

**Problem.** Let E and F be non-isomorphic stable bundles on X with μ(E) ≤ μ(F). Then Ext¹(E, F) = 0, and Hom(E, F) has dimension r(E)d(F) − d(E)r(F).

**How the definition helps.** Serre duality with trivial canonical bundle makes Ext¹(E, F) dual to Hom(F, E) (our own). A nonzero map between stable bundles goes from smaller slope to larger slope, or it is an isomorphism, so Hom(F, E) = 0 (our own). So the Euler form χ(E, F) = r(E)d(F) − d(E)r(F) is the dimension of Hom(E, F). On the mirror torus, lines of these slopes meet in exactly that many points, as Polishchuk and Zaslow use.

**Wikipedia:** [Homological mirror symmetry](https://en.wikipedia.org/wiki/Homological_mirror_symmetry). It says: “Following this route, Alexander Polishchuk and Eric Zaslow provided a proof of a version of the conjecture for elliptic curves.”

**Sources:**

- [Alexander Polishchuk and Eric Zaslow, Categorical mirror symmetry: the elliptic curve, Advances in Theoretical and Mathematical Physics 2 (1998) 443–470](https://doi.org/10.4310/ATMP.1998.v2.n2.a9)

### The chord rule gives elliptic curves a structure without a chosen zero

**Remember:** The third point on a chord defines the operation.

*Makes the theorem clean to state or prove.* MSC 14H52 (Elliptic curves), 08A02. arXiv math.AG, math.RA. Level 4: research.

**Definition.** An elliptic group abstracts the chord rule, where x ∗ y is the third point on the line through x and y. It is a set with a commutative operation ∗ such that x ∗ (x ∗ y) = y and x ∗ (y ∗ (z ∗ w)) = w ∗ (y ∗ (z ∗ x)) for all x, y, z, w.

**Problem.** For any element c of an elliptic group, the operation x + y = c ∗ (x ∗ y) makes it an abelian group with zero c. Different choices of c give isomorphic groups.

**How the definition helps.** The elliptic group axioms give commutativity, identity c, and inverse (c ∗ c) ∗ x for the stated sum (our own). The four-variable identity gives associativity by swapping x and z in x ∗ (c ∗ (y ∗ z)) (our own). The map x ↦ c ∗ (d ∗ x) changes zero from c to d (our own).

**Paper or page:** [Elliptic groups and rings](https://arxiv.org/abs/2201.05553v1), [Elliptic groups and rings](https://arxiv.org/abs/2201.05553v1). It says: “However, that very chord-tangent law allows us to define a rather more obscure algebraic structure, which we call an elliptic group, on the points of an elliptic curve.”

**Sources:**

- [Ilia Pirashvili, Elliptic groups and rings, arXiv:2201.05553v1 (2022)](https://arxiv.org/abs/2201.05553v1)

### Framed trees give unique polynomials

**Remember:** Two marked vertices remove the two choices in an affine coordinate.

*Rules out counterexamples.* MSC 14H57 (Dessins d'enfants theory). arXiv math.AG, math.NT. Level 4: research.

**Definition.** A tree dessin is a plane tree whose black and white vertices alternate along edges. A polynomial draws it as the preimage of the segment \[0,1\], with black vertices over 0 and white vertices over 1. A frame marks one black and one white vertex.

**Problem.** Each framed tree dessin is drawn by exactly one complex polynomial with finite critical values in {0,1} that puts the marked vertices at 0 and 1.

**How the definition helps.** The tree fixes its polynomial up to an affine change of variable z ↦ az + b (our own explanation). Placing the two marked vertices at 0 and 1 fixes a and b (our own explanation). Without marks, B(z) = 3z² − 2z³ and B(−z/2) represent the same tree.

**Paper or page:** [Three arithmetic sites](https://arxiv.org/abs/2003.01387). It says: “Every framed tree dessin T is isomorphic to the framed tree dessin D(B) of a unique (!) dynamical Belyi polynomial B.”

**Sources:**

- [Lieven Le Bruyn, Three arithmetic sites](https://arxiv.org/abs/2003.01387)

### Companion-matrix Higgs fields give the Hitchin fibration a section

**Remember:** A companion matrix realizes every characteristic polynomial.

*True by definition.* MSC 14H60 (Vector bundles on curves and their moduli), 14D20, 14H70. arXiv math.AG, math.DG. Level 4: research.

**Definition.** A Higgs bundle on a curve X with canonical bundle K is a vector bundle E with a map φ: E → E ⊗ K. Given sections aₖ ∈ H⁰(Kᵏ) for k = 1, …, n, take E = 𝒪 ⊕ K⁻¹ ⊕ … ⊕ K⁻⁽ⁿ⁻¹⁾. The companion Higgs field φ has identity maps just below the diagonal and the sections aₖ in its last column.

**Problem.** The Hitchin map sends a Higgs bundle of rank n to the coefficients of the characteristic polynomial of φ, which lie in ⊕ₖ H⁰(X, Kᵏ). On a curve of genus g ≥ 2 this map is surjective, and it even has an algebraic section.

**How the definition helps.** The characteristic polynomial of a companion matrix has the entries of its last column as coefficients, up to sign (our own). So every point (a₁, …, aₙ) of the base is hit. The work moves into stability: Hitchin shows that these Higgs bundles are stable, so the section lands in the moduli space (our own summary). For SLₙ one uses a square root of K to make the determinant trivial.

**Wikipedia:** [Hitchin system](https://en.wikipedia.org/wiki/Hitchin_system). It says: “The Hitchin fibration is the map from the moduli space of Hitchin pairs to characteristic polynomials, a higher genus analogue of the map Garnier used to define the spectral curves.”

**Sources:**

- [N. Hitchin, Lie groups and Teichmüller space, Topology 31 (1992) 449–473](https://doi.org/10.1016/0040-9383(92)90044-I)

### Parabolic slope gives Harder–Narasimhan strata for bundles with weighted flags

**Remember:** Count the flag weights in the slope.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14H60 (Vector bundles on curves and their moduli), 14D23. arXiv math.AG. Level 4: research.

**Definition.** A parabolic bundle on a curve is a vector bundle with a decreasing flag in the fiber at each marked point. The successive quotients of each flag carry strictly increasing weights in \[0,1). Its parabolic slope is the degree plus the sum of each weight times its quotient dimension, all divided by rank.

**Problem.** Each parabolic bundle has a Harder–Narasimhan filtration, whose successive quotients are semistable with strictly decreasing parabolic slopes. For fixed weights, the bundles of each Harder–Narasimhan type form a locally closed substack of the moduli stack.

**How the definition helps.** A parabolic bundle is semistable if no subbundle has larger parabolic slope, so parabolic slope defines the filtration and its types (our own). Ordinary slope ignores the flags (our own). The work is to show that the strata are locally closed substacks.

**Paper or page:** [Harder-Narasimhan stratification for the moduli stack of parabolic vector bundles](https://arxiv.org/abs/2101.08871v3), [Harder-Narasimhan stratification for the moduli stack of parabolic vector bundles](https://arxiv.org/abs/2101.08871v3). It says: “For every set of parabolic weights, we construct a Harder-Narasimhan stratification for the moduli stack of parabolic vector bundles on a curve. It is based on the notion of parabolic slope, introduced by Mehta and Seshadri.”

**Sources:**

- [Andres Fernandez Herrero, Harder-Narasimhan stratification for the moduli stack of parabolic vector bundles, arXiv:2101.08871 (2021)](https://arxiv.org/abs/2101.08871v3)
- [V. B. Mehta and C. S. Seshadri, Moduli of vector bundles on curves with parabolic structures, Mathematische Annalen (1980)](https://doi.org/10.1007/BF01420526)

### The oper condition makes an SL₂-oper's line subbundle a theta characteristic

**Remember:** Trivial determinant plus an isomorphic second fundamental form force L² = K.

*True by definition.* MSC 14H60 (Vector bundles on curves and their moduli), 34M45, 17B80. arXiv math.AG, math-ph. Level 4: research.

**Definition.** An SL₂-oper on a curve X is a rank-two bundle E with trivial determinant, a holomorphic connection ∇, and a line subbundle L. The oper condition says that the second fundamental form L → (E/L) ⊗ K, sending s to ∇s modulo L, is an isomorphism.

**Problem.** The line subbundle L of an SL₂-oper is a square root of the canonical bundle K. So every SL₂-oper picks out a theta characteristic of X.

**How the definition helps.** Trivial determinant gives E/L ≅ L⁻¹, and the oper condition gives L ≅ L⁻¹ ⊗ K, so L² ≅ K (our own). The second fundamental form is 𝒪-linear because ∇ obeys the Leibniz rule (our own). The deeper theorem is that SL₂-opers form an affine space over H⁰(K²), as projective structures do (our own).

**Wikipedia:** [Oper (mathematics)](https://en.wikipedia.org/wiki/Oper_%28mathematics%29). It says: “A G-oper on X is a triple (𝔉, ∇, 𝔉<sub>B</sub>) where 𝔉 is a principal G-bundle, ∇ is a connection on 𝔉 and 𝔉<sub>B</sub> is a B-reduction of 𝔉”

**Sources:**

- [V. Drinfeld, V. Sokolov, Lie algebras and equations of Korteweg–de Vries type, Journal of Soviet Mathematics 30 (1985) 1975–2036](https://doi.org/10.1007/BF02105860)

### Uniformization by loop groups identifies generalized theta functions with conformal blocks

**Remember:** Sections on a double quotient are invariant sections upstairs.

*True by definition.* MSC 14H60 (Vector bundles on curves and their moduli), 14D20, 81T40. arXiv math.AG, math-ph. Level 4: research.

**Definition.** Let X be a smooth projective curve and p a point, with 𝒪ₚ and 𝒦ₚ the formal power series and Laurent series at p. Uniformization writes the moduli stack of SLᵣ-bundles on X as the quotient of the affine Grassmannian SLᵣ(𝒦ₚ)/SLᵣ(𝒪ₚ) by the group SLᵣ(𝒪(X − p)). Here 𝒪(X − p) is the ring of regular functions on X − p.

**Problem.** Sections of the k-th power of the determinant line bundle on the moduli stack of SLᵣ-bundles on X are exactly the level k conformal blocks. These blocks are the linear forms on the level k vacuum representation of the affine Lie algebra that vanish on the image of 𝔰𝔩ᵣ ⊗ 𝒪(X − p).

**How the definition helps.** By uniformization, sections over the moduli stack are the sections over the affine Grassmannian that are invariant under SLᵣ(𝒪(X − p)) (our own summary). Sections of the k-th power over the affine Grassmannian form the dual of the level k vacuum representation. Invariance under the connected group becomes invariance under its Lie algebra, which is the definition of conformal blocks. The work moves into the uniformization theorem and this Borel–Weil type theorem.

**nLab:** [conformal block](https://ncatlab.org/nlab/show/conformal+block). It says: “From a point of view closer to number theory and geometric Langlands correspondence elements of conformal blocks are naturally thought of (Beauville-Laszlo 93) as generalized theta functions”

**Sources:**

- [Arnaud Beauville, Yves Laszlo, Conformal blocks and generalized theta functions, Communications in Mathematical Physics 164 (1994)](https://doi.org/10.1007/BF02101707)

### A trivial canonical bundle on T\*X gives the spectral genus by adjunction

**Remember:** Adjunction on a surface with trivial canonical bundle: K\_Σ is the normal bundle.

*True by definition.* MSC 14H70 (Relationships between algebraic curves and integrable systems), 14D20. arXiv math.AG. Level 4: research.

**Definition.** Let X be a curve of genus g with canonical bundle K. The spectral curve Σ of a rank-n Higgs bundle lies in the surface T\*X, the total space of K. It is the zero set of a section of π\*Kⁿ, where π: T\*X → X is the projection, and T\*X has trivial canonical bundle.

**Problem.** A smooth spectral curve of a rank-n Higgs bundle on a curve of genus g has genus n²(g − 1) + 1. This equals the dimension of the moduli of rank-n bundles and of the Hitchin base when g ≥ 2.

**How the definition helps.** Placing Σ in a surface with trivial canonical bundle makes the genus one line of adjunction, with no count of branch points by Riemann–Hurwitz (our own). Adjunction gives K\_Σ as the normal bundle π\*Kⁿ restricted to Σ, of degree n · n(2g − 2), so 2g\_Σ − 2 = n²(2g − 2) (our own). Riemann–Roch for H⁰(Kᵏ), k = 1, …, n, gives the same number for the dimension of the Hitchin base (our own).

**Wikipedia:** [Hitchin system](https://en.wikipedia.org/wiki/Hitchin_system). It says: “For trivial reasons these functions are algebraically independent, and some calculations show that their number is exactly half of the dimension of the phase space.”

**Sources:**

- [A. Beauville, M. S. Narasimhan, S. Ramanan, Spectral curves and the generalised theta divisor, J. reine angew. Math. 398 (1989) 169–179](https://doi.org/10.1515/crll.1989.398.169)

### Hitchin's Hamiltonians commute because they depend only on the Higgs field

**Remember:** Functions of momentum alone always Poisson-commute.

*True by definition. Confidence: medium.* MSC 14H70 (Relationships between algebraic curves and integrable systems), 14H60, 53D20. arXiv math.AG, math.SG. Level 4: research.

**Definition.** Hitchin's phase space is the cotangent bundle of the moduli space of stable bundles on a curve. It is a symplectic reduction, by the gauge group, of T\*𝒜, where 𝒜 is the affine space of holomorphic structures and the fibre coordinate is the Higgs field φ. The Hamiltonians pair tr(φᵏ) ∈ H⁰(Kᵏ) with classes in the Serre-dual space H¹(K¹⁻ᵏ).

**Problem.** Hitchin's Hamiltonians Poisson-commute on the cotangent bundle of the moduli space of stable bundles.

**How the definition helps.** Upstairs, each Hamiltonian is a gauge-invariant function of the fibre coordinate φ alone (our own). On the cotangent bundle of a vector space, two functions of the fibre coordinate alone have zero bracket. Brackets of gauge-invariant functions descend through symplectic reduction, so the Hamiltonians commute downstairs (our own). The work moves into the reduction picture and the count of independent Hamiltonians (our own).

**Wikipedia:** [Hitchin system](https://en.wikipedia.org/wiki/Hitchin_system). It says: “The nontrivial part is a proof of Poisson commutativity of these functions.”

**Sources:**

- [N. Hitchin, Stable bundles and integrable systems, Duke Mathematical Journal 54 (1987) 91–114](https://doi.org/10.1215/S0012-7094-87-05408-1)

### Seeing Higgs bundles as sheaves on the cotangent surface gives spectral data

**Remember:** A Higgs field is the action of the cotangent coordinate.

*True by definition.* MSC 14H70 (Relationships between algebraic curves and integrable systems), 14H60, 14H40. arXiv math.AG. Level 4: research.

**Definition.** A Higgs bundle on a curve X is a vector bundle E with a map φ: E → E ⊗ K, where K is the canonical bundle. Equivalently, it is a coherent sheaf F on the total space of K, finite over X, with pushforward E: the fibre coordinate acts on F as φ. The spectral curve Σ is the zero set of the characteristic polynomial of φ in the total space of K.

**Problem.** When Σ is integral, rank-n Higgs bundles with a given characteristic polynomial correspond one to one with torsion-free rank-one sheaves on Σ. For smooth Σ the Hitchin fibre is a torsor for the Jacobian of Σ.

**How the definition helps.** The Cayley–Hamilton theorem says that the characteristic polynomial kills φ, so the sheaf F is supported on Σ (our own). Since Σ → X has degree n and E has rank n, F has rank one on Σ (our own). The work goes into torsion-freeness and the inverse map by pushforward, which Beauville, Narasimhan and Ramanan check (our own summary).

**nLab:** [spectral curve](https://ncatlab.org/nlab/show/spectral+curve). It says: “A point in the cotangent bundle of this bundle is a stable vector bundle equipped with a 1-form valued endomorphism; to each such datum one associates a spectral curve.”

**Sources:**

- [A. Beauville, M. S. Narasimhan, S. Ramanan, Spectral curves and the generalised theta divisor, J. reine angew. Math. 398 (1989) 169–179](https://doi.org/10.1515/crll.1989.398.169)

### Saturation recovers torsion sections

**Remember:** A section is torsion when a multiple of its class lands in T.

*True by definition.* MSC 14J27 (Elliptic surfaces, elliptic or Calabi-Yau fibrations), 14J28. arXiv math.AG, math.NT. Level 4: research.

**Definition.** On a projective complex elliptic K3 surface, the Néron–Severi group is the group of divisor classes modulo algebraic equivalence. Let T be its subgroup generated by the zero section and every fiber component. The saturation of T consists of all classes D such that mD belongs to T for some positive integer m.

**Problem.** The sections of finite order form a group isomorphic to the saturation of T modulo T.

**How the definition helps.** Shioda’s theorem identifies the group of sections with Néron–Severi classes modulo T. A class in that quotient has finite order exactly when a positive multiple lies in T, that is, when it lies in the saturation (our own explanation).

**Paper or page:** [Elliptic fibrations on toric K3 hypersurfaces and mirror symmetry derived from Fano polytopes](https://arxiv.org/abs/2208.01465v2). It says: “Let MW(π, O)ₜₒᵣ be the torsion part of MW(π, O). Then, MW(π, O)ₜₒᵣ ≃ T̂/T.”

**Sources:** none listed.

### Trivial lattices reveal section rank

**Remember:** Remove the zero section and fiber classes to count independent sections.

*Makes the theorem clean to state or prove.* MSC 14J27 (Elliptic surfaces, elliptic or Calabi-Yau fibrations), 14J28. arXiv math.AG, math.NT. Level 4: research.

**Definition.** For a projective complex elliptic K3 surface with a zero section, the Néron–Severi group is the group of divisor classes modulo algebraic equivalence. The trivial lattice is its subgroup generated by the zero section and all fiber components.

**Problem.** The group of sections has rank equal to the rank of the Néron–Severi group minus the rank of the trivial lattice.

**How the definition helps.** Shioda’s theorem identifies the group of sections with the Néron–Severi group modulo the trivial lattice, so taking ranks gives the formula. The map restricts a divisor to the generic fiber and subtracts its degree times the zero section (our own explanation).

**Paper or page:** [Elliptic fibrations on toric K3 hypersurfaces and mirror symmetry derived from Fano polytopes](https://arxiv.org/abs/2208.01465v2). It says: “There is an isomorphism MW(π, O) ≃ NS(S)/T of groups.”

**Sources:** none listed.

### Translation-invariant line bundles make Fourier–Mukai turn convolution into tensor product

**Remember:** Line bundles that split over addition make the transform split convolutions.

*True by definition.* MSC 14K05 (Algebraic theory of abelian varieties), 14F08. arXiv math.AG. Level 4: research.

**Definition.** The dual abelian variety Â parametrizes the line bundles L on A with m\*L ≅ p\*L ⊗ q\*L, for the group law m and the projections p, q. The Poincaré bundle P on A × Â is the universal family. The Pontryagin product of F and G is the convolution F ∗ G = Rm\_\*(F ⊠ G).

**Problem.** Mukai's Fourier transform is S(F) = Rπ̂\_\*(π\*F ⊗ P), where π and π̂ are the projections from A × Â. It satisfies S(F ∗ G) ≅ S(F) ⊗ S(G) for objects F and G of Dᵇ(A), so it turns convolution into tensor product.

**How the definition helps.** The defining property of the line bundles in Â, with the seesaw principle, gives (m × 1)\*P ≅ P₁₃ ⊗ P₂₃ on A × A × Â (our own). The projection formula and flat base change then write both sides as one push-forward from A × A × Â (our own). The work moves into constructing Â and P, and into Mukai's theorem that S is an equivalence.

**Wikipedia:** [Dual abelian variety](https://en.wikipedia.org/wiki/Dual_abelian_variety), [Fourier–Mukai transform](https://en.wikipedia.org/wiki/Fourier%E2%80%93Mukai_transform). It says: “We define Pic⁰(A) ⊂ Pic(A) to be the subgroup of the Picard group consisting of line bundles L such that m\*L ≅ p\*L ⊗ q\*L, where m, p, q are the multiplication and projection maps”

**Sources:**

- [Shigeru Mukai, Duality between D(X) and D(X̂) with its application to Picard sheaves, Nagoya Mathematical Journal 81 (1981) 153–175](https://doi.org/10.1017/S002776300001922X)

### Néron models survive smooth pullback

**Remember:** Smooth tests over the new base are smooth tests over the old one.

*True by definition.* MSC 14K15 (Arithmetic ground fields for abelian varieties), 14G20. arXiv math.AG, math.NT. Level 4: research.

**Definition.** Let U be schematically dense in S and let X be smooth over U. A Néron model is a smooth separated S-space N with an identification of its restriction over U with X. For every smooth S-space Y, every U-map Yᵤ → X extends uniquely to an S-map Y → N.

**Problem.** Let N be the Néron model over S of a smooth space over U, and let S′ → S be smooth. Then the pullback of N to S′ is the Néron model over S′ of the pulled-back space.

**How the definition helps.** The original extension property applies because every smooth S′-space is smooth over S (our own). Pair the unique extension to N with the structure map to S′. This gives the unique extension to the fiber product.

**Paper or page:** [Néron models of Jacobians over bases of arbitrary dimension](https://arxiv.org/abs/2103.06917v3). It says: “If X is the Néron model of Xᵤ, then X′ is the Néron model of Xᵤ′.”

**Sources:**

- [Néron models of Jacobians over bases of arbitrary dimension](https://arxiv.org/abs/2103.06917v3)

### Cartier duality for Gestalten is a perfect duality with no finiteness condition

**Remember:** The dual is the maps into GL<sub>1</sub>, and GL<sub>1</sub> remembers invertible objects at every level.

*Makes the theorem clean to state or prove.* MSC 14L15 (Group schemes), 14A30, 55P42. arXiv math.AG, math.AT. Level 4: research.

**Definition.** Fix a Gestalt X. A spectrum object over X is a sequence M<sub>0</sub>, M<sub>1</sub>, … of commutative group objects in Gestalten over X with M<sub>n</sub> the loop object of M<sub>n+1</sub>. The spectrum object GL<sub>1</sub> sends a Gestalt Y to the invertible objects of each level of O(Y): invertible functions, line bundles, invertible sheaves of categories, and so on. The Cartier dual M\* of M is the internal object of maps from M to GL<sub>1</sub>.

**Problem.** Let M be a spectrum object whose terms are all n-étale over X for some n. Then M\* exists and is again of this kind, and the map from M to the dual of M\* is an isomorphism (Scholze–Stefanich). The functor M ↦ M\* is an equivalence between the n-étale spectrum objects and the opposite of the n-proper ones. For example, over the Gestalt of D(𝕊), modules over the sphere spectrum, ℤ is Cartier dual to G<sub>m</sub>, the Gestalt of 𝕊\[t, t⁻¹\].

**How the definition helps.** Classical Cartier duality needs finite flat group schemes, and Pontryagin duality needs locally compact groups (our own). Here the only condition is n-étale for some n. Two choices make this possible: spectrum objects in place of groups, so that the classifying objects of a group are included, and a target GL<sub>1</sub> that has a term at every categorical level. Given the equivalence, biduality takes three lines: maps from N to the double dual of M are pairings of N and M\* into GL<sub>1</sub>, which are maps from M\* to N\*, which are maps from N to M. The work is in the equivalence, which the notes prove in Lectures XI and XII. Its first step shows that the maps from an n-suave group G to the level-n part of GL<sub>1</sub> form the n-affine Gestalt of the homology of G at level n, made into an algebra by the group law.

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “We note that this result imposes virtually no finiteness hypothesis on M!”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)

### Right-invariant derivations are determined by their values at the identity

**Remember:** Evaluate at the identity and use translations to recover the rest.

*True by definition.* MSC 14L15 (Group schemes), 17B45, 18M05. arXiv math.RT, math.AG. Level 4: research.

**Definition.** Let G be an affine group scheme over a symmetric tensor category, with coordinate ring O(G), coproduct Δ and counit η, which evaluates at the identity. A map β from X ⊗ O(G) to O(G) is right invariant if it commutes with right translation: Δ ∘ β = (β ⊗ 1) ∘ (1 ⊗ Δ).

**Problem.** A right-invariant map β is recovered from η ∘ β by the formula β = ((η ∘ β) ⊗ 1) ∘ (1 ⊗ Δ). So a right-invariant derivation is determined by its value at the identity.

**How the definition helps.** Apply η ⊗ 1 to the invariance equation, and the counit law (η ⊗ 1) ∘ Δ = 1 turns it into the formula (our own reading). The restricted Lie algebra structure on the tangent space takes separate work.

**Paper or page:** [Group schemes and their Lie algebras over a symmetric tensor category](https://arxiv.org/abs/2507.02031v1). It says: “If βₓ : X ⊗ O(G) → O(G) is right invariant then βₓ can be recovered from η ∘ βₓ via the formula”

**Sources:**

- [Dave Benson, Julia Pevtsova, Group schemes and their Lie algebras over a symmetric tensor category, arXiv:2507.02031 (2025)](https://arxiv.org/abs/2507.02031v1)

### The dot action centered at −ρ makes Bott's theorem one formula

**Remember:** Shift by ρ, reflect, shift back: that weight carries the cohomology.

*Makes the theorem clean to state or prove.* MSC 14M15 (Grassmannians, Schubert varieties, flag manifolds), 22E46, 17B56. arXiv math.RT, math.AG. Level 4: research.

**Definition.** Let G be a complex semisimple group with Borel subgroup B and Weyl group W. The dot action of W on weights is w·λ = w(λ+ρ) − ρ, where ρ is half the sum of the positive roots. It is the usual reflection action moved so that its center is −ρ.

**Problem.** For an integral weight λ, the line bundle L(λ) on G/B from the character −λ of B has no cohomology if λ+ρ lies on a reflecting wall. Otherwise a unique w makes w·λ dominant, and the only cohomology is the dual irreducible module of highest weight w·λ, in degree ℓ(w), the length of w.

**How the definition helps.** With the dot action, the two cases become one test: either a dot reflection fixes λ, or one Weyl element moves λ by the dot action to a dominant weight. Without it, the statement needs a list of shifted chambers. Bott’s computation, or Demazure’s short proof, supplies the cohomology.

**Wikipedia:** [Borel–Weil–Bott theorem](https://en.wikipedia.org/wiki/Borel%E2%80%93Weil%E2%80%93Bott_theorem). It says: “For any integral weight λ and w in the Weyl group W, we set w\*λ := w(λ+ρ)−ρ, where ρ denotes the half-sum of positive roots of G.”

**Sources:**

- [R. Bott, Homogeneous vector bundles, Ann. of Math. 66 (1957) 203–248](https://doi.org/10.2307/1969996)

### Betti-number h-vectors make unimodality a consequence of hard Lefschetz

**Remember:** The h-vector of a polytope is its toric variety's Betti numbers.

*True by definition.* MSC 14M25 (Toric varieties, Newton polyhedra, Okounkov bodies), 52B05, 52B20. arXiv math.AG, math.CO. Level 4: research.

**Definition.** For a rational simplicial polytope with projective toric variety X, the h-vector entry hₖ is the dimension of the degree-2k rational cohomology of X. The usual definition computes hₖ from the face numbers, which gives no reason for inequalities.

**Problem.** The h-vector of a simplicial n-polytope rises weakly up to its middle entry: h₀ ≤ h₁ ≤ … up to index ⌊n/2⌋. This is part of the necessity half of the g-theorem.

**How the definition helps.** The h-vector rises because, by hard Lefschetz, a hyperplane class maps each even degree below the middle injectively into the next (our own). Moving the vertices slightly makes any simplicial polytope rational with the same faces, so rationality costs nothing (our own). The work went into hard Lefschetz for this mildly singular variety and into reading its Betti numbers off the polytope (our own).

**Wikipedia:** [Dehn–Sommerville equations](https://en.wikipedia.org/wiki/Dehn%E2%80%93Sommerville_equations). It says: “Richard Stanley gave an interpretation of the components of the h-vector of a simplicial convex polytope P in terms of the projective toric variety X associated with (the dual of) P.”

**Sources:**

- [R. P. Stanley, The number of faces of a simplicial convex polytope, Advances in Mathematics 35 (1980) 236–238](https://doi.org/10.1016/0001-8708(80)90050-X)

### A scheme structure on cactus varieties compares them with catalecticant equations

**Remember:** Take spans in families, including families over bases with nilpotents.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14N07 (Secant varieties, tensor rank, varieties of sums of powers), 14C05. arXiv math.AG. Level 4: research.

**Definition.** For projective X, consider all finite flat families of degree-r subschemes of X, allowing arbitrary base schemes. The r-th cactus scheme is the scheme-theoretic closure of the union of their relative linear spans in the ambient projective space (our own).

**Problem.** Take a Veronese variety of high degree, the image of projective space under all monomials of a fixed degree. Outside the (r−1)-th cactus variety, its r-th cactus scheme equals the zero scheme of suitable catalecticant minors, minors of matrices built from the coefficients of a form.

**How the definition helps.** Once the cactus variety is a scheme, the comparison can be an equality of schemes, since a set cannot tell an equation from its square (our own). The relative spans over non-reduced bases give the nilpotent structure. The work is to compare these spans with the determinantal equations.

**Paper or page:** [Cactus scheme, catalecticant minors, and scheme theoretic equations](https://arxiv.org/abs/2410.21908v1). It says: “In this article, we equip the cactus variety with a scheme structure, via "relative linear spans" of families of finite schemes over a potentially non-reduced base.”

**Sources:**

- [Jarosław Buczyński, Hanieh Keneshlou, Cactus scheme, catalecticant minors, and scheme theoretic equations, arXiv:2410.21908 (2024)](https://arxiv.org/abs/2410.21908v1)

### A Calabi–Yau threefold makes moduli of stable sheaves have virtual dimension zero

**Remember:** On a Calabi–Yau threefold, obstructions are dual to deformations and cancel them.

*True by definition.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 14D20, 14J32. arXiv math.AG. Level 4: research.

**Definition.** A Calabi–Yau threefold Y has trivial canonical bundle ω<sub>Y</sub> ≅ 𝒪<sub>Y</sub>. So Serre duality reads Extⁱ(E, F) ≅ Ext³⁻ⁱ(F, E)<sup>∨</sup>, which says that Dᵇ(Y) is a 3-Calabi–Yau category. First-order deformations of a sheaf E lie in Ext¹(E, E), and obstructions lie in Ext²(E, E).

**Problem.** On a Calabi–Yau threefold, the moduli space of stable sheaves with fixed Chern character has virtual dimension zero. When stable equals semistable, the space is proper, and the Donaldson–Thomas invariant, the degree of its virtual class, is an integer.

**How the definition helps.** The virtual dimension is dim Ext¹(E, E) − dim Ext²(E, E), and the duality makes these equal (our own). The work moves into Thomas's perfect obstruction theory on the moduli space, built from trace-free Ext groups. It also needs properness of the moduli space.

**Wikipedia:** [Donaldson–Thomas theory](https://en.wikipedia.org/wiki/Donaldson%E2%80%93Thomas_theory). It says: “Now because Y is Calabi–Yau, Serre duality implies Ext²(ℰ,ℰ) ≅ Ext¹(ℰ,ℰ⊗ω<sub>Y</sub>)<sup>∨</sup> ≅ Ext¹(ℰ,ℰ)<sup>∨</sup> which gives a perfect obstruction theory of dimension 0.”

**Sources:**

- [Richard P. Thomas, A holomorphic Casson invariant for Calabi–Yau 3-folds, and bundles on K3 fibrations, Journal of Differential Geometry 54 (2000) 367–438](https://doi.org/10.4310/jdg/1214341649)

### Behrend's weighted Euler characteristic makes Donaldson–Thomas counts independent of the obstruction theory

**Remember:** The weight sees only the scheme, so the count does too.

*True by definition.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 14B05, 32S55. arXiv math.AG. Level 4: research.

**Definition.** The Behrend function ν<sub>M</sub> of a scheme M is an integer-valued constructible function built from M alone. It is the local Euler obstruction of a cycle made from the intrinsic normal cone of M. If M is locally the critical locus of f on a smooth n-dimensional space, then ν<sub>M</sub>(p) = (−1)ⁿ(1 − χ(F<sub>p</sub>)), with F<sub>p</sub> the Milnor fibre of f at p.

**Problem.** For a proper scheme M with a symmetric obstruction theory, the virtual count ∫<sub>\[M\]<sup>vir</sub></sup> 1 equals the weighted Euler characteristic χ(M, ν<sub>M</sub>) = Σ<sub>k</sub> k·χ({ν<sub>M</sub> = k}). In particular, any two symmetric obstruction theories on M give the same count.

**How the definition helps.** The weighted Euler characteristic never mentions the obstruction theory, so the independence is immediate (our own). The work went into Behrend's theorem that the two sides agree (our own). Its proof uses microlocal geometry: for a symmetric theory, the obstruction cone is a conic Lagrangian cycle in the cotangent bundle (our own).

**Wikipedia:** [Donaldson–Thomas theory](https://en.wikipedia.org/wiki/Donaldson%E2%80%93Thomas_theory), [Behrend function](https://en.wikipedia.org/wiki/Behrend_function). It says: “The Donaldson–Thomas invariant of the moduli space M is equal to the weighted Euler characteristic of M. The weight function associates to every point in M an analogue of the Milnor number of a hyperplane singularity.”

**Sources:**

- [K. Behrend, Donaldson–Thomas type invariants via microlocal geometry, Ann. of Math. 170 (2009) 1307–1338](https://doi.org/10.4007/annals.2009.170.1307)

### Central differences give genus recursions

**Remember:** Shift t both ways by λ/2π; odd derivatives cancel.

*True by definition.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 81T30. arXiv math.AG. Level 4: research.

**Definition.** The resolved conifold is the total space of two copies of the degree minus one line bundle over the projective line. Let Fᵍ(t) be the generating series of its positive-degree genus-g curve counts, with degree d weighted by exp(2πidt). The free energy puts all genera in one series, the sum of λ²ᵍ⁻²Fᵍ(t) over g ≥ 0.

**Problem.** Put D = (1/2π)d/dt. For g ≥ 1, the sum over 1 ≤ j ≤ g + 1 of D²ʲFᵍ⁺¹⁻ʲ divided by (2j)! equals zero.

**How the definition helps.** The difference equation for the resolved conifold shifts t by ±λ/(2π) in the free energy, and adding the two shifts cancels the odd derivatives (our own). Collecting the terms of order λ²ᵍ gives the stated sum, since only the second derivative involves genus g (our own).

**Paper or page:** [Intrinsic non-perturbative topological strings](https://arxiv.org/abs/2102.07776v2). It says: “For every g ≥ 1 the difference equation gives a recursive differential equation”

**Sources:**

- [Intrinsic non-perturbative topological strings](https://arxiv.org/abs/2102.07776v2)

### Cohomological field theories let semisimple theories be rebuilt from genus zero

**Remember:** Gromov–Witten theory without the target, only the gluing rules.

*Makes the theorem clean to state or prove.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 53D45, 14H10. arXiv math.AG. Level 4: research.

**Definition.** A cohomological field theory on a vector space V with a pairing assigns classes to the moduli spaces of stable curves of every genus. The classes must be symmetric and compatible with the maps that glue curves at nodes. It is semisimple when its genus-zero product is semisimple.

**Problem.** Every homogeneous semisimple cohomological field theory is determined by its genus-zero part, through Givental's translation and R-matrix actions (Teleman). So the higher-genus Gromov–Witten invariants of projective spaces are determined by genus-zero data.

**How the definition helps.** The axioms ask only for compatibility with gluing, so Givental's group acts on all such theories (our own). Teleman showed that this action is free and transitive, so every target with semisimple quantum cohomology is covered (our own). The work went into Teleman's proof, which uses the Madsen–Weiss theorem on the stable cohomology of moduli of curves (our own).

**Paper or page:** [Relations on $\\overline M<sub>g,n</sub>$ via equivariant Gromov-Witten theory of $\\mathbb P<sup>1$</sup>](https://arxiv.org/abs/1509.08421v3), [Shifted Witten classes and topological recursion](https://arxiv.org/abs/2203.16523v2). It says: “In cohomology, the R-matrix action is free and transitive on the space of semisimple CohFTs based on a given Frobenius algebra.”

**Sources:**

- [M. Kontsevich and Yu. Manin, Gromov–Witten classes, quantum cohomology, and enumerative geometry, Comm. Math. Phys. 164 (1994) 525–562](https://doi.org/10.1007/BF02101490)
- [C. Teleman, The structure of 2D semi-simple field theories, Invent. Math. 188 (2012) 525–588](https://doi.org/10.1007/s00222-011-0352-5)

### Convexity removes genus-zero bundle obstructions

**Remember:** When first cohomology vanishes, sections make an ordinary bundle.

*Rules out counterexamples.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)). arXiv math.AG. Level 4: research.

**Definition.** A genus-zero stable map to X is a map f from a marked nodal curve C of genus zero, with finitely many symmetries. A vector bundle E on X is convex if H¹(C, f\*E) = 0 for every such map. Then the spaces H⁰(C, f\*E) form a vector bundle E₀ over each moduli space of such maps with fixed marks and curve class (our own).

**Problem.** Let a regular section of a convex bundle E on a smooth complex projective variety X cut out a smooth locus Y of expected codimension. In genus zero, the virtual cycles from Y push forward and sum to the virtual cycle of X capped with the top Chern class of E₀.

**How the definition helps.** Since H¹ vanishes, the spaces H⁰(C, f\*E) have constant dimension, which makes E₀ a vector bundle (our own). The given section of E induces a section of E₀ that vanishes exactly on maps into Y (our own). The virtual zero locus theorem then gives the top Chern class formula (our own). Without convexity, the identity map of the projective line has H¹(ℙ¹, O(−2)) ≠ 0 (our own).

**Paper or page:** [Quantum Lefschetz without curves](https://arxiv.org/abs/2403.01011v1). It says: “When the complex is a single bundle we recover results of Kim-Kresch-Pantev.”

**Sources:**

- [Coates and Givental, Quantum Riemann–Roch, Lefschetz and Serre](https://doi.org/10.4007/annals.2007.165.15)

### Defining Donaldson–Thomas invariants by a virtual class makes them deformation invariant

**Remember:** Virtual classes specialize in families, so the count stays fixed.

*True by definition.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 14J32, 14D20. arXiv math.AG. Level 4: research.

**Definition.** Thomas defined the Donaldson–Thomas invariant of a proper moduli space M of stable sheaves on a Calabi–Yau threefold as ∫<sub>\[M\]<sup>vir</sub></sup> 1. The virtual class comes from the obstruction theory given by Ext groups of the sheaves.

**Problem.** For a smooth family Y<sub>t</sub> of Calabi–Yau threefolds, Thomas's invariants do not depend on t.

**How the definition helps.** The Ext groups define an obstruction theory relative to the base of the family. Its virtual class restricts to the virtual class of each fibre, so the degree is locally constant in t (our own). The work went into the relative obstruction theory and into properness of the family of moduli spaces (our own). Behrend's weighted Euler characteristic gives the same number but has no evident reason to be deformation invariant (our own).

**Wikipedia:** [Donaldson–Thomas theory](https://en.wikipedia.org/wiki/Donaldson%E2%80%93Thomas_theory). It says: “It was proved by Thomas that for a smooth family Y<sub>t</sub> the invariant defined above does not change.”

**Sources:**

- [R. P. Thomas, A holomorphic Casson invariant for Calabi–Yau 3-folds, and bundles on K3 fibrations, J. Differential Geom. 54 (2000) 367–438](https://doi.org/10.4310/jdg/1214341649)
- [K. Behrend, B. Fantechi, The intrinsic normal cone, Invent. Math. 128 (1997) 45–88](https://doi.org/10.1007/s002220050136)

### Degree-zero division matches stable pairs

**Remember:** Divide out freely moving points before comparing curve counts.

*Makes the theorem clean to state or prove.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 81T30. arXiv math.AG. Level 4: research.

**Definition.** The Donaldson–Thomas series of a threefold counts its one-dimensional subschemes, which are curves with extra points. The reduced Donaldson–Thomas series is this series divided by its degree-zero series, which counts only points. The denominator has constant coefficient one.

**Problem.** Let X be a toric Calabi–Yau three-orbifold with transverse type A singularities. For curve classes whose generic stabilizer representations are multiples of the regular representation, the reduced Donaldson–Thomas series equals the stable-pair series.

**How the definition helps.** Division removes the factor from points that move freely, which stable pairs never count, so both sides count only curves (our own). The proof compares normalized local series at torus fixed points and glues their contributions (our own).

**Paper or page:** [The orbifold DT/PT vertex correspondence](https://arxiv.org/abs/2302.02342v4). It says: “DT′ₘᵣ(𝒳) = PTₘᵣ(𝒳).”

**Sources:**

- [The orbifold DT/PT vertex correspondence](https://arxiv.org/abs/2302.02342v4)
- [Maulik, Nekrasov, Okounkov and Pandharipande, Gromov–Witten theory and Donaldson–Thomas theory, I](https://doi.org/10.1112/s0010437x06002302)

### Givental's Lagrangian cone makes mirror theorems a membership statement

**Remember:** All genus-zero invariants become one shape in a symplectic space.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 14J33, 53D45. arXiv math.AG. Level 4: research.

**Definition.** The genus-zero descendant potential of X is the generating function of its genus-zero Gromov–Witten invariants with ψ-class insertions. Givental's Lagrangian cone of X is the graph of the differential of this potential, inside a symplectic space of Laurent series in z.

**Problem.** Mirror theorems take the form: an explicit hypergeometric series, the I-function, lies on the cone of X. In good cases the J-function, which carries the genus-zero invariants, then follows by a change of variables called the mirror map.

**How the definition helps.** The string equation, dilaton equation and topological recursion make the graph a cone whose tangent spaces T satisfy zT ⊂ T. So one explicit point of the cone determines nearby points (our own). A mirror theorem thus becomes one membership check plus a change of variables; in general a Birkhoff factorization is also needed (our own). The work went into showing that the I-function lies on the cone, often by torus localization (our own).

**Paper or page:** [Wall Crossing and the Fourier-Mukai Transform for Grassmann Flops](https://arxiv.org/abs/2404.12303v2), [Relative quantum cohomology under birational transformations](https://arxiv.org/abs/2204.00509v1). It says: “The function I<sub>X±</sub>(Q, q±, −z) lies in the 𝕋-equivariant Lagrangian cone L<sub>X±</sub>.”

**Sources:**

- [T. Coates and A. Givental, Quantum Riemann–Roch, Lefschetz and Serre, Ann. of Math. 165 (2007) 15–53](https://doi.org/10.4007/annals.2007.165.15)

### Gopakumar–Vafa invariants are defined so that integrality becomes statable

**Remember:** Subtract the multiple-cover noise and integers remain.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 53D45, 14J32. arXiv math.AG, math.SG. Level 4: research.

**Definition.** Gopakumar–Vafa invariants are defined from Gromov–Witten invariants by removing the known contributions of multiple covers and of ghost handles through one fixed universal formula. In genus zero this is the multiple-cover formula, which gives a degree-k cover of a rigid curve the weight 1/k³.

**Problem.** Gopakumar–Vafa invariants are integers, although Gromov–Witten invariants are only rational. Ionel and Parker proved this in all genera for symplectic Calabi–Yau threefolds, and in genus zero for semi-positive targets.

**How the definition helps.** The definition strips the multiple-cover contributions off by a fixed formula, so integrality is a clean statement about what remains (our own). The removed fractions are the Aspinwall–Morrison terms 1/k³ (our own). The work went into Ionel and Parker's cluster decomposition of the moduli spaces (our own).

**Paper or page:** [Integrality of genus zero Gopakumar-Vafa type invariants of semi-positive varieties](https://arxiv.org/abs/2312.01413v2). It says: “Let X be a semi-positive variety and γᵢ ∈ H<sup>2\*</sup>(X;Z) be cohomology classes with even degree. The invariants GV\_β(γ₁,…,γₙ) are integers.”

**Sources:**

- [E.-N. Ionel and T. H. Parker, The Gopakumar–Vafa formula for symplectic manifolds, Ann. of Math. 187 (2018) 1–64](https://doi.org/10.4007/annals.2018.187.1.1)

### Logarithmic types split degeneration counts

**Remember:** Keep contact orders to split a limiting count by type.

*Makes the theorem clean to state or prove.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 53D45. arXiv math.AG. Level 4: research.

**Definition.** The type of a logarithmic map records its decorated graph: domain components, target strata, curve classes and contact orders along branches. A tropical realization of a type is a compatible choice of vertex positions and nonnegative edge lengths (our own). A type is rigid if, with the base length fixed to one, it has exactly one tropical realization (our own).

**Problem.** Fix the genus, marks and curve class, and take the virtual class of logarithmic maps to the central fiber of a degeneration. This class, which gives the expected counts, equals the sum over rigid types of their pushed-forward virtual classes, each with a positive rational weight.

**How the definition helps.** Each limiting map has a type, and the rigid types index the terms of the sum (our own). The degeneration formula supplies the weights and proves the equality of cycles.

**Paper or page:** [Gromov-Witten theory, degenerations, and the tautological ring](https://arxiv.org/abs/2510.04779v1). It says: “The constant mγ is a positive rational number.”

**Sources:**

- [Gromov-Witten theory, degenerations, and the tautological ring](https://arxiv.org/abs/2510.04779v1)

### Multiple covers isolate primitive counts

**Remember:** Li₃ packs a curve with all its multiple covers.

*True by definition.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 81T30. arXiv math.AG. Level 4: research.

**Definition.** Let F(q) be the positive-degree genus-zero curve series of the resolved conifold. Its genus-zero Gopakumar–Vafa numbers n<sub>d</sub> are the coefficients in F(q) = ∑<sub>d≥1</sub> n<sub>d</sub> Li₃(qᵈ), where Li₃(z) = ∑<sub>k≥1</sub> zᵏ/k³.

**Problem.** For the resolved conifold, the genus-zero Gopakumar–Vafa number is one in degree one and zero in every higher degree.

**How the definition helps.** The genus-zero series is exactly Li₃(q), so n₁ = 1 and every other n<sub>d</sub> = 0 (our own). The coefficients are unique because Li₃(qᵈ) starts in degree d with coefficient 1 (our own). The work goes into the multiple-cover computation for maps to the exceptional curve (our own).

**Paper or page:** [Intrinsic non-perturbative topological strings](https://arxiv.org/abs/2102.07776v2). It says: “F̃₀(t) = Li₃(q).”

**Sources:**

- [Aspinwall and Morrison, Topological field theory and rational curves](https://doi.org/10.1007/bf02096768)
- [Intrinsic non-perturbative topological strings](https://arxiv.org/abs/2102.07776v2)

### On smooth moduli spaces the virtual class is the obstruction Euler class

**Remember:** Smooth but too big: cap with the obstruction bundle's top Chern class.

*True by definition.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 14C17, 14D23. arXiv math.AG. Level 4: research.

**Definition.** A perfect obstruction theory on M is a two-term complex E with a map to the cotangent complex of M. The map is an isomorphism on h⁰ and onto on h⁻¹. The virtual class intersects the intrinsic normal cone of M, placed inside the vector bundle stack of E, with its zero section (Behrend–Fantechi).

**Problem.** If M is smooth and the obstruction sheaf Ob = h¹(E<sup>∨</sup>) is a vector bundle, then \[M\]<sup>vir</sup> = c<sub>top</sub>(Ob) ∩ \[M\]. For example, on M̄<sub>1,1</sub>(X,0) = M̄<sub>1,1</sub> × X the obstruction bundle is 𝔼<sup>∨</sup> ⊠ T<sub>X</sub>, where 𝔼 is the Hodge bundle.

**How the definition helps.** On smooth M the intrinsic normal cone is the classifying stack of T<sub>M</sub>. So inside E₁ = (E⁻¹)<sup>∨</sup> the cone is just the image of E₀ = (E⁰)<sup>∨</sup> (our own). Intersecting it with the zero section gives the top Chern class of E₁/E₀ = Ob (our own). The work went into building the intrinsic normal cone and proving it does not depend on local embeddings (our own).

**nLab:** [virtual fundamental class](https://ncatlab.org/nlab/show/virtual+fundamental+class). It says: “The virtual fundamental class is the top Chern class of the obstruction bundle (cap the topological fundamental class).”

**Wikipedia:** [Normal cone (algebraic geometry)](https://en.wikipedia.org/wiki/Normal_cone_%28algebraic_geometry%29). It says: “In particular, if X is smooth, then ℭ<sub>X</sub> = 𝔑<sub>X</sub> = B T<sub>X</sub> is the classifying stack of the tangent bundle T<sub>X</sub>, which is a commutative group scheme over X.”

**Sources:**

- [K. Behrend, B. Fantechi, The intrinsic normal cone, Invent. Math. 128 (1997) 45–88](https://doi.org/10.1007/s002220050136)

### Packaging intersection numbers in one generating function makes Witten's conjecture statable

**Remember:** One function holds every intersection number of every genus.

*Makes the theorem clean to state or prove.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 14H10, 37K10. arXiv math.AG. Level 4: research.

**Definition.** Witten's free energy F is the generating function of all intersection numbers of ψ-classes on the moduli spaces of stable curves, in all genera. The ψ-class at a marked point is the first Chern class of the line of cotangent vectors there.

**Problem.** The function exp F is a tau function of the KdV hierarchy, a classical family of integrable differential equations; Kontsevich proved this. Together with the string equation, this determines every intersection number from ⟨τ₀³⟩ = 1.

**How the definition helps.** With all numbers in one function, the whole family of recursions becomes a single classical integrable hierarchy (our own). The string and dilaton equations become simple linear differential equations for F (our own). The work went into Kontsevich's proof with ribbon graphs and a matrix integral (our own).

**Wikipedia:** [Witten conjecture](https://en.wikipedia.org/wiki/Witten_conjecture). It says: “Witten's conjecture states that the partition function Z = exp F is a τ-function for the KdV hierarchy”

**Sources:**

- [M. Kontsevich, Intersection theory on the moduli space of curves and the matrix Airy function, Comm. Math. Phys. 147 (1992) 1–23](https://doi.org/10.1007/BF02099526)

### Purity excludes isolated stable-pair points

**Remember:** Any points a stable pair records must lie on its curve.

*Rules out counterexamples.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)). arXiv math.AG. Level 4: research.

**Definition.** On a smooth projective threefold, a stable pair consists of a coherent sheaf F supported on a curve and a section s. Require that the section generate F except at finitely many points. Also require purity, meaning that F contains no nonzero subsheaf supported on finitely many points.

**Problem.** The local functions killing s form the same ideal as the local functions killing all of F. Thus the section defines the full support curve, including its scheme structure.

**How the definition helps.** If a local function kills s, its image on F is a subsheaf supported where s fails to generate F (our own). Purity makes that finite subsheaf zero, and every function killing F also kills s (our own). Without purity, appending a skyscraper sheaf at an isolated point enlarges the support while leaving the section unchanged (our own).

**Paper or page:** [Explicit formulae for rank zero DT invariants and the OSV conjecture](https://arxiv.org/abs/2203.10617v1). It says: “$F$ is a \\emph {pure} 1-dimensional sheaf, and $s \\colon \\mathcal O \_X \\rightarrow F$ has zero-dimensional cokernel.”

**Sources:**

- [Pandharipande and Thomas, Curve counting via stable pairs in the derived category](https://doi.org/10.1007/s00222-009-0203-9)

### Quadratically enriched curve counts recover complex and real counts at once

**Remember:** Count curves with quadratic forms instead of numbers.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 14F42, 14P25. arXiv math.AG. Level 4: research.

**Definition.** A quadratically enriched count of rational curves on a del Pezzo surface over a field k weights each curve by a quadratic form. The weights add up in the Grothendieck–Witt group, the group of quadratic forms over k.

**Problem.** The rank of the enriched count is the complex Gromov–Witten invariant. Over the real numbers its signature is Welschinger's signed count of real rational curves through real points.

**How the definition helps.** A quadratic form has a rank and, over the real numbers, a signature, so one invariant holds both counts (our own). Without signs, the number of real curves through real points depends on the points, so no plain real count is invariant (our own). The work went into showing that the enriched count does not depend on the points, using motivic degree theory (our own).

**Paper or page:** [Welschinger--Witt invariants](https://arxiv.org/abs/2509.04172v1). It says: “For any A ∈ Et<sub>n</sub>(K), the rank of Q̂<sub>X,D,K</sub>(A) is equal to the corresponding Gromov–Witten invariant GW<sub>X<sub>K</sub></sub>(D<sub>K</sub>) ∈ N.”

**Sources:**

- [J.-Y. Welschinger, Invariants of real symplectic 4-manifolds and lower bounds in real enumerative geometry, Invent. Math. 162 (2005) 195–234](https://doi.org/10.1007/s00222-005-0445-0)

### Representable maps exclude extra stabilizers

**Remember:** The source cannot carry more symmetry than its image.

*Rules out counterexamples.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 14D23. arXiv math.AG. Level 4: research.

**Definition.** A map of orbifolds is representable if it maps each point’s symmetry group injectively into the symmetry group of its image. Curve counts in an orbifold use representable maps from twisted curves, curves with finite symmetry groups at marks and nodes.

**Problem.** A representable map from a twisted curve to an ordinary scheme has trivial symmetry groups at every mark and node.

**How the definition helps.** Injectivity forces each domain group to be trivial because a scheme has trivial point symmetry groups (our own). Without representability, one can put a cyclic symmetry group of any order at a mark of a three-marked sphere mapping to a point (our own).

**Paper or page:** [Intrinsic mirror symmetry and Frobenius structure theorem via Gromov-Witten theory of root stacks](https://arxiv.org/abs/2403.05376v1). It says: “We further require the top horizontal morphism to be representable.”

**Sources:**

- [Abramovich, Graber and Vistoli, Gromov-Witten theory of Deligne-Mumford stacks](https://doi.org/10.1353/ajm.0.0017)

### Smooth spaces with symmetric obstruction theories count the signed Euler characteristic

**Remember:** Obstructions are the cotangent bundle, so count (−1)ⁿχ.

*True by definition.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 14C17. arXiv math.AG. Level 4: research.

**Definition.** A perfect obstruction theory on M is a two-term complex E of vector bundles with a map to the cotangent complex of M. The map is an isomorphism on h⁰ and onto on h⁻¹. The theory is symmetric when it has an isomorphism E ≅ E<sup>∨</sup>\[1\] that equals its own shifted dual.

**Problem.** Let M be smooth and proper of dimension n, with a symmetric obstruction theory. Then its virtual count is ∫<sub>\[M\]<sup>vir</sub></sup> 1 = (−1)ⁿ χ(M), where χ is the topological Euler characteristic.

**How the definition helps.** Symmetry makes the obstruction sheaf h¹(E<sup>∨</sup>) equal to h⁰(E), which is the cotangent sheaf Ω<sub>M</sub>. On smooth M the virtual class is the top Chern class of the obstruction bundle, here Ω<sub>M</sub> (our own). Since c<sub>n</sub>(Ω<sub>M</sub>) = (−1)ⁿ c<sub>n</sub>(T<sub>M</sub>), the Gauss–Bonnet theorem gives (−1)ⁿ χ(M) (our own). The work went into Behrend's theorem, which extends this to singular M with a weight function in place of the sign (our own).

**Wikipedia:** [Behrend function](https://en.wikipedia.org/wiki/Behrend_function). It says: “the weighted Euler characteristic χ(X, ν<sub>X</sub>) = ∑ₙ n χ({ν<sub>X</sub> = n}) is the degree of the virtual fundamental class \[X\]<sup>vir</sup> of X”

**Sources:**

- [K. Behrend, Donaldson–Thomas type invariants via microlocal geometry, Ann. of Math. 170 (2009) 1307–1338](https://doi.org/10.4007/annals.2009.170.1307)

### The Hessian makes every critical locus carry a symmetric obstruction theory

**Remember:** A symmetric Hessian gives a symmetric obstruction theory.

*True by definition.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 14C05, 14B05. arXiv math.AG. Level 4: research.

**Definition.** Let f be a regular function on a smooth variety V, and let X = Crit(f) be the zero scheme of df. The complex \[T<sub>V</sub>\|<sub>X</sub> → Ω<sub>V</sub>\|<sub>X</sub>\], whose map is the Hessian of f, is a perfect obstruction theory for X.

**Problem.** This obstruction theory on the critical locus X is symmetric, that is, it has a self-dual isomorphism to its own dual shifted by one. For example, the Hilbert scheme of n points on ℂ³ is the critical locus of tr(A\[B,C\]) on a smooth space of matrix triples.

**How the definition helps.** Dualizing \[T<sub>V</sub> → Ω<sub>V</sub>\] and shifting by one gives the same complex with the transposed Hessian, and a Hessian is a symmetric matrix (our own). So the symmetry holds by construction. The work went into writing a moduli space as a critical locus (our own). For points on ℂ³ the matrix model does this globally; in general it holds only locally.

**Wikipedia:** [Perfect obstruction theory](https://en.wikipedia.org/wiki/Perfect_obstruction_theory). It says: “Let f be a regular function on a smooth variety (or stack). Then the set of critical points of f carries a symmetric obstruction theory in a canonical way.”

**Sources:**

- [K. Behrend, B. Fantechi, Symmetric obstruction theories and Hilbert schemes of points on threefolds, Algebra Number Theory 2 (2008) 313–345](https://doi.org/10.2140/ant.2008.2.313)
- [K. Behrend, Donaldson–Thomas type invariants via microlocal geometry, Ann. of Math. 170 (2009) 1307–1338](https://doi.org/10.4007/annals.2009.170.1307)

### Virtual classes make curve counts invariant under deformation of the target

**Remember:** Count with the virtual class and special targets stop being special.

*Makes the theorem clean to state or prove.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 14D23. arXiv math.AG. Level 4: research.

**Definition.** Algebraic Gromov–Witten invariants are integrals against the virtual fundamental class of the moduli space of stable maps. This class lives in the expected dimension and is built from a perfect obstruction theory that varies well in families.

**Problem.** Gromov–Witten invariants of a smooth projective variety stay constant in smooth families. For example, the genus-zero degree-one invariant of every smooth quintic threefold is 2875, the number of lines on a general quintic.

**How the definition helps.** A family of targets has a relative obstruction theory whose virtual class restricts to each fibre's class, so the integrals are constant (our own). Actual counts can jump: the Fermat quintic has infinitely many lines, yet its invariant is still 2875 (our own). The work went into constructing virtual classes and proving their compatibility with base change (our own).

**Wikipedia:** [Gromov–Witten invariant](https://en.wikipedia.org/wiki/Gromov%E2%80%93Witten_invariant). It says: “However, the major advantage that GW invariants have over the classical enumerative counts is that they are invariant under deformations of the complex structure of the target.”

**Sources:**

- [K. Behrend and B. Fantechi, The intrinsic normal cone, Invent. Math. 128 (1997) 45–88](https://doi.org/10.1007/s002220050136)

### Weighted Euler characteristics make degree-zero Donaldson–Thomas invariants of ℂ³ count plane partitions

**Remember:** Euler characteristics localize to torus-fixed monomial ideals.

*True by definition. Confidence: medium.* MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 14C05, 05A17. arXiv math.AG, math.CO. Level 4: research.

**Definition.** The Hilbert scheme Hilbⁿ(ℂ³) of n points on ℂ³ is not proper, so it has no virtual count. Its Donaldson–Thomas invariant is defined as Behrend's weighted Euler characteristic DTₙ = Σ<sub>k</sub> k·χ({ν = k}). Here ν is the Behrend function, an integer-valued constructible function built from the scheme alone.

**Problem.** The generating series is Σₙ DTₙ qⁿ = M(−q), where M(q) = ∏<sub>k≥1</sub>(1 − qᵏ)<sup>−k</sup> is MacMahon's function. So DTₙ is (−1)ⁿ times the number of plane partitions of n.

**How the definition helps.** The torus (ℂ\*)³ acts with isolated fixed points, the monomial ideals, and these match plane partitions of n (our own). Euler characteristics add over pieces and equal those of torus fixed points, so DTₙ is the sum of ν over these points (our own). At each one ν = (−1)ⁿ (our own). The work went into Behrend and Fantechi's theorem that each tangent space there has dimension of the same parity as n (our own).

**Wikipedia:** [Donaldson–Thomas theory](https://en.wikipedia.org/wiki/Donaldson%E2%80%93Thomas_theory). It says: “The Donaldson–Thomas invariant of the moduli space M is equal to the weighted Euler characteristic of M.”

**Sources:**

- [K. Behrend, B. Fantechi, Symmetric obstruction theories and Hilbert schemes of points on threefolds, Algebra Number Theory 2 (2008) 313–345](https://doi.org/10.2140/ant.2008.2.313)
- [D. Maulik, N. Nekrasov, A. Okounkov, R. Pandharipande, Gromov–Witten theory and Donaldson–Thomas theory, I, Compos. Math. 142 (2006) 1263–1285](https://doi.org/10.1112/S0010437X06002302)

### Extra coordinates descend exponential periods

**Remember:** Record an algebraic coefficient as an extra coordinate.

*True by definition.* MSC 14P10 (Semialgebraic sets and related spaces), 14F40. arXiv math.NT, math.AG. Level 4: research.

**Definition.** A naive exponential period over a field k ⊂ ℂ is an integral of exp(−f)ω over a set G in complex affine space of any dimension. The set G is closed, oriented, semialgebraic and defined over k ∩ ℝ, and f and ω are rational over k and regular on G. The form ω has degree dimℝ G, and f restricted to G is proper with bounded imaginary part and real part bounded below.

**Problem.** Let k ⊂ ℂ be algebraic over its real subfield. Then replacing k by its algebraic closure in ℂ does not change the set of naive exponential periods.

**How the definition helps.** Since any ambient dimension is allowed, an extra coordinate can carry a coefficient from a finite extension of k. One algebraic element generates the finitely many coefficients, and real polynomial conditions on its real and imaginary parts cut out its chosen root. This is our own summary of the descent in Lemma 6.6.

**Wikipedia:** [Period (number theory)](https://en.wikipedia.org/wiki/Period_%28number_theory%29). It says: “the product of an algebraic function and the exponential of an algebraic function”

**Sources:**

- [Commelin, Habegger and Huber, Exponential periods and o-minimality](https://aif.centre-mersenne.org/articles/10.5802/aif.3801/)

### Strips exclude divergent exponential integrals

**Remember:** Properness in a strip forces decay at infinity.

*Rules out counterexamples.* MSC 14P10 (Semialgebraic sets and related spaces), 14F40. arXiv math.NT, math.AG. Level 4: research.

**Definition.** A naive exponential period is an integral of exp(−f)ω over a closed oriented set G in complex affine space that is semialgebraic over ℚ. The function f and the form ω are rational over ℚ and regular on G, and ω has degree dimℝ G. The restriction of f to G must be proper with values in a half-strip: Im f bounded and Re f bounded below.

**Problem.** Every naive exponential period converges absolutely as an integral.

**How the definition helps.** In a half-strip, properness forces Re f to grow as points escape to infinity, so exp(−f) decays. The convergence proof bounds the algebraic growth of ω and extends the weighted form to the boundary of a compact space. Without the bound on Im f, the imaginary axis with f(z) = z and ω = dz meets the other conditions. There \|exp(−z)\| = 1, so the absolute integral diverges (our own counterexample).

**Wikipedia:** [Period (number theory)](https://en.wikipedia.org/wiki/Period_%28number_theory%29). It says: “Permitting the integrand Q to be the product of an algebraic function and the exponential of an algebraic function”

**Sources:**

- [Commelin, Habegger and Huber, Exponential periods and o-minimality](https://aif.centre-mersenne.org/articles/10.5802/aif.3801/)

### Tropicalizations are finite pictures of the analytification, and their inverse limit recovers it

**Remember:** Each embedding gives a shadow, and all shadows together give the space.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 14T20 (Geometric aspects of tropical varieties), 14G22. arXiv math.AG. Level 4: research.

**Definition.** Let K be a field with a nonarchimedean valuation v, and let X be a subvariety of the torus (K<sup>×</sup>)<sup>n</sup>. Suppose first that K is algebraically closed and that the values of v are dense in ℝ. The tropicalization Trop(X) is the closure in ℝ<sup>n</sup> of the set of points (v(x<sub>1</sub>), …, v(x<sub>n</sub>)) for (x<sub>1</sub>, …, x<sub>n</sub>) in X. For a general K, first extend K to such a field. Payne's extended tropicalization does the same for a subvariety of a toric variety, where a coordinate may be 0 and v(0) = ∞.

**Problem.** Let X be a quasiprojective variety over a nonarchimedean field. The Berkovich analytification of X is naturally homeomorphic to the inverse limit of the extended tropicalizations of X, one for each embedding of X in a quasiprojective toric variety.

**How the definition helps.** A point x of the analytification is a seminorm, so it gives a size ‖f‖<sub>x</sub> to every function f. An embedding with coordinates f<sub>1</sub>, …, f<sub>n</sub> sends x to the point (−log‖f<sub>1</sub>‖<sub>x</sub>, …, −log‖f<sub>n</sub>‖<sub>x</sub>), and the image of this continuous map is the tropicalization (our own description; the abstract does not give it). So each tropicalization is a picture of the analytification that keeps the sizes of finitely many functions. A seminorm is the list of the sizes of all functions, so the theorem can be stated: all pictures together recover the space. That the embeddings are embeddings in quasiprojective toric varieties is our own reading of the abstract. The work is to show that the map to the inverse limit is a homeomorphism, and to define tropicalization where a coordinate is 0.

**Wikipedia:** [Tropical geometry](https://en.wikipedia.org/wiki/Tropical_geometry). It says: “By acting coordinate-wise, v defines a map from the algebraic torus (K<sup>×</sup>)<sup>n</sup> to ℝ<sup>n</sup>.”

**Paper or page:** [Analytification is the limit of all tropicalizations, abstract](https://arxiv.org/abs/0805.1916). It says: “the analytification of a quasprojective variety over a nonarchimedean field is naturally homeomorphic to the inverse limit of the tropicalizations of its quasiprojective embeddings.”

**Sources:**

- [S. Payne, Analytification is the limit of all tropicalizations, Math. Res. Lett. 16 (2009), no. 3, 543–556](https://doi.org/10.4310/MRL.2009.v16.n3.a13)
