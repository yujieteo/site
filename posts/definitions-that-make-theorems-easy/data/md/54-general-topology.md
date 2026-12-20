### Open-set axioms let continuity and compactness work without distance

**Remember:** A topology closes open sets under arbitrary unions and finite intersections, freeing continuity from metrics.

*Makes the theorem clean to state or prove.* Rank \#2. MSC 54A05 (Topological spaces and generalizations (closure spaces, etc.)). arXiv math.GN. Level 1: early undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A topology on a set X is a family of subsets called open sets containing ∅ and X, closed under arbitrary unions and finite intersections. A topological space is a set equipped with a topology.

**Problem.** Continuity, connectedness, and compactness can be defined and proved in full generality on arbitrary spaces—including non-metrizable function spaces and Zariski spectra—without choosing a metric.

**How the definition helps.** Abstracting only the union and finite-intersection rules of metric open balls removes every numerical distance from topological proofs (our own). Preimages preserve all unions and intersections, so open sets pull back cleanly under arbitrary maps (our own). The work moves from estimating ε–δ inequalities to verifying open-set closure axioms (our own).

**Wikipedia:** [Topological space](https://en.wikipedia.org/wiki/Topological_space). It says: “A topology on a set X may be defined as a collection τ of subsets of X, called open sets and satisfying the following axioms: Any arbitrary (finite or infinite) union of members of τ belongs to τ. The intersection of any finite number of members of τ belongs to τ.”

**Sources:**

- Felix Hausdorff, Grundzüge der Mengenlehre (1914)
- James R. Munkres, Topology (2nd ed., 2000)

### Interiors commute with finite intersections

**Remember:** The interior is the largest open subset of A, so finite intersections of interiors are immediately maximal.

*True by definition.* Rank \#4936. MSC 54A05 (Topological spaces and generalizations (closure spaces, etc.)). arXiv math.GN. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** The interior of a set is its largest open subset: it is open, it lies in the set, and it contains every open subset of the set.

**Problem.** The interior of a finite intersection is the intersection of the interiors.

**How the definition helps.** A finite intersection of open sets is open, so the intersection of the interiors is an open subset of the intersection and lies in its interior (our own). Conversely, the interior of the intersection is an open subset of each set, so it lies in each interior (our own).

**Paper or page:** [Interior of Finite Intersection equals Intersection of Interiors](https://proofwiki.org/wiki/Interior_of_Finite_Intersection_equals_Intersection_of_Interiors). It says: “(⋂ᵢ₌₁ⁿ Hᵢ)° = ⋂ᵢ₌₁ⁿ Hᵢ°”

**Sources:** none listed.

### Product topology makes maps into products continuous coordinatewise

**Remember:** The product topology is the coarsest making projections continuous, so maps into it test coordinate by coordinate.

*True by definition.* Rank \#179. MSC 54B10 (Product spaces in general topology). arXiv math.GN. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** The product topology is the coarsest topology that makes every projection continuous. Its basic open sets fix open sets in finitely many coordinates and leave all other coordinates free.

**Problem.** A map into a product is continuous if and only if each of its coordinate maps is continuous.

**How the definition helps.** The preimage of a basic open set is a finite intersection of preimages under coordinate maps, so it is open when every coordinate map is continuous (our own). Conversely, composing a continuous map with each continuous projection gives continuous coordinates (our own).

**Wikipedia:** [Product topology](https://en.wikipedia.org/wiki/Product_topology), [Box topology](https://en.wikipedia.org/wiki/Box_topology). It says: “It follows from the above universal property that a map f : Y → X is continuous if and only if fᵢ = pᵢ ∘ f is continuous for all i ∈ I.”

**Sources:** none listed.

### Subspace topology makes maps into subsets continuous automatically

**Remember:** Intersecting open sets with S defines the subspace topology, making maps into S continuous iff continuous into X.

*True by definition.* Rank \#1148. MSC 54B05 (Subspaces in general topology). arXiv math.GN. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** The subspace topology on a subset S has as its open sets exactly the intersections U ∩ S, where U is open in the larger space.

**Problem.** A map into a subspace is continuous exactly when the same map into the larger space is continuous.

**How the definition helps.** For a map into S, the preimage of U ∩ S equals the preimage of U, so the two continuity tests check the same sets (our own proof).

**nLab:** [subspace topology](https://ncatlab.org/nlab/show/subspace+topology). It says: “is continuous precisely if the composition i ∘ f is continuous as a function to X”

**Sources:** none listed.

### Disjoint union topology makes maps out of a sum continuous componentwise

**Remember:** Declaring a set open in ⊔ X<sub>i</sub> iff each X<sub>i</sub>-slice is open makes maps out of a disjoint union test piece by piece.

*True by definition.* Rank \#3479. MSC 54B10 (Product spaces in general topology), 54B30. arXiv math.GN. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** The disjoint union (topological sum) ⊔<sub>i ∈ I</sub> X<sub>i</sub> equips the disjoint union of sets with the finest topology making every inclusion X<sub>i</sub> ↪︎ ⊔ X<sub>i</sub> continuous: U is open iff U ∩ X<sub>i</sub> is open in X<sub>i</sub> for all i.

**Problem.** The disjoint union is the categorical coproduct in Top: a map f : ⊔ X<sub>i</sub> → Y is continuous if and only if its restriction to each summand X<sub>i</sub> is continuous, and each summand embeds as a clopen subspace.

**How the definition helps.** Because the preimage f⁻¹(V) meets each summand in (f\|<sub>X<sub>i</sub></sub>)⁻¹(V), the defining open-slice test turns continuity on the sum into independent checks on each piece in one line (our own). That isolates summands into clopen components and lets local atlases or CW cells assemble via quotients of sums (our own).

**Wikipedia:** [Disjoint union (topology)](https://en.wikipedia.org/wiki/Disjoint_union_%28topology%29). It says: “the disjoint union (also called the direct sum, free union, free sum, topological sum, or coproduct) of a family of topological spaces is a space formed by equipping the disjoint union of the underlying sets with a natural topology called the disjoint union topology.”

**Sources:**

- J. R. Munkres, Topology (2000)

### Open preimages make continuity compose effortlessly

**Remember:** Defining continuity by open preimages makes composition continuous in one line, since (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹.

*True by definition.* Rank \#34. MSC 54C05 (Continuous maps). arXiv math.GN. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** A map is continuous if it pulls each open set back to an open set.

**Problem.** The composite of two continuous maps is continuous.

**How the definition helps.** Pull an open set back through the second map, then through the first, and each step keeps it open (our own proof). The preimage under the composite is exactly this two-step pullback.

**Paper or page:** [Composite of Continuous Mappings is Continuous](https://proofwiki.org/wiki/Composite_of_Continuous_Mappings_is_Continuous). It says: “Then the composite mapping g ∘ f: T₁ → T₃ is continuous.”

**Sources:** none listed.

### Bicontinuous bijections define topological isomorphism

**Remember:** A homeomorphism is a continuous bijection with continuous inverse, matching open sets one-to-one.

*True by definition.* Rank \#354. MSC 54C05 (Continuous maps). arXiv math.GN. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A homeomorphism between topological spaces is a continuous bijection whose inverse function is also continuous.

**Problem.** Homeomorphisms are the isomorphisms of topological spaces, so any property stated purely in terms of open sets is automatically preserved under homeomorphism.

**How the definition helps.** Requiring continuity in both directions turns a homeomorphism into a bijection between the two open-set lattices (our own). Because topological properties depend only on open sets, transferring them across a homeomorphism needs no extra proof (our own). The hard work shifts to deciding when two spaces are not homeomorphic via invariants (our own).

**Wikipedia:** [Homeomorphism](https://en.wikipedia.org/wiki/Homeomorphism). It says: “a homeomorphism (from Greek roots meaning "similar shape", named by Henri Poincaré), also called topological isomorphism, or bicontinuous function, is a bijective and continuous function between topological spaces that has a continuous inverse function. Homeomorphisms are the isomorphisms in the category of topological spaces—that is, they are the mappings that preserve all the topological properties of a given space.”

**Sources:**

- James R. Munkres, Topology (2nd ed., 2000)

### Continuity on each piece of a finite closed cover glues globally

**Remember:** Testing continuity by closed preimages lets maps agreeing on finitely many closed pieces glue continuously in two lines.

*True by definition.* Rank \#1987. MSC 54C05 (Continuous maps). arXiv math.GN. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A map f : X → Y is continuous iff the preimage of every closed subset C ⊆ Y is closed in X; given a cover X = A₁ ∪ … ∪ A<sub>n</sub> by closed sets, f⁻¹(C) = ⋃<sub>i</sub> (f\|<sub>A<sub>i</sub></sub>)⁻¹(C).

**Problem.** The pasting lemma: if X is covered by finitely many (or a locally finite family of) closed subsets on each of which f is continuous, then f is continuous on X—making path concatenation and piecewise homotopies immediate.

**How the definition helps.** Because closed sets are closed under finite (and locally finite) unions, expressing f⁻¹(C) as the union of its closed intersections with the cover pieces proves closedness immediately (our own). Switching from the open-set to the dual closed-set test is the tiny move that unlocks gluing along shared boundaries where pieces are not open (our own).

**Wikipedia:** [Pasting lemma](https://en.wikipedia.org/wiki/Pasting_lemma). It says: “In topology, the pasting or gluing lemma, and sometimes the gluing rule, is an important result which says that two continuous functions can be "glued together" to create another continuous function. The pasting lemma is crucial to the construction of the fundamental group and fundamental groupoid of a topological space; it allows one to concatenate paths to create a new path.”

**Sources:**

- J. R. Munkres, Topology, §18 (2000)

### Homeomorphism onto the image makes topological embeddings preserve subspace structure

**Remember:** Requiring an injection f : X → Y to be a homeomorphism onto f(X) prevents continuous bijections from collapsing open sets.

*Rules out counterexamples.* Rank \#2719. MSC 54C25 (Embedding), 54B05. arXiv math.GN. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A topological embedding is a continuous injective map f : X → Y that is a homeomorphism from X onto its image f(X) equipped with the subspace topology from Y.

**Problem.** Topological embeddings—unlike mere continuous injections such as \[0, 2π) → S¹—faithfully identify X with a subspace of Y, and a family of maps separating points and closed sets automatically induces an embedding into their product.

**How the definition helps.** Requiring f⁻¹ : f(X) → X to be continuous rules out injections that merge non-convergent nets into convergent ones, ensuring f(U) is relatively open for every open U ⊆ X (our own). The embedding lemma then reduces proving X ↪︎ ∏ Y<sub>i</sub> to checking that the maps separate points from closed sets (our own).

**Wikipedia:** [Embedding](https://en.wikipedia.org/wiki/Embedding). It says: “When some object X is said to be embedded in another object Y, the embedding is given by some injective and structure-preserving map f:X→Y. The precise meaning of "structure-preserving" depends on the kind of mathematical structure of which X and Y are instances.”

**Sources:**

- J. R. Munkres, Topology, §16 (2000)

### Open-cover compactness survives continuous images in one step

**Remember:** Compactness means every open cover has a finite subcover, which pulls back and transfers along continuous maps.

*True by definition.* Rank \#3. MSC 54D30 (Compactness). arXiv math.GN. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A space is compact if every open cover of it has a finite subcover.

**Problem.** A continuous image of a compact space is compact.

**How the definition helps.** A continuous map pulls an open cover of the image back to an open cover of the domain (our own proof). Compactness keeps finitely many of these preimages, and the matching original sets cover the image.

**Paper or page:** [Continuous Image of Compact Space is Compact](https://proofwiki.org/wiki/Continuous_Image_of_Compact_Space_is_Compact). It says: “If T₁ is compact then so is its image f\[T₁\] under f.”

**Sources:** none listed.

### Closed diagonal makes maps into Hausdorff spaces fixed on dense sets

**Remember:** Hausdorff means equality is a closed condition, so continuous maps agreeing on a dense set agree everywhere.

*True by definition.* Rank \#134. MSC 54D10 (Lower separation axioms (T<sub>0</sub>--T<sub>3</sub>, etc.)). arXiv math.GN. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A space Y is Hausdorff if the diagonal, the set of pairs (y, y) of equal points, is closed in Y × Y. Equivalently, any two distinct points have disjoint open neighbourhoods.

**Problem.** Let f, g : X → Y be continuous maps that agree on a dense subset A of X. If Y is Hausdorff, then f = g.

**How the definition helps.** The continuous map x ↦ (f(x),g(x)) pulls the closed diagonal back to the set where f and g agree. This closed set contains the dense subset, so it equals X.

**nLab:** [Hausdorff space](https://ncatlab.org/nlab/show/Hausdorff+space). It says: “Since E is a closed subset of X and contains a dense subspace i: A ↪︎ X, it must be all of X (as a subset of itself).”

**Sources:**

- [Jérôme Lapuyade-Lahorgue, The epimorphisms of the category Haus are exactly the image-dense morphisms, arXiv:1810.00778 (2018)](https://arxiv.org/abs/1810.00778)

### Connectedness as no map onto two points keeps continuous images connected

**Remember:** A space is connected if no continuous map sends it onto {0, 1}, so continuous images stay connected by composition.

*True by definition.* Rank \#256. MSC 54D05 (Connected and locally connected spaces (general aspects)), 54C05. arXiv math.GN. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** A space T is connected if there is no continuous map from T onto the discrete space {0, 1}. Equivalently, T is not the union of two nonempty separated sets, which are sets that each miss the closure of the other.

**Problem.** The continuous image of a connected space is connected. As a corollary, a continuous real function on a closed interval has the intermediate value property.

**How the definition helps.** A continuous map from the image onto {0, 1} would compose with f to give one from the connected domain (our own). Closed intervals are connected, and a real image that misses a value between two of its values splits into the parts below and above it (our own).

**Paper or page:** [Equivalence of Definitions of Connected Topological Space/No Union of Separated Sets implies No Continuous Surjection to Discrete Two-Point Space](https://proofwiki.org/wiki/Equivalence_of_Definitions_of_Connected_Topological_Space/No_Union_of_Separated_Sets_implies_No_Continuous_Surjection_to_Discrete_Two-Point_Space), [Continuous Image of Connected Space is Connected/Corollary 3](https://proofwiki.org/wiki/Continuous_Image_of_Connected_Space_is_Connected/Corollary_3). It says: “Then there exists no continuous surjection from T onto a discrete two-point space.”

**Sources:**

- [ProofWiki, Equivalence of Definitions of Connected Topological Space/No Union of Separated Sets implies No Continuous Surjection to Discrete Two-Point Space](https://proofwiki.org/wiki/Equivalence_of_Definitions_of_Connected_Topological_Space/No_Union_of_Separated_Sets_implies_No_Continuous_Surjection_to_Discrete_Two-Point_Space)
- [ProofWiki, Continuous Image of Connected Space is Connected/Corollary 3](https://proofwiki.org/wiki/Continuous_Image_of_Connected_Space_is_Connected/Corollary_3)

### Compactness and Hausdorff separation make continuous bijections reversible

**Remember:** Closed sets stay compact and compact sets stay closed, so any continuous compact-to-Hausdorff bijection is open.

*Rules out counterexamples.* Rank \#509. MSC 54D30 (Compactness), 54D10. arXiv math.GN. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A space is compact if every open cover of it has a finite subcover. A space is Hausdorff if distinct points have disjoint open neighbourhoods.

**Problem.** A continuous bijection from a compact space to a Hausdorff space is a homeomorphism.

**How the definition helps.** Closed subsets of a compact space are compact, continuous images of compact sets are compact, and compact subsets of a Hausdorff space are closed. Hence a continuous map from a compact space to a Hausdorff space sends closed sets to closed sets, so a bijection has a continuous inverse. In our own counterexample, the identity maps the two-point discrete space onto the two-point space whose only open sets are the empty and whole sets. It is continuous, but its inverse is not, since a singleton is open in the domain and not in the target.

**Paper or page:** [Continuous Bijection from Compact to Hausdorff is Homeomorphism](https://proofwiki.org/wiki/Continuous_Bijection_from_Compact_to_Hausdorff_is_Homeomorphism). It says: “Then f is a homeomorphism.”

**Sources:** none listed.

### Finite intersection property keeps nested closed intersections nonempty

**Remember:** Compactness says closed families whose finite subfamilies meet have a common point, keeping nested chains nonempty.

*True by definition.* Rank \#886. MSC 54D30 (Compactness). arXiv math.GN. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A space is compact if every family of closed sets in which each finite selection has a common point has a common point overall. Taking complements turns this into the open-cover test.

**Problem.** In a compact space, every nested sequence of nonempty closed sets has a common point.

**How the definition helps.** In a nested sequence, each finite selection contains its smallest set, which is nonempty and lies in all the others (our own proof). So the closed-set test gives a point common to the whole sequence.

**Paper or page:** [Intersection of Closed Subsets satisfying Finite Intersection Property in Compact Space](https://proofwiki.org/wiki/Intersection_of_Closed_Subsets_satisfying_Finite_Intersection_Property_in_Compact_Space). It says: “Suppose that 𝓕 satisfies the finite intersection property. That is, the intersection of every finite subset is non-empty. Then the intersection of 𝓕 is non-empty.”

**Sources:** none listed.

### Collapsing indistinguishable points builds a universal T₀ quotient

**Remember:** T₀ separates distinct points by some open set, and quotienting indistinguishable points preserves all open sets.

*True by definition.* Rank \#4975. MSC 54D10 (Lower separation axioms (T<sub>0</sub>--T<sub>3</sub>, etc.)), 54B15. arXiv math.GN. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A space X is Kolmogorov (T₀) if for any two distinct points, at least one has an open neighborhood not containing the other. The Kolmogorov quotient X/∼ identifies points belonging to the exact same open sets.

**Problem.** The Kolmogorov quotient map X → X/∼ induces an isomorphism on open-set lattices and acts as the left adjoint reflector from Top to T₀ spaces, letting topology-lattice properties reduce to T₀ spaces without loss.

**How the definition helps.** Because topologically indistinguishable points always enter and leave every open set together, quotienting them out deletes purely set-theoretic redundancy without changing a single open set or continuous map into any T₀ space (our own). Moreover, T₀ makes the specialization preorder antisymmetric, turning it into a genuine partial order (our own).

**Wikipedia:** [Kolmogorov space](https://en.wikipedia.org/wiki/Kolmogorov_space). It says: “a topological space X is a T0 space or Kolmogorov space (named after Andrey Kolmogorov) if for every pair of distinct points of X, at least one of them has a neighborhood not containing the other. Given any topological space one can construct a T0 space by identifying topologically indistinguishable points. T0 spaces that are not T1 spaces are exactly those spaces for which the specialization preorder is a nontrivial partial order.”

**Sources:**

- S. Willard, General Topology, §13 (1970)

### Zero distance only for equal points makes every metric space Hausdorff

**Remember:** Requiring d(x, y) = 0 only when x = y separates distinct points by disjoint balls of radius d(x, y)/2.

*Rules out counterexamples.* Rank \#94. MSC 54E35 (Metric spaces, metrizability), 54D10, 54A20. arXiv math.GN. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A metric gives every pair of points a nonnegative, symmetric distance that obeys the triangle inequality and is zero exactly for equal points.

**Problem.** Every metrizable space, one whose topology comes from a metric, is Hausdorff: distinct points have disjoint open neighborhoods.

**How the definition helps.** Distinct points are at distance r &gt; 0, and the triangle inequality makes their radius-r/2 balls disjoint (our own). A pseudometric may put distinct points at distance zero, and then no ball separates them (our own).

**Paper or page:** [Metrizable Space is Hausdorff](https://proofwiki.org/wiki/Metrizable_Space_is_Hausdorff), [Partition Space is Pseudometrizable](https://proofwiki.org/wiki/Partition_Space_is_Pseudometrizable), [Partition Topology is not Hausdorff](https://proofwiki.org/wiki/Partition_Topology_is_not_Hausdorff). It says: “Let T be a metrizable topological space. Then T is a T₂ (Hausdorff) space.”

**Sources:**

- [ProofWiki, Metrizable Space is Hausdorff](https://proofwiki.org/wiki/Metrizable_Space_is_Hausdorff)
- [ProofWiki, Partition Space is Pseudometrizable](https://proofwiki.org/wiki/Partition_Space_is_Pseudometrizable)
- [ProofWiki, Partition Topology is not Hausdorff](https://proofwiki.org/wiki/Partition_Topology_is_not_Hausdorff)

### Cauchy sequences test convergence without knowing the limit

**Remember:** Cauchy sequences shrink mutual distances below every ε, letting completeness yield limits without knowing them.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#105. MSC 54E50 (Complete metric spaces), 40A05, 97I30. arXiv math.GN, math.CA. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A sequence in a metric space is Cauchy if its terms eventually stay within any given ε of each other. That is, for every ε &gt; 0 some N gives d(xₘ, xₙ) &lt; ε for all m, n ≥ N. A metric space is complete if every Cauchy sequence converges in it.

**Problem.** A normed space is complete exactly when every absolutely convergent series in it converges.

**How the definition helps.** Absolute convergence makes the partial sums Cauchy by the triangle inequality, so completeness gives a limit (our own). Conversely, a Cauchy sequence has a subsequence with successive gaps below 2⁻ᵏ, so the gaps form an absolutely convergent series and the subsequence converges (our own). A Cauchy sequence with a convergent subsequence converges to the same limit (our own).

**Wikipedia:** [Cauchy sequence](https://en.wikipedia.org/wiki/Cauchy_sequence), [Absolute convergence](https://en.wikipedia.org/wiki/Absolute_convergence). It says: “The utility of Cauchy sequences lies in the fact that in a complete metric space (one where all such sequences are known to converge to a limit), the criterion for convergence depends only on the terms of the sequence itself”

**Sources:** none listed.

### Uniform contraction factor q &lt; 1 forces a unique fixed point in complete spaces

**Remember:** Requiring d(f(x), f(y)) ≤ q d(x, y) with one q &lt; 1 makes iterates Cauchy and forces a unique fixed point.

*Rules out counterexamples.* Rank \#187. MSC 54E50 (Complete metric spaces). arXiv math.GN. Level 1: early undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A contraction of a metric space is a self-map f that shrinks all distances by one common factor q, with 0 ≤ q &lt; 1. That is, d(f(x), f(y)) ≤ q d(x, y) for all x and y.

**Problem.** Every contraction from a nonempty complete metric space to itself has exactly one fixed point.

**How the definition helps.** Successive steps shrink geometrically, so the iterates form a Cauchy sequence, and completeness and continuity make its limit a fixed point (our own). Two fixed points would satisfy d ≤ q d, so they coincide (our own). The map x ↦ x + 1/(x+1) on \[0, ∞) shrinks every distance but has no fixed point (our own).

**Paper or page:** [Banach Fixed-Point Theorem](https://proofwiki.org/wiki/Banach_Fixed-Point_Theorem). It says: “Then there exists a unique fixed point of f.”

**Sources:** none listed.

### Uniform continuity preserves Cauchy sequences

**Remember:** Picking one δ for all points per ε makes uniformly continuous maps send every Cauchy sequence to a Cauchy sequence.

*Rules out counterexamples.* Rank \#521. MSC 54E40 (Special maps on metric spaces), 26A15. arXiv math.GN. Level 1: early undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A map f between metric spaces is uniformly continuous if one closeness bound works everywhere. For every ε &gt; 0 there is δ &gt; 0 such that d(x, y) &lt; δ implies d(f(x), f(y)) &lt; ε for all x, y.

**Problem.** A uniformly continuous map sends every Cauchy sequence to a Cauchy sequence.

**How the definition helps.** A Cauchy tail has all pairs within δ, so all their images are within ε (our own). Ordinary continuity is not enough: x ↦ 1/x on (0, 1\] sends the Cauchy sequence 1/n to the unbounded sequence n (our own).

**nLab:** [uniformly continuous map](https://ncatlab.org/nlab/show/uniformly+continuous+map). It says: “The concept of uniformly continuous map f is based on the same intuition but a different formalisation: first you pick how nearby you want the points to be, then you pick two points sufficiently nearby.”

**Wikipedia:** [Uniform continuity](https://en.wikipedia.org/wiki/Uniform_continuity). It says: “In this setting, it is also true that uniformly continuous maps transform Cauchy sequences into Cauchy sequences.”

**Sources:** none listed.

### Global Lipschitz bounds give uniform continuity and real extensions

**Remember:** Bounding d(f(x), f(y)) ≤ K d(x, y) uniformly gives δ = ε/K for uniform continuity and explicit real extensions.

*True by definition.* Rank \#1573. MSC 54E40 (Special maps on metric spaces), 54C20. arXiv math.GN, math.MG. Level 1: early undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A map f between metric spaces is K-Lipschitz continuous if d(f(x), f(y)) ≤ K d(x, y) for all points x, y and a fixed constant K ≥ 0.

**Problem.** Every Lipschitz map is uniformly continuous, a family with a common Lipschitz constant is equicontinuous, and any K-Lipschitz real function on a subset extends to the whole metric space with the same constant K.

**How the definition helps.** Choosing δ = ε/K proves uniform continuity and equicontinuity instantly without case analysis (our own). The explicit McShane–Whitney formula inf<sub>u ∈ U</sub> (f(u) + K d(x, u)) extends f to the whole space while preserving the Lipschitz constant K directly from the triangle inequality (our own). The analytical work moves to verifying the global ratio bound K (our own).

**Wikipedia:** [Lipschitz continuity](https://en.wikipedia.org/wiki/Lipschitz_continuity). It says: “Every Lipschitz continuous map is uniformly continuous, and hence continuous. More generally, a set of functions with bounded Lipschitz constant forms an equicontinuous set. ... If U is a subset of the metric space M and f : U → R is a Lipschitz continuous function, there always exist Lipschitz continuous maps M → R that extend f and have the same Lipschitz constant as f”

**Sources:**

- E. J. McShane, Extension of range of functions, Bull. Amer. Math. Soc. 40 (1934), 837–842
- Juha Heinonen, Lectures on Analysis on Metric Spaces (2001)

### Sequential closedness characterizes complete subspaces of complete metric spaces

**Remember:** Defining closed sets by containing all sequence limits makes closed subsets of complete spaces complete.

*True by definition.* Rank \#2754. MSC 54E50 (Complete metric spaces). arXiv math.GN. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A subset of a metric space is closed if it contains the limit of each of its sequences that converges in the whole space.

**Problem.** A subspace of a complete metric space is complete if and only if it is closed.

**How the definition helps.** In a complete space each Cauchy sequence in the subset converges, and closedness keeps that limit in the subset (our own). Conversely, a sequence in a complete subset that converges in the whole space is Cauchy, so it converges in the subset, and limits are unique (our own).

**Paper or page:** [Subspace of Complete Metric Space is Closed iff Complete](https://proofwiki.org/wiki/Subspace_of_Complete_Metric_Space_is_Closed_iff_Complete). It says: “Let (M, d) be a complete metric space.”

**Sources:** none listed.

### Ultrafilters turn Tychonoff's theorem into a short argument

**Remember:** Ultrafilters decide every subset and push forward cleanly, reducing product compactness to coordinate limits.

*Makes the theorem clean to state or prove.* Rank \#406. MSC 54A20 (Convergence in general topology (sequences, filters, limits, convergence spaces, nets, etc.)), 54D30. arXiv math.GN. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An ultrafilter on X is a family of subsets, closed under finite intersections and supersets, that picks a side of every split. That is, for each A ⊆ X it contains exactly one of A and X ∖ A. It converges to x if it contains every neighbourhood of x.

**Problem.** Every product of compact spaces is compact.

**How the definition helps.** The image of an ultrafilter under a map is again an ultrafilter, and in a compact space every ultrafilter converges. So each coordinate image of an ultrafilter on the product converges, and the tuple of limits is its limit, because product convergence is coordinatewise. Compactness as convergence of all ultrafilters needs the ultrafilter lemma, and choosing the limits uses the axiom of choice unless each factor is Hausdorff.

**Wikipedia:** [Tychonoff's theorem](https://en.wikipedia.org/wiki/Tychonoff%27s_theorem), [Filters in topology](https://en.wikipedia.org/wiki/Filters_in_topology), [Ultrafilter on a set](https://en.wikipedia.org/wiki/Ultrafilter_on_a_set). It says: “assuming the ultrafilter lemma, a space is compact if and only if each ultrafilter on the space converges. With this in hand, the proof becomes easy”

**Sources:**

- [Cartan, H. (1937). Théorie des filtres. Comptes rendus de l'Académie des sciences 205, 595–598.](http://gallica.bnf.fr/ark:/12148/bpt6k3157c/f594.image)
- [Kelley, J. L. (1950). Convergence in topology. Duke Mathematical Journal 17(3), 277–283.](https://doi.org/10.1215/S0012-7094-50-01726-1)

### Nets make continuity mean preserving limits in every space

**Remember:** Indexing by arbitrary directed sets lets nets characterize closure, continuity, and Hausdorffness in every space.

*Makes the theorem clean to state or prove.* Rank \#1015. MSC 54A20 (Convergence in general topology (sequences, filters, limits, convergence spaces, nets, etc.)), 40J05. arXiv math.GN. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A net is a family of points indexed by a directed set: a nonempty preordered set where any two indices have a common upper bound. One directed set is the neighbourhoods of a point, ordered by reverse inclusion (our own). A net converges to x if each neighbourhood of x contains all its points from some index onward.

**Problem.** A function f between any two spaces is continuous exactly when it sends each net converging to x to a net converging to f(x). Also, a point is in the closure of a set exactly when some net in the set converges to it.

**How the definition helps.** Because neighbourhoods can serve as indices, a net can approach a point through every neighbourhood at once (our own). Choosing a point in each neighbourhood gives a net in the set at a closure point, and a bad net where continuity fails (our own). Conversely, continuity pulls neighbourhoods back to neighbourhoods, so it preserves net limits (our own).

**Wikipedia:** [Net (mathematics)](https://en.wikipedia.org/wiki/Net_%28mathematics%29). It says: “it is necessary to allow for directed sets other than just the natural numbers if X is not a first-countable space (or not a sequential space).”

**Sources:**

- [Moore, E. H. and Smith, H. L. (1922). A General Theory of Limits. American Journal of Mathematics 44(2), 102–121.](https://doi.org/10.2307/2370388)

### Nets detect Hausdorff separation through unique limits

**Remember:** Directed-set nets replace sequences so every space is Hausdorff iff every convergent net has one limit.

*Makes the theorem clean to state or prove.* Rank \#3692. MSC 54A20 (Convergence in general topology (sequences, filters, limits, convergence spaces, nets, etc.)). arXiv math.GN. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A net is a function on a directed set, a nonempty preordered set in which any two indices have a common upper bound. It converges to x if each neighborhood of x contains all values from some index onward.

**Problem.** A space is Hausdorff if and only if every convergent net in it has exactly one limit. With sequences in place of nets, only one direction holds.

**How the definition helps.** Two disjoint neighborhoods would each hold a tail, and a common upper bound of the two tail indices would put a value in both (our own). For inseparable points, index by pairs of their neighborhoods under reverse inclusion and pick a point in each intersection, giving a net that converges to both (our own). An uncountable space with the cocountable topology is not Hausdorff, yet its convergent sequences are eventually constant (our own).

**Wikipedia:** [Net (mathematics)](https://en.wikipedia.org/wiki/Net_%28mathematics%29), [Hausdorff space](https://en.wikipedia.org/wiki/Hausdorff_space). It says: “Thus the uniqueness of the limit is equivalent to the Hausdorff condition on the space, and indeed this may be taken as the definition.”

**Sources:**

- [Moore, E. H. and Smith, H. L. (1922). A General Theory of Limits. American Journal of Mathematics 44(2), 102–121.](https://doi.org/10.2307/2370388)
- [van Douwen, E. K. (1993). An anti-Hausdorff Fréchet space in which convergent sequences have unique limits. Topology and its Applications 51(2), 147–158.](https://doi.org/10.1016/0166-8641(93)90147-6)

### Four Kuratowski closure axioms uniquely determine a topology

**Remember:** A closure operator preserving ∅, A ⊆ cl(A), cl(cl(A)) = cl(A), and finite unions uniquely defines a topology.

*True by definition.* Rank \#4254. MSC 54A05 (Topological spaces and generalizations (closure spaces, etc.)). arXiv math.GN. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A Kuratowski closure operator assigns each subset A of X a subset cl(A) such that cl(∅) = ∅, A ⊆ cl(A), cl(cl(A)) = cl(A), and cl(A ∪ B) = cl(A) ∪ cl(B).

**Problem.** Defining closed sets as the fixed points cl(C) = C gives a bijection between Kuratowski closure operators on X and topologies on X.

**How the definition helps.** Fixed points of cl automatically include ∅ and X, stay closed under finite unions by additivity, and stay closed under arbitrary intersections by monotonicity and idempotence (our own). Thus any closure-like construction—such as Zariski or algebraic closure—yields a topology just by checking four algebraic equations (our own).

**Wikipedia:** [Kuratowski closure axioms](https://en.wikipedia.org/wiki/Kuratowski_closure_axioms). It says: “We shall say that a subset C ⊆ X is closed with respect to a Kuratowski closure operator c : P(X) → P(X) if and only if it is a fixed point of said operator, or in other words it is stable under c, i.e. c(C) = C.”

**Sources:**

- Kazimierz Kuratowski, Topology, Vol. I (1966)
- John L. Kelley, General Topology (1955)

### Inclusion order makes all topologies on a set a complete lattice

**Remember:** Ordering topologies by inclusion closes them under arbitrary intersections, guaranteeing unique coarsest and finest bounds.

*True by definition.* Rank \#4285. MSC 54A10 (Several topologies on one set (change of topology, comparison of topologies, lattices of topologies)), 06B23. arXiv math.GN. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** On a fixed set X, a topology τ₁ is coarser than τ₂ (and τ₂ finer than τ₁) if τ₁ ⊆ τ₂, meaning every τ₁-open set is τ₂-open.

**Problem.** The set of all topologies on X forms a complete bounded lattice under inclusion, so every family of subsets generates a unique coarsest topology and every family of topologies has a unique meet and join.

**How the definition helps.** Because the open-set axioms (arbitrary unions, finite intersections, ∅, X) are universal closure properties, any intersection of topologies is immediately a topology (our own). That gives arbitrary meets for free, and in any complete meet-semilattice with a top element (the discrete topology), joins follow automatically as meets of upper bounds (our own).

**Wikipedia:** [Comparison of topologies](https://en.wikipedia.org/wiki/Comparison_of_topologies). It says: “The set of all topologies on a set X together with the partial ordering relation ⊆ forms a complete lattice that is also closed under arbitrary intersections. That is, any collection of topologies on X have a meet (or infimum) and a join (or supremum). The meet of a collection of topologies is the intersection of those topologies.”

**Sources:**

- N. Bourbaki, General Topology, Ch. I (1966)

### Arbitrary open intersections turn Alexandrov topologies into preorders

**Remember:** Closing open sets under arbitrary intersections gives smallest neighborhoods, equating topologies with preorders.

*True by definition.* Rank \#5173. MSC 54A05 (Topological spaces and generalizations (closure spaces, etc.)), 06A06. arXiv math.GN. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** An Alexandrov topology on a set X is a topology in which the intersection of any arbitrary family of open sets is open. Equivalently, every point has a unique smallest open neighborhood.

**Problem.** Alexandrov topologies on X correspond bijectively to preorders on X (via upper sets), and continuous maps between them are precisely the order-preserving maps.

**How the definition helps.** Arbitrary intersections guarantee a smallest open set U<sub>x</sub> containing each x, defining the specialization preorder x ≤ y iff y ∈ U<sub>x</sub> (our own). Conversely, the upper sets of any preorder are closed under arbitrary unions and intersections, making finite and discrete-order topology purely combinatorial (our own).

**Wikipedia:** [Alexandrov topology](https://en.wikipedia.org/wiki/Alexandrov_topology). It says: “In general topology, an Alexandrov topology is a topology in which the intersection of an arbitrary family of open sets is open (while the definition of a topology only requires this for a finite family). Equivalently, an Alexandrov topology is one whose open sets are the upper sets for some preorder on the space.”

**Sources:**

- P. Alexandroff, Diskrete Räume, Mat. Sb. 2 (1937)

### Countable local bases let sequences detect closure and continuity

**Remember:** First-countability gives each point a countable neighborhood base, letting sequences detect every closure point.

*Rules out counterexamples.* Rank \#5975. MSC 54A20 (Convergence in general topology (sequences, filters, limits, convergence spaces, nets, etc.)), 54D70. arXiv math.GN. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A space is first-countable if each point has a countable list of open neighborhoods such that every neighborhood of the point contains one of them. Intersecting the first n of them makes the list shrink.

**Problem.** In a first-countable space, a point lies in the closure of a set exactly when some sequence from that set converges to it.

**How the definition helps.** Pick a point of the set in each shrinking neighborhood of a closure point, and the sequence eventually enters every neighborhood. Without first countability this fails: take an uncountable space whose nonempty open sets are the sets with countable complement (our own counterexample). There a point x lies in the closure of the other points. Yet removing the values of any sequence that avoids x leaves a neighborhood of x.

**Wikipedia:** [First-countable space](https://en.wikipedia.org/wiki/First-countable_space). It says: “every first-countable space is a Fréchet-Urysohn space”

**Sources:** none listed.

### Flexible subnets make compactness mean every net has a convergent subnet

**Remember:** Letting a subnet change directed index sets makes compactness mean every net admits a convergent subnet.

*Makes the theorem clean to state or prove.* Rank \#9630. MSC 54A20 (Convergence in general topology (sequences, filters, limits, convergence spaces, nets, etc.)), 54D30. arXiv math.GN. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A subnet of a net x is a net y in the same space that is eventually in every set that x is eventually in. A net is eventually in a set if all its values from some index on lie in that set.

**Problem.** A space is compact if and only if every net in it has a convergent subnet.

**How the definition helps.** The sets that x is eventually in form its tail filter, so a subnet of x is a net with a larger tail filter (our own). Every proper filter is the tail filter of some net, so adding the neighbourhoods of a cluster point of x gives a convergent subnet (our own). A space is compact exactly when every proper filter has a cluster point (our own). So the filter criterion becomes the net criterion (our own).

**nLab:** [subnet](https://ncatlab.org/nlab/show/subnet), [net](https://ncatlab.org/nlab/show/net). It says: “The point of the definition is to ensure that in classical mathematics, compact spaces are equivalently those for which every net has a converging subnet.”

**Sources:**

- [J. L. Kelley, Convergence in topology, Duke Mathematical Journal 17 (1950)](https://doi.org/10.1215/S0012-7094-50-01726-1)

### Bourbaki's unpunctured limit gives the chain rule without exceptions

**Remember:** Including the limit point in closure neighborhoods makes composition of limits hold without the deleted-point trap.

*Rules out counterexamples.* Rank \#10945. MSC 54A20 (Convergence in general topology (sequences, filters, limits, convergence spaces, nets, etc.)), 54C05. arXiv math.GN, math.CA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Let c lie in the closure of the domain D of f. Then f tends to L at c in Bourbaki’s sense if every neighborhood V of L contains f(U ∩ D) for some neighborhood U of c. Unlike the usual limit, U is not punctured, so f(c) must lie in every such V when c ∈ D (our own).

**Problem.** If g tends to b at c and f tends to L at b in Bourbaki’s sense, then f ∘ g tends to L at c. At a point c of its domain, f is continuous exactly when f tends to f(c) at c in Bourbaki’s sense.

**How the definition helps.** Pull a neighborhood of L back first through the condition for f, then through that for g (our own). With L = f(c), the condition is the neighborhood test for continuity (our own). The punctured limit fails for g ≡ 0 with f(0) = 0 and f(u) = 1 elsewhere (our own). There f tends to 1 at zero in the punctured sense, yet f ∘ g ≡ 0 (our own).

**nLab:** [limit of a function](https://ncatlab.org/nlab/show/limit+of+a+function). It says: “Using the Bourbaki definition, the limit of a composite function f ∘ g approaching c is equal to the limit of f approaching the limit of g approaching c, if the latter exists”

**Sources:** none listed.

### Regular open sets form a complete Boolean algebra where open sets fail

**Remember:** Keeping open sets equal to the interior of their closure turns opens into a complete Boolean algebra.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10978. MSC 54A05 (Topological spaces and generalizations (closure spaces, etc.)), 06E10. arXiv math.GN, math.LO. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** An open set U is regular open if it equals the interior of its closure. Equivalently, taking the interior of the complement twice gives back U (our own). For example, (0, 1) ∪ (1, 2) is not regular open, because the interior of its closure is (0, 2) (our own).

**Problem.** The regular open sets of any space X form a complete Boolean algebra. In it, the complement of U is the interior of X ∖ U.

**How the definition helps.** Regular open sets are exactly the open sets U with ¬¬U = U, where ¬U is the interior of X ∖ U (our own). The open sets form a complete Heyting algebra with negation ¬, and its elements with ¬¬U = U always form a complete Boolean algebra (our own). There the complement of U is ¬U, and the join of a family is the interior of the closure of its union (our own).

**Wikipedia:** [Regular open set](https://en.wikipedia.org/wiki/Regular_open_set). It says: “The collection of all regular open sets in X forms a complete Boolean algebra”

**Sources:** none listed.

### Closure-minus-interior boundaries obey the Leibniz rule on products

**Remember:** Defining ∂S as cl(S) ∖ int(S) turns product boundaries of closed sets into (∂A × B) ∪ (A × ∂B).

*Rules out counterexamples.* Rank \#11737. MSC 54A05 (Topological spaces and generalizations (closure spaces, etc.)), 54B10, 06D20. arXiv math.GN. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The boundary ∂S of a subset S is its closure minus its interior, so for a closed set it is the set minus its interior.

**Problem.** For closed subsets A and B, the boundary satisfies the Leibniz rule ∂(A × B) = (∂A × B) ∪ (A × ∂B). It has the same shape as the product rule for derivatives.

**How the definition helps.** For closed A and B, the product is closed with interior int A × int B, so its boundary is A × B minus that interior (our own). These are the points with at least one coordinate on its factor’s boundary (our own). For A = B = (0,1), the corner (0,0) lies in ∂(A × B) but in neither term (our own).

**nLab:** [boundary](https://ncatlab.org/nlab/show/boundary). It says: “Notice the conclusion must fail if A, B are not closed, since in this case (∂A × B) ∪ (A × ∂B) is not closed (it doesn't include ∂A × ∂B).”

**Sources:**

- [M. Zarycki, Quelque notions fondamentales de l'Analysis Situs au point de vue de l'Algèbre de la Logique, Fundamenta Mathematicae 9 (1927) 3–15](https://matwbn.icm.edu.pl/ksiazki/fm/fm9/fm912.pdf)

### Initial and final topologies make limits and colimits of spaces immediate

**Remember:** Initial (coarsest) and final (finest) topologies lift set limits and colimits to topological spaces at once.

*True by definition. Confidence: medium.* Rank \#771. MSC 54B30 (Categorical methods in general topology), 18A30, 18F60. arXiv math.GN, math.CT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The initial topology for maps pᵢ from a set S into spaces is the coarsest topology that makes every pᵢ continuous. Dually, the final topology for maps from spaces into a set is the finest topology that makes every map continuous.

**Problem.** The limit of a diagram of topological spaces is the limit of the underlying sets, with the initial topology for the projections. Its colimit is the colimit of the underlying sets, with the final topology for the maps into it.

**How the definition helps.** With the initial topology, a map into S is continuous exactly when each composite with a pᵢ is (our own). A cone of continuous maps gives a unique function into the set limit, and its composites with the projections are the continuous cone maps (our own). Dually, a map out of the final topology is continuous exactly when its composites with the given maps are (our own). So the unique function out of the set colimit is also continuous (our own).

**nLab:** [limits and colimits by example](https://ncatlab.org/nlab/show/limits+and+colimits+by+example). It says: “all that is required is that this unique function is always continuous. But this is precisely what the initial topology ensures.”

**Sources:**

- [N. Bourbaki, General Topology, Chapters 1–4, Elements of Mathematics, Springer (1995 printing; original 1971)](https://doi.org/10.1007/978-3-642-61701-0)

### Finite coordinate restrictions in products let Tychonoff's theorem hold

**Remember:** Restricting only finitely many coordinates in basic opens keeps arbitrary products of compact spaces compact.

*Rules out counterexamples.* Rank \#1296. MSC 54B10 (Product spaces in general topology). arXiv math.GN. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** In the product topology, a basic open set restricts only finitely many coordinates and leaves the rest free. The box topology instead allows an open restriction in every coordinate.

**Problem.** Every product of compact spaces is compact in the product topology. An infinite box product of compact spaces can fail compactness, connectedness or metrizability.

**How the definition helps.** With finitely many restrictions, a product ultrafilter converges to any tuple of coordinate limits, so compactness follows from the ultrafilter criterion (our own). The countable box product of two-point discrete spaces is discrete and infinite, so it is not compact (our own). In the box product \[0,1\]ᴺ, the sequences that tend to zero form an open and closed proper subset, so it is not connected (our own). Shrinking the nth box in coordinate n defeats any countable neighbourhood base at zero, so this box product is not metrizable (our own).

**Wikipedia:** [Box topology](https://en.wikipedia.org/wiki/Box_topology), [Product topology](https://en.wikipedia.org/wiki/Product_topology). It says: “In particular, if all the component spaces are compact, the box topology on their Cartesian product will not necessarily be compact, although the product topology on their Cartesian product will always be compact.”

**Sources:**

- [Tychonoff, A. (1935). Über einen Funktionenraum. Mathematische Annalen 111, 762–766.](https://doi.org/10.1007/BF01472255)

### Open or closed surjections automatically recover the quotient topology

**Remember:** A quotient map makes target sets open iff their preimages are open, so any open or closed surjection is quotient.

*True by definition.* Rank \#1737. MSC 54B15 (Quotient spaces, decompositions in general topology). arXiv math.GN. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A quotient map is an onto continuous map f such that a set V in the target is open as soon as f⁻¹(V) is open. Equivalently, V is closed as soon as f⁻¹(V) is closed.

**Problem.** An onto continuous map is a quotient map if it sends open sets to open sets or closed sets to closed sets.

**How the definition helps.** Because f is onto, V = f(f⁻¹(V)) for every set V in the target. So if f is open and f⁻¹(V) is open, then V is open. The closed case is the same argument with closed sets.

**Paper or page:** [Continuous Open Surjective Mapping is Quotient Mapping](https://proofwiki.org/wiki/Continuous_Open_Surjective_Mapping_is_Quotient_Mapping), [Continuous Closed Surjective Mapping is Quotient Mapping](https://proofwiki.org/wiki/Continuous_Closed_Surjective_Mapping_is_Quotient_Mapping). It says: “Then f is a quotient mapping.”

**Sources:** none listed.

### Hausdorff distance turns nonempty compact sets into a metric space

**Remember:** The least ε-thickening containing each compact set turns nonempty compact subsets into a metric space.

*Makes the theorem clean to state or prove.* Rank \#2137. MSC 54B20 (Hyperspaces in general topology), 54E35. arXiv math.GN, math.MG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Hausdorff distance between nonempty compact sets A and B of a metric space is the least r with two properties. Every point of A is within r of B, and every point of B is within r of A.

**Problem.** Hausdorff distance is a metric on the nonempty compact subsets of a metric space M. This metric space is complete if M is complete and compact if M is compact.

**How the definition helps.** Compact sets are bounded and closed, so the distance is finite, and distance zero puts each set in the other's closure, hence equality (our own). Without closedness, (0,1) and \[0,1\] have distance zero (our own). The Hausdorff hyperspace theorem gives completeness and compactness under the stated hypotheses (our own).

**Wikipedia:** [Hausdorff distance](https://en.wikipedia.org/wiki/Hausdorff_distance). It says: “It turns the set of non-empty compact subsets of a metric space into a metric space in its own right.”

**Sources:**

- [Hausdorff, F. (1914). Grundzüge der Mengenlehre. Leipzig: Veit &amp; Comp.](https://archive.org/details/grundzgedermen00hausuoft)

### Adjunction spaces glue spaces along maps to build CW complexes inductively

**Remember:** Quotienting X ⊔ Y by a ∼ f(a) for a ∈ A builds the pushout X ∪<sub>f</sub> Y so maps out glue from agreeing pairs.

*True by definition.* Rank \#4321. MSC 54B17 (Adjunction spaces and similar constructions in general topology), 54B15. arXiv math.GN, math.AT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** Given spaces X and Y, a subspace A ⊆ Y, and a continuous attaching map f : A → X, the adjunction space X ∪<sub>f</sub> Y is the quotient of X ⊔ Y identifying each a ∈ A with f(a) ∈ X.

**Problem.** The adjunction space is the topological pushout of A ↪︎ Y and f : A → X; when A is closed in Y, gluing preserves normality, paracompactness, and ANR structure, powering the inductive cell attachment of CW complexes.

**How the definition helps.** By the quotient universal property, continuous maps out of X ∪<sub>f</sub> Y correspond bijectively to pairs of continuous maps on X and Y agreeing on A via f (our own). When A is closed, X embeds as a closed subspace and Y ∖ A as an open subspace, letting Tietze extensions and local retractions pass inductively across cell attachments (our own).

**Wikipedia:** [Adjunction space](https://en.wikipedia.org/wiki/Adjunction_space). It says: “Formally, X∪fY=(X⊔Y)/∼ where the equivalence relation ∼ is generated by a∼f(a) for all a in A, and the quotient is given the quotient topology. As a set, X∪fY consists of the disjoint union of X and (Y−A).”

**Sources:**

- J. Dugundji, Topology, Ch. VI (1966)

### Closed quotient maps keep compact Hausdorff quotients Hausdorff

**Remember:** Requiring a quotient map to send closed sets to closed sets preserves Hausdorffness from compact spaces.

*Rules out counterexamples.* Rank \#6785. MSC 54B15 (Quotient spaces, decompositions in general topology), 54D30. arXiv math.GN. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A quotient map q is closed if it sends closed sets to closed sets.

**Problem.** A quotient of a compact Hausdorff space is Hausdorff exactly when the quotient map is closed.

**How the definition helps.** If q is closed and U is an open set containing a class, the points whose whole class lies in U form an open set. Classes are closed, so normality separates two of them by open sets, and these shrink to disjoint open sets of the quotient. Conversely, closed sets are compact, and their compact images are closed in a Hausdorff quotient. In our own counterexample, collapsing (0,1\] in \[0,1\] gives a non-Hausdorff quotient, since the collapsed point has a preimage that is not closed.

**nLab:** [quotient projections out of compact Hausdorff spaces are closed precisely if the codomain is Hausdorff](https://ncatlab.org/nlab/show/quotient+projections+out+of+compact+Hausdorff+spaces+are+closed+precisely+if+the+codomain+is+Hausdorff). It says: “These are now clearly disjoint open neighbourhoods”

**Sources:** none listed.

### Collapsing the wedge sum inside a product defines the pointed smash product

**Remember:** Quotienting X × Y by the axes X ∨ Y defines the smash product X ∧ Y, making spheres multiply as S<sup>m</sup> ∧ S<sup>n</sup> ≅ S<sup>m+n</sup>.

*True by definition.* Rank \#6819. MSC 54B17 (Adjunction spaces and similar constructions in general topology), 55P05. arXiv math.GN, math.AT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For pointed spaces (X, x₀) and (Y, y₀), the wedge sum X ∨ Y joins X and Y at their basepoints, and the smash product X ∧ Y is the quotient (X × Y)/(X ∨ Y) collapsing (X × {y₀}) ∪ ({x₀} × Y) to the new basepoint.

**Problem.** The smash product satisfies S<sup>m</sup> ∧ S<sup>n</sup> ≅ S<sup>m+n</sup>, defines reduced suspension ΣX = S¹ ∧ X, and becomes left adjoint to pointed mapping spaces (symmetric monoidal) in compactly generated spaces.

**How the definition helps.** Dividing out the coordinate axes kills the extraneous lower-dimensional cells of X × Y so that pointed bilinear maps X × Y → Z vanishing on both axes correspond uniquely to pointed maps X ∧ Y → Z (our own). Passing to compactly generated spaces repairs the one subtle flaw—associativity for non-locally-compact quotients (our own).

**Wikipedia:** [Smash product](https://en.wikipedia.org/wiki/Smash_product), [Wedge sum](https://en.wikipedia.org/wiki/Wedge_sum). It says: “One can think of X and Y as sitting inside X × Y as the subspaces X × {y0} and {x0} × Y. These subspaces intersect at a single point: (x0, y0), the basepoint of X × Y. So the union of these subspaces can be identified with the wedge sum X∨Y=(X⨿Y)/∼. The smash product is then the quotient X∧Y=(X×Y)/(X∨Y).”

**Sources:**

- J. P. May, A Concise Course in Algebraic Topology (1999)

### Locally closed sets characterize open subsets of closures and local compactness

**Remember:** Defining locally closed sets as open ∩ closed makes them open in their closure, classifying locally compact subspaces.

*True by definition.* Rank \#7672. MSC 54B05 (Subspaces in general topology), 54D45. arXiv math.GN. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A subset E of a topological space X is locally closed if it is the intersection of an open set and a closed set—equivalently, E is open in its closure cl(E), or every x ∈ E has a neighborhood U with E ∩ U closed in U.

**Problem.** A subspace of a locally compact Hausdorff space is itself locally compact if and only if it is locally closed; moreover, locally closed sets form the exact building blocks of constructible sets in algebraic geometry.

**How the definition helps.** Expressing E as U ∩ F splits any subspace question into an open step and a closed step, both of which preserve local compactness in Hausdorff spaces (our own). Conversely, covering a locally compact subspace by compact neighborhoods whose closures meet E cleanly exhibits E as open inside cl(E) (our own).

**Wikipedia:** [Locally closed subset](https://en.wikipedia.org/wiki/Locally_closed_subset). It says: “a subset E of a topological space X is said to be locally closed if any of the following equivalent conditions are satisfied: E is the intersection of an open set and a closed set in X. For each point x∈E, there is a neighborhood U of x such that E∩U is closed in U. E is open in its closure E‾.”

**Sources:**

- N. Bourbaki, General Topology, Ch. I §3 (1966)

### Distance functions turn Hausdorff distance into the uniform norm

**Remember:** Encoding compact A by d<sub>A</sub>(x) = d(x, A) makes Hausdorff distance equal sup<sub>x</sub> \|d<sub>A</sub>(x) − d<sub>B</sub>(x)\|.

*True by definition.* Rank \#8781. MSC 54B20 (Hyperspaces in general topology). arXiv math.MG, cs.CG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The distance function of a nonempty compact set A in ℝⁿ is d<sub>A</sub>, where d<sub>A</sub>(x) is the distance from x to A. The uniform distance between two distance functions d<sub>A</sub> and d<sub>B</sub> is the supremum of \|d<sub>A</sub>(x) − d<sub>B</sub>(x)\| over all x.

**Problem.** The uniform distance between d<sub>A</sub> and d<sub>B</sub> equals the Hausdorff distance d<sub>H</sub>(A,B), the least r with each set within r of the other. So the triangle inequality for d<sub>H</sub> is the triangle inequality of the uniform norm.

**How the definition helps.** For every x, d<sub>A</sub>(x) ≤ d<sub>B</sub>(x) + d<sub>H</sub>(A,B), so the gap is at most d<sub>H</sub> (our own). On points a of A the gap is d<sub>B</sub>(a), whose supremum is one directed distance, and symmetrically on B (our own). So the two distances are equal, and the uniform-norm triangle inequality passes to d<sub>H</sub> (our own).

**nLab:** [Hausdorff metric](https://ncatlab.org/nlab/show/Hausdorff+metric). It says: “its symmetrization is the Hausdorff metric”

**Paper or page:** [Computing the Hausdorff Distance of Two Sets from Their Signed Distance Functions](https://arxiv.org/abs/1812.06740v1). It says: “dH(A, B) = ‖dA − dB‖∞”

**Sources:** none listed.

### Equicontinuity characterizes compactness in spaces of continuous functions

**Remember:** Using one neighborhood per point for a whole function family turns Arzelà–Ascoli compactness into pointwise bounds.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#299. MSC 54C35 (Function spaces in general topology), 54D30. arXiv math.GN, math.FA. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A family F of real functions on X is equicontinuous if, at each point x, one neighbourhood serves every f ∈ F at once. That is, for every ε &gt; 0 some neighbourhood U of x gives \|f(y) − f(x)\| &lt; ε for all f ∈ F and y ∈ U.

**Problem.** Let X be compact Hausdorff and give its continuous real functions the uniform norm. A subset is compact exactly when it is closed, pointwise bounded and equicontinuous.

**How the definition helps.** With one neighbourhood for all f, finitely many points of the compact X control the whole family, so a pointwise bounded family is totally bounded (our own). Equicontinuity is the extra condition that makes this a Heine–Borel test, since in C\[0,1\] closed bounded sets need not be compact. For example, the functions xⁿ are bounded, but no subsequence converges uniformly, because the pointwise limit is not continuous (our own example).

**Wikipedia:** [Equicontinuity](https://en.wikipedia.org/wiki/Equicontinuity). It says: “Equicontinuity appears in the formulation of Ascoli's theorem, which states that a subset of C(X), the space of continuous functions on a compact Hausdorff space X, is compact if and only if it is closed, pointwise bounded and equicontinuous.”

**Sources:** none listed.

### Normality extends every continuous real function from any closed subset

**Remember:** Disjoint open separation of closed sets lets a geometric series of Urysohn maps extend any closed-set function to X.

*True by definition.* Rank \#416. MSC 54C20 (Extension of maps), 54D15. arXiv math.GN. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A space X is normal if any two disjoint closed subsets lie in disjoint open sets; an extension of f : A → ℝ is a continuous F : X → ℝ with F\|<sub>A</sub> = f.

**Problem.** The Tietze extension theorem: a space X is normal if and only if every continuous real-valued (or bounded) function on any closed subset A ⊆ X extends continuously to all of X with the same bound.

**How the definition helps.** Normal separation supplies Urysohn functions separating {f ≤ −M/3} from {f ≥ M/3} on A, cutting the remaining error by 2/3 at every step so a uniformly convergent geometric series builds the global extension F (our own). Conversely, extending the indicator 0 on C and 1 on D immediately recovers normality (our own).

**Wikipedia:** [Tietze extension theorem](https://en.wikipedia.org/wiki/Tietze_extension_theorem). It says: “the Tietze extension theorem (also known as the Tietze–Urysohn–Brouwer extension theorem or Urysohn-Brouwer lemma) states that any real-valued, continuous function on a closed subset of a normal topological space can be extended to the entire space, preserving boundedness if necessary.”

**Sources:**

- J. R. Munkres, Topology, §35 (2000)

### Point-separating unital subalgebras are uniformly dense in C(X)

**Remember:** Asking a unital subalgebra of C(X) to separate points makes it uniformly dense on every compact Hausdorff space X.

*Rules out counterexamples.* Rank \#429. MSC 54C40 (Algebraic properties of function spaces in general topology), 41A65, 54D30. arXiv math.GN, math.FA. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A family 𝒜 ⊆ C(X, ℝ) separates points if for any distinct x, y ∈ X some f ∈ 𝒜 has f(x) ≠ f(y); it is a unital subalgebra if it contains the constants and is closed under linear combinations and products.

**Problem.** The Stone–Weierstrass theorem: on any compact Hausdorff space X, every point-separating unital subalgebra of C(X, ℝ) (or self-adjoint subalgebra of C(X, ℂ)) is uniformly dense in C(X).

**How the definition helps.** Closure under uniform limits and polynomial approximation of \|t\| upgrades any subalgebra into a lattice closed under max and min, while separating points plus constants interpolates any two prescribed values at any pair (x, y) (our own). Compactness then glues finitely many pointwise-matching functions via min and max into a global ε-approximant (our own).

**Wikipedia:** [Stone–Weierstrass theorem](https://en.wikipedia.org/wiki/Stone%E2%80%93Weierstrass_theorem), [Separating set](https://en.wikipedia.org/wiki/Separating_set). It says: “Separating sets can be used to formulate a version of the Stone–Weierstrass theorem for real-valued functions on a compact Hausdorff space X, with the topology of uniform convergence. It states that any subalgebra of this space of functions is dense if and only if it separates points.”

**Sources:**

- M. H. Stone, Applications of the theory of Boolean rings to general topology, Trans. AMS 41 (1937)

### Uniform convergence preserves continuity and makes bounded function spaces complete

**Remember:** Pulling one N(ε) outside ∀x defines uniform convergence, keeping limits of continuous maps continuous via an ε/3 argument.

*Rules out counterexamples.* Rank \#1037. MSC 54C35 (Function spaces in general topology), 54E50. arXiv math.GN, math.CA. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A sequence of maps f<sub>n</sub> : X → Y into a metric space (Y, d) converges uniformly to f if sup<sub>x ∈ X</sub> d(f<sub>n</sub>(x), f(x)) → 0, i.e., one threshold N(ε) works simultaneously for every x ∈ X.

**Problem.** The uniform limit of continuous functions is continuous, and the space C<sub>b</sub>(X, Y) of bounded continuous maps into a complete metric space Y is complete in the uniform metric.

**How the definition helps.** Swapping ∀x ∃N to ∃N ∀x guarantees a single index n where d(f<sub>n</sub>, f) &lt; ε/3 everywhere, so continuity of that one f<sub>n</sub> transfers to f in three triangle-inequality steps (our own). Completeness of C<sub>b</sub>(X, Y) then reduces to pointwise completeness of Y plus one uniform pass to the limit (our own).

**Wikipedia:** [Uniform convergence](https://en.wikipedia.org/wiki/Uniform_convergence). It says: “A sequence of functions (fn) converges uniformly to a limiting function f if, roughly speaking, they uniformly approximate the function f over the whole domain, meaning that all but finitely many of the functions of the sequence lie in a uniform error bar of the original function. For example, the uniform limit of a sequence of continuous functions is automatically continuous; the uniform limit of Riemann integrable functions is automatically Riemann integrable.”

**Sources:**

- J. R. Munkres, Topology, §21 (2000)

### The Hilbert cube embeds every second-countable regular Hausdorff space

**Remember:** Countably many shrunk intervals ∏ \[0, 1/n\] form a compact metrizable cube that embeds every second-countable T₄ space.

*Makes the theorem clean to state or prove.* Rank \#1772. MSC 54C25 (Embedding), 54E35, 54D70. arXiv math.GN. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The Hilbert cube Q = ∏<sub>n=1</sub><sup>∞</sup> \[0, 1/n\] (homeomorphic to \[0, 1\]<sup>ℕ</sup>) is the countable product of closed intervals equipped with the product topology, metrized by the ℓ² metric.

**Problem.** Every second-countable regular Hausdorff (hence T₄) space embeds in the Hilbert cube—proving Urysohn's metrization theorem in one embedding—and its G\_δ subspaces are precisely the Polish spaces.

**How the definition helps.** Because Q is compact and metrizable inside ℓ², any embedding X ↪︎ Q instantly hands X a metric without constructing distances by hand (our own). Countably many pairs of basic open sets with cl(U) ⊆ V supply countably many Urysohn coordinates separating points and closed sets, embedding X directly into Q (our own).

**Wikipedia:** [Hilbert cube](https://en.wikipedia.org/wiki/Hilbert_cube). It says: “The Hilbert cube is best defined as the topological product of the intervals \[0,1/n\] for n=1,2,3,4,…. Every second countable T4 space is homeomorphic to a subset of the Hilbert cube. In particular, every Gδ-subset of the Hilbert cube is a Polish space, a topological space homeomorphic to a separable and complete metric space.”

**Sources:**

- J. R. Munkres, Topology, §34 (2000)

### Defining proper maps as universally closed makes base change automatic

**Remember:** Calling a map proper when every pullback of it is closed makes properness stable under base change by definition.

*True by definition.* Rank \#2173. MSC 54C10 (Special maps on topological spaces (open, closed, perfect, etc.)), 54D30. arXiv math.GN. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A continuous map f : X → Y is proper in Bourbaki's sense if it is universally closed. This means that every pullback of f sends closed sets to closed sets. The pullback along a continuous g : Z → Y is the projection to Z from the pairs (x, z) with f(x) = g(z).

**Problem.** A pullback of a proper map is proper. The map from a space X to a point is proper exactly when X is compact.

**How the definition helps.** A pullback of a pullback is a pullback along the composite map, so it is closed by hypothesis (our own). For the map from X to a point, closedness is automatic and the only fibre is X (our own). Proper maps are exactly the closed maps with compact fibres, so this map is proper exactly when X is compact (our own).

**nLab:** [proper map](https://ncatlab.org/nlab/show/proper+map). It says: “The second definition was introduced by Bourbaki to make proper maps closed under base changes.”

**Sources:**

- [Nicolas Bourbaki, General Topology, Chapters 1–4, Elements of Mathematics, Springer (1995 reprint)](https://doi.org/10.1007/978-3-642-61701-0)
- [Richard S. Palais, When proper maps are closed, Proc. AMS 24 (1970) 835–836](https://doi.org/10.1090/s0002-9939-1970-0254818-x)

### Homotoping the identity to a retraction makes a subspace homotopy equivalent

**Remember:** Adding a homotopy from id<sub>X</sub> to a retraction r : X → A makes A ↪︎ X a homotopy equivalence, collapsing X's invariants to A.

*True by definition.* Rank \#2209. MSC 54C15 (Retraction), 55P05. arXiv math.GN, math.AT. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A subspace A ⊆ X is a deformation retract of X if there is a homotopy F : X × \[0, 1\] → X with F(x, 0) = x, F(x, 1) ∈ A for all x ∈ X, and F(a, 1) = a for all a ∈ A.

**Problem.** Every deformation retract inclusion ι : A ↪︎ X is a homotopy equivalence, so A and X share identical fundamental groups, homology groups, and all homotopy invariants.

**How the definition helps.** Because r(x) = F(x, 1) satisfies r ∘ ι = id<sub>A</sub> strictly while F itself witnesses ι ∘ r ≃ id<sub>X</sub>, the two equations of a homotopy equivalence hold directly by definition (our own). Computing π₁ or H\_\* of punctured Euclidean spaces or thickened graphs reduces immediately to spheres and bouquets of circles (our own).

**Wikipedia:** [Retraction (topology)](https://en.wikipedia.org/wiki/Retraction_%28topology%29). It says: “A continuous map F:X×\[0,1\]→X is a deformation retraction of a space X onto a subspace A if, for every x in X and a in A, F(x,0)=x,F(x,1)∈A,andF(a,1)=a. A deformation retraction is a special case of a homotopy equivalence.”

**Sources:**

- A. Hatcher, Algebraic Topology, Ch. 0 (2002)

### Pointwise convergence as the product topology unlocks Tychonoff compactness

**Remember:** Viewing pointwise convergence on Y<sup>X</sup> as the product topology makes compact-valued function families compact by Tychonoff.

*True by definition.* Rank \#2242. MSC 54C35 (Function spaces in general topology), 54B10. arXiv math.GN, math.FA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The topology of pointwise convergence on a space of functions X → Y is the subspace topology inherited from the Cartesian product Y<sup>X</sup> with the product topology.

**Problem.** By Tychonoff's theorem, every pointwise-closed family of functions with compact pointwise closures is compact in the pointwise topology (yielding Helly's selection theorem, Banach–Alaoglu, and C<sub>p</sub>-theory dualities).

**How the definition helps.** Identifying each function f : X → Y with the tuple (f(x))<sub>x ∈ X</sub> ∈ Y<sup>X</sup> turns pointwise convergence into coordinatewise convergence, so Tychonoff's theorem applies to function spaces without inventing a new compactness proof (our own). The hard work shifts to verifying whether limit functions retain continuity or measurability (our own).

**Wikipedia:** [Pointwise convergence](https://en.wikipedia.org/wiki/Pointwise_convergence). It says: “The topology of pointwise convergence is the same as convergence in the product topology on the space YX, where X is the domain and Y is the codomain. If the codomain Y is compact, then by Tychonoff's theorem, the space YX is also compact.”

**Sources:**

- A. V. Arhangel'skii, Topological Function Spaces (1992)

### Semicontinuity guarantees extrema on compact sets and survives suprema

**Remember:** Making {f &gt; t} open keeps pointwise suprema lower semicontinuous and guarantees minima on compact sets.

*True by definition.* Rank \#2942. MSC 54C08 (Weak and generalized continuity), 54C30. arXiv math.GN, math.FA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** An extended real-valued function f on a topological space X is lower semicontinuous if {x ∈ X : f(x) &gt; t} is open for every real t (equivalently, its epigraph is closed in X × ℝ), and upper semicontinuous if −f is lower semicontinuous.

**Problem.** The pointwise supremum of any family of lower semicontinuous functions is lower semicontinuous, and every lower semicontinuous function attains a minimum on every nonempty compact space.

**How the definition helps.** Because {sup<sub>i</sub> f<sub>i</sub> &gt; t} = ⋃<sub>i</sub> {f<sub>i</sub> &gt; t} is an arbitrary union of open sets, taking suprema preserves lower semicontinuity with zero extra work (our own). On a compact space, the open sets {f &gt; t} for t &gt; inf f would cover X if the infimum were not attained, contradicting a finite subcover (our own). The analytical work moves to one-sided bounds instead of full continuity (our own).

**Wikipedia:** [Semi-continuity](https://en.wikipedia.org/wiki/Semi-continuity). It says: “The (pointwise) supremum of an arbitrary family (f<sub>i</sub>) of lower semicontinuous functions f<sub>i</sub> : X → ℝ̄ is lower semicontinuous. ... If C is a compact space (for instance a closed bounded interval \[a,b\]) and f : C → ℝ̄ is upper semicontinuous, then f attains a maximum on C. If f is lower semicontinuous on C, it attains a minimum on C.”

**Sources:**

- René Baire, Sur les fonctions de variables réelles, Ann. Mat. Pura Appl. 3 (1899), 1–123
- Nicolas Bourbaki, General Topology, Chapter IV (1966)

### Into a compact Hausdorff space, a closed graph guarantees continuity

**Remember:** Requiring Gr(f) ⊆ X × Y to be closed lets compact Hausdorff codomains turn every closed-graph map continuous.

*True by definition.* Rank \#4354. MSC 54C05 (Continuous maps), 54D30. arXiv math.GN. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A function f : X → Y has a closed graph if Gr(f) = {(x, f(x)) : x ∈ X} is closed in the product space X × Y; equivalently, whenever a net x\_α → x and f(x\_α) → y, one has y = f(x).

**Problem.** Closed graph theorem for compact codomains: if Y is compact Hausdorff, then f : X → Y is continuous if and only if its graph is closed in X × Y.

**How the definition helps.** Checking closedness of Gr(f) lets you assume a net f(x\_α) already converges to some y and only prove y = f(x), whereas compactness of Y supplies a convergent subnet for free (our own). Equivalently, for closed K ⊆ Y, f⁻¹(K) = π<sub>X</sub>(Gr(f) ∩ (X × K)) is closed because projection along compact Y is a closed map (our own).

**Wikipedia:** [Closed graph property](https://en.wikipedia.org/wiki/Closed_graph_property). It says: “a function f : X → Y between topological spaces has a closed graph if its graph is a closed subset of the product space X × Y. and if Y is a Hausdorff compact space then we may add to this list: f is continuous.”

**Sources:**

- J. R. Munkres, Topology, §26 (2000)

### Idempotent retractions make retracts closed and preserve fixed points

**Remember:** A retraction r : X → A fixes A pointwise, making A closed in Hausdorff X and keeping extensions and fixed points.

*True by definition.* Rank \#5212. MSC 54C15 (Retraction), 54H25. arXiv math.GN, math.AT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A subspace A of a topological space X is a retract of X if there is a continuous map r : X → A whose restriction to A is the identity map on A.

**Problem.** Every retract of a Hausdorff space is closed, every continuous map out of a retract extends to the ambient space, and any retract of a space with the fixed-point property keeps the fixed-point property.

**How the definition helps.** Because A is the equalizer of r and id<sub>X</sub>, Hausdorffness forces A to be closed immediately (our own). Precomposing any map f : A → Y with r gives an extension f ∘ r : X → Y in one line, and any self-map g : A → A extends to g ∘ r : X → A ⊆ X whose fixed point must lie in A (our own). This reduces Brouwer's fixed-point theorem to showing the sphere is not a retract of the disk (our own).

**Wikipedia:** [Retraction (topology)](https://en.wikipedia.org/wiki/Retraction_%28topology%29). It says: “a retraction is a continuous mapping from a topological space into a subspace that preserves the position of all points in that subspace. The subspace is then called a retract of the original space. ... If X is Hausdorff, then A must be a closed subset of X. ... One basic property of a retract A of X (with retraction r : X → A) is that every continuous map f : A → Y has at least one extension g : X → Y, namely g = f ∘ r.”

**Sources:**

- Karol Borsuk, Theory of Retracts (1967)
- Allen Hatcher, Algebraic Topology (2002)

### Replacing open preimages by Borel preimages closes functions under pointwise limits

**Remember:** Asking open sets to have Borel rather than open preimages closes measurable maps under pointwise limits and suprema.

*Makes the theorem clean to state or prove.* Rank \#5251. MSC 54C08 (Weak and generalized continuity), 54H05, 28A20. arXiv math.GN, math.CA. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** The Borel σ-algebra ℬ(X) is the smallest σ-algebra containing all open sets of X; a map f : X → Y is Borel measurable if f⁻¹(U) ∈ ℬ(X) for every open set U ⊆ Y.

**Problem.** Borel measurable functions include all continuous functions, compose cleanly, and—unlike continuous functions—remain closed under countable pointwise limits, limsup, and liminf.

**How the definition helps.** Relaxing 'preimage of open is open' to 'preimage of open is Borel' passes from finite intersections to countable Boolean operations, matching the countable quantifiers in limsup f<sub>n</sub>(x) &lt; c (our own). Because preimages commute with complements and countable unions, pulling back open sets automatically pulls back all Borel sets (our own).

**Wikipedia:** [Measurable function](https://en.wikipedia.org/wiki/Measurable_function), [Borel set](https://en.wikipedia.org/wiki/Borel_set). It says: “a measurable function is a function between the underlying sets of two measurable spaces that preserves the structure of the spaces: the preimage of any measurable set is measurable. This is in direct analogy to the definition that a continuous function between topological spaces preserves the topological structure: the preimage of any open set is open.”

**Sources:**

- W. Rudin, Real and Complex Analysis, Ch. 1 (1987)

### Proper local homeomorphisms over locally compact bases are coverings

**Remember:** Pairing local homeomorphisms with compact preimages makes fibers finite and gives evenly covered sheets.

*Rules out counterexamples.* Rank \#5283. MSC 54C10 (Special maps on topological spaces (open, closed, perfect, etc.)). arXiv math.GN. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A local homeomorphism maps a neighbourhood of each point homeomorphically onto an open set. A map is proper if compact sets have compact preimages.

**Problem.** A surjective proper local homeomorphism between Hausdorff spaces is a covering map if its target is locally compact. A covering map splits over a neighborhood of each target point into disjoint copies of that neighborhood.

**How the definition helps.** Each fibre is compact and discrete, hence finite, and its points have disjoint sheets around them (our own). The map is closed, by properness over a locally compact Hausdorff target, so cutting down the sheet images gives an evenly covered neighbourhood (our own). The map t ↦ exp(it) on (0,4π) is not proper and has one preimage over 1 but two over nearby points (our own).

**Wikipedia:** [Local homeomorphism](https://en.wikipedia.org/wiki/Local_homeomorphism). It says: “if p : X → Y is a proper local homeomorphism between two Hausdorff spaces and if Y is also locally compact, then p is a covering map.”

**Sources:** none listed.

### Vanishing at infinity identifies C₀(X) with functions fixing ∞ in X⁺

**Remember:** Requiring {\|f\| ≥ ε} to be compact identifies C₀(X) isometrically with continuous functions on X ∪ {∞} vanishing at ∞.

*True by definition.* Rank \#5322. MSC 54C30 (Real-valued functions in general topology), 54D35, 54D45. arXiv math.GN, math.FA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A continuous function f : X → ℂ on a locally compact Hausdorff space vanishes at infinity (f ∈ C₀(X)) if for every ε &gt; 0 the set {x ∈ X : \|f(x)\| ≥ ε} is compact.

**Problem.** C₀(X) is the uniform closure of C<sub>c</sub>(X), forms a commutative C\*-algebra isomorphic to {g ∈ C(X⁺) : g(∞) = 0} on the one-point compactification, and classifies all commutative C\*-algebras via Gelfand duality.

**How the definition helps.** Making {\|f\| ≥ ε} compact means the complement {\|f\| &lt; ε} ∪ {∞} is precisely a basic open neighborhood of ∞ in the one-point compactification X⁺, so setting f(∞) = 0 is continuous by definition (our own). That instantly transfers Stone–Weierstrass and Riesz representation from compact spaces to locally compact ones (our own).

**Wikipedia:** [Vanish at infinity](https://en.wikipedia.org/wiki/Vanish_at_infinity). It says: “a function is said to vanish at infinity if its values approach 0 as the input grows without bounds. both of these notions correspond to the intuitive notion of adding a point at infinity, and requiring the values of the function to get arbitrarily close to zero as one approaches it.”

**Sources:**

- G. B. Folland, Real Analysis, §4.6 (1999)

### Closed support isolates compactly supported functions for boundary-free gluing

**Remember:** Defining supp(f) as cl{f ≠ 0} lets compactly supported functions extend by zero continuously on ambient spaces.

*True by definition.* Rank \#6017. MSC 54C30 (Real-valued functions in general topology), 54D45. arXiv math.GN, math.FA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The support supp(f) of a real- or complex-valued function f on a topological space X is the closure of the set {x ∈ X : f(x) ≠ 0}; f is compactly supported if supp(f) is compact.

**Problem.** Any continuous function f on an open set U with compact support supp(f) ⊆ U extends continuously by zero to all of X, and C<sub>c</sub>(X) forms the canonical domain of Radon measures and Riesz representation on locally compact Hausdorff spaces.

**How the definition helps.** Taking the closure (not just {f ≠ 0}) guarantees that X ∖ supp(f) is an open set where f vanishes identically, so extending by 0 agrees on the open overlap U ∖ supp(f) and glues continuously at once (our own). Compactness of supp(f) then ensures every positive linear functional is bounded on each fixed compact slice (our own).

**Wikipedia:** [Support (mathematics)](https://en.wikipedia.org/wiki/Support_%28mathematics%29). It says: “If the domain of f is a topological space, then the support of f is instead defined as the smallest closed set containing all points not mapped to zero.”

**Sources:**

- W. Rudin, Real and Complex Analysis, Ch. 2 (1987)

### Zero sets and cozero sets characterize complete regularity via continuous functions

**Remember:** Complements of zero sets {f = 0} form cozero sets, giving an open base iff the space is completely regular.

*True by definition.* Rank \#6063. MSC 54C50 (Topology of special sets defined by functions), 54D15. arXiv math.GN. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A zero set in X is Z(f) = {x ∈ X : f(x) = 0} for some continuous f : X → ℝ; its complement X ∖ Z(f) = {x : f(x) ≠ 0} is a cozero set.

**Problem.** A space is completely regular if and only if its cozero sets form a base for the topology (equivalently, zero sets form a closed base), and taking the topology generated by cozero sets builds the universal completely regular reflection of any space.

**How the definition helps.** Zero sets are closed under finite unions (Z(fg)) and countable intersections (Z(∑ 2⁻ⁿ min(\|f<sub>n</sub>\|, 1))), encoding functional separation directly into a lattice of closed sets (our own). Generating the topology by cozero sets therefore strips out exactly the open sets invisible to continuous real functions (our own).

**Wikipedia:** [Tychonoff space](https://en.wikipedia.org/wiki/Tychonoff_space). It says: “A space X is completely regular if and only if every closed set can be written as the intersection of a family of zero sets in X (i.e. the zero sets form a basis for the closed sets of X). A space X is completely regular if and only if the cozero sets of X form a basis for the topology of X.”

**Sources:**

- L. Gillman and M. Jerison, Rings of Continuous Functions, §1.10 (1960)

### Pointwise oscillation proves every function's continuity set is a G\_δ

**Remember:** Defining oscillation ω<sub>f</sub>(x) = inf<sub>U ∋ x</sub> diam f(U) makes {ω<sub>f</sub> &lt; 1/n} open, so the continuity set is always a G\_δ.

*True by definition.* Rank \#7712. MSC 54C08 (Weak and generalized continuity), 54C30. arXiv math.GN, math.CA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The oscillation of f : X → ℝ on an open set U is ω<sub>f</sub>(U) = sup<sub>U</sub> f − inf<sub>U</sub> f, and its oscillation at x is ω<sub>f</sub>(x) = inf{ω<sub>f</sub>(U) : U open neighborhood of x}.

**Problem.** For any function f : X → ℝ (or into a metric space), the set of points where f is continuous is a G\_δ set (a countable intersection of open sets)—forbidding a function on ℝ from being continuous precisely on ℚ.

**How the definition helps.** By definition, ω<sub>f</sub>(x) &lt; 1/n holds iff some open neighborhood U of x already has ω<sub>f</sub>(U) &lt; 1/n, which automatically holds for every point of U; hence {x : ω<sub>f</sub>(x) &lt; 1/n} is open in one line (our own). Intersecting over all n ≥ 1 writes the continuity locus {ω<sub>f</sub> = 0} directly as a G\_δ set (our own).

**Wikipedia:** [Oscillation (mathematics)](https://en.wikipedia.org/wiki/Oscillation_%28mathematics%29). It says: “if f:X→ℝ is a function on a topological space X (such as a metric space), then the oscillation of f on an open set U is ωf(U)=supx∈Uf(x)−infx∈Uf(x).”

**Sources:**

- J. Oxtoby, Measure and Category, Ch. 7 (1980)

### Perfect maps pull back compactness along fibers

**Remember:** A perfect map is a closed continuous surjection with compact fibers, so compact target sets have compact preimages.

*Rules out counterexamples.* Rank \#10378. MSC 54C10 (Special maps on topological spaces (open, closed, perfect, etc.)), 54D30. arXiv math.GN. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A perfect map is a continuous, onto, closed map whose fibres, the preimages of single points, are compact.

**Problem.** The preimage of every compact set under a perfect map is compact.

**How the definition helps.** For each y in the compact set K, finitely many cover sets cover the fibre over y (our own). Closedness gives a neighbourhood of y whose whole preimage they still cover, and finitely many such neighbourhoods cover K (our own). The map from \[0,1\] ⊔ (0,1\] onto \[0,1\] has finite fibres but is not closed, and the preimage of \[0,1\] is not compact (our own).

**Wikipedia:** [Perfect map](https://en.wikipedia.org/wiki/Perfect_map). It says: “If p : X → Y is a perfect map and Y is compact, then X is compact.”

**Sources:** none listed.

### Paracompact Hausdorff is exactly what local metrics need to glue

**Remember:** Locally finite refinements let partitions of unity glue local metrics and constructions across a paracompact space.

*Rules out counterexamples.* Rank \#612. MSC 54D20 (Noncompact covering properties (paracompact, Lindelöf, etc.)), 54E35. arXiv math.GN. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A space is locally metrizable if each point has a neighbourhood whose topology comes from a metric. A space is paracompact if every open cover has a locally finite open refinement. Locally finite means that each point has a neighbourhood that meets only finitely many members.

**Problem.** Smirnov's metrization theorem says that a locally metrizable space is metrizable if and only if it is Hausdorff and paracompact. So a Hausdorff manifold has a metric exactly when it is paracompact.

**How the definition helps.** Smirnov's theorem gives a metric from local metrizability, Hausdorff separation and paracompactness, and metric spaces are Hausdorff and, by Stone's theorem, paracompact. The line with two origins shows that Hausdorff separation is needed, and the long line shows that paracompactness is needed (our own). Manifold charts give local metrizability, so the manifold case follows (our own).

**Wikipedia:** [Metrizable space](https://en.wikipedia.org/wiki/Metrizable_space), [Paracompact space](https://en.wikipedia.org/wiki/Paracompact_space). It says: “Smirnov proved that a locally metrizable space is metrizable if and only if it is Hausdorff and paracompact. In particular, a manifold is metrizable if and only if it is paracompact.”

**Sources:** none listed.

### Adding closed points to normality unlocks Urysohn's lemma and Tychonoff

**Remember:** A T₄ space pairs closed points with disjoint neighborhoods for closed sets, making Urysohn's lemma yield Tychonoff.

*Rules out counterexamples.* Rank \#788. MSC 54D15 (Higher separation axioms (completely regular, normal, perfectly or collectionwise normal, etc.)), 54D10. arXiv math.GN. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A T₄ space is a normal space, one in which disjoint closed sets have disjoint open neighbourhoods, whose single points are also closed sets.

**Problem.** Every T₄ space is Tychonoff, so a point and a closed set not containing it are separated by a continuous real function. In particular, every T₄ space is Hausdorff and regular.

**How the definition helps.** Because points are closed, Urysohn's lemma separates a point from a disjoint closed set by a continuous function. Preimages of disjoint neighbourhoods of 0 and 1 then give disjoint open sets (our own). The Sierpiński space, with open sets ∅, {1} and {0,1}, is normal, but its point 1 and closed set {0} have no disjoint neighbourhoods (our own).

**Wikipedia:** [Normal space](https://en.wikipedia.org/wiki/Normal_space), [Separation axiom](https://en.wikipedia.org/wiki/Separation_axiom). It says: “Taking Kolmogorov quotients, we see that all normal T₁ spaces are Tychonoff.”

**Sources:** none listed.

### Countable bases unlock separability, Lindelöf, and Urysohn metrizability

**Remember:** A countable base gives separability and Lindelöf at once, and makes every regular Hausdorff space metrizable.

*Makes the theorem clean to state or prove.* Rank \#1053. MSC 54D70 (Base properties of topological spaces), 54E35. arXiv math.GN. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A topological space is second-countable if its topology has a countable base, meaning a countable family of open sets whose unions produce all open sets.

**Problem.** Every second-countable space is separable and Lindelöf, and by Urysohn's metrization theorem every regular Hausdorff second-countable space is metrizable.

**How the definition helps.** Picking one point from each nonempty basic open set gives a countable dense set, and replacing each cover member by the basic open sets inside it extracts a countable subcover (our own). With regularity, pairs of basic open sets with closure inside another generate countably many Urysohn functions that embed the space in the Hilbert cube \[0, 1\]ᴺ (our own).

**Wikipedia:** [Second-countable space](https://en.wikipedia.org/wiki/Second-countable_space). It says: “a second-countable space, also called a completely separable space, is a topological space whose topology has a countable base. ... Urysohn's metrization theorem states that every second-countable, Hausdorff regular space is metrizable.”

**Sources:**

- Pavel Urysohn, Zum Metrisationsproblem, Math. Ann. 94 (1925), 309–315
- James R. Munkres, Topology (2nd ed., 2000)

### Compactness as closed projections streamlines the tube lemma and Tychonoff

**Remember:** Compactness means projecting X away keeps closed sets closed, turning the tube lemma directly into a definition.

*Makes the theorem clean to state or prove.* Rank \#1332. MSC 54D30 (Compactness), 54C10. arXiv math.GN. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A space X is compact if for every space Y the projection Y × X → Y sends every closed subset to a closed set.

**Problem.** Tychonoff's theorem: a product of any set of compact spaces is compact.

**How the definition helps.** In this form, X is compact when the map from X to a point stays closed after every pullback (our own). Such maps are stable under composition and pullback (our own). Clementino and Tholen use this to prove the product assertion by transfinite induction on closed maps. The Kuratowski–Mrówka theorem shows that this test agrees with open-cover compactness (our own).

**nLab:** [closed-projection characterization of compactness](https://ncatlab.org/nlab/show/closed-projection+characterization+of+compactness), [compactness and stable closure](https://ncatlab.org/nlab/show/compactness+and+stable+closure). It says: “show how it makes possible a very direct hands-on proof of the Tychonoff theorem, without the need for infrastructure such as ultrafilters or nets.”

**Sources:**

- [Maria Manuel Clementino, Walter Tholen, Tychonoff's theorem in a category, Proc. AMS 124 (1996) 3311–3314](https://doi.org/10.1090/S0002-9939-96-03435-1)

### Complete regularity as real-function initial topology tests continuity via ℝ

**Remember:** Complete regularity lets continuous real functions generate the topology, so maps into it test by composing with ℝ.

*True by definition.* Rank \#2279. MSC 54D15 (Higher separation axioms (completely regular, normal, perfectly or collectionwise normal, etc.)), 54C05. arXiv math.GN. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Call a space X completely regular if its topology is the initial topology of its continuous real functions, the coarsest one making them all continuous. So the sets f⁻¹(V), for continuous real f on X and open V ⊆ ℝ, form a subbasis.

**Problem.** Let X be completely regular. A map g into X is continuous if f ∘ g is continuous for every continuous real function f on X.

**How the definition helps.** Since the sets f⁻¹(V) form a subbasis, g is continuous once each g⁻¹(f⁻¹(V)) is open (our own). That set is (f ∘ g)⁻¹(V), which is open because f ∘ g is continuous (our own).

**Wikipedia:** [Tychonoff space](https://en.wikipedia.org/wiki/Tychonoff_space). It says: “is completely regular if and only if it has the initial topology”

**Sources:** none listed.

### Separating points from closed sets gives shrinking closed neighborhood bases

**Remember:** Separating each point from disjoint closed sets gives every open U ∋ x a smaller open V with x ∈ V ⊆ cl(V) ⊆ U.

*True by definition.* Rank \#2318. MSC 54D10 (Lower separation axioms (T<sub>0</sub>--T<sub>3</sub>, etc.)), 54D15. arXiv math.GN. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A topological space X is regular if every point p and every closed set C not containing p have disjoint open neighborhoods; equivalently, every open neighborhood U of p contains the closure cl(V) of some open neighborhood V of p.

**Problem.** Regularity is hereditary and productive, upgrades Lindelöf spaces to normal and paracompact, upgrades H-closed spaces to compact, and combines with second-countability (and T₁) in Urysohn's metrization theorem.

**How the definition helps.** The shrinking form p ∈ V ⊆ cl(V) ⊆ U is the exact engine behind almost every metrization and covering proof: it lets a countable or locally finite cover be replaced by closed pieces sitting strictly inside the original open sets (our own). Without regularity, Hausdorff spaces still admit open covers whose closures fail to stay controlled (our own).

**Wikipedia:** [Regular space](https://en.wikipedia.org/wiki/Regular_space). It says: “a topological space X is called a regular space if every closed subset C of X and a point p not contained in C have non-overlapping open neighborhoods. Thus p and C can be separated by neighborhoods. This condition is known as Axiom T3.”

**Sources:**

- J. R. Munkres, Topology, §31 (2000)

### Countable dense subsets fix continuous maps to Hausdorff spaces

**Remember:** A countable dense subset fixes every continuous map to a Hausdorff space on countably many points.

*True by definition.* Rank \#2982. MSC 54D65 (Separability of topological spaces). arXiv math.GN. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A topological space is separable if it contains a countable dense subset, meaning a countable set that meets every nonempty open set.

**Problem.** Every continuous function from a separable space into a Hausdorff space is uniquely determined by its values on a countable set, and a metrizable space is separable if and only if it is second-countable.

**How the definition helps.** Because equalizers of continuous maps into a Hausdorff space are closed, agreement on a countable dense subset forces agreement everywhere (our own). In a metric space, rational-radius balls centered at the countable dense set form a countable base (our own). The work shifts to exhibiting one countable dense skeleton such as ℚⁿ or polynomials (our own).

**Wikipedia:** [Separable space](https://en.wikipedia.org/wiki/Separable_space). It says: “a topological space is called separable if it contains a countable dense subset; that is, there exists a sequence (x<sub>n</sub>) of elements of the space such that every nonempty open subset of the space contains at least one element of the sequence. ... In particular, every continuous function on a separable space whose image is a subset of a Hausdorff space is determined by its values on the countable dense subset.”

**Sources:**

- Stephen Willard, General Topology (1970)
- Ryszard Engelking, General Topology (1989)

### Closed compact complements make the one-point extension compact for every space

**Remember:** Adjoining ∞ whose opens are complements of closed compact sets compactifies any space without Hausdorffness.

*Rules out counterexamples. Confidence: medium.* Rank \#3023. MSC 54D35 (Extensions of spaces (compactifications, supercompactifications, completions, etc.)), 54D30. arXiv math.GN. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The one-point extension X\* of a space X adjoins one point ∞ to X. Its open sets are the open sets of X, together with the complements in X\* of the closed compact subsets of X.

**Problem.** For every topological space X, the one-point extension X\* is a compact topological space. X need not be locally compact or Hausdorff.

**How the definition helps.** Because each removed set is closed, an infinity neighbourhood meets X in an open set, so the open sets form a topology (our own). A cover member containing ∞ leaves only a compact set, which finitely many other members cover (our own). In the indiscrete two-point space a singleton is compact but not closed, and removing it leaves a set that is not open (our own).

**nLab:** [one-point compactification](https://ncatlab.org/nlab/show/one-point+compactification). It says: “If X is Hausdorff, then it is sufficient to speak of compact subsets in def. …, since compact subspaces of Hausdorff spaces are closed.”

**Sources:**

- [P. Alexandroff, Über die Metrisation der im Kleinen kompakten topologischen Räume, Mathematische Annalen 92 (1924) 294–301](https://doi.org/10.1007/BF01448011)

### Countable subcovers make regular Lindelöf spaces normal and paracompact

**Remember:** Relaxing finite subcovers to countable subcovers makes every regular Lindelöf space normal and paracompact.

*Makes the theorem clean to state or prove.* Rank \#4392. MSC 54D20 (Noncompact covering properties (paracompact, Lindelöf, etc.)). arXiv math.GN. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A topological space is Lindelöf if every open cover of the space has a countable subcover.

**Problem.** Every regular Lindelöf space is normal and paracompact, and a metric space is Lindelöf if and only if it is separable.

**How the definition helps.** Using regularity to cover two disjoint closed sets by countably many open sets whose closures miss the opposite closed set lets one subtract earlier closures inductively to produce disjoint open neighborhoods (our own). The same countable shrinking turns any open cover into a locally finite refinement (our own). Relaxing finite to countable preserves normality while encompassing spaces like ℝⁿ (our own).

**Wikipedia:** [Lindelöf space](https://en.wikipedia.org/wiki/Lindel%C3%B6f_space). It says: “a Lindelöf space is a topological space in which every open cover has a countable subcover. ... Every regular Lindelöf space is normal. Every regular Lindelöf space is paracompact.”

**Sources:**

- Ernst Lindelöf, Sur quelques points de la théorie des ensembles, C. R. Acad. Sci. Paris 137 (1903), 697–700
- Ryszard Engelking, General Topology (1989)

### Locally finite covers make the shrinking lemma work in normal spaces

**Remember:** Each point meeting only finitely many cover sets lets transfinite shrinking keep open covers intact.

*Rules out counterexamples.* Rank \#4433. MSC 54D20 (Noncompact covering properties (paracompact, Lindelöf, etc.)), 54D15. arXiv math.GN. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An open cover {Uᵢ} of a space X is locally finite if each point has a neighbourhood that meets only finitely many Uᵢ.

**Problem.** The shrinking lemma: let X be a normal space and {Uᵢ} a locally finite open cover of X. Then there is an open cover {Vᵢ} with the closure of each Vᵢ inside Uᵢ.

**How the definition helps.** Local finiteness puts each point in only finitely many members. So shrinking the members one at a time in a well-order still gives a cover at limit stages (our own). Normality does each step: it gives an open set, with closure inside the member, around the points the other current members miss (our own). A Dowker space is normal but has a countable open cover with no shrinking, so that cover is not locally finite (our own).

**nLab:** [shrinking lemma](https://ncatlab.org/nlab/show/shrinking+lemma). It says: “assuming the axiom of choice, then there exists a counter-example of a countable cover on a normal spaces for which the shrinking lemma fails (a Dowker space due to Beslagic 85).”

**Sources:**

- [A. Bešlagić, A Dowker product, Transactions of the AMS 292 (1985) 519–530](https://doi.org/10.1090/S0002-9947-1985-0808735-X)

### In Hausdorff spaces, all definitions of local compactness agree

**Remember:** Giving each point one compact neighborhood in a Hausdorff space automatically yields a local base of compact ones.

*Rules out counterexamples.* Rank \#6101. MSC 54D45 (Local compactness, σ-compactness), 54D10. arXiv math.GN. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A compact neighborhood of x is a compact set containing an open neighborhood of x. A space is locally compact in the weak sense if every point has a compact neighborhood.

**Problem.** In a Hausdorff space, one compact neighbourhood at each point gives a base of closed compact neighbourhoods. Then locally compact Hausdorff spaces are Tychonoff and Baire: a countable union of nowhere dense sets has empty interior.

**How the definition helps.** Inside a compact Hausdorff neighbourhood, regularity gives smaller neighbourhoods whose closures lie in any given open set, and these closures are compact and closed (our own). The Tychonoff and Baire properties then follow from the standard theorems for locally compact Hausdorff spaces (our own). In Sierpiński space, the open singleton contains no closed neighbourhood of its point (our own).

**Wikipedia:** [Locally compact space](https://en.wikipedia.org/wiki/Locally_compact_space). It says: “Condition (1) is probably the most commonly used definition, since it is the least restrictive and the others are equivalent to it when X is Hausdorff.”

**Sources:** none listed.

### Nested compact exhaustions characterize σ-compact locally compact spaces

**Remember:** Nested compact sets K<sub>n</sub> ⊂ int(K<sub>n+1</sub>) covering X characterize σ-compact locally compact spaces and make C(X) metrizable.

*True by definition.* Rank \#6136. MSC 54D45 (Local compactness, σ-compactness), 54D20. arXiv math.GN. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A space is σ-compact if it is a countable union of compact subspaces; an exhaustion by compact sets is a chain K₁ ⊆ K₂ ⊆ … of compact subsets with K<sub>n</sub> ⊆ int(K<sub>n+1</sub>) and ⋃<sub>n</sub> K<sub>n</sub> = X.

**Problem.** A Hausdorff space admits an exhaustion by compact sets if and only if it is both locally compact and σ-compact—making every such space hemicompact, Lindelöf, paracompact, and giving C(X) a Fréchet metric.

**How the definition helps.** Putting each K<sub>n</sub> strictly inside int(K<sub>n+1</sub>) forces the interiors to form an open cover of X, so every compact subset K ⊆ X is trapped inside some single K<sub>n</sub> (hemicompactness) in one line (our own). That immediately turns local-compactness arguments into countable inductive steps over K<sub>n</sub> (our own).

**Wikipedia:** [Exhaustion by compact sets](https://en.wikipedia.org/wiki/Exhaustion_by_compact_sets), [Σ-compact space](https://en.wikipedia.org/wiki/%CE%A3-compact_space). It says: “an exhaustion by compact sets of a topological space X is a nested sequence of compact subsets Ki of X (i.e. K1⊆K2⊆K3⊆⋯), such that each Ki is contained in the interior of Ki+1, i.e. Ki⊂int(Ki+1), and X=⋃i=1∞Ki. σ-compact (weakly) locally compact, which is also equivalent to being exhaustible by compact sets.”

**Sources:**

- N. Bourbaki, General Topology, Ch. I §9 (1966)

### Subbases reduce continuity tests to a generating family

**Remember:** Because open sets are unions of finite intersections of subbase sets, continuity only checks subbase preimages.

*True by definition.* Rank \#6865. MSC 54D70 (Base properties of topological spaces), 54C05. arXiv math.GN. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A subbase for a topology is a family of open sets that generates it. Every open set is a union of finite intersections of subbase members.

**Problem.** A map is continuous if and only if the preimage of each subbasic open set is open.

**How the definition helps.** Preimages commute with unions and finite intersections, so if each subbasic preimage is open, every open preimage is open (our own). The converse holds because subbasic sets are open.

**nLab:** [topological base](https://ncatlab.org/nlab/show/topological+base). It says: “such that every open subset is a union of finitary intersections of subbasic ones.”

**Sources:** none listed.

### Half-open intervals build the Sorgenfrey line whose square breaks normality

**Remember:** Taking half-open \[a, b) as a base on ℝ builds a Lindelöf paracompact space whose square fails to be Lindelöf or normal.

*Rules out counterexamples.* Rank \#6899. MSC 54D80 (Special constructions of topological spaces (spaces of ultrafilters, etc.)), 54D20, 54D15. arXiv math.GN. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Sorgenfrey line ℝ<sub>l</sub> equips ℝ with the lower limit topology generated by the basis of all half-open intervals \[a, b) with a &lt; b.

**Problem.** The Sorgenfrey line is first-countable, separable, Lindelöf, and paracompact, yet the Sorgenfrey plane ℝ<sub>l</sub> × ℝ<sub>l</sub> contains an uncountable closed discrete anti-diagonal and is neither Lindelöf, paracompact, nor normal—pinning down exact limits on product theorems.

**How the definition helps.** Making \[a, b) clopen breaks left-right symmetry just enough that the anti-diagonal {(x, −x)} meets \[x, x+1) × \[−x, −x+1) in a single point, creating an uncountable closed discrete set inside a separable space (our own). By Jones's lemma (2<sup>\|D\|</sup> ≤ 2<sup>d(X)</sup>), that single closed discrete set immediately kills normality and Lindelöfness (our own).

**Wikipedia:** [Lower limit topology](https://en.wikipedia.org/wiki/Lower_limit_topology). It says: “It is the topology generated by the basis of all half-open intervals \[a,b), where a and b are real numbers. The resulting topological space is called the Sorgenfrey line after Robert Sorgenfrey or the arrow and is sometimes written ℝl, ℝLL or ℝbad. The product of ℝl with itself is also a useful counterexample, known as the Sorgenfrey plane.”

**Sources:**

- R. H. Sorgenfrey, On the topological product of paracompact spaces, Bull. AMS 53 (1947)

### Local path-connectedness makes connected components path-connected

**Remember:** Path-connected neighborhoods make path components open and closed, forcing them to match connected components.

*Rules out counterexamples.* Rank \#9663. MSC 54D05 (Connected and locally connected spaces (general aspects)). arXiv math.GN. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A space is locally path-connected if every neighbourhood of each point contains a path-connected open neighbourhood U of that point. Path-connected means that any two points of U are joined by a path in U.

**Problem.** In a locally path-connected space, the connected components are exactly the path components, the classes of points joined by paths.

**How the definition helps.** Each path component is open, because each of its points has a path-connected open neighbourhood inside it. So a connected set cannot meet two path components, and each path component, being path-connected, is connected. The closure of the graph of sin(1/x) for 0 &lt; x ≤ 1 is connected but not path-connected (our own example).

**nLab:** [locally path-connected space](https://ncatlab.org/nlab/show/locally+path-connected+space). It says: “The connected components of a locally path-connected space are the same as its path-connected components.”

**Paper or page:** [Connected and Locally Path-Connected Implies Path Connected](https://proofwiki.org/wiki/Connected_and_Locally_Path-Connected_Implies_Path_Connected). It says: “Then T is path-connected.”

**Sources:** none listed.

### Open components make local connectedness pass to quotients

**Remember:** Defining local connectedness by open components of open sets makes quotient spaces locally connected in two lines.

*True by definition.* Rank \#10407. MSC 54D05 (Connected and locally connected spaces (general aspects)), 54B15. arXiv math.GN. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Call a space locally connected if every connected component of every open subset is open.

**Problem.** Every quotient of a locally connected space is locally connected.

**How the definition helps.** The preimage of an open quotient set V has open components by local connectedness (our own). Each such component has connected image, contained in a single component of V (our own). Thus each component of V has open preimage and is open by the quotient test (our own).

**nLab:** [locally connected topological space](https://ncatlab.org/nlab/show/locally+connected+topological+space). It says: “every connected component of every open subspace of X is open;”

**Sources:** none listed.

### Disjoint closed neighborhoods and functional separation refine Hausdorffness

**Remember:** Disjoint closed neighborhoods (Urysohn) and real-function separation sit strictly between T₂ and T₃.

*Rules out counterexamples.* Rank \#11000. MSC 54D10 (Lower separation axioms (T<sub>0</sub>--T<sub>3</sub>, etc.)), 54D15. arXiv math.GN. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A space is Urysohn (T<sub>2½</sub>) if any two distinct points have disjoint closed neighborhoods, and completely Hausdorff (functionally Hausdorff) if any two distinct points are separated by a continuous real-valued function.

**Problem.** Both axioms sit strictly between Hausdorff and regular/Tychonoff: completely Hausdorff spaces separate points by C(X) even when C(X) fails to generate the topology, while Urysohn separation rules out pathological Hausdorff spaces whose continuous real functions are all constant.

**How the definition helps.** Strengthening disjoint open neighborhoods to disjoint closed neighborhoods (or disjoint zero sets) tests exactly how much separation of points survives without requiring points to separate from arbitrary closed sets (our own). That isolates where T₂ breaks down from where complete regularity actually begins (our own).

**Wikipedia:** [Urysohn and completely Hausdorff spaces](https://en.wikipedia.org/wiki/Urysohn_and_completely_Hausdorff_spaces). It says: “an Urysohn space, or T2½ space, is a topological space in which any two distinct points can be separated by closed neighborhoods. A completely Hausdorff space, or functionally Hausdorff space, is a topological space in which any two distinct points can be separated by a continuous function.”

**Sources:**

- L. A. Steen and J. A. Seebach, Counterexamples in Topology (1978)

### Sequential spaces are the exact class where sequences determine closed sets

**Remember:** Calling a set closed when it holds all its sequence limits captures the exact class where sequences suffice.

*True by definition.* Rank \#11764. MSC 54D55 (Sequential spaces), 54A20. arXiv math.GN. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A set is sequentially closed if it contains every limit of every convergent sequence in it. A space is sequential if every sequentially closed set is closed.

**Problem.** In a sequential space, a function to any space is continuous exactly when it preserves limits of sequences. First-countable spaces, such as metric spaces, are sequential, and the sequential spaces are exactly the quotients of metric spaces.

**How the definition helps.** If f preserves sequence limits, preimages of closed sets are sequentially closed, so they are closed when the domain is sequential (our own). In a first-countable space, a decreasing countable neighbourhood base gives a sequence converging to each closure point (our own). Franklin's theorem identifies the sequential spaces with the quotients of metric spaces (our own).

**Wikipedia:** [Sequential space](https://en.wikipedia.org/wiki/Sequential_space). It says: “Franklin wanted to determine "the classes of topological spaces that can be specified completely by the knowledge of their convergent sequences”

**Sources:**

- [Franklin, S. P. (1965). Spaces in which sequences suffice. Fundamenta Mathematicae 57(1), 107–115.](https://doi.org/10.4064/fm-57-1-107-115)

### Pseudocompactness turns the extreme value theorem into a definition

**Remember:** A space is pseudocompact when every continuous real function is bounded, testing compactness by real-valued probes.

*True by definition.* Rank \#12445. MSC 54D30 (Compactness), 54C30. arXiv math.GN. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A space is pseudocompact if every continuous real function on it is bounded.

**Problem.** Every continuous real function on a nonempty pseudocompact space is bounded and attains its maximum and minimum. For metric spaces, pseudocompactness is equivalent to compactness.

**How the definition helps.** Boundedness gives a finite supremum s, and failure to attain it would make 1/(s − f) continuous and unbounded (our own). Apply the same argument to −f for the minimum (our own). The metric pseudocompactness theorem gives the separate equivalence with compactness (our own).

**Wikipedia:** [Pseudocompact space](https://en.wikipedia.org/wiki/Pseudocompact_space). It says: “a topological space is said to be pseudocompact if its image under any continuous function to R is bounded.”

**Sources:**

- [Hewitt, E. (1948). Rings of real-valued continuous functions. I. Transactions of the American Mathematical Society 64, 45–99.](https://doi.org/10.1090/S0002-9947-1948-0026239-9)

### Defining Baire spaces by dense Gδ intersections unifies category theorems

**Remember:** A space is Baire when countable intersections of dense opens stay dense, unifying complete and locally compact cases.

*Makes the theorem clean to state or prove.* Rank \#444. MSC 54E52 (Baire category, Baire spaces). arXiv math.GN. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A topological space is Baire if every countable intersection of dense open subsets is dense.

**Problem.** Complete metric spaces and locally compact Hausdorff spaces are Baire, a property that the open mapping theorem and the uniform boundedness principle use. Every nonempty complete metric space without isolated points is uncountable.

**How the definition helps.** The Baire category theorem proves the dense-intersection property for both classes, and applications then use only that property (our own). Without isolated points the complements of single points are dense and open, so a countable space would make their intersection empty (our own).

**Wikipedia:** [Baire space](https://en.wikipedia.org/wiki/Baire_space), [Baire category theorem](https://en.wikipedia.org/wiki/Baire_category_theorem). It says: “According to the Baire category theorem, compact Hausdorff spaces and complete metric spaces are examples of Baire spaces.”

**Sources:**

- [Baire, R. (1899). Sur les fonctions de variables réelles. Annali di Matematica Pura ed Applicata 3, 1–123.](https://doi.org/10.1007/BF02419243)

### Small-diameter finite covers make total boundedness pass to subsets

**Remember:** Covering by finitely many ε-diameter sets avoids center issues and passes total boundedness to every subset.

*True by definition.* Rank \#1360. MSC 54E35 (Metric spaces, metrizability). arXiv math.GN. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A metric space is totally bounded if, for every ε &gt; 0, finitely many sets of diameter less than ε cover it. The diameter of a set is the supremum of the distances within it.

**Problem.** Every subset of a totally bounded metric space is totally bounded for the restricted metric.

**How the definition helps.** Intersect each covering set with the subset; the pieces still cover the subset, and their diameters do not grow (our own). Sets instead of balls avoid the need for centers inside the subset (our own).

**nLab:** [totally bounded space](https://ncatlab.org/nlab/show/totally+bounded+space). It says: “there is a finite open cover 𝒞 of X such that every set in 𝒞 has diameter less than ε.”

**Paper or page:** [Subset of Totally Bounded Metric Space is Totally Bounded](https://proofwiki.org/wiki/Subset_of_Totally_Bounded_Metric_Space_is_Totally_Bounded). It says: “Then A is totally bounded.”

**Sources:** none listed.

### Intrinsic length metrics equate distance with infimal path length for Hopf–Rinow

**Remember:** Setting distance equal to the infimum of curve lengths lets complete locally compact spaces realize geodesics.

*Makes the theorem clean to state or prove.* Rank \#1799. MSC 54E35 (Metric spaces, metrizability), 54E45, 30L10. arXiv math.MG, math.GN. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The intrinsic metric of a path-connected metric space sets the distance between two points to the infimum of lengths of all rectifiable paths joining them. A space whose metric equals its intrinsic metric is a length metric space, and is geodesic if the infimum is always attained.

**Problem.** By the Hopf–Rinow–Cohn-Vossen theorem, every complete locally compact length metric space is proper (every closed bounded set is compact) and geodesic (any two points are joined by a shortest path).

**How the definition helps.** Defining distance variationally as the infimal curve length guarantees approximate midpoints everywhere, so balls grow continuously with radius (our own). Local compactness and completeness then supply Arzelà–Ascoli limits of minimizing sequences, turning infima into genuine geodesics (our own).

**Wikipedia:** [Intrinsic metric](https://en.wikipedia.org/wiki/Intrinsic_metric). It says: “The distance between two points of a metric space relative to the intrinsic metric is defined as the infimum of the lengths of all paths from the first point to the second. A metric space is a length metric space if the intrinsic metric agrees with the original metric of the space.”

**Sources:**

- Dmitri Burago, Yuri Burago, and Sergei Ivanov, A Course in Metric Geometry (2001)
- Martin R. Bridson and André Haefliger, Metric Spaces of Non-Positive Curvature (1999)

### Universal extension identifies any two metric completions

**Remember:** Characterizing a completion as a complete metric space containing X densely makes any two completions isometric.

*True by definition.* Rank \#2349. MSC 54E50 (Complete metric spaces), 54E40. arXiv math.GN. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A metric completion of a metric space X is a complete metric space that contains X as a dense subset with the same distances.

**Problem.** Any two metric completions are related by a unique distance-preserving bijection that fixes the original points.

**How the definition helps.** Each distance-preserving map from X into a complete space extends to exactly one distance-preserving map on a metric completion. The extension uses limits of original points, whose distances converge (our own). Extend the inclusion of X into each completion over the other (our own). Both composites extend the identity of X, so by uniqueness they are identities (our own).

**Wikipedia:** [Complete metric space](https://en.wikipedia.org/wiki/Complete_metric_space). It says: “The space M′ is determined up to isometry by this property”

**Sources:** none listed.

### Shrinking diameters force a unique common point in nested closed sets

**Remember:** Defining set diameter as sup d(x, y) makes vanishing-diameter nested closed intersections test completeness.

*Makes the theorem clean to state or prove.* Rank \#2381. MSC 54E50 (Complete metric spaces). arXiv math.GN. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The diameter of a nonempty set in a metric space is the supremum of the distances between its points.

**Problem.** A metric space is complete exactly when every nested sequence of nonempty closed sets with diameters tending to zero has exactly one common point.

**How the definition helps.** When nested sets have diameters tending to zero, any choice of one point from each set is a Cauchy sequence (our own). Completeness gives this sequence a limit, closedness keeps it in every set, and two common points would be at distance zero (our own). Conversely, the closures of the tails of a Cauchy sequence are nested with shrinking diameters, and their common point is its limit (our own).

**Wikipedia:** [Cantor's intersection theorem](https://en.wikipedia.org/wiki/Cantor%27s_intersection_theorem). It says: “the intersection of any nested family of non-empty closed subsets whose diameters tend to zero is non-empty”

**Paper or page:** [Cantor's Intersection Theorem](https://proofwiki.org/wiki/Cantor's_Intersection_Theorem). It says: “there exists a unique x ∈ A such that”

**Sources:** none listed.

### A uniform Lebesgue number turns sequential compactness into compactness

**Remember:** A Lebesgue number fits every δ-ball inside one cover set, turning finite δ-nets into finite open subcovers.

*Makes the theorem clean to state or prove.* Rank \#3064. MSC 54E45 (Compact (locally compact) metric spaces), 54E35. arXiv math.GN. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A Lebesgue number for an open cover of a metric space is a radius δ &gt; 0 with one property. Every ball of radius δ lies inside a single member of the cover.

**Problem.** Every sequentially compact metric space is compact. That is, if every sequence has a subsequence converging in the space, every open cover has a finite subcover.

**How the definition helps.** Cover the space by finitely many balls of radius δ, and replace each ball by a cover member that contains it. This gives a finite subcover, and the Lebesgue number lemma gives δ from sequential compactness. Finitely many δ-balls suffice, since otherwise some sequence has all terms at least δ apart (our own).

**nLab:** [sequentially compact metric spaces are equivalently compact metric spaces](https://ncatlab.org/nlab/show/sequentially+compact+metric+spaces+are+equivalently+compact+metric+spaces). It says: “there exists a positive real number δ &gt; 0 such that for each x ∈ X there is iₓ ∈ I such that Bₓ°(δ) ⊂ Uᵢₓ.”

**Sources:** none listed.

### Residual sets let countably many generic properties hold at once

**Remember:** Calling sets containing dense G\_δ intersections residual lets countably many generic properties intersect.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#5364. MSC 54E52 (Baire category, Baire spaces), 37C20. arXiv math.GN, math.DS. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** Let Cʳ(M, N) be the space of r times continuously differentiable maps between manifolds M and N. A property of such maps is generic if it holds on a residual set. A residual set is a set that contains a countable intersection of dense open sets.

**Problem.** In Cʳ(M, N) with the Whitney Cʳ topology, a countable intersection of generic properties is generic. Every generic property holds on a dense set of maps.

**How the definition helps.** Countably many countable lists of dense open sets combine into one countable list, so a countable intersection of residual sets is residual (our own). The space Cʳ(M, N) is a Baire space, so residual sets are dense.

**Wikipedia:** [Generic property](https://en.wikipedia.org/wiki/Generic_property). It says: “The space Cʳ(M, N), of Cʳ mappings between M and N, is a Baire space, hence any residual set is dense. This property of the function space is what makes generic properties typical.”

**Sources:** none listed.

### Weighted capped distances make countable products of complete spaces complete

**Remember:** Summing 2⁻ⁿ d<sub>n</sub>/(1 + d<sub>n</sub>) puts a complete product metric on countable products of complete metric spaces.

*Makes the theorem clean to state or prove.* Rank \#6942. MSC 54E50 (Complete metric spaces), 54E35. arXiv math.GN. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The weighted product metric on a countable product of metric spaces adds the capped coordinate distances dₙ/(1 + dₙ) with weights 1/2ⁿ. Here dₙ is the distance in the nth coordinate, and each capped distance is below one.

**Problem.** A countable product of complete metric spaces is complete for this weighted product metric.

**How the definition helps.** A Cauchy sequence is Cauchy in each coordinate, since d/(1 + d) tends to zero exactly when d does, so each coordinate converges (our own). The coordinates beyond N contribute at most 1/2ᴺ in total, so control the first N coordinates directly and bound the rest (our own). The triangle inequality holds because t ↦ t/(1 + t) is increasing and subadditive (our own).

**Wikipedia:** [Metric space](https://en.wikipedia.org/wiki/Metric_space). It says: “a metric on the topological product of countably many metric spaces can be obtained using the metric”

**Sources:** none listed.

### Subtracting a base point embeds any metric space in bounded functions

**Remember:** Shifting d(x, ·) by −d(p, ·) bounds every distance function and embeds any metric space isometrically into C<sub>b</sub>(X).

*True by definition.* Rank \#8247. MSC 54E35 (Metric spaces, metrizability), 54C25. arXiv math.MG, math.GN. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Kuratowski embedding of a metric space with a chosen point p sends each point x to the function t ↦ d(x,t) − d(p,t). The supremum distance between two bounded functions is the supremum of their absolute difference.

**Problem.** The Kuratowski embedding preserves distances. So every nonempty metric space embeds isometrically into the space of bounded continuous real functions on it, with the supremum distance.

**How the definition helps.** The functions of x and y differ at t by d(x,t) − d(y,t) (our own). The triangle inequality bounds this by d(x,y), and t = y attains the bound, so the functions are d(x,y) apart. The triangle inequality also bounds d(x,t) − d(p,t) by d(x,p), so each function is bounded even when the space is unbounded (our own).

**Paper or page:** [Lectures on Hausdorff and Gromov-Hausdorff Distance Geometry](https://arxiv.org/abs/2012.00756v1). It says: “The mapping ν: X → C<sub>b</sub>(X) defined by the formula ν: x ↦ dₓ − dₚ is an isometric embedding.”

**Sources:**

- [Alexey A. Tuzhilin, Lectures on Hausdorff and Gromov-Hausdorff Distance Geometry, arXiv:2012.00756v1 (2020)](https://arxiv.org/abs/2012.00756v1)

### Minimum displacement gives strictly shrinking maps on compact spaces a fixed point

**Remember:** Strict shrinking d(f(x), f(y)) &lt; d(x, y) minimizes displacement d(x, f(x)) to force a compact fixed point.

*True by definition.* Rank \#8818. MSC 54E40 (Special maps on metric spaces), 54E45, 47H10. arXiv math.GN. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A map f of a metric space to itself is strictly shrinking if d(f(x), f(y)) &lt; d(x,y) for all distinct x and y. Its displacement at x is d(x, f(x)), the distance that x moves.

**Problem.** Every strictly shrinking self-map of a nonempty compact metric space has a unique fixed point, where its displacement is zero.

**How the definition helps.** The displacement is smaller at f(x) than at x unless x is fixed (our own). Displacement is continuous because f never increases distances, so on a compact space it has a minimum point, which must be fixed (our own). Two fixed points would keep their distance, which strict shrinking forbids (our own).

**Wikipedia:** [Metric space](https://en.wikipedia.org/wiki/Metric_space). It says: “a map f: M → M admits a unique fixed point if d(f(x), f(y)) &lt; d(x, y)”

**Sources:**

- [Michael Edelstein, On Fixed and Periodic Points Under Contractive Mappings (1962)](https://doi.org/10.1112/jlms/s1-37.1.74)

### Semimetrics drop the triangle inequality to test finite Euclidean embeddings

**Remember:** Dropping the triangle inequality defines semimetrics whose ℝ<sup>k</sup> embeddings reduce to testing every k + 3 points.

*Makes the theorem clean to state or prove.* Rank \#10431. MSC 54E25 (Semimetric spaces), 54E35. arXiv math.GN, math.MG. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A semimetric on a set X is a nonnegative symmetric function d: X × X → ℝ vanishing exactly on the diagonal, without requiring the triangle inequality.

**Problem.** By Menger's congruence theorem, a semimetric space embeds isometrically into Euclidean space ℝ<sup>k</sup> if and only if every subset of at most k + 3 points embeds isometrically into ℝ<sup>k</sup>.

**How the definition helps.** Dropping the triangle inequality lets arbitrary measured pairwise distances enter the theory directly before checking Euclidean realizability (our own). Cayley–Menger determinant signs then reduce global isometric embeddability to a bounded finite local test of size k + 3 (our own).

**Wikipedia:** [Euclidean distance matrix](https://en.wikipedia.org/wiki/Euclidean_distance_matrix), [Distance geometry](https://en.wikipedia.org/wiki/Distance_geometry). It says: “a semimetric on finitely many points is embedabble isometrically in ℝk if and only if every k+3 points are.”

**Sources:**

- Karl Menger, Untersuchungen über allgemeine Metrik, Math. Ann. 100 (1928), 75–163
- Leonard M. Blumenthal, Theory and Applications of Distance Geometry (1953)

### Open-cover overlap order makes dimension a topological invariant

**Remember:** Defining dimension via refinements with at most n + 1 sets per point makes dim(ℝⁿ) = n purely topological.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#1377. MSC 54F45 (Dimension theory in general topology), 55M10, 57N35. arXiv math.GN, math.AT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An open refinement of a cover is a cover by open sets, each inside some original member. For nonempty X, the covering dimension is the least n letting every open cover refine to one with each point in at most n+1 sets. It is infinite if no such n exists.

**Problem.** The covering dimension of ℝⁿ is n, and homeomorphic spaces have the same covering dimension. So ℝᵐ and ℝⁿ are not homeomorphic when m ≠ n.

**How the definition helps.** Homeomorphisms carry open covers, refinements and overlap counts to the same, so covering dimension is a topological invariant (our own). Lebesgue's covering theorem gives ℝⁿ dimension n, so ℝᵐ and ℝⁿ are not homeomorphic when m ≠ n (our own).

**Wikipedia:** [Lebesgue covering dimension](https://en.wikipedia.org/wiki/Lebesgue_covering_dimension), [Hausdorff dimension](https://en.wikipedia.org/wiki/Hausdorff_dimension), [Invariance of domain](https://en.wikipedia.org/wiki/Invariance_of_domain), [Topological manifold](https://en.wikipedia.org/wiki/Topological_manifold). It says: “It is impossible to map two dimensions onto one in a way that is continuous and continuously invertible. The topological dimension, also called Lebesgue covering dimension, explains why.”

**Sources:**

- [L. E. J. Brouwer, Beweis der Invarianz des n-dimensionalen Gebiets, Mathematische Annalen 71 (1912) 305–313](https://doi.org/10.1007/bf01456846)

### Five topological conditions uniquely characterize the Cantor set

**Remember:** Nonempty, compact, metrizable, totally disconnected, no isolated points characterize the Cantor set uniquely.

*Makes the theorem clean to state or prove.* Rank \#3724. MSC 54F65 (Topological characterizations of particular spaces), 54D05, 54F45. arXiv math.GN. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Brouwer's five conditions on a space are: nonempty, compact, metrizable, perfect (no point is isolated) and totally disconnected (no connected subset has two points).

**Problem.** Brouwer's theorem says that any two nonempty, perfect, compact, totally disconnected metrizable spaces are homeomorphic. So the Cantor set is the only such space up to homeomorphism.

**How the definition helps.** A compact, totally disconnected metric space splits into finitely many open-and-closed pieces of diameter below any ε (our own). Because no point is isolated, each nonempty piece splits again into any number of nonempty pieces (our own). So two such spaces can be split in step into matching pieces of diameters tending to zero, and matching nested pieces define a homeomorphism (our own). The middle-thirds Cantor set satisfies the five conditions.

**Wikipedia:** [Cantor space](https://en.wikipedia.org/wiki/Cantor_space). It says: “A topological space is a Cantor space if and only if it is non-empty, perfect, compact, totally disconnected, and metrizable.”

**Sources:**

- [Brouwer, L. E. J. (1910). On the structure of perfect sets of points. Proceedings of the Koninklijke Akademie van Wetenschappen 12, 785–794.](https://dwc.knaw.nl/DL/publications/PU00013496.pdf)

### Countable interval products form the Hilbert cube housing every separable metric

**Remember:** Taking the product \[0, 1\]<sup>ℕ</sup> builds a compact metrizable universal space containing every separable metric space.

*Makes the theorem clean to state or prove.* Rank \#4473. MSC 54F65 (Topological characterizations of particular spaces), 54C25. arXiv math.GN. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Hilbert cube Q is the countable product of unit intervals \[0, 1\]<sup>ℕ</sup> with the product topology, equivalently the product ∏<sub>n=1</sub><sup>∞</sup> \[0, 1/n\] inside ℓ<sup>2</sup>.

**Problem.** By Urysohn's metrization and embedding theorem, a topological space is separable and metrizable if and only if it embeds into the Hilbert cube, and by Toruńczyk's theorem Q is characterized up to homeomorphism as a compact metric AR with the disjoint-cells property.

**How the definition helps.** A countable base of a regular space yields countably many Urysohn functions into \[0, 1\] separating points from closed sets, whose diagonal map lands directly in \[0, 1\]<sup>ℕ</sup> (our own). Compactness and metrizability of Q then give every separable metric space a compact metrizable compactification at once (our own).

**Wikipedia:** [Hilbert cube](https://en.wikipedia.org/wiki/Hilbert_cube). It says: “The Hilbert cube is best defined as the topological product of the intervals \[0,1/n\] for n=1,2,3,4,…. ... The Hilbert cube is homeomorphic to the product of countably infinitely many copies of the unit interval \[0,1\].”

**Sources:**

- James R. Munkres, Topology (2000)
- Henryk Toruńczyk, On CE-images of the Hilbert cube and characterization of Q-manifolds, Fund. Math. 106 (1980), 31–40

### Peano continua are exactly the continuous images of an interval

**Remember:** Adding local connectedness to compact connected metric spaces characterizes every continuous image of \[0, 1\].

*Makes the theorem clean to state or prove.* Rank \#9694. MSC 54F15 (Continua and generalizations), 54D05. arXiv math.GN. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Peano continuum is a nonempty compact connected metric space that is locally connected: every point has arbitrarily small connected neighbourhoods.

**Problem.** The Hahn–Mazurkiewicz theorem: a Hausdorff space is a continuous image of \[0, 1\] exactly when it is a Peano continuum.

**How the definition helps.** The Hahn–Mazurkiewicz theorem builds a continuous surjection from \[0, 1\] onto every Peano continuum (our own). Conversely, a Hausdorff continuous image of \[0, 1\] is compact, connected, locally connected and second countable (our own). Compact Hausdorff spaces are metrizable exactly when they are second countable (our own).

**Wikipedia:** [Space-filling curve](https://en.wikipedia.org/wiki/Space-filling_curve), [Continuum (topology)](https://en.wikipedia.org/wiki/Continuum_%28topology%29). It says: “A non-empty Hausdorff topological space is a continuous image of the unit interval if and only if it is a compact, connected, locally connected, second-countable space.”

**Sources:**

- [Mazurkiewicz, S. (1920). Sur les lignes de Jordan. Fundamenta Mathematicae 1, 166–209.](https://doi.org/10.4064/fm-1-1-166-209)

### Upper sets make Alexandrov continuity equivalent to order monotonicity

**Remember:** Taking upper sets of a preorder as open sets turns continuous maps into exactly the order-preserving maps.

*True by definition.* Rank \#11019. MSC 54F05 (Linearly ordered topological spaces, generalized ordered spaces, and partially ordered spaces), 06A06. arXiv math.GN. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** An upper set in a preorder contains y whenever it contains x and x ≤ y. The Alexandrov topology on the preorder has exactly the upper sets as its open sets.

**Problem.** A map between preorders is continuous for their Alexandrov topologies exactly when it preserves order.

**How the definition helps.** An order-preserving map pulls upper sets back to upper sets, so it is continuous (our own). Conversely, the points above f(x) form an open set containing f(x) (our own). Continuity makes its preimage upper, so x ≤ y implies f(x) ≤ f(y) (our own).

**nLab:** [specialization topology](https://ncatlab.org/nlab/show/specialization+topology). It says: “A function between preorders is order-preserving if and only if it is a continuous map with respect to the specialisation topology.”

**Wikipedia:** [Alexandrov topology](https://en.wikipedia.org/wiki/Alexandrov_topology). It says: “A map f : X → Y between two spaces with Alexandrov topologies is continuous if and only if it is order preserving as a function between the underlying preordered sets.”

**Sources:** none listed.

### Linear continua are exactly the connected ordered spaces

**Remember:** Requiring order density and least upper bounds characterizes connected linearly ordered spaces just like ℝ.

*Makes the theorem clean to state or prove.* Rank \#11392. MSC 54F05 (Linearly ordered topological spaces, generalized ordered spaces, and partially ordered spaces), 54D05. arXiv math.GN. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A linear continuum is a totally ordered set with more than one element and with no jumps and no gaps. Between any two elements lies a third, and every nonempty subset bounded above has a least upper bound.

**Problem.** A totally ordered set with more than one element is connected in its order topology exactly when it is a linear continuum. Continuous real-valued maps from a linear continuum have the intermediate value property.

**How the definition helps.** A jump (two adjacent elements) or a gap (a bounded set without a supremum) splits the order into two open pieces (our own). So a connected order is a linear continuum (our own). Conversely, the proof that intervals are connected uses only density and least upper bounds, and connected images in ℝ are intervals (our own).

**Wikipedia:** [Linear continuum](https://en.wikipedia.org/wiki/Linear_continuum). It says: “we will prove that an ordered set in the order topology is connected if and only if it is a linear continuum.”

**Sources:** none listed.

### Compactness in continua keeps nested intersections connected

**Remember:** Requiring a continuum to be compact and connected keeps nested decreasing intersections of continua connected.

*Rules out counterexamples.* Rank \#11781. MSC 54F15 (Continua and generalizations), 54D05. arXiv math.GN. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A continuum is a nonempty compact connected metric space.

**Problem.** The intersection of a decreasing sequence of continua is again a continuum: nonempty, compact and connected.

**How the definition helps.** Compactness keeps the intersection nonempty and extends any separation of it to a separation of some member (our own). Without compactness, the nested closed half-lines \[n, ∞) have empty intersection (our own).

**Wikipedia:** [Continuum (topology)](https://en.wikipedia.org/wiki/Continuum_%28topology%29). It says: “If {Xₙ} is a nested family of continua, i.e. Xₙ ⊇ Xₙ₊₁, then their intersection is a continuum.”

**Sources:** none listed.

### The Sorgenfrey line shows products of paracompact Lindelöf spaces can fail normality

**Remember:** Generating ℝ by half-open \[a, b) stays Lindelöf and paracompact, while its square ℝ\_ℓ × ℝ\_ℓ fails both and normality.

*Rules out counterexamples.* Rank \#3104. MSC 54G20 (Counterexamples in general topology), 54D20. arXiv math.GN. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Sorgenfrey line ℝ\_ℓ is ℝ equipped with the lower limit topology generated by the basis of half-open intervals \[a, b) with a &lt; b. The Sorgenfrey plane is the product ℝ\_ℓ × ℝ\_ℓ.

**Problem.** The Sorgenfrey line is separable, first-countable, Lindelöf, paracompact, and normal, whereas the Sorgenfrey plane ℝ\_ℓ × ℝ\_ℓ is neither Lindelöf, paracompact, nor normal.

**How the definition helps.** In ℝ\_ℓ × ℝ\_ℓ, the anti-diagonal L = {(x, −x) : x ∈ ℝ} is an uncountable closed discrete subspace because \[x, x+1) × \[−x, −x+1) meets L only at (x, −x) (our own). Separability of ℝ\_ℓ × ℝ\_ℓ combined with Jones's lemma immediately rules out normality (our own).

**Wikipedia:** [Lower limit topology](https://en.wikipedia.org/wiki/Lower_limit_topology). It says: “It is the topology generated by the basis of all half-open intervals \[a,b), where a and b are real numbers. The resulting topological space is called the Sorgenfrey line after Robert Sorgenfrey ... The product of ℝl with itself is also a useful counterexample, known as the Sorgenfrey plane.”

**Sources:**

- Robert H. Sorgenfrey, On the topological product of paracompact spaces, Bull. Amer. Math. Soc. 53 (1947), 631–632
- Lynn Arthur Steen and J. Arthur Seebach, Jr., Counterexamples in Topology (1978)

### The topologist's sine curve separates connectedness from path-connectedness

**Remember:** Closing the graph of sin(1/x) on (0, 1\] preserves connectedness while blocking any path to the origin.

*Rules out counterexamples.* Rank \#4508. MSC 54G15 (Pathological topological spaces), 54D05. arXiv math.GN. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The topologist's sine curve is the subspace T = {(x, sin(1/x)) : x ∈ (0, 1\]} ∪ {(0, 0)} (or its closure adding {0} × \[−1, 1\]) of ℝ<sup>2</sup> with the Euclidean subspace topology.

**Problem.** The topologist's sine curve is connected (and its closure is a planar continuum) yet neither path-connected nor locally connected, proving that connectedness strictly weakens path-connectedness.

**How the definition helps.** Because the graph of sin(1/x) is connected and its closure adds the vertical limit points, connectedness passes immediately to T (our own). Yet infinite oscillation near x = 0 violates the intermediate value theorem for any putative continuous path reaching (0, 0) (our own).

**Wikipedia:** [Topologist's sine curve](https://en.wikipedia.org/wiki/Topologist%27s_sine_curve). It says: “It can be defined as the graph of the function sin 1x on the half-open interval (0,1\], together with the origin, under the topology induced from the Euclidean plane: T={(x,sin 1x):x∈(0,1\]}∪{(0,0)}.”

**Sources:**

- Lynn Arthur Steen and J. Arthur Seebach, Jr., Counterexamples in Topology (1978)
- James R. Munkres, Topology (2000)

### The long line is locally Euclidean yet non-paracompact and non-metrizable

**Remember:** Gluing ω<sub>1</sub> copies of \[0, 1) lexicographically yields a locally Euclidean space that fails paracompactness and metrizability.

*Rules out counterexamples.* Rank \#5398. MSC 54G15 (Pathological topological spaces), 54F05. arXiv math.GN, math.GT. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The closed long ray is the lexicographic order topology on ω<sub>1</sub> × \[0, 1) (where ω<sub>1</sub> is the first uncountable ordinal), and the long line glues two copies at the origin.

**Problem.** The long line is Hausdorff, path-connected, locally homeomorphic to ℝ, and sequentially compact on rays, yet it is neither Lindelöf, separable, paracompact, nor metrizable, justifying second-countability in the definition of manifolds.

**How the definition helps.** Any point lies below some countable ordinal α &lt; ω<sub>1</sub>, where the initial segment is order-isomorphic to ℝ, making the space locally Euclidean automatically (our own). Globally, ω<sub>1</sub> has uncountable cofinality, so no countable subcover or metric can exhaust the line (our own).

**Wikipedia:** [Long line (topology)](https://en.wikipedia.org/wiki/Long_line_%28topology%29). It says: “It behaves locally just like the real line, but has different large-scale properties (e.g., it is neither Lindelöf nor separable). Therefore, it serves as an important counterexample in topology. Intuitively, the usual real-number line consists of a countable number of line segments \[0,1) laid end-to-end, whereas the long line is constructed from an uncountable number of such segments.”

**Sources:**

- Lynn Arthur Steen and J. Arthur Seebach, Jr., Counterexamples in Topology (1978)
- John M. Lee, Introduction to Topological Manifolds (2011)

### The Hawaiian earring blocks universal covers despite compact local path-connectedness

**Remember:** Packing circles of radius 1/n tangent at the origin kills semilocal simple connectedness and blocks any universal cover.

*Rules out counterexamples.* Rank \#6171. MSC 54G15 (Pathological topological spaces), 54F50. arXiv math.GN, math.AT. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Hawaiian earring is the compact subspace of ℝ<sup>2</sup> consisting of the union of circles of center (1/n, 0) and radius 1/n for n = 1, 2, 3, … tangent at the origin.

**Problem.** The Hawaiian earring is compact, metrizable, path-connected, and locally path-connected, yet it is not semilocally simply connected at the origin and therefore admits no simply connected universal covering space.

**How the definition helps.** Shrinking radii to zero makes every ε-neighborhood of the origin swallow infinitely many whole circles whose loops are non-contractible in the whole space (our own). That explicitly demonstrates why covering-space classification requires semilocal simple connectedness (our own).

**Wikipedia:** [Hawaiian earring](https://en.wikipedia.org/wiki/Hawaiian_earring). It says: “The Hawaiian earring is a one-dimensional, compact, locally path-connected metrizable space. Although ℍ is locally homeomorphic to ℝ at all non-origin points, ℍ is not semi-locally simply connected at (0,0). Therefore, ℍ does not have a simply connected covering space”

**Sources:**

- Allen Hatcher, Algebraic Topology (2002)
- James R. Munkres, Topology (2000)

### The deleted Tychonoff plank proves normality is not hereditary

**Remember:** Deleting the corner (ω<sub>1</sub>, ω) from \[0, ω<sub>1</sub>\] × \[0, ω\] leaves a Tychonoff subspace whose two edges cannot be separated.

*Rules out counterexamples.* Rank \#7755. MSC 54G20 (Counterexamples in general topology), 54D15. arXiv math.GN. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Tychonoff plank is the product \[0, ω<sub>1</sub>\] × \[0, ω\] of ordinal spaces, and the deleted Tychonoff plank removes the single corner point ∞ = (ω<sub>1</sub>, ω).

**Problem.** Although the Tychonoff plank is compact Hausdorff (hence normal), the deleted Tychonoff plank is a Tychonoff open subspace that is not normal, proving normality is not hereditary.

**How the definition helps.** Removing (ω<sub>1</sub>, ω) disconnects the right edge {ω<sub>1</sub>} × \[0, ω) from the top edge \[0, ω<sub>1</sub>) × {ω} as disjoint closed sets (our own). By pressing-down / cofinality of ω<sub>1</sub>, any open neighborhood of the right edge forces cofinally many columns into every horizontal strip, colliding with any neighborhood of the top edge (our own).

**Wikipedia:** [Tychonoff plank](https://en.wikipedia.org/wiki/Tychonoff_plank). It says: “It is defined as the topological product of the two ordinal spaces \[0,ω1\] and \[0,ω\], where ω is the first infinite ordinal and ω1 the first uncountable ordinal. The deleted Tychonoff plank is obtained by deleting the point ∞=(ω1,ω).”

**Sources:**

- Lynn Arthur Steen and J. Arthur Seebach, Jr., Counterexamples in Topology (1978)
- James R. Munkres, Topology (2000)

### Non-Hausdorff manifolds like the line with two origins show why manifolds demand T<sub>2</sub>

**Remember:** Gluing two copies of ℝ away from 0 stays locally Euclidean and T<sub>1</sub> while breaking uniqueness of limits.

*Rules out counterexamples.* Rank \#8851. MSC 54G20 (Counterexamples in general topology), 54D10. arXiv math.GN, math.GT. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A non-Hausdorff manifold is a topological space that is locally homeomorphic to Euclidean space ℝ<sup>n</sup> without being Hausdorff; the canonical example is the line with two origins, obtained by gluing two copies of ℝ along ℝ ∖ {0}.

**Problem.** The line with two origins is locally Euclidean, second-countable, and T<sub>1</sub>, yet sequences 1/n converge to both origins simultaneously, showing why Hausdorff separation must be explicitly required in manifold definitions.

**How the definition helps.** Covering each origin by its own copy of ℝ preserves local Euclidean charts trivially while forcing every pair of neighborhoods of the two origins to overlap on punctured intervals around 0 (our own). This cleanly isolates Hausdorffness from local Euclideanity and second-countability (our own).

**Wikipedia:** [Non-Hausdorff manifold](https://en.wikipedia.org/wiki/Non-Hausdorff_manifold). It says: “In geometry and topology, it is a usual axiom of a manifold to be a Hausdorff space. In general topology, this axiom is relaxed, and one studies non-Hausdorff manifolds: spaces locally homeomorphic to Euclidean space, but not necessarily Hausdorff.”

**Sources:**

- John M. Lee, Introduction to Topological Manifolds (2011)
- Lynn Arthur Steen and J. Arthur Seebach, Jr., Counterexamples in Topology (1978)

### Clopen bases make zero-dimensionality pass to subspaces and products

**Remember:** A topology generated by clopen sets passes immediately to subspaces and products and makes T₀ spaces Tychonoff.

*True by definition.* Rank \#9730. MSC 54G05 (Extremally disconnected spaces, F-spaces, etc.), 54F45. arXiv math.GN. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A topological space is zero-dimensional (in the small inductive sense) if its topology has a base consisting of clopen sets, subsets that are both closed and open.

**Problem.** Every subspace and arbitrary product of zero-dimensional spaces is zero-dimensional, and every T₀ zero-dimensional space is Tychonoff.

**How the definition helps.** Intersecting clopen basic sets with a subspace or pulling them back along product projections keeps them clopen, so the property survives subspaces and products directly (our own). Indicator functions of clopen sets are continuous maps to {0, 1} ⊂ \[0, 1\], separating points from closed sets with zero Urysohn construction (our own).

**Wikipedia:** [Zero-dimensional space](https://en.wikipedia.org/wiki/Zero-dimensional_space). It says: “A topological space is zero-dimensional with respect to the small inductive dimension if it has a base consisting of clopen sets.”

**Sources:**

- Ryszard Engelking, General Topology (1989)
- Stephen Willard, General Topology (1970)

### The Arens–Fort space proves sequences miss closure in countable Hausdorff spaces

**Remember:** Giving (0, 0) in ℕ × ℕ neighborhoods missing finitely many points in almost all columns defeats all nontrivial sequences.

*Rules out counterexamples. Confidence: medium.* Rank \#10463. MSC 54G20 (Counterexamples in general topology), 54D55. arXiv math.GN. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Arens–Fort space is ℕ × ℕ with all points except (0, 0) isolated, while open neighborhoods of (0, 0) contain all but finitely many points in all but finitely many columns.

**Problem.** The Arens–Fort space is countable, Hausdorff, paracompact, and normal, yet it is neither first-countable nor sequential: (0, 0) lies in the closure of the remaining points, while no sequence of distinct points converges to (0, 0).

**How the definition helps.** Any sequence of distinct points either hits infinitely many columns (so deleting those finitely many column hits keeps a neighborhood of (0, 0)) or stays in finitely many columns (which can be omitted entirely) (our own). Thus sequences fail to detect closure even in a countable normal space (our own).

**Wikipedia:** [Arens–Fort space](https://en.wikipedia.org/wiki/Arens%E2%80%93Fort_space). It says: “In mathematics, the Arens–Fort space is a special example in the theory of topological spaces, named for Richard Friederich Arens and M. K. Fort, Jr.”

**Sources:**

- Richard Arens, Note on convergence in topology, Math. Mag. 23 (1950), 229–234
- Lynn Arthur Steen and J. Arthur Seebach, Jr., Counterexamples in Topology (1978)

### Compact convex domains guarantee fixed points for all continuous self-maps (Brouwer)

**Remember:** A topological space has the fixed-point property if every continuous self-map fixes a point; compact convex sets in ℝ<sup>n</sup> do.

*Makes the theorem clean to state or prove.* Rank \#460. MSC 54H25 (Fixed-point and coincidence theorems (topological aspects)), 55M20. arXiv math.GN, math.AT. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A topological space X has the fixed-point property if every continuous map f: X → X satisfies f(x<sub>0</sub>) = x<sub>0</sub> for some x<sub>0</sub> ∈ X.

**Problem.** By Brouwer's fixed-point theorem, every nonempty compact convex subset of ℝ<sup>n</sup> (in particular the closed unit ball D<sup>n</sup>) has the fixed-point property, which is preserved by homeomorphisms and retracts.

**How the definition helps.** Framing fixed-point existence as a topological invariant of the domain lets one reduce arbitrary compact convex sets to the unit ball D<sup>n</sup> via radial homeomorphism (our own). Proving that no continuous retraction maps D<sup>n</sup> onto its boundary sphere S<sup>n−1</sup> carries the algebraic-topological work (our own).

**Wikipedia:** [Brouwer fixed-point theorem](https://en.wikipedia.org/wiki/Brouwer_fixed-point_theorem). It says: “Brouwer's fixed-point theorem is a fixed-point theorem in topology, named after L. E. J. Brouwer. It states that for any continuous function f mapping a nonempty compact convex set to itself, there is a point x0 such that f(x0)=x0.”

**Sources:**

- L. E. J. Brouwer, Über Abbildung von Mannigfaltigkeiten, Math. Ann. 71 (1911), 97–115
- Allen Hatcher, Algebraic Topology (2002)

### In topological groups, closed points already give Hausdorff separation

**Remember:** Continuous group operations translate any separation at the identity to all pairs, making T₁ groups Hausdorff.

*True by definition.* Rank \#4553. MSC 54H11 (Topological groups (topological aspects)), 54D10, 46A03. arXiv math.GN, math.FA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A topological group is a group with a topology in which multiplication and inversion are continuous.

**Problem.** A topological group, or a topological vector space, is Hausdorff as soon as single points are closed.

**How the definition helps.** Each translation x ↦ gx is a homeomorphism, so it suffices to separate the identity e from one point x ≠ e. Our own sketch: take an open neighbourhood U of e missing x, and a neighbourhood V of e with V V⁻¹ ⊆ U. Then V and xV are disjoint. A topological vector space is a topological group under addition.

**nLab:** [topological group](https://ncatlab.org/nlab/show/topological+group). It says: “Sometimes topological groups are understood to be Hausdorff (e.g. Bredon 72, p. 1).”

**Paper or page:** [Topological Group is T1 iff T2](https://proofwiki.org/wiki/Topological_Group_is_T1_iff_T2), [Topological Vector Space is Hausdorff iff T1](https://proofwiki.org/wiki/Topological_Vector_Space_is_Hausdorff_iff_T1). It says: “(1): (X, τ) is Hausdorff (2): (X, τ) is a T₁ space”

**Sources:**

- [ProofWiki, Topological Group is T1 iff T2](https://proofwiki.org/wiki/Topological_Group_is_T1_iff_T2)
- [ProofWiki, Topological Vector Space is Hausdorff iff T1](https://proofwiki.org/wiki/Topological_Vector_Space_is_Hausdorff_iff_T1)

### Perfect sets split closed sets into perfect plus countable

**Remember:** Closed sets with no isolated points form the uncountable core left after stripping a countable scattered part.

*Makes the theorem clean to state or prove.* Rank \#5430. MSC 54H05 (Descriptive set theory (topological aspects of Borel, analytic, projective, etc. sets)), 03E15. arXiv math.GN, math.LO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A subset of a space is perfect if it is closed and has no isolated points, so removing its isolated points leaves it unchanged (our own).

**Problem.** The Cantor–Bendixson theorem says that every closed subset of a Polish space is the disjoint union of a perfect set and a countable set. So no closed set of reals is a counterexample to the continuum hypothesis.

**How the definition helps.** The perfect part is the set of points each of whose neighbourhoods meets the closed set in uncountably many points (our own). A countable base covers the rest by countably many countable pieces (our own). Nonempty perfect sets in a Polish space have the size of the continuum, so closed sets of reals are countable or that large (our own).

**Wikipedia:** [Perfect set property](https://en.wikipedia.org/wiki/Perfect_set_property), [Perfect set](https://en.wikipedia.org/wiki/Perfect_set). It says: “any closed subset of X can be written uniquely as the disjoint union of a perfect set and a countable set.”

**Sources:**

- [Bendixson, I. (1883). Quelques théorèmes de la théorie des ensembles de points. Acta Mathematica 2, 415–429.](https://doi.org/10.1007/bf02415227)

### The Sierpiński space classifies open sets and observable properties in computation

**Remember:** Giving two points {0, 1} one open singleton {1} makes continuous maps X → S exactly characteristic functions of open sets.

*True by definition.* Rank \#6198. MSC 54H30 (Applications of general topology to computer science (e.g., digital topology, image processing)), 54F65. arXiv cs.LO, math.GN. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The Sierpiński space S is the two-point space {0, 1} whose open sets are ∅, {1}, and {0, 1}, so {1} is open while {0} is closed.

**Problem.** For every topological space X, continuous functions f: X → S correspond bijectively to open subsets U = f⁻¹(1) of X, making S the classifying space of open sets and semidecidable (observable) properties in domain theory.

**How the definition helps.** Breaking symmetry between the two truth values so only 'true' is open matches semidecidable computation, where termination is observable in finite time while non-termination is not (our own). Pulling back the single nontrivial open set {1} then turns open sets into morphisms into S automatically (our own).

**Wikipedia:** [Sierpiński space](https://en.wikipedia.org/wiki/Sierpi%C5%84ski_space). It says: “the Sierpiński space is a finite topological space with two points, only one of which is closed. It is the smallest example of a topological space which is neither trivial nor discrete. ... The Sierpiński space has important relations to the theory of computation and semantics, because it is the classifying space for open sets in the Scott topology.”

**Sources:**

- Steven Vickers, Topology via Logic (1989)
- Martin Escardó, Synthetic topology of data types and classical spaces, ENTCS 87 (2004), 21–156

### The transfer principle lifts first-order laws intact between ℝ and \*ℝ

**Remember:** Preserving all first-order sentences between ℝ and \*ℝ transfers finite maxima straight to infinitesimal grids.

*Makes the theorem clean to state or prove.* Rank \#2413. MSC 54J05 (Nonstandard topology), 03H05. arXiv math.LO, math.GN. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The transfer principle asserts that a first-order statement about standard sets, functions, and relations holds in the standard universe if and only if its \*-interpretation holds in the nonstandard extension.

**Problem.** Transfer guarantees that \*ℝ is an ordered field containing ℝ with the same elementary properties, and transfers finite theorems—such as every finite grid having a maximum—to hyperfinite grids, proving the extreme and intermediate value theorems in lines.

**How the definition helps.** Because any first-order fact proved for all finite n automatically holds for infinite hyperintegers H, classical discrete arguments immediately work at infinitesimal mesh size 1/H (our own). Constructing an elementary extension via Łoś's theorem or compactness carries the logical work (our own).

**Wikipedia:** [Hyperreal number](https://en.wikipedia.org/wiki/Hyperreal_number), [Transfer principle](https://en.wikipedia.org/wiki/Transfer_principle). It says: “The hyperreal numbers satisfy the transfer principle, a rigorous version of Leibniz's heuristic law of continuity. The transfer principle states that true first-order statements about ℝ are also valid in ∗ℝ.”

**Sources:**

- Abraham Robinson, Non-standard Analysis (1966)
- Robert Goldblatt, Lectures on the Hyperreals (1998)

### Monads package a point's whole neighborhood filter into one infinitesimal cloud

**Remember:** Intersecting all \*U over open neighborhoods U of x builds monad(x), turning openness and Hausdorffness into set inclusion.

*Makes the theorem clean to state or prove.* Rank \#4587. MSC 54J05 (Nonstandard topology), 03H05. arXiv math.GN, math.LO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a nonstandard extension \*X of a topological space X, the monad (or halo) of a standard point x is μ(x) = ⋂ {\*U : U is an open neighborhood of x} (in \*ℝ, monad(x) = {y ∈ \*ℝ : x − y is infinitesimal}).

**Problem.** A set U ⊆ X is open iff μ(x) ⊆ \*U for every x ∈ U, X is Hausdorff iff distinct standard points have disjoint monads, and f: X → Y is continuous at x iff \*f(μ(x)) ⊆ μ(f(x)).

**How the definition helps.** Collapsing an entire neighborhood filter into a single external set μ(x) eliminates alternating neighborhood quantifiers from topology (our own). Continuity, closure, and Hausdorff separation become one-line inclusion or disjointness statements between monads, with saturation doing the logical work (our own).

**Wikipedia:** [Monad (nonstandard analysis)](https://en.wikipedia.org/wiki/Monad_%28nonstandard_analysis%29). It says: “In nonstandard analysis, a monad or also a halo is the set of points infinitesimally close to a given point. Given a hyperreal number x in R∗, the monad of x is the set monad(x)={y∈ℝ∗∣x−y is infinitesimal}.”

**Sources:**

- Abraham Robinson, Non-standard Analysis (1966)
- Robert Goldblatt, Lectures on the Hyperreals (1998)

### The standard part function rounds finite hyperreals to unique real shadows

**Remember:** Rounding each finite hyperreal x to its unique infinitely close real shadow st(x) turns limits into algebraic evaluation.

*True by definition.* Rank \#5465. MSC 54J05 (Nonstandard topology), 26E35, 12L15. arXiv math.GN, math.LO. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A hyperreal x ∈ \*ℝ is finite (limited) if \|x\| &lt; n for some standard integer n. The standard part function st maps each finite hyperreal x to the unique standard real number x<sub>0</sub> ∈ ℝ such that x − x<sub>0</sub> is infinitesimal.

**Problem.** The standard part map is a surjective order-preserving ring homomorphism from finite hyperreals onto ℝ whose kernel is the ideal of infinitesimals, turning sequence limits, function limits, derivatives, and compact extrema into single st-evaluations.

**How the definition helps.** Modding out infinitesimals converts approximate hyperreal calculations into exact real numbers in one homomorphism step without ε–δ inequalities (our own). Existence and uniqueness of st(x) simply package Dedekind completeness of ℝ once and for all (our own).

**Wikipedia:** [Standard part function](https://en.wikipedia.org/wiki/Standard_part_function). It says: “Briefly, the standard part function "rounds off" a finite hyperreal to the nearest real. It associates to every such hyperreal x, the unique real x0 infinitely close to it, i.e. x−x0 is infinitesimal. ... This concept plays a key role in defining the concepts of the calculus, such as continuity, the derivative, and the integral, in nonstandard analysis.”

**Sources:**

- H. Jerome Keisler, Foundations of Infinitesimal Calculus (1976)
- Abraham Robinson, Non-standard Analysis (1966)

### Character and Lindelöf degree bound every Hausdorff space by 2<sup>χ(X)L(X)</sup>

**Remember:** Measuring local base size χ(X) and cover reduction L(X) bounds every Hausdorff space by \|X\| ≤ 2<sup>χ(X)L(X)</sup>.

*Makes the theorem clean to state or prove.* Rank \#3285. MSC 54A25 (Cardinality properties (cardinal functions and inequalities, discrete subsets)), 54D20. arXiv math.GN. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The character χ(X) of a space X is the supremum over x ∈ X of the smallest cardinality of a local neighborhood base at x; the Lindelöf number L(X) is the smallest infinite cardinal κ such that every open cover has a subcover of size ≤ κ.

**Problem.** Arhangel'skii's theorem: every Hausdorff space X satisfies \|X\| ≤ 2<sup>χ(X)L(X)</sup>. In particular, every first-countable compact (or Lindelöf) Hausdorff space has cardinality at most the continuum 2<sup>ℵ₀</sup>.

**How the definition helps.** Defining χ(X) and L(X) as cardinal functions lets a transfinite closure-and-covering induction of length (χ(X)L(X))⁺ saturate all points of X in at most 2<sup>χ(X)L(X)</sup> steps (our own). The hard work lies in the elementary-submodel or transfinite closing-off construction showing the resulting subset is already all of X (our own).

**Wikipedia:** [Alexander Arhangelskii](https://en.wikipedia.org/wiki/Alexander_Arhangelskii), [Cardinal function](https://en.wikipedia.org/wiki/Cardinal_function). It says: “Solving a problem posed in 1923 by Alexandrov and Urysohn, he proved that a first-countable, compact Hausdorff space must have a cardinality no greater than the continuum. Specifically, he showed that for any Hausdorff space X, \|X\|≤2χ(X)L(X) where χ(X) is the character, and L(X) is the Lindelöf number.”

**Sources:**

- A. V. Arhangel'skii, On the cardinality of bicompacta satisfying the first axiom of countability, Soviet Math. Dokl. 10 (1969)

### Suslin lines isolate ccc versus separability as a ZFC-independent test

**Remember:** Replacing separability by ccc in Cantor's axioms for ℝ defines Suslin lines, showing the gap is independent of ZFC.

*Makes the theorem clean to state or prove.* Rank \#6406. MSC 54A35 (Consistency and independence results in general topology), 54F05, 03E35. arXiv math.GN, math.LO. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A Suslin line is a nonempty dense, Dedekind-complete linear order without endpoints whose order topology satisfies the countable chain condition (every disjoint family of open intervals is countable) yet fails to be separable.

**Problem.** Suslin's hypothesis—that no Suslin line exists, so ccc characterizes ℝ among complete dense endpointless orders—is independent of ZFC (Solovay–Tennenbaum, Jech, Tennenbaum, Jensen).

**How the definition helps.** Weakening Cantor's separability axiom for ℝ to ccc pinpoints the exact boundary between topological axioms provable in ZFC and those controlled by set-theoretic principles like MA and ◊ (our own). The hard work lies in translating Suslin lines into Suslin trees and building models with and without them (our own).

**Wikipedia:** [Suslin's problem](https://en.wikipedia.org/wiki/Suslin%27s_problem). It says: “Suslin's problem asks: Given a non-empty totally ordered set R with the four properties R does not have a least nor a greatest element; the order on R is dense (between any two distinct elements there is another); the order on R is complete, in the sense that every non-empty bounded subset has a supremum and an infimum; and every collection of mutually disjoint non-empty open intervals in R is countable (this is the countable chain condition for the order topology of R), is R necessarily order-isomorphic to the real line R?”

**Sources:**

- R. M. Solovay and S. Tennenbaum, Iterated Cohen extensions and Souslin's problem, Ann. of Math. 94 (1971)

### Dropping openness from bases defines networks that survive continuous maps

**Remember:** Dropping openness from bases defines networks, letting continuous surjections preserve countable weight.

*True by definition.* Rank \#9926. MSC 54A25 (Cardinality properties (cardinal functions and inequalities, discrete subsets)), 54D70. arXiv math.GN. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A network of a topological space X is a family 𝒩 of (not necessarily open) subsets such that every open set in X is a union of members of 𝒩. The network weight nw(X) is the smallest cardinality of a network.

**Problem.** Continuous surjections never increase network weight (nw(f(X)) ≤ nw(X)), and for compact Hausdorff spaces network weight equals weight (w(X) = nw(X)), giving immediate metrizability of continuous Hausdorff images of compact metric spaces.

**How the definition helps.** Because network members need not be open, images f(N) of members of a network 𝒩 on X immediately form a network on f(X) whenever f is continuous and onto—unlike bases, which fail unless f is open (our own). The hard work is proving that compactness upgrades a small network into an open base of the same size (our own).

**Wikipedia:** [Alexander Arhangelskii](https://en.wikipedia.org/wiki/Alexander_Arhangelskii). It says: “In 1959, in the thesis he wrote for his specialist degree, he introduced the concept of a network of a topological space. Now considered a fundamental topological notion, a network is a collection of subsets that is similar to a basis, without the requirement that the sets be open.”

**Sources:**

- R. Engelking, General Topology, §3.1 (1989)

### Regular open bases define semiregularizations isolating minimal Hausdorff spaces

**Remember:** Taking regular open sets as a base coarsens any space to its semiregularization without losing Hausdorff separation.

*Rules out counterexamples.* Rank \#11193. MSC 54A10 (Several topologies on one set (change of topology, comparison of topologies, lattices of topologies)), 54D25. arXiv math.GN. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A space is semiregular if its regular open sets—sets equal to the interior of their closure—form a base for the topology. Replacing a topology by the coarser topology generated by its regular open sets gives its semiregularization.

**Problem.** Every regular space is semiregular, semiregularity is preserved under arbitrary products, and a Hausdorff space admits no strictly coarser Hausdorff topology (is minimal Hausdorff) exactly when it is semiregular and H-closed.

**How the definition helps.** Passing to regular open sets strips away thin open perturbations that do not alter closures of open sets, keeping disjoint open neighborhoods of distinct points disjoint (our own). Hence any minimal Hausdorff topology must already equal its own semiregularization, separating genuine topological rigidity from spurious extra open sets (our own).

**Wikipedia:** [Semiregular space](https://en.wikipedia.org/wiki/Semiregular_space). It says: “A semiregular space is a topological space whose regular open sets (sets that equal the interiors of their closures) form a base for the topology. Every regular space is semiregular. The product of an arbitrary family of semiregular spaces is semiregular.”

**Sources:**

- R. Engelking, General Topology (1989)

### Dropping idempotence gives Čech preclosure spaces for graphs and neighborhoods

**Remember:** Dropping cl(cl(A)) = cl(A) from Kuratowski's axioms models one-step graph adjacency while keeping continuity intact.

*Makes the theorem clean to state or prove.* Rank \#11519. MSC 54A05 (Topological spaces and generalizations (closure spaces, etc.)). arXiv math.GN. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A preclosure operator (or Čech closure operator) on a set X maps each subset A to cl(A) such that cl(∅) = ∅, A ⊆ cl(A), and cl(A ∪ B) = cl(A) ∪ cl(B), without requiring idempotence cl(cl(A)) = cl(A).

**Problem.** Preclosure spaces unify topological spaces with graphs and one-step neighborhood relations, while retaining continuous maps as functions satisfying f(cl(A)) ⊆ cl(f(A)) and recovering topologies by transfinite iteration.

**How the definition helps.** Omission of idempotence lets cl(A) record immediate neighbors (such as vertices at graph distance ≤ 1) instead of whole connected components, yet additivity and extensivity still define neighborhoods and continuity identically to Kuratowski spaces (our own). The hard work moves to tracking how many iterations reach closure stability (our own).

**Wikipedia:** [Preclosure operator](https://en.wikipedia.org/wiki/Preclosure_operator). It says: “In topology, a preclosure operator or Čech closure operator is a map between subsets of a set, similar to a topological closure operator, except that it is not required to be idempotent. That is, a preclosure operator obeys only three of the four Kuratowski closure axioms.”

**Sources:**

- E. Čech, Topological Spaces (1966)

### Countable chain condition survives arbitrary products of separable spaces

**Remember:** Forbidding uncountable disjoint open families generalizes separability and survives arbitrary separable products.

*Makes the theorem clean to state or prove.* Rank \#11906. MSC 54A25 (Cardinality properties (cardinal functions and inequalities, discrete subsets)). arXiv math.GN, math.LO. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A topological space satisfies the countable chain condition (c.c.c., or Suslin's condition) if every pairwise disjoint family of nonempty open subsets is countable.

**Problem.** Every separable space has the c.c.c., every arbitrary product of separable spaces has the c.c.c., and a metric space has the c.c.c. if and only if it is separable.

**How the definition helps.** Whereas separability fails for products beyond continuum-many factors, replacing a countable dense set by countable disjoint open families allows the Δ-system lemma to restrict any uncountable family of basic product opens to finitely many coordinates, where separability forbids disjointness (our own). The work shifts from tracking points to controlling finite coordinate supports (our own).

**Wikipedia:** [Countable chain condition](https://en.wikipedia.org/wiki/Countable_chain_condition). It says: “A topological space is said to satisfy the countable chain condition, or Suslin's Condition, if the partially ordered set of non-empty open subsets of X satisfies the countable chain condition, i.e. every pairwise disjoint collection of non-empty open subsets of X is countable. ... Every separable topological space has the ccc. Furthermore, a product space of an arbitrary number of separable spaces has the ccc.”

**Sources:**

- Edward Marczewski, Séparabilité et multiplication cartésienne des espaces topologiques, Fund. Math. 34 (1947), 127–143
- István Juhász, Cardinal Functions in Topology—Ten Years Later (1980)

### Stalk bijections detect sheaf isomorphisms locally at every point

**Remember:** Collecting germs into stalks lets a sheaf map be an isomorphism iff it is a bijection at every point.

*True by definition.* Rank \#1525. MSC 54B40 (Presheaves and sheaves in general topology), 18F20. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let F be a presheaf on a space X: it gives a set F(U) of sections for each open set U, with restriction maps to smaller open sets. A germ of F at a point x is a section over some open neighbourhood of x, where two sections give the same germ if they agree on some smaller neighbourhood of x. The stalk F<sub>x</sub> is the set of germs at x. A map φ : F → G gives a map φ<sub>x</sub> : F<sub>x</sub> → G<sub>x</sub> for each x. A sheaf is a presheaf in which sections that agree on overlaps glue in exactly one way.

**Problem.** A map φ : F → G of sheaves of sets on X is an isomorphism exactly when φ<sub>x</sub> : F<sub>x</sub> → G<sub>x</sub> is a bijection for every point x. This fails for presheaves: the inclusion of the bounded continuous functions on ℝ in all continuous functions on ℝ is a bijection on every stalk, but it is not onto over ℝ.

**How the definition helps.** The two halves of the sheaf condition give the two halves of the proof. Injective: if φ(s) = φ(t) over U, then s and t have the same germ at each point. So they agree near each point, and s = t because gluing is unique. Surjective: let t be a section of G over U. Each point of U has a neighbourhood with a section of F that φ sends to t. These local sections agree on overlaps, by the injectivity just proved, so they glue to a section that φ sends to t (our own account of the proof). The theorem needs a map between the sheaves. On the circle, the constant sheaf with values 1 and −1 and the sheaf of continuous square roots of z both have two germs at every point. They are not isomorphic, because only the first has a section over the whole circle (our own).

**Wikipedia:** [Stalk (sheaf)](https://en.wikipedia.org/wiki/Stalk_%28sheaf%29). It says: “A morphism of sheaves is an isomorphism, epimorphism, or monomorphism, respectively, if and only if the induced morphisms on all stalks have the same property. … Both statements are false for presheaves.”

**Paper or page:** [Sheaves on Spaces, Lemma 6.16.1](https://stacks.math.columbia.edu/tag/007T). It says: “The map φ is an isomorphism in the category of sheaves if and only if for all x ∈ X the map φ<sub>x</sub> : ℱ<sub>x</sub> → 𝒢<sub>x</sub> is bijective.”

**Sources:**

- [R. Hartshorne, Algebraic Geometry, Graduate Texts in Mathematics 52, Springer, 1977](https://doi.org/10.1007/978-1-4757-3849-0)

### Point-free locales make Tychonoff's theorem constructive without Choice

**Remember:** Treating complete distributive open-set lattices as spaces makes Tychonoff hold constructively without Choice.

*Makes the theorem clean to state or prove.* Rank \#1959. MSC 54B30 (Categorical methods in general topology), 06D22. arXiv math.GN, math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A frame is a complete lattice in which finite meets distribute over arbitrary joins, and frame homomorphisms preserve finite meets and arbitrary joins. The category of locales is the opposite of the category of frames.

**Problem.** Every arbitrary product of compact locales is compact constructively, without invoking the Axiom of Choice or ultrafilters.

**How the definition helps.** Working directly on the algebraic lattice of opens avoids choosing points or ultrafilters altogether: the coproduct of frames is generated algebraically by finite basic rectangles, and compactness becomes an algebraic finiteness condition preserved by frame coproducts (our own). Choice enters classical Tychonoff only when extracting spatial points from the product locale (our own).

**Wikipedia:** [Pointless topology](https://en.wikipedia.org/wiki/Pointless_topology). It says: “The basic concept is that of a frame, a complete lattice satisfying the general distributive law ... The opposite category of the category of frames is known as the category of locales. ... Some important facts of classical topology depending on choice principles become choice-free (that is, constructive, which is, in particular, appealing for computer science). Thus for instance, arbitrary products of compact locales are compact constructively”

**Sources:**

- Peter T. Johnstone, Stone Spaces (1982)
- Jorge Picado and Aleš Pultr, Frames and Locales: Topology without Points (2012)

### Gluing axioms let a basis of open sets determine every sheaf

**Remember:** Unique gluing of compatible local sections lets values on any open basis reconstruct the whole sheaf.

*True by definition.* Rank \#2592. MSC 54B40 (Presheaves and sheaves in general topology), 18F20. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A presheaf F of sets on a topological space X gives a set F(U) for each open set U and a restriction map F(U) → F(V) for each open V ⊆ U. Restriction from U to U is the identity, and two restrictions in a row equal the direct one. The elements of F(U) are called sections over U. F is a sheaf if, for every cover of an open set U by open sets U<sub>i</sub>, sections s<sub>i</sub> in F(U<sub>i</sub>) that agree on all overlaps U<sub>i</sub> ∩ U<sub>j</sub> come from exactly one section over U. Bounded continuous functions on ℝ form a presheaf that is not a sheaf: the function x is bounded on each interval (−n, n), but it is not bounded on ℝ.

**Problem.** Let B be a basis for the topology of X. A sheaf on X is determined by its sections over the sets of B and the restriction maps between them. More exactly, restriction to B is an equivalence between the category of sheaves on X and the category of sheaves on B.

**How the definition helps.** Gluing rebuilds the missing values. Every open set U is a union of sets of B. A section over U is the same as a family of sections over the basis sets inside U that agree under restriction, because such a family glues in exactly one way (our own account of the proof). A presheaf has no such rule. On ℝ, the presheaf with F(U) = ℤ for every nonempty open set U and the sheaf of locally constant integer functions agree on all open intervals, which form a basis. They differ on (0, 1) ∪ (2, 3), where the sheaf has ℤ² (our own). The work is in the definition of a sheaf on a basis: its gluing condition must cover each overlap U<sub>i</sub> ∩ U<sub>j</sub> by basis sets, because the overlap need not lie in B.

**Wikipedia:** [Sheaf (mathematics)](https://en.wikipedia.org/wiki/Sheaf_%28mathematics%29). It says: “Let X = ℝ be the real line, and let F(U) be the set of bounded continuous functions on U. This is not a sheaf because it is not always possible to glue.”

**Paper or page:** [Sheaves on Spaces, Lemma 6.30.7](https://stacks.math.columbia.edu/tag/009O), [Sheaves on Spaces, Lemma 6.30.6](https://stacks.math.columbia.edu/tag/009N). It says: “Let ℬ be a basis for the topology on X. … There is an equivalence of categories Sh(X) ⟶ Sh(ℬ) which assigns to a sheaf on X its restriction to the members of ℬ.”

**Sources:** none listed.

### Étalé-space sheafification universally turns every presheaf into a sheaf

**Remember:** Topologizing the disjoint union of stalks by local sections builds the universal sheafification of any presheaf.

*True by definition.* Rank \#2625. MSC 54B40 (Presheaves and sheaves in general topology), 18F20. arXiv math.GN, math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Given a presheaf ℱ on X, its étalé space E = ⊔<sub>x ∈ X</sub> ℱ<sub>x</sub> takes as basic open sets the germ images {s<sub>x</sub> : x ∈ U} of sections s ∈ ℱ(U); the sheafification aℱ is the sheaf of continuous sections of E → X.

**Problem.** Sheafification a : PSh(X) → Sh(X) is left adjoint to the inclusion of sheaves in presheaves, providing a universal approximation i : ℱ → aℱ that induces bijections on all stalks and makes quotients and colimits of sheaves exist.

**How the definition helps.** Replacing abstract presheaf data by continuous sections of the local homeomorphism E → X enforces locality and gluing automatically, because equality and continuity of functions are purely local properties (our own). The universal property follows immediately because any morphism into a sheaf 𝒢 factors through stalks and glues uniquely (our own).

**Wikipedia:** [Sheaf (mathematics)](https://en.wikipedia.org/wiki/Sheaf_%28mathematics%29). It says: “The sheaf aℱ can be constructed using the étalé space E of ℱ, namely as the sheaf of sections of the map E→X. The idea that the sheaf aℱ is the best possible approximation to ℱ by a sheaf is made precise using the following universal property: there is a natural morphism of presheaves i:ℱ→aℱ so that for any sheaf 𝒢 and any morphism of presheaves f:ℱ→𝒢, there is a unique morphism of sheaves f\~:aℱ→𝒢 such that f=f\~i.”

**Sources:**

- G. E. Bredon, Sheaf Theory (1997)

### Inverse limits of nonempty compact Hausdorff spaces stay nonempty and compact

**Remember:** Compatible threads in a product keep inverse limits of nonempty compact Hausdorff spaces nonempty and compact.

*True by definition.* Rank \#3947. MSC 54B35 (Spectra in general topology), 54D30. arXiv math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Given a directed inverse system (X<sub>i</sub>, f<sub>ij</sub>) of topological spaces, its inverse limit lim← X<sub>i</sub> is the subspace of ∏ X<sub>i</sub> consisting of compatible tuples (x<sub>i</sub>) with f<sub>ij</sub>(x<sub>j</sub>) = x<sub>i</sub> for all i ≤ j.

**Problem.** Any inverse limit of nonempty compact Hausdorff spaces is itself nonempty, compact, and Hausdorff—constructing p-adic integers, solenoids, profinite groups, and Čech spectra cleanly.

**How the definition helps.** Because each bonding condition f<sub>ij</sub>(x<sub>j</sub>) = x<sub>i</sub> cuts out a closed subset of the Tychonoff product when the spaces are Hausdorff, the inverse limit is immediately closed and hence compact Hausdorff (our own). Nonemptiness follows in two lines from the finite intersection property applied to the finite-stage constraint sets (our own).

**Wikipedia:** [Inverse limit](https://en.wikipedia.org/wiki/Inverse_limit). It says: “an inverse limit (also called a projective limit) is a construction that allows one to "glue together" several related objects, the precise gluing process being specified by morphisms between the objects. The p-adic solenoid is the inverse limit of the topological groups ℝ/pnℤ with the index set being the natural numbers with the usual order, and the morphisms being "take remainder".”

**Sources:**

- R. Engelking, General Topology, §2.5 (1989)

### Reflective subcategories unify Stone–Čech, Hausdorff, and Kolmogorov quotients

**Remember:** A full subcategory with a left adjoint reflector builds universal approximations like βX while closing under all limits.

*True by definition.* Rank \#4796. MSC 54B30 (Categorical methods in general topology), 18A40, 08C05. arXiv math.GN, math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A full subcategory 𝒟 ↪︎ 𝒞 is reflective if its inclusion functor admits a left adjoint R : 𝒞 → 𝒟 (the reflector), providing a universal morphism η<sub>X</sub> : X → R(X) through which every morphism from X to an object of 𝒟 uniquely factors.

**Problem.** Compact Hausdorff spaces, Tychonoff spaces, Hausdorff spaces, T₀ spaces, and realcompact spaces are all reflective subcategories of Top, automatically closed under arbitrary products and equalizers (limits) in Top.

**How the definition helps.** Because the inclusion is a right adjoint, it preserves all limits immediately—explaining in one categorical stroke why Tychonoff, Hausdorff, compact Hausdorff, and realcompact properties survive arbitrary products and closed/equalizer subspaces (our own). Constructing the reflector itself uses the adjoint functor theorem or explicit cube embeddings (our own).

**Wikipedia:** [Reflective subcategory](https://en.wikipedia.org/wiki/Reflective_subcategory). It says: “a reflective subcategory of a category 𝒞 is a full subcategory 𝒟 whose inclusion functor 𝒟↪︎𝒞 has a left adjoint, called the reflector (or localization). Informally, 𝒟 is reflective when every object of 𝒞 can be approximated by an object of 𝒟 without losing information about morphisms to objects of 𝒟.”

**Sources:**

- H. Herrlich and G. E. Strecker, Category Theory (1973)

### Final topologies on direct limits glue CW complexes stage by stage

**Remember:** Giving a set-theoretic direct limit the final topology makes maps out continuous iff they are continuous on each stage.

*True by definition.* Rank \#6441. MSC 54B35 (Spectra in general topology), 54B15. arXiv math.GN, math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a directed system (X<sub>i</sub>, f<sub>ij</sub>) of topological spaces, the direct limit lim→ X<sub>i</sub> equips the set-theoretic colimit with the final topology: a subset is open (or closed) iff its preimage in every X<sub>i</sub> is open (or closed).

**Problem.** A map from a direct limit (such as an infinite CW complex or ℝ<sup>∞</sup> = lim→ ℝ<sup>n</sup>) to any space Y is continuous if and only if its restriction to every stage X<sub>i</sub> is continuous and compatible with the bonding maps.

**How the definition helps.** The final topology puts the exact continuity test into the definition of open sets, so stagewise continuity lifts immediately to the colimit without metric estimates (our own). Subtle properties like compact subsets landing in a single stage require the extra hypothesis of closed T₁ inclusions (our own).

**Wikipedia:** [Direct limit](https://en.wikipedia.org/wiki/Direct_limit). It says: “Direct limits in the category of topological spaces are given by placing the final topology on the underlying set-theoretic direct limit. The weak topology of a CW complex is defined as a direct limit.”

**Sources:**

- J. Dugundji, Topology, Appendix Two (1966)

### Hit-and-miss opens make the Vietoris hyperspace compact Hausdorff

**Remember:** Basic opens of closed sets contained in U and meeting each Vᵢ make the Vietoris hyperspace compact Hausdorff.

*True by definition.* Rank \#9039. MSC 54B20 (Hyperspaces in general topology). arXiv math.GN. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Vietoris topology on the set CL(X) of nonempty closed subsets of X is generated by subbasic open sets of closed sets contained in an open set U and closed sets meeting an open set V.

**Problem.** The Vietoris hyperspace CL(X) is compact if and only if X is compact, and Hausdorff if and only if X is regular; hence CL(X) is compact Hausdorff whenever X is compact Hausdorff.

**How the definition helps.** By Alexander's subbase theorem, checking compactness of CL(X) reduces directly to covers by hit and miss subbasic sets, which translate into open covers of X itself (our own). Separating two distinct closed sets reduces to separating a point of one from the other closed set, which is precisely regularity of X (our own).

**Wikipedia:** [Hypertopology](https://en.wikipedia.org/wiki/Hypertopology). It says: “These sets form a basis for a topology on CL(X), called the Vietoris or finite topology, named for Leopold Vietoris. ... On the other hand, the Vietoris topology is compact if and only if X is compact and Hausdorff if and only if X is regular.”

**Sources:**

- Leopold Vietoris, Bereiche zweiter Ordnung, Monatsh. Math. Phys. 32 (1922), 258–280
- Ernest Michael, Topologies on spaces of subsets, Trans. Amer. Math. Soc. 71 (1951), 152–182

### Initial lifts for all sources make topological functors complete and cocomplete

**Remember:** Lifting every family of maps to an initial structure automatically gives final lifts, limits, and colimits.

*True by definition.* Rank \#9960. MSC 54B30 (Categorical methods in general topology), 18F60. arXiv math.GN, math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A faithful functor U : 𝒜 → 𝒳 is topological if every structured source (f<sub>i</sub> : X → U(A<sub>i</sub>))<sub>i ∈ I</sub> (even over a proper class I) admits a unique U-initial lift on X.

**Problem.** Every topological functor over Set is automatically self-dual (admitting all final lifts too), lifts all limits and colimits uniquely from Set, and makes Top, Unif, and Conv obey identical structural theorems.

**How the definition helps.** Requiring initial lifts for arbitrary-sized sources guarantees final lifts by taking the initial lift of all maps factoring through a sink—mirroring how a complete meet-lattice automatically has all joins (our own). Limits and colimits then simply take the Set limit/colimit with the initial/final lift (our own).

**Wikipedia:** [Topological functor](https://en.wikipedia.org/wiki/Topological_functor). It says: “a topological functor is one which has similar properties to the forgetful functor from the category of topological spaces. The domain of a topological functor admits construction similar to initial topology (and equivalently the final topology) of a family of functions.”

**Sources:**

- J. Adámek, H. Herrlich, and G. E. Strecker, Abstract and Concrete Categories (1990)

### Compact misses make Fell hyperspaces compact for every space

**Remember:** Replacing closed misses by compact misses makes the Fell topology on closed subsets compact for any space X.

*True by definition.* Rank \#12160. MSC 54B20 (Hyperspaces in general topology). arXiv math.GN. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** The Fell topology on the closed subsets of X has two kinds of subbasic open sets. One kind holds the closed sets that meet a given open set, and the other holds those that miss a given compact set.

**Problem.** The Fell space of all closed subsets of a locally compact Hausdorff space is compact Hausdorff.

**How the definition helps.** Add the point infinity to each closed set, inside the one-point compactification X\* (our own). Then missing a compact K becomes lying inside the open set X\* ∖ K (our own). This identifies the Fell space with a closed subspace of the Vietoris space of X\*, whose tests are hitting and lying inside open sets (our own). The Vietoris space of a compact Hausdorff space is compact Hausdorff (our own).

**Wikipedia:** [Hypertopology](https://en.wikipedia.org/wiki/Hypertopology). It says: “the Fell topology is always compact”

**Sources:**

- [J. M. G. Fell, A Hausdorff topology for the closed subsets of a locally compact non-Hausdorff space (1962)](https://doi.org/10.1090/S0002-9939-1962-0139135-6)

### Compact-open topology turns homotopies out of locally compact spaces into paths

**Remember:** Testing maps by sending compact sets into open sets equates homotopies on locally compact spaces with paths.

*True by definition.* Rank \#887. MSC 54C35 (Function spaces in general topology), 54D45, 55Q05. arXiv math.GN, math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let C(Y, Z) be the set of continuous maps Y → Z. For a compact subset K of Y and an open subset U of Z, let V(K, U) be the set of maps g with g(K) ⊆ U. The compact-open topology on C(Y, Z) is the topology generated by the sets V(K, U): its open sets are the unions of finite intersections of such sets. A homotopy between two maps Y → Z is a continuous map Y × \[0, 1\] → Z that equals one map at time 0 and the other at time 1.

**Problem.** Let Y be a locally compact Hausdorff space, and let X and Z be any spaces. Then a function f : X × Y → Z is continuous exactly when the function x ↦ f(x, −) is a continuous map X → C(Y, Z). So a homotopy between two maps Y → Z is the same thing as a path in C(Y, Z) from one to the other, and the homotopy classes of maps Y → Z are the path components of C(Y, Z). Also, for any space X, a homotopy X × \[0, 1\] → Z is the same thing as a map from X to the space of paths C(\[0, 1\], Z).

**How the definition helps.** The definition tests a map on a whole compact set at once, and both directions need this (our own account). Suppose f is continuous and f(x, y) lies in U for all y in K. Then the tube lemma gives an open set W around x with f(W × K) ⊆ U. This needs no condition on Y. The converse needs the evaluation map (g, y) ↦ g(y) from C(Y, Z) × Y to Z to be continuous. If g(y) lies in U, then y has a compact neighbourhood K with g(K) ⊆ U, because Y is locally compact Hausdorff. So the open set V(K, U) × (interior of K) maps into U. Local compactness cannot be dropped: for Y = ℚ and Z = \[0, 1\] the evaluation map is not continuous, although it corresponds to the identity map of C(ℚ, \[0, 1\]) (our own).

**Wikipedia:** [Compact-open topology](https://en.wikipedia.org/wiki/Compact-open_topology). It says: “If X is locally compact, then X × − from the category of topological spaces has a right adjoint Hom(X, −). This adjoint coincides with the compact-open topology and may be used to uniquely define it.”

**Sources:**

- [R. H. Fox, On topologies for function spaces, Bulletin of the American Mathematical Society 51 (1945) 429–432](https://doi.org/10.1090/S0002-9904-1945-08370-0)

### Maximal ideals of C(X) recover every compact Hausdorff space up to homeomorphism

**Remember:** Topologizing maximal ideals of C(X) via evaluation turns points into ideals, recovering compact Hausdorff X algebraically.

*True by definition.* Rank \#1547. MSC 54C40 (Algebraic properties of function spaces in general topology), 46J10, 54D30. arXiv math.GN, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For compact Hausdorff X, the maximal ideal space Δ of the Banach algebra C(X) is the set of maximal ideals (equivalently nonzero algebra homomorphisms C(X) → ℂ) given the weak-\* / initial topology from evaluations f̂(φ) = φ(f).

**Problem.** Gelfand–Kolmogorov theorem: points x ∈ X correspond bijectively to maximal ideals M<sub>x</sub> = {f : f(x) = 0} of C(X), and X ≅ Δ canonically, so two compact Hausdorff spaces are homeomorphic iff their rings C(X) and C(Y) are isomorphic.

**How the definition helps.** Compactness forces every proper ideal of C(X) to vanish at some common point (otherwise a finite sum of \|f<sub>i</sub>\|² would be invertible), while Urysohn separation makes distinct points give distinct maximal ideals (our own). Evaluating f ∈ C(X) on Δ then produces a continuous bijection between compact Hausdorff spaces, hence a homeomorphism (our own).

**Wikipedia:** [Space of continuous functions on a compact space](https://en.wikipedia.org/wiki/Space_of_continuous_functions_on_a_compact_space), [Gelfand representation](https://en.wikipedia.org/wiki/Gelfand_representation). It says: “Let Δ be the space of maximal ideals in 𝒞(X). Then there is a one-to-one correspondence between Δ and the points of X. Furthermore, Δ can be identified with the collection of all complex homomorphisms 𝒞(X)→ℂ. Equip Δwith the initial topology with respect to this pairing with 𝒞(X) (that is, the Gelfand transform). Then X is homeomorphic to Δ equipped with this topology.”

**Sources:**

- W. Rudin, Functional Analysis, §11.13 (1991)
- L. Gillman and M. Jerison, Rings of Continuous Functions (1960)

### Counting (n, ε)-separated orbits makes topological entropy computable and variational

**Remember:** Counting (n, ε)-separated orbits in d<sub>n</sub>(x, y) = max<sub>i&lt;n</sub> d(fⁱx, fⁱy) computes entropy and yields the variational principle.

*Makes the theorem clean to state or prove.* Rank \#3314. MSC 54C70 (Entropy in general topology), 37B40. arXiv math.GN, math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** On a compact metric space (X, d) with continuous f : X → X, define d<sub>n</sub>(x, y) = max<sub>0 ≤ i &lt; n</sub> d(fⁱ(x), fⁱ(y)); a set is (n, ε)-separated if distinct points have d<sub>n</sub> ≥ ε, and Bowen–Dinaburg entropy is h(f) = lim<sub>ε → 0</sub> limsup<sub>n → ∞</sub> (1/n) log N(n, ε).

**Problem.** Bowen–Dinaburg entropy equals open-cover topological entropy on compact metric spaces, extends to uniformly continuous maps on noncompact spaces, and satisfies the variational principle h(f) = sup<sub>μ ∈ M(X, f)</sub> h\_μ(f).

**How the definition helps.** Replacing the supremum over all open covers by concrete orbit separation in the dynamical metric d<sub>n</sub> turns entropy calculations for shifts, toral automorphisms, and Lipschitz maps into direct counting estimates (our own). In the variational principle, averaging Dirac masses along a maximal (n, ε)-separated set directly manufactures invariant measures approaching h(f) (our own).

**Wikipedia:** [Topological entropy](https://en.wikipedia.org/wiki/Topological_entropy). It says: “A subset E of X is said to be (n, ε)-separated if each pair of distinct points of E is at least ε apart in the metric dn. Denote by N(n, ε) the maximum cardinality of an (n, ε)-separated set. The topological entropy of the map f is defined by h(f)=limϵ→0(lim supn→∞1nlogN(n,ϵ)). the variational principle for entropy states that h(f)=supμ∈M(X,f)hμ(f).”

**Sources:**

- R. Bowen, Entropy for group endomorphisms and homogeneous spaces, Trans. AMS 153 (1971)

### Lower hemicontinuous convex-valued maps admit continuous selections

**Remember:** Open hit preimages with closed convex Banach values let paracompact partitions of unity glue Michael selections.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#3991. MSC 54C65 (Selections in general topology), 54D20, 54B17. arXiv math.GN. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let F send each point x of X to a subset F(x) of a Banach space. F is lower semicontinuous if, for every open U, the points x where F(x) meets U form an open set. A continuous selection is a continuous s with s(x) ∈ F(x) for every x.

**Problem.** Let A be a closed subspace of X, let f : A → Y be continuous, and let X and Y be paracompact Hausdorff. Then the space made by gluing X to Y along f is paracompact Hausdorff.

**How the definition helps.** By Michael's theorem, a T₁ space is paracompact Hausdorff exactly when every lower semicontinuous map with nonempty closed convex values has a continuous selection (our own). Select on Y, pull back along f to A, and extend over X by Michael's relative selection theorem (our own). The glued space is T₁ because both pieces are T₁ and A is closed (our own).

**nLab:** [colimits of paracompact Hausdorff spaces](https://ncatlab.org/nlab/show/colimits+of+paracompact+Hausdorff+spaces). It says: “The relevant result, due to Ernest Michael, is particularly well-adapted to the study of colimits.”

**Sources:**

- [Ernest Michael, Continuous selections I, Annals of Mathematics 63 (1956) 361–382](https://doi.org/10.2307/1969615)

### Tychonoff cubes classify every Tychonoff space as a compact-cube subspace

**Remember:** Evaluating all continuous X → \[0, 1\] embeds any Tychonoff space into a compact cube \[0, 1\]<sup>κ</sup>, building βX.

*True by definition.* Rank \#4026. MSC 54C25 (Embedding), 54D15, 54D35. arXiv math.GN. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For any cardinal κ, the Tychonoff cube \[0, 1\]<sup>κ</sup> is the product of κ copies of \[0, 1\] with the product topology.

**Problem.** A space is Tychonoff if and only if it embeds into a Tychonoff cube \[0, 1\]<sup>κ</sup> (with κ = w(X)), and taking the closure of X inside \[0, 1\]<sup>C(X, \[0, 1\])</sup> constructs the Stone–Čech compactification βX directly.

**How the definition helps.** By Tychonoff's theorem every cube \[0, 1\]<sup>κ</sup> is compact Hausdorff, while complete regularity supplies enough \[0, 1\]-valued functions to separate points and closed sets (our own). The evaluation map into the cube is therefore an embedding automatically, turning compactification into simple closure inside a cube (our own).

**Wikipedia:** [Tychonoff cube](https://en.wikipedia.org/wiki/Tychonoff_cube), [Tychonoff space](https://en.wikipedia.org/wiki/Tychonoff_space). It says: “the Tychonoff cube is the generalization of the unit cube from the product of a finite number of unit intervals to the product of an infinite, even uncountable number of unit intervals. A topological space is Tychonoff if and only if it can be embedded in a Tychonoff cube.”

**Sources:**

- R. Engelking, General Topology, §2.3 (1989)

### Locally convex targets extend metric closed-subset maps into the convex hull

**Remember:** Weighted convex averages over a canonical open cover of X ∖ A extend any metric closed-set map into a locally convex space.

*Makes the theorem clean to state or prove.* Rank \#4838. MSC 54C20 (Extension of maps), 54E35, 46A03. arXiv math.GN, math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A topological vector space L is locally convex if every neighborhood of 0 contains a convex neighborhood; a Dugundji extension extends f : A → L continuously from closed A ⊆ X to F : X → conv(f(A)).

**Problem.** Dugundji's extension theorem: every continuous map from a closed subset A of a metrizable space X into a locally convex space L extends continuously to X with image inside the convex hull of f(A), making every convex subset of L an absolute extensor for metric spaces.

**How the definition helps.** Choosing a locally finite cover of X ∖ A by small balls shrinking near A and assigning each ball a nearest point a<sub>U</sub> ∈ A lets a partition of unity form convex combinations ∑ φ<sub>U</sub>(x) f(a<sub>U</sub>) directly inside conv(f(A)) (our own). Local convexity ensures that nearby convex combinations of values near f(a) stay inside every convex neighborhood of f(a) (our own).

**Wikipedia:** [Dugundji extension theorem](https://en.wikipedia.org/wiki/Dugundji_extension_theorem). It says: “Let X be a metrizable space, A a closed subset of X, and L a locally convex topological vector space. Then: Every continuous map f:A→L admits a continuous extension F:X→L such that the image F(X) is contained in the convex hull of f(A).”

**Sources:**

- J. Dugundji, An extension of Tietze's theorem, Pacific J. Math. 1 (1951)

### Bounded extension (C\*-embedding) characterizes βX among compactifications

**Remember:** Defining S ⊆ X as C\*-embedded when every bounded continuous f : S → ℝ extends uniquely characterizes X ⊆ βX.

*True by definition.* Rank \#5695. MSC 54C45 (C- and C<sup>\*-embedding</sup>), 54D35. arXiv math.GN. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A subspace S of a topological space X is C\*-embedded in X if every bounded continuous real-valued function on S extends to a continuous function on X.

**Problem.** Among all Hausdorff compactifications K of a Tychonoff space X, K equals the Stone–Čech compactification βX if and only if X is C\*-embedded in K; moreover, S ⊆ X is C\*-embedded iff completely separated sets in S stay completely separated in X (Urysohn's extension theorem).

**How the definition helps.** Using bounded real functions as coordinates turns extension of every f ∈ C\*(X) into extension of every continuous map into a compact cube \[a, b\]<sup>I</sup>, which immediately yields the full universal property of βX (our own). The hard work in Urysohn's extension theorem is the dyadic Tietze-style iteration building an extension from complete separation (our own).

**Wikipedia:** [Stone–Čech compactification](https://en.wikipedia.org/wiki/Stone%E2%80%93%C4%8Cech_compactification). It says: “A primary motivation for the Stone–Čech compactification is to ensure that arbitrary bounded continuous functions on the original space can be extended to the compactification. embedding the space into a high-dimensional product space—with one coordinate for every possible bounded continuous function—allows all such functions to extend.”

**Sources:**

- L. Gillman and M. Jerison, Rings of Continuous Functions, Ch. 1 &amp; 6 (1960)

### Upper and lower hemicontinuity split set-valued continuity into two dual tests

**Remember:** Splitting set-valued preimages into containment (upper) and hit (lower) separates closed graphs from selections.

*Makes the theorem clean to state or prove.* Rank \#5731. MSC 54C60 (Set-valued maps in general topology), 47H04. arXiv math.GN, math.OC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A set-valued map F : X ⇉ Y is upper hemicontinuous if {x : F(x) ⊆ U} is open for every open U ⊆ Y, and lower hemicontinuous if {x : F(x) ∩ U ≠ ∅} is open for every open U ⊆ Y.

**Problem.** Upper hemicontinuity with compact values is equivalent to a closed graph into compact Hausdorff Y (driving Kakutani's fixed-point theorem), while lower hemicontinuity is the exact condition needed for Michael continuous selections.

**How the definition helps.** For single-valued maps, f(x) ∈ U means both {f(x)} ⊆ U and {f(x)} ∩ U ≠ ∅, so the two conditions coincide; for set-valued maps they diverge into outer-closure stability (upper) versus inner-approximation stability (lower) (our own). Separating them lets each theorem demand only the half it actually uses (our own).

**Wikipedia:** [Hemicontinuity](https://en.wikipedia.org/wiki/Hemicontinuity), [Closed graph property](https://en.wikipedia.org/wiki/Closed_graph_property). It says: “upper hemicontinuity and lower hemicontinuity are extensions of the notions of upper and lower semicontinuity of single-valued functions to set-valued functions. A set-valued function that is both upper and lower hemicontinuous is said to be continuous in an analogy to the property of the same name for single-valued functions.”

**Sources:**

- C. Berge, Topological Spaces (1963)

### Pointwise limits of continuous maps have continuity points on every closed set

**Remember:** Defining Baire class 1 as pointwise limits of continuous maps makes every restriction to a closed set have continuity points.

*Makes the theorem clean to state or prove.* Rank \#5766. MSC 54C08 (Weak and generalized continuity), 26A21, 54E52. arXiv math.GN, math.CA. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A function f : X → ℝ is of Baire class 1 if it is the pointwise limit of a sequence of continuous functions; higher Baire classes α iterate pointwise limits transfinitely.

**Problem.** Baire's characterization theorem: on a Polish (or Banach) space X, f : X → ℝ is Baire class 1 if and only if for every nonempty closed subset K ⊆ X, the restriction f\|<sub>K</sub> has a point of continuity (and continuity points form a dense G\_δ).

**How the definition helps.** Stratifying discontinuous functions by how many pointwise-limit steps separate them from continuity puts derivatives and indicator functions of closed sets into class 1 (our own). Baire category on each closed subspace K then forces every class-1 limit to stabilize on an open subset of K, yielding points of continuity (our own).

**Wikipedia:** [Baire function](https://en.wikipedia.org/wiki/Baire_function). It says: “The Baire class 1 functions are those functions which are the pointwise limit of a sequence of Baire class 0 functions. The Baire Characterisation Theorem states that a real valued function f defined on a Banach space X is a Baire-1 function if and only if for every non-empty closed subset K of X, the restriction of f to K has a point of continuity relative to the topology of K.”

**Sources:**

- A. S. Kechris, Classical Descriptive Set Theory, §24 (1995)

### Absolute retracts equate closed-embedding retraction with global extension

**Remember:** Requiring X to retract from every closed metric embedding equates AR spaces with global extensors for closed subsets.

*True by definition.* Rank \#6487. MSC 54C55 (Absolute neighborhood extensor, absolute extensor, absolute neighborhood retract (ANR), absolute retract spaces (general properties)), 54C15, 54C20. arXiv math.GN, math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A metric space X is an absolute retract (AR) if for every closed embedding X ↪︎ Y into a metric space Y, the image of X is a retract of Y.

**Problem.** A metric space is an absolute retract if and only if it is an absolute extensor (every continuous map from a closed subset of any metric space into X extends globally), generalizing Tietze's theorem from ℝ to all convex sets and Hilbert cubes.

**How the definition helps.** Given an extensor X, extending id<sub>X</sub> from X ↪︎ Y gives the retraction at once; conversely, embedding any AR space X as a closed subset of a normed space (via Kuratowski–Wojdysławski) lets Dugundji's theorem extend into the normed space and then retract back onto X (our own).

**Wikipedia:** [Absolute neighborhood retract](https://en.wikipedia.org/wiki/Absolute_neighborhood_retract). It says: “Given a class 𝔠 of topological spaces, an absolute retract for 𝔠 is a topological space X in 𝔠 such that for each closed embedding X↪︎Y into a space Y in 𝔠, X (that is, the image of X) is a retract of Y.”

**Sources:**

- K. Borsuk, Theory of Retracts (1967)

### Weakly measurable closed-valued maps into Polish spaces admit measurable selections

**Remember:** Asking hit-sets {ω : ψ(ω) ∩ U ≠ ∅} to be measurable lets countable Polish meshes inductively pick a measurable selection.

*Makes the theorem clean to state or prove.* Rank \#6529. MSC 54C65 (Selections in general topology), 28B20. arXiv math.GN, math.OC. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A multifunction ψ from a measurable space (Ω, ℱ) to nonempty closed subsets of a space X is ℱ-weakly measurable if {ω ∈ Ω : ψ(ω) ∩ U ≠ ∅} ∈ ℱ for every open set U ⊆ X; a selection satisfies f(ω) ∈ ψ(ω) for all ω.

**Problem.** Kuratowski–Ryll-Nardzewski measurable selection theorem: every weakly measurable multifunction from (Ω, ℱ) into nonempty closed subsets of a Polish space X admits an ℱ-ℬ(X)-measurable selection.

**How the definition helps.** Weak measurability is the exact measurable counterpart of lower hemicontinuity: given a countable dense set {x<sub>k</sub>} in a complete metric on X, choosing the least index k whose 2⁻ⁿ-ball meets ψ(ω) near the previous pick is manifestly ℱ-measurable at each stage (our own). Completeness and closed values guarantee the Cauchy sequence converges to a measurable point inside ψ(ω) (our own).

**Wikipedia:** [Kuratowski and Ryll-Nardzewski measurable selection theorem](https://en.wikipedia.org/wiki/Kuratowski_and_Ryll-Nardzewski_measurable_selection_theorem). It says: “Let X be a Polish space, ℬ(X) the Borel σ-algebra of X, (Ω,ℱ) a measurable space and ψ a multifunction on Ω taking values in the set of nonempty closed subsets of X. Suppose that ψ is ℱ-weakly measurable, that is, for every open subset U of X, we have {ω:ψ(ω)∩U≠∅}∈ℱ. Then ψ has a selection that is ℱ-ℬ(X)-measurable.”

**Sources:**

- K. Kuratowski and C. Ryll-Nardzewski, A general theorem on selectors, Bull. Acad. Polon. Sci. 13 (1965)

### Compact preimages make proper maps extend to one-point compactifications

**Remember:** Defining proper maps by compact preimages matches neighborhoods of ∞ so maps extend over compactifications.

*True by definition.* Rank \#7156. MSC 54C10 (Special maps on topological spaces (open, closed, perfect, etc.)), 54D35. arXiv math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A continuous map is proper if the inverse image of every compact set is compact.

**Problem.** Every proper map between locally compact Hausdorff spaces extends continuously between their one-point compactifications, sending infinity to infinity.

**How the definition helps.** A basic neighbourhood of infinity is infinity together with the complement of a compact K (our own). Its preimage is infinity together with the complement of the compact set f⁻¹(K), so it is open (our own). On the original domain the extension is the given continuous map (our own).

**Wikipedia:** [Proper map](https://en.wikipedia.org/wiki/Proper_map). It says: “a function between topological spaces is called proper if inverse images of compact subsets are compact.”

**Sources:** none listed.

### Generating a σ-algebra from compactly supported maps keeps Baire measures regular

**Remember:** Restricting from all Borel sets to the σ-algebra generated by C<sub>c</sub>(X) makes every finite Baire measure automatically regular.

*Rules out counterexamples.* Rank \#7194. MSC 54C50 (Topology of special sets defined by functions), 28C15. arXiv math.GN, math.FA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** On a locally compact Hausdorff space X, the Baire σ-algebra is the smallest σ-algebra making every compactly supported continuous function f ∈ C<sub>c</sub>(X) measurable (equivalently generated by compact G\_δ sets).

**Problem.** Every finite Baire measure on a locally compact Hausdorff space is automatically regular (approximated by compact G\_δ sets inside and open σ-compact sets outside) and extends uniquely to a regular Borel measure.

**How the definition helps.** On non-second-countable spaces like ω₁ + 1, arbitrary closed sets can evade continuous functions and produce non-regular Borel measures (our own). Restricting the σ-algebra to sets carved out by C<sub>c</sub>(X) ensures every measurable set inherits countable approximability from continuous functions (our own).

**Wikipedia:** [Baire set](https://en.wikipedia.org/wiki/Baire_set). It says: “the Baire sets of a locally compact Hausdorff space form the smallest σ-algebra such that all compactly supported continuous functions are measurable. Baire sets avoid some pathological properties of Borel sets on spaces without a countable base for the topology.”

**Sources:**

- P. R. Halmos, Measure Theory, Ch. X (1950)

### Unbounded extension (C-embedding) characterizes Hewitt realcompactification

**Remember:** Defining S ⊆ X as C-embedded when all continuous f : S → ℝ extend isolates Hewitt's realcompactification νX inside βX.

*True by definition.* Rank \#9078. MSC 54C45 (C- and C<sup>\*-embedding</sup>), 54D60. arXiv math.GN. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A subspace S ⊆ X is C-embedded in X if every continuous (not necessarily bounded) function f : S → ℝ extends continuously to X. Inside βX, the Hewitt realcompactification νX consists of all points where every f ∈ C(X) extends to a finite real value.

**Problem.** A Tychonoff space X is C-embedded in νX, every continuous map from X into a realcompact space extends uniquely to νX, and X is realcompact iff it admits no strictly larger Tychonoff superspace in which it is dense and C-embedded.

**How the definition helps.** Requiring unbounded functions (not just bounded ones) to extend forces an extension point p ∈ βX to give a real residue field C(X)/M<sub>p</sub> ≅ ℝ rather than hyperreal infinities (our own). Thus νX is literally the largest dense C-embedded superspace of X, mirroring how βX is the largest dense C\*-embedded compact superspace (our own).

**Wikipedia:** [Realcompact space](https://en.wikipedia.org/wiki/Realcompact_space). It says: “a topological space is said to be realcompact if it is completely regular Hausdorff and it contains every point of its Stone–Čech compactification that is real (meaning that the quotient field at that point of the ring of real functions is the reals). The (Hewitt) realcompactification υX of a topological space X consists of the real points of its Stone–Čech compactification βX.”

**Sources:**

- L. Gillman and M. Jerison, Rings of Continuous Functions, Ch. 8 (1960)

### Hemicompactness metrizes compact-open function spaces

**Remember:** A countable compact cofinal family K<sub>n</sub> turns compact-open convergence into a countable family of sup norms.

*Rules out counterexamples.* Rank \#9117. MSC 54C35 (Function spaces in general topology). arXiv math.GN. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Hausdorff space is hemicompact if it has compact subsets K₁, K₂, … such that every compact subset lies inside some Kₙ.

**Problem.** Continuous maps from a hemicompact space to a metric space form a metrizable space in the compact-open topology.

**How the definition helps.** Every compact set lies in some Kₙ, so uniform convergence on each Kₙ is uniform convergence on all compact sets (our own). Sum the supremum distances on the sets Kₙ, capped at one and weighted by 2⁻ⁿ, with empty Kₙ counting zero (our own). This metric gives uniform convergence on compact sets, which is the compact-open topology (our own). The rationals are not hemicompact: points xₙ outside Kₙ within 1/n of zero, with zero, form a compact set in no Kₙ (our own).

**Wikipedia:** [Hemicompact space](https://en.wikipedia.org/wiki/Hemicompact_space). It says: “defines a metric on C(X,M) which induces the compact-open topology.”

**Sources:** none listed.

### Absolute neighborhood retracts preserve local extension from closed subsets

**Remember:** Being a neighborhood retract in closed metric embeddings extends closed-subset maps to open neighborhoods.

*True by definition.* Rank \#10659. MSC 54C55 (Absolute neighborhood extensor, absolute extensor, absolute neighborhood retract (ANR), absolute retract spaces (general properties)). arXiv math.GN. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A space Y is an absolute neighbourhood extensor for metric spaces if it satisfies one extension condition. Every continuous map into Y from a closed subset A of a metric space extends continuously over some open neighbourhood of A. An absolute neighbourhood retract is a metrizable space that is a retract of a neighbourhood in every metric space containing it as a closed subset.

**Problem.** A retract of a metrizable absolute neighbourhood extensor is an absolute neighbourhood extensor. So a retract of a metrizable absolute neighbourhood retract is again an absolute neighbourhood retract.

**How the definition helps.** Regard a map into the retract as a map into Y, extend it over a neighbourhood, and compose with the retraction (our own). Dugundji's theorem says that for metrizable spaces the neighbourhood retracts are exactly the neighbourhood extensors, which gives the second claim (our own).

**Wikipedia:** [Absolute neighborhood retract](https://en.wikipedia.org/wiki/Absolute_neighborhood_retract). It says: “For each metric space X and closed subset A ⊂ X, each A → Y extends to a neighborhood of A”

**Sources:**

- [James Dugundji, An extension of Tietze’s theorem (1951)](https://doi.org/10.2140/pjm.1951.1.353)

### Proper maps make the space of ends a functor

**Remember:** Requiring compact preimages pulls back complements of compact sets, making the space of ends functorial.

*Rules out counterexamples. Confidence: medium.* Rank \#11222. MSC 54C10 (Special maps on topological spaces (open, closed, perfect, etc.)), 55P57. arXiv math.GN, math.GT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An end of X picks, for each compact K ⊆ X, one connected component of the closure of X ∖ K, compatibly as K grows. The end space e(X) is the set of ends, as a subspace of the product of these discrete sets of components (our own). A continuous map is proper if every compact set has compact preimage.

**Problem.** A proper map f : X → Y induces a continuous map e(X) → e(Y), and this respects composition. So the space of ends is a functor on spaces and proper maps.

**How the definition helps.** Given an end of X and a compact K in Y, take its component outside the compact set f⁻¹(K) (our own). By continuity it lands in one component of the closure of Y ∖ K, giving a continuous map that respects composition (our own). The constant map ℝ → {0} is not proper, and ℝ has two ends while a point has none (our own).

**nLab:** [proper homotopy theory](https://ncatlab.org/nlab/show/proper+homotopy+theory). It says: “The assignment sending X to e(X) cannot be functorial on the category of spaces and continuous maps, since the contracting map ℝ → {0} is continuous”

**Sources:**

- [Hans Freudenthal, Über die Enden topologischer Räume und Gruppen, Mathematische Zeitschrift 33 (1931) 692–713](https://doi.org/10.1007/BF01174375)

### Universal extension makes Stone–Čech βX map onto every compactification

**Remember:** Defining βX by universal continuous extension forces it to map onto every compact Hausdorff compactification of X.

*True by definition.* Rank \#361. MSC 54D35 (Extensions of spaces (compactifications, supercompactifications, completions, etc.)), 54C20, 40H05. arXiv math.GN, math.FA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A Stone–Čech compactification of a Tychonoff space X is a compact Hausdorff space βX that contains X as a dense subspace. Every continuous map from X to a compact Hausdorff space must extend uniquely to a continuous map on βX. Tychonoff means that X is a subspace of some compact Hausdorff space.

**Problem.** Let K be a Hausdorff compactification of X, a compact Hausdorff space with a dense copy of X. Then there is a unique continuous surjection βX → K that is the identity on X.

**How the definition helps.** The embedding into K extends uniquely by the defining property. Its extended image is compact and therefore closed in K (our own). This image contains the dense copy of X, so it equals K (our own).

**Wikipedia:** [Stone–Čech compactification](https://en.wikipedia.org/wiki/Stone%E2%80%93%C4%8Cech_compactification). It says: “any continuous map from X into any other compact Hausdorff space factors uniquely through βX.”

**Sources:**

- [Eduard Čech, On Bicompact Spaces (1937)](https://doi.org/10.2307/1968839)

### Compactly generated spaces make the exponential law hold for all spaces

**Remember:** Testing openness on compact Hausdorff probes builds a convenient category where C(X × Y, Z) ≅ C(X, C(Y, Z)).

*Makes the theorem clean to state or prove.* Rank \#526. MSC 54D50 (k-spaces), 18F60, 55U40. arXiv math.GN, math.AT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A space X is compactly generated if continuous maps from compact Hausdorff spaces detect its open sets. Specifically, U ⊆ X is open exactly when every such map into X has open preimage of U.

**Problem.** The compactly generated spaces include CW complexes, manifolds and locally compact Hausdorff spaces, and they form a cartesian closed category. So Map(X × Y, Z) ≅ Map(X, Map(Y, Z)) holds for all compactly generated X, Y and Z.

**How the definition helps.** A map out of a compactly generated space is continuous if its composite with every continuous map from a compact Hausdorff space is continuous (our own). For compact Hausdorff K and L, continuous maps K × L → Z match continuous maps K → Map(L, Z) in the compact-open topology (our own). Give products and mapping spaces the compactly generated refinement of their usual topologies, so that such maps decide continuity (our own). Then a map X × Y → Z is continuous exactly when its curried form X → Map(Y, Z) is continuous (our own).

**nLab:** [compactly generated topological space](https://ncatlab.org/nlab/show/compactly+generated+topological+space), [convenient category of topological spaces](https://ncatlab.org/nlab/show/convenient+category+of+topological+spaces). It says: “As opposed to general topological spaces, compactly generated spaces form a cartesian closed category while still being general enough for most purposes of general topology”

**Sources:**

- [Norman E. Steenrod, A convenient category of topological spaces, Michigan Mathematical Journal 14 (1967) 133–152](https://doi.org/10.1307/mmj/1028999711)
- [David Gale, Compact sets of functions and function rings, Proc. AMS 1 (1950) 303–308](https://doi.org/10.2307/2032373)

### σ-locally finite bases give an exact metrization theorem

**Remember:** Stratifying a base into countably many locally finite layers makes Nagata–Smirnov metrizability an if-and-only-if.

*Makes the theorem clean to state or prove.* Rank \#908. MSC 54D70 (Base properties of topological spaces), 54E35. arXiv math.GN. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A base is σ-locally finite if it splits into countably many locally finite layers. In each layer, every point has a neighbourhood that meets only finitely many sets.

**Problem.** Nagata–Smirnov: a space is metrizable if and only if it is regular, Hausdorff, and has a σ-locally finite base.

**How the definition helps.** A metric supplies such a base: by Stone's theorem each cover by balls of radius 1/n has a locally finite open refinement (our own). Together these refinements form a base (our own), and the Nagata–Smirnov theorem gives the converse for regular Hausdorff spaces. Uncountable discrete metric spaces qualify, since their singletons form a locally finite base (our own).

**Wikipedia:** [Nagata–Smirnov metrization theorem](https://en.wikipedia.org/wiki/Nagata%E2%80%93Smirnov_metrization_theorem), [Metrizable space](https://en.wikipedia.org/wiki/Metrizable_space). It says: “Unlike Urysohn's metrization theorem, which provides only a sufficient condition for metrizability, this theorem provides both a necessary and sufficient condition for a topological space to be metrizable.”

**Sources:**

- [Nagata, J. (1950). On a necessary and sufficient condition of metrizability. Journal of the Institute of Polytechnics, Osaka City University, Series A 1, 93–100.](https://core.ac.uk/download/pdf/35260599.pdf)
- [Bing, R. H. (1951). Metrization of Topological Spaces. Canadian Journal of Mathematics 3, 175–186.](https://doi.org/10.4153/CJM-1951-022-3)

### Compact Hausdorff spaces are the algebras of the ultrafilter monad

**Remember:** Mapping each ultrafilter to its unique limit turns compact Hausdorff spaces into algebraic modules over β.

*Makes the theorem clean to state or prove.* Rank \#3343. MSC 54D30 (Compactness), 54A20, 18C15. arXiv math.GN, math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An ultrafilter on X is a family of subsets, closed under supersets and finite intersections, that contains exactly one of each subset and its complement. It converges to a point x of a space X if it contains every neighbourhood of x. A β-algebra is a set X with a map from its set βX of ultrafilters to X, obeying two laws that we omit.

**Problem.** Compact Hausdorff spaces are the same as β-algebras, where the map βX → X sends each ultrafilter to its limit. Continuous maps are exactly the maps that commute with these limit maps.

**How the definition helps.** A space is compact exactly when every ultrafilter has a limit, and Hausdorff exactly when no ultrafilter has two limits. So in a compact Hausdorff space, taking limits is a map βX → X (our own). Manes's theorem shows that these limit maps are exactly the β-algebras, and that continuous maps are exactly the algebra homomorphisms (our own).

**nLab:** [compact Hausdorff space](https://ncatlab.org/nlab/show/compact+Hausdorff+space), [relational beta-module](https://ncatlab.org/nlab/show/relational+beta-module), [ultrafilter](https://ncatlab.org/nlab/show/ultrafilter). It says: “compactness is equivalent to having every ultrafilter converge to some point, and Hausdorffness to having that point be unique.”

**Sources:**

- [Michael Barr, Relational algebras, in: Reports of the Midwest Category Seminar IV, Lecture Notes in Mathematics 137, Springer 1970, 39–55](https://www.math.mcgill.ca/barr/papers/relalgs.pdf)
- [Saunders Mac Lane, Categories for the Working Mathematician, Section VI.9, Graduate Texts in Mathematics 5, Springer (1971; Crossref gives 1978 for this DOI)](https://doi.org/10.1007/978-1-4757-4721-8)

### Right-continuous addition on the ultrafilter space βℕ guarantees idempotents

**Remember:** Right-continuous addition on compact βℕ guarantees an idempotent p + p = p by Ellis–Numakura, proving Hindman.

*Makes the theorem clean to state or prove.* Rank \#3386. MSC 54D80 (Special constructions of topological spaces (spaces of ultrafilters, etc.)), 54D35, 05D10. arXiv math.GN, math.CO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The ultrafilter space βℕ equips all ultrafilters on ℕ with basic clopen sets {p : A ∈ p} (A ⊆ ℕ); extending addition by A ∈ p + q iff {n : A − n ∈ q} ∈ p makes (βℕ, +) a compact right-topological semigroup.

**Problem.** By the Ellis–Numakura lemma, every compact nonempty semigroup with one-sided continuous multiplication has an idempotent p + p = p; applying this to βℕ proves Hindman's finite-sums theorem (every finite coloring of ℕ has a monochromatic IP set) in five lines.

**How the definition helps.** Compactness and Zorn's lemma yield a minimal nonempty compact subsemigroup M ⊆ βℕ; right-continuity makes M + p a compact subsemigroup, forcing M + p = M and pinning down an idempotent p + p = p (our own). Every set in an idempotent ultrafilter then shifts back into itself repeatedly, producing an infinite finite-sums set effortlessly (our own).

**Wikipedia:** [Ellis–Numakura lemma](https://en.wikipedia.org/wiki/Ellis%E2%80%93Numakura_lemma), [IP set](https://en.wikipedia.org/wiki/IP_set). It says: “the Ellis–Numakura lemma states that if S is a non-empty semigroup with a topology such that S is a compact space and the product is semi-continuous, then S has an idempotent element p, (that is, with pp = p). Applying this lemma to the Stone–Čech compactification βN of the natural numbers shows that there are idempotent elements in βN.”

**Sources:**

- N. Hindman and D. Strauss, Algebra in the Stone–Čech Compactification (1998)

### Stone–Čech remainders of σ-compact locally compact spaces are sub-Stonean

**Remember:** Isolating the corona βX ∖ X captures behavior at infinity; for σ-compact locally compact X it is compact and sub-Stonean.

*Makes the theorem clean to state or prove.* Rank \#7231. MSC 54D40 (Remainders in general topology), 54D35. arXiv math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Stone–Čech remainder (or corona) of a Tychonoff space X is the complement X\* = βX ∖ X inside its Stone–Čech compactification βX.

**Problem.** X\* is compact if and only if X is locally compact; when X is σ-compact and locally compact Hausdorff, its corona βX ∖ X is a compact sub-Stonean space (disjoint open σ-compact sets have disjoint closures), and under CH the remainder ℕ\* = βℕ ∖ ℕ is the unique Parovičenko space.

**How the definition helps.** Because a locally compact space is open in every Hausdorff compactification, its remainder βX ∖ X is closed and therefore compact, packaging all non-convergent asymptotic directions into a compact space (our own). The C\*-embedding of X into βX then translates asymptotic separation on X into clopen separation on the corona (our own).

**Wikipedia:** [Stone–Čech remainder](https://en.wikipedia.org/wiki/Stone%E2%80%93%C4%8Cech_remainder), [Stone–Čech compactification](https://en.wikipedia.org/wiki/Stone%E2%80%93%C4%8Cech_compactification). It says: “the Stone–Čech remainder of a topological space X, also called the corona or corona set, is the complement βX \\ X of the space in its Stone–Čech compactification βX. The Stone–Čech remainder of a σ-compact and locally compact Hausdorff space is a sub-Stonean space, i.e., any two open σ-compact disjoint subsets have disjoint compact closures.”

**Sources:**

- R. C. Walker, The Stone–Čech Compactification (1974)
- K. Grove and G. K. Pedersen, Sub-Stonean spaces and corona sets, J. Funct. Anal. 56 (1984)

### Full normality via star refinements proves metric spaces are paracompact

**Remember:** Star refinements encode local finiteness in one cover axiom, proving metric spaces are paracompact (Stone).

*Makes the theorem clean to state or prove.* Rank \#7965. MSC 54D20 (Noncompact covering properties (paracompact, Lindelöf, etc.)), 54D15. arXiv math.GN. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A space is fully normal if each open cover has an open star refinement. In a star refinement, each member together with all members meeting it lies in one original cover member.

**Problem.** Stone's theorem says that every metric space is paracompact: every open cover has a locally finite open refinement. So every metric space has partitions of unity for every open cover.

**How the definition helps.** Metric ball refinements give full normality, and Stone’s equivalence turns full normality into paracompactness for Hausdorff spaces. Every metric space is Hausdorff (our own). The partition-of-unity theorem for paracompact Hausdorff spaces gives a partition subordinate to each open cover (our own).

**Wikipedia:** [Paracompact space](https://en.wikipedia.org/wiki/Paracompact_space). It says: “The proof that all metrizable spaces are fully normal is easy. When it was proved by A.H. Stone that for Hausdorff spaces full normality and paracompactness are equivalent, he implicitly proved that all metrizable spaces are paracompact.”

**Sources:**

- [Stone, A. H. (1948). Paracompactness and product spaces. Bulletin of the American Mathematical Society 54, 977–982.](https://doi.org/10.1090/S0002-9904-1948-09118-2)

### Components outside compact sets define ends and Freudenthal's end compactification

**Remember:** Compatible connected components outside growing compact sets K<sub>n</sub> define ends and Freudenthal's compactification.

*Makes the theorem clean to state or prove.* Rank \#8004. MSC 54D40 (Remainders in general topology), 54D35, 55P57. arXiv math.GN, math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Given an exhaustion K₁ ⊆ K₂ ⊆ … of a space X by compact sets, an end of X is a nested sequence U₁ ⊇ U₂ ⊇ … where each U<sub>n</sub> is a connected component of X ∖ K<sub>n</sub>. Adding the space of ends yields the Freudenthal end compactification.

**Problem.** The number and topology of ends do not depend on the chosen exhaustion; the end compactification is the maximal compactification with zero-dimensional remainder, and a finitely generated group has 0, 1, 2, or infinitely many ends (Freudenthal–Hopf, Stallings).

**How the definition helps.** Quoting components outside every compact K<sub>n</sub> filters out all local wiggliness and counts purely the distinct connected routes to infinity (our own). Because any two compact exhaustions cofinally interleave each other, the resulting inverse limit of discrete component sets is canonical and automatically totally disconnected (our own).

**Wikipedia:** [End (topology)](https://en.wikipedia.org/wiki/End_%28topology%29). It says: “the ends of a topological space are, roughly speaking, the connected components of the "ideal boundary" of the space. That is, each end represents a topologically distinct way to move to infinity within the space. Adding a point at each end yields a compactification of the original space, known as the end compactification.”

**Sources:**

- H. Freudenthal, Über die Enden topologischer Räume und Gruppen, Math. Z. 33 (1931)

### Discretizing the dual builds the Bohr compactification of LCA groups

**Remember:** Defining Bohr compactification universally lets Pontryagin duality build it by discretizing the character group.

*True by definition. Confidence: medium.* Rank \#8041. MSC 54D35 (Extensions of spaces (compactifications, supercompactifications, completions, etc.)), 43A40, 22B05. arXiv math.GN, math.FA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The Bohr compactification of a topological group G is a continuous homomorphism b from G into a compact Hausdorff group. Every continuous homomorphism from G into a compact Hausdorff group must factor uniquely through b. The Pontryagin dual of a locally compact abelian group is its group of continuous homomorphisms to the circle, with the compact-open topology.

**Problem.** Let G be a locally compact Hausdorff abelian group, and let H be its Pontryagin dual with the discrete topology. Then the dual of H, with the evaluation map from G, is the Bohr compactification of G.

**How the definition helps.** A continuous homomorphism from G into a compact abelian group K dualizes to a homomorphism from the dual of K to H (our own). The dual of K is discrete, so this homomorphism is continuous, whatever the topology on H (our own). Dualizing back extends the map over the dual of H, uniquely because G has dense image there (our own). A compact target need not be abelian, but the closure of the image of G in it is abelian (our own).

**Wikipedia:** [Pontryagin duality](https://en.wikipedia.org/wiki/Pontryagin_duality), [Bohr compactification](https://en.wikipedia.org/wiki/Bohr_compactification). It says: “is a morphism into a compact group which is easily shown to satisfy the requisite universal property.”

**Sources:** none listed.

### Core-compactness characterizes all exponentiable topological spaces

**Remember:** Way-below open neighborhoods V ≪ U capture exactly the spaces Y for which (−) × Y preserves all quotient maps.

*Makes the theorem clean to state or prove.* Rank \#9151. MSC 54D45 (Local compactness, σ-compactness), 18F60, 06B35. arXiv math.GN, math.CT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Open V is way below open U, written V ≪ U, if every open cover of U has a finite subfamily covering V. A space is core-compact if every point x in every open U has an open neighborhood V with V ≪ U.

**Problem.** A space X is exponentiable exactly when it is core-compact. Exponentiable means that the functor X × (−) on topological spaces has a right adjoint, the function space Y ↦ Yˣ.

**How the definition helps.** For core-compact X, the sets {f ∣ V ≪ f⁻¹(W)} generate a suitable topology on the continuous maps X → Y (our own). Here V ≪ f⁻¹(W) replaces the compact-open test that f sends a compact set into W (our own). The Day–Kelly theorem shows that X × (−) has a right adjoint exactly when X is core-compact (our own).

**nLab:** [exponential law for spaces](https://ncatlab.org/nlab/show/exponential+law+for+spaces), [locally compact topological space](https://ncatlab.org/nlab/show/locally+compact+topological+space), [locally compact locale](https://ncatlab.org/nlab/show/locally+compact+locale). It says: “An object X of Top is exponentiable if and only if it is core-compact.”

**Sources:**

- [Karl H. Hofmann, Jimmie D. Lawson, The spectral theory of distributive continuous lattices, Trans. AMS 246 (1978) 285–310](https://doi.org/10.1090/S0002-9947-1978-0515540-7)
- [J. M. E. Hyland, Function spaces in the category of locales, in: Continuous Lattices, Lecture Notes in Mathematics 871, Springer (1981) 264–281](https://doi.org/10.1007/BFb0089910)

### Defining sober spaces as points of locales makes products sober

**Remember:** Viewing sober spaces as points of locales makes sobriety a right-adjoint image, closed under products.

*True by definition.* Rank \#9191. MSC 54D10 (Lower separation axioms (T<sub>0</sub>--T<sub>3</sub>, etc.)), 18F70, 54B10. arXiv math.GN, math.CT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A space is sober if it is homeomorphic to the space of points of some locale. A locale is given by a frame, a complete lattice in which finite meets distribute over arbitrary joins. Its points are the maps to {0,1} preserving finite meets and arbitrary joins, with one open set {p ∣ p(a) = 1} per element a.

**Problem.** Every product of sober spaces is sober.

**How the definition helps.** Taking points is right adjoint to taking open sets, so it preserves products (our own). So a product of point spaces is the point space of the product locale, and hence sober (our own).

**nLab:** [sober topological space](https://ncatlab.org/nlab/show/sober+topological+space). It says: “thus sober spaces are precisely those spaces that are the spaces of points of some locale”

**Sources:** none listed.

### Quasicomponents give compact Hausdorff component quotients clopen bases

**Remember:** Grouping points by shared clopen sets matches connected components in compact Hausdorff spaces.

*True by definition. Confidence: medium.* Rank \#9229. MSC 54D05 (Connected and locally connected spaces (general aspects)), 54B15. arXiv math.GN. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The quasicomponent of x is the set of points that lie in exactly the same clopen sets, sets both closed and open, as x.

**Problem.** Collapse each connected component of a compact Hausdorff space to a point. The resulting quotient space has a basis of clopen sets.

**How the definition helps.** In a compact Hausdorff space each quasicomponent is a connected component. So recording membership in each clopen set maps the quotient injectively into a product of two-point discrete spaces (our own). This map is continuous, so compactness makes it an embedding into the Hausdorff product (our own). Basic sets of the product fix finitely many coordinates and are clopen, so they give a clopen basis (our own).

**Paper or page:** [Quasicomponent of Compact Hausdorff Space is Connected](https://proofwiki.org/wiki/Quasicomponent_of_Compact_Hausdorff_Space_is_Connected). It says: “Let C be a quasicomponent of ⟨X, τ⟩. Then C is connected.”

**Sources:** none listed.

### Regularity makes every H-closed Hausdorff space compact

**Remember:** H-closed covers admit finitely many sets with dense union, which regularity upgrades to a finite subcover.

*Rules out counterexamples.* Rank \#9993. MSC 54D25 (\`\`P-minimal'' and \`\`P-closed'' spaces). arXiv math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Hausdorff space is H-closed if every open cover has finitely many members whose closures cover the space.

**Problem.** A regular Hausdorff H-closed space is compact.

**How the definition helps.** Regularity gives an open cover whose members have closures inside members of the original cover (our own). H-closedness gives finitely many of these closures covering the space, so the matching original members form a finite subcover (our own). The unit interval with the rationals also made open is H-closed, not regular and not compact (our own).

**Wikipedia:** [H-closed space](https://en.wikipedia.org/wiki/H-closed_space). It says: “Every regular Hausdorff H-closed space is compact.”

**Sources:** none listed.

### Pseudocompactness plus realcompactness forces compactness

**Remember:** Bounding every real coordinate traps a closed subspace of ℝ<sup>I</sup> inside a Tychonoff cube, making it compact.

*Rules out counterexamples.* Rank \#10693. MSC 54D60 (Realcompactness and realcompactification). arXiv math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A space is realcompact if it embeds as a closed subset of a product of real lines. A space is pseudocompact if every continuous real function on it is bounded.

**Problem.** A pseudocompact realcompact space is compact.

**How the definition helps.** Pseudocompactness bounds each coordinate, so the closed image lies in a product of compact intervals (our own). That product is compact by Tychonoff’s theorem, and the image is closed in it, so the space is compact (our own). The space of countable ordinals is pseudocompact but neither compact nor realcompact (our own).

**Wikipedia:** [Pseudocompact space](https://en.wikipedia.org/wiki/Pseudocompact_space). It says: “For a Hausdorff space X to be compact requires that X be pseudocompact and realcompact”

**Sources:**

- [Edwin Hewitt, Rings of real-valued continuous functions. I (1948)](https://doi.org/10.1090/S0002-9947-1948-0026239-9)

### Fréchet–Urysohn spaces keep every subspace sequential

**Remember:** Requiring every closure point to be a sequence limit passes to subsets, making every subspace sequential.

*True by definition.* Rank \#11935. MSC 54D55 (Sequential spaces). arXiv math.GN. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A space is Fréchet–Urysohn if every point in the closure of a set is the limit of a sequence from that set. A space is sequential if a set is closed whenever it contains the limits of all its convergent sequences.

**Problem.** A space is Fréchet–Urysohn exactly when all of its subspaces are sequential.

**How the definition helps.** A sequence that reaches a closure point still converges in any subspace containing its terms and limit, so subspaces stay Fréchet–Urysohn and hence sequential (our own). Conversely, if x is in the closure of A but not in A, then A is not closed in the subspace A ∪ {x} (our own). Sequentiality there gives a sequence in A with a limit outside A, which can only be x (our own).

**Wikipedia:** [Fréchet–Urysohn space](https://en.wikipedia.org/wiki/Fr%C3%A9chet%E2%80%93Urysohn_space). It says: “Every subspace of X is a sequential space.”

**Sources:** none listed.

### Defining perfect normality by zero sets makes it hereditary

**Remember:** Making every closed set a continuous zero set restricts cleanly to keep every subspace perfectly normal.

*True by definition.* Rank \#12183. MSC 54D15 (Higher separation axioms (completely regular, normal, perfectly or collectionwise normal, etc.)), 54B05. arXiv math.GN. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Call a space perfectly normal if every closed set is a zero set, the set where some continuous real function is zero.

**Problem.** Every subspace of a perfectly normal space is perfectly normal.

**How the definition helps.** A closed set of a subspace A is A ∩ F with F closed in the whole space (our own). If F is the zero set of f, then A ∩ F is the zero set of f restricted to A (our own).

**Wikipedia:** [Normal space](https://en.wikipedia.org/wiki/Normal_space). It says: “Equivalently, X is perfectly normal if and only if every closed set is the zero set of a continuous function.”

**Sources:** none listed.

### Closed embeddings in powers of ℝ keep realcompactness under products

**Remember:** Defining realcompact spaces as closed subspaces of ℝᴵ makes products and closed subspaces realcompact immediately.

*True by definition.* Rank \#12542. MSC 54D60 (Realcompactness and realcompactification), 54B10. arXiv math.GN. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** Call a space realcompact if it is homeomorphic to a closed subspace of a product of copies of the real line.

**Problem.** Every product of realcompact spaces is realcompact.

**How the definition helps.** A product of closed embeddings is a closed embedding, and a product of powers of ℝ is a power of ℝ (our own). So embedding each factor as a closed subspace of a power of ℝ embeds the product as a closed subspace of one power of ℝ (our own).

**Wikipedia:** [Realcompact space](https://en.wikipedia.org/wiki/Realcompact_space). It says: “as a closed subset in some (not necessarily finite) Cartesian power of the reals, with the product topology.”

**Sources:**

- [Edwin Hewitt, Rings of real-valued continuous functions. I (1948)](https://doi.org/10.1090/s0002-9947-1948-0026239-9)

### Maximal closed-set filters build the Wallman compactification of T₁ spaces

**Remember:** Using maximal closed-set filters as points yields a compact T₁ extension for any T₁ space, even non-Tychonoff ones.

*True by definition.* Rank \#12706. MSC 54D35 (Extensions of spaces (compactifications, supercompactifications, completions, etc.)). arXiv math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Wallman extension of a space X has as points the maximal closed-set filters on X. A closed-set filter is a family of nonempty closed sets, closed under finite intersections and under taking larger closed sets. For each closed F, the set F\* of points containing F is closed, and these sets generate the closed sets.

**Problem.** For any nonempty space with closed singletons, its Wallman extension is compact.

**How the definition helps.** By Alexander’s subbase theorem, it is enough that basic closed sets F\* with the finite intersection property share a point (our own). Then the sets F themselves have the finite intersection property, because F\* ∩ G\* = (F ∩ G)\* and ∅\* is empty (our own). A maximal closed-set filter containing all these F is a point of every F\* (our own).

**Wikipedia:** [Wallman compactification](https://en.wikipedia.org/wiki/Wallman_compactification). It says: “The points of the Wallman compactification ωX of a space X are the maximal proper filters in the poset of closed subsets of X.”

**Sources:**

- [Henry Wallman, Lattices and Topological Spaces (1938)](https://doi.org/10.2307/1968717)

### Complete metrizability, not a fixed metric, makes Gδ subsets Polish

**Remember:** Requiring only some complete metric lets Gδ subsets be re-metrized completely, keeping Polish spaces Gδ-closed.

*Makes the theorem clean to state or prove.* Rank \#694. MSC 54E50 (Complete metric spaces), 54H05. arXiv math.GN. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A space is completely metrizable if at least one complete metric gives its topology, even when the metric in hand is not complete. For example, (0, 1) is homeomorphic to ℝ. A Polish space is a separable completely metrizable space.

**Problem.** A subspace of a completely metrizable space is completely metrizable if and only if it is a Gδ set, a countable intersection of open sets. So open subsets of Polish spaces, and the irrational numbers, are Polish spaces.

**How the definition helps.** Alexandrov's theorem says that the subspaces with a compatible complete metric are exactly the Gδ subsets (our own). Open sets are Gδ, the irrationals are Gδ because the rationals are countable, and subspaces of separable metric spaces are separable (our own).

**Wikipedia:** [Polish space](https://en.wikipedia.org/wiki/Polish_space), [Completely metrizable space](https://en.wikipedia.org/wiki/Completely_metrizable_space). It says: “The space (0,1) ⊂ R, the open unit interval, is not a complete metric space with its usual metric inherited from R, but it is completely metrizable since it is homeomorphic to R.”

**Sources:** none listed.

### Gromov–Hausdorff distance compares compact metric spaces up to isometry

**Remember:** Infimizing Hausdorff distance over all ambient isometric embeddings puts a complete metric on compact metric spaces.

*Makes the theorem clean to state or prove.* Rank \#1986. MSC 54E45 (Compact (locally compact) metric spaces), 54E35, 54B20. arXiv math.MG, math.GN. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Gromov–Hausdorff distance d<sub>GH</sub>(X, Y) between two compact metric spaces is the infimum of the Hausdorff distances d<sub>H</sub>(f(X), g(Y)) over all metric spaces Z and isometric embeddings f: X → Z and g: Y → Z.

**Problem.** Gromov–Hausdorff distance is a complete metric on isometry classes of compact metric spaces, and by Gromov's precompactness theorem a family is precompact if and only if its spaces have uniformly bounded diameters and ε-covering numbers.

**How the definition helps.** Minimizing over all common ambient embeddings mods out arbitrary positions and gauges so distance zero means genuine isometry (our own). Uniform ε-net bounds then approximate spaces by finite graphs and yield convergent subsequences via diagonalization (our own).

**Wikipedia:** [Gromov–Hausdorff convergence](https://en.wikipedia.org/wiki/Gromov%E2%80%93Hausdorff_convergence). It says: “This distance measures how far two compact metric spaces are from being isometric. If X and Y are two compact metric spaces, then dGH (X, Y) is defined to be the infimum of all numbers dH(f(X), g(Y)) for all (compact) metric spaces”

**Sources:**

- Mikhail Gromov, Metric Structures for Riemannian and Non-Riemannian Spaces (1999)
- Dmitri Burago, Yuri Burago, and Sergei Ivanov, A Course in Metric Geometry (2001)

### Gromov's four-point inequality captures large-scale negative curvature cleanly

**Remember:** Relaxing the tree four-point law by an additive δ defines Gromov hyperbolicity, invariant under quasi-isometry.

*Makes the theorem clean to state or prove.* Rank \#2657. MSC 54E35 (Metric spaces, metrizability), 54E40. arXiv math.MG, math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** With the Gromov product (y, z)<sub>x</sub> = (d(x, y) + d(x, z) − d(y, z))/2, a metric space X is δ-hyperbolic if (x, z)<sub>w</sub> ≥ min((x, y)<sub>w</sub>, (y, z)<sub>w</sub>) − δ for all x, y, z, w ∈ X (equivalently, geodesic triangles are thin in geodesic spaces).

**Problem.** Gromov hyperbolicity is invariant under quasi-isometries of geodesic spaces, characterizes spaces whose asymptotic cones are real trees, and equips X with a canonical metrizable boundary at infinity ∂X.

**How the definition helps.** Allowing a bounded additive slack δ replaces rigid Riemannian sectional curvature by a purely metric tree-approximation test that survives coarse distortions (our own). Proving the Morse lemma that quasi-geodesics stay close to geodesics carries the geometric load (our own).

**Wikipedia:** [Hyperbolic metric space](https://en.wikipedia.org/wiki/Hyperbolic_metric_space). It says: “Gromov's definition of a hyperbolic metric space is then as follows: X is δ-hyperbolic if and only if all x,y,z,w∈X satisfy the four-point condition (x,z)w≥min⁡((x,y)w,(y,z)w)−δ”

**Sources:**

- Mikhail Gromov, Hyperbolic groups, in Essays in Group Theory (1987), 75–263
- Martin R. Bridson and André Haefliger, Metric Spaces of Non-Positive Curvature (1999)

### Quasi-isometries ignore bounded local noise to preserve large-scale geometry

**Remember:** Allowing additive error alongside linear distortion makes large-scale metric geometry an equivalence relation.

*Makes the theorem clean to state or prove.* Rank \#3431. MSC 54E40 (Special maps on metric spaces), 54E35. arXiv math.MG, math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A map f: X → Y between metric spaces is a quasi-isometry if there exist A ≥ 1 and B, C ≥ 0 such that A⁻¹ d(x, x') − B ≤ d(f(x), f(x')) ≤ A d(x, x') + B for all x, x' ∈ X and every point of Y lies within distance C of f(X).

**Problem.** Quasi-isometry is an equivalence relation under which any two finite generating sets give quasi-isometric Cayley graphs, and by the Švarc–Milnor lemma a group acting properly cocompactly by isometries on a proper geodesic space is quasi-isometric to it.

**How the definition helps.** Permitting bounded additive slack B and coarse surjectivity C erases micro-scale irregularities and discreteness while preserving growth, ends, and hyperbolicity (our own). Checking equivalence shifts the work to building a coarse inverse via the C-net property (our own).

**Wikipedia:** [Quasi-isometry](https://en.wikipedia.org/wiki/Quasi-isometry). It says: “a quasi-isometry is a function between two metric spaces that respects large-scale geometry of these spaces and ignores their small-scale details. Two metric spaces are quasi-isometric if there exists a quasi-isometry between them.”

**Sources:**

- Mikhail Gromov, Asymptotic invariants of infinite groups (1993)
- Pierre de la Harpe, Topics in Geometric Group Theory (2000)

### Pseudometric families give uniform structures to completely regular spaces

**Remember:** Generating entourages from pseudometric families shows uniformizable spaces are exactly completely regular ones.

*Makes the theorem clean to state or prove.* Rank \#4884. MSC 54E15 (Uniform structures and generalizations). arXiv math.GN. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A space is completely regular if continuous functions separate points from closed sets. That is, for closed F and x ∉ F, some continuous f : X → \[0,1\] has f(x) = 0 and f = 1 on F. A pseudometric is a metric that may be zero on distinct points, and a family of pseudometrics generates a uniform structure (our own).

**Problem.** A topological space has a compatible uniform structure if and only if it is completely regular.

**How the definition helps.** Each continuous real f gives a pseudometric \|f(x) − f(y)\|, and together these generate a uniform structure (our own). Complete regularity puts a ball of these pseudometrics about each point inside each of its neighbourhoods, so this uniform structure induces the topology (our own). Conversely, every uniform structure comes from a family of pseudometrics (our own). If a ball B(x,r) of such a pseudometric d misses F, then min(1, d(x,·)/r) separates x from F (our own).

**Wikipedia:** [Uniformizable space](https://en.wikipedia.org/wiki/Uniformizable_space), [Uniform space](https://en.wikipedia.org/wiki/Uniform_space). It says: “Showing that a space is uniformizable is much simpler than showing it is metrizable. In fact, uniformizability is equivalent to a common separation axiom: A topological space is uniformizable if and only if it is completely regular.”

**Sources:** none listed.

### Countable entourage bases characterize metrizable Hausdorff uniformities

**Remember:** Defining metrizable uniformities via metric entourages makes Hausdorff uniformities metrizable iff countably based.

*Makes the theorem clean to state or prove.* Rank \#4924. MSC 54E15 (Uniform structures and generalizations). arXiv math.GN. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A uniformity describes closeness by entourages, which are sets of pairs of points. A base is a family of entourages such that every entourage contains one of them. A uniformity is metrizable if, for some metric d, the sets of pairs with d(x,y) &lt; ε form a base.

**Problem.** A Hausdorff uniformity, one whose entourages share only the pairs (x, x), is metrizable exactly when it has a countable base.

**How the definition helps.** A metric gives the countable base of sets with d(x,y) &lt; 1/n (our own). The uniform metrization theorem gives the converse for a Hausdorff uniformity (our own). The test concerns the uniformity, not its topology, and a metrizable topology can carry a uniformity that is not metrizable.

**Paper or page:** [Uniform Space whose Topology is Metrizable is not necessarily Metrizable](https://proofwiki.org/wiki/Uniform_Space_whose_Topology_is_Metrizable_is_not_necessarily_Metrizable). It says: “Then it is not necessarily the case that 𝒰 is itself a metrizable uniformity.”

**Sources:** none listed.

### Hyperconvexity of closed balls characterizes injective metric spaces

**Remember:** Requiring pairwise-meeting closed balls to share a point characterizes metric spaces that extend all 1-Lipschitz maps.

*True by definition.* Rank \#4961. MSC 54E35 (Metric spaces, metrizability), 54E40. arXiv math.MG, math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A metric space X is hyperconvex if every family of closed balls B(x<sub>i</sub>, r<sub>i</sub>) satisfying d(x<sub>i</sub>, x<sub>j</sub>) ≤ r<sub>i</sub> + r<sub>j</sub> has nonempty total intersection. It is injective if every 1-Lipschitz map from a subspace A ⊆ Y into X extends to a 1-Lipschitz map on Y.

**Problem.** By the Aronszajn–Panitchpakdi theorem, a metric space is injective if and only if it is hyperconvex, and every metric space embeds isometrically into a unique minimal injective hull (tight span).

**How the definition helps.** Extending a 1-Lipschitz map one point y at a time requires choosing f(y) inside the intersection of closed balls B(f(a), d(a, y)) whose pairwise distance bounds match the triangle inequality automatically (our own). Hyperconvexity guarantees that intersection is nonempty, so Zorn's lemma completes the extension (our own).

**Wikipedia:** [Injective metric space](https://en.wikipedia.org/wiki/Injective_metric_space). It says: “hyperconvexity involves the intersection properties of closed balls in the space, while injectivity involves the isometric embeddings of the space into larger spaces. However it is a theorem of Aronszajn &amp; Panitchpakdi (1956) that these two different types of definitions are equivalent.”

**Sources:**

- Nachman Aronszajn and Prom Panitchpakdi, Extension of uniformly continuous transformations and hyperconvex metric spaces, Pacific J. Math. 6 (1956), 405–439
- John R. Isbell, Six theorems about injective metric spaces, Comment. Math. Helv. 39 (1964), 65–76

### Cauchy ultrafilters make complete totally bounded uniform spaces compact

**Remember:** Total boundedness makes every ultrafilter Cauchy, so completeness instantly forces every ultrafilter to converge.

*True by definition.* Rank \#5803. MSC 54E15 (Uniform structures and generalizations), 54D30, 54A20. arXiv math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A filter on a uniform space is Cauchy if, for every entourage U, it contains a U-small set A, one with A×A ⊆ U. The space is complete if every Cauchy filter converges. It is totally bounded if every ultrafilter is Cauchy.

**Problem.** A uniform space is compact if and only if it is complete and totally bounded.

**How the definition helps.** A space is compact exactly when every ultrafilter converges, and here every ultrafilter is Cauchy and so converges. Conversely, in a compact space convergent ultrafilters are Cauchy, and a Cauchy filter converges to any cluster point, which compactness supplies (our own). This definition of totally bounded is equivalent to the usual one, a cover by finitely many U-small sets for each U (our own).

**Wikipedia:** [Totally bounded space](https://en.wikipedia.org/wiki/Totally_bounded_space). It says: “Every ultrafilter on S is a Cauchy filter.”

**Sources:** none listed.

### Asking for Hausdorff makes the completion of a uniform space universal

**Remember:** Requiring unique filter limits makes uniform completion a universal extension for uniformly continuous maps.

*Rules out counterexamples.* Rank \#6574. MSC 54E15 (Uniform structures and generalizations), 54D35. arXiv math.GN. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A Hausdorff completion of a uniform space X is a complete Hausdorff uniform space with a dense map from X. The map induces the uniformity of X. Complete means every Cauchy filter converges, and Hausdorff means each convergent filter has exactly one limit.

**Problem.** Every uniformly continuous map from X to a complete Hausdorff uniform space factors in exactly one way through a Hausdorff completion X̄ of X. So complete Hausdorff uniform spaces form a reflective subcategory of the category of uniform spaces.

**How the definition helps.** Extend a map by sending each new point to the limit of the image of a Cauchy filter from X (our own). Completeness of the target makes that limit exist, and Hausdorffness makes it unique (our own). Without Hausdorff, a constant map from ℚ to an indiscrete two-point space extends to ℝ with either value at √2 (our own).

**nLab:** [uniform space](https://ncatlab.org/nlab/show/uniform+space). It says: “In short, the category of complete Hausdorff uniform spaces is a reflective subcategory of Unif.”

**Sources:**

- [Nicolas Bourbaki, General Topology, Chapter II: Uniform structures, Springer (1971, 1995)](https://doi.org/10.1007/978-3-642-61701-0)

### Modulo meager sets, almost-open sets form a σ-algebra for the Baire property

**Remember:** Allowing a meager symmetric difference from an open set gives the Baire-property sets a σ-algebra containing all Borel sets.

*True by definition.* Rank \#6610. MSC 54E52 (Baire category, Baire spaces), 54H05, 26A21. arXiv math.GN, math.LO. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A subset A of a topological space X has the property of Baire (is almost open) if there exists an open set U ⊆ X such that the symmetric difference A △ U is meager (a countable union of nowhere dense sets).

**Problem.** The subsets with the property of Baire form the smallest σ-algebra containing all open sets and all meager sets (hence all Borel sets), yielding Pettis's theorem and automatic continuity of Baire-measurable group homomorphisms.

**How the definition helps.** Quotienting out meager sets turns open sets—which are not closed under complements or countable intersections—into a full σ-algebra cleanly, since closures differ from opens by nowhere dense boundaries (our own). Applying the Baire category theorem to open approximations then drives Pettis's theorem (our own).

**Wikipedia:** [Property of Baire](https://en.wikipedia.org/wiki/Property_of_Baire). It says: “A subset A of a topological space X has the property of Baire (Baire property, named after René-Louis Baire), or is called an almost open set, if it differs from an open set by a meager set; that is, if there is an open set U⊆X such that A△U is meager (where △ denotes the symmetric difference).”

**Sources:**

- John C. Oxtoby, Measure and Category (1980)
- Alexander S. Kechris, Classical Descriptive Set Theory (1995)

### Compact Hausdorff spaces carry a unique compatible uniform structure

**Remember:** On compact Hausdorff spaces, all diagonal neighborhoods form the sole uniformity, making continuous maps uniform.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#7270. MSC 54E15 (Uniform structures and generalizations). arXiv math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A uniformity, also called a uniform structure, on X is a filter of entourages, relations on X that say which pairs are close. Each entourage contains the diagonal, its inverse is again an entourage, and it contains V ∘ V for some entourage V.

**Problem.** A compact Hausdorff space has exactly one uniform structure that gives its topology, and it is complete in it. So uniform continuity and completeness there depend only on the topology.

**How the definition helps.** On a compact Hausdorff space the neighbourhoods of the diagonal in X × X form the only compatible uniformity, so the topology fixes it (our own). Compactness gives each Cauchy filter a cluster point, and the V ∘ V axiom makes that point a limit (our own).

**Wikipedia:** [Uniform space](https://en.wikipedia.org/wiki/Uniform_space). It says: “In fact, for a compact Hausdorff space X the set of all neighbourhoods of the diagonal in X × X form the unique uniformity compatible with the topology.”

**Sources:** none listed.

### Uniform ball-halving bounds define doubling spaces for Assouad's embedding

**Remember:** Bounding how many half-radius balls cover any ball defines doubling spaces and embeds snowflakes into ℝ<sup>d</sup>.

*Makes the theorem clean to state or prove.* Rank \#7304. MSC 54E35 (Metric spaces, metrizability), 54E40. arXiv math.MG, math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A metric space (X, d) is doubling if there is a constant M &gt; 0 such that every ball B(x, r) can be covered by at most M balls of radius r/2.

**Problem.** By Assouad's embedding theorem, for every doubling metric space (X, d) and every 0 &lt; ε &lt; 1, the snowflaked metric space (X, d<sup>ε</sup>) admits a bi-Lipschitz embedding into some Euclidean space ℝ<sup>d</sup>.

**How the definition helps.** A scale-invariant covering bound M captures finite-dimensional geometry without coordinates, measures, or manifold charts (our own). Constructing the bi-Lipschitz map shifts the hard work to multiscale separated nets and colorings at dyadic scales (our own).

**Wikipedia:** [Doubling space](https://en.wikipedia.org/wiki/Doubling_space). It says: “a metric space X with metric d is said to be doubling if there is some doubling constant M &gt; 0 such that for any x ∈ X and r &gt; 0, it is possible to cover the ball B(x, r) = {y \| d(x, y) &lt; r} with the union of at most M balls of radius r/2.”

**Sources:**

- Patrice Assouad, Plongements lipschitziens dans ℝⁿ, Bull. Soc. Math. France 111 (1983), 429–448
- Juha Heinonen, Lectures on Analysis on Metric Spaces (2001)

### Coarse structures dualize uniformities to axiomatize large-scale geometry

**Remember:** Axiomatizing controlled subsets of X × X mirrors uniform entourages to capture large-scale geometry without metrics.

*Makes the theorem clean to state or prove.* Rank \#8467. MSC 54E15 (Uniform structures and generalizations), 54E35. arXiv math.MG, math.GN. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A coarse structure on a set X is a collection of subsets (entourages) of X × X containing the diagonal and closed under subsets, finite unions, inverses, and relational composition, encoding which pairs of points stay uniformly close at large scale.

**Problem.** Coarse structures provide a metric-free framework in which boundedness, coarse equivalence, asymptotic dimension, and Higson coronas behave functorially across both metric and non-metrizable spaces.

**How the definition helps.** Replacing small entourages that shrink toward the diagonal by large controlled entourages turns Roe's coarse geometry into the exact large-scale dual of Weil's uniform spaces (our own). Extracting invariants such as coarse cohomology carries the geometric work (our own).

**Wikipedia:** [Coarse structure](https://en.wikipedia.org/wiki/Coarse_structure). It says: “a coarse structure on a set X is a collection of subsets of the cartesian product X × X with certain properties which allow the large-scale structure of metric spaces and topological spaces to be defined. ... Properly, a coarse structure is not the large-scale analog of a topological structure, but of a uniform structure.”

**Sources:**

- John Roe, Lectures on Coarse Geometry (2003)

### Strong triangle inequality turns ultrametric closeness into equivalence classes

**Remember:** Replacing d ≤ d₁ + d₂ by d ≤ max(d₁, d₂) turns every ε-closeness relation into an equivalence partition.

*True by definition.* Rank \#9264. MSC 54E15 (Uniform structures and generalizations), 54E35. arXiv math.GN, math.MG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An ultrametric pseudometric on X is a symmetric function d ≥ 0 on pairs of points with d(x,x) = 0. It satisfies the strong triangle inequality d(x,z) ≤ max(d(x,y), d(y,z)). Distinct points may have distance 0.

**Problem.** A family of ultrametric pseudometrics generates a uniformity with a basis of equivalence relations. Conversely, every uniformity with such a basis comes from a family of ultrametric pseudometrics.

**How the definition helps.** The maximum rule makes 'closer than r' transitive, so each basic entourage is an equivalence relation (our own). Finite intersections of equivalence relations are equivalence relations, so the basis keeps this form (our own). Conversely, an equivalence relation E gives the ultrametric pseudometric with distance 0 inside classes and 1 across them (our own).

**Paper or page:** [Equivalent characterizations of non-Archimedean uniform spaces](https://arxiv.org/abs/2111.09722v1), [Equivalent characterizations of non-Archimedean uniform spaces](https://arxiv.org/abs/2111.09722v1). It says: “If M is a system of non-Archimedean pseudo-metrics, then ℬ<sub>M</sub> consists of equivalence relations.”

**Sources:**

- [Daniel Windisch, Equivalent characterizations of non-Archimedean uniform spaces, arXiv:2111.09722v1 (2021)](https://arxiv.org/abs/2111.09722v1)

### Short maps and infinite distances make the category of metric spaces complete

**Remember:** Allowing ∞ and asymmetry in Lawvere metrics with short maps gives Met arbitrary products and all limits.

*Rules out counterexamples.* Rank \#9307. MSC 54E35 (Metric spaces, metrizability), 54E40, 18D20. arXiv math.CT, math.MG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Lawvere metric on X assigns to each ordered pair a distance d(x,y) in \[0,∞\], where ∞ is allowed. It satisfies d(x,x) = 0 and d(x,z) ≤ d(x,y) + d(y,z). A short map f satisfies d(f(x),f(y)) ≤ d(x,y) for every pair.

**Problem.** The category of Lawvere metric spaces and short maps has all limits, and in particular arbitrary products. Its isomorphisms are exactly the bijective distance-preserving maps.

**How the definition helps.** In a product, the supremum of coordinate distances is the least distance making every projection short, and it exists because ∞ is allowed (our own). Equalizers take the inherited distance, so products and equalizers give all small limits (our own). A short bijection has a short inverse exactly when it preserves distances (our own). With finite distances only, infinite products can fail, because this supremum can be infinite.

**nLab:** [short map](https://ncatlab.org/nlab/show/short+map), [metric space](https://ncatlab.org/nlab/show/metric+space). It says: “For example, Met<sub>ord</sub> fails to have arbitrary products ∏<sub>i ∈ I</sub> X<sub>i</sub>, on account of the finiteness axiom where the putative distance d((x<sub>i</sub>), (y<sub>i</sub>)) = sup<sub>i</sub> d(x<sub>i</sub>, y<sub>i</sub>) may not exist as a finite number.”

**Sources:**

- [F. William Lawvere, Metric spaces, generalized logic, and closed categories, Rendiconti del Seminario Matematico e Fisico di Milano 43 (1973) 135–166](https://doi.org/10.1007/BF02924844)

### Regular developable spaces define Moore spaces at the edge of metrization

**Remember:** Combining regularity with a countable open-cover development isolates Moore spaces at the metrization threshold.

*Makes the theorem clean to state or prove.* Rank \#9347. MSC 54E30 (Moore spaces), 54E18. arXiv math.GN. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Moore space is a regular Hausdorff topological space that is developable, meaning it admits a countable sequence of open covers whose stars at each point separate the point from any closed set not containing it.

**Problem.** Every metrizable space is a Moore space, a Moore space is metrizable if and only if it is collectionwise normal (Bing), and whether every normal Moore space is metrizable is independent of ZFC (Fleissner–Nyikos).

**How the definition helps.** Splitting metrizability into regularity plus a development isolates exactly the topological power of shrinking balls without requiring a triangle inequality (our own). The hard work shifts to set-theoretic normality obstructions such as the Moore plane and product-measure axioms (our own).

**Wikipedia:** [Moore space (topology)](https://en.wikipedia.org/wiki/Moore_space_%28topology%29). It says: “a Moore space is a developable regular Hausdorff space. ... Moore spaces are generally interesting in mathematics because they may be applied to prove interesting metrization theorems.”

**Sources:**

- R. L. Moore, Foundations of Point Set Theory (1932)
- Franklin D. Tall, Normality versus collectionwise normality, in Handbook of Set-Theoretic Topology (1984)

### Developments of open covers bridge metrizability and generalized metric spaces

**Remember:** A countable sequence of open covers separating points from closed sets defines developable spaces cleanly.

*Makes the theorem clean to state or prove.* Rank \#10020. MSC 54E18 (p-spaces, M-spaces, σ-spaces, etc.), 54E30. arXiv math.GN. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A development for a topological space X is a countable collection F<sub>1</sub>, F<sub>2</sub>, … of open covers of X such that for every closed set C and point p ∉ C, some cover F<sub>j</sub> has no member containing p that meets C. A space admitting a development is called developable.

**Problem.** Every developable space admits a nested development (Vickery's theorem), and a topological space is metrizable if and only if it is developable and collectionwise normal (Bing's theorem).

**How the definition helps.** Encoding shrinking neighborhoods through a countable sequence of open covers mimics balls of radius 1/n without a distance function (our own). Intersecting earlier covers upgrades any development to a nested one, while Bing's metrization theorem isolates collectionwise normality as the exact extra ingredient needed for a metric (our own).

**Wikipedia:** [Development (topology)](https://en.wikipedia.org/wiki/Development_%28topology%29). It says: “A development for X is a countable collection F1,F2,… of open coverings of X, such that for any closed subset C⊂X and any point p in the complement of C, there exists a cover Fj such that no element of Fj which contains p intersects C. A space with a development is called developable.”

**Sources:**

- R. H. Bing, Metrization of topological spaces, Canad. J. Math. 3 (1951), 175–186
- Gary Gruenhage, Generalized metric spaces, in Handbook of Set-Theoretic Topology (1984)

### Menger metric convexity yields geodesics in complete spaces without coordinates

**Remember:** Requiring a between-point with d(x, z) + d(z, y) = d(x, y) forces metric segments in every complete metric space.

*Makes the theorem clean to state or prove.* Rank \#10055. MSC 54E45 (Compact (locally compact) metric spaces), 54E35, 51K05. arXiv math.MG, math.GN. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A metric space (X, d) is Menger-convex if for every pair of distinct points x, y ∈ X there exists a third point z ∈ X ∖ {x, y} satisfying the triangle equality d(x, z) + d(z, y) = d(x, y).

**Problem.** By Menger's convexity theorem, every two points in a complete Menger-convex metric space are joined by an isometric copy of the real interval \[0, d(x, y)\].

**How the definition helps.** Asking only for a single between-point replaces vector-space linear combinations with pure distance equality (our own). Completeness then lets transfinite or dyadic bisection of between-points close up into a continuous isometric geodesic (our own).

**Wikipedia:** [Convex metric space](https://en.wikipedia.org/wiki/Convex_metric_space). It says: “A point z in X is said to be between x and y if all three points are distinct, and d(x,z)+d(z,y)=d(x,y), that is, the triangle inequality becomes an equality. A metric space is called convex (or Menger-convex or M-convex) if, for any two distinct points x and y in X, there exists a third point z in X lying between x and y.”

**Sources:**

- Karl Menger, Untersuchungen über allgemeine Metrik, Math. Ann. 100 (1928), 75–163
- Athanase Papadopoulos, Metric Spaces, Convexity and Non-Positive Curvature (2005)

### Set-to-set nearness axioms generalize topologies and uniformities in one frame

**Remember:** Axiomatizing nearness directly between subsets generalizes point-to-set closure to unify topologies and uniformities.

*Makes the theorem clean to state or prove.* Rank \#11546. MSC 54E17 (Nearness spaces), 54E05. arXiv math.GN. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A nearness (or proximity) structure axiomatizes when subsets or collections of subsets of X are near to one another, extending point-to-set closure to set-to-set nearness subject to symmetry, nonempty-set, intersection, union, and strong separation axioms.

**Problem.** Nearness structures form a topological category containing symmetric topological spaces, proximity spaces, and uniform spaces as full subcategories, in which completions correspond to maximal near collections (clusters).

**How the definition helps.** Replacing point-to-set adherence by set-to-set nearness captures uniform and compactification data directly in the axioms without choosing metrics (our own). Recovering the induced topology takes x ∈ cl(A) iff {x} is near A, while the hard work shifts to classifying clusters and strict extensions (our own).

**Wikipedia:** [Proximity space](https://en.wikipedia.org/wiki/Proximity_space). It says: “In topology, a proximity space, also called a nearness space, is an axiomatization of the intuitive notion of "nearness" that applies set-to-set, as opposed to the better-known point-to-set notion that characterizes topological spaces.”

**Sources:**

- Horst Herrlich, A concept of nearness, General Topology and Its Applications 4 (1974), 191–212
- S. A. Naimpally and B. D. Warrack, Proximity Spaces (1970)

### Countable networks define cosmic spaces as continuous separable-metric images

**Remember:** Relaxing a countable open base to a countable network characterizes continuous images of separable metric spaces.

*True by definition.* Rank \#11574. MSC 54E20 (Stratifiable spaces, cosmic spaces, etc.), 54E35. arXiv math.GN. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A network for a topological space X is a family of subsets (not necessarily open) such that every open set is a union of members of the family. A regular T<sub>1</sub> space is cosmic if it is the continuous image of a separable metric space, equivalently if it has a countable network.

**Problem.** Cosmic spaces are hereditarily separable, hereditarily Lindelöf, and closed under subspaces and countable products, providing the natural countable-network class strictly wider than separable metrizable spaces.

**How the definition helps.** Dropping openness from the members of a countable base preserves how continuous surjections carry bases forward into networks while staying invariant under arbitrary subspaces and countable products (our own). Rebuilding a separable metric preimage from a countable network carries the work via a finer topology (our own).

**Wikipedia:** [Cosmic space](https://en.wikipedia.org/wiki/Cosmic_space). It says: “a cosmic space is any topological space that is a continuous image of some separable metric space. Equivalently (for regular T1 spaces but not in general), a space is cosmic if and only if it has a countable network; namely a countable collection of subsets of the space such that any open set is the union of a subcollection of these sets.”

**Sources:**

- Ernest Michael, ℵ₀-spaces, J. Math. Mech. 15 (1966), 983–1002
- Gary Gruenhage, Generalized metric spaces, in Handbook of Set-Theoretic Topology (1984)

### Menger covering selection generalizes σ-compactness via finite diagonal picks

**Remember:** Picking finitely many sets from each cover in any sequence defines Menger spaces, cleanly generalizing σ-compactness.

*Makes the theorem clean to state or prove.* Rank \#11964. MSC 54E18 (p-spaces, M-spaces, σ-spaces, etc.), 54D20. arXiv math.GN. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A topological space X is a Menger space if for every sequence of open covers U<sub>1</sub>, U<sub>2</sub>, … of X there exist finite subfamilies F<sub>n</sub> ⊂ U<sub>n</sub> such that the union ⋃<sub>n</sub> F<sub>n</sub> covers X.

**Problem.** Every σ-compact space is Menger and every Menger space is Lindelöf, and by Hurewicz's theorem a metrizable space is Menger if and only if every continuous image of it in Baire space ω<sup>ω</sup> is not dominating.

**How the definition helps.** Replacing a single cover's countable subcover with a diagonal finite choice across infinitely many covers captures σ-compactness combinatorially without naming compact pieces (our own). The hard work moves to characterizing Menger spaces via topological games and bounding cardinals in ω<sup>ω</sup> (our own).

**Wikipedia:** [Menger space](https://en.wikipedia.org/wiki/Menger_space). It says: “A Menger space is a space in which for every sequence of open covers 𝒰1,𝒰2,… of the space there are finite sets ℱ1⊂𝒰1,ℱ2⊂𝒰2,… such that the family ℱ1∪ℱ2∪⋯ covers the space.”

**Sources:**

- Karl Menger, Einige Überdeckungssätze der Punktmengenlehre, Sitzungsber. Akad. Wiss. Wien 133 (1924), 421–444
- Witold Hurewicz, Über eine Verallgemeinerung des Borelschen Theorems, Math. Z. 24 (1925), 401–421

### Bitopologies pair asymmetric quasimetric opens to restore Urysohn separation

**Remember:** Keeping both forward and conjugate topologies (X, σ, τ) restores Urysohn and Tietze separation for quasimetrics.

*Makes the theorem clean to state or prove.* Rank \#11989. MSC 54E55 (Bitopologies), 54E25. arXiv math.GN. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A bitopological space is a triple (X, σ, τ) consisting of a set X equipped with two topologies σ and τ, canonically induced by a quasimetric d(x, y) and its conjugate d'(x, y) = d(y, x).

**Problem.** In a pairwise normal bitopological space, Kelly's pairwise Urysohn lemma separates a σ-closed set from a disjoint τ-closed set by a function that is σ-upper and τ-lower semicontinuous.

**How the definition helps.** Instead of forcing an asymmetric quasimetric to be symmetric or discarding one direction, pairing σ and τ keeps the duality between forward and backward balls intact (our own). Classical dyadic Urysohn interpolation then runs step for step between σ-closed and τ-open sets (our own).

**Wikipedia:** [Bitopological space](https://en.wikipedia.org/wiki/Bitopological_space). It says: “a bitopological space is a set endowed with two topologies. Typically, if the set is X and the topologies are σ and τ then the bitopological space is referred to as (X,σ,τ). The notion was introduced by J. C. Kelly in the study of quasimetrics, i.e. distance functions that are not required to be symmetric.”

**Sources:**

- J. C. Kelly, Bitopological spaces, Proc. London Math. Soc. (3) 13 (1963), 71–89

### Proximity relations classify all Hausdorff compactifications of a space

**Remember:** Axiomatizing when subsets are near bijects compatible proximities with all Hausdorff compactifications of X.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12322. MSC 54E05 (Proximity structures and generalizations), 54D35. arXiv math.GN. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A proximity on a set says which pairs of subsets are near, and calls all other pairs far. Its axioms, which we omit, copy the properties of the relation 'the closures meet' in a compact Hausdorff space. A proximity is separated if distinct points are far, and compatible with a topology if x ∈ cl(A) exactly when {x} is near A.

**Problem.** The Hausdorff compactifications of a Tychonoff space correspond one-to-one, up to equivalence, with the separated proximities compatible with its topology. Two sets are near exactly when their closures meet in the compactification.

**How the definition helps.** A compactification gives a separated compatible proximity by calling two sets near when their closures meet in it. Smirnov’s theorem rebuilds a unique compactification, up to equivalence, from every separated compatible proximity (our own).

**Wikipedia:** [Proximity space](https://en.wikipedia.org/wiki/Proximity_space). It says: “Given a compact Hausdorff space, there is a unique proximity space whose corresponding topology is the given topology: A is near B if and only if their closures intersect. More generally, proximities classify the compactifications”

**Sources:**

- [Wallace, A. D. (1941). Separation Spaces. Annals of Mathematics 42(3), 687–697.](https://doi.org/10.2307/1969257)

### Spectral space axioms characterize prime spectra of commutative rings

**Remember:** Compact open bases closed under finite intersection plus sobriety characterize spaces homeomorphic to Spec R.

*True by definition.* Rank \#2683. MSC 54F65 (Topological characterizations of particular spaces), 13A15, 14A05. arXiv math.AC, math.GN. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A topological space X is spectral if it is quasi-compact (every open cover has a finite subcover), its quasi-compact open sets form a basis and are closed under finite intersections, and it is sober: every nonempty closed set that is not the union of two smaller closed sets is the closure of exactly one point. A spectral map is a continuous map under which the preimage of a quasi-compact open set is quasi-compact.

**Problem.** For a commutative ring R, the prime spectrum Spec(R), with the basic open sets D(f) = {p : f ∉ p}, is a spectral space. Its quasi-compact open sets are exactly the finite unions D(f₁) ∪ … ∪ D(fₙ).

**How the definition helps.** A spectral space is defined by axioms, not as the spectrum of some ring. The axioms can be checked on the basic sets D(f), because they form a basis and D(f) ∩ D(g) = D(fg) (our own). Each D(f) is quasi-compact: if D(f) lies in the union of the D(gᵢ), then f lies in every prime that contains all the gᵢ, so a power of f lies in the ideal generated by the gᵢ, and this power uses only finitely many gᵢ (our own). So the quasi-compact open sets are the finite unions of basic sets, and they are closed under intersection by the rule for D(f) ∩ D(g). An irreducible closed set is V(p), the set of primes containing a prime p, and p is its only generic point (our own). The work is the fact that the radical of an ideal is the intersection of the primes that contain it, which uses Zorn's lemma. Hochster proved the converse: every spectral space is Spec(R) for some ring R.

**Wikipedia:** [Spectrum of a ring](https://en.wikipedia.org/wiki/Spectrum_of_a_ring). It says: “(M. Hochster) A topological space is homeomorphic to the prime spectrum of a commutative ring (i.e., a spectral space) if and only if it is compact, quasi-separated and sober.”

**Sources:**

- [M. Hochster, Prime ideal structure in commutative rings, Trans. Amer. Math. Soc. 142 (1969)](https://doi.org/10.1090/s0002-9947-1969-0251026-x)

### Covering dimension n embeds every compact metric space into ℝ<sup>2n+1</sup>

**Remember:** Refining finite open covers to order ≤ n + 1 puts every n-dimensional compact metric space inside ℝ<sup>2n+1</sup>.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#2714. MSC 54F45 (Dimension theory in general topology), 54C25. arXiv math.GN. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An open cover has order n + 1 if some point lies in n + 1 of its sets but no point lies in more. A space has covering dimension at most n if every finite open cover has an open refinement of order at most n + 1.

**Problem.** Every compact metric space of covering dimension n embeds in ℝ²ⁿ⁺¹.

**How the definition helps.** An open refinement with at most n+1 sets per point has a nerve of dimension at most n (our own). A partition of unity gives a map into this nerve (our own). The Menger–Nöbeling theorem supplies the embedding in dimension 2n+1.

**Wikipedia:** [Inductive dimension](https://en.wikipedia.org/wiki/Inductive_dimension), [Lebesgue covering dimension](https://en.wikipedia.org/wiki/Lebesgue_covering_dimension). It says: “The Menger–Nöbeling theorem (1932) states that if X is compact metric separable and of dimension n, then it embeds as a subspace of Euclidean space of dimension 2n + 1.”

**Sources:**

- [Nöbeling, G. (1931). Über eine n-dimensionale Universalmenge im R²ⁿ⁺¹. Mathematische Annalen 104, 71–80.](https://doi.org/10.1007/bf01457921)
- [Lebesgue, H. (1921). Sur les correspondances entre les points de deux espaces. Fundamenta Mathematicae 2, 256–285.](https://doi.org/10.4064/fm-2-1-256-285)

### Countable discrete powers define Baire space ω<sup>ω</sup> as the universal Polish model

**Remember:** Endowing ℕ<sup>ℕ</sup> with the discrete product topology gives the unique nowhere-locally-compact zero-dimensional Polish space.

*Makes the theorem clean to state or prove.* Rank \#4060. MSC 54F65 (Topological characterizations of particular spaces), 54H05. arXiv math.GN, math.LO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Baire space ω<sup>ω</sup> (or ℕ<sup>ℕ</sup>) is the countable product of countably infinite discrete spaces ℕ with the product topology, equivalently the space of infinite branches of the tree ℕ<sup>&lt;ℕ</sup> (homeomorphic to the irrationals).

**Problem.** By the Alexandroff–Urysohn theorem, a nonempty Polish space is homeomorphic to ω<sup>ω</sup> if and only if it is zero-dimensional and nowhere locally compact, and every nonempty Polish space is a continuous image of ω<sup>ω</sup>.

**How the definition helps.** Representing points as infinite sequences of natural numbers turns open sets into finite-prefix cones and closed sets into pruned trees on ℕ<sup>&lt;ℕ</sup> (our own). That tree representation makes Lusin schemes, continuous surjections onto all Polish spaces, and analytic projections immediate (our own).

**Wikipedia:** [Baire space (set theory)](https://en.wikipedia.org/wiki/Baire_space_%28set_theory%29). It says: “The Baire space is defined to be the product of countably infinitely many copies of the set of natural numbers, and is given the product topology (where each copy of the set of natural numbers is given the discrete topology). The Baire space is often represented using the tree of finite sequences of natural numbers.”

**Sources:**

- Pavel Alexandroff and Pavel Urysohn, Über nulldimensionale Punktmengen, Math. Ann. 98 (1928), 89–106
- Alexander S. Kechris, Classical Descriptive Set Theory (1995)

### Higher-dimensional local connectedness characterizes finite-dimensional ANRs

**Remember:** Requiring small spheres up to dimension n to fill locally characterizes n-dimensional metric ANRs exactly.

*Makes the theorem clean to state or prove.* Rank \#7341. MSC 54F35 (Higher-dimensional local connectedness), 54C55. arXiv math.GN, math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A topological space X is locally k-connected (LC<sup>k</sup>) if every neighborhood U of a point contains a smaller neighborhood V such that every continuous map S<sup>j</sup> → V (0 ≤ j ≤ k) extends continuously over the ball B<sup>j+1</sup> inside U.

**Problem.** By the Kuratowski–Lefschetz theorem, an n-dimensional metric space is an absolute neighborhood retract (ANR) if and only if it is locally connected up to dimension n (LC<sup>n</sup>).

**How the definition helps.** Stratifying local contractibility sphere by sphere up to dimension n matches the inductive skeleton-by-skeleton extension of maps from a closed subset of an n-dimensional space (our own). Extending maps cell by cell over a nerve cover carries the proof (our own).

**Wikipedia:** [Absolute neighborhood retract](https://en.wikipedia.org/wiki/Absolute_neighborhood_retract). It says: “An n-dimensional metric space is an ANR if and only if it is locally connected up to dimension n in the sense of Lefschetz.”

**Sources:**

- Kazimierz Kuratowski, Sur les espaces localement connexes et péaniens en dimension n, Fund. Math. 24 (1935), 269–287
- Sze-Tsen Hu, Theory of Retracts (1965)

### The Menger sponge builds a universal one-dimensional compact metric curve

**Remember:** Iteratively drilling middle-third tunnels from the unit cube yields a compact 1D curve containing every 1D compactum.

*Makes the theorem clean to state or prove.* Rank \#7380. MSC 54F50 (Topological spaces of dimension ≤ 1; curves, dendrites), 54F45. arXiv math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Menger sponge (or Menger universal curve) is the compact one-dimensional subspace of \[0, 1\]<sup>3</sup> obtained by repeatedly subdividing each remaining subcube into 27 congruent cubes and deleting the central cube and the 6 face-centered cubes.

**Problem.** By the Menger–Nöbeling–Anderson theorem, every compact metric space of covering dimension at most 1 embeds topologically into the Menger sponge, which is the unique homogeneous locally connected 1-dimensional continuum without local cut points or planar open sets.

**How the definition helps.** Drilling tunnels at every scale forces covering dimension down to 1 while preserving enough three-dimensional room to route arbitrary 1-dimensional graph nerves without self-intersection (our own). Constructing the embedding via Baire category in the space of maps into the sponge carries the proof (our own).

**Wikipedia:** [Menger sponge](https://en.wikipedia.org/wiki/Menger_sponge). It says: “the Menger sponge (also known as the Menger cube, Menger universal curve, Sierpiński cube, or Sierpiński sponge) is a fractal curve. ... It was first described by Karl Menger in 1926, in his studies of the concept of topological dimension.”

**Sources:**

- Karl Menger, Allgemeine Räume und Cartesische Räume, Proc. Akad. Wet. Amsterdam 29 (1926), 476–482
- R. D. Anderson, One-dimensional continuous curves and a homogeneity theorem, Ann. of Math. 68 (1958), 1–16

### Metric continua with exactly two non-cut points are homeomorphic to \[0, 1\]

**Remember:** Defining cut points by disconnection upon removal characterizes arcs as continua with only two non-cut points.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8084. MSC 54F15 (Continua and generalizations), 54F50. arXiv math.GN. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A cut point of a connected space is a point whose removal leaves it disconnected, and a non-cut point leaves it connected. A continuum here is a nonempty compact connected metric space.

**Problem.** Every continuum with more than one point has at least two non-cut points. A continuum with exactly two non-cut points is homeomorphic to \[0, 1\].

**How the definition helps.** With exactly two non-cut points a and b, every other point is a cut point that separates a from b (our own). Order the points by which one separates the other from a, which gives a linear order that induces the topology (our own). A separable, connected, compact linear order with two end points is isomorphic to \[0, 1\] (our own). The first claim is Moore's non-cut point theorem (our own).

**Wikipedia:** [Cut point](https://en.wikipedia.org/wiki/Cut_point), [Continuum (topology)](https://en.wikipedia.org/wiki/Continuum_%28topology%29). It says: “Every continuum with exactly two noncut-points is homeomorphic to the unit interval.”

**Sources:**

- [Moore, R. L. (1920). Concerning simple continuous curves. Transactions of the American Mathematical Society 21, 333–347.](https://doi.org/10.1090/s0002-9947-1920-1501148-4)

### Large inductive dimension separates closed sets by lower-dimensional boundaries

**Remember:** Separating arbitrary closed sets by boundaries of dimension ≤ n − 1 defines Ind(X) to match dim(X) on metric spaces.

*Makes the theorem clean to state or prove.* Rank \#8118. MSC 54F45 (Dimension theory in general topology), 54F50, 55M10. arXiv math.GN. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Starting with Ind(∅) = −1, a normal space X has large inductive dimension Ind(X) ≤ n if every closed set F inside an open set U lies in an open set V with F ⊆ V ⊆ U whose boundary satisfies Ind(∂V) ≤ n − 1.

**Problem.** On every separable metric space X, large inductive dimension, small inductive dimension, and Lebesgue covering dimension coincide (ind X = Ind X = dim X), and Katětov–Morita proved Ind X = dim X for all metric spaces.

**How the definition helps.** Upgrading point separation (ind) to closed-set separation (Ind) mirrors normality directly, letting dimension obey the countable closed sum theorem and agree with covering dimension even on non-separable metric spaces (our own). Constructing separating partitions carries the inductive work (our own).

**Wikipedia:** [Inductive dimension](https://en.wikipedia.org/wiki/Inductive_dimension). It says: “the inductive dimension of a topological space X is either of two values, the small inductive dimension ind(X) or the large inductive dimension Ind(X). ... For "sufficiently nice" spaces, the three measures of dimension are equal.”

**Sources:**

- Witold Hurewicz and Henry Wallman, Dimension Theory (1941)
- Ryszard Engelking, Theory of Dimensions Finite and Infinite (1995)

### Closed partial-order graphs define pospaces generalizing Hausdorff separation

**Remember:** Requiring the order graph {(x, y) : x ≤ y} to be closed in X × X generalizes Hausdorffness and preserves limits.

*True by definition.* Rank \#8503. MSC 54F05 (Linearly ordered topological spaces, generalized ordered spaces, and partially ordered spaces), 54H12, 06F30. arXiv math.GN. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A partially ordered space (pospace) is a topological space X equipped with a partial order ≤ whose graph {(x, y) ∈ X × X : x ≤ y} is a closed subset of X × X.

**Problem.** Every pospace is Hausdorff, inequalities x\_α ≤ y\_α pass automatically to net limits x ≤ y, and every compact pospace is normally ordered (Nachbin's order-separation theorem).

**How the definition helps.** Taking the partial order to be equality recovers the closed-diagonal characterization of Hausdorff spaces verbatim, while keeping ≤ closed forces disjoint upper and lower open neighborhoods whenever x ≰ y (our own). Proving continuous monotone separation on compact pospaces then parallels Urysohn's lemma (our own).

**Wikipedia:** [Partially ordered space](https://en.wikipedia.org/wiki/Partially_ordered_space). It says: “a partially ordered space (or pospace) is a topological space X equipped with a closed partial order ≤, i.e. a partial order whose graph {(x,y)∈X2∣x≤y} is a closed subset of X2. ... Every pospace is a Hausdorff space.”

**Sources:**

- Leopoldo Nachbin, Topology and Order (1965)

### Locally connected continua without simple closed curves define dendrites

**Remember:** Forbidding embedded circles in a Peano continuum defines dendrites, forcing unique arcs and the fixed-point property.

*Rules out counterexamples.* Rank \#8539. MSC 54F50 (Topological spaces of dimension ≤ 1; curves, dendrites), 54H25. arXiv math.GN. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A dendrite is a locally connected continuum (Peano continuum) that contains no subspace homeomorphic to a circle (no simple closed curve).

**Problem.** In every dendrite, any two points are joined by a unique arc, every subcontinuum is a retract, and every continuous self-map has a fixed point (Schain–Whyburn theorem).

**How the definition helps.** Banning simple closed curves removes all topological loops from a Peano continuum, making it a topological tree where retractions onto arcs work without obstruction (our own). Applying the intermediate value theorem along the unique arc from x to f(x) then produces a fixed point directly (our own).

**Wikipedia:** [Dendrite (mathematics)](https://en.wikipedia.org/wiki/Dendrite_%28mathematics%29). It says: “a dendrite is a certain type of topological space that may be characterized either as a locally connected dendroid or equivalently as a locally connected continuum that contains no simple closed curves.”

**Sources:**

- Gordon T. Whyburn, Analytic Topology (1942)
- Sam B. Nadler, Jr., Continuum Theory: An Introduction (1992)

### Indecomposable continua resist splitting into two proper subcontinua

**Remember:** Forbidding any decomposition into two proper subcontinua splits a continuum into uncountably many dense composants.

*Rules out counterexamples.* Rank \#9382. MSC 54F15 (Continua and generalizations), 54G15. arXiv math.GN, math.DS. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A continuum (nonempty compact connected metric space) is indecomposable if it cannot be written as the union of two proper subcontinua.

**Problem.** Every nondegenerate indecomposable continuum partitions into uncountably many pairwise disjoint dense composants (unions of proper subcontinua containing a point), and arises naturally as boundaries of Lakes of Wada and chaotic attractors.

**How the definition helps.** Ruling out any two-piece subcontinuum cover prevents proper subcontinua from ever having nonempty interior, forcing each composant to be a meager dense union (our own). The Baire category theorem then immediately yields uncountably many disjoint composants (our own).

**Wikipedia:** [Indecomposable continuum](https://en.wikipedia.org/wiki/Indecomposable_continuum). It says: “an indecomposable continuum is a continuum that is indecomposable, i.e. that cannot be expressed as the union of any two of its proper subcontinua. In 1910, L. E. J. Brouwer was the first to describe an indecomposable continuum.”

**Sources:**

- Sam B. Nadler, Jr., Continuum Theory: An Introduction (1992)
- L. E. J. Brouwer, Zur Analysis Situs, Math. Ann. 68 (1910), 422–434

### Small inductive dimension passes down hereditarily to every metric subspace

**Remember:** Bounding point-neighborhood boundary dimensions inductively makes small inductive dimension hereditary on metric spaces.

*True by definition.* Rank \#9422. MSC 54F45 (Dimension theory in general topology). arXiv math.GN. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A space has small inductive dimension at most n if every point has arbitrarily small open neighbourhoods whose boundaries have dimension at most n−1. The induction starts with the empty space, which has dimension −1.

**Problem.** For a separable metric space X, every subspace has small inductive dimension at most that of X. So every subspace also has covering dimension, the dimension defined by refining open covers, at most that of X.

**How the definition helps.** For a subspace A and an open set U, the boundary of U ∩ A in A lies inside the boundary of U (our own). So induction on n bounds the dimension of each restricted boundary, and hence of A, by that of X (our own). For separable metric spaces, small inductive dimension equals covering dimension, which gives the second claim (our own).

**nLab:** [inductive dimension](https://ncatlab.org/nlab/show/inductive+dimension). It says: “for every subspace M of a regular space X we have ind(M) ≤ ind(X).”

**Sources:**

- [Ryszard Engelking, Dimension Theory (1978)](https://www.maths.ed.ac.uk/~v1ranick/papers/engelking.pdf)

### Generalized ordered spaces are exactly subspaces of linearly ordered spaces

**Remember:** Allowing order-convex open bases defines GO-spaces as the exact subspaces of linearly ordered topological spaces.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10092. MSC 54F05 (Linearly ordered topological spaces, generalized ordered spaces, and partially ordered spaces), 54C25. arXiv math.GN. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A generalized ordered space is a totally ordered Hausdorff space whose topology has a subbasis of open upper and lower sets. A linearly ordered topological space carries the order topology, generated by the open rays.

**Problem.** The generalized ordered spaces are exactly the subspaces of linearly ordered topological spaces, with the induced order.

**How the definition helps.** An open ray meets a subspace in an open upper or lower set, so every subspace of a linearly ordered space is a generalized ordered space (our own). The embedding theorem gives the converse: each generalized ordered space embeds, in order and in topology, in a linearly ordered space.

**Paper or page:** [GO-Space Embeds Densely into Linearly Ordered Space](https://proofwiki.org/wiki/GO-Space_Embeds_Densely_into_Linearly_Ordered_Space). It says: “there is a linearly ordered space (X, ⪯′, τ′) and a mapping from Y to X which is a order embedding and a topological embedding.”

**Sources:**

- [ProofWiki, GO-Space Embeds Densely into Linearly Ordered Space](https://proofwiki.org/wiki/GO-Space_Embeds_Densely_into_Linearly_Ordered_Space)

### Hypertopologies embed X into its closed subsets so subcontinua become points

**Remember:** Topologizing nonempty closed subsets CL(X) so x ↦ {x} embeds turns subcontinua into points of a compact hyperspace.

*Makes the theorem clean to state or prove.* Rank \#10129. MSC 54F16 (Hyperspaces of continua), 54B20. arXiv math.GN. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A hyperspace of a topological space X is the collection CL(X) of nonempty closed subsets of X equipped with a hypertopology (such as the Vietoris topology or Hausdorff metric) for which the singleton map x ↦ cl({x}) is an embedding.

**Problem.** For a metric continuum X, the hyperspace C(X) of all subcontinua of X is itself a compact connected arcwise-connected metric continuum (the Kelley–Vietoris theorem), letting Baire category and Whitney levels classify continua.

**How the definition helps.** Lifting subsets to points of CL(X) while preserving X inside it via singletons turns geometric families of subcontinua into continuous paths and compact spaces (our own). Proving arcwise connectedness of C(X) moves the work to building monotone order arcs of subcontinua (our own).

**Wikipedia:** [Hypertopology](https://en.wikipedia.org/wiki/Hypertopology). It says: “a hyperspace (or a space equipped with a hypertopology) is a topological space, which consists of the set CL(X) of all non-empty closed subsets of another topological space X, equipped with a topology so that the canonical map i:x↦{x}‾, is a homeomorphism onto its image.”

**Sources:**

- Sam B. Nadler, Jr., Hyperspaces of Sets (1978)
- Alejandro Illanes and Sam B. Nadler, Jr., Hyperspaces: Fundamentals and Recent Advances (1999)

### Upper hemicontinuous bonding maps generalize inverse limits to set-valued continua

**Remember:** Requiring closed-graph upper hemicontinuity makes set-valued inverse limits of compact continua stay compact.

*Makes the theorem clean to state or prove.* Rank \#10724. MSC 54F17 (Inverse limits of set-valued functions), 54B35. arXiv math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A set-valued map F: X → 2<sup>Y</sup> is upper hemicontinuous if whenever x<sub>n</sub> → x and y<sub>n</sub> ∈ F(x<sub>n</sub>) converges to y, one has y ∈ F(x) (equivalently, its graph is closed for compact Hausdorff Y). The inverse limit of a sequence of set-valued bonding maps consists of threads (x<sub>1</sub>, x<sub>2</sub>, …) with x<sub>n</sub> ∈ F<sub>n</sub>(x<sub>n+1</sub>).

**Problem.** By Ingram–Mahavier theory, the inverse limit of upper hemicontinuous nonempty-valued bonding functions on compact Hausdorff spaces is always nonempty and compact, producing rich continua from simple interval relations.

**How the definition helps.** Closedness of the graph of each bonding relation makes the thread condition x<sub>n</sub> ∈ F<sub>n</sub>(x<sub>n+1</sub>) define a closed subset of the Tychonoff product ∏ X<sub>n</sub> automatically (our own). Compactness and nonemptiness then follow in one step from Tychonoff's theorem and the finite intersection property (our own).

**Wikipedia:** [Hemicontinuity](https://en.wikipedia.org/wiki/Hemicontinuity), [Inverse limit](https://en.wikipedia.org/wiki/Inverse_limit). It says: “Upper hemicontinuity requires that, for any convergent sequence a in a domain, and for any convergent sequence b that corresponds to a, the image of the limit of a contains the limit of b.”

**Sources:**

- W. T. Ingram and William S. Mahavier, Inverse limits of upper semi-continuous set valued functions, Houston J. Math. 32 (2006), 119–130
- W. T. Ingram, An Introduction to Inverse Limits with Set-Valued Functions (2012)

### Unicoherence forces overlapping closed connected covers to intersect connectedly

**Remember:** Requiring A ∩ B to be connected whenever closed connected A ∪ B = X captures no-loop separation without paths.

*Makes the theorem clean to state or prove.* Rank \#10754. MSC 54F55 (Unicoherence, multicoherence), 54F15. arXiv math.GN. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A connected topological space X is unicoherent if whenever X = A ∪ B for closed connected subsets A and B, their intersection A ∩ B is connected.

**Problem.** Closed intervals, spheres S<sup>n</sup> (n ≥ 2), and dendrites are unicoherent while the circle S<sup>1</sup> is not; by the Phragmén–Brouwer theorem, a locally connected continuum is unicoherent if and only if no union of two disjoint closed sets separates two points unless one of them already does.

**How the definition helps.** Testing whether two closed connected halves meet in a single piece detects one-dimensional holes purely point-set topologically, even in continua with no paths or homology (our own). For Peano continua, Mayer–Vietoris and Phragmén–Brouwer duality equate unicoherence with vanishing first Čech cohomology (our own).

**Wikipedia:** [Unicoherent space](https://en.wikipedia.org/wiki/Unicoherent_space). It says: “a unicoherent space is a topological space X that is connected and in which the following property holds: For any closed, connected A,B⊂X with X=A∪B, the intersection A∩B is connected. ... The Phragmen–Brouwer theorem states that, for locally connected spaces, unicoherence is equivalent to a separation property of the closed sets of the space.”

**Sources:**

- Kazimierz Kuratowski, Topology, Vol. II (1968)
- Gordon T. Whyburn, Analytic Topology (1942)

### Sphere extensions characterize covering dimension and glue closed bounds

**Remember:** Testing dim X ≤ n by extending closed-subset maps into Sⁿ lets finite closed unions paste dimension bounds at once.

*True by definition.* Rank \#11246. MSC 54F45 (Dimension theory in general topology). arXiv math.GN. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A normal space passes the sphere test for n if every continuous map from a closed subset into the n-sphere extends over the whole space. Covering dimension at most n means every finite open cover has a finite open refinement with at most n + 1 sets through each point.

**Problem.** Let n ≥ 0 be an integer. If a normal Hausdorff space is a finite union of closed subspaces of covering dimension at most n, its covering dimension is at most n.

**How the definition helps.** Extend a map from a closed set over the closed pieces one at a time, keeping the values already fixed (our own). At each step the sphere test for the next piece extends the map from the closed part where it is already defined (our own). The old and new maps agree on a closed overlap, so the pasting lemma makes their union continuous (our own). For normal spaces the sphere test for n is equivalent to covering dimension at most n (our own).

**Wikipedia:** [Lebesgue covering dimension](https://en.wikipedia.org/wiki/Lebesgue_covering_dimension). It says: “if f: A → Sⁿ is continuous, then there is an extension of f to g: X → Sⁿ.”

**Sources:**

- [Ryszard Engelking, Dimension Theory (1978)](https://www.maths.ed.ac.uk/~v1ranick/papers/engelking.pdf)

### Quasi-compact opens equate specialization-closed sets with Thomason subsets

**Remember:** Unions of closed sets with quasi-compact complements match specialization-closed sets in Noetherian spaces.

*Rules out counterexamples. Confidence: medium.* Rank \#11604. MSC 54F65 (Topological characterizations of particular spaces), 13A15, 18G80. arXiv math.AC, math.CT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A spectral space is a quasi-compact (every open cover has a finite subcover) sober (every irreducible closed set is the closure of one point) space whose quasi-compact open sets form a basis closed under finite intersections. In a spectral space X, a subset V is a Thomason subset if it is a union of closed sets Z whose complements X ∖ Z are quasi-compact. Equivalently, V is open in the Hochster dual of X, the space with the same points whose basic open sets are the complements of the quasi-compact open sets of X. A subset is closed under specialization if it contains the closure of each of its points.

**Problem.** The Thomason subsets of X are closed under all unions and finite intersections, and each one is closed under specialization. If every open subset of X is quasi-compact, every specialization-closed subset is a Thomason subset. Without that hypothesis this fails: for R = k\[x₁, x₂, …\] with k a field, the ideal m = (x₁, x₂, …) is a closed point of Spec(R), but {m} is not a Thomason subset.

**How the definition helps.** A specialization-closed set V is the union of the closures of its points. If every open set is quasi-compact, each closure has a quasi-compact complement, so V is Thomason; this is where the quote enters (our own). Unions are by definition. For closed sets Z and W with quasi-compact complements, the complement of Z ∩ W is the union of two quasi-compact sets, so finite intersections are Thomason (our own). For the example, {m} is Thomason only if X ∖ {m} is quasi-compact, because the only closed sets inside {m} are ∅ and {m}. But X ∖ {m} is covered by the sets D(xᵢ), the primes not containing xᵢ. Any finite subfamily stops at some xᵢ with i ≤ N, and the prime generated by the first N variables lies in X ∖ {m} but in none of those sets (our own). So the hypothesis cannot be dropped.

**Wikipedia:** [Noetherian topological space](https://en.wikipedia.org/wiki/Noetherian_topological_space). It says: “A topological space X is Noetherian if and only if every subspace of X is compact (i.e., X is hereditarily compact), and if and only if every open subset of X is compact.”

**Sources:**

- [R. W. Thomason, The classification of triangulated subcategories, Compositio Math. 105 (1997)](https://doi.org/10.1023/a:1017932514274)
- [J. Kock and W. Pitsch, Hochster duality in derived categories and point-free reconstruction of schemes, Trans. Amer. Math. Soc. 369 (2017)](https://doi.org/10.1090/tran/6773)

### Iterated derived sets vanish at an ordinal rank precisely on scattered spaces

**Remember:** Peeling isolated points transfinitely reaches ∅ iff scattered, forcing scattered Polish spaces to be countable.

*Makes the theorem clean to state or prove.* Rank \#8573. MSC 54G12 (Scattered spaces), 54H05. arXiv math.GN, math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A topological space X is scattered if every nonempty subset A ⊆ X contains a point isolated in A (equivalently, X contains no nonempty dense-in-itself subset). Transfinitely iterating the derived set S<sup>(α)</sup> of limit points peels away isolated points at each stage.

**Problem.** A space is scattered if and only if its transfinite Cantor–Bendixson derived sets eventually reach the empty set S<sup>(α)</sup> = ∅; every scattered Polish space is countable, and every countable compact Hausdorff space is classified up to homeomorphism by its ordinal rank and finite top degree (Mazurkiewicz–Sierpiński).

**How the definition helps.** Defining scatteredness by forbidding dense-in-itself subsets guarantees the derived-set process strictly shrinks every nonempty closed set until nothing remains (our own). In a second-countable space, only countably many isolated points can be peeled in total, proving countability immediately (our own).

**Wikipedia:** [Scattered space](https://en.wikipedia.org/wiki/Scattered_space), [Perfect set property](https://en.wikipedia.org/wiki/Perfect_set_property). It says: “a scattered space is a topological space X that contains no nonempty dense-in-itself subset. Equivalently, every nonempty subset A of X contains a point isolated in A. ... if a subset S⊆X of a Polish space X is such that its derived sets eventually reach the empty set, that is, S(α)=∅ for some ordinal α, then S is countable.”

**Sources:**

- Stefan Mazurkiewicz and Wacław Sierpiński, Contribution à la topologie des ensembles dénombrables, Fund. Math. 1 (1920), 17–27
- Alexander S. Kechris, Classical Descriptive Set Theory (1995)

### The Moore plane exhibits a separable Tychonoff Moore space failing normality

**Remember:** Tangent-disk neighborhoods on the x-axis build a separable Tychonoff Moore space that is neither normal nor metrizable.

*Rules out counterexamples.* Rank \#8609. MSC 54G20 (Counterexamples in general topology), 54E30. arXiv math.GN. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Moore plane (Niemytzki plane) is the closed upper half-plane {(x, y) ∈ ℝ<sup>2</sup> : y ≥ 0} with Euclidean neighborhoods for y &gt; 0 and tangent open disks plus the tangency point for y = 0.

**Problem.** The Moore plane is separable, Tychonoff, and a Moore space, yet it is neither normal nor metrizable, and its x-axis is an uncountable closed discrete subspace showing separability is not hereditary.

**How the definition helps.** Tangent disks at radius 1/n give a countable development while isolating every point on the x-axis from the rest of the axis (our own). Having an uncountable closed discrete subset inside a separable space then breaks normality by Jones's cardinality lemma (our own).

**Wikipedia:** [Moore plane](https://en.wikipedia.org/wiki/Moore_plane). It says: “the Moore plane, also sometimes called Niemytzki plane (or Nemytskii plane, Nemytskii's tangent disk topology), is a topological space. It is a completely regular Hausdorff space (that is, a Tychonoff space) that is not normal. It is an example of a Moore space that is not metrizable.”

**Sources:**

- Lynn Arthur Steen and J. Arthur Seebach, Jr., Counterexamples in Topology (1978)
- Ryszard Engelking, General Topology (1989)

### The Knaster–Kuratowski fan shatters into total disconnectedness without its apex

**Remember:** Rational and irrational heights along rays to a Cantor set build a connected space shattered by deleting one point.

*Rules out counterexamples.* Rank \#10167. MSC 54G15 (Pathological topological spaces), 54G05. arXiv math.GN. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Knaster–Kuratowski fan (Cantor's leaky tent) is the subspace of the cone over the Cantor set from an apex p taking rational heights on endpoint rays and irrational heights on all other Cantor-set rays.

**Problem.** The Knaster–Kuratowski fan is connected, yet removing the single dispersion point p leaves a totally disconnected (in fact hereditarily disconnected) space that is not totally separated.

**How the definition helps.** Every nontrivial separation of the fan would isolate points on a dense G\_δ set of rays, which Baire category forbids unless it splits the apex from everything (our own). Deleting the apex immediately severs all rays by horizontal rational/irrational cuts, collapsing every connected component to a singleton (our own).

**Wikipedia:** [Knaster–Kuratowski fan](https://en.wikipedia.org/wiki/Knaster%E2%80%93Kuratowski_fan). It says: “the Knaster–Kuratowski fan (named after Polish mathematicians Bronisław Knaster and Kazimierz Kuratowski) is a specific connected topological space with the property that the removal of a single point makes it totally disconnected.”

**Sources:**

- Bronisław Knaster and Kazimierz Kuratowski, Sur les ensembles connexes, Fund. Math. 2 (1921), 206–255
- Lynn Arthur Steen and J. Arthur Seebach, Jr., Counterexamples in Topology (1978)

### Sub-Stonean spaces capture disjoint σ-compact separation in Stone–Čech remainders

**Remember:** Disjoint open σ-compact sets having disjoint compact closures characterizes Stone–Čech coronas and F-space behavior.

*Makes the theorem clean to state or prove.* Rank \#10787. MSC 54G05 (Extremally disconnected spaces, F-spaces, etc.), 54D35. arXiv math.GN, math.OA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A locally compact Hausdorff space is sub-Stonean (a compact F-space when compact) if any two disjoint open σ-compact subsets have disjoint compact closures.

**Problem.** The Stone–Čech remainder (corona) βX ∖ X of every σ-compact locally compact Hausdorff space X is a compact sub-Stonean F-space, so every countable subset of βℕ ∖ ℕ or βℝ ∖ ℝ is C\*-embedded and no nontrivial sequence converges.

**How the definition helps.** Relaxing clopen closures to disjoint closures of disjoint open σ-compact sets survives passing to the remainder βX ∖ X even when extremal disconnectedness fails (our own). Extending bounded functions across disjoint cozero sets via βX carries the proof (our own).

**Wikipedia:** [Stone–Čech remainder](https://en.wikipedia.org/wiki/Stone%E2%80%93%C4%8Cech_remainder). It says: “The Stone–Čech remainder of a σ-compact and locally compact Hausdorff space is a sub-Stonean space, i.e., any two open σ-compact disjoint subsets have disjoint compact closures.”

**Sources:**

- Karsten Grove and Gert K. Pedersen, Sub-Stonean spaces and corona sets, J. Funct. Anal. 56 (1984), 124–143
- Leonard Gillman and Melvin Henriksen, Rings of continuous functions in which every finitely generated ideal is principal, Trans. Amer. Math. Soc. 82 (1956), 366–391

### Basically disconnected (Rickart) spaces dualize Boolean σ-algebras cleanly

**Remember:** Requiring open σ-compact sets to have compact open closures dualizes Boolean σ-algebras and monotone σ-complete C\*-algebras.

*True by definition.* Rank \#11271. MSC 54G05 (Extremally disconnected spaces, F-spaces, etc.), 54H10. arXiv math.GN, math.OA. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A Rickart space (or basically disconnected space) is a locally compact Hausdorff space in which every open σ-compact subset (equivalently every cozero set in the compact case) has a compact open closure.

**Problem.** Under Stone and Gelfand duality, compact Rickart spaces correspond precisely to Boolean σ-algebras and to commutative monotone σ-complete (Rickart) C\*-algebras, sitting strictly between Stonean and general Stone spaces.

**How the definition helps.** Weakening extremal disconnectedness from arbitrary open sets to countably generated open σ-compact sets matches countable joins in a Boolean σ-algebra exactly (our own). Taking closures of countable unions of clopens computes countable suprema inside the clopen algebra in one step (our own).

**Wikipedia:** [Rickart space](https://en.wikipedia.org/wiki/Rickart_space). It says: “a Rickart space (after Charles Earl Rickart), also called a basically disconnected space, is a topological space in which open σ-compact subsets have compact open closures. ... Rickart spaces were also studied by Paul Halmos under the name Boolean σ-spaces, as they correspond to Boolean σ-algebras via Stone duality.”

**Sources:**

- Karsten Grove and Gert K. Pedersen, Sub-Stonean spaces and corona sets, J. Funct. Anal. 56 (1984), 124–143
- Leonard Gillman and Meyer Jerison, Rings of Continuous Functions (1960)

### Projectivity keeps retracts of extremally disconnected spaces extremally disconnected

**Remember:** Defining extremally disconnected compact Hausdorff spaces as projective lets retracts inherit lifting instantly.

*True by definition.* Rank \#11635. MSC 54G05 (Extremally disconnected spaces, F-spaces, etc.), 54B30. arXiv math.GN. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Call a compact Hausdorff space E extremally disconnected if it is projective among compact Hausdorff spaces. That is, every continuous map from E to Y lifts along every continuous surjection Z → Y of compact Hausdorff spaces.

**Problem.** A retract of an extremally disconnected compact Hausdorff space is extremally disconnected. A retract of E is a subspace A with a continuous map from E onto A that fixes each point of A.

**How the definition helps.** A map from the retract A, composed with the retraction, is a map from E, which lifts (our own). Restricting the lift to A lifts the original map (our own). Gleason’s theorem shows that projectivity is the usual condition that the closure of each open set is open.

**nLab:** [extremally disconnected topological space](https://ncatlab.org/nlab/show/extremally+disconnected+topological+space). It says: “Extremally disconnected topological spaces are precisely the projective objects in the category of compact Hausdorff topological spaces”

**Sources:**

- [Andrew M. Gleason, Projective topological spaces (1958)](https://doi.org/10.1215/ijm/1255454110)

### P-points localize prime-equals-maximal ideals inside rings of continuous functions

**Remember:** Requiring countable neighborhood intersections to stay neighborhoods at p makes every prime ideal at p maximal.

*True by definition.* Rank \#12338. MSC 54G10 (P-spaces), 54C40. arXiv math.GN, math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A point p in a Tychonoff space X is a P-point if every countable intersection of neighborhoods of p is again a neighborhood of p (equivalently, every prime ideal of C(X) contained in the maximal ideal at p is maximal).

**Problem.** A space is a Gillman–Henriksen P-space if and only if every point is a P-point; in βℕ ∖ ℕ, P-points exist under the Continuum Hypothesis (Rudin) yet their existence is independent of ZFC (Shelah), separating ultrafilter homogeneity.

**How the definition helps.** Localizing the P-space condition to a single point p lets topologists isolate points where continuous functions are locally constant even in non-P-spaces like βℕ ∖ ℕ (our own). In βℕ ∖ ℕ, P-points translate into ultrafilters meeting every countable partition finitely on some member (our own).

**Wikipedia:** [P-space](https://en.wikipedia.org/wiki/P-space). It says: “Gillman and Henriksen also define a P-point as a point at which any prime ideal of the ring of real-valued continuous functions is maximal, and a P-space is a space in which every point is a P-point.”

**Sources:**

- Walter Rudin, Homogeneity problems in the theory of Čech compactifications, Duke Math. J. 23 (1956), 409–419
- Leonard Gillman and Melvin Henriksen, Concerning rings of continuous functions, Trans. Amer. Math. Soc. 77 (1954), 340–362

### Resolvable spaces split into two disjoint dense sets separating generic topologies

**Remember:** Splitting into two disjoint dense sets defines resolvability, holding on crowded compacta yet failing on maximal spaces.

*Makes the theorem clean to state or prove.* Rank \#12559. MSC 54G12 (Scattered spaces), 54G15. arXiv math.GN. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A topological space X is resolvable if it can be partitioned into two disjoint dense subsets (such as ℚ and ℝ ∖ ℚ inside ℝ), and irresolvable otherwise.

**Problem.** By Hewitt's theorem, every locally compact Hausdorff space without isolated points and every first-countable crowded space is resolvable, whereas maximal dense-in-itself topologies built via Zorn's lemma are irresolvable.

**How the definition helps.** Requiring two disjoint dense sets directly witnesses that the topology is not pushed to the extremal limit where dense sets form an ultrafilter (our own). Constructing maximal topologies shows that resolvability is genuinely nontrivial even without isolated points (our own).

**Wikipedia:** [Resolvable space](https://en.wikipedia.org/wiki/Resolvable_space). It says: “a topological space is said to be resolvable if it is expressible as the union of two disjoint dense subsets. For instance, the real numbers form a resolvable topological space because the rationals and irrationals are disjoint dense subsets.”

**Sources:**

- Edwin Hewitt, A problem of set-theoretic topology, Duke Math. J. 10 (1943), 309–333

### Scattered spaces force every regular Borel measure to be atomic

**Remember:** Requiring an isolated point in every nonempty subset peels points away, forcing Radon measures to be atomic.

*Rules out counterexamples. Confidence: medium.* Rank \#12724. MSC 54G12 (Scattered spaces), 28C15. arXiv math.GN. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A space is scattered if every nonempty subset has an isolated point, one with a neighbourhood that meets the subset in that point alone. Total disconnectedness is weaker: it asks only that the connected components be single points.

**Problem.** Every finite Radon measure on a scattered compact Hausdorff space is a countable sum of point masses. A Radon measure approximates the mass of each Borel set from within by compact sets.

**How the definition helps.** Subtract the countably many point masses, which leaves a Radon measure with none (our own). If it were nonzero, its support would have an isolated point, and inner regularity would put positive mass on that point (our own). The Cantor set with the fair-coin measure is totally disconnected and has no point masses (our own).

**nLab:** [scattered space](https://ncatlab.org/nlab/show/scattered+space). It says: “A topological space X is called scattered if X doesn't contain nonempty dense-in-itself subsets.”

**Sources:** none listed.

### Open Gδ sets make zero sets clopen in Gillman–Henriksen P-spaces

**Remember:** Closing opens under countable intersections forces zero sets to be clopen and C(X) to be von Neumann regular.

*True by definition.* Rank \#13065. MSC 54G10 (P-spaces), 54C40. arXiv math.GN. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A P-space (in the sense of Gillman and Henriksen) is a topological space in which every countable intersection of open sets is open, equivalently every Gδ set is open.

**Problem.** In a Tychonoff P-space, every continuous real function is locally constant on its zero set, every zero set is clopen, and every prime ideal of the ring C(X) is maximal.

**How the definition helps.** Because the zero set f⁻¹(0) = ⋂<sub>n</sub> f⁻¹(−1/n, 1/n) is a Gδ set, declaring all Gδ sets open makes every zero set open as well as closed in one line (our own). Consequently any continuous f vanishes on a clopen set and has a continuous inverse off it, yielding von Neumann regularity of C(X) directly (our own).

**Wikipedia:** [P-space](https://en.wikipedia.org/wiki/P-space). It says: “A P-space in the sense of Gillman–Henriksen is a topological space in which every countable intersection of open sets is open. An equivalent condition is that countable unions of closed sets are closed. In other words, Gδ sets are open and Fσ sets are closed.”

**Sources:**

- Leonard Gillman and Melvin Henriksen, Concerning rings of continuous functions, Trans. Amer. Math. Soc. 77 (1954), 340–362
- Leonard Gillman and Meyer Jerison, Rings of Continuous Functions (1960)

### Stone spaces dualize Boolean algebras into compact topological spaces

**Remember:** Compact Hausdorff totally disconnected spaces dualize Boolean algebras via ultrafilters and clopen sets.

*Makes the theorem clean to state or prove.* Rank \#1173. MSC 54H10 (Topological representations of algebraic systems), 54G05. arXiv math.GN, math.LO. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Stone space (or profinite space) is a compact, Hausdorff, totally disconnected topological space.

**Problem.** Stone's representation theorem gives a contravariant equivalence between the category of Boolean algebras and the category of Stone spaces, matching each Boolean algebra with the clopen sets of its ultrafilter space.

**How the definition helps.** Compactness and total disconnectedness ensure that clopen sets form a basis and that every ultrafilter of clopen sets converges to a unique point, so passing to clopen sets and back to ultrafilters are mutual inverses (our own). Algebraic questions about Boolean algebras and propositional logic immediately translate into topological questions on compact Hausdorff spaces (our own).

**Wikipedia:** [Stone space](https://en.wikipedia.org/wiki/Stone_space). It says: “a Stone space, also known as a profinite space, profinite set, or Boolean space, is a compact Hausdorff totally disconnected space. ... Stone's representation theorem for Boolean algebras states that every Boolean algebra is isomorphic to the Boolean algebra of clopen sets of the Stone space S(B); and furthermore, every Stone space X is homeomorphic to the Stone space belonging to the Boolean algebra of clopen sets of X.”

**Sources:**

- Marshall H. Stone, The theory of representations for Boolean algebras, Trans. Amer. Math. Soc. 40 (1936), 37–111
- Peter T. Johnstone, Stone Spaces (1982)

### First-countability at 1 metrizes Hausdorff topological groups left-invariantly

**Remember:** Translating a countable neighborhood base at 1 gives any first-countable Hausdorff group a left-invariant metric.

*Makes the theorem clean to state or prove.* Rank \#1572. MSC 54H11 (Topological groups (topological aspects)), 22A05. arXiv math.GN, math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A metric d on a topological group G is left-invariant if d(ax, ay) = d(x, y) for all a, x, y ∈ G, so left translations act as isometries.

**Problem.** By the Birkhoff–Kakutani theorem, a Hausdorff topological group is metrizable if and only if it is first-countable at the identity, and in that case it admits a compatible left-invariant metric.

**How the definition helps.** Group translation clones a single countable neighborhood base at the identity uniformly across the entire space, replacing general metrization axioms with a single local condition (our own). Building dyadic symmetric neighborhoods U<sub>n+1</sub><sup>2</sup> ⊆ U<sub>n</sub> and taking an infimal chain sum constructs the invariant metric (our own).

**Wikipedia:** [Topological group](https://en.wikipedia.org/wiki/Topological_group). It says: “The Birkhoff–Kakutani theorem (named after mathematicians Garrett Birkhoff and Shizuo Kakutani) states that the following three conditions on a topological group G are equivalent: G is (Hausdorff and) first countable (equivalently: the identity element 1 is closed in G, and there is a countable basis of neighborhoods for 1 in G). G is metrisable (as a topological space). There is a left-invariant metric on G that induces the given topology on G.”

**Sources:**

- Garrett Birkhoff, A note on topological groups, Compositio Math. 3 (1936), 427–430
- Shizuo Kakutani, Über die Metrisation der topologischen Gruppen, Proc. Imp. Acad. Tokyo 12 (1936), 82–84

### Continuous Polish images close Borel sets under projections

**Remember:** Defining analytic sets as continuous images of Polish spaces keeps projections closed and yields Suslin's theorem.

*Makes the theorem clean to state or prove.* Rank \#2013. MSC 54H05 (Descriptive set theory (topological aspects of Borel, analytic, projective, etc. sets)), 03E15, 28A05. arXiv math.GN, math.LO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A subset of a Polish space is analytic (or Suslin) if it is empty or the continuous image of a Polish space (equivalently, the projection of a Borel subset of a product of Polish spaces).

**Problem.** Analytic sets are closed under continuous images, projections, and countable unions and intersections, and by Suslin's theorem a set is Borel if and only if both it and its complement are analytic.

**How the definition helps.** Because projections of Borel sets need not be Borel, widening to continuous images of Polish spaces repairs closure under projection by definition (our own). Lusin's separation theorem separates disjoint analytic sets by a Borel set, from which Suslin's characterization Δ¹₁ = Borel follows immediately (our own). The hard work moves to coding Polish spaces via trees on Baire space ω<sup>ω</sup> (our own).

**Wikipedia:** [Analytic set](https://en.wikipedia.org/wiki/Analytic_set). It says: “a subset of a Polish space X is an analytic set if it is a continuous image of a Polish space. ... Suslin proved that if the complement of an analytic set is analytic then the set is Borel.”

**Sources:**

- Mikhail Suslin, Sur une définition des ensembles mesurables B sans nombres transfinis, C. R. Acad. Sci. Paris 164 (1917), 88–91
- Alexander S. Kechris, Classical Descriptive Set Theory (1995)

### Standard Borel spaces forget the Polish metric so uncountable models are unique

**Remember:** Keeping only the Borel σ-algebra of a Polish space makes every uncountable Polish space Borel-isomorphic.

*Makes the theorem clean to state or prove.* Rank \#2751. MSC 54H05 (Descriptive set theory (topological aspects of Borel, analytic, projective, etc. sets)), 28A05, 60B05. arXiv math.LO, math.GN. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A standard Borel space is a measurable space (X, B) whose σ-algebra B is the Borel σ-algebra generated by some Polish (separable, completely metrizable) topology on X.

**Problem.** By Kuratowski's Borel isomorphism theorem, two standard Borel spaces are Borel isomorphic if and only if they have the same cardinality; in particular, every uncountable standard Borel space is isomorphic to ℝ and to Cantor space.

**How the definition helps.** Discarding the specific metric while remembering that a Polish topology exists erases homeomorphism obstructions (like dimension or connectedness) while preserving Lusin–Suslin injectivity (our own). Embedding into Cantor space and applying Schröder–Bernstein on Borel maps completes the classification (our own).

**Wikipedia:** [Standard Borel space](https://en.wikipedia.org/wiki/Standard_Borel_space), [Polish space](https://en.wikipedia.org/wiki/Polish_space). It says: “a standard Borel space is the Borel space associated with a Polish space. Except in the case of discrete Polish spaces, the standard Borel space is unique, up to isomorphism of measurable spaces.”

**Sources:**

- Kazimierz Kuratowski, Topology, Vol. I (1966)
- Alexander S. Kechris, Classical Descriptive Set Theory (1995)

### The Borel hierarchy stratifies Borel sets by countable rank for transfinite induction

**Remember:** Alternating countable unions and complements from open sets stratifies all Borel sets into transfinite ranks.

*Makes the theorem clean to state or prove.* Rank \#3470. MSC 54H05 (Descriptive set theory (topological aspects of Borel, analytic, projective, etc. sets)), 03E15. arXiv math.LO, math.GN. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Starting with Σ<sup>0</sup><sub>1</sub> = open sets and Π<sup>0</sup><sub>1</sub> = closed sets of a Polish space, the Borel hierarchy defines Σ<sup>0\_α</sup> as countable unions of sets in ⋃<sub>β&lt;α</sub> Π<sup>0\_β</sup> and Π<sup>0\_α</sup> as their complements for every countable ordinal α &lt; ω<sub>1</sub>.

**Problem.** Every Borel subset of a Polish space appears at some countable rank α &lt; ω<sub>1</sub>, enabling transfinite induction across all Borel sets, and in every uncountable Polish space every level Σ<sup>0\_α</sup> is strictly larger than all earlier levels.

**How the definition helps.** Replacing the implicit 'smallest σ-algebra' definition with an explicit transfinite generation tower lets properties of open sets propagate by countable induction to all Borel sets (our own). Diagonalizing against universal Σ<sup>0\_α</sup> sets proves the hierarchy never collapses before ω<sub>1</sub> (our own).

**Wikipedia:** [Borel hierarchy](https://en.wikipedia.org/wiki/Borel_hierarchy). It says: “the Borel hierarchy is a stratification of the Borel algebra generated by the open subsets of a Polish space. Elements of this algebra are called Borel sets; each Borel set is assigned a unique countable ordinal number called its rank. ... One common use of the Borel hierarchy is to prove facts about the Borel sets using transfinite induction on rank.”

**Sources:**

- Alexander S. Kechris, Classical Descriptive Set Theory (1995)
- S. M. Srivastava, A Course on Borel Sets (1998)

### Scott-open sets equate topological continuity with preserving directed suprema

**Remember:** Taking upper sets inaccessible by directed joins as open makes Scott continuity mean preserving directed suprema.

*True by definition.* Rank \#4090. MSC 54H30 (Applications of general topology to computer science (e.g., digital topology, image processing)), 54F05, 22A26. arXiv math.GN, cs.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** On a poset P, a subset U is Scott-open if it is an upper set and every directed subset D whose supremum lies in U already meets U. The Scott topology consists of all Scott-open sets.

**Problem.** A function between posets is continuous for the Scott topology if and only if it is Scott-continuous, meaning it preserves all directed suprema.

**How the definition helps.** Inaccessibility by directed joins directly encodes the finite-approximation idea of computation: reaching a limit inside an open property requires reaching it at a finite stage (our own). Pulling back Scott-open sets then enforces monotonicity and directed-supremum preservation simultaneously, turning Kleene's fixed-point theorem into domain topology (our own).

**Wikipedia:** [Scott continuity](https://en.wikipedia.org/wiki/Scott_continuity). It says: “A subset U of a partially ordered set P is called Scott-open if it is an upper set and if it is inaccessible by directed joins, i.e. if all directed sets D with supremum in U have non-empty intersection with U. The Scott-open subsets of a partially ordered set P form a topology on P, the Scott topology. A function between partially ordered sets is Scott-continuous if and only if it is continuous with respect to the Scott topology.”

**Sources:**

- Dana S. Scott, Continuous lattices, Lecture Notes in Math. 274 (1972), 97–136
- G. Gierz, K. H. Hofmann, K. Keimel, J. D. Lawson, M. Mislove, and D. S. Scott, Continuous Lattices and Domains (2003)

### I-adic topologies use ideal powers as neighborhoods to equate ring completions

**Remember:** Taking powers I<sup>n</sup> of an ideal as a neighborhood base of 0 makes algebraic completion lim R/I<sup>n</sup> topological.

*True by definition.* Rank \#5829. MSC 54H13 (Topological fields, rings, etc. (topological aspects)), 13J10. arXiv math.AC, math.GN. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Given an ideal I in a commutative ring R (or a module M over R), the I-adic topology makes the cosets x + I<sup>n</sup> (or x + I<sup>n</sup> M) for n ≥ 0 a fundamental system of open neighborhoods of x, making R a topological ring.

**Problem.** The I-adic topology is Hausdorff if and only if ⋂<sub>n</sub> I<sup>n</sup> = 0 (Krull's intersection theorem for Noetherian local rings), and its topological completion equals the inverse limit lim<sub>n</sub> R/I<sup>n</sup> (such as the p-adic integers ℤ<sub>p</sub>).

**How the definition helps.** Declaring ideal powers open immediately makes addition and multiplication continuous and yields an ultrametric where Cauchy sequences are simply compatible sequences modulo I<sup>n</sup> (our own). Proving Hausdorffness and exactness of completion moves the work to the Artin–Rees lemma (our own).

**Wikipedia:** [I-adic topology](https://en.wikipedia.org/wiki/I-adic_topology), [Topological ring](https://en.wikipedia.org/wiki/Topological_ring). It says: “In commutative algebra, the mathematical study of commutative rings, adic topologies are a family of topologies on the underlying set of a module, generalizing the p-adic topologies on the integers.”

**Sources:**

- M. F. Atiyah and I. G. Macdonald, Introduction to Commutative Algebra (1969)
- Nicolas Bourbaki, Commutative Algebra, Ch. III (1972)

### Group uniformities make every Hausdorff topological group completely regular

**Remember:** Translating identity neighborhoods gives every topological group a uniformity, making Hausdorff groups Tychonoff.

*True by definition.* Rank \#7423. MSC 54H11 (Topological groups (topological aspects)), 54D15, 54E15. arXiv math.GN, math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The left uniformity of a topological group calls x and y U-close when x⁻¹y ∈ U, for each neighbourhood U of the identity. Completely regular means continuous functions into \[0, 1\] separate each point from each closed set that misses it.

**Problem.** Every Hausdorff topological group is completely regular.

**How the definition helps.** The left uniformity induces the group's topology, and every space whose topology comes from a uniformity is completely regular. That general theorem builds the separating function from a sequence of entourages, each composed with itself inside the one before (our own).

**nLab:** [topological group](https://ncatlab.org/nlab/show/topological+group). It says: “The uniform topology for either coincides with the topology of G.”

**Wikipedia:** [Uniform space](https://en.wikipedia.org/wiki/Uniform_space). It says: “Every uniformizable space is a completely regular topological space.”

**Sources:** none listed.

### Continuous posets build every element as a directed supremum of approximations

**Remember:** Requiring every element to be the directed supremum of way-below approximations turns lattices into topological domains.

*Makes the theorem clean to state or prove.* Rank \#7470. MSC 54H12 (Topological lattices, etc. (topological aspects)), 06B35. arXiv math.GN, cs.LO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** In a poset P, x is way below y (x ≪ y) if every directed set D with sup D ≥ y already contains an element d ≥ x. A poset is continuous if for every y, the set {x : x ≪ y} is directed with supremum y.

**Problem.** Continuous lattices are precisely the injective T<sub>0</sub> spaces with respect to subspace embeddings (Scott's theorem), and their Scott-open sets have a basis of way-above cones ↑↑x = {y : x ≪ y}.

**How the definition helps.** Encoding finite approximation directly via the order relation x ≪ y makes every element a canonical directed limit of simpler elements (our own). Interpolation inside a continuous poset then produces open bases and continuous retractions automatically (our own).

**Wikipedia:** [Continuous poset](https://en.wikipedia.org/wiki/Continuous_poset). It says: “In order theory, a continuous poset is a partially ordered set in which every element is the directed supremum of elements approximating it.”

**Sources:**

- Dana S. Scott, Continuous lattices, Lecture Notes in Math. 274 (1972), 97–136
- G. Gierz, K. H. Hofmann, K. Keimel, J. D. Lawson, M. Mislove, and D. S. Scott, Continuous Lattices and Domains (2003)

### Closed subgroups of first-countable topological groups give metrizable quotients

**Remember:** Giving left cosets G/H the quotient topology makes coset spaces of closed subgroups metrizable when G is first-countable.

*Rules out counterexamples.* Rank \#9457. MSC 54H11 (Topological groups (topological aspects)), 54E35. arXiv math.GN. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a subgroup H of a topological group G, the coset space G/H has the left cosets gH as points. A set of cosets is open when its preimage in G is open.

**Problem.** The coset space of a closed subgroup of a first-countable topological group is metrizable. First countable means that each point has a countable neighborhood base.

**How the definition helps.** A compatible right-invariant pseudometric on G, from Birkhoff–Kakutani, gives a distance between cosets that is positive on distinct cosets because cosets are closed (our own). Its balls are images of balls in G, so it induces the quotient topology (our own). For ℚ in ℝ, which is not closed, ℝ/ℚ is indiscrete (our own).

**Paper or page:** [The quotient spaces of topological groups with a q-point](https://arxiv.org/abs/2311.08814v1). It says: “Let H be a closed subgroup of a first-countable topological group G (without any separator axiom on G). Then the quotient space G/H is metrizable.”

**Sources:** none listed.

### Esakia spaces add clopen down-closures to dualize Heyting algebras topologically

**Remember:** Requiring down-closures ↓C of clopens to stay clopen in a Priestley space dualizes Heyting algebras topologically.

*True by definition.* Rank \#9491. MSC 54H10 (Topological representations of algebraic systems), 06D20. arXiv math.LO, math.GN. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An Esakia space is a Priestley space (X, τ, ≤) in which the downward closure ↓C = {y ∈ X : y ≤ x for some x ∈ C} is clopen for every clopen subset C ⊆ X.

**Problem.** Esakia duality establishes a contravariant equivalence between Heyting algebras (intuitionistic propositional logics) and Esakia spaces with continuous order-preserving p-morphisms.

**How the definition helps.** Because Heyting implication U → V on clopen up-sets is the complement of ↓(U ∖ V), forcing ↓C to stay clopen makes clopen up-sets closed under Heyting implication by definition (our own). Morphisms preserving ↓ then correspond directly to Heyting homomorphisms (our own).

**Wikipedia:** [Esakia space](https://en.wikipedia.org/wiki/Esakia_space). It says: “An Esakia space is a Priestley space (X,τ,≤) such that for each clopen subset C of the topological space (X,τ), the set ↓C is also clopen. ... Esakia spaces play a fundamental role in the study of Heyting algebras, primarily by virtue of the Esakia duality—the dual equivalence between the category of Heyting algebras and the category of Esakia spaces.”

**Sources:**

- Leo Esakia, Topological Kripke models, Soviet Math. Dokl. 15 (1974), 147–151
- Leo Esakia, Heyting Algebras: Duality Theory (2019)

### Near-standardness makes Robinson's compactness theorem turn Tychonoff coordinatewise

**Remember:** X is compact iff every point of \*X lies in a standard monad, turning Tychonoff's theorem into a coordinate check.

*Makes the theorem clean to state or prove.* Rank \#3515. MSC 54J05 (Nonstandard topology), 54D30. arXiv math.GN, math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A point y ∈ \*X is near-standard if it belongs to the monad μ(x) of some standard point x ∈ X (in \*ℝ, infinitely close to a real number x ∈ X).

**Problem.** By Robinson's compactness theorem, a topological space X is compact if and only if every point of \*X is near-standard; Tychonoff's theorem then follows immediately because a point in \*(∏ X<sub>i</sub>) is near-standard iff each coordinate is near-standard.

**How the definition helps.** Translating 'every open cover has a finite subcover' into 'no point of \*X escapes all standard monads' turns a global cover quantifier into a single-point test (our own). In a product topology, monads factor coordinatewise, making Tychonoff's theorem three lines once a saturated enlargement is fixed (our own).

**Wikipedia:** [Nonstandard calculus](https://en.wikipedia.org/wiki/Nonstandard_calculus). It says: “A set A is compact if and only if its natural extension A\* has the following property: every point in A\* is infinitely close to a point of A. Thus, the open interval (0,1) is not compact because its natural extension contains positive infinitesimals which are not infinitely close to any positive real number.”

**Sources:**

- Abraham Robinson, Non-standard Analysis (1966)
- Martin Davis, Applied Nonstandard Analysis (1977)

### Ultrapowers build nonstandard spaces where Łoś's theorem delivers transfer directly

**Remember:** Quotienting ℝ<sup>ℕ</sup> by a nonprincipal ultrafilter builds \*ℝ explicitly so Łoś's theorem gives transfer immediately.

*Makes the theorem clean to state or prove.* Rank \#4120. MSC 54J05 (Nonstandard topology), 03C20. arXiv math.LO, math.GN. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Given a nonprincipal ultrafilter U on ℕ, the ultrapower \*ℝ = ℝ<sup>ℕ</sup> / U identifies two real sequences (a<sub>n</sub>) and (b<sub>n</sub>) if {n ∈ ℕ : a<sub>n</sub> = b<sub>n</sub>} ∈ U, with operations and relations defined coordinatewise modulo U.

**Problem.** By Łoś's theorem, a first-order formula holds in the ultrapower \*ℝ if and only if it holds on an index set in U, delivering the transfer principle, infinitesimals like \[(1/n)\], and ℵ<sub>1</sub>-saturation from one concrete quotient construction.

**How the definition helps.** A nonprincipal ultrafilter votes decisively on every coordinate subset while ignoring every finite set of exceptions, turning sequences into an ordered field containing genuine infinitesimals (our own). Structural induction on formulas then yields Łoś's theorem and transfer directly (our own).

**Wikipedia:** [Ultraproduct](https://en.wikipedia.org/wiki/Ultraproduct). It says: “An ultraproduct is the quotient set of the direct product of a family of structures. ... A special case of this is the ultrapower of the real numbers, which satisfies the conditions for the hyperreal numbers. ... the Robinson–Zakon presentation of the use of superstructures and their monomorphisms to construct nonstandard models of analysis”

**Sources:**

- Jerzy Łoś, Quelques remarques, théorèmes et problèmes sur les classes définissables d'algèbres (1955)
- Robert Goldblatt, Lectures on the Hyperreals (1998)

### Overspill pushes any internal property on all standard naturals to an infinite index

**Remember:** Because ℕ is external inside \*ℕ, any internal set containing ℕ must spill over to an infinite hyperinteger.

*True by definition.* Rank \#6646. MSC 54J05 (Nonstandard topology), 03H05. arXiv math.LO, math.GN. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The overspill principle states that if an internal subset A ⊆ \*ℕ contains every standard natural number n ∈ ℕ, then A must contain an unlimited (infinite) hypernatural number H ∈ \*ℕ ∖ ℕ.

**Problem.** Overspill immediately equates microcontinuity with ε–δ continuity, turns asymptotic limits into single infinite-index statements, and produces hyperfinite approximations of arbitrary internal sequences.

**How the definition helps.** If A contained only standard naturals then A = ℕ would be internal, contradicting that ℕ is external (since ℕ is closed under +1 yet not all of \*ℕ) (our own). That one-line contradiction produces explicit infinite witnesses H or appreciable thresholds δ &gt; 0 on demand (our own).

**Wikipedia:** [Overspill](https://en.wikipedia.org/wiki/Overspill). It says: “overspill (referred to as overflow by Goldblatt (1998, p. 129)) is a widely used proof technique. It is based on the fact that the set of standard natural numbers N is not an internal subset of the internal set \*N of hypernatural numbers. ... If an internal set contains N it contains an unlimited (infinite) element of \*N.”

**Sources:**

- Robert Goldblatt, Lectures on the Hyperreals (1998)
- Abraham Robinson, Non-standard Analysis (1966)

### Internal sets demarcate the exact universe where transfer and induction remain valid

**Remember:** Restricting transfer and induction to internal sets inside the model prevents paradoxes from external sets like ℕ or monads.

*Rules out counterexamples.* Rank \#7512. MSC 54J05 (Nonstandard topology), 03H05. arXiv math.LO, math.GN. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** An internal set is a set that belongs to the nonstandard superstructure (equivalently, an element of \*S for some standard set S, or an ultraproduct of a sequence of standard sets). Subsets outside this class, such as ℕ ⊂ \*ℕ or a monad μ(x), are external.

**Problem.** Induction, least-upper-bound completeness, and the transfer principle hold for all internal sets and fail precisely on external sets, resolving why \*ℝ contains infinitesimals without contradicting the Archimedean property.

**How the definition helps.** Narrowing second-order quantifiers from arbitrary subsets to internal subsets lets the transferred completeness axiom remain true in \*ℝ while allowing external bounded sets like the infinitesimals to lack a least upper bound (our own). Recognizing which sets are internal is the core discipline of nonstandard proofs (our own).

**Wikipedia:** [Internal set](https://en.wikipedia.org/wiki/Internal_set). It says: “an internal set is a set that is a member of a model. The concept of internal sets is a tool in formulating the transfer principle ... at the set-theoretic level, the propositions in such a language are interpreted to apply only to internal sets rather than to all sets”

**Sources:**

- Martin Davis, Applied Nonstandard Analysis (1977)
- Robert Goldblatt, Lectures on the Hyperreals (1998)

### Syntopogenous orders unify topologies, proximities, and uniformities in one framework

**Remember:** Directed families of topogenous orders A ≺ B capture topologies, proximities, and uniformities in a single axiom system.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12483. MSC 54A15 (Syntopogeneous structures), 54E05, 54E15. arXiv math.GN. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A topogenous order on X is a relation ≺ on subsets refining inclusion and closed under finite unions and intersections; a syntopogenous structure (Császár) is a directed family of topogenous orders satisfying a square-root interpolation axiom.

**Problem.** Topologies, proximity spaces, and uniform spaces all arise as special cases of syntopogenous spaces (single order, single symmetric order, or symmetric family), unifying continuity, proximity maps, uniform continuity, and compactification/completion constructions.

**How the definition helps.** Encoding 'A lies strictly inside B' as a binary relation A ≺ B abstracts neighborhood inclusion (topology), non-nearness A ≺ X ∖ B (proximity), and uniform entourages U\[A\] ⊆ B (uniformity) simultaneously (our own). Morphisms, subspaces, products, and completions then work uniformly once for all three theories, while the hard work moves to checking symmetry and idempotence specializations (our own).

**Wikipedia:** [Ákos Császár](https://en.wikipedia.org/wiki/%C3%81kos_Cs%C3%A1sz%C3%A1r). It says: “He introduced the notion of syntopogeneous spaces, a generalization of topological spaces.”

**Sources:**

- Á. Császár, Foundations of General Topology (1963)

### Pseudotopological spaces form a quasitopos containing Top

**Remember:** Axiomatizing ultrafilter limits embeds Top in a locally Cartesian closed quasitopos with all function spaces.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13023. MSC 54A20 (Convergence in general topology (sequences, filters, limits, convergence spaces, nets, etc.)), 18F60. arXiv math.GN, math.CT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** Classically, a pseudotopological space assigns each ultrafilter on its underlying set a set of limits. For every x, the principal ultrafilter at x must have x among its limits. A map is continuous if it sends each convergent ultrafilter to an ultrafilter converging to the image of each original limit (our own).

**Problem.** Pseudotopological spaces form a quasitopos: a category with function spaces for all objects, also fibrewise over any base, and more structure that we omit. Topological spaces form a full reflective subcategory of it.

**How the definition helps.** With limits free apart from the principal-ultrafilter condition, the quasitopos theorem for pseudotopological spaces gives the function spaces over any base (our own). A topological space gives a pseudotopology by ordinary ultrafilter convergence, which embeds Top fully, and topological modification gives the reflector (our own).

**nLab:** [pseudotopological space](https://ncatlab.org/nlab/show/pseudotopological+space), [nice category of spaces](https://ncatlab.org/nlab/show/nice+category+of+spaces). It says: “is a quasitopos and may be thought of as a nice category of spaces that includes Top as a full subcategory.”

**Sources:**

- [Mike Shulman, Pseudotopological spaces and the Stone-Čech compactification (notes, 2008)](https://home.sandiego.edu/~shulman/papers/pstonecech.pdf)
- [Gustave Choquet, Convergences, Annales de l'université de Grenoble 23 (1947–1948) 57–112](https://www.numdam.org/item/AUG_1947-1948__23__57_0/)

### Patch topologies keep inverse limits of spectral spaces compact

**Remember:** Adjoining complements of compact opens turns spectral spaces into Stone spaces, keeping spectral limits compact.

*True by definition.* Rank \#12813. MSC 54B35 (Spectra in general topology). arXiv math.GN. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A spectral space is compact, has a base of compact open sets closed under finite intersections, and is sober, a condition we omit. Its patch topology is generated by the compact open sets and their complements. A spectral map is a continuous map that pulls compact open sets back to compact open sets.

**Problem.** Any inverse limit of spectral spaces and spectral maps is compact in its original limit topology.

**How the definition helps.** The patch theorem makes each factor compact Hausdorff in its patch topology, where the spectral maps stay continuous (our own). So the compatibility equations cut out a closed subset of a compact product, since the factors are Hausdorff (our own). The original limit topology is coarser, so the limit stays compact in it (our own).

**Paper or page:** [Lemma 5.24.1.](https://stacks.math.columbia.edu/tag/0A2V). It says: “The space X = lim Xᵢ is quasi-compact.”

**Sources:**

- [The Stacks Project, Lemma 5.24.1](https://stacks.math.columbia.edu/tag/0A2V)

### Shape theory replaces maps by ANR neighborhood systems to classify wild continua

**Remember:** Approximating a compactum by inverse systems of ANR neighborhoods extends homotopy theory to spaces like the Warsaw circle.

*Makes the theorem clean to state or prove.* Rank \#10433. MSC 54C56 (Shape theory in general topology), 55P55, 57N25. arXiv math.GN, math.AT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** In Borsuk's shape theory, a compact metric space X is studied via its fundamental sequences (or inverse systems of ANR neighborhoods inside the Hilbert cube) rather than direct continuous maps into X.

**Problem.** Shape equivalence agrees with homotopy equivalence on all ANRs and finite polyhedra, yet distinguishes spaces with trivial homotopy groups like the Warsaw circle (which has the shape of S¹) and pairs naturally with Čech homology.

**How the definition helps.** Because wild continua like the Warsaw circle block continuous paths across their oscillating seam, direct maps miss their global loop; shifting morphisms to compatible homotopy classes between arbitrarily tight ANR neighborhoods lets paths bridge the seam at every finite scale (our own). The hard work is proving independence of the ambient embedding and ANR system (our own).

**Wikipedia:** [Shape theory (mathematics)](https://en.wikipedia.org/wiki/Shape_theory_%28mathematics%29). It says: “Shape theory is a branch of topology that provides a more global view of the topological spaces than homotopy theory. The two coincide on compacta dominated homotopically by finite polyhedra. Shape theory associates with the Čech homology theory while homotopy theory associates with the singular homology theory.”

**Sources:**

- S. Mardešić and J. Segal, Shape Theory (1982)

### Hereditarily indecomposable chainability uniquely pins down the pseudo-arc

**Remember:** Demanding every subcontinuum be indecomposable in a chainable continuum uniquely characterizes the generic pseudo-arc.

*Makes the theorem clean to state or prove.* Rank \#10466. MSC 54F15 (Continua and generalizations), 54F50. arXiv math.GN. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The pseudo-arc is a nondegenerate chainable (arc-like) continuum that is hereditarily indecomposable, meaning every nondegenerate subcontinuum of it is indecomposable.

**Problem.** By Bing's theorems, all nondegenerate hereditarily indecomposable chainable continua are homeomorphic to the pseudo-arc, which is homogeneous and forms a dense G\_δ (generic) set in the hyperspace of continua in ℝ<sup>n</sup> (n ≥ 2).

**How the definition helps.** Replacing smooth local arcs with crooked ε-chains at every scale forbids non-trivial subarcs while making any two finite crooked chains match up by back-and-forth refinement (our own). That back-and-forth construction simultaneously proves uniqueness and homogeneity (our own).

**Wikipedia:** [Pseudo-arc](https://en.wikipedia.org/wiki/Pseudo-arc). It says: “the pseudo-arc is the simplest nondegenerate hereditarily indecomposable continuum. The pseudo-arc is an arc-like homogeneous continuum, and played a central role in the classification of homogeneous planar continua. R. H. Bing proved that, in a certain well-defined sense, most continua in ℝn, n ≥ 2, are homeomorphic to the pseudo-arc.”

**Sources:**

- R. H. Bing, A homogeneous indecomposable plane continuum, Duke Math. J. 15 (1948), 729–742
- R. H. Bing, Concerning hereditarily indecomposable continua, Pacific J. Math. 1 (1951), 43–51

### Borel determinacy turns infinite Gale–Stewart games into automatic regularity proofs

**Remember:** Winning strategies in infinite Gale–Stewart games with Borel payoffs deliver unified proofs of Borel regularity.

*Makes the theorem clean to state or prove.* Rank \#1835. MSC 54H05 (Descriptive set theory (topological aspects of Borel, analytic, projective, etc. sets)), 03E60. arXiv math.LO, math.GN. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** In a Gale–Stewart game on a payoff set A ⊆ ω<sup>ω</sup>, two players alternate choosing natural numbers to build an infinite sequence x ∈ ω<sup>ω</sup>; Player I wins if x ∈ A, and the game is determined if one player has a winning strategy.

**Problem.** By Martin's Borel determinacy theorem, every Gale–Stewart game with a Borel payoff set is determined, yielding immediate game-theoretic proofs that all Borel sets have the perfect set property, Baire property, and Lebesgue measurability.

**How the definition helps.** Encoding regularity properties as Banach–Mazur or unfolding games turns existence of a perfect subset or open approximation into reading off a winning strategy (our own). Martin's proof shifts the immense work to unraveling Borel games into clopen games using iterated power-set coverings (our own).

**Wikipedia:** [Borel determinacy theorem](https://en.wikipedia.org/wiki/Borel_determinacy_theorem). It says: “the Borel determinacy theorem states that any Gale–Stewart game whose payoff set is a Borel set is determined, meaning that one of the two players will have a winning strategy for the game. ... It was proved by Donald A. Martin in 1975, and is applied in descriptive set theory to show that Borel sets in Polish spaces have regularity properties such as the perfect set property.”

**Sources:**

- Donald A. Martin, Borel determinacy, Ann. of Math. 102 (1975), 363–371
- Alexander S. Kechris, Classical Descriptive Set Theory (1995)

### Palais properness yields slices for Lie actions without local compactness

**Remember:** Requiring compact transporter closures for small neighborhood pairs yields local slices without local compactness.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12673. MSC 54H15 (Transformation groups and semigroups (topological aspects)), 57S20, 55R10. arXiv math.GN, math.GT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A continuous action of a Lie group G on a space X is Palais proper if each point x has a neighborhood U as follows. Every point y has a neighborhood V such that the elements g with gU meeting V form a subset of G with compact closure.

**Problem.** Let a Lie group G have a Palais proper action on a completely regular Hausdorff space, with H the stabilizer of a point x. Then some H-invariant set S through x, called a slice, makes the action map a homeomorphism from (G×S)/H onto an open invariant neighbourhood of x.

**How the definition helps.** This compactness condition does the work that local compactness of X does in the usual slice argument (our own). Palais’s slice theorem then gives the slice S and the tube (G×S)/H (our own).

**nLab:** [slice theorem](https://ncatlab.org/nlab/show/slice+theorem), [proper action](https://ncatlab.org/nlab/show/proper+action). It says: “in which case the definition of "proper action" needs to be strengthened”

**Sources:**

- [Richard S. Palais, On the Existence of Slices for Actions of Non-Compact Lie Groups, Annals of Mathematics 73 (1961) 295–323](https://doi.org/10.2307/1970335)
