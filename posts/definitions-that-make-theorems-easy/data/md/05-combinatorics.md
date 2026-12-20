### Counting subsets makes the binomial theorem a choice of factors

**Remember:** Defining C(n, k) as the number of k-subsets of an n-set makes (x + y)ⁿ just choosing k factors for y.

*True by definition.* Rank \#39. MSC 05A10 (Factorials, binomial coefficients, combinatorial functions), 05A19. arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** C(n,k) is the number of k-element subsets of an n-element set, such as the ways to pick which k of the n factors of (x + y)ⁿ supply y.

**Problem.** For every natural number n, (x + y)ⁿ is the sum over k from 0 to n of C(n, k) xⁿ⁻ᵏyᵏ. This holds in every commutative ring.

**How the definition helps.** Expanding (x + y)ⁿ by distributivity gives one term for each subset of factors that supply y (our own). Since multiplication commutes, a subset of size k gives xⁿ⁻ᵏyᵏ. So the coefficient of xⁿ⁻ᵏyᵏ is the number of such subsets, C(n,k).

**Wikipedia:** [Binomial theorem](https://en.wikipedia.org/wiki/Binomial_theorem). It says: “C(n, k), either by definition, or by a short combinatorial argument if one is defining C(n, k) as n!/(k! (n−k)!).”

**Sources:** none listed.

### Indicator functions turn inclusion–exclusion into expanding a product

**Remember:** Encoding subsets by 0–1 indicators 1<sub>A</sub> turns inclusion–exclusion into expanding ∏(1 − 1<sub>Aᵢ</sub>) = 0.

*True by definition.* Rank \#501. MSC 05A19 (Combinatorial identities, bijective combinatorics). arXiv math.CO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The indicator 1<sub>A</sub> of a set A is 1 on elements of A and 0 elsewhere. It turns set operations into arithmetic: 1 − 1<sub>A</sub> marks absence from A, and a product of indicators is the indicator of the intersection.

**Problem.** The size of a finite union of finite sets is the sum, over each nonempty selection of the sets, of the size of its intersection. The sign is + when an odd number of sets is selected and − when an even number is.

**How the definition helps.** The product of the absence indicators 1 − 1<sub>Aᵢ</sub> is 1 outside the union and 0 inside it (our own). So 1 minus this product is the indicator of the union, and expanding it gives each nonempty selection’s intersection indicator with sign + for odd size. Summing over the elements gives the formula.

**Wikipedia:** [Inclusion–exclusion principle](https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle). It says: “An algebraic proof can be obtained using indicator functions (also known as characteristic functions).”

**Paper or page:** [Inclusion-Exclusion Principle](https://proofwiki.org/wiki/Inclusion-Exclusion_Principle). It says: “Let A₁, A₂, …, Aₙ be finite sets.”

**Sources:** none listed.

### Setting 0⁰ = 1 makes the binomial theorem hold at zero

**Remember:** Defining x⁰ = 1 as the empty product for all x makes the binomial theorem and power series valid at zero.

*Makes the theorem clean to state or prove.* Rank \#1115. MSC 05A10 (Factorials, binomial coefficients, combinatorial functions), 13B25. arXiv math.CO, math.AC. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** x⁰ is the empty product, with no factors, so it equals 1 for every x. In algebra and combinatorics this includes 0⁰ = 1.

**Problem.** With 0⁰ = 1, the binomial theorem (1+x)ⁿ = Σ C(n,k)xᵏ holds at x = 0. So do the identities 1/(1−x) = Σ xⁿ and eˣ = Σ xⁿ/n!.

**How the definition helps.** A polynomial or power series a₀x⁰ + a₁x + ⋯ must take the value a₀ at x = 0, and this needs 0⁰ = 1. So these identities hold at x = 0 with no special case. In analysis 0⁰ stays an indeterminate form for limits, because xʸ has no limit at (0, 0).

**Wikipedia:** [Zero to the power of zero](https://en.wikipedia.org/wiki/Zero_to_the_power_of_zero). It says: “Defining 0⁰ = 1 is necessary for many polynomial identities. For example, the binomial theorem (1+x)ⁿ = ∑ₖ₌₀ⁿ C(n,k) xᵏ holds for x = 0 only if 0⁰ = 1.”

**Sources:**

- [D. E. Knuth, Two Notes on Notation, American Mathematical Monthly 99 (1992) 403–422](https://doi.org/10.1080/00029890.1992.11995869)

### Dyck paths give the Catalan formula by reflection

**Remember:** Counting lattice paths from (0,0) to (n,n) staying below y = x yields Cₙ = C(2n,n)/(n+1) by reflecting bad paths.

*Makes the theorem clean to state or prove.* Rank \#286. MSC 05A15 (Exact enumeration problems, generating functions), 05A10. arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Dyck path goes from (0,0) to (n,n) by unit steps right or up and never rises above the diagonal y = x. The Catalan number C(n) counts the Dyck paths. A bad path is a path between the same points that does rise above the diagonal.

**Problem.** For n ≥ 0, C(n) is (2n choose n) divided by n + 1.

**How the definition helps.** A bad path must touch the line y = x + 1. Reflecting the tail of a bad path after its first touch of that line gives a bijection with all paths to (n − 1, n + 1). So C(n) = (2n choose n) − (2n choose n + 1), which equals (2n choose n)/(n + 1) (our own). At n = 0 the empty path gives C(0) = 1.

**nLab:** [Catalan number](https://ncatlab.org/nlab/show/Catalan+number). It says: “Cₙ = 1/(n+1) (2n choose n)”

**Wikipedia:** [Catalan number](https://en.wikipedia.org/wiki/Catalan_number). It says: “The part of the bad path from P to (n, n) reflected across the line y = x + 1 is the rest of the reflected path.”

**Sources:** none listed.

### Nonempty blocks put set partitions in bijection with equivalence relations

**Remember:** Requiring partition blocks to be nonempty and disjoint puts set partitions in exact bijection with equivalence relations.

*Rules out counterexamples.* Rank \#672. MSC 05A18 (Partitions of sets), 03E20. arXiv math.CO, math.LO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A partition of a set X is a set of nonempty, pairwise disjoint subsets of X, called blocks, whose union is X. So each element lies in exactly one block.

**Problem.** Partitions of X correspond one-to-one to equivalence relations on X. The blocks are the equivalence classes.

**How the definition helps.** Relate two elements when they lie in the same block; the classes are then the blocks, because each block is nonempty and so contains an element (our own). Conversely, the classes of an equivalence relation are nonempty, disjoint and cover X. For nonempty X, adding an empty block would give a second partition with the same relation (our own).

**Wikipedia:** [Partition of a set](https://en.wikipedia.org/wiki/Partition_of_a_set). It says: “A partition of a set X is a set of non-empty subsets of X such that every element x in X is in exactly one of these subsets”

**Sources:**

- [P. R. Halmos, Naive Set Theory, Undergraduate Texts in Mathematics, Springer (1974)](https://doi.org/10.1007/978-1-4757-1645-0)

### Disjoint cycle parity defines permutation sign so every swap flips it

**Remember:** Defining sign by parity of even-length disjoint cycles makes every transposition flip it, proving parity invariance.

*True by definition.* Rank \#3006. MSC 05A05 (Permutations, words, matrices). arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The sign of a permutation of a finite set is +1 if its disjoint cycle decomposition has an even number of cycles of even length, and −1 otherwise. Fixed points count as cycles of length 1.

**Problem.** Composing a permutation with a swap reverses its sign. So any expression as k swaps gives sign (−1)ᵏ, and all such expressions have the same parity of length.

**How the definition helps.** A swap either merges two cycles or splits one cycle into two, and the total length stays the same. In each case the number of even cycles changes by exactly one, so the sign reverses. The identity has sign +1, so k swaps give (−1)ᵏ.

**nLab:** [signature of a permutation](https://ncatlab.org/nlab/show/signature+of+a+permutation). It says: “Each cycle of period k contributes a sign (−1)ᵏ⁻¹, and the overall sign is the product of these contributions taken over all the cycles.”

**Sources:** none listed.

### Setting 0! = 1 keeps binomial and permutation formulas exact

**Remember:** Define 0! = 1 as the empty product so n!/(k!(n−k)!) works at k = 0 and k = n without exceptions.

*Makes the theorem clean to state or prove.* Rank \#208. MSC 05A10 (Factorials, binomial coefficients, combinatorial functions). arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The factorial n! is the product 1·2·…·n, the number of ways to arrange n objects. For n = 0 it is the empty product, with no factors, so 0! = 1.

**Problem.** For integers 0 ≤ k ≤ n, C(n,k) = n!/(k!(n−k)!), and n! = n·(n−1)! for every n ≥ 1. The exponential series eˣ = ∑ₙ≥₀ xⁿ/n! includes its constant term x⁰/0!.

**How the definition helps.** With 0! = 1, these formulas need no special cases at the edges. For example, C(n,n) = n!/(n!·0!) = 1, and the recurrence gives 1! = 1·0!.

**Wikipedia:** [Factorial](https://en.wikipedia.org/wiki/Factorial), [Empty product](https://en.wikipedia.org/wiki/Empty_product). It says: “This convention makes many identities in combinatorics valid for all valid choices of their parameters.”

**Sources:** none listed.

### Binomial coefficients outside Pascal's triangle are zero

**Remember:** Setting C(n, k) = 0 for k &lt; 0 or k &gt; n lets Pascal's rule and Vandermonde sums run without edge cases.

*Makes the theorem clean to state or prove.* Rank \#418. MSC 05A10 (Factorials, binomial coefficients, combinatorial functions). arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** C(n,k) is the number of k-element subsets of an n-element set, for every integer k. So C(n,k) = 0 when k &lt; 0 or k &gt; n, because no subset has that size.

**Problem.** For every integer n ≥ 1 and every integer k, Pascal’s rule reads C(n,k) = C(n−1,k−1) + C(n−1,k), including the boundary cases.

**How the definition helps.** With the subset count for every k, Pascal’s rule needs no boundary cases. Split the k-element subsets by whether they contain a fixed element: the two parts have C(n − 1,k − 1) and C(n − 1,k) members, and either count may be zero (our own).

**Wikipedia:** [Binomial coefficient](https://en.wikipedia.org/wiki/Binomial_coefficient). It says: “this causes most binomial coefficient identities to fail, and thus is not widely used by the majority of definitions”

**Sources:** none listed.

### Falling factorials turn finite differences into the power rule

**Remember:** Using x(x − 1)⋯(x − m + 1) instead of xᵐ makes Δ(xᵐ̲) = m·x<sup>(m−1)̲</sup>, turning finite sums into integrals.

*True by definition.* Rank \#5822. MSC 05A10 (Factorials, binomial coefficients, combinatorial functions). arXiv math.CO. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The falling factorial Fₘ(x) is the product of m consecutive factors x(x − 1)⋯(x − m + 1), with F₀(x) = 1.

**Problem.** For m ≥ 1, Fₘ(x + 1) − Fₘ(x) = m Fₘ₋₁(x).

**How the definition helps.** Fₘ(x + 1) and Fₘ(x) share the m − 1 factors x(x − 1)⋯(x − m + 2), which form Fₘ₋₁(x) (our own). The remaining end factors are x + 1 and x − m + 1, which differ by m (our own). So the difference is m Fₘ₋₁(x).

**Paper or page:** [Forward Difference of Falling Factorial](https://proofwiki.org/wiki/Forward_Difference_of_Falling_Factorial). It says: “Δ(xᵐ̲) = m x⁽ᵐ⁻¹⁾̲”

**Sources:** none listed.

### Stars and bars turn multiset allocations into binomial counts

**Remember:** Coding n identical items in k bins as n stars and k − 1 bars makes multiset counts simply C(n + k − 1, k − 1).

*True by definition.* Rank \#5373. MSC 05A15 (Exact enumeration problems, generating functions), 05A19. arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An allocation puts n identical objects into k labeled bins, and bins may be empty. Its stars-and-bars code is a row of n stars and k − 1 bars. The stars before the first bar go in bin 1, those between the first two bars in bin 2, and so on.

**Problem.** For integers n ≥ 0 and k ≥ 1, there are C(n+k−1,k−1) allocations of n identical objects to k labeled bins.

**How the definition helps.** The row has n + k − 1 positions, so an allocation is a choice of which k − 1 positions hold bars (our own). Reading off the runs of stars gives back the allocation, including empty runs at the ends and between two bars (our own).

**Wikipedia:** [Stars and bars (combinatorics)](https://en.wikipedia.org/wiki/Stars_and_bars_%28combinatorics%29). It says: “In terms of configurations involving objects and bins, bins are now allowed to be empty.”

**Sources:** none listed.

### Binary multiplicities biject odd-part and distinct-part partitions

**Remember:** Expanding each odd part's multiplicity in binary gives Glaisher's bijection between odd and distinct partitions.

*True by definition.* Rank \#6526. MSC 05A17 (Combinatorial aspects of partitions of integers), 11P81. arXiv math.CO, math.NT. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Glaisher’s map acts on a partition of n into odd parts. For each odd part d, write the number of copies of d in binary. Replace those copies by one part d·2ⁱ for each binary digit 1 in position i.

**Problem.** For every positive integer n, the number of partitions of n into odd parts equals the number into distinct parts.

**How the definition helps.** Replacing each group of 2ⁱ copies of d by one part d·2ⁱ keeps the total n and gives distinct parts (our own). The inverse writes each distinct part uniquely as an odd number times a power of two (our own). Unique binary expansion makes the two maps undo each other (our own).

**Wikipedia:** [Glaisher's theorem](https://en.wikipedia.org/wiki/Glaisher%27s_theorem). It says: “the number of partitions of n into distinct parts is equal to the number of partitions of n into odd parts.”

**Sources:** none listed.

### Finite branching guarantees an infinite path in an infinite tree

**Remember:** Requiring finitely many children per node forces an infinite rooted tree to keep stepping into infinite subtrees.

*Rules out counterexamples.* Rank \#1599. MSC 05C05 (Trees), 05C63. arXiv math.CO. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A rooted tree is finitely branching if each vertex has only finitely many children, its neighbors one step farther from the root.

**Problem.** An infinite finitely branching rooted tree contains an infinite path starting at its root.

**How the definition helps.** With finitely many children, a vertex with infinitely many descendants must have a child with infinitely many descendants. Start at the root, which has infinitely many descendants, and keep stepping to such a child (our own). This never stops, so it builds an infinite path. Our own counterexample is a root with infinitely many children, all of them leaves.

**Paper or page:** [König's Tree Lemma](https://proofwiki.org/wiki/König's_Tree_Lemma). It says: “each with a finite number of children. Then T has a branch of infinite length.”

**Sources:** none listed.

### Simplicity bounds planar graphs to at most 3v − 6 edges

**Remember:** Forbidding loops and parallel edges gives every face ≥ 3 sides, so Euler's formula forces e ≤ 3v − 6 immediately.

*Rules out counterexamples.* Rank \#602. MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory), 05C35. arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A simple graph has no loops and no parallel edges. A face of a plane drawing is a region left by the drawing, and its sides are the edge sides on its boundary.

**Problem.** A finite simple planar graph with v ≥ 3 vertices has at most 3v − 6 edges. Consequently K₅ is nonplanar, and every nonempty finite simple planar graph has a vertex of degree at most 5.

**How the definition helps.** Simplicity gives every face of a connected plane drawing with at least three vertices at least three sides. Each edge has two sides, so 3f ≤ 2e for f faces and e edges, and Euler’s formula gives e ≤ 3v − 6. A triangle with a doubled edge breaks the bound, and adding bridges reduces disconnected graphs to the connected case (our own). K₅ has 10 &gt; 9 edges, and the bound keeps the average degree below 6, trivially so when v &lt; 3 (our own).

**Wikipedia:** [Planar graph](https://en.wikipedia.org/wiki/Planar_graph). It says: “In a finite, connected, simple, planar graph, any face (except possibly the outer one) is bounded by at least three edges and every edge touches at most two faces, so 3f ≤ 2e”

**Sources:** none listed.

### Connectedness makes Euler's formula V − E + F = 2 exact for plane graphs

**Remember:** Including the outer face and requiring connectedness makes every plane graph satisfy V − E + F = 2.

*Rules out counterexamples.* Rank \#3150. MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory). arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A plane graph is a graph drawn in the plane without crossings. Its faces are the connected regions left when the drawing is removed, the unbounded outer region included.

**Problem.** A finite connected nonempty plane graph with V vertices, E edges and F faces has V − E + F = 2. A finite plane graph with C connected components has V − E + F = 1 + C.

**How the definition helps.** Deleting an edge on a cycle merges two faces, so V − E + F and the component count C stay the same (our own). Repeat until a spanning forest remains, with V − C edges and one face, giving 1 + C. Two disjoint triangles therefore give 3, not 2.

**Wikipedia:** [Euler characteristic](https://en.wikipedia.org/wiki/Euler_characteristic), [Planar graph](https://en.wikipedia.org/wiki/Planar_graph). It says: “The Euler characteristic can be defined for connected plane graphs by the same V − E + F formula as for polyhedral surfaces, where F is the number of faces in the graph, including the exterior face.”

**Sources:** none listed.

### Adjacency matrix powers count walks of any length

**Remember:** Encoding edges as a 0–1 matrix A makes entry (i, j) of Aⁿ count length-n walks from i to j by matrix multiplication.

*True by definition.* Rank \#1005. MSC 05C50 (Graphs and linear algebra (matrices, eigenvalues, etc.)). arXiv math.CO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The adjacency matrix A of a finite simple graph has entry 1 when its row and column vertices share an edge, and 0 otherwise. So entry (i,j) of A counts walks of length one from i to j.

**Problem.** For n ≥ 0, entry (i,j) of the nth matrix power counts walks of length n from i to j.

**How the definition helps.** Matrix multiplication sums over the next-to-last vertex, so it counts every way to extend a walk by one edge. Removing the last edge splits each longer walk uniquely, so induction gives the formula. The identity matrix starts the induction, since it counts walks of length zero (our own).

**nLab:** [adjacency matrix](https://ncatlab.org/nlab/show/adjacency+matrix). It says: “entry bᵢ,ⱼ in Aⁿ is the number of n-step walks between vertex vᵢ ∈ G and vⱼ ∈ G.”

**Sources:** none listed.

### Counting each loop twice makes the handshaking lemma hold

**Remember:** Defining vertex degree by edge ends counts each loop as 2, so ∑ deg(v) = 2\|E\| holds for every multigraph.

*True by definition.* Rank \#876. MSC 05C07 (Vertex degrees), 97K30. arXiv math.CO, math.HO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** In an undirected multigraph, the degree of a vertex counts the edge ends at that vertex. A loop has two ends at the same vertex, so it contributes 2.

**Problem.** In a finite undirected multigraph, the sum of all vertex degrees equals twice the number of edges. The number of vertices of odd degree is even.

**How the definition helps.** Summing degrees counts both ends of every edge, including every loop. The resulting sum is even, so an even number of its summands are odd (our own).

**Wikipedia:** [Degree (graph theory)](https://en.wikipedia.org/wiki/Degree_%28graph_theory%29), [Handshaking lemma](https://en.wikipedia.org/wiki/Handshaking_lemma). It says: “For graphs that are allowed to contain loops connecting a vertex to itself, a loop should be counted as contributing two units to the degree of its endpoint for the purposes of the handshaking lemma.”

**Sources:** none listed.

### Distance parity characterizes bipartite graphs by odd cycles

**Remember:** Grouping vertices by even/odd BFS distance gives a 2-coloring unless an edge inside one parity closes an odd cycle.

*Rules out counterexamples.* Rank \#215. MSC 05C38 (Paths and cycles). arXiv math.CO. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A graph is bipartite if its vertices split into two groups with every edge between groups. In each connected piece, the natural groups are the vertices at even and at odd distance from a chosen start.

**Problem.** A finite undirected graph is bipartite exactly when it contains no odd cycle.

**How the definition helps.** An edge inside one parity group closes an odd walk through the start, and an odd closed walk contains an odd cycle (our own). So without odd cycles the parity groups form a bipartition. Conversely, every cycle in a bipartite graph alternates groups, so it has even length.

**Wikipedia:** [Bipartite graph](https://en.wikipedia.org/wiki/Bipartite_graph). It says: “a graph is bipartite if and only if it has no odd cycle as a subgraph”

**Paper or page:** [Graph containing Closed Walk of Odd Length also contains Odd Cycle](https://proofwiki.org/wiki/Graph_containing_Closed_Walk_of_Odd_Length_also_contains_Odd_Cycle). It says: “Let G have a closed walk of odd length. Then G has an odd cycle.”

**Sources:** none listed.

### Augmenting paths between free vertices certify maximum matchings

**Remember:** Requiring alternating paths to start and end at unmatched vertices gives Berge's exact optimality test.

*Rules out counterexamples.* Rank \#3302. MSC 05C70 (Edge subsets with special properties (factorization, matching, partitioning, covering and packing, etc.)), 68R10, 68W05. arXiv math.CO, cs.DM. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A matching is a set of edges with no shared vertices. An augmenting path joins two distinct unmatched vertices and alternates between edges outside and inside the matching.

**Problem.** In a finite graph, a matching is largest exactly when it has no augmenting path.

**How the definition helps.** Swapping the edges of an augmenting path gives one more matching edge, so a largest matching has no augmenting path (our own). An alternating path with a matched end gains nothing (our own). Conversely, compare the matching with a larger one, using the edges in exactly one of them (our own). These form alternating paths and cycles, and some path has more edges of the larger matching, so it is augmenting (our own).

**Wikipedia:** [Berge's theorem](https://en.wikipedia.org/wiki/Berge%27s_theorem). It says: “a path that starts and ends on free (unmatched) vertices, and alternates between edges in and not in the matching”

**Sources:**

- [Claude Berge, Two Theorems in Graph Theory (1957).](https://doi.org/10.1073/pnas.43.9.842)

### Reachability orders DAGs to characterize topological sorting

**Remember:** Defining u &lt; v by nonempty directed walks gives a strict poset iff acyclic, yielding topological order by peeling minima.

*Rules out counterexamples.* Rank \#3277. MSC 05C20 (Directed graphs (digraphs), tournaments). arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In a finite directed graph, one vertex precedes another if a nonempty directed walk leads from the first to the second.

**Problem.** The vertices of a finite directed graph can be listed with every edge pointing forward exactly when the graph has no directed cycle.

**How the definition helps.** With no directed cycles, no vertex precedes itself, so precedence is a strict partial order (our own). A finite strict partial order has a minimal element, so repeatedly list a vertex that no remaining vertex precedes, and every edge then points forward (our own). Conversely, a directed cycle would force some edge to point backward.

**Wikipedia:** [Topological sorting](https://en.wikipedia.org/wiki/Topological_sorting). It says: “A topological ordering is possible if and only if the graph has no directed cycles”

**Sources:**

- [A. B. Kahn, Topological sorting of large networks, Communications of the ACM (1962).](https://doi.org/10.1145/368996.369025)

### Allowing loops and parallel edges makes plane duality an involution

**Remember:** Letting geometric duals keep loops and parallel edges guarantees that the dual of the dual recovers G.

*Makes the theorem clean to state or prove.* Rank \#2136. MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory). arXiv math.CO. Level 1: early undergraduate. Mechanism: Close Under Key Operations.

**Definition.** The geometric dual of a finite plane graph has one vertex in each face. Each original edge gets exactly one dual edge across it, joining the faces on its two sides, with no crossings. Loops and parallel edges are kept to make this possible.

**Problem.** The geometric dual of the geometric dual of a connected nonempty finite plane graph is isomorphic to the original graph. The bridges of the original graph correspond exactly to the loops of its dual.

**How the definition helps.** Since each edge has exactly one dual edge, crossing the dual edges again recovers every original edge, parallel ones included. For a connected graph, each dual face holds exactly one original vertex (our own). A bridge has the same face on both sides, so its dual edge is a loop, while a cycle edge separates two faces.

**Wikipedia:** [Dual graph](https://en.wikipedia.org/wiki/Dual_graph). It says: “The dual of a simple graph need not be simple: it may have self-loops (an edge with both endpoints at the same vertex) or multiple edges connecting the same two vertices”

**Sources:**

- [Hassler Whitney, Non-separable and planar graphs, Transactions of the American Mathematical Society 34 (1932) 339–362](https://doi.org/10.1090/S0002-9947-1932-1501641-2)

### Color counts make the chromatic polynomial satisfy deletion–contraction

**Remember:** Splitting k-colorings of G − e by equal or distinct endpoints gives P(G) = P(G − e) − P(G / e) at once.

*True by definition.* Rank \#3857. MSC 05C31 (Graph polynomials), 05C15. arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The chromatic polynomial P(G) of a finite simple graph G is the polynomial whose value at each positive integer k is a count. It counts the colorings with k colors that give adjacent vertices different colors.

**Problem.** For an edge e of G, the chromatic polynomial satisfies P(G) = P(G − e) − P(G / e). Here G − e deletes e, and G / e merges its endpoints, removes e, and merges any repeated edges.

**How the definition helps.** Colorings of G − e split by whether the ends of e get different colors or the same color (our own). The first kind are the colorings of G, and the second are the colorings of G / e. Subtracting gives the identity at every positive integer, hence as polynomials.

**Wikipedia:** [Chromatic polynomial](https://en.wikipedia.org/wiki/Chromatic_polynomial). It says: “This follows from the observation that every k-coloring of G either gives different colors to u and v, or the same colors.”

**Sources:** none listed.

### Distinct edge weights force a unique minimum spanning tree

**Remember:** Requiring all edge weights distinct makes any symmetric difference have a unique lightest edge, ruling out two MSTs.

*Rules out counterexamples.* Rank \#1382. MSC 05C05 (Trees), 05C22. arXiv math.CO. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A minimum spanning tree of a connected weighted graph connects every vertex without cycles and has least total edge weight. Distinct weights means no two edges weigh the same, so any set of edges has exactly one lightest edge.

**Problem.** A finite connected graph with distinct edge weights has exactly one minimum spanning tree.

**How the definition helps.** Suppose two minimum spanning trees differ, and let e be the lightest edge in exactly one of them, say T₁. Adding e to T₂ makes a cycle with an edge f outside T₁, and f is heavier than e, so swapping f for e lowers the weight of T₂, a contradiction. Our own counterexample without distinct weights is a triangle with three equal edges.

**Wikipedia:** [Minimum spanning tree](https://en.wikipedia.org/wiki/Minimum_spanning_tree). It says: “If each edge has a distinct weight then there will be only one, unique minimum spanning tree”

**Sources:** none listed.

### Line graphs turn edge matchings into vertex independent sets

**Remember:** Making edges into vertices joined at shared endpoints turns matchings of G into independent sets of L(G) of equal size.

*True by definition.* Rank \#2626. MSC 05C76 (Graph operations (line graphs, products, etc.)). arXiv math.CO. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** The line graph of a simple undirected graph G has one vertex for each edge of G, with two vertices adjacent exactly when their edges share an endpoint.

**Problem.** A set of edges of G is a matching exactly when the corresponding vertices of the line graph form an independent set. This correspondence preserves size.

**How the definition helps.** The line graph turns the rule against shared endpoints into the rule against adjacent vertices. The correspondence preserves size because each edge supplies exactly one vertex.

**Wikipedia:** [Line graph](https://en.wikipedia.org/wiki/Line_graph). It says: “corresponds to a set of vertices in L(G) no two of which are adjacent, that is, an independent set.”

**Sources:** none listed.

### Shortest walks with infinite gaps make graph distance a metric

**Remember:** Setting distance to min walk length (and ∞ across components) makes the triangle inequality hold by walk concatenation.

*True by definition.* Rank \#2903. MSC 05C12 (Distance in graphs). arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The distance between two vertices of a graph is the least number of edges in a walk that joins them. A walk may repeat vertices. If no walk joins them, the distance is ∞.

**Problem.** Graph distance d obeys the triangle inequality d(u,v) ≤ d(u,w) + d(w,v), even between vertices in different connected components.

**How the definition helps.** A shortest walk from u to w followed by one from w to v is a walk from u to v, so d(u,v) ≤ d(u,w) + d(w,v) (our own). If either term is ∞, the bound holds trivially. A shortest walk never repeats a vertex, so it is a path, as in the usual definition.

**Wikipedia:** [Distance (graph theory)](https://en.wikipedia.org/wiki/Distance_%28graph_theory%29). It says: “is the number of edges in a shortest path (also called a graph geodesic) connecting them.”

**Sources:** none listed.

### Requiring all edges in one component characterizes Euler tours

**Remember:** Ignoring isolated vertices so all edges share one component makes even degrees exact for Euler tours.

*Rules out counterexamples.* Rank \#2896. MSC 05C45 (Eulerian and Hamiltonian graphs), 05C40. arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An Euler tour is a closed walk that uses every edge exactly once. A graph’s edges lie in one connected component if any two vertices that have edges can reach each other, with isolated vertices ignored.

**Problem.** Take a finite simple graph with at least one edge. It has an Euler tour exactly when every vertex has even degree and its edges lie in one connected component.

**How the definition helps.** This condition rules out two disjoint triangles, which have even degrees but no single tour, yet allows a triangle beside an isolated vertex (our own). Hierholzer’s argument does the work by joining closed trails until they cover all edges (our own).

**Wikipedia:** [Eulerian path](https://en.wikipedia.org/wiki/Eulerian_path). It says: “all of its vertices with nonzero degree belong to a single connected component.”

**Sources:**

- [Carl Hierholzer and Chr. Wiener, Ueber die Möglichkeit, einen Linienzug ohne Wiederholung und ohne Unterbrechung zu umfahren (1873).](https://doi.org/10.1007/bf01442866)

### Excluding the empty graph keeps \|E\| = \|V\| − 1 true for every tree

**Remember:** Requiring a tree to have at least one vertex excludes K₀ so every finite tree satisfies \|E\| = \|V\| − 1.

*Rules out counterexamples.* Rank \#1722. MSC 05C05 (Trees). arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A tree is a connected graph with no cycles that has at least one vertex. So the graph with no vertices, though vacuously connected, is not a tree.

**Problem.** Every finite tree with n vertices has exactly n − 1 edges.

**How the definition helps.** The graph with no vertices has zero edges, not −1, so including it would break the formula. A nonempty tree has a root, and each other vertex has one edge toward it (our own). This counts every edge exactly once.

**Wikipedia:** [Tree (graph theory)](https://en.wikipedia.org/wiki/Tree_%28graph_theory%29), [Null graph](https://en.wikipedia.org/wiki/Null_graph). It says: “the order-zero graph (graph with no vertices) is generally not considered to be a tree: while it is vacuously connected as a graph”

**Sources:**

- [Frank Harary and Ronald C. Read, Is the null-graph a pointless concept?, in Graphs and Combinatorics, Lecture Notes in Mathematics 406 (1974) 37–44](https://doi.org/10.1007/bfb0066433)

### Counting monochromatic cliques in a random coloring bounds Ramsey numbers

**Remember:** Coloring edges uniformly at random gives expected monochromatic cliques &lt; 1, proving R(k, k) grows exponentially.

*True by definition.* Rank \#1966. MSC 05D10 (Ramsey theory), 05D40. arXiv math.CO. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Color each pair of n vertices red or blue independently, with equal chances. A bad set is a set of k vertices whose m = k(k − 1)/2 edges all share one color.

**Problem.** For n ≥ k ≥ 2, let m = k(k − 1)/2. If (n choose k) &lt; 2ᵐ⁻¹, some red-blue coloring of the pairs of n vertices has no bad set.

**How the definition helps.** Each k-set is bad with probability 2/2ᵐ, so the expected number of bad sets is (n choose k)2¹⁻ᵐ, which is below one (our own). Some coloring therefore has no bad set.

**Wikipedia:** [Probabilistic method](https://en.wikipedia.org/wiki/Probabilistic_method). It says: “Color each edge independently with probability 1/2 of being red and 1/2 of being blue.”

**Sources:** none listed.

### Elementary symmetric polynomials give Viète's formulas at once

**Remember:** Defining eₖ as the degree-k part of ∏(1 + rᵢ) reads polynomial coefficients straight off the roots.

*True by definition.* Rank \#1276. MSC 05E05 (Symmetric functions and generalizations), 12D05. arXiv math.CO, math.AC. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The elementary symmetric polynomial eₖ of n variables r₁, …, rₙ is the sum of the products of all choices of k of them. It is the degree-k part of (1 + r₁) ⋯ (1 + rₙ).

**Problem.** Let a complex polynomial of degree n have leading coefficient 1 and roots r₁, …, rₙ, each listed as often as it occurs. Its coefficient k places below the leading term is (−1)ᵏeₖ(r₁, …, rₙ).

**How the definition helps.** In (x − r₁) ⋯ (x − rₙ), the term k places below the top takes −rᵢ from k factors, giving (−1)ᵏeₖ (our own). The fundamental theorem of algebra supplies the factorization.

**nLab:** [elementary symmetric polynomial](https://ncatlab.org/nlab/show/elementary+symmetric+polynomial). It says: “Equivalently these are the degree-k summands in the polynomial (1+X₁)(1+X₂) ⋯ (1+Xₙ)”

**Paper or page:** [Elementary Symmetric Function/Examples/Monic Polynomial](https://proofwiki.org/wiki/Elementary_Symmetric_Function/Examples/Monic_Polynomial). It says: “has coefficients which are parity operators times an elementary symmetric function”

**Sources:** none listed.

### Additive size makes ordinary generating functions multiply

**Remember:** Packing size-n counts into ∑ aₙxⁿ turns pairing additive combinatorial structures into power-series multiplication.

*Makes the theorem clean to state or prove.* Rank \#2223. MSC 05A15 (Exact enumeration problems, generating functions). arXiv math.CO. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** An ordinary generating function records the number of objects of size n as the coefficient of xⁿ, where sizes are nonnegative integers. An ordered pair gets the sum of its two sizes, so its power of x is the product of its members’ powers.

**Problem.** The series for ordered pairs is the product of the two classes’ series if both have finite counts at each size. For cumulative totals of a counting sequence with series A(x), the series is A(x)/(1 − x).

**How the definition helps.** Grouping pairs by their first size gives exactly the coefficient rule for multiplying series (our own). For cumulative totals, pair each object with a filler integer j ≥ 0 that makes up the remaining size. The fillers have series 1/(1 − x).

**Wikipedia:** [Symbolic method (combinatorics)](https://en.wikipedia.org/wiki/Symbolic_method_%28combinatorics%29). It says: “The product of two combinatorial classes A and B is specified by defining the size of an ordered pair as the sum of the sizes of the elements in the pair.”

**Sources:** none listed.

### Weighting by 1/n! turns labeled products into exponential series multiplication

**Remember:** Dividing size-n counts by n! in ∑ aₙxⁿ/n! absorbs binomial label splits so labeled products multiply.

*True by definition.* Rank \#20. MSC 05A15 (Exact enumeration problems, generating functions), 05A10. arXiv math.CO. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** If a(n) is the finite number of structures on a set of n labels, its exponential generating function sums a(n)xⁿ/n! over n ≥ 0. The factorials make the product of two such series carry the binomial coefficient (n choose k) that chooses labels.

**Problem.** Multiplying two exponential generating functions counts ordered pairs of structures on disjoint label sets that together use all labels.

**How the definition helps.** The coefficient of xⁿ/n! in the product is the sum of (n choose k)a(k)b(n − k), since n!/(k!(n − k)!) appears (our own). This counts choices of k labels for the first structure, then each structure independently.

**nLab:** [generating function](https://ncatlab.org/nlab/show/generating+function). It says: “exponential generating functions (EGFs) apply to unordered sets (whose elements may be distinguished by having different labels).”

**Paper or page:** [Product of Exponential Generating Functions](https://proofwiki.org/wiki/Product_of_Exponential_Generating_Functions). It says: “∀ n ∈ ℤ≥₀: cₙ = ∑ₖ∈ℤ (n choose k) aₖ bₙ₋ₖ”

**Sources:** none listed.

### Cycle index turns Pólya's color-inventory theorem into substitution

**Remember:** Averaging cycle-length monomials over a group lets Pólya count colorings up to symmetry by substituting weight sums.

*Makes the theorem clean to state or prove.* Rank \#2542. MSC 05A15 (Exact enumeration problems, generating functions), 05E18, 20B05. arXiv math.CO. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The cycle index of a finite group that permutes a finite set of positions is a polynomial in variables u₁, u₂, …. For each group element, form the product of one factor uⱼ for each of its cycles of length j. The cycle index is the average of these products over the group.

**Problem.** Give each of finitely many colors a variable, and substitute the sum of the jth powers of these variables for uⱼ in the cycle index. In the result, each coefficient counts the colorings up to symmetry with the color totals given by its exponents.

**How the definition helps.** A coloring fixed by a group element is constant on each of its cycles, so a cycle of length j takes one color for all j positions. So substituting the sum of jth powers counts the fixed colorings by their color totals (our own). Burnside’s lemma then counts classes as the average number of fixed colorings.

**Wikipedia:** [Pólya enumeration theorem](https://en.wikipedia.org/wiki/P%C3%B3lya_enumeration_theorem). It says: “the function φ is constant on every cycle q of g.”

**Sources:** none listed.

### Function fibers explain the Stirling expansion of powers

**Remember:** Grouping function inputs into nonempty fibers expands xⁿ directly as ∑ S(n, k) x(x − 1)⋯(x − k + 1).

*Makes the theorem clean to state or prove.* Rank \#3812. MSC 05A10 (Factorials, binomial coefficients, combinatorial functions), 05A18. arXiv math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A fiber of a function is the set of inputs with one given output. A function on n inputs amounts to a partition of the inputs into nonempty fibers, plus distinct outputs, one for each fiber.

**Problem.** For n ≥ 0, xⁿ is the sum over 0 ≤ k ≤ n of S(n,k) x(x − 1)⋯(x − k + 1), where the empty product is 1. Here S(n,k) counts partitions of n inputs into k nonempty blocks.

**How the definition helps.** For a positive integer x, a partition into k blocks has x(x − 1)⋯(x − k + 1) choices of distinct outputs. Summing over partitions counts all xⁿ functions (our own). Equality at every positive integer makes the two polynomials equal.

**Wikipedia:** [Stirling numbers of the second kind](https://en.wikipedia.org/wiki/Stirling_numbers_of_the_second_kind). It says: “the numbers that arise when one expresses powers of an indeterminate x in terms of the falling factorials”

**Paper or page:** [Stirling Numbers of the Second Kind/Examples/5th Power](https://proofwiki.org/wiki/Stirling_Numbers_of_the_Second_Kind/Examples/5th_Power). It says: “x⁵ = x⁵̲ + 10 x⁴̲ + 25 x³̲ + 15 x²̲ + x¹̲”

**Sources:** none listed.

### The tree function −W(−x) lets Lagrange inversion count rooted trees

**Remember:** Inverting w ↦ w·eʷ gives T(x) = x·e<sup>T(x)</sup>, so Lagrange inversion immediately yields nⁿ⁻¹ rooted labelled trees.

*True by definition.* Rank \#1301. MSC 05A15 (Exact enumeration problems, generating functions), 05C05, 30B10. arXiv math.CO, math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Lambert W function is the inverse of the map w ↦ w·exp(w), so W(x)·exp(W(x)) = x. Near x = 0 exactly one branch is analytic with W(0) = 0: the principal branch. The tree function is T(x) = −W(−x). It satisfies T = x·exp(T).

**Problem.** For \|x\| &lt; 1/e the principal branch is W(x) = ∑ (−n)ⁿ⁻¹xⁿ/n! = x − x² + (3/2)x³ − (8/3)x⁴ + ⋯, summed over n ≥ 1, and the radius of convergence is exactly 1/e. So T(x) = ∑ nⁿ⁻¹xⁿ/n!, and nⁿ⁻¹ is the number of rooted trees on the vertices 1, …, n. Dividing by the n choices of root gives Cayley's formula nⁿ⁻² for trees on n labelled vertices.

**How the definition helps.** W is an inverse function, so Lagrange's inversion theorem gives each coefficient in one line. If w = x·g(w) with g(0) ≠ 0, the coefficient of xⁿ in w is 1/n times the coefficient of wⁿ⁻¹ in g(w)ⁿ. Here g(w) = exp(−w), so the coefficient is (1/n)·(−n)ⁿ⁻¹/(n − 1)! = (−n)ⁿ⁻¹/n! (our own calculation). The equation T = x·exp(T) also says what T counts: a rooted tree is a root, giving the factor x, with a set of rooted trees attached, giving exp(T) for series of the form ∑ cₙxⁿ/n!. The ratio test gives the radius 1/e. The work is in Lagrange's theorem and in the rule that 'a set of' becomes exp.

**Wikipedia:** [Lambert W function](https://en.wikipedia.org/wiki/Lambert_W_function). It says: “Cayley's formula states that the number of tree graphs on n labeled vertices is nⁿ⁻², so that the number of trees with a designated root vertex is nⁿ⁻¹.”

**Sources:**

- [R. M. Corless, G. H. Gonnet, D. E. G. Hare, D. J. Jeffrey and D. E. Knuth, On the Lambert W function, Advances in Computational Mathematics 5 (1996), 329–359](https://doi.org/10.1007/BF02124750)

### A unique dominant pole pins down rational coefficient asymptotics

**Remember:** Requiring a single pole ρ nearest zero makes all other poles exponentially smaller, giving \[zⁿ\]A(z) \~ Cρ⁻ⁿn<sup>m−1</sup>/(m−1)!.

*Rules out counterexamples.* Rank \#6567. MSC 05A16 (Asymptotic enumeration). arXiv math.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The poles of a rational generating function A(z) are the zeros of its denominator after cancellation. A dominant pole is one nearest zero, and it is unique when every other pole is strictly farther away.

**Problem.** Let ρ be the unique dominant pole, of order m, and let C = lim as z → ρ of (1−z/ρ)ᵐ A(z). The nth coefficient is asymptotic to Cρ⁻ⁿnᵐ⁻¹/(m−1)!.

**How the definition helps.** A pole ρ contributes terms of size about \|ρ\|⁻ⁿ, so the other poles are exponentially smaller. Partial fractions and the binomial series give the leading term at ρ (our own). A tie can fail, since 1/(1 − z²) has poles ±1 and coefficients alternating between 1 and 0.

**Paper or page:** [Trees with flowers: A catalog of integer partition and integer composition trees with their asymptotic analysis](https://arxiv.org/abs/2402.16111v2). It says: “Suppose that f(z) has a single dominant singularity at α &gt; 0 which is a pole of order r ≥ 1.”

**Sources:**

- [Philippe Flajolet and Robert Sedgewick, Analytic Combinatorics, Theorem IV.9 and Note IV.26](https://ac.cs.princeton.edu/40complex/)

### Partitions in an m × n box make Gaussian binomials nonnegative polynomials

**Remember:** Summing q<sup>\|λ\|</sup> over partitions fitting in an m × n box makes the q-binomial coefficient manifestly a nonnegative polynomial.

*True by definition.* Rank \#9163. MSC 05A30 (q-calculus and related topics), 05A17. arXiv math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For integers m, n ≥ 0, the Gaussian binomial adds qˢ for each partition in an m × n box, where s is the partition’s size. A partition fits the box when it has at most m parts, each at most n.

**Problem.** The Gaussian binomial coefficient is a polynomial with nonnegative integer coefficients. It is unchanged when m and n are swapped.

**How the definition helps.** Each coefficient counts the partitions of one size in the box, so it is a nonnegative integer. Transposing each partition’s diagram swaps the box dimensions, giving the symmetry (our own). The usual quotient agrees through the shared recurrence and boundary values.

**Wikipedia:** [Gaussian binomial coefficient](https://en.wikipedia.org/wiki/Gaussian_binomial_coefficient). It says: “Although the formula at first appears to be a rational function, it actually is a polynomial, because the division is exact in Z\[q\].”

**Sources:** none listed.

### Falling-factorial C(α, k) extends the binomial theorem to Newton's series

**Remember:** Defining C(α, k) = α(α − 1)⋯(α − k + 1)/k! for any complex α turns (1 + x)<sup>α</sup> into Newton's binomial series.

*Makes the theorem clean to state or prove.* Rank \#3679. MSC 05A10 (Factorials, binomial coefficients, combinatorial functions), 30B10. arXiv math.CO, math.CA. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** For any complex number α and nonnegative integer k, C(α,k) = α(α − 1)⋯(α − k + 1)/k!, a product of k factors falling by 1, divided by k!. The formula needs no counting, so α may be negative, fractional or complex.

**Problem.** For complex α and \|X\| &lt; 1, Newton’s binomial series gives (1 + X)ᵅ = ∑ₖ₌₀<sup>∞</sup> C(α,k) Xᵏ. The power uses the analytic branch with value 1 at X = 0.

**How the definition helps.** The falling product gives one coefficient formula for every complex α, so the series can be written at all. Newton’s binomial series theorem supplies the identity on \|X\| &lt; 1 (our own). For a nonnegative integer α, every coefficient with k &gt; α has the factor 0, so the series becomes the binomial formula.

**Wikipedia:** [Binomial coefficient](https://en.wikipedia.org/wiki/Binomial_coefficient). It says: “If α is a nonnegative integer n, then all terms with k &gt; n are zero, and the infinite series becomes a finite sum, thereby recovering the binomial formula.”

**Sources:** none listed.

### Counting k-cycle permutations gives the Stirling first-kind recurrence

**Remember:** Defining c(n, k) as k-cycle permutations of n items makes placing element n yield c(n, k) = (n−1)c(n−1, k) + c(n−1, k−1).

*True by definition.* Rank \#6777. MSC 05A10 (Factorials, binomial coefficients, combinatorial functions). arXiv math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The unsigned Stirling number c(n,k) counts the permutations of n elements with exactly k cycles, where a fixed element counts as a cycle of length one.

**Problem.** For integers n ≥ 1 and k ≥ 1, c(n + 1,k) = n c(n,k) + c(n,k − 1).

**How the definition helps.** A new element either forms a cycle alone, which adds a cycle, or goes right after one of the n old elements in its cycle, which keeps the count. Deleting the new element gives back the old permutation in both cases. So c(n + 1,k) = n c(n,k) + c(n,k − 1).

**Wikipedia:** [Stirling numbers of the first kind](https://en.wikipedia.org/wiki/Stirling_numbers_of_the_first_kind). It says: “We prove the recurrence relation using the definition of Stirling numbers in terms of permutations with a given number of cycles”

**Sources:** none listed.

### Counting descents makes Eulerian symmetry a reversal

**Remember:** Defining A(n, k) by permutations with k descents swaps descents with rises on reversal, giving A(n, k) = A(n, n−1−k).

*True by definition.* Rank \#7226. MSC 05A05 (Permutations, words, matrices), 05A10. arXiv math.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A descent of a permutation is a position whose next entry is smaller, and a rise is a position whose next entry is larger. The Eulerian number A(n,k) counts the permutations of 1 through n with exactly k descents.

**Problem.** For n ≥ 1 and 0 ≤ k &lt; n, A(n,k) equals A(n,n − 1 − k).

**How the definition helps.** Reversing a permutation turns its descents into rises and its rises into descents. Each of the n − 1 adjacent positions is one or the other, so k descents become n − 1 − k, and reversing twice gives back the original. Starting instead from the coefficients in Worpitzky’s identity would first require proving that they count descents (our own).

**Wikipedia:** [Eulerian number](https://en.wikipedia.org/wiki/Eulerian_number). It says: “Fully reversing a permutation with k ascents creates another permutation in which there are n-k-1 ascents.”

**Sources:** none listed.

### Matroids are exactly where the greedy algorithm always works

**Remember:** Adding the exchange axiom to a hereditary family characterizes precisely when greedy finds a maximum basis.

*Makes the theorem clean to state or prove.* Rank \#149. MSC 05B35 (Combinatorial aspects of matroids and geometric lattices). arXiv math.CO, cs.DS. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A matroid on a finite set is a nonempty family of subsets, called independent sets, that is closed under subsets and has the augmentation property. Augmentation says that if A and B are independent and \|A\| &lt; \|B\|, some x ∈ B ∖ A makes A ∪ {x} independent. The greedy algorithm on a family of sets adds, at each step, the heaviest element that keeps the set in the family.

**Problem.** Take a nonempty family of subsets of a finite set, closed under subsets. The greedy algorithm finds a maximum-weight member for every choice of nonnegative weights exactly when the family is a matroid.

**How the definition helps.** For every w, augmentation gives the greedy set at least as many elements of weight at least w as any independent set (our own explanation). So its total weight is largest (our own). If augmentation fails, some nonnegative weights make the greedy algorithm pick a worse set. The matroid greedy theorem proves both directions.

**Wikipedia:** [Matroid](https://en.wikipedia.org/wiki/Matroid). It says: “no matter how the sets are weighted, the greedy algorithm finds a maximum-weight set in the family, then F must be the family of independent sets of a matroid.”

**Sources:**

- [Jack Edmonds, Matroids and the greedy algorithm, Mathematical Programming (1971)](https://doi.org/10.1007/BF01584082)
- [Hassler Whitney, On the abstract properties of linear dependence, American Journal of Mathematics 57 (1935) 509–533](https://doi.org/10.2307/2371182)

### Basis complements give every matroid a dual without planarity

**Remember:** Defining dual bases as complements E ∖ B extends planar graph duality to every matroid, graphic or not.

*Makes the theorem clean to state or prove.* Rank \#426. MSC 05B35 (Combinatorial aspects of matroids and geometric lattices), 05C10, 51D10. arXiv math.CO. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A matroid on a finite set E is a nonempty family of subsets of E, called bases, with the exchange property. Exchange says that for bases B, C and e ∈ B ∖ C, some f ∈ C ∖ B makes (B ∖ {e}) ∪ {f} a basis. The dual matroid has the complements E ∖ B as its bases.

**Problem.** Every finite matroid has a dual matroid. The cycle matroid of a finite graph, whose bases are the maximal forests, has a dual that is a cycle matroid exactly when the graph is planar.

**How the definition helps.** Complements of bases satisfy the exchange property, so every matroid has a dual (our own account). Whitney's planarity criterion says the dual of a cycle matroid is the cycle matroid of some graph exactly when the graph is planar. Then the dual graph of a plane drawing gives the dual matroid.

**Wikipedia:** [Dual matroid](https://en.wikipedia.org/wiki/Dual_matroid), [Matroid](https://en.wikipedia.org/wiki/Matroid). It says: “The dual of a graphic matroid is itself graphic if and only if the underlying graph is planar; the matroid of the dual of a planar graph is the same as the dual of the matroid of the graph.”

**Sources:**

- [Hassler Whitney, On the abstract properties of linear dependence, American Journal of Mathematics 57 (1935) 509–533](https://doi.org/10.2307/2371182)
- [Hassler Whitney, Non-separable and planar graphs, Transactions of the American Mathematical Society 34 (1932) 339–362](https://doi.org/10.1090/S0002-9947-1932-1501641-2)

### Doubly stochastic matrices form the Birkhoff polytope of permutations

**Remember:** Taking nonnegative matrices with all row and column sums equal to 1 makes permutation matrices the exact extreme points.

*Makes the theorem clean to state or prove.* Rank \#2489. MSC 05B20 (Combinatorial aspects of matrices (incidence, Hadamard, etc.)), 52B12, 15B51. arXiv math.CO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** An n × n matrix is doubly stochastic if all entries are nonnegative real numbers and every row and column sums to 1. The set of all n × n doubly stochastic matrices is the Birkhoff polytope B<sub>n</sub>.

**Problem.** Birkhoff–von Neumann theorem: the extreme points of the Birkhoff polytope B<sub>n</sub> are precisely the n! permutation matrices, so every doubly stochastic matrix is a convex combination of permutation matrices.

**How the definition helps.** Nonnegative entries with unit row and column sums turn fractional assignments into a convex polytope whose faces force Hall's matching condition (our own). Peeling off a permutation matrix supported on positive entries by induction decomposes any doubly stochastic matrix.

**Wikipedia:** [Birkhoff polytope](https://en.wikipedia.org/wiki/Birkhoff_polytope). It says: “The Birkhoff polytope has n! vertices, one for each permutation on n items. This follows from the Birkhoff–von Neumann theorem, which states that the extreme points of the Birkhoff polytope are the permutation”

**Sources:**

- G. Birkhoff, Tres observaciones sobre el álgebra lineal, Univ. Nac. Tucumán Rev. Ser. A 5 (1946) 147–151

### Requiring incomplete blocks makes Fisher's inequality true

**Remember:** Forbidding full-set blocks (k &lt; v) makes r &gt; λ, so MMᵀ is positive definite of rank v and Fisher's b ≥ v follows.

*Rules out counterexamples.* Rank \#885. MSC 05B05 (Combinatorial aspects of block designs). arXiv math.CO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A balanced incomplete block design puts v points into b blocks of size k, with 1 ≤ k &lt; v, so no block holds every point. Each point lies in the same positive number r of blocks, and each pair of distinct points lies in exactly λ blocks.

**Problem.** Fisher's inequality: a balanced incomplete block design has at least as many blocks as points, b ≥ v.

**How the definition helps.** Because no block is complete, counting gives r(k − 1) = λ(v − 1), so r &gt; λ (our own proof). Then the incidence matrix M has MMᵀ = (r − λ)I + λJ, with J all ones, which is positive definite of rank v, so b ≥ v. A single block holding all v points, with v &gt; 1, breaks the bound.

**Wikipedia:** [Fisher's inequality](https://en.wikipedia.org/wiki/Fisher%27s_inequality), [Block design](https://en.wikipedia.org/wiki/Block_design). It says: “(To avoid degenerate examples, it is also assumed that v &gt; k, so that no block contains all the elements of the set.”

**Sources:**

- [R. A. Fisher, An examination of the different possible solutions of a problem in incomplete blocks, Annals of Eugenics 10 (1940) 52–75](https://doi.org/10.1111/j.1469-1809.1940.tb02237.x)

### Simple matroids correspond one-to-one with geometric lattices

**Remember:** Banning loops and parallel pairs makes singletons lattice atoms, bijecting simple matroids with geometric lattices.

*Rules out counterexamples. Confidence: medium.* Rank \#3744. MSC 05B35 (Combinatorial aspects of matroids and geometric lattices). arXiv math.CO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A finite matroid is simple if every set of one or two elements is independent, so it has no loops and no parallel pairs. A flat is a set whose rank grows when any outside element is added. The flats, ordered by inclusion, form the lattice of flats.

**Problem.** The flats of a simple matroid form a geometric lattice: a finite semimodular lattice in which every element is a join of atoms. Every geometric lattice arises in this way from exactly one simple matroid, up to isomorphism.

**How the definition helps.** In a simple matroid each single element is a flat of rank one, so the elements are the atoms of the lattice. So the matroid can be read back from the lattice, and the two constructions are inverse. A loop lies in every flat, and parallel elements lie in the same flats, so the lattice cannot see them (our own explanation). So a non-simple matroid cannot be recovered from its lattice.

**Wikipedia:** [Geometric lattice](https://en.wikipedia.org/wiki/Geometric_lattice). It says: “These two constructions, of a simple matroid from a lattice and of a lattice from a matroid, are inverse to each other”

**Sources:**

- [G. Birkhoff, Abstract linear dependence and lattices, American Journal of Mathematics 57 (1935) 800–804](https://doi.org/10.2307/2371015)

### Disjoint Hamming balls characterize perfect codes hitting the packing bound

**Remember:** Packing disjoint radius-t Hamming balls proves the sphere-packing bound and defines perfect codes as exact tilings.

*True by definition.* Rank \#4303. MSC 05B40 (Combinatorial aspects of packing and covering), 94B25. arXiv math.CO, cs.IT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In the space of length-n words over a q-ary alphabet with Hamming distance, a t-error-correcting code C has minimum distance at least 2t + 1, so the Hamming balls of radius t around codewords are pairwise disjoint. C is a perfect code if those balls partition the entire space.

**Problem.** Hamming's sphere-packing bound limits \|C\| ≤ q<sup>n</sup> / ∑<sub>i=0</sub><sup>t</sup> C(n, i)(q − 1)<sup>i</sup>, with equality precisely for perfect codes; over prime-power alphabets, the only nontrivial perfect codes have the parameters of Hamming or Golay codes (Tietäväinen–van Lint theorem).

**How the definition helps.** Minimum distance 2t + 1 makes radius-t balls disjoint by the triangle inequality, so counting words inside the union of balls gives the bound in one line (our own). Equality means the balls tile the Hamming space exactly, forcing Lloyd's polynomial divisibility conditions.

**Wikipedia:** [Hamming bound](https://en.wikipedia.org/wiki/Hamming_bound). It says: “the Hamming bound is a limit on the parameters of an arbitrary block code: it is also known as the sphere-packing bound or the volume bound from an interpretation in terms of packing balls in the Hamming metric into the space of all possible words. A code that attains the Hamming bound is said to be a perfect code.”

**Sources:**

- J. H. van Lint, Introduction to Coding Theory (3rd ed., 1999)

### Local matching rules make Penrose tiles force non-periodicity

**Remember:** Local edge-matching rules on two shapes force unique inflation hierarchy and rule out any periodic plane tiling.

*True by definition.* Rank \#1741. MSC 05B45 (Combinatorial aspects of tessellation and tiling problems), 52C23. arXiv math.CO, math.MG. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A set of prototiles is aperiodic if copies of them can tile the plane without gaps or overlaps, yet no tiling they form has any nonzero translational symmetry. Penrose tilings use two shapes (such as kites and darts, or thick and thin rhombi) equipped with local edge-matching rules.

**Problem.** Every valid Penrose tiling of the plane is non-periodic, and the ratio of thick to thin rhombi (or kites to darts) in any tiling equals the irrational golden ratio φ = (1 + √5)/2.

**How the definition helps.** The matching rules force tiles to group uniquely into larger inflated copies of the same two shapes, so any translation symmetry would survive infinite inflation and shrink to zero or force a rational tile ratio (our own). Building local rules that enforce unique composition is the heart of Penrose's construction.

**Wikipedia:** [Penrose tiling](https://en.wikipedia.org/wiki/Penrose_tiling). It says: “The original form of Penrose tiling used tiles of four different shapes, but this was later reduced to only two shapes: either two different rhombi, or two different quadrilaterals called kites and darts. The Penrose tilings are obtained by constraining the ways in which these shapes are allowed to fit together in a way that avoids periodic tiling.”

**Sources:**

- B. Grünbaum, G. C. Shephard, Tilings and Patterns (1987)

### Orthogonal ±1 rows make Hadamard matrices attain maximum determinant

**Remember:** Requiring ±1 entries with pairwise orthogonal rows makes HHᵀ = nI, hitting Hadamard's determinant bound n<sup>n/2</sup>.

*True by definition.* Rank \#1878. MSC 05B20 (Combinatorial aspects of matrices (incidence, Hadamard, etc.)), 15B34, 51E05. arXiv math.CO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Hadamard matrix of order n is an n × n matrix H with entries in {+1, −1} whose rows are pairwise orthogonal, equivalently HHᵀ = nIₙ.

**Problem.** Every n × n Hadamard matrix attains the maximum possible absolute determinant n<sup>n/2</sup> among all n × n real matrices with entries in \[−1, 1\], and its columns are also pairwise orthogonal.

**How the definition helps.** Each row has Euclidean length √n, so Hadamard's inequality \|det(H)\| ≤ ∏‖rᵢ‖ = n<sup>n/2</sup> holds with equality precisely when rows are orthogonal (our own). Moreover HHᵀ = nI forces H⁻¹ = Hᵀ/n, so HᵀH = nI gives column orthogonality immediately (our own).

**Wikipedia:** [Hadamard matrix](https://en.wikipedia.org/wiki/Hadamard_matrix). It says: “Equivalently, a Hadamard matrix has maximal determinant among matrices with entries of absolute value less than or equal to 1 and so is an extremal solution of Hadamard's maximal determinant problem.”

**Sources:**

- J. Hadamard, Résolution d'une question relative aux déterminants, Bull. Sci. Math. 17 (1893) 240–246

### Finite field slopes give a full set of orthogonal Latin squares

**Remember:** Defining q − 1 squares by ax + y over 𝔽<sub>q</sub> turns orthogonality into solving two distinct linear equations.

*True by definition.* Rank \#7975. MSC 05B15 (Orthogonal arrays, Latin squares, Room squares). arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let F be the field of q elements. For each nonzero a in F, the slope square of a has rows and columns labelled by F and holds ax + y in cell (x, y).

**Problem.** For each prime power q, the q − 1 slope squares are Latin, with each symbol once in every row and column. They are pairwise orthogonal: for any two of them, every ordered symbol pair occurs in exactly one cell.

**How the definition helps.** Fixing symbols s and t in the slope squares of a and b gives the linear equations ax + y = s and bx + y = t. These have exactly one solution when a ≠ b, which is orthogonality (our own). Within one square, fixing x or y makes ax + y take every value once as the other varies, because a ≠ 0. A field of q elements exists for each prime power q.

**Wikipedia:** [Mutually orthogonal Latin squares](https://en.wikipedia.org/wiki/Mutually_orthogonal_Latin_squares). It says: “exists whenever q is a prime or prime power.”

**Sources:** none listed.

### Square incidence makes even symmetric designs have square order

**Remember:** Square v×v incidence matrices give (det M)² = k²(k − λ)<sup>(v−1)</sup>, forcing k − λ to be a square whenever v is even.

*True by definition.* Rank \#7326. MSC 05B05 (Combinatorial aspects of block designs), 05B20. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A symmetric 2-design has v points and v blocks of size k, with 2 ≤ k &lt; v, and each pair of distinct points lies in λ blocks. Its order is k − λ, and its square 0–1 incidence matrix M has an integer determinant.

**Problem.** A symmetric 2-design with an even number v of points has an order k − λ that is a perfect square.

**How the definition helps.** The square (det M)² equals det(MMᵀ) = k²(k − λ)ᵛ⁻¹, read off from the eigenvalues of MMᵀ (our own proof). MMᵀ has k on the diagonal and λ elsewhere, so it has eigenvalue k² on constant vectors and k − λ with multiplicity v − 1. For even v the exponent v − 1 is odd, so k − λ must itself be a square.

**Paper or page:** [Invariants of Quadratic Forms and applications in Design Theory](https://arxiv.org/abs/2308.06008v2). It says: “If v is even then k − λ is the square of an integer.”

**Sources:**

- [S. Chowla and H. J. Ryser, Combinatorial problems (1950), Theorem 3](https://doi.org/10.4153/CJM-1950-009-8)

### Viewing a Latin square as triples makes every conjugate Latin

**Remember:** Encoding a Latin square as n² triples with no two agreeing twice lets any coordinate permutation stay a Latin square.

*True by definition.* Rank \#3268. MSC 05B15 (Orthogonal arrays, Latin squares, Room squares). arXiv math.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Latin square of order n is a set of n² triples (row, column, symbol) with entries from 1 to n. No two distinct triples agree in two positions. A conjugate applies one permutation of the three positions to every triple.

**Problem.** Every conjugate of a Latin square is a Latin square.

**How the definition helps.** The rule treats the three positions alike, so permuting them keeps it (our own proof). Each pair of positions then takes each of its n² value pairs exactly once. Reading the first two positions as a cell gives a table with each symbol once per row and column.

**Wikipedia:** [Latin square](https://en.wikipedia.org/wiki/Latin_square). It says: “Altogether there are 6 possibilities including "do nothing", giving us 6 Latin squares called the conjugates (also parastrophes) of the original square.”

**Sources:** none listed.

### Missing-symbol degrees give Ryser's Latin rectangle completion test

**Remember:** Joining rows to missing symbols turns Ryser's count ≥ r + s − n into Kőnig edge-coloring by n − s matchings.

*True by definition.* Rank \#7633. MSC 05B15 (Orthogonal arrays, Latin squares, Room squares), 05D15. arXiv math.CO. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** An r × s Latin rectangle on n symbols is an r × s array in which no symbol repeats in a row or a column. Its missing-symbol graph is the bipartite graph that joins each row to each symbol missing from that row.

**Problem.** Take an r × s Latin rectangle on n symbols, with 1 ≤ r, s ≤ n. It extends to an n × n Latin square exactly when each symbol occurs at least r + s − n times.

**How the definition helps.** The threshold says each symbol is missing from at most n − s rows, so the graph has maximum degree n − s (our own proof). Each row has exactly n − s edges, so Kőnig's edge-colouring theorem splits the edges into n − s matchings that each cover every row. Each matching is a valid new column, and the resulting r × n rectangle always completes to a square. A symbol missing from more rows cannot enter all of them in n − s columns.

**Paper or page:** [Latin cubes with disjoint subcubes of two orders](https://arxiv.org/abs/2511.06768v1). It says: “Then L can be extended to an n × n latin square if and only if N(i) ≥ r + s − n for all i ∈ \[n\].”

**Sources:** none listed.

### Levi graphs turn point–line configurations into girth-six bipartite graphs

**Remember:** Encoding points and lines as a bipartite graph turns unique-line incidence into girth ≥ 6 and duality into a swap.

*True by definition.* Rank \#7449. MSC 05B30 (Other designs, configurations), 05C62. arXiv math.CO. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The Levi graph of a point–line configuration is the bipartite graph with one vertex per point, one vertex per line, and an edge joining each incident point–line pair.

**Problem.** Every biregular bipartite graph of girth at least six is the Levi graph of an abstract configuration, and swapping its two color classes produces the dual configuration.

**How the definition helps.** A 4-cycle in the Levi graph is precisely two distinct points joined by two distinct lines, so banning 4-cycles captures the linear incidence axiom at once (our own). Projective duality becomes swapping the two parts of the bipartition.

**Wikipedia:** [Levi graph](https://en.wikipedia.org/wiki/Levi_graph). It says: “The Levi graph of a system of points and lines usually has girth at least six: Any 4-cycles would correspond to two lines through the same two points. Levi graphs of configurations are biregular, and every biregular graph with girth at least six can be viewed as the Levi graph of an abstract configuration.”

**Sources:**

- B. Grünbaum, Configurations of Points and Lines (2009)

### Parallel classes become points in projective completion

**Remember:** Adding one point at infinity per parallel direction and one line at infinity turns any affine plane into a projective plane.

*True by definition.* Rank \#3225. MSC 05B25 (Combinatorial aspects of finite geometries), 05B05. arXiv math.CO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In an affine plane of order n, parallel lines form n + 1 classes, called directions. The projective completion adds one new point per direction, lying on every line of that direction, and one new line made of all the new points.

**Problem.** Every finite affine plane of order n ≥ 2 extends to a projective plane of order n. In the extension, any two lines meet once and any two points determine one line.

**How the definition helps.** Parallel lines now meet at the new point of their direction, and other lines already met once (our own proof). Each old point lies on one line of each direction, so it joins each new point once, and the new line joins any two new points. Each completed line has n + 1 points.

**Wikipedia:** [Affine plane (incidence geometry)](https://en.wikipedia.org/wiki/Affine_plane_%28incidence_geometry%29). It says: “each of whose points is that point at infinity where an equivalence class of parallel lines meets.”

**Sources:** none listed.

### Corner concatenation of fixed polyominoes forces exponential growth

**Remember:** Fixing polyomino orientation makes corner-to-corner gluing injective, so A<sub>m+n</sub> ≥ A<sub>m</sub> A<sub>n</sub> yields Klarner's constant.

*True by definition.* Rank \#5803. MSC 05B50 (Polyominoes), 05A16. arXiv math.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A fixed polyomino of size n is an edge-connected union of n unit grid squares considered distinct up to translation only (not rotation or reflection). Its upper-right square is the rightmost square in its top row, and its bottom-left square is the leftmost square in its bottom row.

**Problem.** Klarner's theorem: the number A<sub>n</sub> of fixed n-ominoes satisfies A<sub>n+m</sub> ≥ A<sub>n</sub> A<sub>m</sub>, so the growth constant λ = lim<sub>n→∞</sub> A<sub>n</sub><sup>(1/n)</sup> exists and is finite.

**How the definition helps.** Because rotations are forbidden, attaching the bottom-left square of an m-omino immediately above or right of the upper-right square of an n-omino never overlaps and uniquely determines both pieces (our own). Thus A<sub>n+m</sub> ≥ A<sub>n</sub> A<sub>m</sub>, and Fekete's supermultiplicative lemma guarantees that A<sub>n</sub><sup>(1/n)</sup> converges to a limit λ.

**Wikipedia:** [Polyomino](https://en.wikipedia.org/wiki/Polyomino). It says: “Define the upper-right square to be the rightmost square in the uppermost row of the polyomino. Define the bottom-left square similarly. Then, the upper-right square of any polyomino of size n can be attached to the bottom-left square of any polyomino of size m to produce a unique (n+m)-omino.”

**Sources:**

- D. A. Klarner, Cell growth problems, Canad. J. Math. 19 (1967) 851–863

### Subspace incidence builds a projective plane over every finite field

**Remember:** Taking 1D subspaces of 𝔽<sub>q</sub>³ as points and 2D subspaces as lines makes linear algebra satisfy all projective axioms.

*True by definition. Confidence: medium.* Rank \#1401. MSC 05B25 (Combinatorial aspects of finite geometries), 05B05. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The projective plane over the field F of q elements has the one-dimensional subspaces of F³ as points and the two-dimensional subspaces as lines. A point lies on a line when the line contains it.

**Problem.** For each prime power q, the projective plane over the field of q elements has q + 1 points on each line. Two points lie on exactly one line, two lines meet in exactly one point, and some four points have no three on a line.

**How the definition helps.** Joining and meeting become span and intersection, so linear algebra in three dimensions gives both axioms (our own). Two distinct points span a two-dimensional subspace, and two distinct two-dimensional subspaces of F³ meet in a one-dimensional subspace. A two-dimensional subspace has q² − 1 nonzero vectors, and dividing by the q − 1 scalars gives q + 1 points per line. The three coordinate axes and the span of (1, 1, 1) are four points with no three in one plane.

**nLab:** [projective plane](https://ncatlab.org/nlab/show/projective+plane). It says: “As the set of lines through the origin in F³”

**Sources:** none listed.

### Square incidence matrices make symmetric designs closed under duality

**Remember:** When a 2-design has v = b, its square incidence matrix M commutes with J, so Mᵀ defines the dual symmetric design.

*True by definition.* Rank \#9461. MSC 05B05 (Combinatorial aspects of block designs), 05B20. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A symmetric 2-design has v points and v blocks, each block of size k, and each pair of distinct points lies in λ blocks. Its dual swaps the roles of points and blocks, which transposes the square 0–1 incidence matrix M.

**Problem.** For 2 ≤ k &lt; v, the dual of a symmetric 2-design is a symmetric 2-design with the same parameters. In particular, any two distinct blocks meet in λ points.

**How the definition helps.** Blocks meet as MᵀM says, so it suffices to show MᵀM = MMᵀ (our own proof). MMᵀ = (k − λ)I + λJ, with J all ones, is invertible because k &gt; λ, so M is invertible. All row and column sums are k, so M commutes with J, and MᵀM = M⁻¹(MMᵀ)M = MMᵀ.

**Wikipedia:** [Block design](https://en.wikipedia.org/wiki/Block_design). It says: “in a symmetric design every two distinct blocks meet in λ points.”

**Sources:** none listed.

### Room squares schedule every pair once across rows and columns

**Remember:** Packing unordered pairs into an n×n grid with each symbol once per row and column simultaneously schedules rounds and venues.

*True by definition.* Rank \#8799. MSC 05B15 (Orthogonal arrays, Latin squares, Room squares). arXiv math.CO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Room square of side n is an n × n array on n + 1 symbols where every cell is empty or holds an unordered pair, every symbol appears once in each row and once in each column, and every unordered pair appears in exactly one cell.

**Problem.** A Room square of side n exists if and only if n is an odd positive integer other than 3 or 5 (Mullin–Wallis theorem).

**How the definition helps.** Because each row and column contains every symbol exactly once, rows act as tournament rounds and columns act as venues with every pair playing once (our own). Checking n = 3 or 5 directly shows no placement avoids a clash, while recursive starter-adder constructions build all other odd orders.

**Wikipedia:** [Room square](https://en.wikipedia.org/wiki/Room_square). It says: “Each cell of the array is either empty or contains an unordered pair from the set of symbols Each symbol occurs exactly once in each row and column of the array Every unordered pair of symbols occurs in exactly one cell of the array.”

**Sources:**

- W. D. Wallis, A. P. Street, J. S. Wallis, Combinatorics: Room Squares, Sum-Free Sets, Hadamard Matrices (1972)

### Orthogonal arrays turn the n − 1 bound on orthogonal Latin squares into a count

**Remember:** Stacking cell coordinates and symbols into an orthogonal array lets relabeling count at most n − 1 orthogonal squares.

*True by definition.* Rank \#3906. MSC 05B15 (Orthogonal arrays, Latin squares, Room squares). arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The orthogonal array of a set of mutually orthogonal Latin squares of order n has one row for each cell. The row lists the row of the cell, its column and its symbol in each square.

**Problem.** A collection of mutually orthogonal Latin squares of order n has at most n − 1 squares when n ≥ 2.

**How the definition helps.** The Latin rule and orthogonality say any two columns show each ordered pair once, so two distinct array rows agree in at most one column. Fix one array row: each column gives n − 1 other rows agreeing with it there, and these rows are all distinct (our own count). So c columns need c(n − 1) ≤ n² − 1, giving c ≤ n + 1. Two columns hold the coordinates, which leaves at most n − 1 squares.

**Wikipedia:** [Mutually orthogonal Latin squares](https://en.wikipedia.org/wiki/Mutually_orthogonal_Latin_squares). It says: “every ordered pair of symbols appears in exactly one row of A”

**Sources:** none listed.

### Third-point products turn Steiner triple systems into quasigroups

**Remember:** Defining x ⋆ y as the unique third point in the triple with x, y makes coordinatewise products build larger systems.

*True by definition. Confidence: medium.* Rank \#11488. MSC 05B07 (Triple systems), 05B05. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In a Steiner triple system, each pair of distinct points lies in exactly one triple. Write x ⋆ y for the third point of the triple of x and y, and put x ⋆ x = x. The product of two such systems applies ⋆ in each coordinate of a pair, with triples {x, y, x ⋆ y} for distinct pairs x and y.

**Problem.** The product of any two Steiner triple systems is a Steiner triple system on the product of their point sets.

**How the definition helps.** Checking the Steiner rule for product triples reduces to identities in each coordinate (our own proof). There x ⋆ x = x, x ⋆ y = y ⋆ x and x ⋆ (x ⋆ y) = y hold. So x ⋆ y differs from x and from y when x ≠ y. Any two points of a triple give back the third, so each pair lies in exactly one triple.

**nLab:** [Steiner system](https://ncatlab.org/nlab/show/Steiner+system). It says: “such that every l-element subset of S is in precisely one block.”

**Sources:** none listed.

### Residual networks with reverse arcs make max-flow min-cut immediate

**Remember:** Adding reverse arcs of capacity f(u,v) in the residual network turns no augmenting path into a saturated minimum cut.

*True by definition.* Rank \#971. MSC 05C21 (Flows in graphs), 90C35, 68W05. arXiv math.CO, cs.DS. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Given a flow f on a directed network with capacities c(u, v), the residual network keeps every arc with positive residual capacity c<sub>f</sub>(u, v) = c(u, v) − f(u, v), including reverse arcs that cancel existing flow.

**Problem.** In every finite flow network, the maximum flow value from source s to sink t equals the minimum capacity of an s–t cut.

**How the definition helps.** When no s-to-t augmenting path remains in the residual network, let S be the vertices reachable from s (our own). No forward arc leaves S with spare capacity and no reverse arc enters S with positive flow, so flow across (S, V ∖ S) equals cut capacity (our own).

**Wikipedia:** [Ford–Fulkerson algorithm](https://en.wikipedia.org/wiki/Ford%E2%80%93Fulkerson_algorithm), [Max-flow min-cut theorem](https://en.wikipedia.org/wiki/Max-flow_min-cut_theorem). It says: “The residual network Gf(V,Ef) is defined to be the network with capacity cf(u,v)=c(u,v)−f(u,v). Notice that it can happen that a flow from v to u is allowed in the residual network, though disallowed in the original network: if f(u,v)&gt;0 and c(v,u)=0 then cf(v,u)=c(v,u)−f(v,u)=f(u,v)&gt;0.”

**Sources:**

- L. R. Ford Jr. and D. R. Fulkerson, Maximal flow through a network, Canadian Journal of Mathematics 8 (1956) 399–404

### Reduced incidence matrices turn Kirchhoff's determinant into tree counts

**Remember:** Dropping one row of incidence matrix B makes maximal square minors ±1 on spanning trees and 0 else, via Cauchy–Binet.

*True by definition.* Rank \#1353. MSC 05C50 (Graphs and linear algebra (matrices, eigenvalues, etc.)), 05C05, 94C15. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Orient each edge of a graph. The reduced incidence matrix B has one column per edge, with −1 in the row of its tail and +1 in the row of its head. It has one row per vertex, except one chosen vertex whose row is left out.

**Problem.** For a finite simple graph with n ≥ 2 vertices, det(BBᵀ) is the number of spanning trees, the trees that contain every vertex and use only graph edges.

**How the definition helps.** Any n − 1 columns of B have determinant ±1 if their edges form a spanning tree, and 0 otherwise (our own). Cauchy–Binet writes det(BBᵀ) as the sum of the squared determinants over all choices of n − 1 columns, so it counts spanning trees (our own proof). A choice with a cycle has dependent columns. A spanning tree gives ±1 by expanding along a leaf that is not the deleted vertex.

**Wikipedia:** [Kirchhoff's theorem](https://en.wikipedia.org/wiki/Kirchhoff%27s_theorem). It says: “the Laplacian L can be factored into the product of the incidence matrix and its transpose”

**Sources:** none listed.

### Factoring the graph Laplacian L = BBᵀ proves PSD and counts components

**Remember:** Writing L = BBᵀ from an oriented incidence matrix makes xᵀLx = ∑(x<sub>u</sub> − x<sub>v</sub>)² ≥ 0 and ties ker(L) to components.

*True by definition.* Rank \#1521. MSC 05C50 (Graphs and linear algebra (matrices, eigenvalues, etc.)). arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Laplacian of a finite simple undirected graph is L = BBᵀ, where B is the incidence matrix of any orientation. The matrix B has one row per vertex and one column per edge, with +1 at one end of the edge and −1 at the other.

**Problem.** The real symmetric matrix L is positive semidefinite, meaning xᵀLx ≥ 0 for every real vector x. This quadratic form is the sum of (xᵤ − xᵥ)² over the edges uv.

**How the definition helps.** The number xᵀLx = xᵀBBᵀx is the squared length of Bᵀx, which is never negative, so L is positive semidefinite (our own). Each entry of Bᵀx is xᵤ − xᵥ for one edge uv, which gives the sum of squares (our own). Multiplying out BBᵀ recovers the usual degree-minus-adjacency matrix (our own).

**Wikipedia:** [Laplacian matrix](https://en.wikipedia.org/wiki/Laplacian_matrix). It says: “Even though the edges in this definition are technically directed, their directions can be arbitrary, still resulting in the same symmetric Laplacian \|v\| × \|v\| matrix L defined as L = BBᵀ”

**Sources:** none listed.

### Independent edges in G(n, p) make random graph properties show thresholds

**Remember:** Including each edge independently with probability p makes monotone graph properties couple smoothly across p.

*Makes the theorem clean to state or prove.* Rank \#959. MSC 05C80 (Random graphs (graph-theoretic aspects)), 60C05. arXiv math.CO, math.PR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Erdős–Rényi–Gilbert random graph G(n, p) has n labeled vertices and includes each of the C(n, 2) possible edges independently with probability p.

**Problem.** Every nontrivial monotone graph property has a threshold function p\*(n) separating almost-sure absence from almost-sure presence, and edge-count moments compute directly from independent indicators.

**How the definition helps.** Edge independence makes subgraph expectations factor into simple powers of p and enables coupling G(n, p₁) ⊆ G(n, p₂) for p₁ ≤ p₂ (our own). Bollobás–Thomason uses this product-space structure to prove every monotone property has a threshold (our own).

**Wikipedia:** [Erdős–Rényi model](https://en.wikipedia.org/wiki/Erd%C5%91s%E2%80%93R%C3%A9nyi_model). It says: “In the model introduced by Gilbert, also called the Erdős–Rényi–Gilbert model, each edge has a fixed probability of being present or absent, independently of the other edges.”

**Sources:**

- P. Erdős and A. Rényi, On random graphs I, Publicationes Mathematicae Debrecen 6 (1959) 290–297
- B. Bollobás, Random Graphs, Cambridge University Press (2001)

### Ramsey numbers make neighborhood peeling prove monochromatic cliques exist

**Remember:** Defining R(r,s) as the least N forcing red K<sub>r</sub> or blue K<sub>s</sub> lets one-vertex pigeonhole prove R(r,s) ≤ R(r−1,s)+R(r,s−1).

*True by definition.* Rank \#494. MSC 05C55 (Generalized Ramsey theory), 05D10. arXiv math.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For positive integers r and s, the Ramsey number R(r, s) is the least integer N such that every red–blue edge coloring of the complete graph K<sub>N</sub> contains either a red K<sub>r</sub> or a blue K<sub>s</sub>.

**Problem.** Ramsey's theorem: R(r, s) is finite for all r, s ≥ 1 and satisfies R(r, s) ≤ C(r + s − 2, r − 1); by Erdős's probabilistic bound, R(k, k) ≥ 2<sup>(k/2)</sup>.

**How the definition helps.** Fixing any vertex v in K<sub>a+b</sub>, pigeonhole gives either a red neighbors or b blue neighbors; setting a = R(r−1, s) and b = R(r, s−1) forces the needed clique inside that neighborhood by induction (our own). Narrowing the exponential gap between lower and upper bounds on R(k, k) remains a central open problem.

**Wikipedia:** [Ramsey's theorem](https://en.wikipedia.org/wiki/Ramsey%27s_theorem). It says: “Ramsey's theorem states that there exists a least positive integer R(r, s) for which every blue-red edge colouring of the complete graph on R(r, s) vertices contains a blue clique on r vertices or a red clique on s vertices.”

**Sources:**

- R. L. Graham, B. L. Rothschild, J. H. Spencer, Ramsey Theory (2nd ed., 1990)

### Edge subdivisions let just K₅ and K₃,₃ characterize planarity

**Remember:** Allowing edges to be subdivided into paths lets Kuratowski characterize all planar graphs by forbidding K₅ and K₃,₃.

*Makes the theorem clean to state or prove.* Rank \#220. MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory). arXiv math.CO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A subdivision replaces each edge of a graph by a path through new vertices, used by no other path. A subdivided K₅ (five vertices, all joined) or K₃,₃ (three joined to each of three) is a stretched copy that is still nonplanar.

**Problem.** A finite simple graph can be drawn without crossings exactly when it contains no subdivision of K₅ or K₃,₃ as a subgraph.

**How the definition helps.** Subdividing edges does not change planarity, so a stretched K₅ or K₃,₃ is still an obstruction, and Kuratowski's theorem finds one in every nonplanar graph. Plain subgraphs are not enough: subdividing every edge of K₃,₃ once gives a nonplanar graph with neither as a subgraph (our own example).

**nLab:** [planar graph](https://ncatlab.org/nlab/show/planar+graph). It says: “G is planar iff it does not contain a subgraph that is an edge subdivision of K₅ or K₃,₃”

**Sources:**

- [Casimir Kuratowski, Sur le problème des courbes gauches en Topologie (1930)](https://doi.org/10.4064/fm-15-1-271-283)

### Bipartite deficiency gives Hall's marriage theorem and matching size

**Remember:** Defining left deficiency as max(\|S\| − \|N(S)\|) turns Hall's marriage theorem into checking deficiency zero.

*Makes the theorem clean to state or prove.* Rank \#422. MSC 05C70 (Edge subsets with special properties (factorization, matching, partitioning, covering and packing, etc.)), 05C21. arXiv math.CO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The left deficiency d of a bipartite graph is the largest shortfall \|S\| − \|N(S)\| over all sets S of left vertices. Here N(S) is the set of neighbours of S. The empty set gives 0, so d ≥ 0.

**Problem.** In a finite bipartite graph with m left vertices, the largest matching, a set of edges with no shared endpoints, has m − d edges. It covers every left vertex exactly when d = 0.

**How the definition helps.** A set S with shortfall d leaves at least d of its vertices unmatched, so no matching has more than m − d edges. For the converse, give source and sink arcs capacity one and middle edges capacity m + 1 (our own flow proof). Then the cheapest cut with left set S on the source side costs m − \|S\| + \|N(S)\|, which is at least m − d. Integral max-flow min-cut gives a matching of size m − d.

**Wikipedia:** [Hall's marriage theorem](https://en.wikipedia.org/wiki/Hall%27s_marriage_theorem). It says: “The max-flow min-cut theorem”

**Paper or page:** [Hall's Marriage Theorem/Finite Set](https://proofwiki.org/wiki/Hall's_Marriage_Theorem/Finite_Set). It says: “There exists an injection f: I → Y such that”

**Sources:**

- [Philip Hall, On Representatives of Subsets (1935)](https://doi.org/10.1112/jlms/s1-10.37.26)

### Counting odd components characterizes graphs with perfect matchings

**Remember:** Counting odd-sized components of G − U pins down the exact obstruction to perfect matchings: odd(G − U) ≤ \|U\|.

*Makes the theorem clean to state or prove.* Rank \#1588. MSC 05C70 (Edge subsets with special properties (factorization, matching, partitioning, covering and packing, etc.)). arXiv math.CO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a vertex subset U of a finite graph G, an odd component of G − U is a connected component with an odd number of vertices; write odd(G − U) for their number.

**Problem.** Tutte's theorem: a finite graph G has a perfect matching if and only if odd(G − U) ≤ \|U\| for every vertex subset U ⊆ V(G).

**How the definition helps.** Necessity is immediate because every odd component of G − U must send at least one matching edge to U (our own). Sufficiency reduces to edge-maximal counterexamples where deleting universal vertices produces a clique-component violator (our own).

**Wikipedia:** [Tutte's theorem on perfect matchings](https://en.wikipedia.org/wiki/Tutte%27s_theorem_on_perfect_matchings). It says: “A graph, G = (V, E), has a perfect matching if and only if for every subset U of V, the subgraph G − U has at most \|U\| odd components (connected components having an odd number of vertices).”

**Sources:**

- W. T. Tutte, The factorization of linear graphs, Journal of the London Mathematical Society 22 (1947) 107–111

### Subtracting one from largest bag size gives trees treewidth one

**Remember:** Covering edges by tree-ordered vertex bags with width max\|bag\| − 1 makes trees have treewidth 1 and enables DP.

*True by definition.* Rank \#1840. MSC 05C83 (Graph minors), 05C75. arXiv math.CO, cs.DM. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A tree decomposition assigns vertex sets called bags to the nodes of a tree. Each graph vertex appears in a nonempty connected subtree of bags, and some bag contains both endpoints of each edge. Treewidth is the minimum, over decompositions, of the largest bag size minus one.

**Problem.** A finite simple graph with at least one edge has treewidth 1 exactly when it is a forest.

**How the definition helps.** A forest has a decomposition of width one (our own construction). Give each vertex of a rooted forest a bag with itself and its parent, link bags along edges, and join the root bags into a tree. Conversely, a graph of treewidth one has a vertex of degree at most one, found in a leaf bag. Deleting it and inducting shows the graph is a forest.

**Wikipedia:** [Treewidth](https://en.wikipedia.org/wiki/Treewidth), [Null graph](https://en.wikipedia.org/wiki/Null_graph). It says: “In this definition, the size of the largest set is diminished by one in order to make the treewidth of a tree equal to one.”

**Sources:**

- [N. Robertson and P. D. Seymour, Graph minors. III. Planar tree-width, Journal of Combinatorial Theory, Series B 36 (1984) 49–64](https://doi.org/10.1016/0095-8956(84)90013-3)
- [R. Halin, S-functions for graphs, Journal of Geometry 8 (1976) 171–186](https://doi.org/10.1007/BF01917434)

### Cayley graphs turn group structure into vertex-transitive symmetries

**Remember:** Joining each g ∈ G to gs for generators s ∈ S makes left multiplication a transitive group of graph automorphisms.

*True by definition.* Rank \#296. MSC 05C25 (Graphs and abstract algebra (groups, rings, fields, etc.)), 20F65. arXiv math.CO, math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given a group G and a generating subset S, the Cayley graph Γ(G, S) has vertex set G and an edge labeled s from g to gs for every g ∈ G and s ∈ S.

**Problem.** Left multiplication by G acts freely and transitively as color-preserving automorphisms of Γ(G, S), and graph distance equals word length in S.

**How the definition helps.** Because multiplication is associative, left-multiplying by h sends every edge (g, gs) to (hg, hgs) with the same label s, giving an automorphism by definition (our own). Transitivity on vertices makes every neighborhood look identical (our own).

**Wikipedia:** [Cayley graph](https://en.wikipedia.org/wiki/Cayley_graph). It says: “The set of edges of the Cayley graph and their color is preserved by this action: the edge (g,gs) is mapped to the edge (hg,hgs), both having color cs.”

**Sources:**

- A. Cayley, Desiderata and suggestions: No. 2. The theory of groups: graphical representation, American Journal of Mathematics 1 (1878) 174–176

### Vertex-cover complements give Gallai's identity and Kőnig's duality

**Remember:** Complementing a vertex cover leaves an independent set, giving α + τ = \|V\| immediately and Kőnig duality via LP.

*True by definition.* Rank \#1033. MSC 05C69 (Vertex subsets with special properties (dominating sets, independent sets, cliques, etc.)), 05C70. arXiv math.CO. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A vertex cover of a graph G is a vertex subset touching at least one endpoint of every edge; τ(G) is the minimum size of a vertex cover and α(G) is the maximum size of an independent set.

**Problem.** Gallai's identity states α(G) + τ(G) = \|V(G)\| for every graph G, and Kőnig's theorem states that in every bipartite graph the minimum vertex cover size τ(G) equals the maximum matching size ν(G).

**How the definition helps.** A set touches every edge precisely when its complement contains no edge, so complementing swaps minimum vertex covers with maximum independent sets immediately (our own). In bipartite graphs, total unimodularity of the incidence matrix makes the LP dual of vertex cover match integral matchings.

**Wikipedia:** [Vertex cover](https://en.wikipedia.org/wiki/Vertex_cover), [Kőnig's theorem (graph theory)](https://en.wikipedia.org/wiki/K%C5%91nig%27s_theorem_%28graph_theory%29). It says: “A set of vertices is a vertex cover if and only if its complement is an independent set. Consequently, the number of vertices of a graph is equal to its minimum vertex cover number plus the size of a maximum independent set.”

**Sources:**

- R. Diestel, Graph Theory (5th ed., 2017)

### Vertex splitting turns Menger's vertex theorem into max-flow min-cut

**Remember:** Splitting each internal vertex into a unit-capacity arc reduces Menger's disjoint paths vs separators to max-flow min-cut.

*True by definition.* Rank \#1862. MSC 05C40 (Connectivity), 05C21. arXiv math.CO. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The split network of a directed graph with n vertices splits each vertex other than s and t into an entrance and an exit. A gate, an arc of capacity one, runs from the entrance to the exit. Each edge from u to v becomes an arc of capacity n from the exit of u to the entrance of v (s and t serve as both).

**Problem.** Take distinct vertices s and t in a finite directed graph with no edge from s to t. The minimum number of internal vertices blocking all directed s-to-t paths equals the maximum number of such paths sharing only their ends.

**How the definition helps.** A gate of capacity one lets only one path through each vertex, so an integral flow is a family of internally disjoint paths (our own reduction). Cutting every gate costs less than n, so a minimum cut uses only gates and these form a blocking vertex set (our own argument). Integral max-flow min-cut then equates the two counts (our own account).

**Wikipedia:** [Menger's theorem](https://en.wikipedia.org/wiki/Menger%27s_theorem). It says: “equal to the maximum number of pairwise internally disjoint paths from x to y.”

**Sources:** none listed.

### Simplicity gives Vizing's Δ + 1 edge-coloring bound

**Remember:** Forbidding multi-edges caps multiplicity μ = 1, turning Δ + μ into Vizing's sharp Δ + 1 edge-coloring bound.

*Rules out counterexamples.* Rank \#4323. MSC 05C15 (Coloring of graphs and hypergraphs). arXiv math.CO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A simple graph has no loops and at most one edge between two vertices, so its largest edge multiplicity μ is at most 1. A proper edge colouring gives different colours to edges that share a vertex, and Δ is the largest degree.

**Problem.** Every simple graph has a proper edge colouring with Δ + 1 colours. More generally, a loopless multigraph with largest edge multiplicity μ needs at most Δ + μ colours.

**How the definition helps.** Simplicity stops many edges from crowding between few vertices, which is what forces extra colours. In Shannon's triangle, our own example, each edge of a triangle is doubled, so Δ = 4 but all six edges meet and six colours are needed. For simple graphs, the proof swaps colours along alternating paths.

**Wikipedia:** [Vizing's theorem](https://en.wikipedia.org/wiki/Vizing%27s_theorem). It says: “Vizing's theorem states that every simple undirected graph may be edge colored using a number of colors that is at most one larger than the maximum degree Δ of the graph.”

**Sources:**

- [C. E. Shannon, A theorem on coloring the lines of a network, Journal of Mathematics and Physics 28 (1949) 148–152](https://doi.org/10.1002/sapm1949281148)
- [C. Berge and J. C. Fournier, A short proof for a generalization of Vizing's theorem, Journal of Graph Theory 15 (1991) 333–336](https://doi.org/10.1002/jgt.3190150309)

### Reversible random walks make detailed balance diagonalize mixing

**Remember:** Detailed balance π(u)P(u,v) = π(v)P(v,u) makes graph walks self-adjoint, giving real eigenvalues and mixing bounds.

*True by definition.* Rank \#3369. MSC 05C81 (Random walks on graphs), 60J10. arXiv math.CO, math.PR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A random walk on a connected graph G with stationary distribution π is reversible if it satisfies detailed balance π(u)P(u, v) = π(v)P(v, u) for all u, v. For the simple random walk, π(v) = deg(v)/(2\|E\|) satisfies this identically.

**Problem.** Every reversible Markov chain has a real spectrum, and if it is irreducible and aperiodic its total variation distance to π decays exponentially in the spectral gap 1 − λ\_\*.

**How the definition helps.** Detailed balance means D<sup>(1/2)</sup> P D<sup>(−1/2)</sup> is symmetric (where D = diag(π)), so the spectral theorem diagonalizes P in an orthonormal basis with real eigenvalues (our own). Bounding the second-largest eigenvalue immediately bounds the mixing time t<sub>mix</sub>.

**Wikipedia:** [Markov chain](https://en.wikipedia.org/wiki/Markov_chain), [Markov chain mixing time](https://en.wikipedia.org/wiki/Markov_chain_mixing_time). It says: “A chain is said to be reversible if the reversed process is the same as the forward process (in distribution). a fundamental result about Markov chains is that a finite state irreducible aperiodic chain has a unique stationary distribution π”

**Sources:**

- D. A. Levin, Y. Peres, Markov Chains and Mixing Times (2nd ed., 2017)

### Strongly connected components collapse every digraph into a DAG

**Remember:** Quotienting a directed graph by mutual reachability collapses all cycles into vertices, leaving an acyclic condensation DAG.

*True by definition.* Rank \#3044. MSC 05C20 (Directed graphs (digraphs), tournaments), 05C85. arXiv math.CO, cs.DS. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Two vertices of a directed graph are mutually reachable if directed paths run in both directions between them; the equivalence classes are its strongly connected components (SCCs). Contracting each SCC to one vertex forms the condensation digraph.

**Problem.** The condensation of every finite directed graph is a directed acyclic graph (DAG), and all SCCs can be found in linear time O(\|V\| + \|E\|).

**How the definition helps.** A directed cycle in the condensation would make all components along that cycle mutually reachable, merging them into one SCC by maximality (our own). Thus every digraph factors cleanly into cyclic blocks ordered by a DAG, powering Tarjan's algorithm and linear-time 2-SAT.

**Wikipedia:** [Strongly connected component](https://en.wikipedia.org/wiki/Strongly_connected_component). It says: “If each strongly connected component is contracted to a single vertex, the resulting graph is a directed acyclic graph, the condensation of G. A directed graph is acyclic if and only if it has no strongly connected subgraphs with more than one vertex”

**Sources:**

- R. Tarjan, Depth-first search and linear graph algorithms, SIAM J. Comput. 1 (1972) 146–160

### Disk faces put surface embeddings in bijection with rotation systems

**Remember:** Requiring every face to be an open disk reduces orientable surface embeddings to cyclic half-edge orders at vertices.

*Makes the theorem clean to state or prove.* Rank \#2952. MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory), 05C62. arXiv math.CO, math.GT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** An embedding of a graph on a surface is cellular if every face is an open disk. A rotation system gives, at each vertex, a cyclic order of the edge ends at that vertex. The two ends of a loop count separately.

**Problem.** Cellular embeddings of a connected multigraph on closed oriented surfaces, up to orientation-preserving homeomorphism, correspond one-to-one to rotation systems. So a topological question becomes a question about permutations.

**How the definition helps.** Disk faces carry no topology of their own, so the surface is the graph with disks glued along the face boundaries that the rotation traces. Conversely, every rotation system traces closed face walks, and gluing disks to them gives a closed oriented surface. If a face could be an annulus or a punctured torus, one rotation system would fit many surfaces (our own remark).

**Wikipedia:** [Combinatorial map](https://en.wikipedia.org/wiki/Combinatorial_map), [Graph embedding](https://en.wikipedia.org/wiki/Graph_embedding). It says: “Every rotation scheme defines a unique 2-cell embedding of a connected multigraph on a closed oriented surface (up to orientation-preserving topological equivalence).”

**Sources:**

- [L. Heffter, Ueber das Problem der Nachbargebiete, Mathematische Annalen 38 (1891) 477–508](https://doi.org/10.1007/BF01203357)
- [J. R. Edmonds, A combinatorial representation for oriented polyhedral surfaces, Master's thesis, University of Maryland (1960)](https://hdl.handle.net/1903/24820)

### List coloring strengthens induction to make planar 5-coloring easy

**Remember:** Giving each vertex its own color list lets Thomassen strengthen the hypothesis and prove planar 5-coloring in one page.

*Makes the theorem clean to state or prove.* Rank \#5091. MSC 05C15 (Coloring of graphs and hypergraphs), 05C10. arXiv math.CO. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A list coloring assigns each vertex a color from its own prescribed list L(v) so adjacent vertices differ. A graph is k-choosable if every assignment of lists of size k admits a proper list coloring.

**Problem.** Every planar graph is 5-choosable, and in particular 5-colorable.

**How the definition helps.** Strengthening the claim to lists of size 5 inside, size 3 on the outer cycle, and two precolored adjacent boundary vertices makes the induction close cleanly without Kempe chains (our own). Deleting a boundary vertex and removing its two forbidden colors from neighbors preserves the list sizes (our own).

**Wikipedia:** [List coloring](https://en.wikipedia.org/wiki/List_coloring). It says: “ch(G) ≤ 5 if G is a planar graph.”

**Sources:**

- C. Thomassen, Every planar graph is 5-choosable, Journal of Combinatorial Theory, Series B 62 (1994) 180–181

### Prüfer sequences count labelled trees with prescribed degrees

**Remember:** Repeatedly recording the smallest leaf's neighbor bijects n-trees with length-(n−2) codes, proving Cayley's nⁿ⁻².

*True by definition.* Rank \#4324. MSC 05C05 (Trees), 05C30. arXiv math.CO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Prüfer sequence of a tree on vertices labelled 1 to n, with n ≥ 2, is built by repeating one step. The step records the neighbour of the smallest-labelled leaf and then deletes that leaf. The steps stop when two vertices remain.

**Problem.** Take n ≥ 2 labeled vertices with prescribed positive degrees d₁ through dₙ totaling 2n − 2. The number of trees with those degrees is (n − 2)! divided by the product of all (dᵢ − 1)!.

**How the definition helps.** Vertex i is recorded once for each edge it loses before its last, so it appears exactly dᵢ − 1 times in the sequence. Prüfer sequences correspond one-to-one to labelled trees on n vertices. So trees with degrees d₁ to dₙ match sequences of length n − 2 in which each i appears dᵢ − 1 times. Arranging these labels gives the multinomial coefficient (n − 2)! / ∏(dᵢ − 1)! (our own count).

**Wikipedia:** [Prüfer sequence](https://en.wikipedia.org/wiki/Pr%C3%BCfer_sequence). It says: “For each node set its degree to the number of times it appears in the sequence plus 1.”

**Sources:** none listed.

### The 𝔽<sub>2</sub> edge boundary map gives the cycle space dimension

**Remember:** Defining the cycle space as ker(∂) over 𝔽<sub>2</sub> applies rank–nullity to give dimension m − n + c immediately.

*True by definition.* Rank \#4052. MSC 05C38 (Paths and cycles), 05C50. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Regard the edge sets of a finite simple graph as vectors over the two-element field, with symmetric difference as addition. The boundary map sends an edge set to its set of odd-degree vertices. The cycle space is the kernel of the boundary map, the edge sets with even degree at every vertex.

**Problem.** A graph with m edges, n vertices and c connected components has a cycle space of dimension m − n + c.

**How the definition helps.** By rank–nullity, the dimension is m minus the rank of the boundary map (our own proof). Every boundary has an even number of vertices in each component, because the degrees in a component sum to an even number. Paths joining paired vertices give every such vertex set as a boundary. These are c independent conditions, so the rank is n − c.

**Wikipedia:** [Cycle space](https://en.wikipedia.org/wiki/Cycle_space). It says: “consists of the elements of the edge space that map to the zero element of the vertex space; these are exactly the Eulerian subgraphs.”

**Sources:**

- [O. Veblen, An application of modular equations in analysis situs, Annals of Mathematics 14 (1912) 86–94](https://doi.org/10.2307/1967604)

### Requiring &gt; 3 vertices in 3-connectivity makes Steinitz's theorem exact

**Remember:** Requiring \|V\| ≥ 4 in 3-connected graphs rules out K<sub>3</sub>, matching planar 3-connected graphs exactly to 3D polytope skeletons.

*Rules out counterexamples.* Rank \#2272. MSC 05C40 (Connectivity), 05C10, 52B10. arXiv math.CO, math.MG. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A graph is 3-connected if it has more than three vertices and stays connected after any two vertices are removed.

**Problem.** A finite simple graph is the graph of a three-dimensional convex polytope exactly when it is planar and 3-connected.

**How the definition helps.** The four-vertex minimum removes small graphs such as the triangle, which pass the deletion test yet are no polytope's graph (our own example). Steinitz's theorem then does the work in both directions for finite simple graphs.

**Wikipedia:** [Steinitz's theorem](https://en.wikipedia.org/wiki/Steinitz%27s_theorem). It says: “A graph is 3-connected if it has more than three vertices and, after the removal of any two of its vertices, any other pair of vertices remain connected by a path.”

**Sources:**

- [B. Grünbaum, Convex Polytopes, Graduate Texts in Mathematics 221, Springer (2003)](https://doi.org/10.1007/978-1-4613-0019-9)
- [E. Steinitz, Polyeder und Raumeinteilungen, Encyclopädie der mathematischen Wissenschaften, Band 3 (Geometrie), Teil IIIAB12 (1922) 1–139](https://gdz.sub.uni-goettingen.de/dms/load/img/?PPN=PPN360609767&DMDID=dmdlog203)

### De Bruijn graphs turn cyclic overlap sequences into Eulerian tours

**Remember:** Encoding length-n words as edges between (n−1)-overlaps turns de Bruijn sequence construction into an Euler tour.

*True by definition.* Rank \#4236. MSC 05C90 (Applications of graph theory), 05C45, 68R05. arXiv math.CO, cs.DM. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The n-dimensional De Bruijn graph B(m, n) over an m-symbol alphabet has all m<sup>n</sup> length-n strings as vertices and a directed edge from (t<sub>1</sub>, …, t<sub>n</sub>) to (t<sub>2</sub>, …, t<sub>n</sub>, s) for each symbol s, representing length-(n + 1) words.

**Problem.** For every m ≥ 2 and n ≥ 1, there exists a cyclic de Bruijn sequence of length m<sup>n</sup> containing every length-n word exactly once; in fact, B(m, n − 1) is Eulerian and its Euler tours correspond bijectively to de Bruijn sequences.

**How the definition helps.** Encoding each length-n word as an edge between its prefix and suffix makes every vertex have in-degree m equal to out-degree m and strong connectivity immediate (our own). Euler's theorem then guarantees a tour using every word once, replacing an NP-hard Hamiltonian search with linear-time Euler traversal.

**Wikipedia:** [De Bruijn graph](https://en.wikipedia.org/wiki/De_Bruijn_graph). It says: “Each De Bruijn graph is Eulerian and Hamiltonian. The Euler cycles and Hamiltonian cycles of these graphs (equivalent to each other via the line graph construction) are De Bruijn sequences.”

**Sources:**

- N. G. de Bruijn, A combinatorial problem, Proc. Kon. Ned. Akad. Wetensch. 49 (1946) 758–764

### Property B makes Erdős's random 2-coloring prove hypergraphs 2-colorable

**Remember:** Defining Property B as avoiding monochromatic edges lets a random 2-coloring union bound prove m(n) ≥ 2<sup>(n−1)</sup> at once.

*True by definition.* Rank \#7124. MSC 05C65 (Hypergraphs), 05C15. arXiv math.CO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A hypergraph (a family of subsets of a vertex set) has Property B, or is 2-colorable, if its vertices can be 2-colored so that no hyperedge is monochromatic.

**Problem.** Erdős's theorem (1963): every n-uniform hypergraph with fewer than 2<sup>(n−1)</sup> edges has Property B, so the minimum non-2-colorable size m(n) satisfies m(n) ≥ 2<sup>(n−1)</sup>.

**How the definition helps.** Under a uniformly random 2-coloring, each n-edge is monochromatic with probability 2<sup>(1−n)</sup>, so fewer than 2<sup>(n−1)</sup> edges have total bad probability strictly below 1 (our own). Hence a proper 2-coloring must exist without constructing one, launching the probabilistic method.

**Wikipedia:** [Property B](https://en.wikipedia.org/wiki/Property_B). It says: “Erdős (1963) proved that for any collection of fewer than 2n−1 sets of size n, there exists a 2-coloring in which all sets are bichromatic. The proof is simple: Consider a random coloring. The probability that an arbitrary set is monochromatic is 2−n+1.”

**Sources:**

- N. Alon, J. H. Spencer, The Probabilistic Method (4th ed., 2016)

### Allowing parallel edges makes deletion–contraction count spanning trees

**Remember:** Working in multigraphs keeps parallel edges after contraction, so t(G) = t(G − e) + t(G / e) counts trees with no exceptions.

*Makes the theorem clean to state or prove.* Rank \#3209. MSC 05C76 (Graph operations (line graphs, products, etc.)), 05C05, 05C31. arXiv math.CO. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** Contracting an edge merges its two ends into one vertex and keeps every other edge, even when this creates parallel edges or loops. So we work with multigraphs, which allow both.

**Problem.** The number of spanning trees satisfies t(G) = t(G minus e) + t(G contract e) for any edge e that is not a loop. The Tutte polynomial and the chromatic polynomial satisfy similar recursions.

**How the definition helps.** Spanning trees that avoid e are the spanning trees of G minus e. Those that use e match the spanning trees of G contract e, because every other edge is kept. For a triangle, deletion leaves one tree and contraction leaves two parallel edges, which give the other two trees (our own example).

**Wikipedia:** [Edge contraction](https://en.wikipedia.org/wiki/Edge_contraction), [Deletion–contraction formula](https://en.wikipedia.org/wiki/Deletion%E2%80%93contraction_formula), [Tutte polynomial](https://en.wikipedia.org/wiki/Tutte_polynomial). It says: “As defined below, an edge contraction operation may result in a graph with multiple edges even if the original graph was a simple graph.”

**Sources:**

- [W. T. Tutte, A contribution to the theory of chromatic polynomials, Canadian Journal of Mathematics 6 (1954) 80–91](https://doi.org/10.4153/CJM-1954-010-9)
- [W. T. Tutte, Graph-polynomials, Advances in Applied Mathematics 32 (2004) 5–9](https://doi.org/10.1016/S0196-8858(03)00041-1)

### Regular completion turns bipartite edge coloring into matchings

**Remember:** Padding a bipartite graph to Δ-regularity lets Hall's theorem peel Δ perfect matchings, giving Kőnig's Δ-edge-coloring.

*True by definition.* Rank \#1050. MSC 05C15 (Coloring of graphs and hypergraphs), 05C70. arXiv math.CO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A regular completion of a bipartite graph with maximum degree Δ adds vertices and edges until every vertex has degree Δ. Parallel edges are allowed. A perfect matching is a set of edges that takes exactly one edge at every vertex.

**Problem.** If a finite bipartite graph has maximum degree Δ, its edges can be colored with Δ colors so that incident edges have different colors. Fewer colors cannot suffice.

**How the definition helps.** Removing a perfect matching from a regular bipartite graph leaves a regular one, so Hall's theorem supplies Δ perfect matchings of the completion one after another (our own construction). These are Δ colour classes, and discarding the added edges leaves a proper Δ-colouring of the original graph. A vertex of degree Δ needs all Δ colours.

**Wikipedia:** [Graph coloring](https://en.wikipedia.org/wiki/Graph_coloring). It says: “equivalent to the problem of partitioning the edge set into k matchings.”

**Paper or page:** [Total coloring graphs with large minimum degree](https://arxiv.org/abs/2507.05548). It says: “Every bipartite multigraph G satisfies χ′(G) = Δ(G).”

**Sources:** none listed.

### Connectedness lets Brooks' theorem name its two exceptions

**Remember:** Requiring connectedness forces any (Δ+1)-chromatic piece to be all of G, leaving only complete graphs and odd cycles.

*Rules out counterexamples.* Rank \#5250. MSC 05C15 (Coloring of graphs and hypergraphs). arXiv math.CO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A graph is connected if a path joins every pair of vertices, so it is a single component. It is simple if it has no loops or repeated edges. Its maximum degree Δ is the largest number of neighbours of a vertex.

**Problem.** Brooks' theorem says that a connected simple graph needs Δ + 1 colours only when it is an odd cycle or a complete graph.

**How the definition helps.** Connectedness makes the exceptional component the whole graph, so the exceptions can be named. In our own example, K₄ plus an isolated vertex needs Δ + 1 colours but is neither complete nor an odd cycle. Brooks' theorem proves the bound for the other connected simple graphs.

**Paper or page:** [On Lattice Diameter Segments and A Discrete Borsuk Partition Problem](https://arxiv.org/abs/2508.20009). It says: “If G is a connected simple graph, then χ(G) ≤ Δ(G)+1, with equality if and only if G is an odd cycle or a complete graph.”

**Sources:**

- [Anouk E. Brose, Jesús A. De Loera, Gyivan Lopez-Campos, Antonio J. Torres, On Lattice Diameter Segments and A Discrete Borsuk Partition Problem, arXiv:2508.20009 (2025)](https://arxiv.org/abs/2508.20009)

### Transpose incidence maps make cut space orthogonal to cycle space

**Remember:** Writing cycle space as ker(B) and cut space as im(Bᵀ) over 𝔽<sub>2</sub> makes their orthogonality pure linear algebra.

*True by definition.* Rank \#5078. MSC 05C50 (Graphs and linear algebra (matrices, eigenvalues, etc.)), 05C38. arXiv math.CO. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Over the two-element field, the boundary matrix B sends each edge to the sum of its two endpoints. Its transpose Bᵀ sends a vertex set to the set of edges with exactly one end in it (our own). The cycle space is the kernel of B, and the cut space is the image of Bᵀ.

**Problem.** The cut and cycle spaces are orthogonal complements. An edge set lies in either space exactly when it meets every set in the other space in an even number of edges.

**How the definition helps.** Over any field, the kernel of B is the orthogonal complement of the image of Bᵀ, so the result is linear algebra (our own). The dot product of two edge sets counts their common edges modulo 2.

**Wikipedia:** [Cycle space](https://en.wikipedia.org/wiki/Cycle_space). It says: “the cycle space and the cut space of the graph (the family of edge sets that span the cuts of the graph) are the orthogonal complements of each other within the edge space.”

**Sources:** none listed.

### Sorted degree sequences make graph realizability peel one vertex at a time

**Remember:** Ordering degrees non-increasingly lets Havel–Hakimi link the top vertex to the next d<sub>1</sub> vertices and reduce size by one.

*True by definition.* Rank \#6067. MSC 05C07 (Vertex degrees). arXiv math.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A finite non-increasing sequence of nonnegative integers (d<sub>1</sub>, …, d<sub>n</sub>) is graphic if it is the degree sequence of a finite simple graph.

**Problem.** Havel–Hakimi theorem: (d<sub>1</sub>, d<sub>2</sub>, …, d<sub>n</sub>) is graphic if and only if removing d<sub>1</sub> and subtracting 1 from the next d<sub>1</sub> entries (and re-sorting) yields a graphic sequence of nonnegative integers.

**How the definition helps.** Sorting places the highest-degree vertices first, so if any realizing graph misses one of the top d<sub>1</sub> neighbors, a 2-edge switch swaps a lower-degree neighbor for a higher-degree one without changing degrees (our own). Repeating this peeling constructs a graph or finds a negative entry in polynomial time.

**Wikipedia:** [Havel–Hakimi algorithm](https://en.wikipedia.org/wiki/Havel%E2%80%93Hakimi_algorithm). It says: “Given a finite list of nonnegative integers in non-increasing order, is there a simple graph such that its degree sequence is exactly this list? The Havel–Hakimi algorithm constructs a special solution if a simple graph for the given degree sequence exists, or proves that one cannot find a positive answer.”

**Sources:**

- D. B. West, Introduction to Graph Theory (2nd ed., 2001)

### Simplicity makes Fáry's straight-line planar drawing theorem hold

**Remember:** Requiring simple graphs removes loops and parallel edges, the only obstructions to straight-line planar drawings.

*Rules out counterexamples.* Rank \#2009. MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory), 05C62. arXiv math.CO, cs.CG. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A simple graph has no loops and at most one edge between any two vertices, just as two points have one straight segment between them. A planar graph is one that can be drawn in the plane with no two edges crossing.

**Problem.** Every simple planar graph has a crossing-free drawing in which every edge is a straight line segment. So curved edges do not let more graphs be drawn.

**How the definition helps.** Simplicity removes the only graphs that plainly cannot be drawn straight (our own remark). Two parallel edges would be the same segment, and a loop cannot be a segment at all (our own remark). Every planar multigraph has a curved crossing-free drawing, so the theorem fails without the restriction.

**Wikipedia:** [Fáry's theorem](https://en.wikipedia.org/wiki/F%C3%A1ry%27s_theorem), [Planar graph](https://en.wikipedia.org/wiki/Planar_graph). It says: “Fáry's theorem states that any simple, planar graph can be drawn without crossings so that its edges are straight line segments.”

**Sources:**

- [S. K. Stein, Convex maps, Proceedings of the American Mathematical Society 2 (1951) 464–466](https://doi.org/10.1090/S0002-9939-1951-0041425-5)
- [W. T. Tutte, How to draw a graph, Proceedings of the London Mathematical Society 13 (1963) 743–767](https://doi.org/10.1112/plms/s3-13.1.743)

### Orienting every edge of K<sub>n</sub> forces a Hamiltonian path in every tournament

**Remember:** Orienting every edge of K<sub>n</sub> lets any new vertex splice into an existing path, proving Rédei's theorem by induction.

*True by definition.* Rank \#5172. MSC 05C20 (Directed graphs (digraphs), tournaments), 05C45. arXiv math.CO. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A tournament on n vertices is a directed graph obtained by assigning exactly one direction to each edge of the complete graph K<sub>n</sub>.

**Problem.** Rédei's theorem: every finite tournament has a directed Hamiltonian path (and in fact an odd number of them); moreover, every strongly connected tournament has a Hamiltonian cycle.

**How the definition helps.** Completeness gives a directed edge between a new vertex v and every vertex on an existing Hamiltonian path P (our own). If v neither beats the start nor loses to the end of P, some consecutive pair switches from losing to beating v, creating a slot to splice v directly into P.

**Wikipedia:** [Tournament (graph theory)](https://en.wikipedia.org/wiki/Tournament_%28graph_theory%29). It says: “a tournament is a directed graph with exactly one edge between each two vertices, in one of the two possible directions. Any tournament on a finite number n of vertices contains a Hamiltonian path, i.e., directed path on all n vertices (Rédei 1934).”

**Sources:**

- L. Rédei, Ein kombinatorischer Satz, Acta Litt. Sci. Szeged 7 (1934) 39–43

### Excluding K<sub>0</sub> from connected graphs makes the exponential formula work

**Remember:** Declaring the empty graph K<sub>0</sub> disconnected keeps C(0) = 0, so G(x) = exp(C(x)) counts labelled graphs cleanly.

*Rules out counterexamples.* Rank \#1304. MSC 05C40 (Connectivity), 05C30, 05A15. arXiv math.CO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A graph is connected if it has at least one vertex and any two vertices are joined by a path. So the empty graph K₀, with no vertices, is not connected.

**Problem.** Let G(x) be the sum of gₙxⁿ/n!, where gₙ counts the labelled graphs on n vertices, and let C(x) be the same series for connected graphs. Then G(x) = exp(C(x)).

**How the definition helps.** Every graph splits in exactly one way into a set of nonempty connected components, and exp(C(x)) counts such sets. Because K₀ is not connected, C(x) has no constant term, so exp(C(x)) is defined. If K₀ were connected, any number of empty components could be added, and the splitting would not be unique (our own remark). The empty graph appears once, as the set of zero components.

**Wikipedia:** [Exponential formula](https://en.wikipedia.org/wiki/Exponential_formula), [Null graph](https://en.wikipedia.org/wiki/Null_graph). It says: “or the definition of connected graphs has to be modified not to include K₀”

**Sources:**

- [R. P. Stanley, Enumerative Combinatorics, Volume 2, Cambridge University Press (1999)](https://doi.org/10.1017/CBO9780511609589)

### Vertex weights reduce Turán's edge bound to a quadratic maximum

**Remember:** Maximizing ∑ x<sub>u</sub> x<sub>v</sub> over the simplex lets Motzkin–Straus concentrate weight onto a clique, proving Turán's theorem.

*True by definition.* Rank \#5653. MSC 05C35 (Extremal problems in graph theory). arXiv math.CO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A weighting of a graph gives its vertices nonnegative weights that sum to one. The edge sum of a weighting adds the product of the two endpoint weights over all edges.

**Problem.** A simple graph on n vertices with no clique of r + 1 pairwise joined vertices has at most (1 − 1/r)n²/2 edges, for r ≥ 2.

**How the definition helps.** For two nonadjacent vertices, moving all weight from one onto the one with more neighbour weight never lowers the edge sum (our own proof). So some best weighting lives on a clique, which has at most r vertices, and there the edge sum is (1 − ∑ wᵢ²)/2 ≤ (1 − 1/r)/2 (our own). Uniform weights give an edge sum equal to the edge count divided by n², so the graph has at most (1 − 1/r)n²/2 edges (our own).

**Paper or page:** [An edge-spectral Erdős-Stone-Simonovits theorem and its stability](https://arxiv.org/abs/2508.15271v1). It says: “\\sum <sub>ij \\in E(G)</sub> x<sub>ix</sub><sub>j</sub> \\le \\frac{1}{2}\\left( 1- \\frac{1}{r} \\right).”

**Sources:**

- [T. Motzkin and E. Straus, Maxima for graphs and a new proof of a theorem of Turán (1965)](https://doi.org/10.4153/CJM-1965-053-6)

### Cartesian graph products turn adjacency into a Kronecker sum so eigenvalues add

**Remember:** Joining pairs differing in only one coordinate makes A(G □ H) = A(G) ⊗ I + I ⊗ A(H), so eigenvalues and distances simply add.

*True by definition.* Rank \#6023. MSC 05C76 (Graph operations (line graphs, products, etc.)), 05C50. arXiv math.CO. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Cartesian product G □ H has vertex set V(G) × V(H), with (u, v) adjacent to (u′, v′) if either u = u′ and vv′ ∈ E(H), or v = v′ and uu′ ∈ E(G).

**Problem.** The eigenvalues of G □ H are all pairwise sums λ<sub>i</sub> + μ<sub>j</sub> of eigenvalues of G and H, and distances satisfy d<sub>G □ H</sub>((u, v), (u′, v′)) = d<sub>G</sub>(u, u′) + d<sub>H</sub>(v, v′).

**How the definition helps.** Changing only one coordinate per edge writes the adjacency matrix as the Kronecker sum A(G) ⊗ I + I ⊗ A(H) (our own). Tensor products x ⊗ y of eigenvectors of G and H are therefore eigenvectors with summed eigenvalues λ + μ, giving the spectrum of hypercubes and grids at once.

**Wikipedia:** [Cartesian product of graphs](https://en.wikipedia.org/wiki/Cartesian_product_of_graphs). It says: “The adjacency matrix of the Cartesian graph product is therefore the Kronecker sum of the adjacency matrices of the factors.”

**Sources:**

- R. Hammack, W. Imrich, S. Klavžar, Handbook of Product Graphs (2nd ed., 2011)

### Restricted intermediate paths give Floyd–Warshall's recurrence

**Remember:** Defining d<sub>k</sub>(u,v) via internal vertices ≤ k splits optimal paths by whether they use k, yielding Floyd–Warshall at once.

*True by definition.* Rank \#2648. MSC 05C85 (Graph algorithms (graph-theoretic aspects)), 68W05. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Number the vertices of a finite directed graph with real edge weights and no negative cycles. The k-restricted distance dₖ(u, v) is the least cost of a walk from u to v whose interior vertices all have numbers at most k. An empty walk at a vertex is allowed, and the distance is infinity when no walk exists.

**Problem.** For every k ≥ 1 and all vertices u and v, dₖ(u, v) is the smaller of dₖ₋₁(u, v) and dₖ₋₁(u, k) + dₖ₋₁(k, v).

**How the definition helps.** A cheapest walk allowed once vertex k is available either avoids k inside it or passes through k (our own proof). With no negative cycles it can be taken as a path, which meets k once and splits there into two walks allowed before. Conversely, joining two such walks at k gives an allowed walk.

**Wikipedia:** [Floyd–Warshall algorithm](https://en.wikipedia.org/wiki/Floyd%E2%80%93Warshall_algorithm). It says: “using vertices only from the set {1,2,…,k} as intermediate points along the way.”

**Sources:**

- [Robert W. Floyd, Algorithm 97: Shortest Path (1962)](https://doi.org/10.1145/367766.368168)

### Vertex switching turns Harary's balance theorem into one sign flip

**Remember:** Multiplying edge signs by vertex signs s(u)s(v) makes a signed graph balanced iff one switching makes every edge positive.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#6071. MSC 05C22 (Signed and weighted graphs). arXiv math.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A signed graph gives each edge a sign +1 or −1 and is balanced if every cycle has sign product +1. Switching picks a sign s(v) at each vertex and multiplies the sign of each edge uv by s(u)s(v).

**Problem.** Harary's balance theorem: a signed graph is balanced exactly when some switching makes every edge positive. Equivalently, the vertices split into two parts, with negative edges exactly between the parts.

**How the definition helps.** Switching keeps balance, since each vertex sign enters a cycle product twice, and an all-positive graph is balanced. Conversely, in our own proof, switch so that a spanning forest is all positive, and balance forces every other edge positive on its fundamental cycle. The two classes of switching signs put exactly the original negative edges between them.

**Paper or page:** [Circular Game Coloring of Signed Graphs](https://arxiv.org/abs/2505.21586). It says: “There exists a switching function ζ : V → {+1,−1} such that the switched signature σᶻ satisfies σᶻ(e) = +1 for all e∈E”

**Sources:**

- [Pie Desire Ebode Atanhgana, Circular Game Coloring of Signed Graphs, arXiv:2505.21586 (2025)](https://arxiv.org/abs/2505.21586)

### Perfect elimination orders give optimal colorings of chordal graphs

**Remember:** Ordering vertices so later neighbors always form a clique makes backward greedy coloring match the clique number.

*True by definition.* Rank \#3313. MSC 05C17 (Perfect graphs), 05C15. arXiv math.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A graph is chordal if its vertices can be listed so that each vertex's later neighbours are pairwise adjacent, called a perfect elimination order. So each vertex forms a clique with its later neighbours.

**Problem.** The fewest colours needed for a proper colouring of a chordal graph is the size ω of its largest clique. A proper colouring gives adjacent vertices different colours.

**How the definition helps.** Colour greedily in reverse order: a vertex's coloured neighbours form a clique with it, so at most ω − 1 colours are blocked (our own proof). A clique of size ω needs ω colours. The perfect elimination ordering theorem matches this with the usual definition, a chord in every cycle of length at least four.

**Wikipedia:** [Chordal graph](https://en.wikipedia.org/wiki/Chordal_graph). It says: “an optimal coloring may be obtained by applying a greedy coloring algorithm to the vertices in the reverse of a perfect elimination ordering.”

**Sources:**

- [D. R. Fulkerson and O. A. Gross, Incidence matrices and interval graphs, Pacific Journal of Mathematics 15 (1965) 835–855](https://doi.org/10.2140/pjm.1965.15.835)
- [D. J. Rose, Triangulated graphs and the elimination process, Journal of Mathematical Analysis and Applications 32 (1970) 597–609](https://doi.org/10.1016/0022-247X(70)90282-9)

### Hamiltonian closure makes Ore's and Dirac's degree criteria immediate

**Remember:** Repeatedly joining nonadjacent pairs with deg(u)+deg(v) ≥ n preserves Hamiltonicity and turns Ore's graph into K<sub>n</sub>.

*True by definition.* Rank \#2374. MSC 05C45 (Eulerian and Hamiltonian graphs). arXiv math.CO. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** The Hamiltonian closure of a simple graph on n vertices is built by repeatedly joining two nonadjacent vertices whose current degrees sum to at least n. The joining stops when no such pair remains.

**Problem.** A finite simple graph on n ≥ 3 vertices has a Hamiltonian cycle, a cycle through every vertex, if every nonadjacent pair has degree sum at least n. In particular, minimum degree at least n⁄2 suffices.

**How the definition helps.** If every nonadjacent pair already has degree sum at least n, the closure is the complete graph, which has a Hamiltonian cycle for n ≥ 3 (our own deduction). The Bondy–Chvátal theorem says a graph is Hamiltonian exactly when its closure is. Minimum degree at least n⁄2 makes every degree sum at least n.

**Wikipedia:** [Hamiltonian path](https://en.wikipedia.org/wiki/Hamiltonian_path). It says: “A graph is Hamiltonian if and only if its closure is Hamiltonian.”

**Paper or page:** [Ore's Theorem](https://proofwiki.org/wiki/Ore's_Theorem), [Dirac's Theorem](https://proofwiki.org/wiki/Dirac's_Theorem). It says: “Then G is Hamiltonian.”

**Sources:**

- [J. A. Bondy and V. Chvátal, A method in graph theory (1976)](https://doi.org/10.1016/0012-365X(76)90078-9)

### Colorings as maps to K<sub>k</sub> make the Gallai–Roy theorem a composition

**Remember:** Viewing a k-coloring as a homomorphism G → K<sub>k</sub> aligns color ordering with directed path lengths in acyclic orientations.

*Makes the theorem clean to state or prove.* Rank \#5694. MSC 05C60 (Isomorphism problems in graph theory (reconstruction conjecture, etc.) and homomorphisms (subgraph embedding, etc.)), 05C15, 05C20. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A homomorphism of graphs is a vertex map that sends every edge to an edge. A k-colouring of a graph is a homomorphism to Kₖ, the complete graph on k vertices, so adjacent vertices get different colours.

**Problem.** A graph is k-colourable exactly when some orientation of it has no directed path with k + 1 vertices. This is the Gallai–Hasse–Roy–Vitaver theorem.

**How the definition helps.** Orient each edge from the smaller colour to the larger, so every directed path climbs through distinct colours and has at most k vertices (our own argument). Conversely, keep a maximal set of arcs with no directed cycle (our own). Colour each vertex by the largest number of vertices on a directed path of kept arcs that ends there (our own). The colours run from 1 to k, and maximality makes the two ends of every arc differ, so this is a map to Kₖ (our own).

**Wikipedia:** [Graph homomorphism](https://en.wikipedia.org/wiki/Graph_homomorphism). It says: “The k-colorings of G correspond exactly to homomorphisms from G to the complete graph Kₖ.”

**Sources:**

- [P. Hell and J. Nešetřil, Graphs and Homomorphisms, Oxford University Press (2004)](https://doi.org/10.1093/acprof:oso/9780198528173.001.0001)

### The extension property makes the countable random graph unique

**Remember:** Requiring a vertex joined to any finite U and avoiding disjoint finite V forces a back-and-forth isomorphism.

*Makes the theorem clean to state or prove.* Rank \#3546. MSC 05C63 (Infinite graphs), 03C15, 05C80. arXiv math.CO, math.LO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let U and V be disjoint finite sets of vertices of a graph. The extension property says that, for every such U and V, some other vertex is joined to all of U and to none of V. A Rado graph is a countably infinite graph with the extension property.

**Problem.** Join every pair in a countably infinite vertex set independently with the same probability p, where 0 &lt; p &lt; 1. With probability one the result is a Rado graph, and any two Rado graphs are isomorphic.

**How the definition helps.** Each pair U, V is one of countably many requests, and each outside vertex meets a request independently with the same positive probability (our own). So with probability one every request is met, and the random graph has the extension property (our own). A back-and-forth argument, using the property alternately in each graph, shows any two Rado graphs are isomorphic.

**Wikipedia:** [Rado graph](https://en.wikipedia.org/wiki/Rado_graph). It says: “The Rado graph is uniquely defined, among countable graphs, by an extension property that guarantees the correctness of this algorithm”

**Sources:**

- [P. Erdős and A. Rényi, Asymmetric graphs, Acta Mathematica Academiae Scientiarum Hungaricae 14 (1963) 295–315](https://doi.org/10.1007/BF01895716)
- [R. Rado, Universal graphs and universal functions, Acta Arithmetica 9 (1964) 331–340](https://doi.org/10.4064/aa-9-4-331-340)

### One-factorizations decompose even complete graphs into matching rounds

**Remember:** Partitioning edges into perfect matchings lets polygon rotation decompose K<sub>2n</sub> into 2n − 1 rounds at once.

*True by definition.* Rank \#4247. MSC 05C51 (Graph designs and isomorphic decomposition), 05C70. arXiv math.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A k-factor of a graph G is a spanning k-regular subgraph, and a k-factorization partitions the edge set of G into edge-disjoint k-factors. In particular, a 1-factor is a perfect matching, and a 1-factorization of a regular graph is a proper edge coloring with Δ colors.

**Problem.** Every complete graph K<sub>2n</sub> on an even number of vertices admits a 1-factorization into 2n − 1 perfect matchings (equivalent to a round-robin tournament schedule).

**How the definition helps.** Placing 2n − 1 vertices on a regular polygon and one vertex at the center turns each parallel class of chords plus the leftover radius into a 1-factor, and rotating sweeps every edge once (our own). The general 1-factorization conjecture for dense regular graphs was resolved asymptotically by Csaba–Kühn–Lo–Osthus–Treglown.

**Wikipedia:** [Graph factorization](https://en.wikipedia.org/wiki/Graph_factorization). It says: “A k-factor of a graph is a spanning k-regular subgraph, and a k-factorization partitions the edges of the graph into disjoint k-factors. In particular, a 1-factor is a perfect matching, and a 1-factorization of a k-regular graph is a proper edge coloring with k colors.”

**Sources:**

- W. D. Wallis, One-Factorizations (1997)

### Dual hypergraphs transpose incidence to swap hitting sets and edge covers

**Remember:** Transposing the incidence matrix swaps vertices and hyperedges, dualizing hitting sets into edge covers automatically.

*True by definition.* Rank \#1776. MSC 05C65 (Hypergraphs), 05B30. arXiv math.CO. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A hypergraph H = (X, E) allows edges to be arbitrary subsets of X. Its dual hypergraph H\* exchanges vertices and edges: each old vertex x becomes the edge of all old edges containing x, so the incidence matrix of H\* is the transpose of that of H.

**Problem.** Every hypergraph satisfies (H\*)\* ≅ H; a vertex transversal (hitting set) of H is precisely an edge cover of H\*, and a k-uniform hypergraph dualizes to a k-regular hypergraph.

**How the definition helps.** Dropping the graph restriction that edges have size 2 makes the category of hypergraphs closed under transposing the incidence matrix (our own). Every theorem about hitting sets or edge colorings instantly dualizes to one about edge covers or vertex colorings.

**Wikipedia:** [Hypergraph](https://en.wikipedia.org/wiki/Hypergraph). It says: “In mathematics, a hypergraph is a generalization of a graph in which an edge can join any number of vertices. Hypergraphs can be viewed as incidence structures. In particular, there is a bipartite "incidence graph" or "Levi graph" corresponding to every hypergraph”

**Sources:**

- C. Berge, Hypergraphs: Combinatorics of Finite Sets (1989)

### Maximal independent sets are automatically minimal dominating sets

**Remember:** Defining domination as touching every outside vertex makes an independent set dominating iff maximal: γ ≤ i ≤ α.

*True by definition.* Rank \#2711. MSC 05C69 (Vertex subsets with special properties (dominating sets, independent sets, cliques, etc.)). arXiv math.CO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A dominating set of a graph G is a vertex subset D such that every vertex outside D has a neighbor in D. An independent set has no edges between its vertices; γ(G), i(G), and α(G) are the minimum dominating, minimum independent dominating, and maximum independent set sizes.

**Problem.** An independent set is dominating if and only if it is a maximal independent set, and every maximal independent set is a minimal dominating set; hence γ(G) ≤ i(G) ≤ α(G).

**How the definition helps.** An independent set fails to dominate a vertex v precisely when v has no neighbor in it and can be added to enlarge the independent set (our own). Removing any vertex from an independent dominating set leaves that vertex with no neighbor in the set, proving minimality at once.

**Wikipedia:** [Dominating set](https://en.wikipedia.org/wiki/Dominating_set). It says: “Dominating sets are closely related to independent sets: an independent set is also a dominating set if and only if it is a maximal independent set, so any maximal independent set in a graph is necessarily also a minimal dominating set.”

**Sources:**

- T. W. Haynes, S. T. Hedetniemi, P. J. Slater, Fundamentals of Domination in Graphs (1998)

### Hydrogen-depleted molecular graphs turn Hückel orbital energies into eigenvalues

**Remember:** Deleting hydrogens leaves a carbon skeleton whose adjacency eigenvalues give Hückel π-energies and 4n + 2 aromaticity.

*True by definition.* Rank \#2517. MSC 05C92 (Chemical graph theory), 05C50. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The hydrogen-depleted molecular graph of a conjugated hydrocarbon has one vertex per carbon atom and one edge per carbon–carbon bond. In Hückel theory, the π-electron Hamiltonian matrix is αI + βA, where A is the adjacency matrix of this graph.

**Problem.** The Hückel π-molecular orbital energies of a conjugated hydrocarbon are α + βλ<sub>k</sub> for the eigenvalues λ<sub>k</sub> of its molecular graph; for cyclic C<sub>m</sub> rings, λ<sub>k</sub> = 2 cos(2πk/m) gives closed electron shells at 4n + 2 π-electrons (Hückel's rule).

**How the definition helps.** Approximating interactions to nearest bonded carbon neighbors makes the quantum secular matrix an affine shift of the adjacency matrix A (our own). Computing π-electron energy levels and predicting aromatic stability reduces immediately to graph spectral theory.

**Wikipedia:** [Molecular graph](https://en.wikipedia.org/wiki/Molecular_graph), [Hückel method](https://en.wikipedia.org/wiki/H%C3%BCckel_method). It says: “A hydrogen-depleted molecular graph or hydrogen-suppressed molecular graph is the molecular graph with hydrogen vertices deleted. The theory predicts the molecular orbitals for π-electrons in π-delocalized molecules, such as ethylene, benzene, butadiene, and pyridine. It provides the theoretical basis for Hückel's rule that cyclic, planar molecules or ions with 4n+2 π-electrons are aromatic.”

**Sources:**

- I. Gutman, O. E. Polansky, Mathematical Concepts in Organic Chemistry (1986)

### Vertex orderings make the greedy colouring bound immediate

**Remember:** Minimizing maximum earlier neighbors over vertex orders defines colouring number col(G), giving χ(G) ≤ col(G) greedily.

*True by definition.* Rank \#4688. MSC 05C15 (Coloring of graphs and hypergraphs). arXiv math.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The colouring number κ of a graph is the least integer such that some vertex order gives each vertex fewer than κ earlier neighbours.

**Problem.** A finite nonempty simple graph has a proper colouring with at most its colouring number of colours.

**How the definition helps.** Colour greedily in that order: each vertex has fewer than κ earlier neighbours, so one of κ colours is still free (our own proof). Using it keeps the colouring proper at every step.

**Wikipedia:** [Degeneracy (graph theory)](https://en.wikipedia.org/wiki/Degeneracy_%28graph_theory%29). It says: “By using a greedy coloring algorithm on an ordering with optimal coloring number, one can graph color a k-degenerate graph using at most k+1 colors.”

**Sources:**

- [P. Erdős and A. Hajnal, On chromatic number of graphs and set-systems, Acta Math. Acad. Sci. Hungar. 17 (1966) 61–99](https://doi.org/10.1007/BF02020444)
- [G. Szekeres and H. S. Wilf, An inequality for the chromatic number of a graph, Journal of Combinatorial Theory 4 (1968) 1–3](https://doi.org/10.1016/S0021-9800(68)80081-X)

### Graceful labelings enforce Rosa's parity test and cyclic decompositions

**Remember:** Labeling vertices in 0..m with edge differences 1..m yields Rosa's mod-4 test and cyclic decompositions of K<sub>2m+1</sub>.

*True by definition.* Rank \#7561. MSC 05C78 (Graph labelling (graceful graphs, bandwidth, etc.)), 05C51. arXiv math.CO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A graceful labeling (or β-labeling) of a graph with m edges assigns distinct integers in {0, 1, …, m} to its vertices so that the absolute endpoint differences \|f(u) − f(v)\| over all edges are precisely 1, 2, …, m.

**Problem.** Rosa's theorem: an Eulerian graph with m edges can be graceful only if m ≡ 0 or 3 (mod 4), and any graceful tree on m edges cyclically decomposes K<sub>2m+1</sub> into 2m + 1 edge-disjoint copies.

**How the definition helps.** In an Eulerian graph every vertex appears an even number of times in ∑ \|f(u) − f(v)\| = m(m + 1)/2, forcing m(m + 1)/2 to be even, i.e. m ≡ 0, 3 (mod 4) (our own). Shifting a graceful copy modulo 2m + 1 rotates each difference 1..m across every cyclic chord length exactly once.

**Wikipedia:** [Graceful labeling](https://en.wikipedia.org/wiki/Graceful_labeling). It says: “a graceful labeling of a graph with m edges is a labeling of its vertices with some subset of the integers from 0 to m inclusive, such that no two vertices share a label, and each edge is uniquely identified by the absolute difference between its endpoints, such that this magnitude lies between 1 and m inclusive.”

**Sources:**

- A. Rosa, On certain valuations of the vertices of a graph, Theory of Graphs (1967) 349–355

### Open ear decompositions build exactly the 2-connected graphs

**Remember:** Starting from a cycle and attaching internally disjoint paths between distinct vertices generates every 2-connected graph.

*Makes the theorem clean to state or prove.* Rank \#5377. MSC 05C40 (Connectivity). arXiv math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An open ear decomposition builds a graph from a cycle by adding paths, called ears, until every edge is used. Each ear hangs from two distinct vertices already present and has only new vertices inside.

**Problem.** A finite simple graph with at least three vertices is 2-connected exactly when it has an open ear decomposition. Here 2-connected means connected, and still connected after deleting any one vertex.

**How the definition helps.** An ear hung from two distinct vertices stays connected to the rest after any one vertex is deleted, so each step keeps the graph 2-connected. For the converse, start from a cycle in the graph (our own). Any part not yet covered attaches at two different vertices, because a single attachment would be a cut vertex (our own). A path through that part is the next ear, and a leftover edge is itself an ear.

**Wikipedia:** [Ear decomposition](https://en.wikipedia.org/wiki/Ear_decomposition). It says: “is 2-vertex-connected if and only if it has an open ear decomposition.”

**Sources:** none listed.

### The Wiener index splits on trees into edge-cut size products

**Remember:** Summing all pair distances makes each tree edge contribute n<sub>1</sub>(e)n<sub>2</sub>(e), so stars minimize and paths maximize W(T).

*True by definition.* Rank \#9361. MSC 05C09 (Graphical indices (Wiener index, Zagreb index, Randi? index, etc.)), 05C92. arXiv math.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Wiener index W(G) of a connected graph G is the sum of shortest-path distances d(u, v) over all unordered pairs of vertices {u, v}.

**Problem.** For any tree T on n vertices, W(T) = ∑<sub>e ∈ E(T)</sub> n<sub>1</sub>(e)·n<sub>2</sub>(e), where n<sub>1</sub>(e) and n<sub>2</sub>(e) are the sizes of the two components of T − e; hence (n − 1)² ≤ W(T) ≤ C(n + 1, 3), attained uniquely by the star and the path.

**How the definition helps.** In a tree every vertex pair has a unique path, so swapping the order of summation counts how many pairs are separated by each edge e, which is n<sub>1</sub>(e)·n<sub>2</sub>(e) (our own). Since n<sub>1</sub>(e) + n<sub>2</sub>(e) = n, each term is minimized at 1·(n − 1) (star) and maximized by balanced cuts (path).

**Wikipedia:** [Wiener index](https://en.wikipedia.org/wiki/Wiener_index). It says: “the Wiener index (also Wiener number) introduced by Harry Wiener, is a topological index of a molecule, defined as the sum of the lengths of the shortest paths between all pairs of vertices in the chemical graph representing the non-hydrogen atoms in the molecule.”

**Sources:**

- H. Wiener, Structural determination of paraffin boiling points, J. Amer. Chem. Soc. 69 (1947) 17–20

### VC dimension forces polynomial set-family growth via Sauer–Shelah

**Remember:** Bounding the largest shattered subset size d caps any set family on n points at ∑<sub>i≤d</sub> C(n, i) = O(nᵈ).

*Makes the theorem clean to state or prove.* Rank \#1561. MSC 05D05 (Extremal set theory), 68Q32. arXiv math.CO, cs.LG. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A set family F shatters a subset S if every subset of S appears as A ∩ S for some A ∈ F. The Vapnik–Chervonenkis (VC) dimension of F is the maximum size of a shattered set.

**Problem.** Sauer–Shelah lemma: a set family on n points with VC dimension at most d contains at most ∑<sub>i=0</sub><sup>d</sup> C(n, i) sets.

**How the definition helps.** Induction on n splits F into sets that agree or disagree on one point x, reducing VC dimension by 1 on the colliding pairs while matching Pascal's recurrence (our own). Bounding shattered sets therefore turns exponential 2ⁿ possibilities into polynomial growth (our own).

**Wikipedia:** [Sauer–Shelah lemma](https://en.wikipedia.org/wiki/Sauer%E2%80%93Shelah_lemma), [Vapnik–Chervonenkis dimension](https://en.wikipedia.org/wiki/Vapnik%E2%80%93Chervonenkis_dimension). It says: “Here, the VC dimension is the largest size k of a set with the property that all of its subsets can be formed by intersecting it with a member of the family.”

**Sources:**

- N. Sauer, On the density of families of sets, Journal of Combinatorial Theory, Series A 13 (1972) 145–147
- S. Shelah, A combinatorial problem; stability and order for models and theories in infinitary languages, Pacific J. Math. 41 (1972) 247–261

### A uniform random chain turns the LYM inequality into an expectation

**Remember:** Since an antichain meets a uniform random maximal chain at most once, linearity of expectation yields ∑ 1/C(n,\|A\|) ≤ 1.

*True by definition.* Rank \#3784. MSC 05D05 (Extremal set theory). arXiv math.CO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Shuffle the n points uniformly at random; the empty set and the successive initial segments of the shuffle form a random chain. The Lubell mass of a family is the expected number of its members on this chain.

**Problem.** An antichain is a family in which no distinct member contains another. For an antichain of subsets of n points, summing 1/(n choose \|A\|) over its members A gives at most one.

**How the definition helps.** An antichain meets a chain at most once, so its Lubell mass is at most one (our own). A set A lies on the chain exactly when its points come first, which has probability 1/(n choose \|A\|), so linearity of expectation gives the sum (our own).

**Wikipedia:** [Lubell–Yamamoto–Meshalkin inequality](https://en.wikipedia.org/wiki/Lubell%E2%80%93Yamamoto%E2%80%93Meshalkin_inequality). It says: “Since this number is at most the total number of all permutations,”

**Paper or page:** [A Relationship for LYM Inequalities between Boolean Lattices and Linear Lattices with Applications](https://arxiv.org/abs/2403.04817v1). It says: “If $\\mathcal{F} \\subseteq 2<sup>\[n\]</sup>$ is an antichain, then\\\[ l(\\mathcal{F}) = \\sum \_{F \\in \\mathcal{F}}\\frac{1}{{{n} \\choose {\|F\|}}} \\leq 1. \\\]”

**Sources:**

- [D. Lubell, A short proof of Sperner’s lemma (1966)](https://sites.math.rutgers.edu/~zeilberg/akherim/lubell1966.pdf)

### Circular intervals reduce Erdős–Ko–Rado to local pairs

**Remember:** Restricting an intersecting k-family to k-intervals on a random cycle allows at most k sets, proving \|F\| ≤ C(n−1, k−1).

*True by definition.* Rank \#5488. MSC 05D05 (Extremal set theory). arXiv math.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Fix a cyclic order of the n points. A k-interval is a run of k consecutive points, wrapping past the end. An intersecting family is a family of sets with no two disjoint members.

**Problem.** For n ≥ 2k ≥ 2, an intersecting family of k-element sets on n points has at most (n−1 choose k−1) members. A star, all k-sets through one point, attains this bound.

**How the definition helps.** For n ≥ 2k, an intersecting family contains at most k of the n k-intervals of a cyclic order (our own). Indeed, given one interval in the family, the other intervals that meet it fall into k − 1 pairs of disjoint intervals (our own argument). In a random cyclic order, each k-set is an interval with probability n/(n choose k). So the family has at most k/n times (n choose k) members, which is (n−1 choose k−1).

**Wikipedia:** [Erdős–Ko–Rado theorem](https://en.wikipedia.org/wiki/Erd%C5%91s%E2%80%93Ko%E2%80%93Rado_theorem). It says: “The two intervals that separate these elements are disjoint”

**Sources:**

- [G. O. H. Katona, A simple proof of the Erdős–Chao Ko–Rado theorem (1972)](https://real.mtak.hu/21117/1/paper_20.pdf)

### Bounding set size rules out nested counterexamples to the sunflower lemma

**Remember:** Capping set sizes at k prevents arbitrarily long chains, forcing every large family to contain an r-petal sunflower.

*Rules out counterexamples.* Rank \#7847. MSC 05D05 (Extremal set theory). arXiv math.CO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A sunflower consists of distinct sets whose pairwise intersections are all the same set, called the core. A family of rank at most k has no set larger than k.

**Problem.** Take integers k ≥ 0 and r ≥ 3. A family of rank at most k with more than k!(r−1)ᵏ distinct sets contains a sunflower with r members.

**How the definition helps.** The rank bound excludes long nested chains, which contain no three-set sunflower (our own example). Pad each set to exactly k points with new private points, which keeps all intersections (our own reduction). A maximal disjoint subfamily either contains r sets, which form a sunflower, or has at most k(r − 1) points that meet every set (our own). So some point lies in more than (k − 1)!(r − 1)ᵏ⁻¹ sets, and removing it gives induction on k.

**Wikipedia:** [Sunflower (mathematics)](https://en.wikipedia.org/wiki/Sunflower_%28mathematics%29). It says: “the pairwise intersections must be the exact same set, not just the same size.”

**Sources:** none listed.

### Random-order precedence events prove Bollobás's set-pair inequality

**Remember:** Events 'all of Aᵢ precedes all of Bᵢ' in a random order are pairwise disjoint, summing to ∑ 1/C(\|Aᵢ\|+\|Bᵢ\|,\|Aᵢ\|) ≤ 1.

*True by definition.* Rank \#8472. MSC 05D05 (Extremal set theory). arXiv math.CO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Bollobás system is a finite list of pairs of finite sets (Aᵢ, Bᵢ) with Aᵢ ∩ Bⱼ empty exactly when i = j. Order all points uniformly at random. The precedence event of pair i says that every element of Aᵢ comes before every element of Bᵢ.

**Problem.** For a finite Bollobás system, the sum of 1/(\|A\| + \|B\| choose \|A\|) over its pairs is at most one.

**How the definition helps.** No two precedence events can happen together, so their probabilities sum to at most one (our own proof). For i ≠ j, pick x in Aᵢ ∩ Bⱼ and y in Aⱼ ∩ Bᵢ: event i puts x before y and event j puts y before x. Event i has probability 1/(\|Aᵢ\| + \|Bᵢ\| choose \|Aᵢ\|), since all placements of Aᵢ within Aᵢ ∪ Bᵢ are equally likely.

**Paper or page:** [Some new Bollobás-type inequalities](https://arxiv.org/abs/2405.17639v2). It says: “\\sum <sub>i=1</sub><sup>m\\frac{1}{\\binom</sup> {\|A<sub>i</sub>\|+\|B<sub>i</sub>\|}{\|A<sub>i</sub>\|}}\\leqslant 1.”

**Sources:** none listed.

### Symmetric chains bound the largest family avoiding a long chain

**Remember:** Partitioning 2^\[n\] into chains symmetric around n/2 immediately bounds any (k+1)-chain-free family by k middle levels.

*True by definition.* Rank \#7470. MSC 05D05 (Extremal set theory). arXiv math.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A symmetric chain is a chain of nested subsets of n points with exactly one set of every size from a to n − a, for some a. A symmetric chain decomposition splits all subsets of the n points into symmetric chains.

**Problem.** For 1 ≤ k ≤ n + 1, the k middle layers of the subsets of n points form a largest family with no k + 1 strictly nested sets. A layer is all subsets of one size, and either central choice works in a tie.

**How the definition helps.** A family with no k + 1 nested sets meets each symmetric chain in at most k sets, or the whole chain if it is shorter (our own). The k middle layers meet every symmetric chain in exactly that many sets, because each chain is centred on the middle sizes. They also contain no k + 1 nested sets. The symmetric chain decomposition theorem supplies the partition (our own argument).

**Wikipedia:** [Sperner's theorem](https://en.wikipedia.org/wiki/Sperner%27s_theorem). It says: “the largest size of an r-chain-free family is the sum of the r largest binomial coefficients”

**Sources:** none listed.

### Requiring finite sets extends Hall's marriage theorem to infinite families

**Remember:** Keeping every set Aᵢ finite makes the product space compact, lifting finite Hall matchings to infinite ones.

*Rules out counterexamples.* Rank \#3025. MSC 05D15 (Transversal (matching) theory), 05C70. arXiv math.CO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A system of distinct representatives of a family (Aᵢ) picks a different element f(i) ∈ Aᵢ for each index i. The marriage condition says that the union of the sets over any finite set J of indices has at least \|J\| elements.

**Problem.** A family of finite sets, with any number of members, has a system of distinct representatives exactly when it satisfies the marriage condition.

**How the definition helps.** When every set is finite, compactness passes from finite subfamilies, which the finite Hall theorem solves, to the whole family (our own argument). Without finiteness, take the singletons {n} for all n ≥ 0 and the set of all nonnegative integers. Every finite subfamily meets the condition, but the singletons use up every representative (our own example).

**Wikipedia:** [Hall's marriage theorem](https://en.wikipedia.org/wiki/Hall%27s_marriage_theorem). It says: “Suppose that F = {Aᵢ}ᵢ∈I, is a (possibly infinite) family of finite sets that need not be distinct, then F has a transversal if and only if F satisfies the marriage condition.”

**Sources:**

- [Philip Hall, On representatives of subsets, Journal of the London Mathematical Society 10 (1935) 26–30](https://doi.org/10.1112/jlms/s1-10.37.26)
- [M. Hall Jr., Distinct representatives of subsets, Bulletin of the American Mathematical Society 54 (1948) 922–926](https://doi.org/10.1090/S0002-9904-1948-09098-X)

### Hook lengths count standard Young tableaux by a single product formula

**Remember:** Counting boxes right and below each cell defines hook lengths h(i,j), giving f<sup>λ</sup> = n! / ∏ h(i,j) tableaux.

*True by definition.* Rank \#4407. MSC 05E10 (Combinatorial aspects of representation theory), 05A17, 20C30. arXiv math.CO, math.RT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In the Young diagram of a partition λ of n, the hook of cell (i, j) consists of (i, j) together with all cells strictly to its right in row i and strictly below it in column j; its size is the hook length h\_λ(i, j).

**Problem.** Hook length formula: the number f<sup>λ</sup> of standard Young tableaux of shape λ (and the dimension of the corresponding Sₙ irreducible representation) equals n! / ∏<sub>(i,j)∈λ</sub> h\_λ(i, j).

**How the definition helps.** Each cell must hold the smallest entry in its hook, and Greene–Nijenhuis–Wilf's random hook walk lands on removable corners with the exact probabilities needed to make induction collapse to ∏ 1/h\_λ(i, j) (our own).

**Wikipedia:** [Hook length formula](https://en.wikipedia.org/wiki/Hook_length_formula). It says: “For the cell in position (i,j), in the ith row and jth column, the hook Hλ(i,j) is the set of cells (a,b) such that a=i and b≥j or a≥i and b=j. The hook length hλ(i,j) is the number of cells in Hλ(i,j).”

**Sources:**

- J. S. Frame, G. de B. Robinson, and R. M. Thrall, The hook graphs of the symmetric group, Canadian Journal of Mathematics 6 (1954) 316–324

### Permutation characters turn Burnside's lemma into taking a trace

**Remember:** Since a permutation matrix's trace counts fixed points, averaging group matrices counts orbits as invariant dimension.

*True by definition.* Rank \#2755. MSC 05E18 (Group actions on combinatorial structures), 20B05. arXiv math.CO, math.RT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a finite set S with an action of a group G, the permutation representation ℂ\[S\] is the complex vector space with basis S. Each g in G acts on it by permuting that basis.

**Problem.** For a finite group G, the number of orbits on S is the average number of points fixed by a group element.

**How the definition helps.** The trace of g is its number of fixed points, since a basis vector adds one to the trace exactly when g fixes it. Averaging the operators gives the projection onto fixed vectors, which have one basis vector per orbit, so its trace is the orbit count (our own).

**nLab:** [permutation representation](https://ncatlab.org/nlab/show/permutation+representation). It says: “Here in the first step we spelled out the definition of trace in the canonical basis”

**Sources:** none listed.

### A root product turns Newton's identities into coefficient matching

**Remember:** Taking E′(t)/E(t) of ∏(1 + r<sub>i</sub> t) expands as alternating power sums, making Newton's identities one multiplication.

*True by definition.* Rank \#3864. MSC 05E05 (Symmetric functions and generalizations). arXiv math.CO, math.AC. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a finite list of roots r, the root product E(t) is the product of the factors 1 + rt. Its coefficient of tᵏ is e(k), the k-th elementary symmetric polynomial of the roots. The power sum p(i) is the sum of the i-th powers of the roots.

**Problem.** For every k ≥ 1, k e(k) equals the sum of (−1)ⁱ⁻¹ p(i)e(k − i) over i from 1 to k.

**How the definition helps.** The quotient E′(t)/E(t) is the sum of r/(1 + rt) over the roots, which expands as the sum of (−1)ⁱ⁻¹ p(i) tⁱ⁻¹ over i ≥ 1. Multiply this expansion by E(t) and compare the coefficients of tᵏ⁻¹ with those of E′(t) (our own proof). The derivative gives k e(k) and the product gives the stated sum (our own).

**Paper or page:** [Newton-Girard Identities](https://proofwiki.org/wiki/Newton-Girard_Identities). It says: “k eₖ(X) = ∑ᵢ₌₁ᵏ (−1)ⁱ⁻¹ eₖ₋ᵢ(X) pᵢ(X)”

**Sources:** none listed.

### Excluding trivial graphs makes strongly regular graphs have three eigenvalues

**Remember:** Counting common neighbors λ on edges and μ on non-edges yields A² + (μ−λ)A + (μ−k)I = μJ, forcing three eigenvalues.

*Rules out counterexamples. Confidence: medium.* Rank \#3340. MSC 05E30 (Association schemes, strongly regular graphs), 05C50. arXiv math.CO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A finite simple graph is strongly regular if it is regular and two distinct vertices have exactly λ common neighbours if adjacent and exactly μ if not.

**Problem.** A connected regular graph that is not complete is strongly regular exactly when its adjacency matrix has exactly three distinct eigenvalues.

**How the definition helps.** The two counts say A² = kI + λA + μ(J − I − A), where k is the degree and J is the all-ones matrix (our own). So A has at most two eigenvalues on vectors orthogonal to the constants (our own). Connectedness and noncompleteness give exactly two there besides k, and conversely two such eigenvalues a, b make (A − aI)(A − bI) a multiple of J. Without these exclusions, two disjoint triangles meet the counts with μ = 0 but have only two eigenvalues (our own example).

**Wikipedia:** [Strongly regular graph](https://en.wikipedia.org/wiki/Strongly_regular_graph). It says: “By convention, graphs which satisfy the definition trivially are excluded from detailed studies and lists of strongly regular graphs.”

**Sources:**

- [R. C. Bose, Strongly regular graphs, partial geometries and partially balanced designs, Pacific Journal of Mathematics 13 (1963) 389–419](https://doi.org/10.2140/pjm.1963.13.389)

### Counting distinct monomial permutations gives a symmetric basis in any ring

**Remember:** Summing each distinct variable permutation once gives monomial symmetric polynomials m\_λ, a basis in every characteristic.

*Rules out counterexamples.* Rank \#933. MSC 05E05 (Symmetric functions and generalizations). arXiv math.CO, math.AC. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A monomial symmetric polynomial is the sum of the distinct monomials obtained by permuting the variables in one monomial. Each such monomial is counted once, even if several permutations give it.

**Problem.** Over any field, the monomial symmetric polynomials form a basis of the vector space of symmetric polynomials.

**How the definition helps.** Each monomial in the sum has coefficient one, so no monomial symmetric polynomial vanishes, even in characteristic two. A symmetric polynomial gives equal coefficients to monomials that are rearrangements of each other (our own). Different monomial symmetric polynomials share no monomials, so every symmetric polynomial expands uniquely (our own proof). Counting both permutations of x₁x₂ would give 2x₁x₂, which is 0 over the field with two elements (our own example).

**Wikipedia:** [Symmetric polynomial](https://en.wikipedia.org/wiki/Symmetric_polynomial). It says: “These monomial symmetric polynomials form a vector space basis”

**Sources:** none listed.

### Non-intersecting lattice paths turn path determinants into signed counts

**Remember:** Swapping tails after the first crossing pairs up intersecting path tuples with opposite signs, leaving only disjoint ones.

*True by definition.* Rank \#4899. MSC 05A19 (Combinatorial identities, bijective combinatorics), 05A15. arXiv math.CO. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In a weighted directed acyclic graph with sources A = (a₁, …, aₙ) and sinks B = (b₁, …, bₙ), a path tuple (P₁, …, Pₙ) from A to a permutation of B is non-intersecting if no two paths share a vertex.

**Problem.** Lindström–Gessel–Viennot lemma: the determinant of the path-weight matrix M<sub>ij</sub> = ∑<sub>P:aᵢ→bⱼ</sub> w(P) equals the signed sum of weights of all non-intersecting path tuples from A to B.

**How the definition helps.** Expanding det(M) sums over all path tuples with permutation signs, and swapping tails after a canonical first intersection gives a sign-reversing involution that cancels every intersecting tuple (our own). Non-intersecting tuples survive untouched (our own).

**Wikipedia:** [Lindström–Gessel–Viennot lemma](https://en.wikipedia.org/wiki/Lindstr%C3%B6m%E2%80%93Gessel%E2%80%93Viennot_lemma). It says: “That is, the determinant of M counts the weights of all n-tuples of non-intersecting paths starting at A and ending at B, each affected with the sign of the corresponding permutation of (1,2,…,n), given by Pi taking ai to bσ(i).”

**Sources:**

- I. Gessel and G. Viennot, Binomial determinants, paths, and hook length formulae, Advances in Mathematics 58 (1985) 300–321

### Gapless log-concavity survives polynomial convolution

**Remember:** Forbidding internal zeros makes log-concavity equivalent to nonnegative 2 × 2 Toeplitz minors, preserved by Cauchy–Binet.

*Rules out counterexamples.* Rank \#9802. MSC 05A20 (Combinatorial inequalities). arXiv math.CO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A sequence of nonnegative numbers is log-concave without internal zeros if aⱼ² ≥ aⱼ₋₁aⱼ₊₁ for every j and no zero lies between two positive terms.

**Problem.** If the coefficient sequences of two polynomials are log-concave without internal zeros, then so is the coefficient sequence of their product.

**How the definition helps.** The two conditions together say that every two-by-two minor of the infinite matrix with entries aⱼ₋ᵢ is nonnegative (our own). Multiplying polynomials multiplies these matrices, and Cauchy–Binet writes each minor of the product as a sum of products of nonnegative minors (our own proof). Without the gap condition, 1 + x³ passes every adjacent test, but its product with 1 + 2x + x² fails at degree two.

**Paper or page:** [Genus Polynomials of Cubic Graphs with Non-Real Roots](https://arxiv.org/abs/2212.09971v1). It says: “If A(x) and B(x) are log-concave polynomials with non-negative coefficients and no internal zero coefficients, then so is A(x)B(x).”

**Sources:**

- [S. G. Hoggar, Chromatic polynomials and logarithmic concavity (1974)](https://doi.org/10.1016/0095-8956(74)90071-9)

### Polynomials of binomial type put umbral calculus on firm footing

**Remember:** Requiring pₙ(x + y) = ∑ C(n, k) pₖ(x) p<sub>n−k</sub>(y) pairs polynomial bases with shift-invariant delta operators.

*True by definition.* Rank \#5847. MSC 05A40 (Umbral calculus), 44A40. arXiv math.CO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A sequence of polynomials pₙ(x) with deg(pₙ) = n is of binomial type if pₙ(x + y) = ∑<sub>k=0</sub><sup>n</sup> C(n, k) pₖ(x) p<sub>n−k</sub>(y) for every n ≥ 0.

**Problem.** Every sequence of binomial type is uniquely the basic sequence of a shift-invariant delta operator Q, making generalized Taylor expansions p(x + a) = ∑ (Qᵏp)(a) pₖ(x)/k! hold automatically.

**How the definition helps.** The binomial identity means the linear map sending xⁿ ↦ pₙ(x) intertwines translation with the standard binomial theorem (our own). That turns 19th-century symbolic umbral manipulations into rigorous operator algebra (our own).

**Wikipedia:** [Binomial type](https://en.wikipedia.org/wiki/Binomial_type), [Umbral calculus](https://en.wikipedia.org/wiki/Umbral_calculus). It says: “Polynomial sequences put on firm footing the vague 19th century notions of umbral calculus.”

**Sources:**

- G.-C. Rota, D. Kahaner, and A. Odlyzko, On the foundations of combinatorial theory VIII: Finite operator calculus, J. Math. Anal. Appl. 42 (1973) 684–760

### Bead abacuses split partitions uniquely into t-core and t-quotient

**Remember:** Sliding partition beads down by t on an abacus cleanly decomposes any partition into a t-core plus t quotient partitions.

*Makes the theorem clean to state or prove.* Rank \#12212. MSC 05A17 (Combinatorial aspects of partitions of integers), 11P84. arXiv math.CO, math.NT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Put a bead at the integer λᵢ − i for every row i ≥ 1 of a partition λ, where rows past the last have λᵢ = 0. Slide beads down in steps of t onto empty positions until no bead can move, and the final beads are those of the t-core. For each residue class modulo t, the step counts of its beads, from the top bead down, form a quotient partition.

**Problem.** The size of a partition is the size of its t-core plus t times the sum of the sizes of its t quotient partitions. The core and the t ordered quotient partitions determine the original partition.

**How the definition helps.** Each quotient cell records one step, and each step lowers the size by t, so the sizes add up (our own argument). Moving each packed bead back by its recorded count recovers the partition.

**Wikipedia:** [Core partition](https://en.wikipedia.org/wiki/Core_partition). It says: “We call λ⁽ᵗ⁾ the t-core of λ”

**Sources:** none listed.

### Rank-nullity subset sums make matroid Tutte duality swap x and y

**Remember:** Summing (x − 1)<sup>r(E)−r(S)</sup>(y − 1)<sup>\|S\|−r(S)</sup> over S ⊆ E makes dualizing S ↦ E ∖ S simply swap x and y.

*True by definition.* Rank \#1462. MSC 05B35 (Combinatorial aspects of matroids and geometric lattices), 05C31. arXiv math.CO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a finite matroid on E with rank r, assign each subset S the term (x − 1)<sup>(r(E) − r(S))</sup>(y − 1)<sup>(\|S\| − r(S))</sup>. The Tutte polynomial is the sum of these terms.

**Problem.** The Tutte polynomial of the dual matroid is the original polynomial with x and y swapped. The dual matroid has the complements of the original bases as its bases.

**How the definition helps.** Matching each subset S in the dual with its complement E ∖ S swaps the two exponents (our own). The dual rank is r\*(S) = \|S\| − r(E) + r(E ∖ S). It gives r\*(E) − r\*(S) = \|E ∖ S\| − r(E ∖ S) and \|S\| − r\*(S) = r(E) − r(E ∖ S) (our own).

**Wikipedia:** [Matroid](https://en.wikipedia.org/wiki/Matroid), [Tutte polynomial](https://en.wikipedia.org/wiki/Tutte_polynomial). It says: “The rank function of the dual is r\*(S) = \|S\| − r(M) + r(E∖S).”

**Sources:**

- [H. H. Crapo, The Tutte polynomial, Aequationes Mathematicae 3 (1969) 211–229](https://doi.org/10.1007/BF01817442)

### Steiner systems hit both the t-subset packing and covering bounds

**Remember:** Putting each t-subset in exactly one k-block makes Steiner systems attain C(n,t)/C(k,t) as both packing and covering.

*True by definition.* Rank \#5975. MSC 05B40 (Combinatorial aspects of packing and covering), 05B05, 05B07. arXiv math.CO. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Steiner system S(t, k, n) is a collection of k-element blocks of an n-element set such that every t-element subset lies in exactly one block.

**Problem.** An S(t, k, n) simultaneously achieves the maximum possible t-packing size and minimum possible t-covering size C(n, t)/C(k, t); Keevash's theorem proves that the obvious divisibility conditions C(k − i, t − i) \| C(n − i, t − i) are sufficient for all large n.

**How the definition helps.** Containing each t-subset at most once bounds blocks from above by C(n, t)/C(k, t), and at least once bounds them from below by the same ratio, so exact coverage meets both bounds (our own). Restricting to blocks containing any i fixed points yields the necessary divisibility conditions immediately; Keevash's randomized algebraic construction proves sufficiency.

**Wikipedia:** [Steiner system](https://en.wikipedia.org/wiki/Steiner_system). It says: “A Steiner system with parameters t, k, n, written S(t,k,n), is an n-element set S together with a set of k-element subsets of S (called blocks) with the property that each t-element subset of S is contained in exactly one block.”

**Sources:**

- P. Keevash, The existence of designs, arXiv:1401.3665 (2014)

### Submodular rank axioms make matroid contraction define a matroid

**Remember:** Defining matroids by monotone submodular rank r makes contracted rank r(A ∪ T) − r(T) inherit every axiom at once.

*True by definition.* Rank \#3104. MSC 05B35 (Combinatorial aspects of matroids and geometric lattices). arXiv math.CO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A matroid rank on a finite set E assigns each A ⊆ E an integer r(A) with 0 ≤ r(A) ≤ \|A\|. For all subsets A and B, the inclusion A ⊆ B implies r(A) ≤ r(B), and r(A ∪ B) + r(A ∩ B) ≤ r(A) + r(B).

**Problem.** Let r be a matroid rank on E and let T be a subset of E. Then r′(A) = r(A ∪ T) − r(T) is a matroid rank on E ∖ T, called the contraction by T.

**How the definition helps.** Each rank axiom for r′ is the same axiom for r applied to sets enlarged by T (our own proof). Monotonicity gives 0 ≤ r′(A) ≤ r′(B) for A ⊆ B, and submodularity for A ∪ T and B ∪ T gives submodularity of r′. Submodularity for the disjoint sets A and T gives r′(A) ≤ r(A) ≤ \|A\|.

**Wikipedia:** [Matroid](https://en.wikipedia.org/wiki/Matroid). It says: “If T is a subset of E, the contraction of M by T, written M/T, is the matroid on the underlying set E − T whose rank function is r′(A) = r(A ∪ T) − r(T).”

**Sources:**

- [H. Whitney, On the abstract properties of linear dependence, American Journal of Mathematics 57 (1935)](https://doi.org/10.2307/2371182)

### Base polytope edges make maximizing faces select matroid bases

**Remember:** Taking indicator-vector convex hulls lets the e<sub>i</sub> − e<sub>j</sub> edge rule show max-weight matroid bases form a matroid.

*True by definition.* Rank \#11550. MSC 05B35 (Combinatorial aspects of matroids and geometric lattices). arXiv math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The base polytope of a matroid is the convex hull of the indicator vectors of its bases.

**Problem.** The maximum-weight bases of any finite matroid form the bases of a matroid on the same ground set.

**How the definition helps.** The face where a linear weight is largest has the maximum-weight bases as vertices, and its edges are edges of the base polytope (our own). Every edge of a base polytope is parallel to a difference eᵢ − eⱼ of coordinate vectors, so the edges of the face are too. The Gelfand–Goresky–MacPherson–Serganova theorem says this edge rule characterizes matroid base polytopes among polytopes with 0/1 vertices (our own). So the face is the base polytope of a matroid, whose bases are the maximum-weight bases (our own).

**Wikipedia:** [Matroid polytope](https://en.wikipedia.org/wiki/Matroid_polytope). It says: “Every edge of a matroid polytope Pₘ is a parallel translate of eᵢ−eⱼ for some i,j∈E”

**Sources:**

- [I. M. Gelfand, R. M. Goresky, R. D. MacPherson and V. V. Serganova, Combinatorial geometries, convex polyhedra, and Schubert cells (1987)](https://doi.org/10.1016/0001-8708(87)90059-4)

### Girth twice diameter unifies planes and quadrangles as generalized polygons

**Remember:** Defining a generalized n-gon by an incidence graph of diameter n and girth 2n unifies planes and quadrangles.

*True by definition.* Rank \#7973. MSC 05B25 (Combinatorial aspects of finite geometries), 51E12. arXiv math.CO, math.GR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A generalized n-gon is a point–line incidence structure whose bipartite incidence graph has diameter n and girth 2n. Projective planes are generalized 3-gons and generalized quadrangles are generalized 4-gons.

**Problem.** Feit–Higman theorem: a finite thick generalized n-gon (with at least three points per line and three lines per point) can exist only for n ∈ {2, 3, 4, 6, 8}.

**How the definition helps.** Packing the incidence axioms into diameter n and girth 2n makes the adjacency matrix of the incidence graph satisfy a sharp distance polynomial equation (our own). Computing eigenvalue multiplicities of that matrix forces cos(2π/n) to be rational in the thick case, restricting n to 2, 3, 4, 6, or 8.

**Wikipedia:** [Generalized polygon](https://en.wikipedia.org/wiki/Generalized_polygon). It says: “An equivalent but sometimes simpler way to express these conditions is: consider the bipartite incidence graph with the vertex set P∪L and the edges connecting the incident pairs of points and lines. The girth of the incidence graph is twice the diameter n of the incidence graph.”

**Sources:**

- H. Van Maldeghem, Generalized Polygons (1998)

### Spanning complements identify the dual of a cycle matroid

**Remember:** Defining dual independence via basis complements makes a connected graph's dual cycle matroid exactly its bond matroid.

*True by definition. Confidence: medium.* Rank \#3593. MSC 05B35 (Combinatorial aspects of matroids and geometric lattices), 05C40. arXiv math.CO. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The cycle matroid of a connected graph has the edge sets with no cycle as its independent sets. The bond matroid has the minimal disconnecting edge sets as its circuits, which are its minimal dependent sets. In the dual of a matroid, a set is independent exactly when its complement contains a basis.

**Problem.** The bond matroid of a finite connected graph is the dual of the cycle matroid.

**How the definition helps.** An edge set contains a basis of the cycle matroid, which is a spanning tree, exactly when it connects the graph. So a set is independent in the dual exactly when removing it leaves the graph connected (our own). The minimal dependent sets of the dual are then the minimal disconnecting edge sets, which are the circuits of the bond matroid (our own).

**Wikipedia:** [Matroid](https://en.wikipedia.org/wiki/Matroid). It says: “A set is independent in M\* if and only if its complement spans M.”

**Sources:** none listed.

### Spherical t-designs match finite averages with sphere integrals

**Remember:** Requiring finite averages on S<sup>d</sup> to match sphere integrals up to degree t gives harmonic Fisher-type size bounds.

*True by definition.* Rank \#10204. MSC 05B30 (Other designs, configurations), 41A55. arXiv math.CO, math.MG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A spherical t-design is a finite set X of N points on the unit d-sphere S<sup>d</sup> such that the average of every polynomial f of degree at most t over X equals the average integral of f over S<sup>d</sup>.

**Problem.** Delsarte–Goethals–Seidel bound: any spherical 2e-design on S<sup>d</sup> has size N ≥ C(d + e, e) + C(d + e − 1, e − 1), and Bondarenko–Radchenko–Viazovska proved spherical t-designs of size O(t<sup>d</sup>) exist for all d and t.

**How the definition helps.** Equating discrete averages with sphere integrals means X is orthogonal to every nonconstant spherical harmonic of degree ≤ t (our own). Evaluating the Gram matrix of polynomials of degree ≤ e immediately forces its rank, hence N, to be at least the dimension of that polynomial space.

**Wikipedia:** [Spherical design](https://en.wikipedia.org/wiki/Spherical_design). It says: “A spherical design, part of combinatorial design theory in mathematics, is a finite set of N points on the d-dimensional unit d-sphere Sd such that the average value of any polynomial f of degree t or less on the set equals the average value of f on the whole sphere”

**Sources:**

- P. Delsarte, J. M. Goethals, J. J. Seidel, Spherical codes and designs, Geom. Dedicata 6 (1977) 363–388

### Numerical multipliers make difference-set automorphisms arithmetic

**Remember:** Defining multipliers as shifts tD = g + D lets Hall's theorem force primes p &gt; λ dividing k − λ to act as symmetries.

*Makes the theorem clean to state or prove.* Rank \#7637. MSC 05B10 (Combinatorial aspects of difference sets (number-theoretic, group-theoretic, etc.)), 05B05. arXiv math.CO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In an abelian group G of order v, a (v, k, λ)-difference set is a k-subset D whose differences d<sub>1</sub> − d<sub>2</sub> represent every nonzero element of G exactly λ times. A numerical multiplier is an integer t coprime to v such that tD = g + D for some g in G.

**Problem.** Hall's First Multiplier Theorem states that if D is an abelian (v, k, λ)-difference set and p is a prime dividing k − λ with p ∤ v and p &gt; λ, then p is a numerical multiplier of D.

**How the definition helps.** Encoding a symmetry of the resulting symmetric design directly as multiplication by t on G turns existence checks into finding orbits under multiplication by p (our own). Hall proved the theorem using the group-ring equation D·D<sup>(−1)</sup> = (k − λ) + λG modulo p.

**Wikipedia:** [Difference set](https://en.wikipedia.org/wiki/Difference_set). It says: “A multiplier of a difference set D in group G is a group automorphism ϕ of G such that Dϕ=gD for some g∈G. If G is abelian and ϕ is the automorphism that maps h↦ht, then t is called a numerical or Hall multiplier.”

**Sources:**

- T. Beth, D. Jungnickel, H. Lenz, Design Theory (2nd ed., 1999)

### Paramodular bounds make generalized polymatroid sums additive

**Remember:** Pairing supermodular lower and submodular upper bounds makes generalized polymatroid Minkowski sums simply add bounds.

*Makes the theorem clean to state or prove.* Rank \#9157. MSC 05B35 (Combinatorial aspects of matroids and geometric lattices), 90C27. arXiv math.OC, math.CO. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A function b on subsets of a finite set is submodular if always b(X) + b(Y) ≥ b(X ∩ Y) + b(X ∪ Y), and supermodular if the reverse holds. A paramodular pair is a supermodular p and a submodular b, both zero at ∅, with b(X) − p(Y) ≥ b(X∖Y) − p(Y∖X) for all X and Y. Its generalized polymatroid is the set of vectors whose coordinate sum over each subset Z lies between p(Z) and b(Z).

**Problem.** For finitely many paramodular pairs (pⁱ, bⁱ) on one finite set, the Minkowski sum of their generalized polymatroids is the generalized polymatroid of (Σpⁱ, Σbⁱ). The Minkowski sum is the set of all sums of one vector from each.

**How the definition helps.** Adding feasible vectors adds their subset sums, so the summed bounds give one inclusion (our own explanation). Frank’s generalized polymatroid sum theorem gives the reverse inclusion by decomposing each feasible vector for the summed bounds.

**Paper or page:** [Integrating Aggregated Electric Vehicle Flexibilities in Unit Commitment Models using Submodular Optimization](https://arxiv.org/abs/2511.11191v1). It says: “In particular, g-polymatroids are stable by Minkowski sum.”

**Sources:**

- [Hélène Arvis, Olivier Beaude, Nicolas Gast, Stéphane Gaubert, Bruno Gaujal, Integrating Aggregated Electric Vehicle Flexibilities in Unit Commitment Models using Submodular Optimization, arXiv:2511.11191v1 (2025)](https://arxiv.org/abs/2511.11191v1)
- [András Frank, Generalized polymatroids (1984)](https://doi.org/10.1016/b978-0-444-86893-0.50021-8)

### Allowing a few irregular pairs makes Szemerédi's regularity lemma true

**Remember:** Permitting an ε-fraction of irregular pairs lets every huge graph split into boundedly many pseudorandom bipartite parts.

*Makes the theorem clean to state or prove.* Rank \#1309. MSC 05C35 (Extremal problems in graph theory), 05C75. arXiv math.CO. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The density of two disjoint vertex sets is the number of edges between them divided by the product of their sizes. The pair A, B is ε-regular if all X ⊆ A, Y ⊆ B with \|X\| ≥ ε\|A\|, \|Y\| ≥ ε\|B\| have density within ε of that of A, B. An ε-regular partition has part sizes differing by at most one and lets up to ε times the number of part pairs be irregular.

**Problem.** For every ε &gt; 0 and every positive integer m there is a number M with this property. Every graph with at least M vertices has an ε-regular partition into k parts, for some k with m ≤ k ≤ M.

**How the definition helps.** Allowing an ε fraction of irregular pairs is what makes a bound on the number of parts possible at all (our own explanation). Half graphs need some irregular pairs in every partition into boundedly many parts. Szemerédi's regularity lemma then supplies the bound M.

**Wikipedia:** [Szemerédi regularity lemma](https://en.wikipedia.org/wiki/Szemer%C3%A9di_regularity_lemma). It says: “However, some graphs, such as the half graphs, require many pairs of partitions (but a small fraction of all pairs) to be irregular.”

**Sources:**

- [D. Conlon and J. Fox, Bounds for graph regularity and removal lemmas, Geometric and Functional Analysis 22 (2012) 1191–1256](https://doi.org/10.1007/s00039-012-0171-x)

### Graph minors, not topological minors, make Robertson–Seymour true

**Remember:** Allowing arbitrary edge contractions gives a well-quasi-order so every minor-closed class has finitely many obstructions.

*Makes the theorem clean to state or prove.* Rank \#350. MSC 05C83 (Graph minors). arXiv math.CO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A finite graph H is a minor of G if deleting vertices, deleting edges and contracting edges turns G into H. Contracting an edge merges its two ends into one vertex. A topological minor allows contraction only of an edge with an end of degree two.

**Problem.** In every infinite set of finite graphs, one graph is a minor of another; this is the Robertson–Seymour theorem. Equivalently, every family closed under taking minors is defined by finitely many forbidden minors.

**How the definition helps.** The Robertson–Seymour theorem does the work, and the choice of minors matters: for topological minors the first statement is false. The equivalence holds because the minimal excluded graphs of a minor-closed family form a set in which no graph is a minor of another, so this set is finite (our own).

**Wikipedia:** [Robertson–Seymour theorem](https://en.wikipedia.org/wiki/Robertson%E2%80%93Seymour_theorem), [Graph minor](https://en.wikipedia.org/wiki/Graph_minor). It says: “The topological minor relation is not a well-quasi-ordering on the set of finite graphs and hence the result of Robertson and Seymour does not apply to topological minors.”

**Sources:**

- [Neil Robertson and Paul D. Seymour, Graph Minors. XX. Wagner's conjecture, Journal of Combinatorial Theory, Series B (2004)](https://doi.org/10.1016/j.jctb.2004.08.001)
- [Guoli Ding, Excluding a long double path minor, Journal of Combinatorial Theory, Series B 66 (1996) 11–23](https://doi.org/10.1006/jctb.1996.0002)

### Cheeger's constant links graph bottlenecks directly to the spectral gap

**Remember:** Measuring worst-case boundary-to-size ratio h(G) traps edge expansion between λ₂/2 and √(2dλ₂) by Cheeger's inequality.

*Makes the theorem clean to state or prove.* Rank \#770. MSC 05C48 (Expander graphs), 05C50, 46E39. arXiv math.CO, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Cheeger constant (edge expansion) h(G) of a finite graph G is the minimum of \|∂S\| / \|S\| over nonempty vertex subsets S with \|S\| ≤ \|V\|/2, where ∂S is the set of edges leaving S.

**Problem.** Discrete Cheeger inequality: for a d-regular graph with second smallest Laplacian eigenvalue λ₂, the Cheeger constant satisfies λ₂/2 ≤ h(G) ≤ √(2dλ₂).

**How the definition helps.** Writing \|∂S\| = 1<sub>S</sub>ᵀ L 1<sub>S</sub> links cuts directly to the Rayleigh quotient of the Laplacian (our own). The lower bound follows immediately from the variational principle for λ₂, and level-set sweep cuts on the second eigenvector prove the upper bound (our own).

**Wikipedia:** [Cheeger constant (graph theory)](https://en.wikipedia.org/wiki/Cheeger_constant_%28graph_theory%29), [Expander graph](https://en.wikipedia.org/wiki/Expander_graph). It says: “The so-called Cheeger inequalities relate the eigenvalue gap of a graph with its Cheeger constant.”

**Sources:**

- N. Alon and V. D. Milman, λ₁, isoperimetric inequalities for graphs, and superconcentrators, J. Combin. Theory Ser. B 38 (1985) 73–88

### Graphons complete the space of graphs so dense sequences have limits

**Remember:** Representing graphs as symmetric measurable kernels \[0,1\]² → \[0,1\] under cut distance makes the space compact.

*Makes the theorem clean to state or prove.* Rank \#2654. MSC 05C80 (Random graphs (graph-theoretic aspects)), 05C35, 60C05. arXiv math.CO, math.PR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A graphon is a symmetric measurable function from \[0,1\]² to \[0,1\], and a finite graph becomes one by spreading its adjacency matrix over equal squares. Cut distance is the infimum, over measure-preserving relabelings, of the largest absolute integral of the difference of two graphons over a rectangle.

**Problem.** Every sequence of finite graphs has a subsequence that converges in cut distance to a graphon. So questions about large dense graphs become questions about one limit object.

**How the definition helps.** Finite graphs and their limits now live in one space (our own explanation), and this space is compact in cut distance once graphons at distance zero are identified. Compactness gives the convergent subsequence. The compactness proof uses the weak regularity lemma.

**Wikipedia:** [Graphon](https://en.wikipedia.org/wiki/Graphon). It says: “This space turns out to be compact. Moreover, it contains the set of all finite graphs, represented by their associated graphons, as a dense subset.”

**Sources:**

- [L. Lovász and B. Szegedy, Limits of dense graph sequences, Journal of Combinatorial Theory, Series B 96 (2006) 933–957](https://doi.org/10.1016/j.jctb.2006.05.002)
- [L. Lovász and B. Szegedy, Szemerédi's lemma for the analyst, Geometric and Functional Analysis 17 (2007) 252–270](https://doi.org/10.1007/s00039-007-0599-6)

### Requiring χ = ω on every induced subgraph keeps complements perfect

**Remember:** Demanding χ(H) = ω(H) on all induced subgraphs closes perfection under replication and yields Lovász's complement theorem.

*Makes the theorem clean to state or prove.* Rank \#921. MSC 05C17 (Perfect graphs). arXiv math.CO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A finite simple graph is perfect if every induced subgraph has chromatic number (fewest colours needed) equal to clique number (most pairwise adjacent vertices).

**Problem.** The complement of a perfect graph, which has an edge exactly where the graph has none, is again perfect.

**How the definition helps.** Complementation commutes with taking induced subgraphs, so the hereditary condition can be tested in the same way on both sides (our own); Lovász's perfect graph theorem proves the equivalence. The word every is needed: a disjoint triangle and five-cycle have both numbers three, but their complement has clique number three and needs four colours (our own).

**Wikipedia:** [Perfect graph](https://en.wikipedia.org/wiki/Perfect_graph). It says: “A graph is perfect when these numbers are equal, and remain equal after the deletion of arbitrary subsets of vertices.”

**Sources:**

- [L. Lovász, Normal hypergraphs and the perfect graph conjecture, Discrete Mathematics 2 (1972) 253–267](https://doi.org/10.1016/0012-365X(72)90006-4)

### Orthonormal representations define Lovász's ϑ sandwiching ω, capacity, and χ

**Remember:** Assigning unit vectors orthogonal on non-edges creates a semidefinite relaxation ϑ(Ḡ) sandwiched between ω(G) and χ(G).

*Makes the theorem clean to state or prove.* Rank \#3538. MSC 05C72 (Fractional graph theory, fuzzy graph theory), 05C50, 94A24. arXiv math.CO, cs.IT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An orthonormal representation of G assigns unit vectors uᵥ ∈ ℝᴺ so u<sub>i</sub> ⊥ u<sub>j</sub> whenever i and j are nonadjacent. The Lovász number ϑ(G) minimizes max<sub>v</sub> 1/(cᵀuᵥ)² over all orthonormal representations and unit handles c.

**Problem.** Sandwich theorem and Shannon capacity: ω(G) ≤ ϑ(Ḡ) ≤ χ(G) for every graph, ϑ(G) upper-bounds Shannon capacity Θ(G), and ϑ(C₅) = Θ(C₅) = √5.

**How the definition helps.** Tensoring orthonormal representations makes ϑ submultiplicative under strong products, immediately bounding Shannon capacity (our own). Because ϑ is a semidefinite program, it computes ω(G) = χ(G) in polynomial time on perfect graphs (our own).

**Wikipedia:** [Lovász number](https://en.wikipedia.org/wiki/Lov%C3%A1sz_number). It says: “The Lovász number of the complement of any graph is sandwiched between the chromatic number and clique number of the graph, and can be used to compute these numbers on graphs for which they are equal, including perfect graphs.”

**Sources:**

- L. Lovász, On the Shannon capacity of a graph, IEEE Transactions on Information Theory 25 (1979) 1–7

### Contracting odd blossoms reduces general matching to augmenting search

**Remember:** Contracting odd alternating cycles (blossoms) preserves augmenting paths and makes general maximum matching polynomial.

*True by definition.* Rank \#3675. MSC 05C85 (Graph algorithms (graph-theoretic aspects)), 05C70. arXiv math.CO, cs.DS. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Given a matching M in a graph G, a blossom is an odd cycle of length 2k + 1 containing k edges of M, reached from an unmatched vertex by an alternating stem. Contracting a blossom merges its vertices into one pseudovertex.

**Problem.** Edmonds's blossom theorem: G has an M-augmenting path if and only if the graph obtained by contracting a blossom B has an augmenting path, yielding an O(\|E\|\|V\|²) algorithm for maximum matching in any graph.

**How the definition helps.** Because an odd cycle has both an even-length and an odd-length path from its entry vertex to its base, any augmenting path in the contracted graph lifts back through the blossom without losing alternation (our own). Repeated contraction removes all odd-cycle parity traps that break bipartite search.

**Wikipedia:** [Blossom algorithm](https://en.wikipedia.org/wiki/Blossom_algorithm). It says: “Unlike bipartite matching, the key new idea is that an odd-length cycle in the graph (blossom) is contracted to a single vertex, with the search continuing iteratively in the contracted graph.”

**Sources:**

- J. Edmonds, Paths, trees, and flowers, Canad. J. Math. 17 (1965) 449–467

### Resistance distance turns random-walk commute times into electrical ohms

**Remember:** Viewing edges as 1-ohm resistors makes potentials harmonic and equates random-walk commute time with 2\|E\|·Ω(u,v).

*True by definition.* Rank \#5631. MSC 05C81 (Random walks on graphs), 05C12, 31C20. arXiv math.CO, math.PR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The resistance distance Ω(u, v) between vertices u and v of a connected graph G is the effective electrical resistance between u and v when every edge is replaced by a 1-ohm resistor.

**Problem.** Commute-time identity (Chandra–Raghavan–Ruzzo–Smolensky–Tiwari): in a simple random walk on a connected graph with m edges, the expected commute time from u to v and back equals C(u, v) = 2m·Ω(u, v); moreover, for any edge e = uv, Ω(u, v) equals the probability that e lies in a uniform spanning tree.

**How the definition helps.** Both electric voltages and random-walk escape probabilities satisfy the discrete harmonic equation at interior vertices, so Ohm's law relates escape probability directly to 1/(deg(u)Ω(u,v)) (our own). Summing forward and backward expected hitting times cancels asymmetries and leaves 2m·Ω(u, v).

**Wikipedia:** [Resistance distance](https://en.wikipedia.org/wiki/Resistance_distance). It says: “The resistance distance between vertices u and v is proportional to the commute time Cu,v of a random walk between u and v. The commute time is the expected number of steps in a random walk that starts at u, visits v, and returns to u. For a graph with m edges, the resistance distance and commute time are related as Cu,v=2mΩu,v.”

**Sources:**

- P. G. Doyle, J. L. Snell, Random Walks and Electric Networks (1984)

### Ribbon graphs with edge lengths cut moduli space of curves into cells

**Remember:** Adding cyclic half-edge orders thickens graphs into surfaces, parametrizing M<sub>g,n</sub> × (0, ∞)ⁿ by positive edge lengths.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#4801. MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory), 32G15, 57M15. arXiv math.GT, math.CO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A ribbon graph is a finite connected graph, with loops and multiple edges allowed, and a cyclic order of the half-edges at each vertex. Thickening vertices to discs and edges to untwisted bands, in the cyclic order, gives an oriented surface whose boundary circles are the faces. In terms of half-edges, a face is a cycle of the rule: cross the edge to its other half-edge, then move to the next half-edge in the cyclic order. Gluing a disc to each face gives a closed surface of genus g with V − E + F = 2 − 2g.

**Problem.** Let g ≥ 0 and n ≥ 1 with 2g − 2 + n &gt; 0. Take the ribbon graphs of genus g with n numbered faces and at least three half-edges at every vertex. Each gives a cell of positive edge lengths, divided by the automorphisms of the graph, and cells are glued where edges with no cycle shrink to length 0. This space is homeomorphic to M<sub>g,n</sub> × (0, ∞)ⁿ, where M<sub>g,n</sub> is the moduli space of Riemann surfaces of genus g with n marked points (Harer, Mumford, Thurston, Penner).

**How the definition helps.** The genus is a count of cycles. Join two vertices by three edges. With the same cyclic order at both vertices the rule has one cycle of length 6, so 2 − 3 + 1 = 2 − 2g gives g = 1. With opposite orders it has three cycles, and g = 0 (our own check). A graph with three half-edges at every vertex has 6g − 6 + 3n edges, the real dimension of M<sub>g,n</sub> plus n (our own count). The work is the map from surfaces to graphs, by Strebel's quadratic differentials or by hyperbolic geometry (our own summary).

**Wikipedia:** [Ribbon graph](https://en.wikipedia.org/wiki/Ribbon_graph). It says: “In the other direction, from a ribbon graph one may find the faces of its corresponding embedding as the components of the boundary of the topological surface formed by the ribbon graph.”

**Sources:**

- [M. Kontsevich, Intersection theory on the moduli space of curves and the matrix Airy function, Communications in Mathematical Physics 147 (1992), 1–23](https://doi.org/10.1007/BF02099526)
- [J. L. Harer, The virtual cohomological dimension of the mapping class group of an orientable surface, Inventiones Mathematicae 84 (1986), 157–176](https://doi.org/10.1007/BF01388737)

### Subgraph edge density equals the arboricity of any graph

**Remember:** Since every forest has ≤ \|V\| − 1 edges, max ⌈\|E(H)\|/(\|V(H)\| − 1)⌉ bounds arboricity, and Nash–Williams proved it exact.

*True by definition.* Rank \#6706. MSC 05C42 (Density (toughness, etc.)), 05C05. arXiv math.CO. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The arboricity a(G) of an undirected graph G is the minimum number of edge-disjoint forests whose union covers all edges of G.

**Problem.** Nash–Williams arboricity theorem: a(G) equals the maximum of ⌈\|E(H)\|/(\|V(H)\| − 1)⌉ over all subgraphs H of G with at least two vertices.

**How the definition helps.** Each forest contributes at most \|V(H)\| − 1 edges inside any subgraph H, so at least ⌈\|E(H)\|/(\|V(H)\| − 1)⌉ forests are clearly required (our own). Nash–Williams proved this density bottleneck is also sufficient, a cornerstone of matroid union theory.

**Wikipedia:** [Arboricity](https://en.wikipedia.org/wiki/Arboricity). It says: “The arboricity of an undirected graph is the minimum number of forests into which its edges can be partitioned. Equivalently it is the minimum number of spanning forests needed to cover all the edges of the graph. The Nash-Williams theorem provides necessary and sufficient conditions for when a graph is k-arboric.”

**Sources:**

- C. St. J. A. Nash-Williams, Decomposition of finite graphs into forests, J. London Math. Soc. 39 (1964) 12

### Brambles give an exact dual certificate for large treewidth

**Remember:** Pairwise touching connected subgraphs form a bramble whose hitting number exactly equals treewidth plus one.

*Makes the theorem clean to state or prove.* Rank \#6031. MSC 05C83 (Graph minors). arXiv math.CO, cs.DM. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A bramble in a finite graph is a nonempty family of connected subgraphs that pairwise touch, meaning any two share a vertex or are joined by an edge. Its order is the fewest vertices in a set that meets every member.

**Problem.** A finite graph has treewidth at least k exactly when it has a bramble of order k + 1. Treewidth is the least width of a tree decomposition, which arranges vertex sets called bags along a tree, and the width is the largest bag size minus one.

**How the definition helps.** In every tree decomposition some bag meets every member of a bramble, so that bag has at least the bramble's order of vertices (our own). This gives the easy direction. The Seymour–Thomas theorem gives the converse, a bramble whose order is the treewidth plus one.

**Wikipedia:** [https://en.wikipedia.org/wiki/Bramble\_(graph<sub>theory</sub>)](https://en.wikipedia.org/wiki/https%3A//en.wikipedia.org/wiki/Bramble_%28graph_theory%29). It says: “Seymour and Thomas proved that the order of a bramble (or equivalently, of a haven) characterizes treewidth: if k is the largest possible order among all brambles of a graph, then the graph has treewidth k − 1.”

**Paper or page:** [Combing a Linkage in an Annulus](https://arxiv.org/abs/2207.04798). It says: “A graph G has a bramble of order k+1 if and only if tw(G) ≥ k.”

**Sources:**

- [Petr A. Golovach, Giannos Stamoulis, Dimitrios M. Thilikos, Combing a Linkage in an Annulus, arXiv:2207.04798 (2022)](https://arxiv.org/abs/2207.04798)

### Rooted maps have no automorphisms, making planar map counts exact

**Remember:** Marking one root dart forces every map automorphism to fix all reachable darts, killing symmetry factors in counting.

*True by definition.* Rank \#10372. MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory), 05C30, 05A15. arXiv math.CO. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A connected map is a set of darts (half-edges) with two permutations that together reach every dart from any one. One permutation turns darts around vertices, and a fixed-point-free involution pairs darts into edges. A rooted map marks one dart, the root, and its automorphisms are the dart bijections that commute with both permutations and fix the root.

**Problem.** A rooted map has no automorphism other than the identity. So rooted maps, such as rooted triangulations of the plane, can be counted with no correction for symmetry.

**How the definition helps.** An automorphism commutes with both permutations and fixes the root, so it fixes every image of the root under them. Connectedness makes every dart such an image, so the automorphism is the identity.

**nLab:** [combinatorial map](https://ncatlab.org/nlab/show/combinatorial+map). It says: “Later I realized that the distinguishing feature and the great advantage of rooted maps is that they have no symmetry. Automorphisms seem to complicate enumerative problems.”

**Sources:**

- [W. T. Tutte, A Census of Planar Triangulations, Canadian Journal of Mathematics 14 (1962)](https://doi.org/10.4153/CJM-1962-002-9)
- [W. T. Tutte, A Census of Planar Maps, Canadian Journal of Mathematics (1963)](https://doi.org/10.4153/CJM-1963-029-x)

### Acyclic orientations explain Stanley's chromatic reciprocity

**Remember:** Orienting each edge toward its higher color pairs colorings with acyclic orientations, interpreting (−1)ⁿP<sub>G</sub>(−1).

*Makes the theorem clean to state or prove.* Rank \#8099. MSC 05C31 (Graph polynomials), 06A07. arXiv math.CO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An acyclic orientation of a finite simple graph directs each edge so that no directed cycle arises. A proper colouring by 1 to k gives one: direct each edge toward its higher colour.

**Problem.** Let χ be the chromatic polynomial of a finite simple graph on n vertices, and let k be a positive integer. Then (−1)ⁿχ(−k) counts pairs of an acyclic orientation and a labeling by 1 to k that weakly increases along every arrow.

**How the definition helps.** Each proper colouring by 1 to k strictly increases along the arrows of exactly one acyclic orientation, so χ(k) counts such pairs. For one orientation, these labelings are the strictly order-preserving maps from a poset to 1, …, k (our own). Order-polynomial reciprocity turns the value at −k of their counting polynomial into (−1)ⁿ times the number of weakly order-preserving maps (our own). Summing over orientations gives the result, and these weak labelings need not be proper colourings (our own).

**Paper or page:** [q-Chromatic polynomials](https://arxiv.org/abs/2403.19573v1). It says: “where the sum is over all pairs of an n-coloring c and a compatible acyclic orientation ρ.”

**Sources:**

- [q-Chromatic polynomials](https://arxiv.org/abs/2403.19573v1)

### The exponential graph focuses Hedetniemi's conjecture on one graph

**Remember:** Adjoining product G × H to exponential graph K<sub>k</sub><sup>G</sup> turns k-colorability of every product partner into coloring K<sub>k</sub><sup>G</sup> alone.

*Makes the theorem clean to state or prove.* Rank \#12783. MSC 05C76 (Graph operations (line graphs, products, etc.)), 05C15, 05C60. arXiv math.CO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The exponential graph Kᴳ has the functions from V(G) to V(K) as vertices. Functions f, g are adjacent when f(u) and g(v) are adjacent in K for every edge uv of G, in both orders. The product G × H joins two pairs of vertices exactly when they are adjacent in both coordinates.

**Problem.** Suppose a finite graph G is not k-colourable, and let Kₖ be the complete graph on k vertices. Then every graph H with G × H k-colourable is itself k-colourable exactly when the exponential graph Kₖᴳ is k-colourable.

**How the definition helps.** A k-colouring c of G × H is an edge-preserving map to Kₖ, and it becomes the map sending h to the function g ↦ c(g,h) (our own). The adjacency rule says exactly that this map from H to Kₖᴳ preserves edges, and the step reverses (our own). So a k-colouring of Kₖᴳ gives one of every such H. Conversely Kₖᴳ is itself such an H, because its identity map gives a k-colouring of G × Kₖᴳ.

**Wikipedia:** [https://en.wikipedia.org/wiki/Hedetniemi%27s<sub>conjecture</sub>](https://en.wikipedia.org/wiki/https%3A//en.wikipedia.org/wiki/Hedetniemi%2527s_conjecture). It says: “In other words, Hedetniemi's conjecture can be seen as a statement on exponential graphs: for every integer k, the graph Kₖᴳ is either k-colorable, or it contains a loop (meaning G is k-colorable).”

**Paper or page:** [A survey on Hedetniemi's conjecture](https://arxiv.org/abs/2502.16078). It says: “For any graphs G,H,K, G × H → K if and only if H → Kᴳ.”

**Sources:**

- [Xuding Zhu, A survey on Hedetniemi's conjecture, arXiv:2502.16078 (2025)](https://arxiv.org/abs/2502.16078)

### Graph toughness makes 1-toughness necessary for Hamiltonicity

**Remember:** Measuring min \|S\|/c(G − S) over separating sets immediately forces every Hamiltonian graph to be 1-tough.

*True by definition.* Rank \#9953. MSC 05C42 (Density (toughness, etc.)), 05C45. arXiv math.CO. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A graph G is t-tough if removing any vertex set S that disconnects G into c(G − S) ≥ 2 components satisfies \|S\| ≥ t·c(G − S). The toughness of a non-complete graph is the largest such t.

**Problem.** Chvátal's theorem: every Hamiltonian graph is 1-tough, whereas non-Hamiltonian graphs exist of toughness arbitrarily close to 2 (Bauer–Broersma–Veldman).

**How the definition helps.** Deleting k vertices from a spanning cycle splits the cycle into at most k arcs, so the supergraph G − S can have at most k components, making 1-toughness a one-line necessity test (our own). Finding sufficient toughness thresholds or claw-free cases is where the deep work lies.

**Wikipedia:** [Graph toughness](https://en.wikipedia.org/wiki/Graph_toughness). It says: “A graph G is said to be t-tough for a given real number t if, for every integer k &gt; 1, G cannot be split into k different connected components by the removal of fewer than tk vertices. Chvátal (1973) observed that every cycle, and therefore every Hamiltonian graph, is 1-tough”

**Sources:**

- V. Chvátal, Tough graphs and Hamiltonian circuits, Discrete Math. 5 (1973) 215–228

### Unique medians make every retract of a median graph median

**Remember:** Requiring a unique shortest-path median forces any distance-preserving retraction to fix medians inside the retract.

*True by definition.* Rank \#6224. MSC 05C12 (Distance in graphs), 05C60. arXiv math.CO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A median graph is a connected graph in which every three vertices a, b, c have exactly one median m(a,b,c): a vertex that lies on a shortest path between each two of them. A retraction of a graph G is a graph homomorphism φ from G to itself with φ(v) = v for every vertex v of the image, and the image φ(G) is called a retract of G.

**Problem.** Every retract of a median graph is a median graph. In particular, every retract of a hypercube graph is a median graph.

**How the definition helps.** A retraction φ does not increase distances and fixes the retract, so distances in the retract equal those in G, and φ maps the median m(a,b,c) of three vertices of the retract to a vertex that again lies on a shortest path between each two of them. Because medians in G are unique, φ(m(a,b,c)) = m(a,b,c), so the median lies in the retract and is the only median there. The deep statement is the converse, Bandelt's theorem that every median graph is a retract of a hypercube.

**Wikipedia:** [Median graph](https://en.wikipedia.org/wiki/Median_graph). It says: “Therefore, φ(G) contains medians of all triples of its vertices, and must also be a median graph.”

**Sources:**

- [H.-J. Bandelt, Retracts of hypercubes, Journal of Graph Theory 8 (1984), 501–510](https://doi.org/10.1002/jgt.3190080407)

### Nowhere-zero group flows turn integer flow theorems into group counting

**Remember:** Taking edge flows in any finite abelian group A makes the flow count depend only on \|A\| and simplifies Seymour's 6-flow.

*Makes the theorem clean to state or prove.* Rank \#8295. MSC 05C21 (Flows in graphs). arXiv math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A flow on an oriented finite graph gives each edge a value in an abelian group, such as ℤ₂ × ℤ₃, so that inflow equals outflow at every vertex. It is nowhere-zero if no edge gets zero, and an integer k-flow uses integers strictly between −k and k.

**Problem.** Every bridgeless finite graph, one with no edge whose removal increases the number of components, has a nowhere-zero integer 6-flow.

**How the definition helps.** Group values let one prove the theorem for the group ℤ₂ × ℤ₃, which has six elements: Seymour shows that every bridgeless graph has a nowhere-zero ℤ₂ × ℤ₃-flow. Tutte's theorem, that a nowhere-zero M-flow exists exactly when a nowhere-zero integer \|M\|-flow exists, turns this into an integer 6-flow.

**Wikipedia:** [https://en.wikipedia.org/wiki/Nowhere-zero<sub>flow</sub>](https://en.wikipedia.org/wiki/https%3A//en.wikipedia.org/wiki/Nowhere-zero_flow). It says: “(Tutte 1950) A graph G has an M-flow if and only if it has a \|M\|-flow.”

**Paper or page:** [A short proof of Seymour's 6-flow theorem](https://arxiv.org/abs/2307.04768). It says: “Every 2-edge-connected digraph has a nowhere-zero ℤ₂ × ℤ₃-flow.”

**Sources:**

- [Matt DeVos, Kathryn Nurse, A short proof of Seymour's 6-flow theorem, arXiv:2307.04768 (2023)](https://arxiv.org/abs/2307.04768)

### Quotienting by the reduced Laplacian makes the sandpile order a determinant

**Remember:** Defining the sandpile group as ℤ<sup>n−1</sup> modulo the reduced Laplacian makes its order det(L′), the spanning-tree count.

*True by definition.* Rank \#7170. MSC 05C50 (Graphs and linear algebra (matrices, eigenvalues, etc.)), 05C57. arXiv math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Fix a sink vertex in a finite connected loopless graph. The reduced Laplacian Δ′ is the degree matrix minus the adjacency matrix, with the sink row and column removed. The sandpile group is the group of integer vectors indexed by the other vertices, modulo the integer span of the columns of Δ′.

**Problem.** The sandpile group has order det Δ′, which is the number of spanning trees of the graph.

**How the definition helps.** A full-rank integer lattice has index equal to the absolute value of its basis determinant, so the group has order \|det Δ′\| (our own). The matrix-tree theorem says det Δ′ is the number of spanning trees, so it is positive. With the other definition, by recurrent sandpile states, the work is to prove that these states form a group isomorphic to this quotient.

**Wikipedia:** [Abelian sandpile model](https://en.wikipedia.org/wiki/Abelian_sandpile_model). It says: “Given the isomorphisms stated above, the order of the sandpile group is the determinant of Δ′, which by the matrix tree theorem is the number of spanning trees of the graph.”

**Paper or page:** [The critical group of a combinatorial map](https://arxiv.org/abs/2308.13342v2). It says: “Let G be a connected, loopless, abstract graph. Then the order of its critical group K(G) is the number of spanning trees of G.”

**Sources:**

- [D. Dhar, Self-organized critical state of sandpile automaton models, Physical Review Letters 64 (1990) 1613–1616](https://doi.org/10.1103/PhysRevLett.64.1613)

### Clustering plus log-diameter defines small-world networks cleanly

**Remember:** Pairing high clustering with O(log N) typical distance separates small-world graphs from grids and random graphs.

*Makes the theorem clean to state or prove.* Rank \#5088. MSC 05C82 (Small world graphs, complex networks (graph-theoretic aspects)), 05C80. arXiv math.CO, cs.SI. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A small-world network is a graph family whose typical shortest-path distance L grows logarithmically with vertex count N (L ∝ log N) while its clustering coefficient (fraction of closed triangles among length-2 paths) remains bounded away from zero.

**Problem.** Watts–Strogatz phenomenon: rewiring even a tiny random fraction p of edges in a regular ring lattice drops average path length from linear to O(log N) while keeping clustering high.

**How the definition helps.** Pairing local triangle density with global logarithmic distance isolates the exact regime missed by pure lattices (large distance) and sparse Erdős–Rényi random graphs (vanishing clustering) (our own). A handful of random shortcuts collapse global distances long before they erode local neighborhoods.

**Wikipedia:** [Small-world network](https://en.wikipedia.org/wiki/Small-world_network). It says: “a small-world network is defined to be a network where the typical distance L between two randomly chosen nodes (the number of steps required) grows proportionally to the logarithm of the number of nodes N in the network, that is: L∝log⁡N while the global clustering coefficient, a measure of the degree to which nodes in a graph tend to cluster together, is not small.”

**Sources:**

- D. J. Watts, S. H. Strogatz, Collective dynamics of 'small-world' networks, Nature 393 (1998) 440–442

### Graph bandwidth links line layouts to matrix band width and proper intervals

**Remember:** Minimizing max \|f(u) − f(v)\| over line layouts equates matrix bandwidth with proper-interval clique size minus one.

*True by definition.* Rank \#10457. MSC 05C78 (Graph labelling (graceful graphs, bandwidth, etc.)), 05C83. arXiv math.CO, cs.DM. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The bandwidth of a graph G is the minimum over all injective labelings f : V(G) → ℤ of the longest edge span max{\|f(u) − f(v)\| : uv ∈ E(G)}.

**Problem.** The bandwidth of G equals both the minimum bandwidth of any symmetric adjacency matrix of G under row–column permutations and one less than the minimum clique number of a proper interval supergraph of G.

**How the definition helps.** Placing vertices along ℤ orders the rows and columns of the adjacency matrix so every nonzero entry lies within distance k of the diagonal iff max \|f(u) − f(v)\| ≤ k (our own). Replacing each vertex with the interval \[f(v), f(v) + k\] builds a unit-interval supergraph whose cliques have size at most k + 1.

**Wikipedia:** [Graph bandwidth](https://en.wikipedia.org/wiki/Graph_bandwidth). It says: “In terms of matrices, the (unweighted) graph bandwidth is the minimal bandwidth of a symmetric matrix which is an adjacency matrix of the graph. The bandwidth may also be defined as one less than the maximum clique size in a proper interval supergraph of the given graph, chosen to minimize its clique size.”

**Sources:**

- P. Z. Chinn, J. Chvátalová, A. K. Dewdney, N. E. Gibbs, The bandwidth problem for graphs and matrices—a survey, J. Graph Theory 6 (1982) 223–254

### Non-backtracking edge matrices turn prime cycle products into determinants

**Remember:** Lifting walks to directed non-backtracking edges turns the infinite Ihara zeta prime-cycle product into 1/det(I − uM).

*True by definition.* Rank \#10573. MSC 05C50 (Graphs and linear algebra (matrices, eigenvalues, etc.)), 05C30. arXiv math.CO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The edge matrix M of a finite simple graph is indexed by its directed edges. Its entry M(e,f) is 1 when f starts where e ends and is not the reverse of e, else 0. A prime cycle is a closed walk that never reverses an edge, even on closing, and is not a shorter walk repeated, taken up to its starting point.

**Problem.** The Ihara zeta function is the product of 1/(1 − t<sup>ℓ</sup>) over all prime cycles, where ℓ is the length of the cycle. Its reciprocal equals det(I − tM).

**How the definition helps.** Because M forbids reversal at each step, tr Mᵐ counts the closed walks of length m that never reverse an edge, each with a marked start (our own). Then log det(I − tM)⁻¹ is the sum of tr(Mᵐ)tᵐ/m over m ≥ 1 (our own). Grouping the walks by their prime cycle turns this sum into the logarithm of the zeta product (our own).

**Paper or page:** [On the double covers of a line graph](https://arxiv.org/abs/2202.04756v2). It says: “Let M be the edge adjacency matrix of a graph X. Then ζₓ(u)⁻¹ = det(I−Mu).”

**Sources:** none listed.

### Dependency graphs relax independence to power the Lovász Local Lemma

**Remember:** Recording local event dependencies in a sparse graph guarantees avoiding all bad events when ep(d + 1) ≤ 1.

*Makes the theorem clean to state or prove.* Rank \#1292. MSC 05D40 (Probabilistic methods in extremal combinatorics, including polynomial methods (combinatorial Nullstellensatz, etc.)), 60C05. arXiv math.CO, math.PR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A dependency graph for events A₁, …, Aₙ joins edges so that each event Aᵢ is mutually independent of all events outside its closed neighborhood.

**Problem.** Lovász Local Lemma: if each bad event has probability at most p and degree at most d in a dependency graph with ep(d + 1) ≤ 1, then with positive probability no bad event occurs.

**How the definition helps.** Replacing global independence with bounded local dependency lets conditioning on non-neighbors drop out cleanly in induction, bounding every conditional probability P(Aᵢ \| ⋂<sub>j∈S</sub> Āⱼ) ≤ xᵢ &lt; 1 (our own).

**Wikipedia:** [Lovász local lemma](https://en.wikipedia.org/wiki/Lov%C3%A1sz_local_lemma). It says: “As long as the events are "mostly" independent from one another and aren't individually too likely, then there will still be a positive probability that none of them occurs.”

**Sources:**

- P. Erdős and L. Lovász, Problems and results on 3-chromatic hypergraphs and some related questions, Infinite and Finite Sets (1975) 609–627

### Combinatorial lines in \[k\]ⁿ prove Hales–Jewett and imply Van der Waerden

**Remember:** Replacing wildcard coordinates in a cube \[k\]ⁿ defines combinatorial lines whose coloring theorem projects to Van der Waerden.

*Makes the theorem clean to state or prove.* Rank \#2197. MSC 05D10 (Ramsey theory). arXiv math.CO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A combinatorial line in the cube \[k\]ⁿ comes from a word of length n containing at least one wildcard x, obtained by substituting x = 1, 2, …, k simultaneously in all wildcard positions.

**Problem.** Hales–Jewett theorem: for any k and c, every c-coloring of \[k\]ⁿ for sufficiently large n contains a monochromatic combinatorial line, immediately implying Van der Waerden's theorem on arithmetic progressions.

**How the definition helps.** Working with pure wildcard words strips away arithmetic so color-focusing induction runs cleanly on the alphabet size k (our own). Reading base-k words as integers then projects any monochromatic combinatorial line straight to an arithmetic progression (our own).

**Wikipedia:** [Hales–Jewett theorem](https://en.wikipedia.org/wiki/Hales%E2%80%93Jewett_theorem). It says: “The words w(1), w(2), ..., w(n) obtained by replacing all instances of the special element x with 1, 2, ..., n, form a combinatorial line in the space WHn”

**Sources:**

- A. W. Hales and R. I. Jewett, Regularity and positional games, Transactions of the AMS 106 (1963) 222–229

### Grid interpolation weights isolate top-degree coefficients

**Remember:** Lagrange grid weights annihilate lower-degree monomials, forcing a polynomial with nonzero top term to survive on a grid.

*True by definition.* Rank \#3774. MSC 05D40 (Probabilistic methods in extremal combinatorics, including polynomial methods (combinatorial Nullstellensatz, etc.)). arXiv math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Fix a grid S₁ × ⋯ × Sₙ of elements of a field, with \|Sᵢ\| = kᵢ + 1. The grid weight of a grid point s is the product over i of 1/∏(sᵢ − s′), where s′ runs over the other elements of Sᵢ. The weighted grid sum of a polynomial P is the sum over grid points s of P(s) times the grid weight of s.

**Problem.** If a polynomial P over the field has total degree at most k₁ + ⋯ + kₙ, its weighted grid sum is the coefficient of x₁ᵏ¹⋯xₙᵏⁿ in P. So P is nonzero somewhere on the grid when that coefficient is nonzero.

**How the definition helps.** The weighted grid sum splits over coordinates, so each monomial gives a product of one-variable sums (our own). In one variable, the weighted sum of tᵐ over Sᵢ is 0 for m &lt; kᵢ and 1 for m = kᵢ (our own). Every other monomial of total degree at most k₁ + ⋯ + kₙ has some exponent below kᵢ and gives zero, while the target gives one (our own). Without the degree condition this fails: x − x² vanishes on {0,1} although its x-coefficient is nonzero (our own).

**Paper or page:** [Additive colorings of planar graphs](https://arxiv.org/abs/1202.0667v2). It says: “Suppose that there is a nonvanishing monomial x₁ᵏ¹⋯xₙᵏⁿ in P such that k₁+⋯+kₙ=deg(P).”

**Sources:**

- [Noga Alon, Combinatorial Nullstellensatz (1999)](https://doi.org/10.1017/S0963548398003411)

### Colex order minimizes lower shadows in Kruskal–Katona

**Remember:** Ordering k-sets by largest differing element makes initial segments minimize the size of the (k − 1)-shadow.

*Makes the theorem clean to state or prove.* Rank \#6630. MSC 05D05 (Extremal set theory). arXiv math.CO. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Colex order compares two k-element sets of positive integers by the largest element in which they differ: the set containing it comes later. An initial colex segment is the family of the first m sets in this order, for some m. The lower shadow of a family is the set of (k − 1)-sets obtained by removing one element from a member.

**Problem.** Among all families of m sets of k positive integers, the initial colex segment has the smallest lower shadow. Its lower shadow is an initial colex segment of (k − 1)-sets.

**How the definition helps.** An initial colex segment uses only small elements for as long as possible, so its sets share many (k − 1)-subsets (our own). The Kruskal–Katona theorem does the real work: no family of the same size has a smaller lower shadow. The shadow is again an initial segment, because grouping sets by their largest element leaves smaller initial segments once that element is removed (our own).

**Paper or page:** [Diversity](https://arxiv.org/abs/1811.01111v1). It says: “If ℱ ⊆ (\[n\] choose k), then \|∂ℱ\| ≥ ∂𝒞(\[n\],\|ℱ\|,k).”

**Sources:** none listed.

### Real-stable generating polynomials make strongly Rayleigh laws survive conditioning

**Remember:** Forbidding upper-half-plane zeros of ∑ P(S)x<sup>S</sup> preserves stability under conditioning, giving negative dependence.

*True by definition.* Rank \#8067. MSC 05D40 (Probabilistic methods in extremal combinatorics, including polynomial methods (combinatorial Nullstellensatz, etc.)). arXiv math.CO. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Encode a random subset of a finite set by its generating polynomial, the sum over subsets S of P(S) times the product of the variables xᵢ for i in S. The law is strongly Rayleigh when this polynomial is stable, that is, it has no zero with every variable in the open upper half-plane.

**Problem.** Conditioning a strongly Rayleigh random subset on inclusion or exclusion of an element preserves the property if the event has positive probability.

**How the definition helps.** Conditioning becomes an operation on one polynomial: setting xᵢ = 0 keeps the subsets without i, and differentiating in xᵢ, then multiplying by xᵢ, keeps those with i (our own). These operations preserve stability, and dividing by the positive event probability does too (our own).

**Paper or page:** [Stable multivariate Narayana polynomials and labeled plane trees](https://arxiv.org/abs/2403.15058v2). It says: “Given i,j ∈ \[n\], the following operations preserve real stability of f ∈ ℝ\[x\]:”

**Sources:** none listed.

### Involutive generators give Coxeter groups length, reduced words, and reflections

**Remember:** Presenting groups by involutions (s<sub>i</sub> s<sub>j</sub>)<sup>m<sub>ij</sub></sup> = 1 gives word length and exchange unifying reflection groups.

*True by definition.* Rank \#380. MSC 05E16 (Combinatorial aspects of groups and algebras), 20F55. arXiv math.CO, math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Coxeter group is a group presented by generators s<sub>1</sub>, …, s<sub>n</sub> with relations s<sub>i</sub>² = 1 and (s<sub>i</sub> s<sub>j</sub>)<sup>m<sub>ij</sub></sup> = 1 for symmetric integers m<sub>ij</sub> ≥ 2 (or ∞). Its length ℓ(w) is the fewest generators needed to write w, and minimal expressions are reduced words.

**Problem.** A group generated by involutions is a Coxeter group if and only if it satisfies the exchange condition, and the finite Coxeter groups are precisely the finite Euclidean reflection groups.

**How the definition helps.** Restricting all defining relations to pairwise orders of involutions builds a canonical geometric reflection representation on ℝ<sup>n</sup> where ℓ(w) counts inverted positive roots (our own). That root count immediately implies the exchange condition and gives the Bruhat partial order.

**Wikipedia:** [Coxeter group](https://en.wikipedia.org/wiki/Coxeter_group). It says: “A choice of reflection generators gives rise to a length function ℓ on a Coxeter group, namely the minimum number of uses of generators required to express a group element; this is precisely the length in the word metric in the Cayley graph. An expression for v using ℓ(v) generators is a reduced word.”

**Sources:**

- A. Björner, F. Brenti, Combinatorics of Coxeter Groups (2005)

### Schensted row-bumping bijects permutations with same-shape tableau pairs

**Remember:** Bumping entries down rows into a tableau P while recording shapes in Q bijects Sₙ with pairs of same-shape SYT.

*True by definition.* Rank \#3027. MSC 05E10 (Combinatorial aspects of representation theory), 05A05. arXiv math.CO, math.RT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Schensted insertion inserts a value x into a standard Young tableau by replacing the smallest larger entry in row 1 and bumping it into row 2, repeating until an entry appends to a row; a recording tableau tracks where each new box appears.

**Problem.** Robinson–Schensted correspondence: permutations of length n biject with pairs (P, Q) of standard Young tableaux of the same shape λ ⊢ n, proving ∑<sub>λ⊢n</sub> (f<sup>λ</sup>)² = n!, with λ₁ equal to the longest increasing subsequence.

**How the definition helps.** Recording the growth order in Q makes every bumping step uniquely reversible from the newest corner back to row 1 (our own). Tracking the first row length directly reads off the longest increasing subsequence (our own).

**Wikipedia:** [Robinson–Schensted correspondence](https://en.wikipedia.org/wiki/Robinson%E2%80%93Schensted_correspondence). It says: “In mathematics, the Robinson–Schensted correspondence is a bijective correspondence between permutations and pairs of standard Young tableaux of the same shape.”

**Sources:**

- C. Schensted, Longest increasing and decreasing subsequences, Canadian Journal of Mathematics 13 (1961) 179–191

### Newton polytopes make generic polynomial root counts equal mixed volume

**Remember:** Taking convex hulls of exponent vectors replaces Bézout's degree product with exact mixed volume for generic torus solutions.

*True by definition.* Rank \#4987. MSC 05E14 (Combinatorial aspects of algebraic geometry), 52B20, 65H14. arXiv math.CO, math.AG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Newton polytope of a Laurent polynomial f(x<sub>1</sub>, …, x<sub>n</sub>) = ∑ c\_α x<sup>α</sup> is the convex hull in ℝ<sup>n</sup> of the exponent vectors α with nonzero coefficient c\_α.

**Problem.** Bernstein–Kushnirenko–Khovanskii (BKK) theorem: for generic nonzero coefficients, the number of solutions in (ℂ\*)<sup>n</sup> of f<sub>1</sub> = ⋯ = f<sub>n</sub> = 0 equals the mixed volume of their Newton polytopes.

**How the definition helps.** Recording only the convex hull of monomial supports discards irrelevant zero coefficients that inflate Bézout's total-degree bound (our own). Toric geometry compactifies (ℂ\*)<sup>n</sup> along the normal fan of the polytope sum so mixed volume counts the exact intersection number.

**Wikipedia:** [Bernstein–Kushnirenko theorem](https://en.wikipedia.org/wiki/Bernstein%E2%80%93Kushnirenko_theorem). It says: “The Bernstein–Kushnirenko theorem, also called Bernstein–Khovanskii–Kushnirenko theorem (BKK theorem), states that the number of nonzero complex solutions of a system of Laurent polynomial equations f1=⋯=fn=0 is equal to the mixed volume of the Newton polytopes of such polynomials, assuming that all nonzero coefficients of fn are generic.”

**Sources:**

- D. N. Bernstein, The number of roots of a system of equations, Funct. Anal. Appl. 9 (1975) 183–185

### Schur polynomials as GLₙ(ℂ) characters prove Littlewood–Richardson positivity

**Remember:** Realizing s\_λ as irreducible GLₙ(ℂ) characters turns s\_λs\_μ expansion into tensor-product multiplicities, hence ≥ 0.

*True by definition.* Rank \#3870. MSC 05E05 (Symmetric functions and generalizations), 05E10, 20G05. arXiv math.CO, math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A polynomial representation of GLₙ(ℂ) is one whose matrix entries are polynomials in the entries of the group element. The irreducible ones correspond to the partitions λ with at most n parts. The Schur polynomial s\_λ is the character of the one for λ: the trace of the diagonal matrix with entries x₁, …, xₙ.

**Problem.** The product of two Schur polynomials in n variables expands in the Schur basis with nonnegative integer coefficients. These are the Littlewood–Richardson coefficients for the partitions with at most n parts.

**How the definition helps.** A product of two Schur polynomials is the character of a tensor product, because traces multiply on tensor products (our own). The tensor product splits into irreducible polynomial representations by complete reducibility (our own). So each coefficient is the number of times an irreducible summand occurs, a nonnegative integer.

**Wikipedia:** [Schur polynomial](https://en.wikipedia.org/wiki/Schur_polynomial). It says: “In representation theory they are the characters of polynomial irreducible representations of general linear groups.”

**Sources:** none listed.

### Specht modules construct all irreducible S<sub>n</sub>-representations from tableaux

**Remember:** Antisymmetrizing row tabloids along columns builds one Specht module S<sup>λ</sup> per partition, exhausting all S<sub>n</sub> irreps.

*True by definition.* Rank \#6003. MSC 05E10 (Combinatorial aspects of representation theory), 20C30. arXiv math.CO, math.RT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a partition λ of n, a tabloid {T} is an equivalence class of Young tableaux of shape λ modulo row permutations. The polytabloid e<sub>T</sub> alternates {T} over the column stabilizer of T, and the Specht module S<sup>λ</sup> is the S<sub>n</sub>-span of all polytabloids of shape λ.

**Problem.** Over any field of characteristic 0, the Specht modules S<sup>λ</sup> as λ ranges over partitions of n form a complete list of pairwise non-isomorphic irreducible representations of the symmetric group S<sub>n</sub>.

**How the definition helps.** Symmetrizing along rows (via tabloids) and antisymmetrizing along columns matches the exact dominance-order pairing of Young's rule (our own). The standard polytabloids form an explicit characteristic-free basis of S<sup>λ</sup> whose size is the number of standard Young tableaux.

**Wikipedia:** [Specht module](https://en.wikipedia.org/wiki/Specht_module). It says: “A tabloid is an equivalence class of Young tableaux where two labellings are equivalent if one is obtained from the other by permuting the entries of each row. They are indexed by partitions, and in characteristic 0 the Specht modules of partitions of n form a complete set of irreducible representations of the symmetric group on n points.”

**Sources:**

- B. E. Sagan, The Symmetric Group (2nd ed., 2001)

### Cluster mutation produces Laurent rings whose finite types are Dynkin

**Remember:** Generating a ring by binomial seed mutations forces the Laurent phenomenon and classifies finite types by Dynkin diagrams.

*Makes the theorem clean to state or prove.* Rank \#3281. MSC 05E16 (Combinatorial aspects of groups and algebras), 13F60. arXiv math.CO, math.RA. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A cluster algebra of rank n is a commutative integral domain generated by overlapping n-element subsets (clusters) linked by involutive seed mutations that replace one variable x<sub>k</sub> via a binomial exchange relation x<sub>k</sub> x<sub>k</sub>′ = M\_+ + M\_-.

**Problem.** Fomin–Zelevinsky theorems: every cluster variable is a Laurent polynomial in the variables of any fixed cluster (the Laurent phenomenon), and a cluster algebra has finitely many seeds if and only if its exchange graph is mutation-equivalent to a Dynkin diagram.

**How the definition helps.** Closing a seed under skew-symmetrizable binomial exchanges cancels all non-monomial denominators across mutations despite iterated rational division (our own). Tracking the resulting exchange matrices reduces finite-type classification directly to Cartan–Killing Dynkin types.

**Wikipedia:** [Cluster algebra](https://en.wikipedia.org/wiki/Cluster_algebra). It says: “A cluster algebra of rank n is an integral domain A, together with some subsets of size n called clusters whose union generates the algebra A and which satisfy various conditions. Fomin &amp; Zelevinsky (2003) showed that the cluster algebras of finite type can be classified in terms of the Dynkin diagrams of finite-dimensional simple Lie algebras.”

**Sources:**

- S. Fomin, A. Zelevinsky, Cluster algebras II: Finite type classification, Invent. Math. 154 (2003) 63–121

### Semistandard Young tableaux make Kostka numbers nonnegative

**Remember:** Defining s\_λ as the weight sum over semistandard tableaux makes Kostka coefficients K<sub>λμ</sub> manifestly nonnegative counts.

*True by definition.* Rank \#5829. MSC 05E05 (Symmetric functions and generalizations), 05E10. arXiv math.CO, math.RT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A semistandard tableau of shape λ fills the rows of λ with labels 1 to n, weakly increasing across rows and strictly increasing down columns. The Schur polynomial sums, over these tableaux, the monomial with one factor xᵢ for each label i.

**Problem.** The Schur polynomial expands in monomial symmetric polynomials with nonnegative integer coefficients, the Kostka numbers. Each basis polynomial sums the distinct monomials whose exponents rearrange a fixed list.

**How the definition helps.** The coefficient of x<sup>μ</sup> counts tableaux with μᵢ labels equal to i, so it is a nonnegative integer. The symmetry of the Schur polynomial makes this count the same for every rearrangement of μ, so it is the coefficient of one monomial symmetric polynomial. With this definition the work is to prove symmetry, for example by the Bender–Knuth involutions (our own).

**Wikipedia:** [Schur polynomial](https://en.wikipedia.org/wiki/Schur_polynomial). It says: “The Kostka numbers K\_λμ are given by the number of semi-standard Young tableaux of shape λ and weight μ.”

**Sources:** none listed.

### Stanley–Reisner rings turn simplicial spheres into Cohen–Macaulay algebra

**Remember:** Modding out non-face squarefree monomials turns h-vectors into Hilbert functions, proving the Upper Bound Theorem.

*Makes the theorem clean to state or prove.* Rank \#2443. MSC 05E40 (Combinatorial aspects of commutative algebra), 13F55, 52B22. arXiv math.CO, math.AC. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Stanley–Reisner (face) ring k\[Δ\] of a finite simplicial complex Δ on vertices x₁, …, xₙ is the polynomial ring k\[x₁, …, xₙ\] modulo the squarefree monomials corresponding to non-faces of Δ.

**Problem.** Stanley's Upper Bound Theorem: every simplicial sphere Δ has a Cohen–Macaulay face ring k\[Δ\], so its h-vector is the Hilbert function of a standard graded algebra and satisfies Macaulay's upper bounds.

**How the definition helps.** Killing non-face monomials makes the Hilbert series of k\[Δ\] encode the f-vector and h-vector directly (our own). Reisner's criterion shows simplicial spheres are Cohen–Macaulay, letting quotienting by a linear system of parameters bound hᵢ by Macaulay's theorem (our own).

**Wikipedia:** [Stanley–Reisner ring](https://en.wikipedia.org/wiki/Stanley%E2%80%93Reisner_ring). It says: “In particular, if the complex Δ is a simplicial sphere, that is, \|Δ\| is homeomorphic to a sphere, then it is Cohen–Macaulay over any field. This is a key step in Stanley's proof of the Upper Bound Conjecture.”

**Sources:**

- R. P. Stanley, The upper bound conjecture and Cohen–Macaulay rings, Studies in Applied Mathematics 54 (1975) 135–142

### Tableau weights turn the Cauchy identity into RSK matrix counting

**Remember:** Defining s\_λ as sums over semistandard tableaux makes ∑ s\_λ(x)s\_λ(y) = ∏(1 − x<sub>i</sub> y<sub>j</sub>)⁻¹ match RSK integer matrices.

*True by definition.* Rank \#1525. MSC 05E05 (Symmetric functions and generalizations). arXiv math.CO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A semistandard filling of the shape of λ puts positive integers in its boxes, weakly increasing along rows and strictly increasing down columns. The Schur function s\_λ sums, over all such fillings, the product of the variables x<sub>i</sub> over the entries i.

**Problem.** The sum over all shapes λ of s\_λ(x₁, x₂, …) s\_λ(y₁, y₂, …) equals the product of 1/(1 − xᵢyⱼ) over all pairs i, j.

**How the definition helps.** With fillings, both sides count nonnegative integer matrices by their row and column sums: each factor 1/(1 − xᵢyⱼ) chooses one matrix entry, and the left side counts pairs of fillings of equal shape (our own). The Robinson–Schensted–Knuth correspondence is a bijection between the two, and proving it is the main work (our own).

**nLab:** [Schur function](https://ncatlab.org/nlab/show/Schur+function). It says: “the corresponding Schur polynomial sλ is equal to the sum over the monomials”

**Paper or page:** [Growth diagram proofs for the Littlewood identities](https://arxiv.org/abs/2404.04014v1). It says: “\\sum<sub>\\lambda</sub> s\_\\lambda(\\mathbf{x})s\_\\lambda(\\mathbf{y}) &amp;= \\prod\_{\\substack{1 \\leq i \\leq n \\\\ 1 \\leq j \\leq m}} \\frac{1}{1-x<sub>iy</sub><sub>j</sub>},”

**Sources:** none listed.

### Divided differences make Schubert polynomials represent flag cohomology

**Remember:** Applying divided differences ∂<sub>i</sub> recursively yields unique stable polynomials multiplying like flag Schubert classes.

*True by definition.* Rank \#6645. MSC 05E14 (Combinatorial aspects of algebraic geometry), 14N15. arXiv math.CO, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Starting from the top permutation w<sub>0</sub> with 𝔖<sub>w<sub>0</sub></sub> = x<sub>1</sub><sup>(n−1)</sup> x<sub>2</sub><sup>(n−2)</sup> ⋯ x<sub>n−1</sub>, Schubert polynomials 𝔖<sub>w</sub> are defined recursively by divided difference operators ∂<sub>i</sub>(f) = (f − s<sub>i</sub> f)/(x<sub>i</sub> − x<sub>i+1</sub>) via 𝔖<sub>w s<sub>i</sub></sub> = ∂<sub>i</sub> 𝔖<sub>w</sub> whenever w(i) &gt; w(i + 1).

**Problem.** The Schubert polynomial 𝔖<sub>w</sub> is well defined, stabilizes as n grows, and uniquely represents the Schubert cycle of w in the cohomology ring H\*(Fl(n), ℤ) = ℤ\[x<sub>1</sub>, …, x<sub>n</sub>\]/I.

**How the definition helps.** Because divided differences satisfy the braid relations and ∂<sub>i</sub>² = 0, the recursion is independent of the reduced word for w<sub>0</sub> w (our own). Expanding products 𝔖<sub>u</sub> 𝔖<sub>v</sub> in the 𝔖<sub>w</sub> basis reads off flag-variety intersection numbers without quotienting by the ideal I.

**Wikipedia:** [Schubert polynomial](https://en.wikipedia.org/wiki/Schubert_polynomial). It says: “The Schubert polynomial 𝔖w is the unique homogeneous polynomial of degree ℓ(w) representing the Schubert cycle of w in the cohomology of the flag manifold Fl(m) for all sufficiently large m.”

**Sources:**

- A. Lascoux, M.-P. Schützenberger, Polynômes de Schubert, C. R. Acad. Sci. Paris 294 (1982) 447–450

### Bialternant determinant ratios make Schur polynomials symmetric

**Remember:** Dividing det(xᵢ<sup>λⱼ+n−j</sup>) by the Vandermonde determinant cancels every variable-swap sign, yielding a symmetric polynomial.

*True by definition.* Rank \#8745. MSC 05E05 (Symmetric functions and generalizations). arXiv math.CO. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Schur polynomial of a partition λ with at most n parts is the ratio of two alternating determinants: det(xᵢ<sup>(λⱼ + n − j)</sup>) divided by the Vandermonde determinant det(xᵢ<sup>(n − j)</sup>).

**Problem.** The determinant ratio is a polynomial that is invariant under every permutation of the variables.

**How the definition helps.** Swapping two variables swaps two rows of each determinant, so both change sign and their ratio is symmetric. It is a polynomial because setting xᵢ = xⱼ makes two numerator rows equal, so each xᵢ − xⱼ divides the numerator. The Vandermonde determinant is the product of these distinct irreducible factors, so it divides the numerator too (our own explanation).

**nLab:** [Schur function](https://ncatlab.org/nlab/show/Schur+function). It says: “Then the Schur polynomial attached to λ is the quotient”

**Wikipedia:** [Schur polynomial](https://en.wikipedia.org/wiki/Schur_polynomial). It says: “This is a symmetric function because the numerator and denominator are both alternating, and a polynomial since all alternating polynomials are divisible by the Vandermonde determinant.”

**Sources:** none listed.

### Shelling orders make simplicial complexes wedges of spheres

**Remember:** Ordering facets so each attaches along codimension-1 faces makes every full-boundary facet add one sphere to a wedge.

*Makes the theorem clean to state or prove.* Rank \#10394. MSC 05E45 (Combinatorial aspects of simplicial complexes), 55U10, 57Q05. arXiv math.CO, math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A pure simplicial complex is shellable if its facets can be ordered F₁, …, F<sub>m</sub> so each F<sub>j</sub> meets F₁ ∪ ⋯ ∪ F<sub>j−1</sub> in a nonempty union of codimension-1 faces of F<sub>j</sub>.

**Problem.** Every shellable simplicial complex is homotopy equivalent to a wedge of spheres (one for each facet attaching along its entire boundary), and its h-vector counts facets by their number of attached codimension-1 faces.

**How the definition helps.** Attaching a simplex along a proper union of codimension-1 faces is contractible and leaves homotopy type unchanged, while attaching along its full boundary adds one sphere to the wedge (our own). Counting minimal new faces directly yields h<sub>k</sub> ≥ 0 (our own).

**Wikipedia:** [Shelling (topology)](https://en.wikipedia.org/wiki/Shelling_%28topology%29). It says: “A shellable complex is homotopy equivalent to a wedge sum of spheres, one for each spanning simplex of corresponding dimension.”

**Sources:**

- A. Björner and M. L. Wachs, Shellable nonpure complexes and posets I, Transactions of the AMS 348 (1996) 1299–1327

### Intersection arrays turn distance-regular graphs into orthogonal polynomials

**Remember:** Uniform layer counts (b<sub>j</sub>, a<sub>j</sub>, c<sub>j</sub>) by distance put adjacency powers in a 3-term orthogonal-polynomial recurrence.

*True by definition.* Rank \#8693. MSC 05E30 (Association schemes, strongly regular graphs), 05C12. arXiv math.CO. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A connected graph of diameter d is distance-regular if for every distance j and every pair (u, v) at distance j, the numbers b<sub>j</sub> and c<sub>j</sub> of neighbors of u at distance j + 1 and j − 1 from v depend only on j. The tuple (b<sub>0</sub>, …, b<sub>d−1</sub>; c<sub>1</sub>, …, c<sub>d</sub>) is its intersection array.

**Problem.** A graph is distance-regular if and only if its distance matrices A<sub>0</sub>, …, A<sub>d</sub> satisfy A·A<sub>j</sub> = b<sub>j−1</sub> A<sub>j−1</sub> + a<sub>j</sub> A<sub>j</sub> + c<sub>j+1</sub> A<sub>j+1</sub>, so every A<sub>j</sub> is a degree-j polynomial in A and the graph has exactly d + 1 distinct eigenvalues.

**How the definition helps.** Uniform layer transition counts capture the algebraic strength of distance-transitivity without requiring any group automorphisms (our own). The tridiagonal matrix of intersection numbers shares the eigenvalues of A and yields Krein and integrality feasibility tests at once.

**Wikipedia:** [Distance-regular graph](https://en.wikipedia.org/wiki/Distance-regular_graph). It says: “The intersection array of a distance-regular graph is the array (b0,b1,…,bd−1;c1,…,cd) in which d is the diameter of the graph and for each 1≤j≤d, bj gives the number of neighbours of u at distance j+1 from v and cj gives the number of neighbours of u at distance j−1 from v for any pair of vertices u and v at distance j. It turns out that a graph G of diameter d is distance regular if and only if it has an intersection array in the preceding sense.”

**Sources:**

- A. E. Brouwer, A. M. Cohen, A. Neumaier, Distance-Regular Graphs (1989)

### Threshold upper sets canonically triangulate the order polytope

**Remember:** Slicing weakly increasing poset maps \[0,1\] by thresholds decomposes the order polytope into simplices of upper-set chains.

*True by definition.* Rank \#10368. MSC 05E45 (Combinatorial aspects of simplicial complexes), 06A07. arXiv math.CO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The order polytope of a finite poset is the set of maps from the poset to \[0,1\] that weakly increase along the order. An upper set contains every element above each of its elements. A threshold set of such a map is the upper set where its value is at least t, for some t in (0,1\].

**Problem.** The convex hulls of the indicators of chains of upper sets are simplices that triangulate the order polytope. A chain of upper sets is a family in which any two are nested.

**How the definition helps.** The values of a point split \[0,1\] into gaps, and each gap's length weights one threshold set (our own). So the point is a convex combination of the indicators of its threshold sets, which are nested, and it lies in one chain's simplex (our own). The sets with positive weight are fixed by the point, so two chain simplices meet in their common subchain's simplex, a common face (our own).

**Paper or page:** [Equatorial Flow Triangulations of Gorenstein Flow Polytopes](https://arxiv.org/abs/2408.05320v2). It says: “chains of nested upper order ideals correspond to the simplicies of the canonical triangulation.”

**Sources:** none listed.

### Ordered alphabet splitting gives quasisymmetric functions a coproduct

**Remember:** Placing one alphabet before another splits monomial quasisymmetric M\_α directly into deconcatenation tensors.

*True by definition.* Rank \#11771. MSC 05E05 (Symmetric functions and generalizations). arXiv math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let α be a list of positive integers. The monomial quasisymmetric function M\_α sums all monomials that put the entries of α, in order, as exponents on variables with strictly increasing indices. Its coproduct substitutes two alphabets, all of the first before all of the second, and reads a product of monomials from the two alphabets as a tensor.

**Problem.** The coproduct of M\_α sums M\_β ⊗ M\_γ over all cuts of α into consecutive pieces β and γ. Empty pieces are allowed, with M of the empty list equal to one.

**How the definition helps.** An increasing index list crosses from the first alphabet to the second once, possibly at an end, so it cuts α in two (our own). For each cut, the sum splits into a product of independent sums, which gives M\_β ⊗ M\_γ (our own).

**Paper or page:** [The Bernstein homomorphism via Aguiar-Bergeron-Sottile universality](https://arxiv.org/abs/1604.02969v2). It says: “Let γ ∈ Comp and k ∈ ℕ. Then, Δ⁽ᵏ⁻¹⁾Mγ = ∑\[(γ₁, γ₂, …, γₖ) ∈ Compᵏ, γ₁γ₂⋯γₖ = γ\] Mγ₁ ⊗ Mγ₂ ⊗ ⋯ ⊗ Mγₖ.”

**Sources:** none listed.

### Lorentzian polynomials enforce log-concavity via Hessian signature

**Remember:** Requiring M-convex support and at most one positive Hessian eigenvalue forces ultra-log-concavity across combinatorics.

*Rules out counterexamples.* Rank \#6513. MSC 05A20 (Combinatorial inequalities). arXiv math.CO. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A homogeneous polynomial of degree d ≥ 2 with nonnegative coefficients is Lorentzian if two conditions hold. Every (d − 2)th partial derivative is a quadratic form with at most one positive eigenvalue. If exponent vectors α and β occur and αᵢ &gt; βᵢ, lowering αᵢ by one and raising by one some αⱼ with αⱼ &lt; βⱼ gives a vector that occurs.

**Problem.** If f = Σ c\_α x<sup>α</sup>/α! is Lorentzian, then c\_α² ≥ c<sub>α+eᵢ−eⱼ</sub> c<sub>α−eᵢ+eⱼ</sub> for every exponent vector α and indices i, j. Here eᵢ is the ith unit vector and α! is the product of the factorials of the entries of α.

**How the definition helps.** Differentiating f by α − eᵢ − eⱼ leaves a quadratic form whose i, j block has diagonal c<sub>α+eᵢ−eⱼ</sub>, c<sub>α−eᵢ+eⱼ</sub> and off-diagonal c\_α (our own). At most one positive eigenvalue makes that block's determinant nonpositive, which is the inequality; missing coefficients count as zero. The second condition alone is not enough: x² + xy + y² satisfies it, but its coefficients c are 2, 1, 2, and 1² &lt; 2 · 2 (our own).

**Paper or page:** [Log-concavity in Combinatorics](https://arxiv.org/abs/2404.10284v1). It says: “If f = ∑α cαxα/α! is a Lorentzian polynomial, then cα² ≥ cα₊ₑᵢ₋ₑⱼ cα₋ₑᵢ₊ₑⱼ”

**Sources:** none listed.

### Augmented Bergman complexes make matroid bases count spheres

**Remember:** Pairing independent sets inside chains of proper flats yields a shellable complex whose spheres count matroid bases.

*Makes the theorem clean to state or prove.* Rank \#12884. MSC 05B35 (Combinatorial aspects of matroids and geometric lattices), 05E45. arXiv math.CO. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A flat of a finite matroid is a set whose rank rises when any further element is added. A face of the augmented Bergman complex is an independent set I with a nested chain of proper flats that each contain I. A proper flat is not the whole ground set, and the independent set or the chain may be empty.

**Problem.** The augmented Bergman complex of a matroid of positive rank r has the homotopy type of spheres of dimension r − 1 joined at one point. There is one sphere for each basis, that is, each maximal independent set.

**How the definition helps.** No proper flat contains a basis, so each basis is a maximal face by itself (our own). A shelling, an order for gluing on the maximal faces one by one, can list the basis faces last (our own). Each basis face attaches along its whole boundary, so it adds one (r − 1)-sphere to the wedge (our own). The work is to build this shelling and check that only the basis faces attach along their full boundary (our own).

**Paper or page:** [Topology of augmented Bergman complexes](https://arxiv.org/abs/2108.13394v2). It says: “For a matroid M, the augmented Bergman complex Δₘ is homotopy equivalent to a β-fold wedge of (r(M)−1)-spheres”

**Sources:**

- [Topology of augmented Bergman complexes](https://arxiv.org/abs/2108.13394v2)

### Flag algebras turn asymptotic graph density bounds into algebra

**Remember:** Multiplying rooted subgraph densities modulo vanishing overlaps converts Turán-type problems into positive algebra.

*Makes the theorem clean to state or prove.* Rank \#12611. MSC 05C35 (Extremal problems in graph theory). arXiv math.CO. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A flag is a graph with some vertices labeled so that they induce a fixed labeled graph, the type. The density of a flag F in a larger flag G is the chance that G's labels and uniformly random unlabeled vertices induce F. The product of two flags is the sum of the flags H of the combined size, each weighted by the chance that randomly splitting its unlabeled vertices induces both.

**Problem.** Take a sequence of ever larger flags of one type in which the density of every flag converges. Then the limit density of a product of two flags is the product of their limit densities.

**How the definition helps.** The density of a product in G is the chance that two disjoint random samples around the labels of G induce the two factors (our own). The product of the two densities is the same chance for two independent samples, so the two differ only when the samples overlap (our own). In large flags the overlap has probability tending to zero (our own).

**Wikipedia:** [Flag algebra](https://en.wikipedia.org/wiki/Flag_algebra). It says: “One can show that the set of limit functionals Φ is exactly the set of positive homomorphisms”

**Sources:**

- [Alexander A. Razborov, Flag algebras (2007)](https://doi.org/10.2178/jsl/1203350785)

### Half-integral packing makes the Erdős–Pósa property hold for every H

**Remember:** Allowing each vertex in at most two H-models restores the packing-vs-hitting duality for nonplanar minors too.

*Makes the theorem clean to state or prove.* Rank \#11065. MSC 05C83 (Graph minors), 05C35. arXiv math.CO. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A half-integral packing of models of H in G lets each vertex of G lie in at most two models. A model of H is a choice of disjoint connected vertex sets of G, one for each vertex of H, with an edge between the sets of adjacent vertices.

**Problem.** For each finite graph H there is a function f such that the following holds for every positive integer k and finite graph G. Either G has a half-integral packing of k models of H, or at most f(k) vertices meet every model.

**How the definition helps.** Allowing each host vertex two uses gives the packing-or-cover statement for every H, while disjoint models give it only for planar H (our own explanation). Liu’s half-integral Erdős–Pósa theorem supplies the function f.

**Paper or page:** [Delineating Half-Integrality of the Erdős-Pósa Property for Minors: the Case of Surfaces](https://arxiv.org/abs/2406.16647v1). It says: “Recently, Liu confirmed a conjecture of Thomas and showed that every graph has the half-integral Erdős-Pósa property for minors.”

**Sources:**

- [Christophe Paul, Evangelos Protopapas, Dimitrios M. Thilikos, Sebastian Wiederrecht, Delineating Half-Integrality of the Erdős-Pósa Property for Minors: the Case of Surfaces, arXiv:2406.16647 (2024)](https://arxiv.org/abs/2406.16647v1)
- [Neil Robertson and Paul Seymour, Graph minors. V. Excluding a planar graph, Journal of Combinatorial Theory, Series B (1986)](https://doi.org/10.1016/0095-8956(86)90030-4)

### Tree homomorphism counts characterize graph color refinement

**Remember:** Testing graphs by Hom(T, G) over all finite trees captures color refinement and fractional isomorphism exactly.

*Makes the theorem clean to state or prove.* Rank \#11131. MSC 05C60 (Isomorphism problems in graph theory (reconstruction conjecture, etc.) and homomorphisms (subgraph embedding, etc.)), 68R10. arXiv cs.DS, cs.DM. Level 4: research. Mechanism: Test Against Probes.

**Definition.** The homomorphism count Hom(F,G) is the number of vertex maps from a graph F to a graph G that send edges to edges. Two graphs G and H are homomorphism-indistinguishable over a class of graphs when Hom(F,G) = Hom(F,H) for every F in the class.

**Problem.** Colour refinement starts with one colour and repeatedly recolours each vertex by its old colour and the multiset of its neighbours' colours. It fails to distinguish two finite graphs exactly when they are homomorphism-indistinguishable over finite trees.

**How the definition helps.** After k rounds, a vertex colour records the tree of walks of length k from it, and tree homomorphism counts carry the same information (our own summary). The proof of the equivalence uses Lovász's theory of homomorphism counts.

**Paper or page:** [Lovász Meets Weisfeiler and Leman](https://arxiv.org/abs/1802.08876). It says: “We prove that two graphs G and H are indistinguishable by the color refinement algorithm if and only if, for all trees T, the number Hom(T,G) of homomorphisms from T to G equals the corresponding number Hom(T,H) for H.”

**Sources:**

- [Holger Dell, Martin Grohe, Gaurav Rattan, Lovász Meets Weisfeiler and Leman, arXiv:1802.08876 (2018)](https://arxiv.org/abs/1802.08876)

### Effective resistance as a projection turns Foster's theorem into a trace

**Remember:** Writing edge resistances as diagonal entries of projection onto (ker ∂)⊥ makes Foster's sum equal trace = rank.

*True by definition.* Rank \#10834. MSC 05E45 (Combinatorial aspects of simplicial complexes), 05C50, 55U10. arXiv math.CO, math.AT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let a finite simplicial complex have a positive weight w(σ) on each p-simplex σ. Let P be the orthogonal projection of real p-chains, in the weighted inner product, onto the orthogonal complement of the kernel of the boundary map. The effective resistance of σ is r(σ) = P(σ,σ)/w(σ), where P(σ,σ) is the diagonal entry of P at σ.

**Problem.** For a finite weighted simplicial complex and each degree p, the sum of w(σ)·r(σ) over all p-simplices σ equals the rank of the boundary map on p-chains. For a graph and p = 1 this is Foster's theorem: the sum equals the number of vertices minus the number of connected components.

**How the definition helps.** The sum of w(σ)r(σ) is the trace of P, and the trace of a projection is its rank (our own explanation). That rank is the codimension of the boundary kernel, which is the rank of the boundary map. The paper’s resistance operator theorem supplies the projection formula.

**Paper or page:** [Effective Resistance in Simplicial Complexes as Bilinear Forms: Generalizations and Properties](https://arxiv.org/abs/2511.10749v1), [Effective Resistance in Simplicial Complexes as Bilinear Forms: Generalizations and Properties](https://arxiv.org/abs/2511.10749v1). It says: “The p-th effective resistance operator 𝒯ₚ = ∂ₚ∗(∂ₚ∗)⁺ on chains is the orthogonal projection”

**Sources:**

- [Inés García-Redondo, Claudia Landi, Sarah Percival, Anda Skeja, Bei Wang, Ling Zhou, Effective Resistance in Simplicial Complexes as Bilinear Forms: Generalizations and Properties, arXiv:2511.10749 (2025)](https://arxiv.org/abs/2511.10749v1)

### Cyclic sieving counts fixed points by evaluating at roots of unity

**Remember:** Evaluating a combinatorial generating polynomial f(q) at roots of unity ωʲ counts elements fixed by gʲ in a cyclic action.

*Rules out counterexamples.* Rank \#13076. MSC 05E18 (Group actions on combinatorial structures), 05A15. arXiv math.CO. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Let a cyclic group of order m, generated by g, act on a finite set X, and let ω be a primitive m-th root of unity. A polynomial f exhibits cyclic sieving if f(ωʲ) is the number of points of X fixed by gʲ, for every integer j.

**Problem.** If f exhibits cyclic sieving, then for each divisor d of m the sum of μ(d/j)f(ωʲ) over the divisors j of d is nonnegative, where μ is the Möbius function. So nonnegative integer values of f at the roots of unity do not suffice for cyclic sieving.

**How the definition helps.** The points fixed by gʲ are those in orbits whose size divides j, so Möbius inversion makes the sum the number of points in orbits of size d (our own argument). For m = 4, the polynomial 4 + 2q + 2q³ takes the values 8, 4, 0, 4 at 1, i, −1, −i. This is impossible, since the 4 points fixed by g would also be fixed by g².

**Paper or page:** [Skew Schur polynomials and cyclic sieving phenomenon](https://arxiv.org/abs/2112.12394v3). It says: “Then there exists an action of a cyclic group C of order m on X such that (X, C, f(q)) exhibits the cyclic sieving phenomenon if and only if for each d ∣ m, ∑\[j ∣ d\] μ(d/j)f(ωₘʲ) ≥ 0.”

**Sources:** none listed.
