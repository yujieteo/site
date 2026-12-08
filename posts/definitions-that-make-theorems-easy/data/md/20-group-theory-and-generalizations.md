### A left identity and left inverses are enough to make a group

**Remember:** A left identity e satisfies ex = x for all x, and a left inverse of x relative to e is an element y satisfying yx = e.

*Makes the theorem clean to state or prove.* MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A left identity of an operation is an element e with ex = x for every x. A left inverse of x, relative to e, is an element y with yx = e.

**Problem.** A set with an associative operation, a left identity e and a left inverse for every element is a group. The left inverses are then two-sided, and so is the identity.

**How the definition helps.** A left inverse of a left inverse forces both sides to agree (our own). With yx = e and zy = e, xy = (zy)(xy) = z(yx)y = z(ey) = zy = e (our own). Then xe = x(yx) = (xy)x = ex = x (our own).

**Paper or page:** [Equivalence of Axiom Schemata for Groups](https://proofwiki.org/wiki/Equivalence_of_Axiom_Schemata_for_Groups), [Left Identity in Semigroup may not be Unique](https://proofwiki.org/wiki/Left_Identity_in_Semigroup_may_not_be_Unique). It says: “there exists at least one element e ∈ G such that e is a left identity; For any element g in a group G, there exists at least one left inverse of g.”

**Sources:**

- [ProofWiki, Equivalence of Axiom Schemata for Groups](https://proofwiki.org/wiki/Equivalence_of_Axiom_Schemata_for_Groups)
- [ProofWiki, Left Identity in Semigroup may not be Unique](https://proofwiki.org/wiki/Left_Identity_in_Semigroup_may_not_be_Unique)

### An infinite cyclic group has no nonzero period

**Remember:** A cyclic group is the integer powers of one element g, equivalently ℤ modulo the subgroup mℤ of exponents n with gⁿ the identity for some m ≥ 0.

*True by definition.* MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A cyclic group is the set of integer powers of one element g, with gᵃgᵇ = gᵃ⁺ᵇ. Equivalently, it is ℤ modulo the subgroup mℤ of exponents n with gⁿ the identity, for some m ≥ 0.

**Problem.** Every infinite cyclic group is isomorphic to ℤ under addition.

**How the definition helps.** For m &gt; 0, division with remainder leaves only m distinct powers, so an infinite cyclic group has m = 0 (our own). Then n ↦ gⁿ is one-to-one and onto, and it turns addition into multiplication (our own).

**nLab:** [cyclic group](https://ncatlab.org/nlab/show/cyclic+group). It says: “For n = 0 this subgroup is the trivial group, hence this quotient is just the integers itself”

**Paper or page:** [Infinite Cyclic Group is Isomorphic to Integers](https://proofwiki.org/wiki/Infinite_Cyclic_Group_is_Isomorphic_to_Integers). It says: “Let G be an infinite cyclic group.”

**Sources:** none listed.

### Closure under division gives a one-step subgroup test

**Remember:** A subset of a group is closed under right division when ab⁻¹ belongs to it whenever a and b do.

*True by definition.* MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A subset of a group is closed under right division if ab⁻¹ lies in it whenever a and b do.

**Problem.** A nonempty subset of a group is a subgroup exactly when it is closed under right division.

**How the definition helps.** One division test gives the identity, inverses and products (our own). With a in the subset, aa⁻¹ = e, then eb⁻¹ = b⁻¹, then a(b⁻¹)⁻¹ = ab (our own). Conversely, a subgroup contains every ab⁻¹ (our own).

**Paper or page:** [One-Step Subgroup Test using Subset Product](https://proofwiki.org/wiki/One-Step_Subgroup_Test_using_Subset_Product). It says: “HH⁻¹ ⊆ H”

**Sources:** none listed.

### Cosets as classes give Lagrange’s theorem by counting

**Remember:** A left coset of a subgroup H in G is an equivalence class under right H-multiplication, so g's coset is the set gH of all products gh.

*True by definition.* MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a subgroup H of a group G, call two elements equivalent if they differ by right multiplication by an element of H. A left coset of H is an equivalence class, and the class of g is the set gH of products gh.

**Problem.** The size of a finite group equals the size of any subgroup times its number of left cosets.

**How the definition helps.** As equivalence classes, the cosets cover the group without overlap, and each coset gH has \|H\| elements because h ↦ gh is one-to-one (our own). So the group size is \|H\| times the number of cosets (our own). The only check is that differing by right multiplication by H is an equivalence relation, which uses that H is a subgroup (our own).

**nLab:** [coset](https://ncatlab.org/nlab/show/coset). It says: “the set of equivalence classes of elements of G where two are regarded as equivalent if they differ by right multiplication with an element in H.”

**Paper or page:** [Theorem 5.1. (Lagrange's theorem)](https://venhance.github.io/napkin/Napkin.pdf). It says: “Let G be a finite group, and let H be any subgroup. Then \|H\| divides \|G\|.”

**Sources:** none listed.

### Cosets count the size of a subgroup product

**Remember:** The set product HK of two subgroups H and K is the set of all products hk with h ∈ H and k ∈ K.

*Makes the theorem clean to state or prove.* MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The set product HK of two subgroups H and K is the set of all products hk with h in H and k in K.

**Problem.** For finite subgroups H and K, the size of HK is \|H\| · \|K\| divided by \|H ∩ K\|.

**How the definition helps.** HK is the union of the left cosets hK with h in H (our own). Also hK = h′K exactly when h⁻¹h′ lies in H ∩ K (our own). So the distinct cosets hK correspond to the cosets of H ∩ K in H, which number \|H\| / \|H ∩ K\| (our own). Each has \|K\| elements and distinct cosets are disjoint, which gives the formula (our own).

**Paper or page:** [Order of Subgroup Product](https://proofwiki.org/wiki/Order_of_Subgroup_Product). It says: “\|HK\| = \|H\| \|K\| / \|H ∩ K\|”

**Sources:** none listed.

### Counting cosets makes indices multiply down a subgroup chain

**Remember:** The index \[G:H\] of a subgroup H in G is the number of distinct left cosets gH of products gh with h ∈ H, defined even for infinite groups.

*True by definition.* MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The index \[G:H\] of a subgroup H is the number of distinct left cosets gH, the sets of products gh with h in H. It is defined even for infinite groups.

**Problem.** For subgroups H ⊆ K ⊆ G with both indices \[G:K\] and \[K:H\] finite, \[G:H\] = \[G:K\] · \[K:H\].

**How the definition helps.** Each coset of K is a union of cosets of H, and multiplying by g moves the H-cosets inside K onto those inside gK (our own). So each of the \[G:K\] cosets of K contains exactly \[K:H\] cosets of H, and every H-coset lies in one of them (our own). Counting gives the product without dividing group sizes (our own).

**nLab:** [index of a subgroup](https://ncatlab.org/nlab/show/index+of+a+subgroup). It says: “\|G : K\| · \|K : H\| = \|G : H\|”

**Sources:** none listed.

### Counting powers makes every group of prime order cyclic

**Remember:** An element’s order is the size of its subgroup of powers.

*True by definition.* MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The order of a group element g is the size of the cyclic subgroup that it generates, the set of all integer powers of g.

**Problem.** In a group of prime size, every element except the identity generates the whole group.

**How the definition helps.** As the size of a subgroup, the order divides the group size by Lagrange’s theorem (our own). A nonidentity g has at least two powers, the identity and g, so its order is at least two (our own). With prime group size p, an order of at least two must be p, so the powers of g fill the group (our own).

**Paper or page:** [Prime Group is Cyclic](https://proofwiki.org/wiki/Prime_Group_is_Cyclic). It says: “Let G be a group whose order is p. Then G is cyclic.”

**Sources:** none listed.

### Equal outputs identify kernel cosets

**Remember:** A group homomorphism’s fiber is all inputs with one output, and its kernel is the fiber over the identity.

*True by definition.* MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A fiber of a group homomorphism f is the set of all inputs with one given output. The kernel of f is the fiber over the identity.

**Problem.** The quotient by the kernel of a group homomorphism is isomorphic to its image.

**How the definition helps.** The fibers are exactly the cosets of the kernel, because f(a) = f(b) exactly when a⁻¹b lies in the kernel. Labeling each fiber by its common output gives a bijection from the quotient to the image. Multiplying representatives is well defined because the output of a product is the product of the outputs, so the bijection preserves multiplication (our own).

**Paper or page:** [First Isomorphism Theorem/Groups](https://proofwiki.org/wiki/First_Isomorphism_Theorem/Groups). It says: “Then: Img φ ≅ G₁ / ker φ where ≅ denotes group isomorphism.”

**Sources:** none listed.

### Finite nonempty product closure is enough for a subgroup

**Remember:** A group subset is closed under products when it contains ab whenever it contains a and b.

*Rules out counterexamples.* MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A subset of a group is closed under products if it contains ab whenever it contains a and b.

**Problem.** A nonempty finite subset of a group is a subgroup if and only if it is closed under products.

**How the definition helps.** For a finite subset closed under products, x ↦ hx is a one-to-one map of the subset to itself, hence onto (our own). So hx = h has a solution in the subset, which is the identity, and then hy = e gives the inverse of h (our own). The positive integers show that finiteness is needed: they are closed under addition but lack zero and inverses (our own).

**Paper or page:** [Finite Subgroup Test](https://proofwiki.org/wiki/Finite_Subgroup_Test). It says: “Let H be a non-empty finite subset of G.”

**Sources:** none listed.

### Power maps make images of cyclic groups cyclic

**Remember:** A cyclic group is the image of a homomorphism from ℤ, with the image of 1 as its generator.

*True by definition.* MSC 20A05 (Axiomatics and elementary properties of groups), 20K01. arXiv math.GR. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** A cyclic group is the image of a homomorphism from the integers, a map that turns addition into multiplication. Its generator is the image of 1 (our own).

**Problem.** The image of a cyclic group under a homomorphism is cyclic. The image of its generator generates the new group.

**How the definition helps.** Composing that map with a homomorphism gives another homomorphism from the integers, so its image is cyclic (our own). The composite sends 1 to the image of the original generator, which therefore generates the new group (our own).

**nLab:** [cyclic group](https://ncatlab.org/nlab/show/cyclic+group). It says: “A cyclic group is a quotient group of the additive group of integers”

**Paper or page:** [Homomorphic Image of Cyclic Group is Cyclic Group](https://proofwiki.org/wiki/Homomorphic_Image_of_Cyclic_Group_is_Cyclic_Group). It says: “is a cyclic group with generator ϕ(g).”

**Sources:** none listed.

### Set products form subgroups when their factors can trade places

**Remember:** The set product HK consists of all products hk from H and K, and H and K permute when HK = KH.

*Rules out counterexamples.* MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For subgroups H and K, the set product HK is the set of all products hk with h in H and k in K. The subgroups permute when HK = KH, so any product kh can be rewritten as some h′k′.

**Problem.** For subgroups H and K, the set product HK is a subgroup exactly when HK = KH.

**How the definition helps.** Permutability gives HKHK = HHKK = HK, so HK is closed under products (our own). The inverses of the elements of HK form KH, so HK = KH also gives closure under inverses (our own). Conversely, a subgroup equals its set of inverses, so KH = HK (our own).

**Paper or page:** [Subset Product of Subgroups/Sufficient Condition](https://proofwiki.org/wiki/Subset_Product_of_Subgroups/Sufficient_Condition). It says: “Then H ∘ K is a subgroup of G.”

**Sources:** none listed.

### The order of a power comes from its first multiple

**Remember:** The order of a group element g is the least positive integer n with gⁿ the identity, or infinite if none exists.

*True by definition.* MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The order of a group element g is the least positive n with gⁿ the identity, or infinite if there is none.

**Problem.** If g has finite order n, then its mth power has order n/gcd(m,n) for every integer m. Here gcd means greatest common divisor.

**How the definition helps.** For g of order n, division with remainder shows that gʲ is the identity exactly when n divides j (our own). So the order of gᵐ is the least positive k with n dividing mk (our own). With d = gcd(m,n), n divides mk exactly when n/d divides k, since n/d and m/d are coprime (our own).

**Paper or page:** [Order of Power of Group Element](https://proofwiki.org/wiki/Order_of_Power_of_Group_Element). It says: “∀m ∈ ℤ: order(gᵐ) = n/gcd{m,n}”

**Sources:** none listed.

### The smallest subgroup definition makes generators determine homomorphisms

**Remember:** The subgroup generated by S is the intersection of all subgroups containing S, so it is the smallest such subgroup.

*True by definition.* MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** The subgroup generated by S is the smallest subgroup containing S, the intersection of all subgroups containing S.

**Problem.** Two homomorphisms from G to the same group agree everywhere if they agree on a set generating G.

**How the definition helps.** Two homomorphisms from G agree on a subgroup, because they preserve products and inverses (our own). That subgroup contains S, so by minimality it contains the subgroup generated by S, which is G (our own).

**Paper or page:** [Homomorphism of Generated Group](https://proofwiki.org/wiki/Homomorphism_of_Generated_Group). It says: “Let ϕ: G → H and ψ: G → H be homomorphisms.”

**Sources:** none listed.

### The subgroup test asks for nonempty, since the empty set passes

**Remember:** A subgroup of a group G is a subset of G that forms a group under G’s operation.

*Rules out counterexamples.* MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A subgroup of a group G is a subset that is a group under the operation of G.

**Problem.** A subset H of a group G is a subgroup exactly when H is nonempty, closed under products and closed under inverses.

**How the definition helps.** A group contains an identity, so a subgroup is never empty, but the empty set is vacuously closed under products and inverses. So only the nonempty condition brings in the identity. Given a in H, closure gives a⁻¹ and then e = aa⁻¹ in H (our own).

**Paper or page:** [Two-Step Subgroup Test](https://proofwiki.org/wiki/Two-Step_Subgroup_Test), [Empty Set is Submagma of Magma](https://proofwiki.org/wiki/Empty_Set_is_Submagma_of_Magma), [Monoid is not Empty](https://proofwiki.org/wiki/Monoid_is_not_Empty). It says: “(1): H ≠ ∅, that is, H is non-empty (2): a, b ∈ H ⟹ a ∘ b ∈ H (3): a ∈ H ⟹ a⁻¹ ∈ H.”

**Sources:**

- [ProofWiki, Two-Step Subgroup Test](https://proofwiki.org/wiki/Two-Step_Subgroup_Test)
- [ProofWiki, Empty Set is Submagma of Magma](https://proofwiki.org/wiki/Empty_Set_is_Submagma_of_Magma)
- [ProofWiki, Monoid is not Empty](https://proofwiki.org/wiki/Monoid_is_not_Empty)

### Two cosets leave no room for a nonnormal subgroup

**Remember:** A subgroup H is normal when gH = Hg for every g, and its index is the number of distinct left cosets.

*Rules out counterexamples.* MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A subgroup H is normal when each left coset gH equals the right coset Hg. The index of H is the number of distinct left cosets.

**Problem.** Every subgroup of index two is normal, even in an infinite group.

**How the definition helps.** The left cosets partition the group, and so do the right cosets (our own). With index two, the left cosets are H and its complement, and inversion shows that the right cosets are the same two sets (our own). So for g outside H both gH and Hg are the complement, and for g in H both are H (our own).

**Paper or page:** [Subgroup of Index 2 is Normal](https://proofwiki.org/wiki/Subgroup_of_Index_2_is_Normal). It says: “A subgroup of index 2 is always normal.”

**Sources:** none listed.

### Numbering vertices gives two forms for every dihedral symmetry

**Remember:** The dihedral group of a regular n-gon is the group of distance-preserving plane maps sending the polygon to itself.

*True by definition.* MSC 20B05 (General theory for finite permutation groups), 20A05. arXiv math.GR. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The dihedral group of a regular n-gon is the group of its symmetries, the distance-preserving maps of the plane that map the polygon to itself. Number the vertices 0, …, n − 1 around the boundary, as integers modulo n.

**Problem.** For n ≥ 3, the dihedral group of a regular n-gon has 2n elements. Its rotations are the n maps x ↦ a + x of the labels, and its reflections are the n maps x ↦ a − x.

**How the definition helps.** A symmetry keeps neighbors adjacent, so it is fixed by where it sends 0 and by its direction (our own). So it is x ↦ a + x or x ↦ a − x for some a (our own). There are n choices of a, which gives at most 2n symmetries (our own). Each formula is realized, the first by rotations and the second by reflections (our own).

**Paper or page:** [Order of Dihedral Group](https://proofwiki.org/wiki/Order_of_Dihedral_Group). It says: “The dihedral group Dₙ is of order 2n.”

**Sources:** none listed.

### Transitive actions on inhabited sets are coset spaces

**Remember:** A G-set is inhabited when it contains a point, and transitive when some group element sends any point to any other.

*Rules out counterexamples. Confidence: medium.* MSC 20B05 (General theory for finite permutation groups), 20B07, 18B40. arXiv math.GR. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A G-set X is inhabited if it has at least one point. It is transitive if any point can be moved to any other: for all x, y ∈ X, some g ∈ G satisfies gx = y.

**Problem.** A transitive inhabited G-set X is isomorphic to the coset space G/H, where H is the stabilizer of a point. The transitive inhabited G-sets are exactly the connected G-sets: nonempty, and not a disjoint union of two nonempty G-sets.

**How the definition helps.** Pick a point x, which exists because X is inhabited, and let H be its stabilizer. Transitivity makes gH ↦ gx an equivariant bijection, while the empty action has no base point and is not connected (our own). Every G-set is the disjoint union of its orbits, so the connected ones are the nonempty single orbits (our own).

**nLab:** [transitive action](https://ncatlab.org/nlab/show/transitive+action). It says: “Let \* : G × X → X be a transitive action and suppose that X is inhabited. Then \* is equivalent to the action of G by multiplication on a coset space G/H”

**Sources:** none listed.

### Counting inversions makes the sign of a permutation well defined

**Remember:** An inversion of σ on {1, …, n} is a pair i &lt; j with σ(i) &gt; σ(j), and σ’s sign is +1 for an even count and −1 for an odd count.

*True by definition. Confidence: medium.* MSC 20B30 (Symmetric groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An inversion of a permutation σ of {1, …, n} is a pair i &lt; j that σ puts out of order, σ(i) &gt; σ(j). The sign of σ is +1 if σ has an even number of inversions and −1 if it has an odd number.

**Problem.** The sign is a homomorphism from Sₙ to {+1, −1}, so every product of transpositions equal to σ has the same parity of factors. Its kernel is the alternating group Aₙ of even permutations.

**How the definition helps.** The inversion count depends on σ alone, so the sign is well defined from the start. Swapping two adjacent positions changes the count by exactly one, and every transposition is an odd number of adjacent swaps (our own). A sign defined by counting transpositions would need a separate proof that the parity does not depend on the decomposition.

**Wikipedia:** [Parity of a permutation](https://en.wikipedia.org/wiki/Parity_of_a_permutation). It says: “We can thus define the parity of σ to be that of its number of constituent transpositions in any decomposition. And this must agree with the parity of the number of inversions under any ordering, as seen above.”

**Sources:** none listed.

### Cycle lengths determine permutation order

**Remember:** A permutation’s disjoint cycles are the closed loops traced by repeated application, with cycle lengths counting their letters.

*True by definition.* MSC 20B30 (Symmetric groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The disjoint cycles of a permutation of a finite set are the closed loops that the letters follow under repeated application. Each letter moves to the next letter of its cycle. The cycle lengths are the numbers of letters in the cycles.

**Problem.** The order of a permutation of a finite set is the smallest positive power that fixes every letter. It equals the least common multiple of the cycle lengths.

**How the definition helps.** A cycle of length k brings each of its letters home exactly at the multiples of k steps (our own). So the nth power fixes every letter exactly when n is a multiple of every cycle length (our own). The smallest such n is the least common multiple (our own). The cycles exist because following an unused letter must return to it, by finiteness and injectivity (our own).

**Paper or page:** [Order of Product of Disjoint Permutations](https://proofwiki.org/wiki/Order_of_Product_of_Disjoint_Permutations). It says: “Let π be a product of disjoint permutations of orders k₁, k₂, …, kᵣ. Then: \|π\| = lcm {k₁, k₂, …, kᵣ}”

**Sources:** none listed.

### Disjoint cycles are the orbits of repeated permutation

**Remember:** The orbit of a point under a finite-set permutation is the list of points reached by applying it repeatedly.

*True by definition.* MSC 20B30 (Symmetric groups), 20B05. arXiv math.GR. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The orbit of a point under a permutation of a finite set is the list of points reached by applying the permutation again and again.

**Problem.** Every permutation of a finite set is a product of disjoint cycles. With fixed points included, the cycles are unique up to their order and choice of starting points.

**How the definition helps.** The orbits partition the set and each orbit is a cycle, so the permutation is the product of these disjoint cycles (our own). Finiteness forces a repeat, and unique preimages make the first repeat the starting point (our own). Each next point is forced, so only the starting points and the order of the cycles are free (our own).

**nLab:** [symmetric group](https://ncatlab.org/nlab/show/symmetric+group). It says: “The orbits of this action partition the set X into a disjoint union of cycles, called the cyclic decomposition of the permutation σ.”

**Sources:** none listed.

### Inversions show why adjacent swaps generate every permutation

**Remember:** In a permutation listed as its values on 1 to n, an inversion is a pair of positions where the larger value comes first.

*Makes the theorem clean to state or prove.* MSC 20B30 (Symmetric groups), 05A05. arXiv math.GR. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Write a permutation as the list of its values on 1 through n. An inversion is a pair of positions where the larger value comes first.

**Problem.** Every permutation of {1, …, n} is a product of swaps of neighboring positions. The fewest such swaps needed equals its number of inversions.

**How the definition helps.** A neighboring swap changes the order of only that one pair, so it moves the inversion count by exactly one (our own). An unsorted list has a neighboring pair out of order, and swapping it lowers the count by one (our own). So the inversion count is the number of swaps needed, since each swap removes at most one inversion (our own).

**Paper or page:** [Transpositions of Adjacent Elements generate Symmetric Group](https://proofwiki.org/wiki/Transpositions_of_Adjacent_Elements_generate_Symmetric_Group). It says: “for 1 ≤ k &lt; n are a set of generators for Sₙ.”

**Sources:** none listed.

### Left translations give Cayley’s embedding

**Remember:** The left translation by a group element g is the group permutation sending each x to gx.

*True by definition.* MSC 20B35 (Subgroups of symmetric groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The left translation by a group element g is the permutation x ↦ gx of the group.

**Problem.** Every group is isomorphic to a subgroup of the permutations of its underlying set.

**How the definition helps.** Translating by h and then by g is translating by gh, so the map from g to its left translation respects products (our own). The map is injective, because the translation by g sends the identity to g (our own). Each translation has the translation by g⁻¹ as inverse, so it is a permutation, and the image is a subgroup isomorphic to the group (our own).

**nLab:** [Cayley's theorem](https://ncatlab.org/nlab/show/Cayley%27s+theorem). It says: “namely as the group of permutations of elements of G by left-multiplication with G on itself”

**Sources:** none listed.

### Defining Sylow subgroups as maximal p-subgroups makes every p-subgroup lie in one

**Remember:** For prime p, a p-subgroup has only elements of p-power order, and a Sylow p-subgroup is a maximal p-subgroup.

*True by definition.* MSC 20D20 (Sylow subgroups, Sylow properties, π-groups, π-structure). arXiv math.GR. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a prime p, a p-subgroup is a subgroup whose elements all have order a power of p. A Sylow p-subgroup of G is a maximal p-subgroup, one that lies in no larger p-subgroup.

**Problem.** In a finite group, every p-subgroup lies in some Sylow p-subgroup. Sylow's theorems add that all Sylow p-subgroups are conjugate and have order pⁿ, the largest power of p that divides the order of G.

**How the definition helps.** In a finite group, enlarge a p-subgroup step by step; its order grows each time, so the process stops at a maximal one (our own). Sylow's theorems then show that all maximal p-subgroups are conjugate and have order pⁿ.

**Wikipedia:** [Sylow theorems](https://en.wikipedia.org/wiki/Sylow_theorems). It says: “A Sylow p-subgroup of a group G is a maximal p-subgroup—that is, a p-subgroup of G not contained in any strictly larger p-subgroup.”

**Sources:**

- [L. Sylow, Théorèmes sur les groupes de substitutions, Mathematische Annalen 5 (1872) 584–594](https://doi.org/10.1007/BF01442913)

### Conjugates generate the normal closure

**Remember:** The normal closure of a subset S of G is the subgroup generated by all conjugates gsg⁻¹ of elements s ∈ S.

*True by definition.* MSC 20E07 (Subgroup theorems; subgroup growth). arXiv math.GR. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The normal closure of a subset S of a group G is the subgroup generated by all conjugates gsg⁻¹ of elements s ∈ S.

**Problem.** The normal closure of S is the smallest normal subgroup of G that contains S.

**How the definition helps.** Conjugation by g sends each generator to another generator and preserves products, so the subgroup is normal (our own). Any normal subgroup containing S contains every conjugate, so it contains this subgroup (our own).

**nLab:** [normal closure](https://ncatlab.org/nlab/show/normal+closure). It says: “The normal closure is clearly a normal subgroup of G.”

**Sources:** none listed.

### Normal subgroups are exactly the kernels, so quotient groups exist

**Remember:** A subgroup N of G is normal when conjugation by every g ∈ G maps N onto itself, so gNg⁻¹ = N.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 20E07 (Subgroup theorems; subgroup growth). arXiv math.GR. Level 1: early undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A subgroup N of G is normal if conjugation by every g ∈ G maps N onto itself, gNg⁻¹ = N.

**Problem.** For a subgroup N of G, the rule (g₁N)(g₂N) = g₁g₂N makes the cosets G/N a group exactly when N is normal. So the normal subgroups are exactly the kernels of homomorphisms, and they correspond to the congruences on G, the equivalence relations compatible with multiplication.

**How the definition helps.** Replacing g₁ by g₁n changes g₁g₂N to g₁g₂(g₂⁻¹ng₂)N, so the rule is well defined exactly when conjugation preserves N (our own). Then the group laws pass to the cosets, and N is the kernel of the quotient map (our own). Every kernel is normal, and each congruence is fixed by its class of the identity, the kernel of its quotient map (our own).

**nLab:** [normal subgroup](https://ncatlab.org/nlab/show/normal+subgroup). It says: “Thus normal subgroups may also be defined as kernels f⁻¹(e) of group homomorphisms G → H (e ∈ H is the identity), and this is largely the point of normal subgroups: they are equivalent to congruence relations in the category of groups.”

**Sources:** none listed.

### Normalizers are largest groups preserving subgroups

**Remember:** The normalizer of a subgroup H in G consists of all g ∈ G with gHg⁻¹ = H, preserving H as a set.

*True by definition.* MSC 20E07 (Subgroup theorems; subgroup growth). arXiv math.GR. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The normalizer of a subgroup H in G consists of the elements g with gHg⁻¹ = H. This asks g to preserve H as a set, not to fix each element.

**Problem.** The normalizer of H is the largest subgroup of G in which H is normal.

**How the definition helps.** The elements g with gHg⁻¹ = H form a subgroup containing H, and H is normal in it by definition (our own). Any subgroup in which H is normal consists of such elements, so it lies inside the normalizer (our own).

**nLab:** [normalizer](https://ncatlab.org/nlab/show/normalizer). It says: “If the subset S is in fact a subgroup of G, then it is a normal subgroup of the normalizer Nɢ(S)”

**Paper or page:** [Normalizer of Subgroup is Largest Subgroup containing that Subgroup as Normal Subgroup](https://proofwiki.org/wiki/Normalizer_of_Subgroup_is_Largest_Subgroup_containing_that_Subgroup_as_Normal_Subgroup). It says: “Then Nɢ(H), the normalizer of H in G, is the largest subgroup of G containing H as a normal subgroup.”

**Sources:** none listed.

### Subgroups of cyclic groups stay cyclic

**Remember:** A cyclic group is the image of ℤ under a group homomorphism n ↦ gⁿ for some generator g.

*True by definition.* MSC 20E07 (Subgroup theorems; subgroup growth). arXiv math.GR. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A cyclic group is the image of the integers under a group homomorphism n ↦ gⁿ, for a generator g.

**Problem.** Every subgroup of a cyclic group is cyclic.

**How the definition helps.** The preimage of a subgroup H is a subgroup of ℤ, and its image is H again (our own). By division with remainder, every subgroup of ℤ is mℤ for some m ≥ 0 (our own). So H is generated by the image of m (our own).

**Paper or page:** [Subgroup of Cyclic Group is Cyclic](https://proofwiki.org/wiki/Subgroup_of_Cyclic_Group_is_Cyclic). It says: “Then H is cyclic.”

**Sources:** none listed.

### The trivial group is not simple, so composition factors are unique

**Remember:** A group is simple when it has exactly two normal subgroups: the trivial subgroup and itself.

*Rules out counterexamples.* MSC 20E32 (Simple groups), 20D30, 20D05. arXiv math.GR. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A group G is simple if it has exactly two normal subgroups, the trivial subgroup and G itself, so the trivial group is not simple.

**Problem.** Any two composition series of a finite group have the same length and the same simple factors, up to order (the Jordan–Hölder theorem). A composition series is a chain of subgroups, each normal in the next, whose successive quotients are simple.

**How the definition helps.** Since the trivial group is not simple, no step of a composition series can repeat a subgroup. Trivial factors would let a series be padded with repeated terms, so lengths would not be unique (our own). With padding excluded, the Jordan–Hölder induction proves that the lengths and the factors agree (our own).

**nLab:** [simple group](https://ncatlab.org/nlab/show/simple+group), [too simple to be simple](https://ncatlab.org/nlab/show/too+simple+to+be+simple), [Jordan-Hölder theorem](https://ncatlab.org/nlab/show/Jordan-H%C3%B6lder+theorem). It says: “Note that the trivial group does not itself count as simple, on the grounds that it has only \*one\* quotient group (or only one normal subgroup).”

**Sources:**

- [David Speyer, The Jordan–Hölder theorem, course notes for Math 594, University of Michigan (2013)](https://web.archive.org/web/20210926062254/http://www.math.lsa.umich.edu/~speyer/594_2013/JordanHolder.pdf)

### Characteristic subgroups pass normality down, which normal subgroups cannot

**Remember:** A subgroup H of G is characteristic when every automorphism of G maps H onto itself, whereas normality checks only conjugations.

*Rules out counterexamples.* MSC 20F28 (Automorphism groups of groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A subgroup H of G is characteristic if every automorphism of G maps H onto itself. Normality asks this only for the conjugations by elements of G.

**Problem.** If H is characteristic in K and K is normal in G, then H is normal in G. Also, a characteristic subgroup of a characteristic subgroup is characteristic.

**How the definition helps.** Conjugation by g ∈ G maps normal K onto itself, so it restricts to an automorphism of K and maps characteristic H onto itself (our own). The same restriction works for every automorphism of G when K is characteristic (our own). In the dihedral group of order eight, a reflection subgroup is normal in a normal Klein four-subgroup but not in the whole group (our own).

**Wikipedia:** [Characteristic subgroup](https://en.wikipedia.org/wiki/Characteristic_subgroup). It says: “Moreover, while normality is not transitive, it is true that every characteristic subgroup of a normal subgroup is normal.”

**Sources:** none listed.

### Discreteness gives every frieze group a shortest positive shift

**Remember:** A frieze group is a discrete plane symmetry group, with isolated identity, whose translations span one line.

*Rules out counterexamples.* MSC 20H15 (Other geometric groups, including crystallographic groups). arXiv math.GR, math.MG. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A frieze group is a discrete group of plane symmetries whose translation vectors span one line, with one direction along it called positive. Discrete means that the identity is isolated, so the nonzero translations cannot be arbitrarily short.

**Problem.** Every translation in a frieze group is an integer multiple of its shortest positive shift.

**How the definition helps.** The translations form a group, and discreteness gives it a shortest positive translation t (our own). Division with remainder writes any translation as a multiple of t plus a shorter remainder, which must be zero (our own). Without discreteness, the group of all translations along the line has no shortest one (our own).

**Wikipedia:** [Frieze group](https://en.wikipedia.org/wiki/Frieze_group). It says: “The inclusion of the discrete condition is to exclude the group containing all translations”

**Sources:** none listed.

### Inverting rotations reveals the center of a dihedral group

**Remember:** The dihedral group of a regular n-gon is generated by a one-step rotation r and reflection s satisfying srs = r⁻¹.

*True by definition.* MSC 20H15 (Other geometric groups, including crystallographic groups). arXiv math.GR, math.MG. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The dihedral group of a regular n-gon is generated by a one-step rotation r and a reflection s. They satisfy srs = r⁻¹, so conjugating a rotation by a reflection reverses it.

**Problem.** For a polygon with n ≥ 3 sides, the center contains only the identity when n is odd. When n is even, it contains exactly the identity and the half-turn.

**How the definition helps.** A rotation rᵏ commutes with s exactly when rᵏ = r⁻ᵏ (our own). That holds only for the identity and, when n is even, the half-turn (our own). A reflection srᵏ commutes with r only if r = r⁻¹, which fails for n ≥ 3 (our own).

**Paper or page:** [Center of Dihedral Group](https://proofwiki.org/wiki/Center_of_Dihedral_Group). It says: “Dₙ = ⟨α, β: αⁿ = β² = e, βαβ = α⁻¹⟩”

**Sources:** none listed.

### The linear part makes translations the kernel of Euclidean motions

**Remember:** A Euclidean isometry acts as x ↦ Ax + b for a dot-product-preserving orthogonal matrix A, with linear part A.

*True by definition.* MSC 20H15 (Other geometric groups, including crystallographic groups). arXiv math.GR, math.MG. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A Euclidean isometry has the form x ↦ Ax + b, with A an orthogonal matrix, one that preserves dot products. Its linear part is the matrix A, which forgets the shift b.

**Problem.** Taking linear parts gives every orthogonal matrix and respects composition. Its kernel, the set of motions sent to the identity matrix, consists exactly of translations.

**How the definition helps.** Composing x ↦ Ax + b with x ↦ Cx + d gives x ↦ CAx + Cb + d, so linear parts multiply (our own). The linear part is the identity exactly for a translation x ↦ x + b, and each orthogonal A is the linear part of x ↦ Ax (our own). The real work is the theorem that every distance-preserving map has the form x ↦ Ax + b (our own).

**Wikipedia:** [Euclidean group](https://en.wikipedia.org/wiki/Euclidean_group). It says: “the linear part of the isometry”

**Sources:** none listed.

### Finite cyclic groups have one model per order

**Remember:** A cyclic group is the image of additive ℤ under n ↦ gⁿ for a generator g, and so a quotient of ℤ.

*True by definition.* MSC 20K01 (Finite abelian groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** A cyclic group is the image of the additive integers ℤ under n ↦ gⁿ, for a generator g, and hence a quotient of ℤ.

**Problem.** Any finite cyclic group of order n is isomorphic to the integers modulo n.

**How the definition helps.** The kernel of n ↦ gⁿ is a subgroup of ℤ, so it is mℤ, with m the first positive power that gives the identity (our own). In a group of order n, the powers g⁰, …, gⁿ⁻¹ are distinct and fill the group, so m = n (our own). The first isomorphism theorem then gives ℤ/nℤ (our own).

**Paper or page:** [Cyclic Groups of Same Order are Isomorphic](https://proofwiki.org/wiki/Cyclic_Groups_of_Same_Order_are_Isomorphic). It says: “Two cyclic groups of the same order are isomorphic to each other.”

**Sources:** none listed.

### Residues that are units generate the finite cyclic group

**Remember:** A residue k generates ℤ/nℤ when adding and subtracting copies of k reaches every residue.

*True by definition.* MSC 20K01 (Finite abelian groups), 20A05. arXiv math.GR. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A residue k generates ℤ/nℤ if adding and subtracting copies of k reaches every residue.

**Problem.** The residue of k generates ℤ/nℤ exactly when the greatest common divisor of k and n is 1. Thus the group has φ(n) generators, the number of residues coprime to n.

**How the definition helps.** It is enough to reach 1, since copies of 1 reach every residue (our own). Reaching 1 means ak + bn = 1 for some integers a and b (our own). By Bézout's identity, such a and b exist exactly when k and n have greatest common divisor 1 (our own). So the generators are the φ(n) residues coprime to n (our own).

**Paper or page:** [Finite Cyclic Group has Euler Phi Generators](https://proofwiki.org/wiki/Finite_Cyclic_Group_has_Euler_Phi_Generators). It says: “Then Cₙ has φ(n) generators, where φ(n) denotes the Euler φ function.”

**Sources:** none listed.

### Coprime orders make cyclic products cyclic

**Remember:** The direct product H × K of two groups is the set of pairs (h, k) multiplied coordinate by coordinate.

*Rules out counterexamples.* MSC 20K25 (Direct sums, direct products, etc. for abelian groups). arXiv math.GR. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The direct product H × K of two groups is the set of pairs (h,k), multiplied coordinate by coordinate.

**Problem.** The direct product of two finite cyclic groups is cyclic exactly when their orders are coprime.

**How the definition helps.** Powers are taken coordinate by coordinate, so the order of (h,k) is the least common multiple of the orders of h and k (our own). For cyclic factors of orders m and n, the largest order of a pair is therefore lcm(m,n), reached by a pair of generators (our own). The product has mn elements, and lcm(m,n) = mn exactly when m and n are coprime (our own). For example, C₂ × C₂ has no element of order four.

**Paper or page:** [Group Direct Product of Cyclic Groups/Examples/C2 x C2](https://proofwiki.org/wiki/Group_Direct_Product_of_Cyclic_Groups/Examples/C2_x_C2), [Group Direct Product of Cyclic Groups](https://proofwiki.org/wiki/Group_Direct_Product_of_Cyclic_Groups). It says: “The group direct product C₂ × C₂ is not a cyclic group.”

**Sources:** none listed.

### Setting a⁰ equal to the identity gives index laws for all integers

**Remember:** Monoid powers set a⁰ = e and aⁿ⁺¹ = aⁿ ∘ a for n ≥ 0, with a⁻ⁿ = (a⁻¹)ⁿ for invertible a and n &gt; 0.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 20M10 (General structure theory for semigroups), 20M17. arXiv math.RA. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For a monoid element a, put a⁰ = e, the empty product, and aⁿ⁺¹ = aⁿ ∘ a for each integer n ≥ 0. If a is invertible, put a⁻ⁿ = (a⁻¹)ⁿ for each positive integer n.

**Problem.** For an invertible element a of a monoid and all integers m and n, a to the power nm equals (aᵐ)ⁿ and (aⁿ)ᵐ.

**How the definition helps.** With these choices, k ↦ aᵏ is a homomorphism from ℤ to the invertible elements (our own). Both k ↦ (aᵐ)ᵏ and k ↦ aᵐᵏ are then homomorphisms from ℤ that agree at 1, so they agree everywhere (our own).

**Paper or page:** [Index Laws for Monoids/Product of Indices](https://proofwiki.org/wiki/Index_Laws_for_Monoids/Product_of_Indices). It says: “Then: ∀ m, n ∈ ℤ: aⁿᵐ = (aᵐ)ⁿ = (aⁿ)ᵐ”

**Sources:**

- [ProofWiki, Index Laws for Monoids/Product of Indices](https://proofwiki.org/wiki/Index_Laws_for_Monoids/Product_of_Indices)

### Commutators give a quotient through which all abelian images factor

**Remember:** The abelianization of a group G is its quotient by the subgroup generated by all commutators x⁻¹y⁻¹xy.

*True by definition.* MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The abelianization of G is its quotient by the subgroup generated by all commutators x⁻¹y⁻¹xy. A commutator is trivial exactly when x and y commute.

**Problem.** The abelianization is abelian. Every homomorphism from G to an abelian group factors uniquely through it.

**How the definition helps.** In the quotient every commutator is trivial, so every pair of elements commutes (our own). A homomorphism to an abelian group kills every commutator, so it kills the commutator subgroup and factors uniquely through the quotient (our own). The commutator subgroup is normal because conjugation sends commutators to commutators (our own).

**nLab:** [abelianization](https://ncatlab.org/nlab/show/abelianization). It says: “The abelianization is an abelian group. Indeed, it is the universal abelian group induced by G, in the following sense:”

**Sources:** none listed.

### Defining quotients by their maps out makes the third isomorphism theorem automatic

**Remember:** The quotient G/N is a group with a homomorphism from G killing N through which every such homomorphism factors uniquely.

*True by definition. Confidence: medium.* MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** Define G/N by its maps out: it is a group with a homomorphism from G that kills N. Every homomorphism from G that kills N factors through it in exactly one way.

**Problem.** Let N and H be normal subgroups of G, with N inside H. Then H/N is normal in G/N, and (G/N)/(H/N) is isomorphic to G/H.

**How the definition helps.** Homomorphisms out of (G/N)/(H/N) correspond to homomorphisms out of G that kill N and H, that is, that kill H (our own). That is the universal property of G/H, so the two groups are isomorphic (our own). H/N is normal because it is the kernel of the induced map G/N → G/H (our own).

**Paper or page:** [Third Isomorphism Theorem/Groups](https://proofwiki.org/wiki/Third_Isomorphism_Theorem/Groups). It says: “(G / N) / (H / N) ≅ G / H”

**Sources:** none listed.

### Order as a kernel generator makes image orders divide original orders

**Remember:** The order of a is the positive generator of the kernel of n ↦ aⁿ in ℤ, or infinite if that kernel is {0}.

*True by definition. Confidence: medium.* MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The exponents n with aⁿ = e form a subgroup of ℤ, the kernel of n ↦ aⁿ. The order of a is the positive generator of this kernel, and a has infinite order if the kernel is {0}.

**Problem.** If f is a group homomorphism and a has finite order, then the order of f(a) divides the order of a.

**How the definition helps.** Every exponent that kills a also kills f(a), so the kernel for f(a) contains the kernel for a (our own). If dℤ contains mℤ, then d divides m (our own).

**Wikipedia:** [Order (group theory)](https://en.wikipedia.org/wiki/Order_%28group_theory%29). It says: “Group homomorphisms tend to reduce the orders of elements: if f: G → H is a homomorphism, and a is an element of G of finite order, then ord(f(a)) divides ord(a).”

**Sources:** none listed.

### Powers defined by a group homomorphism obey the exponent law

**Remember:** Integer powers bⁿ in a group G are defined as h(n) for the unique homomorphism h: ℤ → G sending 1 to b.

*True by definition. Confidence: medium.* MSC 20A05 (Axiomatics and elementary properties of groups), 97H20. arXiv math.GR, math.HO. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** For b in a group G, let h:ℤ → G be the unique homomorphism with h(1) = b. Define bⁿ = h(n) for each integer n.

**Problem.** For all integers m and n, bᵐ⁺ⁿ = bᵐbⁿ.

**How the definition helps.** The homomorphism rule gives h(m+n) = h(m)h(n), exactly the exponent law (our own). Existence and uniqueness of h follow because ℤ is freely generated by 1 (our own).

**Wikipedia:** [Exponentiation](https://en.wikipedia.org/wiki/Exponentiation). It says: “This definition of exponentiation with negative exponents is the only one that allows extending the identity bᵐ⁺ⁿ = bᵐ · bⁿ to negative exponents (consider the case m = −n).”

**Sources:** none listed.

### The kernel definition makes preimages of normal subgroups normal

**Remember:** A subgroup N of G is normal when some homomorphism out of G has kernel N, the elements sent to the identity.

*True by definition. Confidence: medium.* MSC 20A05 (Axiomatics and elementary properties of groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Call a subgroup N of G normal if it is the kernel of some group homomorphism out of G. The kernel is the set of elements sent to the identity.

**Problem.** Let φ from G₁ to G₂ be any group homomorphism and H a normal subgroup of G₂. The preimage of H is normal in G₁.

**How the definition helps.** Write H as the kernel of a homomorphism q out of G₂. Then φ⁻¹(H) is the kernel of q ∘ φ, so it is normal (our own).

**Paper or page:** [Preimage of Normal Subgroup under Epimorphism is Normal Subgroup](https://proofwiki.org/wiki/Preimage_of_Normal_Subgroup_under_Epimorphism_is_Normal_Subgroup). It says: “φ⁻¹\[H\] is a normal subgroup of (G₁, ∘)”

**Sources:** none listed.

### The smallest prime index forces a subgroup to be normal

**Remember:** The coset action of G on an index-p subgroup H maps G to permutations of the p left cosets by left multiplication.

*True by definition.* MSC 20B05 (General theory for finite permutation groups), 20A05. arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a subgroup H of index p in G, left multiplication permutes the p left cosets of H. The coset action is the resulting homomorphism from G to the group of permutations of these cosets.

**Problem.** If the index of a subgroup H of a finite group G is the smallest prime p dividing \|G\|, then H is normal.

**How the definition helps.** The image of the coset action has order dividing both \|G\| and p!. Since p is the smallest prime factor of \|G\|, their greatest common divisor is p (our own). The action is transitive, so the image has order p and the kernel has index p (our own). The kernel lies inside H, the stabilizer of the coset H, so it equals H, and a kernel is normal (our own).

**Wikipedia:** [Index of a subgroup](https://en.wikipedia.org/wiki/Index_of_a_subgroup). It says: “a subgroup of index p where p is the smallest prime factor of the order of G (if G is finite) is necessarily normal”

**Sources:** none listed.

### Primitive actions are exactly the actions on cosets of maximal subgroups

**Remember:** A transitive action on at least two points is primitive if its only invariant partitions are singletons and the whole set.

*True by definition.* MSC 20B15 (Primitive groups), 20E28. arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A transitive action on a set with at least two points is primitive if its only invariant partitions are the singletons and the whole set.

**Problem.** For H properly contained in G, the action on G/H is primitive exactly when H is maximal. Isomorphism classes of primitive G-sets thus correspond to conjugacy classes of maximal subgroups.

**How the definition helps.** In G/H, the block through the point H of an invariant partition is K/H for a subgroup K between H and G (our own). Every such K gives an invariant partition, so nontrivial blocks exist exactly when H is not maximal (our own). Changing the base point conjugates H, which gives the correspondence with conjugacy classes (our own).

**Wikipedia:** [Primitive permutation group](https://en.wikipedia.org/wiki/Primitive_permutation_group). It says: “A group action is primitive if it is isomorphic to G/H for a maximal subgroup H of G, and imprimitive otherwise”

**Sources:** none listed.

### Cycle lengths classify conjugacy in the full symmetric group

**Remember:** The cycle type of a permutation is the multiset of its cycle lengths, including fixed points as length-one cycles.

*Rules out counterexamples.* MSC 20B30 (Symmetric groups), 20B05. arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The cycle type of a permutation is the multiset of its cycle lengths, counting fixed points as cycles of length one.

**Problem.** Two permutations of the same finite set are conjugate in its full symmetric group exactly when they have the same cycle type.

**How the definition helps.** Conjugating by π relabels points: it sends each cycle (a₁ … aₖ) to (π(a₁) … π(aₖ)), so it keeps the cycle type (our own). Given equal cycle types, pair cycles of equal length and let π send each point to its partner in cycle order (our own). In A₃, which allows fewer relabelings, (123) and (132) have the same type but are not conjugate.

**Wikipedia:** [Alternating group](https://en.wikipedia.org/wiki/Alternating_group). It says: “The two permutations (123) and (132) are not conjugates in A₃, although they have the same cycle shape”

**Paper or page:** [Conjugate of Cycle](https://proofwiki.org/wiki/Conjugate_of_Cycle). It says: “Then the conjugate πσπ⁻¹ is a cycle of length k.”

**Sources:** none listed.

### Pairing swaps shows why three-point cycles generate even permutations

**Remember:** An even permutation is a product of an even number of swaps, grouped into pairs of swaps.

*True by definition.* MSC 20B30 (Symmetric groups), 20B05. arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An even permutation is a product of an even number of swaps, that is, a product of pairs of swaps (our own).

**Problem.** For n ≥ 3, the alternating group Aₙ of even permutations is generated by its cycles of length three.

**How the definition helps.** Each pair of swaps is a product of three-cycles: equal swaps cancel, (ab)(ac) = (acb), and (ab)(cd) = (ab)(bc)·(bc)(cd) (our own). Conversely, every three-cycle is a pair of swaps, so it is even (our own).

**Paper or page:** [Alternating Group is Generated by 3-Cycles](https://proofwiki.org/wiki/Alternating_Group_is_Generated_by_3-Cycles). It says: “Then Aₙ can be generated by the set of 3-cycles:”

**Sources:** none listed.

### The sign kernel makes the alternating group normal with index two

**Remember:** For n ≥ 2, the sign in Sₙ is the permutation matrix determinant ±1, and the alternating group Aₙ is its kernel.

*True by definition.* MSC 20B30 (Symmetric groups), 20B35. arXiv math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For n ≥ 2, the sign of a permutation in Sₙ is the determinant of its permutation matrix, which is +1 or −1. The alternating group Aₙ is the kernel of this sign map.

**Problem.** For n ≥ 2, the alternating group Aₙ is normal in Sₙ with index two, so it has n!/2 elements.

**How the definition helps.** Determinants multiply, so the sign is a homomorphism and its kernel Aₙ is normal (our own). A transposition has sign −1, so the sign map is onto {+1, −1} and Aₙ has index two (our own).

**Wikipedia:** [Parity of a permutation](https://en.wikipedia.org/wiki/Parity_of_a_permutation), [Alternating group](https://en.wikipedia.org/wiki/Alternating_group). It says: “It is the kernel of the signature group homomorphism sgn : Sₙ → {1, −1} explained under symmetric group.”

**Sources:** none listed.

### An invariant basis orbit identifies the regular representation

**Remember:** The left regular representation of a finite group has basis e<sub>g</sub> indexed by group elements g, with h sending e<sub>g</sub> to e<sub>hg</sub>.

*True by definition.* MSC 20C05 (Group rings of finite groups and their modules (group-theoretic aspects)). arXiv math.RT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The left regular representation of a finite group has a basis e<sub>g</sub> indexed by the group elements g. Each group element h sends e<sub>g</sub> to e<sub>hg</sub>.

**Problem.** A representation of a finite group is isomorphic to its left regular representation exactly when the group translates of one vector form a group-indexed basis.

**How the definition helps.** Suppose the translates gv of one vector form a basis. Sending e<sub>g</sub> to gv is then a linear bijection that respects the action, since h(gv) = (hg)v (our own). Conversely, the translates of the basis vector of the identity element are the basis e<sub>g</sub>.

**Wikipedia:** [Representation theory of finite groups](https://en.wikipedia.org/wiki/Representation_theory_of_finite_groups). It says: “is isomorphic to the left-regular representation if and only if there exists”

**Sources:** none listed.

### An invertible group order makes Maschke averaging work

**Remember:** A finite group's order \|G\| is invertible in a field k when \|G\|·1 ≠ 0 in k, letting you divide by \|G\| to average.

*Rules out counterexamples.* MSC 20C05 (Group rings of finite groups and their modules (group-theoretic aspects)). arXiv math.RT. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The order \|G\| of a finite group is invertible in a field k when \|G\|·1, the sum of \|G\| copies of 1, is nonzero in k. Then one can divide by \|G\| to take averages.

**Problem.** If the group order is invertible in the field, every invariant subspace of a finite-dimensional representation has an invariant complement.

**How the definition helps.** Dividing by \|G\| lets us average the group conjugates of a linear projection onto the invariant subspace (our own). The average is still such a projection and commutes with the group, so its kernel is an invariant complement (our own). Over the field with two elements, swapping two basis vectors fixes only the line of their sum, which has no invariant complement.

**nLab:** [Maschke's theorem](https://ncatlab.org/nlab/show/Maschke%27s+theorem). It says: “If \|G\| · 1ₖ is invertible in k, then an exact sequence of k\[G\]-modules splits iff it splits after applying the forgetful functor”

**Sources:** none listed.

### Coset blocks give the induced character formula

**Remember:** Inducing from H to G places an H-space copy at each left coset tH, with g moving tH to gtH = sH via s⁻¹gt ∈ H.

*True by definition.* MSC 20C05 (Group rings of finite groups and their modules (group-theoretic aspects)). arXiv math.RT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Induce from a subgroup H of G by placing one copy of the H-space at each left coset tH, for chosen representatives t. An element g carries the copy at tH to the copy at gtH = sH, acting there by s⁻¹gt ∈ H.

**Problem.** If χ is the subgroup character, the induced character at g sums χ(t⁻¹gt) over representatives t of the left cosets fixed by g.

**How the definition helps.** The trace of g sees only the diagonal blocks, which belong to the cosets that g fixes (our own). If gtH = tH, the block acts by t⁻¹gt ∈ H, so it contributes χ(t⁻¹gt) (our own). This block model agrees with tensor-product induction, since the representatives form a basis of the group algebra over the subgroup algebra.

**Wikipedia:** [Induced representation](https://en.wikipedia.org/wiki/Induced_representation). It says: “where the sum is taken over a system of representatives of the left cosets”

**Sources:** none listed.

### Defining induction as a tensor product makes Frobenius reciprocity automatic

**Remember:** The induced representation Ind V from H to G over 𝕂 is 𝕂\[G\] ⊗ V over 𝕂\[H\], with G acting by left multiplication on 𝕂\[G\].

*True by definition.* MSC 20C05 (Group rings of finite groups and their modules (group-theoretic aspects)), 16D20. arXiv math.RT, math.GR. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** Let V be a representation of a subgroup H of G over a field 𝕂. The induced representation Ind V is 𝕂\[G\] ⊗ V over 𝕂\[H\], with G multiplying the first factor on the left.

**Problem.** Maps of G-representations from Ind V to W correspond naturally to maps of H-representations from V to the restriction Res W. For finite groups over ℂ, the inner product over G of Ind χ and ψ equals the inner product over H of χ and Res ψ.

**How the definition helps.** Frobenius reciprocity is then the tensor–hom rule: a G-map out of 𝕂\[G\] ⊗ V is fixed by its values on 1 ⊗ V (our own). Conversely, any H-map f extends by g ⊗ v ↦ g f(v) (our own). For finite groups over ℂ, the dimensions of these map spaces are the character inner products (our own).

**nLab:** [induced representation](https://ncatlab.org/nlab/show/induced+representation), [Frobenius reciprocity](https://ncatlab.org/nlab/show/Frobenius+reciprocity). It says: “is the statement that the induction functor for representations of groups (or in some other algebraic categories) is left adjoint to the restriction functor.”

**Sources:**

- [George Mackey, Induced representations of locally compact groups I, Annals of Math. 55 (1952) 101–139](https://doi.org/10.2307/1969423)

### Group algebra modules extend group actions uniquely

**Remember:** The group algebra k\[G\] over a field k is the vector space with basis G whose multiplication extends the group law linearly.

*True by definition.* MSC 20C05 (Group rings of finite groups and their modules (group-theoretic aspects)). arXiv math.RT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The group algebra k\[G\] over a field k is the vector space with the group elements as a basis. Its multiplication is the group law, extended linearly.

**Problem.** Every linear group action extends uniquely to a unital module over the group algebra. Every such module restricts to a linear group action.

**How the definition helps.** A linear map is fixed by its values on a basis, so a group action has exactly one linear extension to k\[G\] (our own). Expanding on basis elements checks the module rules (our own). Conversely, a unital module gives a group action, because g⁻¹ acts as the inverse of g (our own).

**Wikipedia:** [Group ring](https://en.wikipedia.org/wiki/Group_ring). It says: “As a ring, its addition law is that of the free module and its multiplication extends "by linearity" the given group law on the basis.”

**Sources:** none listed.

### Inducing the trivial action gives the action on cosets

**Remember:** Induction from H to G takes k\[G\] ⊗ V modulo gh ⊗ v = g ⊗ hv, with G multiplying the first factor.

*True by definition.* MSC 20C05 (Group rings of finite groups and their modules (group-theoretic aspects)). arXiv math.RT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Induction from H to G takes k\[G\] ⊗ V modulo the relations gh ⊗ v = g ⊗ hv, with G multiplying the first factor.

**Problem.** Inducing the trivial representation from a subgroup gives the permutation representation on its left cosets.

**How the definition helps.** For the trivial module k, the relation reads gh ⊗ 1 = g ⊗ 1, so g ⊗ 1 depends only on the coset gH. The vectors g ⊗ 1, one for each coset gH, form a basis of the induced module (our own). Left multiplication by g′ sends g ⊗ 1 to g′g ⊗ 1, which is the permutation action on cosets (our own).

**nLab:** [induced representation of the trivial representation](https://ncatlab.org/nlab/show/induced+representation+of+the+trivial+representation). It says: “is the permutation representation k\[G/H\] of the coset G-set G/H”

**Sources:** none listed.

### Representations as group algebra modules turn Maschke into Wedderburn structure

**Remember:** The complex group algebra ℂ\[G\] has basis G with the group law extended bilinearly, and its modules are G-representations.

*Makes the theorem clean to state or prove.* MSC 20C05 (Group rings of finite groups and their modules (group-theoretic aspects)), 16S34. arXiv math.RT, math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The complex group algebra ℂ\[G\] of a finite group G has basis G, with the group law extended bilinearly. A complex representation of G is the same as a module over ℂ\[G\].

**Problem.** For finite G, ℂ\[G\] is a product of matrix algebras of size dim V, one for each irreducible type V, so the numbers (dim V)² sum to \|G\|. The number of irreducible types equals the number of conjugacy classes.

**How the definition helps.** Maschke's theorem makes ℂ\[G\] semisimple, so the Wedderburn–Artin theorem splits it into matrix algebras, one for each simple module. Counting dimensions gives the sum of squares (our own). The center has one dimension per factor and has the class sums as a basis, one per conjugacy class (our own).

**Wikipedia:** [Maschke's theorem](https://en.wikipedia.org/wiki/Maschke%27s_theorem), [Group ring](https://en.wikipedia.org/wiki/Group_ring). It says: “The importance of this result stems from the well developed theory of semisimple rings, in particular, their classification as given by the Wedderburn–Artin theorem.”

**Sources:**

- [Maschke, H. (1898). Ueber den arithmetischen Charakter der Coefficienten der Substitutionen endlicher linearer Substitutionsgruppen. Mathematische Annalen 50, 492–498.](https://doi.org/10.1007/BF01444297)

### Twisting the coset copies explains induction after restriction

**Remember:** Induction from H to G uses symbols \[g, v\] linear in v with \[gh, v\] = \[g, hv\] for h ∈ H, and G multiplying g on the left.

*True by definition.* MSC 20C05 (Group rings of finite groups and their modules (group-theoretic aspects)). arXiv math.RT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Induction from a subgroup H of a finite group G uses symbols \[g, v\], linear in v, with \[gh, v\] = \[g, hv\] for h in H. The group G multiplies the first entry on the left.

**Problem.** Restricting a complex G-representation V to H and then inducing it gives ℂ\[G/H\] ⊗ V with the group acting on both factors. Here ℂ\[G/H\] is the permutation space of the left cosets.

**How the definition helps.** When V is a G-representation, \[g, v\] ↦ gH ⊗ gv needs no coset representatives, since \[gh, h⁻¹v\] has the same image (our own). The map respects left translation, and its inverse sends gH ⊗ w to \[g, g⁻¹w\] (our own).

**Paper or page:** [Foams, iterated wreath products, field extensions and Sylvester sums](https://arxiv.org/abs/2107.07845v2). It says: “Consequently, the composition of restriction and induction functors is isomorphic to the functor of tensor product with the induced representation Indᴳₕ(k).”

**Sources:**

- [Mee Seong Im and Mikhail Khovanov, Foams, iterated wreath products, field extensions and Sylvester sums, Lemma 4.1](https://arxiv.org/abs/2107.07845v2)

### A character detects its kernel at full degree

**Remember:** A character of a finite-dimensional complex G-representation maps g to its trace, the eigenvalue sum, with degree equal to the dimension.

*True by definition. Confidence: medium.* MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The character of a finite-dimensional complex representation of a finite group sends each element g to the trace of the action of g. This trace is the sum of the eigenvalues of the action. The degree of the character is the dimension of the representation.

**Problem.** In a finite-dimensional complex representation of a finite group, an element acts as the identity exactly when its character value equals the degree.

**How the definition helps.** The eigenvalues of the action of g are roots of unity, because g has finite order (our own). A root of unity has real part at most 1, so the trace equals the degree only when every eigenvalue is 1 (our own). The action of g satisfies xᵐ − 1 = 0, whose roots are distinct, so it is diagonalizable (our own). With all eigenvalues 1, it is the identity (our own).

**Wikipedia:** [Representation theory of finite groups](https://en.wikipedia.org/wiki/Representation_theory_of_finite_groups). It says: “Since the trace of the identity matrix is the number of rows”

**Sources:** none listed.

### Acting by the inverse transpose makes the dual character the complex conjugate

**Remember:** The dual representation acts on linear functionals by (gφ)(v) = φ(g⁻¹v), giving inverse-transpose matrices and reciprocal eigenvalues.

*True by definition.* MSC 20C15 (Ordinary representations and characters), 15A04. arXiv math.RT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let a group G act on a finite-dimensional space V by matrices ρ(g). The dual representation is the action on linear functionals given by (gφ)(v) = φ(g⁻¹v). In the dual basis its matrices are the inverse transposes of the ρ(g). An eigenvalue α of ρ(g) becomes 1/α.

**Problem.** For a complex representation of a finite group, the character of the dual representation is the complex conjugate of the character of the representation.

**How the definition helps.** The transpose alone reverses products, and the inverse reverses them again, so the inverse transpose is a homomorphism (our own). Each ρ(g) has finite order, so it is diagonalizable and its eigenvalues α are roots of unity (our own). The dual has eigenvalues 1/α, and 1/α is the conjugate of α on the unit circle (our own). Summing gives the conjugate trace. The same definition keeps the pairing φ(v) invariant, since (gφ)(gv) = φ(v) (our own).

**Wikipedia:** [Dual representation](https://en.wikipedia.org/wiki/Dual_representation). It says: “ρ\*(g) is the transpose of ρ(g⁻¹), that is, ρ\*(g) = ρ(g⁻¹)ᵀ for all g ∈ G.”

**Sources:** none listed.

### Algebraic closure removes nonscalar maps from Schur’s lemma

**Remember:** A field is algebraically closed when every nonconstant polynomial over it has a root in the field.

*Rules out counterexamples.* MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A field is algebraically closed if every nonconstant polynomial over it has a root in the field.

**Problem.** Over an algebraically closed field, every linear map commuting with a finite-dimensional irreducible group action is a scalar multiple of the identity.

**How the definition helps.** Over an algebraically closed field, the characteristic polynomial of a commuting map T has a root c, so c is an eigenvalue of T (our own). The kernel of T − c is then a nonzero invariant subspace (our own). Irreducibility makes this kernel the whole space, so T = c·id (our own). Over the real numbers, a rotation by a third of a turn acts irreducibly on the plane and commutes with itself without being scalar.

**nLab:** [Schur's lemma](https://ncatlab.org/nlab/show/Schur%27s+lemma). It says: “are multiples c · id of the identity operator.”

**Sources:** none listed.

### An invertible intertwining operator is a change of basis, so characters agree

**Remember:** A linear map S is an intertwining operator when Sρ(g) = π(g)S for all g; invertibility gives isomorphism, and characters are tr ρ(g).

*True by definition.* MSC 20C15 (Ordinary representations and characters), 15A04. arXiv math.RT, math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let ρ and π be representations of a group G on vector spaces V and W. An intertwining operator from ρ to π is a linear map S from V to W that respects the two actions: Sρ(g) = π(g)S for every g in G. The representations are isomorphic if some intertwining operator is invertible. The character of a finite-dimensional representation sends g to the trace of ρ(g).

**Problem.** Isomorphic finite-dimensional representations have the same character.

**How the definition helps.** If S is invertible, the defining equation reads π(g) = Sρ(g)S<sup>−1</sup> (our own). So π(g) and ρ(g) are the same linear map in two bases, and the trace does not change under a change of basis. The work is the identity tr(AB) = tr(BA). The converse is the harder theorem: over a field of characteristic 0, two representations of a finite group with the same character are isomorphic.

**Wikipedia:** [Character theory](https://en.wikipedia.org/wiki/Character_theory), [Equivariant map](https://en.wikipedia.org/wiki/Equivariant_map). It says: “Isomorphic representations have the same characters.”

**Sources:**

- [J.-P. Serre, Linear Representations of Finite Groups, Graduate Texts in Mathematics 42, Springer (1977)](https://doi.org/10.1007/978-1-4684-9458-7)

### Averaging rank-one maps gives matrix coefficient orthogonality

**Remember:** Matrix coefficients of unitary G-representations are matrix entries in an orthonormal basis, and maps A: U → V average to the mean of V(g)AU(g⁻¹).

*True by definition.* MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let U be a finite-dimensional unitary representation of a finite group G, with an orthonormal basis. A matrix coefficient of U is an entry of the matrix of U(g), as a function of g. The average of a linear map A from U to another such representation V is the mean over g of V(g) A U(g⁻¹).

**Problem.** Matrix coefficients of inequivalent irreducible unitary representations of G are orthogonal under the group-average inner product, and so are different coefficients of one representation. Each coefficient of an irreducible representation of dimension d has squared norm 1/d.

**How the definition helps.** For A with a single entry 1, each entry of the average of A is an inner product of two matrix coefficients (our own). The average commutes with the actions, so Schur's lemma makes it zero between inequivalent irreducibles and a scalar within one irreducible (our own). Averaging keeps the trace, so the scalar is trace(A)/d: 1/d for a diagonal single-entry matrix and 0 otherwise (our own).

**Wikipedia:** [Schur orthogonality relations](https://en.wikipedia.org/wiki/Schur_orthogonality_relations). It says: “only valid for matrix elements of irreducible representations”

**Sources:** none listed.

### Averaging the action counts fixed vectors by trace

**Remember:** The averaging operator of a complex finite-group representation is the mean of its action maps, and fixed vectors are fixed by every group element.

*True by definition.* MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a complex representation of a finite group, the averaging operator is the sum of the action maps divided by the group order. A fixed vector is a vector that every group element fixes.

**Problem.** For a finite-dimensional complex representation of a finite group, the dimension of its fixed subspace is the average of its character values.

**How the definition helps.** The averaging operator is a projection onto the fixed vectors, and the trace of a projection is the dimension of its image (our own). It is a projection because multiplying it by any group element permutes its terms, and it fixes each fixed vector (our own). The trace of the averaging operator is the average of the character values.

**Wikipedia:** [Representation theory of finite groups](https://en.wikipedia.org/wiki/Representation_theory_of_finite_groups). It says: “Since the trace of the projection is the sum of all eigenvalues”

**Sources:** none listed.

### Central elements act by scalars, so irreducible representations of abelian groups are lines

**Remember:** For a finite-dimensional irreducible complex representation π, central elements z act as scalars defining the central character into nonzero complex numbers.

*True by definition.* MSC 20C15 (Ordinary representations and characters), 20C05. arXiv math.RT, math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let π be an irreducible finite-dimensional complex representation of a group G. Each element z of the centre of G commutes with every group element, so by Schur's lemma π(z) is a scalar multiple of the identity. The central character of π sends z to this scalar, and it is a homomorphism from the centre to the nonzero complex numbers. For GL<sub>n</sub>, the central elements are the scalar matrices zI.

**Problem.** Every irreducible finite-dimensional complex representation of an abelian group has dimension 1.

**How the definition helps.** In an abelian group every element is central, so every element acts by a scalar (our own). Then every subspace is preserved, and an irreducible representation has dimension 1 (our own). The usual proof instead finds a common eigenvector of the commuting matrices π(g) (our own). The work in both proofs is the existence of an eigenvalue, so it needs the complex numbers. Over the real numbers, rotation of the plane by a quarter turn gives an irreducible representation of dimension 2 of the cyclic group of order 4. The irreducible admissible representations of the Langlands programme also have central characters, by a version of Schur's lemma for them (our own).

**Wikipedia:** [Schur's lemma](https://en.wikipedia.org/wiki/Schur%27s_lemma). It says: “any element of the center of a group must act as a scalar operator (a scalar multiple of the identity) on M”

**Sources:**

- [J.-P. Serre, Linear Representations of Finite Groups, Graduate Texts in Mathematics 42, Springer (1977)](https://doi.org/10.1007/978-1-4684-9458-7)

### Character averages project onto each irreducible type

**Remember:** For an irreducible degree-d character χ of finite G, its character average on ρ is (d/\|G\|) ∑ c(g)ρ(g) with c(g) the conjugate of χ(g).

*True by definition.* MSC 20C15 (Ordinary representations and characters), 20C05. arXiv math.RT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let χ be an irreducible complex character of degree d of a finite group G, and ρ a representation of G. The character average of χ on ρ is the operator (d/\|G\|) ∑ c(g) ρ(g), summed over g in G. Here c(g) is the complex conjugate of χ(g).

**Problem.** For every finite-dimensional ρ, the character average of χ is a projection onto the sum of all irreducible subspaces of ρ with character χ.

**How the definition helps.** The weights are constant on conjugacy classes, so the character average commutes with the group (our own). By Schur's lemma it is a scalar on each irreducible summand (our own). Character orthogonality makes that scalar 1 on summands with character χ and 0 on the others (our own).

**Wikipedia:** [Representation theory of finite groups](https://en.wikipedia.org/wiki/Representation_theory_of_finite_groups). It says: “The projection pⱼ: V → V(τⱼ) corresponding to the canonical decomposition is given by”

**Sources:** none listed.

### Character coordinates determine the whole representation

**Remember:** A class function is constant on conjugacy classes, its inner product averages f times g's conjugate, and a character is the action's trace.

*True by definition.* MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A class function on a finite group is a function that is constant on conjugacy classes. The inner product of two complex class functions is the group average of the first times the complex conjugate of the second. The character of a representation sends g to the trace of its action, and it is a class function.

**Problem.** Two finite-dimensional complex representations of a finite group are isomorphic if and only if their characters agree.

**How the definition helps.** The inner product of a character with an irreducible character counts the copies of that irreducible in the representation (our own). So equal characters give equal counts, and the representations are isomorphic (our own). The count holds because Maschke's theorem splits each representation into irreducibles, and Schur orthogonality makes the irreducible characters orthonormal (our own).

**nLab:** [character of a linear representation](https://ncatlab.org/nlab/show/character+of+a+linear+representation). It says: “in characteristic zero the character homomorphism is injective”

**Sources:** none listed.

### Conjugation turns maps of representations into fixed vectors

**Remember:** G acts on linear maps f: V → W by conjugation f ↦ σ(g)fρ(g⁻¹), and maps of representations satisfy σ(g)f = fρ(g) for all g.

*True by definition. Confidence: medium.* MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let ρ and σ be representations of a finite group G on finite-dimensional complex spaces V and W. The conjugation action of G on linear maps f from V to W sends f to σ(g) f ρ(g⁻¹). A map of representations is a linear map f with σ(g) f = f ρ(g) for all g.

**Problem.** The dimension of the space of maps of representations from V to W equals the group average of trace(ρ(g⁻¹)) trace(σ(g)).

**How the definition helps.** The maps of representations are exactly the maps fixed by the conjugation action (our own). The dimension of the fixed vectors of any representation is the group average of its character (our own). The trace of f ↦ σ(g) f ρ(g⁻¹) is trace(ρ(g⁻¹)) trace(σ(g)), which gives the formula (our own).

**nLab:** [character of a linear representation](https://ncatlab.org/nlab/show/character+of+a+linear+representation). It says: “Then the Schur inner product of the two representation equals the convolution product of their characters, normalized by the order of G”

**Sources:** none listed.

### Counting maps makes Schur orthogonality a direct consequence

**Remember:** The Schur inner product ⟨V, W⟩ is the dimension of G-commuting maps V → W, extending bilinearly to formal differences in the representation ring.

*True by definition.* MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let V and W be finite-dimensional complex representations of a finite group G. Their Schur inner product ⟨V,W⟩ is the dimension of the space of linear maps from V to W that commute with G. It extends by bilinearity to the representation ring, the group of formal differences of representations.

**Problem.** The irreducible representations of G, one from each isomorphism class, form an orthonormal basis of the representation ring under the Schur inner product.

**How the definition helps.** Schur's lemma says exactly that the Schur inner product is 0 between nonisomorphic irreducibles and 1 for an irreducible with itself. Complete reducibility writes every representation as a sum of irreducibles, so they also span (our own).

**nLab:** [Schur's lemma](https://ncatlab.org/nlab/show/Schur%27s+lemma). It says: “the isomorphism classes of irreducible representations form an orthogonal basis for the representation ring, and even an orthonormal basis if the ground field is algebraically closed.”

**Sources:** none listed.

### Defining induced characters by reciprocity makes them characters at once

**Remember:** The induced class function θᴳ of an H-character θ is defined by ⟨θᴳ, χ⟩ = ⟨θ, χ restricted to H⟩ for all irreducible characters χ of G.

*True by definition.* MSC 20C15 (Ordinary representations and characters). arXiv math.RT, math.GR. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Let θ be a complex character of a subgroup H of a finite group G. The induced class function θᴳ on G has ⟨θᴳ,χ⟩ = ⟨θ,χ restricted to H⟩ for each irreducible character χ of G. Here ⟨·,·⟩ is the inner product of class functions, the group average of the first times the conjugate of the second.

**Problem.** The induced class function θᴳ is a character of G, that is, the character of an actual representation.

**How the definition helps.** Each inner product ⟨θ,χ restricted to H⟩ counts common irreducible summands of two characters of H, so it is a nonnegative integer. So θᴳ is the sum of the irreducible characters χ with these nonnegative integer coefficients. The direct sum of that many copies of each irreducible representation has character θᴳ.

**Wikipedia:** [Character theory](https://en.wikipedia.org/wiki/Character_theory). It says: “this definition makes it clear that θᴳ is a non-negative integer combination of irreducible characters of G, so is indeed a character of G.”

**Sources:** none listed.

### Eigenvalue sums make character values algebraic integers

**Remember:** An algebraic integer is a root of a monic integer polynomial, and a character value at g is the action's trace, its eigenvalue sum.

*True by definition.* MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An algebraic integer is a complex number that is a root of a monic polynomial with integer coefficients. The character value at g is the trace of the action of g, which is the sum of its eigenvalues.

**Problem.** Every character value of a finite-dimensional complex representation of a finite group is an algebraic integer.

**How the definition helps.** Each eigenvalue of g is a root of xᵐ − 1, with m the order of g, so it is an algebraic integer (our own). Algebraic integers are closed under addition, so the sum of the eigenvalues is an algebraic integer.

**Paper or page:** [Character of Representations over C are Algebraic Integers](https://proofwiki.org/wiki/Character_of_Representations_over_C_are_Algebraic_Integers). It says: “Then for all g ∈ G, it follows that χ(g) is an algebraic integer.”

**Sources:** none listed.

### Full character modulus detects the group centre

**Remember:** The normalized character of a nonzero complex finite-group representation at g is the trace divided by degree, the eigenvalue average.

*True by definition. Confidence: medium.* MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a nonzero complex representation of a finite group, the normalized character at g is the trace of g divided by the degree. It is the average of the eigenvalues of the action of g.

**Problem.** An element of a finite group is central exactly when every irreducible complex representation has normalized character of absolute value one at that element.

**How the definition helps.** The eigenvalues lie on the unit circle, so their average has absolute value one exactly when g acts as a scalar (our own). By Schur's lemma, a central element acts as a scalar on every irreducible (our own). Conversely, an element that acts as a scalar on every irreducible commutes with everything in the regular representation, a sum of irreducibles (our own). The regular representation is faithful, so the element is central (our own).

**Wikipedia:** [Representation theory of finite groups](https://en.wikipedia.org/wiki/Representation_theory_of_finite_groups). It says: “these eigenvalues are all m-th roots of unity.”

**Sources:** none listed.

### Grouping equivalent summands makes the decomposition canonical

**Remember:** The isotypic component of an irreducible W in V is the sum of all invariant subspaces of V isomorphic to W.

*True by definition.* MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The isotypic component of an irreducible representation W in a representation V is the sum of all invariant subspaces of V isomorphic to W. It takes every copy at once instead of choosing some.

**Problem.** Every finite-dimensional complex representation of a finite group is the direct sum of its isotypic components. This decomposition is unique, although a decomposition into individual irreducible copies need not be.

**How the definition helps.** The component needs no choice of splitting, so the decomposition is unique once it exists (our own). Maschke's theorem gives a splitting into irreducibles (our own). Schur's lemma shows that every copy of W lies in the sum of the summands of type W (our own).

**Wikipedia:** [Representation theory of finite groups](https://en.wikipedia.org/wiki/Representation_theory_of_finite_groups). It says: “This decomposition is uniquely determined. It is called the canonical decomposition.”

**Sources:** none listed.

### Invariant forms explain the three Frobenius–Schur values

**Remember:** The Frobenius–Schur indicator of irreducible complex V is invariant symmetric minus alternating bilinear form dimensions, where invariance means B(gv, gw) = B(v, w).

*True by definition.* MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let V be an irreducible complex representation of a finite group G. A bilinear form B on V is invariant when B(gv,gw) = B(v,w) for all g, v, w. The Frobenius–Schur indicator of V is the dimension of its invariant symmetric forms minus that of its invariant alternating forms.

**Problem.** The indicator is 1 if V admits a nonzero invariant symmetric form, −1 if it admits a nonzero invariant alternating form, and 0 otherwise.

**How the definition helps.** The invariant bilinear forms on V make up at most a line, so the indicator can only be 1, −1 or 0 (our own). The bound holds because invariant forms are G-maps V → V\*, and Schur’s lemma bounds these by one dimension (our own). The symmetric and alternating parts of an invariant form are invariant, so a nonzero form is purely one or the other (our own).

**Wikipedia:** [Frobenius–Schur indicator](https://en.wikipedia.org/wiki/Frobenius%E2%80%93Schur_indicator). It says: “The inner product counts the multiplicities of direct summands; the equivalence of the definitions then follows immediately.”

**Sources:** none listed.

### One generator gives the multiplicities in the regular representation

**Remember:** The regular representation of finite G is the complex space ℂ\[G\] with basis G under left multiplication, and a G-map is a linear map commuting with G.

*True by definition.* MSC 20C15 (Ordinary representations and characters), 16S34. arXiv math.RT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The regular representation of a finite group G is the group algebra ℂ\[G\], the complex space with basis G, with G acting by left multiplication. A G-map is a linear map that commutes with the action of G.

**Problem.** Every irreducible complex representation V of G occurs in ℂ\[G\] with multiplicity dim V. Thus the squares of the dimensions of the distinct irreducible representations sum to \|G\|.

**How the definition helps.** A G-map from ℂ\[G\] to V is fixed by where it sends 1, and 1 can go to any vector. So the space of G-maps ℂ\[G\] → V has dimension dim V (our own). By Maschke’s theorem and Schur’s lemma, the same space has dimension equal to the multiplicity of V in ℂ\[G\] (our own). Counting dimensions in the decomposition of ℂ\[G\] gives the sum of squares (our own).

**nLab:** [regular representation](https://ncatlab.org/nlab/show/regular+representation). It says: “Over the complex numbers, the regular representation of a finite group is a direct sum that contains each irreducible representation ρᵢ with multiplicity its dimension:”

**Sources:** none listed.

### Ordered pairs detect irreducibility of the permutation complement

**Remember:** The augmentation subspace has zero coordinate sum, and a transitive action is doubly transitive when ordered pairs form two orbits: diagonal and distinct.

*True by definition. Confidence: medium.* MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let a finite group act transitively on a finite set X, and so on the complex space with basis X. The augmentation subspace holds the vectors whose coordinates sum to zero. The action is doubly transitive when it has exactly two orbits on ordered pairs: the diagonal and the pairs of distinct points.

**Problem.** For a transitive finite group action on at least two points, the augmentation subspace is irreducible exactly when the action is doubly transitive.

**How the definition helps.** The permutation character, the character of the action on this space, counts fixed points, so its square counts fixed ordered pairs. By the orbit-counting lemma, its squared norm is then the number of orbits on ordered pairs (our own). Transitivity gives exactly one constant summand, so the augmentation character has squared norm one less (our own). It is irreducible exactly when that norm is one, that is, when there are exactly two orbits on pairs (our own).

**nLab:** [permutation representation](https://ncatlab.org/nlab/show/permutation+representation). It says: “The characters of permutation representations are the Burnside marks of the underlying G-sets:”

**Sources:** none listed.

### Product groups have tensor products as their irreducibles

**Remember:** The outer tensor product of representations V of G and W of H is V ⊗ W for G × H, where (g, h) acts as g on V and h on W.

*Makes the theorem clean to state or prove.* MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The outer tensor product of representations V of G and W of H is the representation V ⊗ W of G × H. The pair (g, h) acts as g on V and h on W.

**Problem.** The irreducible complex representations of a direct product of finite groups are exactly the outer tensor products of pairs of irreducibles.

**How the definition helps.** The character of an outer tensor product is χ<sub>V</sub>(g)χ<sub>W</sub>(h), so inner products of such characters split into one over G times one over H (our own). So the outer tensor product of two irreducibles has norm one, and distinct pairs give orthogonal characters (our own). These are all the irreducibles, because the product has one conjugacy class for each pair of classes (our own).

**Wikipedia:** [Representation theory of finite groups](https://en.wikipedia.org/wiki/Representation_theory_of_finite_groups). It says: “This representation is called outer tensor product”

**Sources:** none listed.

### Quotient actions recover normal subgroups from character kernels

**Remember:** Inflating a G/N-representation to G makes g act as its coset gN, and a character's kernel is the elements acting as the identity.

*True by definition.* MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** For a normal subgroup N of G, a representation of G/N inflates to G by letting each g act as its coset gN does. The kernel of a character is the set of elements that act as the identity in its representation.

**Problem.** Every normal subgroup N of a finite group G is the intersection of the kernels of the irreducible characters inflated from G/N.

**How the definition helps.** The kernel of an inflated character is the inverse image of the kernel in G/N. So the claim reduces to G/N, where the kernels of the irreducible characters must meet only in the identity (our own). There the regular representation is faithful and, by Maschke’s theorem, a sum of irreducibles (our own). Taking inverse images turns this trivial intersection into N (our own).

**Wikipedia:** [Character theory](https://en.wikipedia.org/wiki/Character_theory). It says: “Each normal subgroup of G is the intersection of the kernels of some of the irreducible characters of G.”

**Sources:** none listed.

### Swapping tensor factors gives both square character formulas

**Remember:** On V ⊗ V, the factor swap S cuts out the symmetric and exterior squares as its +1 and −1 eigenspaces via (1 ± S)/2.

*True by definition.* MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a finite-dimensional complex representation V, the swap S exchanges the two factors of V ⊗ V. The symmetric square and the exterior square are its +1 and −1 eigenspaces, cut out by the projections (1 + S)/2 and (1 − S)/2.

**Problem.** For an element g of a finite group, the symmetric square has character value (χ(g)² + χ(g²))/2, where χ is the original character. The exterior square has value (χ(g)² − χ(g²))/2.

**How the definition helps.** The projections commute with g ⊗ g, so the two characters are (tr(g ⊗ g) ± tr((g ⊗ g)S))/2 (our own). The first trace is χ(g)². In an eigenbasis of g, only pairs of equal basis vectors contribute to the second trace, which gives the sum of squared eigenvalues, χ(g²) (our own).

**Wikipedia:** [Representation theory of finite groups](https://en.wikipedia.org/wiki/Representation_theory_of_finite_groups). It says: “These subspaces are G–invariant”

**Sources:** none listed.

### Tensor products make induction transitive

**Remember:** The representation induced from a k\[H\]-module W to G is k\[G\] ⊗ W over k\[H\], with G multiplying the factor k\[G\] on the left.

*True by definition.* MSC 20C15 (Ordinary representations and characters), 16S34. arXiv math.RT, math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let k be a field and H a subgroup of a group G. The representation induced from a k\[H\]-module W is k\[G\] ⊗ W, with the tensor product taken over k\[H\]. The group G acts by left multiplication on the factor k\[G\].

**Problem.** Let H ≤ G ≤ K be finite groups and W a representation of H over k. Inducing W from H to G and then to K gives a representation isomorphic to the one induced directly from H to K.

**How the definition helps.** With this definition, transitivity is the associativity of tensor products (our own). Inducing in two steps gives k\[K\] ⊗ (k\[G\] ⊗ W), and associativity regroups it as (k\[K\] ⊗ k\[G\]) ⊗ W (our own). Multiplication identifies k\[K\] ⊗ k\[G\], taken over k\[G\], with k\[K\], which gives the direct induction (our own).

**Wikipedia:** [Representation theory of finite groups](https://en.wikipedia.org/wiki/Representation_theory_of_finite_groups). It says: “Transitivity of induction. Let W be a representation of H and let H ≤ G ≤ K be an ascending series of groups.”

**Sources:** none listed.

### Tensoring with a one-dimensional representation keeps a representation irreducible

**Remember:** The tensor product representation of actions A(g) on V and B(g) on W sends v ⊗ w to A(g)v ⊗ B(g)w.

*True by definition.* MSC 20C15 (Ordinary representations and characters), 15A69. arXiv math.RT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let a group G act on spaces V and W by matrices A(g) and B(g). The tensor product representation is the action on V ⊗ W in which g sends v ⊗ w to A(g)v ⊗ B(g)w. If Av = αv and Bw = βw, then A ⊗ B sends v ⊗ w to αβ(v ⊗ w).

**Problem.** Let V be an irreducible representation of a group G, and let L be a one-dimensional representation on which g acts by the scalar ψ(g). Then V ⊗ L is irreducible.

**How the definition helps.** Choose a nonzero w in L. Then v ↦ v ⊗ w identifies V with V ⊗ L, and g acts on the right side by the matrix ψ(g)A(g) (our own). Multiplying a matrix by a nonzero scalar does not change which subspaces it preserves, so the invariant subspaces of V ⊗ L are those of V (our own). The proof with characters needs a finite group and the orthogonality relations, while this one works for every group and every field (our own).

**Wikipedia:** [Tensor product of representations](https://en.wikipedia.org/wiki/Tensor_product_of_representations). It says: “with the linear action of G uniquely determined by the condition that g · (v₁ ⊗ v₂) = (g · v₁) ⊗ (g · v₂)”

**Sources:** none listed.

### The character norm tests irreducibility

**Remember:** On a finite group, a class function's squared norm averages its squared absolute value, and a virtual character is an integer combination of irreducible characters.

*True by definition.* MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a finite group, the squared norm of a class function is the group average of its squared absolute value. A virtual character is an integer combination of irreducible characters.

**Problem.** A finite-dimensional complex representation of a finite group is irreducible exactly when its character has squared norm one. A virtual character is irreducible exactly when it has squared norm one and positive value at the identity.

**How the definition helps.** Schur orthogonality makes the squared norm of a virtual character the sum of the squares of its coefficients. A sum of integer squares equals one exactly when one coefficient is ±1 and the others are zero (our own). For a representation, the coefficients are multiplicities, which are nonnegative by Maschke’s theorem (our own). For a virtual character, positive value at the identity rules out the coefficient −1 (our own).

**nLab:** [Schur orthogonality relation](https://ncatlab.org/nlab/show/Schur+orthogonality+relation). It says: “form an orthonormal basis of the space of class functions under this inner product”

**Sources:** none listed.

### The group algebra centre counts irreducible representations

**Remember:** For a finite group G, the group algebra ℂ\[G\] extends G's product linearly on complex basis G, and its centre commutes with every element of ℂ\[G\].

*True by definition. Confidence: medium.* MSC 20C15 (Ordinary representations and characters), 16S34. arXiv math.RT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The group algebra ℂ\[G\] of a finite group G is the complex space with basis G, with the product of G extended linearly. Its centre is the set of elements that commute with every element of ℂ\[G\].

**Problem.** There are as many irreducible complex representations of a finite group, up to isomorphism, as there are conjugacy classes.

**How the definition helps.** The centre consists of the sums whose coefficients are constant on each conjugacy class, so its dimension is the number of classes. By Maschke’s theorem and Wedderburn–Artin, ℂ\[G\] is a product of matrix algebras, one for each irreducible representation (our own). Each matrix algebra has a one-dimensional centre, so the dimension of the centre is also the number of irreducibles (our own).

**Wikipedia:** [Group ring](https://en.wikipedia.org/wiki/Group_ring). It says: “The center is equal to the set of class functions, that is the set of elements that are constant on each conjugacy class”

**Sources:** none listed.

### Weighting the character table makes column orthogonality automatic

**Remember:** Scaling each conjugacy-class column C of the irreducible-character table by √(\|C\|/\|G\|) turns character inner products into row Hermitian inner products.

*True by definition.* MSC 20C15 (Ordinary representations and characters). arXiv math.RT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In the character table, the rows are the irreducible characters and the columns are the conjugacy classes. Weight it by multiplying the column of each class C by √(\|C\|/\|G\|), so the character inner product becomes the ordinary Hermitian inner product of rows.

**Problem.** The weighted complex character table of a finite group has orthonormal columns. Before weighting, distinct columns are orthogonal and each squared column norm equals the group order divided by its class size.

**How the definition helps.** Character orthogonality makes the rows of the weighted table orthonormal, and the table is square because there are as many irreducible characters as classes (our own). A square matrix with orthonormal rows is unitary, so its columns are orthonormal too (our own). Removing the weights gives the unweighted column relations (our own).

**Wikipedia:** [Schur orthogonality relations](https://en.wikipedia.org/wiki/Schur_orthogonality_relations). It says: “this implies that the columns of the character table are orthogonal.”

**Sources:** none listed.

### Abelian factors make solvable composition factors cyclic of prime order

**Remember:** A finite group is solvable if a chain from 1 to G, each normal in the next, has abelian quotients; composition factors are the simple quotients of an unrefinable chain.

*True by definition.* MSC 20D10 (Finite solvable groups, theory of formations, Schunck classes, Fitting classes, π-length, ranks). arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finite group G is solvable if a chain of subgroups runs from 1 to G, each normal in the next, with abelian quotients. Its composition factors are the quotients of a composition series, a chain that cannot be refined. So each factor is simple, with no proper nontrivial normal subgroup.

**Problem.** A finite group is solvable exactly when its composition factors are all cyclic of prime order. This statement holds for any composition series.

**How the definition helps.** A finite abelian group is simple exactly when it is cyclic of prime order, since all its subgroups are normal (our own). So a solvable chain refines to a composition series with such factors, and such a series is itself a solvable chain (our own). Jordan–Hölder makes the factors the same, up to order and isomorphism, in every composition series (our own).

**nLab:** [solvable group](https://ncatlab.org/nlab/show/solvable+group). It says: “A group is solvable if it is a finite iterated group extension of an abelian group by abelian groups.”

**Paper or page:** [Factors of Solvable Group are Prime](https://proofwiki.org/wiki/Factors_of_Solvable_Group_are_Prime). It says: “Then all factor groups of ℋ must be prime.”

**Sources:** none listed.

### A semidirect product shows when order pq forces cyclicity

**Remember:** For primes p &lt; q, a homomorphism α: C<sub>p</sub> → Aut(C<sub>q</sub>) defines a semidirect product on C<sub>q</sub> × C<sub>p</sub> with multiplication (x, a)(y, b) = (x·α(a)(y), ab).

*Rules out counterexamples.* MSC 20D20 (Sylow subgroups, Sylow properties, π-groups, π-structure), 20E22. arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let Cₙ denote the cyclic group of order n. For primes p &lt; q, a homomorphism α from Cₚ to Aut(C<sub>q</sub>) defines a semidirect product on the set C<sub>q</sub> × Cₚ. Its product is (x,a)(y,b) = (x·α(a)(y), ab).

**Problem.** Let p and q be primes with p &lt; q. Every group of order pq is cyclic if p does not divide q − 1.

**How the definition helps.** Aut(C<sub>q</sub>) has order q − 1, so every α is trivial when p does not divide q − 1 (our own). Then every such semidirect product is the direct product C<sub>q</sub> × Cₚ, which is cyclic because p and q are coprime (our own). Sylow’s theorems make every group of order pq such a semidirect product, with a normal subgroup of order q (our own). The condition is needed: the symmetric group S₃ has order 2·3 and is not cyclic (our own).

**Paper or page:** [Group of Order p q is Cyclic](https://proofwiki.org/wiki/Group_of_Order_p_q_is_Cyclic). It says: “Let p, q be primes such that p &lt; q and p does not divide q − 1.”

**Sources:** none listed.

### Asking order coprime to index lets Sylow's theorem extend to solvable groups

**Remember:** A Hall π-subgroup of a finite group has order using only primes in π and index using none.

*Makes the theorem clean to state or prove.* MSC 20D20 (Sylow subgroups, Sylow properties, π-groups, π-structure), 20D10. arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a set of primes π, a Hall π-subgroup of a finite group G has order using only primes in π and index using none. So it contains the full power of each prime in π that divides \|G\|, as a Sylow subgroup does for one prime (our own).

**Problem.** For every set of primes π, a finite solvable group has a Hall π-subgroup, and all such subgroups are conjugate. Conversely, a finite group with a Hall π-subgroup for every π is solvable.

**How the definition helps.** Asking for the full π-part of \|G\| picks one order for each π, and Hall’s theorems give existence, conjugacy and the converse for that family (our own). Asking for every divisor of \|G\| fails: the solvable group A₄ of order 12 has no subgroup of order 6.

**Wikipedia:** [Hall subgroup](https://en.wikipedia.org/wiki/Hall_subgroup). It says: “The alternating group A₄ of order 12 is solvable but has no subgroups of order 6 even though 6 divides 12, showing that Hall's theorem (see below) cannot be extended to all divisors of the order of a solvable group.”

**Sources:**

- [P. Hall, A note on soluble groups, Journal of the London Mathematical Society 3 (1928) 98–105](https://doi.org/10.1112/jlms/s1-3.2.98)

### Fixed cosets put every p-subgroup in a conjugate Sylow subgroup

**Remember:** A Sylow p-subgroup P of finite G has order the largest power of p dividing \|G\|, and Q fixes the left coset gP when qgP = gP for all q ∈ Q.

*True by definition.* MSC 20D20 (Sylow subgroups, Sylow properties, π-groups, π-structure). arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Sylow p-subgroup P of a finite group G is a subgroup whose order is the largest power of p dividing \|G\|. A subgroup Q fixes the left coset gP when qgP = gP for every q in Q.

**Problem.** Every subgroup Q of G of p-power order lies inside a conjugate of P. In particular, all Sylow p-subgroups of G are conjugate.

**How the definition helps.** Q fixes the coset gP exactly when g⁻¹Qg ⊆ P, so a fixed coset puts Q inside the conjugate gPg⁻¹ (our own). The number of cosets of P is prime to p, and by orbit–stabilizer the orbits of Q on them have p-power size (our own). So some orbit has one coset, which Q fixes (our own). When Q has the same order as P, containment is equality (our own).

**Paper or page:** [Second Sylow Theorem](https://proofwiki.org/wiki/Second_Sylow_Theorem). It says: “Then Q is a subset of a conjugate of P.”

**Sources:**

- [Ludwig Sylow, Théorèmes sur les groupes de substitutions (1872)](https://doi.org/10.1007/BF01442913)

### Index prime to p makes Sylow subgroups survive quotients

**Remember:** A Sylow p-subgroup of a finite group has p-power order and index, its number of cosets, prime to p.

*True by definition.* MSC 20D20 (Sylow subgroups, Sylow properties, π-groups, π-structure). arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a prime p, a Sylow p-subgroup of a finite group is a subgroup of p-power order whose index is prime to p. The index of a subgroup is the number of its cosets.

**Problem.** A surjective homomorphism of finite groups sends a Sylow p-subgroup to a Sylow p-subgroup.

**How the definition helps.** A surjection f sends P to a subgroup whose order divides \|P\| and whose index divides the index of P, so both conditions survive (our own). The index claim holds because the index of f(P) equals the index of its full preimage, which contains P (our own).

**Paper or page:** [Quotient of Sylow P-Subgroup](https://proofwiki.org/wiki/Quotient_of_Sylow_P-Subgroup). It says: “Then PN/N is a Sylow p-subgroup of G/N.”

**Sources:** none listed.

### Normal Hall subgroups always have a complement

**Remember:** A normal Hall subgroup N of a finite group G has order coprime to its index, and a complement is a subgroup K with N ∩ K trivial and NK = G.

*Makes the theorem clean to state or prove.* MSC 20D20 (Sylow subgroups, Sylow properties, π-groups, π-structure), 20E22. arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A normal Hall subgroup N of a finite group G is a normal subgroup whose order is coprime to its index. A complement of N is a subgroup K with N ∩ K trivial and NK = G. Then G is a semidirect product of N and K.

**Problem.** Every normal Hall subgroup of a finite group has a complement, and all its complements are conjugate.

**How the definition helps.** The Hall condition is the coprimality hypothesis of the Schur–Zassenhaus theorem, which gives existence and conjugacy of complements (our own). Without it the claim fails: in C₄, the subgroup of order two has no complement, because it holds the only element of order two.

**Wikipedia:** [Schur–Zassenhaus theorem](https://en.wikipedia.org/wiki/Schur%E2%80%93Zassenhaus_theorem), [Hall subgroup](https://en.wikipedia.org/wiki/Hall_subgroup). It says: “If we do not impose the coprime condition, the theorem is not true: consider for example the cyclic group C₄ and its normal subgroup C₂.”

**Sources:** none listed.

### Normal subgroups inherit every Sylow intersection

**Remember:** A subgroup N of G is normal when gNg⁻¹ = N for all g ∈ G, and a Sylow p-subgroup of finite G has order the largest power of p dividing \|G\|.

*Rules out counterexamples.* MSC 20D20 (Sylow subgroups, Sylow properties, π-groups, π-structure). arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A subgroup N of G is normal if gNg⁻¹ = N for every g in G. A Sylow p-subgroup of a finite group is a subgroup whose order is the largest power of p dividing the group order.

**Problem.** Let N be normal in a finite group G. For every Sylow p-subgroup P of G, the intersection P ∩ N is a Sylow p-subgroup of N.

**How the definition helps.** Normality keeps every conjugate of a Sylow p-subgroup of N inside N, and Sylow’s theorem in G puts one such conjugate inside P (our own). So P ∩ N contains a Sylow p-subgroup of N, and as a p-subgroup of N it can be no larger (our own). Without normality the claim fails: two distinct reflection subgroups of the triangle’s symmetry group meet only in the identity (our own).

**Paper or page:** [Intersection of Normal Subgroup with Sylow P-Subgroup](https://proofwiki.org/wiki/Intersection_of_Normal_Subgroup_with_Sylow_P-Subgroup), [Intersection of Sylow p-Subgroup with Subgroup not necessarily Sylow p-Subgroup](https://proofwiki.org/wiki/Intersection_of_Sylow_p-Subgroup_with_Subgroup_not_necessarily_Sylow_p-Subgroup). It says: “Then P ∩ N is a Sylow p-subgroup of N.”

**Sources:** none listed.

### Normalizers measure the number of Sylow subgroups

**Remember:** The normalizer of P in G consists of all g with gPg⁻¹ = P, and a Sylow p-subgroup has order the largest power of p dividing the group order.

*True by definition.* MSC 20D20 (Sylow subgroups, Sylow properties, π-groups, π-structure). arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The normalizer of a subgroup P of G is its stabilizer when G acts on subgroups by conjugation: the elements g with gPg⁻¹ = P. A Sylow p-subgroup has order the largest power of p dividing the group order.

**Problem.** The number of Sylow p-subgroups in a finite group G equals the index of the normalizer of any one of them. It divides the index of that Sylow subgroup.

**How the definition helps.** Orbit–stabilizer makes the number of conjugates of P equal the index of its normalizer (our own). Sylow conjugacy says these conjugates are all the Sylow p-subgroups (our own). The normalizer contains P, so its index divides the index of P (our own).

**Paper or page:** [Fifth Sylow Theorem](https://proofwiki.org/wiki/Fifth_Sylow_Theorem), [Third Sylow Theorem](https://proofwiki.org/wiki/Third_Sylow_Theorem). It says: “The number of Sylow p-subgroups of a finite group is a divisor of their common index.”

**Sources:**

- [Ludwig Sylow, Théorèmes sur les groupes de substitutions (1872)](https://doi.org/10.1007/BF01442913)

### Rotating tuples gives Cauchy’s theorem

**Remember:** Take all p-tuples of elements in finite G whose product is the identity, and rotate each by moving its first entry to the end.

*True by definition.* MSC 20D20 (Sylow subgroups, Sylow properties, π-groups, π-structure). arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a prime p and a finite group G, take the ordered lists of p elements of G whose product is the identity. Rotating such a list moves its first entry to the end and gives another such list (our own).

**Problem.** If a prime p divides the order of a finite group G, then G contains an element of order p.

**How the definition helps.** A list fixed by rotation is constant, (g, …, g) with gᵖ = 1, and rotation orbits have size 1 or p (our own). There are \|G\|ᵖ⁻¹ lists, since the first p − 1 entries fix the last, so p divides the number of constant lists (our own). The list of identities is constant, so at least p − 1 other constant lists exist, and each gives an element of order p (our own).

**Wikipedia:** [Cauchy's theorem (group theory)](https://en.wikipedia.org/wiki/Cauchy%27s_theorem_%28group_theory%29). It says: “as the last element must be the inverse of the product of those preceding elements.”

**Paper or page:** [Cauchy's Group Theorem](https://proofwiki.org/wiki/Cauchy's_Group_Theorem). It says: “Then G has a subgroup of order p.”

**Sources:** none listed.

### Translating subsets gives Sylow subgroups as stabilizers

**Remember:** For the largest power q of a prime p dividing \|G\|, G translates q-element subsets S to gS, and the stabilizer of S is all g with gS = S.

*True by definition.* MSC 20D20 (Sylow subgroups, Sylow properties, π-groups, π-structure). arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let q be the largest power of a prime p dividing the order of a finite group G. The translation action of G on its q-element subsets sends S to gS. The stabilizer of S is the subgroup of elements g with gS = S.

**Problem.** Some q-element subset of G has a stabilizer of order q. This stabilizer is a Sylow p-subgroup, a subgroup of the largest possible p-power order.

**How the definition helps.** The stabilizer of S is a subgroup whose right cosets fill S, so its order divides q (our own). Write \|G\| = qm. Since (1+x)<sup>q</sup> ≡ 1 + x<sup>q</sup> modulo p, the number of q-element subsets is m modulo p, which is not zero (our own). So some orbit has size prime to p, and orbit–stabilizer makes q divide the order of its stabilizer, which is then q (our own).

**Paper or page:** [First Sylow Theorem](https://proofwiki.org/wiki/First_Sylow_Theorem), [Group Action on Prime Power Order Subset/Stabilizer of Maximal Power Order Subset](https://proofwiki.org/wiki/Group_Action_on_Prime_Power_Order_Subset/Stabilizer_of_Maximal_Power_Order_Subset). It says: “That is, the set of all subsets of G whose cardinality is the power of a prime number.”

**Sources:**

- [Ludwig Sylow, Théorèmes sur les groupes de substitutions (1872)](https://doi.org/10.1007/BF01442913)

### Setting Φ(G) = G without maximal subgroups keeps Φ the non-generators

**Remember:** The Frattini subgroup Φ(G) is the intersection of G's maximal subgroups, or G when none exist, and a non-generator x can be omitted whenever S ∪ {x} generates G.

*True by definition.* MSC 20D25 (Special subgroups (Frattini, Fitting, etc.)), 20E28. arXiv math.GR. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Frattini subgroup Φ(G) is the intersection of all maximal subgroups of G. It is G itself when G has no maximal subgroup, as an empty intersection. A non-generator is an element x such that every set S for which S ∪ {x} generates G already generates G.

**Problem.** For every group G, Φ(G) is exactly the set of non-generators.

**How the definition helps.** A maximal subgroup M that misses x shows that x is not a non-generator, since M ∪ {x} generates G and M does not (our own). Conversely, if S ∪ {x} generates G but S generates a proper subgroup H, Zorn’s lemma gives a maximal subgroup containing H and missing x (our own). So a group with no maximal subgroups has only non-generators, which the convention Φ(G) = G matches (our own).

**Wikipedia:** [Frattini subgroup](https://en.wikipedia.org/wiki/Frattini_subgroup). It says: “For the case that G has no maximal subgroups, for example the trivial group {e} or a Prüfer group, it is defined by Φ(G)=G.”

**Sources:** none listed.

### Cyclic reduction shows that free groups have no torsion

**Remember:** A reduced word in free-group generators has no adjacent inverse letters, and is cyclically reduced when nonempty with first and last letters not inverses.

*Rules out counterexamples.* MSC 20E05 (Free nonabelian groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A reduced word in the generators of a free group and their inverses has no letter next to its inverse. A reduced word is cyclically reduced if it is nonempty and its first and last letters are not inverses.

**Problem.** In a free group, no nonidentity element has a positive power equal to the identity.

**How the definition helps.** Repeating a cyclically reduced word causes no cancellation, so each positive power is a nonempty reduced word, not the identity (our own). Stripping inverse pairs from the two ends conjugates any nonidentity element to a cyclically reduced word (our own). A conjugate of the identity is the identity, so no positive power of the original element is the identity either (our own). A reduced word that is not cyclically reduced, such as aba⁻¹, does cancel when repeated (our own).

**Wikipedia:** [Free group](https://en.wikipedia.org/wiki/Free_group). It says: “A reduced word is called cyclically reduced if its first and last letter are not inverse to each other.”

**Sources:** none listed.

### Defining abelianization by its maps out makes abelianized free groups free abelian

**Remember:** The abelianization Gᵃᵇ is an abelian group with a homomorphism from G through which every map from G to an abelian group factors uniquely.

*True by definition.* MSC 20E05 (Free nonabelian groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The abelianization of a group G is an abelian group Gᵃᵇ with a homomorphism from G. Every homomorphism from G to an abelian group factors through it in exactly one way. One model is G divided by its commutator subgroup, the subgroup generated by the elements xyx⁻¹y⁻¹.

**Problem.** Let F be the free group on a set X. Then the abelianization of F is the free abelian group on X.

**How the definition helps.** For every abelian group A, homomorphisms from the abelianization of F to A match homomorphisms F → A, which match functions X → A (our own). This matching is the defining property of the free abelian group on X (our own).

**Paper or page:** [Abelianization of Free Group is Free Abelian Group](https://proofwiki.org/wiki/Abelianization_of_Free_Group_is_Free_Abelian_Group). It says: “is a free abelian group on X.”

**Sources:** none listed.

### Defining free groups by maps out lets homomorphism counts fix the rank

**Remember:** A group F is free with free basis S ⊂ F if every function from S to any group extends uniquely to a homomorphism out of F.

*True by definition. Confidence: medium.* MSC 20E05 (Free nonabelian groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** Let S be a subset of a group F. The subset S is a free basis of F if every function from S to a group extends uniquely to a homomorphism from F. A free group is a group that has a free basis.

**Problem.** Any two free bases of the same free group have the same size.

**How the definition helps.** By the definition, homomorphisms from F to ℤ/2 match the functions from a free basis to ℤ/2. So a finite basis of size n gives exactly 2ⁿ homomorphisms, and this count fixes n (our own). An infinite basis gives infinitely many, so it cannot occur beside a finite one (our own). Two infinite bases S both have the cardinality of F, since F consists of the finite reduced words in S (our own).

**Wikipedia:** [Free group](https://en.wikipedia.org/wiki/Free_group). It says: “That is, homomorphisms F<sub>S</sub>→G are in one-to-one correspondence with functions S→G.”

**Sources:** none listed.

### Defining free groups by their maps out makes surjections onto them split

**Remember:** The free group F(S) on a set S contains S so that every function from S to a group extends to a unique homomorphism from F(S).

*True by definition. Confidence: medium.* MSC 20E05 (Free nonabelian groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The free group F(S) on a set S contains S, and every function from S to a group extends to exactly one homomorphism from F(S). So a homomorphism out of F(S) is just a choice of image for each element of S.

**Problem.** Every surjective homomorphism p from a group G onto a free group F(S) has a homomorphism s back with p∘s the identity.

**How the definition helps.** Choose a preimage in G of each element of S, and extend this choice to a homomorphism s from F(S) to G (our own). Then p∘s fixes every element of S, so uniqueness in the definition makes p∘s the identity (our own).

**nLab:** [free group](https://ncatlab.org/nlab/show/free+group). It says: “The free group on a given set S is the free object on S in the category of groups.”

**Sources:** none listed.

### Free groupoids prove Nielsen–Schreier without covering spaces

**Remember:** The free groupoid on a directed graph has vertices as objects and reduced two-way paths, with no edge next to its reverse, as arrows, and reduced loops as vertex groups.

*True by definition.* MSC 20E05 (Free nonabelian groups), 18B40. arXiv math.GR, math.AT. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The free groupoid on a directed graph has the vertices as objects and the reduced paths as arrows. A path may use edges backwards, and a reduced path has no edge next to its own reverse. The vertex group at a vertex is the group of reduced loops at that vertex.

**Problem.** Every subgroup H of a free group is free. If H has finite index n in a free group of finite rank k, then H has rank nk − n + 1.

**How the definition helps.** The vertex group of a connected graph is free, with one generator for each edge outside a spanning tree (our own). Apply this to the coset graph of H, whose reduced loops at H are exactly the reduced words in H (our own). Its vertices are the right cosets of H, with one edge leaving each coset for each free generator (our own). With n vertices and nk edges, a spanning tree uses n − 1 edges, which leaves nk − n + 1 generators (our own).

**nLab:** [Nielsen-Schreier theorem](https://ncatlab.org/nlab/show/Nielsen-Schreier+theorem). It says: “The second proof is quite similar in spirit but is based on groupoids (another way of viewing homotopy 1-types), and has the advantage that it circumvents the point-set topology considerations inherent to covering space theory.”

**Sources:**

- [Otto Schreier, Die Untergruppen der freien Gruppen, Abh. Math. Semin. Univ. Hamburg 5 (1927) 161–183](https://doi.org/10.1007/BF02952517)
- [P. J. Higgins, Categories and groupoids, reprint of the 1971 original, Reprints in Theory and Applications of Categories 7 (2005)](http://www.tac.mta.ca/tac/reprints/articles/7/tr7abs.html)

### Reduced words make equality in free groups a string comparison

**Remember:** The free group on S is the reduced words in S and formal inverses having no adjacent inverse letters, multiplied by joining and canceling inverse pairs.

*True by definition.* MSC 20E05 (Free nonabelian groups), 20F10. arXiv math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A reduced word on S is a string of letters from S and their formal inverses, with no letter next to its inverse. The free group on S is the set of reduced words. To multiply, join two words and cancel adjacent inverse pairs until none remain.

**Problem.** Two words in the generators and their inverses represent the same free group element exactly when they reduce to the same word.

**How the definition helps.** Each element is one reduced word, so two words give the same element exactly when cancelling reduces them to the same word. This needs the fact that cancelling gives the same result in any order (our own). One must also check that this multiplication is associative.

**Wikipedia:** [Free group](https://en.wikipedia.org/wiki/Free_group). It says: “The free group Fₛ is defined to be the group of all reduced words in S, with concatenation of words (followed by reduction if necessary) as group operation.”

**Sources:** none listed.

### The universal property of free groups gives every group a presentation

**Remember:** Every map S → G extends uniquely to F(S) → G, and a presentation ⟨S \| R⟩ is F(S) modulo the normal closure of R, the smallest normal subgroup containing R.

*True by definition.* MSC 20E05 (Free nonabelian groups), 20F05. arXiv math.GR. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The free group F(S) on a set S has a universal property. Every function from S to a group G extends to a unique homomorphism F(S) → G. A presentation ⟨S \| R⟩ is the quotient of F(S) by the normal closure of R, the smallest normal subgroup containing R.

**Problem.** Every group has a presentation. Von Dyck: a map from S to G gives a homomorphism from ⟨S \| R⟩ exactly when it sends every word in R to 1.

**How the definition helps.** Both statements combine extending a function from S with factoring through a quotient (our own). Taking S = G gives a surjection F(G) → G, and its kernel serves as R. A function S → G extends through ⟨S \| R⟩ exactly when its extension to F(S) kills the normal closure of R (our own). A kernel is normal, so this holds once the extension kills every word in R (our own).

**Wikipedia:** [Presentation of a group](https://en.wikipedia.org/wiki/Presentation_of_a_group), [Free group](https://en.wikipedia.org/wiki/Free_group). It says: “Formally, the group G is said to have the above presentation if it is isomorphic to the quotient of a free group on S by the normal subgroup generated by the relations R.”

**Sources:**

- [W. Dyck, Gruppentheoretische Studien, Mathematische Annalen 20 (1882) 1–44](https://doi.org/10.1007/BF01443322)

### Defining free products by maps out makes each factor an embedded retract

**Remember:** The free product of groups Gᵢ has a homomorphism from each Gᵢ so that any family of homomorphisms Gᵢ → H extends uniquely to the free product.

*True by definition. Confidence: medium.* MSC 20E06 (Free products of groups, free products with amalgamation, Higman-Neumann-Neumann extensions, and generalizations). arXiv math.GR. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The free product of groups Gᵢ is a group with a homomorphism from each Gᵢ. Any family of homomorphisms from the Gᵢ into one group H extends to exactly one homomorphism from the free product.

**Problem.** Each factor Gⱼ maps injectively into the free product. There is also a homomorphism back onto Gⱼ whose composite with this map is the identity on Gⱼ.

**How the definition helps.** The definition extends the identity on Gⱼ and the trivial map on the other factors to a homomorphism from the free product onto Gⱼ (our own). Its composite with the map from Gⱼ is the identity, so that map is injective (our own).

**nLab:** [free product of groups](https://ncatlab.org/nlab/show/free+product+of+groups). It says: “is universal with this property”

**Sources:** none listed.

### The normal core measures when a coset action is faithful

**Remember:** The normal core of H in G is the intersection of all conjugates gHg⁻¹, and a ∈ G acts on left cosets of H by sending gH to agH.

*True by definition.* MSC 20E07 (Subgroup theorems; subgroup growth). arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The normal core of a subgroup H of G is the intersection of all its conjugates gHg⁻¹. An element a of G acts on the left cosets of H by sending gH to agH.

**Problem.** The elements acting trivially on all left cosets of H form the normal core of H. So the action is faithful, with only the identity acting trivially, exactly when the core is trivial.

**How the definition helps.** An element a fixes the coset gH exactly when g⁻¹ag lies in H, that is, when a lies in gHg⁻¹ (our own). So a fixes every coset exactly when it lies in every conjugate of H, which is the definition of the core (our own).

**Wikipedia:** [Core (group theory)](https://en.wikipedia.org/wiki/Core_%28group_theory%29). It says: “the normal core of any isotropy subgroup is precisely the kernel of the action.”

**Paper or page:** [Stabilizer of Coset under Group Action on Coset Space](https://proofwiki.org/wiki/Stabilizer_of_Coset_under_Group_Action_on_Coset_Space). It says: “Then the stabilizer of aH under ∗ is given by:”

**Sources:** none listed.

### A longest subnormal chain gives a composition series

**Remember:** A composition series is an unrefinable strict subnormal chain from the identity to the group, each subgroup normal in the next.

*True by definition.* MSC 20E15 (Chains and lattices of subgroups, subnormal subgroups), 20E32. arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In a subnormal chain of subgroups, each subgroup is normal in the next. A composition series is a strict subnormal chain from the identity to the group into which no further subgroup can be inserted.

**Problem.** Every finite group has a composition series. Its successive quotient groups are all nontrivial and simple.

**How the definition helps.** A finite group has finitely many subgroups, so a longest strict subnormal chain exists, and no subgroup can be inserted into it (our own). By the correspondence theorem, a subgroup that can be inserted between neighbours A ◁ B matches a proper nontrivial normal subgroup of B/A (our own). So each quotient is nontrivial and simple (our own).

**nLab:** [composition series](https://ncatlab.org/nlab/show/composition+series). It says: “is a subnormal series, (that is, a sequence of subgroups, each a normal subgroup of the next one)”

**Paper or page:** [Finite Group has Composition Series](https://proofwiki.org/wiki/Finite_Group_has_Composition_Series). It says: “Then G has a composition series.”

**Sources:** none listed.

### Full coset preimages recover subgroups of a quotient

**Remember:** For a normal subgroup N of G, the projection π sends g to gN, and the full preimage π⁻¹(T) of a set T of cosets is the union of those cosets.

*True by definition.* MSC 20E15 (Chains and lattices of subgroups, subnormal subgroups), 20A05. arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For N normal in G, the projection π sends g to its coset gN. The full preimage π⁻¹(T) of a set T of cosets is the union of those cosets.

**Problem.** Full preimages pair the subgroups of G/N with the subgroups of G containing N. This pairing preserves inclusion and normality in both directions.

**How the definition helps.** A subgroup containing N is a union of cosets of N, so taking its image and then the full preimage gives it back (our own). Since π is surjective, projecting a full preimage also gives back the original cosets, and both operations preserve inclusion (our own). Since π sends conjugates to conjugates and is surjective, normality passes in both directions (our own).

**Paper or page:** [Correspondence Theorem (Group Theory)](https://proofwiki.org/wiki/Correspondence_Theorem_(Group_Theory)). It says: “This bijection maps normal subgroups of G/N onto normal subgroups of G which contain N.”

**Sources:** none listed.

### A homomorphic section turns a quotient into a semidirect product

**Remember:** A surjective homomorphism q: G → H splits if it has a section, meaning a homomorphism s: H → G with q(s(h)) = h for every h ∈ H.

*Rules out counterexamples.* MSC 20E22 (Extensions, wreath products, and other compositions of groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let q be a surjective homomorphism from G to H. A section of q is a homomorphism s from H to G with q(s(h)) = h for all h. The homomorphism q splits if it has a section.

**Problem.** If q splits, G is a semidirect product of its kernel N and the image K of the section. That is, N is normal, NK = G, and N meets K only in the identity.

**How the definition helps.** Each g in G is uniquely n·s(q(g)) with n in the kernel N, namely n = g·s(q(g))⁻¹ (our own). These unique expressions identify G with pairs (n, h), and conjugation by s(h) on N gives the twist of the semidirect product (our own). The section must be a homomorphism: reduction from ℤ/4 to ℤ/2 has no homomorphic section, since neither odd residue has order two (our own).

**nLab:** [semidirect product group](https://ncatlab.org/nlab/show/semidirect+product+group). It says: “such that every element of H can be written uniquely in the form γg, for γ ∈ Γ and g ∈ G.”

**Wikipedia:** [Semidirect product](https://en.wikipedia.org/wiki/Semidirect_product). It says: “a group G is isomorphic to a semidirect product of the two groups N and H”

**Sources:** none listed.

### An action by automorphisms makes twisted multiplication associative

**Remember:** An H-action by automorphisms φ(h) on N with φ(hk) = φ(h)φ(k) defines the semidirect product on N × H via (n, h)(m, k) = (n·φ(h)(m), hk).

*Rules out counterexamples.* MSC 20E22 (Extensions, wreath products, and other compositions of groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An action of a group H on a group N by automorphisms gives each h an automorphism φ(h) of N, with φ(hk) = φ(h)φ(k). The semidirect product multiplication on pairs in N × H is (n, h)(m, k) = (n·φ(h)(m), hk).

**Problem.** The semidirect product multiplication is associative and makes N × H a group, the semidirect product.

**How the definition helps.** Expanding both groupings of a triple product gives the same result, because each φ(h) is a homomorphism and φ(hk) = φ(h)φ(k) (our own). The identity is (1, 1), and (n, h) has inverse (φ(h⁻¹)(n⁻¹), h⁻¹) (our own). The action law is needed: an element of order two cannot act on ℤ/5 by doubling, since doubling twice is not the identity (our own).

**nLab:** [semidirect product group](https://ncatlab.org/nlab/show/semidirect+product+group). It says: “but whose multiplication is twisted by ρ:”

**Paper or page:** [Semidirect Product of Groups is Group](https://proofwiki.org/wiki/Semidirect_Product_of_Groups_is_Group). It says: “Then N ⋊φ H is a group.”

**Sources:** none listed.

### Two normal factors with trivial intersection give a direct product

**Remember:** G is the internal direct product of subgroups N and H when every element is uniquely nh with N commuting with H, making (n, h) ↦ nh an isomorphism.

*Rules out counterexamples.* MSC 20E22 (Extensions, wreath products, and other compositions of groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** G is the internal direct product of subgroups N and H if each element is uniquely nh, with n in N and h in H. Also, every element of N commutes with every element of H, so (n, h) ↦ nh is an isomorphism from N × H to G.

**Problem.** If two normal subgroups N and H generate G and meet only in the identity, G is their internal direct product. The map (n, h) ↦ nh identifies it with the coordinatewise product.

**How the definition helps.** For normal N and H, the commutator n⁻¹h⁻¹nh lies in both, so trivial intersection makes N and H commute (our own). Then the products nh form a subgroup, hence all of G, and two expressions nh can differ only by an element of the intersection (our own). Both must be normal: in the triangle’s symmetry group, the rotations and one reflection generate and meet trivially, but the product is not direct (our own).

**Paper or page:** [Conditions for Internal Group Direct Product](https://proofwiki.org/wiki/Conditions_for_Internal_Group_Direct_Product), [Internal Direct Product Theorem/General Result](https://proofwiki.org/wiki/Internal_Direct_Product_Theorem/General_Result). It says: “Then G is the internal group direct product of H and K”

**Sources:** none listed.

### Finitely generated residually finite groups never map onto themselves with a kernel

**Remember:** A group is residually finite if every nonidentity element survives in some finite quotient, and has the Hopf property if every self-surjection is injective.

*True by definition. Confidence: medium.* MSC 20E26 (Residual properties and generalizations; residually finite groups), 20E36. arXiv math.GR. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A group is residually finite if every element other than the identity has a nonidentity image in some finite quotient. It has the Hopf property if every surjective homomorphism from the group to itself is injective, hence an isomorphism.

**Problem.** Every finitely generated residually finite group has the Hopf property.

**How the definition helps.** Let φ be a surjection of the group onto itself, and F a finite group. Precomposition with φ maps the set of homomorphisms to F into itself injectively (our own). Finite generation makes this set finite, so precomposition is onto, and every homomorphism to F kills the kernel of φ (our own). Residual finiteness then makes the kernel of φ trivial (our own).

**Paper or page:** [Chasing finite shadows of infinite groups through geometry](https://arxiv.org/abs/2504.11684v1). It says: “If a finitely generated group Γ is residually finite, then it has the Hopf property, i.e. every epimorphism φ∶Γ→Γ is an isomorphism.”

**Sources:**

- [Martin R. Bridson, Chasing finite shadows of infinite groups through geometry, arXiv:2504.11684v1 (2025)](https://arxiv.org/abs/2504.11684v1)

### Conjugacy classes as orbits give the class equation

**Remember:** Under G's conjugation action sending x to gxg⁻¹, the orbit of x is its conjugacy class and its stabilizer is its centralizer, all elements commuting with x.

*True by definition.* MSC 20E45 (Conjugacy classes for groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Let G act on itself by conjugation, so g sends x to gxg⁻¹. The conjugacy class of x is its orbit, and the centralizer of x, the elements commuting with x, is its stabilizer (our own).

**Problem.** In a finite group, the class of x has size equal to the number of cosets of its centralizer. The group order is the sum of these sizes, one per class.

**How the definition helps.** The orbit–stabilizer theorem matches the class of x with the left cosets of its centralizer (our own). The classes partition G, so their sizes add up to the order of G (our own).

**Paper or page:** [Number of Conjugates is Number of Cosets of Centralizer](https://proofwiki.org/wiki/Number_of_Conjugates_is_Number_of_Cosets_of_Centralizer), [Conjugacy Action on Group Elements is Group Action](https://proofwiki.org/wiki/Conjugacy_Action_on_Group_Elements_is_Group_Action). It says: “the number of different conjugates of a in G equals the number of different (left) cosets”

**Sources:** none listed.

### Adding relators presents the corresponding quotient group

**Remember:** A presented group quotients the free group on its generators by the normal closure of its relator words, the smallest normal subgroup containing them.

*True by definition.* MSC 20F05 (Generators, relations, and presentations of groups), 20E05. arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A presentation sets certain words in the generators, the relators, equal to the identity. The presented group is the free group on the generators divided by the normal closure of the relators, the smallest normal subgroup that contains them.

**Problem.** Adding words to the relator list presents the quotient of the old group by the normal subgroup generated by those words.

**How the definition helps.** Adding words enlarges the normal closure to the one generated by the old relators and the new words (our own). By the third isomorphism theorem, dividing by the old closure and then by the image of the new words gives the same group (our own).

**Wikipedia:** [Presentation of a group](https://en.wikipedia.org/wiki/Presentation_of_a_group). It says: “take the quotient of Fₛ by the smallest normal subgroup that contains each element of R.”

**Sources:** none listed.

### Defining presented groups by maps out shows defined generators change nothing

**Remember:** Homomorphisms out of the group presented by generators S and relators R correspond to assignments S → H sending every word in R to the identity.

*True by definition. Confidence: medium.* MSC 20F05 (Generators, relations, and presentations of groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The group with generators S and relators R is characterised by its maps out. For every group H, its homomorphisms to H match the assignments S → H under which every word in R evaluates to the identity.

**Problem.** Adding a generator y with the relation y = w for a word w in the old generators gives an isomorphic presented group.

**How the definition helps.** Under the new relation y = w, each valid assignment of the old generators allows exactly one image for y, the image of w (our own). So for every target group the two presentations have the same maps out (our own). By the Yoneda lemma, a group is determined by its maps out, so the two groups are isomorphic (our own).

**Wikipedia:** [Tietze transformations](https://en.wikipedia.org/wiki/Tietze_transformations). It says: “Given a presentation it is possible to add a new generator that is expressed as a word in the original generators.”

**Sources:**

- [Heinrich Tietze, Über die topologischen Invarianten mehrdimensionaler Mannigfaltigkeiten (1908).](https://doi.org/10.1007/bf01736688)

### Defining presented groups by maps out shows joined presentations give free products

**Remember:** The group with generators S and relators R is defined by its maps to any group H matching assignments S → H that send all relators in R to the identity.

*True by definition. Confidence: medium.* MSC 20F05 (Generators, relations, and presentations of groups), 20E06. arXiv math.GR. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The group with generators S and relators R is characterised by its maps out. For every group H, its homomorphisms to H match the assignments S → H under which every word in R evaluates to the identity.

**Problem.** Let each group Gᵢ have a presentation ⟨Sᵢ \| Rᵢ⟩. Then the disjoint union of the Sᵢ and of the Rᵢ presents the free product of the Gᵢ.

**How the definition helps.** An assignment on the disjoint union of the Sᵢ is one assignment on each Sᵢ (our own). It kills all relators exactly when each part kills its own Rᵢ (our own). So for every H, maps out of the joined presentation match families of homomorphisms Gᵢ → H (our own). That is the defining property of the free product (our own).

**nLab:** [free product of groups](https://ncatlab.org/nlab/show/free+product+of+groups). It says: “If all the Gᵢ have group presentations, then their free product ⋆ᵢ Gᵢ has a group presentation as follows:”

**Sources:** none listed.

### Commutators act coordinatewise so direct products preserve solvability

**Remember:** The derived series repeatedly takes the subgroup generated by commutators x⁻¹y⁻¹xy, and a group is solvable when this reaches the identity in finitely many steps.

*True by definition.* MSC 20F16 (Solvable groups, supersolvable groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The derived series of a group starts with the group and replaces each term by the subgroup generated by its commutators x⁻¹y⁻¹xy. A group is solvable when this series reaches the identity in finitely many steps.

**Problem.** A direct product of two solvable groups is solvable.

**How the definition helps.** Commutators in G × H are pairs of commutators, so each derived term of the product is the product of the two derived terms (our own). The series of the product reaches the identity once both series have (our own).

**Paper or page:** [Direct Product of Solvable Groups is Solvable](https://proofwiki.org/wiki/Direct_Product_of_Solvable_Groups_is_Solvable). It says: “Then their (external) direct product G × H is also solvable.”

**Sources:** none listed.

### Defining solvable groups as stacked abelian extensions makes extensions stay solvable

**Remember:** Solvable groups are the smallest class containing all abelian groups and closed under extensions with normal kernel and quotient.

*True by definition.* MSC 20F16 (Solvable groups, supersolvable groups), 20E22. arXiv math.GR. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** The solvable groups are the smallest class of groups that contains all abelian groups and is closed under extensions. Here G is an extension of Q by N when G has a normal subgroup isomorphic to N with quotient isomorphic to Q.

**Problem.** Let N be a normal subgroup of G. If N and G/N are solvable, then G is solvable.

**How the definition helps.** G is an extension of G/N by N, so closure under extensions gives the claim at once (our own). This class agrees with the usual one, where the derived series reaches the identity (our own). For example, if the series of G/N ends after k steps, the kth derived subgroup of G lies in N, whose own series then finishes (our own).

**nLab:** [solvable group](https://ncatlab.org/nlab/show/solvable+group). It says: “If 1 → G′ → G → G″ → 1 is a group extension and both G′ and G″ are solvable, then G is solvable.”

**Sources:** none listed.

### Maximal subgroups of finite supersolvable groups have prime index

**Remember:** A finite group is supersolvable when a normal subgroup chain from 1 to G has prime-order successive quotients.

*Rules out counterexamples.* MSC 20F16 (Solvable groups, supersolvable groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finite group G is supersolvable if it has a chain of normal subgroups from 1 to G whose successive quotients have prime order.

**Problem.** Every maximal proper subgroup of a finite supersolvable group has prime index.

**How the definition helps.** The first nontrivial subgroup N of the chain is normal of prime order (our own). A maximal subgroup H either contains N, or meets N trivially with NH the whole group (our own). In the first case use induction in the quotient by N, and in the second the index of H is the prime \|N\| (our own). Supersolvability is needed: the solvable group A₄ has a maximal subgroup of index four (our own).

**Wikipedia:** [Supersolvable group](https://en.wikipedia.org/wiki/Supersolvable_group). It says: “Every maximal subgroup in a supersolvable group has prime index.”

**Sources:** none listed.

### Solvable groups match equations that radicals can solve

**Remember:** A solvable group has a chain from 1 to G, each normal in the next with abelian quotients; radical solvability writes roots via field operations and n-th roots.

*Makes the theorem clean to state or prove.* MSC 20F16 (Solvable groups, supersolvable groups), 12F10. arXiv math.GR, math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A group G is solvable if a chain of subgroups runs from 1 to G, each normal in the next, with abelian quotients. A polynomial equation is solvable by radicals if its roots can be written with field operations and n-th roots.

**Problem.** Over a field of characteristic 0, a polynomial equation is solvable by radicals if and only if its Galois group is solvable.

**How the definition helps.** Adjoining an n-th root to a field containing the n-th roots of unity gives an extension with cyclic Galois group (our own). Galois’s theorem matches a tower of such radical extensions with a chain of subgroups whose quotients are those abelian Galois groups (our own). So the roots can be written by radicals exactly when the Galois group has a chain with abelian quotients (our own).

**Wikipedia:** [Solvable group](https://en.wikipedia.org/wiki/Solvable_group). It says: “Historically, the word "solvable" arose from Galois theory and the proof of the general unsolvability of quintic equations.”

**Sources:**

- [J. S. Milne, Fields and Galois Theory, course notes (2022), p. 45](https://www.jmilne.org/math/CourseNotes/FT.pdf)

### The derived series passes solvability to subgroups and quotients

**Remember:** The derived series iterates the subgroup generated by commutators x⁻¹y⁻¹xy, and a group is solvable when this reaches 1 in finitely many steps.

*True by definition.* MSC 20F16 (Solvable groups, supersolvable groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The derived series starts with the group and replaces each term by the subgroup generated by all commutators x⁻¹y⁻¹xy in that term. A group is solvable if this reaches the identity subgroup after finitely many steps.

**Problem.** Subgroups and quotient groups of a solvable group are solvable.

**How the definition helps.** A homomorphism sends commutators to commutators (our own). So each derived term of a subgroup lies in the group’s derived term (our own). Each derived term of a quotient is the image of the group’s derived term (our own). Once the original series reaches the identity, both other series have reached it too (our own).

**nLab:** [solvable group](https://ncatlab.org/nlab/show/solvable+group). It says: “A group is solvable if the series of groups produced by repeatedly taking the commutator subgroup, the derived series, terminates with the trivial group after finitely many steps.”

**Paper or page:** [Subgroup of Solvable Group is Solvable](https://proofwiki.org/wiki/Subgroup_of_Solvable_Group_is_Solvable). It says: “Then H is solvable.”

**Sources:** none listed.

### Defining nilpotent groups as iterated central extensions makes central extensions stay nilpotent

**Remember:** A group is nilpotent if finitely many central extensions, surjections with central kernel, build it from 1, the fewest steps being its class.

*True by definition.* MSC 20F18 (Nilpotent groups), 20E22. arXiv math.GR. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A group is nilpotent if a finite chain of central extensions builds it from the trivial group. Each step is a surjection onto the previous group whose kernel lies in the centre. The nilpotency class is the least number of such steps.

**Problem.** Let G be a central extension of a nilpotent group Q. Then G is nilpotent, and its nilpotency class is at most one more than that of Q.

**How the definition helps.** G adds one central extension on top of a chain for Q, so G is nilpotent by definition, with at most one more step (our own). This definition agrees with the usual one. A chain of central extensions gives a central series, and the lower central series descends at least as fast as any central series.

**nLab:** [nilpotent group](https://ncatlab.org/nlab/show/nilpotent+group). It says: “If 1 → G′ → G → G″ → 1 is a central extension (so that in particular, G′ is abelian) and G″ is nilpotent, then G is nilpotent.”

**Sources:** none listed.

### Nilpotence makes normalizers grow

**Remember:** The upper central series starts at 1 and lifts elements whose commutators with all of G lie in the previous term, reaching G finitely if nilpotent.

*Rules out counterexamples.* MSC 20F18 (Nilpotent groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The upper central series of a group G starts with the identity subgroup. The term after Z consists of the elements g whose commutators ghg⁻¹h⁻¹ lie in Z for every h in G. A group is nilpotent if this series reaches the whole group in finitely many steps.

**Problem.** Every proper subgroup H of a finite nilpotent group is strictly contained in its normalizer. The normalizer consists of the elements whose conjugation preserves H.

**How the definition helps.** Take the first term of the series that is not inside H, and pick g in it but outside H (our own). For h in H, the commutator ghg⁻¹h⁻¹ lies in the previous term, which is inside H, so gHg⁻¹ = H and g normalizes H (our own). Nilpotence is needed: in S₃ the subgroup generated by (12) is its own normalizer (our own).

**Wikipedia:** [Nilpotent group](https://en.wikipedia.org/wiki/Nilpotent_group). It says: “This is called the normalizer property and can be phrased simply as "normalizers grow".”

**Sources:** none listed.

### Artin’s presentation gives braid groups infinite cyclic abelianization

**Remember:** Artin’s presentation of the braid group Bₙ uses generators σ₁, …, σₙ₋₁ where nonadjacent generators commute and adjacent ones obey σᵢσᵢ₊₁σᵢ = σᵢ₊₁σᵢσᵢ₊₁.

*True by definition.* MSC 20F36 (Braid groups; Artin groups). arXiv math.GR, math.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Artin presentation of the braid group Bₙ has generators σ₁, …, σₙ₋₁. Nonadjacent generators commute, and adjacent ones satisfy σᵢσᵢ₊₁σᵢ = σᵢ₊₁σᵢσᵢ₊₁.

**Problem.** For n ≥ 2, the abelianization of Bₙ is ℤ. The quotient makes all braids commute and sends each σᵢ to 1.

**How the definition helps.** Abelianizing adds commutativity, and in additive notation the braid relation becomes 2σᵢ + σᵢ₊₁ = σᵢ + 2σᵢ₊₁, so σᵢ = σᵢ₊₁ (our own). So the abelianization is cyclic, generated by the common image of the σᵢ. The map to ℤ that sends every σᵢ to 1 respects the relations, so this generator has infinite order.

**Wikipedia:** [Braid group](https://en.wikipedia.org/wiki/Braid_group). It says: “There is a homomorphism Bₙ → ℤ defined by σᵢ ↦ 1.”

**Sources:**

- [Emil Artin, Theory of Braids, Annals of Mathematics (1947)](https://doi.org/10.2307/1969218)

### Defining the Weyl sign as a determinant makes length parity multiplicative

**Remember:** In a finite Weyl group generated by root reflections, an element's sign is its determinant ±1 and its length ℓ(w) is the fewest simple reflections multiplying to w.

*True by definition. Confidence: medium.* MSC 20F55 (Reflection and Coxeter groups (group-theoretic aspects)). arXiv math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A finite Weyl group W is the group generated by the reflections in the roots of a root system. The sign of an element w of W is its determinant, which is ±1. The length ℓ(w) is the least number of simple reflections, a fixed generating set of reflections, with product w.

**Problem.** The map sending w to −1 raised to the length ℓ(w) is a group homomorphism from the Weyl group to {±1}.

**How the definition helps.** The determinant is multiplicative, so the sign is a homomorphism (our own). Each simple reflection has determinant −1, so writing w as a product of ℓ(w) simple reflections gives sign (−1)<sup>ℓ</sup>(w) (our own).

**Wikipedia:** [Coxeter group](https://en.wikipedia.org/wiki/Coxeter_group). It says: “the minimum number of uses of generators required to express a group element”

**Sources:** none listed.

### Missing Coxeter edges split the group into direct factors

**Remember:** A Coxeter diagram gives order-2 generators for vertices that commute when unjoined and satisfy (st)ᵐ = 1 along m-labelled edges, except no relation for ∞.

*True by definition.* MSC 20F55 (Reflection and Coxeter groups (group-theoretic aspects)). arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Coxeter diagram presents a group, its Coxeter group, with one generator of order two for each vertex. Generators s and t joined by an edge labelled m satisfy (st)ᵐ = 1, with no relation for the label ∞. Generators with no edge commute.

**Problem.** A Coxeter group with a finite diagram is the direct product of the Coxeter groups of its connected components.

**How the definition helps.** Generators in different components have no edge, so they commute, and no other relation links components (our own). These are exactly the relations of the direct product of the components’ groups (our own).

**nLab:** [Coxeter group](https://ncatlab.org/nlab/show/Coxeter+group). It says: “the product of two Coxeter groups is specified by the disjoint union of their Coxeter diagrams.”

**Sources:** none listed.

### Separating mirrors give word length in a finite reflection group

**Remember:** In a finite real reflection group, mirrors are reflection hyperplanes cutting space into open chambers, and reflections in one chamber’s walls generate the group.

*Makes the theorem clean to state or prove.* MSC 20F55 (Reflection and Coxeter groups (group-theoretic aspects)). arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a finite real reflection group, a mirror is the fixed hyperplane of a reflection in the group. A chamber is one of the open regions cut out by all the mirrors. Fix a chamber C and generate the group by the reflections in the walls of C.

**Problem.** The fewest generators needed to express an element g equals the number of mirrors separating C from its image gC.

**How the definition helps.** A word in these generators is a walk from C through neighbouring chambers, crossing one mirror per letter (our own). A word for g walks from C to gC, so it crosses every mirror that separates them at least once (our own). A suitable straight segment from C to gC crosses exactly the separating mirrors, once each, and avoids their intersections (our own). The group acts freely and transitively on chambers, so this walk spells a word for g (our own).

**Wikipedia:** [Reflection group](https://en.wikipedia.org/wiki/Reflection_group). It says: “The reflections in the faces of a fixed fundamental "chamber" are generators”

**Sources:** none listed.

### Two mirrors encode a dihedral group by their angle

**Remember:** The two-mirror Coxeter group has generators s and t with s² = t² = 1 and (st)ᵐ = 1, modeling mirrors at angle π/m with st rotating by 2π/m.

*True by definition.* MSC 20F55 (Reflection and Coxeter groups (group-theoretic aspects)). arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The two-mirror Coxeter group is presented by generators s and t with relations s² = t² = 1 and (st)ᵐ = 1. It models two mirrors at angle π/m, where st is the rotation by 2π/m (our own).

**Problem.** For each integer m ≥ 2, the two-mirror Coxeter group is the dihedral group of order 2m.

**How the definition helps.** Since s and t are involutions and (st)ᵐ = 1, every word reduces to (st)ᵏ or (st)ᵏs with 0 ≤ k &lt; m (our own). So the group has at most 2m elements (our own). The mirror model shows all 2m are distinct: m rotations by 2πk/m and m reflections (our own).

**nLab:** [Coxeter group](https://ncatlab.org/nlab/show/Coxeter+group). It says: “where π/mᵢⱼ is the dihedral angle between Hᵢ and Hⱼ.”

**Sources:**

- [H. S. M. Coxeter, Discrete Groups Generated by Reflections, 1934](https://sites.math.washington.edu/~billey/classes/reflection.groups/references/Coxeter.1934.pdf)

### Matrices acting on column vectors make the standard representation irreducible

**Remember:** The standard representation of GLₙ over F acts on column vectors in Fⁿ by matrix multiplication, restricting to any matrix subgroup inside GLₙ.

*True by definition. Confidence: medium.* MSC 20G05 (Representation theory for linear algebraic groups), 15A04. arXiv math.RT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The standard representation of GLₙ over a field F is the action of invertible n × n matrices on column vectors in Fⁿ by matrix multiplication. For GL₃, a 3 × 3 matrix acts on a three-dimensional space. Each matrix group inside GLₙ gets a standard representation by restriction.

**Problem.** The standard representation of GLₙ(F) is irreducible: the only subspaces of Fⁿ that every invertible matrix maps into themselves are zero and Fⁿ.

**How the definition helps.** An invariant subspace that contains a nonzero vector v contains Av for every invertible A (our own). Extend v to a basis and any other nonzero vector w to a basis. The matrix that maps the first basis to the second is invertible and sends v to w, so the subspace is all of Fⁿ (our own). The quoted page states the fact for classical groups through highest weights, where it needs more theory.

**Wikipedia:** [Fundamental representation](https://en.wikipedia.org/wiki/Fundamental_representation). It says: “For example, the defining module of a classical Lie group is a fundamental representation.”

**Sources:** none listed.

### Defining SL<sub>n</sub> as the kernel of the determinant makes it normal

**Remember:** SL<sub>n</sub>(F) is the group of n × n matrices over F with determinant 1, the kernel of det on GL<sub>n</sub>(F), preserving oriented volume when F = ℝ.

*True by definition.* MSC 20G15 (Linear algebraic groups over arbitrary fields), 15A15. arXiv math.GR, math.RA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a field F, SL<sub>n</sub>(F) is the group of n × n matrices over F with determinant 1. It is the kernel of the determinant, a group homomorphism from GL<sub>n</sub>(F) onto the nonzero elements of F. Over the real numbers, \|det A\| is the factor by which A scales volume and the sign of det A says whether A keeps orientation, so SL<sub>n</sub>(ℝ) consists of the matrices that preserve oriented volume.

**Problem.** SL<sub>n</sub>(F) is a normal subgroup of GL<sub>n</sub>(F), and the quotient GL<sub>n</sub>(F)/SL<sub>n</sub>(F) is isomorphic to the multiplicative group of nonzero elements of F.

**How the definition helps.** The kernel of a group homomorphism is always a normal subgroup. The determinant is onto, because diag(a, 1, …, 1) has determinant a, so the first isomorphism theorem gives the quotient (our own). A direct check from the equation det A = 1 would compute det(BAB<sup>−1</sup>) by hand (our own). The work is the product rule det(AB) = det(A) det(B).

**Wikipedia:** [Special linear group](https://en.wikipedia.org/wiki/Special_linear_group). It says: “This is a normal subgroup of the general linear group, since it is the kernel of the determinant”

**Sources:** none listed.

### For 2 × 2 matrices the symplectic equation is det A = 1

**Remember:** Sp<sub>2n</sub>(F) is the group of 2n × 2n matrices A solving AᵀJA = J that preserve a nondegenerate bilinear form with ω(v, v) = 0.

*True by definition.* MSC 20G15 (Linear algebraic groups over arbitrary fields), 15A63, 51A50. arXiv math.GR, math.RA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An alternating form ω on a vector space is a bilinear form with ω(v, v) = 0 for every v. It is nondegenerate if only v = 0 pairs to zero with every vector. Write ω(v, w) = vᵀJw. The symplectic group Sp<sub>2n</sub>(F) consists of the 2n × 2n matrices that preserve a nondegenerate alternating form on F<sup>2n</sup>, and the equation is AᵀJA = J. In dimension 2 one takes J with rows (0, 1) and (−1, 0).

**Problem.** For every field F, Sp<sub>2</sub>(F) = SL<sub>2</sub>(F). A 2 × 2 matrix preserves the alternating form exactly when its determinant is 1.

**How the definition helps.** For a 2 × 2 matrix A, a direct product of three matrices gives AᵀJA = det(A) J (our own). So the equation AᵀJA = J holds exactly when det A = 1. The reason is that ω(v, w) is the determinant of the matrix with columns v and w, and the determinant is multiplicative (our own). In dimension 2n &gt; 2 the symplectic group is strictly smaller than SL<sub>2n</sub>(F).

**Wikipedia:** [Symplectic group](https://en.wikipedia.org/wiki/Symplectic_group). It says: “the symplectic condition on a matrix is satisfied if and only if the determinant is one”

**Sources:** none listed.

### Reading invertible matrices as bases counts GL<sub>n</sub> over a finite field

**Remember:** GL<sub>n</sub>(F) is the group of invertible n × n matrices over F, whose columns form ordered bases of F<sup>n</sup> one-to-one.

*True by definition.* MSC 20G40 (Linear algebraic groups over finite fields), 15A04. arXiv math.GR, math.RA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a field F, GL<sub>n</sub>(F) is the group of invertible n × n matrices with entries in F. These are the possible changes of basis of F<sup>n</sup>. A matrix is invertible exactly when its columns form a basis, so the elements of GL<sub>n</sub>(F) match the ordered bases of F<sup>n</sup> one to one.

**Problem.** Over a finite field with q elements, GL<sub>n</sub> has exactly (q<sup>n</sup> − 1)(q<sup>n</sup> − q)(q<sup>n</sup> − q<sup>2</sup>)⋯(q<sup>n</sup> − q<sup>n−1</sup>) elements.

**How the definition helps.** Counting matrices becomes counting ordered bases, one column at a time. The first column is any nonzero vector, which gives q<sup>n</sup> − 1 choices. Column k + 1 is any vector outside the span of the first k columns, and that span has q<sup>k</sup> vectors. The definition by a nonzero determinant gives no direct count (our own). The work is the fact that a square matrix is invertible exactly when its columns are linearly independent.

**Wikipedia:** [General linear group](https://en.wikipedia.org/wiki/General_linear_group). It says: “This can be shown by counting the possible columns of the matrix: the first column can be anything but the zero vector”

**Sources:** none listed.

### A full period lattice makes the wallpaper point group finite

**Remember:** A wallpaper group consists of plane isometries whose translations form a 2D integer lattice, and its point group is the linear parts A of x ↦ Ax + b.

*True by definition.* MSC 20H15 (Other geometric groups, including crystallographic groups). arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A wallpaper group is a group of plane isometries whose translation vectors form a lattice, the integer combinations of two independent periods. Its point group is the set of linear parts A of its isometries x ↦ Ax + b.

**Problem.** The wallpaper point group is finite and is isomorphic to the wallpaper group divided by its translation subgroup.

**How the definition helps.** Each linear part A is orthogonal and maps the lattice onto itself, because conjugating the translation by v gives the translation by Av (our own). So A sends two basis periods to lattice vectors of the same lengths, and only finitely many such vectors exist (our own). Taking linear parts is a homomorphism with kernel exactly the translations, so the point group is the quotient (our own).

**nLab:** [wallpaper group](https://ncatlab.org/nlab/show/wallpaper+group). It says: “is generated by two linearly independent vectors”

**Sources:** none listed.

### Complex affine forms classify all plane isometries

**Remember:** A complex affine form is a plane map z ↦ az + b or z ↦ a z̄ + b with \|a\| = 1, where z̄ is complex conjugation.

*True by definition.* MSC 20H15 (Other geometric groups, including crystallographic groups). arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Use a complex coordinate z in the plane. A complex affine form is a map z ↦ az + b or z ↦ a z̄ + b with \|a\| = 1. Here z̄ is the complex conjugate of z, its mirror image in the real axis.

**Problem.** Every plane isometry is a translation, rotation, reflection or glide reflection, which is a reflection followed by a nonzero shift along the mirror. The identity counts as a zero translation.

**How the definition helps.** Every plane isometry has a complex affine form, with z̄ exactly when it reverses orientation (our own). For z ↦ az + b, a = 1 gives a translation, and otherwise the fixed point b/(1 − a) is a rotation centre (our own). For z ↦ a z̄ + b, rotating the axes makes a = 1 (our own). Then the imaginary part of b places the mirror, and the real part of b is the glide, zero for a reflection (our own).

**Wikipedia:** [Euclidean plane isometry](https://en.wikipedia.org/wiki/Euclidean_plane_isometry). It says: “It can be shown that there are four types of Euclidean plane isometries.”

**Sources:** none listed.

### Discreteness gives wallpaper groups a lattice of periods

**Remember:** A wallpaper group is a discrete group of plane isometries with two independent translations, meaning nonzero translations all have length ≥ ε &gt; 0.

*Rules out counterexamples.* MSC 20H15 (Other geometric groups, including crystallographic groups). arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A wallpaper group is a discrete group of plane isometries that contains two independent translations. Discrete means the identity is isolated, so every nonzero translation vector has length at least some fixed ε &gt; 0.

**Problem.** The translation vectors of a wallpaper group form a lattice: all integer combinations of two independent period vectors.

**How the definition helps.** Discreteness leaves only finitely many periods in any bounded region, so there is a shortest period and a shortest period independent of it (our own). They form a basis: reducing any period by them to coefficients of size at most 1/2 leaves a shorter period, which must be zero (our own). Without discreteness, the translations could be all rational pairs, which form no lattice (our own).

**Wikipedia:** [Wallpaper group](https://en.wikipedia.org/wiki/Wallpaper_group). It says: “contains two linearly independent translations”

**Sources:** none listed.

### Orbifold feature costs reduce wallpaper classification to one sum

**Remember:** A wallpaper quotient’s orbifold signature scores handles 2, crosscaps or mirrors 1, order-n cones 1 − 1/n, and π/n mirror corners (1 − 1/n)/2.

*Makes the theorem clean to state or prove.* MSC 20H15 (Other geometric groups, including crystallographic groups). arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An orbifold signature lists the features of the quotient of the plane by a wallpaper group: handles, crosscaps, mirror boundaries, cone points and mirror corners. A handle costs 2, a crosscap or a mirror boundary costs 1, and an order-n cone point costs 1 − 1/n. A mirror corner of angle π/n costs half of that.

**Problem.** Up to affine equivalence, the 17 wallpaper groups correspond exactly to the orbifold signatures with total cost 2.

**How the definition helps.** The total cost is 2 minus the orbifold Euler characteristic (our own). The quotient by a wallpaper group is a compact flat orbifold, so its Euler characteristic is 0 and its cost is 2 (our own). Listing the signatures of cost 2 gives seven without mirrors and ten with mirrors (our own). The classification of flat two-dimensional orbifolds matches each signature with exactly one wallpaper group type (our own).

**Wikipedia:** [Orbifold notation](https://en.wikipedia.org/wiki/Orbifold_notation). It says: “the 17 wallpaper groups are exactly those with the sum of the feature values equal to 2.”

**Sources:**

- [John H. Conway and Daniel H. Huson, The Orbifold Notation for Two-Dimensional Groups, 2002, Table II](https://doi.org/10.1023/A:1015851621002)

### Orbit counting restricts the pole orders of finite rotation groups

**Remember:** For a finite group G of 3D origin rotations, a pole is a unit vector fixed by some nonidentity g ∈ G, with stabilizer the subgroup fixing it.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 20H15 (Other geometric groups, including crystallographic groups). arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let G be a finite group of rotations about the origin in three-space. A pole of G is a unit vector fixed by a nonidentity element of G. The stabilizer of a pole is the subgroup of elements that fix it.

**Problem.** For nontrivial G, take one pole from each orbit and list the stabilizer sizes in increasing order. The possibilities are (n,n), (2,2,n), (2,3,3), (2,3,4) and (2,3,5), with n ≥ 2.

**How the definition helps.** Each nonidentity rotation fixes exactly two poles, and a pole with stabilizer of size m has an orbit of \|G\|/m poles (our own). Counting pairs of a rotation and a pole it fixes in two ways gives 2(\|G\| − 1) = ∑ (\|G\|/m)(m − 1), summed over orbits (our own). Dividing by \|G\| gives a sum of terms 1 − 1/m equal to 2 − 2/\|G\|, which lies in \[1, 2) (our own). Each term lies in \[1/2, 1), so there are two or three orbits, and checking the cases gives the lists (our own).

**Paper or page:** [H113: Action](https://venhance.github.io/napkin/Napkin.pdf). It says: “There is a natural bijection between 𝒪 and left cosets.”

**Sources:** none listed.

### Rotation and reflection cosets classify finite plane point groups

**Remember:** A finite plane point group is a finite group of orthogonal plane maps, each a rotation about the origin or a reflection across a line through it.

*Makes the theorem clean to state or prove.* MSC 20H15 (Other geometric groups, including crystallographic groups). arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finite plane point group is a finite group of orthogonal maps of the plane. Each orthogonal map of the plane is a rotation about the origin or a reflection in a line through the origin (our own).

**Problem.** Every finite plane point group consists either of rotations generated by one rotation, or of these rotations and their products with one reflection. The latter groups are called dihedral.

**How the definition helps.** The theorem combines two facts: finite rotation groups are cyclic, and one reflection accounts for all the others (our own). The smallest positive angle generates every angle by division with remainder, and with no positive angle only the identity remains (our own). For reflections s and s′, the product ss′ is a rotation and s′ = s(ss′) (our own).

**nLab:** [dihedral group](https://ncatlab.org/nlab/show/dihedral+group). It says: “It may be defined as the symmetry group of a regular n-gon in the plane.”

**Sources:** none listed.

### Splitting the shift gives the screw axis of a motion

**Remember:** A screw displacement is a rotation about an axis line followed by a shift along that same line, where either angle or shift may be zero.

*Makes the theorem clean to state or prove.* MSC 20H15 (Other geometric groups, including crystallographic groups). arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A screw displacement is a rotation about a line, called the axis, followed by a shift along that line. The rotation angle or the shift may be zero.

**Problem.** Every orientation-preserving isometry of Euclidean three-space is a screw displacement.

**How the definition helps.** Write the motion as x ↦ Ax + b, and place the axis so that it absorbs the part of b perpendicular to it (our own). Euler’s theorem gives A an axis, and moving the axis by p adds (I − A)p to the shift (our own). For a nonzero angle, I − A is invertible on the perpendicular plane, and a zero angle leaves a translation along b (our own).

**Wikipedia:** [Chasles' theorem (kinematics)](https://en.wikipedia.org/wiki/Chasles%27_theorem_%28kinematics%29). It says: “The displacement D of the center of mass can be decomposed into components parallel and perpendicular to the axis.”

**Sources:** none listed.

### The lattice basis rules out fivefold wallpaper rotations

**Remember:** The translation lattice of a wallpaper pattern is all vectors shifting it onto itself, formed by integer combinations of two independent periods.

*Rules out counterexamples.* MSC 20H15 (Other geometric groups, including crystallographic groups). arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The translation lattice of a wallpaper pattern is the set of vectors that shift the pattern onto itself. It consists of the integer combinations of two independent periods.

**Problem.** Every rotation preserving a wallpaper pattern has order 1, 2, 3, 4 or 6.

**How the definition helps.** The linear part of any symmetry maps the translation lattice to itself, so in a lattice basis its matrix has integer entries (our own). The trace of an integer matrix is an integer, and the trace of a rotation by θ is 2 cos θ (our own). So 2 cos θ is −2, −1, 0, 1 or 2, which gives the orders 2, 3, 4, 6 and 1 (our own). A regular pentagon has a fivefold rotation only because it has no lattice of periods (our own).

**Wikipedia:** [Crystallographic restriction theorem](https://en.wikipedia.org/wiki/Crystallographic_restriction_theorem). It says: “In 2D and 3D every rotation is a planar rotation, and the trace is a function of the angle alone.”

**Sources:** none listed.

### The shortest period reduces frieze classification to seven cases

**Remember:** A frieze group is plane isometries preserving a horizontal line with single-period translations, its point group being linear parts reversing x, y, both, or neither.

*Makes the theorem clean to state or prove.* MSC 20H15 (Other geometric groups, including crystallographic groups). arXiv math.GR, math.MG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A frieze group is a group of plane isometries that preserves a horizontal line, with translations the integer multiples of one period. Its point group is the set of linear parts of its symmetries. It is a subgroup of the four maps that reverse x, y, both or neither.

**Problem.** There are exactly seven frieze group types up to a change of scale and Euclidean coordinates.

**How the definition helps.** A symmetry that reverses only y squares to a translation, so its horizontal shift is 0 or half a period, modulo whole periods (our own). So each point group gives one type per possible glide offset, which makes seven types (our own). The trivial, x-reversing and half-turn point groups have one type each, and the two containing the map that reverses only y have two each (our own). Moving the origin removes other offsets, and examples realize all seven (our own).

**Wikipedia:** [Frieze group](https://en.wikipedia.org/wiki/Frieze_group). It says: “There are seven frieze groups, listed in the summary table.”

**Sources:**

- [John H. Conway and Daniel H. Huson, The Orbifold Notation for Two-Dimensional Groups, 2002, Table IV](https://doi.org/10.1023/A:1015851621002)

### Divisibility makes abelian invariant factors unique

**Remember:** Invariant-factor form writes a finite abelian group as ℤ/d₁ ⊕ … ⊕ ℤ/dₖ with each dᵢ &gt; 1 and dᵢ dividing dᵢ₊₁.

*Rules out counterexamples.* MSC 20K01 (Finite abelian groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The invariant-factor form writes a finite abelian group as ℤ/d₁ ⊕ … ⊕ ℤ/dₖ, with every dᵢ &gt; 1 and each dᵢ dividing dᵢ₊₁.

**Problem.** Every finite abelian group has only one invariant-factor form: the orders d₁, …, dₖ are unique.

**How the definition helps.** Divisibility puts the largest power of each prime into dₖ, the next largest into dₖ₋₁, and so on (our own). So the dᵢ are a fixed regrouping of the prime-power factors, which are unique, and the Chinese remainder theorem does the regrouping (our own). Without divisibility, ℤ/6 is also ℤ/2 ⊕ ℤ/3, and with dᵢ = 1 allowed, trivial factors could appear anywhere (our own).

**Wikipedia:** [Finitely generated abelian group](https://en.wikipedia.org/wiki/Finitely_generated_abelian_group). It says: “are uniquely determined by G (here with a unique order).”

**Sources:** none listed.

### Prime-power torsion identifies the parts of a finite abelian group

**Remember:** For a prime p, the p-primary part of an abelian group is the set of all elements killed by some power of p.

*Makes the theorem clean to state or prove.* MSC 20K01 (Finite abelian groups), 20K10. arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a prime p, the p-primary part of an abelian group is the set of elements killed by some power of p.

**Problem.** A finite abelian group is the direct sum of its p-primary parts, over the primes p dividing its order. That is, each element is uniquely a sum of one element from each such part.

**How the definition helps.** Write the group order as n = pᵉ·mₚ with p not dividing mₚ. Each multiple mₚ·x lies in the p-primary part, since pᵉ kills it (our own). The cofactors mₚ have greatest common divisor 1, so Bézout splits each x into such multiples, one per part (our own). Multiplication by mₚ kills the other parts and is invertible on the p-primary part, which gives uniqueness (our own).

**Wikipedia:** [Torsion subgroup](https://en.wikipedia.org/wiki/Torsion_subgroup). It says: “the direct sum of its p-power torsion subgroups over all prime numbers p:”

**Sources:** none listed.

### Successive quotient sizes count cyclic factors

**Remember:** For a finite abelian p-group A with pʲA = {pʲx : x ∈ A}, the kth successive quotient for k ≥ 1 is pᵏ⁻¹A/pᵏA.

*True by definition.* MSC 20K01 (Finite abelian groups), 20K10. arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let A be a finite abelian p-group, and write pʲA for the set of all pʲx with x in A. For k ≥ 1, the kth successive quotient of A is pᵏ⁻¹A/pᵏA.

**Problem.** The sizes of the successive quotients of A determine the number of nontrivial cyclic factors of each order in a cyclic decomposition of A.

**How the definition helps.** A cyclic factor of order pᵉ adds a factor p to the sizes of the first e successive quotients only (our own). So if the kth successive quotient has size pᵈ, exactly d cyclic factors have order at least pᵏ (our own). The count for k minus the count for k + 1 is the number of factors of order exactly pᵏ. The structure theorem supplies the decomposition into cyclic factors.

**Wikipedia:** [Finitely generated abelian group](https://en.wikipedia.org/wiki/Finitely_generated_abelian_group). It says: “A primary cyclic group is one whose order is a power of a prime.”

**Paper or page:** [Theorem 2.4. (Fundamental theorem of finitely generated abelian groups)](https://venhance.github.io/napkin/Napkin.pdf). It says: “This decomposition is unique up to permutation”

**Sources:** none listed.

### The integer quotient model lists all subgroups of a cyclic group

**Remember:** The integer quotient model of a cyclic group of order n is ℤ/nℤ, the integers added modulo n, with nℤ the multiples of n.

*True by definition.* MSC 20K01 (Finite abelian groups), 20A05. arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The integer quotient model of a cyclic group of order n is ℤ/nℤ, the integers added modulo n. Here nℤ is the set of multiples of n.

**Problem.** For every positive divisor d of n, a cyclic group of order n has exactly one subgroup of order d. It has no other subgroups.

**How the definition helps.** The subgroups of ℤ/nℤ match the subgroups of ℤ containing nℤ, which are the sets dℤ for positive divisors d of n (our own). The subgroup that comes from dℤ has n/d elements, so each order has exactly one subgroup (our own). Division with remainder shows that every nonzero subgroup of ℤ is the set of multiples of its least positive member (our own). That member divides n when the subgroup contains nℤ (our own).

**nLab:** [cyclic group](https://ncatlab.org/nlab/show/cyclic+group). It says: “this is the subgroup generated by n/d”

**Paper or page:** [Bijection from Divisors to Subgroups of Cyclic Group](https://proofwiki.org/wiki/Bijection_from_Divisors_to_Subgroups_of_Cyclic_Group). It says: “Then ϕ is a bijection.”

**Sources:** none listed.

### The torsion subgroup leaves a torsion-free quotient

**Remember:** In an abelian group, the torsion subgroup is all elements with mx = 0 for some m ≥ 1, and a group is torsion-free when only 0 has finite order.

*Rules out counterexamples.* MSC 20K10 (Torsion groups, primary groups and generalized primary groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In an abelian group A, the torsion subgroup T is the set of elements of finite order. An element x has finite order if mx = 0 for some m ≥ 1. A group is torsion-free if 0 is its only element of finite order.

**Problem.** For every abelian group A, the quotient A/T is torsion-free.

**How the definition helps.** If m(x + T) = 0 in A/T, then mx has finite order, so x has finite order and lies in T (our own). Commutativity is what makes T a subgroup (our own). Among isometries of a line, two reflections have finite order, but their product is a translation of infinite order (our own).

**nLab:** [torsion subgroup](https://ncatlab.org/nlab/show/torsion+subgroup). It says: “is the subgroup of all those elements g ∈ G, which have finite order,”

**Sources:** none listed.

### Units modulo n are the automorphisms of a cyclic group

**Remember:** A unit modulo n is a residue in ℤ/nℤ with a multiplicative inverse, and a group automorphism is an invertible homomorphism from the group to itself.

*True by definition.* MSC 20K30 (Automorphisms, homomorphisms, endomorphisms, etc. for abelian groups), 20A05. arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A unit modulo n is a residue in ℤ/nℤ that has a multiplicative inverse. The units form a group under multiplication. An automorphism of a group is an invertible homomorphism from the group to itself.

**Problem.** The automorphism group of a cyclic group of order n is isomorphic to the multiplicative group of units modulo n.

**How the definition helps.** In the cyclic group ℤ/nℤ, every homomorphism to itself is multiplication by its value a at 1, and composition multiplies these values (our own). So these homomorphisms form the multiplicative monoid of ℤ/nℤ, whose invertible elements are the units (our own).

**Wikipedia:** [Cyclic group](https://en.wikipedia.org/wiki/Cyclic_group). It says: “This is the multiplicative group of units of the ring Z/nZ”

**Paper or page:** [Order of Automorphism Group of Cyclic Group](https://proofwiki.org/wiki/Order_of_Automorphism_Group_of_Cyclic_Group). It says: “order(Aut Cₙ) = ϕ(n)”

**Sources:** none listed.

### Requiring identity preservation makes monoid homomorphisms preserve invertibility

**Remember:** A monoid homomorphism preserves both products f(xy) = f(x)f(y) and identity f(1) = 1, whereas a semigroup homomorphism preserves only products.

*Rules out counterexamples.* MSC 20M10 (General structure theory for semigroups), 08A05. arXiv math.RA, math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A monoid homomorphism f preserves both the product and the identity: f(xy) = f(x)f(y) and f(1) = 1. A semigroup homomorphism needs only to preserve products.

**Problem.** A monoid homomorphism sends invertible elements to invertible elements, giving a map of their groups of units. A map that only preserves products need not do so.

**How the definition helps.** Applying f to xy = 1 = yx gives f(x)f(y) = 1 = f(y)f(x), so f(y) is the inverse of f(x). Without f(1) = 1 this fails (our own). The constant map to 0 on {0, 1} under multiplication preserves products but sends the unit 1 to 0 (our own).

**Wikipedia:** [Monoid](https://en.wikipedia.org/wiki/Monoid). It says: “Not every semigroup homomorphism between monoids is a monoid homomorphism, since it may not map the identity to the identity of the target monoid, even though the identity is the identity of the image of the homomorphism.”

**Sources:** none listed.

### Defining group completion by pairs makes embedding equivalent to cancellation

**Remember:** The group completion of a commutative monoid M adds pairs (a, b) componentwise, equating (a, b) and (c, d) when a + d + k = b + c + k for some k ∈ M.

*True by definition. Confidence: medium.* MSC 20M14 (Commutative semigroups), 19A99. arXiv math.GR, math.KT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The group completion of a commutative monoid M consists of formal differences a − b, written as pairs (a, b) and added componentwise. Two pairs (a, b) and (c, d) are equal when a + d + k = b + c + k for some k ∈ M.

**Problem.** A commutative monoid M maps to its group completion by a ↦ (a, 0). This map is injective exactly when M has cancellation, that is, a + k = b + k implies a = b.

**How the definition helps.** The classes of (a, 0) and (b, 0) agree exactly when a + k = b + k for some k ∈ M (our own). So the map is injective exactly when every such equation forces a = b, which is cancellation (our own).

**Wikipedia:** [Grothendieck group](https://en.wikipedia.org/wiki/Grothendieck_group). It says: “For a commutative monoid M, the map i : M → K is injective if and only if M has the cancellation property”

**Sources:** none listed.

### Heaps must be inhabited to have a structure group

**Remember:** A heap is a nonempty set with t(x,y,z) obeying t(x,x,y) = y = t(y,x,x) and t(t(a,b,c),d,e) = t(a,b,t(c,d,e)); a torsor is nonempty with a free transitive action.

*Rules out counterexamples.* MSC 20N10 (Ternary systems (heaps, semiheaps, heapoids, etc.)), 20J15. arXiv math.GR, math.CT. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A heap is a nonempty set with a ternary operation t(x, y, z), thought of as xy⁻¹z. It satisfies t(x, x, y) = y = t(y, x, x) and t(t(a, b, c), d, e) = t(a, b, t(c, d, e)) for all elements. A torsor for a group is a nonempty set on which the group acts freely and transitively.

**Problem.** Every heap is a torsor for a group, its structure group. Also, the category of heaps is equivalent to the category of pairs (G, H) of a group G and a G-torsor H.

**How the definition helps.** Choosing any point e makes t(x, e, y) a group product, and the translations z ↦ t(a, b, z) act freely and transitively (our own). A torsor gives back t(a, b, c) = gc, where g is the group element with gb = a (our own). Heap maps carry translations to translations, so they match equivariant maps along group homomorphisms (our own). The empty set satisfies the laws but is a torsor for no group, so nonemptiness is needed (our own).

**nLab:** [heap](https://ncatlab.org/nlab/show/heap), [torsor](https://ncatlab.org/nlab/show/torsor). It says: “However, in this case, some of the above theorems relating heaps to groups break down.”

**Sources:**

- [Thomas Booker, Ross Street, Torsors, herds and flocks, Journal of Algebra 330 (2011) 346–374, arXiv:0912.4551](https://arxiv.org/abs/0912.4551)
- [Peter T. Johnstone, The 'closed subgroup theorem' for localic herds and pregroupoids, Journal of Pure and Applied Algebra 70 (1991) 97–106](https://doi.org/10.1016/0022-4049(91)90010-y)

### Subgroup marks determine finite actions

**Remember:** A G-set is a set with a G-action, and the mark of a subgroup H on a finite G-set X is how many points of X are fixed by all of H.

*True by definition.* MSC 20B05 (General theory for finite permutation groups), 19A22. arXiv math.GR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A G-set is a set with an action of the group G. The mark of a subgroup H on a finite G-set X is the number of points of X fixed by every element of H.

**Problem.** Two finite sets with an action of a finite group G are isomorphic as G-sets if all their marks agree.

**How the definition helps.** Marks give the number of orbits of each type, and a finite G-set is the disjoint union of its orbits. An orbit G/K has nonzero H-mark exactly when H is conjugate into K (our own). So take the conjugacy classes of subgroups H from largest to smallest, and subtract the H-mark of the orbits with larger stabilizers already counted (our own). What remains comes only from orbits of type G/H, each contributing the positive number \|N<sub>G</sub>(H)/H\| (our own).

**nLab:** [table of marks](https://ncatlab.org/nlab/show/table+of+marks). It says: “Hence any two finite G-sets are isomorphic precisely if they have the same Burnside marks”

**Wikipedia:** [Burnside ring](https://en.wikipedia.org/wiki/Burnside_ring). It says: “if H is not conjugate to a subgroup of K then m(K, H) = 0.”

**Sources:**

- [L. Solomon, The Burnside algebra of a finite group, 1967](https://doi.org/10.1016/S0021-9800(67)80064-4)

### Irreducible pieces of a representation do not depend on the chain that finds them

**Remember:** A linear G-action on V is irreducible if nonzero with only 0 and V preserved, and a composition series is a preserved chain from 0 to V with irreducible quotients.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 20C05 (Group rings of finite groups and their modules (group-theoretic aspects)), 16D60. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A representation of a group is a vector space with a linear action of the group. It is irreducible if it is not zero and the only subspaces preserved by every group element are zero and the whole space. For infinite-dimensional representations, such as those of the Langlands programme, one asks this only of closed preserved subspaces. A composition series of a representation V is a chain of preserved subspaces from zero up to V in which each quotient of one subspace by the one before it is irreducible.

**Problem.** Every finite-dimensional representation has a composition series. Any two composition series have the same length and the same irreducible quotients up to isomorphism and order, counted with multiplicity. This is the Jordan–Hölder theorem.

**How the definition helps.** The definition gives the pieces that the theorem counts. A nonzero preserved subspace of least dimension is irreducible, and induction on the dimension builds the chain (our own). Uniqueness is proved by comparing two chains through their intersections (our own). The condition that an irreducible representation is not zero is needed, or zero quotients could be added to any chain (our own). The theorem does not need the representation to be a direct sum of irreducible ones. The invertible upper triangular 2 × 2 matrices acting on the plane preserve the line of e<sub>1</sub>, with a quotient line and no preserved complement (our own).

**Wikipedia:** [Composition series](https://en.wikipedia.org/wiki/Composition_series), [Irreducible representation](https://en.wikipedia.org/wiki/Irreducible_representation). It says: “the isomorphism classes of simple pieces (although, perhaps, not their location in the composition series in question) and their multiplicities are uniquely determined”

**Sources:** none listed.

### Mackey functors defined on spans have the double coset formula built in

**Remember:** A Mackey functor maps finite G-set spans A ← U → B, composed by pullback, to an additive category, sending finite disjoint unions to products.

*True by definition. Confidence: medium.* MSC 20C05 (Group rings of finite groups and their modules (group-theoretic aspects)), 18B10, 55N91. arXiv math.RT, math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a finite group G, a span of finite G-sets is a pair of G-maps A ← U → B. The span category has finite G-sets as objects and isomorphism classes of spans as arrows, composed by pullback. A Mackey functor is a functor from the span category to an additive category that takes finite disjoint unions to products.

**Problem.** In a Mackey functor with J,K ≤ H, restriction to J after transfer from K sums one term per double coset JxK in H. Each term restricts to K ∩ x⁻¹Jx, conjugates by x, and transfers from J ∩ xKx⁻¹ to J.

**How the definition helps.** Restriction and transfer come from the spans with one leg the identity, so the double coset formula is their pullback, split into orbits (our own). The fiber product of G/J and G/K over G/H has one orbit for each double coset JxK in H, with stabilizer J ∩ xKx⁻¹ (our own). Each orbit is a span that factors as restriction, conjugation by x and transfer, and additivity sums them (our own).

**nLab:** [Mackey functor](https://ncatlab.org/nlab/show/Mackey+functor). It says: “writing Rᴴⱼ for the contravariant effect of in inclusion J ⊂ H and Iᴴⱼ for the covariant effect, M satisfies the double coset formula”

**Sources:**

- [H. Lindner, A remark on Mackey-functors, Manuscripta Mathematica 18 (1976) 273–278](https://doi.org/10.1007/BF01245921)
- [C. Barwick, Spectral Mackey functors and equivariant algebraic K-theory (I), Advances in Mathematics 304 (2017) 646–727, arXiv:1404.0108](https://arxiv.org/abs/1404.0108)
- [B. Guillou, J. P. May, Models of G-spectra as presheaves of spectra, arXiv:1110.3571 (2011)](https://arxiv.org/abs/1110.3571)

### Defining Temperley–Lieb algebras by planar diagrams makes their dimension Catalan

**Remember:** The Temperley–Lieb algebra TLₙ(δ) has noncrossing pairings of n and n opposite rectangle points as basis, multiplied by stacking with each loop replaced by δ.

*True by definition.* MSC 20C08 (Hecke algebras and their representations), 05A15. arXiv math.QA, math.CO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Fix a field k and δ ∈ k. The Temperley–Lieb algebra TLₙ(δ) has as basis the noncrossing pairings of 2n points, n on each of two opposite sides of a rectangle. Multiply by stacking rectangles and replacing each closed loop by a factor δ.

**Problem.** The Temperley–Lieb algebra TLₙ(δ) has dimension equal to the nth Catalan number (2n)!/(n!(n + 1)!).

**How the definition helps.** With this basis, the dimension is the number of noncrossing pairings of 2n points, which is the nth Catalan number (our own). Splitting at the partner of the first point gives the Catalan recurrence (our own). The work moves to the theorem that this diagram algebra equals the algebra given by the usual generators and relations.

**Wikipedia:** [Temperley–Lieb algebra](https://en.wikipedia.org/wiki/Temperley%E2%80%93Lieb_algebra). It says: “the vector space over noncrossing pairings of 2n points on two opposite sides of a rectangle”

**Sources:**

- [Presentations for Temperley-Lieb algebras](https://arxiv.org/abs/2101.02862v2)

### Endomorphisms make Hecke algebra multiplication associative

**Remember:** For a subgroup K of a finite group G, the Hecke algebra is the G-equivariant linear self-maps of the coset space k\[G/K\] under composition.

*True by definition. Confidence: medium.* MSC 20C08 (Hecke algebras and their representations). arXiv math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a subgroup K of a finite group G, the Hecke algebra is the set of G-equivariant linear self-maps of k\[G/K\], multiplied by composition. Here k is a field, and k\[G/K\] has the left cosets of K as basis, permuted by G.

**Problem.** The Hecke algebra is an associative unital algebra over k. It has a basis indexed by the double cosets KgK.

**How the definition helps.** Composition of maps is associative and has the identity as unit (our own). An equivariant map is a matrix on cosets whose entry at (xK, yK) depends only on Kx⁻¹yK, so double cosets index a basis (our own). In the function model, associativity instead needs two iterated convolution sums (our own).

**nLab:** [Hecke algebra](https://ncatlab.org/nlab/show/Hecke+algebra). It says: “Typically the term refers to an algebra which is the endomorphisms of a permutation representation of a topological group”

**Wikipedia:** [Hecke algebra of a pair](https://en.wikipedia.org/wiki/Hecke_algebra_of_a_pair). It says: “When G is a finite group and K is any subgroup of G, then the Hecke algebra is spanned by double cosets of K\\G/K.”

**Sources:** none listed.

### Hecke algebra commutativity detects repeated representations

**Remember:** For a subgroup K of a finite group G, the Hecke algebra is the linear self-maps of the left-coset space ℂ\[G/K\] that commute with G.

*True by definition.* MSC 20C08 (Hecke algebras and their representations), 20C15. arXiv math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let K be a subgroup of a finite group G, and let G permute the basis of left cosets of ℂ\[G/K\]. The Hecke algebra is the algebra of linear self-maps of ℂ\[G/K\] that commute with G.

**Problem.** The Hecke algebra is commutative exactly when each irreducible representation occurs at most once in ℂ\[G/K\]. This is the criterion for a Gelfand pair.

**How the definition helps.** The Hecke algebra is a product of full m × m matrix algebras, one for each irreducible that occurs m times in ℂ\[G/K\] (our own). A product of matrix algebras is commutative exactly when every matrix size is 1 (our own). The sizes are the multiplicities, because Maschke’s theorem splits ℂ\[G/K\] into irreducibles and Schur’s lemma allows no nonzero maps between different types (our own).

**Wikipedia:** [Gelfand pair](https://en.wikipedia.org/wiki/Gelfand_pair). It says: “The centralizer algebra (Schur algebra) of the permutation representation is commutative.”

**Sources:** none listed.

### Central characters make normalized class values algebraic integers

**Remember:** The central character of an irreducible complex representation V of a finite group G is the ring map sending each central element of ℂ\[G\] to its scalar on V.

*True by definition. Confidence: medium.* MSC 20C15 (Ordinary representations and characters), 16S34. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let V be an irreducible complex representation of a finite group G. By Schur’s lemma, every central element of the group algebra ℂ\[G\] acts on V as a scalar. The central character of V is the resulting ring map ω from the centre of ℂ\[G\] to ℂ.

**Problem.** Let G be a finite group, V an irreducible complex representation and χ its character. For x in G with h conjugates, h·χ(x)/χ(1) is an algebraic integer, a root of a monic polynomial with integer coefficients.

**How the definition helps.** The class sum of x, the sum of its h conjugates, is central, and taking traces shows that ω sends it to h·χ(x)/χ(1) (our own). A class sum is a root of a monic integer polynomial, and a ring map keeps it one (our own). Multiplication by a class sum is an integer matrix on the class sums, so its characteristic polynomial kills the class sum (our own).

**Wikipedia:** [Character theory](https://en.wikipedia.org/wiki/Character_theory). It says: “If F = ℂ and χ is irreducible, then \[G:C<sub>G</sub>(x)\]\\frac{\\chi(x)}{\\chi(1)} is an algebraic integer for all x in G.”

**Sources:** none listed.

### Multiplicity-free restriction passes upward

**Remember:** For a subgroup H of a finite group G, (G, H) is a strong Gelfand pair when the elements of ℂ\[G\] commuting with H form a commutative algebra A<sub>H</sub>.

*True by definition.* MSC 20C15 (Ordinary representations and characters), 43A90. arXiv math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let H be a subgroup of a finite group G. The centralizer algebra A<sub>H</sub> is the set of elements of the group algebra ℂ\[G\] that commute with H. The pair (G, H) is a strong Gelfand pair when A<sub>H</sub> is commutative.

**Problem.** If a finite group forms a strong Gelfand pair with a subgroup, it also does so with each intermediate subgroup.

**How the definition helps.** For K ≤ H, an element that commutes with H commutes with K, so A<sub>H</sub> is a subalgebra of the commutative algebra A<sub>K</sub> (our own). Schur’s lemma and the matrix-block decomposition of ℂ\[G\] show this definition agrees with multiplicity-free restriction (our own).

**Paper or page:** [Strong Gelfand pairs of the sporadic groups and their extensions](https://arxiv.org/abs/2510.25790). It says: “Suppose K ≤ H ≤ G are groups. If (G, H) is not a strong Gelfand pair, then neither is (G, K).”

**Sources:** none listed.

### Strong Gelfand pairs survive quotients

**Remember:** A finite group G and subgroup H form a strong Gelfand pair when every irreducible complex representation of G restricts to H without repeated irreducible summands.

*True by definition.* MSC 20C15 (Ordinary representations and characters), 43A90. arXiv math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let H be a subgroup of a finite group G. The pair (G, H) is a strong Gelfand pair if each irreducible complex representation of G restricts to H without repeated irreducible summands.

**Problem.** Let (G, H) be a strong Gelfand pair and N a normal subgroup of G contained in H. Then (G/N, H/N) is a strong Gelfand pair.

**How the definition helps.** An irreducible representation of G/N stays irreducible when pulled back to G (our own). N acts trivially on it, so its restriction to H decomposes exactly as its restriction to H/N does (our own). A repeated summand for (G/N, H/N) would therefore be a repeated summand for (G, H) (our own).

**Paper or page:** [Almost Commutative Terwilliger Algebras II: Strong Gelfand Pairs](https://arxiv.org/abs/2509.16174). It says: “Suppose N ≤ H ≤ G with N ◁ G. If (G,H) is a SGP, then (G/N,H/N) is a SGP.”

**Sources:** none listed.

### Virtual representations let Brauer write every representation from one-dimensional ones

**Remember:** The representation ring of a finite group consists of formal differences \[V\] − \[W\] of finite-dimensional complex representations, with direct sum and tensor product.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 20C15 (Ordinary representations and characters). arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The representation ring of a finite group consists of formal differences \[V\] − \[W\] of finite-dimensional complex representations. Addition is direct sum and the product is tensor product, so elements are integer combinations with possibly negative coefficients.

**Problem.** In the representation ring, every finite-dimensional complex representation of a finite group is an integer combination of representations induced from one-dimensional subgroup representations.

**How the definition helps.** Formal differences make room for the negative coefficients that Brauer’s formula needs (our own). Brauer’s induction theorem then says that representations induced from one-dimensional representations of subgroups span the representation ring over ℤ (our own).

**nLab:** [Brauer induction theorem](https://ncatlab.org/nlab/show/Brauer+induction+theorem). It says: “finite-dimensional linear representations V of a finite group G all arise as virtual combinations of induced representations … of just 1-dimensional representations”

**Sources:**

- [Brauer, R. (1947). On Artin's L-series with general group characters. Annals of Mathematics 48.](https://doi.org/10.2307/1969183)

### Brauer characters lift eigenvalues to complex numbers in characteristic p

**Remember:** In characteristic p over an algebraically closed field, a Brauer character maps each element of order prime to p to the sum of its eigenvalues lifted to complex roots of unity.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 20C20 (Modular representations and characters). arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let F be an algebraically closed field of characteristic p. A fixed group isomorphism lifts each root of unity of F to a complex root of unity of order prime to p. The Brauer character of a representation over F sends each element of order prime to p to the sum of its lifted eigenvalues.

**Problem.** For a finite-dimensional representation of a finite group over F, its Brauer character determines its composition factors with multiplicity. On elements of order prime to p, each ordinary irreducible character is a unique nonnegative integer combination of irreducible Brauer characters.

**How the definition helps.** Lifted eigenvalues add as complex numbers, so the Brauer character is additive on short exact sequences and sums the characters of the composition factors (our own). Brauer’s linear independence of the irreducible Brauer characters makes the multiplicities recoverable (our own). Reducing an invariant lattice of an ordinary representation gives a representation with the same character on prime-to-p elements, whose composition multiplicities are the coefficients (our own).

**Wikipedia:** [Modular representation theory](https://en.wikipedia.org/wiki/Modular_representation_theory). It says: “the Brauer character of a representation assigns to each group element of order coprime to p the sum of complex roots of unity corresponding to the eigenvalues (including multiplicities) of that element in the given representation.”

**Sources:**

- [Brauer, R., Nesbitt, C. (1941). On the modular characters of groups. Annals of Mathematics 42.](https://doi.org/10.2307/1968918)

### The Brauer lift of a representation over a field with q elements is fixed by the q-th Adams operation

**Remember:** The Brauer lift of an 𝔽<sub>q</sub>-representation ρ sums injective homomorphism lifts θ(λᵢ) of ρ(g)’s eigenvalues to complex roots of unity; the Adams operation ψ<sup>k</sup> maps f to g ↦ f(g<sup>k</sup>).

*True by definition. Confidence: medium.* MSC 20C20 (Modular representations and characters), 19L20, 19D06. arXiv math.RT, math.KT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let q be a power of a prime, and let K be an algebraic closure of 𝔽<sub>q</sub>. Fix a one-to-one homomorphism θ from the nonzero elements of K to the complex roots of unity. Let ρ be a representation of a finite group G by n × n matrices over 𝔽<sub>q</sub>. Its Brauer lift is the function χ on G with χ(g) = θ(λ₁) + … + θ(λₙ), where λ₁, …, λₙ are the eigenvalues of ρ(g) in K. The Adams operation ψ<sup>k</sup> sends a function f on G to the function g ↦ f(g<sup>k</sup>).

**Problem.** The Brauer lift χ is a virtual character of G, that is, an integer combination of characters of complex representations (Green). It satisfies ψ<sup>q</sup> χ = χ: χ(g<sup>q</sup>) = χ(g) for every g. Example: GL₂(𝔽₂) is the symmetric group S₃. For its own 2 × 2 matrices, χ is 2 on the identity and on the elements of order 2, and −1 on the elements of order 3. So χ = 1 + σ − ε, where σ is the irreducible character of degree 2 and ε is the sign.

**How the definition helps.** The rule ψ<sup>q</sup> χ = χ is immediate from the definition. The characteristic polynomial of ρ(g) has coefficients in 𝔽<sub>q</sub>, so λ ↦ λ<sup>q</sup> permutes its roots with their multiplicities. So the eigenvalues of ρ(g<sup>q</sup>) are those of ρ(g) in another order (our own argument). The work is Green's theorem that χ is a virtual character. Quillen used both facts. The Brauer lift gives a map from the classifying space of GLₙ(𝔽<sub>q</sub>) to the homotopy fixed points of ψ<sup>q</sup> on the space BU of complex K-theory, and from this map he computed the K-groups of 𝔽<sub>q</sub>.

**Wikipedia:** [Modular representation theory](https://en.wikipedia.org/wiki/Modular_representation_theory), [Adams operation](https://en.wikipedia.org/wiki/Adams_operation). It says: “Once a choice of such a bijection is fixed, the Brauer character of a representation assigns to each group element of order coprime to p the sum of complex roots of unity corresponding to the eigenvalues (including multiplicities) of that element in the given representation.”

**Sources:**

- [J. A. Green, The characters of the finite general linear groups, Trans. Amer. Math. Soc. 80 (1955), 402–447](https://doi.org/10.1090/S0002-9947-1955-0072878-2)
- [D. Quillen, On the cohomology and K-theory of the general linear groups over a finite field, Ann. of Math. 96 (1972), 552–586](https://doi.org/10.2307/1970825)

### Projective representations become ordinary ones on a central extension

**Remember:** A projective representation of G on V ≠ 0 maps G to GL(V) modulo nonzero scalars, and a central extension is a surjection E → G with kernel in the centre of E.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 20C25 (Projective representations and multipliers), 20E22. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A projective representation of G on a nonzero vector space V over F is a homomorphism ρ from G to GL(V) modulo nonzero scalars. So each ρ(g) is a matrix known only up to a scalar factor. A central extension of G is a surjection E → G with kernel in the centre of E, which can absorb those scalars (our own).

**Problem.** Every projective representation of G is the image of an ordinary linear representation of some central extension of G. Whether it lifts to G itself is measured by a class in the second cohomology group H²(G, F\*).

**How the definition helps.** The pairs (g, A), with A a matrix for ρ(g), form a central extension of G by F\* (our own). The map (g, A) ↦ A is a linear representation of this extension that lifts ρ (our own). Representatives L(g) satisfy L(g)L(h) = c(g, h)L(gh) with c a 2-cocycle, and rescaling them changes c by a coboundary (our own). So ρ lifts to G exactly when the class of c in H²(G, F\*) is zero (our own).

**Wikipedia:** [Projective representation](https://en.wikipedia.org/wiki/Projective_representation). It says: “However, one can lift a projective representation ρ of G to a linear representation of a different group H, which will be a central extension of G.”

**Sources:**

- [Schur, I. (1904). Über die Darstellung der endlichen Gruppen durch gebrochen lineare Substitutionen. Journal für die reine und angewandte Mathematik 127.](https://doi.org/10.1515/crll.1904.127.20)

### Defining the Steinberg module as top homology of the building makes its degree the p-part of the group order

**Remember:** For a rank-n finite group G of Lie type, the Steinberg module is the top reduced homology H̃<sub>n−1</sub>(Δ; ℂ) of its (n − 1)-dimensional spherical building Δ under the G-action.

*True by definition. Confidence: medium.* MSC 20C33 (Representations of finite groups of Lie type), 51E24, 20E42. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let G be a finite group of Lie type of rank n over a field of characteristic p, and let Δ be its spherical building, a simplicial complex of dimension n − 1 on which G acts and whose top simplices are called chambers. The Steinberg module of G is the top reduced homology group H̃<sub>n−1</sub>(Δ; ℂ), with the action of G that comes from its action on Δ.

**Problem.** The Steinberg module is a representation of G whose dimension is the largest power of p that divides \|G\|.

**How the definition helps.** G acts on the building, so it acts on the homology, and the representation needs no further construction (our own). By the Solomon–Tits theorem, Δ has the homotopy type of a wedge of (n−1)-spheres, one for each chamber opposite a fixed chamber C, so the dimension is the number of these chambers (our own). The unipotent radical U of the stabilizer of C acts simply transitively on them, and U is a Sylow p-subgroup of G, so the dimension is \|U\| (our own). The work went into the Solomon–Tits theorem, which also shows that this module has the character of the representation that Steinberg first built.

**Wikipedia:** [Steinberg representation](https://en.wikipedia.org/wiki/Steinberg_representation), [Building (mathematics)](https://en.wikipedia.org/wiki/Building_%28mathematics%29). It says: “Over a finite field of characteristic p, the Steinberg representation has degree equal to the largest power of p dividing the order of the group.”

**Sources:**

- [P. Abramenko and K. S. Brown, Buildings: Theory and Applications, Graduate Texts in Mathematics 248, Springer, 2008](https://doi.org/10.1007/978-0-387-78835-7)
- [C. Ku, A new proof of the Solomon–Tits theorem, Proceedings of the American Mathematical Society 126 (1998), 1941–1944](https://doi.org/10.1090/S0002-9939-98-04453-0)

### The generalized Fitting subgroup always contains its own centralizer

**Remember:** The generalized Fitting subgroup F\*(G) of a finite group G is generated by its largest normal nilpotent subgroup F(G) and all perfect subnormal L with L/Z(L) nonabelian simple.

*Makes the theorem clean to state or prove.* MSC 20D25 (Special subgroups (Frattini, Fitting, etc.)), 20D35. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a finite group G, the generalized Fitting subgroup F\*(G) is generated by F(G), the largest normal nilpotent subgroup, and all components. A component is a subnormal subgroup L that is perfect, meaning L equals its commutator subgroup, with L/Z(L) nonabelian simple. Subnormal means that a chain of subgroups, each normal in the next, runs from L to G.

**Problem.** For every finite group G, the centralizer of F\*(G) lies inside F\*(G). So G modulo the center of F\*(G) embeds in the automorphism group of F\*(G), and only finitely many groups have a given F\*(G).

**How the definition helps.** Adding components makes C<sub>G</sub>(F\*(G)) ≤ F\*(G) true for every finite group, even a simple one with F(G) = 1 (our own). The centralizer is then Z(F\*(G)), so conjugation embeds G/Z(F\*(G)) in Aut(F\*(G)) (our own). This bounds \|G\| in terms of F\*(G), which leaves finitely many groups (our own).

**Wikipedia:** [Fitting subgroup](https://en.wikipedia.org/wiki/Fitting_subgroup), [Quasisimple group](https://en.wikipedia.org/wiki/Quasisimple_group). It says: “More generally, if G is a finite group, then the generalized Fitting subgroup contains its own centralizer.”

**Sources:**

- [H. Bender, On groups with abelian Sylow 2-subgroups, Mathematische Zeitschrift 117 (1970) 164–176](https://doi.org/10.1007/BF01109839)

### Completing a Stallings graph to a covering proves Marshall Hall's theorem

**Remember:** A finite X-labelled folded graph acts as one partial injection per letter on a finite vertex set, covering the one-vertex X-loop graph exactly when each is a permutation.

*True by definition. Confidence: medium.* MSC 20E05 (Free nonabelian groups), 20E26, 57M10. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finite folded graph labelled by X is the same thing as a finite set of vertices with one partial injection for each letter x in X: the edges labelled x send some vertices to distinct vertices. The Stallings graph of a finitely generated subgroup H of F(X) is such a graph. It is a finite covering of the graph with one vertex and one loop for each letter exactly when every partial injection is a permutation.

**Problem.** (Marshall Hall) Every finitely generated subgroup H of a free group F of finite rank is a free factor of a subgroup of finite index in F. Moreover, free groups are subgroup separable: every finitely generated subgroup is an intersection of subgroups of finite index.

**How the definition helps.** Every partial injection of a finite set extends to a permutation of the same set, and extending each one adds edges until the Stallings graph is a finite covering, whose group K has finite index (our own). A spanning tree of the Stallings graph is still a spanning tree of the covering, so a free basis of H is part of a free basis of K (our own). For separability, given g outside H, first attach the path that reads g, which does not return to the base vertex, and then complete, so that K does not contain g (our own). The work moves into the correspondence between finite coverings and subgroups of finite index.

**Wikipedia:** [John R. Stallings](https://en.wikipedia.org/wiki/John_R._Stallings). It says: “Most classical results regarding subgroups of free groups acquired simple and straightforward proofs in this set-up”

**Sources:**

- [M. Hall, Coset representations in free groups, Transactions of the American Mathematical Society 67 (1949), 421–432](https://doi.org/10.1090/S0002-9947-1949-0032642-4)
- [J. R. Stallings, Topology of finite graphs, Inventiones Mathematicae 71 (1983), 551–565](https://doi.org/10.1007/BF02095993)

### Nielsen-reduced generating sets limit cancellation and so are free bases

**Remember:** In a free group, U with no inverse pairs is Nielsen-reduced when u, v, w ∈ U ∪ U⁻¹ have u ≠ 1, \|uv\| ≥ max(\|u\|, \|v\|) if uv ≠ 1, and \|uvw\| &gt; \|u\| − \|v\| + \|w\| if uv, vw ≠ 1.

*True by definition.* MSC 20E05 (Free nonabelian groups), 20F05. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let \|w\| be the length of the reduced word w in a free group. A set U with no two elements inverse to each other is Nielsen-reduced if for all u, v, w in U ∪ U<sup>-1</sup>: (N0) u ≠ 1; (N1) if uv ≠ 1 then \|uv\| ≥ \|u\| and \|uv\| ≥ \|v\|; (N2) if uv ≠ 1 and vw ≠ 1 then \|uvw\| &gt; \|u\| − \|v\| + \|w\|.

**Problem.** A Nielsen-reduced set U is a free basis of the subgroup that it generates. In fact, every product u<sub>1</sub> ⋯ u<sub>k</sub> of elements of U ∪ U<sup>-1</sup> in which no u<sub>i</sub> u<sub>i+1</sub> equals 1 has reduced length at least k, so it is not 1.

**How the definition helps.** The conditions are chosen to limit cancellation: (N1) says that a product cancels at most half of each factor, and (N2) covers the case where exactly half is cancelled on both sides, so each factor keeps at least one letter in the reduced word. The work moves into Nielsen's reduction: every finite generating set of a subgroup can be changed into a Nielsen-reduced one by Nielsen transformations (invert an element, multiply one element by another, delete 1). A failure of (N1) allows a move that shortens the set, and a failure of (N2) needs a finer ordering of words. This proves that finitely generated subgroups of free groups are free, and the same method shows that Nielsen transformations generate Aut(F<sub>n</sub>).

**Wikipedia:** [Nielsen transformation](https://en.wikipedia.org/wiki/Nielsen_transformation). It says: “a Nielsen reduced generating set is a free basis for the subgroup, so the subgroup is free”

**Sources:**

- [R. C. Lyndon and P. E. Schupp, Combinatorial Group Theory, Springer (1977; Classics in Mathematics reprint 2001), Chapter I.2](https://doi.org/10.1007/978-3-642-61896-3)

### Products of Stallings graphs make intersections of finitely generated subgroups finitely generated

**Remember:** The product of two X-labelled graphs pairs vertices (u, v) and adds an x-edge (u, v) → (u′, v′) whenever both factors have x-edges u → u′ and v → v′.

*True by definition.* MSC 20E05 (Free nonabelian groups), 20E07. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The product of two graphs with edges labelled by X has as vertices the pairs (u, v) of one vertex from each graph. It has an edge labelled x from (u, v) to (u′, v′) whenever the first graph has an edge labelled x from u to u′ and the second has one from v to v′. It is applied to Stallings graphs: the Stallings graph of a finitely generated subgroup H of F(X) is a finite graph, with at most one edge of each label leaving and entering each vertex, whose reduced closed paths at a base vertex read exactly the reduced words in H.

**Problem.** In a free group, the intersection of two finitely generated subgroups is finitely generated (Howson's theorem). That is, free groups have the Howson property.

**How the definition helps.** A word labels a closed path at the pair of base vertices in the product exactly when it labels closed paths at the base vertices of both graphs. So in the product of the Stallings graphs of H and K, the reduced closed paths at the base pair read exactly H ∩ K (our own). The product of two finite graphs is finite, so H ∩ K has finite rank (our own). The work moves into the theorem that a Stallings graph reads its subgroup exactly.

**Wikipedia:** [Howson property](https://en.wikipedia.org/wiki/Howson_property), [John R. Stallings](https://en.wikipedia.org/wiki/John_R._Stallings). It says: “The property is named after Albert G. Howson who in a 1954 paper established that free groups have this property.”

**Sources:**

- [A. G. Howson, On the intersection of finitely generated free groups, Journal of the London Mathematical Society 29 (1954), 428–434](https://doi.org/10.1112/jlms/s1-29.4.428)
- [J. R. Stallings, Topology of finite graphs, Inventiones Mathematicae 71 (1983), 551–565](https://doi.org/10.1007/BF02095993)

### Reduced words define free products, so ping-pong shows two integer matrices generate a free group

**Remember:** Subgroups H<sub>1</sub>, …, H<sub>k</sub> of G generate their free product when no nonempty product h<sub>1</sub>⋯h<sub>m</sub> with h<sub>i</sub> ≠ 1 and consecutive factors in different H<sub>j</sub> equals 1.

*True by definition.* MSC 20E05 (Free nonabelian groups), 20E06. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Subgroups H<sub>1</sub>, …, H<sub>k</sub> of a group G generate their free product in G when no reduced word is the identity of G. A reduced word is a nonempty product h<sub>1</sub> h<sub>2</sub> ⋯ h<sub>m</sub> in which every h<sub>i</sub> ≠ 1 lies in one of the subgroups and consecutive h<sub>i</sub> lie in different subgroups.

**Problem.** Ping-pong lemma: let G act on a set X, and let H<sub>1</sub> and H<sub>2</sub> be subgroups, one of them with more than 2 elements, with disjoint nonempty subsets X<sub>1</sub> and X<sub>2</sub> of X such that every h ≠ 1 in H<sub>1</sub> maps X<sub>2</sub> into X<sub>1</sub> and every h ≠ 1 in H<sub>2</sub> maps X<sub>1</sub> into X<sub>2</sub>; then H<sub>1</sub> and H<sub>2</sub> generate their free product. For example, the matrices A with rows (1, 2), (0, 1) and B with rows (1, 0), (2, 1) generate a free subgroup of rank 2 of SL<sub>2</sub>(ℤ).

**How the definition helps.** The definition asks only that reduced words are not the identity, and the sets show this: a reduced word that begins and ends in H<sub>1</sub> carries X<sub>2</sub> into X<sub>1</sub> step by step, so it is not the identity, and every other reduced word is conjugate to one of this form. For the matrices, take X<sub>1</sub> = {(x, y) : \|x\| &gt; \|y\|} and X<sub>2</sub> = {(x, y) : \|x\| &lt; \|y\|} in ℝ<sup>2</sup>; every A<sup>n</sup> with n ≠ 0 maps X<sub>2</sub> into X<sub>1</sub>, since \|x + 2ny\| &gt; \|y\| when \|x\| &lt; \|y\|, and every B<sup>n</sup> with n ≠ 0 maps X<sub>1</sub> into X<sub>2</sub>. With the definition of a free product by maps out, one would have to build homomorphisms out of the subgroup instead (our own). The work moves into the normal form theorem, which says that the reduced-word definition agrees with the definition by maps out.

**Wikipedia:** [Ping-pong lemma](https://en.wikipedia.org/wiki/Ping-pong_lemma). It says: “By the definition of free product, it suffices to check that a given (nonempty) reduced word represents a nontrivial element of G.”

**Sources:**

- [J. Tits, Free subgroups in linear groups, Journal of Algebra 20 (1972), 250–270](https://doi.org/10.1016/0021-8693(72)90058-0)

### Stallings graphs detect finite index and count it in vertices

**Remember:** The Schreier coset graph of H in F(X) has vertices Hg and x-edges Hg → Hgx; for finitely generated H, its Stallings graph is the finite subgraph of reduced closed paths at H.

*True by definition. Confidence: medium.* MSC 20E05 (Free nonabelian groups), 20E07, 05C25. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Schreier coset graph of a subgroup H of the free group F(X) has the cosets Hg as vertices and an edge labelled x from Hg to Hgx for each letter x in X. The Stallings graph of a finitely generated subgroup H is the finite subgraph formed by the reduced closed paths at the base coset H.

**Problem.** Let X be finite and let H be a finitely generated subgroup of F(X). Then H has finite index exactly when every vertex of its Stallings graph has, for each letter x, one incoming and one outgoing edge labelled x, and in that case the index of H is the number of vertices.

**How the definition helps.** The index is the number of vertices of the Schreier graph, so the question is when the Stallings graph is the whole Schreier graph (our own). If every label is present at every vertex, no edge of the Schreier graph leaves the Stallings graph, and the Schreier graph is connected, so the two are equal. If some vertex lacks an edge labelled x, the missing edge of the Schreier graph leads into an infinite tree, so there are infinitely many cosets (our own). The work moves into identifying the folded graph of H with this part of the Schreier graph.

**Wikipedia:** [Schreier coset graph](https://en.wikipedia.org/wiki/Schreier_coset_graph), [John R. Stallings](https://en.wikipedia.org/wiki/John_R._Stallings). It says: “are retracts of Schreier graphs of free groups, and are an essential tool for computing with subgroups of a free group.”

**Sources:**

- [J. R. Stallings, Topology of finite graphs, Inventiones Mathematicae 71 (1983), 551–565](https://doi.org/10.1007/BF02095993)
- [I. Kapovich and A. Myasnikov, Stallings foldings and subgroups of free groups, Journal of Algebra 248 (2002), 608–668](https://doi.org/10.1006/jabr.2001.9033)

### Stallings graphs turn membership in a subgroup of a free group into reading a word

**Remember:** A folded graph has no two x-edges sharing a start or end; the Stallings graph of finitely generated H in F(X) is a finite folded graph whose base reduced closed paths read H.

*True by definition.* MSC 20E05 (Free nonabelian groups), 20F10, 05C25. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A graph with edges labelled by the letters of X is folded if no two edges with the same label leave the same vertex and no two enter the same vertex. The Stallings graph of a finitely generated subgroup H of the free group F(X) is a finite folded graph with a base vertex, in which the labels of the reduced closed paths at the base vertex are exactly the reduced words in H. It is built from a wedge of loops, one reading each generator of H, by merging two edges whenever they have the same label and the same start, or the same label and the same end, until the graph is folded.

**Problem.** A reduced word w lies in a finitely generated subgroup H of a free group exactly when w labels a closed path at the base vertex of the Stallings graph of H. So membership in H is decidable, and the test takes one step for each letter of w once the graph is built.

**How the definition helps.** In a folded graph a word has at most one path to follow from the base vertex, so the test is to read w and see whether the path exists and returns to the base (our own). The work moves into two facts. Folding ends in the same graph whatever the order of the folds. That graph is the core of the covering graph that belongs to H, so its reduced closed paths at the base read exactly the elements of H.

**Wikipedia:** [John R. Stallings](https://en.wikipedia.org/wiki/John_R._Stallings). It says: “Stallings subgroup graphs can also be viewed as finite-state automata”

**Sources:**

- [J. R. Stallings, Topology of finite graphs, Inventiones Mathematicae 71 (1983), 551–565](https://doi.org/10.1007/BF02095993)
- [I. Kapovich and A. Myasnikov, Stallings foldings and subgroups of free groups, Journal of Algebra 248 (2002), 608–668](https://doi.org/10.1006/jabr.2001.9033)

### HNN extensions make isomorphic subgroups conjugate by construction

**Remember:** Given an isomorphism α: H → K between subgroups of G, the HNN extension adjoins a generator t with relations t⁻¹ht = α(h) for all h ∈ H.

*True by definition.* MSC 20E06 (Free products of groups, free products with amalgamation, Higman-Neumann-Neumann extensions, and generalizations). arXiv math.GR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Given a group G and an isomorphism α between subgroups H and K, the HNN extension adjoins a generator t to G. Its additional relations are t⁻¹ht = α(h) for every h ∈ H.

**Problem.** Any isomorphism between two subgroups of a group G becomes conjugation by an element of some larger group that contains G.

**How the definition helps.** The defining relations implement α by conjugation on the image of G (our own). Britton’s lemma shows that the natural map from G is injective, so the extension contains a copy of G (our own).

**Wikipedia:** [HNN extension](https://en.wikipedia.org/wiki/HNN_extension). It says: “A consequence is that two isomorphic subgroups of a given group are always conjugate in some overgroup; the desire to show this was the original motivation for the construction.”

**Sources:**

- [G. Higman, B. H. Neumann, H. Neumann, Embedding theorems for groups, Journal of the London Mathematical Society 24 (1949) 247–254](https://doi.org/10.1112/jlms/s1-24.4.247)

### Counting subgroups as transitive actions gives Marshall Hall's formula for free groups

**Remember:** Each index-n subgroup of G is the stabilizer of 1 in (n − 1)! transitive G-actions on {1, …, n}, while a map out of the free group F<sub>k</sub> freely chooses k group elements.

*True by definition.* MSC 20E07 (Subgroup theorems; subgroup growth), 20E05. arXiv math.GR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A subgroup of index n in a group G can be recorded as a transitive action of G on {1, …, n}: the subgroup is the stabilizer of 1, and each subgroup comes from exactly (n − 1)! such actions, one for each numbering of its other cosets by 2, …, n. A free group F<sub>k</sub> is defined by its maps out: a homomorphism from F<sub>k</sub> to any group is a free choice of k elements of that group.

**Problem.** The number s<sub>n</sub> of subgroups of index n in the free group F<sub>k</sub> satisfies Marshall Hall's recursion s<sub>n</sub> = n(n!)<sup>k−1</sup> − Σ<sub>ν=1</sub><sup>n−1</sup> ((n − ν)!)<sup>k−1</sup> s\_ν. In particular, s<sub>n</sub>(F<sub>2</sub>) is asymptotic to n·n!.

**How the definition helps.** By the definition of F<sub>k</sub>, there are exactly (n!)<sup>k</sup> actions of F<sub>k</sub> on {1, …, n}, with no relations to check. Sorting these actions by the orbit of 1, which carries a transitive action on ν points next to an arbitrary action on the other n − ν points, gives the recursion. The work moves into this sorting step and into the correspondence between subgroups and transitive actions.

**Wikipedia:** [Subgroup growth](https://en.wikipedia.org/wiki/Subgroup_growth). It says: “we find that s<sub>n</sub>(G) is equal to the number of transitive G-actions divided by (n-1)!”

**Sources:**

- [M. Hall, Subgroups of finite index in free groups, Canadian Journal of Mathematics 1 (1949), 187–190](https://doi.org/10.4153/CJM-1949-017-2)

### Modelling free groups by graphs makes Schreier's index formula an edge count

**Remember:** In the graph model, the k-generator free group is the fundamental group of one vertex with k loops, and an n-sheeted covering has n vertices with one in- and out-edge per loop.

*True by definition.* MSC 20E07 (Subgroup theorems; subgroup growth), 57M10. arXiv math.GR, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The graph model views the free group on k generators as the fundamental group of a graph with one vertex and k loops. An n-sheeted covering graph of it has n vertices, and at each vertex one edge leaves and one enters for each loop.

**Problem.** A subgroup of finite index n in a free group of finite rank k is free of rank nk − n + 1.

**How the definition helps.** A subgroup of index n is the fundamental group of a connected n-sheeted covering graph, which has n vertices and nk edges (our own). The fundamental group of a connected graph is free on the edges outside a spanning tree (our own). A spanning tree uses n − 1 of the nk edges, leaving nk − n + 1 (our own).

**nLab:** [Nielsen-Schreier theorem](https://ncatlab.org/nlab/show/Nielsen-Schreier+theorem). It says: “then H is free on n k − n + 1 generators.”

**Sources:**

- [Otto Schreier, Die Untergruppen der freien Gruppen (1927).](https://doi.org/10.1007/bf02952517)

### Banning edge flips gives stabilizer inclusions

**Remember:** Acting on a tree without edge inversions swaps no edge’s endpoints; a graph of groups puts groups on vertices and edges with each edge group embedded in both endpoint groups.

*Rules out counterexamples.* MSC 20E08 (Groups acting on trees). arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A group acts on a tree without edge inversions if no element swaps the two endpoints of an edge. A graph of groups puts a group on each vertex and edge of a graph, with each edge group embedded in both endpoint groups.

**Problem.** When a group acts on a tree without edge inversions, the quotient graph records the orbits of vertices and edges. Its graph of stabilizer groups determines the acting group up to isomorphism.

**How the definition helps.** Without inversions, whatever fixes an edge fixes both endpoints, so the stabilizers form a graph of groups on the quotient graph (our own). The Bass–Serre theorem identifies the acting group with the fundamental group of this graph of groups (our own). An involution that flips one edge fixes neither endpoint, so its edge group embeds in neither vertex group (our own).

**Paper or page:** [On acylindrical tree actions and outer automorphism group of Baumslag-Solitar groups](https://arxiv.org/abs/2501.01754v2). It says: “Then G can be identified with the fundamental group of a certain graph of groups (Γ, 𝒢), where Γ is the quotient graph X/G.”

**Sources:**

- [J.-P. Serre, Trees, 1980](https://doi.org/10.1007/978-3-642-61856-7)

### Bass–Serre trees put every finite subgroup of an amalgam inside a conjugate of a factor

**Remember:** The Bass–Serre tree of a graph of groups with fundamental group G has G acting without edge flips, quotienting to the graph, with vertex stabilizers the vertex-group conjugates.

*True by definition.* MSC 20E08 (Groups acting on trees), 20E06. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Bass–Serre tree of a graph of groups with fundamental group G is a tree on which G acts without flipping an edge, with the given graph as quotient. The stabilizers of its vertices are exactly the conjugates of the vertex groups. For an amalgamated product A ∗<sub>C</sub> B, the vertices are the cosets gA and gB and the edges are the cosets gC.

**Problem.** Every finite subgroup of the fundamental group of a graph of groups is conjugate into a vertex group. For example, SL<sub>2</sub>(ℤ) ≅ ℤ/4 ∗<sub>ℤ/2</sub> ℤ/6, so every element of finite order in SL<sub>2</sub>(ℤ) has order 1, 2, 3, 4 or 6.

**How the definition helps.** A finite subgroup F has a finite orbit of vertices, the finite subtree that this orbit spans has a centre (the middle of a longest path), and F fixes this centre (our own). The centre is a vertex or the midpoint of an edge, and no edge is flipped, so F fixes a vertex and lies in a conjugate of a vertex group (our own). The usual algebraic proof works with normal forms and cyclically reduced words (our own). The work moves into constructing the Bass–Serre tree and proving that it is a tree.

**Wikipedia:** [Bass–Serre theory](https://en.wikipedia.org/wiki/Bass%E2%80%93Serre_theory), [Serre's property FA](https://en.wikipedia.org/wiki/Serre%27s_property_FA). It says: “If F ≤ G is a finite subgroup then F is conjugate in G to a subgroup of some vertex group A<sub>v</sub>.”

**Sources:**

- [J.-P. Serre, Trees, Springer (1980; translation of Arbres, amalgames, SL<sub>2</sub>, Astérisque 46, 1977)](https://doi.org/10.1007/978-3-642-61856-7)

### Fixed points on trees make property FA forbid maps onto the integers

**Remember:** A group G has Serre’s property FA if every action of G on a tree by automorphisms without edge flips has a vertex fixed by all of G.

*True by definition.* MSC 20E08 (Groups acting on trees), 20F65. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A group G has Serre's property FA if every action of G on a tree by graph automorphisms that flip no edge has a vertex that every element of G fixes.

**Problem.** A group with property FA has no surjective homomorphism onto ℤ. In particular, a finitely generated group with property FA has finite abelianization.

**How the definition helps.** The definition speaks of all trees, so one tree without a fixed vertex is enough. The group ℤ translates the line (the vertices are the integers, with an edge from n to n + 1) and fixes no vertex, and a surjection G → ℤ turns this into an action of G with no fixed vertex (our own). An infinite finitely generated abelian group maps onto ℤ, so the abelianization must be finite (our own). The work moves into Serre's converse: a countable group has FA exactly when it is finitely generated, has no quotient ℤ and is not an amalgamated product A ∗<sub>C</sub> B with C ≠ A and C ≠ B.

**Wikipedia:** [Serre's property FA](https://en.wikipedia.org/wiki/Serre%27s_property_FA). It says: “In particular, a finitely generated group with property FA has finite abelianization.”

**Sources:**

- [J.-P. Serre, Amalgames et points fixes, Proceedings of the Second International Conference on the Theory of Groups, Lecture Notes in Mathematics 372 (1974), 633–640](https://doi.org/10.1007/978-3-662-21571-5_67)
- [J.-P. Serre, Trees, Springer (1980; translation of Arbres, amalgames, SL<sub>2</sub>, Astérisque 46, 1977)](https://doi.org/10.1007/978-3-642-61856-7)

### Free actions on trees make finite graphs of finite groups virtually free

**Remember:** In Bass–Serre theory, a group is free when it acts on a tree with no non-identity element fixing a vertex or flipping an edge.

*True by definition.* MSC 20E08 (Groups acting on trees), 20E06. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Bass–Serre theory gives a second definition of a free group: a group that acts on a tree so that no element except the identity fixes a vertex or flips an edge. This definition agrees with the usual one by a free basis.

**Problem.** If a finite graph of groups has only finite vertex groups, then its fundamental group G is virtually free: G has a free subgroup of finite index. Karrass, Pietrowski and Solitar proved the converse for finitely generated groups.

**How the definition helps.** A subgroup that meets every conjugate of every vertex group trivially acts on the Bass–Serre tree with trivial vertex stabilizers and flips no edge, so it is free by the tree definition (our own). The work moves into finding such a subgroup of finite index: Serre builds a homomorphism from G to a finite group that is injective on every vertex group, and its kernel is normal, so it meets every conjugate trivially. The agreement of the tree definition with the basis definition is also a theorem. The converse is harder and uses Stallings' theorem on ends of groups.

**Wikipedia:** [Bass–Serre theory](https://en.wikipedia.org/wiki/Bass%E2%80%93Serre_theory), [Free group](https://en.wikipedia.org/wiki/Free_group). It says: “If the graph A is finite and all vertex groups A<sub>v</sub> are finite then the group G is virtually free, that is, G contains a free subgroup of finite index.”

**Sources:**

- [J.-P. Serre, Trees, Springer (1980; translation of Arbres, amalgames, SL<sub>2</sub>, Astérisque 46, 1977)](https://doi.org/10.1007/978-3-642-61856-7)
- [A. Karrass, A. Pietrowski and D. Solitar, Finite and infinite cyclic extensions of free groups, Journal of the Australian Mathematical Society 16 (1973), 458–466](https://doi.org/10.1017/S1446788700015445)

### Graphs of groups make the Kurosh subgroup theorem a short corollary

**Remember:** A graph of groups puts a group on each vertex and edge, embedded in both endpoint groups, building a fundamental group from those groups and the loops.

*Makes the theorem clean to state or prove.* MSC 20E08 (Groups acting on trees), 20E06. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A graph of groups puts a group on each vertex and edge of a graph, with each edge group embedded in both endpoint groups. Its fundamental group is built from the vertex groups, the edge groups and the loops of the graph, by a construction that we omit.

**Problem.** Kurosh (1934): let H be a subgroup of a free product A ∗ B. Then H is a free product of a free group and of intersections of H with conjugates of A and B.

**How the definition helps.** A ∗ B acts on its Bass–Serre tree with trivial edge stabilizers and with vertex stabilizers the conjugates of A and B (our own). Restricted to H, edge stabilizers stay trivial and vertex stabilizers become intersections of H with those conjugates. The Bass–Serre structure theorem then makes H the fundamental group of a graph of groups with these vertex groups and trivial edge groups (our own). With trivial edge groups, that fundamental group is the free product of the vertex groups with a free group (our own).

**Wikipedia:** [Kurosh subgroup theorem](https://en.wikipedia.org/wiki/Kurosh_subgroup_theorem), [Bass–Serre theory](https://en.wikipedia.org/wiki/Bass%E2%80%93Serre_theory). It says: “In modern terms, the Kurosh subgroup theorem is a straightforward corollary of the basic structural results of Bass–Serre theory about groups acting on trees.”

**Sources:**

- [J.-P. Serre, Trees, translated by J. Stillwell, Springer (1980); French original Arbres, amalgames, SL₂, Astérisque 46 (1977)](https://doi.org/10.1007/978-3-642-61856-7)

### Lattice labels make SL<sub>2</sub> of the p-adic numbers an amalgam of two copies of SL<sub>2</sub> of the p-adic integers

**Remember:** The tree of SL<sub>2</sub>(ℚ<sub>p</sub>) joins scaled ℤ<sub>p</sub>-lattices in ℚ<sub>p</sub><sup>2</sup> when M′ ⊂ M has \|M/M′\| = p, labelling M by the parity of n in \|M / p<sup>k</sup> L<sub>0</sub>\| = p<sup>n</sup> for large k.

*True by definition. Confidence: medium.* MSC 20E08 (Groups acting on trees), 20G25, 20E06. arXiv math.GR, math.NT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The tree of SL<sub>2</sub>(ℚ<sub>p</sub>) has as vertices the ℤ<sub>p</sub>-lattices in ℚ<sub>p</sub><sup>2</sup> (the ℤ<sub>p</sub>-spans of bases) up to scaling, and two classes are joined by an edge when they have representatives M′ ⊂ M with M/M′ of order p. The label of the class of M is the parity of n, where \|M / p<sup>k</sup> L<sub>0</sub>\| = p<sup>n</sup> for a fixed lattice L<sub>0</sub> and any k so large that p<sup>k</sup> L<sub>0</sub> ⊂ M.

**Problem.** SL<sub>2</sub>(ℚ<sub>p</sub>) is the amalgamated product of SL<sub>2</sub>(ℤ<sub>p</sub>) and g SL<sub>2</sub>(ℤ<sub>p</sub>) g<sup>-1</sup>, where g = diag(1, p), over their intersection (Ihara). The intersection consists of the matrices in SL<sub>2</sub>(ℤ<sub>p</sub>) that are upper triangular modulo p.

**How the definition helps.** The two ends of an edge have different labels, and an element h of GL<sub>2</sub>(ℚ<sub>p</sub>) shifts every label by the parity of the p-adic valuation of det h, so elements of determinant 1 keep labels and cannot flip an edge. SL<sub>2</sub>(ℚ<sub>p</sub>) is also transitive on edges, so the quotient graph is one edge with two different ends (our own). The Bass–Serre structure theorem then makes the group the amalgamated product of the two vertex stabilizers over the edge stabilizer. The work moves into proving that the lattice graph is a tree, and into the structure theorem.

**Wikipedia:** [Building (mathematics)](https://en.wikipedia.org/wiki/Building_%28mathematics%29), [Bass–Serre theory](https://en.wikipedia.org/wiki/Bass%E2%80%93Serre_theory). It says: “Thus g preserves labels if g lies in SL<sub>n</sub>(Q<sub>p</sub>).”

**Sources:**

- [J.-P. Serre, Trees, Springer (1980; translation of Arbres, amalgames, SL<sub>2</sub>, Astérisque 46, 1977)](https://doi.org/10.1007/978-3-642-61856-7)
- [Y. Ihara, On discrete subgroups of the two by two projective linear group over p-adic fields, Journal of the Mathematical Society of Japan 18 (1966), 219–235](https://doi.org/10.2969/jmsj/01830219)

### Letting SL<sub>2</sub> of the p-adic numbers act on its tree makes torsion-free discrete subgroups free

**Remember:** SL<sub>2</sub>(ℚ<sub>p</sub>) acts on its tree of scaled ℤ<sub>p</sub>-lattices in ℚ<sub>p</sub><sup>2</sup>, joining two classes by an edge when representatives M′ ⊂ M have M/M′ of order p.

*True by definition. Confidence: medium.* MSC 20E08 (Groups acting on trees), 22E40, 20G25. arXiv math.GR, math.NT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The tree of SL<sub>2</sub>(ℚ<sub>p</sub>) has as vertices the ℤ<sub>p</sub>-lattices in ℚ<sub>p</sub><sup>2</sup> (the ℤ<sub>p</sub>-spans of bases) up to scaling, and two classes are joined by an edge when they have representatives M′ ⊂ M with M/M′ of order p. The group SL<sub>2</sub>(ℚ<sub>p</sub>) acts on this graph by moving lattices.

**Problem.** Every torsion-free discrete subgroup of SL<sub>2</sub>(ℚ<sub>p</sub>) is a free group (Ihara's theorem). Torsion-free means that only the identity has finite order.

**How the definition helps.** The stabilizer of a vertex is compact, so a discrete subgroup Γ meets it in a finite group, and this group is trivial when Γ is torsion-free (our own). SL<sub>2</sub>(ℚ<sub>p</sub>) also flips no edge, so Γ acts freely on the tree, and a group that acts freely on a tree is free. The work moves into proving that the lattice graph is a tree, and into the Bass–Serre theorem on free actions.

**Wikipedia:** [Lattice (discrete subgroup)](https://en.wikipedia.org/wiki/Lattice_%28discrete_subgroup%29), [Building (mathematics)](https://en.wikipedia.org/wiki/Building_%28mathematics%29). It says: “a subgroup of Aut(T) is discrete if and only if all vertex stabilisers are finite groups.”

**Sources:**

- [Y. Ihara, On discrete subgroups of the two by two projective linear group over p-adic fields, Journal of the Mathematical Society of Japan 18 (1966), 219–235](https://doi.org/10.2969/jmsj/01830219)
- [J.-P. Serre, Trees, Springer (1980; translation of Arbres, amalgames, SL<sub>2</sub>, Astérisque 46, 1977)](https://doi.org/10.1007/978-3-642-61856-7)

### Property FA as a fixed-point condition stops a group from splitting

**Remember:** A group has Serre’s property FA if every flip-free tree action fixes a vertex; A ∗<sub>C</sub> B acts left on its Bass–Serre tree with edges gC joining gA to gB.

*True by definition.* MSC 20E08 (Groups acting on trees), 20E06. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A group has Serre's property FA if every action of it on a tree that flips no edge fixes a vertex. The Bass–Serre tree of an amalgamated product G = A ∗<sub>C</sub> B has the cosets gA and gB as vertices and the cosets gC as edges, where gC joins gA to gB. The group G acts on it by left multiplication.

**Problem.** A group with property FA is not an amalgamated product A ∗<sub>C</sub> B with C ≠ A and C ≠ B, and it is not an HNN extension. A subgroup with property FA of any amalgamated product A ∗<sub>C</sub> B lies in a conjugate of A or of B.

**How the definition helps.** A subgroup H with FA fixes a vertex gA or gB of the Bass–Serre tree, and the stabilizer of gA is gAg<sup>-1</sup>, so H lies in a conjugate of a factor (our own). If H is the whole group, then A or B is the whole group, which forces C = B or C = A (our own). An HNN extension maps onto ℤ by sending the stable letter to 1, and ℤ translates a line with no fixed vertex (our own). The work moves into proving that the coset graph is a tree, which is the normal form theorem for amalgamated products.

**Wikipedia:** [Serre's property FA](https://en.wikipedia.org/wiki/Serre%27s_property_FA), [Bass–Serre theory](https://en.wikipedia.org/wiki/Bass%E2%80%93Serre_theory). It says: “if G is contained in an amalgamated product then it is contained in one of the factors”

**Sources:**

- [J.-P. Serre, Amalgames et points fixes, Proceedings of the Second International Conference on the Theory of Groups, Lecture Notes in Mathematics 372 (1974), 633–640](https://doi.org/10.1007/978-3-662-21571-5_67)
- [J.-P. Serre, Trees, Springer (1980; translation of Arbres, amalgames, SL<sub>2</sub>, Astérisque 46, 1977)](https://doi.org/10.1007/978-3-642-61856-7)

### Stabilisers of finite subtrees as identity neighbourhoods make discrete tree groups those with finite vertex stabilisers

**Remember:** For a locally finite tree T, Aut(T) carries the topology whose identity neighbourhood basis consists of the pointwise stabilisers of finite subtrees.

*True by definition.* MSC 20E08 (Groups acting on trees), 22D05. arXiv math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The automorphism group Aut(T) of a locally finite tree T carries the topology in which the pointwise stabilisers of finite subtrees form a basis of neighbourhoods of the identity. So two automorphisms are close when they agree on a large finite subtree.

**Problem.** For a locally finite tree T, a subgroup Γ of Aut(T) is discrete exactly when the stabiliser in Γ of every vertex is finite.

**How the definition helps.** The stabiliser of a vertex in Aut(T) is compact and open in this topology, and a discrete subgroup meets a compact set in a finite set (our own). Conversely, if the stabiliser of v in Γ is finite, each of its nontrivial elements moves some vertex, and the pointwise stabiliser of the finite subtree spanned by v and these vertices meets Γ only in the identity, so Γ is discrete (our own). The work goes into the compactness of vertex stabilisers: because T is locally finite, the stabiliser of v is a closed subgroup of a product of finite permutation groups, one for each sphere around v (our own).

**Wikipedia:** [Lattice (discrete subgroup)](https://en.wikipedia.org/wiki/Lattice_%28discrete_subgroup%29). It says: “a subgroup of Aut(T) is discrete if and only if all vertex stabilisers are finite groups.”

**Sources:**

- [H. Bass and A. Lubotzky, Tree Lattices, Progress in Mathematics 176, Birkhäuser, 2001](https://doi.org/10.1007/978-1-4612-2098-5)

### The Euler characteristic of a graph of finite groups gives the rank of each free subgroup of finite index

**Remember:** For the fundamental group G of a finite graph of finite groups, the rational Euler characteristic is χ(G) = Σ<sub>v</sub> 1/\|G<sub>v</sub>\| − Σ<sub>e</sub> 1/\|G<sub>e</sub>\| over vertex and edge groups.

*True by definition. Confidence: medium.* MSC 20E08 (Groups acting on trees), 20J05, 20E06. arXiv math.GR. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a finite graph of finite groups with fundamental group G, the rational Euler characteristic is χ(G) = Σ<sub>v</sub> 1/\|G<sub>v</sub>\| − Σ<sub>e</sub> 1/\|G<sub>e</sub>\|. Here v runs over the vertices and e over the edges, each edge counted once, and G<sub>v</sub> and G<sub>e</sub> are the vertex and edge groups.

**Problem.** If F is a free subgroup of finite index m in G, then F has rank 1 − m·χ(G). For SL<sub>2</sub>(ℤ) ≅ ℤ/4 ∗<sub>ℤ/2</sub> ℤ/6 this gives χ = 1/4 + 1/6 − 1/2 = −1/12, so every free subgroup of index 12 in SL<sub>2</sub>(ℤ) has rank 2.

**How the definition helps.** The weights 1/\|G<sub>v</sub>\| and 1/\|G<sub>e</sub>\| make the count of vertices and edges multiply by the index. The group F acts freely on the Bass–Serre tree T, and the quotient graph T/F has m/\|G<sub>v</sub>\| vertices over each vertex v and m/\|G<sub>e</sub>\| edges over each edge e, so its Euler characteristic is m·χ(G) (our own). The reason is that the vertices of T/F over v are the orbits of G<sub>v</sub> on the m cosets Fg, and G<sub>v</sub> acts freely on these cosets because F has no element of finite order except 1 (our own). The work moves into the Bass–Serre theorem that a group acting freely on a tree is free of rank 1 minus the Euler characteristic of the quotient graph.

**Wikipedia:** [Free group](https://en.wikipedia.org/wiki/Free_group), [Serre's property FA](https://en.wikipedia.org/wiki/Serre%27s_property_FA). It says: “Any group that acts on a tree, freely and preserving the orientation, is a free group of countable rank”

**Sources:**

- [C. T. C. Wall, Rational Euler characteristics, Mathematical Proceedings of the Cambridge Philosophical Society 57 (1961), 182–184](https://doi.org/10.1017/s030500410003499x)
- [J.-P. Serre, Trees, Springer (1980; translation of Arbres, amalgames, SL<sub>2</sub>, Astérisque 46, 1977)](https://doi.org/10.1007/978-3-642-61856-7)

### The tree of SL<sub>2</sub> over the p-adic numbers gives two classes of maximal compact subgroups

**Remember:** SL<sub>2</sub>(ℚ<sub>p</sub>) acts on its tree of scaled ℤ<sub>p</sub>-lattices in ℚ<sub>p</sub><sup>2</sup>, joining M′ ⊂ M with \|M/M′\| = p, and SL<sub>2</sub>(ℤ<sub>p</sub>) stabilizes the class of ℤ<sub>p</sub><sup>2</sup>.

*True by definition. Confidence: medium.* MSC 20E08 (Groups acting on trees), 20G25, 22E40. arXiv math.GR, math.NT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The tree of SL<sub>2</sub>(ℚ<sub>p</sub>) has as vertices the ℤ<sub>p</sub>-lattices in ℚ<sub>p</sub><sup>2</sup> (the ℤ<sub>p</sub>-spans of bases) up to scaling, and two classes are joined by an edge when they have representatives M′ ⊂ M with M/M′ of order p. The group SL<sub>2</sub>(ℚ<sub>p</sub>) acts on it by moving lattices, and the stabilizer of the class of ℤ<sub>p</sub><sup>2</sup> is SL<sub>2</sub>(ℤ<sub>p</sub>).

**Problem.** Every compact subgroup of SL<sub>2</sub>(ℚ<sub>p</sub>) lies in a conjugate of SL<sub>2</sub>(ℤ<sub>p</sub>) or of g SL<sub>2</sub>(ℤ<sub>p</sub>) g<sup>-1</sup>, where g = diag(1, p). These two subgroups are maximal compact subgroups, and they are not conjugate in SL<sub>2</sub>(ℚ<sub>p</sub>).

**How the definition helps.** The theorem becomes a fixed-point statement on the tree: vertex stabilizers are open, so a compact subgroup K has finite orbits, and a finite orbit spans a finite subtree whose centre K fixes (our own). SL<sub>2</sub>(ℚ<sub>p</sub>) flips no edge, so K fixes a vertex and lies in its stabilizer (our own). The vertices form two orbits, at even and at odd distance from the class of ℤ<sub>p</sub><sup>2</sup>, and each stabilizer fixes only its own vertex, which gives two classes of maximal compact subgroups (our own). The work moves into proving that the lattice graph is a tree.

**Wikipedia:** [Building (mathematics)](https://en.wikipedia.org/wiki/Building_%28mathematics%29), [Bass–Serre theory](https://en.wikipedia.org/wiki/Bass%E2%80%93Serre_theory). It says: “the definition shows that GL<sub>n</sub>(Q<sub>p</sub>) admits a natural simplicial action on the building.”

**Sources:**

- [J.-P. Serre, Trees, Springer (1980; translation of Arbres, amalgames, SL<sub>2</sub>, Astérisque 46, 1977)](https://doi.org/10.1007/978-3-642-61856-7)

### Completion commutes with abelianization

**Remember:** The profinite completion of G is the limit of its finite quotients in the product topology, while Hausdorff abelianization quotients by the closure of the commutator subgroup.

*True by definition. Confidence: medium.* MSC 20E18 (Limits, profinite groups). arXiv math.GR. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The profinite completion of G is the limit of its finite quotients, with the topology from their product. Its continuous homomorphisms to a finite group F correspond exactly to the homomorphisms from G to F (our own). The Hausdorff abelianization of a topological group is its quotient by the closure of its commutator subgroup.

**Problem.** For every group G, the profinite completion of the abelianization of G is the Hausdorff abelianization of the profinite completion of G.

**How the definition helps.** Both groups are profinite abelian groups whose continuous maps to each finite abelian group F are the homomorphisms from G to F (our own). A map from G to F kills commutators, so its continuous extension to the completion kills their closure (our own). A profinite group is determined by its continuous maps to finite groups, which gives the isomorphism (our own).

**nLab:** [profinite completion of a group](https://ncatlab.org/nlab/show/profinite+completion+of+a+group). It says: “the limit (in the category of topological groups) over the diagram with objects all the finite quotient groups”

**Sources:** none listed.

### Completion preserves quotients

**Remember:** The profinite completion of a group G is the limit of its finite quotients in the product topology, whose continuous homomorphisms to finite F match those from G.

*True by definition.* MSC 20E18 (Limits, profinite groups). arXiv math.GR. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The profinite completion of a group G is the limit of its finite quotients, with the topology from their product. Its continuous homomorphisms to a finite group F correspond exactly to the homomorphisms from G to F.

**Problem.** For N normal in G, the profinite completion of G/N is the completion of G modulo the closure of the image of N.

**How the definition helps.** Both sides are profinite groups whose continuous maps to a finite group F are the maps from G to F that kill N (our own). A continuous map from the completion kills the closure of the image of N exactly when its restriction to G kills N (our own). Quotients by closed normal subgroups stay profinite, and profinite groups are determined by their maps to finite groups (our own).

**Paper or page:** [Profinite almost rigidity in 3-manifolds](https://arxiv.org/abs/2410.16002v4). It says: “The profinite completion functor is right exact”

**Sources:**

- [L. Ribes and P. Zalesskii, Profinite Groups, 2010](https://doi.org/10.1007/978-3-642-01642-4)

### Completion turns conjugacy into closure

**Remember:** The profinite completion Ĝ of G is the inverse limit of its finite quotients, and G's profinite topology has finite-index normal subgroups as basic identity neighbourhoods.

*True by definition. Confidence: medium.* MSC 20E18 (Limits, profinite groups), 20E45. arXiv math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The profinite completion Ĝ of a group G is the inverse limit of its finite quotients. The profinite topology on G has the finite-index normal subgroups as basic neighbourhoods of the identity.

**Problem.** Let G be residually finite, so that finite quotients distinguish its elements. For x in G, the profinite closure of its conjugacy class is the set of elements of G conjugate to x in Ĝ.

**How the definition helps.** A residually finite G is a dense subgroup of the compact group Ĝ, and its profinite topology is the subspace topology (our own). The class of x in Ĝ is the image of the compact group Ĝ under h ↦ hxh⁻¹, hence closed (our own). The conjugates of x by G are dense in that class, because G is dense in Ĝ. Intersecting with G gives the profinite closure in G (our own).

**nLab:** [profinite group](https://ncatlab.org/nlab/show/profinite+group), [profinite completion of a group](https://ncatlab.org/nlab/show/profinite+completion+of+a+group). It says: “Any group has a profinite completion, given by taking the projective limit of the group's quotients by its finite index normal subgroups.”

**Sources:** none listed.

### Frattini quotients count pro-p generators

**Remember:** A pro-p group is an inverse limit of finite p-groups, whose Frattini subgroup Φ(G) is the intersection of maximal open subgroups, making G/Φ(G) an 𝔽ₚ-vector space.

*True by definition. Confidence: medium.* MSC 20E18 (Limits, profinite groups). arXiv math.GR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A pro-p group is an inverse limit of finite groups of p-power order. Its Frattini subgroup Φ(G) is the intersection of its maximal open subgroups. The Frattini quotient G/Φ(G) is a vector space over 𝔽ₚ, because each maximal open subgroup is normal of index p (our own).

**Problem.** The minimum number of topological generators of a finitely generated pro-p group is the dimension of its Frattini quotient over 𝔽ₚ.

**How the definition helps.** A set generates G topologically exactly when its image spans G/Φ(G), because every proper closed subgroup lies in a maximal open subgroup (our own). So the minimum number of generators is the dimension, attained by lifting a basis (our own). Finite generation makes this dimension finite.

**Wikipedia:** [Frattini subgroup](https://en.wikipedia.org/wiki/Frattini_subgroup), [Pro-p group](https://en.wikipedia.org/wiki/Pro-p_group). It says: “then k is the smallest number of generators for G”

**Sources:** none listed.

### Inverse limits give profinite completion its unique extension property

**Remember:** The profinite completion Ĝ of G is the inverse limit of compatible coset families in its finite quotients G/N, with η(g) the family of cosets gN.

*True by definition.* MSC 20E18 (Limits, profinite groups). arXiv math.GR. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The profinite completion Ĝ of G is the inverse limit of its finite quotients G/N: the families of cosets that agree under the quotient maps. The map η sends g to its family of cosets gN.

**Problem.** Every abstract homomorphism from G to a profinite group extends uniquely to a continuous homomorphism from Ĝ.

**How the definition helps.** A map from G to a finite group factors through some finite quotient G/N, and so through the projection Ĝ → G/N (our own). For a profinite group H, the maps to the finite quotients of H extend compatibly and combine into a continuous map Ĝ → H (our own). The image of η is dense in Ĝ, because finitely many coordinates can be tested in one finite quotient, so the extension is unique (our own).

**Wikipedia:** [Profinite group](https://en.wikipedia.org/wiki/Profinite_group). It says: “The homomorphism η is characterized by the following universal property: given any profinite group H and any continuous group homomorphism f : G → H”

**Sources:** none listed.

### Inverse limits make profinite groups compact and totally disconnected

**Remember:** A profinite group is an inverse limit of finite discrete groups: tuples agreeing under every transition map, given the product topology.

*True by definition.* MSC 20E18 (Limits, profinite groups), 22C05. arXiv math.GR, math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A profinite group is an inverse limit of finite discrete groups. Its elements are the tuples, one entry per group, that agree under every transition map, with the product topology.

**Problem.** An inverse limit of finite discrete groups is compact, Hausdorff and totally disconnected.

**How the definition helps.** Each compatibility condition defines a closed subset of a compact, Hausdorff, totally disconnected product, so the limit is one too. Tychonoff’s theorem gives compactness of the product. Two distinct tuples differ in one finite discrete coordinate, and its fibres split them into disjoint open and closed sets (our own).

**nLab:** [profinite group](https://ncatlab.org/nlab/show/profinite+group). It says: “The finite groups are considered as compact discrete topological groups and so the inverse limit, as a closed subspace of the compact space that is the product of all those finite groups has the inverse limit topology”

**Paper or page:** [Topology, Lemma 5.30.4](https://stacks.math.columbia.edu/tag/0BR1). It says: “The following are equivalent G as a topological space is profinite, G is a limit of a diagram of finite discrete topological groups, G is a cofiltered limit of finite discrete topological groups.”

**Sources:** none listed.

### Profinite limits preserve surjections

**Remember:** An inverse limit of groups collects tuples matching under system maps; a profinite group is such a limit of finite discrete groups with the product topology, hence compact.

*True by definition.* MSC 20E18 (Limits, profinite groups). arXiv math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An inverse limit of groups is the set of tuples whose coordinates agree under the maps of the system. A profinite group is such a limit of finite discrete groups, with the product topology, and so it is compact (our own).

**Problem.** Consider two inverse systems of profinite groups indexed by the same directed set, where any two indices have a common later index. Compatible continuous surjections at each index give a surjection between the inverse limits.

**How the definition helps.** Over a fixed target tuple, the possible lifts form a product of nonempty compact fibres, in which each compatibility condition is a closed subset (our own). Any finitely many conditions can be met by lifting at a common later index and projecting (our own). Compactness then gives a lift that meets all conditions at once (our own).

**nLab:** [profinite group](https://ncatlab.org/nlab/show/profinite+group). It says: “The projective limit of a system of profinite groups is an exact functor”

**Sources:** none listed.

### The topological definition makes closed subgroups of profinite groups profinite

**Remember:** A profinite group is a compact, Hausdorff, totally disconnected topological group whose only nonempty connected subsets are points.

*True by definition.* MSC 20E18 (Limits, profinite groups), 22C05. arXiv math.GR. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A profinite group is a compact, Hausdorff, totally disconnected topological group, where totally disconnected means that its only nonempty connected subsets are points.

**Problem.** Every closed subgroup of a profinite group is profinite.

**How the definition helps.** A closed subset of a compact space is compact, and every subspace of a Hausdorff, totally disconnected space is Hausdorff and totally disconnected (our own). The work moves into the theorem that these groups are exactly the inverse limits of finite discrete groups.

**Wikipedia:** [Profinite group](https://en.wikipedia.org/wiki/Profinite_group). It says: “Every closed subgroup of a profinite group is itself profinite; the topology arising from the profiniteness agrees with the subspace topology.”

**Sources:** none listed.

### Complete normal subgroups split off

**Remember:** A group N is complete if every automorphism is conjugation by a unique element of N, meaning N has trivial centre and every automorphism is inner.

*True by definition.* MSC 20E22 (Extensions, wreath products, and other compositions of groups). arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A group N is complete if every automorphism of N is conjugation by exactly one element of N. Equivalently, N has trivial centre and every automorphism is inner.

**Problem.** If a normal subgroup N of G is complete, then G is the direct product of N and the elements that commute with N.

**How the definition helps.** Each g in G acts on the normal subgroup N by an automorphism, which completeness writes as conjugation by a unique φ(g) in N (our own). Uniqueness makes φ a homomorphism that is the identity on N, and its kernel is the centralizer C of N. Then g = φ(g)·(φ(g)⁻¹g), and N ∩ C is the trivial centre of N, so G = N × C (our own).

**Wikipedia:** [Complete group](https://en.wikipedia.org/wiki/Complete_group). It says: “If the kernel, N, is a complete group then the extension splits:”

**Sources:** none listed.

### Counting extensions up to equivalence, not isomorphism, lets H² classify them

**Remember:** An extension of G by A is E with normal subgroup A and E/A ≅ G, central if A ⊆ Z(E); equivalent extensions have an isomorphism fixing A and inducing the identity on G.

*Makes the theorem clean to state or prove.* MSC 20E22 (Extensions, wreath products, and other compositions of groups), 20J06. arXiv math.GR. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** An extension of a group G by a group A is a group E that contains A as a normal subgroup, with an isomorphism E/A ≅ G. Two extensions are equivalent if some isomorphism E → E′ is the identity on A and induces the identity on G. An extension is central if A lies in the centre of E.

**Problem.** Let A be an abelian group with trivial action of G. The equivalence classes of central extensions of G by A correspond one-to-one to H²(G, A), and the split extension A × G corresponds to 0.

**How the definition helps.** Equivalence that fixes both ends is exactly what the cocycle of a section records (our own). A set-theoretic section of the quotient map fails to be multiplicative by an A-valued 2-cocycle, and changing the section adds a coboundary (our own). The extension classification theorem identifies the classes, and a homomorphic section gives the zero cocycle (our own). Isomorphism of the middle groups alone would not do, because isomorphic groups E and E′ can give inequivalent extensions.

**Wikipedia:** [Group extension](https://en.wikipedia.org/wiki/Group_extension). It says: “It may happen that the extensions 1→K→G→H→1 and 1→K→G′→H→1 are inequivalent but G and G′ are isomorphic as groups.”

**Sources:** none listed.

### Crossed homomorphisms as sections of the semidirect product match complements

**Remember:** For G acting on abelian M, a crossed homomorphism d: G → M satisfies d(gh) = d(g) + g·d(h), equivalently making g ↦ (d(g), g) a section into M ⋊ G.

*True by definition.* MSC 20E22 (Extensions, wreath products, and other compositions of groups), 20J06. arXiv math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let a group G act on an abelian group M. A crossed homomorphism is a map d: G → M with d(gh) = d(g) + g·d(h) for all g, h ∈ G. Equivalently, g ↦ (d(g), g) is a homomorphism from G to M ⋊ G, a section of the projection onto G (our own).

**Problem.** Crossed homomorphisms from G to M correspond to complements of M in M ⋊ G. A complement is a subgroup that meets M trivially and, with M, generates the whole group.

**How the definition helps.** Such a section has a complement as image, and a complement projects bijectively onto G, so it comes from exactly one section (our own). The projection is injective on a complement because it meets M trivially, and surjective because it and M generate the group.

**nLab:** [Beck module](https://ncatlab.org/nlab/show/Beck+module). It says: “M-valued derivations of G are precisely crossed homomorphisms G → M”

**Sources:** none listed.

### Only perfect groups have a universal central extension

**Remember:** A central extension of G is a surjection E → G with kernel in Z(E), and it is universal if it has a unique map over G to every central extension of G.

*Makes the theorem clean to state or prove.* MSC 20E22 (Extensions, wreath products, and other compositions of groups), 20J05. arXiv math.GR. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A central extension of G is a surjection E → G whose kernel lies in the centre of E. It is universal if it has exactly one map over G to every other central extension of G.

**Problem.** A group has a universal central extension exactly when it is perfect, that is, equal to its commutator subgroup. For a finite perfect group, this extension is unique up to isomorphism and perfect, with kernel the Schur multiplier H₂(G, ℤ).

**How the definition helps.** Let p: U → G be universal, and let f be a homomorphism from U to an abelian group A. Then u ↦ (p(u), 0) and u ↦ (p(u), f(u)) both map U to the central extension G × A, so f = 0 (our own). So U and G are perfect, and for perfect G = F/R with F free, \[F,F\]/\[F,R\] is universal with kernel H₂(G, ℤ) by Hopf’s formula. Two universal extensions map uniquely to each other, so they are isomorphic (our own).

**Wikipedia:** [Schur multiplier](https://en.wikipedia.org/wiki/Schur_multiplier), [Perfect group](https://en.wikipedia.org/wiki/Perfect_group). It says: “It is also called more briefly a universal central extension, but note that there is no largest central extension, as the direct product of G and an abelian group form a central extension of G of arbitrary size.”

**Sources:**

- [I. Schur, Über die Darstellung der endlichen Gruppen durch gebrochen lineare Substitutionen, Journal für die reine und angewandte Mathematik 127 (1904) 20–50](https://doi.org/10.1515/crll.1904.127.20)

### Using all functions in the wreath product lets it contain every extension

**Remember:** The unrestricted regular wreath product A Wr H is the semidirect product A<sup>H</sup> ⋊ H of pointwise functions H → A with H shifting arguments via (h·φ)(g) = φ(h⁻¹g).

*Makes the theorem clean to state or prove.* MSC 20E22 (Extensions, wreath products, and other compositions of groups). arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The unrestricted regular wreath product A Wr H is the semidirect product of the group A<sup>H</sup> of all functions from H to A, multiplied pointwise, by H, which acts by shifting the argument: (h·φ)(g) = φ(h<sup>-1</sup>g).

**Problem.** Krasner–Kaloujnine theorem: if A is a normal subgroup of a group G with quotient H = G/A, then G is isomorphic to a subgroup of A Wr H.

**How the definition helps.** Because every function from H to A is allowed, each element x of G can record how it moves a full set of coset representatives. Choose representatives t<sub>u</sub> of the cosets of A, one for each u in H, and let ψ: G → H be the quotient map; then f<sub>x</sub>(u) = t<sub>u</sub><sup>-1</sup> x t\_{ψ(x)<sup>-1</sup>u} takes values in A, and x ↦ (f<sub>x</sub>, ψ(x)) is an injective homomorphism by a short cancellation. When H is infinite, f<sub>x</sub> can be nontrivial at infinitely many u, so functions of finite support would not be enough for this construction. The work is only this computation.

**Wikipedia:** [Universal embedding theorem](https://en.wikipedia.org/wiki/Universal_embedding_theorem), [Wreath product](https://en.wikipedia.org/wiki/Wreath_product). It says: “is isomorphic to a subgroup of the regular wreath product”

**Sources:**

- [John D. Dixon and Brian Mortimer, Permutation Groups, Graduate Texts in Mathematics 163 (1996).](https://doi.org/10.1007/978-1-4612-0731-3)

### Acting on a rooted tree makes the Grigorchuk group residually finite

**Remember:** The Grigorchuk group is generated on the infinite rooted binary tree by root-swap a and the automorphisms b = (a, c), c = (a, d), d = (1, b) acting on the two subtrees.

*True by definition.* MSC 20E26 (Residual properties and generalizations; residually finite groups), 20E08, 20F50. arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Grigorchuk group is the group of automorphisms of the infinite rooted binary tree generated by four automorphisms a, b, c, d. Here a swaps the two subtrees below the root, and b, c, d act on the left and right subtrees by the rules b = (a, c), c = (a, d) and d = (1, b).

**Problem.** The Grigorchuk group is residually finite: every nontrivial element survives in some finite quotient.

**How the definition helps.** Restricting to the first n levels of the tree is a homomorphism into the finite group of automorphisms of that finite tree. A nontrivial automorphism moves some vertex, which lies at some finite level n, so the element survives in that finite quotient. The same argument works for every group that acts faithfully on a rooted tree with finite levels; a description by generators and relations, which cannot be finite for this group, would not show it. The work moves into the properties that the definition does not give for free, such as that the group is infinite and that every element has order a power of 2.

**Wikipedia:** [Grigorchuk group](https://en.wikipedia.org/wiki/Grigorchuk_group). It says: “The groups Aut(T\[n\]) are finite and for every nontrivial g in G there exists n such that”

**Sources:**

- [R. I. Grigorchuk, On Burnside's problem on periodic groups, Functional Analysis and Its Applications 14 (1980).](https://doi.org/10.1007/bf01078416)

### Finite quotients detect surviving elements

**Remember:** A group is residually finite if every nonidentity element is nontrivial in some finite quotient, while the profinite completion map sends elements to their finite-quotient tuples.

*Rules out counterexamples.* MSC 20E26 (Residual properties and generalizations; residually finite groups), 20E18. arXiv math.GR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A group is residually finite if each element other than the identity has nontrivial image in some finite quotient. The profinite completion map sends each element to its tuple of images in all finite quotients.

**Problem.** The map from a group to its profinite completion is injective exactly for residually finite groups.

**How the definition helps.** An element lies in the kernel exactly when its image in every finite quotient is trivial, so the kernel is trivial exactly for residually finite groups. The additive group ℚ is not residually finite (our own). Every rational is m times another rational, so every map to a finite group of order m is trivial (our own).

**Wikipedia:** [Profinite group](https://en.wikipedia.org/wiki/Profinite_group). It says: “The homomorphism η is injective if and only if the group G is residually finite”

**Sources:** none listed.

### Quasisimple groups have central proper normal subgroups

**Remember:** A quasisimple group is a perfect group, generated by its commutators, whose quotient by its centre is nonabelian simple.

*Rules out counterexamples.* MSC 20E32 (Simple groups). arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A quasisimple group is a perfect group, one generated by its commutators, whose quotient by its centre is nonabelian simple.

**Problem.** Every proper normal subgroup of a quasisimple group lies in its center.

**How the definition helps.** If N mapped onto the simple quotient G/Z(G), then G = NZ(G), so G/N would be abelian and perfect, hence trivial (our own). So the image of N is trivial, and N lies in Z(G) (our own). Without perfectness, A₅ × C₂ has a simple quotient by its centre, yet A₅ × {1} is a noncentral proper normal subgroup (our own).

**Paper or page:** [Quasirandom and quasisimple groups](https://arxiv.org/abs/2404.05550v3). It says: “Let G be a quasisimple group, and let N ◁ G be a proper normal subgroup. Then N ⊆ Z(G), and G/N is again quasisimple.”

**Sources:**

- [Quasirandom and quasisimple groups, Lemma 2.10](https://arxiv.org/abs/2404.05550v3)

### BN-pair axioms make the Bruhat decomposition a closure argument

**Remember:** A BN-pair in G has subgroups B, N generating G, T = B ∩ N normal in N, W = N/T generated by involutions S, and for s ∈ S, w ∈ W both sBw ⊆ BswB ∪ BwB and sBs ≠ B.

*True by definition.* MSC 20E42 (Groups with a BN-pair; buildings), 51E24. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A BN-pair in a group G is a pair of subgroups B and N that generate G, with T = B ∩ N normal in N and the quotient W = N/T generated by a set S of elements of order 2. For each s ∈ S and each w ∈ W the axioms require sBw ⊆ BswB ∪ BwB and sBs ≠ B, where s and w also stand for representatives in N.

**Problem.** A group G with a BN-pair is the disjoint union of the double cosets BwB, one for each element w of the group W.

**How the definition helps.** The union of all the double cosets BwB contains 1 and is closed under left multiplication by B and, by the axiom sBw ⊆ BswB ∪ BwB, by each s ∈ S; these elements generate G, so the union is all of G (our own). Distinct elements of W give distinct double cosets, by a short induction on word length that uses the same axiom (our own). The work went into checking the axioms in each group, for example in GL<sub>n</sub> with B the upper triangular matrices and N the monomial matrices.

**Wikipedia:** [Bruhat decomposition](https://en.wikipedia.org/wiki/Bruhat_decomposition), [(B, N) pair](https://en.wikipedia.org/wiki/%28B%2C_N%29_pair). It says: “More generally, any group with a (B, N) pair has a Bruhat decomposition.”

**Sources:**

- [P. Abramenko and K. S. Brown, Buildings: Theory and Applications, Graduate Texts in Mathematics 248, Springer, 2008](https://doi.org/10.1007/978-0-387-78835-7)

### BN-pair axioms prove simplicity for all groups of Lie type at once

**Remember:** A BN-pair in G has B, N generating G with B ∩ N normal in N, W = N/(B ∩ N) generated by involutions S, and every s ∈ S obeying sBw ⊆ BswB ∪ BwB and sBs⁻¹ ⊈ B.

*Makes the theorem clean to state or prove.* MSC 20E42 (Groups with a BN-pair; buildings), 20D06. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A BN-pair in a group G is a pair of subgroups B and N that generate G, with B ∩ N normal in N. The quotient W = N/(B ∩ N) must be generated by a set S of involutions. Each s in S must satisfy sBw ⊆ BswB ∪ BwB for all w in W, and sBs⁻¹ ⊈ B.

**Problem.** Let G have a BN-pair with B solvable and with the intersection of all conjugates of B trivial. If S does not split into two nonempty commuting parts and G equals its commutator subgroup, then G is simple.

**How the definition helps.** For a normal subgroup H, the axioms and the condition on S force HB to be B or G (our own). If HB = B, then H lies in every conjugate of B, so H is trivial (our own). If HB = G, then G/H is a quotient of B, so it is solvable and perfect, and H = G (our own). The proof uses only these axioms, so one argument covers every group of Lie type.

**Wikipedia:** [(B, N) pair](https://en.wikipedia.org/wiki/%28B%2C_N%29_pair), [Group of Lie type](https://en.wikipedia.org/wiki/Group_of_Lie_type). It says: “a (B, N) pair is a structure on groups of Lie type that allows one to give uniform proofs of many results, instead of giving a large number of case-by-case proofs.”

**Sources:**

- [J. Tits, Algebraic and abstract simple groups, Annals of Mathematics 80 (1964) 313–329](https://doi.org/10.2307/1970394)

### A coset absorbs twisted conjugation

**Remember:** For an automorphism φ of G, the φ-twisted conjugates of x are hxφ(h)⁻¹, while G ⋊ ⟨t⟩ adjoins an infinite-order element t with tgt⁻¹ = φ(g).

*True by definition.* MSC 20E45 (Conjugacy classes for groups). arXiv math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let φ be an automorphism of a group G. The φ-twisted conjugates of x in G are the elements hxφ(h)⁻¹ for h in G. The semidirect product G ⋊ ⟨t⟩ adjoins an element t of infinite order with tgt⁻¹ = φ(g) for all g in G.

**Problem.** The map x ↦ xt matches the φ-twisted conjugacy classes of G with the conjugacy classes of G ⋊ ⟨t⟩ that lie in the coset Gt.

**How the definition helps.** Ordinary conjugation of xt by h in G gives h(xt)h⁻¹ = hxφ(h)⁻¹t, the twisted formula followed by t (our own). Conjugation by t adds no new classes, because t(xt)t⁻¹ = x⁻¹(xt)x (our own).

**Paper or page:** [Twisted Conjugacy in Big Mapping Class Groups](https://arxiv.org/abs/2112.06612v2). It says: “The map x ↦ xt gives a bijection between the set of φ-twisted conjugacy classes of G and the set of conjugacy classes of Gφ contained in the coset G · t.”

**Sources:**

- [Sushil Bhunia and Swathi Krishna, Twisted Conjugacy in Big Mapping Class Groups, Corollary 2.9](https://arxiv.org/abs/2112.06612v2)

### Counting generators minus relators shows that finite groups have non-positive deficiency

**Remember:** The deficiency of a finite presentation ⟨S \| R⟩ is \|S\| − \|R\|, and def(G) is the largest deficiency among all finite presentations of G.

*Makes the theorem clean to state or prove.* MSC 20F05 (Generators, relations, and presentations of groups), 20J06. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The deficiency of a finite presentation ⟨S \| R⟩ is \|S\| − \|R\|, the number of generators minus the number of relators. The deficiency def(G) of a finitely presented group G is the largest deficiency of its finite presentations.

**Problem.** Every finite group G has deficiency at most 0, and its Schur multiplier H<sub>2</sub>(G, ℤ) can be generated by −def(G) elements.

**How the definition helps.** Making a presentation abelian turns it into linear algebra: the abelianization is ℤ<sup>\|S\|</sup> modulo the subgroup generated by \|R\| vectors, which has rank at least \|S\| − \|R\| (our own). So the deficiency of every presentation is at most the rank of the abelianization, which shows that the maximum exists, and for a finite group that rank is 0. The second bound needs Hopf's formula: with G = F/N for the free group F on S, the abelian group N/\[F, N\] is generated by the \|R\| relators and is the Schur multiplier plus a free abelian group of rank \|S\|, so the multiplier needs at most \|R\| − \|S\| generators (our own).

**Wikipedia:** [Presentation of a group](https://en.wikipedia.org/wiki/Presentation_of_a_group). It says: “The deficiency of a finite group is non-positive.”

**Sources:**

- [D. B. A. Epstein, Finite presentations of groups and 3-manifolds, Quarterly Journal of Mathematics 12 (1961).](https://doi.org/10.1093/qmath/12.1.205)

### Defining finitely presented groups as compact objects makes retracts finitely presented

**Remember:** A group G is compact if colim Hom(G, Dᵢ) → Hom(G, colim Dᵢ) is bijective for every small filtered diagram D, so maps factor through a stage and match at a later stage.

*True by definition. Confidence: medium.* MSC 20F05 (Generators, relations, and presentations of groups), 18C35. arXiv math.GR, math.CT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A group G is compact if every map from G into a filtered colimit of groups, such as an increasing union, factors through some stage. Two such factorizations that agree in the colimit must agree at a later stage. Equivalently, colim Hom(G, Dᵢ) → Hom(G, colim Dᵢ) is bijective for every small filtered diagram D.

**Problem.** A retract of a compact group is compact, so a retract of a finitely presented group is finitely presented. Here H is a retract of G when maps i: H → G and r: G → H satisfy r∘i = identity.

**How the definition helps.** Composing with r and i makes Hom(H, −) a retract of Hom(G, −), and a retract of a bijection is a bijection (our own). For example, a map f from H gives f∘r, which factors through a stage, and composing with i then factors f (our own). The theorem that compact groups are exactly the finitely presented groups gives the second statement.

**nLab:** [compact object](https://ncatlab.org/nlab/show/compact+object). It says: “In C = Grp an object is compact precisely if it is finitely presented as a group.”

**Sources:** none listed.

### Defining Fox derivatives as coordinates makes Fox's fundamental formula hold by definition

**Remember:** With ε: ℤF → ℤ summing coefficients on a free group F = ⟨xᵢ⟩, the Fox derivative ∂u/∂xᵢ is the (xᵢ − 1)-coordinate of u − ε(u) in ker(ε) as a free left ℤF-module.

*True by definition. Confidence: medium.* MSC 20F05 (Generators, relations, and presentations of groups), 16S34. arXiv math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let F be a free group on generators xᵢ, and let ε: ℤF → ℤ sum the coefficients. The kernel of ε is a free left ℤF-module with basis the elements xᵢ − 1. The Fox derivative ∂u/∂xᵢ of u in ℤF is the coordinate of u − ε(u) at xᵢ − 1 in this basis.

**Problem.** For every element u of ℤF, with ε(u) the sum of its coefficients, u − ε(u) equals the sum over i of (∂u/∂xᵢ)(xᵢ − 1).

**How the definition helps.** The formula only writes u − ε(u) in the basis, so it holds by definition (our own). The work moves to the theorem that the elements xᵢ − 1 form a free left basis of the augmentation ideal (our own).

**nLab:** [Fox derivative](https://ncatlab.org/nlab/show/Fox+derivative). It says: “u − ε(u) 1<sub>F</sub> = ∑ᵢ (∂u/∂xᵢ)(xᵢ − 1)”

**Sources:**

- [Ralph H. Fox, Free Differential Calculus. I: Derivation in the Free Group Ring (1953).](https://doi.org/10.2307/1969736)

### Recursive presentations let Higman's theorem name the subgroups of finitely presented groups

**Remember:** A finitely generated group is recursively presented if it has finitely many generators and a set of relators a computer program can list, without deciding membership.

*Makes the theorem clean to state or prove.* MSC 20F05 (Generators, relations, and presentations of groups), 20F10, 20E06. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finitely generated group is recursively presented when it has a presentation with finitely many generators and a set of relators that a computer program can list. The list may be infinite, and the program need not decide which words are relators.

**Problem.** Higman's embedding theorem: a finitely generated group is isomorphic to a subgroup of some finitely presented group if and only if it is recursively presented. In particular, one finitely presented group contains a copy of every finitely presented group.

**How the definition helps.** The concept matches the easy direction exactly: the relations of a finitely generated subgroup of a finitely presented group are the consequences of finitely many relators that are words in the subgroup's generators, and a program can list these. Without the concept there is no description of this class of groups to state. The hard direction, that every recursively presented group embeds, is Higman's construction by a sequence of HNN extensions.

**Wikipedia:** [Higman's embedding theorem](https://en.wikipedia.org/wiki/Higman%27s_embedding_theorem). It says: “so the recursively presented finitely generated groups are (up to isomorphism) exactly the finitely generated subgroups of finitely presented groups.”

**Sources:**

- [Graham Higman, Subgroups of finitely presented groups, Proceedings of the Royal Society A 262 (1961).](https://doi.org/10.1098/rspa.1961.0132)

### The small cancellation condition C′(1/6) makes Dehn's algorithm solve the word problem

**Remember:** Closing cyclically reduced relators under cyclic shifts and inverses, a piece starts two distinct relators, and C′(λ) requires each piece starting a relator r to have length &lt; λ\|r\|.

*Makes the theorem clean to state or prove.* MSC 20F06 (Cancellation theory of groups; application of van Kampen diagrams), 20F10. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Close the cyclically reduced relators under cyclic shifts and inverses. A piece is a nonempty word that begins two distinct relators of this set, so it is where two relators overlap. The condition C′(λ) requires every piece that begins a relator r to have length less than λ\|r\|.

**Problem.** For a C′(1/6) presentation, a freely reduced word equals the identity if and only if Dehn's algorithm reduces it to the empty word. So the word problem is solvable for finite C′(1/6) presentations.

**How the definition helps.** Short overlaps make Greendlinger's lemma apply: every nonempty freely reduced word equal to the identity contains more than half of some relator. Replacing that half by the inverse of the shorter rest keeps the group element and shortens the word. So Dehn's algorithm reaches the empty word exactly for words equal to the identity, and it always stops (our own).

**Wikipedia:** [Small cancellation theory](https://en.wikipedia.org/wiki/Small_cancellation_theory). It says: “Note that the assumption λ ≤ 1/6 implies that (1 − 3λ) ≥ 1/2, so that w contains a subword more than a half of some defining relator.”

**Sources:** none listed.

### Van Kampen diagrams in the square tiling give ℤ<sup>2</sup> a quadratic Dehn function

**Remember:** A van Kampen diagram for w is a finite, connected, simply connected planar 2-complex with boundary w and face boundaries reading relators or inverses; w's area is its fewest faces.

*True by definition.* MSC 20F06 (Cancellation theory of groups; application of van Kampen diagrams), 20F65, 20F05. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A van Kampen diagram for a word w over a group presentation is a finite, connected and simply connected planar 2-complex with labelled directed edges, in which the boundary reads w and the boundary of each face reads a relator or its inverse. The area of w is the least number of faces in such a diagram.

**Problem.** The group ℤ<sup>2</sup> = ⟨a, b \| aba<sup>-1</sup>b<sup>-1</sup>⟩ has a quadratic Dehn function. The largest area of a word of length at most n that equals 1 is at most n<sup>2</sup>/4, and for n = 4m it is at least m<sup>2</sup>.

**How the definition helps.** Every diagram over this presentation maps, label by label, into the square tiling of the plane, so the area of a word is a count of unit squares (our own). Upper bound: moving a letter a<sup>±1</sup> past an adjacent letter b<sup>±1</sup> adds one square, and sorting a word of length n takes at most n<sup>2</sup>/4 such moves (our own). Lower bound: the boundary of a diagram for a<sup>m</sup> b<sup>m</sup> a<sup>-m</sup> b<sup>-m</sup> maps once around an m × m square, so the diagram must cover each of its m<sup>2</sup> unit squares (our own). The work went into van Kampen's lemma, which says that this area equals the least number of relator conjugates whose product is the word in the free group.

**Wikipedia:** [Dehn function](https://en.wikipedia.org/wiki/Dehn_function), [Van Kampen diagram](https://en.wikipedia.org/wiki/Van_Kampen_diagram). It says: “This fact can be used to show that Area(w) is the smallest number of 2-cells in a van Kampen diagram over (∗) with boundary cycle labelled by w.”

**Sources:**

- [M. R. Bridson, The geometry of the word problem, in Invitations to Geometry and Topology, Oxford University Press (2002) 29–91](https://doi.org/10.1093/oso/9780198507727.003.0002)

### Complete rewriting systems give each group element one irreducible word

**Remember:** A group rewriting system gives rules u → v generating equality; it is complete when terminating, with no infinite forward chain, and confluent, so any two forward chains rejoin.

*True by definition.* MSC 20F10 (Word problems, other decision problems, connections with logic and automata (group-theoretic aspects)), 68Q42, 20F05. arXiv math.GR, cs.LO. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A rewriting system for a group is a set of rules u → v between words in the generators and their inverses such that two words are equal in the group exactly when a chain of rule applications, forward or backward, connects them. It is complete when it is terminating, meaning no infinite chain of forward rewrites exists, and confluent, meaning any two chains of forward rewrites from one word can be continued to a common word.

**Problem.** If a group has a finite complete rewriting system, then two words are equal in the group exactly when they rewrite to the same irreducible word. So its word problem is solvable.

**How the definition helps.** Termination gives every word an irreducible form, and confluence makes that form the same for all words that represent the same element (our own). So deciding equality is rewriting and then comparing two strings, and with finitely many rules each step is a finite search. The work moves into finding a complete system, which the Knuth–Bendix completion procedure attempts by adding rules that resolve overlaps; the procedure may run forever.

**Wikipedia:** [Knuth–Bendix completion algorithm](https://en.wikipedia.org/wiki/Knuth%E2%80%93Bendix_completion_algorithm). It says: “When the algorithm succeeds, it effectively solves the word problem for the specified algebra.”

**Sources:**

- [Donald E. Knuth and Peter B. Bendix, Simple word problems in universal algebras, in Computational Problems in Abstract Algebra (1970).](https://doi.org/10.1016/b978-0-08-012975-4.50028-x)

### Conjugacy separability decides the conjugacy problem

**Remember:** A group is conjugacy separable if non-conjugate elements have non-conjugate images in some finite quotient, equivalently every conjugacy class is closed in the profinite topology.

*Makes the theorem clean to state or prove.* MSC 20F10 (Word problems, other decision problems, connections with logic and automata (group-theoretic aspects)), 20E26. arXiv math.GR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A group is conjugacy separable when any two elements that are not conjugate have non-conjugate images in some finite quotient of the group. Equivalently, every conjugacy class is closed in the profinite topology.

**Problem.** A finitely presented conjugacy separable group has solvable conjugacy problem (Mostowski): an algorithm decides whether two words represent conjugate elements.

**How the definition helps.** Conjugacy separability gives every non-conjugate pair a finite witness, so both answers can be found by search. One search lists elements z and consequences of the relators to find y = z x z<sup>-1</sup>; the other lists homomorphisms to finite symmetric groups, which only need the finitely many relators checked, and tests whether the images of x and y are conjugate inside the image of the group (our own). The definition says exactly that the second search succeeds whenever the first cannot, so the algorithm always stops. The work moves into proving conjugacy separability for particular groups, such as free groups and polycyclic groups.

**Wikipedia:** [Residually finite group](https://en.wikipedia.org/wiki/Residually_finite_group), [Conjugacy problem](https://en.wikipedia.org/wiki/Conjugacy_problem). It says: “A group in which every conjugacy class is closed in the profinite topology is called conjugacy separable.”

**Sources:**

- [A. W. Mostowski, On the decidability of some problems in special classes of groups, Fundamenta Mathematicae 59 (1966).](https://doi.org/10.4064/fm-59-2-123-135)

### Markov properties make triviality, finiteness and commutativity undecidable at once

**Remember:** An isomorphism-invariant property P of finitely presented groups is Markov if some finitely presented A\_+ has P and some finitely presented A\_- embeds in no such group with P.

*Makes the theorem clean to state or prove.* MSC 20F10 (Word problems, other decision problems, connections with logic and automata (group-theoretic aspects)), 03D40. arXiv math.GR, math.LO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A property P of finitely presented groups is a Markov property when it is preserved by isomorphism, some finitely presented group A\_+ has P, and some finitely presented group A\_- embeds in no finitely presented group with P.

**Problem.** Adian–Rabin theorem: for a Markov property P, no algorithm decides from a finite presentation whether the group it defines has P. So no algorithm decides whether a finitely presented group is trivial, finite, abelian, nilpotent, solvable, free or torsion-free.

**How the definition helps.** The concept turns seven undecidability results into seven two-line checks of one hypothesis. In each case A\_+ is the trivial group: for trivial and finite take A\_- = ℤ, for abelian, nilpotent and solvable take A\_- a free group of rank 2, and for free and torsion-free take A\_- = ℤ/2 (our own choices, except for finite). The work moves into the Adian–Rabin theorem, which reduces to the Novikov–Boone theorem by amalgamated products and HNN extensions.

**Wikipedia:** [Adian–Rabin theorem](https://en.wikipedia.org/wiki/Adian%E2%80%93Rabin_theorem). It says: “For example, being a finite group is a Markov property: We can take A\_+ to be the trivial group and we can take A\_- to be the infinite cyclic group ℤ.”

**Sources:**

- [Michael O. Rabin, Recursive unsolvability of group theoretic problems, Annals of Mathematics 67 (1958).](https://doi.org/10.2307/1969933)

### Multiplier automata solve the word problem of automatic groups in quadratic time

**Remember:** For finite inverse-closed A generating G, an automatic structure has regular language L surjecting onto G and multiplier automata recognizing w<sub>1</sub> a = w<sub>2</sub> on L × L for a ∈ A ∪ {1}.

*Makes the theorem clean to state or prove.* MSC 20F10 (Word problems, other decision problems, connections with logic and automata (group-theoretic aspects)), 20F65, 68Q45. arXiv math.GR, cs.FL. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An automatic structure on a group G with a finite generating set A, closed under inverses, is a regular language L of words in A, recognized by a finite automaton called the word acceptor, that contains at least one word for each element of G. For each a in A and for a = 1 it also has a finite automaton, called a multiplier, that accepts a pair (w<sub>1</sub>, w<sub>2</sub>) of words of L exactly when w<sub>1</sub> a = w<sub>2</sub> in G.

**Problem.** Every automatic group has word problem solvable in quadratic time: one can decide whether a word of length n is the identity in time proportional to n<sup>2</sup>.

**How the definition helps.** The multipliers are the algorithm. Start from an accepted word for the identity and, for each letter a of the input in turn, run the multiplier for a with its first word fixed to find an accepted word for the next prefix, in time linear in the current word (our own). A pumping argument on the multiplier shows that this word can be chosen at most a constant longer each time, so the n steps take time proportional to n<sup>2</sup>, and the multiplier for 1 then tests whether the last word equals the accepted word for the identity. The work moves into building automatic structures for particular groups, such as hyperbolic groups and braid groups.

**Wikipedia:** [Automatic group](https://en.wikipedia.org/wiki/Automatic_group). It says: “Automatic groups have word problem solvable in quadratic time.”

**Sources:**

- [D. B. A. Epstein, J. W. Cannon, D. F. Holt, S. V. F. Levy, M. S. Paterson and W. P. Thurston, Word Processing in Groups (1992).](https://doi.org/10.1201/9781439865699)

### Recursive presentations make an unsolvable word problem easy to build before Higman embeds it

**Remember:** A finitely generated group is recursively presented when a computer program can list its relators, even when no program can decide relator membership.

*Makes the theorem clean to state or prove.* MSC 20F10 (Word problems, other decision problems, connections with logic and automata (group-theoretic aspects)), 03D40, 20F05. arXiv math.GR, math.LO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finitely generated group is recursively presented when a computer program can list its relators. Listing is weaker than deciding: a set of integers can be listable by a program while no program decides membership in it.

**Problem.** There is a finitely presented group with unsolvable word problem (the Novikov–Boone theorem).

**How the definition helps.** A listable set of relators can encode an undecidable set, and Higman's embedding theorem then makes the presentation finite. For a listable but undecidable set S of positive integers, take generators a, b, c, d and the relators a<sup>-n</sup> b a<sup>n</sup> = c<sup>-n</sup> d c<sup>n</sup> for n in S; a normal form argument shows that this relation holds exactly for n in S, so the word problem of this recursively presented group is unsolvable (our own). Higman's theorem puts the group inside a finitely presented group, which then has unsolvable word problem too, because solvability passes to finitely generated subgroups. All the work moves into Higman's embedding theorem; Novikov and Boone first proved the result by other methods.

**Wikipedia:** [Higman's embedding theorem](https://en.wikipedia.org/wiki/Higman%27s_embedding_theorem), [Word problem for groups](https://en.wikipedia.org/wiki/Word_problem_for_groups). It says: “Higman's embedding theorem also implies the Novikov-Boone theorem (originally proved in the 1950s by other methods) about the existence of a finitely presented group with algorithmically undecidable word problem.”

**Sources:**

- [Graham Higman, Subgroups of finitely presented groups, Proceedings of the Royal Society A 262 (1961).](https://doi.org/10.1098/rspa.1961.0132)

### Residual finiteness decides word problems

**Remember:** A group is residually finite when every nonidentity element maps nontrivially into some finite quotient.

*Rules out counterexamples.* MSC 20F10 (Word problems, other decision problems, connections with logic and automata (group-theoretic aspects)), 20E26. arXiv math.GR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A group is residually finite if every nonidentity element has nonidentity image in some finite quotient.

**Problem.** A finitely presented residually finite group has an algorithm to decide if a word in its generators is the identity.

**How the definition helps.** Residual finiteness gives every nonidentity word a finite witness, so both answers can be found by search (our own). One search derives consequences of the relators; the other tries maps to finite groups until one keeps the word. Boone's finitely presented group with unsolvable word problem is therefore not residually finite (our own).

**nLab:** [residually finite group](https://ncatlab.org/nlab/show/residually+finite+group). It says: “The intersection of all normal subgroups N ⊂ G of finite index \[G : N\] ∈ ℕ is trivial.”

**Wikipedia:** [Residually finite group](https://en.wikipedia.org/wiki/Residually_finite_group). It says: “Finitely presented residually finite groups have a solvable word problem”

**Sources:** none listed.

### Self-similar rules give the Grigorchuk group a solvable word problem

**Remember:** Writing level-one-fixing tree automorphisms as subtree pairs (u, v), the Grigorchuk group is generated by subtree-swap a and b = (a, c), c = (a, d), d = (1, b).

*Makes the theorem clean to state or prove.* MSC 20F10 (Word problems, other decision problems, connections with logic and automata (group-theoretic aspects)), 20E08, 20F65. arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An automorphism of the rooted binary tree that fixes the two vertices of level one is written as a pair (u, v): its actions on the left and right subtrees. The Grigorchuk group is generated by a, which swaps the two subtrees, and by b, c, d, which are given in terms of each other by b = (a, c), c = (a, d) and d = (1, b).

**Problem.** The Grigorchuk group has solvable word problem.

**How the definition helps.** The pair rules turn one word into two words of about half the length. First shorten a word with a<sup>2</sup> = b<sup>2</sup> = c<sup>2</sup> = d<sup>2</sup> = 1 and bc = d, cd = b, db = c, so that a alternates with single letters b, c, d; it is the identity exactly when it has an even number of letters a and both u and v in w = (u, v) are the identity. The rules above, with aba = (c, a), aca = (d, a) and ada = (b, 1), compute u and v letter by letter, and only the letters b, c, d contribute, one letter to each side, so u and v have length at most (\|w\| + 1)/2: this is the contraction property. After about log<sub>2</sub> \|w\| rounds, shortening each time, every word has length at most one and is checked directly (our own count).

**Wikipedia:** [Grigorchuk group](https://en.wikipedia.org/wiki/Grigorchuk_group). It says: “The group G has solvable word problem and solvable conjugacy problem (consequence of the contraction property).”

**Sources:**

- [R. I. Grigorchuk, Degrees of growth of finitely generated groups, and the theory of invariant means, Mathematics of the USSR-Izvestiya 25 (1985).](https://doi.org/10.1070/im1985v025n02abeh001281)

### Simplicity gives every recursively presented simple group a solvable word problem

**Remember:** A group S is simple when its only quotients are S and the trivial group, and a presentation is recursive when a program can list its relators.

*Makes the theorem clean to state or prove.* MSC 20F10 (Word problems, other decision problems, connections with logic and automata (group-theoretic aspects)), 20E32. arXiv math.GR, math.LO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A group S is simple when its only quotient groups are S itself and the trivial group. A presentation is recursive when a computer program can list its set of relators.

**Problem.** Kuznetsov's theorem: every recursively presented simple group has solvable word problem.

**How the definition helps.** Simplicity turns 'w is not the identity' into something a search can confirm. Fix one nontrivial element a; adding a word w as a new relator gives a quotient of S, so by simplicity a becomes 1 exactly when w is not the identity in S. Both 'w = 1 in S' and 'a = 1 after adding w' can be confirmed by listing all consequences of a listable set of relators, so running the two searches side by side always stops. The method is not uniform over all simple groups, because one must know a nontrivial element a.

**Wikipedia:** [Word problem for groups](https://en.wikipedia.org/wiki/Word_problem_for_groups). It says: “A recursively presented simple group S has solvable word problem.”

**Sources:** none listed.

### Subgroup separability decides subgroup membership

**Remember:** A group G is subgroup separable when every finitely generated subgroup H and g ∉ H satisfy q(g) ∉ q(H) for some map q onto a finite group.

*Rules out counterexamples.* MSC 20F10 (Word problems, other decision problems, connections with logic and automata (group-theoretic aspects)), 20E26. arXiv math.GR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A group G is subgroup separable if finite quotients separate each finitely generated subgroup from every element outside it. That is, for every finitely generated subgroup H and every g ∉ H, some map q onto a finite group has q(g) ∉ q(H).

**Problem.** Let G be a subgroup separable Artin group, a group given by finitely many generators and braid-type relations sts… = tst… between pairs of them. An algorithm decides membership in any subgroup of G given by finitely many generators.

**How the definition helps.** Separability gives every nonmember a finite witness, so both answers can be found by search (our own). One search lists products of the subgroup generators; the other tries finite quotients until the input's image leaves the subgroup's image. Mihailova's subgroup of F₂ × F₂, a right-angled Artin group, has undecidable membership, so F₂ × F₂ is not subgroup separable (our own).

**Paper or page:** [Membership problems in braid groups and Artin groups](https://arxiv.org/abs/2409.11335v3). It says: “Every subgroup separable Artin group has decidable rational subset membership problem.”

**Sources:** none listed.

### Treating the word problem as a language makes it regular exactly for finite groups

**Remember:** The word problem W(G, X) is the language of words in X and X⁻¹ equalling the identity in G, and a language is regular when a finite automaton recognizes it.

*Makes the theorem clean to state or prove.* MSC 20F10 (Word problems, other decision problems, connections with logic and automata (group-theoretic aspects)), 68Q45. arXiv math.GR, cs.FL. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The word problem of a group G with finite generating set X is the formal language W(G, X) of all words in X and X<sup>-1</sup> that equal the identity in G. A language is regular when a finite automaton recognizes it.

**Problem.** Anisimov's theorem: the word problem W(G, X) of a finitely generated group is a regular language if and only if G is finite.

**How the definition helps.** The word problem is a language, so the Myhill–Nerode theorem applies: a language is regular exactly when it has finitely many classes, where words u and v are in the same class if uw and vw are both inside or both outside the language for every word w. For W(G, X), u and v are in the same class exactly when u = v in G: equal elements stay equal after multiplying by w, and taking w = v<sup>-1</sup> shows uv<sup>-1</sup> = 1 (our own). So the classes are the elements of G, and finitely many classes means finitely many elements. The work moves into the Myhill–Nerode theorem of automata theory.

**Wikipedia:** [Muller–Schupp theorem](https://en.wikipedia.org/wiki/Muller%E2%80%93Schupp_theorem). It says: “is a regular language if and only if the group G is finite.”

**Sources:**

- [A. V. Anisimov, Group languages, Cybernetics (English translation of Kibernetika, 1971).](https://doi.org/10.1007/bf01071030)

### Treating the word problem as a set of words makes its solvability independent of the generators

**Remember:** For finite generating set A of G, the word problem W(G, A) is the set of words in A and A⁻¹ representing the identity, solvable when a program decides membership.

*Makes the theorem clean to state or prove.* MSC 20F10 (Word problems, other decision problems, connections with logic and automata (group-theoretic aspects)), 03D40. arXiv math.GR, math.LO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a group G with a finite generating set A, the word problem is the set W(G, A) of all words in the letters of A and their inverses that represent the identity of G. The word problem is solvable when a computer program decides whether a given word lies in this set.

**Problem.** If A and B are two finite generating sets of G, then W(G, A) is solvable exactly when W(G, B) is solvable. So solvability of the word problem is a property of the finitely generated group alone, and it passes to every finitely generated subgroup.

**How the definition helps.** Because the word problem is a set of words over the generators, a change of generators is a substitution: write each letter of B once and for all as a word in A, and a word lies in W(G, B) exactly when its image lies in W(G, A), because both represent the same element (our own). So a program for one set gives a program for the other, and the same substitution for the generators of a finitely generated subgroup gives the subgroup statement. Dehn asked the question for a group given by a finite presentation; this definition needs no presentation, and the only work is fixing finitely many substitution words (our own).

**Wikipedia:** [Word problem for groups](https://en.wikipedia.org/wiki/Word_problem_for_groups). It says: “Thus one can speak unambiguously of the decidability of the word problem for the finitely generated group G.”

**Sources:**

- [Max Dehn, Über unendliche diskontinuierliche Gruppen, Mathematische Annalen 71 (1911).](https://doi.org/10.1007/BF01456932)

### Isoclinism makes the Schur cover of every finite group unique

**Remember:** Groups G and H are isoclinic when isomorphisms G/Z(G) ≅ H/Z(H) and \[G, G\] ≅ \[H, H\] match the commutator of any two cosets with that of their images.

*Makes the theorem clean to state or prove.* MSC 20F12 (Commutator calculus), 20C25. arXiv math.GR, math.RT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Two groups G and H are isoclinic when they have the same commutator table. That is, isomorphisms G/Z(G) ≅ H/Z(H) and \[G, G\] ≅ \[H, H\] match the commutator of two cosets with the commutator of their images.

**Problem.** Every finite group G has Schur covers, central extensions of least order to which every complex projective representation of G lifts. All Schur covers of G are isoclinic, although they need not be isomorphic.

**How the definition helps.** Isoclinism keeps the commutator structure that all Schur covers share and forgets the central part where they can differ (our own). Schur's covering group theorem supplies existence and this comparison. For the Klein four-group, the dihedral and quaternion groups of order eight are two non-isomorphic Schur covers (our own).

**Wikipedia:** [Schur multiplier](https://en.wikipedia.org/wiki/Schur_multiplier), [Isoclinism of groups](https://en.wikipedia.org/wiki/Isoclinism_of_groups). It says: “The Schur cover of a perfect group is uniquely determined up to isomorphism, but the Schur cover of a general finite group is only determined up to isoclinism.”

**Sources:**

- [P. Hall, The classification of prime-power groups, Journal für die reine und angewandte Mathematik 182 (1940) 130–141](https://doi.org/10.1515/crll.1940.182.130)

### Magnus power series make free groups residually nilpotent

**Remember:** The Magnus map sends x<sub>i</sub> ↦ 1 + X<sub>i</sub> in noncommuting power series, while γ<sub>1</sub> = F and γ<sub>k+1</sub> = \[γ<sub>k</sub>, F\] define the lower central series.

*Makes the theorem clean to state or prove.* MSC 20F14 (Derived series, central series, and generalizations for groups), 20E26, 20E05. arXiv math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Magnus map sends the free group on x<sub>1</sub>, …, x<sub>n</sub> into the units of the ring of power series in noncommuting variables X<sub>1</sub>, …, X<sub>n</sub> by x<sub>i</sub> ↦ 1 + X<sub>i</sub> and x<sub>i</sub><sup>-1</sup> ↦ 1 − X<sub>i</sub> + X<sub>i</sub><sup>2</sup> − …. The lower central series is γ<sub>1</sub> = F and γ<sub>k+1</sub> = \[γ<sub>k</sub>, F\].

**Problem.** Free groups are residually nilpotent: the terms of the lower central series of a free group intersect in the identity, so every nontrivial element survives in some nilpotent quotient.

**How the definition helps.** In power series, a commutator pushes the first nonzero term to a higher degree: if a has no terms of degree below k and b has no constant term, then the commutator of 1 + a and 1 + b is 1 + (ab − ba) + (terms of higher degree), with no terms of degree below k + 1 (our own). By induction the Magnus map sends γ<sub>k</sub> to series of the form 1 + (terms of degree at least k). A nontrivial element maps to 1 plus a series with a nonzero term of some degree d, so it does not lie in γ<sub>d+1</sub>. The work moves into showing that the Magnus map is injective: for a reduced word x<sub>i<sub>1</sub></sub><sup>e<sub>1</sub></sup> ⋯ x<sub>i<sub>r</sub></sub><sup>e<sub>r</sub></sup> with neighbouring letters different, the monomial X<sub>i<sub>1</sub></sub> ⋯ X<sub>i<sub>r</sub></sub> has coefficient e<sub>1</sub> ⋯ e<sub>r</sub>, which is not zero (our own).

**Wikipedia:** [Central series](https://en.wikipedia.org/wiki/Central_series). It says: “In the field of combinatorial group theory, it is an important and early result that free groups are residually nilpotent.”

**Sources:**

- [Wilhelm Magnus, Beziehungen zwischen Gruppen und Idealen in einem speziellen Ring, Mathematische Annalen 111 (1935).](https://doi.org/10.1007/bf01472217)

### Polycyclic groups have finite presentations

**Remember:** A polycyclic group has a finite chain of subgroups from the identity to the whole group, each normal in the next with cyclic quotients.

*Rules out counterexamples.* MSC 20F16 (Solvable groups, supersolvable groups), 20F05. arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A polycyclic group is one built from finitely many cyclic groups by repeated extensions. That is, a finite chain of subgroups runs from the identity to the whole group, each normal in the next, with every successive quotient cyclic.

**Problem.** Every polycyclic group has a presentation using finitely many generators and relations.

**How the definition helps.** Cyclic groups are finitely presented, and an extension of finitely presented groups is finitely presented, so induction along the chain gives the result (our own). The lamplighter group ℤ/2 wr ℤ shows the cyclic condition matters: it is solvable and finitely generated but has no finite presentation. Every subgroup of a polycyclic group is finitely generated, but the lamp subgroup of the lamplighter group is not (our own).

**Wikipedia:** [Polycyclic group](https://en.wikipedia.org/wiki/Polycyclic_group), [Lamplighter group](https://en.wikipedia.org/wiki/Lamplighter_group). It says: “Polycyclic groups are finitely presented, which makes them interesting from a computational point of view.”

**Sources:**

- [Gilbert Baumslag, Wreath products and finitely presented groups (1961).](https://doi.org/10.1007/bf01211007)

### Virtually nilpotent, not nilpotent, matches polynomial growth exactly

**Remember:** A group is virtually nilpotent when it has a nilpotent subgroup of finite index.

*Makes the theorem clean to state or prove.* MSC 20F19 (Generalizations of solvable and nilpotent groups), 20F69. arXiv math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A group is virtually nilpotent if some subgroup of finite index is nilpotent.

**Problem.** A finitely generated group has polynomial growth if and only if it is virtually nilpotent. Polynomial growth means that the number of products of at most n generators is at most a polynomial in n.

**How the definition helps.** Growth does not change on passing to a subgroup of finite index, so an exact description must ignore finite index too. Plain nilpotency fails: the infinite dihedral group has linear growth but is not nilpotent (our own). Wolf's theorem gives polynomial growth for nilpotent groups, and Gromov's theorem gives the converse.

**Wikipedia:** [Virtually](https://en.wikipedia.org/wiki/Virtually), [Gromov's theorem on groups of polynomial growth](https://en.wikipedia.org/wiki/Gromov%27s_theorem_on_groups_of_polynomial_growth). It says: “Gromov's theorem states that the finitely generated groups with polynomial growth are precisely the finitely generated virtually nilpotent groups.”

**Sources:**

- [M. Gromov, Groups of polynomial growth and expanding maps (with an appendix by J. Tits), Publications Mathématiques de l'IHÉS 53 (1981) 53–73](https://doi.org/10.1007/BF02698687)

### Virtually solvable makes the Tits alternative hold for finitely generated linear groups

**Remember:** A linear group, a subgroup of GL(n, k) over a field k, is virtually solvable when it has a solvable subgroup of finite index.

*Makes the theorem clean to state or prove.* MSC 20F19 (Generalizations of solvable and nilpotent groups), 20H20. arXiv math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A linear group, a subgroup of GL(n, k) for a field k, is virtually solvable if some subgroup of finite index is solvable.

**Problem.** Tits (1972): a finitely generated linear group either is virtually solvable or contains a free group on two generators.

**How the definition helps.** Every finite group is virtually solvable, because its trivial subgroup has finite index. Some finite linear groups, such as A₅, are not solvable, yet contain no free group on two generators (our own). So plain solvability would make the alternative false. Tits's theorem supplies a free subgroup on two generators whenever virtual solvability fails (our own).

**Wikipedia:** [Tits alternative](https://en.wikipedia.org/wiki/Tits_alternative), [Amenable group](https://en.wikipedia.org/wiki/Amenable_group), [Virtually](https://en.wikipedia.org/wiki/Virtually). It says: “every subgroup of GL(n,k) with k a field either has a normal solvable subgroup of finite index (and therefore is amenable) or contains the free group on two generators.”

**Sources:**

- [J. Tits, Free subgroups in linear groups, Journal of Algebra 20 (1972) 250–270](https://doi.org/10.1016/0021-8693(72)90058-0)

### Braids as loops of configurations make KZ monodromy a braid representation

**Remember:** The braid group Bₙ is the fundamental group of the space of unordered sets of n distinct points in ℂ.

*True by definition.* MSC 20F36 (Braid groups; Artin groups), 32G34, 81T40. arXiv math.GT, math.QA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The braid group Bₙ is defined as the fundamental group of the space of unordered sets of n distinct points in ℂ. This replaces Artin's definition by generators σ₁, …, σₙ₋₁ and braid relations.

**Problem.** Let V be a representation of a simple complex Lie algebra, with Casimir tensor Ωᵢⱼ acting on factors i and j of V⊗ⁿ. For κ ≠ 0, parallel transport of the Knizhnik–Zamolodchikov (KZ) connection d − (1/κ) Σᵢ&lt;ⱼ Ωᵢⱼ d log(zᵢ − zⱼ), with the matching permutation of factors, represents Bₙ on V⊗ⁿ.

**How the definition helps.** The KZ connection on ordered configurations is flat. It commutes with the symmetric group permuting points and tensor factors together, so it descends to unordered configurations (our own). Monodromy of a flat connection is a representation of the fundamental group, and that group is Bₙ by definition. The work moves into flatness and into the theorem that this fundamental group has Artin's presentation.

**nLab:** [braid group](https://ncatlab.org/nlab/show/braid+group). It says: “The braid group is the fundamental group of the configuration space of n unordered points:”

**Wikipedia:** [Knizhnik–Zamolodchikov equations](https://en.wikipedia.org/wiki/Knizhnik%E2%80%93Zamolodchikov_equations). It says: “Due to this analytic continuation, the holonomy of the KZ equation can be described by the braid group Bₙ introduced by Emil Artin.”

**Sources:**

- [Toshitake Kohno, Monodromy representations of braid groups and Yang-Baxter equations, Annales de l'Institut Fourier 37 (1987) 139–160](https://doi.org/10.5802/aif.1114)
- [V. G. Knizhnik, A. B. Zamolodchikov, Current algebra and Wess-Zumino model in two dimensions, Nuclear Physics B 247 (1984)](https://doi.org/10.1016/0550-3213(84)90374-2)

### Configuration space proves braid groups have no torsion

**Remember:** The braid group Bₙ is the fundamental group of the space of unordered sets of n distinct points in the plane.

*True by definition.* MSC 20F36 (Braid groups; Artin groups), 55R80. arXiv math.GT, math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The braid group Bₙ is the fundamental group of the space of unordered sets of n distinct points in the plane.

**Problem.** Bₙ has no nonidentity element of finite order.

**How the definition helps.** This space is a manifold of dimension 2n with contractible universal cover, so it is a classifying space for Bₙ. A finite cyclic subgroup would then get a 2n-dimensional classifying space from a covering space (our own). A nontrivial finite cyclic group has nonzero integral cohomology in every even positive degree, which this dimension forbids (our own). The universal cover is contractible by the Fadell–Neuwirth fibrations.

**Wikipedia:** [Configuration space (mathematics)](https://en.wikipedia.org/wiki/Configuration_space_%28mathematics%29), [Braid group](https://en.wikipedia.org/wiki/Braid_group). It says: “It follows from this definition and the fact that Confₙ(ℝ²) and UConfₙ(ℝ²) are Eilenberg–MacLane spaces of type K(π,1), that the unordered configuration space of the plane UConfₙ(ℝ²) is a classifying space for the Artin braid group”

**Sources:**

- [Edward Fadell and Lee Neuwirth, Configuration spaces, Mathematica Scandinavica (1962)](https://doi.org/10.7146/math.scand.a-10517)

### Ordered configurations split pure braid groups into free group factors

**Remember:** The pure braid group Pₙ is the fundamental group of the space of ordered lists of n distinct points in the plane.

*True by definition.* MSC 20F36 (Braid groups; Artin groups), 55R80. arXiv math.GT, math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The pure braid group Pₙ is the fundamental group of the space of ordered lists of n distinct points in the plane.

**Problem.** For n ≥ 2, the sequence 1 → Fₙ₋₁ → Pₙ → Pₙ₋₁ → 1 splits. Here Fₙ₋₁ is the free group on n − 1 generators.

**How the definition helps.** Forgetting the last point maps this space onto the space for n − 1 points, and each fibre is a plane with n − 1 punctures. This map is a Fadell–Neuwirth fibration whose fibre has fundamental group Fₙ₋₁, which gives the exact sequence (our own). It has a section that adds a new point on the real axis, one unit to the right of every existing point. The section splits the map on fundamental groups and kills the connecting map from π₂ of the base (our own).

**Wikipedia:** [Braid group](https://en.wikipedia.org/wiki/Braid_group). It says: “Pure braid groups fit into a short exact sequence 1 → Fₙ₋₁ → Pₙ → Pₙ₋₁ → 1. This sequence splits and therefore pure braid groups are realized as iterated semi-direct products of free groups.”

**Sources:**

- [Edward Fadell and Lee Neuwirth, Configuration spaces, Mathematica Scandinavica (1962)](https://doi.org/10.7146/math.scand.a-10517)

### Punctured disk mapping classes give Artin’s action on a free group

**Remember:** The braid group Bₙ consists of homeomorphisms of an n-punctured disk fixing the boundary pointwise, up to isotopy through such maps.

*True by definition.* MSC 20F36 (Braid groups; Artin groups), 57K20. arXiv math.GT, math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The braid group Bₙ is the group of homeomorphisms of an n-punctured disk that fix the boundary pointwise, taken up to isotopy through such maps. Each one fixes a boundary basepoint, so it acts on the fundamental group of the punctured disk, a free group.

**Problem.** The action of braids on the free group of the punctured disk is a group homomorphism. In the usual basis it is Artin's action.

**How the definition helps.** Composing homeomorphisms composes their actions on the fundamental group, and isotopic maps act the same, so the action is a homomorphism (our own). Following the standard loops around the punctures under a swap of two adjacent punctures gives Artin's formulas (our own).

**nLab:** [braid group](https://ncatlab.org/nlab/show/braid+group). It says: “the MCG-presentation of the braid group (above) induces a group homomorphism of the braid group into the automorphism group of a free group, which turns out to be faithful.”

**Sources:**

- [Joan S. Birman, Mapping class groups and their relationship to braid groups, Communications on Pure and Applied Mathematics (1969)](https://doi.org/10.1002/cpa.3160220206)
- [Emil Artin, Theory of Braids, Annals of Mathematics (1947)](https://doi.org/10.2307/1969218)

### The cyclic cover makes the reduced Burau action a homomorphism

**Remember:** The reduced Burau representation acts on H₁(C, ℤ) via braid lifts fixing a boundary lift in the cover C where zero-total-winding loops lift to loops.

*True by definition.* MSC 20F36 (Braid groups; Artin groups), 57M10. arXiv math.GT, math.GR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let C be the cover of the n-punctured disk in which exactly the loops of total winding number zero about the punctures lift to loops. Fixing a lift of a boundary point picks one lift of each braid to C (our own). The reduced Burau representation is the action of these lifts on H₁(C, ℤ), with t acting as the positive deck transformation.

**Problem.** The reduced Burau matrices give a group homomorphism from Bₙ into the invertible matrices over ℤ\[t, t⁻¹\].

**How the definition helps.** The chosen lifts compose like the braids and do not change under isotopy, so the action is a homomorphism (our own). Braids preserve the winding number, so their lifts commute with t and act ℤ\[t, t⁻¹\]-linearly (our own). A basis of this free module of rank n − 1 then gives Burau's matrices (our own).

**Wikipedia:** [Burau representation](https://en.wikipedia.org/wiki/Burau_representation). It says: “By the basic theory of covering spaces, Bₙ acts on H₁(Cₙ), and this representation is called the reduced Burau representation.”

**Sources:** none listed.

### The Salvetti complex is a finite classifying space for a right-angled Artin group

**Remember:** Given a finite graph Γ, A\_Γ has vertex generators commuting on edges, and its Salvetti complex has one vertex, generator circles, and a k-torus per k pairwise adjacent vertices.

*True by definition.* MSC 20F36 (Braid groups; Artin groups), 20F65, 57M07. arXiv math.GR, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a finite graph Γ, the right-angled Artin group A<sub>Γ</sub> has one generator for each vertex and the relation uv = vu for each edge {u,v}. Its Salvetti complex has one vertex, one circle for each generator, and one k-dimensional torus (a k-cube with opposite faces glued) for each set of k pairwise adjacent vertices of Γ.

**Problem.** For every finite graph Γ, the Salvetti complex is an aspherical space with fundamental group A<sub>Γ</sub>, and A<sub>Γ</sub> is torsion-free. The dimension of the complex and the cohomological dimension of A<sub>Γ</sub> both equal the largest number of pairwise adjacent vertices of Γ.

**How the definition helps.** In the link of the single vertex, a set of edge ends spans a simplex exactly when their generators are distinct and pairwise adjacent, which is a condition on pairs, so the link is a flag complex (our own). The squares give exactly the commuting relations, so the fundamental group is A<sub>Γ</sub> (our own). Gromov's link condition and the Cartan–Hadamard theorem then make the universal cover a CAT(0) space on which A<sub>Γ</sub> acts freely, which gives asphericity and, by the Bruhat–Tits fixed point theorem, no torsion. A free abelian subgroup of rank k for each set of k pairwise adjacent vertices gives the lower bound on the cohomological dimension, and the work went into the link condition and the Cartan–Hadamard theorem (our own).

**Wikipedia:** [Artin–Tits group](https://en.wikipedia.org/wiki/Artin%E2%80%93Tits_group). It says: “acts freely and cocompactly on a finite-dimensional CAT(0) cube complex”

**Sources:**

- [R. Charney, An introduction to right-angled Artin groups, Geometriae Dedicata 125 (2007), 141–158](https://doi.org/10.1007/s10711-007-9148-6)

### Defining Tarski monsters by their tiny subgroups makes them simple

**Remember:** For a prime p, a Tarski monster is an infinite group in which every subgroup except 1 and the whole group has order p.

*True by definition.* MSC 20F50 (Periodic groups; locally finite groups), 20E32, 20F06. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a prime p, a Tarski monster is an infinite group in which every subgroup other than the trivial subgroup and the whole group has order p.

**Problem.** Every Tarski monster is simple, and it is generated by any two elements that do not lie in a common subgroup of order p.

**How the definition helps.** The definition leaves no room for a normal subgroup. If N were a nontrivial proper normal subgroup, it would have order p; an element x outside N generates a proper subgroup, since an infinite cyclic group has infinite proper subgroups, so x has order p and N⟨x⟩ is a subgroup with exactly p<sup>2</sup> elements, which is neither p nor infinite. In the same way, two elements in no common subgroup of order p generate a subgroup that is not of order p, so they generate the whole group (our own). The work moves into the existence of Tarski monsters, which Ol'shanskii proved for every prime p &gt; 10<sup>75</sup>.

**Wikipedia:** [Tarski monster group](https://en.wikipedia.org/wiki/Tarski_monster_group). It says: “If G is a Tarski monster group, then G is simple.”

**Sources:**

- [A. Yu. Ol'shanskii, An infinite group with subgroups of prime orders, Mathematics of the USSR-Izvestiya 16 (1981).](https://doi.org/10.1070/im1981v016n02abeh001307)

### The free Burnside group turns the bounded Burnside problem into a question about one group

**Remember:** A group has exponent n when x<sup>n</sup> = 1 for all x, and the free Burnside group B(m, n) is the rank-m free group modulo the normal subgroup generated by all n-th powers.

*True by definition.* MSC 20F50 (Periodic groups; locally finite groups), 20F05. arXiv math.GR. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A group has exponent n when x<sup>n</sup> = 1 for every element x. The free Burnside group B(m, n) is the largest group with m generators and exponent n: every group with m generators and exponent n is a quotient of it by a map that sends generators to generators. It can be built as the free group of rank m divided by the normal subgroup generated by all n-th powers.

**Problem.** Every group with m generators and exponent n is finite if and only if B(m, n) is finite. Novikov and Adian proved that B(m, n) is infinite for m ≥ 2 and every odd n ≥ 4381, and Adian later lowered the bound to odd n ≥ 665.

**How the definition helps.** B(m, n) is defined as the group that all the others are quotients of, and a quotient of a finite group is finite; conversely B(m, n) is itself such a group. So a question about all such groups becomes a question about one group. The work moves into the long combinatorial proof that B(m, n) is infinite for large odd n.

**Wikipedia:** [Burnside problem](https://en.wikipedia.org/wiki/Burnside_problem). It says: “It turns out that this problem can be restated as a question about the finiteness of groups in a particular family.”

**Sources:**

- [P. S. Novikov and S. I. Adian, Infinite periodic groups I, Mathematics of the USSR-Izvestiya 2 (1968).](https://doi.org/10.1070/im1968v002n01abeh000637)
- [S. I. Adian, The Burnside Problem and Identities in Groups, Springer (1979).](https://doi.org/10.1007/978-3-642-66932-3)

### Coxeter presentations turn finite reflection groups into diagrams to classify

**Remember:** A Coxeter system has generators S with relations s² = 1 and (st)<sup>m</sup> = 1 for finite m = m(s,t) in {2, 3, …, ∞}, which its diagram records.

*Makes the theorem clean to state or prove.* MSC 20F55 (Reflection and Coxeter groups (group-theoretic aspects)). arXiv math.GR, math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Coxeter system is a group with a generating set S and a presentation of a special form. Its relations are s² = 1 for each s in S and (st)ᵐ = 1 for each pair s ≠ t with m = m(s,t) finite. Its diagram records the numbers m(s,t) in {2, 3, …, ∞}, so the diagram alone determines the group.

**Problem.** The finite groups generated by reflections of a Euclidean space are exactly the finite groups that have a Coxeter system. Coxeter’s classification lists these systems by their diagrams.

**How the definition helps.** Because a diagram determines its group, classifying finite reflection groups reduces to listing diagrams (our own). Coxeter showed that the simple reflections of a finite reflection group satisfy only these relations, and that every finite Coxeter group is a reflection group. His classification then lists the diagrams of finite type (our own).

**Wikipedia:** [Coxeter group](https://en.wikipedia.org/wiki/Coxeter_group). It says: “In this way, every reflection group may be presented as a Coxeter group. The converse is partially true: every finite Coxeter group admits a faithful representation as a finite reflection group of some Euclidean space.”

**Sources:**

- [H. S. M. Coxeter, Discrete groups generated by reflections, Annals of Mathematics 35 (1934) 588–621](https://doi.org/10.2307/1968753)
- [H. S. M. Coxeter, The complete enumeration of finite groups of the form Rᵢ² = (RᵢRⱼ)ᵏⁱʲ = 1, Journal of the London Mathematical Society 10 (1935) 21–25](https://doi.org/10.1112/jlms/s1-10.37.21)

### Defining affine Weyl groups as semidirect products splits off translations

**Remember:** The affine Weyl group is the semidirect product Q∨ ⋊ W of the coroot lattice Q∨ spanned by 2α/(α,α) and the finite Weyl group W, acting by x ↦ v + w(x).

*True by definition. Confidence: medium.* MSC 20F55 (Reflection and Coxeter groups (group-theoretic aspects)), 17B22. arXiv math.GR, math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The affine Weyl group of a reduced crystallographic root system is the semidirect product Q∨ ⋊ W, whose pairs (v, w) act by x ↦ v + w(x). Here Q∨ is the lattice spanned by the coroots 2α/(α,α), and W is the finite Weyl group, generated by the root reflections.

**Problem.** In the affine Weyl group of a root system, the translations form the coroot lattice Q∨. The quotient by them is the finite Weyl group W, and the linear reflections give a section.

**How the definition helps.** In this form the translations are exactly the pairs (v, 1), which form Q∨, and projection onto W has the section w ↦ (0, w) (our own). The comparison with affine reflections uses the formula x ↦ kα∨ + sα(x) for reflection across (α,x) = k (our own).

**Paper or page:** [Affine Kazhdan-Lusztig polynomials on the subregular cell in non simply-laced Lie algebras: with an application to character formulae (with an appendix by Roman Bezrukavnikov, Vasily Krylov, and Kenta Suzuki), Proposition 3.7](https://arxiv.org/abs/2401.06605v2). It says: “Let Ŵ = Q∨ ⋊ W be the affine Weyl group of type C.”

**Sources:** none listed.

### The Davis cube complex puts every finite subgroup of a right-angled Coxeter group inside a clique subgroup

**Remember:** For a finite graph Γ, the right-angled Coxeter group W\_Γ has order-2 vertex generators commuting on edges, and its Davis complex puts a k-cube on each coset wW\_σ of a k-clique σ.

*True by definition. Confidence: medium.* MSC 20F55 (Reflection and Coxeter groups (group-theoretic aspects)), 20F65, 20F67. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a finite graph Γ, the right-angled Coxeter group W<sub>Γ</sub> has one generator of order 2 for each vertex and the relation uv = vu for each edge. A clique σ is a set of pairwise adjacent vertices, and it generates a clique subgroup W<sub>σ</sub> ≅ (ℤ/2)<sup>k</sup>, where k is the size of σ. The Davis complex is the cube complex with one vertex for each element of W<sub>Γ</sub> and, for each clique σ of size k and each coset wW<sub>σ</sub>, one k-cube with vertex set wW<sub>σ</sub>.

**Problem.** Every finite subgroup of a right-angled Coxeter group W<sub>Γ</sub> is conjugate to a subgroup of W<sub>σ</sub> for some clique σ of Γ. So it is isomorphic to (ℤ/2)<sup>r</sup> with r at most the largest size of a clique.

**How the definition helps.** W<sub>Γ</sub> acts on its Davis complex by left multiplication, and the cubes at each vertex correspond to the cliques of Γ, so every vertex link is the flag complex of Γ; the complex is simply connected, so Gromov's link condition makes it CAT(0) (our own). A finite subgroup H fixes a point by the Bruhat–Tits fixed point theorem, so H maps to itself the cube that contains this point in its interior (our own). W<sub>Γ</sub> acts simply transitively on the vertices, so the stabilizer of the cube on wW<sub>σ</sub> is wW<sub>σ</sub>w<sup>-1</sup> (our own). The work went into Gromov's link condition, the simple connectivity of the Davis complex and the fixed point theorem.

**Wikipedia:** [CAT(0) group](https://en.wikipedia.org/wiki/CAT%280%29_group), [Clique complex](https://en.wikipedia.org/wiki/Clique_complex). It says: “Coxeter groups are CAT(0), and act properly cocompactly on CAT(0) cube complexes.”

**Sources:**

- [M. R. Bridson and A. Haefliger, Metric Spaces of Non-Positive Curvature, Grundlehren der mathematischen Wissenschaften 319, Springer, 1999](https://doi.org/10.1007/978-3-662-12494-9)

### The Tits representation makes every finitely generated Coxeter group residually finite

**Remember:** The Tits representation of a Coxeter system (W, S) acts on the real space with basis e<sub>s</sub> and form B(e<sub>s</sub>, e<sub>t</sub>) = −cos(π/m(s,t)) by reflections v ↦ v − 2B(e<sub>s</sub>, v)e<sub>s</sub>.

*True by definition.* MSC 20F55 (Reflection and Coxeter groups (group-theoretic aspects)), 20E26. arXiv math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a Coxeter system (W,S) with Coxeter matrix m(s,t), the Tits representation, also called the canonical representation, acts on the real vector space with basis e<sub>s</sub> (s ∈ S) and symmetric bilinear form B(e<sub>s</sub>,e<sub>t</sub>) = −cos(π/m(s,t)), which is −1 when m(s,t) = ∞. Each generator s acts as the reflection v ↦ v − 2B(e<sub>s</sub>,v)e<sub>s</sub>.

**Problem.** For a Coxeter system (W,S) with S finite, the Tits representation is faithful, so W is isomorphic to a subgroup of GL<sub>n</sub>(ℝ) with n = \|S\|. Hence W is residually finite (Malcev) and has a torsion-free subgroup of finite index (Selberg).

**How the definition helps.** The Tits representation is a second description of W, as a group of real matrices generated by reflections, and Malcev's theorem and Selberg's lemma apply to every finitely generated group of matrices (our own). A short calculation shows that the reflections satisfy s<sup>2</sup> = 1 and (st)<sup>m(s,t)</sup> = 1, so they define a homomorphism from W to GL<sub>n</sub>(ℝ) (our own). The work went into Tits's theorem that this homomorphism is injective, that is, that the two descriptions agree; the proof follows a chamber around the Tits cone.

**Wikipedia:** [Coxeter complex](https://en.wikipedia.org/wiki/Coxeter_complex). It says: “It is a faithful representation of W.”

**Sources:**

- [J. E. Humphreys, Reflection Groups and Coxeter Groups, Cambridge University Press, 1990](https://doi.org/10.1017/CBO9780511623646)

### Uniqueness of the longest element makes it an involution that permutes the simple reflections

**Remember:** In a finite Coxeter group W, word length ℓ(w) is the fewest simple reflections multiplying to w, and the unique element of greatest length is the longest element w<sub>0</sub>.

*True by definition.* MSC 20F55 (Reflection and Coxeter groups (group-theoretic aspects)). arXiv math.GR, math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** In a finite Coxeter group W with set S of simple reflections, the length ℓ(w) of an element w is the least number of factors in a product of simple reflections equal to w. The longest element w<sub>0</sub> is the element of greatest length, and there is exactly one such element.

**Problem.** The longest element w<sub>0</sub> of a finite Coxeter group is an involution, and conjugation by w<sub>0</sub> maps the set S of simple reflections onto itself.

**How the definition helps.** Inverting a word reverses it, so an element and its inverse have the same length, and uniqueness gives w<sub>0</sub><sup>-1</sup> = w<sub>0</sub>. The longest element also satisfies ℓ(w<sub>0</sub>w) = ℓ(w<sub>0</sub>) − ℓ(w) for every w. For s ∈ S this gives ℓ(sw<sub>0</sub>) = ℓ(w<sub>0</sub>s) = ℓ(w<sub>0</sub>) − 1 and then ℓ(w<sub>0</sub>sw<sub>0</sub>) = ℓ(w<sub>0</sub>) − ℓ(sw<sub>0</sub>) = 1, so w<sub>0</sub>sw<sub>0</sub> is again in S (our own). The work went into the uniqueness of w<sub>0</sub> and the length formula, which come from the exchange condition.

**Wikipedia:** [Longest element of a Coxeter group](https://en.wikipedia.org/wiki/Longest_element_of_a_Coxeter_group). It says: “by uniqueness of maximal length (the inverse of an element has the same length as the element)”

**Sources:**

- [J. E. Humphreys, Reflection Groups and Coxeter Groups, Cambridge University Press, 1990](https://doi.org/10.1017/CBO9780511623646)

### A free action on the line orders the group Archimedeanly, so Hölder makes it abelian

**Remember:** A two-sided linearly ordered group is Archimedean if some g<sup>n</sup> &gt; h for all g, h &gt; 1, and a free action on ℝ by homeomorphisms orders elements via g(x) &lt; h(x).

*True by definition.* MSC 20F60 (Ordered groups (group-theoretic aspects)), 37C85, 06F15. arXiv math.GR, math.DS. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A linearly ordered group, with its order unchanged by multiplication on both sides, is Archimedean if for any two elements g and h above the identity some power g<sup>n</sup> is above h. For a group acting freely on the real line by homeomorphisms, which means that only the identity fixes a point, put g &lt; h when g(x) &lt; h(x) at a point x.

**Problem.** A group acting freely by homeomorphisms on the real line is abelian: it is isomorphic to a subgroup of the additive group ℝ.

**How the definition helps.** Freeness makes this order well defined and Archimedean, and then Hölder's theorem applies. For g ≠ h the continuous function h(x) − g(x) has no zero, so its sign does not depend on x; every element is increasing, because a decreasing homeomorphism of the line has a fixed point, and so the order is unchanged by multiplication on both sides (our own). If g is above the identity and g<sup>n</sup> &lt; h for all n, the bounded increasing sequence g<sup>n</sup>(x) converges to a fixed point of g, which is impossible (our own). The work goes into Hölder's theorem that every Archimedean group is isomorphic, as an ordered group, to a subgroup of ℝ, which also gives commutativity.

**Wikipedia:** [Archimedean group](https://en.wikipedia.org/wiki/Archimedean_group). It says: “It follows from this that every Archimedean group is necessarily an abelian group: its addition operation must be commutative.”

**Sources:**

- [A. Navas, Groups of Circle Diffeomorphisms, Chicago Lectures in Mathematics, University of Chicago Press, 2011](https://doi.org/10.7208/chicago/9780226569505.001.0001)

### Comparing images of a dense sequence turns an action on the line into a left order

**Remember:** A left order on a group G is a total order where g &lt; h implies fg &lt; fh for all f, g, h ∈ G, and G is left-orderable when one exists.

*Makes the theorem clean to state or prove.* MSC 20F60 (Ordered groups (group-theoretic aspects)), 06F15, 37E05. arXiv math.GR, math.DS. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A left order on a group G is a total order that multiplication on the left preserves: g &lt; h implies fg &lt; fh for all f, g, h in G. Nothing is asked of multiplication on the right. A group is left-orderable when it has a left order.

**Problem.** A countable group is left-orderable if and only if it acts faithfully on the real line by orientation-preserving homeomorphisms.

**How the definition helps.** Invariance on one side is exactly what composing with an increasing map preserves. Given such an action, fix a dense sequence x<sub>1</sub>, x<sub>2</sub>, … in ℝ and set g &lt; h when g(x<sub>i</sub>) &lt; h(x<sub>i</sub>) at the first i where g(x<sub>i</sub>) ≠ h(x<sub>i</sub>); faithfulness, continuity and density make the order total, and applying an increasing map f after g and h keeps each equality and inequality (our own). Invariance on the right can fail, and the full group of such homeomorphisms has no order invariant on both sides (our own). The converse, the dynamical realization, carries the work: one places the countable ordered group in order inside ℝ and extends left multiplication across the gaps.

**Wikipedia:** [Linearly ordered group](https://en.wikipedia.org/wiki/Linearly_ordered_group). It says: “it is known that a countable group is left-orderable if and only if it acts on the real line by homeomorphisms.”

**Sources:**

- [Andrés Navas, On the dynamics of (left) orderable groups, Annales de l'Institut Fourier 60 (2010).](https://doi.org/10.5802/aif.2570)

### Finite support preserves wreath bi-orders

**Remember:** The restricted wreath product ℤ wr ℤ shifts finitely supported ℤ-indexed integer sequences via a semidirect product, and a bi-order is preserved on both sides.

*Rules out counterexamples.* MSC 20F60 (Ordered groups (group-theoretic aspects)), 20E22. arXiv math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The unrestricted wreath product of ℤ by ℤ is the semidirect product in which ℤ shifts all integer sequences indexed by ℤ. The restricted wreath product ℤ wr ℤ uses only the sequences with finitely many nonzero entries. A bi-order on a group is a total order preserved by multiplication on both sides.

**Problem.** The restricted wreath product of ℤ by ℤ admits a bi-order. The unrestricted wreath product of the same groups does not.

**How the definition helps.** Two distinct sequences with finitely many nonzero entries have a last place where they differ (our own). Comparing sequences at that place is shift invariant, so ordering first by the shift exponent and then this way gives a bi-order (our own). In the unrestricted product, the shift sends the sequence alternating 1 and −1 to its inverse (our own). In a bi-ordered group no nonidentity element is conjugate to its inverse (our own).

**Paper or page:** [The complexity of knapsack problems in wreath products](https://arxiv.org/abs/2002.08086v2). It says: “This holds only for the restricted wreath product; which is the wreath product construction we are dealing with.”

**Sources:** none listed.

### Piecewise linear maps give Thompson's group F a bi-order by its leftmost slope

**Remember:** Thompson's group F consists of piecewise linear homeomorphisms of \[0, 1\] fixing 0 and 1 with finitely many dyadic breakpoints and power-of-2 slopes.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 20F60 (Ordered groups (group-theoretic aspects)), 20F65, 06F15. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Thompson's group F is the group of piecewise linear homeomorphisms of the interval \[0, 1\] that fix 0 and 1, have finitely many breakpoints, all at dyadic rationals, and have slopes that are powers of 2.

**Problem.** Thompson's group F is bi-orderable: it has a total order that is invariant under multiplication on the left and on the right.

**How the definition helps.** Maps of an interval can be compared where they first leave the identity. Call f ≠ 1 positive when, at the smallest point x<sub>f</sub> where f stops being the identity, its slope just to the right of x<sub>f</sub> is greater than 1; a composite of two positive maps departs at the smaller of the two points with a slope above 1, and conjugating f by h moves x<sub>f</sub> to h(x<sub>f</sub>) without changing that slope, by the chain rule (our own). Every f ≠ 1 is positive or has a positive inverse, so the positive maps define a total order invariant on both sides. In the presentation of F by generators and relations this order is invisible; here the only work is the chain rule at one point.

**Wikipedia:** [Thompson groups](https://en.wikipedia.org/wiki/Thompson_groups). It says: “F is totally ordered, has exponential growth, and does not contain a subgroup isomorphic to the free group of rank 2.”

**Sources:** none listed.

### Asking only for a finite-index free abelian subgroup lets ℤ<sup>n</sup> be quasi-isometrically rigid

**Remember:** A group is virtually ℤ<sup>n</sup> when it contains a finite-index subgroup isomorphic to ℤ<sup>n</sup>, since virtually means up to finite index.

*Rules out counterexamples.* MSC 20F65 (Geometric group theory), 20F69, 20F18. arXiv math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A group is virtually ℤ<sup>n</sup> if it has a subgroup of finite index that is isomorphic to ℤ<sup>n</sup>. In general, virtually means up to a subgroup of finite index.

**Problem.** Every finitely generated group quasi-isometric to ℤ<sup>n</sup> is virtually ℤ<sup>n</sup>. The infinite dihedral group is quasi-isometric to ℤ but is not abelian, so 'virtually' cannot be dropped.

**How the definition helps.** Quasi-isometry cannot see finite-index subgroups, so a rigidity theorem must be about a class that is closed under passing to and from finite-index subgroups, and 'virtually ℤ<sup>n'</sup> is such a class (our own). The infinite dihedral group ℤ ⋊ ℤ/2 contains ℤ with index 2, so it is quasi-isometric to ℤ, yet it is not abelian. The work went into Gromov's polynomial growth theorem, which gives a nilpotent subgroup N of finite index, and into showing that N is virtually abelian. For this, the Bass–Guivarc'h formula gives Σ<sub>k</sub> k·rank(N<sub>k</sub>/N<sub>k+1</sub>) = n, and Pansu's theorem gives an asymptotic cone of dimension Σ<sub>k</sub> rank(N<sub>k</sub>/N<sub>k+1</sub>), which must also be n, so the ranks vanish for k ≥ 2 (our own).

**Wikipedia:** [Gromov's theorem on groups of polynomial growth](https://en.wikipedia.org/wiki/Gromov%27s_theorem_on_groups_of_polynomial_growth). It says: “any group which is quasi-isometric to a finitely generated abelian group contains a free abelian group of finite index”

**Sources:**

- [M. Gromov, Groups of polynomial growth and expanding maps, Publ. Math. IHÉS 53 (1981) 53–73](https://doi.org/10.1007/BF02698687)
- [P. Pansu, Croissance des boules et des géodésiques fermées dans les nilvariétés, Ergodic Theory and Dynamical Systems 3 (1983) 415–445](https://doi.org/10.1017/S0143385700002054)

### Defining ends through Cayley graphs makes them invariants of the group

**Remember:** Ends of a finitely generated group are ray classes in a finite-generating Cayley graph, equivalent when no finite vertex set separates their tails.

*Makes the theorem clean to state or prove.* MSC 20F65 (Geometric group theory), 20E08. arXiv math.GR, math.GT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In a locally finite connected graph, two rays define the same end if no finite set of vertices separates their tails. The ends of a finitely generated group are the ends of its Cayley graph for a finite generating set.

**Problem.** Every finitely generated infinite group has one, two or infinitely many ends. A finitely generated group has multiple ends exactly when it splits nontrivially over a finite subgroup as an amalgamated free product or HNN extension.

**How the definition helps.** Ends see a graph only outside finite sets, so they survive the quasi-isometry between Cayley graphs for different finite generating sets (our own). The Freudenthal–Hopf theorem gives the possible counts, and Stallings's theorem matches more than one end with a splitting over a finite subgroup (our own).

**Wikipedia:** [Quasi-isometry](https://en.wikipedia.org/wiki/Quasi-isometry), [Stallings theorem about ends of groups](https://en.wikipedia.org/wiki/Stallings_theorem_about_ends_of_groups). It says: “The ends of a finitely generated group are defined to be the ends of the corresponding Cayley graph; this definition is independent of the choice of a finite generating set.”

**Sources:**

- [H. Freudenthal, Über die Enden diskreter Räume und Gruppen, Commentarii Mathematici Helvetici 17 (1944) 1–38](https://doi.org/10.1007/BF02566233)
- [J. R. Stallings, On torsion-free groups with infinitely many ends, Annals of Mathematics 88 (1968) 312–334](https://doi.org/10.2307/1970577)

### Defining real trees as 0-hyperbolic spaces makes limits of ever thinner hyperbolic spaces trees

**Remember:** A real tree is a connected metric space that is 0-hyperbolic—its Gromov products obey (x, y)<sub>t</sub> ≥ min{(x, z)<sub>t</sub>, (y, z)<sub>t</sub>}—equivalent to geodesic tripod triangles.

*True by definition.* MSC 20F65 (Geometric group theory), 53C23, 20E08. arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A real tree is a connected metric space that is 0-hyperbolic: for all points x, y, z, t, the Gromov product satisfies (x, y)<sub>t</sub> ≥ min{(x, z)<sub>t</sub>, (y, z)<sub>t</sub>}, where (x, y)<sub>t</sub> = ½(d(x, t) + d(y, t) − d(x, y)). This is equivalent to the definition as a geodesic space in which every triangle is a tripod.

**Problem.** Every ultralimit of geodesic δ<sub>i</sub>-hyperbolic spaces with δ<sub>i</sub> → 0 is a real tree. In particular, every asymptotic cone of a geodesic hyperbolic space, such as the Cayley graph of a hyperbolic group, is a real tree.

**How the definition helps.** The δ<sub>i</sub>-hyperbolic inequality involves only six distances among four points, so it passes to the ultralimit with constant lim δ<sub>i</sub> = 0, and an ultralimit of geodesic spaces is geodesic, hence connected (our own). For an asymptotic cone, scaling distances by 1/d<sub>i</sub> scales δ to δ/d<sub>i</sub> → 0 (our own). The work moves into the theorem that a connected 0-hyperbolic space is a real tree in the tripod sense.

**Wikipedia:** [Real tree](https://en.wikipedia.org/wiki/Real_tree). It says: “Any ultralimit of a sequence (X<sub>i</sub>) of δ<sub>i</sub>-hyperbolic spaces with δ<sub>i</sub> → 0 is a real tree.”

**Sources:**

- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8, Springer (1987), 75–263](https://doi.org/10.1007/978-1-4613-9586-7_3)

### Dehn functions up to equivalence make a solvable word problem a quasi-isometry invariant

**Remember:** The Dehn function Dehn(n) is the max relator-conjugate area of trivial words of length at most n, up to f(n) ≤ C·g(Cn + C) + Cn + C equivalence.

*True by definition.* MSC 20F65 (Geometric group theory), 20F10. arXiv math.GR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The area of a word w that equals 1 in a finitely presented group is the least number of conjugates of relators and their inverses whose product is w in the free group. The Dehn function Dehn(n) is the largest area of such words of length at most n. Two functions f and g are equivalent if f(n) ≤ C·g(Cn + C) + Cn + C and g(n) ≤ C·f(Cn + C) + Cn + C for some constant C and all n.

**Problem.** If two finitely presented groups are quasi-isometric and one of them has solvable word problem, then so does the other.

**How the definition helps.** Equivalence keeps a recursive upper bound: if f is recursive, that is, computable by an algorithm, then so is C·f(Cn + C) + Cn + C (our own). A finitely presented group has solvable word problem exactly when its Dehn function has a recursive upper bound, and quasi-isometric finitely presented groups have equivalent Dehn functions, so the property passes across. The work went into these two theorems.

**Wikipedia:** [Dehn function](https://en.wikipedia.org/wiki/Dehn_function). It says: “In particular, this implies that solvability of the word problem is a quasi-isometry invariant for finitely presented groups.”

**Sources:**

- [M. R. Bridson, The geometry of the word problem, in Invitations to Geometry and Topology, Oxford University Press (2002) 29–91](https://doi.org/10.1093/oso/9780198507727.003.0002)

### Geometric actions make commensurable groups quasi-isometric

**Remember:** A geometric action is isometric, properly discontinuous, and cocompact, and two groups are abstractly commensurable when they have isomorphic finite-index subgroups.

*True by definition.* MSC 20F65 (Geometric group theory), 51F30. arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An action of a group on a metric space is geometric if it is by isometries, properly discontinuous and cocompact. Properly discontinuous means that each compact set meets only finitely many of its translates, and cocompact means that the quotient is compact. Two groups are abstractly commensurable if they have isomorphic subgroups of finite index.

**Problem.** Abstractly commensurable finitely generated groups are quasi-isometric. A finitely generated group is also quasi-isometric to its quotient by any finite normal subgroup.

**How the definition helps.** A subgroup H of finite index in G acts geometrically on a Cayley graph of G by left multiplication: only the identity fixes a vertex, and there are finitely many orbits of vertices (our own). The Švarc–Milnor lemma says that a group with a geometric action on a proper geodesic space is finitely generated and quasi-isometric to that space, so H is quasi-isometric to G; the work went into this lemma. Quasi-isometry is an equivalence relation, so the chain from G to its finite-index subgroup, to the isomorphic subgroup of G′, and to G′ gives the first claim. For a finite normal subgroup K, the group G acts geometrically on a Cayley graph of G/K, with every vertex stabilizer equal to K (our own).

**Wikipedia:** [Commensurability (group theory)](https://en.wikipedia.org/wiki/Commensurability_%28group_theory%29), [Švarc–Milnor lemma](https://en.wikipedia.org/wiki/%C5%A0varc%E2%80%93Milnor_lemma). It says: “If two groups are (abstractly) commensurable, then they are quasi-isometric.”

**Sources:**

- [C. Druţu and M. Kapovich, Geometric Group Theory, AMS Colloquium Publications 63 (2018)](https://doi.org/10.1090/coll/063)

### Gromov's flag condition on vertex links makes cube complexes aspherical

**Remember:** A cube complex glued from unit cubes along faces is nonpositively curved when every vertex link is a flag complex, where pairwise edge-joined vertices span a simplex.

*True by definition.* MSC 20F65 (Geometric group theory), 57M07, 53C23. arXiv math.GR, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A simplicial complex is a flag complex if every finite set of vertices that are pairwise joined by edges spans a simplex. A cube complex is built from unit Euclidean cubes glued along faces by isometries, and the link of a vertex is the complex formed by the corners of the cubes at that vertex. The cube complex is called nonpositively curved when every vertex link is a flag complex.

**Problem.** A connected finite-dimensional cube complex whose vertex links are all flag complexes is aspherical: its universal cover is a CAT(0) space, and so is contractible.

**How the definition helps.** Gromov's link condition says that the flag condition is exactly the local CAT(0) condition for the metric in which each cube is a unit Euclidean cube. The metric Cartan–Hadamard theorem then makes the universal cover CAT(0), and CAT(0) spaces are contractible. So a combinatorial test on links replaces a curvature estimate. The work went into Gromov's link condition and into the Cartan–Hadamard theorem.

**Wikipedia:** [Clique complex](https://en.wikipedia.org/wiki/Clique_complex), [Cubical complex](https://en.wikipedia.org/wiki/Cubical_complex). It says: “forms a CAT(0) space if and only if the complex is simply connected and the link of every vertex forms a flag complex”

**Sources:**

- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8, Springer, 1987, 75–263](https://doi.org/10.1007/978-1-4613-9586-7_3)
- [M. R. Bridson and A. Haefliger, Metric Spaces of Non-Positive Curvature, Grundlehren der mathematischen Wissenschaften 319, Springer, 1999](https://doi.org/10.1007/978-3-662-12494-9)

### Homogeneous quasimorphisms ignore conjugation

**Remember:** A quasimorphism f from a group to ℝ has bounded defect \|f(xy) − f(x) − f(y)\| ≤ D, and is homogeneous when f(xⁿ) = n f(x) for all n ∈ ℤ.

*Rules out counterexamples.* MSC 20F65 (Geometric group theory), 20J06. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A quasimorphism is a map f from a group to ℝ that is additive up to a bounded error D: \|f(xy) − f(x) − f(y)\| ≤ D. It is homogeneous if f(xⁿ) = n f(x) for every integer n, so a fixed error vanishes after dividing by n.

**Problem.** Homogeneous quasimorphisms are constant on conjugacy classes. Quasimorphisms without the power condition need not be.

**How the definition helps.** Since (hxh⁻¹)ⁿ = hxⁿh⁻¹ and f(h⁻¹) = −f(h), homogeneity gives \|n f(hxh⁻¹) − n f(x)\| ≤ 2D (our own). Dividing by n and letting n grow gives f(hxh⁻¹) = f(x). Without homogeneity, the indicator of one transposition in S₃ is bounded, hence a quasimorphism, and it separates conjugates (our own).

**Wikipedia:** [Quasimorphism](https://en.wikipedia.org/wiki/Quasimorphism). It says: “It is constant on conjugacy classes”

**Paper or page:** [On conjugation invariant norms, asymptotic cones, metric ultraproducts and contractibility](https://arxiv.org/abs/2203.10889v1). It says: “The homogenisation ψ̄ of a quasimorphism ψ : G → ℝ is a homogeneous quasimorphism.”

**Sources:** none listed.

### Marked limits preserve group laws

**Remember:** A marked group carries an ordered list of k generators, and a sequence converges when every radius-R labeled Cayley-graph ball eventually matches the limit.

*True by definition.* MSC 20F65 (Geometric group theory), 20F70. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A marked group is a group with an ordered list of k generators, for a fixed k. A sequence of marked groups converges when, for each radius R, its labeled Cayley-graph balls of radius R eventually match the ball of the limit.

**Problem.** A word law is an equation that holds for every substitution of group elements for its variables. A limit of marked groups satisfying the same word law also satisfies it.

**How the definition helps.** Convergence means that each fixed word in the generators is trivial in the limit exactly when it is trivial in all late groups (our own). A failure of the law in the limit is a single nonidentity word in the generators, found by writing the substituted elements as words (our own). That word is then nonidentity in all late groups of the sequence, where the law holds, a contradiction (our own).

**Paper or page:** [Bounded conciseness in the space of marked groups](https://arxiv.org/abs/2502.05070v1). It says: “have balls of radius R isomorphic as labeled directed graphs”

**Sources:** none listed.

### Translation length shows Baumslag–Solitar groups BS(m,n) with \|m\| ≠ \|n\| are not CAT(0)

**Remember:** An isometry g has translation length \|g\| = inf d(x, gx), is semisimple if attained, and a semisimple g is elliptic when \|g\| = 0 or hyperbolic when \|g\| &gt; 0.

*True by definition. Confidence: medium.* MSC 20F65 (Geometric group theory), 20F67. arXiv math.GR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The translation length of an isometry g of a metric space X is \|g\| = inf{d(x,gx) : x ∈ X}. The isometry is semisimple if some point attains this infimum. A semisimple isometry is elliptic if \|g\| = 0, so that it fixes a point, and hyperbolic if \|g\| &gt; 0.

**Problem.** If m and n are nonzero integers with \|m\| ≠ \|n\|, then the Baumslag–Solitar group BS(m,n) = ⟨a, t \| t a<sup>m</sup> t<sup>-1</sup> = a<sup>n</sup>⟩ is not a subgroup of any group that acts properly and cocompactly by isometries on a CAT(0) space.

**How the definition helps.** Conjugate isometries have the same translation length, straight from the definition, and a semisimple isometry g of a CAT(0) space has \|g<sup>k</sup>\| = \|k\|·\|g\|; so t a<sup>m</sup> t<sup>-1</sup> = a<sup>n</sup> gives \|m\|·\|a\| = \|n\|·\|a\| and hence \|a\| = 0 (our own). In a proper cocompact action every element is semisimple, so a fixes a point, and properness makes point stabilizers finite; but a has infinite order in BS(m,n) (our own). The work went into the theorem that the elements of such an action are semisimple and into the power formula, which uses the minimal set of g and its axes.

**Wikipedia:** [CAT(0) group](https://en.wikipedia.org/wiki/CAT%280%29_group). It says: “is a nonempty, closed, convex, g-invariant subset of X, called the minimal set of g”

**Sources:**

- [M. R. Bridson and A. Haefliger, Metric Spaces of Non-Positive Curvature, Grundlehren der mathematischen Wissenschaften 319, Springer, 1999](https://doi.org/10.1007/978-3-662-12494-9)

### Building the boundary from quasi-geodesic rays makes the Gromov boundary a quasi-isometry invariant

**Remember:** The Gromov boundary of a proper geodesic hyperbolic space identifies quasi-geodesic rays from \[0, ∞)—maps with fixed scale and additive error—that stay within bounded distance.

*True by definition.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20F65, 51F30. arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A quasi-geodesic ray in a metric space X is a map from \[0, ∞) into X that changes distances by at most a fixed factor and a fixed additive error. The Gromov boundary of a proper geodesic hyperbolic space X is the set of quasi-geodesic rays in X, where two rays are identified when each stays within a bounded distance of the other. Two boundary points are close when rays from a base point that represent them stay close for a long time.

**Problem.** A quasi-isometry between proper geodesic hyperbolic spaces induces a homeomorphism between their Gromov boundaries. So the boundary ∂G of a hyperbolic group G is the same for every Cayley graph, and for every proper geodesic space on which G acts properly discontinuously and cocompactly by isometries.

**How the definition helps.** A quasi-isometry sends quasi-geodesic rays to quasi-geodesic rays and keeps bounded distances bounded, so it induces a map of boundaries by definition, and a quasi-inverse gives the inverse map (our own). With geodesic rays alone this fails, because the image of a geodesic ray is only a quasi-geodesic ray (our own). The work goes into the Morse lemma: every quasi-geodesic ray stays near a geodesic ray, so this boundary agrees with the boundary built from geodesic rays or from the Gromov product. The same lemma makes the induced map continuous (our own).

**Wikipedia:** [Hyperbolic metric space](https://en.wikipedia.org/wiki/Hyperbolic_metric_space), [Gromov boundary](https://en.wikipedia.org/wiki/Gromov_boundary), [Quasi-isometry](https://en.wikipedia.org/wiki/Quasi-isometry). It says: “A quasi-isometry between two hyperbolic spaces X, Y induces a homeomorphism between the boundaries.”

**Sources:**

- [É. Ghys and P. de la Harpe (eds.), Sur les groupes hyperboliques d'après Mikhael Gromov, Progress in Mathematics 83, Birkhäuser (1990)](https://doi.org/10.1007/978-1-4684-9167-8)
- [M. Coornaert, T. Delzant and A. Papadopoulos, Géométrie et théorie des groupes, Lecture Notes in Mathematics 1441, Springer (1990)](https://doi.org/10.1007/BFb0084913)
- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8, Springer (1987) 75–263](https://doi.org/10.1007/978-1-4613-9586-7_3)

### Cone types turn the geodesic words of a hyperbolic group into a finite automaton

**Remember:** For a finite generating set S, the cone type of g consists of words w in S and S⁻¹ continuing a geodesic for g so that \|gw\| = \|g\| + length(w).

*True by definition.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20F10, 68Q45. arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For an element g of a group with a finite generating set S, the cone type of g is the set of words w in the elements of S and their inverses with \|gw\| = \|g\| + (length of w). These are the words that continue a geodesic word for g to a longer geodesic word.

**Problem.** In a hyperbolic group with any finite generating set, the geodesic words form a regular language. Cannon: the growth series, whose coefficient of t<sup>n</sup> is the number of elements of length n, is a rational function.

**How the definition helps.** If \|gs\| = \|g\| + 1 for a generator s, the cone type of gs is the set of words w with sw in the cone type of g, so it depends only on the cone type of g and on s (our own). So, once there are finitely many cone types, they are the states of a finite automaton that accepts exactly the geodesic words (our own). A transfer matrix on these states counts words of each length, and a variant that keeps one geodesic for each element counts elements, so the growth series is rational (our own). The work goes into Cannon's theorem that a hyperbolic group has finitely many cone types, because the cone type of g is determined by word lengths in a ball of radius about 2δ around g (our own).

**Wikipedia:** [James W. Cannon](https://en.wikipedia.org/wiki/James_W._Cannon). It says: “Now standard proofs of the fact that the set of geodesic words in a word-hyperbolic group is a regular language also use finiteness of the number of cone types.”

**Sources:**

- [J. W. Cannon, The combinatorial structure of cocompact discrete hyperbolic groups, Geometriae Dedicata 16 (1984) 123–148](https://doi.org/10.1007/BF00146825)
- [D. B. A. Epstein, J. W. Cannon, D. F. Holt, S. V. F. Levy, M. S. Paterson and W. P. Thurston, Word Processing in Groups, Jones and Bartlett (1992)](https://doi.org/10.1201/9781439865699)

### Defining the elementary subgroup as a boundary stabilizer makes centralizers in hyperbolic groups virtually cyclic

**Remember:** In a hyperbolic group G, an infinite-order g fixes g<sup>+</sup>, g<sup>−</sup> ∈ ∂G, and its elementary subgroup E(g) consists of all elements sending {g<sup>+</sup>, g<sup>−}</sup> to itself.

*True by definition. Confidence: medium.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20F65. arXiv math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In a hyperbolic group G, an element g of infinite order fixes exactly two points g<sup>+</sup> and g<sup>−</sup> of the Gromov boundary ∂G. Its elementary subgroup E(g) is the set of elements of G that send the set {g<sup>+</sup>, g<sup>−}</sup> to itself.

**Problem.** In a hyperbolic group, the centralizer of every element of infinite order is virtually cyclic. In particular, a hyperbolic group has no subgroup isomorphic to ℤ².

**How the definition helps.** If h commutes with g, then h sends the fixed points of g to the fixed points of hgh<sup>−1</sup> = g, so the centralizer lies in E(g) by definition (our own). The work goes into showing that E(g) is virtually cyclic: E(g) keeps a quasi-geodesic line from g<sup>−</sup> to g<sup>+</sup> within a bounded distance of itself, and it acts properly on a thin neighbourhood of that line, so ⟨g⟩ has finite index (our own). If ℤ² = ⟨g, h⟩ lay in G, the centralizer of g would contain ℤ², which is not virtually cyclic (our own).

**Wikipedia:** [Hyperbolic group](https://en.wikipedia.org/wiki/Hyperbolic_group), [Ping-pong lemma](https://en.wikipedia.org/wiki/Ping-pong_lemma). It says: “any group which contains ℤ² as a subgroup is not hyperbolic.”

**Sources:**

- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8, Springer (1987) 75–263](https://doi.org/10.1007/978-1-4613-9586-7_3)
- [É. Ghys and P. de la Harpe (eds.), Sur les groupes hyperboliques d'après Mikhael Gromov, Progress in Mathematics 83, Birkhäuser (1990)](https://doi.org/10.1007/978-1-4684-9167-8)

### Dehn presentations make the word problem of a hyperbolic group a shortening procedure

**Remember:** A Dehn presentation closes relators under cyclic shifts and inverses so every nonempty reduced trivial word contains over half a relator, which Dehn's algorithm shortens.

*True by definition.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20F10, 20F06. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finite presentation whose set of relators is closed under cyclic shifts and inverses is a Dehn presentation if every nonempty freely reduced word that equals 1 in the group contains more than half of some relator as a subword. Dehn's algorithm replaces such a piece v of a relator vu by the shorter word u<sup>−1</sup> and freely reduces, until no such piece is left.

**Problem.** A group is hyperbolic exactly when it has a Dehn presentation. In a Dehn presentation, a word w equals 1 exactly when Dehn's algorithm reduces it to the empty word, which takes at most \|w\| steps.

**How the definition helps.** Each step shortens the word and keeps its value, and a nonempty freely reduced trivial word always allows another step by definition, so the algorithm is correct with no further proof (our own). Each step uses one relator, so a trivial word of length n is a product of at most n conjugates of relators, and this linear isoperimetric inequality makes the group hyperbolic (our own). The work goes into the other direction: take as relators all trivial words of length at most a constant times δ, and show that a word with no long relator piece is a local geodesic and therefore not trivial (our own).

**Wikipedia:** [Small cancellation theory](https://en.wikipedia.org/wiki/Small_cancellation_theory), [James W. Cannon](https://en.wikipedia.org/wiki/James_W._Cannon), [Hyperbolic group](https://en.wikipedia.org/wiki/Hyperbolic_group). It says: “One of the equivalent characterizations of word-hyperbolic groups is as those admitting finite presentations where Dehn's algorithm solves the word problem.”

**Sources:**

- [J. W. Cannon, The combinatorial structure of cocompact discrete hyperbolic groups, Geometriae Dedicata 16 (1984) 123–148](https://doi.org/10.1007/BF00146825)
- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8, Springer (1987) 75–263](https://doi.org/10.1007/978-1-4613-9586-7_3)
- [M. Dehn, Über unendliche diskontinuierliche Gruppen, Mathematische Annalen 71 (1911) 116–144](https://doi.org/10.1007/BF01456932)

### Fixed points give CAT(0) groups finitely many conjugacy classes of finite subgroups

**Remember:** A CAT(0) group acts isometrically, properly, and cocompactly on a CAT(0) space, a geodesic space with triangles no fatter than flat triangles.

*True by definition.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20F65. arXiv math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A group G acts geometrically on a metric space X if it acts by isometries, properly (each point has a ball B around it with gB ∩ B ≠ ∅ for only finitely many g ∈ G) and cocompactly (some compact set K has G·K = X). A CAT(0) group is a group that acts geometrically on a CAT(0) space, a geodesic space whose triangles are no fatter than flat triangles with the same side lengths.

**Problem.** A CAT(0) group has only finitely many conjugacy classes of finite subgroups. So the orders of its finite subgroups are bounded.

**How the definition helps.** A geometric action makes X proper, hence complete, so a finite subgroup H fixes a point x by the Bruhat–Tits fixed point theorem. Cocompactness gives g with g<sup>-1</sup>x in the compact set K, so g<sup>-1</sup>Hg fixes a point of K (our own). Properness leaves only finitely many elements γ with γK ∩ K ≠ ∅, and a finite set has finitely many subsets (our own). The work went into the fixed point theorem, that is, into the uniqueness of circumcentres in complete CAT(0) spaces.

**Wikipedia:** [CAT(0) group](https://en.wikipedia.org/wiki/CAT%280%29_group). It says: “There are finitely many conjugacy classes of finite subgroups in G.”

**Sources:**

- [M. R. Bridson and A. Haefliger, Metric Spaces of Non-Positive Curvature, Grundlehren der mathematischen Wissenschaften 319, Springer, 1999](https://doi.org/10.1007/978-3-662-12494-9)

### North–south dynamics on the boundary make large powers of non-commuting elements generate a free group

**Remember:** A homeomorphism g of compact M has north–south dynamics if fixed points g<sup>∞</sup>, g<sup>−∞</sup> give g<sup>n</sup>(M − U\_−) ⊆ U\_+ and g<sup>−n</sup>(M − U\_+) ⊆ U\_− for large n and all neighborhoods U\_+, U\_−.

*True by definition.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20E05, 37B05. arXiv math.GR, math.DS. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A homeomorphism g of a compact space M has north–south dynamics if it has an attracting fixed point g<sup>∞</sup> and a repelling fixed point g<sup>−∞</sup> with the following property. For any neighbourhoods U\_+ of g<sup>∞</sup> and U\_− of g<sup>−∞</sup>, all large n satisfy g<sup>n</sup>(M − U\_−) ⊆ U\_+ and g<sup>−n</sup>(M − U\_+) ⊆ U\_−.

**Problem.** In a torsion-free hyperbolic group, if g and h do not commute, then ⟨g<sup>n</sup>, h<sup>m⟩</sup> is free of rank two for all large n and m. The same argument, with more care about torsion, gives the Tits alternative for hyperbolic groups: every subgroup is virtually cyclic or contains a free group of rank two.

**How the definition helps.** The inclusions in the definition are exactly the hypotheses of the ping-pong lemma, once g and h have four distinct fixed points on the boundary ∂G with disjoint neighbourhoods U\_± and V\_±. So every nontrivial reduced word in g<sup>n</sup> and h<sup>m</sup> moves a point out of the set it started in and is not the identity. The work goes into two facts: every element of infinite order in a hyperbolic group has north–south dynamics on ∂G, and non-commuting elements of a torsion-free hyperbolic group have no common fixed point, because their elementary subgroups are cyclic (our own).

**Wikipedia:** [Ping-pong lemma](https://en.wikipedia.org/wiki/Ping-pong_lemma), [Tits alternative](https://en.wikipedia.org/wiki/Tits_alternative), [Hyperbolic group](https://en.wikipedia.org/wiki/Hyperbolic_group). It says: “the subgroup H = ⟨g<sup>n</sup>, h<sup>m⟩</sup> ≤ G is free of rank two.”

**Sources:**

- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8, Springer (1987) 75–263](https://doi.org/10.1007/978-1-4613-9586-7_3)
- [J. Tits, Free subgroups in linear groups, Journal of Algebra 20 (1972) 250–270](https://doi.org/10.1016/0021-8693(72)90058-0)

### Quasiconvexity makes subgroups of hyperbolic groups finitely generated, undistorted and hyperbolic

**Remember:** A subgroup H is quasiconvex for a finite generating set of G if every Cayley-graph geodesic between elements of H stays within a constant C of H.

*True by definition. Confidence: medium.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20E07, 20F65. arXiv math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A subgroup H of a group G with a finite generating set is quasiconvex if there is a constant C such that every geodesic in the Cayley graph of G between two elements of H stays within distance C of H.

**Problem.** A quasiconvex subgroup H of a hyperbolic group G is finitely generated and itself hyperbolic. It is also quasi-isometrically embedded: on H, each of the word metrics of H and of G is bounded by a linear function of the other.

**How the definition helps.** The constant C turns a geodesic of G into a chain of short steps inside H: along a geodesic from 1 to an element h of H, choose an element of H within C of each vertex. Consecutive choices differ by elements of H of length at most 2C + 1, so these finitely many elements generate H, and the length of h in them is at most its length in G (our own). So the Cayley graph of H is quasi-isometrically embedded in a hyperbolic space, and the Morse lemma makes its geodesic triangles thin (our own). The Morse lemma also shows that in a hyperbolic group quasiconvexity does not depend on the generating set and is equivalent to being quasi-isometrically embedded (our own).

**Wikipedia:** [Hyperbolic metric space](https://en.wikipedia.org/wiki/Hyperbolic_metric_space), [Glossary of Riemannian and metric geometry](https://en.wikipedia.org/wiki/Glossary_of_Riemannian_and_metric_geometry). It says: “A quasi-convex subspace of an hyperbolic space is hyperbolic.”

**Sources:**

- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8, Springer (1987) 75–263](https://doi.org/10.1007/978-1-4613-9586-7_3)
- [É. Ghys and P. de la Harpe (eds.), Sur les groupes hyperboliques d'après Mikhael Gromov, Progress in Mathematics 83, Birkhäuser (1990)](https://doi.org/10.1007/978-1-4684-9167-8)

### Rips complexes make hyperbolic groups finitely presented and give torsion-free ones a finite classifying space

**Remember:** For G with a finite generating set's word metric and d &gt; 0, the Rips complex P<sub>d</sub>(G) has as simplices all finite subsets of G of diameter at most d.

*True by definition.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20F65, 57M07. arXiv math.GR, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a group G with the word metric of a finite generating set and a number d &gt; 0, the Rips complex P<sub>d</sub>(G) is the simplicial complex whose simplices are the finite subsets of G of diameter at most d. The group G acts on it by left multiplication.

**Problem.** Every hyperbolic group is finitely presented, and in fact of type F<sub>∞</sub>: it has a classifying space K(G,1) with finitely many cells in each dimension. A torsion-free hyperbolic group has a finite K(G,1), so it has finite cohomological dimension.

**How the definition helps.** By construction, G acts on P<sub>d</sub>(G) with finitely many orbits of simplices and finite stabilizers, because balls in G are finite, and it acts freely when G is torsion-free (our own). So once P<sub>d</sub>(G) is contractible, its quotient by a torsion-free G is a finite K(G,1), and in general the action gives a finite presentation and type F<sub>∞</sub> (our own). The work goes into Rips's theorem that P<sub>d</sub>(G) is contractible when d ≥ 4δ + 2 for a Cayley graph with δ-thin triangles, proved by pushing the vertices of any finite subcomplex toward a base point (our own).

**Wikipedia:** [Vietoris–Rips complex](https://en.wikipedia.org/wiki/Vietoris%E2%80%93Rips_complex), [Hyperbolic group](https://en.wikipedia.org/wiki/Hyperbolic_group). It says: “When G is hyperbolic, for δ large enough the associated Vietoris-Rips complex is contractible.”

**Sources:**

- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8, Springer (1987) 75–263](https://doi.org/10.1007/978-1-4613-9586-7_3)
- [É. Ghys and P. de la Harpe (eds.), Sur les groupes hyperboliques d'après Mikhael Gromov, Progress in Mathematics 83, Birkhäuser (1990)](https://doi.org/10.1007/978-1-4684-9167-8)

### Stable translation length keeps Baumslag–Solitar groups with unequal exponents out of hyperbolic groups

**Remember:** The stable translation length of an element g in a finitely generated group with a word metric is τ(g) = lim \|g<sup>n\|</sup>/n as n → ∞.

*True by definition.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20F65. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For an element g of a finitely generated group with a word metric, the stable translation length is τ(g) = lim<sub>n→∞</sub> \|g<sup>n\|</sup>/n, the average distance per step that the powers of g move away from the identity.

**Problem.** No hyperbolic group contains a Baumslag–Solitar group BS(m,n) = ⟨a, b \| b a<sup>m</sup> b<sup>−1</sup> = a<sup>n⟩</sup> with m, n nonzero and \|m\| ≠ \|n\|.

**How the definition helps.** The limit makes τ unchanged by conjugation, because \|h g<sup>k</sup> h<sup>−1</sup>\| differs from \|g<sup>k\|</sup> by at most 2\|h\|, and it gives τ(g<sup>k</sup>) = \|k\|τ(g); the plain word length \|g\| has neither property (our own). The relation b a<sup>m</sup> b<sup>−1</sup> = a<sup>n</sup> then gives \|m\|τ(a) = \|n\|τ(a), so τ(a) = 0 when \|m\| ≠ \|n\| (our own). The work goes into the theorem that every element of infinite order in a hyperbolic group has τ &gt; 0, because its powers lie along a quasi-geodesic; a has infinite order in BS(m,n), so the subgroup cannot exist (our own). The case \|m\| = \|n\| needs a separate argument, because BS(m, ±m) contains ℤ² (our own).

**Wikipedia:** [Hyperbolic group](https://en.wikipedia.org/wiki/Hyperbolic_group), [Baumslag–Solitar group](https://en.wikipedia.org/wiki/Baumslag%E2%80%93Solitar_group). It says: “The Baumslag–Solitar groups B(m,n) and any group that contains a subgroup isomorphic to some B(m,n) fail to be hyperbolic”

**Sources:**

- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8, Springer (1987) 75–263](https://doi.org/10.1007/978-1-4613-9586-7_3)
- [S. M. Gersten and H. B. Short, Rational subgroups of biautomatic groups, Annals of Mathematics 134 (1991) 125–158](https://doi.org/10.2307/2944334)
- [G. Baumslag and D. Solitar, Some two-generator one-relator non-Hopfian groups, Bulletin of the American Mathematical Society 68 (1962) 199–201](https://doi.org/10.1090/S0002-9904-1962-10745-9)

### The fellow traveller definition makes hyperbolic groups automatic with all geodesic words

**Remember:** A group is automatic when a regular word language L hits every element with the fellow traveller property: words ≤ 1 generator apart in value stay within C at all prefixes.

*True by definition.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20F10, 68Q45. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A regular language L of words in a finite generating set of a group, with at least one word for every element, has the fellow traveller property if there is a constant C as follows. For any two words u and v in L whose values are equal or differ by one generator, the prefixes of u and v of each length k are at most C apart in the Cayley graph. The group is automatic if it has such a language, which is then called an automatic structure.

**Problem.** Every hyperbolic group is strongly geodesically automatic: for every finite generating set, the language of all geodesic words is an automatic structure. So its word problem is solvable in quadratic time.

**How the definition helps.** Two geodesics in a δ-hyperbolic Cayley graph that start together and end at most one edge apart form, with that edge, a thin geodesic triangle, so they fellow travel with a constant that depends only on δ (our own). That is the condition in the definition; the usual definition, by finite automata that recognise multiplication by each generator, is equivalent to it by a general theorem. The rest of the work goes into regularity of the geodesic language, which follows from Cannon's finiteness of cone types (our own).

**Wikipedia:** [Hyperbolic group](https://en.wikipedia.org/wiki/Hyperbolic_group), [Automatic group](https://en.wikipedia.org/wiki/Automatic_group). It says: “there is an automatic structure on the group, where the language accepted by the word acceptor is the set of all geodesic words.”

**Sources:**

- [D. B. A. Epstein, J. W. Cannon, D. F. Holt, S. V. F. Levy, M. S. Paterson and W. P. Thurston, Word Processing in Groups, Jones and Bartlett (1992)](https://doi.org/10.1201/9781439865699)
- [J. W. Cannon, The combinatorial structure of cocompact discrete hyperbolic groups, Geometriae Dedicata 16 (1984) 123–148](https://doi.org/10.1007/BF00146825)

### Thin triangles survive quasi-isometry, so hyperbolic groups need no chosen generators

**Remember:** A finitely generated group is hyperbolic if some finite-generator Cayley graph has δ-thin geodesic triangles for some δ ≥ 0: each side stays within δ of the other two.

*Makes the theorem clean to state or prove.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups). arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A finitely generated group is hyperbolic if some Cayley graph for a finite generating set has δ-thin geodesic triangles for some δ ≥ 0. That means each side lies within δ of the union of the other two sides.

**Problem.** Hyperbolicity is independent of the finite generating set. A group is hyperbolic exactly when it acts properly discontinuously and cocompactly by isometries on a proper hyperbolic length space.

**How the definition helps.** Cayley graphs for different finite generating sets are quasi-isometric, and the Morse lemma shows that thin triangles survive this, so the generators do not matter (our own). The Švarc–Milnor lemma makes the group quasi-isometric to any proper length space on which it acts properly discontinuously and cocompactly. Conversely, the group acts this way on its own Cayley graph (our own).

**Wikipedia:** [Hyperbolic group](https://en.wikipedia.org/wiki/Hyperbolic_group), [Quasi-isometry](https://en.wikipedia.org/wiki/Quasi-isometry). It says: “Thus we can legitimately speak of a finitely generated group G being hyperbolic without referring to a generating set.”

**Sources:**

- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8 (1987) 75–263](https://doi.org/10.1007/978-1-4613-9586-7_3)

### Visual metrics make the boundary of a free group a Cantor set of infinite reduced words

**Remember:** On a based tree's boundary ∂T, the visual metric gives rays α, β from the base point distance exp(−length(α ∩ β)), where α ∩ β is their shared initial segment.

*True by definition.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20E05. arXiv math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a tree T with base point x, the visual metric on the boundary ∂T puts two rays α and β from x at distance exp(−length(α ∩ β)), where α ∩ β is their common initial segment. For a free group F<sub>n</sub> with a free basis, the rays from the identity in the Cayley tree are the infinite reduced words in the basis.

**Problem.** For n ≥ 2, the Gromov boundary of the free group F<sub>n</sub> is homeomorphic to the Cantor set.

**How the definition helps.** With the visual metric, two infinite reduced words are close exactly when they share a long prefix, so the boundary is the space of infinite reduced words with the product topology (our own). That space is compact and totally disconnected, and it has no isolated points, because after any prefix the next letter has 2n − 1 ≥ 3 choices (our own). Brouwer's characterisation of the Cantor set does the remaining work, and the quasi-isometry invariance of the boundary makes the result independent of the basis (our own).

**Wikipedia:** [Hyperbolic metric space](https://en.wikipedia.org/wiki/Hyperbolic_metric_space), [Gromov boundary](https://en.wikipedia.org/wiki/Gromov_boundary). It says: “When X = T is a simplicial regular tree the boundary is just the space of ends, which is a Cantor set.”

**Sources:**

- [É. Ghys and P. de la Harpe (eds.), Sur les groupes hyperboliques d'après Mikhael Gromov, Progress in Mathematics 83, Birkhäuser (1990)](https://doi.org/10.1007/978-1-4684-9167-8)
- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8, Springer (1987) 75–263](https://doi.org/10.1007/978-1-4613-9586-7_3)

### Ball boundaries are spheres, so an isoperimetric inequality forces volume growth

**Remember:** A graph satisfies a d-dimensional isoperimetric inequality when some C &gt; 0 guarantees every finite nonempty vertex set D has ≥ C·\|D\|<sup>(d−1)/d</sup> outside neighbors.

*True by definition.* MSC 20F69 (Asymptotic properties of groups), 51F30. arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A graph satisfies a d-dimensional isoperimetric inequality if, for some constant C &gt; 0, every finite nonempty set D of vertices has a boundary with at least C·\|D\|<sup>(d−1)/d</sup> elements. The boundary of D is the set of vertices outside D that are joined to D by an edge. The isoperimetric dimension of the graph is the supremum of such d.

**Problem.** In an infinite connected graph of bounded degree that satisfies a d-dimensional isoperimetric inequality, every ball has \|B(x, r)\| ≥ c·r<sup>d</sup>, with a constant c &gt; 0 that does not depend on x or r. The converse fails for general graphs, but a finitely generated group with polynomial growth of order d has a Cayley graph of isoperimetric dimension d (Coulhon–Saloff-Coste).

**How the definition helps.** The boundary of the ball B(x, r) is exactly the sphere of radius r + 1, so the inequality for balls reads \|B(x, r+1)\| − \|B(x, r)\| ≥ C·\|B(x, r)\|<sup>(d−1)/d</sup> (our own). Summing this over r, the discrete form of integrating a differential inequality, gives \|B(x, r)\|<sup>1/d</sup> ≥ c<sub>1</sub>·r for a constant c<sub>1</sub> &gt; 0. The converse fails for the graph ℤ with a complete binary tree of height \|n\| attached at each n: it has exponential growth, but a segment of ℤ together with its trees has only two boundary vertices (our own). The work for groups went into the theorem of Coulhon and Saloff-Coste.

**Wikipedia:** [Isoperimetric dimension](https://en.wikipedia.org/wiki/Isoperimetric_dimension). It says: “A simple integration over r (or sum in the case of graphs) shows that a d-dimensional isoperimetric inequality implies a d-dimensional volume growth”

**Sources:**

- [T. Coulhon and L. Saloff-Coste, Isopérimétrie pour les groupes et les variétés, Revista Matemática Iberoamericana 9 (1993) 293–314](https://doi.org/10.4171/RMI/138)

### Comparing growth functions up to rescaling makes group growth independent of generators

**Remember:** For a finite symmetric generating set, the growth function counts products of ≤ n generators, equivalent when a(n) ≤ b(Cn) and b(n) ≤ a(Cn) for some integer C ≥ 1.

*True by definition.* MSC 20F69 (Asymptotic properties of groups), 20F65. arXiv math.GR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a finite symmetric generating set, the growth function counts the elements that are products of at most n generators. Two growth functions a and b are equivalent if a(n) ≤ b(Cn) and b(n) ≤ a(Cn) for some integer C ≥ 1 and all n ≥ 0. So a constant rescaling of the radius does not matter.

**Problem.** The equivalence class of the growth function does not depend on the finite generating set. So polynomial growth, its degree, and exponential growth are properties of the group itself.

**How the definition helps.** Each generator in one finite set is a word of length at most C in the other set (our own). So each ball of radius n for one set lies in the ball of radius Cn for the other, which gives both inequalities. Rescaling n by C keeps polynomial degree and exponential growth (our own).

**Wikipedia:** [Word metric](https://en.wikipedia.org/wiki/Word_metric), [Growth rate (group theory)](https://en.wikipedia.org/wiki/Growth_rate_%28group_theory%29). It says: “The bilipschitz equivalence of word metrics implies in turn that the growth rate of a finitely generated group is a well-defined isomorphism invariant of the group, independent of the choice of a finite generating set.”

**Sources:**

- [J. Milnor, A note on curvature and fundamental group, Journal of Differential Geometry 2 (1968) 1–7](https://doi.org/10.4310/jdg/1214501132)

### Dehn functions up to equivalence make linear isoperimetry mean hyperbolic

**Remember:** The Dehn function D(n) is the largest minimal number of relator-or-inverse conjugates multiplying to an identity word of length ≤ n, up to Cg(Cn+C)+Cn+C equivalence.

*Makes the theorem clean to state or prove.* MSC 20F69 (Asymptotic properties of groups), 20F67. arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The area of a word equal to the identity is the fewest conjugates of relators or their inverses whose product is that word in the free group. The Dehn function D(n) is the largest area of such words of length at most n. Two functions f, g are equivalent if, for some integer C ≥ 1, f(n) ≤ Cg(Cn+C)+Cn+C and g(n) ≤ Cf(Cn+C)+Cn+C for all n.

**Problem.** The equivalence class of the Dehn function depends only on the group, not on the finite presentation; it is even a quasi-isometry invariant. Gromov: a finitely presented group is hyperbolic if and only if its Dehn function is linear.

**How the definition helps.** Changing the finite presentation changes areas by at most a constant factor and lengths by a linear amount, which the equivalence absorbs (our own). Quasi-isometry invariance of the Dehn function gives the same class for quasi-isometric finitely presented groups. Gromov's linear isoperimetric theorem identifies the class of n with hyperbolicity (our own).

**Wikipedia:** [Dehn function](https://en.wikipedia.org/wiki/Dehn_function), [Hyperbolic group](https://en.wikipedia.org/wiki/Hyperbolic_group). It says: “A finitely presented group is word-hyperbolic group if and only if its Dehn function is equivalent to n, that is, if and only if every finite presentation of this group satisfies a linear isoperimetric inequality.”

**Sources:**

- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8 (1987) 75–263](https://doi.org/10.1007/978-1-4613-9586-7_3)
- [M. Dehn, Über unendliche diskontinuierliche Gruppen, Mathematische Annalen 71 (1911) 116–144](https://doi.org/10.1007/BF01456932)

### Growth up to rescaling lets a manifold's volume growth pass to its fundamental group

**Remember:** A finitely generated group's growth rate is the equivalence class of its word-length-≤-n element count under a(n/C) ≤ b(n) ≤ a(Cn) for some C ≥ 1 and all n ≥ 1.

*True by definition.* MSC 20F69 (Asymptotic properties of groups), 53C20. arXiv math.GR, math.DG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The growth function of a finitely generated group counts the elements of word length at most n. Two nondecreasing functions a and b are equivalent if a(n/C) ≤ b(n) ≤ a(Cn) for some constant C ≥ 1 and all n ≥ 1. The growth rate of the group is the equivalence class of its growth function, so it ignores any rescaling of the radius.

**Problem.** Milnor (1968): the fundamental group of a closed Riemannian manifold with negative sectional curvature has exponential growth. That is, its growth function is at least a<sup>n</sup> for some a &gt; 1.

**How the definition helps.** Exponential growth survives a rescaling of the radius, so it is enough to compare the group with the universal cover M̃ up to such a rescaling (our own). By the Švarc–Milnor lemma the orbit map from π<sub>1</sub>(M) to M̃ is a quasi-isometry, so a ball of radius r in M̃ is covered by the translates of one compact set under the group elements of word length at most Cr + C, and its volume is at most a constant times the growth function at Cr + C (our own). The manifold is compact, so its curvature is at most −k<sup>2</sup> &lt; 0, and comparison with hyperbolic space makes the volume of balls in M̃ grow exponentially in r (our own). The work went into the Švarc–Milnor lemma and the volume comparison theorem.

**Wikipedia:** [Growth rate (group theory)](https://en.wikipedia.org/wiki/Growth_rate_%28group_theory%29), [Švarc–Milnor lemma](https://en.wikipedia.org/wiki/%C5%A0varc%E2%80%93Milnor_lemma). It says: “John Milnor proved this using the fact that the word metric on π<sub>1</sub>(M) is quasi-isometric to the universal cover of M.”

**Sources:**

- [J. Milnor, A note on curvature and fundamental group, Journal of Differential Geometry 2 (1968) 1–7](https://doi.org/10.4310/jdg/1214501132)

### The covering definition makes asymptotic dimension drop to subgroups, so Thompson's group F has infinite asymptotic dimension

**Remember:** A metric space, or word-metric group, has asymptotic dimension ≤ n if every R &gt; 0 admits a uniformly bounded-diameter cover with each R-ball meeting ≤ n + 1 sets.

*True by definition.* MSC 20F69 (Asymptotic properties of groups), 51F30, 54F45. arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A metric space has asymptotic dimension at most n if, for every R &gt; 0, it has a cover by sets of uniformly bounded diameter such that every ball of radius R meets at most n + 1 of them. The asymptotic dimension asdim of a finitely generated group is that of the group with a word metric.

**Problem.** If H is a finitely generated subgroup of a finitely generated group G, then asdim H ≤ asdim G. So Thompson's group F has infinite asymptotic dimension, because it contains ℤ<sup>n</sup> for every n and asdim ℤ<sup>n</sup> = n.

**How the definition helps.** A cover of G restricts to a cover of H, and the number of sets that meet a ball can only go down. A ball of radius R in H lies in a ball of radius CR in G, where C bounds the G-length of the generators of H, so it meets at most n + 1 sets of a cover of G chosen for the radius CR (our own). A set of bounded G-diameter meets H in a set of bounded H-diameter, because only finitely many elements of H have G-length below a given bound (our own). The work went into the lower bound asdim ℤ<sup>n</sup> ≥ n, which uses the covering dimension of ℝ<sup>n</sup> (our own).

**Wikipedia:** [Asymptotic dimension](https://en.wikipedia.org/wiki/Asymptotic_dimension). It says: “For Thompson's group F we have asdim(F) = ∞ since F contains subgroups isomorphic to ℤ<sup>n</sup> for arbitrarily large n.”

**Sources:**

- [G. Bell and A. Dranishnikov, Asymptotic dimension, Topology and its Applications 155 (2008) 1265–1296](https://doi.org/10.1016/j.topol.2008.02.011)

### Shears fix a vector, so irreducible representations ignore the unipotent radical

**Remember:** Over an algebraically closed field, the unipotent radical of a linear algebraic group is its largest connected normal subgroup of elements with all eigenvalues 1.

*True by definition. Confidence: medium.* MSC 20G05 (Representation theory for linear algebraic groups), 20G15. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Over an algebraically closed field, a matrix is unipotent if all its eigenvalues equal 1. The unipotent radical of a linear algebraic group is its largest connected normal subgroup that consists of unipotent elements. For a group of block upper triangular matrices it is the part with identity diagonal blocks. For 2 × 2 upper triangular matrices it consists of the shear matrices sending (x, y) to (x + by, y).

**Problem.** Let P be a group of invertible block upper triangular matrices and U its unipotent radical. In every irreducible finite-dimensional algebraic representation of P, every element of U acts as the identity. So the irreducible representations of P are those of the block diagonal quotient P/U.

**How the definition helps.** The definition asks for a normal group of unipotent elements, and both words are used (our own). A group of unipotent operators on a nonzero finite-dimensional space has a nonzero fixed vector, so the space of vectors fixed by U is not zero. Because U is normal in P, that space is preserved by P (our own). An irreducible representation has no invariant subspace between zero and the whole space, so U fixes every vector (our own). With only the matrix picture of identity diagonal blocks, one would have to analyse the action entry by entry (our own). The work is the fixed vector theorem, and the fact that an algebraic representation sends unipotent elements to unipotent operators.

**Wikipedia:** [Unipotent](https://en.wikipedia.org/wiki/Unipotent). It says: “if it acts linearly on a finite-dimensional vector space then it has a non-zero fixed vector”

**Sources:**

- [E. R. Kolchin, Algebraic matric groups and the Picard–Vessiot theory of homogeneous linear ordinary differential equations, Ann. of Math. 49 (1948)](https://doi.org/10.2307/1969111)

### Defining Borel subgroups by complete quotients makes conjugacy short

**Remember:** A Borel subgroup of a connected linear algebraic group over an algebraically closed field is a closed connected solvable subgroup B with complete quotient G/B.

*True by definition.* MSC 20G07 (Structure theory for linear algebraic groups). arXiv math.AG, math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a connected linear algebraic group G over an algebraically closed field, a Borel subgroup is a closed connected solvable subgroup B with G/B complete. A complete variety is the algebraic analogue of a compact space.

**Problem.** Over an algebraically closed field, any two Borel subgroups of a connected linear algebraic group are conjugate.

**How the definition helps.** Another Borel subgroup B′ acts on the complete variety G/B and, being connected and solvable, fixes a coset gB, so B′ ⊆ gBg⁻¹ (our own). Likewise B lies in a conjugate of B′, so the dimensions agree and connectedness gives B′ = gBg⁻¹ (our own). The work goes into the Borel fixed point theorem and into proving that Borel subgroups are the maximal connected solvable subgroups (Milne 18.4 and 18.12).

**nLab:** [Borel subgroup](https://ncatlab.org/nlab/show/Borel+subgroup). It says: “the Borel subgroup B ⊂ G is a solvable connected subgroup such that G/B is a complete (equivalently projective) variety.”

**Sources:**

- [J. S. Milne, Algebraic Groups, version 2.00 (2015), Corollary 18.4 and Theorem 18.12 (§18a–b)](https://www.jmilne.org/math/CourseNotes/iAG200.pdf)

### Defining Langlands duals by swapping root data makes double duals obvious

**Remember:** The Langlands dual of a connected complex reductive group swaps characters with one-parameter subgroups and roots with coroots in its maximal torus's root datum.

*True by definition.* MSC 20G07 (Structure theory for linear algebraic groups), 20G20. arXiv math.RT, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A root datum of a connected complex reductive group lists, for a maximal torus, its characters, its one-parameter subgroups, the roots and the coroots. The Langlands dual is the group whose root datum is the same list with characters swapped with one-parameter subgroups and roots swapped with coroots.

**Problem.** The Langlands dual of the Langlands dual of a connected complex reductive group is isomorphic to the original group.

**How the definition helps.** Swapping twice gives back the original root datum, so the double dual has the same root datum as the group. The isomorphism theorem says that a root datum determines a reductive group up to isomorphism. The existence theorem, that every root datum comes from a group, makes the dual defined at all (our own).

**nLab:** [geometric Satake equivalence](https://ncatlab.org/nlab/show/geometric+Satake+equivalence). It says: “The geometric Satake equivalence categorifies the Satake isomorphism in the setting of local geometric Langlands.”

**Wikipedia:** [Root datum](https://en.wikipedia.org/wiki/Root_datum). It says: “by switching the characters with the 1-parameter subgroups, and switching the roots with the coroots.”

**Sources:**

- [J. S. Milne, Algebraic Groups, version 2.00 (2015), §22l (the isogeny theorem) and Chapter 25 (the existence theorem)](https://www.jmilne.org/math/CourseNotes/iAG200.pdf)

### Defining parabolics by complete quotients makes subgroups containing Borels parabolic

**Remember:** Over an algebraically closed field, a closed subgroup P of a connected linear algebraic group G is parabolic when the quotient variety G/P is complete.

*True by definition.* MSC 20G07 (Structure theory for linear algebraic groups), 14M17. arXiv math.AG, math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let G be a connected linear algebraic group over an algebraically closed field. A closed subgroup P is parabolic if the variety G/P is complete, the algebraic analogue of compact. A Borel subgroup is a connected solvable parabolic subgroup.

**Problem.** Over an algebraically closed field, a closed subgroup that contains a Borel subgroup is parabolic. So its quotient is projective.

**How the definition helps.** If B ⊆ P, then G/B maps onto G/P, and the image of a complete variety is complete, so G/P is complete (Milne, proof of Theorem 18.21). The work goes into proving that a maximal connected solvable subgroup has a complete quotient (Milne Theorem 18.12). The step from complete to projective uses Milne 9.39.

**nLab:** [parabolic subgroup](https://ncatlab.org/nlab/show/parabolic+subgroup), [Borel subgroup](https://ncatlab.org/nlab/show/Borel+subgroup). It says: “A minimal (with respect to inclusion) parabolic subgroup of a linear algebraic group is called a Borel subgroup; in fact, given a Borel subgroup B, any closed subgroup P ⊃ B is parabolic. \| This is equivalent, and taken as a definition for arbitrary algebraic groups, to saying that the Borel subgroup B ⊂ G is a solvable connected subgroup such that G/B is a complete (equivalently projective) variety.”

**Sources:**

- [J. S. Milne, Algebraic Groups, version 2.00 (2015), Definition 18.19 and Theorem 18.21 (§18b)](https://www.jmilne.org/math/CourseNotes/iAG200.pdf)

### Defining unipotent groups inside unitriangular matrices makes them nilpotent

**Remember:** A unipotent algebraic group is one isomorphic to a closed subgroup of upper triangular matrices with ones on the diagonal.

*True by definition.* MSC 20G07 (Structure theory for linear algebraic groups), 20F18. arXiv math.AG, math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A unipotent algebraic group is one isomorphic to a closed subgroup of the upper triangular matrices with ones on the diagonal.

**Problem.** Every unipotent algebraic group is nilpotent. So its repeated commutators with the whole group end at the identity.

**How the definition helps.** In the group of upper triangular n × n matrices with ones on the diagonal, each commutator with the whole group clears one more superdiagonal (our own). So repeated commutators reach the identity after n − 1 steps, and subgroups inherit this bound (our own). Kolchin's theorem shows that this definition agrees with the one that every element has all eigenvalues equal to one (our own). Milne's Proposition 15.23 gives the subgroup argument.

**Wikipedia:** [Unipotent](https://en.wikipedia.org/wiki/Unipotent). It says: “In particular any unipotent group is a nilpotent group, though the converse is not true”

**Sources:**

- [J. S. Milne, Algebraic Groups, version 2.00 (2015), Proposition 15.23 and 3.28](https://www.jmilne.org/math/CourseNotes/iAG200.pdf)

### Swapping root data makes the dual of an adjoint group simply connected

**Remember:** From a connected reductive group's root datum (X<sup>\*</sup>, Φ, X\_\*, Φ∨) of characters, roots, cocharacters, and coroots, its Langlands dual ᴸG has datum (X\_\*, Φ∨, X<sup>\*</sup>, Φ).

*True by definition.* MSC 20G07 (Structure theory for linear algebraic groups), 22E46. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A connected reductive group G has a root datum (X<sup>\*</sup>, Φ, X\_\*, Φ∨). Here X<sup>\*</sup> is the character lattice of a maximal torus, X\_\* its cocharacter lattice, Φ the roots and Φ∨ the coroots. The Langlands dual group ᴸG is the complex reductive group with root datum (X\_\*, Φ∨, X<sup>\*</sup>, Φ).

**Problem.** If G has trivial centre, then ᴸG is simply connected. If G is simply connected, then ᴸG has trivial centre.

**How the definition helps.** Trivial centre means that the roots span the character lattice, and simply connected means that the coroots span the cocharacter lattice (our own). The swap turns the first condition for G into the second condition for ᴸG, word for word (our own). The work is in the structure theorems that the centre has character group X<sup>\*</sup>/(root lattice) and the fundamental group is X\_\*/(coroot lattice) (our own).

**Wikipedia:** [Langlands dual group](https://en.wikipedia.org/wiki/Langlands_dual_group). It says: “If G has trivial center then ᴸG is simply connected, and if G is simply connected then ᴸG has trivial center.”

**Sources:** none listed.

### Swapping roots and coroots turns Sp₂ₙ into SO₂ₙ₊₁

**Remember:** The Langlands dual Ĝ of a split connected reductive group is the complex reductive group obtained by swapping character and cocharacter lattices and roots and coroots.

*True by definition.* MSC 20G07 (Structure theory for linear algebraic groups), 11F70. arXiv math.RT, math.NT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a split connected reductive group G, choose a maximal torus T, such as the diagonal matrices in GLₙ. The root datum of G is the lattice of characters of T and the lattice of cocharacters, paired with each other, with the roots in the first lattice and the coroots in the second. The Langlands dual group Ĝ is the complex reductive group whose root datum has the two lattices swapped and the roots swapped with the coroots. In the split case, Langlands parameters take values in Ĝ.

**Problem.** The Langlands dual group of GLₙ is GLₙ(ℂ), so GLₙ is its own dual. The Langlands dual group of Sp₂ₙ is SO₂ₙ₊₁(ℂ).

**How the definition helps.** With this definition the theorem is a comparison of two lists of integer vectors. For GLₙ the roots and the coroots are both the vectors e<sub>i</sub> − e<sub>j</sub>, so the swap changes nothing (our own). For Sp₂ₙ the roots are ±e<sub>i</sub> ± e<sub>j</sub> and ±2e<sub>i</sub>, and the coroots are ±e<sub>i</sub> ± e<sub>j</sub> and ±e<sub>i</sub>, while for SO₂ₙ₊₁ the two lists are the other way round (our own). The Tannakian definition, as the symmetry group of a category of sheaves, needs the geometric Satake theorem for the same answer (our own). Here the work is in the theorems that a root datum determines its group and that every root datum comes from a group.

**Wikipedia:** [Langlands dual group](https://en.wikipedia.org/wiki/Langlands_dual_group). It says: “components of type Bₙ are changed to components of type Cₙ and vice versa”

**Sources:**

- [A. Borel, Automorphic L-functions, in Automorphic Forms, Representations and L-Functions, Proc. Sympos. Pure Math. 33, Part 2 (1979), 27–61](https://doi.org/10.1090/pspum/033.2/546608)

### Maximal connected solvable subgroups of GL<sub>n</sub> are the stabilizers of full flags

**Remember:** A Borel subgroup is a maximal closed connected solvable subgroup of a linear algebraic group, exemplified in GL<sub>n</sub> by upper triangular stabilizers of a full flag.

*Makes the theorem clean to state or prove.* MSC 20G15 (Linear algebraic groups over arbitrary fields), 14M15. arXiv math.GR, math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Borel subgroup of a linear algebraic group is a maximal subgroup among those that are closed, connected and solvable. For GL<sub>n</sub> the model is the group of invertible upper triangular matrices. These matrices preserve the standard full flag: the line spanned by e<sub>1</sub>, the plane spanned by e<sub>1</sub> and e<sub>2</sub>, and each larger coordinate subspace in turn.

**Problem.** Over an algebraically closed field, the Borel subgroups of GL<sub>n</sub> are exactly the stabilizers of full flags. Each one is the group of upper triangular matrices in some basis, so all are conjugate.

**How the definition helps.** The Lie–Kolchin theorem says that a connected solvable subgroup of GL<sub>n</sub> preserves some full flag. So a Borel subgroup lies inside the stabilizer of a flag. That stabilizer is connected and solvable, so by maximality the Borel subgroup equals it (our own). Conversely, a connected solvable group that contains the upper triangular group preserves some full flag, and the upper triangular group preserves only the standard one, so the larger group is upper triangular too (our own). The work is the Lie–Kolchin theorem, which finds a common eigenvector and uses induction on the dimension.

**Wikipedia:** [Lie–Kolchin theorem](https://en.wikipedia.org/wiki/Lie%E2%80%93Kolchin_theorem), [Borel subgroup](https://en.wikipedia.org/wiki/Borel_subgroup). It says: “the image group ρ(G) is conjugate in GL(n,K) (where n = dim V) to a subgroup of the group T of upper triangular matrices, the standard Borel subgroup of GL(n,K)”

**Sources:**

- [E. R. Kolchin, Algebraic matric groups and the Picard–Vessiot theory of homogeneous linear ordinary differential equations, Ann. of Math. 49 (1948)](https://doi.org/10.2307/1969111)
- [A. Borel, Linear Algebraic Groups, 2nd edition, Graduate Texts in Mathematics 126, Springer (1991)](https://doi.org/10.1007/978-1-4612-0941-6)

### Parabolic subgroups as flag stabilizers give GL<sub>n</sub> exactly 2<sup>n−1</sup> classes

**Remember:** A parabolic subgroup of a connected reductive group G over k is a closed k-subgroup P whose quotient G/P is projective, matching flag stabilizers in GL<sub>n</sub>.

*True by definition. Confidence: medium.* MSC 20G15 (Linear algebraic groups over arbitrary fields), 14M15. arXiv math.GR, math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A parabolic subgroup of a connected reductive group G over a field k is a closed subgroup P, defined over k, for which the quotient G/P is a projective variety. For GL<sub>n</sub> these are the stabilizers of flags, which are chains of subspaces of increasing dimension. In a suitable basis such a stabilizer is a group of invertible block upper triangular matrices. For example, the invertible 3 × 3 matrices that preserve the plane spanned by e<sub>1</sub> and e<sub>2</sub> form a parabolic subgroup, with blocks of sizes 2 and 1.

**Problem.** Over any field, each parabolic subgroup of GL<sub>n</sub> is conjugate to exactly one group of block upper triangular matrices. So GL<sub>n</sub> has exactly 2<sup>n−1</sup> conjugacy classes of parabolic subgroups, counting the upper triangular group and GL<sub>n</sub> itself.

**How the definition helps.** With the flag definition, the count is a count of flags up to change of basis (our own). A change of basis carries any flag to a flag of coordinate subspaces with the same dimensions. So the only invariant is the set of dimensions that occur, a subset of {1, …, n − 1}, and there are 2<sup>n−1</sup> such subsets (our own). Equivalently, the block sizes are an ordered list of positive integers with sum n. The definition by projective quotients gives no direct count (our own). The work is the theorem that the subgroups with projective quotient are exactly the flag stabilizers.

**Wikipedia:** [Reductive group](https://en.wikipedia.org/wiki/Reductive_group). It says: “the parabolic subgroups of GL(n) that contain the Borel subgroup B above are the groups of invertible matrices with zero entries below a given set of squares along the diagonal”

**Sources:**

- [A. Borel and J. Tits, Groupes réductifs, Publ. Math. IHÉS 27 (1965)](https://doi.org/10.1007/BF02684375)
- [A. Borel, Linear Algebraic Groups, 2nd edition, Graduate Texts in Mathematics 126, Springer (1991)](https://doi.org/10.1007/978-1-4612-0941-6)

### The block diagonal part splits a block triangular group as a semidirect product

**Remember:** A Levi subgroup of a parabolic subgroup P is a closed subgroup L splitting every element of P uniquely as ℓu with ℓ ∈ L and u in P's unipotent radical U.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 20G15 (Linear algebraic groups over arbitrary fields), 20G05. arXiv math.GR, math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let P be a parabolic subgroup and U its unipotent radical, the largest connected normal subgroup whose elements have all eigenvalues equal to 1. A Levi subgroup of P is a closed subgroup L such that every element of P is a product ℓu in exactly one way, with ℓ in L and u in U. For block upper triangular matrices, the block diagonal part is a Levi subgroup. For blocks of sizes 2 and 1, its matrices consist of an invertible 2 × 2 block and a nonzero scalar. A Levi subgroup is not unique: its conjugates by elements of U are Levi subgroups too.

**Problem.** Over any field, the group P of invertible block upper triangular matrices is the semidirect product of its block diagonal subgroup L and its subgroup U with identity diagonal blocks. So P/U is isomorphic to L, a product of smaller general linear groups.

**How the definition helps.** The definition asks for a unique factorization, and for matrices it is one line (our own). Let ℓ be the block diagonal part of p. Then ℓ<sup>−1</sup>p has identity diagonal blocks, so p = ℓu with u in U, and ℓ is determined by p (our own). The map that sends p to its diagonal blocks is a group homomorphism with kernel U, so U is normal (our own). U is the unipotent radical, because the quotient L has no nontrivial connected normal unipotent subgroup (our own). For parabolic subgroups of every reductive group, a Levi subgroup exists in every characteristic, and this splitting is what parabolic induction uses.

**Wikipedia:** [Levi decomposition](https://en.wikipedia.org/wiki/Levi_decomposition). It says: “Levi decomposition of parabolic subgroups of a reductive group is needed to construct a large family of the so-called parabolically induced representations”

**Sources:**

- [A. Borel and J. Tits, Groupes réductifs, Publ. Math. IHÉS 27 (1965)](https://doi.org/10.1007/BF02684375)

### Tori as diagonal groups make all maximal tori of GL<sub>n</sub> conjugate

**Remember:** A torus becomes a product of nonzero-scalar groups over the algebraic closure, and a maximal torus of G is one contained in no larger torus in G.

*Makes the theorem clean to state or prove.* MSC 20G15 (Linear algebraic groups over arbitrary fields), 20G20. arXiv math.GR, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A torus is an algebraic group that becomes isomorphic to a product of copies of the group of nonzero scalars after the field is extended to its algebraic closure. A maximal torus of a linear algebraic group G is a torus in G that no larger torus in G contains. For GL<sub>n</sub> the model is the group of invertible diagonal matrices in one basis, where each coordinate direction scales independently. Over ℝ there are other maximal tori, such as the nonzero complex numbers acting on ℂ = ℝ<sup>2</sup> inside GL<sub>2</sub>(ℝ).

**Problem.** Over an algebraically closed field, any two maximal tori of a linear algebraic group are conjugate. In GL<sub>n</sub>, every maximal torus is the group of all diagonal matrices in some basis, so every maximal torus has dimension n.

**How the definition helps.** The definition turns the theorem for GL<sub>n</sub> into a statement about eigenvectors (our own). A torus in GL<sub>n</sub> is a commuting family of diagonalizable matrices, so it has a common basis of eigenvectors. In that basis the torus lies inside the diagonal group, and a maximal one must equal it. A change of basis is a conjugation, so all maximal tori are conjugate. The work for GL<sub>n</sub> is the fact that the elements of a torus are diagonalizable (our own). For a general group the proof needs the Borel fixed point theorem (our own).

**Wikipedia:** [Linear algebraic group](https://en.wikipedia.org/wiki/Linear_algebraic_group). It says: “any two maximal tori in a group G over an algebraically closed field k are conjugate by some element of G(k).”

**Sources:**

- [A. Borel, Linear Algebraic Groups, 2nd edition, Graduate Texts in Mathematics 126, Springer (1991)](https://doi.org/10.1007/978-1-4612-0941-6)

### Tori over a field are the same as lattices with a Galois action, and the norm-one torus of a quadratic extension is ℤ with the action by −1

**Remember:** A torus over K is a group scheme becoming 𝔾<sub>m</sub><sup>r</sup> over K<sup>s</sup>, and its character group X(T) of K<sup>s-homomorphisms</sup> T → 𝔾<sub>m</sub> is ℤ<sup>r</sup> with a Gal(K<sup>s</sup>/K)-action.

*True by definition.* MSC 20G15 (Linear algebraic groups over arbitrary fields), 14L15. arXiv math.AG, math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let K be a field with separable closure Kˢ and G<sub>K</sub> = Gal(Kˢ/K). A torus over K is a group scheme T over K that becomes isomorphic to a product 𝔾ₘʳ of multiplicative groups over Kˢ. It is split if T ≅ 𝔾ₘʳ over K. The character group X(T) is the group of homomorphisms T → 𝔾ₘ over Kˢ. It is isomorphic to ℤʳ, and G<sub>K</sub> acts on it through a finite quotient.

**Problem.** T ↦ X(T) is an anti-equivalence from the tori over K to the finitely generated free abelian groups with a continuous action of G<sub>K</sub>. T is split exactly when the action is trivial. Let L be a separable quadratic extension of K with automorphism σ ≠ 1. The points of the norm-one torus over a K-algebra A are the z in (A ⊗<sub>K</sub> L)<sup>×</sup> with z·σ(z) = 1. Its character group is ℤ, and σ acts by −1. For L = K(√d), in characteristic not 2, it is the curve x² − dy² = 1. Since ℤ has only the automorphisms ±1, every torus of dimension 1 is 𝔾ₘ or such a norm-one torus.

**How the definition helps.** The definition says that T is a form of 𝔾ₘʳ: it becomes 𝔾ₘʳ over Kˢ. Galois descent classifies such forms by the action of G<sub>K</sub> on the characters, which for 𝔾ₘʳ are the monomials and form ℤʳ (our own summary). The work is in Galois descent, and in the theorem that a group that becomes 𝔾ₘʳ over an algebraic closure already does so over Kˢ, so that the two definitions in use agree. For the norm-one torus, L ⊗<sub>K</sub> L ≅ L × L, so a point over L is a pair (a, b) with ab = 1. The character (a, b) ↦ a generates X(T), and σ exchanges a and b = a⁻¹, so σ acts by −1 (our own check).

**Wikipedia:** [Algebraic torus](https://en.wikipedia.org/wiki/Algebraic_torus). It says: “The functor of taking weights is an antiequivalence between the category of tori over K with algebraic homomorphisms and the category of finitely generated torsion free abelian groups with an action of the absolute Galois group of K. … Any F-torus of rank one is either split or isomorphic to the kernel of the norm of a quadratic extension.”

**Sources:**

- [A. Borel, Linear Algebraic Groups, second edition, Graduate Texts in Mathematics 126, Springer, 1991](https://doi.org/10.1007/978-1-4612-0941-6)
- [W. C. Waterhouse, Introduction to Affine Group Schemes, Graduate Texts in Mathematics 66, Springer, 1979](https://doi.org/10.1007/978-1-4612-6217-6)

### Defining the Deligne torus by its points shows that its real characters are the powers of the norm

**Remember:** The Deligne torus S is the Weil restriction of G<sub>m</sub> from ℂ to ℝ, defined on any commutative ℝ-algebra A by S(A) = (A ⊗\_ℝ ℂ)<sup>×</sup>.

*True by definition.* MSC 20G20 (Linear algebraic groups over the reals, the complexes, the quaternions), 14C30. arXiv math.AG, math.GR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An algebraic group over ℝ is a group that polynomial equations with real coefficients define, so it has a group of points G(A) for every commutative ℝ-algebra A. The multiplicative group G<sub>m</sub> has G<sub>m</sub>(A) = A<sup>×</sup>, the invertible elements of A. The Deligne torus S is the Weil restriction of G<sub>m</sub> from ℂ to ℝ: by definition S(A) = (A ⊗<sub>ℝ</sub> ℂ)<sup>×</sup>. So S(ℝ) = ℂ<sup>×</sup>. In coordinates, S is the group of matrices with rows (a, −b), (b, a) and a² + b² invertible.

**Problem.** The group S(ℂ) is ℂ<sup>×</sup> × ℂ<sup>×</sup>, and the real points z in ℂ<sup>×</sup> are the pairs (z, z̄). A character of S is a homomorphism of algebraic groups from S to G<sub>m</sub>. The characters of S over ℂ are the maps that send z to z<sup>p</sup> z̄<sup>q</sup> for integers p and q. Such a character has real coefficients exactly when p = q. So the characters of S over ℝ are the powers of the norm z z̄.

**How the definition helps.** The definition gives S(ℂ) = (ℂ ⊗<sub>ℝ</sub> ℂ)<sup>×</sup>. The map that sends a ⊗ b to (ab, āb) is an isomorphism of rings from ℂ ⊗<sub>ℝ</sub> ℂ to ℂ × ℂ, and it sends z ⊗ 1 to (z, z̄) (our own step). The characters of a product of two copies of G<sub>m</sub> are the maps that send (z₁, z₂) to z₁<sup>p</sup> z₂<sup>q</sup>. Complex conjugation of the coefficients swaps the two factors, so it sends the pair (p, q) to (q, p), and a character with real coefficients must have p = q (our own). As a Lie group, ℂ<sup>×</sup> has many more homomorphisms to ℂ<sup>×</sup>, such as the map that sends z to a non-integer power of \|z\|. No polynomial gives these (our own). The work is to show that the rule that sends A to (A ⊗<sub>ℝ</sub> ℂ)<sup>×</sup> is an algebraic group, and the matrix form does this.

**Wikipedia:** [Shimura variety](https://en.wikipedia.org/wiki/Shimura_variety). It says: “It is a real algebraic group, whose group of ℝ-points, S(ℝ), is ℂ\* and group of ℂ-points is ℂ\*×ℂ\*.”

**Sources:**

- [P. Deligne, Théorie de Hodge II, Publ. Math. IHÉS 40 (1971)](https://doi.org/10.1007/BF02684692)

### A torus over a nonarchimedean local field has a compact group of points exactly when it is anisotropic

**Remember:** For a K-torus T, T is split if Gal(K<sup>s</sup>/K) fixes all K<sup>s-characters</sup> T → 𝔾<sub>m</sub>, and anisotropic if it fixes only the trivial one.

*True by definition. Confidence: medium.* MSC 20G25 (Linear algebraic groups over local fields and their integers), 20G15, 14L15. arXiv math.NT, math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let K be a field with separable closure Kˢ. A torus T over K is a group scheme that becomes a product 𝔾ₘʳ of multiplicative groups over Kˢ. Its character group X(T), the group of homomorphisms T → 𝔾ₘ over Kˢ, is a copy of ℤʳ with an action of Gal(Kˢ/K). The characters defined over K are the fixed ones. T is split if every character is defined over K, and anisotropic if only the trivial character is.

**Problem.** Let K be a nonarchimedean local field: complete for a discrete valuation, with finite residue field, such as ℚₚ or 𝔽ₚ((t)). Let T be a torus over K. Then T(K), with the topology of K, is compact exactly when T is anisotropic. For example 𝔾ₘ(K) = K<sup>×</sup> is not compact. The elements of norm 1 in a separable quadratic extension L are the points of an anisotropic torus; they are units of the ring of integers of L and form a compact group.

**How the definition helps.** The characters turn the question into one about valuations (our own proof; the quote covers only characteristic 0). Let T split over a finite Galois extension L with group Γ and valuation w. A point x of T(K) is a homomorphism X(T) → L<sup>×</sup> that commutes with Γ. So w ∘ x is a Γ-fixed homomorphism X(T) → ℤ. If no nonzero character is fixed, no nonzero homomorphism X(T) → ℤ is fixed either (use a Γ-invariant inner product on X(T) ⊗ ℚ). So x takes values in the units of the ring of integers of L, which form a compact group because the residue field is finite, and T(K) is closed in a compact group. Conversely, a fixed character χ ≠ 0 comes with a cocharacter λ : 𝔾ₘ → T over K such that χ ∘ λ is t ↦ tᵐ with m ≠ 0. So χ(T(K)) holds all m-th powers in K<sup>×</sup>, an unbounded set. The work is in the anti-equivalence of tori with Galois lattices.

**Wikipedia:** [Reductive group](https://en.wikipedia.org/wiki/Reductive_group), [Algebraic torus](https://en.wikipedia.org/wiki/Algebraic_torus). It says: “For a connected linear algebraic group G over a local field k of characteristic zero (such as the real numbers), the group G(k) is compact in the classical topology (based on the topology of k) if and only if G is reductive and anisotropic. … A torus is said to be anisotropic if its F-rank is zero.”

**Sources:**

- [A. Borel, Linear Algebraic Groups, second edition, Graduate Texts in Mathematics 126, Springer, 1991](https://doi.org/10.1007/978-1-4612-0941-6)
- [V. Platonov, A. Rapinchuk and I. Rapinchuk, Algebraic Groups and Number Theory, second edition, Cambridge University Press, 2023](https://doi.org/10.1017/9781139017756)

### Lattices turn the Cartan decomposition of GLₙ into elementary divisors

**Remember:** A k-point of the affine Grassmannian of GL<sub>n</sub> is a lattice, a free k\[\[t\]\]-submodule of rank n in k((t))<sup>n</sup>, whose GL<sub>n</sub>(k\[\[t\]\])-orbits record relative position with k\[\[t\]\]<sup>n</sup>.

*True by definition.* MSC 20G25 (Linear algebraic groups over local fields and their integers), 14M15, 13F10. arXiv math.RT, math.AG. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Let 𝒪 = k\[\[t\]\] and 𝒦 = k((t)). A k-point of the affine Grassmannian of GLₙ is a lattice: a free 𝒪-submodule of rank n in 𝒦ⁿ. The group GLₙ(𝒪) acts on lattices, and its orbits are the relative positions of a lattice and the standard lattice 𝒪ⁿ.

**Problem.** The double cosets of GLₙ(𝒪) on both sides of GLₙ(𝒦) correspond one to one with integer sequences λ₁ ≥ … ≥ λₙ, the dominant coweights of GLₙ. Each double coset contains exactly one diagonal matrix diag(t<sup>λ₁</sup>, …, t<sup>λₙ</sup>) with this ordering.

**How the definition helps.** 𝒪 is a principal ideal domain, so the elementary divisor theorem applies to lattices in 𝒦ⁿ (our own). It gives a basis e₁, …, eₙ of 𝒪ⁿ such that t<sup>λ₁e₁</sup>, …, t<sup>λₙeₙ</sup> is a basis of the lattice. Once points are lattices, this is the double-coset statement (our own). The work is only the elementary divisor theorem; other reductive groups need the Cartan decomposition of Bruhat and Tits (our own).

**Wikipedia:** [Affine Grassmannian](https://en.wikipedia.org/wiki/Affine_Grassmannian). It says: “By choosing a trivialization of E over all of Spec 𝒪, the set of k-points of Gr<sub>G</sub> is identified with the coset space G(𝒦) / G(𝒪).”

**Sources:** none listed.

### Strong approximation for SL₂ collapses its adelic double quotient at every level to one classical quotient Γ\\ℍ

**Remember:** An algebraic group G over ℚ has strong approximation when G(ℚ) is dense in G(A<sub>f</sub>), where A<sub>f</sub> is the ring of sequences of p-adic numbers integral at all but finitely many primes.

*True by definition.* MSC 20G30 (Linear algebraic groups over global fields and their integers), 11F06, 14G35. arXiv math.NT, math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The ring A<sub>f</sub> of finite adeles of ℚ is the set of sequences (x<sub>p</sub>), with one p-adic number x<sub>p</sub> for each prime p, such that x<sub>p</sub> is a p-adic integer for all but finitely many p. The subring Ẑ is the set of sequences with every x<sub>p</sub> a p-adic integer. An algebraic group G over ℚ has strong approximation if G(ℚ) is dense in G(A<sub>f</sub>). Kneser and Platonov proved that this holds when G is semisimple and simply connected and has no simple factor over ℚ whose group of real points is compact. The group SL₂ is the basic example. The group GL₂ does not have strong approximation, because the determinant would make ℚ<sup>×</sup> dense in the units of A<sub>f</sub>, and it is not.

**Problem.** Let ℍ be the upper half-plane, on which SL₂(ℚ) acts by τ ↦ (aτ + b)/(cτ + d). For every compact open subgroup K of SL₂(A<sub>f</sub>), the map τ ↦ \[τ, 1\] is a bijection from Γ\\ℍ onto SL₂(ℚ)\\(ℍ × SL₂(A<sub>f</sub>)/K), where Γ = SL₂(ℚ) ∩ K. For K = SL₂(Ẑ) this gives SL₂(ℤ)\\ℍ. For K the kernel of SL₂(Ẑ) → SL₂(ℤ/N) it gives Γ(N)\\ℍ, where Γ(N) is the group of matrices in SL₂(ℤ) congruent to the identity modulo N. So for SL₂ the adelic quotient is always connected.

**How the definition helps.** Density does all the work in one line. For g in SL₂(A<sub>f</sub>), the coset gK is open, so it contains some q in SL₂(ℚ). Then g lies in qK, and SL₂(A<sub>f</sub>) = SL₂(ℚ)K (our own). So every point \[τ, g\] equals \[q⁻¹τ, 1\]. Two points \[τ, 1\] and \[τ′, 1\] are equal exactly when τ′ = qτ for some q in SL₂(ℚ) ∩ K (our own). A rational matrix whose entries are p-adic integers for every p has integer entries, so SL₂(ℚ) ∩ SL₂(Ẑ) = SL₂(ℤ) (our own). The work is the density. For SL₂ it follows from the density of ℚ in A<sub>f</sub>. The closure of SL₂(ℚ) contains the matrices with rows (1, x), (0, 1) and (1, 0), (x, 1) for every x in A<sub>f</sub>. Over each field ℚₚ these matrices generate SL₂(ℚₚ), and the elements of SL₂(A<sub>f</sub>) that are 1 outside a finite set of primes are dense (our own). For other groups it is the theorem of Kneser and Platonov.

**Wikipedia:** [Approximation in algebraic groups](https://en.wikipedia.org/wiki/Approximation_in_algebraic_groups). It says: “The question asked in strong approximation is whether the embedding of G(k) in G(A<sup>S</sup>) has dense image”

**Sources:**

- [M. Kneser, Strong approximation, in Algebraic Groups and Discontinuous Subgroups, Proc. Sympos. Pure Math. 9, Amer. Math. Soc., 1966](https://doi.org/10.1090/pspum/009/0213361)

### Building Tamagawa measure from one global form makes it independent of scaling

**Remember:** On the adeles of a semisimple group G over a global field k, the Tamagawa measure is a k-constant times the product of local Haar measures \|ω\|<sub>v</sub> from a nonzero invariant top k-form ω.

*True by definition.* MSC 20G35 (Linear algebraic groups over adèles and other rings and schemes), 11R56. arXiv math.NT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let G be a semisimple group over a global field k, and let ω be a nonzero invariant top-degree form on G defined over k. The Tamagawa measure on the adelic points of G is the product, over all places v, of the local Haar measures \|ω\|ᵥ. It also includes a standard constant factor that depends only on k.

**Problem.** Replacing ω by cω, for a nonzero c in k, does not change the Tamagawa measure.

**How the definition helps.** Replacing ω by cω multiplies the local measure at v by \|c\|ᵥ, so the product measure changes by ∏ᵥ \|c\|ᵥ (our own). The product formula for normalized absolute values says this product is 1 for nonzero c in k.

**Wikipedia:** [Tamagawa number](https://en.wikipedia.org/wiki/Tamagawa_number). It says: “using the product formula for valuations.”

**Sources:**

- [André Weil, Adeles and Algebraic Groups (1982)](https://doi.org/10.1007/978-1-4684-9156-2)

### Congruence subgroups are kernels, so Minkowski's lemma gives linear groups torsion-free subgroups of finite index

**Remember:** A congruence subgroup of a subgroup of GL<sub>m</sub>(A), for a finitely generated domain A, is the kernel of reduction mod an ideal with finite quotient, like Γ(n) in SL<sub>m</sub>(ℤ).

*True by definition.* MSC 20H05 (Unimodular groups, congruence subgroups (group-theoretic aspects)), 20G30, 20E26. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The principal congruence subgroup Γ(n) of SL<sub>m</sub>(ℤ) is the kernel of reduction modulo n, the map SL<sub>m</sub>(ℤ) → SL<sub>m</sub>(ℤ/nℤ). More generally, in a subgroup of GL<sub>m</sub>(A), for a finitely generated integral domain A, a congruence subgroup is the kernel of reduction modulo an ideal of A with finite quotient ring.

**Problem.** Every finitely generated subgroup of GL<sub>m</sub>(K), for a field K of characteristic 0, has a torsion-free normal subgroup of finite index (Selberg's lemma). In SL<sub>m</sub>(ℤ), the congruence subgroup Γ(n) is such a subgroup for every n ≥ 3.

**How the definition helps.** A congruence subgroup is the kernel of a map to a finite group, so it is normal of finite index by definition, and only torsion-freeness is left to prove. For SL<sub>m</sub>(ℤ) this is Minkowski's lemma: a matrix of finite order that is congruent to the identity modulo n ≥ 3 is the identity. For a general finitely generated group, the entries lie in a finitely generated domain A, and the work goes into showing that the kernel of reduction modulo a maximal ideal of A has only torsion of order a power of the residue characteristic p. The intersection of two such kernels for different primes p is then torsion-free (our own summary).

**Wikipedia:** [Linear group](https://en.wikipedia.org/wiki/Linear_group), [Congruence subgroup](https://en.wikipedia.org/wiki/Congruence_subgroup). It says: “Selberg's lemma: any finitely generated linear group contains a torsion-free subgroup of finite index.”

**Sources:**

- [M. S. Raghunathan, Discrete Subgroups of Lie Groups (1972)](https://doi.org/10.1007/978-3-642-86426-1)

### Requiring an invariant disk makes a discrete Möbius group act discontinuously, which the Picard group fails

**Remember:** A Fuchsian group is a discrete subgroup of Möbius maps PSL(2, ℂ) that preserves some open round disk Δ in the Riemann sphere.

*Rules out counterexamples.* MSC 20H10 (Fuchsian groups and their generalizations (group-theoretic aspects)), 30F35, 30F40. arXiv math.CV, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Fuchsian group is a discrete group Γ of Möbius maps, that is, a discrete subgroup of PSL(2, ℂ), that maps some open round disk Δ in the Riemann sphere onto itself. The unit disk and the upper half-plane are the usual choices.

**Problem.** For a group of Möbius maps that preserves an open round disk Δ, being discrete is equivalent to acting properly discontinuously on Δ: each compact subset of Δ meets only finitely many of its translates. Without an invariant disk this fails: the Picard group PSL(2, ℤ\[i\]) is discrete, but it acts properly discontinuously on no nonempty open subset of the sphere.

**How the definition helps.** The invariant disk Δ carries the hyperbolic metric, and Γ acts on it by isometries. For a group of isometries of a metric space whose closed balls are compact, discreteness is the same as proper discontinuity (our own), and this general theorem is where the work went. The Riemann sphere has no metric that all Möbius maps preserve, and the Picard group shows the gap: it has finite covolume in PSL(2, ℂ), so its limit set, where orbits accumulate, is the whole sphere, and no open subset is left for a properly discontinuous action (our own).

**Wikipedia:** [Fuchsian group](https://en.wikipedia.org/wiki/Fuchsian_group). It says: “the so-called Picard group PSL(2, Z\[i\]) is discrete but does not preserve any disk in the Riemann sphere.”

**Sources:**

- [Alan F. Beardon, The Geometry of Discrete Groups (1983)](https://doi.org/10.1007/978-1-4612-1146-4)

### Requiring isometries in Bieberbach's theorem excludes the Heisenberg group

**Remember:** A crystallographic group, or space group, of ℝ<sup>n</sup> is a discrete group of Euclidean isometries of ℝ<sup>n</sup> with compact quotient.

*Rules out counterexamples.* MSC 20H15 (Other geometric groups, including crystallographic groups), 20F65. arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A crystallographic group of ℝ<sup>n</sup>, also called a space group, is a discrete group of isometries of Euclidean space ℝ<sup>n</sup> with compact quotient. The definition asks for isometries, not for general affine maps.

**Problem.** In every crystallographic group of ℝ<sup>n</sup>, the translations form a normal subgroup of finite index that is free abelian of rank n. This is Bieberbach's first theorem.

**How the definition helps.** Isometries have their linear parts in the compact group O(n), and Bieberbach's proof needs this: it uses commutators to show that elements whose linear part is close enough to the identity are translations, and compactness then gives finite index (our own). For affine maps the theorem fails: the integer Heisenberg group acts on the real Heisenberg group, identified with ℝ<sup>3</sup>, by affine maps, discretely and with compact quotient, but it has no subgroup isomorphic to ℤ<sup>3</sup>. The work went into the commutator estimates of Bieberbach's proof.

**Wikipedia:** [Space group](https://en.wikipedia.org/wiki/Space_group). It says: “It is essential in Bieberbach's theorems to assume that the group acts as isometries; the theorems do not generalize to discrete cocompact groups of affine transformations of Euclidean space.”

**Sources:**

- [L. Bieberbach, Über die Bewegungsgruppen der Euklidischen Räume, Mathematische Annalen 70 (1911), 297–336](https://doi.org/10.1007/BF01564500)

### Finitely generated linear groups are residually finite

**Remember:** A finitely generated linear group is a group of fixed-size invertible matrices over a field that is generated by finitely many matrices.

*Rules out counterexamples.* MSC 20H20 (Other matrix groups over fields), 20E26. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finitely generated linear group is a group of invertible matrices of one fixed size over a field, generated by finitely many matrices.

**Problem.** Every finitely generated complex linear group is residually finite. Thus each nonidentity element survives in some finite quotient.

**How the definition helps.** All entries of the matrices in the group lie in one finitely generated ring, generated by the entries of the generators and their inverses (our own). Malcev's theorem maps this ring onto a finite field so that a chosen nonidentity matrix stays nonidentity, and reduction gives the finite quotient (our own). Finite generation is needed: the unitriangular 2 × 2 matrices with rational upper entry form a copy of ℚ (our own). Every rational is n times another, so every map from ℚ to a group of order n is trivial (our own).

**Paper or page:** [Residual finiteness and discrete subgroups of Lie groups](https://arxiv.org/abs/2407.07680v2). It says: “Let $\\Gamma$ be a finitely generated subgroup of $\\operatorname{GL}<sub>N</sub>(\\mathbb{C})$ for some $N \\ge 1$. Then $\\Gamma$ is residually finite.”

**Sources:** none listed.

### Cellular chains of the universal cover make every group of type F<sub>n</sub> of type FP<sub>n</sub>

**Remember:** G has type F<sub>n</sub> if a CW classifying space K(G,1) has finitely many cells of dimension ≤ n, and type FP<sub>n</sub> if ℤ has a projective ℤG-resolution finitely generated in degrees 0 to n.

*True by definition.* MSC 20J05 (Homological methods in group theory), 57M07, 55P20. arXiv math.GR, math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A group G is of type F<sub>n</sub> if some classifying space K(G,1), a connected CW complex with fundamental group G and contractible universal cover, has finitely many cells of dimension at most n. It is of type FP<sub>n</sub> if the trivial ℤG-module ℤ has a projective resolution whose terms in degrees 0 to n are finitely generated.

**Problem.** Every group of type F<sub>n</sub> is of type FP<sub>n</sub>. In particular every finitely presented group is of type FP<sub>2</sub>.

**How the definition helps.** The cellular chain complex of the universal cover of a K(G,1) is a resolution of ℤ by free ℤG-modules with one basis element for each cell of the K(G,1): it is exact because the universal cover is contractible, and free because G permutes the cells of the cover freely (our own). So finitely many cells up to dimension n give finitely generated free modules up to degree n. The work goes into showing that a finitely presented group is of type F<sub>2</sub>: attach cells of dimension 3 and higher to the 2-complex of a finite presentation until its universal cover is contractible (our own). The converse fails, because Bestvina and Brady found groups of type FP<sub>2</sub> that are not finitely presented.

**Wikipedia:** [Finiteness properties of groups](https://en.wikipedia.org/wiki/Finiteness_properties_of_groups). It says: “Either of the conditions F<sub>n</sub> or FH<sub>n</sub> imply FP<sub>n</sub> and FL<sub>n</sub> (over any commutative ring).”

**Sources:**

- [Kenneth S. Brown, Cohomology of Groups, Graduate Texts in Mathematics 87, Springer, 1982](https://doi.org/10.1007/978-1-4684-9327-6)

### Cohomological dimension at most one means every abelian-kernel extension splits

**Remember:** A group G has integral cohomological dimension at most n if H<sup>k</sup>(G, M) = 0 for every G-module M and every k &gt; n.

*Makes the theorem clean to state or prove.* MSC 20J05 (Homological methods in group theory), 20E05, 20J06. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A group G has integral cohomological dimension at most n if Hᵏ(G, M) = 0 for every G-module M and every k &gt; n.

**Problem.** A group G has cohomological dimension at most 1 exactly when every extension of G with abelian kernel splits. By the Stallings–Swan theorem, these groups are exactly the free groups.

**How the definition helps.** Extensions of G with abelian kernel M and a given action are classified by H²(G, M), with split ones at 0. So all of them split exactly when H² vanishes for every module, and dimension shifting gives vanishing in higher degrees (our own). The Stallings–Swan theorem identifies these groups with the free groups.

**Wikipedia:** [Cohomological dimension](https://en.wikipedia.org/wiki/Cohomological_dimension). It says: “The Stallings-Swan theorem for a group G says that G is free if and only if every extension by G with abelian kernel is split.”

**Sources:**

- [Richard G. Swan, Groups of cohomological dimension one, Journal of Algebra 12 (1969) 585–610](https://doi.org/10.1016/0021-8693(69)90030-1)
- [John R. Stallings, On torsion-free groups with infinitely many ends, Annals of Mathematics 88 (1968) 312–334](https://doi.org/10.2307/1970577)

### Defining a group's Euler characteristic by a finite free resolution makes it multiply by the index

**Remember:** A group of type FL has a finite resolution of ℤ by finitely generated free ℤG-modules of ranks r<sub>i</sub>, with χ(G) = Σ (−1)<sup>i</sup> r<sub>i</sub>.

*True by definition. Confidence: medium.* MSC 20J05 (Homological methods in group theory), 20J06, 57M10. arXiv math.GR, math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A group G is of type FL if the trivial ℤG-module ℤ has a finite resolution by finitely generated free modules F<sub>i</sub> ≅ (ℤG)<sup>r<sub>i</sub></sup>. Its Euler characteristic is the alternating sum of the ranks, χ(G) = Σ (−1)<sup>i</sup> r<sub>i</sub>.

**Problem.** If G is of type FL and H is a subgroup of finite index k, then H is of type FL and χ(H) = k · χ(G). So a group of type FL with χ(G) ≠ 0 is not isomorphic to any of its proper subgroups of finite index.

**How the definition helps.** As a ℤH-module, ℤG is free of rank k, so the same resolution is a finite free resolution over ℤH with ranks k · r<sub>i</sub> (our own). The work goes into showing that χ(G) does not depend on the resolution: tensoring with ℚ over ℤG shows that it is the alternating sum of the dimensions of the groups H<sub>i</sub>(G; ℚ) (our own). For a group with a finite K(G,1), this is the covering-space rule χ(M̃) = k · χ(M) seen through the cellular chains.

**Wikipedia:** [Finiteness properties of groups](https://en.wikipedia.org/wiki/Finiteness_properties_of_groups), [Euler characteristic](https://en.wikipedia.org/wiki/Euler_characteristic). It says: “The same statement with projective modules replaced by free modules defines the classes FL<sub>n</sub> for n ≥ 1, FL<sub>∞</sub> and FL.”

**Sources:**

- [Kenneth S. Brown, Cohomology of Groups, Graduate Texts in Mathematics 87, Springer, 1982](https://doi.org/10.1007/978-1-4684-9327-6)

### Defining cohomological dimension by resolution length bounds it on direct products

**Remember:** The cohomological dimension cd(G) is the least length of a projective ℤG-resolution of ℤ, or ∞ if none is finite.

*True by definition.* MSC 20J05 (Homological methods in group theory), 20J06. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The cohomological dimension cd(G) of a group G is the least length of a projective resolution of the trivial ℤG-module ℤ, or infinity if there is no finite one. Equivalently, it is the largest degree in which some cohomology group H<sup>k</sup>(G; M) is nonzero.

**Problem.** For any two groups G and H, cd(G × H) ≤ cd(G) + cd(H). For example the product of two free groups of rank 2 has cohomological dimension 2, and ℤ<sup>n</sup> has cohomological dimension n.

**How the definition helps.** If P is a projective resolution of length m over ℤG and Q one of length n over ℤH, then the tensor product P ⊗ Q over ℤ is a projective resolution of ℤ over ℤ\[G × H\] = ℤG ⊗ ℤH of length m + n (our own). Exactness is the Künneth theorem, since all the terms are free abelian groups (our own). The work goes into the equivalence with the definition by vanishing cohomology, which is the definition used for lower bounds; for ℤ<sup>n</sup> the lower bound comes from the n-torus, a closed aspherical n-manifold.

**Wikipedia:** [Cohomological dimension](https://en.wikipedia.org/wiki/Cohomological_dimension). It says: “The group G has cohomological dimension less than or equal to n, denoted cd<sub>R</sub>(G) ≤ n, if the trivial RG-module R has a projective resolution of length n”

**Sources:**

- [Kenneth S. Brown, Cohomology of Groups, Graduate Texts in Mathematics 87, Springer, 1982](https://doi.org/10.1007/978-1-4684-9327-6)

### Defining H₂ as a derived functor makes Hopf's quotient independent of presentation

**Remember:** Second homology H₂(G, ℤ) is Tor₂ of ℤ with ℤ over ℤ\[G\], independent of any presentation G ≅ F/R with F free and R normal.

*True by definition.* MSC 20J05 (Homological methods in group theory), 20F05, 20J06. arXiv math.GR. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The second homology H₂(G, ℤ) is Tor₂ of ℤ with ℤ over the group ring ℤ\[G\]. Any two projective resolutions of ℤ give the same answer, so it depends only on G. A presentation of G is a free group F with a normal subgroup R such that G ≅ F/R.

**Problem.** For every presentation G ≅ F/R, H₂(G, ℤ) ≅ (R ∩ \[F, F\])/\[F, R\]. So this quotient is the same for all presentations of G.

**How the definition helps.** Hopf's formula equates the presentation quotient with this invariant of G, so the quotient cannot depend on the presentation (our own). The five-term homology sequence for 1 → R → F → G → 1 embeds H₂(G, ℤ) into R/\[F, R\], because H₂(F, ℤ) = 0. Its image is the kernel of R/\[F, R\] → F/\[F, F\], namely (R ∩ \[F, F\])/\[F, R\] (our own).

**Wikipedia:** [Schur multiplier](https://en.wikipedia.org/wiki/Schur_multiplier), [Group cohomology](https://en.wikipedia.org/wiki/Group_cohomology). It says: “H₂(G, ℤ) ≅ (R ∩ \[F, F\])/\[F, R\] where G ≅ F/R and F is a free group.”

**Sources:**

- [Heinz Hopf, Fundamentalgruppe und zweite Bettische Gruppe, Commentarii Mathematici Helvetici 14 (1942) 257–309](https://doi.org/10.1007/BF02565622)
- [Kenneth S. Brown, Cohomology of Groups, Graduate Texts in Mathematics 87, Springer (1982)](https://doi.org/10.1007/978-1-4684-9327-6)

### Excluding proper-power relators gives one-relator groups cohomological dimension at most two

**Remember:** A relator r is a proper power if r = sᵐ for m ≥ 2, and G's integral cohomological dimension is the top n with Hⁿ(G, M) ≠ 0 for some M, or ∞.

*Rules out counterexamples.* MSC 20J05 (Homological methods in group theory), 20F05. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A relator r is a proper power if r = sᵐ in the free group for some element s and some integer m ≥ 2. The integral cohomological dimension of a group G is the largest n with Hⁿ(G, M) ≠ 0 for some G-module M, or infinity.

**Problem.** If r is not a proper power, the group ⟨x₁,…,xₙ \| r⟩ is torsion-free and has integral cohomological dimension at most two. For m ≥ 2, the group ⟨x \| xᵐ⟩ is cyclic of order m and has infinite integral cohomological dimension.

**How the definition helps.** When r is not a proper power, Lyndon's identity theorem makes the presentation complex aspherical, and its universal cover gives a free resolution of length two (our own). Finite integral cohomological dimension excludes nontrivial finite cyclic subgroups, which have cohomology in arbitrarily high degrees (our own). The relator xᵐ with m ≥ 2 shows this torsion for proper powers.

**Wikipedia:** [One-relator group](https://en.wikipedia.org/wiki/One-relator_group). It says: “If r ∈ F(x₁,…,xₙ) is not a proper power then a one-relator group G has cohomological dimension ≤ 2.”

**Sources:**

- [Roger C. Lyndon, Cohomology theory of groups with a single defining relation, Annals of Mathematics 52 (1950) 650–665](https://doi.org/10.2307/1969440)

### Finitely generated resolutions make the low homology of a group of type FP<sub>n</sub> finitely generated

**Remember:** A group G is of type FP<sub>n</sub> when the trivial ℤG-module ℤ has a projective resolution with P<sub>0</sub>, …, P<sub>n</sub> finitely generated.

*True by definition.* MSC 20J05 (Homological methods in group theory), 20J06. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A group G is of type FP<sub>n</sub> if the trivial ℤG-module ℤ has a projective resolution P whose terms P<sub>0</sub>, …, P<sub>n</sub> are finitely generated ℤG-modules.

**Problem.** If G is of type FP<sub>n</sub>, then the homology groups H<sub>i</sub>(G; ℤ) and the cohomology groups H<sup>i</sup>(G; ℤ) are finitely generated abelian groups for 0 ≤ i ≤ n. So a group with H<sub>3</sub>(G; ℤ) not finitely generated is not of type FP<sub>3</sub>.

**How the definition helps.** Compute with the resolution P: for i ≤ n the groups P<sub>i</sub> ⊗ ℤ and Hom(P<sub>i</sub>, ℤ) over ℤG are finitely generated abelian groups, and the homology and cohomology in degree i are quotients of subgroups of them (our own). No condition on P<sub>n+1</sub> is needed. The work goes into showing that a given group has such a resolution, or into computing its homology to show that it has none. Stallings's group, the kernel of the map F<sub>2</sub> × F<sub>2</sub> × F<sub>2</sub> → ℤ that sends each free generator to 1, is finitely presented but has H<sub>3</sub> not finitely generated, so it is not of type FP<sub>3</sub> (our own).

**Wikipedia:** [Finiteness properties of groups](https://en.wikipedia.org/wiki/Finiteness_properties_of_groups). It says: “If a group is of type FP<sub>n</sub> then its cohomology groups H<sup>i</sup>(Γ) are finitely generated for 0 ≤ i ≤ n.”

**Sources:**

- [Kenneth S. Brown, Cohomology of Groups, Graduate Texts in Mathematics 87, Springer, 1982](https://doi.org/10.1007/978-1-4684-9327-6)
- [J. Stallings, A finitely presented group whose 3-dimensional integral homology is not finitely generated, American Journal of Mathematics 85 (1963), 541 onward](https://doi.org/10.2307/2373106)

### A free group's augmentation ideal is free, so higher cohomology vanishes

**Remember:** Group cohomology Hⁿ(G, M) is Extⁿ over ℤ\[G\] from ℤ to M, and the augmentation ideal is the kernel of ℤ\[G\] → ℤ sending every g to 1.

*True by definition.* MSC 20J06 (Cohomology of groups), 20E05. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Group cohomology Hⁿ(G, M) is Extⁿ over ℤ\[G\] from ℤ to M, and any projective resolution of ℤ computes it. The augmentation ideal I is the kernel of the map ℤ\[G\] → ℤ that sends each group element to 1.

**Problem.** For a free group F on a set S, Hᵏ(F, M) = 0 for all k ≥ 2 and all F-modules M. If S is finite, H¹(F, ℤ) is free abelian of rank \|S\|.

**How the definition helps.** For a free group F on S, the ideal I is a free module with basis s − 1 for s in S (our own). So 0 → I → ℤ\[F\] → ℤ → 0 is a free resolution of length one, and Ext vanishes above degree one (our own). With trivial coefficients ℤ, the induced differential is zero because every s − 1 acts by zero. So H¹(F, ℤ) has one free integer coordinate per generator when S is finite (our own).

**Wikipedia:** [Group cohomology](https://en.wikipedia.org/wiki/Group_cohomology). It says: “Notice the augmentation map aug: ℤ\[G\] → ℤ<sub>triv</sub> has kernel given by the free submodule I<sub>S</sub> generated by the set {s − 1 : s ∈ S}”

**Sources:**

- [Kenneth S. Brown, Cohomology of Groups, Graduate Texts in Mathematics 87, Springer (1982)](https://doi.org/10.1007/978-1-4684-9327-6)

### Abstract kernels put the obstruction to nonabelian extensions in third cohomology

**Remember:** An abstract kernel is a homomorphism G → Out(K), making the centre Z(K) a G-module because inner automorphisms act trivially on Z(K).

*Makes the theorem clean to state or prove.* MSC 20J06 (Cohomology of groups), 20E22. arXiv math.GR. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** An abstract kernel is a homomorphism from a group G to Out(K), the automorphisms of a group K modulo the inner ones. Every extension 1 → K → E → G → 1 gives one by conjugation. Inner automorphisms fix the centre Z(K) pointwise, so an abstract kernel already makes Z(K) a G-module.

**Problem.** Each abstract kernel has an obstruction class in H³(G, Z(K)), and some extension realizes it exactly when the class is 0. Then the extensions that realize it, up to equivalence, form a set on which H²(G, Z(K)) acts simply transitively.

**How the definition helps.** Fixing only the outer action fixes the coefficient module Z(K), where both the obstruction and the choices live (our own). Lifting the action to automorphisms leaves inner errors whose associativity defect is a 3-cocycle in Z(K) (our own). The Eilenberg–Mac Lane theorem says extensions exist exactly when its class is 0, and H²(G, Z(K)) then acts simply transitively on them (our own).

**Wikipedia:** [Group extension](https://en.wikipedia.org/wiki/Group_extension). It says: “There is a similar classification of all extensions of G by A in terms of homomorphisms from G→Out(A), a tedious but explicitly checkable existence condition involving H³(G, Z(A)) and the cohomology group H²(G, Z(A)).”

**Sources:**

- [Samuel Eilenberg and Saunders MacLane, Cohomology theory in abstract groups II. Group extensions with a non-Abelian kernel, Annals of Mathematics 48 (1947) 326–341](https://doi.org/10.2307/1969174)
- [Kenneth S. Brown, Cohomology of Groups, Graduate Texts in Mathematics 87, Springer (1982)](https://doi.org/10.1007/978-1-4684-9327-6)

### Characterizing projective profinite groups by cohomological dimension makes closed subgroups projective

**Remember:** A profinite group G is projective if every continuous profinite surjection onto G has a continuous section, equivalently H²(G, M) = 0 for torsion discrete M.

*True by definition. Confidence: medium.* MSC 20J06 (Cohomology of groups), 20E18, 12G10. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A profinite group G is projective if every continuous surjection from a profinite group onto G has a continuous homomorphic section. This is equivalent to cd(G) ≤ 1, that is, to H²(G, M) = 0 for every torsion discrete G-module M.

**Problem.** Every closed subgroup of a projective profinite group is projective. In particular, closed subgroups of free profinite groups are projective, though they need not be free.

**How the definition helps.** Cohomological dimension cannot increase on closed subgroups, so the condition cd ≤ 1 passes down at once. That inequality follows from Shapiro's lemma, which turns cohomology of a closed subgroup into cohomology of G with induced coefficients (our own). The work went into the equivalence of lifting with cd(G) ≤ 1, since a section for the subgroup is hard to build directly (our own).

**Wikipedia:** [Profinite group](https://en.wikipedia.org/wiki/Profinite_group). It says: “Projectivity for a profinite group G is equivalent to either of the two properties: the cohomological dimension cd(G) ≤ 1; for every prime p the Sylow p-subgroups of G are free pro-p-groups.”

**Sources:**

- [Jean-Pierre Serre, Galois Cohomology, Springer (1997)](https://doi.org/10.1007/978-3-642-59141-9)

### Classifying spaces give graded commutativity

**Remember:** The integral cohomology ring of discrete G is that of a classifying space BG, a connected cell complex with fundamental group G and contractible universal cover.

*True by definition. Confidence: medium.* MSC 20J06 (Cohomology of groups). arXiv math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The integral cohomology ring of a discrete group G is the integer cohomology ring, under cup product, of a classifying space BG. Here BG is a connected cell complex with fundamental group G and contractible universal cover.

**Problem.** The integral cohomology ring of a group is graded commutative. Interchanging factors of degrees p and q introduces a minus sign precisely when both degrees are odd.

**How the definition helps.** Cup product on the cohomology of any space is graded commutative, so the group's ring inherits the sign rule at once (our own). For the algebraic definition with functions on tuples of group elements, one must also show that the products agree, not only the groups (our own).

**Wikipedia:** [Group cohomology](https://en.wikipedia.org/wiki/Group_cohomology). It says: “The group cohomology of a discrete group G is the singular cohomology of a suitable space having G as its fundamental group”

**Sources:** none listed.

### Cohomological dimension decreases on restriction

**Remember:** The cohomological dimension of G over a nonzero ring R is the least length of a projective RG-resolution of R, or ∞ if no finite one exists.

*True by definition.* MSC 20J06 (Cohomology of groups). arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The cohomological dimension of a group G over a nonzero ring R is the least length of a projective resolution of the trivial RG-module R. It is infinity if no such resolution is finite. Projective means a direct summand of a free module.

**Problem.** The cohomological dimension of a subgroup over R is at most that of the whole group over R.

**How the definition helps.** Restricting a resolution from RG to RH keeps it exact and keeps its length (our own). Its terms stay projective because RG is free over RH, so the subgroup has a resolution no longer than that of G (our own).

**Wikipedia:** [Cohomological dimension](https://en.wikipedia.org/wiki/Cohomological_dimension). It says: “if the trivial RG-module R has a projective resolution of length n”

**Sources:** none listed.

### Cohomology as Ext makes Shapiro’s lemma an adjunction

**Remember:** For a left ℤ\[G\]-module M, Hⁿ(G, M) is Extⁿ over ℤ\[G\] from ℤ to M, the nth cohomology of Hom over ℤ\[G\] into M on a projective resolution of ℤ.

*True by definition.* MSC 20J06 (Cohomology of groups), 18G15. arXiv math.GR, math.KT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a group G and a left ℤ\[G\]-module M, Hⁿ(G, M) is Extⁿ over ℤ\[G\] from the trivial module ℤ to M. To compute it, apply Hom over ℤ\[G\] into M to a projective resolution of ℤ and take cohomology in degree n.

**Problem.** Let H be a subgroup of G and N a left ℤ\[H\]-module. The cohomology of G with coefficients in the coinduced module, the ℤ\[H\]-linear maps ℤ\[G\] → N, equals the cohomology of H with coefficients in N.

**How the definition helps.** Coinduction is right adjoint to restriction, so Hom from each resolution term into the coinduced module equals Hom from the restricted term into N (our own). A projective resolution of ℤ over ℤ\[G\] stays projective over ℤ\[H\], because ℤ\[G\] is free over ℤ\[H\] by the coset decomposition (our own). The identification respects the differentials, so the two complexes have the same cohomology (our own).

**nLab:** [group cohomology](https://ncatlab.org/nlab/show/group+cohomology). It says: “For A an abelian group equipped with a G-action, the degree-n group cohomology of G with coefficients in A is the nth-Ext-group”

**Wikipedia:** [Shapiro's lemma](https://en.wikipedia.org/wiki/Shapiro%27s_lemma). It says: “If S is projective as a left R-module, then:
\\operatorname{Ext}<sup>n</sup><sub>R</sub>({}<sub>R</sub> M,N) \\cong \\operatorname{Ext}<sup>n</sup><sub>S</sub>(M,\\operatorname{Hom}<sub>R</sub>(S,N))”

**Sources:** none listed.

### Continuous cohomology of profinite groups is torsion, unlike abstract cohomology

**Remember:** On a discrete G-module, where open subgroups fix every element, continuous cohomology Hⁱ(G, M) is the direct limit of Hⁱ(G/U, Mᵁ) over open normal subgroups U.

*Rules out counterexamples.* MSC 20J06 (Cohomology of groups), 20E18, 12G05. arXiv math.GR, math.NT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A discrete module for a profinite group G is a G-module in which every element is fixed by an open subgroup. The continuous cohomology Hⁱ(G, M) is the direct limit of the groups Hⁱ(G/U, Mᵁ) of the finite quotients G/U, over the open normal subgroups U.

**Problem.** For a profinite group G, the continuous cohomology Hⁱ(G, M) is a torsion group for every i &gt; 0 and every discrete module M. If M is a ℚ-vector space, then Hⁱ(G, M) = 0 for i &gt; 0.

**How the definition helps.** Each class comes from a finite group G/U, and transfer shows that \|G/U\| kills the positive-degree cohomology of G/U (our own). If M is a ℚ-vector space, multiplication by this integer is invertible, so the class vanishes. Abstract H¹(Ẑ, ℚ) with trivial action is not torsion (our own). It contains a homomorphism Ẑ → ℚ that extends the inclusion ℤ → ℚ, which exists because ℚ is divisible (our own).

**Paper or page:** [Etale Cohomology, Lemma 59.57.6](https://stacks.math.columbia.edu/tag/0DV3). It says: “Let G be a profinite topological group. Then Hⁱ(G, M) is torsion for i &gt; 0 and any G-module M, and Hⁱ(G, M) = 0 if M is a Q-vector space.”

**Sources:**

- [Jean-Pierre Serre, Galois Cohomology, Springer (1997)](https://doi.org/10.1007/978-3-642-59141-9)

### Corestriction after restriction is the index, so finite groups have torsion cohomology

**Remember:** Corestriction Hⁿ(H, M) → Hⁿ(G, M) for finite-index H sums over G/H coset representatives in degree 0 and extends uniquely to commute with connecting maps.

*True by definition.* MSC 20J06 (Cohomology of groups). arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a subgroup H of finite index in G, the transfer, or corestriction, is a map from Hⁿ(H, M) to Hⁿ(G, M). In degree 0 it sends an H-fixed element m to the sum of gm over representatives g of the cosets of H. In higher degrees it is the unique extension of this map that commutes with the connecting maps of long exact sequences.

**Problem.** If G is finite, then \|G\| kills Hⁿ(G, M) for every n ≥ 1 and every G-module M. So Hⁿ(G, M) = 0 for n ≥ 1 when multiplication by \|G\| is invertible on M.

**How the definition helps.** This definition reduces the identity cor ∘ res = \[G : H\] to degree 0, where restriction then transfer adds \[G : H\] copies of m (our own). Both sides commute with connecting maps, so they agree in every degree (our own). Take H trivial: its positive-degree cohomology is 0, so \|G\| kills every class (our own).

**Wikipedia:** [Group cohomology](https://en.wikipedia.org/wiki/Group_cohomology). It says: “If the order of G is invertible in a G-module M (for example, if M is a ℚ-vector space), the transfer map can be used to show that Hⁿ(G,M) = 0 for n ⩾ 1.”

**Sources:**

- [Kenneth S. Brown, Cohomology of Groups, Graduate Texts in Mathematics 87, Springer (1982)](https://doi.org/10.1007/978-1-4684-9327-6)

### Coset sums give relative cohomology

**Remember:** For n ≥ 1, relative cohomology Hⁿ(G, H; M) is Extⁿ⁻¹ over ℤ\[G\] from D to M, where D is the kernel of the coset-coefficient sum ℤ\[G/H\] → ℤ.

*True by definition.* MSC 20J06 (Cohomology of groups). arXiv math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a subgroup H of G, let D be the kernel of the map ℤ\[G/H\] → ℤ that sums the coefficients of the left cosets. The relative cohomology Hⁿ(G, H; M), for n ≥ 1, is Extⁿ⁻¹ over ℤ\[G\] from D to M.

**Problem.** The relative cohomology of a group pair fits into a long exact sequence with the cohomologies of G and H.

**How the definition helps.** Ext applied to the short exact sequence 0 → D → ℤ\[G/H\] → ℤ → 0 gives the long exact sequence at once (our own). Shapiro's lemma identifies Ext from ℤ\[G/H\] with the cohomology of H, and Ext from ℤ is the cohomology of G (our own). No connecting maps need to be built on functions of group elements (our own).

**Paper or page:** [Relative cohomological dimension of a relatively hyperbolic pair](https://arxiv.org/abs/2505.04349v1). It says: “For any group pair (G,H) and any G-module M, there is a long exact sequence in cohomology:”

**Sources:**

- [R. Bieri and B. Eckmann, Relative homology and Poincaré duality for group pairs, 1978](https://doi.org/10.1016/0022-4049(78)90012-9)

### Group cohomology as a derived functor gets long exact sequences for free

**Remember:** Group cohomology Hⁿ(G, A) is the nth right derived functor of the G-invariants functor A ↦ Aᴳ of G-fixed elements.

*True by definition. Confidence: medium.* MSC 20J06 (Cohomology of groups), 18G10. arXiv math.GR, math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a group G and G-module A, the invariants Aᴳ are the elements fixed by every g in G. Define Hⁿ(G,A) as the nth right derived functor of invariants, equivalently Extⁿ over ℤ\[G\] from the trivial module ℤ to A.

**Problem.** Every short exact sequence of G-modules gives a long exact sequence in group cohomology. The cohomology does not depend on the choice of projective resolution.

**How the definition helps.** Invariants form a left exact functor, so its right derived functors give long exact sequences (our own). The resolution comparison theorem gives chain homotopy equivalences between projective resolutions of ℤ. Applying Hom into A therefore gives the same cohomology (our own).

**nLab:** [group cohomology](https://ncatlab.org/nlab/show/group+cohomology), [derived functor in homological algebra](https://ncatlab.org/nlab/show/derived+functor+in+homological+algebra), [delta-functor](https://ncatlab.org/nlab/show/delta-functor), [Ext](https://ncatlab.org/nlab/show/Ext). It says: “powerful tools of homological algebra can be applied and group cohomology of ordinary groups may be computed in terms of of Ext-functors.”

**Sources:**

- [Alexander Grothendieck, Sur quelques points d'algèbre homologique (I), Tôhoku Math. J. 9 (1957) 119–221](https://doi.org/10.2748/tmj/1178244839)
- [Kenneth S. Brown, Cohomology of Groups, Graduate Texts in Mathematics 87, Springer (1982)](https://doi.org/10.1007/978-1-4684-9327-6)

### Homogeneity makes every quasimorphism on an abelian group a homomorphism

**Remember:** A quasimorphism f: G → ℝ has bounded defect sup \|f(gh) − f(g) − f(h)\| &lt; ∞, and is homogeneous when f(g<sup>n</sup>) = n·f(g) for all n ∈ ℤ.

*True by definition.* MSC 20J06 (Cohomology of groups), 20F65. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A quasimorphism on a group G is a function f: G → ℝ whose defect D = sup \|f(gh) − f(g) − f(h)\| is finite. It is homogeneous if f(g<sup>n</sup>) = n·f(g) for all g in G and all integers n.

**Problem.** On an abelian group every homogeneous quasimorphism is a homomorphism. Hence every quasimorphism on an abelian group is a homomorphism plus a bounded function.

**How the definition helps.** In an abelian group (gh)<sup>n</sup> = g<sup>n</sup> h<sup>n</sup>, so homogeneity gives n·\|f(gh) − f(g) − f(h)\| = \|f(g<sup>n</sup> h<sup>n</sup>) − f(g<sup>n</sup>) − f(h<sup>n</sup>)\|, which is at most the defect D for every n (our own). Letting n grow forces f(gh) = f(g) + f(h). The second statement follows because every quasimorphism f lies at bounded distance from a homogeneous one, the limit of f(g<sup>n</sup>)/n, and the work went into the existence of this limit.

**Wikipedia:** [Quasimorphism](https://en.wikipedia.org/wiki/Quasimorphism). It says: “If G is abelian, then f is a group homomorphism.”

**Sources:**

- [R. Frigerio, Bounded Cohomology of Discrete Groups, Mathematical Surveys and Monographs 227, AMS, 2017](https://doi.org/10.1090/surv/227)

### Restriction to a Sylow p-subgroup is injective on the p-primary part of the cohomology of a finite group

**Remember:** Restriction restricts Gⁿ → M cochains to Kⁿ, and finite-index corestriction sums over gK-cosets in degree 0 and commutes with connecting maps.

*True by definition. Confidence: medium.* MSC 20J06 (Cohomology of groups), 20D20. arXiv math.GR, math.KT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let K be a subgroup of a group G and M a G-module, an abelian group with an additive action of G. The group Hⁿ(G, M) is the n-th cohomology of the complex of functions Gⁿ → M with the standard coboundary. Restriction res : Hⁿ(G, M) → Hⁿ(K, M) restricts such a function to Kⁿ. If K has finite index, corestriction, also called transfer, is a map cor : Hⁿ(K, M) → Hⁿ(G, M). In degree 0 it sends an element m fixed by K to the sum of g·m over representatives g of the cosets gK. In higher degrees it is the one extension that commutes with the connecting maps of long exact sequences. Then cor ∘ res is multiplication by the index \[G : K\].

**Problem.** Let G be a finite group, p a prime, and P a Sylow p-subgroup, a subgroup whose order is the largest power of p that divides \|G\|. For every G-module M and every n ≥ 1, restriction Hⁿ(G, M) → Hⁿ(P, M) is injective on the elements whose order is a power of p. For the symmetric group S₃ and the field 𝔽₂ with trivial action, Hⁿ(S₃, 𝔽₂) has at most 2 elements for every n.

**How the definition helps.** The identity cor ∘ res = \[G : P\] does the work. Let x have order a power of p, with res(x) = 0. Then \[G : P\]·x = 0, and \[G : P\] is prime to p, so x = 0 (our own account of the proof; the quote only names the two maps). In Hⁿ(S₃, 𝔽₂) every element has order 1 or 2. A Sylow 2-subgroup of S₃ has order 2, and Hⁿ of a group of order 2 with coefficients 𝔽₂ is 𝔽₂ (our own). The work is the construction of corestriction in all degrees and the proof of the identity, which reduces to degree 0.

**Wikipedia:** [Group cohomology](https://en.wikipedia.org/wiki/Group_cohomology). It says: “This map is called the restriction map. If the index of H in G is finite, there is also a map in the opposite direction, called transfer map, cor<sub>H</sub><sup>G</sup> : Hⁿ(H, M) → Hⁿ(G, M).”

**Sources:**

- [K. S. Brown, Cohomology of Groups, Graduate Texts in Mathematics, Springer, 1982](https://doi.org/10.1007/978-1-4684-9327-6)

### Tate cohomology joins homology and cohomology so reciprocity is one isomorphism

**Remember:** For finite G, Tate cohomology Ĥⁿ(G, A) is Hⁿ for n ≥ 1, H₋ₙ₋₁ for n ≤ −2, and the kernel and cokernel of the norm a ↦ Σ ga at −1 and 0.

*Makes the theorem clean to state or prove.* MSC 20J06 (Cohomology of groups), 11S31. arXiv math.GR, math.NT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a finite group G, Tate cohomology Ĥⁿ(G, A) joins homology and cohomology into one sequence indexed by all integers n. It is Hⁿ(G, A) for n ≥ 1 and H₋ₙ₋₁(G, A) for n ≤ −2. In degrees −1 and 0 it is the kernel and cokernel of the norm a ↦ ∑ ga from coinvariants to invariants.

**Problem.** Suppose that for every subgroup H, H¹(H, A) = 0 and H²(H, A) is cyclic of order \|H\|, generated by the restriction of one class. Then cup product with that class is an isomorphism from Ĥⁿ(G, ℤ) to Ĥⁿ⁺²(G, A) for every n.

**How the definition helps.** In one sequence over all degrees, cup product with a degree-2 class can be an isomorphism everywhere, including the negative degrees (our own). The Tate–Nakayama theorem gives this isomorphism under the subgroup hypotheses. In degree −2 it pairs the abelianization of G with invariants modulo norms, which is reciprocity in local class field theory (our own).

**Wikipedia:** [Tate cohomology group](https://en.wikipedia.org/wiki/Tate_cohomology_group). It says: “Tate cohomology groups are a slightly modified form of the usual cohomology groups of a finite group that combine homology and cohomology groups into one sequence.”

**Sources:**

- [John Tate, The higher dimensional cohomology groups of class field theory, Annals of Mathematics 56 (1952)](https://doi.org/10.2307/1969801)

### Tate cohomology makes cyclic group cohomology two-periodic in every degree

**Remember:** For finite G, Tate cohomology Ĥⁿ(G, A) is the nth cohomology of Hom over ℤ\[G\] into A from a two-sided projective sequence resolving ℤ in degrees ≥ 0.

*Makes the theorem clean to state or prove.* MSC 20J06 (Cohomology of groups). arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a finite group G, a complete resolution is an exact sequence of projective ℤ\[G\]-modules, infinite in both directions, whose part in degrees ≥ 0 resolves ℤ. Tate cohomology Ĥⁿ(G, A) is the nth cohomology of Hom over ℤ\[G\] from it into A, for every integer n.

**Problem.** For a finite cyclic group G of order k and every G-module A, Ĥᵐ(G, A) ≅ Ĥᵐ⁺²(G, A) for every integer m.

**How the definition helps.** For a cyclic group with generator t, a complete resolution has ℤ\[G\] in every degree. Its maps alternate between multiplication by t − 1 and by the norm 1 + t + ⋯ + tᵏ⁻¹, so it repeats every two degrees (our own). Hom into A then repeats every two degrees too, in every degree (our own).

**Wikipedia:** [Herbrand quotient](https://en.wikipedia.org/wiki/Herbrand_quotient), [Group cohomology](https://en.wikipedia.org/wiki/Group_cohomology). It says: “If instead we use the Tate cohomology groups then the periodicity extends down to n=0.”

**Sources:**

- [John Tate, The higher dimensional cohomology groups of class field theory, Annals of Mathematics 56 (1952) 294–297](https://doi.org/10.2307/1969801)
- [Kenneth S. Brown, Cohomology of Groups, Graduate Texts in Mathematics 87, Springer (1982)](https://doi.org/10.1007/978-1-4684-9327-6)

### Tate cohomology vanishes on induced modules in every degree, including degree zero

**Remember:** For finite G, Tate cohomology Ĥⁿ is Hⁿ for n ≥ 1, H₋ₙ₋₁ for n ≤ −2, and kernel/cokernel of the norm a ↦ Σ ga from coinvariants to invariants at −1, 0.

*Rules out counterexamples.* MSC 20J06 (Cohomology of groups). arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For finite G, Tate cohomology Ĥⁿ is ordinary Hⁿ for n ≥ 1 and homology H₋ₙ₋₁ for n ≤ −2. In degrees −1 and 0 it is the kernel and cokernel of the norm a ↦ ∑ ga from coinvariants to invariants, so Ĥ⁰ is invariants modulo norms.

**Problem.** Every induced module ℤ\[G\] ⊗ B, for an abelian group B, has Ĥⁿ(G, ℤ\[G\] ⊗ B) = 0 for all integers n. So an embedding of A into an induced module with quotient C gives Ĥⁿ⁺¹(G, A) ≅ Ĥⁿ(G, C) in every degree.

**How the definition helps.** For ℤ\[G\] ⊗ B the norm is an isomorphism from coinvariants to invariants, so Ĥ⁻¹ and Ĥ⁰ vanish, while ordinary H⁰ would be B (our own). Shapiro's lemma for the trivial subgroup gives vanishing in the other degrees. The long exact Tate sequence for the embedding then gives the stated shifts (our own).

**Wikipedia:** [Tate cohomology group](https://en.wikipedia.org/wiki/Tate_cohomology_group). It says: “If A is an induced G module (meaning, induced from a module for the trivial group) then all Tate cohomology groups of A vanish.”

**Sources:**

- [John Tate, The higher dimensional cohomology groups of class field theory, Annals of Mathematics 56 (1952) 294–297](https://doi.org/10.2307/1969801)
- [Kenneth S. Brown, Cohomology of Groups, Graduate Texts in Mathematics 87, Springer (1982)](https://doi.org/10.1007/978-1-4684-9327-6)

### The Herbrand quotient is multiplicative and equals one on finite modules

**Remember:** For finite cyclic G, the Herbrand quotient h(A) is \|Ĥ⁰(G, A)\| / \|Ĥ¹(G, A)\|, the order of invariants modulo norms over the order of H¹(G, A).

*Makes the theorem clean to state or prove.* MSC 20J06 (Cohomology of groups), 11R37. arXiv math.NT, math.GR. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let G be a finite cyclic group and A a G-module with Ĥ⁰(G, A) and Ĥ¹(G, A) finite. The Herbrand quotient h(A) is the order of Ĥ⁰(G, A) divided by the order of Ĥ¹(G, A). Here Ĥ⁰(G, A) is the invariants modulo the norms ∑ ga, and Ĥ¹(G, A) is H¹(G, A).

**Problem.** For an exact sequence 0 → A → B → C → 0 of G-modules, if two Herbrand quotients are defined, so is the third, and h(B) = h(A)h(C). If A is finite, then h(A) = 1, so a submodule of finite index has the same quotient.

**How the definition helps.** Tate cohomology of a cyclic group has period 2, which folds the long exact sequence into an exact hexagon of six groups (our own). In an exact cycle of finite groups the alternating product of orders is 1, and here that product is h(A)h(C)/h(B) (our own). For finite A and a generator t of G, the kernel and image of 1 − t, and of the norm, have orders that balance, so h(A) = 1 (our own).

**Wikipedia:** [Herbrand quotient](https://en.wikipedia.org/wiki/Herbrand_quotient). It says: “The Herbrand quotient is multiplicative on short exact sequences.”

**Sources:**

- [Jean-Pierre Serre, Local Fields, Graduate Texts in Mathematics 67, Springer (1979)](https://doi.org/10.1007/978-1-4757-5673-9)

### Two-stage invariants give spectral sequences

**Remember:** Group cohomology Hⁿ(G, M) is the nth right derived functor of M ↦ Mᴳ, which for normal N factors as N-invariants then G/N-invariants.

*True by definition.* MSC 20J06 (Cohomology of groups). arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Group cohomology Hⁿ(G, M) is the nth right derived functor of invariants M ↦ Mᴳ, the elements fixed by all of G. For N normal in G, taking G-invariants is the same as taking N-invariants and then G/N-invariants (our own).

**Problem.** For N normal in G, a spectral sequence computes group cohomology in stages, starting with Hᵖ(G/N, Hᑫ(N, M)) on its second page. The final terms of total degree n describe successive quotients of a chain of subgroups in Hⁿ(G, M).

**How the definition helps.** The Grothendieck spectral sequence of this composite of functors gives the stated second page and filtration (our own). It applies because taking N-invariants sends injective modules to injective ones, since its left adjoint, inflation, is exact.

**nLab:** [group cohomology](https://ncatlab.org/nlab/show/group+cohomology). It says: “This decomposition gives rise to a Grothendieck spectral sequence for the group cohomology”

**Sources:** none listed.

### Virtual dimension handles torsion

**Remember:** The virtual cohomological dimension of G is the cohomological dimension of a finite-index torsion-free subgroup H, the top n with Hⁿ(H, M) ≠ 0 or ∞.

*Rules out counterexamples.* MSC 20J06 (Cohomology of groups). arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Suppose a group G has a torsion-free subgroup H of finite index. The virtual cohomological dimension of G is the integral cohomological dimension of H. That is the largest degree in which H has nonzero cohomology with some module, or infinity.

**Problem.** The group SL₂(ℤ) has virtual cohomological dimension one but infinite integral cohomological dimension.

**How the definition helps.** SL₂(ℤ) has a nontrivial free subgroup of finite index, so its virtual dimension is one (our own). The subgroup generated by −I has order two and nonzero integral cohomology in every positive even degree. Since a subgroup's dimension cannot exceed the group's, SL₂(ℤ) has infinite integral dimension (our own).

**nLab:** [virtual cohomological dimension](https://ncatlab.org/nlab/show/virtual+cohomological+dimension). It says: “all such subgroups have the same cohomological dimension; this common dimension is called the virtual cohomological dimension of G”

**Sources:**

- [A. Borel and J.-P. Serre, Corners and arithmetic groups, 1973](https://doi.org/10.1007/bf02566134)

### With the standard cochains, the first cohomology of a trivial module is the group of homomorphisms from G to M

**Remember:** Standard n-cochains are functions Gⁿ → M from the bar resolution with alternating coboundary d on g₁ and adjacent products, giving Hⁿ(G, M) = ker d / im d.

*True by definition.* MSC 20J06 (Cohomology of groups), 20J05. arXiv math.GR, math.KT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let G be a group and M a G-module, an abelian group on which G acts by additive maps. A standard n-cochain is any function φ : Gⁿ → M. Its coboundary is the (n + 1)-cochain dφ with (dφ)(g₁, …, gₙ₊₁) = g₁·φ(g₂, …, gₙ₊₁) + Σ (−1)<sup>i</sup> φ(g₁, …, g<sub>i</sub> g<sub>i+1</sub>, …, gₙ₊₁) + (−1)ⁿ⁺¹ φ(g₁, …, gₙ), with the sum over i from 1 to n. Then d ∘ d = 0, and Hⁿ(G, M) is the kernel of d on n-cochains modulo the image of d. These cochains are the module maps into M from the bar resolution, a free resolution of ℤ over the group ring ℤ\[G\] whose term in degree n has basis Gⁿ.

**Problem.** The group H⁰(G, M) is the group of elements of M that G fixes. If G acts trivially on M, then H¹(G, M) = Hom(G, M), the group of homomorphisms from G to M. So, for the trivial action on ℤ, H¹(G, ℤ) = 0 for every finite group G, and H¹(ℤⁿ, ℤ) ≅ ℤⁿ.

**How the definition helps.** In degrees 0 and 1 the coboundary formula can be read at sight. A 0-cochain is an element m of M, and (dm)(g) = g·m − m, so the 0-cocycles are the fixed elements. A 1-cochain f is a cocycle exactly when f(gh) = f(g) + g·f(h). For a trivial action this says that f is a homomorphism, and every coboundary g ↦ g·m − m is 0. A homomorphism from a finite group to ℤ is 0, because 0 is the only element of finite order in ℤ (our own). The work is the theorem that these cochains compute the derived functors of the fixed elements, which are the groups Ext over ℤ\[G\] from ℤ to M. For this one proves that the bar resolution is exact.

**Wikipedia:** [Group cohomology](https://en.wikipedia.org/wiki/Group_cohomology). It says: “If the action of G on M is trivial, then the above boils down to H¹(G,M) = Hom(G, M), the group of group homomorphisms G → M, since the crossed homomorphisms are then just ordinary homomorphisms and the coboundaries (i.e. the principal crossed homomorphisms) must have image identically zero: hence there is only the zero coboundary.”

**Sources:**

- [K. S. Brown, Cohomology of Groups, Graduate Texts in Mathematics, Springer, 1982](https://doi.org/10.1007/978-1-4684-9327-6)

### Defining free groupoids by a universal property makes them preserve pushouts

**Remember:** The free groupoid on a directed graph is a groupoid with a graph map through which every graph map to a groupoid extends uniquely as a functor.

*True by definition.* MSC 20L05 (Groupoids (i.e. small categories in which all morphisms are isomorphisms)), 18A30. arXiv math.CT, math.GR. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The free groupoid on a directed graph is a groupoid F, a category with all arrows invertible, with a map from the graph into F. Every map from the graph into a groupoid must extend uniquely to a functor from F. So the free groupoid is left adjoint to the functor that sends a groupoid to its underlying graph.

**Problem.** The free groupoid on a pushout of directed graphs is the pushout of the free groupoids. A pushout glues two objects along a common part.

**How the definition helps.** Left adjoints preserve all colimits, so the free groupoid preserves pushouts. With the concrete construction by reduced words in the edges and their formal inverses, one would have to describe the glued groupoid directly (our own). The real work is in proving that reduced words satisfy the universal property (our own).

**nLab:** [free groupoid](https://ncatlab.org/nlab/show/free+groupoid). It says: “This construction is the left adjoint free construction to the forgetful functor that sends a groupoid to its underlying directed graph.”

**Sources:** none listed.

### Equivalence, not isomorphism, makes every groupoid a disjoint union of groups

**Remember:** A groupoid is a category where every arrow is invertible, and two groupoids are equivalent via a functor invertible up to natural isomorphism.

*Makes the theorem clean to state or prove.* MSC 20L05 (Groupoids (i.e. small categories in which all morphisms are isomorphisms)), 18B40. arXiv math.CT, math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A groupoid is a category in which every arrow is invertible. Two groupoids are equivalent if some functor between them has an inverse up to natural isomorphism.

**Problem.** With the axiom of choice, every groupoid is equivalent to a disjoint union of one-object groupoids, one per component. Each of them is the automorphism group of an object in its component.

**How the definition helps.** An equivalence need not be a bijection on objects, so one object per component can stand for the whole component. Pick one object in each component, and the full subgroupoid on these objects is a disjoint union of their automorphism groups. Its inclusion is fully faithful and essentially surjective, hence an equivalence by the criterion that uses choice (our own). Isomorphism would fail here, because a component can have many objects.

**nLab:** [groupoid](https://ncatlab.org/nlab/show/groupoid). It says: “every groupoid is equivalent to a disjoint union of group deloopings”

**Sources:** none listed.

### Representations as functors are invariant under equivalence of groupoids

**Remember:** A linear representation of a groupoid is a functor to vector spaces, assigning a vector space to each object and a linear isomorphism to each arrow.

*True by definition.* MSC 20L05 (Groupoids (i.e. small categories in which all morphisms are isomorphisms)), 18B40. arXiv math.CT, math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A linear representation of a groupoid is a functor to vector spaces, giving a vector space for each object and a linear isomorphism for each arrow. Being a functor, it can be pulled back along any functor between groupoids.

**Problem.** Equivalent groupoids have equivalent categories of linear representations. So a connected groupoid has the same representations as the symmetry group of any one of its objects.

**How the definition helps.** Precomposition with an equivalence and with its inverse up to isomorphism gives mutually inverse functors on representation categories, up to isomorphism (our own). For a connected groupoid, the one-object full subgroupoid on any object is equivalent to the whole, and it is that object's automorphism group (our own).

**nLab:** [groupoid representation](https://ncatlab.org/nlab/show/groupoid+representation), [groupoid](https://ncatlab.org/nlab/show/groupoid). It says: “A linear representation of 𝒢 is a groupoid homomorphism (functor)”

**Sources:** none listed.

### The action groupoid has unique arrow lifts, which characterize group actions

**Remember:** The action groupoid of G acting on S has points of S as objects and arrows (g, x): x → gx for g ∈ G, composing as (h, gx) ∘ (g, x) = (hg, x).

*True by definition. Confidence: medium.* MSC 20L05 (Groupoids (i.e. small categories in which all morphisms are isomorphisms)), 18B40. arXiv math.GR, math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a left action of a group G on a set S, the action groupoid has the points of S as objects. It has one arrow (g,x) from x to gx for each g in G and each x in S. Arrows (g,x) and (h,gx) compose to (hg,x).

**Problem.** The projection (g,x) ↦ g to the one-object groupoid of G has unique lifting: exactly one arrow over each g starts at each object x. Conversely, every functor from a groupoid to the one-object groupoid of G with unique lifting comes from an action, up to isomorphism.

**How the definition helps.** Unique lifting says exactly that the label g and the source x fix the arrow (g,x). Conversely, define gx as the target of the unique lift of g from x. Uniqueness makes the lift of 1 the identity and the lift of hg the composite of successive lifts (our own). So these targets define an action whose action groupoid is the original one (our own).

**nLab:** [action groupoid](https://ncatlab.org/nlab/show/action+groupoid). It says: “Notice also that an action of G on the set S gives rise to a morphism p : S ⋊ G → G which has the property of unique path lifting”

**Sources:** none listed.

### The double coset groupoid keeps the stabilizers H ∩ gKg⁻¹

**Remember:** The double coset groupoid of subgroups H, K ⊂ G has elements of G as objects and one arrow (h, k) from g to hgk⁻¹ for each pair in H × K.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 20L05 (Groupoids (i.e. small categories in which all morphisms are isomorphisms)), 18N10. arXiv math.GR, math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For subgroups H and K of a group G, let H × K act on G by (h,k)·g = hgk⁻¹. The double coset groupoid has the elements of G as objects and one arrow (h,k) from g to hgk⁻¹ for each pair. Unlike the set of double cosets, it records which pairs fix g.

**Problem.** The components of the double coset groupoid are the double cosets HgK. The group of arrows from g to itself is isomorphic to H ∩ gKg⁻¹.

**How the definition helps.** Components are the orbits of H × K, namely the double cosets HgK (our own). An arrow (h,k) fixes g exactly when k = g⁻¹hg, so h ↦ (h, g⁻¹hg) identifies H ∩ gKg⁻¹ with the group of arrows from g to itself (our own).

**nLab:** [double coset](https://ncatlab.org/nlab/show/double+coset), [2-pullback](https://ncatlab.org/nlab/show/2-pullback). It says: “can be defined as the homotopy pullback of maps of delooped groups”

**Sources:** none listed.

### The loop groupoid of a group shows centralizers as symmetry groups

**Remember:** The loop groupoid of a group G has elements of G as objects and one arrow h: g → h⁻¹gh for each h ∈ G, composing labels as hk.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 20L05 (Groupoids (i.e. small categories in which all morphisms are isomorphisms)), 20E45. arXiv math.GR, math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The loop groupoid of a group G has the elements of G as objects. For each g and h in G, it has one arrow labeled h from g to the conjugate h⁻¹gh. Labels h then k compose to hk, and an arrow is a loop at g exactly when h⁻¹gh = g.

**Problem.** The components of the loop groupoid are the conjugacy classes of G. The group of loops at an object g is isomorphic to its centralizer, the set of elements that commute with g.

**How the definition helps.** Two objects share a component exactly when they are conjugate. An arrow labeled h is a loop at g exactly when h commutes with g (our own). Composition reverses the order of labels, so inversion turns the loops at g into the centralizer as a group (our own).

**nLab:** [loop groupoid](https://ncatlab.org/nlab/show/loop+groupoid). It says: “This is the groupoid whose objects are the elements of G, and whose morphisms are of the form”

**Sources:** none listed.

### The universal property makes group completion preserve direct sums

**Remember:** The group completion of a commutative monoid M is an abelian group K(M) with a map i: M → K(M) uniquely factoring every monoid map to an abelian group.

*True by definition.* MSC 20M14 (Commutative semigroups), 18A40. arXiv math.RA, math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The group completion of a commutative monoid M is an abelian group K(M) with a monoid map i: M → K(M). Every monoid map from M to an abelian group must factor through i by a unique group homomorphism.

**Problem.** The group completion of M ⊕ N is naturally isomorphic to K(M) ⊕ K(N).

**How the definition helps.** K(M) ⊕ K(N) has the universal property of the completion of M ⊕ N, so the two are naturally isomorphic (our own). A monoid map from M ⊕ N to an abelian group is one map from each summand, and each extends uniquely to its completion (our own).

**nLab:** [Grothendieck group](https://ncatlab.org/nlab/show/Grothendieck+group). It says: “The forgetful functor U: Ab → CMon from the category Ab to the category CMon has a left adjoint F (the corresponding free functor), the group completion functor”

**Wikipedia:** [Grothendieck group](https://en.wikipedia.org/wiki/Grothendieck_group). It says: “one thus obtains a functor from the category of commutative monoids to the category of abelian groups which sends the commutative monoid M to its Grothendieck group K. This functor is left adjoint to the forgetful functor”

**Sources:** none listed.

### Naming the inverse operation makes inverse semigroups a variety

**Remember:** An inverse semigroup gives each x a unique x⁻¹ with xx⁻¹x = x and x⁻¹xx⁻¹ = x⁻¹, or a unary x⁻¹ obeying xx⁻¹x = x, (x⁻¹)⁻¹ = x, (xy)⁻¹ = y⁻¹x⁻¹, and xx⁻¹yy⁻¹ = yy⁻¹xx⁻¹.

*True by definition. Confidence: medium.* MSC 20M18 (Inverse semigroups), 08B20. arXiv math.GR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** An inverse semigroup is a semigroup in which each element x has a unique inverse x⁻¹, with xx⁻¹x = x and x⁻¹xx⁻¹ = x⁻¹. Equivalently, it is a semigroup with a unary operation x ↦ x⁻¹ that satisfies four equations. They are xx⁻¹x = x, (x⁻¹)⁻¹ = x, (xy)⁻¹ = y⁻¹x⁻¹ and xx⁻¹yy⁻¹ = yy⁻¹xx⁻¹.

**Problem.** Inverse semigroups, with inverse as a specified operation, form a variety, a class defined by equations. So free inverse semigroups exist on every nonempty set of generators.

**How the definition helps.** A class defined by equations is closed under quotients, subalgebras and products, so the general free algebra theorem gives free objects (our own). Subalgebras must now be closed under inverse as well as product. The real work is to show that these equations give exactly the semigroups with unique inverses.

**Wikipedia:** [Inverse semigroup](https://en.wikipedia.org/wiki/Inverse_semigroup). It says: “A presentation of the free inverse semigroup on a set X may be obtained by considering the free semigroup with involution, where involution is the taking of the inverse, and then taking the quotient by the Vagner congruence”

**Sources:** none listed.

### Monoid actions as functors form a presheaf topos

**Remember:** Viewing a monoid M as a one-object category with multiplication as composition, left M-actions are functors to sets and action maps are natural transformations.

*True by definition.* MSC 20M30 (Representation of semigroups; actions of semigroups on sets), 18F10. arXiv math.CT, math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** View a monoid M as a one-object category with multiplication as composition. A left M-action is a functor from this category to sets, and a map of actions is a natural transformation.

**Problem.** The category of left actions of any monoid M on sets is a Grothendieck topos. This means it is equivalent to a category of sheaves on a small category with a notion of covering.

**How the definition helps.** A functor from the one-object category M to sets is a presheaf on its opposite, so M-actions with their maps form a presheaf category (our own). Presheaves on any small category form a Grothendieck topos (our own).

**nLab:** [action](https://ncatlab.org/nlab/show/action), [category](https://ncatlab.org/nlab/show/category). It says: “The category of actions of M in C is then defined to be the functor category C<sup>(𝐁M)</sup>. When C is Set this is called MSet.”

**Wikipedia:** [Monoid](https://en.wikipedia.org/wiki/Monoid). It says: “A monoid is, essentially, the same thing as a category with a single object.”

**Sources:** none listed.

### The syntactic congruence makes its monoid divide every recognizer

**Remember:** Syntactic congruence for L sets u \~ v when xuy ∈ L ⇔ xvy ∈ L for all words x, y, and the free monoid modulo \~ is the syntactic monoid.

*True by definition.* MSC 20M35 (Semigroups in automata theory, linguistics, etc.), 68Q70. arXiv cs.FL, math.GR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Two words u and v are syntactically congruent for a language L if xuy ∈ L exactly when xvy ∈ L, for all words x and y. The syntactic monoid of L is the free monoid divided by this congruence. A monoid N recognizes L if L is the preimage of a subset of N under a homomorphism from the free monoid.

**Problem.** The syntactic monoid of L is a quotient of a submonoid of any monoid that recognizes L. A language therefore has a finite recognizing monoid if and only if its syntactic monoid is finite.

**How the definition helps.** If a monoid recognizes L, words with the same image in it also agree in every context, so they are syntactically congruent (our own). So the image of the free monoid, a submonoid, maps onto the syntactic monoid. The syntactic monoid itself recognizes L, which gives the finiteness equivalence (our own).

**Wikipedia:** [Syntactic monoid](https://en.wikipedia.org/wiki/Syntactic_monoid). It says: “It can be shown that it is the smallest monoid that recognizes S; that is, M(S) recognizes S, and for every monoid N recognizing S, M(S) is a quotient of a submonoid of N.”

**Sources:** none listed.

### Making division an operation turns quasigroups into an equational theory

**Remember:** A quasigroup is a set with multiplication and two divisions /, ∖ obeying (x/y)y = x, (xy)/y = x, x(x∖y) = y, and x∖(xy) = y.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 20N05 (Loops, quasigroups), 08B05. arXiv math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A quasigroup is a set with three binary operations: multiplication, right division / and left division ∖. They satisfy the equations (x/y)y = x, (xy)/y = x, x(x∖y) = y and x∖(xy) = y. So each division undoes multiplication on one side.

**Problem.** Quasigroups are exactly the sets with a multiplication for which ax = b and ya = b always have unique solutions x and y. They are defined by equations alone, so quasigroups can be defined inside any category with finite products.

**How the definition helps.** The equations make left and right multiplication by any a invertible, with the divisions as inverses (our own). So ax = b and ya = b have unique solutions (our own). Conversely, unique solutions determine the divisions (our own). Equations between operations make sense in any category with finite products (our own).

**nLab:** [quasigroup](https://ncatlab.org/nlab/show/quasigroup). It says: “Thus quasigroups are described by a Lawvere theory and can therefore be internalized into any cartesian monoidal category.”

**Sources:**

- [R. H. Bruck, A Survey of Binary Systems, Springer (1958)](https://doi.org/10.1007/978-3-662-35338-7)

### Cores and weights of multipartitions classify blocks of Ariki–Koike algebras

**Remember:** For e ≥ 2, stripping all e-rim hooks from a multipartition's Uglov-merged partition leaves the e-core, and the number stripped is its e-weight.

*Makes the theorem clean to state or prove.* MSC 20C08 (Hecke algebras and their representations), 05E10. arXiv math.RT, math.CO. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For e ≥ 2, the Uglov map turns a multipartition, a tuple of partitions, and its multicharge, one integer per partition, into a single partition. Strip rim hooks of e boxes from that partition until no more can be stripped. The e-core is what remains, and the e-weight is the number of hooks stripped.

**Problem.** For an Ariki–Koike algebra whose quantum parameter has finite order e ≥ 2, two multipartitions label modules in the same block exactly when their e-cores and e-weights agree. A block is an indecomposable two-sided summand of the algebra.

**How the definition helps.** Because the Uglov map turns the charged data into one partition, ordinary rim-hook removal gives both invariants (our own). The paper's block classification then shows that these invariants agree exactly on blocks.

**Paper or page:** [Cores and weights of multipartitions and blocks of Ariki-Koike algebras](https://arxiv.org/abs/2408.10626v3). It says: “We do not place any restriction on the multicharge for these definitions. We show how these definitions lead to the definition of the e-core and the e-weight of a block”

**Sources:**

- [Yanbo Li, Kai Meng Tan, Cores and weights of multipartitions and blocks of Ariki-Koike algebras, arXiv:2408.10626 (2025)](https://arxiv.org/abs/2408.10626v3)

### Soergel bimodules turn the quadratic relation of the Hecke algebra into a splitting of bimodules

**Remember:** Soergel bimodules are direct summands of sums of shifts of R-tensor powers of R and reflection-invariant products R ⊗ R shifted down by 1.

*True by definition. Confidence: medium.* MSC 20C08 (Hecke algebras and their representations), 20F55, 18N25. arXiv math.RT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Take S₂ = {1, s}. Let R = ℝ\[x\] with x in degree 2, let s send x to −x, and let R₀ = ℝ\[x²\] be the invariants. Let B be the graded R-bimodule R ⊗ R, tensored over R₀, with the grading moved down by 1. Soergel bimodules are the direct summands of direct sums of shifts of R, B, B ⊗ B, … (tensor over R). For a Coxeter group W, R is the polynomial ring of a representation and there is one such B for each simple reflection. The Hecke algebra of S₂ has basis 1, H over ℤ\[v, v⁻¹\], with H·H = (v⁻¹ − v)H + 1.

**Problem.** In the Hecke algebra of S₂, b = H + v satisfies b·b = (v + v⁻¹)b, and for bimodules B ⊗ B ≅ B(1) ⊕ B(−1), where (1) moves the grading down by 1. Soergel's theorem: let W act faithfully on a finite-dimensional space over an infinite field of characteristic not 2, with exactly the reflections fixing a hyperplane. Then the indecomposable Soergel bimodules, up to shift, match the elements of W, and their classes form a ring isomorphic to the Hecke algebra.

**How the definition helps.** Over R₀ the ring R is free with basis 1 and x, in degrees 0 and 2. So B ⊗ B splits into two copies of R ⊗ R, and a count of degrees gives B(1) ⊕ B(−1) (our own computation). In the Hecke algebra, b·b = H·H + 2vH + v² = (v + v⁻¹)b. The indecomposables R and B match the basis 1, b. The work is Soergel's classification for a general W.

**Paper or page:** [Diagrammatics for Soergel categories](https://arxiv.org/abs/0902.4700). It says: “The monoidal category of Soergel bimodules can be thought of as a categorification of the Hecke algebra of a finite Weyl group.”

**Sources:**

- [W. Soergel, Kazhdan–Lusztig-Polynome und unzerlegbare Bimoduln über Polynomringen, Journal of the Institute of Mathematics of Jussieu 6 (2007) 501–525](https://doi.org/10.1017/S1474748007000023)
- [B. Elias and G. Williamson, The Hodge theory of Soergel bimodules, Annals of Mathematics 180 (2014) 1089–1136](https://doi.org/10.4007/annals.2014.180.3.6)

### Equal traces of powers detect representations agreeing on a finite-index subgroup

**Remember:** The m-power character of ρ is g ↦ tr(ρ(gᵐ)), and two representations are potentially equivalent when they are isomorphic on a finite-index subgroup.

*Makes the theorem clean to state or prove.* MSC 20C15 (Ordinary representations and characters), 11F80. arXiv math.NT, math.RT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The m-power character of a representation ρ is g ↦ tr(ρ(gᵐ)), which reads ρ only on m-th powers. Two representations are potentially equivalent if their restrictions to some finite-index subgroup are isomorphic.

**Problem.** Let ρ₁ and ρ₂ be semisimple representations, direct sums of irreducibles, of a group into GLₙ(F), with F a field of characteristic zero. They are potentially equivalent exactly when their m-power characters agree for some positive integer m.

**How the definition helps.** If the representations agree on a finite-index subgroup, they agree on its normal core N, which also has finite index (our own). With m the index of N, every gᵐ lies in N, so the m-power characters agree (our own). The paper's potential-equivalence theorem gives the converse.

**Paper or page:** [Finiteness theorems for potentially equivalent Galois representations: extension of Faltings' finiteness criteria](https://arxiv.org/abs/2012.15598v2). It says: “potential equivalence of a representation ρ is determined by an equality of an m-power character g ↦ Tr(ρ(gᵐ)) for some natural number m”

**Sources:**

- [Plawan Das, C. S. Rajan, Finiteness theorems for potentially equivalent Galois representations: extension of Faltings' finiteness criteria, arXiv:2012.15598v2 (2021)](https://arxiv.org/abs/2012.15598v2)

### Killing projectives turns the spectrum into Proj of group cohomology

**Remember:** For a finite group G and field k, the stable module category stmod kG takes finitely generated kG-modules with maps modulo those factoring through projectives.

*Makes the theorem clean to state or prove.* MSC 20C20 (Modular representations and characters), 20J06, 18G80. arXiv math.RT, math.CT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let G be a finite group and k a field. The stable module category stmod kG has the finitely generated kG-modules as objects. Its maps are the module maps modulo those that factor through a projective module, so projective modules become zero.

**Problem.** Let G be a finite group, k a field of characteristic p, and Spc the Balmer spectrum of prime thick tensor ideals. Then Spc(Dᵇ(mod kG)) is homeomorphic to the homogeneous spectrum Specʰ H\*(G,k), and Spc(stmod kG) is homeomorphic to Proj H\*(G,k).

**How the definition helps.** Killing projectives removes exactly the support at the irrelevant ideal of positive degree, so Specʰ H\*(G,k) shrinks to Proj H\*(G,k). Rickard's theorem identifies stmod kG with the bounded derived category modulo perfect complexes, which have support at that point (our own). The derived spectrum comparison gives Specʰ H\*(G,k), and tensor triangular localization removes the point (our own).

**Paper or page:** [The Balmer spectrum of certain Deligne-Mumford stacks](https://arxiv.org/abs/2101.01446), [Lattices over finite group schemes and stratification](https://arxiv.org/abs/2307.16271). It says: “The category Perf(AG) of perfect complexes of AG-modules is a thick tensor ideal in Dᵇ(AG)<sub>A</sub>-perf.”

**Sources:**

- [Dave Benson, Jon F. Carlson and Jeremy Rickard, Thick subcategories of the stable module category, Fund. Math. 153 (1997) 59–80](https://doi.org/10.4064/fm-153-1-59-80)
- [Paul Balmer, The spectrum of prime ideals in tensor triangulated categories, J. Reine Angew. Math. 588 (2005) 149–168](https://doi.org/10.1515/crll.2005.2005.588.149)

### Measuring rank by Euler characteristic makes Hanna Neumann's bound a count over vertices

**Remember:** For nontrivial finitely generated H in a free group, trimming hanging trees gives core graph Γ<sub>H</sub>, and reduced rank rank(H) − 1 = −χ(Γ<sub>H</sub>) = Σ<sub>v</sub> (deg v − 2)/2.

*True by definition. Confidence: medium.* MSC 20E05 (Free nonabelian groups), 20E07, 05C25. arXiv math.GR. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The core graph Γ<sub>H</sub> of a nontrivial finitely generated subgroup H of a free group is its Stallings graph with the hanging trees removed, so every vertex has degree at least 2. The reduced rank of H is rank(H) − 1, and it equals minus the Euler characteristic of Γ<sub>H</sub>, which is the sum over the vertices v of (deg v − 2)/2.

**Problem.** (Hanna Neumann, 1957) If H and K are nontrivial finitely generated subgroups of a free group, then rank(H ∩ K) − 1 ≤ 2(rank(H) − 1)(rank(K) − 1).

**How the definition helps.** Reduced rank is a sum over vertices, so the bound can be checked one vertex at a time. In the product of Γ<sub>H</sub> and Γ<sub>K</sub>, a vertex (u, v) has degree at most min(deg u, deg v), and min(a, b) − 2 ≤ (a − 2)(b − 2) for integers a, b ≥ 2, so the sum of (deg − 2)/2 over the vertices of degree at least 2 is at most 2(rank(H) − 1)(rank(K) − 1) (our own). The core graph of H ∩ K is a part of this product, and its vertices are among these, which gives the bound (our own). The work moves into identifying that part of the product with H ∩ K; removing the factor 2 needed the 2011 proofs of Friedman and of Mineyev.

**Wikipedia:** [Hanna Neumann conjecture](https://en.wikipedia.org/wiki/Hanna_Neumann_conjecture). It says: “As most other approaches to the Hanna Neumann conjecture, Tardos used the technique of Stallings subgroup graphs”

**Sources:**

- [H. Neumann, On the intersection of finitely generated free groups. Addendum, Publicationes Mathematicae Debrecen 5 (1957), 128](https://doi.org/10.5486/PMD.1957.5.1-2.14)
- [J. R. Stallings, Topology of finite graphs, Inventiones Mathematicae 71 (1983), 551–565](https://doi.org/10.1007/BF02095993)

### Uniform trees have uniform lattices by deck transformations

**Remember:** A uniform tree is a locally finite tree that universally covers a finite graph, and a uniform lattice in Aut(X) is a discrete subgroup with finite quotient graph.

*True by definition.* MSC 20E08 (Groups acting on trees), 22D05. arXiv math.GR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A uniform tree is a locally finite tree that is the universal cover of a finite graph. A uniform lattice in the locally compact group Aut(X) of automorphisms of a tree X is a discrete subgroup with a finite quotient graph.

**Problem.** For a locally finite tree X, the group Aut(X) contains a uniform lattice exactly when X is a uniform tree. Both conditions hold exactly when Aut(X) is unimodular, which means that its left Haar measure is also right invariant, and has finitely many orbits on X (Bass–Kulkarni).

**How the definition helps.** If X is the universal cover of a finite graph Y, the deck group π<sub>1</sub>(Y) acts freely on X with quotient Y, so it is discrete with a finite quotient: a uniform lattice by definition (our own). Conversely, a uniform lattice has a free subgroup of finite index that acts freely, and X is the universal cover of the finite quotient graph of that subgroup (our own). A group with a lattice is unimodular, so that condition also follows. The work goes into the converse of Bass and Kulkarni, which builds a uniform lattice from a unimodular group with a finite quotient.

**Wikipedia:** [Uniform tree](https://en.wikipedia.org/wiki/Uniform_tree), [Lattice (discrete subgroup)](https://en.wikipedia.org/wiki/Lattice_%28discrete_subgroup%29). It says: “a uniform tree is a locally finite tree which is the universal cover of a finite graph.”

**Sources:**

- [H. Bass and R. Kulkarni, Uniform tree lattices, Journal of the American Mathematical Society 3 (1990), 843–902](https://doi.org/10.1090/S0894-0347-1990-1065928-2)

### Strong completeness forces continuity

**Remember:** A profinite group, an inverse limit of finite groups, is strongly complete when every finite-index subgroup is open.

*True by definition.* MSC 20E18 (Limits, profinite groups). arXiv math.GR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A profinite group, an inverse limit of finite groups, is strongly complete if every subgroup of finite index is open.

**Problem.** Every abstract homomorphism from a strongly complete profinite group to a profinite group is continuous. This covers every topologically finitely generated source, one with a finitely generated dense subgroup.

**How the definition helps.** The preimage of an open normal subgroup of the target has finite index, so it is open by strong completeness (our own). These subgroups form a neighbourhood basis of the identity, which gives continuity (our own). The Nikolov–Segal theorem makes every topologically finitely generated profinite group strongly complete.

**nLab:** [profinite group](https://ncatlab.org/nlab/show/profinite+group). It says: “A finite index subgroup of a profinite group is not necessarily open.”

**Paper or page:** [Groups of finite type: classification and structural properties](https://arxiv.org/abs/2509.03927v1). It says: “Every topologically finitely generated profinite group is strongly complete.”

**Sources:**

- [N. Nikolov and D. Segal, On finitely generated profinite groups, I, 2007](https://doi.org/10.4007/annals.2007.165.171)

### Fully residually free groups inherit commutative transitivity from free groups

**Remember:** A finitely generated group is fully residually free when every finite subset is mapped injectively into a free group by some homomorphism.

*Rules out counterexamples.* MSC 20E26 (Residual properties and generalizations; residually finite groups), 20E05, 20F65. arXiv math.GR. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** A finitely generated group G is fully residually free if for every finite subset B of G there is a homomorphism from G to a free group that is injective on B. It is residually free if this holds for every subset B with two elements. The fully residually free groups are exactly the limit groups.

**Problem.** Every fully residually free group is commutative-transitive: if b ≠ 1 commutes with a and with c, then a commutes with c. Residually free groups can fail this: in F<sub>2</sub> × ℤ the generator of ℤ commutes with two elements of F<sub>2</sub> that do not commute, so F<sub>2</sub> × ℤ is residually free but not fully residually free.

**How the definition helps.** The word 'fully' is what the proof needs, because the law involves several elements at once. Take a homomorphism f to a free group that is injective on {1, b, aca<sup>-1</sup>c<sup>-1</sup>}; then f(b) ≠ 1 commutes with f(a) and f(c), and the centralizer of a nontrivial element of a free group is cyclic, so f(a) and f(c) commute and therefore a and c commute (our own). The same argument carries every universal sentence that holds in all free groups to G (our own). The work moves into the facts about free groups, and into the theorem that these groups are exactly the limit groups.

**Wikipedia:** [Limit group](https://en.wikipedia.org/wiki/Limit_group). It says: “Limit groups are commutative-transitive and satisfy the CSA property”

**Sources:**

- [B. Baumslag, Residually free groups, Proceedings of the London Mathematical Society 17 (1967), 402–418](https://doi.org/10.1112/plms/s3-17.3.402)
- [V. N. Remeslennikov, ∃-free groups, Siberian Mathematical Journal 30 (1989), 998–1001](https://doi.org/10.1007/bf00970922)

### The fully residually free definition makes finitely generated subgroups of limit groups limit groups

**Remember:** A limit group is a finitely generated F<sub>n</sub>/N whose N holds elements in all large-i kernels onto a fixed free group, equivalently fully residually free.

*True by definition.* MSC 20E26 (Residual properties and generalizations; residually finite groups), 20F65, 20E05. arXiv math.GR. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A limit group is a finitely generated group F<sub>n</sub>/N in which N is a limit of kernels N<sub>i</sub> of homomorphisms from F<sub>n</sub> onto a fixed free group; this means that each element of F<sub>n</sub> lies in N exactly when it lies in N<sub>i</sub> for all large i. Equivalently, it is a finitely generated group G that is fully residually free: for every finite subset B of G, some homomorphism from G to a free group is injective on B.

**Problem.** Every finitely generated subgroup of a limit group is a limit group.

**How the definition helps.** With the fully residually free definition the proof is a restriction: a homomorphism from G that is injective on a finite subset B of a subgroup H is still injective on B when restricted to H. With the definition by limits, one must choose generators of H, build new approximating maps and use that subgroups of free groups are free. The work moves into the equivalence of the two definitions, whose harder direction, from limits to fully residually free, is in the work of Sela and of Champetier and Guirardel.

**Wikipedia:** [Limit group](https://en.wikipedia.org/wiki/Limit_group). It says: “Any finitely generated subgroup of a limit group is itself a limit group”

**Sources:**

- [C. Champetier and V. Guirardel, Limit groups as limits of free groups, Israel Journal of Mathematics 146 (2005), 1–75](https://doi.org/10.1007/BF02773526)
- [Z. Sela, Diophantine geometry over groups I: Makanin–Razborov diagrams, Publications Mathématiques de l'IHÉS 93 (2001), 31–105](https://doi.org/10.1007/s10240-001-8188-y)

### No cancellation in iterates makes train track lengths grow by powers of the transition matrix

**Remember:** A train track map sends vertices to vertices and edges to edge paths on a finite graph with no backtracking in any f<sup>n</sup>(e), and matrix M counts f(e<sub>j</sub>) crossing e<sub>i</sub>.

*True by definition.* MSC 20E36 (Automorphisms of infinite groups), 20F65, 37E25. arXiv math.GR, math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A train track map is a map f from a finite graph Γ to itself that sends vertices to vertices and edges to edge paths, such that for every edge e and every n ≥ 1 the path f<sup>n</sup>(e) has no backtracking (no subpath h h<sup>-1</sup>). Its transition matrix M has entry m<sub>ij</sub> equal to the number of times f(e<sub>j</sub>) crosses e<sub>i</sub>.

**Problem.** For a train track map f with transition matrix M, the reduced edge path f<sup>n</sup>(e<sub>j</sub>) has exactly as many edges as the j-th column sum of M<sup>n</sup>. So when M is irreducible, these lengths grow like λ<sup>n</sup>, where λ is the Perron–Frobenius eigenvalue of M.

**How the definition helps.** Because f<sup>n</sup>(e) has no backtracking, it is already reduced, and f<sup>n</sup>(e) = f<sup>n−1</sup>(f(e)) is the concatenation of the paths f<sup>n−1</sup> of the edges of f(e), so the edge counts multiply as matrices (our own). For a general topological representative, cancellation between consecutive images breaks this count (our own). The work moves into the Bestvina–Handel theorem that every irreducible outer automorphism of F<sub>k</sub> has a train track representative, which makes λ the growth rate of the automorphism.

**Wikipedia:** [Train track map](https://en.wikipedia.org/wiki/Train_track_map). It says: “Train tracks are particularly useful since they allow to understand long-term growth (in terms of length) and cancellation behavior for large iterates of an automorphism”

**Sources:**

- [M. Bestvina and M. Handel, Train tracks and automorphisms of free groups, Annals of Mathematics 135 (1992), 1–51](https://doi.org/10.2307/2946562)

### Relators without powers give local indicability

**Remember:** A one-relator group comes from free generators and one relator word, and the relator is a proper power when it equals uᵏ with k ≥ 2 in the free group.

*Rules out counterexamples.* MSC 20F05 (Generators, relations, and presentations of groups). arXiv math.GR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A one-relator group is given by free generators and one word set equal to the identity. The relator is a proper power if it equals, in the free group, a power uᵏ with k ≥ 2.

**Problem.** A group with a single nontrivial relator that is not a proper power is locally indicable. This means every nontrivial finitely generated subgroup maps onto ℤ.

**How the definition helps.** A relator uᵏ with k ≥ 2 gives the element u finite order, and a nontrivial finite subgroup cannot map onto ℤ (our own). For example, ⟨a \| a²⟩ is a nontrivial finite group (our own). When the relator is not a proper power, the Brodskii–Howie theorem proves local indicability.

**Paper or page:** [The theory of one-relator groups: history and recent progress](https://arxiv.org/abs/2501.18306v1). It says: “If X = (Λ, λ) is a one-relator complex with deg(λ) = 1, then π₁(X) is locally indicable.”

**Sources:**

- [James Howie, On locally indicable groups (1982).](https://doi.org/10.1007/bf01214717)

### Small cancellation condition C(4)–T(4) with single-letter pieces is Gromov's link condition

**Remember:** With cyclically reduced relators closed under shifts and inverses, a piece starts two relators, C(4) bars &lt; 4 pieces per relator, and T(4) bars 3-cell vertex rings.

*True by definition. Confidence: medium.* MSC 20F06 (Cancellation theory of groups; application of van Kampen diagrams), 20F67, 57M07. arXiv math.GR, math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Take a presentation with cyclically reduced relators and close the relators under cyclic shifts and inverses. A piece is a word that starts two different relators. The condition C(4) says that no relator is a product of fewer than 4 pieces, and T(4) says that three relator cells never fit together around a vertex: for relators r<sub>1</sub>, r<sub>2</sub>, r<sub>3</sub> with no r<sub>i+1</sub> equal to the inverse of r<sub>i</sub>, one of the products r<sub>1r</sub><sub>2</sub>, r<sub>2r</sub><sub>3</sub>, r<sub>3r</sub><sub>1</sub> has no cancellation.

**Problem.** Let a finite presentation satisfy C(4)–T(4), with every piece of length one, every relator of length at least 4, and no relator a proper power or a cyclic shift of another relator or of its inverse. Then the universal cover of its presentation complex (one vertex, a loop for each generator and a polygon for each relator), with each polygon regular and Euclidean, is a CAT(0) space: its triangles are no fatter than Euclidean ones.

**How the definition helps.** The conditions translate into Gromov's link condition: in the link of the vertex, the graph whose edges are the corners of the polygons, every cycle must have total angle at least 2π. A cycle of 1 or 2 edges would need a relator that is not reduced, a piece of length two or a repeated relator; a cycle of 3 edges is exactly what T(4) forbids; and every corner of a regular polygon with at least 4 sides has angle at least π/2, so every cycle has angle at least 2π (our own). The work moves into Gromov's link condition and the Cartan–Hadamard theorem, which turn this local check into the global CAT(0) property. When every relator has length 4 the cells are squares, which is the case the page states.

**Wikipedia:** [Small cancellation theory](https://en.wikipedia.org/wiki/Small_cancellation_theory). It says: “for such a presentation the universal cover of the presentation complex is a CAT(0) square complex.”

**Sources:**

- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8 (1987).](https://doi.org/10.1007/978-1-4613-9586-7_3)

### Polyhedral descriptions of rational sets give rational growth in virtually abelian groups

**Remember:** A set in a finitely generated virtually abelian group is coset-wise polyhedral if each finite-index ℤ<sup>n</sup> coset is a finite union of ℤ-linear equation, inequality, and congruence sets.

*Makes the theorem clean to state or prove.* MSC 20F10 (Word problems, other decision problems, connections with logic and automata (group-theoretic aspects)), 20F69, 68Q45. arXiv math.GR, cs.FL. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** In a finitely generated virtually abelian group, fix a free abelian subgroup of finite index with a basis, and choose coset representatives. A subset is coset-wise polyhedral if, in each coset, its lattice coordinates form a finite union of sets cut out by finitely many integer-linear equations, inequalities and congruences.

**Problem.** In a finitely generated virtually abelian group, the rational subsets, the images of regular languages over the generators, are exactly the coset-wise polyhedral ones. For every finite generating set, each has a rational growth series, the power series counting its elements by word length.

**How the definition helps.** Lattice coordinates count each element once, even when several accepted words represent it, so counting becomes counting lattice points in polyhedral sets (our own). The paper's equivalence theorem gives the polyhedral description, and its rational growth theorem controls word length in these coordinates (our own).

**Paper or page:** [Rational sets in virtually abelian groups: languages and growth](https://arxiv.org/abs/2205.05621v2), [Rational sets in virtually abelian groups: languages and growth](https://arxiv.org/abs/2205.05621v2). It says: “We prove equivalences between the structures used in the literature, and establish the rationality of important classes of sets in G”

**Sources:**

- [Laura Ciobanu, Alex Evetts, Rational sets in virtually abelian groups: languages and growth, arXiv:2205.05621v2 (2023)](https://arxiv.org/abs/2205.05621v2)

### Treating the word problem as a language lets Muller and Schupp characterize virtually free groups

**Remember:** For finite generating set X of G, the word problem W(G, X) is words in X and X<sup>-1</sup> equaling 1, and a language is context-free when a one-stack finite automaton recognizes it.

*Makes the theorem clean to state or prove.* MSC 20F10 (Word problems, other decision problems, connections with logic and automata (group-theoretic aspects)), 68Q45, 20E08. arXiv math.GR, cs.FL. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The word problem of a group G with finite generating set X is the formal language W(G, X) of words in X and X<sup>-1</sup> that equal the identity. A language is context-free when a pushdown automaton (a finite automaton with one stack) recognizes it.

**Problem.** Muller–Schupp theorem: a finitely generated group has context-free word problem if and only if it has a free subgroup of finite index. The property does not depend on the finite generating set.

**How the definition helps.** The statement compares a group-theoretic class with a class of languages, so it needs the word problem as a language before it can be written. For a free group a stack does the free cancellation, and a finite-index free subgroup adds only finite bookkeeping (our own). The work moves into the converse: the grammar gives a bound on triangulations of loops in the Cayley graph, then Stallings' theorem on ends and Dunwoody's accessibility give a splitting into finite groups.

**Wikipedia:** [Muller–Schupp theorem](https://en.wikipedia.org/wiki/Muller%E2%80%93Schupp_theorem). It says: “states that a finitely generated group G has context-free word problem if and only if G is virtually free.”

**Sources:**

- [David E. Muller and Paul E. Schupp, Groups, the theory of ends, and context-free languages, Journal of Computer and System Sciences 26 (1983).](https://doi.org/10.1016/0022-0000(83)90003-X)

### Measuring nilpotence against the whole brace makes nilpotent ideals closed under sums

**Remember:** An ideal I of a brace B is B-centrally nilpotent when a finite ideal chain from 0 to I has each factor K/J central in B/J, so a∘b = a+b = b+a = b∘a for all b ∈ B/J.

*Rules out counterexamples.* MSC 20F18 (Nilpotent groups), 16T25. arXiv math.GR, math.QA. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** A brace B is a set with two group operations + and ∘ linked by a distributive law. An ideal I of B is B-centrally nilpotent if a finite chain of ideals of B from 0 to I has each factor K/J central in B/J. Central means that each a in K/J satisfies a∘b = a+b = b+a = b∘a for every b in B/J.

**Problem.** Let I and J be B-centrally nilpotent ideals of a brace B, of classes n and m. Then I + J is B-centrally nilpotent, of class at most n + m.

**How the definition helps.** Centrality against all of B also covers the elements of the other ideal, which lets two such chains be combined (our own). The paper's sum theorem gives the class bound n + m. Example B shows why testing each ideal only inside itself is not enough.

**Paper or page:** [Central nilpotency of left skew braces and solutions of the Yang-Baxter equation](https://arxiv.org/abs/2310.07474v2), [Central nilpotency of left skew braces and solutions of the Yang-Baxter equation](https://arxiv.org/abs/2310.07474v2). It says: “the product of centrally nilpotent ideals need not be centrally nilpotent (Example B), a rather peculiar fact. To cope with these examples, we introduce a special type of nilpotent ideal”

**Sources:**

- [Adolfo Ballester-Bolinches, Ramón Esteban-Romero, Maria Ferrara, Vicent Pérez-Calabuig, Marco Trombetti, Central nilpotency of left skew braces and solutions of the Yang-Baxter equation, Pacific J. Math. 335 (2025) 1-32](https://arxiv.org/abs/2310.07474v2)

### Skew bracoids extend the skew brace correspondence to non-Galois separable extensions

**Remember:** A skew bracoid consists of groups G and N with a transitive G-action on N satisfying g·(xy) = (g·x)(g·1)⁻¹(g·y) for all g ∈ G and x, y ∈ N.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 20F29 (Representations of groups as automorphism groups of algebraic systems), 16T05, 12F10. arXiv math.GR, math.RA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A skew bracoid is a pair of groups G and N with a transitive action of G on the set N. The action must satisfy g·(xy) = (g·x)(g·1)⁻¹(g·y) for all g ∈ G and x, y ∈ N. Unlike for a skew brace, the action may have nontrivial stabilizers, so N can be a coset space G/H (our own).

**Problem.** Let G be the Galois group of the Galois closure of a finite separable extension L/K, and H the subgroup fixing L. Hopf–Galois structures on L/K correspond to group structures on G/H with identity H that make the natural G-action a skew bracoid.

**How the definition helps.** The Galois group acts on G/H with stabilizer H, which a skew bracoid allows (our own). Greither–Pareigis identifies Hopf–Galois structures with regular permutation groups on G/H normalized by G. Taking H as the identity turns each such group into a compatible group structure on G/H (our own).

**Paper or page:** [Skew bracoids](https://arxiv.org/abs/2305.15848v1). It says: “finite skew bracoids correspond with Hopf-Galois structures on finite separable extensions of fields, generalizing the existing connection between finite skew braces and Hopf-Galois structures on finite Galois extensions.”

**Sources:**

- [Isabel Martin-Lyons, Paul J. Truman, Skew bracoids, arXiv:2305.15848v1 (2023)](https://arxiv.org/abs/2305.15848v1)

### A Garside element makes every element of a Garside group a fraction with a power of Δ below

**Remember:** Garside groups are fraction groups of finitely generated cancellative monoids with bounded factorization length, lattice divisibility, and Δ with equal generating left/right divisors.

*True by definition. Confidence: medium.* MSC 20F36 (Braid groups; Artin groups), 20F10, 20M05. arXiv math.GR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Garside monoid M is a finitely generated cancellative monoid in which the factorizations of each element into generators have bounded length, left and right divisibility are lattice orders, and there is a Garside element Δ: the left divisors and the right divisors of Δ form the same set, and this set generates M. A Garside group is the group of fractions of a Garside monoid; braid groups and Artin groups of spherical type are examples.

**Problem.** In a Garside group with Garside element Δ, every element can be written as Δ<sup>-k</sup>x with k ≥ 0 and x in the monoid M. So the word problem of the group reduces to the word problem of M, which the greedy normal form solves.

**How the definition helps.** Each divisor a of Δ, with Δ = ab, has a<sup>-1</sup> = bΔ<sup>-1</sup>, and the divisors generate M, so every element of the group is a product of elements of M and copies of Δ<sup>-1</sup> (our own). If Δ = de then e is also a left divisor, Δ = ef, and so dΔ = Δf; hence conjugation by Δ permutes the finite set of divisors and maps M onto M, and one can move every Δ<sup>-1</sup> to the left (our own). The work went into proving that given monoids are Garside monoids (Garside for braids, then Brieskorn–Saito and Deligne for Artin groups of spherical type) and into the normal form.

**Wikipedia:** [Garside element](https://en.wikipedia.org/wiki/Garside_element), [Artin–Tits group](https://en.wikipedia.org/wiki/Artin%E2%80%93Tits_group). It says: “A Garside group is biautomatic and hence has solvable word problem and conjugacy problem.”

**Sources:**

- [P. Dehornoy and L. Paris, Gaussian groups and Garside groups, two generalisations of Artin groups, Proceedings of the London Mathematical Society (3) 79 (1999), 569–604](https://doi.org/10.1112/S0024611599012071)
- [F. A. Garside, The braid group and other groups, Quarterly Journal of Mathematics 20 (1969), 235–254](https://doi.org/10.1093/qmath/20.1.235)

### Equal left and right divisors make a power of the Garside element central

**Remember:** A Garside element Δ has equal generating left and right divisors, and a Garside monoid adds finite generation, cancellation, bounded factorization length, and lattice divisibility.

*True by definition. Confidence: medium.* MSC 20F36 (Braid groups; Artin groups), 20M05. arXiv math.GR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An element Δ of a monoid M is a Garside element if its left divisors and its right divisors form the same set and this set generates M. A Garside monoid is a finitely generated cancellative monoid with a Garside element in which factorizations have bounded length and left and right divisibility are lattice orders; its group of fractions is a Garside group.

**Problem.** In every Garside group, some positive power of the Garside element Δ is central. In the braid group on n strands, where Δ is the half twist, Δ<sup>2</sup> is central.

**How the definition helps.** If Δ = de then e is also a left divisor, Δ = ef, and so Δ<sup>-1</sup>dΔ = f is again a divisor; conjugation by Δ is therefore an injective map from the finite set of divisors of Δ to itself, that is, a permutation (our own). If this permutation has order r, then conjugation by Δ<sup>r</sup> fixes a generating set, so Δ<sup>r</sup> is central (our own). For braids, conjugation by the half twist exchanges the generators σ<sub>i</sub> and σ<sub>n−i</sub>, so r is 1 or 2 (our own). The work went into proving that a given monoid, such as the monoid of positive braids, is a Garside monoid with this Δ.

**Wikipedia:** [Garside element](https://en.wikipedia.org/wiki/Garside_element). It says: “Examples of such groups include braid groups and, more generally, Artin groups of finite Coxeter type.”

**Sources:**

- [F. A. Garside, The braid group and other groups, Quarterly Journal of Mathematics 20 (1969), 235–254](https://doi.org/10.1093/qmath/20.1.235)
- [P. Dehornoy and L. Paris, Gaussian groups and Garside groups, two generalisations of Artin groups, Proceedings of the London Mathematical Society (3) 79 (1999), 569–604](https://doi.org/10.1112/S0024611599012071)

### The free restricted Burnside group turns bounded orders into the finiteness of one group

**Remember:** The free restricted Burnside group B<sub>0</sub>(m, n) quotients the largest m-generator group B(m, n) satisfying x<sup>n</sup> = 1 by the intersection of all finite-index normal subgroups.

*True by definition.* MSC 20F50 (Periodic groups; locally finite groups), 20F05. arXiv math.GR. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** The free Burnside group B(m, n) is the largest group with m generators and exponent n, which means that x<sup>n</sup> = 1 for every element x. The free restricted Burnside group B<sub>0</sub>(m, n) is the quotient of B(m, n) by the intersection of all its normal subgroups of finite index.

**Problem.** Every finite group with m generators and exponent n is a quotient of B<sub>0</sub>(m, n), so the orders of these groups are bounded exactly when B<sub>0</sub>(m, n) is finite. Zelmanov proved that B<sub>0</sub>(m, n) is finite for all m and n, which solves the restricted Burnside problem.

**How the definition helps.** Each finite group with m generators and exponent n is B(m, n)/N with N of finite index, and N contains the intersection, so the group is a quotient of B<sub>0</sub>(m, n). So a bound on infinitely many groups becomes the finiteness of one group. The work moves into Zelmanov's proof, through Lie algebras, that B<sub>0</sub>(m, n) is finite for prime-power n, and into the Hall–Higman reduction of general n to prime powers, which also uses the classification of finite simple groups (our own).

**Wikipedia:** [Burnside problem](https://en.wikipedia.org/wiki/Burnside_problem). It says: “Every finite group of exponent n with m generators is isomorphic to B(m,n)/N where N is a normal subgroup of B(m,n) with finite index.”

**Sources:**

- [E. I. Zel'manov, Solution of the restricted Burnside problem for groups of odd exponent, Mathematics of the USSR-Izvestiya 36 (1991).](https://doi.org/10.1070/im1991v036n01abeh001946)

### Defining convergence groups by proper actions on triples makes 'convergence groups on the circle are Fuchsian' statable

**Remember:** A group Γ acting by homeomorphisms on a compact metrizable space M is a convergence group if it acts properly discontinuously on the space Θ(M) of distinct triples in M.

*Makes the theorem clean to state or prove.* MSC 20F65 (Geometric group theory), 30F35, 37E10. arXiv math.GR, math.GT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A group Γ acting by homeomorphisms on a compact metrizable space M is a convergence group if every sequence of distinct elements has a subsequence that converges, uniformly on compact sets away from one point a, to a constant map with value b. Equivalently, Γ acts properly discontinuously on the space Θ(M) of triples of distinct points of M.

**Problem.** A group of homeomorphisms of the circle is a convergence group exactly when a homeomorphism of the circle conjugates it to a discrete group of isometries of the hyperbolic plane, acting on the boundary circle (Tukia, Gabai, Casson–Jungreis).

**How the definition helps.** The condition uses only the topology of M, so it is unchanged by conjugation by a homeomorphism, and the theorem says that it captures the discrete groups of isometries exactly (our own). One direction is by definition: the isometry group of the hyperbolic plane acts simply transitively on triples of distinct boundary points, so a subgroup acts properly discontinuously on triples exactly when it is discrete (our own). The work goes into the converse, which Tukia proved in most cases and Gabai and, independently, Casson and Jungreis completed.

**Wikipedia:** [Convergence group](https://en.wikipedia.org/wiki/Convergence_group). It says: “Then this action is a discrete convergence action if and only if the induced action of Γ on Θ(M) is properly discontinuous.”

**Sources:**

- [F. W. Gehring and G. J. Martin, Discrete quasiconformal groups I, Proceedings of the London Mathematical Society 55 (1987), 331–358](https://doi.org/10.1093/plms/s3-55_2.331)
- [D. Gabai, Convergence groups are Fuchsian groups, Annals of Mathematics 136 (1992), 447 onward](https://doi.org/10.2307/2946597)
- [A. Casson and D. Jungreis, Convergence groups and Seifert fibered 3-manifolds, Inventiones Mathematicae 118 (1994), 441–456](https://doi.org/10.1007/BF01231540)

### Dual cube complexes make every action on walls an action on a CAT(0) cube complex

**Remember:** Wallspaces split Y by walls, finitely many per pair; dual cube complex vertices pick pairwise-intersecting halfspaces differing finitely from a point, with 1-wall edges filling cubes.

*True by definition. Confidence: medium.* MSC 20F65 (Geometric group theory), 20F67, 57M07. arXiv math.GR. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A wallspace is a set Y with a family of walls, each a partition of Y into two halfspaces, such that only finitely many walls separate any two points. A vertex of its dual cube complex is a choice of one halfspace from every wall such that any two chosen halfspaces intersect and the choice differs on only finitely many walls from the halfspaces that contain some point of Y. Two vertices span an edge when they differ on exactly one wall, and a cube is added wherever its edges are present.

**Problem.** If a group acts on a wallspace and maps walls to walls, then it acts by automorphisms on the dual cube complex, which is a CAT(0) cube complex whose hyperplanes correspond to the walls. The edge-path distance between the vertices of two points of Y is the number of walls that separate them.

**How the definition helps.** The vertices are defined from the walls alone, so a map that permutes the walls permutes the vertices, edges and cubes, and each edge of a path changes the choice on one wall (our own). Sageev's theorem uses this construction: for a finitely generated group with a codimension-one subgroup, the translates of a suitable subset of the group, with their complements, are the walls, and the action on the dual complex has no global fixed point. The work went into showing that the dual complex is simply connected with flag vertex links, which is the combinatorial form of CAT(0), and that one can change the separating walls one at a time.

**Wikipedia:** [Cubical complex](https://en.wikipedia.org/wiki/Cubical_complex). It says: “The Sageev construction can be understood as a higher-dimensional generalization of Bass-Serre theory, where the trees are replaced by CAT(0) cube complexes.”

**Sources:**

- [M. Sageev, Ends of group pairs and non-positively curved cube complexes, Proceedings of the London Mathematical Society (3) 71 (1995), 585–617](https://doi.org/10.1112/plms/s3-71.3.585)
- [I. Chatterji and G. Niblo, From wall spaces to CAT(0) cube complexes, International Journal of Algebra and Computation 15 (2005), 875–885](https://doi.org/10.1142/S0218196705002669)

### Equivalence of Dehn functions makes the isoperimetric spectrum a set of numbers

**Remember:** The Dehn function counts max relators for trivial words of length ≤ n, and the isoperimetric spectrum is real α ≥ 1 with Dehn function n<sup>α</sup> up to symmetric C·g(Cn + C) + Cn + C bounds.

*Makes the theorem clean to state or prove.* MSC 20F65 (Geometric group theory), 20F69. arXiv math.GR. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The Dehn function of a finitely presented group gives, for each n, the largest number of relators needed to show that a word of length at most n equals 1. Two functions f and g are equivalent, written f ≈ g, if f(n) ≤ C·g(Cn + C) + Cn + C and g(n) ≤ C·f(Cn + C) + Cn + C for some constant C and all n. The isoperimetric spectrum is the set of real α ≥ 1 such that some finitely presented group has Dehn function ≈ n<sup>α</sup>.

**Problem.** The closure of the isoperimetric spectrum is {1} ∪ \[2, ∞). No finitely presented group has Dehn function equivalent to n<sup>α</sup> with 1 &lt; α &lt; 2 (Gromov, Olshanskii, Bowditch), and the exponents that occur are dense in \[2, ∞) (Brady–Bridson).

**How the definition helps.** The Dehn function itself changes with the presentation, but its equivalence class belongs to the group, and for α, β ≥ 1 the relation n<sup>α</sup> ≈ n<sup>β</sup> holds only when α = β, so the exponent of a group is a well-defined number (our own). The work went into the gap theorem, that a subquadratic isoperimetric inequality forces hyperbolicity and hence a linear one. The rest went into Brady and Bridson's groups with Dehn functions n<sup>2 log<sub>2</sub>(2p/q)</sup> for integers p ≥ q ≥ 1 (our own).

**Wikipedia:** [Dehn function](https://en.wikipedia.org/wiki/Dehn_function). It says: “Thus there are no finitely presented groups with Dehn functions equivalent to n<sup>d</sup> with d ∈ (1,2).”

**Sources:**

- [B. H. Bowditch, A short proof that a subquadratic isoperimetric inequality implies a linear one, Michigan Mathematical Journal 42 (1995) 103–107](https://doi.org/10.1307/mmj/1029005156)
- [N. Brady and M. R. Bridson, There is only one gap in the isoperimetric spectrum, Geometric and Functional Analysis 10 (2000) 1053–1070](https://doi.org/10.1007/PL00001646)
- [A. Yu. Olshanskii, Hyperbolicity of groups with subquadratic isoperimetric inequality, International Journal of Algebra and Computation 1 (1991) 281–289](https://doi.org/10.1142/S0218196791000183)

### Haglund–Wise's hyperplane conditions make special cube complexes map locally isometrically to Salvetti complexes

**Remember:** A nonpositively curved cube complex is special when hyperplanes are two-sided, never self-cross, never both cross and osculate, and never self-osculate in matching directions.

*True by definition. Confidence: medium.* MSC 20F65 (Geometric group theory), 20F36, 57M07. arXiv math.GR, math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A hyperplane of a nonpositively curved cube complex is a class of edges under the relation generated by being opposite sides of a square; two hyperplanes cross if some square has an edge from each, and osculate if an edge from each share a vertex but span no square. The complex is special (Haglund and Wise) if every hyperplane is two-sided (its edges can be oriented consistently across squares), no hyperplane crosses itself, no hyperplane osculates itself along two edges that both point into or both point out of the shared vertex, and no two hyperplanes both cross and osculate.

**Problem.** If X is a compact connected special cube complex, then labelling each edge by its hyperplane gives a local isometry from X to the Salvetti complex of a right-angled Artin group, which has one generator for each hyperplane and one commuting relation for each pair of hyperplanes that cross. So π<sub>1</sub>(X) is a subgroup of a finitely generated right-angled Artin group, and hence is linear over ℤ and residually finite.

**How the definition helps.** The four conditions are exactly what the labelling needs: two-sidedness orients the labels, the bans on self-crossing and on self-osculation make the map on each vertex link injective, and the ban on crossing and osculating at once makes the image of each link a full subcomplex (our own summary of Haglund and Wise). A map of nonpositively curved cube complexes with these two link properties is a local isometry. A local isometry is injective on fundamental groups, because it lifts to an embedding of the CAT(0) universal covers with convex image. The work went into this injectivity theorem and, in applications such as Agol's theorem, into the proof that a given cube complex has a finite cover that is special.

**Wikipedia:** [Virtually Haken conjecture](https://en.wikipedia.org/wiki/Virtually_Haken_conjecture), [Cubical complex](https://en.wikipedia.org/wiki/Cubical_complex). It says: “Agol's theorem that cubulated hyperbolic groups are virtually special has settled the hyperbolic virtually Haken conjecture”

**Sources:**

- [F. Haglund and D. T. Wise, Special cube complexes, Geometric and Functional Analysis 17 (2008), 1551–1620](https://doi.org/10.1007/s00039-007-0629-4)
- [I. Agol, The virtual Haken conjecture, Documenta Mathematica 18 (2013), 1045–1087](https://doi.org/10.4171/dm/421)

### The spine of outer space bounds the virtual cohomological dimension of Out(F<sub>n</sub>) by 2n − 3

**Remember:** Outer space X<sub>n</sub> is marked finite connected degree-≥-3 graphs with positive unit-sum lengths, and spine K<sub>n</sub> is the simplicial complex of lengthless chains by forest collapse.

*True by definition.* MSC 20F65 (Geometric group theory), 20F28, 20J05. arXiv math.GR, math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A point of outer space X<sub>n</sub> is a finite connected graph with all vertices of degree at least 3 and positive edge lengths of sum 1, together with a marking, which is a homotopy equivalence from the graph with one vertex and n loops; Out(F<sub>n</sub>) acts by changing the marking. The spine K<sub>n</sub> is the simplicial complex whose vertices are the marked graphs without lengths and whose simplices are the chains of marked graphs in which each is obtained from the one before by collapsing a forest.

**Problem.** For n ≥ 2, every torsion-free subgroup of finite index in Out(F<sub>n</sub>) has cohomological dimension at most 2n − 3, so the virtual cohomological dimension of Out(F<sub>n</sub>) is at most 2n − 3. Culler and Vogtmann showed that equality holds.

**How the definition helps.** The spine turns the bound into a count of dimension: a graph of rank n with all degrees 3 has 2n − 2 vertices, a maximal forest in it has 2n − 3 edges, so the longest chains have 2n − 2 members and K<sub>n</sub> has dimension 2n − 3 (our own). The stabilizer of each point is a finite group of graph symmetries, so a torsion-free subgroup Γ of finite index acts freely on K<sub>n</sub>, and K<sub>n</sub>/Γ is a classifying space for Γ of dimension 2n − 3. The work moves into Culler and Vogtmann's proof that outer space is contractible and deformation retracts onto the spine.

**Wikipedia:** [Outer space (mathematics)](https://en.wikipedia.org/wiki/Outer_space_%28mathematics%29), [Out(Fn)](https://en.wikipedia.org/wiki/Out%28Fn%29). It says: “The spine K<sub>n</sub> has dimension 2n − 3, is Out(F<sub>n</sub>)-invariant and has compact quotient under the action of Out(F<sub>n</sub>).”

**Sources:**

- [M. Culler and K. Vogtmann, Moduli of graphs and automorphisms of free groups, Inventiones Mathematicae 84 (1986), 91–119](https://doi.org/10.1007/BF01388734)

### Translation length functions let outer space be compactified inside a projective space

**Remember:** The translation length ℓ<sub>T</sub>(g) = inf<sub>x ∈ T</sub> d(x, gx) on an F<sub>n</sub>-tree T is conjugacy-invariant, mapping outer space into the projective space of ℝ<sup>C</sup> up to positive scalars.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 20F65 (Geometric group theory), 20E08, 20F28. arXiv math.GR, math.GT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** For an action of F<sub>n</sub> by isometries on a real tree T, the translation length of g is ℓ<sub>T</sub>(g) = inf d(x, gx), the infimum over the points x of T. It depends only on the conjugacy class of g, so T gives a function ℓ<sub>T</sub> on the set C of nontrivial conjugacy classes. A point of outer space, seen as a free action of F<sub>n</sub> on a metric tree, thus gives a point of the projective space of ℝ<sup>C</sup>: the nonzero functions on C up to positive scalars.

**Problem.** The map T ↦ ℓ<sub>T</sub> embeds outer space X<sub>n</sub> in the projective space of ℝ<sup>C</sup>, and the closure of the image is compact. The points of the closure are the projective classes of the minimal very small actions of F<sub>n</sub> on real trees, a class of actions defined by conditions on the stabilizers of arcs and of tripods.

**How the definition helps.** The compactification is a closure inside one fixed projective space, so it cannot be stated until each marked graph is replaced by its length function. The work moves into two theorems. A minimal free action on a tree is determined by its length function, and the closure is compact (Culler and Morgan). The closure consists exactly of the very small actions (Cohen and Lustig, Bestvina and Feighn).

**Wikipedia:** [Outer space (mathematics)](https://en.wikipedia.org/wiki/Outer_space_%28mathematics%29), [Bass–Serre theory](https://en.wikipedia.org/wiki/Bass%E2%80%93Serre_theory). It says: “a point of the Outer space is uniquely determined by its translation length function”

**Sources:**

- [M. Culler and J. W. Morgan, Group actions on R-trees, Proceedings of the London Mathematical Society 55 (1987), 571–604](https://doi.org/10.1112/plms/s3-55.3.571)
- [M. Culler and K. Vogtmann, Moduli of graphs and automorphisms of free groups, Inventiones Mathematicae 84 (1986), 91–119](https://doi.org/10.1007/BF01388734)

### Von Neumann dimension scales by the index, so a nonzero ℓ²-Betti number blocks proper self-embeddings

**Remember:** The ℓ²-Betti number b<sub>n</sub><sup>(2)</sup>(G) is the von Neumann dimension of universal-cover degree-n reduced ℓ²-homology, on closed G-invariant V ⊂ ℓ²(G)<sup>k</sup> as Σ<sub>i</sub> ⟨P δ<sub>i</sub>, δ<sub>i</sub>⟩ for projection P.

*True by definition. Confidence: medium.* MSC 20F65 (Geometric group theory), 55N35, 46L10. arXiv math.GR, math.GT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The ℓ²-Betti number b<sub>n</sub><sup>(2)</sup>(G) of a group G with a finite classifying space is the von Neumann dimension of the reduced ℓ²-homology of the universal cover in degree n. The von Neumann dimension of a closed G-invariant subspace V of ℓ²(G)<sup>k</sup> is the trace Σ<sub>i</sub> ⟨P δ<sub>i</sub>, δ<sub>i</sub>⟩ of the orthogonal projection P onto V, where δ<sub>i</sub> is the point mass at the identity in the i-th copy of ℓ²(G).

**Problem.** If H has finite index in G, then b<sub>n</sub><sup>(2)</sup>(H) = \[G : H\]·b<sub>n</sub><sup>(2)</sup>(G). Hence if G is the fundamental group of a closed aspherical manifold and some b<sub>n</sub><sup>(2)</sup>(G) is nonzero, then G is not isomorphic to any proper subgroup of itself (G is co-Hopfian).

**How the definition helps.** As a representation of H, ℓ²(G) is a sum of \[G : H\] copies of ℓ²(H), one for each coset, so the H-dimension of a subspace is \[G : H\] times its G-dimension, and G and H act on the same universal cover (our own). An injective endomorphism of G has image of finite index, because a subgroup of infinite index is the fundamental group of a non-compact cover, whose top-degree homology vanishes. The image is isomorphic to G, so it has the same ℓ²-Betti numbers, and a nonzero one forces the index to be 1. The work went into Atiyah's construction of ℓ²-Betti numbers as von Neumann dimensions and into their independence of the chosen classifying space.

**Wikipedia:** [Co-Hopfian group](https://en.wikipedia.org/wiki/Co-Hopfian_group), [Atiyah conjecture](https://en.wikipedia.org/wiki/Atiyah_conjecture). It says: “If G is the fundamental group of a closed aspherical manifold with nonzero Euler characteristic (or with nonzero simplicial volume or nonzero L²-Betti number), then G is co-Hopfian.”

**Sources:**

- [W. Lück, L²-Invariants: Theory and Applications to Geometry and K-Theory, Springer, 2002](https://doi.org/10.1007/978-3-662-04687-6)

### Acylindricity counts elements, so infinite normal subgroups of acylindrically hyperbolic groups stay acylindrically hyperbolic

**Remember:** Acylindrically hyperbolic groups act isometrically on a geodesic hyperbolic space having two loxodromics with disjoint boundary fixed pairs and ≤ N elements moving L-far pairs ≤ R per R.

*True by definition.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20F65. arXiv math.GR. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A group is acylindrically hyperbolic if it has a non-elementary acylindrical action by isometries on a geodesic hyperbolic space. Acylindrical means that for every R there are L and N such that, for any two points at least L apart, at most N group elements move both of them by at most R. Non-elementary means that there are two loxodromic elements, which translate along quasi-geodesic lines, with disjoint pairs of fixed points on the boundary.

**Problem.** Every infinite normal subgroup of an acylindrically hyperbolic group is acylindrically hyperbolic.

**How the definition helps.** Acylindricity is an upper bound on the number of elements with a property, so the restriction of the action to any subgroup is acylindrical by definition (our own). It remains to show that an infinite normal subgroup N is non-elementary. If N had bounded orbits, then, because N is normal, all of N would move both x and g<sup>k</sup> x a bounded amount for a loxodromic g, and acylindricity would make N finite (our own). If N were virtually cyclic with a loxodromic element, G would preserve its fixed-point pair, which contradicts non-elementarity of G; so Osin's classification of acylindrical actions leaves only the non-elementary case (our own).

**Wikipedia:** [Acylindrically hyperbolic group](https://en.wikipedia.org/wiki/Acylindrically_hyperbolic_group). It says: “The class of acylindrically hyperbolic groups is closed under taking infinite normal subgroups”

**Sources:**

- [D. Osin, Acylindrically hyperbolic groups, Transactions of the American Mathematical Society 368 (2016) 851–888](https://doi.org/10.1090/tran/6343)

### Acylindricity excludes parabolic actions, so an acylindrical action is bounded, virtually cyclic or non-elementary

**Remember:** An isometric action on a geodesic hyperbolic space is acylindrical if for every R ≥ 0 there exist L, N &gt; 0 so at most N elements move both x and y by ≤ R whenever d(x, y) ≥ L.

*Rules out counterexamples. Confidence: medium.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20F65. arXiv math.GR. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** An isometric action of a group G on a geodesic hyperbolic space X is acylindrical if for every R ≥ 0 there are L, N &gt; 0 such that, for all points x and y with d(x, y) ≥ L, at most N elements of G move both x and y by at most R.

**Problem.** Osin: for an acylindrical action of a group G on a hyperbolic space, exactly one of three things holds. The orbits are bounded; or G is virtually cyclic and contains a loxodromic element, one that translates along a quasi-geodesic line; or G contains two loxodromic elements whose pairs of fixed points on the boundary are disjoint, so the action is non-elementary.

**How the definition helps.** The condition excludes parabolic actions, the standard bad case: ℤ acting on the upper half-plane by z ↦ z + 1 has unbounded orbits but no loxodromic element (our own example). For two points it and ite<sup>L</sup> on the imaginary axis, the translations z ↦ z + k with \|k\| ≤ 2t sinh(R/2) move both points by at most R, so as t grows no single bound N works and the action is not acylindrical (our own). The work goes into Bowditch's theorem that every element of an acylindrical action is elliptic or loxodromic, and into Osin's argument that unbounded orbits then force loxodromic elements (our own).

**Wikipedia:** [Acylindrically hyperbolic group](https://en.wikipedia.org/wiki/Acylindrically_hyperbolic_group). It says: “this action has unbounded orbits in X and the group G is not a finite extension of a cyclic group generated by loxodromic isometry of X.”

**Sources:**

- [D. Osin, Acylindrically hyperbolic groups, Transactions of the American Mathematical Society 368 (2016) 851–888](https://doi.org/10.1090/tran/6343)
- [B. H. Bowditch, Tight geodesics in the curve complex, Inventiones Mathematicae 171 (2008) 281–300](https://doi.org/10.1007/s00222-007-0081-y)

### Acylindricity needs no finite generation, so every non-elementary subgroup of a hyperbolic group is acylindrically hyperbolic

**Remember:** Acylindrically hyperbolic groups act isometrically on a geodesic hyperbolic space with ≤ N elements moving L-far pairs ≤ R per R and two loxodromics with disjoint boundary fixed pairs.

*True by definition.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20F65. arXiv math.GR. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** An isometric action of a group on a geodesic hyperbolic space is acylindrical if for every R there are L and N such that, for any two points at least L apart, at most N group elements move both points by at most R. A group is acylindrically hyperbolic if it has such an action with two loxodromic elements, which translate along quasi-geodesic lines, whose pairs of fixed points on the boundary are disjoint.

**Problem.** Every subgroup of a hyperbolic group that is not virtually cyclic is acylindrically hyperbolic. This includes subgroups that are not finitely generated, which cannot be hyperbolic groups themselves.

**How the definition helps.** A hyperbolic group acts on its locally finite Cayley graph so that, for each R, only a fixed finite number of elements move a given vertex by at most R; so the action is acylindrical, with any L (our own). Restricting to a subgroup keeps this count, so every subgroup acts acylindrically on the same hyperbolic graph by definition (our own). The work goes into Gromov's theorem that a subgroup of a hyperbolic group that is not virtually cyclic contains two loxodromic elements with disjoint fixed-point pairs (our own).

**Wikipedia:** [Acylindrically hyperbolic group](https://en.wikipedia.org/wiki/Acylindrically_hyperbolic_group). It says: “Every non-elementary subgroup of a word-hyperbolic group is acylindrically hyperbolic.”

**Sources:**

- [D. Osin, Acylindrically hyperbolic groups, Transactions of the American Mathematical Society 368 (2016) 851–888](https://doi.org/10.1090/tran/6343)
- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8, Springer (1987) 75–263](https://doi.org/10.1007/978-1-4613-9586-7_3)

### Convergence actions on triples characterise hyperbolic groups by a topological action on a compact space

**Remember:** A group Γ acting by homeomorphisms on a compact metrizable space M is a convergence group if it acts properly discontinuously on distinct triples of M, and uniform if also cocompact.

*Makes the theorem clean to state or prove.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20F65, 37B05. arXiv math.GR, math.DS. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A group Γ acting by homeomorphisms on a compact metrizable space M is a convergence group if its action on the space of triples of distinct points of M is properly discontinuous. It is a uniform convergence group if this action on triples is also cocompact.

**Problem.** Bowditch: if a group G acts as a uniform convergence group on a nonempty compact metrizable space M with no isolated points, then G is hyperbolic and M is G-equivariantly homeomorphic to its Gromov boundary ∂G. Conversely, every hyperbolic group that is not virtually cyclic acts in this way on ∂G.

**How the definition helps.** The definition uses no metric on G and no hyperbolic space, only a topological action, so it lets hyperbolicity be stated as a purely dynamical property. The converse is the easy direction: a triple of distinct boundary points has a coarse centre in the Cayley graph, so properness and cocompactness of the action on the graph pass to triples (our own). The work goes into Bowditch's theorem, which builds a hyperbolic structure on the space of triples from the action alone (our own).

**Wikipedia:** [Convergence group](https://en.wikipedia.org/wiki/Convergence_group). It says: “Then the group G is word-hyperbolic and there exists a G-equivariant homeomorphism M→∂G.”

**Sources:**

- [B. H. Bowditch, A topological characterisation of hyperbolic groups, Journal of the American Mathematical Society 11 (1998) 643–667](https://doi.org/10.1090/S0894-0347-98-00264-1)
- [F. W. Gehring and G. J. Martin, Discrete quasiconformal groups I, Proceedings of the London Mathematical Society 55 (1987) 331–358](https://doi.org/10.1093/plms/s3-55_2.331)
- [M. Gromov, Hyperbolic groups, in Essays in Group Theory, MSRI Publications 8, Springer (1987) 75–263](https://doi.org/10.1007/978-1-4613-9586-7_3)

### Defining Cannon–Thurston maps as continuous boundary extensions lets injectivity detect quasiconvex subgroups

**Remember:** For a hyperbolic subgroup H of a hyperbolic group G, a Cannon–Thurston map is a continuous map ∂H → ∂G combining with inclusion H → G into a continuous map H ∪ ∂H → G ∪ ∂G.

*Makes the theorem clean to state or prove.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20F65, 57K32. arXiv math.GR, math.GT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Let H be a hyperbolic subgroup of a hyperbolic group G. A Cannon–Thurston map is a continuous map ∂H → ∂G which, together with the inclusion of H into G, gives a continuous map from H ∪ ∂H to G ∪ ∂G.

**Problem.** A hyperbolic subgroup H of a hyperbolic group G is quasiconvex exactly when the Cannon–Thurston map ∂H → ∂G exists and is injective. Mitra: the map still exists when H is normal in G, although then it is not injective if H and G/H are infinite.

**How the definition helps.** The definition asks only for a continuous extension of the inclusion, so it makes sense for every hyperbolic subgroup, including distorted ones, and injectivity becomes a test for quasiconvexity. For a quasiconvex subgroup the inclusion is a quasi-isometric embedding, which sends quasi-geodesic rays to quasi-geodesic rays and keeps inequivalent rays apart, so the map exists and is injective almost by definition (our own). The work goes into Mitra's existence theorem for normal subgroups, which contains the original Cannon–Thurston theorem for fibred hyperbolic 3-manifolds, and into the converse, which uses convergence group arguments (our own).

**Wikipedia:** [Cannon–Thurston map](https://en.wikipedia.org/wiki/Cannon%E2%80%93Thurston_map). It says: “If H ≤ G is quasi-isometrically embedded (i.e. quasiconvex) subgroup, then the Cannon–Thurston map ∂i: ∂H → ∂G exists and is a topological embedding.”

**Sources:**

- [M. Mitra, Cannon–Thurston maps for hyperbolic group extensions, Topology 37 (1998) 527–538](https://doi.org/10.1016/S0040-9383(97)00036-0)
- [J. W. Cannon and W. P. Thurston, Group invariant Peano curves, Geometry &amp; Topology 11 (2007) 1315–1355](https://doi.org/10.2140/gt.2007.11.1315)

### Fineness excludes ℤ² relative to ℤ, so hyperbolic peripheral subgroups make the whole group hyperbolic

**Remember:** Coning cosets gH of finitely generated G with length-1/2 edges makes G hyperbolic relative to H when the graph is hyperbolic and fine, having finitely many simple L-cycles per edge.

*Rules out counterexamples.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20F65. arXiv math.GR. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** For a subgroup H of a finitely generated group G, the coned-off Cayley graph adds one vertex for each left coset gH and joins it by edges of length 1/2 to every element of gH. Bowditch: G is hyperbolic relative to H if this graph is hyperbolic and fine, where fine means that for each L every edge lies in only finitely many simple cycles of length L. Farb's weak relative hyperbolicity asks only that the graph be hyperbolic.

**Problem.** If a finitely generated group G is hyperbolic relative to a subgroup H and H is hyperbolic, then G is hyperbolic.

**How the definition helps.** Fineness is there to exclude ℤ² relative to the subgroup ℤ × {0}: coning off the horizontal lines of ℤ² gives a hyperbolic graph, and ℤ is hyperbolic, but ℤ² is not. There the vertical edge from (0,0) to (0,1) lies in a simple cycle of length 4 through the two cone points for every nonzero horizontal shift, so the graph is not fine (our own). The work goes into the general theorem, which uses fineness to show that two paths with the same ends pass through each coset of H at nearby points, so that the hyperbolic pieces fit together into a hyperbolic group (our own).

**Wikipedia:** [Relatively hyperbolic group](https://en.wikipedia.org/wiki/Relatively_hyperbolic_group). It says: “is weakly hyperbolic, but not hyperbolic, relative to the cyclic subgroup Z”

**Sources:**

- [B. H. Bowditch, Relatively hyperbolic groups, International Journal of Algebra and Computation 22 (2012) 1250016](https://doi.org/10.1142/S0218196712500166)
- [B. Farb, Relatively hyperbolic groups, Geometric and Functional Analysis 8 (1998) 810–840](https://doi.org/10.1007/s000390050075)

### Geometrically finite convergence actions characterise relatively hyperbolic groups by their Bowditch boundary

**Remember:** A convergence action is geometrically finite if points are conical, g<sub>n</sub> x → a ≠ b ← g<sub>n</sub> y, or bounded parabolic: stabilizer infinite, cocompact on M − {p}, no 2-fixed ∞-order element.

*Makes the theorem clean to state or prove.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20F65, 37B05. arXiv math.GR, math.DS. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A convergence action of a group G on a compact metrizable space M, that is, an action that is properly discontinuous on triples of distinct points, is geometrically finite if every point of M is a conical limit point or a bounded parabolic point. A point x is a conical limit point if some sequence g<sub>n</sub> in G has g<sub>n</sub> x → a and g<sub>n</sub> y → b for every y ≠ x, with a ≠ b. A point p is bounded parabolic if its stabilizer is infinite, contains no element of infinite order with exactly two fixed points, and acts cocompactly on M − {p}.

**Problem.** Yaman: let G act as a geometrically finite convergence group on a nonempty compact metrizable space M with no isolated points, with finitely many orbits of bounded parabolic points, each with a finitely generated stabilizer. Then G is hyperbolic relative to the stabilizers of one point from each orbit, and M is equivariantly homeomorphic to the Bowditch boundary; conversely, every relatively hyperbolic group acts as a geometrically finite convergence group on its Bowditch boundary.

**How the definition helps.** The definition uses only the topological action, so relative hyperbolicity becomes a dynamical property of a compact space. It extends Bowditch's characterisation of hyperbolic groups, which is the case in which every point is conical (our own). The converse direction comes from the boundary of a hyperbolic space obtained by gluing horoballs to the cosets of the peripheral subgroups. The work goes into Yaman's theorem, which builds such a space from the action alone (our own).

**Wikipedia:** [Relatively hyperbolic group](https://en.wikipedia.org/wiki/Relatively_hyperbolic_group), [Convergence group](https://en.wikipedia.org/wiki/Convergence_group). It says: “Yaman later gave a fully dynamical characterization, no longer involving a hyperbolic space but only its boundary (called the Bowditch boundary).”

**Sources:**

- [A. Yaman, A topological characterisation of relatively hyperbolic groups, Journal für die reine und angewandte Mathematik 566 (2004) 41–89](https://doi.org/10.1515/crll.2004.007)
- [B. H. Bowditch, Relatively hyperbolic groups, International Journal of Algebra and Computation 22 (2012) 1250016](https://doi.org/10.1142/S0218196712500166)

### One weakly properly discontinuous element is enough to make a group acylindrically hyperbolic

**Remember:** In an isometric action on a hyperbolic space, a loxodromic g is weakly properly discontinuous if for each ε &gt; 0 and x, some M leaves finitely many elements moving x and g<sup>M</sup> x by ≤ ε.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20F65. arXiv math.GR, math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let a group G act by isometries on a hyperbolic space X. A loxodromic element g, one that translates along a quasi-geodesic line, satisfies WPD (weak proper discontinuity) if for every ε &gt; 0 and every point x there is M such that only finitely many elements of G move both x and g<sup>M</sup> x by at most ε.

**Problem.** Osin: a group that is not virtually cyclic is acylindrically hyperbolic exactly when it acts by isometries on a geodesic hyperbolic space with at least one loxodromic element that satisfies WPD.

**How the definition helps.** WPD asks for acylindricity only along the axis of one element, so it is easy to check in examples, such as a pseudo-Anosov mapping class acting on the curve complex. Every loxodromic element of an acylindrical action satisfies WPD by definition, which gives one direction (our own). The work goes into the converse: Dahmani, Guirardel and Osin show that the elementary subgroup of a WPD element is hyperbolically embedded, and Osin turns this into a non-elementary acylindrical action on a Cayley graph for an infinite generating set (our own).

**Wikipedia:** [Acylindrically hyperbolic group](https://en.wikipedia.org/wiki/Acylindrically_hyperbolic_group). It says: “there exists an isometric action of G on a geodesic hyperbolic metric space X such that at least one element of G acts on X with the WPD ('Weakly Properly Discontinuous') property.”

**Sources:**

- [M. Bestvina and K. Fujiwara, Bounded cohomology of subgroups of mapping class groups, Geometry &amp; Topology 6 (2002) 69–89](https://doi.org/10.2140/gt.2002.6.69)
- [D. Osin, Acylindrically hyperbolic groups, Transactions of the American Mathematical Society 368 (2016) 851–888](https://doi.org/10.1090/tran/6343)
- [F. Dahmani, V. Guirardel and D. Osin, Hyperbolically embedded subgroups and rotating families in groups acting on hyperbolic spaces, Memoirs of the American Mathematical Society 245 (2017), no. 1156](https://doi.org/10.1090/memo/1156)

### Relative hyperbolicity covers the cusped hyperbolic manifolds that hyperbolic groups miss

**Remember:** G is hyperbolic relative to H<sub>1</sub>,…,H<sub>k</sub> on a connected thin-triangle graph: finite edge stabilizers, edge-orbit count, and L-cycles/edge; infinite stabilizers are infinite-H<sub>i</sub> conjugates.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups). arXiv math.GR, math.MG. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A group is hyperbolic relative to a finite family of subgroups if it acts suitably on a connected graph with uniformly thin geodesic triangles. The action has finitely many edge orbits and finite edge stabilizers, and each edge lies in finitely many simple circuits of each length. The infinite vertex stabilizers are exactly the conjugates of the infinite subgroups in the family (our own).

**Problem.** The fundamental group of a complete noncompact finite-volume hyperbolic 3-manifold is hyperbolic relative to its cusp subgroups. It is not hyperbolic, because each cusp gives a ℤ² subgroup, but Farb's theorem still gives it a solvable word problem.

**How the definition helps.** The subgroups in the family only stabilize vertices of the graph, so they may contain ℤ² (our own). The relative hyperbolicity theorem for finite-volume hyperbolic manifolds shows that the group is hyperbolic relative to its cusp subgroups (our own). Farb's theorem then applies, because the cusp subgroups have a solvable word problem.

**Wikipedia:** [Relatively hyperbolic group](https://en.wikipedia.org/wiki/Relatively_hyperbolic_group). It says: “Illustrative examples of relatively hyperbolic groups are provided by the fundamental groups of complete noncompact hyperbolic manifolds of finite volume.”

**Sources:**

- [B. Farb, Relatively hyperbolic groups, Geometric and Functional Analysis 8 (1998) 810–840](https://doi.org/10.1007/s000390050075)
- [B. H. Bowditch, Relatively hyperbolic groups, International Journal of Algebra and Computation 22 (2012) 1250016](https://doi.org/10.1142/S0218196712500166)

### Relative hyperbolicity lets Dehn filling be stated and proved for groups

**Remember:** G is hyperbolic relative to H when coning each H-coset makes the Cayley graph hyperbolic and fine, and Dehn filling quotients G by the normal closure of a normal subgroup of H.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 20F06, 57K32. arXiv math.GR, math.GT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A group G is hyperbolic relative to a subgroup H if its coned-off Cayley graph, with a cone point joined to each coset of H, is hyperbolic and fine, that is, each edge lies in finitely many simple cycles of each length. A Dehn filling of G along a normal subgroup N of H is the quotient G/⟨⟨N⟩⟩ of G by the normal closure of N.

**Problem.** Osin: if G is hyperbolic relative to H, there is a finite set F of nontrivial elements of H such that, for every normal subgroup N of H that contains no element of F, the subgroup H/N embeds in G/⟨⟨N⟩⟩ and G/⟨⟨N⟩⟩ is hyperbolic relative to H/N. In particular, G/⟨⟨N⟩⟩ is hyperbolic when H/N is hyperbolic.

**How the definition helps.** The conclusion is itself relative hyperbolicity of the quotient with peripheral subgroup H/N, so the theorem needs the concept even to be stated. It is the group version of Thurston's hyperbolic Dehn surgery theorem, where H is the ℤ² of a cusp of a hyperbolic 3-manifold and N is generated by a long slope (our own). The work goes into a version of small cancellation theory relative to the peripheral subgroups (our own).

**Wikipedia:** [Small cancellation theory](https://en.wikipedia.org/wiki/Small_cancellation_theory), [Relatively hyperbolic group](https://en.wikipedia.org/wiki/Relatively_hyperbolic_group). It says: “Osin used a generalization of small cancellation theory to obtain an analog of Thurston's hyperbolic Dehn surgery theorem for relatively hyperbolic groups.”

**Sources:**

- [D. V. Osin, Peripheral fillings of relatively hyperbolic groups, Inventiones Mathematicae 167 (2007) 295–326](https://doi.org/10.1007/s00222-006-0012-3)
- [B. H. Bowditch, Relatively hyperbolic groups, International Journal of Algebra and Computation 22 (2012) 1250016](https://doi.org/10.1142/S0218196712500166)

### Taking the infimum over the conformal gauge makes the conformal dimension of the boundary a quasi-isometry invariant

**Remember:** The conformal dimension of Z is the infimum of Hausdorff dimensions across its conformal gauge, the metric spaces quasisymmetric to Z.

*True by definition. Confidence: medium.* MSC 20F67 (Hyperbolic groups and nonpositively curved groups), 30L10, 51F30. arXiv math.GR, math.MG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The conformal gauge of a metric space Z is the class of all metric spaces quasisymmetric to Z; a quasisymmetric map is a homeomorphism that changes ratios of distances in a controlled way. The conformal dimension of Z is the infimum of the Hausdorff dimensions of the spaces in its gauge.

**Problem.** For a hyperbolic group G, the conformal dimension of the Gromov boundary ∂G with a visual metric is a quasi-isometry invariant of G. It lies between the topological dimension of ∂G and the Hausdorff dimension of any visual metric.

**How the definition helps.** A quasisymmetric map does not change the gauge, so it does not change the conformal dimension; the Hausdorff dimension of one visual metric has no such invariance, because it changes with the choice of visual metric (our own). So one fact is enough: a quasi-isometry between hyperbolic groups induces a quasisymmetric map between their boundaries with visual metrics (our own). The work goes into that boundary theorem, which rests on the Morse lemma (our own). The lower bound holds because the topological dimension does not change under homeomorphisms and is at most the Hausdorff dimension.

**Wikipedia:** [Conformal dimension](https://en.wikipedia.org/wiki/Conformal_dimension), [Quasisymmetric map](https://en.wikipedia.org/wiki/Quasisymmetric_map). It says: “the infimum of the Hausdorff dimension over the conformal gauge of X, that is, the class of all metric spaces quasisymmetric to X”

**Sources:**

- [P. Pansu, Dimension conforme et sphère à l'infini des variétés à courbure négative, Annales Academiae Scientiarum Fennicae Series A I Mathematica 14 (1989) 177–212](https://doi.org/10.5186/aasfm.1989.1424)
- [M. Bonk and O. Schramm, Embeddings of Gromov hyperbolic spaces, Geometric and Functional Analysis 10 (2000) 266–306](https://doi.org/10.1007/s000390050009)
- [J. M. Mackay and J. T. Tyson, Conformal Dimension: Theory and Application, University Lecture Series 54, American Mathematical Society (2010)](https://doi.org/10.1090/ulect/054)

### Asymptotic cones tell the Heisenberg group from ℤ<sup>4</sup>, though both grow like n<sup>4</sup>

**Remember:** The asymptotic cone of a finitely generated group G with word metric d is the limit of (G, d/n) along a non-principal ultrafilter ω.

*True by definition.* MSC 20F69 (Asymptotic properties of groups), 20F18, 53C17. arXiv math.GR, math.MG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The asymptotic cone of a finitely generated group G with word metric d is the limit of the rescaled spaces (G, d/n) along a non-principal ultrafilter ω, a rule that gives every bounded sequence of real numbers a limit. Its points are classes of sequences (g<sub>n</sub>) with d(g<sub>n</sub>, 1)/n bounded, and the distance between two classes is the ω-limit of d(g<sub>n</sub>, h<sub>n</sub>)/n.

**Problem.** The discrete Heisenberg group H<sub>3</sub>, the group of upper unitriangular 3 × 3 integer matrices, and ℤ<sup>4</sup> both have polynomial growth of order 4, but they are not quasi-isometric. Their asymptotic cones are homeomorphic to ℝ<sup>3</sup> and to ℝ<sup>4</sup>.

**How the definition helps.** A quasi-isometry with d(x,y)/A − B ≤ d(f(x),f(y)) ≤ A·d(x,y) + B changes the rescaled distance d/n by at most the factor A and the error B/n, and the error vanishes in the ω-limit, so it induces a bi-Lipschitz homeomorphism of asymptotic cones (our own). The cone of ℤ<sup>4</sup> with its standard generators is ℝ<sup>4</sup> with the ℓ<sup>1</sup> norm (our own). By Pansu's theorem the cone of H<sub>3</sub> is the real Heisenberg group with a Carnot–Carathéodory metric, which is homeomorphic to ℝ<sup>3</sup>. The work went into Pansu's theorem and into invariance of domain, which shows that ℝ<sup>3</sup> and ℝ<sup>4</sup> are not homeomorphic.

**Wikipedia:** [Ultralimit](https://en.wikipedia.org/wiki/Ultralimit), [Carnot group](https://en.wikipedia.org/wiki/Carnot_group), [Growth rate (group theory)](https://en.wikipedia.org/wiki/Growth_rate_%28group_theory%29). It says: “asymptotic cones (or, more precisely, their topological types and bi-Lipschitz types) provide quasi-isometry invariants of metric spaces in general and of finitely generated groups in particular”

**Sources:**

- [P. Pansu, Croissance des boules et des géodésiques fermées dans les nilvariétés, Ergodic Theory and Dynamical Systems 3 (1983) 415–445](https://doi.org/10.1017/S0143385700002054)
- [J. Roe, Lectures on Coarse Geometry, AMS University Lecture Series 31 (2003)](https://doi.org/10.1090/ulect/031)

### Carnot dilations read off the Bass–Guivarc'h growth degree

**Remember:** A Carnot group is simply connected with nilpotent layers \[V<sub>1</sub>, V<sub>i</sub>\] = V<sub>i+1</sub>; its dilation δ\_λ scales V<sub>i</sub> by λ<sup>i</sup>, and its Carnot–Carathéodory metric uses V<sub>1</sub>-paths.

*True by definition. Confidence: medium.* MSC 20F69 (Asymptotic properties of groups), 20F18, 22E25. arXiv math.GR, math.MG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Carnot group is a simply connected nilpotent Lie group whose Lie algebra splits into layers V<sub>1</sub> ⊕ … ⊕ V<sub>k</sub> with \[V<sub>1</sub>, V<sub>i</sub>\] = V<sub>i+1</sub> for i &lt; k and \[V<sub>1</sub>, V<sub>k</sub>\] = 0. Its dilation δ\_λ, for λ &gt; 0, is the group automorphism whose derivative multiplies each layer V<sub>i</sub> by λ<sup>i</sup>. A Carnot–Carathéodory distance is the least length of a path whose velocity stays in the left translates of V<sub>1</sub>, for a fixed norm on V<sub>1</sub>, and δ\_λ multiplies it by λ.

**Problem.** Bass–Guivarc'h formula: a finitely generated nilpotent group G with lower central series G = G<sub>1</sub> ⊇ G<sub>2</sub> ⊇ … has polynomial growth of order exactly Σ<sub>k</sub> k·rank(G<sub>k</sub>/G<sub>k+1</sub>). This number is the exponent Q = Σ<sub>i</sub> i·dim V<sub>i</sub> in the factor λ<sup>Q</sup> by which δ\_λ scales volume in the asymptotic cone of G, a Carnot group with dim V<sub>i</sub> = rank(G<sub>i</sub>/G<sub>i+1</sub>) (Pansu).

**How the definition helps.** The dilation δ\_λ multiplies distances by λ and Haar measure by λ<sup>Q</sup> with Q = Σ<sub>i</sub> i·dim V<sub>i</sub>, so a ball of radius r has r<sup>Q</sup> times the volume of the unit ball (our own). Pansu proved that the asymptotic cone of G is a Carnot group with dim V<sub>i</sub> = rank(G<sub>i</sub>/G<sub>i+1</sub>), and that \|B(n)\|/n<sup>Q</sup> converges to a positive limit. The work went into this convergence theorem. Bass and Guivarc'h had found the order earlier, with different proofs.

**Wikipedia:** [Carnot group](https://en.wikipedia.org/wiki/Carnot_group), [Gromov's theorem on groups of polynomial growth](https://en.wikipedia.org/wiki/Gromov%27s_theorem_on_groups_of_polynomial_growth). It says: “Carnot–Carathéodory metrics have metric dilations; they are asymptotic cones (see Ultralimit) of finitely-generated nilpotent groups”

**Sources:**

- [P. Pansu, Croissance des boules et des géodésiques fermées dans les nilvariétés, Ergodic Theory and Dynamical Systems 3 (1983) 415–445](https://doi.org/10.1017/S0143385700002054)
- [H. Bass, The degree of polynomial growth of finitely generated nilpotent groups, Proceedings of the London Mathematical Society 25 (1972) 603–614](https://doi.org/10.1112/plms/s3-25.4.603)

### Smallness of the Grothendieck–Springer map gives Weyl group actions on Springer fibres

**Remember:** The Grothendieck–Springer map projects pairs (x, 𝔟) with x in Borel 𝔟 to x ∈ 𝔤, and a proper map is small when the fibre-dimension ≥ d locus has codimension &gt; 2d for d &gt; 0.

*True by definition.* MSC 20G05 (Representation theory for linear algebraic groups), 17B08, 32S60. arXiv math.RT, math.AG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Grothendieck–Springer map π sends pairs (x, 𝔟), with 𝔟 a Borel subalgebra containing x, to x in 𝔤. Over the regular semisimple elements it is a Galois cover with group the Weyl group W. A proper map is small if, for each d &gt; 0, the points with fibre dimension at least d have codimension more than 2d.

**Problem.** The Weyl group W acts on the cohomology of every Springer fibre, the variety of Borel subalgebras that contain a given nilpotent element.

**How the definition helps.** Smallness makes π\_\*ℂ\[dim 𝔤\] the intersection cohomology extension of the local system of the W-cover (our own). Intersection cohomology extension is fully faithful on local systems, so W acts on the whole sheaf (our own). Hence W acts on every stalk, which is the cohomology of a Springer fibre. The work is the dimension estimate that proves smallness (our own).

**Wikipedia:** [Springer resolution](https://en.wikipedia.org/wiki/Springer_resolution). It says: “The Grothendieck–Springer resolution is defined similarly, except that U is replaced by the whole group G (or the whole Lie algebra of G).”

**Sources:**

- [G. Lusztig, Green polynomials and singularities of unipotent classes, Advances in Mathematics 42 (1981) 169–178](https://doi.org/10.1016/0001-8708(81)90038-4)

### The Bruhat–Tits curvature condition puts compact subgroups of SL<sub>n</sub>(ℚ<sub>p</sub>) inside vertex stabilizers

**Remember:** The Bruhat–Tits CAT(0) condition bounds triangle medians by Euclidean ones, and SL<sub>n</sub>(ℚ<sub>p</sub>)'s building has scaled ℤ<sub>p</sub>-lattice vertices and index-p chain maximal simplices.

*True by definition.* MSC 20G25 (Linear algebraic groups over local fields and their integers), 51E24, 20E42. arXiv math.GR, math.RT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Bruhat–Tits non-positive curvature condition on a metric space is the CAT(0) inequality: in every geodesic triangle, the distance from a vertex to the midpoint of the opposite side is at most the corresponding distance in the Euclidean triangle with the same side lengths. The affine building of SL<sub>n</sub>(ℚ<sub>p</sub>) is the simplicial complex whose vertices are the ℤ<sub>p</sub>-lattices in ℚ<sub>p</sub><sup>n</sup> up to scaling, and whose maximal simplices are the chains p·L<sub>n</sub> ⊂ L<sub>1</sub> ⊂ … ⊂ L<sub>n</sub> in which each step has index p.

**Problem.** Every compact subgroup of SL<sub>n</sub>(ℚ<sub>p</sub>) fixes a vertex of the affine building. So it stabilizes a lattice, and some element of GL<sub>n</sub>(ℚ<sub>p</sub>) conjugates it into SL<sub>n</sub>(ℤ<sub>p</sub>).

**How the definition helps.** The building is a complete metric space that satisfies the curvature condition, and a compact subgroup has bounded orbits, so the Bruhat–Tits fixed point theorem gives it a fixed point (our own). The subgroup then maps to itself the simplex that contains this point in its interior, and SL<sub>n</sub>(ℚ<sub>p</sub>) preserves the labels of the vertices, so the subgroup fixes each vertex of that simplex (our own). An element of determinant 1 that fixes the class of a lattice L fixes L, and the stabilizer of L is a conjugate of SL<sub>n</sub>(ℤ<sub>p</sub>) (our own). The work went into proving the curvature condition for the building; for SL<sub>n</sub> one can instead add up the finitely many translates of one lattice, but the curvature argument works for every reductive group over a local field.

**Wikipedia:** [Building (mathematics)](https://en.wikipedia.org/wiki/Building_%28mathematics%29). It says: “For affine buildings, this metric satisfies the CAT(0) comparison inequality of Alexandrov, known in this setting as the Bruhat–Tits non-positive curvature condition for geodesic triangles”

**Sources:**

- [F. Bruhat and J. Tits, Groupes réductifs sur un corps local: I. Données radicielles valuées, Publications Mathématiques de l'IHÉS 41 (1972), 5–251](https://doi.org/10.1007/BF02715544)
- [P. Abramenko and K. S. Brown, Buildings: Theory and Applications, Graduate Texts in Mathematics 248, Springer, 2008](https://doi.org/10.1007/978-0-387-78835-7)

### Defining arithmetic groups up to commensurability makes them independent of the chosen integer structure

**Remember:** Subgroups are commensurable when their intersection has finite index in both, and an arithmetic subgroup of G(ℚ) is commensurable with G(ℚ) ∩ GL<sub>n</sub>(ℤ) in some ℚ-embedding.

*Makes the theorem clean to state or prove.* MSC 20G30 (Linear algebraic groups over global fields and their integers), 22E40, 11F06. arXiv math.GR, math.NT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Two subgroups of a group are commensurable if their intersection has finite index in both. For a linear algebraic group G over ℚ, a subgroup of G(ℚ) is arithmetic if it is commensurable with G(ℚ) ∩ GL<sub>n</sub>(ℤ) for some embedding of G in GL<sub>n</sub> defined over ℚ.

**Problem.** The arithmetic subgroups of G(ℚ) form a single commensurability class, which depends only on G and not on the embedding in GL<sub>n</sub>. If G is semisimple, every arithmetic subgroup is a lattice in G(ℝ), a discrete subgroup of finite covolume (Borel–Harish-Chandra).

**How the definition helps.** The integer points G(ℚ) ∩ GL<sub>n</sub>(ℤ) change when the embedding changes, so they are not attached to G alone, but their commensurability class is. The input is the lemma that the integer points for two embeddings over ℚ are commensurable: a ℚ-isomorphism has bounded denominators, so it maps a congruence subgroup of one into the integer points of the other (our own summary). A subgroup commensurable with a lattice is a lattice (our own), so the Borel–Harish-Chandra theorem is a statement about G alone. Its hard part, the finite covolume of the integer points, is reduction theory.

**Wikipedia:** [Arithmetic group](https://en.wikipedia.org/wiki/Arithmetic_group). It says: “With this definition, to the algebraic group G is associated a collection of "discrete" subgroups all commensurable to each other.”

**Sources:**

- [Armand Borel and Harish-Chandra, Arithmetic subgroups of algebraic groups (1962)](https://doi.org/10.2307/1970210)

### The Tamagawa number of SLₙ is 1, and this is the volume formula ζ(2)ζ(3)⋯ζ(n) for SLₙ(ℝ)/SLₙ(ℤ)

**Remember:** For semisimple G over ℚ, the Tamagawa number τ(G) is the volume of G(𝔸)/G(ℚ) under the product measure of a rational invariant top form with Lebesgue on ℝ and vol(ℤₚ) = 1.

*True by definition.* MSC 20G35 (Linear algebraic groups over adèles and other rings and schemes), 11R56, 22E40. arXiv math.NT, math.RT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let G be a semisimple group of matrices defined over ℚ, such as SLₙ. The adele ring 𝔸 consists of the lists (x, x₂, x₃, x₅, …) with x real, x<sub>p</sub> in the p-adic numbers ℚₚ, and x<sub>p</sub> in ℤₚ for all but finitely many primes p. A nonzero invariant differential form ω of top degree on G with rational coefficients gives a measure on G(ℝ) and on each G(ℚₚ), using Lebesgue measure on ℝ and giving ℤₚ volume 1. Their product is the Tamagawa measure on G(𝔸). By the product formula it does not change when ω is multiplied by a nonzero rational number. The Tamagawa number τ(G) is the volume of G(𝔸)/G(ℚ).

**Problem.** For every n ≥ 2, τ(SLₙ) = 1 (Weil). This is the same statement as the volume formula of Minkowski and Siegel: SLₙ(ℝ)/SLₙ(ℤ) has volume ζ(2)ζ(3)⋯ζ(n). Here the measure of a set E in SLₙ(ℝ) is n times the Lebesgue measure of the cone of all tg with g in E and 0 ≤ t ≤ 1, in the space of all n × n matrices. For n = 2 the volume is ζ(2) = π²/6.

**How the definition helps.** By strong approximation, every element of SLₙ(𝔸) is a matrix in SLₙ(ℚ) times an element of SLₙ(ℝ) × ∏ SLₙ(ℤₚ). So τ(SLₙ) is the volume of SLₙ(ℝ)/SLₙ(ℤ) times the product of the volumes of the SLₙ(ℤₚ). The form ω with integer coefficients gives the cone measure on SLₙ(ℝ). It gives SLₙ(ℤₚ) the volume (number of elements of SLₙ(𝔽ₚ))/p<sup>n²−1</sup> = (1 − p⁻²)(1 − p⁻³)⋯(1 − p⁻ⁿ). By the Euler product, the product over p is 1/(ζ(2)ζ(3)⋯ζ(n)) (our own calculation). The work is the volume computation itself.

**Wikipedia:** [Tamagawa number](https://en.wikipedia.org/wiki/Tamagawa_number). It says: “Weil's conjecture on Tamagawa numbers states that the Tamagawa number τ(G) of a simply connected (i.e. not having a proper algebraic covering) simple algebraic group defined over a number field is 1.”

**Sources:**

- [A. Weil, Adeles and Algebraic Groups, Progress in Mathematics 23, Birkhäuser, 1982](https://doi.org/10.1007/978-1-4684-9156-2)
- [C. L. Siegel, A mean value theorem in geometry of numbers, Ann. of Math. 46 (1945), 340–347](https://doi.org/10.2307/1969027)

### The congruence kernel turns the congruence subgroup problem into a finiteness statement

**Remember:** The congruence kernel C(Γ) is the kernel from the profinite completion of Γ onto its completion by subgroups containing a mod-m reduction kernel.

*Makes the theorem clean to state or prove.* MSC 20H05 (Unimodular groups, congruence subgroups (group-theoretic aspects)), 20G30, 11F06. arXiv math.GR, math.NT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** For an arithmetic group Γ such as SL<sub>n</sub>(ℤ), a congruence subgroup is one that contains the kernel of reduction modulo some integer m ≥ 1. The congruence kernel C(Γ) is the kernel of the natural surjection from the profinite completion of Γ, built from all subgroups of finite index, onto its congruence completion, built from congruence subgroups only. Γ has the congruence subgroup property if C(Γ) is finite.

**Problem.** The congruence kernel of SL<sub>n</sub>(ℤ) is trivial for n ≥ 3, so every subgroup of finite index is a congruence subgroup, while the congruence kernel of SL<sub>2</sub>(ℤ) is infinite. For SL<sub>2</sub> over a ring of S-integers of a number field (its integers with finitely many primes inverted) that has infinitely many units, the congruence kernel is finite, but it can be nontrivial (Serre).

**How the definition helps.** C(Γ) is trivial exactly when every subgroup of finite index is a congruence subgroup, so the naive question asks if C(Γ) = 1. Asking only for finiteness gives a property that holds in Serre's SL<sub>2</sub> cases where the naive question has the answer no (our own summary of the cases). The work goes into computing C(Γ). For SL<sub>n</sub>(ℤ) this is due to Mennicke and to Bass, Lazard and Serre, and Bass, Milnor and Serre computed it over number fields with Mennicke symbols and algebraic K-theory.

**Wikipedia:** [Congruence subgroup](https://en.wikipedia.org/wiki/Congruence_subgroup). It says: “When the problem has a positive solution one says that Γ has the congruence subgroup property.”

**Sources:**

- [H. Bass, J. Milnor and J.-P. Serre, Solution of the congruence subgroup problem for SL<sub>n</sub> (n ≥ 3) and Sp<sub>2n</sub> (n ≥ 2) (1967)](https://doi.org/10.1007/BF02684586)
- [Jean-Pierre Serre, Le problème des groupes de congruence pour SL2 (1970)](https://doi.org/10.2307/1970630)

### Cohomological dimension makes torsion-free virtually free groups free

**Remember:** Cohomological dimension cd(G) is the minimum length of a projective ℤG-resolution of the trivial module ℤ, and a virtually free group has a finite-index free subgroup.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 20J05 (Homological methods in group theory), 20E05, 20F65. arXiv math.GR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The cohomological dimension cd(G) of a group G is the least length n of a projective resolution 0 → P<sub>n</sub> → … → P<sub>0</sub> → ℤ → 0 of the trivial ℤG-module ℤ, or infinity if there is none. A group is virtually free if it has a free subgroup of finite index.

**Problem.** Every torsion-free virtually free group is free. Torsion-freeness is needed: PSL<sub>2</sub>(ℤ) ≅ ℤ/2 \* ℤ/3 is virtually free but is not free.

**How the definition helps.** The definition turns freeness into a number, and a number can be compared between a group and its subgroups of finite index (our own). By the Stallings–Swan theorem the free groups are exactly the groups with cd(G) ≤ 1, and by Serre's theorem a torsion-free group has the same cohomological dimension as each of its subgroups of finite index. So cd(G) ≤ 1 and G is free. The work is in those two theorems: Stallings's uses his theorem on ends of groups, which Swan extended to groups that are not finitely generated, and Serre's builds a finite-dimensional contractible complex with a free action of G from one for the subgroup (our own).

**Wikipedia:** [Stallings theorem about ends of groups](https://en.wikipedia.org/wiki/Stallings_theorem_about_ends_of_groups), [Cohomological dimension](https://en.wikipedia.org/wiki/Cohomological_dimension). It says: “every finitely generated group of cohomological dimension one is free and that every torsion-free virtually free group is free.”

**Sources:**

- [J. R. Stallings, On torsion-free groups with infinitely many ends, Annals of Mathematics 88 (1968), 312 onward](https://doi.org/10.2307/1970577)
- [R. G. Swan, Groups of cohomological dimension one, Journal of Algebra 12 (1969), 585–610](https://doi.org/10.1016/0021-8693(69)90030-1)
- [J.-P. Serre, Cohomologie des groupes discrets, in Prospects in Mathematics, Annals of Mathematics Studies 70 (1971), 77–170](https://doi.org/10.1515/9781400881697-005)

### Cohomological generator and relation counts make Golod–Shafarevich a statement about the group

**Remember:** For a finite p-group G, generator rank d = dim H¹(G, 𝔽ₚ) is the fewest generators, and pro-p relation rank r = dim H²(G, 𝔽ₚ) is the fewest pro-p relators on d generators.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 20J05 (Homological methods in group theory), 20D15, 20F05. arXiv math.GR, math.NT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For a finite p-group G, the generator rank d is the least number of generators. The pro-p relation rank r is the least number of relators in a pro-p presentation of G on d generators. Both are cohomology dimensions: d = dim H¹(G,𝔽ₚ) and r = dim H²(G,𝔽ₚ).

**Problem.** For a nontrivial finite p-group G, its generator rank d and pro-p relation rank r satisfy r &gt; d²/4. Thus every presentation of G on d generators has more than d²/4 relators.

**How the definition helps.** With these counts, which depend only on G, the Golod–Shafarevich theorem is a statement about G itself (our own). It gives r &gt; d²/4. Any abstract presentation on d generators also presents G as a pro-p group, so it has at least r relators (our own).

**Wikipedia:** [Golod–Shafarevich theorem](https://en.wikipedia.org/wiki/Golod%E2%80%93Shafarevich_theorem). It says: “If G is a non-trivial finite p-group, then r &gt; d²/4, where d = dim H¹(G,ℤ/pℤ) and r = dim H²(G,ℤ/pℤ) (the mod p cohomology groups of G).”

**Sources:**

- [Jean-Pierre Serre, Galois Cohomology, Springer (1997)](https://doi.org/10.1007/978-3-642-59141-9)

### Homological finiteness lets Bestvina–Brady separate FP<sub>2</sub> from finite presentability

**Remember:** G is FP<sub>n</sub> if ℤ has a projective ℤG-resolution finitely generated up to n; a finite flag complex's Bestvina–Brady group is the generator-to-1 kernel of its right-angled Artin group.

*Makes the theorem clean to state or prove.* MSC 20J05 (Homological methods in group theory), 20F65, 57M07. arXiv math.GR, math.GT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A group G is of type FP<sub>n</sub> if the trivial ℤG-module ℤ has a projective resolution with finitely generated terms in degrees 0 to n; unlike finite presentability, this is a condition in homological algebra alone. Let L be a finite flag complex: a simplicial complex in which every set of pairwise adjacent vertices spans a simplex. The Bestvina–Brady group of L is the kernel of the map to ℤ that sends every generator to 1, from the right-angled Artin group of L, which has one generator for each vertex of L and one relation making two generators commute for each edge.

**Problem.** The Bestvina–Brady group of L is finitely presented exactly when L is simply connected, and it is of type FP<sub>n</sub> exactly when the reduced integral homology of L vanishes in all degrees below n. So if L has the homology of a point but is not simply connected, the group is of type FP<sub>n</sub> for every n and is not finitely presented.

**How the definition helps.** FP<sub>n</sub> is a condition on resolutions, so it can see the homology of L and miss its fundamental group; without a finiteness property defined by resolutions the theorem cannot be stated. The work goes into Bestvina and Brady's Morse theory on the cube complex on which the right-angled Artin group acts (our own). There the ascending and descending links of every vertex are copies of L, so the level sets of the height function inherit the connectivity or the vanishing homology of L (our own). Wikipedia notes a bridge in the other direction: a group of type F<sub>2</sub> and FP<sub>n</sub> is of type F<sub>n</sub>.

**Wikipedia:** [Finiteness properties of groups](https://en.wikipedia.org/wiki/Finiteness_properties_of_groups). It says: “for any n ≥ 2 there exists groups which are of type FP<sub>n</sub> but not F<sub>n</sub>.”

**Sources:**

- [M. Bestvina and N. Brady, Morse theory and finiteness properties of groups, Inventiones Mathematicae 129 (1997), 445–470](https://doi.org/10.1007/s002220050168)

### Invariant means make bounded cocycles of amenable groups into dual modules coboundaries

**Remember:** A discrete group Γ is amenable if it has an invariant mean, a left-translation-invariant positive linear functional m on bounded functions Γ → ℝ with m(1) = 1.

*True by definition.* MSC 20J06 (Cohomology of groups), 43A07. arXiv math.GR, math.FA. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A discrete group Γ is amenable if it has an invariant mean. This is a positive linear functional m on the bounded real functions on Γ with m(1) = 1. Invariant means that m(h ↦ u(gh)) = m(u) for every bounded u and every g ∈ Γ.

**Problem.** Suppose an amenable discrete group Γ acts by linear isometries on a Banach space E, with the induced dual action on E\*. Every bounded 1-cocycle f from Γ to E\* satisfies f(g) = g·φ − φ for some φ ∈ E\* and every g ∈ Γ.

**How the definition helps.** Average the bounded functions h ↦ f(h)(x) with the mean to get a bounded linear functional ψ on E, extending the mean complex-linearly if needed (our own). Averaging the cocycle identity f(gh) = f(g) + g·f(h) over h and using invariance gives ψ = f(g) + g·ψ. So φ = −ψ satisfies f(g) = g·φ − φ (our own).

**Wikipedia:** [Amenable group](https://en.wikipedia.org/wiki/Amenable_group). It says: “If Γ acts by isometries on a (separable) Banach space E and f in ℓ∞(Γ, E\*) is a bounded 1-cocycle, i.e. f(gh) = f(g) + g·f(h), then f is a 1-coboundary”

**Sources:**

- [Barry Edward Johnson, Cohomology in Banach algebras, Memoirs of the American Mathematical Society 127 (1972)](https://doi.org/10.1090/memo/0127)

### Mislin's completion vanishes on every object of finite projective dimension

**Remember:** For a cohomological functor Tⁿ turning short exact sequences into long ones, its Mislin completion T̂ is the universal cohomological functor under T vanishing on projectives.

*True by definition.* MSC 20J06 (Cohomology of groups), 18G15. arXiv math.GR, math.KT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A cohomological functor is a family of functors Tⁿ, for all integers n, that turns short exact sequences into long exact sequences. Its Mislin completion T̂ is the universal such functor under T that vanishes on projective objects.

**Problem.** If an object M has finite projective dimension, then T̂ⁿ(M) = 0 for every integer n. So complete cohomology, the Mislin completion of group cohomology, vanishes for every group of finite cohomological dimension.

**How the definition helps.** Vanishing on projectives turns the long exact sequence for 0 → K → P → M → 0 into isomorphisms T̂ⁿ(M) ≅ T̂ⁿ⁺¹(K). Iterating along a finite projective resolution ends at a projective, where every degree vanishes (our own). For groups of finite cohomological dimension, the trivial module has such a resolution, giving vanishing of complete group cohomology (our own).

**Paper or page:** [On a Completion of Cohomological Functors Generalising Tate Cohomology II, Lemma 1.1](https://arxiv.org/abs/2405.03634v2). It says: “If M ∈ obj(𝒞) has finite projective dimension, then T̂ⁿ(M) = 0 for every n ∈ ℤ.”

**Sources:**

- [Guido Mislin, Tate cohomology for arbitrary groups via satellites, Topology and its Applications 56 (1994) 293–300](https://doi.org/10.1016/0166-8641(94)90081-7)
- [Max Gheorghiu, On a Completion of Cohomological Functors Generalising Tate Cohomology II, arXiv:2405.03634 (2024)](https://arxiv.org/abs/2405.03634)

### Profinite completion's universal property gives every group separable first cohomology

**Remember:** The profinite completion Γ̂ is the inverse limit of finite quotients of Γ, and every homomorphism from Γ to a finite discrete group factors uniquely and continuously through Γ → Γ̂.

*True by definition.* MSC 20J06 (Cohomology of groups), 20E18. arXiv math.GR. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** The profinite completion Γ̂ is the inverse limit of the finite quotients of Γ, with its canonical map ι from Γ. Every homomorphism from Γ to a finite discrete group factors uniquely through ι by a continuous homomorphism.

**Problem.** Every group has separable cohomology in degree 1. That is, for every finite Γ̂-module M, the map from continuous H¹(Γ̂, M) to H¹(Γ, M) is an isomorphism.

**How the definition helps.** Let q be the action map from Γ onto its finite image Q in the automorphism group of M. A derivation f into M is the same as a homomorphism g ↦ (f(g), q(g)) into the finite group M ⋊ Q (our own). It extends uniquely and continuously to Γ̂, and density keeps the second coordinate equal to q, so f extends. Principal derivations match on both sides, giving the isomorphism on H¹ (our own).

**Paper or page:** [Cohomological Separability of Baumslag--Solitar groups and Their Generalisations, Lemma 2.4](https://arxiv.org/abs/2406.03960v1), [Cohomological Separability of Baumslag--Solitar groups and Their Generalisations, Lemma 3.2](https://arxiv.org/abs/2406.03960v1). It says: “All groups have separable cohomology in dimension 1.”

**Sources:**

- [William D. Cohen and Julian Wykowski, Cohomological Separability of Baumslag–Solitar groups and Their Generalisations, arXiv:2406.03960 (2024)](https://arxiv.org/abs/2406.03960)
- [Jean-Pierre Serre, Galois Cohomology, Springer (1997)](https://doi.org/10.1007/978-3-642-59141-9)

### Quasimorphisms are exactly the cochains whose coboundaries are bounded

**Remember:** A quasimorphism f: G → ℝ has finite defect sup \|f(gh) − f(g) − f(h)\|, and bounded cohomology H<sub>b</sub><sup>2</sup>(G; ℝ) computes H<sup>2</sup>(G; ℝ) using bounded cochains only.

*True by definition. Confidence: medium.* MSC 20J06 (Cohomology of groups), 20F65. arXiv math.GR. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A quasimorphism on a group G is a function f: G → ℝ whose defect D(f) = sup \|f(gh) − f(g) − f(h)\| is finite. Bounded cohomology H<sub>b</sub><sup>2</sup>(G; ℝ) is computed like the group cohomology H<sup>2</sup>(G; ℝ), but from bounded cochains only; in both, the coboundary of a function f on G is the function (g, h) ↦ f(g) + f(h) − f(gh).

**Problem.** For every group G, the kernel of the comparison map H<sub>b</sub><sup>2</sup>(G; ℝ) → H<sup>2</sup>(G; ℝ), which forgets boundedness, is the space of quasimorphisms modulo the sums of a homomorphism and a bounded function. Since H<sup>2</sup>(F<sub>2</sub>; ℝ) = 0, Brooks's counting quasimorphisms make H<sub>b</sub><sup>2</sup>(F<sub>2</sub>; ℝ) infinite-dimensional.

**How the definition helps.** A bounded 2-cocycle that is zero in ordinary cohomology is the coboundary of some function f, and that coboundary is bounded exactly when f is a quasimorphism. It is the coboundary of a bounded function exactly when f differs from a bounded function by a function with zero coboundary, that is, by a homomorphism (our own). The work went into constructing many quasimorphisms, such as the counting quasimorphisms on free groups.

**Wikipedia:** [Quasimorphism](https://en.wikipedia.org/wiki/Quasimorphism), [Robert W. Brooks](https://en.wikipedia.org/wiki/Robert_W._Brooks). It says: “The sum of a group homomorphism and a bounded function is also a quasimorphism”

**Sources:**

- [R. Frigerio, Bounded Cohomology of Discrete Groups, Mathematical Surveys and Monographs 227, AMS, 2017](https://doi.org/10.1090/surv/227)

### The twisting identity makes the twisted product of monoids associative

**Remember:** A twisting Φ: S × S → ℕ satisfies Φ(a,b) + Φ(ab,c) = Φ(a,bc) + Φ(b,c) and twists M × S by (i,a)(j,b) = (i + j + Φ(a,b)q, ab) for commutative monoid M and q ∈ M.

*True by definition.* MSC 20M10 (General structure theory for semigroups), 20M20. arXiv math.GR, math.RA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A twisting on a monoid S is a map Φ: S × S → ℕ with Φ(a,b) + Φ(ab,c) = Φ(a,bc) + Φ(b,c) for all a, b, c. Let M be an additive commutative monoid and q an element of M. The twisted product on M × S is (i,a)(j,b) = (i + j + Φ(a,b)q, ab).

**Problem.** The twisted product is associative. Such products appear for diagram monoids, where Φ counts the floating components made by joining diagrams.

**How the definition helps.** Both bracketings give first coordinate i + j + k plus q times Φ(a,b) + Φ(ab,c) or Φ(a,bc) + Φ(b,c), and the twisting identity makes these equal (our own). Associativity of S matches the second coordinates (our own).

**Paper or page:** [Twisted products of monoids](https://arxiv.org/abs/2507.04486v2). It says: “A twisting of a monoid S is a map Φ:S×S→ℕ satisfying the identity Φ(a,b) + Φ(ab,c) = Φ(a,bc) + Φ(b,c).”

**Sources:**

- [James East, Robert D. Gray, P. A. Azeef Muhammed, Nik Ruškuc, Twisted products of monoids, arXiv:2507.04486v2 (2025)](https://arxiv.org/abs/2507.04486v2)

### ACCP on generators characterizes atomic monoids

**Remember:** ACCP on a ∈ M stabilizes ascending principal two-sided ideal chains from MaM, and M is atomic if every nonunit is a finite product of atoms not splitting into two nonunits.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 20M13 (Arithmetic theory of semigroups), 13A05. arXiv math.AC, math.RA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An element a of a monoid M satisfies the ascending chain condition on principal ideals (ACCP) if every ascending chain of principal two-sided ideals starting at MaM stabilizes. A monoid is atomic if every nonunit is a finite product of atoms, nonunits that are not products of two nonunits.

**Problem.** An acyclic monoid is atomic exactly when it has a generating set each of whose elements satisfies the ACCP. Acyclic means that x = uxv only when u and v are units.

**How the definition helps.** In an atomic acyclic monoid, the atoms and the units form a generating set, and each atom satisfies the ACCP (our own reading). So asking the ACCP only of a generating set is weak enough to hold in every atomic acyclic monoid (our own reading). The converse is the hard direction, and it rests on the paper's Theorem 2.4 on monoids with a preorder (our own reading).

**Paper or page:** [A characterization of atomicity](https://arxiv.org/abs/2209.05238v2). It says: “An acyclic monoid is atomic if and only if it has a generating set each of whose elements satisfies the ACCP.”

**Sources:**

- [Salvatore Tringali, A characterization of atomicity, arXiv:2209.05238 (2022), Math. Proc. Cambridge Phil. Soc. 175 (2023), No. 2, 459-465](https://arxiv.org/abs/2209.05238v2)
- [Anne Grams, Atomic rings and the ascending chain condition for principal ideals, Math. Proc. Cambridge Phil. Soc. 75 (1974), 321-329](https://doi.org/10.1017/s0305004100048532)

### One purity test for monoid acts detects exactly the right coherent monoids

**Remember:** S is right coherent if finitely generated subacts of finitely presented right acts are finitely presented, and maps to mfp-pure A from finitely presented subacts of cyclic ones extend.

*Makes the theorem clean to state or prove.* MSC 20M30 (Representation of semigroups; actions of semigroups on sets), 20M50. arXiv math.GR, math.RA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A monoid S is right coherent if every finitely generated subact of a finitely presented right S-act is finitely presented. A right act A is absolutely pure if every map into A from such a subact extends over its ambient act. It is mfp-pure if this holds for finitely presented subacts of cyclic finitely presented acts.

**Problem.** A monoid S is right coherent exactly when every mfp-pure right S-act is absolutely pure. Absolutely pure acts are always mfp-pure, so the condition says the two classes coincide.

**How the definition helps.** Coherence makes the finitely generated test subacts finitely presented, so the narrower mfp test reaches them (our own). The paper's characterization also handles the restriction to cyclic ambient acts and proves the converse. Testing finitely generated subacts of cyclic finitely presented acts instead gives almost purity, which can match absolute purity without coherence (our own).

**Paper or page:** [Coherency for monoids and purity for their acts](https://arxiv.org/abs/2209.01915v3). It says: “Our second main result is that a monoid S is right coherent if and only if the classes of mfp-pure and absolutely pure S-acts coincide”

**Sources:**

- [Yang Dandan, Victoria Gould, Coherency for monoids and purity for their acts, arXiv:2209.01915v3 (2023)](https://arxiv.org/abs/2209.01915v3)

### The density model makes random groups collapse above density one half by a birthday count

**Remember:** Gromov's density-d random group has m ≥ 2 generators and (2m−1)<sup>dℓ</sup> uniform reduced length-ℓ relators, with overwhelming probability meaning probability → 1 as ℓ → ∞.

*True by definition.* MSC 20P05 (Probabilistic methods in group theory), 20F67, 20F06. arXiv math.GR, math.PR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** In Gromov's density model, a random group has m ≥ 2 generators and (2m−1)<sup>dℓ</sup> relators, chosen uniformly and independently among the reduced words of length ℓ; the number d between 0 and 1 is the density. A property holds with overwhelming probability if its probability tends to 1 as ℓ → ∞.

**Problem.** Gromov and Ollivier: at density d &gt; 1/2 a random group is trivial or of order 2 with overwhelming probability, and at density d &lt; 1/2 it is infinite and hyperbolic with overwhelming probability.

**How the definition helps.** There are about (2m−1)<sup>ℓ</sup> reduced words of length ℓ, so with d &gt; 1/2 the number of relators is much larger than the square root of the number of possible first ℓ − 1 letters, and by the birthday paradox some two relators ua and ub differ only in the last letter (our own). Then a = b in the group, and with overwhelming probability this happens for every such pair of letters, so all generators are equal to each other and to their inverses and the group has order at most 2 (our own). The work goes into the case d &lt; 1/2, where Ollivier proves a linear isoperimetric inequality for the van Kampen diagrams of a random presentation (our own).

**Wikipedia:** [Random group](https://en.wikipedia.org/wiki/Random_group). It says: “below the threshold the resulting random group is infinite and hyperbolic.”

**Sources:**

- [Y. Ollivier, Sharp phase transition theorems for hyperbolicity of random groups, Geometric and Functional Analysis 14 (2004) 595–679](https://doi.org/10.1007/s00039-004-0470-y)
- [Y. Ollivier, A January 2005 invitation to random groups, Ensaios Matemáticos 10, Sociedade Brasileira de Matemática (2005)](https://doi.org/10.21711/217504322005/em101)
