### Lexicographic comparison gives total orders

**Remember:** Lexicographic order on a finite product of total orders compares distinct tuples by their first differing coordinate: x precedes y when xᵢ &lt; yᵢ there.

*True by definition.* MSC 06A05 (Total orders). arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Lexicographic order on a finite product of totally ordered sets compares two distinct tuples at the first index where they differ: x precedes y when xᵢ &lt; yᵢ there.

**Problem.** Lexicographic comparison of tuples from totally ordered sets gives a total order.

**How the definition helps.** Two distinct tuples always have a first difference, and the order of that coordinate decides them. For transitivity, the earlier of the two first differences decides, using transitivity in that coordinate when they coincide (our own). Coordinatewise comparison, by contrast, leaves (0, 1) and (1, 0) incomparable (our own).

**nLab:** [lexicographic order](https://ncatlab.org/nlab/show/lexicographic+order). It says: “if x, y ∈ L and x ≠ y, then x &lt; y iff xᵢ &lt; yᵢ where i is the least element in the set {j ∈ I : xⱼ ≠ yⱼ}.”

**Paper or page:** [Lexicographic Order on Pair of Totally Ordered Sets is Total Ordering](https://proofwiki.org/wiki/Lexicographic_Order_on_Pair_of_Totally_Ordered_Sets_is_Total_Ordering). It says: “is a total ordering on S₁ × S₂”

**Sources:** none listed.

### Well-ordering gives strong induction

**Remember:** A well-order is a total order whose nonempty subsets all have a least element.

*Rules out counterexamples.* MSC 06A05 (Total orders). arXiv math.LO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A well-order is a total order in which every nonempty subset has a least element.

**Problem.** Let a set be well-ordered, as the natural numbers are. A claim holds at every element if, at each element, its truth at all smaller elements implies its truth there.

**How the definition helps.** If the claim fails somewhere, the set of failures has a least element, a first failure (our own). At the first failure, all smaller elements satisfy the claim, so the hypothesis forces the claim there, a contradiction (our own). The integers are not well-ordered, and there the claim n ≥ 0 meets the hypothesis, because each negative integer has a smaller one where the claim fails (our own). Yet the claim fails at −1.

**Wikipedia:** [Well-order](https://en.wikipedia.org/wiki/Well-order). It says: “the standard ordering ≤ of the integers is not a well ordering”

**Paper or page:** [Well-Ordered Induction](https://proofwiki.org/wiki/Well-Ordered_Induction). It says: “That is, if a property passes from the initial segment of x to x, then this property is true for all x ∈ A.”

**Sources:** none listed.

### An order isomorphism carries least upper bounds to least upper bounds

**Remember:** An order isomorphism between posets is a bijection f that preserves and reflects order: x ≤ y if and only if f(x) ≤ f(y).

*Rules out counterexamples.* MSC 06A06 (Partial orders, general). arXiv math.LO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An order isomorphism between partially ordered sets is a bijection f with x ≤ y exactly when f(x) ≤ f(y).

**Problem.** An order isomorphism preserves every least upper bound and greatest lower bound that exists.

**How the definition helps.** Because f and its inverse both preserve comparisons, f matches the upper bounds of any set with the upper bounds of its image (our own proof). So the least upper bound goes to the least upper bound, and likewise for lower bounds (our own proof). An order-preserving bijection is not enough: send the subsets of {1,2} under inclusion to themselves in the chain ∅ &lt; {1} &lt; {2} &lt; {1,2} (our own counterexample). There the join of {1} and {2} is {2}, not {1,2}.

**Paper or page:** [Order Isomorphism Preserves Infima and Suprema](https://proofwiki.org/wiki/Order_Isomorphism_Preserves_Infima_and_Suprema). It says: “Then f preserves infima and suprema.”

**Sources:** none listed.

### Antisymmetry makes least elements unique

**Remember:** A partial order is reflexive, transitive, and antisymmetric, meaning x ≤ y and y ≤ x force x = y.

*Rules out counterexamples.* MSC 06A06 (Partial orders, general). arXiv math.LO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A partial order is a reflexive, transitive relation that is antisymmetric: x ≤ y and y ≤ x force x = y.

**Problem.** Any subset of a partially ordered set has at most one least element.

**How the definition helps.** Two least elements each lie below the other, so antisymmetry makes them equal (our own). Divisibility on the integers is not antisymmetric, and both 1 and −1 are least there (our own).

**Wikipedia:** [Partially ordered set](https://en.wikipedia.org/wiki/Partially_ordered_set). It says: “i.e. no two distinct elements precede each other.”

**Paper or page:** [Smallest Element is Unique](https://proofwiki.org/wiki/Smallest_Element_is_Unique). It says: “If S has a smallest element, then it can have only one.”

**Sources:** none listed.

### Longest chains ending at each point give Mirsky’s partition

**Remember:** In a finite poset, the height of a point is the size of a longest chain of pairwise comparable points ending at it.

*True by definition.* MSC 06A06 (Partial orders, general). arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In a finite partially ordered set, the height of a point is the number of points in a longest chain, a set of pairwise comparable points, ending at it.

**Problem.** In a finite partially ordered set, the minimum number of antichains in a partition equals the largest chain size. An antichain is a set of pairwise incomparable points.

**How the definition helps.** Two points of equal height are incomparable, because the larger would extend the other's chain. So grouping points by height partitions the set into as many antichains as a longest chain has points. Each point of a longest chain needs its own antichain, so no partition uses fewer.

**Wikipedia:** [Mirsky's theorem](https://en.wikipedia.org/wiki/Mirsky%27s_theorem). It says: “consisting of elements that have equal values of N, is an antichain”

**Sources:**

- [Leon Mirsky, A Dual of Dilworth's Decomposition Theorem (1971)](https://doi.org/10.2307/2316481)

### Sets of predecessors turn every partial order into inclusion

**Remember:** The down set of x is the set of all y ≤ x, including x itself.

*Rules out counterexamples.* MSC 06A06 (Partial orders, general). arXiv math.LO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The down set of x is the set of all y with y ≤ x, including x itself, so the down set remembers x.

**Problem.** Every partially ordered set can be represented by sets ordered by inclusion. The down set of x lies inside the down set of y exactly when x ≤ y.

**How the definition helps.** Since x lies in its own down set, inclusion of down sets gives x ≤ y, and x ≤ y puts everything below x below y (our own proof). With only strict predecessors, two distinct minimal points would both get the empty set (our own counterexample).

**nLab:** [lower set](https://ncatlab.org/nlab/show/lower+set). It says: “the down set of x is the lower set generated by x.”

**Sources:** none listed.

### The order dual gives every order theorem a second theorem free

**Remember:** The dual of a poset P reverses all comparisons on the same set, and the dual of a statement reverses order relations and swaps dual notions like join and meet.

*True by definition.* MSC 06A06 (Partial orders, general). arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The dual of a partially ordered set P is the same set with every comparison reversed, and it is again a partially ordered set. The dual of a statement reverses every order relation and swaps each notion for its dual, such as join for meet.

**Problem.** If a statement holds for all partially ordered sets, then its dual statement also holds for all partially ordered sets. This is the duality principle.

**How the definition helps.** Apply the theorem to the dual of P. Read in P, its conclusion is the dual statement.

**Wikipedia:** [Duality (order theory)](https://en.wikipedia.org/wiki/Duality_%28order_theory%29). It says: “The importance of this simple definition stems from the fact that every definition and theorem of order theory can readily be transferred to the dual order.”

**Sources:** none listed.

### Ties turn preorders into partial orders

**Remember:** A preorder is a reflexive, transitive relation; identifying x and y when x ≤ y and y ≤ x lets classes inherit comparisons from their members.

*True by definition.* MSC 06A06 (Partial orders, general). arXiv math.LO. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** From a preorder, a reflexive and transitive relation, put x and y in one class when x ≤ y and y ≤ x, and compare classes through their members.

**Problem.** The classes of a preorder under mutual comparison form a partially ordered set.

**How the definition helps.** Two classes that compare both ways have members that compare both ways, so they are one class; this is antisymmetry. Transitivity makes the comparison independent of the chosen members (our own). For divisibility on the integers, each class is an integer and its negative (our own).

**nLab:** [preorder](https://ncatlab.org/nlab/show/preorder). It says: “Then the quotient set P / ∼ is a poset.”

**Sources:** none listed.

### Cover relations recover finite orders

**Remember:** In a poset, y covers x when x &lt; y with nothing strictly between them, and the Hasse diagram keeps only these cover relations.

*Rules out counterexamples.* MSC 06A07 (Combinatorics of partially ordered sets). arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In a partially ordered set, y covers x when x &lt; y and nothing lies strictly between them. A Hasse diagram keeps only these cover steps.

**Problem.** In a finite partially ordered set, x &lt; y exactly when a path of one or more upward cover steps leads from x to y.

**How the definition helps.** If x &lt; y in a finite order, a minimal element above x and at most y covers x, and repeating this climbs to y in finitely many steps (our own). In the rational numbers there are no covers at all, so cover steps record nothing (our own).

**nLab:** [Hasse diagram](https://ncatlab.org/nlab/show/Hasse+diagram). It says: “its Hasse diagram encodes the minimal amount of information necessary to reproduce the ordering relation.”

**Wikipedia:** [Hasse diagram](https://en.wikipedia.org/wiki/Hasse_diagram). It says: “a type of mathematical diagram used to represent a finite partially ordered set”

**Sources:** none listed.

### Defining transitive closure as the smallest transitive relation gives existence for free

**Remember:** The transitive closure R⁺ of a relation R on S is the smallest transitive relation on S containing R.

*True by definition.* MSC 06A15 (Galois correspondences, closure operators (in relation to ordered sets)), 03E20. arXiv math.CO, math.LO. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** The transitive closure R⁺ of a relation R on S is the smallest transitive relation on S that contains R.

**Problem.** Every relation R on a set has a transitive closure. It relates x to y exactly when some chain x = a₀ R a₁ R ⋯ R aₙ = y with n ≥ 1 exists.

**How the definition helps.** The intersection of all transitive relations on S containing R is transitive, contains R and lies in each of them, and S × S is one of them. Chains of length n ≥ 1 form a transitive relation containing R, because chains join end to end (our own proof). Induction on length puts every chain in each transitive relation containing R, so R⁺ relates x to y exactly when such a chain exists.

**Paper or page:** [Equivalence of Definitions of Transitive Closure of Relation/Union of Compositions is Smallest](https://proofwiki.org/wiki/Equivalence_of_Definitions_of_Transitive_Closure_of_Relation/Union_of_Compositions_is_Smallest), [Equivalence of Definitions of Transitive Closure of Relation/Finite Chain is Smallest](https://proofwiki.org/wiki/Equivalence_of_Definitions_of_Transitive_Closure_of_Relation/Finite_Chain_is_Smallest). It says: “Then ℛ⁺ is the smallest transitive relation on S that contains ℛ.”

**Sources:**

- [ProofWiki, Equivalence of Definitions of Transitive Closure of Relation/Union of Compositions is Smallest](https://proofwiki.org/wiki/Equivalence_of_Definitions_of_Transitive_Closure_of_Relation/Union_of_Compositions_is_Smallest)
- [ProofWiki, Equivalence of Definitions of Transitive Closure of Relation/Finite Chain is Smallest](https://proofwiki.org/wiki/Equivalence_of_Definitions_of_Transitive_Closure_of_Relation/Finite_Chain_is_Smallest)

### Absorption makes lattice orders agree

**Remember:** An algebraic lattice has commutative, associative, idempotent operations ∧ and ∨ linked by absorption: x ∧ (x ∨ y) = x and x ∨ (x ∧ y) = x.

*Rules out counterexamples.* MSC 06B05 (Structure theory of lattices). arXiv math.RA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A lattice, defined algebraically, has two commutative, associative operations ∧ and ∨ with x ∧ x = x ∨ x = x. The absorption laws x ∧ (x ∨ y) = x and x ∨ (x ∧ y) = x link them.

**Problem.** In a lattice defined algebraically, x ∧ y = x holds exactly when x ∨ y = y. This relation is a partial order in which ∧ is greatest lower bound and ∨ is least upper bound.

**How the definition helps.** If x ∧ y = x, absorption gives x ∨ y = (x ∧ y) ∨ y = y, and the converse is symmetric (our own). Under this order, the operation laws make ∧ the greatest lower bound and ∨ the least upper bound. If both operations take the minimum on {0, 1}, absorption fails and the two tests give opposite orders (our own counterexample).

**nLab:** [lattice](https://ncatlab.org/nlab/show/lattice). It says: “Notice that the absorption laws guarantee that these two descriptions of ≤ agree.”

**Paper or page:** [Structure with Commutative Idempotent Associative Operations satisfying Absorption Laws is Lattice](https://proofwiki.org/wiki/Structure_with_Commutative_Idempotent_Associative_Operations_satisfying_Absorption_Laws_is_Lattice). It says: “Then there exists a unique lattice ordering ≼ on S such that”

**Sources:** none listed.

### Closure under the original operations makes sublattices inherit distributivity

**Remember:** A sublattice of a lattice is a nonempty subset closed under the original meet and join of the ambient lattice.

*Rules out counterexamples.* MSC 06B05 (Structure theory of lattices). arXiv math.LO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A sublattice of a lattice is a nonempty subset that contains the original meet and the original join of each pair of its elements, so it computes with the same operations.

**Problem.** Every sublattice of a distributive lattice is distributive. That is, x ∧ (y ∨ z) = (x ∧ y) ∨ (x ∧ z) still holds in it.

**How the definition helps.** Both sides of the law are computed with the same operations, so they keep their values (our own proof). A subset that is a lattice in the inherited order need not do this: among the subsets of {1, 2, 3}, keep ∅, the singletons and {1, 2, 3}. Two singletons now join to {1, 2, 3}, so meeting with the third gives it, while distributing gives ∅ (our own counterexample).

**Wikipedia:** [Lattice (order)](https://en.wikipedia.org/wiki/Lattice_%28order%29). It says: “a subset of L that is a lattice with the same meet and join operations as L.”

**Sources:** none listed.

### Product order gives joins and meets coordinate by coordinate

**Remember:** The product of two lattices orders pairs coordinatewise: (a, b) ≤ (c, d) precisely when a ≤ c and b ≤ d.

*True by definition.* MSC 06B05 (Structure theory of lattices). arXiv math.LO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The product of two lattices is the set of pairs, ordered coordinate by coordinate: (a, b) ≤ (c, d) when a ≤ c and b ≤ d.

**Problem.** The product of two lattices is a lattice. Its join and meet are taken coordinate by coordinate: (a, b) ∨ (c, d) = (a ∨ c, b ∨ d), and likewise for meets.

**How the definition helps.** The upper bounds of two pairs are the pairs whose coordinates are upper bounds, so the least one takes the join in each coordinate (our own proof). Reversing the comparisons gives the meet.

**Wikipedia:** [Product order](https://en.wikipedia.org/wiki/Product_order). It says: “i• ≤ j• if and only if iₐ ≤ jₐ for every a ∈ A.”

**Paper or page:** [Simple Order Product of Pair of Ordered Sets is Lattice iff Factors are Lattices](https://proofwiki.org/wiki/Simple_Order_Product_of_Pair_of_Ordered_Sets_is_Lattice_iff_Factors_are_Lattices). It says: “denote the simple (order) product of S₁ and S₂.”

**Sources:** none listed.

### The join test makes lattice homomorphisms preserve order

**Remember:** A lattice homomorphism is a map between lattices that preserves both joins, f(x ∨ y) = f(x) ∨ f(y), and meets, f(x ∧ y) = f(x) ∧ f(y).

*True by definition.* MSC 06B05 (Structure theory of lattices). arXiv math.LO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A map f between lattices preserves joins if f(x ∨ y) = f(x) ∨ f(y) for all x and y. A lattice homomorphism preserves joins and meets.

**Problem.** Every map between lattices that preserves joins also preserves order: x ≤ y implies f(x) ≤ f(y). In particular, every lattice homomorphism preserves order.

**How the definition helps.** In a lattice, x ≤ y holds exactly when x ∨ y = y, since x ∨ y is the least upper bound of x and y. A map that preserves joins sends the equation x ∨ y = y to f(x) ∨ f(y) = f(y), which says f(x) ≤ f(y) (our own argument).

**Paper or page:** [Semilattice Homomorphism is Order-Preserving](https://proofwiki.org/wiki/Semilattice_Homomorphism_is_Order-Preserving). It says: “is order-preserving.”

**Sources:** none listed.

### Dedekind completeness is exactly what makes closed bounded sets compact

**Remember:** A linearly ordered space has the order topology from open rays, and is Dedekind complete when every nonempty subset bounded above has a least upper bound.

*Rules out counterexamples.* MSC 06A05 (Total orders), 06B23, 54D30. arXiv math.GN. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A linearly ordered space is a totally ordered set with the order topology, generated by open rays. It is Dedekind complete when every nonempty subset that is bounded above has a least upper bound, so the order has no gaps.

**Problem.** In a linearly ordered space, every closed and bounded subset is compact exactly when the order is Dedekind complete.

**How the definition helps.** At a gap, open rays can approach from both sides and cover a closed bounded set with no finite subcover; completeness removes such gaps. The ordered-space Heine–Borel theorem supplies the equivalence. In ℚ, rays ending short of √2 on either side cover the closed interval \[0, 2\] with no finite subcover (our own example).

**Paper or page:** [Heine-Borel iff Dedekind Complete](https://proofwiki.org/wiki/Heine-Borel_iff_Dedekind_Complete). It says: “every closed, bounded subset of X is compact.”

**Sources:**

- [ProofWiki, Heine-Borel iff Dedekind Complete](https://proofwiki.org/wiki/Heine-Borel_iff_Dedekind_Complete)

### Dedekind completeness skips the empty set, whose supremum is a least element

**Remember:** An ordered set is Dedekind complete when every nonempty subset bounded above has a supremum, deliberately excluding the empty set.

*Rules out counterexamples.* MSC 06A05 (Total orders), 06B23. arXiv math.CO, math.LO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An ordered set is Dedekind complete when every nonempty subset that is bounded above has a supremum. The definition leaves out the empty set on purpose.

**Problem.** In an ordered set S, the supremum of the empty set exists exactly when S has a least element. So ℝ, which has no least element, is Dedekind complete only because the definition leaves out the empty set.

**How the definition helps.** Every element bounds ∅ above, so sup ∅ is the least element of the whole order, and a least element is such a supremum. ℝ has no least element, so a definition that included ∅ would exclude ℝ (our own example).

**Paper or page:** [Infimum of Empty Set is Greatest Element](https://proofwiki.org/wiki/Infimum_of_Empty_Set_is_Greatest_Element), [Supremum of Empty Set is Smallest Element](https://proofwiki.org/wiki/Supremum_of_Empty_Set_is_Smallest_Element), [Dedekind Completeness is Self-Dual](https://proofwiki.org/wiki/Dedekind_Completeness_is_Self-Dual), [Dedekind-Complete Bounded Ordered Set is Complete Lattice](https://proofwiki.org/wiki/Dedekind-Complete_Bounded_Ordered_Set_is_Complete_Lattice). It says: “Suppose that inf ∅, the infimum of the empty set, exists in S. Then ∀s ∈ S: s ⪯ inf ∅. That is, inf ∅ is the greatest element of S.”

**Sources:**

- [ProofWiki, Infimum of Empty Set is Greatest Element](https://proofwiki.org/wiki/Infimum_of_Empty_Set_is_Greatest_Element)
- [ProofWiki, Supremum of Empty Set is Smallest Element](https://proofwiki.org/wiki/Supremum_of_Empty_Set_is_Smallest_Element)
- [ProofWiki, Dedekind Completeness is Self-Dual](https://proofwiki.org/wiki/Dedekind_Completeness_is_Self-Dual)
- [ProofWiki, Dedekind-Complete Bounded Ordered Set is Complete Lattice](https://proofwiki.org/wiki/Dedekind-Complete_Bounded_Ordered_Set_is_Complete_Lattice)

### Excluding endpoints makes every countable dense order isomorphic to the rationals

**Remember:** A linear order is dense when every x &lt; y admits some z with x &lt; z &lt; y, and has no endpoints when it lacks both a least and a greatest element.

*Rules out counterexamples.* MSC 06A05 (Total orders), 03C15, 03C35. arXiv math.LO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A linear order is dense when every x &lt; y has some z with x &lt; z &lt; y. It has no endpoints when it has no least and no greatest element.

**Problem.** Every nonempty countable dense linear order without endpoints is isomorphic to the rational numbers. In model theory, the theory of such orders has exactly one countable model.

**How the definition helps.** Density and the absence of endpoints give room above, below and between any finitely many points. So a back-and-forth construction, which matches the elements of two such countable orders one at a time, can always place the next element. The rationals in \[0, 1\] and in \[0, 1) are countable and dense but have endpoints, so neither is isomorphic to ℚ (our own example). The word nonempty excludes the empty order, which is vacuously dense and without endpoints.

**Wikipedia:** [Cantor's isomorphism theorem](https://en.wikipedia.org/wiki/Cantor%27s_isomorphism_theorem). It says: “Cantor's isomorphism theorem states that every two nonempty countable dense unbounded linear orders are order-isomorphic.”

**Sources:**

- [Cantor, G. (1895). Beiträge zur Begründung der transfiniten Mengenlehre. Mathematische Annalen 46, 481–512.](https://doi.org/10.1007/BF02124929)

### Two copies of the order turn Dilworth into matching

**Remember:** Split a finite poset into left and right copies, joining left x to right y when x &lt; y; a matching, edges with no shared endpoints, then links elements into chains.

*True by definition.* MSC 06A06 (Partial orders, general). arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** From a finite partially ordered set, build a bipartite graph with a left and a right copy of each point. Join left x to right y exactly when x &lt; y. A matching, a set of edges with no shared ends, then links points into chains, each edge saying that y follows x.

**Problem.** In a finite partially ordered set, the largest number of pairwise incomparable points equals the fewest chains needed to partition the set. In a chain, every pair is comparable.

**How the definition helps.** A matching with m edges links the n points into n − m chains, counting single points (our own argument). By König’s theorem a maximum matching has a cover of m vertices, and at least n − m points have neither copy in it, so they are pairwise incomparable. Each chain holds at most one point of an antichain, which gives the reverse bound.

**Wikipedia:** [Dilworth's theorem](https://en.wikipedia.org/wiki/Dilworth%27s_theorem). It says: “each edge in the graph contains at least one vertex in C and such that M and C have the same cardinality m”

**Paper or page:** [Dilworth's Theorem](https://proofwiki.org/wiki/Dilworth's_Theorem). It says: “the maximal size of an antichain is equal to the minimal number of pairwise disjoint chains”

**Sources:**

- [Robert P. Dilworth, A Decomposition Theorem for Partially Ordered Sets (1950)](https://doi.org/10.2307/1969503)
- [D. R. Fulkerson, Note on Dilworth's Decomposition Theorem for Partially Ordered Sets (1956)](https://doi.org/10.2307/2033375)

### Möbius functions of posets unify inclusion–exclusion

**Remember:** In a locally finite poset with (f ∗ g)(x, y) = ∑<sub>x ≤ z ≤ y</sub> f(x, z)g(z, y), the Möbius function μ is the inverse of the zeta function ζ = 1 on intervals.

*Makes the theorem clean to state or prove.* MSC 06A07 (Combinatorics of partially ordered sets), 06A11. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A poset is locally finite if every interval, the set of z with x ≤ z ≤ y, is finite. Functions of intervals multiply by (f ∗ g)(x, y) = ∑ f(x, z)g(z, y), summed over x ≤ z ≤ y. The Möbius function μ is the inverse, under this product, of the zeta function ζ, which is 1 on every interval.

**Problem.** Suppose each element of the poset has finitely many elements below it. Then g(y) = ∑ f(x) for every y exactly when f(y) = ∑ μ(x, y)g(x) for every y, where both sums run over x ≤ y.

**How the definition helps.** Summing f over x ≤ y is the product of f with ζ, so the product with the inverse μ undoes it. For finite subsets under inclusion, μ(S, T) = (−1)ᵏ with k the size of T ∖ S, and inversion is inclusion–exclusion. For divisibility μ is the classical Möbius function, and for the natural numbers in their usual order inversion is the backward difference.

**Wikipedia:** [Incidence algebra](https://en.wikipedia.org/wiki/Incidence_algebra). It says: “whenever S and T are finite subsets of E with S ⊆ T, and Möbius inversion is called the principle of inclusion-exclusion.”

**Sources:**

- [Gian-Carlo Rota, On the foundations of combinatorial theory I. Theory of Möbius functions, Zeitschrift für Wahrscheinlichkeitstheorie und Verwandte Gebiete 2 (1964) 340–368](https://doi.org/10.1007/BF00531932)

### Defining floor by a Galois connection gives its rules by reasoning

**Remember:** The floor ⌊x⌋ of a real number x is the integer satisfying m ≤ ⌊x⌋ if and only if m ≤ x for every integer m.

*True by definition.* MSC 06A15 (Galois correspondences, closure operators (in relation to ordered sets)). arXiv math.CO, math.CT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The floor of a real number x is the integer ⌊x⌋ with the same integer lower bounds as x. That is, m ≤ ⌊x⌋ exactly when m ≤ x, for every integer m.

**Problem.** For every real x and integer n, ⌊x + n⌋ = ⌊x⌋ + n.

**How the definition helps.** Shifting by an integer n shifts the integer lower bounds: m ≤ ⌊x + n⌋ exactly when m − n ≤ x, exactly when m − n ≤ ⌊x⌋ (our own proof). So ⌊x + n⌋ and ⌊x⌋ + n have the same integer lower bounds and are equal.

**Wikipedia:** [Galois connection](https://en.wikipedia.org/wiki/Galois_connection). It says: “The well-known properties of the floor function, such as ⌊x+n⌋=⌊x⌋+n, can be derived by elementary reasoning from this Galois connection.”

**Sources:**

- [Ore, O. (1944). Galois connexions. Transactions of the American Mathematical Society 55, 493–513.](https://doi.org/10.2307/1990305)

### Galois connections give the shape of every correspondence theorem

**Remember:** Order-reversing poset maps f: P → Q and g: Q → P form a Galois connection when p ≤ g(q) exactly when q ≤ f(p), with closed elements fixed by g∘f or f∘g.

*True by definition.* MSC 06A15 (Galois correspondences, closure operators (in relation to ordered sets)), 18A40. arXiv math.CT, math.RA. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** Let f map a poset P to a poset Q, and let g map Q back to P, both reversing order. The pair is a Galois connection if p ≤ g(q) exactly when q ≤ f(p), for all p and q. An element of P is closed if g∘f fixes it, and an element of Q is closed if f∘g fixes it.

**Problem.** For every Galois connection, f and g restrict to inverse order-reversing bijections between the closed elements of P and of Q. The fundamental theorem of Galois theory and the correspondence between radical ideals and Zariski-closed sets are instances.

**How the definition helps.** The condition gives f∘g∘f = f and g∘f∘g = g, so every value of f or g is closed, and on closed elements f and g undo each other. For a finite Galois extension, the fundamental theorem of Galois theory says every subgroup and every intermediate field is closed (our own example). Over an algebraically closed field, the strong Nullstellensatz identifies the closed ideals as the radical ideals (our own example).

**nLab:** [Galois connection](https://ncatlab.org/nlab/show/Galois+connection), [Galois theory](https://ncatlab.org/nlab/show/Galois+theory), [Zariski topology](https://ncatlab.org/nlab/show/Zariski+topology). It says: “others reserve it for its restriction to its fixed points, where it becomes an adjoint equivalence.”

**Sources:**

- [Øystein Ore, Galois connexions, Transactions of the American Mathematical Society 55 (1944) 493–513](https://doi.org/10.1090/S0002-9947-1944-0010555-7)

### Joining candidate inputs constructs a right adjoint

**Remember:** A right adjoint of a poset map f is g with f(x) ≤ y exactly when x ≤ g(y); on a complete lattice, g(y) is the join of all x with f(x) ≤ y.

*True by definition.* MSC 06A15 (Galois correspondences, closure operators (in relation to ordered sets)), 06A06. arXiv math.LO. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A right adjoint of a map f between partially ordered sets is a map g with f(x) ≤ y exactly when x ≤ g(y). When f is defined on a complete lattice, where every subset has a join, the candidate g(y) is the join of all x with f(x) ≤ y.

**Problem.** If f preserves all joins, including the empty join, then the candidate g is a right adjoint of f.

**How the definition helps.** If f preserves joins, f(g(y)) is the join of images that all lie below y, so f(g(y)) ≤ y (our own proof). Then x ≤ g(y) gives f(x) ≤ f(g(y)) ≤ y, since preserving joins implies preserving order. Conversely, every x with f(x) ≤ y lies below g(y) by construction.

**Paper or page:** [All Suprema Preserving Mapping is Lower Adjoint of Galois Connection](https://proofwiki.org/wiki/All_Suprema_Preserving_Mapping_is_Lower_Adjoint_of_Galois_Connection). It says: “Let d: T → S be all suprema preserving mapping.”

**Sources:** none listed.

### Lower adjoints of Galois connections preserve all existing joins

**Remember:** Poset maps F: A → B and G: B → A are lower and upper adjoints when F(a) ≤ b exactly when a ≤ G(b) for all a and b.

*True by definition.* MSC 06A15 (Galois correspondences, closure operators (in relation to ordered sets)). arXiv math.CO, math.CT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** Maps F from a poset A to a poset B and G back are adjoint when F(a) ≤ b exactly when a ≤ G(b), for all a and b. So F can move across a comparison: b bounds F(a) above exactly when G(b) bounds a above. F is the lower adjoint and G the upper adjoint.

**Problem.** A lower adjoint preserves every join that exists: F(sup S) = sup of the F(s) for s in S. For example, the image map of a function preserves unions.

**How the definition helps.** F(sup S) ≤ b exactly when sup S ≤ G(b), so exactly when every s ≤ G(b), so exactly when every F(s) ≤ b (our own proof). So F(sup S) is the least upper bound of the F(s). Direct image is left adjoint to preimage, so it preserves unions (our own example).

**Wikipedia:** [Galois connection](https://en.wikipedia.org/wiki/Galois_connection), [Complete lattice](https://en.wikipedia.org/wiki/Complete_lattice). It says: “Another important property of Galois connections is that lower adjoints preserve all suprema that exist within their domain.”

**Sources:**

- [Ore, O. (1944). Galois connexions. Transactions of the American Mathematical Society 55, 493–513.](https://doi.org/10.2307/1990305)

### The greatest admissible input makes the right adjoint unique

**Remember:** A right adjoint of an order-preserving poset map f is a map g satisfying f(x) ≤ y exactly when x ≤ g(y).

*True by definition.* MSC 06A15 (Galois correspondences, closure operators (in relation to ordered sets)), 06A06. arXiv math.LO. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A right adjoint of an order-preserving map f between partially ordered sets is a map g with f(x) ≤ y exactly when x ≤ g(y).

**Problem.** An order-preserving map between partially ordered sets has at most one right adjoint.

**How the definition helps.** The inputs x with f(x) ≤ y are exactly those below g(y), so g(y) is their greatest element (our own proof). A greatest element is unique, so two right adjoints agree at every y.

**Paper or page:** [Galois Connection is Unique for Given Lower Adjoint](https://proofwiki.org/wiki/Galois_Connection_is_Unique_for_Given_Lower_Adjoint). It says: “is the unique Galois connection such that d is the lower adjoint”

**Sources:** none listed.

### Taking the diamond isomorphism as the definition of a modular lattice

**Remember:** A lattice is modular when for all a, b, the intervals \[a, a ∨ b\] and \[a ∧ b, b\] are matched by inverse maps z ↦ z ∧ b and w ↦ a ∨ w.

*True by definition. Confidence: medium.* MSC 06B05 (Structure theory of lattices), 06A15. arXiv math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A lattice is modular when, for every pair a, b, the intervals \[a, a ∨ b\] and \[a ∧ b, b\] are matched by inverse maps. The map z ↦ z ∧ b goes down, and w ↦ a ∨ w comes back.

**Problem.** A lattice is modular exactly when its order dual is modular.

**How the definition helps.** Reversing the order and swapping a with b exchanges the two intervals and the two maps, and inverse maps stay inverse (our own proof). This interval definition is equivalent to the usual modular law.

**nLab:** [modular lattice](https://ncatlab.org/nlab/show/modular+lattice). It says: “This is perhaps the most memorable definition for a category theorist: it is a precise expression of the slogan given in the Idea section.”

**Sources:**

- [Richard Dedekind, Ueber die von drei Moduln erzeugte Dualgruppe, Mathematische Annalen 53 (1900) 371–403](https://doi.org/10.1007/BF01448979)

### Asking for all joins gives all meets of a complete lattice

**Remember:** A complete lattice is a poset where every subset, including ∅, has both a join and a meet.

*True by definition.* MSC 06B23 (Complete lattices, completions). arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A complete lattice is a partially ordered set in which every subset, ∅ included, has both a join and a meet.

**Problem.** A partially ordered set in which every subset has a join is a complete lattice. Every subset then also has a meet.

**How the definition helps.** The meet of a set X is the join of its lower bounds. Each member of X bounds the lower bounds of X above, so their join lies below each member of X. So that join is itself a lower bound, the greatest one, even when X is empty.

**Wikipedia:** [Completeness (order theory)](https://en.wikipedia.org/wiki/Completeness_%28order_theory%29), [Complete lattice](https://en.wikipedia.org/wiki/Complete_lattice). It says: “The best-known example is the existence of all suprema, which is in fact equivalent to the existence of all infima.”

**Sources:** none listed.

### In a complete lattice every order-preserving map has a fixed point

**Remember:** A complete lattice is a poset in which every subset, including ∅, has a supremum and an infimum.

*Makes the theorem clean to state or prove.* MSC 06B23 (Complete lattices, completions), 47H10. arXiv math.CO, math.LO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A complete lattice is a partially ordered set in which every subset, the empty set included, has a supremum and an infimum.

**Problem.** Every order-preserving map f from a complete lattice to itself, one where x ≤ y implies f(x) ≤ f(y), has a fixed point. It even has a least and a greatest fixed point.

**How the definition helps.** Completeness gives the supremum u of all x with x ≤ f(x), and each such x has x ≤ f(x) ≤ f(u), so u ≤ f(u). Then f(u) is also such an x, so f(u) ≤ u, and u is the greatest fixed point, as in Tarski’s fixed-point theorem. The dual construction gives the least fixed point (our own explanation).

**Wikipedia:** [Knaster–Tarski theorem](https://en.wikipedia.org/wiki/Knaster%E2%80%93Tarski_theorem). It says: “If every order-preserving function f : L → L on a lattice L has a fixed point, then L is a complete lattice.”

**Sources:**

- [Alfred Tarski, A lattice-theoretical fixpoint theorem and its applications, Pacific Journal of Mathematics 5 (1955)](https://doi.org/10.2140/pjm.1955.5.285)
- [Anne C. Davis, A characterization of complete lattices, Pacific Journal of Mathematics 5 (1955)](https://doi.org/10.2140/pjm.1955.5.311)

### Restricting to an interval gives joins of fixed points

**Remember:** In a complete lattice, every subset has a join and a meet, so the upper bounds of S form the interval from its join to the top.

*Makes the theorem clean to state or prove.* MSC 06B23 (Complete lattices, completions), 06B05. arXiv math.LO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A complete lattice is a partially ordered set in which every subset has a join and a meet. In it, the upper bounds of a set S form an interval: all elements from the join of S up to the top element.

**Problem.** The fixed points of an order-preserving map from a complete lattice to itself form a complete lattice. The join of a set S of fixed points, taken among the fixed points, is the least fixed point in the interval of upper bounds of S.

**How the definition helps.** If x bounds S above, then f(x) ≥ f(s) = s for every s in S, so f maps the interval of upper bounds into itself (our own proof). The interval is again a complete lattice, so the least-fixed-point theorem gives a least fixed point above S. This is the join of S among the fixed points, and reversing the order gives meets.

**Paper or page:** [Knaster-Tarski Theorem](https://proofwiki.org/wiki/Knaster-Tarski_Theorem). It says: “Then ⟨F, ≼⟩ is a complete lattice.”

**Sources:**

- [Alfred Tarski, A lattice-theoretical fixpoint theorem and its applications (1955)](https://doi.org/10.2140/pjm.1955.5.285)

### The meet definition makes least-fixed-point induction immediate

**Remember:** In a complete lattice, a prefixed point satisfies f(x) ≤ x, and the least fixed point μf is the meet of all prefixed points.

*True by definition.* MSC 06B23 (Complete lattices, completions), 03B70. arXiv cs.LO, math.LO. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** Let f preserve order on a complete lattice, one where every subset has a meet and a join. A prefixed point is an x with f(x) ≤ x, and μf is the meet of all prefixed points, so μf lies below each of them.

**Problem.** μf is the least fixed point of f. Moreover, Park induction holds: if f(x) ≤ x, then μf ≤ x.

**How the definition helps.** Park induction is exactly the fact that μf lies below each prefixed point. Monotonicity gives f(μf) ≤ f(x) ≤ x for every prefixed x, so f(μf) ≤ μf, and then f(μf) is prefixed, so μf ≤ f(μf). Thus μf is fixed, and it lies below every fixed point, since fixed points are prefixed (our own proof).

**Wikipedia:** [Knaster–Tarski theorem](https://en.wikipedia.org/wiki/Knaster%E2%80%93Tarski_theorem). It says: “⋀P = ⋀{ x ∈ L ∣ x ≥ f(x) } as the least fixpoint of f.”

**Sources:**

- [Alfred Tarski, A lattice-theoretical fixpoint theorem and its applications, Pacific Journal of Mathematics (1955)](https://doi.org/10.2140/pjm.1955.5.285)

### Subspace sum turns the modular law into one subtraction

**Remember:** In the subspace lattice of a vector space, the join of A and B is their sum A + B = {a + b : a ∈ A, b ∈ B}, and their meet is A ∩ B.

*True by definition.* MSC 06C05 (Modular lattices, Desarguesian lattices), 06B05. arXiv math.LO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In the lattice of subspaces of a vector space, the join of A and B is the sum A + B. This sum is the set of all a + b with a ∈ A and b ∈ B. The meet is A ∩ B.

**Problem.** The subspaces of any vector space form a modular lattice. That is, if A ⊆ C, then (A + B) ∩ C = A + (B ∩ C).

**How the definition helps.** If a + b lies in C and A ⊆ C, then b = (a + b) − a lies in C, so b ∈ B ∩ C (our own proof). Conversely, an element of A plus an element of B ∩ C lies in both A + B and C.

**nLab:** [modular lattice](https://ncatlab.org/nlab/show/modular+lattice). It says: “equivalence relations correspond to subspaces of V, and form a modular lattice.”

**Wikipedia:** [Modular lattice](https://en.wikipedia.org/wiki/Modular_lattice). It says: “form a modular lattice.”

**Sources:** none listed.

### Distributivity implies modularity by substitution

**Remember:** A lattice is distributive when ∧ distributes over ∨, x ∧ (y ∨ z) = (x ∧ y) ∨ (x ∧ z), and dually ∨ distributes over ∧.

*True by definition. Confidence: medium.* MSC 06D05 (Structure and representation theory of distributive lattices), 01A60. arXiv math.CO, math.HO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A lattice is distributive when x ∧ (y ∨ z) = (x ∧ y) ∨ (x ∧ z) for all x, y, z, together with the dual law that exchanges ∧ and ∨.

**Problem.** Every distributive lattice is modular. If a ≤ b, then (a ∨ z) ∧ b = a ∨ (z ∧ b).

**How the definition helps.** Distributing gives (a ∨ z) ∧ b = (a ∧ b) ∨ (z ∧ b), and a ≤ b makes a ∧ b = a (our own calculation). Birkhoff’s description, with no diamond or pentagon sublattice, would instead put the work into Birkhoff’s equivalence.

**nLab:** [distributive lattice](https://ncatlab.org/nlab/show/distributive+lattice), [modular lattice](https://ncatlab.org/nlab/show/modular+lattice). It says: “A lattice L is distributive if and only if there is no embedding of N₅ or M₃ into L that preserves binary meets and binary joins.”

**Paper or page:** [On complemented, uniquely complemented and uniquely complemented nondistributive lattices (a historical and epistemological note about a mathematical mystery)](https://arxiv.org/abs/2308.04506). It says: “Any distributive lattice is modular.”

**Sources:** none listed.

### Distributivity turns a join inequality into the equation irreducibility needs

**Remember:** Above bottom, p is join-prime when p ≤ a ∨ b forces p ≤ a or p ≤ b, and join-irreducible when p = a ∨ b forces p = a or p = b.

*Rules out counterexamples.* MSC 06D05 (Structure and representation theory of distributive lattices), 06B05. arXiv math.LO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Take an element p above the bottom of a lattice. It is join-prime if p ≤ a ∨ b forces p ≤ a or p ≤ b, and join-irreducible if p = a ∨ b forces p = a or p = b.

**Problem.** In a distributive lattice with a bottom element, each element strictly above the bottom is join-prime if and only if it is join-irreducible.

**How the definition helps.** Distributivity rewrites p ≤ a ∨ b as p = (p ∧ a) ∨ (p ∧ b), so irreducibility gives p ≤ a or p ≤ b (our own proof). Conversely, a join-prime p = a ∨ b lies below a or b and above both, so it equals one. In the five-element diamond, each middle point is irreducible but lies below the join of the other two without lying below either (our own example).

**Paper or page:** [Join Prime Element iff Join Irreducible in Distributive Lattice](https://proofwiki.org/wiki/Join_Prime_Element_iff_Join_Irreducible_in_Distributive_Lattice). It says: “z is join-prime”

**Sources:** none listed.

### The bottom element is not join-irreducible, so Birkhoff's representation is exact

**Remember:** An element is join-irreducible when it is not the join of finitely many other elements, which excludes the bottom as the empty join.

*Rules out counterexamples.* MSC 06D05 (Structure and representation theory of distributive lattices), 06B15. arXiv math.CO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An element of a lattice is join-irreducible when it is not the join of a finite set of other elements. The bottom is the join of the empty set, so it is excluded, just as 1 is not a prime.

**Problem.** Every finite distributive lattice is isomorphic to the lattice of lower sets, sets closed downward, of its join-irreducible elements. The bottom of the lattice matches the empty lower set.

**How the definition helps.** Send each element to the set of join-irreducibles below it, which has that element as its join. Distributivity makes join-irreducibles join-prime, so a lower set is recovered from its join (our own argument). If the bottom counted, ∅ and the set holding only the bottom would have the same join (our own example).

**Wikipedia:** [Birkhoff's representation theorem](https://en.wikipedia.org/wiki/Birkhoff%27s_representation_theorem). It says: “Equivalently, x is join-irreducible if it is neither the bottom element of the lattice (the join of zero elements) nor the join of any two smaller elements.”

**Sources:**

- [G. Birkhoff, Rings of sets, Duke Mathematical Journal 3 (1937) 443–454](https://doi.org/10.1215/S0012-7094-37-00334-X)

### The median identity makes distributivity visibly self-dual

**Remember:** A lattice is distributive when the median identity (a ∧ b) ∨ (a ∧ c) ∨ (b ∧ c) = (a ∨ b) ∧ (a ∨ c) ∧ (b ∨ c) holds for all a, b, c.

*True by definition.* MSC 06D05 (Structure and representation theory of distributive lattices). arXiv math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A lattice is distributive, in the median form of the definition, if (a∧b)∨(a∧c)∨(b∧c) = (a∨b)∧(a∨c)∧(b∨c) for all a, b, c.

**Problem.** The order dual of a distributive lattice is distributive. Its order is reversed, so meet and join exchange roles.

**How the definition helps.** Exchanging ∧ and ∨ turns the median identity into itself with its two sides swapped. The dual lattice exchanges meet and join, so it satisfies the same identity. The work lies in the known equivalence of the median identity with the usual distributive law.

**nLab:** [distributive lattice](https://ncatlab.org/nlab/show/distributive+lattice). It says: “A lattice is distributive if and only if the identity (a ∧ b) ∨ (a ∧ c) ∨ (b ∧ c) = (a ∨ b) ∧ (a ∨ c) ∧ (b ∨ c) is satisfied.”

**Wikipedia:** [Distributive lattice](https://en.wikipedia.org/wiki/Distributive_lattice). It says: “It is a basic fact of lattice theory that the above condition is equivalent to its dual”

**Sources:** none listed.

### Atoms exclude zero, so finite Boolean algebras are power sets

**Remember:** In a poset with least element 0, an atom is an element a &gt; 0 with no element strictly between 0 and a.

*Rules out counterexamples. Confidence: medium.* MSC 06E05 (Structure theory of Boolean algebras), 06B05. arXiv math.CO, math.LO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** In a partially ordered set with least element 0, an atom is an element a &gt; 0 with nothing strictly between 0 and a. Atoms play the part of singletons, and 0, like the empty set, is not one.

**Problem.** Every finite Boolean algebra is isomorphic to the power set of its set of atoms. So the number of elements of a finite Boolean algebra is a power of two.

**How the definition helps.** Send each element to the set of atoms below it; excluding 0 makes the bottom go to the empty set (our own proof). Every element is the join of its atoms, since a nonzero remainder above that join would lie above another atom. Distinct atoms meet at 0, so distributivity recovers exactly the chosen atoms from their join.

**Wikipedia:** [Atom (order theory)](https://en.wikipedia.org/wiki/Atom_%28order_theory%29), [Boolean algebra (structure)](https://en.wikipedia.org/wiki/Boolean_algebra_%28structure%29). It says: “It can be shown that every finite Boolean algebra is isomorphic to the Boolean algebra of all subsets of a finite set.”

**Sources:**

- [Stone, M. H. (1936). The theory of representation for Boolean algebras. Transactions of the American Mathematical Society 40, 37–111.](https://doi.org/10.2307/1989664)

### Boolean complements make every proper prime filter maximal

**Remember:** A proper filter is upward-closed, meet-closed, contains 1 and excludes 0, and is prime when x ∨ y in it forces x or y in it.

*Rules out counterexamples.* MSC 06E05 (Structure theory of Boolean algebras). arXiv math.LO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A proper filter of a lattice is an upward-closed set, closed under pairwise meets, that contains 1 but not 0. It is prime if it contains x or y whenever it contains x ∨ y.

**Problem.** Every proper prime filter in a Boolean algebra is an ultrafilter, a maximal proper filter.

**How the definition helps.** A prime filter contains x ∨ ¬x = 1, so it contains x or ¬x for every x. So any larger filter contains both x and ¬x for some x, hence their meet 0 (our own proof). In the chain 0 &lt; a &lt; 1, where a has no complement, the prime filter {1} lies inside the proper filter {a, 1} (our own counterexample).

**Paper or page:** [Proper and Prime iff Ultrafilter in Boolean Lattice](https://proofwiki.org/wiki/Proper_and_Prime_iff_Ultrafilter_in_Boolean_Lattice). It says: “F is a proper subset of S and F is a prime filter in B”

**Sources:** none listed.

### Clipping the complement to an interval keeps the interval Boolean

**Remember:** In a Boolean algebra, the relative complement of x in \[a, b\] is a ∨ (b ∧ ¬x), clipping ¬x between a and b.

*True by definition.* MSC 06E05 (Structure theory of Boolean algebras). arXiv math.LO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In a Boolean algebra, the relative complement of x in the interval \[a, b\] is a ∨ (b ∧ ¬x). It is the old complement, pushed up to at least a and cut down to at most b.

**Problem.** Every closed interval \[a, b\] with a ≤ b in a Boolean algebra is a Boolean algebra with bottom a and top b.

**How the definition helps.** The relative complement meets x in a and joins x in b, so every element of \[a, b\] has a complement inside it. Our own calculation uses distributivity and a ≤ x ≤ b, and the interval keeps the original meet, join and distributive laws.

**Wikipedia:** [Inclusion (Boolean algebra)](https://en.wikipedia.org/wiki/Inclusion_%28Boolean_algebra%29). It says: “A Boolean algebra whose carrier set is restricted to the elements in an interval is itself a Boolean algebra.”

**Sources:** none listed.

### Distributivity makes complements unique, so negation is an operation

**Remember:** In a bounded lattice with 0 and 1, b complements a when a ∧ b = 0 and a ∨ b = 1, and distributivity distributes ∧ over ∨.

*Rules out counterexamples.* MSC 06E05 (Structure theory of Boolean algebras), 06B05. arXiv math.CO, math.LO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A bounded lattice has a least element 0 and a greatest element 1. A complement of a is an element b with a ∧ b = 0 and a ∨ b = 1. A lattice is distributive if x ∧ (y ∨ z) = (x ∧ y) ∨ (x ∧ z) for all x, y and z.

**Problem.** In a bounded distributive lattice, each element has at most one complement. So in a Boolean algebra, complementation is a well-defined operation.

**How the definition helps.** If b and c both complement a, distributivity gives b = b ∧ (a ∨ c) = (b ∧ a) ∨ (b ∧ c) = b ∧ c (our own calculation). So b ≤ c, and by symmetry c ≤ b. In the nondistributive diamond M₃, each middle element has two complements (our own counterexample).

**Wikipedia:** [Complemented lattice](https://en.wikipedia.org/wiki/Complemented_lattice). It says: “In bounded distributive lattices, complements are unique.”

**Sources:** none listed.

### Maximal proper filters give the ultrafilter extension theorem

**Remember:** An ultrafilter is a maximal proper filter: upward-closed, meet-closed, containing 1 but not 0, and contained in no larger proper filter.

*True by definition.* MSC 06E05 (Structure theory of Boolean algebras), 03E25. arXiv math.LO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An ultrafilter is a proper filter, an upward-closed set closed under pairwise meets that contains 1 but not 0, that no larger proper filter contains.

**Problem.** With the axiom of choice, every proper filter in a Boolean algebra lies inside an ultrafilter.

**How the definition helps.** Maximality is exactly what Zorn’s lemma gives when applied to the proper filters that contain the given filter (our own proof). The union of a nonempty chain of proper filters is a proper filter, because none contains 0. The given filter bounds the empty chain.

**Paper or page:** [Proper Filter is Included in Ultrafilter in Boolean Lattice](https://proofwiki.org/wiki/Proper_Filter_is_Included_in_Ultrafilter_in_Boolean_Lattice). It says: “Then there exists ultrafilter G on L”

**Sources:** none listed.

### Order reversal makes De Morgan’s laws hold for every existing bound

**Remember:** An order-reversing involution is a map ¬ with ¬¬x = x and x ≤ y exactly when ¬y ≤ ¬x, like Boolean complementation.

*True by definition. Confidence: medium.* MSC 06E05 (Structure theory of Boolean algebras). arXiv math.LO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An order-reversing involution is a map ¬ with x ≤ y exactly when ¬y ≤ ¬x, and with ¬¬x = x. Boolean complementation is such a map.

**Problem.** Boolean complementation sends any existing join to the meet of the complements. It likewise sends any existing meet to the join of the complements.

**How the definition helps.** An order-reversing involution sends the upper bounds of a family one-to-one onto the lower bounds of the image family. So it sends the least upper bound to the greatest lower bound (our own proof). The same holds with meets and joins exchanged. The Boolean work is checking that complementation reverses order and that ¬¬x = x.

**Paper or page:** [De Morgan's Laws (Boolean Algebras)](https://proofwiki.org/wiki/De_Morgan's_Laws_(Boolean_Algebras)). It says: “¬(a ∨ b) = ¬a ∧ ¬b”

**Sources:** none listed.

### Truth tables count the elements of finitely generated free Boolean algebras

**Remember:** The free Boolean algebra on n generators is the pointwise algebra of all truth tables {0,1}ⁿ → {0,1}, generated by coordinate projections.

*True by definition. Confidence: medium.* MSC 06E05 (Structure theory of Boolean algebras), 03G05. arXiv math.LO, math.RA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A truth table on n inputs is a function from {0,1}ⁿ to {0,1}. For finite n, the free Boolean algebra on n generators is the algebra of all truth tables on n inputs, with pointwise operations. Its generators are the n coordinate projections.

**Problem.** For every nonnegative integer n, the free Boolean algebra on n generators has 2 raised to the power 2ⁿ elements.

**How the definition helps.** A truth table chooses one output bit freely for each of the 2ⁿ inputs, which gives 2 to the power 2ⁿ tables. The work is proving that this algebra is free, by disjunctive normal form, which writes each Boolean expression as the join of the rows where it equals 1 (our own proof).

**Wikipedia:** [Free Boolean algebra](https://en.wikipedia.org/wiki/Free_Boolean_algebra). It says: “Another way to see why the free Boolean algebra on an n-element set has 2<sup>2<sup>n</sup></sup> elements is to note that each element is a function from n bits to one.”

**Sources:** none listed.

### Complementary basic open sets separate ultrafilters

**Remember:** In a Boolean algebra's Stone space, points are ultrafilters picking a or ¬a, and basic open sets U(a) collect those containing a.

*True by definition.* MSC 06E15 (Stone spaces (Boolean spaces) and related structures), 06E05. arXiv math.LO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In the Stone space of a Boolean algebra, the points are the ultrafilters, the filters that contain exactly one of each element a and its complement ¬a. The basic open set U(a) consists of the ultrafilters containing a, so U(a) and U(¬a) are disjoint.

**Problem.** The Stone space is Hausdorff, so two distinct points have disjoint open neighborhoods.

**How the definition helps.** Two distinct ultrafilters differ on some element a, so one lies in U(a) and the other in U(¬a), which are disjoint (our own proof). The algebraic work is showing that this complement test describes exactly the maximal proper filters.

**Paper or page:** [Stone Space of Boolean Lattice is Hausdorff](https://proofwiki.org/wiki/Stone_Space_of_Boolean_Lattice_is_Hausdorff). It says: “is a Hausdorff space.”

**Sources:**

- [Marshall H. Stone, The theory of representations for Boolean algebras (1936)](https://doi.org/10.1090/S0002-9947-1936-1501865-8)

### Boolean joins combine finitely many ring generators into one

**Remember:** A Boolean ring is a ring where x² = x for every x, and its join is given by x ∨ y = x + y + xy.

*True by definition.* MSC 06E20 (Ring-theoretic properties of Boolean algebras), 06E05. arXiv math.LO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Boolean ring is a ring with x² = x for every x. The join of two elements x and y of a Boolean ring is x ∨ y = x + y + xy.

**Problem.** Every finitely generated ideal of a Boolean ring is principal, meaning that one element generates it.

**How the definition helps.** The join lies in the ideal generated by x and y, and x(x ∨ y) = x and y(x ∨ y) = y, so the join alone generates that ideal. Our own calculation uses x² = x and x + x = 0. Repeated joins handle any finite list.

**nLab:** [Boolean ring](https://ncatlab.org/nlab/show/Boolean+ring). It says: “Define x ∨ y to mean x + xy + y.”

**Wikipedia:** [Boolean ring](https://en.wikipedia.org/wiki/Boolean_ring). It says: “Every finitely generated ideal of a Boolean ring is principal”

**Sources:** none listed.

### Boolean rings make lattice ideals into ring ideals

**Remember:** The Boolean ring of a Boolean algebra multiplies by meet and adds by symmetric difference, where x ∨ y = x + y + xy and y ≤ x means y = xy.

*Makes the theorem clean to state or prove.* MSC 06E20 (Ring-theoretic properties of Boolean algebras), 06E15. arXiv math.CO, math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Boolean ring of a Boolean algebra has meet as multiplication and symmetric difference, x + y = (x ∧ ¬y) ∨ (¬x ∧ y), as addition. In this ring, x ∨ y = x + y + xy, and y ≤ x exactly when y = xy.

**Problem.** A lattice ideal of a Boolean algebra is a downward-closed subset that contains 0 and is closed under joins. A subset is a lattice ideal exactly when it is an ideal of the Boolean ring, and likewise for prime ideals and maximal ideals.

**How the definition helps.** The two identities translate each ideal condition between the lattice and the ring (our own proof). A lattice ideal is a ring ideal since x + y ≤ x ∨ y and xy ≤ x. Conversely, y = xy gives downward closure, and x ∨ y = x + y + xy gives closure under joins. Primality uses the same product and maximality the same inclusion in both settings.

**Wikipedia:** [Boolean ring](https://en.wikipedia.org/wiki/Boolean_ring), [Boolean algebra (structure)](https://en.wikipedia.org/wiki/Boolean_algebra_%28structure%29). It says: “Furthermore, a subset of a Boolean ring is a ring ideal (prime ring ideal, maximal ring ideal) if and only if it is an order ideal (prime order ideal, maximal order ideal) of the Boolean algebra.”

**Sources:**

- [Stone, M. H. (1936). The theory of representation for Boolean algebras. Transactions of the American Mathematical Society 40, 37–111.](https://doi.org/10.2307/1989664)

### Chain-complete posets give inflationary maps fixed points without choice

**Remember:** A poset is chain complete when every totally ordered subset has a least upper bound, and a map f is inflationary when f(x) ≥ x for all x.

*Makes the theorem clean to state or prove.* MSC 06A06 (Partial orders, general), 03E25. arXiv math.LO, math.CO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A partially ordered set is chain complete if every chain, a totally ordered subset, has a least upper bound. A map f is inflationary if f(x) ≥ x for every x, so iterating f only climbs.

**Problem.** If X is a chain-complete partially ordered set and f is an inflationary map on X, then f has a fixed point. The proof does not use the axiom of choice.

**How the definition helps.** Iterating f climbs along a chain, and chain completeness gives a value at each limit stage, so the climb must stop at a fixed point. The Bourbaki–Witt theorem makes this precise without choice, because f itself supplies each next step (our own explanation).

**Wikipedia:** [Bourbaki–Witt theorem](https://en.wikipedia.org/wiki/Bourbaki%E2%80%93Witt_theorem). It says: “Note the above argument does not rely on the axiom of choice. (In the case of a proof of Zorn's lemma, Choice is used to define an inflationary map.)”

**Sources:**

- [Bourbaki, N. (1949). Sur le théorème de Zorn. Archiv der Mathematik 2, 434–437.](https://doi.org/10.1007/bf02036949)
- [Witt, E. (1950). Beweisstudien zum Satz von M. Zorn. Mathematische Nachrichten 4, 434–438.](https://doi.org/10.1002/mana.3210040138)

### An up and down relation gives the path count n!

**Remember:** A graded poset with a least element and finite ranks is 1-differential when DU − UD is the identity, where U sums elements covering x and D sums those x covers.

*True by definition.* MSC 06A07 (Combinatorics of partially ordered sets), 05A19. arXiv math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A graded poset with a least element and finite ranks is 1-differential if DU − UD is the identity. Here U sends each element to the formal sum of the elements covering it, and D sends it to the sum of the elements it covers.

**Problem.** In a 1-differential poset, exactly n! paths go up n steps from the least element and then back down n steps to it. For partitions ordered by adding one box, this counts pairs of ways to build the same n-box shape.

**How the definition helps.** The relation gives DUⁿ = UⁿD + nUⁿ⁻¹, and D sends the least element to zero, so each down step after n up steps gives a factor n (our own). Repeating gives n!, since entries of these operator products count up-down paths (our own). For partitions, checking the relation is a count of the ways to add and remove boxes (our own).

**Wikipedia:** [Differential poset](https://en.wikipedia.org/wiki/Differential_poset). It says: “Then the second and third conditions may be replaced by the statement that DU − UD = r I (where I is the identity).”

**Sources:**

- [R. P. Stanley, Differential posets, Journal of the American Mathematical Society 1 (1988) 919–961](https://doi.org/10.1090/S0894-0347-1988-0941434-9)

### Möbius inversion on divisor intervals gives the prime formula

**Remember:** The Möbius function of a finite poset is the matrix inverse of its zeta matrix ζ, where ζ(x, y) = 1 if x ≤ y and 0 otherwise.

*True by definition.* MSC 06A07 (Combinatorics of partially ordered sets), 11A25. arXiv math.CO, math.NT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Möbius function of a finite poset is the inverse of its zeta matrix, where ζ(x, y) = 1 when x ≤ y and 0 otherwise.

**Problem.** In the divisibility order, the Möbius function from 1 to n equals the arithmetic Möbius function μ(n). This is 0 if the square of a prime divides n, and otherwise (−1) to the number of primes dividing n.

**How the definition helps.** Unique factorization makes the divisors of n a product of chains of prime powers. The zeta matrix of a product is the tensor product of the zeta matrices, so the Möbius function of a product is the product of the Möbius functions (our own). In a chain the Möbius function is 1 on the diagonal, −1 one step up and 0 further up. Multiplying these values over the primes gives the arithmetic formula.

**nLab:** [Möbius inversion](https://ncatlab.org/nlab/show/M%C3%B6bius+inversion). It says: “The Möbius function of the cartesian product P × Q of two posets P and Q is the product of their Möbius functions:”

**Wikipedia:** [Incidence algebra](https://en.wikipedia.org/wiki/Incidence_algebra). It says: “Now the Möbius function of D is the product of the Möbius functions for the factor posets, computed above, giving the classical formula:”

**Sources:**

- [G.-C. Rota, On the foundations of combinatorial theory I. Theory of Möbius functions, Z. Wahrscheinlichkeitstheorie verw. Gebiete 2 (1964) 340–368](https://doi.org/10.1007/BF00531932)

### Taking Euler's relation as a definition extends Dehn–Sommerville to Eulerian posets

**Remember:** A finite graded poset with bottom and top is Eulerian if every nontrivial closed interval has equally many even- and odd-rank elements.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 06A07 (Combinatorics of partially ordered sets), 52B05. arXiv math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finite graded poset with a bottom and a top is Eulerian if every nontrivial closed interval has equally many even-rank and odd-rank elements.

**Problem.** For every Eulerian poset of rank d + 1, Stanley’s toric h-vector satisfies hₖ = h\_(d−k) for 0 ≤ k ≤ d. The toric h-vector is a list of integers h₀, …, h<sub>d</sub> computed recursively from the lower intervals of the poset.

**How the definition helps.** Stanley’s generalized Dehn–Sommerville theorem proves this symmetry for every Eulerian poset, so the definition is exactly its hypothesis. Polytope face lattices are Eulerian, because Euler’s formula balances each of their intervals (our own explanation). Augmented face posets of simplicial homology spheres and finite Bruhat intervals are also Eulerian (our own).

**Wikipedia:** [Eulerian poset](https://en.wikipedia.org/wiki/Eulerian_poset). It says: “The face lattice of a convex polytope, consisting of its faces, together with the smallest element, the empty face, and the largest element, the polytope itself, is an Eulerian lattice.”

**Sources:**

- [R. P. Stanley, Enumerative Combinatorics, Volume 1, second edition, Cambridge University Press (2011)](https://doi.org/10.1017/CBO9781139058520)

### Well-quasi-orders keep the order on subsets well-founded

**Remember:** A well-quasi-order is well-founded and has no infinite antichain.

*Rules out counterexamples. Confidence: medium.* MSC 06A07 (Combinatorics of partially ordered sets), 03E05. arXiv math.CO, math.LO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A well-quasi-order is a reflexive, transitive relation ≤ in which every infinite sequence x₁, x₂, … has indices i &lt; j with xᵢ ≤ xⱼ. So it has no infinite strictly descending sequence and no infinite antichain.

**Problem.** For subsets A and B of a well-quasi-order X, write A ≤⁺ B if every a in A lies below some b in B. This quasi-order on subsets is well-founded.

**How the definition helps.** A strictly descending sequence of subsets gives strictly shrinking downward closures, so pick xᵢ in the i-th closure but not the next (our own proof). No later xⱼ can lie above xᵢ, against the sequence condition. Without the condition, the successive tails of an infinite antichain descend strictly (our own counterexample).

**Wikipedia:** [Well-quasi-ordering](https://en.wikipedia.org/wiki/Well-quasi-ordering). It says: “One can show that this quasiordering on P(X) need not be well-founded, but if one takes the original quasi-ordering to be a well-quasi-ordering, then it is.”

**Sources:** none listed.

### A geometric series for the Möbius function counts chains

**Remember:** The Möbius function μ of a finite poset inverts ζ = δ + η, where δ is the identity and η(x, y) = 1 when x &lt; y and 0 otherwise.

*True by definition.* MSC 06A11 (Algebraic aspects of posets), 06A07. arXiv math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Möbius function μ of a finite poset is the inverse of the matrix ζ = δ + η, whose rows and columns are indexed by the elements. Here δ is the identity matrix, and η(x, y) = 1 exactly when x &lt; y, else 0.

**Problem.** For x &lt; y, μ(x, y) is the sum of (−1)ᵏ over all chains x = z₀ &lt; z₁ &lt; ⋯ &lt; zₖ = y. Here k is the number of steps in the chain.

**How the definition helps.** The inverse of δ + η is the geometric series μ = δ − η + η² − ⋯ (our own). The power ηⁱ(x, y) counts the chains from x to y with i steps, so the series is the signed chain count (our own). The series stops at the longest chain, so it is finite and inverts δ + η (our own).

**nLab:** [Möbius inversion](https://ncatlab.org/nlab/show/M%C3%B6bius+inversion). It says: “A Möbius function of P is defined as an inverse to the zeta function with respect to the convolution product.”

**Wikipedia:** [Incidence algebra](https://en.wikipedia.org/wiki/Incidence_algebra). It says: “This can be shown using Philip Hall's theorem, relating the value of μ(0,1) to the number of chains of length i.”

**Sources:**

- [P. Hall, The Eulerian functions of a group, Quarterly Journal of Mathematics os-7 (1936) 134–151](https://doi.org/10.1093/qmath/os-7.1.134)
- [G.-C. Rota, On the foundations of combinatorial theory I. Theory of Möbius functions, Z. Wahrscheinlichkeitstheorie verw. Gebiete 2 (1964) 340–368](https://doi.org/10.1007/BF00531932)

### Möbius inverses give both recursions and reverse the order

**Remember:** Multiplying interval functions by summing f(x, z)g(z, y) over x ≤ z ≤ y, the Möbius function μ is the two-sided inverse of 1.

*True by definition.* MSC 06A11 (Algebraic aspects of posets), 06A07. arXiv math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** In a poset with finite intervals, multiply interval functions by summing f(x, z)g(z, y) over x ≤ z ≤ y. The Möbius function μ is the two-sided inverse of the constant function 1, so both μ·1 and 1·μ equal the identity δ, which is 0 off the diagonal.

**Problem.** For x &lt; y, both the sum of μ(x, z) and the sum of μ(z, y) over z in \[x, y\] vanish. Reversing the order exchanges the two arguments of μ.

**How the definition helps.** The products μ·1 and 1·μ at (x, y) are the two sums, and both equal δ(x, y) = 0 for x &lt; y. Reversing the order reverses each interval and the order of products, so the inverse has its arguments swapped (our own argument).

**nLab:** [Möbius inversion](https://ncatlab.org/nlab/show/M%C3%B6bius+inversion). It says: “A Möbius function of P is defined as an inverse to the zeta function with respect to the convolution product.”

**Sources:**

- [G.-C. Rota, On the foundations of combinatorial theory I. Theory of Möbius functions, Z. Wahrscheinlichkeitstheorie verw. Gebiete 2 (1964) 340–368](https://doi.org/10.1007/BF00531932)

### An adjoint description makes closed elements determine closure

**Remember:** A closure operator on a poset is an order-preserving map c with x ≤ c(x) and c(c(x)) = c(x), and y is closed when c(y) = y.

*True by definition.* MSC 06A15 (Galois correspondences, closure operators (in relation to ordered sets)). arXiv math.RA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A closure operator on a poset is a map c that preserves order and satisfies x ≤ c(x) and c(c(x)) = c(x). An element y is closed if c(y) = y.

**Problem.** Two closure operators on the same partially ordered set are equal if they have the same closed elements.

**How the definition helps.** The axioms make c(x) the least closed element above x, so the closed elements determine c. Indeed c(x) is closed and above x, and any closed y ≥ x has c(x) ≤ c(y) = y (our own check).

**Wikipedia:** [Galois connection](https://en.wikipedia.org/wiki/Galois_connection). It says: “Conversely, any closure operator c on some poset A gives rise to the Galois connection”

**Paper or page:** [Closed Elements Uniquely Determine Closure Operator](https://proofwiki.org/wiki/Closed_Elements_Uniquely_Determine_Closure_Operator). It says: “Suppose that f and g have the same closed elements. Then f = g.”

**Sources:** none listed.

### Closed pairs make concept lattices complete

**Remember:** In a relation between objects and attributes, a concept is a pair (A, B) where B is all attributes shared by A and A is all objects having B.

*True by definition.* MSC 06A15 (Galois correspondences, closure operators (in relation to ordered sets)), 06B23. arXiv math.CO, math.RA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A formal context is a relation between a set of objects and a set of attributes. A concept is a pair (A, B) of an object set A and an attribute set B that determine each other. B is the set of attributes shared by all objects of A, and A is the set of objects having all attributes of B.

**Problem.** The concepts of any formal context form a complete lattice when ordered by inclusion of their object sets. This means every family has a greatest lower bound and a least upper bound.

**How the definition helps.** An intersection of concept object sets is the set of objects meeting all their attribute requirements at once, so it is again a concept object set (our own argument). This gives every meet, with the full object set for the empty family. The meet of all upper bounds then gives every join.

**Wikipedia:** [Formal concept analysis](https://en.wikipedia.org/wiki/Formal_concept_analysis). It says: “These meet and join operations satisfy the axioms defining a lattice, in fact a complete lattice.”

**Sources:**

- [Rudolf Wille, Restructuring lattice theory: an approach based on hierarchies of concepts (1982)](https://doi.org/10.1007/978-94-009-7798-3_15)

### Galois connections give closure operators

**Remember:** A monotone Galois connection between posets P and Q is a pair f: P → Q and g: Q → P with f(x) ≤ y exactly when x ≤ g(y).

*True by definition.* MSC 06A15 (Galois correspondences, closure operators (in relation to ordered sets)). arXiv math.RA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A monotone Galois connection between posets P and Q is a pair of maps f: P → Q and g: Q → P. The maps satisfy f(x) ≤ y exactly when x ≤ g(y).

**Problem.** For any monotone Galois connection f, g, the round trip g∘f is a closure operator. It preserves order and satisfies x ≤ g(f(x)) = g(f(g(f(x)))).

**How the definition helps.** Taking y = f(x) in the rule gives x ≤ g(f(x)), and taking x = g(y) gives f(g(y)) ≤ y (our own calculation). The rule also makes f and g preserve order. Applying g to f(g(y)) ≤ y with y = f(x) gives g(f(g(f(x)))) ≤ g(f(x)). The reverse inequality is x ≤ g(f(x)) with g(f(x)) in place of x.

**Wikipedia:** [Galois connection](https://en.wikipedia.org/wiki/Galois_connection). It says: “is in fact a closure operator on A.”

**Sources:**

- [Øystein Ore, Galois connexions, Transactions of the American Mathematical Society (1944)](https://doi.org/10.1090/S0002-9947-1944-0010555-7)

### Intersection-closed families give complete lattices

**Remember:** A Moore family on a set X is a collection of subsets closed under all intersections, including the empty intersection X.

*True by definition.* MSC 06A15 (Galois correspondences, closure operators (in relation to ordered sets)), 06B23, 08A30. arXiv math.RA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Moore family on a set X is a collection of subsets of X closed under all intersections, including the empty intersection X.

**Problem.** Every Moore family is a complete lattice under inclusion. So the subgroups of a group, the topologies on a set and the congruences of an algebra each form a complete lattice.

**How the definition helps.** The intersection of any collection of members is a member, and it is their meet. Their join is the intersection of all members that contain their union, so no separate join construction is needed. Subgroups, topologies and congruences, the equivalence relations that respect an algebra’s operations, are each closed under arbitrary intersections.

**nLab:** [Moore closure](https://ncatlab.org/nlab/show/Moore+closure). It says: “Conversely, if 𝒞 is a Moore collection, then let Cl(A) be the intersection of all closed sets that contain A. Then Cl is a closure operator.”

**Paper or page:** [Set of Subgroups forms Complete Lattice](https://proofwiki.org/wiki/Set_of_Subgroups_forms_Complete_Lattice), [Set of Congruence Relations on Algebraic Structure forms Complete Lattice](https://proofwiki.org/wiki/Set_of_Congruence_Relations_on_Algebraic_Structure_forms_Complete_Lattice), [Topologies on Set form Complete Lattice](https://proofwiki.org/wiki/Topologies_on_Set_form_Complete_Lattice). It says: “the infimum of ℍ necessarily admitted by ℍ is ⋂ℍ”

**Sources:** none listed.

### One adjunction rule makes Galois connections compose

**Remember:** A monotone Galois connection between posets A and B is maps f: A → B and g: B → A satisfying f(x) ≤ y exactly when x ≤ g(y).

*True by definition.* MSC 06A15 (Galois correspondences, closure operators (in relation to ordered sets)), 18A40. arXiv math.RA, math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A monotone Galois connection between posets A and B is a pair of maps f: A → B and g: B → A with f(x) ≤ y exactly when x ≤ g(y). This single two-way rule replaces order preservation plus the inequalities x ≤ g(f(x)) and f(g(y)) ≤ y.

**Problem.** Monotone Galois connections compose. If (f, g) is one between A and B and (f′, g′) is one between B and C, then (f′∘f, g∘g′) is one between A and C.

**How the definition helps.** Composition chains the equivalences: f′(f(x)) ≤ z exactly when f(x) ≤ g′(z), exactly when x ≤ g(g′(z)) (our own write-out). The two-inequality definition needs order preservation and both inequalities checked separately (our own comparison).

**Wikipedia:** [Galois connection](https://en.wikipedia.org/wiki/Galois_connection). It says: “One can also define Galois connections as a pair of monotone functions that satisfy the laxer condition”

**Paper or page:** [Composition of Galois Connections is Galois Connection](https://proofwiki.org/wiki/Composition_of_Galois_Connections_is_Galois_Connection). It says: “Then (g₂ ∘ g₁, d₁ ∘ d₂) is also a Galois connection.”

**Sources:**

- [Øystein Ore, Galois connexions, Transactions of the American Mathematical Society (1944)](https://doi.org/10.1090/S0002-9947-1944-0010555-7)

### Order-reversing Galois connections on power sets are relations

**Remember:** An order-reversing Galois connection between power sets of X and Y is maps F and G back and forth with B ⊆ F(A) exactly when A ⊆ G(B).

*True by definition.* MSC 06A15 (Galois correspondences, closure operators (in relation to ordered sets)), 03E20. arXiv math.RA, math.CO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** An order-reversing Galois connection between the power sets of X and Y is a pair of maps, F from subsets of X to subsets of Y and G back. The maps satisfy B ⊆ F(A) exactly when A ⊆ G(B).

**Problem.** Every order-reversing Galois connection between the power sets of X and Y comes from exactly one relation between X and Y. Here F(A) is the set of y related to every x in A, and G(B) is the set of x related to every y in B.

**How the definition helps.** The rule makes F turn unions into intersections, so F(A) is the intersection of the sets F({x}) over x in A. Relating x to y exactly when y ∈ F({x}) gives the only possible relation (our own reconstruction). The rule then gives x ∈ G(B) exactly when B ⊆ F({x}).

**nLab:** [Galois connection](https://ncatlab.org/nlab/show/Galois+connection). It says: “Because f is a left adjoint, it takes colimits in P(X) (in this case, unions) to colimits in P(Y)ᵒᵖ, which are intersections in P(Y).”

**Wikipedia:** [Galois connection](https://en.wikipedia.org/wiki/Galois_connection). It says: “Up to isomorphism all antitone Galois connections between power sets arise in this way.”

**Sources:**

- [Øystein Ore, Galois connexions, Transactions of the American Mathematical Society (1944)](https://doi.org/10.1090/S0002-9947-1944-0010555-7)

### MacNeille cuts preserve existing bounds

**Remember:** A cut of a poset equals the lower bounds of its upper bounds, and the MacNeille completion orders all cuts by inclusion.

*True by definition.* MSC 06B23 (Complete lattices, completions). arXiv math.CT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A cut of a poset is a subset equal to the set of common lower bounds of its common upper bounds. The MacNeille completion is the set of all cuts, ordered by inclusion. It sends each element x to the cut of all elements at or below x.

**Problem.** The map from a poset into its MacNeille completion preserves all existing least upper bounds and greatest lower bounds.

**How the definition helps.** A family and its join, when the join exists, have the same upper bounds. So the smallest cut that contains the cuts of the family is the cut of the join (our own proof). The intersection of the cuts of the family is the set of common lower bounds of the family. This is the cut of the meet, when the meet exists.

**nLab:** [MacNeille completion](https://ncatlab.org/nlab/show/MacNeille+completion). It says: “preserves all least upper bounds (joins) and greatest lower bounds (meets) existing in L.”

**Sources:**

- [H. M. MacNeille, Partially ordered sets (1937)](https://doi.org/10.1090/S0002-9947-1937-1501929-X)

### The Dedekind–MacNeille completion extends Dedekind cuts to every poset

**Remember:** The Dedekind–MacNeille completion of a poset consists of all subsets equal to the lower bounds of their upper bounds, ordered by inclusion.

*Makes the theorem clean to state or prove.* MSC 06B23 (Complete lattices, completions), 06A15. arXiv math.CO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a subset A of a partially ordered set, take its set of upper bounds, then the set of lower bounds of that. The Dedekind–MacNeille completion is the set of all A that equal this double set, ordered by inclusion.

**Problem.** Every partially ordered set embeds in its Dedekind–MacNeille completion, a complete lattice that embeds in every complete lattice containing the order. For the rational numbers, the completion is the real numbers with −∞ and +∞ added.

**How the definition helps.** Taking lower bounds of upper bounds is a closure operation, so its fixed sets form a complete lattice, and principal lower sets embed the order. In a complete lattice containing the order, send each cut to its join, whose upper bounds in the original order recover the cut (our own proof). For ℚ, proper nonempty cuts give the real numbers, and ∅ and ℚ give −∞ and +∞.

**Wikipedia:** [Dedekind–MacNeille completion](https://en.wikipedia.org/wiki/Dedekind%E2%80%93MacNeille_completion). It says: “If the requirement that both sets be nonempty is removed, the construction also includes the two additional elements -∞ and +∞, yielding the extended real number line.”

**Sources:**

- [MacNeille, H. M. (1937). Partially ordered sets. Transactions of the American Mathematical Society 42, 416–460.](https://doi.org/10.1090/S0002-9947-1937-1501929-X)

### Equations make lattices a variety and give free lattices

**Remember:** A lattice is a set with associative, commutative, idempotent operations ∧ and ∨ satisfying absorption: a ∧ (a ∨ b) = a = a ∨ (a ∧ b).

*True by definition.* MSC 06B25 (Free lattices, projective lattices, word problems), 08B20. arXiv math.RA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A lattice is a set with two operations, meet ∧ and join ∨, that are associative, commutative and idempotent. They also satisfy the absorption laws a ∧ (a ∨ b) = a = a ∨ (a ∧ b).

**Problem.** For every nonempty set X there is a free lattice on X. Every assignment of its generators to a lattice extends uniquely to a map that preserves meet and join.

**How the definition helps.** These equations make lattices a variety, a class of algebras defined by equations. Every variety has free algebras, built from expressions modulo its equations. The order comes back as a ≤ b exactly when a ∧ b = a (our own check).

**Wikipedia:** [Free lattice](https://en.wikipedia.org/wiki/Free_lattice). It says: “the category of all lattices constitute a variety, and thus there exist (by general principles of universal algebra) free objects”

**Sources:**

- [P. M. Whitman, Free lattices, Annals of Mathematics 42 (1941)](https://doi.org/10.2307/1969001)

### An adjoint makes continuous lattices meet-continuous

**Remember:** An ideal is a nonempty directed lower set, and a complete lattice is continuous when ideal joins have a left adjoint t with t(a) ⊆ I exactly when a ≤ ⋁I.

*True by definition.* MSC 06B35 (Continuous lattices and posets, applications). arXiv math.RA, cs.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** An ideal of a complete lattice is a nonempty directed lower set. The lattice is continuous if the map that sends each ideal to its join has a left adjoint t, meaning t(a) ⊆ I exactly when a ≤ ⋁I.

**Problem.** In a continuous complete lattice, meeting with a fixed element preserves directed joins. Thus x ∧ ⋁D = ⋁{x ∧ d : d ∈ D} for each directed set D.

**How the definition helps.** A map with a left adjoint preserves meets, and the meet of two ideals is their intersection. So the join map sends the intersection of two ideals to the meet of their joins. The ideal below x meets the ideal generated by D in the elements below some x ∧ d (our own proof). The join of this intersection is therefore both x ∧ ⋁D and ⋁{x ∧ d : d ∈ D}.

**nLab:** [continuous poset](https://ncatlab.org/nlab/show/continuous+poset). It says: “A poset P with directed joins is continuous if and only if ⋁: Idl(P) → P has its own left adjoint, which must be ⇓.”

**Paper or page:** [Continuous Lattice is Meet-Continuous](https://proofwiki.org/wiki/Continuous_Lattice_is_Meet-Continuous). It says: “Then L is meet-continuous.”

**Sources:**

- [Rudolf-E. Hoffmann, Continuous posets and adjoint sequences, Semigroup Forum (1979)](https://doi.org/10.1007/BF02574184)

### Defining continuity by a left adjoint makes way-below respect directed joins

**Remember:** Element b is way below a if any directed set joining above a has a member above b, forming the left adjoint to ideal joins in a continuous poset.

*True by definition. Confidence: medium.* MSC 06B35 (Continuous lattices and posets, applications), 68Q55. arXiv math.CT, cs.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** In a poset with directed joins, b is way below a if every directed set with join above a has a member above b. The poset is continuous if the join map on ideals, the nonempty directed lower sets, has a left adjoint t: t(a) ⊆ I exactly when a ≤ ⋁I. Then t(a) is the set of elements way below a.

**Problem.** In a continuous poset, b is way below the join of a directed set D exactly when b is way below some member of D.

**How the definition helps.** A left adjoint preserves joins, and a directed join of ideals is their union. So the way-below set of ⋁D is the union of the way-below sets of the members of D. Reading membership in that union gives the claim (our own).

**nLab:** [continuous poset](https://ncatlab.org/nlab/show/continuous+poset). It says: “A poset P with directed joins is continuous if and only if ⋁: Idl(P) → P has its own left adjoint, which must be ⇓.”

**Sources:** none listed.

### Directed joins turn separate Scott continuity into joint continuity

**Remember:** A Scott-continuous map between directed-complete partial orders preserves order and joins of directed sets, nonempty sets with pairwise upper bounds.

*True by definition.* MSC 06B35 (Continuous lattices and posets, applications), 68Q55. arXiv cs.LO, math.LO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A directed set is a nonempty set that contains an upper bound of any two of its members. A partial order is directed-complete if every directed set has a join. A map between directed-complete partial orders is Scott continuous if it preserves order and joins of directed sets.

**Problem.** A map from a product of two directed-complete partial orders to another is Scott continuous exactly when it is Scott continuous in each variable separately.

**How the definition helps.** For a directed set S in the product, separate continuity turns f at the join of S into a double join over the two coordinate projections of S (our own proof). Any coordinates d and e of members of S lie below one member (d′, e′) of S, so this double join equals the join of f over S. Conversely, fixing one coordinate preserves directed joins.

**Paper or page:** [Domain theory in univalent foundations I: Directed complete posets and Scott's D∞](https://arxiv.org/abs/2407.06952v3). It says: “A map f: D₁ × D₂ → E is Scott continuous if and only if the maps f(x,−): D₂ → E and f(−,y): D₁ → E are Scott continuous for every x: D₁ and y: D₂.”

**Sources:**

- [Tom de Jong, Domain theory in univalent foundations I: Directed complete posets and Scott's D∞](https://arxiv.org/abs/2407.06952v3)

### Directed lower sets give the free directed-complete order

**Remember:** An ideal is a nonempty lower set containing pairwise upper bounds, elements at or below x form a principal ideal, and Scott-continuous maps preserve order and directed joins.

*True by definition.* MSC 06B35 (Continuous lattices and posets, applications), 06A06. arXiv cs.LO, math.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** An ideal of a poset is a nonempty lower set in which any two members have an upper bound inside the set. The principal ideal of x is the set of elements at or below x. A Scott-continuous map between directed-complete orders, where every directed set has a join, preserves order and joins of directed sets.

**Problem.** Order the ideals of a poset S by inclusion, and identify each x with its principal ideal. Every order-preserving map f from S into a directed-complete order extends uniquely to a Scott-continuous map on the ideals.

**How the definition helps.** Each ideal is the directed union of the principal ideals of its members, so a Scott-continuous extension must send it to the join of f over the ideal. This join exists because f preserves order, so the image of an ideal is directed. The formula agrees with f on principal ideals and preserves directed unions (our own proof).

**Paper or page:** [Predicative theories of continuous lattices](https://arxiv.org/abs/2006.05642v4). It says: “for any monotone function f: S → D to a dcpo D, there exists a unique Scott continuous function f̄: Idl(S) → D such that f̄ ∘ i<sub>S</sub> = f.”

**Sources:**

- [Tatsuji Kawai, Predicative theories of continuous lattices](https://arxiv.org/abs/2006.05642v4)

### In the Scott topology, continuous maps are exactly those preserving directed joins

**Remember:** A subset of a preorder is Scott-open if it is upward closed and meets any directed set, nonempty with internal pairwise upper bounds, whose join lies in it.

*True by definition. Confidence: medium.* MSC 06B35 (Continuous lattices and posets, applications), 54H12, 18B35. arXiv math.GN, cs.LO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A subset of a preorder is Scott-open if it is upward closed and cannot be reached only in the limit. So any directed set whose join exists and lies in it already has a member in it. A directed set is nonempty and holds an upper bound of each pair of members.

**Problem.** Between preorders with their Scott topologies, continuous maps are exactly the monotone maps preserving every existing directed join. The Scott topology on the ordered truth values gives the Sierpiński space.

**How the definition helps.** If f preserves order and directed joins, a preimage of a Scott-open set is upward closed and catches every directed set whose join it holds, so it is Scott-open. Conversely, complements of principal lower sets are Scott-open, and continuity then forces f to be monotone and to keep directed joins (our own proof). On the truth values 0 &lt; 1, the open sets are ∅, {1} and both, which is the Sierpiński space.

**nLab:** [Scott topology](https://ncatlab.org/nlab/show/Scott+topology). It says: “This in fact ensures that, in general, the continuous functions between preorders with Scott topologies are precisely those (necessarily monotonic) functions between them which preserve directed joins (called Scott-continuous).”

**Sources:**

- [Dana Scott, Continuous lattices, in: Toposes, Algebraic Geometry and Logic, Lecture Notes in Mathematics 274, Springer (1972) 97–136](https://doi.org/10.1007/BFb0073967)

### Scott continuity makes the least fixed point a limit of iterates

**Remember:** A Scott-continuous map preserves order and joins of directed sets in a directed-complete partial order, where all directed sets have suprema.

*True by definition.* MSC 06B35 (Continuous lattices and posets, applications), 47H10. arXiv cs.LO, math.LO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A directed set is nonempty and holds an upper bound of any two members. In a directed-complete partial order, every directed set has a least upper bound. A map f is Scott-continuous if it preserves order and least upper bounds of directed sets.

**Problem.** Every Scott-continuous self-map f of a directed-complete partial order with least element ⊥ has a least fixed point. It is the least upper bound of the iterates starting at ⊥.

**How the definition helps.** The iterates ⊥ ≤ f(⊥) ≤ f(f(⊥)) ≤ ⋯ form a chain with least upper bound m. Continuity sends m to the least upper bound of the later iterates, which is m. Any fixed point lies above ⊥ and so above every iterate, hence above m. A map that is only monotone can need transfinitely many steps (our own).

**Wikipedia:** [Kleene fixed-point theorem](https://en.wikipedia.org/wiki/Kleene_fixed-point_theorem). It says: “Then f has a least fixed point, which is the supremum of the ascending Kleene chain of f.”

**Sources:** none listed.

### Scott domains give a space isomorphic to its own function space

**Remember:** The function space \[D → D\] of a complete lattice is the pointwise-ordered set of Scott-continuous self-maps, those preserving order and directed suprema.

*Makes the theorem clean to state or prove.* MSC 06B35 (Continuous lattices and posets, applications), 03B40, 18C50. arXiv cs.LO, math.LO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A map between complete lattices is Scott-continuous if it preserves order and suprema of directed sets. The function space \[D → D\] of a complete lattice D is the set of Scott-continuous maps from D to itself, ordered pointwise.

**Problem.** There is a complete lattice D∞ with more than one point that is isomorphic to its function space \[D∞ → D∞\]. So D∞ is a model of the untyped lambda calculus in which not all terms are equal.

**How the definition helps.** Counting only Scott-continuous maps removes Cantor’s obstruction: all maps from a set of two or more points to itself form a strictly larger set (our own). Scott’s inverse-limit construction then gives a complete lattice D∞ with more than one point that is isomorphic to \[D∞ → D∞\]. The isomorphism interprets application and abstraction, so D∞ is a model of the untyped lambda calculus (our own explanation).

**nLab:** [domain theory](https://ncatlab.org/nlab/show/domain+theory). It says: “In 1969, Dana Scott solved this problem topologically: the terms were interpreted as continuous functions on a suitable space D isomorphic to its own function space. This D is called a domain.”

**Sources:**

- [D. S. Scott, Data types as lattices, SIAM J. Comput. 5 (1976) 522–587](https://doi.org/10.1137/0205037)

### The adjoint definition makes continuous lattices retracts of ideal lattices

**Remember:** A complete lattice is continuous when the join map s on ideals, nonempty directed lower sets, has a left adjoint t: t(a) ⊆ I exactly when a ≤ s(I).

*True by definition.* MSC 06B35 (Continuous lattices and posets, applications), 06B23. arXiv math.RA, cs.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** An ideal of a complete lattice is a nonempty directed lower set, and s sends each ideal to its join. The lattice is continuous if s has a left adjoint t, meaning t(a) ⊆ I exactly when a ≤ s(I).

**Problem.** Every continuous complete lattice L is a retract of its lattice of ideals, which is an algebraic lattice. This means there are join-preserving maps t and s in opposite directions with s(t(a)) = a for every a in L.

**How the definition helps.** Both maps preserve joins, because t is a left adjoint and s is left adjoint to the map a ↦ ↓a, the ideal of elements at or below a. The rule gives t(a) ⊆ ↓a and a ≤ s(t(a)), so s(t(a)) = a (our own check). The lattice of ideals is algebraic, because each ideal is the directed union of the principal ideals ↓a inside it. Each ↓a is compact: if it lies in a directed union of ideals, it lies in one of them (our own argument).

**nLab:** [continuous poset](https://ncatlab.org/nlab/show/continuous+poset). It says: “A poset P with directed joins is continuous if and only if ⋁: Idl(P) → P has its own left adjoint, which must be ⇓.”

**Paper or page:** [Predicative theories of continuous lattices](https://arxiv.org/abs/2006.05642v4). It says: “Every continuous lattice is a suplattice retract of an algebraic lattice.”

**Sources:**

- [Tatsuji Kawai, Predicative theories of continuous lattices](https://arxiv.org/abs/2006.05642v4)
- [Rudolf-E. Hoffmann, Continuous posets and adjoint sequences, Semigroup Forum (1979)](https://doi.org/10.1007/BF02574184)

### The compact ideals are principal

**Remember:** An ideal is a nonempty downward-closed set closed under binary joins, and it is compact if lying in any directed union of ideals puts it in one of them.

*True by definition.* MSC 06B35 (Continuous lattices and posets, applications). arXiv math.CT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** In a join semilattice with a least element, an ideal is a nonempty downward closed set closed under binary joins. An ideal is compact if, whenever it lies in a directed union of ideals, it lies in one of them.

**Problem.** The compact ideals are exactly the principal ideals, the sets of elements below one generator. So every ideal is a join of compact ideals in the complete lattice of ideals.

**How the definition helps.** A directed union that contains a principal ideal has its generator in one member, and that member then contains the whole principal ideal (our own proof). Conversely, every ideal is the directed union of its principal ideals, so a compact ideal lies in one of them and equals it.

**nLab:** [algebraic lattice](https://ncatlab.org/nlab/show/algebraic+lattice). It says: “An algebraic lattice is a lattice which is a complete lattice; such that every element is a join of compact elements.”

**Paper or page:** [Ideals form Algebraic Lattice](https://proofwiki.org/wiki/Ideals_form_Algebraic_Lattice). It says: “Then I is an algebraic lattice.”

**Sources:** none listed.

### Modularity excludes Dilworth’s counterexamples

**Remember:** A lattice is modular when a ≤ b implies (a ∨ z) ∧ b = a ∨ (z ∧ b), while a complement of x meets x at the bottom and joins x at the top.

*True by definition.* MSC 06C05 (Modular lattices, Desarguesian lattices), 01A60. arXiv math.CO, math.HO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A lattice is modular if (a ∨ z) ∧ b = a ∨ (z ∧ b) whenever a ≤ b. A complement of x is an element that meets x at the bottom element and joins x at the top element.

**Problem.** Every bounded modular lattice with exactly one complement for each element is distributive.

**How the definition helps.** A modular lattice that is not distributive contains a diamond, three elements that pairwise meet in one element u and pairwise join in one element v (our own proof). Let s be a complement of u and put k = v ∧ s. By modularity, meeting with s maps the diamond one-to-one into the interval \[0, k\], so some p has two complements q and r inside \[0, k\]. For a complement t of k, the elements q ∨ t and r ∨ t are distinct complements of p, since modularity gives (q ∨ t) ∧ k = q.

**Paper or page:** [On complemented, uniquely complemented and uniquely complemented nondistributive lattices (a historical and epistemological note about a mathematical mystery)](https://arxiv.org/abs/2308.04506). It says: “Every uniquely complemented modular lattice is distributive.”

**Sources:**

- [R. P. Dilworth, Lattices with Unique Complements (1945)](https://doi.org/10.1090/S0002-9947-1945-0012263-6)

### Orthomodularity excludes zero gaps

**Remember:** A bounded lattice with an order-reversing map x ↦ x′ satisfying x″ = x and x ∧ x′ = 0 is orthomodular when a ≤ b gives b = a ∨ (b ∧ a′).

*True by definition.* MSC 06C15 (Complemented lattices, orthocomplemented lattices and posets). arXiv math.LO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An ortholattice is a bounded lattice with an order-reversing map x ↦ x′ such that x″ = x and x ∧ x′ = 0. It is orthomodular if every b above a splits as b = a ∨ (b ∧ a′), a plus the part of b orthogonal to a.

**Problem.** In an orthomodular lattice, if a ≤ b and b ∧ a′ = 0, then a = b.

**How the definition helps.** When b ∧ a′ = 0, the split reads b = a ∨ 0 = a (our own calculation).

**Paper or page:** [Topological duality for orthomodular lattices](https://arxiv.org/abs/2208.07430v2). It says: “if a ≤ b and −a · b = 0, then a = b.”

**Sources:**

- [Topological duality for orthomodular lattices](https://arxiv.org/abs/2208.07430v2)

### Orthomodularity keeps the part of the modular law Hilbert subspaces satisfy

**Remember:** An orthocomplemented lattice has an order-reversing complement map a ↦ a⊥ with a⊥⊥ = a, and is orthomodular when a ≤ c gives c = a ∨ (a⊥ ∧ c).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 06C15 (Complemented lattices, orthocomplemented lattices and posets), 03G12. arXiv math.LO, quant-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An orthocomplemented lattice has an order-reversing map a ↦ a⊥ with a⊥⊥ = a that sends each element to a complement. It is orthomodular if a ≤ c implies c = a ∨ (a⊥ ∧ c), the modular law with b = a⊥. So the larger element splits into the smaller one and its orthogonal part.

**Problem.** The closed subspaces of a Hilbert space, with orthogonal complement, form an orthomodular lattice. In dimension at least 2 this lattice is not distributive, so it is not a Boolean algebra.

**How the definition helps.** For closed subspaces A ⊆ C, each vector of C is its projection onto A plus a vector of C orthogonal to A, which is the orthomodular split (our own argument). In a plane, three distinct lines break distributivity, since two of them span the plane while each meets the third only in zero (our own example).

**Wikipedia:** [Complemented lattice](https://en.wikipedia.org/wiki/Complemented_lattice). It says: “A natural further weakening of this condition for orthocomplemented lattices, necessary for applications in quantum logic, is to require it only in the special case b = a⊥.”

**Sources:**

- [Birkhoff, G.; von Neumann, J. (1936). The logic of quantum mechanics. Annals of Mathematics 37, 823–843.](https://doi.org/10.2307/1968621)

### Upward sets give complete distributivity

**Remember:** A prime filter is a proper filter containing a or b when it contains a ∨ b, and the canonical extension is all upward-closed sets of prime filters under union and intersection.

*True by definition.* MSC 06D10 (Complete distributivity), 06D50. arXiv math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A prime filter of a bounded distributive lattice is a proper filter that contains a or b whenever it contains a ∨ b. The canonical extension of the lattice is the lattice of all upward closed sets of prime filters, where prime filters are ordered by inclusion. Its joins and meets are plain unions and intersections.

**Problem.** The canonical extension of a bounded distributive lattice is completely distributive. This means that an intersection of unions equals the union of the intersections obtained by choosing one set from each family.

**How the definition helps.** Joins and meets are unions and intersections, so complete distributivity becomes a law about sets. A point in every union lies in one chosen set from each family, by the axiom of choice (our own argument). The representation theorem identifies this concrete lattice with the canonical extension.

**nLab:** [canonical extension](https://ncatlab.org/nlab/show/canonical+extension). It says: “The canonical extension Lᵟ of a distributive lattice L is a complete and completely distributive lattice.”

**Sources:** none listed.

### An order-reversing adjunction gives one De Morgan law

**Remember:** In a Heyting algebra, negation ¬x is the largest element meeting x at 0, satisfying b ≤ ¬x exactly when b ∧ x = 0.

*True by definition.* MSC 06D20 (Heyting algebras (lattice-theoretic aspects)), 03G10. arXiv math.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** In a Heyting algebra, the negation ¬x is the largest element whose meet with x is 0, so b ≤ ¬x exactly when b ∧ x = 0. This rule is symmetric: b ≤ ¬x exactly when x ≤ ¬b.

**Problem.** Heyting negation satisfies ¬(x ∨ y) = ¬x ∧ ¬y. The reverse pattern ¬(x ∧ y) = ¬x ∨ ¬y can fail.

**How the definition helps.** By the symmetric rule, b ≤ ¬(x ∨ y) exactly when x ∨ y ≤ ¬b, so exactly when b ≤ ¬x and b ≤ ¬y (our own proof). In the open sets of the real line, ¬U is the interior of the complement of U (our own counterexample). For the two open half-lines at 0, the negation of their intersection is ℝ, but the union of their negations misses 0.

**nLab:** [Heyting algebra](https://ncatlab.org/nlab/show/Heyting+algebra). It says: “−⇒a is self-adjoint: −⇒a: L → Lᵒᵖ is left adjoint to −⇒a: Lᵒᵖ → L.”

**Sources:** none listed.

### Back conditions preserve Heyting implication

**Remember:** For upward-closed sets U, V, x lies in U → V when every u ≥ x in U is in V, and monotone f has the back condition if every point ≥ f(x) is f(z) for some z ≥ x.

*True by definition. Confidence: medium.* MSC 06D20 (Heyting algebras (lattice-theoretic aspects)). arXiv math.LO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For upward closed sets U and V of a poset, a point x lies in the implication U → V if every member of U above x lies in V. A monotone map f has the back condition if every point above f(x) is f(z) for some z ≥ x.

**Problem.** For order-preserving maps, inverse image preserves this implication exactly when the map satisfies the back condition.

**How the definition helps.** Implication at x looks only at points above x, and the back condition makes those points map onto the points above f(x), so both tests agree. Conversely, if y ≥ f(x) has no lift above x, take U the points ≥ y and V the points &gt; y. Then f(x) is not in U → V, but x is in f⁻¹(U) → f⁻¹(V) (our own proof).

**Paper or page:** [Etale algebras over finite Heyting algebras](https://arxiv.org/abs/2410.23442v1). It says: “f satisfies the ‘back’ condition of a p-morpism if and only if ↑f(x) ⊆ f∗(↑x).”

**Sources:**

- [Etale algebras over finite Heyting algebras](https://arxiv.org/abs/2410.23442v1)

### Defining implication by adjunction forces distributivity

**Remember:** A Heyting algebra is a bounded lattice with an implication ⇒ satisfying x ∧ y ≤ z exactly when y ≤ x ⇒ z.

*True by definition.* MSC 06D20 (Heyting algebras (lattice-theoretic aspects)), 03G10. arXiv math.LO, math.RA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A Heyting algebra is a bounded lattice with an implication ⇒ such that x ∧ y ≤ z exactly when y ≤ x ⇒ z.

**Problem.** Every Heyting algebra is distributive. In particular, x ∧ (y ∨ z) = (x ∧ y) ∨ (x ∧ z).

**How the definition helps.** By the rule, x ∧ (y ∨ z) ≤ w exactly when y ≤ x ⇒ w and z ≤ x ⇒ w. By the rule again, this holds exactly when (x ∧ y) ∨ (x ∧ z) ≤ w (our own proof). The two sides have the same upper bounds, so they are equal. In adjoint language, meeting with x has the right adjoint x ⇒ −, so it preserves joins.

**nLab:** [Heyting algebra](https://ncatlab.org/nlab/show/Heyting+algebra). It says: “the distributivity law x ∧ (y ∨ z) = (x ∧ y) ∨ (x ∧ z) says precisely that x ∧ − preserves binary joins, which it does because it has a right adjoint (namely x ⇒ −)”

**Sources:** none listed.

### Coherence excludes pointless frames: every coherent frame has enough points

**Remember:** A frame distributes finite meets over all joins; it is coherent when compact elements, bounded by finite subjoins, close under finite meets and join to every element.

*Rules out counterexamples.* MSC 06D22 (Frames, locales), 18F70. arXiv math.CT, math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A frame is a lattice in which every family has a join and finite meets distribute over arbitrary joins: a ∧ ⋁bᵢ = ⋁(a ∧ bᵢ). An element c is compact if c ≤ ⋁bᵢ implies that c lies below the join of finitely many of the bᵢ. A frame is coherent if every element is a join of compact elements and the compact elements are closed under finite meets, including the empty meet ⊤ (Recollection 2.21). A point of a frame F is a map F → {0, 1} that keeps finite meets and all joins.

**Problem.** Every coherent frame F is spatial: it is isomorphic to the frame of open sets of its space of points, where a corresponds to the set of points p with p(a) = 1. The space of points is spectral: quasi-compact and sober (every irreducible closed set has a unique generic point), with a basis of quasi-compact open sets closed under finite intersections.

**How the definition helps.** The compact elements form a distributive lattice, and coherence reduces the problem to them. To separate a ≰ b by a point, first pick a compact c ≤ a with c ≰ b. The prime ideal theorem (a filter and an ideal that do not meet are separated by a prime filter; it uses Zorn's lemma) gives a prime filter P of compact elements that contains c and no compact element below b; a prime filter contains a join only if it contains one of its parts. Set p(x) = 1 when x lies above some element of P (our own). Then p keeps finite meets because compact elements are closed under meets, and keeps joins because a compact element below a join lies below a finite join of compact elements and P is prime (our own). Coherence is needed: the regular open sets of the real line (open sets equal to the interior of their closure) form a frame with no points, since a point would choose nested dyadic intervals shrinking to a real number t, yet the join of all intervals that miss t is the whole line (our own).

**Wikipedia:** [Spectral space](https://en.wikipedia.org/wiki/Spectral_space). It says: “X is a T₀ space whose locale of open sets is coherent (and every coherent locale comes from a unique spectral space in this way).”

**Sources:**

- [M. Dickmann, N. Schwartz and M. Tressl, Spectral Spaces, New Mathematical Monographs 35, Cambridge University Press, 2019](https://doi.org/10.1017/9781316543870)
- [K. Aoki, T. Barthel, A. Chedalavada, T. Schlank, G. Stevenson, Higher Zariski Geometry, arXiv:2508.11621 (2025)](https://arxiv.org/abs/2508.11621)

### Completely prime filters make every frame spectrum sober

**Remember:** A frame spectrum has opens Uₐ of completely prime filters containing a, where such filters are upper sets with 1, binary meets, and a term of any join they contain.

*True by definition.* MSC 06D22 (Frames, locales), 54D10. arXiv math.GN. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The spectrum of a frame, a complete lattice whose finite meets distribute over arbitrary joins, has as points its completely prime filters. These are upper sets containing 1, closed under binary meets, that contain some term of each join they contain. The open sets are the sets Uₐ of points containing a, for each a.

**Problem.** The spectrum of any frame is sober. This means every nonempty closed set that cannot be written as the union of two proper closed subsets is the closure of exactly one point.

**How the definition helps.** For an irreducible closed set C, the elements a with Uₐ meeting C form a completely prime filter, which is a point (our own proof). Irreducibility gives closure under binary meets, and the fact that U of a join is the union of the Uₐ gives complete primeness. This point meets the same opens as C, so its closure is C, and distinct filters have distinct closures.

**nLab:** [sober topological space](https://ncatlab.org/nlab/show/sober+topological+space). It says: “every irreducible closed set (non-empty closed set that is not the union of any two proper closed subsets) is the closure of a unique point.”

**Paper or page:** [Spectrum of Locale as Completely Prime Filters is Sober Space](https://proofwiki.org/wiki/Spectrum_of_Locale_as_Completely_Prime_Filters_is_Sober_Space). It says: “Then: Sp(L) is a sober space.”

**Sources:** none listed.

### Distributivity is exactly what makes the ideals of a lattice form a frame

**Remember:** An ideal of a distributive lattice, where ∧ distributes over ∨, is a subset containing ⊥, downward closures, and binary joins, forming Idl(L) under inclusion.

*Rules out counterexamples.* MSC 06D22 (Frames, locales), 06B10, 06D05. arXiv math.CT, math.GN. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A lattice is a partially ordered set with a least element ⊥, a greatest element ⊤, and, for any two elements, a join a ∨ b (least upper bound) and a meet a ∧ b (greatest lower bound). It is distributive if a ∧ (b ∨ c) = (a ∧ b) ∨ (a ∧ c) always holds. An ideal of a lattice L is a subset that contains ⊥, contains every element below one of its members, and contains a ∨ b whenever it contains a and b (Definition 4.6). The ideals, ordered by inclusion, form Idl(L).

**Problem.** Idl(L) is a frame, a lattice in which every family has a join and a ∧ ⋁bᵢ = ⋁(a ∧ bᵢ), exactly when L is distributive. The five-element diamond M₃ (a bottom, a top and three incomparable elements between them) is not distributive. Every ideal of M₃ is principal, that is, all elements below one element, so Idl(M₃) ≅ M₃ is not a frame.

**How the definition helps.** The meet of two ideals is their intersection. The join of ideals J and J′ is the set of elements below some j ∨ j′ with j in J and j′ in J′ (our own). Let x lie in an ideal I and below j ∨ j′. Then x = (x ∧ j) ∨ (x ∧ j′) by distributivity, and x ∧ j and x ∧ j′ lie in I ∩ J and I ∩ J′, so x lies in (I ∩ J) ∨ (I ∩ J′) (our own). A join of any family of ideals is the directed union of the joins of its finite subfamilies, and meeting with I commutes with directed unions, as the quote requires. Conversely, a ↦ ↓a, the set of elements below a, preserves ∧ and ∨, so a failure of distributivity in L shows up in Idl(L) (our own). The only work is the join of two ideals.

**Wikipedia:** [Complete Heyting algebra](https://en.wikipedia.org/wiki/Complete_Heyting_algebra). It says: “P is a distributive lattice, i.e., for all x, y and z in P, we have x ∧ (y ∨ z) = (x ∧ y) ∨ (x ∧ z) and the meet operations (x∧·) are Scott continuous (i.e., preserve the suprema of directed sets) for all x in P.”

**Sources:**

- [K. Aoki, T. Barthel, A. Chedalavada, T. Schlank, G. Stevenson, Higher Zariski Geometry, arXiv:2508.11621 (2025)](https://arxiv.org/abs/2508.11621)

### Double negation gives the smallest dense sublocale

**Remember:** A nucleus on a locale's opens is an order-preserving, binary-meet-preserving map with a ≤ j(a) = j(j(a)), fixing a sublocale that is dense when j(0) = 0.

*True by definition.* MSC 06D22 (Frames, locales). arXiv math.CT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A locale is a generalized space given only by its lattice of opens. A nucleus is an order-preserving map j on the opens with a ≤ j(a) = j(j(a)) that preserves binary meets. Its fixed opens form a sublocale, which is dense when j(0) = 0, and a larger j gives a smaller sublocale.

**Problem.** The double negation sublocale, given by the nucleus a ↦ ¬¬a, is contained in every dense sublocale, and its opens form a Boolean algebra. Here ¬a is the largest open disjoint from a.

**How the definition helps.** A dense nucleus j has j(a) ∧ ¬a ≤ j(a) ∧ j(¬a) = j(0) = 0, so j(a) ≤ ¬¬a (our own proof). So ¬¬ is the largest dense nucleus, and its sublocale lies inside every dense sublocale. The Booleanization theorem shows that ¬¬ is a dense nucleus whose fixed opens form a Boolean algebra.

**nLab:** [double negation](https://ncatlab.org/nlab/show/double+negation). It says: “it is the smallest dense sublocale of L, the intersection of all dense sublocales.”

**Sources:** none listed.

### Nuclei give quotient frames through fixed points

**Remember:** A nucleus on a frame, a complete lattice where finite meets distribute over arbitrary joins, preserves binary meets and satisfies a ≤ j(a) = j(j(a)).

*True by definition.* MSC 06D22 (Frames, locales), 18F70. arXiv math.GN, math.CT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A frame is a complete lattice whose finite meets distribute over arbitrary joins. A nucleus on a frame is a map j that preserves binary meets and satisfies a ≤ j(a) = j(j(a)).

**Problem.** The fixed points of a nucleus form a frame in the inherited order. The map j onto these fixed points preserves finite meets and arbitrary joins.

**How the definition helps.** The axioms make j(a) the least fixed point above a, so the join of a family among the fixed points is j of its join in the frame (our own argument). So j preserves joins into the fixed points. It preserves binary meets by definition and the top by a ≤ j(a). Since j is onto, the frame law passes to its image.

**nLab:** [nucleus](https://ncatlab.org/nlab/show/nucleus). It says: “Note that, by property (3) above, we may interpret j as a function j<sup>\*</sup>: L → L/j, which is a surjective frame homomorphism.”

**Sources:** none listed.

### The frame law produces Heyting implication

**Remember:** A frame is a complete lattice where meets distribute over arbitrary joins: x ∧ ⋁S = ⋁{x ∧ s : s ∈ S} for every element x and subset S.

*True by definition.* MSC 06D22 (Frames, locales), 18F70. arXiv math.GN, math.CT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A frame is a complete lattice in which meeting with x distributes over every join. That is, x ∧ ⋁S = ⋁{x ∧ s : s ∈ S} for every x and every subset S.

**Problem.** Every frame is a complete Heyting algebra. This means that for each x and z, there is a largest y such that x ∧ y ≤ z.

**How the definition helps.** Let y₀ be the join of all y with x ∧ y ≤ z. The frame law makes x ∧ y₀ a join of elements below z, so y₀ is itself the largest such y (our own construction).

**nLab:** [frame](https://ncatlab.org/nlab/show/frame). It says: “A frame is automatically a Heyting algebra.”

**Sources:** none listed.

### Two-valued frame maps make completely prime filters pull back

**Remember:** A frame map preserves finite meets and arbitrary joins, and a completely prime filter is the set sent to 1 by a frame map to {0, 1}.

*True by definition.* MSC 06D22 (Frames, locales), 18F70. arXiv math.GN. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A frame map is a map between frames, complete lattices where meets distribute over all joins, that preserves finite meets and arbitrary joins. A completely prime filter of a frame is the set of elements sent to 1 by a frame map to {0, 1}. Equivalently, it is an upper set containing 1, closed under binary meets, that contains some term of each join it contains.

**Problem.** The preimage φ⁻¹(F) of a completely prime filter F under a frame map φ is a completely prime filter.

**How the definition helps.** If F is the set sent to 1 by the frame map h, then φ⁻¹(F) is the set sent to 1 by h∘φ, which is again a frame map. The work lies in proving that the two descriptions of a completely prime filter agree (our own comparison).

**Paper or page:** [Inverse Image Mapping of Frame Homomorphism Preserves Completely Prime Filter](https://proofwiki.org/wiki/Inverse_Image_Mapping_of_Frame_Homomorphism_Preserves_Completely_Prime_Filter), [Canonical Bijection from Completely Prime Filters to Frame Homomorphisms](https://proofwiki.org/wiki/Canonical_Bijection_from_Completely_Prime_Filters_to_Frame_Homomorphisms). It says: “Then: φ←(F) is a completely prime filter of L₁”

**Sources:** none listed.

### Clopen inverse images detect surjectivity

**Remember:** A Priestley space is a compact poset where whenever x is not below y, a clopen up-set—closed, open, and upward closed—contains x and misses y.

*Rules out counterexamples.* MSC 06D50 (Lattices and duality). arXiv math.LO. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Priestley space is a compact space with a partial order that satisfies a separation condition. Whenever x is not below y, some clopen up-set contains x and misses y. A clopen up-set is both closed and open and contains everything above each of its members.

**Problem.** A continuous order-preserving map between Priestley spaces is onto exactly when inverse image is injective on the clopen up-sets.

**How the definition helps.** If p is not in the image, compactness gives a clopen up-set U and down-set D whose intersection contains p and misses the image (our own proof). Then U and U ∖ D differ at p but have equal inverse images, while an onto map never merges two sets. Without compactness, an infinite discrete space embeds densely in its one-point compactification, both ordered by equality (our own example).

**Paper or page:** [On a Generalization of Heyting Algebras II](https://arxiv.org/abs/2409.10642v1). It says: “f is surjective iff f⁻¹∶ CU(Y, ≤ᵧ) → CU(X, ≤ₓ) is one-to-one”

**Sources:**

- [On a Generalization of Heyting Algebras II](https://arxiv.org/abs/2409.10642v1)

### Defining the Hochster dual by the opposite lattice makes it an involution that reverses specialization

**Remember:** For a sober quasi-compact spectral space X, the Hochster dual X<sup>∨</sup> keeps the points and uses complements of quasi-compact opens as a basis, matching the opposite lattice Lᵒᵖ.

*True by definition.* MSC 06D50 (Lattices and duality), 54H10, 18F70. arXiv math.GN, math.AC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A spectral space is a quasi-compact space (every open cover has a finite subcover) that is sober (every nonempty closed set that is not the union of two smaller closed sets is the closure of exactly one point) and whose quasi-compact open sets form a basis closed under finite intersections. Let X be one, and let L be its lattice of quasi-compact open sets. The Hochster dual X<sup>∨</sup> has the same points as X, and the complements of the quasi-compact open sets of X form a basis of its open sets. In lattice terms, X<sup>∨</sup> is the space of the opposite lattice Lᵒᵖ, which has the same elements with the order reversed (Recollection 4.8).

**Problem.** X<sup>∨</sup> is a spectral space, its quasi-compact open sets are exactly the complements of the quasi-compact open sets of X, and the dual of X<sup>∨</sup> is X. A point x lies in the closure of y in X<sup>∨</sup> exactly when y lies in the closure of x in X. For the spectrum of a discrete valuation ring, with generic point η and closed point s, the dual has s open and η closed.

**How the definition helps.** Defining the dual through Lᵒᵖ reduces everything to lattices. Reversing the order twice gives L back, so the dual of the dual is X by definition (our own). A prime filter of Lᵒᵖ is a prime ideal of L, the complement of a prime filter of L, so the two spaces have the same points (our own). With the points of X as the prime filters F of L, the open set of a ∈ L is {F : a ∈ F} in X and {F : a ∉ F} in X<sup>∨</sup>, as the quote shows. So x lies in the closure of y in X when the prime filter of x lies inside that of y, and in X<sup>∨</sup> when the reverse holds (our own). With the topological definition one must prove directly that X<sup>∨</sup> is sober and spectral; here the work is Stone's theorem that the quasi-compact open sets of the space of a lattice are exactly its basic open sets.

**Wikipedia:** [Duality theory for distributive lattices](https://en.wikipedia.org/wiki/Duality_theory_for_distributive_lattices). It says: “Similarly, if φ₋(a) = {x∈ X : a ∉ x} and τ₋ denotes the topology generated by {φ₋(a) : a∈ L}, then (X,τ₋) is also a spectral space.”

**Sources:**

- [M. Hochster, Prime ideal structure in commutative rings, Trans. Amer. Math. Soc. 142 (1969)](https://doi.org/10.1090/s0002-9947-1969-0251026-x)
- [K. Aoki, T. Barthel, A. Chedalavada, T. Schlank, G. Stevenson, Higher Zariski Geometry, arXiv:2508.11621 (2025)](https://arxiv.org/abs/2508.11621)

### Points as two-valued lattice maps make Stone's map a lattice map onto the compact open sets

**Remember:** The spectrum Spec(L) of a distributive lattice is its prime filters—1-preimages of lattice maps L → {0, 1}—with basic open sets U(a) = {F : a ∈ F}.

*True by definition.* MSC 06D50 (Lattices and duality), 06D05, 54H10. arXiv math.GN, math.CT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let L be a distributive lattice with least element 0 and greatest element 1. A prime filter of L is a subset F that contains 1 but not 0, contains every element above one of its members, contains a ∧ b when it contains a and b, and contains a or b when it contains a ∨ b. Equivalently, F is the set of elements that a lattice map L → {0, 1} sends to 1. The spectrum Spec(L) is the set of prime filters, with the sets U(a) = {F : a ∈ F} as a basis of open sets.

**Problem.** (Stone) The map a ↦ U(a) is an isomorphism of lattices from L onto the lattice of quasi-compact open subsets of Spec(L), and Spec(L) is a spectral space (quasi-compact and sober, with the quasi-compact open sets a basis closed under finite intersections). Quasi-compact means that every open cover has a finite subcover; sober means that every irreducible closed set is the closure of one point. For the three-element chain 0 &lt; m &lt; 1, Spec(L) is the Sierpiński space: two points, one of them open.

**How the definition helps.** A lattice map to {0, 1} keeps ∧ and ∨, so U(a ∧ b) = U(a) ∩ U(b), U(a ∨ b) = U(a) ∪ U(b), U(0) = ∅ and U(1) = Spec(L) directly from the definition (our own). The work is two uses of the prime ideal theorem (if a filter and an ideal do not meet, some prime filter contains the filter and misses the ideal; it uses Zorn's lemma) (our own). If a ≰ b, the elements above a and the elements below b do not meet, so some prime filter contains a and not b; hence a ↦ U(a) is one-to-one. If U(a) is covered by sets U(bᵢ), then a lies below a finite join of the bᵢ, since otherwise the theorem gives a prime filter that contains a and no bᵢ; hence each U(a) is quasi-compact, and the quasi-compact open sets are the finite unions of basic sets, which are basic again. Sobriety is a direct check (our own).

**Wikipedia:** [Duality theory for distributive lattices](https://en.wikipedia.org/wiki/Duality_theory_for_distributive_lattices). It says: “The map φ₊ is a lattice isomorphism from L onto the lattice of all compact open subsets of (X,τ₊).”

**Sources:**

- [M. H. Stone, Topological representations of distributive lattices and Brouwerian logics, Časopis pro pěstování matematiky a fysiky 67 (1938)](https://doi.org/10.21136/cpmf.1938.124080)

### The Priestley separation axiom gives a duality for distributive lattices

**Remember:** A Priestley space is a compact poset where whenever x is not below y, a clopen up-set, both closed and open and upward closed, contains x but not y.

*Makes the theorem clean to state or prove.* MSC 06D50 (Lattices and duality), 06D05, 06F30. arXiv math.CO, math.GN. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Priestley space is a compact space with a partial order that satisfies a separation condition. Whenever x is not below y, some clopen up-set contains x but not y. A clopen up-set is both closed and open and contains everything above each of its members.

**Problem.** The category of bounded distributive lattices is dually equivalent to the category of Priestley spaces with continuous order-preserving maps. This extends Stone duality between Boolean algebras and Stone spaces.

**How the definition helps.** The separation axiom lets the clopen up-sets detect the whole order and topology, so the lattice of clopen up-sets loses no information (our own explanation). Priestley’s theorem identifies each lattice with the clopen up-sets of its space of prime filters, ordered by inclusion. Maps correspond through inverse image.

**Wikipedia:** [Priestley space](https://en.wikipedia.org/wiki/Priestley_space). It says: “One of the main consequences of the duality theory for distributive lattices is that each of these categories is dually equivalent to the category of bounded distributive lattices.”

**Sources:**

- [Priestley, H. A. (1970). Representation of distributive lattices by means of ordered Stone spaces. Bulletin of the London Mathematical Society 2, 186–190.](https://doi.org/10.1112/blms/2.2.186)

### Boolean implication turns complete Boolean algebras into frames

**Remember:** In a Boolean algebra, a distributive lattice with complements ¬x, Boolean implication is defined by x ⇒ z = ¬x ∨ z.

*True by definition.* MSC 06E10 (Chain conditions, complete algebras), 06D22. arXiv math.LO, math.RA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Boolean algebra is a distributive lattice where each x has a complement ¬x. The Boolean implication is x ⇒ z = ¬x ∨ z.

**Problem.** In a complete Boolean algebra, x ∧ ⋁S = ⋁{x ∧ s : s ∈ S} for every x and every subset S.

**How the definition helps.** Boolean implication satisfies x ∧ y ≤ z exactly when y ≤ x ⇒ z, because distributivity splits y into y ∧ x and y ∧ ¬x (our own proof). So x ∧ ⋁S ≤ z exactly when every s in S has s ≤ x ⇒ z, so exactly when every x ∧ s ≤ z. Both sides of the law therefore have the same upper bounds (our own). In adjoint language, meeting with x has a right adjoint, so it preserves all joins.

**Paper or page:** [Boolean Lattice is Heyting Lattice](https://proofwiki.org/wiki/Boolean_Lattice_is_Heyting_Lattice), [Complete Boolean Lattice is a Frame](https://proofwiki.org/wiki/Complete_Boolean_Lattice_is_a_Frame). It says: “∀x, y ∈ B : x → y = ¬x ∨ y”

**Sources:** none listed.

### Regular opens complete clopen algebras

**Remember:** A regular open equals its closure's interior, a Stone space is compact Hausdorff with a clopen basis, and a Boolean completion is a complete extension joined from original elements.

*True by definition.* MSC 06E10 (Chain conditions, complete algebras). arXiv math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An open set is regular if it equals the interior of its closure. A Stone space is a compact Hausdorff space with a basis of clopen sets. A Boolean completion of a Boolean algebra is a complete Boolean algebra containing it, in which every element is a least upper bound of original elements.

**Problem.** The regular open algebra of a Stone space is the Boolean completion of its clopen algebra.

**How the definition helps.** The regular open sets form a complete Boolean algebra, where a join is the interior of the closure of the union. Clopen sets are regular open, so the clopen algebra lies inside it. Each regular open is the union of the clopens inside it, so it is their join there (our own check).

**Wikipedia:** [Complete Boolean algebra](https://en.wikipedia.org/wiki/Complete_Boolean_algebra). It says: “a complete Boolean algebra containing A such that every element is the supremum of some subset of A.”

**Sources:** none listed.

### Describing profinite limits by clopen algebras makes maps to finite sets factor

**Remember:** A profinite space is the inverse limit of finite discrete spaces, and a clopen set is a subset that is both open and closed.

*True by definition. Confidence: medium.* MSC 06E15 (Stone spaces (Boolean spaces) and related structures), 54B35. arXiv math.GN. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A profinite space is the limit of an inverse system of finite discrete spaces, called its stages. A clopen set is a set that is both open and closed.

**Problem.** Take an inverse system of finite discrete spaces over a directed set, with surjective maps. Every continuous map from its limit to a finite discrete space factors through the projection to one stage.

**How the definition helps.** Each clopen set of the limit is the preimage of a subset of some single stage, by compactness. A map to a finite set is a finite list of clopen fibres, so directedness gives one stage for all fibres. The projection to that stage is onto, so the fibres partition the stage and define the factored map (our own proof).

**nLab:** [Stone space](https://ncatlab.org/nlab/show/Stone+space). It says: “Stone spaces are sometimes called profinite spaces, since they are precisely the spaces which are small cofiltered limits of finite discrete spaces”

**Sources:** none listed.

### Ultrafilters as two-valued maps make Stone's map a homomorphism

**Remember:** An ultrafilter on a Boolean algebra is the set sent to 1 by a homomorphism to {0, 1}, or a maximal filter omitting 0.

*True by definition.* MSC 06E15 (Stone spaces (Boolean spaces) and related structures), 03G05. arXiv math.LO, math.GN. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An ultrafilter on a Boolean algebra is the set of elements sent to 1 by a homomorphism to the two-element Boolean algebra. Equivalently, it is a filter that is maximal among the filters that omit 0.

**Problem.** The Stone map sends each element to the set of ultrafilters containing it. It preserves meet, join, and complement as intersection, union, and set complement.

**How the definition helps.** The Stone map sends b to the set of these homomorphisms that send b to 1, and homomorphisms preserve meet, join and complement. So b ∧ c is sent to 1 exactly when both are, and ¬b exactly when b is not. With the maximal-filter definition, one must first prove that each ultrafilter contains exactly one of b and ¬b.

**Wikipedia:** [Stone's representation theorem for Boolean algebras](https://en.wikipedia.org/wiki/Stone%27s_representation_theorem_for_Boolean_algebras). It says: “The isomorphism sends an element b ∈ B to the set of all ultrafilters that contain b.”

**Sources:**

- [M. H. Stone, The theory of representations for Boolean algebras, Transactions of the American Mathematical Society (1936)](https://doi.org/10.1090/S0002-9947-1936-1501865-8)

### Residuals combine implications

**Remember:** A commutative residuated lattice has an associative, commutative unital product and implication → with t ≤ x → z exactly when x · t ≤ z.

*True by definition.* MSC 06F05 (Ordered semigroups and monoids). arXiv math.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A commutative residuated lattice is a lattice with an associative, commutative product with unit and an implication →. The implication satisfies t ≤ x → z exactly when x · t ≤ z, so x → z is the largest t with x · t ≤ z.

**Problem.** In a commutative residuated lattice, x → (y → z) = (x · y) → z.

**How the definition helps.** The two sides have the same elements below them, so they are equal. Residuation turns t ≤ x → (y → z) into y · (x · t) ≤ z, and associativity and commutativity rewrite the product as (x · y) · t. Residuation again turns this into t ≤ (x · y) → z (our own proof).

**Paper or page:** [An alternative definition of tense operators on residuated lattices](https://arxiv.org/abs/2312.10876v1). It says: “x → (y → z) = (x · y) → z”

**Sources:**

- [An alternative definition of tense operators on residuated lattices](https://arxiv.org/abs/2312.10876v1)

### Residuals make multiplication preserve joins

**Remember:** A residuated lattice has an associative unital product • and residuals x∖z, z/y with x • y ≤ z holding exactly when y ≤ x∖z and when x ≤ z/y.

*True by definition.* MSC 06F05 (Ordered semigroups and monoids), 06A15. arXiv math.RA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A residuated lattice is a lattice with an associative multiplication • with identity and two residuals, written x∖z and z/y. They satisfy x • y ≤ z exactly when y ≤ x∖z, and exactly when x ≤ z/y.

**Problem.** In a residuated lattice, multiplication on either side preserves every join that exists. In particular, it distributes over binary joins and preserves the least element if there is one.

**How the definition helps.** By the rule, every x • s with s in S lies below z exactly when every s lies below x∖z, so exactly when x • ⋁S ≤ z. So x • ⋁S is the least upper bound of the products x • s, and the same holds on the other side. Binary joins give distributivity, and the empty join gives preservation of the least element (our own explanation).

**Wikipedia:** [Residuated lattice](https://en.wikipedia.org/wiki/Residuated_lattice). It says: “Note that distributivity x • (y ∨ z) = (x • y) ∨ (x • z) and x•0 = 0 are consequences of these axioms and so do not need to be made part of the definition.”

**Sources:**

- [Morgan Ward and R. P. Dilworth, Residuated lattices, Transactions of the American Mathematical Society (1939)](https://doi.org/10.1090/S0002-9947-1939-1501995-3)

### A greatest unit makes idempotent products meets

**Remember:** An integral idempotent quantale is a complete lattice with an associative product distributing over all joins in each variable, top as unit, and xx = x.

*Rules out counterexamples.* MSC 06F07 (Quantales). arXiv math.RA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An integral idempotent quantale is a complete lattice with an associative product that distributes over all joins in each variable. Its unit is the top element, and xx = x for every x.

**Problem.** In an integral idempotent quantale, the product is the greatest lower bound. Its order is a frame, so finite greatest lower bounds distribute over all least upper bounds.

**How the definition helps.** The top unit makes xy a lower bound of x and y, and idempotence makes it the greatest one, so the product's distributive law becomes the frame law. Indeed xy ≤ x·e = x and xy ≤ e·y = y, while any common lower bound a gives a = aa ≤ xy. Ordinary multiplication on \[0, 1\] has top unit 1 but fails idempotence at ½ (our own counterexample).

**nLab:** [quantale](https://ncatlab.org/nlab/show/quantale). It says: “If a monoid object in the cartesian category of posets is idempotent and affine, then the monoid multiplication is the meet operation.”

**Sources:** none listed.

### Subset products freely add joins

**Remember:** A unital quantale is a complete lattice with an associative unital product distributing over each variable's joins; monoid subsets use unions, member products, and unit singleton.

*True by definition. Confidence: medium.* MSC 06F07 (Quantales). arXiv math.RA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A unital quantale is a complete lattice with an associative product with unit that distributes over all joins in each variable. The subset quantale of a monoid consists of its subsets, with unions as joins. The product of two subsets collects all products of their members, and the unit is the singleton of the monoid unit.

**Problem.** Every map preserving multiplication and unit from a monoid into a unital quantale extends uniquely from singletons to a join-preserving map on the subset quantale. The extension also preserves products and the unit.

**How the definition helps.** Every subset is the union of its singletons, so a join-preserving extension must send it to the join of its members' images. This map preserves products because the quantale product distributes over joins in each variable, including empty joins (our own proof). The subset quantale thus has the property that defines the free unital quantale.

**nLab:** [quantale](https://ncatlab.org/nlab/show/quantale). It says: “The order is the inclusion order on sets, and meet and join are just intersection and union, respectively.”

**Sources:** none listed.

### Interpolation splits ordered sums

**Remember:** Riesz interpolation in an ordered abelian group gives z with xᵢ ≤ z ≤ yⱼ whenever xᵢ ≤ yⱼ for i, j ∈ {1, 2}.

*True by definition.* MSC 06F20 (Ordered abelian groups, Riesz groups, ordered linear spaces). arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An ordered abelian group is an abelian group with a partial order that addition preserves. It has Riesz interpolation if xᵢ ≤ yⱼ for all i, j in {1, 2} gives some z with xᵢ ≤ z ≤ yⱼ for all i, j.

**Problem.** In an ordered abelian group with Riesz interpolation, let y and z be nonnegative and 0 ≤ x ≤ y + z. Then x = u + v for some 0 ≤ u ≤ y and 0 ≤ v ≤ z.

**How the definition helps.** The wanted u is just an element between the floors 0 and x − z and the ceilings x and y. Each floor lies below each ceiling, so interpolation gives u (our own proof). Then v = x − u satisfies 0 ≤ v ≤ z and x = u + v.

**Wikipedia:** [Partially ordered group](https://en.wikipedia.org/wiki/Partially_ordered_group). It says: “there exists z ∈ G such that xᵢ ≤ z ≤ yⱼ.”

**Sources:** none listed.

### Pseudo-orders let the real numbers be linearly ordered constructively

**Remember:** A pseudo-order &lt; is asymmetric, tight so neither x &lt; y nor y &lt; x gives x = y, and cotransitive so x &lt; z gives x &lt; y or y &lt; z.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 06A05 (Total orders), 03F60, 12J15. arXiv math.LO, math.CA. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A pseudo-order is a relation &lt; that is asymmetric and tight, so x = y when neither x &lt; y nor y &lt; x. It is also cotransitive: x &lt; z gives x &lt; y or y &lt; z for every y.

**Problem.** In constructive mathematics, the strict order &lt; on the real numbers, Dedekind or Cauchy, is a pseudo-order that extends the decidable order on ℚ. The order ≤ on the reals cannot be proved total.

**How the definition helps.** Cotransitivity replaces totality, and approximation proves it because it only asks where y lies relative to a known gap. For x &lt; z, pick rationals x &lt; r &lt; s &lt; z, and locatedness of y gives r &lt; y or y &lt; s (our own argument). Tightness holds because reals that no rational separates are equal.

**nLab:** [pseudo-order](https://ncatlab.org/nlab/show/pseudo-order). It says: “Since the corresponding partial order ≤ cannot be proved total (and in some classically invalid versions of constructive mathematics can even be proved not total), &lt; is more directly useful than ≤ in constructive analysis.”

**Sources:** none listed.

### Asking maps to preserve semidirected joins makes strictness automatic

**Remember:** An inductive map between pointed directed-complete orders preserves suprema of all semidirected subsets, in which every pair has an upper bound.

*True by definition. Confidence: medium.* MSC 06B35 (Continuous lattices and posets, applications), 68Q55. arXiv cs.LO, math.CT. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A subset of a partial order is semidirected if each pair of its members has an upper bound inside it. A pointed directed-complete order has a least element and a supremum for each nonempty semidirected subset. A map between such orders is inductive if it preserves suprema of all semidirected subsets.

**Problem.** Every inductive map between pointed directed-complete orders is strict, which means that it preserves the least element.

**How the definition helps.** The empty subset is semidirected, and its supremum is the least element. So preserving the supremum of the empty subset is exactly preserving the least element.

**Paper or page:** [Tensorial structure of the lifting doctrine in constructive domain theory](https://arxiv.org/abs/2312.17023v5). It says: “A Scott–continuous morphism between pointed dcpos is strict if and only if it is inductive, i.e. preserves suprema of semidirected subsets.”

**Sources:**

- [Jonathan Sterling, Tensorial structure of the lifting doctrine in constructive domain theory](https://arxiv.org/abs/2312.17023v5)

### Compact elements test strong maximality

**Remember:** An element x is strongly maximal if whenever a is way below b, either a is way below x or b and x lie in disjoint Scott open sets.

*True by definition.* MSC 06B35 (Continuous lattices and posets, applications). arXiv math.LO. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Write a ≪ b, a is way below b, when every directed set with join at least b has a member above a. An element x is strongly maximal if, for every a ≪ b, either a ≪ x or b and x lie in disjoint Scott open sets. A Scott open set is upward closed and contains a member of every directed set whose join it contains.

**Problem.** Let D be an algebraic directed-complete partial order, so every element is a directed join of the compact elements c ≪ c below it. Then x is strongly maximal exactly when, for each compact c, either c ≤ x or disjoint Scott open sets contain c and x.

**How the definition helps.** A compact c satisfies c ≪ c, so taking a = b = c in the definition gives the compact test. Conversely, for a ≪ b, algebraicity gives a compact c with a ≤ c ≤ b, and the compact test applies to c (our own proof). Either c ≤ x, so a ≪ x, or disjoint Scott open sets contain c and x, and the one around c also contains b.

**Paper or page:** [Apartness, sharp elements, and the Scott topology of domains](https://arxiv.org/abs/2106.05064v5). It says: “An element x of an algebraic dcpo D is strongly maximal if and only if for every compact element c ∈ D either c ⊑ x or c and x are Hausdorff separated.”

**Sources:**

- [Apartness, sharp elements, and the Scott topology of domains](https://arxiv.org/abs/2106.05064v5)

### The extension property makes retracts of continuous lattices continuous

**Remember:** An injective T₀ space extends continuous maps from T₀ subspaces, and a continuous lattice is a complete lattice where each element joins the elements way below it.

*True by definition.* MSC 06B35 (Continuous lattices and posets, applications), 54C55. arXiv math.GN, cs.LO. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A T₀ space is injective if every continuous map into it from a subspace of a T₀ space extends to the whole space. A continuous lattice is a complete lattice in which each element is the join of the elements way below it. We omit the definition of way below and of the Scott topology that the lattice carries.

**Problem.** Let f be a continuous map from a continuous lattice with the Scott topology to itself, with f(f(x)) = f(x) for every x. Then the image of f is a continuous lattice in the inherited order.

**How the definition helps.** Scott’s theorem says that the injective T₀ spaces are exactly the continuous lattices with the Scott topology. Injectivity passes to the image of f: to extend a map into the image, extend it into the whole lattice and then apply f (our own proof). So the image is injective and hence a continuous lattice. The order recovered from the image topology is the inherited order.

**nLab:** [Scott topology](https://ncatlab.org/nlab/show/Scott+topology), [injective object](https://ncatlab.org/nlab/show/injective+object). It says: “In the category of T₀ spaces, the injective objects with respect to homeomorphic embeddings are precisely those given by Scott topologies on continuous lattices”

**Paper or page:** [Predicative theories of continuous lattices](https://arxiv.org/abs/2006.05642v4). It says: “If D is a continuous lattice, then so is D<sub>f</sub>.”

**Sources:**

- [Dana Scott, Continuous lattices, in Toposes, Algebraic Geometry and Logic, Lecture Notes in Mathematics 274 (1972)](https://doi.org/10.1007/BFb0073967)

### Interpreting locales, not spaces, in outer models keeps products

**Remember:** The interpretation of a ground-model frame L in an outer model is the space of filters meeting every ground-model family whose join they contain, with basic opens from L.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 06D22 (Frames, locales), 18F70, 03E40. arXiv math.LO, math.GN. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Let L be a frame, the lattice of opens of a locale, in a ground model of set theory. The interpretation of L in an outer model is the space of filters on L there that contain a member of each ground-model family whose join they contain. Each element of L gives the basic open set of filters that contain it.

**Problem.** The interpretation of locales sends products of locales to products of spaces. Zapletal's interpretation of spaces does not commute with products.

**How the definition helps.** Points come from the frame, and the frame of a product of locales is a coproduct of frames, so points of the product are tuples of points. The product interpretation theorem makes this precise, including the product topology. Zapletal’s space construction can lose this correspondence (our own comparison).

**Paper or page:** [Locales as spaces in outer models](https://arxiv.org/abs/2411.05967), [Locales as spaces in outer models](https://arxiv.org/abs/2411.05967). It says: “We extend Zapletal's framework to instead interpret locales, a generalization of topological spaces which focuses on the structure of open sets. Our extension has a number of desirable properties; for instance, localic products always interpret as spatial products.”

**Sources:**

- [Nathaniel Bannister, Locales as spaces in outer models, arXiv:2411.05967 (2024)](https://arxiv.org/abs/2411.05967)

### Overlap algebras give a constructive meaning to almost discrete locales

**Remember:** An overlap algebra is a frame with Pos(⋁S) holding exactly when Pos(s) holds for some s ∈ S, and x ≤ y whenever every z with Pos(x ∧ z) satisfies Pos(y ∧ z).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 06D22 (Frames, locales), 03F65, 18F70. arXiv math.LO, math.GN. Level 4: research. Mechanism: Test Against Probes.

**Definition.** An overlap algebra is a frame, a complete lattice where meets distribute over all joins, with a positivity predicate Pos, read as “is inhabited”. Pos(⋁S) holds exactly when Pos(s) holds for some s in S. Two elements overlap when Pos(x ∧ y), and x ≤ y whenever every element overlapping x also overlaps y.

**Problem.** Every discrete locale, the powerset of a set, is an overlap algebra when two subsets overlap if they share an element. If excluded middle holds, overlap algebras are exactly the Boolean locales.

**How the definition helps.** For a powerset, take Pos to mean inhabited, so overlap means sharing an element, and singletons test inclusion (our own proof). Classically, Pos(x) means x ≠ 0, and the last law then forces x = ¬¬x, so the frame is Boolean. Conversely, in a complete Boolean algebra x ≰ y gives the nonzero x ∧ ¬y, which overlaps x but not y (our own proof).

**Paper or page:** [Overlap Algebras as Almost Discrete Locales](https://arxiv.org/abs/1601.04830). It says: “In fact, discrete locales are never Boolean constructively, except for the trivial locale. So, what is an almost discrete locale constructively? Our claim is that Sambin's overlap algebras have good enough features to deserve to be called that.”

**Sources:**

- [Francesco Ciraulo, Overlap Algebras as Almost Discrete Locales, Logical Methods in Computer Science 19(4) (2023), arXiv:1601.04830](https://arxiv.org/abs/1601.04830)

### Perfect maps have Scott-continuous right adjoints

**Remember:** A frame map preserving finite meets and arbitrary joins is perfect if it preserves the way-below relation a ≪ b.

*True by definition.* MSC 06D22 (Frames, locales). arXiv math.CT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A frame map h, which preserves finite meets and arbitrary joins, is perfect if it preserves the way-below relation: a ≪ b gives h(a) ≪ h(b). Here a ≪ b means every directed family with join at least b has a member at least a.

**Problem.** Let h be a perfect frame map whose source frame is continuous, so each element is a directed join of elements way below it. Then its right adjoint g, defined by h(a) ≤ b exactly when a ≤ g(b), preserves directed joins.

**How the definition helps.** Perfection lets one member d of a directed family D absorb each approximation h(a), and the adjunction moves this back to a ≤ g(d). In detail, a ≪ g(⋁D) gives h(a) ≪ h(g(⋁D)) ≤ ⋁D, so h(a) ≤ d for some d in D (our own proof). Continuity then gives g(⋁D) ≤ ⋁g(D) by joining all such a, and monotonicity gives the reverse.

**Paper or page:** [Canonical extensions of locally compact frames](https://arxiv.org/abs/1910.03542v1). It says: “The right adjoint of h preserves directed joins.”

**Sources:**

- [Canonical extensions of locally compact frames](https://arxiv.org/abs/1910.03542v1)

### Boolean rough sets have equal bounds

**Remember:** For a reflexive transitive relation, the rough set of A is the pair (L, U) of points with all successors in A and points with some successor in A.

*True by definition.* MSC 06D30 (De Morgan algebras, ?ukasiewicz algebras (lattice-theoretic aspects)). arXiv math.LO. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For a reflexive transitive relation, the rough set of A is the pair (L, U) of its lower and upper bounds. L holds the points whose successors all lie in A, U holds those with some successor in A, and reflexivity gives L ⊆ A ⊆ U.

**Problem.** The rough sets form a Nelson algebra, an algebra for reasoning with strong negation. Its Boolean elements, those whose join with their negation is the top element, are exactly the pairs with equal bounds.

**How the definition helps.** The rough-set representation theorem gives the operations: strong negation sends (L, U) to (Uᶜ, Lᶜ), and join takes unions in each coordinate (our own calculation). The upper union U ∪ Lᶜ is everything because L ⊆ U. The lower union L ∪ Uᶜ is everything exactly when U ⊆ L, that is, when L = U.

**Paper or page:** [Nelson algebras, residuated lattices and rough sets: A survey](https://arxiv.org/abs/2402.02606v2). It says: “The Boolean elements of the Nelson FLₑw-algebra ⟨RS; ∧, ∨, \*, ⇒, (∅,∅), (U,U)⟩ are the exact rough sets.”

**Sources:**

- [Nelson algebras, residuated lattices and rough sets: A survey](https://arxiv.org/abs/2402.02606v2)

### Quotients force Boolean elements to one

**Remember:** In an MV-algebra with truncated sum ⊕ and negation ¬, an element x is Boolean when x ⊕ x = x, and the localization at x is the universal map sending x to 1.

*True by definition.* MSC 06D35 (MV-algebras). arXiv math.RA. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** An MV-algebra is an algebra with a truncated sum ⊕ and a negation ¬, modelled on the interval \[0, 1\], with axioms that we omit. An element x is Boolean when x ⊕ x = x. The localization at x is the universal homomorphism sending x to one: every homomorphism that sends x to one factors through it uniquely.

**Problem.** For a Boolean element x, localization is the quotient by the ideal generated by ¬x. This quotient imposes the single equation ¬x = 0.

**How the definition helps.** A homomorphism sends x to one exactly when it sends ¬x to zero, so the universal map is the one that kills ¬x. The ideal correspondence for MV-algebras makes this map the quotient by the ideal generated by ¬x (our own explanation).

**Paper or page:** [Separable MV-algebras and lattice-groups](https://arxiv.org/abs/2307.03978v2). It says: “the quotient q∶ A → A/⟨¬x⟩ has the universal property of A → A\[x⁻¹\].”

**Sources:**

- [Separable MV-algebras and lattice-groups](https://arxiv.org/abs/2307.03978v2)

### Radicals give semisimple quotients

**Remember:** The radical of an MV-algebra intersects all its maximal proper ideals, and the algebra is semisimple when its radical is {0}.

*True by definition.* MSC 06D35 (MV-algebras). arXiv math.CT, math.RA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The radical of an MV-algebra is the intersection of all its maximal proper ideals. An MV-algebra is semisimple if its radical equals {0}.

**Problem.** Every map from an MV-algebra A to a semisimple MV-algebra factors uniquely through A modulo its radical. The quotient is itself semisimple.

**How the definition helps.** A map to a semisimple target sends the source radical to zero, so it factors uniquely through the quotient. Indeed, inverse images of maximal ideals are maximal, so the radical lands in every maximal ideal of the target, and these intersect in zero (our own proof). The maximal ideals of the quotient correspond to those of A, so the quotient is semisimple.

**Paper or page:** [A Galois Theory and a Pretorsion Theory in MV-Algebras](https://arxiv.org/abs/2310.11006v1). It says: “given a morphism of MV-algebras g∶ A → i(B), where B is semisimple, we want to prove that there exists a unique morphism of MV-algebras g̃∶ S(A) → B”

**Sources:**

- [A Galois Theory and a Pretorsion Theory in MV-Algebras](https://arxiv.org/abs/2310.11006v1)

### Powersets form overlap algebras constructively

**Remember:** An overlap algebra is a complete lattice with symmetric \# where x \# y gives x \# (x ∧ y), x \# ⋁S iff x \# s for some s ∈ S, and x ≤ y when every z \# x has z \# y.

*Makes the theorem clean to state or prove.* MSC 06E75 (Generalizations of Boolean algebras), 03F65, 06B23. arXiv cs.LO, math.LO. Level 4: research. Mechanism: Test Against Probes.

**Definition.** An overlap algebra is a complete lattice with a symmetric relation \#, read "overlaps", that obeys three laws. If x \# y then x \# (x ∧ y), and x \# ⋁S exactly when x \# s for some s in S. Also x ≤ y whenever every z overlapping x also overlaps y.

**Problem.** Constructively, every powerset is an overlap algebra, where two subsets overlap when their intersection contains an element, although a powerset need not be Boolean. Classically, overlap algebras are exactly the complete Boolean algebras.

**How the definition helps.** For subsets, an element of the intersection witnesses symmetry, the meet law and the join law (our own check). Testing overlap with each singleton recovers inclusion. Classically, the overlap representation theorem identifies overlap with having a nonzero meet in a complete Boolean algebra.

**Paper or page:** [Overlap Algebras: a Constructive Look at Complete Boolean Algebras](https://arxiv.org/abs/1904.13320v3). It says: “Sambin's notion of an overlap algebra, although classically equivalent to that of a complete Boolean algebra, has powersets and other natural structures as instances.”

**Sources:**

- [Francesco Ciraulo, Michele Contente, Overlap Algebras: a Constructive Look at Complete Boolean Algebras, Logical Methods in Computer Science 16(1) (2020), arXiv:1904.13320](https://arxiv.org/abs/1904.13320v3)

### Multiplicative filters form frames

**Remember:** In a commutative quantale with join-distributive product and top unit on a complete lattice, a multiplicative filter is upward closed, contains the unit, and closes under products.

*True by definition.* MSC 06F07 (Quantales). arXiv math.RA. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A commutative quantale is a complete lattice with a commutative, associative product with unit that distributes over all joins. When the unit is the greatest element, a multiplicative filter is an upward closed subset that contains the unit and is closed under products. Multiplicative filters are ordered by inclusion.

**Problem.** The multiplicative filters of such a quantale form a frame, meaning that binary intersections distribute over arbitrary joins.

**How the definition helps.** Distributivity reduces to F ∩ ⋁Gᵢ ⊆ ⋁(F ∩ Gᵢ), since the other inclusion follows from monotonicity. Take a in F above a product of factors from the Gᵢ, and replace each factor x by x ∨ a (our own proof). Expanding gives the old product plus terms at most a, since the unit is greatest, so a lies in ⋁(F ∩ Gᵢ).

**Paper or page:** [Commutative Quantale and Localization](https://arxiv.org/abs/2508.02991v1). It says: “ℱ · 𝒢 = ℱ ∩ 𝒢”

**Sources:**

- [Commutative Quantale and Localization](https://arxiv.org/abs/2508.02991v1)
