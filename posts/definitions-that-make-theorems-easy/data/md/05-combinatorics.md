### Counting fixed points as cycles gives Cayley's distance formula

**Remember:** The Cayley distance between two permutations of n elements is the minimum number of two-element swaps turning one into the other.

*Rules out counterexamples. Confidence: medium.* MSC 05A05 (Permutations, words, matrices), 20B30. arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Cayley distance between two permutations of n elements is the least number of swaps of two elements that turns one into the other. When counting the cycles of a permutation, each fixed point counts as a cycle of length 1.

**Problem.** The Cayley distance between π and σ equals n minus the number of cycles of π∘σ⁻¹.

**How the definition helps.** With fixed points counted, the identity has exactly n cycles, and each swap changes the cycle count by exactly one, because it splits one cycle or merges two (our own). So reaching the identity from π∘σ⁻¹ takes at least n minus its cycle count swaps. Splitting one element off a nontrivial cycle at each step attains this bound (our own).

**Paper or page:** [Improving the Gilbert-Varshamov bound for permutation Codes in the Cayley metric and Kendall $τ$-Metric](https://arxiv.org/abs/2404.15126). It says: “The Cayley distance distance dC(π,σ) between π and σ equals n minus the number of permutation cycles in π∘σ⁻¹”

**Sources:**

- [The Nguyen, Improving the Gilbert–Varshamov bound for permutation codes in the Cayley metric and Kendall τ-metric, arXiv:2404.15126 (2024)](https://arxiv.org/abs/2404.15126)

### Cycle lengths give permutation sign

**Remember:** The sign of a finite-set permutation is +1 if its disjoint cycle decomposition has an even number of even-length cycles, and −1 otherwise.

*True by definition.* MSC 05A05 (Permutations, words, matrices). arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The sign of a permutation of a finite set is +1 if its disjoint cycle decomposition has an even number of cycles of even length, and −1 otherwise. Fixed points count as cycles of length 1.

**Problem.** Composing a permutation with a swap reverses its sign. So any expression as k swaps gives sign (−1)ᵏ, and all such expressions have the same parity of length.

**How the definition helps.** A swap either merges two cycles or splits one cycle into two, and the total length stays the same. In each case the number of even cycles changes by exactly one, so the sign reverses. The identity has sign +1, so k swaps give (−1)ᵏ.

**nLab:** [signature of a permutation](https://ncatlab.org/nlab/show/signature+of+a+permutation). It says: “Each cycle of period k contributes a sign (−1)ᵏ⁻¹, and the overall sign is the product of these contributions taken over all the cycles.”

**Sources:** none listed.

### Permutation matrices compose on basis vectors

**Remember:** The permutation matrix of σ sends each standard basis vector e<sub>j</sub> to e\_σ(j), putting 1 in row σ(j) of column j and 0 elsewhere.

*True by definition.* MSC 05A05 (Permutations, words, matrices). arXiv math.CO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The matrix of a permutation σ sends the jth standard basis vector e<sub>j</sub> to e\_σ(j). So column j has a 1 in row σ(j) and zeros elsewhere.

**Problem.** The matrix for applying τ and then σ equals the matrix of σ times the matrix of τ.

**How the definition helps.** With this definition, a matrix product moves each basis vector by the two permutations in turn (our own). The matrix of τ sends e<sub>j</sub> to e\_τ(j), and the matrix of σ then sends it to e\_σ(τ(j)) (our own). That is what the matrix of σ∘τ does, and a linear map is fixed by its values on a basis (our own).

**Wikipedia:** [Permutation matrix](https://en.wikipedia.org/wiki/Permutation_matrix). It says: “pre-multiplying just once by the combined Cσ∘τ.”

**Sources:** none listed.

### Reading a permutation backward gives Eulerian symmetry

**Remember:** The Eulerian number A(n, k) counts permutations of 1 through n with k descents, positions whose next entry is smaller.

*True by definition.* MSC 05A05 (Permutations, words, matrices), 05A10. arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A descent of a permutation is a position whose next entry is smaller, and a rise is a position whose next entry is larger. The Eulerian number A(n,k) counts the permutations of 1 through n with exactly k descents.

**Problem.** For n ≥ 1 and 0 ≤ k &lt; n, A(n,k) equals A(n,n − 1 − k).

**How the definition helps.** Reversing a permutation turns its descents into rises and its rises into descents. Each of the n − 1 adjacent positions is one or the other, so k descents become n − 1 − k, and reversing twice gives back the original. Starting instead from the coefficients in Worpitzky’s identity would first require proving that they count descents (our own).

**Wikipedia:** [Eulerian number](https://en.wikipedia.org/wiki/Eulerian_number). It says: “Fully reversing a permutation with k ascents creates another permutation in which there are n-k-1 ascents.”

**Sources:** none listed.

### Binomial coefficients outside Pascal's triangle are zero

**Remember:** For every integer k, the binomial coefficient C(n, k) counts k-element subsets of an n-element set, so C(n, k) = 0 when k &lt; 0 or k &gt; n.

*Makes the theorem clean to state or prove.* MSC 05A10 (Factorials, binomial coefficients, combinatorial functions). arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** C(n,k) is the number of k-element subsets of an n-element set, for every integer k. So C(n,k) = 0 when k &lt; 0 or k &gt; n, because no subset has that size.

**Problem.** For every integer n ≥ 1 and every integer k, Pascal’s rule reads C(n,k) = C(n−1,k−1) + C(n−1,k), including the boundary cases.

**How the definition helps.** With the subset count for every k, Pascal’s rule needs no boundary cases. Split the k-element subsets by whether they contain a fixed element: the two parts have C(n − 1,k − 1) and C(n − 1,k) members, and either count may be zero (our own).

**Wikipedia:** [Binomial coefficient](https://en.wikipedia.org/wiki/Binomial_coefficient). It says: “this causes most binomial coefficient identities to fail, and thus is not widely used by the majority of definitions”

**Sources:** none listed.

### Binomial coefficients with any top number give Newton's series

**Remember:** For any complex α and integer k ≥ 0, the binomial coefficient C(α, k) is the k-factor falling product α(α − 1)⋯(α − k + 1) divided by k!.

*Makes the theorem clean to state or prove.* MSC 05A10 (Factorials, binomial coefficients, combinatorial functions), 30B10. arXiv math.CO, math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For any complex number α and nonnegative integer k, C(α,k) = α(α − 1)⋯(α − k + 1)/k!, a product of k factors falling by 1, divided by k!. The formula needs no counting, so α may be negative, fractional or complex.

**Problem.** For complex α and \|X\| &lt; 1, Newton’s binomial series gives (1 + X)ᵅ = ∑ₖ₌₀<sup>∞</sup> C(α,k) Xᵏ. The power uses the analytic branch with value 1 at X = 0.

**How the definition helps.** The falling product gives one coefficient formula for every complex α, so the series can be written at all. Newton’s binomial series theorem supplies the identity on \|X\| &lt; 1 (our own). For a nonnegative integer α, every coefficient with k &gt; α has the factor 0, so the series becomes the binomial formula.

**Wikipedia:** [Binomial coefficient](https://en.wikipedia.org/wiki/Binomial_coefficient). It says: “If α is a nonnegative integer n, then all terms with k &gt; n are zero, and the infinite series becomes a finite sum, thereby recovering the binomial formula.”

**Sources:** none listed.

### Choosing letters makes the multinomial theorem a count of words

**Remember:** The multinomial coefficient of k₁, …, kₘ summing to n counts n-letter words with k₁ copies of the first letter, k₂ of the second, and so on.

*True by definition.* MSC 05A10 (Factorials, binomial coefficients, combinatorial functions). arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The multinomial coefficient of k₁, …, kₘ, nonnegative integers with sum n, counts words of length n. It counts those with k₁ copies of the first letter, k₂ copies of the second, and so on.

**Problem.** In the nth power of a sum of distinct variables, each coefficient equals the multinomial coefficient for its exponents. The exponents are nonnegative integers with sum n.

**How the definition helps.** Expanding the nth power picks one variable from each of the n factors, which is a word of length n. Words with the same letter counts give the same monomial, so its coefficient is the number of such words. The formula n!/(k₁!⋯kₘ!) follows because permuting the copies of one letter leaves a word unchanged (our own).

**nLab:** [multinomial coefficient](https://ncatlab.org/nlab/show/multinomial+coefficient). It says: “This number is the number of ways of drawing k₁ elements and then k₂ elements and so forth from n elements, all in an unordered way.”

**Paper or page:** [Multinomial Theorem](https://proofwiki.org/wiki/Multinomial_Theorem). It says: “(n choose k₁, k₂, …, kₘ) = n!/(k₁! k₂! ⋯ kₘ!) denotes a multinomial coefficient.”

**Sources:** none listed.

### Counting ordered blocks factors multinomial coefficients into binomial coefficients

**Remember:** A multinomial coefficient counts ways to divide an n-element set into labeled, possibly empty boxes of sizes k₁, …, kₘ summing to n.

*True by definition.* MSC 05A10 (Factorials, binomial coefficients, combinatorial functions). arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A multinomial coefficient counts the ways to divide an n-element set into labeled boxes of given sizes k₁, …, kₘ with sum n. Boxes may be empty.

**Problem.** A multinomial coefficient is the product of the successive binomial coefficients for choosing each box from the elements still free.

**How the definition helps.** Filling the boxes in order turns one division into successive subset choices, each from the elements still free. Each binomial coefficient counts the choices for the next box, and a division’s boxes recover those choices, so the product counts each division once (our own). The factorial formula would instead need cancellation of the factorials of the remaining sizes.

**nLab:** [multinomial coefficient](https://ncatlab.org/nlab/show/multinomial+coefficient). It says: “This number is the number of ways of drawing k₁ elements and then k₂ elements and so forth from n elements, all in an unordered way.”

**Sources:** none listed.

### Counting subsets makes binomial coefficients integers

**Remember:** For nonnegative integers n and k, the binomial coefficient n choose k counts the k-element subsets of an n-element set.

*True by definition.* MSC 05A10 (Factorials, binomial coefficients, combinatorial functions). arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For nonnegative integers n and k, n choose k is the number of k-element subsets of an n-element set.

**Problem.** For integers 0 ≤ k ≤ n, the quotient n!/(k!(n − k)!) is an integer.

**How the definition helps.** A number of subsets is an integer, so n choose k is an integer. The work moves to showing that n choose k equals the quotient. Count the n!/(n − k)! ordered choices of k distinct elements, then divide by the k! orders of each subset (our own).

**Wikipedia:** [Binomial coefficient](https://en.wikipedia.org/wiki/Binomial_coefficient). It says: “This shows in particular that (ⁿₖ) is a natural number for any natural numbers n and k.”

**Paper or page:** [Binomial Coefficient is Integer](https://proofwiki.org/wiki/Binomial_Coefficient_is_Integer). It says: “Then (ⁿₖ) is an integer.”

**Sources:** none listed.

### Counting subsets makes Pascal's rule a one-line split

**Remember:** C(n,k) counts the k-element subsets of an n-element set.

*True by definition.* MSC 05A10 (Factorials, binomial coefficients, combinatorial functions), 05A19. arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** C(n,k) is the number of k-element subsets of an n-element set.

**Problem.** Let n and k be integers with 0 &lt; k &lt; n. Then C(n, k) = C(n − 1, k − 1) + C(n − 1, k).

**How the definition helps.** Fix one element: each k-element subset either contains it or does not. Those containing it match the (k − 1)-element subsets of the other n − 1 elements, and those missing it match the k-element subsets. Adding the two counts gives Pascal’s rule.

**Wikipedia:** [Pascal's rule](https://en.wikipedia.org/wiki/Pascal%27s_rule). It says: “Every subset of k elements either contains X or not.”

**Sources:** none listed.

### Counting subsets makes the binomial theorem a matter of choosing factors

**Remember:** C(n,k) counts the k-element subsets of an n-element set, such as choosing which k factors of (x + y)ⁿ supply y.

*True by definition.* MSC 05A10 (Factorials, binomial coefficients, combinatorial functions), 05A19. arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** C(n,k) is the number of k-element subsets of an n-element set, such as the ways to pick which k of the n factors of (x + y)ⁿ supply y.

**Problem.** For every natural number n, (x + y)ⁿ is the sum over k from 0 to n of C(n, k) xⁿ⁻ᵏyᵏ. This holds in every commutative ring.

**How the definition helps.** Expanding (x + y)ⁿ by distributivity gives one term for each subset of factors that supply y (our own). Since multiplication commutes, a subset of size k gives xⁿ⁻ᵏyᵏ. So the coefficient of xⁿ⁻ᵏyᵏ is the number of such subsets, C(n,k).

**Wikipedia:** [Binomial theorem](https://en.wikipedia.org/wiki/Binomial_theorem). It says: “C(n, k), either by definition, or by a short combinatorial argument if one is defining C(n, k) as n!/(k! (n−k)!).”

**Sources:** none listed.

### Cycles give the Stirling recurrence

**Remember:** The unsigned Stirling number c(n,k) counts permutations of n elements with k cycles, counting fixed elements as length-1 cycles.

*True by definition.* MSC 05A10 (Factorials, binomial coefficients, combinatorial functions). arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The unsigned Stirling number c(n,k) counts the permutations of n elements with exactly k cycles, where a fixed element counts as a cycle of length one.

**Problem.** For integers n ≥ 1 and k ≥ 1, c(n + 1,k) = n c(n,k) + c(n,k − 1).

**How the definition helps.** A new element either forms a cycle alone, which adds a cycle, or goes right after one of the n old elements in its cycle, which keeps the count. Deleting the new element gives back the old permutation in both cases. So c(n + 1,k) = n c(n,k) + c(n,k − 1).

**Wikipedia:** [Stirling numbers of the first kind](https://en.wikipedia.org/wiki/Stirling_numbers_of_the_first_kind). It says: “We prove the recurrence relation using the definition of Stirling numbers in terms of permutations with a given number of cycles”

**Sources:** none listed.

### Defining binomial coefficients as repeated sums of ones simplifies nested sums

**Remember:** Starting from a zero-indexed row of ones and taking running totals k times yields the binomial coefficient C(n + k, k) at index n.

*True by definition.* MSC 05A10 (Factorials, binomial coefficients, combinatorial functions), 05A15. arXiv math.CO, math.GM. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Define binomial coefficients by repeated sums of ones. Start with a row of ones indexed from zero, and replace each term by the running total of all terms up to it. The binomial coefficient C(n + k, k) is term n after k such steps.

**Problem.** Take the running totals of a sequence a from index q, and repeat this m ≥ 1 times in all. For n ≥ q, term n of the result is ∑ᵢ₌qⁿ C(n−i+m−1,m−1)aᵢ.

**How the definition helps.** After m running-total steps, aᵢ is counted once for each chain of m − 1 weakly increasing indices from i to n (our own). Those chains are counted by m − 1 running totals of ones at index n − i. So the definition gives the weight C(n − i + m − 1, m − 1).

**Paper or page:** [Repeated Sums and Binomial Coefficients](https://arxiv.org/abs/2102.12391v2), [Repeated Sums and Binomial Coefficients](https://arxiv.org/abs/2102.12391v2). It says: “In this paper, we introduce a new way of defining binomial coefficients as repeated sums of ones.”

**Sources:**

- [Roudy El Haddad, Repeated Sums and Binomial Coefficients, arXiv:2102.12391v2 (2021)](https://arxiv.org/abs/2102.12391v2)

### Falling factorials simplify finite differences

**Remember:** The falling factorial Fₘ(x) is the m-factor product x(x − 1)⋯(x − m + 1), with F₀(x) = 1.

*True by definition.* MSC 05A10 (Factorials, binomial coefficients, combinatorial functions). arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The falling factorial Fₘ(x) is the product of m consecutive factors x(x − 1)⋯(x − m + 1), with F₀(x) = 1.

**Problem.** For m ≥ 1, Fₘ(x + 1) − Fₘ(x) = m Fₘ₋₁(x).

**How the definition helps.** Fₘ(x + 1) and Fₘ(x) share the m − 1 factors x(x − 1)⋯(x − m + 2), which form Fₘ₋₁(x) (our own). The remaining end factors are x + 1 and x − m + 1, which differ by m (our own). So the difference is m Fₘ₋₁(x).

**Paper or page:** [Forward Difference of Falling Factorial](https://proofwiki.org/wiki/Forward_Difference_of_Falling_Factorial). It says: “Δ(xᵐ̲) = m x⁽ᵐ⁻¹⁾̲”

**Sources:** none listed.

### Marked paths explain Pascal’s weights

**Remember:** Entry k in row n of Pascal’s triangle counts n-step down-left or down-right paths with exactly k down-right steps.

*True by definition.* MSC 05A10 (Factorials, binomial coefficients, combinatorial functions), 97K20. arXiv math.CO, math.HO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Entry k in row n of Pascal’s triangle counts the paths of n steps, each down-left or down-right, with exactly k down-right steps.

**Problem.** For n ≥ 1, the sum of k times the entry in column k of row n is n · 2ⁿ⁻¹.

**How the definition helps.** Counting paths turns the weight k into a choice of one marked down-right step, so the sum counts paths with one marked down-right step. Choose the position of the marked step in n ways (our own). Each of the other n − 1 steps then goes either way, which gives 2ⁿ⁻¹ choices.

**Paper or page:** [Arrow-chasing in Pascal's triangle -- Visual proofs for summation formulas involving binomial coefficients](https://arxiv.org/abs/2508.16388). It says: “\\sum \\limits <sub>k=0</sub><sup>nk\\cdot</sup> \\binom nk=n\\cdot 2<sup>n-1</sup>”

**Sources:**

- [Regula Krapf, Arrow-chasing in Pascal's triangle -- Visual proofs for summation formulas involving binomial coefficients](https://arxiv.org/abs/2508.16388)

### Marking a member gives the binomial absorption identity

**Remember:** Since n choose k counts k-element subsets of an n-element set, k times it counts k-element subsets with one marked member.

*True by definition.* MSC 05A10 (Factorials, binomial coefficients, combinatorial functions), 05A19. arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** n choose k is the number of k-element subsets of an n-element set. So k times it counts marked subsets, k-element subsets with one member singled out.

**Problem.** For 1 ≤ k ≤ n, k times (n choose k) equals n times (n − 1 choose k − 1).

**How the definition helps.** Both sides count marked subsets, chosen in two orders. Choosing the subset first gives n choose k subsets with k marks each (our own). Choosing the mark first gives n marks, and then the other k − 1 members come from the remaining n − 1 elements.

**Wikipedia:** [Double counting (proof technique)](https://en.wikipedia.org/wiki/Double_counting_%28proof_technique%29). It says: “Double counting can also be used to prove the following identity related to binomial coefficient”

**Sources:** none listed.

### Setting 0! = 1 keeps the binomial formulas exact

**Remember:** The factorial n! multiplies 1·2·…·n to count arrangements of n objects, with 0! defined as the empty product 1.

*Makes the theorem clean to state or prove.* MSC 05A10 (Factorials, binomial coefficients, combinatorial functions). arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The factorial n! is the product 1·2·…·n, the number of ways to arrange n objects. For n = 0 it is the empty product, with no factors, so 0! = 1.

**Problem.** For integers 0 ≤ k ≤ n, C(n,k) = n!/(k!(n−k)!), and n! = n·(n−1)! for every n ≥ 1. The exponential series eˣ = ∑ₙ≥₀ xⁿ/n! includes its constant term x⁰/0!.

**How the definition helps.** With 0! = 1, these formulas need no special cases at the edges. For example, C(n,n) = n!/(n!·0!) = 1, and the recurrence gives 1! = 1·0!.

**Wikipedia:** [Factorial](https://en.wikipedia.org/wiki/Factorial), [Empty product](https://en.wikipedia.org/wiki/Empty_product). It says: “This convention makes many identities in combinatorics valid for all valid choices of their parameters.”

**Sources:** none listed.

### Setting 0⁰ = 1 makes the binomial theorem hold at zero

**Remember:** x⁰ is the empty product, so it is 1 for every x.

*Makes the theorem clean to state or prove.* MSC 05A10 (Factorials, binomial coefficients, combinatorial functions), 13B25. arXiv math.CO, math.AC. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** x⁰ is the empty product, with no factors, so it equals 1 for every x. In algebra and combinatorics this includes 0⁰ = 1.

**Problem.** With 0⁰ = 1, the binomial theorem (1+x)ⁿ = Σ C(n,k)xᵏ holds at x = 0. So do the identities 1/(1−x) = Σ xⁿ and eˣ = Σ xⁿ/n!.

**How the definition helps.** A polynomial or power series a₀x⁰ + a₁x + ⋯ must take the value a₀ at x = 0, and this needs 0⁰ = 1. So these identities hold at x = 0 with no special case. In analysis 0⁰ stays an indeterminate form for limits, because xʸ has no limit at (0, 0).

**Wikipedia:** [Zero to the power of zero](https://en.wikipedia.org/wiki/Zero_to_the_power_of_zero). It says: “Defining 0⁰ = 1 is necessary for many polynomial identities. For example, the binomial theorem (1+x)ⁿ = ∑ₖ₌₀ⁿ C(n,k) xᵏ holds for x = 0 only if 0⁰ = 1.”

**Sources:**

- [D. E. Knuth, Two Notes on Notation, American Mathematical Monthly 99 (1992) 403–422](https://doi.org/10.1080/00029890.1992.11995869)

### A fixed boundary edge turns triangulations into binary trees

**Remember:** In a full ordered binary tree each vertex has zero or two ordered children, matching how a root edge’s triangle splits a triangulated convex polygon left and right.

*Makes the theorem clean to state or prove.* MSC 05A15 (Exact enumeration problems, generating functions). arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A full ordered binary tree is a rooted tree in which each vertex has either no children or an ordered pair of children. In a triangulated convex polygon, fix one boundary edge as the root edge. The triangle on the root edge cuts the rest into two smaller polygons, left and right in boundary order.

**Problem.** For n ≥ 1, triangulations of a fixed convex polygon with n + 2 vertices correspond to full ordered binary trees with n branching vertices.

**How the definition helps.** The root triangle becomes the root vertex, and its two other sides lead to the left and right children (our own). Continue in each smaller polygon, and put a leaf at a side with no triangle left. In reverse, the size of the left subtree fixes the third vertex of the root triangle, so every diagonal is recovered.

**Wikipedia:** [Catalan number](https://en.wikipedia.org/wiki/Catalan_number). It says: “The dark triangle is the root node, the light triangles correspond to internal nodes of the binary trees”

**Sources:** none listed.

### Balanced parentheses give the Catalan recurrence

**Remember:** C(n) counts balanced strings of n opening and n closing parentheses where every prefix has at least as many openings as closings, with C(0) = 1.

*True by definition.* MSC 05A15 (Exact enumeration problems, generating functions). arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** C(n) counts the balanced strings of n opening and n closing parentheses, in which every prefix has at least as many openings as closings. The empty string counts once, so C(0) = 1.

**Problem.** For n ≥ 1, C(n) equals the sum of C(i)C(n−1−i) over the integers i from 0 to n−1.

**How the definition helps.** Each nonempty balanced string splits uniquely as (A)B, where the first opening parenthesis closes just before B and A and B are balanced (our own). If A has i pairs, then B has n − 1 − i pairs, and any such A and B give a balanced string (our own). Summing over i gives the recurrence.

**nLab:** [Catalan number](https://ncatlab.org/nlab/show/Catalan+number). It says: “strings consisting of n well-balanced pairs of parentheses (also known as "Dyck words")”

**Sources:** none listed.

### Bars make allocation counts binomial

**Remember:** Allocating n identical objects into k labeled, possibly empty bins codes as a row of n stars and k − 1 bars separating the bins.

*True by definition.* MSC 05A15 (Exact enumeration problems, generating functions), 05A19. arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An allocation puts n identical objects into k labeled bins, and bins may be empty. Its stars-and-bars code is a row of n stars and k − 1 bars. The stars before the first bar go in bin 1, those between the first two bars in bin 2, and so on.

**Problem.** For integers n ≥ 0 and k ≥ 1, there are C(n+k−1,k−1) allocations of n identical objects to k labeled bins.

**How the definition helps.** The row has n + k − 1 positions, so an allocation is a choice of which k − 1 positions hold bars (our own). Reading off the runs of stars gives back the allocation, including empty runs at the ends and between two bars (our own).

**Wikipedia:** [Stars and bars (combinatorics)](https://en.wikipedia.org/wiki/Stars_and_bars_%28combinatorics%29). It says: “In terms of configurations involving objects and bins, bins are now allowed to be empty.”

**Sources:** none listed.

### Cycles give a short recurrence for derangements

**Remember:** A derangement is a permutation with no fixed points, meaning every cycle has length at least two.

*Makes the theorem clean to state or prove.* MSC 05A15 (Exact enumeration problems, generating functions), 05A05. arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A derangement is a permutation with no fixed point, that is, every one of its cycles has length at least two.

**Problem.** Let D(n) count derangements of n elements, including D(0) = 1. For n ≥ 2, D(n) = (n − 1)(D(n − 2) + D(n − 1)).

**How the definition helps.** Look at the cycle that contains a marked element and its successor, chosen in n − 1 ways (our own). If that cycle has length two, removing both elements leaves a derangement of n − 2 elements. Otherwise removing the marked element alone leaves a derangement of n − 1 elements, and it goes back in just before its successor.

**Paper or page:** [Recurrence Relation for Number of Derangements on Finite Set](https://proofwiki.org/wiki/Recurrence_Relation_for_Number_of_Derangements_on_Finite_Set). It says: “Dₙ = (n − 1)(Dₙ₋₁ + Dₙ₋₂) where D₁ = 0, D₂ = 1.”

**Sources:** none listed.

### Derangements count permutations with exactly a given number of fixed points

**Remember:** D(m) counts derangements, permutations of m elements with no fixed points, with D(0) = 1 for the empty permutation.

*Rules out counterexamples.* MSC 05A15 (Exact enumeration problems, generating functions), 05A05. arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A derangement is a permutation with no fixed points, that is, no element stays in place. D(m) counts the derangements of m elements, with D(0) = 1 for the empty permutation.

**Problem.** For 0 ≤ k ≤ n, exactly (n choose k) × D(n − k) permutations of n elements have k fixed points.

**How the definition helps.** A permutation with exactly k fixed points is a choice of those k points together with a derangement of the other n − k elements. The derangement makes sure that no further point is fixed, so each permutation is counted once. In our own example, fixing one of three elements and allowing the identity on the other two gives three fixed points.

**Wikipedia:** [Rencontres numbers](https://en.wikipedia.org/wiki/Rencontres_numbers). It says: “choose the k fixed points out of n”

**Sources:** none listed.

### Dyck paths give the Catalan formula by reflection

**Remember:** A Dyck path steps right or up from (0,0) to (n,n) without rising above y = x, and the Catalan number C(n) counts all such paths.

*Makes the theorem clean to state or prove.* MSC 05A15 (Exact enumeration problems, generating functions), 05A10. arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Dyck path goes from (0,0) to (n,n) by unit steps right or up and never rises above the diagonal y = x. The Catalan number C(n) counts the Dyck paths. A bad path is a path between the same points that does rise above the diagonal.

**Problem.** For n ≥ 0, C(n) is (2n choose n) divided by n + 1.

**How the definition helps.** A bad path must touch the line y = x + 1. Reflecting the tail of a bad path after its first touch of that line gives a bijection with all paths to (n − 1, n + 1). So C(n) = (2n choose n) − (2n choose n + 1), which equals (2n choose n)/(n + 1) (our own). At n = 0 the empty path gives C(0) = 1.

**nLab:** [Catalan number](https://ncatlab.org/nlab/show/Catalan+number). It says: “Cₙ = 1/(n+1) (2n choose n)”

**Wikipedia:** [Catalan number](https://en.wikipedia.org/wiki/Catalan_number). It says: “The part of the bad path from P to (n, n) reflected across the line y = x + 1 is the rest of the reflected path.”

**Sources:** none listed.

### Generating functions turn partial sums into a geometric factor

**Remember:** A formal generating function encodes a sequence aₙ as coefficients of zⁿ from n = 0, so multiplying two series gives zⁿ coefficient ∑ aₖbₙ₋ₖ.

*True by definition.* MSC 05A15 (Exact enumeration problems, generating functions). arXiv math.CO. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A formal generating function stores term aₙ of a sequence as the coefficient of zⁿ, starting at n = 0. In a product of two series, the coefficient of zⁿ is ∑ aₖbₙ₋ₖ over k from 0 to n.

**Problem.** If A(z) generates the sequence a₀, a₁, …, then A(z)/(1−z) generates its partial sums. In particular, the harmonic numbers have generating function −log(1−z)/(1−z), with H₀ = 0.

**How the definition helps.** Since 1/(1 − z) = 1 + z + z² + ⋯, every bₖ is 1, so the coefficient of zⁿ in A(z)/(1 − z) is a₀ + ⋯ + aₙ (our own). For the harmonic numbers take a₀ = 0 and aₙ = 1/n for n ≥ 1. Their series is −log(1 − z), found by integrating the geometric series.

**nLab:** [generating function](https://ncatlab.org/nlab/show/generating+function). It says: “Multiplying generating functions in the same variable gives”

**Paper or page:** [Generating Function for Sequence of Partial Sums of Series](https://proofwiki.org/wiki/Generating_Function_for_Sequence_of_Partial_Sums_of_Series). It says: “Let {cₙ} denote the sequence of partial sums of s.”

**Sources:** none listed.

### The last multiplication makes parenthesizations into binary trees

**Remember:** A full ordered binary tree is a leaf or a root with left and right subtrees, matching a single letter or product of two parenthesized products.

*Makes the theorem clean to state or prove.* MSC 05A15 (Exact enumeration problems, generating functions). arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A full ordered binary tree is a leaf, or a root with a left and a right full ordered binary tree. Its size is the number of vertices with children. A fully parenthesized product has the same shape: a single letter, or a product of a left and a right parenthesized product.

**Problem.** For n ≥ 0, fully parenthesized products of n + 1 letters in fixed order correspond exactly to full ordered binary trees of size n.

**How the definition helps.** Both objects follow the same recursive rule, so the last multiplication becomes the root and its two factors become the subtrees. Each letter becomes a leaf, and n + 1 letters need n multiplications, so the tree has n branching vertices. Reading the leaves from left to right and multiplying at each branching vertex inverts the map (our own).

**nLab:** [Catalan number](https://ncatlab.org/nlab/show/Catalan+number). It says: “The mapping T ↦ m(T) defines a bijection from the set Binₙ of isomorphism clases of rooted planar binary trees with n internal vertices to the set Mag(x)ₙ of magma words with n+1 instances of x.”

**Paper or page:** [Number of Distinct Parenthesizations on Word](https://proofwiki.org/wiki/Number_of_Distinct_Parenthesizations_on_Word). It says: “The number of distinct parenthesizations of wₙ is the Catalan number Cₙ₋₁”

**Sources:** none listed.

### With (−1)!! = 1, double factorial formulas start at n = 0

**Remember:** The double factorial (2n−1)!! multiplies the odd integers 1·3⋯(2n−1), with the empty product at n = 0 giving (−1)!! = 1.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 05A15 (Exact enumeration problems, generating functions), 05C70, 60E05. arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The double factorial (2n−1)!! is the product 1·3⋯(2n−1) of the odd numbers up to 2n−1, which equals (2n)!/(2ⁿ n!). At n = 0 it is the empty product, so (−1)!! = 1.

**Problem.** For all n ≥ 0, (2n−1)!! is the number of perfect matchings of a 2n-element set and the 2n-th moment of the standard Gaussian. The sequence with these values at even places and 0 at odd places has exponential generating function exp(x²/2).

**How the definition helps.** With (−1)!! = 1, each formula holds at n = 0 without a special case (our own). Pairing a fixed element with one of the 2n − 1 others gives the matching recurrence, and Gaussian integration by parts gives the same recurrence for moments. Dividing by (2n)! gives 1/(2ⁿ n!), the coefficient of x²ⁿ in exp(x²/2) (our own).

**nLab:** [double factorial](https://ncatlab.org/nlab/show/double+factorial). It says: “(2n−1)!! = (1/2ⁿ)(2n)!/n! so that in particular, (−1)!! is defined to be 1.”

**Sources:** none listed.

### Binary counts match odd and distinct partitions

**Remember:** Glaisher’s map writes each odd part d’s multiplicity in binary and replaces those copies with one part d·2ⁱ for each 1-bit at position i.

*True by definition.* MSC 05A17 (Combinatorial aspects of partitions of integers), 11P81. arXiv math.CO, math.NT. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Glaisher’s map acts on a partition of n into odd parts. For each odd part d, write the number of copies of d in binary. Replace those copies by one part d·2ⁱ for each binary digit 1 in position i.

**Problem.** For every positive integer n, the number of partitions of n into odd parts equals the number into distinct parts.

**How the definition helps.** Replacing each group of 2ⁱ copies of d by one part d·2ⁱ keeps the total n and gives distinct parts (our own). The inverse writes each distinct part uniquely as an odd number times a power of two (our own). Unique binary expansion makes the two maps undo each other (our own).

**Wikipedia:** [Glaisher's theorem](https://en.wikipedia.org/wiki/Glaisher%27s_theorem). It says: “the number of partitions of n into distinct parts is equal to the number of partitions of n into odd parts.”

**Sources:** none listed.

### Positive parts give every n exactly 2ⁿ⁻¹ compositions

**Remember:** A composition writes n as an ordered sum of positive integers, empty for 0, whereas a weak composition also allows zero parts.

*Rules out counterexamples.* MSC 05A17 (Combinatorial aspects of partitions of integers), 05A15. arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A composition of n writes n as an ordered sum of positive integers, and the empty sequence is the one composition of 0. A weak composition also allows parts equal to 0.

**Problem.** Each positive integer n has exactly 2ⁿ⁻¹ compositions, and (n − 1 choose k − 1) of them have k parts.

**How the definition helps.** With positive parts, a composition of n is a choice of cuts among the n − 1 gaps in a row of n ones (our own). Each gap is cut or not, which gives 2ⁿ⁻¹ compositions, and k − 1 cuts give k parts (our own). Allowing zero parts would let one insert any number of zeros without changing n, so the count would be infinite.

**Wikipedia:** [Composition (combinatorics)](https://en.wikipedia.org/wiki/Composition_%28combinatorics%29). It says: “As a consequence every positive integer admits infinitely many weak compositions (if their length is not bounded).”

**Sources:**

- [S. Heubach and T. Mansour, Combinatorics of Compositions and Words, CRC Press (2009)](https://doi.org/10.1201/9781420072686)

### Reflecting partition diagrams swaps parts and largest part

**Remember:** Drawing a partition as left-aligned longest-first rows of dots, its conjugate reflects the diagram across the main diagonal to swap rows and columns.

*True by definition. Confidence: medium.* MSC 05A17 (Combinatorial aspects of partitions of integers), 05A19. arXiv math.CO. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Draw a partition as left-aligned rows of dots, one row per part, longest first. Its conjugate reflects this diagram across the main diagonal, so rows become columns.

**Problem.** For positive integers n and k, as many partitions of n have exactly k parts as have largest part k.

**How the definition helps.** Reflection turns the number of rows, which is the number of parts, into the length of the first row, which is the largest part. It keeps the number of dots, and reflecting twice gives back the original diagram, so it is a bijection.

**Wikipedia:** [Integer partition](https://en.wikipedia.org/wiki/Integer_partition). It says: “By taking conjugates, the number pₖ(n) of partitions of n into exactly k parts is equal to the number of partitions of n in which the largest part has size k.”

**Sources:** none listed.

### Blocks of a partition are nonempty, so partitions match equivalence relations

**Remember:** A partition of a set X splits X into nonempty, pairwise disjoint subsets called blocks whose union is X.

*Rules out counterexamples.* MSC 05A18 (Partitions of sets), 03E20. arXiv math.CO, math.LO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A partition of a set X is a set of nonempty, pairwise disjoint subsets of X, called blocks, whose union is X. So each element lies in exactly one block.

**Problem.** Partitions of X correspond one-to-one to equivalence relations on X. The blocks are the equivalence classes.

**How the definition helps.** Relate two elements when they lie in the same block; the classes are then the blocks, because each block is nonempty and so contains an element (our own). Conversely, the classes of an equivalence relation are nonempty, disjoint and cover X. For nonempty X, adding an empty block would give a second partition with the same relation (our own).

**Wikipedia:** [Partition of a set](https://en.wikipedia.org/wiki/Partition_of_a_set). It says: “A partition of a set X is a set of non-empty subsets of X such that every element x in X is in exactly one of these subsets”

**Sources:**

- [P. R. Halmos, Naive Set Theory, Undergraduate Texts in Mathematics, Springer (1974)](https://doi.org/10.1007/978-1-4757-1645-0)

### Nonempty blocks give the Stirling count for onto functions

**Remember:** A set partition splits a set into disjoint, nonempty blocks, matching the nonempty input blocks sent to each target by an onto function.

*Rules out counterexamples.* MSC 05A18 (Partitions of sets), 11B73, 05A10. arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A set partition splits a set into disjoint, nonempty blocks. For an onto function, the inputs sent to each target form a nonempty block, because the function uses every target.

**Problem.** The number of onto functions from m inputs to n targets equals n! times the number of partitions of the inputs into n blocks.

**How the definition helps.** The fibers of an onto function form a partition of the inputs into n nonempty blocks, and the function labels those blocks by its targets. Each partition into n blocks has n! such labelings (our own). Allowing an empty block would count functions that miss its target.

**Paper or page:** [Cardinality of Set of Surjections](https://proofwiki.org/wiki/Cardinality_of_Set_of_Surjections). It says: “Let C be the number of surjections from S to T. Then: C = n! {m brace n} where {m brace n} denotes a Stirling number of the second kind.”

**Sources:** none listed.

### One partition of the empty set makes B₀ = 1

**Remember:** The Bell number Bₙ counts all partitions of an n-element set, and B₀ = 1 since the empty set has one partition with no blocks.

*Makes the theorem clean to state or prove.* MSC 05A18 (Partitions of sets), 05A15. arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Bell number Bₙ counts the partitions of a set with n elements. The empty set has exactly one partition, the family with no blocks, so B₀ = 1.

**Problem.** The Bell numbers satisfy Bₙ₊₁ = ∑ₖ₌₀ⁿ (n choose k)·Bₖ. Their exponential generating function is exp(eˣ − 1).

**How the definition helps.** B₀ = 1 makes the recurrence and the series start correctly. To form a partition of n + 1 elements, choose the k old elements outside the new element’s block and partition them in Bₖ ways; the empty partition counts k = 0 once (our own). The recurrence gives B′(x) = eˣB(x), and B(0) = 1 gives B(x) = exp(eˣ − 1) (our own).

**Wikipedia:** [Bell number](https://en.wikipedia.org/wiki/Bell_number), [Partition of a set](https://en.wikipedia.org/wiki/Partition_of_a_set). It says: “B₀ is 1 because there is exactly one partition of the empty set. This partition is itself the empty set; it can be interpreted as a family of subsets of the empty set, consisting of zero subsets.”

**Sources:**

- [R. P. Stanley, Enumerative Combinatorics, Volume 1, second edition, Cambridge University Press (2011)](https://doi.org/10.1017/CBO9781139058520)

### A fixed rank splits a subset count

**Remember:** C(n,k) counts k-element subsets of an n-element set, and an element’s rank is its position in increasing order.

*True by definition.* MSC 05A19 (Combinatorial identities, bijective combinatorics), 97K20. arXiv math.CO, math.HO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** C(n,k) is the number of k-element subsets of an n-element set. The rank of an element of a finite set of integers is its position when the set is listed in increasing order.

**Problem.** Let l, m and n be nonnegative integers with l + m ≤ n. Summing C(k,m)C(n−k,l) from k = m through n−l gives C(n+1,l+m+1).

**How the definition helps.** Group the (l + m + 1)-element subsets of {0, …, n} by their element of rank m + 1 (our own). If that element is k, choose m elements from the k below it and l from the n − k above it, in C(k,m)C(n−k,l) ways. Each subset falls in exactly one group.

**Paper or page:** [Arrow-chasing in Pascal's triangle -- Visual proofs for summation formulas involving binomial coefficients](https://arxiv.org/abs/2508.16388). It says: “Let l, m, n ∈ ℕ be natural numbers such that l + m ≤ n. Then we have the following identity: \\sum <sub>k=m</sub><sup>n-l</sup>\\binom km\\binom {n-k}l=\\binom {n+1}{l+m+1}”

**Sources:**

- [Regula Krapf, Arrow-chasing in Pascal's triangle -- Visual proofs for summation formulas involving binomial coefficients](https://arxiv.org/abs/2508.16388)

### Indicators give inclusion and exclusion

**Remember:** The indicator 1<sub>A</sub> is 1 on A and 0 outside it, so 1 − 1<sub>A</sub> marks absence and multiplying indicators tracks intersections.

*True by definition.* MSC 05A19 (Combinatorial identities, bijective combinatorics). arXiv math.CO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The indicator 1<sub>A</sub> of a set A is 1 on elements of A and 0 elsewhere. It turns set operations into arithmetic: 1 − 1<sub>A</sub> marks absence from A, and a product of indicators is the indicator of the intersection.

**Problem.** The size of a finite union of finite sets is the sum, over each nonempty selection of the sets, of the size of its intersection. The sign is + when an odd number of sets is selected and − when an even number is.

**How the definition helps.** The product of the absence indicators 1 − 1<sub>Aᵢ</sub> is 1 outside the union and 0 inside it (our own). So 1 minus this product is the indicator of the union, and expanding it gives each nonempty selection’s intersection indicator with sign + for odd size. Summing over the elements gives the formula.

**Wikipedia:** [Inclusion–exclusion principle](https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle). It says: “An algebraic proof can be obtained using indicator functions (also known as characteristic functions).”

**Paper or page:** [Inclusion-Exclusion Principle](https://proofwiki.org/wiki/Inclusion-Exclusion_Principle). It says: “Let A₁, A₂, …, Aₙ be finite sets.”

**Sources:** none listed.

### Largest elements give hockey stick sums

**Remember:** C(j,m) counts the m-element subsets of a j-element set, which equals 0 whenever m &gt; j.

*True by definition.* MSC 05A19 (Combinatorial identities, bijective combinatorics), 05A10. arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** C(j,m) is the number of m-element subsets of a j-element set, so C(j,m) = 0 when m &gt; j.

**Problem.** For nonnegative integers m and n, the sum of C(j,m) from j = 0 to n equals C(n+1,m+1).

**How the definition helps.** Group the (m + 1)-element subsets of {1, …, n + 1} by their largest element (our own). If it is j + 1, the other m elements come from {1, …, j}, in C(j,m) ways, which is zero when j &lt; m (our own). Summing over j from 0 to n counts every subset once.

**Paper or page:** [Sum of Binomial Coefficients over Upper Index](https://proofwiki.org/wiki/Sum_of_Binomial_Coefficients_over_Upper_Index). It says: “(0 choose m) + (1 choose m) + (2 choose m) + ⋯ + (n choose m) = (n + 1 choose m + 1)”

**Sources:** none listed.

### Subset counts give Vandermonde’s identity

**Remember:** C(n,k) counts the k-element subsets of an n-element set, and C(n,k) = 0 when k &gt; n.

*True by definition.* MSC 05A19 (Combinatorial identities, bijective combinatorics), 05A10. arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** C(n,k) is the number of k-element subsets of an n-element set, so C(n,k) = 0 when k &gt; n.

**Problem.** For nonnegative integers r, s and n, C(r+s,n) equals the sum of C(r,k)C(s,n−k) over k from 0 to n.

**How the definition helps.** Take disjoint sets of sizes r and s, and group the n-element subsets of their union by the number k taken from the first set (our own). Group k has C(r,k)C(s,n−k) subsets, and the zero values cover k &gt; r or n − k &gt; s (our own). Summing over k gives C(r+s,n).

**Paper or page:** [Chu-Vandermonde Identity](https://proofwiki.org/wiki/Chu-Vandermonde_Identity). It says: “The sum of products of binomial coefficients binom r k and binom s n minus k, for k from 0 to n, equals binom r plus s n.”

**Sources:** none listed.

### Toggling cancels alternating binomial sums

**Remember:** C(n,k) counts k-element subsets of an n-element set, giving each subset weight +1 if even-sized and −1 if odd-sized in the alternating sum.

*True by definition.* MSC 05A19 (Combinatorial identities, bijective combinatorics), 05A10. arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** C(n,k) is the number of k-element subsets of an n-element set. In the alternating sum, each subset then counts +1 if its size is even and −1 if it is odd.

**Problem.** For an integer n ≥ 1, add C(n,k) with a plus sign for even k and a minus sign for odd k. The sum over k from 0 to n is zero.

**How the definition helps.** For n ≥ 1, fix one element and toggle it: add it if it is absent, remove it if it is present (our own). This pairs each even subset with an odd one, and toggling twice gives back the subset, so every subset is paired (our own). The +1 and −1 cancel in pairs, so the sum is zero.

**Paper or page:** [Alternating Sum and Difference of Binomial Coefficients for Given n](https://proofwiki.org/wiki/Alternating_Sum_and_Difference_of_Binomial_Coefficients_for_Given_n). It says: “∀ n ∈ ℤ≥0: ∑ᵢ₌₀ⁿ (−1)ⁱ (n choose i) = δₙ₀”

**Sources:** none listed.

### Missing symbol sets turn Latin rectangle completion into Hall’s theorem

**Remember:** An n-column, n-symbol full-width Latin rectangle uses each symbol once per row and at most once per column, so a new row picks distinct available symbols per column.

*Rules out counterexamples.* MSC 05B15 (Orthogonal arrays, Latin squares, Room squares), 05D15. arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A full-width Latin rectangle has n columns and uses n symbols, each once per row and at most once per column. A column’s available set is the symbols not yet in it, and a new row picks one available symbol per column, all different.

**Problem.** Every full-width Latin rectangle with fewer than n rows can be completed to an n by n Latin square by adding rows.

**How the definition helps.** Full width makes each column miss n − r symbols and each symbol miss n − r columns when r rows are filled. So any j columns together have at least j available symbols (our own), and Hall’s theorem gives a new row. Without full width, rows (1,2) and (2,1) would both need symbol 3 in column three.

**Paper or page:** [Hall's marriage theorem](https://arxiv.org/abs/2503.23159v1). It says: “A Latin rectangle can be extended to a Latin square by adding extra rows.”

**Sources:** none listed.

### Counting labelled trees gives Cayley's formula nⁿ⁻²

**Remember:** A labelled tree on n vertices has vertex set {1, …, n}, and two labelled trees are the same only when they have the same edges.

*Makes the theorem clean to state or prove.* MSC 05C05 (Trees), 05C30. arXiv math.CO. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A labelled tree on n vertices is a tree with vertex set {1, …, n}. Two labelled trees are the same only when they have the same edges, not merely the same shape.

**Problem.** For each positive integer n, there are nⁿ⁻² labelled trees on n vertices.

**How the definition helps.** Labels let the Prüfer code record a tree as a sequence of n − 2 labels, each from 1 to n (our own). For n ≥ 2 the Prüfer code is a bijection onto all such sequences, so there are nⁿ⁻² trees, and for n = 1 there is one tree. Up to isomorphism, no closed formula is known.

**Wikipedia:** [Cayley's formula](https://en.wikipedia.org/wiki/Cayley%27s_formula), [Tree (graph theory)](https://en.wikipedia.org/wiki/Tree_%28graph_theory%29). It says: “No closed formula for the number t(n) of trees with n vertices up to graph isomorphism is known.”

**Sources:**

- [R. Otter, The number of trees, Annals of Mathematics 49 (1948) 583–599](https://doi.org/10.2307/1969046)

### Distinct edge weights force one cheapest spanning tree

**Remember:** A minimum spanning tree of a connected weighted graph connects every vertex acyclically with least total weight, and distinct weights give any edge set one lightest edge.

*Rules out counterexamples.* MSC 05C05 (Trees), 05C22. arXiv math.CO. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A minimum spanning tree of a connected weighted graph connects every vertex without cycles and has least total edge weight. Distinct weights means no two edges weigh the same, so any set of edges has exactly one lightest edge.

**Problem.** A finite connected graph with distinct edge weights has exactly one minimum spanning tree.

**How the definition helps.** Suppose two minimum spanning trees differ, and let e be the lightest edge in exactly one of them, say T₁. Adding e to T₂ makes a cycle with an edge f outside T₁, and f is heavier than e, so swapping f for e lowers the weight of T₂, a contradiction. Our own counterexample without distinct weights is a triangle with three equal edges.

**Wikipedia:** [Minimum spanning tree](https://en.wikipedia.org/wiki/Minimum_spanning_tree). It says: “If each edge has a distinct weight then there will be only one, unique minimum spanning tree”

**Sources:** none listed.

### Finite branching makes an infinite tree have an infinite path

**Remember:** A rooted tree is finitely branching when every vertex has only finitely many children one step farther from the root.

*Rules out counterexamples.* MSC 05C05 (Trees), 05C63. arXiv math.CO. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A rooted tree is finitely branching if each vertex has only finitely many children, its neighbors one step farther from the root.

**Problem.** An infinite finitely branching rooted tree contains an infinite path starting at its root.

**How the definition helps.** With finitely many children, a vertex with infinitely many descendants must have a child with infinitely many descendants. Start at the root, which has infinitely many descendants, and keep stepping to such a child (our own). This never stops, so it builds an infinite path. Our own counterexample is a root with infinitely many children, all of them leaves.

**Paper or page:** [König's Tree Lemma](https://proofwiki.org/wiki/König's_Tree_Lemma). It says: “each with a finite number of children. Then T has a branch of infinite length.”

**Sources:** none listed.

### Minimal connectivity gives a spanning tree

**Remember:** A tree is a minimally connected graph: connected, yet removing any single edge disconnects it.

*True by definition. Confidence: medium.* MSC 05C05 (Trees). arXiv math.CO. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A tree is a minimally connected graph: it is connected, and removing any one edge disconnects it.

**Problem.** Every finite connected graph has a spanning tree, which uses all its vertices and only edges of the graph.

**How the definition helps.** Among connected subgraphs that use all vertices, take one with the fewest edges (our own). Removing any edge would give a smaller one, so every removal disconnects it, and it is a tree by definition. With the no-cycle definition, one must also show that removing an edge on a cycle keeps the graph connected (our own).

**Wikipedia:** [Tree (graph theory)](https://en.wikipedia.org/wiki/Tree_%28graph_theory%29). It says: “G is connected, but would become disconnected if any single edge is removed from G.”

**Sources:** none listed.

### Parent edges count the edges of a forest

**Remember:** A forest is a cycle-free graph; rooting each part makes a vertex's parent the next vertex on its unique path to the root.

*True by definition.* MSC 05C05 (Trees). arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A forest is a graph without cycles. Root each connected part at one vertex, and give every other vertex its parent, the next vertex on its unique path to the root.

**Problem.** A finite forest with n vertices and c connected parts has n − c edges.

**How the definition helps.** Each edge joins a vertex to its parent, so edges match the non-root vertices one to one. In our own proof, an edge uv lies on the unique root path of one endpoint, which makes the other its parent. There are n − c non-root vertices, since each part has one root.

**Paper or page:** [Number of Edges in Forest](https://proofwiki.org/wiki/Number_of_Edges_in_Forest). It says: “Then F contains n − m edges.”

**Sources:** none listed.

### The graph with no vertices is not a tree

**Remember:** A tree is a connected, cycle-free graph with at least one vertex, which excludes the graph with no vertices.

*Rules out counterexamples.* MSC 05C05 (Trees). arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A tree is a connected graph with no cycles that has at least one vertex. So the graph with no vertices, though vacuously connected, is not a tree.

**Problem.** Every finite tree with n vertices has exactly n − 1 edges.

**How the definition helps.** The graph with no vertices has zero edges, not −1, so including it would break the formula. A nonempty tree has a root, and each other vertex has one edge toward it (our own). This counts every edge exactly once.

**Wikipedia:** [Tree (graph theory)](https://en.wikipedia.org/wiki/Tree_%28graph_theory%29), [Null graph](https://en.wikipedia.org/wiki/Null_graph). It says: “the order-zero graph (graph with no vertices) is generally not considered to be a tree: while it is vacuously connected as a graph”

**Sources:**

- [Frank Harary and Ronald C. Read, Is the null-graph a pointless concept?, in Graphs and Combinatorics, Lecture Notes in Mathematics 406 (1974) 37–44](https://doi.org/10.1007/bfb0066433)

### Unique paths make tree edges bridges

**Remember:** A tree is a nonempty simple undirected graph with exactly one simple path, repeating no vertex, between distinct vertices.

*True by definition.* MSC 05C05 (Trees). arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A tree is a nonempty simple undirected graph with exactly one simple path, a path that repeats no vertex, between each pair of distinct vertices.

**Problem.** Every edge of a tree is a bridge, an edge whose deletion disconnects the graph.

**How the definition helps.** An edge is itself a simple path between its endpoints, so it is the only one, and deleting it separates them (our own). This definition agrees with “connected with no cycles”. A cycle gives two paths, and two distinct simple paths with the same ends contain a cycle.

**Paper or page:** [Edge of Tree is Bridge](https://proofwiki.org/wiki/Edge_of_Tree_is_Bridge). It says: “Let T be a tree. Let e be an edge of T. Then e is a bridge of T.”

**Sources:** none listed.

### Counting a loop twice makes the degree sum formula hold

**Remember:** The degree of a vertex in an undirected multigraph counts edge ends there, so a loop with both ends at the vertex adds 2.

*True by definition.* MSC 05C07 (Vertex degrees). arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** In an undirected multigraph, the degree of a vertex counts the edge ends at that vertex. A loop has two ends at the same vertex, so it contributes 2.

**Problem.** In a finite undirected multigraph, the sum of all vertex degrees equals twice the number of edges. The number of vertices of odd degree is even.

**How the definition helps.** Summing degrees counts both ends of every edge, including every loop. The resulting sum is even, so an even number of its summands are odd (our own).

**Wikipedia:** [Degree (graph theory)](https://en.wikipedia.org/wiki/Degree_%28graph_theory%29), [Handshaking lemma](https://en.wikipedia.org/wiki/Handshaking_lemma). It says: “For graphs that are allowed to contain loops connecting a vertex to itself, a loop should be counted as contributing two units to the degree of its endpoint for the purposes of the handshaking lemma.”

**Sources:** none listed.

### Counting face sides makes the bipartite planar bound immediate

**Remember:** A face's length in a crossing-free drawing counts boundary edge sides, so a bridge with both sides on one face counts twice.

*Rules out counterexamples.* MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory). arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** In a crossing-free drawing of a graph, the length of a face is the number of edge sides on its boundary. A bridge has both of its sides on the same face, so it counts twice for that face.

**Problem.** A simple bipartite planar graph with v ≥ 3 vertices has at most 2v − 4 edges.

**How the definition helps.** Each edge has two sides, so the lengths of the f faces add up to 2e, where e is the number of edges. In a bipartite graph every face boundary alternates between the two vertex parts, so each face has even length, at least 4 when v ≥ 3. Then 4f ≤ 2e, and Euler’s formula gives e ≤ 2v − 4. For a disconnected graph, first join its parts by bridges, swapping vertex parts as needed (our own).

**Wikipedia:** [Planar graph](https://en.wikipedia.org/wiki/Planar_graph). It says: “each edge contributes exactly two incidences.”

**Sources:** none listed.

### Euler's formula for plane graphs needs connectedness, or a count of components

**Remember:** A plane graph is drawn without crossings in the plane, with faces as the remaining connected regions including the outer one.

*Rules out counterexamples.* MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory). arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A plane graph is a graph drawn in the plane without crossings. Its faces are the connected regions left when the drawing is removed, the unbounded outer region included.

**Problem.** A finite connected nonempty plane graph with V vertices, E edges and F faces has V − E + F = 2. A finite plane graph with C connected components has V − E + F = 1 + C.

**How the definition helps.** Deleting an edge on a cycle merges two faces, so V − E + F and the component count C stay the same (our own). Repeat until a spanning forest remains, with V − C edges and one face, giving 1 + C. Two disjoint triangles therefore give 3, not 2.

**Wikipedia:** [Euler characteristic](https://en.wikipedia.org/wiki/Euler_characteristic), [Planar graph](https://en.wikipedia.org/wiki/Planar_graph). It says: “The Euler characteristic can be defined for connected plane graphs by the same V − E + F formula as for polyhedral surfaces, where F is the number of faces in the graph, including the exterior face.”

**Sources:** none listed.

### Letting dual graphs have loops and parallel edges makes duality exact

**Remember:** The geometric dual of a finite plane graph puts a vertex in each face and one crossing-free dual edge across each edge, keeping loops and parallel edges.

*Makes the theorem clean to state or prove.* MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory). arXiv math.CO. Level 1: early undergraduate. Mechanism: Close Under Key Operations.

**Definition.** The geometric dual of a finite plane graph has one vertex in each face. Each original edge gets exactly one dual edge across it, joining the faces on its two sides, with no crossings. Loops and parallel edges are kept to make this possible.

**Problem.** The geometric dual of the geometric dual of a connected nonempty finite plane graph is isomorphic to the original graph. The bridges of the original graph correspond exactly to the loops of its dual.

**How the definition helps.** Since each edge has exactly one dual edge, crossing the dual edges again recovers every original edge, parallel ones included. For a connected graph, each dual face holds exactly one original vertex (our own). A bridge has the same face on both sides, so its dual edge is a loop, while a cycle edge separates two faces.

**Wikipedia:** [Dual graph](https://en.wikipedia.org/wiki/Dual_graph). It says: “The dual of a simple graph need not be simple: it may have self-loops (an edge with both endpoints at the same vertex) or multiple edges connecting the same two vertices”

**Sources:**

- [Hassler Whitney, Non-separable and planar graphs, Transactions of the American Mathematical Society 34 (1932) 339–362](https://doi.org/10.1090/S0002-9947-1932-1501641-2)

### Simple planar graphs have at most 3v − 6 edges

**Remember:** A simple graph has no loops or parallel edges; a face of a plane drawing is a remaining region whose sides are its boundary edge sides.

*Rules out counterexamples.* MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory), 05C35. arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A simple graph has no loops and no parallel edges. A face of a plane drawing is a region left by the drawing, and its sides are the edge sides on its boundary.

**Problem.** A finite simple planar graph with v ≥ 3 vertices has at most 3v − 6 edges. Consequently K₅ is nonplanar, and every nonempty finite simple planar graph has a vertex of degree at most 5.

**How the definition helps.** Simplicity gives every face of a connected plane drawing with at least three vertices at least three sides. Each edge has two sides, so 3f ≤ 2e for f faces and e edges, and Euler’s formula gives e ≤ 3v − 6. A triangle with a doubled edge breaks the bound, and adding bridges reduces disconnected graphs to the connected case (our own). K₅ has 10 &gt; 9 edges, and the bound keeps the average degree below 6, trivially so when v &lt; 3 (our own).

**Wikipedia:** [Planar graph](https://en.wikipedia.org/wiki/Planar_graph). It says: “In a finite, connected, simple, planar graph, any face (except possibly the outer one) is bounded by at least three edges and every edge touches at most two faces, so 3f ≤ 2e”

**Sources:** none listed.

### Triangular faces force the maximal planar edge count

**Remember:** A maximal planar graph is a simple planar graph to which no new edge can be added while keeping it simple and planar.

*True by definition.* MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory). arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A maximal planar graph is a simple planar graph to which no edge can be added so that the graph stays simple and planar.

**Problem.** Every crossing-free plane drawing of a finite maximal planar graph with v ≥ 3 vertices has 3v − 6 edges and 2v − 4 faces.

**How the definition helps.** Every face of the drawing is a triangle, the outer face included, because a face that is not a triangle would admit a new edge. Triangular faces give 3f = 2e for f faces and e edges, since each edge has two sides. Euler’s formula v − e + f = 2 then gives e = 3v − 6 and f = 2v − 4.

**Wikipedia:** [Planar graph](https://en.wikipedia.org/wiki/Planar_graph). It says: “All faces (including the outer one) are then bounded by three edges”

**Sources:** none listed.

### Shortest walks give graph distance

**Remember:** Graph distance between two vertices is the fewest edges in any walk joining them, allowing repeated vertices, or ∞ if none exists.

*True by definition.* MSC 05C12 (Distance in graphs). arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The distance between two vertices of a graph is the least number of edges in a walk that joins them. A walk may repeat vertices. If no walk joins them, the distance is ∞.

**Problem.** Graph distance d obeys the triangle inequality d(u,v) ≤ d(u,w) + d(w,v), even between vertices in different connected components.

**How the definition helps.** A shortest walk from u to w followed by one from w to v is a walk from u to v, so d(u,v) ≤ d(u,w) + d(w,v) (our own). If either term is ∞, the bound holds trivially. A shortest walk never repeats a vertex, so it is a path, as in the usual definition.

**Wikipedia:** [Distance (graph theory)](https://en.wikipedia.org/wiki/Distance_%28graph_theory%29). It says: “is the number of edges in a shortest path (also called a graph geodesic) connecting them.”

**Sources:** none listed.

### Graph colouring assumes no loops, so every graph has a chromatic number

**Remember:** A proper vertex colouring assigns distinct colours to every edge's two ends, requiring loopless graphs since a loop's ends coincide.

*Rules out counterexamples. Confidence: medium.* MSC 05C15 (Coloring of graphs and hypergraphs), 05C60. arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A proper vertex colouring gives the two ends of every edge different colours. Graphs here are loopless, since a loop, an edge from a vertex to itself, would need its vertex to differ from itself.

**Problem.** Every finite loopless graph has a proper colouring. So its chromatic number, the least number of colours in a proper colouring, is defined and is at most the number of vertices.

**How the definition helps.** Without loops, giving every vertex its own colour is proper, so the chromatic number exists and is at most the number of vertices (our own). With a loop, no proper colouring exists. Parallel edges change nothing (our own).

**Wikipedia:** [Graph coloring](https://en.wikipedia.org/wiki/Graph_coloring), [Graph homomorphism](https://en.wikipedia.org/wiki/Graph_homomorphism). It says: “Since a vertex with a loop (i.e. a connection directly back to itself) could never be properly colored, it is understood that graphs in this context are loopless.”

**Sources:**

- [T. R. Jensen and B. Toft, Graph Coloring Problems, Wiley (1994)](https://doi.org/10.1002/9781118032497)

### Independent color classes give a lower bound on colors

**Remember:** In a proper vertex coloring, edge ends differ, so each color class is an independent set, a vertex set with no edge inside it.

*True by definition.* MSC 05C15 (Coloring of graphs and hypergraphs), 05C69. arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A proper vertex coloring gives the two ends of every edge different colors. Its color classes are the sets of vertices with one color, so no edge lies inside a class. An independent set is a set of vertices with no edge inside it.

**Problem.** Suppose a finite loopless graph has n ≥ 1 vertices, and its largest independent set has size α. Every proper coloring uses at least ⌈n⁄α⌉ colors.

**How the definition helps.** Each color class is an independent set, so it has at most α vertices (our own). If k classes of at most α vertices cover all n vertices, then kα ≥ n, so k ≥ ⌈n⁄α⌉ (our own).

**Wikipedia:** [Graph coloring](https://en.wikipedia.org/wiki/Graph_coloring). It says: “every such class forms an independent set.”

**Sources:** none listed.

### Reachability orders acyclic graphs

**Remember:** In a finite directed graph, one vertex precedes another whenever a nonempty directed walk leads from the first to the second.

*Rules out counterexamples.* MSC 05C20 (Directed graphs (digraphs), tournaments). arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In a finite directed graph, one vertex precedes another if a nonempty directed walk leads from the first to the second.

**Problem.** The vertices of a finite directed graph can be listed with every edge pointing forward exactly when the graph has no directed cycle.

**How the definition helps.** With no directed cycles, no vertex precedes itself, so precedence is a strict partial order (our own). A finite strict partial order has a minimal element, so repeatedly list a vertex that no remaining vertex precedes, and every edge then points forward (our own). Conversely, a directed cycle would force some edge to point backward.

**Wikipedia:** [Topological sorting](https://en.wikipedia.org/wiki/Topological_sorting). It says: “A topological ordering is possible if and only if the graph has no directed cycles”

**Sources:**

- [A. B. Kahn, Topological sorting of large networks, Communications of the ACM (1962).](https://doi.org/10.1145/368996.369025)

### Color counts give deletion and contraction

**Remember:** The chromatic polynomial P(G) of a finite simple graph G evaluates at positive integers k to the count of k-colorings with distinct colors on adjacent vertices.

*True by definition.* MSC 05C31 (Graph polynomials), 05C15. arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The chromatic polynomial P(G) of a finite simple graph G is the polynomial whose value at each positive integer k is a count. It counts the colorings with k colors that give adjacent vertices different colors.

**Problem.** For an edge e of G, the chromatic polynomial satisfies P(G) = P(G − e) − P(G / e). Here G − e deletes e, and G / e merges its endpoints, removes e, and merges any repeated edges.

**How the definition helps.** Colorings of G − e split by whether the ends of e get different colors or the same color (our own). The first kind are the colorings of G, and the second are the colorings of G / e. Subtracting gives the identity at every positive integer, hence as polynomials.

**Wikipedia:** [Chromatic polynomial](https://en.wikipedia.org/wiki/Chromatic_polynomial). It says: “This follows from the observation that every k-coloring of G either gives different colors to u and v, or the same colors.”

**Sources:** none listed.

### Distance parity detects bipartite graphs

**Remember:** A bipartite graph splits vertices into two groups with every edge between them, such as even and odd distances from a start per component.

*Rules out counterexamples.* MSC 05C38 (Paths and cycles). arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A graph is bipartite if its vertices split into two groups with every edge between groups. In each connected piece, the natural groups are the vertices at even and at odd distance from a chosen start.

**Problem.** A finite undirected graph is bipartite exactly when it contains no odd cycle.

**How the definition helps.** An edge inside one parity group closes an odd walk through the start, and an odd closed walk contains an odd cycle (our own). So without odd cycles the parity groups form a bipartition. Conversely, every cycle in a bipartite graph alternates groups, so it has even length.

**Wikipedia:** [Bipartite graph](https://en.wikipedia.org/wiki/Bipartite_graph). It says: “a graph is bipartite if and only if it has no odd cycle as a subgraph”

**Paper or page:** [Graph containing Closed Walk of Odd Length also contains Odd Cycle](https://proofwiki.org/wiki/Graph_containing_Closed_Walk_of_Odd_Length_also_contains_Odd_Cycle). It says: “Let G have a closed walk of odd length. Then G has an odd cycle.”

**Sources:** none listed.

### Counting one remaining vertex gives Kₙ connectivity n − 1

**Remember:** A graph's connectivity is the fewest vertex removals leaving it disconnected or a single vertex, which gives the complete graph Kₙ connectivity n − 1.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 05C40 (Connectivity). arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The connectivity of a graph is the least number of vertices whose removal leaves a disconnected graph or a single vertex. The single-vertex clause gives the complete graph Kₙ the value n − 1, although no removal disconnects it.

**Problem.** Let G be a finite simple graph with at least two vertices and k a positive integer. Its connectivity is at least k exactly when every two distinct vertices are joined by k paths that share only their endpoints.

**How the definition helps.** In Kₙ each pair has n − 1 paths sharing only their ends, which matches the value n − 1 (our own). These are the direct edge and one path through each other vertex. Whitney’s global form of Menger’s theorem gives the equivalence for general graphs.

**Wikipedia:** [Vertex connectivity](https://en.wikipedia.org/wiki/Vertex_connectivity). It says: “This definition produces the same answer, n − 1, for the connectivity of the complete graph Kn.”

**Sources:**

- [H. Whitney, Congruent graphs and the connectivity of graphs, American Journal of Mathematics 54 (1932), 150–168](https://doi.org/10.2307/2371086)

### Maximal forests force every bridge

**Remember:** A spanning tree of a connected graph is a maximal cycle-free edge set, meaning adding any unused edge creates a cycle.

*True by definition.* MSC 05C40 (Connectivity), 05C05. arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A spanning tree of a connected graph is a maximal cycle-free set of its edges, where maximal means that adding any unused edge creates a cycle.

**Problem.** In a finite connected simple graph, an edge is a bridge exactly when every spanning tree contains it. A bridge is an edge whose deletion disconnects the graph.

**How the definition helps.** A bridge lies on no cycle, so adding it never creates one, and every maximal cycle-free set must contain it (our own). If an edge is not a bridge, a maximal cycle-free set in the graph without it still connects all vertices (our own). That set is a spanning tree omitting the edge (our own).

**Paper or page:** [Edge is Bridge iff in All Spanning Trees](https://proofwiki.org/wiki/Edge_is_Bridge_iff_in_All_Spanning_Trees). It says: “e belongs to every spanning tree for G.”

**Sources:** none listed.

### Nonadjacent endpoints make Menger’s vertex separator exist

**Remember:** A vertex separator for two distinct nonadjacent vertices is a set of other vertices whose removal leaves no path between them.

*Rules out counterexamples.* MSC 05C40 (Connectivity). arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For two distinct nonadjacent vertices of a graph, a vertex separator is a set of other vertices whose removal leaves no path between them.

**Problem.** Fix two distinct nonadjacent vertices in a finite undirected graph. The least size of a vertex separator equals the largest number of paths between them that share only their ends.

**How the definition helps.** Nonadjacency guarantees that a vertex separator exists, since the set of all other vertices is one (our own). Without nonadjacency the minimum is undefined, because in the two-vertex complete graph there is a path but no separator (our own). Menger’s theorem does the work of finding as many such paths as the least size of a vertex separator.

**Wikipedia:** [Menger's theorem](https://en.wikipedia.org/wiki/Menger%27s_theorem). It says: “the minimum number of vertices, distinct from x and y, whose removal disconnects x and y”

**Sources:** none listed.

### Reachability classes make graph components partition the vertices

**Remember:** In an undirected graph, a connected component is the subgraph induced by an equivalence class of vertices joined by walks, including zero-length walks.

*True by definition.* MSC 05C40 (Connectivity). arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** In an undirected graph, two vertices are related if a walk joins them, allowing walks of length zero. A connected component is the subgraph induced by one equivalence class of this relation.

**Problem.** Every vertex of an undirected graph lies in exactly one connected component.

**How the definition helps.** Equivalence classes are disjoint and cover the vertex set, so each vertex lies in exactly one component. The relation is an equivalence because one can stay at a vertex, reverse a walk, or join two walks.

**Wikipedia:** [Component (graph theory)](https://en.wikipedia.org/wiki/Component_%28graph_theory%29). It says: “The equivalence classes of this relation partition the vertices of the graph into disjoint sets, subsets of vertices that are all reachable from each other, with no additional reachable pairs outside of any of these subsets.”

**Paper or page:** [Graph Components are Equivalence Classes](https://proofwiki.org/wiki/Graph_Components_are_Equivalence_Classes). It says: “The components of a graph are equivalence classes under the relation is connected to on the set of vertices.”

**Sources:** none listed.

### Euler tours need connected edges

**Remember:** An Euler tour is a closed walk using every edge once; a graph's edges lie in one component when all vertices with edges can reach each other.

*Rules out counterexamples.* MSC 05C45 (Eulerian and Hamiltonian graphs), 05C40. arXiv math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An Euler tour is a closed walk that uses every edge exactly once. A graph’s edges lie in one connected component if any two vertices that have edges can reach each other, with isolated vertices ignored.

**Problem.** Take a finite simple graph with at least one edge. It has an Euler tour exactly when every vertex has even degree and its edges lie in one connected component.

**How the definition helps.** This condition rules out two disjoint triangles, which have even degrees but no single tour, yet allows a triangle beside an isolated vertex (our own). Hierholzer’s argument does the work by joining closed trails until they cover all edges (our own).

**Wikipedia:** [Eulerian path](https://en.wikipedia.org/wiki/Eulerian_path). It says: “all of its vertices with nonzero degree belong to a single connected component.”

**Sources:**

- [Carl Hierholzer and Chr. Wiener, Ueber die Möglichkeit, einen Linienzug ohne Wiederholung und ohne Unterbrechung zu umfahren (1873).](https://doi.org/10.1007/bf01442866)

### Adjacency matrix powers count walks

**Remember:** The adjacency matrix A of a finite simple graph has 1 at (i,j) if i and j share an edge and 0 otherwise, counting length-1 walks from i to j.

*True by definition.* MSC 05C50 (Graphs and linear algebra (matrices, eigenvalues, etc.)). arXiv math.CO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The adjacency matrix A of a finite simple graph has entry 1 when its row and column vertices share an edge, and 0 otherwise. So entry (i,j) of A counts walks of length one from i to j.

**Problem.** For n ≥ 0, entry (i,j) of the nth matrix power counts walks of length n from i to j.

**How the definition helps.** Matrix multiplication sums over the next-to-last vertex, so it counts every way to extend a walk by one edge. Removing the last edge splits each longer walk uniquely, so induction gives the formula. The identity matrix starts the induction, since it counts walks of length zero (our own).

**nLab:** [adjacency matrix](https://ncatlab.org/nlab/show/adjacency+matrix). It says: “entry bᵢ,ⱼ in Aⁿ is the number of n-step walks between vertex vᵢ ∈ G and vⱼ ∈ G.”

**Sources:** none listed.

### Free endpoints identify larger matchings

**Remember:** A matching is an edge set sharing no vertices, and an augmenting path joins distinct unmatched vertices alternating outside and inside the matching.

*Rules out counterexamples.* MSC 05C70 (Edge subsets with special properties (factorization, matching, partitioning, covering and packing, etc.)). arXiv math.CO. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A matching is a set of edges with no shared vertices. An augmenting path joins two distinct unmatched vertices and alternates between edges outside and inside the matching.

**Problem.** In a finite graph, a matching is largest exactly when it has no augmenting path.

**How the definition helps.** Swapping the edges of an augmenting path gives one more matching edge, so a largest matching has no augmenting path (our own). An alternating path with a matched end gains nothing (our own). Conversely, compare the matching with a larger one, using the edges in exactly one of them (our own). These form alternating paths and cycles, and some path has more edges of the larger matching, so it is augmenting (our own).

**Wikipedia:** [Berge's theorem](https://en.wikipedia.org/wiki/Berge%27s_theorem). It says: “a path that starts and ends on free (unmatched) vertices, and alternates between edges in and not in the matching”

**Sources:**

- [Claude Berge, Two Theorems in Graph Theory (1957).](https://doi.org/10.1073/pnas.43.9.842)

### Line graphs turn matchings into independent sets

**Remember:** The line graph of a simple undirected graph G turns each edge into a vertex, making two vertices adjacent precisely when their edges share an endpoint.

*True by definition.* MSC 05C76 (Graph operations (line graphs, products, etc.)). arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The line graph of a simple undirected graph G has one vertex for each edge of G, with two vertices adjacent exactly when their edges share an endpoint.

**Problem.** A set of edges of G is a matching exactly when the corresponding vertices of the line graph form an independent set. This correspondence preserves size.

**How the definition helps.** The line graph turns the rule against shared endpoints into the rule against adjacent vertices. The correspondence preserves size because each edge supplies exactly one vertex.

**Wikipedia:** [Line graph](https://en.wikipedia.org/wiki/Line_graph). It says: “corresponds to a set of vertices in L(G) no two of which are adjacent, that is, an independent set.”

**Sources:** none listed.

### Complement pairs classify the largest intersecting families on 2k points

**Remember:** On 2k elements with k ≥ 1, a complement pair is a k-subset and its complement, and an intersecting family has no two disjoint sets.

*True by definition.* MSC 05D05 (Extremal set theory). arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** On a ground set of size 2k, with k ≥ 1, a complement pair is a k-element subset together with its complement. An intersecting family is a family of sets in which no two sets are disjoint.

**Problem.** An intersecting family of k-element subsets of a 2k-element set contains at most half the k-element subsets. Any choice of one set from each complement pair attains the bound.

**How the definition helps.** Two k-element sets are disjoint exactly when they form a complement pair. So an intersecting family takes at most one set from each complement pair, and it has at most half the sets (our own). A choice of one set per pair has no disjoint members, so it attains the bound.

**Paper or page:** [Stabilities of the Kleitman diameter theorem](https://arxiv.org/abs/2411.08325v2). It says: “Let $k \\geq 2$ and $n \\geq 2 k$ be integers. Let $\\mathcal{F} \\subseteq \\binom {\[n\]}{k}$ be an intersecting family. Then\\\[  \|\\mathcal{F}\|\\leq \\binom {n-1}{k-1}.  \\\]”

**Sources:** none listed.

### Coloring by differences turns Schur’s theorem into Ramsey’s theorem

**Remember:** Coloring by differences maps a coloring of 1, …, N to an edge coloring of the complete graph on 0, …, N by coloring each edge by its endpoint difference.

*True by definition.* MSC 05D10 (Ramsey theory). arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Coloring by differences turns a coloring of 1, …, N into an edge coloring of the complete graph on vertices 0, …, N. Each edge gets the color of the difference of its endpoints.

**Problem.** For each positive number of colors c, some N forces x, y and x + y to share a color in every c-coloring of 1,…,N. The summands may be equal.

**How the definition helps.** In a triangle on vertices i &lt; j &lt; k, the differences j − i and k − j add up to k − i (our own). Ramsey’s theorem gives a one-color triangle when N is large, so x = j − i, y = k − j and x + y share a color.

**Paper or page:** [Schur's Theorem (Ramsey Theory)](https://proofwiki.org/wiki/Schur's_Theorem_(Ramsey_Theory)). It says: “there exists a positive integer $S$ such that:
 for every partition of the integers $\\set {1, \\ldots, S}$ into $r$ parts, one of the parts contains integers $x$, $y$ and $z$ such that:
$$x + y = z$”

**Sources:** none listed.

### Counting bad sets gives an exponential Ramsey lower bound

**Remember:** When pairs of n vertices are colored red or blue independently with equal chance, a bad set is k vertices whose k(k − 1)/2 edges share one color.

*True by definition.* MSC 05D10 (Ramsey theory), 05D40. arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Color each pair of n vertices red or blue independently, with equal chances. A bad set is a set of k vertices whose m = k(k − 1)/2 edges all share one color.

**Problem.** For n ≥ k ≥ 2, let m = k(k − 1)/2. If (n choose k) &lt; 2ᵐ⁻¹, some red-blue coloring of the pairs of n vertices has no bad set.

**How the definition helps.** Each k-set is bad with probability 2/2ᵐ, so the expected number of bad sets is (n choose k)2¹⁻ᵐ, which is below one (our own). Some coloring therefore has no bad set.

**Wikipedia:** [Probabilistic method](https://en.wikipedia.org/wiki/Probabilistic_method). It says: “Color each edge independently with probability 1/2 of being red and 1/2 of being blue.”

**Sources:** none listed.

### Mixed corners give Goodman’s lower bound on single-color triangles

**Remember:** In a red-blue edge coloring on n vertices, a mixed corner is two differently colored edges sharing a vertex.

*True by definition.* MSC 05D10 (Ramsey theory). arXiv math.CO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Color every pair of n vertices red or blue. A mixed corner is a pair of edges of different colors at a shared vertex.

**Problem.** Every red-blue coloring of the pairs of n vertices has at least n(n − 1)(n − 5)/24 triangles with all three edges the same color.

**How the definition helps.** A two-colored triangle contains exactly two mixed corners, and a one-color triangle none, so counting mixed corners at each vertex bounds the two-colored triangles. A vertex with r red edges has r(n − 1 − r) ≤ (n − 1)²/4 mixed corners, so there are at most n(n − 1)²/8 two-colored triangles. Our own subtraction from (n choose 3) gives the bound.

**Wikipedia:** [Goodman's theorem](https://en.wikipedia.org/wiki/Goodman%27s_theorem). It says: “Every nonmonochromatic triangle contributes such a pair at exactly two of its vertices, while a monochromatic triangle contributes none.”

**Sources:**

- [A. W. Goodman, On sets of acquaintances and strangers at any party (1959)](https://doi.org/10.1080/00029890.1959.11989408)

### Elementary symmetric products give Viète’s formulas at once

**Remember:** The elementary symmetric polynomial eₖ of r₁, …, rₙ sums the products of all choices of k of them, the degree-k part of (1 + r₁) ⋯ (1 + rₙ).

*True by definition.* MSC 05E05 (Symmetric functions and generalizations), 12D05. arXiv math.CO, math.AC. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The elementary symmetric polynomial eₖ of n variables r₁, …, rₙ is the sum of the products of all choices of k of them. It is the degree-k part of (1 + r₁) ⋯ (1 + rₙ).

**Problem.** Let a complex polynomial of degree n have leading coefficient 1 and roots r₁, …, rₙ, each listed as often as it occurs. Its coefficient k places below the leading term is (−1)ᵏeₖ(r₁, …, rₙ).

**How the definition helps.** In (x − r₁) ⋯ (x − rₙ), the term k places below the top takes −rᵢ from k factors, giving (−1)ᵏeₖ (our own). The fundamental theorem of algebra supplies the factorization.

**nLab:** [elementary symmetric polynomial](https://ncatlab.org/nlab/show/elementary+symmetric+polynomial). It says: “Equivalently these are the degree-k summands in the polynomial (1+X₁)(1+X₂) ⋯ (1+Xₙ)”

**Paper or page:** [Elementary Symmetric Function/Examples/Monic Polynomial](https://proofwiki.org/wiki/Elementary_Symmetric_Function/Examples/Monic_Polynomial). It says: “has coefficients which are parity operators times an elementary symmetric function”

**Sources:** none listed.

### Factorial weights give binomial inversion by canceling exponentials

**Remember:** The exponential generating function of a real sequence a is the formal power series ∑ₙ≥₀ a(n)xⁿ/n!, weighting each a(n) by 1/n!.

*True by definition.* MSC 05A10 (Factorials, binomial coefficients, combinatorial functions), 05A15. arXiv math.CO. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The exponential generating function of a real sequence a is the formal power series ∑ₙ≥₀ a(n)xⁿ/n!.

**Problem.** Suppose that, for every n ≥ 0, b(n) is the sum of (n choose k) a(k) over 0 ≤ k ≤ n. Then, for every n ≥ 0, a(n) is the sum of (n choose k) (−1)ⁿ⁻ᵏ b(k) over the same range.

**How the definition helps.** With factorial weights, the product of the series of a and of c has coefficient ∑ₖ (n choose k) a(k) c(n−k) at xⁿ/n!. So the series of b is exp(x) times the series of a, and multiplying by exp(−x) recovers a (our own). Reading the coefficient of xⁿ/n! in that product gives the alternating sum.

**Wikipedia:** [Binomial transform](https://en.wikipedia.org/wiki/Binomial_transform). It says: “The binomial convolution arises naturally from the product of the exponential generating functions.”

**Paper or page:** [Alternating Summation of Binomial Coefficient of Summation of Binomial Coefficient of Sequence](https://proofwiki.org/wiki/Alternating_Summation_of_Binomial_Coefficient_of_Summation_of_Binomial_Coefficient_of_Sequence). It says: “(−1)ⁿ bₙ = ∑ₛ₌₀ⁿ (n choose s) (−1)ˢ aₛ”

**Sources:** none listed.

### Function fibers explain the Stirling expansion of powers

**Remember:** A function's fiber is the set of inputs sharing one output, so a function on n inputs is a partition into nonempty fibers with distinct outputs.

*Makes the theorem clean to state or prove.* MSC 05A10 (Factorials, binomial coefficients, combinatorial functions), 05A18. arXiv math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A fiber of a function is the set of inputs with one given output. A function on n inputs amounts to a partition of the inputs into nonempty fibers, plus distinct outputs, one for each fiber.

**Problem.** For n ≥ 0, xⁿ is the sum over 0 ≤ k ≤ n of S(n,k) x(x − 1)⋯(x − k + 1), where the empty product is 1. Here S(n,k) counts partitions of n inputs into k nonempty blocks.

**How the definition helps.** For a positive integer x, a partition into k blocks has x(x − 1)⋯(x − k + 1) choices of distinct outputs. Summing over partitions counts all xⁿ functions (our own). Equality at every positive integer makes the two polynomials equal.

**Wikipedia:** [Stirling numbers of the second kind](https://en.wikipedia.org/wiki/Stirling_numbers_of_the_second_kind). It says: “the numbers that arise when one expresses powers of an indeterminate x in terms of the falling factorials”

**Paper or page:** [Stirling Numbers of the Second Kind/Examples/5th Power](https://proofwiki.org/wiki/Stirling_Numbers_of_the_Second_Kind/Examples/5th_Power). It says: “x⁵ = x⁵̲ + 10 x⁴̲ + 25 x³̲ + 15 x²̲ + x¹̲”

**Sources:** none listed.

### Sorting tied letters by position gives Worpitzky’s identity

**Remember:** The Eulerian number A(n,d) counts permutations of 1 through n with d descents; a word's sorted order lists positions by increasing letter, tie-broken by position.

*Makes the theorem clean to state or prove.* MSC 05A10 (Factorials, binomial coefficients, combinatorial functions), 05A19. arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Eulerian number A(n,d) counts permutations of 1 through n with d descents, steps to a smaller entry. The sorted order of a word of length n with letters 1 to x lists its positions by increasing letter. Ties are broken by position, so the sorted order is a permutation.

**Problem.** For positive integers n and x, summing A(n,d) × (x+n−1−d choose n) over 0 ≤ d &lt; n gives xⁿ. A binomial coefficient is zero when its upper number is smaller than its lower number.

**How the definition helps.** In the sorted order, two consecutive positions can carry equal letters only where the positions rise. So a sorted order with d descents forces d strict increases in the sorted letters. In our own proof, subtracting the forced increases leaves a nondecreasing list of n letters from 1 to x − d, counted by the binomial coefficient. Summing over permutations counts all xⁿ words.

**Wikipedia:** [Eulerian number](https://en.wikipedia.org/wiki/Eulerian_number). It says: “Worpitzky's identity expresses xⁿ as the linear combination of Eulerian numbers with binomial coefficients”

**Sources:** none listed.

### Additive size makes ordinary generating functions multiply

**Remember:** An ordinary generating function puts the count of size-n objects at xⁿ for n ≥ 0, so adding sizes in ordered pairs multiplies powers of x.

*Makes the theorem clean to state or prove.* MSC 05A15 (Exact enumeration problems, generating functions). arXiv math.CO. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** An ordinary generating function records the number of objects of size n as the coefficient of xⁿ, where sizes are nonnegative integers. An ordered pair gets the sum of its two sizes, so its power of x is the product of its members’ powers.

**Problem.** The series for ordered pairs is the product of the two classes’ series if both have finite counts at each size. For cumulative totals of a counting sequence with series A(x), the series is A(x)/(1 − x).

**How the definition helps.** Grouping pairs by their first size gives exactly the coefficient rule for multiplying series (our own). For cumulative totals, pair each object with a filler integer j ≥ 0 that makes up the remaining size. The fillers have series 1/(1 − x).

**Wikipedia:** [Symbolic method (combinatorics)](https://en.wikipedia.org/wiki/Symbolic_method_%28combinatorics%29). It says: “The product of two combinatorial classes A and B is specified by defining the size of an ordered pair as the sum of the sizes of the elements in the pair.”

**Sources:** none listed.

### Aperiodic necklaces let every class use the same divisor

**Remember:** A necklace is a word's set of cyclic rotations, and an aperiodic necklace comes from a word that is not repeated copies of a shorter word.

*Rules out counterexamples.* MSC 05A15 (Exact enumeration problems, generating functions), 05A05. arXiv math.CO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A necklace is a word up to cyclic shift, that is, the set of all rotations of the word. A word is aperiodic if it is not two or more copies of a shorter word. An aperiodic necklace is the necklace of an aperiodic word.

**Problem.** Fix a finite alphabet and n ≥ 1. The number of aperiodic necklaces of length n equals the number of aperiodic words of length n divided by n.

**How the definition helps.** The n rotations of an aperiodic word are all different, so each aperiodic necklace contains exactly n words, and dividing by n counts necklaces. In our own proof, a rotation by j fixing a word makes it repeat a block of length gcd(n,j). By contrast, AA has two starting positions but only one distinct rotation.

**Wikipedia:** [Necklace (combinatorics)](https://en.wikipedia.org/wiki/Necklace_%28combinatorics%29). It says: “An aperiodic necklace of length n is a rotation equivalence class having size n”

**Sources:** none listed.

### Cycles without singletons give the derangement exponential series

**Remember:** A derangement of n labels is a permutation with no fixed point, equivalently disjoint cycles of length at least two covering every label.

*Makes the theorem clean to state or prove.* MSC 05A15 (Exact enumeration problems, generating functions), 05A05. arXiv math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A derangement of n labels is a permutation with no fixed point. Equivalently, it is an unordered set of disjoint cycles of length at least two that use every label.

**Problem.** If D(n) counts derangements on n labels, its exponential generating function, the sum of D(n)xⁿ/n!, equals exp(−x)/(1 − x). Thus D(n) equals n! times the sum of (−1)ᵏ/k! over 0 ≤ k ≤ n.

**How the definition helps.** The exponential formula turns the series for one allowed cycle into the series for sets of cycles by exponentiating. In our own count, k labels form (k − 1)! cycles, so one cycle has series −log(1 − x), and dropping length one leaves −log(1 − x) − x. Its exponential is exp(−x)/(1 − x).

**Wikipedia:** [Exponential formula](https://en.wikipedia.org/wiki/Exponential_formula). It says: “the exponential generating function for structures on finite sets is the exponential of the exponential generating function for connected structures.”

**Paper or page:** [Closed Form for Number of Derangements on Finite Set](https://proofwiki.org/wiki/Closed_Form_for_Number_of_Derangements_on_Finite_Set). It says: “Dₙ = n! ∑ₖ₌₀ⁿ (−1)ᵏ/k!”

**Sources:** none listed.

### Forbidding objects of size zero makes sequence and set constructions countable

**Remember:** A positive combinatorial class gives finitely many objects of each nonnegative integer size and has none of size zero.

*Rules out counterexamples.* MSC 05A15 (Exact enumeration problems, generating functions). arXiv math.CO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A combinatorial class gives each object a nonnegative integer size, with finitely many objects of each size. A positive class has no object of size zero, so a structure of size n has at most n components.

**Problem.** For a positive class with ordinary generating function B(z), finite ordered sequences have ordinary generating function 1/(1 − B(z)). For a positive labelled class with exponential generating function B(z), sets on disjoint labels have exponential generating function exp(B(z)).

**How the definition helps.** With at most n components, only the powers B(z)ᵏ with k ≤ n reach degree n, so the sums ∑ B(z)ᵏ and ∑ B(z)ᵏ/k! make sense. They give 1/(1 − B(z)) for sequences and exp(B(z)) for labelled sets. An empty component could repeat without limit, giving infinitely many sequences of size zero (our own).

**Wikipedia:** [Symbolic method (combinatorics)](https://en.wikipedia.org/wiki/Symbolic_method_%28combinatorics%29). It says: “In the labelled case we have the additional requirement that X not contain elements of size zero.”

**Sources:**

- [P. Flajolet and R. Sedgewick, Analytic Combinatorics, Cambridge University Press (2009)](https://doi.org/10.1017/CBO9780511801655)

### Keeping cycle lengths makes Pólya’s color inventory a substitution

**Remember:** The cycle index of a finite group permuting a finite set averages over the group the product of uⱼ per cycle of length j.

*Makes the theorem clean to state or prove.* MSC 05A15 (Exact enumeration problems, generating functions), 05E18. arXiv math.CO. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The cycle index of a finite group that permutes a finite set of positions is a polynomial in variables u₁, u₂, …. For each group element, form the product of one factor uⱼ for each of its cycles of length j. The cycle index is the average of these products over the group.

**Problem.** Give each of finitely many colors a variable, and substitute the sum of the jth powers of these variables for uⱼ in the cycle index. In the result, each coefficient counts the colorings up to symmetry with the color totals given by its exponents.

**How the definition helps.** A coloring fixed by a group element is constant on each of its cycles, so a cycle of length j takes one color for all j positions. So substituting the sum of jth powers counts the fixed colorings by their color totals (our own). Burnside’s lemma then counts classes as the average number of fixed colorings.

**Wikipedia:** [Pólya enumeration theorem](https://en.wikipedia.org/wiki/P%C3%B3lya_enumeration_theorem). It says: “the function φ is constant on every cycle q of g.”

**Sources:** none listed.

### Label choices become multiplication in exponential generating functions

**Remember:** The exponential generating function for finite counts a(n) of n-label structures sums a(n)xⁿ/n! over n ≥ 0.

*True by definition.* MSC 05A15 (Exact enumeration problems, generating functions), 05A10. arXiv math.CO. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** If a(n) is the finite number of structures on a set of n labels, its exponential generating function sums a(n)xⁿ/n! over n ≥ 0. The factorials make the product of two such series carry the binomial coefficient (n choose k) that chooses labels.

**Problem.** Multiplying two exponential generating functions counts ordered pairs of structures on disjoint label sets that together use all labels.

**How the definition helps.** The coefficient of xⁿ/n! in the product is the sum of (n choose k)a(k)b(n − k), since n!/(k!(n − k)!) appears (our own). This counts choices of k labels for the first structure, then each structure independently.

**nLab:** [generating function](https://ncatlab.org/nlab/show/generating+function). It says: “exponential generating functions (EGFs) apply to unordered sets (whose elements may be distinguished by having different labels).”

**Paper or page:** [Product of Exponential Generating Functions](https://proofwiki.org/wiki/Product_of_Exponential_Generating_Functions). It says: “∀ n ∈ ℤ≥₀: cₙ = ∑ₖ∈ℤ (n choose k) aₖ bₙ₋ₖ”

**Sources:** none listed.

### Lagrange inversion gives the power series of the Lambert W function, and its coefficients count rooted trees

**Remember:** The Lambert W function inverts w ↦ w·exp(w) with principal branch W(0) = 0 analytic near 0, and T(x) = −W(−x) is the tree function.

*True by definition.* MSC 05A15 (Exact enumeration problems, generating functions), 05C05, 30B10. arXiv math.CO, math.CA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Lambert W function is the inverse of the map w ↦ w·exp(w), so W(x)·exp(W(x)) = x. Near x = 0 exactly one branch is analytic with W(0) = 0: the principal branch. The tree function is T(x) = −W(−x). It satisfies T = x·exp(T).

**Problem.** For \|x\| &lt; 1/e the principal branch is W(x) = ∑ (−n)ⁿ⁻¹xⁿ/n! = x − x² + (3/2)x³ − (8/3)x⁴ + ⋯, summed over n ≥ 1, and the radius of convergence is exactly 1/e. So T(x) = ∑ nⁿ⁻¹xⁿ/n!, and nⁿ⁻¹ is the number of rooted trees on the vertices 1, …, n. Dividing by the n choices of root gives Cayley's formula nⁿ⁻² for trees on n labelled vertices.

**How the definition helps.** W is an inverse function, so Lagrange's inversion theorem gives each coefficient in one line. If w = x·g(w) with g(0) ≠ 0, the coefficient of xⁿ in w is 1/n times the coefficient of wⁿ⁻¹ in g(w)ⁿ. Here g(w) = exp(−w), so the coefficient is (1/n)·(−n)ⁿ⁻¹/(n − 1)! = (−n)ⁿ⁻¹/n! (our own calculation). The equation T = x·exp(T) also says what T counts: a rooted tree is a root, giving the factor x, with a set of rooted trees attached, giving exp(T) for series of the form ∑ cₙxⁿ/n!. The ratio test gives the radius 1/e. The work is in Lagrange's theorem and in the rule that 'a set of' becomes exp.

**Wikipedia:** [Lambert W function](https://en.wikipedia.org/wiki/Lambert_W_function). It says: “Cayley's formula states that the number of tree graphs on n labeled vertices is nⁿ⁻², so that the number of trees with a designated root vertex is nⁿ⁻¹.”

**Sources:**

- [R. M. Corless, G. H. Gonnet, D. E. G. Hare, D. J. Jeffrey and D. E. Knuth, On the Lambert W function, Advances in Computational Mathematics 5 (1996), 329–359](https://doi.org/10.1007/BF02124750)

### Marked starts give the ballot probability even for repeated words

**Remember:** A rooted circular vote order picks a root on a vote circle, and a good root has more A than B votes in every nonempty prefix.

*Rules out counterexamples.* MSC 05A15 (Exact enumeration problems, generating functions), 05A05. arXiv math.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A rooted circular vote order is a circular arrangement of the votes with one chosen starting position, the root. A root is good when every nonempty prefix read from the root has more A votes than B votes.

**Problem.** Suppose A has p votes and B has q, with p &gt; q ≥ 0. In a uniformly random order, A stays strictly ahead with probability (p − q)/(p + q).

**How the definition helps.** Counting positions, not distinct rotations, lets the cycle lemma give exactly p − q good roots out of p + q. So a uniform random root is good with probability (p − q)/(p + q), and rotating a uniform random order keeps it uniform (our own). For example, AABAAB has six positions but only three distinct rotations (our own).

**Wikipedia:** [Bertrand's ballot theorem](https://en.wikipedia.org/wiki/Bertrand%27s_ballot_theorem). It says: “The cycle lemma asserts that any sequence of p A's and q B's, where p &gt; q, has precisely p-q dominating cyclic permutations.”

**Paper or page:** [Bertrand's Ballot Theorem](https://proofwiki.org/wiki/Bertrand's_Ballot_Theorem). It says: “In other words, the probability that candidate A is always ahead of candidate B in the count is: (p − q)/(p + q)”

**Sources:** none listed.

### Multiplicity bounds give one factor for each part size

**Remember:** A partition is an unordered sum of positive integers, where each part size k has an independent multiplicity from 0 to a bound b(k).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 05A15 (Exact enumeration problems, generating functions), 05A17. arXiv math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A partition is an unordered sum of positive integers, and the multiplicity of a part size is how often it occurs. Allow each size k any multiplicity from 0 to a fixed bound b(k), chosen independently of the other sizes.

**Problem.** The series whose coefficient of xⁿ counts these partitions is a product over all positive sizes k. Its factor for k is the sum of x raised to kj over integers 0 ≤ j ≤ b(k).

**How the definition helps.** Independent multiplicities give one factor per size, with the term xᵏʲ for using k exactly j times (our own). Picking one term from each factor gives one partition, and the exponents add up to its total. Only sizes up to n affect the coefficient of xⁿ.

**Wikipedia:** [Integer partition](https://en.wikipedia.org/wiki/Integer_partition). It says: “where m₁ is the number of 1's, m₂ is the number of 2's, etc.”

**Sources:** none listed.

### Nonattacking rook placements make forbidden positions count correctly

**Remember:** On an n × n board, the rook number r(k) counts the sets of k forbidden squares lying in distinct rows and columns.

*Rules out counterexamples.* MSC 05A15 (Exact enumeration problems, generating functions). arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** On an n × n board, a permutation uses one square in each row and each column. The rook number r(k) counts the sets of k forbidden squares in distinct rows and columns, the sets that one permutation can use together.

**Problem.** On an n × n board, the number of permutations using no forbidden square equals the sum of (−1)ᵏr(k)(n − k)! for k from 0 to n.

**How the definition helps.** Each such set of k squares extends to (n − k)! permutations by matching the remaining rows and columns (our own). Inclusion–exclusion over the forbidden squares used then gives the alternating sum.

**Wikipedia:** [Rook polynomial](https://en.wikipedia.org/wiki/Rook_polynomial). It says: “rₖ(B) is the number of ways to place k non-attacking rooks on the board B.”

**Sources:**

- [I. Kaplansky and J. Riordan, The problem of the rooks and its applications, Duke Mathematical Journal 13 (1946), 259–268](https://doi.org/10.1215/S0012-7094-46-01324-5)

### Nonempty labeled blocks give the Stirling generating functions

**Remember:** A set partition into k blocks is k unordered nonempty blocks using each label once; its exponential generating function sums a(n)xⁿ/n! over n ≥ 0.

*Makes the theorem clean to state or prove.* MSC 05A15 (Exact enumeration problems, generating functions), 05A18. arXiv math.CO. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A set partition into k blocks is an unordered collection of k nonempty blocks that use each label once. The exponential generating function of a count a(n) of structures on n labels is the series ∑ₙ≥₀ a(n)xⁿ/n!.

**Problem.** For k ≥ 0, partitions into k blocks have exponential generating function (exp(x) − 1)ᵏ/k!.

**How the definition helps.** There is one nonempty block on each positive number n of labels, so one block has exponential generating function ∑ₙ≥₁ xⁿ/n! = exp(x) − 1. The product rule for exponential generating functions makes (exp(x) − 1)ᵏ count k ordered nonempty blocks (our own). Each partition appears in k! orders, so dividing by k! gives the result.

**Paper or page:** [Power Series Expansion for Integer Power of Exponential Function minus 1](https://proofwiki.org/wiki/Power_Series_Expansion_for_Integer_Power_of_Exponential_Function_minus_1). It says: “(eᶻ − 1)ⁿ = n! ∑ₖ∈ℤ {k brace n} zᵏ/k!”

**Sources:** none listed.

### A unique nearest pole gives one leading coefficient term

**Remember:** The poles of a rational function A(z) are its reduced denominator's zeros, and a dominant pole nearest zero is unique when all others are strictly farther.

*Rules out counterexamples.* MSC 05A16 (Asymptotic enumeration). arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The poles of a rational generating function A(z) are the zeros of its denominator after cancellation. A dominant pole is one nearest zero, and it is unique when every other pole is strictly farther away.

**Problem.** Let ρ be the unique dominant pole, of order m, and let C = lim as z → ρ of (1−z/ρ)ᵐ A(z). The nth coefficient is asymptotic to Cρ⁻ⁿnᵐ⁻¹/(m−1)!.

**How the definition helps.** A pole ρ contributes terms of size about \|ρ\|⁻ⁿ, so the other poles are exponentially smaller. Partial fractions and the binomial series give the leading term at ρ (our own). A tie can fail, since 1/(1 − z²) has poles ±1 and coefficients alternating between 1 and 0.

**Paper or page:** [Trees with flowers: A catalog of integer partition and integer composition trees with their asymptotic analysis](https://arxiv.org/abs/2402.16111v2). It says: “Suppose that f(z) has a single dominant singularity at α &gt; 0 which is a pole of order r ≥ 1.”

**Sources:**

- [Philippe Flajolet and Robert Sedgewick, Analytic Combinatorics, Theorem IV.9 and Note IV.26](https://ac.cs.princeton.edu/40complex/)

### Normalized pole terms give exact rational coefficient formulas

**Remember:** A normalized pole term of a rational function regular at zero is a constant times (1 − z/ρ)⁻ʲ for a pole ρ and j from 1 to its order.

*True by definition.* MSC 05A16 (Asymptotic enumeration), 39A06. arXiv math.CO, math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A normalized pole term of a rational function regular at zero is a constant times (1 − z/ρ)⁻ʲ. Here ρ is a pole of the function, and j is an integer from 1 to the order of that pole. It is the partial fraction term c/(z − ρ)ʲ with the constant factor (−ρ)⁻ʲ taken out.

**Problem.** For a rational power series, the coefficients eventually equal a sum of terms ρ⁻ⁿ times polynomials in n, one for each pole ρ. Each polynomial has degree one less than the order of its pole.

**How the definition helps.** The term (1 − z/ρ)⁻ʲ has nth coefficient ρ⁻ⁿ(n + j − 1 choose j − 1) (our own). That binomial coefficient is a polynomial in n of degree j − 1 (our own). For a pole of order m, the constant at j = m is nonzero, so the top degree is m − 1 (our own). Partial fractions supply the decomposition, whose polynomial part changes only finitely many coefficients.

**Wikipedia:** [Generating function](https://en.wikipedia.org/wiki/Generating_function). It says: “we are able to extract an exact formula for the sequence by taking the partial fraction expansion of the last generating function.”

**Sources:**

- [Philippe Flajolet and Robert Sedgewick, Analytic Combinatorics, Theorem IV.9](https://doi.org/10.1017/CBO9780511801655)

### The Catalan binomial quotient gives the coefficient growth

**Remember:** The nth Catalan number Cₙ is the central binomial coefficient (2n)!/(n!)² divided by n + 1.

*True by definition.* MSC 05A16 (Asymptotic enumeration), 05A15. arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The nth Catalan number Cₙ is (2n)! divided by (n!)²(n + 1), the central binomial coefficient divided by n + 1.

**Problem.** The nth Catalan number Cₙ is asymptotic to 4ⁿ/(√π n√n). It is the nth coefficient of the power series T(z) that satisfies T(z) = 1 + zT(z)².

**How the definition helps.** Stirling’s formula gives (2n)!/(n!)² asymptotic to 4ⁿ/√(πn), and dividing by n + 1 gives the result (our own). To match the quotient with the series coefficient, solve the quadratic equation for T(z) and expand its square root.

**nLab:** [generating function](https://ncatlab.org/nlab/show/generating+function). It says: “The coefficient of zⁿ in T(z) is the nth Catalan number”

**Sources:** none listed.

### Zero padding makes subtraction of a staircase reversible for partitions

**Remember:** The padded form of a partition with at most k parts appends zeros to give k nonincreasing integers ≥ 0, matching the staircase (k, k − 1, …, 1).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 05A17 (Combinatorial aspects of partitions of integers), 05A15. arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The padded form of a partition with at most k parts is a nonincreasing list of exactly k nonnegative integers, with trailing zeros added. The staircase is the list (k, k − 1, …, 1), which has the same k positions.

**Problem.** Fix nonnegative integers n and k. Partitions of n into k distinct parts correspond to partitions of n − k(k + 1)/2 into at most k parts.

**How the definition helps.** Padding lets our own map subtract the staircase entry by entry from k distinct positive parts, leaving a nonincreasing list with entries at least zero. Adding the staircase back gives distinct positive parts, so the map is reversible. For k = 0 the staircase is empty.

**Wikipedia:** [Integer partition](https://en.wikipedia.org/wiki/Integer_partition). It says: “subtracting 1 from each part of such a partition yields a partition of n − M into at most M parts.”

**Sources:** none listed.

### Set partitions make Stirling numbers nonnegative integers

**Remember:** For 0 ≤ k ≤ n, the Stirling number of the second kind S(n, k) counts partitions of an n-set into k nonempty blocks; the falling factorial is x(x − 1)⋯(x − k + 1), or 1 at k = 0.

*True by definition. Confidence: medium.* MSC 05A18 (Partitions of sets), 05A10. arXiv math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For integers 0 ≤ k ≤ n, the Stirling number of the second kind S(n,k) counts partitions of an n-element set into k nonempty blocks. The falling factorial of degree k is x(x − 1)⋯(x − k + 1), with value 1 for k = 0.

**Problem.** When xⁿ is written as a combination of falling factorials, the coefficient at degree k is S(n,k), so it is a nonnegative integer.

**How the definition helps.** A map from n inputs to x outputs amounts to a partition of the inputs by common output, plus distinct outputs for its k blocks (our own). So xⁿ is the sum of S(n,k) x(x − 1)⋯(x − k + 1). This holds at every positive integer x, so it is a polynomial identity whose coefficients are counts.

**Wikipedia:** [Stirling numbers of the second kind](https://en.wikipedia.org/wiki/Stirling_numbers_of_the_second_kind). It says: “The Stirling numbers of the second kind may be characterized as the numbers that arise when one expresses powers of an indeterminate x in terms of the falling factorials”

**Sources:** none listed.

### Partitions in a box make Gaussian binomials nonnegative

**Remember:** For integers m, n ≥ 0, the Gaussian binomial sums qˢ over all partitions of size s with at most m parts each at most n.

*True by definition.* MSC 05A30 (q-calculus and related topics), 05A17. arXiv math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For integers m, n ≥ 0, the Gaussian binomial adds qˢ for each partition in an m × n box, where s is the partition’s size. A partition fits the box when it has at most m parts, each at most n.

**Problem.** The Gaussian binomial coefficient is a polynomial with nonnegative integer coefficients. It is unchanged when m and n are swapped.

**How the definition helps.** Each coefficient counts the partitions of one size in the box, so it is a nonnegative integer. Transposing each partition’s diagram swaps the box dimensions, giving the symmetry (our own). The usual quotient agrees through the shared recurrence and boundary values.

**Wikipedia:** [Gaussian binomial coefficient](https://en.wikipedia.org/wiki/Gaussian_binomial_coefficient). It says: “Although the formula at first appears to be a rational function, it actually is a polynomial, because the division is exact in Z\[q\].”

**Sources:** none listed.

### Putting q = 1 in the number of complete flags over a field with q elements gives the number of permutations

**Remember:** The field-with-one-element rule maps n-space to an n-set, subspaces to subsets, and GLₙ to Sₙ, tested on \[k\] = 1 + q + ⋯ + q<sup>k−1</sup> and \[n\]! at q = 1.

*Makes the theorem clean to state or prove.* MSC 05A30 (q-calculus and related topics), 14A23, 20G40. arXiv math.CO, math.AG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** No field has one element, because a field needs 0 ≠ 1. The name stands for a rule of translation: a vector space of dimension n over the field with one element is a set of n elements, a subspace is a subset, and GLₙ is the symmetric group Sₙ. Tits suggested such a geometry in 1956. The rule is tested by counting over the field 𝔽<sub>q</sub> with q elements. Write \[k\] for 1 + q + ⋯ + q<sup>k−1</sup>, the number of lines through 0 in a space of dimension k over 𝔽<sub>q</sub>, and \[n\]! for \[1\]\[2\]⋯\[n\]. At q = 1 these are k and n!.

**Problem.** A complete flag in a vector space V of dimension n over 𝔽<sub>q</sub> is a chain of subspaces V₁ ⊂ V₂ ⊂ ⋯ ⊂ Vₙ = V with dim Vᵢ = i. The number of complete flags is \[n\]!, a polynomial in q. Its value at q = 1 is n!, which is the number of chains of subsets of sizes 1, 2, …, n in a set of n elements and the order of Sₙ. For n = 3 and q = 2 there are 3·7 = 21 complete flags.

**How the definition helps.** The rule makes the statement possible: without it, there is nothing to count at q = 1. The count is an induction: choose V₁ in \[n\] ways and pass to V/V₁ (our own). The reason why q = 1 gives Sₙ is the Bruhat decomposition (our own). It sorts the complete flags into cells, one for each permutation w, with q<sup>ℓ(w)</sup> elements in the cell of w, where ℓ(w) counts the inversions of w. At q = 1 each cell counts once. The work is this decomposition, which holds for every split reductive group with its Weyl group (our own).

**Wikipedia:** [Field with one element](https://en.wikipedia.org/wiki/Field_with_one_element). It says: “There are n! permutations of a set with n elements, and \[n\]!<sub>q</sub> maximal flags in F<sub>q</sub>ⁿ”

**Sources:**

- [O. Lorscheid, 𝔽₁ for everyone, Jahresber. Dtsch. Math.-Ver. 120 (2018), 83–116](https://doi.org/10.1365/s13291-018-0177-x)

### The q-Pochhammer symbol counts partitions with bounded parts, so the Durfee square gives a series for all partitions

**Remember:** The q-Pochhammer symbol (a;q)<sub>n</sub> is ∏(1 − aqᵏ) over 0 ≤ k &lt; n, with (a;q)<sub>0</sub> = 1 and (a;q)<sub>∞</sub> over k ≥ 0, so 1/(q;q)<sub>n</sub> counts partitions with parts ≤ n.

*True by definition.* MSC 05A30 (q-calculus and related topics), 11P84, 05A17. arXiv math.CO, math.NT. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For an integer n ≥ 0, the q-Pochhammer symbol is (a;q)<sub>n</sub> = (1 − a)(1 − aq)⋯(1 − aqⁿ⁻¹), with (a;q)<sub>0</sub> = 1. The symbol (a;q)<sub>∞</sub> is the product of 1 − aqᵏ over all k ≥ 0, for \|q\| &lt; 1 or as a formal power series. The case a = q is (q;q)<sub>n</sub> = (1 − q)(1 − q²)⋯(1 − qⁿ). Expand each factor 1/(1 − qʲ) as a geometric series. Then the coefficient of qᵐ in 1/(q;q)<sub>n</sub> is the number of partitions of m into parts of size at most n.

**Problem.** The sum of q<sup>n²</sup>/((q;q)<sub>n</sub>)² over all n ≥ 0 equals 1/(q;q)<sub>∞</sub>, the series ∑ p(m)qᵐ in which p(m) is the number of all partitions of m. For example the coefficient of q⁴ on the left is 4 from n = 1 and 1 from n = 2, and p(4) = 5.

**How the definition helps.** By the definition, 1/(q;q)<sub>n</sub> counts the partitions with parts of size at most n. It also counts the partitions with at most n parts, because flipping the diagram of dots of a partition exchanges the two conditions. Each partition has a largest square of n × n dots in the corner of its diagram, the Durfee square. The dots to the right of the square form a partition with at most n parts, and the dots below it form a partition with parts of size at most n. So the partitions with a Durfee square of side n have the series q<sup>n²</sup>/((q;q)<sub>n</sub>)², and the sum over n counts each partition once. The work moves into this cutting of the diagram.

**Wikipedia:** [Durfee square](https://en.wikipedia.org/wiki/Durfee_square), [Q-Pochhammer symbol](https://en.wikipedia.org/wiki/Q-Pochhammer_symbol). It says: “where x<sup>k²</sup> is the size of the Durfee square, and (1−x<sup>i</sup>)² represents the two sections to the right and below a Durfee square of size k (being two partitions into parts of size at most k, equivalently partitions with at most k parts).”

**Sources:**

- [G. E. Andrews, The Theory of Partitions, Cambridge University Press, 1984](https://doi.org/10.1017/CBO9780511608650)

### A fixed point turns one design level into the next lower one

**Remember:** A t-design on v points has size-k blocks containing each t-subset λ times for t ≤ k ≤ v, and deriving at p keeps blocks through p with p removed.

*True by definition. Confidence: medium.* MSC 05B05 (Combinatorial aspects of block designs). arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A t-design on v points has blocks of size k, with exactly λ blocks containing each t-point subset, where t ≤ k ≤ v. Deriving at a point p keeps the blocks through p and removes p from each.

**Problem.** For t ≥ 2, deriving at a point produces a (t−1)-design on v−1 points with block size k−1. Each (t−1)-point subset belongs to exactly λ blocks.

**How the definition helps.** A (t − 1)-point subset S avoiding p lies in a derived block exactly when S together with p lies in the original block (our own). That t-point subset lies in exactly λ original blocks, so S lies in exactly λ derived blocks.

**nLab:** [block design](https://ncatlab.org/nlab/show/block+design). It says: “the number of b ∈ B such that {x₁,…,xₛ} ⊂ b is independent of the choice of such a subset and equals λ.”

**Sources:** none listed.

### Complementing blocks preserves design balance and order

**Remember:** A 2-design has v points in b blocks of size k, r per point, λ per distinct pair, order r − λ, and complement design taking each block's outside points.

*True by definition.* MSC 05B05 (Combinatorial aspects of block designs). arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A 2-design has v points and b blocks of size k, with each point in r blocks and each distinct pair in λ blocks. Its order is r − λ. The complement design replaces each block by the points outside it.

**Problem.** For 2 ≤ k ≤ v−2, the complement design is a 2-design with blocks of size v−k and the same order. Each point lies in b−r of its blocks, and each distinct pair lies in b−2r+λ.

**How the definition helps.** A pair lies in a complement block exactly when the old block misses both points, which by inclusion–exclusion happens b − 2r + λ times. A point lies in b − r complement blocks, and our own subtraction gives (b − r) − (b − 2r + λ) = r − λ.

**Wikipedia:** [Block design](https://en.wikipedia.org/wiki/Block_design). It says: “A 2-design and its complement have the same order.”

**Sources:** none listed.

### Lines in a finite plane form a symmetric design

**Remember:** A 2-design (v, k, λ) has v points and k-element blocks with λ blocks containing each pair of points, so λ = 1 puts two points on one line.

*True by definition.* MSC 05B05 (Combinatorial aspects of block designs), 05B25. arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A 2-design with parameters (v, k, λ) has v points, blocks of size k, and exactly λ blocks through each pair of points. Reading blocks as lines, λ = 1 says that two points lie on exactly one line.

**Problem.** For integers q ≥ 2, projective planes of order q are exactly the 2-designs with parameters (q²+q+1, q+1, 1). In such a plane two points lie on one line, two lines meet in one point, and each line has q + 1 points.

**How the definition helps.** The condition λ = 1 is the axiom that two points span one line, and the parameters are the counts for a plane of order q (our own). Counting gives as many lines as points, so symmetric design duality makes two lines meet in one point. The sides of a triangle cover only 3q points, which leaves a fourth point off them, as the last axiom of a plane requires.

**Wikipedia:** [Bruck–Ryser–Chowla theorem](https://en.wikipedia.org/wiki/Bruck%E2%80%93Ryser%E2%80%93Chowla_theorem). It says: “the design parameters are v = b = q² + q + 1, r = k = q + 1, λ = 1.”

**Sources:** none listed.

### Requiring incomplete blocks makes Fisher's inequality true

**Remember:** A balanced incomplete block design puts v points into b blocks of size 1 ≤ k &lt; v, with r &gt; 0 blocks per point and λ per distinct pair.

*Rules out counterexamples.* MSC 05B05 (Combinatorial aspects of block designs). arXiv math.CO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A balanced incomplete block design puts v points into b blocks of size k, with 1 ≤ k &lt; v, so no block holds every point. Each point lies in the same positive number r of blocks, and each pair of distinct points lies in exactly λ blocks.

**Problem.** Fisher's inequality: a balanced incomplete block design has at least as many blocks as points, b ≥ v.

**How the definition helps.** Because no block is complete, counting gives r(k − 1) = λ(v − 1), so r &gt; λ (our own proof). Then the incidence matrix M has MMᵀ = (r − λ)I + λJ, with J all ones, which is positive definite of rank v, so b ≥ v. A single block holding all v points, with v &gt; 1, breaks the bound.

**Wikipedia:** [Fisher's inequality](https://en.wikipedia.org/wiki/Fisher%27s_inequality), [Block design](https://en.wikipedia.org/wiki/Block_design). It says: “(To avoid degenerate examples, it is also assumed that v &gt; k, so that no block contains all the elements of the set.”

**Sources:**

- [R. A. Fisher, An examination of the different possible solutions of a problem in incomplete blocks, Annals of Eugenics 10 (1940) 52–75](https://doi.org/10.1111/j.1469-1809.1940.tb02237.x)

### Square incidence makes even symmetric designs have square order

**Remember:** A symmetric 2-design has v points and v blocks of size 2 ≤ k &lt; v with λ blocks per distinct pair, order k − λ, and square 0–1 incidence matrix M.

*True by definition.* MSC 05B05 (Combinatorial aspects of block designs), 05B20. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A symmetric 2-design has v points and v blocks of size k, with 2 ≤ k &lt; v, and each pair of distinct points lies in λ blocks. Its order is k − λ, and its square 0–1 incidence matrix M has an integer determinant.

**Problem.** A symmetric 2-design with an even number v of points has an order k − λ that is a perfect square.

**How the definition helps.** The square (det M)² equals det(MMᵀ) = k²(k − λ)ᵛ⁻¹, read off from the eigenvalues of MMᵀ (our own proof). MMᵀ has k on the diagonal and λ elsewhere, so it has eigenvalue k² on constant vectors and k − λ with multiplicity v − 1. For even v the exponent v − 1 is odd, so k − λ must itself be a square.

**Paper or page:** [Invariants of Quadratic Forms and applications in Design Theory](https://arxiv.org/abs/2308.06008v2). It says: “If v is even then k − λ is the square of an integer.”

**Sources:**

- [S. Chowla and H. J. Ryser, Combinatorial problems (1950), Theorem 3](https://doi.org/10.4153/CJM-1950-009-8)

### Transposing square incidence makes symmetric designs closed under duality

**Remember:** A symmetric 2-design has v points, v blocks of size k, and λ blocks per distinct pair; its dual swaps points and blocks by transposing the 0–1 matrix M.

*True by definition.* MSC 05B05 (Combinatorial aspects of block designs), 05B20. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A symmetric 2-design has v points and v blocks, each block of size k, and each pair of distinct points lies in λ blocks. Its dual swaps the roles of points and blocks, which transposes the square 0–1 incidence matrix M.

**Problem.** For 2 ≤ k &lt; v, the dual of a symmetric 2-design is a symmetric 2-design with the same parameters. In particular, any two distinct blocks meet in λ points.

**How the definition helps.** Blocks meet as MᵀM says, so it suffices to show MᵀM = MMᵀ (our own proof). MMᵀ = (k − λ)I + λJ, with J all ones, is invertible because k &gt; λ, so M is invertible. All row and column sums are k, so M commutes with J, and MᵀM = M⁻¹(MMᵀ)M = MMᵀ.

**Wikipedia:** [Block design](https://en.wikipedia.org/wiki/Block_design). It says: “in a symmetric design every two distinct blocks meet in λ points.”

**Sources:** none listed.

### Third points turn products of Steiner systems into coordinate calculations

**Remember:** In a Steiner triple system, each distinct pair {x, y} lies in one triple {x, y, x ⋆ y} with x ⋆ x = x, and products apply ⋆ coordinatewise.

*True by definition. Confidence: medium.* MSC 05B07 (Triple systems), 05B05. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In a Steiner triple system, each pair of distinct points lies in exactly one triple. Write x ⋆ y for the third point of the triple of x and y, and put x ⋆ x = x. The product of two such systems applies ⋆ in each coordinate of a pair, with triples {x, y, x ⋆ y} for distinct pairs x and y.

**Problem.** The product of any two Steiner triple systems is a Steiner triple system on the product of their point sets.

**How the definition helps.** Checking the Steiner rule for product triples reduces to identities in each coordinate (our own proof). There x ⋆ x = x, x ⋆ y = y ⋆ x and x ⋆ (x ⋆ y) = y hold. So x ⋆ y differs from x and from y when x ≠ y. Any two points of a triple give back the third, so each pair lies in exactly one triple.

**nLab:** [Steiner system](https://ncatlab.org/nlab/show/Steiner+system). It says: “such that every l-element subset of S is in precisely one block.”

**Sources:** none listed.

### Choosing one point per group encodes orthogonal Latin squares

**Remember:** A transversal design has k disjoint n-point groups whose blocks take one point per group and put every cross-group pair in one block.

*Makes the theorem clean to state or prove.* MSC 05B15 (Orthogonal arrays, Latin squares, Room squares), 05B05. arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A transversal design has k disjoint groups of n points. Each block takes exactly one point from each group, and any two points from different groups lie in exactly one block.

**Problem.** For k ≥ 3, a transversal design with k groups of size n exists exactly when there are k − 2 mutually orthogonal Latin squares of order n.

**How the definition helps.** Write each cell as a block listing its row, its column and its symbol in each square, one entry per group (our own construction). For the row group and the column group, the pair rule says each cell gives exactly one block. For a row or column group with a square it is the Latin rule, and for two squares it is orthogonality. Reading the first two groups as cell coordinates reverses the construction (our own).

**Paper or page:** [Combinatorial solutions to the Social Golfer Problem and Social Golfer Problem with Adjacent Group Sizes](https://arxiv.org/abs/2507.23376v2). It says: “The existence of a TD(k,n) is equivalent to the existence of k-2 MOLS of order n.”

**Sources:** none listed.

### Disagreement classes complete an almost full set of orthogonal squares

**Remember:** For n − 2 mutually orthogonal order-n Latin squares, the orthogonal array lists each cell's row, column, and symbols, relating equal or everywhere-disagreeing rows.

*True by definition. Confidence: medium.* MSC 05B15 (Orthogonal arrays, Latin squares, Room squares). arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The orthogonal array of n − 2 mutually orthogonal Latin squares of order n has one row for each cell. The row lists the row of the cell, its column and its symbol in each square. Two array rows are related if they are equal or disagree in every column.

**Problem.** For n ≥ 2, any n − 2 mutually orthogonal Latin squares of order n extend to n − 1 such squares.

**How the definition helps.** The classes of the relation are the symbol classes of the missing square (our own construction). Any two columns of the array show each ordered pair exactly once, by the Latin rule and orthogonality. So two rows that disagree everywhere have the same n(n − 1) rows agreeing with them somewhere, and the relation is transitive. Each class has n rows and shows each value once in every column, so labelling cells by class gives a new orthogonal Latin square.

**Paper or page:** [New Nonuniform Group Divisible Designs and Mixed Steiner Systems](https://arxiv.org/abs/2510.24132v1). It says: “There exists a set of k-1 pairwise orthogonal Latin squares of order k if and only if there exists a set of k-2 pairwise orthogonal Latin squares of order k.”

**Sources:** none listed.

### Finite field slopes give a full set of orthogonal Latin squares

**Remember:** Over the q-element field F, the slope square of nonzero a ∈ F labels rows and columns by F and puts ax + y in cell (x, y).

*True by definition.* MSC 05B15 (Orthogonal arrays, Latin squares, Room squares). arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let F be the field of q elements. For each nonzero a in F, the slope square of a has rows and columns labelled by F and holds ax + y in cell (x, y).

**Problem.** For each prime power q, the q − 1 slope squares are Latin, with each symbol once in every row and column. They are pairwise orthogonal: for any two of them, every ordered symbol pair occurs in exactly one cell.

**How the definition helps.** Fixing symbols s and t in the slope squares of a and b gives the linear equations ax + y = s and bx + y = t. These have exactly one solution when a ≠ b, which is orthogonality (our own). Within one square, fixing x or y makes ax + y take every value once as the other varies, because a ≠ 0. A field of q elements exists for each prime power q.

**Wikipedia:** [Mutually orthogonal Latin squares](https://en.wikipedia.org/wiki/Mutually_orthogonal_Latin_squares). It says: “exists whenever q is a prime or prime power.”

**Sources:** none listed.

### Missing symbol degrees give Ryser’s Latin rectangle completion test

**Remember:** An r × s Latin rectangle on n symbols has no repeats in any row or column, and its missing-symbol bipartite graph joins each row to its absent symbols.

*True by definition.* MSC 05B15 (Orthogonal arrays, Latin squares, Room squares), 05D15. arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An r × s Latin rectangle on n symbols is an r × s array in which no symbol repeats in a row or a column. Its missing-symbol graph is the bipartite graph that joins each row to each symbol missing from that row.

**Problem.** Take an r × s Latin rectangle on n symbols, with 1 ≤ r, s ≤ n. It extends to an n × n Latin square exactly when each symbol occurs at least r + s − n times.

**How the definition helps.** The threshold says each symbol is missing from at most n − s rows, so the graph has maximum degree n − s (our own proof). Each row has exactly n − s edges, so Kőnig's edge-colouring theorem splits the edges into n − s matchings that each cover every row. Each matching is a valid new column, and the resulting r × n rectangle always completes to a square. A symbol missing from more rows cannot enter all of them in n − s columns.

**Paper or page:** [Latin cubes with disjoint subcubes of two orders](https://arxiv.org/abs/2511.06768v1). It says: “Then L can be extended to an n × n latin square if and only if N(i) ≥ r + s − n for all i ∈ \[n\].”

**Sources:** none listed.

### Product symbols preserve orthogonality in Latin squares

**Remember:** The product of Latin squares A of order m and B of order n has order mn with (A(i, j), B(k, l)) in row (i, k) and column (j, l).

*True by definition. Confidence: medium.* MSC 05B15 (Orthogonal arrays, Latin squares, Room squares). arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The product of a Latin square A of order m and a Latin square B of order n is a square of order mn. Its cell in row (i, k) and column (j, l) holds the pair (A(i, j), B(k, l)).

**Problem.** If orders m and n each admit t pairwise orthogonal Latin squares, order mn does too.

**How the definition helps.** A product symbol is a pair, so every check on the product splits into one check on A and one on B (our own). Take the product of the i-th squares of the two collections, for each i (our own proof). A row and a symbol of a product fix the column in each factor by the Latin rule, and likewise for a column and a symbol. Two symbols from two different products fix one cell in each factor by orthogonality, so they fix exactly one product cell.

**nLab:** [Latin square](https://ncatlab.org/nlab/show/Latin+square). It says: “a square array of numbers from 1 to n such that each row and each column contains every number from 1 to n.”

**Sources:** none listed.

### Recording cell coordinates makes the bound on orthogonal squares a count

**Remember:** The orthogonal array of mutually orthogonal order-n Latin squares has one row per cell listing its row, column, and symbol in each square.

*True by definition.* MSC 05B15 (Orthogonal arrays, Latin squares, Room squares). arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The orthogonal array of a set of mutually orthogonal Latin squares of order n has one row for each cell. The row lists the row of the cell, its column and its symbol in each square.

**Problem.** A collection of mutually orthogonal Latin squares of order n has at most n − 1 squares when n ≥ 2.

**How the definition helps.** The Latin rule and orthogonality say any two columns show each ordered pair once, so two distinct array rows agree in at most one column. Fix one array row: each column gives n − 1 other rows agreeing with it there, and these rows are all distinct (our own count). So c columns need c(n − 1) ≤ n² − 1, giving c ≤ n + 1. Two columns hold the coordinates, which leaves at most n − 1 squares.

**Wikipedia:** [Mutually orthogonal Latin squares](https://en.wikipedia.org/wiki/Mutually_orthogonal_Latin_squares). It says: “every ordered pair of symbols appears in exactly one row of A”

**Sources:** none listed.

### Triples make every conjugate of a Latin square Latin

**Remember:** A Latin square of order n is n² triples from 1 to n with no two agreeing in two positions, and a conjugate permutes the three positions in every triple.

*True by definition.* MSC 05B15 (Orthogonal arrays, Latin squares, Room squares). arXiv math.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Latin square of order n is a set of n² triples (row, column, symbol) with entries from 1 to n. No two distinct triples agree in two positions. A conjugate applies one permutation of the three positions to every triple.

**Problem.** Every conjugate of a Latin square is a Latin square.

**How the definition helps.** The rule treats the three positions alike, so permuting them keeps it (our own proof). Each pair of positions then takes each of its n² value pairs exactly once. Reading the first two positions as a cell gives a table with each symbol once per row and column.

**Wikipedia:** [Latin square](https://en.wikipedia.org/wiki/Latin_square). It says: “Altogether there are 6 possibilities including "do nothing", giving us 6 Latin squares called the conjugates (also parastrophes) of the original square.”

**Sources:** none listed.

### Affine directions give cells and symbols for orthogonal Latin squares

**Remember:** In an order-n affine plane, a direction is a parallel class of lines; two directions give row and column coordinates, and each other labels points by its line.

*True by definition.* MSC 05B25 (Combinatorial aspects of finite geometries), 05B15. arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In an affine plane of order n, a direction is a class of parallel lines. Two chosen directions serve as row and column labels, so each point is a cell. Each other direction labels every point by its line in that direction.

**Problem.** For n ≥ 2, affine planes of order n exist exactly when there are n−1 pairwise orthogonal Latin squares of order n.

**How the definition helps.** There are n + 1 directions, and two lines from different directions meet in exactly one point (our own). So the n − 1 directions other than the two chosen give Latin squares that are pairwise orthogonal. Conversely, take the n² cells as points, and as lines the rows, columns and symbol classes of each square. Two cells agree in at most one label, and each cell shares a label with (n + 1)(n − 1) others, so every pair is joined (our own count).

**Wikipedia:** [Affine plane (incidence geometry)](https://en.wikipedia.org/wiki/Affine_plane_%28incidence_geometry%29). It says: “construct a set of n − 1 mutually orthogonal latin squares.”

**Sources:** none listed.

### Parallel classes become points in projective completion

**Remember:** The projective completion of an order-n affine plane adds one point to every line of each of the n + 1 parallel directions and one line of all new points.

*True by definition.* MSC 05B25 (Combinatorial aspects of finite geometries), 05B05. arXiv math.CO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In an affine plane of order n, parallel lines form n + 1 classes, called directions. The projective completion adds one new point per direction, lying on every line of that direction, and one new line made of all the new points.

**Problem.** Every finite affine plane of order n ≥ 2 extends to a projective plane of order n. In the extension, any two lines meet once and any two points determine one line.

**How the definition helps.** Parallel lines now meet at the new point of their direction, and other lines already met once (our own proof). Each old point lies on one line of each direction, so it joins each new point once, and the new line joins any two new points. Each completed line has n + 1 points.

**Wikipedia:** [Affine plane (incidence geometry)](https://en.wikipedia.org/wiki/Affine_plane_%28incidence_geometry%29). It says: “each of whose points is that point at infinity where an equivalence class of parallel lines meets.”

**Sources:** none listed.

### Subspace incidence constructs a projective plane over every finite field

**Remember:** The projective plane over the q-element field F has the 1-dimensional subspaces of F³ as points and 2-dimensional subspaces as lines under containment.

*True by definition. Confidence: medium.* MSC 05B25 (Combinatorial aspects of finite geometries), 05B05. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The projective plane over the field F of q elements has the one-dimensional subspaces of F³ as points and the two-dimensional subspaces as lines. A point lies on a line when the line contains it.

**Problem.** For each prime power q, the projective plane over the field of q elements has q + 1 points on each line. Two points lie on exactly one line, two lines meet in exactly one point, and some four points have no three on a line.

**How the definition helps.** Joining and meeting become span and intersection, so linear algebra in three dimensions gives both axioms (our own). Two distinct points span a two-dimensional subspace, and two distinct two-dimensional subspaces of F³ meet in a one-dimensional subspace. A two-dimensional subspace has q² − 1 nonzero vectors, and dividing by the q − 1 scalars gives q + 1 points per line. The three coordinate axes and the span of (1, 1, 1) are four points with no three in one plane.

**nLab:** [projective plane](https://ncatlab.org/nlab/show/projective+plane). It says: “As the set of lines through the origin in F³”

**Sources:** none listed.

### Every matroid has a dual, even when the graph is not planar

**Remember:** A matroid on finite E is a nonempty basis family where e ∈ B ∖ C swaps with some f ∈ C ∖ B to give basis (B ∖ {e}) ∪ {f}, and the dual has bases E ∖ B.

*Makes the theorem clean to state or prove.* MSC 05B35 (Combinatorial aspects of matroids and geometric lattices), 05C10. arXiv math.CO. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A matroid on a finite set E is a nonempty family of subsets of E, called bases, with the exchange property. Exchange says that for bases B, C and e ∈ B ∖ C, some f ∈ C ∖ B makes (B ∖ {e}) ∪ {f} a basis. The dual matroid has the complements E ∖ B as its bases.

**Problem.** Every finite matroid has a dual matroid. The cycle matroid of a finite graph, whose bases are the maximal forests, has a dual that is a cycle matroid exactly when the graph is planar.

**How the definition helps.** Complements of bases satisfy the exchange property, so every matroid has a dual (our own account). Whitney's planarity criterion says the dual of a cycle matroid is the cycle matroid of some graph exactly when the graph is planar. Then the dual graph of a plane drawing gives the dual matroid.

**Wikipedia:** [Dual matroid](https://en.wikipedia.org/wiki/Dual_matroid), [Matroid](https://en.wikipedia.org/wiki/Matroid). It says: “The dual of a graphic matroid is itself graphic if and only if the underlying graph is planar; the matroid of the dual of a planar graph is the same as the dual of the matroid of the graph.”

**Sources:**

- [Hassler Whitney, On the abstract properties of linear dependence, American Journal of Mathematics 57 (1935) 509–533](https://doi.org/10.2307/2371182)
- [Hassler Whitney, Non-separable and planar graphs, Transactions of the American Mathematical Society 34 (1932) 339–362](https://doi.org/10.1090/S0002-9947-1932-1501641-2)

### Matroids are exactly where the greedy algorithm always works

**Remember:** A matroid on a finite set is a nonempty subset-closed family of independent sets where \|A\| &lt; \|B\| augments A by some x ∈ B ∖ A, and greedy adds the heaviest valid element.

*Makes the theorem clean to state or prove.* MSC 05B35 (Combinatorial aspects of matroids and geometric lattices). arXiv math.CO, cs.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A matroid on a finite set is a nonempty family of subsets, called independent sets, that is closed under subsets and has the augmentation property. Augmentation says that if A and B are independent and \|A\| &lt; \|B\|, some x ∈ B ∖ A makes A ∪ {x} independent. The greedy algorithm on a family of sets adds, at each step, the heaviest element that keeps the set in the family.

**Problem.** Take a nonempty family of subsets of a finite set, closed under subsets. The greedy algorithm finds a maximum-weight member for every choice of nonnegative weights exactly when the family is a matroid.

**How the definition helps.** For every w, augmentation gives the greedy set at least as many elements of weight at least w as any independent set (our own explanation). So its total weight is largest (our own). If augmentation fails, some nonnegative weights make the greedy algorithm pick a worse set. The matroid greedy theorem proves both directions.

**Wikipedia:** [Matroid](https://en.wikipedia.org/wiki/Matroid). It says: “no matter how the sets are weighted, the greedy algorithm finds a maximum-weight set in the family, then F must be the family of independent sets of a matroid.”

**Sources:**

- [Jack Edmonds, Matroids and the greedy algorithm, Mathematical Programming (1971)](https://doi.org/10.1007/BF01584082)
- [Hassler Whitney, On the abstract properties of linear dependence, American Journal of Mathematics 57 (1935) 509–533](https://doi.org/10.2307/2371182)

### Matroids make the dual of a planar graph unique

**Remember:** A graphic matroid has the edges as elements and spanning forests as bases, and its dual matroid uses their edge complements.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 05B35 (Combinatorial aspects of matroids and geometric lattices), 05C10. arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The graphic matroid of a graph has the edges as elements, and its bases are the spanning forests. Its dual matroid has the complements of these bases as bases, so it depends only on the graph, not on any drawing.

**Problem.** If G is planar, the graphic matroid of any planar dual of G is the dual of the graphic matroid of G. So all planar duals of G have the same matroid, though they may be non-isomorphic graphs.

**How the definition helps.** The dual matroid depends only on G, so it suffices that each planar dual represents it (our own argument). For a connected plane graph, complements of spanning trees are exactly the duals of spanning trees of the dual graph. A disconnected G is first joined by bridges inside faces, which lie in every spanning tree and whose dual loops lie in none.

**Wikipedia:** [Graphic matroid](https://en.wikipedia.org/wiki/Graphic_matroid). It says: “While G may have multiple dual graphs, their graphic matroids are all isomorphic.”

**Sources:**

- [H. Whitney, Non-separable and planar graphs, Transactions of the American Mathematical Society 34 (1932) 339–362](https://doi.org/10.1090/S0002-9947-1932-1501641-2)
- [H. Whitney, 2-isomorphic graphs, American Journal of Mathematics 55 (1933) 245](https://doi.org/10.2307/2371127)

### Simple matroids correspond one-to-one with geometric lattices

**Remember:** A simple finite matroid makes every 1- or 2-element set independent, and its lattice of flats orders by inclusion all sets whose rank grows on adding any outside element.

*Rules out counterexamples. Confidence: medium.* MSC 05B35 (Combinatorial aspects of matroids and geometric lattices). arXiv math.CO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A finite matroid is simple if every set of one or two elements is independent, so it has no loops and no parallel pairs. A flat is a set whose rank grows when any outside element is added. The flats, ordered by inclusion, form the lattice of flats.

**Problem.** The flats of a simple matroid form a geometric lattice: a finite semimodular lattice in which every element is a join of atoms. Every geometric lattice arises in this way from exactly one simple matroid, up to isomorphism.

**How the definition helps.** In a simple matroid each single element is a flat of rank one, so the elements are the atoms of the lattice. So the matroid can be read back from the lattice, and the two constructions are inverse. A loop lies in every flat, and parallel elements lie in the same flats, so the lattice cannot see them (our own explanation). So a non-simple matroid cannot be recovered from its lattice.

**Wikipedia:** [Geometric lattice](https://en.wikipedia.org/wiki/Geometric_lattice). It says: “These two constructions, of a simple matroid from a lattice and of a lattice from a matroid, are inverse to each other”

**Sources:**

- [G. Birkhoff, Abstract linear dependence and lattices, American Journal of Mathematics 57 (1935) 800–804](https://doi.org/10.2307/2371015)

### The augmentation axiom makes all bases of a matroid the same size

**Remember:** A finite matroid is a nonempty, subset-closed family of independent sets where any larger set lends an element to keep a smaller set independent, and bases are maximal.

*True by definition.* MSC 05B35 (Combinatorial aspects of matroids and geometric lattices). arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A matroid on a finite set is a nonempty family of subsets, called independent sets, that is closed under subsets and satisfies the augmentation axiom. The axiom says that if U and V are independent and \|U\| &gt; \|V\|, some x ∈ U ∖ V makes V ∪ {x} independent. A base is an independent set that is maximal under inclusion.

**Problem.** In a matroid, all bases have the same number of elements, and this number is the rank of the matroid.

**How the definition helps.** A smaller base could grow by an element of a larger base, which contradicts its maximality (our own proof). So all bases have the same size, called the rank.

**Paper or page:** [All Bases of Matroid have same Cardinality](https://proofwiki.org/wiki/All_Bases_of_Matroid_have_same_Cardinality), [Equivalence of Definitions of Matroid/Definition 1 implies Definition 4](https://proofwiki.org/wiki/Equivalence_of_Definitions_of_Matroid/Definition_1_implies_Definition_4). It says: “That is, all bases of M have the same cardinality, which is the rank of M.”

**Sources:**

- [ProofWiki, All Bases of Matroid have same Cardinality](https://proofwiki.org/wiki/All_Bases_of_Matroid_have_same_Cardinality)
- [ProofWiki, Equivalence of Definitions of Matroid/Definition 1 implies Definition 4](https://proofwiki.org/wiki/Equivalence_of_Definitions_of_Matroid/Definition_1_implies_Definition_4)

### Prüfer sequences count trees with prescribed degrees

**Remember:** For a tree on vertices 1 to n with n ≥ 2, its Prüfer sequence repeatedly records the smallest-labelled leaf's neighbour and deletes that leaf until two vertices remain.

*True by definition.* MSC 05C05 (Trees), 05C30. arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Prüfer sequence of a tree on vertices labelled 1 to n, with n ≥ 2, is built by repeating one step. The step records the neighbour of the smallest-labelled leaf and then deletes that leaf. The steps stop when two vertices remain.

**Problem.** Take n ≥ 2 labeled vertices with prescribed positive degrees d₁ through dₙ totaling 2n − 2. The number of trees with those degrees is (n − 2)! divided by the product of all (dᵢ − 1)!.

**How the definition helps.** Vertex i is recorded once for each edge it loses before its last, so it appears exactly dᵢ − 1 times in the sequence. Prüfer sequences correspond one-to-one to labelled trees on n vertices. So trees with degrees d₁ to dₙ match sequences of length n − 2 in which each i appears dᵢ − 1 times. Arranging these labels gives the multinomial coefficient (n − 2)! / ∏(dᵢ − 1)! (our own count).

**Wikipedia:** [Prüfer sequence](https://en.wikipedia.org/wiki/Pr%C3%BCfer_sequence). It says: “For each node set its degree to the number of times it appears in the sequence plus 1.”

**Sources:** none listed.

### A dual bond corresponds to one simple cycle

**Remember:** A bond is a minimal nonempty disconnecting edge set of a connected graph, and the plane dual puts a vertex in each face with an edge crossing each original edge.

*Makes the theorem clean to state or prove.* MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory), 05C40. arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A bond of a connected graph is a minimal cut: a nonempty set of edges whose deletion disconnects the graph, while no proper subset does. The plane dual of a plane graph has a vertex in each face and a dual edge across each edge.

**Problem.** In a finite connected plane graph, the dual edges of any simple cycle form a bond of the dual, and every bond of the dual arises this way. A loop or a pair of parallel edges counts as a cycle.

**How the definition helps.** By the Jordan curve theorem, a simple cycle splits the faces into an inside and an outside, and only its dual edges cross between them. Each side is connected in the dual, so these dual edges form a bond. Conversely, the original edges of a dual bond have even degree at every vertex, so they split into cycles (our own argument). One cycle already separates the dual, so minimality leaves only that cycle.

**Wikipedia:** [Dual graph](https://en.wikipedia.org/wiki/Dual_graph). It says: “every simple cycle of G corresponds to a minimal cutset in the dual of G, and vice versa.”

**Sources:** none listed.

### Euler's formula holds on every surface when each face is a disk

**Remember:** A cellular embedding draws a finite graph on a closed surface without crossings so that every complementary face is an open disk.

*Rules out counterexamples.* MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory), 57K20. arXiv math.CO, math.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A cellular embedding draws a finite graph on a closed surface without crossings so that every face, each region of the complement, is an open disk.

**Problem.** For a cellular embedding of a graph on a closed surface S, the number of vertices minus edges plus faces equals the Euler characteristic χ(S).

**How the definition helps.** Disk faces make the drawing a cell decomposition of S, so the alternating count is χ(S) (our own explanation). Without the condition the count fails: one nonseparating loop on a torus leaves an annulus. That gives 1 − 1 + 1 = 1, although the torus has Euler characteristic zero.

**Paper or page:** [Efficient polynomial-time approximation scheme for the genus of dense graphs](https://arxiv.org/abs/2011.08049). It says: “Let G be a graph which is 2-cell embedded in a surface S. If G has n vertices, e edges and f faces in S, then χ(S)=n−e+f.”

**Sources:**

- [Yifan Jing, Bojan Mohar, Efficient polynomial-time approximation scheme for the genus of dense graphs, arXiv:2011.08049 (2020)](https://arxiv.org/abs/2011.08049)

### Faces that are disks make embeddings the same as rotation systems

**Remember:** A cellular embedding makes every face an open disk, while a rotation system cyclically orders the edge ends at each vertex, counting a loop's two ends separately.

*Makes the theorem clean to state or prove.* MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory), 05C62. arXiv math.CO, math.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An embedding of a graph on a surface is cellular if every face is an open disk. A rotation system gives, at each vertex, a cyclic order of the edge ends at that vertex. The two ends of a loop count separately.

**Problem.** Cellular embeddings of a connected multigraph on closed oriented surfaces, up to orientation-preserving homeomorphism, correspond one-to-one to rotation systems. So a topological question becomes a question about permutations.

**How the definition helps.** Disk faces carry no topology of their own, so the surface is the graph with disks glued along the face boundaries that the rotation traces. Conversely, every rotation system traces closed face walks, and gluing disks to them gives a closed oriented surface. If a face could be an annulus or a punctured torus, one rotation system would fit many surfaces (our own remark).

**Wikipedia:** [Combinatorial map](https://en.wikipedia.org/wiki/Combinatorial_map), [Graph embedding](https://en.wikipedia.org/wiki/Graph_embedding). It says: “Every rotation scheme defines a unique 2-cell embedding of a connected multigraph on a closed oriented surface (up to orientation-preserving topological equivalence).”

**Sources:**

- [L. Heffter, Ueber das Problem der Nachbargebiete, Mathematische Annalen 38 (1891) 477–508](https://doi.org/10.1007/BF01203357)
- [J. R. Edmonds, A combinatorial representation for oriented polyhedral surfaces, Master's thesis, University of Maryland (1960)](https://hdl.handle.net/1903/24820)

### Forbidden minors reduce planarity to two graphs

**Remember:** A graph minor comes from deleting vertices or edges and contracting edges, where contraction merges an edge's ends and drops any loops or duplicate edges.

*Makes the theorem clean to state or prove.* MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory), 05C83. arXiv math.CO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A minor of a graph is what remains after deleting vertices or edges and contracting edges. Contracting an edge merges its two ends and drops loops and duplicate edges.

**Problem.** A finite simple graph is planar exactly when neither K₅ nor K₃,₃ is a minor. K₅ joins every pair of five vertices, and K₃,₃ joins each of three vertices to each of three others.

**How the definition helps.** Contraction shrinks any path to one edge, so a copy of K₅ or K₃,₃ with edges stretched into paths gives K₅ or K₃,₃ as a minor. Kuratowski's theorem finds such a stretched copy in every nonplanar graph. Conversely, both graphs are nonplanar, and taking minors preserves planarity (our own reduction).

**nLab:** [planar graph](https://ncatlab.org/nlab/show/planar+graph). It says: “Wagner's theorem that this is the case iff K₅, K₃,₃ are not graph minors of G”

**Sources:** none listed.

### Fáry's theorem holds for simple graphs, since parallel edges cannot be straight

**Remember:** A simple graph has no loops and at most one edge between any two vertices, while a planar graph draws in the plane without crossings.

*Rules out counterexamples.* MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory), 05C62. arXiv math.CO, cs.CG. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A simple graph has no loops and at most one edge between any two vertices, just as two points have one straight segment between them. A planar graph is one that can be drawn in the plane with no two edges crossing.

**Problem.** Every simple planar graph has a crossing-free drawing in which every edge is a straight line segment. So curved edges do not let more graphs be drawn.

**How the definition helps.** Simplicity removes the only graphs that plainly cannot be drawn straight (our own remark). Two parallel edges would be the same segment, and a loop cannot be a segment at all (our own remark). Every planar multigraph has a curved crossing-free drawing, so the theorem fails without the restriction.

**Wikipedia:** [Fáry's theorem](https://en.wikipedia.org/wiki/F%C3%A1ry%27s_theorem), [Planar graph](https://en.wikipedia.org/wiki/Planar_graph). It says: “Fáry's theorem states that any simple, planar graph can be drawn without crossings so that its edges are straight line segments.”

**Sources:**

- [S. K. Stein, Convex maps, Proceedings of the American Mathematical Society 2 (1951) 464–466](https://doi.org/10.1090/S0002-9939-1951-0041425-5)
- [W. T. Tutte, How to draw a graph, Proceedings of the London Mathematical Society 13 (1963) 743–767](https://doi.org/10.1112/plms/s3-13.1.743)

### One universal vertex turns outerplanarity into planarity

**Remember:** A graph is outerplanar if it has a crossing-free drawing with all vertices on the outer face, and its cone joins one new vertex to every old one.

*Makes the theorem clean to state or prove.* MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory), 05C83. arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A graph is outerplanar if it has a crossing-free drawing with every vertex on the outer face. Its cone adds one new vertex joined to every old vertex.

**Problem.** A finite simple graph is outerplanar exactly when its cone can be drawn without crossings.

**How the definition helps.** In an outerplanar drawing, put the new vertex in the outer face and draw its edges there. Conversely, delete the new vertex from a crossing-free drawing of the cone. The regions around it merge into one face that touches every old vertex, and this face can be made the outer face (our own explanation).

**Wikipedia:** [Outerplanar graph](https://en.wikipedia.org/wiki/Outerplanar_graph). It says: “the graph formed from G by adding a new vertex, with edges connecting it to all the other vertices, is a planar graph.”

**Sources:** none listed.

### Subdivisions let two forbidden graphs characterize planarity

**Remember:** A subdivision replaces each edge by a path through fresh private vertices, keeping stretched copies of K₅ and K₃,₃ nonplanar.

*Makes the theorem clean to state or prove.* MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory). arXiv math.CO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A subdivision replaces each edge of a graph by a path through new vertices, used by no other path. A subdivided K₅ (five vertices, all joined) or K₃,₃ (three joined to each of three) is a stretched copy that is still nonplanar.

**Problem.** A finite simple graph can be drawn without crossings exactly when it contains no subdivision of K₅ or K₃,₃ as a subgraph.

**How the definition helps.** Subdividing edges does not change planarity, so a stretched K₅ or K₃,₃ is still an obstruction, and Kuratowski's theorem finds one in every nonplanar graph. Plain subgraphs are not enough: subdividing every edge of K₃,₃ once gives a nonplanar graph with neither as a subgraph (our own example).

**nLab:** [planar graph](https://ncatlab.org/nlab/show/planar+graph). It says: “G is planar iff it does not contain a subgraph that is an edge subdivision of K₅ or K₃,₃”

**Sources:**

- [Casimir Kuratowski, Sur le problème des courbes gauches en Topologie (1930)](https://doi.org/10.4064/fm-15-1-271-283)

### The complement of a spanning tree gives a dual spanning tree

**Remember:** The plane dual puts a vertex in every face including the outer face and crosses each edge, while a spanning tree's dual complement keeps all dual vertices and duals of unused edges.

*True by definition.* MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory), 05C05. arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The plane dual has a vertex for every face, including the outer face, and an edge across each original edge. For a spanning tree T of a plane graph, the dual complement keeps every dual vertex and the duals of the edges not in T.

**Problem.** For a finite connected plane graph, the duals of the edges outside any spanning tree form a spanning tree of the dual.

**How the definition helps.** Cycles in one graph match minimal cuts in the other, so the tree properties of T pass to its dual complement (our own proof). A cycle in the dual complement would give a minimal cut missed by T, so T would be disconnected. A disconnected dual complement would miss a minimal dual cut, which is a cycle inside T.

**Wikipedia:** [Dual graph](https://en.wikipedia.org/wiki/Dual_graph). It says: “spanning trees are dual to the complements of spanning trees”

**Sources:** none listed.

### Landmark distances bound graph size

**Remember:** Landmarks resolve a finite connected graph when vertex distance lists to them are all distinct, with smallest size as metric dimension β and max distance as diameter D.

*True by definition.* MSC 05C12 (Distance in graphs). arXiv cs.DM. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A set of landmark vertices resolves a finite connected graph if no two vertices have the same list of distances to the landmarks. The metric dimension β is the size of a smallest resolving set. The diameter D is the largest distance between two vertices.

**Problem.** Let β be the metric dimension and D the diameter of a finite connected graph. If β ≥ 1, the graph has at most Dᵝ + β vertices.

**How the definition helps.** Each vertex outside a smallest resolving set has its own list of β distances, each an integer from 1 to D. So these vertices map one-to-one into the Dᵝ such lists (our own explanation). Adding the β landmarks gives at most Dᵝ + β vertices.

**Wikipedia:** [Metric dimension (graph theory)](https://en.wikipedia.org/wiki/Metric_dimension_%28graph_theory%29). It says: “each vertex that is not in the resolving set is uniquely determined by a distance vector”

**Sources:**

- [Samir Khuller, Balaji Raghavachari, and Azriel Rosenfeld, Landmarks in Graphs (1996)](https://doi.org/10.1016/0166-218X(95)00106-2)

### Brooks' theorem needs connected graphs to name its exceptions

**Remember:** A graph is connected if a path joins every pair of vertices, simple if it lacks loops and repeated edges, and has maximum degree Δ equal to the most neighbours at any vertex.

*Rules out counterexamples.* MSC 05C15 (Coloring of graphs and hypergraphs). arXiv math.CO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A graph is connected if a path joins every pair of vertices, so it is a single component. It is simple if it has no loops or repeated edges. Its maximum degree Δ is the largest number of neighbours of a vertex.

**Problem.** Brooks' theorem says that a connected simple graph needs Δ + 1 colours only when it is an odd cycle or a complete graph.

**How the definition helps.** Connectedness makes the exceptional component the whole graph, so the exceptions can be named. In our own example, K₄ plus an isolated vertex needs Δ + 1 colours but is neither complete nor an odd cycle. Brooks' theorem proves the bound for the other connected simple graphs.

**Paper or page:** [On Lattice Diameter Segments and A Discrete Borsuk Partition Problem](https://arxiv.org/abs/2508.20009). It says: “If G is a connected simple graph, then χ(G) ≤ Δ(G)+1, with equality if and only if G is an odd cycle or a complete graph.”

**Sources:**

- [Anouk E. Brose, Jesús A. De Loera, Gyivan Lopez-Campos, Antonio J. Torres, On Lattice Diameter Segments and A Discrete Borsuk Partition Problem, arXiv:2508.20009 (2025)](https://arxiv.org/abs/2508.20009)

### Four face colors give three edge colors by subtraction

**Remember:** Represent the four face colours as bit pairs added coordinatewise mod 2, and label each edge by summing the colours of its two faces.

*True by definition.* MSC 05C15 (Coloring of graphs and hypergraphs), 05C10. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Take the four face colours to be the pairs of bits, added coordinatewise modulo two. The label of an edge is the sum of the colours of the two faces at that edge.

**Problem.** Take a finite connected graph drawn without crossings, with three edges at each vertex and no edge whose removal disconnects it. Its faces admit a proper four-coloring exactly when its edges admit three colors with different colors at each vertex.

**How the definition helps.** At each vertex the three faces have distinct colours, so the three edge labels are distinct and nonzero, giving three edge colours. Conversely, use the three nonzero pairs as edge labels (our own proof). They sum to zero at each vertex, so the labels crossed along any closed curve sum to zero (our own). So adding labels along a path from a fixed face gives a well-defined face colour that changes across each edge.

**Wikipedia:** [Graph coloring](https://en.wikipedia.org/wiki/Graph_coloring). It says: “every planar cubic bridgeless graph admits a Tait coloring.”

**Sources:** none listed.

### In the four colour theorem, touching at a corner is not adjacency

**Remember:** Regions of a finite plane drawing are connected parts of its complement, and two distinct regions are adjacent only if an edge borders both, not a single point.

*Rules out counterexamples.* MSC 05C15 (Coloring of graphs and hypergraphs), 05C10. arXiv math.CO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** In a finite plane drawing, the regions are the connected parts of the complement. Two distinct regions are adjacent if some edge of the drawing borders both, and meeting at a single point does not count.

**Problem.** The four colour theorem: you can colour the regions of every planar map with four colours so that adjacent regions get different colours.

**How the definition helps.** Edge adjacency turns region colouring into vertex colouring of the plane dual with loops removed, a planar graph (our own reduction). The four colour theorem for planar graphs then applies. If corner contact counted, five pie slices meeting at the centre would need five colours.

**Wikipedia:** [Four color theorem](https://en.wikipedia.org/wiki/Four_color_theorem). It says: “Otherwise, a map in a shape of a pie chart would make an arbitrarily large number of regions 'adjacent' to each other at a common corner, and require an arbitrarily large number of colors as a result.”

**Sources:**

- [Kenneth Appel and Wolfgang Haken, Every planar map is four colorable. Part I: Discharging, Illinois Journal of Mathematics 21 (1977) 429–490](https://doi.org/10.1215/ijm/1256049011)
- [Hud Hudson, Four colors do not suffice, The American Mathematical Monthly 110 (2003) 417–423](https://doi.org/10.1080/00029890.2003.11919979)

### Regular completion turns bipartite edge coloring into perfect matchings

**Remember:** A regular completion of a bipartite graph of max degree Δ adds vertices and possibly parallel edges until all degrees reach Δ, while a perfect matching takes one edge per vertex.

*True by definition.* MSC 05C15 (Coloring of graphs and hypergraphs), 05C70. arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A regular completion of a bipartite graph with maximum degree Δ adds vertices and edges until every vertex has degree Δ. Parallel edges are allowed. A perfect matching is a set of edges that takes exactly one edge at every vertex.

**Problem.** If a finite bipartite graph has maximum degree Δ, its edges can be colored with Δ colors so that incident edges have different colors. Fewer colors cannot suffice.

**How the definition helps.** Removing a perfect matching from a regular bipartite graph leaves a regular one, so Hall's theorem supplies Δ perfect matchings of the completion one after another (our own construction). These are Δ colour classes, and discarding the added edges leaves a proper Δ-colouring of the original graph. A vertex of degree Δ needs all Δ colours.

**Wikipedia:** [Graph coloring](https://en.wikipedia.org/wiki/Graph_coloring). It says: “equivalent to the problem of partitioning the edge set into k matchings.”

**Paper or page:** [Total coloring graphs with large minimum degree](https://arxiv.org/abs/2507.05548). It says: “Every bipartite multigraph G satisfies χ′(G) = Δ(G).”

**Sources:** none listed.

### Vertex orders make the greedy colouring bound immediate

**Remember:** A graph's colouring number κ is the smallest integer admitting a vertex order where every vertex has fewer than κ earlier neighbours.

*True by definition.* MSC 05C15 (Coloring of graphs and hypergraphs). arXiv math.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The colouring number κ of a graph is the least integer such that some vertex order gives each vertex fewer than κ earlier neighbours.

**Problem.** A finite nonempty simple graph has a proper colouring with at most its colouring number of colours.

**How the definition helps.** Colour greedily in that order: each vertex has fewer than κ earlier neighbours, so one of κ colours is still free (our own proof). Using it keeps the colouring proper at every step.

**Wikipedia:** [Degeneracy (graph theory)](https://en.wikipedia.org/wiki/Degeneracy_%28graph_theory%29). It says: “By using a greedy coloring algorithm on an ordering with optimal coloring number, one can graph color a k-degenerate graph using at most k+1 colors.”

**Sources:**

- [P. Erdős and A. Hajnal, On chromatic number of graphs and set-systems, Acta Math. Acad. Sci. Hungar. 17 (1966) 61–99](https://doi.org/10.1007/BF02020444)
- [G. Szekeres and H. S. Wilf, An inequality for the chromatic number of a graph, Journal of Combinatorial Theory 4 (1968) 1–3](https://doi.org/10.1016/S0021-9800(68)80081-X)

### Vizing's Δ + 1 bound needs simple graphs

**Remember:** A simple graph has no loops and multiplicity μ ≤ 1, while a proper edge colouring colours edges sharing a vertex differently and Δ is the largest degree.

*Rules out counterexamples.* MSC 05C15 (Coloring of graphs and hypergraphs). arXiv math.CO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A simple graph has no loops and at most one edge between two vertices, so its largest edge multiplicity μ is at most 1. A proper edge colouring gives different colours to edges that share a vertex, and Δ is the largest degree.

**Problem.** Every simple graph has a proper edge colouring with Δ + 1 colours. More generally, a loopless multigraph with largest edge multiplicity μ needs at most Δ + μ colours.

**How the definition helps.** Simplicity stops many edges from crowding between few vertices, which is what forces extra colours. In Shannon's triangle, our own example, each edge of a triangle is doubled, so Δ = 4 but all six edges meet and six colours are needed. For simple graphs, the proof swaps colours along alternating paths.

**Wikipedia:** [Vizing's theorem](https://en.wikipedia.org/wiki/Vizing%27s_theorem). It says: “Vizing's theorem states that every simple undirected graph may be edge colored using a number of colors that is at most one larger than the maximum degree Δ of the graph.”

**Sources:**

- [C. E. Shannon, A theorem on coloring the lines of a network, Journal of Mathematics and Physics 28 (1949) 148–152](https://doi.org/10.1002/sapm1949281148)
- [C. Berge and J. C. Fournier, A short proof for a generalization of Vizing's theorem, Journal of Graph Theory 15 (1991) 333–336](https://doi.org/10.1002/jgt.3190150309)

### An elimination order gives an optimal colouring of chordal graphs

**Remember:** A graph is chordal when its vertices admit a perfect elimination order where each vertex's later neighbours are pairwise adjacent.

*True by definition.* MSC 05C17 (Perfect graphs), 05C15. arXiv math.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A graph is chordal if its vertices can be listed so that each vertex's later neighbours are pairwise adjacent, called a perfect elimination order. So each vertex forms a clique with its later neighbours.

**Problem.** The fewest colours needed for a proper colouring of a chordal graph is the size ω of its largest clique. A proper colouring gives adjacent vertices different colours.

**How the definition helps.** Colour greedily in reverse order: a vertex's coloured neighbours form a clique with it, so at most ω − 1 colours are blocked (our own proof). A clique of size ω needs ω colours. The perfect elimination ordering theorem matches this with the usual definition, a chord in every cycle of length at least four.

**Wikipedia:** [Chordal graph](https://en.wikipedia.org/wiki/Chordal_graph). It says: “an optimal coloring may be obtained by applying a greedy coloring algorithm to the vertices in the reverse of a perfect elimination ordering.”

**Sources:**

- [D. R. Fulkerson and O. A. Gross, Incidence matrices and interval graphs, Pacific Journal of Mathematics 15 (1965) 835–855](https://doi.org/10.2140/pjm.1965.15.835)
- [D. J. Rose, Triangulated graphs and the elimination process, Journal of Mathematical Analysis and Applications 32 (1970) 597–609](https://doi.org/10.1016/0022-247X(70)90282-9)

### Perfect graphs restate Kőnig's theorem as perfection of bipartite complements

**Remember:** A graph is perfect when, in every induced subgraph, the fewest colours needed equals the largest pairwise-adjacent clique's size.

*Makes the theorem clean to state or prove.* MSC 05C17 (Perfect graphs), 05C70. arXiv math.CO. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A graph is perfect when, in it and in every induced subgraph, the fewest colours needed equals the size of the largest clique. A clique is a set of pairwise adjacent vertices.

**Problem.** The complement of a bipartite graph is perfect. This is a restatement of Kőnig's theorem that in a bipartite graph the largest matching has the size of the smallest vertex cover.

**How the definition helps.** In the complement, cliques are the sets with no bipartite edge inside, and colour classes are single vertices or bipartite edges. So on n vertices the largest clique has n minus the smallest vertex cover, and the fewest colours is n minus the largest matching (our own count). Kőnig's theorem says the cover and matching sizes are equal. Every induced subgraph is again the complement of a bipartite graph, so the same holds there.

**Wikipedia:** [Bipartite graph](https://en.wikipedia.org/wiki/Bipartite_graph), [Perfect graph](https://en.wikipedia.org/wiki/Perfect_graph). It says: “Perfection of bipartite graphs is easy to see (their chromatic number is two and their maximum clique size is also two) but perfection of the complements of bipartite graphs is less trivial, and is another restatement of Kőnig's theorem.”

**Sources:**

- [L. Lovász, Normal hypergraphs and the perfect graph conjecture, Discrete Mathematics 2 (1972) 253–267](https://doi.org/10.1016/0012-365X(72)90006-4)

### Conservative weights bound closed walks

**Remember:** A conservative edge weighting of a simple undirected graph gives every simple cycle nonnegative total weight, even if single edges are negative.

*Rules out counterexamples.* MSC 05C22 (Signed and weighted graphs), 05C38. arXiv cs.DM, cs.DS. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** An edge weighting of a simple undirected graph is conservative if every simple cycle has total weight at least zero. Single edges may still be negative.

**Problem.** Every closed walk that uses each negative edge at most once has nonnegative weight under a conservative weighting.

**How the definition helps.** Split the closed walk at repeated vertices into simple cycles and back-and-forth steps along one edge (our own proof). Each simple cycle weighs at least zero, and a back-and-forth step uses its edge twice, so that edge is not negative. Adding the pieces gives total weight at least zero.

**Paper or page:** [Shortest Odd Paths in Undirected Graphs with Conservative Weight Functions](https://arxiv.org/abs/2308.12653v1). It says: “If W is a closed walk that does not contain any edge of E⁻ more than once, then w(W) ≥ w(E(W)) ≥ 0.”

**Sources:**

- [Shortest Odd Paths in Undirected Graphs with Conservative Weight Functions](https://arxiv.org/abs/2308.12653v1)

### Switching turns Harary's balance theorem into one change of signs

**Remember:** A signed graph labels edges ±1 and is balanced if every cycle has product +1, while switching chooses vertex signs s(v) and multiplies each edge uv by s(u)s(v).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 05C22 (Signed and weighted graphs). arXiv math.CO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A signed graph gives each edge a sign +1 or −1 and is balanced if every cycle has sign product +1. Switching picks a sign s(v) at each vertex and multiplies the sign of each edge uv by s(u)s(v).

**Problem.** Harary's balance theorem: a signed graph is balanced exactly when some switching makes every edge positive. Equivalently, the vertices split into two parts, with negative edges exactly between the parts.

**How the definition helps.** Switching keeps balance, since each vertex sign enters a cycle product twice, and an all-positive graph is balanced. Conversely, in our own proof, switch so that a spanning forest is all positive, and balance forces every other edge positive on its fundamental cycle. The two classes of switching signs put exactly the original negative edges between them.

**Paper or page:** [Circular Game Coloring of Signed Graphs](https://arxiv.org/abs/2505.21586). It says: “There exists a switching function ζ : V → {+1,−1} such that the switched signature σᶻ satisfies σᶻ(e) = +1 for all e∈E”

**Sources:**

- [Pie Desire Ebode Atanhgana, Circular Game Coloring of Signed Graphs, arXiv:2505.21586 (2025)](https://arxiv.org/abs/2505.21586)

### An elimination order factors the chordal chromatic polynomial

**Remember:** A finite simple graph is chordal if ordered vertices give each vᵢ a clique of Nᵢ later neighbours, and its chromatic polynomial P(x) counts proper colourings with x colours.

*True by definition.* MSC 05C31 (Graph polynomials), 05C17. arXiv math.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A finite simple graph is chordal if its vertices have an order v₁, …, vₙ in which the later neighbours of each vertex form a clique. Let Nᵢ be the number of later neighbours of vᵢ. The chromatic polynomial P(x) counts the proper colourings with x available colours.

**Problem.** For a chordal graph with such a vertex order, P(x) = (x − N₁)(x − N₂)⋯(x − Nₙ).

**How the definition helps.** Colour in reverse order, so the Nᵢ later neighbours of vᵢ are already coloured when vᵢ is reached. They form a clique, so they block exactly Nᵢ of the x colours (our own proof). Multiplying the choices gives the product for every x at least n, and hence as polynomials.

**Wikipedia:** [Chordal graph](https://en.wikipedia.org/wiki/Chordal_graph). It says: “The chromatic polynomial equals (x−N₁)(x−N₂)⋯(x−Nₙ).”

**Sources:**

- [D. J. Rose, Triangulated graphs and the elimination process, Journal of Mathematical Analysis and Applications 32 (1970) 597–609](https://doi.org/10.1016/0022-247X(70)90282-9)

### Partitions into independent sets make the coloring count polynomial

**Remember:** For a finite graph, aₖ counts vertex partitions into k nonempty sets with no adjacent pair, which are proper colourings with colour names forgotten.

*True by definition.* MSC 05C31 (Graph polynomials), 05C15. arXiv math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a finite graph, aₖ counts partitions of the vertices into k nonempty sets, none containing two adjacent vertices. These are the proper colourings with the colour names forgotten.

**Problem.** For every integer q ≥ 0, the number of proper colourings with q available colours is the sum over k of aₖ · q(q − 1)⋯(q − k + 1). So this number is a polynomial in q.

**How the definition helps.** Each partition into k classes gets k distinct colour names in q(q − 1)⋯(q − k + 1) ways, and each colouring comes from exactly one partition (our own). Summing over k gives the polynomial, with the empty product equal to one when k = 0.

**Wikipedia:** [Chromatic polynomial](https://en.wikipedia.org/wiki/Chromatic_polynomial). It says: “counts the number of partitions of the vertex set into k (non-empty) independent sets.”

**Sources:** none listed.

### Tutte subset sums count forests and spanning edge sets

**Remember:** The Tutte polynomial T(x, y) sums (x − 1)ᵃ(y − 1)ᵇ over all A ⊆ E, with a = k(A) − k(E), b = \|A\| − \|V\| + k(A), and k(A) counting components of (V, A).

*True by definition.* MSC 05C31 (Graph polynomials), 05C05. arXiv math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a finite graph G = (V, E), the Tutte polynomial T(x, y) sums (x − 1)ᵃ(y − 1)ᵇ over all edge sets A ⊆ E. Here a = k(A) − k(E) and b = \|A\| − \|V\| + k(A). The number k(A) counts the components of the graph (V, A), isolated vertices included.

**Problem.** T(1,1) counts spanning forests, the edge sets with no cycle that connect each component of G. T(2,1) counts all edge sets with no cycle, and T(1,2) counts edge sets with the same components as G.

**How the definition helps.** The exponent a is zero exactly when A connects each component of G, and b is zero exactly when A has no cycle. Setting a variable to 1 keeps only the terms whose exponent is zero (our own). Setting it to 2 gives every term weight 1 in that variable (our own). So T(1,1) counts edge sets with a = b = 0, T(2,1) those with b = 0, and T(1,2) those with a = 0 (our own).

**Wikipedia:** [Tutte polynomial](https://en.wikipedia.org/wiki/Tutte_polynomial). It says: “T<sub>G</sub>(1,1) counts the number of spanning forests (edge subsets without cycles and the same number of connected components as G).”

**Sources:**

- [W. T. Tutte, A contribution to the theory of chromatic polynomials, Canadian Journal of Mathematics 6 (1954) 80–91](https://doi.org/10.4153/CJM-1954-010-9)

### Tutte subset sums multiply over disjoint unions

**Remember:** The Tutte polynomial sums (x − 1)ᵃ(y − 1)ᵇ over A ⊆ E with a = r(E) − r(A) and b = \|A\| − r(A), where rank r(A) is vertices minus components on all vertices with edges A.

*True by definition. Confidence: medium.* MSC 05C31 (Graph polynomials). arXiv math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Tutte polynomial of a finite graph with edge set E sums (x − 1)ᵃ(y − 1)ᵇ over edge sets A ⊆ E. Here a = r(E) − r(A) and b = \|A\| − r(A). The rank r(A) is the number of vertices minus the number of components of the graph with all vertices and edge set A.

**Problem.** The Tutte polynomial of a disjoint union of graphs is the product of their Tutte polynomials.

**How the definition helps.** The rank r(A) and the size \|A\| both add over disjoint pieces, so both exponents add. An edge set of a disjoint union is one edge set from each graph, so each term is a product of two terms (our own proof). Summing over both choices multiplies the two polynomials.

**Wikipedia:** [Tutte polynomial](https://en.wikipedia.org/wiki/Tutte_polynomial). It says: “The Tutte polynomial factors into connected components. If G is the union of disjoint graphs H and H′ then T<sub>G</sub> = T<sub>H</sub> · T<sub>H′</sub>”

**Sources:**

- [W. T. Tutte, A contribution to the theory of chromatic polynomials, Canadian Journal of Mathematics 6 (1954) 80–91](https://doi.org/10.4153/CJM-1954-010-9)

### Vertex weights reduce Turán’s edge bound to a weighted maximum

**Remember:** A graph weighting gives vertices nonnegative weights summing to one, and its edge sum totals the product of endpoint weights across all edges.

*True by definition.* MSC 05C35 (Extremal problems in graph theory). arXiv math.CO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A weighting of a graph gives its vertices nonnegative weights that sum to one. The edge sum of a weighting adds the product of the two endpoint weights over all edges.

**Problem.** A simple graph on n vertices with no clique of r + 1 pairwise joined vertices has at most (1 − 1/r)n²/2 edges, for r ≥ 2.

**How the definition helps.** For two nonadjacent vertices, moving all weight from one onto the one with more neighbour weight never lowers the edge sum (our own proof). So some best weighting lives on a clique, which has at most r vertices, and there the edge sum is (1 − ∑ wᵢ²)/2 ≤ (1 − 1/r)/2 (our own). Uniform weights give an edge sum equal to the edge count divided by n², so the graph has at most (1 − 1/r)n²/2 edges (our own).

**Paper or page:** [An edge-spectral Erdős-Stone-Simonovits theorem and its stability](https://arxiv.org/abs/2508.15271v1). It says: “\\sum <sub>ij \\in E(G)</sub> x<sub>ix</sub><sub>j</sub> \\le \\frac{1}{2}\\left( 1- \\frac{1}{r} \\right).”

**Sources:**

- [T. Motzkin and E. Straus, Maxima for graphs and a new proof of a theorem of Turán (1965)](https://doi.org/10.4153/CJM-1965-053-6)

### An edge boundary map gives the cycle space dimension

**Remember:** Over the two-element field with symmetric difference, the boundary map takes an edge set to its odd-degree vertices, and its kernel of all-even-degree sets is the cycle space.

*True by definition.* MSC 05C38 (Paths and cycles), 05C50. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Regard the edge sets of a finite simple graph as vectors over the two-element field, with symmetric difference as addition. The boundary map sends an edge set to its set of odd-degree vertices. The cycle space is the kernel of the boundary map, the edge sets with even degree at every vertex.

**Problem.** A graph with m edges, n vertices and c connected components has a cycle space of dimension m − n + c.

**How the definition helps.** By rank–nullity, the dimension is m minus the rank of the boundary map (our own proof). Every boundary has an even number of vertices in each component, because the degrees in a component sum to an even number. Paths joining paired vertices give every such vertex set as a boundary. These are c independent conditions, so the rank is n − c.

**Wikipedia:** [Cycle space](https://en.wikipedia.org/wiki/Cycle_space). It says: “consists of the elements of the edge space that map to the zero element of the vertex space; these are exactly the Eulerian subgraphs.”

**Sources:**

- [O. Veblen, An application of modular equations in analysis situs, Annals of Mathematics 14 (1912) 86–94](https://doi.org/10.2307/1967604)

### Cycle addition samples uniform even subgraphs

**Remember:** An even subgraph is an edge set with even degree at every vertex, and under symmetric difference these sets form the cycle space over the two-element field.

*True by definition.* MSC 05C38 (Paths and cycles), 60K35. arXiv math.PR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** An even subgraph of a finite graph is an edge set with even degree at every vertex. With symmetric difference as addition, the even subgraphs form a vector space over the two-element field, called the cycle space (our own).

**Problem.** Take any finite list of cycles that spans the cycle space, and keep each listed cycle independently with probability one half. The sum of the kept cycles is uniformly distributed over all even subgraphs.

**How the definition helps.** The map from coin flips to sums of cycles is linear and onto, because the cycles span (our own). Every even subgraph has the same number of preimages, a translate of the kernel (our own). So fair independent flips give the uniform distribution (our own).

**Paper or page:** [Uniform even subgraphs and graphical representations of Ising as factors of i.i.d](https://arxiv.org/abs/2112.03228v1). It says: “then L ≔ ∑ εᵢ Cᵢ is a uniform even subgraph of G.”

**Sources:**

- [\[, ', O, m, e, r,  , A, n, g, e, l, ', ,,  , ', G, o, u, r, a, b,  , R, a, y, ', ,,  , ', Y, i, n, o, n,  , S, p, i, n, k, a, ', \], Uniform even subgraphs and graphical representations of Ising as factors of i.i.d](https://arxiv.org/abs/2112.03228v1)

### An edge equivalence relation makes blocks partition the edges

**Remember:** In a finite simple undirected graph, edges are related when equal or sharing a simple cycle, and a block is all edges related to one edge.

*True by definition.* MSC 05C40 (Connectivity), 05C38. arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In a finite simple undirected graph, two edges are related if they are equal or lie on a common simple cycle. A block is the set of all edges related to one given edge.

**Problem.** Every edge lies in exactly one block. Distinct blocks can still share a vertex.

**How the definition helps.** The relation is reflexive and symmetric, so the blocks partition the edges once the relation is transitive. Two cycles sharing an edge have a 2-connected union, in which any two edges lie on a common cycle. In our own example, two cycles meeting at one vertex give distinct blocks sharing that vertex.

**Wikipedia:** [Biconnected component](https://en.wikipedia.org/wiki/Biconnected_component). It says: “Less obviously, this is a transitive relation: if there exists a simple cycle containing edges e and f, and another simple cycle containing edges f and g, then one can combine these two cycles”

**Sources:** none listed.

### Blocks and cut vertices give a tree of attachments

**Remember:** Removing a cut vertex disconnects the graph, a block is a maximal connected subgraph with no cut vertex of its own, and the block-cut graph joins blocks to their cut vertices.

*Makes the theorem clean to state or prove.* MSC 05C40 (Connectivity). arXiv math.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A cut vertex is a vertex whose removal disconnects the graph. A block is a maximal connected subgraph that has no cut vertex of its own. The block-cut graph has a vertex for each block and for each cut vertex, and joins each block to the cut vertices in it.

**Problem.** The block-cut graph of a finite connected graph is a tree.

**How the definition helps.** Paths in the graph give paths between blocks, so the block-cut graph is connected (our own argument). A cycle in it would give a ring of blocks whose union stays connected after deleting any one vertex. Then these blocks would lie in one block, which contradicts maximality.

**Wikipedia:** [Biconnected component](https://en.wikipedia.org/wiki/Biconnected_component). It says: “There is an edge in the block-cut tree for each pair of a block and an articulation point that belongs to that block.”

**Sources:** none listed.

### Leaving K₀ out of connected graphs makes the exponential formula work

**Remember:** A graph is connected if it has at least one vertex and a path between any two vertices, which excludes the empty graph K₀.

*Rules out counterexamples.* MSC 05C40 (Connectivity), 05C30, 05A15. arXiv math.CO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A graph is connected if it has at least one vertex and any two vertices are joined by a path. So the empty graph K₀, with no vertices, is not connected.

**Problem.** Let G(x) be the sum of gₙxⁿ/n!, where gₙ counts the labelled graphs on n vertices, and let C(x) be the same series for connected graphs. Then G(x) = exp(C(x)).

**How the definition helps.** Every graph splits in exactly one way into a set of nonempty connected components, and exp(C(x)) counts such sets. Because K₀ is not connected, C(x) has no constant term, so exp(C(x)) is defined. If K₀ were connected, any number of empty components could be added, and the splitting would not be unique (our own remark). The empty graph appears once, as the set of zero components.

**Wikipedia:** [Exponential formula](https://en.wikipedia.org/wiki/Exponential_formula), [Null graph](https://en.wikipedia.org/wiki/Null_graph). It says: “or the definition of connected graphs has to be modified not to include K₀”

**Sources:**

- [R. P. Stanley, Enumerative Combinatorics, Volume 2, Cambridge University Press (1999)](https://doi.org/10.1017/CBO9780511609589)

### Open ears build exactly the two-connected graphs

**Remember:** An open ear decomposition builds from a cycle by adding paths called ears between two distinct existing vertices, with only new vertices inside, until every edge is used.

*Makes the theorem clean to state or prove.* MSC 05C40 (Connectivity). arXiv math.CO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** An open ear decomposition builds a graph from a cycle by adding paths, called ears, until every edge is used. Each ear hangs from two distinct vertices already present and has only new vertices inside.

**Problem.** A finite simple graph with at least three vertices is 2-connected exactly when it has an open ear decomposition. Here 2-connected means connected, and still connected after deleting any one vertex.

**How the definition helps.** An ear hung from two distinct vertices stays connected to the rest after any one vertex is deleted, so each step keeps the graph 2-connected. For the converse, start from a cycle in the graph (our own). Any part not yet covered attaches at two different vertices, because a single attachment would be a cut vertex (our own). A path through that part is the next ear, and a leftover edge is itself an ear.

**Wikipedia:** [Ear decomposition](https://en.wikipedia.org/wiki/Ear_decomposition). It says: “is 2-vertex-connected if and only if it has an open ear decomposition.”

**Sources:** none listed.

### Requiring more than three vertices keeps the triangle out of Steinitz's theorem

**Remember:** A graph is 3-connected when it has more than three vertices and remains connected after removing any two vertices.

*Rules out counterexamples.* MSC 05C40 (Connectivity), 05C10, 52B10. arXiv math.CO, math.MG. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A graph is 3-connected if it has more than three vertices and stays connected after any two vertices are removed.

**Problem.** A finite simple graph is the graph of a three-dimensional convex polytope exactly when it is planar and 3-connected.

**How the definition helps.** The four-vertex minimum removes small graphs such as the triangle, which pass the deletion test yet are no polytope's graph (our own example). Steinitz's theorem then does the work in both directions for finite simple graphs.

**Wikipedia:** [Steinitz's theorem](https://en.wikipedia.org/wiki/Steinitz%27s_theorem). It says: “A graph is 3-connected if it has more than three vertices and, after the removal of any two of its vertices, any other pair of vertices remain connected by a path.”

**Sources:**

- [B. Grünbaum, Convex Polytopes, Graduate Texts in Mathematics 221, Springer (2003)](https://doi.org/10.1007/978-1-4613-0019-9)
- [E. Steinitz, Polyeder und Raumeinteilungen, Encyclopädie der mathematischen Wissenschaften, Band 3 (Geometrie), Teil IIIAB12 (1922) 1–139](https://gdz.sub.uni-goettingen.de/dms/load/img/?PPN=PPN360609767&DMDID=dmdlog203)

### Splitting vertices turns Menger’s vertex theorem into a flow theorem

**Remember:** An n-vertex digraph's split network splits each vertex except s and t into a capacity-1 entrance-to-exit gate and turns edges into capacity-n exit-to-entrance arcs.

*True by definition.* MSC 05C40 (Connectivity), 05C21. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The split network of a directed graph with n vertices splits each vertex other than s and t into an entrance and an exit. A gate, an arc of capacity one, runs from the entrance to the exit. Each edge from u to v becomes an arc of capacity n from the exit of u to the entrance of v (s and t serve as both).

**Problem.** Take distinct vertices s and t in a finite directed graph with no edge from s to t. The minimum number of internal vertices blocking all directed s-to-t paths equals the maximum number of such paths sharing only their ends.

**How the definition helps.** A gate of capacity one lets only one path through each vertex, so an integral flow is a family of internally disjoint paths (our own reduction). Cutting every gate costs less than n, so a minimum cut uses only gates and these form a blocking vertex set (our own argument). Integral max-flow min-cut then equates the two counts (our own account).

**Wikipedia:** [Menger's theorem](https://en.wikipedia.org/wiki/Menger%27s_theorem). It says: “equal to the maximum number of pairwise internally disjoint paths from x to y.”

**Sources:** none listed.

### The two Menger theorems put vertex connectivity below edge connectivity

**Remember:** Vertex connectivity is the minimum over distinct vertex pairs of the most paths sharing only their ends, while edge connectivity uses paths sharing no edge.

*True by definition.* MSC 05C40 (Connectivity). arXiv math.CO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Vertex connectivity is the minimum, over pairs of distinct vertices, of the largest number of paths joining the pair that share only their ends. Edge connectivity is the same with paths that share no edge.

**Problem.** For a finite connected simple graph with at least two vertices, vertex connectivity is at most edge connectivity. Edge connectivity is at most the smallest vertex degree.

**How the definition helps.** Paths that share only their ends share no edge either, so for each pair the first count is at most the second (our own comparison). Edge-disjoint paths leave a vertex by different edges, so there are at most as many as its degree (our own argument). The global forms of Menger's theorem match these counts with the usual deletion definitions (our own account).

**Wikipedia:** [Connectivity (graph theory)](https://en.wikipedia.org/wiki/Connectivity_%28graph_theory%29). It says: “The edge-connectivity for a graph with at least 2 vertices is less than or equal to the minimum degree of the graph”

**Sources:** none listed.

### Two internally disjoint paths put a pair on a cycle

**Remember:** A graph is 2-connected when it has at least three vertices and every pair of vertices is joined by two paths sharing only their endpoints.

*True by definition.* MSC 05C40 (Connectivity). arXiv math.CO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A graph is 2-connected if it has at least three vertices and every pair of vertices is joined by two paths that share only their endpoints.

**Problem.** A finite connected simple graph with at least three vertices is 2-connected exactly when every pair lies on a common cycle.

**How the definition helps.** Two such paths together form a cycle through the pair, and any cycle through the pair splits into two such paths (our own explanation). Menger's theorem shows that this path form agrees with the usual form, where deleting any one vertex leaves the graph connected (our own account).

**Wikipedia:** [Connectivity (graph theory)](https://en.wikipedia.org/wiki/Connectivity_%28graph_theory%29). It says: “for every set of k vertices in the graph there is a cycle that passes through all the vertices in the set.”

**Sources:** none listed.

### Unit capacities turn edge Menger into max-flow min-cut

**Remember:** The unit-capacity network of an undirected graph replaces each edge with two opposite arcs of capacity one.

*True by definition.* MSC 05C40 (Connectivity), 05C21. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The unit-capacity network of an undirected graph replaces each edge by two opposite arcs, each of capacity one.

**Problem.** Between any two distinct vertices in a finite undirected graph, the largest number of edge-disjoint paths equals the fewest edge deletions that separate them.

**How the definition helps.** With unit capacities, an integral flow is a set of edge-disjoint paths and the capacity of a cut counts its edges (our own explanation). The integral max-flow min-cut theorem equates the largest flow with the smallest cut. Cancelling flow that runs both ways along an edge leaves at most one unit on each edge, so the paths are edge-disjoint in the undirected graph.

**Wikipedia:** [Max-flow min-cut theorem](https://en.wikipedia.org/wiki/Max-flow_min-cut_theorem). It says: “the maximum number of edge-disjoint s-t paths in an undirected graph is equal to the minimum number of edges in an s-t cut-set.”

**Sources:** none listed.

### Hamiltonian closure makes the degree criteria immediate

**Remember:** The Hamiltonian closure of an n-vertex simple graph repeatedly joins nonadjacent vertices with current degree sum at least n until none remain.

*True by definition.* MSC 05C45 (Eulerian and Hamiltonian graphs). arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Hamiltonian closure of a simple graph on n vertices is built by repeatedly joining two nonadjacent vertices whose current degrees sum to at least n. The joining stops when no such pair remains.

**Problem.** A finite simple graph on n ≥ 3 vertices has a Hamiltonian cycle, a cycle through every vertex, if every nonadjacent pair has degree sum at least n. In particular, minimum degree at least n⁄2 suffices.

**How the definition helps.** If every nonadjacent pair already has degree sum at least n, the closure is the complete graph, which has a Hamiltonian cycle for n ≥ 3 (our own deduction). The Bondy–Chvátal theorem says a graph is Hamiltonian exactly when its closure is. Minimum degree at least n⁄2 makes every degree sum at least n.

**Wikipedia:** [Hamiltonian path](https://en.wikipedia.org/wiki/Hamiltonian_path). It says: “A graph is Hamiltonian if and only if its closure is Hamiltonian.”

**Paper or page:** [Ore's Theorem](https://proofwiki.org/wiki/Ore's_Theorem), [Dirac's Theorem](https://proofwiki.org/wiki/Dirac's_Theorem). It says: “Then G is Hamiltonian.”

**Sources:**

- [J. A. Bondy and V. Chvátal, A method in graph theory (1976)](https://doi.org/10.1016/0012-365X(76)90078-9)

### An incidence factor makes the graph Laplacian positive semidefinite

**Remember:** The Laplacian of a finite simple undirected graph is L = BBᵀ for a vertex-by-edge incidence matrix B with +1 and −1 at each oriented edge's ends.

*True by definition.* MSC 05C50 (Graphs and linear algebra (matrices, eigenvalues, etc.)). arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Laplacian of a finite simple undirected graph is L = BBᵀ, where B is the incidence matrix of any orientation. The matrix B has one row per vertex and one column per edge, with +1 at one end of the edge and −1 at the other.

**Problem.** The real symmetric matrix L is positive semidefinite, meaning xᵀLx ≥ 0 for every real vector x. This quadratic form is the sum of (xᵤ − xᵥ)² over the edges uv.

**How the definition helps.** The number xᵀLx = xᵀBBᵀx is the squared length of Bᵀx, which is never negative, so L is positive semidefinite (our own). Each entry of Bᵀx is xᵤ − xᵥ for one edge uv, which gives the sum of squares (our own). Multiplying out BBᵀ recovers the usual degree-minus-adjacency matrix (our own).

**Wikipedia:** [Laplacian matrix](https://en.wikipedia.org/wiki/Laplacian_matrix). It says: “Even though the edges in this definition are technically directed, their directions can be arbitrary, still resulting in the same symmetric Laplacian \|v\| × \|v\| matrix L defined as L = BBᵀ”

**Sources:** none listed.

### An incidence factor makes the Laplacian kernel count components

**Remember:** The Laplacian of a finite simple undirected graph is L = BBᵀ for a vertex-by-edge incidence matrix B with +1 and −1 at each oriented edge's ends.

*True by definition.* MSC 05C50 (Graphs and linear algebra (matrices, eigenvalues, etc.)), 05C40. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Laplacian of a finite simple undirected graph is L = BBᵀ, where B is the incidence matrix of any orientation. The matrix B has one row per vertex and one column per edge, with +1 at one end of the edge and −1 at the other.

**Problem.** The real kernel of the Laplacian has dimension equal to the number of connected components.

**How the definition helps.** Since L = BBᵀ, the number xᵀLx is the squared length of Bᵀx, which is the sum of (xᵤ − xᵥ)² over the edges uv. If Lx = 0 then xᵀLx = 0, so every edge difference vanishes and x is constant on each connected component (our own proof). Conversely, every such vector is in the kernel, with one free value per component.

**Wikipedia:** [Laplacian matrix](https://en.wikipedia.org/wiki/Laplacian_matrix). It says: “The number of connected components in the graph is the dimension of the nullspace of the Laplacian and the algebraic multiplicity of the 0 eigenvalue.”

**Sources:** none listed.

### An incidence matrix turns Kirchhoff’s determinant into a tree count

**Remember:** The reduced incidence matrix B of an oriented graph drops one vertex row and gives each edge a column with −1 at its tail and +1 at its head.

*True by definition.* MSC 05C50 (Graphs and linear algebra (matrices, eigenvalues, etc.)), 05C05. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Orient each edge of a graph. The reduced incidence matrix B has one column per edge, with −1 in the row of its tail and +1 in the row of its head. It has one row per vertex, except one chosen vertex whose row is left out.

**Problem.** For a finite simple graph with n ≥ 2 vertices, det(BBᵀ) is the number of spanning trees, the trees that contain every vertex and use only graph edges.

**How the definition helps.** Any n − 1 columns of B have determinant ±1 if their edges form a spanning tree, and 0 otherwise (our own). Cauchy–Binet writes det(BBᵀ) as the sum of the squared determinants over all choices of n − 1 columns, so it counts spanning trees (our own proof). A choice with a cycle has dependent columns. A spanning tree gives ±1 by expanding along a leaf that is not the deleted vertex.

**Wikipedia:** [Kirchhoff's theorem](https://en.wikipedia.org/wiki/Kirchhoff%27s_theorem). It says: “the Laplacian L can be factored into the product of the incidence matrix and its transpose”

**Sources:** none listed.

### Excluding trivial cases makes strongly regular graphs those with three eigenvalues

**Remember:** A finite simple graph is strongly regular if it is regular and distinct vertices have λ common neighbours when adjacent and μ when not.

*Rules out counterexamples. Confidence: medium.* MSC 05C50 (Graphs and linear algebra (matrices, eigenvalues, etc.)), 05C75. arXiv math.CO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A finite simple graph is strongly regular if it is regular and two distinct vertices have exactly λ common neighbours if adjacent and exactly μ if not.

**Problem.** A connected regular graph that is not complete is strongly regular exactly when its adjacency matrix has exactly three distinct eigenvalues.

**How the definition helps.** The two counts say A² = kI + λA + μ(J − I − A), where k is the degree and J is the all-ones matrix (our own). So A has at most two eigenvalues on vectors orthogonal to the constants (our own). Connectedness and noncompleteness give exactly two there besides k, and conversely two such eigenvalues a, b make (A − aI)(A − bI) a multiple of J. Without these exclusions, two disjoint triangles meet the counts with μ = 0 but have only two eigenvalues (our own example).

**Wikipedia:** [Strongly regular graph](https://en.wikipedia.org/wiki/Strongly_regular_graph). It says: “By convention, graphs which satisfy the definition trivially are excluded from detailed studies and lists of strongly regular graphs.”

**Sources:**

- [R. C. Bose, Strongly regular graphs, partial geometries and partially balanced designs, Pacific Journal of Mathematics 13 (1963) 389–419](https://doi.org/10.2140/pjm.1963.13.389)

### Transpose maps make the cut space orthogonal to the cycle space

**Remember:** Over the two-element field, boundary matrix B sends each edge to its endpoint sum, making the cycle space ker(B) and the cut space im(Bᵀ).

*True by definition.* MSC 05C50 (Graphs and linear algebra (matrices, eigenvalues, etc.)), 05C38. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Over the two-element field, the boundary matrix B sends each edge to the sum of its two endpoints. Its transpose Bᵀ sends a vertex set to the set of edges with exactly one end in it (our own). The cycle space is the kernel of B, and the cut space is the image of Bᵀ.

**Problem.** The cut and cycle spaces are orthogonal complements. An edge set lies in either space exactly when it meets every set in the other space in an even number of edges.

**How the definition helps.** Over any field, the kernel of B is the orthogonal complement of the image of Bᵀ, so the result is linear algebra (our own). The dot product of two edge sets counts their common edges modulo 2.

**Wikipedia:** [Cycle space](https://en.wikipedia.org/wiki/Cycle_space). It says: “the cycle space and the cut space of the graph (the family of edge sets that span the cuts of the graph) are the orthogonal complements of each other within the edge space.”

**Sources:** none listed.

### Colourings as maps to complete graphs make the Gallai–Roy theorem a composition

**Remember:** A k-colouring is a graph homomorphism to Kₖ, a vertex map sending every edge to an edge so adjacent vertices receive distinct colours.

*Makes the theorem clean to state or prove.* MSC 05C60 (Isomorphism problems in graph theory (reconstruction conjecture, etc.) and homomorphisms (subgraph embedding, etc.)), 05C15, 05C20. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A homomorphism of graphs is a vertex map that sends every edge to an edge. A k-colouring of a graph is a homomorphism to Kₖ, the complete graph on k vertices, so adjacent vertices get different colours.

**Problem.** A graph is k-colourable exactly when some orientation of it has no directed path with k + 1 vertices. This is the Gallai–Hasse–Roy–Vitaver theorem.

**How the definition helps.** Orient each edge from the smaller colour to the larger, so every directed path climbs through distinct colours and has at most k vertices (our own argument). Conversely, keep a maximal set of arcs with no directed cycle (our own). Colour each vertex by the largest number of vertices on a directed path of kept arcs that ends there (our own). The colours run from 1 to k, and maximality makes the two ends of every arc differ, so this is a map to Kₖ (our own).

**Wikipedia:** [Graph homomorphism](https://en.wikipedia.org/wiki/Graph_homomorphism). It says: “The k-colorings of G correspond exactly to homomorphisms from G to the complete graph Kₖ.”

**Sources:**

- [P. Hell and J. Nešetřil, Graphs and Homomorphisms, Oxford University Press (2004)](https://doi.org/10.1093/acprof:oso/9780198528173.001.0001)

### The extension property makes the countable random graph unique

**Remember:** A Rado graph is a countably infinite graph with the extension property: for disjoint finite sets U, V, some other vertex joins all of U and none of V.

*Makes the theorem clean to state or prove.* MSC 05C63 (Infinite graphs), 03C15, 05C80. arXiv math.CO, math.LO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let U and V be disjoint finite sets of vertices of a graph. The extension property says that, for every such U and V, some other vertex is joined to all of U and to none of V. A Rado graph is a countably infinite graph with the extension property.

**Problem.** Join every pair in a countably infinite vertex set independently with the same probability p, where 0 &lt; p &lt; 1. With probability one the result is a Rado graph, and any two Rado graphs are isomorphic.

**How the definition helps.** Each pair U, V is one of countably many requests, and each outside vertex meets a request independently with the same positive probability (our own). So with probability one every request is met, and the random graph has the extension property (our own). A back-and-forth argument, using the property alternately in each graph, shows any two Rado graphs are isomorphic.

**Wikipedia:** [Rado graph](https://en.wikipedia.org/wiki/Rado_graph). It says: “The Rado graph is uniquely defined, among countable graphs, by an extension property that guarantees the correctness of this algorithm”

**Sources:**

- [P. Erdős and A. Rényi, Asymmetric graphs, Acta Mathematica Academiae Scientiarum Hungaricae 14 (1963) 295–315](https://doi.org/10.1007/BF01895716)
- [R. Rado, Universal graphs and universal functions, Acta Arithmetica 9 (1964) 331–340](https://doi.org/10.4064/aa-9-4-331-340)

### Bridgeless cubic graphs have perfect matchings by counting odd cuts

**Remember:** A cubic graph has every vertex of degree three, and it is bridgeless when deleting any single edge never disconnects its component.

*Rules out counterexamples.* MSC 05C70 (Edge subsets with special properties (factorization, matching, partitioning, covering and packing, etc.)), 05C40. arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A cubic graph, with every vertex of degree three, is bridgeless if deleting no single edge disconnects its component. So no vertex set is joined to the rest of its component by exactly one edge.

**Problem.** Every finite bridgeless cubic graph has a perfect matching, which matches every vertex exactly once.

**How the definition helps.** Delete a vertex set S and take a component C of what remains with an odd number of vertices. The degree sum 3\|C\| is odd, so an odd number of edges join C to S, and bridgelessness makes it at least three (our own count). S sends out at most 3\|S\| edges, so there are at most \|S\| odd components. Tutte's matching theorem then gives a perfect matching.

**Wikipedia:** [Petersen's theorem](https://en.wikipedia.org/wiki/Petersen%27s_theorem). It says: “Every cubic, bridgeless graph contains a perfect matching.”

**Sources:**

- [Julius Petersen, Die Theorie der regulären graphs (1891)](https://doi.org/10.1007/BF02392606)

### Cut capacities give Hall’s theorem and the exact matching size

**Remember:** The left deficiency d of a bipartite graph is the largest \|S\| − \|N(S)\| over all left vertex subsets S, where N(S) is the neighbours of S.

*Makes the theorem clean to state or prove.* MSC 05C70 (Edge subsets with special properties (factorization, matching, partitioning, covering and packing, etc.)), 05C21. arXiv math.CO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The left deficiency d of a bipartite graph is the largest shortfall \|S\| − \|N(S)\| over all sets S of left vertices. Here N(S) is the set of neighbours of S. The empty set gives 0, so d ≥ 0.

**Problem.** In a finite bipartite graph with m left vertices, the largest matching, a set of edges with no shared endpoints, has m − d edges. It covers every left vertex exactly when d = 0.

**How the definition helps.** A set S with shortfall d leaves at least d of its vertices unmatched, so no matching has more than m − d edges. For the converse, give source and sink arcs capacity one and middle edges capacity m + 1 (our own flow proof). Then the cheapest cut with left set S on the source side costs m − \|S\| + \|N(S)\|, which is at least m − d. Integral max-flow min-cut gives a matching of size m − d.

**Wikipedia:** [Hall's marriage theorem](https://en.wikipedia.org/wiki/Hall%27s_marriage_theorem). It says: “The max-flow min-cut theorem”

**Paper or page:** [Hall's Marriage Theorem/Finite Set](https://proofwiki.org/wiki/Hall's_Marriage_Theorem/Finite_Set). It says: “There exists an injection f: I → Y such that”

**Sources:**

- [Philip Hall, On Representatives of Subsets (1935)](https://doi.org/10.1112/jlms/s1-10.37.26)

### Domino tilings as perfect matchings make Hall's theorem decide tileability

**Remember:** A region's grid graph has squares as vertices joined across shared sides, and a perfect matching is an edge set covering every vertex exactly once.

*True by definition. Confidence: medium.* MSC 05C70 (Edge subsets with special properties (factorization, matching, partitioning, covering and packing, etc.)), 05B45. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The grid graph of a region of squares has the squares as vertices and joins two squares that share a side. A perfect matching is a set of edges that covers every vertex exactly once.

**Problem.** Color a finite region of squares like a chessboard, with equally many black and white squares. The region has a domino tiling exactly when every set of black squares has at least as many white neighbors.

**How the definition helps.** A domino covers two adjacent squares, so a domino tiling is exactly a perfect matching of the grid graph (our own application). Every edge joins a black square to a white one, so the grid graph is bipartite. Hall's theorem gives a matching covering all black squares exactly under the neighbour condition. Equal colour counts make that matching cover all white squares too.

**Wikipedia:** [Domino tiling](https://en.wikipedia.org/wiki/Domino_tiling). It says: “Equivalently, it is a perfect matching in the grid graph formed by placing a vertex at the center of each square of the region”

**Sources:** none listed.

### Splitting heads and tails gives the even regular factorization

**Remember:** After orienting a 2k-regular graph along Euler circuits, its split graph gives each vertex tail and head copies with edges from u's tail to v's head for arrows u → v.

*True by definition.* MSC 05C70 (Edge subsets with special properties (factorization, matching, partitioning, covering and packing, etc.)), 05C45. arXiv math.CO. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Orient a 2k-regular graph along an Euler circuit of each component. The split graph of this orientation has a tail copy and a head copy of each vertex. Each arrow from u to v becomes an edge from the tail copy of u to the head copy of v.

**Problem.** The edges of a finite 2k-regular simple graph, for k ≥ 1, partition into k spanning subgraphs of degree two.

**How the definition helps.** Every vertex has k arrivals and k departures, so the split graph is k-regular and bipartite (our own). A perfect matching of it picks one departure and one arrival at each vertex, which is a spanning subgraph of degree two (our own proof). Kőnig's edge-colouring theorem splits the split graph into k perfect matchings.

**Wikipedia:** [2-factor theorem](https://en.wikipedia.org/wiki/2-factor_theorem). It says: “the edges of G can be partitioned into k edge-disjoint 2-factors.”

**Sources:**

- [Julius Petersen, Die Theorie der regulären graphs (1891)](https://doi.org/10.1007/BF02392606)

### Allowing parallel edges makes deletion and contraction count spanning trees exactly

**Remember:** Contracting an edge merges its two ends and keeps all other edges, including new parallel edges and loops, in multigraphs allowing both.

*Makes the theorem clean to state or prove.* MSC 05C76 (Graph operations (line graphs, products, etc.)), 05C05, 05C31. arXiv math.CO. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** Contracting an edge merges its two ends into one vertex and keeps every other edge, even when this creates parallel edges or loops. So we work with multigraphs, which allow both.

**Problem.** The number of spanning trees satisfies t(G) = t(G minus e) + t(G contract e) for any edge e that is not a loop. The Tutte polynomial and the chromatic polynomial satisfy similar recursions.

**How the definition helps.** Spanning trees that avoid e are the spanning trees of G minus e. Those that use e match the spanning trees of G contract e, because every other edge is kept. For a triangle, deletion leaves one tree and contraction leaves two parallel edges, which give the other two trees (our own example).

**Wikipedia:** [Edge contraction](https://en.wikipedia.org/wiki/Edge_contraction), [Deletion–contraction formula](https://en.wikipedia.org/wiki/Deletion%E2%80%93contraction_formula), [Tutte polynomial](https://en.wikipedia.org/wiki/Tutte_polynomial). It says: “As defined below, an edge contraction operation may result in a graph with multiple edges even if the original graph was a simple graph.”

**Sources:**

- [W. T. Tutte, A contribution to the theory of chromatic polynomials, Canadian Journal of Mathematics 6 (1954) 80–91](https://doi.org/10.4153/CJM-1954-010-9)
- [W. T. Tutte, Graph-polynomials, Advances in Applied Mathematics 32 (2004) 5–9](https://doi.org/10.1016/S0196-8858(03)00041-1)

### Subtracting one from the largest bag gives trees treewidth one

**Remember:** A tree decomposition puts vertex bags on tree nodes so each vertex spans a nonempty connected subtree and each edge shares a bag; treewidth minimizes largest bag size minus 1.

*True by definition.* MSC 05C83 (Graph minors), 05C75. arXiv math.CO, cs.DM. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A tree decomposition assigns vertex sets called bags to the nodes of a tree. Each graph vertex appears in a nonempty connected subtree of bags, and some bag contains both endpoints of each edge. Treewidth is the minimum, over decompositions, of the largest bag size minus one.

**Problem.** A finite simple graph with at least one edge has treewidth 1 exactly when it is a forest.

**How the definition helps.** A forest has a decomposition of width one (our own construction). Give each vertex of a rooted forest a bag with itself and its parent, link bags along edges, and join the root bags into a tree. Conversely, a graph of treewidth one has a vertex of degree at most one, found in a leaf bag. Deleting it and inducting shows the graph is a forest.

**Wikipedia:** [Treewidth](https://en.wikipedia.org/wiki/Treewidth), [Null graph](https://en.wikipedia.org/wiki/Null_graph). It says: “In this definition, the size of the largest set is diminished by one in order to make the treewidth of a tree equal to one.”

**Sources:**

- [N. Robertson and P. D. Seymour, Graph minors. III. Planar tree-width, Journal of Combinatorial Theory, Series B 36 (1984) 49–64](https://doi.org/10.1016/0095-8956(84)90013-3)
- [R. Halin, S-functions for graphs, Journal of Geometry 8 (1976) 171–186](https://doi.org/10.1007/BF01917434)

### Minimal time windows answer reachability

**Remember:** A temporal route uses timed contacts in increasing time order over a departure-to-arrival window; a minimal window for an ordered pair contains no strictly smaller one.

*True by definition.* MSC 05C85 (Graph algorithms (graph-theoretic aspects)), 68R10. arXiv cs.DS, cs.DM. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A temporal route uses timed contacts in increasing time order, and its window runs from departure to arrival. For each ordered pair of vertices, keep only the minimal windows, the route windows that contain no strictly smaller route window for that pair.

**Problem.** For distinct source and target vertices, a route fits inside a query window exactly when that window contains a stored minimal window for the pair.

**How the definition helps.** A route inside a smaller window is also inside any larger window. Conversely, a route inside the query window has its own window inside it, and that contains a minimal one because there are finitely many contacts (our own converse).

**Paper or page:** [A Dynamic Data Structure for Temporal Reachability with Unsorted Contact Insertions](https://arxiv.org/abs/2102.04187v2). It says: “If u can reach v within ℐ₁, then u can reach v within ℐ₂.”

**Sources:**

- [A Dynamic Data Structure for Temporal Reachability with Unsorted Contact Insertions](https://arxiv.org/abs/2102.04187v2)

### Negative cycles prevent cheapest walks

**Remember:** The distance from s to t is the infimum cost of all s-to-t walks allowing repeated vertices, or ∞ if none, and a cheapest walk attains it.

*Rules out counterexamples.* MSC 05C85 (Graph algorithms (graph-theoretic aspects)), 05C12. arXiv cs.DS, cs.DM. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The distance from s to t is the infimum of the costs of all walks from s to t, which may repeat vertices. It is infinity if no walk exists. A cheapest walk is one whose cost equals this infimum.

**Problem.** For a reachable target in a finite directed graph, a cheapest walk exists exactly when no negative cycle lies on a source-to-target walk.

**How the definition helps.** If a negative cycle lies on a walk from s to t, one more lap around it lowers the cost, so no walk is cheapest (our own counterexample). Otherwise deleting a cycle from a walk never raises its cost, so the cheapest of the finitely many simple paths is a cheapest walk (our own proof).

**Wikipedia:** [Bellman–Ford algorithm](https://en.wikipedia.org/wiki/Bellman%E2%80%93Ford_algorithm). It says: “any path that has a point on the negative cycle can be made cheaper by one more walk around the negative cycle.”

**Sources:** none listed.

### Restricted paths give Floyd’s recurrence

**Remember:** In a real-weighted finite digraph with no negative cycles, the k-restricted distance dₖ(u, v) is the min cost of a u-to-v walk with interior vertices ≤ k, empty allowed, or ∞.

*True by definition.* MSC 05C85 (Graph algorithms (graph-theoretic aspects)), 68W05. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Number the vertices of a finite directed graph with real edge weights and no negative cycles. The k-restricted distance dₖ(u, v) is the least cost of a walk from u to v whose interior vertices all have numbers at most k. An empty walk at a vertex is allowed, and the distance is infinity when no walk exists.

**Problem.** For every k ≥ 1 and all vertices u and v, dₖ(u, v) is the smaller of dₖ₋₁(u, v) and dₖ₋₁(u, k) + dₖ₋₁(k, v).

**How the definition helps.** A cheapest walk allowed once vertex k is available either avoids k inside it or passes through k (our own proof). With no negative cycles it can be taken as a path, which meets k once and splits there into two walks allowed before. Conversely, joining two such walks at k gives an allowed walk.

**Wikipedia:** [Floyd–Warshall algorithm](https://en.wikipedia.org/wiki/Floyd%E2%80%93Warshall_algorithm). It says: “using vertices only from the set {1,2,…,k} as intermediate points along the way.”

**Sources:**

- [Robert W. Floyd, Algorithm 97: Shortest Path (1962)](https://doi.org/10.1145/367766.368168)

### Tour minima find common ancestors

**Remember:** The Euler tour of a rooted tree walks from the root, returns up each edge after visiting its descendants, and records vertex and depth at every visit.

*True by definition.* MSC 05C85 (Graph algorithms (graph-theoretic aspects)), 68W05. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Euler tour of a rooted tree walks from the root and returns along each edge after visiting the descendants below it. It records the vertex and its depth at every visit.

**Problem.** The lowest common ancestor of two vertices is their deepest common ancestor, where each vertex counts as its own ancestor. It is the shallowest vertex that the Euler tour records between their first visits, endpoints included.

**How the definition helps.** Between the first visits to the two vertices, the Euler tour stays inside the subtree of their lowest common ancestor (our own proof). It also passes through that ancestor, or starts there (our own). So a lowest common ancestor query becomes a search for the minimum depth in an interval.

**Wikipedia:** [Lowest common ancestor](https://en.wikipedia.org/wiki/Lowest_common_ancestor). It says: “a lowest common ancestor query can then be transformed into a query that seeks the minimum value occurring within some subinterval of this sequence of numbers.”

**Sources:**

- [Michael A. Bender and Martin Farach-Colton, The LCA Problem Revisited (2000)](https://doi.org/10.1007/10719839_9)

### A bounded set size rules out nested sunflower counterexamples

**Remember:** A sunflower is distinct sets sharing one common pairwise intersection, the core, and a family of rank at most k has no set of size above k.

*Rules out counterexamples.* MSC 05D05 (Extremal set theory). arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A sunflower consists of distinct sets whose pairwise intersections are all the same set, called the core. A family of rank at most k has no set larger than k.

**Problem.** Take integers k ≥ 0 and r ≥ 3. A family of rank at most k with more than k!(r−1)ᵏ distinct sets contains a sunflower with r members.

**How the definition helps.** The rank bound excludes long nested chains, which contain no three-set sunflower (our own example). Pad each set to exactly k points with new private points, which keeps all intersections (our own reduction). A maximal disjoint subfamily either contains r sets, which form a sunflower, or has at most k(r − 1) points that meet every set (our own). So some point lies in more than (k − 1)!(r − 1)ᵏ⁻¹ sets, and removing it gives induction on k.

**Wikipedia:** [Sunflower (mathematics)](https://en.wikipedia.org/wiki/Sunflower_%28mathematics%29). It says: “the pairwise intersections must be the exact same set, not just the same size.”

**Sources:** none listed.

### A uniform random chain turns the LYM inequality into an expectation

**Remember:** Shuffling n points uniformly forms a random chain of initial segments from ∅, and a family's Lubell mass is its expected number of members on this chain.

*True by definition.* MSC 05D05 (Extremal set theory). arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Shuffle the n points uniformly at random; the empty set and the successive initial segments of the shuffle form a random chain. The Lubell mass of a family is the expected number of its members on this chain.

**Problem.** An antichain is a family in which no distinct member contains another. For an antichain of subsets of n points, summing 1/(n choose \|A\|) over its members A gives at most one.

**How the definition helps.** An antichain meets a chain at most once, so its Lubell mass is at most one (our own). A set A lies on the chain exactly when its points come first, which has probability 1/(n choose \|A\|), so linearity of expectation gives the sum (our own).

**Wikipedia:** [Lubell–Yamamoto–Meshalkin inequality](https://en.wikipedia.org/wiki/Lubell%E2%80%93Yamamoto%E2%80%93Meshalkin_inequality). It says: “Since this number is at most the total number of all permutations,”

**Paper or page:** [A Relationship for LYM Inequalities between Boolean Lattices and Linear Lattices with Applications](https://arxiv.org/abs/2403.04817v1). It says: “If $\\mathcal{F} \\subseteq 2<sup>\[n\]</sup>$ is an antichain, then\\\[ l(\\mathcal{F}) = \\sum \_{F \\in \\mathcal{F}}\\frac{1}{{{n} \\choose {\|F\|}}} \\leq 1. \\\]”

**Sources:**

- [D. Lubell, A short proof of Sperner’s lemma (1966)](https://sites.math.rutgers.edu/~zeilberg/akherim/lubell1966.pdf)

### Circular intervals reduce the Erdős–Ko–Rado bound to local pairs

**Remember:** In a cyclic order of n points, a k-interval is k consecutive points wrapping around, and an intersecting family has no two disjoint sets.

*True by definition.* MSC 05D05 (Extremal set theory). arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Fix a cyclic order of the n points. A k-interval is a run of k consecutive points, wrapping past the end. An intersecting family is a family of sets with no two disjoint members.

**Problem.** For n ≥ 2k ≥ 2, an intersecting family of k-element sets on n points has at most (n−1 choose k−1) members. A star, all k-sets through one point, attains this bound.

**How the definition helps.** For n ≥ 2k, an intersecting family contains at most k of the n k-intervals of a cyclic order (our own). Indeed, given one interval in the family, the other intervals that meet it fall into k − 1 pairs of disjoint intervals (our own argument). In a random cyclic order, each k-set is an interval with probability n/(n choose k). So the family has at most k/n times (n choose k) members, which is (n−1 choose k−1).

**Wikipedia:** [Erdős–Ko–Rado theorem](https://en.wikipedia.org/wiki/Erd%C5%91s%E2%80%93Ko%E2%80%93Rado_theorem). It says: “The two intervals that separate these elements are disjoint”

**Sources:**

- [G. O. H. Katona, A simple proof of the Erdős–Chao Ko–Rado theorem (1972)](https://real.mtak.hu/21117/1/paper_20.pdf)

### Precedence events give Bollobás’s set pair inequality

**Remember:** A Bollobás system has finitely many finite-set pairs (Aᵢ, Bᵢ) with Aᵢ ∩ Bⱼ = ∅ iff i = j, and pair i's precedence event puts Aᵢ before Bᵢ in a uniform random order.

*True by definition.* MSC 05D05 (Extremal set theory). arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Bollobás system is a finite list of pairs of finite sets (Aᵢ, Bᵢ) with Aᵢ ∩ Bⱼ empty exactly when i = j. Order all points uniformly at random. The precedence event of pair i says that every element of Aᵢ comes before every element of Bᵢ.

**Problem.** For a finite Bollobás system, the sum of 1/(\|A\| + \|B\| choose \|A\|) over its pairs is at most one.

**How the definition helps.** No two precedence events can happen together, so their probabilities sum to at most one (our own proof). For i ≠ j, pick x in Aᵢ ∩ Bⱼ and y in Aⱼ ∩ Bᵢ: event i puts x before y and event j puts y before x. Event i has probability 1/(\|Aᵢ\| + \|Bᵢ\| choose \|Aᵢ\|), since all placements of Aᵢ within Aᵢ ∪ Bᵢ are equally likely.

**Paper or page:** [Some new Bollobás-type inequalities](https://arxiv.org/abs/2405.17639v2). It says: “\\sum <sub>i=1</sub><sup>m\\frac{1}{\\binom</sup> {\|A<sub>i</sub>\|+\|B<sub>i</sub>\|}{\|A<sub>i</sub>\|}}\\leqslant 1.”

**Sources:** none listed.

### Symmetric chains give the largest family avoiding a long chain

**Remember:** A symmetric chain of n-point subsets nests one set of each size from a to n − a, and a symmetric chain decomposition partitions all subsets into such chains.

*True by definition.* MSC 05D05 (Extremal set theory). arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A symmetric chain is a chain of nested subsets of n points with exactly one set of every size from a to n − a, for some a. A symmetric chain decomposition splits all subsets of the n points into symmetric chains.

**Problem.** For 1 ≤ k ≤ n + 1, the k middle layers of the subsets of n points form a largest family with no k + 1 strictly nested sets. A layer is all subsets of one size, and either central choice works in a tie.

**How the definition helps.** A family with no k + 1 nested sets meets each symmetric chain in at most k sets, or the whole chain if it is shorter (our own). The k middle layers meet every symmetric chain in exactly that many sets, because each chain is centred on the middle sizes. They also contain no k + 1 nested sets. The symmetric chain decomposition theorem supplies the partition (our own argument).

**Wikipedia:** [Sperner's theorem](https://en.wikipedia.org/wiki/Sperner%27s_theorem). It says: “the largest size of an r-chain-free family is the sum of the r largest binomial coefficients”

**Sources:** none listed.

### Weights from random maximal chains give Sperner’s bound

**Remember:** Ordering n elements uniformly at random gives a chain of first-k-element sets for k from 0 to n, and a subset's weight is its probability of lying on this chain.

*True by definition.* MSC 05D05 (Extremal set theory), 06A06. arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Order the n elements uniformly at random. The sets of the first k elements, for k from 0 to n, form a random chain of nested subsets. The weight of a subset is the probability that it lies on this chain.

**Problem.** Among families of subsets of an n-element set with no member strictly containing another, the largest has as many members as the middle layer. That layer consists of all subsets of size ⌊n ∕ 2⌋.

**How the definition helps.** A chain meets the family at most once, so the weights of its members sum to at most one. By symmetry a k-set has weight 1/(n choose k), which is smallest for the middle layer (our own). So the family has at most as many members as the middle layer, which itself attains the bound.

**Wikipedia:** [Lubell–Yamamoto–Meshalkin inequality](https://en.wikipedia.org/wiki/Lubell%E2%80%93Yamamoto%E2%80%93Meshalkin_inequality). It says: “Each permutation may only be associated with a single set in A”

**Sources:** none listed.

### Color complements expose a parity improvement for Ramsey numbers

**Remember:** The Ramsey number R(r, s) is the least n where every red-blue edge colouring of Kₙ has an all-red r-clique or an all-blue s-clique.

*True by definition.* MSC 05D10 (Ramsey theory), 05C55. arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Colour each edge of the complete graph on n vertices red or blue. The Ramsey number R(r, s) is the least n for which every such colouring has a red r-clique or a blue s-clique. A red r-clique is a set of r vertices joined entirely by red edges.

**Problem.** For r,s ≥ 2, put a = R(r − 1,s) and b = R(r,s − 1). If a and b are even, then R(r,s) ≤ a + b − 1.

**How the definition helps.** In a colouring with neither clique, each vertex has at most a − 1 red neighbours and at most b − 1 blue neighbours (our own). On a + b − 1 vertices these two counts sum to a + b − 2, so every vertex has exactly a − 1 red neighbours (our own argument). Then the red degrees are an odd number of odd numbers, so their sum is odd. But the red degrees sum to twice the number of red edges, which is even.

**Wikipedia:** [Ramsey's theorem](https://en.wikipedia.org/wiki/Ramsey%27s_theorem). It says: “are both even, the induction inequality can be strengthened to”

**Sources:** none listed.

### One color per earlier vertex gives a monochromatic clique

**Remember:** An ordered vertex list is end-homogeneous when each vertex's edges to later vertices share one colour, assigned to that vertex, with the last getting any colour.

*True by definition.* MSC 05D10 (Ramsey theory), 05C55. arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An ordered list of vertices is end-homogeneous if, for each vertex, all its edges to later vertices in the list have one colour. That colour is assigned to the vertex, and the last vertex gets any colour.

**Problem.** For positive integers q and k, every sufficiently large complete graph with edges in q colors has k vertices joined entirely in one color. A countably infinite complete graph with finitely many edge colors has an infinite such set.

**How the definition helps.** Vertices of an end-homogeneous list with the same assigned colour are joined entirely in that colour. Build the list by repeatedly choosing a vertex and keeping the largest group of remaining vertices joined to it in one colour (our own proof). A list of q(k − 1) + 1 vertices has k with the same assigned colour. From infinitely many vertices some group stays infinite each time, and some colour is assigned infinitely often.

**Paper or page:** [Ramsey's Theorem](https://proofwiki.org/wiki/Ramsey's_Theorem), [Infinite Ramsey's Theorem](https://proofwiki.org/wiki/Infinite_Ramsey's_Theorem). It says: “In any coloring of the edges of a sufficiently large complete graph, one will find monochromatic complete subgraphs.”

**Sources:**

- [Frank P. Ramsey, On a Problem of Formal Logic (1930)](https://doi.org/10.1112/plms/s2-30.1.264)

### The infinite Hall theorem needs every set to be finite

**Remember:** A system of distinct representatives picks distinct f(i) ∈ Aᵢ for each i; the marriage condition requires \|⋃<sub>i ∈ J</sub> Aᵢ\| ≥ \|J\| for every finite index set J.

*Rules out counterexamples.* MSC 05D15 (Transversal (matching) theory), 05C70. arXiv math.CO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A system of distinct representatives of a family (Aᵢ) picks a different element f(i) ∈ Aᵢ for each index i. The marriage condition says that the union of the sets over any finite set J of indices has at least \|J\| elements.

**Problem.** A family of finite sets, with any number of members, has a system of distinct representatives exactly when it satisfies the marriage condition.

**How the definition helps.** When every set is finite, compactness passes from finite subfamilies, which the finite Hall theorem solves, to the whole family (our own argument). Without finiteness, take the singletons {n} for all n ≥ 0 and the set of all nonnegative integers. Every finite subfamily meets the condition, but the singletons use up every representative (our own example).

**Wikipedia:** [Hall's marriage theorem](https://en.wikipedia.org/wiki/Hall%27s_marriage_theorem). It says: “Suppose that F = {Aᵢ}ᵢ∈I, is a (possibly infinite) family of finite sets that need not be distinct, then F has a transversal if and only if F satisfies the marriage condition.”

**Sources:**

- [Philip Hall, On representatives of subsets, Journal of the London Mathematical Society 10 (1935) 26–30](https://doi.org/10.1112/jlms/s1-10.37.26)
- [M. Hall Jr., Distinct representatives of subsets, Bulletin of the American Mathematical Society 54 (1948) 922–926](https://doi.org/10.1090/S0002-9904-1948-09098-X)

### Random circle multiplication finds a large sum free subset

**Remember:** An integer set is sum-free if a + b = c has no solution in it even for a = b, and for real t the kept integers have ta's fractional part strictly between 1/3 and 2/3.

*True by definition.* MSC 05D40 (Probabilistic methods in extremal combinatorics, including polynomial methods (combinatorial Nullstellensatz, etc.)). arXiv math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A set of integers is sum-free if a + b = c has no solution in it, even with a = b. For a real number t, the kept integers are those integers a for which ta has fractional part strictly between 1/3 and 2/3.

**Problem.** Every finite set of N positive integers has a sum-free subset of size at least N/3.

**How the definition helps.** Two kept fractional parts add to a number strictly between 2/3 and 4/3, which is outside the middle third modulo one (our own). So the kept integers are sum-free (our own). For t uniform in \[0, 1), the fractional part of ta is uniform for each positive integer a, so on average N/3 members of the set are kept. Some choice of t therefore keeps at least N/3.

**Paper or page:** [The largest (k, ℓ)-sum-free subsets](https://arxiv.org/abs/2001.05632v3). It says: “$A$ contains a $(k,\\ell )$-sum-free subsets of size at least $\\frac{1}{k+\\ell }N$.”

**Sources:**

- [P. Erdős, Extremal problems in number theory (1965)](https://renyi.hu/~p_erdos/1965-02.pdf)

### A root product turns Newton’s identities into coefficient comparisons

**Remember:** For finite roots r, the root product E(t) = ∏(1 + rt) has tᵏ-coefficient e(k), the k-th elementary symmetric polynomial, while p(i) sums the i-th powers of the roots.

*True by definition.* MSC 05E05 (Symmetric functions and generalizations). arXiv math.CO, math.AC. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a finite list of roots r, the root product E(t) is the product of the factors 1 + rt. Its coefficient of tᵏ is e(k), the k-th elementary symmetric polynomial of the roots. The power sum p(i) is the sum of the i-th powers of the roots.

**Problem.** For every k ≥ 1, k e(k) equals the sum of (−1)ⁱ⁻¹ p(i)e(k − i) over i from 1 to k.

**How the definition helps.** The quotient E′(t)/E(t) is the sum of r/(1 + rt) over the roots, which expands as the sum of (−1)ⁱ⁻¹ p(i) tⁱ⁻¹ over i ≥ 1. Multiply this expansion by E(t) and compare the coefficients of tᵏ⁻¹ with those of E′(t) (our own proof). The derivative gives k e(k) and the product gives the stated sum (our own).

**Paper or page:** [Newton-Girard Identities](https://proofwiki.org/wiki/Newton-Girard_Identities). It says: “k eₖ(X) = ∑ᵢ₌₁ᵏ (−1)ⁱ⁻¹ eₖ₋ᵢ(X) pᵢ(X)”

**Sources:** none listed.

### Counting each rearranged monomial once gives a basis in every characteristic

**Remember:** A monomial symmetric polynomial sums the distinct monomials formed by permuting one monomial's variables, counting each distinct result once.

*Rules out counterexamples.* MSC 05E05 (Symmetric functions and generalizations). arXiv math.CO, math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A monomial symmetric polynomial is the sum of the distinct monomials obtained by permuting the variables in one monomial. Each such monomial is counted once, even if several permutations give it.

**Problem.** Over any field, the monomial symmetric polynomials form a basis of the vector space of symmetric polynomials.

**How the definition helps.** Each monomial in the sum has coefficient one, so no monomial symmetric polynomial vanishes, even in characteristic two. A symmetric polynomial gives equal coefficients to monomials that are rearrangements of each other (our own). Different monomial symmetric polynomials share no monomials, so every symmetric polynomial expands uniquely (our own proof). Counting both permutations of x₁x₂ would give 2x₁x₂, which is 0 over the field with two elements (our own example).

**Wikipedia:** [Symmetric polynomial](https://en.wikipedia.org/wiki/Symmetric_polynomial). It says: “These monomial symmetric polynomials form a vector space basis”

**Sources:** none listed.

### Elementary symmetric polynomials work over every ring, power sums need characteristic zero

**Remember:** Elementary symmetric polynomial eₖ sums all products of k distinct variables, with leading term x₁x₂⋯xₖ of coefficient 1, and power sum pₖ is x₁ᵏ + ⋯ + xₙᵏ.

*Rules out counterexamples.* MSC 05E05 (Symmetric functions and generalizations), 13F20. arXiv math.CO, math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The elementary symmetric polynomial eₖ is the sum of all products of k different variables, so its leading monomial x₁x₂⋯xₖ has coefficient 1. The power sum pₖ is x₁ᵏ + ⋯ + xₙᵏ.

**Problem.** Over any commutative ring, every symmetric polynomial is a polynomial in e₁, …, eₙ, in exactly one way.

**How the definition helps.** Cancel the lexicographically largest monomial with a product of elementary polynomials whose powers are the differences of successive exponents (our own proof). No division is needed, because each leading coefficient is 1 (our own). Distinct products have distinct leading monomials, which gives uniqueness. Power sums fail over ℤ: in two variables, p₁² and p₂ have even coefficient on x₁x₂, so they cannot give e₂ (our own).

**Paper or page:** [On Newton's identities in positive characteristic](https://arxiv.org/abs/2305.19850), [On Newton's identities in positive characteristic](https://arxiv.org/abs/2305.19850). It says: “Let R be a commutative ring. Then R\[e₁,…,eₙ\] ⊂ R\[x₁,…,xₙ\] is equal to the ring of symmetric polynomials over R, and the set {e₁,…,eₙ} is algebraically independent.”

**Sources:**

- [Sjoerd de Vries, On Newton's identities in positive characteristic, arXiv:2305.19850 (2023)](https://arxiv.org/abs/2305.19850)

### Permutation characters count fixed points, so Burnside's lemma counts invariants

**Remember:** The permutation representation ℂ\[S\] of a G-set S is the complex vector space with basis S on which each g ∈ G acts by permuting S.

*True by definition.* MSC 05E18 (Group actions on combinatorial structures), 20B05. arXiv math.CO, math.RT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a finite set S with an action of a group G, the permutation representation ℂ\[S\] is the complex vector space with basis S. Each g in G acts on it by permuting that basis.

**Problem.** For a finite group G, the number of orbits on S is the average number of points fixed by a group element.

**How the definition helps.** The trace of g is its number of fixed points, since a basis vector adds one to the trace exactly when g fixes it. Averaging the operators gives the projection onto fixed vectors, which have one basis vector per orbit, so its trace is the orbit count (our own).

**nLab:** [permutation representation](https://ncatlab.org/nlab/show/permutation+representation). It says: “Here in the first step we spelled out the definition of trace in the canonical basis”

**Sources:** none listed.

### Core and quotient split partitions

**Remember:** Place beads at λᵢ − i and slide them down by t onto empty integers until stuck: the final beads form the t-core, and each mod-t class's step counts form a quotient.

*Makes the theorem clean to state or prove.* MSC 05A17 (Combinatorial aspects of partitions of integers), 11P84. arXiv math.CO, math.NT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Put a bead at the integer λᵢ − i for every row i ≥ 1 of a partition λ, where rows past the last have λᵢ = 0. Slide beads down in steps of t onto empty positions until no bead can move, and the final beads are those of the t-core. For each residue class modulo t, the step counts of its beads, from the top bead down, form a quotient partition.

**Problem.** The size of a partition is the size of its t-core plus t times the sum of the sizes of its t quotient partitions. The core and the t ordered quotient partitions determine the original partition.

**How the definition helps.** Each quotient cell records one step, and each step lowers the size by t, so the sizes add up (our own argument). Moving each packed bead back by its recorded count recovers the partition.

**Wikipedia:** [Core partition](https://en.wikipedia.org/wiki/Core_partition). It says: “We call λ⁽ᵗ⁾ the t-core of λ”

**Sources:** none listed.

### Gapless log-concavity survives convolution

**Remember:** A nonnegative sequence is log-concave without internal zeros when aⱼ² ≥ aⱼ₋₁aⱼ₊₁ for all j and no zero lies between two positive terms.

*Rules out counterexamples.* MSC 05A20 (Combinatorial inequalities). arXiv math.CO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A sequence of nonnegative numbers is log-concave without internal zeros if aⱼ² ≥ aⱼ₋₁aⱼ₊₁ for every j and no zero lies between two positive terms.

**Problem.** If the coefficient sequences of two polynomials are log-concave without internal zeros, then so is the coefficient sequence of their product.

**How the definition helps.** The two conditions together say that every two-by-two minor of the infinite matrix with entries aⱼ₋ᵢ is nonnegative (our own). Multiplying polynomials multiplies these matrices, and Cauchy–Binet writes each minor of the product as a sum of products of nonnegative minors (our own proof). Without the gap condition, 1 + x³ passes every adjacent test, but its product with 1 + 2x + x² fails at degree two.

**Paper or page:** [Genus Polynomials of Cubic Graphs with Non-Real Roots](https://arxiv.org/abs/2212.09971v1). It says: “If A(x) and B(x) are log-concave polynomials with non-negative coefficients and no internal zero coefficients, then so is A(x)B(x).”

**Sources:**

- [S. G. Hoggar, Chromatic polynomials and logarithmic concavity (1974)](https://doi.org/10.1016/0095-8956(74)90071-9)

### A rank formula makes matroid contractions and deletions commute

**Remember:** In a matroid with rank r, deleting T keeps rank r(A) on E ∖ T, while contracting T gives each A rank r(A ∪ T) − r(T).

*True by definition.* MSC 05B35 (Combinatorial aspects of matroids and geometric lattices). arXiv math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let M be a matroid on E with rank function r, and let T be a subset of E. The contraction of M by T is the matroid on E ∖ T in which a set A has rank r(A ∪ T) − r(T). The deletion of T is the matroid on E ∖ T in which each set A keeps its rank r(A).

**Problem.** For disjoint subsets T and U, contracting both in either order equals contraction by T ∪ U. Deleting U and contracting T also commute.

**How the definition helps.** Contracting T and then U gives A the rank (r(A ∪ U ∪ T) − r(T)) − (r(U ∪ T) − r(T)) (our own calculation). The terms r(T) cancel, leaving r(A ∪ U ∪ T) − r(U ∪ T), which is symmetric in T and U (our own). Deleting U leaves every rank in the contraction formula unchanged for A outside T ∪ U.

**Wikipedia:** [Matroid](https://en.wikipedia.org/wiki/Matroid). It says: “If T is a subset of E, the contraction of M by T, written M/T, is the matroid on the underlying set E − T whose rank function is r′(A) = r(A ∪ T) − r(T).”

**Sources:**

- [H. Whitney, On the abstract properties of linear dependence, American Journal of Mathematics 57 (1935) 509–533](https://doi.org/10.2307/2371182)

### Complements of bases make matroid duality an involution

**Remember:** The dual of a finite matroid on E has as its bases the complements in E of the original bases, its maximal independent sets.

*True by definition.* MSC 05B35 (Combinatorial aspects of matroids and geometric lattices). arXiv math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A basis of a finite matroid on E is a maximal independent set. The dual matroid has the complements in E of these bases as its bases.

**Problem.** The dual of the dual of a finite matroid is the original matroid.

**How the definition helps.** Taking complements twice returns every basis, so the double dual has the original bases (our own). The bases determine the matroid, since the independent sets are the subsets of bases. The real work is showing that the complements obey the basis exchange rule, so that the dual is a matroid.

**Wikipedia:** [Matroid](https://en.wikipedia.org/wiki/Matroid). It says: “It is not difficult to verify that M\* is a matroid and that the dual of M\* is M.”

**Sources:**

- [H. Whitney, On the abstract properties of linear dependence, American Journal of Mathematics 57 (1935) 509–533](https://doi.org/10.2307/2371182)

### Convolution factors matroid characteristic polynomials

**Remember:** A matroid's characteristic polynomial sums μ(0̂, F) t<sup>(r(E) − r(F))</sup> over flats F, sets whose rank increases upon adding any outside element, via the flat lattice Möbius function μ.

*True by definition.* MSC 05B35 (Combinatorial aspects of matroids and geometric lattices), 06A07. arXiv math.CO. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The characteristic polynomial of a matroid on E with rank r is the sum of μ(0̂, F) t<sup>(r(E) − r(F))</sup> over its flats F. A flat is a set whose rank grows when any outside element is added, and 0̂ is the least flat. The function μ is the Möbius function of the lattice of flats, ordered by inclusion.

**Problem.** The characteristic polynomial of a direct sum of finite loopless matroids is the product of their characteristic polynomials.

**How the definition helps.** The flats of a direct sum are the unions of one flat from each part, and ranks add (our own). The Möbius function of a product of posets is the product of their Möbius functions (our own). So each term of the sum factors, and so does the sum (our own).

**nLab:** [Möbius inversion](https://ncatlab.org/nlab/show/M%C3%B6bius+inversion). It says: “The Möbius function of the cartesian product P × Q of two posets P and Q is the product of their Möbius functions”

**Sources:**

- [Gian-Carlo Rota, On the foundations of combinatorial theory I. Theory of Möbius functions (1964)](https://doi.org/10.1007/bf00531932)

### Generic minors detect transversal independence

**Remember:** A transversal matroid's independent sets match into distinct allowed slots, and its generic matrix puts a distinct variable in each allowed slot-element entry and zero elsewhere.

*True by definition.* MSC 05B35 (Combinatorial aspects of matroids and geometric lattices), 05D15. arXiv math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A transversal matroid has a finite list of slots, and each element is allowed in some of them. A set is independent when its elements can be matched to distinct allowed slots. Its generic matrix has rows for slots and columns for elements, with its own variable in each allowed position and zero elsewhere.

**Problem.** Every transversal matroid is representable over every sufficiently large field. That is, there are column vectors, one per element, whose linearly independent sets are exactly the independent sets.

**How the definition helps.** Each matching of a set of columns to rows contributes its own monomial, with coefficient ±1, to a square minor of the generic matrix (our own). So a set is independent exactly when some square minor on its columns is a nonzero polynomial (our own). Over a field larger than the total degree of the product of all nonzero minors, some choice of values keeps them all nonzero.

**Paper or page:** [A theory of q-transversals](https://arxiv.org/abs/2503.12201v1). It says: “Transversal matroids are representable over all sufficiently large fields. Thus they are representable over fields of every characteristic.”

**Sources:** none listed.

### In a pregeometry, the exchange condition makes dimension well defined

**Remember:** A pregeometry has finite-subset closure cl with exchange: a ∈ cl(A ∪ {b}) ∖ cl(A) forces b ∈ cl(A ∪ {a}), and bases of Y span Y with no member in the others' closure.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 05B35 (Combinatorial aspects of matroids and geometric lattices), 03C45. arXiv math.LO, math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A pregeometry is a set with a closure operator cl of finite character: if a ∈ cl(A), then a ∈ cl(F) for some finite F ⊆ A. It also satisfies exchange: if a ∈ cl(A ∪ {b}) but a ∉ cl(A), then b ∈ cl(A ∪ {a}). A basis of a set Y is a subset B of Y with Y ⊆ cl(B) in which no element lies in the closure of the others.

**Problem.** In any pregeometry, all bases of a set have the same cardinality. So vector spaces, algebraically closed fields and strongly minimal sets all get a well-defined dimension.

**How the definition helps.** Exchange lets one swap an element of one basis for an element of another, as in linear algebra, so the basis exchange theorem gives equal cardinalities (our own explanation). Linear span, field-theoretic algebraic closure, and model-theoretic algebraic closure on a strongly minimal set all satisfy exchange.

**nLab:** [geometric stability theory](https://ncatlab.org/nlab/show/geometric+stability+theory). It says: “An independent set A said to be a basis for Y ∈ P X if Y ⊆ cl(A). All bases of Y have the same cardinality, called the dimension of Y.”

**Sources:**

- [J. T. Baldwin, A. H. Lachlan, On strongly minimal sets, Journal of Symbolic Logic 36 (1971) 79–96](https://doi.org/10.2307/2271517)

### Maximizing faces select matroid bases

**Remember:** A matroid's base polytope is the convex hull of its bases' indicator vectors.

*True by definition.* MSC 05B35 (Combinatorial aspects of matroids and geometric lattices). arXiv math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The base polytope of a matroid is the convex hull of the indicator vectors of its bases.

**Problem.** The maximum-weight bases of any finite matroid form the bases of a matroid on the same ground set.

**How the definition helps.** The face where a linear weight is largest has the maximum-weight bases as vertices, and its edges are edges of the base polytope (our own). Every edge of a base polytope is parallel to a difference eᵢ − eⱼ of coordinate vectors, so the edges of the face are too. The Gelfand–Goresky–MacPherson–Serganova theorem says this edge rule characterizes matroid base polytopes among polytopes with 0/1 vertices (our own). So the face is the base polytope of a matroid, whose bases are the maximum-weight bases (our own).

**Wikipedia:** [Matroid polytope](https://en.wikipedia.org/wiki/Matroid_polytope). It says: “Every edge of a matroid polytope Pₘ is a parallel translate of eᵢ−eⱼ for some i,j∈E”

**Sources:**

- [I. M. Gelfand, R. M. Goresky, R. D. MacPherson and V. V. Serganova, Combinatorial geometries, convex polyhedra, and Schubert cells (1987)](https://doi.org/10.1016/0001-8708(87)90059-4)

### Minkowski sums of generalized polymatroids are given by summing their bounds

**Remember:** A generalized polymatroid keeps each subset Z's sum in \[p(Z), b(Z)\] for a paramodular pair: supermodular p and submodular b vanishing at ∅ with b(X) − p(Y) ≥ b(X∖Y) − p(Y∖X).

*Makes the theorem clean to state or prove.* MSC 05B35 (Combinatorial aspects of matroids and geometric lattices), 90C27. arXiv math.OC, math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function b on subsets of a finite set is submodular if always b(X) + b(Y) ≥ b(X ∩ Y) + b(X ∪ Y), and supermodular if the reverse holds. A paramodular pair is a supermodular p and a submodular b, both zero at ∅, with b(X) − p(Y) ≥ b(X∖Y) − p(Y∖X) for all X and Y. Its generalized polymatroid is the set of vectors whose coordinate sum over each subset Z lies between p(Z) and b(Z).

**Problem.** For finitely many paramodular pairs (pⁱ, bⁱ) on one finite set, the Minkowski sum of their generalized polymatroids is the generalized polymatroid of (Σpⁱ, Σbⁱ). The Minkowski sum is the set of all sums of one vector from each.

**How the definition helps.** Adding feasible vectors adds their subset sums, so the summed bounds give one inclusion (our own explanation). Frank’s generalized polymatroid sum theorem gives the reverse inclusion by decomposing each feasible vector for the summed bounds.

**Paper or page:** [Integrating Aggregated Electric Vehicle Flexibilities in Unit Commitment Models using Submodular Optimization](https://arxiv.org/abs/2511.11191v1). It says: “In particular, g-polymatroids are stable by Minkowski sum.”

**Sources:**

- [Hélène Arvis, Olivier Beaude, Nicolas Gast, Stéphane Gaubert, Bruno Gaujal, Integrating Aggregated Electric Vehicle Flexibilities in Unit Commitment Models using Submodular Optimization, arXiv:2511.11191v1 (2025)](https://arxiv.org/abs/2511.11191v1)
- [András Frank, Generalized polymatroids (1984)](https://doi.org/10.1016/b978-0-444-86893-0.50021-8)

### Rank axioms make the contraction formula define a matroid

**Remember:** A matroid rank on finite E assigns integers 0 ≤ r(A) ≤ \|A\| that are monotone, A ⊆ B implies r(A) ≤ r(B), and submodular, r(A ∪ B) + r(A ∩ B) ≤ r(A) + r(B).

*True by definition.* MSC 05B35 (Combinatorial aspects of matroids and geometric lattices). arXiv math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A matroid rank on a finite set E assigns each A ⊆ E an integer r(A) with 0 ≤ r(A) ≤ \|A\|. For all subsets A and B, the inclusion A ⊆ B implies r(A) ≤ r(B), and r(A ∪ B) + r(A ∩ B) ≤ r(A) + r(B).

**Problem.** Let r be a matroid rank on E and let T be a subset of E. Then r′(A) = r(A ∪ T) − r(T) is a matroid rank on E ∖ T, called the contraction by T.

**How the definition helps.** Each rank axiom for r′ is the same axiom for r applied to sets enlarged by T (our own proof). Monotonicity gives 0 ≤ r′(A) ≤ r′(B) for A ⊆ B, and submodularity for A ∪ T and B ∪ T gives submodularity of r′. Submodularity for the disjoint sets A and T gives r′(A) ≤ r(A) ≤ \|A\|.

**Wikipedia:** [Matroid](https://en.wikipedia.org/wiki/Matroid). It says: “If T is a subset of E, the contraction of M by T, written M/T, is the matroid on the underlying set E − T whose rank function is r′(A) = r(A ∪ T) − r(T).”

**Sources:**

- [H. Whitney, On the abstract properties of linear dependence, American Journal of Mathematics 57 (1935)](https://doi.org/10.2307/2371182)

### Rank separators show that matroid duality preserves connectedness

**Remember:** A separator of a finite matroid on E is a subset S with r(S) + r(E ∖ S) = r(E), and the matroid is connected when only ∅ and E are separators.

*True by definition.* MSC 05B35 (Combinatorial aspects of matroids and geometric lattices). arXiv math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A separator of a finite matroid with rank r on E is a subset S satisfying r(S) + r(E ∖ S) = r(E). The matroid is connected if every separator is ∅ or E.

**Problem.** A finite nonempty matroid is connected if and only if its dual is connected. The dual has the complements of the original maximal independent sets as its maximal independent sets.

**How the definition helps.** A separator is defined by a rank equation that duality leaves unchanged. The dual rank is r\*(S) = \|S\| − r(E) + r(E ∖ S), so r\*(S) + r\*(E ∖ S) − r\*(E) equals r(S) + r(E ∖ S) − r(E) (our own substitution). So a matroid and its dual have the same separators.

**Wikipedia:** [Matroid](https://en.wikipedia.org/wiki/Matroid). It says: “A separator of M is a subset S of E such that r(S) + r(E−S) = r(M).”

**Sources:** none listed.

### Rank sums make Tutte duality a swap of variables

**Remember:** The Tutte polynomial of a finite matroid on E with rank r sums (x − 1)<sup>(r(E) − r(S))</sup>(y − 1)<sup>(\|S\| − r(S))</sup> over all subsets S ⊆ E.

*True by definition.* MSC 05B35 (Combinatorial aspects of matroids and geometric lattices), 05C31. arXiv math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a finite matroid on E with rank r, assign each subset S the term (x − 1)<sup>(r(E) − r(S))</sup>(y − 1)<sup>(\|S\| − r(S))</sup>. The Tutte polynomial is the sum of these terms.

**Problem.** The Tutte polynomial of the dual matroid is the original polynomial with x and y swapped. The dual matroid has the complements of the original bases as its bases.

**How the definition helps.** Matching each subset S in the dual with its complement E ∖ S swaps the two exponents (our own). The dual rank is r\*(S) = \|S\| − r(E) + r(E ∖ S). It gives r\*(E) − r\*(S) = \|E ∖ S\| − r(E ∖ S) and \|S\| − r\*(S) = r(E) − r(E ∖ S) (our own).

**Wikipedia:** [Matroid](https://en.wikipedia.org/wiki/Matroid), [Tutte polynomial](https://en.wikipedia.org/wiki/Tutte_polynomial). It says: “The rank function of the dual is r\*(S) = \|S\| − r(M) + r(E∖S).”

**Sources:**

- [H. H. Crapo, The Tutte polynomial, Aequationes Mathematicae 3 (1969) 211–229](https://doi.org/10.1007/BF01817442)

### Spanning complements identify the dual of a cycle matroid

**Remember:** In a connected graph, acyclic edge sets are cycle-matroid independent, minimal disconnecting sets are bond circuits, and dual independent sets have basis-containing complements.

*True by definition. Confidence: medium.* MSC 05B35 (Combinatorial aspects of matroids and geometric lattices), 05C40. arXiv math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The cycle matroid of a connected graph has the edge sets with no cycle as its independent sets. The bond matroid has the minimal disconnecting edge sets as its circuits, which are its minimal dependent sets. In the dual of a matroid, a set is independent exactly when its complement contains a basis.

**Problem.** The bond matroid of a finite connected graph is the dual of the cycle matroid.

**How the definition helps.** An edge set contains a basis of the cycle matroid, which is a spanning tree, exactly when it connects the graph. So a set is independent in the dual exactly when removing it leaves the graph connected (our own). The minimal dependent sets of the dual are then the minimal disconnecting edge sets, which are the circuits of the bond matroid (our own).

**Wikipedia:** [Matroid](https://en.wikipedia.org/wiki/Matroid). It says: “A set is independent in M\* if and only if its complement spans M.”

**Sources:** none listed.

### Subset sums make the characteristic polynomial a Tutte evaluation

**Remember:** On a finite loopless matroid with rank r, summing (−1)<sup>\|S\|</sup> λ<sup>(r(E) − r(S))</sup> over S ⊆ E gives the characteristic polynomial, while (x − 1)<sup>(r(E) − r(S))</sup>(y − 1)<sup>(\|S\| − r(S))</sup> gives T(x, y).

*True by definition.* MSC 05B35 (Combinatorial aspects of matroids and geometric lattices), 05C31. arXiv math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let r(S) be the rank of a subset S of a finite loopless matroid on E, the size of a largest independent subset of S. The characteristic polynomial sums (−1)<sup>\|S\|</sup> λ<sup>(r(E) − r(S))</sup> over all subsets S of E. The Tutte polynomial T(x, y) sums (x − 1)<sup>(r(E) − r(S))</sup> (y − 1)<sup>(\|S\| − r(S))</sup> over the same subsets.

**Problem.** The characteristic polynomial is T(1 − λ, 0) multiplied by (−1) to the power r(E), where T is the Tutte polynomial.

**How the definition helps.** Both polynomials are sums over the same subsets, so they can be matched term by term (our own). The Tutte term (x − 1)<sup>(r(E) − r(S))</sup> (y − 1)<sup>(\|S\| − r(S))</sup> becomes (−1)<sup>(r(E) + \|S\|)</sup> λ<sup>(r(E) − r(S))</sup> at x = 1 − λ, y = 0 (our own). The real work is to show that this subset sum agrees with the usual formula over flats, by Möbius inversion (our own).

**Wikipedia:** [Matroid](https://en.wikipedia.org/wiki/Matroid). It says: “From this definition it is easy to see that the characteristic polynomial is, up to a simple factor, an evaluation of T<sub>M</sub>, specifically, p<sub>M</sub>(λ) = (−1)<sup>r(M)</sup> T<sub>M</sub>(1−λ,0).”

**Sources:**

- [G.-C. Rota, On the foundations of combinatorial theory I. Theory of Möbius functions, Z. Wahrscheinlichkeitstheorie verw. Gebiete 2 (1964) 340–368](https://doi.org/10.1007/BF00531932)

### Ribbon graphs with edge lengths cut the moduli space of curves into cells

**Remember:** A ribbon graph is a graph with a cyclic order of the half-edges at each vertex, and its faces are the boundary circles of the thickened graph.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory), 32G15, 57M15. arXiv math.GT, math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A ribbon graph is a finite connected graph, with loops and multiple edges allowed, and a cyclic order of the half-edges at each vertex. Thickening vertices to discs and edges to untwisted bands, in the cyclic order, gives an oriented surface whose boundary circles are the faces. In terms of half-edges, a face is a cycle of the rule: cross the edge to its other half-edge, then move to the next half-edge in the cyclic order. Gluing a disc to each face gives a closed surface of genus g with V − E + F = 2 − 2g.

**Problem.** Let g ≥ 0 and n ≥ 1 with 2g − 2 + n &gt; 0. Take the ribbon graphs of genus g with n numbered faces and at least three half-edges at every vertex. Each gives a cell of positive edge lengths, divided by the automorphisms of the graph, and cells are glued where edges with no cycle shrink to length 0. This space is homeomorphic to M<sub>g,n</sub> × (0, ∞)ⁿ, where M<sub>g,n</sub> is the moduli space of Riemann surfaces of genus g with n marked points (Harer, Mumford, Thurston, Penner).

**How the definition helps.** The genus is a count of cycles. Join two vertices by three edges. With the same cyclic order at both vertices the rule has one cycle of length 6, so 2 − 3 + 1 = 2 − 2g gives g = 1. With opposite orders it has three cycles, and g = 0 (our own check). A graph with three half-edges at every vertex has 6g − 6 + 3n edges, the real dimension of M<sub>g,n</sub> plus n (our own count). The work is the map from surfaces to graphs, by Strebel's quadratic differentials or by hyperbolic geometry (our own summary).

**Wikipedia:** [Ribbon graph](https://en.wikipedia.org/wiki/Ribbon_graph). It says: “In the other direction, from a ribbon graph one may find the faces of its corresponding embedding as the components of the boundary of the topological surface formed by the ribbon graph.”

**Sources:**

- [M. Kontsevich, Intersection theory on the moduli space of curves and the matrix Airy function, Communications in Mathematical Physics 147 (1992), 1–23](https://doi.org/10.1007/BF02099526)
- [J. L. Harer, The virtual cohomological dimension of the mapping class group of an orientable surface, Inventiones Mathematicae 84 (1986), 157–176](https://doi.org/10.1007/BF01388737)

### Rooted maps have no automorphisms, so they are easy to count

**Remember:** A connected map has darts linked transitively by a vertex permutation and fixed-point-free edge involution; rooted automorphisms commute with both and fix the marked root dart.

*True by definition.* MSC 05C10 (Planar graphs; geometric and topological aspects of graph theory), 05C30, 05A15. arXiv math.CO. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A connected map is a set of darts (half-edges) with two permutations that together reach every dart from any one. One permutation turns darts around vertices, and a fixed-point-free involution pairs darts into edges. A rooted map marks one dart, the root, and its automorphisms are the dart bijections that commute with both permutations and fix the root.

**Problem.** A rooted map has no automorphism other than the identity. So rooted maps, such as rooted triangulations of the plane, can be counted with no correction for symmetry.

**How the definition helps.** An automorphism commutes with both permutations and fixes the root, so it fixes every image of the root under them. Connectedness makes every dart such an image, so the automorphism is the identity.

**nLab:** [combinatorial map](https://ncatlab.org/nlab/show/combinatorial+map). It says: “Later I realized that the distinguishing feature and the great advantage of rooted maps is that they have no symmetry. Automorphisms seem to complicate enumerative problems.”

**Sources:**

- [W. T. Tutte, A Census of Planar Triangulations, Canadian Journal of Mathematics 14 (1962)](https://doi.org/10.4153/CJM-1962-002-9)
- [W. T. Tutte, A Census of Planar Maps, Canadian Journal of Mathematics (1963)](https://doi.org/10.4153/CJM-1963-029-x)

### The unique median definition makes retracts of median graphs median

**Remember:** A median graph is connected so every triple of vertices has a unique common shortest-path vertex, and a retract is the image of a self-homomorphism fixing its own image.

*True by definition.* MSC 05C12 (Distance in graphs), 05C60. arXiv math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A median graph is a connected graph in which every three vertices a, b, c have exactly one median m(a,b,c): a vertex that lies on a shortest path between each two of them. A retraction of a graph G is a graph homomorphism φ from G to itself with φ(v) = v for every vertex v of the image, and the image φ(G) is called a retract of G.

**Problem.** Every retract of a median graph is a median graph. In particular, every retract of a hypercube graph is a median graph.

**How the definition helps.** A retraction φ does not increase distances and fixes the retract, so distances in the retract equal those in G, and φ maps the median m(a,b,c) of three vertices of the retract to a vertex that again lies on a shortest path between each two of them. Because medians in G are unique, φ(m(a,b,c)) = m(a,b,c), so the median lies in the retract and is the only median there. The deep statement is the converse, Bandelt's theorem that every median graph is a retract of a hypercube.

**Wikipedia:** [Median graph](https://en.wikipedia.org/wiki/Median_graph). It says: “Therefore, φ(G) contains medians of all triples of its vertices, and must also be a median graph.”

**Sources:**

- [H.-J. Bandelt, Retracts of hypercubes, Journal of Graph Theory 8 (1984), 501–510](https://doi.org/10.1002/jgt.3190080407)

### Requiring perfection in every induced subgraph keeps complements perfect

**Remember:** A finite simple graph is perfect if every induced subgraph has its chromatic number equal to its clique number.

*Makes the theorem clean to state or prove.* MSC 05C17 (Perfect graphs). arXiv math.CO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A finite simple graph is perfect if every induced subgraph has chromatic number (fewest colours needed) equal to clique number (most pairwise adjacent vertices).

**Problem.** The complement of a perfect graph, which has an edge exactly where the graph has none, is again perfect.

**How the definition helps.** Complementation commutes with taking induced subgraphs, so the hereditary condition can be tested in the same way on both sides (our own); Lovász's perfect graph theorem proves the equivalence. The word every is needed: a disjoint triangle and five-cycle have both numbers three, but their complement has clique number three and needs four colours (our own).

**Wikipedia:** [Perfect graph](https://en.wikipedia.org/wiki/Perfect_graph). It says: “A graph is perfect when these numbers are equal, and remain equal after the deletion of arbitrary subsets of vertices.”

**Sources:**

- [L. Lovász, Normal hypergraphs and the perfect graph conjecture, Discrete Mathematics 2 (1972) 253–267](https://doi.org/10.1016/0012-365X(72)90006-4)

### Quasi-transitive orientations are enough to find transitive ones

**Remember:** An orientation of a simple graph is quasi-transitive if every path a→b→c has an edge between a and c in either direction, and transitive if it always points a→c.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 05C20 (Directed graphs (digraphs), tournaments), 06A07. arXiv math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An orientation of a simple graph is quasi-transitive if every directed path a→b→c has an edge between a and c, in either direction. It is transitive if that edge always points from a to c.

**Problem.** Ghouila-Houri's theorem says that a graph has a quasi-transitive orientation exactly when it has a transitive orientation.

**How the definition helps.** Both conditions test the same two-edge paths, and Ghouila-Houri's theorem builds a transitive orientation from any quasi-transitive one (our own wording). For one fixed orientation the conditions differ: a directed triangle is quasi-transitive but not transitive (our own).

**Paper or page:** [Extending Ghouila-Houri's Characterization of Comparability Graphs to Temporal Graphs](https://arxiv.org/abs/2510.06849). It says: “A fundamental result presented by Ghouila-Houri guarantees that any static graph admitting a quasi-transitive orientation also admits a transitive orientation.”

**Sources:**

- [Pierre Charbit, Michel Habib, Amalia Sorondo, Extending Ghouila-Houri's Characterization of Comparability Graphs to Temporal Graphs, arXiv:2510.06849 (2025)](https://arxiv.org/abs/2510.06849)

### Flows with values in a group shorten the six-flow theorem

**Remember:** A flow on an oriented finite graph gives edges abelian-group values balancing vertex inflow and outflow, nowhere-zero if never 0, and an integer k-flow when integers lie in (−k, k).

*Makes the theorem clean to state or prove.* MSC 05C21 (Flows in graphs). arXiv math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A flow on an oriented finite graph gives each edge a value in an abelian group, such as ℤ₂ × ℤ₃, so that inflow equals outflow at every vertex. It is nowhere-zero if no edge gets zero, and an integer k-flow uses integers strictly between −k and k.

**Problem.** Every bridgeless finite graph, one with no edge whose removal increases the number of components, has a nowhere-zero integer 6-flow.

**How the definition helps.** Group values let one prove the theorem for the group ℤ₂ × ℤ₃, which has six elements: Seymour shows that every bridgeless graph has a nowhere-zero ℤ₂ × ℤ₃-flow. Tutte's theorem, that a nowhere-zero M-flow exists exactly when a nowhere-zero integer \|M\|-flow exists, turns this into an integer 6-flow.

**Wikipedia:** [https://en.wikipedia.org/wiki/Nowhere-zero<sub>flow</sub>](https://en.wikipedia.org/wiki/https%3A//en.wikipedia.org/wiki/Nowhere-zero_flow). It says: “(Tutte 1950) A graph G has an M-flow if and only if it has a \|M\|-flow.”

**Paper or page:** [A short proof of Seymour's 6-flow theorem](https://arxiv.org/abs/2307.04768). It says: “Every 2-edge-connected digraph has a nowhere-zero ℤ₂ × ℤ₃-flow.”

**Sources:**

- [Matt DeVos, Kathryn Nurse, A short proof of Seymour's 6-flow theorem, arXiv:2307.04768 (2023)](https://arxiv.org/abs/2307.04768)

### A subset sum makes the Tutte polynomial well defined

**Remember:** The Tutte polynomial of a finite graph (V, E) sums (x − 1)<sup>(k(A) − k(E))</sup> (y − 1)<sup>(k(A) + \|A\| − \|V\|)</sup> over all edge subsets A, where k(A) counts components of (V, A).

*True by definition.* MSC 05C31 (Graph polynomials). arXiv math.CO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For an edge subset A of a finite graph (V,E), let k(A) count the components of the graph (V,A). The Tutte polynomial is the sum over all edge subsets A of (x − 1)<sup>(k(A) − k(E))</sup> (y − 1)<sup>(k(A) + \|A\| − \|V\|)</sup>.

**Problem.** The Tutte polynomial is a polynomial in x and y that does not depend on any order of the edges.

**How the definition helps.** The sum uses no order of the edges, so its value cannot depend on one, and it is a polynomial because both exponents are nonnegative. Adding edges can only merge components, and A needs at least \|V\| − k(A) edges to form its components (our own). Starting from the deletion–contraction recursion instead, one must show that every order of edges gives the same result.

**Wikipedia:** [Tutte polynomial](https://en.wikipedia.org/wiki/Tutte_polynomial). It says: “In this definition it is clear that T<sub>G</sub> is well-defined and a polynomial in x and y.”

**Sources:**

- [W. T. Tutte, A contribution to the theory of chromatic polynomials, Canadian Journal of Mathematics 6 (1954) 80–91](https://doi.org/10.4153/CJM-1954-010-9)
- [H. H. Crapo, The Tutte polynomial, Aequationes Mathematicae 3 (1969) 211–229](https://doi.org/10.1007/BF01817442)

### Acyclic orientations reveal chromatic reciprocity

**Remember:** An acyclic orientation of a finite simple graph directs every edge with no directed cycle; a proper colouring by 1 to k induces one by pointing each edge toward its higher colour.

*Makes the theorem clean to state or prove.* MSC 05C31 (Graph polynomials), 06A07. arXiv math.CO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An acyclic orientation of a finite simple graph directs each edge so that no directed cycle arises. A proper colouring by 1 to k gives one: direct each edge toward its higher colour.

**Problem.** Let χ be the chromatic polynomial of a finite simple graph on n vertices, and let k be a positive integer. Then (−1)ⁿχ(−k) counts pairs of an acyclic orientation and a labeling by 1 to k that weakly increases along every arrow.

**How the definition helps.** Each proper colouring by 1 to k strictly increases along the arrows of exactly one acyclic orientation, so χ(k) counts such pairs. For one orientation, these labelings are the strictly order-preserving maps from a poset to 1, …, k (our own). Order-polynomial reciprocity turns the value at −k of their counting polynomial into (−1)ⁿ times the number of weakly order-preserving maps (our own). Summing over orientations gives the result, and these weak labelings need not be proper colourings (our own).

**Paper or page:** [q-Chromatic polynomials](https://arxiv.org/abs/2403.19573v1). It says: “where the sum is over all pairs of an n-coloring c and a compatible acyclic orientation ρ.”

**Sources:**

- [q-Chromatic polynomials](https://arxiv.org/abs/2403.19573v1)

### Allowing a few irregular pairs makes Szemerédi's regularity lemma true

**Remember:** A pair A, B is ε-regular if ≥ ε-fraction subsets stay within ε of its edge density, and an ε-regular partition keeps part sizes within 1 with at most an ε-fraction of pairs irregular.

*Makes the theorem clean to state or prove.* MSC 05C35 (Extremal problems in graph theory), 05C75. arXiv math.CO. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The density of two disjoint vertex sets is the number of edges between them divided by the product of their sizes. The pair A, B is ε-regular if all X ⊆ A, Y ⊆ B with \|X\| ≥ ε\|A\|, \|Y\| ≥ ε\|B\| have density within ε of that of A, B. An ε-regular partition has part sizes differing by at most one and lets up to ε times the number of part pairs be irregular.

**Problem.** For every ε &gt; 0 and every positive integer m there is a number M with this property. Every graph with at least M vertices has an ε-regular partition into k parts, for some k with m ≤ k ≤ M.

**How the definition helps.** Allowing an ε fraction of irregular pairs is what makes a bound on the number of parts possible at all (our own explanation). Half graphs need some irregular pairs in every partition into boundedly many parts. Szemerédi's regularity lemma then supplies the bound M.

**Wikipedia:** [Szemerédi regularity lemma](https://en.wikipedia.org/wiki/Szemer%C3%A9di_regularity_lemma). It says: “However, some graphs, such as the half graphs, require many pairs of partitions (but a small fraction of all pairs) to be irregular.”

**Sources:**

- [D. Conlon and J. Fox, Bounds for graph regularity and removal lemmas, Geometric and Functional Analysis 22 (2012) 1191–1256](https://doi.org/10.1007/s00039-012-0171-x)

### Cut norms control graph densities

**Remember:** A graphon is symmetric measurable \[0,1\]² → \[0,1\], cut norm maximizes \|∫<sub>S×T</sub>(U − W)\| over measurable rectangles, and t(F, W) averages W's edge products at uniform \[0,1\] vertex labels.

*Rules out counterexamples.* MSC 05C35 (Extremal problems in graph theory), 05C80. arXiv math.CO. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A graphon is a symmetric measurable function from \[0,1\]² to \[0,1\]. The cut norm of U − W is the largest absolute value of its integral over a measurable rectangle S × T. The density t(F,W) gives the vertices of F independent uniform labels in \[0,1\] and averages the product of W over the edges of F.

**Problem.** Let F be a finite simple graph with e edges, and let U and W be graphons. Then \|t(F,U) − t(F,W)\| is at most e times the cut norm of U − W.

**How the definition helps.** Change U to W one edge factor at a time; with the other labels fixed, each change is an integral of U − W against a(x)b(y), with a and b valued in \[0,1\] (our own). Writing a and b as averages of indicators of their level sets bounds each change by the cut norm, so e changes give the bound (our own). Edge density alone fails: the constant one-half graphon and the balanced complete bipartite graphon differ in triangle density (our own).

**Paper or page:** [Prominent examples of flip processes](https://arxiv.org/abs/2206.03884v1). It says: “Suppose that we have a graph F of order k and two graphons U and W. Then we have \|t(F,U) − t(F,W)\| ≤ (k choose 2)d□(U, W).”

**Sources:** none listed.

### A matrix quotient makes the sandpile group order a determinant

**Remember:** With a sink in a finite connected loopless graph, the sandpile group is non-sink integer vectors modulo the integer column span of Δ′, degree minus adjacency minus sink row and column.

*True by definition.* MSC 05C50 (Graphs and linear algebra (matrices, eigenvalues, etc.)), 05C57. arXiv math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Fix a sink vertex in a finite connected loopless graph. The reduced Laplacian Δ′ is the degree matrix minus the adjacency matrix, with the sink row and column removed. The sandpile group is the group of integer vectors indexed by the other vertices, modulo the integer span of the columns of Δ′.

**Problem.** The sandpile group has order det Δ′, which is the number of spanning trees of the graph.

**How the definition helps.** A full-rank integer lattice has index equal to the absolute value of its basis determinant, so the group has order \|det Δ′\| (our own). The matrix-tree theorem says det Δ′ is the number of spanning trees, so it is positive. With the other definition, by recurrent sandpile states, the work is to prove that these states form a group isomorphic to this quotient.

**Wikipedia:** [Abelian sandpile model](https://en.wikipedia.org/wiki/Abelian_sandpile_model). It says: “Given the isomorphisms stated above, the order of the sandpile group is the determinant of Δ′, which by the matrix tree theorem is the number of spanning trees of the graph.”

**Paper or page:** [The critical group of a combinatorial map](https://arxiv.org/abs/2308.13342v2). It says: “Let G be a connected, loopless, abstract graph. Then the order of its critical group K(G) is the number of spanning trees of G.”

**Sources:**

- [D. Dhar, Self-organized critical state of sandpile automaton models, Physical Review Letters 64 (1990) 1613–1616](https://doi.org/10.1103/PhysRevLett.64.1613)

### Directed edges turn cycle products into determinants

**Remember:** A finite simple graph's edge matrix sets M(e, f) = 1 when f follows e without reversing e, and a prime cycle is a closed walk never reversing even on closing, not a repeat, up to start.

*True by definition.* MSC 05C50 (Graphs and linear algebra (matrices, eigenvalues, etc.)), 05C30. arXiv math.CO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The edge matrix M of a finite simple graph is indexed by its directed edges. Its entry M(e,f) is 1 when f starts where e ends and is not the reverse of e, else 0. A prime cycle is a closed walk that never reverses an edge, even on closing, and is not a shorter walk repeated, taken up to its starting point.

**Problem.** The Ihara zeta function is the product of 1/(1 − t<sup>ℓ</sup>) over all prime cycles, where ℓ is the length of the cycle. Its reciprocal equals det(I − tM).

**How the definition helps.** Because M forbids reversal at each step, tr Mᵐ counts the closed walks of length m that never reverse an edge, each with a marked start (our own). Then log det(I − tM)⁻¹ is the sum of tr(Mᵐ)tᵐ/m over m ≥ 1 (our own). Grouping the walks by their prime cycle turns this sum into the logarithm of the zeta product (our own).

**Paper or page:** [On the double covers of a line graph](https://arxiv.org/abs/2202.04756v2). It says: “Let M be the edge adjacency matrix of a graph X. Then ζₓ(u)⁻¹ = det(I−Mu).”

**Sources:** none listed.

### Extension axioms give the zero-one law for random finite graphs

**Remember:** The k-extension axiom requires that for any disjoint vertex sets U, V with \|U\| + \|V\| ≤ k, some vertex outside both joins every vertex in U and none in V.

*Makes the theorem clean to state or prove.* MSC 05C63 (Infinite graphs), 03C13, 05C80. arXiv math.CO, math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The k-extension axiom concerns disjoint vertex sets U and V with at most k vertices in total. It says that some vertex outside both is adjacent to every vertex of U and to none of V.

**Problem.** For every first-order sentence, the probability that a uniformly random graph on n vertices satisfies it tends to 0 or to 1 as n grows. This is the zero-one law of Glebskii and coauthors and of Fagin.

**How the definition helps.** All extension axioms together have one countable model, the Rado graph, so they form a complete theory (our own). By compactness, each first-order sentence or its negation follows from a single k-extension axiom, since the k-extension axiom implies those for smaller k. Each fixed k-extension axiom holds with probability tending to one, so the sentence has probability tending to 1 or to 0.

**Wikipedia:** [Rado graph](https://en.wikipedia.org/wiki/Rado_graph). It says: “The first-order logic sentences that are true of the Rado graph are also true of almost all random finite graphs, and the sentences that are false for the Rado graph are also false for almost all finite graphs.”

**Sources:**

- [R. Fagin, Probabilities on finite models, The Journal of Symbolic Logic 41 (1976) 50–58](https://doi.org/10.2307/2272945)

### The extension property makes every countable graph embed in the random graph

**Remember:** The Rado graph is the unique countably infinite simple graph where for any disjoint finite vertex sets U, V, some vertex outside both joins all of U and none of V.

*True by definition.* MSC 05C63 (Infinite graphs), 03C15, 05C80. arXiv math.CO, math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Rado graph is the countably infinite simple graph, unique up to isomorphism, with the extension property. For all disjoint finite vertex sets U,V, some vertex outside both is adjacent to every member of U and none of V.

**Problem.** Every countable simple graph is isomorphic to an induced subgraph of the Rado graph. An induced subgraph keeps exactly the edges between its chosen vertices.

**How the definition helps.** The extension property lets each new vertex find an image with exactly the right adjacencies to the earlier images (our own). Enumerate the graph to embed. For the next vertex, take U as the images of its earlier neighbours and V as the images of its earlier non-neighbours.

**nLab:** [countable random graph](https://ncatlab.org/nlab/show/countable+random+graph). It says: “there exists a vertex not in either subset which is connected to all the points in one subset and disconnected from the other.”

**Sources:** none listed.

### Decision diagrams turn coloring into flow

**Remember:** An exact decision diagram is a finite acyclic digraph whose start-to-end paths test vertices once to give independent sets; fractional colouring weights them ≥ 0 covering vertices ≥ 1.

*True by definition.* MSC 05C72 (Fractional graph theory, fuzzy graph theory), 05C85. arXiv cs.DS, cs.DM. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An exact decision diagram for the independent sets of a graph is a finite acyclic directed graph whose start-to-end paths correspond to the independent sets. Each path tests each vertex once and takes that vertex's inclusion edge exactly when the vertex lies in its set. A fractional colouring gives nonnegative weights to independent sets so that each vertex is covered by total weight at least one.

**Problem.** The least total weight of a fractional colouring equals the least value of a start-to-end flow sending at least one unit in total through each vertex's inclusion edges.

**How the definition helps.** Paths and independent sets correspond, so weights on sets and flows along paths carry the same data (our own explanation). A set's weight sent along its path gives a feasible flow of equal value. Conversely, the flow decomposition theorem splits any feasible flow into weighted paths, which are weights on independent sets.

**Paper or page:** [Fractional Chromatic Numbers from Exact Decision Diagrams](https://arxiv.org/abs/2411.03003v1). It says: “Then the linear relaxation $(F')$ is equivalent to (\\ref{VCLP}).”

**Sources:**

- [Fractional Chromatic Numbers from Exact Decision Diagrams](https://arxiv.org/abs/2411.03003v1)

### The exponential graph turns Hedetniemi's conjecture into a question about one graph

**Remember:** The exponential graph Kᴳ has vertex maps V(G) → V(K) joined when uv ∈ E(G) forces f(u)g(v), f(v)g(u) ∈ E(K), while G × H joins pairs adjacent in both coordinates.

*Makes the theorem clean to state or prove.* MSC 05C76 (Graph operations (line graphs, products, etc.)), 05C15, 05C60. arXiv math.CO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The exponential graph Kᴳ has the functions from V(G) to V(K) as vertices. Functions f, g are adjacent when f(u) and g(v) are adjacent in K for every edge uv of G, in both orders. The product G × H joins two pairs of vertices exactly when they are adjacent in both coordinates.

**Problem.** Suppose a finite graph G is not k-colourable, and let Kₖ be the complete graph on k vertices. Then every graph H with G × H k-colourable is itself k-colourable exactly when the exponential graph Kₖᴳ is k-colourable.

**How the definition helps.** A k-colouring c of G × H is an edge-preserving map to Kₖ, and it becomes the map sending h to the function g ↦ c(g,h) (our own). The adjacency rule says exactly that this map from H to Kₖᴳ preserves edges, and the step reverses (our own). So a k-colouring of Kₖᴳ gives one of every such H. Conversely Kₖᴳ is itself such an H, because its identity map gives a k-colouring of G × Kₖᴳ.

**Wikipedia:** [https://en.wikipedia.org/wiki/Hedetniemi%27s<sub>conjecture</sub>](https://en.wikipedia.org/wiki/https%3A//en.wikipedia.org/wiki/Hedetniemi%2527s_conjecture). It says: “In other words, Hedetniemi's conjecture can be seen as a statement on exponential graphs: for every integer k, the graph Kₖᴳ is either k-colorable, or it contains a loop (meaning G is k-colorable).”

**Paper or page:** [A survey on Hedetniemi's conjecture](https://arxiv.org/abs/2502.16078). It says: “For any graphs G,H,K, G × H → K if and only if H → Kᴳ.”

**Sources:**

- [Xuding Zhu, A survey on Hedetniemi's conjecture, arXiv:2502.16078 (2025)](https://arxiv.org/abs/2502.16078)

### Graphons complete the space of graphs, so graph sequences have limits

**Remember:** Graphons are symmetric measurable maps \[0,1\]² → \[0,1\], lifting graphs via equal squares, and cut distance is the infimum over measure-preserving relabelings of max rectangle \|∫(U − W)\|.

*Makes the theorem clean to state or prove.* MSC 05C80 (Random graphs (graph-theoretic aspects)), 05C35. arXiv math.CO, math.PR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A graphon is a symmetric measurable function from \[0,1\]² to \[0,1\], and a finite graph becomes one by spreading its adjacency matrix over equal squares. Cut distance is the infimum, over measure-preserving relabelings, of the largest absolute integral of the difference of two graphons over a rectangle.

**Problem.** Every sequence of finite graphs has a subsequence that converges in cut distance to a graphon. So questions about large dense graphs become questions about one limit object.

**How the definition helps.** Finite graphs and their limits now live in one space (our own explanation), and this space is compact in cut distance once graphons at distance zero are identified. Compactness gives the convergent subsequence. The compactness proof uses the weak regularity lemma.

**Wikipedia:** [Graphon](https://en.wikipedia.org/wiki/Graphon). It says: “This space turns out to be compact. Moreover, it contains the set of all finite graphs, represented by their associated graphons, as a dense subset.”

**Sources:**

- [L. Lovász and B. Szegedy, Limits of dense graph sequences, Journal of Combinatorial Theory, Series B 96 (2006) 933–957](https://doi.org/10.1016/j.jctb.2006.05.002)
- [L. Lovász and B. Szegedy, Szemerédi's lemma for the analyst, Geometric and Functional Analysis 17 (2007) 252–270](https://doi.org/10.1007/s00039-007-0599-6)

### Brambles give an exact certificate for large treewidth

**Remember:** A bramble is a nonempty family of connected subgraphs whose pairs share a vertex or an edge between them, and its order is the fewest vertices meeting every member.

*Makes the theorem clean to state or prove.* MSC 05C83 (Graph minors). arXiv math.CO, cs.DM. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A bramble in a finite graph is a nonempty family of connected subgraphs that pairwise touch, meaning any two share a vertex or are joined by an edge. Its order is the fewest vertices in a set that meets every member.

**Problem.** A finite graph has treewidth at least k exactly when it has a bramble of order k + 1. Treewidth is the least width of a tree decomposition, which arranges vertex sets called bags along a tree, and the width is the largest bag size minus one.

**How the definition helps.** In every tree decomposition some bag meets every member of a bramble, so that bag has at least the bramble's order of vertices (our own). This gives the easy direction. The Seymour–Thomas theorem gives the converse, a bramble whose order is the treewidth plus one.

**Wikipedia:** [https://en.wikipedia.org/wiki/Bramble\_(graph<sub>theory</sub>)](https://en.wikipedia.org/wiki/https%3A//en.wikipedia.org/wiki/Bramble_%28graph_theory%29). It says: “Seymour and Thomas proved that the order of a bramble (or equivalently, of a haven) characterizes treewidth: if k is the largest possible order among all brambles of a graph, then the graph has treewidth k − 1.”

**Paper or page:** [Combing a Linkage in an Annulus](https://arxiv.org/abs/2207.04798). It says: “A graph G has a bramble of order k+1 if and only if tw(G) ≥ k.”

**Sources:**

- [Petr A. Golovach, Giannos Stamoulis, Dimitrios M. Thilikos, Combing a Linkage in an Annulus, arXiv:2207.04798 (2022)](https://arxiv.org/abs/2207.04798)

### Using minors, not topological minors, makes the Robertson–Seymour theorem true

**Remember:** A finite graph H is a minor of G via vertex/edge deletions and edge contractions merging endpoints, whereas a topological minor only contracts edges with a degree-two endpoint.

*Makes the theorem clean to state or prove.* MSC 05C83 (Graph minors). arXiv math.CO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A finite graph H is a minor of G if deleting vertices, deleting edges and contracting edges turns G into H. Contracting an edge merges its two ends into one vertex. A topological minor allows contraction only of an edge with an end of degree two.

**Problem.** In every infinite set of finite graphs, one graph is a minor of another; this is the Robertson–Seymour theorem. Equivalently, every family closed under taking minors is defined by finitely many forbidden minors.

**How the definition helps.** The Robertson–Seymour theorem does the work, and the choice of minors matters: for topological minors the first statement is false. The equivalence holds because the minimal excluded graphs of a minor-closed family form a set in which no graph is a minor of another, so this set is finite (our own).

**Wikipedia:** [Robertson–Seymour theorem](https://en.wikipedia.org/wiki/Robertson%E2%80%93Seymour_theorem), [Graph minor](https://en.wikipedia.org/wiki/Graph_minor). It says: “The topological minor relation is not a well-quasi-ordering on the set of finite graphs and hence the result of Robertson and Seymour does not apply to topological minors.”

**Sources:**

- [Neil Robertson and Paul D. Seymour, Graph Minors. XX. Wagner's conjecture, Journal of Combinatorial Theory, Series B (2004)](https://doi.org/10.1016/j.jctb.2004.08.001)
- [Guoli Ding, Excluding a long double path minor, Journal of Combinatorial Theory, Series B 66 (1996) 11–23](https://doi.org/10.1006/jctb.1996.0002)

### Optimal eliminations can leave cliques last

**Remember:** An elimination order of a finite graph deletes vertices one by one after joining all pairs of remaining neighbours, with cost one plus the most remaining neighbours at deletion.

*True by definition.* MSC 05C85 (Graph algorithms (graph-theoretic aspects)), 05C83. arXiv cs.DS, cs.DM. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An elimination order of a finite graph deletes its vertices one at a time. Eliminating a vertex first joins all pairs of its remaining neighbours and then deletes it. The cost of the order is one plus the most remaining neighbours that any vertex has when it is eliminated.

**Problem.** For any clique, a set of pairwise adjacent vertices, some minimum-cost elimination order eliminates all other vertices first.

**How the definition helps.** The least cost equals the smallest possible largest bag of a tree decomposition, in which each vertex's bags form a subtree and each edge lies in a bag (our own). In an optimal one, the subtrees of the clique's vertices meet pairwise, so by the Helly property for subtrees one bag holds the whole clique (our own). Root the tree there and repeatedly eliminate the vertices that occur only in a leaf bag, then drop that leaf. Every fill edge stays inside a bag, so the cost stays optimal and the clique, in the root bag, comes last.

**Paper or page:** [On Sparsification for Computing Treewidth](https://arxiv.org/abs/1308.3665v1). It says: “There is a minimum-cost elimination order π∗ of G that eliminates all vertices of A before eliminating any vertex of B.”

**Sources:** none listed.

### Colex order computes minimum shadows

**Remember:** Colex orders k-sets by putting the one with the largest differing element later, and the lower shadow removes one element from each set.

*Makes the theorem clean to state or prove.* MSC 05D05 (Extremal set theory). arXiv math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Colex order compares two k-element sets of positive integers by the largest element in which they differ: the set containing it comes later. An initial colex segment is the family of the first m sets in this order, for some m. The lower shadow of a family is the set of (k − 1)-sets obtained by removing one element from a member.

**Problem.** Among all families of m sets of k positive integers, the initial colex segment has the smallest lower shadow. Its lower shadow is an initial colex segment of (k − 1)-sets.

**How the definition helps.** An initial colex segment uses only small elements for as long as possible, so its sets share many (k − 1)-subsets (our own). The Kruskal–Katona theorem does the real work: no family of the same size has a smaller lower shadow. The shadow is again an initial segment, because grouping sets by their largest element leaves smaller initial segments once that element is removed (our own).

**Paper or page:** [Diversity](https://arxiv.org/abs/1811.01111v1). It says: “If ℱ ⊆ (\[n\] choose k), then \|∂ℱ\| ≥ ∂𝒞(\[n\],\|ℱ\|,k).”

**Sources:** none listed.

### Grid weights isolate top-degree coefficients

**Remember:** On a grid S₁ × ⋯ × Sₙ, the grid weight of s is ∏ᵢ 1/∏(sᵢ − s′) over s′ ≠ sᵢ in Sᵢ, and the weighted grid sum adds P(s) times this weight.

*True by definition.* MSC 05D40 (Probabilistic methods in extremal combinatorics, including polynomial methods (combinatorial Nullstellensatz, etc.)). arXiv math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Fix a grid S₁ × ⋯ × Sₙ of elements of a field, with \|Sᵢ\| = kᵢ + 1. The grid weight of a grid point s is the product over i of 1/∏(sᵢ − s′), where s′ runs over the other elements of Sᵢ. The weighted grid sum of a polynomial P is the sum over grid points s of P(s) times the grid weight of s.

**Problem.** If a polynomial P over the field has total degree at most k₁ + ⋯ + kₙ, its weighted grid sum is the coefficient of x₁ᵏ¹⋯xₙᵏⁿ in P. So P is nonzero somewhere on the grid when that coefficient is nonzero.

**How the definition helps.** The weighted grid sum splits over coordinates, so each monomial gives a product of one-variable sums (our own). In one variable, the weighted sum of tᵐ over Sᵢ is 0 for m &lt; kᵢ and 1 for m = kᵢ (our own). Every other monomial of total degree at most k₁ + ⋯ + kₙ has some exponent below kᵢ and gives zero, while the target gives one (our own). Without the degree condition this fails: x − x² vanishes on {0,1} although its x-coefficient is nonzero (our own).

**Paper or page:** [Additive colorings of planar graphs](https://arxiv.org/abs/1202.0667v2). It says: “Suppose that there is a nonvanishing monomial x₁ᵏ¹⋯xₙᵏⁿ in P such that k₁+⋯+kₙ=deg(P).”

**Sources:**

- [Noga Alon, Combinatorial Nullstellensatz (1999)](https://doi.org/10.1017/S0963548398003411)

### Stable subset laws survive conditioning

**Remember:** A subset law is strongly Rayleigh when its generating polynomial ∑<sub>S</sub> P(S)∏<sub>i∈S</sub> xᵢ has no zero with all variables in the open upper half-plane.

*True by definition.* MSC 05D40 (Probabilistic methods in extremal combinatorics, including polynomial methods (combinatorial Nullstellensatz, etc.)). arXiv math.CO. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Encode a random subset of a finite set by its generating polynomial, the sum over subsets S of P(S) times the product of the variables xᵢ for i in S. The law is strongly Rayleigh when this polynomial is stable, that is, it has no zero with every variable in the open upper half-plane.

**Problem.** Conditioning a strongly Rayleigh random subset on inclusion or exclusion of an element preserves the property if the event has positive probability.

**How the definition helps.** Conditioning becomes an operation on one polynomial: setting xᵢ = 0 keeps the subsets without i, and differentiating in xᵢ, then multiplying by xᵢ, keeps those with i (our own). These operations preserve stability, and dividing by the positive event probability does too (our own).

**Paper or page:** [Stable multivariate Narayana polynomials and labeled plane trees](https://arxiv.org/abs/2403.15058v2). It says: “Given i,j ∈ \[n\], the following operations preserve real stability of f ∈ ℝ\[x\]:”

**Sources:** none listed.

### A ratio of alternating determinants makes Schur polynomials symmetric

**Remember:** The Schur polynomial of a partition λ with at most n parts divides det of entries xᵢ raised to λⱼ + n − j by the Vandermonde det of xᵢ raised to n − j.

*True by definition.* MSC 05E05 (Symmetric functions and generalizations). arXiv math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Schur polynomial of a partition λ with at most n parts is the ratio of two alternating determinants: det(xᵢ<sup>(λⱼ + n − j)</sup>) divided by the Vandermonde determinant det(xᵢ<sup>(n − j)</sup>).

**Problem.** The determinant ratio is a polynomial that is invariant under every permutation of the variables.

**How the definition helps.** Swapping two variables swaps two rows of each determinant, so both change sign and their ratio is symmetric. It is a polynomial because setting xᵢ = xⱼ makes two numerator rows equal, so each xᵢ − xⱼ divides the numerator. The Vandermonde determinant is the product of these distinct irreducible factors, so it divides the numerator too (our own explanation).

**nLab:** [Schur function](https://ncatlab.org/nlab/show/Schur+function). It says: “Then the Schur polynomial attached to λ is the quotient”

**Wikipedia:** [Schur polynomial](https://en.wikipedia.org/wiki/Schur_polynomial). It says: “This is a symmetric function because the numerator and denominator are both alternating, and a polynomial since all alternating polynomials are divisible by the Vandermonde determinant.”

**Sources:** none listed.

### Increasing indices merge quasisymmetric products

**Remember:** Monomial quasisymmetric M\_α sums monomials putting α on increasing variables; a quasi-shuffle merges two lists by taking either next entry or their sum.

*True by definition.* MSC 05E05 (Symmetric functions and generalizations). arXiv math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let α = (α₁, …, αₖ) be a list of positive integers. The monomial quasisymmetric function M\_α is the sum of all monomials x<sub>i</sub>₁<sup>α₁</sup> ⋯ x<sub>i</sub>ₖ<sup>αₖ</sup> with i₁ &lt; ⋯ &lt; iₖ. A quasi-shuffle of two lists uses both up step by step, taking the next entry of either list or the sum of both next entries.

**Problem.** The product M\_α M\_β is the sum of M\_γ over all quasi-shuffles γ of α and β, counted with multiplicity.

**How the definition helps.** In a product of a term of M\_α with a term of M\_β, only how the two increasing index lists interleave and coincide matters (our own). Each quasi-shuffle records one such pattern, with coinciding indices adding their exponents, and summing over the actual indices gives M\_γ (our own).

**nLab:** [quasi-symmetric function](https://ncatlab.org/nlab/show/quasi-symmetric+function). It says: “Let X be a totally ordered set of indeterminants.”

**Paper or page:** [The Bernstein homomorphism via Aguiar-Bergeron-Sottile universality](https://arxiv.org/abs/1604.02969v2). It says: “Mα₁Mα₂⋯Mαₖ = ∑\[A ∈ ℕᵏ˒• Cred, (Aɡ,•)ʳᵉᵈ = αɡ for each g\] Mcolumn A.”

**Sources:** none listed.

### Ordered variables split quasisymmetric functions

**Remember:** Monomial quasisymmetric M\_α sums α as exponents on strictly increasing variables; its coproduct puts one alphabet before another to read products as tensors.

*True by definition.* MSC 05E05 (Symmetric functions and generalizations). arXiv math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let α be a list of positive integers. The monomial quasisymmetric function M\_α sums all monomials that put the entries of α, in order, as exponents on variables with strictly increasing indices. Its coproduct substitutes two alphabets, all of the first before all of the second, and reads a product of monomials from the two alphabets as a tensor.

**Problem.** The coproduct of M\_α sums M\_β ⊗ M\_γ over all cuts of α into consecutive pieces β and γ. Empty pieces are allowed, with M of the empty list equal to one.

**How the definition helps.** An increasing index list crosses from the first alphabet to the second once, possibly at an end, so it cuts α in two (our own). For each cut, the sum splits into a product of independent sums, which gives M\_β ⊗ M\_γ (our own).

**Paper or page:** [The Bernstein homomorphism via Aguiar-Bergeron-Sottile universality](https://arxiv.org/abs/1604.02969v2). It says: “Let γ ∈ Comp and k ∈ ℕ. Then, Δ⁽ᵏ⁻¹⁾Mγ = ∑\[(γ₁, γ₂, …, γₖ) ∈ Compᵏ, γ₁γ₂⋯γₖ = γ\] Mγ₁ ⊗ Mγ₂ ⊗ ⋯ ⊗ Mγₖ.”

**Sources:** none listed.

### Power sums make the symmetric function involution immediate

**Remember:** Power sums pₖ sum the kth powers of all variables and freely generate symmetric functions over ℚ, fixing the ring map ω via pₖ ↦ (−1)ᵏ⁻¹pₖ.

*True by definition. Confidence: medium.* MSC 05E05 (Symmetric functions and generalizations). arXiv math.CO. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The power sums pₖ, each the sum of the kth powers of all variables, freely generate the ring of symmetric functions over ℚ. So a ring map is fixed by its values on them, and the ring map ω sends each pₖ to (−1)ᵏ⁻¹pₖ.

**Problem.** Applying ω twice gives the identity.

**How the definition helps.** Applying ω twice multiplies each pₖ by ((−1)ᵏ⁻¹)² = 1, and a ring map that fixes the free generators is the identity (our own).

**Wikipedia:** [Ring of symmetric functions](https://en.wikipedia.org/wiki/Ring_of_symmetric_functions). It says: “The fact that ω is an involution of Λ<sub>R</sub> follows from the symmetry between elementary and complete homogeneous symmetric functions expressed by the first set of relations given above.”

**Sources:** none listed.

### Schur characters make Littlewood–Richardson coefficients nonnegative

**Remember:** Schur polynomial s\_λ is the character on diag(x₁, …, xₙ) of the irreducible GLₙ(ℂ)-representation with polynomial matrix entries for partition λ with ≤ n parts.

*True by definition.* MSC 05E05 (Symmetric functions and generalizations), 05E10, 20G05. arXiv math.CO, math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A polynomial representation of GLₙ(ℂ) is one whose matrix entries are polynomials in the entries of the group element. The irreducible ones correspond to the partitions λ with at most n parts. The Schur polynomial s\_λ is the character of the one for λ: the trace of the diagonal matrix with entries x₁, …, xₙ.

**Problem.** The product of two Schur polynomials in n variables expands in the Schur basis with nonnegative integer coefficients. These are the Littlewood–Richardson coefficients for the partitions with at most n parts.

**How the definition helps.** A product of two Schur polynomials is the character of a tensor product, because traces multiply on tensor products (our own). The tensor product splits into irreducible polynomial representations by complete reducibility (our own). So each coefficient is the number of times an irreducible summand occurs, a nonnegative integer.

**Wikipedia:** [Schur polynomial](https://en.wikipedia.org/wiki/Schur_polynomial). It says: “In representation theory they are the characters of polynomial irreducible representations of general linear groups.”

**Sources:** none listed.

### Tableau weights explain the Cauchy identity

**Remember:** The Schur function s\_λ sums ∏ x<sub>i</sub> over entries i of all semistandard fillings of λ by positive integers, weakly increasing across rows and strictly down columns.

*True by definition.* MSC 05E05 (Symmetric functions and generalizations). arXiv math.CO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A semistandard filling of the shape of λ puts positive integers in its boxes, weakly increasing along rows and strictly increasing down columns. The Schur function s\_λ sums, over all such fillings, the product of the variables x<sub>i</sub> over the entries i.

**Problem.** The sum over all shapes λ of s\_λ(x₁, x₂, …) s\_λ(y₁, y₂, …) equals the product of 1/(1 − xᵢyⱼ) over all pairs i, j.

**How the definition helps.** With fillings, both sides count nonnegative integer matrices by their row and column sums: each factor 1/(1 − xᵢyⱼ) chooses one matrix entry, and the left side counts pairs of fillings of equal shape (our own). The Robinson–Schensted–Knuth correspondence is a bijection between the two, and proving it is the main work (our own).

**nLab:** [Schur function](https://ncatlab.org/nlab/show/Schur+function). It says: “the corresponding Schur polynomial sλ is equal to the sum over the monomials”

**Paper or page:** [Growth diagram proofs for the Littlewood identities](https://arxiv.org/abs/2404.04014v1). It says: “\\sum<sub>\\lambda</sub> s\_\\lambda(\\mathbf{x})s\_\\lambda(\\mathbf{y}) &amp;= \\prod\_{\\substack{1 \\leq i \\leq n \\\\ 1 \\leq j \\leq m}} \\frac{1}{1-x<sub>iy</sub><sub>j</sub>},”

**Sources:** none listed.

### Tableaux make Kostka numbers nonnegative

**Remember:** A semistandard tableau fills shape λ with 1 to n weakly across rows and strictly down columns, and the Schur polynomial sums the product of xᵢ over its labels.

*True by definition.* MSC 05E05 (Symmetric functions and generalizations), 05E10. arXiv math.CO, math.RT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A semistandard tableau of shape λ fills the rows of λ with labels 1 to n, weakly increasing across rows and strictly increasing down columns. The Schur polynomial sums, over these tableaux, the monomial with one factor xᵢ for each label i.

**Problem.** The Schur polynomial expands in monomial symmetric polynomials with nonnegative integer coefficients, the Kostka numbers. Each basis polynomial sums the distinct monomials whose exponents rearrange a fixed list.

**How the definition helps.** The coefficient of x<sup>μ</sup> counts tableaux with μᵢ labels equal to i, so it is a nonnegative integer. The symmetry of the Schur polynomial makes this count the same for every rearrangement of μ, so it is the coefficient of one monomial symmetric polynomial. With this definition the work is to prove symmetry, for example by the Bender–Knuth involutions (our own).

**Wikipedia:** [Schur polynomial](https://en.wikipedia.org/wiki/Schur_polynomial). It says: “The Kostka numbers K\_λμ are given by the number of semi-standard Young tableaux of shape λ and weight μ.”

**Sources:** none listed.

### Thresholds triangulate the order polytope

**Remember:** The order polytope holds weakly increasing maps from a finite poset to \[0,1\], and a threshold set where a map is ≥ t for t ∈ (0,1\] is an upward-closed upper set.

*True by definition.* MSC 05E45 (Combinatorial aspects of simplicial complexes), 06A07. arXiv math.CO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The order polytope of a finite poset is the set of maps from the poset to \[0,1\] that weakly increase along the order. An upper set contains every element above each of its elements. A threshold set of such a map is the upper set where its value is at least t, for some t in (0,1\].

**Problem.** The convex hulls of the indicators of chains of upper sets are simplices that triangulate the order polytope. A chain of upper sets is a family in which any two are nested.

**How the definition helps.** The values of a point split \[0,1\] into gaps, and each gap's length weights one threshold set (our own). So the point is a convex combination of the indicators of its threshold sets, which are nested, and it lies in one chain's simplex (our own). The sets with positive weight are fixed by the point, so two chain simplices meet in their common subchain's simplex, a common face (our own).

**Paper or page:** [Equatorial Flow Triangulations of Gorenstein Flow Polytopes](https://arxiv.org/abs/2408.05320v2). It says: “chains of nested upper order ideals correspond to the simplicies of the canonical triangulation.”

**Sources:** none listed.

### Cobordisms of signed sets make the involution principle a composition

**Remember:** A cobordism from signed finite set A to B is a perfect matching of A ⊔ B that pairs opposite signs once A's signs are reversed.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 05A19 (Combinatorial identities, bijective combinatorics), 18M80. arXiv math.CO, math.CT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A signed finite set has each element marked positive or negative, and an unsigned set has only positive elements. A cobordism from A to B is a perfect matching of the disjoint union of A and B that pairs opposite signs once the signs in A are reversed.

**Problem.** A chain of cobordisms that starts and ends with unsigned sets A and B yields a matching from A to B. The Garsia–Milne involution principle is a special case.

**How the definition helps.** Composing cobordisms glues matchings along the shared sets, and following paths from the ends gives a new matching, because inner points have degree two (our own). When A and B are unsigned, reversed A is all negative and B all positive, so every pair joins A to B and the matching is a bijection.

**Paper or page:** [A category for bijective combinatorics](https://arxiv.org/abs/1907.09015). It says: “The category of matchings between finite sets extends to the category of cobordisms of signed sets. A chain of cobordisms that starts and ends with unsigned sets A and B yields a matching from A to B.”

**Sources:**

- [Peter G. Doyle, A category for bijective combinatorics, arXiv:1907.09015 (2019)](https://arxiv.org/abs/1907.09015)

### Lorentzian quadratics control coefficient exchanges

**Remember:** A nonnegative homogeneous degree-d≥2 polynomial is Lorentzian if (d−2)th partials have ≤ 1 positive eigenvalue and moving 1 from αᵢ &gt; βᵢ to some αⱼ &lt; βⱼ preserves occurrence.

*Rules out counterexamples.* MSC 05A20 (Combinatorial inequalities). arXiv math.CO. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A homogeneous polynomial of degree d ≥ 2 with nonnegative coefficients is Lorentzian if two conditions hold. Every (d − 2)th partial derivative is a quadratic form with at most one positive eigenvalue. If exponent vectors α and β occur and αᵢ &gt; βᵢ, lowering αᵢ by one and raising by one some αⱼ with αⱼ &lt; βⱼ gives a vector that occurs.

**Problem.** If f = Σ c\_α x<sup>α</sup>/α! is Lorentzian, then c\_α² ≥ c<sub>α+eᵢ−eⱼ</sub> c<sub>α−eᵢ+eⱼ</sub> for every exponent vector α and indices i, j. Here eᵢ is the ith unit vector and α! is the product of the factorials of the entries of α.

**How the definition helps.** Differentiating f by α − eᵢ − eⱼ leaves a quadratic form whose i, j block has diagonal c<sub>α+eᵢ−eⱼ</sub>, c<sub>α−eᵢ+eⱼ</sub> and off-diagonal c\_α (our own). At most one positive eigenvalue makes that block's determinant nonpositive, which is the inequality; missing coefficients count as zero. The second condition alone is not enough: x² + xy + y² satisfies it, but its coefficients c are 2, 1, 2, and 1² &lt; 2 · 2 (our own).

**Paper or page:** [Log-concavity in Combinatorics](https://arxiv.org/abs/2404.10284v1). It says: “If f = ∑α cαxα/α! is a Lorentzian polynomial, then cα² ≥ cα₊ₑᵢ₋ₑⱼ cα₋ₑᵢ₊ₑⱼ”

**Sources:** none listed.

### Fixing the distance from the middle coefficient makes Gaussian polynomial unimodality easy

**Remember:** The Gaussian polynomial counts partitions of n in an m × N box at qⁿ; for fixed m and A, the perpendicular series puts the count at degree mN/2 − A, or 0 if disallowed, on zᴺ.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 05A30 (q-calculus and related topics), 05A17. arXiv math.NT, math.CO. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The Gaussian polynomial of an m by N box has, as coefficient of qⁿ, the number of partitions of n that fit in the box. A perpendicular series fixes m and a distance A from the middle degree mN/2. Its coefficient of zᴺ is the count at degree mN/2 − A, or zero if that degree is not allowed.

**Problem.** The coefficients of every Gaussian polynomial are unimodal: they weakly rise up to the middle degree and then weakly fall.

**How the definition helps.** By symmetry about the middle, unimodality says that the count at distance A is at most the count at distance A − 1, for every N (our own explanation). So for fixed m it is one coefficientwise inequality between two perpendicular series. For small m the paper gives these series as rational functions, and for m = 4 their difference has nonnegative coefficients. This easy argument covers only small m, and the general theorem needs other proofs (our own).

**Paper or page:** [An Orthogonal View of Gaußian Polynomials](https://arxiv.org/abs/2510.14124v1). It says: “For small values of m, unimodality of the coefficients of Gaussian polynomials is easily proved from these generating functions.”

**Sources:**

- [Christian Krattenthaler, Brandt Kronholm, Paul Marsh, An Orthogonal View of Gaußian Polynomials, arXiv:2510.14124v1 (2025)](https://arxiv.org/abs/2510.14124v1)

### Bergman augmentation makes bases count spheres

**Remember:** A flat's rank rises on adding any new element, and a face of the augmented Bergman complex is a possibly empty independent set I inside a possibly empty nested chain of proper flats.

*Makes the theorem clean to state or prove.* MSC 05B35 (Combinatorial aspects of matroids and geometric lattices), 05E45. arXiv math.CO. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A flat of a finite matroid is a set whose rank rises when any further element is added. A face of the augmented Bergman complex is an independent set I with a nested chain of proper flats that each contain I. A proper flat is not the whole ground set, and the independent set or the chain may be empty.

**Problem.** The augmented Bergman complex of a matroid of positive rank r has the homotopy type of spheres of dimension r − 1 joined at one point. There is one sphere for each basis, that is, each maximal independent set.

**How the definition helps.** No proper flat contains a basis, so each basis is a maximal face by itself (our own). A shelling, an order for gluing on the maximal faces one by one, can list the basis faces last (our own). Each basis face attaches along its whole boundary, so it adds one (r − 1)-sphere to the wedge (our own). The work is to build this shelling and check that only the basis faces attach along their full boundary (our own).

**Paper or page:** [Topology of augmented Bergman complexes](https://arxiv.org/abs/2108.13394v2). It says: “For a matroid M, the augmented Bergman complex Δₘ is homotopy equivalent to a β-fold wedge of (r(M)−1)-spheres”

**Sources:**

- [Topology of augmented Bergman complexes](https://arxiv.org/abs/2108.13394v2)

### Linear weak maps make the direct sum a coproduct of q-matroids

**Remember:** A q-matroid puts a dimension-based matroid rank r on subspaces of a finite-dimensional space over a finite field, and a linear weak map is a linear map f with r(f(U)) ≤ r(U).

*Makes the theorem clean to state or prove.* MSC 05B35 (Combinatorial aspects of matroids and geometric lattices), 18A30. arXiv math.CO, math.CT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A q-matroid is a finite-dimensional space over a finite field with a rank function r on subspaces, obeying the matroid rank axioms with dimension in place of size. A linear weak map between q-matroids over the same field is a linear map f with r(f(U)) ≤ r(U) for every subspace U.

**Problem.** With linear weak maps as the maps, the direct sum of two q-matroids is their coproduct: maps out of it correspond to pairs of maps out of the summands. For each of the paper's five other kinds of maps, some pairs of representable q-matroids have no coproduct.

**How the definition helps.** Linearity makes a map out of the direct sum of the underlying spaces determined by its two restrictions, as for vector spaces (our own explanation). The paper's coproduct theorem shows that this map is again a weak map. For the five other kinds of maps, separate arguments give pairs with no coproduct.

**Paper or page:** [Coproducts in Categories of q-Matroids](https://arxiv.org/abs/2111.09723v3), [Coproducts in Categories of q-Matroids](https://arxiv.org/abs/2111.09723v3), [Coproducts in Categories of q-Matroids](https://arxiv.org/abs/2111.09723v3), [Coproducts in Categories of q-Matroids](https://arxiv.org/abs/2111.09723v3). It says: “This is the category where the morphisms are linear weak maps, that is, the rank of the image of any subspace is not larger than the rank of the subspace itself.”

**Sources:**

- [Heide Gluesing-Luerssen, Benjamin Jany, Coproducts in Categories of q-Matroids, arXiv:2111.09723 (2023)](https://arxiv.org/abs/2111.09723v3)
- [Heide Gluesing-Luerssen and Benjamin Jany, Coproducts in categories of q-matroids, European Journal of Combinatorics 112 (2023), 103733](https://doi.org/10.1016/j.ejc.2023.103733)

### Scaled ranks make q-polymatroid independence the independence of a q-matroid

**Remember:** A q-polymatroid rank ρ on a finite-dimensional finite-field space is increasing, submodular, in \[0, dim V\]∩ℚ; for μ ∈ ℤ₊ with μρ ∈ ℤ, V is μ-independent if μρ(W) ≥ dim W on W ⊆ V.

*Makes the theorem clean to state or prove.* MSC 05B35 (Combinatorial aspects of matroids and geometric lattices), 11T71. arXiv math.CO, cs.IT. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A q-polymatroid rank ρ gives each subspace V of a finite-dimensional space over a finite field a rational number from 0 to dim V. It is increasing and submodular, and μ is a positive integer such that μρ is integer-valued. A subspace V is μ-independent if μρ(W) ≥ dim W for every subspace W ⊆ V.

**Problem.** Let r(V) be the minimum of μρ(W) + dim V − dim W over subspaces W of V. Then r is the rank function of a q-matroid, a q-polymatroid with integer ranks, and its independent spaces, those with r(V) = dim V, are exactly the μ-independent spaces.

**How the definition helps.** Taking W = 0 gives r(V) ≤ dim V, and r(V) = dim V says every term is at least dim V, which is μ-independence (our own calculation). The paper's auxiliary q-matroid theorem shows that r satisfies the rank axioms.

**Paper or page:** [Independent Spaces of q-Polymatroids](https://arxiv.org/abs/2105.01802v1), [Independent Spaces of q-Polymatroids](https://arxiv.org/abs/2105.01802v1). It says: “With the aid of an auxiliary q-matroid it is shown that the collection of independent spaces satisfies the same properties as for q-matroids.”

**Sources:**

- [Heide Gluesing-Luerssen, Benjamin Jany, Independent Spaces of q-Polymatroids, arXiv:2105.01802 (2021)](https://arxiv.org/abs/2105.01802v1)
- [Heide Gluesing-Luerssen and Benjamin Jany, Independent Spaces of q-Polymatroids, Algebraic Combinatorics 5 (2022), 727–744](https://doi.org/10.5802/alco.241)

### Rooted forests as presheaves on the natural numbers form a topos

**Remember:** A rooted forest is a presheaf on ℕ with parent maps from level n + 1 to level n, maps are natural transformations, and a rooted tree has one vertex at level 0.

*True by definition. Confidence: medium.* MSC 05C05 (Trees), 18F20, 18B25. arXiv math.CO, math.CT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A rooted forest is a presheaf on the ordered set of natural numbers, that is, a functor from ℕᵒᵖ to sets. Concretely, it is a set of vertices at each level n with a parent map from level n + 1 to level n. A map of forests is a natural transformation, and a rooted tree is a forest with one vertex at level zero.

**Problem.** The category of rooted forests is a Grothendieck topos, and so is the equivalent category of rooted trees. A Grothendieck topos is a category of sheaves on a site, and it behaves much like the category of sets.

**How the definition helps.** Forests are by definition presheaves, and a presheaf category is a Grothendieck topos, the sheaves for the trivial topology (our own explanation). Adding a common root, which shifts every level up by one, gives the equivalence with rooted trees, and deleting the root is its inverse.

**nLab:** [tree](https://ncatlab.org/nlab/show/tree). It says: “The functor description makes it clear that the category of forests is a (presheaf) topos, indeed a Grothendieck topos; therefore the category of trees, which is equivalent, is also a topos.”

**Sources:** none listed.

### Generalised colouring numbers give a short proof for exact distance graphs

**Remember:** In a vertex order, v weakly r-reaches u via a ≤r-path with u earliest; the weak r-colouring number minimizes over orders the max vertices one vertex weakly r-reaches, counting itself.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 05C15 (Coloring of graphs and hypergraphs), 05C12. arXiv math.CO. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Fix a linear order of the vertices of a finite graph G. A vertex v weakly r-reaches u if some path of length at most r from v to u has u as its earliest vertex. The weak r-colouring number is the least, over all orders, of the largest number of vertices that one vertex weakly r-reaches, counting itself.

**Problem.** For a positive odd integer p, join two vertices exactly when their distance in G is p. The chromatic number of this graph is at most the weak (2p − 1)-colouring number of G.

**How the definition helps.** Along an optimal order, colour greedily so that each vertex differs from every other vertex it weakly (2p − 1)-reaches (our own). Then give each vertex v the colour of m(v), the earliest vertex within distance (p − 1)/2 of v (our own). For u and v at distance p, these two balls are disjoint, and a path of length at most 2p − 1 joins m(u) to m(v) inside them (our own). The earlier of m(u) and m(v) is the earliest vertex of that path, so the other weakly reaches it and u, v get different colours (our own).

**Paper or page:** [Chromatic Numbers of Exact Distance Graphs](https://arxiv.org/abs/1612.02160). It says: “Using the notion of generalised colouring numbers, we give a much simpler proof for the result of Nešetřil and Ossona de Mendez, which at the same time gives significantly better bounds.”

**Sources:**

- [Jan van den Heuvel, H. A. Kierstead and Daniel A. Quiroz, Chromatic numbers of exact distance graphs, Journal of Combinatorial Theory, Series B 134 (2019), 143–163](https://doi.org/10.1016/j.jctb.2018.05.007)

### Raising the independence series to the q-th power counts hypergraph multicolorings

**Remember:** A hypergraph's independence series sums ∏<sub>v∈S</sub> xᵥ over independent sets S containing no full edge, and a multicoloring gives vertices color sets with each color class independent.

*True by definition. Confidence: medium.* MSC 05C15 (Coloring of graphs and hypergraphs), 05C65, 05A15. arXiv math.CO. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** An independent set of a hypergraph contains no whole edge. The independence series sums the product of xᵥ for v in S over independent sets S, with 1 for the empty set. A multicoloring gives each vertex a set of colors so that each color class is independent.

**Problem.** Fix a nonnegative integer q and nonnegative integer demands mᵥ. In the qth power of the series, the coefficient with exponents mᵥ counts multicolorings assigning each vertex v exactly mᵥ of the q colors.

**How the definition helps.** The qth power chooses one independent set for each of the q colors, possibly empty, which is exactly a multicoloring (our own explanation). The exponent of xᵥ in the product then counts the colors at v.

**Paper or page:** [Marked multi-colorings and marked chromatic polynomials of hypergraphs and subspace arrangements](https://arxiv.org/abs/2507.20847v1), [Marked multi-colorings and marked chromatic polynomials of hypergraphs and subspace arrangements](https://arxiv.org/abs/2507.20847v1). It says: “We show that the coefficients of the q-th power of the marked independence series of a hypergraph coincide with its marked chromatic polynomials in q, thereby generalizing a corresponding result for graphs”

**Sources:**

- [Chaithra P, Shushma Rani, R. Venkatesh, Marked multi-colorings and marked chromatic polynomials of hypergraphs and subspace arrangements, arXiv:2507.20847 (2025)](https://arxiv.org/abs/2507.20847v1)

### Compatible Eulerian tours give the sandpile group a canonical action without roots

**Remember:** A connected Eulerian digraph has equal in/out-degrees; a ribbon structure cyclically orders outgoing arcs per vertex, and a compatible Eulerian tour uses every arc once in those orders.

*Makes the theorem clean to state or prove.* MSC 05C25 (Graphs and abstract algebra (groups, rings, fields, etc.)), 05C45, 05C10. arXiv math.CO. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** An Eulerian digraph has as many incoming as outgoing arcs at each vertex. A ribbon structure on a connected one fixes a cyclic order of the outgoing arcs at each vertex. A compatible Eulerian tour is a cyclic traversal using every arc once whose successive departures at each vertex follow that cyclic order.

**Problem.** For an Eulerian ribbon digraph, the sandpile group acts simply transitively on the compatible Eulerian tours, by an action that needs no choice of root. The sandpile group is the group of chip configurations up to firing moves.

**How the definition helps.** A tour has no start, so an action on tours need not choose a root, while cutting it at an arc gives rotor-routing data (our own explanation). The paper's tour-rotor theorem shows that the action does not depend on the cut and is simply transitive.

**Paper or page:** [On canonical sandpile actions of embedded graphs](https://arxiv.org/abs/2504.05275v1). It says: “The tour-rotor action is a well-defined, canonical simply transitive action of the sandpile group of an Eulerian ribbon digraph on the set of compatible Eulerian tours.”

**Sources:**

- [Lilla Tóthmérész, On canonical sandpile actions of embedded graphs, arXiv:2504.05275 (2025)](https://arxiv.org/abs/2504.05275v1)
- [Lilla Tóthmérész, On canonical sandpile actions of embedded graphs, Advances in Combinatorics (2026)](https://doi.org/10.19086/aic.2026.6)

### Defining hypergraph parking functions by cuts makes them the superstable configurations

**Remember:** On a finite hypergraph with sink q, chips cᵢ ≥ 0 form an H-parking function if every nonempty non-sink T has i ∈ T with cᵢ &lt; dᵀ(i), the edges at i meeting T's outside.

*True by definition.* MSC 05C25 (Graphs and abstract algebra (groups, rings, fields, etc.)), 05C65. arXiv math.CO. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Fix a finite hypergraph with sink q and a chip count cᵢ ≥ 0 at each other vertex. For a set T of non-sink vertices and i in T, let dᵀ(i) count the edges at i that also meet the outside of T. An H-parking function requires every nonempty such T to contain a vertex i that is too poor to fire, with cᵢ &lt; dᵀ(i).

**Problem.** Consider hypergraph chip-firing with a choice of destination within each incident edge. Its superstable configurations, those in which no nonempty set of non-sink vertices can fire, are exactly the H-parking functions.

**How the definition helps.** By the paper's firing lemma, a nonempty set T can fire exactly when cᵢ ≥ dᵀ(i) for every i in T. A configuration is superstable when no such set can fire, which is the parking condition word for word (our own explanation).

**Paper or page:** [Parking functions and chip-firing on hypergraphs](https://arxiv.org/abs/2508.09720v1), [Parking functions and chip-firing on hypergraphs](https://arxiv.org/abs/2508.09720v1), [Parking functions and chip-firing on hypergraphs](https://arxiv.org/abs/2508.09720v1). It says: “We also show how H-parking functions can be recovered as the superstable configurations in a version of chip-firing on H, where chips have a choice of where to go when fired.”

**Sources:**

- [Timothy Blanton, Anton Dochtermann, Isabelle Hong, SuHo Oh, Zhan Zhan, Parking functions and chip-firing on hypergraphs, arXiv:2508.09720 (2025)](https://arxiv.org/abs/2508.09720v1)

### A Tutte polynomial for embedded graphs keeps duality on every surface

**Remember:** Thickening A ⊆ E of a v-vertex embedded graph gives b(A) boundaries and ρ(A) = (v+\|A\|−b(A))/2, and the surface Tutte polynomial sums (x−1)<sup>(ρ(E)−ρ(A))</sup>(y−1)<sup>(\|A\|−ρ(A))</sup> over A.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 05C31 (Graph polynomials), 05C10. arXiv math.CO. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let a graph with v vertices and edge set E be embedded in a surface. Thicken the spanning subgraph on A ⊆ E into a ribbon surface with b(A) boundary components, and put ρ(A) = (v + \|A\| − b(A))/2. The surface Tutte polynomial sums (x − 1)<sup>(ρ(E) − ρ(A))</sup> (y − 1)<sup>(\|A\| − ρ(A))</sup> over all A ⊆ E.

**Problem.** For every cellularly embedded graph, one whose faces are all discs, passing to the dual exchanges the two variables of its surface Tutte polynomial.

**How the definition helps.** The ribbon subgraph on A and the dual ribbon subgraph on the complementary edges have the same boundary components (our own explanation). Putting this into the two rank formulas exchanges the two exponents term by term, which swaps x and y.

**Paper or page:** [Constructing a Tutte polynomial for graphs embedded in surfaces](https://arxiv.org/abs/2502.15318). It says: “Let 𝔾 be an embedded graph. Then T(𝔾\*;x,y) = T(𝔾;y,x).”

**Sources:**

- [Iain Moffatt, Constructing a Tutte polynomial for graphs embedded in surfaces, arXiv:2502.15318 (2025)](https://arxiv.org/abs/2502.15318)

### Rooted flags multiply density limits

**Remember:** A flag has fixed-type labels; F's density in G is the chance random unlabeled vertices with G's labels induce F, and flag product sums H times the chance a random unlabeled split induces both.

*Makes the theorem clean to state or prove.* MSC 05C35 (Extremal problems in graph theory). arXiv math.CO. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A flag is a graph with some vertices labeled so that they induce a fixed labeled graph, the type. The density of a flag F in a larger flag G is the chance that G's labels and uniformly random unlabeled vertices induce F. The product of two flags is the sum of the flags H of the combined size, each weighted by the chance that randomly splitting its unlabeled vertices induces both.

**Problem.** Take a sequence of ever larger flags of one type in which the density of every flag converges. Then the limit density of a product of two flags is the product of their limit densities.

**How the definition helps.** The density of a product in G is the chance that two disjoint random samples around the labels of G induce the two factors (our own). The product of the two densities is the same chance for two independent samples, so the two differ only when the samples overlap (our own). In large flags the overlap has probability tending to zero (our own).

**Wikipedia:** [Flag algebra](https://en.wikipedia.org/wiki/Flag_algebra). It says: “One can show that the set of limit functionals Φ is exactly the set of positive homomorphisms”

**Sources:**

- [Alexander A. Razborov, Flag algebras (2007)](https://doi.org/10.2178/jsl/1203350785)

### Perron eigenvector weights give an expander mixing lemma for irregular graphs

**Remember:** For nonnegative unit eigenvector ν of a graph's top adjacency eigenvalue, the Perron weight of S is ν(S) = ∑<sub>u∈S</sub> νᵤ², and weighted edge count e(S,T) sums Aᵤᵥνᵤνᵥ over S × T.

*Makes the theorem clean to state or prove.* MSC 05C48 (Expander graphs), 05C50. arXiv math.CO. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Let A be the adjacency matrix of a finite graph, λ₁ its largest eigenvalue, and ν a nonnegative unit eigenvector for λ₁. The Perron weight of a vertex set S is ν(S), the sum of νᵤ² over u in S. The weighted edge count e(S,T) is the sum of Aᵤᵥνᵤνᵥ over u in S and v in T.

**Problem.** For any vertex sets S and T, \|e(S, T) − λ₁ν(S)ν(T)\| ≤ λ √(ν(S)ν(Sᶜ)ν(T)ν(Tᶜ)). Here λ is the largest absolute value of the other eigenvalues, and Sᶜ is the complement of S.

**How the definition helps.** With these weights, e(S,T) is the bilinear form of A on the restrictions of ν to S and T, and their parts along ν give the main term λ₁ν(S)ν(T) (our own). The other parts are orthogonal to ν, where A has norm λ, and their lengths are √(ν(S)ν(Sᶜ)) and √(ν(T)ν(Tᶜ)).

**Paper or page:** [A unified framework for the Expander Mixing Lemma for irregular graphs and its applications](https://arxiv.org/abs/2401.07125v2), [A unified framework for the Expander Mixing Lemma for irregular graphs and its applications](https://arxiv.org/abs/2401.07125v2). It says: “we instead propose to use the Perron eigenvector entries as vertex weights, which is a way to regularise the graph.”

**Sources:**

- [Aida Abiad, Sjanne Zeijlemaker, A unified framework for the Expander Mixing Lemma for irregular graphs and its applications, arXiv:2401.07125 (2024)](https://arxiv.org/abs/2401.07125v2)

### Reweighted eigenvalues give vertex expansion Cheeger

**Remember:** Vertex expansion ψ minimizes \|∂S\|/\|S\| for outer neighbors ∂S and 0 &lt; \|S\| ≤ n/2; reweighted λ₂\* maximizes the second Laplacian eigenvalue over nonnegative edge weights with degrees ≤ 1.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 05C48 (Expander graphs), 05C50. arXiv cs.DS, math.CO. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The vertex expansion ψ of a graph on n vertices is the least ratio \|∂S\|/\|S\| over nonempty vertex sets S with at most n/2 vertices. Here ∂S is the set of vertices outside S with a neighbour in S. The reweighted eigenvalue λ₂\* is the largest second-smallest Laplacian eigenvalue over nonnegative edge weights that give each vertex weighted degree at most one.

**Problem.** For a finite graph with maximum degree d ≥ 2, ψ²/log d ≲ λ₂\* ≲ ψ, with absolute implied constants.

**How the definition helps.** The cap on weighted degree makes the edge weight leaving a set S at most \|∂S\| (our own). So the indicator of the best set S, as a test vector, gives λ₂\* ≤ 2ψ (our own). The lower bound ψ²/log d is the hard part of the paper's Cheeger inequality.

**Paper or page:** [Cheeger Inequalities for Vertex Expansion and Reweighted Eigenvalues](https://arxiv.org/abs/2203.06168). It says: “Recently, Olesker-Taylor and Zanetti discovered a Cheeger-type inequality ψ²/log\|V\| ≲ λ₂\* ≲ ψ connecting the vertex expansion ψ of a graph G=(V,E) and the maximum reweighted second smallest eigenvalue λ₂\* of the Laplacian matrix.”

**Sources:**

- [Tsz Chiu Kwok, Lap Chi Lau, Kam Chuen Tung, Cheeger Inequalities for Vertex Expansion and Reweighted Eigenvalues, arXiv:2203.06168 (2022)](https://arxiv.org/abs/2203.06168)

### Graphons with the same spectrum are those with equal cycle densities

**Remember:** Symmetric measurable graphons W:\[0,1\]²→\[0,1\] act on L² via ∫W(x,y)f(y)dy, are cospectral when nonzero eigenvalues match with multiplicity, and have k-cycle density ∫W(x₁,x₂)⋯W(xₖ,x₁).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 05C50 (Graphs and linear algebra (matrices, eigenvalues, etc.)), 05C80. arXiv math.CO, math.SP. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A graphon W, a symmetric measurable function from \[0,1\]² to \[0,1\], acts on L²\[0,1\] by sending f to x ↦ ∫ W(x,y)f(y) dy. Two graphons are cospectral if their operators have the same nonzero eigenvalues with multiplicity. The k-cycle density of W is the integral of W(x₁,x₂)W(x₂,x₃)⋯W(xₖ,x₁) over \[0,1\]ᵏ.

**Problem.** Two graphons are cospectral exactly when their k-cycle densities agree for every k &gt; 3. Equality for infinitely many odd and infinitely many even k already suffices.

**How the definition helps.** The k-cycle density is the trace of the kth power of the operator, which is the sum of λᵏ over its nonzero eigenvalues λ (our own explanation). So cospectral graphons have equal cycle densities. The converse is the work: one proves that these power sums determine the nonzero eigenvalues with multiplicity.

**Paper or page:** [On cospectral graphons](https://arxiv.org/abs/2411.13229v1), [On cospectral graphons](https://arxiv.org/abs/2411.13229v1), [On cospectral graphons](https://arxiv.org/abs/2411.13229v1). It says: “As in the graph case, we give three equivalent definitions: by equality of spectra, by equality of cycle densities, and by a unitary transformation.”

**Sources:**

- [Jan Hladký, Daniel Iľkovič, Jared León, Xichao Shu, On cospectral graphons, arXiv:2411.13229 (2024)](https://arxiv.org/abs/2411.13229v1)

### The 1-Laplacian makes Cheeger's constant an exact eigenvalue

**Remember:** A 1-Laplacian eigenvalue λ has 0 ∈ ∂I(x)−λ∂J(x) for x≠0, subdifferential ∂, I=∑\|xᵤ−xᵥ\|, J=∑deg(v)\|xᵥ\|; Cheeger constant minimizes cut/degree on nonempty sets of ≤ half total degree.

*Makes the theorem clean to state or prove.* MSC 05C50 (Graphs and linear algebra (matrices, eigenvalues, etc.)), 35P30. arXiv math.SP, math.CO. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** On a finite graph, let I(x) be the sum of \|xᵤ − xᵥ\| over edges uv, and J(x) the sum of deg(v)\|xᵥ\| over vertices v. A real λ is a 1-Laplacian eigenvalue if 0 ∈ ∂I(x) − λ∂J(x) for some nonzero x, with ∂ the subdifferential, which generalises the gradient. The Cheeger constant is the least ratio of cut size to degree sum over nonempty vertex sets S with at most half the total degree.

**Problem.** For every finite connected graph with at least two vertices, the first positive 1-Laplacian eigenvalue equals its Cheeger constant.

**How the definition helps.** On the indicator of S, I is the cut size and J is the degree sum, so the Cheeger constant is a least value of I/J (our own). The coarea formula writes I(x) as an integral of cut sizes of the threshold sets of x (our own explanation). So I(x)/J(x) is at least the Cheeger constant whenever x has degree-weighted median zero (our own). The graph 1-Laplacian Cheeger theorem then shows that the first positive eigenvalue is this least value.

**Paper or page:** [Spectrum of the 1-Laplacian and Cheeger's constant on graphs](https://arxiv.org/abs/1412.1150), [Spectrum of the 1-Laplacian and Cheeger's constant on graphs](https://arxiv.org/abs/1412.1150). It says: “Cheeger's constant, which has only some upper and lower bounds in linear spectral theory, equals to the first non-zero Δ₁ eigenvalue for connected graphs.”

**Sources:**

- [Kung Ching Chang, Spectrum of the 1-Laplacian and Cheeger's constant on graphs, arXiv:1412.1150 (2014)](https://arxiv.org/abs/1412.1150)
- [K. C. Chang, Spectrum of the 1-Laplacian and Cheeger's Constant on Graphs, J. Graph Theory 81, no. 2, 167–207 (2015)](https://doi.org/10.1002/jgt.21871)

### Triangular rank-one perturbations of Laplacians give short spanning-tree counts

**Remember:** A finite graph's weighted Laplacian L is diagonal weighted degrees minus weighted adjacency, and admits a triangular rank-one perturbation if L + uvᵀ is triangular in some vertex order.

*Makes the theorem clean to state or prove.* MSC 05C50 (Graphs and linear algebra (matrices, eigenvalues, etc.)), 05C30, 05C05. arXiv math.CO. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The weighted Laplacian L of a finite graph is the diagonal matrix of weighted degrees minus the weighted adjacency matrix. It admits a triangular rank-one perturbation if L + uvᵀ is triangular for some vectors u, v and some order of the vertices.

**Problem.** If L + uvᵀ is triangular and the entry sums ∑u and ∑v are nonzero, the weighted spanning-tree count is its diagonal product divided by (∑u)(∑v). Threshold and Ferrers graphs admit such perturbations, which gives short proofs of their spanning-tree formulas.

**How the definition helps.** The matrix-tree theorem gives det(L + uvᵀ) = τ(∑u)(∑v), with τ the weighted spanning-tree count (our own), and triangularity makes this determinant the diagonal product. The work is to find the vertex order and the two vectors. The paper finds them for threshold and Ferrers graphs, and shows they exist exactly for special 2-threshold graphs.

**Paper or page:** [Spanning tree enumeration via triangular rank-one perturbations of graph Laplacians](https://arxiv.org/abs/2103.13596v1), [Spanning tree enumeration via triangular rank-one perturbations of graph Laplacians](https://arxiv.org/abs/2103.13596v1), [Spanning tree enumeration via triangular rank-one perturbations of graph Laplacians](https://arxiv.org/abs/2103.13596v1), [Spanning tree enumeration via triangular rank-one perturbations of graph Laplacians](https://arxiv.org/abs/2103.13596v1). It says: “We present new short proofs of known spanning tree enumeration formulae for threshold and Ferrers graphs by showing that the Laplacian matrices of such graphs admit triangular rank-one perturbations.”

**Sources:**

- [Christian Go, Zhong Xuan Khwa, Xinyu Luo, Matthew T. Stamps, Spanning tree enumeration via triangular rank-one perturbations of graph Laplacians, arXiv:2103.13596 (2021)](https://arxiv.org/abs/2103.13596v1)
- [Christian Go, Zhong Xuan Khwa, Xinyu Luo and Matthew T. Stamps, Spanning tree enumeration and nearly triangular graph Laplacians, Discrete Applied Mathematics 320 (2022), 356–369](https://doi.org/10.1016/j.dam.2022.04.022)

### Level-one Lasserre equivalence means equal homomorphism counts from outerplanar graphs

**Remember:** Graphs G and H are homomorphism indistinguishable over outerplanar graphs, plane-drawable with all vertices on the outer face, if each has equally many edge-preserving maps to G and H.

*Makes the theorem clean to state or prove.* MSC 05C60 (Isomorphism problems in graph theory (reconstruction conjecture, etc.) and homomorphisms (subgraph embedding, etc.)), 90C22. arXiv math.CO, cs.CC. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Graphs G and H are homomorphism indistinguishable over outerplanar graphs if every outerplanar graph has equally many edge-preserving vertex maps to G and to H. An outerplanar graph has a plane drawing with every vertex on the outer face.

**Problem.** The Lasserre hierarchy is a sequence of semidefinite programs that test whether two graphs are isomorphic. Its first level, without nonnegativity constraints, fails to separate G and H exactly when they are homomorphism indistinguishable over outerplanar graphs.

**How the definition helps.** The definition turns the failure of a semidefinite program into equal counts of maps from one familiar class of graphs. The paper does the hard part: it matches each level of the hierarchy with a class of labelled graphs. At level one, their underlying graphs are exactly the outerplanar graphs.

**Paper or page:** [Lasserre Hierarchy for Graph Isomorphism and Homomorphism Indistinguishability](https://arxiv.org/abs/2302.10538v3), [Lasserre Hierarchy for Graph Isomorphism and Homomorphism Indistinguishability](https://arxiv.org/abs/2302.10538v3). It says: “The class of unlabelled graphs underlying an element of ℒ₁ coincides with the class of outerplanar graphs.”

**Sources:**

- [David E. Roberson, Tim Seppelt, Lasserre Hierarchy for Graph Isomorphism and Homomorphism Indistinguishability, arXiv:2302.10538 (2024). TheoretiCS, Volume 3 (September 2, 2024) theoretics:12321](https://arxiv.org/abs/2302.10538v3)

### Signing edges by direction turns pushable maps into signed graph homomorphisms

**Remember:** An oriented U, W-bipartite graph signs U→W arcs + and others −; pushing X reverses arcs between X and the rest, just as switching X negates signs on edges between X and the rest.

*True by definition. Confidence: medium.* MSC 05C60 (Isomorphism problems in graph theory (reconstruction conjecture, etc.) and homomorphisms (subgraph embedding, etc.)), 05C20, 05C22. arXiv math.CO. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** An oriented bipartite graph with parts U, W becomes a signed graph: arcs from U to W get +, the others get −. Pushing a vertex set X reverses every arc between X and the rest. Switching X in a signed graph negates the sign of every edge between X and the rest.

**Problem.** A vertex map between two oriented bipartite graphs is a pushable homomorphism exactly when it is a homomorphism of their signed graphs. A pushable homomorphism preserves arcs after some pushing, and a signed homomorphism preserves edges and signs after some switching.

**How the definition helps.** Reversing an arc changes its sign, so each push of the source is the switch of the same vertex set, and the two existence tests match (our own argument). The map may exchange the target parts on a connected component, which reverses every sign there. Switching one whole bipartition class of that component corrects this.

**Paper or page:** [On fundamental results for pushable homomorphisms of oriented graphs](https://arxiv.org/abs/2310.07227v2), [On fundamental results for pushable homomorphisms of oriented graphs](https://arxiv.org/abs/2310.07227v2). It says: “We build a one-to-one correspondence between the equivalence classes of oriented and signed bipartite graphs.”

**Sources:**

- [Tapas Das, Pavan P D, Sagnik Sen, S Taruni, On fundamental results for pushable homomorphisms of oriented graphs, arXiv:2310.07227 (2024)](https://arxiv.org/abs/2310.07227v2)

### Tree homomorphism counts capture colour refinement

**Remember:** Hom(F,G) counts edge-preserving vertex maps from F to G, and G and H are homomorphism-indistinguishable over a graph class when Hom(F,G) = Hom(F,H) for every F in the class.

*Makes the theorem clean to state or prove.* MSC 05C60 (Isomorphism problems in graph theory (reconstruction conjecture, etc.) and homomorphisms (subgraph embedding, etc.)), 68R10. arXiv cs.DS, cs.DM. Level 4: research. Mechanism: Test Against Probes.

**Definition.** The homomorphism count Hom(F,G) is the number of vertex maps from a graph F to a graph G that send edges to edges. Two graphs G and H are homomorphism-indistinguishable over a class of graphs when Hom(F,G) = Hom(F,H) for every F in the class.

**Problem.** Colour refinement starts with one colour and repeatedly recolours each vertex by its old colour and the multiset of its neighbours' colours. It fails to distinguish two finite graphs exactly when they are homomorphism-indistinguishable over finite trees.

**How the definition helps.** After k rounds, a vertex colour records the tree of walks of length k from it, and tree homomorphism counts carry the same information (our own summary). The proof of the equivalence uses Lovász's theory of homomorphism counts.

**Paper or page:** [Lovász Meets Weisfeiler and Leman](https://arxiv.org/abs/1802.08876). It says: “We prove that two graphs G and H are indistinguishable by the color refinement algorithm if and only if, for all trees T, the number Hom(T,G) of homomorphisms from T to G equals the corresponding number Hom(T,H) for H.”

**Sources:**

- [Holger Dell, Martin Grohe, Gaurav Rattan, Lovász Meets Weisfeiler and Leman, arXiv:1802.08876 (2018)](https://arxiv.org/abs/1802.08876)

### Even or infinite cuts characterise cycle partitions of infinite graphs

**Remember:** A cut is the edges with exactly one endpoint in a chosen vertex set, and a cycle partition partitions a graph's edge set into finite cycles.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 05C63 (Infinite graphs), 05C20, 05C45. arXiv math.CO. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** A cut of a graph is the set of edges with exactly one endpoint in a chosen vertex set. A cycle partition of a graph is a partition of its edge set into finite cycles.

**Problem.** An undirected graph admits a cycle partition exactly when each finite cut has even size.

**How the definition helps.** Each cycle meets a cut evenly, so every finite cut of a graph with a cycle partition is even. Nash-Williams’ cycle decomposition theorem supplies the converse. Testing cuts rather than degrees excludes the two-way infinite path, whose degrees are even but which has single-edge cuts (our own example).

**Paper or page:** [On partitioning the edges of an infinite digraph into directed cycles](https://arxiv.org/abs/1704.08830). It says: “Nash-Williams proved that for an undirected graph G the set E(G) can be partitioned into cycles if and only if every cut has either even or infinite number of edges.”

**Sources:**

- [Attila Joó, On partitioning the edges of an infinite digraph into directed cycles, Advances in Combinatorics (2021)](https://doi.org/10.19086/aic.18702)

### Pair coverage equates hypergraph densities

**Remember:** An r-uniform hypergraph F covers pairs if every vertex pair shares an edge; its Lagrangian density is sup r! times edge-weight-product sums over F-free ones with weights ≥ 0 totaling 1.

*Rules out counterexamples.* MSC 05C65 (Hypergraphs), 05C35. arXiv math.CO. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** An r-uniform hypergraph F covers pairs when every two of its vertices lie in a common edge. Give the vertices of an F-free r-uniform hypergraph nonnegative weights that sum to one, and add up the weight products of its edges. The Lagrangian density of F is the supremum of r! times this sum, over all such hypergraphs and weights.

**Problem.** If an r-uniform hypergraph F covers pairs, its Turán density equals its Lagrangian density. The Turán density is the limiting largest edge fraction of F-free hypergraphs.

**How the definition helps.** Pair coverage makes a copy of F in a blow-up use distinct classes, so blow-ups of F-free hypergraphs stay F-free (our own). Blow up an F-free hypergraph, replacing each vertex by a class of copies with sizes proportional to the weights: its edge density tends to r! times the weighted sum (our own). Uniform weights give the reverse bound (our own). Without pair coverage equality fails: graphs without a two-edge path are matchings of density zero, but one edge with equal weights gives one half (our own).

**Paper or page:** [Lagrangian densities of some 3-uniform hypergraphs](https://arxiv.org/abs/2209.13250v1). It says: “In particular, if F covers pairs, then π(F) = πλ(F).”

**Sources:** none listed.

### Vertex-extendability reduces hypergraph stability to checking one vertex

**Remember:** A Turán-density-π r-uniform family is vertex-extendable to C if some ε&gt;0, N make any family-free n≥N-vertex H with min degree ≥ (π/(r−1)!−ε)n<sup>(r−1)</sup> lie in a C-member if some H−v does.

*Makes the theorem clean to state or prove.* MSC 05C65 (Hypergraphs), 05C35. arXiv math.CO. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Fix an r-uniform forbidden family with Turán density π and a target class C. The family is vertex-extendable if some ε &gt; 0 and N make every family-free H on n ≥ N vertices with minimum degree ≥ (π/(r−1)! − ε)n<sup>(r−1)</sup> pass a test. The test: if H − v lies in a member of C for some vertex v, then H does too.

**Problem.** Suppose the forbidden family has positive Turán density, blowing up vertices keeps hypergraphs free of it, and the target class is closed under deleting vertices. Then symmetrized stability and vertex-extendability together give minimum-degree stability: for some ε and N, every such H lies in a member of C.

**How the definition helps.** Vertex-extendability means a failure of the target structure cannot hide behind one deleted vertex (our own explanation). The paper’s stability theorem combines this one-vertex test with stability for symmetrized hypergraphs to give minimum-degree stability.

**Paper or page:** [A unified approach to hypergraph stability](https://arxiv.org/abs/2104.00167v2), [A unified approach to hypergraph stability](https://arxiv.org/abs/2104.00167v2). It says: “We illustrate our approach by giving new short proofs of hypergraph stability results of Pikhurko, Hefetz-Keevash, Brandt-Irwin-Jiang, Bene Watts-Norin-Yepremyan and others.”

**Sources:**

- [Xizhi Liu, Dhruv Mubayi, Christian Reiher, A unified approach to hypergraph stability, arXiv:2104.00167 (2022). J. Combin. Theory Ser. B 158 (2023), 36-62](https://arxiv.org/abs/2104.00167v2)

### Subtracting labels from their caps turns packing problems into domination problems

**Remember:** For integer labels 0 ≤ f(v) ≤ u(v), a packing has label sums on v and its neighbors ≤ k(v), a domination function has ≥ k(v), and its complement is u − f.

*True by definition.* MSC 05C69 (Vertex subsets with special properties (dominating sets, independent sets, cliques, etc.)), 05C70. arXiv math.CO. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Fix integer caps u(v) ≥ 0 and bounds k(v) on a finite graph, and label each vertex by an integer f(v) from 0 to u(v). The labeling is a packing if the sum f(N\[v\]) of labels on v and its neighbours is at most k(v) for every v. It is a domination function if every f(N\[v\]) ≥ k(v), and its complement is the labeling u − f.

**Problem.** Put k′(v) = u(N\[v\]) − k(v), and let u(V) be the sum of all caps. Then the largest total of a packing for bounds k equals u(V) minus the smallest total of a domination function for bounds k′.

**How the definition helps.** The complement of f has sum u(N\[v\]) − f(N\[v\]) on v and its neighbours, which is at least k′(v) exactly when f(N\[v\]) ≤ k(v) (our own). So complementing turns each packing for k into a domination function for k′ and back. The totals of f and its complement add to u(V), so the largest of one is u(V) minus the smallest of the other.

**Paper or page:** [A unified approach for domination and packing problems in graphs](https://arxiv.org/abs/2501.14789v1), [A unified approach for domination and packing problems in graphs](https://arxiv.org/abs/2501.14789v1). It says: “Interestingly, their associated optimization problems turn out to be equivalent, providing insight to explain the observed coincidences in computational complexity results for graph classes”

**Sources:**

- [E. Hinrichsen, G. Nasini, N. Vansteenkiste, A unified approach for domination and packing problems in graphs, arXiv:2501.14789 (2025)](https://arxiv.org/abs/2501.14789v1)

### Unimodular matchings make optimal matching on infinite random trees well posed

**Remember:** A unimodular matching on an edge-rooted tree is a random matching whose root balances mass under nonnegative invariant transports, and optimal maximizes matched root weight.

*Makes the theorem clean to state or prove.* MSC 05C70 (Edge subsets with special properties (factorization, matching, partitioning, covering and packing, etc.)), 05C80, 60J80. arXiv math.PR, math.CO. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A unimodular matching is a random set of edges with no common endpoints whose joint law with an edge-rooted tree makes the root edge typical. That is, for every nonnegative invariant transport, the root's expected mass sent equals its expected mass received. An optimal one maximizes the expected weight of the root edge counted when matched, among such laws with the given weighted tree.

**Problem.** On an edge-rooted unimodular Bienaymé–Galton–Watson tree whose offspring law has finite mean, put independent edge weights with one integrable atomless law, independent of the tree. Then an optimal unimodular matching exists and its law is unique.

**How the definition helps.** On an infinite tree the total matched weight can be infinite or undefined, so the definition optimizes the expected matched weight at a typical edge instead (our own explanation). The mass transport condition makes this root quantity stand for the whole matching. The paper’s optimal matching theorem supplies existence and uniqueness in law.

**Paper or page:** [Optimal Unimodular Matching](https://arxiv.org/abs/2407.03141v2), [Optimal Unimodular Matching](https://arxiv.org/abs/2407.03141v2). It says: “in law, there is a unique optimal unimodular matching for a given unimodular tree.”

**Sources:**

- [Nathanaël Enriquez, Mike Liu, Laurent Ménard, Vianney Perchet, Optimal Unimodular Matching, arXiv:2407.03141 (2025)](https://arxiv.org/abs/2407.03141v2)

### Bidimensionality removes apices and vortices from the Graph Minors Structure Theorem

**Remember:** The bidimensionality of a vertex set X is the largest k with a k × k grid minor whose disjoint connected branch sets all meet X, or 0 if none.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 05C83 (Graph minors), 05C10. arXiv math.CO. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The bidimensionality of a vertex set X is the largest k such that the graph has a k by k grid minor rooted on X, or zero if there is none. Rooted means the grid vertices get disjoint connected branch sets that each meet X, with an edge between the sets of adjacent grid vertices.

**Problem.** Every graph that excludes Kₖ as a minor has a tree decomposition with the following property. In each part, deleting a vertex set of bounded bidimensionality leaves a graph embeddable in a surface of bounded Euler genus, and both bounds depend only on k.

**How the definition helps.** One set of bounded bidimensionality per part replaces the separate lists of apices and vortices (our own reading). The paper’s version of the Graph Minors Structure Theorem supplies the decomposition and both bounds.

**Paper or page:** [The Graph Minors Structure Theorem through Bidimensionality](https://arxiv.org/abs/2306.01724). It says: “This notion allows for the following version of the Graph Minors Structure Theorem (GMST) that avoids the use of apices and vortices”

**Sources:**

- [Dimitrios M. Thilikos and Sebastian Wiederrecht, The Graph Minors Structure Theorem through Bidimensionality, arXiv:2306.01724 (2023)](https://arxiv.org/abs/2306.01724)

### Half-integral packing makes the Erdős–Pósa property hold for every graph

**Remember:** A half-integral packing of models of H in G lets each vertex lie in at most two models, each representing H by disjoint connected sets with edges matching H.

*Makes the theorem clean to state or prove.* MSC 05C83 (Graph minors), 05C35. arXiv math.CO. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A half-integral packing of models of H in G lets each vertex of G lie in at most two models. A model of H is a choice of disjoint connected vertex sets of G, one for each vertex of H, with an edge between the sets of adjacent vertices.

**Problem.** For each finite graph H there is a function f such that the following holds for every positive integer k and finite graph G. Either G has a half-integral packing of k models of H, or at most f(k) vertices meet every model.

**How the definition helps.** Allowing each host vertex two uses gives the packing-or-cover statement for every H, while disjoint models give it only for planar H (our own explanation). Liu’s half-integral Erdős–Pósa theorem supplies the function f.

**Paper or page:** [Delineating Half-Integrality of the Erdős-Pósa Property for Minors: the Case of Surfaces](https://arxiv.org/abs/2406.16647v1). It says: “Recently, Liu confirmed a conjecture of Thomas and showed that every graph has the half-integral Erdős-Pósa property for minors.”

**Sources:**

- [Christophe Paul, Evangelos Protopapas, Dimitrios M. Thilikos, Sebastian Wiederrecht, Delineating Half-Integrality of the Erdős-Pósa Property for Minors: the Case of Surfaces, arXiv:2406.16647 (2024)](https://arxiv.org/abs/2406.16647v1)
- [Neil Robertson and Paul Seymour, Graph minors. V. Excluding a planar graph, Journal of Combinatorial Theory, Series B (1986)](https://doi.org/10.1016/0095-8956(86)90030-4)

### Requiring pairwise shared vertices makes strict brambles detect cycles exactly

**Remember:** A strict bramble is a nonempty family of connected subgraphs that pairwise share a vertex, with order the fewest vertices meeting every member.

*Rules out counterexamples.* MSC 05C83 (Graph minors), 05C38. arXiv math.CO. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** A strict bramble is a nonempty family of connected subgraphs in which every two members share a vertex, and its order is the least number of vertices meeting every member. An ordinary bramble also lets two members merely touch by an edge.

**Problem.** A finite simple graph with at least one vertex is a forest exactly when every strict bramble has order one.

**How the definition helps.** In a forest the members are subtrees, and pairwise-intersecting subtrees share a vertex by the Helly property, so the order is one. In a cycle, split the vertices into three nonempty consecutive blocks; the three unions of two blocks meet pairwise but share no vertex (our own construction). Ordinary brambles already fail on one edge, whose two endpoints touch but share no vertex (our own example).

**Paper or page:** [On Strict Brambles](https://arxiv.org/abs/2201.05783v1). It says: “The strict bramble number of G can be seen as a way to extend the notion of acyclicity, departing from the fact that (non-empty) acyclic graphs are exactly the graphs where every strict bramble has order one.”

**Sources:**

- [Emmanouil Lardas, Evangelos Protopapas, Dimitrios M. Thilikos, Dimitris Zoros, On Strict Brambles, arXiv:2201.05783 (2022)](https://arxiv.org/abs/2201.05783v1)
- [Emmanouil Lardas, Evangelos Protopapas, Dimitrios M. Thilikos and Dimitris Zoros, On Strict Brambles, Graphs and Combinatorics 39 (2023), article 24](https://doi.org/10.1007/s00373-023-02618-y)

### Requiring nonempty families makes the cross-intersecting size bound nontrivial

**Remember:** Two set families cross-intersect when every set in one meets every set in the other, with both required nonempty to rule out the empty family.

*Rules out counterexamples.* MSC 05D05 (Extremal set theory). arXiv math.CO. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Two families of sets cross-intersect when every set in one meets every set in the other. Requiring both families to be nonempty rules out the vacuous pair of all k-sets with the empty family.

**Problem.** For nonempty cross-intersecting families A and B of k-subsets of an n-set with n ≥ 2k, \|A\| + \|B\| is at most the larger of two totals. Either both families are all k-sets through one point, or A is one set F and B is all k-sets meeting F.

**How the definition helps.** Without nonemptiness, all k-sets with the empty family would beat both constructions; for n = 5 and k = 2 it totals ten against eight (our own example). The Hilton–Milner bound for two nonempty uniform families supplies the upper bound.

**Paper or page:** [Non-empty pairwise cross-intersecting families](https://arxiv.org/abs/2306.03473v2). It says: “If 𝒜₁, 𝒜₂, …, 𝒜ₜ ⊂ \[n\] choose k are non-empty pairwise cross-intersecting families”

**Sources:**

- [Yang Huang, Yuejian Peng, Non-empty pairwise cross-intersecting families, arXiv:2306.03473 (2024)](https://arxiv.org/abs/2306.03473v2)

### Double posets make the antipode of quasisymmetric functions reverse one order

**Remember:** A double poset equips finite E with two strict partial orders; its E-partitions map E to ℤ<sub>&gt;0</sub> weakly increasing on the first and strictly where the second reverses it.

*Makes the theorem clean to state or prove.* MSC 05E05 (Symmetric functions and generalizations), 06A11, 16T05. arXiv math.CO. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A double poset is a finite set E with two strict partial orders. An E-partition maps E to the positive integers, weakly increasing along the first order and strictly where the second order reverses it. The generating function of the double poset is the sum, over all E-partitions φ, of the product of the variables x\_φ(e) for e in E.

**Problem.** If the second order is total, the antipode sends the generating function to (−1)<sup>\|E\|</sup> times the generating function with the first order reversed. The antipode is the map that plays the role of the inverse in the Hopf algebra of quasisymmetric functions.

**How the definition helps.** Reversing the first order gives another double poset, so the answer is again a generating function of the same kind (our own explanation). The Malvenuto–Reutenauer antipode formula supplies the sign and this identification.

**Paper or page:** [Double posets and the antipode of QSym](https://arxiv.org/abs/1509.08355v3), [Double posets and the antipode of QSym](https://arxiv.org/abs/1509.08355v3). It says: “We prove a formula for the antipode of this function that holds under certain conditions (which are satisfied when the second order of the double poset is total, but also in some other cases)”

**Sources:**

- [Darij Grinberg, Double posets and the antipode of QSym, arXiv:1509.08355 (2017). The Electronic Journal of Combinatorics 24(2) (2017), \#P2.22 (published with minor changes to Section 2 and without ancillary file)](https://arxiv.org/abs/1509.08355v3)

### Orbit counts constrain cyclic sieving

**Remember:** For ⟨g⟩ of order m acting on finite X and primitive m-th root ω, a polynomial f exhibits cyclic sieving when every f(ωʲ) counts points fixed by gʲ.

*Rules out counterexamples.* MSC 05E18 (Group actions on combinatorial structures), 05A15. arXiv math.CO. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let a cyclic group of order m, generated by g, act on a finite set X, and let ω be a primitive m-th root of unity. A polynomial f exhibits cyclic sieving if f(ωʲ) is the number of points of X fixed by gʲ, for every integer j.

**Problem.** If f exhibits cyclic sieving, then for each divisor d of m the sum of μ(d/j)f(ωʲ) over the divisors j of d is nonnegative, where μ is the Möbius function. So nonnegative integer values of f at the roots of unity do not suffice for cyclic sieving.

**How the definition helps.** The points fixed by gʲ are those in orbits whose size divides j, so Möbius inversion makes the sum the number of points in orbits of size d (our own argument). For m = 4, the polynomial 4 + 2q + 2q³ takes the values 8, 4, 0, 4 at 1, i, −1, −i. This is impossible, since the 4 points fixed by g would also be fixed by g².

**Paper or page:** [Skew Schur polynomials and cyclic sieving phenomenon](https://arxiv.org/abs/2112.12394v3). It says: “Then there exists an action of a cyclic group C of order m on X such that (X, C, f(q)) exhibits the cyclic sieving phenomenon if and only if for each d ∣ m, ∑\[j ∣ d\] μ(d/j)f(ωₘʲ) ≥ 0.”

**Sources:** none listed.

### A useless edge makes both path complexes cones, hence contractible

**Remember:** For s ≠ t in a finite digraph, a useless edge lies on no directed s-t path; the path-free complex has edge sets with none, and path-missing has those whose complement has one.

*True by definition.* MSC 05E45 (Combinatorial aspects of simplicial complexes), 05C38. arXiv math.CO, math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Fix vertices s ≠ t in a finite digraph. An edge is useless if no directed path from s to t uses it. The path-free complex has the edge sets containing no such path, and the path-missing complex has those whose complement contains one.

**Problem.** If the graph has a useless edge e and some directed path from s to t, then both complexes are cones with apex e. So both complexes are contractible.

**How the definition helps.** Adding or removing a useless edge e never changes whether an edge set contains a directed path from s to t. So adding e to a face of either complex leaves a face, which is what a cone with apex e means (our own explanation). A cone is contractible.

**Paper or page:** [The path-missing and path-free complexes of a directed graph](https://arxiv.org/abs/2102.07894v3). It says: “Assume that G has a useless edge e. Then, both 𝒫ℱ(G) and 𝒫ℳ(G) are cones with apex e.”

**Sources:**

- [Darij Grinberg, Lukas Katthän, Joel Brewster Lewis, The path-missing and path-free complexes of a directed graph, arXiv:2102.07894 (2025)](https://arxiv.org/abs/2102.07894v3)

### Effective resistance as an orthogonal projection makes Foster's theorem a trace identity

**Remember:** With positive weights w(σ) on p-simplices, if P orthogonally projects real p-chains onto the boundary kernel's orthogonal complement, effective resistance is r(σ) = P(σ,σ)/w(σ).

*True by definition.* MSC 05E45 (Combinatorial aspects of simplicial complexes), 05C50, 55U10. arXiv math.CO, math.AT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let a finite simplicial complex have a positive weight w(σ) on each p-simplex σ. Let P be the orthogonal projection of real p-chains, in the weighted inner product, onto the orthogonal complement of the kernel of the boundary map. The effective resistance of σ is r(σ) = P(σ,σ)/w(σ), where P(σ,σ) is the diagonal entry of P at σ.

**Problem.** For a finite weighted simplicial complex and each degree p, the sum of w(σ)·r(σ) over all p-simplices σ equals the rank of the boundary map on p-chains. For a graph and p = 1 this is Foster's theorem: the sum equals the number of vertices minus the number of connected components.

**How the definition helps.** The sum of w(σ)r(σ) is the trace of P, and the trace of a projection is its rank (our own explanation). That rank is the codimension of the boundary kernel, which is the rank of the boundary map. The paper’s resistance operator theorem supplies the projection formula.

**Paper or page:** [Effective Resistance in Simplicial Complexes as Bilinear Forms: Generalizations and Properties](https://arxiv.org/abs/2511.10749v1), [Effective Resistance in Simplicial Complexes as Bilinear Forms: Generalizations and Properties](https://arxiv.org/abs/2511.10749v1). It says: “The p-th effective resistance operator 𝒯ₚ = ∂ₚ∗(∂ₚ∗)⁺ on chains is the orthogonal projection”

**Sources:**

- [Inés García-Redondo, Claudia Landi, Sarah Percival, Anda Skeja, Bei Wang, Ling Zhou, Effective Resistance in Simplicial Complexes as Bilinear Forms: Generalizations and Properties, arXiv:2511.10749 (2025)](https://arxiv.org/abs/2511.10749v1)
