### Cosets as equivalence classes make Lagrange's theorem a count

**Remember:** Left cosets gH partition G into equal-sized equivalence classes of size \|H\|, so \|H\| divides \|G\|.

*True by definition.* Rank \#442. MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a subgroup H of a group G, call two elements equivalent if they differ by right multiplication by an element of H. A left coset of H is an equivalence class, and the class of g is the set gH of products gh.

**Problem.** The size of a finite group equals the size of any subgroup times its number of left cosets.

**How the definition helps.** As equivalence classes, the cosets cover the group without overlap, and each coset gH has \|H\| elements because h ↦ gh is one-to-one (our own). So the group size is \|H\| times the number of cosets (our own). The only check is that differing by right multiplication by H is an equivalence relation, which uses that H is a subgroup (our own).

**nLab:** [coset](https://ncatlab.org/nlab/show/coset). It says: “the set of equivalence classes of elements of G where two are regarded as equivalent if they differ by right multiplication with an element in H.”

**Paper or page:** [Theorem 5.1. (Lagrange's theorem)](https://venhance.github.io/napkin/Napkin.pdf). It says: “Let G be a finite group, and let H be any subgroup. Then \|H\| divides \|G\|.”

**Sources:** none listed.

### Kernel as identity fiber makes the First Isomorphism Theorem a bijection

**Remember:** A homomorphism's fibers are cosets of its kernel, identifying G/ker f directly with the image of f.

*True by definition.* Rank \#627. MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A fiber of a group homomorphism f is the set of all inputs with one given output. The kernel of f is the fiber over the identity.

**Problem.** The quotient by the kernel of a group homomorphism is isomorphic to its image.

**How the definition helps.** The fibers are exactly the cosets of the kernel, because f(a) = f(b) exactly when a⁻¹b lies in the kernel. Labeling each fiber by its common output gives a bijection from the quotient to the image. Multiplying representatives is well defined because the output of a product is the product of the outputs, so the bijection preserves multiplication (our own).

**Paper or page:** [First Isomorphism Theorem/Groups](https://proofwiki.org/wiki/First_Isomorphism_Theorem/Groups). It says: “Then: Img φ ≅ G₁ / ker φ where ≅ denotes group isomorphism.”

**Sources:** none listed.

### Cyclic groups as images of ℤ make homomorphic images stay cyclic

**Remember:** Defining a cyclic group as the image of n ↦ gⁿ from ℤ makes every quotient or image cyclic at once.

*True by definition.* Rank \#38. MSC 20A05 (Axiomatics and elementary properties of groups), 20K01. arXiv math.GR. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** A cyclic group is the image of a homomorphism from the integers, a map that turns addition into multiplication. Its generator is the image of 1 (our own).

**Problem.** The image of a cyclic group under a homomorphism is cyclic. The image of its generator generates the new group.

**How the definition helps.** Composing that map with a homomorphism gives another homomorphism from the integers, so its image is cyclic (our own). The composite sends 1 to the image of the original generator, which therefore generates the new group (our own).

**nLab:** [cyclic group](https://ncatlab.org/nlab/show/cyclic+group). It says: “A cyclic group is a quotient group of the additive group of integers”

**Paper or page:** [Homomorphic Image of Cyclic Group is Cyclic Group](https://proofwiki.org/wiki/Homomorphic_Image_of_Cyclic_Group_is_Cyclic_Group). It says: “is a cyclic group with generator ϕ(g).”

**Sources:** none listed.

### Counting cosets makes subgroup indices multiply down a chain

**Remember:** Defining index \[G:H\] as the count of left cosets gH makes \[G:H\] = \[G:K\]\[K:H\] a product of coset choices.

*True by definition.* Rank \#1471. MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The index \[G:H\] of a subgroup H is the number of distinct left cosets gH, the sets of products gh with h in H. It is defined even for infinite groups.

**Problem.** For subgroups H ⊆ K ⊆ G with both indices \[G:K\] and \[K:H\] finite, \[G:H\] = \[G:K\] · \[K:H\].

**How the definition helps.** Each coset of K is a union of cosets of H, and multiplying by g moves the H-cosets inside K onto those inside gK (our own). So each of the \[G:K\] cosets of K contains exactly \[K:H\] cosets of H, and every H-coset lies in one of them (our own). Counting gives the product without dividing group sizes (our own).

**nLab:** [index of a subgroup](https://ncatlab.org/nlab/show/index+of+a+subgroup). It says: “\|G : K\| · \|K : H\| = \|G : H\|”

**Sources:** none listed.

### Smallest-subgroup definition makes generators fix homomorphisms

**Remember:** Defining ⟨S⟩ as the intersection of all subgroups containing S makes equalizers force agreement on G.

*True by definition.* Rank \#3676. MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** The subgroup generated by S is the smallest subgroup containing S, the intersection of all subgroups containing S.

**Problem.** Two homomorphisms from G to the same group agree everywhere if they agree on a set generating G.

**How the definition helps.** Two homomorphisms from G agree on a subgroup, because they preserve products and inverses (our own). That subgroup contains S, so by minimality it contains the subgroup generated by S, which is G (our own).

**Paper or page:** [Homomorphism of Generated Group](https://proofwiki.org/wiki/Homomorphism_of_Generated_Group). It says: “Let ϕ: G → H and ψ: G → H be homomorphisms.”

**Sources:** none listed.

### Transitive actions on inhabited sets are coset spaces G/H

**Remember:** Requiring a transitive G-set to contain a point x matches it bijectively with cosets of the stabilizer G<sub>x</sub>.

*Rules out counterexamples. Confidence: medium.* Rank \#94. MSC 20B05 (General theory for finite permutation groups), 20B07, 18B40. arXiv math.GR. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A G-set X is inhabited if it has at least one point. It is transitive if any point can be moved to any other: for all x, y ∈ X, some g ∈ G satisfies gx = y.

**Problem.** A transitive inhabited G-set X is isomorphic to the coset space G/H, where H is the stabilizer of a point. The transitive inhabited G-sets are exactly the connected G-sets: nonempty, and not a disjoint union of two nonempty G-sets.

**How the definition helps.** Pick a point x, which exists because X is inhabited, and let H be its stabilizer. Transitivity makes gH ↦ gx an equivariant bijection, while the empty action has no base point and is not connected (our own). Every G-set is the disjoint union of its orbits, so the connected ones are the nonempty single orbits (our own).

**nLab:** [transitive action](https://ncatlab.org/nlab/show/transitive+action). It says: “Let \* : G × X → X be a transitive action and suppose that X is inhabited. Then \* is equivalent to the action of G by multiplication on a coset space G/H”

**Sources:** none listed.

### Left translations give Cayley's embedding into symmetric groups

**Remember:** Sending each g ∈ G to the left-translation bijection x ↦ gx embeds every group inside Sym(G).

*True by definition.* Rank \#2770. MSC 20B35 (Subgroups of symmetric groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The left translation by a group element g is the permutation x ↦ gx of the group.

**Problem.** Every group is isomorphic to a subgroup of the permutations of its underlying set.

**How the definition helps.** Translating by h and then by g is translating by gh, so the map from g to its left translation respects products (our own). The map is injective, because the translation by g sends the identity to g (our own). Each translation has the translation by g⁻¹ as inverse, so it is a permutation, and the image is a subgroup isomorphic to the group (our own).

**nLab:** [Cayley's theorem](https://ncatlab.org/nlab/show/Cayley%27s+theorem). It says: “namely as the group of permutations of elements of G by left-multiplication with G on itself”

**Sources:** none listed.

### Disjoint cycles are the orbits of repeated permutation

**Remember:** Repeatedly applying a finite permutation partitions its domain into orbits, which are its disjoint cycles.

*True by definition.* Rank \#483. MSC 20B30 (Symmetric groups), 20B05. arXiv math.GR. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The orbit of a point under a permutation of a finite set is the list of points reached by applying the permutation again and again.

**Problem.** Every permutation of a finite set is a product of disjoint cycles. With fixed points included, the cycles are unique up to their order and choice of starting points.

**How the definition helps.** The orbits partition the set and each orbit is a cycle, so the permutation is the product of these disjoint cycles (our own). Finiteness forces a repeat, and unique preimages make the first repeat the starting point (our own). Each next point is forced, so only the starting points and the order of the cycles are free (our own).

**nLab:** [symmetric group](https://ncatlab.org/nlab/show/symmetric+group). It says: “The orbits of this action partition the set X into a disjoint union of cycles, called the cyclic decomposition of the permutation σ.”

**Sources:** none listed.

### Double-counting fixed pairs turns orbit counting into Burnside's lemma

**Remember:** Summing pairs (g, x) with gx = x by g gives fixed points and by x gives \|G<sub>x</sub>\| = \|G\|/\|Gx\|, equating orbits to average fixes.

*True by definition.* Rank \#544. MSC 20B05 (General theory for finite permutation groups), 05A15. arXiv math.GR, math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a finite group G acting on a finite set X, the fixed-point set of g ∈ G is Fix(g) = {x ∈ X : gx = x}, and the orbit of x is Gx = {gx : g ∈ G}.

**Problem.** Burnside's lemma (Cauchy–Frobenius) states that the number of G-orbits on X equals (1/\|G\|) ∑<sub>g∈G</sub> \|Fix(g)\|, the average number of points fixed by a group element.

**How the definition helps.** Counting the incidence set {(g, x) : gx = x} two ways matches ∑ \|Fix(g)\| with ∑ \|G<sub>x</sub>\|; by orbit-stabilizer, \|G<sub>x</sub>\|/\|G\| = 1/\|Gx\|, so each orbit sums to 1 (our own). All the work is simply recording the incidence table and applying orbit-stabilizer (our own).

**Wikipedia:** [Burnside's lemma](https://en.wikipedia.org/wiki/Burnside%27s_lemma). It says: “The result enumerates orbits of a symmetry group acting on some objects: that is, it counts distinct objects, considering objects symmetric to each other as the same”

**Sources:**

- Burnside, Theory of Groups of Finite Order (1897)

### Disjoint cycle lengths make permutation order their lcm

**Remember:** Disjoint cycles commute and cycle every letter independently, so permutation order is the lcm of their lengths.

*True by definition.* Rank \#3100. MSC 20B30 (Symmetric groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The disjoint cycles of a permutation of a finite set are the closed loops that the letters follow under repeated application. Each letter moves to the next letter of its cycle. The cycle lengths are the numbers of letters in the cycles.

**Problem.** The order of a permutation of a finite set is the smallest positive power that fixes every letter. It equals the least common multiple of the cycle lengths.

**How the definition helps.** A cycle of length k brings each of its letters home exactly at the multiples of k steps (our own). So the nth power fixes every letter exactly when n is a multiple of every cycle length (our own). The smallest such n is the least common multiple (our own). The cycles exist because following an unused letter must return to it, by finiteness and injectivity (our own).

**Paper or page:** [Order of Product of Disjoint Permutations](https://proofwiki.org/wiki/Order_of_Product_of_Disjoint_Permutations). It says: “Let π be a product of disjoint permutations of orders k₁, k₂, …, kᵣ. Then: \|π\| = lcm {k₁, k₂, …, kᵣ}”

**Sources:** none listed.

### Inversion count equals minimum adjacent-swap length in Sₙ

**Remember:** Counting reversed pairs (inversions) drops by one per adjacent swap, fixing minimal swap length at once.

*Makes the theorem clean to state or prove.* Rank \#5118. MSC 20B30 (Symmetric groups), 05A05. arXiv math.GR. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Write a permutation as the list of its values on 1 through n. An inversion is a pair of positions where the larger value comes first.

**Problem.** Every permutation of {1, …, n} is a product of swaps of neighboring positions. The fewest such swaps needed equals its number of inversions.

**How the definition helps.** A neighboring swap changes the order of only that one pair, so it moves the inversion count by exactly one (our own). An unsorted list has a neighboring pair out of order, and swapping it lowers the count by one (our own). So the inversion count is the number of swaps needed, since each swap removes at most one inversion (our own).

**Paper or page:** [Transpositions of Adjacent Elements generate Symmetric Group](https://proofwiki.org/wiki/Transpositions_of_Adjacent_Elements_generate_Symmetric_Group). It says: “for 1 ≤ k &lt; n are a set of generators for Sₙ.”

**Sources:** none listed.

### Conjugation-invariant normal subgroups make quotient groups exist

**Remember:** A subgroup N is normal when gNg⁻¹ = N for all g, making coset multiplication well defined and N a kernel.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#23. MSC 20E07 (Subgroup theorems; subgroup growth). arXiv math.GR. Level 1: early undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A subgroup N of G is normal if conjugation by every g ∈ G maps N onto itself, gNg⁻¹ = N.

**Problem.** For a subgroup N of G, the rule (g₁N)(g₂N) = g₁g₂N makes the cosets G/N a group exactly when N is normal. So the normal subgroups are exactly the kernels of homomorphisms, and they correspond to the congruences on G, the equivalence relations compatible with multiplication.

**How the definition helps.** Replacing g₁ by g₁n changes g₁g₂N to g₁g₂(g₂⁻¹ng₂)N, so the rule is well defined exactly when conjugation preserves N (our own). Then the group laws pass to the cosets, and N is the kernel of the quotient map (our own). Every kernel is normal, and each congruence is fixed by its class of the identity, the kernel of its quotient map (our own).

**nLab:** [normal subgroup](https://ncatlab.org/nlab/show/normal+subgroup). It says: “Thus normal subgroups may also be defined as kernels f⁻¹(e) of group homomorphisms G → H (e ∈ H is the identity), and this is largely the point of normal subgroups: they are equivalent to congruence relations in the category of groups.”

**Sources:** none listed.

### Excluding the trivial group makes simple composition factors unique

**Remember:** Defining a simple group to have exactly two normal subgroups excludes 1, making Jordan–Hölder factors unique.

*Rules out counterexamples.* Rank \#90. MSC 20E32 (Simple groups), 20D30, 20D05. arXiv math.GR. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A group G is simple if it has exactly two normal subgroups, the trivial subgroup and G itself, so the trivial group is not simple.

**Problem.** Any two composition series of a finite group have the same length and the same simple factors, up to order (the Jordan–Hölder theorem). A composition series is a chain of subgroups, each normal in the next, whose successive quotients are simple.

**How the definition helps.** Since the trivial group is not simple, no step of a composition series can repeat a subgroup. Trivial factors would let a series be padded with repeated terms, so lengths would not be unique (our own). With padding excluded, the Jordan–Hölder induction proves that the lengths and the factors agree (our own).

**nLab:** [simple group](https://ncatlab.org/nlab/show/simple+group), [too simple to be simple](https://ncatlab.org/nlab/show/too+simple+to+be+simple), [Jordan-Hölder theorem](https://ncatlab.org/nlab/show/Jordan-H%C3%B6lder+theorem). It says: “Note that the trivial group does not itself count as simple, on the grounds that it has only \*one\* quotient group (or only one normal subgroup).”

**Sources:**

- [David Speyer, The Jordan–Hölder theorem, course notes for Math 594, University of Michigan (2013)](https://web.archive.org/web/20210926062254/http://www.math.lsa.umich.edu/~speyer/594_2013/JordanHolder.pdf)

### The linear part makes translations the kernel of Euclidean motions

**Remember:** Writing each isometry as x ↦ Ax + b makes A a homomorphism whose kernel is the normal subgroup of translations.

*True by definition.* Rank \#2254. MSC 20H15 (Other geometric groups, including crystallographic groups). arXiv math.GR, math.MG. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Euclidean isometry has the form x ↦ Ax + b, with A an orthogonal matrix, one that preserves dot products. Its linear part is the matrix A, which forgets the shift b.

**Problem.** Taking linear parts gives every orthogonal matrix and respects composition. Its kernel, the set of motions sent to the identity matrix, consists exactly of translations.

**How the definition helps.** Composing x ↦ Ax + b with x ↦ Cx + d gives x ↦ CAx + Cb + d, so linear parts multiply (our own). The linear part is the identity exactly for a translation x ↦ x + b, and each orthogonal A is the linear part of x ↦ Ax (our own). The real work is the theorem that every distance-preserving map has the form x ↦ Ax + b (our own).

**Wikipedia:** [Euclidean group](https://en.wikipedia.org/wiki/Euclidean_group). It says: “the linear part of the isometry”

**Sources:** none listed.

### Group exponent equals maximum element order in abelian groups, making F<sup>×</sup> cyclic

**Remember:** Defining exp(G) as the lcm of orders lets finite abelian groups attain exp(G), making every finite subgroup of F<sup>×</sup> cyclic.

*True by definition.* Rank \#1919. MSC 20K01 (Finite abelian groups), 12E20. arXiv math.GR. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The exponent exp(G) of a finite (or bounded torsion) group G is the least common multiple of the orders of all elements of G, equivalently the smallest n ≥ 1 with gⁿ = 1 for all g ∈ G.

**Problem.** Every finite abelian group contains an element of order exp(G); consequently, every finite multiplicative subgroup of a field F<sup>×</sup> has exp(G) = \|G\| and is cyclic.

**How the definition helps.** In an abelian group, multiplying elements of coprime prime-power orders multiplies their orders, realizing exp(G); in a field, X<sup>exp(G)</sup> − 1 has at most exp(G) roots, forcing \|G\| ≤ exp(G) ≤ \|G\| (our own). By contrast, non-abelian groups like S₃ need not contain any element of order exp(G).

**Wikipedia:** [Torsion group](https://en.wikipedia.org/wiki/Torsion_group), [Finite field](https://en.wikipedia.org/wiki/Finite_field). It says: “The exponent of such a group, if it exists, is the least common multiple of the orders of the elements. For example, it follows from Lagrange's theorem that every finite group is periodic and it has an exponent that divides its order.”

**Sources:**

- M. Artin, Algebra (2011)

### Coprime orders make direct products of cyclic groups cyclic

**Remember:** Coordinatewise multiplication gives (1, 1) order lcm(m, n), making ℤ/mℤ × ℤ/nℤ cyclic iff gcd(m, n) = 1.

*Rules out counterexamples.* Rank \#5731. MSC 20K25 (Direct sums, direct products, etc. for abelian groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The direct product H × K of two groups is the set of pairs (h,k), multiplied coordinate by coordinate.

**Problem.** The direct product of two finite cyclic groups is cyclic exactly when their orders are coprime.

**How the definition helps.** Powers are taken coordinate by coordinate, so the order of (h,k) is the least common multiple of the orders of h and k (our own). For cyclic factors of orders m and n, the largest order of a pair is therefore lcm(m,n), reached by a pair of generators (our own). The product has mn elements, and lcm(m,n) = mn exactly when m and n are coprime (our own). For example, C₂ × C₂ has no element of order four.

**Paper or page:** [Group Direct Product of Cyclic Groups/Examples/C2 x C2](https://proofwiki.org/wiki/Group_Direct_Product_of_Cyclic_Groups/Examples/C2_x_C2), [Group Direct Product of Cyclic Groups](https://proofwiki.org/wiki/Group_Direct_Product_of_Cyclic_Groups). It says: “The group direct product C₂ × C₂ is not a cyclic group.”

**Sources:** none listed.

### Setting a⁰ equal to the identity gives index laws for all integers

**Remember:** Defining a⁰ = e and a⁻ⁿ = (a⁻¹)ⁿ makes k ↦ aᵏ a homomorphism from ℤ, so (aᵐ)ⁿ = aᵐⁿ holds immediately.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9355. MSC 20M10 (General structure theory for semigroups), 20M17. arXiv math.RA. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For a monoid element a, put a⁰ = e, the empty product, and aⁿ⁺¹ = aⁿ ∘ a for each integer n ≥ 0. If a is invertible, put a⁻ⁿ = (a⁻¹)ⁿ for each positive integer n.

**Problem.** For an invertible element a of a monoid and all integers m and n, a to the power nm equals (aᵐ)ⁿ and (aⁿ)ᵐ.

**How the definition helps.** With these choices, k ↦ aᵏ is a homomorphism from ℤ to the invertible elements (our own). Both k ↦ (aᵐ)ᵏ and k ↦ aᵐᵏ are then homomorphisms from ℤ that agree at 1, so they agree everywhere (our own).

**Paper or page:** [Index Laws for Monoids/Product of Indices](https://proofwiki.org/wiki/Index_Laws_for_Monoids/Product_of_Indices). It says: “Then: ∀ m, n ∈ ℤ: aⁿᵐ = (aᵐ)ⁿ = (aⁿ)ᵐ”

**Sources:**

- [ProofWiki, Index Laws for Monoids/Product of Indices](https://proofwiki.org/wiki/Index_Laws_for_Monoids/Product_of_Indices)

### Unconstrained magmas make free binary terms isomorphic to full binary trees

**Remember:** Imposing closure and zero laws on a binary operation makes the free magma exactly parenthesized full binary trees.

*Makes the theorem clean to state or prove.* Rank \#4301. MSC 20N02 (Sets with a single binary operation (groupoids)). arXiv math.GR, math.CO. Level 1: early undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A magma (binar) is a set M equipped with a single closed binary operation M × M → M, with no associativity, identity, or invertibility axioms imposed.

**Problem.** The free magma on a set X consists of all rooted full binary trees with leaves labeled by X (counted by Catalan numbers for one generator), serving as the universal term algebra for all binary algebraic identities.

**How the definition helps.** Because no rebracketing or cancellation equations hold, two parenthesized expressions over X are equal if and only if they have the identical binary tree structure (our own). Every binary variety—semigroups, loops, quandles, Lie algebras—is then specified simply as a quotient of the free magma by equational tree identities (our own).

**Wikipedia:** [Magma (algebra)](https://en.wikipedia.org/wiki/Magma_%28algebra%29). It says: “a magma consists of a set equipped with a single binary operation that must be closed by definition. No other properties are imposed.”

**Sources:**

- N. Bourbaki, Algebra I, Chapters 1–3, Springer (1989)

### Quotient universal property makes the Third Isomorphism Theorem automatic

**Remember:** Defining G/N by unique factorization of maps killing N turns (G/N)/(K/N) ≅ G/K into one universal check.

*True by definition. Confidence: medium.* Rank \#1331. MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** Define G/N by its maps out: it is a group with a homomorphism from G that kills N. Every homomorphism from G that kills N factors through it in exactly one way.

**Problem.** Let N and H be normal subgroups of G, with N inside H. Then H/N is normal in G/N, and (G/N)/(H/N) is isomorphic to G/H.

**How the definition helps.** Homomorphisms out of (G/N)/(H/N) correspond to homomorphisms out of G that kill N and H, that is, that kill H (our own). That is the universal property of G/H, so the two groups are isomorphic (our own). H/N is normal because it is the kernel of the induced map G/N → G/H (our own).

**Paper or page:** [Third Isomorphism Theorem/Groups](https://proofwiki.org/wiki/Third_Isomorphism_Theorem/Groups). It says: “(G / N) / (H / N) ≅ G / H”

**Sources:** none listed.

### Quotienting by commutators makes all abelian maps factor through Gᵃᵇ

**Remember:** The abelianization G/\[G, G\] kills every commutator x⁻¹y⁻¹xy, factoring all homomorphisms to abelian groups.

*True by definition.* Rank \#1321. MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The abelianization of G is its quotient by the subgroup generated by all commutators x⁻¹y⁻¹xy. A commutator is trivial exactly when x and y commute.

**Problem.** The abelianization is abelian. Every homomorphism from G to an abelian group factors uniquely through it.

**How the definition helps.** In the quotient every commutator is trivial, so every pair of elements commutes (our own). A homomorphism to an abelian group kills every commutator, so it kills the commutator subgroup and factors uniquely through the quotient (our own). The commutator subgroup is normal because conjugation sends commutators to commutators (our own).

**nLab:** [abelianization](https://ncatlab.org/nlab/show/abelianization). It says: “The abelianization is an abelian group. Indeed, it is the universal abelian group induced by G, in the following sense:”

**Sources:** none listed.

### Naming the inverse operation makes groups a Birkhoff equational variety

**Remember:** Including unary inverse x⁻¹ and constant 1 in the signature makes groups equational, hence closed under H, S, and P.

*Makes the theorem clean to state or prove.* Rank \#5101. MSC 20A05 (Axiomatics and elementary properties of groups), 08B05. arXiv math.GR, math.LO. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A variety (equational class) is the class of all algebras of a fixed signature satisfying a set of universally quantified equations. Groups form a variety once the signature explicitly includes multiplication, the nullary identity 1, and the unary inverse x⁻¹.

**Problem.** Birkhoff's HSP theorem states that a class of algebras is defined by equations if and only if it is closed under homomorphic images, subalgebras, and arbitrary direct products. In particular, subgroups, quotients, and products of groups are automatically groups, and free groups exist.

**How the definition helps.** Because every group axiom becomes an identity with no existential quantifiers once x⁻¹ is a named operation, equations automatically survive subalgebras, quotients, and products (our own). Without naming x⁻¹, subalgebras would only be submonoids and closure under subalgebras would fail (our own). The hard work in Birkhoff's converse is building free algebras from term algebras modulo identities (our own).

**Wikipedia:** [Variety (universal algebra)](https://en.wikipedia.org/wiki/Variety_%28universal_algebra%29). It says: “For example, the groups form a variety of algebras, as do the abelian groups, the rings, the monoids etc. According to Birkhoff's theorem, a class of algebraic structures of the same signature is a variety if and only if it is closed under the taking of homomorphic images, subalgebras, and (direct) products.”

**Sources:**

- Birkhoff, On the structure of abstract algebras (1935)

### Order as kernel generator makes image orders divide source orders

**Remember:** Defining ord(a) as the positive generator of ker(n ↦ aⁿ) makes f(a)<sup>n</sup> = 1 force ord(f(a)) \| ord(a).

*True by definition. Confidence: medium.* Rank \#2995. MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The exponents n with aⁿ = e form a subgroup of ℤ, the kernel of n ↦ aⁿ. The order of a is the positive generator of this kernel, and a has infinite order if the kernel is {0}.

**Problem.** If f is a group homomorphism and a has finite order, then the order of f(a) divides the order of a.

**How the definition helps.** Every exponent that kills a also kills f(a), so the kernel for f(a) contains the kernel for a (our own). If dℤ contains mℤ, then d divides m (our own).

**Wikipedia:** [Order (group theory)](https://en.wikipedia.org/wiki/Order_%28group_theory%29). It says: “Group homomorphisms tend to reduce the orders of elements: if f: G → H is a homomorphism, and a is an element of G of finite order, then ord(f(a)) divides ord(a).”

**Sources:** none listed.

### Cycle type classifies conjugacy in the full symmetric group

**Remember:** Conjugation in Sₙ merely relabels each cycle's letters, so two permutations are conjugate iff cycle types match.

*Rules out counterexamples.* Rank \#1182. MSC 20B30 (Symmetric groups), 20B05. arXiv math.GR. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The cycle type of a permutation is the multiset of its cycle lengths, counting fixed points as cycles of length one.

**Problem.** Two permutations of the same finite set are conjugate in its full symmetric group exactly when they have the same cycle type.

**How the definition helps.** Conjugating by π relabels points: it sends each cycle (a₁ … aₖ) to (π(a₁) … π(aₖ)), so it keeps the cycle type (our own). Given equal cycle types, pair cycles of equal length and let π send each point to its partner in cycle order (our own). In A₃, which allows fewer relabelings, (123) and (132) have the same type but are not conjugate.

**Wikipedia:** [Alternating group](https://en.wikipedia.org/wiki/Alternating_group). It says: “The two permutations (123) and (132) are not conjugates in A₃, although they have the same cycle shape”

**Paper or page:** [Conjugate of Cycle](https://proofwiki.org/wiki/Conjugate_of_Cycle). It says: “Then the conjugate πσπ⁻¹ is a cycle of length k.”

**Sources:** none listed.

### The sign determinant makes the alternating group normal of index two

**Remember:** Defining sign in Sₙ as the permutation-matrix determinant ±1 makes its kernel Aₙ normal of index two.

*True by definition.* Rank \#3566. MSC 20B30 (Symmetric groups), 20B35. arXiv math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For n ≥ 2, the sign of a permutation in Sₙ is the determinant of its permutation matrix, which is +1 or −1. The alternating group Aₙ is the kernel of this sign map.

**Problem.** For n ≥ 2, the alternating group Aₙ is normal in Sₙ with index two, so it has n!/2 elements.

**How the definition helps.** Determinants multiply, so the sign is a homomorphism and its kernel Aₙ is normal (our own). A transposition has sign −1, so the sign map is onto {+1, −1} and Aₙ has index two (our own).

**Wikipedia:** [Parity of a permutation](https://en.wikipedia.org/wiki/Parity_of_a_permutation), [Alternating group](https://en.wikipedia.org/wiki/Alternating_group). It says: “It is the kernel of the signature group homomorphism sgn : Sₙ → {1, −1} explained under symmetric group.”

**Sources:** none listed.

### Collineations force projective automorphisms to be semilinear maps

**Remember:** Requiring a bijection of ℙ(V) (dim V ≥ 3) to send lines to lines forces it into PΓL(V), induced by a semilinear map.

*True by definition.* Rank \#1883. MSC 20B25 (Finite automorphism groups of algebraic, geometric, or combinatorial structures), 51A10. arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A collineation of a projective space ℙ(V) is a bijection of points that maps collinear triples to collinear triples. A homography (projectivity) is a collineation induced by an invertible linear map in PGL(V).

**Problem.** The fundamental theorem of projective geometry states that for dim V ≥ 3, every collineation of ℙ(V) is induced by an invertible semilinear transformation (so Aut(ℙ(V)) ≅ PΓL(V), and over ℝ every collineation is a homography).

**How the definition helps.** Preserving lines preserves projective planes and harmonic quadruples, which encode addition and multiplication of coordinates in the underlying field up to a field automorphism (our own). Reconstructing the field automorphism and checking additivity of the lifted map carry the geometric work (our own).

**Wikipedia:** [Homography](https://en.wikipedia.org/wiki/Homography). It says: “It is a bijection that maps lines to lines, and thus a collineation. In general, some collineations are not homographies, but the fundamental theorem of projective geometry asserts that is not so in the case of real projective spaces of dimension at least two.”

**Sources:**

- Artin, Geometric Algebra (1957)

### Asymmetric edge gadgets realize every finite group as a graph Aut(Γ)

**Remember:** Replacing each colored directed edge of a Cayley graph by a distinct asymmetric gadget freezes Aut(Γ) to G itself.

*True by definition.* Rank \#5564. MSC 20B25 (Finite automorphism groups of algebraic, geometric, or combinatorial structures), 05C25. arXiv math.CO, math.GR. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The automorphism group Aut(Γ) of an undirected graph Γ is the group of all adjacency-preserving bijections of its vertex set.

**Problem.** Frucht's theorem states that every finite group G is isomorphic to the full automorphism group of a finite simple undirected graph.

**How the definition helps.** Left multiplication is already the full automorphism group of the edge-colored directed Cayley graph of G; replacing each color-c directed edge with a rigid undirected path-with-leaves gadget of distinct length preserves G-symmetry while destroying every extra symmetry (our own). Ensuring the gadgets cannot be mapped onto original vertices takes a straightforward degree check (our own).

**Wikipedia:** [Frucht's theorem](https://en.wikipedia.org/wiki/Frucht%27s_theorem). It says: “It states that every finite group is the group of symmetries of a finite undirected graph. More strongly, for any finite group G, there exist infinitely many non-isomorphic simple connected graphs such that the automorphism group of each of them is isomorphic to G.”

**Sources:**

- Frucht, Herstellung von Graphen mit vorgegebener abstrakter Gruppe (1939)

### Coset action into Sₚ forces smallest-prime-index subgroups normal

**Remember:** Mapping G into Sₚ on p cosets leaves no room for a smaller prime factor, forcing H to equal the kernel.

*True by definition.* Rank \#4614. MSC 20B05 (General theory for finite permutation groups), 20A05. arXiv math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a subgroup H of index p in G, left multiplication permutes the p left cosets of H. The coset action is the resulting homomorphism from G to the group of permutations of these cosets.

**Problem.** If the index of a subgroup H of a finite group G is the smallest prime p dividing \|G\|, then H is normal.

**How the definition helps.** The image of the coset action has order dividing both \|G\| and p!. Since p is the smallest prime factor of \|G\|, their greatest common divisor is p (our own). The action is transitive, so the image has order p and the kernel has index p (our own). The kernel lies inside H, the stabilizer of the coset H, so it equals H, and a kernel is normal (our own).

**Wikipedia:** [Index of a subgroup](https://en.wikipedia.org/wiki/Index_of_a_subgroup). It says: “a subgroup of index p where p is the smallest prime factor of the order of G (if G is finite) is necessarily normal”

**Sources:** none listed.

### Regular automorphism subgroups characterize Cayley graphs

**Remember:** Labeling vertices by a regular subgroup G ≤ Aut(Γ) makes adjacency depend only on g⁻¹h, recovering Γ as a Cayley graph.

*True by definition.* Rank \#1572. MSC 20B25 (Finite automorphism groups of algebraic, geometric, or combinatorial structures), 05C25. arXiv math.CO, math.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a group G and a subset S ⊆ G, the Cayley graph Cay(G, S) has vertex set G and directed edges (g, gs) for g ∈ G, s ∈ S.

**Problem.** Sabidussi's theorem states that a graph Γ is isomorphic to a Cayley graph of G if and only if Aut(Γ) contains a subgroup isomorphic to G that acts regularly on the vertices of Γ.

**How the definition helps.** Fixing a base vertex v₁ and labeling each vertex v by the unique g ∈ G sending v₁ to v turns the out-neighborhood of g into gS, where S is the label set of out-neighbors of v₁ (our own). Conversely, left multiplication in Cay(G, S) is manifestly a regular subgroup of automorphisms (our own).

**Wikipedia:** [Cayley graph](https://en.wikipedia.org/wiki/Cayley_graph). It says: “To recover the group G and the generating set S from the unlabeled directed graph Γ, select a vertex v1∈V(Γ) and label it by the identity element of the group. Then label each vertex v of Γ by the unique element of G that maps v1 to v.”

**Sources:**

- Sabidussi, On a class of fixed-point-free graphs (1958)

### Transposition classes make Sₙ complete for every n ≠ 2, 6

**Remember:** Only for n = 6 does another involution class match the size of transpositions, making every other Sₙ (n ≠ 2) complete.

*Rules out counterexamples.* Rank \#9776. MSC 20B30 (Symmetric groups), 20B35. arXiv math.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A group G is complete if its center is trivial and every automorphism is inner (G ≅ Aut(G)).

**Problem.** Hölder's theorem states that the symmetric group Sₙ is complete for every finite n ≠ 2, 6, whereas S₆ has an outer automorphism of order 2 exchanging transpositions with products of three disjoint transpositions.

**How the definition helps.** An automorphism must send the conjugacy class of transpositions to an involution conjugacy class of the same size; counting involution-class sizes shows only transpositions have size n(n−1)/2 except when n = 6, where products of three disjoint swaps also number 15 (our own). Constructing the outer automorphism of S₆ via synthemes or PGL₂(5) ≅ S₅ handles the lone exception (our own).

**Wikipedia:** [Automorphisms of the symmetric and alternating groups](https://en.wikipedia.org/wiki/Automorphisms_of_the_symmetric_and_alternating_groups). It says: “Formally, Sn is complete and the natural map Sn→Aut⁡(Sn) is an isomorphism.”

**Sources:**

- Rotman, An Introduction to the Theory of Groups (1995)

### Pairing transpositions shows 3-cycles generate alternating groups

**Remember:** Writing even permutations as pairs of swaps converts every pair of swaps directly into one or two 3-cycles.

*True by definition.* Rank \#7468. MSC 20B30 (Symmetric groups), 20B05. arXiv math.GR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An even permutation is a product of an even number of swaps, that is, a product of pairs of swaps (our own).

**Problem.** For n ≥ 3, the alternating group Aₙ of even permutations is generated by its cycles of length three.

**How the definition helps.** Each pair of swaps is a product of three-cycles: equal swaps cancel, (ab)(ac) = (acb), and (ab)(cd) = (ab)(bc)·(bc)(cd) (our own). Conversely, every three-cycle is a pair of swaps, so it is even (our own).

**Paper or page:** [Alternating Group is Generated by 3-Cycles](https://proofwiki.org/wiki/Alternating_Group_is_Generated_by_3-Cycles). It says: “Then Aₙ can be generated by the set of 3-cycles:”

**Sources:** none listed.

### Regular actions make left and right translations mutual centralizers

**Remember:** A transitive free action uniquely maps any base point x₀ to gx₀, forcing every commuting bijection to act on the right.

*True by definition.* Rank \#8008. MSC 20B05 (General theory for finite permutation groups), 20B07. arXiv math.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A permutation group G on X is regular (sharply transitive) if the action is both transitive and free: for every x, y ∈ X there is a unique g ∈ G with gx = y.

**Problem.** In Sym(X), the centralizer of a regular subgroup G acting on the left is the opposite group G acting on the right, and every regular action is permutation-isomorphic to left multiplication of G on itself.

**How the definition helps.** Once a base point x₀ is fixed, any permutation σ commuting with left multiplication satisfies σ(gx₀) = g σ(x₀) = gh x₀ where σ(x₀) = hx₀, which is literally right multiplication by h (our own). Uniqueness of g comes directly from freeness plus transitivity (our own).

**Wikipedia:** [Group action](https://en.wikipedia.org/wiki/Group_action). It says: “The action is called free (or semiregular or fixed-point free) if the statement that g⋅x=x for some x∈X already implies that g=eG. In other words, no non-trivial element of G fixes a point of X.”

**Sources:**

- Dixon &amp; Mortimer, Permutation Groups (1996)

### Invariant block systems embed imprimitive groups into wreath products

**Remember:** A G-invariant partition into blocks separates within-block moves from block permutations, embedding G in H ≀ K.

*True by definition.* Rank \#10167. MSC 20B15 (Primitive groups), 20E22. arXiv math.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A block for a transitive action of G on X is a nonempty subset Y ⊆ X such that for every g ∈ G, either gY = Y or gY ∩ Y = ∅. Its translates partition X into a G-invariant block system.

**Problem.** The Krasner–Kaloujnine embedding theorem embeds every imprimitive permutation group G preserving a block system Σ with block Y into the wreath product Sym(Y) ≀ Sym(Σ), reducing permutation structure to primitive layers.

**How the definition helps.** Identifying each translate gY with Y via chosen coset representatives turns every element of G into a permutation of the blocks Σ paired with a tuple of permutations inside each block, which is precisely wreath product multiplication (our own). Choosing canonical representatives and checking independence up to conjugacy takes the remaining routine care (our own).

**Wikipedia:** [Block (permutation group theory)](https://en.wikipedia.org/wiki/Block_%28permutation_group_theory%29). It says: “In mathematics and group theory, a block for the action of a group G on a set X is a subset Y of X whose images under G either coincide with Y or are disjoint from Y. These images form a block system, a partition of X that is G-invariant.”

**Sources:**

- Dixon &amp; Mortimer, Permutation Groups (1996)

### Primitive actions are actions on cosets of maximal subgroups

**Remember:** A transitive action preserves no nontrivial blocks iff point stabilizers are maximal subgroups.

*True by definition.* Rank \#8618. MSC 20B15 (Primitive groups), 20E28. arXiv math.GR. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A transitive action on a set with at least two points is primitive if its only invariant partitions are the singletons and the whole set.

**Problem.** For H properly contained in G, the action on G/H is primitive exactly when H is maximal. Isomorphism classes of primitive G-sets thus correspond to conjugacy classes of maximal subgroups.

**How the definition helps.** In G/H, the block through the point H of an invariant partition is K/H for a subgroup K between H and G (our own). Every such K gives an invariant partition, so nontrivial blocks exist exactly when H is not maximal (our own). Changing the base point conjugates H, which gives the correspondence with conjugacy classes (our own).

**Wikipedia:** [Primitive permutation group](https://en.wikipedia.org/wiki/Primitive_permutation_group). It says: “A group action is primitive if it is isomorphic to G/H for a maximal subgroup H of G, and imprimitive otherwise”

**Sources:** none listed.

### Steiner t-designs capture multiply transitive block geometries

**Remember:** Requiring every t-subset to lie in exactly one k-block forces any t-transitive block stabilizer to fix the block's orbit.

*True by definition.* Rank \#4246. MSC 20B20 (Multiply transitive finite groups), 05B05. arXiv math.CO, math.GR. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Steiner system S(t, k, n) is an n-element set together with a family of k-element subsets (blocks) such that every t-element subset is contained in exactly one block.

**Problem.** Any t-transitive permutation group acting on a set with a nontrivial k-subset whose stabilizer acts transitively on its t-subsets produces an S(t, k, n) Steiner system, bounding possible degrees and stabilizers via divisibility conditions.

**How the definition helps.** Because each t-subset picks out a unique block, the number of blocks through any s-subset (s ≤ t) is forced to be an exact binomial ratio, immediately obstructing multiply transitive actions on non-admissible degrees (our own). Constructing the actual Steiner systems (such as Witt's designs or Keevash's existence theorem) carries the hard combinatorial work (our own).

**Wikipedia:** [Steiner system](https://en.wikipedia.org/wiki/Steiner_system). It says: “A Steiner system with parameters t, k, n, written S(t,k,n), is an n-element set S together with a set of k-element subsets of S (called blocks) with the property that each t-element subset of S is contained in exactly one block.”

**Sources:**

- Beth, Jungnickel &amp; Lenz, Design Theory (1999)

### Group algebra modules turn Maschke into Artin–Wedderburn structure

**Remember:** Viewing G-representations as ℂ\[G\]-modules turns Maschke into ℂ\[G\] ≅ ∏ M<sub>dᵢ</sub>(ℂ), giving ∑ dᵢ² = \|G\|.

*Makes the theorem clean to state or prove.* Rank \#1049. MSC 20C05 (Group rings of finite groups and their modules (group-theoretic aspects)), 16S34. arXiv math.RT, math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The complex group algebra ℂ\[G\] of a finite group G has basis G, with the group law extended bilinearly. A complex representation of G is the same as a module over ℂ\[G\].

**Problem.** For finite G, ℂ\[G\] is a product of matrix algebras of size dim V, one for each irreducible type V, so the numbers (dim V)² sum to \|G\|. The number of irreducible types equals the number of conjugacy classes.

**How the definition helps.** Maschke's theorem makes ℂ\[G\] semisimple, so the Wedderburn–Artin theorem splits it into matrix algebras, one for each simple module. Counting dimensions gives the sum of squares (our own). The center has one dimension per factor and has the class sums as a basis, one per conjugacy class (our own).

**Wikipedia:** [Maschke's theorem](https://en.wikipedia.org/wiki/Maschke%27s_theorem), [Group ring](https://en.wikipedia.org/wiki/Group_ring). It says: “The importance of this result stems from the well developed theory of semisimple rings, in particular, their classification as given by the Wedderburn–Artin theorem.”

**Sources:**

- [Maschke, H. (1898). Ueber den arithmetischen Charakter der Coefficienten der Substitutionen endlicher linearer Substitutionsgruppen. Mathematische Annalen 50, 492–498.](https://doi.org/10.1007/BF01444297)

### Induction as k\[G\] ⊗<sub>k\[H\]</sub> V makes Frobenius reciprocity automatic

**Remember:** Defining Ind<sub>H</sub><sup>G</sup> V as k\[G\] ⊗<sub>k\[H\]</sub> V makes Frobenius reciprocity the tensor–hom adjunction with restriction.

*True by definition.* Rank \#819. MSC 20C05 (Group rings of finite groups and their modules (group-theoretic aspects)), 16D20. arXiv math.RT, math.GR. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** Let V be a representation of a subgroup H of G over a field 𝕂. The induced representation Ind V is 𝕂\[G\] ⊗ V over 𝕂\[H\], with G multiplying the first factor on the left.

**Problem.** Maps of G-representations from Ind V to W correspond naturally to maps of H-representations from V to the restriction Res W. For finite groups over ℂ, the inner product over G of Ind χ and ψ equals the inner product over H of χ and Res ψ.

**How the definition helps.** Frobenius reciprocity is then the tensor–hom rule: a G-map out of 𝕂\[G\] ⊗ V is fixed by its values on 1 ⊗ V (our own). Conversely, any H-map f extends by g ⊗ v ↦ g f(v) (our own). For finite groups over ℂ, the dimensions of these map spaces are the character inner products (our own).

**nLab:** [induced representation](https://ncatlab.org/nlab/show/induced+representation), [Frobenius reciprocity](https://ncatlab.org/nlab/show/Frobenius+reciprocity). It says: “is the statement that the induction functor for representations of groups (or in some other algebraic categories) is left adjoint to the restriction functor.”

**Sources:**

- [George Mackey, Induced representations of locally compact groups I, Annals of Math. 55 (1952) 101–139](https://doi.org/10.2307/1969423)

### Defining the character inner product as dim Hom<sub>G</sub> gives Schur orthogonality

**Remember:** Setting ⟨V, W⟩ = dim Hom<sub>G</sub>(V, W) turns Schur's lemma directly into orthonormality of irreducible characters.

*True by definition.* Rank \#263. MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let V and W be finite-dimensional complex representations of a finite group G. Their Schur inner product ⟨V,W⟩ is the dimension of the space of linear maps from V to W that commute with G. It extends by bilinearity to the representation ring, the group of formal differences of representations.

**Problem.** The irreducible representations of G, one from each isomorphism class, form an orthonormal basis of the representation ring under the Schur inner product.

**How the definition helps.** Schur's lemma says exactly that the Schur inner product is 0 between nonisomorphic irreducibles and 1 for an irreducible with itself. Complete reducibility writes every representation as a sum of irreducibles, so they also span (our own).

**nLab:** [Schur's lemma](https://ncatlab.org/nlab/show/Schur%27s+lemma). It says: “the isomorphism classes of irreducible representations form an orthogonal basis for the representation ring, and even an orthonormal basis if the ground field is algebraically closed.”

**Sources:** none listed.

### Algebraic closure forces Schur's lemma intertwiners to be scalars

**Remember:** Over an algebraically closed field every G-endomorphism has an eigenvalue, so its eigenspace forces T = λI.

*Rules out counterexamples.* Rank \#392. MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A field is algebraically closed if every nonconstant polynomial over it has a root in the field.

**Problem.** Over an algebraically closed field, every linear map commuting with a finite-dimensional irreducible group action is a scalar multiple of the identity.

**How the definition helps.** Over an algebraically closed field, the characteristic polynomial of a commuting map T has a root c, so c is an eigenvalue of T (our own). The kernel of T − c is then a nonzero invariant subspace (our own). Irreducibility makes this kernel the whole space, so T = c·id (our own). Over the real numbers, a rotation by a third of a turn acts irreducibly on the plane and commutes with itself without being scalar.

**nLab:** [Schur's lemma](https://ncatlab.org/nlab/show/Schur%27s+lemma). It says: “are multiples c · id of the identity operator.”

**Sources:** none listed.

### Invertible group order makes Maschke averaging split subrepresentations

**Remember:** When \|G\|·1 ≠ 0 in k, averaging a linear projection over G produces a G-invariant complement.

*Rules out counterexamples.* Rank \#2249. MSC 20C05 (Group rings of finite groups and their modules (group-theoretic aspects)). arXiv math.RT. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The order \|G\| of a finite group is invertible in a field k when \|G\|·1, the sum of \|G\| copies of 1, is nonzero in k. Then one can divide by \|G\| to take averages.

**Problem.** If the group order is invertible in the field, every invariant subspace of a finite-dimensional representation has an invariant complement.

**How the definition helps.** Dividing by \|G\| lets us average the group conjugates of a linear projection onto the invariant subspace (our own). The average is still such a projection and commutes with the group, so its kernel is an invariant complement (our own). Over the field with two elements, swapping two basis vectors fixes only the line of their sum, which has no invariant complement.

**nLab:** [Maschke's theorem](https://ncatlab.org/nlab/show/Maschke%27s+theorem). It says: “If \|G\| · 1ₖ is invertible in k, then an exact sequence of k\[G\]-modules splits iff it splits after applying the forgetful functor”

**Sources:** none listed.

### Regular representation multiplicities give ∑ (dim Vᵢ)² = \|G\|

**Remember:** Since Hom<sub>G</sub>(ℂ\[G\], V) ≅ V by evaluating at 1, each irrep V appears dim V times in ℂ\[G\], giving ∑ dᵢ² = \|G\|.

*True by definition.* Rank \#357. MSC 20C15 (Ordinary representations and characters), 16S34. arXiv math.RT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The regular representation of a finite group G is the group algebra ℂ\[G\], the complex space with basis G, with G acting by left multiplication. A G-map is a linear map that commutes with the action of G.

**Problem.** Every irreducible complex representation V of G occurs in ℂ\[G\] with multiplicity dim V. Thus the squares of the dimensions of the distinct irreducible representations sum to \|G\|.

**How the definition helps.** A G-map from ℂ\[G\] to V is fixed by where it sends 1, and 1 can go to any vector. So the space of G-maps ℂ\[G\] → V has dimension dim V (our own). By Maschke’s theorem and Schur’s lemma, the same space has dimension equal to the multiplicity of V in ℂ\[G\] (our own). Counting dimensions in the decomposition of ℂ\[G\] gives the sum of squares (our own).

**nLab:** [regular representation](https://ncatlab.org/nlab/show/regular+representation). It says: “Over the complex numbers, the regular representation of a finite group is a direct sum that contains each irreducible representation ρᵢ with multiplicity its dimension:”

**Sources:** none listed.

### Center of ℂ\[G\] equates irreducible count with conjugacy classes

**Remember:** Class sums span Z(ℂ\[G\]) while Wedderburn blocks span it by scalars, equating class count with irreps.

*True by definition. Confidence: medium.* Rank \#2250. MSC 20C15 (Ordinary representations and characters), 16S34. arXiv math.RT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The group algebra ℂ\[G\] of a finite group G is the complex space with basis G, with the product of G extended linearly. Its centre is the set of elements that commute with every element of ℂ\[G\].

**Problem.** There are as many irreducible complex representations of a finite group, up to isomorphism, as there are conjugacy classes.

**How the definition helps.** The centre consists of the sums whose coefficients are constant on each conjugacy class, so its dimension is the number of classes. By Maschke’s theorem and Wedderburn–Artin, ℂ\[G\] is a product of matrix algebras, one for each irreducible representation (our own). Each matrix algebra has a one-dimensional centre, so the dimension of the centre is also the number of irreducibles (our own).

**Wikipedia:** [Group ring](https://en.wikipedia.org/wiki/Group_ring). It says: “The center is equal to the set of class functions, that is the set of elements that are constant on each conjugacy class”

**Sources:** none listed.

### Weighting the character table makes column orthogonality automatic

**Remember:** Scaling each class column by √(\|C\|/\|G\|) makes the character table unitary, yielding column orthogonality at once.

*True by definition.* Rank \#3733. MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In the character table, the rows are the irreducible characters and the columns are the conjugacy classes. Weight it by multiplying the column of each class C by √(\|C\|/\|G\|), so the character inner product becomes the ordinary Hermitian inner product of rows.

**Problem.** The weighted complex character table of a finite group has orthonormal columns. Before weighting, distinct columns are orthogonal and each squared column norm equals the group order divided by its class size.

**How the definition helps.** Character orthogonality makes the rows of the weighted table orthonormal, and the table is square because there are as many irreducible characters as classes (our own). A square matrix with orthonormal rows is unitary, so its columns are orthonormal too (our own). Removing the weights gives the unweighted column relations (our own).

**Wikipedia:** [Schur orthogonality relations](https://en.wikipedia.org/wiki/Schur_orthogonality_relations). It says: “this implies that the columns of the character table are orthogonal.”

**Sources:** none listed.

### Invariant bilinear forms explain the Frobenius–Schur indicator

**Remember:** Counting symmetric minus alternating G-invariant forms via Schur's lemma restricts the indicator to +1, −1, or 0.

*True by definition.* Rank \#7529. MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let V be an irreducible complex representation of a finite group G. A bilinear form B on V is invariant when B(gv,gw) = B(v,w) for all g, v, w. The Frobenius–Schur indicator of V is the dimension of its invariant symmetric forms minus that of its invariant alternating forms.

**Problem.** The indicator is 1 if V admits a nonzero invariant symmetric form, −1 if it admits a nonzero invariant alternating form, and 0 otherwise.

**How the definition helps.** The invariant bilinear forms on V make up at most a line, so the indicator can only be 1, −1 or 0 (our own). The bound holds because invariant forms are G-maps V → V\*, and Schur’s lemma bounds these by one dimension (our own). The symmetric and alternating parts of an invariant form are invariant, so a nonzero form is purely one or the other (our own).

**Wikipedia:** [Frobenius–Schur indicator](https://en.wikipedia.org/wiki/Frobenius%E2%80%93Schur_indicator). It says: “The inner product counts the multiplicities of direct summands; the equivalence of the definitions then follows immediately.”

**Sources:** none listed.

### Isotypic components make semisimple decompositions canonical

**Remember:** Grouping all copies of each irreducible type into one isotypic sum removes basis choices for uniqueness.

*True by definition.* Rank \#3529. MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The isotypic component of an irreducible representation W in a representation V is the sum of all invariant subspaces of V isomorphic to W. It takes every copy at once instead of choosing some.

**Problem.** Every finite-dimensional complex representation of a finite group is the direct sum of its isotypic components. This decomposition is unique, although a decomposition into individual irreducible copies need not be.

**How the definition helps.** The component needs no choice of splitting, so the decomposition is unique once it exists (our own). Maschke's theorem gives a splitting into irreducibles (our own). Schur's lemma shows that every copy of W lies in the sum of the summands of type W (our own).

**Wikipedia:** [Representation theory of finite groups](https://en.wikipedia.org/wiki/Representation_theory_of_finite_groups). It says: “This decomposition is uniquely determined. It is called the canonical decomposition.”

**Sources:** none listed.

### Augmentation ideal I(G) recovers Gᵃᵇ and detects p-groups

**Remember:** Defining I(G) = ker(R\[G\] → R) on basis {g − 1} turns gh − 1 ≡ (g − 1) + (h − 1) mod I² into I(G)/I(G)² ≅ Gᵃᵇ.

*True by definition.* Rank \#3072. MSC 20C05 (Group rings of finite groups and their modules (group-theoretic aspects)), 16S34. arXiv math.GR, math.RT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a group G and commutative ring R, the augmentation map ε: R\[G\] → R sends ∑ rᵢ gᵢ to ∑ rᵢ, and its kernel I(G) is the augmentation ideal, free over R on {g − 1 : g ≠ 1}.

**Problem.** Over ℤ, the map g ↦ (g − 1) + I(G)² induces a canonical isomorphism G/\[G, G\] ≅ I(G)/I(G)². For finite G over a field of characteristic p, I(G) is nilpotent if and only if G is a p-group.

**How the definition helps.** The identity gh − 1 = (g − 1) + (h − 1) + (g − 1)(h − 1) makes g ↦ g − 1 a group homomorphism modulo I(G)², and sending g − 1 back to g\[G, G\] builds the explicit two-sided inverse (our own). Nilpotency of I(G) over 𝔽ₚ follows from the binomial expansion (g − 1)<sup>p<sup>k</sup></sup> = g<sup>p<sup>k</sup></sup> − 1 (our own).

**Wikipedia:** [Augmentation ideal](https://en.wikipedia.org/wiki/Augmentation_ideal). It says: “The augmentation ideal A is the kernel of ε and is therefore a two-sided ideal in R\[G\]. A is generated by the differences g−g′ of group elements. Equivalently, it is also generated by {g−1:g∈G}, which is a basis for A as a free R-module.”

**Sources:**

- Passman, The Algebraic Structure of Group Rings (1977)

### Defining Sylow subgroups as maximal p-subgroups puts every p-subgroup in one

**Remember:** Calling a maximal p-subgroup a Sylow p-subgroup makes containment automatic before proving conjugacy and order pⁿ.

*True by definition.* Rank \#742. MSC 20D20 (Sylow subgroups, Sylow properties, π-groups, π-structure). arXiv math.GR. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a prime p, a p-subgroup is a subgroup whose elements all have order a power of p. A Sylow p-subgroup of G is a maximal p-subgroup, one that lies in no larger p-subgroup.

**Problem.** In a finite group, every p-subgroup lies in some Sylow p-subgroup. Sylow's theorems add that all Sylow p-subgroups are conjugate and have order pⁿ, the largest power of p that divides the order of G.

**How the definition helps.** In a finite group, enlarge a p-subgroup step by step; its order grows each time, so the process stops at a maximal one (our own). Sylow's theorems then show that all maximal p-subgroups are conjugate and have order pⁿ.

**Wikipedia:** [Sylow theorems](https://en.wikipedia.org/wiki/Sylow_theorems). It says: “A Sylow p-subgroup of a group G is a maximal p-subgroup—that is, a p-subgroup of G not contained in any strictly larger p-subgroup.”

**Sources:**

- [L. Sylow, Théorèmes sur les groupes de substitutions, Mathematische Annalen 5 (1872) 584–594](https://doi.org/10.1007/BF01442913)

### Mod-p class equation makes every finite p-group have nontrivial center

**Remember:** Every non-central class in a finite p-group has size divisible by p, forcing p \| \|Z(G)\| and nilpotency.

*True by definition.* Rank \#1139. MSC 20D15 (Finite nilpotent groups, p-groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A finite p-group is a finite group whose order is a power p<sup>n</sup> of a prime p (equivalently, every element has p-power order).

**Problem.** Every nontrivial finite p-group has a nontrivial center, is nilpotent, and has normal subgroups of every order p<sup>k</sup> dividing \|G\|.

**How the definition helps.** In the class equation \|G\| = \|Z(G)\| + ∑ \[G : C<sub>G</sub>(x)\], every non-central index is a positive power of p, so reducing modulo p immediately forces p \| \|Z(G)\| and hence Z(G) ≠ 1; inducting on G/Z(G) yields an upper central series reaching G (our own). Classifying nonabelian p-groups up to isomorphism, by contrast, is famously wild (our own).

**Wikipedia:** [P-group](https://en.wikipedia.org/wiki/P-group). It says: “A finite group is a p-group if and only if its order (the number of its elements) is a power of p. Every finite p-group is nilpotent.”

**Sources:**

- Dummit &amp; Foote, Abstract Algebra (2004)

### Quotienting SL(n, q) by scalars yields the finite simple groups PSL(n, q)

**Remember:** Modding out scalar matrices from SL(n, q) kills its center so transvection conjugates make PSL(n, q) simple.

*True by definition.* Rank \#1969. MSC 20D06 (Simple groups: alternating groups and groups of Lie type), 20G40. arXiv math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The projective special linear group PSL(n, q) is the quotient SL(n, 𝔽<sub>q</sub>)/Z(SL(n, 𝔽<sub>q</sub>)) of determinant-1 matrices by scalar matrices of determinant 1, acting faithfully on the projective space ℙ<sup>n−1</sup>(𝔽<sub>q</sub>).

**Problem.** For every n ≥ 2 and prime power q, PSL(n, q) is a finite simple group except for PSL(2, 2) ≅ S₃ and PSL(2, 3) ≅ A₄.

**How the definition helps.** Quotienting by the center makes the action on ℙ<sup>n−1</sup>(𝔽<sub>q</sub>) faithful and doubly transitive (hence primitive), while the point stabilizer contains a normal abelian subgroup of transvections whose conjugates generate all of PSL(n, q); Iwasawa's criterion then forces simplicity (our own). Checking that SL(n, q) is perfect for (n, q) ≠ (2, 2), (2, 3) carries the elementary matrix work (our own).

**Wikipedia:** [Projective linear group](https://en.wikipedia.org/wiki/Projective_linear_group). It says: “The projective special linear groups PSL(n, Fq) for a finite field Fq are often written as PSL(n, q) or Ln(q). They are finite simple groups whenever n is at least 2, with two exceptions: L2(2), which is isomorphic to S3, the symmetric group on 3 letters, and is solvable; and L2(3), which is isomorphic to A4”

**Sources:**

- Wilson, The Finite Simple Groups (2009)

### Conjugacy of 3-cycles makes every alternating group Aₙ (n ≥ 5) simple

**Remember:** With n ≥ 5, enough spare letters make all 3-cycles conjugate in Aₙ, so any normal subgroup holding one 3-cycle is all of Aₙ.

*Rules out counterexamples.* Rank \#2021. MSC 20D06 (Simple groups: alternating groups and groups of Lie type), 20B30. arXiv math.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The alternating group Aₙ is the subgroup of Sₙ consisting of all even permutations of {1, …, n}.

**Problem.** Galois's simplicity theorem states that Aₙ is simple for every n ≥ 5 (causing the general quintic polynomial to be unsolvable by radicals), whereas A₄ has the Klein four-group as a normal subgroup.

**How the definition helps.** Because 3-cycles generate Aₙ and for n ≥ 5 any two 3-cycles are conjugate by an even permutation (using two extra letters to adjust parity), a nontrivial normal subgroup N equals Aₙ as soon as it contains a single 3-cycle (our own). Producing one 3-cycle inside N by taking a commutator of a non-identity element with a 3-cycle takes a short case check (our own).

**Wikipedia:** [Alternating group](https://en.wikipedia.org/wiki/Alternating_group). It says: “In mathematics, an alternating group is the group of even permutations of a finite set.”

**Sources:**

- Dummit &amp; Foote, Abstract Algebra (2004)

### Sylow conjugacy inside N ⊴ G makes G = N · N<sub>G</sub>(P) by Frattini's argument

**Remember:** Conjugating P ∈ Syl<sub>p</sub>(N) by g ∈ G stays in Syl<sub>p</sub>(N), so some n ∈ N conjugates it back, factoring g = n · (n⁻¹g) ∈ N · N<sub>G</sub>(P).

*True by definition.* Rank \#1973. MSC 20D20 (Sylow subgroups, Sylow properties, π-groups, π-structure), 20D25. arXiv math.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a normal subgroup H ⊴ G and a Sylow p-subgroup P of H, the normalizer N<sub>G</sub>(P) consists of all elements of G conjugating P to itself.

**Problem.** Frattini's argument states that G = N<sub>G</sub>(P)H whenever H ⊴ G and P ∈ Syl<sub>p</sub>(H); as an immediate corollary, the Frattini subgroup Φ(G) of any finite group is nilpotent.

**How the definition helps.** For any g ∈ G, normality of H makes gPg⁻¹ another Sylow p-subgroup of H; Sylow conjugacy inside H gives h ∈ H with gPg⁻¹ = hPh⁻¹, putting h⁻¹g in N<sub>G</sub>(P) so g ∈ H N<sub>G</sub>(P) (our own). Applying this to H = Φ(G) forces G = Φ(G)N<sub>G</sub>(P) = N<sub>G</sub>(P), making every Sylow subgroup of Φ(G) normal and hence Φ(G) nilpotent (our own).

**Wikipedia:** [Frattini's argument](https://en.wikipedia.org/wiki/Frattini%27s_argument). It says: “If G is a finite group with normal subgroup H, and if P is a Sylow p-subgroup of H, then”

**Sources:**

- Frattini, Intorno alla generazione dei gruppi di operazioni (1885)

### Coprime order and index give normal Hall subgroups a complement

**Remember:** A normal Hall subgroup N has gcd(\|N\|, \[G:N\]) = 1, the exact coprimality making Schur–Zassenhaus split G = N ⋊ K.

*Makes the theorem clean to state or prove.* Rank \#3800. MSC 20D20 (Sylow subgroups, Sylow properties, π-groups, π-structure), 20E22. arXiv math.GR. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A normal Hall subgroup N of a finite group G is a normal subgroup whose order is coprime to its index. A complement of N is a subgroup K with N ∩ K trivial and NK = G. Then G is a semidirect product of N and K.

**Problem.** Every normal Hall subgroup of a finite group has a complement, and all its complements are conjugate.

**How the definition helps.** The Hall condition is the coprimality hypothesis of the Schur–Zassenhaus theorem, which gives existence and conjugacy of complements (our own). Without it the claim fails: in C₄, the subgroup of order two has no complement, because it holds the only element of order two.

**Wikipedia:** [Schur–Zassenhaus theorem](https://en.wikipedia.org/wiki/Schur%E2%80%93Zassenhaus_theorem), [Hall subgroup](https://en.wikipedia.org/wiki/Hall_subgroup). It says: “If we do not impose the coprime condition, the theorem is not true: consider for example the cyclic group C₄ and its normal subgroup C₂.”

**Sources:** none listed.

### Rotating identity-product p-tuples gives Cauchy's theorem

**Remember:** Cyclically shifting p-tuples with product 1 gives \|G\|ᵖ⁻¹ mod p fixed tuples, yielding an element of order p.

*True by definition.* Rank \#385. MSC 20D20 (Sylow subgroups, Sylow properties, π-groups, π-structure). arXiv math.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a prime p and a finite group G, take the ordered lists of p elements of G whose product is the identity. Rotating such a list moves its first entry to the end and gives another such list (our own).

**Problem.** If a prime p divides the order of a finite group G, then G contains an element of order p.

**How the definition helps.** A list fixed by rotation is constant, (g, …, g) with gᵖ = 1, and rotation orbits have size 1 or p (our own). There are \|G\|ᵖ⁻¹ lists, since the first p − 1 entries fix the last, so p divides the number of constant lists (our own). The list of identities is constant, so at least p − 1 other constant lists exist, and each gives an element of order p (our own).

**Wikipedia:** [Cauchy's theorem (group theory)](https://en.wikipedia.org/wiki/Cauchy%27s_theorem_%28group_theory%29). It says: “as the last element must be the inverse of the product of those preceding elements.”

**Paper or page:** [Cauchy's Group Theorem](https://proofwiki.org/wiki/Cauchy's_Group_Theorem). It says: “Then G has a subgroup of order p.”

**Sources:** none listed.

### Abelian series make solvable composition factors prime cyclic

**Remember:** Refining a subnormal chain with abelian quotients yields simple abelian quotients, which must be prime cyclic.

*True by definition.* Rank \#1597. MSC 20D10 (Finite solvable groups, theory of formations, Schunck classes, Fitting classes, π-length, ranks). arXiv math.GR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A finite group G is solvable if a chain of subgroups runs from 1 to G, each normal in the next, with abelian quotients. Its composition factors are the quotients of a composition series, a chain that cannot be refined. So each factor is simple, with no proper nontrivial normal subgroup.

**Problem.** A finite group is solvable exactly when its composition factors are all cyclic of prime order. This statement holds for any composition series.

**How the definition helps.** A finite abelian group is simple exactly when it is cyclic of prime order, since all its subgroups are normal (our own). So a solvable chain refines to a composition series with such factors, and such a series is itself a solvable chain (our own). Jordan–Hölder makes the factors the same, up to order and isomorphism, in every composition series (our own).

**nLab:** [solvable group](https://ncatlab.org/nlab/show/solvable+group). It says: “A group is solvable if it is a finite iterated group extension of an abelian group by abelian groups.”

**Paper or page:** [Factors of Solvable Group are Prime](https://proofwiki.org/wiki/Factors_of_Solvable_Group_are_Prime). It says: “Then all factor groups of ℋ must be prime.”

**Sources:** none listed.

### Largest normal nilpotent subgroup F(G) is self-centralizing when solvable

**Remember:** Defining F(G) as the product of all normal nilpotent subgroups keeps it nilpotent and forces C<sub>G</sub>(F(G)) ≤ F(G) when solvable.

*True by definition.* Rank \#5794. MSC 20D25 (Special subgroups (Frattini, Fitting, etc.)), 20D10. arXiv math.GR. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** The Fitting subgroup F(G) of a finite group G is the subgroup generated by all normal nilpotent subgroups of G (equivalently, the direct product of the largest normal p-subgroups O<sub>p</sub>(G) across all primes p).

**Problem.** Fitting's theorem proves that F(G) is itself nilpotent—the unique largest normal nilpotent subgroup of G—and when G is finite solvable, C<sub>G</sub>(F(G)) ≤ F(G), so G/F(G) acts faithfully on F(G).

**How the definition helps.** Because the product of two normal nilpotent subgroups is again nilpotent (Fitting's lemma), F(G) is nilpotent; if C = C<sub>G</sub>(F(G)) strictly exceeded F(G) in a solvable group, a minimal normal subgroup M/Z(F(G)) of G/Z(F(G)) inside C/Z(F(G)) would be abelian, making M normal nilpotent and contradicting maximality of F(G) (our own). Extending this self-centralizing control to nonsolvable groups led to F\*(G) (our own).

**Wikipedia:** [Fitting subgroup](https://en.wikipedia.org/wiki/Fitting_subgroup). It says: “In mathematics, especially in the area of algebra known as group theory, the Fitting subgroup F of a finite group G, named after Hans Fitting, is the unique largest normal nilpotent subgroup of G.”

**Sources:**

- Isaacs, Finite Group Theory (2008)

### Normalizers make Sylow subgroup count divide the Sylow index

**Remember:** All Sylow p-subgroups form one conjugation orbit with stabilizer N<sub>G</sub>(P), so n<sub>p</sub> = \[G:N<sub>G</sub>(P)\] divides \[G:P\].

*True by definition.* Rank \#4714. MSC 20D20 (Sylow subgroups, Sylow properties, π-groups, π-structure). arXiv math.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The normalizer of a subgroup P of G is its stabilizer when G acts on subgroups by conjugation: the elements g with gPg⁻¹ = P. A Sylow p-subgroup has order the largest power of p dividing the group order.

**Problem.** The number of Sylow p-subgroups in a finite group G equals the index of the normalizer of any one of them. It divides the index of that Sylow subgroup.

**How the definition helps.** Orbit–stabilizer makes the number of conjugates of P equal the index of its normalizer (our own). Sylow conjugacy says these conjugates are all the Sylow p-subgroups (our own). The normalizer contains P, so its index divides the index of P (our own).

**Paper or page:** [Fifth Sylow Theorem](https://proofwiki.org/wiki/Fifth_Sylow_Theorem), [Third Sylow Theorem](https://proofwiki.org/wiki/Third_Sylow_Theorem). It says: “The number of Sylow p-subgroups of a finite group is a divisor of their common index.”

**Sources:**

- [Ludwig Sylow, Théorèmes sur les groupes de substitutions (1872)](https://doi.org/10.1007/BF01442913)

### Hall π-subgroups extend Sylow's theorem to finite solvable groups

**Remember:** Requiring order from primes in π and index coprime to π generalizes Sylow existence and conjugacy to solvable groups.

*Makes the theorem clean to state or prove.* Rank \#7454. MSC 20D20 (Sylow subgroups, Sylow properties, π-groups, π-structure), 20D10. arXiv math.GR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a set of primes π, a Hall π-subgroup of a finite group G has order using only primes in π and index using none. So it contains the full power of each prime in π that divides \|G\|, as a Sylow subgroup does for one prime (our own).

**Problem.** For every set of primes π, a finite solvable group has a Hall π-subgroup, and all such subgroups are conjugate. Conversely, a finite group with a Hall π-subgroup for every π is solvable.

**How the definition helps.** Asking for the full π-part of \|G\| picks one order for each π, and Hall’s theorems give existence, conjugacy and the converse for that family (our own). Asking for every divisor of \|G\| fails: the solvable group A₄ of order 12 has no subgroup of order 6.

**Wikipedia:** [Hall subgroup](https://en.wikipedia.org/wiki/Hall_subgroup). It says: “The alternating group A₄ of order 12 is solvable but has no subgroups of order 6 even though 6 divides 12, showing that Hall's theorem (see below) cannot be extended to all divisors of the order of a solvable group.”

**Sources:**

- [P. Hall, A note on soluble groups, Journal of the London Mathematical Society 3 (1928) 98–105](https://doi.org/10.1112/jlms/s1-3.2.98)

### Goursat's lemma classifies subgroups of G₁ × G₂ by quotient isomorphisms

**Remember:** Projecting H ≤ G₁ × G₂ onto each factor and modding out the slice kernels turns H into the graph of an isomorphism.

*True by definition.* Rank \#6887. MSC 20D40 (Products of subgroups of abstract finite groups), 20E22. arXiv math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a subgroup H ≤ G₁ × G₂, let P₁, P₂ be its projections to G₁, G₂ and let N₁ = {g₁ : (g₁, 1) ∈ H} and N₂ = {g₂ : (1, g₂) ∈ H} be its normal slice kernels.

**Problem.** Goursat's lemma states that H determines a unique isomorphism φ: P₁/N₁ → P₂/N₂ whose graph pulls back to H, giving a bijection between subgroups of G₁ × G₂ and isomorphisms between subquotients of G₁ and G₂.

**How the definition helps.** Because (g₁, g₂) and (g₁, g₂′) lie in H iff g₂⁻¹g₂′ ∈ N₂, the correspondence g₁N₁ ↦ g₂N₂ is automatically well-defined and bijective, turning every subdirect product into a graph of a quotient isomorphism (our own). Applying this to pairs of chains recovers Zassenhaus's butterfly lemma cleanly (our own).

**Wikipedia:** [Goursat's lemma](https://en.wikipedia.org/wiki/Goursat%27s_lemma). It says: “Goursat's lemma, named after the French mathematician Édouard Goursat, is an algebraic theorem about subgroups of the direct product of two groups.”

**Sources:**

- Lang, Algebra (2002)

### The holomorph G ⋊ Aut(G) turns automorphisms into inner conjugation

**Remember:** Forming Hol(G) = G ⋊ Aut(G) turns every automorphism into conjugation, making characteristic subgroups normal in Hol(G).

*True by definition.* Rank \#6625. MSC 20D45 (Automorphisms of abstract finite groups), 20E22. arXiv math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The holomorph of a group G is the semidirect product Hol(G) = G ⋊ Aut(G) formed via the natural action of Aut(G) on G (equivalently, the normalizer of the regular representation of G inside Sym(G)).

**Problem.** Every automorphism of G becomes conjugation by an element of Hol(G), so a subgroup of G is characteristic in G if and only if it is normal in Hol(G), and every regular permutation group G has normalizer isomorphic to Hol(G).

**How the definition helps.** Inside G ⋊ Aut(G), conjugating (g, 1) by (1, φ) yields (φ(g), 1) by the semidirect product law, translating automorphism invariance literally into normality inside one ambient group (our own). Identifying Hol(G) with N<sub>Sym(G)</sub>(G<sub>L</sub>) uses the fact that any normalizing bijection fixing 1 is an automorphism of G (our own).

**Wikipedia:** [Holomorph (mathematics)](https://en.wikipedia.org/wiki/Holomorph_%28mathematics%29). It says: “In mathematics, the holomorph of a group G, denoted Hol⁡(G), is a group that simultaneously contains G and its automorphism group Aut⁡(G). It provides interesting examples of groups, and allows one to treat group elements and group automorphisms in a uniform context.”

**Sources:**

- Robinson, A Course in the Theory of Groups (1996)

### Maximal normal chief series yield characteristically simple factors

**Remember:** Requiring every term of a maximal chain to be normal in G forces each chief factor to be a direct power of one simple group.

*True by definition.* Rank \#5582. MSC 20D30 (Series and lattices of subgroups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A chief series of a finite group G is a maximal strictly increasing chain of subgroups 1 = N₀ &lt; N₁ &lt; ⋯ &lt; N<sub>k</sub> = G in which every Nᵢ is normal in G. Each quotient Nᵢ/N<sub>i−1</sub> is a chief factor (a minimal normal subgroup of G/N<sub>i−1</sub>).

**Problem.** Every chief factor of a finite group is characteristically simple, hence a direct product of isomorphic simple groups; in particular, a finite group is solvable iff every chief factor is an elementary abelian p-group.

**How the definition helps.** Any characteristic subgroup of a minimal normal subgroup M ⊴ G is itself normal in G, so minimality forces M to have no proper nontrivial characteristic subgroups (our own). Taking a minimal normal subgroup S of M and multiplying its Aut(M)-images writes finite M as a direct product of isomorphic copies of simple S (our own).

**Wikipedia:** [Chief series](https://en.wikipedia.org/wiki/Chief_series). It says: “In abstract algebra, a chief series is a maximal normal series for a group. It is similar to a composition series, though the two concepts are distinct in general: a chief series is a maximal normal series, while a composition series is a maximal subnormal series.”

**Sources:**

- Robinson, A Course in the Theory of Groups (1996)

### Setting Φ(G) = G without maximal subgroups keeps Φ the non-generators

**Remember:** Intersecting all maximal subgroups—or taking G when none exist—makes the Frattini subgroup Φ(G) all non-generators.

*True by definition.* Rank \#4409. MSC 20D25 (Special subgroups (Frattini, Fitting, etc.)), 20E28. arXiv math.GR. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Frattini subgroup Φ(G) is the intersection of all maximal subgroups of G. It is G itself when G has no maximal subgroup, as an empty intersection. A non-generator is an element x such that every set S for which S ∪ {x} generates G already generates G.

**Problem.** For every group G, Φ(G) is exactly the set of non-generators.

**How the definition helps.** A maximal subgroup M that misses x shows that x is not a non-generator, since M ∪ {x} generates G and M does not (our own). Conversely, if S ∪ {x} generates G but S generates a proper subgroup H, Zorn’s lemma gives a maximal subgroup containing H and missing x (our own). So a group with no maximal subgroups has only non-generators, which the convention Φ(G) = G matches (our own).

**Wikipedia:** [Frattini subgroup](https://en.wikipedia.org/wiki/Frattini_subgroup). It says: “For the case that G has no maximal subgroups, for example the trivial group {e} or a Prüfer group, it is defined by Φ(G)=G.”

**Sources:** none listed.

### Universal property of free groups makes surjections onto them split

**Remember:** Every map from basis S extends uniquely out of F(S), so lifting basis preimages splits any surjection onto F(S).

*True by definition. Confidence: medium.* Rank \#51. MSC 20E05 (Free nonabelian groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The free group F(S) on a set S contains S, and every function from S to a group extends to exactly one homomorphism from F(S). So a homomorphism out of F(S) is just a choice of image for each element of S.

**Problem.** Every surjective homomorphism p from a group G onto a free group F(S) has a homomorphism s back with p∘s the identity.

**How the definition helps.** Choose a preimage in G of each element of S, and extend this choice to a homomorphism s from F(S) to G (our own). Then p∘s fixes every element of S, so uniqueness in the definition makes p∘s the identity (our own).

**nLab:** [free group](https://ncatlab.org/nlab/show/free+group). It says: “The free group on a given set S is the free object on S in the category of groups.”

**Sources:** none listed.

### Conjugacy classes as conjugation orbits give the class equation

**Remember:** Orbit-stabilizer on conjugation writes \|G\| = \|Z(G)\| + ∑ \[G : C<sub>G</sub>(x)\], forcing p-groups to have nontrivial center.

*True by definition.* Rank \#1024. MSC 20E45 (Conjugacy classes for groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Let G act on itself by conjugation, so g sends x to gxg⁻¹. The conjugacy class of x is its orbit, and the centralizer of x, the elements commuting with x, is its stabilizer (our own).

**Problem.** In a finite group, the class of x has size equal to the number of cosets of its centralizer. The group order is the sum of these sizes, one per class.

**How the definition helps.** The orbit–stabilizer theorem matches the class of x with the left cosets of its centralizer (our own). The classes partition G, so their sizes add up to the order of G (our own).

**Paper or page:** [Number of Conjugates is Number of Cosets of Centralizer](https://proofwiki.org/wiki/Number_of_Conjugates_is_Number_of_Cosets_of_Centralizer), [Conjugacy Action on Group Elements is Group Action](https://proofwiki.org/wiki/Conjugacy_Action_on_Group_Elements_is_Group_Action). It says: “the number of different conjugates of a in G equals the number of different (left) cosets”

**Sources:** none listed.

### Free-group universal property gives presentations and von Dyck

**Remember:** Presenting G = F(S)/⟨⟨R⟩⟩ lets maps from S extend to G iff every relator in R maps to 1.

*True by definition.* Rank \#118. MSC 20E05 (Free nonabelian groups), 20F05. arXiv math.GR. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The free group F(S) on a set S has a universal property. Every function from S to a group G extends to a unique homomorphism F(S) → G. A presentation ⟨S \| R⟩ is the quotient of F(S) by the normal closure of R, the smallest normal subgroup containing R.

**Problem.** Every group has a presentation. Von Dyck: a map from S to G gives a homomorphism from ⟨S \| R⟩ exactly when it sends every word in R to 1.

**How the definition helps.** Both statements combine extending a function from S with factoring through a quotient (our own). Taking S = G gives a surjection F(G) → G, and its kernel serves as R. A function S → G extends through ⟨S \| R⟩ exactly when its extension to F(S) kills the normal closure of R (our own). A kernel is normal, so this holds once the extension kills every word in R (our own).

**Wikipedia:** [Presentation of a group](https://en.wikipedia.org/wiki/Presentation_of_a_group), [Free group](https://en.wikipedia.org/wiki/Free_group). It says: “Formally, the group G is said to have the above presentation if it is isomorphic to the quotient of a free group on S by the normal subgroup generated by the relations R.”

**Sources:**

- [W. Dyck, Gruppentheoretische Studien, Mathematische Annalen 20 (1882) 1–44](https://doi.org/10.1007/BF01443322)

### A homomorphic section turns a quotient into a semidirect product

**Remember:** A homomorphic section s: H → G splits q: G → H so every g factors uniquely as n·s(q(g)) in N ⋊ H.

*Rules out counterexamples.* Rank \#161. MSC 20E22 (Extensions, wreath products, and other compositions of groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Let q be a surjective homomorphism from G to H. A section of q is a homomorphism s from H to G with q(s(h)) = h for all h. The homomorphism q splits if it has a section.

**Problem.** If q splits, G is a semidirect product of its kernel N and the image K of the section. That is, N is normal, NK = G, and N meets K only in the identity.

**How the definition helps.** Each g in G is uniquely n·s(q(g)) with n in the kernel N, namely n = g·s(q(g))⁻¹ (our own). These unique expressions identify G with pairs (n, h), and conjugation by s(h) on N gives the twist of the semidirect product (our own). The section must be a homomorphism: reduction from ℤ/4 to ℤ/2 has no homomorphic section, since neither odd residue has order two (our own).

**nLab:** [semidirect product group](https://ncatlab.org/nlab/show/semidirect+product+group). It says: “such that every element of H can be written uniquely in the form γg, for γ ∈ Γ and g ∈ G.”

**Wikipedia:** [Semidirect product](https://en.wikipedia.org/wiki/Semidirect_product). It says: “a group G is isomorphic to a semidirect product of the two groups N and H”

**Sources:** none listed.

### Intersecting subnormal chains proves Schreier refinement and Jordan–Hölder

**Remember:** Inserting H<sub>i−1</sub>(Hᵢ ∩ K<sub>j</sub>) along two subnormal series produces isomorphic refinements, yielding Jordan–Hölder at once.

*True by definition.* Rank \#3024. MSC 20E15 (Chains and lattices of subgroups, subnormal subgroups), 20D30. arXiv math.GR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A refinement of a subnormal series 1 = H₀ ⊴ ⋯ ⊴ H<sub>r</sub> = G inserts additional subgroups while keeping each normal in the next. Two subnormal series are equivalent if their successive quotient groups match up to permutation and isomorphism.

**Problem.** The Schreier refinement theorem states that any two subnormal series of any group (finite or infinite) have equivalent refinements; in particular, any two composition series are equivalent (Jordan–Hölder theorem).

**How the definition helps.** Refining each step H<sub>i−1</sub> ⊴ Hᵢ by the chain H<sub>i−1</sub>(Hᵢ ∩ K<sub>j</sub>) and symmetrically for K puts the refined quotients in explicit one-to-one bijection via Zassenhaus's butterfly lemma, making Jordan–Hölder immediate since composition series admit no proper refinements (our own). Proving Zassenhaus's butterfly isomorphism via the Second Isomorphism Theorem carries the local work (our own).

**Wikipedia:** [Schreier refinement theorem](https://en.wikipedia.org/wiki/Schreier_refinement_theorem). It says: “In mathematics, the Schreier refinement theorem of group theory states that any two subnormal series of subgroups of a given group have equivalent refinements, where two series are equivalent if there is a bijection between their factor groups that sends each factor group to an isomorphic one.”

**Sources:**

- Schreier, Über den Jordan–Hölderschen Satz (1928)

### Reduced words make equality in free groups a string comparison

**Remember:** Canceling adjacent inverse pairs leaves a unique reduced word per element of F(S), deciding equality immediately.

*True by definition.* Rank \#799. MSC 20E05 (Free nonabelian groups), 20F10. arXiv math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A reduced word on S is a string of letters from S and their formal inverses, with no letter next to its inverse. The free group on S is the set of reduced words. To multiply, join two words and cancel adjacent inverse pairs until none remain.

**Problem.** Two words in the generators and their inverses represent the same free group element exactly when they reduce to the same word.

**How the definition helps.** Each element is one reduced word, so two words give the same element exactly when cancelling reduces them to the same word. This needs the fact that cancelling gives the same result in any order (our own). One must also check that this multiplication is associative.

**Wikipedia:** [Free group](https://en.wikipedia.org/wiki/Free_group). It says: “The free group Fₛ is defined to be the group of all reduced words in S, with concatenation of words (followed by reduction if necessary) as group operation.”

**Sources:** none listed.

### Free-product universal property makes each factor an embedded retract

**Remember:** Mapping one factor by identity and others to 1 yields a retraction proving every free factor embeds injectively.

*True by definition. Confidence: medium.* Rank \#2020. MSC 20E06 (Free products of groups, free products with amalgamation, Higman-Neumann-Neumann extensions, and generalizations). arXiv math.GR. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The free product of groups Gᵢ is a group with a homomorphism from each Gᵢ. Any family of homomorphisms from the Gᵢ into one group H extends to exactly one homomorphism from the free product.

**Problem.** Each factor Gⱼ maps injectively into the free product. There is also a homomorphism back onto Gⱼ whose composite with this map is the identity on Gⱼ.

**How the definition helps.** The definition extends the identity on Gⱼ and the trivial map on the other factors to a homomorphism from the free product onto Gⱼ (our own). Its composite with the map from Gⱼ is the identity, so that map is injective (our own).

**nLab:** [free product of groups](https://ncatlab.org/nlab/show/free+product+of+groups). It says: “is universal with this property”

**Sources:** none listed.

### Finite generation lets Zorn's lemma place proper subgroups in maximal ones

**Remember:** No chain of proper subgroups can contain all finitely many generators at once, so Zorn gives a maximal subgroup.

*Rules out counterexamples.* Rank \#3455. MSC 20E28 (Maximal subgroups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A maximal subgroup M of a group G is a proper subgroup of G such that no proper subgroup K satisfies M &lt; K &lt; G.

**Problem.** In any finitely generated nontrivial group G, every proper subgroup is contained in a maximal subgroup (whereas non-finitely-generated groups such as (ℚ, +) and Prüfer p-groups have no maximal subgroups at all).

**How the definition helps.** If a union of a chain of proper subgroups equaled G = ⟨g₁, …, g<sub>k</sub>⟩, each generator gᵢ would lie in some stage of the chain and hence all k generators would lie in the largest of those finitely many stages, contradicting properness; Zorn's lemma then yields a maximal proper subgroup immediately (our own). Without finite generation, divisible chains escape upward forever (our own).

**Wikipedia:** [Maximal subgroup](https://en.wikipedia.org/wiki/Maximal_subgroup). It says: “In group theory, a maximal subgroup H of a group G is a proper subgroup, such that no proper subgroup K contains H strictly.”

**Sources:**

- Rotman, An Introduction to the Theory of Groups (1995)

### Verbal subgroups are automatically fully invariant and define group varieties

**Remember:** Generating V(G) by all values of group words W makes V(G) closed under every endomorphism and names the laws of a variety.

*True by definition.* Rank \#10417. MSC 20E10 (Quasivarieties and varieties of groups), 20E05. arXiv math.GR. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** Given a set W of words in free variables, the verbal subgroup V<sub>W</sub>(G) of a group G is the subgroup generated by all evaluations w(g₁, …, gₖ) for w ∈ W and gᵢ ∈ G.

**Problem.** Every verbal subgroup is fully characteristic (preserved by all endomorphisms, hence normal), and in any free group the fully characteristic subgroups are precisely the verbal subgroups.

**How the definition helps.** Any endomorphism φ of G commutes with word evaluation, sending w(g₁, …, gₖ) to w(φ(g₁), …, φ(gₖ)) ∈ V<sub>W</sub>(G), so full invariance holds by definition (our own). Quotienting a free group F by a verbal subgroup V<sub>W</sub>(F) produces the relatively free group of the variety defined by the laws W = 1 (our own). Conversely, if N ◁ F is fully characteristic, substituting arbitrary elements into the words of N stays inside N, showing N is verbal (our own).

**Wikipedia:** [Verbal subgroup](https://en.wikipedia.org/wiki/Verbal_subgroup). It says: “In free groups, the verbal subgroups are exactly the fully characteristic subgroups.”

**Sources:**

- H. Neumann, Varieties of Groups, Springer (1967)
- D. J. S. Robinson, A Course in the Theory of Groups, 2nd ed., Springer (1996)

### Solvable groups as stacked abelian extensions stay closed under extensions

**Remember:** Defining solvable groups as the closure of abelian groups under extensions makes extensions solvable at once.

*True by definition.* Rank \#171. MSC 20F16 (Solvable groups, supersolvable groups), 20E22. arXiv math.GR. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** The solvable groups are the smallest class of groups that contains all abelian groups and is closed under extensions. Here G is an extension of Q by N when G has a normal subgroup isomorphic to N with quotient isomorphic to Q.

**Problem.** Let N be a normal subgroup of G. If N and G/N are solvable, then G is solvable.

**How the definition helps.** G is an extension of G/N by N, so closure under extensions gives the claim at once (our own). This class agrees with the usual one, where the derived series reaches the identity (our own). For example, if the series of G/N ends after k steps, the kth derived subgroup of G lies in N, whose own series then finishes (our own).

**nLab:** [solvable group](https://ncatlab.org/nlab/show/solvable+group). It says: “If 1 → G′ → G → G″ → 1 is a group extension and both G′ and G″ are solvable, then G is solvable.”

**Sources:** none listed.

### Nilpotent groups as iterated central extensions preserve central extensions

**Remember:** Building nilpotent groups from 1 by finitely many central extensions makes central extensions stay nilpotent.

*True by definition.* Rank \#232. MSC 20F18 (Nilpotent groups), 20E22. arXiv math.GR. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A group is nilpotent if a finite chain of central extensions builds it from the trivial group. Each step is a surjection onto the previous group whose kernel lies in the centre. The nilpotency class is the least number of such steps.

**Problem.** Let G be a central extension of a nilpotent group Q. Then G is nilpotent, and its nilpotency class is at most one more than that of Q.

**How the definition helps.** G adds one central extension on top of a chain for Q, so G is nilpotent by definition, with at most one more step (our own). This definition agrees with the usual one. A chain of central extensions gives a central series, and the lower central series descends at least as fast as any central series.

**nLab:** [nilpotent group](https://ncatlab.org/nlab/show/nilpotent+group). It says: “If 1 → G′ → G → G″ → 1 is a central extension (so that in particular, G′ is abelian) and G″ is nilpotent, then G is nilpotent.”

**Sources:** none listed.

### Central series measure nilpotency class identically from bottom or top

**Remember:** Requiring \[G, Aᵢ₊₁\] ≤ Aᵢ defines central series, forcing lower and upper central series to have equal length.

*True by definition.* Rank \#1713. MSC 20F14 (Derived series, central series, and generalizations for groups), 20F18. arXiv math.GR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A central series of a group G is a finite normal chain 1 = A₀ ≤ A₁ ≤ ⋯ ≤ A<sub>n</sub> = G in which each successive quotient Aᵢ₊₁/Aᵢ lies in the center of G/Aᵢ; the fastest descending and ascending choices are the lower and upper central series.

**Problem.** A group is nilpotent of class c if and only if it admits a central series of length c, and its lower and upper central series always have the exact same minimal length c.

**How the definition helps.** By induction on length, any central series of length n brackets both the lower central series above and the upper central series below, forcing both canonical series to stop at the same minimal length (our own). Showing that the graded pieces γ<sub>i</sub>(G)/γ<sub>i+1</sub>(G) form a Lie ring takes the Three Subgroups Lemma.

**Wikipedia:** [Central series](https://en.wikipedia.org/wiki/Central_series). It says: “In mathematics, especially in the fields of group theory and Lie theory, a central series is a kind of normal series of subgroups or Lie subalgebras, expressing the idea that the commutator is nearly trivial. For groups, the existence of a central series means it is a nilpotent group; for matrix rings (considered as Lie algebras), it means that in some basis the ring consists entirely of upper triangular matrices with constant diagonal.”

**Sources:**

- D. J. S. Robinson, A Course in the Theory of Groups (1996)

### The upper central series forces normalizers to grow in nilpotent groups

**Remember:** Lifting central layers to G forces every proper subgroup of a nilpotent group strictly into its normalizer.

*Rules out counterexamples.* Rank \#923. MSC 20F18 (Nilpotent groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The upper central series of a group G starts with the identity subgroup. The term after Z consists of the elements g whose commutators ghg⁻¹h⁻¹ lie in Z for every h in G. A group is nilpotent if this series reaches the whole group in finitely many steps.

**Problem.** Every proper subgroup H of a finite nilpotent group is strictly contained in its normalizer. The normalizer consists of the elements whose conjugation preserves H.

**How the definition helps.** Take the first term of the series that is not inside H, and pick g in it but outside H (our own). For h in H, the commutator ghg⁻¹h⁻¹ lies in the previous term, which is inside H, so gHg⁻¹ = H and g normalizes H (our own). Nilpotence is needed: in S₃ the subgroup generated by (12) is its own normalizer (our own).

**Wikipedia:** [Nilpotent group](https://en.wikipedia.org/wiki/Nilpotent_group). It says: “This is called the normalizer property and can be phrased simply as "normalizers grow".”

**Sources:** none listed.

### Mixed commutators \[H, K\] make the Three Subgroups Lemma follow from Hall–Witt

**Remember:** Generating \[H, K\] by commutators lets Hall–Witt deduce \[Z, X, Y\] ⊆ N whenever \[X, Y, Z\] and \[Y, Z, X\] lie in N.

*True by definition.* Rank \#5684. MSC 20F12 (Commutator calculus), 20F14. arXiv math.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For subgroups H and K of a group G, the mixed commutator \[H, K\] is the subgroup generated by all commutators \[h, k\] with h ∈ H and k ∈ K, with iterated commutators written \[H, K, L\] = \[\[H, K\], L\].

**Problem.** Three Subgroups Lemma: if N is a normal subgroup of G with \[X, Y, Z\] ⊆ N and \[Y, Z, X\] ⊆ N, then \[Z, X, Y\] ⊆ N.

**How the definition helps.** Because the Hall–Witt identity relates three conjugate triple commutators whose product is 1, putting two of the triple-commutator subgroups inside a normal subgroup N forces every generator of the third into N immediately (our own). The underlying calculation is verifying the Hall–Witt identity in the free group on three generators.

**Wikipedia:** [Three subgroups lemma](https://en.wikipedia.org/wiki/Three_subgroups_lemma). It says: “If H and K are subgroups of a group G, the commutator of H and K, denoted by \[H, K\], is defined as the subgroup of G generated by commutators between elements in the two subgroups. If L is a third subgroup, the convention that \[H,K,L\] = \[\[H,K\],L\] will be followed. More generally, for a normal subgroup N of G, if \[X,Y,Z\]⊆N and \[Y,Z,X\]⊆N, then \[Z,X,Y\]⊆N.”

**Sources:**

- P. Hall, A contribution to the theory of groups of prime-power order (1934)

### Characteristic subgroups pass normality down, which normal subgroups cannot

**Remember:** Demanding invariance under all automorphisms of H, not just inner ones, makes K char H ◁ G imply K ◁ G.

*Rules out counterexamples.* Rank \#4305. MSC 20F28 (Automorphism groups of groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A subgroup H of G is characteristic if every automorphism of G maps H onto itself. Normality asks this only for the conjugations by elements of G.

**Problem.** If H is characteristic in K and K is normal in G, then H is normal in G. Also, a characteristic subgroup of a characteristic subgroup is characteristic.

**How the definition helps.** Conjugation by g ∈ G maps normal K onto itself, so it restricts to an automorphism of K and maps characteristic H onto itself (our own). The same restriction works for every automorphism of G when K is characteristic (our own). In the dihedral group of order eight, a reflection subgroup is normal in a normal Klein four-subgroup but not in the whole group (our own).

**Wikipedia:** [Characteristic subgroup](https://en.wikipedia.org/wiki/Characteristic_subgroup). It says: “Moreover, while normality is not transitive, it is true that every characteristic subgroup of a normal subgroup is normal.”

**Sources:** none listed.

### Modding out inner automorphisms defines Out(G) and isolates complete groups

**Remember:** Quotienting Aut(G) by Inn(G) defines Out(G), classifying outer actions and characterizing complete groups.

*True by definition.* Rank \#1222. MSC 20F28 (Automorphism groups of groups), 20E22. arXiv math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The outer automorphism group of a group G is the quotient Out(G) = Aut(G)/Inn(G), where Inn(G) ⊴ Aut(G) is the subgroup of conjugation automorphisms; G is complete when both Z(G) and Out(G) are trivial.

**Problem.** Every group extension 1 → N → E → Q → 1 induces a well-defined outer action Q → Out(N), and any complete normal subgroup splits off as a direct factor.

**How the definition helps.** Because different coset lifts in E differ by elements of N, their conjugations on N differ only by Inn(N), making the induced homomorphism into Out(N) independent of choices by definition (our own). Classifying all extensions with a fixed outer action then requires Eilenberg–MacLane cohomology in H² and H³.

**Wikipedia:** [Outer automorphism group](https://en.wikipedia.org/wiki/Outer_automorphism_group). It says: “In mathematics, the outer automorphism group of a group, G, is the quotient, Aut(G) / Inn(G), where Aut(G) is the automorphism group of G and Inn(G) is the subgroup consisting of inner automorphisms. The outer automorphism group is usually denoted Out(G). If Out(G) is trivial and G has a trivial center, then G is said to be complete.”

**Sources:**

- J. J. Rotman, An Introduction to the Theory of Groups (1995)

### Unitriangular Heisenberg matrices model the free 2-step nilpotent group

**Remember:** Realizing H(R) as 3×3 unitriangular matrices makes central commutators \[x, y\] = z and class-2 nilpotence immediate.

*Makes the theorem clean to state or prove.* Rank \#608. MSC 20F18 (Nilpotent groups), 22E25. arXiv math.GR, math.RT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Heisenberg group H(R) over a commutative ring R is the group of 3×3 upper unitriangular matrices with entries a, b, c ∈ R above the diagonal under matrix multiplication.

**Problem.** The discrete Heisenberg group H(ℤ) is the free 2-step nilpotent group on two generators, and H(ℝ)/H(ℤ) is the prototype compact non-toral nilmanifold.

**How the definition helps.** Matrix multiplication directly yields the central commutator relation \[a, b\] = c with \[a, c\] = \[b, c\] = 1, displaying class-2 nilpotence and quartic growth immediately (our own). Its continuous representation theory requires the Stone–von Neumann uniqueness theorem.

**Wikipedia:** [Heisenberg group](https://en.wikipedia.org/wiki/Heisenberg_group). It says: “In mathematics, the Heisenberg group H, named after Werner Heisenberg, is the group of 3×3 upper triangular matrices of the form (1 a c; 0 1 b; 0 0 1) under the operation of matrix multiplication. Elements a, b and c can be taken from any commutative ring with identity, often taken to be the ring of real numbers (resulting in the "continuous Heisenberg group") or the ring of integers (resulting in the "discrete Heisenberg group").”

**Sources:**

- R. Howe, On the role of the Heisenberg group in harmonic analysis (1980)

### Presented-group universal property makes Tietze changes trivial

**Remember:** Defining ⟨S \| R⟩ by maps sending R to 1 lets Tietze moves add redundant generators with zero change.

*True by definition. Confidence: medium.* Rank \#4343. MSC 20F05 (Generators, relations, and presentations of groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The group with generators S and relators R is characterised by its maps out. For every group H, its homomorphisms to H match the assignments S → H under which every word in R evaluates to the identity.

**Problem.** Adding a generator y with the relation y = w for a word w in the old generators gives an isomorphic presented group.

**How the definition helps.** Under the new relation y = w, each valid assignment of the old generators allows exactly one image for y, the image of w (our own). So for every target group the two presentations have the same maps out (our own). By the Yoneda lemma, a group is determined by its maps out, so the two groups are isomorphic (our own).

**Wikipedia:** [Tietze transformations](https://en.wikipedia.org/wiki/Tietze_transformations). It says: “Given a presentation it is possible to add a new generator that is expressed as a word in the original generators.”

**Sources:**

- [Heinrich Tietze, Über die topologischen Invarianten mehrdimensionaler Mannigfaltigkeiten (1908).](https://doi.org/10.1007/bf01736688)

### Separating mirrors equal word length in every finite reflection group

**Remember:** Cutting space into chambers by reflection mirrors makes word length count the mirrors between C and gC.

*Makes the theorem clean to state or prove.* Rank \#2453. MSC 20F55 (Reflection and Coxeter groups (group-theoretic aspects)). arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a finite real reflection group, a mirror is the fixed hyperplane of a reflection in the group. A chamber is one of the open regions cut out by all the mirrors. Fix a chamber C and generate the group by the reflections in the walls of C.

**Problem.** The fewest generators needed to express an element g equals the number of mirrors separating C from its image gC.

**How the definition helps.** A word in these generators is a walk from C through neighbouring chambers, crossing one mirror per letter (our own). A word for g walks from C to gC, so it crosses every mirror that separates them at least once (our own). A suitable straight segment from C to gC crosses exactly the separating mirrors, once each, and avoids their intersections (our own). The group acts freely and transitively on chambers, so this walk spells a word for g (our own).

**Wikipedia:** [Reflection group](https://en.wikipedia.org/wiki/Reflection_group). It says: “The reflections in the faces of a fixed fundamental "chamber" are generators”

**Sources:** none listed.

### Prime-index normal chains make supersolvable maximal subgroups prime-index

**Remember:** A normal chain with cyclic factors forces every maximal subgroup of a finite supersolvable group prime-index.

*Rules out counterexamples.* Rank \#5644. MSC 20F16 (Solvable groups, supersolvable groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A finite group G is supersolvable if it has a chain of normal subgroups from 1 to G whose successive quotients have prime order.

**Problem.** Every maximal proper subgroup of a finite supersolvable group has prime index.

**How the definition helps.** The first nontrivial subgroup N of the chain is normal of prime order (our own). A maximal subgroup H either contains N, or meets N trivially with NH the whole group (our own). In the first case use induction in the quotient by N, and in the second the index of H is the prime \|N\| (our own). Supersolvability is needed: the solvable group A₄ has a maximal subgroup of index four (our own).

**Wikipedia:** [Supersolvable group](https://en.wikipedia.org/wiki/Supersolvable_group). It says: “Every maximal subgroup in a supersolvable group has prime index.”

**Sources:** none listed.

### Preserving Minkowski metric defines the Lorentz group of relativistic physics

**Remember:** Linear maps preserving t² − x² − y² − z² define O(1, 3), making relativistic invariance and its SL₂(ℂ) cover direct.

*True by definition.* Rank \#605. MSC 20G45 (Applications of linear algebraic groups to the sciences), 20G20. arXiv math-ph, math.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Lorentz group O(1, 3) is the real linear algebraic group of 4×4 matrices preserving the Minkowski spacetime quadratic form c²t² − x² − y² − z².

**Problem.** The Lorentz group splits into four connected components, its identity component SO⁺(1, 3) is doubly covered by SL₂(ℂ), and its finite-dimensional representations classify all relativistic fields (scalars, spinors, vectors, tensors).

**How the definition helps.** Encoding Minkowski spacetime as 2×2 Hermitian matrices X with det(X) = c²t² − x² − y² − z² makes X ↦ AXA\* an immediate surjective homomorphism SL₂(ℂ) → SO⁺(1, 3) with kernel {±I} (our own). Classifying all infinite-dimensional unitary representations of the full Poincaré group is Wigner's analysis.

**Wikipedia:** [Lorentz group](https://en.wikipedia.org/wiki/Lorentz_group). It says: “In physics and mathematics, the Lorentz group is the group of all Lorentz transformations of Minkowski spacetime, the classical and quantum setting for all (non-gravitational) physical phenomena. The Lorentz group expresses the fundamental symmetry of space and time of all known fundamental laws of nature.”

**Sources:**

- H. Weyl, The Classical Groups (1939)

### Modding SL₂(ℤ) by ±I presents the modular group as C₂ \* C₃ on ℍ

**Remember:** Identifying ±A in SL₂(ℤ) gives PSL₂(ℤ) a faithful Möbius action whose keyhole domain proves PSL₂(ℤ) ≅ C₂ \* C₃.

*True by definition.* Rank \#371. MSC 20H05 (Unimodular groups, congruence subgroups (group-theoretic aspects)), 11F06. arXiv math.NT, math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The modular group PSL₂(ℤ) = SL₂(ℤ)/{±I} is the group of 2×2 integer matrices of determinant 1 modulo sign, acting faithfully on the upper half-plane ℍ by Möbius transformations z ↦ (az + b)/(cz + d).

**Problem.** The modular group is generated by S(z) = −1/z and T(z) = z + 1 and is isomorphic to the free product C₂ \* C₃ (generated by S and ST).

**How the definition helps.** Quotienting out −I makes the action on ℍ faithful, and chasing any z ∈ ℍ into the standard domain {\|z\| ≥ 1, \|Re z\| ≤ ½} via T and S proves generation and ping-pong freeness directly (our own). Classifying finite-index non-congruence subgroups of PSL₂(ℤ) is vastly harder because C₂ \* C₃ has huge free subgroups.

**Wikipedia:** [Modular group](https://en.wikipedia.org/wiki/Modular_group). It says: “In mathematics, the modular group is the projective special linear group PSL(2, ℤ) of 2×2 matrices with integer coefficients and determinant 1, such that the matrices A and −A are identified. The modular group acts on the upper-half of the complex plane by linear fractional transformations.”

**Sources:**

- J.-P. Serre, A Course in Arithmetic (1973)

### Triangle reflection groups split geometry into S², ℝ², and ℍ² by angle sum

**Remember:** Reflecting a (π/p, π/q, π/r) triangle tiles S², ℝ², or ℍ² according as 1/p + 1/q + 1/r exceeds, equals, or is &lt; 1.

*True by definition.* Rank \#1809. MSC 20H10 (Fuchsian groups and their generalizations (group-theoretic aspects)), 20F55. arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A triangle group Δ(p, q, r) is the group generated by reflections across the three sides of a geodesic triangle with angles π/p, π/q, π/r on the sphere, Euclidean plane, or hyperbolic plane.

**Problem.** Every triangle group tiles its ambient geometry by congruent Möbius triangles, is finite precisely when 1/p + 1/q + 1/r &gt; 1 (yielding the Platonic groups), and its orientation-preserving (2, 3, 7) subgroup achieves Hurwitz's maximal 84(g − 1) surface automorphism bound.

**How the definition helps.** Because angle π/p forces 2p triangle copies to meet cleanly around each vertex, the Gauss–Bonnet area π(1 − 1/p − 1/q − 1/r) immediately determines finiteness, geometry, and Hurwitz's minimal area π/42 (our own). Verifying the reflection presentation uses Poincaré's polygon theorem.

**Wikipedia:** [Triangle group](https://en.wikipedia.org/wiki/Triangle_group). It says: “In mathematics, a triangle group is a group that can be realized geometrically by sequences of reflections across the sides of a triangle. Each triangle group is the symmetry group of a tiling of the Euclidean plane, the sphere, or the hyperbolic plane by congruent triangles called Möbius triangles, each one a fundamental domain for the action.”

**Sources:**

- W. Magnus, Noneuclidean Tesselations and Their Groups (1974)

### Pole-orbit counting restricts finite 3D rotation groups to five families

**Remember:** Orbit-stabilizer on fixed unit poles of G ⊂ SO(3) restricts stabilizer tuples to five Platonic/cyclic cases.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#5052. MSC 20H15 (Other geometric groups, including crystallographic groups). arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let G be a finite group of rotations about the origin in three-space. A pole of G is a unit vector fixed by a nonidentity element of G. The stabilizer of a pole is the subgroup of elements that fix it.

**Problem.** For nontrivial G, take one pole from each orbit and list the stabilizer sizes in increasing order. The possibilities are (n,n), (2,2,n), (2,3,3), (2,3,4) and (2,3,5), with n ≥ 2.

**How the definition helps.** Each nonidentity rotation fixes exactly two poles, and a pole with stabilizer of size m has an orbit of \|G\|/m poles (our own). Counting pairs of a rotation and a pole it fixes in two ways gives 2(\|G\| − 1) = ∑ (\|G\|/m)(m − 1), summed over orbits (our own). Dividing by \|G\| gives a sum of terms 1 − 1/m equal to 2 − 2/\|G\|, which lies in \[1, 2) (our own). Each term lies in \[1/2, 1), so there are two or three orbits, and checking the cases gives the lists (our own).

**Paper or page:** [H113: Action](https://venhance.github.io/napkin/Napkin.pdf). It says: “There is a natural bijection between 𝒪 and left cosets.”

**Sources:** none listed.

### The shortest period reduces all frieze symmetry groups to seven types

**Remember:** Modding out a frieze group's shortest shift cuts its point group to four sign choices and seven types.

*Makes the theorem clean to state or prove.* Rank \#7128. MSC 20H15 (Other geometric groups, including crystallographic groups). arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A frieze group is a group of plane isometries that preserves a horizontal line, with translations the integer multiples of one period. Its point group is the set of linear parts of its symmetries. It is a subgroup of the four maps that reverse x, y, both or neither.

**Problem.** There are exactly seven frieze group types up to a change of scale and Euclidean coordinates.

**How the definition helps.** A symmetry that reverses only y squares to a translation, so its horizontal shift is 0 or half a period, modulo whole periods (our own). So each point group gives one type per possible glide offset, which makes seven types (our own). The trivial, x-reversing and half-turn point groups have one type each, and the two containing the map that reverses only y have two each (our own). Moving the origin removes other offsets, and examples realize all seven (our own).

**Wikipedia:** [Frieze group](https://en.wikipedia.org/wiki/Frieze_group). It says: “There are seven frieze groups, listed in the summary table.”

**Sources:**

- [John H. Conway and Daniel H. Huson, The Orbifold Notation for Two-Dimensional Groups, 2002, Table IV](https://doi.org/10.1023/A:1015851621002)

### Character groups Hom(A, ℂ<sup>×</sup>) dualize finite abelian groups via convolution

**Remember:** Pointwise multiplication on Hom(A, ℂ<sup>×</sup>) gives a dual group Â ≅ A whose orthogonal characters diagonalize convolution.

*True by definition.* Rank \#481. MSC 20K01 (Finite abelian groups), 43A25. arXiv math.GR, math.NT. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The character group (dual group) Â of a finite abelian group A is the group Hom(A, ℂ<sup>×</sup>) of homomorphisms from A into the nonzero complex numbers under pointwise multiplication.

**Problem.** For every finite abelian group A, Â is non-canonically isomorphic to A, the evaluation map A → Â̂ is a canonical isomorphism, and character orthogonality yields the finite Fourier transform.

**How the definition helps.** Splitting A into cyclic factors immediately gives Â ≅ A of the same size, while injectivity of evaluation A → Â̂ forces a canonical double-duality isomorphism by cardinality (our own). Applying character sums to primes in arithmetic progressions is Dirichlet's theorem.

**Wikipedia:** [Character group](https://en.wikipedia.org/wiki/Character_group). It says: “In mathematics, a character group is the group of representations of an abelian group by complex-valued functions. These functions can be thought of as one-dimensional matrix representations and so are special cases of the group characters that arise in the related context of character theory.”

**Sources:**

- J.-P. Serre, A Course in Arithmetic (1973)

### Integral bases define free abelian groups whose every subgroup stays free

**Remember:** Requiring a basis of unique finite ℤ-combinations makes free abelian groups projective and keeps every subgroup free.

*True by definition.* Rank \#280. MSC 20K20 (Torsion-free groups, infinite rank), 20K01. arXiv math.GR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A free abelian group is an abelian group possessing an integral basis B, so every element is a unique finite ℤ-linear combination of elements of B (equivalently, a direct sum ℤ<sup>(B)</sup> satisfying the free universal property).

**Problem.** Every subgroup of a free abelian group is free abelian of at most the same rank (Dedekind–Noether–Kaplansky), and every surjection onto a free abelian group splits.

**How the definition helps.** The universal property lifts maps on basis elements immediately, splitting any surjection onto a free abelian group (our own). Proving that arbitrary-rank subgroups of free abelian groups stay free requires transfinite induction over well-ordered basis coordinates.

**Wikipedia:** [Free abelian group](https://en.wikipedia.org/wiki/Free_abelian_group). It says: “In mathematics, a free abelian group is an abelian group with a basis. A basis, also called an integral basis, is a subset such that every element of the group can be uniquely expressed as an integer combination of finitely many basis elements.”

**Sources:**

- S. Lang, Algebra (2002)

### Tensoring with ℚ makes torsion-free rank an additive vector-space dimension

**Remember:** Defining rank(A) = dim\_ℚ(ℚ ⊗\_ℤ A) turns torsion-free rank into vector dimension, additive on short exact sequences.

*True by definition.* Rank \#2534. MSC 20K15 (Torsion-free groups, finite rank), 20K20. arXiv math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The torsion-free rank (or Prüfer rank) of an abelian group A is the dimension dim\_ℚ(ℚ ⊗\_ℤ A) of its rationalization, equivalently the cardinality of a maximal ℤ-linearly independent subset of A.

**Problem.** Because ℚ is flat over ℤ, torsion-free rank is strictly additive on every short exact sequence 0 → A → B → C → 0, and every torsion-free group of rank r embeds into ℚ<sup>r</sup>.

**How the definition helps.** Exactness of ℚ ⊗\_ℤ − turns any short exact sequence of abelian groups into a short exact sequence of ℚ-vector spaces, where additivity of dimension is elementary linear algebra (our own). In contrast, classifying isomorphism classes inside ℚ<sup>r</sup> for r ≥ 2 is already wild.

**Wikipedia:** [Rank of an abelian group](https://en.wikipedia.org/wiki/Rank_of_an_abelian_group). It says: “The rank, Prüfer rank, or torsion-free rank of an abelian group A is the cardinality of a maximal linearly independent subset. The rank of A determines the size of the largest free abelian group contained in A. If A is torsion-free then it embeds into a vector space over the rational numbers of dimension rank A.”

**Sources:**

- L. Fuchs, Infinite Abelian Groups (1970)

### Finite-support direct sums give the coproduct in Ab, distinct from products

**Remember:** Requiring finite support makes ⊕ A<sub>i</sub> the coproduct in Ab, agreeing with ∏ A<sub>i</sub> finitely and diverging infinitely.

*True by definition.* Rank \#416. MSC 20K25 (Direct sums, direct products, etc. for abelian groups). arXiv math.GR, math.CT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The direct sum ⊕<sub>i ∈ I</sub> A<sub>i</sub> of a family of abelian groups is the subgroup of the direct product ∏<sub>i ∈ I</sub> A<sub>i</sub> consisting of tuples (a<sub>i</sub>) with a<sub>i</sub> = 0 for all but finitely many indices i.

**Problem.** In the category of abelian groups, ⊕ A<sub>i</sub> is the categorical coproduct (maps out factor uniquely through components) while ∏ A<sub>i</sub> is the product (maps in factor uniquely); they coincide iff I is finite.

**How the definition helps.** Finite support makes summing images ∑ f<sub>i</sub>(a<sub>i</sub>) well-defined in any target abelian group, verifying the coproduct universal property immediately (our own). The resulting asymmetry between ⊕ and ∏ drives infinite-rank phenomena like the Baer–Specker group ℤ<sup>ℕ</sup>.

**Wikipedia:** [Direct sum](https://en.wikipedia.org/wiki/Direct_sum). It says: “In mathematics, more specifically in algebra, the direct sum of a collection of abelian groups is an abelian group constructed by combining the given groups. The direct sum of two abelian groups A and B is another abelian group A ⊕ B consisting of the ordered pairs (a, b) where a ∈ A and b ∈ B.”

**Sources:**

- D. S. Dummit and R. M. Foote, Abstract Algebra (2004)

### Pointwise addition turns End(A) into a ring governing direct summands

**Remember:** Adding endomorphisms pointwise turns End(A) into a ring whose idempotents classify all direct summands of A.

*True by definition.* Rank \#785. MSC 20K30 (Automorphisms, homomorphisms, endomorphisms, etc. for abelian groups), 16S50. arXiv math.GR, math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The endomorphism ring End(A) of an abelian group A is the set of all group homomorphisms A → A equipped with pointwise addition (f + g)(x) = f(x) + g(x) and composition as multiplication.

**Problem.** Direct-sum decompositions A = B ⊕ C correspond bijectively to idempotents e² = e in End(A), and Corner's theorem realizes every countable reduced torsion-free ring as End(A) for some torsion-free A.

**How the definition helps.** Commutativity of A guarantees that the pointwise sum of two homomorphisms is again a homomorphism, making projections onto summands exact ring idempotents e with 1 − e complementary (our own). Corner's realization of pathological rings as End(A) produces Jónsson's failures of unique direct-sum decomposition.

**Wikipedia:** [Endomorphism ring](https://en.wikipedia.org/wiki/Endomorphism_ring). It says: “In mathematics, the endomorphisms of an abelian group X form a ring. This ring is called the endomorphism ring of X, denoted by End(X); the set of all homomorphisms of X into itself. Addition of endomorphisms arises naturally in a pointwise manner and multiplication via endomorphism composition.”

**Sources:**

- A. L. S. Corner, Every countable reduced torsion-free ring is an endomorphism ring (1963)

### Prime-power torsion splits every finite abelian group by prime

**Remember:** Collecting elements killed by powers of p defines the p-primary part, splitting finite abelian groups prime by prime.

*Makes the theorem clean to state or prove.* Rank \#2723. MSC 20K01 (Finite abelian groups), 20K10. arXiv math.GR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a prime p, the p-primary part of an abelian group is the set of elements killed by some power of p.

**Problem.** A finite abelian group is the direct sum of its p-primary parts, over the primes p dividing its order. That is, each element is uniquely a sum of one element from each such part.

**How the definition helps.** Write the group order as n = pᵉ·mₚ with p not dividing mₚ. Each multiple mₚ·x lies in the p-primary part, since pᵉ kills it (our own). The cofactors mₚ have greatest common divisor 1, so Bézout splits each x into such multiples, one per part (our own). Multiplication by mₚ kills the other parts and is invertible on the p-primary part, which gives uniqueness (our own).

**Wikipedia:** [Torsion subgroup](https://en.wikipedia.org/wiki/Torsion_subgroup). It says: “the direct sum of its p-power torsion subgroups over all prime numbers p:”

**Sources:** none listed.

### The splitting lemma equates mixed-group torsion splitting with a section

**Remember:** In Ab, a section or retraction equally splits 0 → t(A) → A → A/t(A) → 0, testing whether a mixed group splits.

*True by definition.* Rank \#1522. MSC 20K21 (Mixed groups), 18G05. arXiv math.GR, math.CT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A short exact sequence 0 → A → B → C → 0 of abelian groups is split if the injection has a left inverse (retraction), equivalently the surjection has a right inverse (section), equivalently B ≅ A ⊕ C; a mixed group splits if 0 → t(G) → G → G/t(G) → 0 splits.

**Problem.** Splitting lemma: left-split, right-split, and direct-sum decomposition are equivalent in Ab, so every mixed group with finitely generated, bounded, or divisible torsion splits, whereas ∏<sub>p</sub> ℤ/pℤ does not.

**How the definition helps.** Commutativity turns any section s: C → B into an internal direct sum B = A ⊕ s(C) via the projection b − s(r(b)) ∈ A (our own). Determining exactly when a general mixed group splits (Baer–Fomin–Griffith conditions) depends on Ext¹(A/t(A), t(A)).

**Wikipedia:** [Splitting lemma](https://en.wikipedia.org/wiki/Splitting_lemma). It says: “In mathematics, and more specifically in homological algebra, the splitting lemma states that in any abelian category, the following statements are equivalent for a short exact sequence 0 → A → B → C → 0. Where the sequence splits, it allows one to refine the first isomorphism theorem to B = q(A) ⊕ u(C) ≅ A ⊕ C.”

**Sources:**

- S. Mac Lane, Homology (1963)

### Pointwise Hom(A, B) equips Ab with left-exact covariant and contravariant functors

**Remember:** Pointwise addition makes Hom(A, −) and Hom(−, B) left-exact additive functors testing projectivity and injectivity.

*True by definition.* Rank \#1456. MSC 20K30 (Automorphisms, homomorphisms, endomorphisms, etc. for abelian groups), 18A25. arXiv math.CT, math.GR. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** For abelian groups A and B, Hom(A, B) is itself an abelian group under pointwise addition, defining covariant Hom(A, −) and contravariant Hom(−, B) additive functors on Ab.

**Problem.** Both Hom(A, −) and Hom(−, B) are always left exact, and exactness on the right characterizes projective (free) and injective (divisible) abelian groups respectively.

**How the definition helps.** Testing exactness of 0 → Hom(C, X) → Hom(B, X) → Hom(A, X) is just chasing kernels and universal properties of quotients by definition (our own). Measuring the exact failure of right exactness gives the derived functor Ext¹\_ℤ.

**Wikipedia:** [Hom functor](https://en.wikipedia.org/wiki/Hom_functor). It says: “In mathematics, specifically in category theory, hom-sets (i.e. sets of morphisms between objects) give rise to important functors to the category of sets. These functors are called hom-functors and have numerous applications in category theory and other branches of mathematics.”

**Sources:**

- C. A. Weibel, An Introduction to Homological Algebra (1994)

### Divisibility chains make abelian invariant factors unique

**Remember:** Ordering cyclic summands ℤ/d₁ ⊕ ⋯ ⊕ ℤ/dₖ with dᵢ \| dᵢ₊₁ pins down each invariant factor uniquely.

*Rules out counterexamples.* Rank \#3103. MSC 20K01 (Finite abelian groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The invariant-factor form writes a finite abelian group as ℤ/d₁ ⊕ … ⊕ ℤ/dₖ, with every dᵢ &gt; 1 and each dᵢ dividing dᵢ₊₁.

**Problem.** Every finite abelian group has only one invariant-factor form: the orders d₁, …, dₖ are unique.

**How the definition helps.** Divisibility puts the largest power of each prime into dₖ, the next largest into dₖ₋₁, and so on (our own). So the dᵢ are a fixed regrouping of the prime-power factors, which are unique, and the Chinese remainder theorem does the regrouping (our own). Without divisibility, ℤ/6 is also ℤ/2 ⊕ ℤ/3, and with dᵢ = 1 allowed, trivial factors could appear anywhere (our own).

**Wikipedia:** [Finitely generated abelian group](https://en.wikipedia.org/wiki/Finitely_generated_abelian_group). It says: “are uniquely determined by G (here with a unique order).”

**Sources:** none listed.

### Divisible abelian groups are injective and split off as direct summands

**Remember:** Requiring nD = D for all n ≥ 1 makes divisible abelian groups exactly the injective ℤ-modules, so every copy splits off.

*True by definition.* Rank \#4562. MSC 20K20 (Torsion-free groups, infinite rank), 20K40. arXiv math.GR, math.RA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An abelian group D is divisible if for every integer n ≥ 1 and every d ∈ D there exists y ∈ D with ny = d, equivalently nD = D for every n ≥ 1.

**Problem.** An abelian group is divisible if and only if it is an injective ℤ-module, so every divisible subgroup of an abelian group is a direct summand.

**How the definition helps.** By Baer's criterion, extending homomorphisms from ideals nℤ ⊂ ℤ into D asks precisely to solve ny = d, which is divisibility (our own). Hence the identity map D → D extends from D to any ambient abelian group A containing D, yielding a retraction that splits A = D ⊕ K (our own). The remaining work is Baer's Zorn-lemma step showing that extending from ideals suffices for all subgroups (our own).

**Wikipedia:** [Divisible group](https://en.wikipedia.org/wiki/Divisible_group). It says: “If a divisible group is a subgroup of an abelian group then it is a direct summand of that abelian group.”

**Sources:**

- R. Baer, Abelian groups that are direct summands of every containing abelian group, Bull. Amer. Math. Soc. 46 (1940), 800–806
- L. Fuchs, Infinite Abelian Groups, Vol. I, Academic Press (1970)

### Reduced abelian groups split every abelian group as Divisible ⊕ Reduced

**Remember:** Forbidding nonzero divisible subgroups defines reduced groups and splits every abelian group canonically as D(A) ⊕ R.

*True by definition.* Rank \#5878. MSC 20K21 (Mixed groups), 20K25. arXiv math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** An abelian group is reduced if it contains no nonzero divisible subgroup; the sum D(A) of all divisible subgroups of an abelian group A is its unique largest divisible subgroup.

**Problem.** Every abelian group A decomposes as A = D(A) ⊕ R where D(A) is a direct sum of copies of ℚ and Prüfer groups ℤ(p<sup>∞</sup>) and R ≅ A/D(A) is reduced.

**How the definition helps.** Because the sum of divisible subgroups stays divisible and every divisible subgroup is injective, D(A) splits off as a direct summand immediately, leaving a quotient with no nonzero divisible subgroups (our own). Classifying the remaining reduced mixed groups is the main frontier of abelian group theory.

**Wikipedia:** [Divisible group](https://en.wikipedia.org/wiki/Divisible_group). It says: “In mathematics, specifically in the field of group theory, a divisible group is an abelian group in which every element can, in some sense, be divided by positive integers, or more accurately, every element is an nth multiple for each positive integer n. Divisible groups are important in understanding the structure of abelian groups, especially because they are the injective abelian groups.”

**Sources:**

- I. Kaplansky, Infinite Abelian Groups (1954)

### Units modulo n realize the full automorphism group of ℤ/nℤ

**Remember:** Every endomorphism of ℤ/nℤ is residue multiplication, so Aut(ℤ/nℤ) equals the multiplicative unit group (ℤ/nℤ)<sup>×</sup>.

*True by definition.* Rank \#2011. MSC 20K30 (Automorphisms, homomorphisms, endomorphisms, etc. for abelian groups), 20A05. arXiv math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A unit modulo n is a residue in ℤ/nℤ that has a multiplicative inverse. The units form a group under multiplication. An automorphism of a group is an invertible homomorphism from the group to itself.

**Problem.** The automorphism group of a cyclic group of order n is isomorphic to the multiplicative group of units modulo n.

**How the definition helps.** In the cyclic group ℤ/nℤ, every homomorphism to itself is multiplication by its value a at 1, and composition multiplies these values (our own). So these homomorphisms form the multiplicative monoid of ℤ/nℤ, whose invertible elements are the units (our own).

**Wikipedia:** [Cyclic group](https://en.wikipedia.org/wiki/Cyclic_group). It says: “This is the multiplicative group of units of the ring Z/nZ”

**Paper or page:** [Order of Automorphism Group of Cyclic Group](https://proofwiki.org/wiki/Order_of_Automorphism_Group_of_Cyclic_Group). It says: “order(Aut Cₙ) = ϕ(n)”

**Sources:** none listed.

### Successive p-power quotients p<sup>k−1</sup>A/p<sup>kA</sup> count cyclic factors uniquely

**Remember:** Dimensions of p<sup>k−1</sup>A/p<sup>kA</sup> recover the exact count of cyclic summands of order ≥ p<sup>k</sup> in a finite p-group.

*True by definition.* Rank \#4458. MSC 20K01 (Finite abelian groups), 20K10. arXiv math.GR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let A be a finite abelian p-group, and write pʲA for the set of all pʲx with x in A. For k ≥ 1, the kth successive quotient of A is pᵏ⁻¹A/pᵏA.

**Problem.** The sizes of the successive quotients of A determine the number of nontrivial cyclic factors of each order in a cyclic decomposition of A.

**How the definition helps.** A cyclic factor of order pᵉ adds a factor p to the sizes of the first e successive quotients only (our own). So if the kth successive quotient has size pᵈ, exactly d cyclic factors have order at least pᵏ (our own). The count for k minus the count for k + 1 is the number of factors of order exactly pᵏ. The structure theorem supplies the decomposition into cyclic factors.

**Wikipedia:** [Finitely generated abelian group](https://en.wikipedia.org/wiki/Finitely_generated_abelian_group). It says: “A primary cyclic group is one whose order is a power of a prime.”

**Paper or page:** [Theorem 2.4. (Fundamental theorem of finitely generated abelian groups)](https://venhance.github.io/napkin/Napkin.pdf). It says: “This decomposition is unique up to permutation”

**Sources:** none listed.

### Quotienting by the torsion subgroup leaves a torsion-free abelian group

**Remember:** Collecting all finite-order elements into T(A) makes the quotient A/T(A) completely torsion-free.

*Rules out counterexamples.* Rank \#3680. MSC 20K10 (Torsion groups, primary groups and generalized primary groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In an abelian group A, the torsion subgroup T is the set of elements of finite order. An element x has finite order if mx = 0 for some m ≥ 1. A group is torsion-free if 0 is its only element of finite order.

**Problem.** For every abelian group A, the quotient A/T is torsion-free.

**How the definition helps.** If m(x + T) = 0 in A/T, then mx has finite order, so x has finite order and lies in T (our own). Commutativity is what makes T a subgroup (our own). Among isometries of a line, two reflections have finite order, but their product is a translation of infinite order (our own).

**nLab:** [torsion subgroup](https://ncatlab.org/nlab/show/torsion+subgroup). It says: “is the subgroup of all those elements g ∈ G, which have finite order,”

**Sources:** none listed.

### Prüfer p-groups and ℚ are the atomic summands of every divisible group

**Remember:** All p-power roots of unity form ℤ(p<sup>∞</sup>), the indecomposable divisible p-groups classifying all divisible groups.

*True by definition.* Rank \#7106. MSC 20K10 (Torsion groups, primary groups and generalized primary groups), 20K25. arXiv math.GR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a prime p, the Prüfer p-group ℤ(p<sup>∞</sup>) is the p-primary part of ℚ/ℤ, equivalently the group of all p<sup>n-th</sup> complex roots of unity under multiplication as n ranges over ℕ.

**Problem.** Every divisible abelian group is isomorphic to a direct sum of copies of ℚ and copies of Prüfer groups ℤ(p<sup>∞</sup>) for primes p, with cardinalities uniquely determined.

**How the definition helps.** The torsion subgroup of a divisible group is divisible and hence splits off, leaving a torsion-free divisible quotient that is a ℚ-vector space, so a direct sum of copies of ℚ (our own). Each p-primary torsion part is generated by its socle of order-p elements, and divisibility lifts each basis element along a chain of p-th roots to an embedded copy of ℤ(p<sup>∞</sup>) (our own). Because every proper subgroup of ℤ(p<sup>∞</sup>) is finite cyclic, these summands are indecomposable and their multiplicities are read from dimensions over ℚ and 𝔽<sub>p</sub> (our own).

**Wikipedia:** [Prüfer group](https://en.wikipedia.org/wiki/Pr%C3%BCfer_group). It says: “More precisely: an abelian group is divisible if and only if it is the direct sum of a (possibly infinite) number of copies of ℚ and (possibly infinite) numbers of copies of ℤ(p∞) for every prime p.”

**Sources:**

- H. Prüfer, Untersuchungen über die Zerlegbarkeit der abzählbaren primären Abelschen Gruppen, Math. Z. 17 (1923), 35–61
- L. Fuchs, Infinite Abelian Groups, Vol. I, Academic Press (1970)

### Free monoids of strings make every monoid a quotient of A\*

**Remember:** Finite strings A\* under concatenation with empty word ε are free, so any map A → M extends uniquely to a homomorphism.

*True by definition.* Rank \#2172. MSC 20M05 (Free semigroups, generators and relations, word problems). arXiv math.GR, cs.FL. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The free monoid A\* on a set A consists of all finite strings over A under concatenation, with the empty string ε as identity; deleting ε gives the free semigroup A+.

**Problem.** Every function f: A → M into a monoid M extends uniquely to a monoid homomorphism A\* → M, and consequently every monoid is isomorphic to a quotient of some free monoid.

**How the definition helps.** Because every string factors uniquely into letters with no extra relations, sending a<sub>1</sub>⋯a<sub>k</sub> to f(a<sub>1</sub>)⋯f(a<sub>k</sub>) and ε to 1<sub>M</sub> is forced and automatically respects concatenation (our own). Taking A = M and f = id<sub>M</sub> exhibits any monoid M as a surjective homomorphic image of M\* (our own).

**Wikipedia:** [Free monoid](https://en.wikipedia.org/wiki/Free_monoid). It says: “As the name implies, free monoids and semigroups are those objects which satisfy the usual universal property defining free objects, in the respective categories of monoids and semigroups. It follows that every monoid (or semigroup) arises as a homomorphic image of a free monoid (or semigroup).”

**Sources:**

- J. M. Howie, Fundamentals of Semigroup Theory, Oxford University Press (1995)

### Monoid rings unify polynomial rings and group rings under one universal property

**Remember:** Formal R-linear sums over a monoid M with convolution product are left adjoint to taking multiplicative monoids of rings.

*True by definition.* Rank \#1881. MSC 20M25 (Semigroup rings, multiplicative semigroups of rings), 16S36. arXiv math.RA, math.AC. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** For a ring R and a monoid M, the monoid ring R\[M\] is the free R-module on basis M with multiplication extended bilinearly from M (convolution of finitely supported functions M → R).

**Problem.** Every pair of a ring map R → S and a monoid map M → (S, ·) with commuting images extends uniquely to a ring homomorphism R\[M\] → S, unifying polynomial rings R\[ℕⁿ\], Laurent polynomials R\[ℤⁿ\], and group rings R\[G\].

**How the definition helps.** Linearity forces ∑ r<sub>m</sub> m to map to ∑ α(r<sub>m</sub>) β(m), which is a ring homomorphism automatically by bilinearity and convolution (our own). Thus the functor M ↦ R\[M\] is left adjoint to the multiplicative-monoid functor on R-algebras, turning monoid presentations into algebra presentations for free (our own).

**Wikipedia:** [Monoid ring](https://en.wikipedia.org/wiki/Monoid_ring). It says: “The universal property of the monoid ring states that given a ring S, a ring homomorphism α': R → S, and a monoid homomorphism β': G → S to the multiplicative monoid of S... The monoid Nn (with the addition) gives the polynomial ring with n variables: R\[Nn\] =: R\[X1, ..., Xn\].”

**Sources:**

- R. Gilmer, Commutative Semigroup Rings, University of Chicago Press (1984)

### Dropping additive inverses makes semirings cover tropical, Boolean, and path algebras

**Remember:** Dropping negation from a ring keeps matrix algebra intact across ℕ, Boolean, and tropical shortest-path semirings.

*Makes the theorem clean to state or prove.* Rank \#1955. MSC 20M75 (Generalizations of semigroups), 16Y60. arXiv math.RA, cs.FL. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A semiring (rig) is a set equipped with a commutative monoid addition (+, 0) and a monoid multiplication (·, 1) that distributes over addition, with 0 absorbing multiplication, without requiring additive inverses.

**Problem.** Matrix multiplication, weighted automata, shortest-path algorithms (tropical min-plus semiring), and bounded distributive lattices all satisfy the exact same associative matrix algebra over semirings.

**How the definition helps.** Matrix associativity and distributivity never invoke subtraction, so relaxing ring axioms to semirings keeps the full power of matrix powers and endomorphism rings while welcoming idempotent additions like max, min, and union (our own).

**Wikipedia:** [Semiring](https://en.wikipedia.org/wiki/Semiring). It says: “Semirings are a generalization of rings, dropping the requirement that each element must have an additive inverse. At the same time, semirings are a generalization of bounded distributive lattices.”

**Sources:**

- J. S. Golan, Semirings and Their Applications, Kluwer (1999)

### Congruence relations restore quotient semigroups and the First Isomorphism Theorem

**Remember:** Multiplication-compatible equivalences replace normal subgroups, restoring quotients and the First Isomorphism Theorem.

*Makes the theorem clean to state or prove.* Rank \#1170. MSC 20M15 (Mappings of semigroups), 08A30. arXiv math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A congruence on a semigroup S is an equivalence relation ∼ compatible with multiplication: a ∼ b and c ∼ d imply ac ∼ bd.

**Problem.** First Isomorphism Theorem for semigroups: the kernel relation ker(φ) = {(a, b) : φ(a) = φ(b)} of any semigroup homomorphism φ: S → T is a congruence, and S/ker(φ) is canonically isomorphic to im(φ).

**How the definition helps.** Unlike groups, a single kernel class φ⁻¹(e) does not determine the remaining fibers of a semigroup map, so replacing normal subsemigroups by congruences is the exact right object making multiplication on equivalence classes well-defined by definition (our own).

**Wikipedia:** [Congruence relation](https://en.wikipedia.org/wiki/Congruence_relation). It says: “a congruence relation (or simply congruence) is an equivalence relation on an algebraic structure (such as a group, ring, or vector space) that is compatible with the structure in the sense that algebraic operations done with equivalent elements will yield equivalent elements. Every congruence relation has a corresponding quotient structure”

**Sources:**

- J. M. Howie, Fundamentals of Semigroup Theory, Oxford University Press (1995)

### Commutative bands correspond bijectively to meet-semilattices

**Remember:** Associative, commutative, idempotent multiplication defines x ≤ y ⇔ xy = x, identifying commutative bands with semilattices.

*True by definition.* Rank \#2762. MSC 20M10 (General structure theory for semigroups), 06A12. arXiv math.GR, math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** An algebraic semilattice is a commutative band—a semigroup whose operation is associative, commutative, and idempotent (x² = x). Order-theoretically, it is a poset in which every pair has a greatest lower bound (meet).

**Problem.** The two definitions are canonically equivalent: setting x ≤ y iff xy = x turns any commutative band into a meet-semilattice with meet x ∧ y = xy, and vice versa.

**How the definition helps.** Idempotence gives reflexivity, commutativity gives antisymmetry, associativity gives transitivity, and xy = x·(xy) makes xy the greatest lower bound of x and y in one line each (our own). This dictionary makes semilattices the universal commutative idempotent quotients in semigroup decompositions (our own).

**Wikipedia:** [Semilattice](https://en.wikipedia.org/wiki/Semilattice). It says: “Semilattices can also be defined algebraically: join and meet are associative, commutative, idempotent binary operations, and any such operation induces a partial order (and the respective inverse order) such that the result of the operation for any two elements is the least upper bound (or greatest lower bound) of the elements with respect to this partial order.”

**Sources:**

- J. M. Howie, Fundamentals of Semigroup Theory, Oxford University Press (1995)

### Transformation semigroups give every semigroup a faithful Cayley representation

**Remember:** Self-maps X → X under composition generalize permutations and embed every semigroup via left translations on S¹.

*True by definition.* Rank \#7664. MSC 20M20 (Semigroups of transformations, relations, partitions, etc.), 20M30. arXiv math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A transformation semigroup on a set X is a collection of functions X → X closed under composition; if it contains id<sub>X</sub>, it is a transformation monoid.

**Problem.** Cayley's theorem for semigroups: every semigroup S embeds faithfully into the full transformation monoid T(S¹) of all self-maps on S with an adjoined identity.

**How the definition helps.** Mapping each s ∈ S to left multiplication λ<sub>s</sub>(x) = sx preserves products by associativity, and adjoining a formal unit 1 guarantees λ<sub>s</sub>(1) = s so distinct elements never induce the same transformation (our own). Dropping invertibility replaces symmetric groups with full transformation monoids as the universal concrete models (our own).

**Wikipedia:** [Transformation semigroup](https://en.wikipedia.org/wiki/Transformation_semigroup). It says: “a transformation semigroup (or composition semigroup) is a collection of transformations (functions from a set to itself) that is closed under function composition... An analogue of Cayley's theorem shows that any semigroup can be realized as a transformation semigroup of some set.”

**Sources:**

- O. Ganyushkin and V. Mazorchuk, Classical Finite Transformation Semigroups, Springer (2009)

### Pairwise group completion embeds commutative monoids iff cancellative

**Remember:** Equating pairs (a, b) \~ (c, d) when a + d + k = b + c + k makes M → K(M) injective iff M is cancellative.

*True by definition. Confidence: medium.* Rank \#6421. MSC 20M14 (Commutative semigroups), 19A99. arXiv math.GR, math.KT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The group completion of a commutative monoid M consists of formal differences a − b, written as pairs (a, b) and added componentwise. Two pairs (a, b) and (c, d) are equal when a + d + k = b + c + k for some k ∈ M.

**Problem.** A commutative monoid M maps to its group completion by a ↦ (a, 0). This map is injective exactly when M has cancellation, that is, a + k = b + k implies a = b.

**How the definition helps.** The classes of (a, 0) and (b, 0) agree exactly when a + k = b + k for some k ∈ M (our own). So the map is injective exactly when every such equation forces a = b, which is cancellation (our own).

**Wikipedia:** [Grothendieck group](https://en.wikipedia.org/wiki/Grothendieck_group). It says: “For a commutative monoid M, the map i : M → K is injective if and only if M has the cancellation property”

**Sources:** none listed.

### Rees factor semigroups form quotients by ideals without needing subtraction

**Remember:** Collapsing a two-sided ideal I to a single zero defines the Rees quotient S/I without needing cosets or subtraction.

*Makes the theorem clean to state or prove.* Rank \#8324. MSC 20M12 (Ideal theory for semigroups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a two-sided ideal I of a semigroup S, the Rees factor semigroup S/I is the quotient by the Rees congruence identifying all elements of I to a single zero element while leaving elements outside I distinct.

**Problem.** Every ideal I of a semigroup S defines a canonical quotient semigroup S/I, enabling principal factors J(a)/I(a) and ideal-series decompositions in arbitrary semigroups.

**How the definition helps.** Because I absorbs multiplication from both sides, collapsing I to one point is automatically a congruence with no need for additive cosets x + I (our own). Rees quotients let every semigroup be sliced into 0-simple and null principal factors along Green's J-order (our own).

**Wikipedia:** [Rees factor semigroup](https://en.wikipedia.org/wiki/Rees_factor_semigroup). It says: “Let S be a semigroup and I be an ideal of S. Using S and I one can construct a new semigroup by collapsing I into a single element while the elements of S outside of I retain their identity. The new semigroup obtained in this way is called the Rees factor semigroup of S modulo I and is denoted by S/I.”

**Sources:**

- D. Rees, On semi-groups, Proc. Cambridge Philos. Soc. 36 (1940), 387–400

### Semigroup actions unify group actions and finite-state transitions

**Remember:** Mapping a semigroup into state transformations with (st)·x = s·(t·x) puts group actions and automata under one roof.

*True by definition.* Rank \#8514. MSC 20M30 (Representation of semigroups; actions of semigroups on sets), 20M35. arXiv math.GR, cs.FL. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A left action (act) of a semigroup S on a set X is a map S × X → X obeying (st)·x = s·(t·x) for all s, t ∈ S and x ∈ X (equivalently, a homomorphism S → T(X)).

**Problem.** Actions of S on sets generalize both G-sets and state-transition automata, with faithful acts realizing S as a transformation semigroup and free acts representing the forgetful functor.

**How the definition helps.** Currying (s, x) ↦ s·x immediately turns the associativity axiom (st)·x = s·(t·x) into the homomorphism law φ(st) = φ(s) ∘ φ(t) into self-maps of X (our own). For a monoid M with 1·x = x, this coincides with a functor from the one-object category M to Set (our own).

**Wikipedia:** [Semigroup action](https://en.wikipedia.org/wiki/Semigroup_action). It says: “an action or act of a semigroup on a set is a rule which associates to each element of the semigroup a transformation of the set in such a way that the product of two elements of the semigroup (using the semigroup operation) is associated with the composite of the two corresponding transformations.”

**Sources:**

- M. Kilp, U. Knauer, and A. V. Mikhalev, Monoids, Acts and Categories, de Gruyter (2000)

### Transition monoids turn finite-state automata into finite transformation monoids

**Remember:** Collecting state transitions induced by input words extracts a finite transformation monoid controlling automaton structure.

*True by definition.* Rank \#7613. MSC 20M35 (Semigroups in automata theory, linguistics, etc.), 20M20. arXiv cs.FL, math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a semiautomaton (Q, Σ, T), the transition monoid is the image of the free monoid Σ\* in the full transformation monoid T(Q) induced by extending single-letter transitions to words.

**Problem.** A language is regular if and only if it is recognized by a finite transition monoid, turning structural questions about automata (cascades, counter-freeness, synchronization) into finite semigroup theory.

**How the definition helps.** Because Q is finite, T(Q) has at most \|Q\|<sup>\|Q\|</sup> elements, so the homomorphic image of Σ\* is automatically a finite monoid acting faithfully on states (our own). For the minimal DFA of a language L, its transition monoid is literally the syntactic monoid of L (our own).

**Wikipedia:** [Semiautomaton](https://en.wikipedia.org/wiki/Semiautomaton). It says: “Associated with any semiautomaton is a monoid called the characteristic monoid, input monoid, transition monoid or transition system of the semiautomaton, which acts on the set of states Q.”

**Sources:**

- J.-É. Pin, Varieties of Formal Languages, Plenum (1986)

### Cofiniteness in ℕ gives every numerical semigroup a unique finite generating set

**Remember:** Requiring an additive submonoid of ℕ to miss only finitely many integers forces a unique finite minimal generating set.

*Makes the theorem clean to state or prove.* Rank \#7997. MSC 20M14 (Commutative semigroups), 11D07. arXiv math.CO, math.AC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A numerical semigroup is an additive submonoid S ⊆ ℕ containing 0 whose complement ℕ \\ S (its set of gaps) is finite; its largest gap is the Frobenius number.

**Problem.** Every numerical semigroup is finitely generated with a unique minimal generating set, and its size is bounded above by the least positive element (its multiplicity).

**How the definition helps.** Partitioning S by residue classes modulo its smallest positive element m leaves at most one minimal element per class (the Apéry set), so every element of S is a sum of an Apéry element and a multiple of m (our own). Computing the Frobenius number explicitly in terms of three or more generators remains subtle (our own).

**Wikipedia:** [Numerical semigroup](https://en.wikipedia.org/wiki/Numerical_semigroup). It says: “a numerical semigroup is a special kind of a semigroup. Its underlying set is the set of all nonnegative integers except a finite number of integers, and the binary operation is the operation of addition of integers. Also, the integer 0 must be an element of the semigroup.”

**Sources:**

- J. C. Rosales and P. A. García-Sánchez, Numerical Semigroups, Springer (2009)

### Idempotence everywhere decomposes every band into a semilattice of rectangular bands

**Remember:** Requiring x² = x for every element forces every band to split cleanly as a semilattice of rectangular bands.

*Makes the theorem clean to state or prove.* Rank \#8380. MSC 20M10 (General structure theory for semigroups), 20M17. arXiv math.GR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A band (idempotent semigroup) is a semigroup in which every element satisfies x² = x. A rectangular band is a product L × R with multiplication (a, b)(c, d) = (a, d).

**Problem.** Clifford–McLean theorem: every band is a semilattice of rectangular bands—its Green J-classes are rectangular bands and the quotient by J is a semilattice.

**How the definition helps.** In a band, aba = a whenever a and b lie in the same J-class, which collapses every J-class to a direct product of its L- and R-classes (a rectangular band) and forces the quotient S/J to be commutative and idempotent (our own). Verifying that J is actually a congruence uses repeated idempotence xyx = x(yx)(yx) = … (our own).

**Wikipedia:** [Band (algebra)](https://en.wikipedia.org/wiki/Band_%28algebra%29). It says: “a band (also called idempotent semigroup) is a semigroup in which every element is idempotent (in other words equal to its own square).”

**Sources:**

- A. H. Clifford, Bands of semigroups, Proc. AMS 5 (1954), 499–504

### Homogeneous binary relations form a monoid turning reachability into matrix powers

**Remember:** Composing homogeneous relations on X matches Boolean matrix multiplication, making transitive closure a semigroup power sum.

*Makes the theorem clean to state or prove.* Rank \#635. MSC 20M20 (Semigroups of transformations, relations, partitions, etc.), 06E25. arXiv math.CO, math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A homogeneous binary relation on a set X is a subset R ⊆ X × X; the set ℬ<sub>X</sub> of all such relations forms a monoid under relational composition R ∘ S = {(x, z) : ∃y, (x, y) ∈ R, (y, z) ∈ S}.

**Problem.** ℬ<sub>X</sub> is isomorphic to the monoid of Boolean matrices over the two-element semiring, making transitive closure R⁺ = ⋃<sub>k≥1</sub> Rᵏ, nondeterministic automaton transitions, and Green's relations on relations purely algebraic.

**How the definition helps.** Representing (x, y) ∈ R by a 0–1 entry translates existential composition directly into Boolean matrix multiplication, so path reachability in k steps is literally the k-th power Rᵏ (our own). Computing Green's relations in ℬ<sub>X</sub> then reduces to comparing row and column spaces over the Boolean semiring (our own).

**Wikipedia:** [Binary relation](https://en.wikipedia.org/wiki/Binary_relation). It says: “a binary relation over sets X and Y is a set of ordered pairs (x,y), where x is an element of X and y is an element of Y... A binary relation is called a homogeneous relation when X=Y.”

**Sources:**

- K. H. Kim, Boolean Matrix Theory and Applications, Marcel Dekker (1982)

### Null semigroups supply the degenerate factor in principal-factor decomposition

**Remember:** Allowing the zero-multiplication semigroup (xy = 0) completes the dichotomy: every principal factor is 0-simple or null.

*Makes the theorem clean to state or prove.* Rank \#9508. MSC 20M11 (Radical theory for semigroups), 20M12. arXiv math.GR. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A null semigroup (zero semigroup) is a semigroup with an absorbing zero element 0 in which xy = 0 for all elements x and y.

**Problem.** Every principal factor J(a)/I(a) of a Green J-class in any semigroup is either 0-simple or a null semigroup.

**How the definition helps.** Without naming null semigroups explicitly, non-regular J-classes where J(a)² ⊆ I(a) would be exceptions to the 0-simple decomposition; naming them turns the dichotomy into a clean classification theorem (our own). The proof simply checks whether any product of two elements of J(a) remains outside the ideal I(a) (our own).

**Wikipedia:** [Null semigroup](https://en.wikipedia.org/wiki/Null_semigroup). It says: “a null semigroup (also called a zero semigroup) is a semigroup with an absorbing element, called zero, in which the product of any two elements is zero.”

**Sources:**

- A. H. Clifford and G. B. Preston, The Algebraic Theory of Semigroups, Vol. I, AMS (1961)

### Requiring f(1) = 1 makes monoid homomorphisms preserve invertibility

**Remember:** Adding f(1) = 1 to f(xy) = f(x)f(y) stops maps collapsing to idempotents and forces units to map to units.

*Rules out counterexamples.* Rank \#637. MSC 20M10 (General structure theory for semigroups), 08A05. arXiv math.RA, math.GR. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A monoid homomorphism f preserves both the product and the identity: f(xy) = f(x)f(y) and f(1) = 1. A semigroup homomorphism needs only to preserve products.

**Problem.** A monoid homomorphism sends invertible elements to invertible elements, giving a map of their groups of units. A map that only preserves products need not do so.

**How the definition helps.** Applying f to xy = 1 = yx gives f(x)f(y) = 1 = f(y)f(x), so f(y) is the inverse of f(x). Without f(1) = 1 this fails (our own). The constant map to 0 on {0, 1} under multiplication preserves products but sends the unit 1 to 0 (our own).

**Wikipedia:** [Monoid](https://en.wikipedia.org/wiki/Monoid). It says: “Not every semigroup homomorphism between monoids is a monoid homomorphism, since it may not map the identity to the identity of the target monoid, even though the identity is the identity of the image of the homomorphism.”

**Sources:** none listed.

### Latin squares identify finite quasigroups with row-and-column bijections

**Remember:** Every finite quasigroup table is a Latin square (each symbol once per row and column), linking algebra to designs.

*True by definition.* Rank \#801. MSC 20N05 (Loops, quasigroups), 05B15, 51E14. arXiv math.CO, math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Latin square of order n is an n × n array filled with n symbols such that every symbol appears exactly once in each row and once in each column.

**Problem.** The multiplication tables of finite quasigroups of order n are in exact bijection with Latin squares of order n, and normalizing the first row and column corresponds to passing to an isotopic loop.

**How the definition helps.** Unique solvability of a · x = b says every row of the multiplication table is a permutation of the symbols, while unique solvability of y · a = b says every column is a permutation (our own). This dictionary lets combinatorial tools (transversals, orthogonality, Hall's marriage theorem) construct and count quasigroups directly (our own).

**Wikipedia:** [Latin square](https://en.wikipedia.org/wiki/Latin_square). It says: “a Latin square is an n × n array filled with n different symbols, each occurring exactly once in each row and exactly once in each column.”

**Sources:**

- J. Dénes and A. D. Keedwell, Latin Squares and Their Applications, Academic Press (1974)

### Unique division forces every nonempty associative quasigroup to be a group

**Remember:** Requiring ax = b and ya = b to have unique solutions makes every nonempty associative quasigroup automatically a group.

*True by definition.* Rank \#3606. MSC 20N05 (Loops, quasigroups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A quasigroup is a magma (Q, ·) in which for every a, b ∈ Q the equations a · x = b and y · a = b each have a unique solution; a quasigroup with a two-sided identity element is a loop.

**Problem.** Every nonempty associative quasigroup is a group—no identity element or inverses need be assumed separately.

**How the definition helps.** Pick any a ∈ Q and solve ae = a; for any b ∈ Q, writing b = ya gives be = (ya)e = y(ae) = ya = b, so e is a right identity, and similarly a left identity exists and equals e, after which solving ax = e supplies inverses (our own).

**Wikipedia:** [Quasigroup](https://en.wikipedia.org/wiki/Quasigroup). It says: “a quasigroup is an algebraic structure that resembles a group in the sense that "division" is always possible. Quasigroups differ from groups mainly in that the associative and identity element properties are optional. In fact, a nonempty associative quasigroup is a group.”

**Sources:**

- R. H. Bruck, A Survey of Binary Systems, Springer (1958)

### Steiner triple systems correspond bijectively to Steiner quasigroups

**Remember:** Setting x \* y to the third point of their triple (and x \* x = x) identifies Steiner triple systems with quasigroups.

*True by definition.* Rank \#9658. MSC 20N05 (Loops, quasigroups), 05B07. arXiv math.CO, math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Steiner triple system S(2, 3, n) is an n-element set with 3-element blocks such that every pair of distinct elements lies in exactly one block. Its Steiner quasigroup sets x \* x = x and x \* y = z for each block {x, y, z}.

**Problem.** Finite Steiner triple systems are in exact bijection with finite Steiner quasigroups—quasigroups satisfying x \* x = x, x \* y = y \* x, and x \* (x \* y) = y—making direct products immediately produce larger Steiner triple systems.

**How the definition helps.** The three identities guarantee that {x, y, x \* y} is a well-defined unordered 3-set whenever x ≠ y and that every pair determines a unique block (our own). Because varieties are closed under Cartesian products, taking Q<sub>1</sub> × Q<sub>2</sub> multiplies Steiner system orders n<sub>1</sub> n<sub>2</sub> effortlessly (our own).

**Wikipedia:** [Steiner system](https://en.wikipedia.org/wiki/Steiner_system). It says: “A Steiner system with parameters t, k, n, written S(t,k,n), is an n-element set S together with a set of k-element subsets of S (called blocks) with the property that each t-element subset of S is contained in exactly one block... An S(2,3,n) was (and still is) called a Steiner triple (or triad) system”

**Sources:**

- C. C. Lindner and C. A. Rodger, Design Theory, CRC Press (2009)

### Heaps must be inhabited to carry a structure group as torsors

**Remember:** A nonempty set with ternary Mal'cev law t(x,y,z) = xy⁻¹z picks any basepoint to become a group torsor.

*Rules out counterexamples.* Rank \#11192. MSC 20N10 (Ternary systems (heaps, semiheaps, heapoids, etc.)), 20J15. arXiv math.GR, math.CT. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A heap is a nonempty set with a ternary operation t(x, y, z), thought of as xy⁻¹z. It satisfies t(x, x, y) = y = t(y, x, x) and t(t(a, b, c), d, e) = t(a, b, t(c, d, e)) for all elements. A torsor for a group is a nonempty set on which the group acts freely and transitively.

**Problem.** Every heap is a torsor for a group, its structure group. Also, the category of heaps is equivalent to the category of pairs (G, H) of a group G and a G-torsor H.

**How the definition helps.** Choosing any point e makes t(x, e, y) a group product, and the translations z ↦ t(a, b, z) act freely and transitively (our own). A torsor gives back t(a, b, c) = gc, where g is the group element with gb = a (our own). Heap maps carry translations to translations, so they match equivariant maps along group homomorphisms (our own). The empty set satisfies the laws but is a torsor for no group, so nonemptiness is needed (our own).

**nLab:** [heap](https://ncatlab.org/nlab/show/heap), [torsor](https://ncatlab.org/nlab/show/torsor). It says: “However, in this case, some of the above theorems relating heaps to groups break down.”

**Sources:**

- [Thomas Booker, Ross Street, Torsors, herds and flocks, Journal of Algebra 330 (2011) 346–374, arXiv:0912.4551](https://arxiv.org/abs/0912.4551)
- [Peter T. Johnstone, The 'closed subgroup theorem' for localic herds and pregroupoids, Journal of Pure and Applied Algebra 70 (1991) 97–106](https://doi.org/10.1016/0022-4049(91)90010-y)

### Writing commuting probability as k(G)/\|G\| yields the 5/8 theorem immediately

**Remember:** Equating the probability that two random elements commute with k(G)/\|G\| bounds nonabelian groups at ≤ 5/8 in one line.

*True by definition.* Rank \#10313. MSC 20P05 (Probabilistic methods in group theory), 20D60. arXiv math.GR. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The commuting probability p(G) of a finite group G is the probability that two uniformly random elements x, y ∈ G satisfy xy = yx, equal to (1/\|G\|²) ∑<sub>x ∈ G</sub> \|C<sub>G</sub>(x)\| = k(G)/\|G\|, where k(G) is the number of conjugacy classes.

**Problem.** Every nonabelian finite group G satisfies p(G) ≤ 5/8, with equality attained by the dihedral group D₈ (Gustafson's 5/8 theorem).

**How the definition helps.** By orbit-stabilizer on conjugation, ∑ \|C<sub>G</sub>(x)\| equals \|G\| times the number of conjugacy classes k(G), so p(G) = k(G)/\|G\| (our own). If G is nonabelian, G/Z(G) cannot be cyclic, so \[G : Z(G)\] ≥ 4 and every noncentral class has size at least 2 (our own). Thus k(G) ≤ \|Z(G)\| + (\|G\| − \|Z(G)\|)/2 = (\|G\| + \|Z(G)\|)/2 ≤ (5/8)\|G\|, giving p(G) ≤ 5/8 immediately (our own).

**Wikipedia:** [Commuting probability](https://en.wikipedia.org/wiki/Commuting_probability). It says: “If G is not abelian then p(G)≤5/8 (this result is sometimes called the 5/8 theorem) and this upper bound is sharp”

**Sources:**

- W. H. Gustafson, What is the probability that two group elements commute?, Amer. Math. Monthly 80 (1973), 1031–1034

### Recursive presentations match f.g. subgroups of finitely presented groups

**Remember:** Defining recursively presented groups by computably enumerable relators makes them exactly f.g. subgroups of f.p. groups.

*Makes the theorem clean to state or prove.* Rank \#6223. MSC 20A10 (Metamathematical considerations in group theory), 20F05, 03D40. arXiv math.GR, math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A finitely generated group is recursively presented if it has a presentation ⟨S \| R⟩ with S finite and R a computably enumerable set of relator words.

**Problem.** Higman's embedding theorem states that a finitely generated group embeds into a finitely presented group if and only if it is recursively presented. Consequently, there is a universal finitely presented group containing all finitely presented groups, and a finitely presented group with undecidable word problem.

**How the definition helps.** Framing the metamathematical condition as computable enumerability of relators aligns directly with the words generated by finite presentations, making the easy direction immediate by enumerating consequences of finitely many relators (our own). The deep work is Higman's encoding of recursive functions into iterated HNN extensions and benign subgroups (our own).

**Wikipedia:** [Higman's embedding theorem](https://en.wikipedia.org/wiki/Higman%27s_embedding_theorem). It says: “In group theory, Higman's embedding theorem states that every finitely generated recursively presented group R can be embedded as a subgroup of some finitely presented group G.”

**Sources:**

- Higman, Subgroups of finitely presented groups (1961)

### Szmielew invariants decide the first-order theory of abelian groups

**Remember:** Recording finite p-primary divisibility dimensions up to ∞ classifies abelian groups up to elementary equivalence.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#7689. MSC 20A15 (Applications of logic to group theory), 03C60. arXiv math.LO, math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For each prime p and integer k ≥ 1, the Szmielew invariants of an abelian group A are the 𝔽ₚ-dimensions (truncated at ∞) of the quotients p<sup>k−1</sup>A\[p\]/p<sup>kA</sup>\[p\], p<sup>k−1</sup>A/p<sup>kA</sup>, and related divisible-torsion slices, together with whether A has finite exponent.

**Problem.** Szmielew's theorem proves that two abelian groups satisfy the exact same first-order sentences if and only if all their Szmielew invariants agree, and that the first-order theory of abelian groups is decidable.

**How the definition helps.** Each Szmielew invariant is directly expressed by a family of first-order sentences counting cosets of definable subgroups p<sup>k</sup> A and kernels A\[p<sup>k</sup>\], so elementary equivalence trivially preserves them (our own). The hard work is positive-primitive quantifier elimination showing that every first-order formula reduces to Boolean combinations of these invariant conditions (our own).

**Wikipedia:** [Wanda Szmielew](https://en.wikipedia.org/wiki/Wanda_Szmielew). It says: “Wanda Szmielew née Montlak (5 April 1918 – 27 August 1976) was a Polish mathematical logician who first proved the decidability of the first-order theory of abelian groups.”

**Sources:**

- Szmielew, Elementary properties of Abelian groups (1955)

### Algebraically closed groups solve consistent systems and are simple

**Remember:** Requiring every extension-consistent finite system of equations and inequations to have a solution in G forces G simple.

*True by definition.* Rank \#11884. MSC 20A10 (Metamathematical considerations in group theory), 03C60. arXiv math.GR, math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A nontrivial group A is algebraically closed if every finite system of group equations and inequations with parameters in A that has a solution in some overgroup of A already has a solution in A.

**Problem.** Every countable group embeds in an algebraically closed group, and every nontrivial algebraically closed group is simple and contains every finitely generated group with solvable word problem (Scott; Neumann; Macintyre).

**How the definition helps.** To show a nontrivial normal subgroup N equals A, pick a ≠ 1 in N and any b ∈ A: an HNN extension over A solves a conjugate equation expressing b as a product of conjugates of a, so algebraic closure already solves it inside A (our own). The hard work is constructing overgroups that witness consistency via amalgamated free products and HNN extensions (our own).

**Wikipedia:** [Algebraically closed group](https://en.wikipedia.org/wiki/Algebraically_closed_group). It says: “In group theory, a group A is algebraically closed if any finite set of equations and inequations that are applicable to A have a solution in A without needing a group extension.”

**Sources:**

- Hodges, Building Models by Games (1985)

### Socle structure splits finite primitive groups into O'Nan–Scott types

**Remember:** Classifying a primitive group by its socle (product of minimal normal subgroups) reduces it to five explicit types.

*Makes the theorem clean to state or prove.* Rank \#6871. MSC 20B15 (Primitive groups), 20B35. arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The socle Soc(G) of a finite group G is the subgroup generated by all its minimal normal subgroups. A finite permutation group is primitive if it is transitive and preserves no nontrivial block system.

**Problem.** The O'Nan–Scott theorem classifies every finite primitive permutation group (and every maximal subgroup of Sₙ) into explicit structural types determined by whether Soc(G) is elementary abelian (affine), a single simple group (almost simple), or a direct power of a nonabelian simple group (diagonal, product, or twisted wreath).

**How the definition helps.** Because any nontrivial normal subgroup of a primitive group acts transitively, G has at most two minimal normal subgroups, and when it has one it is a direct power T<sup>k</sup> of a simple group; analyzing the stabilizer of a point inside T<sup>k</sup> splits directly into the five O'Nan–Scott cases (our own). Determining the exact maximal subgroups of Sₙ inside each type requires the classification of finite simple groups (our own).

**Wikipedia:** [O'Nan–Scott theorem](https://en.wikipedia.org/wiki/O%27Nan%E2%80%93Scott_theorem). It says: “In mathematics, the O'Nan–Scott theorem is one of the most influential theorems of permutation group theory; the classification of finite simple groups is what makes it so useful.”

**Sources:**

- Liebeck, Praeger &amp; Saxl, On the O'Nan–Scott theorem for finite primitive permutation groups (1988)

### Bases and strong generators reduce permutation membership to cosets

**Remember:** A base with trivial pointwise stabilizer builds a stabilizer chain whose coset transversals decide membership in poly time.

*Makes the theorem clean to state or prove.* Rank \#9526. MSC 20B05 (General theory for finite permutation groups). arXiv math.GR, cs.SC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A base of a finite permutation group G ≤ Sym(Ω) is a sequence B = (β₁, …, β<sub>k</sub>) whose pointwise stabilizer is trivial. A strong generating set relative to B is a generating set S such that S ∩ G<sup>(i)</sup> generates the i-th pointwise stabilizer G<sup>(i)</sup> for every i.

**Problem.** Given a base and strong generating set, the Schreier–Sims algorithm computes \|G\| as the product of orbit sizes and tests membership of any permutation in polynomial time.

**How the definition helps.** Sifting a permutation g down the stabilizer chain multiplies g by inverse coset representatives fixing β₁, …, β<sub>k</sub> in turn; because the pointwise stabilizer of B is trivial, g ∈ G iff the residual permutation is the identity (our own). The computational work is closing Schreier generators via sifting to build the strong generating set (our own).

**Wikipedia:** [Schreier–Sims algorithm](https://en.wikipedia.org/wiki/Schreier%E2%80%93Sims_algorithm). It says: “This algorithm can find the order of a finite permutation group, determine whether a given permutation is a member of the group, and other tasks in polynomial time.”

**Sources:**

- Seress, Permutation Group Algorithms (2003)

### Oligomorphic actions match ℵ₀-categorical structures via Ryll-Nardzewski

**Remember:** Having only finitely many orbits on M<sup>n</sup> for every n makes Aut(M) characterize ℵ₀-categorical countable structures.

*True by definition.* Rank \#10510. MSC 20B07 (General theory for infinite permutation groups), 03C35. arXiv math.GR, math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A permutation group G acting on an infinite set M is oligomorphic if the componentwise action of G on M<sup>n</sup> has only finitely many orbits for every positive integer n.

**Problem.** The Engeler–Ryll-Nardzewski–Svenonius theorem states that a complete first-order theory in a countable language has a unique countable model M up to isomorphism if and only if Aut(M) is oligomorphic.

**How the definition helps.** Orbits of Aut(M) on M<sup>n</sup> correspond to complete n-types realized in M; finiteness of orbits makes every n-type isolated by a single formula, letting a back-and-forth construction match any two countable models (our own). The model-theoretic work is the omitting-types / compactness proof of the converse (our own).

**Wikipedia:** [Omega-categorical theory](https://en.wikipedia.org/wiki/Omega-categorical_theory). It says: “Every countable model of T has an oligomorphic automorphism group (that is, there are finitely many orbits on Mn for every n).”

**Sources:**

- Cameron, Oligomorphic Permutation Groups (1990)

### Witt Steiner systems make M₁₂ and M₂₄ the unique 5-transitive groups

**Remember:** Automorphisms of Witt's 5-designs S(5,6,12) and S(5,8,24) realize M₁₂ and M₂₄ as the unique 5-transitive groups.

*True by definition.* Rank \#2988. MSC 20B20 (Multiply transitive finite groups), 20D08. arXiv math.GR, math.CO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A permutation group G on X is k-transitive if it acts transitively on ordered k-tuples of distinct points of X. The Mathieu groups M₁₁, M₁₂, M₂₂, M₂₃, M₂₄ are the automorphism groups (or point stabilizers) of the Witt Steiner systems S(5, 6, 12) and S(5, 8, 24).

**Problem.** Every finite k-transitive group with k ≥ 4 is Sₙ, Aₙ, or one of the four Mathieu groups M₁₁, M₁₂ (4- and 5-transitive), M₂₃, M₂₄ (4- and 5-transitive), with M₁₂ and M₂₄ the only nontrivial 5-transitive groups.

**How the definition helps.** Defining the Mathieu groups as full symmetry groups of the unique 5-designs makes their high transitivity and orders follow directly from extending transitivity on 5-tuples to the unique containing blocks (our own). Proving no other 4-transitive groups exist relies on the classification of finite simple groups (our own).

**Wikipedia:** [Mathieu group](https://en.wikipedia.org/wiki/Mathieu_group). It says: “In group theory, a topic in abstract algebra, the Mathieu groups are the five sporadic simple groups M11, M12, M22, M23 and M24 introduced by Émile Mathieu (1861, 1873). They are multiply transitive permutation groups on 11, 12, 22, 23 or 24 objects.”

**Sources:**

- Conway &amp; Sloane, Sphere Packings, Lattices and Groups (1999)

### Malnormal point stabilizers split off a normal Frobenius kernel

**Remember:** Requiring no nontrivial permutation to fix two points isolates the fixed-point-free elements as a normal Frobenius kernel.

*Makes the theorem clean to state or prove.* Rank \#8263. MSC 20B10 (Characterization theorems for permutation groups), 20D20. arXiv math.GR. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Frobenius group is a finite transitive permutation group G where some nontrivial element fixes a point but no nontrivial element fixes two points—equivalently, a point stabilizer H is nontrivial, proper, and malnormal (H ∩ gHg⁻¹ = 1 for g ∉ H).

**Problem.** Frobenius's theorem: the identity together with all elements fixing no point form a normal subgroup K (the Frobenius kernel) with G = K ⋊ H, and Thompson proved K is nilpotent.

**How the definition helps.** Malnormality partitions G into K and the disjoint conjugates of H − {1}, so induced characters of H extend sharply to class functions on G that are constant on K (our own). Computing inner products shows every irreducible character of H lifts to an irreducible character of G with K in its kernel, making K the intersection of those kernels and hence a normal subgroup (our own). The character-theoretic construction is essential—no purely group-theoretic proof is known (our own).

**Wikipedia:** [Frobenius group](https://en.wikipedia.org/wiki/Frobenius_group). It says: “The identity element together with all elements not in any conjugate of H form a normal subgroup called the Frobenius kernel K.”

**Sources:**

- F. G. Frobenius, Über auflösbare Gruppen IV, Sitzungsber. Preuss. Akad. Wiss. Berlin (1901), 1216–1230
- J. G. Thompson, Finite groups with fixed-point-free automorphisms of prime order, Proc. Natl. Acad. Sci. USA 45 (1959), 578–581

### Rank-3 permutation actions turn orbitals into strongly regular graphs

**Remember:** A point stabilizer with 3 orbits (point, neighbors, non-neighbors) makes the orbital graph strongly regular.

*True by definition.* Rank \#10916. MSC 20B10 (Characterization theorems for permutation groups), 05E30. arXiv math.GR, math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A transitive permutation group G on X has rank 3 if the stabilizer of a point has exactly 3 orbits on X (equivalently, G has 3 orbits on X × X: the diagonal and two nontrivial orbitals).

**Problem.** For any rank-3 permutation group of even order, each symmetric nontrivial orbital defines a strongly regular graph, whose adjacency-matrix eigenvalue integrality yields Higman's discovery of sporadic groups like HS and McL.

**How the definition helps.** Transitivity on edges and on non-edges forces every pair of adjacent vertices to share a constant number λ of common neighbors and every non-adjacent pair to share a constant μ, giving strong regularity by definition (our own). The hard work is using the quadratic adjacency algebra and CFSG to classify all finite rank-3 groups (our own).

**Wikipedia:** [Rank 3 permutation group](https://en.wikipedia.org/wiki/Rank_3_permutation_group). It says: “In mathematical finite group theory, a rank 3 permutation group acts transitively on a set such that the stabilizer of a point has 3 orbits. The study of these groups was started by Higman (1964, 1971).”

**Sources:**

- Higman, Finite permutation groups of rank 3 (1964)

### Support cardinality classifies normal subgroups of infinite Sym(X)

**Remember:** Filtering permutations of infinite X by the cardinality of their moved points yields the exact chain of normal subgroups.

*True by definition.* Rank \#1067. MSC 20B35 (Subgroups of symmetric groups), 20B07. arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For an infinite set X and a cardinal κ ≤ \|X\|, the bounded-support subgroup Sym\_κ(X) consists of all permutations of X that move fewer than κ elements; Sym<sub>ℵ₀</sub>(X) is the finitary symmetric group.

**Problem.** The Schreier–Ulam–Baer theorem states that the nontrivial proper normal subgroups of Sym(X) form a well-ordered chain: the finitary alternating group Alt(X), followed by Sym\_κ(X) for every infinite cardinal κ ≤ \|X\|.

**How the definition helps.** Because conjugation preserves the cardinality of a permutation's support, each Sym\_κ(X) is manifestly normal (our own). The hard work is showing that any permutation moving κ points generates all of Sym<sub>κ⁺</sub>(X) via commutators and conjugates (our own).

**Wikipedia:** [Symmetric group](https://en.wikipedia.org/wiki/Symmetric_group). It says: “The set X could be either finite or infinite. For the symmetric group of a finite set X, one may denote it in various ways: SX, 𝔖X, ΣX, X!, and Sym⁡(X).”

**Sources:**

- Dixon &amp; Mortimer, Permutation Groups (1996)

### Doubly transitive actions fixing at most two points pin down PSL₂(q)

**Remember:** Forbidding any nontrivial element to fix 3 points in a 2-transitive group singles out rank-1 Lie groups.

*Rules out counterexamples.* Rank \#12975. MSC 20B10 (Characterization theorems for permutation groups), 20B20. arXiv math.GR. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Zassenhaus group is a finite doubly transitive permutation group with no regular normal subgroup in which no nonidentity element fixes three or more points.

**Problem.** Zassenhaus, Feit, Ito, and Suzuki classified all finite Zassenhaus groups: every one is either PSL₂(q), PGL₂(q), a twisted extension of PSL₂(q²), or a Suzuki group Sz(q).

**How the definition helps.** Because every point stabilizer G<sub>x</sub> is a Frobenius group on X \\ {x}, Frobenius's theorem immediately splits G<sub>x</sub> into a normal Frobenius kernel and complement, rigidly constraining the order and degree of G (our own). The deep work is analyzing the structure of the Frobenius kernel via character theory to identify the rank-1 groups (our own).

**Wikipedia:** [Zassenhaus group](https://en.wikipedia.org/wiki/Zassenhaus_group). It says: “In mathematics, a Zassenhaus group, named after Hans Zassenhaus, is a certain sort of doubly transitive permutation group very closely related to rank-1 groups of Lie type.”

**Sources:**

- Huppert &amp; Blackburn, Finite Groups III (1982)

### Dense linear order without endpoints makes Aut(ℚ, &lt;) highly homogeneous

**Remember:** Density without endpoints lets piecewise-linear maps move any finite subset of ℚ onto any other of equal size.

*True by definition.* Rank \#5751. MSC 20B22 (Multiply transitive infinite groups), 06A05. arXiv math.GR, math.LO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A total order &lt; is dense if between any x &lt; y there exists z with x &lt; z &lt; y. A permutation group is highly homogeneous if it acts transitively on unordered k-element subsets for every finite k.

**Problem.** Aut(ℚ, &lt;) is highly homogeneous yet not even 2-transitive, and by Cameron's theorem every infinite highly homogeneous group preserves either a linear order, a circular order, or their reverses, unless it is highly transitive.

**How the definition helps.** Because (ℚ, &lt;) is dense without endpoints, any two increasing k-tuples are matched by a piecewise-linear order-preserving bijection of ℚ, making k-homogeneity immediate while order-preservation blocks swapping two points (our own). Classifying all highly homogeneous groups via Ramsey's theorem and Fraïssé limits carries the deeper work (our own).

**Wikipedia:** [Dense order](https://en.wikipedia.org/wiki/Dense_order). It says: “In mathematics, a partial order or total order &lt; on a set X is said to be dense if, for all x and y in X for which x&lt;y, there is a z in X such that x&lt;z&lt;y.”

**Sources:**

- Cameron, Transitivity of permutation groups on unordered sets (1976)

### Subgroup fixed-point marks determine finite G-sets up to isomorphism

**Remember:** Counting H-fixed points across all subgroups H gives a triangular system recovering every orbit type of a G-set.

*True by definition.* Rank \#12175. MSC 20B05 (General theory for finite permutation groups), 19A22. arXiv math.GR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A G-set is a set with an action of the group G. The mark of a subgroup H on a finite G-set X is the number of points of X fixed by every element of H.

**Problem.** Two finite sets with an action of a finite group G are isomorphic as G-sets if all their marks agree.

**How the definition helps.** Marks give the number of orbits of each type, and a finite G-set is the disjoint union of its orbits. An orbit G/K has nonzero H-mark exactly when H is conjugate into K (our own). So take the conjugacy classes of subgroups H from largest to smallest, and subtract the H-mark of the orbits with larger stabilizers already counted (our own). What remains comes only from orbits of type G/H, each contributing the positive number \|N<sub>G</sub>(H)/H\| (our own).

**nLab:** [table of marks](https://ncatlab.org/nlab/show/table+of+marks). It says: “Hence any two finite G-sets are isomorphic precisely if they have the same Burnside marks”

**Wikipedia:** [Burnside ring](https://en.wikipedia.org/wiki/Burnside_ring). It says: “if H is not conjugate to a subgroup of K then m(K, H) = 0.”

**Sources:**

- [L. Solomon, The Burnside algebra of a finite group, 1967](https://doi.org/10.1016/S0021-9800(67)80064-4)

### Commuting GL(V) and S<sub>k</sub> actions on V<sup>⊗k</sup> pair irreducibles by partitions

**Remember:** Diagonal GL(V) and permuting S<sub>k</sub> are mutual commutants on V<sup>⊗k</sup>, splitting V<sup>⊗k</sup> = ⊕ S<sup>λ</sup> ⊗ W<sup>λ</sup> directly.

*True by definition.* Rank \#4039. MSC 20C30 (Representations of finite symmetric groups), 20G05. arXiv math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On the k-th tensor power V<sup>⊗k</sup> of a complex vector space V, GL(V) acts diagonally while the symmetric group S<sub>k</sub> acts by permuting tensor factors; these two actions commute.

**Problem.** Schur–Weyl duality states that the images of ℂ\[GL(V)\] and ℂ\[S<sub>k</sub>\] in End(V<sup>⊗k</sup>) are each other's full centralizers, decomposing V<sup>⊗k</sup> ≅ ⊕\_λ S<sup>λ</sup> ⊗ W<sup>λ</sup> into a multiplicity-free pairing of S<sub>k</sub>-irreducibles and polynomial GL(V)-irreducibles.

**How the definition helps.** Once the two operator algebras are mutual commutants on a semisimple module, the double centralizer theorem automatically decomposes V<sup>⊗k</sup> into a bijection of tensor products of their simple modules (our own). Proving that the image of ℂ\[GL(V)\] spans all S<sub>k</sub>-invariant endomorphisms (using symmetric tensors and polarization) carries the key step (our own).

**Wikipedia:** [Schur–Weyl duality](https://en.wikipedia.org/wiki/Schur%E2%80%93Weyl_duality). It says: “Schur–Weyl duality is a mathematical theorem in representation theory that relates irreducible finite-dimensional representations of the general linear and symmetric groups. Schur–Weyl duality can be proven using the double centralizer theorem.”

**Sources:**

- Fulton &amp; Harris, Representation Theory: A First Course (1991)

### Virtual characters let Brauer induce every character from 1D ones

**Remember:** Allowing integer differences \[V\] − \[W\] in the representation ring lets Brauer's theorem induce all characters from 1D ones.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#1460. MSC 20C15 (Ordinary representations and characters). arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The representation ring of a finite group consists of formal differences \[V\] − \[W\] of finite-dimensional complex representations. Addition is direct sum and the product is tensor product, so elements are integer combinations with possibly negative coefficients.

**Problem.** In the representation ring, every finite-dimensional complex representation of a finite group is an integer combination of representations induced from one-dimensional subgroup representations.

**How the definition helps.** Formal differences make room for the negative coefficients that Brauer’s formula needs (our own). Brauer’s induction theorem then says that representations induced from one-dimensional representations of subgroups span the representation ring over ℤ (our own).

**nLab:** [Brauer induction theorem](https://ncatlab.org/nlab/show/Brauer+induction+theorem). It says: “finite-dimensional linear representations V of a finite group G all arise as virtual combinations of induced representations … of just 1-dimensional representations”

**Sources:**

- [Brauer, R. (1947). On Artin's L-series with general group characters. Annals of Mathematics 48.](https://doi.org/10.2307/1969183)

### Central characters make normalized class values algebraic integers

**Remember:** Class sums span an integral central ring in ℂ\[G\], so their scalar action \|C\|χ(g)/χ(1) on irreps is an algebraic integer.

*True by definition. Confidence: medium.* Rank \#1065. MSC 20C15 (Ordinary representations and characters), 16S34. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let V be an irreducible complex representation of a finite group G. By Schur’s lemma, every central element of the group algebra ℂ\[G\] acts on V as a scalar. The central character of V is the resulting ring map ω from the centre of ℂ\[G\] to ℂ.

**Problem.** Let G be a finite group, V an irreducible complex representation and χ its character. For x in G with h conjugates, h·χ(x)/χ(1) is an algebraic integer, a root of a monic polynomial with integer coefficients.

**How the definition helps.** The class sum of x, the sum of its h conjugates, is central, and taking traces shows that ω sends it to h·χ(x)/χ(1) (our own). A class sum is a root of a monic integer polynomial, and a ring map keeps it one (our own). Multiplication by a class sum is an integer matrix on the class sums, so its characteristic polynomial kills the class sum (our own).

**Wikipedia:** [Character theory](https://en.wikipedia.org/wiki/Character_theory). It says: “If F = ℂ and χ is irreducible, then \[G:C<sub>G</sub>(x)\]\\frac{\\chi(x)}{\\chi(1)} is an algebraic integer for all x in G.”

**Sources:** none listed.

### Deforming s² = 1 to (T<sub>s</sub> − q)(T<sub>s</sub> + 1) = 0 preserves dimension \|W\|

**Remember:** Keeping braid relations while deforming s² = 1 to (T<sub>s</sub> − q)(T<sub>s</sub> + 1) = 0 builds a flat q-analog of ℂ\[W\] of rank \|W\|.

*Makes the theorem clean to state or prove.* Rank \#5825. MSC 20C08 (Hecke algebras and their representations), 20F55. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** For a Coxeter group (W, S) and parameter q, the Iwahori–Hecke algebra H<sub>q</sub>(W) is generated by {T<sub>s</sub> : s ∈ S} subject to the braid relations of W and the quadratic relation (T<sub>s</sub> − q)(T<sub>s</sub> + 1) = 0.

**Problem.** H<sub>q</sub>(W) is a free module of rank \|W\| with basis {T<sub>w</sub> : w ∈ W}, specializing to ℂ\[W\] at q = 1 and to the double-coset Hecke algebra End<sub>G</sub>(ℂ\[G/B\]) of a finite group of Lie type at prime powers q.

**How the definition helps.** Because the braid relations stay intact, T<sub>w</sub> is independent of the choice of reduced expression by Matsumoto's theorem, and the quadratic relation reduces any non-reduced product linearly into shorter words (our own). Showing linear independence of the basis {T<sub>w</sub>} uses an explicit action on the free module ℤ\[q\]W (our own).

**Wikipedia:** [Iwahori–Hecke algebra](https://en.wikipedia.org/wiki/Iwahori%E2%80%93Hecke_algebra). It says: “In mathematics, the Iwahori–Hecke algebra, or Hecke algebra, named for Erich Hecke and Nagayoshi Iwahori, is a deformation of the group algebra of a Coxeter group.”

**Sources:**

- Humphreys, Reflection Groups and Coxeter Groups (1990)

### Inertia subgroups reduce characters over normal subgroups to induction

**Remember:** Stabilizing an N-character μ defines its inertia group I<sub>G</sub>(μ), forcing every G-irrep over μ to be induced from I<sub>G</sub>(μ).

*True by definition.* Rank \#4905. MSC 20C15 (Ordinary representations and characters). arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a normal subgroup N ⊴ G and an irreducible character μ of N, the inertia subgroup I<sub>G</sub>(μ) is the stabilizer of μ under conjugation by G: {g ∈ G : μ<sup>g</sup> = μ}.

**Problem.** Clifford's theorem shows that restricting an irreducible G-character χ to N yields e ∑<sub>i=1</sub><sup>t</sup> μ<sup>gᵢ</sup> with t = \[G : I<sub>G</sub>(μ)\], and induction gives a bijection between irreducibles of I<sub>G</sub>(μ) lying over μ and irreducibles of G lying over μ.

**How the definition helps.** By invariance of the μ-isotypic subspace of V\|<sub>N</sub>, the group G transitively permutes the t distinct conjugate isotypic subspaces with stabilizer I<sub>G</sub>(μ), which is literally the definition of an induced module from I<sub>G</sub>(μ) (our own). Extending μ to I<sub>G</sub>(μ) itself can encounter a projective cocycle obstruction in H²(I<sub>G</sub>(μ)/N, ℂ\*) (our own).

**Wikipedia:** [Clifford theory](https://en.wikipedia.org/wiki/Clifford_theory). It says: “A corollary of Clifford's theorem, which is often exploited, is that the irreducible character χ appearing in the theorem is induced from an irreducible character of the inertial subgroup IG(μ).”

**Sources:**

- Isaacs, Character Theory of Finite Groups (1976)

### Defect groups put p-blocks of G in Brauer bijection with N<sub>G</sub>(D)

**Remember:** Partitioning k\[G\] into central-idempotent blocks with minimal defect p-group D bijects G-blocks with N<sub>G</sub>(D)-blocks.

*True by definition.* Rank \#5595. MSC 20C20 (Modular representations and characters). arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Over a field k of characteristic p, a p-block of a finite group G is an indecomposable two-sided ideal direct summand of k\[G\] (corresponding to a primitive central idempotent). Its defect group D is a minimal p-subgroup up to conjugacy controlling its central character modulo p.

**Problem.** Brauer's First Main Theorem establishes a canonical bijection between p-blocks of G with defect group D and p-blocks of the p-local subgroup N<sub>G</sub>(D) with defect group D.

**How the definition helps.** The Brauer homomorphism projects Z(k\[G\]) onto Z(k\[C<sub>G</sub>(D)\]) by zeroing out all conjugacy classes not meeting C<sub>G</sub>(D); on classes whose defect group is D, this map is an algebra homomorphism sending block idempotents bijectively between G and N<sub>G</sub>(D) (our own). Proving that defect groups are always p-subgroups and linking blocks to ordinary characters (Second and Third Main Theorems) carries the hard work (our own).

**Wikipedia:** [Brauer's three main theorems](https://en.wikipedia.org/wiki/Brauer%27s_three_main_theorems). It says: “Brauer's main theorems are three theorems in representation theory of finite groups linking the blocks of a finite group (in characteristic p) with those of its p-local subgroups, that is to say, the normalizers of its nontrivial p-subgroups.”

**Sources:**

- Alperin, Local Representation Theory (1986)

### Central extensions lift projective representations to ordinary ones

**Remember:** Pulling back G → PGL(V) along GL(V) → PGL(V) turns projective representations into ordinary ones on a Schur cover.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#4592. MSC 20C25 (Projective representations and multipliers), 20E22. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A projective representation of G on a nonzero vector space V over F is a homomorphism ρ from G to GL(V) modulo nonzero scalars. So each ρ(g) is a matrix known only up to a scalar factor. A central extension of G is a surjection E → G with kernel in the centre of E, which can absorb those scalars (our own).

**Problem.** Every projective representation of G is the image of an ordinary linear representation of some central extension of G. Whether it lifts to G itself is measured by a class in the second cohomology group H²(G, F\*).

**How the definition helps.** The pairs (g, A), with A a matrix for ρ(g), form a central extension of G by F\* (our own). The map (g, A) ↦ A is a linear representation of this extension that lifts ρ (our own). Representatives L(g) satisfy L(g)L(h) = c(g, h)L(gh) with c a 2-cocycle, and rescaling them changes c by a coboundary (our own). So ρ lifts to G exactly when the class of c in H²(G, F\*) is zero (our own).

**Wikipedia:** [Projective representation](https://en.wikipedia.org/wiki/Projective_representation). It says: “However, one can lift a projective representation ρ of G to a linear representation of a different group H, which will be a central extension of G.”

**Sources:**

- [Schur, I. (1904). Über die Darstellung der endlichen Gruppen durch gebrochen lineare Substitutionen. Journal für die reine und angewandte Mathematik 127.](https://doi.org/10.1515/crll.1904.127.20)

### A p-modular system (K, R, k) links ordinary and modular characters

**Remember:** Reducing R\[G\]-lattices modulo π inside a complete p-adic DVR links ordinary, modular, and projective modules via C = D<sup>T</sup> D.

*Makes the theorem clean to state or prove.* Rank \#5372. MSC 20C11 (p-adic representations of finite groups), 20C20. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A p-modular system (K, R, k) consists of a complete discrete valuation ring R of characteristic 0 with maximal ideal (π), fraction field K, and residue field k = R/(π) of characteristic p (sufficiently large to split G).

**Problem.** Reducing a full R\[G\]-lattice modulo π defines the decomposition matrix D expressing ordinary characters in terms of Brauer characters, and lifting projective k\[G\]-modules to R\[G\] proves Brauer reciprocity C = D<sup>T</sup> D for the Cartan matrix C.

**How the definition helps.** Completeness of the p-adic ring R lets every idempotent of k\[G\] lift uniquely to R\[G\], turning projective indecomposables over k into R\[G\]-lattices whose K-characters match columns of D and yield C = D<sup>T</sup> D by Hom-space rank counting (our own). Computing the actual entries of D for simple groups remains a central open problem (our own).

**Wikipedia:** [Modular representation theory](https://en.wikipedia.org/wiki/Modular_representation_theory). It says: “Given the ordinary irreducible and irreducible Brauer characters of a particular finite group, the irreducible ordinary characters may be decomposed as non-negative integer combinations of the irreducible Brauer characters.”

**Sources:**

- Serre, Linear Representations of Finite Groups (1977)

### Jucys–Murphy sums diagonalize ℂ\[Sₙ\] directly by tableau contents

**Remember:** The sums X<sub>k</sub> = (1 k) + ⋯ + (k−1 k) generate a maximal commutative subalgebra whose eigenvalues read tableaux.

*True by definition.* Rank \#8861. MSC 20C30 (Representations of finite symmetric groups), 05E10. arXiv math.RT, math.CO. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** In the group algebra ℂ\[Sₙ\], the k-th Jucys–Murphy element is X<sub>k</sub> = (1 k) + (2 k) + ⋯ + (k−1 k) for k = 2, …, n (with X₁ = 0).

**Problem.** In the Okounkov–Vershik approach, X₁, …, Xₙ commute pairwise and generate the Gelfand–Tsetlin subalgebra of ℂ\[Sₙ\]; their simultaneous eigenvectors in each irreducible module are indexed by standard Young tableaux T with eigenvalues equal to box contents j − i.

**How the definition helps.** Because X<sub>k</sub> is the difference between the sum of all transpositions in S<sub>k</sub> and in S<sub>k−1</sub>, it lies in the centralizer of S<sub>k−1</sub> inside ℂ\[S<sub>k</sub>\], making commutativity immediate and forcing its action on each branching step to be a scalar (our own). Showing that the eigenvalue tuples satisfy content-vector rules and reconstruct Young's lattice takes the inductive work (our own).

**Wikipedia:** [Jucys–Murphy element](https://en.wikipedia.org/wiki/Jucys%E2%80%93Murphy_element). It says: “In mathematics, the Jucys–Murphy elements in the group algebra ℂ\[Sn\] of the symmetric group, named after Algimantas Adolfas Jucys and G. E. Murphy, are defined as a sum of transpositions by the formula: X1=0, Xk=(1k)+(2k)+⋯+(k−1k), k=2,…,n.”

**Sources:**

- Okounkov &amp; Vershik, A new approach to representation theory of symmetric groups (1996)

### Commutative Hecke algebras End<sub>G</sub>(ℂ\[G/K\]) detect Gelfand pairs

**Remember:** End<sub>G</sub>(ℂ\[G/K\]) is commutative iff ℂ\[G/K\] decomposes multiplicity-free into distinct irreducibles.

*True by definition.* Rank \#7044. MSC 20C08 (Hecke algebras and their representations), 20C15. arXiv math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let K be a subgroup of a finite group G, and let G permute the basis of left cosets of ℂ\[G/K\]. The Hecke algebra is the algebra of linear self-maps of ℂ\[G/K\] that commute with G.

**Problem.** The Hecke algebra is commutative exactly when each irreducible representation occurs at most once in ℂ\[G/K\]. This is the criterion for a Gelfand pair.

**How the definition helps.** The Hecke algebra is a product of full m × m matrix algebras, one for each irreducible that occurs m times in ℂ\[G/K\] (our own). A product of matrix algebras is commutative exactly when every matrix size is 1 (our own). The sizes are the multiplicities, because Maschke’s theorem splits ℂ\[G/K\] into irreducibles and Schur’s lemma allows no nonzero maps between different types (our own).

**Wikipedia:** [Gelfand pair](https://en.wikipedia.org/wiki/Gelfand_pair). It says: “The centralizer algebra (Schur algebra) of the permutation representation is commutative.”

**Sources:** none listed.

### Group von Neumann trace makes infinite group algebras ℂ\[G\] Dedekind-finite

**Remember:** Equipping ℂ\[G\] with the faithful positive trace τ(∑ c<sub>g</sub> g) = c₁ turns ab = 1 into τ((1 − ba)²) = 0, forcing ba = 1.

*True by definition.* Rank \#11115. MSC 20C07 (Group rings of infinite groups and their modules (group-theoretic aspects)), 16S34. arXiv math.GR, math.OA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A ring R is Dedekind-finite (directly finite) if ab = 1 implies ba = 1 for all a, b ∈ R. On ℂ\[G\], the Kaplansky trace τ(∑ c<sub>g</sub> g) = c₁ extends to a faithful positive tracial state on the group von Neumann algebra L(G).

**Problem.** Kaplansky's direct finiteness theorem proves that for any group G (finite or infinite) and any field K of characteristic zero, the group ring K\[G\] is Dedekind-finite.

**How the definition helps.** If ab = 1 in ℂ\[G\], then e = ba is an idempotent with τ(e) = τ(ba) = τ(ab) = τ(1) = 1; thus τ(1 − e) = 0, and faithfulness of the positive trace on projections forces 1 − e = 0, i.e., ba = 1 (our own). Extending from ℂ to arbitrary characteristic-zero fields uses finitely generated subfields embedding into ℂ, while positive characteristic remains open (our own).

**Wikipedia:** [Dedekind-finite ring](https://en.wikipedia.org/wiki/Dedekind-finite_ring). It says: “In mathematics, a ring is said to be a Dedekind-finite ring (also called directly finite rings and Von Neumann finite rings) if ab = 1 implies ba = 1 for any two ring elements a and b.”

**Sources:**

- Kaplansky, Fields and Rings (1969)

### Parabolic induction partitions G(𝔽<sub>q</sub>) irreducibles into cuspidal series

**Remember:** Inflating a Levi representation trivially over the unipotent radical and inducing splits all irreducibles by cuspidal pairs.

*True by definition.* Rank \#6578. MSC 20C33 (Representations of finite groups of Lie type), 20G40. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a parabolic subgroup P = L ⋉ U of a reductive group G, parabolic (Harish-Chandra) induction inflates a representation of the Levi factor L to P with U acting trivially, then induces from P to G. A representation is cuspidal if its U-fixed invariants vanish for every proper parabolic.

**Problem.** Harish-Chandra's philosophy of cusp forms partitions all irreducible representations of a finite group of Lie type G(𝔽<sub>q</sub>) into disjoint Harish-Chandra series, each consisting of the constituents of parabolic induction from a unique conjugacy class of cuspidal Levi pairs (L, σ).

**How the definition helps.** Because parabolic restriction V ↦ V<sup>U</sup> is both left and right adjoint to parabolic induction, every irreducible sits in the induction from a minimal parabolic where V<sup>U</sup> ≠ 0, which is cuspidal by minimality (our own). Determining the endomorphism Hecke algebra of the induced module carries the main algebraic work (our own).

**Wikipedia:** [Parabolic induction](https://en.wikipedia.org/wiki/Parabolic_induction). It says: “If G is a reductive algebraic group and P=MAN is the Langlands decomposition of a parabolic subgroup P, then parabolic induction consists of taking a representation of MA, extending it to P by letting N act trivially, and inducing the result from P to G.”

**Sources:**

- Digne &amp; Michel, Representations of Finite Groups of Lie Type (1991)

### Brauer characters lift p-regular eigenvalues to complex roots of unity

**Remember:** Restricting to p′-elements and lifting characteristic-p eigenvalues to ℂ restores character theory in modular rep theory.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8178. MSC 20C20 (Modular representations and characters). arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let F be an algebraically closed field of characteristic p. A fixed group isomorphism lifts each root of unity of F to a complex root of unity of order prime to p. The Brauer character of a representation over F sends each element of order prime to p to the sum of its lifted eigenvalues.

**Problem.** For a finite-dimensional representation of a finite group over F, its Brauer character determines its composition factors with multiplicity. On elements of order prime to p, each ordinary irreducible character is a unique nonnegative integer combination of irreducible Brauer characters.

**How the definition helps.** Lifted eigenvalues add as complex numbers, so the Brauer character is additive on short exact sequences and sums the characters of the composition factors (our own). Brauer’s linear independence of the irreducible Brauer characters makes the multiplicities recoverable (our own). Reducing an invariant lattice of an ordinary representation gives a representation with the same character on prime-to-p elements, whose composition multiplicities are the coefficients (our own).

**Wikipedia:** [Modular representation theory](https://en.wikipedia.org/wiki/Modular_representation_theory). It says: “the Brauer character of a representation assigns to each group element of order coprime to p the sum of complex roots of unity corresponding to the eigenvalues (including multiplicities) of that element in the given representation.”

**Sources:**

- [Brauer, R., Nesbitt, C. (1941). On the modular characters of groups. Annals of Mathematics 42.](https://doi.org/10.2307/1968918)

### Mackey functors on spans build in the double-coset formula

**Remember:** Defining a Mackey functor on spans of finite G-sets turns pullback composition into Mackey's double-coset sum.

*True by definition. Confidence: medium.* Rank \#10041. MSC 20C05 (Group rings of finite groups and their modules (group-theoretic aspects)), 18B10, 55N91. arXiv math.RT, math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a finite group G, a span of finite G-sets is a pair of G-maps A ← U → B. The span category has finite G-sets as objects and isomorphism classes of spans as arrows, composed by pullback. A Mackey functor is a functor from the span category to an additive category that takes finite disjoint unions to products.

**Problem.** In a Mackey functor with J,K ≤ H, restriction to J after transfer from K sums one term per double coset JxK in H. Each term restricts to K ∩ x⁻¹Jx, conjugates by x, and transfers from J ∩ xKx⁻¹ to J.

**How the definition helps.** Restriction and transfer come from the spans with one leg the identity, so the double coset formula is their pullback, split into orbits (our own). The fiber product of G/J and G/K over G/H has one orbit for each double coset JxK in H, with stabilizer J ∩ xKx⁻¹ (our own). Each orbit is a span that factors as restriction, conjugation by x and transfer, and additivity sums them (our own).

**nLab:** [Mackey functor](https://ncatlab.org/nlab/show/Mackey+functor). It says: “writing Rᴴⱼ for the contravariant effect of in inclusion J ⊂ H and Iᴴⱼ for the covariant effect, M satisfies the double coset formula”

**Sources:**

- [H. Lindner, A remark on Mackey-functors, Manuscripta Mathematica 18 (1976) 273–278](https://doi.org/10.1007/BF01245921)
- [C. Barwick, Spectral Mackey functors and equivariant algebraic K-theory (I), Advances in Mathematics 304 (2017) 646–727, arXiv:1404.0108](https://arxiv.org/abs/1404.0108)
- [B. Guillou, J. P. May, Models of G-spectra as presheaves of spectra, arXiv:1110.3571 (2011)](https://arxiv.org/abs/1110.3571)

### Full ℤ\[G\]-lattices inside ℚ\[G\]-modules obey Jordan–Zassenhaus finiteness

**Remember:** Viewing integral representations as full G-invariant lattices in a ℚ\[G\]-module bounds isomorphism classes via Minkowski.

*True by definition.* Rank \#7852. MSC 20C10 (Integral representations of finite groups), 16H10. arXiv math.RT, math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An integral representation (G-lattice) of a finite group G over a Dedekind domain R with fraction field K is a finitely generated torsion-free R\[G\]-module M embedded as a full R-lattice inside V = K ⊗<sub>R</sub> M.

**Problem.** The Jordan–Zassenhaus theorem states that for any finite group G and finite-dimensional ℚ\[G\]-module V, there are only finitely many isomorphism classes of ℤ\[G\]-lattices inside V, and local-global localization determines lattices by their completions at primes dividing \|G\|.

**How the definition helps.** Embedding M as a lattice inside a fixed rational representation V lets one compare any two lattices by a bounded index inside a maximal order, where finiteness of class numbers and Minkowski geometry of numbers leave only finitely many classes (our own). Explicit classification of indecomposable ℤ\[G\]-lattices even for cyclic p-groups carries serious arithmetic difficulty (our own).

**Wikipedia:** [Lattice (module)](https://en.wikipedia.org/wiki/Lattice_%28module%29). It says: “Formally, a lattice is a kind of module over a ring that is embedded in a vector space over a field.”

**Sources:**

- Curtis &amp; Reiner, Methods of Representation Theory, Vol. I (1981)

### Planar diagram bases make Temperley–Lieb dimension Catalan

**Remember:** Defining TLₙ(δ) on noncrossing pairings of 2n points makes its dimension the n-th Catalan number immediately.

*True by definition.* Rank \#10129. MSC 20C08 (Hecke algebras and their representations), 05A15. arXiv math.QA, math.CO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Fix a field k and δ ∈ k. The Temperley–Lieb algebra TLₙ(δ) has as basis the noncrossing pairings of 2n points, n on each of two opposite sides of a rectangle. Multiply by stacking rectangles and replacing each closed loop by a factor δ.

**Problem.** The Temperley–Lieb algebra TLₙ(δ) has dimension equal to the nth Catalan number (2n)!/(n!(n + 1)!).

**How the definition helps.** With this basis, the dimension is the number of noncrossing pairings of 2n points, which is the nth Catalan number (our own). Splitting at the partner of the first point gives the Catalan recurrence (our own). The work moves to the theorem that this diagram algebra equals the algebra given by the usual generators and relations.

**Wikipedia:** [Temperley–Lieb algebra](https://en.wikipedia.org/wiki/Temperley%E2%80%93Lieb_algebra). It says: “the vector space over noncrossing pairings of 2n points on two opposite sides of a rectangle”

**Sources:**

- [Presentations for Temperley-Lieb algebras](https://arxiv.org/abs/2101.02862v2)

### Quotienting K₁(ℤ\[G\]) by ±G defines Whitehead torsion for infinite groups

**Remember:** Modding out trivial units ±G from K₁(ℤ\[G\]) kills basis-reordering ambiguities so Wh(G) obstructs simple homotopy.

*True by definition.* Rank \#6078. MSC 20C12 (Integral representations of infinite groups), 19B28. arXiv math.KT, math.GR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a group G, the Whitehead group Wh(G) is the quotient of the algebraic K-group K₁(ℤ\[G\]) = GL(ℤ\[G\])/\[GL(ℤ\[G\]), GL(ℤ\[G\])\] by the subgroup of trivial units {±g : g ∈ G}.

**Problem.** In the s-cobordism theorem, a high-dimensional h-cobordism with fundamental group G is a product if and only if its Whitehead torsion in Wh(G) vanishes, while Wh(G) = 0 for every torsion-free group under the Farrell–Jones conjecture.

**How the definition helps.** Because changing cell orientations or base-point paths in a universal cover multiplies chain-complex matrices by ±g, quotienting K₁(ℤ\[G\]) by ±G makes the torsion invariant depend solely on the homotopy equivalence (our own). Proving Wh(G) = 0 for torsion-free groups like free abelian or hyperbolic groups requires controlled topology and K-theory (our own).

**Wikipedia:** [Whitehead group](https://en.wikipedia.org/wiki/Whitehead_group). It says: “For a group, the Whitehead group Wh(G) of a group G, equal to K1(Z\[G\])/{±G}. Note that this is a quotient of the Whitehead group of the group ring.”

**Sources:**

- Milnor, Whitehead torsion (1966)

### The Burnside ring turns finite G-sets into a commutative ring

**Remember:** Group-completing finite G-sets under disjoint union and Cartesian product injects into ∏ ℤ via fixed-point marks.

*True by definition.* Rank \#6662. MSC 20C05 (Group rings of finite groups and their modules (group-theoretic aspects)), 19A22. arXiv math.GR, math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Burnside ring A(G) of a finite group G is the Grothendieck ring of isomorphism classes of finite G-sets, with addition given by disjoint union and multiplication by Cartesian product with diagonal action.

**Problem.** The ghost map sending \[X\] to its tuple of fixed-point counts (\|X<sup>H\|</sup>) over conjugacy classes of subgroups H ≤ G is an injective ring homomorphism A(G) → ∏ ℤ, and Dress's theorem characterizes solvable groups as those with connected Spec(A(G)).

**How the definition helps.** Disjoint union adds fixed points and Cartesian product multiplies them, so every subgroup H yields a ring homomorphism A(G) → ℤ by definition (our own). Computing the congruences cutting out the image of A(G) inside the ghost ring carries the algebraic work (our own).

**Wikipedia:** [Burnside ring](https://en.wikipedia.org/wiki/Burnside_ring). It says: “In mathematics, the Burnside ring of a finite group is an algebraic construction that encodes the different ways the group can act on finite sets.”

**Sources:**

- tom Dieck, Transformation Groups and Representation Theory (1979)

### Inducing 1D characters defines M-groups and yields Taketa's solvability

**Remember:** Calling G an M-group when every irrep is induced from a 1D subgroup character forces every finite M-group to be solvable.

*True by definition.* Rank \#11875. MSC 20C15 (Ordinary representations and characters), 20D10. arXiv math.GR, math.RT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A representation of G is monomial if it is induced from a one-dimensional representation of some subgroup H ≤ G. A finite group G is an M-group if every irreducible complex representation of G is monomial.

**Problem.** Taketa's theorem proves that every finite M-group is solvable (with derived length bounded by its number of distinct irreducible character degrees), while every supersolvable group is an M-group.

**How the definition helps.** For any monomial irreducible character χ = Ind<sub>H</sub><sup>G</sup>(λ) of minimal degree &gt; 1, the kernel of λ contains \[H, H\], and induction bounds the derived series by stepping strictly down the list of character degrees (our own). The subtle work is proving that each successive term G<sup>(k)</sup> lies in the kernels of all irreducibles of the k smallest degrees (our own).

**Wikipedia:** [Monomial representation](https://en.wikipedia.org/wiki/Monomial_representation). It says: “a linear representation ρ (rho) of a group G is a monomial representation if there is a finite-index subgroup H and a one-dimensional linear representation σ of H, such that ρ is equivalent to the induced representation IndHGσ.”

**Sources:**

- Isaacs, Character Theory of Finite Groups (1976)

### Steinberg module as top building homology has degree \|G\|<sub>p</sub>

**Remember:** Defining St = H̃<sub>n−1</sub>(Δ; ℂ) on the spherical building counts apartments via Solomon–Tits to give dim St = \|G\|<sub>p</sub>.

*True by definition. Confidence: medium.* Rank \#11928. MSC 20C33 (Representations of finite groups of Lie type), 51E24, 20E42. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let G be a finite group of Lie type of rank n over a field of characteristic p, and let Δ be its spherical building, a simplicial complex of dimension n − 1 on which G acts and whose top simplices are called chambers. The Steinberg module of G is the top reduced homology group H̃<sub>n−1</sub>(Δ; ℂ), with the action of G that comes from its action on Δ.

**Problem.** The Steinberg module is a representation of G whose dimension is the largest power of p that divides \|G\|.

**How the definition helps.** G acts on the building, so it acts on the homology, and the representation needs no further construction (our own). By the Solomon–Tits theorem, Δ has the homotopy type of a wedge of (n−1)-spheres, one for each chamber opposite a fixed chamber C, so the dimension is the number of these chambers (our own). The unipotent radical U of the stabilizer of C acts simply transitively on them, and U is a Sylow p-subgroup of G, so the dimension is \|U\| (our own). The work went into the Solomon–Tits theorem, which also shows that this module has the character of the representation that Steinberg first built.

**Wikipedia:** [Steinberg representation](https://en.wikipedia.org/wiki/Steinberg_representation), [Building (mathematics)](https://en.wikipedia.org/wiki/Building_%28mathematics%29). It says: “Over a finite field of characteristic p, the Steinberg representation has degree equal to the largest power of p dividing the order of the group.”

**Sources:**

- [P. Abramenko and K. S. Brown, Buildings: Theory and Applications, Graduate Texts in Mathematics 248, Springer, 2008](https://doi.org/10.1007/978-0-387-78835-7)
- [C. Ku, A new proof of the Solomon–Tits theorem, Proceedings of the American Mathematical Society 126 (1998), 1941–1944](https://doi.org/10.1090/S0002-9939-98-04453-0)

### The generalized Fitting subgroup F\*(G) always contains its centralizer

**Remember:** Combining the Fitting subgroup F(G) with quasisimple components E(G) forces C<sub>G</sub>(F\*(G)) ≤ F\*(G) in every finite group.

*Makes the theorem clean to state or prove.* Rank \#4579. MSC 20D25 (Special subgroups (Frattini, Fitting, etc.)), 20D35. arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a finite group G, the generalized Fitting subgroup F\*(G) is generated by F(G), the largest normal nilpotent subgroup, and all components. A component is a subnormal subgroup L that is perfect, meaning L equals its commutator subgroup, with L/Z(L) nonabelian simple. Subnormal means that a chain of subgroups, each normal in the next, runs from L to G.

**Problem.** For every finite group G, the centralizer of F\*(G) lies inside F\*(G). So G modulo the center of F\*(G) embeds in the automorphism group of F\*(G), and only finitely many groups have a given F\*(G).

**How the definition helps.** Adding components makes C<sub>G</sub>(F\*(G)) ≤ F\*(G) true for every finite group, even a simple one with F(G) = 1 (our own). The centralizer is then Z(F\*(G)), so conjugation embeds G/Z(F\*(G)) in Aut(F\*(G)) (our own). This bounds \|G\| in terms of F\*(G), which leaves finitely many groups (our own).

**Wikipedia:** [Fitting subgroup](https://en.wikipedia.org/wiki/Fitting_subgroup), [Quasisimple group](https://en.wikipedia.org/wiki/Quasisimple_group). It says: “More generally, if G is a finite group, then the generalized Fitting subgroup contains its own centralizer.”

**Sources:**

- [H. Bender, On groups with abelian Sylow 2-subgroups, Mathematische Zeitschrift 117 (1970) 164–176](https://doi.org/10.1007/BF01109839)

### Prime-power class sizes force every p<sup>a</sup> q<sup>b</sup> group to be solvable

**Remember:** Using algebraic integrality of normalized character values rules out a prime-power conjugacy class in a simple group.

*True by definition.* Rank \#2321. MSC 20D10 (Finite solvable groups, theory of formations, Schunck classes, Fitting classes, π-length, ranks), 20C15. arXiv math.GR, math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A finite group is a {p, q}-group if its order has the form p<sup>a</sup> q<sup>b</sup> for two primes p and q. A conjugacy class has prime-power size if \[G : C<sub>G</sub>(g)\] = p<sup>k</sup> for some prime p.

**Problem.** Burnside's p<sup>a</sup> q<sup>b</sup> theorem proves that every finite group of order p<sup>a</sup> q<sup>b</sup> is solvable; consequently every nonabelian finite simple group has order divisible by at least three distinct primes.

**How the definition helps.** In a group of order p<sup>a</sup> q<sup>b</sup>, the center of a Sylow q-subgroup gives a non-identity element whose conjugacy class size is a power of p; Burnside's lemma on algebraic integers shows a nonabelian simple group cannot have a nontrivial conjugacy class of prime-power size, forcing a proper normal subgroup (our own). Proving that character-degree and class-size coprimality forces χ(g) = 0 or \|χ(g)\| = χ(1) carries the character-theoretic step (our own).

**Wikipedia:** [Burnside's theorem](https://en.wikipedia.org/wiki/Burnside%27s_theorem). It says: “In mathematics, Burnside's theorem in group theory states that if G is a finite group of order paqb where p and q are prime numbers, and a and b are non-negative integers, then G is solvable.”

**Sources:**

- Burnside, On groups of order p<sup>α</sup> q<sup>β</sup> (1904)

### Frobenius fixed points of algebraic groups unify groups of Lie type

**Remember:** Fixed points G<sup>F</sup> of a Steinberg endomorphism on a simple algebraic group unify untwisted and twisted families.

*Makes the theorem clean to state or prove.* Rank \#6486. MSC 20D06 (Simple groups: alternating groups and groups of Lie type), 20G40. arXiv math.GR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A finite group of Lie type is the group G<sup>F</sup> of fixed points of a Frobenius (Steinberg) endomorphism F on a connected reductive linear algebraic group G over an algebraically closed field of positive characteristic.

**Problem.** This single construction uniformly produces all sixteen infinite families of finite simple groups of Lie type—both Chevalley groups and twisted Steinberg, Suzuki, and Ree groups—along with their BN-pairs and order polynomials.

**How the definition helps.** Viewing both untwisted and twisted families as G<sup>F</sup> lets Lang's theorem transfer algebraic-group geometry (maximal tori, Borel subgroups, Weyl groups, root systems) uniformly to every finite family at once (our own). Constructing the algebraic group from a Chevalley basis and classifying admissible Steinberg endomorphisms carry the hard work (our own).

**Wikipedia:** [Group of Lie type](https://en.wikipedia.org/wiki/Group_of_Lie_type). It says: “In mathematics, specifically in group theory, the phrase group of Lie type usually refers to finite groups that are closely related to the group of rational points of a reductive linear algebraic group with values in a finite field.”

**Sources:**

- Carter, Simple Groups of Lie Type (1972)

### Odd order forbids involutions and forces every odd-order group solvable

**Remember:** Requiring \|G\| odd removes all elements of order 2, guaranteeing every nonabelian finite simple group has even order.

*Rules out counterexamples.* Rank \#4828. MSC 20D05 (Finite simple groups and their classification), 20D10. arXiv math.GR. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A finite group G has odd order if 2 does not divide \|G\|, equivalently if G contains no element of order 2 (no involution).

**Problem.** The Feit–Thompson odd order theorem proves that every finite group of odd order is solvable; equivalently, every nonabelian finite simple group has even order and therefore contains an involution.

**How the definition helps.** Knowing every nonabelian finite simple group contains an involution unlocks Brauer–Fowler involution-centralizer methods across the entire classification of finite simple groups (our own). The 255-page proof via minimal counterexamples, local analysis, and exceptional characters is one of the landmarks of 20th-century algebra (our own).

**Wikipedia:** [Feit–Thompson theorem](https://en.wikipedia.org/wiki/Feit%E2%80%93Thompson_theorem). It says: “In mathematics, the Feit–Thompson theorem, or odd order theorem, states that every finite group of odd order is solvable. It was proved in the early 1960s by Walter Feit and John Griggs Thompson.”

**Sources:**

- Feit &amp; Thompson, Solvability of groups of odd order (1963)

### Involution centralizers bound finite simple groups via Brauer–Fowler

**Remember:** Counting products of two involutions bounds \|G\| in terms of \|C<sub>G</sub>(t)\|, making only finitely many simple groups share C<sub>G</sub>(t).

*True by definition.* Rank \#7639. MSC 20D05 (Finite simple groups and their classification). arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An involution in a group G is an element t of order 2, and its centralizer C<sub>G</sub>(t) is the subgroup of all elements commuting with t.

**Problem.** The Brauer–Fowler theorem proves that for any given finite group H, there are only finitely many finite simple groups G containing an involution t with C<sub>G</sub>(t) ≅ H (and every even-order group has a proper subgroup of order &gt; \|G\|<sup>1/3</sup>).

**How the definition helps.** Any two involutions generate a dihedral group, whose center contains an involution commuting with both unless they commute already; double-counting pairs of involutions forces a large centralizer and bounds \|G\| quadratically in \|C<sub>G</sub>(t)\| (our own). Classifying the actual simple groups from each involution centralizer became the engine of CFSG (our own).

**Wikipedia:** [Brauer–Fowler theorem](https://en.wikipedia.org/wiki/Brauer%E2%80%93Fowler_theorem). It says: “up to isomorphism there are only a finite number of finite simple groups with a given centralizer of an involution.”

**Sources:**

- Brauer &amp; Fowler, On groups of even order (1955)

### The transfer map makes Burnside's normal p-complement its kernel

**Remember:** Multiplying coset shift factors in Hᵃᵇ builds a homomorphism τ: G → Hᵃᵇ whose kernel splits off Burnside's p-complement.

*True by definition.* Rank \#8643. MSC 20D20 (Sylow subgroups, Sylow properties, π-groups, π-structure), 20D15. arXiv math.GR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a finite-index subgroup H ≤ G with left transversal {x₁, …, xₙ}, left multiplication writes gxᵢ = x<sub>σ(i)</sub> hᵢ (hᵢ ∈ H); the transfer homomorphism τ: G → H/\[H, H\] sends g to the product ∏ hᵢ modulo \[H, H\].

**Problem.** Burnside's normal p-complement theorem: if a Sylow p-subgroup P of a finite group G lies in the center of its normalizer N<sub>G</sub>(P), then G has a normal p-complement N with G = N ⋊ P.

**How the definition helps.** Abelianizing H cancels changes of coset representatives and makes τ a well-defined homomorphism G → P (since P is abelian) (our own). Grouping cosets into cycles of g ∈ P shows τ(g) is a product of conjugates of powers of g inside P, which under P ≤ Z(N<sub>G</sub>(P)) simplifies to τ(g) = g<sup>\[G:P\]</sup> (our own). Since gcd(\[G:P\], \|P\|) = 1, τ restricts to an automorphism of P, so ker τ is the desired normal p-complement (our own).

**Wikipedia:** [Transfer (group theory)](https://en.wikipedia.org/wiki/Transfer_%28group_theory%29). It says: “In the mathematical field of group theory, the transfer defines, given a group G and a subgroup H of finite index, a group homomorphism from G to the abelianization of H.”

**Sources:**

- W. Burnside, Theory of Groups of Finite Order, 2nd ed., Cambridge University Press (1911)
- I. M. Isaacs, Finite Group Theory, AMS (2008)

### Quasisimple subnormal components commute and generate the layer E(G)

**Remember:** Calling a quasisimple subnormal subgroup a component forces distinct components to commute and form a central product E(G).

*True by definition.* Rank \#11194. MSC 20D05 (Finite simple groups and their classification), 20D25. arXiv math.GR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A component of a finite group G is a subnormal quasisimple subgroup (a perfect subgroup K with K/Z(K) nonabelian simple). The layer E(G) is the subgroup generated by all components of G.

**Problem.** Any two distinct components of a finite group commute elementwise, E(G) is their central product, and E(G) commutes with the Fitting subgroup F(G) to form the generalized Fitting subgroup F\*(G) = F(G)E(G).

**How the definition helps.** Because any proper normal subgroup of a quasisimple group K lies in Z(K), intersecting two distinct components K₁, K₂ lands in Z(K₁); the three-subgroups lemma then forces \[K₁, K₂\] = 1 by perfectness of K₁ (our own). Showing subnormality passes cleanly through the layer builds the structural backbone of local finite group theory (our own).

**Wikipedia:** [Component (group theory)](https://en.wikipedia.org/wiki/Component_%28group_theory%29). It says: “In mathematics, in the field of group theory, a component of a finite group is a quasisimple subnormal subgroup. Any two distinct components commute. The product of all the components is the layer of the group.”

**Sources:**

- Aschbacher, Finite Group Theory (2000)

### Symmetries of the norm-4 Leech lattice generate the Conway groups

**Remember:** Defining Co₀ as the isometry group of the 24D even unimodular Leech lattice with no norm-2 roots builds 12 sporadic groups.

*True by definition.* Rank \#5849. MSC 20D08 (Simple groups: sporadic groups), 11H31. arXiv math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Leech lattice Λ₂₄ is the unique 24-dimensional even unimodular Euclidean lattice with no vectors of squared norm 2. The Conway group Co₀ is Aut(Λ₂₄), and Co₁ = Co₀/{±1}.

**Problem.** Co₁ and the stabilizers Co₂ and Co₃ of norm-4 and norm-6 Leech vectors are sporadic finite simple groups, and sublattice stabilizers inside Co₀ simultaneously realize twelve of the twenty-six sporadic simple groups.

**How the definition helps.** Because Λ₂₄ has no roots (norm-2 vectors), its automorphism group contains no reflections and instead acts transitively on the 196,560 minimal vectors of norm 4, giving exact orders by orbit-stabilizer from the Golay code (our own). Proving uniqueness of Λ₂₄ and simplicity of Co₁ uses the extended binary Golay code and Mathieu group M₂₄ (our own).

**Wikipedia:** [Conway group](https://en.wikipedia.org/wiki/Conway_group). It says: “The largest of the Conway groups, Co0, is the group of automorphisms of the Leech lattice Λ with respect to addition and inner product. The simple group Co1 of order 4,157,776,806,543,360,000 = 221 · 39 · 54 · 72 · 11 · 13 · 23 is defined as the quotient of Co0 by its center”

**Sources:**

- Conway &amp; Sloane, Sphere Packings, Lattices and Groups (1999)

### Modding out sumset stabilizers sharpens Cauchy–Davenport to Kneser's theorem

**Remember:** Measuring the stabilizer H = {g : g + A + B = A + B} explains small sumsets via \|A + B\| ≥ \|A + H\| + \|B + H\| − \|H\|.

*True by definition.* Rank \#3307. MSC 20D60 (Arithmetic and combinatorial problems involving abstract finite groups), 11B13. arXiv math.CO, math.NT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a subset C of an abelian group G, the stabilizer (period subgroup) of C is H(C) = {g ∈ G : g + C = C}, the largest subgroup of whose cosets C is a union.

**Problem.** Kneser's addition theorem states that for finite nonempty subsets A, B of any abelian group G with H = H(A + B), \|A + B\| ≥ \|A + H\| + \|B + H\| − \|H\| (with equality when \|A + B\| &lt; \|A\| + \|B\|), immediately implying Cauchy–Davenport when G = ℤ/pℤ has no proper nontrivial subgroups.

**How the definition helps.** Because a sumset in a non-prime abelian group can stall inside a coset of a nontrivial subgroup H, naming H(A + B) isolates the exact periodic obstruction so that quotienting by H leaves an aperiodic sumset obeying the linear lower bound (our own). Proving the bound by Dyson's e-transform induction on \|B\| carries the combinatorial work (our own).

**Wikipedia:** [Kneser's theorem (combinatorics)](https://en.wikipedia.org/wiki/Kneser%27s_theorem_%28combinatorics%29). It says: “If G is an abelian group and C is a subset of G, the group H(C):={g∈G:g+C=C} is the stabilizer of C. Let G be an abelian group. If A and B are nonempty finite subsets of G satisfying \|A+B\|&lt;\|A\|+\|B\| and H is the stabilizer of A+B, then \|A+B\|=\|A+H\|+\|B+H\|−\|H\|.”

**Sources:**

- Tao &amp; Vu, Additive Combinatorics (2006)

### Solvable local subgroups define N-groups, the inductive base of CFSG

**Remember:** Requiring all p-local subgroups to be solvable defines N-groups, the inductive base of simple group classification.

*Makes the theorem clean to state or prove.* Rank \#11021. MSC 20D05 (Finite simple groups and their classification), 20D10. arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A finite group G is an N-group if every local subgroup of G—the normalizer N<sub>G</sub>(P) of every nontrivial p-subgroup P—is solvable.

**Problem.** Thompson's N-group theorem classifies all nonsolvable N-groups and, as a corollary, determines all minimal simple groups (nonabelian simple groups whose proper subgroups are all solvable): PSL₂(q), Sz(2<sup>p</sup>), and PSL₃(3).

**How the definition helps.** Any minimal counterexample to a classification theorem has all proper subgroups known (in particular, all local subgroups solvable in the minimal-simple case), so defining N-groups puts local analysis on the exact right inductive hypothesis (our own). Thompson's multi-hundred-page local-analysis proof carries the immense work (our own).

**Wikipedia:** [N-group (finite group theory)](https://en.wikipedia.org/wiki/N-group_%28finite_group_theory%29). It says: “In mathematical finite group theory, an N-group is a group all of whose local subgroups (that is, the normalizers of nontrivial p-subgroups) are solvable groups. The non-solvable ones were classified by Thompson during his work on finding all the minimal finite simple groups.”

**Sources:**

- Thompson, Nonsolvable finite groups all of whose local subgroups are solvable (1968)

### Saturated formations unify Hall and Carter projectors in solvable groups

**Remember:** Closing a class under quotients, subdirect products, and Frattini extensions gives unique conjugate projectors.

*Makes the theorem clean to state or prove.* Rank \#12103. MSC 20D10 (Finite solvable groups, theory of formations, Schunck classes, Fitting classes, π-length, ranks). arXiv math.GR. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A formation is a class 𝔉 of finite groups closed under homomorphic images and subdirect products (G/M, G/N ∈ 𝔉 ⇒ G/(M ∩ N) ∈ 𝔉). It is saturated if G/Φ(G) ∈ 𝔉 implies G ∈ 𝔉.

**Problem.** Gaschütz's theorem states that for any nonempty saturated formation 𝔉, every finite solvable group G possesses 𝔉-covering subgroups (projectors), and all of them form a single conjugacy class—simultaneously generalizing Hall π-subgroups and Carter subgroups.

**How the definition helps.** Closure under subdirect products creates a unique smallest normal residual G<sup>𝔉</sup> with quotient in 𝔉, while Frattini saturation lets minimal-normal-subgroup induction lift projectors across abelian chief factors without obstruction (our own). Classifying local definitions of saturated formations (Gaschütz–Lubeseder–Schmid) carries the deeper structure theory (our own).

**Wikipedia:** [Formation (group theory)](https://en.wikipedia.org/wiki/Formation_%28group_theory%29). It says: “In group theory, a branch of mathematics, a formation is a class of groups closed under taking images and such that if G/M and G/N are in the formation then so is G/M∩N. Gaschütz (1962) introduced formations to unify the theory of Hall subgroups and Carter subgroups of finite solvable groups.”

**Sources:**

- Doerk &amp; Hawkes, Finite Soluble Groups (1992)

### 3-Transposition involution classes characterize Fischer's sporadic groups

**Remember:** A generating involution class with pairwise product orders ≤ 3 classifies Sₙ, classical, and Fischer groups.

*True by definition.* Rank \#10377. MSC 20D08 (Simple groups: sporadic groups), 20D05. arXiv math.GR. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A 3-transposition group is a group generated by a conjugacy class D of involutions such that for any d, e ∈ D, the product de has order at most 3 (generalizing transpositions in Sₙ).

**Problem.** Fischer's 3-transposition theorem classifies all finite 3-transposition groups with no nontrivial solvable normal subgroup into symmetric groups, symplectic/orthogonal/unitary groups over 𝔽₂ and 𝔽₃, and Fischer's three sporadic groups Fi₂₂, Fi₂₃, Fi₂₄.

**How the definition helps.** Because every pair of non-commuting elements of D generates S₃, the commuting graph on D has rigid local structure in which non-commuting triples tightly constrain the centralizer of each 3-transposition by induction on \|D\| (our own). Handling the exceptional cases produces the three Fischer sporadic groups (our own).

**Wikipedia:** [3-transposition group](https://en.wikipedia.org/wiki/3-transposition_group). It says: “In mathematical group theory, a 3-transposition group is a group generated by a conjugacy class of involutions, called the 3-transpositions, such that the product of any two involutions from the conjugacy class has order at most 3.”

**Sources:**

- Aschbacher, 3-Transposition Groups (1997)

### Finite normal chains make subnormal subgroups a sublattice when finite

**Remember:** Transitive finite normal chains stay closed under intersections and (by Wielandt) joins in finite groups.

*True by definition.* Rank \#9767. MSC 20D35 (Subnormal subgroups of abstract finite groups). arXiv math.GR. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A subgroup H of G is subnormal (H ◁◁ G) if there is a finite chain H = H₀ ⊴ H₁ ⊴ ⋯ ⊴ H<sub>k</sub> = G with each term normal in the next.

**Problem.** Wielandt's join theorem proves that in any finite group, the subgroup ⟨H, K⟩ generated by two subnormal subgroups is again subnormal, so the subnormal subgroups form a sublattice of the subgroup lattice.

**How the definition helps.** Intersections immediately preserve finite normal chains, while subnormal closure lets one induct on subnormal defect and group order using conjugation H<sup>k</sup> to show H<sup>K</sup> is subnormal and hence ⟨H, K⟩ = H<sup>K</sup> K is subnormal (our own). By contrast, in infinite groups the join of two subnormal subgroups can fail to be subnormal (our own).

**Wikipedia:** [Subnormal subgroup](https://en.wikipedia.org/wiki/Subnormal_subgroup). It says: “a subgroup H of a given group G is a subnormal subgroup of G if there is a finite chain of subgroups of the group, each one normal in the next, beginning at H and ending at G.”

**Sources:**

- Lennox &amp; Stonehewer, Subnormal Subgroups of Groups (1987)

### Self-normalizing nilpotent Carter subgroups exist and are conjugate

**Remember:** Asking a nilpotent subgroup to equal its own normalizer picks out a unique conjugacy class in every finite solvable group.

*True by definition.* Rank \#12414. MSC 20D10 (Finite solvable groups, theory of formations, Schunck classes, Fitting classes, π-length, ranks). arXiv math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Carter subgroup of a finite group G is a nilpotent subgroup H that is self-normalizing, meaning N<sub>G</sub>(H) = H.

**Problem.** Carter's theorem proves that every finite solvable group has a Carter subgroup and all its Carter subgroups are conjugate (and Vdovin proved conjugacy holds in every finite group when they exist).

**How the definition helps.** Because every proper subgroup of a nilpotent group is strictly contained in its normalizer, a self-normalizing nilpotent subgroup is automatically a maximal nilpotent subgroup, and inductive passage modulo a minimal normal abelian subgroup uses Hall's theory and coprime action to construct and conjugate them (our own). Checking the non-split extension case requires the Frattini argument (our own).

**Wikipedia:** [Carter subgroup](https://en.wikipedia.org/wiki/Carter_subgroup). It says: “In mathematics, especially in the field of group theory, a Carter subgroup of a finite group G is a self-normalizing subgroup of G that is nilpotent. Carter (1961) proved that any finite solvable group has a Carter subgroup, and all its Carter subgroups are conjugate subgroups”

**Sources:**

- Carter, Nilpotent self-normalizing subgroups of soluble groups (1961)

### Setting Z(P) = Φ(P) = P′ ≅ C<sub>p</sub> classifies extraspecial p-groups into two types

**Remember:** Equating Z(P), Φ(P), and P′ to C<sub>p</sub> makes the commutator a nondegenerate symplectic form on P/Z(P), leaving two types.

*True by definition.* Rank \#11483. MSC 20D15 (Finite nilpotent groups, p-groups). arXiv math.GR. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A finite p-group P is extraspecial if its center Z(P), commutator subgroup P′, and Frattini subgroup Φ(P) all coincide and have prime order p.

**Problem.** Every extraspecial p-group has order p<sup>2n+1</sup> for some n ≥ 1, and for each p and n there are exactly two isomorphism classes (a central product of n extraspecial groups of order p³), with a completely explicit character table.

**How the definition helps.** Because P/Z(P) is an 𝔽ₚ-vector space and the commutator \[x, y\] ∈ Z(P) ≅ 𝔽ₚ has trivial radical Z(P), it defines a nondegenerate alternating bilinear form on P/Z(P), forcing even dimension 2n and splitting P into a central product of hyperbolic pairs of order p³ (our own). Distinguishing the two isomorphism classes tracks the p-th power map (quadratic form for p = 2, exponent p vs p² for p odd) (our own).

**Wikipedia:** [Extraspecial group](https://en.wikipedia.org/wiki/Extraspecial_group). It says: “For each prime p and positive integer n there are exactly two (up to isomorphism) extraspecial groups of order p1+2n. Extraspecial groups often occur in centralizers of involutions.”

**Sources:**

- Gorenstein, Finite Groups (1968)

### Iterated Fitting quotients define Fitting length for solvable groups

**Remember:** Measuring the shortest normal chain with nilpotent quotients defines Fitting length, bounding solvable complexity by Sylows.

*True by definition.* Rank \#11820. MSC 20D10 (Finite solvable groups, theory of formations, Schunck classes, Fitting classes, π-length, ranks), 20D25. arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Fitting series of a finite solvable group G is a normal series 1 = F₀ ⊴ F₁ ⊴ ⋯ ⊴ F<sub>h</sub> = G whose successive quotients Fᵢ/F<sub>i−1</sub> are nilpotent. The minimal length h is the Fitting length (nilpotent length) of G.

**Problem.** The Fitting length equals the length of the ascending series defined by Fᵢ/F<sub>i−1</sub> = F(G/F<sub>i−1</sub>), and Hall–Higman theory bounds the p-length and Fitting length of a solvable group in terms of the derived length and exponent of its Sylow subgroups.

**How the definition helps.** At each step the Fitting subgroup F(G/F<sub>i−1</sub>) absorbs the largest possible normal nilpotent quotient, so greedily modding out by Fitting subgroups automatically achieves the minimum length of any nilpotent-factor chain (our own). Bounding Fitting length via modular representations of p-groups is the core of Hall–Higman's Theorem B (our own).

**Wikipedia:** [Fitting length](https://en.wikipedia.org/wiki/Fitting_length). It says: “A Fitting chain (or Fitting series or nilpotent series) for a group is a subnormal series with nilpotent quotients.”

**Sources:**

- Hall &amp; Higman, On the p-length of p-soluble groups and reduction theorems for Burnside's problem (1956)

### Maximal-order abelian subgroups define the Thompson subgroup J(P)

**Remember:** Generating J(P) by all abelian subgroups of maximum order makes it characteristic so N<sub>G</sub>(Z(J(P))) controls p-nilpotency.

*True by definition.* Rank \#12756. MSC 20D25 (Special subgroups (Frattini, Fitting, etc.)), 20D15. arXiv math.GR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Thompson subgroup J(P) of a finite p-group P is the subgroup generated by all abelian subgroups of P of maximum possible order.

**Problem.** The Glauberman–Thompson normal p-complement theorem proves that for any odd prime p and Sylow p-subgroup P of G, G has a normal p-complement if and only if the single p-local subgroup N<sub>G</sub>(Z(J(P))) does.

**How the definition helps.** Because every automorphism of P permutes the abelian subgroups of maximum order, both J(P) and its center Z(J(P)) are characteristic in P, giving a canonical invariant subgroup whose normalizer captures fusion control (our own). Proving that no quadratic-action obstruction occurs for odd primes p (using Thompson's replacement theorem) carries the hard local work (our own).

**Wikipedia:** [Thompson subgroup](https://en.wikipedia.org/wiki/Thompson_subgroup). It says: “More often the Thompson subgroup J(P) is defined to be the subgroup generated by the abelian subgroups of P of maximal order or the subgroup generated by the elementary abelian subgroups of P of maximal rank.”

**Sources:**

- Glauberman, A characteristic subgroup of a p-stable group (1968)

### Mutual actions in Zappa–Szép products capture non-normal factorizations

**Remember:** Decomposing kh = (k ▷ h)(k ◁ h) replaces normality of one factor with a matched pair of mutual actions for G = HK.

*True by definition.* Rank \#11753. MSC 20D40 (Products of subgroups of abstract finite groups), 20E22. arXiv math.GR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A group G is the internal Zappa–Szép (knit) product of subgroups H and K if G = HK and H ∩ K = 1, with neither H nor K required to be normal.

**Problem.** Unique factorization kh = (k ▷ h)(k ◁ h) bijects exact factorizations G = HK with matched pairs of compatible group actions of K on H and H on K, generalizing both direct and semidirect products.

**How the definition helps.** Because every element of G has a unique expression hk, swapping the order of k and h uniquely defines the left action k ▷ h ∈ H and right action k ◁ h ∈ K; associativity of G translates directly into the four matched-pair compatibility identities (our own). Classifying which finite groups admit exact factorizations into given H and K (such as Kegel–Wielandt for nilpotent factors) carries the hard work (our own).

**Wikipedia:** [Zappa–Szép product](https://en.wikipedia.org/wiki/Zappa%E2%80%93Sz%C3%A9p_product). It says: “the Zappa–Szép product (also known as the Zappa–Rédei–Szép product, general product, knit product, exact factorization or bicrossed product) describes a way in which a group can be constructed from two subgroups. It is a generalization of the direct and semidirect products.”

**Sources:**

- Zappa, Sulla costruzione dei gruppi prodotto di due dati sottogruppi permutabili tra loro (1940)

### Commutator-absorbed p-th powers make regular p-groups act like abelian ones

**Remember:** Relaxing (ab)<sup>p</sup> = a<sup>p</sup> b<sup>p</sup> to allow p-th powers from ⟨a, b⟩' makes elements of order ≤ p<sup>k</sup> form a subgroup of p-groups.

*True by definition.* Rank \#12791. MSC 20D15 (Finite nilpotent groups, p-groups). arXiv math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A finite p-group G is regular if for all a, b ∈ G there exist c₁, …, c<sub>k</sub> in the derived subgroup ⟨a, b⟩′ such that (ab)<sup>p</sup> = a<sup>p</sup> b<sup>p</sup> c₁<sup>p</sup> ⋯ c<sub>k</sub><sup>p</sup>.

**Problem.** Philip Hall proved that every p-group of nilpotency class &lt; p is regular, and in any regular p-group the elements of order dividing p<sup>k</sup> form a subgroup Ω<sub>k</sub>(G) whose index equals the order of the subgroup ℧<sub>k</sub>(G) of p<sup>k-th</sup> powers.

**How the definition helps.** Allowing commutator errors to be absorbed as p-th powers inside ⟨a, b⟩′ preserves the abelian power-order correspondence by downward induction on the order of the subgroup ⟨a, b⟩ (our own). The Hall–Petresco commutator collection formula proves every group of class &lt; p is regular (our own).

**Wikipedia:** [Regular p-group](https://en.wikipedia.org/wiki/Regular_p-group). It says: “For every a, b in G, there are elements ci in the derived subgroup of the subgroup generated by a and b, such that ap · bp = (ab)p · c1p ⋯ ckp.”

**Sources:**

- Hall, A contribution to the theory of groups of prime-power order (1934)

### Graphs of groups unify amalgams and HNN extensions and yield Kurosh

**Remember:** Reading groups acting on trees via quotient graphs of groups makes the Kurosh subgroup theorem a restriction to subtrees.

*Makes the theorem clean to state or prove.* Rank \#3495. MSC 20E08 (Groups acting on trees), 20E06. arXiv math.GR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A graph of groups puts a group on each vertex and edge of a graph, with each edge group embedded in both endpoint groups. Its fundamental group is built from the vertex groups, the edge groups and the loops of the graph, by a construction that we omit.

**Problem.** Kurosh (1934): let H be a subgroup of a free product A ∗ B. Then H is a free product of a free group and of intersections of H with conjugates of A and B.

**How the definition helps.** A ∗ B acts on its Bass–Serre tree with trivial edge stabilizers and with vertex stabilizers the conjugates of A and B (our own). Restricted to H, edge stabilizers stay trivial and vertex stabilizers become intersections of H with those conjugates. The Bass–Serre structure theorem then makes H the fundamental group of a graph of groups with these vertex groups and trivial edge groups (our own). With trivial edge groups, that fundamental group is the free product of the vertex groups with a free group (our own).

**Wikipedia:** [Kurosh subgroup theorem](https://en.wikipedia.org/wiki/Kurosh_subgroup_theorem), [Bass–Serre theory](https://en.wikipedia.org/wiki/Bass%E2%80%93Serre_theory). It says: “In modern terms, the Kurosh subgroup theorem is a straightforward corollary of the basic structural results of Bass–Serre theory about groups acting on trees.”

**Sources:**

- [J.-P. Serre, Trees, translated by J. Stillwell, Springer (1980); French original Arbres, amalgames, SL₂, Astérisque 46 (1977)](https://doi.org/10.1007/978-3-642-61856-7)

### Tits's BN-pair axioms prove Bruhat decomposition and simplicity at once

**Remember:** Two double-coset axioms sBw ⊆ BswB ∪ BwB and sBs⁻¹ ≠ B yield Bruhat cells and simplicity for all groups of Lie type.

*Makes the theorem clean to state or prove.* Rank \#2004. MSC 20E42 (Groups with a BN-pair; buildings), 20D06, 51E24. arXiv math.GR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A BN-pair in a group G is a pair of subgroups B and N that generate G, with B ∩ N normal in N. The quotient W = N/(B ∩ N) must be generated by a set S of involutions. Each s in S must satisfy sBw ⊆ BswB ∪ BwB for all w in W, and sBs⁻¹ ⊈ B.

**Problem.** Let G have a BN-pair with B solvable and with the intersection of all conjugates of B trivial. If S does not split into two nonempty commuting parts and G equals its commutator subgroup, then G is simple.

**How the definition helps.** For a normal subgroup H, the axioms and the condition on S force HB to be B or G (our own). If HB = B, then H lies in every conjugate of B, so H is trivial (our own). If HB = G, then G/H is a quotient of B, so it is solvable and perfect, and H = G (our own). The proof uses only these axioms, so one argument covers every group of Lie type.

**Wikipedia:** [(B, N) pair](https://en.wikipedia.org/wiki/%28B%2C_N%29_pair), [Group of Lie type](https://en.wikipedia.org/wiki/Group_of_Lie_type). It says: “a (B, N) pair is a structure on groups of Lie type that allows one to give uniform proofs of many results, instead of giving a large number of case-by-case proofs.”

**Sources:**

- [J. Tits, Algebraic and abstract simple groups, Annals of Mathematics 80 (1964) 313–329](https://doi.org/10.2307/1970394)

### Reduced words turn the ping-pong lemma into a free-group certificate

**Remember:** Bouncing disjoint sets back and forth keeps any nonempty reduced word from fixing a base point, proving freeness.

*True by definition.* Rank \#4959. MSC 20E05 (Free nonabelian groups), 20E06. arXiv math.GR. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Subgroups H<sub>1</sub>, …, H<sub>k</sub> of a group G generate their free product in G when no reduced word is the identity of G. A reduced word is a nonempty product h<sub>1</sub> h<sub>2</sub> ⋯ h<sub>m</sub> in which every h<sub>i</sub> ≠ 1 lies in one of the subgroups and consecutive h<sub>i</sub> lie in different subgroups.

**Problem.** Ping-pong lemma: let G act on a set X, and let H<sub>1</sub> and H<sub>2</sub> be subgroups, one of them with more than 2 elements, with disjoint nonempty subsets X<sub>1</sub> and X<sub>2</sub> of X such that every h ≠ 1 in H<sub>1</sub> maps X<sub>2</sub> into X<sub>1</sub> and every h ≠ 1 in H<sub>2</sub> maps X<sub>1</sub> into X<sub>2</sub>; then H<sub>1</sub> and H<sub>2</sub> generate their free product. For example, the matrices A with rows (1, 2), (0, 1) and B with rows (1, 0), (2, 1) generate a free subgroup of rank 2 of SL<sub>2</sub>(ℤ).

**How the definition helps.** The definition asks only that reduced words are not the identity, and the sets show this: a reduced word that begins and ends in H<sub>1</sub> carries X<sub>2</sub> into X<sub>1</sub> step by step, so it is not the identity, and every other reduced word is conjugate to one of this form. For the matrices, take X<sub>1</sub> = {(x, y) : \|x\| &gt; \|y\|} and X<sub>2</sub> = {(x, y) : \|x\| &lt; \|y\|} in ℝ<sup>2</sup>; every A<sup>n</sup> with n ≠ 0 maps X<sub>2</sub> into X<sub>1</sub>, since \|x + 2ny\| &gt; \|y\| when \|x\| &lt; \|y\|, and every B<sup>n</sup> with n ≠ 0 maps X<sub>1</sub> into X<sub>2</sub>. With the definition of a free product by maps out, one would have to build homomorphisms out of the subgroup instead (our own). The work moves into the normal form theorem, which says that the reduced-word definition agrees with the definition by maps out.

**Wikipedia:** [Ping-pong lemma](https://en.wikipedia.org/wiki/Ping-pong_lemma). It says: “By the definition of free product, it suffices to check that a given (nonempty) reduced word represents a nontrivial element of G.”

**Sources:**

- [J. Tits, Free subgroups in linear groups, Journal of Algebra 20 (1972), 250–270](https://doi.org/10.1016/0021-8693(72)90058-0)

### Normal chain conditions force unique Krull–Schmidt direct products

**Remember:** ACC and DCC on normal subgroups trigger Fitting's lemma, forcing unique indecomposable direct-product factors.

*Rules out counterexamples.* Rank \#6944. MSC 20E34 (General structure theorems for groups). arXiv math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A group G satisfies the ascending and descending chain conditions on normal subgroups if every increasing or decreasing chain of normal subgroups stabilizes. It is indecomposable if it is nontrivial and not a direct product of two nontrivial subgroups.

**Problem.** The Krull–Schmidt–Remak theorem states that any group satisfying both chain conditions on normal subgroups decomposes as a finite direct product of indecomposable subgroups, uniquely up to permutation and isomorphism (and exchange of factors).

**How the definition helps.** Both chain conditions guarantee existence of a finite indecomposable decomposition and make Fitting's lemma split every normal endomorphism of an indecomposable factor into either an automorphism or a nilpotent map, allowing factor-by-factor exchange (our own). Without both chain conditions, infinite abelian groups can have non-isomorphic direct decompositions (our own).

**Wikipedia:** [Krull–Schmidt theorem](https://en.wikipedia.org/wiki/Krull%E2%80%93Schmidt_theorem). It says: “In mathematics, the Krull–Schmidt theorem states that a group subjected to certain finiteness conditions on chains of subgroups, can be uniquely written as a finite direct product of indecomposable subgroups.”

**Sources:**

- Hungerford, Algebra (1974)

### HNN extensions make isomorphic subgroups conjugate by construction

**Remember:** Adjoining a stable letter t with t⁻¹ht = α(h) embeds G in a larger group where any isomorphic subgroups are conjugate.

*True by definition.* Rank \#4405. MSC 20E06 (Free products of groups, free products with amalgamation, Higman-Neumann-Neumann extensions, and generalizations). arXiv math.GR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Given a group G and an isomorphism α between subgroups H and K, the HNN extension adjoins a generator t to G. Its additional relations are t⁻¹ht = α(h) for every h ∈ H.

**Problem.** Any isomorphism between two subgroups of a group G becomes conjugation by an element of some larger group that contains G.

**How the definition helps.** The defining relations implement α by conjugation on the image of G (our own). Britton’s lemma shows that the natural map from G is injective, so the extension contains a copy of G (our own).

**Wikipedia:** [HNN extension](https://en.wikipedia.org/wiki/HNN_extension). It says: “A consequence is that two isomorphic subgroups of a given group are always conjugate in some overgroup; the desire to show this was the original motivation for the construction.”

**Sources:**

- [G. Higman, B. H. Neumann, H. Neumann, Embedding theorems for groups, Journal of the London Mathematical Society 24 (1949) 247–254](https://doi.org/10.1112/jlms/s1-24.4.247)

### Equivalence of extensions fixing kernel and quotient lets H² classify them

**Remember:** Comparing extensions only by isomorphisms fixing A and G turns extension classes into the cohomology group H²(G, A).

*Makes the theorem clean to state or prove.* Rank \#6759. MSC 20E22 (Extensions, wreath products, and other compositions of groups), 20J06. arXiv math.GR. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** An extension of a group G by a group A is a group E that contains A as a normal subgroup, with an isomorphism E/A ≅ G. Two extensions are equivalent if some isomorphism E → E′ is the identity on A and induces the identity on G. An extension is central if A lies in the centre of E.

**Problem.** Let A be an abelian group with trivial action of G. The equivalence classes of central extensions of G by A correspond one-to-one to H²(G, A), and the split extension A × G corresponds to 0.

**How the definition helps.** Equivalence that fixes both ends is exactly what the cocycle of a section records (our own). A set-theoretic section of the quotient map fails to be multiplicative by an A-valued 2-cocycle, and changing the section adds a coboundary (our own). The extension classification theorem identifies the classes, and a homomorphic section gives the zero cocycle (our own). Isomorphism of the middle groups alone would not do, because isomorphic groups E and E′ can give inequivalent extensions.

**Wikipedia:** [Group extension](https://en.wikipedia.org/wiki/Group_extension). It says: “It may happen that the extensions 1→K→G→H→1 and 1→K→G′→H→1 are inequivalent but G and G′ are isomorphic as groups.”

**Sources:** none listed.

### Graph coverings turn Schreier's index formula into an edge count

**Remember:** Viewing F<sub>k</sub> as π₁ of a k-petal rose turns an index-n subgroup into an n-sheeted cover of Euler rank n(k−1)+1.

*True by definition.* Rank \#3322. MSC 20E07 (Subgroup theorems; subgroup growth), 57M10. arXiv math.GR, math.GT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The graph model views the free group on k generators as the fundamental group of a graph with one vertex and k loops. An n-sheeted covering graph of it has n vertices, and at each vertex one edge leaves and one enters for each loop.

**Problem.** A subgroup of finite index n in a free group of finite rank k is free of rank nk − n + 1.

**How the definition helps.** A subgroup of index n is the fundamental group of a connected n-sheeted covering graph, which has n vertices and nk edges (our own). The fundamental group of a connected graph is free on the edges outside a spanning tree (our own). A spanning tree uses n − 1 of the nk edges, leaving nk − n + 1 (our own).

**nLab:** [Nielsen-Schreier theorem](https://ncatlab.org/nlab/show/Nielsen-Schreier+theorem). It says: “then H is free on n k − n + 1 generators.”

**Sources:**

- [Otto Schreier, Die Untergruppen der freien Gruppen (1927).](https://doi.org/10.1007/bf02952517)

### Rooted-tree actions make the Grigorchuk group residually finite

**Remember:** Acting on the infinite binary tree restricts cleanly to every finite level, separating every nontrivial element.

*True by definition.* Rank \#4383. MSC 20E26 (Residual properties and generalizations; residually finite groups), 20E08, 20F50. arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Grigorchuk group is the group of automorphisms of the infinite rooted binary tree generated by four automorphisms a, b, c, d. Here a swaps the two subtrees below the root, and b, c, d act on the left and right subtrees by the rules b = (a, c), c = (a, d) and d = (1, b).

**Problem.** The Grigorchuk group is residually finite: every nontrivial element survives in some finite quotient.

**How the definition helps.** Restricting to the first n levels of the tree is a homomorphism into the finite group of automorphisms of that finite tree. A nontrivial automorphism moves some vertex, which lies at some finite level n, so the element survives in that finite quotient. The same argument works for every group that acts faithfully on a rooted tree with finite levels; a description by generators and relations, which cannot be finite for this group, would not show it. The work moves into the properties that the definition does not give for free, such as that the group is infinite and that every element has order a power of 2.

**Wikipedia:** [Grigorchuk group](https://en.wikipedia.org/wiki/Grigorchuk_group). It says: “The groups Aut(T\[n\]) are finite and for every nontrivial g in G there exists n such that”

**Sources:**

- [R. I. Grigorchuk, On Burnside's problem on periodic groups, Functional Analysis and Its Applications 14 (1980).](https://doi.org/10.1007/bf01078416)

### Bass–Serre trees put finite subgroups of amalgams into vertex factors

**Remember:** Every finite group acting without inversions on a tree fixes a vertex, conjugating it into a vertex group.

*True by definition.* Rank \#9721. MSC 20E08 (Groups acting on trees), 20E06. arXiv math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Bass–Serre tree of a graph of groups with fundamental group G is a tree on which G acts without flipping an edge, with the given graph as quotient. The stabilizers of its vertices are exactly the conjugates of the vertex groups. For an amalgamated product A ∗<sub>C</sub> B, the vertices are the cosets gA and gB and the edges are the cosets gC.

**Problem.** Every finite subgroup of the fundamental group of a graph of groups is conjugate into a vertex group. For example, SL<sub>2</sub>(ℤ) ≅ ℤ/4 ∗<sub>ℤ/2</sub> ℤ/6, so every element of finite order in SL<sub>2</sub>(ℤ) has order 1, 2, 3, 4 or 6.

**How the definition helps.** A finite subgroup F has a finite orbit of vertices, the finite subtree that this orbit spans has a centre (the middle of a longest path), and F fixes this centre (our own). The centre is a vertex or the midpoint of an edge, and no edge is flipped, so F fixes a vertex and lies in a conjugate of a vertex group (our own). The usual algebraic proof works with normal forms and cyclically reduced words (our own). The work moves into constructing the Bass–Serre tree and proving that it is a tree.

**Wikipedia:** [Bass–Serre theory](https://en.wikipedia.org/wiki/Bass%E2%80%93Serre_theory), [Serre's property FA](https://en.wikipedia.org/wiki/Serre%27s_property_FA). It says: “If F ≤ G is a finite subgroup then F is conjugate in G to a subgroup of some vertex group A<sub>v</sub>.”

**Sources:**

- [J.-P. Serre, Trees, Springer (1980; translation of Arbres, amalgames, SL<sub>2</sub>, Astérisque 46, 1977)](https://doi.org/10.1007/978-3-642-61856-7)

### Universal central extensions exist if and only if a group is perfect

**Remember:** Requiring a unique map to every central extension rules out nontrivial abelianization, singling out perfect groups.

*Makes the theorem clean to state or prove.* Rank \#4368. MSC 20E22 (Extensions, wreath products, and other compositions of groups), 20J05. arXiv math.GR. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A central extension of G is a surjection E → G whose kernel lies in the centre of E. It is universal if it has exactly one map over G to every other central extension of G.

**Problem.** A group has a universal central extension exactly when it is perfect, that is, equal to its commutator subgroup. For a finite perfect group, this extension is unique up to isomorphism and perfect, with kernel the Schur multiplier H₂(G, ℤ).

**How the definition helps.** Let p: U → G be universal, and let f be a homomorphism from U to an abelian group A. Then u ↦ (p(u), 0) and u ↦ (p(u), f(u)) both map U to the central extension G × A, so f = 0 (our own). So U and G are perfect, and for perfect G = F/R with F free, \[F,F\]/\[F,R\] is universal with kernel H₂(G, ℤ) by Hopf’s formula. Two universal extensions map uniquely to each other, so they are isomorphic (our own).

**Wikipedia:** [Schur multiplier](https://en.wikipedia.org/wiki/Schur_multiplier), [Perfect group](https://en.wikipedia.org/wiki/Perfect_group). It says: “It is also called more briefly a universal central extension, but note that there is no largest central extension, as the direct product of G and an abelian group form a central extension of G of arbitrary size.”

**Sources:**

- [I. Schur, Über die Darstellung der endlichen Gruppen durch gebrochen lineare Substitutionen, Journal für die reine und angewandte Mathematik 127 (1904) 20–50](https://doi.org/10.1515/crll.1904.127.20)

### Free groupoids prove Nielsen–Schreier without covering spaces

**Remember:** Lifting a subgroup of F(S) to a covering free groupoid and contracting a spanning tree yields a free basis at once.

*True by definition.* Rank \#4847. MSC 20E05 (Free nonabelian groups), 18B40. arXiv math.GR, math.AT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The free groupoid on a directed graph has the vertices as objects and the reduced paths as arrows. A path may use edges backwards, and a reduced path has no edge next to its own reverse. The vertex group at a vertex is the group of reduced loops at that vertex.

**Problem.** Every subgroup H of a free group is free. If H has finite index n in a free group of finite rank k, then H has rank nk − n + 1.

**How the definition helps.** The vertex group of a connected graph is free, with one generator for each edge outside a spanning tree (our own). Apply this to the coset graph of H, whose reduced loops at H are exactly the reduced words in H (our own). Its vertices are the right cosets of H, with one edge leaving each coset for each free generator (our own). With n vertices and nk edges, a spanning tree uses n − 1 edges, which leaves nk − n + 1 generators (our own).

**nLab:** [Nielsen-Schreier theorem](https://ncatlab.org/nlab/show/Nielsen-Schreier+theorem). It says: “The second proof is quite similar in spirit but is based on groupoids (another way of viewing homotopy 1-types), and has the advantage that it circumvents the point-set topology considerations inherent to covering space theory.”

**Sources:**

- [Otto Schreier, Die Untergruppen der freien Gruppen, Abh. Math. Semin. Univ. Hamburg 5 (1927) 161–183](https://doi.org/10.1007/BF02952517)
- [P. J. Higgins, Categories and groupoids, reprint of the 1971 original, Reprints in Theory and Applications of Categories 7 (2005)](http://www.tac.mta.ca/tac/reprints/articles/7/tr7abs.html)

### Pinch-free HNN words prove Britton's lemma and embed the base group

**Remember:** Defining reduced HNN words by forbidding pinches t⁻¹at (a ∈ H) and tbt⁻¹ (b ∈ K) certifies nontriviality and embeds G.

*True by definition.* Rank \#6262. MSC 20E06 (Free products of groups, free products with amalgamation, Higman-Neumann-Neumann extensions, and generalizations). arXiv math.GR. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** In an HNN extension G∗\_α = ⟨G, t \| t⁻¹ht = α(h) (h ∈ H)⟩, a word g₀ t<sup>ε₁</sup> g₁ ⋯ t<sup>εₙ</sup> gₙ (εᵢ = ±1) is reduced (pinch-free) if it contains no subword t⁻¹ h t with h ∈ H and no subword t k t⁻¹ with k ∈ α(H).

**Problem.** Britton's lemma states that every reduced word with n ≥ 1 represents a non-identity element of G∗\_α; in particular, the base group G embeds faithfully into G∗\_α.

**How the definition helps.** With pinches explicitly excluded, a van der Waerden permutation action of G and t on canonical normal forms shows no pinch-free word with t-letters can act as the identity, making injectivity of G → G∗\_α immediate (our own). Verifying that the action on coset-representative normal forms respects t⁻¹ht = α(h) carries the proof (our own).

**Wikipedia:** [HNN extension](https://en.wikipedia.org/wiki/HNN_extension). It says: “A key property of HNN-extensions is a normal form theorem known as Britton's Lemma.”

**Sources:**

- Lyndon &amp; Schupp, Combinatorial Group Theory (1977)

### Serre's fixed-point property FA forbids amalgam and HNN splittings

**Remember:** If every flip-free tree action fixes a vertex, the group cannot act without a global fixed point on a splitting tree.

*True by definition.* Rank \#10846. MSC 20E08 (Groups acting on trees), 20E06. arXiv math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A group has Serre's property FA if every action of it on a tree that flips no edge fixes a vertex. The Bass–Serre tree of an amalgamated product G = A ∗<sub>C</sub> B has the cosets gA and gB as vertices and the cosets gC as edges, where gC joins gA to gB. The group G acts on it by left multiplication.

**Problem.** A group with property FA is not an amalgamated product A ∗<sub>C</sub> B with C ≠ A and C ≠ B, and it is not an HNN extension. A subgroup with property FA of any amalgamated product A ∗<sub>C</sub> B lies in a conjugate of A or of B.

**How the definition helps.** A subgroup H with FA fixes a vertex gA or gB of the Bass–Serre tree, and the stabilizer of gA is gAg<sup>-1</sup>, so H lies in a conjugate of a factor (our own). If H is the whole group, then A or B is the whole group, which forces C = B or C = A (our own). An HNN extension maps onto ℤ by sending the stable letter to 1, and ℤ translates a line with no fixed vertex (our own). The work moves into proving that the coset graph is a tree, which is the normal form theorem for amalgamated products.

**Wikipedia:** [Serre's property FA](https://en.wikipedia.org/wiki/Serre%27s_property_FA), [Bass–Serre theory](https://en.wikipedia.org/wiki/Bass%E2%80%93Serre_theory). It says: “if G is contained in an amalgamated product then it is contained in one of the factors”

**Sources:**

- [J.-P. Serre, Amalgames et points fixes, Proceedings of the Second International Conference on the Theory of Groups, Lecture Notes in Mathematics 372 (1974), 633–640](https://doi.org/10.1007/978-3-662-21571-5_67)
- [J.-P. Serre, Trees, Springer (1980; translation of Arbres, amalgames, SL<sub>2</sub>, Astérisque 46, 1977)](https://doi.org/10.1007/978-3-642-61856-7)

### Free Burnside quotients F<sub>m</sub> / F<sub>m</sub><sup>n</sup> frame bounded torsion as a variety

**Remember:** Modding out all n-th powers from F<sub>m</sub> produces the universal m-generator exponent-n group B(m, n) to test finiteness.

*True by definition.* Rank \#4137. MSC 20E10 (Quasivarieties and varieties of groups), 20F50. arXiv math.GR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The free Burnside group B(m, n) is the quotient F<sub>m</sub> / F<sub>m</sub><sup>n</sup> of the rank-m free group by the verbal subgroup generated by all n-th powers x<sup>n</sup>.

**Problem.** Every m-generator group of exponent dividing n is a quotient of B(m, n), reducing Burnside's bounded-exponent problem to whether B(m, n) is finite—true for n ∈ {2, 3, 4, 6}, false for all sufficiently large odd or even n (Novikov–Adian; Ivanov), while Zelmanov proved the restricted Burnside quotient R(m, n) is always finite.

**How the definition helps.** Because B(m, n) is relatively free in the variety defined by the law x<sup>n</sup> = 1, finiteness of B(m, n) is equivalent to every m-generator group of exponent n being finite of uniformly bounded order (our own). Proving B(m, n) infinite for large n requires graded small-cancellation induction, while Zelmanov's solution of the restricted problem uses Lie algebras (our own).

**Wikipedia:** [Burnside problem](https://en.wikipedia.org/wiki/Burnside_problem). It says: “In mathematics, the Burnside problem asks whether a finitely generated group in which every element has finite order must necessarily be a finite group. The problem has many refinements and variants that differ in the additional conditions imposed on the orders of the group elements”

**Sources:**

- Adian, The Burnside Problem and Identities in Groups (1979)

### Inverse limits give profinite completion its unique extension property

**Remember:** Defining Ĝ as the inverse limit of finite quotients extends every map to a profinite group uniquely by continuity.

*True by definition.* Rank \#2597. MSC 20E18 (Limits, profinite groups). arXiv math.GR. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The profinite completion Ĝ of G is the inverse limit of its finite quotients G/N: the families of cosets that agree under the quotient maps. The map η sends g to its family of cosets gN.

**Problem.** Every abstract homomorphism from G to a profinite group extends uniquely to a continuous homomorphism from Ĝ.

**How the definition helps.** A map from G to a finite group factors through some finite quotient G/N, and so through the projection Ĝ → G/N (our own). For a profinite group H, the maps to the finite quotients of H extend compatibly and combine into a continuous map Ĝ → H (our own). The image of η is dense in Ĝ, because finitely many coordinates can be tested in one finite quotient, so the extension is unique (our own).

**Wikipedia:** [Profinite group](https://en.wikipedia.org/wiki/Profinite_group). It says: “The homomorphism η is characterized by the following universal property: given any profinite group H and any continuous group homomorphism f : G → H”

**Sources:** none listed.

### Elementary Nielsen moves generate Aut(Fₙ) like row operations on GLₙ(ℤ)

**Remember:** Defining elementary moves that permute, invert, or multiply one basis generator by another generates all of Aut(Fₙ).

*True by definition.* Rank \#8560. MSC 20E36 (Automorphisms of infinite groups), 20E05. arXiv math.GR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An elementary Nielsen transformation of a free basis (x₁, …, xₙ) of Fₙ either swaps two generators, replaces one xᵢ by xᵢ⁻¹, or replaces one xᵢ by xᵢx<sub>j</sub> (i ≠ j).

**Problem.** Nielsen's theorem proves that the elementary Nielsen transformations form a finite generating set for Aut(Fₙ), providing a noncommutative analogue of elementary matrices generating GLₙ(ℤ) and yielding a finite presentation of Aut(Fₙ).

**How the definition helps.** Given any free basis (w₁, …, wₙ) of Fₙ, greedy length-reducing elementary moves shrink the total word length ∑ \|wᵢ\| until no cancellation remains (a Nielsen-reduced basis); because a Nielsen-reduced basis of Fₙ itself must consist of single letters up to sign and order, the moves bring every automorphism back to the identity (our own). Bounding the cancellation patterns of triple products carries the proof (our own).

**Wikipedia:** [Nielsen transformation](https://en.wikipedia.org/wiki/Nielsen_transformation). It says: “Given a finite basis of a free group Fn, the corresponding set of elementary Nielsen transformations forms a finite generating set of Aut(Fn).”

**Sources:**

- Lyndon &amp; Schupp, Combinatorial Group Theory (1977)

### The Bruhat–Tits tree makes torsion-free discrete subgroups of SL₂(ℚ<sub>p</sub>) free

**Remember:** Discrete torsion-free subgroups of SL₂(ℚ<sub>p</sub>) act freely on its lattice tree, hence are free by Bass–Serre theory.

*True by definition. Confidence: medium.* Rank \#3875. MSC 20E08 (Groups acting on trees), 22E40, 20G25. arXiv math.GR, math.NT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The tree of SL<sub>2</sub>(ℚ<sub>p</sub>) has as vertices the ℤ<sub>p</sub>-lattices in ℚ<sub>p</sub><sup>2</sup> (the ℤ<sub>p</sub>-spans of bases) up to scaling, and two classes are joined by an edge when they have representatives M′ ⊂ M with M/M′ of order p. The group SL<sub>2</sub>(ℚ<sub>p</sub>) acts on this graph by moving lattices.

**Problem.** Every torsion-free discrete subgroup of SL<sub>2</sub>(ℚ<sub>p</sub>) is a free group (Ihara's theorem). Torsion-free means that only the identity has finite order.

**How the definition helps.** The stabilizer of a vertex is compact, so a discrete subgroup Γ meets it in a finite group, and this group is trivial when Γ is torsion-free (our own). SL<sub>2</sub>(ℚ<sub>p</sub>) also flips no edge, so Γ acts freely on the tree, and a group that acts freely on a tree is free. The work moves into proving that the lattice graph is a tree, and into the Bass–Serre theorem on free actions.

**Wikipedia:** [Lattice (discrete subgroup)](https://en.wikipedia.org/wiki/Lattice_%28discrete_subgroup%29), [Building (mathematics)](https://en.wikipedia.org/wiki/Building_%28mathematics%29). It says: “a subgroup of Aut(T) is discrete if and only if all vertex stabilisers are finite groups.”

**Sources:**

- [Y. Ihara, On discrete subgroups of the two by two projective linear group over p-adic fields, Journal of the Mathematical Society of Japan 18 (1966), 219–235](https://doi.org/10.2969/jmsj/01830219)
- [J.-P. Serre, Trees, Springer (1980; translation of Arbres, amalgames, SL<sub>2</sub>, Astérisque 46, 1977)](https://doi.org/10.1007/978-3-642-61856-7)

### Cyclic subnormal factors make polycyclic groups Noetherian and f.p.

**Remember:** Requiring a finite subnormal series with cyclic quotients passes down to subgroups, making every subgroup finitely generated.

*True by definition.* Rank \#8211. MSC 20E15 (Chains and lattices of subgroups, subnormal subgroups), 20F16. arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A group G is polycyclic if it admits a finite subnormal series 1 = G₀ ⊴ G₁ ⊴ ⋯ ⊴ G<sub>n</sub> = G whose successive quotients Gᵢ/G<sub>i−1</sub> are all cyclic.

**Problem.** Polycyclic groups are precisely the solvable groups satisfying the ascending chain condition on subgroups (every subgroup is finitely generated); every polycyclic group is finitely presented, residually finite (Hirsch), and embeds in GL<sub>k</sub>(ℤ) (Auslander–Swan).

**How the definition helps.** Intersecting the cyclic-factor series with any subgroup H gives H a subnormal series with cyclic quotients (subgroups of cyclic groups are cyclic), so lifting one generator per factor finitely generates H and gives a finite presentation by induction on length (our own). Embedding polycyclic groups into GL<sub>k</sub>(ℤ) carries the deep algebraic work (our own).

**Wikipedia:** [Polycyclic group](https://en.wikipedia.org/wiki/Polycyclic_group). It says: “In mathematics, a polycyclic group is a solvable group that satisfies the maximal condition on subgroups (that is, every subgroup is finitely generated). Polycyclic groups are finitely presented, which makes them interesting from a computational point of view.”

**Sources:**

- Segal, Polycyclic Groups (1983)

### Dyadic piecewise-linear maps make Thompson's T and V finitely presented simple

**Remember:** Representing homeomorphisms by finite dyadic tree-pair diagrams builds the first finitely presented infinite simple groups.

*True by definition.* Rank \#8009. MSC 20E32 (Simple groups), 20F05. arXiv math.GR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Thompson's groups F ⊂ T ⊂ V consist of piecewise-linear bijections of \[0, 1\], the circle S¹, and the Cantor set whose slopes are powers of 2 and whose breakpoints are dyadic rationals.

**Problem.** Thompson proved that T and V (and the commutator subgroup \[F, F\]) are infinite simple groups, with T and V being the first known examples of finitely presented infinite simple groups.

**How the definition helps.** Every element is encoded by a finite pair of rooted binary trees describing how dyadic intervals are mapped; tree-pair moves yield a finite presentation directly, while shrinking support into any small dyadic interval lets Epstein's simplicity lemma generate the whole group from conjugates of any non-identity element (our own). Verifying finite presentation and the structure of F' carries the combinatorial work (our own).

**Wikipedia:** [Thompson groups](https://en.wikipedia.org/wiki/Thompson_groups). It says: “All three Thompson groups are infinite but finitely presented. The groups T and V are (rare) examples of infinite but finitely-presented simple groups.”

**Sources:**

- Cannon, Floyd &amp; Parry, Introductory notes on Richard Thompson's groups (1996)

### Compact totally disconnected profinite groups keep closed subgroups profinite

**Remember:** Characterizing profinite groups as compact, Hausdorff, totally disconnected makes closed subgroups profinite by topology.

*True by definition.* Rank \#2075. MSC 20E18 (Limits, profinite groups), 22C05, 54H11. arXiv math.GR. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A profinite group is a compact, Hausdorff, totally disconnected topological group, where totally disconnected means that its only nonempty connected subsets are points.

**Problem.** Every closed subgroup of a profinite group is profinite.

**How the definition helps.** A closed subset of a compact space is compact, and every subspace of a Hausdorff, totally disconnected space is Hausdorff and totally disconnected (our own). The work moves into the theorem that these groups are exactly the inverse limits of finite discrete groups.

**Wikipedia:** [Profinite group](https://en.wikipedia.org/wiki/Profinite_group). It says: “Every closed subgroup of a profinite group is itself profinite; the topology arising from the profiniteness agrees with the subspace topology.”

**Sources:** none listed.

### Products of Stallings graphs prove Howson's intersection theorem

**Remember:** Taking the fiber product of two finite folded Stallings graphs gives a finite graph recognizing H ∩ K.

*True by definition.* Rank \#5721. MSC 20E05 (Free nonabelian groups), 20E07. arXiv math.GR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The product of two graphs with edges labelled by X has as vertices the pairs (u, v) of one vertex from each graph. It has an edge labelled x from (u, v) to (u′, v′) whenever the first graph has an edge labelled x from u to u′ and the second has one from v to v′. It is applied to Stallings graphs: the Stallings graph of a finitely generated subgroup H of F(X) is a finite graph, with at most one edge of each label leaving and entering each vertex, whose reduced closed paths at a base vertex read exactly the reduced words in H.

**Problem.** In a free group, the intersection of two finitely generated subgroups is finitely generated (Howson's theorem). That is, free groups have the Howson property.

**How the definition helps.** A word labels a closed path at the pair of base vertices in the product exactly when it labels closed paths at the base vertices of both graphs. So in the product of the Stallings graphs of H and K, the reduced closed paths at the base pair read exactly H ∩ K (our own). The product of two finite graphs is finite, so H ∩ K has finite rank (our own). The work moves into the theorem that a Stallings graph reads its subgroup exactly.

**Wikipedia:** [Howson property](https://en.wikipedia.org/wiki/Howson_property), [John R. Stallings](https://en.wikipedia.org/wiki/John_R._Stallings). It says: “The property is named after Albert G. Howson who in a 1954 paper established that free groups have this property.”

**Sources:**

- [A. G. Howson, On the intersection of finitely generated free groups, Journal of the London Mathematical Society 29 (1954), 428–434](https://doi.org/10.1112/jlms/s1-29.4.428)
- [J. R. Stallings, Topology of finite graphs, Inventiones Mathematicae 71 (1983), 551–565](https://doi.org/10.1007/BF02095993)

### Cyclic squaring relations kill every finite quotient of Higman's group

**Remember:** Cyclic squaring relations aᵢ⁻¹aᵢ₊₁aᵢ = aᵢ₊₁² force the least prime of any finite quotient to divide itself minus 1.

*True by definition.* Rank \#11238. MSC 20E32 (Simple groups), 20E26. arXiv math.GR. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Higman's group is the finitely presented group H = ⟨a, b, c, d \| a⁻¹ba = b², b⁻¹cb = c², c⁻¹dc = d², d⁻¹ad = a²⟩.

**Problem.** Higman proved that H is an infinite finitely presented group with no nontrivial finite quotients (hence not residually finite); quotienting H by a maximal proper normal subgroup produces a finitely generated infinite simple group.

**How the definition helps.** In any nontrivial finite quotient, if p is the smallest prime dividing the orders of the four images, a relation x⁻¹yx = y² with ord(y) divisible by p forces ord(x) to be divisible by the multiplicative order of 2 mod p, which divides p − 1 and yields a smaller prime factor—contradiction (our own). Showing H itself is infinite splits H as an amalgam of two iterated Baumslag–Solitar HNN extensions (our own).

**Wikipedia:** [Higman group](https://en.wikipedia.org/wiki/Higman_group). It says: “In mathematics, the Higman group, introduced by Graham Higman (1951), was the first example of an infinite finitely presented group with no nontrivial finite quotients. The quotient by the maximal proper normal subgroup is a finitely generated infinite simple group.”

**Sources:**

- Higman, A finitely generated infinite simple group (1951)

### Residual finiteness makes every finitely generated group Hopfian

**Remember:** Finite generation bounds maps to each finite group F, so residual finiteness forces every self-surjection to be injective.

*True by definition. Confidence: medium.* Rank \#9641. MSC 20E26 (Residual properties and generalizations; residually finite groups), 20E36. arXiv math.GR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A group is residually finite if every element other than the identity has a nonidentity image in some finite quotient. It has the Hopf property if every surjective homomorphism from the group to itself is injective, hence an isomorphism.

**Problem.** Every finitely generated residually finite group has the Hopf property.

**How the definition helps.** Let φ be a surjection of the group onto itself, and F a finite group. Precomposition with φ maps the set of homomorphisms to F into itself injectively (our own). Finite generation makes this set finite, so precomposition is onto, and every homomorphism to F kills the kernel of φ (our own). Residual finiteness then makes the kernel of φ trivial (our own).

**Paper or page:** [Chasing finite shadows of infinite groups through geometry](https://arxiv.org/abs/2504.11684v1). It says: “If a finitely generated group Γ is residually finite, then it has the Hopf property, i.e. every epimorphism φ∶Γ→Γ is an isomorphism.”

**Sources:**

- [Martin R. Bridson, Chasing finite shadows of infinite groups through geometry, arXiv:2504.11684v1 (2025)](https://arxiv.org/abs/2504.11684v1)

### Completing Stallings graphs to coverings proves Marshall Hall

**Remember:** Extending partial letter-bijections on a finite folded graph embeds any f.g. subgroup as a finite-index free factor.

*True by definition. Confidence: medium.* Rank \#7281. MSC 20E05 (Free nonabelian groups), 20E26, 57M10. arXiv math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A finite folded graph labelled by X is the same thing as a finite set of vertices with one partial injection for each letter x in X: the edges labelled x send some vertices to distinct vertices. The Stallings graph of a finitely generated subgroup H of F(X) is such a graph. It is a finite covering of the graph with one vertex and one loop for each letter exactly when every partial injection is a permutation.

**Problem.** (Marshall Hall) Every finitely generated subgroup H of a free group F of finite rank is a free factor of a subgroup of finite index in F. Moreover, free groups are subgroup separable: every finitely generated subgroup is an intersection of subgroups of finite index.

**How the definition helps.** Every partial injection of a finite set extends to a permutation of the same set, and extending each one adds edges until the Stallings graph is a finite covering, whose group K has finite index (our own). A spanning tree of the Stallings graph is still a spanning tree of the covering, so a free basis of H is part of a free basis of K (our own). For separability, given g outside H, first attach the path that reads g, which does not return to the base vertex, and then complete, so that K does not contain g (our own). The work moves into the correspondence between finite coverings and subgroups of finite index.

**Wikipedia:** [John R. Stallings](https://en.wikipedia.org/wiki/John_R._Stallings). It says: “Most classical results regarding subgroups of free groups acquired simple and straightforward proofs in this set-up”

**Sources:**

- [M. Hall, Coset representations in free groups, Transactions of the American Mathematical Society 67 (1949), 421–432](https://doi.org/10.1090/S0002-9947-1949-0032642-4)
- [J. R. Stallings, Topology of finite graphs, Inventiones Mathematicae 71 (1983), 551–565](https://doi.org/10.1007/BF02095993)

### Local nilpotency creates a unique Hirsch–Plotkin radical in every group

**Remember:** Relaxing nilpotency to every f.g. subgroup being nilpotent survives arbitrary unions, creating a largest normal radical.

*True by definition.* Rank \#7537. MSC 20E25 (Local properties of groups), 20F18. arXiv math.GR. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A group G is locally nilpotent if every finitely generated subgroup of G is nilpotent. The Hirsch–Plotkin radical of an arbitrary group is the subgroup generated by all its normal locally nilpotent subgroups.

**Problem.** The Hirsch–Plotkin theorem proves that in any group G (even without finiteness conditions), the product of all normal locally nilpotent subgroups is itself locally nilpotent, giving the unique maximal normal locally nilpotent subgroup generalizing the Fitting subgroup.

**How the definition helps.** Because any finite subset of the generated product lies inside the product of finitely many normal locally nilpotent subgroups, the question reduces by induction to two normal factors M, N and then to finitely generated subgroups where Fitting's theorem applies (our own). Showing that the commutator subgroup of two finitely generated subgroups stays finitely generated in the normal product carries the technical step (our own).

**Wikipedia:** [Locally nilpotent](https://en.wikipedia.org/wiki/Locally_nilpotent). It says: “an algebra or group is locally nilpotent if and only if every finitely generated subalgebra or subgroup is nilpotent. The subgroup generated by the normal locally nilpotent subgroups is called the Hirsch–Plotkin radical”

**Sources:**

- Robinson, A Course in the Theory of Groups (1996)

### Stallings folded graphs turn free-group membership into reading a path

**Remember:** Folding edges with matching labels yields a finite automaton whose base loops read every word in H ≤ F(X).

*True by definition.* Rank \#10057. MSC 20E05 (Free nonabelian groups), 20F10, 05C25. arXiv math.GR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** An X-labelled directed graph is folded if no two edges with the same label share a start or share an end. The Stallings graph of a finitely generated subgroup H ≤ F(X) is the finite folded based graph obtained from generator loops by merging same-label edges until folded; its reduced base loops read exactly H.

**Problem.** A reduced word w lies in a finitely generated subgroup H of a free group exactly when w labels a closed path at the base vertex of the Stallings graph of H. So membership in H is decidable, and the test takes one step for each letter of w once the graph is built.

**How the definition helps.** In a folded graph a word has at most one path to follow from the base vertex, so the test is to read w and see whether the path exists and returns to the base (our own). The work moves into two facts. Folding ends in the same graph whatever the order of the folds. That graph is the core of the covering graph that belongs to H, so its reduced closed paths at the base read exactly the elements of H.

**Wikipedia:** [John R. Stallings](https://en.wikipedia.org/wiki/John_R._Stallings). It says: “Stallings subgroup graphs can also be viewed as finite-state automata”

**Sources:**

- [J. R. Stallings, Topology of finite graphs, Inventiones Mathematicae 71 (1983), 551–565](https://doi.org/10.1007/BF02095993)
- [I. Kapovich and A. Myasnikov, Stallings foldings and subgroups of free groups, Journal of Algebra 248 (2002), 608–668](https://doi.org/10.1006/jabr.2001.9033)

### Finite f.g. subgroups keep locally finite groups closed under extensions

**Remember:** Requiring every finitely generated subgroup to be finite keeps locally finite groups closed under extensions.

*True by definition.* Rank \#10001. MSC 20E25 (Local properties of groups), 20F50. arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A group G is locally finite if every finitely generated subgroup of G is finite.

**Problem.** Schmidt's theorem proves that an extension of a locally finite group by a locally finite group is again locally finite, and the Hall–Kulatilaka–Kargapolov theorem shows every infinite locally finite group contains an infinite abelian subgroup.

**How the definition helps.** Given a finitely generated subgroup H of an extension 1 → N → G → Q → 1, its image in Q is finite, so H ∩ N has finite index in H and is therefore finitely generated by Schreier's lemma, hence finite since N is locally finite (our own). By contrast, Golod–Shafarevich groups are finitely generated infinite torsion groups, showing why local finiteness is the right extension-closed property (our own).

**Wikipedia:** [Locally finite group](https://en.wikipedia.org/wiki/Locally_finite_group). It says: “A locally finite group is a group for which every finitely generated subgroup is finite.”

**Sources:**

- Kegel &amp; Wehrfritz, Locally Finite Groups (1973)

### Conjugacy separability makes the conjugacy problem decidable

**Remember:** Separating non-conjugates in finite quotients lets parallel conjugator and quotient searches decide conjugacy.

*True by definition.* Rank \#11652. MSC 20E45 (Conjugacy classes for groups), 20F10. arXiv math.GR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A group G is conjugacy separable if whenever two elements x, y ∈ G are not conjugate in G, there exists a finite quotient G/N in which the images xN and yN remain non-conjugate.

**Problem.** Mostowski's theorem proves that every finitely presented conjugacy separable group has a solvable conjugacy problem (covering free, polycyclic, surface, and right-angled Artin groups).

**How the definition helps.** Run two searches in parallel: one enumerates all words z ∈ G checking if zxz⁻¹ = y in the finite presentation, while the other enumerates homomorphisms from the finite presentation onto finite groups checking whether the images are non-conjugate; conjugacy separability guarantees one search terminates (our own). Proving conjugacy separability for concrete classes like polycyclic groups (Formanek–Remeslennikov) carries the hard work (our own).

**Wikipedia:** [Conjugacy problem](https://en.wikipedia.org/wiki/Conjugacy_problem). It says: “In abstract algebra, the conjugacy problem for a group G with a given presentation is the decision problem of determining, given two words x and y in G, whether or not they represent conjugate elements of G.”

**Sources:**

- Mostowski, On the decidability of some problems in special classes of groups (1966)

### Complete normal subgroups always split off as direct factors

**Remember:** When N has trivial center and only inner automorphisms, conjugation projects G onto N with kernel C<sub>G</sub>(N).

*True by definition.* Rank \#9747. MSC 20E22 (Extensions, wreath products, and other compositions of groups). arXiv math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A group N is complete if every automorphism of N is conjugation by exactly one element of N. Equivalently, N has trivial centre and every automorphism is inner.

**Problem.** If a normal subgroup N of G is complete, then G is the direct product of N and the elements that commute with N.

**How the definition helps.** Each g in G acts on the normal subgroup N by an automorphism, which completeness writes as conjugation by a unique φ(g) in N (our own). Uniqueness makes φ a homomorphism that is the identity on N, and its kernel is the centralizer C of N. Then g = φ(g)·(φ(g)⁻¹g), and N ∩ C is the trivial centre of N, so G = N × C (our own).

**Wikipedia:** [Complete group](https://en.wikipedia.org/wiki/Complete_group). It says: “If the kernel, N, is a complete group then the extension splits:”

**Sources:** none listed.

### Finite conjugacy classes put FC-group torsion into a locally finite subgroup

**Remember:** Requiring every element to have finite index centralizer makes \[G, G\] periodic and forces all torsion into one subgroup.

*True by definition.* Rank \#12390. MSC 20E34 (General structure theorems for groups), 20E45. arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An FC-group is a group G in which every element x has a finite conjugacy class, equivalently \[G : C<sub>G</sub>(x)\] &lt; ∞ for every x ∈ G.

**Problem.** B. H. Neumann's theorem proves that in any FC-group G, the derived subgroup \[G, G\] is periodic, the elements of finite order form a locally finite normal subgroup T(G), and G/T(G) is torsion-free abelian.

**How the definition helps.** For any finitely generated subgroup H = ⟨x₁, …, x<sub>k</sub>⟩, intersecting the finite-index centralizers C<sub>G</sub>(xᵢ) shows Z(H) has finite index in H; Schur's transfer theorem immediately forces \[H, H\] finite, making torsion elements closed under products and locally finite (our own). Checking that G/Z(G) embeds in a restricted direct product of finite groups gives the full structural picture (our own).

**Wikipedia:** [FC-group](https://en.wikipedia.org/wiki/FC-group). It says: “In mathematics, in the field of group theory, an FC-group is a group in which every conjugacy class of elements has finite cardinality.”

**Sources:**

- Tomkinson, FC-Groups (1984)

### Unrestricted wreath products A Wr H contain every extension of H by A

**Remember:** Forming A<sup>H</sup> ⋊ H with all functions H → A lets any transversal embed every extension of H by A into A Wr H.

*Makes the theorem clean to state or prove.* Rank \#6671. MSC 20E22 (Extensions, wreath products, and other compositions of groups). arXiv math.GR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The unrestricted regular wreath product A Wr H is the semidirect product of the group A<sup>H</sup> of all functions from H to A, multiplied pointwise, by H, which acts by shifting the argument: (h·φ)(g) = φ(h<sup>-1</sup>g).

**Problem.** Krasner–Kaloujnine theorem: if A is a normal subgroup of a group G with quotient H = G/A, then G is isomorphic to a subgroup of A Wr H.

**How the definition helps.** Because every function from H to A is allowed, each element x of G can record how it moves a full set of coset representatives. Choose representatives t<sub>u</sub> of the cosets of A, one for each u in H, and let ψ: G → H be the quotient map; then f<sub>x</sub>(u) = t<sub>u</sub><sup>-1</sup> x t\_{ψ(x)<sup>-1</sup>u} takes values in A, and x ↦ (f<sub>x</sub>, ψ(x)) is an injective homomorphism by a short cancellation. When H is infinite, f<sub>x</sub> can be nontrivial at infinitely many u, so functions of finite support would not be enough for this construction. The work is only this computation.

**Wikipedia:** [Universal embedding theorem](https://en.wikipedia.org/wiki/Universal_embedding_theorem), [Wreath product](https://en.wikipedia.org/wiki/Wreath_product). It says: “is isomorphic to a subgroup of the regular wreath product”

**Sources:**

- [John D. Dixon and Brian Mortimer, Permutation Groups, Graduate Texts in Mathematics 163 (1996).](https://doi.org/10.1007/978-1-4612-0731-3)

### Gromov δ-thin triangles survive quasi-isometry, defining hyperbolic groups

**Remember:** Requiring geodesic triangles to be δ-thin makes hyperbolicity a quasi-isometry invariant independent of generators.

*Makes the theorem clean to state or prove.* Rank \#769. MSC 20F67 (Hyperbolic groups and nonpositively curved groups). arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A finitely generated group is hyperbolic if some Cayley graph for a finite generating set has δ-thin geodesic triangles for some δ ≥ 0. That means each side lies within δ of the union of the other two sides.

**Problem.** Hyperbolicity is independent of the finite generating set. A group is hyperbolic exactly when it acts properly discontinuously and cocompactly by isometries on a proper hyperbolic length space.

**How the definition helps.** Cayley graphs for different finite generating sets are quasi-isometric, and the Morse lemma shows that thin triangles survive this, so the generators do not matter (our own). The Švarc–Milnor lemma makes the group quasi-isometric to any proper length space on which it acts properly discontinuously and cocompactly. Conversely, the group acts this way on its own Cayley graph (our own).

**Wikipedia:** [Hyperbolic group](https://en.wikipedia.org/wiki/Hyperbolic_group), [Quasi-isometry](https://en.wikipedia.org/wiki/Quasi-isometry). It says: “Thus we can legitimately speak of a finitely generated group G being hyperbolic without referring to a generating set.”

**Sources:**

- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8 (1987) 75–263](https://doi.org/10.1007/978-1-4613-9586-7_3)

### Virtually nilpotent matches polynomial growth exactly

**Remember:** Relaxing nilpotence to finite index gives Gromov's exact characterization of finitely generated groups of polynomial growth.

*Makes the theorem clean to state or prove.* Rank \#3264. MSC 20F19 (Generalizations of solvable and nilpotent groups), 20F69. arXiv math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A group is virtually nilpotent if some subgroup of finite index is nilpotent.

**Problem.** A finitely generated group has polynomial growth if and only if it is virtually nilpotent. Polynomial growth means that the number of products of at most n generators is at most a polynomial in n.

**How the definition helps.** Growth does not change on passing to a subgroup of finite index, so an exact description must ignore finite index too. Plain nilpotency fails: the infinite dihedral group has linear growth but is not nilpotent (our own). Wolf's theorem gives polynomial growth for nilpotent groups, and Gromov's theorem gives the converse.

**Wikipedia:** [Virtually](https://en.wikipedia.org/wiki/Virtually), [Gromov's theorem on groups of polynomial growth](https://en.wikipedia.org/wiki/Gromov%27s_theorem_on_groups_of_polynomial_growth). It says: “Gromov's theorem states that the finitely generated groups with polynomial growth are precisely the finitely generated virtually nilpotent groups.”

**Sources:**

- [M. Gromov, Groups of polynomial growth and expanding maps (with an appendix by J. Tits), Publications Mathématiques de l'IHÉS 53 (1981) 53–73](https://doi.org/10.1007/BF02698687)

### Geometric actions make commensurable groups quasi-isometric

**Remember:** Proper, cocompact, isometric actions match a group's Cayley graph to the space (Švarc–Milnor), linking commensurable groups.

*True by definition.* Rank \#1772. MSC 20F65 (Geometric group theory), 51F30. arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An action of a group on a metric space is geometric if it is by isometries, properly discontinuous and cocompact. Properly discontinuous means that each compact set meets only finitely many of its translates, and cocompact means that the quotient is compact. Two groups are abstractly commensurable if they have isomorphic subgroups of finite index.

**Problem.** Abstractly commensurable finitely generated groups are quasi-isometric. A finitely generated group is also quasi-isometric to its quotient by any finite normal subgroup.

**How the definition helps.** A subgroup H of finite index in G acts geometrically on a Cayley graph of G by left multiplication: only the identity fixes a vertex, and there are finitely many orbits of vertices (our own). The Švarc–Milnor lemma says that a group with a geometric action on a proper geodesic space is finitely generated and quasi-isometric to that space, so H is quasi-isometric to G; the work went into this lemma. Quasi-isometry is an equivalence relation, so the chain from G to its finite-index subgroup, to the isomorphic subgroup of G′, and to G′ gives the first claim. For a finite normal subgroup K, the group G acts geometrically on a Cayley graph of G/K, with every vertex stabilizer equal to K (our own).

**Wikipedia:** [Commensurability (group theory)](https://en.wikipedia.org/wiki/Commensurability_%28group_theory%29), [Švarc–Milnor lemma](https://en.wikipedia.org/wiki/%C5%A0varc%E2%80%93Milnor_lemma). It says: “If two groups are (abstractly) commensurable, then they are quasi-isometric.”

**Sources:**

- [C. Druţu and M. Kapovich, Geometric Group Theory, AMS Colloquium Publications 63 (2018)](https://doi.org/10.1090/coll/063)

### Virtually solvable makes the Tits alternative hold for linear groups

**Remember:** Allowing finite index splits every finitely generated linear group cleanly: either virtually solvable or contains F₂.

*Makes the theorem clean to state or prove.* Rank \#5490. MSC 20F19 (Generalizations of solvable and nilpotent groups), 20H20. arXiv math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A linear group, a subgroup of GL(n, k) for a field k, is virtually solvable if some subgroup of finite index is solvable.

**Problem.** Tits (1972): a finitely generated linear group either is virtually solvable or contains a free group on two generators.

**How the definition helps.** Every finite group is virtually solvable, because its trivial subgroup has finite index. Some finite linear groups, such as A₅, are not solvable, yet contain no free group on two generators (our own). So plain solvability would make the alternative false. Tits's theorem supplies a free subgroup on two generators whenever virtual solvability fails (our own).

**Wikipedia:** [Tits alternative](https://en.wikipedia.org/wiki/Tits_alternative), [Amenable group](https://en.wikipedia.org/wiki/Amenable_group), [Virtually](https://en.wikipedia.org/wiki/Virtually). It says: “every subgroup of GL(n,k) with k a field either has a normal solvable subgroup of finite index (and therefore is amenable) or contains the free group on two generators.”

**Sources:**

- [J. Tits, Free subgroups in linear groups, Journal of Algebra 20 (1972) 250–270](https://doi.org/10.1016/0021-8693(72)90058-0)

### Isolating the trivial rep defines Kazhdan's property (T) and finite generation

**Remember:** Isolating the trivial rep in the Fell dual forces almost-invariant vectors to yield fixed ones and finite generation.

*Makes the theorem clean to state or prove.* Rank \#1325. MSC 20F69 (Asymptotic properties of groups), 22D10, 22D55. arXiv math.GR, math.RT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A locally compact group G has Kazhdan's property (T) if the trivial representation is an isolated point in its unitary dual with the Fell topology; equivalently, any unitary representation with almost-invariant vectors has a nonzero invariant vector.

**Problem.** Kazhdan's theorem: every discrete group with property (T) is finitely generated with finite abelianization, and its finite quotients form expander families (Margulis).

**How the definition helps.** Applying the almost-invariant-vector criterion to the direct sum of quasi-regular representations on G/H<sub>i</sub> over finitely generated subgroups H<sub>i</sub> immediately finds a fixed vector, forcing G = H<sub>i</sub> (our own). Proving that SL₃(ℤ) and higher-rank lattices actually have property (T) is Kazhdan's representation-theoretic breakthrough.

**Wikipedia:** [Kazhdan's property (T)](https://en.wikipedia.org/wiki/Kazhdan%27s_property_%28T%29). It says: “In mathematics, a locally compact topological group G has property (T) if the trivial representation is an isolated point in its unitary dual equipped with the Fell topology. Informally, this means that if G acts unitarily on a Hilbert space and has "almost invariant vectors", then it has a nonzero invariant vector.”

**Sources:**

- D. Kazhdan, Connection of the dual space of a group with the structure of its closed subgroups (1967)

### Cayley-graph ends are group invariants driving Stallings's splitting

**Remember:** Counting infinite components left by removing finite balls gives 0, 1, 2, or ∞ ends—with &gt;1 forcing a splitting over finite.

*Makes the theorem clean to state or prove.* Rank \#4729. MSC 20F65 (Geometric group theory), 20E08, 57M07. arXiv math.GR, math.GT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In a locally finite connected graph, two rays define the same end if no finite set of vertices separates their tails. The ends of a finitely generated group are the ends of its Cayley graph for a finite generating set.

**Problem.** Every finitely generated infinite group has one, two or infinitely many ends. A finitely generated group has multiple ends exactly when it splits nontrivially over a finite subgroup as an amalgamated free product or HNN extension.

**How the definition helps.** Ends see a graph only outside finite sets, so they survive the quasi-isometry between Cayley graphs for different finite generating sets (our own). The Freudenthal–Hopf theorem gives the possible counts, and Stallings's theorem matches more than one end with a splitting over a finite subgroup (our own).

**Wikipedia:** [Quasi-isometry](https://en.wikipedia.org/wiki/Quasi-isometry), [Stallings theorem about ends of groups](https://en.wikipedia.org/wiki/Stallings_theorem_about_ends_of_groups). It says: “The ends of a finitely generated group are defined to be the ends of the corresponding Cayley graph; this definition is independent of the choice of a finite generating set.”

**Sources:**

- [H. Freudenthal, Über die Enden diskreter Räume und Gruppen, Commentarii Mathematici Helvetici 17 (1944) 1–38](https://doi.org/10.1007/BF02566233)
- [J. R. Stallings, On torsion-free groups with infinitely many ends, Annals of Mathematics 88 (1968) 312–334](https://doi.org/10.2307/1970577)

### Isotopy classes define mapping class groups matching Out(π₁(Σ))

**Remember:** Quotienting surface homeomorphisms by isotopy defines the discrete group MCG(Σ), matching Out⁺(π₁(Σ)) on closed Σ.

*Makes the theorem clean to state or prove.* Rank \#1040. MSC 20F34 (Fundamental groups and their automorphisms (group-theoretic aspects)), 57K20. arXiv math.GT, math.GR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The mapping class group MCG(Σ) of a surface Σ is the discrete group of orientation-preserving self-homeomorphisms of Σ modulo isotopy (homotopy through homeomorphisms).

**Problem.** Dehn–Nielsen–Baer theorem: for a closed orientable surface Σ of genus g ≥ 1, the natural map MCG(Σ) → Out⁺(π₁(Σ)) is an isomorphism, and MCG(Σ) is generated by finitely many Dehn twists.

**How the definition helps.** Killing continuous deformations collapses the infinite-dimensional homeomorphism group to a discrete algebraic invariant that acts cleanly on π₁(Σ) up to inner automorphisms (our own). Realizing every outer automorphism of π₁(Σ) by an actual homeomorphism is the topological core of Dehn–Nielsen–Baer.

**Wikipedia:** [Mapping class group](https://en.wikipedia.org/wiki/Mapping_class_group). It says: “In mathematics, in the subfield of geometric topology, the mapping class group is an important algebraic invariant of a topological space. Briefly, the mapping class group is a certain discrete group corresponding to symmetries of the space. The mapping class groups of surfaces have been heavily studied, and are sometimes called Teichmüller modular groups.”

**Sources:**

- B. Farb and D. Margalit, A Primer on Mapping Class Groups (2012)

### Følner sequences turn amenability into a vanishing boundary-to-volume ratio

**Remember:** Finite sets Fₙ with \|gFₙ △ Fₙ\|/\|Fₙ\| → 0 equate amenability with vanishing Cheeger constant and no spectral gap.

*Makes the theorem clean to state or prove.* Rank \#5492. MSC 20F69 (Asymptotic properties of groups), 43A07. arXiv math.GR, math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Følner sequence for a countable group G is a sequence of nonempty finite subsets Fₙ ⊆ G such that \|gFₙ △ Fₙ\| / \|Fₙ\| → 0 as n → ∞ for every g ∈ G.

**Problem.** Følner's theorem: a countable group G is amenable (admits a left-invariant finitely additive probability measure) if and only if it possesses a Følner sequence, linking amenability directly to isoperimetry and Kesten's random-walk criterion.

**How the definition helps.** Taking any weak-\* cluster point of the uniform probability measures on Fₙ immediately produces a left-invariant mean on ℓ<sup>∞</sup>(G) (our own). The converse—extracting finite Følner sets from an abstract Banach-limit mean via Hahn–Banach and Namioka's trick—is the subtle direction.

**Wikipedia:** [Følner sequence](https://en.wikipedia.org/wiki/F%C3%B8lner_sequence). It says: “Given a group G that acts on a countable set X, a Følner sequence for the action is a sequence of finite subsets F<sub>1</sub>, F<sub>2</sub>, … of X which exhaust X and which "don't move too much" when acted on by any group element. If a group has a Følner sequence with respect to its action on itself, the group is amenable.”

**Sources:**

- E. Følner, On groups with full Banach mean value (1955)

### Defining Gromov boundaries via quasi-geodesic rays makes ∂G a QI invariant

**Remember:** Using bounded-distance quasi-geodesic rays instead of geodesics makes ∂G invariant under quasi-isometry.

*True by definition.* Rank \#1553. MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20F65, 51F30. arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A quasi-geodesic ray in a metric space X is a map from \[0, ∞) into X that changes distances by at most a fixed factor and a fixed additive error. The Gromov boundary of a proper geodesic hyperbolic space X is the set of quasi-geodesic rays in X, where two rays are identified when each stays within a bounded distance of the other. Two boundary points are close when rays from a base point that represent them stay close for a long time.

**Problem.** A quasi-isometry between proper geodesic hyperbolic spaces induces a homeomorphism between their Gromov boundaries. So the boundary ∂G of a hyperbolic group G is the same for every Cayley graph, and for every proper geodesic space on which G acts properly discontinuously and cocompactly by isometries.

**How the definition helps.** A quasi-isometry sends quasi-geodesic rays to quasi-geodesic rays and keeps bounded distances bounded, so it induces a map of boundaries by definition, and a quasi-inverse gives the inverse map (our own). With geodesic rays alone this fails, because the image of a geodesic ray is only a quasi-geodesic ray (our own). The work goes into the Morse lemma: every quasi-geodesic ray stays near a geodesic ray, so this boundary agrees with the boundary built from geodesic rays or from the Gromov product. The same lemma makes the induced map continuous (our own).

**Wikipedia:** [Hyperbolic metric space](https://en.wikipedia.org/wiki/Hyperbolic_metric_space), [Gromov boundary](https://en.wikipedia.org/wiki/Gromov_boundary), [Quasi-isometry](https://en.wikipedia.org/wiki/Quasi-isometry). It says: “A quasi-isometry between two hyperbolic spaces X, Y induces a homeomorphism between the boundaries.”

**Sources:**

- [É. Ghys and P. de la Harpe (eds.), Sur les groupes hyperboliques d'après Mikhael Gromov, Progress in Mathematics 83, Birkhäuser (1990)](https://doi.org/10.1007/978-1-4684-9167-8)
- [M. Coornaert, T. Delzant and A. Papadopoulos, Géométrie et théorie des groupes, Lecture Notes in Mathematics 1441, Springer (1990)](https://doi.org/10.1007/BFb0084913)
- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8, Springer (1987) 75–263](https://doi.org/10.1007/978-1-4613-9586-7_3)

### Growth functions up to rescaling are independent of generating sets

**Remember:** Comparing ball counts up to linear argument rescaling turns polynomial and exponential growth into group invariants.

*True by definition.* Rank \#6636. MSC 20F69 (Asymptotic properties of groups), 20F65. arXiv math.GR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a finite symmetric generating set, the growth function counts the elements that are products of at most n generators. Two growth functions a and b are equivalent if a(n) ≤ b(Cn) and b(n) ≤ a(Cn) for some integer C ≥ 1 and all n ≥ 0. So a constant rescaling of the radius does not matter.

**Problem.** The equivalence class of the growth function does not depend on the finite generating set. So polynomial growth, its degree, and exponential growth are properties of the group itself.

**How the definition helps.** Each generator in one finite set is a word of length at most C in the other set (our own). So each ball of radius n for one set lies in the ball of radius Cn for the other, which gives both inequalities. Rescaling n by C keeps polynomial degree and exponential growth (our own).

**Wikipedia:** [Word metric](https://en.wikipedia.org/wiki/Word_metric), [Growth rate (group theory)](https://en.wikipedia.org/wiki/Growth_rate_%28group_theory%29). It says: “The bilipschitz equivalence of word metrics implies in turn that the growth rate of a finitely generated group is a well-defined isomorphism invariant of the group, independent of the choice of a finite generating set.”

**Sources:**

- [J. Milnor, A note on curvature and fundamental group, Journal of Differential Geometry 2 (1968) 1–7](https://doi.org/10.4310/jdg/1214501132)

### Residual finiteness lets parallel search decide the word problem

**Remember:** Separating nontrivial elements in finite quotients lets f.p. residually finite groups decide w = 1.

*Rules out counterexamples.* Rank \#6221. MSC 20F10 (Word problems, other decision problems, connections with logic and automata (group-theoretic aspects)), 20E26. arXiv math.GR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A group is residually finite if every nonidentity element has nonidentity image in some finite quotient.

**Problem.** A finitely presented residually finite group has an algorithm to decide if a word in its generators is the identity.

**How the definition helps.** Residual finiteness gives every nonidentity word a finite witness, so both answers can be found by search (our own). One search derives consequences of the relators; the other tries maps to finite groups until one keeps the word. Boone's finitely presented group with unsolvable word problem is therefore not residually finite (our own).

**nLab:** [residually finite group](https://ncatlab.org/nlab/show/residually+finite+group). It says: “The intersection of all normal subgroups N ⊂ G of finite index \[G : N\] ∈ ℕ is trivial.”

**Wikipedia:** [Residually finite group](https://en.wikipedia.org/wiki/Residually_finite_group). It says: “Finitely presented residually finite groups have a solvable word problem”

**Sources:** none listed.

### CAT(0) circumcenters give CAT(0) groups finitely many finite-subgroup classes

**Remember:** Proper cocompact CAT(0) actions fix a unique circumcenter per finite orbit, bounding finite subgroup classes.

*True by definition.* Rank \#9635. MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20F65. arXiv math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A group G acts geometrically on a metric space X if it acts by isometries, properly (each point has a ball B around it with gB ∩ B ≠ ∅ for only finitely many g ∈ G) and cocompactly (some compact set K has G·K = X). A CAT(0) group is a group that acts geometrically on a CAT(0) space, a geodesic space whose triangles are no fatter than flat triangles with the same side lengths.

**Problem.** A CAT(0) group has only finitely many conjugacy classes of finite subgroups. So the orders of its finite subgroups are bounded.

**How the definition helps.** A geometric action makes X proper, hence complete, so a finite subgroup H fixes a point x by the Bruhat–Tits fixed point theorem. Cocompactness gives g with g<sup>-1</sup>x in the compact set K, so g<sup>-1</sup>Hg fixes a point of K (our own). Properness leaves only finitely many elements γ with γK ∩ K ≠ ∅, and a finite set has finitely many subsets (our own). The work went into the fixed point theorem, that is, into the uniqueness of circumcentres in complete CAT(0) spaces.

**Wikipedia:** [CAT(0) group](https://en.wikipedia.org/wiki/CAT%280%29_group). It says: “There are finitely many conjugacy classes of finite subgroups in G.”

**Sources:**

- [M. R. Bridson and A. Haefliger, Metric Spaces of Non-Positive Curvature, Grundlehren der mathematischen Wissenschaften 319, Springer, 1999](https://doi.org/10.1007/978-3-662-12494-9)

### Fundamental polygons present every closed surface group with one relator

**Remember:** Pairing edges of a 4g-gon presents π₁(Σ<sub>g</sub>) = ⟨aᵢ, bᵢ \| ∏\[aᵢ, bᵢ\] = 1⟩ and fixes the surface's conformal structure.

*True by definition.* Rank \#6363. MSC 20F34 (Fundamental groups and their automorphisms (group-theoretic aspects)), 57M05. arXiv math.GT, math.GR. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A fundamental polygon of a closed orientable surface Σ<sub>g</sub> (g ≥ 1) is a 4g-sided polygon whose paired boundary edges glue to Σ<sub>g</sub>, presenting π₁(Σ<sub>g</sub>) with 2g generators and the single relator ∏<sub>i=1</sub><sup>g</sup> \[aᵢ, bᵢ\] = 1.

**Problem.** The fundamental polygon encodes both the one-relator fundamental group π₁(Σ<sub>g</sub>) and, via hyperbolic/Euclidean tilings of the universal cover, the conformal uniformization of Σ<sub>g</sub>.

**How the definition helps.** Attaching a single 2-cell along the boundary word reads the Seifert–van Kampen presentation directly off the polygon edges (our own). Constructing a metric polygon whose vertex angles sum to 2π so copies tile ℍ² is where hyperbolic geometry enters.

**Wikipedia:** [Fundamental polygon](https://en.wikipedia.org/wiki/Fundamental_polygon). It says: “In mathematics, a fundamental polygon can be defined for every compact Riemann surface of genus greater than 0. It encodes not only information about the topology of the surface through its fundamental group but also determines the Riemann surface up to conformal equivalence.”

**Sources:**

- W. S. Massey, Algebraic Topology: An Introduction (1967)

### Subwords of reduced expressions define Bruhat order on Coxeter groups

**Remember:** Setting u ≤ v when a reduced word of v contains one of u as a subword matches Schubert cell closures in G/B.

*True by definition.* Rank \#2034. MSC 20F55 (Reflection and Coxeter groups (group-theoretic aspects)), 05E16. arXiv math.GR, math.CO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** In a Coxeter system (W, S), the Bruhat order sets u ≤ v whenever some (equivalently, any) reduced expression for v contains a reduced expression for u as a not-necessarily-contiguous subword.

**Problem.** The subword property characterizes closure inclusions among Schubert varieties in G/B and makes every interval \[u, v\] in a Coxeter group a graded Eulerian poset.

**How the definition helps.** Because the exchange condition implies every reduced word of v yields the exact same subword set, verifying u ≤ v needs only one reduced word instead of searching all reflection chains (our own). Proving equivalence of the subword order, reflection order, and Schubert-variety closure order uses the exchange property and Demazure resolutions.

**Wikipedia:** [Coxeter group](https://en.wikipedia.org/wiki/Coxeter_group). It says: “An element v exceeds an element u in the Bruhat order if some (or equivalently, any) reduced word for v contains a reduced word for u as a substring, where some letters (in any position) are dropped.”

**Sources:**

- A. Björner and F. Brenti, Combinatorics of Coxeter Groups (2005)

### Dehn functions up to equivalence make linear isoperimetry mean hyperbolic

**Remember:** Bounding relator-conjugate area up to linear-affine rescaling characterizes Gromov hyperbolicity by linear Dehn function.

*Makes the theorem clean to state or prove.* Rank \#8082. MSC 20F69 (Asymptotic properties of groups), 20F67. arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The area of a word equal to the identity is the fewest conjugates of relators or their inverses whose product is that word in the free group. The Dehn function D(n) is the largest area of such words of length at most n. Two functions f, g are equivalent if, for some integer C ≥ 1, f(n) ≤ Cg(Cn+C)+Cn+C and g(n) ≤ Cf(Cn+C)+Cn+C for all n.

**Problem.** The equivalence class of the Dehn function depends only on the group, not on the finite presentation; it is even a quasi-isometry invariant. Gromov: a finitely presented group is hyperbolic if and only if its Dehn function is linear.

**How the definition helps.** Changing the finite presentation changes areas by at most a constant factor and lengths by a linear amount, which the equivalence absorbs (our own). Quasi-isometry invariance of the Dehn function gives the same class for quasi-isometric finitely presented groups. Gromov's linear isoperimetric theorem identifies the class of n with hyperbolicity (our own).

**Wikipedia:** [Dehn function](https://en.wikipedia.org/wiki/Dehn_function), [Hyperbolic group](https://en.wikipedia.org/wiki/Hyperbolic_group). It says: “A finitely presented group is word-hyperbolic group if and only if its Dehn function is equivalent to n, that is, if and only if every finite presentation of this group satisfies a linear isoperimetric inequality.”

**Sources:**

- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8 (1987) 75–263](https://doi.org/10.1007/978-1-4613-9586-7_3)
- [M. Dehn, Über unendliche diskontinuierliche Gruppen, Mathematische Annalen 71 (1911) 116–144](https://doi.org/10.1007/BF01456932)

### Gromov's flag link condition makes cube complexes locally CAT(0)

**Remember:** Checking that every vertex link is a flag complex turns nonpositive curvature of cube complexes into a finite local test.

*True by definition.* Rank \#7147. MSC 20F65 (Geometric group theory), 57M07, 53C23. arXiv math.GR, math.GT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A simplicial complex is a flag complex if every finite set of vertices that are pairwise joined by edges spans a simplex. A cube complex is built from unit Euclidean cubes glued along faces by isometries, and the link of a vertex is the complex formed by the corners of the cubes at that vertex. The cube complex is called nonpositively curved when every vertex link is a flag complex.

**Problem.** A connected finite-dimensional cube complex whose vertex links are all flag complexes is aspherical: its universal cover is a CAT(0) space, and so is contractible.

**How the definition helps.** Gromov's link condition says that the flag condition is exactly the local CAT(0) condition for the metric in which each cube is a unit Euclidean cube. The metric Cartan–Hadamard theorem then makes the universal cover CAT(0), and CAT(0) spaces are contractible. So a combinatorial test on links replaces a curvature estimate. The work went into Gromov's link condition and into the Cartan–Hadamard theorem.

**Wikipedia:** [Clique complex](https://en.wikipedia.org/wiki/Clique_complex), [Cubical complex](https://en.wikipedia.org/wiki/Cubical_complex). It says: “forms a CAT(0) space if and only if the complex is simply connected and the link of every vertex forms a flag complex”

**Sources:**

- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8, Springer, 1987, 75–263](https://doi.org/10.1007/978-1-4613-9586-7_3)
- [M. R. Bridson and A. Haefliger, Metric Spaces of Non-Positive Curvature, Grundlehren der mathematischen Wissenschaften 319, Springer, 1999](https://doi.org/10.1007/978-3-662-12494-9)

### The Tits reflection representation makes f.g. Coxeter groups residually finite

**Remember:** Defining B(e<sub>s</sub>, e<sub>t</sub>) = −cos(π/m(s,t)) gives a faithful linear action, making f.g. Coxeter groups linear.

*True by definition.* Rank \#9438. MSC 20F55 (Reflection and Coxeter groups (group-theoretic aspects)), 20E26. arXiv math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a Coxeter system (W,S) with Coxeter matrix m(s,t), the Tits representation, also called the canonical representation, acts on the real vector space with basis e<sub>s</sub> (s ∈ S) and symmetric bilinear form B(e<sub>s</sub>,e<sub>t</sub>) = −cos(π/m(s,t)), which is −1 when m(s,t) = ∞. Each generator s acts as the reflection v ↦ v − 2B(e<sub>s</sub>,v)e<sub>s</sub>.

**Problem.** For a Coxeter system (W,S) with S finite, the Tits representation is faithful, so W is isomorphic to a subgroup of GL<sub>n</sub>(ℝ) with n = \|S\|. Hence W is residually finite (Malcev) and has a torsion-free subgroup of finite index (Selberg).

**How the definition helps.** The Tits representation is a second description of W, as a group of real matrices generated by reflections, and Malcev's theorem and Selberg's lemma apply to every finitely generated group of matrices (our own). A short calculation shows that the reflections satisfy s<sup>2</sup> = 1 and (st)<sup>m(s,t)</sup> = 1, so they define a homomorphism from W to GL<sub>n</sub>(ℝ) (our own). The work went into Tits's theorem that this homomorphism is injective, that is, that the two descriptions agree; the proof follows a chamber around the Tits cone.

**Wikipedia:** [Coxeter complex](https://en.wikipedia.org/wiki/Coxeter_complex). It says: “It is a faithful representation of W.”

**Sources:**

- [J. E. Humphreys, Reflection Groups and Coxeter Groups, Cambridge University Press, 1990](https://doi.org/10.1017/CBO9780511623646)

### Van Kampen diagrams turn word area into planar face counts for ℤ²

**Remember:** Tiling a word's boundary with relator faces makes minimal face count give ℤ² a quadratic Dehn function.

*True by definition.* Rank \#4998. MSC 20F06 (Cancellation theory of groups; application of van Kampen diagrams), 20F65, 20F05. arXiv math.GR. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A van Kampen diagram for a word w over a group presentation is a finite, connected and simply connected planar 2-complex with labelled directed edges, in which the boundary reads w and the boundary of each face reads a relator or its inverse. The area of w is the least number of faces in such a diagram.

**Problem.** The group ℤ<sup>2</sup> = ⟨a, b \| aba<sup>-1</sup>b<sup>-1</sup>⟩ has a quadratic Dehn function. The largest area of a word of length at most n that equals 1 is at most n<sup>2</sup>/4, and for n = 4m it is at least m<sup>2</sup>.

**How the definition helps.** Every diagram over this presentation maps, label by label, into the square tiling of the plane, so the area of a word is a count of unit squares (our own). Upper bound: moving a letter a<sup>±1</sup> past an adjacent letter b<sup>±1</sup> adds one square, and sorting a word of length n takes at most n<sup>2</sup>/4 such moves (our own). Lower bound: the boundary of a diagram for a<sup>m</sup> b<sup>m</sup> a<sup>-m</sup> b<sup>-m</sup> maps once around an m × m square, so the diagram must cover each of its m<sup>2</sup> unit squares (our own). The work went into van Kampen's lemma, which says that this area equals the least number of relator conjugates whose product is the word in the free group.

**Wikipedia:** [Dehn function](https://en.wikipedia.org/wiki/Dehn_function), [Van Kampen diagram](https://en.wikipedia.org/wiki/Van_Kampen_diagram). It says: “This fact can be used to show that Area(w) is the smallest number of 2-cells in a van Kampen diagram over (∗) with boundary cycle labelled by w.”

**Sources:**

- [M. R. Bridson, The geometry of the word problem, in Invitations to Geometry and Topology, Oxford University Press (2002) 29–91](https://doi.org/10.1093/oso/9780198507727.003.0002)

### Quasiconvexity makes hyperbolic subgroups f.g., undistorted, and hyperbolic

**Remember:** Keeping Cayley geodesics between H-points within C of H makes H finitely generated, undistorted, hyperbolic.

*True by definition. Confidence: medium.* Rank \#11429. MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20E07, 20F65. arXiv math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A subgroup H of a group G with a finite generating set is quasiconvex if there is a constant C such that every geodesic in the Cayley graph of G between two elements of H stays within distance C of H.

**Problem.** A quasiconvex subgroup H of a hyperbolic group G is finitely generated and itself hyperbolic. It is also quasi-isometrically embedded: on H, each of the word metrics of H and of G is bounded by a linear function of the other.

**How the definition helps.** The constant C turns a geodesic of G into a chain of short steps inside H: along a geodesic from 1 to an element h of H, choose an element of H within C of each vertex. Consecutive choices differ by elements of H of length at most 2C + 1, so these finitely many elements generate H, and the length of h in them is at most its length in G (our own). So the Cayley graph of H is quasi-isometrically embedded in a hyperbolic space, and the Morse lemma makes its geodesic triangles thin (our own). The Morse lemma also shows that in a hyperbolic group quasiconvexity does not depend on the generating set and is equivalent to being quasi-isometrically embedded (our own).

**Wikipedia:** [Hyperbolic metric space](https://en.wikipedia.org/wiki/Hyperbolic_metric_space), [Glossary of Riemannian and metric geometry](https://en.wikipedia.org/wiki/Glossary_of_Riemannian_and_metric_geometry). It says: “A quasi-convex subspace of an hyperbolic space is hyperbolic.”

**Sources:**

- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8, Springer (1987) 75–263](https://doi.org/10.1007/978-1-4613-9586-7_3)
- [É. Ghys and P. de la Harpe (eds.), Sur les groupes hyperboliques d'après Mikhael Gromov, Progress in Mathematics 83, Birkhäuser (1990)](https://doi.org/10.1007/978-1-4684-9167-8)

### The Salvetti complex gives every right-angled Artin group a finite K(G, 1)

**Remember:** Gluing a k-torus per k-clique of Γ builds a finite aspherical Salvetti complex making A\_Γ torsion-free.

*True by definition.* Rank \#7826. MSC 20F36 (Braid groups; Artin groups), 20F65, 57M07. arXiv math.GR, math.GT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a finite graph Γ, the right-angled Artin group A<sub>Γ</sub> has one generator for each vertex and the relation uv = vu for each edge {u,v}. Its Salvetti complex has one vertex, one circle for each generator, and one k-dimensional torus (a k-cube with opposite faces glued) for each set of k pairwise adjacent vertices of Γ.

**Problem.** For every finite graph Γ, the Salvetti complex is an aspherical space with fundamental group A<sub>Γ</sub>, and A<sub>Γ</sub> is torsion-free. The dimension of the complex and the cohomological dimension of A<sub>Γ</sub> both equal the largest number of pairwise adjacent vertices of Γ.

**How the definition helps.** In the link of the single vertex, a set of edge ends spans a simplex exactly when their generators are distinct and pairwise adjacent, which is a condition on pairs, so the link is a flag complex (our own). The squares give exactly the commuting relations, so the fundamental group is A<sub>Γ</sub> (our own). Gromov's link condition and the Cartan–Hadamard theorem then make the universal cover a CAT(0) space on which A<sub>Γ</sub> acts freely, which gives asphericity and, by the Bruhat–Tits fixed point theorem, no torsion. A free abelian subgroup of rank k for each set of k pairwise adjacent vertices gives the lower bound on the cohomological dimension, and the work went into the link condition and the Cartan–Hadamard theorem (our own).

**Wikipedia:** [Artin–Tits group](https://en.wikipedia.org/wiki/Artin%E2%80%93Tits_group). It says: “acts freely and cocompactly on a finite-dimensional CAT(0) cube complex”

**Sources:**

- [R. Charney, An introduction to right-angled Artin groups, Geometriae Dedicata 125 (2007), 141–158](https://doi.org/10.1007/s10711-007-9148-6)

### Wirtinger crossing relations present every knot group from a diagram

**Remember:** Taking arc meridians with crossing conjugacies w gᵢ w⁻¹ = gⱼ presents any knot group and forces abelianization ℤ.

*True by definition.* Rank \#7069. MSC 20F38 (Other groups related to topology or analysis), 57K10. arXiv math.GT, math.GR. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Wirtinger presentation is a finite group presentation whose relators all have the conjugation form w gᵢ w⁻¹ = gⱼ, obtained from a knot diagram by taking one generator per over-arc and one conjugation relation per crossing.

**Problem.** Every knot complement in ℝ³ has a Wirtinger fundamental group presentation, immediately forcing its abelianization H₁(ℝ³ \\ K) to be ℤ.

**How the definition helps.** Abelianizing the conjugation relations w gᵢ w⁻¹ = gⱼ sets every arc generator equal, collapsing the abelianization of any single-component knot group to ℤ in one line (our own). Proving that the diagram's arcs and crossings capture the full 3D complement π₁ is Wirtinger's Seifert–van Kampen calculation.

**Wikipedia:** [Wirtinger presentation](https://en.wikipedia.org/wiki/Wirtinger_presentation). It says: “In mathematics, especially in knot theory, a Wirtinger presentation is a finite presentation where the relations are of the form w g<sub>i</sub> w⁻¹ = g<sub>j</sub> where w is a word in the generators, {g<sub>1</sub>, g<sub>2</sub>, …, g<sub>k</sub>}. Wilhelm Wirtinger observed that the complements of knots in 3-space have fundamental groups with presentations of this form.”

**Sources:**

- D. Rolfsen, Knots and Links (1976)

### Defining real trees as 0-hyperbolic spaces makes hyperbolic ultralimits trees

**Remember:** Defining real trees by 0-hyperbolicity makes rescaled ultralimits of δ-hyperbolic spaces become trees.

*True by definition.* Rank \#6501. MSC 20F65 (Geometric group theory), 53C23, 20E08. arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A real tree is a connected metric space that is 0-hyperbolic: for all points x, y, z, t, the Gromov product satisfies (x, y)<sub>t</sub> ≥ min{(x, z)<sub>t</sub>, (y, z)<sub>t</sub>}, where (x, y)<sub>t</sub> = ½(d(x, t) + d(y, t) − d(x, y)). This is equivalent to the definition as a geodesic space in which every triangle is a tripod.

**Problem.** Every ultralimit of geodesic δ<sub>i</sub>-hyperbolic spaces with δ<sub>i</sub> → 0 is a real tree. In particular, every asymptotic cone of a geodesic hyperbolic space, such as the Cayley graph of a hyperbolic group, is a real tree.

**How the definition helps.** The δ<sub>i</sub>-hyperbolic inequality involves only six distances among four points, so it passes to the ultralimit with constant lim δ<sub>i</sub> = 0, and an ultralimit of geodesic spaces is geodesic, hence connected (our own). For an asymptotic cone, scaling distances by 1/d<sub>i</sub> scales δ to δ/d<sub>i</sub> → 0 (our own). The work moves into the theorem that a connected 0-hyperbolic space is a real tree in the tripod sense.

**Wikipedia:** [Real tree](https://en.wikipedia.org/wiki/Real_tree). It says: “Any ultralimit of a sequence (X<sub>i</sub>) of δ<sub>i</sub>-hyperbolic spaces with δ<sub>i</sub> → 0 is a real tree.”

**Sources:**

- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8, Springer (1987), 75–263](https://doi.org/10.1007/978-1-4613-9586-7_3)

### Positive cones turn left-orderability into a semigroup forcing torsion-freeness

**Remember:** Partitioning G \\ {1} = P ⊔ P⁻¹ by a subsemigroup P encodes left orders and forces left-orderable groups torsion-free.

*True by definition.* Rank \#9573. MSC 20F60 (Ordered groups (group-theoretic aspects)), 06F15. arXiv math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The positive cone P of a left-ordered group (G, ≤) is the set of elements strictly above 1; equivalently, a subset P ⊆ G with P · P ⊆ P and G \\ {1} = P ⊔ P⁻¹, which is bi-invariant iff P is normal under conjugation.

**Problem.** Every left-orderable group is torsion-free and satisfies Kaplansky's zero-divisor conjecture (its group ring R\[G\] over any domain R has no zero divisors).

**How the definition helps.** If g ∈ P, closure under products forces gⁿ ∈ P so gⁿ ≠ 1 for every n ≥ 1; similarly, minimal and maximal support elements cannot cancel in a product of nonzero group-ring elements (our own). Constructing left orders on braid groups or 3-manifold groups requires deep dynamical or Dehornoy arguments.

**Wikipedia:** [Linearly ordered group](https://en.wikipedia.org/wiki/Linearly_ordered_group). It says: “The positive cone G⁺ characterises the order ≤; indeed, by left-invariance we see that g ≤ h if and only if g⁻¹h ∈ G⁺. The left-invariant order ≤ is bi-invariant if and only if it is conjugacy-invariant, that is if g ≤ h then for any x ∈ G we have xgx⁻¹ ≤ xhx⁻¹ as well. This is equivalent to the positive cone being stable under inner automorphisms.”

**Sources:**

- A. Clay and D. Rolfsen, Ordered Groups and Topology (2016)

### Configuration space as classifying space makes braid groups torsion-free

**Remember:** Identifying Bₙ with π₁ of unordered n-point configurations in ℂ gives a finite-dimensional K(Bₙ, 1), barring torsion.

*True by definition.* Rank \#2241. MSC 20F36 (Braid groups; Artin groups), 55R80. arXiv math.GT, math.GR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The braid group Bₙ is the fundamental group of the space of unordered sets of n distinct points in the plane.

**Problem.** Bₙ has no nonidentity element of finite order.

**How the definition helps.** This space is a manifold of dimension 2n with contractible universal cover, so it is a classifying space for Bₙ. A finite cyclic subgroup would then get a 2n-dimensional classifying space from a covering space (our own). A nontrivial finite cyclic group has nonzero integral cohomology in every even positive degree, which this dimension forbids (our own). The universal cover is contractible by the Fadell–Neuwirth fibrations.

**Wikipedia:** [Configuration space (mathematics)](https://en.wikipedia.org/wiki/Configuration_space_%28mathematics%29), [Braid group](https://en.wikipedia.org/wiki/Braid_group). It says: “It follows from this definition and the fact that Confₙ(ℝ²) and UConfₙ(ℝ²) are Eilenberg–MacLane spaces of type K(π,1), that the unordered configuration space of the plane UConfₙ(ℝ²) is a classifying space for the Artin braid group”

**Sources:**

- [Edward Fadell and Lee Neuwirth, Configuration spaces, Mathematica Scandinavica (1962)](https://doi.org/10.7146/math.scand.a-10517)

### Multiplier automata solve automatic-group word problems in O(n²)

**Remember:** Regular normal-form languages with generator multiplier automata decide equality in quadratic time.

*Makes the theorem clean to state or prove.* Rank \#10338. MSC 20F10 (Word problems, other decision problems, connections with logic and automata (group-theoretic aspects)), 20F65, 68Q45. arXiv math.GR, cs.FL. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** An automatic structure on a group G with a finite generating set A, closed under inverses, is a regular language L of words in A, recognized by a finite automaton called the word acceptor, that contains at least one word for each element of G. For each a in A and for a = 1 it also has a finite automaton, called a multiplier, that accepts a pair (w<sub>1</sub>, w<sub>2</sub>) of words of L exactly when w<sub>1</sub> a = w<sub>2</sub> in G.

**Problem.** Every automatic group has word problem solvable in quadratic time: one can decide whether a word of length n is the identity in time proportional to n<sup>2</sup>.

**How the definition helps.** The multipliers are the algorithm. Start from an accepted word for the identity and, for each letter a of the input in turn, run the multiplier for a with its first word fixed to find an accepted word for the next prefix, in time linear in the current word (our own). A pumping argument on the multiplier shows that this word can be chosen at most a constant longer each time, so the n steps take time proportional to n<sup>2</sup>, and the multiplier for 1 then tests whether the last word equals the accepted word for the identity. The work moves into building automatic structures for particular groups, such as hyperbolic groups and braid groups.

**Wikipedia:** [Automatic group](https://en.wikipedia.org/wiki/Automatic_group). It says: “Automatic groups have word problem solvable in quadratic time.”

**Sources:**

- [D. B. A. Epstein, J. W. Cannon, D. F. Holt, S. V. F. Levy, M. S. Paterson and W. P. Thurston, Word Processing in Groups (1992).](https://doi.org/10.1201/9781439865699)

### Archimedean bi-order forces groups acting freely on ℝ to be abelian (Hölder)

**Remember:** A free line action gives an Archimedean bi-order, which Hölder embeds in (ℝ, +), forcing abelianness.

*True by definition.* Rank \#8228. MSC 20F60 (Ordered groups (group-theoretic aspects)), 37C85, 06F15. arXiv math.GR, math.DS. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A linearly ordered group, with its order unchanged by multiplication on both sides, is Archimedean if for any two elements g and h above the identity some power g<sup>n</sup> is above h. For a group acting freely on the real line by homeomorphisms, which means that only the identity fixes a point, put g &lt; h when g(x) &lt; h(x) at a point x.

**Problem.** A group acting freely by homeomorphisms on the real line is abelian: it is isomorphic to a subgroup of the additive group ℝ.

**How the definition helps.** Freeness makes this order well defined and Archimedean, and then Hölder's theorem applies. For g ≠ h the continuous function h(x) − g(x) has no zero, so its sign does not depend on x; every element is increasing, because a decreasing homeomorphism of the line has a fixed point, and so the order is unchanged by multiplication on both sides (our own). If g is above the identity and g<sup>n</sup> &lt; h for all n, the bounded increasing sequence g<sup>n</sup>(x) converges to a fixed point of g, which is impossible (our own). The work goes into Hölder's theorem that every Archimedean group is isomorphic, as an ordered group, to a subgroup of ℝ, which also gives commutativity.

**Wikipedia:** [Archimedean group](https://en.wikipedia.org/wiki/Archimedean_group). It says: “It follows from this that every Archimedean group is necessarily an abelian group: its addition operation must be commutative.”

**Sources:**

- [A. Navas, Groups of Circle Diffeomorphisms, Chicago Lectures in Mathematics, University of Chicago Press, 2011](https://doi.org/10.7208/chicago/9780226569505.001.0001)

### Iterated commutator vanishing defines Engel groups and finite nilpotence

**Remember:** Requiring \[…\[x, y\], …, y\] = 1 defines Engel groups, which are nilpotent when finite and locally nilpotent if bounded.

*Makes the theorem clean to state or prove.* Rank \#12524. MSC 20F45 (Engel conditions), 20F18. arXiv math.GR. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** An element x of a group is n-Engel if the n-fold iterated commutator \[…\[\[x, y\], y\], …, y\] equals 1 for every y, and a group is Engel (or n-Engel) if every element satisfies the Engel (or n-Engel) condition.

**Problem.** Zorn's theorem shows every finite Engel group is nilpotent, while Zelmanov's theorem proves every finitely generated n-Engel group of bounded degree is locally nilpotent (via Engel Lie algebras).

**How the definition helps.** Replacing global nilpotency class with a two-variable commutator identity makes the condition checkable on 2-generator subgroups and directly transferable to the associated Lie ring (our own). Going from local Engel identities to global nilpotence in infinite bounded-Engel groups is Zelmanov's landmark theorem.

**Wikipedia:** [Engel group](https://en.wikipedia.org/wiki/Engel_group). It says: “In mathematics, an element x of a Lie group or a Lie algebra is called an n-Engel element, named after Friedrich Engel, if it satisfies the n-Engel condition that the repeated commutator \[...\[\[x,y\],y\], ..., y\] with n copies of y is trivial (where \[x, y\] means xyx⁻¹y⁻¹ or the Lie bracket). Every nilpotent group or Lie algebra is Engel.”

**Sources:**

- M. Zorn, Nilpotency of finite groups (1936)

### Markov properties make triviality, finiteness, and abelianness undecidable

**Remember:** Pairing one witness with P and one group embedding in no P-group makes all Markov properties undecidable by Adyan–Rabin.

*Makes the theorem clean to state or prove.* Rank \#10614. MSC 20F10 (Word problems, other decision problems, connections with logic and automata (group-theoretic aspects)), 03D40. arXiv math.GR, math.LO. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A property P of finitely presented groups is a Markov property when it is preserved by isomorphism, some finitely presented group A\_+ has P, and some finitely presented group A\_- embeds in no finitely presented group with P.

**Problem.** Adian–Rabin theorem: for a Markov property P, no algorithm decides from a finite presentation whether the group it defines has P. So no algorithm decides whether a finitely presented group is trivial, finite, abelian, nilpotent, solvable, free or torsion-free.

**How the definition helps.** The concept turns seven undecidability results into seven two-line checks of one hypothesis. In each case A\_+ is the trivial group: for trivial and finite take A\_- = ℤ, for abelian, nilpotent and solvable take A\_- a free group of rank 2, and for free and torsion-free take A\_- = ℤ/2 (our own choices, except for finite). The work moves into the Adian–Rabin theorem, which reduces to the Novikov–Boone theorem by amalgamated products and HNN extensions.

**Wikipedia:** [Adian–Rabin theorem](https://en.wikipedia.org/wiki/Adian%E2%80%93Rabin_theorem). It says: “For example, being a finite group is a Markov property: We can take A\_+ to be the trivial group and we can take A\_- to be the infinite cyclic group ℤ.”

**Sources:**

- [Michael O. Rabin, Recursive unsolvability of group theoretic problems, Annals of Mathematics 67 (1958).](https://doi.org/10.2307/1969933)

### Ordered configurations split pure braid groups into iterated free factors

**Remember:** Realizing Pₙ as π₁ of ordered planar points forgets one point to split 1 → Fₙ₋₁ → Pₙ → Pₙ₋₁ → 1.

*True by definition.* Rank \#4948. MSC 20F36 (Braid groups; Artin groups), 55R80. arXiv math.GT, math.GR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The pure braid group Pₙ is the fundamental group of the space of ordered lists of n distinct points in the plane.

**Problem.** For n ≥ 2, the sequence 1 → Fₙ₋₁ → Pₙ → Pₙ₋₁ → 1 splits. Here Fₙ₋₁ is the free group on n − 1 generators.

**How the definition helps.** Forgetting the last point maps this space onto the space for n − 1 points, and each fibre is a plane with n − 1 punctures. This map is a Fadell–Neuwirth fibration whose fibre has fundamental group Fₙ₋₁, which gives the exact sequence (our own). It has a section that adds a new point on the real axis, one unit to the right of every existing point. The section splits the map on fundamental groups and kills the connecting map from π₂ of the base (our own).

**Wikipedia:** [Braid group](https://en.wikipedia.org/wiki/Braid_group). It says: “Pure braid groups fit into a short exact sequence 1 → Fₙ₋₁ → Pₙ → Pₙ₋₁ → 1. This sequence splits and therefore pure braid groups are realized as iterated semi-direct products of free groups.”

**Sources:**

- [Edward Fadell and Lee Neuwirth, Configuration spaces, Mathematica Scandinavica (1962)](https://doi.org/10.7146/math.scand.a-10517)

### Forcing all proper nontrivial subgroups to have order p makes Tarski monsters simple

**Remember:** An infinite group whose proper nontrivial subgroups all have order p is automatically simple.

*True by definition.* Rank \#10114. MSC 20F50 (Periodic groups; locally finite groups), 20E32, 20F06. arXiv math.GR. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For a prime p, a Tarski monster is an infinite group in which every subgroup other than the trivial subgroup and the whole group has order p.

**Problem.** Every Tarski monster is simple, and it is generated by any two elements that do not lie in a common subgroup of order p.

**How the definition helps.** The definition leaves no room for a normal subgroup. If N were a nontrivial proper normal subgroup, it would have order p; an element x outside N generates a proper subgroup, since an infinite cyclic group has infinite proper subgroups, so x has order p and N⟨x⟩ is a subgroup with exactly p<sup>2</sup> elements, which is neither p nor infinite. In the same way, two elements in no common subgroup of order p generate a subgroup that is not of order p, so they generate the whole group (our own). The work moves into the existence of Tarski monsters, which Ol'shanskii proved for every prime p &gt; 10<sup>75</sup>.

**Wikipedia:** [Tarski monster group](https://en.wikipedia.org/wiki/Tarski_monster_group). It says: “If G is a Tarski monster group, then G is simple.”

**Sources:**

- [A. Yu. Ol'shanskii, An infinite group with subgroups of prime orders, Mathematics of the USSR-Izvestiya 16 (1981).](https://doi.org/10.1070/im1981v016n02abeh001307)

### Elementary amenable closure isolates the gap to general amenable groups

**Remember:** Closing finite and abelian groups under extensions and unions defines elementary amenable groups and exposes Day's gap.

*Makes the theorem clean to state or prove.* Rank \#12303. MSC 20F19 (Generalizations of solvable and nilpotent groups), 43A07. arXiv math.GR. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** The class of elementary amenable groups is the smallest class of groups containing all finite and abelian groups that is closed under taking subgroups, quotients, group extensions, and directed unions.

**Problem.** Every elementary amenable group is amenable, yet Grigorchuk's group of intermediate growth proves the inclusion is strict.

**How the definition helps.** Because each closure operation preserves amenability, every elementary amenable group is amenable by transfinite induction on its construction hierarchy (our own). Constructing an amenable group outside this class required Grigorchuk's self-similar group of intermediate growth.

**Wikipedia:** [Elementary amenable group](https://en.wikipedia.org/wiki/Elementary_amenable_group). It says: “In mathematics, a group is called elementary amenable if it can be built up from finite groups and abelian groups by a sequence of simple operations that result in amenable groups when applied to amenable groups. Since finite groups and abelian groups are amenable, every elementary amenable group is amenable - however, the converse is not true.”

**Sources:**

- M. M. Day, Amenable semigroups (1957)

### Structure-preserving maps make Aut(M) of any finite algebra algebraic

**Remember:** Writing multiplication preservation as polynomial matrix equations makes Aut(M) of any finite algebra algebraic.

*True by definition.* Rank \#2346. MSC 20F29 (Representations of groups as automorphism groups of algebraic systems), 20G15. arXiv math.GR, math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a finite-dimensional algebra M over a field k, its automorphism group Aut(M) is the group of invertible k-linear transformations preserving the algebra multiplication.

**Problem.** For every finite-dimensional associative, Lie, or nonassociative algebra M over k, Aut(M) is a linear algebraic group over k.

**How the definition helps.** In any basis of M, preserving the structure constants imposes polynomial equations on the matrix entries in GL(M), realizing Aut(M) as a Zariski-closed matrix subgroup by definition (our own). Computing the connected component and structure of Aut(M) for specific algebras (such as octonions giving G₂) is where the rich algebra lies.

**Wikipedia:** [Automorphism group](https://en.wikipedia.org/wiki/Automorphism_group). It says: “When a basis on M is chosen, End(M) is the space of square matrices and End<sub>alg</sub>(M) is the zero set of some polynomial equations, and the invertibility is again described by polynomials. Hence, Aut(M) is a linear algebraic group over k.”

**Sources:**

- A. Borel, Linear Algebraic Groups (1991)

### Word equations make equation solvability over free groups decidable

**Remember:** Formulating equations as word equalities u = v in constants and unknowns makes solvability over free groups decidable.

*Makes the theorem clean to state or prove.* Rank \#11982. MSC 20F70 (Algebraic geometry over groups; equations over groups), 20F10. arXiv math.GR, cs.FL. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A word equation is a formal equality u = v between two words built from an alphabet of constants Σ and unknowns Ξ; a solution assigns constant words to the unknowns making both sides identical.

**Problem.** Makanin's theorem: unlike Diophantine equations over ℤ, the satisfiability problem for systems of word equations in free monoids and free groups is algorithmically decidable.

**How the definition helps.** Separating constants and unknowns into purely combinatorial word equalities exposes exponent-periodicity bounds that terminate search (our own). Proving termination of Makanin's boundary-equation transformations—or Plandowski's PSPACE compression proof—is the intricate core.

**Wikipedia:** [Word equation](https://en.wikipedia.org/wiki/Word_equation). It says: “A word equation is a formal equality E := u = v between a pair of words u and v, each over an alphabet Σ ∪ Ξ comprising both constants (cf. Σ) and unknowns (cf. Ξ). One stark difference is that Diophantine equations have an undecidable solubility problem, whereas the analogous problem for word equations is decidable.”

**Sources:**

- G. S. Makanin, Equations in a free group (1982)

### Small cancellation C′(1/6) makes Dehn's algorithm solve the word problem

**Remember:** Keeping shared pieces below 1/6 of each relator forces every trivial word to hold over half a relator.

*Makes the theorem clean to state or prove.* Rank \#11651. MSC 20F06 (Cancellation theory of groups; application of van Kampen diagrams), 20F10. arXiv math.GR. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Close the cyclically reduced relators under cyclic shifts and inverses. A piece is a nonempty word that begins two distinct relators of this set, so it is where two relators overlap. The condition C′(λ) requires every piece that begins a relator r to have length less than λ\|r\|.

**Problem.** For a C′(1/6) presentation, a freely reduced word equals the identity if and only if Dehn's algorithm reduces it to the empty word. So the word problem is solvable for finite C′(1/6) presentations.

**How the definition helps.** Short overlaps make Greendlinger's lemma apply: every nonempty freely reduced word equal to the identity contains more than half of some relator. Replacing that half by the inverse of the shorter rest keeps the group element and shortens the word. So Dehn's algorithm reaches the empty word exactly for words equal to the identity, and it always stops (our own).

**Wikipedia:** [Small cancellation theory](https://en.wikipedia.org/wiki/Small_cancellation_theory). It says: “Note that the assumption λ ≤ 1/6 implies that (1 − 3λ) ≥ 1/2, so that w contains a subword more than a half of some defining relator.”

**Sources:** none listed.

### Complete rewriting systems assign every element one irreducible word

**Remember:** Terminating confluent rewrite rules reduce every word to one normal form, deciding the word problem.

*True by definition.* Rank \#11287. MSC 20F10 (Word problems, other decision problems, connections with logic and automata (group-theoretic aspects)), 68Q42, 20F05. arXiv math.GR, cs.LO. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A rewriting system for a group is a set of rules u → v between words in the generators and their inverses such that two words are equal in the group exactly when a chain of rule applications, forward or backward, connects them. It is complete when it is terminating, meaning no infinite chain of forward rewrites exists, and confluent, meaning any two chains of forward rewrites from one word can be continued to a common word.

**Problem.** If a group has a finite complete rewriting system, then two words are equal in the group exactly when they rewrite to the same irreducible word. So its word problem is solvable.

**How the definition helps.** Termination gives every word an irreducible form, and confluence makes that form the same for all words that represent the same element (our own). So deciding equality is rewriting and then comparing two strings, and with finitely many rules each step is a finite search. The work moves into finding a complete system, which the Knuth–Bendix completion procedure attempts by adding rules that resolve overlaps; the procedure may run forever.

**Wikipedia:** [Knuth–Bendix completion algorithm](https://en.wikipedia.org/wiki/Knuth%E2%80%93Bendix_completion_algorithm). It says: “When the algorithm succeeds, it effectively solves the word problem for the specified algebra.”

**Sources:**

- [Donald E. Knuth and Peter B. Bendix, Simple word problems in universal algebras, in Computational Problems in Abstract Algebra (1970).](https://doi.org/10.1016/b978-0-08-012975-4.50028-x)

### Homogeneous quasimorphisms are automatically constant on conjugacy classes

**Remember:** Enforcing f(xⁿ) = nf(x) on bounded-defect maps kills conjugation errors, making them class functions.

*Rules out counterexamples.* Rank \#11512. MSC 20F65 (Geometric group theory), 20J06. arXiv math.GR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A quasimorphism is a map f from a group to ℝ that is additive up to a bounded error D: \|f(xy) − f(x) − f(y)\| ≤ D. It is homogeneous if f(xⁿ) = n f(x) for every integer n, so a fixed error vanishes after dividing by n.

**Problem.** Homogeneous quasimorphisms are constant on conjugacy classes. Quasimorphisms without the power condition need not be.

**How the definition helps.** Since (hxh⁻¹)ⁿ = hxⁿh⁻¹ and f(h⁻¹) = −f(h), homogeneity gives \|n f(hxh⁻¹) − n f(x)\| ≤ 2D (our own). Dividing by n and letting n grow gives f(hxh⁻¹) = f(x). Without homogeneity, the indicator of one transposition in S₃ is bounded, hence a quasimorphism, and it separates conjugates (our own).

**Wikipedia:** [Quasimorphism](https://en.wikipedia.org/wiki/Quasimorphism). It says: “It is constant on conjugacy classes”

**Paper or page:** [On conjugation invariant norms, asymptotic cones, metric ultraproducts and contractibility](https://arxiv.org/abs/2203.10889v1). It says: “The homogenisation ψ̄ of a quasimorphism ψ : G → ℝ is a homogeneous quasimorphism.”

**Sources:** none listed.

### Subdirect quotient closure gives every group a unique 𝔉-residual

**Remember:** Requiring G/M, G/N ∈ 𝔉 ⇒ G/(M ∩ N) ∈ 𝔉 gives every finite group a unique smallest normal subgroup with 𝔉-quotient.

*True by definition.* Rank \#12967. MSC 20F17 (Formations of groups, Fitting classes), 20D10. arXiv math.GR. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A formation 𝔉 is a class of groups closed under homomorphic images and subdirect quotients: if G/M and G/N belong to 𝔉, then G/(M ∩ N) belongs to 𝔉.

**Problem.** Every finite group G possesses a unique smallest normal subgroup G<sup>𝔉</sup>, its 𝔉-residual, such that G/G<sup>𝔉</sup> ∈ 𝔉, unifying nilpotent, solvable, and π-group quotients.

**How the definition helps.** Intersecting all normal subgroups N with G/N ∈ 𝔉 stays in 𝔉 by the finite intersection axiom, so existence and uniqueness of the 𝔉-residual hold by definition (our own). Gaschütz's deeper theorem constructs conjugate 𝔉-projectors when 𝔉 is also saturated.

**Wikipedia:** [Formation (group theory)](https://en.wikipedia.org/wiki/Formation_%28group_theory%29). It says: “In group theory, a branch of mathematics, a formation is a class of groups closed under taking images and such that if G/M and G/N are in the formation then so is G/M∩N. Gaschütz (1962) introduced formations to unify the theory of Hall subgroups and Carter subgroups of finite solvable groups.”

**Sources:**

- W. Gaschütz, Zur Theorie der endlichen auflösbaren Gruppen (1963)

### Fox derivatives as augmentation coordinates make Fox's rule automatic

**Remember:** Defining ∂u/∂xᵢ as the (xᵢ − 1)-coordinate in ker(ε) makes Fox's fundamental formula hold at once.

*True by definition. Confidence: medium.* Rank \#12150. MSC 20F05 (Generators, relations, and presentations of groups), 16S34. arXiv math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let F be a free group on generators xᵢ, and let ε: ℤF → ℤ sum the coefficients. The kernel of ε is a free left ℤF-module with basis the elements xᵢ − 1. The Fox derivative ∂u/∂xᵢ of u in ℤF is the coordinate of u − ε(u) at xᵢ − 1 in this basis.

**Problem.** For every element u of ℤF, with ε(u) the sum of its coefficients, u − ε(u) equals the sum over i of (∂u/∂xᵢ)(xᵢ − 1).

**How the definition helps.** The formula only writes u − ε(u) in the basis, so it holds by definition (our own). The work moves to the theorem that the elements xᵢ − 1 form a free left basis of the augmentation ideal (our own).

**nLab:** [Fox derivative](https://ncatlab.org/nlab/show/Fox+derivative). It says: “u − ε(u) 1<sub>F</sub> = ∑ᵢ (∂u/∂xᵢ)(xᵢ − 1)”

**Sources:**

- [Ralph H. Fox, Free Differential Calculus. I: Derivation in the Free Group Ring (1953).](https://doi.org/10.2307/1969736)

### Isoclinism makes the Schur cover of every finite group unique

**Remember:** Matching G/Z(G) and \[G, G\] with their commutator map puts all Schur covers in one isoclinism class.

*Makes the theorem clean to state or prove.* Rank \#11888. MSC 20F12 (Commutator calculus), 20C25. arXiv math.GR, math.RT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Two groups G and H are isoclinic when they have the same commutator table. That is, isomorphisms G/Z(G) ≅ H/Z(H) and \[G, G\] ≅ \[H, H\] match the commutator of two cosets with the commutator of their images.

**Problem.** Every finite group G has Schur covers, central extensions of least order to which every complex projective representation of G lifts. All Schur covers of G are isoclinic, although they need not be isomorphic.

**How the definition helps.** Isoclinism keeps the commutator structure that all Schur covers share and forgets the central part where they can differ (our own). Schur's covering group theorem supplies existence and this comparison. For the Klein four-group, the dihedral and quaternion groups of order eight are two non-isomorphic Schur covers (our own).

**Wikipedia:** [Schur multiplier](https://en.wikipedia.org/wiki/Schur_multiplier), [Isoclinism of groups](https://en.wikipedia.org/wiki/Isoclinism_of_groups). It says: “The Schur cover of a perfect group is uniquely determined up to isomorphism, but the Schur cover of a general finite group is only determined up to isoclinism.”

**Sources:**

- [P. Hall, The classification of prime-power groups, Journal für die reine und angewandte Mathematik 182 (1940) 130–141](https://doi.org/10.1515/crll.1940.182.130)

### Bounded conjugacy class sizes in FC-groups force finite derived subgroups

**Remember:** Bounding conjugacy class sizes uniformly (BFC) forces the commutator subgroup G′ of an FC-group to be finite.

*Rules out counterexamples.* Rank \#12962. MSC 20F24 (FC-groups and their generalizations), 20F12. arXiv math.GR. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An FC-group is a group in which every element has only finitely many conjugates (equivalently, every centralizer C<sub>G</sub>(x) has finite index); it is a BFC-group if conjugacy class sizes are uniformly bounded.

**Problem.** B. H. Neumann's theorem: an FC-group has finite commutator subgroup \[G, G\] if and only if it is a BFC-group, and every finitely generated FC-group is central-by-finite.

**How the definition helps.** Intersecting the finite-index centralizers of finitely many generators immediately puts the center at finite index in any f.g. FC-group (our own). Proving that a uniform class-size bound forces the entire derived subgroup of an infinitely generated group to be finite is Neumann's combinatorial argument.

**Wikipedia:** [FC-group](https://en.wikipedia.org/wiki/FC-group). It says: “In mathematics, in the field of group theory, an FC-group is a group in which every conjugacy class of elements has finite cardinality. The following property is stronger than the property of being FC: every subgroup has finite index in its normal closure.”

**Sources:**

- B. H. Neumann, Groups covered by permutable subsets (1954)

### Presentation deficiency \|S\| − \|R\| forces finite groups to have def(G) ≤ 0

**Remember:** Defining def(G) = max(\|S\| − \|R\|) forces every finite group to have def(G) ≤ 0 and bounds H₂(G, ℤ).

*Makes the theorem clean to state or prove.* Rank \#3656. MSC 20F05 (Generators, relations, and presentations of groups), 20J06. arXiv math.GR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The deficiency of a finite presentation ⟨S \| R⟩ is \|S\| − \|R\|, the number of generators minus the number of relators. The deficiency def(G) of a finitely presented group G is the largest deficiency of its finite presentations.

**Problem.** Every finite group G has deficiency at most 0, and its Schur multiplier H<sub>2</sub>(G, ℤ) can be generated by −def(G) elements.

**How the definition helps.** Making a presentation abelian turns it into linear algebra: the abelianization is ℤ<sup>\|S\|</sup> modulo the subgroup generated by \|R\| vectors, which has rank at least \|S\| − \|R\| (our own). So the deficiency of every presentation is at most the rank of the abelianization, which shows that the maximum exists, and for a finite group that rank is 0. The second bound needs Hopf's formula: with G = F/N for the free group F on S, the abelian group N/\[F, N\] is generated by the \|R\| relators and is the Schur multiplier plus a free abelian group of rank \|S\|, so the multiplier needs at most \|R\| − \|S\| generators (our own).

**Wikipedia:** [Presentation of a group](https://en.wikipedia.org/wiki/Presentation_of_a_group). It says: “The deficiency of a finite group is non-positive.”

**Sources:**

- [D. B. A. Epstein, Finite presentations of groups and 3-manifolds, Quarterly Journal of Mathematics 12 (1961).](https://doi.org/10.1093/qmath/12.1.205)

### Magnus power series make free groups residually nilpotent

**Remember:** Mapping xᵢ ↦ 1 + Xᵢ in noncommuting power series sends the k-th lower central term into degree ≥ k, proving ∩ γₖ(F) = 1.

*Makes the theorem clean to state or prove.* Rank \#7145. MSC 20F14 (Derived series, central series, and generalizations for groups), 20E26, 20E05. arXiv math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Magnus map sends the free group on x<sub>1</sub>, …, x<sub>n</sub> into the units of the ring of power series in noncommuting variables X<sub>1</sub>, …, X<sub>n</sub> by x<sub>i</sub> ↦ 1 + X<sub>i</sub> and x<sub>i</sub><sup>-1</sup> ↦ 1 − X<sub>i</sub> + X<sub>i</sub><sup>2</sup> − …. The lower central series is γ<sub>1</sub> = F and γ<sub>k+1</sub> = \[γ<sub>k</sub>, F\].

**Problem.** Free groups are residually nilpotent: the terms of the lower central series of a free group intersect in the identity, so every nontrivial element survives in some nilpotent quotient.

**How the definition helps.** In power series, a commutator pushes the first nonzero term to a higher degree: if a has no terms of degree below k and b has no constant term, then the commutator of 1 + a and 1 + b is 1 + (ab − ba) + (terms of higher degree), with no terms of degree below k + 1 (our own). By induction the Magnus map sends γ<sub>k</sub> to series of the form 1 + (terms of degree at least k). A nontrivial element maps to 1 plus a series with a nonzero term of some degree d, so it does not lie in γ<sub>d+1</sub>. The work moves into showing that the Magnus map is injective: for a reduced word x<sub>i<sub>1</sub></sub><sup>e<sub>1</sub></sup> ⋯ x<sub>i<sub>r</sub></sub><sup>e<sub>r</sub></sup> with neighbouring letters different, the monomial X<sub>i<sub>1</sub></sub> ⋯ X<sub>i<sub>r</sub></sub> has coefficient e<sub>1</sub> ⋯ e<sub>r</sub>, which is not zero (our own).

**Wikipedia:** [Central series](https://en.wikipedia.org/wiki/Central_series). It says: “In the field of combinatorial group theory, it is an important and early result that free groups are residually nilpotent.”

**Sources:**

- [Wilhelm Magnus, Beziehungen zwischen Gruppen und Idealen in einem speziellen Ring, Mathematische Annalen 111 (1935).](https://doi.org/10.1007/bf01472217)

### Transfinite normal chains define ascendant subgroups closed under intersections

**Remember:** Ordinal-indexed normal chains extend subnormality to ascendant subgroups while staying closed under all intersections.

*True by definition.* Rank \#13078. MSC 20F22 (Other classes of groups defined by subgroup chains), 20E15. arXiv math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A subgroup H of G is ascendant if there is an ordinal-indexed ascending chain H = H₀ ⊴ H₁ ⊴ ⋯ ⊴ H\_α = G (taking unions at limit ordinals) in which every term is normal in its successor.

**Problem.** Arbitrary intersections of ascendant subgroups remain ascendant, so every subgroup of G has a unique minimal ascendant closure (matching subnormal closure in finite groups).

**How the definition helps.** Intersecting an ordinal normal series for each family member termwise along a well-ordered product yields an ascending normal series for the intersection automatically (our own). Showing that joins of ascendant subgroups need not be ascendant requires infinite locally nilpotent counterexamples.

**Wikipedia:** [Ascendant subgroup](https://en.wikipedia.org/wiki/Ascendant_subgroup). It says: “In mathematics, in the field of group theory, a subgroup of a group is said to be ascendant if there is an ascending series starting from the subgroup and ending at the group, such that every term in the series is a normal subgroup of its successor. The series may be infinite. If the series is finite, then the subgroup is subnormal. An arbitrary intersection of ascendant subgroups is ascendant.”

**Sources:**

- D. J. S. Robinson, Finiteness Conditions and Generalized Soluble Groups (1972)

### Comparing dense-sequence images turns line actions into left orders

**Remember:** Left-invariant total orders on countable groups correspond exactly to faithful order-preserving actions on the real line.

*Makes the theorem clean to state or prove.* Rank \#11939. MSC 20F60 (Ordered groups (group-theoretic aspects)), 06F15, 37E05. arXiv math.GR, math.DS. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A left order on a group G is a total order that multiplication on the left preserves: g &lt; h implies fg &lt; fh for all f, g, h in G. Nothing is asked of multiplication on the right. A group is left-orderable when it has a left order.

**Problem.** A countable group is left-orderable if and only if it acts faithfully on the real line by orientation-preserving homeomorphisms.

**How the definition helps.** Invariance on one side is exactly what composing with an increasing map preserves. Given such an action, fix a dense sequence x<sub>1</sub>, x<sub>2</sub>, … in ℝ and set g &lt; h when g(x<sub>i</sub>) &lt; h(x<sub>i</sub>) at the first i where g(x<sub>i</sub>) ≠ h(x<sub>i</sub>); faithfulness, continuity and density make the order total, and applying an increasing map f after g and h keeps each equality and inequality (our own). Invariance on the right can fail, and the full group of such homeomorphisms has no order invariant on both sides (our own). The converse, the dynamical realization, carries the work: one places the countable ordered group in order inside ℝ and extends left multiplication across the gaps.

**Wikipedia:** [Linearly ordered group](https://en.wikipedia.org/wiki/Linearly_ordered_group). It says: “it is known that a countable group is left-orderable if and only if it acts on the real line by homeomorphisms.”

**Sources:**

- [Andrés Navas, On the dynamics of (left) orderable groups, Annales de l'Institut Fourier 60 (2010).](https://doi.org/10.5802/aif.2570)

### Killing the unipotent radical defines reductive groups with one classification

**Remember:** Requiring trivial unipotent radical defines reductive groups, unifying GLₙ, SOₙ, Sp₂ₙ, and tori under Chevalley.

*Rules out counterexamples.* Rank \#237. MSC 20G07 (Structure theory for linear algebraic groups), 20G15, 14L17. arXiv math.RT, math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A connected linear algebraic group G over an algebraically closed field is reductive if its unipotent radical R<sub>u</sub>(G) is trivial (in characteristic 0, equivalently, every rational representation is completely reducible).

**Problem.** Chevalley's theorem: connected reductive groups over an algebraically closed field are classified completely by their root data, independently of characteristic.

**How the definition helps.** Excluding the nilpotent unipotent radical leaves only a central torus and semisimple root subgroups SL₂, making the adjoint action on Lie(G) decompose cleanly into weight spaces (our own). Constructing every group from its root datum over arbitrary fields is Chevalley's existence theorem.

**Wikipedia:** [Reductive group](https://en.wikipedia.org/wiki/Reductive_group). It says: “In mathematics, a reductive group is a type of linear algebraic group over a field. One definition is that a connected linear algebraic group over a perfect field is reductive if it has a representation that has a finite kernel and is semisimple, i.e. is a direct sum of irreducible representations. Claude Chevalley showed that the classification of reductive groups is the same over any algebraically closed field.”

**Sources:**

- T. A. Springer, Linear Algebraic Groups (1998)

### Line-bundle cohomology on G/B builds all irreducibles (Borel–Weil–Bott)

**Remember:** Inducing B-character λ to a line bundle L\_λ on G/B makes H⁰(G/B, L\_λ) realize every finite-dimensional irreducible.

*True by definition.* Rank \#1229. MSC 20G05 (Representation theory for linear algebraic groups), 14M15, 57T15. arXiv math.RT, math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a reductive group G with Borel subgroup B and weight λ: B → 𝔾<sub>m</sub>, the associated equivariant line bundle L(λ) = G ×<sup>B</sup> ℂ\_λ over the flag variety G/B carries a natural G-action on its sheaf cohomology H<sup>i</sup>(G/B, L(λ)).

**Problem.** Borel–Weil–Bott theorem: in characteristic 0, H⁰(G/B, L(λ)) is the irreducible highest-weight representation V(λ) for dominant λ, and for every weight at most one H<sup>i</sup>(G/B, L(λ)) is nonzero.

**How the definition helps.** Realizing representations geometrically as sections on the projective flag variety G/B immediately equips them with a G-action and a unique highest-weight line fixed by B (our own). Identifying the single surviving cohomology degree via the dot action of W is Bott's inductive ℙ¹-fibration argument.

**Wikipedia:** [Borel–Weil–Bott theorem](https://en.wikipedia.org/wiki/Borel%E2%80%93Weil%E2%80%93Bott_theorem). It says: “In mathematics, the Borel–Weil–Bott theorem is a basic result in the representation theory of Lie groups, showing how a family of representations can be obtained from holomorphic sections of certain complex vector bundles, and, more generally, from higher sheaf cohomology groups associated to such bundles.”

**Sources:**

- R. Bott, Homogeneous vector bundles (1957)

### Bruhat double cosets G = ⊔ BwB pave flag varieties with affine cells

**Remember:** Partitioning G into BwB double cosets over W gives G/B an affine Schubert cell paving generalizing LU factorization.

*True by definition.* Rank \#1845. MSC 20G07 (Structure theory for linear algebraic groups), 14M15, 22E46. arXiv math.RT, math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Bruhat decomposition expresses a connected reductive group G with Borel subgroup B and Weyl group W = N<sub>G</sub>(T)/T as the disjoint union G = ⊔<sub>w ∈ W</sub> B w B.

**Problem.** Each Bruhat cell BwB/B in the flag variety G/B is isomorphic to an affine space 𝔸<sup>ℓ(w)</sup>, immediately giving the Poincaré polynomial and cohomology basis of G/B.

**How the definition helps.** Decomposing G/B into disjoint affine cells indexed by W makes the odd cohomology vanish and the Betti numbers count Weyl elements by length automatically (our own). Verifying the BN-pair axioms for a general reductive group relies on rank-1 SL₂ computations.

**Wikipedia:** [Bruhat decomposition](https://en.wikipedia.org/wiki/Bruhat_decomposition). It says: “In mathematics, the Bruhat decomposition (introduced by François Bruhat for classical groups and by Claude Chevalley in general) G = BWB of certain algebraic groups into cells can be regarded as a general expression of the principle of Gauss–Jordan elimination, which generically writes a matrix as a product of an upper triangular and lower triangular matrices—but with exceptional cases.”

**Sources:**

- F. Bruhat, Sur les représentations induites des groupes de Lie (1956)

### Defining Borel subgroups by complete quotient G/B makes conjugacy short

**Remember:** Requiring G/B complete lets Borel's fixed-point theorem find a fixed coset for any solvable subgroup, proving conjugacy.

*True by definition.* Rank \#1342. MSC 20G07 (Structure theory for linear algebraic groups). arXiv math.AG, math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a connected linear algebraic group G over an algebraically closed field, a Borel subgroup is a closed connected solvable subgroup B with G/B complete. A complete variety is the algebraic analogue of a compact space.

**Problem.** Over an algebraically closed field, any two Borel subgroups of a connected linear algebraic group are conjugate.

**How the definition helps.** Another Borel subgroup B′ acts on the complete variety G/B and, being connected and solvable, fixes a coset gB, so B′ ⊆ gBg⁻¹ (our own). Likewise B lies in a conjugate of B′, so the dimensions agree and connectedness gives B′ = gBg⁻¹ (our own). The work goes into the Borel fixed point theorem and into proving that Borel subgroups are the maximal connected solvable subgroups (Milne 18.4 and 18.12).

**nLab:** [Borel subgroup](https://ncatlab.org/nlab/show/Borel+subgroup). It says: “the Borel subgroup B ⊂ G is a solvable connected subgroup such that G/B is a complete (equivalently projective) variety.”

**Sources:**

- [J. S. Milne, Algebraic Groups, version 2.00 (2015), Corollary 18.4 and Theorem 18.12 (§18a–b)](https://www.jmilne.org/math/CourseNotes/iAG200.pdf)

### Multiplicative Jordan–Chevalley splits every element functorially as g<sub>s</sub> g<sub>u</sub>

**Remember:** Splitting g = g<sub>s</sub> g<sub>u</sub> into commuting polynomials in g makes semisimple-unipotent splitting preserved by all morphisms.

*True by definition.* Rank \#1112. MSC 20G07 (Structure theory for linear algebraic groups), 15A21, 14L17. arXiv math.RT, math.AG. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The multiplicative Jordan–Chevalley decomposition writes any element g of a linear algebraic group G over an algebraically closed field uniquely as g = g<sub>s</sub> g<sub>u</sub> = g<sub>u</sub> g<sub>s</sub> with g<sub>s</sub> semisimple and g<sub>u</sub> unipotent.

**Problem.** Because g<sub>s</sub> and g<sub>u</sub> are polynomials in g, the decomposition is intrinsic to G (independent of matrix embedding) and preserved by every homomorphism of linear algebraic groups.

**How the definition helps.** Being polynomials in g forces g<sub>s</sub> and g<sub>u</sub> to stabilize every g-invariant subspace and remain inside G itself, making functoriality across algebraic homomorphisms immediate (our own). Constructing the polynomial witnesses uses the Chinese remainder theorem on primary factors of the minimal polynomial.

**Wikipedia:** [Jordan–Chevalley decomposition](https://en.wikipedia.org/wiki/Jordan%E2%80%93Chevalley_decomposition). It says: “In mathematics, specifically linear algebra, the Jordan–Chevalley decomposition, named after Camille Jordan and Claude Chevalley, expresses a linear operator in a unique way as the sum of two other linear operators which are simpler to understand. Specifically, one part is potentially diagonalisable and the other is nilpotent. The two parts are polynomials in the operator, which makes them behave nicely in algebraic manipulations.”

**Sources:**

- J. E. Humphreys, Linear Algebraic Groups (1975)

### Surjectivity of Lang's map x ↦ x⁻¹σ(x) kills H¹(𝔽<sub>q</sub>, G) over finite fields

**Remember:** Surjectivity of x ↦ x⁻¹F(x) on connected G/𝔽<sub>q</sub> forces H¹(𝔽<sub>q</sub>, G) = 1 and makes geometric conjugacy rational.

*True by definition.* Rank \#5578. MSC 20G40 (Linear algebraic groups over finite fields), 14L15. arXiv math.AG, math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a connected smooth algebraic group G over a finite field 𝔽<sub>q</sub> with Frobenius endomorphism σ, the Lang morphism is L: G → G given by L(x) = x⁻¹ σ(x), whose fiber over 1 is precisely G(𝔽<sub>q</sub>).

**Problem.** Lang–Steinberg theorem: the Lang map L is surjective on G(𝔽̄<sub>q</sub>), so H¹(𝔽<sub>q</sub>, G) vanishes, every G-torsor over 𝔽<sub>q</sub> is trivial, and every connected reductive group over 𝔽<sub>q</sub> is quasi-split.

**How the definition helps.** Because every 1-cocycle of Gal(𝔽̄<sub>q</sub>/𝔽<sub>q</sub>) is determined by its image of Frobenius σ, surjectivity of x ↦ x⁻¹σ(x) immediately expresses every cocycle as a coboundary (our own). Proving surjectivity of L computes that dL is invertible everywhere, making L dominant and finite-étale.

**Wikipedia:** [Lang's theorem](https://en.wikipedia.org/wiki/Lang%27s_theorem). It says: “In algebraic geometry, Lang's theorem, introduced by Serge Lang, states: if G is a connected smooth algebraic group over a finite field 𝔽<sub>q</sub>, then, writing σ : G → G, x ↦ x<sup>q</sup> for the Frobenius, the morphism of varieties G → G, x ↦ x⁻¹σ(x) is surjective. The theorem implies that H¹(𝔽<sub>q</sub>, G) vanishes.”

**Sources:**

- S. Lang, Algebraic groups over finite fields (1956)

### Adelic points G(𝔸<sub>K</sub>) unify all places into one finite double-coset quotient

**Remember:** Forming the restricted product G(𝔸<sub>K</sub>) turns class numbers and quadratic-form genera into finite double-coset counts.

*Makes the theorem clean to state or prove.* Rank \#3930. MSC 20G35 (Linear algebraic groups over adèles and other rings and schemes), 11R56. arXiv math.NT, math.RT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a linear algebraic group G over a global field K, the adelic group G(𝔸<sub>K</sub>) is the restricted topological product of the local groups G(K<sub>v</sub>) over all places v with respect to the compact open subgroups G(𝒪<sub>v</sub>) at almost all finite places.

**Problem.** Borel's finiteness theorem: for every open compact subgroup U ⊂ G(𝔸<sub>K,f</sub>), the double-coset space G(K)\\G(𝔸<sub>K</sub>)/(G(K<sub>∞</sub>) × U) is finite, recovering ideal class groups and genus classes of quadratic forms simultaneously.

**How the definition helps.** Restricted-product topology keeps G(𝔸<sub>K</sub>) locally compact with G(K) embedded discretely, packaging all congruence conditions at once into the single compact open U (our own). Proving finiteness of the double-coset space uses Borel–Harish-Chandra reduction theory.

**Wikipedia:** [Adelic algebraic group](https://en.wikipedia.org/wiki/Adelic_algebraic_group). It says: “For a linear algebraic group, G(𝔸<sub>K</sub>) may be described as the restricted product of the local groups G(K<sub>v</sub>) over all places v of K, with respect to compact open subgroups G(𝒪<sub>v</sub>) at almost all non-archimedean places. Their basic quotients, such as G(K)\\G(𝔸<sub>K</sub>), encode arithmetic information from all completions of K at once.”

**Sources:**

- V. Platonov and A. Rapinchuk, Algebraic Groups and Number Theory (1994)

### Non-abelian Galois cohomology H¹(k, G) classifies twisted forms and torsors

**Remember:** Continuous 1-cocycles mod coboundaries define H¹(k, G), putting twisted k-forms and G-torsors in exact bijection.

*True by definition.* Rank \#431. MSC 20G10 (Cohomology theory for linear algebraic groups), 12G05, 11E72. arXiv math.NT, math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a linear algebraic group G over a field k, the first Galois cohomology pointed set H¹(k, G) = H¹(Gal(k<sup>s</sup>/k), G(k<sup>s</sup>)) consists of continuous 1-cocycles σ ↦ a\_σ modulo coboundary equivalence.

**Problem.** Galois descent identifies H¹(k, Aut(X)) with k-isomorphism classes of twisted k-forms of X, and Hilbert's Theorem 90 reads H¹(k, GLₙ) = 1.

**How the definition helps.** A cocycle a\_σ ∈ Aut(X<sub>k<sup>s</sup></sub>) defines a twisted Galois action on X<sub>k<sup>s</sup></sub> directly, with coboundaries corresponding to k-isomorphisms, making the classification tautological once descent holds (our own). Computing H¹(k, G) over number fields (Kneser–Harder–Chernousov's Hasse principle) is deep arithmetic.

**Wikipedia:** [Galois cohomology](https://en.wikipedia.org/wiki/Galois_cohomology). It says: “In mathematics, Galois cohomology is the study of the group cohomology of Galois modules, that is, the application of homological algebra to modules for Galois groups. Galois cohomology accounts for the way in which taking Galois-invariant elements fails to be an exact functor.”

**Sources:**

- J.-P. Serre, Galois Cohomology (1997)

### Cartan decomposition G = K · exp(𝔭) makes maximal compact subgroups conjugate

**Remember:** Polar-factoring G = K · exp(𝔭) retracts real semisimple groups onto K and makes all maximal compacts conjugate.

*True by definition.* Rank \#2507. MSC 20G20 (Linear algebraic groups over the reals, the complexes, the quaternions), 22E15. arXiv math.RT, math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Cartan decomposition of a connected semisimple real Lie group G splits 𝔤 = 𝔨 ⊕ 𝔭 into the +1 and −1 eigenspaces of a Cartan involution, giving a global diffeomorphism K × 𝔭 → G, (k, X) ↦ k exp(X).

**Problem.** Cartan–Malcev–Iwasawa theorem: every connected semisimple real algebraic group is topologically a product K × ℝ<sup>d</sup>, and all its maximal compact subgroups are conjugate to K.

**How the definition helps.** Because the symmetric space G/K ≅ 𝔭 has nonpositive sectional curvature, every compact subgroup fixes a point in G/K by Cartan's fixed-point theorem, putting it inside a conjugate of K immediately (our own). Constructing a Cartan involution for every real semisimple Lie algebra takes the Killing form.

**Wikipedia:** [Cartan decomposition](https://en.wikipedia.org/wiki/Cartan_decomposition). It says: “In mathematics, the Cartan decomposition is a decomposition of a semisimple Lie group or Lie algebra, which plays an important role in their structure theory and representation theory. It generalizes the polar decomposition or singular value decomposition of matrices.”

**Sources:**

- A. W. Knapp, Lie Groups Beyond an Introduction (2002)

### Tori as diagonalizable subgroups make all maximal tori of GLₙ conjugate

**Remember:** Defining tori as subgroups diagonalizable over k̄ makes maximal tori of GLₙ simultaneously diagonalizable, hence conjugate.

*Makes the theorem clean to state or prove.* Rank \#680. MSC 20G15 (Linear algebraic groups over arbitrary fields), 20G20. arXiv math.GR, math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Over a field k, an algebraic torus is a linear algebraic group that becomes isomorphic to a product of multiplicative groups (k̄×)<sup>r</sup> over an algebraic closure k̄. A maximal torus of a linear algebraic group G is a torus contained in no strictly larger torus of G.

**Problem.** Over an algebraically closed field, any two maximal tori of a linear algebraic group are conjugate. In GL<sub>n</sub>, every maximal torus is the group of all diagonal matrices in some basis, so every maximal torus has dimension n.

**How the definition helps.** The definition turns the theorem for GL<sub>n</sub> into a statement about eigenvectors (our own). A torus in GL<sub>n</sub> is a commuting family of diagonalizable matrices, so it has a common basis of eigenvectors. In that basis the torus lies inside the diagonal group, and a maximal one must equal it. A change of basis is a conjugation, so all maximal tori are conjugate. The work for GL<sub>n</sub> is the fact that the elements of a torus are diagonalizable (our own). For a general group the proof needs the Borel fixed point theorem (our own).

**Wikipedia:** [Linear algebraic group](https://en.wikipedia.org/wiki/Linear_algebraic_group). It says: “any two maximal tori in a group G over an algebraically closed field k are conjugate by some element of G(k).”

**Sources:**

- [A. Borel, Linear Algebraic Groups, 2nd edition, Graduate Texts in Mathematics 126, Springer (1991)](https://doi.org/10.1007/978-1-4612-0941-6)

### Lie–Kolchin makes Borel subgroups of GLₙ exactly the full-flag stabilizers

**Remember:** Maximal connected solvable subgroups of GLₙ triangularize in one basis, matching full-flag stabilizers.

*Makes the theorem clean to state or prove.* Rank \#2970. MSC 20G15 (Linear algebraic groups over arbitrary fields), 14M15. arXiv math.GR, math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Borel subgroup of a linear algebraic group is a maximal subgroup among those that are closed, connected and solvable. For GL<sub>n</sub> the model is the group of invertible upper triangular matrices. These matrices preserve the standard full flag: the line spanned by e<sub>1</sub>, the plane spanned by e<sub>1</sub> and e<sub>2</sub>, and each larger coordinate subspace in turn.

**Problem.** Over an algebraically closed field, the Borel subgroups of GL<sub>n</sub> are exactly the stabilizers of full flags. Each one is the group of upper triangular matrices in some basis, so all are conjugate.

**How the definition helps.** The Lie–Kolchin theorem says that a connected solvable subgroup of GL<sub>n</sub> preserves some full flag. So a Borel subgroup lies inside the stabilizer of a flag. That stabilizer is connected and solvable, so by maximality the Borel subgroup equals it (our own). Conversely, a connected solvable group that contains the upper triangular group preserves some full flag, and the upper triangular group preserves only the standard one, so the larger group is upper triangular too (our own). The work is the Lie–Kolchin theorem, which finds a common eigenvector and uses induction on the dimension.

**Wikipedia:** [Lie–Kolchin theorem](https://en.wikipedia.org/wiki/Lie%E2%80%93Kolchin_theorem), [Borel subgroup](https://en.wikipedia.org/wiki/Borel_subgroup). It says: “the image group ρ(G) is conjugate in GL(n,K) (where n = dim V) to a subgroup of the group T of upper triangular matrices, the standard Borel subgroup of GL(n,K)”

**Sources:**

- [E. R. Kolchin, Algebraic matric groups and the Picard–Vessiot theory of homogeneous linear ordinary differential equations, Ann. of Math. 49 (1948)](https://doi.org/10.2307/1969111)
- [A. Borel, Linear Algebraic Groups, 2nd edition, Graduate Texts in Mathematics 126, Springer (1991)](https://doi.org/10.1007/978-1-4612-0941-6)

### Iwasawa factorization G = KAN generalizes Gram–Schmidt to semisimple groups

**Remember:** Factoring G = KAN into compact K, split abelian A, and unipotent N generalizes QR and computes spherical integrals.

*True by definition.* Rank \#2772. MSC 20G20 (Linear algebraic groups over the reals, the complexes, the quaternions), 22E46. arXiv math.RT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Iwasawa decomposition writes every connected semisimple real Lie group G diffeomorphically as G = K A N, where K is maximal compact, A is a maximal ℝ-split torus, and N is maximal unipotent.

**Problem.** Every element of G factors uniquely as k a n, turning Haar integration on G and principal-series representations into explicit coordinates on K × A × N.

**How the definition helps.** In GLₙ(ℝ), G = KAN is literally Gram–Schmidt orthogonalization (orthogonal × positive diagonal × unitriangular), and in general the restricted root spaces make 𝔤 = 𝔨 ⊕ 𝔞 ⊕ 𝔫 a direct sum of subspaces (our own). Upgrading the Lie algebra sum to a global diffeomorphism uses solvability of AN and compactness of K.

**Wikipedia:** [Iwasawa decomposition](https://en.wikipedia.org/wiki/Iwasawa_decomposition). It says: “In mathematics, the Iwasawa decomposition (aka KAN from its expression) of a semisimple Lie group generalises the way a square real matrix can be written as a product of an orthogonal matrix and an upper triangular matrix (QR decomposition, a consequence of Gram–Schmidt orthogonalization).”

**Sources:**

- K. Iwasawa, On some types of topological groups (1949)

### Complete quotients G/P make every subgroup containing a Borel parabolic

**Remember:** Defining parabolics by completeness of G/P makes the projection G/B → G/P prove every supergroup of B parabolic.

*True by definition.* Rank \#1994. MSC 20G07 (Structure theory for linear algebraic groups), 14M17. arXiv math.AG, math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let G be a connected linear algebraic group over an algebraically closed field. A closed subgroup P is parabolic if the variety G/P is complete, the algebraic analogue of compact. A Borel subgroup is a connected solvable parabolic subgroup.

**Problem.** Over an algebraically closed field, a closed subgroup that contains a Borel subgroup is parabolic. So its quotient is projective.

**How the definition helps.** If B ⊆ P, then G/B maps onto G/P, and the image of a complete variety is complete, so G/P is complete (Milne, proof of Theorem 18.21). The work goes into proving that a maximal connected solvable subgroup has a complete quotient (Milne Theorem 18.12). The step from complete to projective uses Milne 9.39.

**nLab:** [parabolic subgroup](https://ncatlab.org/nlab/show/parabolic+subgroup), [Borel subgroup](https://ncatlab.org/nlab/show/Borel+subgroup). It says: “A minimal (with respect to inclusion) parabolic subgroup of a linear algebraic group is called a Borel subgroup; in fact, given a Borel subgroup B, any closed subgroup P ⊃ B is parabolic. \| This is equivalent, and taken as a definition for arbitrary algebraic groups, to saying that the Borel subgroup B ⊂ G is a solvable connected subgroup such that G/B is a complete (equivalently projective) variety.”

**Sources:**

- [J. S. Milne, Algebraic Groups, version 2.00 (2015), Definition 18.19 and Theorem 18.21 (§18b)](https://www.jmilne.org/math/CourseNotes/iAG200.pdf)

### The rank-8 even unimodular E₈ lattice builds the largest exceptional group

**Remember:** Self-duality of the 240-root even unimodular E₈ lattice builds 248D simple E₈ with trivial center and self-dual type.

*True by definition.* Rank \#1515. MSC 20G41 (Exceptional groups), 17B25. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** E₈ is the largest exceptional simple Lie and linear algebraic group, of rank 8 and dimension 248, governed by the unique rank-8 positive-definite even unimodular root lattice with 240 roots.

**Problem.** E₈ is both simply connected and adjoint (center trivial), its minimal nontrivial representation is its own 248-dimensional adjoint representation, and its root lattice solves the 8-dimensional sphere-packing problem.

**How the definition helps.** Self-duality of the even unimodular E₈ lattice forces the root lattice and weight lattice to coincide, immediately proving that the center of E₈ is trivial and the group is self-dual under Langlands duality (our own). Constructing the Lie bracket signs (cocycle on E₈) and proving Viazovska's optimality are deep.

**Wikipedia:** [E8 (mathematics)](https://en.wikipedia.org/wiki/E8_%28mathematics%29). It says: “In mathematics, E₈ is any of several closely related exceptional simple Lie groups, linear algebraic groups or Lie algebras of dimension 248; the same notation is used for the corresponding root lattice, which has rank 8. The E₈ algebra is the largest and most complicated of these exceptional cases.”

**Sources:**

- J. F. Adams, Lectures on Exceptional Lie Groups (1996)

### Strong approximation collapses adelic SL₂ quotients to classical Γ\\ℍ

**Remember:** Density of SL₂(ℚ) in SL₂(𝔸<sub>f</sub>) collapses every level-K adelic double quotient to one modular curve Γ\\ℍ.

*True by definition.* Rank \#6093. MSC 20G30 (Linear algebraic groups over global fields and their integers), 11F06, 14G35. arXiv math.NT, math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The ring A<sub>f</sub> of finite adeles of ℚ is the set of sequences (x<sub>p</sub>), with one p-adic number x<sub>p</sub> for each prime p, such that x<sub>p</sub> is a p-adic integer for all but finitely many p. The subring Ẑ is the set of sequences with every x<sub>p</sub> a p-adic integer. An algebraic group G over ℚ has strong approximation if G(ℚ) is dense in G(A<sub>f</sub>). Kneser and Platonov proved that this holds when G is semisimple and simply connected and has no simple factor over ℚ whose group of real points is compact. The group SL₂ is the basic example. The group GL₂ does not have strong approximation, because the determinant would make ℚ<sup>×</sup> dense in the units of A<sub>f</sub>, and it is not.

**Problem.** Let ℍ be the upper half-plane, on which SL₂(ℚ) acts by τ ↦ (aτ + b)/(cτ + d). For every compact open subgroup K of SL₂(A<sub>f</sub>), the map τ ↦ \[τ, 1\] is a bijection from Γ\\ℍ onto SL₂(ℚ)\\(ℍ × SL₂(A<sub>f</sub>)/K), where Γ = SL₂(ℚ) ∩ K. For K = SL₂(Ẑ) this gives SL₂(ℤ)\\ℍ. For K the kernel of SL₂(Ẑ) → SL₂(ℤ/N) it gives Γ(N)\\ℍ, where Γ(N) is the group of matrices in SL₂(ℤ) congruent to the identity modulo N. So for SL₂ the adelic quotient is always connected.

**How the definition helps.** Density does all the work in one line. For g in SL₂(A<sub>f</sub>), the coset gK is open, so it contains some q in SL₂(ℚ). Then g lies in qK, and SL₂(A<sub>f</sub>) = SL₂(ℚ)K (our own). So every point \[τ, g\] equals \[q⁻¹τ, 1\]. Two points \[τ, 1\] and \[τ′, 1\] are equal exactly when τ′ = qτ for some q in SL₂(ℚ) ∩ K (our own). A rational matrix whose entries are p-adic integers for every p has integer entries, so SL₂(ℚ) ∩ SL₂(Ẑ) = SL₂(ℤ) (our own). The work is the density. For SL₂ it follows from the density of ℚ in A<sub>f</sub>. The closure of SL₂(ℚ) contains the matrices with rows (1, x), (0, 1) and (1, 0), (x, 1) for every x in A<sub>f</sub>. Over each field ℚₚ these matrices generate SL₂(ℚₚ), and the elements of SL₂(A<sub>f</sub>) that are 1 outside a finite set of primes are dense (our own). For other groups it is the theorem of Kneser and Platonov.

**Wikipedia:** [Approximation in algebraic groups](https://en.wikipedia.org/wiki/Approximation_in_algebraic_groups). It says: “The question asked in strong approximation is whether the embedding of G(k) in G(A<sup>S</sup>) has dense image”

**Sources:**

- [M. Kneser, Strong approximation, in Algebraic Groups and Discontinuous Subgroups, Proc. Sympos. Pure Math. 9, Amer. Math. Soc., 1966](https://doi.org/10.1090/pspum/009/0213361)

### Octonion automorphisms realize the 14-dimensional exceptional group G₂

**Remember:** Defining G₂ = Aut(𝕆) makes its 14-dimensional exceptional structure and 7-dimensional octonion action concrete.

*True by definition.* Rank \#6469. MSC 20G41 (Exceptional groups), 17A35. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The exceptional simple group G₂ (compact or algebraic form) is the automorphism group Aut(𝕆) of the 8-dimensional octonion algebra 𝕆 (equivalently, the stabilizer of a generic spinor in SO(7)).

**Problem.** G₂ is the smallest of the five exceptional simple Lie/algebraic groups, with rank 2, dimension 14, and a faithful 7-dimensional representation on pure imaginary octonions acting transitively on S⁶.

**How the definition helps.** Choosing a Cayley–Dickson triple of orthogonal imaginary unit octonions with the third outside the quaternion subalgebra of the first two picks out G₂ by counting degrees of freedom: 6 + 5 + 3 = 14 (our own). Verifying simplicity and matching the G₂ root system uses the octonion cross product.

**Wikipedia:** [G2 (mathematics)](https://en.wikipedia.org/wiki/G2_%28mathematics%29). It says: “G₂ has rank 2 and dimension 14. It has two fundamental representations, with dimension 7 and 14. The compact form of G₂ can be described as the automorphism group of the octonion algebra or, equivalently, as the subgroup of SO(7) that preserves any chosen particular vector in its 8-dimensional real spinor representation.”

**Sources:**

- J. C. Baez, The octonions (2002)

### Levi subgroups split parabolic subgroups over their unipotent radical

**Remember:** A Levi subgroup L splits P = L ⋊ U uniquely over the unipotent radical U, projecting P/U ≅ L for parabolic induction.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9286. MSC 20G15 (Linear algebraic groups over arbitrary fields), 20G05. arXiv math.GR, math.RT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Let P be a parabolic subgroup of a reductive algebraic group and U its unipotent radical, the largest connected normal unipotent subgroup. A Levi subgroup of P is a closed subgroup L such that every element of P factors uniquely as ℓu with ℓ ∈ L and u ∈ U, giving P = L ⋊ U.

**Problem.** Over any field, the group P of invertible block upper triangular matrices is the semidirect product of its block diagonal subgroup L and its subgroup U with identity diagonal blocks. So P/U is isomorphic to L, a product of smaller general linear groups.

**How the definition helps.** The definition asks for a unique factorization, and for matrices it is one line (our own). Let ℓ be the block diagonal part of p. Then ℓ<sup>−1</sup>p has identity diagonal blocks, so p = ℓu with u in U, and ℓ is determined by p (our own). The map that sends p to its diagonal blocks is a group homomorphism with kernel U, so U is normal (our own). U is the unipotent radical, because the quotient L has no nontrivial connected normal unipotent subgroup (our own). For parabolic subgroups of every reductive group, a Levi subgroup exists in every characteristic, and this splitting is what parabolic induction uses.

**Wikipedia:** [Levi decomposition](https://en.wikipedia.org/wiki/Levi_decomposition). It says: “Levi decomposition of parabolic subgroups of a reductive group is needed to construct a large family of the so-called parabolically induced representations”

**Sources:**

- [A. Borel and J. Tits, Groupes réductifs, Publ. Math. IHÉS 27 (1965)](https://doi.org/10.1007/BF02684375)

### Schur algebras S(n, d) turn GLₙ polynomial reps into finite-dimensional modules

**Remember:** Defining S(n, d) = End<sub>S<sub>d</sub></sub>(V<sup>⊗d</sup>) turns degree-d GLₙ reps into a finite-dimensional algebra linked to S<sub>d</sub>.

*True by definition.* Rank \#11036. MSC 20G43 (Schur and q-Schur algebras), 20C30. arXiv math.RT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Schur algebra S(n, d) over a field k is the finite-dimensional algebra dual to degree-d homogeneous polynomials on Matₙ(k), canonically isomorphic to End<sub>k\[S<sub>d</sub>\]</sub>((kⁿ)<sup>⊗d</sup>) when n ≥ d.

**Problem.** The module category of S(n, d) is equivalent to degree-d polynomial representations of GLₙ(k), and via the Schur functor links modular decomposition numbers of GLₙ and S<sub>d</sub> (Green, James–Erdmann).

**How the definition helps.** Replacing the infinite group GLₙ(k) by the finite-dimensional centralizer algebra S(n, d) makes Krull–Schmidt, highest-weight cellularity, and idempotent truncation to k\[S<sub>d</sub>\] immediately available (our own). Computing modular decomposition matrices of S(n, d) and q-Schur algebras remains a central open problem.

**Wikipedia:** [Schur algebra](https://en.wikipedia.org/wiki/Schur_algebra). It says: “In mathematics, Schur algebras, named after Issai Schur, are certain finite-dimensional algebras closely associated with Schur–Weyl duality between general linear and symmetric groups. They are used to relate the representation theories of those two groups. Their use was promoted by the influential monograph of J. A. Green first published in 1980.”

**Sources:**

- J. A. Green, Polynomial Representations of GLₙ (1980)

### Embedding unipotent groups in unitriangular matrices makes them nilpotent

**Remember:** Realizing a unipotent algebraic group inside upper unitriangular matrices Uₙ makes nilpotence inherited immediately.

*True by definition.* Rank \#7953. MSC 20G07 (Structure theory for linear algebraic groups), 20F18. arXiv math.AG, math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A unipotent algebraic group is one isomorphic to a closed subgroup of the upper triangular matrices with ones on the diagonal.

**Problem.** Every unipotent algebraic group is nilpotent. So its repeated commutators with the whole group end at the identity.

**How the definition helps.** In the group of upper triangular n × n matrices with ones on the diagonal, each commutator with the whole group clears one more superdiagonal (our own). So repeated commutators reach the identity after n − 1 steps, and subgroups inherit this bound (our own). Kolchin's theorem shows that this definition agrees with the one that every element has all eigenvalues equal to one (our own). Milne's Proposition 15.23 gives the subgroup argument.

**Wikipedia:** [Unipotent](https://en.wikipedia.org/wiki/Unipotent). It says: “In particular any unipotent group is a nilpotent group, though the converse is not true”

**Sources:**

- [J. S. Milne, Algebraic Groups, version 2.00 (2015), Proposition 15.23 and 3.28](https://www.jmilne.org/math/CourseNotes/iAG200.pdf)

### Product-formula invariance makes Tamagawa measure independent of the form ω

**Remember:** Multiplying local measures \|ω\|<sub>v</sub> from one global form cancels scalars via the product formula ∏<sub>v</sub> \|c\|<sub>v</sub> = 1.

*True by definition.* Rank \#8833. MSC 20G35 (Linear algebraic groups over adèles and other rings and schemes), 11R56. arXiv math.NT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let G be a semisimple group over a global field k, and let ω be a nonzero invariant top-degree form on G defined over k. The Tamagawa measure on the adelic points of G is the product, over all places v, of the local Haar measures \|ω\|ᵥ. It also includes a standard constant factor that depends only on k.

**Problem.** Replacing ω by cω, for a nonzero c in k, does not change the Tamagawa measure.

**How the definition helps.** Replacing ω by cω multiplies the local measure at v by \|c\|ᵥ, so the product measure changes by ∏ᵥ \|c\|ᵥ (our own). The product formula for normalized absolute values says this product is 1 for nonzero c in k.

**Wikipedia:** [Tamagawa number](https://en.wikipedia.org/wiki/Tamagawa_number). It says: “using the product formula for valuations.”

**Sources:**

- [André Weil, Adeles and Algebraic Groups (1982)](https://doi.org/10.1007/978-1-4684-9156-2)

### Unipotent fixed vectors force irreducible reps to kill the unipotent radical

**Remember:** Unipotent normal subgroups fix a nonzero invariant subspace, so every irreducible representation kills them.

*True by definition. Confidence: medium.* Rank \#9499. MSC 20G05 (Representation theory for linear algebraic groups), 20G15. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Over an algebraically closed field, a matrix is unipotent if all its eigenvalues equal 1. The unipotent radical of a linear algebraic group is its largest connected normal subgroup that consists of unipotent elements. For a group of block upper triangular matrices it is the part with identity diagonal blocks. For 2 × 2 upper triangular matrices it consists of the shear matrices sending (x, y) to (x + by, y).

**Problem.** Let P be a group of invertible block upper triangular matrices and U its unipotent radical. In every irreducible finite-dimensional algebraic representation of P, every element of U acts as the identity. So the irreducible representations of P are those of the block diagonal quotient P/U.

**How the definition helps.** The definition asks for a normal group of unipotent elements, and both words are used (our own). A group of unipotent operators on a nonzero finite-dimensional space has a nonzero fixed vector, so the space of vectors fixed by U is not zero. Because U is normal in P, that space is preserved by P (our own). An irreducible representation has no invariant subspace between zero and the whole space, so U fixes every vector (our own). With only the matrix picture of identity diagonal blocks, one would have to analyse the action entry by entry (our own). The work is the fixed vector theorem, and the fact that an algebraic representation sends unipotent elements to unipotent operators.

**Wikipedia:** [Unipotent](https://en.wikipedia.org/wiki/Unipotent). It says: “if it acts linearly on a finite-dimensional vector space then it has a non-zero fixed vector”

**Sources:**

- [E. R. Kolchin, Algebraic matric groups and the Picard–Vessiot theory of homogeneous linear ordinary differential equations, Ann. of Math. 49 (1948)](https://doi.org/10.2307/1969111)

### Lattices turn the local Cartan decomposition of GLₙ into elementary divisors

**Remember:** Reading GLₙ(𝒦)/GLₙ(𝒪) as 𝒪-lattices turns double cosets into Smith elementary-divisor coweights.

*True by definition.* Rank \#5494. MSC 20G25 (Linear algebraic groups over local fields and their integers), 14M15, 13F10. arXiv math.RT, math.AG. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Let 𝒪 = k\[\[t\]\] and 𝒦 = k((t)). A k-point of the affine Grassmannian of GLₙ is a lattice: a free 𝒪-submodule of rank n in 𝒦ⁿ. The group GLₙ(𝒪) acts on lattices, and its orbits are the relative positions of a lattice and the standard lattice 𝒪ⁿ.

**Problem.** The double cosets of GLₙ(𝒪) on both sides of GLₙ(𝒦) correspond one to one with integer sequences λ₁ ≥ … ≥ λₙ, the dominant coweights of GLₙ. Each double coset contains exactly one diagonal matrix diag(t<sup>λ₁</sup>, …, t<sup>λₙ</sup>) with this ordering.

**How the definition helps.** 𝒪 is a principal ideal domain, so the elementary divisor theorem applies to lattices in 𝒦ⁿ (our own). It gives a basis e₁, …, eₙ of 𝒪ⁿ such that t<sup>λ₁e₁</sup>, …, t<sup>λₙeₙ</sup> is a basis of the lattice. Once points are lattices, this is the double-coset statement (our own). The work is only the elementary divisor theorem; other reductive groups need the Cartan decomposition of Bruhat and Tits (our own).

**Wikipedia:** [Affine Grassmannian](https://en.wikipedia.org/wiki/Affine_Grassmannian). It says: “By choosing a trivialization of E over all of Spec 𝒪, the set of k-points of Gr<sub>G</sub> is identified with the coset space G(𝒦) / G(𝒪).”

**Sources:** none listed.

### Requiring a k-Borel defines quasi-split groups via Galois Dynkin actions

**Remember:** Asking for a k-rational Borel yields a unique quasi-split inner form parametrized by a Galois Dynkin-diagram action.

*Makes the theorem clean to state or prove.* Rank \#8286. MSC 20G15 (Linear algebraic groups over arbitrary fields), 11E72. arXiv math.RT, math.NT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A reductive algebraic group G over a field k is quasi-split if it possesses a Borel subgroup defined over k.

**Problem.** Simply connected quasi-split semisimple groups over k correspond bijectively to continuous actions of Gal(k<sup>s</sup>/k) on the Dynkin diagram, and every reductive k-group is an inner twist of a unique quasi-split one.

**How the definition helps.** A k-rational Borel fixes a canonical pinning up to inner automorphisms, so the absolute Galois group acts directly on the simple roots of the Dynkin diagram (our own). Classifying the remaining anisotropic inner forms uses Galois cohomology H¹(k, G<sub>ad</sub>).

**Wikipedia:** [Quasi-split group](https://en.wikipedia.org/wiki/Quasi-split_group). It says: “In mathematics, a quasi-split group over a field is a reductive group with a Borel subgroup defined over the field. Simply connected quasi-split groups over a field correspond to actions of the absolute Galois group on a Dynkin diagram.”

**Sources:**

- J. Tits, Classification of algebraic semisimple groups (1966)

### Satake diagrams decorate Dynkin diagrams to classify real simple groups

**Remember:** Blackening compact roots and pairing conjugate roots turns Dynkin diagrams into Satake diagrams classifying real forms.

*Makes the theorem clean to state or prove.* Rank \#9775. MSC 20G20 (Linear algebraic groups over the reals, the complexes, the quaternions), 22E46. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Satake diagram is a Dynkin diagram in which certain vertices are blackened (roots vanishing on the maximal split torus) and pairs of white vertices are joined by arrows recording the complex-conjugation involution.

**Problem.** Satake diagrams classify all real forms of complex semisimple Lie algebras and algebraic groups, as well as all Riemannian symmetric pairs (𝔤, 𝔨).

**How the definition helps.** Recording how the Cartan/conjugation involution acts on a well-chosen system of simple roots encodes the real structure in finite combinatorial data (our own). Proving that two real forms with the same Satake diagram are isomorphic requires Araki–Satake's classification of admissible diagrams.

**Wikipedia:** [Satake diagram](https://en.wikipedia.org/wiki/Satake_diagram). It says: “In the mathematical study of Lie algebras and Lie groups, Satake diagrams are a generalization of Dynkin diagrams that classify involutions of root systems that are relevant in several contexts. They were introduced in Satake (1960, p. 109) and were originally used to classify real simple Lie algebras.”

**Sources:**

- I. Satake, On representations and compactifications of symmetric Riemannian spaces (1960)

### Anisotropic local-field tori are exactly those with compact rational points

**Remember:** Requiring no nontrivial K-characters makes a local-field torus T have a compact group of points T(K).

*True by definition. Confidence: medium.* Rank \#6611. MSC 20G25 (Linear algebraic groups over local fields and their integers), 20G15, 14L15. arXiv math.NT, math.GR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let K be a field with separable closure Kˢ. A torus T over K is a group scheme that becomes a product 𝔾ₘʳ of multiplicative groups over Kˢ. Its character group X(T), the group of homomorphisms T → 𝔾ₘ over Kˢ, is a copy of ℤʳ with an action of Gal(Kˢ/K). The characters defined over K are the fixed ones. T is split if every character is defined over K, and anisotropic if only the trivial character is.

**Problem.** Let K be a nonarchimedean local field: complete for a discrete valuation, with finite residue field, such as ℚₚ or 𝔽ₚ((t)). Let T be a torus over K. Then T(K), with the topology of K, is compact exactly when T is anisotropic. For example 𝔾ₘ(K) = K<sup>×</sup> is not compact. The elements of norm 1 in a separable quadratic extension L are the points of an anisotropic torus; they are units of the ring of integers of L and form a compact group.

**How the definition helps.** The characters turn the question into one about valuations (our own proof; the quote covers only characteristic 0). Let T split over a finite Galois extension L with group Γ and valuation w. A point x of T(K) is a homomorphism X(T) → L<sup>×</sup> that commutes with Γ. So w ∘ x is a Γ-fixed homomorphism X(T) → ℤ. If no nonzero character is fixed, no nonzero homomorphism X(T) → ℤ is fixed either (use a Γ-invariant inner product on X(T) ⊗ ℚ). So x takes values in the units of the ring of integers of L, which form a compact group because the residue field is finite, and T(K) is closed in a compact group. Conversely, a fixed character χ ≠ 0 comes with a cocharacter λ : 𝔾ₘ → T over K such that χ ∘ λ is t ↦ tᵐ with m ≠ 0. So χ(T(K)) holds all m-th powers in K<sup>×</sup>, an unbounded set. The work is in the anti-equivalence of tori with Galois lattices.

**Wikipedia:** [Reductive group](https://en.wikipedia.org/wiki/Reductive_group), [Algebraic torus](https://en.wikipedia.org/wiki/Algebraic_torus). It says: “For a connected linear algebraic group G over a local field k of characteristic zero (such as the real numbers), the group G(k) is compact in the classical topology (based on the topology of k) if and only if G is reductive and anisotropic. … A torus is said to be anisotropic if its F-rank is zero.”

**Sources:**

- [A. Borel, Linear Algebraic Groups, second edition, Graduate Texts in Mathematics 126, Springer, 1991](https://doi.org/10.1007/978-1-4612-0941-6)
- [V. Platonov, A. Rapinchuk and I. Rapinchuk, Algebraic Groups and Number Theory, second edition, Cambridge University Press, 2023](https://doi.org/10.1017/9781139017756)

### Functor-of-points Deligne torus makes real characters exact powers of the norm

**Remember:** Defining S(A) = (A ⊗\_ℝ ℂ)<sup>×</sup> makes conjugation swap its two factors, forcing real characters to be \|z\|<sup>2k</sup>.

*True by definition.* Rank \#11230. MSC 20G20 (Linear algebraic groups over the reals, the complexes, the quaternions), 14C30. arXiv math.AG, math.GR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An algebraic group over ℝ is a group that polynomial equations with real coefficients define, so it has a group of points G(A) for every commutative ℝ-algebra A. The multiplicative group G<sub>m</sub> has G<sub>m</sub>(A) = A<sup>×</sup>, the invertible elements of A. The Deligne torus S is the Weil restriction of G<sub>m</sub> from ℂ to ℝ: by definition S(A) = (A ⊗<sub>ℝ</sub> ℂ)<sup>×</sup>. So S(ℝ) = ℂ<sup>×</sup>. In coordinates, S is the group of matrices with rows (a, −b), (b, a) and a² + b² invertible.

**Problem.** The group S(ℂ) is ℂ<sup>×</sup> × ℂ<sup>×</sup>, and the real points z in ℂ<sup>×</sup> are the pairs (z, z̄). A character of S is a homomorphism of algebraic groups from S to G<sub>m</sub>. The characters of S over ℂ are the maps that send z to z<sup>p</sup> z̄<sup>q</sup> for integers p and q. Such a character has real coefficients exactly when p = q. So the characters of S over ℝ are the powers of the norm z z̄.

**How the definition helps.** The definition gives S(ℂ) = (ℂ ⊗<sub>ℝ</sub> ℂ)<sup>×</sup>. The map that sends a ⊗ b to (ab, āb) is an isomorphism of rings from ℂ ⊗<sub>ℝ</sub> ℂ to ℂ × ℂ, and it sends z ⊗ 1 to (z, z̄) (our own step). The characters of a product of two copies of G<sub>m</sub> are the maps that send (z₁, z₂) to z₁<sup>p</sup> z₂<sup>q</sup>. Complex conjugation of the coefficients swaps the two factors, so it sends the pair (p, q) to (q, p), and a character with real coefficients must have p = q (our own). As a Lie group, ℂ<sup>×</sup> has many more homomorphisms to ℂ<sup>×</sup>, such as the map that sends z to a non-integer power of \|z\|. No polynomial gives these (our own). The work is to show that the rule that sends A to (A ⊗<sub>ℝ</sub> ℂ)<sup>×</sup> is an algebraic group, and the matrix form does this.

**Wikipedia:** [Shimura variety](https://en.wikipedia.org/wiki/Shimura_variety). It says: “It is a real algebraic group, whose group of ℝ-points, S(ℝ), is ℂ\* and group of ℂ-points is ℂ\*×ℂ\*.”

**Sources:**

- [P. Deligne, Théorie de Hodge II, Publ. Math. IHÉS 40 (1971)](https://doi.org/10.1007/BF02684692)

### Finite-ring specialization makes f.g. linear groups residually finite (Malcev)

**Remember:** Reducing f.g. matrix entries over a f.g. ℤ-algebra mod maximal ideals makes every f.g. linear group residually finite.

*Rules out counterexamples.* Rank \#2953. MSC 20H20 (Other matrix groups over fields), 20E26. arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A finitely generated linear group is a group of invertible matrices of one fixed size over a field, generated by finitely many matrices.

**Problem.** Every finitely generated complex linear group is residually finite. Thus each nonidentity element survives in some finite quotient.

**How the definition helps.** All entries of the matrices in the group lie in one finitely generated ring, generated by the entries of the generators and their inverses (our own). Malcev's theorem maps this ring onto a finite field so that a chosen nonidentity matrix stays nonidentity, and reduction gives the finite quotient (our own). Finite generation is needed: the unitriangular 2 × 2 matrices with rational upper entry form a copy of ℚ (our own). Every rational is n times another, so every map from ℚ to a group of order n is trivial (our own).

**Paper or page:** [Residual finiteness and discrete subgroups of Lie groups](https://arxiv.org/abs/2407.07680v2). It says: “Let $\\Gamma$ be a finitely generated subgroup of $\\operatorname{GL}<sub>N</sub>(\\mathbb{C})$ for some $N \\ge 1$. Then $\\Gamma$ is residually finite.”

**Sources:** none listed.

### Dimension-only index bounds make finite or periodic linear groups virtually abelian

**Remember:** A dimension-only index bound f(n) forces every finite or periodic subgroup of GLₙ(ℂ) to be virtually abelian.

*Rules out counterexamples.* Rank \#6417. MSC 20H20 (Other matrix groups over fields), 20F50. arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Jordan–Schur property asserts that there exists a function f(n) depending only on n such that every finite (or periodic) subgroup G ⊂ GLₙ(ℂ) contains an abelian normal subgroup A of index at most f(n).

**Problem.** Jordan–Schur theorem: every periodic subgroup of GLₙ(ℂ) is locally finite and has an abelian normal subgroup of index ≤ f(n), solving Burnside's problem affirmatively for all complex linear groups.

**How the definition helps.** Averaging an inner product makes finite subgroups unitary, so elements within a small ball around I commute by commutator contraction, giving a normal abelian subgroup whose index is bounded by sphere-packing in U(n) (our own). Extending from finite to finitely generated periodic linear groups uses Burnside's trace finiteness and Schur's specialization.

**Wikipedia:** [Jordan–Schur theorem](https://en.wikipedia.org/wiki/Jordan%E2%80%93Schur_theorem). It says: “In mathematics, the Jordan–Schur theorem also known as Jordan's theorem on finite linear groups is a theorem in its original form due to Camille Jordan. In that form, it states that there is a function f(n) such that given a finite subgroup G of the group GL(n, C) of invertible n-by-n complex matrices, there is a subgroup H of G that is abelian, normal, with index (G : H) ≤ f(n).”

**Sources:**

- C. Jordan, Mémoire sur les équations différentielles linéaires à intégrale algébrique (1878)

### Form-preserving matrix groups unify all finite classical groups

**Remember:** Isometries of nondegenerate alternating, Hermitian, or quadratic forms unify finite classical groups via Witt's theorem.

*True by definition.* Rank \#1690. MSC 20H30 (Other matrix groups over finite fields), 20G40. arXiv math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The finite classical groups are the matrix groups GLₙ(𝔽<sub>q</sub>), Sp₂ₙ(𝔽<sub>q</sub>), GUₙ(𝔽<sub>q²</sub>), and O<sub>n</sub><sup>±</sup>(𝔽<sub>q</sub>) preserving the zero, nondegenerate alternating, Hermitian, or quadratic form on a finite vector space.

**Problem.** Witt's extension theorem implies classical groups act transitively on isotropic subspaces of fixed dimension, giving BN-pairs and yielding the four infinite families of finite simple classical groups.

**How the definition helps.** Encoding the group as the isometry group of a nondegenerate form directly exposes hyperbolic planes and transvections, which generate the derived group and establish simplicity via Iwasawa's lemma (our own). Classifying maximal subgroups of finite classical groups into geometric classes is Aschbacher's theorem.

**Wikipedia:** [Classical group](https://en.wikipedia.org/wiki/Classical_group). It says: “In mathematics, the classical groups are the matrix groups arising from finite-dimensional vector spaces and from nondegenerate bilinear, sesquilinear, quadratic, and Hermitian forms. In the language of linear algebraic groups, the connected classical groups are the connected reductive groups of Dynkin types A<sub>n</sub>, B<sub>n</sub>, C<sub>n</sub>, and D<sub>n</sub>, together with their forms over arbitrary fields.”

**Sources:**

- D. E. Taylor, The Geometry of the Classical Groups (1992)

### Discrete subgroups of PSL₂(ℂ) define Kleinian groups for 3-manifolds

**Remember:** Viewing discrete PSL₂(ℂ) subgroups as both ℍ³ isometries and Möbius maps ties 3-manifolds to Riemann surfaces.

*Makes the theorem clean to state or prove.* Rank \#1377. MSC 20H10 (Fuchsian groups and their generalizations (group-theoretic aspects)), 30F40, 57M60. arXiv math.GT, math.GR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Kleinian group is a discrete subgroup of PSL₂(ℂ), acting equivalently as orientation-preserving isometries of hyperbolic 3-space ℍ³ and conformal Möbius transformations of the Riemann sphere ℂℙ¹.

**Problem.** Ahlfors's finiteness theorem and Thurston–Perelman hyperbolization: torsion-free Kleinian groups uniformize all hyperbolic 3-manifolds, and finitely generated ones have finite-type quotient Riemann surfaces on their domain of discontinuity.

**How the definition helps.** Identifying PSL₂(ℂ) simultaneously with Isom⁺(ℍ³) and Aut(ℂℙ¹) lets boundary conformal dynamics control interior 3D hyperbolic geometry immediately (our own). Proving Ahlfors finiteness, the tameness conjecture, and ending lamination classification are among the deepest theorems of 3D geometry.

**Wikipedia:** [Kleinian group](https://en.wikipedia.org/wiki/Kleinian_group). It says: “In mathematics, a Kleinian group is a discrete subgroup of the group of orientation-preserving isometries of hyperbolic 3-space H³. The latter, identifiable with PSL(2, C), is the quotient group of the 2 by 2 complex matrices of determinant 1 by their center. PSL(2, C) has a natural representation as orientation-preserving conformal transformations of the Riemann sphere.”

**Sources:**

- B. Maskit, Kleinian Groups (1988)

### Congruence kernels give linear groups torsion-free finite-index subgroups

**Remember:** Reducing GLₙ(ℤ) modulo m ≥ 3 kills no finite-order matrix, giving torsion-free congruence kernels of finite index.

*True by definition.* Rank \#1278. MSC 20H05 (Unimodular groups, congruence subgroups (group-theoretic aspects)), 20G30, 20E26. arXiv math.GR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The principal congruence subgroup Γ(n) of SL<sub>m</sub>(ℤ) is the kernel of reduction modulo n, the map SL<sub>m</sub>(ℤ) → SL<sub>m</sub>(ℤ/nℤ). More generally, in a subgroup of GL<sub>m</sub>(A), for a finitely generated integral domain A, a congruence subgroup is the kernel of reduction modulo an ideal of A with finite quotient ring.

**Problem.** Every finitely generated subgroup of GL<sub>m</sub>(K), for a field K of characteristic 0, has a torsion-free normal subgroup of finite index (Selberg's lemma). In SL<sub>m</sub>(ℤ), the congruence subgroup Γ(n) is such a subgroup for every n ≥ 3.

**How the definition helps.** A congruence subgroup is the kernel of a map to a finite group, so it is normal of finite index by definition, and only torsion-freeness is left to prove. For SL<sub>m</sub>(ℤ) this is Minkowski's lemma: a matrix of finite order that is congruent to the identity modulo n ≥ 3 is the identity. For a general finitely generated group, the entries lie in a finitely generated domain A, and the work goes into showing that the kernel of reduction modulo a maximal ideal of A has only torsion of order a power of the residue characteristic p. The intersection of two such kernels for different primes p is then torsion-free (our own summary).

**Wikipedia:** [Linear group](https://en.wikipedia.org/wiki/Linear_group), [Congruence subgroup](https://en.wikipedia.org/wiki/Congruence_subgroup). It says: “Selberg's lemma: any finitely generated linear group contains a torsion-free subgroup of finite index.”

**Sources:**

- [M. S. Raghunathan, Discrete Subgroups of Lie Groups (1972)](https://doi.org/10.1007/978-3-642-86426-1)

### Discrete cocompact 3D isometries define the 230 crystallographic space groups

**Remember:** Extending a 3D crystal point group by its translation lattice via H²(P, Λ) classifies all 219 (230 chiral) types.

*Makes the theorem clean to state or prove.* Rank \#2629. MSC 20H15 (Other geometric groups, including crystallographic groups), 20J06. arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A 3-dimensional space group is a discrete cocompact subgroup of the Euclidean isometry group E(3), canonically an extension 1 → Λ → G → P → 1 of a finite crystallographic point group P by a rank-3 translation lattice Λ.

**Problem.** Fedorov–Schoenflies theorem: there are exactly 219 isomorphism types (230 orientation-preserving affine types) of 3-dimensional crystallographic space groups.

**How the definition helps.** Once Bieberbach isolates the finite-index lattice Λ, every space group is determined by a finite arithmetic crystal class P ⊂ GL₃(ℤ) together with a non-symmorphic translation cocycle in H²(P, ℝ³/Λ) (our own). Enumerating all 73 arithmetic classes and their distinct H² orbits is Fedorov and Schoenflies's exhaustive calculation.

**Wikipedia:** [Space group](https://en.wikipedia.org/wiki/Space_group). It says: “In mathematics, physics and chemistry, a space group is the symmetry group of a repeating pattern in space, usually in three dimensions. The space groups that repeat in all three dimensions are classified into 219 distinct types, or 230 types if chiral copies are considered distinct. Space groups are discrete cocompact groups of isometries of an oriented Euclidean space.”

**Sources:**

- L. Bieberbach, Über die Bewegungsgruppen der Euklidischen Räume (1911)

### Discrete cocompact isometries force Bieberbach's translation lattice

**Remember:** Requiring Euclidean isometries (not just affine maps) forces every crystallographic group to contain a finite-index ℤⁿ.

*Rules out counterexamples.* Rank \#4464. MSC 20H15 (Other geometric groups, including crystallographic groups), 20F65. arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A crystallographic group of ℝ<sup>n</sup>, also called a space group, is a discrete group of isometries of Euclidean space ℝ<sup>n</sup> with compact quotient. The definition asks for isometries, not for general affine maps.

**Problem.** In every crystallographic group of ℝ<sup>n</sup>, the translations form a normal subgroup of finite index that is free abelian of rank n. This is Bieberbach's first theorem.

**How the definition helps.** Isometries have their linear parts in the compact group O(n), and Bieberbach's proof needs this: it uses commutators to show that elements whose linear part is close enough to the identity are translations, and compactness then gives finite index (our own). For affine maps the theorem fails: the integer Heisenberg group acts on the real Heisenberg group, identified with ℝ<sup>3</sup>, by affine maps, discretely and with compact quotient, but it has no subgroup isomorphic to ℤ<sup>3</sup>. The work went into the commutator estimates of Bieberbach's proof.

**Wikipedia:** [Space group](https://en.wikipedia.org/wiki/Space_group). It says: “It is essential in Bieberbach's theorems to assume that the group acts as isometries; the theorems do not generalize to discrete cocompact groups of affine transformations of Euclidean space.”

**Sources:**

- [L. Bieberbach, Über die Bewegungsgruppen der Euklidischen Räume, Mathematische Annalen 70 (1911), 297–336](https://doi.org/10.1007/BF01564500)

### Preserving a round disk makes Fuchsian groups act discontinuously

**Remember:** Requiring a discrete subgroup of PSL₂(ℂ) to preserve a disk guarantees properly discontinuous action on the hyperbolic plane.

*Rules out counterexamples.* Rank \#5574. MSC 20H10 (Fuchsian groups and their generalizations (group-theoretic aspects)), 30F35, 30F40. arXiv math.CV, math.GT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Fuchsian group is a discrete group Γ of Möbius maps, that is, a discrete subgroup of PSL(2, ℂ), that maps some open round disk Δ in the Riemann sphere onto itself. The unit disk and the upper half-plane are the usual choices.

**Problem.** For a group of Möbius maps that preserves an open round disk Δ, being discrete is equivalent to acting properly discontinuously on Δ: each compact subset of Δ meets only finitely many of its translates. Without an invariant disk this fails: the Picard group PSL(2, ℤ\[i\]) is discrete, but it acts properly discontinuously on no nonempty open subset of the sphere.

**How the definition helps.** The invariant disk Δ carries the hyperbolic metric, and Γ acts on it by isometries. For a group of isometries of a metric space whose closed balls are compact, discreteness is the same as proper discontinuity (our own), and this general theorem is where the work went. The Riemann sphere has no metric that all Möbius maps preserve, and the Picard group shows the gap: it has finite covolume in PSL(2, ℂ), so its limit set, where orbits accumulate, is the whole sphere, and no open subset is left for a properly discontinuous action (our own).

**Wikipedia:** [Fuchsian group](https://en.wikipedia.org/wiki/Fuchsian_group). It says: “the so-called Picard group PSL(2, Z\[i\]) is discrete but does not preserve any disk in the Riemann sphere.”

**Sources:**

- [Alan F. Beardon, The Geometry of Discrete Groups (1983)](https://doi.org/10.1007/978-1-4612-1146-4)

### Group cohomology as derived functor of invariants gets long exact sequences

**Remember:** Defining Hⁿ(G, A) as the right derived functors of A ↦ Aᴳ automatically produces long exact sequences from short ones.

*True by definition. Confidence: medium.* Rank \#338. MSC 20J06 (Cohomology of groups), 18G10. arXiv math.GR, math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a group G and G-module A, the invariants Aᴳ are the elements fixed by every g in G. Define Hⁿ(G,A) as the nth right derived functor of invariants, equivalently Extⁿ over ℤ\[G\] from the trivial module ℤ to A.

**Problem.** Every short exact sequence of G-modules gives a long exact sequence in group cohomology. The cohomology does not depend on the choice of projective resolution.

**How the definition helps.** Invariants form a left exact functor, so its right derived functors give long exact sequences (our own). The resolution comparison theorem gives chain homotopy equivalences between projective resolutions of ℤ. Applying Hom into A therefore gives the same cohomology (our own).

**nLab:** [group cohomology](https://ncatlab.org/nlab/show/group+cohomology), [derived functor in homological algebra](https://ncatlab.org/nlab/show/derived+functor+in+homological+algebra), [delta-functor](https://ncatlab.org/nlab/show/delta-functor), [Ext](https://ncatlab.org/nlab/show/Ext). It says: “powerful tools of homological algebra can be applied and group cohomology of ordinary groups may be computed in terms of of Ext-functors.”

**Sources:**

- [Alexander Grothendieck, Sur quelques points d'algèbre homologique (I), Tôhoku Math. J. 9 (1957) 119–221](https://doi.org/10.2748/tmj/1178244839)
- [Kenneth S. Brown, Cohomology of Groups, Graduate Texts in Mathematics 87, Springer (1982)](https://doi.org/10.1007/978-1-4684-9327-6)

### Defining Hⁿ(G, M) as Extⁿ<sub>ℤG</sub>(ℤ, M) makes Shapiro's lemma an adjunction

**Remember:** Writing group cohomology as Extⁿ<sub>ℤG</sub>(ℤ, M) turns Shapiro's lemma Hⁿ(G, Coind M) ≅ Hⁿ(H, M) into change-of-rings adjunction.

*True by definition.* Rank \#604. MSC 20J06 (Cohomology of groups), 18G15. arXiv math.GR, math.KT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a group G and a left ℤ\[G\]-module M, Hⁿ(G, M) is Extⁿ over ℤ\[G\] from the trivial module ℤ to M. To compute it, apply Hom over ℤ\[G\] into M to a projective resolution of ℤ and take cohomology in degree n.

**Problem.** Let H be a subgroup of G and N a left ℤ\[H\]-module. The cohomology of G with coefficients in the coinduced module, the ℤ\[H\]-linear maps ℤ\[G\] → N, equals the cohomology of H with coefficients in N.

**How the definition helps.** Coinduction is right adjoint to restriction, so Hom from each resolution term into the coinduced module equals Hom from the restricted term into N (our own). A projective resolution of ℤ over ℤ\[G\] stays projective over ℤ\[H\], because ℤ\[G\] is free over ℤ\[H\] by the coset decomposition (our own). The identification respects the differentials, so the two complexes have the same cohomology (our own).

**nLab:** [group cohomology](https://ncatlab.org/nlab/show/group+cohomology). It says: “For A an abelian group equipped with a G-action, the degree-n group cohomology of G with coefficients in A is the nth-Ext-group”

**Wikipedia:** [Shapiro's lemma](https://en.wikipedia.org/wiki/Shapiro%27s_lemma). It says: “If S is projective as a left R-module, then:
\\operatorname{Ext}<sup>n</sup><sub>R</sub>({}<sub>R</sub> M,N) \\cong \\operatorname{Ext}<sup>n</sup><sub>S</sub>(M,\\operatorname{Hom}<sub>R</sub>(S,N))”

**Sources:** none listed.

### Classifying spaces BG give group cohomology graded-commutative cup products

**Remember:** Identifying H\*(G, ℤ) with the topological cohomology of a classifying space BG inherits graded-commutative cup products.

*True by definition. Confidence: medium.* Rank \#1376. MSC 20J06 (Cohomology of groups). arXiv math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The integral cohomology ring of a discrete group G is the integer cohomology ring, under cup product, of a classifying space BG. Here BG is a connected cell complex with fundamental group G and contractible universal cover.

**Problem.** The integral cohomology ring of a group is graded commutative. Interchanging factors of degrees p and q introduces a minus sign precisely when both degrees are odd.

**How the definition helps.** Cup product on the cohomology of any space is graded commutative, so the group's ring inherits the sign rule at once (our own). For the algebraic definition with functions on tuples of group elements, one must also show that the products agree, not only the groups (our own).

**Wikipedia:** [Group cohomology](https://en.wikipedia.org/wiki/Group_cohomology). It says: “The group cohomology of a discrete group G is the singular cohomology of a suitable space having G as its fundamental group”

**Sources:** none listed.

### Tate cohomology splices homology and cohomology via the norm map

**Remember:** Linking coinvariants to invariants by the norm a ↦ ∑ ga merges H\_\* and H<sup>\*</sup> into one ℤ-graded theory for finite groups.

*Makes the theorem clean to state or prove.* Rank \#4172. MSC 20J06 (Cohomology of groups), 11S31. arXiv math.GR, math.NT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a finite group G, Tate cohomology Ĥⁿ(G, A) joins homology and cohomology into one sequence indexed by all integers n. It is Hⁿ(G, A) for n ≥ 1 and H₋ₙ₋₁(G, A) for n ≤ −2. In degrees −1 and 0 it is the kernel and cokernel of the norm a ↦ ∑ ga from coinvariants to invariants.

**Problem.** Suppose that for every subgroup H, H¹(H, A) = 0 and H²(H, A) is cyclic of order \|H\|, generated by the restriction of one class. Then cup product with that class is an isomorphism from Ĥⁿ(G, ℤ) to Ĥⁿ⁺²(G, A) for every n.

**How the definition helps.** In one sequence over all degrees, cup product with a degree-2 class can be an isomorphism everywhere, including the negative degrees (our own). The Tate–Nakayama theorem gives this isomorphism under the subgroup hypotheses. In degree −2 it pairs the abelianization of G with invariants modulo norms, which is reciprocity in local class field theory (our own).

**Wikipedia:** [Tate cohomology group](https://en.wikipedia.org/wiki/Tate_cohomology_group). It says: “Tate cohomology groups are a slightly modified form of the usual cohomology groups of a finite group that combine homology and cohomology groups into one sequence.”

**Sources:**

- [John Tate, The higher dimensional cohomology groups of class field theory, Annals of Mathematics 56 (1952)](https://doi.org/10.2307/1969801)

### Corestriction after restriction equals the index, making finite cohomology torsion

**Remember:** Summing over cosets makes Cor ∘ Res = \[G : H\], forcing \|G\| to annihilate Hⁿ(G, M) for every finite group and n ≥ 1.

*True by definition.* Rank \#7021. MSC 20J06 (Cohomology of groups). arXiv math.GR. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a subgroup H of finite index in G, the transfer, or corestriction, is a map from Hⁿ(H, M) to Hⁿ(G, M). In degree 0 it sends an H-fixed element m to the sum of gm over representatives g of the cosets of H. In higher degrees it is the unique extension of this map that commutes with the connecting maps of long exact sequences.

**Problem.** If G is finite, then \|G\| kills Hⁿ(G, M) for every n ≥ 1 and every G-module M. So Hⁿ(G, M) = 0 for n ≥ 1 when multiplication by \|G\| is invertible on M.

**How the definition helps.** This definition reduces the identity cor ∘ res = \[G : H\] to degree 0, where restriction then transfer adds \[G : H\] copies of m (our own). Both sides commute with connecting maps, so they agree in every degree (our own). Take H trivial: its positive-degree cohomology is 0, so \|G\| kills every class (our own).

**Wikipedia:** [Group cohomology](https://en.wikipedia.org/wiki/Group_cohomology). It says: “If the order of G is invertible in a G-module M (for example, if M is a ℚ-vector space), the transfer map can be used to show that Hⁿ(G,M) = 0 for n ⩾ 1.”

**Sources:**

- [Kenneth S. Brown, Cohomology of Groups, Graduate Texts in Mathematics 87, Springer (1982)](https://doi.org/10.1007/978-1-4684-9327-6)

### Cohomological dimension by resolution length bounds direct products

**Remember:** Defining cd(G) as the shortest projective ℤG-resolution of ℤ makes tensor products give cd(G × H) ≤ cd(G) + cd(H).

*True by definition.* Rank \#2905. MSC 20J05 (Homological methods in group theory), 20J06. arXiv math.GR. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The cohomological dimension cd(G) of a group G is the least length of a projective resolution of the trivial ℤG-module ℤ, or infinity if there is no finite one. Equivalently, it is the largest degree in which some cohomology group H<sup>k</sup>(G; M) is nonzero.

**Problem.** For any two groups G and H, cd(G × H) ≤ cd(G) + cd(H). For example the product of two free groups of rank 2 has cohomological dimension 2, and ℤ<sup>n</sup> has cohomological dimension n.

**How the definition helps.** If P is a projective resolution of length m over ℤG and Q one of length n over ℤH, then the tensor product P ⊗ Q over ℤ is a projective resolution of ℤ over ℤ\[G × H\] = ℤG ⊗ ℤH of length m + n (our own). Exactness is the Künneth theorem, since all the terms are free abelian groups (our own). The work goes into the equivalence with the definition by vanishing cohomology, which is the definition used for lower bounds; for ℤ<sup>n</sup> the lower bound comes from the n-torus, a closed aspherical n-manifold.

**Wikipedia:** [Cohomological dimension](https://en.wikipedia.org/wiki/Cohomological_dimension). It says: “The group G has cohomological dimension less than or equal to n, denoted cd<sub>R</sub>(G) ≤ n, if the trivial RG-module R has a projective resolution of length n”

**Sources:**

- [Kenneth S. Brown, Cohomology of Groups, Graduate Texts in Mathematics 87, Springer, 1982](https://doi.org/10.1007/978-1-4684-9327-6)

### Defining H₂(G, ℤ) as Tor₂ makes Hopf's formula presentation-independent

**Remember:** Identifying H₂(G, ℤ) with Tor₂<sup>ℤG</sup>(ℤ, ℤ) proves Hopf's quotient (R ∩ \[F, F\])/\[F, R\] does not depend on the presentation.

*True by definition.* Rank \#9748. MSC 20J05 (Homological methods in group theory), 20F05, 20J06. arXiv math.GR. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The second homology H₂(G, ℤ) is Tor₂ of ℤ with ℤ over the group ring ℤ\[G\]. Any two projective resolutions of ℤ give the same answer, so it depends only on G. A presentation of G is a free group F with a normal subgroup R such that G ≅ F/R.

**Problem.** For every presentation G ≅ F/R, H₂(G, ℤ) ≅ (R ∩ \[F, F\])/\[F, R\]. So this quotient is the same for all presentations of G.

**How the definition helps.** Hopf's formula equates the presentation quotient with this invariant of G, so the quotient cannot depend on the presentation (our own). The five-term homology sequence for 1 → R → F → G → 1 embeds H₂(G, ℤ) into R/\[F, R\], because H₂(F, ℤ) = 0. Its image is the kernel of R/\[F, R\] → F/\[F, F\], namely (R ∩ \[F, F\])/\[F, R\] (our own).

**Wikipedia:** [Schur multiplier](https://en.wikipedia.org/wiki/Schur_multiplier), [Group cohomology](https://en.wikipedia.org/wiki/Group_cohomology). It says: “H₂(G, ℤ) ≅ (R ∩ \[F, F\])/\[F, R\] where G ≅ F/R and F is a free group.”

**Sources:**

- [Heinz Hopf, Fundamentalgruppe und zweite Bettische Gruppe, Commentarii Mathematici Helvetici 14 (1942) 257–309](https://doi.org/10.1007/BF02565622)
- [Kenneth S. Brown, Cohomology of Groups, Graduate Texts in Mathematics 87, Springer (1982)](https://doi.org/10.1007/978-1-4684-9327-6)

### Abstract kernels put nonabelian extension obstructions in H³(G, Z(K))

**Remember:** Specifying G → Out(K) makes Z(K) a G-module and places the exact obstruction to lifting an extension in H³(G, Z(K)).

*Makes the theorem clean to state or prove.* Rank \#12005. MSC 20J06 (Cohomology of groups), 20E22. arXiv math.GR. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** An abstract kernel is a homomorphism from a group G to Out(K), the automorphisms of a group K modulo the inner ones. Every extension 1 → K → E → G → 1 gives one by conjugation. Inner automorphisms fix the centre Z(K) pointwise, so an abstract kernel already makes Z(K) a G-module.

**Problem.** Each abstract kernel has an obstruction class in H³(G, Z(K)), and some extension realizes it exactly when the class is 0. Then the extensions that realize it, up to equivalence, form a set on which H²(G, Z(K)) acts simply transitively.

**How the definition helps.** Fixing only the outer action fixes the coefficient module Z(K), where both the obstruction and the choices live (our own). Lifting the action to automorphisms leaves inner errors whose associativity defect is a 3-cocycle in Z(K) (our own). The Eilenberg–Mac Lane theorem says extensions exist exactly when its class is 0, and H²(G, Z(K)) then acts simply transitively on them (our own).

**Wikipedia:** [Group extension](https://en.wikipedia.org/wiki/Group_extension). It says: “There is a similar classification of all extensions of G by A in terms of homomorphisms from G→Out(A), a tedious but explicitly checkable existence condition involving H³(G, Z(A)) and the cohomology group H²(G, Z(A)).”

**Sources:**

- [Samuel Eilenberg and Saunders MacLane, Cohomology theory in abstract groups II. Group extensions with a non-Abelian kernel, Annals of Mathematics 48 (1947) 326–341](https://doi.org/10.2307/1969174)
- [Kenneth S. Brown, Cohomology of Groups, Graduate Texts in Mathematics 87, Springer (1982)](https://doi.org/10.1007/978-1-4684-9327-6)

### Tensor products A ⊗\_ℤ B and Tor₁<sup>ℤ</sup> equate flatness with torsion-freeness

**Remember:** Linearizing bilinear maps via A ⊗\_ℤ B makes Tor₁<sup>ℤ</sup>(A, B) vanish precisely when A or B is torsion-free (flat).

*True by definition.* Rank \#2118. MSC 20K40 (Homological and categorical methods for abelian groups), 18G15. arXiv math.GR, math.KT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The tensor product A ⊗\_ℤ B of abelian groups is the universal target of ℤ-bilinear maps A × B → C; its first left derived functor Tor₁<sup>ℤ</sup>(A, B) measures the failure of − ⊗\_ℤ B to preserve injections.

**Problem.** An abelian group is flat (Tor₁<sup>ℤ</sup>(A, −) = 0) if and only if it is torsion-free, Torₙ<sup>ℤ</sup> = 0 for all n ≥ 2, and Tor₁<sup>ℤ</sup>(ℤ/nℤ, B) = B\[n\] recovers n-torsion directly.

**How the definition helps.** Tensoring 0 → ℤ →<sup>n</sup> ℤ → ℤ/nℤ → 0 with B immediately reads off Tor₁<sup>ℤ</sup>(ℤ/nℤ, B) = ker(n: B → B) = B\[n\], showing flat implies torsion-free (our own). Writing any torsion-free group as a direct limit of finitely generated free subgroups completes the converse.

**Wikipedia:** [Tensor product of modules](https://en.wikipedia.org/wiki/Tensor_product_of_modules), [Tor functor](https://en.wikipedia.org/wiki/Tor_functor). It says: “The Tor functors are the derived functors of the tensor product of modules over a ring. The name comes from a relation between the first Tor group Tor₁ and the torsion subgroup of an abelian group.”

**Sources:**

- H. Cartan and S. Eilenberg, Homological Algebra (1956)

### Baer's ideal criterion equates injective abelian groups with divisible ones

**Remember:** Testing extension only from ideals nℤ ↪︎ ℤ turns injectivity of abelian groups into the divisibility equation nx = q.

*True by definition.* Rank \#4552. MSC 20K40 (Homological and categorical methods for abelian groups), 16D50. arXiv math.GR, math.RA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An abelian group Q is injective if every homomorphism H → Q from a subgroup H ≤ Y extends to all of Y; Baer's criterion reduces this universal test to extending homomorphisms from ideals nℤ ↪︎ ℤ alone.

**Problem.** Baer's theorem (1940): an abelian group is injective if and only if it is divisible, so every abelian group embeds in an injective one and Ab has enough injectives.

**How the definition helps.** A homomorphism nℤ → Q is just a choice of q = f(n) ∈ Q, and extending it to ℤ means choosing x = f(1) with nx = q—literally divisibility (our own). Reducing arbitrary subgroup extensions H ≤ Y to principal ideals nℤ ↪︎ ℤ is Baer's Zorn's-lemma argument.

**Wikipedia:** [Injective module](https://en.wikipedia.org/wiki/Injective_module). It says: “Specifically, if Q is a submodule of some other module, then it is already a direct summand of that module; also, given a submodule of a module Y, any module homomorphism from this submodule to Q can be extended to a homomorphism from all of Y to Q. Injective modules were introduced in (Baer 1940).”

**Sources:**

- R. Baer, Abelian groups that are direct summands of every containing abelian group (1940)

### p-adic completion turns ℤ/pⁿℤ towers into the compact torsion-free group ℤ<sub>p</sub>

**Remember:** Completing ℤ in the p-adic topology pⁿℤ produces compact torsion-free ℤ<sub>p</sub>, Pontryagin dual to discrete ℤ(p<sup>∞</sup>).

*True by definition.* Rank \#4004. MSC 20K45 (Topological methods for abelian groups), 11S80. arXiv math.NT, math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The group of p-adic integers ℤ<sub>p</sub> is the completion of (ℤ, +) in the p-adic topology (neighborhood basis pⁿℤ), equivalently the inverse limit lim\_← ℤ/pⁿℤ of cyclic p-groups.

**Problem.** ℤ<sub>p</sub> is a compact, totally disconnected, torsion-free abelian group whose Pontryagin dual is the discrete Prüfer group ℤ(p<sup>∞</sup>), and every reduced p-adically complete abelian group is naturally a ℤ<sub>p</sub>-module.

**How the definition helps.** Completing with respect to the subgroups pⁿℤ makes every integer coprime to p invertible in ℤ<sub>p</sub> and realizes ℤ<sub>p</sub> as a closed subgroup of ∏ ℤ/pⁿℤ, hence compact by Tychonoff (our own). Classifying finitely generated modules over ℤ<sub>p</sub> then mirrors structure theory over a discrete valuation ring.

**Wikipedia:** [P-adic number](https://en.wikipedia.org/wiki/P-adic_number). It says: “In number theory, given a prime number p, the p-adic numbers form an extension of the rational numbers that is distinct from the real numbers, though with some similar properties; p-adic numbers can be written in a form similar to (possibly infinite) decimals, but with digits based on a prime number p rather than ten, and extending to the left rather than to the right.”

**Sources:**

- L. Fuchs, Abelian Groups (2015)

### Bounded exponent splits every abelian group into a direct sum of cyclics

**Remember:** A uniform bound nA = 0 blocks infinite heights and forces every bounded-exponent abelian group to split into cyclics.

*Rules out counterexamples.* Rank \#11188. MSC 20K10 (Torsion groups, primary groups and generalized primary groups), 20K25. arXiv math.GR. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An abelian group A has bounded exponent if there exists a positive integer n such that nx = 0 for every element x ∈ A.

**Problem.** First Prüfer theorem: every abelian group of bounded exponent—regardless of cardinality—is isomorphic to a direct sum of cyclic groups.

**How the definition helps.** Bounding the exponent caps every element's p-height below log<sub>p</sub>(n), allowing Zorn's lemma to build a maximal pure direct sum of cyclics whose quotient must vanish (our own). Removing the bounded-exponent assumption fails even for countable p-groups with elements of infinite height.

**Wikipedia:** [Prüfer theorems](https://en.wikipedia.org/wiki/Pr%C3%BCfer_theorems). It says: “The first Prüfer theorem states that an abelian group of bounded exponent is isomorphic to a direct sum of cyclic groups. The second Prüfer theorem states that a countable abelian p-group whose non-trivial elements have finite p-height is isomorphic to a direct sum of cyclic groups.”

**Sources:**

- H. Prüfer, Untersuchungen über die Zerlegbarkeit der abzählbaren primären abelschen Gruppen (1923)

### The Baer–Specker group ℤ<sup>ℕ</sup> separates locally free abelian groups from free ones

**Remember:** Since Hom(ℤ<sup>ℕ</sup>, ℤ) has countable rank, uncountable ℤ<sup>ℕ</sup> is not free even though every countable subgroup is free.

*Rules out counterexamples.* Rank \#9417. MSC 20K20 (Torsion-free groups, infinite rank), 20K25. arXiv math.GR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Baer–Specker group is the countable direct product ℤ<sup>ℕ</sup> of all integer sequences under coordinatewise addition.

**Problem.** Baer–Specker theorem: every countable subgroup of ℤ<sup>ℕ</sup> is free abelian, yet ℤ<sup>ℕ</sup> itself is not free abelian because Hom(ℤ<sup>ℕ</sup>, ℤ) ≅ ℤ<sup>(ℕ)</sup> has only countable rank.

**How the definition helps.** A free abelian group of continuum rank 2<sup>ℵ₀</sup> would have 2<sup>{2</sup><sup>ℵ₀</sup>} homomorphisms to ℤ, whereas Specker's theorem forces every homomorphism ℤ<sup>ℕ</sup> → ℤ to depend on only finitely many coordinates (our own). Proving that every homomorphism vanishes on almost all basis vectors e<sub>n</sub> is Specker's diagonal argument.

**Wikipedia:** [Baer–Specker group](https://en.wikipedia.org/wiki/Baer%E2%80%93Specker_group). It says: “The Baer–Specker group is the group B = ℤ<sup>ℕ</sup> of all integer sequences with componentwise addition, that is, the direct product of countably infinitely many copies of ℤ. Reinhold Baer proved in 1937 that this group is not free abelian; Specker proved in 1950 that every countable subgroup of B is free abelian.”

**Sources:**

- E. Specker, Additive Gruppen von Folgen ganzer Zahlen (1950)

### Embedding rank-1 torsion-free groups in ℚ classifies them by Baer types

**Remember:** Viewing rank-1 torsion-free groups as subgroups of ℚ classifies them bijectively by height sequences mod finite edits.

*True by definition.* Rank \#11602. MSC 20K15 (Torsion-free groups, finite rank). arXiv math.GR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A torsion-free abelian group of rank 1 is isomorphic to a nonzero subgroup of (ℚ, +); its Baer type is the equivalence class of the p-height sequence (h<sub>p</sub>(x))<sub>p</sub> of any nonzero element x under finite modification at finitely many primes with finite height.

**Problem.** Baer's theorem (1937): two rank-1 torsion-free abelian groups are isomorphic if and only if they have the same Baer type, giving a continuum of pairwise non-isomorphic subgroups of ℚ.

**How the definition helps.** Any two nonzero elements of a subgroup A ⊆ ℚ satisfy ma = nb for integers m, n, which changes only finitely many finite p-heights, making the Baer type independent of x and an exact isomorphism invariant (our own). In rank ≥ 2, Butler and Kurosh–Malcev show invariants become far subtler.

**Wikipedia:** [Torsion-free abelian group](https://en.wikipedia.org/wiki/Torsion-free_abelian_group). It says: “The rank of an abelian group A is the dimension of the ℚ-vector space ℚ ⊗\_ℤ A. If A is torsion-free then it injects into ℚ ⊗\_ℤ A. Thus, torsion-free abelian groups of rank 1 are exactly subgroups of the additive group ℚ.”

**Sources:**

- R. Baer, Abelian groups without elements of finite order (1937)

### Finite biproducts turn Hom(A, B) into an additive matrix calculus in Ab

**Remember:** Identifying finite sums and products as biproducts turns every map ⊕ A<sub>i</sub> → ⊕ B<sub>j</sub> into a matrix of homomorphisms.

*True by definition.* Rank \#9832. MSC 20K25 (Direct sums, direct products, etc. for abelian groups), 18E05. arXiv math.CT, math.GR. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A biproduct A ⊕ B in a category with zero object is an object simultaneously serving as both product and coproduct via projections p<sub>i</sub> and injections ι<sub>j</sub> satisfying p<sub>i</sub> ∘ ι<sub>j</sub> = δ<sub>ij</sub>.

**Problem.** In Ab (and any preadditive category), every finite product is automatically a biproduct, so homomorphisms between finite direct sums correspond to matrices of component homomorphisms under matrix multiplication.

**How the definition helps.** Universal properties of the coproduct on the source and product on the target uniquely decompose any f: ⊕ A<sub>j</sub> → ⊕ B<sub>i</sub> into matrix entries f<sub>ij</sub> = p<sub>i</sub> ∘ f ∘ ι<sub>j</sub>, making composition ordinary matrix multiplication (our own). The existence of biproducts is one of the defining pillars of abelian categories.

**Wikipedia:** [Biproduct](https://en.wikipedia.org/wiki/Biproduct). It says: “In category theory and its applications to mathematics, a biproduct of a finite collection of objects, in a category with zero objects, is both a product and a coproduct. In a preadditive category the notions of product and coproduct coincide for finite collections of objects. The biproduct is a generalization of finite direct sums of modules.”

**Sources:**

- S. Mac Lane, Categories for the Working Mathematician (1998)

### The p-socle A\[p\] is an essential 𝔽<sub>p</sub>-space detecting the rank of p-groups

**Remember:** Collecting order-p elements defines the socle A\[p\], an essential 𝔽<sub>p</sub>-subspace detecting injectivity on p-groups.

*True by definition.* Rank \#11143. MSC 20K27 (Subgroups of abelian groups), 20K10. arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The socle soc(A) of an abelian group A is the sum of all its minimal nonzero (prime-order) subgroups; for an abelian p-group, soc(A) = A\[p\] = {x ∈ A : px = 0}, naturally an 𝔽<sub>p</sub>-vector space.

**Problem.** In every abelian torsion group A, soc(A) is an essential subgroup, and a homomorphism out of a p-group is injective if and only if its restriction to A\[p\] is injective.

**How the definition helps.** Every nonzero element x of a p-group has a power p<sup>k−1</sup>x of order p landing in A\[p\], so any nonzero kernel must intersect A\[p\] nontrivially (our own). Refining A\[p\] by height gives the Ulm–Kaplansky invariants.

**Wikipedia:** [Socle (mathematics)](https://en.wikipedia.org/wiki/Socle_%28mathematics%29). It says: “In the context of module theory and ring theory the socle of a module M over a ring R is defined to be the sum of the minimal nonzero submodules of M. If a group G is a finite solvable group, then the socle can be expressed as a product of elementary abelian p-groups.”

**Sources:**

- L. Fuchs, Abelian Groups (2015)

### Pure subgroups relax direct summands and split whenever bounded

**Remember:** Requiring nH = H ∩ nG relaxes direct summands to equation solvability and forces bounded pure subgroups to split off.

*Makes the theorem clean to state or prove.* Rank \#12096. MSC 20K27 (Subgroups of abelian groups), 20K10. arXiv math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A subgroup H of an abelian group G is pure if nH = H ∩ nG for every integer n ≥ 1, meaning any equation nx = h with h ∈ H solvable in G is already solvable in H.

**Problem.** Every direct summand is pure, the torsion subgroup of any abelian group is pure, and every pure subgroup of bounded exponent is a direct summand (Prüfer–Kulikov).

**How the definition helps.** Direct summands trivially satisfy nH = H ∩ nG, while the torsion subgroup may fail to split yet always stays pure because nx ∈ T(G) implies x ∈ T(G) (our own). Purity is the exact local condition needed to lift coset representatives of the same order in G/H back to G without distortion (our own). When H has bounded exponent, combining purity with Zorn's lemma or Szele's theorem turns those lifted relations into a direct complement (our own).

**Wikipedia:** [Pure subgroup](https://en.wikipedia.org/wiki/Pure_subgroup). It says: “It turns out that it is not always a summand, but it is a pure subgroup. Under certain mild conditions, pure subgroups are direct summands.”

**Sources:**

- H. Prüfer, Untersuchungen über die Zerlegbarkeit der abzählbaren primären Abelschen Gruppen, Math. Z. 17 (1923), 35–61
- L. Fuchs, Infinite Abelian Groups, Vol. I, Academic Press (1970)

### Fundamental groupoids make Seifert–van Kampen hold without a single basepoint

**Remember:** Using a packet of basepoints makes π<sub>1</sub>(X, A) a groupoid, so van Kampen is a pushout even on disconnected overlaps.

*Makes the theorem clean to state or prove.* Rank \#1399. MSC 20L05 (Groupoids (i.e. small categories in which all morphisms are isomorphisms)), 55Q05, 18B40. arXiv math.AT, math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The fundamental groupoid Π<sub>1</sub>(X, A) of a topological space X on a set of basepoints A has points of A as objects and homotopy classes of paths between them (rel endpoints) as arrows, composed by concatenation.

**Problem.** Brown's groupoid Seifert–van Kampen theorem computes Π<sub>1</sub>(U ∪ V, A) as the pushout of Π<sub>1</sub>(U, A ∩ U) and Π<sub>1</sub>(V, A ∩ V) over Π<sub>1</sub>(U ∩ V, A ∩ U ∩ V) whenever A meets every path component of U, V, and U ∩ V.

**How the definition helps.** Dropping the single-basepoint restriction lets paths cut across disconnected intersections without artificially choosing connecting trees, so π<sub>1</sub>(S¹) ≅ ℤ drops out directly by splitting S¹ into two arcs with two overlap points (our own). The hard work is subdividing homotopies of squares via Lebesgue number and verifying the pushout universal property in groupoids (our own).

**Wikipedia:** [Fundamental groupoid](https://en.wikipedia.org/wiki/Fundamental_groupoid). It says: “In certain situations (such as descent theorems for fundamental groups à la Van Kampen) it is much more elegant, even indispensable for understanding something, to work with fundamental groupoids with respect to a suitable packet of base points”

**Sources:**

- R. Brown, Topology and Groupoids, BookSurge (2006)

### Submersive source and target make Lie groupoids smooth to differentiate

**Remember:** Requiring source and target s, t: G → M to be submersions makes composable pairs G ×<sub>M</sub> G a smooth manifold.

*Rules out counterexamples.* Rank \#2071. MSC 20L05 (Groupoids (i.e. small categories in which all morphisms are isomorphisms)), 22A22, 58H05. arXiv math.DG, math.GR. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Lie groupoid G ⇉ M is a groupoid whose objects M and arrows G are smooth manifolds, all structure maps are smooth, and the source and target projections s, t: G → M are surjective submersions.

**Problem.** For any Lie groupoid, the fiber product G ×<sub>M</sub> G of composable arrows is an embedded smooth submanifold of G × G, every source fiber s⁻¹(x) is a smooth manifold, and differentiation at the unit section produces a Lie algebroid.

**How the definition helps.** Smooth maps alone do not guarantee transversal pullbacks in Man, so G ×<sub>M</sub> G could fail to be a manifold and multiplication could not even be called smooth (our own). Postulating that s and t are submersions ensures transversality automatically and equips source fibers with smooth vertical tangent bundles (our own).

**Wikipedia:** [Lie groupoid](https://en.wikipedia.org/wiki/Lie_groupoid). It says: “A Lie groupoid is therefore not simply a groupoid object in the category of smooth manifolds: one has to assume... s and t are submersions.”

**Sources:**

- K. C. H. Mackenzie, General Theory of Lie Groupoids and Lie Algebroids, Cambridge University Press (2005)

### Equivalence makes every groupoid a disjoint union of groups

**Remember:** Comparing groupoids up to categorical equivalence collapses each connected component to one vertex's automorphism group.

*Makes the theorem clean to state or prove.* Rank \#5955. MSC 20L05 (Groupoids (i.e. small categories in which all morphisms are isomorphisms)), 18B40. arXiv math.CT, math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A groupoid is a category in which every arrow is invertible. Two groupoids are equivalent if some functor between them has an inverse up to natural isomorphism.

**Problem.** With the axiom of choice, every groupoid is equivalent to a disjoint union of one-object groupoids, one per component. Each of them is the automorphism group of an object in its component.

**How the definition helps.** An equivalence need not be a bijection on objects, so one object per component can stand for the whole component. Pick one object in each component, and the full subgroupoid on these objects is a disjoint union of their automorphism groups. Its inclusion is fully faithful and essentially surjective, hence an equivalence by the criterion that uses choice (our own). Isomorphism would fail here, because a component can have many objects.

**nLab:** [groupoid](https://ncatlab.org/nlab/show/groupoid). It says: “every groupoid is equivalent to a disjoint union of group deloopings”

**Sources:** none listed.

### Representations as functors are invariant under equivalence of groupoids

**Remember:** Linear groupoid representations are functors to Vect, so equivalent groupoids have equivalent representations.

*True by definition.* Rank \#9418. MSC 20L05 (Groupoids (i.e. small categories in which all morphisms are isomorphisms)), 18B40. arXiv math.CT, math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A linear representation of a groupoid is a functor to vector spaces, giving a vector space for each object and a linear isomorphism for each arrow. Being a functor, it can be pulled back along any functor between groupoids.

**Problem.** Equivalent groupoids have equivalent categories of linear representations. So a connected groupoid has the same representations as the symmetry group of any one of its objects.

**How the definition helps.** Precomposition with an equivalence and with its inverse up to isomorphism gives mutually inverse functors on representation categories, up to isomorphism (our own). For a connected groupoid, the one-object full subgroupoid on any object is equivalent to the whole, and it is that object's automorphism group (our own).

**nLab:** [groupoid representation](https://ncatlab.org/nlab/show/groupoid+representation), [groupoid](https://ncatlab.org/nlab/show/groupoid). It says: “A linear representation of 𝒢 is a groupoid homomorphism (functor)”

**Sources:** none listed.

### Internal groupoid objects unify topological, algebraic, and set groupoids

**Remember:** Expressing source, target, unit, composition, and inverse as diagrams in a category 𝒞 internalizes groupoids everywhere.

*Makes the theorem clean to state or prove.* Rank \#10839. MSC 20L05 (Groupoids (i.e. small categories in which all morphisms are isomorphisms)), 18B40. arXiv math.CT, math.GR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A groupoid object in a category 𝒞 with pullbacks consists of objects G<sub>0</sub> (objects) and G<sub>1</sub> (morphisms) together with source, target, unit, composition G<sub>1</sub> ×<sub>G<sub>0</sub></sub> G<sub>1</sub> → G<sub>1</sub>, and inversion morphisms in 𝒞 satisfying the categorical groupoid diagrams.

**Problem.** Internalization simultaneously defines set groupoids, topological groupoids, algebraic groupoids, and equivalence relations, and guarantees that any pullback-preserving functor carries groupoid objects to groupoid objects.

**How the definition helps.** Because every groupoid axiom is a commutative diagram built solely from finite pullbacks, any functor preserving those pullbacks transports the entire structure automatically (our own). In geometric settings like smooth manifolds, one must additionally restrict pullbacks to submersive maps so G<sub>1</sub> ×<sub>G<sub>0</sub></sub> G<sub>1</sub> exists in the category (our own).

**Wikipedia:** [Groupoid object](https://en.wikipedia.org/wiki/Groupoid_object). It says: “a groupoid object is both a generalization of a groupoid which is built on richer structures than sets, and a generalization of a group objects when the multiplication is only partially defined.”

**Sources:**

- S. Mac Lane, Categories for the Working Mathematician, Springer (1998)

### Free groupoid universal property makes free groupoids preserve pushouts

**Remember:** Being left adjoint to the underlying-graph functor forces free groupoids to preserve pushouts automatically.

*True by definition.* Rank \#10023. MSC 20L05 (Groupoids (i.e. small categories in which all morphisms are isomorphisms)), 18A30. arXiv math.CT, math.GR. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The free groupoid on a directed graph is a groupoid F, a category with all arrows invertible, with a map from the graph into F. Every map from the graph into a groupoid must extend uniquely to a functor from F. So the free groupoid is left adjoint to the functor that sends a groupoid to its underlying graph.

**Problem.** The free groupoid on a pushout of directed graphs is the pushout of the free groupoids. A pushout glues two objects along a common part.

**How the definition helps.** Left adjoints preserve all colimits, so the free groupoid preserves pushouts. With the concrete construction by reduced words in the edges and their formal inverses, one would have to describe the glued groupoid directly (our own). The real work is in proving that reduced words satisfy the universal property (our own).

**nLab:** [free groupoid](https://ncatlab.org/nlab/show/free+groupoid). It says: “This construction is the left adjoint free construction to the forgetful functor that sends a groupoid to its underlying directed graph.”

**Sources:** none listed.

### The double coset groupoid keeps the stabilizers H ∩ gKg⁻¹

**Remember:** Arrows (h,k): g → hgk⁻¹ make double cosets HgK components whose vertex isotropy groups are H ∩ gKg⁻¹.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#3173. MSC 20L05 (Groupoids (i.e. small categories in which all morphisms are isomorphisms)), 18N10. arXiv math.GR, math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For subgroups H and K of a group G, let H × K act on G by (h,k)·g = hgk⁻¹. The double coset groupoid has the elements of G as objects and one arrow (h,k) from g to hgk⁻¹ for each pair. Unlike the set of double cosets, it records which pairs fix g.

**Problem.** The components of the double coset groupoid are the double cosets HgK. The group of arrows from g to itself is isomorphic to H ∩ gKg⁻¹.

**How the definition helps.** Components are the orbits of H × K, namely the double cosets HgK (our own). An arrow (h,k) fixes g exactly when k = g⁻¹hg, so h ↦ (h, g⁻¹hg) identifies H ∩ gKg⁻¹ with the group of arrows from g to itself (our own).

**nLab:** [double coset](https://ncatlab.org/nlab/show/double+coset), [2-pullback](https://ncatlab.org/nlab/show/2-pullback). It says: “can be defined as the homotopy pullback of maps of delooped groups”

**Sources:** none listed.

### The loop groupoid of a group shows centralizers as symmetry groups

**Remember:** Arrows h: g → h⁻¹gh make conjugacy classes components of the loop groupoid with centralizers as vertex groups.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11109. MSC 20L05 (Groupoids (i.e. small categories in which all morphisms are isomorphisms)), 20E45. arXiv math.GR, math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The loop groupoid of a group G has the elements of G as objects. For each g and h in G, it has one arrow labeled h from g to the conjugate h⁻¹gh. Labels h then k compose to hk, and an arrow is a loop at g exactly when h⁻¹gh = g.

**Problem.** The components of the loop groupoid are the conjugacy classes of G. The group of loops at an object g is isomorphic to its centralizer, the set of elements that commute with g.

**How the definition helps.** Two objects share a component exactly when they are conjugate. An arrow labeled h is a loop at g exactly when h commutes with g (our own). Composition reverses the order of labels, so inversion turns the loops at g into the centralizer as a group (our own).

**nLab:** [loop groupoid](https://ncatlab.org/nlab/show/loop+groupoid). It says: “This is the groupoid whose objects are the elements of G, and whose morphisms are of the form”

**Sources:** none listed.

### Action groupoids characterize group actions by unique arrow lifting

**Remember:** Turning a G-action on S into arrows (g, x): x → gx makes G-sets equivalent to discrete fibrations over BG.

*True by definition. Confidence: medium.* Rank \#5390. MSC 20L05 (Groupoids (i.e. small categories in which all morphisms are isomorphisms)), 18B40. arXiv math.GR, math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a left action of a group G on a set S, the action groupoid has the points of S as objects. It has one arrow (g,x) from x to gx for each g in G and each x in S. Arrows (g,x) and (h,gx) compose to (hg,x).

**Problem.** The projection (g,x) ↦ g to the one-object groupoid of G has unique lifting: exactly one arrow over each g starts at each object x. Conversely, every functor from a groupoid to the one-object groupoid of G with unique lifting comes from an action, up to isomorphism.

**How the definition helps.** Unique lifting says exactly that the label g and the source x fix the arrow (g,x). Conversely, define gx as the target of the unique lift of g from x. Uniqueness makes the lift of 1 the identity and the lift of hg the composite of successive lifts (our own). So these targets define an action whose action groupoid is the original one (our own).

**nLab:** [action groupoid](https://ncatlab.org/nlab/show/action+groupoid). It says: “Notice also that an action of G on the set S gives rise to a morphism p : S ⋊ G → G which has the property of unique path lifting”

**Sources:** none listed.

### Monoid objects in monoidal categories unify monoids, algebras, and monads

**Remember:** Writing μ: M ⊗ M → M and η: I → M inside any monoidal category makes monoids, rings, and monads the exact same concept.

*Makes the theorem clean to state or prove.* Rank \#482. MSC 20M50 (Connections of semigroups with homological algebra and category theory), 18M05, 16B50. arXiv math.CT, math.RA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A monoid object in a monoidal category (𝒞, ⊗, I) is an object M with multiplication μ: M ⊗ M → M and unit η: I → M making the associativity and left/right unitor diagrams commute.

**Problem.** Monoid objects specialize to ordinary monoids in (Set, ×), associative R-algebras in (Mod<sub>R</sub>, ⊗<sub>R</sub>), dg-algebras in chain complexes, and monads in the endofunctor category (End(𝒟), ∘), all preserved by lax monoidal functors.

**How the definition helps.** Replacing elements with morphisms μ and η lets every categorical argument—free monoids, module categories, and transport along lax monoidal functors—work identically across algebra, topology, and logic (our own). Dualizing the arrows in 𝒞ᵒᵖ immediately defines comonoids and coalgebras (our own).

**Wikipedia:** [Monoid (category theory)](https://en.wikipedia.org/wiki/Monoid_%28category_theory%29). It says: “a monoid (or monoid object, or internal monoid, or algebra) (M,μ,η) in a monoidal category (𝒞,⊗,I) is an object M together with two morphisms μ:M⊗M→M called multiplication, η:I→M called unit, such that the pentagon diagram and the unitor diagram commute.”

**Sources:**

- S. Mac Lane, Categories for the Working Mathematician, Springer (1998)

### Pseudovarieties of finite semigroups match varieties of regular languages bijectively

**Remember:** Closing finite monoids under submonoids, quotients, and finite products gives Eilenberg's language-variety bijection.

*Makes the theorem clean to state or prove.* Rank \#7535. MSC 20M07 (Varieties and pseudovarieties of semigroups), 20M35, 08B15. arXiv cs.FL, math.GR. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A pseudovariety (variety of finite monoids or semigroups) is a class of finite monoids closed under taking submonoids, homomorphic images, and finite direct products.

**Problem.** Eilenberg's variety theorem establishes an order-preserving bijection between pseudovarieties of finite monoids and varieties of regular languages (classes closed under Boolean operations, quotients, and inverse homomorphisms).

**How the definition helps.** Finite direct products match Boolean combinations of recognizers, while submonoids and quotients match inverse morphisms and syntactic minimization, so matching closure rules locks the two lattices together (our own). The substantial step is verifying that every finite monoid in a pseudovariety is generated by syntactic monoids of languages in the corresponding variety (our own).

**Wikipedia:** [Variety (universal algebra)](https://en.wikipedia.org/wiki/Variety_%28universal_algebra%29). It says: “Eilenberg's theorem, often referred to as the variety theorem, describes a natural correspondence between varieties of regular languages and pseudovarieties of finite monoids.”

**Sources:**

- S. Eilenberg, Automata, Languages, and Machines, Vol. B, Academic Press (1976)

### Weakening invertibility to axa = a puts an idempotent in every L- and R-class

**Remember:** Requiring axa = a gives every element a weak inverse (axa = a, xax = x) and puts an idempotent in every L- and R-class.

*Makes the theorem clean to state or prove.* Rank \#8280. MSC 20M17 (Regular semigroups), 20M10. arXiv math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A semigroup S is regular (von Neumann regular) if for every a ∈ S there exists x ∈ S such that axa = a.

**Problem.** In a regular semigroup, every element a has a weak inverse y satisfying aya = a and yay = y, and every Green L-class and R-class contains at least one idempotent.

**How the definition helps.** Setting y = xax immediately upgrades axa = a to both aya = a and yay = y, and then ay and ya are idempotents lying in the R-class and L-class of a respectively (our own). This makes Green's relations govern the entire structure of regular semigroups (our own).

**Wikipedia:** [Regular semigroup](https://en.wikipedia.org/wiki/Regular_semigroup). It says: “a regular semigroup is a semigroup S in which every element is regular, i.e., for each element a in S there exists an element x in S such that axa = a. Regular semigroups are one of the most-studied classes of semigroups, and their structure is particularly amenable to study via Green's relations.”

**Sources:**

- J. M. Howie, Fundamentals of Semigroup Theory, Oxford University Press (1995)

### Aperiodic monoids (xⁿ = xⁿ⁺¹) characterize star-free regular languages

**Remember:** Requiring xⁿ = xⁿ⁺¹ kills all nontrivial subgroups and singles out exactly the syntactic monoids of star-free languages.

*Rules out counterexamples.* Rank \#8902. MSC 20M07 (Varieties and pseudovarieties of semigroups), 20M35. arXiv cs.FL, math.GR. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A finite semigroup or monoid S is aperiodic if for every x ∈ S there exists n ≥ 1 with xⁿ = xⁿ⁺¹ (equivalently, every subgroup of S is trivial).

**Problem.** Schützenberger's theorem: a regular language is star-free (expressible using letters, concatenation, and Boolean operations without Kleene star) if and only if its syntactic monoid is finite and aperiodic.

**How the definition helps.** Any nontrivial cyclic subgroup counts word lengths modulo p &gt; 1, which star-free expressions cannot express, so aperiodicity immediately rules out periodic counterexamples (our own). The converse decomposes any finite aperiodic monoid by induction on Green's J-order to build explicit star-free expressions (our own).

**Wikipedia:** [Aperiodic semigroup](https://en.wikipedia.org/wiki/Aperiodic_semigroup), [Star-free language](https://en.wikipedia.org/wiki/Star-free_language). It says: “an aperiodic semigroup is a semigroup S such that every element is aperiodic, that is, for each x in S there exists a positive integer n such that xn = xn+1.”

**Sources:**

- M. P. Schützenberger, On finite monoids having only trivial subgroups, Inform. Control 8 (1965), 190–194

### Symmetric inverse monoids of partial bijections represent every inverse semigroup

**Remember:** Partial bijections ℐ<sub>X</sub> form an inverse monoid into which every inverse semigroup faithfully embeds (Wagner–Preston).

*Makes the theorem clean to state or prove.* Rank \#10476. MSC 20M18 (Inverse semigroups), 20M20. arXiv math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The symmetric inverse semigroup (monoid) ℐ<sub>X</sub> on a set X is the monoid of all partial bijections (bijections between subsets of X) under composition of partial functions, with inverse given by reversing the bijection.

**Problem.** Wagner–Preston theorem: every inverse semigroup S embeds faithfully into the symmetric inverse monoid ℐ<sub>S</sub> of partial bijections on its own underlying set.

**How the definition helps.** Ordinary left translation a ↦ λ<sub>a</sub> is not injective on all of S, so restricting λ<sub>a</sub> to the principal left ideal S a⁻¹a makes λ<sub>a</sub> a bijection onto Sa with inverse λ<sub>a⁻¹</sub> on Sa (our own). Verifying that this partial-bijection assignment preserves composition and is faithful takes just the uniqueness of inverses and commuting idempotents (our own).

**Wikipedia:** [Symmetric inverse semigroup](https://en.wikipedia.org/wiki/Symmetric_inverse_semigroup). It says: “the set of all partial bijections on a set X (a.k.a. one-to-one partial transformations) forms an inverse semigroup, called the symmetric inverse semigroup (actually a monoid) on X.”

**Sources:**

- M. V. Lawson, Inverse Semigroups: The Theory of Partial Symmetries, World Scientific (1998)

### Rational polyhedral cones make affine lattice semigroups finitely generated

**Remember:** Intersecting a rational convex cone with ℤ<sup>d</sup> yields a finitely generated monoid, making affine toric varieties Noetherian.

*Makes the theorem clean to state or prove.* Rank \#9111. MSC 20M14 (Commutative semigroups), 14M25. arXiv math.AG, math.CO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An affine lattice semigroup of a rational convex polyhedral cone σ ⊆ ℝ<sup>d</sup> is the commutative additive monoid M = σ ∩ ℤ<sup>d</sup> of all integer lattice points inside the cone.

**Problem.** Gordan's lemma: the commutative monoid σ ∩ ℤ<sup>d</sup> of lattice points in any rational convex polyhedral cone is finitely generated; consequently its monoid algebra k\[σ ∩ ℤ<sup>d</sup>\] is finitely generated and defines an affine toric variety.

**How the definition helps.** Because the cone is spanned by finitely many integer ray vectors v<sub>1</sub>, …, v<sub>r</sub>, every lattice point in σ decomposes as a nonnegative integer combination of the v<sub>i</sub> plus a remainder in the bounded compact zonotope ∑ \[0,1\] v<sub>i</sub>, which holds only finitely many lattice points (our own).

**Wikipedia:** [Gordan's lemma](https://en.wikipedia.org/wiki/Gordan%27s_lemma). It says: “The semigroup of integral points in a rational convex polyhedral cone is finitely generated. An affine toric variety is an algebraic variety”

**Sources:**

- W. Fulton, Introduction to Toric Varieties, Princeton University Press (1993)

### Green's principal-ideal classes put maximal subgroups in idempotent H-classes

**Remember:** Equating elements with identical left and right principal ideals makes every idempotent H-class a maximal subgroup.

*True by definition.* Rank \#8299. MSC 20M10 (General structure theory for semigroups), 22A15. arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a semigroup S (with identity adjoined to form S¹), elements a, b are L-equivalent if S¹a = S¹b, R-equivalent if aS¹ = bS¹, and H-equivalent if both hold; D = L ∘ R partitions S into egg-box grids of H-classes.

**Problem.** Green's theorem: an H-class H of a semigroup is a subgroup if and only if H² meets H, and every H-class H<sub>e</sub> containing an idempotent e is the unique maximal subgroup of S containing e.

**How the definition helps.** Equality of left and right principal ideals gives multipliers witnessing divisibility on both sides, so whenever ab ∈ H the translations on H become bijections (Green's lemma) (our own). If H contains an idempotent e, e acts as a two-sided identity on H and every element acquires an inverse inside H (our own). Conversely any subgroup containing e generates the same left and right principal ideals as e, so it must lie inside H<sub>e</sub> (our own).

**Wikipedia:** [Green's relations](https://en.wikipedia.org/wiki/Green%27s_relations). It says: “An important corollary is that the equivalence class He, where e is an idempotent, is a subgroup of S (its identity is e, and all elements have inverses), and indeed is the largest subgroup of S containing e.”

**Sources:**

- J. A. Green, On the structure of semigroups, Ann. of Math. 54 (1951), 163–172
- J. M. Howie, Fundamentals of Semigroup Theory, Oxford University Press (1995)

### The Karoubi envelope universally splits every idempotent of a monoid or category

**Remember:** Turning idempotents (A, e) into objects with maps e'fe universally completes any category or monoid by splitting idempotents.

*Makes the theorem clean to state or prove.* Rank \#10358. MSC 20M50 (Connections of semigroups with homological algebra and category theory), 18E05. arXiv math.CT, math.KT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Karoubi envelope (idempotent completion) Split(𝒞) of a category 𝒞 has objects (A, e) where e: A → A is an idempotent (e² = e), and morphisms f: (A, e) → (A', e') satisfying e'fe = f.

**Problem.** 𝒞 embeds fully and faithfully into Split(𝒞), every idempotent in Split(𝒞) splits as a retract, and for a ring R viewed via finitely generated free modules, Split(Free<sub>R</sub>) is equivalent to the category of finitely generated projective R-modules.

**How the definition helps.** Treating e itself as the identity morphism of (A, e) forces e = (1<sub>A</sub>, e, e) ∘ (e, e, 1<sub>A</sub>) to factor through (A, e), so idempotents split tautologically while functors into idempotent-complete categories extend uniquely up to isomorphism (our own).

**Wikipedia:** [Karoubi envelope](https://en.wikipedia.org/wiki/Karoubi_envelope). It says: “The category C embeds fully and faithfully in Split(C). In Split(C) every idempotent splits, and Split(C) is the universal category”

**Sources:**

- M. Karoubi, K-Theory: An Introduction, Springer (1978)

### Krull monoids reduce non-unique factorization to zero-sum sequences in a class group

**Remember:** Embedding into a free abelian monoid of prime divisors reduces factorization lengths to class-group zero-sum problems.

*Makes the theorem clean to state or prove.* Rank \#7866. MSC 20M13 (Arithmetic theory of semigroups), 13F05. arXiv math.AC, math.NT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Krull monoid (modeled on the multiplicative monoid of a Krull ring) is a commutative cancellative monoid admitting a divisor homomorphism into a free abelian monoid of prime divisors.

**Problem.** All arithmetic invariants of a Krull monoid—including elasticity, sets of factorization lengths, and whether it is half-factorial—depend solely on its divisor class group and the distribution of prime divisors in classes.

**How the definition helps.** Because the divisor map reflects divisibility, factoring an element into atoms in the monoid translates directly into factoring a minimal zero-sum sequence in the divisor class group (our own). Dedekind domains, rings of integers, and regular affine monoids all inherit this unified transfer homomorphism (our own).

**Wikipedia:** [Krull ring](https://en.wikipedia.org/wiki/Krull_ring). It says: “a Krull ring, or Krull domain, is a commutative ring with a well behaved theory of prime factorization... They are a higher-dimensional generalization of Dedekind domains, which are exactly the Krull domains of dimension at most 1.”

**Sources:**

- A. Geroldinger and F. Halter-Koch, Non-Unique Factorizations, Chapman &amp; Hall/CRC (2006)

### Central idempotents make Clifford semigroups strong semilattices of groups

**Remember:** Making an inverse semigroup completely regular (xx⁻¹ = x⁻¹x) decomposes it as a strong semilattice of groups.

*Makes the theorem clean to state or prove.* Rank \#12624. MSC 20M17 (Regular semigroups), 20M18. arXiv math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Clifford semigroup is a completely regular inverse semigroup—equivalently, an inverse semigroup satisfying xx⁻¹ = x⁻¹x for all x, or a regular semigroup whose idempotents are central.

**Problem.** Clifford's structure theorem: a semigroup is a Clifford semigroup if and only if it is a strong semilattice of groups {G\_α : α ∈ Y} linked by compatible group homomorphisms φ<sub>α,β</sub>: G\_α → G\_β for α ≥ β.

**How the definition helps.** Central idempotents let multiplication by an idempotent f ≤ e map the group H<sub>e</sub> homomorphically into H<sub>f</sub> via x ↦ xf, and associativity makes these maps functorial on the semilattice Y of idempotents (our own). Conversely, multiplying x ∈ G\_α and y ∈ G\_β by pushing both down to G<sub>α∧β</sub> produces a Clifford semigroup directly (our own).

**Wikipedia:** [Clifford semigroup](https://en.wikipedia.org/wiki/Clifford_semigroup). It says: “A Clifford semigroup (sometimes also called "inverse Clifford semigroup") is a completely regular inverse semigroup. It is an inverse semigroup with xx−1=x−1x.”

**Sources:**

- A. H. Clifford, Semigroups admitting relative inverses, Ann. of Math. 42 (1941), 1037–1049

### Syntactic congruence makes the syntactic monoid divide every recognizer

**Remember:** Identifying words u \~ v with the same accepting contexts xuy ∈ L builds the minimal monoid dividing every automaton for L.

*True by definition.* Rank \#10482. MSC 20M35 (Semigroups in automata theory, linguistics, etc.), 68Q70. arXiv cs.FL, math.GR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Two words u and v are syntactically congruent for a language L if xuy ∈ L exactly when xvy ∈ L, for all words x and y. The syntactic monoid of L is the free monoid divided by this congruence. A monoid N recognizes L if L is the preimage of a subset of N under a homomorphism from the free monoid.

**Problem.** The syntactic monoid of L is a quotient of a submonoid of any monoid that recognizes L. A language therefore has a finite recognizing monoid if and only if its syntactic monoid is finite.

**How the definition helps.** If a monoid recognizes L, words with the same image in it also agree in every context, so they are syntactically congruent (our own). So the image of the free monoid, a submonoid, maps onto the syntactic monoid. The syntactic monoid itself recognizes L, which gives the finiteness equivalence (our own).

**Wikipedia:** [Syntactic monoid](https://en.wikipedia.org/wiki/Syntactic_monoid). It says: “It can be shown that it is the smallest monoid that recognizes S; that is, M(S) recognizes S, and for every monoid N recognizing S, M(S) is a quotient of a submonoid of N.”

**Sources:** none listed.

### The natural partial order makes inverse semigroups algebras of restrictions

**Remember:** Setting a ≤ b iff a = eb for an idempotent e captures domain restriction of partial bijections and respects products.

*True by definition.* Rank \#6376. MSC 20M18 (Inverse semigroups), 06F05. arXiv math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** On an inverse semigroup S, the natural partial order is defined by a ≤ b if a = eb for some idempotent e ∈ E(S) (equivalently a = aa⁻¹b or a = bf for an idempotent f).

**Problem.** The natural partial order is compatible with both multiplication and inversion, coincides with graph inclusion of partial bijections under Wagner–Preston, and determines the minimum group congruence σ by a σ b iff ∃c ≤ a, b.

**How the definition helps.** Commutativity of idempotents makes left and right restriction equivalent and preserves ≤ under products and inverses in two lines (our own). Thus the abstract algebraic axioms of an inverse semigroup reconstruct domain restriction purely equationally (our own).

**Wikipedia:** [Inverse semigroup](https://en.wikipedia.org/wiki/Inverse_semigroup). It says: “an inverse semigroup (occasionally called an inversion semigroup) S is a semigroup in which every element x in S has a unique inverse y in S in the sense that x = xyx and y = yxy... they can be employed in the study of partial symmetries.”

**Sources:**

- M. V. Lawson, Inverse Semigroups: The Theory of Partial Symmetries, World Scientific (1998)

### Completely regular semigroups make every Green H-class a group

**Remember:** Requiring every element to lie in a subgroup makes each H-class a group and splits S into completely simple pieces.

*Makes the theorem clean to state or prove.* Rank \#12715. MSC 20M17 (Regular semigroups), 20M10. arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A completely regular semigroup is a semigroup in which every element belongs to some subgroup (equivalently, every element a has a commuting weak inverse x with axa = a, xax = x, ax = xa).

**Problem.** Clifford's theorem for unions of groups: every completely regular semigroup is a semilattice of completely simple semigroups, and naming the group inverse inside each H-class makes completely regular semigroups a variety.

**How the definition helps.** Because every element lies in a subgroup, every H-class contains an idempotent and is therefore a maximal subgroup by Green's theorem (our own). Showing that the J-relation is a semilattice congruence whose classes are completely simple uses the commuting inverse x (our own).

**Wikipedia:** [Completely regular semigroup](https://en.wikipedia.org/wiki/Completely_regular_semigroup). It says: “a completely regular semigroup is a semigroup in which every element is in some subgroup of the semigroup... In a completely regular semigroup, each Green H-class is a group and the semigroup is the union of these groups.”

**Sources:**

- M. Petrich and N. R. Reilly, Completely Regular Semigroups, Wiley (1999)

### The universal property makes group completion preserve direct sums

**Remember:** Defining Grothendieck group K(M) as left adjoint to forgetful Ab → CMon forces K(M ⊕ N) ≅ K(M) ⊕ K(N).

*True by definition.* Rank \#1433. MSC 20M14 (Commutative semigroups), 18A40. arXiv math.RA, math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The group completion of a commutative monoid M is an abelian group K(M) with a monoid map i: M → K(M). Every monoid map from M to an abelian group must factor through i by a unique group homomorphism.

**Problem.** The group completion of M ⊕ N is naturally isomorphic to K(M) ⊕ K(N).

**How the definition helps.** K(M) ⊕ K(N) has the universal property of the completion of M ⊕ N, so the two are naturally isomorphic (our own). A monoid map from M ⊕ N to an abelian group is one map from each summand, and each extends uniquely to its completion (our own).

**nLab:** [Grothendieck group](https://ncatlab.org/nlab/show/Grothendieck+group). It says: “The forgetful functor U: Ab → CMon from the category Ab to the category CMon has a left adjoint F (the corresponding free functor), the group completion functor”

**Wikipedia:** [Grothendieck group](https://en.wikipedia.org/wiki/Grothendieck_group). It says: “one thus obtains a functor from the category of commutative monoids to the category of abelian groups which sends the commutative monoid M to its Grothendieck group K. This functor is left adjoint to the forgetful functor”

**Sources:** none listed.

### Brandt semigroups classify all completely 0-simple inverse semigroups via groupoids

**Remember:** A Rees matrix semigroup with identity sandwich matrix B(G, I) classifies every completely 0-simple inverse semigroup.

*Makes the theorem clean to state or prove.* Rank \#12888. MSC 20M18 (Inverse semigroups), 20L05. arXiv math.GR. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Brandt semigroup is a completely 0-simple inverse semigroup, explicitly constructed as B(G, I) = (I × G × I) ∪ {0} with (i, a, j)(k, b, l) = (i, ab, l) if j = k and 0 otherwise.

**Problem.** Brandt–Rees theorem: every completely 0-simple inverse semigroup is isomorphic to a Brandt semigroup B(G, I), which is precisely a connected groupoid with an adjoined zero element.

**How the definition helps.** In a Rees matrix semigroup ℳ⁰(G; I, Λ; P), requiring commuting idempotents forces the sandwich matrix P to be square and diagonalizable to the identity matrix, leaving only composable pairs (i, a, j)(j, b, l) (our own). Dropping 0 recovers the transitive groupoid on I with isotropy group G (our own).

**Wikipedia:** [Brandt semigroup](https://en.wikipedia.org/wiki/Brandt_semigroup). It says: “Brandt semigroups are completely 0-simple inverse semigroups... Thus, a Brandt semigroup has the form S=(I×G0×I) with the operation (i,a,j)∗(k,b,n)=(i,apjkb,n), where the matrix P is diagonal with only the identity element e of the group G in its diagonal.”

**Sources:**

- H. Brandt, Über eine Verallgemeinerung des Gruppenbegriffes, Math. Ann. 96 (1927), 360–366

### The bicyclic monoid ⟨p, q \| pq = 1⟩ is the universal obstruction to finite groups

**Remember:** Presenting ⟨p, q \| pq = 1⟩ puts every word in normal form q<sup>i</sup> p<sup>j</sup> and forces every proper quotient to collapse to a group.

*Rules out counterexamples.* Rank \#12130. MSC 20M05 (Free semigroups, generators and relations, word problems), 20M18. arXiv math.GR. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The bicyclic semigroup (monoid) B is the monoid presented by ⟨p, q \| pq = 1⟩, whose elements have unique normal form q<sup>i</sup> p<sup>j</sup> (i, j ≥ 0) and model unmatched parentheses in the Dyck language.

**Problem.** Andersen's lemma: every homomorphic image of the bicyclic monoid B is either isomorphic to B or a cyclic group; hence any simple semigroup with a non-primitive idempotent contains a copy of B.

**How the definition helps.** Reducing any pq immediately to 1 forces all products to take the form q<sup>i</sup> p<sup>j</sup>, and any nontrivial relation q<sup>i</sup> p<sup>j</sup> = q<sup>k</sup> p<sup>l</sup> collapses a power of q to a power of p, making p invertible and turning the image into a cyclic group (our own). In finite semigroups B cannot embed, explaining why finite simple semigroups are automatically completely simple (our own).

**Wikipedia:** [Bicyclic semigroup](https://en.wikipedia.org/wiki/Bicyclic_semigroup). It says: “the bicyclic semigroup is an algebraic object important for the structure theory of semigroups. Although it is in fact a monoid, it is usually referred to as simply a semigroup. It is perhaps most easily understood as the syntactic monoid describing the Dyck language of balanced pairs of parentheses.”

**Sources:**

- A. H. Clifford and G. B. Preston, The Algebraic Theory of Semigroups, Vol. I, AMS (1961)

### Monoid actions as functors form a presheaf topos

**Remember:** Viewing a monoid M as a one-object category identifies M-sets with presheaves on Mᵒᵖ, forming a Grothendieck topos.

*True by definition.* Rank \#1023. MSC 20M30 (Representation of semigroups; actions of semigroups on sets), 18F10. arXiv math.CT, math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** View a monoid M as a one-object category with multiplication as composition. A left M-action is a functor from this category to sets, and a map of actions is a natural transformation.

**Problem.** The category of left actions of any monoid M on sets is a Grothendieck topos. This means it is equivalent to a category of sheaves on a small category with a notion of covering.

**How the definition helps.** A functor from the one-object category M to sets is a presheaf on its opposite, so M-actions with their maps form a presheaf category (our own). Presheaves on any small category form a Grothendieck topos (our own).

**nLab:** [action](https://ncatlab.org/nlab/show/action), [category](https://ncatlab.org/nlab/show/category). It says: “The category of actions of M in C is then defined to be the functor category C<sup>(𝐁M)</sup>. When C is Set this is called MSet.”

**Wikipedia:** [Monoid](https://en.wikipedia.org/wiki/Monoid). It says: “A monoid is, essentially, the same thing as a category with a single object.”

**Sources:** none listed.

### Minimal two-sided ideals give every finite semigroup a completely simple kernel

**Remember:** Intersecting all two-sided ideals in a finite semigroup produces a unique minimal ideal that is completely simple.

*Makes the theorem clean to state or prove.* Rank \#8877. MSC 20M12 (Ideal theory for semigroups), 20M10. arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A minimal ideal (kernel) of a semigroup S is a nonempty two-sided ideal containing no strictly smaller nonempty two-sided ideal (for rings or semigroups with zero, a nonzero ideal minimal among nonzero ideals).

**Problem.** Suschkewitsch's theorem: every finite semigroup S has a unique minimal two-sided ideal K(S), and K(S) is a completely simple semigroup (hence isomorphic to a Rees matrix semigroup).

**How the definition helps.** For any two ideals I and J in a semigroup, their product IJ lies in I ∩ J, so in a finite semigroup the intersection of all ideals is nonempty and therefore the unique minimal ideal (our own). Finiteness supplies a primitive idempotent inside K(S), making it completely simple by Rees's theorem (our own).

**Wikipedia:** [Minimal ideal](https://en.wikipedia.org/wiki/Minimal_ideal). It says: “a minimal ideal of R is a non-zero ideal containing no other non-zero two-sided ideal of R”

**Sources:**

- A. Suschkewitsch, Über die endlichen Gruppen ohne das Gesetz der eindeutigen Umkehrbarkeit, Math. Ann. 99 (1928), 30–50

### Atomicity separates existence of irreducible factorizations from uniqueness

**Remember:** Calling non-units without proper factors atoms decouples existence of factorizations (from ACCP) from uniqueness.

*Rules out counterexamples.* Rank \#10926. MSC 20M13 (Arithmetic theory of semigroups), 13A05. arXiv math.AC, math.GR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An atom (irreducible element) of a cancellative monoid or integral domain is a non-unit that cannot be written as a product of two non-units; the structure is atomic if every non-unit is a finite product of atoms.

**Problem.** Every cancellative monoid (or integral domain) satisfying the ascending chain condition on principal ideals (ACCP) is atomic, cleanly isolating factorization existence from primality and uniqueness.

**How the definition helps.** If a non-unit failed to factor into atoms, splitting it repeatedly into non-units would build an infinite strictly ascending chain of principal ideals, contradicting ACCP in three lines (our own). Cohn's separation of atomicity from ACCP (and Grams's counterexample showing atomic does not imply ACCP) launched modern non-unique factorization theory in monoids (our own).

**Wikipedia:** [Atomic domain](https://en.wikipedia.org/wiki/Atomic_domain). It says: “an atomic domain or factorization domain is an integral domain in which every non-zero non-unit can be written in at least one way as a finite product of irreducible elements... More generally, any integral domain satisfying the ascending chain condition on principal ideals (ACCP) is an atomic domain.”

**Sources:**

- A. Geroldinger and F. Halter-Koch, Non-Unique Factorizations, Chapman &amp; Hall/CRC (2006)

### Trace monoids turn partial commutativity into concurrency and Cartier–Foata forms

**Remember:** Quotienting A\* by commuting pairs ab = ba yields traces with unique Cartier–Foata normal forms and dependency graphs.

*Makes the theorem clean to state or prove.* Rank \#8061. MSC 20M05 (Free semigroups, generators and relations, word problems), 68Q85. arXiv cs.FL, math.CO. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Given a symmetric irreflexive independence relation I on an alphabet A, the trace monoid (free partially commutative monoid) is the quotient of A\* by the commutation relations ab = ba for all (a, b) ∈ I.

**Problem.** Every trace admits a unique Cartier–Foata normal form of commuting letter blocks, yielding a combinatorial proof of MacMahon's master theorem and an exact algebraic model of concurrent processes.

**How the definition helps.** Because only length-preserving adjacent swaps ab = ba are allowed, every trace determines a unique labeled dependency DAG whose greedy minimal-layer decomposition is the Cartier–Foata form (our own). The Möbius inversion over cliques of commuting letters then recovers MacMahon's determinant identity (our own).

**Wikipedia:** [Trace monoid](https://en.wikipedia.org/wiki/Trace_monoid). It says: “The trace monoid or free partially commutative monoid is a monoid of traces. Traces were introduced by Pierre Cartier and Dominique Foata in 1969 to give a combinatorial proof of MacMahon's master theorem.”

**Sources:**

- P. Cartier and D. Foata, Problèmes combinatoires de commutation et réarrangements, Springer LNM 85 (1969)

### Involutive anti-automorphisms generalize group inversion to \*-semigroups

**Remember:** Adding a unary map with (x\*)\* = x and (xy)\* = y\*x\* captures matrix transposes and inverses without needing cancellation.

*Makes the theorem clean to state or prove.* Rank \#11594. MSC 20M15 (Mappings of semigroups), 20M75. arXiv math.GR, math.RA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A semigroup with involution (\*-semigroup) is a semigroup S equipped with a unary operation x ↦ x\* satisfying (x\*)\* = x and (xy)\* = y\*x\* for all x, y ∈ S.

**Problem.** Matrix rings under transpose/adjoint, inverse semigroups, and groups all become varieties of \*-semigroups, where regular \*-semigroups (xx\*x = x) generalize inverse semigroups via projection elements.

**How the definition helps.** Keeping only the two order-reversing involution laws of group inversion retains duality between left and right ideals (and projections e = e\* = e²) while accommodating singular matrices and diagram monoids where xx\* ≠ 1 (our own).

**Wikipedia:** [Semigroup with involution](https://en.wikipedia.org/wiki/Semigroup_with_involution). It says: “a semigroup with involution, or a \*-semigroup, is a semigroup equipped with an involutive anti-automorphism, which—roughly speaking—brings it closer to a group”

**Sources:**

- T. E. Nordahl and H. E. Scheiblich, Regular \*-semigroups, Semigroup Forum 16 (1978), 369–377

### Band-closed idempotents make orthodox semigroups yield explicit inverse quotients

**Remember:** Requiring the idempotents of a regular semigroup to form a subsemigroup makes V(a) = V(b) its least inverse congruence.

*Makes the theorem clean to state or prove.* Rank \#12916. MSC 20M19 (Orthodox semigroups), 20M17. arXiv math.GR. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** An orthodox semigroup is a regular semigroup whose set of idempotents E(S) is closed under multiplication (and hence forms a band).

**Problem.** Hall–Yamada theorem: in an orthodox semigroup S, two elements share the same set of weak inverses (V(a) = V(b)) precisely under the minimum inverse-semigroup congruence γ, and S embeds as a spined product of its band of idempotents and inverse quotient S/γ.

**How the definition helps.** Closure of E(S) under products guarantees that if x ∈ V(a) and y ∈ V(b) then yx ∈ V(ab), so having identical inverse sets is automatically a congruence collapsing E(S) to a semilattice (our own). Constructing the Hall fundamental representation on the band E(S) completes the structure theorem (our own).

**Wikipedia:** [Orthodox semigroup](https://en.wikipedia.org/wiki/Orthodox_semigroup). It says: “an orthodox semigroup is a regular semigroup whose set of idempotents forms a subsemigroup. In more recent terminology, an orthodox semigroup is a regular E-semigroup.”

**Sources:**

- T. E. Hall, On regular semigroups whose idempotents form a subsemigroup, Bull. Austral. Math. Soc. 1 (1969), 195–208

### Rees matrix semigroups classify all completely simple semigroups

**Remember:** Twisting I × G × Λ multiplication by a sandwich matrix P classifies every completely simple semigroup as M(G; I, Λ; P).

*True by definition.* Rank \#12616. MSC 20M17 (Regular semigroups), 20M10, 22A15. arXiv math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given a group G, index sets I and Λ, and a Λ × I sandwich matrix P = (p<sub>λ,i</sub>) with entries in G, the Rees matrix semigroup M(G; I, Λ; P) is I × G × Λ with multiplication (i, g, λ)(j, h, μ) = (i, g p<sub>λ,j</sub> h, μ).

**Problem.** Rees's theorem: a semigroup is completely simple (simple with a primitive idempotent) if and only if it is isomorphic to a Rees matrix semigroup M(G; I, Λ; P) over a group G.

**How the definition helps.** In a completely simple semigroup S, Green's egg-box is a single D-class whose H-classes are all isomorphic copies of one maximal subgroup G (our own). Indexing rows by R-classes I and columns by L-classes Λ, choosing representatives records the transition products in the sandwich matrix P, making multiplication match M(G; I, Λ; P) identically (our own). The same model with a zero adjoined classifies all completely 0-simple semigroups via regular matrices P (our own).

**Wikipedia:** [Rees matrix semigroup](https://en.wikipedia.org/wiki/Rees_matrix_semigroup). It says: “A semigroup is completely simple if and only if it is isomorphic to a Rees matrix semigroup over a group.”

**Sources:**

- D. Rees, On semi-groups, Math. Proc. Cambridge Philos. Soc. 36 (1940), 387–400
- J. M. Howie, Fundamentals of Semigroup Theory, Oxford University Press (1995)

### Multiplication-compatible orders classify positive varieties of regular languages

**Remember:** Requiring x ≤ y to imply zx ≤ zy and xz ≤ yz extends Eilenberg's variety theorem to positive (complement-free) languages.

*True by definition.* Rank \#12106. MSC 20M75 (Generalizations of semigroups), 06F05. arXiv cs.FL, math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An ordered semigroup (posemigroup) is a semigroup (S, ·) equipped with a partial order ≤ compatible with multiplication: x ≤ y implies zx ≤ zy and xz ≤ yz for all x, y, z ∈ S.

**Problem.** Pin's positive variety theorem: pseudovarieties of finite ordered monoids correspond bijectively to positive varieties of regular languages (closed under union, intersection, quotients, and inverse morphisms, without complementation).

**How the definition helps.** Replacing acceptance subsets by order ideals (downward-closed subsets) preserves union and intersection while dropping negation, and compatibility of ≤ with multiplication makes syntactic preorders well-defined (our own).

**Wikipedia:** [Ordered semigroup](https://en.wikipedia.org/wiki/Ordered_semigroup). It says: “an ordered semigroup is a semigroup (S,•) together with a partial order ≤ that is compatible with the semigroup operation, meaning that x ≤ y implies z•x ≤ z•y and x•z ≤ y•z for all x, y, z in S.”

**Sources:**

- J.-É. Pin, A variety theorem without complementation, Russian Math. (Iz. VUZ) 39 (1995), 80–90

### Synchronizing words identify resettable automata with rank-1 transition maps

**Remember:** A word mapping every state to one single state corresponds to a constant rank-1 element in the transition monoid.

*Makes the theorem clean to state or prove.* Rank \#9563. MSC 20M35 (Semigroups in automata theory, linguistics, etc.), 68Q70. arXiv cs.FL, math.CO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A synchronizing word (reset sequence) for a deterministic finite automaton is an input word w ∈ Σ\* whose induced state transformation sends every state q ∈ Q to the same single state.

**Problem.** An n-state DFA is synchronizing if and only if every pair of states can be merged by some word (yielding a polynomial-time check), and Černý's conjecture posits that the shortest synchronizing word has length at most (n − 1)².

**How the definition helps.** Because the transition monoid is closed under composition, merging pairs of states greedily reduces the image size step by step until a rank-1 constant map is reached, giving a trivial O(n³) bound immediately (our own). Sharpening the upper bound toward the tight Černý bound (n − 1)² remains a major open problem in algebraic automata theory (our own).

**Wikipedia:** [Synchronizing word](https://en.wikipedia.org/wiki/Synchronizing_word). It says: “a synchronizing word or reset sequence is a word in the input alphabet of the DFA that sends any state of the DFA to one and the same state.”

**Sources:**

- M. V. Volkov, Synchronizing automata and the Černý conjecture, LATA 2008, Springer LNCS 5196 (2008), 11–27

### Naming the unique inverse operation makes inverse semigroups a variety

**Remember:** Adding unary x⁻¹ to the signature turns inverse semigroups from a ∃!-axiom into a Birkhoff equational variety.

*True by definition. Confidence: medium.* Rank \#8705. MSC 20M18 (Inverse semigroups), 08B20. arXiv math.GR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** An inverse semigroup is a semigroup in which each element x has a unique inverse x⁻¹, with xx⁻¹x = x and x⁻¹xx⁻¹ = x⁻¹. Equivalently, it is a semigroup with a unary operation x ↦ x⁻¹ that satisfies four equations. They are xx⁻¹x = x, (x⁻¹)⁻¹ = x, (xy)⁻¹ = y⁻¹x⁻¹ and xx⁻¹yy⁻¹ = yy⁻¹xx⁻¹.

**Problem.** Inverse semigroups, with inverse as a specified operation, form a variety, a class defined by equations. So free inverse semigroups exist on every nonempty set of generators.

**How the definition helps.** A class defined by equations is closed under quotients, subalgebras and products, so the general free algebra theorem gives free objects (our own). Subalgebras must now be closed under inverse as well as product. The real work is to show that these equations give exactly the semigroups with unique inverses.

**Wikipedia:** [Inverse semigroup](https://en.wikipedia.org/wiki/Inverse_semigroup). It says: “A presentation of the free inverse semigroup on a set X may be obtained by considering the free semigroup with involution, where involution is the taking of the inverse, and then taking the quotient by the Vagner congruence”

**Sources:** none listed.

### Semigroupoids drop identity arrows to localize semigroup decompositions

**Remember:** A small category without mandatory identity arrows (a semigroupoid) lets Tilson's derived-category theorem split morphisms.

*Makes the theorem clean to state or prove.* Rank \#10287. MSC 20M75 (Generalizations of semigroups), 18B40. arXiv math.GR, math.CT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A semigroupoid (semicategory) consists of a set of objects and hom-sets Mor(A, B) with an associative partial composition Mor(A, B) × Mor(B, C) → Mor(A, C), without requiring identity arrows at every object.

**Problem.** Tilson's Derived Category Theorem: a semigroup homomorphism φ: S → T factors through a wreath product K ∘ T if and only if its derived semigroupoid D\_φ divides K.

**How the definition helps.** Because semigroups lack identities, localizing a semigroup morphism over elements of T naturally produces a multi-object structure without identity loops; dropping identities from small categories gives the exact category in which wreath-product division becomes a local test (our own).

**Wikipedia:** [Semigroupoid](https://en.wikipedia.org/wiki/Semigroupoid). It says: “a semigroupoid (also called semicategory, naked category or precategory) is a partial algebra that satisfies the axioms for a small category, except possibly for the requirement that there be an identity at each object... Semigroupoids have applications in the structural theory of semigroups.”

**Sources:**

- B. Tilson, Categories as algebra: an essential ingredient in the theory of monoids, J. Pure Appl. Algebra 48 (1987), 83–198

### Nilsemigroups isolate the nilpotent radical that obstructs regularity

**Remember:** Requiring xⁿ = 0 for every element isolates the nilpotent radical whose Rees quotient leaves nil-free structure.

*Rules out counterexamples.* Rank \#13043. MSC 20M11 (Radical theory for semigroups), 20M12. arXiv math.GR, math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A nilsemigroup (nil semigroup) is a semigroup S with a zero element 0 such that for every x ∈ S there exists a positive integer n with xⁿ = 0.

**Problem.** No nontrivial nilsemigroup can contain an identity element or a nonzero idempotent, and the union of all nil ideals forms a nil radical ideal whose Rees quotient has no nonzero nil ideals.

**How the definition helps.** If e² = e in a nilsemigroup then e = eⁿ = 0, so nil elements are strictly disjoint from regular idempotent structure and collapse cleanly under Rees quotients (our own). Establishing radical closure properties across semigroup extensions requires tracking nilpotency degrees of products in non-commutative ideals (our own).

**Wikipedia:** [Nilsemigroup](https://en.wikipedia.org/wiki/Nilsemigroup). It says: “a nilsemigroup or nilpotent semigroup is a semigroup whose every element is nilpotent.”

**Sources:**

- A. V. Kelarev, Ring Constructions and Applications, World Scientific (2002)
- P. A. Grillet, Semigroups: An Introduction to the Structure Theory, Marcel Dekker (1995)

### Quandle axioms encode the three Reidemeister moves into a complete knot invariant

**Remember:** Idempotence, right-invertibility, and self-distributivity match Reidemeister I–III, making quandles complete knot invariants.

*Makes the theorem clean to state or prove.* Rank \#7202. MSC 20N02 (Sets with a single binary operation (groupoids)), 57K12. arXiv math.GT, math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A quandle is a set Q with a binary operation ▷ (modeled on group conjugation a ▷ b = b⁻¹ab) that is idempotent (a ▷ a = a), right-invertible (each \_ ▷ b is a bijection), and right self-distributive ((a ▷ b) ▷ c = (a ▷ c) ▷ (b ▷ c)).

**Problem.** Joyce–Matveev theorem: the fundamental quandle of an oriented knot (presented by Wirtinger arc generators and crossing relations) is a complete knot invariant up to reversing orientation and mirror reflection.

**How the definition helps.** Each of the three quandle axioms corresponds literally to one of the three Reidemeister moves on knot diagrams, making invariance of quandle colorings immediate (our own). Completeness recovers the peripheral system (meridian and longitude inside the knot group) and applies Waldhausen's theorem for Haken 3-manifolds (our own).

**Wikipedia:** [Racks and quandles](https://en.wikipedia.org/wiki/Racks_and_quandles). It says: “racks and quandles are sets with binary operations satisfying axioms analogous to the Reidemeister moves used to manipulate knot diagrams... In particular, the definition of a quandle axiomatizes the properties of conjugation in a group.”

**Sources:**

- D. Joyce, A classifying invariant of knots, the knot quandle, J. Pure Appl. Algebra 23 (1982), 37–65

### Planar ternary rings coordinatize every projective plane without Desargues's theorem

**Remember:** Fusing addition and multiplication into T(a, b, c) coordinatizes every projective plane, even non-Desarguesian ones.

*Makes the theorem clean to state or prove.* Rank \#6024. MSC 20N15 (n-ary systems (n≥ 3)), 51A35, 12K99. arXiv math.CO, math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A planar ternary ring (PTR) is a set R with distinct elements 0, 1 and a ternary operation T: R³ → R (modeling ab + c) satisfying unique-line intersection and unique-slope solvability axioms.

**Problem.** Hall's coordinatization theorem: every projective plane arises from a planar ternary ring, and geometric axioms (Moufang, Desargues, Pappus) translate directly into algebraic properties of T (alternative division ring, skew field, field).

**How the definition helps.** In non-Desarguesian planes, lines y = T(x, m, b) need not split linearly into addition plus multiplication; fusing both into a single ternary operation T captures the exact incidence axioms of points and lines with zero extra assumptions (our own).

**Wikipedia:** [Planar ternary ring](https://en.wikipedia.org/wiki/Planar_ternary_ring). It says: “A planar ternary ring (PTR) or ternary field is a special type of ternary system used by Marshall Hall to construct projective planes by means of coordinates... we can think of a planar ternary ring as a generalization of a field where the ternary operation takes the place of both addition and multiplication.”

**Sources:**

- M. Hall, Projective planes, Trans. AMS 54 (1943), 229–277
- D. R. Hughes and F. C. Piper, Projective Planes, Springer (1973)

### Isotopy turns every quasigroup into a loop while preserving groups up to isomorphism

**Remember:** Row, column, and output bijections turn any quasigroup into a loop, while loops isotopic to groups stay isomorphic.

*Makes the theorem clean to state or prove.* Rank \#12127. MSC 20N05 (Loops, quasigroups). arXiv math.GR, math.CO. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** An isotopy between quasigroups (Q, ·) and (P, ∘) is a triple of bijections (α, β, γ) from Q to P such that α(x) ∘ β(y) = γ(x · y) for all x, y ∈ Q.

**Problem.** Every quasigroup is isotopic to a loop, and Albert's theorem states that any loop isotopic to a group is actually isomorphic to that group.

**How the definition helps.** Choosing fixed elements u, v ∈ Q and defining x ∘ y = R<sub>v</sub>⁻¹(x) · L<sub>u</sub>⁻¹(y) turns uv into a two-sided identity via a principal isotopy (our own). In a group, any principal isotope x ∘ y = x a⁻¹ y has identity a and is isomorphic to the original group via x ↦ xa (our own).

**Wikipedia:** [Isotopy of loops](https://en.wikipedia.org/wiki/Isotopy_of_loops). It says: “Each quasigroup is isotopic to a loop... An isotopy is a homotopy for which each of the three maps (α, β, γ) is a bijection... In terms of Latin squares, an isotopy (α, β, γ) is given by a permutation of rows α, a permutation of columns β, and a permutation on the underlying element set γ.”

**Sources:**

- A. A. Albert, Quasigroups. I, Trans. AMS 54 (1943), 507–519

### The medial law makes multiplication a morphism and unital magmas commutative

**Remember:** The identity (xy)(uv) = (xu)(yv) says multiplication M × M → M is a homomorphism, giving Eckmann–Hilton and Toyoda–Bruck.

*True by definition.* Rank \#11803. MSC 20N02 (Sets with a single binary operation (groupoids)), 20N05. arXiv math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A medial magma (entropic groupoid) is a magma satisfying the medial identity (x · y) · (u · v) = (x · u) · (y · v) for all x, y, u, v.

**Problem.** A medial magma has an identity element if and only if it is a commutative monoid (Eckmann–Hilton), and by the Bruck–Murdoch–Toyoda theorem every medial quasigroup is affine: x · y = α(x) + β(y) + c over an abelian group.

**How the definition helps.** Setting y = u = 1 in (x·y)·(u·v) = (x·u)·(y·v) yields associativity, while x = v = 1 yields commutativity in one line (our own). For medial quasigroups, isotopy fixes a basepoint to turn the two translations into commuting automorphisms α, β of an abelian group (our own).

**Wikipedia:** [Medial magma](https://en.wikipedia.org/wiki/Medial_magma). It says: “a medial magma or medial groupoid is a magma or groupoid (that is, a set with a binary operation) that satisfies the identity (x • y) • (u • v) = (x • u) • (y • v)... a medial magma has an identity element if and only if it is a commutative monoid. The "only if" direction is the Eckmann–Hilton argument.”

**Sources:**

- J. Ježek and T. Kepka, Medial Groupoids, Rozpravy ČSAV (1983)

### Post's coset theorem embeds every n-ary group inside an ordinary covering group

**Remember:** Extending associativity and unique solvability to an n-ary product makes every n-ary group a coset inside an ordinary group.

*Makes the theorem clean to state or prove.* Rank \#12190. MSC 20N15 (n-ary systems (n≥ 3)). arXiv math.GR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** An n-ary (polyadic) group is a set G with an n-ary operation \[x<sub>1</sub>, …, x<sub>n</sub>\] satisfying n-ary associativity (all bracketings of 2n − 1 elements agree) and unique solvability for any single missing argument.

**Problem.** Post's coset theorem (and Hosszú–Gluskin theorem): every n-ary group embeds as a generating coset of a normal subgroup of index dividing n − 1 in an ordinary covering group, and its operation takes the form x<sub>1</sub> φ(x<sub>2</sub>) ⋯ φ<sup>n−1</sup>(x<sub>n</sub>) c.

**How the definition helps.** Formal products of length k (mod n − 1) collapse by n-ary associativity into a graded covering group G\* whose degree-1 coset is G itself (our own). Fixing a basepoint in G extracts the automorphism φ and twist c of the Hosszú–Gluskin formula (our own).

**Wikipedia:** [N-ary group](https://en.wikipedia.org/wiki/N-ary_group). It says: “an n-ary group (also called a polyadic group, an n-group, or a multiary group) is a generalization of the concept of a group to a set G with an n-ary operation instead of a binary operation... Post gave a structure theorem for an n-ary group in terms of an associated group.”

**Sources:**

- E. L. Post, Polyadic groups, Trans. AMS 48 (1940), 208–350

### One-sided Bol identities preserve power-associativity and isolate Moufang loops

**Remember:** Weakening associativity to a(b(ac)) = (a(ba))c keeps unique powers and makes flexible Bol loops exactly Moufang.

*Makes the theorem clean to state or prove.* Rank \#12964. MSC 20N05 (Loops, quasigroups). arXiv math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A left Bol loop is a loop satisfying a(b(ac)) = (a(ba))c for all a, b, c; a right Bol loop satisfies the mirror identity ((ca)b)a = c((ab)a).

**Problem.** Every Bol loop is power-associative (single elements generate associative cyclic groups) and has the left (or right) inverse property, and a Bol loop is Moufang if and only if it is flexible (a(ba) = (ab)a).

**How the definition helps.** Setting b = 1 gives left alternativity a(ac) = (aa)c, while setting c = a⁻¹ yields left inverses, enabling induction on powers of a single element (our own). Combining left and right Bol (or adding flexibility) immediately recovers the full Moufang identity (our own).

**Wikipedia:** [Bol loop](https://en.wikipedia.org/wiki/Bol_loop). It says: “A loop, L, is said to be a left Bol loop if it satisfies the identity a(b(ac))=(a(ba))c, for every a,b,c in L... A loop is both left Bol and right Bol if and only if it is a Moufang loop. Alternatively, a right or left Bol loop is Moufang if and only if it satisfies the flexible identity a(ba) = (ab)a .”

**Sources:**

- G. Bol, Gewebe und Gruppen, Math. Ann. 114 (1937), 414–431
- H. O. Pflugfelder, Quasigroups and Loops: Introduction, Heldermann (1990)

### Para-associative semiheaps capture ternary composition of heterogeneous relations

**Remember:** Reversing the middle bracket in \[\[a,b,c\],d,e\] = \[a,\[d,c,b\],e\] = \[a,b,\[c,d,e\]\] axiomatizes R ∘ S⁻¹ ∘ T on relations.

*Makes the theorem clean to state or prove.* Rank \#13187. MSC 20N10 (Ternary systems (heaps, semiheaps, heapoids, etc.)). arXiv math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A semiheap is a nonempty set H with a ternary operation \[x, y, z\] obeying para-associativity: \[\[a, b, c\], d, e\] = \[a, \[d, c, b\], e\] = \[a, b, \[c, d, e\]\]; it is a heap when every element is biunitary (\[h, h, k\] = k = \[k, h, h\]).

**Problem.** Wagner's representation theorem: every semiheap embeds into the semiheap of binary relations between two sets X and Y under the ternary operation \[R, S, T\] = R ∘ S⁻¹ ∘ T.

**How the definition helps.** Binary relations from X to Y cannot be composed directly when X ≠ Y, but inverting the middle relation S produces a composable chain R ∘ S⁻¹ ∘ T whose reversal law (S ∘ T⁻¹ ∘ U)⁻¹ = U⁻¹ ∘ T ∘ S⁻¹ is literally the reversed middle bracket of para-associativity (our own).

**Wikipedia:** [Heap (mathematics)](https://en.wikipedia.org/wiki/Heap_%28mathematics%29). It says: “a semiheap is an algebraic structure consisting of a non-empty set H with a ternary operation denoted \[x,y,z\]∈H that satisfies a modified associativity property: ∀a,b,c,d,e∈H\[\[a,b,c\],d,e\]=\[a,\[d,c,b\],e\]=\[a,b,\[c,d,e\]\]. A biunitary element h of a semiheap satisfies \[h,h,k\] = k = \[k,h,h\] for every k in H. A heap is a semiheap in which every element is biunitary.”

**Sources:**

- C. Hollings, Mathematics across the Iron Curtain: A History of the Algebraic Theory of Semigroups, AMS (2014)

### Associative set-valued products with reproduction make double cosets a hypergroup

**Remember:** Allowing products x ⋆ y to be nonempty subsets with a ⋆ H = H = H ⋆ a turns double cosets G // K into Marty hypergroups.

*Makes the theorem clean to state or prove.* Rank \#13434. MSC 20N20 (Hypergroups). arXiv math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Marty hypergroup is a nonempty set H with an associative multi-valued operation ⋆: H × H → 𝒫\*(H) (nonempty subsets) satisfying the reproduction axiom a ⋆ H = H ⋆ a = H for all a ∈ H.

**Problem.** For any subgroup K of a group G, the set of double cosets G // K forms a hypergroup under (KxK) ⋆ (KyK) = {KzK : z ∈ xKy}, giving quotients by non-normal subgroups a group-like algebraic structure.

**How the definition helps.** When K is not normal, multiplying two cosets yields a union of several cosets rather than a single coset; letting the operation return nonempty subsets keeps associativity and surjectivity (reproduction) exact without forcing normality (our own).

**Wikipedia:** [Hyperstructure](https://en.wikipedia.org/wiki/Hyperstructure). It says: “(H,⋆) is a semihypergroup if (⋆) is an associative hyperoperation, i.e. x⋆(y⋆z)=(x⋆y)⋆z for all x,y,z∈H. Furthermore, a hypergroup is a semihypergroup (H,⋆), where the reproduction axiom is valid, i.e. a⋆H=H⋆a=H for all a∈H.”

**Sources:**

- P. Corsini, Prolegomena of Hypergroup Theory, Aviani Editore (1993)

### Rosenfeld's level-cut theorem identifies fuzzy subgroups with nested subgroup chains

**Remember:** Requiring s(xy⁻¹) ≥ min(s(x), s(y)) makes s a fuzzy subgroup iff every closed α-cut {x : s(x) ≥ α} is an ordinary subgroup.

*Makes the theorem clean to state or prove.* Rank \#12089. MSC 20N25 (Fuzzy groups), 03E72, 08A72. arXiv math.GR, math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A fuzzy subgroup of a group G is a function s: G → \[0, 1\] such that s(xy) ≥ min(s(x), s(y)) and s(x⁻¹) ≥ s(x) for all x, y ∈ G.

**Problem.** Level-cut characterization (Rosenfeld): a map s: G → \[0, 1\] is a fuzzy subgroup of G if and only if for every λ ∈ \[0, 1\], every nonempty closed level cut {x ∈ G : s(x) ≥ λ} is an ordinary subgroup of G.

**How the definition helps.** The inequality s(xy⁻¹) ≥ min(s(x), s(y)) literally says that if both x and y exceed threshold λ then so does xy⁻¹, reducing fuzzy subgroup theorems directly to nested chains of classical subgroups (our own).

**Wikipedia:** [Fuzzy subalgebra](https://en.wikipedia.org/wiki/Fuzzy_subalgebra). It says: “A fuzzy subset s of an algebraic structure defines a fuzzy subalgebra if and only if for every λ in \[0,1\], the closed cut {x ∈ D : s(x)≥ λ} of s is a subalgebra.”

**Sources:**

- A. Rosenfeld, Fuzzy groups, J. Math. Anal. Appl. 35 (1971), 512–517
- J. N. Mordeson, K. R. Bhutani, and A. Rosenfeld, Fuzzy Group Theory, Springer (2005)

### Gyroautomorphisms restore group-like associativity for relativistic velocity addition

**Remember:** Tracking non-associativity by gyr\[a,b\] restores a ⊕ (b ⊕ c) = (a ⊕ b) ⊕ gyr\[a,b\]c for boosts and hyperbolic space.

*Makes the theorem clean to state or prove.* Rank \#10633. MSC 20N05 (Loops, quasigroups), 51M10. arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A gyrogroup is a groupoid (G, ⊕) with a left identity, left inverses, and an automorphism gyr\[a, b\] ∈ Aut(G) satisfying left gyroassociativity a ⊕ (b ⊕ c) = (a ⊕ b) ⊕ gyr\[a, b\]c and the left loop property gyr\[a, b\] = gyr\[a ⊕ b, b\].

**Problem.** Relativistic Einstein velocity addition on the open unit ball (and Möbius addition in Poincaré hyperbolic geometry) forms a gyrocommutative gyrogroup where gyr\[u, v\] is precisely Thomas precession.

**How the definition helps.** Rather than fighting the non-associativity of Lorentz boosts without rotations, isolating the defect rotation explicitly as gyr\[a, b\] makes every gyrogroup a left Bol loop whose algebraic calculus parallels Euclidean vector spaces (our own).

**Wikipedia:** [Gyrovector space](https://en.wikipedia.org/wiki/Gyrovector_space). It says: “Ungar introduced the concept of gyrovectors that have addition based on gyrogroups instead of vectors which have addition based on groups... This is achieved by introducing "gyro operators"; two 3d velocity vectors are used to construct an operator, which acts on another 3d velocity.”

**Sources:**

- A. A. Ungar, Analytic Hyperbolic Geometry and Albert Einstein's Special Theory of Relativity, World Scientific (2008)

### The Moufang identity makes every two-generator subloop a group

**Remember:** Weakening associativity to z(x(zy)) = ((zx)z)y forces any two elements of a Moufang loop to generate an associative group.

*Makes the theorem clean to state or prove.* Rank \#8396. MSC 20N05 (Loops, quasigroups). arXiv math.GR, math.RA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Moufang loop is a loop (a quasigroup with two-sided identity) satisfying the Moufang identity z(x(zy)) = ((zx)z)y for all x, y, z, as satisfied by the nonzero octonions.

**Problem.** Moufang's theorem: if three elements x, y, z of a Moufang loop associate ((xy)z = x(yz)), they generate a group; in particular every Moufang loop is di-associative (any two elements generate a group).

**How the definition helps.** Setting variables to 1 immediately yields the left/right alternative and flexible laws, giving well-defined inverses and powers (our own). The Moufang identity encodes that left, right, and bimultiplication by z form an autotopy of the loop, allowing induction on word length whenever three generators associate (our own). Applying this to {x, y, 1} yields di-associativity, explaining why octonion subalgebras generated by two elements stay associative (our own).

**Wikipedia:** [Moufang loop](https://en.wikipedia.org/wiki/Moufang_loop). It says: “Moufang's theorem states that when three elements x, y, and z in a Moufang loop obey the associative law: (xy)z = x(yz) then they generate an associative subloop; that is, a group.”

**Sources:**

- R. Moufang, Zur Struktur von Alternativkörpern, Math. Ann. 110 (1935), 416–430
- H. O. Pflugfelder, Quasigroups and Loops: Introduction, Heldermann Verlag (1990)

### Making left and right division operations turns quasigroups into a variety

**Remember:** Adding explicit /, ∖ operations obeying cancellation laws makes quasigroups a Birkhoff equational variety.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#7197. MSC 20N05 (Loops, quasigroups), 08B05. arXiv math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A quasigroup is a set with three binary operations: multiplication, right division / and left division ∖. They satisfy the equations (x/y)y = x, (xy)/y = x, x(x∖y) = y and x∖(xy) = y. So each division undoes multiplication on one side.

**Problem.** Quasigroups are exactly the sets with a multiplication for which ax = b and ya = b always have unique solutions x and y. They are defined by equations alone, so quasigroups can be defined inside any category with finite products.

**How the definition helps.** The equations make left and right multiplication by any a invertible, with the divisions as inverses (our own). So ax = b and ya = b have unique solutions (our own). Conversely, unique solutions determine the divisions (our own). Equations between operations make sense in any category with finite products (our own).

**nLab:** [quasigroup](https://ncatlab.org/nlab/show/quasigroup). It says: “Thus quasigroups are described by a Lawvere theory and can therefore be internalized into any cartesian monoidal category.”

**Sources:**

- [R. H. Bruck, A Survey of Binary Systems, Springer (1958)](https://doi.org/10.1007/978-3-662-35338-7)

### Total variation mixing time makes card-shuffling thresholds sharp and ε-robust

**Remember:** Measuring max<sub>A</sub> \|P<sup>t</sup>(x, A) − π(A)\| makes mixing time submultiplicative and proves 7 riffle shuffles mix 52 cards.

*Makes the theorem clean to state or prove.* Rank \#7595. MSC 20P05 (Probabilistic methods in group theory), 60J10. arXiv math.PR, math.GR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The total variation mixing time t<sub>mix</sub>(ε) of a random walk on a finite group G is the smallest t ≥ 0 such that max<sub>A ⊆ G</sub> \|P<sup>t</sup>(e, A) − \|A\|/\|G\|\| ≤ ε (conventionally ε = 1/4).

**Problem.** Total variation distance is submultiplicative across independent blocks, so changing ε &lt; 1/2 alters t<sub>mix</sub>(ε) by at most a logarithmic factor, and exact analysis shows 7 riffle shuffles suffice to randomize a 52-card deck (Bayer–Diaconis).

**How the definition helps.** Taking the supremum over all events A ⊆ G equals ½‖P<sup>t</sup> − U‖<sub>1</sub> and couples directly to optimal couplings and strong stationary times, making upper bounds effortless once a coupling or character bound is found (our own).

**Wikipedia:** [Markov chain mixing time](https://en.wikipedia.org/wiki/Markov_chain_mixing_time). It says: “total variation distance mixing time, is defined as the smallest t such that the total variation distance of probability measures is small... Choosing a different ε, as long as ε&lt;1/2, can only change the mixing time up to a constant factor... Dave Bayer and Persi Diaconis (1992) proved that the number of riffle shuffles needed to mix an ordinary 52 card deck is 7.”

**Sources:**

- D. A. Levin, Y. Peres, and E. L. Wilmer, Markov Chains and Mixing Times, AMS (2009)

### Spectral expansion turns Kazhdan quotients into fast-mixing Cayley expanders

**Remember:** A uniform Cayley spectral gap forces O(log \|G\|) mixing and turns Kazhdan's property (T) into explicit expander families.

*Makes the theorem clean to state or prove.* Rank \#1927. MSC 20P05 (Probabilistic methods in group theory), 05C48. arXiv math.GR, math.CO. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A family of d-regular graphs (in particular Cayley graphs Cay(G<sub>n</sub>, S<sub>n</sub>)) is an expander family if its spectral gap d − λ<sub>2</sub> (or equivalently edge expansion) is bounded below by a uniform constant ε &gt; 0 as \|G<sub>n</sub>\| → ∞.

**Problem.** Margulis's theorem: finite quotients of any finitely generated group with Kazhdan's property (T) form an explicit expander family, and random walks on any expander Cayley graph mix in O(log \|G\|) steps.

**How the definition helps.** The spectral gap controls ℓ² contraction of the walk operator exponentially at every step, giving logarithmic mixing in three lines of Cauchy–Schwarz, while property (T) provides the exact uniform spectral gap across all finite quotients (our own).

**Wikipedia:** [Expander graph](https://en.wikipedia.org/wiki/Expander_graph), [Kazhdan's property (T)](https://en.wikipedia.org/wiki/Kazhdan%27s_property_%28T%29). It says: “an expander graph is a sparse graph that has strong connectivity properties, quantified using vertex, edge or spectral expansion.”

**Sources:**

- A. Lubotzky, Discrete Groups, Expanding Graphs and Invariant Measures, Birkhäuser (1994)
- S. Hoory, N. Linial, and A. Wigderson, Expander graphs and their applications, Bull. AMS 43 (2006), 439–561

### Cycle-index generating functions make random permutation counts Poisson

**Remember:** Exponential generating functions for S<sub>n</sub> cycle counts make independent Poisson limits and Erdős–Turán order laws routine.

*Makes the theorem clean to state or prove.* Rank \#9715. MSC 20P05 (Probabilistic methods in group theory), 05A16. arXiv math.PR, math.CO. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A uniform random permutation σ ∈ S<sub>n</sub> has cycle-count vector (C<sub>1</sub>, …, C<sub>n</sub>) recording the number of disjoint cycles of each length; its exponential generating function factors as exp(∑<sub>k≥1</sub> u<sub>k</sub> z<sup>k</sup> / k).

**Problem.** The counts C<sub>1</sub>, …, C<sub>m</sub> of short cycles converge jointly to independent Poisson(1/k) variables, the total cycle count has mean H<sub>n</sub> \~ log n, and log ord(σ) obeys the Erdős–Turán central limit law (½ log²n ± √(⅓ log³n)).

**How the definition helps.** Because every permutation decomposes uniquely into a set of disjoint cycles, the exponential formula factors the joint generating function across cycle lengths, making independent Poisson limits drop out by coefficient extraction (our own).

**Wikipedia:** [Random permutation statistics](https://en.wikipedia.org/wiki/Random_permutation_statistics). It says: “The statistics of random permutations, such as the cycle structure of a random permutation, are of fundamental importance... These generating functions depend in a fundamental way on the generating functions of random permutation statistics.”

**Sources:**

- R. Arratia, A. D. Barbour, and S. Tavaré, Logarithmic Combinatorial Structures, EMS (2003)
- P. Erdős and P. Turán, On some problems of a statistical group-theory. I, Z. Wahrsch. 4 (1965), 175–186

### Riffle shuffles give closed-form convolutions on S<sub>n</sub> via rising sequences

**Remember:** Binomial packet cuts make k riffle shuffles a 2<sup>k-shuffle</sup>, giving exact S<sub>n</sub> probabilities from rising-sequence counts.

*Makes the theorem clean to state or prove.* Rank \#9298. MSC 20P05 (Probabilistic methods in group theory), 05A05. arXiv math.PR, math.CO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A riffle shuffle permutation in S<sub>n</sub> is obtained by splitting n cards into two packets and interleaving them; in the Gilbert–Shannon–Reeds model, packet sizes are Binomial(n, 1/2) and all interleavings are equally likely.

**Problem.** Bayer–Diaconis theorem: after k riffle shuffles, the probability of a permutation π ∈ S<sub>n</sub> depends only on its number of rising sequences r(π), namely C(2<sup>k</sup> + n − r(π), n) / 2<sup>kn</sup>, proving a sharp cutoff at (3/2) log<sub>2</sub> n shuffles.

**How the definition helps.** Viewing the inverse shuffle as tagging each card with a fair coin bit makes k successive shuffles identical to assigning independent k-bit tags and sorting stably, so the exact distribution collapses to counting monotone runs (our own).

**Wikipedia:** [Riffle shuffle permutation](https://en.wikipedia.org/wiki/Riffle_shuffle_permutation). It says: “a riffle shuffle permutation is a permutation of a set of n ordered items that can be obtained by a single riffle shuffle, in which a sorted deck of n cards (increasing top-to-bottom) is cut into two packets and then the two packets are interleaved”

**Sources:**

- D. Bayer and P. Diaconis, Trailing the dovetail shuffle to its lair, Ann. Appl. Probab. 2 (1992), 294–313

### Finite Morley rank enforces DCC on definable subgroups like algebraic groups

**Remember:** Requiring definable sets to have finite Morley rank and degree forces descending chains of definable subgroups to stop.

*True by definition.* Rank \#12429. MSC 20A15 (Applications of logic to group theory), 03C45. arXiv math.LO, math.GR. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A group G has finite Morley rank if its first-order definable sets carry an ordinal-valued dimension (Morley rank) taking only finite values, together with finite Morley degree counting maximal disjoint pieces of the same rank.

**Problem.** Every group of finite Morley rank satisfies the descending chain condition on definable subgroups, has a unique smallest finite-index definable connected component G°, and admits Sylow-like and algebraic-group-like structure theory (Cherlin–Zilber).

**How the definition helps.** A proper definable subgroup of finite index cuts Morley degree at least in half, while an infinite-index definable subgroup strictly lowers the finite Morley rank, so any descending chain must terminate in finitely many steps (our own). The hard work is proving the Zilber indecomposability theorem and classifying simple groups of finite Morley rank (our own).

**Wikipedia:** [Stable group](https://en.wikipedia.org/wiki/Stable_group). It says: “A group of finite Morley rank is an abstract group G such that the formula x = x has finite Morley rank for the model G. It follows from the definition that the theory of a group of finite Morley rank is ω-stable; therefore groups of finite Morley rank are stable groups.”

**Sources:**

- Borovik &amp; Nesin, Groups of Finite Morley Rank (1994)

### Metric ultraproducts of Sₙ make sofic groups surjunctive

**Remember:** Embedding G into a Hamming-metric ultraproduct of finite symmetric groups lets pigeonhole prove surjunctivity.

*True by definition.* Rank \#12297. MSC 20A15 (Applications of logic to group theory), 20E26. arXiv math.GR, math.LO. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A group G is sofic if it embeds into a metric ultraproduct of finite symmetric groups Sₙ equipped with the normalized Hamming metric, such that distinct elements of G lie at distance 1.

**Problem.** Every sofic group is surjunctive (Gromov–Weiss): every injective continuous G-equivariant cellular automaton on A<sup>G</sup> (for finite alphabet A) is automatically surjective. Sofic groups also satisfy Kaplansky's direct finiteness conjecture.

**How the definition helps.** Approximating G on large finite subsets by permutations in Sₙ turns an injective shift map into a nearly injective map on finite coloring sets of identical cardinality, where the pigeonhole principle forces near-surjectivity and hence surjectivity in the limit (our own). The deep open problem is whether any non-sofic group exists (our own).

**Wikipedia:** [Sofic group](https://en.wikipedia.org/wiki/Sofic_group). It says: “In mathematics, a sofic group is a group whose Cayley graph is an initially subamenable graph, or equivalently a subgroup of an ultraproduct of finite-rank symmetric groups such that every two distinct elements of the group have distance 1.”

**Sources:**

- Gromov, Endomorphisms of symbolic algebraic varieties (1999)

### Deligne–Lusztig cohomology builds all characters of finite groups of Lie type

**Remember:** Taking alternating ℓ-adic cohomology of the Deligne–Lusztig variety X<sub>w</sub> induces characters even from non-split tori.

*Makes the theorem clean to state or prove.* Rank \#4337. MSC 20C33 (Representations of finite groups of Lie type), 20G40. arXiv math.RT, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a reductive algebraic group G over F̄<sub>q</sub> with Frobenius F and an F-stable maximal torus T, the Deligne–Lusztig virtual character R<sub>T</sub><sup>G</sup>(θ) is the alternating sum ∑ (−1)<sup>i</sup> \[H<sub>c</sub><sup>i</sup>(X̃, ℚ̄\_ℓ)\_θ\] on compactly supported ℓ-adic cohomology of the associated Lang-map variety.

**Problem.** Deligne–Lusztig theory constructs virtual characters for every F-stable maximal torus T and character θ of T<sup>F</sup>, proving that every irreducible representation of a finite group of Lie type G<sup>F</sup> occurs in some R<sub>T</sub><sup>G</sup>(θ).

**How the definition helps.** Whereas parabolic induction fails for non-split tori (which lie in no F-stable Borel subgroup), lifting to alternating ℓ-adic cohomology turns the Grothendieck–Lefschetz trace formula into a geometric character formula with exact orthogonality relations (our own). Computing individual cohomology groups and unipotent characters led to Lusztig's full classification (our own).

**Wikipedia:** [Deligne–Lusztig theory](https://en.wikipedia.org/wiki/Deligne%E2%80%93Lusztig_theory). It says: “In mathematics, Deligne–Lusztig theory is a way of constructing linear representations of finite groups of Lie type using ℓ-adic cohomology (Étale cohomology) with compact support, introduced by Pierre Deligne and George Lusztig (1976).”

**Sources:**

- Carter, Finite Groups of Lie Type: Conjugacy Classes and Complex Characters (1985)

### Bar-invariance with negative-degree tails fixes the Kazhdan–Lusztig basis

**Remember:** Requiring C'<sub>w</sub> to be bar-invariant with strictly negative v-powers for y &lt; w pins down every Kazhdan–Lusztig polynomial.

*True by definition.* Rank \#3765. MSC 20C08 (Hecke algebras and their representations), 20F55. arXiv math.RT, math.GR. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** In the Iwahori–Hecke algebra H<sub>v</sub>(W) with bar involution sending v ↦ v⁻¹ and H<sub>w</sub> ↦ H<sub>w⁻¹</sub>⁻¹, the Kazhdan–Lusztig basis element C'<sub>w</sub> is the unique bar-invariant element of the form H<sub>w</sub> + ∑<sub>y&lt;w</sub> p<sub>y,w</sub>(v) H<sub>y</sub> with p<sub>y,w</sub> ∈ v⁻¹ℤ\[v⁻¹\].

**Problem.** Kazhdan and Lusztig proved that this unique basis exists for every Coxeter group, its coefficients P<sub>y,w</sub>(q) have nonnegative integer coefficients (Elias–Williamson), and they compute intersection cohomology of Schubert varieties and simple-module multiplicities.

**How the definition helps.** If two such bar-invariant elements existed, their difference would be bar-invariant yet have only strictly negative v-powers, forcing it to vanish identically (our own). Existence follows by triangular induction using R-polynomials, while positivity required Soergel bimodules and Hodge theory (our own).

**Wikipedia:** [Kazhdan–Lusztig polynomial](https://en.wikipedia.org/wiki/Kazhdan%E2%80%93Lusztig_polynomial). It says: “In the mathematical field of representation theory, a Kazhdan–Lusztig polynomial Py,w(q) is a member of a family of integral polynomials introduced by David Kazhdan and George Lusztig (1979). They are indexed by pairs of elements y, w of a Coxeter group W”

**Sources:**

- Kazhdan &amp; Lusztig, Representations of Coxeter groups and Hecke algebras (1979)

### The Monster vertex algebra turns Monster traces into modular Hauptmoduln

**Remember:** Grading the Moonshine vertex operator algebra V<sup>♮</sup> with Aut(V<sup>♮</sup>) = M makes its graded dimensions equal j(τ) − 744.

*Makes the theorem clean to state or prove.* Rank \#5579. MSC 20C34 (Representations of sporadic groups), 11F22. arXiv math.RT, math.NT. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The moonshine module V<sup>♮</sup> is the ℤ-graded vertex operator algebra constructed by Frenkel, Lepowsky, and Meurman whose full automorphism group is the Monster sporadic simple group M.

**Problem.** Borcherds's proof of the Conway–Norton monstrous moonshine conjectures shows that for every g ∈ M, the McKay–Thompson series T<sub>g</sub>(τ) = ∑ Tr(g \| V<sup>♮</sup><sub>n</sub>) q<sup>n−1</sup> is the Hauptmodul of a genus-zero discrete subgroup of SL₂(ℝ).

**How the definition helps.** Packaging the mysterious McKay coincidence 196884 = 1 + 196883 into a graded M-module with vertex-algebra structure gives a canonical trace series for every conjugacy class of M (our own). The monumental work is Borcherds's construction of the Monster Lie algebra via the no-ghost theorem to prove replication identities (our own).

**Wikipedia:** [Monstrous moonshine](https://en.wikipedia.org/wiki/Monstrous_moonshine). It says: “The monstrous moonshine is now known to be underlain by a vertex operator algebra called the moonshine module (or monster vertex algebra) constructed by Igor Frenkel, James Lepowsky, and Arne Meurman in 1988, which has the monster group as its group of symmetries.”

**Sources:**

- Borcherds, Monstrous moonshine and monstrous Lie superalgebras (1992)

### Soergel bimodules categorify the Hecke quadratic relation

**Remember:** Tensoring graded invariant bimodules turns b² = (v + v⁻¹)b into the direct-sum splitting B ⊗ B ≅ B(1) ⊕ B(−1).

*True by definition. Confidence: medium.* Rank \#8018. MSC 20C08 (Hecke algebras and their representations), 20F55, 18N25. arXiv math.RT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Take S₂ = {1, s}. Let R = ℝ\[x\] with x in degree 2, let s send x to −x, and let R₀ = ℝ\[x²\] be the invariants. Let B be the graded R-bimodule R ⊗ R, tensored over R₀, with the grading moved down by 1. Soergel bimodules are the direct summands of direct sums of shifts of R, B, B ⊗ B, … (tensor over R). For a Coxeter group W, R is the polynomial ring of a representation and there is one such B for each simple reflection. The Hecke algebra of S₂ has basis 1, H over ℤ\[v, v⁻¹\], with H·H = (v⁻¹ − v)H + 1.

**Problem.** In the Hecke algebra of S₂, b = H + v satisfies b·b = (v + v⁻¹)b, and for bimodules B ⊗ B ≅ B(1) ⊕ B(−1), where (1) moves the grading down by 1. Soergel's theorem: let W act faithfully on a finite-dimensional space over an infinite field of characteristic not 2, with exactly the reflections fixing a hyperplane. Then the indecomposable Soergel bimodules, up to shift, match the elements of W, and their classes form a ring isomorphic to the Hecke algebra.

**How the definition helps.** Over R₀ the ring R is free with basis 1 and x, in degrees 0 and 2. So B ⊗ B splits into two copies of R ⊗ R, and a count of degrees gives B(1) ⊕ B(−1) (our own computation). In the Hecke algebra, b·b = H·H + 2vH + v² = (v + v⁻¹)b. The indecomposables R and B match the basis 1, b. The work is Soergel's classification for a general W.

**Paper or page:** [Diagrammatics for Soergel categories](https://arxiv.org/abs/0902.4700). It says: “The monoidal category of Soergel bimodules can be thought of as a categorification of the Hecke algebra of a finite Weyl group.”

**Sources:**

- [W. Soergel, Kazhdan–Lusztig-Polynome und unzerlegbare Bimoduln über Polynomringen, Journal of the Institute of Mathematics of Jussieu 6 (2007) 501–525](https://doi.org/10.1017/S1474748007000023)
- [B. Elias and G. Williamson, The Hodge theory of Soergel bimodules, Annals of Mathematics 180 (2014) 1089–1136](https://doi.org/10.4007/annals.2014.180.3.6)

### Killing projectives turns the module spectrum into Proj H\*(G, k)

**Remember:** Passing to the stable module category mod projectives makes its Balmer spectrum match Proj of group cohomology.

*Makes the theorem clean to state or prove.* Rank \#11566. MSC 20C20 (Modular representations and characters), 20J06, 18G80. arXiv math.RT, math.CT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let G be a finite group and k a field. The stable module category stmod kG has the finitely generated kG-modules as objects. Its maps are the module maps modulo those that factor through a projective module, so projective modules become zero.

**Problem.** Let G be a finite group, k a field of characteristic p, and Spc the Balmer spectrum of prime thick tensor ideals. Then Spc(Dᵇ(mod kG)) is homeomorphic to the homogeneous spectrum Specʰ H\*(G,k), and Spc(stmod kG) is homeomorphic to Proj H\*(G,k).

**How the definition helps.** Killing projectives removes exactly the support at the irrelevant ideal of positive degree, so Specʰ H\*(G,k) shrinks to Proj H\*(G,k). Rickard's theorem identifies stmod kG with the bounded derived category modulo perfect complexes, which have support at that point (our own). The derived spectrum comparison gives Specʰ H\*(G,k), and tensor triangular localization removes the point (our own).

**Paper or page:** [The Balmer spectrum of certain Deligne-Mumford stacks](https://arxiv.org/abs/2101.01446), [Lattices over finite group schemes and stratification](https://arxiv.org/abs/2307.16271). It says: “The category Perf(AG) of perfect complexes of AG-modules is a thick tensor ideal in Dᵇ(AG)<sub>A</sub>-perf.”

**Sources:**

- [Dave Benson, Jon F. Carlson and Jeremy Rickard, Thick subcategories of the stable module category, Fund. Math. 153 (1997) 59–80](https://doi.org/10.4064/fm-153-1-59-80)
- [Paul Balmer, The spectrum of prime ideals in tensor triangulated categories, J. Reine Angew. Math. 588 (2005) 149–168](https://doi.org/10.1515/crll.2005.2005.588.149)

### Branching paths in Young's lattice parametrize characters of S<sub>∞</sub>

**Remember:** Ordering partitions by box inclusion makes harmonic functions on Young's lattice equal extremal characters of S<sub>∞</sub>.

*Makes the theorem clean to state or prove.* Rank \#11921. MSC 20C32 (Representations of infinite symmetric groups), 05E05. arXiv math.RT, math.CO. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Young's lattice is the poset of all integer partitions ordered by containment of Young diagrams. A positive normalized harmonic function on it assigns weights φ(λ) with φ(∅) = 1 and φ(λ) = ∑<sub>μ ↘ λ</sub> φ(μ).

**Problem.** By Thoma's and Vershik–Kerov's theorems, extremal characters of the infinite symmetric group S<sub>∞</sub> correspond bijectively to extreme points of the simplex of harmonic functions on Young's lattice, parametrized by Thoma sequences (α, β) with ∑ αᵢ + ∑ βᵢ ≤ 1.

**How the definition helps.** Because the branching rule from S<sub>n+1</sub> to Sₙ is simply adding one box in Young's lattice, any coherent family of trace states on ℂ\[Sₙ\] becomes a positive harmonic function on the lattice by definition (our own). Identifying the Martin boundary of Young's lattice with Thoma parameters via limits of row and column frequencies carries the analytic work (our own).

**Wikipedia:** [Young's lattice](https://en.wikipedia.org/wiki/Young%27s_lattice). It says: “In mathematics, Young's lattice is a lattice that is formed by all integer partitions. In Young's theory, the objects now called Young diagrams and the partial order on them played a key, even decisive, role.”

**Sources:**

- Kerov, Asymptotic Representation Theory of the Symmetric Group and its Applications in Analysis (2003)

### The 196,884-dimensional Griess algebra realizes the Monster as Aut(B)

**Remember:** Equipping a 196,884D space with an invariant commutative non-associative product exhibits the Monster as Aut(B).

*True by definition.* Rank \#11575. MSC 20D08 (Simple groups: sporadic groups), 17B69. arXiv math.GR. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The Griess algebra is a 196,884-dimensional commutative non-associative real algebra equipped with a positive-definite associative symmetric bilinear form.

**Problem.** Griess constructed this algebra to prove the existence of the Monster sporadic simple group M as its full automorphism group, completing the existence of the largest sporadic group.

**How the definition helps.** Instead of specifying M by generators and relations, exhibiting an explicit algebra product preserved by an involution centralizer 2<sup>1+24</sup>\_+ · Co₁ plus one extra triality involution immediately proves M acts faithfully on a finite-dimensional real space (our own). Checking that the extra involution preserves the algebra product and generates a finite group carries the massive calculation (our own).

**Wikipedia:** [Griess algebra](https://en.wikipedia.org/wiki/Griess_algebra). It says: “In mathematics, the Griess algebra is a commutative non-associative algebra on a real vector space of dimension 196884 that has the Monster group as its automorphism group. It is named after mathematician Robert Griess, who constructed it in 1980 to prove the existence of the Monster group.”

**Sources:**

- Griess, The Friendly Giant (1982)

### Polynomial subgroup growth characterizes virtually solvable finite-rank groups

**Remember:** Counting index-≤ n subgroups sₙ(G) ties polynomial growth of sₙ(G) directly to being virtually solvable of finite rank.

*Makes the theorem clean to state or prove.* Rank \#13321. MSC 20E07 (Subgroup theorems; subgroup growth), 20E26. arXiv math.GR. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a finitely generated group G, the subgroup growth function aₙ(G) counts the number of subgroups of G of index n, and sₙ(G) = ∑<sub>k≤n</sub> a<sub>k</sub>(G) counts all subgroups of index at most n.

**Problem.** The Lubotzky–Mann–Segal theorem proves that a finitely generated residually finite group has polynomial subgroup growth (sₙ(G) ≤ n<sup>c</sup>) if and only if it is virtually solvable of finite rank.

**How the definition helps.** Passing to the profinite completion translates polynomial subgroup growth into a uniform bound on the ranks of all finite quotients (including pro-p Sylow ranks), which forces solubility modulo a finite-index subgroup (our own). Proving the converse and bounding finite simple quotients uses CFSG and strong approximation (our own).

**Wikipedia:** [Subgroup growth](https://en.wikipedia.org/wiki/Subgroup_growth). It says: “Let G be a finitely generated group. Then, for each integer n define an(G) to be the number of subgroups H of index n in G.”

**Sources:**

- Lubotzky &amp; Segal, Subgroup Growth (2003)

### Strong completeness forces all maps from profinite groups continuous

**Remember:** When every finite-index subgroup is open, preimages of open normal subgroups stay open under any abstract homomorphism.

*True by definition.* Rank \#5469. MSC 20E18 (Limits, profinite groups). arXiv math.GR. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A profinite group, an inverse limit of finite groups, is strongly complete if every subgroup of finite index is open.

**Problem.** Every abstract homomorphism from a strongly complete profinite group to a profinite group is continuous. This covers every topologically finitely generated source, one with a finitely generated dense subgroup.

**How the definition helps.** The preimage of an open normal subgroup of the target has finite index, so it is open by strong completeness (our own). These subgroups form a neighbourhood basis of the identity, which gives continuity (our own). The Nikolov–Segal theorem makes every topologically finitely generated profinite group strongly complete.

**nLab:** [profinite group](https://ncatlab.org/nlab/show/profinite+group). It says: “A finite index subgroup of a profinite group is not necessarily open.”

**Paper or page:** [Groups of finite type: classification and structural properties](https://arxiv.org/abs/2509.03927v1). It says: “Every topologically finitely generated profinite group is strongly complete.”

**Sources:**

- [N. Nikolov and D. Segal, On finitely generated profinite groups, I, 2007](https://doi.org/10.4007/annals.2007.165.171)

### Core-graph Euler characteristic turns Hanna Neumann into vertex counts

**Remember:** Measuring subgroup rank by −χ(core graph) makes intersection rank bounded by the product of core-graph degrees.

*True by definition. Confidence: medium.* Rank \#8675. MSC 20E05 (Free nonabelian groups), 20E07, 05C25. arXiv math.GR. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The core graph Γ<sub>H</sub> of a nontrivial finitely generated subgroup H of a free group is its Stallings graph with the hanging trees removed, so every vertex has degree at least 2. The reduced rank of H is rank(H) − 1, and it equals minus the Euler characteristic of Γ<sub>H</sub>, which is the sum over the vertices v of (deg v − 2)/2.

**Problem.** (Hanna Neumann, 1957) If H and K are nontrivial finitely generated subgroups of a free group, then rank(H ∩ K) − 1 ≤ 2(rank(H) − 1)(rank(K) − 1).

**How the definition helps.** Reduced rank is a sum over vertices, so the bound can be checked one vertex at a time. In the product of Γ<sub>H</sub> and Γ<sub>K</sub>, a vertex (u, v) has degree at most min(deg u, deg v), and min(a, b) − 2 ≤ (a − 2)(b − 2) for integers a, b ≥ 2, so the sum of (deg − 2)/2 over the vertices of degree at least 2 is at most 2(rank(H) − 1)(rank(K) − 1) (our own). The core graph of H ∩ K is a part of this product, and its vertices are among these, which gives the bound (our own). The work moves into identifying that part of the product with H ∩ K; removing the factor 2 needed the 2011 proofs of Friedman and of Mineyev.

**Wikipedia:** [Hanna Neumann conjecture](https://en.wikipedia.org/wiki/Hanna_Neumann_conjecture). It says: “As most other approaches to the Hanna Neumann conjecture, Tardos used the technique of Stallings subgroup graphs”

**Sources:**

- [H. Neumann, On the intersection of finitely generated free groups. Addendum, Publicationes Mathematicae Debrecen 5 (1957), 128](https://doi.org/10.5486/PMD.1957.5.1-2.14)
- [J. R. Stallings, Topology of finite graphs, Inventiones Mathematicae 71 (1983), 551–565](https://doi.org/10.1007/BF02095993)

### No-backtracking train tracks fix outer-automorphism length growth

**Remember:** Forbidding edge-path cancellation in iterates makes f<sup>n</sup>(e) have length exact from the n-th power of its transition matrix.

*True by definition.* Rank \#9706. MSC 20E36 (Automorphisms of infinite groups), 20F65, 37E25. arXiv math.GR, math.DS. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A train track map is a map f from a finite graph Γ to itself that sends vertices to vertices and edges to edge paths, such that for every edge e and every n ≥ 1 the path f<sup>n</sup>(e) has no backtracking (no subpath h h<sup>-1</sup>). Its transition matrix M has entry m<sub>ij</sub> equal to the number of times f(e<sub>j</sub>) crosses e<sub>i</sub>.

**Problem.** For a train track map f with transition matrix M, the reduced edge path f<sup>n</sup>(e<sub>j</sub>) has exactly as many edges as the j-th column sum of M<sup>n</sup>. So when M is irreducible, these lengths grow like λ<sup>n</sup>, where λ is the Perron–Frobenius eigenvalue of M.

**How the definition helps.** Because f<sup>n</sup>(e) has no backtracking, it is already reduced, and f<sup>n</sup>(e) = f<sup>n−1</sup>(f(e)) is the concatenation of the paths f<sup>n−1</sup> of the edges of f(e), so the edge counts multiply as matrices (our own). For a general topological representative, cancellation between consecutive images breaks this count (our own). The work moves into the Bestvina–Handel theorem that every irreducible outer automorphism of F<sub>k</sub> has a train track representative, which makes λ the growth rate of the automorphism.

**Wikipedia:** [Train track map](https://en.wikipedia.org/wiki/Train_track_map). It says: “Train tracks are particularly useful since they allow to understand long-term growth (in terms of length) and cancellation behavior for large iterates of an automorphism”

**Sources:**

- [M. Bestvina and M. Handel, Train tracks and automorphisms of free groups, Annals of Mathematics 135 (1992), 1–51](https://doi.org/10.2307/2946562)

### Fully residually free makes f.g. subgroups of limit groups limit groups

**Remember:** Defining limit groups as f.g. fully residually free groups passes the finite-subset separation property to subgroups.

*True by definition.* Rank \#13439. MSC 20E26 (Residual properties and generalizations; residually finite groups), 20F65, 20E05. arXiv math.GR. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A limit group is a finitely generated group F<sub>n</sub>/N in which N is a limit of kernels N<sub>i</sub> of homomorphisms from F<sub>n</sub> onto a fixed free group; this means that each element of F<sub>n</sub> lies in N exactly when it lies in N<sub>i</sub> for all large i. Equivalently, it is a finitely generated group G that is fully residually free: for every finite subset B of G, some homomorphism from G to a free group is injective on B.

**Problem.** Every finitely generated subgroup of a limit group is a limit group.

**How the definition helps.** With the fully residually free definition the proof is a restriction: a homomorphism from G that is injective on a finite subset B of a subgroup H is still injective on B when restricted to H. With the definition by limits, one must choose generators of H, build new approximating maps and use that subgroups of free groups are free. The work moves into the equivalence of the two definitions, whose harder direction, from limits to fully residually free, is in the work of Sela and of Champetier and Guirardel.

**Wikipedia:** [Limit group](https://en.wikipedia.org/wiki/Limit_group). It says: “Any finitely generated subgroup of a limit group is itself a limit group”

**Sources:**

- [C. Champetier and V. Guirardel, Limit groups as limits of free groups, Israel Journal of Mathematics 146 (2005), 1–75](https://doi.org/10.1007/BF02773526)
- [Z. Sela, Diophantine geometry over groups I: Makanin–Razborov diagrams, Publications Mathématiques de l'IHÉS 93 (2001), 31–105](https://doi.org/10.1007/s10240-001-8188-y)

### Golod–Shafarevich relation-degree bounds force infinite f.g. periodic p-groups

**Remember:** Bounding low-degree relators keeps the graded group algebra infinite, refuting Burnside and class-field towers.

*Rules out counterexamples.* Rank \#6768. MSC 20F50 (Periodic groups; locally finite groups), 11R37, 16S15. arXiv math.GR, math.NT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A pro-p or graded associative presentation satisfies the Golod–Shafarevich inequality when the number r<sub>i</sub> of homogeneous relations of degree i ≥ 2 is strictly bounded so the Hilbert series denominator stays positive (for finite p-groups, r &gt; d²/4).

**Problem.** Golod–Shafarevich theorem: every finite p-group needs r &gt; d²/4 relators, yielding both infinite class field towers and Golod's infinite finitely generated periodic p-groups (refuting the general Burnside problem).

**How the definition helps.** Translating group relators into homogeneous ideal generators in the Magnus power-series algebra turns group finiteness into a simple power-series lower bound on the Hilbert series (our own). Carefully selecting infinitely many high-degree torsion relators without violating the Golod–Shafarevich bound is Golod's construction.

**Wikipedia:** [Golod–Shafarevich theorem](https://en.wikipedia.org/wiki/Golod%E2%80%93Shafarevich_theorem). It says: “In mathematics, the Golod–Shafarevich theorem is a result in non-commutative homological algebra which solves the class field tower problem by showing that class field towers can be infinite. It is named after Evgeny Golod and Igor Shafarevich, who proved it in 1964.”

**Sources:**

- E. S. Golod and I. R. Shafarevich, On the class field tower (1964)

### Special cube-complex hyperplane rules embed π₁ into right-angled Artin groups

**Remember:** Forbidding four hyperplane pathologies maps special cube complexes locally isometrically into RAAGs.

*True by definition. Confidence: medium.* Rank \#9279. MSC 20F65 (Geometric group theory), 20F36, 57M07. arXiv math.GR, math.GT. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A hyperplane of a nonpositively curved cube complex is a class of edges under the relation generated by being opposite sides of a square; two hyperplanes cross if some square has an edge from each, and osculate if an edge from each share a vertex but span no square. The complex is special (Haglund and Wise) if every hyperplane is two-sided (its edges can be oriented consistently across squares), no hyperplane crosses itself, no hyperplane osculates itself along two edges that both point into or both point out of the shared vertex, and no two hyperplanes both cross and osculate.

**Problem.** If X is a compact connected special cube complex, then labelling each edge by its hyperplane gives a local isometry from X to the Salvetti complex of a right-angled Artin group, which has one generator for each hyperplane and one commuting relation for each pair of hyperplanes that cross. So π<sub>1</sub>(X) is a subgroup of a finitely generated right-angled Artin group, and hence is linear over ℤ and residually finite.

**How the definition helps.** The four conditions are exactly what the labelling needs: two-sidedness orients the labels, the bans on self-crossing and on self-osculation make the map on each vertex link injective, and the ban on crossing and osculating at once makes the image of each link a full subcomplex (our own summary of Haglund and Wise). A map of nonpositively curved cube complexes with these two link properties is a local isometry. A local isometry is injective on fundamental groups, because it lifts to an embedding of the CAT(0) universal covers with convex image. The work went into this injectivity theorem and, in applications such as Agol's theorem, into the proof that a given cube complex has a finite cover that is special.

**Wikipedia:** [Virtually Haken conjecture](https://en.wikipedia.org/wiki/Virtually_Haken_conjecture), [Cubical complex](https://en.wikipedia.org/wiki/Cubical_complex). It says: “Agol's theorem that cubulated hyperbolic groups are virtually special has settled the hyperbolic virtually Haken conjecture”

**Sources:**

- [F. Haglund and D. T. Wise, Special cube complexes, Geometric and Functional Analysis 17 (2008), 1551–1620](https://doi.org/10.1007/s00039-007-0629-4)
- [I. Agol, The virtual Haken conjecture, Documenta Mathematica 18 (2013), 1045–1087](https://doi.org/10.4171/dm/421)

### Context-free word problems characterize virtually free groups

**Remember:** Treating the word problem as a language lets Muller–Schupp equate context-free with virtually free.

*Makes the theorem clean to state or prove.* Rank \#10713. MSC 20F10 (Word problems, other decision problems, connections with logic and automata (group-theoretic aspects)), 68Q45, 20E08. arXiv math.GR, cs.FL. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The word problem of a group G with finite generating set X is the formal language W(G, X) of words in X and X<sup>-1</sup> that equal the identity. A language is context-free when a pushdown automaton (a finite automaton with one stack) recognizes it.

**Problem.** Muller–Schupp theorem: a finitely generated group has context-free word problem if and only if it has a free subgroup of finite index. The property does not depend on the finite generating set.

**How the definition helps.** The statement compares a group-theoretic class with a class of languages, so it needs the word problem as a language before it can be written. For a free group a stack does the free cancellation, and a finite-index free subgroup adds only finite bookkeeping (our own). The work moves into the converse: the grammar gives a bound on triangulations of loops in the Cayley graph, then Stallings' theorem on ends and Dunwoody's accessibility give a splitting into finite groups.

**Wikipedia:** [Muller–Schupp theorem](https://en.wikipedia.org/wiki/Muller%E2%80%93Schupp_theorem). It says: “states that a finitely generated group G has context-free word problem if and only if G is virtually free.”

**Sources:**

- [David E. Muller and Paul E. Schupp, Groups, the theory of ends, and context-free languages, Journal of Computer and System Sciences 26 (1983).](https://doi.org/10.1016/0022-0000(83)90003-X)

### Restricted Burnside groups reduce bounded finite orders to one finiteness test

**Remember:** Quotienting B(m, n) by its finite-index intersection turns Zelmanov's theorem into finiteness of B₀(m, n).

*True by definition.* Rank \#7765. MSC 20F50 (Periodic groups; locally finite groups), 20F05. arXiv math.GR. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** The free Burnside group B(m, n) is the largest group with m generators and exponent n, which means that x<sup>n</sup> = 1 for every element x. The free restricted Burnside group B<sub>0</sub>(m, n) is the quotient of B(m, n) by the intersection of all its normal subgroups of finite index.

**Problem.** Every finite group with m generators and exponent n is a quotient of B<sub>0</sub>(m, n), so the orders of these groups are bounded exactly when B<sub>0</sub>(m, n) is finite. Zelmanov proved that B<sub>0</sub>(m, n) is finite for all m and n, which solves the restricted Burnside problem.

**How the definition helps.** Each finite group with m generators and exponent n is B(m, n)/N with N of finite index, and N contains the intersection, so the group is a quotient of B<sub>0</sub>(m, n). So a bound on infinitely many groups becomes the finiteness of one group. The work moves into Zelmanov's proof, through Lie algebras, that B<sub>0</sub>(m, n) is finite for prime-power n, and into the Hall–Higman reduction of general n to prime powers, which also uses the classification of finite simple groups (our own).

**Wikipedia:** [Burnside problem](https://en.wikipedia.org/wiki/Burnside_problem). It says: “Every finite group of exponent n with m generators is isomorphic to B(m,n)/N where N is a normal subgroup of B(m,n) with finite index.”

**Sources:**

- [E. I. Zel'manov, Solution of the restricted Burnside problem for groups of odd exponent, Mathematics of the USSR-Izvestiya 36 (1991).](https://doi.org/10.1070/im1991v036n01abeh001946)

### Relative hyperbolicity captures cusped manifolds that hyperbolicity misses

**Remember:** Coning off peripheral subgroups into a thin-triangle graph extends hyperbolicity to cusped 3-manifolds.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11466. MSC 20F67 (Hyperbolic groups and nonpositively curved groups). arXiv math.GR, math.MG. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A group is hyperbolic relative to a finite family of subgroups if it acts suitably on a connected graph with uniformly thin geodesic triangles. The action has finitely many edge orbits and finite edge stabilizers, and each edge lies in finitely many simple circuits of each length. The infinite vertex stabilizers are exactly the conjugates of the infinite subgroups in the family (our own).

**Problem.** The fundamental group of a complete noncompact finite-volume hyperbolic 3-manifold is hyperbolic relative to its cusp subgroups. It is not hyperbolic, because each cusp gives a ℤ² subgroup, but Farb's theorem still gives it a solvable word problem.

**How the definition helps.** The subgroups in the family only stabilize vertices of the graph, so they may contain ℤ² (our own). The relative hyperbolicity theorem for finite-volume hyperbolic manifolds shows that the group is hyperbolic relative to its cusp subgroups (our own). Farb's theorem then applies, because the cusp subgroups have a solvable word problem.

**Wikipedia:** [Relatively hyperbolic group](https://en.wikipedia.org/wiki/Relatively_hyperbolic_group). It says: “Illustrative examples of relatively hyperbolic groups are provided by the fundamental groups of complete noncompact hyperbolic manifolds of finite volume.”

**Sources:**

- [B. Farb, Relatively hyperbolic groups, Geometric and Functional Analysis 8 (1998) 810–840](https://doi.org/10.1007/s000390050075)
- [B. H. Bowditch, Relatively hyperbolic groups, International Journal of Algebra and Computation 22 (2012) 1250016](https://doi.org/10.1142/S0218196712500166)

### Chabauty limits of free groups parametrize solutions in Tarski's problem

**Remember:** Chabauty limits of marked free groups capture irreducible varieties of equations over free groups in Tarski's problem.

*Makes the theorem clean to state or prove.* Rank \#12371. MSC 20F70 (Algebraic geometry over groups; equations over groups), 20E05. arXiv math.GR, math.LO. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A limit group is a finitely generated group whose marked presentation is a limit of marked free-group presentations in the Chabauty topology (equivalently, a finitely generated fully residually free group).

**Problem.** Sela and Kharlampovich–Myasnikov proved that every system of equations over a free group factors through finitely many maximal limit-group quotients (Makanin–Razborov diagrams), solving Tarski's problem on the elementary equivalence of non-abelian free groups.

**How the definition helps.** Viewing solution homomorphisms as points in the compact space of marked groups lets sequences of solutions converge to a limit group whose Zariski-closed coordinate ring is equationally Noetherian (our own). Building the full Makanin–Razborov tower and quantifier elimination over limit groups is Sela's monumental proof.

**Wikipedia:** [Limit group](https://en.wikipedia.org/wiki/Limit_group). It says: “In mathematics, specifically in group theory and logics, limit groups are the finitely generated groups that admit a presentation which is a limit of free group presentations in the discrete Chabauty topology. Formerly known as fully residually free groups, they arise naturally in the study of equations in free groups and have gained significance through the work of Sela on Tarski's problem.”

**Sources:**

- Z. Sela, Diophantine geometry over groups I (2001)

### Acylindrical hyperbolicity passes automatically to infinite normal subgroups

**Remember:** Uniformly bounding elements moving far pairs by ≤ R keeps every infinite normal subgroup acylindrically hyperbolic.

*True by definition.* Rank \#12511. MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20F65. arXiv math.GR. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A group is acylindrically hyperbolic if it has a non-elementary acylindrical action by isometries on a geodesic hyperbolic space. Acylindrical means that for every R there are L and N such that, for any two points at least L apart, at most N group elements move both of them by at most R. Non-elementary means that there are two loxodromic elements, which translate along quasi-geodesic lines, with disjoint pairs of fixed points on the boundary.

**Problem.** Every infinite normal subgroup of an acylindrically hyperbolic group is acylindrically hyperbolic.

**How the definition helps.** Acylindricity is an upper bound on the number of elements with a property, so the restriction of the action to any subgroup is acylindrical by definition (our own). It remains to show that an infinite normal subgroup N is non-elementary. If N had bounded orbits, then, because N is normal, all of N would move both x and g<sup>k</sup> x a bounded amount for a loxodromic g, and acylindricity would make N finite (our own). If N were virtually cyclic with a loxodromic element, G would preserve its fixed-point pair, which contradicts non-elementarity of G; so Osin's classification of acylindrical actions leaves only the non-elementary case (our own).

**Wikipedia:** [Acylindrically hyperbolic group](https://en.wikipedia.org/wiki/Acylindrically_hyperbolic_group). It says: “The class of acylindrically hyperbolic groups is closed under taking infinite normal subgroups”

**Sources:**

- [D. Osin, Acylindrically hyperbolic groups, Transactions of the American Mathematical Society 368 (2016) 851–888](https://doi.org/10.1090/tran/6343)

### Malcev Lie algebras embed torsion-free f.g. nilpotent groups into Lie groups

**Remember:** Completing a torsion-free nilpotent group to a Malcev Lie algebra embeds it as a cocompact lattice in a Lie group.

*Makes the theorem clean to state or prove.* Rank \#13229. MSC 20F40 (Associated Lie structures for groups), 20F18. arXiv math.GR, math.AT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A Malcev Lie algebra (and its associated Malcev group via the BCH law) is a complete filtered rational Lie algebra generalizing rational nilpotent Lie algebras, functorially attached to any group via its rational group ring completion.

**Problem.** Malcev's theorem: every finitely generated torsion-free nilpotent group embeds uniquely as a cocompact lattice in a simply connected nilpotent Lie group, turning discrete nilpotent group theory into rational Lie theory.

**How the definition helps.** Passing to the uniquely divisible Malcev completion replaces integer exponents by rational ones so logarithms exist globally and homomorphisms extend uniquely (our own). Constructing the rational structure constants from Hall coordinates is Malcev's original hard step.

**Wikipedia:** [Malcev Lie algebra](https://en.wikipedia.org/wiki/Malcev_Lie_algebra). It says: “In mathematics, a Malcev Lie algebra, or Mal'tsev Lie algebra, is a generalization of a rational nilpotent Lie algebra, and Malcev groups are similar. Both were introduced by Quillen (1969, Appendix A3), based on the work of (Mal'cev 1949).”

**Sources:**

- A. I. Malcev, On a class of homogeneous spaces (1949)
- D. Quillen, Rational homotopy theory (1969)

### Morley rank endows ω-stable groups with algebraic-dimension geometry

**Remember:** Assigning finite Morley rank gives definable sets algebraic dimension and frames the Cherlin–Zilber conjecture.

*Makes the theorem clean to state or prove.* Rank \#8876. MSC 20F11 (Groups of finite Morley rank), 03C45. arXiv math.GR, math.LO. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A group of finite Morley rank is an abstract group G whose definable sets all have finite Morley rank, making its first-order theory ω-stable and endowing G with an abstract notion of dimension.

**Problem.** Every algebraic group over an algebraically closed field has finite Morley rank equal to its Zariski dimension, and the Cherlin–Zilber conjecture posits that every infinite simple group of finite Morley rank is algebraic.

**How the definition helps.** Morley rank behaves like Zariski dimension on definable sets, giving connected components, generic types, and Zilber's indecomposability theorem (our own). The hard work in Borovik–Nesin's classification is ruling out bad groups and bad fields without ambient polynomial coordinates.

**Wikipedia:** [Stable group](https://en.wikipedia.org/wiki/Stable_group). It says: “A group of finite Morley rank is an abstract group G such that the formula x = x has finite Morley rank for the model G. It follows from the definition that the theory of a group of finite Morley rank is ω-stable; therefore groups of finite Morley rank are stable groups. Algebraic groups over algebraically closed fields have finite Morley rank, equal to their dimension as algebraic sets.”

**Sources:**

- A. Borovik and A. Nesin, Groups of Finite Morley Rank (1994)

### A Garside element writes every group element as Δ⁻ᵏx over a monoid

**Remember:** Lattice divisibility and balanced Δ-divisors turn every Garside group element into a fraction Δ⁻ᵏx.

*True by definition. Confidence: medium.* Rank \#13067. MSC 20F36 (Braid groups; Artin groups), 20F10, 20M05. arXiv math.GR. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A Garside monoid M is a finitely generated cancellative monoid in which the factorizations of each element into generators have bounded length, left and right divisibility are lattice orders, and there is a Garside element Δ: the left divisors and the right divisors of Δ form the same set, and this set generates M. A Garside group is the group of fractions of a Garside monoid; braid groups and Artin groups of spherical type are examples.

**Problem.** In a Garside group with Garside element Δ, every element can be written as Δ<sup>-k</sup>x with k ≥ 0 and x in the monoid M. So the word problem of the group reduces to the word problem of M, which the greedy normal form solves.

**How the definition helps.** Each divisor a of Δ, with Δ = ab, has a<sup>-1</sup> = bΔ<sup>-1</sup>, and the divisors generate M, so every element of the group is a product of elements of M and copies of Δ<sup>-1</sup> (our own). If Δ = de then e is also a left divisor, Δ = ef, and so dΔ = Δf; hence conjugation by Δ permutes the finite set of divisors and maps M onto M, and one can move every Δ<sup>-1</sup> to the left (our own). The work went into proving that given monoids are Garside monoids (Garside for braids, then Brieskorn–Saito and Deligne for Artin groups of spherical type) and into the normal form.

**Wikipedia:** [Garside element](https://en.wikipedia.org/wiki/Garside_element), [Artin–Tits group](https://en.wikipedia.org/wiki/Artin%E2%80%93Tits_group). It says: “A Garside group is biautomatic and hence has solvable word problem and conjugacy problem.”

**Sources:**

- [P. Dehornoy and L. Paris, Gaussian groups and Garside groups, two generalisations of Artin groups, Proceedings of the London Mathematical Society (3) 79 (1999), 569–604](https://doi.org/10.1112/S0024611599012071)
- [F. A. Garside, The braid group and other groups, Quarterly Journal of Mathematics 20 (1969), 235–254](https://doi.org/10.1093/qmath/20.1.235)

### The spine of Outer Space bounds vcd(Out(Fₙ)) by 2n − 3

**Remember:** Forest-collapse chains in Culler–Vogtmann Outer Space form a contractible (2n−3)-complex with finite stabilizers for Out(Fₙ).

*True by definition.* Rank \#12503. MSC 20F65 (Geometric group theory), 20F28, 20J05. arXiv math.GR, math.GT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Outer space Xₙ consists of marked finite connected graphs of degree ≥ 3 with unit-sum edge lengths and fundamental group Fₙ. Its spine Kₙ is the simplicial complex of chains of unmarked graphs ordered by forest collapse, a contractible (2n − 3)-dimensional Out(Fₙ)-complex with finite vertex stabilizers.

**Problem.** For n ≥ 2, every torsion-free subgroup of finite index in Out(F<sub>n</sub>) has cohomological dimension at most 2n − 3, so the virtual cohomological dimension of Out(F<sub>n</sub>) is at most 2n − 3. Culler and Vogtmann showed that equality holds.

**How the definition helps.** The spine turns the bound into a count of dimension: a graph of rank n with all degrees 3 has 2n − 2 vertices, a maximal forest in it has 2n − 3 edges, so the longest chains have 2n − 2 members and K<sub>n</sub> has dimension 2n − 3 (our own). The stabilizer of each point is a finite group of graph symmetries, so a torsion-free subgroup Γ of finite index acts freely on K<sub>n</sub>, and K<sub>n</sub>/Γ is a classifying space for Γ of dimension 2n − 3. The work moves into Culler and Vogtmann's proof that outer space is contractible and deformation retracts onto the spine.

**Wikipedia:** [Outer space (mathematics)](https://en.wikipedia.org/wiki/Outer_space_%28mathematics%29), [Out(Fn)](https://en.wikipedia.org/wiki/Out%28Fn%29). It says: “The spine K<sub>n</sub> has dimension 2n − 3, is Out(F<sub>n</sub>)-invariant and has compact quotient under the action of Out(F<sub>n</sub>).”

**Sources:**

- [M. Culler and K. Vogtmann, Moduli of graphs and automorphisms of free groups, Inventiones Mathematicae 84 (1986), 91–119](https://doi.org/10.1007/BF01388734)

### Asymptotic cones separate the Heisenberg group from ℤ⁴ despite equal growth

**Remember:** Ultralimits of rescaled word metrics (G, d/n) turn quasi-isometries into bi-Lipschitz maps separating H₃(ℤ) from ℤ⁴.

*True by definition.* Rank \#11986. MSC 20F69 (Asymptotic properties of groups), 20F18, 53C17. arXiv math.GR, math.MG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The asymptotic cone of a finitely generated group G with word metric d is the limit of the rescaled spaces (G, d/n) along a non-principal ultrafilter ω, a rule that gives every bounded sequence of real numbers a limit. Its points are classes of sequences (g<sub>n</sub>) with d(g<sub>n</sub>, 1)/n bounded, and the distance between two classes is the ω-limit of d(g<sub>n</sub>, h<sub>n</sub>)/n.

**Problem.** The discrete Heisenberg group H<sub>3</sub>, the group of upper unitriangular 3 × 3 integer matrices, and ℤ<sup>4</sup> both have polynomial growth of order 4, but they are not quasi-isometric. Their asymptotic cones are homeomorphic to ℝ<sup>3</sup> and to ℝ<sup>4</sup>.

**How the definition helps.** A quasi-isometry with d(x,y)/A − B ≤ d(f(x),f(y)) ≤ A·d(x,y) + B changes the rescaled distance d/n by at most the factor A and the error B/n, and the error vanishes in the ω-limit, so it induces a bi-Lipschitz homeomorphism of asymptotic cones (our own). The cone of ℤ<sup>4</sup> with its standard generators is ℝ<sup>4</sup> with the ℓ<sup>1</sup> norm (our own). By Pansu's theorem the cone of H<sub>3</sub> is the real Heisenberg group with a Carnot–Carathéodory metric, which is homeomorphic to ℝ<sup>3</sup>. The work went into Pansu's theorem and into invariance of domain, which shows that ℝ<sup>3</sup> and ℝ<sup>4</sup> are not homeomorphic.

**Wikipedia:** [Ultralimit](https://en.wikipedia.org/wiki/Ultralimit), [Carnot group](https://en.wikipedia.org/wiki/Carnot_group), [Growth rate (group theory)](https://en.wikipedia.org/wiki/Growth_rate_%28group_theory%29). It says: “asymptotic cones (or, more precisely, their topological types and bi-Lipschitz types) provide quasi-isometry invariants of metric spaces in general and of finitely generated groups in particular”

**Sources:**

- [P. Pansu, Croissance des boules et des géodésiques fermées dans les nilvariétés, Ergodic Theory and Dynamical Systems 3 (1983) 415–445](https://doi.org/10.1017/S0143385700002054)
- [J. Roe, Lectures on Coarse Geometry, AMS University Lecture Series 31 (2003)](https://doi.org/10.1090/ulect/031)

### Higher-rank superrigidity forces every irreducible lattice arithmetic

**Remember:** In real rank ≥ 2, every unbounded rep of an irreducible lattice extends to the ambient group, forcing arithmeticity.

*Makes the theorem clean to state or prove.* Rank \#5370. MSC 20G30 (Linear algebraic groups over global fields and their integers), 22E40, 22D50. arXiv math.GR, math.DS. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A lattice Γ in a semisimple Lie group G is superrigid if every Zariski-dense homomorphism ρ: Γ → H(K) into a simple algebraic group over a local field K with unbounded image extends to a continuous homomorphism of G itself.

**Problem.** Margulis's superrigidity and arithmeticity theorems: every irreducible lattice in a connected semisimple Lie group of real rank at least 2 is superrigid and therefore arithmetic.

**How the definition helps.** Once every Galois conjugate representation of Γ extends to G or stays bounded, matrix entries of Γ must be algebraic integers in a trace field with compact non-identity places, immediately forcing arithmeticity (our own). Proving superrigidity uses Oseledets's multiplicative ergodic theorem and Furstenberg boundary maps.

**Wikipedia:** [Superrigidity](https://en.wikipedia.org/wiki/Superrigidity). It says: “In mathematics, in the theory of discrete groups, superrigidity is a concept designed to show how a linear representation ρ of a discrete group Γ inside an algebraic group G can, under some circumstances, be as good as a representation of G itself. That this phenomenon happens for certain broadly defined classes of lattices inside semisimple groups was the discovery of Grigory Margulis.”

**Sources:**

- G. A. Margulis, Discrete Subgroups of Semisimple Lie Groups (1991)

### Generalized Cartan matrices extend Lie and flag theory to Kac–Moody groups

**Remember:** Dropping positive-definiteness from Cartan matrices defines Kac–Moody groups, bringing loop groups into flag theory.

*Makes the theorem clean to state or prove.* Rank \#1577. MSC 20G44 (Kac-Moody groups), 17B67. arXiv math.RT, math.GR. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A Kac–Moody algebra (and its associated Tits Kac–Moody group) is generated by Chevalley–Serre relations encoded by a generalized Cartan matrix A with a<sub>ii</sub> = 2, a<sub>ij</sub> ≤ 0 (i ≠ j), and a<sub>ij</sub> = 0 ⇔ a<sub>ji</sub> = 0.

**Problem.** Allowing indefinite and affine Cartan matrices extends Weyl character formulas, twin BN-pairs, and flag varieties to affine loop groups G(k\[t, t⁻¹\]) and infinite-dimensional symmetries in mathematical physics.

**How the definition helps.** Keeping only the integrality and sign axioms of a Cartan matrix preserves the Weyl reflection group and Serre relations so integrable highest-weight theory carries over directly (our own). Proving the Weyl–Kac denominator identity and constructing twin buildings for Kac–Moody groups is where infinite dimensionality bites.

**Wikipedia:** [Kac–Moody algebra](https://en.wikipedia.org/wiki/Kac%E2%80%93Moody_algebra). It says: “In mathematics, a Kac–Moody algebra (named for Victor Kac and Robert Moody, who independently and simultaneously discovered them in 1968) is a Lie algebra, usually infinite-dimensional, that can be defined by generators and relations through a generalized Cartan matrix.”

**Sources:**

- V. G. Kac, Infinite-Dimensional Lie Algebras (1990)
- S. Kumar, Kac–Moody Groups, their Flag Varieties and Representation Theory (2002)

### Iwahori and parahoric subgroups give local-field groups an affine BN-pair

**Remember:** Pulling a Borel back mod ϖ defines the Iwahori subgroup I, giving local-field groups affine BN-pairs and parahorics.

*Makes the theorem clean to state or prove.* Rank \#10260. MSC 20G25 (Linear algebraic groups over local fields and their integers), 20E42. arXiv math.RT, math.NT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Over a nonarchimedean local field K, an Iwahori subgroup I of G(K) is the local analogue of a Borel subgroup (for GLₙ(K), matrices in GLₙ(𝒪) upper triangular modulo the uniformizer ϖ); a parahoric subgroup is a proper subgroup formed by a finite union of I-double cosets.

**Problem.** Iwahori–Matsumoto and Bruhat–Tits: Iwahori subgroups equip G(K) with an affine BN-pair whose Bruhat–Tits building classifies all maximal compact open subgroups via maximal parahorics.

**How the definition helps.** Replacing the finite Weyl group by the affine Weyl group lets Iwahori double cosets index both the affine Hecke algebra and the facet stabilizers of the Bruhat–Tits building (our own). Constructing the integral group schemes attached to every facet of the building is Bruhat–Tits theory.

**Wikipedia:** [Iwahori subgroup](https://en.wikipedia.org/wiki/Iwahori_subgroup). It says: “In algebra, an Iwahori subgroup is a subgroup of a reductive algebraic group over a nonarchimedean local field that is analogous to a Borel subgroup of an algebraic group. A parahoric subgroup is a proper subgroup that is a finite union of double cosets of an Iwahori subgroup, so is analogous to a parabolic subgroup of an algebraic group.”

**Sources:**

- N. Iwahori and H. Matsumoto, On some Bruhat decomposition and the structure of the Hecke rings of p-adic Chevalley groups (1965)

### Crystal bases freeze quantum group modules at v → 0 into graphs

**Remember:** Reducing a U<sub>v</sub>(𝔤)-lattice L mod v turns quantum modules into colored crystal graphs computing tensor products.

*Makes the theorem clean to state or prove.* Rank \#8959. MSC 20G42 (Quantum groups (quantized function algebras) and their representations), 05E10. arXiv math.QA, math.RT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A crystal base of a U<sub>v</sub>(𝔤)-module over ℚ(v) is a pair (L, B) consisting of a ℚ\[v\]<sub>(v)</sub>-lattice L and a ℚ-basis B of L/vL preserved by the modified Kashiwara raising and lowering operators.

**Problem.** Kashiwara–Lusztig theorem: every integrable highest-weight U<sub>v</sub>(𝔤)-module admits a unique crystal base, and tensor products of crystal bases obey a purely combinatorial signature rule recovering Littlewood–Richardson coefficients.

**How the definition helps.** Sending the quantum parameter v → 0 kills all cancellations in Chevalley operator actions, leaving a directed graph on B where tensor-product decomposition reduces to counting highest-weight vertices (our own). Proving existence and uniqueness of crystal bases for all symmetrizable Kac–Moody algebras is Kashiwara's grand induction.

**Wikipedia:** [Crystal base](https://en.wikipedia.org/wiki/Crystal_base). It says: “A crystal base for a representation of a quantum group on a ℚ(v)-vector space is not a base of that vector space but rather a ℚ-base of L/vL where L is a ℚ(v)-lattice in that vector space. Crystal bases appeared in the work of Kashiwara (1990) and also in the work of Lusztig (1990).”

**Sources:**

- M. Kashiwara, On crystal bases of the q-analogue of universal enveloping algebras (1991)

### Kempf vanishing kills higher flag-bundle cohomology in every characteristic

**Remember:** Vanishing of Hⁱ(G/B, L(λ)) for i &gt; 0 and dominant λ makes Euler characteristics equal Weyl's formula in every char.

*True by definition.* Rank \#11139. MSC 20G10 (Cohomology theory for linear algebraic groups), 14M15. arXiv math.RT, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a reductive algebraic group G with Borel subgroup B and dominant weight λ, the Kempf vanishing theorem asserts that the higher sheaf cohomology groups H<sup>i</sup>(G/B, L(λ)) vanish for all i &gt; 0 over an algebraically closed field of any characteristic.

**Problem.** In positive characteristic, Kempf vanishing equates dim H⁰(G/B, L(λ)) with the characteristic-0 Weyl character formula and implies that Weyl modules have good filtrations.

**How the definition helps.** Once all higher H<sup>i</sup> vanish, the Euler characteristic ∑ (−1)<sup>i</sup> ch H<sup>i</sup>(G/B, L(λ)) collapses to the single term ch H⁰(G/B, L(λ)), matching characteristic 0 by flat base change (our own). Andersen and Haboush's proof uses Frobenius splitting and Steinberg modules to kill higher cohomology.

**Wikipedia:** [Kempf vanishing theorem](https://en.wikipedia.org/wiki/Kempf_vanishing_theorem). It says: “In algebraic geometry, the Kempf vanishing theorem, introduced by Kempf (1976), states that the higher cohomology group H<sup>i</sup>(G/B, L(λ)) (i &gt; 0) vanishes whenever λ is a dominant weight of B. Here G is a reductive algebraic group over an algebraically closed field, B a Borel subgroup, and L(λ) a line bundle associated to λ.”

**Sources:**

- G. R. Kempf, Linear systems on homogeneous spaces (1976)

### Bruhat–Tits CAT(0) buildings put compact subgroups of SLₙ(ℚ<sub>p</sub>) in vertices

**Remember:** CAT(0) curvature of the ℤ<sub>p</sub>-lattice building gives every compact subgroup of SLₙ(ℚ<sub>p</sub>) a fixed vertex stabilizer.

*True by definition.* Rank \#11654. MSC 20G25 (Linear algebraic groups over local fields and their integers), 51E24, 20E42. arXiv math.GR, math.RT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The Bruhat–Tits building of SLₙ(ℚ<sub>p</sub>) has scaled ℤ<sub>p</sub>-lattices in ℚ<sub>p</sub>ⁿ as vertices and chains of index-p inclusions as simplices, endowed with a CAT(0) metric where triangle medians are no longer than Euclidean ones.

**Problem.** Every compact subgroup of SL<sub>n</sub>(ℚ<sub>p</sub>) fixes a vertex of the affine building. So it stabilizes a lattice, and some element of GL<sub>n</sub>(ℚ<sub>p</sub>) conjugates it into SL<sub>n</sub>(ℤ<sub>p</sub>).

**How the definition helps.** The building is a complete metric space that satisfies the curvature condition, and a compact subgroup has bounded orbits, so the Bruhat–Tits fixed point theorem gives it a fixed point (our own). The subgroup then maps to itself the simplex that contains this point in its interior, and SL<sub>n</sub>(ℚ<sub>p</sub>) preserves the labels of the vertices, so the subgroup fixes each vertex of that simplex (our own). An element of determinant 1 that fixes the class of a lattice L fixes L, and the stabilizer of L is a conjugate of SL<sub>n</sub>(ℤ<sub>p</sub>) (our own). The work went into proving the curvature condition for the building; for SL<sub>n</sub> one can instead add up the finitely many translates of one lattice, but the curvature argument works for every reductive group over a local field.

**Wikipedia:** [Building (mathematics)](https://en.wikipedia.org/wiki/Building_%28mathematics%29). It says: “For affine buildings, this metric satisfies the CAT(0) comparison inequality of Alexandrov, known in this setting as the Bruhat–Tits non-positive curvature condition for geodesic triangles”

**Sources:**

- [F. Bruhat and J. Tits, Groupes réductifs sur un corps local: I. Données radicielles valuées, Publications Mathématiques de l'IHÉS 41 (1972), 5–251](https://doi.org/10.1007/BF02715544)
- [P. Abramenko and K. S. Brown, Buildings: Theory and Applications, Graduate Texts in Mathematics 248, Springer, 2008](https://doi.org/10.1007/978-0-387-78835-7)

### Defining arithmetic groups up to commensurability removes the ℤ-embedding

**Remember:** Calling subgroups commensurable with G(ℚ) ∩ GLₙ(ℤ) arithmetic makes arithmeticity independent of the chosen ℚ-embedding.

*Makes the theorem clean to state or prove.* Rank \#3613. MSC 20G30 (Linear algebraic groups over global fields and their integers), 22E40, 11F06. arXiv math.GR, math.NT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Two subgroups of a group are commensurable if their intersection has finite index in both. For a linear algebraic group G over ℚ, a subgroup of G(ℚ) is arithmetic if it is commensurable with G(ℚ) ∩ GL<sub>n</sub>(ℤ) for some embedding of G in GL<sub>n</sub> defined over ℚ.

**Problem.** The arithmetic subgroups of G(ℚ) form a single commensurability class, which depends only on G and not on the embedding in GL<sub>n</sub>. If G is semisimple, every arithmetic subgroup is a lattice in G(ℝ), a discrete subgroup of finite covolume (Borel–Harish-Chandra).

**How the definition helps.** The integer points G(ℚ) ∩ GL<sub>n</sub>(ℤ) change when the embedding changes, so they are not attached to G alone, but their commensurability class is. The input is the lemma that the integer points for two embeddings over ℚ are commensurable: a ℚ-isomorphism has bounded denominators, so it maps a congruence subgroup of one into the integer points of the other (our own summary). A subgroup commensurable with a lattice is a lattice (our own), so the Borel–Harish-Chandra theorem is a statement about G alone. Its hard part, the finite covolume of the integer points, is reduction theory.

**Wikipedia:** [Arithmetic group](https://en.wikipedia.org/wiki/Arithmetic_group). It says: “With this definition, to the algebraic group G is associated a collection of "discrete" subgroups all commensurable to each other.”

**Sources:**

- [Armand Borel and Harish-Chandra, Arithmetic subgroups of algebraic groups (1962)](https://doi.org/10.2307/1970210)

### Smallness of the Grothendieck–Springer map yields W-actions on Springer fibers

**Remember:** Smallness makes the Grothendieck–Springer pushforward an IC sheaf from regular semisimple points, giving W-actions.

*True by definition.* Rank \#10939. MSC 20G05 (Representation theory for linear algebraic groups), 17B08, 32S60. arXiv math.RT, math.AG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The Grothendieck–Springer map π sends pairs (x, 𝔟), with 𝔟 a Borel subalgebra containing x, to x in 𝔤. Over the regular semisimple elements it is a Galois cover with group the Weyl group W. A proper map is small if, for each d &gt; 0, the points with fibre dimension at least d have codimension more than 2d.

**Problem.** The Weyl group W acts on the cohomology of every Springer fibre, the variety of Borel subalgebras that contain a given nilpotent element.

**How the definition helps.** Smallness makes π\_\*ℂ\[dim 𝔤\] the intersection cohomology extension of the local system of the W-cover (our own). Intersection cohomology extension is fully faithful on local systems, so W acts on the whole sheaf (our own). Hence W acts on every stalk, which is the cohomology of a Springer fibre. The work is the dimension estimate that proves smallness (our own).

**Wikipedia:** [Springer resolution](https://en.wikipedia.org/wiki/Springer_resolution). It says: “The Grothendieck–Springer resolution is defined similarly, except that U is replaced by the whole group G (or the whole Lie algebra of G).”

**Sources:**

- [G. Lusztig, Green polynomials and singularities of unipotent classes, Advances in Mathematics 42 (1981) 169–178](https://doi.org/10.1016/0001-8708(81)90038-4)

### Universal highest-weight Weyl modules govern modular reductive reps

**Remember:** Reducing integral highest-weight lattices mod p gives universal Weyl modules Δ(λ) whose heads index all irreducibles.

*True by definition.* Rank \#12486. MSC 20G05 (Representation theory for linear algebraic groups), 20G15. arXiv math.RT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** For a dominant weight λ of a split reductive group G over a field of characteristic p, the Weyl module Δ(λ) is the universal finite-dimensional highest-weight G-module of highest weight λ (obtained by reducing a ℤ-form of the characteristic-0 irreducible modulo p).

**Problem.** Every irreducible rational G-module L(λ) is the unique simple quotient of Δ(λ), while the character of Δ(λ) always equals Weyl's character formula even when Δ(λ) becomes reducible in characteristic p.

**How the definition helps.** Universality makes any highest-weight vector of weight λ generate a quotient of Δ(λ), guaranteeing a unique maximal submodule and simple head L(λ) (our own). Computing the composition multiplicities \[Δ(λ) : L(μ)\] in positive characteristic is Lusztig's conjecture and Riche–Williamson's p-canonical theory.

**Wikipedia:** [Weyl module](https://en.wikipedia.org/wiki/Weyl_module). It says: “In algebra, a Weyl module is a representation of a reductive algebraic group, introduced by Carter and Lusztig (1974, 1974b) and named after Hermann Weyl. In characteristic 0 these representations are irreducible, but in positive characteristic they can be reducible, and their decomposition into irreducible components can be hard to determine.”

**Sources:**

- J. C. Jantzen, Representations of Algebraic Groups (2003)

### Tamagawa number τ(SLₙ) = 1 encodes the volume ζ(2)⋯ζ(n) of SLₙ(ℝ)/SLₙ(ℤ)

**Remember:** Measuring G(𝔸)/G(ℚ) by one global invariant form factors τ(SLₙ) = 1 into the real volume times ∏<sub>p</sub> (1 − p⁻²)⋯(1 − p⁻ⁿ).

*True by definition.* Rank \#11505. MSC 20G35 (Linear algebraic groups over adèles and other rings and schemes), 11R56, 22E40. arXiv math.NT, math.RT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** For a semisimple algebraic group G over ℚ, the Tamagawa measure on G(𝔸) multiplies local Haar measures induced by a nonzero rational invariant top form ω (with Lebesgue on ℝ and vol(ℤ<sub>p</sub>) = 1). The Tamagawa number τ(G) is the volume of G(𝔸)/G(ℚ).

**Problem.** For every n ≥ 2, τ(SLₙ) = 1 (Weil). This is the same statement as the volume formula of Minkowski and Siegel: SLₙ(ℝ)/SLₙ(ℤ) has volume ζ(2)ζ(3)⋯ζ(n). Here the measure of a set E in SLₙ(ℝ) is n times the Lebesgue measure of the cone of all tg with g in E and 0 ≤ t ≤ 1, in the space of all n × n matrices. For n = 2 the volume is ζ(2) = π²/6.

**How the definition helps.** By strong approximation, every element of SLₙ(𝔸) is a matrix in SLₙ(ℚ) times an element of SLₙ(ℝ) × ∏ SLₙ(ℤₚ). So τ(SLₙ) is the volume of SLₙ(ℝ)/SLₙ(ℤ) times the product of the volumes of the SLₙ(ℤₚ). The form ω with integer coefficients gives the cone measure on SLₙ(ℝ). It gives SLₙ(ℤₚ) the volume (number of elements of SLₙ(𝔽ₚ))/p<sup>n²−1</sup> = (1 − p⁻²)(1 − p⁻³)⋯(1 − p⁻ⁿ). By the Euler product, the product over p is 1/(ζ(2)ζ(3)⋯ζ(n)) (our own calculation). The work is the volume computation itself.

**Wikipedia:** [Tamagawa number](https://en.wikipedia.org/wiki/Tamagawa_number). It says: “Weil's conjecture on Tamagawa numbers states that the Tamagawa number τ(G) of a simply connected (i.e. not having a proper algebraic covering) simple algebraic group defined over a number field is 1.”

**Sources:**

- [A. Weil, Adeles and Algebraic Groups, Progress in Mathematics 23, Birkhäuser, 1982](https://doi.org/10.1007/978-1-4684-9156-2)
- [C. L. Siegel, A mean value theorem in geometry of numbers, Ann. of Math. 46 (1945), 340–347](https://doi.org/10.2307/1969027)

### The congruence kernel turns the congruence subgroup problem into finiteness

**Remember:** Comparing profinite and congruence completions isolates non-congruence subgroups in one kernel C(Γ).

*Makes the theorem clean to state or prove.* Rank \#7148. MSC 20H05 (Unimodular groups, congruence subgroups (group-theoretic aspects)), 20G30, 11F06. arXiv math.GR, math.NT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** For an arithmetic group Γ such as SL<sub>n</sub>(ℤ), a congruence subgroup is one that contains the kernel of reduction modulo some integer m ≥ 1. The congruence kernel C(Γ) is the kernel of the natural surjection from the profinite completion of Γ, built from all subgroups of finite index, onto its congruence completion, built from congruence subgroups only. Γ has the congruence subgroup property if C(Γ) is finite.

**Problem.** The congruence kernel of SL<sub>n</sub>(ℤ) is trivial for n ≥ 3, so every subgroup of finite index is a congruence subgroup, while the congruence kernel of SL<sub>2</sub>(ℤ) is infinite. For SL<sub>2</sub> over a ring of S-integers of a number field (its integers with finitely many primes inverted) that has infinitely many units, the congruence kernel is finite, but it can be nontrivial (Serre).

**How the definition helps.** C(Γ) is trivial exactly when every subgroup of finite index is a congruence subgroup, so the naive question asks if C(Γ) = 1. Asking only for finiteness gives a property that holds in Serre's SL<sub>2</sub> cases where the naive question has the answer no (our own summary of the cases). The work goes into computing C(Γ). For SL<sub>n</sub>(ℤ) this is due to Mennicke and to Bass, Lazard and Serre, and Bass, Milnor and Serre computed it over number fields with Mennicke symbols and algebraic K-theory.

**Wikipedia:** [Congruence subgroup](https://en.wikipedia.org/wiki/Congruence_subgroup). It says: “When the problem has a positive solution one says that Γ has the congruence subgroup property.”

**Sources:**

- [H. Bass, J. Milnor and J.-P. Serre, Solution of the congruence subgroup problem for SL<sub>n</sub> (n ≥ 3) and Sp<sub>2n</sub> (n ≥ 2) (1967)](https://doi.org/10.1007/BF02684586)
- [Jean-Pierre Serre, Le problème des groupes de congruence pour SL2 (1970)](https://doi.org/10.2307/1970630)

### Invariant means kill bounded cohomology of amenable groups

**Remember:** Averaging bounded cocycles against an amenable group's left-invariant mean turns every bounded cocycle into a coboundary.

*True by definition.* Rank \#3285. MSC 20J06 (Cohomology of groups), 43A07, 39B82. arXiv math.GR, math.FA. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A discrete group Γ is amenable if it has an invariant mean. This is a positive linear functional m on the bounded real functions on Γ with m(1) = 1. Invariant means that m(h ↦ u(gh)) = m(u) for every bounded u and every g ∈ Γ.

**Problem.** Suppose an amenable discrete group Γ acts by linear isometries on a Banach space E, with the induced dual action on E\*. Every bounded 1-cocycle f from Γ to E\* satisfies f(g) = g·φ − φ for some φ ∈ E\* and every g ∈ Γ.

**How the definition helps.** Average the bounded functions h ↦ f(h)(x) with the mean to get a bounded linear functional ψ on E, extending the mean complex-linearly if needed (our own). Averaging the cocycle identity f(gh) = f(g) + g·f(h) over h and using invariance gives ψ = f(g) + g·ψ. So φ = −ψ satisfies f(g) = g·φ − φ (our own).

**Wikipedia:** [Amenable group](https://en.wikipedia.org/wiki/Amenable_group). It says: “If Γ acts by isometries on a (separable) Banach space E and f in ℓ∞(Γ, E\*) is a bounded 1-cocycle, i.e. f(gh) = f(g) + g·f(h), then f is a 1-coboundary”

**Sources:**

- [Barry Edward Johnson, Cohomology in Banach algebras, Memoirs of the American Mathematical Society 127 (1972)](https://doi.org/10.1090/memo/0127)

### Homological finiteness FPₙ lets Bestvina–Brady separate FP₂ from f.p.

**Remember:** Requiring finitely generated projective resolutions up to degree n sees homology while ignoring π₁, separating FP₂ from f.p.

*Makes the theorem clean to state or prove.* Rank \#13373. MSC 20J05 (Homological methods in group theory), 20F65, 57M07. arXiv math.GR, math.GT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A group G has type FPₙ if the trivial ℤG-module ℤ admits a projective resolution finitely generated in degrees 0 to n. For a finite flag complex L, the Bestvina–Brady group is the kernel of the generator-to-1 homomorphism from the right-angled Artin group A<sub>L</sub> to ℤ.

**Problem.** The Bestvina–Brady group of L is finitely presented exactly when L is simply connected, and it is of type FP<sub>n</sub> exactly when the reduced integral homology of L vanishes in all degrees below n. So if L has the homology of a point but is not simply connected, the group is of type FP<sub>n</sub> for every n and is not finitely presented.

**How the definition helps.** FP<sub>n</sub> is a condition on resolutions, so it can see the homology of L and miss its fundamental group; without a finiteness property defined by resolutions the theorem cannot be stated. The work goes into Bestvina and Brady's Morse theory on the cube complex on which the right-angled Artin group acts (our own). There the ascending and descending links of every vertex are copies of L, so the level sets of the height function inherit the connectivity or the vanishing homology of L (our own). Wikipedia notes a bridge in the other direction: a group of type F<sub>2</sub> and FP<sub>n</sub> is of type F<sub>n</sub>.

**Wikipedia:** [Finiteness properties of groups](https://en.wikipedia.org/wiki/Finiteness_properties_of_groups). It says: “for any n ≥ 2 there exists groups which are of type FP<sub>n</sub> but not F<sub>n</sub>.”

**Sources:**

- [M. Bestvina and N. Brady, Morse theory and finiteness properties of groups, Inventiones Mathematicae 129 (1997), 445–470](https://doi.org/10.1007/s002220050168)

### Vanishing Ext¹(A, ℤ) defines Whitehead groups and exposes ZFC independence

**Remember:** Testing freeness by Ext¹(A, ℤ) = 0 defines Whitehead groups, whose equivalence with freeness is ZFC-independent.

*Makes the theorem clean to state or prove.* Rank \#5858. MSC 20K20 (Torsion-free groups, infinite rank), 03E35, 03E75. arXiv math.GR, math.LO. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A Whitehead group is an abelian group A satisfying Ext¹\_ℤ(A, ℤ) = 0, meaning every short exact sequence 0 → ℤ → E → A → 0 splits.

**Problem.** Shelah's theorem (1974): Stein's theorem shows every countable Whitehead group is free, but the existence of an uncountable non-free Whitehead group is independent of ZFC (true under MA + ¬CH, false under V = L).

**How the definition helps.** Framing freeness cohomologically as Ext¹(A, ℤ) = 0 turns splitting of ℤ-extensions into a transfinite ladder-system problem sensitive to set-theoretic combinatorics like diamond ◊ and Martin's Axiom (our own). Building non-free Whitehead groups under MA and ruling them out under V = L is Shelah's landmark work.

**Wikipedia:** [Whitehead problem](https://en.wikipedia.org/wiki/Whitehead_problem). It says: “In group theory, a branch of abstract algebra, the Whitehead problem is the following question: Is every abelian group A with Ext¹(A, Z) = 0 a free abelian group? Saharon Shelah proved that Whitehead's problem is independent of ZFC, the standard axioms of set theory.”

**Sources:**

- S. Shelah, Infinite abelian groups, Whitehead problem and some constructions (1974)

### Transfinite p-height layers p<sup>α</sup> A give Ulm invariants for countable p-groups

**Remember:** Iterating p<sup>α</sup> A transfinitely defines ordinal p-heights and Ulm invariants classifying countable reduced p-groups.

*Makes the theorem clean to state or prove.* Rank \#10781. MSC 20K10 (Torsion groups, primary groups and generalized primary groups). arXiv math.GR. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For an abelian p-group A and ordinal α, define p<sup>α+1</sup>A = p(p<sup>α</sup> A) and p<sup>β</sup> A = ⋂<sub>α&lt;β</sub> p<sup>α</sup> A at limit ordinals; the α-th Ulm–Kaplansky invariant is the 𝔽<sub>p</sub>-dimension of (p<sup>α</sup> A)\[p\]/(p<sup>α+1</sup>A)\[p\].

**Problem.** Ulm's theorem: two countable reduced abelian p-groups are isomorphic if and only if they have the same Ulm–Kaplansky invariants for every countable ordinal α.

**How the definition helps.** Because the filtration p<sup>α</sup> A is functorial, every isomorphism preserves the Ulm invariants automatically, and countability lets a back-and-forth extension match heights step by step (our own). Extending Ulm's invariants beyond countable groups (to totally projective p-groups) is Mackey–Kaplansky–Crawley–Hales theory.

**Wikipedia:** [Height (abelian group)](https://en.wikipedia.org/wiki/Height_%28abelian_group%29). It says: “For any ordinal α, there is a subgroup p<sup>α</sup> A of A which is the image of the multiplication map by p iterated α times, defined using p<sup>β</sup> A = ⋂<sub>α&lt;β</sub> p<sup>α</sup>(A) if β is a limit ordinal. Height plays an important role in Prüfer theorems and also in Ulm's theorem, which describes the classification of certain infinite abelian groups in terms of their Ulm factors or Ulm invariants.”

**Sources:**

- H. Ulm, Zur Theorie der abzählbar-unendlichen abelschen Gruppen (1933)
- I. Kaplansky, Infinite Abelian Groups (1954)

### Bounded-height unions characterize direct sums of cyclic p-groups (Kulikov)

**Remember:** Being a countable ascending union of bounded-height subgroups characterizes direct sums of cyclic abelian p-groups.

*Makes the theorem clean to state or prove.* Rank \#13497. MSC 20K10 (Torsion groups, primary groups and generalized primary groups). arXiv math.GR. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** An abelian p-group A satisfies Kulikov's condition if A = ⋃<sub>i=1</sub><sup>∞</sup> A<sub>i</sub> is the union of an ascending chain of subgroups such that the p-heights in A of all nonzero elements of A<sub>i</sub> are bounded by a finite constant k<sub>i</sub>.

**Problem.** Kulikov's criterion: an abelian p-group is a direct sum of cyclic groups if and only if it satisfies Kulikov's bounded-height union condition, implying both Prüfer theorems and that every subgroup of a direct sum of cyclics is again one.

**How the definition helps.** Because any subgroup of A inherits the ascending chain B ∩ A<sub>i</sub> with height bounds only getting tighter in B, Kulikov's condition makes closure under subgroups completely immediate (our own). Constructing the direct-sum basis from the bounded-height filtration is Kulikov's inductive basis step.

**Wikipedia:** [Prüfer theorems](https://en.wikipedia.org/wiki/Pr%C3%BCfer_theorems). It says: “An abelian p-group A is isomorphic to a direct sum of cyclic groups if and only if it is a union of a sequence {A<sub>i</sub>} of subgroups with the property that the heights of all elements of A<sub>i</sub> are bounded by a constant (possibly depending on i).”

**Sources:**

- L. Ya. Kulikov, On the theory of abelian groups of arbitrary cardinality (1945)

### Vanishing Ext¹(ℚ, M) defines cotorsion groups where torsion-free extensions split

**Remember:** Requiring Ext¹\_ℤ(ℚ, M) = 0 forces every torsion-free extension of M to split, uniting Ext groups and ℤ<sub>p</sub>-completions.

*True by definition.* Rank \#13428. MSC 20K35 (Extensions of abelian groups), 20K40. arXiv math.GR. Level 4: research. Mechanism: Test Against Probes.

**Definition.** An abelian group M is cotorsion if Ext¹\_ℤ(F, M) = 0 for every torsion-free abelian group F, equivalently if Ext¹\_ℤ(ℚ, M) = 0.

**Problem.** Every divisible group, every group of the form Ext¹\_ℤ(A, B), and every ℤ-adically complete reduced group is cotorsion, and Harrison's equivalence links reduced torsion-free cotorsion groups to torsion groups.

**How the definition helps.** Since every torsion-free group F embeds in a direct sum of copies of ℚ and Ext²\_ℤ vanishes, the long exact sequence immediately forces Ext¹\_ℤ(F, M) = 0 from the single test Ext¹\_ℤ(ℚ, M) = 0 (our own). Classifying adjusted cotorsion groups via Ext¹(ℚ/ℤ, T) is Harrison's duality.

**Wikipedia:** [Cotorsion group](https://en.wikipedia.org/wiki/Cotorsion_group). It says: “In abelian group theory, an abelian group is said to be cotorsion if any extension of it by a torsion-free abelian group splits. If the group is M, this says that the Ext-group Ext\_ℤ(F, M) is zero for all torsion-free groups F. Since any such F embeds into a direct sum of copies of ℚ, it suffices to check the condition on the group of rational numbers.”

**Sources:**

- D. K. Harrison, Infinite abelian groups and homological methods (1959)

### Morita-equivalent Lie groupoids define smooth geometry on differentiable stacks

**Remember:** Identifying Lie groupoids up to Morita equivalence models orbifolds and leaf spaces without losing singular isotropy.

*Makes the theorem clean to state or prove.* Rank \#7368. MSC 20L05 (Groupoids (i.e. small categories in which all morphisms are isomorphisms)), 58H05. arXiv math.DG, math.AT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A differentiable stack is a Lie groupoid considered up to Morita equivalence (equivalently, a stack over smooth manifolds admitting a surjective submersion atlas from a manifold).

**Problem.** Orbifolds, foliation leaf spaces, and non-free Lie group quotients inherit canonical smooth atlases, vector bundles, and cohomology that are invariant under passing to a Morita-equivalent groupoid presentation.

**How the definition helps.** Different atlases or slices of the same singular quotient yield different Lie groupoids that are Morita equivalent, so quotienting by Morita equivalence extracts the presentation-independent geometry (our own). Proving that principal bibundles compose cleanly and match the 2-category of geometric stacks requires careful submersion descent (our own).

**Wikipedia:** [Differentiable stack](https://en.wikipedia.org/wiki/Differentiable_stack). It says: “A differentiable stack is the analogue in differential geometry of an algebraic stack in algebraic geometry. It can be described either as a stack over differentiable manifolds which admits an atlas, or as a Lie groupoid up to Morita equivalence.”

**Sources:**

- K. Behrend and P. Xu, Differentiable stacks and gerbes, J. Symplectic Geom. 9 (2011), 285–341

### Bisections of a Lie groupoid form a group acting on the base manifold

**Remember:** A section b: M → G of source s whose target t ∘ b is a diffeomorphism makes all bisections a group acting on M.

*True by definition.* Rank \#5651. MSC 20L05 (Groupoids (i.e. small categories in which all morphisms are isomorphisms)), 22A22. arXiv math.DG, math.GR. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A bisection of a Lie groupoid G ⇉ M is a smooth section b: M → G of the source map s such that the composite t ∘ b: M → M is a diffeomorphism (equivalently, a submanifold B ⊆ G on which both s and t restrict to diffeomorphisms).

**Problem.** The set Bis(G) of all bisections of a Lie groupoid forms a group under pointwise arrow multiplication (b<sub>1</sub> · b<sub>2</sub>)(x) = b<sub>1</sub>((t ∘ b<sub>2</sub>)(x)) · b<sub>2</sub>(x), acting on M by b ↦ t ∘ b and generalizing gauge groups.

**How the definition helps.** Because t ∘ b is a diffeomorphism, every point of M receives a unique composable arrow, so the product formula is globally defined and invertible using groupoid inversion (our own). Local bisections similarly exist near every arrow of a Lie groupoid because s and t are submersions, making Bis(G) rich enough to capture internal symmetries (our own).

**Wikipedia:** [Lie groupoid](https://en.wikipedia.org/wiki/Lie_groupoid). It says: “A bisection of a Lie groupoid G⇉M is a smooth map b:M→G such that s∘b=idM and t∘b is a diffeomorphism of M.”

**Sources:**

- I. Moerdijk and J. Mrčun, Introduction to Foliations and Lie Groupoids, Cambridge University Press (2003)

### Wreath-product division factors finite semigroups into simple groups and flip-flops

**Remember:** Allowing division in feedback-free wreath products factors every finite semigroup into simple groups and aperiodic units.

*Makes the theorem clean to state or prove.* Rank \#6609. MSC 20M10 (General structure theory for semigroups), 20M35, 93A13. arXiv math.GR, cs.FL. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A semigroup S divides T if S is a homomorphic image of a subsemigroup of T. A cascade (wreath product) combines transformation semigroups in a feedback-free hierarchy.

**Problem.** Krohn–Rhodes prime decomposition theorem: every finite semigroup divides a wreath product of finite simple groups (each dividing the original semigroup) and copies of the three-element aperiodic flip-flop monoid U<sub>2</sub>.

**How the definition helps.** Direct products and ordinary extensions are too rigid to factor non-invertible maps, whereas wreath-product division lets a lower level reset an upper level without feedback, mirroring Jordan–Hölder for non-groups (our own). The deep work is Zeiger's holonomy or Rhodes's ideal-reduction induction separating group symmetries from resets (our own).

**Wikipedia:** [Krohn–Rhodes theory](https://en.wikipedia.org/wiki/Krohn%E2%80%93Rhodes_theory). It says: “the Krohn–Rhodes theory (or algebraic automata theory) is an approach to the study of finite semigroups and automata that seeks to decompose them in terms of elementary components. These components correspond to finite aperiodic semigroups and finite simple groups that are combined in a feedback-free manner (called a "wreath product" or "cascade").”

**Sources:**

- K. Krohn and J. Rhodes, Algebraic theory of machines. I, Trans. AMS 116 (1965), 450–464
- J. Rhodes and B. Steinberg, The q-theory of Finite Semigroups, Springer (2009)

### Profinite identities extend Birkhoff's HSP theorem to finite semigroups

**Remember:** Completing free words to profinite words lets identities like x<sup>ω</sup> = 1 define every pseudovariety of finite semigroups.

*Makes the theorem clean to state or prove.* Rank \#12798. MSC 20M07 (Varieties and pseudovarieties of semigroups), 08B05. arXiv math.GR, cs.FL. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A profinite identity is an equality u = v between elements of the profinite completion of a free semigroup (limits of finite words in the metric distinguishing words via finite-semigroup homomorphisms).

**Problem.** Reiterman's theorem: a class of finite semigroups is a pseudovariety (closed under H, S, and finite P) if and only if it is defined by a set of profinite identities.

**How the definition helps.** Finite word identities fail to capture finite groups because exponents grow unboundedly, whereas the profinite idempotent power x<sup>ω</sup> = lim x<sup>n!</sup> evaluates uniformly in every finite semigroup (our own). The proof mirrors Birkhoff's HSP theorem using compactness of the free profinite semigroup (our own).

**Wikipedia:** [Variety of finite semigroups](https://en.wikipedia.org/wiki/Variety_of_finite_semigroups). It says: “Reiterman's theorem shows that this class can be defined using profinite identities. And Birkhoff's HSP theorem shows that this class can not be defined using identities (of finite words).”

**Sources:**

- J. Reiterman, The Birkhoff theorem for finite algebras, Algebra Universalis 14 (1982), 1–10
- J. Almeida, Finite Semigroups and Universal Algebra, World Scientific (1994)

### Diagram concatenation makes partition monoids centralize symmetric-group tensors

**Remember:** Concatenating set-partition diagrams builds the partition monoid (containing Brauer and Temperley–Lieb) dual to S<sub>n</sub>.

*Makes the theorem clean to state or prove.* Rank \#12700. MSC 20M20 (Semigroups of transformations, relations, partitions, etc.), 05E10. arXiv math.RT, math.CO. Level 4: research. Mechanism: Test Against Probes.

**Definition.** The partition monoid P<sub>k</sub> consists of set partitions of {1, …, k, 1', …, k'} multiplied by stacking diagrams vertically and contracting middle vertices; its twisted monoid algebra (tracking deleted loops by a parameter n) is the partition algebra.

**Problem.** Jones–Martin Schur–Weyl duality: the partition algebra P<sub>k</sub>(n) surjects onto the centralizer End<sub>S<sub>n</sub></sub>((ℂ<sup>n</sup>)<sup>⊗k</sup>), with its Brauer and Temperley–Lieb submonoids dualizing orthogonal groups and quantum sl<sub>2</sub>.

**How the definition helps.** Basis diagrams encode exactly which tensor indices must coincide to stay invariant under permuting basis vectors, so stacking diagrams mirrors operator composition up to a scalar factor n for each closed inner component (our own). Proving surjectivity and cellular structure uses invariant-basis counting and diagram rank filtrations (our own).

**Wikipedia:** [Partition algebra](https://en.wikipedia.org/wiki/Partition_algebra). It says: “The partition algebra is an associative algebra with a basis of set-partition diagrams and multiplication given by diagram concatenation. Its subalgebras include diagram algebras such as the Brauer algebra, the Temperley–Lieb algebra, or the group algebra of the symmetric group.”

**Sources:**

- T. Halverson and A. Ram, Partition algebras, European J. Combin. 26 (2005), 869–921

### Group-bound epigroups give every element of an algebraic monoid a Drazin inverse

**Remember:** Requiring some power xⁿ to lie in a subgroup captures all finite and linear algebraic monoids with canonical pseudo-inverses.

*Makes the theorem clean to state or prove.* Rank \#13425. MSC 20M32 (Algebraic monoids), 20M10. arXiv math.GR, math.AG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** An epigroup (group-bound or strongly π-regular semigroup) is a semigroup S in which every element x has a positive power xⁿ belonging to some subgroup of S.

**Problem.** Putcha–Renner theorem: every linear algebraic monoid (Zariski-closed submonoid of M<sub>n</sub>(k)) is an epigroup; consequently every element has a unique commuting Drazin pseudo-inverse and idempotents govern its orbit and Bruhat–Renner structure.

**How the definition helps.** For any matrix x ∈ M<sub>n</sub>(k), the descending chain of closed submonoids generated by powers x<sup>k</sup> stabilizes by Noetherianity of the Zariski topology, forcing some power xⁿ into a subgroup H<sub>e</sub> (our own). The unique inverse of xⁿ⁺¹ inside H<sub>e</sub> then supplies the canonical Drazin pseudo-inverse x̄ (our own).

**Wikipedia:** [Epigroup](https://en.wikipedia.org/wiki/Epigroup). It says: “an epigroup is a semigroup in which every element has a power that belongs to a subgroup. Formally, for all x in a semigroup S, there exists a positive integer n and a subgroup G of S such that xn belongs to G.”

**Sources:**

- L. E. Renner, Linear Algebraic Monoids, Springer (2005)
- M. S. Putcha, Linear Algebraic Monoids, Cambridge University Press (1988)

### Kesten's spectral radius characterizes non-amenable groups via random-walk decay

**Remember:** The return-probability decay rate ρ = limsup p<sup>(2n)</sup>(e)<sup>1/2n</sup> of a symmetric walk satisfies ρ &lt; 1 iff G is non-amenable.

*Makes the theorem clean to state or prove.* Rank \#5796. MSC 20P05 (Probabilistic methods in group theory), 43A07. arXiv math.PR, math.GR. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** For a symmetric probability measure μ whose support generates a countable group G, the spectral radius is ρ(G, μ) = limsup<sub>n→∞</sub> μ<sup>\*2n</sup>(e)<sup>1/2n</sup>, equal to the operator norm of the Markov convolution operator on ℓ²(G).

**Problem.** Kesten's criterion: a finitely generated group G is amenable if and only if the spectral radius of a symmetric generating random walk equals 1 (equivalently, return probabilities decay subexponentially).

**How the definition helps.** Self-adjointness of the symmetric convolution operator equates its ℓ² spectral radius with the exponential return rate μ<sup>\*2n</sup>(e)<sup>1/2n</sup> via spectral calculus (our own). Connecting ‖M\_μ‖ = 1 to Følner sets uses the discrete isoperimetric inequality and Hulanicki–Reiter characterization of amenability (our own).

**Wikipedia:** [Harry Kesten](https://en.wikipedia.org/wiki/Harry_Kesten). It says: “In his 1958 PhD thesis, Kesten studied symmetric random walks on countable groups G generated by a jump distribution with support G. He showed that the spectral radius equals the exponential decay rate of the return probabilities. He showed later that this is strictly less than 1 if and only if the group is non-amenable. The last result is known as Kesten's criterion for amenability.”

**Sources:**

- H. Kesten, Full Banach mean values on countable groups, Math. Scand. 7 (1959), 146–156

### The Poisson boundary equates bounded harmonic functions with walk asymptotics

**Remember:** Identifying bounded μ-harmonic functions with L<sup>∞</sup> of the Poisson boundary equates Liouville groups with zero Avez entropy.

*Makes the theorem clean to state or prove.* Rank \#10138. MSC 20P05 (Probabilistic methods in group theory), 60G50. arXiv math.PR, math.GR. Level 4: research. Mechanism: Test Against Probes.

**Definition.** The Poisson boundary (B, ν) of a random walk (G, μ) is the measure-theoretic space of ergodic components of the time-shift on trajectory space, representing every bounded μ-harmonic function via the Poisson integral f(g) = ∫<sub>B</sub> F(g·b) dν(b).

**Problem.** Kaimanovich–Vershik entropy criterion: for a finite-entropy step distribution μ on a countable group G, the Poisson boundary is trivial (every bounded μ-harmonic function is constant) if and only if the Avez asymptotic entropy h(G, μ) = lim H(μ<sup>\*n</sup>)/n vanishes.

**How the definition helps.** Making the boundary a pure measure space (ignoring topology) creates an exact isometric duality with the Banach space H<sup>∞</sup>(G, μ) of bounded harmonic functions, so Shannon conditional entropy directly detects nontrivial tail events (our own).

**Wikipedia:** [Poisson boundary](https://en.wikipedia.org/wiki/Poisson_boundary). It says: “the Poisson boundary is a probability space associated to a random walk. It is an object designed to encode the asymptotic behaviour of the random walk, i.e. how trajectories diverge when the number of steps goes to infinity... related to harmonic functions on the space via generalisations of the Poisson formula.”

**Sources:**

- V. A. Kaimanovich and A. M. Vershik, Random walks on discrete groups: boundary and entropy, Ann. Probab. 11 (1983), 457–490

### The Furstenberg boundary gives a universal Poisson target for Lie groups

**Remember:** The universal minimal strongly proximal G-space represents bounded harmonic functions on Lie groups and drives superrigidity.

*Makes the theorem clean to state or prove.* Rank \#7334. MSC 20P05 (Probabilistic methods in group theory), 22E46, 22D50. arXiv math.GR, math.DS. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** The Furstenberg boundary ∂<sub>F</sub> G of a locally compact group G is the universal minimal strongly proximal compact G-space (for a semisimple Lie group G, the flag variety G/P of a minimal parabolic subgroup).

**Problem.** Furstenberg's Poisson representation theorem realizes bounded harmonic functions on semisimple Lie groups (e.g., SL(2, ℝ) on ℝℙ¹) via Poisson integrals over ∂<sub>F</sub> G, providing the boundary maps driving Margulis superrigidity.

**How the definition helps.** Strong proximality forces every probability measure on ∂<sub>F</sub> G to contract under random group trajectories toward Dirac masses, yielding canonical equivariant measurable maps from any lattice's Poisson boundary into ∂<sub>F</sub> G (our own).

**Wikipedia:** [Furstenberg boundary](https://en.wikipedia.org/wiki/Furstenberg_boundary). It says: “The Furstenberg boundary can be characterized as a universal boundary space for harmonic analysis on the group, in the sense that bounded harmonic functions can be represented by their boundary values via a Poisson-type integral. For example, when G=SL(2,ℝ), the Furstenberg boundary is the real projective line ℝℙ1”

**Sources:**

- H. Furstenberg, A Poisson formula for semi-simple Lie groups, Ann. of Math. 77 (1963), 335–386

### Random Nielsen moves power the product replacement algorithm on black-box groups

**Remember:** Walking on generating k-tuples by random moves g<sub>i</sub> ↦ g<sub>i</sub> g<sub>j</sub><sup>±1</sup> samples nearly uniform elements in black-box finite groups.

*Makes the theorem clean to state or prove.* Rank \#13014. MSC 20P05 (Probabilistic methods in group theory), 20-08. arXiv math.GR, math.PR. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** The product replacement algorithm runs a random walk on generating k-tuples (g<sub>1</sub>, …, g<sub>k</sub>) of a finite group G by applying random elementary Nielsen transformations g<sub>i</sub> ↦ g<sub>i</sub> g<sub>j</sub><sup>±1</sup> (or g<sub>j</sub><sup>±1</sup> g<sub>i</sub>) for i ≠ j.

**Problem.** For sufficiently large k = O(log \|G\|), the product replacement walk mixes in polynomial time (Pak's theorem), producing nearly uniform random elements in black-box groups where only multiplication and inversion are available.

**How the definition helps.** Every elementary Nielsen move preserves generation of G and is invertible, making the walk symmetric on the connected component of generating tuples with uniform stationary distribution (our own). Bounding its mixing time uses Kazhdan's property (T) for Aut(F<sub>k</sub>) or Lubotzky–Pak random-subproduct arguments (our own).

**Wikipedia:** [Nielsen transformation](https://en.wikipedia.org/wiki/Nielsen_transformation). It says: “The "product replacement algorithm" simply uses randomly chosen Nielsen transformations”

**Sources:**

- I. Pak, What do we know about the product replacement algorithm?, Groups and Computation III, de Gruyter (2001), 301–347

### Gromov's density model makes random groups collapse above density 1/2

**Remember:** Sampling (2m−1)<sup>dℓ</sup> reduced length-ℓ relators turns d = 1/2 into a sharp threshold: hyperbolic below, trivial above.

*True by definition.* Rank \#13496. MSC 20P05 (Probabilistic methods in group theory), 20F67, 20F06. arXiv math.GR, math.PR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** In Gromov's density model, a random group has m ≥ 2 generators and (2m−1)<sup>dℓ</sup> relators, chosen uniformly and independently among the reduced words of length ℓ; the number d between 0 and 1 is the density. A property holds with overwhelming probability if its probability tends to 1 as ℓ → ∞.

**Problem.** Gromov and Ollivier: at density d &gt; 1/2 a random group is trivial or of order 2 with overwhelming probability, and at density d &lt; 1/2 it is infinite and hyperbolic with overwhelming probability.

**How the definition helps.** There are about (2m−1)<sup>ℓ</sup> reduced words of length ℓ, so with d &gt; 1/2 the number of relators is much larger than the square root of the number of possible first ℓ − 1 letters, and by the birthday paradox some two relators ua and ub differ only in the last letter (our own). Then a = b in the group, and with overwhelming probability this happens for every such pair of letters, so all generators are equal to each other and to their inverses and the group has order at most 2 (our own). The work goes into the case d &lt; 1/2, where Ollivier proves a linear isoperimetric inequality for the van Kampen diagrams of a random presentation (our own).

**Wikipedia:** [Random group](https://en.wikipedia.org/wiki/Random_group). It says: “below the threshold the resulting random group is infinite and hyperbolic.”

**Sources:**

- [Y. Ollivier, Sharp phase transition theorems for hyperbolicity of random groups, Geometric and Functional Analysis 14 (2004) 595–679](https://doi.org/10.1007/s00039-004-0470-y)
- [Y. Ollivier, A January 2005 invitation to random groups, Ensaios Matemáticos 10, Sociedade Brasileira de Matemática (2005)](https://doi.org/10.21711/217504322005/em101)
