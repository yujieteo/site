### Logarithms linearize Mellin convolution

**Remember:** On (0, ∞) with invariant measure dy/y, Mellin convolution is (f ∗ g)(x) = ∫f(y)g(x/y)dy/y and the Mellin transform at iξ is ∫f(x)x<sup>(iξ)</sup>dx/x.

*True by definition.* MSC 43A32 (Other transforms and operators of Fourier type), 43A70. arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Mellin convolution on the positive numbers is (f ∗ g)(x) = ∫f(y)g(x/y)dy/y, using the scaling-invariant measure dy/y. The Mellin transform of f at the imaginary point iξ is ∫f(x)x<sup>(iξ)</sup>dx/x.

**Problem.** For f and g integrable against dx/x on the positive half-line, logarithmic coordinates turn their Mellin convolution into ordinary convolution. Its Mellin transform on the imaginary axis is the product of their transforms.

**How the definition helps.** The substitution y = exp(u) turns dy/y into ordinary length and ratios into differences, so the integral becomes ordinary convolution. The Mellin kernel x<sup>(iξ)</sup> becomes exp(iξu), so the Fourier convolution theorem gives the product (our own).

**Wikipedia:** [Mellin transform](https://en.wikipedia.org/wiki/Mellin_transform). It says: “Notice that dx/x is a Haar measure on the multiplicative group ℝ₊× and x ↦ xˢ is a (generally non-unitary) multiplicative character.”

**Sources:** none listed.

### Compact kernels let Haar measure descend

**Remember:** For compact normal N ◁ G, a left Haar measure μ is nonzero, left-invariant, Borel, and finite on compact sets, pushing forward along π: G → G/N to μ(π⁻¹(E)).

*Rules out counterexamples.* MSC 43A05 (Measures on groups and semigroups, etc.). arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let N be a compact normal subgroup of a second-countable locally compact group G, with quotient map π: G → G/N. A left Haar measure is a nonzero left-invariant Borel measure that is finite on compact sets. The pushforward of a left Haar measure μ gives each Borel set E ⊂ G/N the mass μ(π⁻¹(E)).

**Problem.** Pushing Haar measure to the quotient by a compact normal subgroup gives Haar measure. Without compactness the pushforward can be infinite on every nonempty open set.

**How the definition helps.** The preimage of a compact set under π is compact because N is compact, so the pushforward is finite on compact sets. It is left invariant because π is a homomorphism, and it is nonzero, so it is a Haar measure (our own). For ℝ modulo ℤ, an open arc lifts to infinitely many disjoint intervals of equal positive length, so its mass is infinite.

**Paper or page:** [Synthetic properties of locally compact groups: preservation and transference](https://arxiv.org/abs/2111.12005), [Synthetic properties of locally compact groups: preservation and transference](https://arxiv.org/abs/2111.12005). It says: “μ(π⁻¹(E)) = λ(N)ν(E)”

**Sources:**

- [M. Anoussis, G. K. Eleftherakis, A. Katavolos, Synthetic properties of locally compact groups: preservation and transference](https://arxiv.org/abs/2111.12005)

### Open images preserve Haar null preimages

**Remember:** A continuous homomorphism θ: G → H between second-countable locally compact groups has open image when θ(G) contains an identity neighborhood in H.

*Rules out counterexamples.* MSC 43A05 (Measures on groups and semigroups, etc.), 43A85. arXiv math.FA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A continuous homomorphism θ: G → H between second-countable locally compact groups has open image if θ(G) contains a neighborhood of the identity in H.

**Problem.** The preimage of every target Haar-null set is Haar-null exactly when the homomorphism has open image.

**How the definition helps.** The open image is an open subgroup, and Haar measure of H restricts to a Haar measure on it. Weil's integration formula along the kernel then shows that preimages of null sets are null (our own). Conversely, the image is σ-compact with full preimage, so preservation of null sets gives it positive measure, and a subgroup of positive measure is open (our own). For ℤ inside ℝ, the null set {0} pulls back to a set of counting measure one.

**Paper or page:** [Synthetic properties of locally compact groups: preservation and transference](https://arxiv.org/abs/2111.12005). It says: “The following are equivalent: (i) θ∗(μ) ≪ ν (ii) θ(G) is an open subgroup of H.”

**Sources:**

- [M. Anoussis, G. K. Eleftherakis, A. Katavolos, Synthetic properties of locally compact groups: preservation and transference](https://arxiv.org/abs/2111.12005)

### Unimodularity makes inversion measure-preserving

**Remember:** A left Haar measure is nonzero, regular Borel, finite on compact sets, and left-invariant, and a locally compact Hausdorff group is unimodular if it is also right-invariant.

*True by definition.* MSC 43A05 (Measures on groups and semigroups, etc.). arXiv math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A left Haar measure on a locally compact Hausdorff group is a nonzero regular Borel measure, finite on compact sets and invariant under left translations. The group is unimodular if that measure is also invariant under right translations.

**Problem.** Inversion preserves left Haar measure exactly when the group is unimodular.

**How the definition helps.** Inversion turns a left Haar measure into a right one, which in a unimodular group is a left Haar measure and so a positive multiple c of the original (our own). Applying inversion twice gives c² = 1, so c = 1 (our own). Conversely, inversion invariance makes the left measure right invariant (our own).

**nLab:** [Haar integral](https://ncatlab.org/nlab/show/Haar+integral). It says: “The left and the right Haar measure may or may not coincide, groups for which they coincide are called unimodular.”

**Sources:** none listed.

### Amenability gives invariant measures through its fixed-point definition

**Remember:** A locally compact group G is amenable when every continuous affine G-action on a nonempty compact convex set in a locally convex Hausdorff space has a common fixed point.

*True by definition.* MSC 43A07 (Means on groups, semigroups, etc.; amenable groups), 37A15. arXiv math.GR, math.DS. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A locally compact group G is amenable if each of its continuous affine actions on a compact convex set has a common fixed point. Here a compact convex set means a nonempty compact convex subset of a locally convex Hausdorff space.

**Problem.** If an amenable group acts continuously on a nonempty compact metric space X, then X has an invariant Borel probability measure.

**How the definition helps.** The Borel probability measures on X form such a compact convex set in the weak-star topology, by Riesz representation and Banach–Alaoglu (our own). G acts on them continuously and affinely by pushforward, so the action has a fixed point, which is an invariant measure (our own).

**Wikipedia:** [Amenable group](https://en.wikipedia.org/wiki/Amenable_group). It says: “Fixed-point property. Any action of the group by continuous affine transformations on a compact convex subset of a (separable) locally convex topological vector space has a fixed point.”

**Sources:**

- [M. M. Day, Fixed-point theorems for compact convex sets, Illinois J. Math. 5 (1961) 585–590](https://doi.org/10.1215/ijm/1255631582)

### Building elementary amenable groups by amenability-preserving steps makes them amenable

**Remember:** Elementary amenable groups form the smallest class containing all finite and abelian groups and closed under isomorphism, subgroups, quotients, extensions, and directed unions.

*True by definition.* MSC 43A07 (Means on groups, semigroups, etc.; amenable groups), 20F65. arXiv math.GR. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** The class of elementary amenable groups is the smallest class of groups that contains all finite groups and all abelian groups and is closed under isomorphism, subgroups, quotients, extensions and directed unions.

**Problem.** Every elementary amenable group is amenable, and in particular so is every solvable group. More generally, any property of groups that holds for finite and abelian groups and survives subgroups, quotients, extensions and directed unions holds for every elementary amenable group.

**How the definition helps.** The amenable groups form a class that contains the finite and abelian groups and is closed under the same operations, and the smallest such class lies inside every such class. A solvable group is built from abelian groups by finitely many extensions (our own). The work went into the closure theorems for amenability under subgroups, quotients, extensions and directed unions. The converse fails: the Grigorchuk group is amenable but not elementary amenable.

**Wikipedia:** [Elementary amenable group](https://en.wikipedia.org/wiki/Elementary_amenable_group), [Grigorchuk group](https://en.wikipedia.org/wiki/Grigorchuk_group). It says: “Since finite groups and abelian groups are amenable, every elementary amenable group is amenable - however, the converse is not true.”

**Sources:**

- [C. Chou, Elementary amenable groups, Illinois Journal of Mathematics 24 (1980), 396–407](https://doi.org/10.1215/ijm/1256047608)

### Coset representatives transfer invariant means

**Remember:** An amenable discrete group has a left-invariant positive linear functional sending 1 to 1 on bounded real functions, extended from H by E(f)(ht) = f(h).

*True by definition.* MSC 43A07 (Means on groups, semigroups, etc.; amenable groups). arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A discrete group G is amenable if it has an invariant mean. An invariant mean is a positive linear functional on bounded real functions on G that sends 1 to 1 and ignores left translation. Choose one representative t in each right coset Ht of a subgroup H, and extend a bounded f on H by E(f)(ht) = f(h).

**Problem.** Every subgroup of an amenable discrete group is amenable.

**How the definition helps.** The extension E commutes with left shifts by H, keeps positivity and sends 1 to 1 (our own). So the mean of G applied to E(f) is an invariant mean on H. Simply restricting an invariant finitely additive probability to H can fail, because H may get mass zero.

**Wikipedia:** [Amenable group](https://en.wikipedia.org/wiki/Amenable_group). It says: “Every (closed) subgroup of an amenable group is amenable.”

**Sources:**

- [Mahlon M. Day, Amenable semigroups (1957)](https://doi.org/10.1215/ijm/1255380675)

### Directed unions preserve amenability

**Remember:** A discrete group is amenable when every finite K and ε &gt; 0 admit a nonempty finite Følner set F with \|gF △ F\| &lt; ε\|F\| for all g ∈ K.

*True by definition.* MSC 43A07 (Means on groups, semigroups, etc.; amenable groups). arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A discrete group is amenable, in Følner's form, if each finite set K and each ε &gt; 0 admit a Følner set F. A Følner set is a nonempty finite set with \|gF △ F\| &lt; ε\|F\| for every g ∈ K.

**Problem.** A directed union of amenable discrete subgroups is amenable. Directed means any two subgroups in the family lie in a third.

**How the definition helps.** In a directed union, any finite K lies in one subgroup, and a Følner set of that subgroup passes the same test in the union (our own). Følner's theorem makes this form equivalent to having an invariant mean.

**Wikipedia:** [Amenable group](https://en.wikipedia.org/wiki/Amenable_group). It says: “if a group can be written as a directed union of amenable subgroups, then it is amenable.”

**Sources:**

- [Erling Følner, On groups with full Banach mean value (1955)](https://doi.org/10.7146/math.scand.a-10442)

### Fixed points preserve amenable extensions

**Remember:** A locally compact group is amenable when every separately continuous affine action on a nonempty compact convex set in a locally convex Hausdorff space has a common fixed point.

*True by definition.* MSC 43A07 (Means on groups, semigroups, etc.; amenable groups). arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** By Day's criterion, a locally compact group is amenable if each of its affine actions on a compact convex set has a common fixed point. The set is nonempty and lies in a locally convex Hausdorff space, and the action is separately continuous.

**Problem.** A locally compact group with a closed normal amenable subgroup and an amenable quotient is amenable.

**How the definition helps.** The points fixed by the normal subgroup N form a nonempty compact convex set, and normality makes the whole group map this set to itself (our own). N acts trivially there, so the quotient acts, and its fixed point is fixed by the whole group (our own). Day's theorem matches this criterion with the invariant-mean definition.

**Paper or page:** [Amenability of group actions on compact spaces and the associated Banach algebras](https://arxiv.org/abs/2504.08357). It says: “then K has a G–fixed point.”

**Sources:**

- [Mahlon M. Day, Fixed-point theorems for compact convex sets (1961)](https://doi.org/10.1215/ijm/1255631582)

### Følner overlaps give positive definite coefficients

**Remember:** An amenable discrete group has nonempty finite Følner sets F with \|gF △ F\| &lt; ε\|F\| for every finite K and ε &gt; 0, with overlap function φ(g) = \|F ∩ gF\|/\|F\|.

*True by definition. Confidence: medium.* MSC 43A07 (Means on groups, semigroups, etc.; amenable groups), 43A35. arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For finite K and ε &gt; 0, a Følner set is a nonempty finite set F with \|gF△F\| &lt; ε\|F\| for all g ∈ K. An amenable discrete group has a Følner set for every K and ε. The overlap function of F is φ(g) = \|F ∩ gF\|/\|F\|.

**Problem.** For any finite subset of an amenable discrete group, normalized positive definite functions of finite support approximate one uniformly there. Normalized means φ(e) = 1, and positive definite means each finite matrix with entries φ(x⁻¹y) is positive semidefinite.

**How the definition helps.** Since φ(g) = 1 − \|gF △ F\|/(2\|F\|), φ is within ε/2 of one on K, and it vanishes off the finite set FF⁻¹ (our own). It is positive definite because φ(x⁻¹y) is the inner product of the normalized indicators of xF and yF. Følner's theorem links this set condition to the invariant-mean definition.

**Wikipedia:** [Amenable group](https://en.wikipedia.org/wiki/Amenable_group). It says: “For every finite (or compact) subset F of G there is a measurable subset U of G with finite positive Haar measure”

**Paper or page:** [Proper cocycles, measure equivalence and Lₚ-Fourier multipliers](https://arxiv.org/abs/2506.18320). It says: “there exists a sequence of unital positive definite functions (mₙ)ₙ≥₀ ⊂ A(G) such that mₙ → 1 uniformly on compact sets”

**Sources:**

- [Erling Følner, On groups with full Banach mean value (1955)](https://doi.org/10.7146/math.scand.a-10442)

### Følner sets show that infinite amenable groups have no expanding finite quotients

**Remember:** With finite S, an amenable group has nonempty finite F with &lt; δ\|F\| of SF outside F for all δ &gt; 0; bounded-degree expanders have out-edge-to-size ratios ≥ c &gt; 0 on ≤ half the vertices.

*True by definition. Confidence: medium.* MSC 43A07 (Means on groups, semigroups, etc.; amenable groups), 05C48, 20E26. arXiv math.GR, math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A group G with finite generating set S is amenable, in Følner's form, if for every δ &gt; 0 there is a finite nonempty set F ⊂ G such that fewer than δ\|F\| elements of SF lie outside F. A family of finite graphs of bounded degree is an expander family if their Cheeger constants are bounded below by a positive number; the Cheeger constant is the least ratio of the number of edges leaving a vertex set to its size, over sets with at most half the vertices.

**Problem.** Let G be an infinite amenable group with finite generating set S, and let N<sub>1</sub> ⊃ N<sub>2</sub> ⊃ … be normal subgroups of finite index with trivial intersection. Then the Cayley graphs of the quotients G/N<sub>i</sub> with respect to the image of S are not an expander family.

**How the definition helps.** Push a Følner set F into G/N<sub>i</sub>. For large i the map is injective on F, because N<sub>i</sub> meets the finite set F⁻¹F only in the identity, the image is at most half of the large quotient, and fewer than \|S\|·δ\|F\| edges leave it (our own). So the Cheeger constants tend to 0. The work went into the equivalence of Følner's condition with the invariant-mean definition.

**Wikipedia:** [Følner sequence](https://en.wikipedia.org/wiki/F%C3%B8lner_sequence), [Cheeger constant (graph theory)](https://en.wikipedia.org/wiki/Cheeger_constant_%28graph_theory%29). It says: “With the original definition of Følner sequence, a group has a Følner sequence if and only if it is countable and amenable.”

**Sources:**

- [A. Lubotzky, Discrete Groups, Expanding Graphs and Invariant Measures, Birkhäuser, 1994](https://doi.org/10.1007/978-3-0346-0332-4)

### Følner's boundary condition makes amenability a quasi-isometry invariant

**Remember:** A finitely generated group is amenable when for every ε &gt; 0 its Cayley graph has a finite nonempty vertex set F with at most ε\|F\| adjacent vertices outside F.

*True by definition. Confidence: medium.* MSC 43A07 (Means on groups, semigroups, etc.; amenable groups), 20F65, 51F30. arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finitely generated group is amenable, in Følner's form, if for every ε &gt; 0 its Cayley graph has a finite nonempty set F of vertices whose boundary has at most ε\|F\| elements. The boundary of F is the set of vertices outside F that are joined to F by an edge.

**Problem.** If two finitely generated groups are quasi-isometric and one of them is amenable, then so is the other.

**How the definition helps.** The boundary condition uses only vertices, edges and counting in a graph of bounded degree, so it can be carried across a quasi-isometry f between Cayley graphs (our own). Replace f(F) by its C-neighbourhood for a suitable constant C: its size is at least \|F\| divided by a constant, because f sends boundedly many vertices to each vertex, and each of its boundary vertices lies within a bounded distance of the image of the boundary of F (our own). Bounded degree turns each bounded distance into a constant factor, so a small ratio of boundary to size stays small (our own). The work went into Følner's theorem that this condition is equivalent to an invariant mean, a notion with no clear way across a map that is not a homomorphism.

**Wikipedia:** [Quasi-isometry](https://en.wikipedia.org/wiki/Quasi-isometry), [Følner sequence](https://en.wikipedia.org/wiki/F%C3%B8lner_sequence), [Geometric group theory](https://en.wikipedia.org/wiki/Geometric_group_theory). It says: “The following are some examples of properties of group Cayley graphs that are invariant under quasi-isometry”

**Sources:**

- [E. Følner, On groups with full Banach mean value, Mathematica Scandinavica 3 (1955) 243–254](https://doi.org/10.7146/math.scand.a-10442)

### Invariant means forbid paradoxical decompositions, so the free group of rank two is not amenable

**Remember:** An amenable discrete group has a left-invariant finitely additive probability measure on all subsets; it is paradoxical if disjoint subsets split into two lists each translating to cover G.

*True by definition.* MSC 43A07 (Means on groups, semigroups, etc.; amenable groups), 20E05. arXiv math.GR. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A discrete group G is amenable if it has an invariant mean: a finitely additive measure μ on all subsets of G with μ(G) = 1 and μ(gA) = μ(A) for every g in G. G is paradoxical if it has pairwise disjoint subsets A<sub>1</sub>, …, A<sub>n</sub>, B<sub>1</sub>, …, B<sub>m</sub> and elements g<sub>i</sub>, h<sub>j</sub> such that the sets g<sub>i</sub> A<sub>i</sub> cover G and the sets h<sub>j</sub> B<sub>j</sub> also cover G.

**Problem.** No amenable group is paradoxical. The free group F<sub>2</sub> on a and b is paradoxical, so neither F<sub>2</sub> nor any group that contains it is amenable.

**How the definition helps.** Apply the mean to a paradoxical decomposition: 1 = μ(G) ≥ Σ μ(A<sub>i</sub>) + Σ μ(B<sub>j</sub>) = Σ μ(g<sub>i</sub> A<sub>i</sub>) + Σ μ(h<sub>j</sub> B<sub>j</sub>) ≥ μ(G) + μ(G) = 2, which is impossible (our own). For F<sub>2</sub>, sort the reduced words by their first letter: the words that start with a, together with a times the words that start with a⁻¹, give all of F<sub>2</sub>, and the same holds for b. The step to groups that contain F<sub>2</sub> uses the theorem that subgroups of amenable groups are amenable, and the hard direction is Tarski's converse, that every non-amenable group is paradoxical.

**Wikipedia:** [Banach–Tarski paradox](https://en.wikipedia.org/wiki/Banach%E2%80%93Tarski_paradox), [Paradoxical set](https://en.wikipedia.org/wiki/Paradoxical_set). It says: “Tarski proved that amenable groups are precisely those for which no paradoxical decompositions exist.”

**Sources:** none listed.

### Invariant means make quotients of amenable groups amenable

**Remember:** A locally compact Hausdorff group is amenable if its bounded real functions with f(gx) → f(x) uniformly as g → e admit a left-invariant positive linear functional sending 1 to 1.

*True by definition. Confidence: medium.* MSC 43A07 (Means on groups, semigroups, etc.; amenable groups). arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A locally compact Hausdorff group is amenable if it has an invariant mean on its bounded right uniformly continuous real functions. Such a function f has f(gx) → f(x) uniformly in x as g → e. An invariant mean is a positive linear functional that sends 1 to 1 and ignores left translation.

**Problem.** Let G be amenable and N a closed normal subgroup. Then the quotient G/N is amenable.

**How the definition helps.** Pulling a function back from G/N to G keeps right uniform continuity and commutes with left translation (our own). So the mean of G composed with pullback is an invariant mean on G/N. With Følner sets instead, images of nearly invariant sets can have unequal fibre sizes, so this direct argument fails (our own).

**Wikipedia:** [Amenable group](https://en.wikipedia.org/wiki/Amenable_group). It says: “Every quotient of an amenable group is amenable.”

**Sources:**

- [M. M. Day, Amenable semigroups, Illinois Journal of Mathematics 1 (1957)](https://doi.org/10.1215/ijm/1255380675)

### Mean averaging makes bounded actions unitary

**Remember:** A right-invariant mean M on L∞(G) is a right-invariant positive linear functional with M(1) = 1, giving bounded π the averaged inner product \[u,v\] = M(g ↦ ⟨π(g)u,π(g)v⟩).

*True by definition.* MSC 43A07 (Means on groups, semigroups, etc.; amenable groups), 43A65. arXiv math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A right-invariant mean M on a locally compact group G is a positive linear functional on L∞(G) with M(1) = 1 that ignores right translation. An amenable group has one. The averaged inner product of a bounded representation π on a Hilbert space is \[u,v\] = M(g ↦ ⟨π(g)u,π(g)v⟩).

**Problem.** Every uniformly bounded, strongly continuous Hilbert space representation of a locally compact amenable group is unitary for an equivalent inner product. Strong continuity means that each vector moves continuously.

**How the definition helps.** Moving both vectors by π(h) only right-translates the averaged function, so right invariance of M makes every π(h) preserve the averaged inner product (our own). The operators π(g) and their inverses π(g⁻¹) are uniformly bounded. This gives constants 0 &lt; c ≤ C with c‖u‖² ≤ \[u,u\] ≤ C‖u‖², so the new norm is equivalent.

**nLab:** [unitarization](https://ncatlab.org/nlab/show/unitarization). It says: “every bounded strong-operator-continuous representation of a locally compact amenable group on a Hilbert space ℋ is unitarizable.”

**Sources:** none listed.

### Means as finitely additive measures make a two-sided invariant mean one integral away

**Remember:** A discrete group G is amenable when it has a left-invariant mean: a finitely additive probability measure μ on all subsets with μ(gA) = μ(A) for all g ∈ G.

*True by definition.* MSC 43A07 (Means on groups, semigroups, etc.; amenable groups). arXiv math.GR, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A discrete group G is amenable if it has a left-invariant mean: a finitely additive probability measure μ on all subsets of G with μ(gA) = μ(A) for every g in G and every subset A.

**Problem.** Every amenable discrete group has a finitely additive probability measure on its subsets that is invariant under both left and right translation.

**How the definition helps.** A finitely additive probability measure integrates bounded functions, and left invariance of μ makes this integral invariant under left translation of the function. Set ν(A) = ∫ μ(Ag) dμ(g). Left invariance of μ gives ν(hA) = ν(A) term by term, and replacing g by kg in the integral gives ν(Ak) = ν(A) (our own). The work went into the identification of finitely additive measures with means on bounded functions, which is what makes the integral exist and be invariant.

**Wikipedia:** [Amenable group](https://en.wikipedia.org/wiki/Amenable_group). It says: “If a group has a left-invariant measure μ, it automatically has a bi-invariant one, which can be defined as”

**Sources:**

- [M. M. Day, Amenable semigroups, Illinois Journal of Mathematics 1 (1957), 509–544](https://doi.org/10.1215/ijm/1255380675)

### The fixed-point definition makes locally compact abelian groups amenable

**Remember:** A locally compact Hausdorff group is amenable when every continuous affine action on a nonempty compact convex subset of a locally convex Hausdorff space has a common fixed point.

*True by definition.* MSC 43A07 (Means on groups, semigroups, etc.; amenable groups), 47H10. arXiv math.GR, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A locally compact Hausdorff group is amenable if each of its continuous affine actions on a compact convex set has a common fixed point. Here a compact convex set means a nonempty compact convex subset of a locally convex Hausdorff space.

**Problem.** Every locally compact Hausdorff abelian group is amenable.

**How the definition helps.** For an abelian group the acting maps all commute with each other. The Markov–Kakutani theorem gives a common fixed point for any family of commuting continuous affine maps on a nonempty compact convex set. The work lies in that theorem and in the theorem equating the fixed-point and invariant-mean definitions.

**Wikipedia:** [Amenable group](https://en.wikipedia.org/wiki/Amenable_group). It says: “For locally compact abelian groups, this property is satisfied as a result of the Markov–Kakutani fixed-point theorem.”

**Sources:**

- [S. Kakutani, Two fixed-point theorems concerning bicompact convex sets, Proc. Imp. Acad. Tokyo 14 (1938)](https://doi.org/10.3792/pia/1195579652)

### The Følner definition makes the integers and slow-growing groups amenable

**Remember:** A discrete group is amenable when every finite K and ε &gt; 0 admit a nonempty finite Følner set S with \|gS △ S\| &lt; ε\|S\| for every g ∈ K.

*True by definition.* MSC 43A07 (Means on groups, semigroups, etc.; amenable groups), 20F69. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A discrete group is amenable, in Følner's form, if each finite set K and each ε &gt; 0 admit a Følner set S. A Følner set is a nonempty finite set with \|gS △ S\| &lt; ε\|S\| for every g ∈ K.

**Problem.** The integers are amenable. So are finitely generated groups of subexponential growth, meaning their balls in a finite generating set grow more slowly than every exponential.

**How the definition helps.** In ℤ, shifting an interval by g changes at most 2\|g\| elements, so long intervals pass the test (our own). In a group of subexponential growth, for fixed k some radii r have \|Bᵣ₊ₖ\|/\|Bᵣ\| close to one, since a uniform gap would force exponential growth. A shift of length at most k changes at most 2(\|Bᵣ₊ₖ\| − \|Bᵣ\|) elements of the ball Bᵣ (our own).

**Wikipedia:** [Amenable group](https://en.wikipedia.org/wiki/Amenable_group). It says: “The group of integers is amenable (a sequence of intervals of length tending to infinity is a Følner sequence).”

**Sources:** none listed.

### Weak containment equates group completions

**Remember:** Unitary π is weakly contained in left translation λ on L²(G) if ‖π(f)‖ ≤ ‖λ(f)‖ for all f ∈ L¹(G), with π(f) = ∫ f(g)π(g) dg, reduced norm ‖λ(f)‖, and full C\*-norm sup\_π ‖π(f)‖.

*True by definition.* MSC 43A07 (Means on groups, semigroups, etc.; amenable groups), 22D25. arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The left regular representation λ of a locally compact group G acts on L²(G) by left translation. A unitary representation π is weakly contained in λ if ‖π(f)‖ ≤ ‖λ(f)‖ for all f ∈ L¹(G), where π(f) = ∫ f(g)π(g) dg. The full C\*-norm of f is the supremum of ‖π(f)‖ over all π, and the reduced norm is ‖λ(f)‖.

**Problem.** For a locally compact amenable group, the full C\*-norm and the reduced norm agree on L¹(G). So the two completions of L¹(G), the full and the reduced group C\*-algebra, are the same.

**How the definition helps.** Hulanicki's theorem says that for an amenable group every unitary representation is weakly contained in λ. So the full norm is at most the reduced norm, and the reverse holds because λ is one of the representations (our own). Equal norms give equal completions.

**Wikipedia:** [Group algebra of a locally compact group](https://en.wikipedia.org/wiki/Group_algebra_of_a_locally_compact_group). It says: “The reduced group C\*-algebra is isomorphic to the non-reduced group C\*-algebra defined above if and only if G is amenable.”

**Sources:**

- [Andrzej Hulanicki, Groups whose regular representation weakly contains all unitary representations (1964)](https://doi.org/10.4064/sm-24-1-27-59)
- [Andrzej Hulanicki, Means and Følner condition on locally compact groups (1966)](https://doi.org/10.4064/sm-27-2-87-104)

### Homomorphisms preserve measure convolution

**Remember:** Convolution is the image of a product measure under multiplication.

*True by definition. Confidence: medium.* MSC 43A10 (Measure algebras on groups, semigroups, etc.). arXiv math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The convolution μ∗ν of two finite positive regular Borel measures on a locally compact group is the image of μ×ν under multiplication (x,y) ↦ xy. Concretely, ∫ f d(μ∗ν) = ∫∫ f(xy) dμ(x) dν(y) for each continuous compactly supported f.

**Problem.** A continuous homomorphism of locally compact groups sends a convolution to the convolution of the image measures.

**How the definition helps.** Both sides are images of μ×ν, because applying the homomorphism φ after multiplying equals multiplying after applying φ to each factor (our own). Images of images compose, so φ sends μ∗ν to φ(μ)∗φ(ν).

**Paper or page:** [Homomorphisms of L¹ algebras and Fourier algebras](https://arxiv.org/abs/2302.09573v1). It says: “a homomorphism φ : L¹(F) → M(G) of the form f ↦ θ∗(f)”

**Sources:** none listed.

### Nonzero finite translation spaces require compactness

**Remember:** A continuous function on a locally compact group vanishes at infinity when the set where \|f\| ≥ ε is compact for every ε &gt; 0.

*Rules out counterexamples.* MSC 43A15 (L<sup>p-spaces</sup> and other function spaces on groups, semigroups, etc.), 43A60. arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A continuous function f on a locally compact group vanishes at infinity if, for every ε &gt; 0, the set where \|f\| ≥ ε is compact.

**Problem.** A locally compact group admits a nonzero finite-dimensional translation-invariant space of continuous functions vanishing at infinity exactly when it is compact.

**How the definition helps.** On a noncompact group, the translates of f by elements that escape to infinity tend to zero at each point while keeping their supremum norm (our own). In a finite-dimensional space of functions, pointwise convergence forces norm convergence, so no nonzero f lies in such a space (our own). On a compact group the constants form such a space. Without vanishing at infinity, the constants also work on ℝ.

**Paper or page:** [The ideal structure of measure algebras and asymptotic properties of group representations](https://arxiv.org/abs/2106.07526). It says: “contains a non-zero finite-dimensional linear subspace invariant under left translation if and only if G is compact.”

**Sources:**

- [Jared T. White, The ideal structure of measure algebras and asymptotic properties of group representations](https://arxiv.org/abs/2106.07526)

### Haar correction gives convolution adjoints

**Remember:** With left Haar measure μ(Ex) = Δ(x)μ(E), the L¹(G) adjoint of f is f\*(x) = Δ(x⁻¹) times the conjugate of f(x⁻¹), inverting and conjugating fμ.

*Rules out counterexamples.* MSC 43A20 (L<sup>1-algebras</sup> on groups, semigroups, etc.), 43A05. arXiv math.FA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let G be a locally compact group with left Haar measure μ and modular function Δ, where μ(Ex) = Δ(x)μ(E). The adjoint of f ∈ L¹(G) is f\*(x) = Δ(x⁻¹) times the conjugate of f(x⁻¹). Equivalently, f\*μ is the conjugate of the measure fμ reflected through inversion x ↦ x⁻¹.

**Problem.** On a locally compact group, left convolution by f\* is the adjoint, on square-integrable functions, of left convolution by f.

**How the definition helps.** Each left translation is unitary on square-integrable functions, with adjoint translation by the inverse element (our own). Convolution by f integrates translations against fμ, so its adjoint integrates against the reflected conjugate measure, which is convolution by f\*. On the positive affine group, conjugating f(x⁻¹) alone misses the factor Δ.

**nLab:** [Haar integral](https://ncatlab.org/nlab/show/Haar+integral). It says: “The left and the right Haar measure may or may not coincide, groups for which they coincide are called unimodular.”

**Wikipedia:** [Group algebra of a locally compact group](https://en.wikipedia.org/wiki/Group_algebra_of_a_locally_compact_group). It says: “where Δ is the modular function on G. With this involution, it is a \*-algebra.”

**Sources:** none listed.

### Integrable convolution identities require discreteness

**Remember:** The group algebra L¹(G) of a locally compact group G holds functions integrable against left Haar measure under convolution (f ∗ g)(x) = ∫ f(y)g(y⁻¹x) dy.

*Rules out counterexamples.* MSC 43A20 (L<sup>1-algebras</sup> on groups, semigroups, etc.), 43A10. arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The group algebra L¹(G) of a locally compact group G consists of the functions integrable against left Haar measure. Its product is convolution, (f∗g)(x) = ∫ f(y)g(y⁻¹x) dy.

**Problem.** The group algebra of a locally compact group has an identity exactly when the group is discrete.

**How the definition helps.** A convolution identity must act like the point mass at the identity element, which has a density only when that point has positive Haar measure (our own). On a discrete group, the indicator of the identity divided by its measure is the identity (our own). Conversely, an identity e equals the L¹ limit of e∗u = u over normalized indicators u of shrinking identity neighbourhoods (our own). These u tend weakly to the point mass, so eμ is that point mass, which is impossible when single points have Haar measure zero (our own).

**Wikipedia:** [Group algebra of a locally compact group](https://en.wikipedia.org/wiki/Group_algebra_of_a_locally_compact_group). It says: “A group algebra has an identity, as opposed to just an approximate identity, if and only if the topology on the group is the discrete topology.”

**Sources:** none listed.

### Characters turn convolution into products

**Remember:** On a locally compact abelian group, a character χ is a continuous homomorphism to the unit circle, and the Fourier transform at χ integrates f against the conjugate of χ via Haar measure.

*True by definition.* MSC 43A25 (Fourier and Fourier-Stieltjes transforms on locally compact and other abelian groups), 43A20. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** On a locally compact abelian group, a character χ is a continuous homomorphism to the unit circle, so χ(x+y) = χ(x)χ(y). The Fourier transform at χ integrates f against the conjugate of χ using Haar measure.

**Problem.** On a locally compact abelian group, the Fourier transform of a convolution of integrable functions equals the product of their transforms.

**How the definition helps.** The conjugate of χ(x) splits as the conjugate of χ(y) times the conjugate of χ(x−y), so the transform of f∗g splits into the two transforms (our own). Fubini's theorem and translation invariance of Haar measure justify the change of variables.

**nLab:** [Fourier transform](https://ncatlab.org/nlab/show/Fourier+transform). It says: “the transform of the convolution of two functions is the product of the transforms of each of the functions separately.”

**Sources:** none listed.

### The Gelfand transform makes Fourier transforms vanish at infinity

**Remember:** The spectrum of a commutative Banach algebra is the set of nonzero multiplicative linear functionals with pointwise convergence, where the Gelfand transform maps a to φ ↦ φ(a).

*True by definition.* MSC 43A25 (Fourier and Fourier-Stieltjes transforms on locally compact and other abelian groups), 46J05. arXiv math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The spectrum of a commutative Banach algebra is the set of its nonzero multiplicative linear functionals, with the topology of pointwise convergence. The Gelfand transform of an element a is the function φ ↦ φ(a) on the spectrum.

**Problem.** Let G be a locally compact Hausdorff abelian group and f an integrable function on G. Then the Fourier transform of f is continuous on the character group, vanishes at infinity, and has modulus at most ‖f‖₁.

**How the definition helps.** For the convolution algebra of integrable functions on G, the nonzero multiplicative functionals are exactly f ↦ f̂(χ), integration against the conjugate of a character χ. So the Fourier transform is a Gelfand transform. Gelfand theory shows that every Gelfand transform is continuous, vanishes at infinity on the spectrum and is bounded by the norm (our own). The work lies in identifying the spectrum with the character group, including its topology of uniform convergence on compact sets (our own).

**Wikipedia:** [Pontryagin duality](https://en.wikipedia.org/wiki/Pontryagin_duality). It says: “This means the Fourier transform is a special case of the Gelfand transform.”

**Sources:** none listed.

### Compact fibers preserve Fourier coefficients

**Remember:** The Fourier algebra of a locally compact group G consists of matrix coefficients g ↦ ⟨L(g)u,v⟩ for square-integrable u and v, where L(g) is left translation by g.

*Rules out counterexamples.* MSC 43A30 (Fourier and Fourier-Stieltjes transforms on nonabelian groups and on semigroups, etc.), 43A22. arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Fourier algebra of a locally compact group G consists of the coefficients g ↦ ⟨L(g)u,v⟩ of square-integrable functions u and v on G. Here L(g) is left translation by g.

**Problem.** Pulling back a Fourier algebra function from a quotient by a compact normal subgroup gives a Fourier algebra function on the larger group.

**How the definition helps.** A compact normal subgroup H has finite measure, so a square-integrable function on G/H lifts to a square-integrable function on G (our own). With Haar measure on H of mass one, Weil's integration formula shows that lifting preserves inner products and commutes with translation (our own). So the lift of a coefficient is the coefficient of the lifted vectors. Without compactness, the constant one on ℝ/ℤ lifts to the constant one on ℝ, which does not vanish at infinity as Fourier algebra functions do.

**Paper or page:** [Idempotents of large norm and homomorphisms of Fourier algebras](https://arxiv.org/abs/2109.12318). It says: “if H is compact, then j₍π₎(A(G/H)) ⊆ A(G).”

**Sources:**

- [Pierre Eymard, L’algèbre de Fourier d’un groupe localement compact (1964)](https://doi.org/10.24033/bsmf.1607)

### Compactness gives Fourier algebra identities

**Remember:** The Fourier algebra of a locally compact group holds matrix coefficients g ↦ ⟨λ(g)u,v⟩ of square-integrable u and v under pointwise multiplication, where λ(g) is left translation.

*Rules out counterexamples.* MSC 43A30 (Fourier and Fourier-Stieltjes transforms on nonabelian groups and on semigroups, etc.). arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Fourier algebra of a locally compact group consists of the coefficients g ↦ ⟨λ(g)u,v⟩ of square-integrable functions u and v. Here λ(g) is left translation by g, and the product is pointwise multiplication.

**Problem.** The Fourier algebra of a locally compact group has a multiplicative identity exactly when the group is compact.

**How the definition helps.** Any identity must equal one everywhere, because at each g the coefficient with v = λ(g)u, for a unit vector u, equals one there (our own). On a compact group with Haar probability, the constant vector 1 gives ⟨λ(g)1,1⟩ = 1. Approximating u and v by compactly supported functions shows that coefficients vanish at infinity, so one is absent on a noncompact group.

**Wikipedia:** [Fourier algebra](https://en.wikipedia.org/wiki/Fourier_algebra). It says: “We define the Fourier algebra A(G) to be the closed subalgebra spanned by the matrix coefficients of the left regular representation of G on L²(G).”

**Sources:**

- [Pierre Eymard, L’algèbre de Fourier d’un groupe localement compact (1964)](https://doi.org/10.24033/bsmf.1607)

### Tensor products multiply Fourier–Stieltjes coefficients

**Remember:** The Fourier–Stieltjes algebra of a locally compact group consists of coefficients g ↦ ⟨π(g)u,v⟩ for strongly continuous unitary representations π and Hilbert vectors u, v.

*True by definition.* MSC 43A30 (Fourier and Fourier-Stieltjes transforms on nonabelian groups and on semigroups, etc.), 43A65. arXiv math.FA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Fourier–Stieltjes algebra of a locally compact group consists of all coefficients g ↦ ⟨π(g)u,v⟩ of strongly continuous unitary representations π. Here u and v are vectors in the Hilbert space of π.

**Problem.** The pointwise product of two Fourier–Stieltjes functions belongs to the Fourier–Stieltjes algebra of the same locally compact group.

**How the definition helps.** Inner products of simple tensors multiply: ⟨(π⊗ρ)(g)(u⊗u′), v⊗v′⟩ = ⟨π(g)u,v⟩⟨ρ(g)u′,v′⟩. So the product of two coefficients is one coefficient of the tensor product representation π⊗ρ. The only check is that π⊗ρ is again strongly continuous and unitary (our own).

**Wikipedia:** [Fourier algebra](https://en.wikipedia.org/wiki/Fourier_algebra). It says: “B(G) forms an algebra with pointwise addition and multiplication, as for any unitary representations π and ρ of G,”

**Sources:**

- [P. Eymard, L’algèbre de Fourier d’un groupe localement compact (1964)](https://doi.org/10.24033/bsmf.1607)

### Cyclic vectors give unique realizations

**Remember:** A positive definite φ has positive semidefinite \[φ(xᵢ⁻¹xⱼ)\]; a realization φ(g) = ⟨π(g)v,v⟩ with continuous unitary π is cyclic when the translates π(g)v span a dense subspace.

*Rules out counterexamples.* MSC 43A35 (Positive definite functions on groups, semigroups, etc.), 43A65. arXiv math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function φ on a group is positive definite if all matrices \[φ(xᵢ⁻¹xⱼ)\] are positive semidefinite. A realization of φ is a continuous unitary representation π with a vector v such that φ(g) = ⟨π(g)v,v⟩. It is cyclic if the translates π(g)v span a dense subspace.

**Problem.** Every continuous positive definite function on a locally compact group has a cyclic realization. Any two cyclic realizations admit a unique unitary map matching their chosen vectors and commuting with the group actions.

**How the definition helps.** In a realization, φ fixes every inner product ⟨π(g)v,π(h)v⟩ = φ(h⁻¹g), so matching π(g)v with π′(g)v′ extends to a unique unitary map between the dense spans (our own). The Gelfand–Naimark–Segal construction gives existence by completing finitely supported functions under the inner product from φ, after removing vectors of length zero. Without cyclicity, adding any orthogonal representation leaves φ unchanged.

**Wikipedia:** [Positive-definite function on a group](https://en.wikipedia.org/wiki/Positive-definite_function_on_a_group). It says: “The unitary representation is unique, up to Hilbert space isomorphism, provided the following minimality condition holds:”

**Sources:** none listed.

### Open subgroups preserve zero extensions

**Remember:** A function f on a group is positive definite when every matrix \[f(xᵢ⁻¹xⱼ)\] on a finite list of group elements is positive semidefinite.

*Rules out counterexamples.* MSC 43A35 (Positive definite functions on groups, semigroups, etc.). arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function f on a group is positive definite if every matrix \[f(xᵢ⁻¹xⱼ)\] on a finite list of elements is positive semidefinite.

**Problem.** A continuous positive definite function on an open subgroup extends by zero to a continuous positive definite function on the group.

**How the definition helps.** After extension by zero, entries between different left cosets of H vanish, so grouping a finite list by coset makes the matrix block diagonal (our own). Each block is a matrix of f on H, so it is positive semidefinite. H and its complement are both open, so the zero extension is continuous (our own). Without openness, extending the constant one from {0} to ℝ gives a discontinuous function (our own).

**Paper or page:** [On extremal problems of Delsarte type for positive definite functions on LCA groups](https://arxiv.org/abs/2412.00482). It says: “Let H be an open subgroup of a LCA group G”

**Sources:**

- [On extremal problems of Delsarte type for positive definite functions on LCA groups](https://arxiv.org/abs/2412.00482)

### Positive definite functions peak at identity

**Remember:** A continuous positive definite function on a group has representation form φ(g) = ⟨π(g)v,v⟩ for a continuous unitary representation π on a Hilbert space.

*True by definition.* MSC 43A35 (Positive definite functions on groups, semigroups, etc.), 43A65. arXiv math.FA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A continuous positive definite function on a group is, in representation form, a coefficient φ(g) = ⟨π(g)v,v⟩ of a continuous unitary representation π on a Hilbert space.

**Problem.** A continuous positive definite function takes its largest absolute value at the identity.

**How the definition helps.** Here φ(e) = ‖v‖², and every translate π(g)v has the same length as v. By Cauchy–Schwarz, \|φ(g)\| ≤ ‖π(g)v‖‖v‖ = ‖v‖² = φ(e) (our own). The Gelfand–Naimark–Segal construction gives this representation form for every continuous function whose matrices \[φ(xᵢ⁻¹xⱼ)\] are positive semidefinite.

**Paper or page:** [Spherical Fourier multipliers related to Gelfand pairs](https://arxiv.org/abs/2407.09225). It says: “∀ x ∈ G, \|φ(x)\| ≤ φ(e).”

**Sources:** none listed.

### Evaluation makes biduality natural

**Remember:** The dual of a locally compact abelian group is its characters, continuous homomorphisms to the circle; u: G → H dualizes by χ ↦ χ∘u, and evaluation sends x ∈ G to χ ↦ χ(x).

*True by definition.* MSC 43A40 (Character groups and dual objects). arXiv math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The dual of a locally compact abelian group consists of its characters, the continuous homomorphisms to the circle. A continuous homomorphism u: G → H dualizes by precomposition, χ ↦ χ∘u. Evaluation sends x ∈ G to the character χ ↦ χ(x) of the dual.

**Problem.** Let u: G → H be a continuous homomorphism of locally compact abelian groups. Then evaluation on H after u equals the double dual of u after evaluation on G.

**How the definition helps.** For x ∈ G and a character χ of H, both routes give χ(u(x)) (our own). Pontryagin duality is needed only to know that evaluation is an isomorphism of topological groups (our own). An unspecified isomorphism with the double dual would need a separate compatibility proof (our own).

**Wikipedia:** [Pontryagin duality](https://en.wikipedia.org/wiki/Pontryagin_duality). It says: “each group element x is identified to the evaluation character on the dual.”

**Sources:**

- [Lev Pontryagin, The Theory of Topological Commutative Groups (1934)](https://doi.org/10.2307/1968438)

### Inverse limits make profinite group characters have finite order

**Remember:** A profinite group is an inverse limit of finite discrete groups whose open normal kernels form an identity neighborhood basis, and a character is a continuous homomorphism to ℝ/ℤ.

*True by definition. Confidence: medium.* MSC 43A40 (Character groups and dual objects), 20E18. arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A profinite group is an inverse limit of finite discrete groups. The kernels of the maps to these finite groups are open normal subgroups and form a neighbourhood basis of the identity. A character is a continuous homomorphism to the circle ℝ/ℤ.

**Problem.** Every character of a profinite group factors through a finite quotient and has finite order under pointwise addition. Thus the character group of an abelian profinite group is a torsion group, meaning every element has finite order.

**How the definition helps.** By continuity some open normal subgroup N maps into the arc (−¼,¼), and that arc contains no nontrivial subgroup, so the character kills N. It therefore factors through the finite group G/N, whose order annihilates it.

**nLab:** [Pontryagin duality for torsion abelian groups](https://ncatlab.org/nlab/show/Pontryagin+duality+for+torsion+abelian+groups). It says: “Notice that for G a profinite group then hom(G,ℝ/ℤ) ≃ hom(G,ℚ/ℤ)”

**Sources:** none listed.

### The compact-open topology makes duals of compact abelian groups discrete

**Remember:** The dual of a topological abelian group is its characters, continuous homomorphisms to 𝕋, with compact-open neighborhoods testing ε-closeness on a compact set K.

*True by definition.* MSC 43A40 (Character groups and dual objects), 22B05. arXiv math.FA, math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The dual of a topological abelian group G consists of its characters, the continuous homomorphisms to the unit circle 𝕋. In the compact-open topology, two characters are close when they differ by less than ε at every point of a chosen compact set K.

**Problem.** The dual of a compact Hausdorff abelian group is discrete.

**How the definition helps.** For compact G one may take K = G. A character within distance 1 of the constant character 1 on all of G has image in an arc, and the image is a subgroup (our own). That arc contains no nontrivial subgroup, so the character equals 1. Thus 1 is isolated, and translation isolates every character.

**Wikipedia:** [Pontryagin duality](https://en.wikipedia.org/wiki/Pontryagin_duality). It says: “That G being compact implies Ĝ is discrete or that G being discrete implies that Ĝ is compact is an elementary consequence of the definition of the compact-open topology on Ĝ and does not need Pontryagin duality.”

**Sources:**

- [L. Pontrjagin, The theory of topological commutative groups, Annals of Mathematics 35 (1934)](https://doi.org/10.2307/1968438)

### The compact-open topology makes duals of discrete abelian groups compact

**Remember:** The dual of a discrete abelian group is its characters, homomorphisms to 𝕋, with the compact-open topology equal to pointwise convergence since compact sets are finite.

*True by definition.* MSC 43A40 (Character groups and dual objects), 22B05, 54D30. arXiv math.FA, math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A character of a discrete abelian group G is a homomorphism to the circle 𝕋, and the dual is the set of characters. The compact-open topology on the dual is pointwise convergence, because the compact subsets of G are the finite ones.

**Problem.** Every discrete abelian group has a compact dual.

**How the definition helps.** The dual sits in the product 𝕋ᴳ as the set cut out by the equations χ(x+y) = χ(x)χ(y). Each equation is closed because evaluation and circle multiplication are continuous, so the dual is a closed subset of 𝕋ᴳ (our own). Tychonoff's theorem makes 𝕋ᴳ compact, so the dual is compact.

**Wikipedia:** [Pontryagin duality](https://en.wikipedia.org/wiki/Pontryagin_duality). It says: “That G being compact implies Ĝ is discrete or that G being discrete implies that Ĝ is compact is an elementary consequence of the definition of the compact-open topology on Ĝ and does not need Pontryagin duality.”

**Sources:**

- [L. Pontrjagin, The theory of topological commutative groups, Annals of Mathematics 35 (1934)](https://doi.org/10.2307/1968438)

### Hilbert coefficients have weakly compact orbits

**Remember:** Weakly almost periodic means bounded continuous with translates in a weakly compact set for bounded linear functionals; Fourier–Stieltjes means ⟨π(g)u,v⟩ for continuous unitary π.

*True by definition.* MSC 43A60 (Almost periodic functions on groups and semigroups and their generalizations (recurrent functions, distal functions, etc.); almost automorphic functions), 43A30. arXiv math.FA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A bounded continuous function on a group is weakly almost periodic if its translates lie in a weakly compact set of bounded continuous functions. Weakly refers to the topology tested by every bounded linear functional on that space. A Fourier–Stieltjes function is a coefficient g ↦ ⟨π(g)u,v⟩ of a continuous unitary representation π.

**Problem.** Every Fourier–Stieltjes function is weakly almost periodic.

**How the definition helps.** Translating a coefficient g ↦ ⟨π(g)u,v⟩ only moves u or v inside a fixed Hilbert ball. A closed Hilbert ball is weakly compact, and the map from a vector to its coefficient is bounded and linear (our own). So this map carries the ball onto a weakly compact set, which contains all the translates.

**Wikipedia:** [Almost periodic function](https://en.wikipedia.org/wiki/Almost_periodic_function). It says: “A function on a locally compact group is called weakly almost periodic if its orbit is weakly relatively compact in L∞.”

**Paper or page:** [Power boundedness in Fourier and Fourier-Stieltjes algebra of an ultraspherical hypergroup](https://arxiv.org/abs/2309.11074). It says: “Let H be a locally compact hypergroup with a Haar measure. Then B(H) ⊂ wap(H).”

**Sources:**

- [Pierre Eymard, L’algèbre de Fourier d’un groupe localement compact (1964)](https://doi.org/10.24033/bsmf.1607)

### Matching modular functions permits quotient volume

**Remember:** The modular function Δ<sub>G</sub> of a locally compact group satisfies μ(Eh) = Δ<sub>G</sub>(h)μ(E) for left Haar measure μ, and agrees on a closed subgroup H when Δ<sub>G</sub>(h) = Δ<sub>H</sub>(h) for all h ∈ H.

*Rules out counterexamples.* MSC 43A85 (Harmonic analysis on homogeneous spaces), 43A05. arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The modular function Δ<sub>G</sub> of a locally compact group measures how right translation rescales left Haar measure: μ(Eh) = Δ<sub>G</sub>(h)μ(E) for Borel sets E. The modular functions agree on a closed subgroup H if Δ<sub>G</sub>(h) = Δ<sub>H</sub>(h) for every h ∈ H.

**Problem.** The space of left cosets G/H has a nonzero left-invariant Radon measure exactly when the modular functions agree on H. A Radon measure is locally finite and regular.

**How the definition helps.** The quotient integration theorem shows that fiber rescaling matching ambient rescaling is necessary and sufficient for an invariant quotient volume. For the positive affine group modulo dilations, G/H is ℝ acted on by translations and dilations (our own). Translation invariance forces a multiple of Lebesgue measure, which dilations rescale (our own).

**Wikipedia:** [Haar measure](https://en.wikipedia.org/wiki/Haar_measure). It says: “an invariant measure on G/H exists if and only if the modular function Δ of G restricted to H is the modular function δ of H.”

**Sources:** none listed.

### Conjugate symbols give spherical adjoints

**Remember:** In a Gelfand pair (G,K) with compact K, K-biinvariant convolution commutes, and the spherical Fourier transform F gives L² spherical multipliers Tₘf = F⁻¹(mFf) for bounded measurable m.

*True by definition.* MSC 43A90 (Harmonic analysis and spherical functions), 43A22. arXiv math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** In a Gelfand pair (G,K), K is a compact subgroup of G, and convolution commutes on functions unchanged by left and right translation by K. The spherical Fourier transform F maps such square-integrable functions to square-integrable functions of a frequency variable. The spherical multiplier with bounded measurable symbol m is Tₘf = F⁻¹(mFf).

**Problem.** The adjoint of the spherical multiplier Tₘ is the spherical multiplier with the complex conjugate symbol.

**How the definition helps.** Multiplication by m has adjoint multiplication by its conjugate. The spherical Plancherel theorem makes F unitary, so conjugating by F preserves adjoints (our own).

**Paper or page:** [Spherical Fourier multipliers related to Gelfand pairs](https://arxiv.org/abs/2407.09225), [Spherical Fourier multipliers related to Gelfand pairs](https://arxiv.org/abs/2407.09225). It says: “defined by Tₘ\* f = Tₘ̄f, where m̄ is the complex conjugate of m.”

**Sources:**

- [Yaogan Mensah, Marie Françoise Ouedraogo, Spherical Fourier multipliers related to Gelfand pairs](https://arxiv.org/abs/2407.09225)

### Coset symmetry makes convolution commute

**Remember:** For compact K in locally compact G, (G,K) is a Gelfand pair if convolution commutes on finite regular K-biinvariant measures, those unchanged by left and right K-translation.

*True by definition.* MSC 43A90 (Harmonic analysis and spherical functions), 43A85. arXiv math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let K be a compact subgroup of a locally compact group G. A measure on G is K-biinvariant if left and right translation by K do not change it. (G,K) is a Gelfand pair if convolution commutes on finite regular K-biinvariant measures.

**Problem.** Suppose a continuous map of G reverses products, squares to the identity and maps each double coset KxK onto itself. Then (G,K) is a Gelfand pair.

**How the definition helps.** Each K-biinvariant measure averages the uniform probabilities on the double cosets KxK = {kxh : k, h ∈ K}. An anti-automorphism σ that preserves each double coset fixes each of these uniform probabilities, hence every K-biinvariant measure (our own). Since σ reverses convolution, σ(μ∗ν) = ν∗μ, while σ(μ∗ν) = μ∗ν because μ∗ν is biinvariant. Hence μ∗ν = ν∗μ.

**Wikipedia:** [Gelfand pair](https://en.wikipedia.org/wiki/Gelfand_pair). It says: “there exists an involutive anti-automorphism σ of G such that any (K, K) double coset is σ-invariant.”

**Paper or page:** [Weighted Gelfand pairs, weighted spherical Fourier transform and multipliers](https://arxiv.org/abs/2406.03613). It says: “then (G,K, ω) is a weighted Gelfand pair.”

**Sources:**

- [Assèkè Y. Tissinam, Abudulaï Issa, Yaogan Mensah, Weighted Gelfand pairs, weighted spherical Fourier transform and multipliers](https://arxiv.org/abs/2406.03613)

### One fixed line factors spherical averages

**Remember:** When a continuous unitary action of a locally compact group has K-fixed vectors forming a line spanned by unit vector v for compact K, its spherical function is φ(x) = ⟨xv,v⟩.

*True by definition.* MSC 43A90 (Harmonic analysis and spherical functions), 43A65. arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let a locally compact group act continuously on a Hilbert space by unitary operators. Suppose the vectors fixed by a compact subgroup K form a line spanned by a unit vector v. The spherical function of this action is φ(x) = ⟨xv,v⟩.

**Problem.** For all x and y, the average of φ(xky) over k in K equals φ(x)φ(y). The average uses the translation-invariant measure on K of total mass one.

**How the definition helps.** Averaging the operators k over K, with Haar probability, gives the orthogonal projection onto the K-fixed vectors, which is the line through v (our own). Write φ(xky) = ⟨kyv, x⁻¹v⟩ and average over k to get ⟨⟨yv,v⟩v, x⁻¹v⟩ = φ(y)φ(x) (our own). This avoids the eigenfunction equations that characterize spherical functions.

**Paper or page:** [Spherical Fourier multipliers related to Gelfand pairs](https://arxiv.org/abs/2407.09225v3). It says: “\\int<sub>K</sub> \\varphi(xky)dk=\\varphi(x)\\varphi(y).”

**Sources:** none listed.

### Leptin densities give a geometric proof of the model set density formula

**Remember:** A model set takes G-projections of a uniform lattice in G×H, injective on G and dense on H, whose H-part hits a relatively compact window W, regular if its boundary has Haar measure zero.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 43A07 (Means on groups, semigroups, etc.; amenable groups), 52C23. arXiv math.GR, math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** In a cut-and-project scheme, a uniform lattice L in G×H projects injectively to G and densely to H. The model set keeps the G-coordinates of lattice points whose H-coordinate lies in a relatively compact window W. W is regular when its boundary has Haar measure zero, so its interior and closure have the same measure.

**Problem.** Let G be amenable and W regular in this scheme. The model set has density equal to the Haar measure of W divided by the covolume of L.

**How the definition helps.** The paper's Leptin density estimates bound the lower and upper densities between the measures of the interior and closure of W, divided by the covolume of L. Regularity makes these bounds equal (our own).

**Paper or page:** [Leptin densities in amenable groups](https://arxiv.org/abs/2107.04760v2), [Leptin densities in amenable groups](https://arxiv.org/abs/2107.04760v2). It says: “We use Leptin densities for a geometric proof of the model set density formula, which expresses the density of a uniform regular model set in terms of the volume of its window”

**Sources:**

- [Felix Pogorzelski, Christoph Richard, Nicolae Strungaru, Leptin densities in amenable groups, arXiv:2107.04760v2 (2021)](https://arxiv.org/abs/2107.04760v2)

### The fixed-point definition of amenability leaves no room for a nontrivial boundary action

**Remember:** G is amenable if continuous affine actions on nonempty compact convex sets fix a point; a G-boundary has dense orbits whose measure-orbit closures hit point masses.

*True by definition. Confidence: medium.* MSC 43A07 (Means on groups, semigroups, etc.; amenable groups), 37B05. arXiv math.GR, math.DS. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** A group G is amenable if every continuous affine action of G on a nonempty compact convex subset of a locally convex space has a fixed point. A G-boundary, in Furstenberg's sense, is a compact Hausdorff G-space X in which every orbit is dense and the closure of the orbit of every probability measure on X contains a point mass.

**Problem.** Every boundary of an amenable group is a single point. So a group with a boundary of more than one point, such as the free group F<sub>2</sub> acting on the space of ends of its Cayley tree, is not amenable.

**How the definition helps.** The probability measures on X form a compact convex set on which G acts affinely and continuously, so G fixes some measure ν. The orbit of ν is ν alone, and its closure must contain a point mass, so ν is the point mass at a fixed point x, and the orbit of x is dense only if X = {x} (our own). The work went into the equivalence of the fixed-point definition with invariant means. The converse, that a group whose boundaries are all points is amenable, also holds and is harder (Glasner).

**Wikipedia:** [Amenable group](https://en.wikipedia.org/wiki/Amenable_group), [Furstenberg boundary](https://en.wikipedia.org/wiki/Furstenberg_boundary). It says: “Any action of the group by continuous affine transformations on a compact convex subset of a (separable) locally convex topological vector space has a fixed point.”

**Sources:**

- [S. Glasner, Proximal Flows, Lecture Notes in Mathematics 517, Springer, 1976](https://doi.org/10.1007/BFb0080139)

### Finite Brascamp–Lieb bounds require properness

**Remember:** A Brascamp–Lieb inequality bounds ∫ ∏ fⱼ(σⱼ(x)) by C times the product of Lᵖʲ norms; the joint map σ is proper if compact sets have compact preimages.

*Rules out counterexamples.* MSC 43A15 (L<sup>p-spaces</sup> and other function spaces on groups, semigroups, etc.), 43A25. arXiv math.FA. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A Brascamp–Lieb inequality bounds the integral over G of a product ∏ fⱼ(σⱼ(x)) by a constant times the product of the Lᵖʲ norms of the fⱼ. Each σⱼ is a continuous homomorphism from the locally compact abelian group G to another such group Gⱼ. The joint map σ = (σ₁,…,σₘ) is proper if the preimage of every compact set is compact.

**Problem.** If the joint map is not proper, no finite constant gives a Brascamp–Lieb inequality. For instance, the map from ℝ to the circle given by t ↦ exp(it) fails even the one-factor inequality with exponent one.

**How the definition helps.** Without properness, indicators of compact sets have finite norms but can make the left side infinite (our own). A noncompact preimage of a compact set holds infinitely many points with disjoint translates of a fixed small neighbourhood. In each coordinate, a thickened compact set covers the images of all these translates, so the product of indicators has infinite integral. For t ↦ exp(it) from ℝ to the circle, the constant one already does this.

**Paper or page:** [Brascamp--Lieb inequalities on locally compact abelian groups](https://arxiv.org/abs/2412.11514), [Brascamp--Lieb inequalities on locally compact abelian groups](https://arxiv.org/abs/2412.11514), [Brascamp--Lieb inequalities on locally compact abelian groups](https://arxiv.org/abs/2412.11514). It says: “and assume that $\\boldsymbol {\\sigma }: G \\to \\boldsymbol {G}$ is not proper. Then $\\operatorname {\\mathbf{BL}}(G, \\boldsymbol {\\sigma }, \\boldsymbol {p})$ and $\\operatorname {\\widehat{\\mathbf{BL}}}(G, \\boldsymbol {\\sigma }, \\boldsymbol {p’})$ are infinite.”

**Sources:**

- [Jonathan Bennett, Michael G. Cowling, Brascamp--Lieb inequalities on locally compact abelian groups](https://arxiv.org/abs/2412.11514)

### Open subgroup coefficients extend isometrically

**Remember:** The Fourier algebra consists of left-translation coefficients g ↦ ⟨λ(g)u, v⟩ for u, v ∈ L², normed by the infimum of ‖u‖₂‖v‖₂.

*True by definition.* MSC 43A30 (Fourier and Fourier-Stieltjes transforms on nonabelian groups and on semigroups, etc.). arXiv math.FA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Fourier algebra of a locally compact group consists of the coefficients g ↦ ⟨λ(g)u,v⟩ of square-integrable u and v, where λ(g) is left translation. Its norm is the infimum of ‖u‖₂‖v‖₂ over all pairs u, v giving the function.

**Problem.** For an open subgroup, zero extension preserves the Fourier algebra norm.

**How the definition helps.** Extending u and v by zero keeps their L² norms and gives the zero-extended coefficient, so the norm does not grow (our own). Outside the subgroup the coefficient is zero, because the translate of u is disjoint from v. The restriction bound in the quoted lemma gives the opposite inequality (our own). Eymard identifies this norm with the dual norm from operators generated by translations (our own).

**Paper or page:** [Spectral synthesis in multidimensional Fourier algebras](https://arxiv.org/abs/2501.04349). It says: “If H is open, then Aⁿ(H) is completely isometrically isomorphic to (Aⁿ(G))°”

**Sources:**

- [Pierre Eymard, L’algèbre de Fourier d’un groupe localement compact (1964)](https://doi.org/10.24033/bsmf.1607)

### Boundary coherence preserves support constraints

**Remember:** A set is boundary coherent when points outside its closure come arbitrarily near each of its boundary points.

*Rules out counterexamples.* MSC 43A35 (Positive definite functions on groups, semigroups, etc.). arXiv math.CA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A set is boundary coherent if points outside its closure come arbitrarily near each of its boundary points.

**Problem.** Let Ω₊ and Ω₋ be boundary-coherent symmetric subsets of a locally compact abelian group, with Ω₊ a neighbourhood of zero. A continuous real f has {f&gt;0} ⊆ Ω₊ and {f&lt;0} ⊆ Ω₋ exactly when both inclusions hold with Ω₊ and Ω₋ replaced by their closures.

**How the definition helps.** For a boundary-coherent set, a continuous function that is positive at a boundary point is positive somewhere outside the closure. So if {f&gt;0} lies in the closure of Ω₊, it has no point outside Ω₊, because such a point would be a boundary point (our own). The same argument for −f handles the other sign (our own). Removing ±1 from ℝ leaves its closure unchanged, so a positive Gaussian passes only the closure test (our own).

**Paper or page:** [On extremal problems of Delsarte type for positive definite functions on LCA groups](https://arxiv.org/abs/2412.00482). It says: “Let G be a LCA group and Ω₊, Ω₋ be boundary-coherent symmetric subsets of G with Ω₊ a neighbourhood of 0.”

**Sources:**

- [On extremal problems of Delsarte type for positive definite functions on LCA groups](https://arxiv.org/abs/2412.00482)

### Nonnegative series yield positive spherical kernels

**Remember:** A continuous F on \[−1, 1\] is positive definite on a real unit sphere if \[F(⟨xᵢ, xⱼ⟩)\] is positive semidefinite for all sphere points x₁,…,xₙ.

*True by definition.* MSC 43A35 (Positive definite functions on groups, semigroups, etc.), 43A90. arXiv math.CA. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A continuous F on \[−1,1\] is positive definite on a real unit sphere if each matrix \[F(⟨xᵢ,xⱼ⟩)\] is positive semidefinite, for points x₁,…,xₙ on the sphere.

**Problem.** If F(t) = ∑ aₙtⁿ with all aₙ ≥ 0 and ∑ aₙ finite, then F is positive definite on every real unit sphere.

**How the definition helps.** Each power ⟨x,y⟩ⁿ is the inner product of the tensor powers x⊗ⁿ and y⊗ⁿ, so each matrix \[⟨xᵢ,xⱼ⟩ⁿ\] is a Gram matrix, hence positive semidefinite (our own). Nonnegative combinations and uniform limits keep this property, and a finite coefficient sum makes the series converge uniformly on \[−1,1\] (our own). Schoenberg proved the converse: positive definiteness on spheres of every dimension forces such a series.

**Paper or page:** [Positive definite singular kernels on two-point homogeneous spaces](https://arxiv.org/abs/2410.22104). It says: “A function f:\[−1,1\] → ℝ is positive definite on all spheres”

**Sources:**

- [Isaac J. Schoenberg, Positive definite functions on spheres (1942)](https://doi.org/10.1215/s0012-7094-42-00908-6)

### Strict aperiodicity removes rotating phases

**Remember:** Normalized positive definite φ has φ(e)=1 and positive semidefinite \[φ(xᵢ⁻¹xⱼ)\]; strict aperiodicity is \|φ(g)\|&lt;1 for g≠e, and the Fourier algebra holds ℓ² left-translation coefficients.

*Rules out counterexamples.* MSC 43A35 (Positive definite functions on groups, semigroups, etc.), 43A22. arXiv math.FA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A normalized positive definite function φ on a discrete group has φ(e) = 1 and positive semidefinite matrices \[φ(xᵢ⁻¹xⱼ)\], so \|φ\| ≤ 1. It is strictly aperiodic if \|φ(g)\| &lt; 1 for every g ≠ e. The Fourier algebra of the group consists of the coefficients g ↦ ⟨λ(g)u,v⟩ of left translation λ on square-summable functions u and v.

**Problem.** On a discrete group, let φ be strictly aperiodic. For each function h in the Fourier algebra, the products φⁿh converge in the Fourier algebra norm to h(e) times the indicator of the identity.

**How the definition helps.** Strict aperiodicity makes the powers φ(g)ⁿ tend to zero for every g ≠ e. So on finitely supported functions, multiplication by φⁿ converges to multiplication by the indicator of e (our own). Normalized positive definite functions multiply the Fourier algebra with norm at most one, and finitely supported functions are dense, so convergence extends to the algebra. The sign character on the two-element group has powers that alternate at the nonidentity element.

**Paper or page:** [Positive definite functions as uniformly ergodic multipliers of the Fourier algebra](https://arxiv.org/abs/2411.12122), [Positive definite functions as uniformly ergodic multipliers of the Fourier algebra](https://arxiv.org/abs/2411.12122). It says: “then φ is strictly aperiodic if, and only if, it is completely mixing.”

**Sources:** none listed.

### Closed frequency sets survive weak-star limits

**Remember:** A bounded measurable ψ has spectrum in a closed set A when ψ ∗ k = 0 for every integrable kernel k whose Fourier transform has compact support disjoint from A.

*True by definition.* MSC 43A45 (Spectral synthesis on groups, semigroups, etc.), 43A25. arXiv math.FA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A bounded measurable ψ on a locally compact abelian group has spectrum in a closed set A if every suitable kernel kills it. Suitable means integrable, with Fourier transform of compact support disjoint from A, and killing means ψ∗k = 0.

**Problem.** If every function in a net has spectrum inside the same closed set, so does its weak-star limit. This limit is taken by testing integrals against integrable functions.

**How the definition helps.** Each value ψ∗k(x) integrates ψ against an integrable function, so a weak-star limit of functions passing the test also passes it (our own). The equivalence with the frequency-by-frequency definition of the spectrum uses local Fourier cutoffs.

**Paper or page:** [On almost convergence on locally compact abelian groups](https://arxiv.org/abs/2301.01672). It says: “If w\*-limₐ ψₐ = ψ, namely, {ψₐ} converge to ψ in the weak\* sense, then we have sp(ψ) ⊆ A.”

**Sources:**

- [Ryoichi Kunisada, On almost convergence on locally compact abelian groups](https://arxiv.org/abs/2301.01672)

### Consecutive differences transfer spectral synthesis

**Remember:** On a compact group G, the consecutive difference map sends (x₁,…,xₙ₊₁) ∈ Gⁿ⁺¹ to (x₁x₂⁻¹,…,xₙxₙ₊₁⁻¹) ∈ Gⁿ, and the lift E\* of a closed set E ⊆ Gⁿ is its preimage.

*Makes the theorem clean to state or prove.* MSC 43A45 (Spectral synthesis on groups, semigroups, etc.), 43A30. arXiv math.FA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let G be a compact group. The consecutive difference map sends (x₁,…,xₙ₊₁) in Gⁿ⁺¹ to (x₁x₂⁻¹,…,xₙxₙ₊₁⁻¹) in Gⁿ. The lift E\* ⊆ Gⁿ⁺¹ of a closed set E ⊆ Gⁿ is the preimage of E under this map.

**Problem.** Spectral synthesis means that algebra functions vanishing on the set are norm limits of algebra functions vanishing on neighbourhoods of it. E admits spectral synthesis for the multidimensional Fourier algebra Aⁿ(G) on Gⁿ exactly when its lift E\* does for Aⁿ⁺¹(G).

**How the definition helps.** The consecutive difference map forgets exactly a common right translation of all coordinates. The paper shows that composing with it preserves norms and identifies Aⁿ(G) with the functions in Aⁿ⁺¹(G) unchanged by common right translation. Vanishing on E, or near E, becomes vanishing on E\*, or near E\* (our own). Its transfer theorem handles the approximation.

**Paper or page:** [Spectral synthesis in multidimensional Fourier algebras](https://arxiv.org/abs/2501.04349), [Spectral synthesis in multidimensional Fourier algebras](https://arxiv.org/abs/2501.04349), [Spectral synthesis in multidimensional Fourier algebras](https://arxiv.org/abs/2501.04349). It says: “The set E is a set of spectral synthesis for Aⁿ(G) if and only if E\* is a set of spectral synthesis for Aⁿ⁺¹(G).”

**Sources:**

- [Kanupriya, N. Shravan Kumar, Spectral synthesis in multidimensional Fourier algebras](https://arxiv.org/abs/2501.04349)

### Discreteness guarantees abelian spectral synthesis

**Remember:** A(G) holds dual-group L¹ Fourier transforms with L¹ norm; closed E admits spectral synthesis if each f ∈ A(G) zero on E is a norm limit in A(G) with compact support disjoint from E.

*Rules out counterexamples.* MSC 43A45 (Spectral synthesis on groups, semigroups, etc.). arXiv math.FA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For a locally compact abelian group G, A(G) is the algebra of Fourier transforms of integrable functions on the dual group, with their L¹ norm. A closed set E admits spectral synthesis if each function in A(G) vanishing on E is a norm limit of approximants in A(G). Each approximant must have compact support disjoint from E.

**Problem.** Every subset of a discrete abelian group admits spectral synthesis. Some closed subsets of the circle do not.

**How the definition helps.** On a discrete group compact support means finite support, and multiplying f by a finitely supported function in A(G) keeps every zero of f (our own). Leptin's theorem gives such multipliers whose products with f converge to f in norm (our own). The cited equivalence also gives a closed set on the circle where synthesis fails.

**Paper or page:** [Spectral synthesis in multidimensional Fourier algebras](https://arxiv.org/abs/2501.04349). It says: “Let G be a locally compact abelian group. Then every closed subset of Gⁿ is a set of spectral synthesis for Aⁿ(G) if and only if G is discrete.”

**Sources:**

- [Paul Malliavin, Impossibilité de la synthèse spectrale sur les groupes abéliens non compacts (1959)](https://doi.org/10.1007/bf02684707)

### Frequency bands reconstruct modulo polynomials

**Remember:** Tempered distributions on ℤ are continuous linear functionals on rapid-decay sequences, modulo polynomial differences, split into bands by a dyadic partition on positive √(−Δ) spectrum.

*Rules out counterexamples.* MSC 43A70 (Analysis on specific locally compact and other abelian groups), 42B25. arXiv math.CA, math.FA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A tempered distribution on ℤ is a continuous linear functional on rapidly decreasing sequences. Working modulo polynomials means that two distributions count as equal when their difference is a polynomial sequence. The bands of a tempered distribution are its pieces under a smooth dyadic partition of unity on the positive spectrum of √(−Δ), with Δ the discrete Laplacian.

**Problem.** The bands of every tempered distribution on ℤ sum to that distribution modulo polynomials.

**How the definition helps.** Polynomial sequences are exactly the distributions whose Fourier transform on the circle is supported at frequency zero, the one frequency every band misses. The bands sum to one away from frequency zero, so what they miss has Fourier support at zero and is a polynomial sequence (our own). The sum converges when tested against smooth periodic functions flat at zero, because Taylor estimates dominate the derivatives of the dyadic cutoffs.

**Paper or page:** [Hardy spaces, Besov spaces and Triebel–Lizorkin spaces associated with a discrete Laplacian and applications](https://arxiv.org/abs/2411.19399v1). It says: “in 𝒮′(ℤ)/𝒫(ℤ).”

**Sources:** none listed.
