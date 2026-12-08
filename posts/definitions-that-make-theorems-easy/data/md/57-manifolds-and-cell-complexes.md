### Allowing every diagram gives the true unknotting number

**Remember:** The unknotting number of a knot is the fewest over-under crossing swaps needed to turn any diagram of the knot into a simple unknotted loop.

*Rules out counterexamples.* MSC 57K10 (Knot theory). arXiv math.GT. Level 1: early undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A crossing change swaps which strand passes over the other. The unknotting number is the fewest crossing changes needed to make a simple unknotted loop, allowing any starting diagram of the knot.

**Problem.** Every diagram gives an upper bound on a knot’s unknotting number. A diagram with more crossings can give a better bound than a minimum-crossing diagram.

**How the definition helps.** Allowing every starting diagram includes shortcuts that diagrams with the fewest crossings can miss. In Bleiler’s example, a ten-crossing diagram needs at least three changes, but a fourteen-crossing diagram of the same knot needs only two.

**nLab:** [unknotting number](https://ncatlab.org/nlab/show/unknotting+number). It says: “The unknotting number of a knot does not necessarily occur in a minimal diagram.”

**Sources:**

- [Yasutaka Nakanishi, Unknotting numbers and knot diagrams with the minimum crossings (1983)](https://da.lib.kobe-u.ac.jp/da/kernel/0100489690/0100489690.pdf)
- [Steven A. Bleiler, A note on unknotting number (1984)](https://doi.org/10.1017/S0305004100062381)

### Descending diagrams give an upper bound on unknotting moves

**Remember:** A knot drawing with a chosen basepoint and direction is descending when you pass over every crossing on your first visit.

*True by definition.* MSC 57K10 (Knot theory). arXiv math.GT. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Choose a starting point away from the crossings and a direction around a knot drawing. The drawing is descending if you pass over each crossing on your first visit.

**Problem.** Any knot drawing with c crossings can become a descending drawing of the unknot by switching at most half its crossings.

**How the definition helps.** A descending drawing shows the unknot, because the strand only goes down as you travel from the starting point (our own). Reversing direction swaps which strand comes first at every crossing, so one direction already passes over first at half the crossings or more (our own count). Switching the other crossings, at most c/2 of them, gives a descending drawing and so the unknot.

**nLab:** [unknotting number](https://ncatlab.org/nlab/show/unknotting+number). It says: “Let D be a diagram with c crossings, then changing at most c/2 crossings of D produces a diagram of the unknot.”

**Sources:** none listed.

### Endpoint cycles count the components of a closed braid

**Remember:** A braid's endpoint permutation sends each strand's start label to its end label, and closing the braid joins each end back to the matching start label.

*True by definition.* MSC 57K10 (Knot theory). arXiv math.GT. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A braid's strands run without turning back from one row of labelled points to another. Its endpoint permutation sends the label where a strand starts to the label where it ends. Closing the braid joins each end back to the start with the same label.

**Problem.** The components of a closed braid correspond one-for-one to the cycles of its endpoint permutation. In particular, the closure is a knot if the permutation is a single cycle.

**How the definition helps.** Following one component applies the permutation again and again until the label returns, which traces one cycle (our own proof). Every label lies in exactly one cycle, so components and cycles match.

**nLab:** [braid group](https://ncatlab.org/nlab/show/braid+group). It says: “the order of the given points may come out permuted by a permutation”

**Sources:** none listed.

### Nonconstant tricolorings rule out the unknot

**Remember:** A tricoloring assigns three colors to a knot diagram's arcs, using all three, so the three arcs at every crossing are all one color or all different.

*Rules out counterexamples.* MSC 57K10 (Knot theory). arXiv math.GT. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A tricoloring of a knot diagram gives one of three colors to each arc, the piece of strand between two underpasses. At each crossing the three arcs that meet must be all one color or all different, and all three colors must be used.

**Problem.** A knot with a tricoloring cannot be the unknot, the knot shaped like a plain circle. The trefoil has such a coloring.

**How the definition helps.** The plain circle has one arc, so it cannot use all three colors. The Reidemeister moves, which relate diagrams of the same knot, preserve the existence of a tricoloring. Coloring the three arcs of the standard trefoil drawing differently passes the crossing test. Without the rule that all three colors appear, every diagram has a one-color coloring (our own).

**nLab:** [colorable knot](https://ncatlab.org/nlab/show/colorable+knot). It says: “exactly three colours are used in the assignment”

**Sources:** none listed.

### Over and under marks recover the knot from a diagram

**Remember:** A knot diagram is a plane projection of a knot with only double-point crossings, each marked to show which strand passes higher.

*Rules out counterexamples.* MSC 57K10 (Knot theory). arXiv math.GT. Level 1: early undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A knot diagram is a plane projection of a knot whose only crossings are double points where two branches cross at an angle. Each crossing is marked to show which branch lies higher.

**Problem.** A knot diagram determines a single knot type. One unmarked plane projection can represent both a trefoil and an unknot.

**How the definition helps.** The marks fix the height order at each crossing. Two height assignments with the same order are joined by moving heights linearly with the drawing fixed (our own proof). No strands meet during this motion, and it extends to the surrounding space. Switching one crossing of a trefoil drawing gives an unknot with the same unmarked drawing.

**nLab:** [link diagram](https://ncatlab.org/nlab/show/link+diagram). It says: “Which strand of the two intersecting at the double point is the 'over strand' and which is the 'under strand' is recorded”

**Sources:** none listed.

### Disk removal makes Euler characteristic of surface sums computable

**Remember:** The connected sum of two closed surfaces glues boundary circles after removing an open disk from each, and Euler characteristic is vertices minus edges plus faces.

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)). arXiv math.GT. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The connected sum of two closed surfaces removes an open disk from each and glues the two boundary circles together. The Euler characteristic of a surface divided into polygons is vertices minus edges plus faces (our own).

**Problem.** The Euler characteristic of a connected sum of closed surfaces is the sum of their Euler characteristics minus two.

**How the definition helps.** Take each removed disk as one face, with matching subdivisions on the two circles (our own count). Each disk costs one face, and gluing the circles removes equally many vertices and edges, so the total drops by two. That the count does not depend on the subdivision needs a separate proof.

**nLab:** [Euler characteristic](https://ncatlab.org/nlab/show/Euler+characteristic). It says: “the Euler characteristic of their connected sum is the sum of their separate Euler characteristics, minus 2”

**Sources:** none listed.

### Reflection across a cylinder makes two Möbius strips

**Remember:** The Klein bottle glues the ends of a cylinder S¹ × \[0,1\] by identifying (z,1) with (r(z),0) for a circle reflection r.

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)). arXiv math.GT. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Klein bottle is the quotient of S¹ × \[0,1\] identifying (z,1) with (r(z),0) for every z, where r reflects the circle (our own).

**Problem.** The Klein bottle is the union of two Möbius strips glued along their single boundary circles.

**How the definition helps.** Cut the circle at opposite points exchanged by the reflection (our own). The reflection preserves each resulting semicircle and reverses its ends (our own). Each semicircle therefore sweeps out a Möbius strip, and the two strips share their entire boundary (our own).

**Wikipedia:** [Klein bottle](https://en.wikipedia.org/wiki/Klein_bottle). It says: “Dissecting the Klein bottle results in two Möbius strips.”

**Sources:** none listed.

### The Möbius seam makes its boundary wrap twice

**Remember:** A Möbius strip is a rectangle whose two ends are glued after a half twist, joining top to bottom edges across the seam.

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)). arXiv math.GT. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Möbius strip is a rectangle with its two ends glued after a half twist. So the top edge at one end meets the bottom edge at the other, and the midpoints meet.

**Problem.** The Möbius strip has one boundary circle. When the strip shrinks to its middle circle, the boundary goes around that circle twice.

**How the definition helps.** The flipped seam joins the top edge to the bottom edge, so the two long edges form one boundary loop. Shrinking each crosswise segment to its midpoint respects the gluing, and each long edge then goes once around the middle circle (our own proof). The boundary is made of both edges, so it goes around twice.

**Wikipedia:** [Möbius strip](https://en.wikipedia.org/wiki/M%C3%B6bius_strip). It says: “The Möbius strip can be continuously transformed into its centerline”

**Sources:** none listed.

### A torus level set counts link components

**Remember:** In full-turn angle coordinates (x, y) on a torus, the torus link for positive integers p and q is all points where qx − py is an integer.

*True by definition.* MSC 57K10 (Knot theory). arXiv math.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Imagine the surface of a doughnut with two angle coordinates x and y, each measured in full turns. For positive integers p and q, the torus link consists of all points where qx − py is an integer.

**Problem.** The torus link has gcd(p, q) components, where gcd means greatest common divisor. It is a knot exactly when p and q are coprime.

**How the definition helps.** The equation describes all strands at once. Write d = gcd(p, q) and u = (q/d)x − (p/d)y. The coefficients of u are coprime, so by Bézout's identity u is one coordinate of a valid torus coordinate system (our own). The equation becomes du ∈ ℤ, which allows d values of u, each a whole circle.

**Wikipedia:** [Torus knot](https://en.wikipedia.org/wiki/Torus_knot). It says: “A torus link arises if p and q are not coprime”

**Sources:** none listed.

### Changing the cut leaves a closed braid unchanged

**Remember:** A closed braid identifies the two ends of a cylinder whose strands cross without turning back, placing the closure in a solid torus with no preferred start.

*True by definition.* MSC 57K10 (Knot theory). arXiv math.GT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Draw a braid as strands crossing a cylinder from one end to the other without turning back. Closing the braid identifies the two ends, so the closure lies in a solid torus with no preferred place where the braid starts.

**Problem.** Conjugate braids have equivalent closures. Conjugating a braid means placing a second braid before it and the inverse of that braid after it.

**How the definition helps.** After closure the braid pieces sit in a cyclic order, so the second braid and its inverse become adjacent. Slide the cut until they meet, then cancel them (our own proof). The standard placement of the solid torus in space gives the usual closure drawn with outside arcs.

**Wikipedia:** [Markov theorem](https://en.wikipedia.org/wiki/Markov_theorem). It says: “their closures are equivalent links”

**Sources:** none listed.

### Framed links make the Kauffman bracket an invariant with no correction

**Remember:** A link framing is a homotopy class of nowhere-zero normal vector fields along each component, and blackboard framing pushes strands sideways in the diagram plane.

*True by definition.* MSC 57K10 (Knot theory), 57K14. arXiv math.GT. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A framing of a link is a ribbon along it: a homotopy class of nowhere-zero normal vector fields on each component (our own). A diagram carries the blackboard framing, which pushes each strand sideways in the diagram plane, so a curl adds one twist to the ribbon (our own).

**Problem.** The Kauffman bracket is an invariant of framed links. Diagrams show the same framed link exactly when modified Reidemeister moves connect them.

**How the definition helps.** Framing makes a curl part of the data, so the bracket needs no correction for curls. The bracket relations preserve it under moves II and III, and opposite curls on one strand contribute inverse factors under the modified move I (our own). The framed Reidemeister theorem identifies these moves on blackboard diagrams with framed link equivalence.

**Wikipedia:** [Knot (mathematics)](https://en.wikipedia.org/wiki/Knot_%28mathematics%29), [Bracket polynomial](https://en.wikipedia.org/wiki/Bracket_polynomial), [Reidemeister move](https://en.wikipedia.org/wiki/Reidemeister_move). It says: “Link diagrams, with blackboard framing, represent equivalent framed links if and only if they are connected by a sequence of (modified) type I, II, and III moves.”

**Sources:**

- [Louis H. Kauffman, An invariant of regular isotopy, Transactions of the American Mathematical Society 318 (1990) 417–471](https://doi.org/10.1090/S0002-9947-1990-0958895-7)

### Moving the whole space keeps knots from coming undone

**Remember:** An ambient isotopy is a continuous family of homeomorphisms of the surrounding space starting at the identity, carrying one equivalent knot onto another.

*Rules out counterexamples.* MSC 57K10 (Knot theory), 57N37. arXiv math.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An ambient isotopy is a continuous family of homeomorphisms of the whole surrounding space, starting at the identity. Two knots are equivalent when an ambient isotopy carries one onto the other.

**Problem.** Under continuous isotopy through embeddings, every tame knot in ℝ³ is equivalent to the unknot. Under ambient isotopy, the trefoil is inequivalent to the unknot.

**How the definition helps.** The last homeomorphism of an ambient isotopy carries one knot complement onto the other, so the fundamental groups of the complements agree (our own argument). The trefoil's group is nonabelian and the unknot's is infinite cyclic (our own argument). Plain isotopy can shrink a knotted arc to a point while keeping each time slice embedded.

**Wikipedia:** [Knot theory](https://en.wikipedia.org/wiki/Knot_theory), [Ambient isotopy](https://en.wikipedia.org/wiki/Ambient_isotopy). It says: “However, this definition would make every knot equivalent to the unknot, as the knotted portions can be "contracted" down to a straight line.”

**Sources:** none listed.

### Oriented knots have a well-defined connected sum

**Remember:** The oriented connected sum cuts a short outer arc from two oriented knots in separate disks and joins the ends by two crossing-free arcs continuing their directions.

*Rules out counterexamples.* MSC 57K10 (Knot theory). arXiv math.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Draw the two oriented knots, each with its chosen direction, in separate disks and cut a short arc on the outer face of each. The oriented connected sum joins the ends by two disjoint arcs across the gap, without new crossings, so that both directions continue.

**Problem.** The oriented connected sum depends only on the oriented knot types, not the cut arcs or diagrams.

**How the definition helps.** The directions fix which cut ends to join, so no choice is left. Reversing just one direction can give a different knot even after the directions are forgotten. The rest of the proof slides the cut along each knot and checks that changing either diagram keeps the result.

**Wikipedia:** [Connected sum](https://en.wikipedia.org/wiki/Connected_sum). It says: “the oriented ambient isotopy class of the result is well-defined”

**Sources:** none listed.

### Oriented Seifert surfaces give an odd Euler characteristic

**Remember:** A Seifert surface for a directed knot is a compact, connected, oriented surface in space with matching knot boundary, capped by a disk to define its genus.

*Rules out counterexamples.* MSC 57K10 (Knot theory). arXiv math.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Seifert surface for a directed knot is a compact, connected, oriented surface in space whose boundary is the knot, with matching direction. Capping its one boundary circle with a disk gives a closed oriented surface, whose genus g is the genus of the Seifert surface.

**Problem.** A Seifert surface of genus g spanning one knot has odd Euler characteristic, equal to 1 − 2g.

**How the definition helps.** A closed oriented surface of genus g has Euler characteristic 2 − 2g, and removing the cap subtracts one face, giving 1 − 2g (our own count). Without orientability the claim fails: a Möbius strip spans a knot and has Euler characteristic zero.

**Wikipedia:** [Seifert surface](https://en.wikipedia.org/wiki/Seifert_surface). It says: “A Seifert surface must be oriented.”

**Paper or page:** [Möbius Strip has Euler Characteristic Zero](https://proofwiki.org/wiki/Möbius_Strip_has_Euler_Characteristic_Zero). It says: “Let M be a Möbius Strip. Then: χ(M) = 0”

**Sources:** none listed.

### Seifert circles and bands give a knot genus bound

**Remember:** The knot genus is the least genus of a compact, connected, oriented surface in space bounding the knot, built via disk-filled smoothed circles and twisted bands.

*True by definition.* MSC 57K10 (Knot theory). arXiv math.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The knot genus is the least genus of a compact, connected, oriented surface in space whose boundary is the knot. Seifert's construction smooths each crossing of an oriented diagram along the directions, which leaves s circles. It fills the circles with disks and joins the disks by one twisted band per crossing.

**Problem.** If a knot diagram has c crossings and smoothing them gives s circles, its knot genus is at most (c − s + 1)/2.

**How the definition helps.** The construction gives one oriented spanning surface, so its genus bounds the minimum without a search over all surfaces. Its Euler characteristic is s − c, one per disk minus one per band. Setting s − c = 1 − 2g for a surface with one boundary circle gives g = (c − s + 1)/2 (our own calculation). Seifert's construction ensures that the surface is embedded and consistently oriented.

**Paper or page:** [Nudos y Superficies](https://arxiv.org/abs/2412.20945v1). It says: “se construye a partir de b bandas y d discos, entonces χ(F) = d − b”

**Sources:**

- [Herbert Seifert, Über das Geschlecht von Knoten (1935)](https://link.springer.com/article/10.1007/BF01448044)

### Signed mixed crossings bound the cost of splitting links

**Remember:** Linking number is half the signed count of crossings between two oriented link components, and absolute linking number sums its absolute value over all pairs.

*True by definition.* MSC 57K10 (Knot theory). arXiv math.GT. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The linking number of two oriented link components is half the signed count of the crossings between them (our own). The absolute linking number of a link adds the absolute values of the linking numbers over all pairs of components.

**Problem.** Separating all components into disjoint balls requires at least the absolute linking number in crossing changes between different components.

**How the definition helps.** Changing one crossing between two components changes their linking number by exactly one (our own). So each such crossing change lowers the absolute linking number by at most one, and a split link has absolute linking number zero. Taking absolute values before adding prevents cancellation between different pairs. The signed count is an invariant because each Reidemeister move keeps it: an R2 move adds or removes two crossings of opposite sign.

**nLab:** [linking number](https://ncatlab.org/nlab/show/linking+number). It says: “An R2 move removes or introduces two crossings of opposite sign”

**Paper or page:** [Slice-torus link invariants, combinatorial invariants, and positivity conditions](https://arxiv.org/abs/2008.06921v3). It says: “If there exists a splitting sequence with m mixed crossing changes, then \|ℓk\|(L) ≤ m”

**Sources:** none listed.

### Tame knots have finite diagrams, so Reidemeister moves capture equivalence

**Remember:** A tame knot is ambient-isotopic to a closed polygonal loop in ℝ³, and a regular diagram is a plane projection with finitely many over-under double-point crossings.

*Rules out counterexamples.* MSC 57K10 (Knot theory), 57M30. arXiv math.GT. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A tame knot is a knot that an ambient isotopy carries onto a polygonal knot, a closed loop of finitely many straight segments in ℝ³. A regular diagram is a plane projection with finitely many crossings, each a double point marked over and under (our own).

**Problem.** Two regular diagrams of tame knots represent equivalent knots exactly when planar isotopies and finitely many Reidemeister moves relate them.

**How the definition helps.** Tame knots are exactly the knots with finite regular diagrams, so Reidemeister’s theorem covers all of them. A polygonal knot in general position projects to a finite regular diagram, and every such diagram lifts back to a polygonal knot (our own). Wild knots have no finite diagram, so they are excluded.

**Wikipedia:** [Knot (mathematics)](https://en.wikipedia.org/wiki/Knot_%28mathematics%29), [Wild knot](https://en.wikipedia.org/wiki/Wild_knot), [Wild arc](https://en.wikipedia.org/wiki/Wild_arc). It says: “A tame knot is any knot equivalent to a polygonal knot. Knots which are not tame are called wild, and can have pathological behavior.”

**Sources:**

- [Kurt Reidemeister, Elementare Begründung der Knotentheorie, Abhandlungen aus dem Mathematischen Seminar der Universität Hamburg 5 (1927) 24–32](https://doi.org/10.1007/BF02952507)
- [Ralph H. Fox and Emil Artin, Some wild cells and spheres in three-dimensional space, Annals of Mathematics 49 (1948) 979–990](https://doi.org/10.2307/1969408)

### The coordinate torus makes T(p,q) equivalent to T(q,p)

**Remember:** For coprime positive integers p and q, the torus knot T(p,q) is (exp(ipt), exp(iqt))/√2 for 0 ≤ t &lt; 2π on the unit sphere in ℂ².

*True by definition.* MSC 57K10 (Knot theory). arXiv math.GT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For coprime positive integers p and q, the torus knot T(p,q) is the curve (exp(ipt), exp(iqt))/√2, for 0 ≤ t &lt; 2π, on the unit sphere in ℂ². Its first coordinate winds p times and its second winds q times.

**Problem.** The torus knots T(p,q) and T(q,p) are equivalent by an ambient isotopy of the 3-sphere.

**How the definition helps.** Swapping the two coordinates carries T(p,q) onto T(q,p) (our own). The swap lies in the path-connected unitary group U(2), so a path from the identity to the swap gives an ambient isotopy of the sphere.

**Wikipedia:** [Torus knot](https://en.wikipedia.org/wiki/Torus_knot). It says: “The (p,q) torus knot is equivalent to the (q,p) torus knot.”

**Sources:** none listed.

### Conway's normalization fixes the Alexander polynomial by a skein relation

**Remember:** The Conway polynomial ∇ in z is 1 on the unknot and obeys ∇(L₊) − ∇(L₋) = z∇(L₀) for oriented links agreeing outside one positive, negative, or smoothed crossing.

*Makes the theorem clean to state or prove.* MSC 57K14 (Knot polynomials), 57K10. arXiv math.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Conway polynomial ∇ assigns to each oriented link a polynomial in z, with value 1 on the unknot. It obeys the skein relation ∇(L₊) − ∇(L₋) = z∇(L₀). Here three diagrams agree outside one disk, which holds a positive crossing, a negative crossing, or the oriented smoothing.

**Problem.** The skein relation and the unknot value determine the Conway polynomial of every oriented link. It gives the suitably normalized Alexander polynomial Δ by Δ(t²) = ∇(t − t⁻¹).

**How the definition helps.** These two rules determine ∇, because crossing changes turn any diagram into an unlink and the smoothing has fewer crossings (our own). The rule applied to a curl gives zero for unlinks of two or more components (our own). Conway showed that this invariant equals the Alexander polynomial under the substitution Δ(t²) = ∇(t − t⁻¹).

**Wikipedia:** [Alexander polynomial](https://en.wikipedia.org/wiki/Alexander_polynomial). It says: “John Conway later rediscovered this in a different form and showed that the skein relation together with a choice of value on the unknot was enough to determine the polynomial.”

**Sources:**

- [J. W. Alexander, Topological invariants of knots and links, Transactions of the American Mathematical Society 30 (1928) 275–306](https://doi.org/10.1090/S0002-9947-1928-1501429-1)

### Correcting by the writhe turns the Kauffman bracket into the Jones polynomial

**Remember:** The normalized bracket X(L) multiplies the two-smoothing Kauffman bracket ⟨L⟩(A) by (−A³)<sup>(-w(L))</sup>, where writhe w(L) counts positive minus negative crossings.

*True by definition.* MSC 57K14 (Knot polynomials), 57K10. arXiv math.GT. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The normalized bracket X(L) is the Kauffman bracket ⟨L⟩, a Laurent polynomial in A from smoothing each crossing two ways, times (−A³)⁻ʷ⁽ᴸ⁾. The writhe w(L) counts positive crossings minus negative crossings of the oriented diagram.

**Problem.** The normalized bracket X(L) is an invariant of oriented links. After the substitution A = t⁻¹ᐟ⁴, it is the Jones polynomial.

**How the definition helps.** Invariance follows because the factor undoes the only move that changes the bracket. Moves II and III change neither ⟨L⟩ nor w(L), while move I multiplies ⟨L⟩ by −A±³ and changes w(L) by ±1. The work lies in the bracket’s invariance under moves II and III.

**Wikipedia:** [Jones polynomial](https://en.wikipedia.org/wiki/Jones_polynomial), [Bracket polynomial](https://en.wikipedia.org/wiki/Bracket_polynomial). It says: “The bracket polynomial is known to change by a factor of −A±³ under a type I Reidemeister move. The definition of the X polynomial given above is designed to nullify this change”

**Sources:**

- [Louis H. Kauffman, State models and the Jones polynomial, Topology 26 (1987) 395–407](https://doi.org/10.1016/0040-9383(87)90009-7)
- [Vaughan F. R. Jones, A polynomial invariant for knots via von Neumann algebras, Bulletin of the American Mathematical Society 12 (1985) 103–111](https://doi.org/10.1090/S0273-0979-1985-15304-2)

### Seifert determinants make the Alexander polynomial blind to mirrors

**Remember:** The Seifert matrix V lists linking numbers between an oriented spanning surface's first-homology basis and positive push-offs; det(V − tVᵀ) is the Alexander polynomial up to ±t<sup>k</sup>.

*True by definition.* MSC 57K14 (Knot polynomials), 57K10. arXiv math.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Choose loops forming a basis of the first homology of an oriented surface spanning the knot. The Seifert matrix V lists the linking numbers between these loops and copies pushed to the positive side. The Alexander polynomial is det(V − tVᵀ), up to sign and a power of t.

**Problem.** A knot and its mirror have the same Alexander polynomial up to sign and a power of t.

**How the definition helps.** Mirroring turns V into −Vᵀ, and det(tV − Vᵀ) equals ±det(V − tVᵀ) after transposing (our own). Reflection negates linking numbers and swaps the two sides of the surface, which transposes V. The deeper work is showing that this formula is a knot invariant agreeing with the knot-group definition.

**Wikipedia:** [Alexander polynomial](https://en.wikipedia.org/wiki/Alexander_polynomial). It says: “the Alexander polynomial of a knot is the same polynomial for the mirror image knot.”

**Sources:** none listed.

### Smoothing states make Jones polynomials multiply under knot sum

**Remember:** The Kauffman bracket sums crossing smoothings weighted A, A⁻¹ and −A² − A⁻² per extra circle; times (−A³)<sup>(-w)</sup> for signed crossing count w at t = A⁻⁴, it is the Jones polynomial.

*True by definition.* MSC 57K14 (Knot polynomials), 57K10. arXiv math.GT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Kauffman bracket sums over all ways to smooth every crossing. It weights the two smoothings by A and A⁻¹, and each circle after the first by −A² − A⁻². The Jones polynomial is this sum times (−A³)⁻ʷ, with w the signed crossing count, at t = A⁻⁴.

**Problem.** The Jones polynomial of a connected sum of knots is the product of their Jones polynomials.

**How the definition helps.** A state is one way to smooth every crossing, and a state of the joined diagram is a pair of states, one per side (our own). The two circles at the join merge into one, so the counts of circles after the first add (our own). The signed crossing counts also add, so every factor multiplies. The work lies in proving that this formula gives the Jones polynomial.

**Wikipedia:** [Bracket polynomial](https://en.wikipedia.org/wiki/Bracket_polynomial). It says: “adding a circle disjoint from the rest of the diagram multiplies the bracket”

**Sources:** none listed.

### The bracket makes mirroring invert the Jones variable

**Remember:** The Kauffman bracket sums smoothings weighted A or A⁻¹ and −A² − A⁻² per extra circle; times (−A³)<sup>(-w)</sup> for signed crossing count w at t = A⁻⁴, it gives the Jones polynomial.

*True by definition.* MSC 57K14 (Knot polynomials), 57K10. arXiv math.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Kauffman bracket sums over all ways to smooth every crossing. It weights the two smoothings by A and A⁻¹, and each circle after the first by −A² − A⁻². The Jones polynomial is this sum times (−A³)⁻ʷ, with w the signed crossing count, at t = A⁻⁴.

**Problem.** The Jones polynomial of a mirror knot is the original Jones polynomial with t replaced by t⁻¹.

**How the definition helps.** Mirroring swaps the two smoothings at every crossing, which is the substitution A ↦ A⁻¹, and the circle weight does not change. Mirroring also negates w, so the correction factor undergoes the same substitution, and t = A⁻⁴ becomes t⁻¹. The work lies in identifying this formula with the original Jones polynomial.

**Wikipedia:** [Jones polynomial](https://en.wikipedia.org/wiki/Jones_polynomial). It says: “the Jones polynomial of its mirror image is given by substitution of t⁻¹ for t”

**Sources:**

- [Louis H. Kauffman, State models and the Jones polynomial (1987)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kauffmanjones.pdf)

### The Jones skein rule at one ignores crossing changes

**Remember:** The Jones polynomial V of an oriented link is 1 on the unknot and satisfies t⁻¹V(D₊) − tV(D₋) = (√t − 1/√t)V(D₀) at one positive, negative, or smoothed crossing.

*True by definition.* MSC 57K14 (Knot polynomials), 57K10. arXiv math.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Jones polynomial V of an oriented link is fixed by two rules. The skein rule says t⁻¹V(D₊) − tV(D₋) = (√t − 1/√t)V(D₀) for diagrams that agree except at one crossing, which is positive, negative or smoothed. The unknot has value one.

**Problem.** For a link with m components, setting √t equal to 1 gives the Jones polynomial the value (−2) raised to the power m − 1.

**How the definition helps.** At √t = 1 the smoothing term vanishes, so switching a crossing does not change the value. Switching crossings turns the link into an unlink with m components (our own). The rule at a curl shows that each extra unlinked circle multiplies V by −(√t + 1/√t), which is −2 at √t = 1 (our own).

**Wikipedia:** [Skein relation](https://en.wikipedia.org/wiki/Skein_relation). It says: “are sufficient to calculate the polynomial recursively”

**Sources:**

- [Louis H. Kauffman, State models and the Jones polynomial (1987)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kauffmanjones.pdf)

### An outside normal orients a closed surface in space

**Remember:** A smooth surface in ℝ³ is orientable when it has a continuous unit normal perpendicular to the surface at every point.

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)). arXiv math.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A smooth surface in three-dimensional space is orientable if it has a continuous unit normal, a length-one arrow perpendicular to the surface at each point.

**Problem.** Every smooth compact connected surface embedded in three-dimensional space with no boundary is orientable.

**How the definition helps.** The surface is the boundary of a solid, so the outward arrow is a continuous unit normal, which orients the surface. The separation theorem for compact embedded surfaces without boundary supplies the solid (our own). An embedded Möbius strip has boundary, bounds no solid, and has no continuous normal.

**Wikipedia:** [Surface (topology)](https://en.wikipedia.org/wiki/Surface_%28topology%29). It says: “the boundary of a solid”

**Sources:** none listed.

### Capping and counting boundary circles classifies compact surfaces

**Remember:** A compact connected surface's capped surface glues a disk to each boundary circle to form a closed surface, and the boundary count counts those disks.

*Rules out counterexamples.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)). arXiv math.GT. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The capped surface of a compact connected surface is the closed surface made by gluing a disk onto each boundary circle. The boundary count is the number of disks used.

**Problem.** Two compact connected surfaces have the same topological type exactly when their capped surfaces have the same type and their boundary counts agree.

**How the definition helps.** Capping leaves just one extra number to record because the positions of the removed disks do not matter. A continuous deformation can carry any collection of disjoint disks on a connected surface to any other collection of the same size. In our own example, a disk and an annulus both cap to a sphere, but their boundary counts differ.

**Wikipedia:** [Surface (topology)](https://en.wikipedia.org/wiki/Surface_%28topology%29). It says: “An alternative classification of compact connected surfaces with boundary is by orientability, genus, and the number of boundary components.”

**Sources:** none listed.

### Closed surfaces are classified by Euler characteristic and orientability

**Remember:** A closed surface is a compact two-dimensional manifold without boundary.

*Makes the theorem clean to state or prove.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)). arXiv math.GT. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A closed surface is a compact two-dimensional manifold without boundary. Examples are the sphere and the torus, but not the disk or the plane.

**Problem.** Every connected closed surface is a sphere with handles or a connected sum of projective planes.

**How the definition helps.** Compactness and the missing boundary rule out the plane, the disk and surfaces with infinitely many handles. The classification of compact connected surfaces then applies with no boundary circles to count (our own). Orientability picks the family, and Euler characteristic picks the number of handles or projective planes.

**Wikipedia:** [Surface (topology)](https://en.wikipedia.org/wiki/Surface_%28topology%29). It says: “In other words, Euler characteristic and orientability completely classify closed surfaces up to homeomorphism.”

**Sources:**

- [C. Thomassen, The Jordan–Schönflies theorem and the classification of surfaces, American Mathematical Monthly 99 (1992) 116–130](https://doi.org/10.2307/2324180)

### Doubling the flipped seam gives a torus cover

**Remember:** The Klein bottle glues a cylinder's end circles by a reflection, and its orientation double cover places two local-orientation points over each point that swap across the seam.

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)). arXiv math.GT. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The Klein bottle is a cylinder whose two end circles are glued by a reflection. Its orientation double cover has two points over each point, one per local orientation, and crossing the reflected seam swaps them.

**Problem.** The torus is the orientation double cover of the Klein bottle.

**How the definition helps.** Two reflections cancel, so the cover is a torus. Take two cylinders, one per orientation, and glue each end of one to the opposite end of the other by the reflection (our own). Going around twice gives one long cylinder with its ends joined without a twist.

**Wikipedia:** [Klein bottle](https://en.wikipedia.org/wiki/Klein_bottle). It says: “There is a 2-1 covering map from the torus to the Klein bottle”

**Sources:** none listed.

### Local orientations detect whether the double cover is connected

**Remember:** The orientation double cover of a surface puts two local rotation senses over each point, joined on the same sheet when they agree in a shared chart.

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)). arXiv math.GT. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The orientation double cover of a surface has, over each point, its two local orientations, the two senses of rotation. Nearby choices lie on the same sheet when they give the same sense of rotation in a shared chart.

**Problem.** The orientation double cover of a connected surface is connected exactly when the surface is nonorientable.

**How the definition helps.** A global orientation is a continuous choice of one point over every point, so it and its opposite form two separate sheets. Conversely, each component of a disconnected cover maps onto the connected surface and so holds exactly one orientation over each point (our own). That component is a global orientation.

**Wikipedia:** [Orientability](https://en.wikipedia.org/wiki/Orientability). It says: “Around each point of M there are two local orientations.”

**Sources:** none listed.

### Polyhedra whose surface is a manifold are classified by Euler characteristic

**Remember:** A closed polyhedral surface is a finite locally planar polygonal complex where each edge lies on exactly two faces and vertex faces form one cycle.

*Rules out counterexamples.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 57Q05. arXiv math.GT. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A closed polyhedral surface is a finite polygonal complex that looks like the plane near every point. Each edge lies on exactly two faces, and the faces around each vertex form a single cycle.

**Problem.** Euler characteristic and orientability determine the homeomorphism type of a connected closed polyhedral surface.

**How the definition helps.** The local condition makes the polyhedron a closed surface, so the classification of closed surfaces applies. It rules out two cubes sharing only an edge, where four faces meet, or only a vertex, where the faces form two cycles. For example, an orientable one with χ = 2 is a sphere.

**Wikipedia:** [Polyhedron](https://en.wikipedia.org/wiki/Polyhedron). It says: “For polyhedra defined in these ways, the classification of manifolds implies that the topological type of the surface is completely determined by the combination of its Euler characteristic and orientability.”

**Sources:** none listed.

### Sphere quotients give lens spaces cyclic fundamental groups

**Remember:** For coprime integers p ≥ 2 and q, the lens space L(p;q) is S³ ⊂ ℂ² modulo the group generated by (z,w) ↦ (exp(2πi/p)z, exp(2πiq/p)w).

*True by definition.* MSC 57K30 (General topology of 3-manifolds), 57M10. arXiv math.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For coprime integers p ≥ 2 and q, the lens space L(p;q) is the unit sphere S³ in ℂ² modulo the group generated by (z,w) ↦ (exp(2πi/p)z, exp(2πiq/p)w).

**Problem.** For every q coprime to p, the fundamental group of L(p;q) is ℤ/pℤ.

**How the definition helps.** The group acts freely on the simply connected sphere S³, so the quotient map is the universal cover (our own). Its deck group, which is ℤ/pℤ, is then the fundamental group (our own). The action is free because the kth power fixes a point with z ≠ 0 only if p divides k. It fixes one with w ≠ 0 only if p divides kq, hence k (our own).

**Wikipedia:** [Lens space](https://en.wikipedia.org/wiki/Lens_space). It says: “The fundamental group of all the lens spaces L(p;q₁,…, qₙ) is ℤ/pℤ independent of the qᵢ.”

**Sources:** none listed.

### Sphere quotients identify lens spaces when q changes sign or inverts

**Remember:** For coprime integers p ≥ 2 and q, the lens space L(p;q) is the unit sphere in ℂ² modulo the group generated by (z,w) ↦ (exp(2πi/p)z, exp(2πiq/p)w).

*True by definition.* MSC 57K30 (General topology of 3-manifolds), 57M10. arXiv math.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For coprime integers p ≥ 2 and q, the lens space L(p;q) is the unit sphere in ℂ² with points identified under the group generated by (z,w) ↦ (exp(2πi/p)z, exp(2πiq/p)w).

**Problem.** If q′ ≡ ±q or q′q ≡ ±1 modulo p, then L(p;q) and L(p;q′) are homeomorphic. The homeomorphism may reverse orientation.

**How the definition helps.** A coordinate change that preserves the sphere and carries the group for q onto the group for q′ gives a homeomorphism L(p;q) → L(p;q′) (our own). Conjugating w carries the group for q onto the group for −q. If rq ≡ 1 modulo p, the rth power (exp(2πir/p)z, exp(2πi/p)w) generates the same group, and swapping coordinates makes it the generator for r. Combining these two moves gives all four cases.

**Wikipedia:** [Lens space](https://en.wikipedia.org/wiki/Lens_space). It says: “they are "obviously" homeomorphic, as one can easily produce a homeomorphism. It is harder to show that these are the only homeomorphic lens spaces.”

**Sources:** none listed.

### A polygon gluing gives the surface group relations

**Remember:** A polygon presentation of a closed surface glues paired edges with all vertices at one point, reading the boundary word around the rim with inverses against edge arrows.

*True by definition.* MSC 57M05 (Fundamental group, presentations, free differential calculus), 57K20. arXiv math.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A polygon presentation of a closed surface is a polygon whose edges are glued in pairs, with all vertices glued to one point. The edges then form one circle per pair, all meeting at that point, and the polygon is a disk glued along its boundary word. The boundary word lists the edges once around the polygon, with an inverse for an edge traversed against its arrow.

**Problem.** A closed surface with a polygon presentation has a fundamental group with one generator per edge pair. Its single relation sets the boundary word equal to the identity.

**How the definition helps.** By the van Kampen theorem, gluing a disk to circles meeting at a point adds exactly one relation, the word along the disk’s boundary (our own). The circles give one free generator each.

**nLab:** [surface](https://ncatlab.org/nlab/show/surface). It says: “the attaching map is a representative in this free group of the composition of group commutators”

**Sources:** none listed.

### Knot complement groups are invariant without checking diagram moves

**Remember:** The knot group is the diagram-free fundamental group of the knot complement, obtained by removing the knot from the 3-sphere.

*True by definition.* MSC 57M05 (Fundamental group, presentations, free differential calculus), 57K10. arXiv math.GT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The knot group is the fundamental group of the knot complement, the space left when the knot is removed from the 3-sphere. It is defined from that space alone, with no diagram.

**Problem.** Equivalent knots have isomorphic knot groups.

**How the definition helps.** An equivalence of knots restricts to a homeomorphism of their complements, which induces an isomorphism of fundamental groups. With the diagram-based Wirtinger presentation, one would instead check each Reidemeister move (our own).

**Wikipedia:** [Knot group](https://en.wikipedia.org/wiki/Knot_group). It says: “Such a homeomorphism restricts onto a homeomorphism of the complements of the knots, and this restricted homeomorphism induces an isomorphism of fundamental groups.”

**Sources:** none listed.

### The common torus gives the torus knot group relation

**Remember:** For coprime positive integers p and q, a (p,q) torus knot is a simple closed curve on the standard torus in S³ winding p and q times around the two solid-torus cores.

*True by definition.* MSC 57M05 (Fundamental group, presentations, free differential calculus), 57K10. arXiv math.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For coprime positive integers p and q, a (p,q) torus knot is a simple closed curve on the standard torus, which splits S³ into two solid tori. It winds p times around the core of one solid torus and q times around the other.

**Problem.** The knot group of the (p,q) torus knot has generators x and y and the single relation xᵖ = yᑫ.

**How the definition helps.** Each solid torus gives one generator, its core, and the two winding counts give the one relation. Removing a thin tube around the knot leaves the solid tori joined along an annulus (our own). Its central loop is xᵖ on one side and yᑫ on the other, and the van Kampen theorem combines the pieces.

**Wikipedia:** [Torus knot](https://en.wikipedia.org/wiki/Torus_knot). It says: “the knot group of a torus knot has the presentation”

**Sources:** none listed.

### Wirtinger generators give every knot group the same abelianization

**Remember:** The Wirtinger presentation of a knot group gives each diagram arc a loop generator, with each crossing conjugating an under-arc to the other by the over-arc or its inverse.

*True by definition.* MSC 57M05 (Fundamental group, presentations, free differential calculus), 57K10. arXiv math.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Wirtinger presentation of a knot group has one generator for each arc of a diagram, a loop circling that arc once. At each crossing, one underpassing generator is the other conjugated by the overpassing generator or its inverse.

**Problem.** The abelianization of a knot group, formed by making all its elements commute, is the infinite cyclic group.

**How the definition helps.** Making generators commute turns every crossing relation into equality of the two underpassing generators. Following the knot, all generators become equal, and no relation remains to give that element finite order (our own). The Wirtinger theorem says this diagram group is the group of loops around the knot.

**Wikipedia:** [Wirtinger presentation](https://en.wikipedia.org/wiki/Wirtinger_presentation). It says: “The abelianization of the group is the integers.”

**Sources:** none listed.

### A covering is normal exactly when its subgroup of the fundamental group is a normal subgroup

**Remember:** A deck transformation is a homeomorphism d of E with p ∘ d = p, and the covering is normal when these maps carry any point of a fibre to any other.

*True by definition.* MSC 57M10 (Covering spaces and low-dimensional topology), 20F34. arXiv math.AT, math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A covering map p : E → X is a continuous map such that each point of X has an open neighbourhood whose preimage is a union of disjoint open sets, each mapped homeomorphically onto it. A deck transformation of p is a homeomorphism d : E → E with p ∘ d = p. The deck transformations form a group. The covering is normal (or regular, or Galois) if, for each x in X and any two points e and e′ over x, some deck transformation sends e to e′.

**Problem.** Let X be path-connected and locally path-connected: each point has arbitrarily small path-connected open neighbourhoods. Let p : E → X be a covering map with E path-connected and e₀ over x₀. Let H be the image of π₁(E, e₀) in the fundamental group π₁(X, x₀), the group of loops up to deformation. Then p is normal exactly when H is a normal subgroup. In that case the deck group is isomorphic to π₁(X, x₀)/H. So every such covering with two sheets is normal. The figure eight, two circles joined at a point, has coverings with three sheets that are not normal.

**How the definition helps.** A deck transformation that sends e₀ to e₁ is a lift of p through p that has an inverse. By the lifting criterion, a test for lifts in terms of π₁, it exists exactly when the image of π₁(E, e₀) equals the image of π₁(E, e₁). That image is g⁻¹Hg, where g is the class of the image of a path from e₀ to e₁. Every g arises in this way. So deck transformations join all points over x₀ exactly when H is normal. Other fibres follow by lifting paths (our own account). The work is the lifting criterion, which needs local path-connectedness. The quote leaves that condition out.

**Wikipedia:** [Covering space](https://en.wikipedia.org/wiki/Covering_space). It says: “Let H = p<sub>\#</sub>(π₁(E)) be a subgroup of π₁(X), then p is a normal covering iff H is a normal subgroup of π₁(X). If p: E → X is a normal covering and H = p<sub>\#</sub>(π₁(E)), then Deck(p) ≅ π₁(X)/H.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### A covering map lifts homotopies, so it is injective on fundamental groups

**Remember:** A covering map is a continuous map where every base point has an evenly covered open neighborhood whose preimage is disjoint open sheets mapped homeomorphically onto it.

*True by definition.* MSC 57M10 (Covering spaces and low-dimensional topology), 55Q05. arXiv math.AT, math.GN. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let p : E → X be a continuous map. An open set U of X is evenly covered if p⁻¹(U) is a union of disjoint open sets of E, the sheets over U, each of which p maps homeomorphically onto U. The map p is a covering map if every point of X has an evenly covered open neighbourhood. Some books also require p to be onto. An example is the map ℝ → S¹ that sends t to (cos 2πt, sin 2πt).

**Problem.** Let p : E → X be a covering map, let F : Y × \[0, 1\] → X be a homotopy (a continuous map), and let g : Y → E satisfy p(g(y)) = F(y, 0). Then exactly one homotopy G : Y × \[0, 1\] → E satisfies p ∘ G = F and G(y, 0) = g(y). As a result, p induces an injective homomorphism p<sub>\*</sub> : π₁(E, e₀) → π₁(X, p(e₀)) of fundamental groups, the groups of loops up to deformation with fixed ends.

**How the definition helps.** Lifting with Y an interval is what injectivity needs. Let f be a loop at e₀ such that p ∘ f deforms to the constant loop with its ends fixed. Lift this deformation, starting from f. Each end of the loop moves along a path that lies over one point of X. Such a path is constant, because the points over one point form a discrete set. So the lift deforms f to the constant loop (our own account of the proof). The work is the lifting. One cuts Y × \[0, 1\], near each point of Y, into small pieces that map into evenly covered sets, and lifts each piece through one sheet. A local homeomorphism is not enough. The same formula on the half-line (0, ∞) gives one, and the loop that runs once clockwise from p(1/2) has no lift from 1/2: the lift would have to pass through 0 (our own check).

**Wikipedia:** [Covering space](https://en.wikipedia.org/wiki/Covering_space). It says: “If X is a path-connected space and p: E → X a connected covering, then the induced group homomorphism p<sub>\#</sub>: π₁(E) → π₁(X) with p<sub>\#</sub>(\[γ\]) = \[p ∘ γ\], is injective and the subgroup p<sub>\#</sub>(π₁(E)) of π₁(X) consists of the homotopy classes of loops in X, whose lifts are loops in E.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### A free action of a finite group on a Hausdorff space is a covering space action

**Remember:** A group action by homeomorphisms is a covering space action when every point has an open neighborhood U with gU ∩ U empty for all non-identity g.

*True by definition. Confidence: medium.* MSC 57M10 (Covering spaces and low-dimensional topology), 57S30, 54H15. arXiv math.AT, math.GN. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let a group G act on a space Y by homeomorphisms. The action is a covering space action if each point of Y has an open neighbourhood U with gU ∩ U empty for every g other than the identity. This is Hatcher's name. Many books call it properly discontinuous, but others, like the quote, use that name for a different condition. For such an action, the map from Y onto the orbit space Y/G is a covering map: over the image of U it is the stack of disjoint copies gU.

**Problem.** An action is free if only the identity fixes a point. Every free action of a finite group on a Hausdorff space is a covering space action. For example, x ↦ −x makes the group of order 2 act on the sphere Sⁿ, so Sⁿ → ℝPⁿ is a covering map with two sheets. The orbit space need not be Hausdorff. The action n·(x, y) = (2ⁿx, 2⁻ⁿy) of ℤ on the plane without the origin is a covering space action, and its orbit space is not Hausdorff.

**How the definition helps.** The definition asks for one open set, and a finite group lets one build it. Take y in Y. The points gy are all different, because the action is free. They are finitely many, so the Hausdorff property gives disjoint open sets V<sub>g</sub> with gy in V<sub>g</sub>. Let U be the intersection of the sets g⁻¹V<sub>g</sub>. Then U lies in V<sub>e</sub>, for the identity e, and gU lies in V<sub>g</sub>. So gU misses U when g ≠ e (our own proof). The work is the proof that the orbit map is a covering map. In the example, the set where \|a\|/√2 &lt; \|x\| &lt; √2·\|a\| works for a point (a, b) with a ≠ 0, and likewise when b ≠ 0. Every neighbourhood of (1, 0) holds a point (1, 2⁻ⁿ). It is in the orbit of (2⁻ⁿ, 1), which is near (0, 1). So these two orbits have no disjoint neighbourhoods (our own check).

**Wikipedia:** [Group action](https://en.wikipedia.org/wiki/Group_action). It says: “The action is properly discontinuous if for every compact subset K ⊂ X there are only finitely many g ∈ G such that (g·K) ∩ K ≠ ∅. This is strictly stronger than wandering; for instance the action of ℤ on ℝ²∖{(0,0)} given by n·(x,y) = (2ⁿx, 2⁻ⁿy) is wandering and free but not properly discontinuous.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### A simply connected covering space covers every path-connected covering space of the same base

**Remember:** A universal covering space of X is a covering space that is simply connected: path-connected with every loop deforming to a constant loop with fixed ends.

*True by definition.* MSC 57M10 (Covering spaces and low-dimensional topology), 55Q05. arXiv math.AT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A covering map p : E → X is a continuous map such that each point of X has an open neighbourhood whose preimage is a union of disjoint open sets, each mapped homeomorphically onto it. Then E is a covering space of X. A space is simply connected if it is path-connected and every loop in it deforms to a constant loop with its ends fixed. A universal covering space of X is a covering space that is simply connected. An example is ℝ over the circle S¹.

**Problem.** Let X be path-connected and locally path-connected (each point has arbitrarily small path-connected open neighbourhoods). Let p : Z → X be a universal covering space, and let q : E → X be a covering map with E path-connected. Choose z₀ in Z and e₀ in E over the same point of X. Then exactly one map a : Z → E satisfies q ∘ a = p and a(z₀) = e₀, and a is a covering map onto E.

**How the definition helps.** With this definition the theorem is one use of the lifting criterion. It says that a map f from a path-connected, locally path-connected space lifts through q exactly when f sends the fundamental group π₁, the group of loops up to deformation, into the image of π₁(E, e₀). Take f = p. The space Z is locally path-connected because X is, and π₁(Z) is trivial, so the lift a exists. Lifting paths from e₀ shows that a is onto. Over a path-connected open set that p and q both cover evenly, a maps each sheet of p homeomorphically onto a sheet of q, so a is a covering map (our own account). The work is the lifting criterion. The definition does not give existence: the Hawaiian earring, the circles of radius 1/n in the plane that touch at one point, has no simply connected covering space.

**Wikipedia:** [Covering space](https://en.wikipedia.org/wiki/Covering_space). It says: “A universal covering is a simply connected covering. If they exist, they are unique up to isomorphism.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Closed lifts identify the subgroup of a covering

**Remember:** Monodromy acts on a covering's fiber over the base point by sending each starting point to the endpoint of a loop class's lift from it.

*True by definition.* MSC 57M10 (Covering spaces and low-dimensional topology), 55Q05. arXiv math.AT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Monodromy lets a loop class act on the fiber of a covering, the points over the base point. It moves a starting point to the endpoint of the loop’s lift from there.

**Problem.** For a covering, the loop classes that fix a chosen point form its monodromy stabilizer. This subgroup consists exactly of the classes of loops that project from loops upstairs based at that point.

**How the definition helps.** A class fixes the chosen point exactly when its lift from there is closed (our own). Conversely, a based loop upstairs is the unique lift of its projection. Homotopy lifting makes the endpoint independent of the representative.

**nLab:** [monodromy](https://ncatlab.org/nlab/show/monodromy). It says: “it is independent of the choice of γ in the given homotopy class of paths due to the homotopy-lifting property”

**Sources:** none listed.

### Defining universal covers by a universal property makes them unique

**Remember:** Over a connected pointed base B, a connected pointed cover is universal when it has a unique projection-commuting, basepoint-preserving map to every connected pointed cover.

*True by definition.* MSC 57M10 (Covering spaces and low-dimensional topology). arXiv math.AT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** Fix a connected pointed base B. A connected pointed cover is universal if it has exactly one map over B to every connected pointed cover. A map over B commutes with the projections and keeps base points.

**Problem.** A pointed universal cover is unique up to a unique isomorphism over the base.

**How the definition helps.** Uniqueness of maps forces both composites to be identities. Each composite is a map over B from a universal cover to itself, and the identity is the only one (our own).

**nLab:** [universal covering space](https://ncatlab.org/nlab/show/universal+covering+space). It says: “and that these are unique once we specify the image of a single point, which we may freely do (in the given fiber).”

**Sources:**

- [Allen Hatcher, Algebraic Topology, §1.3](https://pi.math.cornell.edu/~hatcher/AT/ATch1.pdf)

### Describing covers as coset actions makes the deck group N(H)/H

**Remember:** Over path-connected, locally path-connected B, a connected cover's fiber is stabilizer cosets Hg with right π₁(B,b)-action, and deck transformations are the commuting permutations.

*True by definition.* MSC 57M10 (Covering spaces and low-dimensional topology). arXiv math.AT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a connected cover of a path-connected, locally path-connected base B, lifting loops makes G = π₁(B,b) act on the fiber. Choosing a point upstairs turns the fiber into the cosets Hg of its stabilizer H, with G acting by right multiplication. Deck transformations become the permutations of these cosets that commute with this action.

**Problem.** For such a cover, its group of deck transformations is isomorphic to N(H)/H, where N(H) consists of elements n satisfying nHn⁻¹ = H.

**How the definition helps.** Such a permutation is fixed by where it sends H, say to Hn, and then it sends Hg to Hng (our own). This gives a well-defined permutation exactly when Hn has stabilizer H, that is nHn⁻¹ = H (our own). Composition multiplies representatives, and n in H gives the identity, so the group is N(H)/H.

**nLab:** [category of covering spaces](https://ncatlab.org/nlab/show/category+of+covering+spaces). It says: “For X a topological space then forming monodromy is a functor from the category of covering spaces over X to that of permutation groupoid representations of the fundamental groupoid of X”

**Sources:**

- [Allen Hatcher, Algebraic Topology, §1.3, Proposition 1.39](https://pi.math.cornell.edu/~hatcher/AT/ATch1.pdf)

### Disjoint translates turn orbit maps into coverings

**Remember:** A covering space action is a group action by homeomorphisms where each point has an open neighborhood U disjoint from gU for g ≠ 1; the orbit space identifies each orbit.

*Rules out counterexamples.* MSC 57M10 (Covering spaces and low-dimensional topology), 55Q05. arXiv math.AT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A covering space action is an action of a group on a space by homeomorphisms with disjoint translates. That is, each point has an open neighborhood U that meets none of its translates gU for g ≠ 1. The orbit space identifies points in the same orbit.

**Problem.** The orbit map of a covering space action is a covering map. If the original space is path-connected and simply connected, the orbit space has fundamental group isomorphic to the acting group.

**How the definition helps.** The translates of such a U are disjoint sheets, each mapped homeomorphically onto the image of U, so the orbit map is a covering (our own). In a simply connected space, a loop’s lift ends at a unique translate of its start, which matches loop classes with group elements (our own). A free action is not enough: rational translations of the line have dense orbits (our own).

**nLab:** [fundamental theorem of covering spaces](https://ncatlab.org/nlab/show/fundamental+theorem+of+covering+spaces). It says: “the automorphism group of the universal covering space of X coincides with the fundamental group π₁(X,x) itself”

**Sources:** none listed.

### Evenly covered neighborhoods guarantee lifts of whole paths

**Remember:** A covering map is a continuous surjection where each base point has an evenly covered open neighborhood whose preimage is disjoint open sheets mapped homeomorphically onto it.

*Rules out counterexamples.* MSC 57M10 (Covering spaces and low-dimensional topology). arXiv math.AT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A covering map is a continuous surjection in which every point of the base has an evenly covered open neighborhood. Its inverse image is a disjoint union of open sheets, each mapped homeomorphically onto the neighborhood.

**Problem.** Every path in the base of a covering map lifts uniquely to a path upstairs once its starting point upstairs is chosen.

**How the definition helps.** Each sheet inverts the map on a whole neighborhood, so a path segment inside that neighborhood lifts in one step (our own). Compactness of the time interval splits the path into finitely many such segments (our own). The local homeomorphism t ↦ exp(2πit) from (0, 2) onto the circle fails, since one positive turn from 1 would end at the missing point 2 (our own).

**nLab:** [covering space](https://ncatlab.org/nlab/show/covering+space). It says: “by the triviality of the covering space over Uₓⱼ and the first argument above, there is a unique lift”

**Sources:** none listed.

### Every map from Sⁿ to the circle with n ≥ 2 lifts to the line, so it is null-homotopic

**Remember:** Given a covering map p : E → X, a lift of f : Y → X is a map g : Y → E with p ∘ g = f, and f, p induce f\_∗ and p\_∗ into the fixed-end loop group π₁(X, x₀).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57M10 (Covering spaces and low-dimensional topology), 55Q05. arXiv math.AT. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A covering map p : E → X is a continuous map such that each point of X has an open neighbourhood whose preimage is a union of disjoint open sets, each mapped homeomorphically onto it. A lift of a map f : Y → X is a map g : Y → E with p ∘ g = f. Choose y₀ in Y and e₀ in E with f(y₀) = p(e₀) = x₀. Let f<sub>\*</sub> and p<sub>\*</sub> be the homomorphisms that f and p induce into the fundamental group π₁(X, x₀), the group of loops at x₀ up to deformation with fixed ends.

**Problem.** Let Y be path-connected and locally path-connected (each point has arbitrarily small path-connected open neighbourhoods). Then f has a lift g with g(y₀) = e₀ exactly when f<sub>\*</sub>(π₁(Y, y₀)) lies in p<sub>\*</sub>(π₁(E, e₀)), and this lift is unique. For n ≥ 2 the sphere Sⁿ meets these conditions and has trivial fundamental group. So every map Sⁿ → S¹ lifts to the covering space ℝ of the circle. Since ℝ is contractible, the map is null-homotopic: it deforms to a constant map.

**How the definition helps.** The proof builds the lift along paths. For y in Y, choose a path a from y₀ to y, lift f ∘ a from e₀, and let g(y) be the end of the lift. A second path b gives the loop a·b⁻¹ at y₀. The two lifts have the same end exactly when the image of this loop under f lifts to a loop at e₀, that is, when its class lies in the image of p<sub>\*</sub>. So the condition makes g(y) independent of the path, and local path-connectedness makes g continuous (our own account). The work is the unique lifting of paths and of their deformations. Local path-connectedness is needed. The Warsaw circle is the graph of sin(1/x) for 0 &lt; x ≤ 1 with its limit segment, closed up by an arc. Its π₁ is trivial, but collapsing the limit segment gives a map onto S¹ with no lift to ℝ (an exercise in Hatcher's section 1.3).

**Wikipedia:** [Homotopy groups of spheres](https://en.wikipedia.org/wiki/Homotopy_groups_of_spheres). It says: “In addition, because S² is simply connected, by the lifting criterion, any map from S² to S¹ can be lifted to a map into the real line and the nullhomotopy descends to the downstairs space (via composition).”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Pairs with matching images let coverings change base spaces

**Remember:** The pullback of a covering p : E → X along continuous f : Y → X is {(y, e) ∈ Y × E : f(y) = p(e)}, projecting to y with fiber over y copying p's over f(y).

*True by definition.* MSC 57M10 (Covering spaces and low-dimensional topology). arXiv math.AT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Take a covering p: E → X and a continuous map f: Y → X. The pullback is the set of pairs (y, e) with f(y) = p(e), with the topology from Y × E. It projects to y, and its fiber over y is a copy of the fiber of p over f(y).

**Problem.** Pulling back a covering map along any continuous map gives a covering map over the new base.

**How the definition helps.** Over the inverse image of an evenly covered neighborhood, each sheet of p gives one sheet of the pullback (our own). If s inverts p on a sheet, the new sheet is the set of pairs (y, s(f(y))) (our own). The map y ↦ (y, s(f(y))) is a continuous inverse to projection there (our own).

**nLab:** [pullback bundle](https://ncatlab.org/nlab/show/pullback+bundle). It says: “the pullback bundle f∗ E → Y is (if it exists) simply the pullback of p along f, regarded as a bundle over Y.”

**Sources:** none listed.

### Path classes build a simply connected covering space

**Remember:** The space of path classes takes basepoint paths up to fixed-end deformation, projects to endpoints, with basic open continuations in path-connected open sets whose loops contract.

*True by definition.* MSC 57M10 (Covering spaces and low-dimensional topology), 55Q05. arXiv math.AT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The space of path classes has as points the paths from a fixed point, identified when they deform into each other with both endpoints fixed. It projects each class to its endpoint. A basic open set around a class consists of its continuations by paths inside a path-connected open set whose loops contract in the space.

**Problem.** Let every point of a path-connected, locally path-connected space have a neighborhood whose loops contract in the space. Then the space of path classes is a simply connected covering space.

**How the definition helps.** A path class remembers how it reached its endpoint, so a closed lift must project to a loop that contracts (our own). The neighborhood condition makes the projection a covering, because continuations to the same nearby endpoint give the same class (our own). Lifting initial segments shows the cover is path-connected, and lifting a contraction shows each loop upstairs contracts (our own).

**nLab:** [universal covering space](https://ncatlab.org/nlab/show/universal+covering+space). It says: “whose points are homotopy classes of paths in X starting at x₀, with the projection X⁽¹⁾ → X projecting to the endpoint of a path.”

**Sources:** none listed.

### The number of sheets of a path-connected covering space equals the index of its subgroup in the fundamental group

**Remember:** The number of sheets of a covering over a connected base is the constant fiber count where small neighborhoods lift to disjoint homeomorphic copies.

*True by definition.* MSC 57M10 (Covering spaces and low-dimensional topology), 57M05. arXiv math.AT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A covering map p : E → X is a continuous map such that each point of X has an open neighbourhood U whose preimage is a union of disjoint open sets, the sheets over U, each mapped homeomorphically onto U. The number of points of the fibre p⁻¹(x), finite or infinite, is the same for all x in U. So it is constant when X is connected, and it is then the number of sheets, or the degree, of the covering.

**Problem.** Let p : E → X be a covering map with E and X path-connected, and let e₀ lie over x₀. Let H be the image of π₁(E, e₀) in the fundamental group π₁(X, x₀), the group of loops at x₀ up to deformation with fixed ends. Then the number of sheets equals the index of H. So a path-connected covering space of a simply connected space has one sheet, and the covering map is a homeomorphism. Since π₁(ℝPⁿ) has order 2 for n ≥ 2, a path-connected covering space of real projective space ℝPⁿ has one or two sheets.

**How the definition helps.** Lifting loops counts the fibre. A loop f at x₀ has exactly one lift that starts at e₀. Its end lies over x₀ and depends only on the class of f, because deformations lift too. Every point e over x₀ is such an end: take the image of a path in E from e₀ to e. Two loops f and f′ give the same end exactly when f followed by the reverse of f′ lifts to a loop at e₀, that is, when \[f\]\[f′\]⁻¹ lies in H. So the points over x₀ match the cosets Hg (our own account of the proof). The work is the unique lifting of paths and of their deformations. In the quote, X<sub>H</sub> is the covering space that belongs to H.

**Wikipedia:** [Covering space](https://en.wikipedia.org/wiki/Covering_space). It says: “For a subgroup H ⊂ π₁(X) with index \[π₁(X):H\] = d, the covering α: X<sub>H</sub> → X has degree d.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Allowing the empty manifold makes it a manifold of every dimension

**Remember:** For n ≥ 0, a topological n-manifold is a second-countable Hausdorff space where every point has a neighborhood homeomorphic to ℝⁿ.

*True by definition. Confidence: low.* MSC 57N99 (Topological manifolds), 54A05. arXiv math.GT, math.GN. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For n ≥ 0, a topological n-manifold is a second-countable Hausdorff space in which every point has a neighborhood homeomorphic to ℝⁿ.

**Problem.** The empty space is an n-manifold for every n. So the invariance of dimension, which says that a manifold has only one dimension, holds only for nonempty manifolds.

**How the definition helps.** The empty space has no points to test, so the Hausdorff and chart conditions hold for every n, and the empty family is a countable base. Since this works for every n, uniqueness of dimension needs a nonempty manifold (our own).

**Paper or page:** [Empty Topological Space is n-Manifold](https://proofwiki.org/wiki/Empty_Topological_Space_is_n-Manifold), [Empty Topological Space is Hausdorff](https://proofwiki.org/wiki/Empty_Topological_Space_is_Hausdorff). It says: “Let T = (∅, {∅}) be the empty topological space. Then T is a topological n-manifold for every n ∈ ℕ.”

**Sources:**

- [ProofWiki, Empty Topological Space is n-Manifold](https://proofwiki.org/wiki/Empty_Topological_Space_is_n-Manifold)
- [ProofWiki, Empty Topological Space is Hausdorff](https://proofwiki.org/wiki/Empty_Topological_Space_is_Hausdorff)

### Cell counts make Euler characteristic additive for subcomplexes and quotients

**Remember:** The Euler characteristic χ of a finite CW complex is the alternating sum of cell counts by dimension, and a subcomplex is a cell union containing each cell's boundary.

*True by definition.* MSC 57Q05 (General topology of complexes), 55N10. arXiv math.AT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Euler characteristic χ of a finite CW complex is the alternating sum of its numbers of cells in each dimension. A subcomplex is a union of cells that contains the boundary of each of its cells.

**Problem.** For subcomplexes A and B of a finite CW complex, χ(A ∪ B) = χ(A) + χ(B) − χ(A ∩ B). For a nonempty subcomplex A of X, χ(X) = χ(A) + χ(X/A) − 1.

**How the definition helps.** Both formulas are cell counts. A union counts shared cells once, and X/A keeps the cells outside A and replaces A by one 0-cell (our own). For arbitrary pieces the formula fails: a point and its complement in the line have χ equal to 1 and 2, but the line has χ = 1.

**Wikipedia:** [Euler characteristic](https://en.wikipedia.org/wiki/Euler_characteristic). It says: “If X is a finite CW-complex and A is a subcomplex, then χ(X) = χ(A) + χ(X/A) − 1.”

**Sources:** none listed.

### Cell counts make Euler characteristic multiply on products

**Remember:** The Euler characteristic χ of a finite CW complex sums +1 for even-dimensional cells and −1 for odd, while product i- and j-cells yield (i + j)-cells.

*True by definition.* MSC 57Q05 (General topology of complexes), 55U25. arXiv math.AT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Euler characteristic χ of a finite CW complex counts its cells with sign +1 in even dimensions and −1 in odd dimensions. In a product of two complexes, an i-cell times a j-cell is an (i + j)-cell.

**Problem.** For finite CW complexes M and N, χ(M × N) = χ(M) · χ(N).

**How the definition helps.** The sign of a product cell is (−1)ⁱ⁺ʲ, the product of the signs of its two factors (our own). Summing over all pairs of cells gives χ(M)χ(N).

**Wikipedia:** [Euler characteristic](https://en.wikipedia.org/wiki/Euler_characteristic). It says: “Also, the Euler characteristic of any product space M × N is χ(M × N) = χ(M) · χ(N).”

**Sources:** none listed.

### Cell counts make Euler characteristic scale by the covering degree

**Remember:** A finite CW complex's Euler characteristic χ is the alternating sum of cell counts by dimension, and a k-sheeted cover is a covering map with k preimages per point.

*True by definition.* MSC 57Q05 (General topology of complexes), 57M10. arXiv math.AT, math.GT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Euler characteristic χ of a finite CW complex is the alternating sum of its numbers of cells in each dimension. A k-sheeted cover is a covering map under which every point has exactly k preimages (our own).

**Problem.** A k-sheeted cover of a finite CW complex has k times its Euler characteristic.

**How the definition helps.** Each cell lifts to exactly k cells of the same dimension, because its characteristic map from a simply connected disk lifts in exactly k ways (our own). The lifted cells make the cover a CW complex with k times as many cells in each dimension, so χ multiplies by k.

**Wikipedia:** [Euler characteristic](https://en.wikipedia.org/wiki/Euler_characteristic). It says: “Similarly, for a k-sheeted covering space M̃ → M, one has χ(M̃) = k · χ(M).”

**Sources:** none listed.

### The derivative frames regular fibers through a homotopy

**Remember:** A normal framing smoothly chooses bases of normal directions modulo tangents, and a regular fiber's induced framing pulls back one target tangent basis via the derivative.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57R15 (Specialized structures on manifolds (spin manifolds, framed manifolds, etc.)), 57R35. arXiv math.DG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A normal framing of a submanifold is a smooth choice of basis for its normal directions, the tangent directions modulo those along it. On the fiber over a regular value, the derivative maps the normal directions isomorphically onto the tangent space at that value. The induced framing of the fiber is the preimage of one chosen basis of that tangent space.

**Problem.** Take smoothly homotopic maps from a compact manifold without boundary to a sphere, and fix a basis at a common regular value. Then a submanifold of the product with an interval joins the two fibers, with a normal framing extending both induced framings.

**How the definition helps.** The derivative pulls the one target basis back to a framing of the whole joining fiber, ends included (our own). Make the homotopy constant near the ends, then perturb it away from the ends so that the chosen value is regular (our own). The preimage theorem for manifolds with boundary gives the joining submanifold (our own).

**nLab:** [Pontryagin's theorem](https://ncatlab.org/nlab/show/Pontryagin%27s+theorem). It says: “regular pre-image of 0”

**Sources:**

- [John Milnor, Topology from the Differentiable Viewpoint](https://people.dm.unipi.it/benedett/MILNOR-TDVPOINT.pdf)

### Boundary tangency keeps compact manifold flows complete

**Remember:** A vector field on a manifold with boundary is tangent to the boundary if every boundary point's arrow lies in the boundary's tangent space.

*Rules out counterexamples. Confidence: medium.* MSC 57R25 (Vector fields, frame fields in differential topology), 58A05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A vector field on a manifold with boundary is tangent to the boundary if at each boundary point its arrow lies in the boundary’s tangent space.

**Problem.** On a compact smooth manifold with boundary, a smooth vector field tangent to the boundary has a flow for all real times.

**How the definition helps.** Tangency gives solutions inside the boundary, and uniqueness keeps other flow lines off it (our own). So no flow line can leave, and compactness extends every solution to all real times (our own). Without tangency, the constant field 1 on the closed unit interval flows out through its right endpoint (our own).

**nLab:** [flow of a vector field](https://ncatlab.org/nlab/show/flow+of+a+vector+field). It says: “Then v has a unique maximal flow”

**Wikipedia:** [Vector field](https://en.wikipedia.org/wiki/Vector_field). It says: “On a compact manifold without boundary, every smooth vector field is complete.”

**Sources:** none listed.

### Compact support prevents a flow from escaping in finite time

**Remember:** A vector field has compact support if it vanishes outside a compact set, and is complete if the solution through every point exists for all real time.

*Rules out counterexamples.* MSC 57R25 (Vector fields, frame fields in differential topology), 58A05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A vector field has compact support if it vanishes outside some compact set. The field is complete if the solution through every point exists for all real times.

**Problem.** Every smooth vector field with compact support on a manifold without boundary is complete.

**How the definition helps.** Every flow line stays in one compact set, because points outside the support are fixed and uniqueness keeps other flow lines from reaching them (our own). A solution that stays in a compact set extends past any finite time (our own). Without compact support, x′ = x² from 1 has solution 1 ÷ (1 − t), which blows up at time one (our own).

**Wikipedia:** [Vector field](https://en.wikipedia.org/wiki/Vector_field). It says: “In particular, compactly supported vector fields on a manifold are complete.”

**Sources:** none listed.

### The flow definition of the bracket detects commuting flows

**Remember:** The Lie bracket \[X, Y\] is the rate of change at time zero of Y pulled back along X's flow.

*True by definition.* MSC 57R25 (Vector fields, frame fields in differential topology), 58A05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Lie bracket \[X, Y\] is the rate of change at time zero of Y pulled back along the flow of X. So \[X, Y\] = 0 says that the flow of X does not change Y at its first instant.

**Problem.** Two smooth vector fields with flows defined for all time have commuting flows exactly when their Lie bracket is zero.

**How the definition helps.** The flow law spreads a zero rate at time zero to all times, so the flow of X preserves Y; the converse reads this backward (our own). A map preserving Y carries flow lines of Y to flow lines of Y, so by uniqueness the flows commute (our own). A standard theorem identifies this rate with the usual commutator of directional derivatives (our own).

**nLab:** [Lie derivative](https://ncatlab.org/nlab/show/Lie+derivative), [Lie bracket of vector fields](https://ncatlab.org/nlab/show/Lie+bracket+of+vector+fields). It says: “Alternatively, we can set \[u,v\] = ℒᵤ v = −ℒᵥ u”

**Sources:** none listed.

### Constant ends make smooth homotopies easy to join

**Remember:** In the constant-end convention, a smooth homotopy from time 0 to 1 is a smooth family of maps equal to its first map near 0 and last near 1.

*True by definition.* MSC 57R35 (Differentiable mappings in differential topology), 58A05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A smooth homotopy is a smooth family of maps from time zero to time one. In the constant-end convention, the family equals its first map near time zero and its last map near time one.

**Problem.** Smooth homotopy is an equivalence relation on smooth maps between two manifolds, including when the maps must stay fixed on a specified subset.

**How the definition helps.** At the join, both families equal the middle map on a whole time interval, so the joined family is smooth (our own). Constant families give reflexivity, and reversing time gives symmetry (our own). Any smooth homotopy gains constant ends after a smooth change of time that stays at zero and one near the ends (our own).

**Paper or page:** [Smooth Homotopy is an Equivalence Relation](https://proofwiki.org/wiki/Smooth_Homotopy_is_an_Equivalence_Relation). It says: “Then ∼ is an equivalence relation.”

**Sources:**

- [John Milnor, Topology from the Differentiable Viewpoint](https://people.dm.unipi.it/benedett/MILNOR-TDVPOINT.pdf)

### Joint transversality excludes families with only bad parameters

**Remember:** A smooth family F: M × P → N is jointly transverse to an embedded submanifold S when at every y = F(x, p) ∈ S, its x- and p-derivatives plus TᵧS span TᵧN.

*Rules out counterexamples.* MSC 57R35 (Differentiable mappings in differential topology), 58K05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A smooth family F: M × P → N, with parameters in P, is jointly transverse to an embedded submanifold S of N under one condition. At every (x,p) with y = F(x,p) in S, the derivatives of F in x and p together with TᵧS span TᵧN.

**Problem.** For a jointly transverse smooth family on manifolds without boundary, almost every parameter gives a transverse map. The exceptional parameters form a set of measure zero in local coordinates.

**How the definition helps.** Joint transversality makes the inverse image of S a manifold, and every regular value of its projection to P is a transverse parameter (our own). Sard’s theorem says the other parameters have measure zero (our own). The family constantly equal to zero in ℝ is transverse to the point zero for no parameter (our own).

**nLab:** [transversal maps](https://ncatlab.org/nlab/show/transversal+maps). It says: “the differentials of f and g in these points span the entire tangent space at z in the sense that”

**Sources:**

- [Victor Guillemin and Alan Pollack, Differential Topology](https://web.math.ucsb.edu/~bigelow/books/guillemin_pollack.pdf)

### Properness makes regular fiber counts locally constant

**Remember:** A smooth map is proper when compact sets have compact preimages, and in equal dimensions a value is regular when the derivative is invertible at every preimage.

*Rules out counterexamples.* MSC 57R35 (Differentiable mappings in differential topology). arXiv math.DG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A smooth map is proper if the inverse image of every compact set is compact. Between manifolds of equal dimension, a value is regular if the derivative is invertible at every preimage.

**Problem.** For a proper smooth map between manifolds of equal dimension without boundary, the number of preimages is finite and constant near each regular value.

**How the definition helps.** By the inverse function theorem, the map is a diffeomorphism on a small patch around each preimage of a regular value. So the fiber is discrete, and properness makes it compact, hence finite (our own). The rest of the source, outside these patches, has closed image by properness, and nearby values avoid it (our own). Without properness, t ↦ (cos t, sin t) on (0, 4π) hits (1, 0) once and nearby circle points twice (our own).

**nLab:** [local diffeomorphism](https://ncatlab.org/nlab/show/local+diffeomorphism). It says: “f restricted to U is a diffeomorphism onto its image”

**Sources:**

- [John Milnor, Topology from the Differentiable Viewpoint](https://people.dm.unipi.it/benedett/MILNOR-TDVPOINT.pdf)

### Regular values need not be hit for Sard’s theorem

**Remember:** A point is a regular value of a smooth map if the derivative is onto at every preimage, which holds vacuously when it has no preimages.

*Makes the theorem clean to state or prove.* MSC 57R35 (Differentiable mappings in differential topology), 58K05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A value of a smooth map is regular if the derivative is onto at every preimage. A point that the map misses has no preimages, so it is regular.

**Problem.** Every nonempty open part of the target contains a regular value of a smooth map between manifolds without boundary. If the source has lower dimension than the target, every regular value lies outside the image.

**How the definition helps.** Since missed points count as regular, Sard’s theorem, which says critical values have measure zero, puts regular values in every nonempty open set (our own). If the source has lower dimension, no derivative is onto, so the regular values are exactly the missed points (our own). An image-only definition would give the inclusion of a line into a plane no regular values (our own).

**nLab:** [Sard's theorem](https://ncatlab.org/nlab/show/Sard%27s+theorem). It says: “Then the set of critical values in N is a meager subset (alias first category subset) and a negligible subset (alias measure zero subset) of N.”

**Paper or page:** [Generalizing Andreev's Theorem via circle patterns](https://arxiv.org/abs/2308.14386v2). It says: “has zero measure in N.”

**Sources:**

- [John Milnor, Topology from the Differentiable Viewpoint](https://people.dm.unipi.it/benedett/MILNOR-TDVPOINT.pdf)
- [Arthur Sard, The measure of the critical values of differentiable maps (1942)](https://doi.org/10.1090/S0002-9904-1942-07811-6)

### Regular values rule out crossing level sets

**Remember:** A regular value of a smooth map is a target point where the derivative surjects onto the target tangent space at every preimage.

*Rules out counterexamples.* MSC 57R35 (Differentiable mappings in differential topology), 58A05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A target point of a smooth map is a regular value if the derivative is onto the target tangent space at every preimage.

**Problem.** For a smooth map between manifolds without boundary, each nonempty fiber over a regular value is an embedded submanifold, locally a coordinate slice. Its dimension equals the source dimension minus the target dimension.

**How the definition helps.** Near each preimage of a regular value, the inverse function theorem supplies coordinates in which the map is a coordinate projection (our own). A fiber of a coordinate projection is a coordinate slice whose dimension is the source dimension minus the target dimension. Without regularity, the zero fiber of (x, y) ↦ xy is two crossing axes (our own).

**nLab:** [regular value](https://ncatlab.org/nlab/show/regular+value). It says: “at a regular value q ∈ Y is a smooth manifold of X.”

**Paper or page:** [Diffgeo: Manifolds](https://venhance.github.io/napkin/Napkin.pdf). It says: “Then M is a manifold of dimension n−m.”

**Sources:**

- [Victor Guillemin and Alan Pollack, Differential Topology](https://web.math.ucsb.edu/~bigelow/books/guillemin_pollack.pdf)

### Regularity on the boundary rules out touching fibers

**Remember:** A value is regular on a manifold with boundary and its boundary when the derivative is onto at every preimage and stays onto using only boundary directions.

*Rules out counterexamples. Confidence: medium.* MSC 57R35 (Differentiable mappings in differential topology), 57R40. arXiv math.DG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A value is regular for a map on a manifold with boundary if the derivative is onto at every preimage. It is also regular for the boundary restriction if the derivative stays onto when only directions along the boundary are used.

**Problem.** Let a smooth map have a source with boundary and a target without boundary. A nonempty fiber regular for both the map and its boundary restriction is an embedded manifold with boundary exactly on the source boundary.

**How the definition helps.** Being onto along the boundary lets the map be a coordinate projection that leaves the half-space coordinate free (our own). So the fiber meets the boundary as a half-space slice, with coordinates from the inverse function theorem (our own). Without the boundary condition, the zero fiber of y − x² on y ≥ 0 touches the edge but has no boundary there (our own).

**Paper or page:** [Bounded domains in the 3-dimensional space](https://arxiv.org/abs/2511.01278v1). It says: “the inverse image F⁻¹(z) is the domain with boundary (F\|∂M)⁻¹(z).”

**Sources:**

- [John Milnor, Topology from the Differentiable Viewpoint](https://people.dm.unipi.it/benedett/MILNOR-TDVPOINT.pdf)

### Transversality gives intersections the expected dimension

**Remember:** Transverse embedded submanifolds have tangent spaces that together span the ambient tangent space at every common point.

*Rules out counterexamples.* MSC 57R35 (Differentiable mappings in differential topology), 57R40. arXiv math.DG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Two embedded submanifolds meet transversely if, at every common point, their tangent spaces together span the ambient tangent space.

**Problem.** In a smooth manifold without boundary, a nonempty transverse intersection of two embedded submanifolds without boundary is an embedded submanifold. Its codimension is the sum of their codimensions.

**How the definition helps.** Each submanifold is locally the zero set of independent equations, one per codimension, and transversality keeps the combined equations independent (our own). So the regular value theorem gives a submanifold that loses one dimension per equation, and codimensions add (our own). Without transversality, the surfaces z = 0 and z = xy meet in two crossing lines (our own).

**Wikipedia:** [Transversality](https://en.wikipedia.org/wiki/Transversality). It says: “their separate tangent spaces at that point together generate the tangent space of the ambient manifold at that point”

**Sources:**

- [Victor Guillemin and Alan Pollack, Differential Topology](https://web.math.ucsb.edu/~bigelow/books/guillemin_pollack.pdf)

### Closed embedded submanifolds admit smooth extensions

**Remember:** A closed embedded submanifold is a closed subset that locally looks like a coordinate slice where the extra coordinates vanish.

*Rules out counterexamples.* MSC 57R40 (Embeddings in differential topology), 58A05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An embedded submanifold looks, in suitable local coordinates, like a slice where the extra coordinates vanish. It is closed if it is closed as a subset, so every point off it has an open neighborhood that misses it (our own).

**Problem.** Every smooth real function on an embedded submanifold without boundary extends smoothly to the ambient manifold if the submanifold is closed as a subset.

**How the definition helps.** Extend the function in each slice chart by ignoring the extra coordinates, and use zero on the open complement (our own). Closedness makes these sets cover the manifold, and a smooth partition of unity glues the extensions into one function (our own). Without closedness, 1 ÷ x on (0, 1) has no continuous extension to ℝ (our own).

**nLab:** [partition of unity](https://ncatlab.org/nlab/show/partition+of+unity). It says: “Paracompact smooth manifolds admit locally finite smooth partitions of unity subordinate to any open cover”

**Sources:** none listed.

### Second countability excludes the long line from the embedding theorem

**Remember:** A space is second countable if a countable family of open sets produces every open set as a union.

*Rules out counterexamples.* MSC 57R40 (Embeddings in differential topology), 58A05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A space is second countable if a countable family of open sets gives every open set as a union.

**Problem.** Every finite-dimensional smooth manifold without boundary that is Hausdorff and second countable admits a smooth embedding into some Euclidean space. An embedding identifies the manifold smoothly with a submanifold carrying the topology inherited from that space.

**How the definition helps.** Every subset of Euclidean space is second countable, by the balls with rational centers and radii, so a manifold that embeds must be second countable (our own). This excludes the long line, which has smooth charts but is not second countable (our own). With second countability and the Hausdorff property, Whitney’s embedding theorem builds the embedding (our own).

**nLab:** [Whitney embedding theorem](https://ncatlab.org/nlab/show/Whitney+embedding+theorem). It says: “It is easier to see that every smooth manifold embeds into the Euclidean space of some dimension”

**Sources:** none listed.

### Slice charts make smooth graphs embedded submanifolds

**Remember:** An embedded submanifold is a subset that locally flattens in suitable ambient coordinates into a slice where extra coordinates vanish.

*True by definition.* MSC 57R40 (Embeddings in differential topology), 58A05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** An embedded submanifold is a subset that, in suitable ambient coordinates near each of its points, becomes a slice where the extra coordinates are zero.

**Problem.** The graph of a smooth map between manifolds without boundary is an embedded submanifold of their product. Projection onto the source gives a smooth bijection with smooth inverse.

**How the definition helps.** In the coordinates (x, y − f(x)), the graph of f is the slice where the second coordinate is zero (our own). This change has smooth inverse (x, y + f(x)), so it is a valid chart (our own). Projection to the source then has smooth inverse x ↦ (x, f(x)) (our own).

**nLab:** [submanifold](https://ncatlab.org/nlab/show/submanifold). It says: “For each point σ ∈ Σ there is a coordinate chart”

**Sources:** none listed.

### Tangent-map degree makes turning number invariant through immersed curves

**Remember:** The turning number of a smooth plane immersion γ: S¹ → ℝ² with nonzero velocity is the degree of its unit tangent map γ′/‖γ′‖: S¹ → S¹.

*True by definition.* MSC 57R42 (Immersions in differential topology), 55M25, 53A04. arXiv math.GT, math.DG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A smooth immersion γ: S¹ → ℝ² is a closed plane curve with nonzero velocity everywhere. Its turning number is the degree of the unit tangent map γ′/‖γ′‖: S¹ → S¹.

**Problem.** The turning number stays fixed in a deformation through immersed closed plane curves with continuously varying velocities.

**How the definition helps.** The nonzero velocities give a homotopy of unit tangent maps throughout the deformation. Homotopy invariance of degree gives the same turning number at both ends.

**Wikipedia:** [Regular homotopy](https://en.wikipedia.org/wiki/Regular_homotopy). It says: “two immersions are regularly homotopic if and only if they have the same turning number – equivalently, total curvature; equivalently, if and only if their Gauss maps have the same degree/winding number.”

**Sources:** none listed.

### The critical point condition makes the Hessian intrinsic

**Remember:** At a critical point where a smooth real function's first derivative vanishes, its Hessian in coordinates is the matrix of second partial derivatives.

*Rules out counterexamples.* MSC 57R70 (Critical points and critical submanifolds in differential topology), 58A05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A critical point of a smooth real function is a point where its first derivative vanishes. The Hessian of the function in given coordinates is the matrix of its second partial derivatives.

**Problem.** At a critical point, the Hessian matrices in different coordinates represent the same symmetric bilinear form on tangent vectors. They have the same counts of positive and negative eigenvalues.

**How the definition helps.** Under a change of coordinates with Jacobian J, the Hessian becomes JᵀHJ plus a term with first derivatives, which vanishes at a critical point (our own). Sylvester’s law of inertia then keeps the counts of positive and negative eigenvalues. Away from critical points this fails: f = x has second derivative 0 in x but 2 in y, where x = y + y².

**nLab:** [Hessian](https://ncatlab.org/nlab/show/Hessian). It says: “descends to the tangent space at x, and is pronounced as the Hessian of φ at the critical point x.”

**Sources:** none listed.

### Dihedral representations make Fox coloring counts link invariants

**Remember:** For n ≥ 3, a Fox n-coloring is a homomorphism from the link complement's fundamental group to a regular n-gon's symmetries sending single-strand meridians to reflections.

*True by definition. Confidence: medium.* MSC 57K10 (Knot theory), 57M05. arXiv math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The link group is the fundamental group of the complement of a link, and a meridian is a loop that circles one strand once. For n ≥ 3, a Fox n-coloring is a homomorphism from the link group to the symmetry group of a regular n-gon. It must send every meridian to a reflection.

**Problem.** A diagram labeling gives each arc a residue modulo n, with twice the over label equal to the sum of the under labels at each crossing. The number of diagram labelings equals the number of Fox n-colorings, so it does not depend on the link diagram (our own).

**How the definition helps.** A Fox n-coloring is defined from the link group and its meridians alone, and link equivalences preserve both, so the count needs no diagram (our own). A diagram presents the link group with one meridian generator per arc and one relation per crossing (our own). Label i stands for the reflection tsⁱ, with s the rotation by 2π/n and t one reflection, and each relation becomes the crossing rule (our own). Exactly n labelings are constant, so the existence of a nonconstant labeling is also a link invariant.

**Wikipedia:** [Fox n-coloring](https://en.wikipedia.org/wiki/Fox_n-coloring). It says: “Such reflections correspond to elements tsⁱ of the dihedral group, where t is a reflection and s is a generating (2π/n) rotation of the n-gon.”

**Sources:** none listed.

### Gauss map degree makes linking number invariant under isotopy

**Remember:** The linking number of two disjoint oriented knots is the degree of the torus-to-sphere Gauss map sending point pairs to the unit vector from the second to the first.

*True by definition.* MSC 57K10 (Knot theory), 55M25. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Take two disjoint oriented knots in space. The Gauss map sends a pair of points, one on each knot, to the unit vector from the second point to the first. The linking number is the degree of this map from the torus to the sphere, a signed count of preimages of a regular value.

**Problem.** Linking number stays fixed during an isotopy, a motion through disjoint knots.

**How the definition helps.** Moving the knots without collision deforms the Gauss map by a homotopy, and degree is a homotopy invariant. A diagram definition would instead need a check of each Reidemeister move. The deeper facts are the homotopy invariance of degree and its agreement with the crossing count.

**Wikipedia:** [Linking number](https://en.wikipedia.org/wiki/Linking_number). It says: “Isotopy invariance of the linking number is automatically obtained as the degree is invariant under homotopic maps. Any other regular value would give the same number, so the linking number doesn't depend on any particular link diagram.”

**Sources:**

- [Ricca, R. L.; Nipoti, B. (2011). Gauss' linking number revisited. Journal of Knot Theory and Its Ramifications 20(10), 1325–1343.](https://doi.org/10.1142/S0218216511009261)

### Knot complement homology makes linking number an integer

**Remember:** In an oriented knot K's complement, first homology ℤ is generated by a small positive loop around K, and a disjoint oriented loop's linking number is its multiple of that generator.

*True by definition.* MSC 57K10 (Knot theory), 55N10. arXiv math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The complement of an oriented knot K in space has first homology ℤ, generated by a small loop circling K once in the positive direction. The linking number of a disjoint oriented loop L with K is the integer n such that L represents n times this generator.

**Problem.** The linking number is an integer. So in any diagram, the signed count of crossings between two knots is even.

**How the definition helps.** The class of L is an integer multiple of the generator, so the linking number is an integer. The crossing formula says the signed count of mixed crossings is twice this integer, hence even (our own).

**nLab:** [linking number](https://ncatlab.org/nlab/show/linking+number). It says: “We deduce that n₁ − n₂ = 0 in all cases. Hence n₁ = n₂, and the linking number is equal to ½(2n₁) = n₁ = n₂.”

**Wikipedia:** [Linking number](https://en.wikipedia.org/wiki/Linking_number). It says: “More generally, if either of the curves is simple, then the first homology group of its complement is isomorphic to Z. In this case, the linking number is determined by the homology class of the other curve.”

**Sources:** none listed.

### Knot genus from orientable surfaces shows the unknot is not a sum

**Remember:** The genus of a tame knot in S³ is the minimum genus among compact, connected, orientable surfaces in S³ bounded by the knot.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57K10 (Knot theory), 57K14. arXiv math.GT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The genus of a tame knot in S³ is the least genus of a compact connected orientable surface in S³ whose boundary is the knot.

**Problem.** Knot genus is additive: the genus of K₁ \# K₂ is the genus of K₁ plus the genus of K₂. So a sum of two nontrivial knots is never the unknot.

**How the definition helps.** A knot of genus zero bounds a disk, so only the unknot has genus zero. So each nontrivial summand has positive genus, and additivity gives the sum positive genus (our own deduction). Schubert’s genus additivity theorem supplies the equality.

**Wikipedia:** [Seifert surface](https://en.wikipedia.org/wiki/Seifert_surface), [Connected sum](https://en.wikipedia.org/wiki/Connected_sum). It says: “In three dimensions, the unknot cannot be written as the sum of two non-trivial knots. This fact follows from additivity of knot genus”

**Sources:**

- [Herbert Seifert, Über das Geschlecht von Knoten, Mathematische Annalen 110 (1935) 571–592](https://doi.org/10.1007/BF01448044)

### Orientable Seifert surfaces give every knot a Seifert matrix

**Remember:** A Seifert surface in S³ is a compact connected oriented surface bounding an oriented link, with Seifert matrix Vᵢⱼ linking H₁ basis loop i to positively pushed-off loop j.

*Makes the theorem clean to state or prove.* MSC 57K10 (Knot theory), 57K14. arXiv math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Seifert surface for a tame oriented link in S³ is a compact connected oriented surface embedded in S³ whose oriented boundary is the link. Being oriented, it has a positive side, so each loop on it can be pushed off to that side. For basis loops of its first homology, the Seifert matrix entry Vᵢⱼ is the linking number of loop i with the pushed-off loop j.

**Problem.** Every tame oriented link has a Seifert surface, and its Seifert matrix V has integer entries. Up to a unit, det(V − tVᵀ) is the Alexander polynomial of the link.

**How the definition helps.** Because the surface has a positive side, each push-off is well defined, so each linking number Vᵢⱼ is a well-defined integer (our own explanation). The positive push-off minus the negative push-off counts intersections, so V − Vᵀ is the intersection matrix of the basis loops, up to sign convention. Seifert’s algorithm, joining separate pieces by tubes, gives existence, and the Seifert matrix formula gives the Alexander polynomial.

**Wikipedia:** [Seifert surface](https://en.wikipedia.org/wiki/Seifert_surface). It says: “The standard Möbius strip has the unknot for a boundary but is not a Seifert surface for the unknot because it is not orientable.”

**Sources:**

- [Herbert Seifert, Über das Geschlecht von Knoten, Mathematische Annalen 110 (1935) 571–592](https://doi.org/10.1007/BF01448044)

### Oriented knots factor uniquely into prime knots

**Remember:** A prime knot is nontrivial and not a connected sum of two nontrivial knots, where connected sum splices cut arcs of oriented knots in separate balls with matching orientations.

*Makes the theorem clean to state or prove.* MSC 57K10 (Knot theory). arXiv math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A prime knot is a nontrivial knot that is not a connected sum of two nontrivial knots. Connected sum places two oriented knots in separate balls, cuts a small arc from each, and joins the ends with matching orientations.

**Problem.** Every nontrivial tame oriented knot in S³ is a connected sum of prime knots uniquely up to oriented knot type and order.

**How the definition helps.** Excluding the unknot, the unit for connected sum, is what makes the factorization unique, as excluding 1 does for whole numbers (our own comparison). Schubert’s prime decomposition theorem gives existence and uniqueness. Orientation fixes how the ends are joined, so the factors are oriented knot types.

**Wikipedia:** [Connected sum](https://en.wikipedia.org/wiki/Connected_sum), [Prime knot](https://en.wikipedia.org/wiki/Prime_knot). It says: “Under this operation, oriented knots in 3-space form a commutative monoid with unique prime factorization, which allows us to define what is meant by a prime knot.”

**Sources:** none listed.

### Reduced alternating diagrams minimize crossings

**Remember:** An alternating link diagram goes over and under in turn along each component, and is reduced if no simple closed curve meets one crossing and splits its four strands into pairs.

*Rules out counterexamples.* MSC 57K10 (Knot theory), 57K14. arXiv math.GT. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A link diagram is alternating if, along each component, the strand goes over and under at successive crossings in turn. It is reduced if no simple closed curve meets the diagram at just one crossing and separates its four strands into two pairs.

**Problem.** Every reduced alternating diagram of a knot realizes the knot’s crossing number, the least number of crossings in any diagram.

**How the definition helps.** A crossing cut off by such a curve can be untwisted, so reducedness removes non-minimal drawings such as a one-crossing unknot. For a reduced alternating diagram the span of the Jones polynomial equals the crossing count, and for every diagram the span is at most the crossing count (our own argument). So no diagram of the knot has fewer crossings.

**Wikipedia:** [Tait conjectures](https://en.wikipedia.org/wiki/Tait_conjectures). It says: “a knot diagram is called "reduced" if all the "isthmi", or "nugatory crossings" have been removed.”

**Sources:**

- [Louis H. Kauffman, State models and the Jones polynomial (1987).](https://doi.org/10.1016/0040-9383(87)90009-7)

### Signed crossing counts make linking number symmetric

**Remember:** In a plane diagram of two disjoint oriented knots, the linking number is half the sum of ±1 crossing signs between them fixed by over-strand and orientations.

*True by definition. Confidence: medium.* MSC 57K10 (Knot theory). arXiv math.GT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Take a plane diagram of two disjoint oriented knots. Each crossing between them has a sign, +1 or −1, fixed by which strand passes over and by both directions. The linking number is half the sum of these signs.

**Problem.** The linking number is unchanged when the two knots switch roles.

**How the definition helps.** Switching the knot names changes neither the crossings nor their signs, so the sum is the same. A definition through a surface bounded by one knot would instead need a proof that either knot’s surface gives the same count (our own comparison).

**nLab:** [linking number](https://ncatlab.org/nlab/show/linking+number). It says: “The linking number of Cᵢ with Cⱼ where Cᵢ and Cⱼ are distinct components of D, is to be one half of the sum of the signs of the crossings of Cᵢ with Cⱼ”

**Sources:** none listed.

### The Alexander covering module gives monic polynomials for fibered knots

**Remember:** A fibered knot's exterior bundles a connected surface over S¹, and its Alexander polynomial is the determinant of a square ℤ\[t, t⁻¹\] matrix presenting H₁ of the infinite cyclic cover.

*True by definition.* MSC 57K10 (Knot theory), 57K14. arXiv math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A knot is fibered if its exterior is a surface bundle over the circle, with connected fiber F and return map g: F → F. The Alexander module is the first homology of the infinite cyclic cover of the exterior, where t acts by the deck translation. The Alexander polynomial is the determinant of a square matrix over ℤ\[t, t⁻¹\] that presents this module.

**Problem.** For a fibered knot the Alexander polynomial is det(tI − A) up to a factor ±tⁿ, where A is the action of g on H₁(F; ℤ). So it is monic and has constant term ±1.

**How the definition helps.** For a fibered knot the infinite cyclic cover is F × ℝ, so the Alexander module is H₁(F; ℤ), with t acting by A (our own calculation). This module is free abelian of finite rank, so tI − A is a square presentation matrix, and its determinant is the Alexander polynomial (our own calculation). Its leading coefficient is 1, and its constant term is ±det(A) = ±1 because A is invertible over ℤ.

**Wikipedia:** [Fibered knot](https://en.wikipedia.org/wiki/Fibered_knot), [Alexander polynomial](https://en.wikipedia.org/wiki/Alexander_polynomial). It says: “The Alexander polynomial of a fibered knot is monic, i.e. the coefficients of the highest and lowest powers of t are plus or minus 1.”

**Sources:** none listed.

### Knot quandle maps make diagram coloring counts invariant

**Remember:** Given a quandle Q with operation ▷, a Q-coloring labels oriented knot arcs so an underarc a crossing under b in b's positive normal direction exits as a ▷ b.

*True by definition.* MSC 57K12 (Generalized knots (virtual knots, welded knots, quandles, etc.)), 57K10. arXiv math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A quandle is a set Q with an operation ▷ that obeys three axioms, which we omit, modelled on conjugation in a group. A Q-coloring of an oriented knot diagram gives each arc an element of Q. At each crossing, an underarc of color a that passes under color b in the overarc’s positive normal direction continues as a ▷ b.

**Problem.** For any finite quandle Q, the number of Q-colorings does not depend on the oriented knot diagram.

**How the definition helps.** The knot quandle of a diagram has one generator per arc and one relation of this form per crossing. So a Q-coloring is the same as a homomorphism from the knot quandle to Q. The knot quandle depends only on the oriented knot, so every diagram has the same number of Q-colorings (our own deduction).

**Wikipedia:** [Racks and quandles](https://en.wikipedia.org/wiki/Racks_and_quandles). It says: “Less powerful but more easily computable invariants of knots may be obtained by counting the homomorphisms from the knot quandle to a fixed quandle Q.”

**Sources:**

- [David Joyce, A classifying invariant of knots, the knot quandle, Journal of Pure and Applied Algebra (1982)](https://doi.org/10.1016/0022-4049(82)90077-9)

### Alexander polynomials from covers detect perfect knot commutator subgroups

**Remember:** The Alexander module is the abelianized commutator subgroup of the knot group, and its square ℤ\[t, t⁻¹\] presentation determinant is the Alexander polynomial.

*True by definition.* MSC 57K14 (Knot polynomials), 57M05. arXiv math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let G′ be the commutator subgroup of the knot group G, the fundamental group of the knot complement. The Alexander module is the abelianization of G′, which is H₁ of the infinite cyclic cover, where t acts by deck translation. The Alexander polynomial is the determinant of a square matrix over ℤ\[t, t⁻¹\] that presents this module.

**Problem.** The Alexander polynomial of a knot is a unit exactly when G′ is perfect, that is, equal to its own commutator subgroup. A unit is ±tⁿ, so the polynomial can then be normalized to 1.

**How the definition helps.** A square presentation matrix has unit determinant exactly when it is invertible, which happens exactly when the module it presents is zero. That module is the abelianization of G′, which is zero exactly when G′ is perfect (our own argument).

**Wikipedia:** [Alexander polynomial](https://en.wikipedia.org/wiki/Alexander_polynomial). It says: “Since the Alexander ideal is principal, Δₖ(t) = 1 if and only if the commutator subgroup of the knot group is perfect (i.e. equal to its own commutator subgroup).”

**Sources:** none listed.

### Seifert matrices multiply Alexander polynomials and add signatures under connected sum

**Remember:** For a Seifert surface's matrix V of basis-loop and positive-push-off linkings, the Alexander polynomial is det(V − tVᵀ) up to ±tⁿ and the signature is that of V + Vᵀ.

*True by definition.* MSC 57K14 (Knot polynomials), 57K10. arXiv math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Take a Seifert surface of the knot, a compact connected oriented surface in S³ with the knot as oriented boundary. Its Seifert matrix V has Vᵢⱼ equal to the linking number of basis loop i with the positive push-off of basis loop j. The Alexander polynomial is det(V − tVᵀ) up to ±tⁿ, and the signature is the signature of V + Vᵀ.

**Problem.** For the connected sum K \# J, the Alexander polynomial is the product, up to a unit ±tⁿ. The knot signature is the sum.

**How the definition helps.** Joining Seifert surfaces of K and J by a band gives one for K \# J whose Seifert matrix is block diagonal, with blocks for K and for J. Mixed linking numbers vanish because a sphere separates the two halves (our own construction). Determinants multiply over blocks, and signatures add.

**Paper or page:** [An Elementary Proof of the Signature of Satellite Knots](https://arxiv.org/abs/2203.03217v2). It says: “If K′ is a satellite of J by K and n is the winding number of the embedding of K in the solid torus, then a Seifert matrix A for K′ is given by the block matrix”

**Sources:**

- [Daniel Carter, An Elementary Proof of the Signature of Satellite Knots](https://arxiv.org/abs/2203.03217v2)

### The HOMFLY skein definition gives Jones and Conway specializations

**Remember:** The HOMFLY polynomial P is the oriented link invariant with P(unknot) = 1 and skein relation aP(L₊) − a⁻¹P(L₋) = zP(L₀) at a single positive, negative, or smoothed crossing.

*True by definition.* MSC 57K14 (Knot polynomials). arXiv math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The HOMFLY polynomial P is the oriented link invariant that equals 1 on the unknot and obeys aP(L₊) − a⁻¹P(L₋) = zP(L₀). Here L₊, L₋ and L₀ agree except at one crossing, which is positive, negative or smoothed.

**Problem.** Setting a = 1 in the HOMFLY polynomial gives the Alexander–Conway polynomial. Setting a = s⁻² and z = s − s⁻¹ gives the normalized Jones polynomial with t = s².

**How the definition helps.** The skein relation and the unknot value determine an invariant on every link (our own). So it is enough to check that each substitution turns the HOMFLY relation into the Conway or the Jones relation (our own). For example, a = 1 gives P(L₊) − P(L₋) = zP(L₀), the Conway relation (our own). The hard part is the existence of P (our own).

**Wikipedia:** [HOMFLY polynomial](https://en.wikipedia.org/wiki/HOMFLY_polynomial). It says: “it generalizes two polynomials previously discovered, the Alexander polynomial and the Jones polynomial, both of which can be obtained by appropriate substitutions from HOMFLY.”

**Sources:**

- [P. Freyd, D. Yetter, J. Hoste, W. B. R. Lickorish, K. Millett, A. Ocneanu, A new polynomial invariant of knots and links, Bulletin of the AMS (1985)](https://doi.org/10.1090/S0273-0979-1985-15361-3)

### The HOMFLY skein definition gives the mirror formula

**Remember:** The HOMFLY polynomial P is the oriented link invariant with P(unknot) = 1 and ℓP(L₊) + ℓ⁻¹P(L₋) + mP(L₀) = 0 at a single positive, negative, or oriented-smoothed site.

*True by definition. Confidence: medium.* MSC 57K14 (Knot polynomials). arXiv math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The HOMFLY polynomial P is the oriented link invariant that equals 1 on the unknot and obeys ℓP(L₊) + ℓ⁻¹P(L₋) + mP(L₀) = 0. Here the three diagrams differ only at one site: a positive crossing, a negative crossing or an oriented smoothing.

**Problem.** For the mirror of an oriented link L, the HOMFLY polynomial is P(L) with ℓ replaced by ℓ⁻¹ and m unchanged.

**How the definition helps.** Mirroring swaps positive and negative crossings and keeps smoothings (our own). So the mirror’s polynomial with ℓ replaced by ℓ⁻¹ obeys the same relation and equals 1 on the unknot (our own). The relation and the unknot value determine P, so the two polynomials agree, with no braids or traces needed (our own).

**Wikipedia:** [HOMFLY polynomial](https://en.wikipedia.org/wiki/HOMFLY_polynomial). It says: “Pₖ(ℓ,m) = P₍Mirror Image(K)₎(ℓ⁻¹,m), so the HOMFLY polynomial can often be used to distinguish between two knots of different chirality.”

**Sources:**

- [P. Freyd, D. Yetter, J. Hoste, W. B. R. Lickorish, K. Millett, A. Ocneanu, A new polynomial invariant of knots and links, Bulletin of the AMS (1985)](https://doi.org/10.1090/S0273-0979-1985-15361-3)

### The infinite cyclic cover makes the Alexander polynomial a knot invariant

**Remember:** The Alexander module is H₁ of the infinite cyclic cover over ℤ\[t, t⁻¹\] with meridian shift t, and a square presentation determinant gives the Alexander polynomial.

*True by definition.* MSC 57K14 (Knot polynomials), 57M10. arXiv math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let X be the infinite cyclic cover of an oriented knot’s complement, and let t be the deck translation given by a positive meridian. The Alexander module is H₁(X; ℤ), viewed as a module over ℤ\[t, t⁻¹\]. The Alexander polynomial is the determinant of a square matrix over ℤ\[t, t⁻¹\] that presents this module.

**Problem.** Equivalent oriented knots have the same Alexander polynomial up to a factor ±tⁿ.

**How the definition helps.** An equivalence of oriented knots carries complement to complement and positive meridian to positive meridian, so it lifts to X and commutes with t. The Alexander modules are then isomorphic, so the determinants of their square presentation matrices generate the same ideal, the zeroth Fitting ideal (our own deduction). A Seifert matrix gives a square presentation, and two generators of one principal ideal differ by a unit ±tⁿ.

**Wikipedia:** [Alexander polynomial](https://en.wikipedia.org/wiki/Alexander_polynomial). It says: “The transformation t acts on the homology and so we can consider H₁(X) a module over the ring of Laurent polynomials ℤ\[t, t⁻¹\]. This is called the Alexander invariant or Alexander module.”

**Sources:**

- [J. W. Alexander, Topological invariants of knots and links, Transactions of the AMS (1928)](https://doi.org/10.1090/S0002-9947-1928-1501429-1)

### The Seifert matrix bounds Alexander degree span by twice knot genus

**Remember:** A knot's Seifert matrix V links basis loops on a genus-g spanning surface in S³ to positive push-offs, giving Alexander polynomial det(V − tVᵀ) up to ±tⁿ.

*True by definition.* MSC 57K14 (Knot polynomials), 57K10. arXiv math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Take a Seifert surface of genus g for the knot, a compact connected oriented surface in S³ bounded by it. Its Seifert matrix V is a 2g × 2g matrix of linking numbers of basis loops with positive push-offs. The Alexander polynomial is det(V − tVᵀ) up to a factor ±tⁿ.

**Problem.** The difference between the highest and lowest exponents in a knot's Alexander polynomial is at most twice the knot's least Seifert surface genus.

**How the definition helps.** Each entry of V − tVᵀ has degree at most 1 in t, so the determinant of this 2g × 2g matrix has degree span at most 2g. Apply this to a surface of least genus.

**Wikipedia:** [Seifert surface](https://en.wikipedia.org/wiki/Seifert_surface), [Alexander polynomial](https://en.wikipedia.org/wiki/Alexander_polynomial). It says: “The Alexander polynomial is computed from the Seifert matrix by A(t) = det(V − tV\*), which is a polynomial of degree at most 2g in the indeterminate t.”

**Sources:** none listed.

### The Conway skein definition makes its coefficients finite type

**Remember:** A finite-type invariant of order ≤ n vanishes after n + 1 positive-minus-negative crossing resolutions, and Conway's ∇ has ∇(unknot) = 1 and ∇(L₊) − ∇(L₋) = z∇(L₀).

*True by definition.* MSC 57K16 (Finite-type and quantum invariants, topological quantum field theories (TQFT)), 57K14. arXiv math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A knot invariant extends to knots with double points: at each one, take the positive resolution’s value minus the negative resolution’s value. The invariant is finite type of order at most n if this extension vanishes on all knots with n + 1 double points. The Conway polynomial ∇ is the invariant with ∇ = 1 on the unknot and ∇(L₊) − ∇(L₋) = z∇(L₀), where L₀ smooths the crossing.

**Problem.** For n ≥ 0, the coefficient of zⁿ in the Conway polynomial is finite type of order at most n.

**How the definition helps.** By the Conway relation, each double point equals z times its smoothing, so n + 1 double points contribute a factor zⁿ⁺¹ (our own argument). Hence the coefficient of zⁿ in the extended polynomial vanishes.

**nLab:** [Vassiliev invariant](https://ncatlab.org/nlab/show/Vassiliev+invariant). It says: “The nth coefficient of the Conway polynomial is a Vassiliev invariant of order ≤ n.”

**Sources:**

- [Joan S. Birman and Xiao-Song Lin, Knot polynomials and Vassiliev's invariants, Inventiones Mathematicae (1993)](https://doi.org/10.1007/BF01231287)

### Fixing the boundary lets the lantern relation pass to every larger surface

**Remember:** For a surface S with boundary, the mapping class group Mod(S) is orientation-preserving homeomorphisms fixing ∂S pointwise, up to isotopy fixing ∂S.

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 20F05. arXiv math.GT, math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a compact surface S with boundary, the mapping class group Mod(S) is the group of orientation-preserving homeomorphisms of S that are the identity on the boundary, modulo isotopy through such maps. The other choice would let the maps move the points of the boundary circles.

**Problem.** The lantern relation D<sub>A</sub> D<sub>B</sub> D<sub>C</sub> = D<sub>R</sub> D<sub>S</sub> D<sub>T</sub> D<sub>U</sub> among seven Dehn twists holds in the mapping class group of every compact orientable surface that contains a sphere with four holes as a subsurface. A Dehn twist cuts the surface along a circle and glues it back after one full turn; R, S, T, U are the four boundary circles of the sphere with four holes, and A, B, C are three circles inside it that each enclose two of the holes.

**How the definition helps.** A homeomorphism that is the identity on the boundary of a subsurface extends by the identity to the whole surface, and this extension respects composition and isotopy. So an inclusion of surfaces gives a homomorphism of mapping class groups, and it sends each Dehn twist to the Dehn twist about the same circle. A homomorphism keeps every relation, so the lantern relation needs a proof only once, in the sphere with four holes. If the boundary circles could turn, the four boundary twists would be trivial there, and the relation would read D<sub>A</sub> D<sub>B</sub> D<sub>C</sub> = 1, which is false in larger surfaces (our own argument).

**Wikipedia:** [Lantern relation](https://en.wikipedia.org/wiki/Lantern_relation), [Mapping class group of a surface](https://en.wikipedia.org/wiki/Mapping_class_group_of_a_surface). It says: “Though we have stated the lantern relation for a disk with three holes, the relation appears in the mapping class group of any surface in which such a disk can be embedded in a nontrivial way.”

**Sources:**

- [Dennis L. Johnson, Homeomorphisms of a surface which act trivially on homology, Proceedings of the American Mathematical Society 75 (1979), 119–125](https://doi.org/10.1090/S0002-9939-1979-0529227-4)

### Genus and nested end spaces classify all orientable surfaces

**Remember:** An end picks nested complementary components U(K) for compact K, forming a space E with basic open sets of ends through one component and subspace E∞ of positive-genus ends.

*Makes the theorem clean to state or prove.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)). arXiv math.GT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An end of a surface picks one component U(K) of the complement of each compact set K, with U(K′) ⊆ U(K) when K ⊆ K′. The ends form a space E, in which the ends through one given component form a basic open set. E∞ is the set of ends whose chosen components all have positive genus.

**Problem.** Two connected orientable surfaces without boundary are homeomorphic exactly when they have the same genus and homeomorphic pairs (E, E∞) of end spaces (Kerékjártó, Richards).

**How the definition helps.** Genus cannot see how a surface goes to infinity, and the pair (E, E∞) records exactly that, so the classification is one clean sentence. For example, the infinite-genus surfaces with one end and with two ends differ only in their end spaces (our own example). The work is in building a homeomorphism from matching end data.

**Wikipedia:** [Surface (topology)](https://en.wikipedia.org/wiki/Surface_%28topology%29). It says: “If both Nₕ and Nₚ are finite, then these two numbers, and the topological type of space of ends, classify the surface M up to topological equivalence.”

**Paper or page:** [Conjugacy classes of big mapping class groups](https://arxiv.org/abs/2105.11282). It says: “Let Σ and Σ′ be two orientable surfaces of the same genus. Then Σ and Σ′ are homeomorphic if and only if E∞(Σ) ⊂ E(Σ) and E∞(Σ′) ⊂ E(Σ′) are homeomorphic as nested topological spaces.”

**Sources:**

- [J. Hernández Hernández, M. Hrušák, I. Morales, A. Randecker, M. Sedano, F. Valdez, Conjugacy classes of big mapping class groups, arXiv:2105.11282 (2021)](https://arxiv.org/abs/2105.11282)
- [Ian Richards, On the classification of noncompact surfaces, Trans. Amer. Math. Soc. (1963)](https://doi.org/10.1090/s0002-9947-1963-0143186-0)

### Geodesic lengths make the mapping class group act properly discontinuously on Teichmüller space

**Remember:** Teichmüller space for closed genus g ≥ 2 is hyperbolic metrics up to isotopy, with geodesic length ℓ\_α(x) satisfying ℓ\_α(φ·x) = ℓ\_β(x) for β = φ⁻¹(α).

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 30F60, 32G15. arXiv math.GT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A point x of the Teichmüller space of a closed surface S of genus g ≥ 2 is a hyperbolic metric on S up to isotopy. Each homotopy class α of closed curves gives the length function ℓ\_α(x), the length of the one closed geodesic in the class α for the metric x. A mapping class φ, a diffeomorphism of S up to isotopy, moves the metric, and ℓ\_α(φ·x) = ℓ\_β(x) for the class β = φ<sup>−1</sup>(α).

**Problem.** The mapping class group acts properly discontinuously on Teichmüller space: for every compact set K, only finitely many mapping classes φ have φ(K) ∩ K ≠ ∅. So the quotient, the moduli space of Riemann surfaces of genus g, is a Hausdorff space.

**How the definition helps.** If φ moves a point x of K back into K, then φ sends a fixed finite set of curves to curves whose lengths at x are bounded by a constant that depends only on K, because the length functions are continuous and K is compact; a hyperbolic surface has only finitely many closed geodesics below a given length, so there are finitely many choices (our own account of the usual proof). Choose the finite set so that it cuts S into discs; then only finitely many mapping classes send it to a given set of curves (our own). The work went into these two finiteness facts and into the continuity of the length functions.

**Wikipedia:** [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space), [Mapping class group of a surface](https://en.wikipedia.org/wiki/Mapping_class_group_of_a_surface). It says: “The action of the mapping class group MCG(S) on the Teichmüller space is properly discontinuous, and the quotient is the moduli space.”

**Sources:**

- [Benson Farb and Dan Margalit, A Primer on Mapping Class Groups, Princeton University Press (2012)](https://doi.org/10.1515/9781400839049)

### Homeomorphism group components give Birman’s point-pushing exact sequence

**Remember:** For a closed oriented surface S, Mod(S) is the path-component group of orientation-preserving homeomorphisms Homeo⁺(S), and Mod(S, x) is the components fixing x.

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 20F36. arXiv math.GT, math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The mapping class group Mod(S) of a closed oriented surface S is the group of path components of Homeo⁺(S), its group of orientation-preserving homeomorphisms. Mod(S, x) is the group of path components of the subgroup fixing a point x.

**Problem.** If S has genus at least two, then 1 → π₁(S, x) → Mod(S, x) → Mod(S) → 1 is exact. The left map pushes the marked point around a loop, and the right map forgets the mark.

**How the definition helps.** Evaluation at x is a fiber bundle Homeo⁺(S) → S whose fiber is the subgroup fixing x. The long exact homotopy sequence of this bundle gives the sequence, and its connecting map pushes x around a loop (our own argument). For genus at least two the identity component of Homeo⁺(S) is contractible, so π₁(Homeo⁺(S)) = 0 and point pushing is injective. S is connected, so the forgetful map is onto.

**nLab:** [braid group](https://ncatlab.org/nlab/show/braid+group). It says: “In words: The mapping class group of a punctured surface is a group extension of the mapping class group of the plain surface by the surface braid group on the set of punctures.”

**Sources:**

- [Joan S. Birman, Mapping class groups and their relationship to braid groups, Communications on Pure and Applied Mathematics (1969)](https://doi.org/10.1002/cpa.3160220206)

### Isotopy classes give the mapping class group its symplectic action

**Remember:** The mapping class group of a closed connected oriented surface is its orientation-preserving homeomorphisms up to isotopy, continuous deformation through homeomorphisms.

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)). arXiv math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The mapping class group of a closed connected oriented surface S is the group of orientation-preserving homeomorphisms of S up to isotopy. An isotopy is a continuous deformation through homeomorphisms.

**Problem.** The mapping class group of a closed genus g surface S acts on H₁(S; ℤ) by matrices in Sp(2g, ℤ). These are the integer matrices that preserve the signed intersection pairing of curves.

**How the definition helps.** Isotopic maps are homotopic, so each mapping class acts on H₁(S; ℤ) by a well-defined map, and no relations among Dehn twists need checking (our own). An orientation-preserving homeomorphism keeps signed intersection numbers, so its matrix preserves the pairing. Surjectivity onto Sp(2g, ℤ) is a separate result.

**Wikipedia:** [Mapping class group of a surface](https://en.wikipedia.org/wiki/Mapping_class_group_of_a_surface). It says: “As singular homology is functorial, the mapping class group Mod(S) acts by automorphisms on the first homology group H₁(S).”

**Sources:** none listed.

### Joining curves that meet least makes the curve complex of small surfaces the Farey graph

**Remember:** The curve complex's vertices are essential simple closed curves up to homotopy, joined when disjoint—or meeting once on a torus or punctured torus, twice on a 4-holed sphere.

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 20F65. arXiv math.GT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The curve complex of a surface has a vertex for each essential simple closed curve up to homotopy, and it usually joins two vertices when the curves can be made disjoint. For the torus, the torus with one puncture and the sphere with four holes, one joins two vertices instead when the curves meet as few times as two different curves can: once on the two tori and twice on the sphere with four holes.

**Problem.** With this definition, the curve complex of each of these three surfaces is isomorphic to the Farey graph, so it is connected. The Farey graph has the fractions p/q in lowest terms and 1/0 as vertices, and it joins p/q to r/s when \|ps − qr\| = 1.

**How the definition helps.** On these surfaces two different essential curves always meet, so the usual definition gives a set of points with no edge. The essential curves correspond to the slopes p/q, and curves of slopes p/q and r/s meet \|ps − qr\| times on the tori and 2\|ps − qr\| times on the sphere with four holes. So the new edge rule is the condition \|ps − qr\| = 1, which is the edge rule of the Farey graph (our own argument). The work went into the classification of curves by slopes and the count of their intersections.

**Wikipedia:** [Curve complex](https://en.wikipedia.org/wiki/Curve_complex). It says: “One can give an alternate and more useful definition by joining vertices if the corresponding curves have minimal intersection number. With this alternate definition, the resulting complex is isomorphic to the Farey graph.”

**Sources:**

- [Benson Farb and Dan Margalit, A Primer on Mapping Class Groups, Princeton University Press (2012)](https://doi.org/10.1515/9781400839049)

### Outer automorphisms remove the base point, so mapping classes act on the surface group

**Remember:** The outer automorphism group Out(G) is the automorphisms of G modulo inner automorphisms x ↦ gxg⁻¹, capturing maps known up to conjugation.

*Makes the theorem clean to state or prove.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 20F34. arXiv math.GT, math.GR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The outer automorphism group Out(G) of a group G is the group of automorphisms of G modulo the inner ones, which are the conjugations x ↦ gxg<sup>-1</sup>. It replaces the automorphism group when a map of G is known only up to a conjugation.

**Problem.** For a closed orientable surface S of genus at least one, the extended mapping class group of S is isomorphic to Out(π<sub>1</sub>(S)) (Dehn, Nielsen, Baer). The extended mapping class group is the group of all homeomorphisms of S up to isotopy, a continuous deformation through homeomorphisms.

**How the definition helps.** A homeomorphism f need not fix the base point x<sub>0</sub> of the fundamental group π<sub>1</sub>(S, x<sub>0</sub>), so one needs a path γ from x<sub>0</sub> to f(x<sub>0</sub>) to get an automorphism. Another path changes this automorphism by a conjugation, so its class in Out(π<sub>1</sub>(S)) depends only on f, and isotopic maps give the same class. The work went into the two hard directions: every automorphism comes from a homeomorphism, and a homeomorphism with trivial class is isotopic to the identity.

**Wikipedia:** [Mapping class group of a surface](https://en.wikipedia.org/wiki/Mapping_class_group_of_a_surface), [Homeotopy](https://en.wikipedia.org/wiki/Homeotopy). It says: “This automorphism depends on the choice of γ, but only up to conjugation. Thus we get a well-defined map from Homeo(S) to the outer automorphism group Out(π<sub>1</sub>(S, x<sub>0</sub>)).”

**Sources:**

- [Jakob Nielsen, Untersuchungen zur Topologie der geschlossenen zweiseitigen Flächen, Acta Mathematica 50 (1927), 189–358](https://doi.org/10.1007/BF02421324)

### Reading torus mapping classes as integer matrices sorts them by trace

**Remember:** The mapping class group of T² = ℝ²/ℤ², orientation-preserving homeomorphisms up to isotopy, matches determinant-one matrices SL₂(ℤ) acting on H₁(T²) = ℤ².

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 37D20. arXiv math.GT, math.DS. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The mapping class group of the torus T<sup>2</sup> = ℝ<sup>2</sup>/ℤ<sup>2</sup>, the group of orientation-preserving homeomorphisms up to isotopy, is identified with the group SL<sub>2</sub>(ℤ) of integer matrices of determinant one. A matrix A acts on T<sup>2</sup> by x ↦ Ax, and a mapping class is recorded by its action on the homology group H<sub>1</sub>(T<sup>2</sup>) = ℤ<sup>2</sup>.

**Problem.** A mapping class of the torus with matrix A has finite order if \|tr A\| &lt; 2, preserves a simple closed curve if \|tr A\| = 2, and is Anosov if \|tr A\| &gt; 2. Anosov means that it stretches one family of parallel lines by a factor above one and shrinks another family by the inverse factor.

**How the definition helps.** The characteristic polynomial of A is x<sup>2</sup> − (tr A)x + 1, so the trace decides the eigenvalues (our own linear algebra). If \|tr A\| &lt; 2 the eigenvalues are distinct roots of unity and A has order 3, 4 or 6. If \|tr A\| = 2 an eigenvalue is ±1 with an integer eigenvector, whose direction is a closed curve that A preserves; if \|tr A\| &gt; 2 the eigenvalues λ and 1/λ are real with irrational directions, which give the two families of lines. The work went into the identification with SL<sub>2</sub>(ℤ); in genus two or more the action on homology forgets the Torelli group, and Thurston's classification takes its place.

**Wikipedia:** [Torus bundle](https://en.wikipedia.org/wiki/Torus_bundle), [Mapping class group of a surface](https://en.wikipedia.org/wiki/Mapping_class_group_of_a_surface). It says: “These three cases exactly correspond to the three possibilities for the absolute value of the trace of the action of f on the homology of the torus: either less than two, equal to two, or greater than two.”

**Sources:**

- [Benson Farb and Dan Margalit, A Primer on Mapping Class Groups, Princeton University Press (2012)](https://doi.org/10.1515/9781400839049)

### Splitting off the Torelli group shows that mapping classes of level three or more have no torsion

**Remember:** Mod(S) acts on H₁(S; ℤ) = ℤ<sup>2g</sup> via intersection-preserving matrices Sp<sub>2g</sub>(ℤ); the Torelli group is its kernel, and the level-n congruence subgroup acts trivially on H₁(S; ℤ/n).

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 20F34. arXiv math.GT, math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let S be a closed orientable surface of genus g ≥ 1. Its mapping class group Mod(S), the group of orientation-preserving homeomorphisms of S up to isotopy, acts on the homology group H<sub>1</sub>(S; ℤ) = ℤ<sup>2g</sup> by matrices in the integer symplectic group Sp<sub>2g</sub>(ℤ), the matrices that preserve the intersection pairing of curves. The Torelli group is the kernel of this action, and the congruence subgroup of level n is the kernel of the action on H<sub>1</sub>(S; ℤ/n).

**Problem.** For n ≥ 3, the identity is the only element of finite order in the congruence subgroup of level n of Mod(S). So Mod(S) has a subgroup of finite index in which only the identity has finite order, and every finite subgroup of Mod(S) embeds in the finite group Sp<sub>2g</sub>(ℤ/3).

**How the definition helps.** The definition splits the question into a matrix part and a kernel part. Take an element h of finite order in the congruence subgroup: its matrix in Sp<sub>2g</sub>(ℤ) has finite order and is the identity modulo n, so it is the identity by a classical result of Minkowski for n ≥ 3. So h lies in the Torelli group, which has no element of finite order except the identity, and h is trivial. The work went into that fact about the Torelli group: a nontrivial mapping class of finite order acts nontrivially on homology (our own summary; the quote only names it).

**Wikipedia:** [Mapping class group of a surface](https://en.wikipedia.org/wiki/Mapping_class_group_of_a_surface). It says: “It is a torsion-free group for all n ≥ 3 (this follows easily from a classical result of Minkowski on linear groups and the fact that the Torelli group is torsion-free).”

**Sources:**

- [Benson Farb and Dan Margalit, A Primer on Mapping Class Groups, Princeton University Press (2012)](https://doi.org/10.1515/9781400839049)

### The torus lattice quotient realizes every matrix in SL₂(ℤ)

**Remember:** The torus is ℝ²/ℤ², and every determinant-one integer matrix maps ℤ² onto itself, descending to an orientation-preserving homeomorphism of the torus.

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)). arXiv math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The torus is the plane modulo the integer lattice ℤ². A determinant-one integer matrix maps ℤ² onto itself, so its linear map of the plane descends to an orientation-preserving homeomorphism of the torus.

**Problem.** The group of isotopy classes of orientation-preserving torus homeomorphisms is isomorphic to SL₂(ℤ), the group of determinant-one integer matrices.

**How the definition helps.** Homology gives a map from mapping classes to SL₂(ℤ), and every matrix occurs, because its own linear map acts on H₁ = ℤ² by that matrix. For injectivity, a map trivial on homology is homotopic to the identity because the universal cover ℝ² is contractible (our own). Homotopic surface homeomorphisms are isotopic, which finishes the proof (our own).

**Wikipedia:** [Mapping class group of a surface](https://en.wikipedia.org/wiki/Mapping_class_group_of_a_surface). It says: “It is easy to construct a morphism Φ : SL₂(ℤ) → Mod(𝕋²): every A ∈ SL₂(ℤ) induces a diffeomorphism of 𝕋² via x + ℤ² ↦ Ax + ℤ².”

**Sources:** none listed.

### Dehn twists turn the gluing of two handlebodies into surgery on a link

**Remember:** A Dehn twist about a simple closed curve c cuts along c, turns one side by a full rotation, and reglues, acting as the identity outside a thin band around c.

*True by definition.* MSC 57K30 (General topology of 3-manifolds), 57K20, 57R65. arXiv math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Dehn twist about a simple closed curve c on a surface is the homeomorphism that cuts the surface along c, turns one side by a full rotation and glues it back. It is the identity outside a thin band around c.

**Problem.** Every closed, orientable, connected 3-manifold comes from the 3-sphere by Dehn surgery on a link, with surgery coefficients ±1 (Lickorish, Wallace). Dehn surgery removes a solid torus around each component of the link and glues it back in a different way, which the coefficient records.

**How the definition helps.** Each such manifold is two handlebodies, balls with solid handles attached, glued along their boundary surface (a Heegaard splitting), and the 3-sphere has such a splitting of every genus; the two gluing maps differ by an orientation-preserving homeomorphism of the surface. By the Lickorish twist theorem this homeomorphism is a product of Dehn twists, up to isotopy. A twist is the identity outside a band, so one more twist in the gluing changes the manifold only near one curve, and the change is a ±1 surgery on that curve pushed into a handlebody (our own summary of Lickorish's argument). The work went into the twist theorem and into the existence of Heegaard splittings.

**Wikipedia:** [Lickorish–Wallace theorem](https://en.wikipedia.org/wiki/Lickorish%E2%80%93Wallace_theorem), [Dehn twist](https://en.wikipedia.org/wiki/Dehn_twist). It says: “Lickorish's proof rested on the Lickorish twist theorem, which states that any orientable automorphism of a closed orientable surface is generated by Dehn twists along 3g − 1 specific simple closed curves in the surface, where g denotes the genus of the surface.”

**Sources:**

- [W. B. R. Lickorish, A representation of orientable combinatorial 3-manifolds, Annals of Mathematics 76 (1962), 531–540](https://doi.org/10.2307/1970373)

### Excluding S³ and fixing summand types makes 3-manifold prime decomposition unique

**Remember:** A closed connected oriented 3-manifold is prime when it is not S³ and any connected sum decomposing it must have S³ as one summand.

*Rules out counterexamples. Confidence: medium.* MSC 57K30 (General topology of 3-manifolds). arXiv math.GT. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A closed connected oriented 3-manifold is prime if it is not S³ and each connected sum that equals it has S³ as a summand. S³ is the unit for connected sum, as 1 is for multiplying whole numbers.

**Problem.** Every closed connected oriented smooth 3-manifold other than S³ splits uniquely up to order and oriented homeomorphism into prime summands. Each summand is either S² × S¹ or irreducible and not S³, where irreducible means every embedded 2-sphere bounds a ball.

**How the definition helps.** If S³ counted as prime, one could add any number of S³ summands, so excluding it is what makes uniqueness possible (our own observation). The Kneser–Milnor theorem then gives existence and uniqueness. Among prime manifolds, only S² × S¹ is reducible.

**Wikipedia:** [Prime decomposition of 3-manifolds](https://en.wikipedia.org/wiki/Prime_decomposition_of_3-manifolds). It says: “This sum is unique as long as we specify that each summand is either irreducible or a non-orientable S² bundle over S¹.”

**Paper or page:** [Profinite almost rigidity in 3-manifolds](https://arxiv.org/abs/2410.16002). It says: “with prime decomposition M ≅ M₁ \# ⋯ \# Mₘ \# (S² × S¹)\#ʳ and N ≅ N₁ \# ⋯ \# Nₙ \# (S² × S¹)\#ˢ, where Mᵢ and Nⱼ are irreducible.”

**Sources:**

- [X. Xu, Profinite almost rigidity in 3-manifolds, Adv. Math. 480 (2025) 110505, arXiv:2410.16002](https://arxiv.org/abs/2410.16002)
- [John Milnor, A unique decomposition theorem for 3-manifolds, Amer. J. Math. 84 (1962)](https://doi.org/10.2307/2372800)

### The Poincaré conjecture needs trivial fundamental group, not only sphere homology

**Remember:** A space is simply connected when it is path-connected and every loop in it can shrink to a point.

*Rules out counterexamples.* MSC 57K30 (General topology of 3-manifolds), 57R60. arXiv math.GT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A space is simply connected if it is path-connected and every loop in it can be shrunk to a point.

**Problem.** Every closed simply connected 3-manifold is homeomorphic to S³.

**How the definition helps.** Simple connectivity excludes the Poincaré homology sphere, whose fundamental group has order 120 although its homology is that of S³ (our own explanation). Perelman’s proof of the Poincaré conjecture then gives the classification.

**Wikipedia:** [Poincaré conjecture](https://en.wikipedia.org/wiki/Poincar%C3%A9_conjecture). It says: “This example made it clear that homology is not powerful enough to characterize the topology of a manifold.”

**Sources:**

- [H. Poincaré, Cinquième complément à l'analysis situs, Rend. Circ. Mat. Palermo 18 (1904) 45–110](https://doi.org/10.1007/bf03014091)

### The quaternion quotient gives the Poincaré sphere the homology of S³

**Remember:** The Poincaré sphere is the unit-quaternion 3-sphere modulo left multiplication by the binary icosahedral group, the 120 quaternions covering the 60 icosahedral rotations.

*True by definition.* MSC 57K30 (General topology of 3-manifolds), 57M10. arXiv math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** View the 3-sphere as the group of unit quaternions, which maps two-to-one onto the rotations of 3-space. The binary icosahedral group is the set of 120 unit quaternions that map to the 60 rotations of an icosahedron. The Poincaré sphere is the quotient of the 3-sphere by left multiplication by this group.

**Problem.** The Poincaré sphere has fundamental group of order 120 and the same integral homology as the 3-sphere.

**How the definition helps.** The group acts freely on the simply connected 3-sphere, so it is the fundamental group, of order 2 · 60 = 120. The group is perfect, that is, equal to its own commutator subgroup, so its abelianization, the first homology, is zero. The quotient is a closed oriented 3-manifold, so Poincaré duality and universal coefficients give the rest of the homology of S³ (our own argument).

**Wikipedia:** [Homology sphere](https://en.wikipedia.org/wiki/Homology_sphere). It says: “In this case, the Poincaré homology sphere is isomorphic to S³/Ĩ where Ĩ is the binary icosahedral group, the perfect double cover of I embedded in S³.”

**Sources:** none listed.

### Two-sided incompressible surfaces preserve fundamental groups under inclusion

**Remember:** A compressing disk meets S only in a boundary bounding no disk in S; a closed non-sphere without one is incompressible, and two-sided means a neighborhood S × (−1, 1).

*Rules out counterexamples.* MSC 57K30 (General topology of 3-manifolds). arXiv math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A compressing disk for a surface S is an embedded disk that meets S only in its boundary, which bounds no disk in S. A closed connected locally flat surface S other than a sphere, in the interior of a 3-manifold, is incompressible if it has no compressing disk. It is two-sided if a neighborhood of S is S × (−1,1) with S as the middle slice.

**Problem.** For a two-sided incompressible surface, inclusion induces an injection of fundamental groups: a loop on the surface that contracts in the manifold already contracts on the surface.

**How the definition helps.** The loop theorem turns a loop on S that contracts in the manifold into a compressing disk, and it needs S to be two-sided (our own explanation). So without compressing disks, no such loop exists. The one-sided Klein bottle in the lens space L(4,1) has no compressing disk but infinite fundamental group, while L(4,1) has fundamental group of order four.

**Wikipedia:** [Incompressible surface](https://en.wikipedia.org/wiki/Incompressible_surface). It says: “However, if S is two-sided, the loop theorem implies Kneser's lemma, that if S is incompressible, then it is π₁-injective.”

**Sources:** none listed.

### Ignoring spheres in the Euler characteristic gives Thurston's seminorm on homology

**Remember:** The Thurston norm in H₂(M; ℤ) of a compact oriented 3-manifold minimizes Σ max(0, −χ(C)) over components C of a closed embedded oriented surface representing the class.

*Rules out counterexamples.* MSC 57K31 (Invariants of 3-manifolds (including skein modules, character varieties)), 57K30. arXiv math.GT. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Let M be a compact oriented 3-manifold. The complexity of a closed embedded oriented surface is the sum of max(0, −χ(C)) over its components C, so spheres count zero. The Thurston norm of a class in H₂(M; ℤ) is the least complexity of a surface that represents it.

**Problem.** The Thurston norm extends to a seminorm x on H₂(M; ℝ). It satisfies the triangle inequality and x(ra) = \|r\|x(a) for every real r and class a.

**How the definition helps.** Without the maximum, each added disjoint null-homologous sphere would lower −χ by 2 without changing the class, so no minimum would exist (our own example). Counting spheres as zero removes this. Thurston’s seminorm theorem then gives the triangle inequality, absolute homogeneity and extension to real classes.

**Wikipedia:** [Thurston norm](https://en.wikipedia.org/wiki/Thurston_norm). It says: “χ₋(F) = max(0, −χ(F)) is the absolute value of the Euler characteristic for surfaces which are not spheres (and 0 for spheres).”

**Paper or page:** [The Thurston norm of graph manifolds](https://arxiv.org/abs/2412.03437). It says: “The null-space of the Thurston norm on H₂(M;ℝ) has dimension \|Γ\|−χ(Γ)+2∑ᵢ₌₁ⁿ gᵢ, where \|Γ\| is the number of connected components of Γ and χ(Γ) is its Euler characteristic.”

**Sources:**

- [A. V. Cigna, The Thurston norm of graph manifolds, arXiv:2412.03437 (2024)](https://arxiv.org/abs/2412.03437)

### Hyperbolic 3-space quotients make complete hyperbolic manifolds aspherical

**Remember:** A complete hyperbolic 3-manifold is ℍ³ modulo a discrete isometry group with no nonidentity fixed points, equivalently a complete Riemannian 3-manifold of constant curvature −1.

*True by definition.* MSC 57K32 (Hyperbolic 3-manifolds), 57M50. arXiv math.GT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A complete hyperbolic 3-manifold is hyperbolic 3-space ℍ³ modulo a discrete group of isometries that acts freely. Freely means that no element other than the identity fixes a point. Equivalently, it is a complete Riemannian 3-manifold of constant curvature −1.

**Problem.** A connected complete hyperbolic 3-manifold is aspherical, meaning its homotopy groups above degree one vanish. Its fundamental group has no nonidentity element of finite order.

**How the definition helps.** The quotient map from ℍ³ is the universal cover, and ℍ³ is contractible, so all homotopy groups above degree one vanish (our own). A finite-order isometry of ℍ³ fixes a point, so a free action has no nontrivial element of finite order (our own). Starting from the curvature definition, one first needs the space form theorem to identify the universal cover with ℍ³ (our own).

**Wikipedia:** [Hyperbolic 3-manifold](https://en.wikipedia.org/wiki/Hyperbolic_3-manifold). It says: “It is generally required that this metric be also complete: in this case the manifold can be realised as a quotient of the 3-dimensional hyperbolic space by a discrete group of isometries (a Kleinian group).”

**Sources:** none listed.

### Tetrahedron volumes descend to Bloch groups

**Remember:** Shape z ≠ 0, 1 is a fourth ideal vertex after mapping three to 0, ∞, 1; the rational pre-Bloch group is the ℚ-space on shapes modulo five-point alternating sums.

*True by definition.* MSC 57K32 (Hyperbolic 3-manifolds), 52B45. arXiv math.GT, math.KT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The shape z ≠ 0, 1 of an ordered ideal tetrahedron is its fourth vertex once the first three go to 0, ∞, 1. The rational pre-Bloch group is the ℚ-vector space with one generator for each shape and one relation for any five distinct ordered ideal points. The relation says that the alternating sum of the five tetrahedra that the points span is zero.

**Problem.** Sending each shape to the signed volume of its tetrahedron defines a linear map from the rational pre-Bloch group to ℝ. For an oriented complete cusped hyperbolic 3-manifold of finite volume, this map sends the sum of the shapes of an ideal triangulation to the volume.

**How the definition helps.** The five tetrahedra on five ideal points fill the same region in two ways, so the alternating sum of their signed volumes is zero (our own argument). So volume respects every relation and is a linear map on the group. On shapes this map is the Bloch–Wigner function, with flat tetrahedra counting zero. The tetrahedra of an oriented ideal triangulation fill the manifold, so the sum of their shapes, the Bloch class, maps to the volume.

**Paper or page:** [The Andersen-Kashaev volume conjecture for FAMED geometric triangulations](https://arxiv.org/abs/2410.10776v1). It says: “Let T be an ideal tetrahedron in ℍ³ with complex shape structure z. Then, its volume is given by Vol(T) = D(z) = D((z − 1)/z) = D(1/(1 − z)).”

**Sources:**

- [Walter D. Neumann, Extended Bloch group and the Cheeger–Chern–Simons class (2004)](https://doi.org/10.2140/gt.2004.8.413)
- [Fathi Ben Aribi and Ka Ho Wong, The Andersen-Kashaev volume conjecture for FAMED geometric triangulations (2024), ideal tetrahedron volume proposition](https://arxiv.org/abs/2410.10776v1)

### A global frame of contact planes makes rotation a planar winding number

**Remember:** Standard contact ℝ³ has planes ker(dz − y dx) framed by ∂x + y∂z and ∂y; a tangent Legendrian knot's rotation number counts its tangent turns in this frame.

*True by definition. Confidence: medium.* MSC 57K33 (Contact structures in 3 dimensions), 57K10. arXiv math.SG, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** In standard contact ℝ³ the contact plane at each point is the kernel of dz − y dx. The vector fields ∂x + y∂z and ∂y span every contact plane, so they form one frame over all of space. The rotation number of a Legendrian knot, a knot tangent to the contact planes, is the number of turns its tangent makes in this frame.

**Problem.** The rotation number of a Legendrian knot equals the winding number of the tangent of its Lagrangian projection to the (x, y)-plane. In the front, the projection to the (x, z)-plane, it equals half the difference between the numbers of downward and upward cusps.

**How the definition helps.** The frame projects to the constant frame ∂x, ∂y of the plane, so both tangents turn alike (our own). In the front the tangent points along ±∂y only at cusps, so signed cusp counts give the turns (our own). The general definition uses a frame over a Seifert surface, and the work moves into noting that the global frame restricts to one (our own).

**Wikipedia:** [Rotation number (knot theory)](https://en.wikipedia.org/wiki/Rotation_number_%28knot_theory%29). It says: “The rotation number of a Legendrian knot K can be computed combinatorially from the front projection. It is given by rot(K) = ½(\#downward cusps − \#upward cusps), where cusps are counted with respect to the orientation of the knot.”

**Sources:**

- [Geiges, An Introduction to Contact Topology, Cambridge University Press (2008)](https://doi.org/10.1017/CBO9780511611438)

### Complex tangencies make the tightness of the standard 3-sphere immediate

**Remember:** The standard contact 3-sphere uses complex lines tangent to the unit sphere in ℂ², while a symplectic filling is a compact symplectic 4-manifold bounding the contact 3-manifold.

*True by definition. Confidence: medium.* MSC 57K33 (Contact structures in 3 dimensions), 32T15. arXiv math.SG, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The standard contact structure on the 3-sphere is the field of complex lines tangent to the unit sphere in ℂ². A symplectic filling of a contact 3-manifold is a compact symplectic 4-manifold whose boundary carries the contact structure, with a compatibility condition that we omit.

**Problem.** The standard contact structure on the 3-sphere is tight. Tight means that no embedded disk has boundary tangent to the contact planes with zero twisting of the planes relative to the disk.

**How the definition helps.** With this definition the unit 4-ball in ℂ² is a symplectic filling of the 3-sphere, and the Gromov–Eliashberg theorem says that fillable structures are tight (our own). Bennequin's first proof started from the formula dz + x dy − y dx and needed a long study of braids (our own). The work moves into Gromov's holomorphic disks, which would fill an overtwisted disk and escape the filling (our own).

**Paper or page:** [Transverse fibered knots and Taut Foliations](https://arxiv.org/abs/2509.04680). It says: “Contact structures, C⁰-close to a taut foliation, are symplectically semi-fillable, and therefore, tight.”

**Sources:**

- [M. Gromov, Pseudo holomorphic curves in symplectic manifolds, Invent. Math. 82 (1985) 307–347](https://doi.org/10.1007/BF01388806)

### Contact framings turn the Stein handle condition into a single number

**Remember:** A Legendrian knot is tangent to the contact planes, its Thurston–Bennequin framing tb is the framing those planes induce along it, and 2-handle framings are measured relative to tb.

*Makes the theorem clean to state or prove.* MSC 57K33 (Contact structures in 3 dimensions), 32Q28, 57R65. arXiv math.GT, math.SG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Legendrian knot in a contact 3-manifold is a knot tangent to the contact planes. Its Thurston–Bennequin framing tb is the framing given by the contact planes along it. Framings of 2-handles attached along Legendrian knots are measured against tb.

**Problem.** A 4-dimensional handlebody with 0- and 1-handles, plus 2-handles attached along Legendrian knots in its boundary with framing tb − 1, carries a Stein structure. Every compact Stein surface arises this way (Eliashberg, Gompf).

**How the definition helps.** A Weinstein 2-handle can be attached exactly with framing one less than the Thurston–Bennequin framing, so the condition is the single number tb − 1 (our own). Stabilizing a Legendrian knot lowers tb by one, so any framing below tb can be reached (our own). Gompf used this to draw Stein surfaces as Legendrian link diagrams (our own).

**Wikipedia:** [Stein manifold](https://en.wikipedia.org/wiki/Stein_manifold). It says: “when n = 2 the same holds provided the 2-handles are attached with certain framings (framing less than the Thurston–Bennequin framing).”

**Sources:**

- [Y. Eliashberg, Topological characterization of Stein manifolds of dimension &gt; 2, Internat. J. Math. 1 (1990) 29–46](https://doi.org/10.1142/S0129167X90000034)
- [R. E. Gompf, Handlebody construction of Stein surfaces, Ann. of Math. 148 (1998) 619–693](https://doi.org/10.2307/121005)

### Convex surfaces let the dividing set alone fix the contact structure nearby

**Remember:** A convex surface admits a transverse contact-preserving field whose tangencies to the contact planes form the dividing set Γ, separating expanding and contracting foliation sides.

*Makes the theorem clean to state or prove.* MSC 57K33 (Contact structures in 3 dimensions), 53D10. arXiv math.SG, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A surface is convex when some vector field that preserves the contact structure is transverse to it. Its dividing set Γ is where this field lies in the contact planes. A singular foliation is divided by Γ when a flow along it crosses Γ, expanding area on one side and contracting it on the other.

**Problem.** Giroux flexibility: let Σ be convex with dividing set Γ. Then any foliation divided by Γ is the characteristic foliation, the line field the planes cut, of an isotopic copy of Σ.

**How the definition helps.** The transverse field makes a neighbourhood of Σ look like Σ × ℝ with a translation-invariant contact structure, encoded by data on Σ (our own). In that data the contact condition only sees how the foliation sits relative to Γ, so the foliation can be changed freely (our own). With Giroux's result that the characteristic foliation fixes the nearby structure, the dividing set alone decides it up to isotopy (our own).

**Paper or page:** [A proof of the classification theorem of overtwisted contact structures via convex surface theory](https://arxiv.org/abs/1102.5398). It says: “Assume Σ is convex with characteristic foliation Σξ, contact vector field v, and dividing set ΓΣ. Let 𝓕 be another singular foliation on Σ divided by ΓΣ. Then there exists an isotopy φt: M → M”

**Sources:**

- [E. Giroux, Convexité en topologie de contact, Comment. Math. Helv. 66 (1991) 637–677](https://doi.org/10.1007/BF02566670)

### Defining support by positive pages gives every open book a contact form

**Remember:** An open book fibers a link B's complement over S¹ by pages bounded by B, and supports a contact form α when α &gt; 0 on the binding B and dα &gt; 0 on every page.

*True by definition.* MSC 57K33 (Contact structures in 3 dimensions), 53D10. arXiv math.GT, math.SG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An open book is a link B, the binding, with a fibration of its complement over the circle by surfaces with boundary B, the pages. A contact form α is supported by it when α is positive on B and dα is positive on every page.

**Problem.** Every open book on a closed oriented 3-manifold supports a contact structure (Thurston and Winkelnkemper). Since every such manifold has an open book, every one carries a contact structure.

**How the definition helps.** The definition asks only for positivity, which a large multiple of dφ supplies, where φ is the circle coordinate (our own). Away from the binding, take a 1-form β with dβ positive on each page. Then d(β + K dφ) = dβ, and for large K the positive term K dφ ∧ dβ dominates β ∧ dβ (our own). This replaces Martinet's proof by surgery on links, and the work moves into Alexander's theorem that open books exist (our own).

**Wikipedia:** [Contact geometry](https://en.wikipedia.org/wiki/Contact_geometry). It says: “Every connected compact orientable three-dimensional manifold admits a contact structure.”

**Sources:**

- [W. P. Thurston and H. E. Winkelnkemper, On the existence of contact forms, Proc. Amer. Math. Soc. 52 (1975) 345–347](https://doi.org/10.1090/S0002-9939-1975-0375366-7)

### Dividing sets turn tightness near a surface into a check on curves

**Remember:** Convex Σ has a transverse contact field in the contact planes along dividing set Γ; a tight structure has no overtwisted disk tangent to the planes along its boundary.

*Makes the theorem clean to state or prove.* MSC 57K33 (Contact structures in 3 dimensions). arXiv math.GT, math.SG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A surface Σ in a contact 3-manifold is convex if some vector field that preserves the contact structure is transverse to Σ. Its dividing set Γ is the family of disjoint curves on Σ where this field lies in the contact planes. A contact structure is tight if it has no overtwisted disk, an embedded disk that is tangent to the contact planes along its whole boundary.

**Problem.** Giroux's criterion: a closed convex surface other than a sphere has a tight neighbourhood exactly when no dividing curve bounds a disk in it. A closed convex sphere has a tight neighbourhood exactly when its dividing set is connected.

**How the definition helps.** Up to isotopy, Γ determines the contact structure near Σ, so tightness near Σ must be a property of Γ alone (our own). A dividing curve bounding a disk lets one build an overtwisted disk by Legendrian realization (our own). Building a tight neighbourhood when no such curve exists is the hard direction, due to Giroux.

**Paper or page:** [The homotopy type of the contactomorphism groups of tight contact 3-manifolds, part I](https://arxiv.org/abs/2012.14948). It says: “Let S ⊆ (M,ξ) be a convex surface in a tight contact 3–manifold. Then, if S is an sphere the dividing set is connected, if S is not an sphere the dividing set does not contain any homotopically trivial curve.”

**Sources:**

- [E. Giroux, Structures de contact en dimension trois et bifurcations des feuilletages de surfaces, Invent. Math. 141 (2000) 615–689](https://doi.org/10.1007/s002220000082)

### Excluding overtwisted disks leaves exactly one contact structure on the 3-sphere

**Remember:** A contact 3-manifold is tight if it contains no overtwisted disk, an embedded disk whose boundary is tangent to the contact planes with no twisting relative to the disk.

*Rules out counterexamples.* MSC 57K33 (Contact structures in 3 dimensions). arXiv math.GT, math.SG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A contact structure on a 3-manifold is tight when it contains no overtwisted disk. An overtwisted disk is an embedded disk whose boundary is tangent to the contact planes. Along that boundary the planes do not twist relative to the disk.

**Problem.** Every tight contact structure on the 3-sphere with the standard orientation is isotopic to the standard one.

**How the definition helps.** Tightness excludes the overtwisted structures, which fill every homotopy class of plane fields on the 3-sphere, one class per integer (our own). For a tight structure, one removes a standard ball and is left with a 3-ball (our own). The work is in Eliashberg's theorem that tight structures on the 3-ball with a fixed boundary germ are unique (our own).

**Wikipedia:** [Contact geometry](https://en.wikipedia.org/wiki/Contact_geometry). It says: “Any structure not overtwisted is called tight. The standard contact structure on the sphere is the only tight one possible up to isotopy.”

**Sources:**

- [Y. Eliashberg, Contact 3-manifolds twenty years since J. Martinet's work, Ann. Inst. Fourier 42 (1992) 165–192](https://doi.org/10.5802/aif.1288)

### Excluding overtwisted disks makes the Bennequin inequality hold

**Remember:** A contact 3-manifold structure is tight if it avoids overtwisted disks—embedded disks with boundary tangent to the contact planes and zero twisting along the boundary.

*Rules out counterexamples.* MSC 57K33 (Contact structures in 3 dimensions), 57K10. arXiv math.GT, math.SG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A contact structure on a 3-manifold is tight when it contains no overtwisted disk. An overtwisted disk is an embedded disk whose boundary is tangent to the contact planes. Along that boundary the planes do not twist relative to the disk.

**Problem.** Let L be a Legendrian knot, one tangent to the planes, with Seifert surface Σ in a tight contact 3-manifold. Then tb(L) + \|rot(L)\| ≤ −χ(Σ), where tb counts turns of the planes along L and rot counts turns of L's tangent in the planes.

**How the definition helps.** Tightness excludes the overtwisted disk, whose boundary is the basic knot that breaks the bound (our own). That boundary is a Legendrian unknot with tb = 0, while the bound for a disk gives tb ≤ −1 (our own). The quote gives Bennequin's case of standard ℝ³, and Eliashberg's proof for all tight structures carries the real work (our own).

**Wikipedia:** [Thurston–Bennequin number](https://en.wikipedia.org/wiki/Thurston%E2%80%93Bennequin_number). It says: “He proved that for all Legendrian knot K in the standard contact ℝ³ the following inequality is true: tb(K)+\|rot(K)\| ≤ −χ(Σ), where χ(Σ) denotes the Euler characteristic of a Seifert surface Σ of K”

**Sources:**

- [Y. Eliashberg, Contact 3-manifolds twenty years since J. Martinet's work, Ann. Inst. Fourier 42 (1992) 165–192](https://doi.org/10.5802/aif.1288)

### Overtwisted contact structures are classified by their plane fields

**Remember:** A contact structure is overtwisted if it contains an overtwisted disk—an embedded disk whose boundary is tangent to the contact planes with zero twisting relative to the disk.

*Makes the theorem clean to state or prove.* MSC 57K33 (Contact structures in 3 dimensions), 57R17. arXiv math.GT, math.SG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A contact structure on a 3-manifold is overtwisted when it contains an overtwisted disk. This is an embedded disk whose boundary is tangent to the contact planes, with zero twisting of the planes relative to the disk.

**Problem.** On a closed oriented 3-manifold, two overtwisted contact structures are isotopic exactly when they are homotopic as plane fields. So their classification reduces to homotopy theory.

**How the definition helps.** Overtwisted disks absorb every obstruction, so only the homotopy class of the plane field is left (our own). Tight structures fail this, since the 3-torus has infinitely many non-isotopic tight structures in one homotopy class (Kanda, Giroux) (our own). Eliashberg's proof extends over cells using the disk, and the quoted paper by Huang reproves it with convex surfaces (our own).

**Paper or page:** [A proof of the classification theorem of overtwisted contact structures via convex surface theory](https://arxiv.org/abs/1102.5398). It says: “Let M be a closed, oriented 3-manifold. If ξ and ξ′ are two positive overtwisted contact structures on M, then they are isotopic if and only if they are homotopic as 2-plane fields.”

**Sources:**

- [Y. Eliashberg, Classification of overtwisted contact structures on 3-manifolds, Invent. Math. 98 (1989) 623–637](https://doi.org/10.1007/BF01393840)

### Positive stabilization makes contact structures and open books correspond

**Remember:** Open books support forms positive on the binding with positive differential on pages; positive stabilization attaches a 1-handle and adds a right-handed Dehn twist across it.

*Makes the theorem clean to state or prove.* MSC 57K33 (Contact structures in 3 dimensions), 57K30. arXiv math.GT, math.SG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** An open book is a link, the binding, whose complement fibers over the circle by surfaces, the pages, bounded by the binding. It supports a contact structure when some contact form for the structure is positive on the binding and has positive differential on each page. A positive stabilization adds a 1-handle to the page and a right-handed Dehn twist to the return map along a curve crossing the handle once.

**Problem.** On a closed oriented 3-manifold, the supporting relation gives a bijection between contact structures up to isotopy and open books up to positive stabilization (Giroux).

**How the definition helps.** Positive stabilization is the move that keeps the supported structure, so the theorem can state a bijection after dividing out by it (our own). The move is a connected sum with the standard 3-sphere, whose open book has an annulus page (our own). The hard part is Giroux's theorem that two open books supporting one structure have a common positive stabilization (our own).

**Wikipedia:** [Open book decomposition](https://en.wikipedia.org/wiki/Open_book_decomposition). It says: “Then there is a bijection between the set of oriented contact structures on M up to isotopy and the set of open book decompositions of M up to positive stabilization.”

**Sources:**

- [E. Giroux, Géométrie de contact: de la dimension trois vers les dimensions supérieures, Proceedings of the ICM, Beijing 2002, Vol. II, 405–414](https://arxiv.org/abs/math/0305129) (link not checked)

### Pushing off vertically makes Thurston–Bennequin number the writhe of the Lagrangian projection

**Remember:** The Thurston–Bennequin number tb(K) of a contact-tangent Legendrian knot K is its linking number with a copy pushed off the contact planes, vertically along ∂z in standard ℝ³.

*True by definition. Confidence: medium.* MSC 57K33 (Contact structures in 3 dimensions), 57K10. arXiv math.SG, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Legendrian knot K is tangent to the contact planes everywhere. Its Thurston–Bennequin number tb(K) is its linking number with a copy pushed slightly off those planes. In standard R³ one can push along the vertical field ∂z, so the copy lies directly above K.

**Problem.** For a Legendrian knot in standard contact R³, tb(K) equals the writhe of its Lagrangian projection to the (x, y)-plane. The writhe is the sum of the signs of the crossings of that diagram.

**How the definition helps.** The copy pushed along ∂z has the same Lagrangian projection, so a tiny sideways shift makes it run parallel to K (our own). The two knots cross only near the crossings of K, twice at each with its sign, so their linking number is the writhe (our own). The other usual definition counts how the contact planes meet a Seifert surface, and the work moves into showing that both definitions agree (our own).

**Wikipedia:** [Thurston–Bennequin number](https://en.wikipedia.org/wiki/Thurston%E2%80%93Bennequin_number). It says: “The Thurston-Bennequin number of a Legendrian knot K ⊂ ℝ³ is the writhe of its Lagrangian projection”

**Sources:**

- [Geiges, An Introduction to Contact Topology, Cambridge University Press (2008)](https://doi.org/10.1017/CBO9780511611438)

### Self-linking of push-offs turns the transverse Bennequin bound into the Legendrian one

**Remember:** A transverse knot T is nowhere tangent to contact planes, and its self-linking sl(T) links T to a push-off along a nonzero contact field over a Seifert surface.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57K33 (Contact structures in 3 dimensions), 57K10. arXiv math.GT, math.SG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A transverse knot T is a knot that is nowhere tangent to the contact planes. Its self-linking number sl(T) is its linking number with a copy pushed along a nonvanishing field in the contact planes. That field is taken over a Seifert surface, an oriented surface bounded by T.

**Problem.** In a contact 3-manifold where every transverse knot satisfies sl(T) ≤ −χ(Σ), every Legendrian knot satisfies tb(L) + \|rot(L)\| ≤ −χ(Σ). Here L is tangent to the contact planes, tb counts turns of the planes along L, and rot counts turns of its tangent in them.

**How the definition helps.** Each Legendrian knot L has two transverse push-offs L₊ and L₋, with sl(L±) = tb(L) ∓ rot(L) (our own). The bound for both push-offs gives tb(L) − rot(L) ≤ −χ(Σ) and tb(L) + rot(L) ≤ −χ(Σ), hence the claim (our own). The push-offs lie in a thin tube around L, so they bound surfaces like Σ (our own). So the Legendrian bound needs no separate proof, and the work is the transverse bound, which Bennequin proved in standard contact R³ with braids (our own).

**Wikipedia:** [Thurston–Bennequin number](https://en.wikipedia.org/wiki/Thurston%E2%80%93Bennequin_number). It says: “He proved that for all Legendrian knot K in the standard contact ℝ³ the following inequality is true: tb(K) + \|rot(K)\| ≤ −χ(Σ),”

**Paper or page:** [Non-looseness of boundaries of Legendrian ribbons](https://arxiv.org/abs/2307.06828). It says: “Let T be a non-loose, null-homologous transverse link. Then for any Seifert surface Σ we have sl(T, \[Σ\]) ≤ −χ(Σ).”

**Sources:**

- [Geiges, An Introduction to Contact Topology, Cambridge University Press (2008)](https://doi.org/10.1017/CBO9780511611438)

### Slopes of the front recover a Legendrian knot completely

**Remember:** A Legendrian knot in standard contact ℝ³ is everywhere tangent to ker(dz − y dx), and its front is its projection to the (x, z)-plane.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57K33 (Contact structures in 3 dimensions), 57K10. arXiv math.SG, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Legendrian knot in standard contact R³ is tangent everywhere to the planes where the 1-form dz − y dx vanishes. Its front is its projection to the (x, z)-plane.

**Problem.** A Legendrian knot is determined by its front, a closed curve with cusps but no vertical tangents. At each crossing of the front, the two slopes alone decide which strand lies in front.

**How the definition helps.** Along a Legendrian knot dz = y dx, so the coordinate y equals the slope dz/dx of the front. So the front gives back y at every point, and with it the whole knot (our own). A vertical tangent would need infinite y, and two strands that cross with equal slopes would meet in R³ (our own). An ordinary knot diagram needs over and under marks, but here the contact condition supplies them (our own).

**Wikipedia:** [Thurston–Bennequin number](https://en.wikipedia.org/wiki/Thurston%E2%80%93Bennequin_number). It says: “The front diagram of a Legendrian knot does not have vertical tangencies, however cusps can appear.”

**Sources:**

- [Geiges, An Introduction to Contact Topology, Cambridge University Press (2008)](https://doi.org/10.1017/CBO9780511611438)

### The vertical push-off makes Thurston–Bennequin number writhe minus half the cusps

**Remember:** A Legendrian knot K is tangent to the contact planes, and tb(K) is its linking number with a copy pushed off them—which in standard ℝ³ lifts the (x, z)-front straight up along z.

*True by definition. Confidence: medium.* MSC 57K33 (Contact structures in 3 dimensions), 57K10. arXiv math.SG, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Legendrian knot K is tangent to the contact planes everywhere. Its Thurston–Bennequin number tb(K) is its linking number with a copy pushed slightly off those planes. In standard R³ the z direction leaves the contact planes, and pushing along it moves the front, the projection to the (x, z)-plane, straight up.

**Problem.** For a Legendrian knot with a generic front, tb(K) equals the writhe of the front minus half the number of its cusps. The writhe is the sum of the signs of the crossings of the front.

**How the definition helps.** The copy pushed along ∂z is the front moved up a little, so one front picture shows all its crossings with the knot (our own). Each front crossing gives two such crossings with its sign, and each cusp one of sign −1, so halving gives the formula (our own). With the Seifert-surface definition this count needs a surface, and the work moves into showing that the two definitions agree (our own).

**Wikipedia:** [Thurston–Bennequin number](https://en.wikipedia.org/wiki/Thurston%E2%80%93Bennequin_number). It says: “In this case the Thurston-Bennequin number is tb(K) = writhe(Π(K)) − ½(\# number of cusps),”

**Sources:** none listed.

### Vanishing Euler class makes the rotation number independent of the Seifert surface

**Remember:** The rotation number rot(K, Σ) counts a Legendrian knot's tangent turns in a ξ-frame on Seifert surface Σ, and e(ξ) obstructs frames on closed surfaces.

*Rules out counterexamples. Confidence: medium.* MSC 57K33 (Contact structures in 3 dimensions). arXiv math.SG, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let K be a Legendrian knot, tangent to the contact planes ξ, and let Σ be a Seifert surface, an oriented surface with boundary K. The rotation number rot(K, Σ) counts the turns of the tangent of K in a frame of the contact planes over Σ. The Euler class e(ξ) is the obstruction to a frame of ξ over closed surfaces, and one writes rot(K) only when it is zero.

**Problem.** If e(ξ) = 0, the rotation number of a Legendrian knot that bounds a surface does not depend on the Seifert surface. It is then an invariant of the Legendrian isotopy class.

**How the definition helps.** Two Seifert surfaces glue along K to a closed surface S, and their rotation numbers differ by e(ξ) evaluated on S (our own). Without the condition this can be nonzero: S¹ × S² has an overtwisted contact structure with Euler class 2 on the sphere (our own). Tubing that sphere onto Σ then changes rot(K, Σ) by 2 (our own).

**Wikipedia:** [Rotation number (knot theory)](https://en.wikipedia.org/wiki/Rotation_number_%28knot_theory%29). It says: “Moreover, whenever the Euler class e(ξ) of the contact structure vanishes, the rotation number is independent of the above choice and is hence denoted rot(K).”

**Sources:**

- [Geiges, An Introduction to Contact Topology, Cambridge University Press (2008)](https://doi.org/10.1017/CBO9780511611438)

### In the topological category every unimodular form is an intersection form

**Remember:** A closed oriented topological 4-manifold's intersection form evaluates cup products of mod-torsion H² classes on \[M\]; unimodular means determinant ±1.

*Makes the theorem clean to state or prove.* MSC 57K40 (General topology of 4-manifolds), 57K41. arXiv math.GT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The intersection form of a closed oriented topological 4-manifold M pairs two integral degree-two classes, modulo torsion, by evaluating their cup product on \[M\]. Here M need only be a topological manifold, not a smooth one. A symmetric integer form is unimodular if its matrix has determinant ±1.

**Problem.** Every symmetric unimodular form on a finite-rank free abelian group occurs as the intersection form of a closed simply connected oriented topological 4-manifold. The form and the Kirby–Siebenmann invariant, an element of ℤ/2, classify these manifolds up to orientation-preserving homeomorphism.

**How the definition helps.** Allowing topological manifolds lets Freedman use pieces that are only topologically standard, such as Casson handles, and his disc embedding theorem does the hard work (our own remark). The smooth version fails: by Donaldson’s theorem, no smooth closed simply connected 4-manifold has the E8 form (our own remark). For even forms, the Kirby–Siebenmann invariant must equal one eighth of the signature mod 2.

**Paper or page:** [Algorithms in 4-manifold topology](https://arxiv.org/abs/2411.08775). It says: “There exists a closed, oriented, simply connected, topological 4-manifold X whose intersection form is isometric to λ and with Kirby–Siebenmann invariant ks(X)=k ∈ ℤ/2.”

**Sources:**

- [S. Bastl, R. Burke, R. Chatterjee et al., Algorithms in 4-manifold topology, arXiv:2411.08775 (2024)](https://arxiv.org/abs/2411.08775)
- [M. H. Freedman, The topology of four-dimensional manifolds, J. Differential Geom. 17 (1982) 357-453](https://doi.org/10.4310/jdg/1214437136)

### The Wu class definition makes spin intersection forms even

**Remember:** On a closed oriented smooth 4-manifold, the Wu class v₂ in H²(M; ℤ/2) satisfies v₂ ⌣ x = x ⌣ x for all x, and spin means w₂ = 0.

*True by definition.* MSC 57K40 (General topology of 4-manifolds), 57R20, 55S10. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let M be a closed oriented smooth 4-manifold. Its Wu class v₂ is the unique class in H²(M; ℤ/2) with v₂ ⌣ x = x ⌣ x for every x. M is spin when its second Stiefel–Whitney class w₂ vanishes.

**Problem.** The intersection form of a closed spin four-manifold is even: every integral class has even self-pairing.

**How the definition helps.** On a spin manifold w₂ = 0, so Wu’s formula v₂ = w₂ gives x ⌣ x = 0 mod 2 for every x (our own calculation). Reducing an integral class mod 2 then shows that its self-pairing is even.

**nLab:** [Wu formula](https://ncatlab.org/nlab/show/Wu+formula), [Wu class](https://ncatlab.org/nlab/show/Wu+class). It says: “The intersection form of a closed spin topological 4-manifold is even.”

**Sources:** none listed.

### Lifting w₂ makes every spinᶜ class square to the signature mod 8

**Remember:** A spinᶜ structure lifts an oriented 4-manifold's frame bundle to Spinᶜ(4), and its determinant line class K = c₁(L) reduces mod 2 to w₂(M).

*True by definition.* MSC 57K41 (Invariants of 4-manifolds (including Donaldson and Seiberg-Witten invariants)), 57R15. arXiv math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A spinᶜ structure on an oriented four-manifold is a lift of the frame bundle to the group Spinᶜ(4). Its class K = c₁(L) is the first Chern class of the determinant line bundle of the spinor bundles. K reduces modulo 2 to w₂(M), the second Stiefel–Whitney class.

**Problem.** For every spinᶜ structure on a closed oriented four-manifold, K·x ≡ x·x mod 2 for all x, and K² ≡ σ(M) mod 8. So the Seiberg–Witten expected dimension (K² − 2χ − 3σ)/4 is always an integer.

**How the definition helps.** K reduces to w₂ by definition, and the Wu formula says that w₂ ∪ x = x ∪ x mod 2 (our own). So K is a characteristic element of the intersection form, and van der Blij's lemma gives K² ≡ σ mod 8 (our own). Since χ + σ = 2 − 2b₁ + 2b₂⁺ is even, K² − 2χ − 3σ is divisible by 4 (our own). The work sits in the Wu formula and van der Blij's lemma.

**nLab:** [Seiberg-Witten moduli space](https://ncatlab.org/nlab/show/Seiberg-Witten+moduli+space). It says: “Since the determinant line bundle preserves the first Chern class, one has c₁(𝔰) ≔ c₁(L) = c₁(W±) with c₁(𝔰) mod 2 = w₂(M).”

**Wikipedia:** [Seiberg–Witten invariants](https://en.wikipedia.org/wiki/Seiberg%E2%80%93Witten_invariants). It says: “The existence of a Spinᶜ structure is equivalent to the existence of a lift of the second Stiefel–Whitney class w₂(M) ∈ H²(M,ℤ/2ℤ) to a class K ∈ H²(M,ℤ).”

**Sources:**

- [E. Witten, Monopoles and four-manifolds, Mathematical Research Letters 1 (1994) 769–796](https://doi.org/10.4310/MRL.1994.v1.n6.a13)

### Blowing up base points turns a pencil into a fibration with sections

**Remember:** A Lefschetz pencil maps a closed 4-manifold off finite base points to S² via (z₁, z₂) ↦ \[z₁ : z₂\]; blowing up replaces a point by its complex-line sphere.

*True by definition. Confidence: medium.* MSC 57K43 (Symplectic structures in 4 dimensions), 14D06. arXiv math.GT, math.SG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Lefschetz pencil is a map from a closed 4-manifold to the 2-sphere, defined away from finitely many base points. Near each base point it is (z₁, z₂) ↦ \[z₁ : z₂\], which sends each complex line through the origin to its slope. Blowing up a point replaces it by the sphere of complex lines through it, the exceptional sphere.

**Problem.** Blowing up the k base points of a Lefschetz pencil gives a Lefschetz fibration over the 2-sphere. The k exceptional spheres become disjoint sections of square −1, and the square of the fiber drops from k to 0.

**How the definition helps.** The blow-up of ℂ² at the origin is defined as the closure of the graph of this very map, so the map extends (our own). Each exceptional sphere then maps one-to-one onto the base, so it is a section of square −1 (our own). A local model such as \[z₁ : z₂²\] needs two blow-ups and leaves a sphere of square −2 inside a fiber (our own).

**Wikipedia:** [Lefschetz pencil](https://en.wikipedia.org/wiki/Lefschetz_pencil). It says: “which is in fact well-defined only outside the points on the intersection of J with V. To make a well-defined mapping, some blowing up must be applied to V.”

**Sources:**

- [S. K. Donaldson, Lefschetz pencils on symplectic manifolds, Journal of Differential Geometry 53 (1999) 205–236](https://doi.org/10.4310/jdg/1214425535)

### Complex local models make Lefschetz monodromy a product of right-handed Dehn twists

**Remember:** A Lefschetz fibration maps a 4-manifold to a surface as (z₁, z₂) ↦ z₁² + z₂² in oriented complex charts near critical points, shrinking each vanishing cycle.

*Makes the theorem clean to state or prove.* MSC 57K43 (Symplectic structures in 4 dimensions), 14D05, 57K20. arXiv math.GT, math.SG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Lefschetz fibration maps a 4-manifold onto a surface. Near each critical point it is (z₁, z₂) ↦ z₁² + z₂² in complex charts that preserve orientation. The vanishing cycle is the circle in a nearby fiber that shrinks to the critical point.

**Problem.** Going once around a critical value changes the fiber by a right-handed Dehn twist: cut along the vanishing cycle and reglue after one full turn. So over the disk, the monodromy around the boundary circle is the product of these twists, one for each critical point.

**How the definition helps.** Every critical point has the same complex model, so its monodromy is the Picard–Lefschetz twist, right-handed because the charts preserve orientation (our own). Achiral fibrations also allow orientation-reversing charts, so they also get left-handed twists, and this positivity is lost (our own). For fiber genus at least 2 over the sphere, Kas showed that such words with product 1 determine the fibration (our own).

**Wikipedia:** [Picard–Lefschetz theory](https://en.wikipedia.org/wiki/Picard%E2%80%93Lefschetz_theory). It says: “The Picard–Lefschetz formula describes the monodromy at a critical point.”

**Paper or page:** [Monodromy factorizations of Seifert fibered spaces](https://arxiv.org/abs/2208.13924v1). It says: “Then the corresponding abstract open book (F, φ) has monodromy φ = Tγ₁⋯Tγₙ, where F is the general fiber and each γᵢ is a vanishing cycle in F.”

**Sources:**

- [A. Kas, On the handlebody decomposition associated to a Lefschetz fibration, Pacific Journal of Mathematics 89 (1980) 89–104](https://doi.org/10.2140/pjm.1980.89.89)

### Defining blow-up by cutting a ball gives the exceptional sphere area πr²

**Remember:** The symplectic blow-up of a radius-r ball removes the open ball and collapses each boundary Hopf circle to a point, forming the exceptional sphere.

*True by definition. Confidence: medium.* MSC 57K43 (Symplectic structures in 4 dimensions), 53D35. arXiv math.SG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The symplectic blow-up at an embedded ball of radius r removes the open ball. It then collapses to a point each Hopf circle, where a complex line through the center meets the boundary sphere. The collapsed boundary is the exceptional sphere.

**Problem.** The exceptional sphere has area πr², and the volume drops by π²r⁴/2. So each ball embedding gives the blow-up a symplectic form in the class \[ω\] − πr²e, where e is Poincaré dual to the exceptional sphere.

**How the definition helps.** The collapsed sphere is the radius-r sphere divided by the Hopf circles, with area πr², like a disk through the center (our own). For a complex blow-up with a glued-in Kähler form, the area is a free parameter, matched to a ball only by computation (our own). McDuff and Polterovich proved the converse, that suitable forms on blow-ups give ball embeddings, and that carries the hard work (our own).

**Wikipedia:** [Symplectic cut](https://en.wikipedia.org/wiki/Symplectic_cut). It says: “Topologically, this operation may also be viewed as the removal of an ε-neighborhood of the blow up locus, followed by the collapse of the boundary by the Hopf map.”

**Sources:**

- [E. Lerman, Symplectic cuts, Mathematical Research Letters 2 (1995) 247–258](https://doi.org/10.4310/MRL.1995.v2.n3.a2)
- [D. McDuff and L. Polterovich, Symplectic packings and algebraic geometry, Inventiones Mathematicae 115 (1994) 405–429](https://doi.org/10.1007/BF01231766)

### Opposite normal Euler numbers let symplectic surfaces be glued symplectically

**Remember:** The symplectic sum glues two symplectic 4-manifolds along symplectic surfaces of equal genus, area, and opposite self-intersection, inverting normal disks.

*True by definition.* MSC 57K43 (Symplectic structures in 4 dimensions), 53D05. arXiv math.SG, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The symplectic sum glues two symplectic 4-manifolds along symplectic surfaces of equal genus and area. The surfaces must have opposite self-intersection numbers. Then the deleted neighborhoods match by a map that turns each normal disk inside out.

**Problem.** By Gompf, the sum has a symplectic form equal to the given forms away from the surfaces, unique up to isotopy for each gluing. For example, the fiber sum of n copies of the rational elliptic surface E(1) is symplectic.

**How the definition helps.** By the symplectic neighborhood theorem, a neighborhood of a symplectic surface depends only on its genus, area and normal Euler number (our own). Opposite Euler numbers make the two punctured neighborhoods mirror images, so they glue symplectically almost by definition (our own). The work moves into that neighborhood theorem, which Moser's deformation method proves (our own).

**Wikipedia:** [Symplectic sum](https://en.wikipedia.org/wiki/Symplectic_sum). It says: “such that the Euler classes of the normal bundles are opposite”

**Sources:**

- [R. E. Gompf, A new construction of symplectic manifolds, Annals of Mathematics 142 (1995) 527–595](https://doi.org/10.2307/2118554)

### Relative minimality makes genus-one Lefschetz fibrations have 12k singular fibers

**Remember:** A genus-one Lefschetz fibration has torus fibers and critical model z₁² + z₂², and is relatively minimal when no vanishing cycle bounds a disk in a fiber.

*Rules out counterexamples. Confidence: medium.* MSC 57K43 (Symplectic structures in 4 dimensions), 14J27, 57K20. arXiv math.GT, math.SG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A genus-one Lefschetz fibration maps a 4-manifold to a surface with torus fibers, and is (z₁, z₂) ↦ z₁² + z₂² near each critical point. The vanishing cycle of a critical point is the circle in a nearby fiber that shrinks to that point. The fibration is relatively minimal when no vanishing cycle bounds a disk in the fiber, or equivalently no fiber contains a sphere of square −1.

**Problem.** A relatively minimal genus-one Lefschetz fibration over the 2-sphere has 12k singular fibers for some k ≥ 0. So its total space has Euler characteristic 12k.

**How the definition helps.** Relative minimality makes every vanishing cycle essential on the torus, so each monodromy is conjugate to one Dehn twist in SL(2,ℤ) (our own). The abelianization of SL(2,ℤ) is ℤ/12, the twist maps to a generator, and the product of all monodromies is 1 (our own). Without the condition it fails: blowing up a point on a smooth fiber of the rational elliptic surface E(1) gives 13 singular fibers (our own).

**Wikipedia:** [Elliptic surface](https://en.wikipedia.org/wiki/Elliptic_surface). It says: “The monodromy around each singular fiber is a well-defined conjugacy class in the group SL(2,Z) of 2 × 2 integer matrices with determinant 1.”

**Sources:**

- [B. Moishezon, Complex Surfaces and Connected Sums of Complex Projective Planes, Lecture Notes in Mathematics 603, Springer (1977)](https://doi.org/10.1007/BFb0063355)
- [R. E. Gompf and A. I. Stipsicz, 4-Manifolds and Kirby Calculus, Graduate Studies in Mathematics 20, American Mathematical Society (1999)](https://doi.org/10.1090/gsm/020)

### Requiring base points makes every Lefschetz pencil carry a symplectic form

**Remember:** A Lefschetz pencil maps a closed 4-manifold off nonempty finite base points to S² as \[z₁ : z₂\] there and z₁² + z₂² in oriented charts at critical points.

*Rules out counterexamples.* MSC 57K43 (Symplectic structures in 4 dimensions), 53D35. arXiv math.SG, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Lefschetz pencil on a closed 4-manifold is a map to the 2-sphere, defined away from a nonempty finite set of base points. Near each base point it is (z₁, z₂) ↦ \[z₁ : z₂\]. Near each critical point it is (z₁, z₂) ↦ z₁² + z₂² in orientation-preserving complex charts.

**Problem.** Every closed 4-manifold with a Lefschetz pencil has a symplectic form, a closed nondegenerate 2-form, for which the fibers are symplectic surfaces. With Donaldson's converse, a closed 4-manifold is symplectic exactly when it has a Lefschetz pencil.

**How the definition helps.** Two fibers of a pencil meet only at the base points, positively, so the fiber class has positive square (our own). So Gompf's theorem, which needs a nonzero fiber class, covers every pencil (our own). Without base points it fails: S¹ × S³ is a torus bundle over S² with zero second cohomology (our own).

**Paper or page:** [Achiral Lefschetz fibrations and the moduli space of curves](https://arxiv.org/abs/2510.18593v1). It says: “Let f:X→S be a Lefschetz fibration such that the homology class of the fiber \[F\] does not vanish in H₂(X,ℝ). Then X admits a symplectic structure ω such that the regular fibers Fₓ = f⁻¹(x) are symplectic.”

**Sources:**

- [R. E. Gompf and A. I. Stipsicz, 4-Manifolds and Kirby Calculus, Graduate Studies in Mathematics 20, American Mathematical Society (1999)](https://doi.org/10.1090/gsm/020)
- [S. K. Donaldson, Lefschetz pencils on symplectic manifolds, Journal of Differential Geometry 53 (1999) 205–236](https://doi.org/10.4310/jdg/1214425535)

### Covering spaces of a finite-dimensional classifying space force a group to be torsion-free

**Remember:** The geometric dimension of G is the least dimension of a connected CW complex K(G,1) with π₁ = G and contractible universal cover, or ∞ if none is finite.

*True by definition.* MSC 57M07 (Topological methods in group theory), 55P20, 20J06. arXiv math.GR, math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The geometric dimension of a group G is the least dimension of a classifying space K(G,1): a connected CW complex with fundamental group G and contractible universal cover. It is infinite if no classifying space of G has finite dimension.

**Problem.** A group of finite geometric dimension is torsion-free. In particular every group of type F, which means a group with a finite classifying space, is torsion-free.

**How the definition helps.** A subgroup inherits a classifying space by passing to a cover: if X is an n-dimensional K(G,1) and C is a finite cyclic subgroup, the covering space of X with fundamental group C is an n-dimensional K(C,1), so H<sup>k</sup>(C; ℤ) = 0 for k &gt; n (our own). But a cyclic group of order m &gt; 1 has H<sup>2k</sup>(C; ℤ) ≅ ℤ/m for every k ≥ 1, so C is trivial (our own). The work goes into computing the cohomology of finite cyclic groups, from their periodic free resolution.

**Wikipedia:** [Finiteness properties of groups](https://en.wikipedia.org/wiki/Finiteness_properties_of_groups), [Cohomological dimension](https://en.wikipedia.org/wiki/Cohomological_dimension). It says: “A non-trivial finite group is never of type F because it has infinite cohomological dimension. This also implies that a group with a non-trivial torsion subgroup is never of type F.”

**Sources:**

- [Kenneth S. Brown, Cohomology of Groups, Graduate Texts in Mathematics 87, Springer, 1982](https://doi.org/10.1007/978-1-4684-9327-6)

### Monodromy classifies the n-sheeted covering spaces of the circle by the partitions of n

**Remember:** For a covering map p : E → X, the monodromy action of π₁(X, x₀) on fibre p⁻¹(x₀) sets e·\[f\] to the endpoint of the lift of loop f starting at e.

*True by definition.* MSC 57M10 (Covering spaces and low-dimensional topology), 55R15. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A covering map p : E → X is a continuous map such that each point of X has an open neighbourhood whose preimage is a union of disjoint open sets, each mapped homeomorphically onto it. Paths in X lift uniquely from a given starting point. For e over x₀ and a loop f at x₀, let e·\[f\] be the end of the lift of f that starts at e. It depends only on the class \[f\] in the fundamental group π₁(X, x₀) of loops up to deformation. This right action of π₁(X, x₀) on the fibre p⁻¹(x₀) is the monodromy action.

**Problem.** Let X be path-connected, locally path-connected and semi-locally simply connected: each point x has a neighbourhood U in which every loop at x deforms to a constant loop inside X. Then the covering spaces of X with n points in each fibre, up to homeomorphisms that commute with the maps to X, match the homomorphisms from π₁(X, x₀) to the group Sym(n) of permutations of n things, up to conjugation. For the circle, π₁ is ℤ, so a homomorphism is one permutation, and the classes match the partitions of n. A cycle of length k is the component S¹ → S¹, z ↦ zᵏ.

**How the definition helps.** The definition turns a covering into algebra: a set on which π₁(X, x₀) acts. Numbering the fibre makes the action a homomorphism to Sym(n), with permutations composed from left to right. A new numbering conjugates it. A homeomorphism over X commutes with lifting, so it respects the actions. The work is the converse. Every action comes from a covering space, built from a simply connected covering space of X, which the third condition provides. Every bijection of fibres that respects the actions comes from a homeomorphism; this needs the second condition. The circle example is our own. The quote assumes more: a locally simply connected space.

**Wikipedia:** [Covering space](https://en.wikipedia.org/wiki/Covering_space). It says: “Let X be a connected and locally simply connected space, x ∈ X and G = π₁(X,x) be the fundamental group of X. Since G defines, by lifting of paths and evaluating at the endpoint of the lift, a group action on the fiber of a covering, the functor F: Cov(X) ⟶ G-Set: p ↦ p⁻¹(x) is an equivalence of categories.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Working with homeomorphisms makes the mapping class group of a ball trivial by coning

**Remember:** The mapping class group of the closed n-ball D<sup>n</sup> is the group of boundary-fixing homeomorphisms of D<sup>n</sup> modulo isotopy through such maps.

*True by definition.* MSC 57N37 (Isotopy and pseudo-isotopy), 57K20, 57S05. arXiv math.GT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The mapping class group of the closed n-dimensional ball D<sup>n</sup> is the group of homeomorphisms of D<sup>n</sup> that fix every boundary point, modulo isotopy, which is a continuous path of such homeomorphisms. The maps need only be continuous with a continuous inverse; the smooth version of the definition uses diffeomorphisms instead.

**Problem.** The mapping class group of D<sup>n</sup> is trivial for every n. Each homeomorphism of the ball that fixes the boundary pointwise is isotopic to the identity through homeomorphisms that fix the boundary (the Alexander trick).

**How the definition helps.** For such a homeomorphism f, set J<sub>t</sub>(x) = t·f(x/t) when \|x\| &lt; t and J<sub>t</sub>(x) = x otherwise. This is a path of homeomorphisms that fix the boundary, from the identity at t = 0 to f at t = 1, and only its continuity needs a check. When f is smooth each J<sub>t</sub> is smooth, but the derivatives of J<sub>t</sub> near the centre do not settle down as t → 0, so the path is not a smooth isotopy and the proof does not work for diffeomorphisms. There the work stays: the smooth statement is a theorem of Smale for the disk and is false in some higher dimensions, for example for the 6-dimensional ball, because of exotic spheres (our own remark).

**Wikipedia:** [Alexander's trick](https://en.wikipedia.org/wiki/Alexander%27s_trick). It says: “Base case: every homeomorphism which fixes the boundary is isotopic to the identity relative to the boundary.”

**Sources:**

- [J. W. Alexander, On the deformation of an n-cell, Proceedings of the National Academy of Sciences 9 (1923), 406–407](https://doi.org/10.1073/pnas.9.12.406)

### Locally flat spheres make the Schoenflies theorem true in every dimension

**Remember:** An embedded (n − 1)-sphere in Sⁿ is locally flat when some chart near each point turns it into a flat coordinate hyperplane.

*Rules out counterexamples.* MSC 57N45 (Flatness and tameness of topological manifolds), 57N50. arXiv math.GT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An embedded (n − 1)-sphere in Sⁿ is locally flat if, near each of its points, some chart of Sⁿ makes it a flat coordinate hyperplane.

**Problem.** Every locally flat (n − 1)-sphere in the n-sphere bounds a ball on each side (the generalized Schoenflies theorem).

**How the definition helps.** Local flatness gives the sphere a two-sided collar, and Brown’s proof of the generalized Schoenflies theorem builds a ball on each side from that collar (our own). Local flatness excludes Alexander’s horned sphere, whose wild points have no flat chart and whose exterior is not simply connected.

**Wikipedia:** [Schoenflies problem](https://en.wikipedia.org/wiki/Schoenflies_problem), [Alexander horned sphere](https://en.wikipedia.org/wiki/Alexander_horned_sphere), [Knot (mathematics)](https://en.wikipedia.org/wiki/Knot_%28mathematics%29). It says: “At these Cantor points, the sphere is "wild". This set of wild points is the reason the Schoenflies theorem fails in three dimensions.”

**Sources:**

- [M. Brown, A proof of the generalized Schoenflies theorem, Bull. AMS 66 (1960) 74–76](https://doi.org/10.1090/S0002-9904-1960-10400-4)
- [B. Mazur, On embeddings of spheres, Bull. AMS 65 (1959) 59–65](https://doi.org/10.1090/S0002-9904-1959-10274-3)
- [J. W. Alexander, An example of a simply connected surface bounding a region which is not simply connected, PNAS 10 (1924) 8–10](https://doi.org/10.1073/pnas.10.1.8)

### A closed connected n-manifold is orientable exactly when its top integral homology group is ℤ

**Remember:** An orientation of an n-manifold M is a locally constant choice of generator in Hₙ(M, M ∖ x; ℤ), and a fundamental class \[M\] restricts to a generator at every x.

*True by definition.* MSC 57N65 (Algebraic topology of manifolds), 55M05, 55N10. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An n-manifold M is a Hausdorff space in which each point has a neighbourhood homeomorphic to ℝⁿ. It is closed if it is compact. For a point x, the local homology group Hₙ(M, M ∖ x; ℤ) is the homology of the chains of M modulo the chains that miss x, and it is ℤ. A local orientation at x is one of its two generators. An orientation of M is a locally constant choice of local orientations: near each point, they are all images of one class in Hₙ(M, M ∖ B; ℤ) for a small ball B. A fundamental class is a class \[M\] in Hₙ(M; ℤ) whose image in Hₙ(M, M ∖ x; ℤ) is a generator for every x.

**Problem.** Let M be a closed connected n-manifold. If M is orientable, then Hₙ(M; ℤ) ≅ ℤ, and each generator is a fundamental class. If M is not orientable, then Hₙ(M; ℤ) = 0. With coefficients ℤ/2 there is no sign to choose, and Hₙ(M; ℤ/2) ≅ ℤ/2 for every such M. For example ℝPⁿ is orientable exactly when n is odd, so Hₙ(ℝPⁿ; ℤ) = 0 for even n ≥ 2.

**How the definition helps.** The definition uses only homology near a point, so it needs no smooth structure and no triangulation. A fundamental class is by definition a class that restricts to a generator everywhere. The proof is a gluing lemma. For compact K in M, each locally constant choice of elements of Hₙ(M, M ∖ x; ℤ) for x in K comes from exactly one class in Hₙ(M, M ∖ K; ℤ). One proves it for a compact convex set in a chart, then for finite unions with the Mayer–Vietoris sequence, then for every compact K. Take K = M. On connected M such a choice is ± one integer m at every point. If m ≠ 0, dividing by m gives an orientation, so m = 0 when M is not orientable (our own account of Hatcher's proof).

**Wikipedia:** [Fundamental class](https://en.wikipedia.org/wiki/Fundamental_class). It says: “When M is a connected orientable closed manifold of dimension n, the top homology group is infinite cyclic: Hₙ(M;ℤ) ≅ ℤ, and an orientation is a choice of generator, a choice of isomorphism ℤ → Hₙ(M;ℤ). The generator is called the fundamental class.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Mod 2 orientations give Poincaré duality on every closed manifold

**Remember:** An R-orientation of an n-manifold M is a continuous choice of generator in the local homology group Hₙ(M, M ∖ x; R) at each point x.

*Rules out counterexamples.* MSC 57N65 (Algebraic topology of manifolds), 55N25, 55M05. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** An R-orientation of an n-manifold M is a continuous choice, at each point x, of a generator of the local homology group Hₙ(M, M ∖ x; R).

**Problem.** For a closed n-manifold M, the cohomology Hᵏ(M; ℤ/2) is isomorphic to the homology Hₙ₋ₖ(M; ℤ/2) for all k.

**How the definition helps.** With R = ℤ/2 each local homology group is ℤ/2, which has one generator, so every manifold has exactly one mod 2 orientation. Poincaré duality holds with coefficients in R for every closed R-oriented manifold, so it holds mod 2 on every closed manifold. For example, the real projective plane has zero top integral homology but nonzero integral H⁰ (our own example). With mod 2 coefficients both groups are ℤ/2.

**Wikipedia:** [Poincaré duality](https://en.wikipedia.org/wiki/Poincar%C3%A9_duality). It says: “Poincaré duality holds for any coefficient ring, so long as one has taken an orientation with respect to that coefficient ring; in particular, since every manifold has a unique orientation mod 2, Poincaré duality holds mod 2”

**Sources:**

- [Allen Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Orientations via local homology make orientability work for topological manifolds

**Remember:** An orientation of a boundaryless n-manifold M is a continuous section of its orientation double cover of generators of Hₙ(M, M ∖ p; ℤ).

*Makes the theorem clean to state or prove.* MSC 57N65 (Algebraic topology of manifolds), 55N25, 55M05. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A local orientation at a point p of an n-manifold M without boundary is a generator of Hₙ(M, M ∖ p; ℤ) ≅ ℤ. The orientation cover is the space of all local orientations, a two-sheeted cover of M. An orientation of M is a continuous section of this cover.

**Problem.** Every nonempty connected manifold M without boundary has an orientation cover, which is disconnected exactly when M is orientable. When M is not orientable, the orientation cover is connected and orientable.

**How the definition helps.** A section and its opposite split the cover into two sheets, and conversely each sheet of a disconnected cover is a section. The cover always orients itself, since each point upstairs is a chosen generator (our own observation).

**Wikipedia:** [Orientability](https://en.wikipedia.org/wiki/Orientability). It says: “If M is orientable, then M itself is one of these open sets, so O is the disjoint union of two copies of M. If M is non-orientable, however, then O is connected and orientable.”

**Sources:**

- [Allen Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### The signature of a closed oriented 4k-manifold that bounds a compact oriented manifold is zero

**Remember:** The signature σ(M) of a closed oriented 4k-manifold diagonalizes the cup form (a ⌣ b)\[M\] on H²ᵏ(M; ℝ) and subtracts the −1 entries from the +1 entries.

*True by definition.* MSC 57N65 (Algebraic topology of manifolds), 57R75, 55N45. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let M be a closed oriented manifold of dimension 4k: compact, without boundary, with a chosen orientation. The orientation gives a fundamental class \[M\] in H₄ₖ(M; ℝ). The cup product gives a bilinear form on H²ᵏ(M; ℝ): the pair (a, b) goes to the value of a ⌣ b on \[M\]. The form is symmetric, because classes of even degree commute. It is nondegenerate by Poincaré duality. In a suitable basis its matrix is diagonal with r entries 1 and s entries −1. The signature is σ(M) = r − s.

**Problem.** If M is the boundary of a compact oriented (4k + 1)-manifold W, then σ(M) = 0. For ℂP², H²(ℂP²; ℝ) = ℝ and the form is (1) or (−1), so σ(ℂP²) = ±1. So ℂP² is not the boundary of a compact oriented 5-manifold.

**How the definition helps.** With this definition the theorem is linear algebra once duality for W is known. Let L be the image of the restriction H²ᵏ(W; ℝ) → H²ᵏ(M; ℝ). The form is 0 on L. For classes a and b on W, the value of a ⌣ b on \[M\] is its value on the image of \[M\] in the homology of W, and that image is 0 because \[M\] is the boundary of the fundamental class of W. Lefschetz duality for W and the long exact sequence of the pair (W, M) show that L has half the dimension of H²ᵏ(M; ℝ). A nondegenerate symmetric form that is 0 on a subspace of half the dimension has r = s (our own account of the proof). The work is the two duality theorems. Applied to M and N with reversed orientation, this shows that σ is an invariant of oriented cobordism, as Thom proved.

**Wikipedia:** [Signature (topology)](https://en.wikipedia.org/wiki/Signature_%28topology%29). It says: “If M is an oriented boundary, then σ(M)=0. René Thom (1954) showed that the signature of a manifold is a cobordism invariant, and in particular is given by some linear combination of its Pontryagin numbers.”

**Sources:**

- [R. Thom, Quelques propriétés globales des variétés différentiables, Commentarii Mathematici Helvetici 28 (1954) 17–86](https://doi.org/10.1007/BF02566923)
- [J. W. Milnor and J. D. Stasheff, Characteristic Classes, Annals of Mathematics Studies 76, Princeton University Press, 1974](https://doi.org/10.1515/9781400881826)

### A map out of a CW complex is continuous exactly when it is continuous on each closed cell

**Remember:** A CW complex builds skeletons Xⁿ from discrete X⁰ by gluing discs Dⁿ along Sⁿ⁻¹ → Xⁿ⁻¹, where a set is closed when its intersection with every closed cell is closed.

*True by definition.* MSC 57Q05 (General topology of complexes), 54B17. arXiv math.AT, math.GN. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A CW complex is a space X built in steps. Start with a discrete set X⁰, the 0-cells. Get the n-skeleton Xⁿ from Xⁿ⁻¹ by gluing copies of the closed disc Dⁿ along maps Sⁿ⁻¹ → Xⁿ⁻¹ of their boundary spheres. Each disc gives a map Φ : Dⁿ → X, its characteristic map, and the image of Φ is a closed cell. The space X is the union of the Xⁿ with the weak topology: a subset is closed exactly when it meets each closed cell in a closed set.

**Problem.** Let X be a CW complex and Y any space. A function f : X → Y is continuous exactly when its restriction to each closed cell is continuous, that is, when f ∘ Φ is continuous for every characteristic map Φ. The same holds for a function X × \[0, 1\] → Y and the maps Φ × id. So one can build maps and homotopies one cell at a time.

**How the definition helps.** The weak topology is the statement. If C is closed in Y, then f⁻¹(C) meets each closed cell in a closed set, so f⁻¹(C) is closed (our own account). The work is elsewhere. One must find cells in the spaces of interest. For homotopies one must show that X × \[0, 1\] has the matching weak topology; this holds because \[0, 1\] is compact and Hausdorff (our own). The Hawaiian earring shows what the weak topology excludes. It is the union of the circles in the plane with centre (1/n, 0) and radius 1/n, for n = 1, 2, …. Give the same set the weak topology of these circles; this is the wedge of the circles. The identity map from the Hawaiian earring to the wedge is continuous on each circle. It is not continuous, because the Hawaiian earring is compact and the wedge is not (our own).

**Wikipedia:** [CW complex](https://en.wikipedia.org/wiki/CW_complex). It says: “(weak topology) A subset of X is closed if and only if it meets each closed cell in a closed set.”

**Sources:**

- [J. H. C. Whitehead, Combinatorial homotopy. I, Bulletin of the American Mathematical Society 55 (1949), 213–245](https://doi.org/10.1090/S0002-9904-1949-09175-9)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Simple homotopy type separates lens spaces that ordinary homotopy cannot

**Remember:** The lens space L(p; q) quotients S³ ⊂ ℂ² by (z, w) ↦ (ζz, ζ<sup>q</sup> w) for ζ = exp(2πi/p), while simple homotopy equivalences compose elementary cell expansions and collapses.

*Makes the theorem clean to state or prove.* MSC 57Q10 (Simple homotopy type, Whitehead torsion, Reidemeister-Franz torsion, etc.), 57K31. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For coprime integers p ≥ 2 and q, the lens space L(p;q) is the unit sphere in ℂ² modulo the powers of one rotation. The rotation is (z,w) ↦ (ζz, ζ<sup>q</sup> w), where ζ = exp(2πi/p). A simple homotopy equivalence is a homotopy equivalence built from elementary expansions and collapses of cells.

**Problem.** L(p;q₁) and L(p;q₂) are homotopy equivalent when q₁q₂ is ± a square mod p, but homeomorphic only when q₁ is ±q₂ or ±q₂⁻¹ mod p. For example (our own), L(7;1) and L(7;2) are homotopy equivalent but not homeomorphic.

**How the definition helps.** Homotopy type sees only whether q₁q₂ is ± a square mod p. Reidemeister torsion, an invariant of simple homotopy type computed from the cells, sees q up to sign and inverse, which gives the stricter congruences. In our own example, 2 ≡ 3² mod 7, but 2 is neither 1 nor −1 mod 7.

**Wikipedia:** [Lens space](https://en.wikipedia.org/wiki/Lens_space). It says: “The homeomorphism classification is more subtle, and is given by Reidemeister torsion.”

**Sources:**

- [Kurt Reidemeister, Homotopieringe und Linsenräume, Abhandlungen aus dem Mathematischen Seminar der Universität Hamburg 11 (1935) 102–109](https://doi.org/10.1007/BF02940717)

### Whitehead torsion extends the h-cobordism theorem to every fundamental group

**Remember:** A smooth h-cobordism W with boundary M ⊔ N has homotopy-equivalence inclusions; Whitehead torsion τ(W, M) = 0 exactly when M → W decomposes into elementary expansions and collapses.

*Makes the theorem clean to state or prove.* MSC 57Q10 (Simple homotopy type, Whitehead torsion, Reidemeister-Franz torsion, etc.), 57R80. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A smooth h-cobordism is a compact smooth manifold W with boundary M ⊔ N such that both boundary inclusions are homotopy equivalences. Its Whitehead torsion τ(W,M) vanishes exactly when M → W is a simple homotopy equivalence, one built from elementary expansions and collapses.

**Problem.** A connected smooth h-cobordism W of dimension at least six is diffeomorphic to M × \[0,1\] relative to M exactly when τ(W,M) vanishes.

**How the definition helps.** The smooth s-cobordism theorem, in dimension at least six, turns vanishing torsion into a product structure relative to M, for any fundamental group. Conversely, M × \[0,1\] collapses onto M, so its torsion is zero.

**Wikipedia:** [h-cobordism](https://en.wikipedia.org/wiki/h-cobordism), [Whitehead torsion](https://en.wikipedia.org/wiki/Whitehead_torsion). It says: “If the assumption that M and N are simply connected is dropped, h-cobordisms need not be cylinders; the obstruction is exactly the Whitehead torsion τ (W, M) of the inclusion M ↪︎ W.”

**Sources:**

- [J. H. C. Whitehead, Simple homotopy types, American Journal of Mathematics 72 (1950) 1–57](https://doi.org/10.2307/2372133)
- [Barry Mazur, Differential topology from the point of view of simple homotopy theory, Publications Mathématiques de l'IHÉS 15 (1963) 5–93](https://doi.org/10.1007/BF02684277)

### Asking vertex links to be spheres separates PL manifolds from triangulated ones

**Remember:** A vertex link collects simplices missing the vertex inside simplices containing it, and a combinatorial n-manifold requires every link to be a PL (n−1)-sphere.

*Rules out counterexamples.* MSC 57Q15 (Triangulating manifolds), 57Q25. arXiv math.GT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The link of a vertex in a simplicial complex consists of the simplices that miss the vertex but lie in a simplex containing it. A combinatorial n-manifold is a simplicial complex in which every vertex link is a PL (piecewise linear) (n−1)-sphere. A triangulated manifold asks only that the whole space be a topological manifold.

**Problem.** The vertex-link condition survives subdivision. Two PL homeomorphic finite closed combinatorial n-manifolds are related by finitely many Pachner moves, which swap two complementary parts of the boundary of an (n+1)-simplex.

**How the definition helps.** The vertex-link condition is local and survives subdivision, so PL manifolds become finite combinatorial objects for Pachner’s moves. It excludes the double suspension of the Poincaré sphere, a topological sphere by the theorem of Edwards and Cannon (our own detail). There the link of a suspension vertex is the single suspension of the Poincaré sphere, which is not a sphere.

**Wikipedia:** [Triangulation (topology)](https://en.wikipedia.org/wiki/Triangulation_%28topology%29), [Hauptvermutung](https://en.wikipedia.org/wiki/Hauptvermutung). It says: “Choosing a triangulation t: \|𝒮\| → S²X obtained via the suspension operation on triangulations the resulting simplicial complex is not a PL-manifold, because there is a vertex v such that link(v) is not a n−1 sphere.”

**Sources:**

- [Robert D. Edwards, Suspensions of homology spheres, arXiv:math/0610573 (2006)](https://arxiv.org/abs/math/0610573)

### Acyclic matchings make the discrete Morse complex well defined

**Remember:** An acyclic matching on a CW complex disjointly pairs cells with cofaces one dimension up covering open cells homeomorphically, so reversed matched face arrows form no directed cycle.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57Q70 (Discrete Morse theory and related ideas in manifold topology), 55U05. arXiv math.AT, math.CO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A matching on a CW complex is a set of disjoint pairs, each a cell and a coface one dimension up. The coface’s attaching map must cover the open lower cell homeomorphically, and unmatched cells are called critical. The matching is acyclic if the graph of arrows from cells to their codimension-one faces, with matched arrows reversed, has no directed cycle.

**Problem.** A finite CW complex X with an acyclic matching with n critical cells is homotopy equivalent to a CW complex with n cells. The Morse complex, built on the critical cells, has the same integer homology as X.

**How the definition helps.** Each matched pair can be collapsed away, because the coface covers the lower cell homeomorphically. Acyclicity gives an order in which to cancel all pairs, leaving only the critical cells. The discrete Morse theorem makes this a homotopy equivalence, and its boundary formula sums over gradient paths, which acyclicity keeps finite (our own explanation).

**nLab:** [discrete Morse theory](https://ncatlab.org/nlab/show/discrete+Morse+theory). It says: “The first axiom of the partial matching guarantees that one only divides by ±1, while the second axiom guarantees that no such path can go "backwards" from c′ up to c.”

**Sources:**

- [Robin Forman, Morse theory for cell complexes, Advances in Mathematics 134 (1998) 90–145](https://doi.org/10.1006/aima.1997.1650)

### A spin structure is a lift through the homotopy fiber of w₂

**Remember:** For f : X → BSO classifying the tangent bundle of an oriented smooth manifold X and w₂ : BSO → K(ℤ/2, 2), a spin structure is a null-homotopy of w₂ ∘ f.

*True by definition. Confidence: medium.* MSC 57R15 (Specialized structures on manifolds (spin manifolds, framed manifolds, etc.)), 55R40, 55R15. arXiv math.DG, math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let f: X → BSO classify the tangent bundle of an oriented smooth manifold X, and view w₂ as a map BSO → K(ℤ/2, 2). Here K(ℤ/2, 2) is the space whose homotopy classes of maps from X are the classes in H²(X; ℤ/2). A spin structure on X is a null-homotopy of w₂ ∘ f, a homotopy from w₂ ∘ f to a constant map.

**Problem.** An oriented smooth manifold X admits a spin structure exactly when w₂(TX) = 0. When spin structures exist, H¹(X; ℤ/2) acts freely and transitively on their isomorphism classes.

**How the definition helps.** A map to K(ℤ/2,2) is null-homotopic exactly when the class it represents, here w₂(TX), vanishes. Two null-homotopies differ by a map to the loop space K(ℤ/2,1), a class in H¹(X; ℤ/2), so H¹ acts freely and transitively on isomorphism classes (our own argument). A null-homotopy is the same as a lift of f to BSpin, the homotopy fiber of w₂.

**nLab:** [spin structure](https://ncatlab.org/nlab/show/spin+structure). It says: “By construction (the universal property of the homotopy fiber) this is the obstruction to the existence of a lift”

**Sources:**

- [John Milnor, Spin structures on manifolds, L'Enseignement Mathématique 9 (1963) 198–203](https://doi.org/10.5169/seals-38784)
- [Michael K. Murray, Michael A. Singer, Gerbes, Clifford modules and the index theorem, 2003, arXiv:math/0302096](https://arxiv.org/abs/math/0302096)

### Requiring an open manifold lets almost symplectic forms become symplectic

**Remember:** An open manifold has no boundaryless compact component; the h-principle holds when formal solutions with free-variable derivatives deform to true solutions.

*Rules out counterexamples.* MSC 57R17 (Symplectic and contact topology in high or arbitrary dimension), 53D35, 58A20. arXiv math.SG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An open manifold is one with no compact component without boundary. A condition on derivatives satisfies the h-principle if every formal solution, with derivatives replaced by free variables, deforms to a true solution.

**Problem.** On an open manifold, every nondegenerate 2-form deforms through nondegenerate 2-forms to an exact symplectic form dλ. On closed manifolds this fails: the sphere S⁶ carries a nondegenerate 2-form but no symplectic form.

**How the definition helps.** Gromov's theorem says that on an open manifold every open condition on derivatives that diffeomorphisms preserve satisfies the h-principle. Nondegeneracy of dλ is such a condition on first derivatives of λ, with nondegenerate 2-forms as formal solutions (our own). On a closed 2n-manifold a symplectic class has nonzero n-th power, which fails on S⁶ because its second cohomology vanishes (our own). S⁶ is still almost symplectic, since it has an almost complex structure, so openness removes a real counterexample (our own).

**nLab:** [h-principle](https://ncatlab.org/nlab/show/h-principle). It says: “if B is an open n-manifold, and if R is open as a subspace of X⁽ʳ⁾ and is Diff(B)-invariant, then R satisfies the h-principle”

**Wikipedia:** [Almost symplectic manifold](https://en.wikipedia.org/wiki/Almost_symplectic_manifold). It says: “An almost symplectic manifold is equivalent to an Sp-structure; requiring ω to be closed is an integrability condition.”

**Sources:**

- [M. Gromov, Stable mappings of foliations into manifolds, Math. USSR-Izv. 3 (1969), 671–694](https://doi.org/10.1070/im1969v003n04abeh000796)

### Fractional Euler characteristic decides the geometry of every 2-orbifold

**Remember:** A 2-orbifold's orbifold Euler characteristic is χ(X₀) − Σ(1 − 1/mᵢ) − Σ(1 − 1/nᵢ)/2 for order-mᵢ cone points and order-2nᵢ corner reflectors.

*Makes the theorem clean to state or prove.* MSC 57R18 (Topology and geometry of orbifolds), 57K20. arXiv math.GT, math.DG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A 2-orbifold is locally the plane modulo a finite group of rotations and reflections. Its underlying surface X₀ has cone points, from rotation groups of orders mᵢ, and corner reflectors, from dihedral groups of orders 2nᵢ. Its orbifold Euler characteristic is χ = χ(X₀) − Σ(1 − 1/nᵢ)/2 − Σ(1 − 1/mᵢ).

**Problem.** A compact connected 2-orbifold with orbifold Euler characteristic χ is hyperbolic when χ &lt; 0 and Euclidean when χ = 0. When χ &gt; 0 it is either spherical or bad, which means it has no manifold cover.

**How the definition helps.** Each singular point counts as a fraction, so χ multiplies by the degree under a finite orbifold cover. By Gauss–Bonnet χ has the sign of the curvature, so its sign decides the geometry. Orbifold uniformization supplies the structures, with bad orbifolds the only exceptions when χ &gt; 0 (our own explanation).

**Wikipedia:** [Orbifold](https://en.wikipedia.org/wiki/Orbifold), [Euler characteristic](https://en.wikipedia.org/wiki/Euler_characteristic). It says: “A 2-dimensional compact connected orbifold has a hyperbolic structure if its Euler characteristic is less than 0, a Euclidean structure if it is 0, and if its Euler characteristic is positive it is either bad or has an elliptic structure”

**Sources:**

- [William P. Thurston, The Geometry and Topology of Three-Manifolds, Princeton lecture notes, 1978–1981, chapter 13](https://library.slmath.org/books/gt3m/)

### Orbifolds as groupoids keep the finite symmetry groups of points

**Remember:** An orbifold is a proper étale Lie groupoid up to Morita equivalence: source and target are local diffeomorphisms, and arrows over compact object-pairs are compact.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57R18 (Topology and geometry of orbifolds), 58H05. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** An orbifold is a proper étale Lie groupoid up to Morita equivalence, which relates two groupoids that present the same orbit space and symmetry groups. Proper means the map from arrows to pairs of objects has compact preimages of compact sets, and étale means source and target are local diffeomorphisms. So each point keeps its finite group of symmetries, the arrows from the point to itself.

**Problem.** The inertia orbifold of X, whose objects are the automorphisms in X, is the mapping stack, the groupoid of maps, from Bℤ to X. Here Bℤ is the groupoid with one object and automorphism group ℤ.

**How the definition helps.** A map from Bℤ to X picks an object and one of its automorphisms, and maps between such choices act by conjugation, giving the inertia groupoid (our own calculation). The groupoid keeps these automorphisms, while the quotient space alone has lost them (our own). The Moerdijk–Pronk theorem makes maps of orbifolds well defined by inverting Morita equivalences.

**nLab:** [orbifold](https://ncatlab.org/nlab/show/orbifold). It says: “It has been noticed that the topological invariants of the underlying topological space of an orbifold as a topological space with an orbifold structure are not appropriate, but have to be corrected”

**Sources:**

- [Ieke Moerdijk, Orbifolds as Groupoids: an Introduction, Contemp. Math. 310 (2002) 205–222, arXiv:math/0203100](https://arxiv.org/abs/math/0203100)
- [Ieke Moerdijk, Dorette Pronk, Orbifolds, sheaves and groupoids, K-theory 12 (1997) 3–21](https://doi.org/10.1023/A:1007767628271)

### A characteristic class of positive degree is zero on every trivial vector bundle

**Remember:** A characteristic class assigns each locally fibre-linear rank-k real vector bundle E → X a class c(E) ∈ Hʲ(X; A) invariant under isomorphism and natural under pullback.

*True by definition. Confidence: medium.* MSC 57R20 (Characteristic classes and numbers in differential topology), 55R40, 55R25. arXiv math.AT, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A real vector bundle of rank k over a space X is a map π : E → X with a k-dimensional real vector space structure on each fibre π⁻¹(x). Every point must have a neighbourhood U and a homeomorphism from π⁻¹(U) to U × ℝᵏ that is linear on each fibre. The bundle is trivial if it is isomorphic to X × ℝᵏ. A map f : Y → X gives the pullback bundle f<sup>\*</sup>E over Y, whose fibre over y is the fibre of E over f(y). A characteristic class c of degree j gives each vector bundle E over each space X a class c(E) in Hʲ(X; A), for a fixed coefficient group A. Isomorphic bundles get the same class, and c(f<sup>\*</sup>E) = f<sup>\*</sup>c(E) for every map f.

**Problem.** Every characteristic class of positive degree is zero on every trivial bundle. So a bundle with a nonzero class of positive degree is not trivial. For example, the first Stiefel–Whitney class of the tautological line bundle over ℝPⁿ, whose fibre over a line is that line, is the nonzero element of H¹(ℝPⁿ; ℤ/2) for n ≥ 1. For n = 1 it is the open Möbius band.

**How the definition helps.** The rule for pullbacks is the whole proof. The trivial bundle X × ℝᵏ is the pullback of the bundle ℝᵏ over a point along the map from X to the point. So its class is the pullback of a class of the point, and the cohomology of a point is zero in positive degrees (our own account). The work is to build a characteristic class that is not zero. The Stiefel–Whitney classes come from the cohomology of the Grassmannian of k-dimensional subspaces of ℝ<sup>∞</sup>, because every bundle of rank k over a paracompact space is pulled back from it. The quote speaks of principal bundles, such as the bundle of frames of E.

**Wikipedia:** [Characteristic class](https://en.wikipedia.org/wiki/Characteristic_class), [Vector bundle](https://en.wikipedia.org/wiki/Vector_bundle). It says: “In other words, a characteristic class associates to each principal G-bundle P → X in b<sub>G</sub>(X) an element c(P) in H\*(X) such that, if f : Y → X is a continuous map, then c(f\*P) = f\*c(P).”

**Sources:**

- [J. W. Milnor and J. D. Stasheff, Characteristic Classes, Annals of Mathematics Studies 76, Princeton University Press, 1974](https://doi.org/10.1515/9781400881826)

### By the splitting principle, an identity between Chern classes holds for all bundles if it holds for sums of line bundles

**Remember:** The splitting principle pulls a rank-n complex bundle E → X back along p : Y → X injective on integral cohomology so p<sup>\*E</sup> = ⊕ L<sub>i</sub> and c(p<sup>\*E</sup>) = ∏(1 + c₁(L<sub>i</sub>)).

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 55R40. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A complex vector bundle E over a paracompact space X has Chern classes c<sub>i</sub>(E) in H<sup>2i</sup>(X; ℤ). They commute with pullback, c₀(E) = 1, c<sub>i</sub>(E) = 0 when i is larger than the rank of E, and the total class c = 1 + c₁ + c₂ + … satisfies c(E ⊕ F) = c(E) ⌣ c(F). A line bundle is a bundle of rank 1. The splitting principle says: for E of rank n there are a space Y and a map p : Y → X such that p<sup>\*</sup> is injective on integral cohomology and p<sup>\*</sup>E is a direct sum of line bundles L₁ ⊕ … ⊕ Lₙ. So c(p<sup>\*</sup>E) is the product of the factors 1 + x<sub>i</sub>, with x<sub>i</sub> = c₁(L<sub>i</sub>).

**Problem.** Suppose that both sides of an identity between Chern classes commute with pullback, and that the identity holds for all direct sums of line bundles. Then it holds for all complex vector bundles over paracompact spaces. For example, for E of rank n and a line bundle L, c₁(E ⊗ L) = c₁(E) + n·c₁(L).

**How the definition helps.** The two properties of p make the reduction formal. Pull both sides of the identity back along p. They become the two sides for p<sup>\*</sup>E, a sum of line bundles, so they are equal in the cohomology of Y. Since p<sup>\*</sup> is injective, they are equal on X. For the example, (L₁ ⊕ … ⊕ Lₙ) ⊗ L is the sum of the bundles L<sub>i</sub> ⊗ L, and c₁(L<sub>i</sub> ⊗ L) = x<sub>i</sub> + c₁(L). By the sum formula, the first Chern class of the sum is x₁ + … + xₙ + n·c₁(L) (our own example). The work is the construction of Y. Take the bundle P(E) of lines in the fibres of E. Over it, the pullback of E has a tautological line subbundle, and the Leray–Hirsch theorem shows that the pullback is injective on cohomology. Repeat with the quotient bundle.

**Wikipedia:** [Splitting principle](https://en.wikipedia.org/wiki/Splitting_principle). It says: “There exists a space Y = Fl(E), called the flag bundle associated to E, and a map p : Y → X such that the induced cohomology homomorphism p\*: H\*(X) → H\*(Y) is injective, and the pullback bundle p\*ξ : p\*E → Y breaks up as a direct sum of line bundles: p\*(E) = L₁ ⊕ L₂ ⊕ ⋯ ⊕ Lₙ.”

**Sources:**

- [R. Bott and L. W. Tu, Differential Forms in Algebraic Topology, Graduate Texts in Mathematics, Springer, 1982](https://doi.org/10.1007/978-1-4757-3951-0)
- [A. Hatcher, Vector Bundles and K-Theory, book in progress](https://pi.math.cornell.edu/~hatcher/VBKT/VBpage.html)

### Chern–Weil forms make the Chern character multiplicative on tensor products

**Remember:** The de Rham Chern character of a smooth complex vector bundle with connection curvature F is the class of tr(exp(iF/2π)).

*True by definition. Confidence: medium.* MSC 57R20 (Characteristic classes and numbers in differential topology), 53C05. arXiv math.DG, math.AT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a smooth complex vector bundle E with a connection of curvature F, its de Rham Chern character is the class of tr(exp(iF/2π)). The exponential turns a sum of commuting terms into a product.

**Problem.** For smooth complex vector bundles E and E′, the Chern character of E ⊗ E′ is the product of their Chern characters.

**How the definition helps.** The curvature of E ⊗ E′ is F ⊗ 1 + 1 ⊗ F′, a sum of commuting terms, so its exponential is the tensor product of the two exponentials (our own calculation). The trace of a tensor product is the product of the traces, and this passes to de Rham classes.

**nLab:** [Chern character](https://ncatlab.org/nlab/show/Chern+character). It says: “and it is multiplicative under the tensor product of vector bundles”

**Sources:** none listed.

### Complexification expresses Pontryagin classes of complex bundles through Chern classes

**Remember:** The k-th Pontryagin class of a real vector bundle F is pₖ(F) = (−1)ᵏc₂ₖ(F ⊗ ℂ), where F ⊗ ℂ complexifies each fiber.

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 55R40. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Pontryagin class pₖ(F) of a real vector bundle F is (−1)ᵏc₂ₖ(F ⊗ ℂ), where F ⊗ ℂ extends each fiber to complex scalars.

**Problem.** For a complex vector bundle E, the Pontryagin classes of the underlying real bundle satisfy 1 − p₁ + p₂ − ⋯ = c(E)c(Ē). Here Ē is E with i acting as −i, and in particular p₁ = c₁² − 2c₂.

**How the definition helps.** When F is a complex bundle E viewed as real, F ⊗ ℂ splits as E ⊕ Ē. The Whitney product rule then gives c(F ⊗ ℂ) = c(E)c(Ē). Conjugation multiplies cᵢ by (−1)ⁱ, so the odd-degree terms cancel and the even terms give the alternating Pontryagin sum. In degree four this reads −p₁ = 2c₂ − c₁², so p₁ = c₁² − 2c₂.

**Wikipedia:** [Pontryagin class](https://en.wikipedia.org/wiki/Pontryagin_class). It says: “This follows from the fact that E⊗ℝℂ ≅ E⊕Ē, the Whitney sum formula, and properties of Chern classes of its complex conjugate bundle.”

**Sources:**

- [Milnor, J. W.; Stasheff, J. D. (1974). Characteristic Classes. Annals of Mathematics Studies 76. Princeton University Press.](https://doi.org/10.1515/9781400881826)

### Complexification makes Pontryagin classes stable under trivial summands

**Remember:** The Pontryagin class pₖ(E) of a real vector bundle E is (−1)ᵏc₂ₖ(E ⊗ ℂ), formed by extending each fiber to complex scalars.

*True by definition. Confidence: medium.* MSC 57R20 (Characteristic classes and numbers in differential topology), 55R40. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Pontryagin class pₖ(E) of a real vector bundle E is (−1)ᵏc₂ₖ(E ⊗ ℂ), where E ⊗ ℂ extends each fiber to complex scalars.

**Problem.** Adding a trivial real bundle does not change any integral Pontryagin class.

**How the definition helps.** A trivial real summand complexifies to a trivial complex summand, which has total Chern class 1. So the Whitney product rule for Chern classes, which holds over ℤ, leaves every c₂ₖ unchanged. In our own comparison, the Pontryagin product rule alone holds only up to elements of order two.

**Wikipedia:** [Pontryagin class](https://en.wikipedia.org/wiki/Pontryagin_class). It says: “The axiom set above also implies that Pontryagin classes are stable: adding a trivial real bundle does not change p(E).”

**Sources:**

- [Milnor, J. W.; Stasheff, J. D. (1974). Characteristic Classes. Annals of Mathematics Studies 76. Princeton University Press.](https://doi.org/10.1515/9781400881826)

### Complexification makes the top Pontryagin class the Euler class squared

**Remember:** For an oriented rank-2k real bundle E, Euler class e(E) pulls back along the zero section the relative Thom class generating each fiber's orientation, and pₖ(E) = (−1)ᵏc₂ₖ(E ⊗ ℂ).

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 55R40. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For an oriented real vector bundle E of rank 2k, the Euler class e(E) is the pullback of its Thom class along the zero section. The Thom class is the class on E, relative to the complement of the zero section, that restricts to the orientation generator on each fiber. The top Pontryagin class is pₖ(E) = (−1)ᵏc₂ₖ(E ⊗ ℂ), where E ⊗ ℂ extends each fiber to complex scalars.

**Problem.** For an oriented real vector bundle E of rank 2k, the square of the Euler class is the top Pontryagin class: e(E)² = pₖ(E).

**How the definition helps.** The top Chern class c₂ₖ(E ⊗ ℂ) is the Euler class of E ⊗ ℂ with its complex orientation. As a real bundle, E ⊗ ℂ is E ⊕ E, whose Euler class in the product orientation is e(E)². The complex orientation differs from the product one by (−1)ᵏ, which cancels the sign in pₖ.

**nLab:** [Euler class](https://ncatlab.org/nlab/show/Euler+class). It says: “For E a vector bundle of even rank rank(E) = 2k, the cup product of the Euler class with itself equals the kth Pontryagin class”

**Wikipedia:** [Euler class](https://en.wikipedia.org/wiki/Euler_class). It says: “The Euler class of E is given by the highest dimensional Chern class”

**Sources:**

- [Milnor, J. W.; Stasheff, J. D. (1974). Characteristic Classes. Annals of Mathematics Studies 76. Princeton University Press.](https://doi.org/10.1515/9781400881826)

### Curvature makes Chern classes of dual bundles alternate in sign

**Remember:** The jth real Chern class of a complex bundle E with curvature Ω is the tʲ coefficient of det(I + itΩ/2π), while the dual bundle E∗ of linear functionals has curvature −Ωᵀ.

*True by definition. Confidence: medium.* MSC 57R20 (Characteristic classes and numbers in differential topology), 53C05. arXiv math.DG, math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a connection with curvature Ω on a complex bundle E, the coefficient of tʲ in det(I + itΩ/2π) represents the jth real Chern class. The dual bundle E∗, whose fibers are the linear functionals on those of E, gets the dual connection, with curvature −Ωᵀ.

**Problem.** The ith real Chern class of the dual bundle is (−1)ⁱ times that of the original bundle.

**How the definition helps.** Transposing does not change a determinant, and negating Ω replaces t by −t. So the coefficient of tʲ changes by (−1)ʲ, and Chern–Weil theory passes this to real cohomology (our own calculation).

**Wikipedia:** [Chern class](https://en.wikipedia.org/wiki/Chern_class), [Chern–Weil homomorphism](https://en.wikipedia.org/wiki/Chern%E2%80%93Weil_homomorphism). It says: “For the dual bundle E\* of E, cᵢ(E\*) = (−1)ⁱcᵢ(E).”

**Sources:**

- [Milnor, J. W.; Stasheff, J. D. (1974). Characteristic Classes. Annals of Mathematics Studies 76. Princeton University Press.](https://doi.org/10.1515/9781400881826)

### Curvature makes positive-degree real Chern classes vanish for flat bundles

**Remember:** The jth real Chern class of a smooth complex bundle with connection curvature Ω is the tʲ coefficient of det(I + itΩ/2π), and a flat connection has Ω = 0 everywhere.

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 53C05. arXiv math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a smooth complex vector bundle whose connection has curvature Ω, the coefficient of tʲ in det(I + itΩ/2π) represents the jth real Chern class. A connection is flat if Ω vanishes everywhere.

**Problem.** Every positive-degree real Chern class of a bundle with a flat connection vanishes.

**How the definition helps.** If Ω = 0 the determinant is 1, so every positive-degree coefficient is zero. The work is in showing that these forms represent the real Chern classes for every connection. The argument says nothing about integral torsion classes.

**Wikipedia:** [Chern class](https://en.wikipedia.org/wiki/Chern_class). It says: “This is evinced by the fact that a trivial bundle always admits a flat connection.”

**Sources:**

- [Chern, S.-S. (1946). Characteristic classes of Hermitian manifolds. Annals of Mathematics 47(1), 85–121.](https://doi.org/10.2307/1969037)

### Defining Stiefel–Whitney numbers cohomologically makes them vanish on boundaries

**Remember:** A Stiefel–Whitney number of a closed smooth n-manifold evaluates a degree-n product of classes wᵢ(TM) on its mod 2 fundamental class.

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 57R75. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let M be a closed smooth n-manifold with mod 2 fundamental class \[M\]. A Stiefel–Whitney number of M evaluates on \[M\] a product, of total degree n, of Stiefel–Whitney classes of TM.

**Problem.** If M is the boundary of a compact smooth manifold W, then every Stiefel–Whitney number of M is zero.

**How the definition helps.** Along M, the tangent bundle of W is TM plus a trivial line, so the classes of TM are restrictions of classes of W (our own proof). The fundamental class of M bounds the relative fundamental class of W, so it maps to zero in W. Naturality of evaluation then gives zero.

**nLab:** [Stiefel-Whitney number](https://ncatlab.org/nlab/show/Stiefel-Whitney+number). It says: “All Stiefel-Whitney numbers of the boundary of a compact smooth manifold vanish.”

**Sources:**

- [John W. Milnor and James D. Stasheff, Characteristic Classes (1974)](https://press.princeton.edu/books/paperback/9780691081229/characteristic-classes)
- [René Thom, Quelques propriétés globales des variétés différentiables (1954), pp. 17–86 (the converse)](https://doi.org/10.1007/BF02566923)

### Defining the Euler class by the Thom class makes it multiplicative

**Remember:** The Euler class e(E) of an oriented rank-n real bundle pulls back along the zero section Z the Thom class in Hⁿ(E, E ∖ Z; ℤ) restricting to each fibre's orientation generator.

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 55R25. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let E be an oriented real bundle of rank n with zero section Z. Its Thom class is the class in Hⁿ(E, E ∖ Z; ℤ) that restricts to the orientation generator on each fibre. The Euler class e(E) is the pullback of the Thom class along the zero section.

**Problem.** For oriented real vector bundles E and F over the same base, e(E ⊕ F) = e(E) ⌣ e(F).

**How the definition helps.** The Thom class of E ⊕ F is the product of the Thom classes of E and F, because fibre orientations multiply. Pulling back along the zero section turns this product into e(E) ⌣ e(F) (our own proof). The work is in this product rule for Thom classes.

**nLab:** [Euler class](https://ncatlab.org/nlab/show/Euler+class). It says: “Euler class takes Whitney sum to cup product”

**Sources:**

- [John W. Milnor and James D. Stasheff, Characteristic Classes (1974), §9, Property 9.6](https://press.princeton.edu/books/paperback/9780691081229/characteristic-classes)

### Defining the top Chern class as the Euler class makes equality immediate

**Remember:** For a complex rank-n bundle E oriented by its complex structure as a real 2n-bundle, cₙ(E) is the Euler class pulled back from the Thom class.

*True by definition. Confidence: medium.* MSC 57R20 (Characteristic classes and numbers in differential topology), 55R40. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Give a complex rank-n bundle E the orientation of its complex structure, as a real bundle of rank 2n. Define cₙ(E) as the pullback of the Thom class along the zero section, which is the Euler class.

**Problem.** The top Chern class of a complex vector bundle equals the Euler class of the underlying oriented real bundle.

**How the definition helps.** The equality holds by construction. The work moves to building the lower Chern classes and proving the axioms, in particular the product rule for direct sums (our own comparison).

**Wikipedia:** [Chern class](https://en.wikipedia.org/wiki/Chern_class). It says: “Hence, one simply defines the top Chern class of the bundle to be its Euler class (the Euler class of the underlying real vector bundle) and handles lower Chern classes in an inductive fashion.”

**Sources:**

- [Milnor, J. W.; Stasheff, J. D. (1974). Characteristic Classes. Annals of Mathematics Studies 76. Princeton University Press.](https://doi.org/10.1515/9781400881826)

### The determinant line makes the first Stiefel–Whitney class detect orientability

**Remember:** For a real rank-n bundle E over a CW complex, w₁(E) in H¹(X; ℤ/2) classifies the determinant line ∧ⁿE, vanishing just when E is orientable.

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 55R25. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a real rank-n bundle E over a CW complex X, the determinant line is the top exterior power ∧ⁿE. The first Stiefel–Whitney class w₁(E) in H¹(X; ℤ/2) classifies this line bundle, so it is zero exactly when the line is trivial. An orientation of E is the same as an orientation of ∧ⁿE.

**Problem.** A real vector bundle E is orientable exactly when w₁(E) = 0.

**How the definition helps.** An orientation of E is the same as an orientation of ∧ⁿE, and a line bundle is orientable exactly when it is trivial. With a bundle metric, the positive unit vectors give a nowhere-zero section, and conversely a trivialization orients the line (our own argument). So E is orientable exactly when ∧ⁿE is trivial, that is, when w₁(E) = 0.

**Wikipedia:** [Orientation of a vector bundle](https://en.wikipedia.org/wiki/Orientation_of_a_vector_bundle), [Stiefel–Whitney class](https://en.wikipedia.org/wiki/Stiefel%E2%80%93Whitney_class). It says: “To give an orientation to a real vector bundle E of rank n is to give an orientation to the (real) determinant bundle det E = ∧ⁿE of E.”

**Sources:**

- [Milnor, J. W.; Stasheff, J. D. (1974). Characteristic Classes. Annals of Mathematics Studies 76. Princeton University Press.](https://doi.org/10.1515/9781400881826)

### The projective-bundle definition gives natural Chern classes that vanish above rank

**Remember:** On π: P(E) → X with tautological class −a for a rank-n complex bundle E, Chern classes cᵢ(E) uniquely solve aⁿ + ∑ᵢ₌₁ⁿ π\*(cᵢ(E))aⁿ⁻ⁱ = 0 and vanish for i &gt; n.

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 14C17. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let π: P(E) → X be the bundle of lines in the fibers of a complex bundle E of rank n &gt; 0. Let a be minus the first Chern class of its tautological line bundle. The Chern classes cᵢ(E) are the unique coefficients with aⁿ + ∑ᵢ₌₁ⁿ π\*(cᵢ(E))aⁿ⁻ⁱ = 0, and cᵢ(E) = 0 for i &gt; n.

**Problem.** For a complex vector bundle E of rank n, the classes cᵢ(E) vanish for i &gt; n. Pulling back the bundle along a map pulls back its Chern classes.

**How the definition helps.** There are only n coefficients, so the classes above the rank vanish. Under a pullback, the bundle of lines and its tautological line pull back too, so the relation pulls back (our own argument). Uniqueness, from Leray–Hirsch, then identifies the new coefficients.

**Wikipedia:** [Chern class](https://en.wikipedia.org/wiki/Chern_class). It says: “In particular, one may define the Chern classes of E in the sense of Grothendieck, denoted c₁(E), … cₙ(E) by expanding this way the class −aⁿ, with the relation:”

**Sources:**

- [Grothendieck, A. (1958). La théorie des classes de Chern. Bulletin de la Société Mathématique de France 86, 137–154.](https://doi.org/10.24033/bsmf.1501)

### The total Stiefel–Whitney class makes the Whitney sum rule multiplicative

**Remember:** The total Stiefel–Whitney class of a real vector bundle E is w(E) = 1 + w₁(E) + w₂(E) + ⋯, the sum of its mod 2 classes with w₀(E) = 1.

*Makes the theorem clean to state or prove.* MSC 57R20 (Characteristic classes and numbers in differential topology), 55R40. arXiv math.AT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The total Stiefel–Whitney class of a real vector bundle E is w(E) = 1 + w₁(E) + w₂(E) + ⋯. It is the sum of the mod 2 classes wᵢ(E), with w₀(E) = 1 put in front.

**Problem.** The total Stiefel–Whitney class is multiplicative: w(E ⊕ F) = w(E)w(F).

**How the definition helps.** The degree-k part of w(E)w(F) is the sum of wᵢ(E)wⱼ(F) over i + j = k, with w₀ = 1 supplying the end terms (our own explanation). The Whitney sum formula says this sum is wₖ(E ⊕ F).

**Wikipedia:** [Stiefel–Whitney class](https://en.wikipedia.org/wiki/Stiefel%E2%80%93Whitney_class). It says: “The w₀(E) class contains no information, because it is equal to 1 by definition. Its creation by Whitney was an act of creative notation, allowing the Whitney sum Formula w(E₁ ⊕ E₂) = w(E₁)w(E₂) to be true.”

**Sources:**

- [Milnor, J. W.; Stasheff, J. D. (1974). Characteristic Classes. Annals of Mathematics Studies 76. Princeton University Press.](https://doi.org/10.1515/9781400881826)

### The Whitney sum formula gives the tangent bundle of ℝPⁿ the class (1 + a)ⁿ⁺¹, so it can be trivial only when n + 1 is a power of 2

**Remember:** Stiefel–Whitney classes wᵢ(E) ∈ Hⁱ(X; ℤ/2) of real bundles obey w₀ = 1, wᵢ = 0 above rank, pullback naturality, w(E ⊕ F) = w(E) ⌣ w(F), and w₁ ≠ 0 on ℝP¹'s tautological line.

*True by definition. Confidence: medium.* MSC 57R20 (Characteristic classes and numbers in differential topology), 55R40, 57R25. arXiv math.AT, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A real vector bundle E over a space X is a family of real vector spaces, one over each point, that is locally a product. Its Stiefel–Whitney classes w<sub>i</sub>(E) lie in Hⁱ(X; ℤ/2), for i ≥ 0. On paracompact spaces four rules determine them. First, w₀(E) = 1, and w<sub>i</sub>(E) = 0 when i is larger than the rank of E. Second, w<sub>i</sub>(f<sup>\*</sup>E) = f<sup>\*</sup>w<sub>i</sub>(E) for the pullback along a map f. Third, the total class w = 1 + w₁ + w₂ + … satisfies the Whitney sum formula w(E ⊕ F) = w(E) ⌣ w(F). Fourth, w₁ of the tautological line bundle over ℝP¹, the open Möbius band, is not zero.

**Problem.** Let a be the nonzero element of H¹(ℝPⁿ; ℤ/2). The total Stiefel–Whitney class of the tangent bundle of ℝPⁿ is (1 + a)ⁿ⁺¹. So if the tangent bundle of ℝPⁿ is trivial, then n + 1 is a power of 2. For example, the total classes for ℝP² and ℝP⁴ are 1 + a + a² and 1 + a + a⁴, so their tangent bundles are not trivial.

**How the definition helps.** The sum formula turns one isomorphism of bundles into a product of classes. The tangent bundle T plus a trivial line bundle is isomorphic to the sum of n + 1 copies of the tautological line bundle L, because a tangent vector at a line ℓ is a linear map from ℓ to its orthogonal complement. The rules give w(L) = 1 + a and w = 1 for a trivial bundle, so w(T) = (1 + a)ⁿ⁺¹. In H<sup>\*</sup>(ℝPⁿ; ℤ/2), the polynomials in a modulo aⁿ⁺¹, this is 1 exactly when the binomial coefficients of n + 1, except the two at the ends, are all even. That holds exactly when n + 1 is a power of 2 (our own account). The work is the existence of the classes and the cohomology ring of ℝPⁿ. The converse fails: by a much deeper theorem, only ℝP¹, ℝP³ and ℝP⁷ have trivial tangent bundles.

**Wikipedia:** [Stiefel–Whitney class](https://en.wikipedia.org/wiki/Stiefel%E2%80%93Whitney_class). It says: “Whitney product formula: w(E⊕F) = w(E) ⌣ w(F), that is, the Whitney class of a direct sum is the cup product of the summands' classes.”

**Sources:**

- [J. W. Milnor and J. D. Stasheff, Characteristic Classes, Annals of Mathematics Studies 76, Princeton University Press, 1974](https://doi.org/10.1515/9781400881826)

### Thom-class Euler classes make self-intersection numbers equal normal Euler numbers

**Remember:** The Euler class e(E) of an oriented rank-n real bundle pulls back along the zero section Z the Thom class in Hⁿ(E, E ∖ Z; ℤ) giving each fibre's orientation generator.

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 55N45. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let E be an oriented real bundle of rank n with zero section Z. Its Thom class is the class in Hⁿ(E, E ∖ Z; ℤ) that restricts to the orientation generator on each fibre. The Euler class e(E) is the pullback of the Thom class along the zero section.

**Problem.** Let M be a closed oriented m-manifold smoothly embedded in a closed oriented 2m-manifold W. The self-intersection number of M equals the Euler class of its normal bundle, evaluated on \[M\].

**How the definition helps.** The self-intersection number is the Poincaré dual of M restricted to M and evaluated on \[M\]. In a tubular neighbourhood, which is a copy of the normal bundle, that dual is the Thom class of the normal bundle. Restricting to M pulls it back along the zero section, which gives the normal Euler class (our own proof).

**Wikipedia:** [Euler class](https://en.wikipedia.org/wiki/Euler_class). It says: “if Y is a compact submanifold, then the Euler class of the normal bundle of Y in X is naturally identified with the self-intersection of Y in X.”

**Sources:**

- [John W. Milnor and James D. Stasheff, Characteristic Classes (1974)](https://press.princeton.edu/books/paperback/9780691081229/characteristic-classes)

### Thom-class Euler classes vanish for bundles with nowhere-zero sections

**Remember:** The Euler class e(E) of an oriented real bundle pulls back along the zero section E₀ the Thom class u of (E, E ∖ E₀) restricting to each fibre's orientation generator.

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 55R25. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let E be an oriented real vector bundle over X, and let E₀ be its zero section. The Thom class u is the class of E relative to E ∖ E₀ that restricts to the orientation generator on each fibre. The Euler class e(E) is u pulled back to X along the zero section.

**Problem.** If an oriented real vector bundle has a section that is nowhere zero, its Euler class is zero.

**How the definition helps.** Scaling shows that every section is homotopic to the zero section, so every section pulls u back to e(E). A nowhere-zero section maps X into E ∖ E₀, where u restricts to zero by the exact sequence of the pair, so e(E) = 0 (our own proof).

**Wikipedia:** [Euler class](https://en.wikipedia.org/wiki/Euler_class). It says: “If E possesses a nowhere-zero section, then e(E) = 0.”

**Sources:**

- [John W. Milnor and James D. Stasheff, Characteristic Classes (1974), §9, Property 9.7](https://press.princeton.edu/books/paperback/9780691081229/characteristic-classes)

### Thom’s Steenrod-square definition bounds Stiefel–Whitney classes by rank

**Remember:** Thom defines the Stiefel–Whitney classes of a rank-n real bundle via wᵢ(E) = Φ⁻¹(Sqⁱ(u)), where Φ multiplies by the degree-n mod 2 Thom class u and Sqⁱ vanishes for i &gt; n.

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 55S10. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A real bundle E of rank n has a mod 2 Thom class u of degree n and a Thom isomorphism Φ, multiplication by u. Thom defines the Stiefel–Whitney classes by wᵢ(E) = Φ⁻¹(Sqⁱ(u)), where Sqⁱ is the ith Steenrod square. On a class of degree n, Sq⁰ is the identity, Sqⁿ is the cup square, and Sqⁱ is zero for i &gt; n.

**Problem.** For a real vector bundle E of rank n, wᵢ(E) = 0 for i &gt; n and w₀(E) = 1. The top class wₙ(E) is the mod 2 Euler class.

**How the definition helps.** The three facts about Steenrod squares on the degree-n class u give the three claims. Sqⁱ(u) = 0 for i &gt; n gives wᵢ = 0, and Sq⁰(u) = u gives w₀ = 1. Sqⁿ(u) = u ⌣ u, which Φ⁻¹ sends to the mod 2 Euler class, since the zero section pulls u back to that class (our own calculation).

**Wikipedia:** [Thom space](https://en.wikipedia.org/wiki/Thom_space), [Euler class](https://en.wikipedia.org/wiki/Euler_class). It says: “We can define the ith Stiefel–Whitney class wᵢ(p) of the vector bundle p: E → B by: wᵢ(p) = Φ⁻¹(Sqⁱ(Φ(1))) = Φ⁻¹(Sqⁱ(u)).”

**Sources:**

- [Thom, R. (1952). Espaces fibrés en sphères et carrés de Steenrod. Annales scientifiques de l'École normale supérieure 69, 109–182.](https://doi.org/10.24033/asens.998)

### Treating signature and L-genus as genera reduces Hirzebruch's theorem to projective spaces

**Remember:** A genus is a ring map out of the oriented cobordism ring Ω<sup>SO</sup>, and the L-genus uses power series x/tanh x to evaluate ⟨Lₙ(p₁, …, pₙ), \[M\]⟩ on M⁴ⁿ.

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 55N22, 58J20. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A genus is a ring homomorphism from the oriented cobordism ring Ω<sup>SO</sup> to a ring. The L-genus is the genus with characteristic power series x/tanh x, so its value on M⁴ⁿ is ⟨Lₙ(p₁, …, pₙ), \[M\]⟩ in the Pontryagin classes.

**Problem.** For a closed oriented smooth 4n-manifold M, the signature of its intersection form on H²ⁿ(M; ℚ) equals the L-genus ⟨Lₙ(p₁(M), …, pₙ(M)), \[M\]⟩. This is Hirzebruch's signature theorem.

**How the definition helps.** Signature and L-genus are both ring homomorphisms Ω<sup>SO</sup> ⊗ ℚ → ℚ, so they agree once they agree on generators. On ℂP²ⁱ both equal 1, because x²ⁱ has coefficient 1 in (x/tanh x)²ⁱ⁺¹ (our own). The work moves into Thom's theorem that Ω<sup>SO</sup> ⊗ ℚ is the polynomial ring on the classes of ℂP²ⁱ. It also moves into showing that the signature is a cobordism invariant and multiplicative.

**Wikipedia:** [Hirzebruch signature theorem](https://en.wikipedia.org/wiki/Hirzebruch_signature_theorem). It says: “it is enough to verify that σ(ℙ²ⁱ) = 1 = ⟨Lᵢ(p₁(ℙ²ⁱ), …, pₙ(ℙ²ⁱ)), \[ℙ²ⁱ\]⟩ for all i.”

**Sources:**

- [Friedrich Hirzebruch, Topological Methods in Algebraic Geometry, Classics in Mathematics, Springer (1995 reprint of the 3rd edition, first German edition 1956)](https://en.wikipedia.org/wiki/Hirzebruch_signature_theorem)

### Wu classes make integral lifts characteristic, giving intersection forms quadratic refinements

**Remember:** On a closed oriented 4k-manifold, Wu class ν₂ₖ obeys ν₂ₖ ∪ x = Sq²ᵏ(x) on H²ᵏ(M; ℤ/2), and a characteristic λ of a symmetric integer form obeys ⟨x, x⟩ ≡ ⟨x, λ⟩ mod 2.

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 55S10, 11E39. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** On a closed oriented manifold M of dimension 4k, the Wu class ν₂ₖ is the mod 2 class with Sq²ᵏ(x) = ν₂ₖ ∪ x for every x in H²ᵏ(M;ℤ/2). A characteristic element of a symmetric integer form is an element λ with ⟨x,x⟩ ≡ ⟨x,λ⟩ mod 2 for every x.

**Problem.** Let λ ∈ H²ᵏ(M;ℤ) reduce mod 2 to ν₂ₖ. Then q(x) = ½(∫ x∪x + ∫ x∪λ) is an integer for every x, and q(x + y) − q(x) − q(y) = ∫ x∪y.

**How the definition helps.** Sq²ᵏ on degree 2k is the cup square, so the Wu definition gives x∪x ≡ x∪λ mod 2 at once. So the factor ½ is legal, and the refinement identity is two lines of algebra. The work moves into choosing an integral lift of ν₂ₖ, an integral Wu structure, which Hopkins and Singer refine to differential cohomology.

**nLab:** [Wu class](https://ncatlab.org/nlab/show/Wu+class), [characteristic element of a bilinear form](https://ncatlab.org/nlab/show/characteristic+element+of+a+bilinear+form), [Quadratic Functions in Geometry, Topology, and M-Theory](https://ncatlab.org/nlab/show/Quadratic+Functions+in+Geometry%2C+Topology%2C+and+M-Theory). It says: “In other words this says that the lifts of Wu classes to integral cohomology (integral Wu structures) are characteristic elements of the intersection product on integral cohomology, inducing quadratic refinements.”

**Sources:**

- [Michael J. Hopkins and Isadore M. Singer, Quadratic functions in geometry, topology, and M-theory, J. Differential Geom. 70 (2005) 329–452](https://doi.org/10.4310/jdg/1143642908)

### Wu classes make tangent Stiefel–Whitney classes homotopy invariant

**Remember:** On a closed smooth n-manifold, the Wu class vₖ is the unique mod 2 degree-k class with vₖ ⌣ x = Sqᵏ(x) for every degree-(n−k) class x.

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 55S10. arXiv math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let M be a closed smooth n-manifold. Its Wu class vₖ is the unique mod 2 class of degree k with vₖ ⌣ x = Sqᵏ(x) for all x of degree n−k. Here Sqᵏ is the kth Steenrod square, a natural operation on mod 2 cohomology.

**Problem.** A homotopy equivalence between closed smooth manifolds pulls back the Stiefel–Whitney classes of one tangent bundle to those of the other.

**How the definition helps.** Since the definition uses only cup products and Steenrod squares, a homotopy equivalence carries Wu classes to Wu classes (our own argument). Wu's theorem gives the total tangent Stiefel–Whitney class as w = Sq(v), the total Steenrod square of the Wu classes. Steenrod squares commute with pullback, so w is invariant too.

**nLab:** [Wu class](https://ncatlab.org/nlab/show/Wu+class). It says: “is defined to be the class that "represents" Sqᵏ(−) under the cup product”

**Wikipedia:** [Thom space](https://en.wikipedia.org/wiki/Thom_space), [Stiefel–Whitney class](https://en.wikipedia.org/wiki/Stiefel%E2%80%93Whitney_class). It says: “since the Steenrod operations are invariant under homotopy equivalence, we conclude that the Stiefel–Whitney classes of a manifold are as well.”

**Sources:**

- [Thom, R. (1952). Espaces fibrés en sphères et carrés de Steenrod. Annales scientifiques de l'École normale supérieure 69, 109–182.](https://doi.org/10.24033/asens.998)

### Defining flows as ℝ-actions makes each time map a diffeomorphism

**Remember:** A global flow on a smooth manifold M is a smooth ℝ-action φ: ℝ × M → M satisfying φ₀ = id and φₛ ∘ φₜ = φₛ₊ₜ for all real s and t.

*True by definition.* MSC 57R25 (Vector fields, frame fields in differential topology), 37C10. arXiv math.DG, math.DS. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A global flow on a smooth manifold M is a smooth action of the additive group ℝ on M. It is a smooth map φ: ℝ × M → M, written φₜ(x) = φ(t, x). It satisfies φ₀ = id and φₛ ∘ φₜ = φₛ₊ₜ for all real s and t.

**Problem.** Each time map φₜ of a global flow is a diffeomorphism, with inverse φ₋ₜ.

**How the definition helps.** The action law gives φₜ ∘ φ₋ₜ = φ₀ = φ₋ₜ ∘ φₜ, and φ₀ is the identity. Both maps are smooth, being restrictions of φ (our own proof).

**nLab:** [flow of a vector field](https://ncatlab.org/nlab/show/flow+of+a+vector+field). It says: “This yields an action of the additive group (ℝ,+) of real numbers on the differentiable manifold X by diffeomorphisms”

**Sources:** none listed.

### Defining indices by the Thom class reduces Poincaré–Hopf to Euler class evaluation

**Remember:** On a closed oriented manifold, the index of an isolated zero p of a field v evaluates on \[B, ∂B\] the tangent Thom class pulled back by v to a small ball B.

*True by definition. Confidence: medium.* MSC 57R25 (Vector fields, frame fields in differential topology), 57R20, 55M25. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let v be a vector field on a closed oriented manifold M, and let B be a small ball around an isolated zero p. The field v pulls the tangent Thom class, a class relative to the nonzero vectors, back to a class on B relative to ∂B. The index of p is the value of this class on the fundamental class \[B, ∂B\].

**Problem.** For a vector field with isolated zeros on a closed oriented manifold, the indices sum to the Euler characteristic.

**How the definition helps.** The pulled-back Thom class lives on M relative to the complement of the zeros, so excision splits its value into the local indices (our own argument). Scaling v to zero shows that its absolute image is the Euler class. The tangent Euler class evaluates to χ(M) on \[M\].

**nLab:** [Euler class](https://ncatlab.org/nlab/show/Euler+class). It says: “The Euler class of the tangent bundle of a smooth manifold X, evaluated on its fundamental class, is its Euler characteristic χ\[X\].”

**Sources:**

- [John W. Milnor, Topology from the Differentiable Viewpoint, §§5–6](https://press.princeton.edu/books/paperback/9780691048338/topology-from-the-differentiable-viewpoint)
- [John W. Milnor and James D. Stasheff, Characteristic Classes (1974)](https://press.princeton.edu/books/paperback/9780691081229/characteristic-classes)

### Defining the bracket as a commutator makes related fields have related brackets

**Remember:** As derivations, vector fields have Lie bracket \[X, Y\] = XY − YX, and X, X′ are F-related when X(f ∘ F) = (X′f) ∘ F for all smooth f.

*True by definition. Confidence: medium.* MSC 57R25 (Vector fields, frame fields in differential topology), 17B66. arXiv math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** View a vector field as a derivation, an operator on smooth functions that obeys the product rule. The Lie bracket of X and Y is the commutator \[X, Y\] = XY − YX. Fields X on M and X′ on N are F-related when X(f ∘ F) = (X′f) ∘ F for every smooth f on N.

**Problem.** Let F: M → N be smooth. If X is F-related to X′ and Y is F-related to Y′, then \[X, Y\] is F-related to \[X′, Y′\].

**How the definition helps.** Intertwining passes through products of operators: XY(f ∘ F) = X((Y′f) ∘ F) = (X′Y′f) ∘ F. The same holds for YX, and subtracting gives the bracket identity (our own proof).

**nLab:** [Lie bracket of vector fields](https://ncatlab.org/nlab/show/Lie+bracket+of+vector+fields). It says: “Taking the commutator uv−vu of these derivations produces another derivation”

**Sources:** none listed.

### Defining the Lie derivative by flows makes zero derivative mean invariance

**Remember:** The Lie derivative of a tensor field T along a vector field X with flow φₜ is the t = 0 derivative of the pullback φₜ\*T.

*True by definition. Confidence: medium.* MSC 57R25 (Vector fields, frame fields in differential topology), 37C10. arXiv math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let X be a vector field with flow φₜ, and let T be a tensor field. The Lie derivative of T along X is the derivative at t = 0 of the pullback φₜ\*T. It is the rate at which T changes under the flow.

**Problem.** Let X be a complete vector field. If the Lie derivative of T along X is zero, then every flow map φₜ preserves T.

**How the definition helps.** By the flow law φₜ₊ₛ\*T = φₜ\*(φₛ\*T), the derivative of φₜ\*T at any time t is φₜ\* of the Lie derivative (our own proof). If the Lie derivative is zero, φₜ\*T is constant in t, so it equals φ₀\*T = T.

**Wikipedia:** [Lie derivative](https://en.wikipedia.org/wiki/Lie_derivative). It says: “The Lie derivative is the speed with which the tensor field changes under the space deformation caused by the flow.”

**Sources:** none listed.

### The outward-boundary condition is what makes Poincaré–Hopf hold on manifolds with boundary

**Remember:** On a compact manifold with boundary, an outward field points strictly out at the boundary, and an interior zero's index is the unit field's degree on a small sphere.

*Rules out counterexamples. Confidence: medium.* MSC 57R25 (Vector fields, frame fields in differential topology), 55M25. arXiv math.DG, math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A vector field on a compact manifold with boundary points outward if it points strictly out of the manifold at every boundary point. The index of an isolated interior zero is the degree of the field, scaled to unit length, on a small sphere around that zero.

**Problem.** Let v be a vector field with isolated zeros on a compact manifold M that points outward along the boundary. Then the indices of v sum to the Euler characteristic χ(M).

**How the definition helps.** The straight-line homotopy between two outward fields stays outward, so no zero crosses the boundary and the total index stays fixed. An outward Morse gradient has index sum χ(M) by Morse theory (our own argument). Without the condition the theorem fails: a constant field on a disk has no zeros, yet the disk has χ = 1 (our own example).

**Wikipedia:** [Poincaré–Hopf theorem](https://en.wikipedia.org/wiki/Poincar%C3%A9%E2%80%93Hopf_theorem). It says: “If M has a boundary, then we insist that v be pointing in the outward normal direction along the boundary and have no zeros on the boundary.”

**Sources:** none listed.

### Defining submersions as local projections gives local sections immediately

**Remember:** A submersion is a smooth map that is locally a coordinate projection (x₁, …, xₙ) ↦ (x₁, …, xₘ) in charts, matching surjective derivative everywhere.

*True by definition. Confidence: medium.* MSC 57R35 (Differentiable mappings in differential topology), 58A05. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A submersion f: X → Y is a smooth map that is locally a coordinate projection. Near each point, some charts make it (x₁, …, xₙ) ↦ (x₁, …, xₘ). By the rank theorem, this agrees with the usual definition, that the derivative is onto at every point.

**Problem.** A submersion f: X → Y has a local section through every point. For each x in X there is a smooth map s near f(x) with f ∘ s the identity and s(f(x)) = x.

**How the definition helps.** A projection has an obvious section that puts the discarded coordinates back as zero. In charts centred at x, set s(x₁, …, xₘ) = (x₁, …, xₘ, 0, …, 0) (our own proof). With the derivative definition, the work moves into the rank theorem, which builds projection charts from the inverse function theorem.

**nLab:** [submersion](https://ncatlab.org/nlab/show/submersion). It says: “In terms of coordinates, the map f is a submersion at a point p : X if and only if there exists a coordinate chart on X near p and a coordinate chart on Y near f(p) relative to which f is the projection f(x₁,…,xₙ) = (x₁,…,xₘ).”

**Sources:** none listed.

### Defining submersions as local projections gives local sections that detect smoothness

**Remember:** A submersion is a smooth map that suitable charts around each point turn into a coordinate projection, matching dp being onto everywhere.

*True by definition. Confidence: medium.* MSC 57R35 (Differentiable mappings in differential topology). arXiv math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A smooth map p is a submersion if, near each point, suitable charts turn it into a coordinate projection. The derivative definition, that dp is onto at each point, agrees with this by the submersion theorem.

**Problem.** Let p from M to N be a surjective submersion, and let h be a map from N to a smooth manifold. If h ∘ p is smooth, then h is smooth.

**How the definition helps.** A coordinate projection has a smooth section that fixes the forgotten coordinates, so p has a smooth local section s through each point x. Near p(x), h equals (h ∘ p) ∘ s, so h is smooth there (our own step). Surjectivity gives such a point x over every point of N. With the derivative definition, local sections come only after the submersion theorem (our own comparison).

**Wikipedia:** [Submersion (mathematics)](https://en.wikipedia.org/wiki/Submersion_%28mathematics%29). It says: “the map f in these local coordinates is the standard projection”

**Sources:** none listed.

### Defining submersions as local projections makes them stable under pullback

**Remember:** A submersion p: E → B is a smooth map that local charts turn into a coordinate projection U × V → U, equivalently having dp onto everywhere.

*True by definition. Confidence: medium.* MSC 57R35 (Differentiable mappings in differential topology), 58A05. arXiv math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A smooth map p: E → B is a submersion if charts near each point turn it into a projection U × V → U. The derivative definition, that dp is onto everywhere, agrees with this by the submersion theorem.

**Problem.** Let p: E → B be a submersion and f: A → B any smooth map. Then the fibre product of all pairs (a, e) with f(a) = p(e) is a smooth manifold, and its projection to A is a submersion.

**How the definition helps.** Over a projection chart U × V → U, the fibre product is locally f⁻¹(U) × V, a product of manifolds (our own proof). These local products give the fibre product its smooth structure. The projection to A forgets V, so it is again a projection.

**nLab:** [submersion](https://ncatlab.org/nlab/show/submersion). It says: “Moreover, submersions are stable under pullback.”

**Sources:** none listed.

### Diagonal transversality makes the fibre product of two maps smooth

**Remember:** Smooth maps f: X → Z and g: Y → Z are transverse when the images of df and dg span TZ wherever f(x) = g(y), or f × g meets the diagonal Δ transversely.

*True by definition. Confidence: medium.* MSC 57R35 (Differentiable mappings in differential topology), 58A05. arXiv math.GT, math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Take smooth maps f: X → Z and g: Y → Z. They are transverse when, wherever f(x) = g(y), the images of their derivatives together span the tangent space of Z. Equivalently, f × g: X × Y → Z × Z is transverse to the diagonal Δ of pairs (z, z).

**Problem.** Let f: X → Z and g: Y → Z be transverse maps between manifolds without boundary. Then the pairs (x, y) with f(x) = g(y) form a submanifold of X × Y, of dimension dim X + dim Y − dim Z when nonempty.

**How the definition helps.** The diagonal form turns the theorem into the preimage theorem for one map and one submanifold. The set of pairs is (f × g)⁻¹(Δ), so it is a submanifold whose codimension is that of Δ, namely dim Z (our own proof). The two forms agree because the normal space of Δ at (z, z) is a copy of the tangent space of Z, by (a, b) ↦ a − b.

**nLab:** [transversal maps](https://ncatlab.org/nlab/show/transversal+maps). It says: “the differentials of f and g in these points span the entire tangent space at z”

**Sources:** none listed.

### Properness is the condition that makes a submersion a fibre bundle

**Remember:** A submersion has surjective derivative everywhere and is proper when the preimage of every compact set is compact.

*Rules out counterexamples.* MSC 57R35 (Differentiable mappings in differential topology), 57R22. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A submersion f: M → N, a smooth map whose derivative is onto everywhere, is proper if the preimage of every compact set is compact. So no part of a fibre can escape to infinity.

**Problem.** By Ehresmann’s theorem, a surjective proper submersion between smooth manifolds without boundary is a locally trivial smooth fibre bundle. All fibres over a connected base are then diffeomorphic.

**How the definition helps.** Properness lets vector fields lifted from the base flow long enough to carry one fibre onto nearby ones, which gives local trivializations (our own sketch). Without it, project the plane minus the origin to the x-axis (our own example). That is a surjective submersion, but the fibre over 0 is two half-lines and the other fibres are whole lines.

**Wikipedia:** [Ehresmann's lemma](https://en.wikipedia.org/wiki/Ehresmann%27s_lemma). It says: “a proper map (in particular, this condition is always satisfied if M is compact), then it is a locally trivial fibration.”

**Sources:** none listed.

### Defining embeddings as homeomorphic immersions makes proper injective immersions embeddings

**Remember:** An embedding is an immersion, having injective derivative everywhere, that is a homeomorphism onto its image with the subspace topology.

*True by definition.* MSC 57R40 (Embeddings in differential topology), 58A05. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An embedding is an immersion, a smooth map whose derivative is injective at every point, that is also a homeomorphism onto its image with the subspace topology.

**Problem.** A proper injective immersion, one where preimages of compact sets are compact, is an embedding with closed image.

**How the definition helps.** The immersion part is given, so only a point-set fact remains (our own proof). A proper continuous map into a manifold is closed, since manifolds are locally compact and Hausdorff. A closed continuous injection is a homeomorphism onto its image, and that image is closed.

**nLab:** [embedding of differentiable manifolds](https://ncatlab.org/nlab/show/embedding+of+differentiable+manifolds). It says: “proper injective immersions are equivalently the closed embeddings”

**Sources:** none listed.

### Defining injective immersions by jet conditions makes embeddings dense in high dimension

**Remember:** On a compact m-manifold M, a smooth map f: M → N is an embedding when its first jet never has rank below m and distinct points never hit the diagonal in N × N.

*True by definition. Confidence: medium.* MSC 57R40 (Embeddings in differential topology), 57R45. arXiv math.GT, math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a compact manifold M of dimension m, a smooth map f: M → N is an embedding exactly when it avoids two bad sets. Its first jet never has rank below m, and its values at distinct points never lie on the diagonal of N × N.

**Problem.** Let M be a compact manifold of dimension m without boundary, and N a manifold of dimension n &gt; 2m. Then smooth embeddings are dense among smooth maps M → N.

**How the definition helps.** Jet and multijet transversality make a dense set of maps transverse to both bad sets (our own argument). The rank-deficient jets have codimension n − m + 1 &gt; m, and the diagonal has codimension n &gt; 2m among pairs of points. A transverse preimage whose codimension exceeds the source dimension is empty.

**Wikipedia:** [Whitney embedding theorem](https://en.wikipedia.org/wiki/Whitney_embedding_theorem). It says: “any continuous function from an n-dimensional manifold to an m-dimensional manifold may be approximated by a smooth embedding provided m &gt; 2n”

**Sources:**

- [Hassler Whitney, Differentiable Manifolds (1936), pp. 645–680](https://doi.org/10.2307/1968482)
- [Martin Golubitsky and Victor Guillemin, Stable Mappings and Their Singularities (1973), Chapter II, Transversality](https://doi.org/10.1007/978-1-4615-7904-5_2)

### Defining normal bundles as quotients gives the exact sequence for nested submanifolds

**Remember:** The normal bundle of a submanifold X in Y is the quotient of TY restricted to X by TX.

*True by definition. Confidence: medium.* MSC 57R40 (Embeddings in differential topology), 57R22. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The normal bundle of a submanifold X in Y is the quotient of TY restricted to X by TX. At each point, its fibre is the tangent vectors of Y modulo those tangent to X.

**Problem.** For embedded submanifolds X ⊂ Y ⊂ Z, the normal bundle of X in Y injects into the normal bundle of X in Z. The quotient is the normal bundle of Y in Z, restricted to X.

**How the definition helps.** At each point the theorem is the third isomorphism theorem (TZ/TX)/(TY/TX) ≅ TZ/TY for TX ⊂ TY ⊂ TZ. Slice charts show that these maps vary smoothly (our own account). With perpendicular vectors, the bundles depend on a metric and the maps need orthogonal projections.

**nLab:** [normal bundle](https://ncatlab.org/nlab/show/normal+bundle). It says: “The normal bundle is fiberwise the quotient of the fiber of the tangent bundle of Y by the fiber of the tangent bundle of X”

**Sources:** none listed.

### Defining normal bundles as quotients makes transverse preimages pull them back

**Remember:** The normal bundle of Z in N is TN restricted to Z modulo TZ, and f: M → N is transverse to Z when im(df) and TZ span TN at every point of f⁻¹(Z).

*True by definition. Confidence: medium.* MSC 57R40 (Embeddings in differential topology), 57R22. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The normal bundle of a submanifold Z of N is TN restricted to Z, modulo TZ. A map f: M → N is transverse to Z when the image of df and TZ together span TN at each point of f⁻¹(Z).

**Problem.** Let f: M → N be transverse to Z, and let W be the inverse image of Z. Then the normal bundle of W in M is isomorphic to the pullback by f of the normal bundle of Z.

**How the definition helps.** On W = f⁻¹(Z), compose df with the quotient by TZ; transversality makes this onto each normal fibre (our own proof). The preimage theorem identifies its kernel with TW. So it induces a smooth bundle isomorphism from the normal bundle of W to the pullback of the normal bundle of Z.

**nLab:** [normal bundle](https://ncatlab.org/nlab/show/normal+bundle). It says: “The normal bundle is fiberwise the quotient of the fiber of the tangent bundle of Y by the fiber of the tangent bundle of X”

**Sources:** none listed.

### Defining normal bundles as tangent quotients makes them independent of metric

**Remember:** The metric-free normal bundle of X in Y is TY restricted to X modulo TX, while a Riemannian perpendicular bundle takes vectors of TY along X perpendicular to TX.

*True by definition. Confidence: medium.* MSC 57R40 (Embeddings in differential topology), 57R22. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The normal bundle of an embedded submanifold X of Y is TY restricted to X, modulo TX, and it uses no metric. For a Riemannian metric on Y, the perpendicular bundle of X consists of the vectors of TY along X that are perpendicular to TX.

**Problem.** For any two Riemannian metrics on Y, the two perpendicular bundles of X are canonically isomorphic.

**How the definition helps.** Each coset of TX contains exactly one perpendicular vector, so each perpendicular bundle maps isomorphically and smoothly onto the normal bundle (our own argument). Composing one of these isomorphisms with the inverse of the other gives the canonical isomorphism.

**nLab:** [normal bundle](https://ncatlab.org/nlab/show/normal+bundle). It says: “The normal bundle is fiberwise the quotient of the fiber of the tangent bundle of Y by the fiber of the tangent bundle of X”

**Sources:** none listed.

### Defining submanifolds by slice charts makes restricting the target smooth

**Remember:** An embedded submanifold S of M is a subset appearing locally in charts of M as a slice where the last coordinates vanish, with charts dropping them.

*True by definition. Confidence: medium.* MSC 57R40 (Embeddings in differential topology), 58A05. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** An embedded submanifold S of M is a subset that, near each of its points, is a coordinate slice of a chart of M. A coordinate slice is the set where the last few coordinates are zero. Dropping those zero coordinates gives the charts of S.

**Problem.** Let F: N → M be smooth with image inside an embedded submanifold S. Then F is smooth as a map into S.

**How the definition helps.** F is continuous into S, because S has the subspace topology (our own proof). In a slice chart, F into S is F into M followed by dropping the zero coordinates, so it is smooth.

**nLab:** [embedding of differentiable manifolds](https://ncatlab.org/nlab/show/embedding+of+differentiable+manifolds). It says: “For each point σ ∈ Σ there is a coordinate chart”

**Sources:** none listed.

### A one-dimensional sphere space makes field theory invariants multiplicative under connected sum

**Remember:** An n-dimensional topological field theory assigns numbers Z(M) to closed n-manifolds and a vector space Z(Sⁿ⁻¹) to the sphere, turning gluing into composition or pairing.

*True by definition. Confidence: medium.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 57K31. arXiv math.GT, hep-th. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An n-dimensional topological field theory gives a number Z(M) for each closed n-manifold and a vector space Z(Sⁿ⁻¹) for the sphere. Gluing bordisms along a common boundary becomes composition, or pairing, of the values.

**Problem.** Suppose that Z(Sⁿ⁻¹) is one-dimensional. Then every pair of closed connected oriented n-manifolds M and N satisfies Z(M \# N) · Z(Sⁿ) = Z(M) · Z(N).

**How the definition helps.** Cut each of M, N and Sⁿ along a small sphere, so each manifold in the identity glues two pieces along Sⁿ⁻¹ (our own explanation). Each invariant is then a pairing of two vectors in Z(Sⁿ⁻¹) and its dual. In a one-dimensional space each pairing is a product of coordinates, so both sides are the same product of four numbers (our own). Witten used this for 3-manifold invariants, where Z(S²) is one-dimensional.

**Wikipedia:** [Topological quantum field theory](https://en.wikipedia.org/wiki/Topological_quantum_field_theory). It says: “Z is multiplicative.”

**Sources:**

- [E. Witten, Quantum field theory and the Jones polynomial, Communications in Mathematical Physics 121 (1989), 351–399](https://doi.org/10.1007/BF01217730)
- [M. Atiyah, Topological quantum field theory, Publications Mathématiques de l'IHÉS 68 (1988), 175–186](https://doi.org/10.1007/BF02698547)

### Defining field theories as functors makes mapping torus values traces

**Remember:** An oriented topological field theory is a symmetric monoidal functor from oriented bordisms to vector spaces, and a mapping torus T(f) glues the ends of Σ × \[0, 1\] via f.

*True by definition.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)). arXiv math.QA, math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An oriented topological field theory is a symmetric monoidal functor Z from oriented bordisms to vector spaces. It turns gluing of bordisms into composition of linear maps, and disjoint union into tensor product. The mapping torus T(f) of a diffeomorphism f of Σ is Σ × \[0, 1\] with the two ends glued by f.

**Problem.** Let f be an orientation-preserving diffeomorphism of a closed oriented manifold Σ, with mapping torus T(f). Then Z(T(f)) is the trace of the linear map Z(f) on Z(Σ).

**How the definition helps.** Gluing the two ends of a cylinder becomes a trace, because the bent cylinders make Z of Σ with reversed orientation the dual of Z(Σ) (our own explanation). The mapping torus is the cylinder of f composed with these two bent cylinders. Applying Z gives coevaluation, then Z(f), then evaluation, which is the trace of Z(f) (our own).

**Wikipedia:** [Topological quantum field theory](https://en.wikipedia.org/wiki/Topological_quantum_field_theory). It says: “Z(Σf) = Trace Σ(f)”

**Sources:**

- [Michael Atiyah, Topological quantum field theory (1988)](https://doi.org/10.1007/BF02698547)

### Every map between topological field theories is invertible

**Remember:** A fully extended framed n-TQFT is a symmetric monoidal functor Bordₙ → 𝒞 to an (∞,n)-category invertible above level n, with symmetric monoidal natural transformations as maps.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 18M05. arXiv math.QA, math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A fully extended framed n-dimensional topological field theory (TQFT) is a symmetric monoidal functor from framed bordisms Bordₙ to a symmetric monoidal (∞,n)-category 𝒞. An (∞,n)-category has morphisms between morphisms at every level, and those above level n are invertible. A morphism of theories is a symmetric monoidal natural transformation.

**Problem.** Every morphism between two framed n-dimensional TQFTs with values in 𝒞 is invertible. So two such theories are either equivalent or have no morphism between them.

**How the definition helps.** Every object of Bordₙ has a dual, because bent cylinders give its evaluation and coevaluation maps (our own). A morphism of theories commutes with these maps, so the dual of its component at the dual object is an inverse (our own). By the cobordism hypothesis, evaluation at a point identifies these theories with the ∞-groupoid of fully dualizable objects of 𝒞 (our own explanation). In a groupoid, every morphism is invertible.

**nLab:** [cobordism hypothesis](https://ncatlab.org/nlab/show/cobordism+hypothesis). It says: “In particular, any two of them are either equivalent or have no morphism between them.”

**Sources:**

- [Jacob Lurie, On the Classification of Topological Field Theories, Current Developments in Mathematics 2008 (2009) 129–280, arXiv:0905.0465](https://arxiv.org/abs/0905.0465)

### Finite gauge theory computes Mednykh's count of surface group homomorphisms

**Remember:** Untwisted Dijkgraaf–Witten theory for finite G assigns a closed surface ∑ 1/\|Aut P\| over G-bundle classes P, with circle algebra the center of ℂ\[G\] and trace ε(1) = 1/\|G\|, else 0.

*True by definition. Confidence: medium.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 20C15, 81T45. arXiv math.GT, math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a finite group G, the untwisted Dijkgraaf–Witten theory gives a closed surface the groupoid cardinality of its G-bundles. This is the sum of 1/\|Aut P\| over isomorphism classes of bundles P. Its circle algebra is the center of the group algebra ℂ\[G\], with trace ε(g) = 1/\|G\| if g = 1 and 0 otherwise.

**Problem.** Let Σ<sub>g</sub> be the closed orientable surface of genus g. Then \|Hom(π₁(Σ<sub>g</sub>), G)\| = \|G\| · Σ\_χ (\|G\| / dim χ)<sup>(2g−2)</sup>, summed over irreducible complex characters χ (Mednykh's formula).

**How the definition helps.** By the definition as a bundle count, Z(Σ<sub>g</sub>) = \|Hom(π₁Σ<sub>g</sub>, G)\| / \|G\| (our own explanation). By gluing pants, Z(Σ<sub>g</sub>) = Σ θ\_χ<sup>(1−g)</sup>, where the central idempotents e\_χ have trace θ\_χ = (dim χ / \|G\|)² (our own computation). The usual proof instead counts solutions of a product of commutators with Frobenius's character formula. Here the work went into the theorem of Dijkgraaf–Witten and Freed–Quinn that bundle counting glues.

**nLab:** [Dijkgraaf-Witten theory](https://ncatlab.org/nlab/show/Dijkgraaf-Witten+theory). It says: “The propagator on Σ of dimension n is given by the path integral computed with measure the groupoid cardinality of BG and integral kernel given by the action functional”

**Sources:**

- [R. Dijkgraaf and E. Witten, Topological gauge theories and group cohomology, Communications in Mathematical Physics 129 (1990), 393–429](https://doi.org/10.1007/BF02096988)
- [D. S. Freed and F. Quinn, Chern–Simons theory with finite gauge group, Communications in Mathematical Physics 156 (1993), 435–472](https://doi.org/10.1007/BF02096860)

### Functorial field theories have finite-dimensional state spaces through bordism duality

**Remember:** An oriented topological field theory is a symmetric monoidal functor Z from oriented bordisms to vector spaces, assigning each closed oriented Σ the state space Z(Σ).

*True by definition. Confidence: medium.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)). arXiv math.QA, math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An oriented topological field theory is a symmetric monoidal functor Z from oriented bordisms to vector spaces over a field. It turns gluing of bordisms into composition of linear maps, and disjoint union into tensor product. The state space of a closed oriented manifold Σ is the vector space Z(Σ).

**Problem.** Every state space Z(Σ) of such a field theory is finite-dimensional, although the target allows all vector spaces.

**How the definition helps.** Bent cylinders on Σ give evaluation and coevaluation maps for Z(Σ), and a vector space with such maps is finite-dimensional (our own). Two bent cylinders glue to a straight cylinder, so coevaluation followed by evaluation is the identity of Z(Σ), the zigzag identity (our own argument). Coevaluation sends 1 to a finite sum ∑ aᵢ ⊗ bᵢ. The zigzag identity then writes every state as a combination of the finitely many aᵢ.

**nLab:** [functorial field theory](https://ncatlab.org/nlab/show/functorial+field+theory). It says: “For genuine topological field theories, all spaces of quantum states are finite dimensional”

**Sources:**

- [Michael Atiyah, Topological quantum field theory (1988)](https://doi.org/10.1007/BF02698547)

### Hermitian field theories give each double the squared norm of its half

**Remember:** Atiyah’s Hermitian axiom requires Z(M\*) to be the complex conjugate of Z(M) with a Hermitian form on Z(∂M), and the double of M along ∂M = Σ is M ∪\_Σ M\*.

*True by definition.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 81T45. arXiv math-ph, math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Atiyah’s Hermitian axiom asks that reversing orientation conjugates the theory: Z(M\*) is the complex conjugate of Z(M), where Z(∂M) carries a Hermitian form. The double of a manifold M with boundary Σ is the closed manifold M ∪\_Σ M\*.

**Problem.** In a Hermitian theory, Z(M ∪\_Σ M\*) = ⟨Z(M), Z(M)⟩. So the partition function of every double is real, and it is nonnegative when the form on Z(Σ) is positive definite, as reflection positivity requires.

**How the definition helps.** Gluing pairs the vector Z(M) in Z(Σ) with the covector Z(M\*), and the Hermitian axiom makes that covector the Hermitian dual of Z(M) (our own). The work moves into positivity itself. Freed and Hopkins impose it as reflection positivity and use it to classify invertible theories (our own summary).

**Wikipedia:** [Topological quantum field theory](https://en.wikipedia.org/wiki/Topological_quantum_field_theory). It says: “For a manifold M with boundary Σ we can always form the double”

**Sources:**

- [Michael Atiyah, Topological quantum field theory, Publications Mathématiques de l’IHÉS 68 (1988) 175–186](https://doi.org/10.1007/BF02698547)
- [Daniel S. Freed and Michael J. Hopkins, Reflection positivity and invertible topological phases, Geometry &amp; Topology 25 (2021) 1165–1330](https://doi.org/10.2140/gt.2021.25.1165)

### Invertible field theories have line state spaces and nonzero partition functions

**Remember:** A vector-valued field theory Z is invertible when some Z′ makes Z ⊗ Z′ isomorphic to the trivial theory, which assigns ℂ to closed (n−1)-manifolds and the identity to bordisms.

*True by definition.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 18M05. arXiv math.AT, math-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A field theory Z with values in vector spaces is invertible if some theory Z′ has Z ⊗ Z′ isomorphic to the trivial theory. The trivial theory assigns ℂ to every closed (n−1)-manifold and the identity to every bordism.

**Problem.** An invertible theory assigns a line to every closed (n−1)-manifold and a nonzero number to every closed n-manifold. It sends every bordism to an isomorphism of lines.

**How the definition helps.** Z(Y) ⊗ Z′(Y) ≅ ℂ forces dim Z(Y) · dim Z′(Y) = 1 (our own). Likewise Z(M)Z′(M) = 1 for closed M, and a linear map between lines whose tensor product with another map is invertible is itself nonzero, hence invertible (our own). The work moves into the stable homotopy theory of the resulting targets, the Picard groupoids.

**nLab:** [invertible field theory](https://ncatlab.org/nlab/show/invertible+field+theory). It says: “An invertible (extended) functorial field theory is one which is an invertible object under the tensor product on TQFTs”

**Sources:**

- [Daniel S. Freed and Gregory W. Moore, Setting the quantum integrand of M-theory, Communications in Mathematical Physics 263 (2006) 89–132](https://doi.org/10.1007/s00220-005-1482-7)

### Isotopy-invariant bordisms make state spaces mapping class group representations

**Remember:** A topological field theory is a symmetric monoidal functor from bordisms up to boundary-fixing diffeomorphism to vector spaces, sending f on Σ to its mapping cylinder.

*True by definition.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 57K20, 81T45. arXiv math.GT, math-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A topological field theory Z is a symmetric monoidal functor from bordisms to vector spaces. Bordisms are taken up to diffeomorphism fixing the boundary, so a diffeomorphism f of a closed manifold Σ gives the mapping cylinder of f, a bordism from Σ to Σ.

**Problem.** For every closed oriented manifold Σ, the state space Z(Σ) is a linear representation of the mapping class group of Σ. This group consists of orientation-preserving diffeomorphisms of Σ up to isotopy.

**How the definition helps.** The action is Z applied to mapping cylinders. The cylinder of a composite is the composite of the cylinders, so functoriality gives a homomorphism (our own explanation). The work is one lemma about manifolds: an isotopy from f to g gives a diffeomorphism between their mapping cylinders that fixes the boundary (our own). So the action of a diffeomorphism depends only on its isotopy class.

**Wikipedia:** [Topological quantum field theory](https://en.wikipedia.org/wiki/Topological_quantum_field_theory). It says: “Z is functorial with respect to orientation preserving diffeomorphisms of Σ and M”

**Sources:**

- [M. Atiyah, Topological quantum field theory, Publications Mathématiques de l'IHÉS 68 (1988), 175–186](https://doi.org/10.1007/BF02698547)

### Orientation-reversing symmetries make Hermitian partition functions real

**Remember:** In Atiyah’s axioms, Z is natural under orientation-preserving diffeomorphisms, and the Hermitian axiom sets Z(M\*) equal to the complex conjugate of Z(M) for reversed orientation.

*True by definition.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 81T45. arXiv math-ph, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** In Atiyah’s axioms, Z is natural under orientation-preserving diffeomorphisms. The Hermitian axiom says that Z(M\*), for M with the opposite orientation, is the complex conjugate of Z(M).

**Problem.** If a closed manifold M has an orientation-reversing diffeomorphism that preserves any extra structure, then Z(M) is a real number. For an invertible theory whose values have modulus one, Z(M) = ±1.

**How the definition helps.** An orientation-reversing diffeomorphism of M is an orientation-preserving diffeomorphism M → M\*, so Z(M) = Z(M\*), the conjugate of Z(M) (our own). A real number of modulus one is ±1. The work lies in checking that the diffeomorphism preserves the extra structure, such as a spin structure or a background field (our own).

**Wikipedia:** [Topological quantum field theory](https://en.wikipedia.org/wiki/Topological_quantum_field_theory). It says: “Z is functorial with respect to orientation preserving diffeomorphisms of Σ and M”

**Sources:**

- [Michael Atiyah, Topological quantum field theory, Publications Mathématiques de l’IHÉS 68 (1988) 175–186](https://doi.org/10.1007/BF02698547)

### Pairing with the fundamental class makes the Dijkgraaf–Witten action a bordism invariant

**Remember:** For ω ∈ Hⁿ(BG; ℝ/ℤ) and a principal G-bundle P classified by f: M → BG on a closed oriented n-manifold M, the Dijkgraaf–Witten action is ⟨f\*ω, \[M\]⟩.

*True by definition.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 20J06, 55N22. arXiv math.GT, math-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Fix a finite group G and a class ω in Hⁿ(BG; ℝ/ℤ). The classical Dijkgraaf–Witten action of a closed oriented n-manifold M with a principal G-bundle P is S(M, P) = ⟨f\*ω, \[M\]⟩. Here f: M → BG classifies P, and \[M\] is the fundamental class.

**Problem.** S depends only on the bordism class of (M, P) in Ωₙˢᴼ(BG), and it is additive under disjoint union. So S is a homomorphism Ωₙˢᴼ(BG) → ℝ/ℤ, an invertible topological theory on closed manifolds.

**How the definition helps.** Pairing with the fundamental class needs no triangulation, and a boundary has zero fundamental class in its filling (our own). If (M, P) bounds (W, Q), the inclusion i: M → W sends \[M\] to zero in Hₙ(W), so ⟨f\*ω, \[M\]⟩ = ⟨g\*ω, i\_\*\[M\]⟩ = 0, with g classifying Q (our own). A definition as a sum of cocycle values over simplices would also need a check that it does not depend on the triangulation (our own). The work moves into extending S to manifolds with boundary, with values in lines (our own).

**nLab:** [Dijkgraaf-Witten theory](https://ncatlab.org/nlab/show/Dijkgraaf-Witten+theory). It says: “that sends a field φ to the evaluation of α(φ) on the fundamental class of Σ”

**Sources:**

- [Robbert Dijkgraaf and Edward Witten, Topological gauge theories and group cohomology, Communications in Mathematical Physics 129 (1990) 393–429](https://doi.org/10.1007/BF02096988)

### Pants decompositions make genus-g values of semisimple 2D theories power sums

**Remember:** A 2D topological field theory makes Z(S¹) a commutative Frobenius algebra with pants product m, cup unit, reversed-pants coproduct Δ, cap trace ε, and handle element ω = m(Δ(1)).

*True by definition.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 16L60, 81T45. arXiv math.QA, math.GT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A 2D topological field theory gives a commutative Frobenius algebra A = Z(S¹). Its product m comes from the pair of pants, its unit from the cup, its coproduct Δ from the reversed pants and its trace ε from the cap. The handle element is ω = m(Δ(1)), the value of a torus with one boundary circle.

**Problem.** For a closed surface Σ<sub>g</sub> of genus g, Z(Σ<sub>g</sub>) = ε(ωᵍ). If A is semisimple with primitive idempotents e₁, …, e<sub>r</sub> and θᵢ = ε(eᵢ), then Z(Σ<sub>g</sub>) = θ₁<sup>(1−g)</sup> + … + θ<sub>r</sub><sup>(1−g)</sup>.

**How the definition helps.** Σ<sub>g</sub> is a cup, then g handles, then a cap, and each handle multiplies by ω, so functoriality gives ε(ωᵍ) at once (our own). For a semisimple algebra, Δ(1) = Σ eᵢ ⊗ eᵢ/θᵢ, so ω = Σ eᵢ/θᵢ and ε(ωᵍ) = Σ θᵢ<sup>(1−g)</sup> (our own). The work went into Abrams's theorem that every commutative Frobenius algebra gives such a theory.

**Wikipedia:** [Frobenius algebra](https://en.wikipedia.org/wiki/Frobenius_algebra). It says: “A commutative Frobenius algebra determines uniquely (up to isomorphism) a (1+1)-dimensional TQFT.”

**Sources:**

- [L. Abrams, Two-dimensional topological quantum field theories and Frobenius algebras, Journal of Knot Theory and Its Ramifications 5 (1996), 569–587](https://doi.org/10.1142/S0218216596000333)

### Quadratic refinements make spin signs multiply

**Remember:** A quadratic refinement on mod 2 first homology satisfies q(x+y) = q(x)+q(y)+x·y, with Arf invariant ∑ᵢ q(aᵢ)q(bᵢ) mod 2 in a symplectic basis and spin Arf sign (−1) to the Arf(q).

*True by definition.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)). arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a closed oriented surface, a quadratic refinement is a function q from mod 2 first homology to ℤ/2 with q(x+y) = q(x)+q(y)+x·y. Here x·y is the intersection number, and the Arf invariant of q is ∑ᵢ q(aᵢ)q(bᵢ) mod 2 for any symplectic basis (aᵢ, bᵢ). A spin structure on the surface gives such a q, and the Arf sign of the spin surface is (−1) to the power Arf(q).

**Problem.** For closed connected spin surfaces Σ and Σ′, the Arf sign of Σ \# Σ′ equals the product of their Arf signs.

**How the definition helps.** For a connected sum, the two symplectic bases together form a symplectic basis, since curves on opposite sides of the joining circle do not meet (our own check). So the Arf invariants add mod 2 and the signs multiply. The geometric input is that spin structures correspond to these refinements, compatibly with gluing.

**Wikipedia:** [Arf invariant](https://en.wikipedia.org/wiki/Arf_invariant). It says: “The Arf invariant Arf(q) is defined to be the sum of the Arf invariants of the qᵢ.”

**Sources:**

- [Johnson, Spin Structures and Quadratic forms on Surfaces](https://math.mit.edu/~hrm/palestine/johnson-spin-structures.pdf)
- [Runkel and Szegedy, Topological field theory on r-spin surfaces and the Arf-invariant](https://research-explorer.ista.ac.at/record/10176)

### Special Frobenius algebras give two-dimensional theories blind to genus

**Remember:** A commutative Frobenius algebra is special when m ∘ Δ = id, meaning in the matching 2D theory that adding a handle to a cylinder acts as the identity.

*True by definition.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 16L60. arXiv math.QA, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A commutative Frobenius algebra A is special if its product undoes its coproduct, m ∘ Δ = id. In the matching 2D theory, m ∘ Δ is the value of a cylinder with one handle added.

**Problem.** For a special commutative Frobenius algebra, the 2D theory gives every closed connected surface the same value ε(1), whatever its genus. More generally, a connected surface depends only on its numbers of incoming and outgoing circles.

**How the definition helps.** Specialness says that each handle acts as the identity, so it can be removed (our own explanation). By the normal form for 2D bordisms (Abrams; Kock), every connected surface is pants, then handles, then pants, with caps and cups. Removing the handles leaves a surface of genus zero. The work lies in that normal form theorem.

**nLab:** [Frobenius algebra](https://ncatlab.org/nlab/show/Frobenius+algebra). It says: “A special commutative Frobenius algebra gives a 2d TQFT that is insensitive to the genus of a 2-manifold”

**Sources:**

- [L. Abrams, Two-dimensional topological quantum field theories and Frobenius algebras, Journal of Knot Theory and Its Ramifications 5 (1996), 569–587](https://doi.org/10.1142/S0218216596000333)

### Sphere lines make connected sums multiply

**Remember:** For an oriented n-dimensional TQFT with n ≥ 2, one-dimensional Z(Sⁿ⁻¹), and Z(Sⁿ) ≠ 0, the normalized value of a closed oriented n-manifold M is F(M) = Z(M)/Z(Sⁿ).

*True by definition.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)). arXiv math.AT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let Z be an oriented n-dimensional topological field theory over a field, with n ≥ 2. Suppose that Z(Sⁿ⁻¹) is one-dimensional and Z(Sⁿ) ≠ 0. The normalized value of a closed oriented n-manifold M is F(M) = Z(M)/Z(Sⁿ).

**Problem.** For closed connected oriented n-manifolds M and N, the normalized value satisfies F(M \# N) = F(M)F(N).

**How the definition helps.** Cut a ball from each manifold, so each punctured manifold and each ball gives a vector or functional on Z(Sⁿ⁻¹) (our own calculation). On a one-dimensional space these are multiples of one another, so Z(Sⁿ)Z(M \# N) = Z(M)Z(N). Dividing by Z(Sⁿ)² gives F(M \# N) = F(M)F(N).

**Paper or page:** [Turaev-Viro TQFT and the Rank versus Genus Conjecture](https://arxiv.org/abs/2206.02650v1). It says: “Z(Sⁿ) Z(M) = Z(M₀) Z(M₁).”

**Sources:**

- [Turaev-Viro TQFT and the Rank versus Genus Conjecture](https://arxiv.org/abs/2206.02650v1)

### Two-dimensional topological field theories are commutative Frobenius algebras

**Remember:** A 2d TQFT is a symmetric monoidal functor from 2Cob to vector spaces; a commutative Frobenius algebra is finite-dimensional and commutative with nondegenerate trace pairing ε(ab).

*Makes the theorem clean to state or prove.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 18M05. arXiv math.QA, math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A two-dimensional topological field theory (2d TQFT) is a symmetric monoidal functor Z from 2Cob to vector spaces. The objects of 2Cob are unions of circles, its morphisms are oriented surfaces between them, and Z turns disjoint union into tensor product. A commutative Frobenius algebra is a finite-dimensional commutative algebra with a linear trace ε to the field such that the pairing ε(ab) is nondegenerate.

**Problem.** Two-dimensional TQFTs are equivalent to commutative Frobenius algebras. The equivalence sends Z to Z(S¹) with the product from the pair of pants and the trace from the cap.

**How the definition helps.** In 2Cob the circle is itself a commutative Frobenius algebra, with the pair of pants as product and the cap as trace. Abrams proved that 2Cob is generated by the circle with these operations, subject exactly to the commutative Frobenius algebra relations. So a symmetric monoidal functor from 2Cob is the same as the commutative Frobenius algebra Z(S¹) (our own explanation). The relations make the value independent of how a surface is cut into pieces.

**nLab:** [Frobenius algebra](https://ncatlab.org/nlab/show/Frobenius+algebra), [functorial field theory](https://ncatlab.org/nlab/show/functorial+field+theory). It says: “The PROP for commutative Frobenius algebras is 2Cob, as noted by many people and formally proved in Abrams (1996).”

**Sources:**

- [Lowell Abrams, Two-dimensional topological quantum field theories and Frobenius algebras, J. Knot Theory Ramifications 5 (1996) 569–587](https://doi.org/10.1142/S0218216596000333)
- [Joachim Kock, Frobenius Algebras and 2D Topological Quantum Field Theories, Cambridge University Press (2004)](http://mat.uab.cat/~kock/TQFT.html)

### Counting homotopy spheres up to h-cobordism makes them a finite group

**Remember:** The group Θₙ consists of closed oriented smooth manifolds homotopy equivalent to Sⁿ under connected sum, modulo h-cobordisms whose boundary inclusions are homotopy equivalences.

*Makes the theorem clean to state or prove.* MSC 57R60 (Homotopy spheres, Poincaré conjecture), 57R80. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** An oriented homotopy n-sphere is a closed oriented smooth manifold homotopy equivalent to Sⁿ. An h-cobordism is a compact oriented cobordism whose two boundary inclusions are homotopy equivalences. The set Θₙ consists of the oriented homotopy n-spheres up to h-cobordism, with connected sum as the operation.

**Problem.** Kervaire and Milnor showed that Θₙ is a finite abelian group for every n ≠ 3. For example, Θ₇ has order 28, so there are 28 oriented smooth structures on the 7-sphere.

**How the definition helps.** Up to h-cobordism, M \# (−M) is the standard sphere, so connected sum has inverses and Θₙ is a group (our own explanation). Kervaire and Milnor proved finiteness and computed that Θ₇ has order 28. In dimension seven, the h-cobordism theorem turns h-cobordism classes into oriented diffeomorphism classes.

**Wikipedia:** [Exotic sphere](https://en.wikipedia.org/wiki/Exotic_sphere). It says: “Provided n ≠ 4, this monoid is a group and is isomorphic to the group Θₙ of h-cobordism classes of oriented homotopy n-spheres, which is finite and abelian.”

**Sources:**

- [Michel A. Kervaire and John W. Milnor, Groups of homotopy spheres I, Annals of Mathematics 77 (1963) 504–537](https://doi.org/10.2307/1970128)

### Homotopy spheres are the right hypothesis for the higher Poincaré conjecture

**Remember:** A homotopy n-sphere is a closed n-manifold homotopy equivalent to Sⁿ, meaning maps both ways whose composites deform to the identity maps.

*Rules out counterexamples.* MSC 57R60 (Homotopy spheres, Poincaré conjecture). arXiv math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A homotopy n-sphere is a closed n-manifold, compact and without boundary, that is homotopy equivalent to Sⁿ. Homotopy equivalent means that there are maps both ways whose composites deform to the identity maps.

**Problem.** Every homotopy n-sphere is homeomorphic to the n-sphere (the generalized Poincaré theorem).

**How the definition helps.** From dimension 4 on, simple connectivity does not pick out the sphere: S² × S² is simply connected but has nonzero second homology (our own example). With the homotopy-sphere hypothesis, Smale proved the theorem for n ≥ 5 and Freedman for n = 4. In dimension 3, simple connectivity is already enough.

**Wikipedia:** [Poincaré conjecture](https://en.wikipedia.org/wiki/Poincar%C3%A9_conjecture), [Homotopy sphere](https://en.wikipedia.org/wiki/Homotopy_sphere). It says: “A stronger assumption than simply-connectedness is necessary; in dimensions four and higher there are simply-connected, closed manifolds which are not homotopy equivalent to an n-sphere.”

**Sources:**

- [S. Smale, Generalized Poincaré's conjecture in dimensions greater than four, Annals of Mathematics 74 (1961) 391–406](https://doi.org/10.2307/1970239)

### The generalized Poincaré conjecture asks for homeomorphism, not diffeomorphism

**Remember:** An exotic n-sphere is a smooth manifold homeomorphic to Sⁿ by a bicontinuous bijection, yet not diffeomorphic to Sⁿ by a map smooth both ways.

*Rules out counterexamples.* MSC 57R60 (Homotopy spheres, Poincaré conjecture), 57R55. arXiv math.GT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A homeomorphism is a continuous bijection with continuous inverse, while a diffeomorphism must be smooth both ways. An exotic n-sphere is a smooth manifold that is homeomorphic to Sⁿ but not diffeomorphic to it.

**Problem.** Every homotopy n-sphere, a closed n-manifold with the homotopy type of the n-sphere, is homeomorphic to the n-sphere.

**How the definition helps.** Milnor's exotic 7-spheres are homotopy spheres that are not diffeomorphic to S⁷, so they rule out a smooth conclusion. They are still homeomorphic to S⁷, as the topological statement says.

**Wikipedia:** [Exotic sphere](https://en.wikipedia.org/wiki/Exotic_sphere), [Homotopy sphere](https://en.wikipedia.org/wiki/Homotopy_sphere). It says: “At first, I thought I'd found a counterexample to the generalized Poincaré conjecture in dimension seven. But careful study showed that the manifold really was homeomorphic to S⁷.”

**Sources:**

- [J. Milnor, On manifolds homeomorphic to the 7-sphere, Annals of Mathematics 64 (1956) 399–405](https://doi.org/10.2307/1969983)
- [M. Kervaire and J. Milnor, Groups of homotopy spheres I, Annals of Mathematics 77 (1963) 504–537](https://doi.org/10.2307/1970128)

### Defining homology by the Morse complex makes critical counts give Euler characteristic

**Remember:** For a Morse function with invertible Hessians, the Morse complex has degree-k basis of critical points with k negative eigenvalues and differential counting signed downward flow lines.

*True by definition. Confidence: medium.* MSC 57R70 (Critical points and critical submanifolds in differential topology), 58E05. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Morse function is a smooth function whose critical points all have invertible Hessian, and the index of a critical point counts negative Hessian eigenvalues. Over a field, its Morse complex on a closed manifold has one basis vector in degree k for each index-k critical point. The differential counts, with signs, the downward gradient flow lines of a generic metric between critical points whose indices differ by one.

**Problem.** For a Morse function on a closed manifold, let cₖ be the number of critical points of index k. Then the alternating sum of the cₖ equals the Euler characteristic.

**How the definition helps.** The Morse complex is a finite chain complex with ranks cₖ, and the Morse homology theorem identifies its homology with singular homology. For any finite complex over a field, the alternating sum of chain ranks equals that of homology ranks. By rank–nullity, the ranks of the boundary maps cancel in pairs (our own proof).

**Wikipedia:** [Morse homology](https://en.wikipedia.org/wiki/Morse_homology). It says: “the boundary maps in the Morse and cellular complexes correspond”

**Paper or page:** [Witten Deformation and Its Application toward Morse Inequalities](https://arxiv.org/abs/1710.09579v1). It says: “and the equality holds when q = n”

**Sources:**

- [Edward Witten, Supersymmetry and Morse theory (1982), pp. 661–692](https://doi.org/10.4310/jdg/1214437492)

### Defining homology by the Morse complex makes even-index Morse functions perfect

**Remember:** On a closed manifold over a field, the Morse complex puts index-k critical points in degree k, with differential counting signed downward flow lines of index drop 1.

*True by definition. Confidence: medium.* MSC 57R70 (Critical points and critical submanifolds in differential topology), 58E05. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Morse function is a smooth function whose critical points all have invertible Hessian, and the index of a critical point counts negative Hessian eigenvalues. Over a field, its Morse complex on a closed manifold has one basis vector in degree k for each index-k critical point. The differential counts, with signs, the downward gradient flow lines of a generic metric between critical points whose indices differ by one.

**Problem.** Suppose a Morse function on a closed manifold has only critical points of even index. For each k, the number of index-k critical points equals the k-th Betti number.

**How the definition helps.** Every differential changes degree by one, so with zero odd-degree chain groups it starts or ends at zero and vanishes (our own proof). Homology then has one basis vector per critical point in each degree. The Morse homology theorem identifies this homology with singular homology.

**Wikipedia:** [Morse homology](https://en.wikipedia.org/wiki/Morse_homology). It says: “the boundary maps in the Morse and cellular complexes correspond”

**Sources:** none listed.

### Defining homology by the Morse complex makes the weak Morse inequalities immediate

**Remember:** The Morse complex of a Morse function has degree-k basis given by critical points with k negative Hessian eigenvalues and differential counting signed downward gradient flow lines.

*True by definition.* MSC 57R70 (Critical points and critical submanifolds in differential topology), 58E05. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Morse function is a smooth function whose critical points all have invertible Hessian, and the index of a critical point counts negative Hessian eigenvalues. Over a field, its Morse complex on a closed manifold has one basis vector in degree k for each index-k critical point. The differential counts, with signs, the downward gradient flow lines of a generic metric between critical points whose indices differ by one.

**Problem.** For a Morse function on a closed manifold, the number of index-k critical points is at least the k-th Betti number.

**How the definition helps.** Degree-k homology is a quotient of a subspace of the degree-k chains, so its dimension is at most the number of index-k critical points (our own argument). The Morse homology theorem identifies it with singular homology.

**Wikipedia:** [Morse homology](https://en.wikipedia.org/wiki/Morse_homology). It says: “From the fact that the Morse homology is isomorphic to the singular homology, the Morse inequalities follow by considering the number of generators”

**Paper or page:** [Witten Deformation and Its Application toward Morse Inequalities](https://arxiv.org/abs/1710.09579v1). It says: “Let M be a closed smooth n-dimensional manifold. Suppose f ∈ C∞(M) is a Morse function. Then we have Weak Morse Inequalities: for each 0 ≤ q ≤ n, b<sub>q</sub> ≤ m<sub>q</sub>”

**Sources:**

- [Edward Witten, Supersymmetry and Morse theory (1982), pp. 661–692](https://doi.org/10.4310/jdg/1214437492)

### Defining Morse functions by jet transversality makes them generic

**Remember:** A Morse function is a smooth real function whose first-jet map, recording values and derivatives, is transverse to the zero-derivative jet submanifold.

*True by definition. Confidence: medium.* MSC 57R70 (Critical points and critical submanifolds in differential topology), 58K05, 57R45. arXiv math.GT, math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The first jet of a smooth real function f records, at each point, the value and derivative of f. A Morse function is one whose first-jet map is transverse to the submanifold of jets with zero derivative. In coordinates, this says that the Hessian is invertible at each critical point (our own check).

**Problem.** On a compact manifold without boundary, Morse functions form an open dense set of smooth functions. Here two functions are close when they and all their derivatives are uniformly close.

**How the definition helps.** Thom's jet transversality theorem makes maps transverse to a fixed submanifold of jets dense, which gives density. Transversality to a closed submanifold is an open condition when the source is compact, which gives openness.

**nLab:** [Morse function](https://ncatlab.org/nlab/show/Morse+function). It says: “The function f is called a Morse function if every critical point of f is regular”

**Sources:**

- [Martin Golubitsky and Victor Guillemin, Stable Mappings and Their Singularities (1973), Chapter II, Transversality](https://doi.org/10.1007/978-1-4615-7904-5_2)

### Defining the Morse differential as cellular makes it square to zero

**Remember:** Under a generic Morse–Smale metric, a critical point’s unstable cell consists of points flowing to it in backward time, and the Morse differential is their oriented cellular boundary map.

*True by definition. Confidence: medium.* MSC 57R70 (Critical points and critical submanifolds in differential topology), 58E05. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** On a closed manifold, take a Morse function and a Morse–Smale metric, a generic choice, that is Euclidean in Morse coordinates near each critical point. The unstable cell of a critical point is the set of points that tend to it in backward time under the negative gradient flow. The Morse differential is the cellular boundary map for these cells, once they are oriented.

**Problem.** For a Morse function on a closed manifold with a Morse–Smale metric of this kind, the Morse differential applied twice gives zero.

**How the definition helps.** Every cellular boundary map squares to zero, so the identity holds by definition. The cellular comparison theorem identifies its coefficients with signed counts of gradient trajectories, so it is the usual Morse differential (our own explanation).

**Wikipedia:** [Morse homology](https://en.wikipedia.org/wiki/Morse_homology). It says: “the boundary maps in the Morse and cellular complexes correspond”

**Sources:** none listed.

### Requiring nondegenerate critical points makes Morse theory see every change

**Remember:** A Morse function is a smooth function whose critical points have invertible Hessians, with each point’s index counting the Hessian’s negative eigenvalues.

*Rules out counterexamples.* MSC 57R70 (Critical points and critical submanifolds in differential topology). arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Morse function is a smooth function whose critical points, where the derivative is zero, are all nondegenerate. Nondegenerate means that the Hessian, the matrix of second derivatives, is invertible there. The index of a critical point is the number of negative eigenvalues of the Hessian.

**Problem.** Let f be a Morse function on a compact manifold without boundary. Crossing a critical value containing one critical point of index k changes the sublevel set up to homotopy by attaching one k-cell.

**How the definition helps.** By the Morse lemma, f near a critical point of index k is its critical value minus k squares plus the remaining squares. The k descending directions of this normal form span a k-disk, which is the attached cell (our own explanation). Without nondegeneracy this fails: for x³ on ℝ, both sublevel sets near zero are contractible, so crossing the critical point attaches nothing.

**Wikipedia:** [Morse theory](https://en.wikipedia.org/wiki/Morse_theory). It says: “One must take care to make the critical points non-degenerate. To see what can pose a problem, let M = ℝ and let f(x) = x³.”

**Sources:**

- [M. Morse, Relations between the critical points of a real function of n independent variables, Transactions of the American Mathematical Society 27 (1925) 345–396](https://doi.org/10.1090/S0002-9947-1925-1501318-X)
- [R. Bott, Lectures on Morse theory, old and new, Bulletin of the American Mathematical Society 7 (1982) 331–358](https://doi.org/10.1090/s0273-0979-1982-15038-8)

### Cobordism, a coarser relation than diffeomorphism, gives a computable classification

**Remember:** Two closed smooth n-manifolds are unoriented cobordant when their disjoint union bounds a compact smooth (n+1)-manifold, forming a ring under disjoint union and product.

*Makes the theorem clean to state or prove.* MSC 57R75 (O- and SO-cobordism), 55N22. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Two closed smooth n-manifolds are unoriented cobordant if their disjoint union is the boundary of a compact smooth (n+1)-manifold. The cobordism classes form a graded ring, the unoriented cobordism ring, with disjoint union as sum and Cartesian product as product.

**Problem.** The unoriented cobordism ring is a polynomial ring over ℤ/2 with one generator in each positive degree not of the form 2ᵏ − 1 (Thom). A closed manifold bounds exactly when all its Stiefel–Whitney numbers, mod 2 characteristic numbers of its tangent bundle, vanish.

**How the definition helps.** The definition turns 'bounds' into 'represents zero', so the question becomes one about a ring (our own explanation). The Pontryagin–Thom construction identifies the graded groups with the homotopy groups of the unoriented Thom spectrum. Thom's computation of these groups gives the polynomial generators and shows that Stiefel–Whitney numbers detect zero.

**Wikipedia:** [Cobordism](https://en.wikipedia.org/wiki/Cobordism). It says: “The cobordism class \[M\] ∈ 𝔑ₙ of a closed unoriented n-dimensional manifold M is determined by the Stiefel–Whitney characteristic numbers of M”

**Sources:**

- [René Thom, Quelques propriétés globales des variétés différentiables, Commentarii Mathematici Helvetici 28 (1954) 17–86](https://doi.org/10.1007/BF02566923)

### Defining bordism geometrically makes homotopic maps represent the same class

**Remember:** Two maps from closed oriented manifolds to X are bordant in oriented bordism if a map on a compact oriented W restricts to them on ∂W with the second orientation reversed.

*True by definition. Confidence: medium.* MSC 57R75 (O- and SO-cobordism), 55N22. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An oriented bordism class over X is represented by a closed oriented manifold M with a map f: M → X. Two such maps are bordant when some map from a compact oriented manifold W to X restricts to them on the boundary of W. Here the boundary of W is the first manifold together with the second with reversed orientation.

**Problem.** Homotopic maps from the same closed oriented manifold to X represent the same oriented bordism class over X.

**How the definition helps.** A homotopy from f to g is a map from the cylinder M × \[0, 1\] to X, so it is itself a bordism. The cylinder's oriented boundary is M at one end and M reversed at the other (our own proof).

**nLab:** [bordism homology theory](https://ncatlab.org/nlab/show/bordism+homology+theory). It says: “Atiyah's geometric model for bordism homology groups defines them as equivalence classes of maps of manifolds.”

**Sources:**

- [M. F. Atiyah, Bordism and Cobordism (1961), pp. 200–208](https://doi.org/10.1017/S0305004100035064)

### Multiplicative sequences make genera multiply on manifold products

**Remember:** For a rational series Q with Q(0) = 1, a multiplicative sequence turns Pontryagin class ∏(1+zⱼ) into ∏Q(zⱼ), and the genus evaluates the tangent top part on the fundamental class.

*True by definition.* MSC 57R75 (O- and SO-cobordism), 57R20, 55N22. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let Q be a rational power series with constant term 1. Its multiplicative sequence assigns to a real vector bundle the class ∏Q(zⱼ), where the total rational Pontryagin class is written formally as ∏(1+zⱼ). The genus of a closed oriented manifold is the top-degree part of this class for its tangent bundle, evaluated on the fundamental class.

**Problem.** The genus defined by a multiplicative sequence is multiplicative on products of manifolds. It vanishes on oriented boundaries.

**How the definition helps.** The class ∏Q(zⱼ) turns a direct sum of bundles into a product of classes, because a sum has the formal factors of both summands. The tangent bundle of M × N is the sum of the pulled-back tangent bundles, so its class is the product of their classes. Only the top-degree parts pair with \[M × N\] = \[M\] × \[N\], so the genus values multiply. On a boundary ∂W the class extends over W, and every class from W pairs to zero with \[∂W\] (our own calculation).

**Wikipedia:** [Genus of a multiplicative sequence](https://en.wikipedia.org/wiki/Genus_of_a_multiplicative_sequence). It says: “The conditions on Φ can be rephrased as saying that Φ is a ring homomorphism from the cobordism ring of manifolds (with additional structure) to another ring.”

**Sources:** none listed.

### The fixed points of a proper action form a submanifold

**Remember:** A smooth Lie group action of G on X is proper when the map (g,x) ↦ (g·x,x) is proper, meaning the preimage of every compact set is compact.

*Rules out counterexamples. Confidence: medium.* MSC 57S15 (Compact Lie groups of differentiable transformations), 57S20, 22F05. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A smooth action of a Lie group G on a manifold X is proper if the map (g,x) ↦ (g·x,x) is a proper map. A proper map is one for which the preimage of every compact set is compact.

**Problem.** Let a Lie group G act smoothly and properly on a manifold X. Then the fixed locus Xᴳ, the set of points fixed by every element of G, is a smooth submanifold.

**How the definition helps.** By the slice theorem, a proper action near a fixed point is equivalent to a linear representation V. So the fixed locus is locally the linear subspace Vᴳ. Without properness, let ℝ act on ℝ² by the flow of x²y²/(1 + x²y²)·∂/∂x (our own example). Its fixed points are the two axes, a cross, which is not a submanifold.

**nLab:** [fixed point space](https://ncatlab.org/nlab/show/fixed+point+space). It says: “Let X be a smooth manifold, G a Lie group and ρ : G × X → X a proper action by diffeomorphisms. Then the G-fixed locus Xᴳ ↪︎ X is a smooth submanifold.”

**Sources:**

- [Marja Kankaanrinta, Equivariant collaring, tubular neighbourhood and gluing theorems for proper Lie group actions, Algebraic &amp; Geometric Topology 7 (2007) 1–27](https://doi.org/10.2140/agt.2007.7.1)

### Link-homotopy turns every link into a closed pure braid with algebraic moves

**Remember:** A link-homotopy deforms an ordered oriented link in three-space so each component may pass through itself while distinct components never meet.

*Makes the theorem clean to state or prove.* MSC 57K10 (Knot theory), 20F36. arXiv math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A link-homotopy deforms an ordered oriented link through maps of circles into three-space in which each component may pass through itself but distinct components never meet.

**Problem.** Every ordered oriented link is link-homotopic to the closure of a pure braid, a braid whose strands each end where they start. Two pure braids have link-homotopic closures exactly when partial conjugations relate their classes in the homotopy braid group, the pure braids up to link-homotopy.

**How the definition helps.** Self-crossings erase the knotting within each component, so only the linking between components remains (our own explanation). The Habegger–Lin classification identifies closure classes with orbits of the homotopy braid group under partial conjugations.

**Paper or page:** [On braids and links up to link-homotopy](https://arxiv.org/abs/2210.01539), [On braids and links up to link-homotopy](https://arxiv.org/abs/2210.01539). It says: “Any n-component link is link-homotopic to the closure of an n-component pure braid.”

**Sources:**

- [E. Graff, On braids and links up to link-homotopy, arXiv:2210.01539 (2023)](https://arxiv.org/abs/2210.01539)
- [Habegger, Lin, The classification of links up to link-homotopy, J. Amer. Math. Soc. (1990)](https://doi.org/10.1090/s0894-0347-1990-1026062-0)

### Kuperberg's minimal surface lets Floer homology be defined for virtual knots

**Remember:** A virtual knot is a knot in a thickened closed oriented surface up to isotopy, diffeomorphisms, and handle stabilization; a minimal genus representative minimizes the surface’s genus.

*Makes the theorem clean to state or prove.* MSC 57K12 (Generalized knots (virtual knots, welded knots, quandles, etc.)). arXiv math.GT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A virtual knot is a knot in a thickened closed oriented surface, up to isotopy, surface diffeomorphisms and stabilization. Stabilization adds or removes a handle of the surface away from the knot. A minimal genus representative of a virtual knot is a representative whose surface has the least possible genus.

**Problem.** The authors' Heegaard Floer homology of knots in thickened surfaces changes under stabilization. Evaluated on Kuperberg's minimal genus representative, it is nevertheless an invariant of virtual knots.

**How the definition helps.** Kuperberg proved that each virtual knot has a minimal genus representative that is unique up to isotopy and surface diffeomorphism. So any invariant of knots in thickened surfaces, evaluated on that representative, is an invariant of virtual knots (our own explanation).

**Wikipedia:** [Virtual knot](https://en.wikipedia.org/wiki/Virtual_knot). It says: “a virtual knot is a generalization of knots in 3-dimensional Euclidean space, R³, to knots in thickened surfaces Σ × \[0,1\] modulo an equivalence relation called stabilization/destabilization.”

**Paper or page:** [New invariants for virtual knots via spanning surfaces](https://arxiv.org/abs/2207.08129), [New invariants for virtual knots via spanning surfaces](https://arxiv.org/abs/2207.08129). It says: “We also propose several constructions of Heegaard Floer homology for knots in thickened surfaces, and give examples why they are not stabilization invariant. However, we can define Floer homology for virtual knots by taking a minimal genus representative.”

**Sources:**

- [A. Juhász, L. H. Kauffman, E. Ogasa, New invariants for virtual knots via spanning surfaces, arXiv:2207.08129 (2024)](https://arxiv.org/abs/2207.08129)
- [Greg Kuperberg, What is a virtual link?, Algebr. Geom. Topol. 3 (2003)](https://doi.org/10.2140/agt.2003.3.587)

### Quandle colorings count surface-links once a generating set of moves is known

**Remember:** A quandle is a set with operation ∗ satisfying x∗x = x, bijective right shifts y ↦ y∗x, and (x∗y)∗z = (x∗z)∗(y∗z), used to color arcs of diagrams by fixed crossing and vertex rules.

*True by definition. Confidence: medium.* MSC 57K12 (Generalized knots (virtual knots, welded knots, quandles, etc.)), 57K45. arXiv math.GT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A quandle is a set Q with an operation ∗ such that x∗x = x and each map y ↦ y∗x is a bijection. It also satisfies (x∗y)∗z = (x∗z)∗(y∗z). A coloring of an oriented singular marked diagram assigns elements of Q to arcs by fixed rules at crossings and vertices.

**Problem.** The number of quandle colorings of an oriented singular marked diagram is an invariant of the oriented immersed surface-link that it presents.

**How the definition helps.** The quandle axioms mirror the diagram moves, so each generating move gives a bijection of colorings (our own summary). A generating set of moves joins any two diagrams of the same immersed surface-link, so the count is preserved.

**Paper or page:** [Minimal generating sets of moves for surfaces immersed in the four-space](https://arxiv.org/abs/2208.08244). It says: “The number of quandle colorings \#ColQ(D) of an oriented singular marked diagram D is an invariant of an oriented surface-link ℒ presented by D”

**Sources:**

- [M. Jabłonowski, Minimal generating sets of moves for surfaces immersed in the four-space, J. Knot Theory Ramifications (2023), arXiv:2208.08244](https://arxiv.org/abs/2208.08244)

### Rack axioms that copy Legendrian Reidemeister moves give an automatic invariant

**Remember:** A rack has bijective y ↦ y∗x and (x∗y)∗z = (x∗z)∗(y∗z); a generalized Legendrian rack adds right-commuting u, d with x∗u(y) = x∗d(y) = x∗y and u(d(x∗x)) = d(u(x∗x)) = x.

*True by definition.* MSC 57K12 (Generalized knots (virtual knots, welded knots, quandles, etc.)), 53D10. arXiv math.GT, math.SG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A rack is a set with an operation ∗ whose right translations y ↦ y∗x are bijections and which satisfies (x∗y)∗z = (x∗z)∗(y∗z). A generalized Legendrian rack adds maps u and d, for up and down cusps, that commute with right translations. They satisfy x∗u(y) = x∗d(y) = x∗y and u(d(x∗x)) = d(u(x∗x)) = x.

**Problem.** Each front diagram of an oriented Legendrian link presents a generalized Legendrian rack by generators and relations. Up to isomorphism, this rack is an invariant of the link up to Legendrian isotopy.

**How the definition helps.** Each oriented front move gives isomorphic rack presentations, because the axioms copy the moves (our own explanation). The Legendrian Reidemeister theorem connects fronts of isotopic links by these moves.

**Paper or page:** [Generalised Legendrian racks of Legendrian links](https://arxiv.org/abs/2301.06854), [Generalised Legendrian racks of Legendrian links](https://arxiv.org/abs/2301.06854). It says: “A generalised Legendrian rack is a rack equipped with a Legendrian structure, which is a pair of maps encoding the information of Legendrian Reidemeister moves together with up and down cusps in the front diagram of an oriented Legendrian link.”

**Sources:**

- [B. Karmakar, D. Saraf, M. Singh, Generalised Legendrian racks of Legendrian links, J. Topol. Anal. (2025), arXiv:2301.06854](https://arxiv.org/abs/2301.06854)
- [J. Świątkowski, On the isotopy of Legendrian knots, Ann. Global Anal. Geom. 10 (1992) 195-207](https://doi.org/10.1007/bf00136863)

### Virtual diagrams and knots in thickened surfaces define the same virtual knots

**Remember:** Virtual link diagrams have classical and virtual crossings up to Reidemeister moves and virtual-arc detours, matching thickened-surface links where a handle carries one virtual strand.

*True by definition.* MSC 57K12 (Generalized knots (virtual knots, welded knots, quandles, etc.)). arXiv math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A virtual link diagram marks each crossing as classical or virtual. Virtual isotopy is generated by classical Reidemeister moves and detours, which redraw an arc that meets only virtual crossings and mark every new crossing virtual. The surface link of a virtual diagram lives in a thickened surface, where an added handle carries one strand of each virtual crossing.

**Problem.** Two virtual link diagrams are virtually isotopic exactly when their surface links are equivalent. Equivalence allows isotopy in the thickened surface, orientation-preserving surface diffeomorphisms and handle stabilization.

**How the definition helps.** A detour only changes how the surface link is drawn in the plane, so it keeps the surface link (our own explanation). The correspondence theorem of Kauffman and of Carter, Kamada and Saito proves both directions.

**Paper or page:** [New invariants for virtual knots via spanning surfaces](https://arxiv.org/abs/2207.08129). It says: “Two virtual link diagrams are virtually isotopic if and only if their surface embeddings are equivalent up to isotopy in the thickened surfaces, orientation-preserving diffeomorphisms of the surfaces, and one-handle stabilizations and destabilizations.”

**Sources:**

- [A. Juhász, L. H. Kauffman, E. Ogasa, New invariants for virtual knots via spanning surfaces, arXiv:2207.08129 (2024)](https://arxiv.org/abs/2207.08129)

### Welded diagrams give Milnor invariants an exact diagrammatic meaning

**Remember:** Welded string links have classical and virtual crossings modulo extended Reidemeister moves, and wq-concordance adds surgery on w-trees of at least q tails to welded concordance.

*Makes the theorem clean to state or prove. Confidence: low.* MSC 57K12 (Generalized knots (virtual knots, welded knots, quandles, etc.)), 57K10. arXiv math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Welded string links are diagrams of strands with classical and virtual crossings, up to moves that extend the Reidemeister moves. A w-tree is a tree attached to such a diagram that encodes a pattern of crossings, and its degree counts its tails (our own summary). For q ≥ 1, wq-concordance is the equivalence generated by welded concordance and surgery along w-trees of degree at least q (our own summary).

**Problem.** Milnor invariants measure higher-order linking among the strands of a string link. Two classical string links have equal Milnor invariants through length q exactly when they are wq-concordant as welded string links (our own reading).

**How the definition helps.** Welded concordance and surgery on w-trees of degree at least q leave Milnor invariants through length q unchanged (our own explanation). Meilhan and Yasuhara's classification proves the converse, for classical string links viewed as welded string links.

**Paper or page:** [A diagrammatical characterization of Milnor invariants](https://arxiv.org/abs/2201.01499). It says: “we describe when two string links have equal Milnor invariants of length ≤ q and when a link has trivial Milnor invariants of lenght ≤ q. This will be done through the use of welded knot theory”

**Sources:**

- [B. Colombari, A diagrammatical characterization of Milnor invariants, arXiv:2201.01499 (2022)](https://arxiv.org/abs/2201.01499)

### Welded equivalence is the relation that Satoh's tube map respects

**Remember:** Welded equivalence is virtual equivalence plus swapping consecutive overcrossings on one overpassing strand; Satoh's tube map thickens diagrams to ribbon torus knots in four-space.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57K12 (Generalized knots (virtual knots, welded knots, quandles, etc.)), 57K45. arXiv math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Welded equivalence is virtual equivalence plus one extra move, which swaps two consecutive overcrossings along the same overpassing strand. Satoh's tube map thickens a diagram into a ribbon torus knot in four-space.

**Problem.** If two virtual diagrams are welded equivalent, the tube map sends them to isotopic ribbon torus knots. The knot group and knot quandle of a welded diagram equal those of its tube.

**How the definition helps.** In four-space each virtual move and the extra overcrossing move becomes an isotopy of tubes, so welded equivalent diagrams have isotopic tubes (our own). Satoh proved this, and he also showed that the tube has the same knot group and knot quandle as the diagram.

**Paper or page:** [Some generalizations of Satoh's Tube map](https://arxiv.org/abs/2103.08766), [Some generalizations of Satoh's Tube map](https://arxiv.org/abs/2103.08766). It says: “If K and K′ are w-equivalent, then Tube(K) and Tube(K′) are isotopic through a stable equivalence of ribbon links.”

**Sources:**

- [B. K. Winter, Some generalizations of Satoh's Tube map, arXiv:2103.08766 (2021)](https://arxiv.org/abs/2103.08766)
- [Satoh, Virtual knot presentation of ribbon torus-knots, J. Knot Theory Ramifications (2000)](https://doi.org/10.1142/s0218216500000293)

### A Jones polynomial for open curves agrees with the classical one

**Remember:** A linkoid is a link diagram allowing arc components with free endpoints, and it is link-type when disjoint closing arcs can pair the endpoints without meeting the diagram elsewhere.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57K14 (Knot polynomials), 57K12. arXiv math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A linkoid is a link diagram that may have arc components with free endpoints. It is link-type when disjoint closing arcs can join the paired endpoints without meeting the diagram elsewhere, so closing adds no crossings.

**Problem.** For a link-type linkoid, the Jones polynomial of Barkataki and Panagiotou equals the Jones polynomial of the link obtained by closing its arcs.

**How the definition helps.** Since closing adds no crossings, each smoothing of the linkoid matches one smoothing of the closed diagram, with the same writhe (our own explanation). The endpoint pairings count exactly the extra circles that closing creates. Theorem 3.1 then gives equal normalized brackets.

**Paper or page:** [The Jones polynomial of collections of open curves in 3-space](https://arxiv.org/abs/2205.03474). It says: “show that this is a well-defined single variable polynomial that is a topological invariant, which, for link-type linkoids, it coincides with that of the corresponding link.”

**Sources:**

- [K. Barkataki, E. Panagiotou, The Jones polynomial of collections of open curves in 3-space, arXiv:2205.03474 (2022)](https://arxiv.org/abs/2205.03474)
- [Panagiotou, Kauffman, Knot polynomials of open and closed curves, Proc. R. Soc. A (2020)](https://doi.org/10.1098/rspa.2020.0124)

### The normalized Markov trace gives a link invariant from braids

**Remember:** Using cyclic Temperley–Lieb trace tr with loop value δ = −A²−A⁻² and ρ mapping braid generator i to A·1+A⁻¹eᵢ, an n-strand braid β of writhe w gives J(β) = (−A³)⁻ʷ δⁿ⁻¹ tr(ρ(β)).

*True by definition. Confidence: medium.* MSC 57K14 (Knot polynomials), 20F36. arXiv math.GT, math.QA. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** On the Temperley–Lieb algebra, the normalized trace tr is cyclic and gives each closed loop the value δ = −A² − A⁻². The map ρ sends the i-th braid generator to A·1 + A⁻¹eᵢ, where eᵢ is the i-th generator of the algebra. For an n-strand braid β of writhe w, the corrected trace is J(β) = (−A³)⁻ʷ δⁿ⁻¹ tr(ρ(β)).

**Problem.** The corrected trace is independent of the braid chosen to close to a given oriented link. After the change of variable t = A⁻⁴ it equals the Jones polynomial.

**How the definition helps.** By Markov's theorem it is enough to check conjugation and stabilization. Cyclicity handles conjugation, and a positive or negative stabilization multiplies the scaled trace by −A³ or its inverse, which the writhe factor cancels (our own calculation). The bracket trace formula identifies J with the Jones polynomial after t = A⁻⁴.

**Wikipedia:** [Jones polynomial](https://en.wikipedia.org/wiki/Jones_polynomial). It says: “Take the braid word σ obtained previously from L and compute δⁿ⁻¹ tr ρ(σ) where tr is the Markov trace.”

**Sources:**

- [Vaughan F. R. Jones, A polynomial invariant for knots via von Neumann algebras, Bulletin of the AMS (1985)](https://doi.org/10.1090/s0273-0979-1985-15304-2)
- [Vaughan F. R. Jones, Hecke algebra representations of braid groups and link polynomials, Annals of Mathematics (1987)](https://doi.org/10.2307/1971403)

### Topologically slice knots have square determinants

**Remember:** A knot is topologically slice if it bounds a locally flat disk in the four-ball meeting the boundary sphere only in the knot, locally resembling a four-space plane or half-plane.

*Rules out counterexamples.* MSC 57K14 (Knot polynomials), 57K10. arXiv math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A knot is topologically slice if it bounds a locally flat disk in the four-ball that meets the boundary sphere exactly in the knot. Locally flat means that near each point the disk looks like a flat plane in four-space, or a half-plane at the boundary.

**Problem.** The absolute value of the Alexander polynomial at −1 is a square for every topologically slice knot.

**How the definition helps.** The Fox–Milnor theorem, which needs local flatness, writes the Alexander polynomial as f(t)f(1/t) up to a signed monomial. At t = −1 both factors equal f(−1), so the absolute value is a square (our own calculation). The trefoil, of determinant 3, bounds the cone on itself, a disk that is not locally flat at the cone point (our own counterexample).

**Wikipedia:** [Slice knot](https://en.wikipedia.org/wiki/Slice_knot). It says: “It follows that the knot's determinant (= Δ(−1)) is a square number.”

**Paper or page:** [Seifert forms and slice Euler characteristic of links](https://arxiv.org/abs/2405.14076v1). It says: “If L bounds a locally flat surface in B⁴ with Euler characteristic 1, then there exists F ∈ ℤ\[t\]”

**Sources:** none listed.

### Normalization cancels isolated surgery blowups

**Remember:** Reshetikhin–Turaev evaluation weights simple labels by quantum dimension, and normalized surgery value divides by ±1 unknot values u, v for each positive or negative linking eigenvalue.

*True by definition.* MSC 57K16 (Finite-type and quantum invariants, topological quantum field theories (TQFT)), 81T45. arXiv math.QA. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Reshetikhin–Turaev link evaluation colors each component of a framed link by the sum of simple labels weighted by quantum dimension. Let u and v be its values on isolated unknots of framing +1 and −1, both nonzero. The normalized Reshetikhin–Turaev surgery value divides the link evaluation by u for each positive and by v for each negative eigenvalue of the linking matrix.

**Problem.** The normalized Reshetikhin–Turaev surgery value is unchanged by adding or removing an isolated unknot of framing +1 or −1.

**How the definition helps.** An isolated unknot of framing +1 multiplies the evaluation by u and adds one positive eigenvalue, so the normalization divides out exactly that u. Framing −1 works the same way with v. Full surgery invariance also needs the separate handle-slide identity.

**Wikipedia:** [Reshetikhin–Turaev invariant](https://en.wikipedia.org/wiki/Reshetikhin%E2%80%93Turaev_invariant). It says: “the first and second bracket ensure that RTᵣ(Mₗ) is invariant under blowing up/down”

**Sources:**

- [Reshetikhin and Turaev, Invariants of 3-manifolds via link polynomials and quantum groups](https://link.springer.com/article/10.1007/BF01239527)

### Reduction on a circle gives the Verlinde formula from the fusion algebra

**Remember:** Reducing a 3D Reshetikhin–Turaev theory Z on S¹ gives the 2D theory W(Σ) = Z(Σ × S¹), whose circle algebra W(S¹) = Z(T²) is the Verlinde algebra, the complexified fusion ring.

*True by definition. Confidence: medium.* MSC 57K16 (Finite-type and quantum invariants, topological quantum field theories (TQFT)), 18M20, 81T45. arXiv math.QA, hep-th. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let Z be the 3D Reshetikhin–Turaev theory of a modular tensor category with simple objects 0, 1, …, r, where 0 is the unit. Its reduction on a circle is the 2D theory W with W(Σ) = Z(Σ × S¹). The circle algebra W(S¹) = Z(T²) is the Verlinde algebra, the complexified fusion ring.

**Problem.** The state space of the genus-g surface has dimension dim Z(Σ<sub>g</sub>) = Σᵢ S₀ᵢ<sup>(2−2g)</sup>, summed over the simple objects i. Here S is the unitary modular S-matrix of the category.

**How the definition helps.** The value of Σ × S¹ is the trace of the identity on Z(Σ), so dim Z(Σ<sub>g</sub>) = Z(Σ<sub>g</sub> × S¹) (our own explanation). So the dimension is the genus-g value of the 2D theory W, and the genus formula for semisimple Frobenius algebras applies (our own). The work moved into the Verlinde formula itself: the S-matrix diagonalizes fusion, so the idempotents have traces S₀ᵢ² (our own).

**nLab:** [Verlinde formula](https://ncatlab.org/nlab/show/Verlinde+formula). It says: “Generally, a Verlinde formula gives the dimension of a space of states of Chern-Simons theory for a given gauge group G.”

**Sources:**

- [N. Reshetikhin and V. G. Turaev, Invariants of 3-manifolds via link polynomials and quantum groups, Inventiones Mathematicae 103 (1991), 547–597](https://doi.org/10.1007/BF01239527)
- [E. Verlinde, Fusion rules and modular transformations in 2D conformal field theory, Nuclear Physics B 300 (1988), 360–376](https://doi.org/10.1016/0550-3213(88)90603-7)

### Vassiliev’s crossing difference makes top values depend on chord diagrams

**Remember:** A knot invariant extends via v(K×) = v(K₊) − v(K₋), has degree ≤ n when vanishing at n+1 double points, and a singular knot’s chord diagram pairs circle points joined by double points.

*True by definition.* MSC 57K16 (Finite-type and quantum invariants, topological quantum field theories (TQFT)). arXiv math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A knot invariant v extends to knots with double points by v(K×) = v(K₊) − v(K₋), the difference of the positive and negative resolutions. It has degree at most n if it vanishes on all knots with n + 1 double points. The chord diagram of a singular knot records which pairs of points on the circle its double points join.

**Problem.** For an invariant of degree at most n, its value on a singular knot with n double points depends only on the chord diagram.

**How the definition helps.** With n double points, a crossing change alters v by a value on n + 1 double points, which is zero (our own). Two singular knots with n double points and the same chord diagram are related by isotopy and ordinary crossing changes (our own). To see this, fix matching neighbourhoods of the double points, then move the connecting arcs, letting them cross away from those neighbourhoods (our own). So v takes the same value on both.

**nLab:** [Vassiliev invariant](https://ncatlab.org/nlab/show/Vassiliev+invariant). It says: “Let v be a Vassiliev invariant of degree ≤ n. Then the value of v on a singular knot with n distinct double points depends only on the chord diagram of the singular knot, and not on the knot itself.”

**Sources:**

- [Dror Bar-Natan, On the Vassiliev knot invariants, Topology (1995)](https://doi.org/10.1016/0040-9383(95)93237-2)
- [Joan S. Birman and Xiao-Song Lin, Knot polynomials and Vassiliev's invariants, Inventiones Mathematicae (1993)](https://doi.org/10.1007/BF01231287)

### Khovanov homology detects the unknot, which is not known for the Jones polynomial

**Remember:** Khovanov homology puts V = ⟨1, x⟩ on every circle of the 2ⁿ smoothings and takes the homology of signed merge and split differentials.

*Makes the theorem clean to state or prove.* MSC 57K18 (Homology theories in knot theory (Khovanov, Heegaard-Floer, etc.)), 57K10, 57R58. arXiv math.GT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Take a knot diagram with n crossings. Each crossing can be smoothed in two ways, so there are 2ⁿ smoothings, each a set of circles, at the corners of a cube. Let V be the free abelian group on 1 and x. A corner gets one tensor factor V for each circle. Along an edge two circles merge or one splits. A merge maps 1 ⊗ 1 to 1, 1 ⊗ x and x ⊗ 1 to x, and x ⊗ x to 0. A split maps 1 to 1 ⊗ x + x ⊗ 1 and x to x ⊗ x. With signs these maps give a differential, and Khovanov homology is its homology. The reduced version keeps the terms in which a marked circle carries x.

**Problem.** Khovanov homology does not depend on the diagram (Khovanov). A knot in the 3-sphere is the unknot exactly when its reduced Khovanov homology has rank 1 (Kronheimer and Mrowka). For the trefoil the rank is 3. It is not known whether the Jones polynomial, the graded Euler characteristic of Khovanov homology, detects the unknot.

**How the definition helps.** A homology group, unlike a polynomial, can start a spectral sequence, and the rank can only go down along it. Kronheimer and Mrowka build one from reduced Khovanov homology to instanton knot homology, which they identify with sutured instanton homology. That homology was known to have rank more than 1 for every nontrivial knot. Check: the unknot has a diagram with one circle, so its reduced complex is ℤ (our own check). The work is in gauge theory.

**Wikipedia:** [Khovanov homology](https://en.wikipedia.org/wiki/Khovanov_homology). It says: “Although the Khovanov homology detects the unknot, it is not yet known if the Jones polynomial does.”

**Paper or page:** [Khovanov homology is an unknot-detector](https://arxiv.org/abs/1005.4346). It says: “We prove that a knot is the unknot if and only if its reduced Khovanov cohomology has rank 1.”

**Sources:**

- [P. B. Kronheimer and T. S. Mrowka, Khovanov homology is an unknot-detector, Publications Mathématiques de l'IHÉS 113 (2011) 97–208](https://doi.org/10.1007/s10240-010-0030-y)
- [M. Khovanov, A categorification of the Jones polynomial, Duke Mathematical Journal 101 (2000) 359–426](https://doi.org/10.1215/S0012-7094-00-10131-7)

### Khovanov’s graded chain groups recover the Jones polynomial

**Remember:** Khovanov's chain complex puts V⊗ᵏ with q-degrees ±1 on a resolution of r 1-smoothings and k circles, at homological degree r − n₋ and q-shift r + n₊ − 2n₋.

*True by definition.* MSC 57K18 (Homology theories in knot theory (Khovanov, Heegaard-Floer, etc.)), 57K14. arXiv math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A resolution of a link diagram smooths each crossing in one of two ways, called 0 and 1, and leaves k circles. Khovanov's chain complex puts V⊗ᵏ at each resolution, where V has one basis element in q-degree 1 and one in q-degree −1. A resolution with r one-smoothings sits in homological degree r−n₋ with q-degree shifted by r+n₊−2n₋, for n₊ positive and n₋ negative crossings.

**Problem.** The graded Euler characteristic of unreduced Khovanov homology equals the Jones state sum normalized to give q + q⁻¹ on the unknot.

**How the definition helps.** The alternating sum of the graded dimensions of these groups is the writhe-corrected Kauffman bracket state sum, which gives the Jones polynomial (our own). Each resolution contributes (q + q⁻¹)ᵏ, with the sign of its homological degree and the power of its q-shift (our own). The graded Euler characteristic does not change on passing to homology (our own).

**Wikipedia:** [Khovanov homology](https://en.wikipedia.org/wiki/Khovanov_homology). It says: “The graded Euler characteristic of H(L) turns out to be the Jones polynomial of L.”

**Paper or page:** [A quantum algorithm for Khovanov homology](https://arxiv.org/abs/2501.12378v2). It says: “The graded Euler characteristic of C(K) is the unnormalized Jones polynomial of K.”

**Sources:**

- [Mikhail Khovanov, A categorification of the Jones polynomial, Duke Mathematical Journal (2000)](https://doi.org/10.1215/S0012-7094-00-10131-7)

### A simply connected complex of pants decompositions makes the mapping class group finitely presented

**Remember:** The pants complex has pants decompositions cutting S into three-holed spheres as vertices, one-curve moves as edges, and 2-cells along 3-, 4-, and 5-cycles.

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 20F05, 57M07. arXiv math.GT, math.GR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A pants decomposition of a closed orientable surface S is a maximal set of disjoint simple closed curves, up to isotopy (continuous deformation), none of which bounds a disk and no two of which are isotopic; it cuts S into spheres with three holes. The pants complex has the pants decompositions as vertices, an edge when an elementary move, which replaces one curve, takes one to the other, and 2-cells glued along certain short cycles of moves (of length 3, 4 and 5).

**Problem.** The mapping class group of a closed orientable surface, the group of its orientation-preserving homeomorphisms up to isotopy, is finitely presented. This means that finitely many generators and finitely many relations describe it.

**How the definition helps.** A group that acts on a connected and simply connected 2-dimensional complex with finitely many orbits of cells, finitely presented vertex stabilisers and finitely generated edge stabilisers is finitely presented (K. S. Brown's criterion; our own citation). The mapping class group acts on the complex because a homeomorphism takes a pants decomposition to a pants decomposition, and the stabiliser of a vertex, built from the twists about its curves and a finite group, is finitely presented. So the work went into one fact about curves on a surface: the complex is connected and simply connected. Hatcher and Thurston proved this for a close variant, the cut system complex, and Hatcher, Lochak and Schneps for the pants complex (our own attribution).

**Wikipedia:** [Mapping class group of a surface](https://en.wikipedia.org/wiki/Mapping_class_group_of_a_surface), [Pair of pants (mathematics)](https://en.wikipedia.org/wiki/Pair_of_pants_%28mathematics%29). It says: “One way to prove this theorem is to deduce it from the properties of the action of the mapping class group on the pants complex: the stabiliser of a vertex is seen to be finitely presented, and the action is cofinite.”

**Sources:**

- [Allen Hatcher and William Thurston, A presentation for the mapping class group of a closed orientable surface, Topology 19 (1980), 221–237](https://doi.org/10.1016/0040-9383(80)90009-9)

### An affine map of a translation surface with hyperbolic derivative is pseudo-Anosov by definition

**Remember:** A pseudo-Anosov map scales two preserved transverse measured foliations by λ &gt; 1 and 1/λ; a translation surface's affine map is polygon-wise affine with one derivative A.

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 37E30, 32G15. arXiv math.GT, math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A homeomorphism of a closed surface is pseudo-Anosov if it preserves two transverse measured foliations, which are families of curves with a way to measure distance across them, and multiplies this distance by λ for one foliation and by 1/λ for the other, for some λ &gt; 1. A translation surface is a surface glued from plane polygons by translations, and an affine automorphism of it is a homeomorphism that is an affine map in each polygon; its derivative is one matrix A.

**Problem.** Let an affine automorphism of a translation surface preserve orientation, and let its derivative A have \|trace A\| &gt; 2. Then the automorphism is pseudo-Anosov, and its stretch factor λ is the largest absolute value of an eigenvalue of A.

**How the definition helps.** The matrix A has two real eigenlines, with eigenvalues of absolute values λ &gt; 1 and 1/λ, and the straight lines parallel to each eigenline form a measured foliation of the surface, measured by the distance across the lines (our own). The automorphism maps each foliation to itself and multiplies the two distances by λ and 1/λ, which is the definition. Without the flat structure one must show that no power of the map can be deformed to the identity and that the map preserves no family of disjoint closed curves; the work moves into finding affine automorphisms, for example by Thurston's construction from two families of curves (our own).

**Wikipedia:** [Pseudo-Anosov map](https://en.wikipedia.org/wiki/Pseudo-Anosov_map), [Translation surface](https://en.wikipedia.org/wiki/Translation_surface). It says: “A homeomorphism f: S → S of a closed surface S is called pseudo-Anosov if there exists a transverse pair of measured foliations on S, F<sup>s</sup> (stable) and F<sup>u</sup> (unstable), and a real number λ &gt; 1 such that the foliations are preserved by f and their transverse measures are multiplied by 1/λ and λ.”

**Sources:**

- [W. P. Thurston, On the geometry and dynamics of diffeomorphisms of surfaces, Bulletin of the American Mathematical Society 19 (1988), no. 2, 417–431](https://doi.org/10.1090/S0273-0979-1988-15685-6)
- [W. A. Veech, Teichmüller curves in moduli space, Eisenstein series and an application to triangular billiards, Inventiones Mathematicae 97 (1989), no. 3, 553–583](https://doi.org/10.1007/BF01388890)

### Compactifying Teichmüller space to a ball turns the Nielsen–Thurston classification into a fixed-point argument

**Remember:** Teichmüller space T(S) is curvature −1 metrics on S up to isotopy, and its Thurston compactification closes their geodesic length functions on simple closed curves up to scale.

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 37E30, 30F60. arXiv math.GT, math.DS. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Let S be a closed orientable surface of genus g ≥ 2. Its Teichmüller space T(S) is the space of hyperbolic metrics on S, those of constant curvature −1, up to isotopy, which is deformation by homeomorphisms that can be moved continuously to the identity. The Thurston compactification sends each metric to the function that gives the geodesic length of every simple closed curve, viewed up to scale, and takes the closure of the image.

**Problem.** Every orientation-preserving mapping class of S, that is every orientation-preserving homeomorphism of S up to isotopy, is of finite order, reducible or pseudo-Anosov (Thurston). Reducible means that it preserves, up to isotopy, a nonempty finite set of disjoint and pairwise non-isotopic simple closed curves, none of which bounds a disk; pseudo-Anosov means that it stretches one measured foliation by a factor λ &gt; 1 and shrinks a transverse one by 1/λ.

**How the definition helps.** Thurston proved that the compactification is a closed ball of dimension 6g − 6 and that each mapping class acts on it by a homeomorphism, so Brouwer's fixed point theorem gives a fixed point. A fixed point inside T(S) gives a class of finite order. A fixed point on the boundary is a measured foliation, a family of curves that fills S with a width across the curves, which the class multiplies by a constant; if the foliation has a closed leaf the class is reducible, and otherwise one finds a second fixed point, a transverse foliation, and deduces that the class is pseudo-Anosov. The work went into the proof that the closure is a ball, and into this boundary case.

**Wikipedia:** [Thurston boundary](https://en.wikipedia.org/wiki/Thurston_boundary), [Nielsen–Thurston classification](https://en.wikipedia.org/wiki/Nielsen%E2%80%93Thurston_classification). It says: “The proof relies on the Brouwer fixed point theorem applied to the action of φ on the Thurston compactification 𝒯̄. If the fixed point is in the interior then the class is of finite order; if it is on the boundary and the underlying foliation has a closed leaf then it is reducible; in the remaining case it is possible to show that there is another fixed point corresponding to a transverse measured foliation, and to deduce the pseudo-Anosov property.”

**Sources:**

- [William P. Thurston, On the geometry and dynamics of diffeomorphisms of surfaces, Bulletin of the American Mathematical Society 19 (1988), 417–431](https://doi.org/10.1090/S0273-0979-1988-15685-6)
- [Albert Fathi, François Laudenbach and Valentin Poénaru, Thurston's Work on Surfaces, Princeton University Press (2012), translated from the 1979 French original](https://doi.org/10.1515/9781400839032)

### Comparing measured foliations by curve intersections puts them on the boundary of Teichmüller space

**Remember:** A measured foliation equips leaves with a transverse arc-width measure, and two are equivalent when their least total transverse measure agrees on every simple closed curve class.

*Makes the theorem clean to state or prove.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 30F60, 57R30. arXiv math.GT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A measured foliation on a closed surface S is a foliation by curves called leaves, with finitely many singular points, and a transverse measure, which gives a width to each arc that crosses the leaves. Its intersection number with a class of simple closed curves is the least total transverse measure of a curve in the class. Two measured foliations are equivalent when they have the same intersection number with every class.

**Problem.** For a closed surface of genus g ≥ 2, the boundary of Teichmüller space in Thurston's compactification is exactly the set of measured foliations up to equivalence and scale, and this set is a sphere of dimension 6g − 7. Teichmüller space is the space of metrics of constant curvature −1 on the surface up to isotopy, a continuous deformation.

**How the definition helps.** With this equivalence a measured foliation is, by definition, a function on the set of classes of curves, and a hyperbolic metric gives such a function too, through the lengths of its closed geodesics. So both lie in one space of functions, and it has a meaning that metrics converge to a foliation: after a change of scale, lengths converge to intersection numbers. The work went into the proof that the limits are exactly the foliations and form a sphere. It also went into the geometric meaning of equivalence, by isotopy and Whitehead moves, which collapse a leaf between two singular points.

**Wikipedia:** [Thurston boundary](https://en.wikipedia.org/wiki/Thurston_boundary). It says: “Two measured foliations are said to be equivalent if they define the same function on 𝒮 (there is a topological criterion for this equivalence via Whitehead moves).”

**Sources:**

- [Albert Fathi, François Laudenbach and Valentin Poénaru, Thurston's Work on Surfaces, Princeton University Press (2012), translated from the 1979 French original](https://doi.org/10.1515/9781400839032)
- [William P. Thurston, On the geometry and dynamics of diffeomorphisms of surfaces, Bulletin of the American Mathematical Society 19 (1988), 417–431](https://doi.org/10.1090/S0273-0979-1988-15685-6)

### Markings turn Nielsen realization into a fixed-point statement on Teichmüller space

**Remember:** Teichmüller space T(S) consists of marked hyperbolic surfaces (X, f: S → X) up to h∘f⁻¹ isotopic to an isometry, with mapping classes g acting by (X, f) ↦ (X, f∘g⁻¹).

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 30F60, 57M60. arXiv math.GT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The Teichmüller space T(S) of a closed orientable surface S of genus g ≥ 2 is the set of pairs (X, f), where X is a hyperbolic surface, one with a metric of constant curvature −1, and f: S → X is a homeomorphism, called a marking. Two pairs (X, f) and (Y, h) are the same point when h∘f<sup>-1</sup> is isotopic to an isometry, that is, can be deformed to one through homeomorphisms. A mapping class g, an orientation-preserving homeomorphism of S up to isotopy, acts by (X, f) ↦ (X, f∘g<sup>-1</sup>).

**Problem.** Every finite subgroup of the mapping class group of S fixes a point of T(S), which says exactly that the subgroup acts by isometries of some hyperbolic metric on S (Kerckhoff). Hence its order is at most 84(g − 1), by Hurwitz's bound for such isometry groups.

**How the definition helps.** By the definition of equal pairs, g fixes the point (X, f) exactly when f∘g∘f<sup>-1</sup> is isotopic to an isometry of X. In genus at least two an isometry that is isotopic to the identity is the identity, so the isometry is unique, and a common fixed point of a finite group G gives a copy of G inside the isometry group of X (our own reading of the definition). These isometries preserve orientation, so they are conformal automorphisms of a Riemann surface, and Hurwitz's bound applies. The work went into Kerckhoff's proof that a fixed point exists, which uses Thurston's earthquake deformations.

**Wikipedia:** [Nielsen realization problem](https://en.wikipedia.org/wiki/Nielsen_realization_problem), [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space), [Mapping class group of a surface](https://en.wikipedia.org/wiki/Mapping_class_group_of_a_surface). It says: “The mapping class group acts on Teichmüller space. An equivalent way of stating the question asks whether every finite subgroup of the mapping class group fixes some point of Teichmüller space.”

**Sources:**

- [Steven P. Kerckhoff, The Nielsen realization problem, Annals of Mathematics 117 (1983), 235–265](https://doi.org/10.2307/2007076)

### Markings with transversal curves give a locally finite model of the mapping class group

**Remember:** A marking adds to each pants-decomposition curve α<sub>i</sub> a transversal β<sub>i</sub> meeting α<sub>i</sub> minimally and no other α<sub>j</sub>, and the marking complex connects them by elementary moves.

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 20F65. arXiv math.GT, math.GR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A pants decomposition of a surface S is a maximal set of disjoint simple closed curves α<sub>1</sub>, …, α<sub>k</sub>, up to isotopy (continuous deformation), none of which bounds a disk and no two of which are isotopic. A marking adds to each α<sub>i</sub> a transversal curve β<sub>i</sub> that meets α<sub>i</sub> as few times as possible and meets no other α<sub>j</sub>. The marking complex has the markings as vertices and joins two of them when one elementary move takes one to the other.

**Problem.** For a surface S of finite type, a closed orientable surface with finitely many punctures, the marking complex is connected and locally finite, and the mapping class group of S acts on it with finite stabilisers and finitely many orbits. Hence the complex is quasi-isometric to the mapping class group (Masur and Minsky): distances in the two agree up to a bounded factor and a bounded error.

**How the definition helps.** The twists about the curves of a pants decomposition fix it, and they form an infinite group, so the complexes built from curves or from pants decompositions cannot be models of the mapping class group, the group of homeomorphisms of S up to isotopy. The twists do not fix the transversal curves, so only finitely many mapping classes fix a marking. A group that acts on a connected, locally finite graph with finite stabilisers and finitely many orbits is quasi-isometric to the graph (the Švarc–Milnor lemma; our own argument). The work went into the proof that elementary moves join any two markings.

**Wikipedia:** [Mapping class group of a surface](https://en.wikipedia.org/wiki/Mapping_class_group_of_a_surface). It says: “The markings complex is a complex whose vertices are markings of S, which are acted upon by, and have trivial stabilisers in, the mapping class group Mod(S). It is (in opposition to the curve or pants complex) a locally finite complex which is quasi-isometric to the mapping class group.”

**Sources:**

- [Howard A. Masur and Yair N. Minsky, Geometry of the complex of curves II: Hierarchical structure, Geometric and Functional Analysis 10 (2000), 902–974](https://doi.org/10.1007/PL00001643)

### Scaling two transverse measures keeps a pseudo-Anosov map from fixing any curve

**Remember:** A closed-surface homeomorphism is pseudo-Anosov when it preserves two transverse measured foliations and scales their transverse measures by λ and 1/λ for some λ &gt; 1.

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 37E30. arXiv math.GT, math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A measured foliation on a closed surface is a foliation by curves called leaves, with finitely many singular points, together with a transverse measure, which gives a width to each arc that crosses the leaves. A homeomorphism f of the surface is pseudo-Anosov if it preserves a transverse pair of measured foliations and multiplies their transverse measures by λ and 1/λ for some number λ &gt; 1.

**Problem.** No power f<sup>n</sup> with n ≠ 0 of a pseudo-Anosov map f takes an essential simple closed curve to a curve isotopic to it; essential means that the curve does not bound a disk. So f is never isotopic to a periodic map, or to a reducible map, one that preserves a finite set of disjoint essential curves.

**How the definition helps.** For a curve c, let m(c) be the least transverse measure of a curve isotopic to c, for the foliation whose measure f multiplies by λ. The definition gives m(f<sup>n</sup>(c)) = λ<sup>n·m</sup>(c), so if f<sup>n</sup>(c) is isotopic to c then m(c) = 0 (our own two-line argument). The work went into the lemma that m(c) &gt; 0 for every essential curve c. It holds because the foliations of a pseudo-Anosov map have no closed leaf and no leaf that joins two singular points.

**Wikipedia:** [Pseudo-Anosov map](https://en.wikipedia.org/wiki/Pseudo-Anosov_map), [Nielsen–Thurston classification](https://en.wikipedia.org/wiki/Nielsen%E2%80%93Thurston_classification). It says: “The three types in this classification are not mutually exclusive, though a pseudo-Anosov homeomorphism is never periodic or reducible.”

**Sources:**

- [Albert Fathi, François Laudenbach and Valentin Poénaru, Thurston's Work on Surfaces, Princeton University Press (2012), translated from the 1979 French original](https://doi.org/10.1515/9781400839032)
- [William P. Thurston, On the geometry and dynamics of diffeomorphisms of surfaces, Bulletin of the American Mathematical Society 19 (1988), 417–431](https://doi.org/10.1090/S0273-0979-1988-15685-6)

### Source–sink dynamics on Thurston's boundary let pseudo-Anosov classes play ping-pong

**Remember:** For genus ≥ 2, the Thurston boundary of Teichmüller space is measured foliations—curve families with transverse width—up to equivalence and scale under the mapping class group.

*True by definition.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 20F65, 20E05. arXiv math.GT, math.GR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A measured foliation on a closed surface S is a family of curves that fills S, with a notion of width across the curves. Teichmüller space is the space of metrics of constant curvature −1 on S up to deformation, and for genus at least two its Thurston boundary is the space of measured foliations up to equivalence and scale. The mapping class group, the group of homeomorphisms of S up to isotopy, acts on it by homeomorphisms.

**Problem.** Let f and g be pseudo-Anosov mapping classes with no common fixed point on the Thurston boundary; a pseudo-Anosov class stretches one measured foliation and shrinks a transverse one. Then for all large n the powers f<sup>n</sup> and g<sup>n</sup> generate a free group of rank two.

**How the definition helps.** On the boundary a pseudo-Anosov class has one attracting and one repelling fixed point, and its high powers push everything outside a small neighbourhood of the repelling point into a small neighbourhood of the attracting point. Choose disjoint neighbourhoods of the four fixed points of f and g; then the ping-pong lemma applies to f<sup>n</sup> and g<sup>n</sup> and gives a free group (our own summary). The work went into the proof of this source–sink behaviour. The same method gives the Tits alternative for mapping class groups (Ivanov, McCarthy).

**Wikipedia:** [Ping-pong lemma](https://en.wikipedia.org/wiki/Ping-pong_lemma), [Pseudo-Anosov map](https://en.wikipedia.org/wiki/Pseudo-Anosov_map), [Thurston boundary](https://en.wikipedia.org/wiki/Thurston_boundary), [Tits alternative](https://en.wikipedia.org/wiki/Tits_alternative). It says: “The ping-pong lemma is also used for studying Schottky-type subgroups of mapping class groups of Riemann surfaces, where the set on which the mapping class group acts is the Thurston boundary of the Teichmüller space.”

**Sources:**

- [John McCarthy, A "Tits-alternative" for subgroups of surface mapping class groups, Transactions of the American Mathematical Society 291 (1985), 583–612](https://doi.org/10.1090/S0002-9947-1985-0800253-8)

### Switch conditions turn measured laminations into points of a polyhedral cone

**Remember:** A train track meets smooth branches one-to-two with shared tangents at switches, and a weight system assigns weights ≥ 0 where the single branch equals the sum of the other two.

*True by definition. Confidence: medium.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 57R30. arXiv math.GT. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A train track on a surface is a graph of smooth curves, called branches, that meet at switches; at a switch three branches share one tangent line, one on one side and two on the other. A weight system gives each branch a number that is zero or more, so that at each switch the weight of the single branch equals the sum of the weights of the other two (the switch condition).

**Problem.** On a closed surface of genus g ≥ 2, take a train track whose complementary regions are not disks with fewer than three corners. The measured laminations carried by it correspond one-to-one to its weight systems, so they form a convex cone cut out by linear equations and the inequalities that weights are zero or more (Thurston; Penner and Harer). A measured lamination is a closed union of disjoint simple geodesics with a measure across them, and it is carried when its leaves run along the branches.

**How the definition helps.** The switch condition is linear, so the weight systems form a convex polyhedral cone by definition (our own remark). A weight system gives a lamination when each branch is replaced by a band of parallel leaves of that width, and the switch condition says that the bands fit at each switch. The work went into the converse, which the quoted text does not state: every measured lamination is carried by some track, and its weights determine it (our own summary of Penner and Harer). A maximal track has 18g − 18 branches and 12g − 12 switches, so its cone has dimension 6g − 6.

**Wikipedia:** [Train track (mathematics)](https://en.wikipedia.org/wiki/Train_track_%28mathematics%29), [Lamination (topology)](https://en.wikipedia.org/wiki/Lamination_%28topology%29). It says: “Weights must satisfy the following switch condition: The weight assigned to the ingoing branch at a switch should equal the sum of the weights assigned to the branches outgoing from that switch.”

**Sources:**

- [R. C. Penner and John L. Harer, Combinatorics of Train Tracks, Annals of Mathematics Studies 125, Princeton University Press (1992)](https://doi.org/10.1515/9781400882458)

### The curve complex gives the mapping class group a hyperbolic space to act on

**Remember:** The curve complex C(S) takes homotopy classes of essential simple closed curves—bounding no disk or once-punctured disk—as vertices, and disjoint collections as simplices.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 20F65, 20F67. arXiv math.GT, math.GR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The curve complex C(S) of a surface S has a vertex for each essential simple closed curve up to homotopy; essential means that the curve bounds neither a disk nor a disk with one puncture. A finite set of vertices spans a simplex when the curves can be made pairwise disjoint.

**Problem.** For a surface S of genus g with p punctures and 3g − 3 + p ≥ 2, the curve complex is a Gromov hyperbolic space (Masur and Minsky), and the mapping class group of S acts on it by isometries. With Bowditch's theorem that this action is acylindrical, the mapping class group, which is not a hyperbolic group, is acylindrically hyperbolic.

**How the definition helps.** A homeomorphism takes disjoint curves to disjoint curves, so the mapping class group, the group of homeomorphisms of S up to isotopy, acts on C(S) with no further proof. The group contains copies of ℤ<sup>2</sup>, generated by twists about two disjoint curves, and a hyperbolic group contains no such copy (our own remark). The complex is the space where hyperbolicity can be stated: Gromov hyperbolic means that all its triangles are uniformly thin. The work went into Masur and Minsky's proof of this, and into the proof that the action is acylindrical, a weak form of properness, which is due to Bowditch (our own attribution).

**Wikipedia:** [Curve complex](https://en.wikipedia.org/wiki/Curve_complex), [Acylindrically hyperbolic group](https://en.wikipedia.org/wiki/Acylindrically_hyperbolic_group), [Hyperbolic metric space](https://en.wikipedia.org/wiki/Hyperbolic_metric_space). It says: “While the mapping class group itself is not a hyperbolic group, the fact that C(S) is hyperbolic still has implications for its structure and geometry.”

**Sources:**

- [Howard A. Masur and Yair N. Minsky, Geometry of the complex of curves I: Hyperbolicity, Inventiones Mathematicae 138 (1999), 103–149](https://doi.org/10.1007/s002220050343)
- [Brian H. Bowditch, Tight geodesics in the curve complex, Inventiones Mathematicae 171 (2008), 281–300](https://doi.org/10.1007/s00222-007-0081-y)

### Using real curves, not isotopy classes, makes graph automorphisms the homeomorphisms

**Remember:** The fine curve graph has actual non-disk-bounding simple closed curves—not isotopy classes—as vertices, with edges connecting disjoint curves.

*Makes the theorem clean to state or prove.* MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)). arXiv math.GT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** The fine curve graph of a surface has one vertex for each actual essential simple closed curve (one that bounds no disc), not for each isotopy class. Two vertices are joined by an edge when the curves are disjoint.

**Problem.** For a closed orientable surface of genus at least two, its homeomorphism group is naturally isomorphic to the automorphism group of its fine curve graph.

**How the definition helps.** Every homeomorphism moves actual curves to actual curves and keeps disjoint curves disjoint, so it gives a graph automorphism (our own explanation). Long, Margalit, Pham, Verberne and Yao proved the converse: each graph automorphism comes from exactly one homeomorphism.

**Paper or page:** [Automorphisms of some variants of fine graphs](https://arxiv.org/abs/2210.05460), [Automorphisms of the fine 1-curve graph](https://arxiv.org/abs/2309.16041). It says: “Later Long, Margalit, Pham, Verberne and Yao proved that for a closed surface of genus g ⩾ 2, the automorphism group of the fine graph is naturally isomorphic to the homeomorphism group of the surface.”

**Sources:**

- [F. Le Roux, M. Wolff, Automorphisms of some variants of fine graphs, Algebr. Geom. Topol. 24 (2024) 4697-4730, arXiv:2210.05460](https://arxiv.org/abs/2210.05460)
- [Long, Margalit, Pham, Verberne, Yao, Automorphisms of the fine curve graph, Trans. Amer. Math. Soc. (2025)](https://doi.org/10.1090/tran/9374)
- [Bowden, Hensel, Webb, Quasi-morphisms on surface diffeomorphism groups, J. Amer. Math. Soc. (2021)](https://doi.org/10.1090/jams/981)

### Defining Haken manifolds by an incompressible surface makes every cut piece Haken again, giving a hierarchy

**Remember:** A Haken manifold is a compact orientable 3-manifold where every 2-sphere bounds a ball, containing an orientable properly embedded π₁-injective non-sphere, not a boundary-trivial disk.

*True by definition. Confidence: medium.* MSC 57K30 (General topology of 3-manifolds), 57M07. arXiv math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Haken manifold is a compact orientable irreducible 3-manifold (every embedded 2-sphere bounds a ball) that contains a properly embedded orientable incompressible surface. Incompressible means that the surface is not a sphere and that its fundamental group injects into that of the manifold; a disk counts only if its boundary bounds no disk in the boundary of the manifold.

**Problem.** Every Haken manifold has a hierarchy: a finite sequence of cuts along incompressible surfaces that ends in a disjoint union of 3-balls (Haken). Waldhausen used hierarchies to prove that closed Haken manifolds with isomorphic fundamental groups are homeomorphic.

**How the definition helps.** The definition gives the first cut, and the class is closed under cutting, so proofs can go by induction from 3-balls. Cutting along an incompressible surface keeps the pieces irreducible, and a piece with a boundary component that is not a sphere has infinite first homology, which gives a non-separating incompressible surface in it; a piece whose boundary consists of spheres is a ball. So every piece that is not a ball is Haken again. The work goes into Haken's theorem that the surfaces can be chosen so that the cutting stops after finitely many steps, which he proved with normal surface theory.

**Wikipedia:** [Haken manifold](https://en.wikipedia.org/wiki/Haken_manifold). It says: “Given an orientable Haken manifold M, by definition it contains an orientable, incompressible surface S.”

**Sources:**

- [Wolfgang Haken, Über das Homöomorphieproblem der 3-Mannigfaltigkeiten. I (1962)](https://doi.org/10.1007/BF01162369)
- [Friedhelm Waldhausen, On irreducible 3-manifolds which are sufficiently large (1968)](https://doi.org/10.2307/1970594)

### Homology cobordism turns homology cylinders into one group containing mapping classes

**Remember:** A homology cylinder over Σ is a compact oriented 3-manifold with two integral-homology-isomorphic Σ markings, cobordant via a compatible 4-manifold inducing homology isomorphisms.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57K30 (General topology of 3-manifolds), 57R90, 57K20. arXiv math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A homology cylinder over a surface Σ is a compact oriented 3-manifold whose boundary is marked by two copies of Σ, each inducing an integral homology isomorphism. When Σ has boundary, the two markings agree on it. Two cylinders are homology cobordant when a compact oriented 4-manifold, compatible with the markings, joins them by integral homology isomorphisms.

**Problem.** Homology cylinders over Σ, up to homology cobordism, form a group under stacking. Mapping cylinders give a homomorphism from the mapping class group, and for a punctured disk, string-link exteriors give one from the string link concordance group.

**How the definition helps.** Up to homology cobordism, a cylinder stacked with its upside-down copy is trivial, so stacking has inverses (our own summary of Garoufalidis and Levine). Mapping cylinders of mapping classes and exteriors of string links are homology cylinders, which gives the two homomorphisms (our own remark).

**Paper or page:** [Homology cobordism group of homology cylinders and invariants related to lower central series](https://arxiv.org/abs/2012.13165). It says: “The homology cobordism group of homology cylinders is a generalization of both the mapping class group of surfaces and the string link concordance group.”

**Sources:**

- [M. Song, Homology cobordism group of homology cylinders and invariants related to lower central series, arXiv:2012.13165 (2020)](https://arxiv.org/abs/2012.13165)
- [Garoufalidis, Levine, Tree-level invariants of three-manifolds, Massey products and the Johnson homomorphism, Proc. Sympos. Pure Math. 73 (2005)](https://doi.org/10.1090/pspum/073/2131016)

### At A = −1, skein relations become SL₂ trace identities

**Remember:** The Kauffman bracket skein algebra of Σ is spanned by framed links in Σ × \[0, 1\] multiplied by stacking, modulo L = A L₀ + A⁻¹ L∞ and trivial circle = −A² − A⁻².

*True by definition. Confidence: medium.* MSC 57K31 (Invariants of 3-manifolds (including skein modules, character varieties)), 57K16, 14D20. arXiv math.GT, math.QA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Kauffman bracket skein algebra of a surface Σ is spanned by framed links in Σ × \[0, 1\]. It uses the relation L = A L₀ + A⁻¹ L∞ at a crossing and the rule that a trivial circle equals −A² − A⁻². Multiplication stacks one link above the other.

**Problem.** At A = −1, the rule γ ↦ (ρ ↦ −tr ρ(γ)) is a map of algebras to functions on the SL₂(ℂ) character variety of π₁(Σ). Bullock showed that it is onto with nilpotent kernel, and Przytycki and Sikora showed that the kernel is zero.

**How the definition helps.** At A = −1 the skein relation reads L = −L₀ − L∞, and a trivial circle equals −2. After the sign change to −tr, this matches tr(a) tr(b) = tr(ab) + tr(ab⁻¹) for curves meeting once, and tr(I) = 2 (our own computation). So the map respects every relation. The work moves into showing that the map is onto and into computing its kernel.

**Wikipedia:** [Character variety](https://en.wikipedia.org/wiki/Character_variety). It says: “The skein module is roughly a deformation (or quantization) of the character variety.”

**Sources:**

- [D. Bullock, Rings of SL₂(ℂ)-characters and the Kauffman bracket skein module, Commentarii Mathematici Helvetici 72 (1997), 521–542](https://doi.org/10.1007/s000140050032)
- [J. H. Przytycki and A. S. Sikora, On skein algebras and SL₂(ℂ)-character varieties, Topology 39 (2000), 115–148](https://doi.org/10.1016/S0040-9383(98)00062-7)

### Evaluating pulled-back cocycles on the fundamental class makes Dijkgraaf–Witten triangulation-free

**Remember:** For finite G and ω ∈ H³(BG; U(1)), the Dijkgraaf–Witten invariant of a closed connected oriented 3-manifold M is (1/\|G\|) Σ\_φ ⟨φ\*ω, \[M\]⟩ over φ: π₁(M) → G.

*True by definition.* MSC 57K31 (Invariants of 3-manifolds (including skein modules, character varieties)), 20J06, 81T45. arXiv math.GT, hep-th. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Fix a finite group G and a class ω ∈ H³(BG; U(1)). For a closed, connected, oriented 3-manifold M, set Z(M) = (1/\|G\|) Σ\_φ ⟨φ\*ω, \[M\]⟩. The sum runs over homomorphisms φ: π₁(M) → G, each read as a map M → BG, and \[M\] is the fundamental class.

**Problem.** The Dijkgraaf–Witten value of a closed oriented 3-manifold is a topological invariant. It depends on the cocycle only through its cohomology class, and reversing the orientation of M replaces it by its complex conjugate.

**How the definition helps.** Each term pairs a cohomology class with a homology class, so no triangulation and no choice of cocycle enters (our own). Reversing orientation replaces \[M\] by −\[M\], which inverts each phase in U(1) (our own). The work moves into showing that the original sum of Dijkgraaf and Witten, over group labels on the edges of a triangulation, equals this formula. It also moves into the gluing laws proved by Freed and Quinn.

**nLab:** [Dijkgraaf-Witten theory](https://ncatlab.org/nlab/show/Dijkgraaf-Witten+theory). It says: “that sends a field φ to the evaluation of α(φ) on the fundamental class of Σ”

**Sources:**

- [R. Dijkgraaf and E. Witten, Topological gauge theories and group cohomology, Communications in Mathematical Physics 129 (1990), 393–429](https://doi.org/10.1007/BF02096988)
- [D. S. Freed and F. Quinn, Chern–Simons theory with finite gauge group, Communications in Mathematical Physics 156 (1993), 435–472](https://doi.org/10.1007/BF02096860)

### Factoring a modular centre makes Turaev–Viro equal RT(M) times RT(−M)

**Remember:** The Drinfeld centre 𝒵(𝒞) equips objects of 𝒞 with a natural pass-through for all objects, defining Turaev–Viro of 𝒞 as Reshetikhin–Turaev of 𝒵(𝒞), while 𝒞̄ reverses braiding.

*True by definition. Confidence: medium.* MSC 57K31 (Invariants of 3-manifolds (including skein modules, character varieties)), 18M20. arXiv math.GT, math.QA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Drinfeld centre 𝒵(𝒞) of a tensor category 𝒞 consists of the objects of 𝒞 with a natural way to pass every other object through them. Take the Turaev–Viro invariant of 𝒞 to be the Reshetikhin–Turaev invariant of 𝒵(𝒞). For a modular category 𝒞, write 𝒞̄ for 𝒞 with the reversed braiding.

**Problem.** For a modular category 𝒞 and a closed oriented 3-manifold M, with Turaev's normalization, TV\_𝒞(M) = RT\_𝒞(M) · RT\_𝒞(−M). For a unitary 𝒞 this is \|RT\_𝒞(M)\|², so the Turaev–Viro invariant is real, nonnegative and blind to orientation.

**How the definition helps.** For a modular category, Müger's theorem factors the centre as 𝒵(𝒞) ≃ 𝒞 ⊠ 𝒞̄, so the invariant of the centre factors too. The Reshetikhin–Turaev invariant of a product of two modular categories is the product of their invariants. Reversing the braiding gives the invariant of the oppositely oriented manifold −M (our own). The work moves into Müger's factorization of the centre and into the theorem that Turaev–Viro equals Reshetikhin–Turaev of the centre.

**nLab:** [Turaev-Viro model](https://ncatlab.org/nlab/show/Turaev-Viro+model). It says: “If 𝒞 is moreover a modular tensor category then there exists also the Reshetikhin-Turaev construction 3d TQFT. In this case the Turaev-Viro model is something like the "norm square" of the Reshetikhin-Turaev construction on 𝒞.”

**Sources:**

- [V. Turaev and A. Virelizier, Monoidal Categories and Topological Field Theory, Progress in Mathematics 322, Birkhäuser (2017)](https://doi.org/10.1007/978-3-319-49834-8)
- [M. Müger, From subfactors to categories and topology II. The quantum double of tensor categories and subfactors, Journal of Pure and Applied Algebra 180 (2003), 159–219](https://doi.org/10.1016/S0022-4049(02)00248-7)

### Flattened Rogers values give complex volume

**Remember:** A strong flattening uses log z + pπi, −log(1−z) + qπi, and minus their sum so both the edge logarithms and their parities sum to zero around edges and closed vertex-link normal paths.

*Makes the theorem clean to state or prove.* MSC 57K31 (Invariants of 3-manifolds (including skein modules, character varieties)), 33B30, 11G55. arXiv math.GT, math.NT. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** A flattening of a tetrahedron with shape z picks integers p, q and uses the edge logarithms log z + pπi, −log(1−z) + qπi and minus their sum. A strong flattening makes these signed logarithms sum to zero around each edge and along each closed normal path in a vertex link. Their parity must also sum to zero around edges and along every closed normal path.

**Problem.** Take an ordered ideal triangulation of a complete oriented cusped hyperbolic three-manifold of finite volume, with complete shapes and a strong flattening. Then the signed sum over tetrahedra of R = Li₂(z) + log(z)log(1−z)/2 + πi(p log(1−z)+q log z)/2 − π²/6 equals i·Vol − CS modulo π²ℤ, for the volume Vol and the Chern–Simons invariant CS in Neumann's convention.

**How the definition helps.** With every branch fixed by the flattening, complex volume becomes one sum of R over tetrahedra (our own terms). The lifted five-term relation makes this sum independent of the triangulation. Neumann identifies the sum with the Cheeger–Chern–Simons class.

**nLab:** [Bloch group](https://ncatlab.org/nlab/show/Bloch+group). It says: “when applied to a fundamental class \[X\] of a hyperbolic 3-manifold according to the above, then it yields its complex volume”

**Sources:**

- [Walter D. Neumann, Extended Bloch group and the Cheeger–Chern–Simons class (2004)](https://msp.org/gt/2004/8-1/gt-v8-n1-p10-p.pdf)

### For G-graded vector spaces the Turaev–Viro state sum counts flat G-labellings

**Remember:** The Turaev–Viro invariant sums edge-labelled 6j weights times quantum dimensions divided by D² per vertex, and in Vec<sub>G</sub><sup>ω</sup> simple objects are 1-dimensional δ<sub>g</sub> with δ<sub>g</sub> ⊗ δ<sub>h</sub> = δ<sub>gh</sub>.

*True by definition.* MSC 57K31 (Invariants of 3-manifolds (including skein modules, character varieties)), 18M20, 81T45. arXiv math.GT, math.QA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Turaev–Viro invariant of a triangulated closed 3-manifold labels the edges by simple objects of a spherical fusion category. It sums products of tetrahedron weights (6j symbols) and quantum dimensions, divided by the global dimension D² for each vertex. In Vec<sub>G</sub><sup>ω</sup>, the G-graded vector spaces with associator a 3-cocycle ω, the simple objects are the elements of G, each of dimension one, with δ<sub>g</sub> ⊗ δ<sub>h</sub> = δ<sub>gh</sub>.

**Problem.** For the category Vec<sub>G</sub><sup>ω</sup>, the Turaev–Viro invariant of a closed oriented 3-manifold equals its Dijkgraaf–Witten invariant with twist ω. With trivial twist and M connected, it is \|Hom(π₁(M), G)\| / \|G\|.

**How the definition helps.** A labelling counts only when each triangle has labels g, h and gh. So the allowed labellings are flat G-labellings, that is, simplicial maps to BG (our own). All dimensions are one, D² = \|G\|, and each tetrahedron weight is ω or its inverse on three edge labels (our own). Dividing by \|G\| per vertex removes the gauge changes at vertices, which leaves the Dijkgraaf–Witten state sum.

**nLab:** [Turaev-Viro model](https://ncatlab.org/nlab/show/Turaev-Viro+model). It says: “For G a finite group and 𝒞 = Vect<sub>G</sub> the category of G-graded vector spaces the Turaev-Viro model describes the G-Dijkgraaf-Witten theory, also the Levin-Wen model.”

**Sources:**

- [V. G. Turaev and O. Y. Viro, State sum invariants of 3-manifolds and quantum 6j-symbols, Topology 31 (1992), 865–902](https://doi.org/10.1016/0040-9383(92)90015-A)
- [J. W. Barrett and B. W. Westbury, Invariants of piecewise-linear 3-manifolds, Transactions of the American Mathematical Society 348 (1996), 3997–4022](https://doi.org/10.1090/S0002-9947-96-01660-1)

### Through the Drinfeld centre, Vec<sub>G</sub> and Rep G share Turaev–Viro invariants

**Remember:** The Turaev–Viro theory of a spherical fusion category 𝒞 is the Reshetikhin–Turaev theory of its modular Drinfeld centre 𝒵(𝒞), objects of 𝒞 with natural pass-throughs for all objects.

*True by definition.* MSC 57K31 (Invariants of 3-manifolds (including skein modules, character varieties)), 18M20. arXiv math.QA, math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Take the Turaev–Viro theory of a spherical fusion category 𝒞 to be the Reshetikhin–Turaev theory of its Drinfeld centre 𝒵(𝒞). An object of 𝒵(𝒞) is an object of 𝒞 with a natural way to pass every other object through it. Müger's theorem says that 𝒵(𝒞) is modular.

**Problem.** Spherical fusion categories with equivalent Drinfeld centres give the same Turaev–Viro invariants of closed 3-manifolds. In particular, G-graded vector spaces and representations of a finite group G give the same invariants.

**How the definition helps.** In this description the invariant depends on 𝒞 only through 𝒵(𝒞), so equivalent centres give equal invariants (our own). The work moves into the theorem of Turaev and Virelizier that the state sum of 𝒞 equals the surgery invariant of 𝒵(𝒞). It also moves into the equivalence 𝒵(Vec<sub>G</sub>) ≃ 𝒵(Rep G), which is the Morita equivalence of the two categories.

**Wikipedia:** [Müger's theorem](https://en.wikipedia.org/wiki/M%C3%BCger%27s_theorem), [Modular tensor category](https://en.wikipedia.org/wiki/Modular_tensor_category). It says: “the Turaev–Viro model with input spherical fusion category 𝒞 is equivalent to the Reshetikhin-Turaev model with input modular tensor category 𝒵(𝒞).”

**Sources:**

- [V. Turaev and A. Virelizier, Monoidal Categories and Topological Field Theory, Progress in Mathematics 322, Birkhäuser (2017)](https://doi.org/10.1007/978-3-319-49834-8)
- [M. Müger, From subfactors to categories and topology II. The quantum double of tensor categories and subfactors, Journal of Pure and Applied Algebra 180 (2003), 159–219](https://doi.org/10.1016/S0022-4049(02)00248-7)

### Transfer removes spurious two-torsion

**Remember:** The extended pre-Bloch group is generated by \[z, p, q\] for shape z ∉ {0, 1} and branch integers p, q, modulo lifted five-term and transfer \[z, p, q\] + \[z, r, s\] = \[z, p, s\] + \[z, r, q\].

*Rules out counterexamples.* MSC 57K31 (Invariants of 3-manifolds (including skein modules, character varieties)), 11G55, 33B30. arXiv math.GT, math.NT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The extended pre-Bloch group is generated by symbols \[z,p,q\], a shape z outside {0,1} with two integers that fix logarithm branches. Its relations are Neumann's lifted five-term relations and the transfer relation \[z,p,q\]+\[z,r,s\] = \[z,p,s\]+\[z,r,q\]. The transfer relation lets two symbols with the same shape swap their second integers.

**Problem.** The map from Neumann’s group with only the lifted five-term relations to the extended pre-Bloch group has kernel cyclic of order two. Its generator is \[z,1,1\]+\[z,0,0\]−\[z,1,0\]−\[z,0,1\], independent of z.

**How the definition helps.** The transfer relation with p, q, r, s equal to 1, 1, 0, 0 sets \[z,1,1\]+\[z,0,0\]−\[z,1,0\]−\[z,0,1\] to zero (our own). Without transfer this element is nonzero of order two (our own). Neumann's Proposition 7.2 shows that all transfer relations together generate exactly that class (our own).

**nLab:** [Bloch group](https://ncatlab.org/nlab/show/Bloch+group). It says: “Accordingly H₃ᵍʳᵖ(♭ PSL(2,ℂ), ℤ) itself is also called the extended Bloch group”

**Sources:**

- [Walter D. Neumann, Extended Bloch group and the Cheeger–Chern–Simons class (2004)](https://msp.org/gt/2004/8-1/gt-v8-n1-p10-p.pdf)

### Twisted Alexander polynomials detect fibred 3-manifolds where the ordinary one fails

**Remember:** For N, φ ∈ H¹(N; ℤ), and finite quotient α: π₁N ↠ G, the twisted Alexander polynomial is the order of H₁(N; ℤ\[G\]\[t, t⁻¹\]) up to ±t<sup>k</sup>, with g acting by α(g)t<sup>φ(g)</sup>.

*Makes the theorem clean to state or prove.* MSC 57K31 (Invariants of 3-manifolds (including skein modules, character varieties)), 57K14. arXiv math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let N be a 3-manifold, φ an integral first cohomology class, and α a finite quotient, a homomorphism from π₁N onto a finite group G. A loop g acts on ℤ\[G\]\[t,t⁻¹\] by α(g) times t raised to φ(g). The twisted Alexander polynomial is the order of the first homology of N with these coefficients, a polynomial defined up to sign and powers of t.

**Problem.** Let N be a compact, orientable, irreducible 3-manifold with empty or toroidal boundary, and let φ be a nonzero primitive integral first cohomology class. Then N fibres over the circle with class φ exactly when every finite quotient α gives a monic twisted Alexander polynomial of one prescribed degree.

**How the definition helps.** Each finite quotient gives one necessary test of fibering (our own explanation), and Friedl and Vidussi prove that passing all the tests is sufficient. For quotient G, the prescribed degree is \|G\| times the Thurston norm of φ plus (1+b₃(N)) times the divisibility of φ restricted to ker α.

**Paper or page:** [Twisted Alexander polynomials detect fibered 3-manifolds](https://arxiv.org/abs/0805.1234). It says: “In this paper we show that the conditions on twisted Alexander polynomials are not only necessary but also sufficient for a 3-manifold to be fibered.”

**Sources:**

- [S. Friedl, S. Vidussi, Twisted Alexander polynomials detect fibered 3-manifolds, Ann. of Math. (2) 173 (2011) 1587-1643, arXiv:0805.1234](https://arxiv.org/abs/0805.1234)

### Weighting labels by quantum dimension lets the Kirby colour absorb handle slides

**Remember:** In a ribbon fusion category, the Kirby colour is ω = Σᵢ dᵢ Vᵢ summing simple objects Vᵢ weighted by their quantum dimensions dᵢ, used to colour framed link components in surgery.

*True by definition. Confidence: medium.* MSC 57K31 (Invariants of 3-manifolds (including skein modules, character varieties)), 18M15. arXiv math.GT, math.QA. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** In a ribbon fusion category with simple objects Vᵢ of quantum dimension dᵢ, the Kirby colour is ω = Σᵢ dᵢ Vᵢ. The surgery formula colours every component of a framed link by ω and evaluates the link as a number.

**Problem.** The ω-coloured evaluation of a framed link does not change under a handle slide, the Kirby move that slides one component over another. With a correction for the other Kirby move, this gives an invariant of closed 3-manifolds.

**How the definition helps.** In the Grothendieck ring, ω · \[X\] = d(X) ω for every object X (our own computation). The reason is that Σᵢ dᵢ Nᵢⱼᵏ = dⱼ dₖ for the fusion multiplicities Nᵢⱼᵏ. So an ω-coloured loop absorbs any strand fused into it, which is the algebraic content of a slide. The work moves into the graphical sliding lemma, which uses semisimplicity to split two parallel strands.

**Wikipedia:** [Reshetikhin–Turaev invariant](https://en.wikipedia.org/wiki/Reshetikhin%E2%80%93Turaev_invariant), [Kirby calculus](https://en.wikipedia.org/wiki/Kirby_calculus). It says: “the third bracket ensures that RT<sub>r</sub>(M<sub>L</sub>) is invariant under handle sliding (second Kirby move).”

**Sources:**

- [N. Reshetikhin and V. G. Turaev, Invariants of 3-manifolds via link polynomials and quantum groups, Inventiones Mathematicae 103 (1991), 547–597](https://doi.org/10.1007/BF01239527)
- [R. Kirby, A calculus for framed links in S³, Inventiones Mathematicae 45 (1978), 35–56](https://doi.org/10.1007/BF01406222)

### Antisymmetric classes forget orientation

**Remember:** The antisymmetric Bloch class is β⁻ = (β − conj(β))/2, where β is the rational Bloch class summing signed ideal tetrahedron shapes and conjugation acts shape-wise.

*Makes the theorem clean to state or prove.* MSC 57K32 (Hyperbolic 3-manifolds), 52B45. arXiv math.GT, math.KT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For an oriented complete cusped hyperbolic three-manifold of finite volume, the antisymmetric Bloch class is β⁻ = (β−conj(β))/2. Here β is the rational Bloch class, the signed sum of ideal tetrahedron shapes, and conjugation acts on each shape.

**Problem.** Reversing the orientation preserves β⁻. This part of the Bloch invariant gives the class for cutting and reassembling polyhedra when reflections are allowed.

**How the definition helps.** Reversing orientation negates the fundamental class and conjugates each shape, so it sends β to −conj(β) and leaves β⁻ unchanged (our own). Identifying β⁻ with the class for cutting and reassembling with reflections uses the scissors congruence theorem of Dupont and Sah (our own).

**nLab:** [scissors congruence](https://ncatlab.org/nlab/show/scissors+congruence). It says: “The scissors congruence group 𝒫(X, G) where G is a subgroup of the group of isometries of X, is the free abelian group on symbols \[P\], for all polytopes in X modulo the relations”

**Paper or page:** [Chern-Simons invariants of hyperbolic three-manifolds, mixed Tate motives, and motivic path torsor of augmented character varieties](https://arxiv.org/abs/2502.11950v1). It says: “The element ∑ᵢ\[zᵢ\] of ℬ(ℂ) is independent of the choice of ideal triangulation of M; we denote it by β(M).”

**Sources:**

- [Walter D. Neumann, Realizing arithmetic invariants of hyperbolic 3-manifolds (2011)](https://doi.org/10.1090/conm/541/10687)
- [Walter D. Neumann and Jun Yang, Bloch invariants of hyperbolic 3-manifolds (1999)](https://doi.org/10.1215/S0012-7094-99-09602-3)

### Conjugate volumes classify scissors classes

**Remember:** The Borel regulator vector lists signed Bloch-class volumes at one embedding per nonreal pair of K; stably scissors congruent means cut-and-reassemble equal after adding one polyhedron.

*Makes the theorem clean to state or prove.* MSC 57K32 (Hyperbolic 3-manifolds), 52B45, 19F27. arXiv math.GT, math.KT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let K be a conjugation-stable number field that contains the invariant trace fields of two hyperbolic three-manifolds, which are generated by squared holonomy traces. The Borel regulator vector lists the signed volumes of a manifold's rational Bloch class under the nonreal embeddings of K, one per conjugate pair. Two manifolds are stably scissors congruent if they are cut-and-reassemble equivalent after adding the same polyhedron to both.

**Problem.** Suppose every embedding of K ∩ ℝ into ℂ has real image. Then two complete oriented hyperbolic three-manifolds of finite volume are stably scissors congruent exactly when their Borel regulator vectors agree.

**How the definition helps.** The vector records the volume at every complex place, so Neumann's criterion becomes an equality test (our own). His theorem says stable scissors congruence holds exactly when the vector difference comes from a Bloch class over K ∩ ℝ. Borel's rank theorem gives that totally real field a rational Bloch group of rank zero, so the only such difference is zero (our own).

**nLab:** [Bloch group](https://ncatlab.org/nlab/show/Bloch+group). It says: “Now the point is that restricted to the Bloch group proper the Borel regulator is injective.”

**Sources:**

- [Walter D. Neumann, Realizing arithmetic invariants of hyperbolic 3-manifolds (2011)](https://doi.org/10.1090/conm/541/10687)

### Defining geometric finiteness by the convex core makes finite-volume hyperbolic 3-manifolds geometrically finite

**Remember:** A hyperbolic 3-manifold ℍ³/Γ is geometrically finite when the points of injectivity radius ≥ ε in its convex core—the Γ-quotient of the limit-set convex hull—form a compact set.

*True by definition. Confidence: medium.* MSC 57K32 (Hyperbolic 3-manifolds), 30F40, 22E40. arXiv math.GT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Let M = ℍ<sup>3</sup>/Γ be a complete hyperbolic 3-manifold. Its convex core is the quotient by Γ of the convex hull of the limit set of Γ: the smallest convex subset of ℍ<sup>3</sup> that contains every geodesic with both ends in the set where orbits of Γ accumulate on the sphere at infinity. M is geometrically finite if the thick part of the convex core is compact, where the thick part consists of the points at which the injectivity radius, the radius of the largest embedded ball centred at the point, is at least a fixed small constant ε.

**Problem.** Every complete hyperbolic 3-manifold of finite volume is geometrically finite.

**How the definition helps.** For a manifold of finite volume the limit set is the whole sphere, so the convex hull is all of ℍ<sup>3</sup> and the convex core is the manifold itself (our own). Its thick part is compact, because disjoint embedded balls of radius ε/2 each use a fixed amount of volume, so only finitely many fit (our own). No fundamental polyhedron has to be found. The work moved to the theorem that this definition agrees in dimension 3 with the older one, a fundamental polyhedron with finitely many sides; in dimension 4 and above the article notes that such polyhedra can have infinitely many sides.

**Wikipedia:** [Hyperbolic 3-manifold](https://en.wikipedia.org/wiki/Hyperbolic_3-manifold), [Geometric finiteness](https://en.wikipedia.org/wiki/Geometric_finiteness). It says: “A hyperbolic 3-manifold is said to be geometrically finite if it contains a convex submanifold (its convex core) onto which it retracts, and whose thick part is compact (note that all manifolds have a convex core, but in general it is not compact).”

**Sources:**

- [B. H. Bowditch, Geometrical finiteness for hyperbolic groups, Journal of Functional Analysis 113 (1993), 245–317](https://doi.org/10.1006/jfan.1993.1052)
- [L. V. Ahlfors, Fundamental polyhedrons and limit point sets of Kleinian groups, Proceedings of the National Academy of Sciences 55 (1966), 251–254](https://doi.org/10.1073/pnas.55.2.251)

### Ending laminations give degenerate ends an invariant, so hyperbolic 3-manifolds can be classified

**Remember:** The ending lamination of a 3-manifold end S × \[0, ∞) is the support in measured laminations of the limit of simple closed curves whose closed geodesics exit every compact set.

*Makes the theorem clean to state or prove.* MSC 57K32 (Hyperbolic 3-manifolds), 30F40, 57K20. arXiv math.GT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A geodesic lamination on a hyperbolic surface S is a closed subset that is a disjoint union of simple geodesics. Let an end of a hyperbolic 3-manifold, that is, one of the ways to go to infinity in it, have the form S × \[0, ∞), and suppose that some sequence of simple closed curves on S has closed geodesic representatives in the 3-manifold that leave every compact set through this end. The ending lamination of the end is the support of the limit of these curves in the space of measured laminations, the geodesic laminations that carry a transverse measure.

**Problem.** A complete hyperbolic 3-manifold with finitely generated fundamental group is determined up to isometry by its topology and its end invariants. The end invariant is a Riemann surface at infinity for each end that flares out (a geometrically finite end) and an ending lamination for each other end (a degenerate end).

**How the definition helps.** A degenerate end has no Riemann surface at infinity, so before this definition there was no invariant to attach to it and the classification could not be stated. The work is in two places. One is the proof that the support of the limit does not depend on the sequence of curves, by Thurston and Bonahon (our own). The other is the theorem itself, proved by Minsky and by Brock, Canary and Minsky for surface groups, and extended to all finitely generated groups with the tameness theorem of Agol and of Calegari and Gabai, which says that every end has the product form S × \[0, ∞) (our own).

**Wikipedia:** [Ending lamination theorem](https://en.wikipedia.org/wiki/Ending_lamination_theorem). It says: “When the volume is infinite the fundamental group is not enough to determine the manifold: one also needs to know the hyperbolic structure on the surfaces at the "ends" of the manifold, and also the ending laminations on these surfaces.”

**Sources:**

- [W. P. Thurston, Three dimensional manifolds, Kleinian groups and hyperbolic geometry, Bulletin of the American Mathematical Society 6 (1982), 357–381](https://doi.org/10.1090/S0273-0979-1982-15003-0)
- [Y. Minsky, The classification of Kleinian surface groups, I: models and bounds, Annals of Mathematics 171 (2010), 1–107](https://doi.org/10.4007/annals.2010.171.1)
- [J. Brock, R. Canary, Y. Minsky, The classification of Kleinian surface groups, II: The Ending Lamination Conjecture, Annals of Mathematics 176 (2012), 1–149](https://doi.org/10.4007/annals.2012.176.1.1)

### Extended classes retain Chern–Simons torsion

**Remember:** The extended complex Bloch group is the third integral homology of discrete PSL(2, ℂ), retaining a torsion subgroup ℚ/ℤ that the ordinary Bloch group kills.

*Rules out counterexamples.* MSC 57K32 (Hyperbolic 3-manifolds), 57R20. arXiv math.GT, math.KT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The extended complex Bloch group is the third integral homology of PSL(2, ℂ) with the discrete topology. It keeps a subgroup ℚ/ℤ of finite-order elements that the ordinary Bloch group kills.

**Problem.** The Cheeger–Chern–Simons class assigns an additive complex value modulo π²ℤ to each extended Bloch class. This assignment cannot descend to the ordinary Bloch group.

**How the definition helps.** The Cheeger–Chern–Simons value sees the finite-order elements that the ordinary Bloch group discards (our own). Neumann's dilogarithm formula sends the element of order two to π²/2 modulo π²ℤ, but any map through the ordinary group sends it to zero (our own).

**nLab:** [Bloch group](https://ncatlab.org/nlab/show/Bloch+group). It says: “There is a group homomorphism ĉ : H₃(♭PSL(2, ℂ), ℤ) → ℂ/π²ℤ”

**Sources:**

- [Walter D. Neumann, Extended Bloch group and the Cheeger–Chern–Simons class (2004)](https://doi.org/10.2140/gt.2004.8.413)

### Finite volume gives hyperbolic rigidity

**Remember:** A finite-volume hyperbolic manifold is a complete Riemannian manifold of constant sectional curvature −1 and finite total volume.

*Rules out counterexamples.* MSC 57K32 (Hyperbolic 3-manifolds). arXiv math.GT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A finite-volume hyperbolic manifold is a complete Riemannian manifold of constant sectional curvature −1 whose total volume is finite.

**Problem.** Mostow–Prasad rigidity: complete connected hyperbolic three-manifolds of finite volume without boundary are isometric if their fundamental groups are isomorphic.

**How the definition helps.** Finite volume excludes the quotients of hyperbolic three-space by a translation along one geodesic (our own example). These all have fundamental group ℤ and infinite volume, but different translation lengths give different shortest geodesics, so they are not isometric. Mostow–Prasad rigidity proves the finite-volume statement.

**nLab:** [Mostow rigidity theorem](https://ncatlab.org/nlab/show/Mostow+rigidity+theorem). It says: “then this structure is unique up to isometry, and in fact it is uniquely determined already by the fundamental group π₁(Σ).”

**Wikipedia:** [Mostow rigidity theorem](https://en.wikipedia.org/wiki/Mostow_rigidity_theorem). It says: “There is also a rich theory of deformation spaces of hyperbolic structures on infinite volume manifolds in three dimensions.”

**Sources:**

- [Gopal Prasad, Strong rigidity of Q-rank 1 lattices (1973).](https://doi.org/10.1007/bf01418789)

### Five-term relations absorb retriangulation

**Remember:** The rational pre-Bloch group has generators \[z\] for z ∈ ℂ ∖ {0, 1}, the Möbius image of a fourth ideal vertex after 0, ∞, 1, modulo alternating sums of five-point deletions.

*True by definition.* MSC 57K32 (Hyperbolic 3-manifolds), 52B45. arXiv math.GT, math.KT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The rational pre-Bloch group has one generator \[z\] for each complex z outside {0,1}, the shape of an ordered ideal tetrahedron. The shape is the fourth vertex after a Möbius map sends the first three to 0, ∞, 1. The relations say that for any five distinct ordered ideal points, the alternating sum of the five tetrahedra made by deleting one point is zero.

**Problem.** A bipyramid with five distinct vertices at infinity splits into either two or three tetrahedra. With the induced vertex orders and orientation signs, both subdivisions give the same sum in this space, the rational pre-Bloch group.

**How the definition helps.** The two subdivisions of the bipyramid are the two signed halves of this alternating sum, so the relation says exactly that they agree (our own). No volume calculation is needed (our own).

**Paper or page:** [Chern-Simons invariants of hyperbolic three-manifolds, mixed Tate motives, and motivic path torsor of augmented character varieties](https://arxiv.org/abs/2502.11950v1). It says: “The element ∑ᵢ\[zᵢ\] of ℬ(ℂ) is independent of the choice of ideal triangulation of M”

**Sources:**

- [Walter D. Neumann, Extended Bloch group and the Cheeger–Chern–Simons class (2004)](https://doi.org/10.2140/gt.2004.8.413)

### Flattenings linearize local edge equations

**Remember:** A flattening of an ideal tetrahedron with shape z shifts the logarithms of z, 1/(1−z), and 1−1/z by integer multiples of πi so the three edge-pair values sum to zero.

*Makes the theorem clean to state or prove.* MSC 57K32 (Hyperbolic 3-manifolds), 19E99. arXiv math.GT, math.KT. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A flattening of an ideal tetrahedron with shape z, the cross-ratio of its four vertices, gives its three opposite-edge pairs logarithms of z, 1/(1−z) and 1−1/z. Each is shifted by an integer multiple of πi, chosen so the three values sum to zero.

**Problem.** Five distinct ordered points at infinity span five ideal tetrahedra, and any three of these share one edge. Flattenings of three with zero signed logarithm sum at that edge extend uniquely to all five with zero signed sum at every edge.

**How the definition helps.** With the shapes fixed, each edge condition is a linear equation in the integer shifts (our own). Neumann's Lemma 3.5 solves these equations. The single condition at the common edge of the first three tetrahedra suffices, and the rest determine both missing flattenings.

**nLab:** [Bloch group](https://ncatlab.org/nlab/show/Bloch+group). It says: “Accordingly H₃ᵍʳᵖ(♭PSL(2, ℂ), ℤ) itself is also called the extended Bloch group”

**Sources:**

- [Walter D. Neumann, Extended Bloch group and the Cheeger–Chern–Simons class (2004)](https://doi.org/10.2140/gt.2004.8.413)

### Holonomy classes scale under covers

**Remember:** The Bloch class β(M) of a closed oriented hyperbolic 3-manifold pushes its fundamental class forward via holonomy into the third integral homology of discrete PSL(2, ℂ) modulo torsion.

*True by definition.* MSC 57K32 (Hyperbolic 3-manifolds), 19D55. arXiv math.GT, math.KT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Bloch class β(M) of a closed oriented hyperbolic three-manifold pushes its fundamental class forward under holonomy, the map sending loops to isometries. It lands in the third integral homology of the discrete group PSL(2, ℂ), taken modulo elements of finite order.

**Problem.** If N → M is an orientation-preserving covering of degree d between closed oriented hyperbolic three-manifolds with the lifted metric, then β(N) = dβ(M).

**How the definition helps.** β is a pushforward of the fundamental class, so the covering formula follows from composition (our own). A degree-d covering sends \[N\] to d\[M\], and the holonomy of N factors through that of M. The Bloch–Wigner theorem identifies this quotient with the usual group of tetrahedron symbols (our own).

**nLab:** [Bloch group](https://ncatlab.org/nlab/show/Bloch+group). It says: “The fundamental class of a hyperbolic 3-manifold X canonically gives an element in the Bloch group”

**Sources:**

- [Walter D. Neumann, Extended Bloch group and the Cheeger–Chern–Simons class (2004)](https://doi.org/10.2140/gt.2004.8.413)

### Log shifts absorb Rogers monodromy

**Remember:** Neumann's corrected Rogers value is R(z) + πi(p log(1−z) + q log z)/2 − π²/6 for R(z) = Li₂(z) + log(z)log(1−z)/2, using integers p, q for πi-shifts of log z and −log(1−z).

*Makes the theorem clean to state or prove.* MSC 57K32 (Hyperbolic 3-manifolds), 33B30. arXiv math.GT, math.KT. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Neumann's corrected Rogers value is R(z) + πi(p log(1−z) + q log z)/2 − π²/6, where R(z) = Li₂(z) + log(z)log(1−z)/2 and z lies outside {0, 1}. The integers p and q record which branches of log z and −log(1−z) are in use, in steps of πi.

**Problem.** The corrected value is single-valued modulo π²ℤ on Neumann’s logarithm cover of ℂ minus 0 and 1.

**How the definition helps.** Going around a loop changes p or q, and the correction terms absorb the jump of R (our own). So each point of the cover gets one value modulo π², since counterclockwise around 0 leaves −qπ² and clockwise around 1 leaves pπ². Neumann computes both changes by continuing the dilogarithm around the loops.

**nLab:** [Bloch group](https://ncatlab.org/nlab/show/Bloch+group). It says: “This is called the Cheeger-Simons class.”

**Sources:**

- [Walter D. Neumann, Extended Bloch group and the Cheeger–Chern–Simons class (2004)](https://doi.org/10.2140/gt.2004.8.413)

### Mapping tori explain mutation invariance

**Remember:** The ordinary Bloch class of a closed oriented hyperbolic 3-manifold pushes its fundamental class via holonomy into integral H₃ of discrete PSL(2, ℂ) modulo finite-order elements.

*True by definition.* MSC 57K32 (Hyperbolic 3-manifolds), 19D55. arXiv math.GT, math.KT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The ordinary Bloch class of a closed oriented hyperbolic three-manifold pushes its fundamental class forward under holonomy, the map sending loops to isometries. It lands in the third integral homology of the discrete group PSL(2, ℂ), modulo all elements of finite order.

**Problem.** Cut along an essential embedded two-sided surface and reglue by a finite-order isometry of its neighborhood that preserves orientation and sides. This generalized mutation preserves the ordinary Bloch class.

**How the definition helps.** Mutation changes the homology class only by the class of a mapping torus of the finite-order symmetry, and the quotient discards finite-order elements (our own). A finite cover of that mapping torus is a surface times a circle, whose holonomy kills the circle, so its class vanishes. Hence the mapping torus class has finite order.

**nLab:** [Bloch group](https://ncatlab.org/nlab/show/Bloch+group). It says: “The fundamental class of a hyperbolic 3-manifold X canonically gives an element in the Bloch group”

**Sources:**

- [Walter D. Neumann, Realizing arithmetic invariants of hyperbolic 3-manifolds (2011)](https://doi.org/10.1090/conm/541/10687)

### Meridian flattenings remove filling corrections

**Remember:** A filling flattening shifts tetrahedron log shapes by πi multiples so triple, edge, cusp, and meridian log sums and edge/loop parity sums vanish.

*Makes the theorem clean to state or prove.* MSC 57K32 (Hyperbolic 3-manifolds). arXiv math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A flattening shifts two shape logarithms of each tetrahedron by integer multiples of πi and picks the third so the three sum to zero. For a filled manifold, signed log sums vanish around edges and along closed normal paths in unfilled vertex links. They also vanish along normal loops that contract in added solid tori, and parity sums vanish around edges and along every closed normal path.

**Problem.** For Neumann's degree-one triangulation of a hyperbolic Dehn filling, such flattenings exist. Their signed tetrahedron sum is the filled manifold's extended Bloch class.

**How the definition helps.** A meridian bounds a disc in the added solid torus, so requiring zero sum along it absorbs the filling correction into the tetrahedron sum (our own). Old flattenings carried through the filling leave a meridian sum of 2πi and need a separate term for the core geodesic. Neumann's Theorem 14.7 builds the adjusted flattenings and identifies their sum with the manifold's class.

**nLab:** [Bloch group](https://ncatlab.org/nlab/show/Bloch+group). It says: “Accordingly H₃ᵍʳᵖ(♭PSL(2, ℂ), ℤ) itself is also called the extended Bloch group”

**Sources:**

- [Walter D. Neumann, Extended Bloch group and the Cheeger–Chern–Simons class (2004)](https://doi.org/10.2140/gt.2004.8.413)

### Pleated surfaces are intrinsically hyperbolic, so the Euler characteristic fixes their area

**Remember:** A pleated surface is a length-preserving map from a complete hyperbolic surface to a hyperbolic 3-manifold sending a geodesic arc through each point to a geodesic arc.

*True by definition. Confidence: medium.* MSC 57K32 (Hyperbolic 3-manifolds), 57K20. arXiv math.GT, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A pleated surface in a hyperbolic 3-manifold M is a map f from a complete hyperbolic surface S to M that preserves the lengths of paths, such that every point of S lies in the interior of a geodesic arc of S that f sends to a geodesic arc of M. The image may be bent along geodesics, but the metric on the domain S is hyperbolic by definition.

**Problem.** Let f: S → M be a pleated surface whose domain S has finite area. Then the area of S, which is the area of the image measured along the surface, is exactly 2π\|χ(S)\|, that is, 4π(g − 1) for a closed surface of genus g, whatever the 3-manifold M and however the surface is bent.

**How the definition helps.** The definition puts a hyperbolic metric on the domain and asks the map to preserve path lengths, so the area is that of a hyperbolic surface, and the Gauss–Bonnet theorem gives 2π\|χ(S)\| (our own). For a general smooth surface in M the area is not fixed by the topology. The work moved to existence: one must show that a map of a surface into M that is injective on fundamental groups, and sends no non-peripheral curve to a parabolic element, can be deformed to a pleated surface, and that each boundary component of the convex core, the smallest convex part of M that carries all its closed geodesics, is one (Thurston; our own summary).

**Wikipedia:** [Pleated surface](https://en.wikipedia.org/wiki/Pleated_surface). It says: “More precisely, a pleated surface is an isometry from a complete hyperbolic surface S to a hyperbolic 3-fold such that every point of S is in the interior of a geodesic that is mapped to a geodesic.”

**Sources:**

- [R. D. Canary, D. B. A. Epstein, P. Green, Notes on notes of Thurston, chapter Pleated surfaces, in Fundamentals of Hyperbolic Manifolds, Cambridge University Press (2006), 89–116](https://doi.org/10.1017/CBO9781139106986.009)
- [F. Bonahon, Bouts des variétés hyperboliques de dimension 3, Annals of Mathematics 124 (1986), 71–158](https://doi.org/10.2307/1971388)

### Pseudo-Anosov gluing gives hyperbolic bundles

**Remember:** A pseudo-Anosov surface map preserves two transverse measured foliations with finitely many prong singularities, stretching one by λ &gt; 1 and shrinking the other by 1/λ.

*Rules out counterexamples.* MSC 57K32 (Hyperbolic 3-manifolds), 57K20. arXiv math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A pseudo-Anosov map of a surface preserves two transverse measured foliations, which have finitely many prong singularities. It stretches one foliation by a factor λ &gt; 1 and shrinks the other by 1/λ.

**Problem.** Let the surface be closed and oriented with genus at least two. The mapping torus of an orientation-preserving pseudo-Anosov map, the surface times an interval with ends glued by the map, is hyperbolic.

**How the definition helps.** No power of the map fixes an essential simple closed curve up to isotopy, so the mapping torus has no essential torus (our own remark). Thurston's hyperbolization theorem for fibered manifolds then gives the metric. The identity gluing gives the surface times a circle, which is excluded (our own example). There a curve times the circle gives a subgroup ℤ², which no closed hyperbolic three-manifold group has.

**Paper or page:** [Cusp geometry of fibered 3-manifolds](https://arxiv.org/abs/1108.5748v2). It says: “For every orientation-preserving, pseudo-Anosov homeomorphism φ : F → F, the mapping torus Mφ is a hyperbolic 3–manifold”

**Sources:** none listed.

### Relative classes record cusp boundaries

**Remember:** The relative holonomy class maps the truncated core's fundamental class of a one-cusped finite-volume hyperbolic 3-manifold into H₃(PSL(2,ℂ), (ℂ,+)) via holonomy.

*Rules out counterexamples.* MSC 57K32 (Hyperbolic 3-manifolds), 20J06. arXiv math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Take a one-cusped oriented complete finite-volume hyperbolic three-manifold, and cut off the cusp to leave a compact core with boundary torus. Its relative holonomy class is the image of the core's fundamental class, relative to the torus, in the integral relative homology H₃(G,P). Here G = PSL(2,ℂ) is discrete, and P = (ℂ,+) is the translation subgroup into which holonomy sends the cusp group after conjugation.

**Problem.** For an oriented basis of torus loops with translations a and b, the boundary of this class is a ∧ b. In the figure-eight knot complement this boundary is nonzero, so the class cannot come from absolute homology H₃(G).

**How the definition helps.** Relative homology keeps the boundary torus, which an absolute cycle cannot have (our own). The boundary map sends the class to the torus, which gives a ∧ b in H₂(P;ℤ). In the figure-eight knot complement a and b span a lattice in ℂ, so a ∧ b is nonzero (our own).

**nLab:** [Bloch group](https://ncatlab.org/nlab/show/Bloch+group). It says: “The fundamental class of a hyperbolic 3-manifold X canonically gives an element in the Bloch group”

**Sources:**

- [Walter D. Neumann, Extended Bloch group and the Cheeger–Chern–Simons class (2004)](https://doi.org/10.2140/gt.2004.8.413)
- [Christian K. Zickert, The volume and Chern–Simons invariant of a representation (2009)](https://doi.org/10.1215/00127094-2009-058)

### The projective modulus fits mutation

**Remember:** The projective Chern–Simons invariant of a complete oriented finite-volume cusped hyperbolic 3-manifold evaluates a characteristic class on holonomy in ℝ modulo π².

*Rules out counterexamples.* MSC 57K32 (Hyperbolic 3-manifolds), 57R20. arXiv math.GT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The projective Chern–Simons invariant of an oriented complete cusped hyperbolic three-manifold of finite volume is a real number modulo π², not 2π². It comes from evaluating a characteristic class on the holonomy, the isometries representing loops.

**Problem.** Cutting along an essential embedded thrice-punctured sphere and regluing by the mutation involution, of order two, changes the projective Chern–Simons invariant by π²/2 modulo π². Neither lift of this change modulo 2π² has order two.

**How the definition helps.** The mutation involution has order two, and modulo π² the jump π²/2 also has order two, so the modulus fits the mutation (our own). Modulo 2π², doubling either lift gives π², which is nonzero. Neumann proves the mutation formula and exhibits the jump with the two orientations of the Whitehead link complement.

**nLab:** [Bloch group](https://ncatlab.org/nlab/show/Bloch+group). It says: “This is called the Cheeger-Simons class.”

**Sources:**

- [Walter D. Neumann, Realizing arithmetic invariants of hyperbolic 3-manifolds (2011)](https://doi.org/10.1090/conm/541/10687)

### The skinning map turns the gluing of hyperbolic 3-manifolds into a fixed-point problem on Teichmüller space

**Remember:** For a compact 3-manifold N with π₁-injective boundary, the skinning map sends X ∈ T(∂N) to the opposite Riemann surfaces at infinity of the boundary covers.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57K32 (Hyperbolic 3-manifolds), 30F60, 30F40. arXiv math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let N be a compact 3-manifold whose boundary surfaces inject on fundamental groups, and consider the complete hyperbolic metrics on its interior whose ends flare out to Riemann surfaces at infinity (geometrically finite structures without cusps). Such a structure is fixed by a point X of the Teichmüller space T(∂N), the space of marked complex structures on the boundary, which records the Riemann surfaces at infinity. For each boundary component, the covering space of the hyperbolic manifold that belongs to it is the quotient of hyperbolic 3-space by a quasi-Fuchsian group, a deformed surface group, and it has two Riemann surfaces at infinity: one is the component of X, and the skinning map σ sends X to the collection of the other ones.

**Problem.** Let τ be an orientation-reversing involution of ∂N that glues the boundary to itself, and let M = N/τ. If the composite τ∘σ has a fixed point X in T(∂N), then the hyperbolic structure on N with boundary data X glues up to a complete hyperbolic structure on M.

**How the definition helps.** A fixed point says that, on each pair of boundary components glued by τ, the surface seen from outside one component is exactly the surface that the other component carries. This is the matching condition under which the two groups fit together by Maskit's combination theorems, which glue discrete groups along matching subgroups (our own). So a problem about 3-manifolds becomes a fixed-point problem for one map of a finite-dimensional space. The work moved to the existence of the fixed point when M is atoroidal, which means that every embedded torus that injects on fundamental groups is parallel to the boundary: Thurston proved it, with the bounded image theorem in the main case where N has no essential annuli, and McMullen gave another proof by showing that the skinning map contracts (our own summary of the sources).

**Wikipedia:** [Hyperbolization theorem](https://en.wikipedia.org/wiki/Hyperbolization_theorem). It says: “By induction one assumes that the interior of N has a hyperbolic structure, and the problem is to modify it so that it can be extended to the boundary of N and glued together. Thurston showed that this follows from the existence of a fixed point for a map of Teichmuller space called the skinning map.”

**Sources:**

- [C. McMullen, Iteration on Teichmüller space, Inventiones Mathematicae 99 (1990), 425–454](https://doi.org/10.1007/BF01234427)
- [J.-P. Otal, Thurston's hyperbolization of Haken manifolds, Surveys in Differential Geometry 3 (1996), 77–194](https://doi.org/10.4310/sdg.1996.v3.n1.a2)

### Trace fields fix conjugate volumes

**Remember:** The invariant trace field of a complete oriented finite-volume cusped hyperbolic 3-manifold is generated over ℚ by squared traces of determinant-one holonomy matrices.

*True by definition.* MSC 57K32 (Hyperbolic 3-manifolds), 19F27. arXiv math.GT, math.KT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The invariant trace field k of a complete oriented cusped hyperbolic three-manifold of finite volume is generated over ℚ by squared holonomy traces, using determinant-one matrices. The rational Bloch invariant, the signed sum of tetrahedron shapes, is represented over k.

**Problem.** Fix an embedding of k into ℂ. Every extension to a field containing k and the shapes gives the same signed volume for the embedded class.

**How the definition helps.** Once the class lives over k, two extensions of an embedding of k agree on it, so they give the same volume (our own). Individual tetrahedra may need a larger field, but the descent theorem places their total over k.

**Paper or page:** [Chern-Simons invariants of hyperbolic three-manifolds, mixed Tate motives, and motivic path torsor of augmented character varieties](https://arxiv.org/abs/2502.11950v1). It says: “Moreover, the image of β(M) in ℬ(ℂ) ⊗ ℚ lies in ℬ(k(M)) ⊗ ℚ.”

**Sources:**

- [Dong Uk Lee, Chern-Simons invariants of hyperbolic three-manifolds, mixed Tate motives, and motivic path torsor of augmented character varieties (2025), Theorem 2.4.1](https://arxiv.org/abs/2502.11950v1)

### Transfer kills spurious two-torsion

**Remember:** The extended pre-Bloch group pairs tetrahedron shapes z with integer πi-shifts p, q in \[z;p,q\], modulo log-matched five-term and equal-shape second-shift swap relations.

*Rules out counterexamples.* MSC 57K32 (Hyperbolic 3-manifolds), 19D55. arXiv math.GT, math.KT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** In the extended pre-Bloch group, a symbol \[z;p,q\] is a tetrahedron shape z with integers p, q that shift two shape logarithms by multiples of πi. The relations are five-term relations with matching logarithms around each edge, and transfer: two symbols with the same shape may swap their second shifts.

**Problem.** In Neumann’s projective extended pre-Bloch group, omitting transfer adds a cyclic summand of order two. Its generator is \[z;1,1\] + \[z;0,0\] − \[z;1,0\] − \[z;0,1\].

**How the definition helps.** Swapping second shifts turns \[z;1,1\] + \[z;0,0\] into \[z;1,0\] + \[z;0,1\], so transfer makes the generator zero (our own). Without transfer, the product pq modulo two detects this element. Neumann proves that it generates exactly the extra summand.

**nLab:** [Bloch group](https://ncatlab.org/nlab/show/Bloch+group). It says: “Accordingly H₃ᵍʳᵖ(♭PSL(2, ℂ), ℤ) itself is also called the extended Bloch group”

**Sources:**

- [Walter D. Neumann, Extended Bloch group and the Cheeger–Chern–Simons class (2004)](https://doi.org/10.2140/gt.2004.8.413)

### Algebra monodromy detects loops of Legendrian knots that are smoothly contractible

**Remember:** The monodromy of a loop of Legendrian knots at K is the Chekanov–Eliashberg algebra automorphism of K induced up to homotopy by following the loop.

*Makes the theorem clean to state or prove.* MSC 57K33 (Contact structures in 3 dimensions), 53D42. arXiv math.SG, math.GT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A loop of Legendrian knots is a path of Legendrian knots that starts and ends at one knot K. Along each path the Chekanov–Eliashberg algebra, built on the crossings of the Lagrangian projection, changes by an explicit map. So a loop induces an automorphism of the algebra of K, its monodromy, well defined up to homotopy.

**Problem.** A loop of Legendrian knots whose monodromy is not homotopic to the identity cannot be contracted through Legendrian knots. Kálmán found such loops that can be contracted through smooth knots, and some braid loops even have monodromy of infinite order.

**How the definition helps.** A contractible loop has monodromy homotopic to the identity, so any other monodromy obstructs contraction (our own). The invariance proof already gives a map along each path, so the monodromy needs no new construction (our own). The work lies in showing that homotopic loops give homotopic maps, and in computing the map for a chosen loop (our own).

**Wikipedia:** [Legendrian knot](https://en.wikipedia.org/wiki/Legendrian_knot). It says: “This Chekanov-Eliashberg invariant yields an invariant for loops of Legendrian knots by considering the monodromy of the loops. This has yielded noncontractible loops of Legendrian knots which are contractible in the space of all knots.”

**Paper or page:** [Braid Loops with infinite monodromy on the Legendrian contact DGA](https://arxiv.org/abs/2101.02318). It says: “The purple-box Legendrian loop ϑ : S¹ → ℒ(Λ) induces a DGA map 𝒜(L\_ϑ) : 𝒜(Λ) → 𝒜(Λ) of infinite order.”

**Sources:**

- [Kálmán, Contact homology and one parameter families of Legendrian knots, Geometry &amp; Topology (2005)](https://doi.org/10.2140/gt.2005.9.2013)

### Allowing stabilization by paired generators makes the Chekanov algebra a Legendrian invariant

**Remember:** Differential graded algebras are stable tame isomorphic when adding pairs e, e′ with ∂e = e′ lets elementary one-generator maps identify them.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57K33 (Contact structures in 3 dimensions), 53D42. arXiv math.SG, math.GT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** Two differential graded algebras are stable tame isomorphic when, after adding pairs of generators e, e′ with ∂e = e′, they become isomorphic. The isomorphism must be a composition of elementary changes, each altering one generator. The added pairs have zero homology.

**Problem.** The Chekanov–Eliashberg algebra of a Legendrian knot, built on the crossings of its Lagrangian projection, is a Legendrian isotopy invariant up to stable tame isomorphism. Its homology is therefore an invariant too.

**How the definition helps.** The Reidemeister move that creates two crossings adds two generators, which a change of generators turns into a pair with ∂e = e′ (our own). So the algebra is not invariant up to isomorphism, but it is once such pairs are allowed, and homology does not change (our own). The moves come from Theorem 2.3 of the paper: Lagrangian projections of Legendrian isotopic knots are related by Legendrian Reidemeister moves.

**Paper or page:** [Persistent Legendrian contact homology in ℝ³](https://arxiv.org/abs/2312.09144), [Persistent Legendrian contact homology in ℝ³](https://arxiv.org/abs/2312.09144). It says: “Let (𝒜\_Λ, ∂\_Λ) be a filtered Chekanov-Eliashberg DGA, and let (S<sub>k</sub>𝒜\_Λ, ∂\_Λ) be its grading-k stabilization, with additional generators denoted e<sub>k</sub> and e<sub>k−1</sub>.”

**Sources:**

- [Chekanov, Differential algebra of Legendrian links, Inventiones Mathematicae (2002)](https://doi.org/10.1007/s002220200212)

### An overtwisted complement makes classical invariants classify loose Legendrian knots

**Remember:** A Legendrian knot in an overtwisted contact 3-manifold is loose when its complement contains an overtwisted disk, and non-loose when tight.

*Rules out counterexamples. Confidence: medium.* MSC 57K33 (Contact structures in 3 dimensions), 57K10. arXiv math.GT, math.SG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Legendrian knot in an overtwisted contact 3-manifold is loose when its complement is also overtwisted, that is, when the complement contains an overtwisted disk. A knot whose complement is tight is called non-loose.

**Problem.** Loose Legendrian knots in one contact 3-manifold, of one knot type and bounding surfaces, are determined up to contactomorphism by their Thurston–Bennequin and rotation numbers. This fails once non-loose knots are allowed.

**How the definition helps.** A loose knot has an overtwisted complement, where Eliashberg's classification reduces the question to homotopy data that equal invariants make match (our own). Without the condition this fails: (S³, ξ₁) holds a non-loose and a loose unknot, both with tb = 2 and rot = 1 (our own). A contactomorphism keeps the complement overtwisted or tight, so none maps one knot to the other (our own).

**Paper or page:** [Contact surgery numbers](https://arxiv.org/abs/2201.00157). It says: “U is the non-loose unknot with (tb(U), rot(U)) = (2, ±1)”

**Sources:**

- [Etnyre, On knots in overtwisted contact structures, Quantum Topology 4 (2013), 229–264](https://doi.org/10.4171/QT/39)
- [Etnyre, Kegel, Onaran, Contact surgery numbers (2023)](https://arxiv.org/abs/2201.00157)

### Augmentations linearize the Chekanov–Eliashberg algebra into finite invariants

**Remember:** An augmentation of the Chekanov–Eliashberg algebra 𝒜 over ℤ/2 is an algebra map ε: 𝒜 → ℤ/2 with ε(1) = 1 and ε∘∂ = 0, linearizing ∂ via a ↦ a + ε(a).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57K33 (Contact structures in 3 dimensions), 53D42. arXiv math.SG, math.GT. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** The Chekanov–Eliashberg algebra 𝒜 is a differential graded algebra over ℤ/2 generated by the crossings of a Lagrangian projection. An augmentation is an algebra map ε from 𝒜 to ℤ/2 with ε(1) = 1 and ε∘∂ = 0, usually zero in nonzero degrees. Changing each generator a to a + ε(a) and keeping only the linear part of the differential gives a finite-dimensional chain complex.

**Problem.** The set of linearized homologies, one for each augmentation, is a Legendrian isotopy invariant. Their Poincaré polynomials distinguish two Legendrian knots found by Chekanov, which have the same knot type and equal Thurston–Bennequin and rotation numbers.

**How the definition helps.** The full homology is a noncommutative algebra and is hard to compare, but each linearized homology is a finite list of dimensions (our own). The condition ε∘∂ = 0 removes the constant term of the changed differential, so its linear part squares to zero (our own). The work is Chekanov's invariance theorem, which carries augmentations and linearized homologies along (our own).

**Wikipedia:** [Relative contact homology](https://en.wikipedia.org/wiki/Relative_contact_homology). It says: “The relative contact homology has been shown to be a strictly more powerful invariant than the "classical invariants", namely Thurston-Bennequin number and rotation number (within a class of smooth knots).”

**Paper or page:** [Persistent Legendrian contact homology in ℝ³](https://arxiv.org/abs/2312.09144). It says: “The collection of linearized Legendrian contact homologies {LCH\_\*<sup>ε</sup>(Λ) \| ε: 𝒜\_Λ → ℤ₂ is an augmentation} is a Legendrian isotopy invariant of Λ.”

**Sources:**

- [Chekanov, Differential algebra of Legendrian links, Inventiones Mathematicae (2002)](https://doi.org/10.1007/s002220200212)

### Closed braids around the z-axis present every transverse link

**Remember:** A closed braid around the z-axis is a link in ℝ³ along which θ always increases, whereas a transverse link is nowhere tangent to ker(dz + r² dθ).

*Makes the theorem clean to state or prove.* MSC 57K33 (Contact structures in 3 dimensions), 57K10. arXiv math.GT, math.SG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A closed braid around the z-axis is a link in ℝ³ along which the angle θ always increases. A transverse link is a link that is nowhere tangent to the contact planes. Here the standard contact structure is the kernel of the symmetric form dz + r² dθ in cylindrical coordinates.

**Problem.** Every transverse link in standard contact R³ is transversely isotopic to a closed braid. Two braids give the same transverse link exactly when conjugations and positive Markov stabilizations, which add one strand and one positive crossing, relate them.

**How the definition helps.** Far from the axis r² dθ outweighs dz, so a closed braid moved out there through braids is transverse. With the symmetric form, braids are a natural supply of transverse links, and Bennequin's theorem says that they give all of them (our own). The transverse Markov theorem of Orevkov–Shevchishin and Wrinkle then drops only negative stabilization from the classical Markov theorem. That move must go, because it lowers the self-linking number, writhe minus strand count, by 2 (our own).

**Paper or page:** [A Transverse Braiding Theorem with Rational Open Book Decomposition](https://arxiv.org/abs/2503.18106), [Grid Diagrams, Braids, and Contact Geometry](https://arxiv.org/abs/0812.3665). It says: “Any transverse link L in (ℝ³, ξ<sub>std</sub>) is transversely isotopic to a link braided about the z-axis.”

**Sources:**

- [Orevkov, Shevchishin, Markov theorem for transversal links, Journal of Knot Theory and Its Ramifications (2003)](https://doi.org/10.1142/S0218216503002846)
- [Ng, Thurston, Grid diagrams, braids, and contact geometry (2009)](https://arxiv.org/abs/0812.3665)

### Convex surfaces compute the Euler class from their dividing set

**Remember:** A surface is convex when a contact-preserving vector field is transverse to it, splitting it along a dividing set into positive and negative Reeb regions.

*True by definition. Confidence: medium.* MSC 57K33 (Contact structures in 3 dimensions), 53D10. arXiv math.SG, math.GT. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A surface Σ is convex when a vector field preserving the contact structure is transverse to it. Then a dividing set Γ cuts Σ into parts R₊ and R₋. A Reeb field of a suitable contact form crosses R₊ positively and R₋ negatively.

**Problem.** For a closed oriented convex surface Σ, the Euler class of the contact structure evaluated on Σ equals χ(R₊) − χ(R₋).

**How the definition helps.** The Reeb definition reduces the theorem to the Poincaré–Hopf theorem (our own). Projecting along the Reeb field matches the planes with the tangent planes of Σ, keeping orientation over R₊ and reversing it over R₋ (our own). The work moves into the quoted lemma that this Reeb description is equivalent to convexity, which replaces the usual count of singular points (our own).

**Paper or page:** [Sutured contact homology, conormal stops and hyperbolic knots](https://arxiv.org/abs/2206.07782). It says: “Γ splits Σ alternating parts R±, such R+ induces on Γ the previous orientation (ie Γ = ∂R+ = −∂R−). The Reeb vector field associated to λ is positively (resp. negatively) transverse to R±.”

**Sources:**

- [E. Giroux, Convexité en topologie de contact, Comment. Math. Helv. 66 (1991) 637–677](https://doi.org/10.1007/BF02566670)
- [V. Colin, P. Ghiggini, K. Honda and M. Hutchings, Sutures and contact homology I, Geom. Topol. 15 (2011) 1749–1842](https://doi.org/10.2140/gt.2011.15.1749)

### Crossing heights make the Chekanov–Eliashberg differential strictly lower height

**Remember:** The Lagrangian projection sends a Legendrian knot in ℝ³ to the xy-plane, where each crossing's height is the difference of the two z-values above it.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57K33 (Contact structures in 3 dimensions), 53D42. arXiv math.SG, math.GT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The Lagrangian projection of a Legendrian knot in standard contact ℝ³ is its projection to the xy-plane. The height of a crossing of this projection is the difference of the z-values of the two knot points above it.

**Problem.** The differential of the Chekanov–Eliashberg algebra counts immersed polygons with corners at crossings, and it strictly lowers height, since they have positive area. So the algebra is filtered by height, and its linearized homology becomes a persistence module.

**How the definition helps.** Along the knot dz = y dx, so by Stokes' theorem the area of a polygon is a difference of corner heights (our own). It is the height of the positive corner minus the heights of the negative corners. Area is positive, so each term of ∂a lies below a in height, and the generators below any height bound span a subcomplex (our own). These nested subcomplexes form the persistence module, which records how long each homology class lasts as the bound grows (our own).

**Paper or page:** [Persistent Legendrian contact homology in ℝ³](https://arxiv.org/abs/2312.09144). It says: “The Chekanov-Eliashberg DGA with a height filtration is an example of a persistence module of DGAs.”

**Sources:**

- [Chekanov, Differential algebra of Legendrian links, Inventiones Mathematicae (2002)](https://doi.org/10.1007/s002220200212)

### Defining Legendrian by vanishing integrals extends Legendrian knot theory to rough curves

**Remember:** A Lavrentiev curve has arc lengths bounded by a fixed multiple of endpoint distance, and is Legendrian when the contact form integrates to zero on every subarc.

*Makes the theorem clean to state or prove.* MSC 57K33 (Contact structures in 3 dimensions), 53D10. arXiv math.SG, math.GT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A Lavrentiev curve is a rectifiable curve in which each arc is at most a fixed multiple longer than the distance between its endpoints. Such a curve is called Legendrian when the contact form integrates to zero over every subarc, a condition that needs no tangent vectors.

**Problem.** Legendrian Lavrentiev links up to Legendrian isotopy fall into exactly the same classes as smooth Legendrian links. A locally Lavrentiev curve satisfies the integral condition exactly when its derivative, which exists almost everywhere, lies in the contact plane.

**How the definition helps.** The integral condition makes sense for curves with corners, so piecewise smooth curves without cusps can be Legendrian (our own). Corollary 3.9 shows that it agrees with the tangent condition almost everywhere, and no new isotopy classes appear. So proofs may use curves with corners and still prove results about smooth Legendrian links (our own).

**Paper or page:** [Legendrian Lavrentiev links](https://arxiv.org/abs/2404.13473). It says: “We define Legendrian isotopies of such curves and prove that the equivalence classes of Legendrian Lavrentiev links with respect to Legendrian isotopies coincide with smooth classes.”

**Sources:**

- [Prasolov, Legendrian Lavrentiev links (2024)](https://arxiv.org/abs/2404.13473)

### Dividing slopes make tight solid tori paths in the Farey graph

**Remember:** The dividing slope is the rational slope of two parallel dividing curves on a convex solid torus, and the Farey graph joins slopes meeting exactly once.

*Makes the theorem clean to state or prove.* MSC 57K33 (Contact structures in 3 dimensions). arXiv math.GT, math.SG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** When the convex boundary of a solid torus has two parallel dividing curves, their slope is a rational number, the dividing slope. The Farey graph has the rational slopes as vertices, and it joins two slopes when curves of those slopes can meet exactly once.

**Problem.** Tight contact structures on a solid torus with two boundary dividing curves of given slope correspond to decorated Farey paths, up to shuffling in blocks. The decoration puts signs on edges, and the structure is universally tight, meaning tight on the universal cover, exactly when all signs agree.

**How the definition helps.** Recording a convex torus by one rational slope turns layers of bypasses into steps along Farey edges (our own). Each step carries a sign, the side of its bypass, and these signs are the decorations (our own). Giroux and Honda proved the correspondence, and it classifies tight lens spaces by continued fractions (our own).

**Paper or page:** [Knotted solid tori in contact manifolds](https://arxiv.org/abs/2502.15165). It says: “Tight contact structure on the solid torus Sₘ with lower meridian m and convex boundary with two dividing curves of slope r are in one-to-one correspondence with partially decorated paths in the Farey graph”

**Sources:**

- [K. Honda, On the classification of tight contact structures I, Geom. Topol. 4 (2000) 309–368](https://doi.org/10.2140/gt.2000.4.309)
- [E. Giroux, Structures de contact en dimension trois et bifurcations des feuilletages de surfaces, Invent. Math. 141 (2000) 615–689](https://doi.org/10.1007/s002220000082)

### Fixing one overtwisted disk makes Eliashberg's theorem a homotopy equivalence

**Remember:** An overtwisted disk has tangent boundary along which contact planes do not twist, and a structure is overtwisted along Δ when it matches a fixed one near Δ.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57K33 (Contact structures in 3 dimensions), 57R17. arXiv math.GT, math.SG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** An overtwisted disk is an embedded disk with boundary tangent to the contact planes, along which the planes do not twist relative to the disk. Fix an embedded disk Δ and a contact structure near Δ for which Δ is an overtwisted disk. A contact structure is overtwisted along Δ when it agrees with this fixed structure near Δ.

**Problem.** On a closed oriented 3-manifold, consider the contact structures overtwisted along a fixed disk Δ. Their inclusion into the plane fields that agree with the fixed structure near Δ is a homotopy equivalence.

**How the definition helps.** Fixing the disk gives every member of a family the same overtwisted disk, so the extension argument works for whole families (our own). Without a common disk, different members could need different disks, and the argument would not run (our own). On connected components the theorem gives back the classification by homotopy classes of plane fields (our own).

**Paper or page:** [A proof of the classification theorem of overtwisted contact structures via convex surface theory](https://arxiv.org/abs/1102.5398). It says: “Let M be a closed, oriented 3-manifold. Then the inclusion j: Contᵒᵗ(M,△) → Distr(M,△) is a homotopy equivalence.”

**Sources:**

- [Y. Eliashberg, Classification of overtwisted contact structures on 3-manifolds, Invent. Math. 98 (1989) 623–637](https://doi.org/10.1007/BF01393840)

### Grid diagrams present Legendrian and transverse links by allowed stabilization types

**Remember:** A grid diagram has one X and O per row and column with verticals over horizontals; turning 45°, switching crossings, and smoothing NE/SW corners gives a Legendrian front.

*Makes the theorem clean to state or prove.* MSC 57K33 (Contact structures in 3 dimensions), 57K10. arXiv math.GT, math.SG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A grid diagram is a square grid with one X and one O in each row and column, joined by segments, verticals crossing over horizontals. Smoothing its northeast and southwest corners, turning it by 45 degrees and switching all crossings gives a Legendrian front. The other two corner types become cusps.

**Problem.** Legendrian links correspond one to one with grid diagrams up to translation, commutation and stabilizations of types X:NE and X:SW. Transverse links correspond to the further quotient by X:SE stabilization.

**How the definition helps.** X:NE and X:SW stabilizations keep the Legendrian link, so Legendrian links are grid diagrams up to these moves (our own). Proposition 3 says that an X:SE stabilization is a negative Legendrian stabilization, so allowing it too gives transverse links, as the approximation theorem predicts. One finite combinatorial object thus carries braids, Legendrian links and transverse links at once (our own).

**Wikipedia:** [Thurston–Bennequin number](https://en.wikipedia.org/wiki/Thurston%E2%80%93Bennequin_number). It says: “By smoothing the 'northeast' and 'southwest' corners and rotating the diagram and switching all crossings, one can convert a grid diagram into the associated Legendrian knot.”

**Paper or page:** [Grid Diagrams, Braids, and Contact Geometry](https://arxiv.org/abs/0812.3665), [Grid Diagrams, Braids, and Contact Geometry](https://arxiv.org/abs/0812.3665). It says: “Let 𝒢̃ denote the quotient set 𝒢/(translation, commutation). The maps 𝒢→ℬ, 𝒢→ℒ, and 𝒢→𝒯 induce bijections ℬ ⟷ 𝒢̃/(X:NE, X:SE (de)stabilization) ℒ ⟷ 𝒢̃/(X:NE, X:SW (de)stabilization) 𝒯 ⟷ 𝒢̃/(X:NE, X:SW, X:SE (de)stabilization).”

**Sources:**

- [Ng, Thurston, Grid diagrams, braids, and contact geometry (2009)](https://arxiv.org/abs/0812.3665)
- [Ozsváth, Szabó, Thurston, Legendrian knots, transverse knots and combinatorial Floer homology, Geometry &amp; Topology (2008)](https://doi.org/10.2140/gt.2008.12.941)

### Legendrian approximation turns negative-stabilization invariants into transverse knot invariants

**Remember:** A Legendrian approximation of a transverse knot T is a Legendrian knot whose positive push-off off the contact planes is transversely isotopic to T.

*Makes the theorem clean to state or prove.* MSC 57K33 (Contact structures in 3 dimensions), 57K18. arXiv math.GT, math.SG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A transverse knot is a knot that crosses the contact planes at every point. A Legendrian approximation of a transverse knot T is a Legendrian knot whose positive transverse push-off is transversely isotopic to T. The push-off is a nearby copy moved slightly off the contact planes in the positive direction.

**Problem.** Transverse knots correspond one to one with Legendrian knots up to isotopy and negative stabilization, which adds a small zigzag to a front. So every Legendrian invariant unchanged by negative stabilization is a transverse invariant.

**How the definition helps.** Two Legendrian approximations of one transverse knot differ only by isotopy and negative stabilizations, so such an invariant agrees on them. The Heegaard Floer invariant 𝔏 satisfies 𝔏(L⁻) = 𝔏(L), so its value on any approximation is a transverse invariant. The grid invariant θ arises the same way, and the work sits in the approximation theorem of Epstein, Fuchs and Meyer (our own).

**Wikipedia:** [Transverse knot](https://en.wikipedia.org/wiki/Transverse_knot). It says: “This yields a bijection between the set of isomorphism classes of transverse knots and the set of isomorphism classes of Legendrian knots modulo negative Legendrian stabilization.”

**Paper or page:** [Heegaard Floer invariants of Legendrian knots in contact three--manifolds](https://arxiv.org/abs/0802.0628), [Heegaard Floer invariants of Legendrian knots in contact three--manifolds](https://arxiv.org/abs/0802.0628), [Quasi-isomorphism of grid chain complexes for a connected sum of knots](https://arxiv.org/abs/2312.02610). It says: “Let L be a (compatibly oriented) Legendrian approximation of T. Then, 𝔗(T):= 𝔏(L) and 𝔗̂(T) := 𝔏̂(L) are invariants of the transverse knot type of T.”

**Sources:**

- [Epstein, Fuchs, Meyer, Chekanov–Eliashberg invariants and transverse approximations of Legendrian knots, Pacific Journal of Mathematics (2001)](https://doi.org/10.2140/pjm.2001.201.89)
- [Lisca, Ozsváth, Stipsicz, Szabó, Heegaard Floer invariants of Legendrian knots in contact three-manifolds, Journal of the European Mathematical Society (2009)](https://doi.org/10.4171/JEMS/183)

### Ng's resolution lets fronts compute the Chekanov–Eliashberg algebra

**Remember:** The resolution of a front smooths each left cusp, turns each right cusp into a one-crossing loop, and keeps every crossing of the front.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57K33 (Contact structures in 3 dimensions), 53D42. arXiv math.SG, math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The resolution of a front is a plane diagram made from it by local rules. Each left cusp is smoothed, each right cusp becomes a small loop with one crossing, and each crossing of the front stays a crossing.

**Problem.** The resolution of a front is the Lagrangian projection of a Legendrian knot isotopic to the original one. So the Chekanov–Eliashberg algebra, built on the crossings of a Lagrangian projection, can be read from the front's crossings and right cusps.

**How the definition helps.** The Chekanov–Eliashberg algebra, a differential graded algebra on the crossings of the Lagrangian projection, needs that hard-to-draw projection (our own). The crossings of the resolution are the front's crossings and right cusps, so generators and disks can be read from the front (our own). The work goes into showing that the rules give a knot Legendrian isotopic to the first one (our own).

**Paper or page:** [Bordered Legendrian Rational Symplectic Field Theory](https://arxiv.org/abs/2509.07921). It says: “The resolution of Π<sub>xz</sub>(Λ) is the Lagrangian projection Π<sub>xy</sub>(Λ′) for another Legendrian knot Λ′ Legendrian isotopic to Λ.”

**Sources:**

- [Ng, Computable Legendrian invariants, Topology (2003)](https://doi.org/10.1016/S0040-9383(02)00010-1)

### Non-isolating graphs on a page can be made Legendrian

**Remember:** A graph G in an open book page is non-isolating when every component of the page minus G reaches the page boundary.

*Rules out counterexamples.* MSC 57K33 (Contact structures in 3 dimensions), 57K10. arXiv math.GT, math.SG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An open book cuts a 3-manifold minus a link, the binding, into surfaces called pages. A graph G in a page is non-isolating when every component of the page minus G reaches the boundary of the page.

**Problem.** Let an open book support a contact structure, and let G be a connected non-isolating graph in a page. Then an isotopy of the open book, still supporting the structure, makes G Legendrian in its page.

**How the definition helps.** Non-isolating is exactly the condition that Stokes' theorem forces, since dα &gt; 0 on pages and α vanishes on Legendrian curves (our own). Stokes would give 0 &lt; ∫ of dα over R = ∫ of α over ∂R = 0 for a region R bounded by G (our own). That the condition suffices is Honda's Legendrian realization principle adapted to pages (our own).

**Paper or page:** [Non-looseness of boundaries of Legendrian ribbons](https://arxiv.org/abs/2307.06828). It says: “Given an open book supporting the contact 3-manifold (M,ξ) and containing a non-isolating connected graph G in the interior of a page, the open book may be isotoped so that it supports (M,ξ) with the graph G now Legendrian”

**Sources:**

- [K. Honda, On the classification of tight contact structures I, Geom. Topol. 4 (2000) 309–368](https://doi.org/10.2140/gt.2000.4.309)
- [K. L. Baker and S. Onaran, Non-looseness of boundaries of Legendrian ribbons, arXiv:2307.06828](https://arxiv.org/abs/2307.06828)

### Planar open books make every filling a Lefschetz fibration

**Remember:** An open book is planar when its pages have genus zero, and a contact 3-manifold is planar when supported by a planar open book.

*Makes the theorem clean to state or prove.* MSC 57K33 (Contact structures in 3 dimensions), 53D35, 57K43. arXiv math.SG, math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An open book cuts a 3-manifold minus a link, the binding, into surfaces called pages. It is planar when its pages have genus zero, so each page is a sphere with holes. A contact 3-manifold is planar when some planar open book supports it.

**Problem.** Let a contact 3-manifold be supported by a planar open book. Then every minimal strong filling of it is, up to deformation, a Lefschetz fibration inducing that open book on the boundary (Wendl).

**How the definition helps.** Genus-zero pages lift to holomorphic curves of index two, and in genus zero such curves are automatically regular (our own). Positivity of intersections then makes them foliate the whole filling, which gives the Lefschetz fibration (our own). So fillings of planar contact manifolds correspond to factorizations of the monodromy into right-handed Dehn twists (our own).

**Paper or page:** [Monodromy factorizations of Seifert fibered spaces](https://arxiv.org/abs/2208.13924). It says: “If (Y,ξ) is a contact 3-manifold supported by a planar open book 𝒪ℬ, then, up to symplectic deformation, every minimal symplectic filling (W,ω) of (Y,ξ) is supported by a Lefschetz fibration which induces 𝒪ℬ on its boundary.”

**Sources:**

- [C. Wendl, Strongly fillable contact manifolds and J-holomorphic foliations, Duke Math. J. 151 (2010) 337–384](https://doi.org/10.1215/00127094-2010-001)

### Requiring a tight complement gives non-loose transverse links the Bennequin bound

**Remember:** A transverse link is non-loose when its complement is tight, containing no overtwisted disk whose Legendrian boundary has untwisted contact planes.

*Rules out counterexamples. Confidence: medium.* MSC 57K33 (Contact structures in 3 dimensions), 57K10. arXiv math.GT, math.SG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A transverse link T in a contact 3-manifold is non-loose when its complement is tight. Tight means that it contains no overtwisted disk, a disk with Legendrian boundary along which the contact planes do not twist relative to the disk.

**Problem.** A non-loose transverse link T that bounds an oriented surface Σ has self-linking number sl(T, \[Σ\]) ≤ −χ(Σ). This holds even when the whole contact manifold is overtwisted.

**How the definition helps.** In a tight manifold every null-homologous transverse link satisfies this bound, and the proof needs tightness only off the link (our own). Loose links can fail: an overtwisted 3-sphere holds a loose Legendrian unknot with tb = 0 and rot = 1 (our own). One of its transverse push-offs is loose with sl = 1, which is more than −χ(disk) = −1 (our own).

**Paper or page:** [Non-looseness of boundaries of Legendrian ribbons](https://arxiv.org/abs/2307.06828), [Contact surgery numbers](https://arxiv.org/abs/2201.00157). It says: “Let T be a non-loose, null-homologous transverse link. Then for any Seifert surface Σ we have sl(T, \[Σ\]) ≤ −χ(Σ).”

**Sources:**

- [Baker, Onaran, Non-looseness of boundaries of Legendrian ribbons (2023)](https://arxiv.org/abs/2307.06828)
- [Etnyre, Kegel, Onaran, Contact surgery numbers (2023)](https://arxiv.org/abs/2201.00157)

### Right-veering monodromy characterizes tight contact structures

**Remember:** A boundary-fixing surface diffeomorphism is right-veering when it moves every properly embedded arc right at its starting point, or fixes it.

*Makes the theorem clean to state or prove.* MSC 57K33 (Contact structures in 3 dimensions), 57K20. arXiv math.GT, math.SG. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** A boundary-fixing surface diffeomorphism φ is right-veering when it moves every properly embedded arc to the right at its starting point, or fixes it. The notion depends only on the mapping class of φ.

**Problem.** A contact 3-manifold is tight exactly when every open book supporting it has right-veering monodromy.

**How the definition helps.** Through the Giroux correspondence, the definition turns a condition on the 3-manifold into a test on arcs in a surface (our own). If some arc moves to the left, Honda, Kazez and Matić build an overtwisted disk from the arc and its image (our own). Conversely, an overtwisted structure has a supporting open book with a left-moving arc (our own).

**Paper or page:** [Floer homology and right-veering monodromy](https://arxiv.org/abs/2204.04093). It says: “A contact 3-manifold (Y,ξ) is tight if and only if every fibered link L ⊂ Y supporting (Y,ξ) has right-veering monodromy.”

**Sources:**

- [K. Honda, W. H. Kazez and G. Matić, Right-veering diffeomorphisms of compact surfaces with boundary, Invent. Math. 169 (2007) 427–449](https://doi.org/10.1007/s00222-007-0051-4)

### Tightness keeps the Euler class inside the dual Thurston norm ball

**Remember:** A contact structure on a 3-manifold is tight when it contains no overtwisted disk, an embedded disk with tangent boundary along which planes do not twist.

*Rules out counterexamples.* MSC 57K33 (Contact structures in 3 dimensions), 57K31. arXiv math.GT, math.SG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A contact structure on a 3-manifold is tight when it contains no overtwisted disk. An overtwisted disk is an embedded disk whose boundary is tangent to the contact planes. Along that boundary the planes do not twist relative to the disk.

**Problem.** Let ξ be tight on a closed 3-manifold, and let Σ be an embedded closed surface of positive genus. Then the Euler class e(ξ) satisfies \|e(ξ)\[Σ\]\| ≤ −χ(Σ), and e(ξ) vanishes on embedded spheres.

**How the definition helps.** Make Σ convex, so that e(ξ)\[Σ\] = χ(R₊) − χ(R₋) for the two sides of its dividing set (our own). Giroux's criterion forbids disk pieces in a tight manifold, and the other pieces have χ ≤ 0, which gives the bound (our own). Overtwisted structures occur in every homotopy class of plane fields, so they take every even Euler class and break the bound (our own).

**Paper or page:** [On the Euler class one conjecture for fillable contact structures](https://arxiv.org/abs/2409.14504). It says: “Let M be an oriented closed 3–manifold. Then, the real Euler class e(ξ) ∈ H²(M;ℝ) of any tight contact structure ξ on M is an even lattice point in the dual Thurston norm unit ball”

**Sources:**

- [Y. Eliashberg, Contact 3-manifolds twenty years since J. Martinet's work, Ann. Inst. Fourier 42 (1992) 165–192](https://doi.org/10.5802/aif.1288)

### Viewing a filling as a cobordism from nothing gives an augmentation

**Remember:** An exact Lagrangian filling of Λ is a surface in B⁴ ending in the cylinder over Λ with exact primitive λ, and an augmentation is a ring-valued algebra map with ε∘∂ = 0.

*True by definition. Confidence: medium.* MSC 57K33 (Contact structures in 3 dimensions), 53D12, 53D42. arXiv math.SG, math.GT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** An exact Lagrangian filling of a Legendrian link Λ is a surface in the 4-ball that ends in the cylinder over Λ. The form λ, whose derivative dλ is the symplectic form, must be exact on the surface. An augmentation is a map ε from the Chekanov–Eliashberg algebra of Λ to its coefficient ring that respects products and satisfies ε∘∂ = 0.

**Problem.** An exact Lagrangian filling with Maslov number 0, a condition that makes gradings work, induces an augmentation of the Chekanov–Eliashberg algebra of Λ. So a Legendrian link whose algebra has no augmentation has no such filling.

**How the definition helps.** A filling is an exact Lagrangian cobordism from the empty link to Λ, and such cobordisms induce maps of Chekanov–Eliashberg algebras. The empty link's algebra is a coefficient ring with zero differential, so any chain map to it satisfies ε∘∂ = 0 (our own). The work lies in functoriality, the theorem of Ekholm, Honda and Kálmán that exact cobordisms induce algebra maps (our own). For example, a stabilized Legendrian knot has no augmentation, so it has no such filling (our own).

**Paper or page:** [Braid Loops with infinite monodromy on the Legendrian contact DGA](https://arxiv.org/abs/2101.02318). It says: “Then L induces a DGA map ε<sub>L</sub> : (𝒜\_Λ, ∂) → (ℤ\[H₁(L)\], 0) where ℤ\[H₁(L)\] lies entirely in grading 0. (The map ε<sub>L</sub> is referred to as an augmentation.)”

**Sources:**

- [Ekholm, Honda, Kálmán, Legendrian knots and exact Lagrangian cobordisms, Journal of the European Mathematical Society (2016)](https://doi.org/10.4171/JEMS/650)

### Weak fillability is an open condition, so taut foliations give tight structures

**Remember:** A contact 3-manifold is weakly semi-fillable when it forms one boundary part of a compact symplectic 4-manifold whose symplectic form is positive on ξ.

*True by definition.* MSC 57K33 (Contact structures in 3 dimensions), 57R30. arXiv math.GT, math.SG. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A contact 3-manifold (M, ξ) is weakly semi-fillable when it is one boundary part of a compact symplectic 4-manifold. The symplectic form only has to be positive on the contact planes, which is an open condition.

**Problem.** Contact structures C⁰-close to a taut foliation are weakly semi-fillable, and therefore tight. A foliation is taut when every leaf meets a closed curve transverse to all leaves.

**How the definition helps.** Positivity on planes is an open condition, so a closed 2-form positive on the leaves stays positive on nearby contact planes (our own). By Sullivan's theorem tautness gives such a form, which plus a small exact term weakly fills ξ on M × \[−1, 1\] (our own). A strong filling, which needs an outward Liouville field, does not follow from openness, and the work moves into the Eliashberg–Thurston perturbation theorem (our own).

**Wikipedia:** [Taut foliation](https://en.wikipedia.org/wiki/Taut_foliation). It says: “A taut foliation is a codimension 1 foliation of a closed manifold with the property that every leaf meets a transverse circle.”

**Paper or page:** [Transverse fibered knots and Taut Foliations](https://arxiv.org/abs/2509.04680). It says: “Contact structures, C⁰-close to a taut foliation, are symplectically semi-fillable, and therefore, tight.”

**Sources:**

- [Y. Eliashberg and W. P. Thurston, Confoliations, University Lecture Series 13, AMS (1998)](https://doi.org/10.1090/ulect/013)

### Trisections give every smooth 4-manifold a surface picture, unique up to stabilization

**Remember:** A trisection splits a closed 4-manifold into three 4D 1-handlebodies meeting pairwise in 3D handlebodies and all together in one closed surface.

*Makes the theorem clean to state or prove.* MSC 57K40 (General topology of 4-manifolds), 57R65. arXiv math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A trisection splits a closed 4-manifold X into three 4-dimensional 1-handlebodies, boundary connected sums of copies of S¹ × B³. Each pair meets in a 3-dimensional handlebody, and all three meet in one closed surface. The spine is the union of the three 3-dimensional handlebodies.

**Problem.** Every connected closed smooth oriented 4-manifold X has a trisection, and any two trisections of X become isotopic after enough stabilizations. The spine of any trisection determines X up to diffeomorphism.

**How the definition helps.** By Laudenbach and Poénaru, every diffeomorphism of the boundary of a 4-dimensional 1-handlebody extends over it, so the spine determines X (our own remark). Existence and uniqueness up to stabilization are the 4-dimensional versions of the Heegaard and Reidemeister–Singer theorems. Gay and Kirby proved them with Morse 2-functions (our own remark).

**Paper or page:** [Constructions of symplectic forms on 4-manifolds](https://arxiv.org/abs/2403.05512). It says: “Let X be a closed, smooth, oriented 4-manifold. Then X admits a trisection, any two trisections of X become ambient isotopic after sufficiently many stabilizations, and X is determined up to diffeomorphism by the spine of any trisection 𝒯.”

**Sources:**

- [P. Lambert-Cole, Constructions of symplectic forms on 4-manifolds, arXiv:2403.05512 (2024)](https://arxiv.org/abs/2403.05512)
- [D. Gay, R. Kirby, Trisecting 4-manifolds, Geom. Topol. 20 (2016) 3097-3132](https://doi.org/10.2140/gt.2016.20.3097)

### A pointwise spinor bound makes Seiberg–Witten moduli spaces compact without bubbling

**Remember:** The Seiberg–Witten equations couple a determinant U(1) connection A and positive spinor φ so the Dirac operator kills φ and F⁺ = σ(φ), up to U(1) gauge.

*Rules out counterexamples.* MSC 57K41 (Invariants of 4-manifolds (including Donaldson and Seiberg-Witten invariants)), 58D27. arXiv math.GT, math.DG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The Seiberg–Witten equations couple a U(1) connection A on the determinant line of a spinᶜ structure to a section φ of the positive spinor bundle. They say that the Dirac operator kills φ and that the self-dual part of the curvature, F⁺, equals a fixed quadratic expression σ(φ) in φ. The gauge group is the abelian group of maps M → U(1).

**Problem.** On a closed oriented Riemannian four-manifold, the space of solutions of the Seiberg–Witten equations modulo gauge is compact.

**How the definition helps.** The quadratic term σ(φ) is chosen so that the Weitzenböck formula gives, for solutions, ½Δ\|φ\|² + \|∇φ\|² + ¼s\|φ\|² + ¼\|φ\|⁴ = 0, where s is the scalar curvature (one standard normalization). At a maximum of \|φ\|² this gives \|φ\|² ≤ max(−s, 0), so \|F⁺\| is bounded too (our own for the second bound). After a gauge fixing, elliptic regularity turns these bounds into bounds in every Sobolev norm. For the anti-self-dual equations of Donaldson theory no such bound exists, and Uhlenbeck's compactification must add ideal points.

**nLab:** [Seiberg-Witten moduli space](https://ncatlab.org/nlab/show/Seiberg-Witten+moduli+space). It says: “A very useful property of the Seiberg-Witten moduli space is that it is always compact, which is an improvement over the previously used Yang-Mills moduli space”

**Wikipedia:** [Seiberg–Witten invariants](https://en.wikipedia.org/wiki/Seiberg%E2%80%93Witten_invariants). It says: “the Seiberg–Witten moduli space of solutions of the Seiberg–Witten equations up to gauge tends to be compact, so one avoids the hard problems involved in compactifying the Yang–Mills moduli space”

**Sources:**

- [E. Witten, Monopoles and four-manifolds, Mathematical Research Letters 1 (1994) 769–796](https://doi.org/10.4310/MRL.1994.v1.n6.a13)

### Contractible configurations make the irreducible Seiberg–Witten orbit space a ℂP<sup>∞</sup>

**Remember:** Dividing irreducible pairs (A, φ) by based gauge maps 𝒢₀ versus all U(1) gauge maps 𝒢 yields the circle bundle B̃\* → B\* carrying the Seiberg–Witten Chern class.

*True by definition.* MSC 57K41 (Invariants of 4-manifolds (including Donaldson and Seiberg-Witten invariants)), 58D27. arXiv math.GT, math.DG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let 𝒜\* be the pairs (A, φ) of a U(1) connection and a nonzero spinor, and 𝒢₀ the gauge maps M → U(1) that are 1 at a base point. Set B̃\* = 𝒜\*/𝒢₀ and B\* = 𝒜\*/𝒢, where 𝒢 is the full gauge group. The map B̃\* → B\* is a principal circle bundle, and the Seiberg–Witten invariant pairs powers of its Chern class with the moduli space.

**Problem.** For a simply connected closed four-manifold, B\* is weakly homotopy equivalent to ℂP<sup>∞</sup>. So H\*(B\*) is a polynomial ring on one class u of degree 2, and the Seiberg–Witten invariant is ⟨uᵈ, \[moduli space\]⟩.

**How the definition helps.** 𝒜\* is an affine space with a linear subspace removed, of infinite codimension, so it is contractible. When M is simply connected, the based gauge group 𝒢₀ is contractible too, so B̃\* is contractible. The long exact sequence of the circle bundle then makes B\* an Eilenberg–MacLane space K(ℤ, 2). The work sits in the slice theorem that makes B̃\* → B\* a principal bundle after a Sobolev completion.

**nLab:** [Seiberg-Witten moduli space](https://ncatlab.org/nlab/show/Seiberg-Witten+moduli+space). It says: “For M simply connected, B̃\* is contractible, since 𝒜\* always is and 𝒢₀ is in this case as argued before.”

**Sources:**

- [E. Witten, Monopoles and four-manifolds, Mathematical Research Letters 1 (1994) 769–796](https://doi.org/10.4310/MRL.1994.v1.n6.a13)

### Packaging Donaldson invariants into one series makes Kronheimer–Mrowka structure statable

**Remember:** For a 4-manifold of simple type, where D(p²z) = 4D(z), the Donaldson series is 𝒟(x) = D((1 + p/2)eˣ) for x ∈ H₂(M).

*Makes the theorem clean to state or prove.* MSC 57K41 (Invariants of 4-manifolds (including Donaldson and Seiberg-Witten invariants)). arXiv math.GT. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The Donaldson series of a four-manifold M of simple type is 𝒟(x) = D((1 + p/2)eˣ), where D is the Donaldson invariant, extended linearly to power series in classes x ∈ H₂(M) and the point class p. Simple type means D(p²z) = 4D(z) for all z. The series packages the invariants of all instanton numbers into one function on H₂(M).

**Problem.** For a simply connected four-manifold of Kronheimer–Mrowka simple type with b₂⁺ ≥ 3 odd, 𝒟(x) = exp(Q(x,x)/2) · Σ aᵣ exp(Kᵣ(x)) for finitely many classes Kᵣ and rationals aᵣ. Here Q is the intersection form, and each Kᵣ reduces modulo 2 to w₂(M).

**How the definition helps.** The series turns infinitely many invariants of growing degree into one analytic function, so a closed form becomes a sensible claim. Kronheimer and Mrowka then prove this form from recurrence relations that come from embedded surfaces. Witten's conjecture, also stated through this series, says the classes Kᵣ are the Seiberg–Witten basic classes.

**Wikipedia:** [Kronheimer–Mrowka basic class](https://en.wikipedia.org/wiki/Kronheimer%E2%80%93Mrowka_basic_class). It says: “Peter Kronheimer and Tomasz Mrowka introduced a condition known as Kronheimer–Mrowka simple type (KM simple type), which is sufficient to obtain the separate Donaldson invariants from their common Donaldson polynomial.”

**Sources:**

- [P. B. Kronheimer and T. S. Mrowka, Embedded surfaces and the structure of Donaldson's polynomial invariants, Journal of Differential Geometry 41 (1995) 573–734](https://doi.org/10.4310/jdg/1214456482)

### Perturbed Seiberg–Witten equations avoid reducible solutions

**Remember:** A good perturbation is an imaginary-valued self-dual form η outside the reducible wall Π of all determinant-line self-dual curvatures F⁺.

*Rules out counterexamples.* MSC 57K41 (Invariants of 4-manifolds (including Donaldson and Seiberg-Witten invariants)), 58J05. arXiv math.GT, math.DG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Fix a spinᶜ structure and metric on a closed oriented four-manifold. The reducible wall Π is the set of self-dual curvatures F⁺ of all unitary connections on the determinant line. A good perturbation is a self-dual form η outside Π, with the same imaginary-valued convention as curvature.

**Problem.** Let M be a closed oriented 4-manifold with b₊(M) ≥ 1, and choose η outside Π. Then the perturbed Seiberg–Witten equations have no reducible solutions, the solutions with zero spinor.

**How the definition helps.** A reducible solution has zero spinor, so the curvature equation reads F⁺ = η, which η outside Π forbids. Π is an affine subspace of codimension b₊, so such η exist when b₊ ≥ 1 (our own explanation).

**nLab:** [Seiberg-Witten moduli space](https://ncatlab.org/nlab/show/Seiberg-Witten+moduli+space). It says: “If b₊(M) ≥ 1, then a perturbation η ∈ Ω₊²(M) ∖ Π ≠ ∅ forces solutions of the perturbed Seiberg-Witten equations with ψ = 0 to fulfill F<sub>A</sub>⁺ = η, which is not possible due to η ∉ Π.”

**Sources:**

- [Simon Donaldson, The Seiberg-Witten equations and 4-manifold topology, Bull. Amer. Math. Soc. 33 (1996) 45–70](https://doi.org/10.1090/S0273-0979-96-00625-8)

### Signed monopole counts survive metric changes

**Remember:** For an expected-dimension-zero spinᶜ structure, the Seiberg–Witten count sums signs of generic solution classes oriented by first cohomology plus a maximal positive subspace.

*True by definition.* MSC 57K41 (Invariants of 4-manifolds (including Donaldson and Seiberg-Witten invariants)), 53C07. arXiv math.DG, math-ph. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Take a spinᶜ structure of expected dimension zero on a closed connected oriented smooth four-manifold. The Seiberg–Witten count adds the signs of all gauge classes of solutions for generic data. The signs come from orienting first real cohomology plus a maximal positive subspace of the intersection form.

**Problem.** If the intersection form has at least two positive directions, the signed count of Seiberg–Witten solutions is the same for every generic metric and perturbation.

**How the definition helps.** Along a generic path between two choices, solutions form a compact oriented one-manifold whose boundary is the final count minus the initial count, so the counts agree (our own proof). Two positive directions let a generic path avoid solutions with extra symmetry (our own). Compactness and regularity are the other analytic inputs.

**Wikipedia:** [Seiberg–Witten invariants](https://en.wikipedia.org/wiki/Seiberg%E2%80%93Witten_invariants). It says: “the number of elements of the moduli space counted with signs.”

**Sources:**

- [Edward Witten, Monopoles and four-manifolds](https://doi.org/10.4310/mrl.1994.v1.n6.a13)

### Smoothness diagonalizes definite intersection forms

**Remember:** A smooth 4-manifold has smooth transition maps, and its intersection form pairs H₂ modulo torsion by signed intersection, definite if nonzero squares have one strict sign.

*Rules out counterexamples.* MSC 57K41 (Invariants of 4-manifolds (including Donaldson and Seiberg-Witten invariants)), 57R10. arXiv math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A smooth four-manifold is one with an atlas whose transition maps are smooth. The intersection form of a closed oriented four-manifold pairs second homology classes modulo torsion by signed intersection. The form is definite when all nonzero classes have squares of one strict sign.

**Problem.** Donaldson's theorem. If a closed, oriented, simply connected smooth 4-manifold has definite intersection form, some integer basis makes the form diagonal.

**How the definition helps.** Smoothness excludes Freedman's E₈ manifold, whose definite form has determinant one but only even squares, so it is not diagonal (our own comparison). A definite diagonal form of determinant one has only ±1 on its diagonal, so it has a class of square ±1. Donaldson proves diagonalizability in the smooth case by studying differential equations on the manifold.

**Wikipedia:** [Donaldson's theorem](https://en.wikipedia.org/wiki/Donaldson%27s_theorem). It says: “a definite intersection form of a closed, oriented, smooth manifold of dimension 4 is diagonalizable”

**Sources:**

- [S. K. Donaldson, An application of gauge theory to four-dimensional topology (1983).](https://doi.org/10.4310/jdg/1214437665)

### The a priori spinor bound leaves only finitely many Seiberg–Witten basic classes

**Remember:** A basic class of a closed 4-manifold is the first Chern class of a spinᶜ structure with nonzero Seiberg–Witten invariant.

*True by definition.* MSC 57K41 (Invariants of 4-manifolds (including Donaldson and Seiberg-Witten invariants)), 58D27. arXiv math.GT, math.DG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A basic class of a closed four-manifold is the first Chern class K of a spinᶜ structure whose Seiberg–Witten invariant is not zero. The invariant counts solutions of the Seiberg–Witten equations, whose curvature equation is F⁺ = σ(φ) for the spinor φ.

**Problem.** A closed oriented four-manifold with b₂⁺ ≥ 2 has only finitely many Seiberg–Witten basic classes.

**How the definition helps.** The curvature equation ties F⁺ to \|φ\|², and the Weitzenböck bound on \|φ\| depends only on the metric. So the self-dual part of the harmonic form that represents c₁(L) is bounded for every spinᶜ structure with a solution (our own). The expected dimension (K² − 2χ − 3σ)/4 must also be at least zero, which bounds the anti-self-dual part, so K lies in a bounded set of a lattice (our own). For Donaldson invariants the matching finiteness needs the much harder Kronheimer–Mrowka structure theorem (our own).

**Wikipedia:** [Seiberg–Witten invariants](https://en.wikipedia.org/wiki/Seiberg%E2%80%93Witten_invariants). It says: “There are therefore (for fixed ω) only finitely many K ∈ H²(M,ℤ), and hence only finitely many Spinᶜ structures, with a non empty moduli space.”

**Sources:**

- [E. Witten, Monopoles and four-manifolds, Mathematical Research Letters 1 (1994) 769–796](https://doi.org/10.4310/MRL.1994.v1.n6.a13)

### The Weitzenböck formula makes positive scalar curvature kill Seiberg–Witten invariants

**Remember:** The Seiberg–Witten invariant counts gauge classes of solutions (A, φ) for a generic metric and perturbation, where φ = 0 is reducible.

*True by definition.* MSC 57K41 (Invariants of 4-manifolds (including Donaldson and Seiberg-Witten invariants)), 53C21. arXiv math.GT, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Seiberg–Witten invariant of a spinᶜ structure counts solutions (A, φ) of the Seiberg–Witten equations modulo gauge, for a generic metric and perturbation. A reducible solution is one with spinor φ = 0. Here b₂⁺ is the number of positive squares in the intersection form.

**Problem.** If a closed oriented four-manifold with b₂⁺ ≥ 2 has a metric of positive scalar curvature, then all its Seiberg–Witten invariants are zero.

**How the definition helps.** The Weitzenböck bound makes \|φ\|² at most a constant times max(−s, 0), so positive scalar curvature s forces φ = 0 and every solution is reducible. When b₂⁺ ≥ 1, a generic small perturbation leaves no reducible solutions, so the moduli space is empty and the count is zero (our own). When b₂⁺ ≥ 2 the count does not depend on the metric, so it is zero for every metric. The work sits in the metric independence, which uses a path of perturbations that avoids reducibles.

**Wikipedia:** [Seiberg–Witten invariants](https://en.wikipedia.org/wiki/Seiberg%E2%80%93Witten_invariants). It says: “If the manifold M has a metric of positive scalar curvature and b₂⁺(M) ≥ 2 then all Seiberg–Witten invariants of M vanish.”

**Sources:**

- [E. Witten, Monopoles and four-manifolds, Mathematical Research Letters 1 (1994) 769–796](https://doi.org/10.4310/MRL.1994.v1.n6.a13)

### A classifying map to moduli space makes Lefschetz signatures characteristic numbers

**Remember:** The classifying map of a relatively minimal Lefschetz fibration with g ≥ 2 sends each point to its fiber in compactified genus-g moduli.

*Makes the theorem clean to state or prove.* MSC 57K43 (Symplectic structures in 4 dimensions), 14H10. arXiv math.GT, math.SG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A relatively minimal Lefschetz fibration with fiber genus g ≥ 2 has a classifying map to the compactified moduli space of genus-g curves. The map sends each point to its fiber as a curve. Singular fibers go to curves with one node, which this space includes.

**Problem.** The signature of the total space is four times the degree of the Hodge line bundle λ along that map, minus the singular fiber count. Over each curve, λ is the top exterior power of its space of holomorphic 1-forms.

**How the definition helps.** Lefschetz singular fibers are exactly the one-node stable curves, so the classifying map is defined at every point of the base (our own). The signature then becomes a characteristic number of that map, and the correction −δ comes from the nodes (our own). The work moves into Smith's computation on the moduli space (our own).

**Paper or page:** [Achiral Lefschetz fibrations and the moduli space of curves](https://arxiv.org/abs/2510.18593v1). It says: “Let f:X→S be a Lefschetz fibration giving rise to a classifying map φ<sub>f</sub>: S→M̄<sub>g</sub>. Then we have σ(X) = ⟨4c₁(λ), \[φ<sub>f</sub>\]⟩ − δ where δ is the number of vanishing cycles of f.”

**Sources:**

- [I. Smith, Lefschetz fibrations and the Hodge bundle, Geometry &amp; Topology 3 (1999) 211–233](https://doi.org/10.2140/gt.1999.3.211)

### Allowable vanishing cycles make Lefschetz fibrations over the disk Stein

**Remember:** A Lefschetz fibration over the disk whose fibers have boundary is allowable when every vanishing cycle is nonzero in fiber homology.

*Rules out counterexamples.* MSC 57K43 (Symplectic structures in 4 dimensions), 32Q28, 57R65. arXiv math.GT, math.SG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Take a Lefschetz fibration over the disk whose fibers have boundary. It is allowable when every vanishing cycle is nonzero in the homology of the fiber. A vanishing cycle is the circle in a fiber that shrinks at a critical point.

**Problem.** Every allowable Lefschetz fibration over the disk has a Stein domain as total space, a sublevel set of a strictly plurisubharmonic function on a complex surface. Conversely every 4-dimensional Stein domain has such a fibration (Loi–Piergallini, Akbulut–Ozbagci).

**How the definition helps.** An allowable cycle can be drawn tangent to the boundary's contact planes, and its 2-handle has framing one below the contact framing (our own). That is exactly Eliashberg's condition for attaching Stein 2-handles (our own). A cycle that bounds a disk gives a sphere of square −1, which the Lisca–Matić adjunction inequality rules out in a Stein domain (our own).

**Wikipedia:** [Stein manifold](https://en.wikipedia.org/wiki/Stein_manifold). It says: “when n = 2 the same holds provided the 2-handles are attached with certain framings (framing less than the Thurston–Bennequin framing).”

**Paper or page:** [The contact cut graph and a Weinstein L-invariant](https://arxiv.org/abs/2408.05340v1). It says: “Conversely, every 4-manifold W admitting an allowable Lefschetz fibration π:W→D² admits a compatible Weinstein structure which is unique up to Weinstein homotopy.”

**Sources:**

- [A. Loi and R. Piergallini, Compact Stein surfaces with boundary as branched covers of B⁴, Inventiones Mathematicae 143 (2001) 325–348](https://doi.org/10.1007/s002220000106)
- [S. Akbulut and B. Ozbagci, Lefschetz fibrations on compact Stein surfaces, Geometry &amp; Topology 5 (2001) 319–334](https://doi.org/10.2140/gt.2001.5.319)
- [P. Lisca and G. Matić, Tight contact structures and Seiberg–Witten invariants, Inventiones Mathematicae 129 (1997) 509–525](https://doi.org/10.1007/s002220050171)

### Compatible almost complex structures pick the spinᶜ structure with Seiberg–Witten invariant one

**Remember:** A symplectic 4-manifold has a canonical spinᶜ structure induced by any compatible almost complex structure J, independent of the choice of J.

*Makes the theorem clean to state or prove.* MSC 57K43 (Symplectic structures in 4 dimensions), 57K41. arXiv math.SG, math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A compatible almost complex structure J on a symplectic 4-manifold gives a canonical spinᶜ structure, the extra data the Seiberg–Witten equations need. It does not depend on J, because the compatible J form a contractible space. Here b⁺ counts the positive directions of the intersection form.

**Problem.** A closed symplectic 4-manifold with b⁺ ≥ 2 has Seiberg–Witten invariant ±1 on its canonical spinᶜ structure. So it is never a connected sum of two manifolds that both have b⁺ ≥ 1.

**How the definition helps.** The canonical spinᶜ structure picks out one invariant, and J solves the equations perturbed by a large multiple of ω (our own). Taubes's estimates show it is the only solution, so the count is ±1, while such connected sums have zero invariants (our own). For example, CP² \# CP² \# CP² is almost complex but not symplectic (our own).

**Wikipedia:** [Seiberg–Witten invariants](https://en.wikipedia.org/wiki/Seiberg%E2%80%93Witten_invariants). It says: “symplectic and b₂⁺(M) ≥ 2 then it has a spinᶜ structure s on which the Seiberg–Witten invariant is 1. In particular it cannot be split as a connected sum of manifolds with b₂⁺ ≥ 1.”

**Sources:**

- [C. H. Taubes, The Seiberg–Witten invariants and symplectic forms, Mathematical Research Letters 1 (1994) 809–822](https://doi.org/10.4310/MRL.1994.v1.n6.a15)

### Complex normal bundles make symplectic surfaces of nonnegative square genus-minimizing

**Remember:** A symplectic surface in a symplectic 4-manifold is a surface on which the symplectic form restricts to an area form.

*Rules out counterexamples. Confidence: medium.* MSC 57K43 (Symplectic structures in 4 dimensions), 57K41. arXiv math.GT, math.SG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A symplectic surface in a symplectic 4-manifold is one on which the symplectic form is an area form. Its symplectic complement is then a complex line bundle, so the tangent bundle along the surface splits into two complex lines.

**Problem.** Let the manifold have b⁺ ≥ 2 and let Σ be a symplectic surface of genus g with Σ·Σ ≥ 0. Then every embedded surface of genus at least 1 in the same class has genus at least g.

**How the definition helps.** The complex splitting gives the adjunction equality 2g − 2 = Σ·Σ + K·Σ, with K minus the first Chern class (our own). Seiberg–Witten theory gives every competitor of genus g′ ≥ 1 the bound 2g′ − 2 ≥ Σ·Σ + \|K·Σ\|, so g′ ≥ g (our own). A surface with an extra handle lies in the same class but is never symplectic, because it misses the adjunction line (our own).

**Wikipedia:** [Thom conjecture](https://en.wikipedia.org/wiki/Thom_conjecture), [Adjunction formula](https://en.wikipedia.org/wiki/Adjunction_formula). It says: “It states that a symplectic surface of a symplectic 4-manifold is genus minimizing within its homology class.”

**Sources:**

- [J. W. Morgan, Z. Szabó and C. H. Taubes, A product formula for the Seiberg–Witten invariants and the generalized Thom conjecture, Journal of Differential Geometry 44 (1996) 706–788](https://doi.org/10.4310/jdg/1214459408)
- [P. Ozsváth and Z. Szabó, The symplectic Thom conjecture, Annals of Mathematics 151 (2000) 93–124](https://doi.org/10.2307/121113)

### Defining minimality by exceptional spheres gives every symplectic 4-manifold a minimal model

**Remember:** A closed symplectic 4-manifold is minimal when it contains no symplectically embedded sphere of self-intersection −1.

*True by definition.* MSC 57K43 (Symplectic structures in 4 dimensions), 14J26. arXiv math.SG, math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A closed symplectic 4-manifold is minimal when it contains no exceptional sphere, that is, no symplectically embedded sphere of self-intersection −1.

**Problem.** Every closed symplectic 4-manifold arises from a minimal one by symplectic blow-ups. The minimal model is unique unless the manifold is rational or ruled, a blow-up of CP² or of a sphere bundle over a surface.

**How the definition helps.** An exceptional sphere has a standard neighborhood, so it can be blown down, and this lowers the second Betti number by one (our own). So repeated blow-downs stop at a minimal manifold, which gives existence almost by definition; the work moves into McDuff's uniqueness theorem (our own). Uniqueness does fail for rational manifolds: S² × S² blown up once is CP² blown up twice, so both are minimal models (our own).

**Wikipedia:** [Enriques–Kodaira classification](https://en.wikipedia.org/wiki/Enriques%E2%80%93Kodaira_classification). It says: “For example, P¹ × P¹ blown up at a point is isomorphic to P² blown up twice.”

**Paper or page:** [Cohomologous symplectic forms with different Gromov widths](https://arxiv.org/abs/2505.09550v1). It says: “Any symplectic 4-manifold has a minimal model. When X is not diffeomorphic to rational or ruled manifolds, the symplectomorphism type of the minimal model is unique.”

**Sources:**

- [D. McDuff, The structure of rational and ruled symplectic 4-manifolds, Journal of the American Mathematical Society 3 (1990) 679–712](https://doi.org/10.1090/S0894-0347-1990-1049697-8)

### Knot surgery with a fibered knot is a symplectic sum

**Remember:** Knot surgery along a square-zero torus in a 4-manifold replaces its neighborhood with S¹ times the complement of a knot in S³.

*True by definition. Confidence: medium.* MSC 57K43 (Symplectic structures in 4 dimensions), 57K41. arXiv math.GT, math.SG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Knot surgery on a square-zero torus T in a 4-manifold X removes a neighborhood of T. It glues in S¹ times the complement of a knot K in S³. Equivalently, it is the fiber sum of X with S¹ × M along tori, where M is 0-surgery on K.

**Problem.** Let X be symplectic, T a symplectic torus of square zero, and K fibered, with complement fibering over the circle. Then knot surgery gives a symplectic manifold.

**How the definition helps.** When K is fibered, S¹ × M is a surface bundle over the torus, which Thurston's construction makes symplectic (our own). S¹ times a meridian is a symplectic square-zero torus in it, so knot surgery is a Gompf symplectic sum (our own). Fintushel and Stern also showed that the Seiberg–Witten invariant gets multiplied by Δ(t²), with Δ the Alexander polynomial of K (our own).

**Wikipedia:** [4-manifold](https://en.wikipedia.org/wiki/4-manifold). It says: “Fintushel and Stern showed how to use surgery to construct large numbers of different smooth structures (indexed by arbitrary integral polynomials) on many different manifolds, using Seiberg–Witten invariants to show that the smooth structures are different.”

**Sources:**

- [R. Fintushel and R. J. Stern, Knots, links, and 4-manifolds, Inventiones Mathematicae 134 (1998) 363–400](https://doi.org/10.1007/s002220050268)

### Weighting multiply covered tori makes Taubes's Gromov invariant independent of J

**Remember:** For generic J, Taubes's Gromov invariant counts possibly disconnected embedded J-holomorphic curves, weighting square-zero tori and multiple covers.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57K43 (Symplectic structures in 4 dimensions), 53D45, 57K41. arXiv math.SG, math.GT. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a generic compatible J, Taubes's Gromov invariant of a class A counts embedded J-holomorphic curves in A, possibly disconnected. These are surfaces whose tangent planes J preserves. Square-zero tori and their multiple covers get special weights.

**Problem.** On a closed symplectic 4-manifold with b⁺ ≥ 2, Taubes's Gromov invariant does not depend on J. It equals the Seiberg–Witten invariant of the matching spinᶜ structure.

**How the definition helps.** As J varies, multiply covered square-zero tori can appear and disappear, and Taubes's weights are chosen so that these changes cancel (our own). With a plain count of embedded curves the number can jump, so no theorem of this form holds (our own). The work moves into Taubes's analysis that turns Seiberg–Witten solutions into holomorphic curves (our own).

**Wikipedia:** [Taubes's Gromov invariant](https://en.wikipedia.org/wiki/Taubes%27s_Gromov_invariant). It says: “Much of the analytical complexity connected to this invariant comes from properly counting multiply covered pseudoholomorphic curves so that the result is invariant of the choice of almost complex structure.”

**Sources:**

- [C. H. Taubes, Counting pseudo-holomorphic submanifolds in dimension 4, Journal of Differential Geometry 44 (1996) 818–893](https://doi.org/10.4310/jdg/1214459411)
- [C. H. Taubes, SW ⇒ Gr: from the Seiberg–Witten equations to pseudo-holomorphic curves, Journal of the American Mathematical Society 9 (1996) 845–918](https://doi.org/10.1090/S0894-0347-96-00211-1)

### Every continuum has a compact universal cover

**Remember:** The compact universal cover of a continuum is the inverse limit of all its pointed connected compact regular covers over it.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57M10 (Covering spaces and low-dimensional topology), 54F15. arXiv math.AT, math.GN. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Let X be a continuum, a compact connected metrizable space. Its compact universal cover is the inverse limit of all its pointed connected compact regular covers, joined by based covering maps over X.

**Problem.** Every continuum has a compact universal cover, even one such as a solenoid that has no classical universal cover. It is unique among generalized universal covers by compactly simply connected continua.

**How the definition helps.** The inverse limit exists for every continuum, so it gives a cover even for a solenoid (our own explanation). The compact universal covering theorem shows that the limit is a continuum and is unique among generalized covers by compactly simply connected continua.

**Paper or page:** [Every Continuum has a Compact Universal Cover](https://arxiv.org/abs/2109.02152). It says: “We define the compact universal cover of a compact, metrizable connected space (i.e. a continuum) X to be the inverse limit of all continua that regularly cover X.”

**Sources:**

- [Conrad Plaut, Every Continuum has a Compact Universal Cover, arXiv:2109.02152 (2022)](https://arxiv.org/abs/2109.02152)

### Semicoverings form a class closed under composition and 2-out-of-3

**Remember:** A semicovering is a local homeomorphism lifting based paths and path homotopies uniquely and continuously from every basepoint lift.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57M10 (Covering spaces and low-dimensional topology), 55Q05. arXiv math.AT, math.GN. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A semicovering is a local homeomorphism that lifts based paths and based path homotopies uniquely and continuously, from every chosen lift of the basepoint. Continuity is in the compact-open topology on the spaces of paths and of homotopies. So it gives homeomorphisms from the paths and path homotopies based at any point to those based at its image (our own gloss).

**Problem.** Let f = g ∘ h be continuous maps between nonempty spaces, with path-connected middle space and base. If two of f, g and h are semicoverings, so is the third.

**How the definition helps.** Homeomorphisms compose and cancel, so two of these lifting properties give the third, with path connectedness supplying the starting lifts (our own explanation of Brazas's theorem). Ordinary coverings fail this, because a composite of coverings need not evenly cover any neighbourhood of a point.

**nLab:** [covering space](https://ncatlab.org/nlab/show/covering+space). It says: “Semicoverings satisfy the "2 out of 3 rule". I.e,, if f=g h and two of f,g,h are semicoverings , then so is the third. This is not true for covering maps.”

**Sources:**

- [J. Brazas, Semicoverings: a generalization of covering space theory, Homology Homotopy Appl. 14 (2012) 33–63, arXiv:1108.3021](https://arxiv.org/abs/1108.3021)
- [E. Spanier, Algebraic Topology, Springer (first published 1966; DOI record of the 1981 Springer printing), Chapter 2](https://doi.org/10.1007/978-1-4684-9322-1)

### Torsion refined by spin-c structures equals the Seiberg–Witten count

**Remember:** An Euler structure on a closed oriented 3-manifold is a nowhere-zero vector field up to homotopy outside a ball.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57Q10 (Simple homotopy type, Whitehead torsion, Reidemeister-Franz torsion, etc.), 57K31, 57R15. arXiv math.GT, math.SG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** An Euler structure on a closed oriented three-manifold is a nowhere-zero vector field, up to homotopy outside a ball. Euler structures correspond to spinᶜ structures and fix the homology translation in Turaev's refined torsion, which removes its unit ambiguity.

**Problem.** Let a closed oriented connected three-manifold have positive first Betti number, with compatible chambers when that number is one. Then Seiberg–Witten invariants and Turaev torsion agree as functions on spinᶜ structures up to overall sign.

**How the definition helps.** Euler structures remove the unit ambiguity of torsion, so torsion becomes a function on spinᶜ structures, like the Seiberg–Witten count (our own explanation). Turaev's refinement of the Meng–Taubes comparison gives equality with compatible conventions.

**Paper or page:** [Monopoles and Landau-Ginzburg Models III: A Gluing Theorem](https://arxiv.org/abs/2010.04318). It says: “is independent of the auxiliary data (gY, gΣ; ω, λ, μ) and is equal to the Minor-Turaev torsion T(Y) up to an overall sign ambiguity.”

**Sources:**

- [D. Wang, Monopoles and Landau-Ginzburg Models III: A Gluing Theorem, arXiv:2010.04318 (2023)](https://arxiv.org/abs/2010.04318)
- [G. Meng, C. H. Taubes, SW = Milnor torsion, Math. Res. Lett. 3 (1996) 661-674](https://doi.org/10.4310/mrl.1996.v3.n5.a8)

### Tree-cotree curl solvers can terminate exactly on collapsible meshes

**Remember:** A mesh is collapsible if repeatedly removing a free face with the unique cell one dimension higher containing it shrinks it to one vertex.

*Makes the theorem clean to state or prove.* MSC 57Q10 (Simple homotopy type, Whitehead torsion, Reidemeister-Franz torsion, etc.), 65N30, 05C85. arXiv math.NA, math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A free face of a mesh lies in exactly one remaining cell of one dimension higher. A mesh is collapsible if removing free faces with their cells, one pair at a time, shrinks it to one vertex. Each removal pairs a face with a cell, like one pivot step of Gaussian elimination.

**Problem.** Let a tetrahedral mesh fill a domain in ℝ³ with no holes or cavities and a Lipschitz boundary. Some spanning tree of edges makes the tree-cotree method for a discrete vector potential terminate if and only if the mesh is collapsible.

**How the definition helps.** Both collapsibility and termination are equivalent to a complete acyclic matching of edges with faces, a pairing like the pivots of Gaussian elimination. A collapse sequence gives such a matching, and such a matching gives a tree for which the method terminates. This explains the known termination failures on meshes that are not collapsible.

**Paper or page:** [Inverting the discrete curl operator: a novel graph algorithm to find a vector potential of a given vector field](https://arxiv.org/abs/2111.04431v1). It says: “This fact gives a topological characterization of well-known termination problems of tree-cotree techniques.”

**Sources:**

- [Silvano Pitassi, Riccardo Ghiloni, Ruben Specogna, Inverting the discrete curl operator: a novel graph algorithm to find a vector potential of a given vector field, arXiv:2111.04431v1 (2021)](https://arxiv.org/abs/2111.04431v1)

### A string structure is defined as a trivialization of ½p₁

**Remember:** A string structure on a spin manifold is a homotopy lift of its spin classifying map to BString(n), equivalently a nullhomotopy of ½p₁.

*True by definition.* MSC 57R15 (Specialized structures on manifolds (spin manifolds, framed manifolds, etc.)), 55R40, 53C27. arXiv math.AT, math.DG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A string structure on a spin manifold X is a homotopy lift of its spin classifying map f to BString(n). Here BString(n) is the homotopy fibre of a map λ from BSpin(n) to K(ℤ,4) that represents ½p₁, half the first Pontryagin class. Equivalently, a string structure is a chosen nullhomotopy of λ ∘ f.

**Problem.** A spin manifold X has a string structure exactly when ½p₁(X) = 0. The string structures on X form the homotopy fibre of ½p₁ on X.

**How the definition helps.** A lift exists exactly when λ ∘ f is nullhomotopic, that is when ½p₁(X) = 0 (our own explanation). Mapping out of X preserves homotopy fibres, so the lifts form the homotopy fibre of ½p₁ on X.

**nLab:** [string structure](https://ncatlab.org/nlab/show/string+structure). It says: “The 2-groupoid of string structure on X is the homotopy fiber of ½𝐩₁<sup>X</sup>”

**Sources:**

- [Timothy Killingback, World-sheet anomalies and loop geometry, Nuclear Physics B 288 (1987) 578–588](https://doi.org/10.1016/0550-3213(87)90229-X)
- [Hisham Sati, Urs Schreiber, Jim Stasheff, Twisted differential String and Fivebrane structures, Comm. Math. Phys. 315 (2012), arXiv:0910.4001](https://arxiv.org/abs/0910.4001)

### Fusion recovers string structures from loops

**Remember:** A fusion spin structure lifts the looped spin frame bundle by the loop spin group's circle extension, with associative fusion Lₐᵦ ⊗ Lᵦ𝒸 → Lₐ𝒸.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57R15 (Specialized structures on manifolds (spin manifolds, framed manifolds, etc.)), 53C27. arXiv math.AT, math.DG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A fusion spin structure on the loop space of M lifts the looped spin frame bundle through the basic central circle extension of the loop spin group. It adds fusion: smooth, associative, action-compatible isomorphisms Lₐᵦ ⊗ Lᵦ𝒸 → Lₐ𝒸, where a, b, c are paths with common endpoints. Here Lₐᵦ is the circle fibre over the loop a followed by reversed b.

**Problem.** Let M be a spin manifold of dimension three or at least five. Its free loop space admits a fusion spin structure exactly when M admits a string structure, a trivialization of half its first Pontryagin class.

**How the definition helps.** Fusion records how loops are glued from paths, which is the data needed to rebuild a string structure on M (our own). Without fusion this fails: a spin bundle with nonzero half Pontryagin class can still have a spin loop bundle. Waldorf proves the reconstruction theorem.

**nLab:** [From String structures to Spin structures on loop spaces](https://ncatlab.org/nlab/show/From+String+structures+to+Spin+structures+on+loop+spaces). It says: “what Waldorf calls a fusion extension of ℒSpin.”

**Sources:**

- [Konrad Waldorf, Spin structures on loop spaces that characterize string manifolds (2016)](https://msp.org/agt/2016/16-2/agt-v16-n2-p02-s.pdf)

### String trivializations integrate Chern–Simons holonomy

**Remember:** A geometric string structure identifies a spin connection's ½p₁ higher circle bundle with the trivial bundle carrying a global 3-form H.

*True by definition. Confidence: medium.* MSC 57R15 (Specialized structures on manifolds (spin manifolds, framed manifolds, etc.)), 53C27. arXiv math.DG, math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A spin connection gives a higher circle bundle with connection that represents the differential class of half the first Pontryagin class. A geometric string structure identifies this bundle with the trivial bundle carrying one global 3-form H as its connection.

**Problem.** On every smooth integral 3-cycle, the differential half-Pontryagin class evaluates to the integral of H modulo integers.

**How the definition helps.** On the trivial bundle with connection H, holonomy over a closed cycle is the integral of H (our own). Comparing higher circle bundles with differential characters carries this value to the differential class (our own). A purely topological trivialization supplies no such form (our own).

**nLab:** [differential string structure](https://ncatlab.org/nlab/show/differential+string+structure). It says: “a choice of equivalence λ of the Chern-Simons circle 3-bundle with connection”

**Sources:**

- [Konrad Waldorf, String connections and Chern-Simons theory (2013)](https://doi.org/10.1090/S0002-9947-2013-05816-3)

### Inertia makes holonomy flat

**Remember:** The inertia orbifold consists locally in charts (U, G) of pairs (x, g) with g·x = x, where h sends (x, g) to (h·x, hgh⁻¹).

*True by definition.* MSC 57R18 (Topology and geometry of orbifolds), 81T30. arXiv math.DG, hep-th. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The inertia orbifold has, in a chart U with group G, the pairs (x,g) with g·x = x, where h sends (x,g) to (h·x, hgh⁻¹). Each pair is a constant loop at x closed up by the symmetry g.

**Problem.** A gerbe with connection on an orbifold, a higher analogue of a line bundle, has a holonomy line bundle over loops (our own). On the inertia orbifold this holonomy line has flat connection, even when the gerbe has nonzero curvature.

**How the definition helps.** On a constant loop the circle tangent is zero, so the gerbe curvature integrated around the circle vanishes (our own). This uses the curvature formula of Lupercio and Uribe for the holonomy line (our own). The closing symmetry can still act on the flat line (our own).

**nLab:** [inner local system](https://ncatlab.org/nlab/show/inner+local+system). It says: “is a family of local systems (in fact flat connections with coefficients in U(1)) on loci with non-trivial automorphisms”

**Sources:**

- [Ernesto Lupercio and Bernardo Uribe, Holonomy for gerbes over orbifolds (2006), §5](https://doi.org/10.1016/j.geomphys.2005.08.006)
- [Ernesto Lupercio and Bernardo Uribe, An introduction to gerbes on orbifolds (2004), §§3–4](https://doi.org/10.5802/ambp.190)

### A Gaussian Thom form turns Chern–Gauss–Bonnet into setting x to zero

**Remember:** The Mathai–Quillen form is a Berezin integral over odd fibre variables of a fibrewise Gaussian with curvature Ω in the exponent, representing the Thom class.

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 58A50, 81T45. arXiv math.DG, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let E be an oriented Euclidean vector bundle of rank 2m with a metric connection of curvature Ω. The Mathai–Quillen form U is a Berezin integral over odd fibre variables of a Gaussian in the fibre point x, with Ω in the exponent. It is closed, decays like exp(−\|x\|²) on each fibre and has fibre integral one, so it represents the Thom class.

**Problem.** Let M be a closed oriented Riemannian manifold of dimension 2m, and let Ω be the curvature of its Levi-Civita connection. Then χ(M) is the integral over M of the Pfaffian of Ω/2π.

**How the definition helps.** On the zero section x = 0 the Gaussian factor is one. So U restricts to the Berezin integral of the curvature exponential, which is the Pfaffian form (our own). The restriction of a Thom form to the zero section represents the Euler class, and the Euler class of TM evaluated on M is χ(M). The work moves into proving that U is closed with fibre integral one.

**Wikipedia:** [Mathai–Quillen formalism](https://en.wikipedia.org/wiki/Mathai%E2%80%93Quillen_formalism). It says: “they obtained a nice Gaussian shape representative of the Thom class in cohomology, which has a peak along the zero section.”

**Sources:**

- [V. Mathai and D. Quillen, Superconnections, Thom classes, and equivariant differential forms, Topology 25 (1986) 85–110](https://doi.org/10.1016/0040-9383(86)90007-8)

### Antipodes force flat Euler two-torsion

**Remember:** The flat Euler class of a flat oriented rank-r Euclidean bundle integrates the normalized sphere fibre form, zero horizontally, over (r−1)-cycle lifts mod ℤ.

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 53C05. arXiv math.DG, math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The flat Euler class of a flat oriented Euclidean bundle of rank r gives each integral (r−1)-cycle a value modulo integers. It integrates the normalized fibre volume form of the unit sphere bundle, extended by zero on horizontal vectors, over any homology lift of the cycle.

**Problem.** For every flat oriented Euclidean bundle of odd rank at least three, twice the flat Euler class is zero.

**How the definition helps.** In odd rank the antipodal map negates the sphere volume form but keeps the projected cycle, so the value equals its negative (our own). The homology sequence makes the value independent of the lift (our own).

**nLab:** [secondary characteristic class](https://ncatlab.org/nlab/show/secondary+characteristic+class). It says: “If that curvature form happens to vanish, the corresponding Chern-Simons form itself becomes closed, and now itself represents a cohomology class, in one degree lower.”

**Sources:**

- [Jeff Cheeger and James Simons, Differential characters and geometric invariants (1985), Proposition 8.12](https://math.mit.edu/juvitop/pastseminars/notes_2019_Fall/cheeger-simons.pdf)

### Bott characters retain normal torsion

**Remember:** A flat degree-k differential character is a homomorphism from integral (k−1)-homology to ℝ/ℤ with zero curvature, whose integral class can be nonzero torsion.

*Makes the theorem clean to state or prove.* MSC 57R20 (Characteristic classes and numbers in differential topology), 57R30. arXiv math.DG, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A flat degree-k differential character is a homomorphism from integral homology in degree k−1 to ℝ/ℤ. Its curvature is zero, but its integral class, up to sign the Bockstein of the corresponding cohomology class, can be nonzero torsion.

**Problem.** A smooth codimension-two foliation can have a normal plane bundle whose squared first Pontryagin class is nonzero integrally, although its adapted curvature form vanishes. The differential character of this class is then flat, and its integral class is nonzero torsion (our own).

**How the definition helps.** A flat character has zero curvature but may have a nonzero torsion class (our own example). Take the total space of the flat line with generator holonomy over the nine-dimensional lens space with fundamental group ℤ/3, with its horizontal foliation. Along the zero section the normal bundle is that line, and its squared Pontryagin class restricts to c₁⁴, which generates degree-eight integral cohomology ℤ/3.

**Paper or page:** [Characteristic classes for flat Diff(M)-foliations](https://arxiv.org/abs/2311.09160). It says: “is injective for all ℓ ≥ 0.”

**Sources:**

- [Jeff Cheeger and James Simons, Differential characters and geometric invariants (1985), Theorem 7.4 and Corollary 7.5](https://math.mit.edu/juvitop/pastseminars/notes_2019_Fall/cheeger-simons.pdf)
- [Steven Hurder, Characteristic classes for flat Diff(M)-foliations](https://arxiv.org/abs/2311.09160)

### Determinants give first flat Chern classes

**Remember:** The first differential Chern class of a flat complex bundle maps each loop to log parallel transport on its determinant line over 2πi mod ℤ.

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 53C05. arXiv math.DG, math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The first differential Chern class of a flat complex bundle is that of its determinant line, the top exterior power. On a loop it is the logarithm of parallel transport on that line, divided by 2πi, modulo integers.

**Problem.** Let T be the parallel transport matrix of a flat complex bundle around a loop. The first differential Chern class of the bundle on that loop is log(det T)/2πi, modulo integers.

**How the definition helps.** Transport on the top exterior power is the determinant of the transport matrix, so the value is the logarithm of that determinant over 2πi (our own explanation). The source's Proposition 4.4 identifies this with the universal differential class, with a sign that it specifies.

**Paper or page:** [Classification of indecomposable reflexive modules on quotient singularities through Atiyah--Patodi--Singer theory](https://arxiv.org/abs/2504.21204). It says: “\\widehat{c}<sub>\\rho ,1</sub>(\\bar{\\nu })=\\widehat{c}<sub>\\det (\\rho ),1</sub>(\\bar{\\nu })=\\frac{1}{2\\pi i}\\log (\\det (\\rho )\_{\\mathrm{Ab}}(\\bar{\\nu }))”

**Sources:**

- [Jeff Cheeger and James Simons, Differential characters and geometric invariants (1985), §4 and §8](https://math.mit.edu/juvitop/pastseminars/notes_2019_Fall/cheeger-simons.pdf)
- [José Antonio Arciniega Nevárez, José Luis Cisneros-Molina and Agustín Romano Velázquez, Classification of indecomposable reflexive modules on quotient singularities through Atiyah–Patodi–Singer theory (2025)](https://arxiv.org/abs/2504.21204)

### Differential Euler classes multiply

**Remember:** The differential Euler class of an oriented metric Euclidean bundle is the unique natural differential character with Euler curvature and Euler class.

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 53C08. arXiv math.DG, math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A differential character is a homomorphism h from smooth cycles to ℝ/ℤ with h(∂c) = ∫<sub>c</sub> ω modulo integers for one fixed form ω, its curvature. The differential Euler class of an oriented Euclidean bundle with metric connection is a natural differential character on cycles one dimension below the rank. It is the unique one whose curvature is the Euler form and whose integral class is the Euler class.

**Problem.** Take two oriented Euclidean bundles of positive even rank with metric connections, and their direct sum with the sum connection. The differential Euler class of the sum is the product of the two differential Euler classes.

**How the definition helps.** By uniqueness it is enough to check the curvature and the integral class of the product, and both multiply under direct sums. Our own summary applies uniqueness to the universal pair of bundles, which avoids a calculation on individual cycles.

**nLab:** [Cheeger-Simons homomorphism](https://ncatlab.org/nlab/show/Cheeger-Simons+homomorphism). It says: “the Cheeger-Simons homomorphism refines this to an assignment of secondary characteristic classes in ordinary differential cohomology to principal connections”

**Sources:**

- [Jeff Cheeger and James Simons, Differential characters and geometric invariants (1985), Theorem 3.6](https://math.mit.edu/juvitop/pastseminars/notes_2019_Fall/cheeger-simons.pdf)

### Differential normal classes bound conformal immersions

**Remember:** The i-th inverse differential Pontryagin class of a Riemannian manifold is (−1)ⁱ times the degree-4i part of the inverse complexified tangent total differential Chern class.

*Makes the theorem clean to state or prove.* MSC 57R20 (Characteristic classes and numbers in differential topology), 53C05. arXiv math.DG, math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The inverse differential Pontryagin classes of a Riemannian manifold start from the total differential Chern class of its complexified tangent bundle with the Levi-Civita connection. This class lives in the ring of differential characters, which refine cohomology classes by the data of a connection. The class of index i is (−1)ⁱ times the degree-4i part of its inverse in that ring.

**Problem.** If a Riemannian manifold admits a conformal immersion into Euclidean space of codimension k, its inverse differential Pontryagin classes vanish for 2i &gt; k.

**How the definition helps.** For an immersion with the induced metric, Cheeger and Simons identify the inverse tangent class with the normal bundle's class. The complexified normal bundle has rank k, so its Chern classes above index k vanish. Our own summary then uses conformal invariance to pass to the given metric.

**nLab:** [secondary characteristic class](https://ncatlab.org/nlab/show/secondary+characteristic+class). It says: “Using refined Chern-Weil theory the notions of curvature characteristic forms and their Chern-Simons forms are unified into the notion of cocycles in ordinary differential cohomology.”

**Sources:**

- [Jeff Cheeger and James Simons, Differential characters and geometric invariants (1985), Theorem 6.2 and §5](https://math.mit.edu/juvitop/pastseminars/notes_2019_Fall/cheeger-simons.pdf)

### Exact transgression preserves differential Chern classes

**Remember:** A structured Hermitian bundle is a Hermitian bundle equipped with unitary connections modulo having an exact Chern character transgression.

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 53C05. arXiv math.DG, math.AT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A structured Hermitian bundle is a Hermitian bundle with an equivalence class of unitary connections. Two connections are equivalent when their Chern character transgression is exact. This transgression is the odd form that integrates Chern character curvature along a path between the connections.

**Problem.** Over a compact smooth manifold, each differential Chern class depends only on the structured Hermitian bundle. It extends to formal differences of such bundles in differential K-theory.

**How the definition helps.** Each Chern form is a polynomial in Chern character forms, so an exact Chern character transgression makes each Chern transgression exact (our own summary). The connection-change formula then gives equal classes. Ho uses the direct sum formula to pass to formal differences.

**nLab:** [differential K-theory](https://ncatlab.org/nlab/show/differential+K-theory). It says: “two connections on a vector bundle are taken to be the same representative of a differential K-cocycle if they are related by a concordance such that the corresponding Chern-Simons form is exact.”

**Sources:**

- [Man-Ho Ho, On differential characteristic classes (2015), §3.2](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/40022D852E2A3F395D25C626125F268C/S1446788714000627a.pdf/on_differential_characteristic_classes.pdf)

### Flat determinants detect trivial bundles

**Remember:** The first secondary Chern class of a flat complex bundle sends each loop to log(det parallel transport) divided by 2πi, modulo integers.

*Rules out counterexamples.* MSC 57R20 (Characteristic classes and numbers in differential topology), 53C05. arXiv math.DG, math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The first secondary Chern class of a flat complex bundle records the determinant of parallel transport around each loop. Its value on a loop is the logarithm of that determinant divided by 2πi, modulo integers.

**Problem.** On a closed oriented rational homology three-sphere, a flat complex bundle is topologically trivial exactly when parallel transport around every loop has determinant one.

**How the definition helps.** The coboundary of this class, from ℝ/ℤ to integer coefficients, is the integral first Chern class up to sign. It is injective when rational first cohomology vanishes, so the determinant of transport detects the first Chern class. In dimension three, rank and first Chern class classify complex bundles. On S¹ × S², a flat line with nontrivial transport around the circle is still topologically trivial (our own counterexample).

**Paper or page:** [Classification of indecomposable reflexive modules on quotient singularities through Atiyah--Patodi--Singer theory](https://arxiv.org/abs/2504.21204). It says: “The representation ρ is topologically trivial if and only if cᵨ,₁ = 0, if and only if ĉᵨ,₁ = 0.”

**Sources:**

- [José Antonio Arciniega Nevárez, José Luis Cisneros-Molina and Agustín Romano Velázquez, Classification of indecomposable reflexive modules on quotient singularities through Atiyah–Patodi–Singer theory (2025)](https://arxiv.org/abs/2504.21204)

### Godbillon–Vey numbers obstruct foliated cobordism

**Remember:** For a cooriented codimension-1 foliation ker α with dα = β ∧ α on a closed oriented 3-manifold, the Godbillon–Vey number is ∫ β ∧ dβ.

*Makes the theorem clean to state or prove.* MSC 57R20 (Characteristic classes and numbers in differential topology), 57R30. arXiv math.DG, math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A cooriented codimension-one foliation is the kernel of a nowhere-zero one-form α, and dα = β ∧ α for some one-form β. Its Godbillon–Vey number, on a closed oriented three-manifold, is the integral of β ∧ dβ.

**Problem.** Every real number is the Godbillon–Vey number of some foliation of the three-sphere (Thurston). Two foliations with different numbers have no cooriented foliated cobordism, an oriented manifold whose foliation restricts to them on its boundary.

**How the definition helps.** The form β ∧ dβ is closed wherever the foliation is defined, so Stokes' theorem on a foliated cobordism makes the two boundary integrals equal. The ends keep their original orientations. Our own summary uses independence of α and β for the invariant and Thurston's construction for the range.

**Wikipedia:** [William Thurston](https://en.wikipedia.org/wiki/William_Thurston). It says: “whose Godbillon–Vey invariants (after Claude Godbillon and Jacques Vey) take every real value.”

**Sources:**

- [William Thurston, Noncobordant foliations of S³ (1972)](https://doi.org/10.1090/S0002-9904-1972-12975-6)

### Integral lifts distinguish identical curvatures

**Remember:** A degree-2k Cheeger–Simons pair for G consists of an invariant degree-k Lie algebra polynomial P and u ∈ H²ᵏ(BG; ℤ) with real image the Chern–Weil class of P.

*Makes the theorem clean to state or prove.* MSC 57R20 (Characteristic classes and numbers in differential topology), 53C08. arXiv math.DG, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let G be a Lie group with classifying space BG. A degree-2k Cheeger–Simons pair is an invariant degree-k polynomial P on the Lie algebra with a class u ∈ H²ᵏ(BG; ℤ). The real image of u must be the Chern–Weil class of P.

**Problem.** For the cyclic group of order two, the zero polynomial lies in two Cheeger–Simons pairs of degree two. They give two distinct natural differential characteristic classes with the same zero curvature.

**How the definition helps.** For G of order two, H²(BG; ℤ) has order two and both its classes map to zero over ℝ, so both pair with the zero polynomial (our own example). The Cheeger–Simons theorem refines each pair to a natural differential class with that integral class, so the two refinements differ.

**nLab:** [Cheeger-Simons homomorphism](https://ncatlab.org/nlab/show/Cheeger-Simons+homomorphism). It says: “the Cheeger-Simons homomorphism refines this to an assignment of secondary characteristic classes in ordinary differential cohomology to principal connections”

**Sources:**

- [Jeff Cheeger and James Simons, Differential characters and geometric invariants (1985), Theorem 2.2](https://math.mit.edu/juvitop/pastseminars/notes_2019_Fall/cheeger-simons.pdf)

### Mapping tori give Chern–Simons holonomy

**Remember:** A degree-4 differential character maps smooth 3-cycles to ℝ/ℤ with h(∂c) = ∫<sub>c</sub> ω mod ℤ, and fibre integration over surfaces gives Chern–Simons holonomy.

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 53C08, 58J28. arXiv math.DG, math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A degree-four differential character is a homomorphism h from smooth three-cycles to ℝ/ℤ. For one fixed four-form ω, h(∂c) = ∫<sub>c</sub> ω modulo integers for every smooth four-chain c. Its fibre integral along a bundle of closed oriented surfaces is a degree-two character on the base, the holonomy of the Chern–Simons line bundle.

**Problem.** Let h be a degree-four differential character on the total space of a bundle of closed oriented surfaces. Around each loop in the base, parallel transport of the Chern–Simons line bundle equals exp(2πi h(T)), where T is the three-cycle of surfaces over the loop.

**How the definition helps.** Fibre integration evaluates the character on the three-manifold swept out by the surfaces over the loop, which is the mapping torus of the surface family (our own explanation). This replaces building transport by gluing local trivializations of the line (our own).

**nLab:** [fiber integration in ordinary differential cohomology](https://ncatlab.org/nlab/show/fiber+integration+in+ordinary+differential+cohomology). It says: “is the partial higher holonomy operation for circle n-bundles with connection”

**Sources:**

- [Daniel Freed, Classical Chern–Simons Theory, Part 2 (2002)](https://www.ma.utexas.edu/users/dafr/cs2.pdf)

### Trivializations recover Chern–Simons integrals

**Remember:** The Chern–Simons form on P is the transgression from the tautological trivial connection on π\*P to the pulled-back connection.

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 53C08. arXiv math.DG, math.AT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The Chern–Simons form of a connection on a principal bundle π: P → M is a form on the total space P. The pulled-back bundle π\*P = P ×<sub>M</sub> P has the tautological section p ↦ (p,p), which gives a trivial connection. The Chern–Simons form is the transgression form from that trivial connection to the pulled-back connection, whose derivative is the pulled-back characteristic form.

**Problem.** On the total space, the differential characteristic class evaluates on cycles by integrating this Chern–Simons form modulo integers. A global section gives the same formula on the base.

**How the definition helps.** The trivial connection has zero differential characteristic class in positive degree, by naturality from a point (our own argument). The connection-change formula then makes the class equal the integral of the Chern–Simons form modulo integers. Pullback along any global section gives the base formula.

**nLab:** [secondary characteristic class](https://ncatlab.org/nlab/show/secondary+characteristic+class). It says: “Using refined Chern-Weil theory the notions of curvature characteristic forms and their Chern-Simons forms are unified into the notion of cocycles in ordinary differential cohomology.”

**Wikipedia:** [Chern–Simons form](https://en.wikipedia.org/wiki/Chern%E2%80%93Simons_form). It says: “The right-hand side of this equation is proportional to the k-th Chern character of the connection A.”

**Sources:**

- [Jeff Cheeger and James Simons, Differential characters and geometric invariants (1985), Propositions 2.8–2.9](https://math.mit.edu/juvitop/pastseminars/notes_2019_Fall/cheeger-simons.pdf)

### Truncation closes mixed foliation forms

**Remember:** The codimension-q truncated Weil algebra is ℝ\[c₁,…,c<sub>q</sub>\] ⊗ Λ(y₁,…,y<sub>q</sub>) with deg cᵢ = 2i, deg yᵢ = 2i−1, dyᵢ = cᵢ, dcᵢ = 0, killing c-monomials above degree 2q.

*True by definition.* MSC 57R20 (Characteristic classes and numbers in differential topology), 57R30. arXiv math.DG, math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The truncated Weil algebra in codimension q is ℝ\[c₁,…,c<sub>q</sub>\] ⊗ Λ(y₁,…,y<sub>q</sub>), with deg cᵢ = 2i, deg yᵢ = 2i−1, dcᵢ = 0 and dyᵢ = cᵢ. In it, every monomial in the cᵢ of degree above 2q is set to zero.

**Problem.** Take a smooth codimension-q foliation with framed normal bundle and a homogeneous polynomial c in the cⱼ of degree at most 2q. Whenever cᵢc has degree above 2q, the element yᵢc of the truncated Weil algebra is closed and gives a secondary class of the foliation.

**How the definition helps.** In the truncated algebra d(yᵢc) = cᵢc is zero, so yᵢc is a cocycle (our own calculation). Bott vanishing, that normal Chern forms of a foliation vanish above degree 2q, justifies the cutoff. The characteristic map sends the class to the manifold using the chosen normal frame.

**nLab:** [Bott connection](https://ncatlab.org/nlab/show/Bott+connection). It says: “for any connection on the (co)normal bundle and defined on all vector fields on X which restricts to the above along leaves”

**Paper or page:** [Rigid secondary characteristic classes](https://arxiv.org/abs/2403.09371). It says: “of graded degree $deg(c<sub>J</sub>) &gt; 2q$, the Chern form $c<sub>J</sub>(\\Omega ({\\nabla ^{{\\mathcal F}}}))$ is identically zero.”

**Sources:**

- [Raoul Bott, On characteristic classes in the framework of Gelfand–Fuks cohomology (1976)](https://www.numdam.org/item/AST_1976__32-33__113_0/)
- [Steven Hurder, Rigid secondary characteristic classes](https://arxiv.org/abs/2403.09371)

### Universal flat classes live on discrete groups

**Remember:** A flat principal G-bundle has an atlas of locally constant transition functions, making it a principal bundle for G with the discrete topology.

*Makes the theorem clean to state or prove.* MSC 57R20 (Characteristic classes and numbers in differential topology), 55R40. arXiv math.DG, math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A flat principal G-bundle is a bundle with an atlas whose transition functions are locally constant, compatible flat atlases giving the same structure. So it is a bundle for G with the discrete topology.

**Problem.** Fix a positive-degree integral characteristic class and an invariant polynomial that represents it over the reals. Then one universal secondary class, with coefficients in ℝ/ℤ, gives the secondary class of every flat principal G-bundle by pullback.

**How the definition helps.** A flat bundle is pulled back from the classifying space of G with the discrete topology (our own summary). So one universal class there gives every flat bundle's class by naturality. Cheeger and Simons construct that universal class with coefficients in ℝ/ℤ.

**nLab:** [Cheeger-Simons differential character](https://ncatlab.org/nlab/show/Cheeger-Simons+differential+character). It says: “in particular if the curvature characteristic form vanishes so that the corresponding Chern-Simons form becomes closed”

**Sources:**

- [Jeff Cheeger and James Simons, Differential characters and geometric invariants (1985), §8](https://math.mit.edu/juvitop/pastseminars/notes_2019_Fall/cheeger-simons.pdf)

### Universal foliation classes pull back

**Remember:** A smooth codimension-q Haefliger cocycle maps open sets continuously to ℝᑫ, glued by composable local diffeomorphism germs whose derivatives a framing trivializes.

*Makes the theorem clean to state or prove.* MSC 57R20 (Characteristic classes and numbers in differential topology), 57R30, 55R40. arXiv math.DG, math.AT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A smooth codimension-q Haefliger cocycle on a space gives each set of an open cover a continuous map to ℝᑫ. On overlaps, germs of local diffeomorphisms of ℝᑫ relate these maps, and the germs compose correctly on triple overlaps. A framing trivializes the rank-q bundle glued by the derivatives of the germs.

**Problem.** A framed foliation gives a framed Haefliger cocycle, and the framed Haefliger classifying space classifies such cocycles. Every secondary class that the truncated Weil algebra gives a framed foliation is the pullback of a universal class on that space.

**How the definition helps.** Every framed foliation is pulled back from the framed Haefliger classifying space, so its secondary classes are pulled back too. Our own summary uses the universal characteristic map of Theorem 3.2 to obtain the pullback formula.

**Paper or page:** [Rigid secondary characteristic classes](https://arxiv.org/abs/2403.09371). It says: “There is a well-defined universal characteristic map”

**Sources:**

- [Raoul Bott and André Haefliger, On characteristic classes of Γ-foliations (1972)](https://doi.org/10.1090/S0002-9904-1972-13101-X)
- [Steven Hurder, Rigid secondary characteristic classes](https://arxiv.org/abs/2403.09371)

### A bounded Euler cocycle makes the Milnor–Wood inequality one line

**Remember:** For orientation-preserving circle homeomorphisms lifted to ℝ with 0 ≤ g̃(0) &lt; 1, the Euler cocycle is the integer c(g, h) = g̃h̃ − (gh)̃.

*True by definition.* MSC 57R22 (Topology of vector bundles and fiber bundles), 37E10, 20J06. arXiv math.GT, math.DS. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let a group G act on the circle ℝ/ℤ by orientation-preserving homeomorphisms, and lift each g to the homeomorphism g̃ of ℝ that commutes with x ↦ x + 1 and has 0 ≤ g̃(0) &lt; 1. The Euler cocycle is the integer c(g, h) with g̃h̃ = (gh)̃ + c(g, h). Its class in H<sup>2</sup>(G; ℤ) is the Euler class of the action, and for a surface group the Euler number e is the value of this class on the fundamental class of the surface.

**Problem.** For every action of the fundamental group of a closed oriented surface of genus g ≥ 1 on the circle by orientation-preserving homeomorphisms, the Euler number satisfies \|e\| ≤ 2g − 2. This is the Milnor–Wood inequality in the form that Wood proved.

**How the definition helps.** The Euler cocycle is bounded: g̃(h̃(0)) lies in \[0, 2) and (gh)̃(0) lies in \[0, 1), so c takes only the values 0 and 1 (our own). So the real cocycle c − 1/2, which differs from c by a coboundary, has absolute value at most 1/2, and \|e\| is at most 1/2 times the least ℓ¹-norm of a real cycle that represents the fundamental class (our own). The work goes into showing that this least norm is at most 4g − 4: a triangulation with one vertex of a d-sheeted cover has 4d(g − 1) + 2 triangles, and dividing by d gives the bound as d grows (our own). Wood's own proof instead estimates how far a product of g commutators of lifts can move a point (our own).

**Wikipedia:** [Milnor–Wood inequality](https://en.wikipedia.org/wiki/Milnor%E2%80%93Wood_inequality). It says: “Let π: E → Σ<sub>g</sub> be a flat oriented topological circle bundle. Then the Euler number of the bundle satisfies \|e(π)\| ≤ 2g −2.”

**Sources:**

- [J. W. Wood, Bundles with totally disconnected structure group, Commentarii Mathematici Helvetici 46 (1971), 257–273](https://doi.org/10.1007/BF02566843)

### In cohesive higher geometry every foliation is simple

**Remember:** In differential cohesion, a foliation of X is a formally smooth 1-epimorphism X → X//𝒟 onto its leaf stack, with fibres as leaves.

*True by definition. Confidence: low.* MSC 57R30 (Foliations in differential topology; geometric theory), 18F40, 18N60. arXiv math.DG, math.CT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** In differential cohesion, a setting where spaces may be higher stacks, a foliation of X is a map X → X//𝒟 onto its leaf stack. The map must be a formally smooth 1-epimorphism, which is the analogue there of a surjective submersion. The leaves are the fibres of this map over points.

**Problem.** A foliation is simple if its leaves are the fibres of a surjective submersion onto a leaf space. In differential cohesion every foliation is simple in the analogous sense, and for an étale foliation groupoid its leaves are the traditional leaves.

**How the definition helps.** The defining map already shows each leaf as a fibre. In our own groupoid description, the fibre over a represented point projects onto its orbit, which is the traditional leaf.

**nLab:** [foliation](https://ncatlab.org/nlab/show/foliation). It says: “Because the quotient map to the leaf space of a general foliation is always a submersion/formally smooth morphism, just not always onto a manifold, but onto a higher space.”

**Sources:**

- [Urs Schreiber, Differential cohomology in a cohesive infinity-topos, 2013, arXiv:1310.7930](https://arxiv.org/abs/1310.7930)

### Flexible sheaves are defined so that the h-principle follows

**Remember:** A continuous sheaf on a polyhedron is flexible if restriction of germ sections from compact L to compact K ⊂ L is always a Serre fibration.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 57R42 (Immersions in differential topology), 18F20. arXiv math.DG, math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A continuous sheaf has topological spaces of sections and continuous restriction maps. Such a sheaf on a polyhedron is flexible if, for all compact K ⊂ L, restricting sections from L to K is a Serre fibration. So homotopies of sections over K lift to L, where sections over a compact set are germs on its neighbourhoods.

**Problem.** Every flexible sheaf on a polyhedron satisfies the parametric h-principle. This principle says that its sections map by a weak homotopy equivalence to its formal sections, the continuous families of germs at the points (our own).

**How the definition helps.** Lifting homotopies through these restrictions lets one extend homotopies of sections from smaller compact sets to larger ones (our own). Gromov's flexible sheaf theorem uses this to prove the parametric h-principle.

**Paper or page:** [Fibration structure for Gromov h-principle](https://arxiv.org/abs/2102.03449), [Fibration structure for Gromov h-principle](https://arxiv.org/abs/2102.03449). It says: “Any flexible sheaf on a polyhedron satisfies the parametric h-principle.”

**Sources:**

- [K. Yamazaki, Fibration structure for Gromov h-principle, arXiv:2102.03449 (2022)](https://arxiv.org/abs/2102.03449)
- [M. Gromov, Partial Differential Relations, Springer (1986)](https://doi.org/10.1007/978-3-662-02267-2)

### A sliding closed puncture puts the closed-to-open map in the center

**Remember:** An open–closed 2D theory equips the circle with commutative Frobenius algebra C, the interval with symmetric Frobenius algebra A, and zipper maps i: C → A, j: A → C.

*True by definition. Confidence: medium.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 16L60, 81T40. arXiv math.QA, hep-th. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An open–closed 2D theory has a commutative Frobenius algebra C with trace λ<sub>C</sub> on the circle and a symmetric Frobenius algebra A with trace λ<sub>A</sub> on the interval. The zipper bordism from the circle to the interval gives a map i: C → A, and the reversed zipper gives j: A → C.

**Problem.** In every open–closed 2D field theory, i is an algebra map from C into the center of A. Also j is adjoint to i: λ<sub>A</sub>(i(c)a) = λ<sub>C</sub>(c j(a)) for all c and a.

**How the definition helps.** The products i(c)a and a·i(c) are discs with an interior hole on either side of a boundary mark (our own explanation). An isotopy moves the hole across, so they agree (our own). Both sides of the adjunction are the same annulus read in two ways (our own). Lauda and Pfeiffer show that these relations and the Cardy condition are complete.

**nLab:** [2d TQFT -- table](https://ncatlab.org/nlab/show/2d+TQFT+--+table). It says: “Frobenius algebra A with trace map B → Z(A) and Cardy condition”

**Sources:**

- [A. D. Lauda and H. Pfeiffer, Open–closed strings: two-dimensional extended TQFTs and Frobenius algebras, Topology and its Applications 155 (2008), 623–666](https://doi.org/10.1016/j.topol.2007.11.005)

### A trivial orthogonal action on correspondences makes unoriented theories spaces with O(n)-action

**Remember:** Corr<sub>n</sub> is the (∞,n)-category with spaces as objects and spans of spans as higher morphisms, where a span from X to Y is a space Z with maps to X and Y.

*True by definition. Confidence: medium.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 18N65. arXiv math.AT, math.CT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The (∞,n)-category of correspondences Corr<sub>n</sub> has spaces as objects and spans of spans as higher morphisms. A span from X to Y is a space Z with maps to X and to Y.

**Problem.** Unoriented fully extended n-dimensional theories with values in correspondences are equivalent to spaces X with an O(n)-action. For ∞-groupoids, the theory sends Σ to the space of lifts of its tangent map Σ → BO(n) to X//O(n).

**How the definition helps.** By the cobordism hypothesis, unoriented theories are homotopy fixed points of the canonical O(n) action on fully dualizable objects (our own explanation). In Corr<sub>n</sub> every object is fully dualizable and this action is trivial, and a homotopy fixed point of a trivial action is an object with an O(n)-action (our own explanation). So the classification needs no further computation. The work went into the cobordism hypothesis and into the triviality of the O(n) action on correspondences, which the nLab states without proof.

**nLab:** [cobordism hypothesis](https://ncatlab.org/nlab/show/cobordism+hypothesis). It says: “Local unoriented-topological field theory Bord<sub>n</sub><sup>⊔</sup> → Corr<sub>n</sub>(H)<sup>⊗</sup> are equivalent to objects X ∈ H equipped with an O(n)-∞-action.”

**Sources:**

- [J. Lurie, On the classification of topological field theories, Current Developments in Mathematics 2008 (2009), 129–280](https://doi.org/10.4310/CDM.2008.v2008.n1.a3)

### An odd periodic circle forces the doubly periodic torus to give −1

**Remember:** In a super-vector-space spin theory, closing Y × \[0, 1\] with the periodic spin structure gives the supertrace, with −1 on odd vectors, while antiperiodic gives the ordinary trace.

*True by definition. Confidence: medium.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 81T45, 57R15. arXiv math-ph, math.GT. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The supertrace of a linear map on a super vector space is its trace with a sign −1 on odd vectors. In a spin theory with values in super vector spaces, closing a cylinder Y × \[0, 1\] into Y × S¹ with the periodic (non-bounding) spin structure gives the supertrace. Closing with the antiperiodic spin structure gives the ordinary trace.

**Problem.** Let an invertible spin theory in dimension 2 assign an odd line to the periodic circle. Then its partition function on a spin torus is (−1) to the power of the Arf invariant: −1 when both circles are periodic, and 1 otherwise.

**How the definition helps.** On the doubly periodic torus, the value is the supertrace of the identity on the odd line, which is −1 (our own). The antiperiodic circle bounds a disk, whose value is a nonzero even map from ℂ, so its line is even (our own). On the other three tori, either the line is even or the gluing gives the ordinary trace, so the value is 1 (our own). The work moves into constructing the Arf theory with this odd line (our own).

**Wikipedia:** [Super vector space](https://en.wikipedia.org/wiki/Super_vector_space). It says: “It effectively says that a minus sign is picked up whenever two odd elements are interchanged.”

**Sources:** none listed.

### Bordisms with maps to a space make 1D theories local systems

**Remember:** A 1D oriented field theory over X is a symmetric monoidal functor to vector spaces from oriented points and oriented 1-bordisms with maps to X up to homotopy.

*True by definition. Confidence: medium.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 18N65. arXiv math.AT, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A 1D oriented field theory over a space X is a symmetric monoidal functor from a bordism category to vector spaces. The objects are oriented points with maps to X, and the morphisms are oriented 1-dimensional bordisms with maps to X, up to homotopy.

**Problem.** For a connected space X, 1D oriented field theories over X with values in vector spaces are equivalent to finite-dimensional representations of π₁(X). A loop γ in X, viewed as a circle over X, gets the trace of the holonomy of γ.

**How the definition helps.** A point over x gives a finite-dimensional space V<sub>x</sub> (our own explanation). A path from x to y, read as an interval over X, gives an isomorphism V<sub>x</sub> → V<sub>y</sub> (our own). So the theory is a local system, and the circle over γ is the closed-up interval, whose value is the trace (our own). The work went into the cobordism hypothesis with maps to X, which makes such theories functors from the fundamental ∞-groupoid of X to fully dualizable objects.

**nLab:** [cobordism hypothesis](https://ncatlab.org/nlab/show/cobordism+hypothesis). It says: “Such theories are classified by X-families of fully dualizable objects.”

**Sources:**

- [J. Lurie, On the classification of topological field theories, Current Developments in Mathematics 2008 (2009), 129–280](https://doi.org/10.4310/CDM.2008.v2008.n1.a3)

### Boundary conditions as new generators become morphisms out of the unit

**Remember:** In a bordism category with singularities, a boundary condition is a generating 1-morphism from the empty manifold to the point that labels boundaries where bordisms end.

*True by definition. Confidence: medium.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 18N65, 81T45. arXiv math.AT, hep-th. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** In the bordism category with singularities, a boundary condition is a new generating 1-morphism from the empty manifold to the point. Bordisms may then end on a boundary that carries this label.

**Problem.** Let C be a symmetric monoidal (∞,n)-category with all duals. Framed fully extended theories in C with one kind of boundary are equivalent to a fully dualizable object A with a morphism 1 → A from the unit.

**How the definition helps.** The enlarged bordism category is free on the point and on the new generator (our own explanation). So a functor out of it is the image of the point together with the image of the generator, a morphism 1 → A. The work went into Lurie's cobordism hypothesis for manifolds with singularities.

**nLab:** [cobordism hypothesis](https://ncatlab.org/nlab/show/cobordism+hypothesis). It says: “extended TQFTs with such boundary data and with coefficients in some symmetric monoidal (∞,n)-category C with all dual are equivalent to choices of morphisms 1 → A”

**Sources:**

- [J. Lurie, On the classification of topological field theories, Current Developments in Mathematics 2008 (2009), 129–280](https://doi.org/10.4310/CDM.2008.v2008.n1.a3)

### Counting bundles by groupoid cardinality makes Dijkgraaf–Witten values basepoint-free

**Remember:** The untwisted Dijkgraaf–Witten value Z(M) sums 1/\|Aut(P)\| over isomorphism classes of principal G-bundles P on a closed manifold M for a finite group G.

*True by definition.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 81T45. arXiv math.QA, math.GT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The untwisted Dijkgraaf–Witten value Z(M), for a finite group G and closed manifold M, is the groupoid cardinality of G-bundles on M. It is the sum of 1/\|Aut(P)\| over isomorphism classes of principal G-bundles P.

**Problem.** Let M be a connected closed manifold and G a finite group. The untwisted Dijkgraaf–Witten value Z(M) equals \|Hom(π₁(M, x), G)\| / \|G\| for every basepoint x.

**How the definition helps.** The sum uses no basepoint, so neither does Z(M) (our own observation). For connected M and any basepoint x, monodromy identifies the bundle groupoid with G acting by conjugation on Hom(π₁(M,x),G) (our own explanation). That action groupoid has cardinality \|Hom(π₁(M,x),G)\| / \|G\|.

**nLab:** [Dijkgraaf-Witten theory](https://ncatlab.org/nlab/show/Dijkgraaf-Witten+theory), [groupoid cardinality](https://ncatlab.org/nlab/show/groupoid+cardinality). It says: “then the cardinality of the action groupoid X//G is \|X\|/\|G\|.”

**Sources:**

- [Robbert Dijkgraaf and Edward Witten, Topological gauge theories and group cohomology (1990)](https://doi.org/10.1007/BF02096988)
- [Daniel Freed and Frank Quinn, Chern-Simons theory with finite gauge group (1993)](https://doi.org/10.1007/BF02096860)

### Cutting a torus two ways gives the torus condition of crossed G-algebras

**Remember:** A crossed G-algebra ⊕L<sub>g</sub> has products L<sub>g</sub> ⊗ L<sub>h</sub> → L<sub>gh</sub>, action φ<sub>h</sub>(L<sub>g</sub>) = L<sub>hgh</sub>⁻¹, and torus condition equating traces of c·φ<sub>h</sub> on L<sub>g</sub> and φ<sub>g</sub>⁻¹(c·−) on L<sub>h</sub> for c ∈ L<sub>k</sub>, k = ghg⁻¹h⁻¹.

*True by definition. Confidence: medium.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 20J06, 81T45. arXiv math.GT, math.QA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A 2D homotopy field theory with target K(G,1) is a field theory of surfaces with principal G-bundles, and it gives a circle with holonomy g a space L<sub>g</sub>. A crossed G-algebra is a graded algebra ⊕L<sub>g</sub> with products L<sub>g</sub> ⊗ L<sub>h</sub> → L<sub>gh</sub>, a G-action φ<sub>h</sub>(L<sub>g</sub>) = L<sub>hgh</sub>⁻¹ and some axioms. One axiom is the torus condition: for c in L<sub>k</sub> with k = ghg⁻¹h⁻¹, the maps c·φ<sub>h</sub> on L<sub>g</sub> and φ<sub>g</sub>⁻¹(c·−) on L<sub>h</sub> have equal traces (our own).

**Problem.** 2D homotopy quantum field theories with target K(G,1) are equivalent to crossed G-algebras (Turaev). For G trivial, this recovers commutative Frobenius algebras.

**How the definition helps.** Take a torus with one hole whose two loops have holonomies g and h, with c inserted in the hole. It is a closed-up cylinder over the g-circle and also over the h-circle (our own explanation). Each reading gives the value as a trace, so the two traces agree, and that is the torus condition. The work went into Turaev's proof that the crossed axioms are the only relations.

**nLab:** [HQFT](https://ncatlab.org/nlab/show/HQFT). It says: “If we look at the case n= 1 and with background an Eilenberg-Mac Lane space K(G,1) for a discrete group G, then HQFTs correspond to crossed G-algebras”

**Sources:**

- [V. Turaev, Homotopy Quantum Field Theory, EMS Tracts in Mathematics 10, European Mathematical Society (2010)](https://doi.org/10.4171/086)

### Derived sewing turns circles into loops

**Remember:** Derived sewing glues correspondences along a common boundary by homotopy fiber product, yielding Spec(B ⊗ᴸ<sub>R</sub> C) for affine derived schemes Spec B and Spec C over Spec R.

*True by definition.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 81T45. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Derived sewing glues two correspondences along their common boundary by homotopy fiber product, which keeps the higher homology of the intersection. For affine derived schemes Spec B and Spec C over Spec R, the glued object is Spec(B ⊗ᴸ<sub>R</sub> C).

**Problem.** Let an oriented two-dimensional field theory, valued in correspondences of derived schemes, assign X = Spec A to a point, with the canonical orientation data. The theory assigns to the circle Spec of the Hochschild chains of A.

**How the definition helps.** The circle is two arcs glued at both ends, and each arc gives the diagonal correspondence from X to X × X (our own). Derived sewing then gives the derived self-intersection of the diagonal, Spec of A ⊗ᴸ<sub>A⊗A</sub> A, which is the Hochschild chain complex (our own). The construction of the oriented theory shows that the two arcs carry these diagonal correspondences.

**Paper or page:** [Higher categories of push-pull spans, II: Matrix factorizations](https://arxiv.org/abs/2409.00219v2). It says: “Spec HC(A)”

**Sources:**

- [Higher categories of push-pull spans, II: Matrix factorizations](https://arxiv.org/abs/2409.00219v2)

### Dropping the cap makes noncompact 2D theories Calabi–Yau objects

**Remember:** Noncompact 2D bordisms omit the disc starting a circle, and a Calabi–Yau object is a dualizable object X with a circle-invariant counit dim X → 1 for evaluation and coevaluation.

*True by definition. Confidence: medium.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 18N65, 16E40. arXiv math.AT, math.QA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** In the noncompact 2D bordism (∞,2)-category, every surface component needs boundary on one fixed side, so the disc that starts a circle is missing. A Calabi–Yau object is a dualizable object X with a circle-invariant map dim X → 1 that is a counit for evaluation and coevaluation. Here dim X is the composite of coevaluation and evaluation, and 1 is the unit.

**Problem.** Functors from the noncompact 2D bordism category to a symmetric monoidal (∞,2)-category C are equivalent to Calabi–Yau objects of C, by evaluation at the point (Lurie, Theorem 4.2.11). For an algebra A, the structure is a circle-invariant trace on Hochschild homology that makes A self-dual.

**How the definition helps.** The disappearing-circle bordism survives but its adjoint does not, so the point must carry exactly a counit and no unit (our own explanation). The definition of a Calabi–Yau object records this half of full dualizability. The work moved into the noncompact cobordism hypothesis, which in chain complexes is Costello's theorem on topological conformal field theories.

**nLab:** [Calabi-Yau object](https://ncatlab.org/nlab/show/Calabi-Yau+object). It says: “out of a version of the (infinity,2)-category of cobordisms where all 2-cobordisms have at least one outgoing (ingoing) boundary component, are equivalently given by their value on the point, which is a Calabi-Yau object in C.”

**Sources:**

- [J. Lurie, On the classification of topological field theories, Current Developments in Mathematics 2008 (2009), 129–280](https://doi.org/10.4310/CDM.2008.v2008.n1.a3)
- [K. Costello, Topological conformal field theories and Calabi–Yau categories, Advances in Mathematics 210 (2007), 165–214](https://doi.org/10.1016/j.aim.2006.06.004)

### Duality as the O(1) action makes unoriented 1D theories inner product spaces

**Remember:** In dimension 1, O(1) = ℤ/2 acts on finite-dimensional vector spaces via V ↦ V\*, and a homotopy fixed point is an object with coherent isomorphisms to its images under the group.

*True by definition.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 18N65, 81T45. arXiv math.AT, math.CT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** In dimension 1, the group O(1) = ℤ/2 acts on the fully dualizable objects, here the finite-dimensional vector spaces, by sending V to its dual V\*. A homotopy fixed point of a group action is an object with coherent isomorphisms to its images under the group.

**Problem.** One-dimensional unoriented topological field theories with values in vector spaces are equivalent to finite-dimensional vector spaces with a nondegenerate symmetric bilinear form.

**How the definition helps.** By the cobordism hypothesis, unoriented 1D theories are the homotopy fixed points of the O(1) action on fully dualizable objects. A homotopy fixed point for the duality action is an isomorphism V → V\* equal to its own transpose (our own explanation). That is a nondegenerate symmetric form. The work went into the cobordism hypothesis, which makes the O(1) action exist and classifies unoriented theories by its fixed points.

**nLab:** [cobordism hypothesis](https://ncatlab.org/nlab/show/cobordism+hypothesis). It says: “In the 1d case, this O(1) action on dualizable objects takes every object to its dual, and an O(1) fixed point is indeed a vector space with a nondegenerate symmetric inner product.”

**Sources:**

- [J. Lurie, On the classification of topological field theories, Current Developments in Mathematics 2008 (2009), 129–280](https://doi.org/10.4310/CDM.2008.v2008.n1.a3)

### Gauge spans compose under sewing

**Remember:** A bordism induces a span of gauge groupoids of principal G-bundles and isomorphisms, composed along a common boundary by homotopy pullback matching boundary restrictions.

*Makes the theorem clean to state or prove.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 81T45. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a finite group G, the gauge groupoid of a manifold has principal G-bundles as objects and bundle isomorphisms as arrows. Restriction to the boundary turns a bordism into a span of gauge groupoids. A homotopy pullback over the common boundary records a bundle on each side and an isomorphism between their boundary restrictions.

**Problem.** Let an oriented three-dimensional bordism be glued from two pieces along their common boundary. The gauge groupoid of the glued bordism is equivalent to the homotopy pullback of the gauge groupoids of the pieces over that of the boundary.

**How the definition helps.** Gluing two bundles along a collar by a boundary isomorphism inverts restriction, up to natural isomorphism (our own). Arrows glue the same way: two bundle isomorphisms that respect the boundary identification glue to one isomorphism (our own).

**Paper or page:** [A geometrical description of untwisted Dijkgraaf-Witten TQFT with defects](https://arxiv.org/abs/2410.18049v1). It says: “to a stratified surface Σ with defect data its gauge groupoid”

**Sources:**

- [A geometrical description of untwisted Dijkgraaf-Witten TQFT with defects](https://arxiv.org/abs/2410.18049v1)

### Graded Frobenius structures survive suspension

**Remember:** A (c,d)-graded Frobenius algebra is a graded abelian group with degree-c product and degree-d coproduct obeying signed Frobenius relations via a monoidal functor from pGCob(c,d).

*Makes the theorem clean to state or prove.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)). arXiv math.AT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A (c,d)-graded Frobenius algebra is a graded abelian group with a product of degree c and a coproduct of degree d. They satisfy the Frobenius algebra relations up to signs. Clivio's planar construction fixes the signs by defining the algebra as a monoidal functor from a category pGCob(c,d) of graded planar graphs.

**Problem.** Let A be a graded abelian group and let ΣA raise every degree by one. Suspension gives a bijection between (c,d)-graded Frobenius algebra structures on A and (c−1,d+1)-graded Frobenius algebra structures on ΣA.

**How the definition helps.** Moving an operation from A to ΣA changes its degree by its number of outputs minus its number of inputs (our own). So the product, with two inputs and one output, drops to degree c − 1, and the coproduct rises to d + 1 (our own). The cited theorem checks that the induced sign changes preserve all the relations.

**Paper or page:** [Graded Frobenius Algebras](https://arxiv.org/abs/2412.13909v2). It says: “Giving a (c,d)-graded (commutative or symmetric) Frobenius algebra structure on A := F(∗) ∈ ℤMod• is equivalent to giving a (c−1,d+1)-graded (commutative or symmetric) Frobenius algebra structure on ΣA.”

**Sources:**

- [Graded Frobenius Algebras](https://arxiv.org/abs/2412.13909v2)

### Homotopy cardinality of mapping spaces makes Quinn's finite homotopy theory glue

**Remember:** For B with finitely many components and finitely many finite homotopy groups, homotopy cardinality sums over components the product of \|π<sub>k</sub>\| to (−1)<sup>k</sup>, applied by Quinn to Map(M, B).

*True by definition. Confidence: medium.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 55P15, 81T45. arXiv math.AT, math.GT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Fix a space B with finitely many components and finitely many nonzero homotopy groups, all finite. The homotopy cardinality of such a space is the sum over its components of ∏ₖ \|πₖ\|<sup>((−1)ᵏ)</sup>. Quinn's theory assigns to a closed manifold M the homotopy cardinality of the mapping space Map(M, B).

**Problem.** Let a closed manifold M be glued from W₁ and W₂ along Σ. Then Z(M) = Σ<sub>c</sub> Z(W₁)<sub>c</sub> Z(W₂)<sub>c</sub> \|Map(Σ, B)<sub>c</sub>\|, summed over components c of Map(Σ, B), where Z(W)<sub>c</sub> is the cardinality of the restriction fibre over c.

**How the definition helps.** Map(M, B) is the homotopy fibre product of Map(W₁, B) and Map(W₂, B) over Map(Σ, B) (our own). Homotopy cardinality multiplies along fibrations, by the long exact sequence of homotopy groups, so the gluing law follows (our own). For B = BG this is untwisted Dijkgraaf–Witten theory. The work moves into finiteness: the mapping spaces must again have finitely many finite homotopy groups.

**nLab:** [groupoid cardinality](https://ncatlab.org/nlab/show/groupoid+cardinality). It says: “This corresponds to what is referred to as the homotopy Euler characteristic by Kontsevich (1988) and the total homotopy order of a space by Quinn (1995)”

**Sources:**

- [F. Quinn, Lectures on axiomatic topological quantum field theory, in D. Freed and K. Uhlenbeck (eds.), Geometry and Quantum Field Theory, IAS/Park City Mathematics Series 1 (1995)](https://doi.org/10.1090/pcms/001)

### Homotopy fixed points retain orientation choices

**Remember:** An SO(n) homotopy fixed point in X is a point with coherent paths to its rotated images, precisely an SO(n)-equivariant map from a contractible free SO(n)-space to X.

*Makes the theorem clean to state or prove.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)). arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A homotopy fixed point of an action of the rotation group SO(n) on a space X is a point with coherent chosen paths to all its rotated images. Precisely, it is an SO(n)-equivariant map from a contractible free SO(n)-space to X.

**Problem.** Let X be the space of fully dualizable objects in a symmetric monoidal (∞,n)-category, those with the duals and adjoints needed to evaluate bordisms down to points. Evaluation at a point identifies fully extended oriented n-dimensional field theories with homotopy fixed points of the SO(n) action on X that rotates framings.

**How the definition helps.** An oriented theory must be unchanged by rotating frames, and a homotopy fixed point records how it is unchanged as extra data (our own). The oriented cobordism hypothesis identifies these data with fully extended oriented theories.

**nLab:** [cobordism hypothesis](https://ncatlab.org/nlab/show/cobordism+hypothesis). It says: “a homotopy fixed point is not just a property. It is additional structure.”

**Sources:**

- [Lurie, On the Classification of Topological Field Theories](https://people.math.harvard.edu/~lurie/papers/cobordism.pdf)

### Inverting bordisms exposes partition characters

**Remember:** The groupoid completion of a category formally inverts every arrow so that every functor from the category into a groupoid extends across it uniquely up to natural isomorphism.

*True by definition.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)). arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** The groupoid completion of a category is the groupoid made by formally inverting every arrow. So every functor from the category into a groupoid extends across it, uniquely up to natural isomorphism.

**Problem.** Every invertible theory, valued in lines and their isomorphisms, factors through the groupoid completion of the bordism category. On the empty manifold's component, a character of the cut-and-paste group SKK determines it up to isomorphism, for the cited structured bordism categories.

**How the definition helps.** An invertible theory sends every bordism to an isomorphism, so the universal property gives the factorization (our own). The empty manifold's component is one object with its automorphism group, and a functor on it is a line with a character (our own). The cited theorem identifies that group with SKK.

**Paper or page:** [SKK groups of manifolds and non-unitary invertible TQFTs](https://arxiv.org/abs/2504.07917v1). It says: “π₁(‖Bordξₙ₋₁,ₙ‖) ≅ π₁(‖N Cobξₙ₋₁,ₙ‖) ≅ SKK(Cobξₙ₋₁,ₙ) = SKKξₙ.”

**Sources:**

- [SKK groups of manifolds and non-unitary invertible TQFTs](https://arxiv.org/abs/2504.07917v1)

### Lines turn sewing into scalar multiplication

**Remember:** An invertible complex topological field theory is a symmetric monoidal functor from the bordism category to complex lines and linear isomorphisms.

*True by definition.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)). arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An invertible complex topological field theory is a symmetric monoidal functor from the bordism category to complex lines and linear isomorphisms. All its values are one-dimensional, so gluing only multiplies numbers, and numbers commute.

**Problem.** Let Z be an invertible complex topological field theory, N₁, N₂ bordisms from the empty manifold to a closed manifold, and N₁′, N₂′ bordisms back. Then Z(N₁ ∪ N₁′)Z(N₂ ∪ N₂′) = Z(N₁ ∪ N₂′)Z(N₂ ∪ N₁′), so closed values define a homomorphism from the cut-and-paste group to the nonzero complex numbers.

**How the definition helps.** A line has dimension one, so the exchange identity is an identity between products of scalars. In a basis, write the incoming vectors as a, b and the outgoing functionals as c, d; then (ca)(db) = (da)(cb) (our own). The cited proposition shows that these exchanges generate the relations of the cut-and-paste group.

**Paper or page:** [SKK groups of manifolds and non-unitary invertible TQFTs](https://arxiv.org/abs/2504.07917v1). It says: “N₁ ∪ N₁′ + N₂ ∪ N₂′ ∼ N₁ ∪ N₂′ + N₂ ∪ N₁′”

**Sources:**

- [SKK groups of manifolds and non-unitary invertible TQFTs](https://arxiv.org/abs/2504.07917v1)

### Maslov weights lift projective actions

**Remember:** The extended mapping class group consists of pairs (f,m) of a mapping class and integer multiplied by (f,m)(g,n) = (fg, m + n + μ(L,fL,fgL)) for the Maslov index μ and Lagrangian L.

*True by definition.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)). arXiv math.GT, math.QA. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Fix a Lagrangian L, a half-dimensional subspace on which the intersection form vanishes, in the real first homology of a closed oriented surface. The extended mapping class group consists of pairs (f,m) of a mapping class f and an integer weight m. Its product is (f,m)(g,n) = (fg, m + n + μ(L,fL,fgL)), where μ is the Gilmer–Masbaum Maslov index.

**Problem.** For the surface theories of Gilmer and Masbaum, assign to each pair (f,m) the operator of the mapping cylinder of f with weight m. These operators form a linear representation of the extended mapping class group.

**How the definition helps.** The sewing theorem multiplies a glued operator by exactly the scalar that the Maslov term records, so the operators compose with no leftover factor (our own explanation). The Maslov index is a 2-cocycle, which makes the group law associative.

**Paper or page:** [Some remarks on the Maslov index](https://arxiv.org/abs/2105.04337v3). It says: “The Maslov index is a 2-cocycle”

**Sources:**

- [Gilmer and Masbaum, Maslov index, Lagrangians, Mapping Class Groups and TQFT](https://doi.org/10.1515/form.2011.143)
- [Some remarks on the Maslov index](https://arxiv.org/abs/2105.04337v3)

### Ordered intervals allow noncommutative products

**Remember:** A Frobenius algebra object in a monoidal category has unital associative m and counital coassociative Δ obeying Δm = (m ⊗ id)(id ⊗ Δ) = (id ⊗ m)(Δ ⊗ id), without commutativity.

*Makes the theorem clean to state or prove.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)). arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Frobenius algebra object in a monoidal category has a unital associative product m and a counital coassociative coproduct Δ. They satisfy Δm = (m ⊗ id)(id ⊗ Δ) = (id ⊗ m)(Δ ⊗ id). Nothing requires m to commute, which matches planar bordisms, where inputs cannot be swapped.

**Problem.** For a monoidal target C, evaluation on one interval gives an equivalence between monoidal functors from planar open bordisms and Frobenius algebras in C.

**How the definition helps.** Planar gluing keeps the order of inputs, so no bordism forces ab = ba, and noncommutative algebras appear. For example, complex 2 × 2 matrices with the pairing (a,b) ↦ trace(ab) form one (our own example). The proof matches generators and relations of planar surfaces with the Frobenius axioms.

**Paper or page:** [Graded Frobenius Algebras](https://arxiv.org/abs/2412.13909v2). It says: “Funᵐᵒⁿ(Cob₂ᵖˡᵃⁿᵃʳ,C) → Frob(C)”

**Sources:**

- [Clivio, Graded Frobenius Algebras](https://academic.oup.com/qjmath/article-abstract/76/4/1105/8258596)

### Radical quotients make sewing nondegenerate

**Remember:** Given a closed-manifold scalar invariant, the radical quotients are the free vector spaces on bordisms from ∅ into or out of a boundary modulo vectors pairing to zero with the other.

*True by definition.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)). arXiv math.AT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Fix a scalar invariant of closed manifolds and a boundary manifold. Pair a bordism from the empty manifold into the boundary with a bordism out of it by the invariant of their glued closed manifold. The radical quotients are the two free vector spaces on such bordisms, each modulo the vectors that pair to zero with the other space.

**Problem.** The induced pairing between the two radical quotients has zero left and right radicals. Gluing on another bordism gives a well-defined linear map between radical quotients.

**How the definition helps.** The quotient removes exactly the vectors that no test can see, so both radicals vanish. Testing a glued vector equals testing the original against the composite bordism, by associativity of gluing (our own). So gluing sends radical vectors to radical vectors and descends to the quotients (our own).

**Paper or page:** [Universal construction in monoidal and non-monoidal settings, the Brauer envelope, and pseudocharacters](https://arxiv.org/abs/2303.02696v1). It says: “is nondegenerate.”

**Sources:**

- [Universal construction in monoidal and non-monoidal settings, the Brauer envelope, and pseudocharacters](https://arxiv.org/abs/2303.02696v1)

### Rotating boundary marks makes open 2D theories symmetric Frobenius algebras

**Remember:** An open 2D theory assigns a vector space A to the interval and linear maps to surfaces bounded by intervals and free arcs, where discs with marked intervals yield the product and trace λ.

*True by definition.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 16L60, 81T40. arXiv math.QA, math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An open 2D theory assigns a vector space A to the interval and linear maps to surfaces whose boundaries consist of intervals and free arcs. A disc with marked intervals on its boundary gives the product and a trace λ. Rotations of the disc are diffeomorphisms.

**Problem.** Open 2D topological field theories are equivalent to symmetric Frobenius algebras, which need not be commutative. The trace λ satisfies λ(ab) = λ(ba), but ab ≠ ba is allowed.

**How the definition helps.** The pairing a ⊗ b ↦ λ(ab) is a disc with two marked intervals (our own explanation). A half-turn of the disc swaps them, so λ(ab) = λ(ba) (our own). The cyclic order of the intervals stays fixed, so the product need not commute. The work went into Lauda and Pfeiffer's proof that these relations present the open bordism category.

**nLab:** [Frobenius algebra](https://ncatlab.org/nlab/show/Frobenius+algebra). It says: “showed that the PROP for symmetric Frobenius algebras is the category of 'topological open strings'”

**Sources:**

- [A. D. Lauda and H. Pfeiffer, Open–closed strings: two-dimensional extended TQFTs and Frobenius algebras, Topology and its Applications 155 (2008), 623–666](https://doi.org/10.1016/j.topol.2007.11.005)

### Trivializing the Serre automorphism gives a separable algebra a symmetric Frobenius form

**Remember:** For an algebra A in the Morita bicategory, the SO(2) Serre automorphism is the bimodule A\* = Hom(A, k), and a symmetric Frobenius form is a nondegenerate λ: A → k with λ(ab) = λ(ba).

*True by definition. Confidence: medium.* MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 16H05, 18N10. arXiv math.AT, math.QA. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For n = 2, the circle SO(2) acts on fully dualizable objects through the Serre automorphism, an invertible morphism from the object to itself. For an algebra A in the Morita bicategory, the Serre automorphism is the bimodule A\* = Hom(A, k) (our own statement). A symmetric Frobenius form is a nondegenerate linear map λ: A → k with λ(ab) = λ(ba).

**Problem.** Oriented fully extended 2D field theories in algebras and bimodules over a field are classified by finite-dimensional separable algebras with a symmetric Frobenius form (Schommer-Pries).

**How the definition helps.** An SO(2) homotopy fixed point includes a trivialization of the Serre automorphism, here a bimodule isomorphism A → A\* (our own explanation). Such an isomorphism is a ↦ λ(a · −) for one nondegenerate λ, and being a bimodule map makes λ symmetric (our own). Schommer-Pries carried the work, with a generators-and-relations presentation of the oriented 2D bordism bicategory.

**nLab:** [cobordism hypothesis](https://ncatlab.org/nlab/show/cobordism+hypothesis). It says: “For an oriented theory n-dimensional theory need an SO(n)-fixed point, which for n=1 is nothing but for n=2 ends up meaning a Calabi-Yau category”

**Sources:**

- [C. Schommer-Pries, The classification of two-dimensional extended topological field theories, arXiv:1112.1000](https://arxiv.org/abs/1112.1000)
- [J. Lurie, On the classification of topological field theories, Current Developments in Mathematics 2008 (2009), 129–280](https://doi.org/10.4310/CDM.2008.v2008.n1.a3)

### Pseudocycles represent exactly the integral homology classes

**Remember:** A pseudocycle is a smooth map from an oriented manifold with compact-closure image whose limit set of escaping sequences is covered by manifolds at least two dimensions smaller.

*Makes the theorem clean to state or prove.* MSC 57R95 (Realizing cycles by submanifolds), 53D45. arXiv math.GT, math.SG. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A pseudocycle is a smooth map f from an oriented manifold, with image of compact closure, whose limit set has codimension at least two. The limit set consists of the limits of f(xₙ) for sequences xₙ that leave every compact set. Codimension two means that smooth maps from manifolds at least two dimensions smaller cover it.

**Problem.** Pseudocycles in a smooth manifold X, up to pseudocycle bordism, correspond one-to-one to the integral homology classes of X (Zinger). So Gromov–Witten invariants defined by pseudocycles are integral homology classes.

**How the definition helps.** A generic pseudocycle of complementary dimension misses a codimension-two limit set, so intersection numbers are well defined (our own). Zinger's theorem identifies these numbers with integral homology, so no triangulation of moduli spaces is needed (our own). A limit set of codimension one would make the counts depend on choices (our own).

**Paper or page:** [Equivalence between Gromov-Witten invariants: Domain dependent perturbation and Kuranishi structure approaches](https://arxiv.org/abs/2507.04798v1). It says: “there exist natural homomorphisms of graded Z-modules Ψ\_\*: H\_\*(X;Z) → ℋ\_\*(X) and Φ\_\*: ℋ\_\*(X) → H\_\*(X;Z), such that Ψ\_\* ∘ Φ\_\* = Id and Φ\_\* ∘ Ψ\_\* = Id.”

**Sources:**

- [A. Zinger, Pseudocycles and integral homology, Trans. Amer. Math. Soc. 360 (2008) 2741–2765](https://doi.org/10.1090/S0002-9947-07-04440-6)

### Complex structures modulo isotopy make the identity component of a surface diffeomorphism group contractible

**Remember:** On a closed oriented genus g ≥ 2 surface S, Teichmüller space T(S) = M(S)/Diff<sub>0</sub>(S) quotients oriented smooth complex structures M(S) by diffeomorphisms isotopic to the identity.

*True by definition.* MSC 57S05 (Topological properties of groups of homeomorphisms or diffeomorphisms), 30F60, 58D05. arXiv math.GT, math.DG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let S be a closed oriented surface of genus g ≥ 2. Let M(S) be the space of all smooth complex structures on S that agree with its orientation, and let Diff<sub>0</sub>(S) be the group of diffeomorphisms of S isotopic to the identity, which acts on M(S) by pullback. Teichmüller space is defined as the quotient T(S) = M(S)/Diff<sub>0</sub>(S).

**Problem.** For a closed oriented surface S of genus g ≥ 2, the group Diff<sub>0</sub>(S) is contractible. So the group of all orientation-preserving diffeomorphisms of S has the homotopy type of its group of components, the mapping class group.

**How the definition helps.** With this definition Diff<sub>0</sub>(S) is the fibre of the quotient map M(S) → T(S), and both M(S) and T(S) are contractible. On a surface a complex structure is the same as a rotation J by a quarter turn in each tangent plane that agrees with the orientation, and at one point these choices form a disc, so M(S) is contractible (our own). A principal bundle over a contractible base is a product, so M(S) is T(S) × Diff<sub>0</sub>(S) and Diff<sub>0</sub>(S) is contractible (our own). The work moves into the proof of Earle and Eells that the quotient map is a principal bundle, which uses that for g ≥ 2 no conformal automorphism other than the identity is isotopic to the identity, and into Teichmüller's theorem that T(S) is homeomorphic to a ball.

**Wikipedia:** [Diffeomorphism](https://en.wikipedia.org/wiki/Diffeomorphism), [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space), [Clifford John Earle Jr.](https://en.wikipedia.org/wiki/Clifford_John_Earle_Jr.). It says: “The diffeomorphism groups of orientable surfaces of genus g &gt; 1 have the homotopy-type of their mapping class groups (i.e. the components are contractible).”

**Sources:**

- [Clifford J. Earle and James Eells, The diffeomorphism group of a compact Riemann surface, Bulletin of the American Mathematical Society 73 (1967) 557–559](https://doi.org/10.1090/S0002-9904-1967-11746-4)
- [Clifford J. Earle and James Eells, A fibre bundle description of Teichmüller theory, Journal of Differential Geometry 3 (1969) 19–43](https://doi.org/10.4310/jdg/1214428816)
