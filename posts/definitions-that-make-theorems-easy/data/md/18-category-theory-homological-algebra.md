### Functors preserve composition and identities, so they preserve isomorphisms

**Remember:** A functor keeps identities and composition, so every two-sided inverse maps to a two-sided inverse.

*True by definition.* Rank \#141. MSC 18A05 (Definitions and generalizations in theory of categories), 18A22. arXiv math.CT. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A category has objects and composable arrows with identities and associative composition; an isomorphism is an arrow with a two-sided inverse. A functor F : C → D sends objects and arrows of C to D while preserving identities and composition: F(id) = id and F(g ∘ f) = F(g) ∘ F(f).

**Problem.** Every functor sends isomorphic objects to isomorphic objects. Consequently, if a topological invariant such as the fundamental group gives non-isomorphic groups for two spaces, those spaces cannot be homeomorphic.

**How the definition helps.** Applying F to g ∘ f = id and f ∘ g = id immediately yields F(g) ∘ F(f) = id and F(f) ∘ F(g) = id, so F(f) is invertible (our own). The hard mathematical work moves to constructing informative functors like homology or π₁ and computing them on concrete spaces (our own).

**Wikipedia:** [Functor](https://en.wikipedia.org/wiki/Functor), [Category (mathematics)](https://en.wikipedia.org/wiki/Category_%28mathematics%29). It says: “That is, functors must preserve identity morphisms and composition of morphisms. ... if f is an isomorphism in C, then F(f) is an isomorphism in D.”

**Sources:**

- S. Eilenberg and S. Mac Lane, General theory of natural equivalences, Trans. Amer. Math. Soc. 58 (1945) 231–294
- S. Mac Lane, Categories for the Working Mathematician, 2nd ed., Springer (1998)

### Universal property of products makes them unique up to unique isomorphism

**Remember:** A product P of X and Y receives a unique map from any Q with maps to X and Y, forcing uniqueness up to isomorphism.

*True by definition.* Rank \#826. MSC 18A30 (Limits and colimits (products, sums, directed limits, pushouts, fiber products, equalizers, kernels, ends and coends, etc.)). arXiv math.CT. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** A product of objects X and Y is an object P with maps to X and to Y, called projections, that is universal. Universal means this: take any object Q with maps to X and to Y. Then exactly one map from Q to P, composed with the projections, gives the maps of Q.

**Problem.** Any two products of the same pair of objects are isomorphic.

**How the definition helps.** Universality gives one compatible map in each direction (our own). Each composite preserves both projections, as does the identity (our own). Uniqueness therefore makes both composites identities (our own).

**Paper or page:** [An Infinitely Large Napkin: Cats: Categories](https://venhance.github.io/napkin/Napkin.pdf). It says: “When they exist, products are unique up to isomorphism: given two products P₁ and P₂ of X and Y there is an isomorphism between the two objects.”

**Sources:**

- [Evan Chen, An Infinitely Large Napkin (open textbook)](https://venhance.github.io/napkin/Napkin.pdf)

### Defining monics and epics by cancellation makes them dual without elements

**Remember:** Monic means left-cancellable and epic right-cancellable, so reversing arrows swaps them and sections are monic.

*True by definition.* Rank \#470. MSC 18A20 (Epimorphisms, monomorphisms, special classes of morphisms, null morphisms). arXiv math.CT. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** An arrow f : X → Y in a category is a monomorphism if f ∘ g₁ = f ∘ g₂ implies g₁ = g₂ for all parallel arrows g₁, g₂ : Z → X. Dually, f is an epimorphism if h₁ ∘ f = h₂ ∘ f implies h₁ = h₂.

**Problem.** In any category, every arrow with a left inverse (a section) is a monomorphism, and every arrow with a right inverse (a retraction) is an epimorphism; moreover, monomorphisms in C are precisely epimorphisms in the opposite category C<sup>op</sup>.

**How the definition helps.** Because injectivity is phrased purely by cancelling f on the left against test arrows, applying a left inverse r to f ∘ g₁ = f ∘ g₂ gives g₁ = r ∘ f ∘ g₁ = r ∘ f ∘ g₂ = g₂ in one line (our own). Checking when categorical monics or epics coincide with set-theoretic injections or surjections moves to specific categories like rings, where ℤ ↪︎ ℚ is epic (our own).

**Wikipedia:** [Monomorphism](https://en.wikipedia.org/wiki/Monomorphism). It says: “In the more general setting of category theory, a monomorphism (also called a monic morphism or a mono) is a left-cancellative morphism. ... Every section is a monomorphism, and every retraction is an epimorphism.”

**Sources:**

- S. Mac Lane, Categories for the Working Mathematician, 2nd ed., Springer (1998)

### A zero object creates canonical zero morphisms so kernels work without addition

**Remember:** An object that is both initial and terminal supplies unique zero arrows X → 0 → Y, letting kernels be equalizers with 0.

*Makes the theorem clean to state or prove.* Rank \#3152. MSC 18A20 (Epimorphisms, monomorphisms, special classes of morphisms, null morphisms), 18A30. arXiv math.CT. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** A zero object in a category is an object 0 that is both initial and terminal, having a unique arrow to and from every object. The unique composite X → 0 → Y defines the zero morphism 0 : X → Y, independently of any additive structure.

**Problem.** In any category with a zero object, every morphism f : X → Y has a well-defined kernel as the equalizer of f and the zero morphism 0 : X → Y, unifying kernels of groups, pointed spaces, and modules.

**How the definition helps.** Uniqueness of arrows into and out of 0 forces zero morphisms to absorb composition on both sides (g ∘ 0 = 0 and 0 ∘ h = 0), so kernels and cokernels arise purely as equalizers and coequalizers with 0 (our own). Testing whether kernels are normal or recover exact sequences moves to abelian and semi-abelian axioms (our own).

**Wikipedia:** [Zero object (algebra)](https://en.wikipedia.org/wiki/Zero_object_%28algebra%29). It says: “One often refers to the trivial object (of a specified category) since every trivial object is isomorphic to any other (under a unique isomorphism). Instances of the zero object include, but are not limited to the following: As a group, the zero group or trivial group. As a ring, the zero ring or trivial ring. ... As a module (over a ring R), the zero module.”

**Sources:**

- S. Mac Lane, Categories for the Working Mathematician, 2nd ed., Springer (1998)

### Path concatenation makes the free category on a quiver left adjoint to forgetting

**Remember:** Taking vertices as objects and finite edge paths as morphisms gives the free category left adjoint to Cat → Quiv.

*True by definition.* Rank \#2240. MSC 18A10 (Graphs, diagram schemes, precategories), 18A40. arXiv math.CT. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** A quiver is a directed multigraph with vertices and arrows, with no composition or identities. The free category (path category) on a quiver has the same vertices as objects and finite directed paths as morphisms, with empty paths as identities and concatenation as composition.

**Problem.** The free category construction is left adjoint to the forgetful functor from small categories to quivers, so any quiver morphism into a category extends uniquely to a functor.

**How the definition helps.** Because every morphism in the free category is uniquely a finite chain of generating edges, a functor on it is completely determined by where it sends each vertex and edge (our own). Adding relations between paths moves the difficulty to word problems and presentations of categories (our own).

**Wikipedia:** [Free category](https://en.wikipedia.org/wiki/Free_category), [Quiver (mathematics)](https://en.wikipedia.org/wiki/Quiver_%28mathematics%29). It says: “In category theory, a quiver can be understood to be the underlying structure of a small category, but without composition or a designation of identity morphisms. That is, there is a forgetful functor from Cat (the category of small categories) to Quiv (the category of multidigraphs). Its left adjoint is a free functor which, from a quiver, makes the corresponding free category.”

**Sources:**

- S. Mac Lane, Categories for the Working Mathematician, 2nd ed., Springer (1998)

### Subobjects as equivalence classes of monics unify substructures without elements

**Remember:** Identifying isomorphic monomorphisms into A defines subobjects purely by arrows, matching subsets, subgroups, and ideals.

*Makes the theorem clean to state or prove.* Rank \#2967. MSC 18A32 (Factorization systems, substructures, quotient structures, congruences, amalgams), 18A20. arXiv math.CT. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Two monomorphisms m₁ : S₁ ↪︎ A and m₂ : S₂ ↪︎ A are equivalent if each factors through the other (necessarily via an isomorphism S₁ ≅ S₂ over A). A subobject of A is an equivalence class of monomorphisms into A, ordered by factorization; dually, quotient objects are classes of epimorphisms out of A.

**Problem.** Subobjects form a preorder (a poset when well-powered) that specializes to subsets in Set, subgroups in Grp, and submodules in R-Mod, and pulls back functorially along any morphism whenever pullbacks exist.

**How the definition helps.** Replacing membership by isomorphism classes of monomorphisms eliminates set-theoretic elements while keeping functorial pullback, since pullbacks preserve monomorphisms in every category (our own). Requiring subobjects to be classified by truth maps leads to elementary topoi (our own).

**Wikipedia:** [Subobject](https://en.wikipedia.org/wiki/Subobject). It says: “In category theory, a branch of mathematics, a subobject of an object A in a category is a monomorphism into A, “up to isomorphism”. ... For example, subobjects correspond to subsets in the category of sets, to subgroups in the category of groups, to subrings in the category of rings, etc. The dual concept to a subobject is a quotient object.”

**Sources:**

- S. Mac Lane, Categories for the Working Mathematician, 2nd ed., Springer (1998)

### Viewing groups as one-object groupoids turns conjugations into natural isomorphisms

**Remember:** In a groupoid every arrow is invertible; viewing a group as a one-object groupoid turns conjugations into natural maps.

*True by definition.* Rank \#981. MSC 18B40 (Groupoids, semigroupoids, semigroups, groups (viewed as categories)), 20L05. arXiv math.CT, math.GR. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A groupoid is a category in which every morphism is an isomorphism. A group G is canonically identified with the one-object groupoid BG whose single object has automorphism group G under composition.

**Problem.** Under delooping G ↦ BG, group homomorphisms correspond exactly to functors BG → BH, conjugations between homomorphisms correspond to natural isomorphisms, and group actions correspond to functors BG → Set.

**How the definition helps.** Encoding group elements as invertible arrows makes functoriality literally the homomorphism law φ(gh) = φ(g)φ(h), while the naturality square g′·φ(x) = ψ(x)·g′ is literally conjugation ψ(x) = g′φ(x)(g′)⁻¹ (our own). Passing from one to many objects unlocks covering spaces and orbit groupoids (our own).

**Wikipedia:** [Groupoid](https://en.wikipedia.org/wiki/Groupoid). It says: “A groupoid can be seen as a: ... Category in which every morphism is invertible. ... A groupoid where there is only one object is a usual group. ... Special cases include: Setoid: a set that comes with an equivalence relation, G-set: a set equipped with an action of a group G.”

**Sources:**

- R. Brown, Topology and Groupoids, BookSurge (2006)

### Posets as categories make Galois connections adjunctions and lattices self-dual

**Remember:** Viewing a poset as a thin category makes any complete join-semilattice gain meets as right adjoints for free.

*True by definition.* Rank \#4287. MSC 18B35 (Preorders, orders, domains and lattices (viewed as categories)), 06B23. arXiv math.CT, math.RA. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** Let f be a monotone map between ordered sets. A right adjoint of f is a monotone map g in the other direction such that f(x) ≤ y exactly when x ≤ g(y).

**Problem.** The category of complete lattices and join-preserving maps is isomorphic to its opposite.

**How the definition helps.** A map of complete lattices preserves all joins exactly when it has a right adjoint, which then preserves all meets, the joins of the reversed order. So send each lattice to its reversed order and each map to its right adjoint. This is a functor to the opposite category, because right adjoints compose in reverse order. Doing it twice gives back each lattice and each map (our own).

**nLab:** [suplattice](https://ncatlab.org/nlab/show/suplattice). It says: “(which takes a morphism f: P → Q to gᵒᵖ: Qᵒᵖ → Pᵒᵖ, where g is right adjoint to f) also means that colimits may be formed as appropriate limits”

**Paper or page:** [Completeness and injectivity](https://arxiv.org/abs/2005.05311). It says: “A function f: L ⟶ L′ preserves arbitrary suprema if and only if there exists a function u: L′ ⟶ L such that f ⊣ u.”

**Sources:**

- [Soichiro Fujii, Completeness and injectivity, Proposition 2.2](https://arxiv.org/abs/2005.05311v2)

### Exact sequences make dimensions add and finite group orders multiply

**Remember:** Requiring im(f) = ker(g) in 0 → A → B → C → 0 makes rank–nullity add dimensions and multiply group orders.

*True by definition.* Rank \#83. MSC 18E10 (Abelian categories, Grothendieck categories), 16D10. arXiv math.AC, math.CT. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A sequence of modules and module maps … → A → B → C → … is exact at B if the image of A → B equals the kernel of B → C. It is exact if it is exact at every place. A short exact sequence is an exact sequence 0 → A → B → C → 0. With f : A → B and g : B → C, this says three things: f is one-to-one, g is onto, and the image of f is the kernel of g. So f(A) ≅ A is a submodule of B, and C ≅ B/f(A).

**Problem.** Let 0 → A → B → C → 0 be a short exact sequence. For finite-dimensional vector spaces, dim B = dim A + dim C. For finite abelian groups, \|B\| = \|A\| · \|C\|. More generally, let 0 → V₁ → V₂ → … → Vₙ → 0 be an exact sequence of finite-dimensional vector spaces. Then the alternating sum dim V₁ − dim V₂ + dim V₃ − … is zero.

**How the definition helps.** A short exact sequence is a submodule and its quotient written on one line. So the count is the first isomorphism theorem: the rank–nullity theorem gives the dimensions, and Lagrange's theorem gives the orders (our own account). For the long sequence, let Kᵢ be the image of Vᵢ₋₁ → Vᵢ. Exactness makes each 0 → Kᵢ → Vᵢ → Kᵢ₊₁ → 0 a short exact sequence. So dim Vᵢ = dim Kᵢ + dim Kᵢ₊₁, and the alternating sum cancels in pairs (our own). The quote gives the general form: the length of a module, the number of steps in a longest chain of submodules, adds along short exact sequences. No step is hard. These counts cannot recover B from A and C: both ℤ/4 and ℤ/2 ⊕ ℤ/2 sit in a short exact sequence between two copies of ℤ/2.

**Wikipedia:** [Length of a module](https://en.wikipedia.org/wiki/Length_of_a_module), [Exact sequence](https://en.wikipedia.org/wiki/Exact_sequence). It says: “Suppose 0 → L → M → N → 0 is a short exact sequence of R-modules. Then M has finite length if and only if L and N have finite length, and we have length<sub>R</sub>(M) = length<sub>R</sub>(L) + length<sub>R</sub>(N)”

**Sources:** none listed.

### The Yoneda lemma turns object isomorphisms into natural bijections of Hom-functors

**Remember:** Natural maps from Hom(A, −) to F correspond to elements of F(A), so probing by Hom embeds any category faithfully.

*True by definition.* Rank \#162. MSC 18A25 (Functor categories, comma categories), 18A22. arXiv math.CT. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** For an object A of a locally small category C, the representable functor h<sup>A</sup> = Hom(A, −) sends X to Hom(A, X). The Yoneda embedding sends A to h<sup>A</sup> (or contravariantly to Hom(−, A)) in the functor category Set<sup>C</sup>.

**Problem.** For every functor F : C → Set, natural transformations Nat(Hom(A, −), F) correspond bijectively to elements of F(A) via Φ ↦ Φ<sub>A</sub>(id<sub>A</sub>). Hence the Yoneda embedding is fully faithful: two objects are isomorphic if and only if their Hom-functors are naturally isomorphic.

**How the definition helps.** Naturality forces Φ<sub>X</sub>(f) = F(f)(Φ<sub>A</sub>(id<sub>A</sub>)) for every arrow f : A → X, so the single image of the identity fixes the entire transformation (our own). This reduces proving universal isomorphisms (like associativity of tensor products or uniqueness of adjoints) to matching Hom-sets; the work shifts to showing a given functor is representable (our own).

**Wikipedia:** [Yoneda lemma](https://en.wikipedia.org/wiki/Yoneda_lemma). It says: “Given a natural transformation Φ from hA to F, the corresponding element of F(A) is u=ΦA(idA); and given an element u of F(A), the corresponding natural transformation is given by ΦX(f)=F(f)(u) which assigns to a morphism f:A→X a value of F(X).”

**Sources:**

- N. Yoneda, On the homology theory of modules, J. Fac. Sci. Univ. Tokyo 7 (1954) 193–227
- S. Mac Lane, Categories for the Working Mathematician, 2nd ed., Springer (1998)

### Adjoint functors via Hom bijections make right adjoints preserve all limits

**Remember:** Natural bijections Hom(FX, Y) ≅ Hom(X, GY) make right adjoints preserve limits and left adjoints preserve colimits.

*True by definition. Confidence: medium.* Rank \#601. MSC 18A40 (Adjoint functors (universal constructions, reflective subcategories, Kan extensions, etc.)), 18A35. arXiv math.CT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** L is left adjoint to R if there are bijections Hom(LX,Y) ≅ Hom(X,RY) for every X and Y, natural in both.

**Problem.** A right adjoint R sends every limit that exists to a limit. A limit of a diagram is a universal object with compatible maps to each object of the diagram.

**How the definition helps.** Maps from X to R(lim D) correspond to maps from LX to lim D, hence to cones from LX to D (our own). The adjunction, applied to each leg, turns these into cones from X to RD, so R(lim D) has the universal property of a limit of RD.

**Paper or page:** [Categories, Lemma 4.24.5.](https://stacks.math.columbia.edu/tag/0038). It says: “In other words v commutes with representable limits.”

**Sources:**

- [Daniel M. Kan, Adjoint Functors, Transactions of the American Mathematical Society 87 (1958), 294–329](https://doi.org/10.2307/1993102)

### Naturality explains why V ≅ V\*\* is canonical while V ≅ V\* is not

**Remember:** Requiring α<sub>Y</sub> ∘ F(f) = G(f) ∘ α<sub>X</sub> for all arrows f separates coordinate-free V ≅ V\*\* from basis-dependent V ≅ V\*.

*Makes the theorem clean to state or prove.* Rank \#49. MSC 18A23 (Natural morphisms, dinatural morphisms), 15A03. arXiv math.CT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A natural transformation between functors F and G from C to D picks a map αₓ from F(x) to G(x) for each object x of C. These maps commute with every arrow: G(f)αₓ = αᵧF(f) for each f from x to y. It is a natural isomorphism when every αₓ is invertible.

**Problem.** On finite-dimensional vector spaces, the maps V → V\*\*, v ↦ (ω ↦ ω(v)), form a natural isomorphism. Over ℝ or ℂ, no family of isomorphisms V ≅ V\* is natural with respect to linear isomorphisms once dim V ≥ 1.

**How the definition helps.** Evaluation commutes with f\*\* for every linear f and is invertible in finite dimension, so V → V\*\* is a natural isomorphism (our own). On isomorphisms the dual acts by inverse transpose, so a natural V ≅ V\* would be a nondegenerate bilinear form kept by every linear isomorphism (our own). Scaling by two multiplies such a form by four, a contradiction (our own).

**nLab:** [natural transformation](https://ncatlab.org/nlab/show/natural+transformation), [unnatural isomorphism](https://ncatlab.org/nlab/show/unnatural+isomorphism). It says: “(right on the first pages) for introducing the notion of natural transformation (and with it category theory) in the first place.”

**Sources:**

- [Samuel Eilenberg, Saunders Mac Lane, General theory of natural equivalences, Transactions of the American Mathematical Society 58 (1945) 231–294](https://doi.org/10.1090/S0002-9947-1945-0013131-6)

### Pullbacks defined as universal squares make pullback pasting automatic

**Remember:** A pullback is the universal square over X → Z ← Y, so adjacent pullback squares paste automatically.

*True by definition.* Rank \#172. MSC 18A30 (Limits and colimits (products, sums, directed limits, pushouts, fiber products, equalizers, kernels, ends and coends, etc.)). arXiv math.CT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The pullback of two arrows f : X → Z and g : Y → Z is an object P = X ×<sub>Z</sub> Y with projections to X and Y forming a commuting square, such that every commuting square over f and g factors uniquely through P.

**Problem.** Given two adjacent commuting squares where the right square is a pullback, the outer rectangle is a pullback if and only if the left square is a pullback. Moreover, a category with a terminal object and all pullbacks has all finite limits.

**How the definition helps.** Testing universal cones against the outer rectangle uniquely lifts first across the right pullback and then across the left square, making the pasting law a three-line diagram chase (our own). Constructing pullbacks in specific categories moves the work to fiber products of sets, schemes, or topological spaces (our own).

**Wikipedia:** [Pullback (category theory)](https://en.wikipedia.org/wiki/Pullback_%28category_theory%29). It says: “For the general definition, a universal property is used, which essentially expresses the fact that the pullback is the "most general" way to complete the two given morphisms to a commutative square.”

**Sources:**

- S. Mac Lane, Categories for the Working Mathematician, 2nd ed., Springer (1998)
- E. Riehl, Category Theory in Context, Dover (2016)

### Categorical equivalence matches fully faithful and essentially surjective functors

**Remember:** Asking FG ≅ id and GF ≅ id naturally makes equivalence coincide with fully faithful and essentially surjective.

*Rules out counterexamples.* Rank \#485. MSC 18A22 (Special properties of functors (faithful, full, etc.)). arXiv math.CT. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A functor F : C → D is an equivalence of categories if there is a functor G : D → C with natural isomorphisms FG ≅ id<sub>D</sub> and GF ≅ id<sub>C</sub>. It is fully faithful if it induces bijections on all Hom-sets, and essentially surjective if every object of D is isomorphic to some F(c).

**Problem.** Assuming choice, a functor is an equivalence of categories if and only if it is full, faithful, and essentially surjective. Thus finite-dimensional real vector spaces are equivalent to the skeleton category of real matrices, though they are not isomorphic.

**How the definition helps.** Relaxing strict functorial inverse to natural isomorphism lets you pick one preimage per isomorphism class in D and lift morphisms uniquely via full faithfulness (our own). Without this relaxation, almost no mathematical duality (such as spaces and matrices) would hold because object collections have different sizes (our own).

**Wikipedia:** [Equivalence of categories](https://en.wikipedia.org/wiki/Equivalence_of_categories). It says: “This is a quite useful and commonly applied criterion, because one does not have to explicitly construct the "inverse" G and the natural isomorphisms between FG, GF and the identity functors.”

**Sources:**

- S. Mac Lane, Categories for the Working Mathematician, 2nd ed., Springer (1998)

### Filtered colimits commute with finite limits in Set and stay exact in modules

**Remember:** Cocones over all finite subdiagrams make filtered colimits commute with finite limits in Set and stay exact in Mod-R.

*Rules out counterexamples.* Rank \#319. MSC 18A30 (Limits and colimits (products, sums, directed limits, pushouts, fiber products, equalizers, kernels, ends and coends, etc.)), 18A35. arXiv math.CT. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A small category J is filtered if it is nonempty, every pair of objects admits maps into a common object, and every parallel pair of arrows is equalized by some arrow; equivalently, every finite diagram in J admits a cocone. A filtered colimit (generalizing direct limits over directed sets) is a colimit over a filtered category.

**Problem.** In Set, filtered colimits commute with all finite limits, and in any module category (or Grothendieck abelian category), taking filtered colimits is an exact functor preserving short exact sequences.

**How the definition helps.** Having a cocone over every finite diagram lets any finite family of elements or equations in a filtered colimit be lifted simultaneously to a single stage j ∈ J, where finite limits and exactness hold already (our own). Extending this from finite to κ-small limits leads to κ-filtered colimits and accessible categories (our own).

**Wikipedia:** [Filtered category](https://en.wikipedia.org/wiki/Filtered_category), [Direct limit](https://en.wikipedia.org/wiki/Direct_limit). It says: “A filtered colimit is a colimit of a functor F:J→C where J is a filtered category. ... An important property is that taking direct limits in the category of modules is an exact functor. ... One can show that a category has all directed limits if and only if it has all filtered colimits”

**Sources:**

- S. Mac Lane, Categories for the Working Mathematician, 2nd ed., Springer (1998)

### Defining the limit functor as a right adjoint makes limits commute with limits

**Remember:** Viewing lim<sub>I</sub> as right adjoint to constant diagrams forces I-limits and J-limits to commute by limit preservation.

*True by definition.* Rank \#1361. MSC 18A35 (Categories admitting limits (complete categories), functors preserving limits, completions), 18A40. arXiv math.CT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** For a small category I, the limit functor on I-shaped diagrams in C is a right adjoint to the constant-diagram functor from C.

**Problem.** Suppose a category has all limits of two small shapes I and J. Then taking limits over I and then over J gives the same result as the other order, up to a canonical isomorphism.

**How the definition helps.** A right adjoint preserves limits, so the limit functor over I preserves limits over J. Diagram categories compute these limits object by object (our own). This identifies the two iterated limits canonically.

**nLab:** [limits commute with limits](https://ncatlab.org/nlab/show/limits+commute+with+limits). It says: “Since the limit-construction is the right adjoint functor to the constant diagram-functor, this is a special case of right adjoints preserve limits.”

**Sources:** none listed.

### Left and right exact functors capture how Hom and tensor act on exact sequences

**Remember:** Left exact functors keep kernels and right exact ones keep cokernels, matching Hom(M, −) and M ⊗ − immediately.

*True by definition.* Rank \#800. MSC 18A22 (Special properties of functors (faithful, full, etc.)), 18E10, 16D40. arXiv math.CT, math.AC. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A sequence of modules is exact if at each place the image of the map coming in equals the kernel of the map going out. Let F be an additive functor between categories of modules: it sends modules to modules and maps to maps, and it keeps composites, identity maps and sums of maps. F is left exact if for every short exact sequence 0 → A → B → C → 0 the sequence 0 → F(A) → F(B) → F(C) is exact. F is right exact if F(A) → F(B) → F(C) → 0 is exact. F is exact if it is both.

**Problem.** For every module M over a commutative ring, the functor Hom(M, −) is left exact and the functor M ⊗ − is right exact. Neither is exact in general. Take M = ℤ/2 and the sequence 0 → ℤ → ℤ → ℤ/2 → 0, with first map multiplication by 2. The map from Hom(ℤ/2, ℤ) = 0 to Hom(ℤ/2, ℤ/2) = ℤ/2 is not onto. The map ℤ/2 ⊗ ℤ → ℤ/2 ⊗ ℤ is zero on ℤ/2, so it is not one-to-one.

**How the definition helps.** The definitions name exactly what survives. Left exactness of Hom(M, −) restates what a kernel is: a map M → B whose composite to C is zero is the same as a map M → A (our own account). Right exactness of M ⊗ − needs no work with tensors. Maps M ⊗ B → N match maps B → Hom(M, N). So for every N the sequence 0 → Hom(M ⊗ C, N) → Hom(M ⊗ B, N) → Hom(M ⊗ A, N) is exact, and this implies that M ⊗ A → M ⊗ B → M ⊗ C → 0 is exact (our own). The quote gives the general rule for adjoint functors. The work moves to the question of when the lost 0 comes back. Hom(M, −) is exact exactly when M is projective. M ⊗ − is exact exactly when M is flat, which is the definition of a flat module. Ext and Tor measure what is lost.

**Wikipedia:** [Exact functor](https://en.wikipedia.org/wiki/Exact_functor). It says: “Left and right exact functors are ubiquitous mainly because of the following fact: if the functor F is left adjoint to G, then F is right exact and G is left exact.”

**Paper or page:** [Homological Algebra, Lemma 12.7.2](https://stacks.math.columbia.edu/tag/010N). It says: “F is left exact if and only if for every short exact sequence 0 → A → B → C → 0 the sequence 0 → F(A) → F(B) → F(C) is exact.”

**Sources:** none listed.

### Horizontal composition and the interchange law make Cat a strict 2-category

**Remember:** Naturality makes horizontal and vertical composition of natural transformations interchange, turning Cat into a 2-category.

*True by definition.* Rank \#370. MSC 18A23 (Natural morphisms, dinatural morphisms), 18N10. arXiv math.CT. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** Given natural transformations α : F ⇒ F′ : C → D and β : G ⇒ G′ : D → E, their horizontal composite β ∗ α : GF ⇒ G′F′ has components β<sub>F′c</sub> ∘ G(α<sub>c</sub>) = G′(α<sub>c</sub>) ∘ β<sub>Fc</sub>. Together with vertical composition (β′ ∘ β) and (α′ ∘ α), it satisfies the interchange law (β′ ∘ β) ∗ (α′ ∘ α) = (β′ ∗ α′) ∘ (β ∗ α).

**Problem.** Small categories, functors, and natural transformations form a strict 2-category Cat, and horizontal composition can be manipulated unambiguously by whiskering and string diagrams.

**How the definition helps.** Naturality squares of β at α<sub>c</sub> make the two paths defining β ∗ α coincide, and pasting four naturality squares proves the interchange law directly by diagram chasing (our own). Generalizing strict interchange to weak 2-categories shifts coherence work into bicategories (our own).

**Wikipedia:** [Natural transformation](https://en.wikipedia.org/wiki/Natural_transformation). It says: “The two operations are related by an identity which exchanges vertical composition with horizontal composition ... As whiskering is horizontal composition with an identity, the interchange law gives immediately the compact formulas of horizontal composition ... More generally, one can build the 2-category Cat”

**Sources:**

- S. Mac Lane, Categories for the Working Mathematician, 2nd ed., Springer (1998)

### Comma categories turn arrows into objects, unifying slices and universal arrows

**Remember:** Making arrows F(a) → G(b) objects of (F ↓ G) turns universal arrows into initial objects and unifies slices.

*Makes the theorem clean to state or prove.* Rank \#2646. MSC 18A25 (Functor categories, comma categories), 18A30. arXiv math.CT. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Given functors F : A → C and G : B → C, the comma category (F ↓ G) has triples (a, b, f : F(a) → G(b)) as objects and commuting squares (u : a → a′, v : b → b′) as morphisms. Choosing one functor to pick a single object yields slice and coslice categories.

**Problem.** Universal morphisms from an object c to a functor G are simply initial objects of the comma category (c ↓ G), and pointwise Kan extensions are limits or colimits indexed by comma categories.

**How the definition helps.** Promoting morphisms to objects puts universal factorization directly into the definition of an initial object in (c ↓ G), unifying adjunctions, limits, and slice categories under one construction (our own). Computing limits inside (F ↓ G) still relies on how F and G interact with limits in C (our own).

**Wikipedia:** [Comma category](https://en.wikipedia.org/wiki/Comma_category). It says: “In mathematics, a comma category is a construction in category theory. It provides another way of looking at morphisms: instead of simply relating objects of a category to one another, morphisms become objects in their own right. ... Several mathematical concepts can be treated as comma categories, such as the special case of a slice category.”

**Sources:**

- S. Mac Lane, Categories for the Working Mathematician, 2nd ed., Springer (1998)

### Regular epimorphisms as coequalizers restore surjection behavior beyond Set

**Remember:** Defining a regular epimorphism as a coequalizer forces any monic regular epimorphism to be an isomorphism.

*Rules out counterexamples.* Rank \#3962. MSC 18A20 (Epimorphisms, monomorphisms, special classes of morphisms, null morphisms), 18A30. arXiv math.CT. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An epimorphism f : X → Y is regular if it is the coequalizer of some pair of parallel morphisms g, h : W ⇉ X. Unlike general epimorphisms such as ℤ ↪︎ ℚ in rings or dense maps in Hausdorff spaces, regular epimorphisms capture quotient maps.

**Problem.** In any category, a morphism that is both a regular epimorphism and a monomorphism is automatically an isomorphism.

**How the definition helps.** If f coequalizes g and h and is monic, then f ∘ g = f ∘ h forces g = h, so id<sub>X</sub> also coequalizes g and h and universality of f yields a two-sided inverse immediately (our own). Verifying when regular epimorphisms are closed under composition or pullback leads to regular categories (our own).

**Wikipedia:** [Epimorphism](https://en.wikipedia.org/wiki/Epimorphism). It says: “An epimorphism is said to be regular if it is a coequalizer of some pair of parallel morphisms. ... Early category theorists believed that epimorphisms were the correct analogue of surjections in an arbitrary category ... Unfortunately this is incorrect; strong or regular epimorphisms behave much more closely to surjections.”

**Sources:**

- F. Borceux, Handbook of Categorical Algebra, Vol. 1, Cambridge Univ. Press (1994)

### Reflective subcategories compute colimits by reflecting ambient colimits

**Remember:** A left adjoint reflector preserves colimits, so any reflective subcategory gets colimits by reflecting ambient ones.

*True by definition. Confidence: medium.* Rank \#2132. MSC 18A40 (Adjoint functors (universal constructions, reflective subcategories, Kan extensions, etc.)), 18A35. arXiv math.CT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A full subcategory D of C is reflective if every object X of C admits a map X → RX with RX in D. Every map from X to an object of D must factor uniquely through this map.

**Problem.** If a diagram in a reflective subcategory D of C has a colimit in C, the reflection of that colimit is its colimit in D. For example, a coproduct of abelian groups is the abelianization of their free product.

**How the definition helps.** The reflector is left adjoint to the inclusion, so it preserves colimits (our own). Its restriction to D is naturally isomorphic to the identity. Thus reflecting the ambient colimit gives a colimit of the original diagram in D.

**nLab:** [reflective subcategory](https://ncatlab.org/nlab/show/reflective+subcategory). It says: “inherits colimits from the larger category by application of the reflector”

**Sources:** none listed.

### Taking a skeleton reduces equivalence of categories to literal isomorphism

**Remember:** A skeleton keeps one object per isomorphism class, so two categories are equivalent iff their skeletons are isomorphic.

*Makes the theorem clean to state or prove.* Rank \#4657. MSC 18A22 (Special properties of functors (faithful, full, etc.)), 18A05. arXiv math.CT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A category is skeletal if isomorphic objects are equal. A skeleton of a category C is a full, skeletal subcategory that is equivalent to C, obtained by choosing one representative from each isomorphism class of objects.

**Problem.** Assuming the axiom of choice, every category is equivalent to a skeleton, and two categories are equivalent if and only if their skeletons are isomorphic.

**How the definition helps.** Removing duplicate isomorphic copies turns essential surjectivity into actual surjectivity on objects, so a fully faithful essentially surjective functor between skeletons becomes bijective on objects and hence an isomorphism (our own). Constructing canonical skeletons without choice often fails, motivating equivalence over isomorphism (our own).

**Wikipedia:** [Skeleton (category theory)](https://en.wikipedia.org/wiki/Skeleton_%28category_theory%29). It says: “A skeleton of a mathematical category is a subcategory that, roughly speaking, does not contain any extraneous isomorphisms. ... In fact, two categories are equivalent if and only if they have isomorphic skeletons. A category is called skeletal if isomorphic objects are necessarily identical.”

**Sources:**

- S. Mac Lane, Categories for the Working Mathematician, 2nd ed., Springer (1998)

### Counting the terminal object as an empty product gives all finite limits

**Remember:** Treating the terminal object as the empty product reduces all finite limits to products and equalizers or pullbacks.

*Makes the theorem clean to state or prove.* Rank \#1125. MSC 18A30 (Limits and colimits (products, sums, directed limits, pushouts, fiber products, equalizers, kernels, ends and coends, etc.)). arXiv math.CT. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A terminal object receives exactly one arrow from each object. This is the universal property of the product of the empty family.

**Problem.** A category has all finite products and equalizers exactly when it has all pullbacks and a terminal object. Both conditions say that the category has all finite limits.

**How the definition helps.** Counting the terminal object as the empty product, finite products supply it, and products with equalizers give pullbacks (our own). Conversely, a pullback over the terminal object is a binary product. Pulling back the diagonal of B along a pair of arrows from A to B gives their equalizer.

**nLab:** [finite limit](https://ncatlab.org/nlab/show/finite+limit). It says: “In particular, binary products are finite limits and the terminal object (being the limit over the empty diagram) is a finite limit.”

**Paper or page:** [Category has Products and Equalizers iff Pullbacks and Terminal Object](https://proofwiki.org/wiki/Category_has_Products_and_Equalizers_iff_Pullbacks_and_Terminal_Object). It says: “(1): C has all finite products and equalizers. (2): C has all pullbacks and a terminal object.”

**Sources:**

- [ProofWiki, Category has Products and Equalizers iff Pullbacks and Terminal Object](https://proofwiki.org/wiki/Category_has_Products_and_Equalizers_iff_Pullbacks_and_Terminal_Object)

### Conservative functors let isomorphisms be detected on simpler underlying objects

**Remember:** A conservative functor reflects isomorphisms, so bijective homomorphisms of monadic algebras are automatically isomorphisms.

*True by definition.* Rank \#6209. MSC 18A22 (Special properties of functors (faithful, full, etc.)), 18C15. arXiv math.CT. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A functor F : C → D is conservative if it reflects isomorphisms: whenever F(f) is an isomorphism in D, the original morphism f is already an isomorphism in C.

**Problem.** Every monadic functor and every faithful functor out of a balanced category is conservative; in particular, bijective homomorphisms of groups, rings, or modules are automatically isomorphisms, whereas continuous bijections of spaces need not be.

**How the definition helps.** By definition, conservativity isolates the exact property needed to test isomorphisms after applying F, and in a balanced category a faithful functor reflects monics and epics and hence isomorphisms in two lines (our own). Proving a forgetful functor is monadic via Beck's theorem still requires checking coequalizers (our own).

**Wikipedia:** [Conservative functor](https://en.wikipedia.org/wiki/Conservative_functor). It says: “In category theory, a branch of mathematics, a conservative functor is a functor F:C→D such that for any morphism f in C, F(f) being an isomorphism implies that f is an isomorphism. The forgetful functors in algebra, such as from Grp to Set, are conservative. More generally, every monadic functor is conservative. ... Every faithful functor from a balanced category is conservative.”

**Sources:**

- F. Borceux, Handbook of Categorical Algebra, Vol. 1, Cambridge Univ. Press (1994)

### The Karoubi envelope of formal pairs (X, e) freely splits every idempotent

**Remember:** Adjoining formal images (X, e) of idempotents e² = e creates a universal completion where every idempotent splits.

*True by definition.* Rank \#8466. MSC 18A35 (Categories admitting limits (complete categories), functors preserving limits, completions). arXiv math.CT. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Karoubi envelope of C has objects (X,e) with e² = e on X. An arrow from (X,e) to (Y,f) is an arrow u in C satisfying fue = u. Composition comes from C, and e serves as the identity on (X,e).

**Problem.** In the Karoubi envelope, every idempotent splits. That is, it equals j ∘ p for some maps p and j with p ∘ j equal to the identity.

**How the definition helps.** An idempotent φ on (X,e) gives the object (X,φ). The equations eφ = φe = φ and φ² = φ make φ an arrow p from (X,e) to (X,φ) and an arrow j back. Then j ∘ p is φ on (X,e), and p ∘ j is φ on (X,φ), which is the identity of (X,φ).

**nLab:** [Karoubi envelope](https://ncatlab.org/nlab/show/Karoubi+envelope). It says: “It is clear that p ∘ j is the identity e : (c, e) → (c, e)”

**Sources:** none listed.

### Converse relations make the category Rel self-dual and compact closed

**Remember:** Taking binary relations as morphisms with converse as a dagger makes Rel self-dual and compact closed with self-dual objects.

*True by definition.* Rank \#4194. MSC 18B10 (Categories of spans/cospans, relations, or partial maps), 18M10. arXiv math.CT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The category Rel has sets as objects and binary relations R ⊆ A × B as morphisms, composed by relational composition S ∘ R. Reversing pairs defines an identity-on-objects involution R ↦ R<sup>T</sup> called the converse or dagger.

**Problem.** Rel is canonically self-dual (Rel ≅ Rel<sup>op</sup>) and compact closed under Cartesian product, with every set self-dual and disjoint union serving as a biproduct.

**How the definition helps.** Because reversing arrows simply transposes the subset R ⊆ A × B to R<sup>T</sup> ⊆ B × A, the opposite category embeds identically into Rel, collapsing products with coproducts and internal Hom(A, B) with A × B (our own). Abstracting these axioms leads to allegories and dagger compact categories (our own).

**Wikipedia:** [Category of relations](https://en.wikipedia.org/wiki/Category_of_relations), [Compact closed category](https://en.wikipedia.org/wiki/Compact_closed_category). It says: “A morphism in Rel is a relation, and the corresponding morphism in the opposite category to Rel has arrows reversed, so it is the converse relation. Thus Rel contains its opposite and is self-dual. The involution represented by taking the converse relation provides the dagger to make Rel a dagger category.”

**Sources:**

- P. Freyd and A. Scedrov, Categories, Allegories, North-Holland (1990)

### Concrete categories formalize structured sets and expose why hTop is non-concrete

**Remember:** A faithful functor to Set defines concrete structured sets, letting Freyd prove hTop admits no such functor.

*Makes the theorem clean to state or prove.* Rank \#3666. MSC 18B15 (Embedding theorems, universal categories), 18A22. arXiv math.CT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A concrete category is a pair (C, U) where U : C → Set is a faithful functor, thought of as assigning each object an underlying set and each morphism a structure-preserving function. A category is concretizable if it admits at least one faithful functor to Set.

**Problem.** While every small category and standard categories like Grp and Top are concrete, Freyd proved that the homotopy category hTop of topological spaces is not concretizable.

**How the definition helps.** Isolating concreteness as a faithful functor U : C → Set turns 'objects are sets with structure' into a testable categorical property rather than an informal habit (our own). Freyd's proof uses large families of spaces with no non-trivial maps to rule out any faithful functor to Set (our own).

**Wikipedia:** [Concrete category](https://en.wikipedia.org/wiki/Concrete_category). It says: “In mathematics, a concrete category is a category that is equipped with a faithful functor to the category of sets (or sometimes to another category). This functor makes it possible to think of the objects of the category as sets with additional structure ... On the other hand, the homotopy category of topological spaces is not concretizable, i.e. it does not admit a faithful functor to the category of sets.”

**Sources:**

- J. Adámek, H. Herrlich, and G. E. Strecker, Abstract and Concrete Categories, Wiley (1990)

### Groupoid cardinality weights orbits by symmetry so \|X//G\| = \|X\|/\|G\|

**Remember:** Summing 1/\|Aut(x)\| over orbits of the action groupoid X//G makes \|X//G\| = \|X\|/\|G\| even for non-free actions.

*True by definition. Confidence: medium.* Rank \#6044. MSC 18B40 (Groupoids, semigroupoids, semigroups, groups (viewed as categories)), 20L05. arXiv math.CT, math.CO. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** The cardinality of a finite groupoid is the sum of 1/\|Aut(x)\| over one representative x of each isomorphism class. The action groupoid X//G of a group G on a set X has the points of X as objects. Each g in G gives an arrow x → gx.

**Problem.** For a finite group G acting on a finite set X, the action groupoid has cardinality \|X//G\| = \|X\|/\|G\|, even if the action is not free.

**How the definition helps.** In the action groupoid the isomorphism classes are the orbits, and the automorphisms of x form its stabilizer. So each orbit contributes one over its stabilizer order, which is the orbit size divided by \|G\| by orbit–stabilizer (our own). Summing over orbits counts every point of X once, which gives \|X\|/\|G\| (our own).

**nLab:** [groupoid cardinality](https://ncatlab.org/nlab/show/groupoid+cardinality). It says: “More generally, for an action of G on a set X, then the cardinality of the action groupoid X//G is \|X\|/\|G\|. This is traditionally sometimes called the class formula.”

**Sources:** none listed.

### Brzozowski derivatives give formal languages the final coalgebra of automata

**Remember:** Cutting off a prefix u from a language S defines u⁻¹S, endowing all languages with the final DFA coalgebra structure.

*True by definition.* Rank \#6838. MSC 18B20 (Categories of machines, automata), 68Q45. arXiv cs.FL, math.CT. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a formal language S ⊆ Σ\* and a string u ∈ Σ\*, the Brzozowski derivative is u⁻¹S = {v ∈ Σ\* \| uv ∈ S}. Pairing acceptance (ε ∈ S) with the letter derivatives a ↦ a⁻¹S equips the set of all languages with a deterministic automaton structure.

**Problem.** The set of all formal languages under Brzozowski derivatives is the final coalgebra for deterministic automata; a language is regular if and only if it has finitely many distinct derivatives, which form its minimal DFA.

**How the definition helps.** Defining transitions directly on languages by left-prefix removal makes the language-acceptance map from any automaton a unique coalgebra homomorphism, collapsing Myhill–Nerode minimization into reachability (our own). Deciding equality of regular expressions algebraically still requires normalizing derivatives up to ACI laws (our own).

**Wikipedia:** [Brzozowski derivative](https://en.wikipedia.org/wiki/Brzozowski_derivative). It says: “In theoretical computer science, particularly in formal language theory, the Brzozowski derivative u−1S, of a set S of strings and a string u, is the set of all strings obtainable from a string in S by cutting off the prefix u. Formally: u−1S={v∈Σ∗∣uv∈S}.”

**Sources:**

- J. A. Brzozowski, Derivatives of regular expressions, J. ACM 11 (1964) 481–494

### Viewing a monoid as a one-object category makes monoid actions a presheaf topos

**Remember:** Encoding left M-actions as functors BM → Set automatically makes M-sets a topos with invariant-subset classifier.

*True by definition.* Rank \#6453. MSC 18B25 (Topoi), 37B02. arXiv math.CT, math.DS. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Regard a monoid M as a one-object category B whose composition is multiplication. A left M-action is a functor B → Set, and an equivariant map is a natural transformation.

**Problem.** Sets with actions of a fixed monoid form a topos. This is a category with set-like operations such as products and an object that classifies subobjects, which here are invariant subsets.

**How the definition helps.** Actions and equivariant maps thus form the presheaf category on Bᵒᵖ (our own). The presheaf topos theorem applies since B is small.

**nLab:** [shift](https://ncatlab.org/nlab/show/shift), [category of presheaves](https://ncatlab.org/nlab/show/category+of+presheaves). It says: “Since any category of the form PSh(C) is a topos, such a category is often called a presheaf topos.”

**Sources:** none listed.

### Distributive categories make products distribute over sums in bicartesian closed ones

**Remember:** Requiring A × B + A × C ≅ A × (B + C) holds for free whenever A × − is a left adjoint, as in every CCC with sums.

*True by definition.* Rank \#10291. MSC 18B50 (Extensive, distributive, and adhesive categories), 18D15. arXiv math.CT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A category with finite products and finite coproducts is distributive if the canonical morphisms A × B + A × C → A × (B + C) and 0 → A × 0 are isomorphisms for all objects A, B, C.

**Problem.** Every cartesian closed category with finite coproducts (such as Set, any topos, or any Heyting algebra) is automatically distributive, supporting polynomial type arithmetic.

**How the definition helps.** Because cartesian closedness makes A × − a left adjoint (to (−)<sup>A</sup>), it preserves all existing colimits, immediately inverting the canonical distributivity maps from coproducts and the initial object (our own). Non-closed distributive categories such as FinSet<sup>op</sup> or CommRing<sup>op</sup> require checking distributivity directly (our own).

**Wikipedia:** [Distributive category](https://en.wikipedia.org/wiki/Distributive_category). It says: “In mathematics, a category is distributive if it has finite products and finite coproducts and such that for every choice of objects A,B,C, the canonical map \[idA×ι1,idA×ι2\]:A×B+A×C→A×(B+C) is an isomorphism ... any cartesian closed category with finite coproducts (i.e., any bicartesian closed category) is distributive.”

**Sources:**

- A. Carboni, S. Lack, and R. F. C. Walters, Introduction to extensive and distributive categories, J. Pure Appl. Algebra 84 (1993) 145–158

### Well-pointed categories have enough global elements to test arrow equality pointwise

**Remember:** Requiring maps 1 → A to separate parallel arrows f ≠ g lets morphisms be tested pointwise as in Set.

*True by definition.* Rank \#10870. MSC 18B05 (Categories of sets, characterizations), 18B25. arXiv math.CT. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A category with a terminal object 1 is well-pointed if for every pair of distinct parallel morphisms f, g : A → B there exists a global element p : 1 → A such that f ∘ p ≠ g ∘ p (i.e., 1 is a separator).

**Problem.** In a well-pointed category, function extensionality holds: two morphisms agree if and only if they agree on all global elements, separating Set from general presheaf and sheaf topoi.

**How the definition helps.** Making 1 a separator directly converts categorical equality of arrows into pointwise agreement on arrows from 1 (our own). In non-well-pointed topoi like sheaves on a space, generalized elements U → A must replace global points 1 → A (our own).

**Wikipedia:** [Well-pointed category](https://en.wikipedia.org/wiki/Well-pointed_category). It says: “In category theory, a category with a terminal object 1 is well-pointed if for every pair of arrows f,g:A→B such that f≠g, there is an arrow p:1→A such that f∘p≠g∘p. (The arrows p are called the global elements or points of the category; a well-pointed category is thus one that has "enough points" to distinguish non-equal arrows.)”

**Sources:**

- S. Mac Lane and I. Moerdijk, Sheaves in Geometry and Logic, Springer (1992)

### Curry–Howard–Lambek equates intuitionistic proofs, typed λ-terms, and CCC morphisms

**Remember:** Matching types with objects and function types with exponentials makes CCCs the exact semantics of simply typed λ-calculus.

*Makes the theorem clean to state or prove.* Rank \#223. MSC 18C50 (Categorical semantics of formal languages), 03B40, 18D15. arXiv math.CT, cs.LO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Curry–Howard–Lambek correspondence identifies propositions of intuitionistic propositional logic with types of the simply typed λ-calculus and objects of a cartesian closed category, while proofs, λ-terms, and morphisms correspond under currying and evaluation.

**Problem.** Simply typed λ-theories (up to βη-equivalence) are equivalent to cartesian closed categories, so βη-reduction equations are validated automatically by the exponential adjunction.

**How the definition helps.** Because the exponential adjunction Hom(X × Y, Z) ≅ Hom(X, Z<sup>Y</sup>) with its evaluation counit directly encodes λ-abstraction and application, the unit and counit equations are literally β- and η-conversion (our own). Extending the correspondence to dependent types moves to locally cartesian closed and comprehension categories (our own).

**Wikipedia:** [Curry–Howard correspondence](https://en.wikipedia.org/wiki/Curry%E2%80%93Howard_correspondence), [Cartesian closed category](https://en.wikipedia.org/wiki/Cartesian_closed_category). It says: “In Cartesian closed categories, a "function of two variables" (a morphism f : X×Y → Z) can always be represented as a "function of one variable" (the morphism λf : X → ZY). In computer science applications, this is known as currying; it has led to the realization that simply-typed lambda calculus can be interpreted in any Cartesian closed category. The Curry–Howard–Lambek correspondence provides a deep isomorphism between intuitionistic logic, simply-typed lambda calculus and Cartesian closed categories.”

**Sources:**

- J. Lambek and P. J. Scott, Introduction to Higher Order Categorical Logic, Cambridge Univ. Press (1986)

### Group objects internalize group axioms so Hom(−, G) is group-valued

**Remember:** Defining multiplication, unit, and inverse as arrows makes Hom(−, G) group-valued and group objects in Grp abelian.

*True by definition.* Rank \#1653. MSC 18C40 (Structured objects in a category (group objects, etc.)), 18A30. arXiv math.CT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In a category C with finite products, a group object is an object G with morphisms m : G × G → G, e : 1 → G, and inv : G → G satisfying the associative, unit, and inverse diagrams. Equivalently, Hom(−, G) lifts to a functor C<sup>op</sup> → Grp.

**Problem.** Group objects unify ordinary groups (in Set), topological groups (in Top), Lie groups (in Diff), and algebraic groups (in Sch), and every group object in the category of groups is necessarily an abelian group.

**How the definition helps.** Phrasing group axioms purely by commuting diagrams makes Yoneda identify group objects with representable group-valued presheaves, and applying the homomorphism law to m : G × G → G yields ab = ba in two lines (Eckmann–Hilton) (our own). Dualizing to finite coproducts yields cogroup objects like spheres in hTop\_\* (our own).

**Wikipedia:** [Group object](https://en.wikipedia.org/wiki/Group_object). It says: “Another way to state the above is to say G is a group object in a category C if for every object X in C, there is a group structure on the morphisms Hom(X, G) from X to G such that the association of X to Hom(X, G) is a (contravariant) functor from C to the category of groups. ... The group objects in the category of groups (or monoids) are the abelian groups.”

**Sources:**

- S. Mac Lane, Categories for the Working Mathematician, 2nd ed., Springer (1998)

### Exponentials defined by currying make cartesian closedness closed under products

**Remember:** Defining Y<sup>X</sup> as right adjoint to − × X makes currying natural and closes exponentiable objects under products.

*True by definition.* Rank \#1020. MSC 18D15 (Closed categories (closed monoidal and Cartesian closed categories, etc.)), 18A40. arXiv math.CT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** In a category with binary products, an exponential Yᴬ represents maps X × A → Y. This means that Hom(X,Yᴬ) ≅ Hom(X × A,Y) naturally in every X.

**Problem.** Suppose that exponentials by A and by B exist for every object. Then exponentials by A × B exist too, and Y to the power A × B is (Yᴬ)ᴮ.

**How the definition helps.** Maps X × (A × B) → Y are maps (X × B) × A → Y, which curry to maps X × B → Yᴬ and again to maps X → (Yᴬ)ᴮ. These bijections are natural in X, so (Yᴬ)ᴮ is the exponential by A × B (our own).

**nLab:** [exponential object](https://ncatlab.org/nlab/show/exponential+object). It says: “showing that exponentiable objects are closed under products.”

**Sources:** none listed.

### Closed monoidal categories make tensor products keep all colimits via internal Hom

**Remember:** Requiring Hom(A ⊗ B, C) ≅ Hom(A, B ⇒ C) makes tensoring a left adjoint, forcing ⊗ to preserve all colimits automatically.

*True by definition.* Rank \#2063. MSC 18D15 (Closed categories (closed monoidal and Cartesian closed categories, etc.)), 18M05. arXiv math.CT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A monoidal category (C, ⊗, I) is closed if for every object B the tensor functor − ⊗ B has a right adjoint B ⇒ − (the internal Hom), giving natural currying bijections Hom(A ⊗ B, C) ≅ Hom(A, B ⇒ C).

**Problem.** In any closed monoidal category—such as R-Mod with tensor product and Hom<sub>R</sub>—tensoring with any object automatically preserves all colimits (in particular right exactness), and its internal language is linear logic.

**How the definition helps.** Because − ⊗ B is defined to have a right adjoint, colimit preservation follows in one line from general adjunction theory without checking elements or presentations (our own). Checking whether a given monoidal category like Ring is closed can fail dramatically, as Hom(ℤ ⊗ R, S) shows (our own).

**Wikipedia:** [Closed monoidal category](https://en.wikipedia.org/wiki/Closed_monoidal_category). It says: “This means that there exists a bijection, called 'currying', between the Hom-sets Hom𝒞(A⊗B,C)≅Hom𝒞(A,B⇒C) ... The category of modules, R-Mod over a commutative ring R is a non-cartesian, symmetric, monoidal closed category. ... The internal language of closed symmetric monoidal categories is linear logic”

**Sources:**

- G. M. Kelly, Basic Concepts of Enriched Category Theory, Cambridge Univ. Press (1982)

### A single one-sided inverse splits any short exact sequence of modules

**Remember:** Having either a left inverse tf = id or right inverse gs = id immediately splits 0 → A → B → C → 0 as B ≅ A ⊕ C.

*True by definition.* Rank \#2403. MSC 18E10 (Abelian categories, Grothendieck categories), 16D10, 20E22. arXiv math.AC, math.CT. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A short exact sequence of modules 0 → A → B → C → 0 has maps f : A → B and g : B → C, with f one-to-one, g onto, and the image of f equal to the kernel of g. It splits if an isomorphism B ≅ A ⊕ C turns f into the inclusion a ↦ (a, 0) and g into the projection (a, c) ↦ c. A left splitting is a map t : B → A with tf = id. A right splitting is a map s : C → B with gs = id.

**Problem.** The splitting lemma: for a short exact sequence of modules over any ring, three conditions are equivalent. The sequence splits; it has a left splitting; it has a right splitting. The sequence 0 → ℤ → ℤ → ℤ/2 → 0, with first map multiplication by 2, does not split. For groups that are not abelian, a right splitting gives only a semidirect product. Let A₃ be the subgroup of order 3 in the symmetric group S₃. Then 1 → A₃ → S₃ → ℤ/2 → 1 has a right splitting, but S₃ is not A₃ × ℤ/2.

**How the definition helps.** One map in one direction is easier to find than an isomorphism, and the lemma says that it is enough. Given s, write b = (b − sg(b)) + sg(b). The first term lies in the kernel of g, which is f(A). The second lies in s(C). The two submodules meet only in 0, because gs = id. So B = f(A) ⊕ s(C). Given t, write b = ft(b) + (b − ft(b)), and the same argument gives B = f(A) ⊕ ker t (our own account). No step is hard; the work is to find a splitting. In the example every map ℤ/2 → ℤ is zero, so there is no s. For groups the proof fails at one point: s(C) need not be a normal subgroup, which the quote says.

**Wikipedia:** [Splitting lemma](https://en.wikipedia.org/wiki/Splitting_lemma). It says: “However, if a short exact sequence of groups is right split (2.), then it need not be left split or a direct sum (neither 1. nor 3. follows): the problem is that the image of the right splitting need not be normal.”

**Paper or page:** [Homological Algebra, Lemma 12.5.10](https://stacks.math.columbia.edu/tag/010G). It says: “Given a morphism π : B → A left inverse to A → B, there exists a unique s : C → B such that (s, π) splits the short exact sequence as in Definition 12.5.9.”

**Sources:** none listed.

### Preadditive categories enrich Hom-sets in Ab so rings are one-object categories

**Remember:** Abelian Hom-groups with bilinear composition turn rings into one-object Ab-categories and modules into additive functors.

*True by definition.* Rank \#2366. MSC 18E05 (Preadditive, additive categories), 18D20, 16D90. arXiv math.CT, math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A preadditive category (or Ab-category) is a category enriched over abelian groups: each Hom(A, B) is an abelian group and composition is bilinear, distributing over addition on both sides.

**Problem.** Unital rings are precisely one-object preadditive categories, left R-modules are additive functors R → Ab, and adding finite biproducts upgrades a preadditive category into an additive category.

**How the definition helps.** Bilinear composition with an identity arrow on a single object is literally the ring axioms for End(∗), while additive functors into Ab directly encode scalar action and distributivity (our own). Upgrading to Morita theory and exactness requires splitting idempotents and adjoining kernels and cokernels (our own).

**Wikipedia:** [Preadditive category](https://en.wikipedia.org/wiki/Preadditive_category). It says: “In mathematics, specifically in category theory, a preadditive category is another name for an Ab-category, i.e., a category that is enriched over the category of abelian groups, Ab. That is, an Ab-category 𝒞 is a category such that every hom-set Hom(A,B) in 𝒞 has the structure of an abelian group, and composition of morphisms is bilinear”

**Sources:**

- B. Mitchell, Theory of Categories, Academic Press (1965)

### In semiadditive categories, biproducts induce addition of morphisms for free

**Remember:** Asking finite products and coproducts to coincide forces a unique commutative monoid law on every Hom-set.

*True by definition.* Rank \#6648. MSC 18E05 (Preadditive, additive categories), 18A30. arXiv math.CT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A semiadditive category has a zero object, finite products and finite coproducts, and the two agree. That is, each canonical map A⊔B → A×B, with identities on the diagonal and zero maps off it, is invertible. So A⊕B is both, with a diagonal A → A⊕A and a codiagonal A⊕A → A.

**Problem.** A semiadditive category is enriched in commutative monoids: each hom-set has an addition that composition respects. So an additive category is a semiadditive category with a property (negatives exist), not with extra structure.

**How the definition helps.** Define f+g as the diagonal, then f⊕g, then the codiagonal (our own). Swapping summands gives commutativity, three summands give associativity, the zero map is the unit, and naturality gives distributivity. So inverses are unique when they exist, and being additive is a property.

**nLab:** [biproduct](https://ncatlab.org/nlab/show/biproduct). It says: “A semiadditive category is automatically enriched over the monoidal category of commutative monoids with the usual tensor product, as follows.”

**Sources:**

- [Stephen Lack, Non-canonical isomorphisms, Journal of Pure and Applied Algebra 216 (2012) 593–597, arXiv:0912.2126](https://arxiv.org/abs/0912.2126)

### Excluding the zero object from simple objects makes Schur's lemma exception-free

**Remember:** Requiring a simple object to be nonzero forces every nonzero endomorphism to be invertible, giving a division ring.

*Rules out counterexamples. Confidence: medium.* Rank \#4653. MSC 18E10 (Abelian categories, Grothendieck categories), 16D60. arXiv math.CT, math.RA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** In an abelian category, a simple object is a nonzero object having only the zero subobject and the whole object as subobjects.

**Problem.** In an abelian category, each morphism between simple objects is zero or an isomorphism. So the endomorphism ring of a simple object is a division ring (Schur’s lemma).

**How the definition helps.** A nonzero map between simple objects has zero kernel and full image, hence is invertible (our own). This makes every nonzero endomorphism invertible. If the zero object counted as simple, its endomorphism ring would be the zero ring, which is not a division ring.

**nLab:** [simple object](https://ncatlab.org/nlab/show/simple+object), [too simple to be simple](https://ncatlab.org/nlab/show/too+simple+to+be+simple). It says: “The terminal object itself is \*not\* simple, as it has only \*one\* quotient object. It is too simple to be simple.”

**Sources:** none listed.

### Normal monos and epis make every abelian category balanced

**Remember:** Because every mono is a kernel and every epi a cokernel in an abelian category, any monic epic map is an isomorphism.

*Rules out counterexamples.* Rank \#4741. MSC 18E10 (Abelian categories, Grothendieck categories), 18A20. arXiv math.CT. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An abelian category is an additive category with kernels and cokernels in which every monomorphism is a kernel and every epimorphism is a cokernel.

**Problem.** In an abelian category, a map is an isomorphism exactly when it is both monic and epic. Many other categories lack this property.

**How the definition helps.** If f is monic and epic, it is the kernel of its cokernel, which is zero, and the kernel of a zero map is an isomorphism (our own). Among torsion-free abelian groups, multiplication by two on ℤ is monic and epic but not a kernel, so it is not invertible.

**nLab:** [balanced category](https://ncatlab.org/nlab/show/balanced+category). It says: “An additive category need not be balanced: A counterexample is the category of torsion subgroup-free abelian groups, each nonzero homomorphism ℤ → ℤ is both monic and epic.”

**Paper or page:** [An Infinitely Large Napkin: Cats: Abelian](https://venhance.github.io/napkin/Napkin.pdf), [An Infinitely Large Napkin: Cats: Abelian](https://venhance.github.io/napkin/Napkin.pdf). It says: “In an abelian category, a map is an isomorphism if and only if it is monic and epic.”

**Sources:**

- [Evan Chen, An Infinitely Large Napkin (open textbook)](https://venhance.github.io/napkin/Napkin.pdf)

### Defining split sequences as direct sums makes every additive functor preserve them

**Remember:** A split short exact sequence is isomorphic to A → A ⊕ C → C, and additive functors keep biproducts automatically.

*True by definition. Confidence: medium.* Rank \#8625. MSC 18E05 (Preadditive, additive categories), 18E10. arXiv math.KT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A short exact sequence is split if it is isomorphic to A → A ⊕ C → C, with the inclusion of A and the projection onto C. So a split sequence is a direct sum together with its structure maps.

**Problem.** Every additive functor between abelian categories sends split short exact sequences to split short exact sequences. This holds even if the functor is not exact.

**How the definition helps.** An additive functor F preserves finite direct sums with their inclusions and projections, so it sends A → A ⊕ C → C to FA → FA ⊕ FC → FC (our own). The splitting lemma, which turns a right inverse of the last map into such a direct sum, links this to the other common definition (our own).

**Wikipedia:** [Splitting lemma](https://en.wikipedia.org/wiki/Splitting_lemma). It says: “we assume 3. and take as t the natural projection of the direct sum onto A”

**Sources:** none listed.

### The sheaf gluing axiom lets sheaf morphisms be tested locally on stalks

**Remember:** A sheaf glues compatible local sections uniquely over covers, so sheaf morphisms are tested on stalks.

*True by definition.* Rank \#105. MSC 18F20 (Presheaves and sheaves, stacks, descent conditions (category-theoretic aspects)), 14F06, 54B40. arXiv math.AG, math.CT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A presheaf F on a topological space assigns data F(U) to each open set U with restriction maps. It is a sheaf if for every open cover {U<sub>i</sub>} of U, sections agreeing on every U<sub>i</sub> are equal (locality), and pairwise compatible sections on the U<sub>i</sub> glue to a section on U (gluing).

**Problem.** A morphism of sheaves F → G on a topological space is a monomorphism, epimorphism, or isomorphism if and only if the induced map on stalks F<sub>x</sub> → G<sub>x</sub> is so at every point x.

**How the definition helps.** Uniqueness of gluing lets you check equality of sections on small neighborhoods of each point, while existence of gluing patches local inverse sections back into a global inverse (our own). The obstruction to lifting global sections from locally surjective maps moves directly into sheaf cohomology (our own).

**Wikipedia:** [Sheaf (mathematics)](https://en.wikipedia.org/wiki/Sheaf_%28mathematics%29). It says: “thus axioms 1 and 2 together state that any collection of pairwise compatible sections can be uniquely glued together. ... whether or not a morphism of sheaves is a monomorphism, epimorphism, or isomorphism can be tested on the stalks.”

**Sources:**

- R. Godement, Topologie algébrique et théorie des faisceaux, Hermann (1958)
- G. E. Bredon, Sheaf Theory, 2nd ed., Springer (1997)

### The Grothendieck group K₀ turns short exact sequences into formal sums

**Remember:** Modding out \[B\] = \[A\] + \[C\] for short exact sequences makes Euler characteristics and Riemann–Roch homomorphisms.

*Makes the theorem clean to state or prove.* Rank \#1030. MSC 18F30 (Grothendieck groups (category-theoretic aspects)), 14C40. arXiv math.AG, math.KT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The Grothendieck group K₀(X) is the abelian group generated by the classes \[A\] of coherent sheaves A on X. It has one relation \[B\] = \[A\] + \[C\] for each short exact sequence 0 → A → B → C → 0.

**Problem.** For a vector bundle E on a smooth projective variety X, Hirzebruch–Riemann–Roch says χ(E) = deg(ch(E)·td(X)), where ch is the Chern character and td is the Todd class.

**How the definition helps.** By the definition, any quantity that adds over short exact sequences is a homomorphism on K₀(X). Euler characteristic and Chern character add over short exact sequences, and multiplying by td(X) and taking degree are additive, so both sides are homomorphisms on K₀(X) (our own). Hirzebruch–Riemann–Roch says these two homomorphisms agree (our own).

**Wikipedia:** [Grothendieck–Riemann–Roch theorem](https://en.wikipedia.org/wiki/Grothendieck%E2%80%93Riemann%E2%80%93Roch_theorem). It says: “the Grothendieck group K0(X) of bounded complexes of coherent sheaves is canonically isomorphic to the Grothendieck group of bounded complexes of finite-rank vector bundles.”

**Paper or page:** [Grothendieck's proof of Hirzebruch-Riemann-Roch theorem](https://arxiv.org/abs/2511.06880v2). It says: “we introduce the two modern tools necessary for the generalization: the Grothendieck group K₀(X) as the natural setting for the Euler characteristic, and the Chow ring A•(X) as the setting for cycles and intersection theory.”

**Sources:**

- [Giacomo Graziani, Grothendieck's proof of Hirzebruch-Riemann-Roch theorem, arXiv:2511.06880v2 (2025)](https://arxiv.org/abs/2511.06880v2)
- [A. Borel, J.-P. Serre, Le théorème de Riemann-Roch, Bulletin de la Société mathématique de France 86 (1958)](https://doi.org/10.24033/bsmf.1500)

### Locally ringed spaces make Spec right adjoint to global sections

**Remember:** Requiring stalk maps to be local ring homomorphisms makes Spec right adjoint to Γ and dualizes affine schemes to rings.

*Rules out counterexamples.* Rank \#266. MSC 18F05 (Local categories and functors), 14A15. arXiv math.AG, math.CT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A locally ringed space is a topological space with a sheaf of commutative rings whose stalks are all local rings. A morphism of locally ringed spaces is a map of ringed spaces whose induced homomorphisms on stalks carry the maximal ideal into the maximal ideal.

**Problem.** The spectrum functor Spec from commutative rings (opposite) to locally ringed spaces is right adjoint to global sections Γ, and restricts to an anti-equivalence between commutative rings and affine schemes.

**How the definition helps.** Requiring local homomorphisms on stalks rules out arbitrary ring maps that fail to track vanishing at points, forcing the preimage of a prime ideal to match the point of the base (our own). Without the local condition, maps Spec(ℚ) → Spec(ℤ) would fail to correspond to ring homomorphisms ℤ → ℚ (our own). The remaining work constructs the structure sheaf on Spec(R) and verifies the adjunction bijection on affine opens (our own).

**Wikipedia:** [Ringed space](https://en.wikipedia.org/wiki/Ringed_space). It says: “the ring homomorphisms induced by φ between the stalks of Y and the stalks of X must be local homomorphisms, i.e. for every x∈X the maximal ideal of the local ring (stalk) at f(x)∈Y is mapped into the maximal ideal of the local ring at x∈X.”

**Sources:**

- Grothendieck &amp; Dieudonné, Éléments de géométrie algébrique I (1960)
- Hartshorne, Algebraic Geometry (1977)

### Chain complexes with ∂² = 0 keep Euler characteristic invariant under homology

**Remember:** Defining homology as ker ∂ / im ∂ when ∂² = 0 cancels boundaries in pairs, keeping ∑(−1)ⁿ dim C<sub>n</sub> = ∑(−1)ⁿ dim H<sub>n</sub>.

*True by definition. Confidence: medium.* Rank \#6. MSC 18G35 (Chain complexes (category-theoretic aspects), dg categories), 55U15. arXiv math.AT, math.KT. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A chain complex C is a sequence of modules Cₙ, one for each integer n, with maps ∂ : Cₙ → Cₙ₋₁, called boundary maps, such that ∂∂ = 0. A cycle is an element of the kernel Zₙ of ∂ on Cₙ. A boundary is an element of the image Bₙ of ∂ : Cₙ₊₁ → Cₙ. Since ∂∂ = 0, every boundary is a cycle. The n-th homology group is Hₙ(C) = Zₙ/Bₙ. The complex is bounded if only finitely many Cₙ are nonzero.

**Problem.** Let C be a bounded chain complex of finite-dimensional vector spaces over a field k. Then the alternating sum of the numbers dim Cₙ equals the alternating sum of the numbers dim Hₙ(C). Both sums give the n-th term the sign (−1)ⁿ. Example: the boundary of a triangle has 3 vertices and 3 edges, so its complex is k³ → k³. Its homology has dimension 1 in degree 0 and in degree 1, and 3 − 3 = 1 − 1.

**How the definition helps.** The definition cuts each Cₙ into pieces that can be counted. The rank–nullity theorem for ∂ on Cₙ gives dim Cₙ = dim Zₙ + dim Bₙ₋₁. The definition of homology gives dim Zₙ = dim Hₙ(C) + dim Bₙ. So dim Cₙ = dim Hₙ(C) + dim Bₙ + dim Bₙ₋₁. In the alternating sum each dim Bₙ appears twice with opposite signs, so the boundaries cancel (our own account). The common value is the Euler characteristic of the quote. No step is hard. The work is in the uses. For a finite cell complex, a space glued from finitely many discs, the left side counts cells. One must prove separately that the homology depends only on the space. Then V − E + F is the same for every way to cut a surface into cells (our own).

**Wikipedia:** [Euler characteristic](https://en.wikipedia.org/wiki/Euler_characteristic), [Chain complex](https://en.wikipedia.org/wiki/Chain_complex). It says: “More generally, one can define the Euler characteristic of any chain complex to be the alternating sum of the ranks of the homology groups of the chain complex, assuming that all these ranks are finite and only finitely many are non-zero.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)
- [C. A. Weibel, An Introduction to Homological Algebra, Cambridge Studies in Advanced Mathematics 38, Cambridge University Press, 1994](https://doi.org/10.1017/CBO9781139644136)

### Short exact sequences of chain complexes induce long exact homology sequences

**Remember:** Chasing cycles across 0 → A → B → C → 0 builds a connecting map H<sub>n</sub>(C) → H<sub>n−1</sub>(A) yielding a long exact sequence.

*Makes the theorem clean to state or prove.* Rank \#696. MSC 18G35 (Chain complexes (category-theoretic aspects), dg categories), 18E10, 55N10. arXiv math.AT, math.KT. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** A short exact sequence of chain complexes 0 → A → B → C → 0 is a sequence of chain maps that is short exact in every degree n. The connecting homomorphism δ : H<sub>n</sub>(C) → H<sub>n−1</sub>(A) lifts a cycle c ∈ C<sub>n</sub> to B<sub>n</sub>, applies ∂B, and pulls back into A{n−1}.

**Problem.** For every short exact sequence of chain complexes 0 → A → B → C → 0, the sequence … → Hₙ(A) → Hₙ(B) → Hₙ(C) → Hₙ₋₁(A) → Hₙ₋₁(B) → … is exact, with δ as the map Hₙ(C) → Hₙ₋₁(A). The snake lemma is the case of complexes with two nonzero terms. A map between two short exact sequences of modules, with vertical maps α, β, γ, gives an exact sequence 0 → ker α → ker β → ker γ → coker α → coker β → coker γ → 0.

**How the definition helps.** The diagram forces the definition of δ, and each step uses one part of exactness. The lift b exists because p is onto. The element ∂b maps to ∂c = 0 in C, so it is i(a) for exactly one a. This a is a cycle, because i(∂a) = ∂∂b = 0 and i is one-to-one. Another choice of b, or of c in its class, changes a by a boundary. The work is the diagram chase that proves exactness at the three kinds of places (our own account). Homology does not keep short exact sequences exact: Hₙ(B) → Hₙ(C) need not be onto, and δ records what is missed. The long exact sequence of a pair of spaces comes from this theorem, and so do those of Tor and Ext.

**Wikipedia:** [Snake lemma](https://en.wikipedia.org/wiki/Snake_lemma), [Zig-zag lemma](https://en.wikipedia.org/wiki/Zig-zag_lemma). It says: “The important statement of the lemma is that a connecting homomorphism d exists which completes the exact sequence.”

**Paper or page:** [Homological Algebra, Lemma 12.13.6](https://stacks.math.columbia.edu/tag/0111), [Homological Algebra, Lemma 12.5.17](https://stacks.math.columbia.edu/tag/010H). It says: “Suppose that 0 → A<sub>•</sub> → B<sub>•</sub> → C<sub>•</sub> → 0 is a short exact sequence of chain complexes of 𝒜. Then there is a canonical long exact homology sequence”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)
- [C. A. Weibel, An Introduction to Homological Algebra, Cambridge Studies in Advanced Mathematics 38, Cambridge University Press, 1994](https://doi.org/10.1017/CBO9781139644136)

### Defining injectives by exact Hom makes right adjoints preserve them

**Remember:** Calling I injective when Hom(−, I) is exact makes right adjoints of exact functors preserve injectives.

*True by definition.* Rank \#1742. MSC 18G05 (Projectives and injectives (category-theoretic aspects)), 18A40. arXiv math.KT. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** An object I is injective if the functor Hom(−,I) of maps into I is exact.

**Problem.** Let u be a right adjoint of a functor v between abelian categories. If v is exact, then u sends injective objects to injective objects.

**How the definition helps.** By adjunction, Hom(−,u(I)) equals Hom(v(−),I), a composite of two exact functors, so it is exact (our own). In fact it is enough that v preserves monomorphisms (our own).

**Paper or page:** [Stacks Project, Homology, Lemma 12.29.1](https://stacks.math.columbia.edu/tag/015Z). It says: “u transforms injectives into injectives.”

**Sources:** none listed.

### Monoidal pentagon and triangle axioms make every formal coherence diagram commute

**Remember:** Imposing just the pentagon and triangle axioms makes every formal diagram of associators and unitors commute.

*Rules out counterexamples.* Rank \#687. MSC 18M05 (Monoidal categories, symmetric monoidal categories). arXiv math.CT. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A formal monoidal diagram has bracketed words in variables and the unit as vertices, and composites and tensors of identities, associators, unitors and their inverses as arrows. Its vertices are words, not objects, so two different bracketings stay different even when they evaluate to the same object (our own).

**Problem.** Mac Lane's coherence theorem: in any monoidal category, every formal diagram of associators, unitors and identities commutes.

**How the definition helps.** The vertices of a formal diagram are words, so the theorem compares two arrows only when they join the same two bracketed words. Mac Lane's proof shows that two such arrows are always equal. In Isbell's skeletal category of sets, the associator on three countably infinite factors is a nonidentity map from an object to itself. Its two ends are different bracketed words, so no formal diagram compares it with an identity.

**nLab:** [Mac Lane's proof of the coherence theorem for monoidal categories](https://ncatlab.org/nlab/show/Mac+Lane%27s+proof+of+the+coherence+theorem+for+monoidal+categories), [coherence theorem](https://ncatlab.org/nlab/show/coherence+theorem), [coherence and strictification for monoidal categories](https://ncatlab.org/nlab/show/coherence+and+strictification+for+monoidal+categories). It says: “So, in order for coherence to work, we must change it to the statement that every "formal" diagram commutes.”

**Sources:**

- [Saunders Mac Lane, Natural associativity and commutativity, Rice University Studies 49 (1963) 28–46; reprinted in Saunders Mac Lane: Selected Papers, Springer (1979)](https://doi.org/10.1007/978-1-4615-7831-4_19)

### Hopf algebras give representations compatible tensors, units, and duals

**Remember:** Compatible comultiplication, counit, and antipode on an algebra make its module category rigid monoidal automatically.

*True by definition.* Rank \#265. MSC 18M80 (Species, Hopf monoids, operads in combinatorics), 16T05, 18M05. arXiv math.QA, math.CT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Hopf algebra over a field k is a bialgebra (an associative unital algebra and coassociative counital coalgebra whose coproduct and counit are algebra maps) equipped with an antipode S: H → H satisfying μ(S ⊗ id)Δ = ηε = μ(id ⊗ S)Δ.

**Problem.** The category of finite-dimensional modules over any Hopf algebra H is a rigid monoidal category: Δ defines the tensor product of representations, ε gives the trivial representation, and S constructs dual representations.

**How the definition helps.** Requiring Δ and ε to be algebra homomorphisms makes H act cleanly on V ⊗ W and on k, while the antipode axiom makes evaluation and coevaluation maps H-linear so every finite-dimensional module has a dual (our own). Proving that conversely any rigid monoidal category with a fiber functor reconstructs a Hopf algebra is Tannaka–Krein duality (our own).

**Wikipedia:** [Hopf algebra](https://en.wikipedia.org/wiki/Hopf_algebra). It says: “The representation theory of a Hopf algebra is particularly nice, since the existence of compatible comultiplication, counit, and antipode allows for the construction of tensor products of representations, trivial representations, and dual representations.”

**Sources:**

- Sweedler, Hopf Algebras (1969)
- Montgomery, Hopf Algebras and Their Actions on Rings (1993)

### Lax monoidal functors automatically send monoid objects to monoid objects

**Remember:** Giving F coherence maps FA ⊗ FB → F(A ⊗ B) and I → FI—even non-invertible—lets F transport every monoid object automatically.

*True by definition.* Rank \#1884. MSC 18M05 (Monoidal categories, symmetric monoidal categories), 18A22. arXiv math.CT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A lax monoidal functor F: C → D between monoidal categories is a functor equipped with a unit map I<sub>D</sub> → F(I<sub>C</sub>) and natural maps φ<sub>A,B</sub>: F(A) ⊗ F(B) → F(A ⊗ B) coherent with associators and unitors.

**Problem.** Every lax monoidal functor carries monoid objects in C to monoid objects in D; for instance, homology H\* sends dg algebras to graded algebras, and right adjoints of strong monoidal functors are automatically lax monoidal.

**How the definition helps.** Composing F(μ) with φ<sub>M,M</sub>: F(M) ⊗ F(M) → F(M ⊗ M) builds multiplication on F(M), and the lax coherence axioms directly imply associativity and unitality without requiring φ to be invertible (our own). Verifying the coherence maps for examples like the Eilenberg–Zilber map in homology takes the geometric work (our own).

**Wikipedia:** [Monoidal functor](https://en.wikipedia.org/wiki/Monoidal_functor). It says: “The coherence maps of lax monoidal functors satisfy no additional properties; they are not necessarily invertible. ... If (M,μ,ϵ) is a monoid object in C, then (FM,Fμ∘ϕM,M,Fϵ∘ϕ) is a monoid object in D.”

**Sources:**

- Mac Lane, Categories for the Working Mathematician (1971)
- Aguiar &amp; Mahajan, Monoidal Functors, Species and Hopf Algebras (2010)

### Combinatorial species turn generating function identities into natural bijections

**Remember:** Lifting power series to functors on finite bijections turns series identities into natural isomorphisms.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#7373. MSC 18M80 (Species, Hopf monoids, operads in combinatorics), 05A15. arXiv math.CO, math.CT. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A species F assigns to each finite set the finite set of structures of some kind on it, and to each bijection the relabelling of structures. Its exponential generating function is ∑ₙ \|F(n)\| xⁿ/n!, which counts the labelled structures on n-element sets. The composition F∘G, for G with no empty structure, puts a G-structure on each block of a partition and an F-structure on the set of blocks.

**Problem.** Exponential generating functions take sums, Cauchy products and compositions of species to sums, products and compositions of power series. So an isomorphism of species gives an identity of generating functions.

**How the definition helps.** The generating function only counts structures, so isomorphic species have equal coefficients. A sum chooses a summand, a product splits the labels into an ordered pair of sets, and composition puts inner structures on the blocks of a partition (our own). The labelled counting formulas then give the sum, product and composition of power series.

**nLab:** [species](https://ncatlab.org/nlab/show/species). It says: “since the generating function of the Cauchy product of species is the product of their generating functions.”

**Sources:**

- [André Joyal, Une théorie combinatoire des séries formelles, Advances in Mathematics 42 (1981) 1–82](https://doi.org/10.1016/0001-8708(81)90052-9)

### Kan extensions defined as adjoints send representables to representables

**Remember:** Defining left and right Kan extensions as adjoints to precomposition unifies limits, adjoints, and Yoneda at once.

*True by definition. Confidence: medium.* Rank \#4081. MSC 18A40 (Adjoint functors (universal constructions, reflective subcategories, Kan extensions, etc.)), 18F20. arXiv math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a functor F between small categories, left Kan extension of Set-valued functors along F is left adjoint to restriction along F.

**Problem.** Left Kan extension along F sends the functor Hom(c, −) to the functor Hom(F(c), −). These are representable functors, which record the maps out of one object.

**How the definition helps.** Maps from the extension of Hom(c,−) to H correspond by adjunction to maps from Hom(c,−) to H∘F (our own). By Yoneda these correspond to elements of H(Fc), hence to maps from Hom(Fc,−) to H. Naturality and Yoneda identify the two functors up to canonical isomorphism.

**nLab:** [Kan extension](https://ncatlab.org/nlab/show/Kan+extension). It says: “the left Kan extension along F takes representable presheaves C(c, −) : C → 𝒱 to their image under F:”

**Sources:** none listed.

### The density theorem makes presheaves the free cocompletion of any small category

**Remember:** Every presheaf is a colimit of representables, so maps C → D extend uniquely to colimit-preserving functors on PSh(C).

*Makes the theorem clean to state or prove.* Rank \#2926. MSC 18A25 (Functor categories, comma categories), 18A35, 18A40. arXiv math.CT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a small category C, the presheaf category PSh(C) = Fun(C<sup>op</sup>, Set) receives the Yoneda embedding y : C → PSh(C). A presheaf F is canonically the colimit of representables y(c) indexed by its category of elements ∫F.

**Problem.** For any cocomplete category D, restriction along the Yoneda embedding gives an equivalence between colimit-preserving functors PSh(C) → D and arbitrary functors C → D, making PSh(C) the free cocompletion of C.

**How the definition helps.** Writing every presheaf F as colim y(c<sub>i</sub>) determines the unique cocontinuous extension η̃(F) = colim η(c<sub>i</sub>) forced by colimit preservation, and Yoneda supplies its right adjoint d ↦ D(η(−), d) (our own). Checking when η̃ also preserves finite limits leads to flat functors and Diaconescu's theorem (our own).

**Wikipedia:** [Presheaf (category theory)](https://en.wikipedia.org/wiki/Presheaf_%28category_theory%29). It says: “The density theorem states that every presheaf is a colimit of representable presheaves; in fact, C^ is the colimit completion of C ... Given a presheaf F, by the density theorem, we can write F=lim→yUi where Ui are objects in C. Then let η\~F=lim→ηUi, which exists by assumption.”

**Sources:**

- S. Mac Lane and I. Moerdijk, Sheaves in Geometry and Logic, Springer (1992)

### Grothendieck universes tame proper-class paradoxes so Set and Cat are small

**Remember:** A transitive set closed under pairs, powersets, and indexed unions forms a universe where all U-small sets form a set.

*Rules out counterexamples.* Rank \#4984. MSC 18A15 (Foundations, relations to logic and deductive systems), 03E55. arXiv math.CT, math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Grothendieck universe U is a transitive set closed under unordered pairs, power sets, and unions indexed by elements of U. Sets belonging to U are called U-small, and the axiom of universes posits that every set lies in some Grothendieck universe.

**Problem.** Inside a Grothendieck universe U, all ordinary set-theoretic constructions remain in U, while U-small categories, presheaf categories, and functor categories between them become genuine sets inside a larger universe U′ without class-size paradoxes.

**How the definition helps.** Closure under pairs, power sets, and U-indexed unions guarantees U models ZFC constructions, while stepping to a containing universe U′ turns collections of U-small objects into legitimate sets (our own). The foundational cost moves to assuming inaccessible cardinals beyond ZFC (our own).

**Wikipedia:** [Grothendieck universe](https://en.wikipedia.org/wiki/Grothendieck_universe). It says: “A Grothendieck universe is meant to provide a set in which all of mathematics can be performed. ... The idea of universes is due to Alexander Grothendieck, who used them as a way of avoiding proper classes in algebraic geometry.”

**Sources:**

- M. Artin, A. Grothendieck, and J.-L. Verdier, Théorie des topos et cohomologie étale des schémas (SGA 4), Lecture Notes in Math. 269, Springer (1972)

### Ends defined as universal wedges satisfy a categorical Fubini theorem

**Remember:** Defining the end ∫<sub>c</sub> F(c, c) as a right adjoint makes iterated ends commute and expresses natural maps as ends.

*True by definition. Confidence: medium.* Rank \#7442. MSC 18A30 (Limits and colimits (products, sums, directed limits, pushouts, fiber products, equalizers, kernels, ends and coends, etc.)), 18A23. arXiv math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A wedge from an object X to a functor T: Cᵒᵖ×C → D is a family of maps π<sub>c</sub>: X → T(c,c), one for each object c. The family must satisfy T(c,f)π<sub>c</sub> = T(f,d)π<sub>d</sub> for every f: c → d. The end of T is the universal wedge: maps from X to the end correspond naturally to wedges from X.

**Problem.** Let T be a functor on Aᵒᵖ × A × Bᵒᵖ × B, and assume that the ends below exist. Either iterated end of T is canonically isomorphic to the end of T over A × B.

**How the definition helps.** Both iterated ends and the end over A × B represent the same families of maps, so they are canonically isomorphic (our own). A map into an iterated end is a family compatible with arrows in each variable separately. Every arrow of A × B is a composite of one arrow in each variable, so these are the families compatible with all arrows.

**nLab:** [end](https://ncatlab.org/nlab/show/end). It says: “This immediately implies a Fubini theorem for ends and coends.”

**Sources:** none listed.

### Unique diagonal lifting makes orthogonal factorization systems functorial and closed

**Remember:** Factoring arrows as M ∘ E with unique diagonal fillers makes both classes closed and factorizations functorial.

*True by definition.* Rank \#10787. MSC 18A32 (Factorization systems, substructures, quotient structures, congruences, amalgams). arXiv math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** An orthogonal factorization system (E, M) on a category consists of two morphism classes closed under isomorphism such that every arrow factors as m ∘ e (e ∈ E, m ∈ M) and every commuting square with e ∈ E on the left and m ∈ M on the right admits a unique diagonal filler.

**Problem.** In any orthogonal factorization system (E, M), both E and M contain all isomorphisms, are closed under composition, determine each other by orthogonality, and make the factorization unique up to unique isomorphism and functorial.

**How the definition helps.** Applying the unique diagonal filler to a commuting square between two factorizations immediately supplies a unique inverse pair between their middle objects and lifts any morphism of arrows functorially (our own). Constructing an orthogonal system in a specific category shifts the work to image or transfinite small-object arguments (our own).

**Wikipedia:** [Factorization system](https://en.wikipedia.org/wiki/Factorization_system). It says: “E and M both contain all isomorphisms of C and are closed under composition. The factorization is functorial: if u and v are two morphisms such that vme=m′e′u for some morphisms e,e′∈E and m,m′∈M, then there exists a unique morphism w making the following diagram commute”

**Sources:**

- P. J. Freyd and G. M. Kelly, Categories of continuous functors I, J. Pure Appl. Algebra 2 (1972) 169–191

### The Mittag-Leffler condition makes inverse limits preserve short exact sequences

**Remember:** Requiring nested transition images to stabilize (not surject) kills lim¹ so inverse limits stay right exact.

*Rules out counterexamples.* Rank \#1489. MSC 18A30 (Limits and colimits (products, sums, directed limits, pushouts, fiber products, equalizers, kernels, ends and coends, etc.)), 18G10. arXiv math.CT, math.AC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An inverse system (Aᵢ) is Mittag-Leffler if the images in each Aᵢ stop shrinking. That is, for every i some j ≥ i has the same image in Aᵢ as every Aₖ with k ≥ j.

**Problem.** Take a short exact sequence 0→Aᵢ→Bᵢ→Cᵢ→0 of inverse systems of abelian groups indexed by the natural numbers. If (Aᵢ) is Mittag-Leffler, then 0→lim Aᵢ→lim Bᵢ→lim Cᵢ→0 is exact.

**How the definition helps.** Stable images let compatible lifts be chosen successively in a countable tower (our own). For a prime p, the inclusions pⁱℤ ⊂ ℤ give the standard counterexample. Their images shrink forever, and the resulting map ℤ → ℤₚ misses some p-adic integers.

**Wikipedia:** [Inverse limit](https://en.wikipedia.org/wiki/Inverse_limit). It says: “the Mittag-Leffler condition is a condition on the transition morphisms fᵢⱼ that ensures the exactness of lim”

**Paper or page:** [Stacks Project, Algebra, Lemma 10.86.4](https://stacks.math.columbia.edu/tag/0598). It says: “Suppose I is countable. If (Aᵢ) is Mittag-Leffler, then 0 → lim Aᵢ → lim Bᵢ → lim Cᵢ → 0 is exact.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 0598 (Algebra, Lemma 10.86.4)](https://stacks.math.columbia.edu/tag/0598)

### The Isbell adjunction between spaces and algebras holds by unwinding definitions

**Remember:** Pairing presheaves and copresheaves via natural maps to representables makes O ⊣ Spec hold by swapping variables.

*True by definition. Confidence: medium.* Rank \#12645. MSC 18A40 (Adjoint functors (universal constructions, reflective subcategories, Kan extensions, etc.)), 18A25. arXiv math.CT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a small category C, the functions on a presheaf X are O(X)(c) = Nat(X, C(−,c)), its natural transformations into representables. The points of a copresheaf A are Spec(A)(c) = Nat(A, C(c,−)), its natural transformations into corepresentables.

**Problem.** The functor O, from presheaves on C to the opposite of copresheaves on C, is left adjoint to Spec.

**How the definition helps.** Both sides of the adjunction specify pairings X(d) × A(c) → C(d,c), natural in c and d (our own). Fixing either argument gives the corresponding transformation into a representable. These assignments are mutually inverse and natural.

**nLab:** [Isbell duality](https://ncatlab.org/nlab/show/Isbell+duality). It says: “The proof is mostly a tautology after the notation is unwound.”

**Sources:**

- [John R. Isbell, Structure of categories, Bulletin of the American Mathematical Society 72 (1966) 619–655](https://doi.org/10.1090/S0002-9904-1966-11541-0)

### Split coequalizers defined by equations are preserved by every functor

**Remember:** Witnessing a coequalizer by pure equational sections forces every functor to preserve it, powering Beck monadicity.

*True by definition.* Rank \#6962. MSC 18A30 (Limits and colimits (products, sums, directed limits, pushouts, fiber products, equalizers, kernels, ends and coends, etc.)). arXiv math.CT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A split coequalizer of f, g: A → B is an arrow e: B → C with ef = eg and two further arrows. These are s: C → B and t: B → A, and they satisfy es = id<sub>C</sub>, ft = id<sub>B</sub> and gt = se.

**Problem.** Every functor sends a split coequalizer to a coequalizer. So split coequalizers are absolute coequalizers.

**How the definition helps.** Every functor preserves these equations, and the equations alone make e a coequalizer. If hf = hg, then h = hft = hgt = hse, so h factors through e as hs. The factor is unique because es = id<sub>C</sub> makes e epic (our own).

**nLab:** [split coequalizer](https://ncatlab.org/nlab/show/split+coequalizer). It says: “In fact, a split coequalizer is not just a coequalizer but an absolute coequalizer: one preserved by all functors.”

**Sources:** none listed.

### Sifted categories are defined so their Set-colimits commute with finite products

**Remember:** Sifted diagrams commute with finite products in Set by definition, matching finality of the diagonal D → D × D.

*True by definition.* Rank \#10704. MSC 18A30 (Limits and colimits (products, sums, directed limits, pushouts, fiber products, equalizers, kernels, ends and coends, etc.)), 18A35. arXiv math.CT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A small category D is sifted if colimits of D-shaped diagrams of sets commute with finite products, including the empty product. A functor is final if restriction along it does not change the colimit of any diagram.

**Problem.** A nonempty small category D is sifted exactly when its diagonal functor D → D × D is final. Every small category with finite coproducts is sifted, as is the shape of a reflexive coequalizer.

**How the definition helps.** Commuting with binary products says that colimits over D × D can be computed along the diagonal, which Gabriel and Ulmer identify with finality of the diagonal (our own reading). Finite coproducts give each pair of objects an initial cospan, which makes the diagonal final (our own). In the reflexive-pair shape, the shared section connects all cospans (our own).

**nLab:** [sifted category](https://ncatlab.org/nlab/show/sifted+category), [filtered category](https://ncatlab.org/nlab/show/filtered+category). It says: “A category D is called sifted if colimits of diagrams of shape D commute with finite products in Set”

**Sources:**

- [Jiří Adámek, Jiří Rosický, On sifted colimits and generalized varieties, Theory and Applications of Categories 8 (2001) 33–53](http://tac.mta.ca/tac/volumes/8/n3/8-03abs.html)
- [Jiří Adámek, Jiří Rosický, Enrico Vitale, What are sifted colimits?, Theory and Applications of Categories 23 (2010) 251–260](http://tac.mta.ca/tac/volumes/23/13/23-13abs.html)

### Graded categories attach degrees by a functor so composition multiplies grades

**Remember:** Grading a category C by a functor F : C → A (or a monoid of shift autoequivalences) forces composition to multiply degrees.

*True by definition.* Rank \#13051. MSC 18A50 (Graded categories (general)), 18D20. arXiv math.CT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a category A, an A-graded category is a category C equipped with a functor F : C → A; when A is a monoid or group viewed as a one-object category, each morphism carries a degree in A that multiplies under composition. Concretely, a G-graded abelian category pairs an abelian category with shift functors S<sub>g</sub> satisfying S<sub>1</sub> = id and S<sub>g</sub> S<sub>h</sub> = S<sub>gh</sub>.

**Problem.** Defining gradings functorially automatically enforces degree additivity/multiplicativity on composites and unifies graded rings, cochain complexes, and shift-graded abelian categories in one framework.

**How the definition helps.** Functoriality of F : C → A states F(g ∘ f) = F(g) ∘ F(f) and F(id) = id, which is literally the rule that composing morphisms multiplies their grades and identities have unit grade (our own). Adding a differential d of degree +1 satisfying d² = 0 upgrades graded categories to differential graded categories (our own).

**Wikipedia:** [Graded category](https://en.wikipedia.org/wiki/Graded_category), [Differential graded category](https://en.wikipedia.org/wiki/Differential_graded_category). It says: “In mathematics, if 𝒜 is a category, then a 𝒜-graded category is a category 𝒞 together with a functor F:𝒞→𝒜. Monoids and groups can be thought of as categories with a single object. A monoid-graded or group-graded category is therefore one in which to each morphism is attached an element of a given monoid (resp. group), its grade. This must be compatible with composition, in the sense that compositions have the product grade.”

**Sources:**

- C. Năstăsescu and F. Van Oystaeyen, Methods of Graded Rings, Lecture Notes in Math. 1836, Springer (2004)

### In univalent categories, equivalent categories are literally equal

**Remember:** Requiring object identity types to match isomorphisms turns equivalence of categories into equality in HoTT.

*Makes the theorem clean to state or prove.* Rank \#8696. MSC 18A05 (Definitions and generalizations in theory of categories), 03B38. arXiv math.CT, math.LO. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A precategory in homotopy type theory is univalent if equality of objects is the same as isomorphism. That is, for all objects a, b, the canonical map from a = b to a ≅ b is an equivalence.

**Problem.** A functor between univalent categories is an equivalence exactly when it is an isomorphism of categories. In a univalent universe, the type of equalities between two small univalent categories is equivalent to the type of equivalences between them.

**How the definition helps.** Univalence converts the component isomorphisms of a quasi-inverse into equalities, making the object map an equivalence of types (our own). Full faithfulness then makes the functor an isomorphism of categories (our own). The structure identity principle in a univalent universe identifies these isomorphisms with equalities of categories (our own).

**nLab:** [univalent category](https://ncatlab.org/nlab/show/univalent+category). It says: “The notion of "category" in which equality and isomorphism coincide in this way is called univalent or saturated.”

**Paper or page:** [HoTT Book: Categories](https://hott.github.io/book/hott-online-78-g0bb33d2.pdf), [HoTT Book: Categories](https://hott.github.io/book/hott-online-78-g0bb33d2.pdf). It says: “For categories A and B, a functor F : A → B is an equivalence of categories if and only if it is an isomorphism of categories.”

**Sources:**

- [The Univalent Foundations Program, Homotopy Type Theory: Univalent Foundations of Mathematics (the HoTT Book), Institute for Advanced Study (2013)](https://hott.github.io/book/hott-online-78-g0bb33d2.pdf)
- [Benedikt Ahrens, Krzysztof Kapulkin, Michael Shulman, Univalent categories and the Rezk completion, Mathematical Structures in Computer Science (2015)](https://doi.org/10.1017/s0960129514000486)

### A subobject classifier lets an elementary topos represent subobjects by truth maps

**Remember:** A subobject classifier Ω pulls back true : 1 ↪︎ Ω uniquely to every subobject, turning subsets into maps X → Ω.

*True by definition.* Rank \#138. MSC 18B25 (Topoi), 03G30. arXiv math.CT, math.LO. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** In a category with finite limits, a subobject classifier is a monomorphism true : 1 ↪︎ Ω such that every monomorphism Y ↪︎ X is the pullback of true along a unique characteristic map χ : X → Ω. An elementary topos is a cartesian closed category with finite limits and a subobject classifier.

**Problem.** In any elementary topos, the subobject functor Sub(−) is naturally represented by Ω, power objects Ω<sup>X</sup> exist, and Ω carries a Heyting algebra structure supporting an internal intuitionistic higher-order logic.

**How the definition helps.** Representing subobjects by maps into Ω turns set-theoretic membership and logical connectives into morphisms on Ω, making pullback along true recover comprehension automatically (our own). Verifying that Grothendieck topoi satisfy these axioms moves the work to classifying sieves in presheaf and sheaf categories (our own).

**Wikipedia:** [Subobject classifier](https://en.wikipedia.org/wiki/Subobject_classifier), [Topos](https://en.wikipedia.org/wiki/Topos). It says: “A subobject classifier in 𝒞 is an object Ω together with a monomorphism true : 1 ↪︎ Ω such that every monomorphism is uniquely a pullback of true. ... Equivalently, a subobject classifier is an object Ω which represents the subobject functor Sub : 𝒞<sup>op</sup> → Set.”

**Sources:**

- F. W. Lawvere, Quantifiers and sheaves, Actes du Congrès International des Mathématiciens (1970) 329–334
- S. Mac Lane and I. Moerdijk, Sheaves in Geometry and Logic, Springer (1992)

### Diaconescu's theorem: categorical choice forces every elementary topos to be Boolean

**Remember:** Stating choice as every epimorphism splitting lets a choice function on a 2-element quotient decide any proposition P ∨ ¬P.

*True by definition.* Rank \#4717. MSC 18B25 (Topoi), 03E25, 03G30. arXiv math.CT, math.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** In an elementary topos, the external (or internal) axiom of choice states that every epimorphism splits (admits a right inverse). A topos is Boolean when its subobject classifier satisfies the law of excluded middle P ∨ ¬P.

**Problem.** Diaconescu's theorem states that in any elementary topos (or constructive set theory with separation), the full axiom of choice implies the law of excluded middle, so every topos satisfying choice is Boolean.

**How the definition helps.** Given any proposition P, define two inhabited subsets U = {x ∈ 2 \| x = 0 ∨ P} and V = {x ∈ 2 \| x = 1 ∨ P}; a choice function f picks elements in {0, 1}, and deciding f(U) = f(V) vs f(U) ≠ f(V) immediately yields P ∨ ¬P (our own). This explains why sheaf topoi over non-discrete spaces cannot satisfy full choice (our own).

**Wikipedia:** [Diaconescu's theorem](https://en.wikipedia.org/wiki/Diaconescu%27s_theorem). It says: “In mathematical logic, Diaconescu's theorem, or the Goodman–Myhill theorem, states that the full axiom of choice is sufficient to derive the law of the excluded middle or restricted forms of it. ... The law of excluded middle is equivalent to choice in all inhabited sets X≤∗2.”

**Sources:**

- R. Diaconescu, Axiom of choice and complementation, Proc. Amer. Math. Soc. 51 (1975) 176–178

### Lawvere's ETCS axiomatizes Set purely via functions without element membership

**Remember:** A well-pointed topos with a natural numbers object and split epis (ETCS) captures bounded ZFC set theory purely via maps.

*Makes the theorem clean to state or prove.* Rank \#7486. MSC 18B05 (Categories of sets, characterizations), 03E70. arXiv math.CT, math.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Lawvere's Elementary Theory of the Category of Sets (ETCS) axiomatizes Set using only sets, functions, and composition: it is a well-pointed elementary topos with a natural numbers object in which every epimorphism splits (axiom of choice).

**Problem.** ETCS captures structural mathematics without a global elementhood relation ∈, and adding an axiom schema of replacement makes ETCS equiconsistent with and equivalent to ZFC.

**How the definition helps.** Replacing membership ∈ by universal properties (products, exponentials, subobject classifier, and split epimorphisms) ensures every construction is automatically invariant under bijection (our own). Recovering full ZFC requires adjoining replacement for transfinite recursion beyond bounded formulas (our own).

**Wikipedia:** [Elementary theory of the category of sets](https://en.wikipedia.org/wiki/Elementary_theory_of_the_category_of_sets). It says: “In mathematics, the elementary theory of the category of sets or ETCS is a set of axioms for set theory proposed by William Lawvere in 1964. ... ETCS is a basic example of structural set theory ... (weak axiom of choice) Every surjection has a right inverse (i.e., a section). ... If the axiom schema of replacement is added as another axiom, the resulting theory is equivalent to ZFC.”

**Sources:**

- F. W. Lawvere, An elementary theory of the category of sets, Proc. Natl. Acad. Sci. USA 52 (1964) 1506–1511

### Automata and transition systems as F-coalgebras unify behavior and bisimulation

**Remember:** Encoding machines as arrows X → F(X) makes coalgebra maps bisimulations and final coalgebras observable behavior.

*Makes the theorem clean to state or prove.* Rank \#7744. MSC 18B20 (Categories of machines, automata), 18C40, 68Q85. arXiv math.CT, cs.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For an endofunctor F : C → C, an F-coalgebra is an object X of states with a transition arrow α : X → F(X), and a coalgebra homomorphism preserves transitions via F(h) ∘ α = β ∘ h. For example, F(X) = P(A × X) gives labelled transition systems and F(X) = 2 × X<sup>A</sup> gives deterministic automata.

**Problem.** Coalgebra homomorphisms coincide with functional bisimulations, and the unique map into a final F-coalgebra assigns every state its canonical observable language or stream behavior.

**How the definition helps.** Packaging the branching type of a machine into the functor F turns diverse state-based systems (automata, streams, transition systems) into one categorical theory where bisimilarity is universal (our own). Constructing final coalgebras requires cardinal bounds or continuity assumptions on F (our own).

**Wikipedia:** [F-coalgebra](https://en.wikipedia.org/wiki/F-coalgebra). It says: “Now fix another set, A. Then coalgebras for the endofunctor P(A×(-)) are in bijective correspondence with labelled transition systems, and homomorphisms between coalgebras correspond to functional bisimulations between labelled transition systems.”

**Sources:**

- J. J. M. M. Rutten, Universal coalgebra: a theory of systems, Theoret. Comput. Sci. 249 (2000) 3–80

### Spans composed by pullback generalize relations to any finitely complete category

**Remember:** Dropping monicity from relations gives spans A ← S → B composing by pullback into a bicategory whenever pullbacks exist.

*Makes the theorem clean to state or prove.* Rank \#10944. MSC 18B10 (Categories of spans/cospans, relations, or partial maps), 18A30. arXiv math.CT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A span (or roof) from A to B in a category C is an object S with a pair of morphisms A ← S → B. When C has pullbacks, spans A ← S → B and B ← T → C compose via the pullback S ×<sub>B</sub> T.

**Problem.** In any category with pullbacks, spans form a bicategory unifying partial maps, binary relations, and roofs in categories of fractions.

**How the definition helps.** Pullback pasting makes span composition associative up to canonical isomorphism without needing images or subobject factorizations (our own). Turning spans into a 1-category requires quotienting spans up to isomorphism or taking jointly monic relations (our own).

**Wikipedia:** [Span (category theory)](https://en.wikipedia.org/wiki/Span_%28category_theory%29). It says: “In category theory, a span, roof or correspondence is a generalization of the notion of relation between two objects of a category. When the category has all pullbacks (and satisfies a small number of other conditions), spans can be considered as morphisms in a category of fractions.”

**Sources:**

- J. Bénabou, Introduction to bicategories, Lecture Notes in Math. 47, Springer (1967) 1–77

### Subtopoi as left exact reflective subcategories are localizations by definition

**Remember:** A full reflective subcategory with left-exact reflector is automatically the localization inverting its reflected maps.

*True by definition.* Rank \#10052. MSC 18B25 (Topoi), 18E35, 18A40. arXiv math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A subtopos of E is a full reflective subcategory whose reflector L preserves finite limits.

**Problem.** A subtopos is the localization of E at the maps that L turns into isomorphisms. Localization means the universal functor that makes those maps invertible.

**How the definition helps.** Any functor G inverting the maps inverted by L also inverts each unit X → LX (our own). The units identify G naturally with its restriction to the subtopos composed with L. Since L restricts to the identity up to natural isomorphism, this factorization has the localization universal property.

**nLab:** [geometric embedding](https://ncatlab.org/nlab/show/geometric+embedding). It says: “Another perspective is that a geometric embedding F ↪︎ E is the localization of E at the class W of morphisms that the left adjoint E → F sends to isomorphisms in F.”

**Sources:** none listed.

### Extensive categories force coproducts to be disjoint and pullback-stable

**Remember:** Demanding C/X × C/Y ≃ C/(X + Y) automatically makes finite coproducts disjoint, universal, and well-behaved under pullback.

*True by definition.* Rank \#12606. MSC 18B50 (Extensive, distributive, and adhesive categories), 18A30. arXiv math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A category C with finite coproducts is extensive if it has pullbacks along coproduct injections and for all objects X, Y the coproduct functor + : C/X × C/Y → C/(X + Y) is an equivalence of categories.

**Problem.** In any extensive category (including Set, Top, schemes, and every elementary topos), finite coproducts are disjoint (X ×<sub>X+Y</sub> Y ≅ 0) and preserved by all pullbacks.

**How the definition helps.** The inverse to C/X × C/Y → C/(X + Y) is given by pulling back along the injections X → X + Y and Y → X + Y, so equivalence directly encodes both disjointness and pullback stability of sums (our own). Checking extensivity in geometric categories like affine schemes translates to idempotent splittings of rings (our own).

**Wikipedia:** [Extensive category](https://en.wikipedia.org/wiki/Extensive_category). It says: “In mathematics, an extensive category is a category C with finite coproducts that are disjoint and well-behaved with respect to pullbacks. Equivalently, C is extensive if, for all objects X and Y of C, the coproduct functor from the product of the slice categories C/X × C/Y to the slice category C/(X + Y) is an equivalence of categories.”

**Sources:**

- A. Carboni, S. Lack, and R. F. C. Walters, Introduction to extensive and distributive categories, J. Pure Appl. Algebra 84 (1993) 145–158

### Atomic topoi defined as sums of atoms make every subobject complemented

**Remember:** Decomposing every object into minimal nonzero atoms forces every subobject to be a summand, so the topos is Boolean.

*True by definition.* Rank \#11175. MSC 18B25 (Topoi), 18F10. arXiv math.CT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An atom is a noninitial object whose only subobjects are zero and the whole object. A Grothendieck topos is atomic if every object is a coproduct of atoms.

**Problem.** In an atomic Grothendieck topos, every subobject has a complement, so the topos is Boolean.

**How the definition helps.** Pulling a subobject back to each summand gives either zero or the whole atom (our own). Coproducts in a topos are disjoint and stable under pullback. Thus the subobject consists of its whole summands, and the remaining summands give its complement.

**nLab:** [atomic topos](https://ncatlab.org/nlab/show/atomic+topos). It says: “Every object of E can be written as a disjoint union of atoms.”

**Sources:** none listed.

### Lawvere–Tierney topologies define sheaves inside any elementary topos

**Remember:** Encoding coverings as one idempotent map j : Ω → Ω lets any elementary topos form its own sheaf subtopos.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11144. MSC 18B25 (Topoi), 18F10. arXiv math.CT, math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Lawvere–Tierney topology on a topos E is an operator j: Ω → Ω on the object of truth values, read as ‘it is locally the case that’. It keeps truth, is idempotent and commutes with ‘and’: j ∘ true = true, j ∘ j = j and j ∘ ∧ = ∧ ∘ (j × j).

**Problem.** In every elementary topos, a Lawvere–Tierney topology j defines j-sheaves and a sheafification functor, and the j-sheaves form a subtopos. For presheaves on a small category C, these topologies correspond exactly to the Grothendieck topologies on C.

**How the definition helps.** The definition uses only the object of truth values, so the statement makes sense in every elementary topos. For presheaves on C, the correspondence with Grothendieck topologies shows that nothing is lost. The existence of sheafification still needs its own proof.

**nLab:** [Lawvere-Tierney topology](https://ncatlab.org/nlab/show/Lawvere-Tierney+topology). It says: “is equivalent to choosing a Lawvere--Tierney topology in the presheaf topos”

**Sources:**

- [F. William Lawvere, Quantifiers and sheaves, Actes du Congrès International des Mathématiciens (Nice 1970), Tome 1, 329–334](https://www.mathunion.org/fileadmin/ICM/Proceedings/ICM1970.1/ICM1970.1.ocr.pdf)

### Classifying topoi turn classical proofs of geometric statements constructive

**Remember:** Representing models of a geometric theory by one topos lets Barr's theorem lift classical proofs constructively.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10492. MSC 18B25 (Topoi), 18F10, 03F65. arXiv math.LO, math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A classifying topos for a geometric theory T carries a model U. Pullback of U gives an equivalence between geometric morphisms into this topos and T-models in each Grothendieck topos, naturally in that topos.

**Problem.** A geometric sequent is an implication between formulas built from equations with finite ∧, arbitrary ∨ and ∃. If classical logic with choice derives a geometric sequent from a geometric theory, then geometric logic alone derives that sequent from the theory.

**How the definition helps.** The universal model U satisfies exactly the geometric sequents that the theory proves, so it is enough to show the sequent in U (our own). Barr’s Boolean localization theorem supplies a surjective geometric morphism from a topos satisfying choice onto the classifying topos. The classical deduction holds in the pulled-back model, and surjectivity reflects the geometric sequent back to U.

**nLab:** [Barr's theorem](https://ncatlab.org/nlab/show/Barr%27s+theorem). It says: “In other words, if a statement in geometric logic is deducible from a geometric theory using classical logic and the axiom of choice, then it is also deducible from it in constructive mathematics.”

**Sources:**

- [Michael Barr, Toposes without points, Journal of Pure and Applied Algebra 5 (1974) 265–280](https://doi.org/10.1016/0022-4049(74)90037-1)

### Allegories abstract relations so functions are precisely the maps with right adjoints

**Remember:** An allegory adds meet and converse to a category, turning total single-valued relations into adjoints.

*Makes the theorem clean to state or prove.* Rank \#12409. MSC 18B10 (Categories of spans/cospans, relations, or partial maps). arXiv math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An allegory is a category whose Hom-sets are meet-semilattices equipped with an order-preserving involution (converse) R ↦ R° satisfying the modular law (R ∘ S) ∩ T ≤ (R ∩ (T ∘ S°)) ∘ S. It abstracts the category Rel of sets and binary relations.

**Problem.** In any allegory, a morphism f is a map (generalizing a function among relations) if and only if f has a right adjoint given by its converse f°: id ≤ f° ∘ f and f ∘ f° ≤ id. Moreover, tabular allegories correspond bijectively to regular categories.

**How the definition helps.** Encoding totality (id ≤ f° ∘ f) and single-valuedness (f ∘ f° ≤ id) as adjunction inequalities reduces relational calculus to two-line order arguments without elements (our own). The work shifts to verifying tabulations (spans representing relations) when passing back to regular categories (our own).

**Wikipedia:** [Allegory (mathematics)](https://en.wikipedia.org/wiki/Allegory_%28mathematics%29). It says: “In category theory, an allegory is a category that has some of the structure of the category Rel of sets and binary relations between them. Allegories can be used as an abstraction of categories of relations”

**Sources:**

- P. J. Freyd and A. Scedrov, Categories, Allegories, North-Holland (1990)

### Monads package algebraic theories so Beck's theorem recognizes categories of algebras

**Remember:** A monad is a monoid in endofunctors whose Eilenberg–Moore algebras are recognized by Beck's split-coequalizer test.

*Makes the theorem clean to state or prove.* Rank \#2409. MSC 18C15 (Monads (= standard construction, triple or triad), algebras for monads, homology and derived functors for monads), 18C20. arXiv math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A monad (T, η, μ) on a category D is an endofunctor T : D → D with natural unit η : id → T and associative multiplication μ : T² → T. An Eilenberg–Moore algebra is an object X with a structure map TX → X compatible with η and μ.

**Problem.** Beck's monadicity theorem: a functor U : C → D with a left adjoint is equivalent to the forgetful functor from Eilenberg–Moore algebras of its monad if and only if U reflects isomorphisms and C has and U preserves coequalizers of U-split parallel pairs.

**How the definition helps.** Every algebra X is canonically the U-split coequalizer of its free presentation T²X ⇉ TX, so preserving those coequalizers forces the comparison functor from C to T-algebras to be an equivalence (our own). This proves compact Hausdorff spaces are algebras over Set (for the ultrafilter monad) and frames descent theory as comonadicity (our own).

**Wikipedia:** [Monad (category theory)](https://en.wikipedia.org/wiki/Monad_%28category_theory%29), [Beck's monadicity theorem](https://en.wikipedia.org/wiki/Beck%27s_monadicity_theorem). It says: “Equivalently, a monad is a monoid in the category of endofunctors of some fixed category. ... Beck's monadicity theorem asserts that a functor U:C→D is monadic if and only if U has a left adjoint; U reflects isomorphisms ... and C has coequalizers of U-split parallel pairs ... and U preserves those coequalizers.”

**Sources:**

- S. Eilenberg and J. C. Moore, Adjoint functors and triples, Illinois J. Math. 9 (1965) 381–398
- S. Mac Lane, Categories for the Working Mathematician, 2nd ed., Springer (1998)

### The Eilenberg–Moore category is the terminal adjunction realizing any monad

**Remember:** Collecting all T-algebras makes C<sup>T</sup> the terminal adjunction for T, factoring every realization via a comparison functor.

*True by definition.* Rank \#7483. MSC 18C20 (Eilenberg-Moore and Kleisli constructions for monads), 18C15. arXiv math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a monad (T, η, μ) on C, the Eilenberg–Moore category C<sup>T</sup> has T-algebras (x, h : Tx → x) satisfying h ∘ η<sub>x</sub> = id and h ∘ Th = h ∘ μ<sub>x</sub> as objects, and algebra-preserving arrows as morphisms. Free algebras (TX, μ<sub>X</sub>) form the left adjoint to the forgetful functor U<sup>T</sup> : C<sup>T</sup> → C.

**Problem.** Every adjunction F ⊣ G with GF = T factors uniquely through a comparison functor G̃ : D → C<sup>T</sup> over C, making C<sup>T</sup> the terminal realization of T (dual to the initial Kleisli category).

**How the definition helps.** For any object Y in D, the adjunction counit directly equips G(Y) with the canonical T-algebra structure G(ε<sub>Y</sub>) : GFG(Y) → G(Y), yielding the unique comparison functor G̃(Y) = (G(Y), G(ε<sub>Y</sub>)) by unwinding triangle identities (our own). Recognizing when G̃ is an equivalence is Beck's monadicity theorem (our own).

**Wikipedia:** [Monad (category theory)](https://en.wikipedia.org/wiki/Monad_%28category_theory%29). It says: “T-algebras form a category called the Eilenberg–Moore category and denoted by CT. ... Given any adjunction (F:C→D,G:D→C,η,ε) with associated monad T, the functor G can be factored as ... i.e., G(Y) can be naturally endowed with a T-algebra structure for any Y in D.”

**Sources:**

- S. Eilenberg and J. C. Moore, Adjoint functors and triples, Illinois J. Math. 9 (1965) 381–398

### Comonads turn faithfully flat descent data into coalgebras for dual Beck monadicity

**Remember:** A comonad is a monad in C<sup>op</sup>; dual Beck monadicity makes faithfully flat ring maps comonadic, proving module descent.

*Makes the theorem clean to state or prove.* Rank \#5484. MSC 18C15 (Monads (= standard construction, triple or triad), algebras for monads, homology and derived functors for monads), 18C20, 14A20. arXiv math.CT, math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A comonad on a category C is a monad on C<sup>op</sup>: an endofunctor U : C → C with natural counit ε : U ⇒ id and comultiplication δ : U ⇒ U² satisfying coassociativity and counit laws. A coalgebra is an object X with a coaction X → U(X).

**Problem.** For a ring homomorphism A → B, extension of scalars B ⊗<sub>A</sub> − is comonadic if and only if B is faithfully flat over A, identifying A-modules with B-modules equipped with a descent datum.

**How the definition helps.** Dualizing Beck's monadicity theorem reduces Grothendieck's faithfully flat descent to checking that B ⊗<sub>A</sub> − reflects isomorphisms and preserves equalizers—both immediate from faithful flatness (our own). Extending descent to non-affine schemes moves from comonads to fibered categories and stacks (our own).

**Wikipedia:** [Monad (category theory)](https://en.wikipedia.org/wiki/Monad_%28category_theory%29). It says: “a comonad for a category C is a monad for the opposite category Cop. ... The dual version of Beck's theorem, characterizing comonadic adjunctions, is relevant in different fields such as topos theory and topics in algebraic geometry related to descent. ... This adjunction is comonadic, by Beck's theorem, if and only if B is faithfully flat as an A-module.”

**Sources:**

- M. Barr and C. Wells, Toposes, Triples and Theories, Springer (1985)

### Kleisli arrows X → TY make composition associative and give the initial adjunction

**Remember:** Taking maps X → TY with Kleisli extension gives associative composition and the initial monad adjunction.

*True by definition.* Rank \#7510. MSC 18C20 (Eilenberg-Moore and Kleisli constructions for monads), 18C15. arXiv math.CT, cs.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Kleisli triple gives an object TX for each X, a unit η<sub>X</sub>: X → TX, and an extension f♯: TX → TY of each f: X → TY. The laws are η<sub>X</sub>♯ = id, f♯∘η<sub>X</sub> = f and (g♯∘f)♯ = g♯∘f♯.

**Problem.** Kleisli composition, which puts f : X → TY and g : Y → TZ together as g♯ ∘ f, is associative. Kleisli arrows model computations with side effects in programs.

**How the definition helps.** The third law says that extending a Kleisli composite equals composing the extensions. So (h♯∘g)♯∘f = h♯∘(g♯∘f), which is associativity (our own).

**Wikipedia:** [Kleisli category](https://en.wikipedia.org/wiki/Kleisli_category). It says: “It follows trivially from these properties that Kleisli composition is associative”

**Sources:**

- [Heinrich Kleisli, Every standard construction is induced by a pair of adjoint functors, Proceedings of the American Mathematical Society 16 (1965), 544–546](https://doi.org/10.1090/S0002-9939-1965-0177024-4)

### Locally presentable categories make the adjoint functor theorem clean

**Remember:** Cocompleteness plus a set of compact generators makes every colimit-preserving functor a left adjoint.

*Makes the theorem clean to state or prove.* Rank \#2179. MSC 18C35 (Accessible and locally presentable categories), 18A40. arXiv math.CT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A locally presentable category is a locally small, cocomplete category generated by a small set of small objects. Precisely, for some regular cardinal λ, every object is a λ-filtered colimit of objects from a small set of λ-presentable objects. An object A is λ-presentable if Hom(A,−) preserves λ-filtered colimits.

**Problem.** A functor between locally presentable categories has a right adjoint if and only if it preserves small colimits. It has a left adjoint if and only if it preserves small limits and is accessible, meaning that it preserves λ-filtered colimits for some λ.

**How the definition helps.** The adjoint functor theorems for locally presentable categories use the small generating set to meet their size conditions (our own). For a left adjoint, accessibility gives the solution set.

**nLab:** [adjoint functor theorem](https://ncatlab.org/nlab/show/adjoint+functor+theorem), [locally presentable category](https://ncatlab.org/nlab/show/locally+presentable+category). It says: “indicating the need for something more than just continuity to force a functor between locally presentable categories to be a right adjoint”

**Sources:**

- [Jiří Adámek, Jiří Rosický, Locally presentable and accessible categories, London Mathematical Society Lecture Note Series 189, Cambridge University Press (1994)](https://doi.org/10.1017/CBO9780511600579)

### Accessible categories classify model categories by κ-presentable generators

**Remember:** Defining κ-presentability by Hom(X, −) keeping κ-directed colimits lets a small set of generators control all objects.

*Makes the theorem clean to state or prove.* Rank \#8056. MSC 18C35 (Accessible and locally presentable categories), 18A30, 03C52. arXiv math.CT, math.LO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a regular cardinal κ, an object X is κ-presentable if Hom(X, −) preserves κ-directed colimits. A category is κ-accessible if it has κ-directed colimits and a small set of κ-presentable objects whose κ-directed colimits generate every object.

**Problem.** Categories of models of any first-order theory (or any sketch) are accessible, and between locally presentable categories a functor is a right adjoint if and only if it preserves small limits and is accessible.

**How the definition helps.** Isolating a small generating set of κ-presentable building blocks automatically supplies the solution-set control needed for adjoint functor theorems without requiring all colimits (our own). Showing accessibility is closed under pseudo-pullbacks and equifiers requires Makkai–Paré cardinal raising (our own).

**Wikipedia:** [Accessible category](https://en.wikipedia.org/wiki/Accessible_category). It says: “An object X of C is called κ-presentable if the Hom functor Hom(X,−) preserves all κ-directed colimits in C. ... The category C is called κ-accessible provided that: C has all κ-directed colimits \[and\] C contains a set P of κ-presentable objects such that every object of C is a κ-directed colimit of objects of P.”

**Sources:**

- M. Makkai and R. Paré, Accessible Categories: The Foundations of Categorical Model Theory, AMS (1989)

### Final F-coalgebras make corecursive definitions unique and coinduction sound

**Remember:** A final F-coalgebra receives a unique arrow from every coalgebra, giving streams by corecursion and equality by bisimulation.

*True by definition.* Rank \#7457. MSC 18C40 (Structured objects in a category (group objects, etc.)), 68Q55. arXiv math.CT, cs.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A final F-coalgebra is a terminal object in the category of F-coalgebras: an object νF with destructor νF → F(νF) receiving a unique coalgebra homomorphism from every F-coalgebra X → F(X). Dual to structural induction on initial algebras, coinduction defines and equates infinite codata via their destructors.

**Problem.** In a final F-coalgebra (such as streams for F(X) = A × X), corecursive equations have unique solutions, and any two elements related by a bisimulation are literally equal.

**How the definition helps.** Uniqueness of the arrow into the terminal coalgebra forces the two projections from a bisimulation relation to compose to the same map into νF, turning bisimilarity into equality immediately (our own). Computing νF explicitly uses Lambek's lemma and terminal-sequence limits (our own).

**Wikipedia:** [Coinduction](https://en.wikipedia.org/wiki/Coinduction), [F-coalgebra](https://en.wikipedia.org/wiki/F-coalgebra). It says: “Coinduction is the mathematical dual to structural induction. Coinductively defined data types are known as codata and are typically infinite data structures, such as streams. ... Informally, rather than defining a function by pattern-matching on each of the inductive constructors, one defines each of the "destructors" or "observers" over the function result.”

**Sources:**

- B. Jacobs, Introduction to Coalgebra: Towards Mathematics of States and Observation, Cambridge Univ. Press (2016)

### Lawvere theories define algebraic models uniformly in every category at once

**Remember:** Encoding an algebraic theory as a finite-product category makes models simply product-preserving functors.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9754. MSC 18C10 (Theories (e.g., algebraic theories), structure, and semantics), 18C40. arXiv math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Lawvere theory is a category T with finite products whose objects are the finite powers xⁿ of one object x. Its maps xⁿ → x are the n-ary operations, and its equalities of maps are the equations. A model of T in a category C with finite products is a product-preserving functor T → C.

**Problem.** The models of the Lawvere theory of groups in a category C with finite products are the group objects of C. In Set, Top and smooth manifolds these are groups, topological groups and Lie groups.

**How the definition helps.** A product-preserving functor sends each operation to an arrow of C and each equation to an equation in C (our own). Different presentations of groups give the same theory, so they give the same models.

**nLab:** [Lawvere theory](https://ncatlab.org/nlab/show/Lawvere+theory). It says: “For example, a topological group may be identified with a functor”

**Sources:**

- [F. William Lawvere, Functorial semantics of algebraic theories, PhD thesis, Columbia University (1963); Reprints in Theory and Applications of Categories 5 (2004) 1–121](http://tac.mta.ca/tac/reprints/articles/5/tr5abs.html)

### Ind-completion freely adds filtered colimits, presenting rings from finite ones

**Remember:** Ind(C) formally adjoins filtered colimits of compact objects, recovering all commutative rings from finitely presented ones.

*True by definition. Confidence: medium.* Rank \#10355. MSC 18C35 (Accessible and locally presentable categories), 18A30, 13E15. arXiv math.CT, math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a small ∞-category C, Ind(C) is the free completion of C under filtered colimits: its objects are formal filtered colimits of objects of C, and each object of C is compact in Ind(C). Pro-objects are the dual notion, formal cofiltered limits, with Pro(C) = Ind(Cᵒᵖ)ᵒᵖ. If G is a small ∞-category with finite limits, then Ind(Gᵒᵖ) is the ∞-category of functors from G to spaces that preserve finite limits (Lurie, Higher Topos Theory, Section 5.3).

**Problem.** Every commutative ring is a filtered colimit of finitely presented rings, and the category of commutative rings is Ind of its full subcategory of finitely presented rings. In the second form, a ring R is the functor that sends ℤ\[x₁, …, xₙ\]/(p₁, …, pₘ) to the set of solutions in Rⁿ of p₁ = … = pₘ = 0. So affine schemes are exactly the pro-objects of affine schemes of finite presentation.

**How the definition helps.** By the rule for Ind-completions, the functor from Ind(finitely presented rings) to rings is fully faithful because finitely presented rings are compact among rings. It is essentially surjective because the finitely presented rings over R form a filtered category whose colimit is R (our own). A map from ℤ\[x₁, …, xₙ\]/(p₁, …, pₘ) to R is a solution of the equations, so R becomes a functor on finitely presented rings (our own). This functor sends ℤ to one point and a tensor product A ⊗ B over C to the fibre product of the solution sets. These are the finite limits of the opposite category, so the functor preserves finite limits (our own). The work is the converse: every functor that preserves finite limits is a filtered colimit of representable functors (our own).

**Wikipedia:** [Ind-completion](https://en.wikipedia.org/wiki/Ind-completion). It says: “Second, F̃ is fully faithful if and only if the original functor F is fully faithful and if F sends arbitrary objects in C to compact objects in D.”

**Sources:**

- [J. Lurie, Higher Topos Theory, Annals of Mathematics Studies 170, Princeton University Press, 2009](https://doi.org/10.1515/9781400830558)

### Strong monads interpret effectful sequencing inside a context

**Remember:** A tensorial strength X ⊗ TY → T(X ⊗ Y) carries contexts inside a monad, matching contextual bind in effect semantics.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9730. MSC 18C15 (Monads (= standard construction, triple or triad), algebras for monads, homology and derived functors for monads), 18D25, 18C50. arXiv cs.LO, math.CT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A strong monad on a category with a tensor product ⊗ is a monad T with natural maps s: X ⊗ TY → T(X ⊗ Y). These maps carry a context X into a computation. They satisfy the unit and associativity laws of a tensorial strength, and they are compatible with η and μ.

**Problem.** On a category with finite products, a strong monad is the same structure as a monad with a binding operation that works in a context. Such an operation turns a map X × Y → TZ into a map X × TY → TZ, and it satisfies the strong Kleisli triple laws (Moggi).

**How the definition helps.** Strength pairs the context with a computed value, so the continuation can use both. Conversely, binding with a continuation that returns the pair recovers the strength (our own). The contextual binding laws give precisely the coherence laws for this construction.

**nLab:** [strong monad](https://ncatlab.org/nlab/show/strong+monad). It says: “Such a structure is the same thing as a strong monad.”

**Sources:**

- [Eugenio Moggi, Notions of computation and monads, Information and Computation 93 (1991) 55–92](https://doi.org/10.1016/0890-5401(91)90052-4)
- [Anders Kock, Strong functors and monoidal monads, Archiv der Mathematik 23 (1972) 113–120](https://doi.org/10.1007/BF01304852)

### Commutative algebraic theories make Hom-sets into algebras and give tensor products

**Remember:** When all operations commute with one another, pointwise algebra maps form an algebra, making models monoidal closed.

*Makes the theorem clean to state or prove.* Rank \#9403. MSC 18C10 (Theories (e.g., algebraic theories), structure, and semantics), 18D15, 08A99. arXiv math.CT, math.RA. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** An algebraic theory is commutative if any two of its operations commute with each other. Equivalently, in every algebra A, each n-ary operation Aⁿ → A is a homomorphism.

**Problem.** For a commutative algebraic theory, the homomorphisms Hom(A, B) between two algebras form an algebra under pointwise operations. The category of algebras is closed symmetric monoidal, with Hom(A ⊗ B, C) ≅ Hom(A, Hom(B, C)), as for abelian groups.

**How the definition helps.** Pointwise operations on homomorphisms are again homomorphisms because each operation is itself a homomorphism, so Hom(A,B) is an algebra (our own). The tensor product represents maps that are homomorphisms in each variable separately (our own). Keigher and Seal prove the closed symmetric monoidal structure.

**nLab:** [commutative algebraic theory](https://ncatlab.org/nlab/show/commutative+algebraic+theory). It says: “We discuss that the category of algebras for an algebraic theory over a commutative algebraic theory is canonically a closed symmetric monoidal category (Keigher 78, Seal 12).”

**Sources:**

- [Anders Kock, Monads on symmetric monoidal closed categories, Archiv der Mathematik 21 (1970) 1–10](https://doi.org/10.1007/BF01220868)
- [William Keigher, Symmetric monoidal closed categories generated by commutative adjoint monads, Cahiers de Topologie et Géométrie Différentielle Catégoriques 19 (1978) 269–293](http://www.numdam.org/item/?id=CTGDC_1978__19_3_269_0)

### Defining idempotent monads by invertible multiplication makes algebras fixed points

**Remember:** When μ : T² → T is invertible, T-algebra structure reduces to a property: η<sub>X</sub> : X → TX being an isomorphism.

*True by definition. Confidence: medium.* Rank \#10449. MSC 18C15 (Monads (= standard construction, triple or triad), algebras for monads, homology and derived functors for monads), 18A40. arXiv math.CT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A monad (T,η,μ) is idempotent if applying T twice gives nothing new: μ is invertible, equivalently Tη = ηT. An algebra action on X is a map a: TX → X with aη<sub>X</sub> = id<sub>X</sub> and aμ<sub>X</sub> = aT(a).

**Problem.** For an idempotent monad, an object X has an algebra structure exactly when its unit η : X → T X is invertible. Then the only action is the inverse of η.

**How the definition helps.** For an action a, naturality and Tη = ηT give η<sub>X</sub> a = T(a)η<sub>TX</sub> = T(aη<sub>X</sub>) = id, so a is the inverse of η<sub>X</sub> (our own). Conversely, if η<sub>X</sub> is invertible, then μ<sub>X</sub> = T(η<sub>X</sub>⁻¹) by the unit law, and η<sub>X</sub>⁻¹ satisfies both action laws (our own).

**nLab:** [idempotent monad](https://ncatlab.org/nlab/show/idempotent+monad). It says: “every algebra is a fixed point”

**Sources:** none listed.

### Defining inductive types as initial F-algebras gives fold fusion for free

**Remember:** Initiality of an F-algebra yields structural recursion (folds) and makes fold fusion a one-line check.

*True by definition. Confidence: medium.* Rank \#9552. MSC 18C40 (Structured objects in a category (group objects, etc.)), 18A40, 68N18. arXiv cs.PL, math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The fold cata φ of an F-algebra φ: FA → A is the unique algebra map from the initial F-algebra to φ. An algebra map h from φ to ψ is an arrow with h∘φ = ψ∘Fh.

**Problem.** Fusion law: if h : A → B is an algebra map from φ to ψ, then h ∘ cata φ = cata ψ.

**How the definition helps.** The composite h∘cata φ is an algebra map to ψ (our own). Initiality gives exactly one such map, namely cata ψ.

**nLab:** [catamorphism](https://ncatlab.org/nlab/show/catamorphism), [recursion scheme](https://ncatlab.org/nlab/show/recursion+scheme). It says: “In category theoretic terms, this is simply the unique homomorphism out of an initial algebra.”

**Sources:**

- [Erik Meijer, Maarten Fokkinga, Ross Paterson, Functional programming with bananas, lenses, envelopes and barbed wire, FPCA 1991, LNCS 523](https://doi.org/10.1007/3540543961_7)

### Parametrized natural numbers objects give primitive recursion without exponentials

**Remember:** Allowing an extra parameter A in the universal recursion arrow A × N → X yields primitive recursion in any product category.

*Makes the theorem clean to state or prove.* Rank \#6188. MSC 18C40 (Structured objects in a category (group objects, etc.)), 03G30. arXiv math.CT, math.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A parametrized natural numbers object is an object N with a zero z: 1 → N and a successor s: N → N. For each f: A → X and g: X → X, exactly one map φ: A × N → X solves the recursion equations. The equations are φ(a, 0) = f(a) and φ(a, s(n)) = g(φ(a, n)).

**Problem.** A parametrized natural numbers object defines addition and multiplication by recursion. In the free category with finite products and such an object, the maps Nᵐ→N give exactly the m-argument primitive recursive functions (Román 1989).

**How the definition helps.** The parameter A carries the extra arguments through recursion without exponentials. Iterating successor gives addition, and iterating addition while retaining a parameter gives multiplication (our own). Román’s characterization identifies the numerical maps in the free category with the primitive recursive functions.

**nLab:** [natural numbers object](https://ncatlab.org/nlab/show/natural+numbers+object). It says: “if E is not cartesian closed, then it is better to explicitly assume a stronger version of this definition "with parameters" (which follows automatically when E is cartesian closed, such as when E is a topos).”

**Sources:**

- [Leopoldo Román, Cartesian categories with natural numbers object, Journal of Pure and Applied Algebra 58 (1989) 267–278](https://doi.org/10.1016/0022-4049(89)90042-X)

### Hyperdoctrines define logical quantifiers as adjoints to substitution

**Remember:** Defining ∃ and ∀ as left and right adjoints to pullback along projections turns first-order logic into adjunctions.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#7676. MSC 18C50 (Categorical semantics of formal languages), 18D30. arXiv math.LO, math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A hyperdoctrine gives each object A a category P(A) of predicates, and each map f: A → B a reindexing functor P(f) from P(B) to P(A). Each P(f) has a left adjoint ∃<sub>f</sub> and a right adjoint ∀<sub>f</sub>, the quantifiers. The Beck–Chevalley condition says that quantifying commutes with reindexing around each pullback square.

**Problem.** In a hyperdoctrine, the inference rules for ∃ and ∀ are sound. Quantification also commutes with substitution of variables.

**How the definition helps.** The adjunctions ∃<sub>f</sub> ⊣ P(f) ⊣ ∀<sub>f</sub> express exactly the inference rules relating a quantified predicate to one in the extended context (our own). Beck–Chevalley gives the substitution rule by identifying the two routes around a pullback.

**nLab:** [hyperdoctrine](https://ncatlab.org/nlab/show/hyperdoctrine), [Beck-Chevalley condition](https://ncatlab.org/nlab/show/Beck-Chevalley+condition). It says: “The Beck-Chevalley condition ensures that quantification interacts with substitution of variables as expected”

**Sources:**

- [F. William Lawvere, Adjointness in Foundations, Dialectica 23 (1969); Reprints in Theory and Applications of Categories 16 (2006) 1–16](http://tac.mta.ca/tac/reprints/articles/16/tr16abs.html)
- [Robert A. G. Seely, Hyperdoctrines, Natural Deduction and the Beck Condition, Zeitschrift für mathematische Logik und Grundlagen der Mathematik 29 (1983) 505–542](https://www.math.mcgill.ca/seely/ZML/ZML.PDF)

### A comonad's simplicial bar resolution is contractible after forgetting structure

**Remember:** Iterating a comonad builds a simplicial resolution that contracts via an extra degeneracy after forgetting.

*True by definition.* Rank \#6412. MSC 18C15 (Monads (= standard construction, triple or triad), algebras for monads, homology and derived functors for monads), 18G31. arXiv math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For an adjunction F ⊣ U, the standard resolution of an object G has (FU)ⁿ⁺¹G in degree n, augmented to G by the counit ε. Its faces apply ε at each of the n+1 positions, and its degeneracies insert the unit η between an F and a U.

**Problem.** For every group G, the standard simplicial resolution is free in every degree, has π₀ = G, and has all higher homotopy groups zero. For any adjoint pair, the resolution becomes homotopy equivalent to its augmentation after applying the right adjoint.

**How the definition helps.** After applying U, the unit η at U(FU)ⁿG gives an extra degeneracy. An augmented simplicial object with an extra degeneracy is homotopy equivalent to its augmentation. For groups, each (FU)ⁿ⁺¹G is a free group, and the contraction gives π₀ = G and zero higher homotopy groups (our own).

**nLab:** [simplicial resolution](https://ncatlab.org/nlab/show/simplicial+resolution). It says: “The resulting object is an augmented simplicial group that is free in all non-negative dimensions and is acyclic. It has zeroth homotopy equal to G and all homotopy groups are trivial.”

**Paper or page:** [Simplicial, tag 08ND](https://stacks.math.columbia.edu/tag/08ND). It says: “the maps 1<sub>V</sub> ⋆ ε : V ∘ X → V, and ε ⋆ 1<sub>U</sub> : X ∘ U → U are homotopy equivalences.”

**Sources:** none listed.

### Distributive laws TS → ST give the exact data needed to compose two monads

**Remember:** A coherent swap law λ : TS → ST is precisely the data needed to make ST a monad and lift T to S-algebras.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#4078. MSC 18C15 (Monads (= standard construction, triple or triad), algebras for monads, homology and derived functors for monads), 18C20. arXiv math.CT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A distributive law between monads S and T on one category is a natural transformation λ: ST → TS. It commutes with both units and both multiplications. Explicitly, λ∘ηˢT = Tηˢ, λ∘Sηᵀ = ηᵀS, λ∘μˢT = Tμˢ∘λS∘Sλ and λ∘Sμᵀ = μᵀS∘Tλ∘λT.

**Problem.** Beck's theorem: distributive laws ST → TS correspond to liftings of T to a monad on S-algebras that becomes T after forgetting the S-action. For example, the abelian group monad lifts to monoids, and the algebras of the lifted monad are rings.

**How the definition helps.** Given an S-algebra a: SX → X, the map T(a)∘λ<sub>X</sub> makes TX an S-algebra (our own). The four equations make this an action and make the unit and multiplication of T into S-algebra maps. Conversely, the lifting on free S-algebras gives back λ.

**nLab:** [distributive law](https://ncatlab.org/nlab/show/distributive+law). It says: “Such a transformation λ: S T → T S, satisfying suitable axioms to make T S into a monad, is called a distributive law, because of the motivating example relating addition to multiplication in a ring.”

**Sources:**

- [Jon Beck, Distributive laws, in: Seminar on Triples and Categorical Homology Theory, Lecture Notes in Mathematics 80, Springer (1969); reprinted in Reprints in Theory and Applications of Categories 18 (2008)](https://doi.org/10.1007/BFb0083084)

### Enriched categories replace Hom-sets with monoidal objects to unify hom-structures

**Remember:** Replacing Hom-sets with objects in a monoidal category V unifies additive, dg, topological, and metric categories.

*Makes the theorem clean to state or prove.* Rank \#3299. MSC 18D20 (Enriched categories (over closed or monoidal categories)). arXiv math.CT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Given a monoidal category (V, ⊗, I), a V-enriched category C assigns a hom-object C(x, y) in V to every pair of objects, with composition arrows C(y, z) ⊗ C(x, y) → C(x, z) and unit arrows I → C(x, x) satisfying associativity and unit laws.

**Problem.** Ordinary categories (V = Set), preadditive categories (V = Ab), differential graded categories (V = Ch), 2-categories (V = Cat), and Lawvere metric spaces (V = \[0, ∞\]) all satisfy a single enriched Yoneda lemma once V is closed symmetric monoidal.

**How the definition helps.** Lifting Hom-sets into V keeps the extra linear, homological, or metric structure inside composition itself instead of bolting it on externally (our own). The cost moves to replacing ordinary limits with weighted limits and verifying coherence in V (our own).

**Wikipedia:** [Enriched category](https://en.wikipedia.org/wiki/Enriched_category). It says: “In an enriched category, the set of morphisms (the hom-set) associated with every pair of objects is replaced by an object in some fixed monoidal category of "hom-objects".”

**Sources:**

- G. M. Kelly, Basic Concepts of Enriched Category Theory, Cambridge University Press (1982)

### Counit–unit triangle identities define adjunctions inside any 2-category

**Remember:** Stating F ⊣ G via 2-cells η, ε obeying triangle equations forces every 2-functor to preserve adjunctions automatically.

*True by definition.* Rank \#882. MSC 18D70 (Formal category theory), 18A40, 18N10. arXiv math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** An internal adjunction in a 2-category consists of 1-cells F : D → C and G : C → D together with 2-cells η : 1<sub>D</sub> ⇒ GF (unit) and ε : FG ⇒ 1<sub>C</sub> (counit) satisfying the two triangle (zig-zag) identities εF ∘ Fη = id<sub>F</sub> and Gε ∘ ηG = id<sub>G</sub>.

**Problem.** Because the triangle identities are purely equational, every 2-functor automatically preserves adjunctions, unifying ordinary adjoint functors, Galois connections, dualizable objects, and adjoint profunctors in formal category theory.

**How the definition helps.** Replacing Hom-set bijections by two equations between 2-cells eliminates all mention of objects and Hom-sets, so applying any 2-functor K → L preserves both equations immediately (our own). Proving equivalence with Hom-set adjunctions in Cat uses Yoneda and naturality of η and ε (our own).

**Wikipedia:** [Adjoint functors](https://en.wikipedia.org/wiki/Adjoint_functors), [2-category](https://en.wikipedia.org/wiki/2-category). It says: “In equational form, the above conditions on (ε,η) are the counit–unit equations ... These equations are useful in reducing proofs about adjoint functors to algebraic manipulations. They are sometimes called the triangle identities, or sometimes the zig-zag equations”

**Sources:**

- G. M. Kelly and R. Street, Review of the elements of 2-categories, Lecture Notes in Math. 420, Springer (1974) 75–103

### Grothendieck fibrations encode pseudofunctors with coherence for free

**Remember:** Replacing a pseudofunctor into Cat by a fibration of Cartesian arrows makes all coherence equations automatic.

*True by definition. Confidence: medium.* Rank \#3234. MSC 18D30 (Fibered categories), 18N10. arXiv math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A fibration p: E → B lets you pull back every object e along every arrow f: b → p(e) by a cartesian arrow u above f. Cartesian means that every v above f∘h factors uniquely as u∘w with w above h.

**Problem.** Chosen cartesian lifts in a fibration give a pseudofunctor Bᵒᵖ → Cat whose comparison isomorphisms satisfy the coherence laws. Conversely, the Grothendieck construction turns every such pseudofunctor into a fibration.

**How the definition helps.** Composites of cartesian arrows are cartesian, so chosen lifts compare with composite lifts by unique vertical isomorphisms (our own). Uniqueness gives both coherence laws. Conversely, in the Grothendieck construction the identity on each reindexed object specifies its cartesian lift.

**nLab:** [Grothendieck fibration](https://ncatlab.org/nlab/show/Grothendieck+fibration). It says: “By contrast, pseudofunctors are an "algebraic" structure, since the functors f\* are specified, together with the necessary coherence data and axioms; the latter come for free in a fibration because of the universal property.”

**Sources:**

- [Alexander Grothendieck, Revêtements étales et groupe fondamental (SGA 1), exposé VI, LNM 224 (1971), arXiv:math/0206203](https://arxiv.org/abs/math/0206203)
- [Angelo Vistoli, Notes on Grothendieck topologies, fibered categories and descent theory (2004), arXiv:math/0412512](https://arxiv.org/abs/math/0412512)

### Locally cartesian closed categories give dependent sums and products along any map

**Remember:** Requiring every slice C/Y to be cartesian closed gives every pullback functor p\* both left adjoint Σ<sub>p</sub> and right adjoint Π<sub>p</sub>.

*True by definition.* Rank \#3416. MSC 18D15 (Closed categories (closed monoidal and Cartesian closed categories, etc.)), 18C50, 18B25. arXiv math.CT, math.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A category C is locally cartesian closed if every slice category C/Y is cartesian closed; equivalently, C has pullbacks and every base-change functor p\* : C/Y → C/X admits a right adjoint Π<sub>p</sub>.

**Problem.** In any locally cartesian closed category (including every elementary topos), every arrow p : X → Y induces an adjoint triple Σ<sub>p</sub> ⊣ p\* ⊣ Π<sub>p</sub> modeling dependent sum and dependent product types.

**How the definition helps.** Pullback p\* always has post-composition Σ<sub>p</sub> as left adjoint, and cartesian closedness of C/Y yields Π<sub>p</sub> as the right adjoint directly from slice exponentials (our own). Making substitution strictly coherent for Martin-Löf type theory requires splitting fibrations via Hofmann's construction (our own).

**Wikipedia:** [Cartesian closed category](https://en.wikipedia.org/wiki/Cartesian_closed_category). It says: “If a category has the property that all its slice categories are Cartesian closed, then it is called locally cartesian closed. ... Taking pullbacks along p gives a functor p\* : C/Y → C/X which has both a left and a right adjoint. The left adjoint Σp:C/X→C/Y is called the dependent sum ... The right adjoint Πp:C/X→C/Y is called the dependent product.”

**Sources:**

- R. A. G. Seely, Locally cartesian closed categories and type theory, Math. Proc. Cambridge Philos. Soc. 95 (1984) 33–48

### Profunctors compose by coends so representable profunctors are exact left adjoints

**Remember:** Functors D<sup>op</sup> × C → Set compose by coends into a bicategory Prof where functors embed as left adjoint profunctors.

*Makes the theorem clean to state or prove.* Rank \#7677. MSC 18D60 (Profunctors (= correspondences, distributors, modules)), 18A30. arXiv math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A profunctor (or distributor / bimodule) φ : C ↛ D between small categories is a functor D<sup>op</sup> × C → Set. Profunctors compose via the coend (ψ ∘ φ)(e, c) = ∫<sup>d</sup> ψ(e, d) × φ(d, c), generalizing both relation composition and tensor products of bimodules.

**Problem.** Small categories and profunctors form a bicategory Prof in which every functor F : C → D induces an adjoint pair of representable profunctors D(−, F−) ⊣ D(F−, −), and every left-adjoint profunctor arises from a functor into the Cauchy completion of D.

**How the definition helps.** Representing a functor as a profunctor embeds Cat into a richer bicategory where every functor automatically gains a right adjoint, letting Kan extensions and weighted colimits be computed uniformly by coend composition (our own). Strict associativity fails only up to canonical coend isomorphism, requiring a bicategory (our own).

**Wikipedia:** [Profunctor](https://en.wikipedia.org/wiki/Profunctor). It says: “In category theory, a branch of mathematics, profunctors are a generalization of relations and also of bimodules. ... Equivalently, profunctor composition can be written using a coend ... a profunctor ϕ:C↛D has a right adjoint if and only if ϕ̂:C→D̂ factors through the Cauchy completion of D”

**Sources:**

- J. Bénabou, Les distributeurs, Université Catholique de Louvain, Rapport 33 (1973)

### Internal categories express category axioms by diagrams inside any ambient category

**Remember:** Encoding objects, arrows, and pullback composition inside E unifies small categories, 2-categories, and Lie groupoids.

*Makes the theorem clean to state or prove.* Rank \#9090. MSC 18D40 (Internal categories and groupoids), 18N10. arXiv math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An internal category in a category E with pullbacks consists of an object of objects C₀ and an object of morphisms C₁ with source, target, identity, and composition morphisms C₁ ×<sub>C₀</sub> C₁ → C₁ in E satisfying the category axioms.

**Problem.** Internal categories in E assemble into a 2-category Cat(E), recovering small categories in Set, group objects when C₀ = 1, and double categories or strict 2-categories when E = Cat.

**How the definition helps.** Replacing sets of objects and arrows by objects of E and composable pairs by a pullback makes all categorical axioms commutative diagrams in E, transferring categorical constructions directly into topology, geometry, and algebra (our own). Internalizing colimits and Yoneda requires moving to internal presheaves and fibrations (our own).

**Wikipedia:** [Internal category](https://en.wikipedia.org/wiki/Internal_category). It says: “In general, internal categories consist of a pair of objects in the ambient category—thought of as the 'object of objects' and 'object of morphisms'—together with a collection of morphisms in the ambient category satisfying certain identities. Group objects are common examples of internal categories. There are notions of internal functors and natural transformations that make the collection of internal categories in a fixed category into a 2-category.”

**Sources:**

- C. Ehresmann, Catégories structurées, Ann. Sci. Éc. Norm. Supér. 80 (1963) 349–426

### Categories fibred in groupoids satisfy the 2-Yoneda lemma over every base object

**Remember:** Cartesian lifts unique up to isomorphism identify sections over C/U with objects in the fiber over U.

*True by definition.* Rank \#6702. MSC 18D30 (Fibered categories), 14A20. arXiv math.CT, math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let p: 𝒮 → 𝒞 be a functor. An object or arrow of 𝒮 lies over its image under p. The category 𝒮 is fibred in groupoids over 𝒞 if two conditions hold. First, for every arrow f: V → U of 𝒞 and every object x over U, some arrow y → x lies over f. Second, for arrows y → x and z → x of 𝒮 and an arrow h: p(z) → p(y) that makes the triangle in 𝒞 commute, exactly one arrow z → y lies over h and makes the triangle in 𝒮 commute. The objects over U and the arrows over the identity of U form a groupoid, the fibre 𝒮(U).

**Problem.** The 2-Yoneda lemma. Let 𝒞/U be the category of arrows V → U, over 𝒞 by V → U ↦ V. Take the functors G: 𝒞/U → 𝒮 over 𝒞, with the natural transformations that lie over identity arrows. Sending G to its value on the identity of U is an equivalence from this category to 𝒮(U).

**How the definition helps.** The two conditions are what the inverse functor needs (our own). Given x over U, choose an arrow to x over each arrow V → U. This defines G on objects, and the second condition defines G on arrows in exactly one way. So an object over U is the same as a map from U to 𝒮. The other definition gives a groupoid for each U, a pullback functor for each arrow and comparison isomorphisms for composites. The work went into the theorem that the two definitions agree (our own).

**Paper or page:** [Categories, Lemma 4.41.2 (2-Yoneda lemma)](https://stacks.math.columbia.edu/tag/004B), [Categories, Definition 4.35.1](https://stacks.math.columbia.edu/tag/003T). It says: “Let 𝒮 → 𝒞 be fibred in groupoids. Let U ∈ Ob(𝒞). The functor Mor<sub>Cat/𝒞</sub>(𝒞/U, 𝒮) ⟶ 𝒮<sub>U</sub> given by G ↦ G(id<sub>U</sub>) is an equivalence.”

**Sources:**

- [A. Vistoli, Notes on Grothendieck topologies, fibered categories and descent theory, arXiv:math/0412512](https://arxiv.org/abs/math/0412512)

### Star-autonomous categories make double negation canonical via one dualizing object

**Remember:** Adding a dualizing object ⊥ with A ≅ ((A ⇒ ⊥) ⇒ ⊥) makes a symmetric monoidal closed category self-dual for linear logic.

*True by definition.* Rank \#9976. MSC 18D15 (Closed categories (closed monoidal and Cartesian closed categories, etc.)), 18M10, 03G30. arXiv math.CT, math.LO. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A \*-autonomous (star-autonomous) category is a symmetric monoidal closed category equipped with a dualizing object ⊥ such that the canonical morphism A → (A ⇒ ⊥) ⇒ ⊥ is an isomorphism for every object A.

**Problem.** Every \*-autonomous category carries a contravariant self-duality (−)\* = (− ⇒ ⊥) satisfying A ≅ A\*\* and Hom(A ⊗ B, C\*) ≅ Hom(A, (B ⊗ C)\*), giving exact categorical semantics for classical linear logic and Verdier duality.

**How the definition helps.** Fixing one dualizing object ⊥ makes double dualization isomorphic by axiom, turning internal Hom into A ⇒ B ≅ (A ⊗ B\*)\* and unifying coherence spaces, stereotype spaces, and Verdier-dual constructible sheaves (our own). Proving a concrete category of infinite-dimensional spaces is \*-autonomous requires delicate topological tensor products (our own).

**Wikipedia:** [\*-autonomous category](https://en.wikipedia.org/wiki/%2A-autonomous_category). It says: “In mathematics, a \*-autonomous (read "star-autonomous") category is a symmetric monoidal closed category equipped with a dualizing object ⊥. ... Equivalently, a \*-autonomous category is a symmetric monoidal category 𝒞 together with a functor (−)∗:𝒞op→𝒞 such that for every object A there is a natural isomorphism A≅A∗∗”

**Sources:**

- M. Barr, \*-Autonomous Categories, Lecture Notes in Math. 752, Springer (1979)

### Lax monoidal functors induce change of base across enriched categories

**Remember:** Applying a lax monoidal functor M → N to hom-objects converts M-categories into N-categories and gives underlying categories.

*True by definition.* Rank \#7235. MSC 18D20 (Enriched categories (over closed or monoidal categories)), 18M05. arXiv math.CT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Given a lax monoidal functor Φ : M → N between monoidal categories, change of base sends an M-enriched category C to an N-enriched category Φ\_\*C with the same objects and hom-objects Φ(C(a, b)).

**Problem.** Every enriched category C over any monoidal category M canonically has an underlying ordinary category via change of base along the lax monoidal functor M(I, −) : M → Set, and homology turns dg-categories into graded categories.

**How the definition helps.** The lax monoidal comparison maps Φ(X) ⊗ Φ(Y) → Φ(X ⊗ Y) and I<sub>N</sub> → Φ(I<sub>M</sub>) transport enriched composition and identity arrows directly from M to N while preserving associativity and unit axioms (our own). Keeping enriched limits intact under change of base requires Φ to preserve limits (our own).

**Wikipedia:** [Enriched category](https://en.wikipedia.org/wiki/Enriched_category). It says: “If there is a monoidal functor from a monoidal category M to a monoidal category N, then any category enriched over M can be reinterpreted as a category enriched over N. Every monoidal category M has a monoidal functor M(I, –) to the category of sets, so any enriched category has an underlying ordinary category.”

**Sources:**

- G. M. Kelly, Basic Concepts of Enriched Category Theory, Cambridge Univ. Press (1982)

### Monoidal category actions generalize modules over rings to categories

**Remember:** An action functor S × X → X with coherent associator and unitor turns X into a module over the monoid S in Cat.

*True by definition.* Rank \#12382. MSC 18D25 (Actions of a monoidal category, tensorial strength), 18M05. arXiv math.CT, math.QA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An action of a monoidal category (S, ⊗, e) on a category X (making X an S-actegory or module category) is a functor · : S × X → X with coherent natural isomorphisms s · (t · x) ≅ (s ⊗ t) · x and e · x ≅ x.

**Problem.** Viewing a monoidal category S as a monoid in Cat identifies S-actions with categorical S-modules, providing the exact framework for tensored enriched categories and representation theory of tensor categories.

**How the definition helps.** Copying the pentagon and triangle coherence axioms from monoids to S × X → X makes an actegory literally a pseudo-module over a pseudo-monoid in Cat, generalizing ring actions and module categories seamlessly (our own). Classifying semisimple module categories over fusion categories moves to Ostrik's internal-algebra theorem (our own).

**Wikipedia:** [Monoidal category action](https://en.wikipedia.org/wiki/Monoidal_category_action). It says: “In algebra, an action of a monoidal category (S,⊗,e) on a category X is a functor ⋅:S×X→X such that there are natural isomorphisms s⋅(t⋅x)≃(s⊗t)⋅x and e⋅x≃x, which satisfy the coherence conditions analogous to those in S. ... This means that X equipped with an S-action is exactly a module over a monoid in Cat.”

**Sources:**

- V. Ostrik, Module categories, weak Hopf algebras and modular invariants, Transform. Groups 8 (2003) 177–206

### The Grothendieck construction computes homotopy colimits of categories

**Remember:** Gluing a diagram of categories into one total category gives a classifying space matching its homotopy colimit.

*True by definition. Confidence: medium.* Rank \#9285. MSC 18D30 (Fibered categories), 55U35, 18N50. arXiv math.CT, math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a functor F : I → Cat, the Grothendieck construction ∫<sub>I</sub> F has pairs (i, x) with i ∈ I and x ∈ F(i) as objects; a morphism (i, x) → (j, y) is an arrow α : i → j in I paired with a map F(α)(x) → y in F(j).

**Problem.** Thomason's theorem: the classifying space of ∫F is naturally homotopy equivalent to the homotopy colimit over C of the classifying spaces of the F(c). For a group G acting on a set X, ∫F is the action groupoid, and the theorem gives the Borel construction EG ×<sub>G</sub> X.

**How the definition helps.** The construction makes one category from a diagram, so a homotopy colimit becomes a classifying space. When every F(c) is a set the theorem holds by definition: a string of n maps in ∫F is a string c₀ → ⋯ → cₙ with a point of F(c₀), which is a simplex of the Bousfield–Kan simplicial replacement (our own check). Example: for ∗ ← {a, b} → ∗, ∫F has four objects and four other maps, forming a circle, the homotopy pushout (our own check). For categories the work is Thomason's proof.

**Paper or page:** [coCartesian fibrations and homotopy colimits](https://arxiv.org/abs/2205.13686). It says: “We thereby generalize Thomason's classical result which states that the homotopy colimit of a diagram of categories has the homotopy type of (the classifying space of) the Grothendieck construction of the diagram of categories.”

**Sources:**

- [R. W. Thomason, Homotopy colimits in the category of small categories, Mathematical Proceedings of the Cambridge Philosophical Society 85 (1979) 91–109](https://doi.org/10.1017/S0305004100055535)

### Representing a profunctor in one variable automatically induces functoriality

**Remember:** Choosing representing objects D(d, Fc) ≅ R(d, c) fixes the action of F on arrows and functoriality by Yoneda.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10165. MSC 18D60 (Profunctors (= correspondences, distributors, modules)), 18A05, 18A40. arXiv math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A right functor presentation of a profunctor R: Dᵒᵖ × C → Set chooses, for each c in C, an object Fc of D that represents R(−,c). That is, it gives bijections R(d,c) ≅ D(d,Fc) natural in d.

**Problem.** Such presentations are in bijection with functors F : C → D that come with a natural isomorphism R(d, c) ≅ D(d, F c). The action of F on morphisms and its functoriality follow automatically.

**How the definition helps.** An arrow c→c′ induces a transformation R(−,c)→R(−,c′). Yoneda identifies this with a unique arrow Fc→Fc′ under the chosen representations (our own). Uniqueness gives the functor laws and naturality in c, while forgetting the arrow action recovers the presentation.

**nLab:** [representability determines functoriality](https://ncatlab.org/nlab/show/representability+determines+functoriality). It says: “Since the action of the functor on morphisms is determined by the data of a representation of a profunctor, we can even define the functor by giving that data.”

**Sources:**

- [Ross Street, The core of adjoint functors, 2011, arXiv:1112.0094 (a related result for adjoint functors, as the page says)](https://arxiv.org/abs/1112.0094)

### Weighted limits give the right notion of limit for enriched categories

**Remember:** Replacing cones by V-natural maps from a weight W : J → V defines enriched limits preserved by Yoneda.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10574. MSC 18D20 (Enriched categories (over closed or monoidal categories)), 18A30. arXiv math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let C be a category enriched over V, with a small enriched diagram F: K → C and a weight W: K → V. The weighted limit of F by W is an object L whose maps from c are the cones weighted by W. That is, C(c,L) ≅ \[K,V\](W, C(c,F−)) naturally in c.

**Problem.** Over a complete and cocomplete symmetric monoidal closed base, an enriched category has all small weighted limits exactly when it has conical limits and powers. Powers need not follow from conical limits alone, and the Bousfield–Kan homotopy limit is a weighted limit.

**How the definition helps.** A conical limit is a limit weighted by the constant weight at the unit object, and a power is a limit weighted at one object. Kelly’s end formula builds every weighted limit from powers and conical limits. Weighting by k ↦ N(K/k) gives the Bousfield–Kan homotopy limit of a diagram of fibrant simplicial sets.

**nLab:** [weighted limit](https://ncatlab.org/nlab/show/weighted+limit), [conical limit](https://ncatlab.org/nlab/show/conical+limit). It says: “However, it is not true that completeness under a class of weights can always be expressed as completeness under a class of diagrams.”

**Sources:**

- [Francis Borceux, G. M. Kelly, A notion of limit for enriched categories, Bulletin of the Australian Mathematical Society 12 (1975) 49–72](https://doi.org/10.1017/S0004972700023637)
- [G. M. Kelly, Basic Concepts of Enriched Category Theory, LMS Lecture Note Series 64 (1982); Reprints in Theory and Applications of Categories 10 (2005)](http://www.tac.mta.ca/tac/reprints/articles/10/tr10abs.html)

### Over Set, every endofunctor carries a unique tensorial strength

**Remember:** Pointwise evaluation forces every Set-functor to have one strength A × TX → T(A × X), so all Set-monads are strong.

*True by definition. Confidence: medium.* Rank \#10794. MSC 18D25 (Actions of a monoidal category, tensorial strength), 18C15, 18C50. arXiv cs.LO, math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A strength for a set endofunctor T is a natural map s : A × TX → T(A × X) that carries a context value a in A inside T. It must agree with the unit 1 × X ≅ X and be compatible with products A × B.

**Problem.** Over sets, every functor has exactly one strength, and every natural transformation is strong. So every monad on sets is strong in exactly one way, as Moggi's semantics of effects needs.

**How the definition helps.** Naturality along each point a : 1 → A and the unit law force s(a,t) = T(x ↦ (a,x))(t), so there is only one candidate (our own). Functoriality of T shows that this formula is natural and satisfies the product law. Naturality of any transformation at x ↦ (a,x) makes it strong, including monad units and multiplications (our own).

**Paper or page:** [What Makes a Strong Monad?](https://arxiv.org/abs/2207.00851v1). It says: “If ▷ᴅ is functionally complete, then every functor F : C → D has a unique strength, and every natural transformation τ : F ⇒ G of functors C → D is strong.”

**Sources:**

- [Dylan McDermott, Tarmo Uustalu, What Makes a Strong Monad?, EPTCS 360 (2022) 113–133, arXiv:2207.00851](https://arxiv.org/abs/2207.00851v1)
- [Anders Kock, Strong functors and monoidal monads, Archiv der Mathematik (1972)](https://doi.org/10.1007/BF01304852)

### Lawvere metric spaces turn the triangle inequality into categorical composition

**Remember:** Viewing metric spaces as \[0, ∞\]-enriched categories turns the triangle inequality into composition.

*Makes the theorem clean to state or prove.* Rank \#1755. MSC 18D20 (Enriched categories (over closed or monoidal categories)), 54E50. arXiv math.CT, math.MG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Lawvere metric space is a category enriched in (\[0,∞\], ≥, +, 0): the distance d(x,y) in \[0,∞\] is the hom-object. Then d(x,x) = 0 is the identity axiom, and d(x,z) ≤ d(x,y) + d(y,z) is composition.

**Problem.** A metric space is complete in the usual sense exactly when every adjoint pair of bimodules over it comes from an enriched functor (Lawvere). This condition is called Cauchy completeness, and for ordinary categories it is idempotent completeness.

**How the definition helps.** Because a metric space is an enriched category, the general enriched Cauchy-completeness test applies to it unchanged. Lawvere showed that for ordinary metric spaces, representability of left adjoint bimodules is convergence of Cauchy sequences. For Set-enrichment the same test asks that every idempotent split (our own).

**nLab:** [metric space](https://ncatlab.org/nlab/show/metric+space), [complete space](https://ncatlab.org/nlab/show/complete+space), [triangle inequality](https://ncatlab.org/nlab/show/triangle+inequality), [Cauchy complete category](https://ncatlab.org/nlab/show/Cauchy+complete+category). It says: “he found that a metric space was complete if and only if every adjunction of bimodules over the enriched category is induced by an enriched functor.”

**Sources:**

- [F. William Lawvere, Metric spaces, generalized logic and closed categories, Rendiconti del Seminario Matematico e Fisico di Milano 43 (1973) 135–166; Reprints in Theory and Applications of Categories 1 (2002) 1–37](http://www.tac.mta.ca/tac/reprints/articles/1/tr1abs.html)

### Self-dual abelian axioms turn every projective theorem into an injective dual

**Remember:** Because abelian axioms are self-dual, reversing arrows turns every projective theorem into an injective one.

*True by definition.* Rank \#712. MSC 18E10 (Abelian categories, Grothendieck categories), 18G05, 18G10. arXiv math.CT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An abelian category is an additive category with kernels and cokernels in which each map from coimage to image is an isomorphism. This definition is self-dual, so the opposite of an abelian category is abelian.

**Problem.** In an abelian category with enough injectives, each object has an injective resolution that is unique up to homotopy equivalence. So the right derived functors of a left exact additive functor to an abelian category are well defined.

**How the definition helps.** Injectives in 𝒜 are the projectives in 𝒜ᵒᵖ, and injective resolutions are projective resolutions read backwards (our own). Since 𝒜ᵒᵖ is abelian, the projective results apply there and give the injective ones with no new proof (our own).

**nLab:** [abelian category](https://ncatlab.org/nlab/show/abelian+category). It says: “The notion of abelian category is self-dual: opposite of any abelian category is abelian.”

**Sources:**

- [A. Grothendieck, Sur quelques points d'algèbre homologique, Tôhoku Math. J. 9 (1957) 119–221](https://doi.org/10.2748/tmj/1178244839)

### The Freyd–Mitchell embedding justifies element chases in abelian categories

**Remember:** Every small abelian category embeds faithfully and exactly into R-modules, letting element chases prove lemmas.

*Makes the theorem clean to state or prove.* Rank \#1484. MSC 18E10 (Abelian categories, Grothendieck categories), 18E20. arXiv math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An abelian category is an additive category in which every map has a kernel and a cokernel. Also, every monomorphism is the kernel of its cokernel, and every epimorphism is the cokernel of its kernel.

**Problem.** Freyd–Mitchell theorem: every small abelian category has a full, faithful and exact embedding into the modules over some ring. So diagram lemmas such as the five lemma and the snake lemma, proved by chasing elements in modules, hold in every abelian category.

**How the definition helps.** The abelian axioms express kernels, cokernels and exactness without referring to elements. Each finite diagram lies in a small full abelian subcategory (our own). Freyd–Mitchell embeds it fully, faithfully and exactly into modules, so the module diagram lemmas transfer back.

**nLab:** [Freyd-Mitchell embedding theorem](https://ncatlab.org/nlab/show/Freyd-Mitchell+embedding+theorem), [abelian category](https://ncatlab.org/nlab/show/abelian+category). It says: “This implies for instance that proofs about exactness of sequences in an abelian category can always be obtained by a naive argument on elements -- called a "diagram chase”

**Sources:**

- [Barry Mitchell, The full imbedding theorem, American Journal of Mathematics 86 (1964) 619–637](https://doi.org/10.2307/2373027)
- [Peter Freyd, Abelian categories, Harper and Row (1964); Reprints in Theory and Applications of Categories 3 (2003)](http://www.tac.mta.ca/tac/reprints/articles/3/tr3abs.html)
- [Alexander Grothendieck, Sur quelques points d'algèbre homologique, I, Tôhoku Mathematical Journal 9 (1957) 119–221](https://doi.org/10.2748/tmj/1178244839)

### Grothendieck abelian categories automatically have enough injectives

**Remember:** Exact filtered colimits (AB5) plus a generator let Baer's criterion construct enough injectives everywhere.

*Makes the theorem clean to state or prove.* Rank \#5888. MSC 18E10 (Abelian categories, Grothendieck categories), 18G05. arXiv math.CT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Grothendieck category is a cocomplete abelian category with exact filtered colimits and a generator G. A generator is an object for which Hom(G,−) is faithful.

**Problem.** Every Grothendieck category has enough injectives: each object embeds in an injective object. So derived functors such as sheaf cohomology are defined in the same way for modules and for sheaves of abelian groups on any site.

**How the definition helps.** Exact filtered colimits and a generator are the two conditions under which Grothendieck’s theorem gives an injective cogenerator, hence enough injectives. That theorem still needs a real proof. Modules and sheaves of abelian groups on any site satisfy both conditions, so sheaf cohomology is a derived functor of global sections.

**nLab:** [Grothendieck category](https://ncatlab.org/nlab/show/Grothendieck+category), [Tôhoku](https://ncatlab.org/nlab/show/T%C3%B4hoku), [additive and abelian categories](https://ncatlab.org/nlab/show/additive+and+abelian+categories). It says: “as well as some additional axioms (including AB5) to abelian categories ensuring existence of sufficiently many injective objects, what is now called a Grothendieck category.”

**Sources:**

- [Alexander Grothendieck, Sur quelques points d'algèbre homologique, I, Tôhoku Mathematical Journal (2) 9 (1957) 119–221](https://doi.org/10.2748/tmj/1178244839)

### A compact projective generator recognizes module categories among abelian ones

**Remember:** An object P whose Hom(P, −) is faithful, exact, and sum-preserving makes an abelian category equivalent to End(P)<sup>op-Mod</sup>.

*Makes the theorem clean to state or prove.* Rank \#4142. MSC 18E10 (Abelian categories, Grothendieck categories), 16D90, 18E20. arXiv math.CT, math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** In a cocomplete abelian category, a compact projective generator is an object P with three properties of the functor Hom(P,−). The functor is faithful (P is a generator), exact (P is projective) and preserves direct sums (P is compact).

**Problem.** An abelian category with small coproducts is equivalent to left modules over a ring exactly when it has a compact projective generator P, with ring End(P)ᵒᵖ. So Mod-R and Mod-S are equivalent exactly when S is isomorphic to the endomorphism ring of such a generator of Mod-R.

**How the definition helps.** Hom(P,−) turns each object into a module over End(P)ᵒᵖ (our own). Sums of copies of P give presentations that Hom(P,−) sends to free presentations, so it is an equivalence (our own). The free module of rank one has all three properties, and applying the result inside Mod-R gives Morita’s criterion.

**nLab:** [Freyd-Mitchell embedding theorem](https://ncatlab.org/nlab/show/Freyd-Mitchell+embedding+theorem). It says: “If C has all small coproducts and has a compact projective generator, then C ≃ R Mod for some ring R.”

**Wikipedia:** [Grothendieck category](https://en.wikipedia.org/wiki/Grothendieck_category). It says: “(Note that not all Grothendieck categories allow projective resolutions for all objects; examples are categories of sheaves of abelian groups on many topological spaces, such as on the space of real numbers.)”

**Sources:**

- [P. Freyd, Abelian Categories, Harper &amp; Row (1964), Exercise F on p. 103; reprinted in Reprints in Theory Appl. Categ. 3 (2003)](http://www.tac.mta.ca/tac/reprints/articles/3/tr3abs.html)

### Grothendieck's Galois categories match étale covers with finite G-sets

**Remember:** Axiomatizing finite-cover categories with a fiber functor unifies Galois extensions and covers as finite G-sets.

*Makes the theorem clean to state or prove.* Rank \#2789. MSC 18E50 (Categorical Galois theory), 14F35, 20E18. arXiv math.AG, math.CT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A Galois category has finite limits and finite colimits, and a fibre functor F to finite sets that preserves both and reflects isomorphisms. Every arrow factors as a strict epimorphism followed by the inclusion of a coproduct summand.

**Problem.** Every Galois category is equivalent to the category of finite sets with a continuous action of some profinite group G. For a field K with absolute Galois group G, finite products of finite separable extensions of K, called finite étale K-algebras, are anti-equivalent to finite G-sets.

**How the definition helps.** The profinite group Aut(F) acts on every fibre F(X), and Grothendieck’s Galois theorem makes X ↦ F(X) an equivalence onto finite continuous Aut(F)-sets. For finite étale K-algebras, the connected objects on the opposite side are the fields, and they match transitive G-sets (our own).

**nLab:** [Grothendieck's Galois theory](https://ncatlab.org/nlab/show/Grothendieck%27s+Galois+theory), [Galois category](https://ncatlab.org/nlab/show/Galois+category), [Galois theory](https://ncatlab.org/nlab/show/Galois+theory). It says: “Even for the classical case of the inclusion of fields, Grothendieck's Galois theorem gives more general statement than the previously known.”

**Sources:**

- [Alexander Grothendieck, Michèle Raynaud, Revêtements étales et groupe fondamental (SGA 1), Lecture Notes in Math. 224, Springer (1971); arXiv:math/0206203](https://arxiv.org/abs/math/0206203)
- [Eduardo J. Dubuc, Constanza Sánchez de la Vega, On the Galois theory of Grothendieck, Bol. Acad. Nac. Cienc. (Córdoba) 65 (2000) 111–136, arXiv:math/0009145](https://arxiv.org/abs/math/0009145)

### Krull–Schmidt categories give unique direct-sum decomposition via local endomorphisms

**Remember:** Finite direct sums of objects with local endomorphism rings force indecomposable summands to be unique up to permutation.

*Makes the theorem clean to state or prove.* Rank \#6338. MSC 18E10 (Abelian categories, Grothendieck categories), 16G10, 18E05. arXiv math.RT, math.CT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An additive category C is Krull–Schmidt if every object is isomorphic to a finite direct sum of objects whose endomorphism rings are local; equivalently, idempotents split and every endomorphism ring is semiperfect.

**Problem.** In a Krull–Schmidt category (such as finite-dimensional modules over an algebra), an object is indecomposable if and only if its endomorphism ring is local, and every finite decomposition into indecomposables is unique up to permutation and isomorphism.

**How the definition helps.** Local endomorphism rings prevent non-invertible endomorphisms from summing to the identity, making the exchange argument between two direct-sum decompositions succeed inductively (our own). Verifying the Krull–Schmidt property in concrete categories uses Fitting's lemma or completeness of the base ring (our own).

**Wikipedia:** [Krull–Schmidt category](https://en.wikipedia.org/wiki/Krull%E2%80%93Schmidt_category). It says: “We call C a Krull–Schmidt category provided that every object decomposes into a finite direct sum of objects having local endomorphism rings. ... if X1⊕X2⊕⋯⊕Xr≅Y1⊕Y2⊕⋯⊕Ys where the Xi and Yj are all indecomposable, then r=s, and there exists a permutation π such that Xπ(i)≅Yi for all i.”

**Sources:**

- H. Krause, Krull–Schmidt categories and projective covers, Expo. Math. 33 (2015) 535–549

### The Gabriel–Quillen embedding moves diagram lemmas into exact categories

**Remember:** Axiomatizing admissible short exact sequences lets every small exact category embed extension-closed in an abelian one.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#2324. MSC 18E20 (Categorical embedding theorems), 18E05, 18E10. arXiv math.CT, math.KT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An exact structure on an additive category is a class of kernel–cokernel pairs, called conflations, that contains all split pairs and is closed under isomorphism. Their first arrows compose and stay first arrows under pushout along any map. Their last arrows compose and stay last arrows under pullback along any map.

**Problem.** Every small exact category embeds fully faithfully, closed under extensions, into an abelian category. A sequence is a conflation exactly when it is short exact there, so the five lemma holds for conflations.

**How the definition helps.** Quillen’s axioms make the left exact functors an abelian category into which the embedding detects conflations, so the five lemma transfers. For a map of conflations with invertible outer maps, the abelian five lemma inverts the middle map there (our own). A fully faithful functor reflects isomorphisms, so the middle map is invertible in the exact category (our own).

**Wikipedia:** [Exact category](https://en.wikipedia.org/wiki/Exact_category). It says: “in which E is a natural subcategory (via the Yoneda embedding, since Hom is left exact), stable under extensions, and in which a sequence is in E if and only if it is exact in A”

**Sources:**

- [D. Quillen, Higher algebraic K-theory I, Lecture Notes in Math. 341, Springer (1973)](https://doi.org/10.1007/BFb0067053)

### Serre subcategories are precisely the kernels of exact quotient functors

**Remember:** Closing a subcategory under subobjects, quotients, and extensions makes it the exact kernel of a quotient A/S.

*Rules out counterexamples.* Rank \#8671. MSC 18E10 (Abelian categories, Grothendieck categories), 18E35, 13C60. arXiv math.CT, math.AC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A Serre subcategory is a full subcategory containing zero, closed under isomorphisms, subobjects, quotients and extensions. A weak Serre subcategory instead requires extensions and the kernels and cokernels of maps between its objects.

**Problem.** For an essentially small abelian category, a full subcategory is the kernel of an exact functor exactly when it is Serre. The weak Serre subcategory of ℚ-vector spaces in Ab is the kernel of no exact functor.

**How the definition helps.** Exactness forces a functor’s kernel to contain subobjects, quotients and extensions of its objects. Conversely, the Serre quotient theorem realizes each Serre subcategory as such a kernel. Rational vector spaces form a weak Serre subcategory of abelian groups, yet ℤ ⊂ ℚ violates subobject closure (our own).

**Wikipedia:** [Localizing subcategory](https://en.wikipedia.org/wiki/Localizing_subcategory). It says: “The importance of this notion stems from the fact that kernels of exact functors between abelian categories are Serre subcategories”

**Paper or page:** [Homology, Lemma 12.10.4](https://stacks.math.columbia.edu/tag/02MQ), [Homology, Lemma 12.10.3](https://stacks.math.columbia.edu/tag/0754). It says: “Let F : 𝒜 → ℬ be an exact functor. Then the full subcategory of objects C of 𝒜 such that F(C) = 0 forms a Serre subcategory of 𝒜.”

**Sources:**

- [P. Gabriel, Des catégories abéliennes, Bull. Soc. Math. France 90 (1962) 323–448](https://doi.org/10.24033/bsmf.1583)

### A calculus of fractions collapses localization zigzags into single spans

**Remember:** Imposing Ore pullback conditions on inverted arrows turns arbitrary zigzags in C\[W⁻¹\] into single fractions s⁻¹f.

*Makes the theorem clean to state or prove.* Rank \#6285. MSC 18E35 (Localization of categories, calculus of fractions). arXiv math.CT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A class W of arrows admits a calculus of right fractions if it contains identities, is closed under composition, and satisfies two conditions. Swap: for f and w ∈ W with a common target, some v ∈ W and g satisfy fv = wg. Cancel: if wf = wg with w ∈ W, then fv = gv for some v ∈ W.

**Problem.** Suppose W admits a calculus of right fractions in C, and let C\[W⁻¹\] be C with the arrows of W inverted. Then every arrow x → z of C\[W⁻¹\] is represented by one span x ← y → z whose left leg is in W.

**How the definition helps.** The swap condition turns two spans in a row into one span (our own). Every arrow of C and every inverse of a W-arrow is a span, so every zigzag reduces to one span, and cancellation says when two spans are equal.

**nLab:** [calculus of fractions](https://ncatlab.org/nlab/show/calculus+of+fractions), [category of fractions](https://ncatlab.org/nlab/show/category+of+fractions). It says: “A class W of weak equivalences in a category C is said to admit a calculus of fractions if it satisfies some axioms ensuring that its localization C\[W⁻¹\] can be constructed in a particularly simple way using 'one-step generalized morphisms.'”

**Sources:**

- [Pierre Gabriel, Michel Zisman, Calculus of Fractions and Homotopy Theory, Ergebnisse der Mathematik und ihrer Grenzgebiete 35, Springer (1967)](https://doi.org/10.1007/978-3-642-85844-4)

### Barr-exact categories make every equivalence relation an effective kernel pair

**Remember:** Requiring every equivalence relation in a regular category to be a kernel pair makes quotients exact without additivity.

*Rules out counterexamples.* Rank \#6444. MSC 18E08 (Regular categories, Barr-exact categories), 18A32. arXiv math.CT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A regular category is Barr-exact (or effective regular) if every internal equivalence relation R ↪︎ X × X is effective, meaning it is the kernel pair (pullback of a morphism with itself) of its coequalizer X → X/R.

**Problem.** Every elementary topos, every abelian category, and every variety of universal algebra (monadic over Set) is Barr-exact, so quotient objects recover the exact congruence relation that formed them.

**How the definition helps.** Demanding that equivalence relations be kernel pairs directly prevents quotients from collapsing extra elements (as happens in Stone spaces or torsion-free abelian groups), guaranteeing exactness of R ⇉ X → X/R (our own). Checking Barr-exactness in non-additive categories relies on pullback stability of coequalizers (our own).

**Wikipedia:** [Regular category](https://en.wikipedia.org/wiki/Regular_category). It says: “A regular category is said to be exact, or exact in the sense of Barr, or effective regular, if every equivalence relation is effective. ... The category of sets is exact in this sense, and so is any (elementary) topos. ... Every abelian category is exact. Every category that is monadic over the category of sets is exact.”

**Sources:**

- M. Barr, Exact categories, Lecture Notes in Math. 236, Springer (1971) 1–120

### Localizing subcategories make Serre quotients full subcategories of closed objects

**Remember:** When a Serre quotient T has a right adjoint section S, S embeds A/C fully as the C-closed objects.

*Rules out counterexamples.* Rank \#11129. MSC 18E10 (Abelian categories, Grothendieck categories), 18E35, 18E40. arXiv math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A Serre subcategory 𝒞 of an abelian category 𝒜 is a full subcategory closed under subobjects, quotients and extensions (our own). It is localizing when the quotient functor T : 𝒜 → 𝒜/𝒞 has a right adjoint S, the section functor. An object X is 𝒞-closed when the unit X → ST(X) is an isomorphism.

**Problem.** For a localizing subcategory 𝒞, the section functor is fully faithful and identifies 𝒜/𝒞 with the full subcategory of 𝒞-closed objects. The finite-dimensional spaces in Mod(k) form a Serre subcategory that is not localizing, so it has no such description.

**How the definition helps.** The section theorem makes the right adjoint S fully faithful, so the adjunction identifies 𝒜/𝒞 with the objects whose unit is invertible. The quotient functor is a left adjoint, so it preserves coproducts and its kernel 𝒞 is closed under them (our own). A countable sum of copies of k is not finite-dimensional, so finite-dimensional spaces are not localizing.

**nLab:** [localizing subcategory](https://ncatlab.org/nlab/show/localizing+subcategory). It says: “The section functor S<sub>T</sub> realizes the equivalence of categories between A/T and the full subcategory of A generated by T-closed objects.”

**Wikipedia:** [Localizing subcategory](https://en.wikipedia.org/wiki/Localizing_subcategory), [Quotient of an abelian category](https://en.wikipedia.org/wiki/Quotient_of_an_abelian_category). It says: “Since then T, as a left adjoint, preserves colimits, each localizing subcategory is closed under colimits.”

**Sources:**

- [P. Gabriel, Des catégories abéliennes, Bull. Soc. Math. France 90 (1962) 323–448](https://doi.org/10.24033/bsmf.1583)

### Saturation identifies compatible multiplicative systems with thick subcategories

**Remember:** Matching cones in thick subcategories with inverted arrows bijects them with saturated systems in Verdier localization.

*Makes the theorem clean to state or prove.* Rank \#9984. MSC 18E35 (Localization of categories, calculus of fractions), 18G80. arXiv math.CT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A triangulated subcategory is thick if it contains every direct summand of its objects. A multiplicative system is saturated if it contains every map that its localization inverts. The cone of a map is the third object of its distinguished triangle (our own).

**Problem.** In a triangulated category D, send B to the maps with cone in B, and send S to the objects that become zero in S⁻¹D. These two rules are inverse bijections between saturated compatible multiplicative systems S and strictly full thick triangulated subcategories B of D.

**How the definition helps.** A map becomes invertible in S⁻¹D exactly when its cone becomes zero there (our own). The localization theorem says that the objects that become zero form the thick closure of the defining subcategory, so thickness recovers the objects and saturation recovers the maps.

**Paper or page:** [Derived, Lemma 13.6.10](https://stacks.math.columbia.edu/tag/05RL). It says: “In particular, the constructions define mutually inverse maps between the (partially ordered) set of saturated multiplicative systems in D compatible with the triangulated structure on D and the (partially ordered) set of strictly full saturated triangulated subcategories of D.”

**Sources:** none listed.

### Requiring finitely presented subobjects makes coherent objects an abelian subcategory

**Remember:** Demanding every finitely generated subobject also be finitely presented closes coherent objects under kernels.

*Rules out counterexamples. Confidence: medium.* Rank \#12007. MSC 18E10 (Abelian categories, Grothendieck categories), 13E99. arXiv math.CT, math.AC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** An object of a Grothendieck category is coherent when it is finitely presented and every finitely generated subobject of it is finitely presented too.

**Problem.** In any Grothendieck category the coherent objects form an abelian subcategory, and the inclusion is exact. Finitely presented modules over a ring that is not coherent are not closed under kernels.

**How the definition helps.** For a map of coherent objects, the image is finitely generated in the coherent target, hence finitely presented, so the kernel is finitely generated and coherent (our own). The coherent-subcategory theorem gives closure under cokernels and exactness of the inclusion. Over k\[x,y₁,y₂,…\]/(xy₁,xy₂,…), the kernel of multiplication by x is not finitely generated (our own).

**Wikipedia:** [Grothendieck category](https://en.wikipedia.org/wiki/Grothendieck_category). It says: “The full subcategory of all coherent objects in 𝒜 is abelian and the inclusion functor is exact.”

**Sources:**

- [I. Herzog, The Ziegler spectrum of a locally coherent Grothendieck category, Proc. London Math. Soc. 74 (1997) 503–558](https://doi.org/10.1112/S002461159700018X)

### A left calculus of fractions makes localization preserve finite colimits

**Remember:** Left Ore swap and cancellation collapse zigzags to single cospans, forcing localization S⁻¹C to keep finite colimits.

*Makes the theorem clean to state or prove.* Rank \#8674. MSC 18E35 (Localization of categories, calculus of fractions), 18A35. arXiv math.CT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A left multiplicative system S is a class of arrows that contains identities, is closed under composition, and satisfies two conditions. Swap: for f and s ∈ S with a common source, some t ∈ S and g satisfy tf = gs. Cancel: if fs = gs with s ∈ S, then tf = tg for some t ∈ S.

**Problem.** For a left multiplicative system S, the localization functor from C to S⁻¹C preserves every finite colimit that exists in C.

**How the definition helps.** With fractions, each set of maps in S⁻¹C is a filtered colimit of sets of maps in C (our own). Maps out of a finite colimit form a finite limit of sets, and filtered colimits commute with finite limits in Set, so the universal property survives (our own).

**nLab:** [calculus of fractions](https://ncatlab.org/nlab/show/calculus+of+fractions). It says: “Dually, if W admits a calculus of left fractions, then Q is right exact and preserves finite colimits.”

**Paper or page:** [Categories, Lemma 4.27.9](https://stacks.math.columbia.edu/tag/05Q2). It says: “Let C be a category and let S be a left multiplicative system of morphisms of C. The localization functor Q : C → S⁻¹C commutes with finite colimits.”

**Sources:**

- [Pierre Gabriel and Michel Zisman, Calculus of Fractions and Homotopy Theory, Springer (1967)](https://doi.org/10.1007/978-3-642-85844-4)

### Hereditary torsion classes match localizing subcategories in Grothendieck categories

**Remember:** Closing a torsion class under subobjects makes it a Serre subcategory with coproducts, hence localizing.

*Rules out counterexamples.* Rank \#11177. MSC 18E40 (Torsion theories, radicals), 18E10, 16S90. arXiv math.CT, math.RA. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** In a Grothendieck category, a torsion class is a full subcategory closed under isomorphisms, quotients, arbitrary coproducts and extensions. It is hereditary if it is also closed under subobjects.

**Problem.** In a Grothendieck category, the hereditary torsion classes are exactly the localizing subcategories, the Serre subcategories whose quotient functor has a right adjoint. The divisible abelian groups form a torsion class that is not hereditary and is not localizing.

**How the definition helps.** Closure under subobjects, quotients and extensions makes a hereditary torsion class exactly a Serre subcategory closed under coproducts. Gabriel’s theorem identifies these with the localizing subcategories of a Grothendieck category. Divisible groups form a torsion class, but ℤ ⊂ ℚ shows they are not closed under subobjects (our own).

**nLab:** [torsion theory](https://ncatlab.org/nlab/show/torsion+theory). It says: “A torsion theory is called hereditary if T is closed under subobjects, or equivalently, t is left exact functor.”

**Wikipedia:** [Localizing subcategory](https://en.wikipedia.org/wiki/Localizing_subcategory). It says: “Hence the notion of a localizing subcategory is equivalent to the notion of a hereditary torsion class.”

**Sources:**

- [S. E. Dickson, A torsion theory for Abelian categories, Trans. Amer. Math. Soc. 121 (1966) 223–235](https://doi.org/10.1090/S0002-9947-1966-0191935-0)
- [P. Gabriel, Des catégories abéliennes, Bull. Soc. Math. France 90 (1962) 323–448](https://doi.org/10.24033/bsmf.1583)

### Pure-injective modules equate split pure inclusions with solving infinite systems

**Remember:** Testing pure embeddings by tensor exactness equates pure-injectivity with solving infinite linear systems via finite ones.

*Makes the theorem clean to state or prove.* Rank \#10985. MSC 18E45 (Definable subcategories and connections with model theory), 16D90, 03C60. arXiv math.RA, math.LO. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A submodule inclusion M ↪︎ K of left R-modules is pure if C ⊗<sub>R</sub> M → C ⊗<sub>R</sub> K stays injective for every right R-module C. A module M is pure-injective if every pure embedding M ↪︎ K splits, and algebraically compact if any infinite system of linear equations over M is solvable whenever every finite subsystem is.

**Problem.** A module is pure-injective if and only if it is algebraically compact; every finite module, vector space, and injective module is pure-injective, and pure-injectives govern the model theory of modules.

**How the definition helps.** Testing purity against all tensor products translates precisely to preserving existential positive-primitive (linear-equation) formulas, so splitting pure embeddings becomes equivalent to realizing finitely satisfiable systems of equations (our own). Embedding Mod(R) into the functor category turns pure-injectives into ordinary injectives (our own).

**Wikipedia:** [Algebraically compact module](https://en.wikipedia.org/wiki/Algebraically_compact_module), [Pure submodule](https://en.wikipedia.org/wiki/Pure_submodule). It says: “The module M is algebraically compact if, for all such systems, if every subsystem formed by a finite number of the equations has a solution, then the whole system has a solution. ... The module M is pure-injective if any pure injective homomorphism j : M → K splits ... It turns out that a module is algebraically compact if and only if it is pure-injective.”

**Sources:**

- C. U. Jensen and H. Lenzing, Model Theoretic Algebra, Gordon and Breach (1989)

### Regular categories supply the images that make internal relations compose

**Remember:** Pullback-stable regular epimorphisms supply canonical images so internal relations compose associatively.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9698. MSC 18E08 (Regular categories, Barr-exact categories), 18B10. arXiv math.CT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A regular category has finite limits and images that survive pullback. Every map factors as a regular epimorphism (a coequalizer) followed by a monomorphism, and pullbacks of regular epimorphisms are regular epimorphisms.

**Problem.** In a regular category, relations (subobjects of c × d) compose by taking the image of the pullback span, and this composition is associative. So relations form an allegory, as they do in Set.

**How the definition helps.** Regularity supplies the image of the pullback of two relations over their common object. Pullback stability makes either bracketing of three relations the image of their triple pullback (our own). This gives associativity in the standard construction of the allegory of relations.

**nLab:** [Rel](https://ncatlab.org/nlab/show/Rel), [regular category](https://ncatlab.org/nlab/show/regular+category). It says: “the axioms of a regular category ensure that Rel(C) is a 2-category with desirable properties.”

**Sources:**

- [Peter J. Freyd, Andre Scedrov, Categories, Allegories, North-Holland Mathematical Library 39 (1990), chapter 2: Allegories](https://doi.org/10.1016/s0924-6509(08)70049-7)

### Torsion pairs defined by Hom-vanishing give unique canonical exact sequences

**Remember:** Defining (T, F) by mutual Hom-vanishing fits every object into a unique short exact sequence 0 → tX → X → X/tX → 0.

*True by definition.* Rank \#10878. MSC 18E40 (Torsion theories, radicals), 18E10. arXiv math.CT, math.RT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A torsion pair in an abelian category is two full subcategories, 𝒯 of torsion objects and ℱ of torsion-free objects. No nonzero map goes from an object of 𝒯 to an object of ℱ. Every object X has a subobject Y in 𝒯 with X/Y in ℱ.

**Problem.** In a torsion pair, the exact sequence 0→Y→X→X/Y→0 with Y in 𝒯 and X/Y in ℱ is unique up to isomorphism. The assignment X ↦ Y is right adjoint to the inclusion of 𝒯.

**How the definition helps.** Every map from a torsion object T to X has zero composite T → X/Y, since Hom(T,X/Y) = 0, so it factors uniquely through Y (our own). This universal property makes Y unique as a subobject and makes X ↦ Y right adjoint to the inclusion of 𝒯.

**nLab:** [torsion theory](https://ncatlab.org/nlab/show/torsion+theory). It says: “Presentation of an object X in Ob A as an extension 0→Y→X→X/Y→0, Y in Ob T by X/Y in Ob F is unique up to an isomorphism of short exact sequences”

**Sources:**

- [S. E. Dickson, A torsion theory for Abelian categories, Trans. Amer. Math. Soc. 121 (1966) 223–235](https://doi.org/10.1090/S0002-9947-1966-0191935-0)

### Semi-abelian categories extend homological lemmas to groups and Lie algebras

**Remember:** Combining Barr-exactness with protomodularity brings the snake and five lemmas to groups and Lie algebras.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11738. MSC 18E13 (Protomodular categories, semi-abelian categories, Mal'tsev categories), 18G50. arXiv math.CT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A semi-abelian category has a zero object and finite coproducts, and is Barr-exact and protomodular. Barr-exact means regular, with every internal equivalence relation a kernel pair. Protomodular means that the split short five lemma holds.

**Problem.** In every semi-abelian category the isomorphism theorems and the nine lemma hold, and the snake lemma holds for proper morphisms, whose images are kernels. Groups, nonunital rings and Lie algebras form semi-abelian categories.

**How the definition helps.** Exactness and protomodularity allow the homological lemmas to use kernels and quotients in nonadditive categories. The semi-abelian versions of the nine lemma and snake lemma supply the proofs, including the properness hypotheses for the snake lemma (our own).

**nLab:** [semi-abelian category](https://ncatlab.org/nlab/show/semi-abelian+category), [Malcev, protomodular, homological and semi-abelian categories](https://ncatlab.org/nlab/show/Malcev%2C+protomodular%2C+homological+and+semi-abelian+categories). It says: “the Nine Lemma, the Snake Lemma, which remain valid and strongly meaningful in the category”

**Sources:**

- [George Janelidze, László Márki, Walter Tholen, Semi-abelian categories, J. Pure Appl. Algebra 168 (2002) 367–386](https://doi.org/10.1016/S0022-4049(01)00103-7)
- [Francis Borceux, Dominique Bourn, Mal'cev, protomodular, homological and semi-abelian categories, Kluwer (2004)](https://doi.org/10.1007/978-1-4020-1962-3)

### Grothendieck topologies via covering sieves define sheaves on any category

**Remember:** Replacing open covers by pullback-stable covering sieves transfers sheaf theory and cohomology to any site.

*True by definition.* Rank \#1188. MSC 18F10 (Grothendieck topologies and Grothendieck topoi). arXiv math.CT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A sieve on an object is a set of arrows into it that is closed under precomposition. A Grothendieck topology says which sieves cover each object, subject to three axioms. Maximal sieves cover, pullbacks of covers cover, and R covers if some cover S has f\*R covering for every f in S (our own).

**Problem.** For any set of Grothendieck topologies Jᵢ on a category, the sieves that cover in every Jᵢ form a topology.

**How the definition helps.** Each axiom only asks that a sieve covers when certain others cover, so a sieve covering in every Jᵢ passes every axiom (our own). With covering families instead of sieves, a sieve may cover in two topologies without containing a family common to both, so more care is needed (our own).

**Paper or page:** [Sites, Lemma 7.47.9.](https://stacks.math.columbia.edu/tag/00Z7). It says: “The rule J(U) = ⋂ Jᵢ(U) defines a topology on C.”

**Sources:**

- [The Stacks Project, Sites, Lemma 7.47.9.](https://stacks.math.columbia.edu/tag/00Z7)

### Grothendieck topoi as lex presheaf reflections make equivalence relations effective

**Remember:** Defining a Grothendieck topos as a left-exact reflection of presheaves inherits exactness and effective quotients.

*True by definition.* Rank \#421. MSC 18F10 (Grothendieck topologies and Grothendieck topoi), 18B25. arXiv math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A Grothendieck topos is a category equivalent to a full subcategory of the Set-valued presheaves on a small category, with one condition. The inclusion has a left adjoint, called the reflector, that preserves finite limits.

**Problem.** In a Grothendieck topos, every equivalence relation R on X is effective. That means R is exactly the pairs with the same image in the quotient of X by R.

**How the definition helps.** The reflector keeps quotients, being a left adjoint, and keeps kernel pairs, since it preserves finite limits, so effectiveness passes from presheaves to the topos. In presheaves, quotients and kernel pairs are computed objectwise, so effectiveness there follows from effectiveness in sets (our own).

**nLab:** [Grothendieck topos](https://ncatlab.org/nlab/show/Grothendieck+topos), [sheaf toposes are equivalently the left exact reflective subcategories of presheaf toposes](https://ncatlab.org/nlab/show/sheaf+toposes+are+equivalently+the+left+exact+reflective+subcategories+of+presheaf+toposes). It says: “such that the reflector L : PSh(C) → Sh(C) preserves finite limits”

**Sources:** none listed.

### The stack descent condition glues bundles up to coherent isomorphism

**Remember:** Replacing unique gluing of sets by coherent gluing of groupoids makes moduli of bundles representable.

*True by definition. Confidence: medium.* Rank \#1512. MSC 18F20 (Presheaves and sheaves, stacks, descent conditions (category-theoretic aspects)), 14A20, 55R10. arXiv math.AG, math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A stack is a category fibred in groupoids over a site where isomorphisms form a sheaf and every descent datum—local objects over a cover with cocycle-compatible transition isomorphisms on overlaps—glues to a global object.

**Problem.** Let G be a topological group. Principal G-bundles, spaces over U with a G-action that look locally like V × G → V, form a stack BG. For a discrete group G, the principal G-bundles on the circle correspond, up to isomorphism, to the conjugacy classes of G. So for G not trivial the trivial bundles alone are not a stack, and their stackification is BG.

**How the definition helps.** A bundle is defined by a local condition, so objects glue (our own). Cover the circle by two arcs. Over an arc every bundle of a discrete group is trivial. The arcs overlap in two intervals, so a descent datum is a pair (g, h) in G. New trivialisations change (g, h) to (bga⁻¹, bha⁻¹), so g⁻¹h changes to a conjugate, and its class is the only invariant (our own count). In algebraic geometry the gluing of objects is the hard part: it is descent for modules along faithfully flat maps (our own).

**Paper or page:** [Stacks, Definition 8.4.1](https://stacks.math.columbia.edu/tag/026F), [Stacks, Lemma 8.9.1](https://stacks.math.columbia.edu/tag/02ZP). It says: “for any covering 𝒰 = {fᵢ : Uᵢ → U}<sub>i ∈ I</sub> of the site 𝒞, any descent datum in 𝒮 relative to 𝒰 is effective.”

**Sources:**

- [A. Vistoli, Notes on Grothendieck topologies, fibered categories and descent theory, arXiv:math/0412512](https://arxiv.org/abs/math/0412512)
- [G. Laumon and L. Moret-Bailly, Champs algébriques, Springer, 2000](https://doi.org/10.1007/978-3-540-24899-6)

### Exact categories and Quillen's Q-construction make higher K-theory functorial

**Remember:** Exact categories keep only short exact sequences, and Q-construction spans make higher K-theory functorial by design.

*True by definition.* Rank \#465. MSC 18F25 (Algebraic K-theory and L-theory (category-theoretic aspects)), 19D10. arXiv math.KT, math.CT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An exact category is an additive category equipped with a distinguished class of kernel-cokernel pairs (short exact sequences) closed under isomorphism, pushouts of admissible monics, and pullbacks of admissible epics. Quillen's category Q(P) has the same objects and morphisms given by isomorphism classes of spans M′ ↞ N ↣ M″.

**Problem.** Defining Kₙ(P) = π<sub>n+1</sub>(BQ(P), 0) yields higher algebraic K-groups that are automatically functorial in exact functors, apply directly to vector bundles and projective modules, and agree with the plus-construction.

**How the definition helps.** Axiomatizing short exact sequences directly removes the need for arbitrary kernels and cokernels (which vector bundles lack), while the Q-construction packages exact functors straight into functors of categories and maps of classifying spaces (our own). The deep work is Quillen's proof of the additivity, resolution, dévissage, and localization theorems via Theorem A and Theorem B (our own).

**Wikipedia:** [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory), [Exact category](https://en.wikipedia.org/wiki/Exact_category). It says: “The Q-construction gives the same results as the +-construction, but it applies in more general situations. Moreover, the definition is more direct in the sense that the K-groups, defined via the Q-construction are functorial by definition.”

**Sources:**

- Quillen, Higher Algebraic K-theory I (1973)
- Weibel, The K-book: An Introduction to Algebraic K-theory (2013)

### Stalks of an inverse image sheaf equal target stalks, making f⁻¹ exact

**Remember:** Inverse image f⁻¹G sheafifies colimits around f(U), so (f⁻¹G)x ≅ G{f(x)} and exactness follows stalkwise.

*True by definition.* Rank \#2452. MSC 18F20 (Presheaves and sheaves, stacks, descent conditions (category-theoretic aspects)), 54B40, 55N30. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let f : X → Y be a continuous map. A sheaf gives a set of sections for each open set, and sections that agree on overlaps glue in exactly one way. The stalk at a point is the set of germs: sections near the point, counted as equal when they agree near it. The direct image of a sheaf F on X is the sheaf f<sub>\*</sub>F on Y with (f<sub>\*</sub>F)(V) = F(f⁻¹(V)). The inverse image f⁻¹G of a sheaf G on Y is the sheaf associated with the presheaf that sends U to the direct limit of G(V) over the open sets V that contain f(U). The associated sheaf is the nearest sheaf to a presheaf, and it has the same stalks. Maps f⁻¹G → F are the same as maps G → f<sub>\*</sub>F.

**Problem.** For every point x of X, the stalk of f⁻¹G at x is the stalk of G at f(x). So f⁻¹ sends exact sequences of sheaves of abelian groups to exact sequences. The functor f<sub>\*</sub> is only left exact. For the map from X to a point, the inverse image of a set A is the constant sheaf with value A, and the direct image of F is the set F(X) of global sections.

**How the definition helps.** The definition of f⁻¹ uses the open sets around f(U). As U shrinks to x, these become the open sets around f(x), so the presheaf has the stalk of G at f(x). The associated sheaf has the same stalk. A sequence of sheaves is exact exactly when it is exact on all stalks, so f⁻¹ is exact. The work is the associated sheaf, and it is needed: for the map to a point, the presheaf gives the set A to every open set, and that is not a sheaf. The direct image is not exact, because for the map to a point it takes global sections (our own).

**Wikipedia:** [Inverse image functor](https://en.wikipedia.org/wiki/Inverse_image_functor), [Direct image functor](https://en.wikipedia.org/wiki/Direct_image_functor). It says: “While f⁻¹ is more complicated to define than f<sub>\*</sub>, the stalks are easier to compute: given a point x ∈ X, one has (f⁻¹𝒢)<sub>x</sub> ≅ 𝒢<sub>f(x)</sub>. f⁻¹ is an exact functor, as can be seen by the above calculation of the stalks.”

**Paper or page:** [Sheaves on Spaces, Lemma 6.21.5](https://stacks.math.columbia.edu/tag/008H), [Sheaves on Spaces, Lemma 6.21.8](https://stacks.math.columbia.edu/tag/008K), [Sheaves of Modules, Lemma 17.3.3](https://stacks.math.columbia.edu/tag/01AJ). It says: “Let x ∈ X. Let 𝒢 be a sheaf of sets on Y. There is a canonical bijection of stalks (f⁻¹𝒢)<sub>x</sub> = 𝒢<sub>f(x)</sub>.”

**Sources:**

- [B. Iversen, Cohomology of Sheaves, Universitext, Springer, 1986](https://doi.org/10.1007/978-3-642-82783-9)

### Locales replace points by frames of opens, proving Tychonoff without choice

**Remember:** Working directly with complete distributive frames of opens makes Tychonoff's theorem constructive without choice.

*Makes the theorem clean to state or prove.* Rank \#2604. MSC 18F70 (Frames and locales, pointfree topology, Stone duality), 06D22, 54D30. arXiv math.GN, math.LO. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A locale is compact if every directed family of opens whose join is the top open contains the top open. Products of locales are coproducts of their frames, built from opens and not from points.

**Problem.** Without the axiom of choice, a product of any family of compact locales is compact (Tychonoff's theorem).

**How the definition helps.** The product frame is presented by generators and relations, so compactness of the product is a question about opens, not points (our own). The constructive localic Tychonoff theorem, proved using preframes, answers it without the axiom of choice (our own).

**nLab:** [Tychonoff theorem for locales](https://ncatlab.org/nlab/show/Tychonoff+theorem+for+locales), [Tychonoff theorem](https://ncatlab.org/nlab/show/Tychonoff+theorem). It says: “even in constructive mathematics, a Cartesian product of locales is compact if each of the locales is compact. From that perspective, the statement equivalent to the axiom of choice is this: a product of locales is spatial”

**Sources:**

- [Peter Johnstone, Steven Vickers, Preframe presentations present, in: Category Theory (Como 1990), Lecture Notes in Mathematics 1488, Springer (1991) 193–212](https://doi.org/10.1007/BFb0084221)

### Étalé spaces as local homeomorphisms equate sheaves with section spaces

**Remember:** Viewing a sheaf as an étalé space (a local homeomorphism E → X) turns sheafification into taking continuous sections.

*Makes the theorem clean to state or prove.* Rank \#2601. MSC 18F05 (Local categories and functors), 18F20. arXiv math.CT, math.GN. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** An étalé space over a topological space X is a topological space E equipped with a local homeomorphism p: E → X, meaning every point of E has an open neighborhood mapped homeomorphically onto an open subset of X.

**Problem.** The category of sheaves of sets on X is equivalent to the category of étalé spaces over X, with a sheaf corresponding to the sheaf of continuous local sections of p.

**How the definition helps.** Gluing compatible continuous sections of a local homeomorphism is automatic because continuity is local and local sections are open maps, making the sheaf axiom hold for free (our own). Building the étalé space from stalks of a presheaf immediately constructs sheafification and reveals stalks as fibers (our own). The work lies in topologizing the disjoint union of stalks by basic open sets of germ sections (our own).

**Wikipedia:** [Local homeomorphism](https://en.wikipedia.org/wiki/Local_homeomorphism). It says: “If f:X→Y is a local homeomorphism, X is said to be an étale space over Y. Local homeomorphisms are used in the study of sheaves.”

**Sources:**

- Mac Lane &amp; Moerdijk, Sheaves in Geometry and Logic (1992)
- Godement, Topologie algébrique et théorie des faisceaux (1958)

### Waldhausen's S• construction makes short exact sequences add in K-theory

**Remember:** Building a simplicial category of cofibered flags encodes cofiber sequences so K-theory obeys additivity.

*Makes the theorem clean to state or prove.* Rank \#7452. MSC 18F25 (Algebraic K-theory and L-theory (category-theoretic aspects)), 18N45. arXiv math.KT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** In a Waldhausen category C, with cofibrations ↣ and weak equivalences, an n-simplex of S•C is a chain 0 ↣ A₁ ↣ ⋯ ↣ Aₙ with chosen quotients (our own). So a 2-simplex is a cofiber sequence A₁ ↣ A₂ ↠ A₂/A₁, and its three faces are A₂/A₁, A₂ and A₁ (our own). K(C) is the loop space of the realization of wS•C, the weak equivalences of S•C (our own).

**Problem.** Waldhausen K-theory gives a spectrum whose K₀ is the Grothendieck group. For a natural cofiber sequence of exact functors, the middle map on each K-group equals the sum of the outer maps.

**How the definition helps.** Each 2-simplex gives a path in the loop space from the middle class to the sum of the outer classes, which is the Grothendieck relation in K₀ (our own). Iterating S• gives the spectrum, and Waldhausen’s additivity theorem gives the induced-map identity in every degree (our own).

**nLab:** [Waldhausen S-construction](https://ncatlab.org/nlab/show/Waldhausen+S-construction), [Quillen Q-construction](https://ncatlab.org/nlab/show/Quillen+Q-construction), [algebraic K-theory](https://ncatlab.org/nlab/show/algebraic+K-theory), [Grothendieck group](https://ncatlab.org/nlab/show/Grothendieck+group). It says: “The difference is that it imposes additivity over all cofiber sequences, not just over direct sums”

**Sources:**

- [Friedhelm Waldhausen, Algebraic K-theory of spaces, Lecture Notes in Math. 1126, Springer (1985) 318–419](https://doi.org/10.1007/BFb0074449)
- [Daniel Quillen, Higher algebraic K-theory I, Lecture Notes in Math. 341, Springer (1973) 85–147](https://doi.org/10.1007/BFb0067053)

### Sober spaces equate continuous maps with frame homomorphisms of open sets

**Remember:** Sobriety forces every point of a frame to come from a unique point of Y, making maps X → Y match frame maps O(Y) → O(X).

*True by definition.* Rank \#4028. MSC 18F70 (Frames and locales, pointfree topology, Stone duality), 06D22. arXiv math.GN, math.CT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A frame homomorphism is a map between lattices of open sets that preserves arbitrary joins and finite meets (our own). A space X is sober if every frame homomorphism from its opens to the two truth values comes from exactly one point x. The point x gives the homomorphism that sends an open to true exactly when it contains x.

**Problem.** Write O(X) for the frame of opens of a space X. If Y is sober, every frame homomorphism h : O(Y) → O(X) is the inverse-image map of exactly one continuous map X → Y.

**How the definition helps.** For each x in X, the rule that sends V to the truth of x ∈ h(V) is a frame homomorphism from O(Y) to the truth values (our own). Sobriety supplies its unique point f(x), giving f⁻¹(V) = h(V) for every open V (our own). This proves continuity and uniqueness (our own).

**nLab:** [sober topological space](https://ncatlab.org/nlab/show/sober+topological+space). It says: “It means that continuous functions between sober topological spaces are entirely determined by their inverse image functions on the frames of opens, disregarding the underlying sets of points.”

**Sources:**

- [Peter T. Johnstone, Stone Spaces, Cambridge Studies in Advanced Mathematics 3, Cambridge University Press (1982; paperback 1986), Section II.1](https://openlibrary.org/isbn/9780521337793)
- [The Stacks Project, Section 5.8 (Tag 004U), Irreducible components](https://stacks.math.columbia.edu/tag/004U)

### Points as geometric morphisms make stalks preserve finite limits and colimits

**Remember:** A topos point is a geometric morphism Set → E, so its stalk p\* is a lex left adjoint preserving finite limits and colimits.

*True by definition.* Rank \#3477. MSC 18F10 (Grothendieck topologies and Grothendieck topoi), 18F20. arXiv math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A point of a topos E is a geometric morphism from Set to E. Its stalk functor is the inverse image p\* : E → Set, which by definition is a left adjoint that preserves finite limits.

**Problem.** At any point of a Grothendieck topos, the stalk functor preserves finite limits and all small colimits.

**How the definition helps.** Finite limits are preserved by definition, and every left adjoint preserves all small colimits (our own). The work moves to showing that taking germs at a point of a space gives such a point (our own). There, filtered colimits of sets commute with finite limits, and skyscraper sheaves give the right adjoint (our own).

**nLab:** [geometric morphism](https://ncatlab.org/nlab/show/geometric+morphism), [point of a topos](https://ncatlab.org/nlab/show/point+of+a+topos). It says: “such that the left adjoint f\*: F → E preserves finite limits.”

**Sources:**

- [Saunders Mac Lane and Ieke Moerdijk, Sheaves in Geometry and Logic, Springer (1992; Universitext printing 1994)](https://doi.org/10.1007/978-1-4612-0927-0)

### Defining abelian gerbes as BG-torsors makes H² classify them by definition

**Remember:** A G-banded gerbe is a BG-torsor and H²(X, G) is maps X → BBG, making gerbe classification by H² a tautology.

*True by definition.* Rank \#6029. MSC 18F20 (Presheaves and sheaves, stacks, descent conditions (category-theoretic aspects)), 55N30, 53C08. arXiv math.AG, math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a sheaf G of abelian groups, 𝐁G denotes the stack of G-torsors, which is a group stack because G is abelian (our own). A G-banded gerbe over X is a torsor for 𝐁G, so locally it looks like 𝐁G acting on itself by translation (our own). The group H²(X,G) is defined as the homotopy classes of maps X → 𝐁𝐁G.

**Problem.** G-banded gerbes over X are classified by H²(X,G). When G is the sheaf of smooth U(1)-valued functions on a paracompact smooth manifold X, this group is H³(X,ℤ).

**How the definition helps.** A torsor for the group stack 𝐁G over X is classified by a map X → 𝐁𝐁G (our own). Homotopy classes of maps X → 𝐁𝐁G are by definition H²(X,G), so the classification is a tautology. On a paracompact smooth manifold, the sheaf of smooth real functions is acyclic, so the exponential sequence gives H²(X,U(1)) ≅ H³(X,ℤ) (our own).

**nLab:** [gerbe (general idea)](https://ncatlab.org/nlab/show/gerbe+%28general+idea%29). It says: “Moreover, since cohomology on X with values in 𝐁𝐁G is nothing but the hom-set H²(X,G) = Ho(X, 𝐁𝐁G) in the homotopy category of our generalized spaces, it is a tautology that these G-gerbes are classified by H²(X,G).”

**Sources:**

- [I. Moerdijk, Introduction to the language of stacks and gerbes, 2002, arXiv:math/0212266](https://arxiv.org/abs/math/0212266)
- [L. Breen, Notes on 1- and 2-gerbes, 2006, arXiv:math/0611317](https://arxiv.org/abs/math/0611317)

### Convenient categories of spaces make geometric realization preserve products

**Remember:** Compactly generated spaces form a cartesian closed category where geometric realization preserves products.

*Makes the theorem clean to state or prove.* Rank \#1738. MSC 18F60 (Categories of topological spaces and continuous mappings), 55U10, 54D50. arXiv math.GN, math.AT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A convenient category of spaces is a full subcategory of Top that contains all CW complexes, has all small limits and colimits, and is cartesian closed. Cartesian closed means X × − has a right adjoint, the mapping space, so products preserve colimits in each variable.

**Problem.** Geometric realization into a convenient category of spaces preserves finite products, using products in that category.

**How the definition helps.** Every realization is a colimit of simplices, and products preserve colimits in each variable, so the claim reduces to a product of two simplices (our own). The standard triangulation identifies that product with the realization of the simplicial product (our own).

**nLab:** [geometric realization](https://ncatlab.org/nlab/show/geometric+realization), [convenient category of topological spaces](https://ncatlab.org/nlab/show/convenient+category+of+topological+spaces). It says: “That geometric realization preserves products is sensitive to whether we think of it as valued in Top or in a convenient category Space. In particular, the proof uses cartesian closure of Space in an essential way”

**Sources:**

- [Rudolf Fritsch, Renzo A. Piccinini, Cellular structures in topology, Cambridge University Press 1990](https://doi.org/10.1017/CBO9780511983948)

### Defining K₀ of a triangulated category via triangles makes shifts negate classes

**Remember:** Imposing \[B\] = \[A\] + \[C\] on distinguished triangles turns A → 0 → ΣA into \[ΣA\] = −\[A\], so every class is one object.

*True by definition.* Rank \#9756. MSC 18F25 (Algebraic K-theory and L-theory (category-theoretic aspects)), 18G80. arXiv math.KT, math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For an essentially small triangulated category, K₀ has one abelian group generator per isomorphism class of objects. Impose \[B\] = \[A\] + \[C\] for every distinguished triangle A → B → C → ΣA.

**Problem.** In K₀ of a triangulated category, \[ΣA\] = −\[A\] for every object A. Hence every element is the class of a single object, since \[A\] − \[B\] = \[A ⊕ ΣB\].

**How the definition helps.** The zero triangle gives \[0\] = 0, and the triangle A → 0 → ΣA gives \[ΣA\] = −\[A\]. Split triangles give \[A ⊕ B\] = \[A\] + \[B\], so shifts and sums realize every integer combination (our own).

**nLab:** [Grothendieck group](https://ncatlab.org/nlab/show/Grothendieck+group). It says: “\[A\] + \[Σ A\] = 0”

**Sources:** none listed.

### Universally effective-epimorphic sieves make the canonical topology finest

**Remember:** A canonical cover is a sieve whose pullbacks make every representable a sheaf, yielding the finest subcanonical topology.

*True by definition.* Rank \#4293. MSC 18F10 (Grothendieck topologies and Grothendieck topoi). arXiv math.CT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A topology is subcanonical when every representable presheaf Hom(−,X) is a sheaf. In the canonical topology, a sieve covers exactly when every representable presheaf is a sheaf for it and for each of its pullbacks.

**Problem.** The canonical topology is the finest Grothendieck topology in which every representable presheaf is a sheaf.

**How the definition helps.** Every cover of a subcanonical topology passes this test, because its pullbacks are again covers and representables are sheaves for them (our own). The work moves to proving that the test sieves form a topology, mainly the local character rule (our own).

**nLab:** [canonical topology](https://ncatlab.org/nlab/show/canonical+topology). It says: “a sieve R is a covering for the canonical topology iff every representable functor is a sheaf for every pullback of R.”

**Sources:** none listed.

### Scissor congruence defines the Grothendieck ring of varieties for motivic invariants

**Remember:** Imposing \[X\] = \[Z\] + \[X\\Z\] and \[X × Y\] = \[X\]\[Y\] makes every additive multiplicative variety invariant factor through K₀(Var).

*True by definition.* Rank \#9986. MSC 18F30 (Grothendieck groups (category-theoretic aspects)), 14E18. arXiv math.AG, math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The Grothendieck ring of algebraic varieties K₀(Var<sub>k</sub>) is the free abelian group on isomorphism classes of varieties over k modulo the scissor relations \[X\] = \[Z\] + \[X \\ Z\] for closed subvarieties Z ⊂ X, with multiplication \[X\]·\[Y\] = \[X × Y\].

**Problem.** Every additive and multiplicative geometric invariant—such as Euler characteristic with compact support, Hodge polynomials, or point counts over finite fields—factors uniquely as a ring homomorphism out of K₀(Var<sub>k</sub>), which also serves as the value ring for motivic integration.

**How the definition helps.** Building scissor congruence and product multiplicativity straight into the ring presentation makes the universal factorization property immediate (our own). The hard work in birational geometry is computing relations in K₀(Var<sub>k</sub>), such as Kontsevich's motivic change-of-variables formula and Borisov's proof that the class of the affine line is a zero-divisor (our own).

**Wikipedia:** [Motivic integration](https://en.wikipedia.org/wiki/Motivic_integration). It says: “Roughly speaking, motivic integration assigns to subsets of the arc space of an algebraic variety, a volume living in the Grothendieck ring of algebraic varieties.”

**Sources:**

- Kontsevich, Motivic integration lecture at Orsay (1995)
- Chambert-Loir, Nicaise &amp; Sebag, Motivic Integration (2018)

### Diffeological spaces via plots make smooth spaces complete and cartesian closed

**Remember:** Declaring smooth maps from open sets of ℝⁿ (plots) embeds manifolds into a complete, cocomplete, cartesian closed quasitopos.

*Makes the theorem clean to state or prove.* Rank \#9344. MSC 18F15 (Abstract manifolds and fiber bundles (category-theoretic aspects)), 58A05. arXiv math.DG, math.CT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A diffeological space is a set X equipped with a family of maps (plots) from open subsets of ℝⁿ to X containing all constants, closed under smooth reparametrization, and satisfying a local gluing axiom. A map between diffeological spaces is smooth if it carries plots to plots.

**Problem.** Smooth manifolds embed fully faithfully into the category of diffeological spaces, which is complete, cocomplete, and cartesian closed—giving natural smooth structures to arbitrary quotients, subspaces, and mapping spaces.

**How the definition helps.** Replacing local Euclidean charts by smooth probes (plots) into X lets limits, colimits, and function spaces inherit plots directly by pullback, pushforward, and currying without needing local models (our own). Checking the three plot axioms then proves cartesian closure and completeness in a few lines (our own). The subtle work is proving that smooth manifolds embed fully faithfully and analyzing when the induced D-topology matches classical topologies (our own).

**Wikipedia:** [Diffeology](https://en.wikipedia.org/wiki/Diffeology). It says: “The category 𝖣𝖿𝗅𝗀 is closed under many categorical operations: for instance, it is Cartesian closed, complete and cocomplete, and more generally it is a quasitopos.”

**Sources:**

- Iglesias-Zemmour, Diffeology (2013)
- Souriau, Groupes différentiels (1980)

### Representing sublocales by nuclei makes arbitrary joins pointwise meets

**Remember:** Sublocales correspond contravariantly to inflationary, idempotent, meet-preserving nuclei, so joins become pointwise meets.

*True by definition. Confidence: medium.* Rank \#8747. MSC 18F70 (Frames and locales, pointfree topology, Stone duality), 06D22. arXiv math.CT, math.GN. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Sublocales of a frame correspond to nuclei, the inflationary, idempotent maps that preserve finite meets, with a larger sublocale for a smaller nucleus.

**Problem.** The nucleus of the join of a family of sublocales is the pointwise meet of their nuclei.

**How the definition helps.** Reversal of order reduces the join to a meet of nuclei (our own). Their pointwise meet j is inflationary and preserves finite meets (our own). For each i, j(j(a)) ≤ jᵢ(jᵢ(a)) = jᵢ(a), so inflationarity gives idempotence (our own).

**nLab:** [nucleus](https://ncatlab.org/nlab/show/nucleus), [sublocale](https://ncatlab.org/nlab/show/sublocale). It says: “we define a sublocale of L to be a quotient frame of L, which corresponds to a nucleus on L as above.”

**Sources:**

- [Jorge Picado and Aleš Pultr, Frames and Locales, Chapter III, Birkhäuser (2012)](https://doi.org/10.1007/978-3-0348-0154-6)

### Quantales as monoids in Sup generalize locales to noncommutative topologies

**Remember:** A quantale is a monoid in Sup (sup-preserving product), extending frames to noncommutative C\*-algebras and linear logic.

*Makes the theorem clean to state or prove.* Rank \#11980. MSC 18F75 (Quantales), 06F07. arXiv math.CT, math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A unital quantale is a complete join-semilattice equipped with an associative unital multiplication that distributes over arbitrary joins in both variables; equivalently, it is a monoid object in the monoidal category Sup of complete lattices and join-preserving maps.

**Problem.** Quantales unify frames (commutative idempotent quantales), closed-ideal lattices of noncommutative C\*-algebras, and phase-space models of linear logic, providing a noncommutative pointfree spectrum.

**How the definition helps.** Replacing the finite meet of a frame by a general join-preserving multiplication keeps residuation (internal homs via adjoints to multiplication) automatic by the adjoint functor theorem for complete lattices, while dropping commutativity and idempotence (our own). The work lies in reconstructing C\*-algebras from their Max-spectra of closed right ideals (Mulvey–Pelletier) (our own).

**Wikipedia:** [Quantale](https://en.wikipedia.org/wiki/Quantale). It says: “In mathematics, quantales are certain partially ordered algebraic structures that generalize locales (point free topologies) as well as various multiplicative lattices of ideals from ring theory and functional analysis (C\*-algebras, von Neumann algebras). A unital quantale may be defined equivalently as a monoid in the category Sup of complete join-semilattices.”

**Sources:**

- Mulvey, &amp; (Supplemento ai Rendiconti del Circolo Matematico di Palermo, 1986)
- Rosenthal, Quantales and Their Applications (1990)

### Hypercoverings let Čech cohomology compute sheaf cohomology on general sites

**Remember:** Refining covers simplicially at every overlap makes the colimit of Čech cohomology match true sheaf cohomology.

*Makes the theorem clean to state or prove.* Rank \#11138. MSC 18F10 (Grothendieck topologies and Grothendieck topoi), 18G40, 14F20. arXiv math.AG, math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A hypercovering of U is a simplicial presheaf over U whose levels are coproducts of representables, with one covering condition. The 0-simplices cover U. For every n ≥ 1, the map from n-simplices to compatible families of boundary faces is locally surjective.

**Problem.** Let a site have fibre products and binary products, and fix an object U and an abelian sheaf. The sheaf cohomology of U is the colimit of Čech cohomology over its hypercoverings.

**How the definition helps.** Ordinary Čech covers refine only U, so they can miss classes in degree two and higher (our own). A hypercovering also refines every overlap (our own). Verdier’s hypercovering theorem identifies the colimit of Čech cohomology over hypercoverings, up to simplicial homotopy, with sheaf cohomology.

**Wikipedia:** [Hypercovering](https://en.wikipedia.org/wiki/Hypercovering). It says: “The original definition given for étale cohomology by Jean-Louis Verdier in SGA4, Expose V, Sec. 7, Thm. 7.4.1, to compute sheaf cohomology in arbitrary Grothendieck topologies.”

**Paper or page:** [Stacks Project, Hypercovering, Proposition 25.10.2](https://stacks.math.columbia.edu/tag/09VZ). It says: “In other words, modulo set theoretical issues, the cohomology groups of ℱ on 𝒞 are the colimit of the Čech cohomology groups of ℱ over all hypercoverings.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 09VZ (Hypercovering, Proposition 25.10.2)](https://stacks.math.columbia.edu/tag/09VZ)

### The Kock–Lawvere axiom makes the tangent bundle simply a function space

**Remember:** Requiring every map from square-zero infinitesimals D to be uniquely affine makes the tangent bundle just M<sup>D</sup>.

*True by definition.* Rank \#9324. MSC 18F40 (Synthetic differential geometry, tangent categories, differential categories), 58A03. arXiv math.CT, math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Kock–Lawvere axiom says every map from the infinitesimals D = {ε ∈ R ∣ ε² = 0} to the line R is uniquely affine. That is, (a,b) ↦ (ε ↦ a + εb) is an isomorphism R × R → Rᴰ. The tangent bundle of X is the space Xᴰ of infinitesimal paths, mapped to X by evaluation at zero.

**Problem.** Under the Kock–Lawvere axiom, every g : D → R has the form g(ε) = g(0) + εd for exactly one d in R. So the tangent bundle Rᴰ of the line is R × R, and evaluation at zero is the first projection.

**How the definition helps.** The axiom gives each g a unique constant a and slope b, and evaluation at zero picks out a = g(0) (our own). Applied to the restriction of a function f : R → R to D, the slope b defines f′(0) (our own). The same isomorphism R × R → Rᴰ turns evaluation at zero into the first projection (our own).

**nLab:** [Kock-Lawvere axiom](https://ncatlab.org/nlab/show/Kock-Lawvere+axiom), [synthetic differential geometry](https://ncatlab.org/nlab/show/synthetic+differential+geometry). It says: “This linearity condition is what in synthetic differential geometry allows to identify the tangent bundle T X → X of a space X with its fiberwise linearity by simply the internal hom object X<sup>D</sup> → X.”

**Sources:**

- [Anders Kock, A simple axiomatics for differentiation, Mathematica Scandinavica 40 (1977) 183–193](https://doi.org/10.7146/math.scand.a-11687)

### Derived categories invert quasi-isomorphisms so homology factors cleanly

**Remember:** Formally inverting all quasi-isomorphisms makes D(A) the universal home where homology and derived functors live.

*True by definition. Confidence: medium.* Rank \#724. MSC 18G80 (Derived categories, triangulated categories), 18E35. arXiv math.KT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The derived category is obtained from chain complexes by making every quasi-isomorphism invertible, a quasi-isomorphism being a chain map that is an isomorphism on all homology groups. By its universal property, every functor that already sends quasi-isomorphisms to isomorphisms factors uniquely through it.

**Problem.** Each homology functor on chain complexes factors uniquely through the derived category.

**How the definition helps.** Homology sends quasi-isomorphisms to isomorphisms by the definition of quasi-isomorphism, so the universal property gives the factorization (our own). If the derived category is built from projective resolutions instead, one must first prove that it is this localization (our own).

**nLab:** [derived category](https://ncatlab.org/nlab/show/derived+category). It says: “the quasi-isomorphisms of chain complexes become true isomorphisms and that D(A) is universal with respect to this property.”

**Sources:**

- [Jean-Louis Verdier, Des catégories dérivées des catégories abéliennes, Astérisque 239](https://doi.org/10.24033/ast.364)

### Universal δ-functors characterize derived functors without choosing resolutions

**Remember:** Axiomatizing derived functors by effaceability and universality extends natural maps uniquely without resolutions.

*True by definition. Confidence: medium.* Rank \#1327. MSC 18G10 (Resolutions; derived functors (category-theoretic aspects)). arXiv math.KT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A universal cohomological δ-functor T extending F has T⁰ = F and natural connecting maps giving long exact sequences for short exact sequences. For every cohomological δ-functor S, every natural map F → S⁰ extends uniquely to a morphism T → S respecting connecting maps (our own).

**Problem.** Between abelian categories, a natural map between left exact additive functors extends uniquely to their right derived δ-functors when the source has enough injectives.

**How the definition helps.** Under this definition, the extension is the universal property applied to the degree-zero map (our own). The work goes into proving that the resolution construction is universal, using embeddings into injectives (our own).

**Paper or page:** [Stacks Project, Homology, Lemma 12.12.4](https://stacks.math.columbia.edu/tag/010T). It says: “Then F is a universal δ-functor.”

**Sources:**

- [Alexander Grothendieck, Sur quelques points d’algèbre homologique, I (1957)](https://doi.org/10.2748/tmj/1178244839)

### Exact couples generate spectral sequences with d² = 0 automatic on every page

**Remember:** Iterating derived exact couples (D, E) automatically enforces d² = 0 on every page of a spectral sequence.

*True by definition.* Rank \#1362. MSC 18G40 (Spectral sequences, hypercohomology), 55T05. arXiv math.KT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An exact couple is a triangle of maps i : A → A, j : A → E and k : E → A, exact at each corner: each image is the kernel of the next map. Its differential on E is d = j ∘ k.

**Problem.** The differential d = j ∘ k of an exact couple squares to zero. Hence each differential in the spectral sequence of a filtered complex, which comes from an exact couple, squares to zero.

**How the definition helps.** The square d ∘ d = j ∘ (k ∘ j) ∘ k contains k ∘ j, which is zero because the image of j is the kernel of k (our own). The derived couple is again exact, so the same argument works on every page (our own).

**Paper or page:** [Stacks Project, Homology, Lemma 12.21.2](https://stacks.math.columbia.edu/tag/011R). It says: “d = g ∘ f : E → E so that d ∘ d = 0”

**Sources:** none listed.

### Quotienting by chain homotopy turns cone triangles into a triangulated category

**Remember:** Passing to homotopy classes of chain maps K(A) contracts Cone(id) to zero so cone triangles obey Verdier's axioms.

*Rules out counterexamples.* Rank \#1852. MSC 18G35 (Chain complexes (category-theoretic aspects), dg categories), 18G80. arXiv math.CT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The homotopy category K(A) has chain complexes as objects and chain maps up to chain homotopy as morphisms. So a contractible complex, one whose identity is null-homotopic, becomes zero in K(A). The distinguished triangles of K(A) are those isomorphic to a cone triangle X → Y → C(f) → X\[1\] of a chain map f.

**Problem.** For every additive category A, the homotopy category K(A) with cone triangles is a triangulated category, meaning these triangles satisfy Verdier's axioms. In the category of complexes this fails: for a nonzero complex X, the required triangle X → X → 0 → X\[1\] is not a cone triangle.

**How the definition helps.** The cone of an identity map is contractible, so in K(A) it is isomorphic to 0 and the required triangle X → X → 0 → X\[1\] becomes distinguished. Among plain complexes that cone stays nonzero, so this triangle is not a cone triangle. The rest of the proof checks rotation and the octahedral axiom.

**Wikipedia:** [Homotopy category of chain complexes](https://en.wikipedia.org/wiki/Homotopy_category_of_chain_complexes). It says: “is not distinguished since the cone of the identity map is not isomorphic to the complex 0 (however, the zero map C(id) → 0 is a homotopy equivalence, so that this triangle is distinguished in K(A)).”

**Paper or page:** [Derived](https://stacks.math.columbia.edu/tag/014S). It says: “Let 𝒜 be an additive category. The category K(𝒜) of complexes up to homotopy with its natural translation functors and distinguished triangles as defined above is a triangulated category.”

**Sources:** none listed.

### t-structure axioms make truncation adjoint to inclusion and extract an abelian heart

**Remember:** Splitting a triangulated category into orthogonal aisles D<sup>≤0</sup> and D<sup>≥0</sup> gives truncations and a heart.

*True by definition. Confidence: medium.* Rank \#2521. MSC 18G80 (Derived categories, triangulated categories), 18A40. arXiv math.KT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A t-structure on a triangulated category is a pair of full isomorphism-closed subcategories L and H with L\[1\] ⊆ L and H\[−1\] ⊆ H (our own formulation). No nonzero map goes from an object of L to an object of H (our own formulation). Each object X sits in a triangle Lₓ → X → Hₓ → Lₓ\[1\] with a low part Lₓ in L and a high part Hₓ in H (our own formulation).

**Problem.** In a t-structure, taking the low part is right adjoint to the inclusion of low objects.

**How the definition helps.** For A in L, the maps from A to Hₓ and to Hₓ\[−1\] vanish, because H\[−1\] ⊆ H (our own). The long exact Hom sequence then gives Hom(A, Lₓ) ≅ Hom(A, X), naturally in A, so X ↦ Lₓ is the right adjoint (our own).

**nLab:** [t-structure](https://ncatlab.org/nlab/show/t-structure). It says: “For all objects X ∈ C there is a fiber sequence”

**Sources:** none listed.

### Yoneda extension classes define Ext in abelian categories without projectives

**Remember:** Defining Extⁿ(A, B) via n-fold exact sequences works in any abelian category without projectives or injectives.

*Makes the theorem clean to state or prove.* Rank \#2839. MSC 18G15 (Ext and Tor, generalizations, Künneth formula (category-theoretic aspects)). arXiv math.CT, math.RA. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For n ≥ 1, an element of Yoneda Extⁿ(A,B) is an exact sequence 0 → B → E₁ → ⋯ → Eₙ → A → 0 (our own). Two sequences are identified when a zigzag of chain maps fixing A and B joins them, and Baer sum is the addition (our own). The definition uses only exact sequences, never projectives or injectives.

**Problem.** In any essentially small abelian category, Yoneda Ext groups exist, and Ext¹(A,B) classifies extensions of A by B with split extensions representing zero. With enough projectives or injectives, these groups agree with Ext computed by resolutions.

**How the definition helps.** The definition needs only exact sequences and their maps, so it applies without resolutions, and the split extension is the zero class (our own). The Yoneda comparison theorem identifies these groups with resolution Ext when enough projectives or injectives exist.

**Wikipedia:** [Ext functor](https://en.wikipedia.org/wiki/Ext_functor). It says: “for objects A and B in any abelian category C; this agrees with the definition in terms of resolutions if C has enough projectives or enough injectives.”

**Sources:**

- [R. Baer, Erweiterung von Gruppen und ihren Isomorphismen, Mathematische Zeitschrift 38 (1934) 375–416](https://doi.org/10.1007/BF01170643)

### Derived tensor products yield a Künneth spectral sequence over any ring

**Remember:** Resolving a factor to form M ⊗<sup>L</sup> N defines Tor and generates the Künneth spectral sequence over arbitrary rings.

*Makes the theorem clean to state or prove.* Rank \#1744. MSC 18G15 (Ext and Tor, generalizations, Künneth formula (category-theoretic aspects)), 18G40, 55U25. arXiv math.AC, math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The derived tensor product K ⊗ᴸ L is the tensor product taken after replacing K by a flat resolution (our own). That is, choose a quasi-isomorphism P → K from a bounded-above complex P of flat modules, and set K ⊗ᴸ L = P ⊗ L (our own). A quasi-isomorphism is a chain map that induces isomorphisms on cohomology (our own).

**Problem.** For bounded complexes K and L of right and left modules over any ring, the Künneth spectral sequence with E₂ᵖᑫ = ⊕ᵢ₊ⱼ₌q Tor₋ₚ(HⁱK, HʲL) converges to Hᵖ⁺ᑫ(K ⊗ᴸ L). Over a principal ideal domain, only two columns can be nonzero, and they give the Künneth short exact sequence.

**How the definition helps.** Because K ⊗ᴸ L already contains the resolution, the spectral sequence of P ⊗ L works for arbitrary bounded inputs (our own). Over a principal ideal domain, Torₖ = 0 for k ≥ 2, so at most two columns survive and give the short exact sequence (our own).

**Wikipedia:** [Künneth theorem](https://en.wikipedia.org/wiki/K%C3%BCnneth_theorem). It says: “The freeness of the chain modules means that in this geometric case it is not necessary to use any hyperhomology or total derived tensor product.”

**Paper or page:** [More Algebra, Lemma 15.64.4.](https://stacks.math.columbia.edu/tag/0H7Z). It says: “Let R be a ring. Let K and L be objects of Dᵇ(R). There exists a bigraded bounded spectral sequence”

**Sources:** none listed.

### Filtering the Čech–de Rham double complex equates de Rham and Čech cohomology

**Remember:** A double complex yields two spectral sequences converging to Tot; on a good cover one gives de Rham and the other Čech.

*True by definition.* Rank \#320. MSC 18G40 (Spectral sequences, hypercohomology), 58A12, 55N05. arXiv math.AT, math.DG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A double complex is a grid of abelian groups K<sup>p,q</sup> with maps d′ : K<sup>p,q</sup> → K<sup>p+1,q</sup> and d″ : K<sup>p,q</sup> → K<sup>p,q+1</sup> such that d′ ∘ d′ = 0, d″ ∘ d″ = 0 and d′ ∘ d″ = d″ ∘ d′. Its total complex Tot has in degree n the sum of the K<sup>p,q</sup> with p + q = n, with differential d′ + (−1)<sup>p</sup> d″. Filtering Tot by p, or by q, gives two spectral sequences. The second page of one is the cohomology for d″ and then for d′. The other uses the opposite order. If K<sup>p,q</sup> = 0 unless p ≥ 0 and q ≥ 0, both converge to the cohomology of Tot: each final page lists the successive quotients of a finite chain of subgroups of Hⁿ(Tot).

**Problem.** Let M be a smooth manifold with an open cover U whose nonempty finite intersections are all contractible. Let K<sup>p,q</sup> be the product, over the intersections of p + 1 sets of U, of the spaces of differential q-forms on them. Let d′ be the alternating sum of restrictions and d″ the exterior derivative. Then one second page is the de Rham cohomology of M, in the column p = 0. The other is the Čech cohomology of U with real coefficients, in the row q = 0. So the two are isomorphic in each degree.

**How the definition helps.** Each spectral sequence collapses for its own reason. For fixed q, the row of q-forms is exact except at p = 0, where the kernel of d′ is the q-forms on M. A partition of unity proves this. For fixed p, the column is exact except at q = 0, where the kernel of d″ is the locally constant functions, one real number for each intersection. The Poincaré lemma, with homotopy invariance for contractible sets, proves this, and these numbers form the Čech complex. A page with one row or one column has no later nonzero differential, so both second pages are the cohomology of Tot (our own account, after Bott and Tu). The work is in these two lemmas.

**Wikipedia:** [Čech cohomology](https://en.wikipedia.org/wiki/%C4%8Cech_cohomology). It says: “If X is a differentiable manifold and the cover 𝒰 of X is a "good cover" (i.e. all the sets U<sub>α</sub> are contractible to a point, and all finite intersections of sets in 𝒰 are either empty or contractible to a point), then Ȟ<sup>\*</sup>(𝒰;ℝ) is isomorphic to the de Rham cohomology.”

**Paper or page:** [Homological Algebra, Lemma 12.25.3](https://stacks.math.columbia.edu/tag/0132), [Homological Algebra, Lemma 12.25.1](https://stacks.math.columbia.edu/tag/0130). It says: “Assume that for every n ∈ 𝐙 there are only finitely many nonzero K<sup>p,q</sup> with p + q = n. Then … the spectral sequences (′E<sub>r</sub>, ′d<sub>r</sub>)<sub>r ≥ 0</sub> and (″E<sub>r</sub>, ″d<sub>r</sub>)<sub>r ≥ 0</sub> converge to H<sup>\*</sup>(Tot(K<sup>•,•</sup>))”

**Sources:**

- [Raoul Bott and Loring W. Tu, Differential Forms in Algebraic Topology, Graduate Texts in Mathematics, Springer (1982)](https://doi.org/10.1007/978-1-4757-3951-0)
- [André Weil, Sur les théorèmes de de Rham, Commentarii Mathematici Helvetici 26 (1952) 119–145](https://doi.org/10.1007/BF02564296)

### Mapping cones turn testing quasi-isomorphisms into one acyclicity check

**Remember:** The mapping cone C(f) fits into a triangle whose connecting map is H(f), so f is a quasi-isomorphism iff C(f) is acyclic.

*Makes the theorem clean to state or prove.* Rank \#1378. MSC 18G35 (Chain complexes (category-theoretic aspects), dg categories), 18G80. arXiv math.CT, math.KT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The mapping cone C(f) of a chain map f : A → B between cochain complexes glues a shifted copy of A onto B (our own). In degree n it is Aⁿ⁺¹ ⊕ Bⁿ, with differential (a, b) ↦ (−da, f(a) + db) (our own).

**Problem.** A quasi-isomorphism is a chain map that induces isomorphisms on all cohomology. A chain map f between complexes over an abelian category is a quasi-isomorphism exactly when its mapping cone has all cohomology zero.

**How the definition helps.** The cone fits in a short exact sequence 0 → B → C(f) → A\[1\] → 0 whose connecting map is H(f) up to sign (our own). In its long exact sequence, Hⁿ(C(f)) sits between the cokernel of Hⁿ(f) and the kernel of Hⁿ⁺¹(f). So every Hⁿ(C(f)) is zero exactly when every Hⁿ(f) is an isomorphism. The only real work is the sign check that the connecting map is H(f).

**nLab:** [quasi-isomorphism](https://ncatlab.org/nlab/show/quasi-isomorphism). It says: “A chain map f• : C• → D• is a quasi-isomorphism precisely if its mapping cone cone(f)• ∈ Ch•(𝒜) has all trivial chain homology groups.”

**Wikipedia:** [Mapping cone (homological algebra)](https://en.wikipedia.org/wiki/Mapping_cone_%28homological_algebra%29). It says: “The main use of the cone is to identify quasi-isomorphisms: if the cone is acyclic, then the map is a quasi-isomorphism.”

**Sources:**

- [C. A. Weibel, An Introduction to Homological Algebra, Cambridge University Press (1994)](https://doi.org/10.1017/CBO9781139644136)

### Comparison theorem: maps lift across projective resolutions uniquely up to homotopy

**Remember:** Lifting a map across projective resolutions is unique up to homotopy, making derived functors independent.

*True by definition.* Rank \#3330. MSC 18G10 (Resolutions; derived functors (category-theoretic aspects)), 18G05, 16E05. arXiv math.KT, math.AC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A module P is projective if every map from P to the target of a surjection lifts through the surjection: for g : B → C onto and u : P → C there is v : P → B with gv = u. Free modules are projective. A projective resolution of a module M is an exact sequence … → P₂ → P₁ → P₀ → M → 0 in which every Pₙ is projective. Exact means that at each place the image of the map coming in equals the kernel of the map going out.

**Problem.** The comparison theorem. Let … → P₁ → P₀ → M → 0 be a projective resolution, and let … → Q₁ → Q₀ → N → 0 be any exact sequence. Then every module map M → N lifts to a chain map: maps fₙ : Pₙ → Qₙ that commute with the maps of the two sequences. Any two lifts differ by ∂h + h∂ for some maps hₙ : Pₙ → Qₙ₊₁, where ∂ stands for the maps of the sequences. So two projective resolutions of M are chain homotopy equivalent. For an additive functor F, the homology of … → F(P₁) → F(P₀) → 0 then does not depend on the resolution. For F = − ⊗ A it is Torₙ(M, A).

**How the definition helps.** The two halves of the definition work on different sides: projective on the source, exact on the target. Build fₙ by induction. The map P₀ → M → N lifts through the surjection Q₀ → N. Given fₙ₋₁, the composite fₙ₋₁∂ : Pₙ → Qₙ₋₁ lands in the kernel of ∂, because ∂fₙ₋₁∂ = fₙ₋₂∂∂ = 0. By exactness Qₙ maps onto this kernel, so fₙ₋₁∂ lifts to fₙ (our own account). The maps hₙ come in the same way. The Stacks Project lemma is the general form, numbered upwards. 'Projective' is needed: ℤ/2 is a resolution of itself with one term, and it gives zero in degree 1 after − ⊗ ℤ/2. The free resolution 0 → ℤ → ℤ → ℤ/2 → 0 gives Tor₁(ℤ/2, ℤ/2) = ℤ/2.

**Paper or page:** [Derived Categories, Lemma 13.19.6](https://stacks.math.columbia.edu/tag/0649), [Derived Categories, Lemma 13.19.7](https://stacks.math.columbia.edu/tag/064A). It says: “… where P<sup>•</sup> is bounded above and consists of projective objects, and α is a quasi-isomorphism. There exists a map of complexes β making the diagram commute up to homotopy.”

**Sources:**

- [H. Cartan and S. Eilenberg, Homological Algebra, Princeton University Press, 1956](https://doi.org/10.1515/9781400883844)
- [C. A. Weibel, An Introduction to Homological Algebra, Cambridge Studies in Advanced Mathematics 38, Cambridge University Press, 1994](https://doi.org/10.1017/CBO9781139644136)

### Sending injectives to acyclics produces the Grothendieck spectral sequence

**Remember:** Sending injectives to G-acyclics yields R<sup>p</sup> G(R<sup>q</sup> F) ⇒ R<sup>p+q</sup>(GF), unifying Leray and Hochschild–Serre.

*Makes the theorem clean to state or prove.* Rank \#3045. MSC 18G40 (Spectral sequences, hypercohomology), 18G10. arXiv math.CT, math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a left exact functor G, an object M is G-acyclic if the derived functors RⁱG(M) vanish for all i &gt; 0. The key hypothesis on left exact functors F : A → B and G : B → C is that F sends injective objects to G-acyclic objects.

**Problem.** Let A and B have enough injectives, and let F send injective objects to G-acyclic objects. Then for each bounded-below complex X in A, a spectral sequence with E₂ᵖᑫ = RᵖG(Hᑫ(RF(X))) converges to Hᵖ⁺ᑫ(R(G∘F)(X)).

**How the definition helps.** Applying F to a bounded-below injective resolution of X gives a complex of G-acyclic objects, and such a complex is a valid input for computing RG (our own). Hence RG(RF(X)) computes R(G∘F)(X), and the hypercohomology spectral sequence for G gives the stated page (our own).

**Wikipedia:** [Grothendieck spectral sequence](https://en.wikipedia.org/wiki/Grothendieck_spectral_sequence). It says: “such that both 𝒜 and ℬ have enough injectives and F takes injective objects to G-acyclic objects, then for each object A of 𝒜 there is a spectral sequence”

**Paper or page:** [Derived](https://stacks.math.columbia.edu/tag/015N). It says: “There exists a spectral sequence (Eᵣ, dᵣ)<sub>r ≥ 0</sub> consisting of bigraded objects Eᵣ of 𝒞 with dᵣ of bidegree (r, − r + 1) and with E₂<sup>p, q</sup> = RᵖG(H<sup>q</sup>(RF(X)))”

**Sources:**

- [A. Grothendieck, Sur quelques points d'algèbre homologique, I, Tôhoku Mathematical Journal 9 (1957)](https://doi.org/10.2748/tmj/1178244839)

### Defining Ext as derived-category Hom makes the Yoneda product associative

**Remember:** Setting Extⁿ(A, B) = Hom<sub>D</sub>(A, B\[n\]) turns the Yoneda product into morphism composition, so associativity is free.

*True by definition.* Rank \#5772. MSC 18G15 (Ext and Tor, generalizations, Künneth formula (category-theoretic aspects)), 18G80. arXiv math.KT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Define Extⁿ(A,B) as the maps from A to B shifted by n in the derived category, Hom(A, B\[n\]). The product of α in Extⁿ(A,B) and β in Extᵐ(B,C) is the composite β\[n\] ∘ α.

**Problem.** The Yoneda product on Ext groups is associative.

**How the definition helps.** The product is composition, and shifting is a functor, so both bracketings of three classes give the same composite γ\[n+m\] ∘ β\[n\] ∘ α (our own). The remaining work is to show that these groups and products agree with the older Ext groups from resolutions or spliced sequences (our own).

**Wikipedia:** [Ext functor](https://en.wikipedia.org/wiki/Ext_functor). It says: “which is simply the composition of morphisms in the derived category.”

**Sources:** none listed.

### K-injective complexes extend right derived functors to unbounded complexes

**Remember:** A K-injective complex kills maps from all acyclic complexes up to homotopy, making derived Hom and pushforward unbounded.

*Makes the theorem clean to state or prove.* Rank \#4551. MSC 18G10 (Resolutions; derived functors (category-theoretic aspects)), 18G80, 18G35. arXiv math.CT, math.AC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A complex I is K-injective if every chain map from an acyclic complex into I is homotopic to zero. An acyclic complex is one with zero cohomology (our own).

**Problem.** In a Grothendieck abelian category, every complex, bounded or not, has a K-injective resolution. So right derived functors such as RHom and derived pushforward exist on the whole unbounded derived category.

**How the definition helps.** Maps into a K-injective complex cannot see acyclic complexes, so up to homotopy they already are the maps in the derived category (our own). Hence applying a functor to a K-injective replacement gives its right derived functor (our own). The K-injective resolution theorem for Grothendieck abelian categories supplies such a replacement for every complex (our own).

**Paper or page:** [Stacks Project, Derived, Lemma 13.31.7](https://stacks.math.columbia.edu/tag/070K), [Stacks Project, Injectives, Theorem 19.12.6](https://stacks.math.columbia.edu/tag/079P). It says: “Assume every complex has a quasi-isomorphism towards a K-injective complex. Then any exact functor F : K(𝒜) → 𝒟′ of triangulated categories has a right derived functor RF : D(𝒜) ⟶ 𝒟′”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 070K (Derived, Lemma 13.31.7)](https://stacks.math.columbia.edu/tag/070K)
- [The Stacks Project Authors, The Stacks Project, Tag 079P (Injectives, Theorem 19.12.6)](https://stacks.math.columbia.edu/tag/079P)

### Universal localization defines Verdier quotients so exact functors factor

**Remember:** Defining B/A by universally inverting maps with cones in A makes every exact functor killing A factor uniquely through B/A.

*True by definition.* Rank \#3668. MSC 18G80 (Derived categories, triangulated categories), 18E35. arXiv math.KT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a triangulated subcategory A of a triangulated category B, the Verdier quotient B/A is the localization of B that makes invertible every map whose cone lies in A (our own). A localization is universal: every functor that makes these maps invertible factors uniquely through it.

**Problem.** Every exact functor out of B that sends A to zero factors uniquely through the Verdier quotient B/A.

**How the definition helps.** An exact functor that kills A sends each such cone to zero, and a map with zero cone is an isomorphism (our own). The universal property of localization gives a unique factorization, which is exact because triangles of B/A come from triangles of B (our own). The quotient functor itself sends every object of A to zero, since the map 0 → A has cone A (our own).

**nLab:** [Bousfield localization of triangulated categories](https://ncatlab.org/nlab/show/Bousfield+localization+of+triangulated+categories). It says: “universal among all triangulated functors B → D which send objects of A to objects isomorphic to 0.”

**Sources:**

- [Jean-Louis Verdier, Des catégories dérivées des catégories abéliennes, Astérisque 239](https://doi.org/10.24033/ast.364)

### The Moore complex (Dold–Kan) equates simplicial homotopy with chain homology

**Remember:** Normalizing a simplicial abelian group into its Moore chain complex turns simplicial homotopy groups into homology.

*True by definition.* Rank \#2684. MSC 18G31 (Simplicial modules and Dold-Kan correspondence), 55U10. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Moore complex N A of a simplicial abelian group A keeps, in degree n, the simplices whose faces d₁, …, dₙ all vanish. So NₙA = ⋂₁≤ᵢ≤ₙ ker(dᵢ) and N₀A = A₀, and the differential is the remaining face d₀.

**Problem.** Let A be a simplicial abelian group and let n ≥ 0. Then the simplicial homotopy group πₙ(A, 0) is naturally isomorphic to the homology group Hₙ(N A).

**How the definition helps.** A cycle has every face zero, so it represents a based sphere in the underlying Kan complex and an element of πₙ(A, 0) (our own). That sphere contracts exactly when it is d₀ of a simplex whose other faces vanish, that is, a boundary (our own). In degree zero, vertices modulo these boundaries are the path components (our own).

**nLab:** [Moore complex](https://ncatlab.org/nlab/show/Moore+complex). It says: “For A a simplicial abelian group there are natural isomorphisms πₙ(A,0) ≃ Hₙ(N A) ≃ Hₙ(A) between the simplicial homotopy groups and the chain homology groups of the unnormalized and of the normalized chain complexes.”

**Paper or page:** [Simplicial, tag 08NZ](https://stacks.math.columbia.edu/tag/08NZ). It says: “Let X be a simplicial group. Then X is a Kan complex.”

**Sources:**

- [Paul G. Goerss and John F. Jardine, Simplicial Homotopy Theory, Progress in Mathematics 174, Birkhäuser (1999)](https://doi.org/10.1007/978-3-0348-8707-6)

### Connes's cyclic objects turn cyclic homology into a derived functor

**Remember:** Adjoining cyclic symmetries to Δ builds Connes's category Λ, making cyclic homology a derived functor with SBI.

*Makes the theorem clean to state or prove.* Rank \#1694. MSC 18G90 (Other (co)homology theories (category-theoretic aspects)), 19D55. arXiv math.KT, math.CT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Connes's cyclic category Λ extends the simplex category Δ by adjoining an order-(n+1) cyclic automorphism tₙ on each \[n\] compatible with faces and degeneracies. A cyclic object in an abelian category is a functor Λᵒᵖ → A.

**Problem.** Cyclic homology HC\*(A) is the derived functor Tor<sup>Λ</sup>(k, A♮) of the cyclic object of an associative algebra, yielding Connes's periodicity (SBI) long exact sequence with Hochschild homology and recovering algebraic de Rham cohomology for smooth commutative algebras.

**How the definition helps.** Encoding cyclic symmetry directly in the index category Λ turns cyclic homology into an ordinary derived functor over Λ, making functoriality, Morita invariance, and the (b, B)-bicomplex follow from standard homological algebra (our own). Computing the comparison with de Rham cohomology uses the Hochschild–Kostant–Rosenberg theorem (our own).

**Wikipedia:** [Cyclic homology](https://en.wikipedia.org/wiki/Cyclic_homology). It says: “Connes later found a more categorical approach to cyclic homology using a notion of cyclic object in an abelian category, which is analogous to the notion of simplicial object. In this way, cyclic homology (and cohomology) may be interpreted as a derived functor, which can be explicitly computed by the means of the (b, B)-bicomplex.”

**Sources:**

- Connes, Cohomologie cyclique et foncteurs Extⁿ (1983)
- Loday, Cyclic Homology (1998)

### Vanishing on injectives balances Ext so either variable may be resolved

**Remember:** Both projective and injective resolutions give δ-functors vanishing on injectives, so universal uniqueness makes them agree.

*True by definition.* Rank \#2937. MSC 18G15 (Ext and Tor, generalizations, Künneth formula (category-theoretic aspects)), 18G10. arXiv math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A cohomological δ-functor is a family of functors Tⁿ, n ≥ 0, that turns each short exact sequence into a long exact sequence. It vanishes on injectives if Tⁿ(I) = 0 for every injective object I and every n &gt; 0.

**Problem.** For modules A and B, let P → A be a projective resolution and B → I an injective resolution. Then Hⁿ(Hom(P, B)) ≅ Hⁿ(Hom(A, I)) for all n, so both give Extⁿ(A, B).

**How the definition helps.** Both computations are cohomological δ-functors in B that start with Hom(A, B) and vanish on injectives (our own). With enough injectives, such a δ-functor is the right derived functor of its degree-zero part, so both are Ext. For Hⁿ(Hom(P, −)) this uses that each Hom(Pᵢ, −) is exact, and that Hom(−, I) is exact for injective I (our own).

**nLab:** [Ext](https://ncatlab.org/nlab/show/Ext). It says: “If they exist, the classical right derived functors of either functor agree”

**Wikipedia:** [Derived functor](https://en.wikipedia.org/wiki/Derived_functor). It says: “such that for every injective object I of A, Rⁱ(I)=0 for every positive i, then these functors are the right derived functors of R⁰.”

**Sources:**

- [Alexander Grothendieck, Sur quelques points d'algèbre homologique, I, Tôhoku Mathematical Journal 9 (1957), 119–221](https://doi.org/10.2748/tmj/1178244839)

### Defining Serre functors by representability makes them unique and exact

**Remember:** Defining SX to represent Hom(X, −)\* forces uniqueness by Yoneda and makes Serre functors automatically exact.

*True by definition.* Rank \#2159. MSC 18G80 (Derived categories, triangulated categories), 14F08. arXiv math.CT, math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** In a k-linear triangulated category with finite-dimensional Hom spaces, a Serre functor is an autoequivalence S with isomorphisms Hom(Y, SX) ≅ Hom(X, Y)\*, natural in X and Y. Here \* is the dual vector space.

**Problem.** A Serre functor is unique up to unique natural isomorphism respecting its duality isomorphisms. It is exact and therefore preserves distinguished triangles.

**How the definition helps.** By the definition, SX is the object that represents the functor Y ↦ Hom(X, Y)\* (our own). Yoneda's lemma joins any two representing objects by a unique isomorphism that respects the duality, and naturality in X makes these isomorphisms natural (our own). The exactness theorem for Serre functors gives compatibility with shifts and distinguished triangles.

**nLab:** [Serre functor](https://ncatlab.org/nlab/show/Serre+functor). It says: “A Serre functor does not always exist, but when it does then it is unique up to graded natural isomorphism.”

**Paper or page:** [Derived Categories of Varieties, Lemma 57.3.5](https://stacks.math.columbia.edu/tag/0FY6), [Derived Categories of Varieties, Lemma 57.3.1](https://stacks.math.columbia.edu/tag/0FY4). It says: “If a Serre functor exists, then it is unique up to unique isomorphism and it is an exact functor of triangulated categories.”

**Sources:**

- [A. I. Bondal and M. M. Kapranov, Representable functors, Serre functors, and mutations, Mathematics of the USSR-Izvestiya 35 (1990) 519–541](https://doi.org/10.1070/IM1990v035n03ABEH000716)

### Cartan–Eilenberg resolutions make the hypercohomology spectral sequence immediate

**Remember:** Resolving terms, cycles, boundaries, and cohomology simultaneously by injectives makes E₂<sup>p,q</sup> = R<sup>pF</sup>(H<sup>qK</sup>) automatic.

*True by definition.* Rank \#5906. MSC 18G40 (Spectral sequences, hypercohomology), 18G10. arXiv math.CT, math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A Cartan–Eilenberg injective resolution of a bounded-below complex K is an augmented double complex K → I of injectives that resolves everything at once. The terms, cycles, boundaries and cohomology objects of K are each resolved by the corresponding objects of I.

**Problem.** For a left exact additive functor F, a Cartan–Eilenberg resolution of K gives a second spectral sequence with E₂ᵖᑫ = RᵖF(HᑫK). It converges to Hᵖ⁺ᑫ(RF(K)).

**How the definition helps.** The sequences that link boundaries, cycles and cohomology in the resolution consist of injectives, so they split, and F commutes with taking that cohomology (our own). So the first page is F of an injective resolution of HᑫK, and the next page is RᵖF(HᑫK) (our own). The work is the existence of these resolutions, by the horseshoe lemma (Stacks 015I).

**Wikipedia:** [Cartan–Eilenberg resolution](https://en.wikipedia.org/wiki/Cartan%E2%80%93Eilenberg_resolution). It says: “The complex Hₚ(P, dʰ) obtained by taking the homology of each row with respect to the horizontal differential forms a projective resolution Hₚ(ε): Hₚ(P, dʰ) → Hₚ(A) of degree p homology of A.”

**Paper or page:** [Derived](https://stacks.math.columbia.edu/tag/015J). It says: “The spectral sequences (′Eᵣ, ′dᵣ)<sub>r ≥ 0</sub> and (″Eᵣ, ″dᵣ)<sub>r ≥ 0</sub> associated to the double complex F(I<sup>•, •</sup>) satisfy the relations ′E₁<sup>p, q</sup> = R<sup>qF</sup>(Kᵖ) and ″E₂<sup>p, q</sup> = RᵖF(H<sup>q</sup>(K•))”

**Sources:**

- [H. Cartan and S. Eilenberg, Homological Algebra, Princeton University Press (1956)](https://doi.org/10.1515/9781400883844)

### Acyclic resolutions compute derived functors just as well as injectives

**Remember:** Relaxing injectives to F-acyclic objects computes the same derived functors via dimension shifting.

*Makes the theorem clean to state or prove.* Rank \#5360. MSC 18G10 (Resolutions; derived functors (category-theoretic aspects)). arXiv math.CT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** For a left exact additive functor F between abelian categories, an object J is F-acyclic when all its higher right derived functors RⁱF(J), i &gt; 0, vanish. Injective objects are F-acyclic, and so are many others, such as flasque sheaves for global sections.

**Problem.** An F-acyclic resolution J• of A computes RⁱF(A) as Hⁱ(F(J•)) for every i ≥ 0. Flasque resolutions compute sheaf cohomology, and the dual statement gives flat resolutions for Tor.

**How the definition helps.** Split the resolution into short exact sequences; since its terms have no higher derived functors, the long exact sequences shift RⁱF(A) down to Hⁱ(F(J•)) (our own). Flasque sheaves are acyclic for global sections, and the dual argument with flat modules gives Tor (our own).

**nLab:** [acyclic object](https://ncatlab.org/nlab/show/acyclic+object). It says: “A resolution by F-acyclic objects serves to compute the derived functor of F.”

**Paper or page:** [Derived, Lemma 13.16.7.](https://stacks.math.columbia.edu/tag/015E). It says: “Let A• be a bounded below complex of right F-acyclic objects such that RF is defined at A•. The canonical map F(A•) ⟶ RF(A•) is an isomorphism in D⁺(B), i.e., A• computes RF.”

**Sources:** none listed.

### Defining derived limits by a product cone makes the Milnor sequence immediate

**Remember:** Setting Rlim K<sub>n</sub> = Cone(∂)\[−1\] on ∏ K<sub>n</sub> makes the Milnor 0 → lim¹ H<sup>k−1</sup> → H<sup>k</sup> → lim H<sup>k</sup> → 0 sequence immediate.

*True by definition.* Rank \#7314. MSC 18G10 (Resolutions; derived functors (category-theoretic aspects)), 18G80. arXiv math.KT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let Kₙ be a countable tower of complexes with transition maps fₙ : Kₙ₊₁ → Kₙ. The difference map ∂ on ∏ₙ Kₙ is ∂(x)ₙ = xₙ − fₙ(xₙ₊₁) (our own). The derived limit of the tower is Cone(∂)\[−1\], the shifted cone of ∂ (our own).

**Problem.** Let K be the derived limit of a countable tower of complexes Kₙ of abelian groups. Then each Hᵏ(K) sits in a short exact sequence 0 → lim¹ Hᵏ⁻¹(Kₙ) → Hᵏ(K) → lim Hᵏ(Kₙ) → 0, where lim¹ is the first derived functor of lim.

**How the definition helps.** The defining triangle gives a long exact sequence, and since products are exact, its other terms are products of cohomology with the difference map between them (our own). That map has kernel lim and cokernel lim¹, which splits the long sequence into these short ones (our own). The work goes into proving that this triangle computes the derived limit from injective resolutions (our own).

**Paper or page:** [Stacks Project, More Algebra, Lemma 15.87.9](https://stacks.math.columbia.edu/tag/07KX). It says: “is a derived limit of the inverse system”

**Sources:** none listed.

### Pretriangulated dg categories canonically triangulate their homotopy categories

**Remember:** Enriching over chain complexes closed under shifts and cones repairs non-functorial cones and triangulates ho(A).

*True by definition.* Rank \#5037. MSC 18G35 (Chain complexes (category-theoretic aspects), dg categories), 18G80. arXiv math.CT, math.KT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A dg category A is a category whose morphism sets are chain complexes, and its homotopy category ho(A) takes H⁰ of each morphism complex (our own). The dg Yoneda embedding sends each object X of A to the dg module Hom(−, X) (our own). The dg category A is pretriangulated when the image of this embedding contains zero and is closed, up to homotopy equivalence, under shifts and cones (our own).

**Problem.** If A is pretriangulated, then ho(A) has a canonical triangulated structure. A dg functor between pretriangulated dg categories then induces an exact functor between their homotopy categories.

**How the definition helps.** By the definition, ho(A) sits inside the triangulated homotopy category of dg modules and is closed under its shifts and cones (our own). A full subcategory closed under zero, shifts and cones inherits the triangulated structure, which gives ho(A) its triangles (our own). A dg functor induces extension of scalars on dg modules, which preserves representables, shifts and cone triangles, so it gives an exact functor (our own).

**nLab:** [pretriangulated dg-category](https://ncatlab.org/nlab/show/pretriangulated+dg-category). It says: “As an immediate corollary, note that for a pretriangulated dg-category A, its homotopy category ho(A) inherits a canonical triangulated structure.”

**Paper or page:** [Dga, Proposition 22.10.3.](https://stacks.math.columbia.edu/tag/09KJ). It says: “The homotopy category K(Mod\_(A, d)) of differential graded A-modules with its natural translation functors and distinguished triangles is a triangulated category.”

**Sources:**

- [A. I. Bondal and M. M. Kapranov, Enhanced triangulated categories, Math. USSR Sbornik (1991)](https://doi.org/10.1070/SM1991v070n01ABEH001253)

### Factoring out projectives makes self-injective module categories triangulated

**Remember:** When projectives equal injectives, modding out maps through projectives makes cosyzygy Ω⁻¹ an invertible shift (Happel).

*Makes the theorem clean to state or prove.* Rank \#4377. MSC 18G65 (Stable module categories), 16D50, 18G80. arXiv math.RT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A finite-dimensional algebra is self-injective if its projective modules are exactly its injective modules (our own). Its stable module category has the same modules, with maps taken modulo those that factor through a projective module (our own). The cosyzygy Ω⁻¹X is the cokernel of an embedding of X into an injective module (our own).

**Problem.** For a finite-dimensional self-injective algebra A, the stable module category is triangulated with shift functor Ω⁻¹. Each short exact sequence 0 → X → E → Y → 0 gives a triangle X → E → Y → Ω⁻¹X.

**How the definition helps.** Because projective and injective modules coincide, the modules form a Frobenius category: it has enough projectives and injectives, and they agree (our own). Happel’s theorem makes the stable category of a Frobenius category triangulated, with shift functor Ω⁻¹. Pushing out the embedding of X into an injective module along X → E supplies the connecting map Y → Ω⁻¹X (our own).

**nLab:** [Frobenius category](https://ncatlab.org/nlab/show/Frobenius+category). It says: “The stable category of a Frobenius category is canonically a triangulated category.”

**Wikipedia:** [Stable module category](https://en.wikipedia.org/wiki/Stable_module_category). It says: “Taking Ω⁻¹ to be the translation functor and such sequences as above to be exact triangles, the stable module category becomes a triangulated category.”

**Sources:**

- [D. Happel, Triangulated Categories in the Representation Theory of Finite Dimensional Algebras, Cambridge University Press (1988)](https://doi.org/10.1017/CBO9780511629228)

### Dold–Kan splits every simplicial abelian group into Eilenberg–MacLane spaces

**Remember:** Dold–Kan sends simplicial abelian groups to chain complexes over ℤ, where splitting into homology gives ∏ K(πᵢA, i).

*Makes the theorem clean to state or prove.* Rank \#8425. MSC 18G31 (Simplicial modules and Dold-Kan correspondence), 55P20. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Dold–Kan correspondence is an equivalence between simplicial abelian groups and chain complexes of abelian groups in degrees ≥ 0. It sends πᵢ to Hᵢ and weak equivalences to quasi-isomorphisms, the chain maps inducing isomorphisms on homology (our own).

**Problem.** Every simplicial abelian group A is homotopy equivalent, as a simplicial set, to the product over i ≥ 0 of Eilenberg–MacLane spaces K(πᵢA, i). The equivalence is not natural in A.

**How the definition helps.** Over ℤ every subgroup of a free group is free, so every chain complex is quasi-isomorphic to the direct sum of its homology groups in their degrees (our own). Dold–Kan turns this into a weak equivalence, hence a homotopy equivalence of Kan complexes, from A to Γ of that sum (our own). Γ of the sum is the product of the spaces K(Hᵢ, i), since each simplicial degree sees only finitely many factors (our own).

**nLab:** [Dold-Kan correspondence](https://ncatlab.org/nlab/show/Dold-Kan+correspondence). It says: “The simplicial abelian group Γ(A\[−n\]) is an Eilenberg-MacLane object K(A,n).”

**Wikipedia:** [Simplicial group](https://en.wikipedia.org/wiki/Simplicial_group). It says: “any simplicial abelian group A is non-canonically homotopy equivalent to a product of Eilenberg–MacLane spaces, ∏ i≥0 K(πᵢA, i).”

**Sources:**

- [Paul G. Goerss and John F. Jardine, Simplicial Homotopy Theory, Progress in Mathematics 174, Birkhäuser (1999)](https://doi.org/10.1007/978-3-0348-8707-6)

### Nonabelian cohomology classifies torsors and gives a six-term exact sequence

**Remember:** Crossed 1-cocycles modulo coboundaries define H¹, classifying G-torsors and yielding a six-term exact sequence.

*Makes the theorem clean to state or prove.* Rank \#11501. MSC 18G50 (Nonabelian homological algebra (category-theoretic aspects)), 20J06. arXiv math.CT, math.GR. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a group or sheaf of nonabelian groups A acted on by G (or living on a site), the pointed set H¹(G, A) is the set of 1-cocycles f(gh) = f(g)·(g·f(h)) modulo the coboundary equivalence f \~ a⁻¹ f(g) (g·a).

**Problem.** A short exact sequence 1 → A → B → C → 1 of nonabelian groups or sheaves induces a six-term exact sequence of pointed sets ending at H¹(C), and H¹ classifies torsors and twisted forms.

**How the definition helps.** Dropping the requirement of a group structure on H¹ and keeping only a distinguished basepoint (the trivial cocycle) lets cocycle lifting construct the connecting map H⁰(C) → H¹(A) directly (our own). The hard work is extending past H¹ to H² via nonabelian gerbes and bands (Giraud) (our own).

**Wikipedia:** [Nonabelian cohomology](https://en.wikipedia.org/wiki/Nonabelian_cohomology). It says: “In mathematics, a nonabelian cohomology is any cohomology with coefficients in a nonabelian group, a sheaf of nonabelian groups or even in a topological space.”

**Sources:**

- Serre, Galois Cohomology (1964)
- Giraud, Cohomologie non abélienne (1971)

### Defining global dimension via Ext makes projective and injective versions agree

**Remember:** Defining global dimension as top nonvanishing Extⁿ makes projective and injective global dimensions equal.

*True by definition.* Rank \#8933. MSC 18G20 (Homological dimension (category-theoretic aspects)), 16E10. arXiv math.RA, math.CT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The global dimension of an abelian category is the largest degree in which some Ext group is nonzero. Precisely, it is the supremum of the i ≥ 0 with Extⁱ(M,N) ≠ 0 for some objects M and N, possibly infinity. This definition does not prefer either variable of Ext.

**Problem.** In an abelian category with enough projectives and enough injectives, the supremum of the projective dimensions equals the supremum of the injective dimensions. Both equal the global dimension, and the category and its opposite category have the same global dimension.

**How the definition helps.** Each one-sided supremum equals the Ext supremum (our own). The reason is that M has projective dimension at most n exactly when Extⁿ⁺¹(M,−) = 0, and dually for injective dimension (our own). The Ext definition treats both variables alike, so it is unchanged when arrows are reversed. The work is the dimension-shifting lemma behind the second sentence.

**nLab:** [projective dimension](https://ncatlab.org/nlab/show/projective+dimension). It says: “More generally, a global dimension of an abelian category C may be defined as gl.dim(C) := sup{ i ≥ 0 \| ∃ M,N ∈ C, Extⁱ(M,N) ≠ 0}”

**Sources:** none listed.

### Quotienting by perfect complexes makes singularity categories detect regularity

**Remember:** Quotienting D<sup>b</sup>(R) by perfect complexes kills finite resolutions so D<sub>sg</sub>(R) vanishes iff R is regular.

*True by definition.* Rank \#9630. MSC 18G65 (Stable module categories), 13D09, 13H05. arXiv math.AC, math.RT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The singularity category Dsg(R) of a commutative Noetherian ring R is the bounded derived category of finitely generated modules with all perfect complexes made zero. A perfect complex is one isomorphic to a bounded complex of finitely generated projective modules.

**Problem.** A commutative Noetherian ring R has Dsg(R) = 0 if and only if R is regular, meaning that every localization of R at a prime is a regular local ring.

**How the definition helps.** By the definition, Dsg(R) = 0 exactly when every finitely generated module has a finite resolution by finitely generated projective modules (our own). If Dsg(R) = 0, localizing such a resolution of R/𝔭 resolves the residue field of R\_𝔭, so Auslander–Buchsbaum–Serre makes R\_𝔭 regular (our own). Conversely, over a regular Noetherian ring every bounded complex with finitely generated cohomology is perfect, so the quotient is zero.

**Paper or page:** [More Algebra, tag 066Z](https://stacks.math.columbia.edu/tag/066Z). It says: “a complex of R-modules K• is perfect if and only if K• ∈ Dᵇ(R) and each Hⁱ(K•) is a finite R-module.”

**Sources:**

- [Ragnar-Olaf Buchweitz, Maximal Cohen–Macaulay Modules and Tate Cohomology, Mathematical Surveys and Monographs 262, AMS (2021)](https://doi.org/10.1090/surv/262)

### Crossed modules encode strict 2-groups and classify all pointed homotopy 2-types

**Remember:** A map d : H → G with a G-action obeying equivariance and Peiffer equals a strict 2-group and models 2-types.

*Makes the theorem clean to state or prove.* Rank \#10054. MSC 18G45 (2-groups, crossed modules, crossed complexes), 55Q05. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A crossed module is a group homomorphism d : H → G together with a left action of G on H by automorphisms satisfying equivariance d(g · h) = g d(h) g⁻¹ and the Peiffer identity d(h₁) · h₂ = h₁ h₂ h₁⁻¹.

**Problem.** Crossed modules are equivalent to strict 2-groups (group objects in Cat). Furthermore, every crossed module M has a classifying space BM with π₁ = coker d, π₂ = ker d, and higher π<sub>k</sub> = 0, classifying all pointed connected homotopy 2-types.

**How the definition helps.** The equivariance and Peiffer laws are precisely the interchange law needed to make the semidirect product H ⋊ G the morphism group of a category whose objects are G (our own). Replacing 2-dimensional CW spaces by two groups and one map moves topological 2-type classification into pure group algebra (our own).

**Wikipedia:** [Crossed module](https://en.wikipedia.org/wiki/Crossed_module). It says: “It can be shown that a crossed module is essentially the same as a categorical group or 2-group ... This allows one to prove that (pointed, weak) homotopy 2-types are completely described by crossed modules.”

**Sources:**

- J. H. C. Whitehead, Combinatorial homotopy II, Bull. Amer. Math. Soc. 55 (1949) 453–496
- R. Brown, P. J. Higgins, and R. Sivera, Nonabelian Algebraic Topology, EMS (2011)

### Operads as substitution monoids unify associative, Lie, and higher algebras

**Remember:** Encoding n-ary operations as a substitution monoid turns algebraic theories into monads on sets or spaces.

*True by definition.* Rank \#1022. MSC 18M60 (Operads (general)), 18C15. arXiv math.CT, math.QA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A set operad is a symmetric sequence P of sets, with P(n) the operations with n inputs, that is a monoid for substitution. Substitution P∘Q plugs one operation of Q into each input of an operation of P, up to relabelling. For a set X, P(X) is the set of operations of P with inputs labelled by elements of X, up to relabelling.

**Problem.** Every set operad P gives a monad X ↦ P(X) on sets. Its algebras are exactly the sets on which the operad acts.

**How the definition helps.** Substitution acts on sets compatibly: (P∘Q)(X) ≅ P(Q(X)). So the unit and multiplication of the operad give maps X → P(X) and P(P(X)) → P(X), and the monoid laws become the monad laws. In our own unpacking, a monad algebra evaluates labelled operations, and its laws are the operad action laws.

**nLab:** [operad](https://ncatlab.org/nlab/show/operad). It says: “the monoidal category (Psh(ℙ), ∘, I) acts on Set in such a way as to give an actegory structure, and therefore an operad or ∘-monoid gives rise to a monad on Set.”

**Paper or page:** [A unified framework for notions of algebraic theory](https://arxiv.org/abs/1904.08541v2). It says: “The key observation is that each notion of algebraic theory can be identified with a monoidal category, in such a way that algebraic theories correspond to monoid objects therein.”

**Sources:** none listed.

### The little n-cubes operad characterizes n-fold loop spaces up to homotopy

**Remember:** Configurations of disjoint axis-aligned cubes in Iⁿ act naturally on ΩⁿY, characterizing connected n-fold loop spaces (May).

*Makes the theorem clean to state or prove.* Rank \#2189. MSC 18M75 (Topological and simplicial operads), 55P48. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The little n-cubes operad Cₙ has as its k-ary space the configurations of k disjoint axis-aligned open subcubes inside the unit cube Iⁿ, with operadic composition given by affinely rescaling and substituting configurations into subcubes.

**Problem.** Boardman–Vogt and May's recognition principle: a connected topological space X has the weak homotopy type of an n-fold loop space ΩⁿY if and only if X admits an action of the little n-cubes operad Cₙ.

**How the definition helps.** Pinching the n-cube onto k disjoint subcubes makes every n-fold loop space ΩⁿY a Cₙ-algebra on the nose, capturing both associativity and higher commutativity in the topology of cube configurations (our own). The hard work is May's two-sided monadic bar construction delooping any grouplike Cₙ-algebra back into an n-fold loop space (our own).

**Wikipedia:** [Operad](https://en.wikipedia.org/wiki/Operad). It says: “Operads originate in algebraic topology; they were introduced to characterize iterated loop spaces by J. Michael Boardman and Rainer M. Vogt in 1968 and by J. Peter May in 1972. ... the little n-cubes operad ... was defined by Michael Boardman and Rainer Vogt ... in terms of configurations of disjoint axis-aligned n-dimensional hypercubes”

**Sources:**

- May, The Geometry of Iterated Loop Spaces (1972)
- Boardman &amp; Vogt, Homotopy Invariant Algebraic Structures on Topological Spaces (1973)

### String diagrams realize free monoidal categories so planar isotopy tests equality

**Remember:** Drawing objects as wires and arrows as boxes makes monoidal composites equal iff their string diagrams are isotopic.

*Makes the theorem clean to state or prove.* Rank \#6404. MSC 18M30 (String diagrams and graphical calculi), 18M05. arXiv math.CT, math.QA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A string diagram over a monoidal signature is a progressive planar graph whose edges are labeled by objects and vertices by generating morphisms, with vertical gluing for composition and horizontal juxtaposition for tensor product.

**Problem.** Joyal–Street coherence theorem: progressive string diagrams modulo planar isotopy form the free strict monoidal category on a signature, so an equational identity holds in all monoidal categories iff the two string diagrams are planar isotopic.

**How the definition helps.** Representing morphisms in two dimensions absorbs associativity, unitors, and the interchange law (f ⊗ id) ∘ (id ⊗ g) = (id ⊗ g) ∘ (f ⊗ id) into sliding boxes past each other in the plane (our own). The hard work is proving that the topological isotopy relation matches exactly the algebraic congruence generated by the monoidal axioms (our own).

**Wikipedia:** [String diagram](https://en.wikipedia.org/wiki/String_diagram). It says: “They were later characterised as the arrows of free monoidal categories in a seminal article by André Joyal and Ross Street. ... String diagrams (with generators from Σ) are arrows in the free monoidal category CΣ.”

**Sources:**

- Joyal &amp; Street, The Geometry of Tensor Calculus I (1991)
- Selinger, A Survey of Graphical Languages for Monoidal Categories (2011)

### Braided monoidal categories relax symmetry so braid groups act on tensor powers

**Remember:** Dropping c² = id from symmetric braiding makes the braid category free on one object, giving natural braid actions.

*True by definition.* Rank \#3282. MSC 18M15 (Braided monoidal categories and ribbon categories), 20F36. arXiv math.QA, math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A braided monoidal category has natural exchange isomorphisms X ⊗ Y → Y ⊗ X that satisfy the hexagon identities. The braid category is the free braided strict monoidal category on one object, the generator. That is, each object X of a braided strict monoidal category gives a unique strict braided monoidal functor sending the generator to X.

**Problem.** In a braided monoidal category, the n-strand braid group acts on the nth tensor power of any object. For a category that is not strict, first fix a bracketing of that power.

**How the definition helps.** The functor sends the n-th tensor power of the generator to the n-th tensor power of X, so it sends automorphisms to automorphisms, and functoriality makes this an action (our own explanation). Joyal and Street's coherence theorem identifies the braid category with geometric braids, so the automorphisms of the n-th power of the generator are Artin's n-strand braid group. A non-strict braided category is braided equivalent to a strict one, which carries the action to the power with a fixed bracketing (our own).

**nLab:** [braided monoidal category](https://ncatlab.org/nlab/show/braided+monoidal+category). It says: “The braid category is the free braided strict monoidal category on an object.”

**Sources:**

- [André Joyal and Ross Street, Braided Tensor Categories (1993)](https://doi.org/10.1006/aima.1993.1055)

### Tannakian categories reconstruct a symmetry group from its fiber functor

**Remember:** Keeping the exact monoidal fiber functor ω : C → Vect lets Aut<sup>⊗</sup>(ω) reconstruct the symmetry group scheme.

*Rules out counterexamples.* Rank \#3539. MSC 18M25 (Tannakian categories), 18A23, 16T05. arXiv math.QA, math.CT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For an algebra A over a field k, the fibre functor F sends each left A-module to its underlying vector space. End(F) is the algebra of families of linear maps, one on each module, that commute with every module map.

**Problem.** Every algebra A is recovered as End(F), where F is the fibre functor on all A-modules (Tannaka reconstruction). Without F, the module category alone does not determine A.

**How the definition helps.** Naturality along the module map A → M sending 1 to m forces each family to act on M by left multiplication by its value on 1 in A (our own). So End(F) ≅ A, with composition matching multiplication. Without F the module category fails: k and Mₙ(k) have equivalent module categories for n ≥ 2 (our own).

**nLab:** [Tannaka duality](https://ncatlab.org/nlab/show/Tannaka+duality). It says: “The fiber functor is necessary; for example, in the context of reconstruction of associative algebras, not remembering the underlying vector spaces results in reconstructing two different algebras with equivalent module categories (cf. Morita equivalence).”

**Sources:**

- [André Joyal, Ross Street, An introduction to Tannaka duality and quantum groups, Category Theory (Como 1990), Lecture Notes in Math. 1488 (1991) 413–492](https://doi.org/10.1007/BFb0084235)
- [Pierre Deligne, Catégories tannakiennes, The Grothendieck Festschrift vol. II, Progress in Math. 87 (1990) 111–195](https://publications.ias.edu/sites/default/files/60_categoriestanna.pdf)

### Compact closed categories give every object a dual and a canonical trace

**Remember:** Giving every object dual unit/counit maps obeying yanking laws makes internal Hom and categorical trace automatic.

*True by definition.* Rank \#8829. MSC 18M10 (Traced monoidal categories, compact closed categories, star-autonomous categories), 18M05, 18D15. arXiv math.CT, math.QA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A symmetric monoidal category is compact closed if every object A has a dual object A\* with unit η<sub>A</sub>: I → A\* ⊗ A and counit ε<sub>A</sub>: A ⊗ A\* → I satisfying the two triangle (yanking) identities.

**Problem.** Every compact closed category is automatically closed monoidal with \[A, B\] ≅ A\* ⊗ B, self-dual, and canonically traced, unifying finite-dimensional vector spaces, relations, and cobordisms.

**How the definition helps.** The unit and counit let you bend wires to turn Hom(X ⊗ A, B) into Hom(X, B ⊗ A\*) and close a feedback loop f: A ⊗ C → B ⊗ C into a trace A → B using η<sub>C</sub> and ε<sub>C</sub> (our own). The yanking axioms immediately verify all trace and adjunction identities (our own).

**Wikipedia:** [Compact closed category](https://en.wikipedia.org/wiki/Compact_closed_category). It says: “A symmetric monoidal category (𝐂,⊗,I) is compact closed if every object A∈𝐂 has a dual object. ... Every compact closed category C admits a trace.”

**Sources:**

- Kelly &amp; Laplaza, Coherence for Compact Closed Categories (1980)
- Selinger, A Survey of Graphical Languages for Monoidal Categories (2011)

### The augmented simplex category is the free monoidal category on a monoid

**Remember:** Finite ordinals under ordinal sum carry a universal monoid on 1, so strict monoidal functors Δₐ → B classify all monoids.

*Makes the theorem clean to state or prove.* Rank \#9037. MSC 18M05 (Monoidal categories, symmetric monoidal categories), 18C15, 18N50. arXiv math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The augmented simplex category Δₐ has the finite ordinals, including the empty one, as objects and order-preserving maps as arrows. Ordinal sum, placing one ordinal before the other, makes it strict monoidal. The one-point ordinal 1 is a monoid in it, with the unique maps 1 + 1 → 1 and 0 → 1 as multiplication and unit (our own).

**Problem.** Monoids in a strict monoidal category B are the same as strict monoidal functors Δₐ → B. Monads in a 2-category K are the same as 2-functors into K from BΔₐ, the one-object 2-category whose morphisms form Δₐ.

**How the definition helps.** Each order-preserving map is a tensor of maps n → 1, one per output point, and a monoid sends n → 1 to n-fold multiplication (our own). Associativity and the unit laws make this a strict monoidal functor, and the only one sending 1 to the monoid. The monad case applies this to the endomorphisms of an object of K (our own).

**nLab:** [simplex category](https://ncatlab.org/nlab/show/simplex+category). It says: “thus becomes the universal category-equipped-with-a-monoid, in the sense that for any strict monoidal category”

**Sources:**

- [Saunders Mac Lane, Categories for the Working Mathematician, Graduate Texts in Mathematics 5, Springer](https://doi.org/10.1007/978-1-4757-4721-8)

### Stasheff associahedra organize all parenthesizations into the A∞-operad

**Remember:** Associahedra Kₙ index n-ary parenthesizations, and face gluing builds a contractible operad for homotopy associativity.

*Makes the theorem clean to state or prove.* Rank \#6497. MSC 18M70 (Algebraic operads, cooperads, and Koszul duality), 18M75, 55P48. arXiv math.AT, math.CO. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The n-th Stasheff associahedron Kₙ is the (n − 2)-dimensional convex polytope whose vertices are full parenthesizations of n letters (equivalently triangulations of an (n+1)-gon) and whose faces correspond to partial parenthesizations.

**Problem.** Gluing associahedra along boundary faces forms a topological operad of contractible spaces whose cellular chains are the A∞-operad, characterizing loop spaces ΩY (for grouplike spaces) and homotopy associative algebras.

**How the definition helps.** Each boundary face of Kₙ is a product K<sub>r</sub> × K<sub>s</sub> recording tree grafting, so the cellular boundary operator automatically encodes Stasheff's quadratic A∞-relations while contractibility guarantees uniqueness up to homotopy (our own). Constructing convex polytope realizations of Kₙ and proving the recognition theorem takes the geometric work (our own).

**Wikipedia:** [Associahedron](https://en.wikipedia.org/wiki/Associahedron). It says: “an associahedron Kn is an (n − 2)-dimensional convex polytope in which each vertex corresponds to a way of correctly inserting opening and closing parentheses in a string of n letters, and the edges correspond to single application of the associativity rule.”

**Sources:**

- Stasheff, Homotopy Associativity of H-Spaces I (1963)
- Loday, Realization of the Stasheff Polytope (2004)

### Dagger compact categories make quantum protocols diagrammatic and complete for FdHilb

**Remember:** Linking an involutive dagger † to compact duals makes teleportation diagrammatic and complete for FdHilb.

*Makes the theorem clean to state or prove.* Rank \#6379. MSC 18M40 (Dagger categories, categorical quantum mechanics), 18M10, 81P45. arXiv quant-ph, math.CT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A dagger compact category is a compact closed category equipped with an involutive identity-on-objects contravariant functor †: Cᵒᵖ → C that is symmetric monoidal and links the compact unit and counit via ε<sub>A</sub> = η<sub>A</sub>† ∘ σ.

**Problem.** Dagger compact categories express quantum teleportation, entanglement swapping, and unitarity purely by string-diagram bending, and are equationally complete with respect to finite-dimensional Hilbert spaces (Selinger).

**How the definition helps.** Linking the dagger adjoint to the cup and cap makes Bell states and Bell effects literal daggers of each other, turning quantum teleportation into a single wire-yanking isotopy (our own). The hard work is Selinger's completeness theorem showing that any dagger-compact equation holding in FdHilb is already derivable diagrammatically (our own).

**Wikipedia:** [Dagger compact category](https://en.wikipedia.org/wiki/Dagger_compact_category), [Categorical quantum mechanics](https://en.wikipedia.org/wiki/Categorical_quantum_mechanics). It says: “Selinger showed that dagger compact categories admit a Joyal-Street style diagrammatic language and proved that dagger compact categories are complete with respect to finite dimensional Hilbert spaces”

**Sources:**

- Abramsky &amp; Coecke, A Categorical Semantics of Quantum Protocols (2004)
- Selinger, Finite Dimensional Hilbert Spaces are Complete for Dagger Compact Closed Categories (2012)

### Frobenius–Perron dimension is positive and multiplicative in any fusion category

**Remember:** Defining FPdim(X) as the spectral radius of tensoring by X uses nonnegative matrices to guarantee a positive ring character.

*Makes the theorem clean to state or prove.* Rank \#6018. MSC 18M20 (Fusion categories, modular tensor categories, modular functors), 16T05. arXiv math.QA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A fusion category is a semisimple tensor category with duals and finitely many simple objects, such as the complex representations of a finite group. Tensoring with an object X acts on its Grothendieck ring by a matrix with nonnegative integer entries in the basis of simple objects. The Frobenius–Perron dimension FPdim(X) is the spectral radius of this matrix, which measures how fast the tensor powers of X grow.

**Problem.** In every fusion category, FPdim is defined for every object and is multiplicative, FPdim(X ⊗ Y) = FPdim(X)·FPdim(Y). It is at least 1 for every nonzero object.

**How the definition helps.** The matrices have nonnegative entries, so Frobenius–Perron theory applies whatever the signs of other categorical dimensions. It makes the spectral radii a positive ring homomorphism from the Grothendieck ring to ℝ, hence multiplicative (our own). A simple X and its dual have equal FPdim, and X ⊗ X\* contains the unit, so FPdim(X)² ≥ 1 (our own).

**nLab:** [Frobenius-Perron dimension](https://ncatlab.org/nlab/show/Frobenius-Perron+dimension). It says: “Even in spherical categories where there is a good notion of trace, there is no guarantee that the quantum dimension will be positive.”

**Sources:**

- [Pavel Etingof, Dmitri Nikshych, Viktor Ostrik, On fusion categories, Annals of Math. 162 (2005) 581–642, arXiv:math/0203060](https://arxiv.org/abs/math/0203060)
- [Pavel Etingof, Shlomo Gelaki, Dmitri Nikshych, Victor Ostrik, Tensor categories, Mathematical Surveys and Monographs 205, AMS (2015)](https://doi.org/10.1090/surv/205)

### Endomorphism operads make restriction of algebras ordinary composition

**Remember:** Defining a P-algebra as an operad map P → End(A) turns pulling back algebras along Q → P into simple composition.

*True by definition.* Rank \#6159. MSC 18M60 (Operads (general)). arXiv math.CT, math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The endomorphism operad End(A) has as n-ary operations all maps from n copies of A to A, composed by plugging outputs into inputs. A P-algebra structure on A is an operad map P → End(A).

**Problem.** A map of operads Q → P turns every P-algebra into a Q-algebra on the same object. For example, a commutative algebra is an associative algebra.

**How the definition helps.** Composing a P-algebra P → End(A) with a map Q → P gives an operad map Q → End(A), which is a Q-algebra. For example, the map from the associative to the commutative operad sends multiplication to multiplication, so a commutative algebra is associative (our own).

**nLab:** [endomorphism operad](https://ncatlab.org/nlab/show/endomorphism+operad). It says: “The structure of an algebra over an operad on an object A ∈ C over an operad P is equivalently a morphism of operads ρ: P → End(A)”

**Sources:**

- [J. P. May, The geometry of iterated loop spaces, Lecture Notes in Mathematics 271 (1972)](https://doi.org/10.1007/BFb0067491)

### PROPs generalize operads to multi-input, multi-output algebraic structures

**Remember:** A symmetric strict monoidal category on objects ℕ lets PROPs encode bialgebras and Frobenius algebras with multiple outputs.

*Makes the theorem clean to state or prove.* Rank \#9315. MSC 18M85 (Polycategories/dioperads, properads, PROPs, cyclic operads, modular operads), 18M60. arXiv math.CT, math.QA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A PROP (PROduct and Permutation category, Adams–Mac Lane) is a strict symmetric monoidal category whose objects are the natural numbers with tensor product m ⊗ n = m + n. An algebra over a PROP P in a symmetric monoidal category C is a strict symmetric monoidal functor P → C.

**Problem.** PROPs extend operads (which allow only one output) to govern algebraic structures with both multi-input operations and multi-output cooperations—such as bialgebras, Lie bialgebras, and Frobenius algebras—in any symmetric monoidal category.

**How the definition helps.** Allowing arbitrary morphism spaces P(m, n) from m inputs to n outputs removes the single-output restriction of operads while keeping algebras defined simply as symmetric monoidal functors (our own). Computing resolutions of PROPs is harder than for operads because graphs can contain directed cycles, motivating properads and wheeled PROPs (our own).

**Wikipedia:** [PROP (category theory)](https://en.wikipedia.org/wiki/PROP_%28category_theory%29). It says: “a PROP is a symmetric strict monoidal category whose objects are the natural numbers n identified with the finite sets {0,1,…,n−1} and whose tensor product is given on objects by the addition on numbers.”

**Sources:**

- Mac Lane, Categorical Algebra (1965)
- Markl, Operads and PROPs (2008)

### Dualizable objects define Euler characteristic as the categorical trace of id

**Remember:** Composing coevaluation and evaluation for a dualizable object turns dimension and Euler characteristic into Tr(id).

*Makes the theorem clean to state or prove.* Rank \#1584. MSC 18M05 (Monoidal categories, symmetric monoidal categories), 18M10, 55N10. arXiv math.CT, math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An object X of a symmetric monoidal category with unit I is dualizable if it has a dual X\*. The dual comes with a coevaluation I → X ⊗ X\* and an evaluation X\* ⊗ X → I that cancel each other. The Euler characteristic of X is the trace of the identity: coevaluation, then the swap, then evaluation.

**Problem.** For a bounded complex of finitely generated free modules over a commutative ring, the Euler characteristic is the alternating sum of ranks. For a compact Euclidean neighbourhood retract X, the suspension spectrum Σ∞₊X is dualizable and its Euler characteristic is the alternating sum of Betti numbers.

**How the definition helps.** The Euler characteristic uses only the symmetric monoidal structure, so a strong symmetric monoidal functor preserves it. For free complexes the trace is a sum over degrees, and the graded swap gives the sign (−1)ⁿ in degree n (our own). Dold–Puppe duality makes compact Euclidean neighbourhood retracts dualizable, and rational homology turns the trace into the alternating sum of Betti numbers (our own).

**nLab:** [Euler characteristic](https://ncatlab.org/nlab/show/Euler+characteristic). It says: “Since the categorical definition is purely in terms of the symmetric monoidal structure, Euler characteristics are preserved by any symmetric monoidal functor (as long as enough of its structure maps are isomorphisms).”

**Sources:**

- [K. Ponto, M. Shulman, Traces in symmetric monoidal categories, Expositiones Mathematicae 32 (2014), arXiv:1107.6032](https://arxiv.org/abs/1107.6032)

### Cartesian products force a unique commutative comonoid on every object

**Remember:** When tensor is the categorical product and unit is terminal, deletion and projections force the diagonal as unique comonoid.

*True by definition.* Rank \#7666. MSC 18M05 (Monoidal categories, symmetric monoidal categories). arXiv math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** In a cartesian monoidal category the tensor is the product and the unit is terminal, so a map into X × X is a pair of maps into X. A comonoid on X is a coassociative copy map X → X × X with a deletion map X → I. Deleting either output after copying must give back the identity of X.

**Problem.** In a cartesian monoidal category every object has exactly one comonoid structure. Copying is unchanged by swapping the outputs, and every map preserves copying and deletion.

**How the definition helps.** Deletion must be the unique map to the terminal object, and deleting one output of a pair is a projection. So both components of the copy map are the identity, and the copy map is the diagonal. The diagonal satisfies the laws, is unchanged by swapping outputs, and commutes with every map.

**nLab:** [Markov category](https://ncatlab.org/nlab/show/Markov+category), [Fox's theorem](https://ncatlab.org/nlab/show/Fox%27s+theorem). It says: “In a cartesian monoidal category every object is equipped with a unique commutative comonoid structure, defined in terms of the universal property of the product.”

**Sources:**

- [T. Fox, Coalgebras and cartesian categories, Communications in Algebra 4 (1976)](https://doi.org/10.1080/00927877608822127)

### A dualizing object in a \*-autonomous category models linear logic and duality

**Remember:** Defining A\* = \[A, ⊥\] with A → A\*\* invertible gives involutive de Morgan duality and models multiplicative linear logic.

*True by definition.* Rank \#6432. MSC 18M10 (Traced monoidal categories, compact closed categories, star-autonomous categories), 18M45. arXiv math.CT, math.LO. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A \*-autonomous category (Barr) is a symmetric monoidal closed category equipped with a dualizing object ⊥ such that the canonical morphism A → \[\[A, ⊥\], ⊥\] is an isomorphism for every object A.

**Problem.** In any \*-autonomous category, the functor (−)\* = \[−, ⊥\] is a contravariant self-equivalence inducing a second tensor (par) dual to ⊗, furnishing categorical semantics for multiplicative linear logic and abstracting Verdier duality.

**How the definition helps.** Asking double evaluation into ⊥ to be an isomorphism makes involutive negation hold by definition, which immediately induces the de Morgan dual connective A ⅋ B = (A\* ⊗ B\*)\* without forcing ⊥ ≅ I as in compact closed categories (our own). Checking that categories like coherence spaces or stereotype spaces have a dualizing object takes the concrete analysis (our own).

**Wikipedia:** [\*-autonomous category](https://en.wikipedia.org/wiki/%2A-autonomous_category). It says: “In mathematics, a \*-autonomous (read "star-autonomous") category is a symmetric monoidal closed category equipped with a dualizing object ⊥. ... Various models of linear logic form \*-autonomous categories”

**Sources:**

- Barr, \*-Autonomous Categories (1979)
- Seely, Linear Logic, \*-Autonomous Categories and Cofree Coalgebras (1989)

### Encircling loop actions diagonalize the fusion ring in a modular category

**Remember:** Looping strands by simple objects identifies the fusion ring with End(id), diagonalizing fusion via the S-matrix (Verlinde).

*True by definition.* Rank \#9853. MSC 18M20 (Fusion categories, modular tensor categories, modular functors), 81T40. arXiv math.QA, math-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** In a complex ribbon fusion category, the loop action of an object U encircles the strand of each object with a loop labelled U. It is a natural endomorphism of the identity functor. The category is modular when the loop action is an isomorphism from the fusion algebra, spanned by the simple objects, to these endomorphisms (our own formulation).

**Problem.** In a modular complex ribbon fusion category, let S(i, j) be the trace of the double exchange of simple objects i and j. With 1 the unit object, the functions i ↦ S(i, j)/S(1, j) identify the fusion algebra with a product of copies of ℂ, one per j.

**How the definition helps.** On a simple object the loop acts by a scalar, since simple objects have only scalar endomorphisms. Encircling by U and then by V equals encircling by U ⊗ V, so the scalars multiply. Closing the strand j multiplies its scalar by the dimension S(1, j) and gives S(i, j), so the scalar is S(i, j)/S(1, j) (our own). Modularity, which is equivalent to invertibility of S, makes this an isomorphism onto one copy of ℂ per simple j.

**nLab:** [modular tensor category](https://ncatlab.org/nlab/show/modular+tensor+category). It says: “straight V-line encircled by U-loop”

**Sources:**

- [Yi-Zhi Huang, Rigidity and modularity of vertex tensor categories](https://doi.org/10.1142/S0219199708003083)

### Day convolution extends monoidal structure to presheaves so Yoneda is monoidal

**Remember:** Left Kan extending ⊗ from C to presheaves makes the Yoneda embedding strong monoidal with a closed tensor product.

*True by definition. Confidence: medium.* Rank \#8388. MSC 18M05 (Monoidal categories, symmetric monoidal categories), 18F20. arXiv math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Day convolution is the tensor product of set-valued presheaves on a small monoidal category C that preserves colimits in each variable. It sends the representables Hom(−, X) and Hom(−, Y) to Hom(−, X ⊗ Y), and its unit is Hom(−, I) for the unit I of C.

**Problem.** The Yoneda embedding sends X to Hom(−, X). It sends the tensor of C to Day convolution, and the unit of C to the unit of Day convolution, up to isomorphism.

**How the definition helps.** On representables Day convolution gives Hom(−, X ⊗ Y) and the unit Hom(−, I), and these are the structure isomorphisms of a strong monoidal Yoneda embedding. The density theorem writes every presheaf as a colimit of representables, which gives the extension formula (our own).

**nLab:** [Day convolution](https://ncatlab.org/nlab/show/Day+convolution). It says: “The Yoneda embedding constitutes a strong monoidal functor”

**Sources:** none listed.

### No-cloning means linear tensor products admit no natural diagonal

**Remember:** Naturality of a cloning map d: V → V ⊗ V forces c²d = cd under scaling, killing d and proving categorical no-cloning.

*Makes the theorem clean to state or prove.* Rank \#5470. MSC 18M40 (Dagger categories, categorical quantum mechanics), 81P45. arXiv quant-ph, math.CT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A uniform cloning family is a linear map d(V): V → V ⊗ V for each complex vector space V, with (f ⊗ f)d(V) = d(W)f for every linear f: V → W. The maps must also be coassociative and cocommutative, with d(ℂ)(1) = 1 ⊗ 1 (our own).

**Problem.** Complex vector spaces with their tensor product admit no uniform cloning family.

**How the definition helps.** For f equal to c times the identity, the definition says c²d(V) = c·d(V), since f ⊗ f scales by c². Taking c = 2 gives 4d(V) = 2d(V), so every d(V) is zero (our own). This contradicts d(ℂ)(1) = 1 ⊗ 1.

**nLab:** [no-cloning theorem](https://ncatlab.org/nlab/show/no-cloning+theorem). It says: “Quantum theoretically, this effect is ultimately due to the non-cartesian nature of the tensor product of vector/Hilbert spaces of quantum states (category theoretically it refers to this tensor product lacking natural diagonal morphisms)”

**Sources:**

- [S. Abramsky, No-Cloning in categorical quantum mechanics, in: Semantic Techniques for Quantum Computation, CUP (2009), arXiv:0910.2401](https://arxiv.org/abs/0910.2401)
- [W. K. Wootters, W. H. Zurek, A single quantum cannot be cloned, Nature 299 (1982) 802–803](https://doi.org/10.1038/299802a0)

### Strong universal tensors make representable multicategories monoidal

**Remember:** Factoring multimorphisms in any surrounding context gives associators and pentagon coherence for free in multicategories.

*Makes the theorem clean to state or prove.* Rank \#3712. MSC 18M65 (Non-symmetric operads, multicategories, generalized multicategories), 18M05. arXiv math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** In a multicategory, a tensor of A and B is an object A ⊗ B with a map (A, B) → A ⊗ B. Every multimorphism with A, B as adjacent inputs must factor uniquely through it, whatever other inputs surround them. A representable multicategory has such a tensor for every pair, and a unit object that does the same for the empty list.

**Problem.** In a representable multicategory, the tensor products defined by this universal property are associative and unital up to coherent isomorphism. So representable multicategories are equivalent to monoidal categories (Hermida).

**How the definition helps.** Because A, B can be replaced inside any longer list, both (A ⊗ B) ⊗ C and A ⊗ (B ⊗ C) represent the multimorphisms (A, B, C) → X. Uniqueness of representing objects gives the associator, and uniqueness of factorizations gives its coherence. The plain universal property, for maps (A, B) → X alone, defines A ⊗ B but does not give associativity.

**nLab:** [tensor product](https://ncatlab.org/nlab/show/tensor+product), [representable multicategory](https://ncatlab.org/nlab/show/representable+multicategory). It says: “For this we need the stronger property that any multilinear map D₁,…,Dₘ,A,B,E₁,…,Eₙ → C factors uniquely through A,B → A⊗B via a multilinear map D₁,…,Dₘ, A⊗B ,E₁,…,Eₙ → C.”

**Sources:**

- [Claudio Hermida, Representable multicategories, Adv. Math. 151 (2000) 164–225](https://doi.org/10.1006/aima.1999.1877)
- [Claudio Hermida, From coherent structures to universal properties, J. Pure Appl. Algebra 165 (2001) 7–61, arXiv:math/0006161](https://arxiv.org/abs/math/0006161)

### Linear exponential comonads let every !-coalgebra copy and delete

**Remember:** Giving cofree !-coalgebras compatible comonoids makes all !-coalgebras cartesian monoidal and proves Seely's isomorphism.

*Makes the theorem clean to state or prove.* Rank \#8011. MSC 18M45 (Categorical aspects of linear logic), 03B47, 18C15. arXiv math.LO, math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A linear exponential comonad ! is a symmetric monoidal comonad whose cofree coalgebras !A carry natural commutative comonoids, a copy map !A → !A ⊗ !A and a deletion !A → I. These must be monoidal natural transformations and coalgebra maps, and the comultiplication !A → !!A must preserve them.

**Problem.** For a linear exponential comonad !, every !-coalgebra is a comonoid, so the category of !-coalgebras is cartesian monoidal. If the linear category has finite products, the Seely isomorphism !(A × B) ≅ !A ⊗ !B follows.

**How the definition helps.** A coalgebra a: A → !A copies by a, then cofree copying, then the counit on each output, and deletes by a then cofree deletion (our own). The axioms make these natural compatible comonoids, so the tensor product is the cartesian product of coalgebras. The cofree functor is right adjoint to forgetting, so it preserves products, giving !(A × B) ≅ !A ⊗ !B (our own).

**nLab:** [!-modality](https://ncatlab.org/nlab/show/%21-modality). It says: “It follows automatically that all !-coalgebras are comonoids, and therefore that the category of all !-coalgebras (not just the cofree ones) is cartesian monoidal.”

**Sources:**

- [N. Benton, G. Bierman, V. de Paiva, M. Hyland, Linear λ-calculus and categorical models revisited, Computer Science Logic 1992, Lecture Notes in Computer Science 702 (1993) 61–84](https://doi.org/10.1007/3-540-56992-8_6)

### The pentagon for a twisted G-graded associator is the group 3-cocycle law

**Remember:** Multiplying the associator of G-graded spaces by ω(g,h,k) turns the monoidal pentagon directly into the 3-cocycle identity.

*True by definition.* Rank \#7907. MSC 18M20 (Fusion categories, modular tensor categories, modular functors), 20J06. arXiv math.QA, math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let G be a finite group and ω: G × G × G → ℂˣ a function. The category Vec<sub>G</sub><sup>ω</sup> has G-graded vector spaces as objects and the usual graded tensor product. Its associator on simple objects δ<sub>g</sub>, δ<sub>h</sub>, δ<sub>k</sub> is multiplication by ω(g, h, k).

**Problem.** Vec<sub>G</sub><sup>ω</sup> is a monoidal category exactly when ω is a normalized 3-cocycle of G. It is then a fusion category whose simple objects are the elements of G.

**How the definition helps.** Each tensor product of simple objects is one-dimensional, so the pentagon axiom on δ<sub>g</sub>, δ<sub>h</sub>, δ<sub>k</sub>, δ<sub>l</sub> is one equation of numbers. That equation is ω(h,k,l) ω(g,hk,l) ω(g,h,k) = ω(gh,k,l) ω(g,h,kl), the 3-cocycle identity (our own computation). The triangle axiom asks only that ω is normalized (our own). The remaining work is small: each δ<sub>g</sub> is invertible, so duals exist.

**nLab:** [fusion category](https://ncatlab.org/nlab/show/fusion+category). It says: “the above construction but with associator multiplied by the 3-cocycle applied to the G-degrees of the 3 factors is again a fusion category”

**Sources:**

- [P. Etingof, D. Nikshych and V. Ostrik, On fusion categories, Annals of Mathematics 162 (2005), 581–642](https://doi.org/10.4007/annals.2005.162.581)

### The Frobenius law makes every Frobenius monoid canonically self-dual

**Remember:** Coupling a monoid and comonoid by the Frobenius law builds evaluation and coevaluation, making it self-dual.

*True by definition.* Rank \#11741. MSC 18M05 (Monoidal categories, symmetric monoidal categories), 16D40. arXiv math.CT, math.RA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Frobenius monoid is an object with a monoid structure (μ, η) and a comonoid structure (δ, ε) satisfying the Frobenius law (1 ⊗ μ)(δ ⊗ 1) = δμ = (μ ⊗ 1)(1 ⊗ δ). Its pairing is εμ and its copairing is δη.

**Problem.** Every Frobenius monoid is its own dual, with the pairing εμ as evaluation and the copairing δη as coevaluation. Over a commutative ring k, its underlying module is a direct summand of a finite free k-module.

**How the definition helps.** The Frobenius law, then the unit and counit laws, give both triangle identities for εμ and δη, so the object is its own dual. Over k, write δη(1) = ∑ xᵢ ⊗ yᵢ, and one triangle identity gives x = ∑ xᵢ ε(yᵢ x) (our own). So x ↦ (ε(yᵢ x))ᵢ splits the module off a finite free module (our own).

**nLab:** [Frobenius algebra](https://ncatlab.org/nlab/show/Frobenius+algebra). It says: “A Frobenius algebra A in a monoidal category is an object dual to itself.”

**Sources:** none listed.

### The Chu construction freely builds \*-autonomous categories for linear logic

**Remember:** Pairing objects with test objects via A ⊗ X → K embeds any closed category with pullbacks into a \*-autonomous one.

*Makes the theorem clean to state or prove.* Rank \#11050. MSC 18M45 (Categorical aspects of linear logic), 18M10. arXiv math.CT, math.LO. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Given a symmetric monoidal closed category V with pullbacks and a fixed object K, the Chu category Chu(V, K) has objects (A, X, r: A ⊗ X → K) and morphisms (f: A → B, g: Y → X) satisfying r<sub>B</sub>(f ⊗ id) = r<sub>A</sub>(id ⊗ g).

**Problem.** For any such V and K, Chu(V, K) is a \*-autonomous category with involution (A, X, r)\* = (X, A, r ∘ σ) into which V embeds fully faithfully, supplying universal models of linear logic and generalizing topological spaces.

**How the definition helps.** Built-in symmetry between forward objects A and backward test objects X makes the involutive duality (−)\* a literal swap of coordinates, so double negation holds on the nose (our own). Checking the closed tensor product uses pullbacks in V to enforce the adjointness condition on pairings (our own).

**Wikipedia:** [Chu space](https://en.wikipedia.org/wiki/Chu_space). It says: “The name is due to Po-Hsiang Chu, who originally constructed a verification of autonomous categories as a graduate student under the direction of Michael Barr in 1979.”

**Sources:**

- Barr, \*-Autonomous Categories, Appendix by P.-H. Chu (1979)
- Pratt, Chu Spaces from the Representational Viewpoint (1999)

### Rig categories with distributive tensors strictify to semi-strict models

**Remember:** Axiomatizing coherent distributors A ⊗ (B ⊕ C) ≃ (A ⊗ B) ⊕ (A ⊗ C) lets every rig category strictify to a semi-strict one.

*Makes the theorem clean to state or prove.* Rank \#12663. MSC 18M50 (Bimonoidal, skew-monoidal, duoidal categories), 18M05. arXiv math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A rig (or bimonoidal) category is a category equipped with two monoidal structures (⊕, 0) and (⊗, 1), where ⊕ is symmetric, together with coherent natural distributivity isomorphisms A ⊗ (B ⊕ C) ≃ (A ⊗ B) ⊕ (A ⊗ C) and annihilators A ⊗ 0 ≃ 0.

**Problem.** Every rig category is equivalent to a semi-strict rig category in which both monoidal structures, both annihilators, and one distributor are strict equalities (Laplaza coherence), enabling multiplicative infinite loop space machines.

**How the definition helps.** Building Laplaza's pentagon and hexagon distributivity axioms into the definition ensures that formal composites of sums and products commute consistently, matching the equational theory of rigs (our own). Strictifying both distributors simultaneously is obstructed by symmetries, so semi-strictification is sharp (our own).

**Wikipedia:** [Rig category](https://en.wikipedia.org/wiki/Rig_category). It says: “In category theory, a rig category (also known as bimonoidal category or 2-rig) is a category equipped with two monoidal structures, one distributing over the other. ... Any rig category is equivalent to a semi-strict one.”

**Sources:**

- Laplaza, Coherence for Distributivity (1972)
- Johnson &amp; Yau, Bimonoidal Categories, Eₙ-Monoidal Categories, and Algebraic K-Theory (2024)

### Petri nets present free symmetric monoidal categories for concurrent processes

**Remember:** Taking places as objects and transitions as arrows turns a Petri net into a free symmetric monoidal category.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8774. MSC 18M35 (Categories of networks and processes, compositionality), 18M05. arXiv math.CT, cs.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Petri net is a directed bipartite graph of places (resources) and transitions (events consuming and producing multisets of tokens). Categorically, places generate objects and transitions generate morphisms of a free symmetric monoidal category (Meseguer–Montanari).

**Problem.** Concurrent execution traces of a Petri net up to swapping independent transitions correspond precisely to morphisms in the free commutative/symmetric monoidal category generated by the net, making compositional network gluing functorial.

**How the definition helps.** Encoding parallel token markings as tensor products and firing transitions as morphisms makes independence of concurrent events automatic via the monoidal interchange law (our own). Open Petri nets then compose cleanly along shared boundary places via structured cospans (our own). Comparing individual-token vs collective-token semantics requires care with symmetries (our own).

**Wikipedia:** [Petri net](https://en.wikipedia.org/wiki/Petri_net). It says: “A Petri net is a directed bipartite graph that has two types of elements: places and transitions. ... Petri nets have an exact mathematical definition of their execution semantics, with a well-developed mathematical theory for process analysis.”

**Sources:**

- Meseguer &amp; Montanari, Petri Nets Are Monoids (1990)
- Baez &amp; Master, Open Petri Nets (2020)

### Traced monoidal categories axiomatize feedback and embed freely into compact ones

**Remember:** Axiomatizing partial trace X ⊗ U → Y ⊗ U gives feedback loops and builds a free compact closure via Int(C).

*Makes the theorem clean to state or prove.* Rank \#13090. MSC 18M10 (Traced monoidal categories, compact closed categories, star-autonomous categories). arXiv math.CT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A traced symmetric monoidal category equips a symmetric monoidal category C with a family of trace operations sending morphisms f : X ⊗ U → Y ⊗ U to Tr<sup>U</sup>(f) : X → Y obeying naturality, vanishing, superposing, and yanking axioms.

**Problem.** Every compact closed category admits a canonical trace, and conversely Joyal–Street–Verity's Int construction embeds any traced monoidal category C fully faithfully into a free compact closed category Int(C) of formal pairs (X⁺, X⁻).

**How the definition helps.** The yanking and naturality axioms capture closing a wire into a feedback loop without requiring dual objects to exist beforehand, so forming formal positive/negative object pairs supplies all duals freely (our own). Verifying the trace axioms moves to fixed-point operators, knot invariants, or partial-trace formulas (our own).

**Wikipedia:** [Traced monoidal category](https://en.wikipedia.org/wiki/Traced_monoidal_category), [Compact closed category](https://en.wikipedia.org/wiki/Compact_closed_category). It says: “Every compact closed category admits a trace (see Categorical trace). Given a traced monoidal category C, the Int construction generates the free (in some bicategorical sense) compact closure Int(C) of C.”

**Sources:**

- A. Joyal, R. Street, and D. Verity, Traced monoidal categories, Math. Proc. Cambridge Philos. Soc. 119 (1996) 447–468

### Inner horn fillers define quasi-categories with composites unique up to homotopy

**Remember:** Inner horn fillers Λⁿ<sub>k</sub> (0 &lt; k &lt; n) make composites exist uniquely up to a contractible space of choices.

*True by definition.* Rank \#2182. MSC 18N60 ((∞,1)-categories (quasi-categories, Segal spaces, etc.); ∞-topoi, stable ∞-categories), 55U10. arXiv math.CT, math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A quasi-category (or ∞-category) is a simplicial set in which every inner horn Λⁿ<sub>k</sub> → X (for 0 &lt; k &lt; n) admits a filler Δⁿ → X. When fillers are strictly unique, X is the nerve of an ordinary category.

**Problem.** The nerve of a category, whose n-simplices are the strings of n composable arrows, is a quasi-category in which every inner horn has exactly one filler. Conversely, a simplicial set with this property is isomorphic to the nerve of a category. In every quasi-category X the restriction map Fun(Δ\[2\], X) → Fun(Λ¹\[2\], X) is a trivial Kan fibration, so the composites of two arrows form a contractible space (Joyal).

**How the definition helps.** So a quasi-category is a nerve with 'exactly one filler' weakened to 'at least one'. In a nerve the filler for n = 2 is g∘f, and the unique fillers for n = 3 give (h∘g)∘f = h∘(g∘f) (our own check). Outer horns are left out on purpose. In a nerve, a filler of the outer horn made of f: x → y and the identity of x is a left inverse of f, so all horns fill only for a groupoid. The work moves into Joyal's theorem.

**Wikipedia:** [Quasi-category](https://en.wikipedia.org/wiki/Quasi-category). It says: “The nerve of a category is a quasi-category with the extra property that the filling of any inner horn is unique. Conversely a quasi-category such that any inner horn has a unique filling is isomorphic to the nerve of some category.”

**Sources:**

- [J. M. Boardman and R. M. Vogt, Homotopy Invariant Algebraic Structures on Topological Spaces, Lecture Notes in Mathematics 347, Springer, 1973](https://doi.org/10.1007/BFb0068547)
- [A. Joyal, Quasi-categories and Kan complexes, Journal of Pure and Applied Algebra 175 (2002) 207–222](https://doi.org/10.1016/S0022-4049(02)00135-4)

### Quillen model categories make the homotopy category locally small and computable

**Remember:** Packaging weak equivalences, fibrations, and cofibrations with lifting laws makes Ho(M) locally small.

*Makes the theorem clean to state or prove.* Rank \#361. MSC 18N40 (Homotopical algebra, Quillen model categories, derivators), 18N55, 55U35. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** In a model category, an object X is fibrant-cofibrant if X → 1 is a fibration and 0 → X is a cofibration, for 1 terminal and 0 initial. Two maps X → Y are homotopic if one map from a cylinder object, a stand-in for X × \[0, 1\], restricts to both.

**Problem.** If C has a model structure with weak equivalences W, every morphism of the homotopy category C\[W⁻¹\] is a homotopy class of maps between fibrant-cofibrant replacements. So C\[W⁻¹\] has a set of morphisms between any two objects when C does.

**How the definition helps.** Between fibrant-cofibrant objects, homotopy is an equivalence relation on the ordinary set of maps (our own). Quillen's theorem identifies the maps of C\[W⁻¹\] with the homotopy classes of maps between fibrant-cofibrant replacements (our own). A quotient of a set is a set, so each hom of the localization is a set. Without a model structure, the zigzags of a localization need not form a set.

**nLab:** [homotopy category of a model category](https://ncatlab.org/nlab/show/homotopy+category+of+a+model+category), [homotopy category](https://ncatlab.org/nlab/show/homotopy+category), [model category](https://ncatlab.org/nlab/show/model+category). It says: “A model category structure (𝒞(W,Fib,Cof)) on some category 𝒞 is a means to guarantee the local smallness and to improve the tractability of the homotopy category”

**Sources:**

- [Daniel Quillen, Homotopical Algebra, Lecture Notes in Mathematics 43, Springer (1967)](https://doi.org/10.1007/BFb0097438)

### Simplicial sets encode spaces as presheaves on finite ordinals Δ

**Remember:** A simplicial set is a functor Δ<sup>op</sup> → Set, replacing topology with algebraic face and degeneracy maps.

*True by definition.* Rank \#557. MSC 18N50 (Simplicial sets, simplicial objects), 55U10. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The simplex category Δ has finite nonempty ordinals \[n\] = {0 &lt; 1 &lt; ... &lt; n} and order-preserving maps. A simplicial set is a functor Δ<sup>op</sup> → Set, equivalently sets X<sub>n</sub> of n-simplices with face and degeneracy maps obeying the simplicial identities.

**Problem.** The face and degeneracy maps of a simplicial set satisfy the simplicial identities: d<sub>i</sub> d<sub>j</sub> = d<sub>j−1</sub> d<sub>i</sub> for i &lt; j; s<sub>i</sub> s<sub>j</sub> = s<sub>j+1</sub> s<sub>i</sub> for i ≤ j; d<sub>i</sub> s<sub>j</sub> = s<sub>j−1</sub> d<sub>i</sub> for i &lt; j; d<sub>i</sub> s<sub>j</sub> is the identity for i = j and for i = j + 1; d<sub>i</sub> s<sub>j</sub> = s<sub>j</sub> d<sub>i−1</sub> for i &gt; j + 1. Conversely, sets Xₙ with maps d<sub>i</sub> and s<sub>i</sub> that satisfy these identities come from exactly one simplicial set. A map of simplicial sets, that is, a natural transformation, is a family of maps Xₙ → Yₙ that commutes with every d<sub>i</sub> and every s<sub>i</sub>.

**How the definition helps.** The functor definition holds all the compatibilities at once. For a space T, the n-simplices of Sing(T) are the continuous maps from the standard simplex Δⁿ to T. A morphism \[m\] → \[n\] acts through the affine map Δᵐ → Δⁿ that it gives on the vertices, so Sing(T) is a simplicial set with no identities to check (our own example). The identities are equalities between composites in Δ. The work is the converse. Every morphism of Δ factors in exactly one way as a surjection followed by an injection. So the injections that miss one value and the surjections that repeat one value generate Δ, and the identities give all the relations between them (our own).

**Wikipedia:** [Simplicial set](https://en.wikipedia.org/wiki/Simplicial_set). It says: “Conversely, given a sequence of sets Xₙ together with maps d<sub>n,i</sub> : Xₙ → Xₙ₋₁ and s<sub>n,i</sub> : Xₙ → Xₙ₊₁ that satisfy the simplicial identities, there is a unique simplicial set X that has these face and degeneracy maps. So the identities provide an alternative way to define simplicial sets.”

**Sources:**

- [S. Eilenberg and J. A. Zilber, Semi-simplicial complexes and singular homology, Annals of Mathematics 51 (1950) 499–513](https://doi.org/10.2307/1969364)

### Horn filling defines Kan complexes so homotopy groups become combinatorial

**Remember:** Requiring every simplicial horn Λᵏₙ → X to fill to Δⁿ makes Kan complexes fibrant models of spaces with combinatorial πₙ.

*Makes the theorem clean to state or prove.* Rank \#4413. MSC 18N50 (Simplicial sets, simplicial objects), 55U10. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Kan fibration of simplicial sets is a map with the right lifting property against all horn inclusions Λᵏₙ ↪︎ Δⁿ (0 ≤ k ≤ n). A Kan complex is a simplicial set X whose map to the point is a Kan fibration, meaning every horn in X extends to an n-simplex.

**Problem.** Kan complexes are precisely the fibrant objects of the standard model structure on simplicial sets, model all homotopy types (∞-groupoids), and admit purely combinatorial homotopy groups πₙ(X, x) matching those of their geometric realization.

**How the definition helps.** All-horn filling supplies composites and inverses of simplices directly, making simplicial homotopy an equivalence relation and giving πₙ(X, x) a group law without leaving combinatorics (our own). Proving that geometric realization and Sing induce a Quillen equivalence with topological spaces is Milnor and Quillen's theorem (our own).

**Wikipedia:** [Kan fibration](https://en.wikipedia.org/wiki/Kan_fibration). It says: “A simplicial set X is called a Kan complex if the map from X→{∗}, the one-point simplicial set, is a Kan fibration. ... The homotopy groups of a fibrant simplicial set may be defined combinatorially, using horns, in a way that agrees with the homotopy groups of the topological space which realizes it.”

**Sources:**

- Kan, Abstract Homotopy I (1955)
- Goerss &amp; Jardine, Simplicial Homotopy Theory (1999)

### Grothendieck's homotopy hypothesis identifies weak ∞-groupoids with spaces

**Remember:** Taking points, paths, and higher homotopies as invertible cells identifies weak ∞-groupoids with homotopy types.

*Makes the theorem clean to state or prove.* Rank \#6237. MSC 18N20 (Tricategories, weak n-categories, coherence, semi-strictification), 18N60, 55P15. arXiv math.CT, math.AT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** An ∞-groupoid is a weak ∞-category in which every k-morphism for k ≥ 1 is invertible up to higher equivalence; for any space X, its fundamental ∞-groupoid Π<sub>∞</sub>(X) has points as objects, paths as 1-morphisms, and higher homotopies as k-morphisms.

**Problem.** Grothendieck's homotopy hypothesis asserts that the homotopy theory of weak ∞-groupoids is equivalent to the homotopy theory of topological spaces (CW complexes up to weak homotopy equivalence).

**How the definition helps.** Keeping all higher paths and homotopies instead of quotienting by homotopy turns spaces into algebraic ∞-groupoids, guiding every modern model of higher categories (Kan complexes satisfy it by Quillen's equivalence) (our own). Proving it for purely algebraic globular definitions of weak ∞-groupoids is a major subtle theorem (and fails for strict ∞-groupoids, which miss the Whitehead bracket) (our own).

**Wikipedia:** [Homotopy hypothesis](https://en.wikipedia.org/wiki/Homotopy_hypothesis). It says: “In category theory, a branch of mathematics, Grothendieck's homotopy hypothesis states, homotopy-theoretically speaking, that the ∞-groupoids are spaces.”

**Sources:**

- Grothendieck, Pursuing Stacks (1983)
- Baez, The Homotopy Hypothesis (2007)

### The nerve embeds small categories into simplicial sets and builds classifying spaces

**Remember:** The nerve N(C) of composable chains embeds Cat fully faithfully in sSet and turns natural maps into homotopies.

*True by definition.* Rank \#4524. MSC 18N50 (Simplicial sets, simplicial objects), 18A05, 55R35. arXiv math.CT, math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The nerve N(C) of a small category C is the simplicial set whose n-simplices are strings of n composable morphisms (functors \[n\] → C), with face maps given by composition or omission and degeneracies by inserting identities.

**Problem.** The nerve functor embeds Cat fully faithfully into simplicial sets, turns natural transformations into simplicial homotopies (so adjoint functors induce homotopy equivalences of classifying spaces BC = \|N(C)\|), and recovers BG for a discrete group.

**How the definition helps.** Because a natural transformation F ⇒ G is a functor C × \[1\] → D and N preserves products, it immediately becomes a simplicial homotopy N(C) × Δ¹ → N(D) (our own). Characterizing the image of N as simplicial sets with unique inner horn fillers (or strict Segal maps) bridges directly to quasi-categories (our own).

**Wikipedia:** [Nerve (category theory)](https://en.wikipedia.org/wiki/Nerve_%28category_theory%29). It says: “the nerve N(C) of a small category C is a simplicial set constructed from the objects and morphisms of C. The geometric realization of this simplicial set is a topological space, called the classifying space of the category C. ... a natural transformation between two such functors induces a homotopy between the induced maps.”

**Sources:**

- Segal, Classifying Spaces and Spectral Sequences (1968)
- Quillen, Higher Algebraic K-theory I (1973)

### Lifting duality makes left and right Quillen adjunction tests equivalent

**Remember:** Adjunction transposes lifting squares, so L preserving (acyclic) cofibrations matches R preserving (acyclic) fibrations.

*True by definition.* Rank \#4034. MSC 18N40 (Homotopical algebra, Quillen model categories, derivators), 55U35. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Quillen adjunction is an adjunction L ⊣ R between model categories whose left adjoint L preserves cofibrations and acyclic cofibrations, those that are also weak equivalences.

**Problem.** An adjunction between model categories is Quillen exactly when its right adjoint preserves fibrations and acyclic fibrations.

**How the definition helps.** Adjunction turns a lifting square for L(f) against g into a lifting square for f against R(g), and one has a filler exactly when the other does (our own). Cofibrations are detected by lifting against acyclic fibrations, and acyclic cofibrations by lifting against fibrations. So L preserves the first pair exactly when R preserves the second (our own).

**nLab:** [Quillen adjunction](https://ncatlab.org/nlab/show/Quillen+adjunction). It says: “A left adjoint L between model categories preserves acyclic cofibrations precisely if its right adjoint R preserves fibrations.”

**Wikipedia:** [Model category](https://en.wikipedia.org/wiki/Model_category). It says: “F preserves cofibrations and acyclic cofibrations or, equivalently by the closed model axioms, such that G preserves fibrations and acyclic fibrations.”

**Sources:**

- [D. G. Quillen, Homotopical Algebra, Lecture Notes in Mathematics 43, Springer, 1967](https://doi.org/10.1007/BFb0097438)

### Strictification makes every weak bicategory biequivalent to a strict 2-category

**Remember:** Bicategories relax associativity to coherent 2-isomorphisms, yet every bicategory is biequivalent to a strict 2-category.

*Makes the theorem clean to state or prove.* Rank \#3885. MSC 18N20 (Tricategories, weak n-categories, coherence, semi-strictification), 18N10. arXiv math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A strict 2-category is a category enriched over Cat, with strictly associative horizontal composition. A bicategory (weak 2-category, Bénabou) relaxes horizontal associativity and unit laws to coherent invertible 2-morphisms.

**Problem.** Coherence theorem for bicategories (Mac Lane–Paré): every bicategory is biequivalent to a strict 2-category, generalizing Mac Lane's strictification theorem for monoidal categories.

**How the definition helps.** Allowing coherent 2-isomorphisms lets natural examples like spans, bimodules, and cobordisms form bicategories directly, while the bicategorical Yoneda embedding into pseudofunctors replaces any bicategory by an equivalent strict 2-category (our own). Verifying that the Yoneda embedding is locally an equivalence takes the coherence bookkeeping (our own).

**Wikipedia:** [2-category](https://en.wikipedia.org/wiki/2-category). It says: “A weak 2-category or a bicategory can be defined exactly the same way a strict 2-category is defined except that the horizontal composition is required to be associative up to a coherent isomorphism. ... Every bicategory is "biequivalent" to a 2-category.”

**Sources:**

- Bénabou, Introduction to Bicategories (1967)
- Mac Lane &amp; Paré, Coherence for Bicategories and Indexed Categories (1985)

### Weak factorization systems compress model category axioms into two lifting pairs

**Remember:** Dropping uniqueness of lifting fillers gives weak factorization systems, compressing model axioms into two pairs.

*True by definition.* Rank \#6162. MSC 18N45 (Categories of fibrations, relations to K-theory, relations to type theory), 18N40, 18A32. arXiv math.CT, math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A weak factorization system (E, M) in a category C consists of two morphism classes such that every arrow factors as an E-map followed by an M-map, E is exactly the class with the left lifting property against M, and M has the right lifting property against E.

**Problem.** A Quillen model structure on a bicomplete category is equivalently a triple (W, C, F) where W satisfies two-out-of-three and both (C ∩ W, F) and (C, F ∩ W) are weak factorization systems, automatically closing cofibrations under pushouts and retracts.

**How the definition helps.** Defining each class as the exact lifting partner of the other makes stability under pushouts, pullbacks, transfinite composition, and retracts a one-line formal check, eliminating Quillen's older retract axioms (our own). Constructing factorizations from a generating set uses Quillen's small object argument (our own).

**Wikipedia:** [Factorization system](https://en.wikipedia.org/wiki/Factorization_system). It says: “A weak factorization system (E, M) for a category C consists of two classes of morphisms E and M of C ... This notion leads to a succinct definition of model categories: ... (C∩W,F) is a weak factorization system, (C,F∩W) is a weak factorization system”

**Sources:**

- Joyal &amp; Tierney, Quasi-Categories vs Segal Spaces (2007)
- Riehl, Categorical Homotopy Theory (2014)

### Categorification lifts numerical identities to natural isomorphisms and homologies

**Remember:** Replacing numbers by objects and equations by coherent isomorphisms lifts invariants like Jones to functorial homology.

*Makes the theorem clean to state or prove.* Rank \#5816. MSC 18N25 (Categorification), 18F30. arXiv math.QA, math.CT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Categorification replaces sets with categories, functions with functors, and equalities with coherent natural isomorphisms whose decategorification (taking isomorphism classes or Grothendieck group K₀) recovers the original algebraic structure.

**Problem.** Categorifying classical invariants yields strictly stronger, functorial theories—such as Khovanov homology categorifying the Jones polynomial and extending it to link cobordisms, or abelian categorifications of quantum group representations.

**How the definition helps.** Remembering the morphisms and exact triangles behind an Euler characteristic or K₀ identity turns rigid scalar equations into functorial invariants that detect subtler phenomena like smooth 4-manifold exoticness (our own). Unlike decategorification, finding the right category and coherence maps is creative and non-unique (our own).

**Wikipedia:** [Categorification](https://en.wikipedia.org/wiki/Categorification). It says: “Categorification, when done successfully, replaces sets with categories, functions with functors, and equations with natural isomorphisms of functors satisfying additional properties. ... Decategorification is a systematic process by which isomorphic objects in a category are identified as equal.”

**Sources:**

- Baez &amp; Dolan, Categorification (1998)
- Khovanov, A Categorification of the Jones Polynomial (2000)

### Double categories internalize Cat to hold two morphism types and squares

**Remember:** Internalizing categories in Cat yields vertical arrows, horizontal arrows, and squares that host mates cleanly.

*Makes the theorem clean to state or prove.* Rank \#9693. MSC 18N10 (2-categories, bicategories, double categories), 18D65. arXiv math.CT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A double category (Ehresmann) is an internal category in Cat: it consists of objects, vertical morphisms, horizontal morphisms, and 2-cells filling squares bounded by two vertical and two horizontal arrows, composing compatibly in both directions.

**Problem.** Double categories naturally host settings with two kinds of morphisms—such as rings with homomorphisms and bimodules, or categories with functors and profunctors—making mates, companions, and weighted limits clean to state.

**How the definition helps.** Internalizing categories inside Cat rather than enriching over Cat keeps tight morphisms (functors, homomorphisms) separate from loose morphisms (profunctors, bimodules) inside one 2-dimensional grid (our own). Developing double limits and fibrations in pseudo double categories requires tracking horizontal coherence (Grandis–Paré, Shulman) (our own).

**Wikipedia:** [Double category](https://en.wikipedia.org/wiki/Double_category). It says: “a double category is a generalization of a category where instead of morphisms, we have vertical morphisms, horizontal morphisms and 2-morphisms. ... Precisely, a double category is a category internal to Cat”

**Sources:**

- Ehresmann, Catégories structurées (1963)
- Grandis, Higher Dimensional Categories: From Double to Multiple Categories (2019)

### Cofibrant-fibrant replacement turns Whitehead's theorem into a model lemma

**Remember:** Lifting makes every weak equivalence between cofibrant-fibrant objects a genuine homotopy equivalence.

*Makes the theorem clean to state or prove.* Rank \#5181. MSC 18N40 (Homotopical algebra, Quillen model categories, derivators), 55P10. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An object X of a model category is fibrant-cofibrant if its map to the terminal object is a fibration and its map from the initial object is a cofibration.

**Problem.** Every weak homotopy equivalence between CW complexes is a homotopy equivalence (Whitehead).

**How the definition helps.** Quillen's theorem says that every weak equivalence between fibrant-cofibrant objects has an inverse up to homotopy. In the classical model structure on spaces, every space is fibrant and every CW complex is cofibrant (our own). So a weak homotopy equivalence between CW complexes has such an inverse, and the cylinder X × \[0, 1\] makes it an ordinary homotopy inverse (our own).

**nLab:** [Introduction to Homotopy Theory](https://ncatlab.org/nlab/show/Introduction+to+Homotopy+Theory), [Whitehead theorem](https://ncatlab.org/nlab/show/Whitehead+theorem), [model category](https://ncatlab.org/nlab/show/model+category). It says: “Let 𝒞 be a model category. A weak equivalence between two objects which are both fibrant and cofibrant is a homotopy equivalence.”

**Sources:**

- [J. H. C. Whitehead, Combinatorial homotopy. I, Bulletin of the AMS 55 (1949) 213–245](https://doi.org/10.1090/s0002-9904-1949-09175-9)
- [Daniel Quillen, Homotopical Algebra, Lecture Notes in Mathematics 43, Springer (1967)](https://doi.org/10.1007/BFb0097438)

### Bousfield localization tests local equivalences by mapping into local objects

**Remember:** Calling f : X → Y local when Map(f, Z) is an equivalence for local Z makes f invertible in the localization.

*True by definition.* Rank \#4157. MSC 18N55 (Localizations (e.g., simplicial localization, Bousfield localization)), 55P60. arXiv math.CT, math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Fix a set S of maps in an ∞-category. An object is S-local if every map in S looks invertible to it, that is, it induces an equivalence of mapping spaces into the object. An S-equivalence is a map that every S-local object sees as invertible in this way.

**Problem.** An S-equivalence between S-local objects is an equivalence.

**How the definition helps.** An S-equivalence f : X → Y between local objects looks invertible from X and from Y, so the Yoneda argument applies (our own). Mapping into X gives g with gf ≃ 1. Mapping into Y shows fg ≃ 1, since fgf ≃ f and precomposition with f is injective on components.

**nLab:** [local object](https://ncatlab.org/nlab/show/local+object). It says: “A morphism f : x → y in C is an S-local morphism or S-equivalence if for every S-local object c the induced morphism”

**Sources:**

- [P. S. Hirschhorn, Model Categories and Their Localizations, Mathematical Surveys and Monographs 99, American Mathematical Society, 2003](https://doi.org/10.1090/surv/099)

### The homotopy coherent nerve turns coherent diagrams into simplicial maps

**Remember:** Encoding homotopy coherent n-simplices via S\[Δⁿ\] turns Kan-enriched categories into quasi-categories with one nerve functor.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#4788. MSC 18N60 ((∞,1)-categories (quasi-categories, Segal spaces, etc.); ∞-topoi, stable ∞-categories), 18D20, 18N50. arXiv math.CT, math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The homotopy coherent nerve N(C) of a simplicial category C has as n-simplices the n-simplex diagrams in C that commute up to homotopies, higher homotopies between these, and so on. Formally an n-simplex is a simplicial functor S\[Δⁿ\] → C. The maps from i to j in S\[Δⁿ\] form the nerve of the poset of subsets of \[i, j\] that contain i and j.

**Problem.** Cordier–Porter theorem: if every hom-object of C is a Kan complex, then the homotopy coherent nerve N(C) is a quasi-category. Here a homotopy coherent diagram of shape A in C is a simplicial map from the nerve of A to N(C).

**How the definition helps.** Filling an inner horn of N(C) means supplying one missing higher homotopy, which is a horn-filling problem in a hom-complex of C (our own). So Kan hom-complexes give the fillers, which is the Cordier–Porter theorem.

**nLab:** [homotopy coherent nerve](https://ncatlab.org/nlab/show/homotopy+coherent+nerve). It says: “This allowed a good definition of homotopy coherent diagrams in arbitrary simplicially enriched categories to be given.”

**Sources:**

- [Jean-Marc Cordier, Tim Porter, Vogt's theorem on categories of homotopy coherent diagrams, Math. Proc. Cambridge Philos. Soc. 100 (1986) 65–90](https://doi.org/10.1017/S0305004100065877)

### Pushout-product and unit axioms make the homotopy category closed monoidal

**Remember:** Requiring pushout-products of cofibrations to be cofibrations derives tensor and internal Hom directly to Ho(M).

*Makes the theorem clean to state or prove.* Rank \#5443. MSC 18N40 (Homotopical algebra, Quillen model categories, derivators), 18M05. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A monoidal model category is a closed monoidal category with a model structure in which the tensor respects cofibrations. The pushout-product of two cofibrations is a cofibration, acyclic if either input is acyclic. Tensoring a cofibrant replacement QI → I of the unit, on either side, with any cofibrant object gives a weak equivalence.

**Problem.** The homotopy category of a monoidal model category is closed monoidal, with the derived tensor product ⊗ᴸ as its tensor product (Hovey).

**How the definition helps.** The pushout-product axiom makes tensor and internal hom a Quillen adjunction of two variables, so they derive to a tensor and an internal hom on the homotopy category (our own). Associativity descends from cofibrant objects, and the unit axiom gives the unit isomorphisms (Hovey).

**nLab:** [monoidal model category](https://ncatlab.org/nlab/show/monoidal+model+category). It says: “In short, the pushout-product axiom is the model-category theoretic way to ensure that not just the tensor product, but also the internal hom as well as their joint relatin in a two-variable adjunction are homotopically meaningful.”

**Sources:**

- [Mark Hovey, Monoidal model categories, arXiv:math/9803002 (1998)](https://arxiv.org/abs/math/9803002)
- [Stefan Schwede, Brooke Shipley, Algebras and modules in monoidal model categories, Proc. London Math. Soc. 80 (2000) 491–511, arXiv:math/9801082](https://arxiv.org/abs/math/9801082)
- [Mark Hovey, Model Categories, AMS Mathematical Surveys and Monographs 63 (1999)](https://doi.org/10.1090/surv/063)

### Brown's categories of fibrant objects build Ho(C) from length-one spans

**Remember:** Path objects and pullback-stable fibrations suffice to collapse all localization zigzags into single spans with acyclic legs.

*Makes the theorem clean to state or prove.* Rank \#5507. MSC 18N45 (Categories of fibrations, relations to K-theory, relations to type theory), 18N55. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A category of fibrant objects (Brown) has finite products, weak equivalences that contain the isomorphisms and satisfy two-out-of-three, and fibrations that compose and include every map to the terminal object. Fibrations and acyclic fibrations have pullbacks along any map, and these are again fibrations and acyclic fibrations. Every diagonal X → X × X factors as a weak equivalence followed by a fibration, giving a path object.

**Problem.** In a category of fibrant objects, every morphism of the homotopy category is a span of length one whose backward leg is an acyclic fibration (Brown). Locally Kan simplicial sheaves form such a category, and its hom-sets compute generalized sheaf cohomology.

**How the definition helps.** Path objects let one compose and invert homotopies, and pullback along acyclic fibrations turns a zigzag into one span whose backward leg is an acyclic fibration (our own). Brown's theorem applies to locally Kan simplicial sheaves with local fibrations and local weak equivalences. Their homotopy classes of spans are the generalized cohomology in the statement (our own).

**nLab:** [category of fibrant objects](https://ncatlab.org/nlab/show/category+of+fibrant+objects). It says: “In particular, it is sufficient for giving a convenient construction of the homotopy category in terms of spans of length one.”

**Sources:**

- [Kenneth S. Brown, Abstract homotopy theory and generalized sheaf cohomology, Trans. Amer. Math. Soc. 186 (1973) 419–458](https://doi.org/10.1090/s0002-9947-1973-0341469-9)

### Properness makes ordinary pullbacks along fibrations homotopy pullbacks

**Remember:** Right properness preserves weak equivalences along fibrations, so ordinary pullbacks already compute homotopy ones.

*Makes the theorem clean to state or prove.* Rank \#5935. MSC 18N40 (Homotopical algebra, Quillen model categories, derivators), 55U35. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A model category is right proper if pulling back a weak equivalence along a fibration gives a weak equivalence. It is left proper if, dually, pushing out a weak equivalence along a cofibration gives a weak equivalence.

**Problem.** In a right proper model category, an ordinary pullback along a fibration is a homotopy pullback, for all objects. M is right proper exactly when base change along every weak equivalence X → Y gives a Quillen equivalence M/X ⇄ M/Y (Rezk).

**How the definition helps.** A homotopy pullback first replaces a map by a fibration, and right properness says this replacement does not change the pullback along a fibration up to weak equivalence (our own). For base change along X → Y, the comparison at a fibrant object over Y is a pullback of X → Y along a fibration. Rezk's criterion says these comparisons decide the Quillen equivalence (our own).

**nLab:** [proper model category](https://ncatlab.org/nlab/show/proper+model+category). It says: “In a left proper model category, ordinary pushouts along cofibrations are homotopy pushouts. Dually, in a right proper model category, ordinary pullbacks along fibrations are homotopy pullbacks.”

**Sources:**

- [Charles Rezk, Every homotopy theory of simplicial algebras admits a proper model, Topology and its Applications 119 (2002) 65–94, arXiv:math/0003065](https://arxiv.org/abs/math/0003065)

### Hypercomplete ∞-toposes make Whitehead's theorem hold by definition

**Remember:** Declaring all objects local for ∞-connected maps turns Yoneda into Whitehead's theorem inside any hypercomplete ∞-topos.

*True by definition.* Rank \#5866. MSC 18N60 ((∞,1)-categories (quasi-categories, Segal spaces, etc.); ∞-topoi, stable ∞-categories), 55P10. arXiv math.CT, math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An ∞-topos is hypercomplete if no object can tell an ∞-connected map from an equivalence: precomposing with such a map gives an equivalence of mapping spaces into every object. An ∞-connected map is one that induces isomorphisms on all homotopy sheaves, at every component and local basepoint.

**Problem.** In a hypercomplete ∞-topos, a map inducing isomorphisms on all homotopy sheaves is an equivalence. This Whitehead theorem holds for spaces, but fails in some ∞-toposes.

**How the definition helps.** If every object is local for an ∞-connected map, the Yoneda lemma makes that map an equivalence (our own). Spaces are hypercomplete by the classical Whitehead theorem. Deciding which ∞-toposes are hypercomplete is separate work.

**nLab:** [hypercomplete (infinity,1)-topos](https://ncatlab.org/nlab/show/hypercomplete+%28infinity%2C1%29-topos). It says: “if the Whitehead theorem is valid in it. Equivalently: if all its object are hypercomplete objects.”

**Sources:**

- [Jacob Lurie, Higher Topos Theory, Annals of Mathematics Studies 170 (2009), arXiv:math/0608040](https://arxiv.org/abs/math/0608040)

### Omitting degeneracies makes fat geometric realization homotopy invariant

**Remember:** Gluing Xₙ × Δⁿ along face maps alone makes each stage a cofibration, keeping realization homotopy invariant.

*Makes the theorem clean to state or prove.* Rank \#8646. MSC 18N50 (Simplicial sets, simplicial objects), 55U10. arXiv math.AT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The fat geometric realization ‖X•‖ of a simplicial space X• glues the pieces Xₙ × Δⁿ along the face maps only. Unlike the ordinary realization, it never collapses degenerate simplices.

**Problem.** Fat realization takes degreewise homotopy equivalences to homotopy equivalences, and it has CW homotopy type if every level does. Both conclusions can fail for ordinary realization.

**How the definition helps.** Each stage attaches Xₙ × Δⁿ along Xₙ × ∂Δⁿ, which is a cofibration whatever Xₙ is (our own). Segal’s gluing results then give homotopy invariance and keep CW homotopy type. Ordinary realization also collapses degeneracies, and those inclusions need not be cofibrations.

**nLab:** [geometric realization of simplicial topological spaces](https://ncatlab.org/nlab/show/geometric+realization+of+simplicial+topological+spaces). It says: “If f : X• → Y• is degreewise a homotopy equivalence, then also ‖f‖ is a homotopy equivalence.”

**Sources:**

- [Graeme Segal, Categories and cohomology theories, Topology 13 (1974) 293–312](https://doi.org/10.1016/0040-9383(74)90022-6)

### In bicategories, every equivalence upgrades to an adjoint equivalence for free

**Remember:** Adjusting one 2-isomorphism promotes any weak equivalence to an adjoint equivalence obeying triangle laws.

*Makes the theorem clean to state or prove.* Rank \#10597. MSC 18N10 (2-categories, bicategories, double categories), 18A40. arXiv math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** An adjoint equivalence on a 1-cell f of a 2-category is a 1-cell g with invertible 2-cells η: 1 ≅ g f and ε: f g ≅ 1. These must satisfy the triangle identities of an adjunction.

**Problem.** For a fixed 1-cell f in a 2-category, the category of adjoint-equivalence data (g, η, ε) on f is either empty or equivalent to the terminal category. So these data carry no more information than the property that f is an equivalence.

**How the definition helps.** The triangle identities make g a right adjoint of f, and right adjoints are unique up to a unique isomorphism compatible with unit and counit (our own). So any two choices are joined by exactly one map (our own). Every equivalence can be made an adjoint equivalence by changing ε. So the category of choices is empty or has exactly one arrow between any two objects.

**nLab:** [adjoint equivalence](https://ncatlab.org/nlab/show/adjoint+equivalence), [stuff, structure, property](https://ncatlab.org/nlab/show/stuff%2C+structure%2C+property). It says: “In other words, adjoint equivalences are the way to make the property of "being an equivalence" completely into "algebraic" structure.”

**Sources:**

- [Nick Gurski, Biequivalences in tricategories, Theory and Applications of Categories 26 no. 14 (2012) 349–384](http://www.tac.mta.ca/tac/volumes/26/14/26-14abs.html)

### Anafunctors make fully faithful, essentially surjective maps equivalences choice-free

**Remember:** Replacing chosen images by spans of isomorphic values gives inverse anafunctors without invoking choice.

*Rules out counterexamples.* Rank \#12490. MSC 18A22 (Special properties of functors (faithful, full, etc.)), 18B10, 03E25. arXiv math.CT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** An anafunctor F : C → D gives each object of C a non-empty set of 'specified values' in D, joined by specified isomorphisms, instead of one chosen value. Formally it is a span C ← F̄ → D of functors whose left leg is fully faithful and surjective on objects.

**Problem.** Without the axiom of choice, every fully faithful and essentially surjective functor has an inverse anafunctor, so it is an equivalence of categories in the sense of anafunctors.

**How the definition helps.** An inverse to F can take as values at d all pairs (c, α) with α : F(c) ≅ d, so it never chooses one, and essential surjectivity makes this set non-empty. Formally the span uses the triples (d, c, α), whose projection to D is surjective on objects and fully faithful because F is (our own). The projection to C gives the inverse anafunctor.

**nLab:** [anafunctor](https://ncatlab.org/nlab/show/anafunctor). It says: “The notion of \*anafunctor\* is a generalization of the usual notion of \*functor\*, which enables us to recover a version of this statement without the axiom of choice.”

**Sources:**

- [Michael Makkai, Avoiding the axiom of choice in general category theory, Journal of Pure and Applied Algebra 108 (1996) 109–173](https://doi.org/10.1016/0022-4049(95)00029-1)

### Total categories satisfy an adjoint functor theorem without a solution-set test

**Remember:** A left adjoint to Yoneda makes every large-colimit-preserving functor a left adjoint with no solution-set check.

*Makes the theorem clean to state or prove.* Rank \#12825. MSC 18A35 (Categories admitting limits (complete categories), functors preserving limits, completions), 18A40, 18D20. arXiv math.CT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A locally small category C is total if its Yoneda embedding has a left adjoint, so every presheaf W on C has a best approximation by an object of C. That object is the colimit of the identity functor weighted by W.

**Problem.** If C is total, every functor from C to a locally small category that preserves large colimits has a right adjoint. No solution-set condition is needed.

**How the definition helps.** For each target d, totality supplies the weighted colimit of the identity with weight Hom(F−, d), with no smallness or solution-set condition (our own). Since F preserves it, the evaluation cocone gives a map from its image to d, the universal arrow by the adjoint functor theorem for total categories. These universal arrows define the right adjoint.

**nLab:** [total category](https://ncatlab.org/nlab/show/total+category). It says: “Total categories satisfy a very satisfactory adjoint functor theorem: any large-colimit-preserving functor from a total category to a locally small category has a right adjoint.”

**Sources:**

- [Ross Street, Bob Walters, Yoneda structures on 2-categories, Journal of Algebra 50 (1978) 350–379](https://doi.org/10.1016/0021-8693(78)90160-6)
- [Richard J. Wood, Some remarks on total categories, Journal of Algebra 75 (1982) 538–545](https://doi.org/10.1016/0021-8693(82)90055-2)

### Defining simple graphs via reflexive relations makes them a quasitopos

**Remember:** Reflexive symmetric adjacency lets edges contract to vertices, turning simple graphs into a Grothendieck quasitopos.

*True by definition.* Rank \#12108. MSC 18A10 (Graphs, diagram schemes, precategories), 18B25, 05C75. arXiv math.CT, math.CO. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A simple graph here is a set of vertices with a reflexive symmetric relation, so each vertex counts as adjacent to itself. A morphism preserves the relation, so it may send an edge onto a single vertex.

**Problem.** With these morphisms, the category of simple graphs is a Grothendieck quasitopos, and every edge contraction is a quotient.

**How the definition helps.** Because each vertex carries an invisible loop, gluing two adjacent vertices is a morphism with the universal property of a quotient (our own). These graphs are the separated presheaves for the double-negation topology on presheaves over the one- and two-element sets. That description makes the category a Grothendieck quasitopos.

**nLab:** [category of simple graphs](https://ncatlab.org/nlab/show/category+of+simple+graphs). It says: “On the other hand, a Grothendieck quasitopos is, essentially by definition, the category of separated presheaves for a topology on a presheaf topos, in this case the ¬¬-topology.”

**Sources:**

- [Jiří Adámek, Horst Herrlich, Cartesian closed categories, quasitopoi and topological universes, Commentationes Mathematicae Universitatis Carolinae 27(2) (1986) 235–257](http://dml.cz/handle/10338.dmlcz/106447)

### The Freyd cover gives the disjunction and existence properties in the free topos

**Remember:** Gluing a topos to Set along global sections makes 1 projective and connected, proving disjunction and existence.

*Makes the theorem clean to state or prove.* Rank \#12047. MSC 18B25 (Topoi), 18A25, 03G30. arXiv math.LO, math.CT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The Freyd cover of a locally small category T with terminal object 1 glues T to sets along its global sections Γ = Hom(1,−). Its objects are triples (X, U, u) with X a set, U an object of T, and u a function from X to Γ(U).

**Problem.** In the free topos, the global sections functor Γ preserves finite colimits, so the terminal object is connected and projective. Hence its logic has the disjunction and existence properties: a provable P ∨ Q has P or Q provable, and a provable ∃x P(x) has a provable instance.

**How the definition helps.** In the cover, the global elements of (X, U, u) are the elements of X, and taking X preserves finite colimits (our own). The cover of the free topos is a topos, so freeness gives a logical section back, which transports this property to Γ. Preserving finite colimits makes 1 connected and projective, which gives the disjunction and existence properties (our own).

**nLab:** [Freyd cover](https://ncatlab.org/nlab/show/Freyd+cover). It says: “They were originally proved by syntactic means; the conceptual proofs of the lemma and theorem below are due to Freyd.”

**Sources:**

- [Ieke Moerdijk, On the Freyd cover of a topos, Notre Dame Journal of Formal Logic 24 (1983) 517–526](https://doi.org/10.1305/ndjfl/1093870454)

### Weak-pullback-preserving functors lift relations cleanly to compose bisimulations

**Remember:** Preserving weak pullbacks makes Barr relation lifting functorial, closing coalgebraic bisimulations under composition.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12863. MSC 18B10 (Categories of spans/cospans, relations, or partial maps), 18A35, 68Q85. arXiv cs.LO, math.CT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let F be an endofunctor of sets and R ⊆ X × Y a relation. The Barr lift of R relates u in FX and v in FY exactly when some element of F(R) projects to u and to v. A weak pullback is a square with the existence part of the pullback property but not the uniqueness part.

**Problem.** If a set functor F preserves weak pullbacks, its Barr lift preserves composition of relations and identity relations. So bisimulations, the relations whose related states have successors related by the Barr lift, are closed under composition.

**How the definition helps.** Composing lifted relations means merging witnesses in F(R) and F(S) that agree in the middle into one witness for the composite (our own). Preserving weak pullbacks gives exactly this merge. The reverse inclusion holds because F, with choice, keeps image factorizations. The identity relation is the diagonal, and it lifts to the diagonal (our own).

**Paper or page:** [Identity-Preserving Lax Extensions and Where to Find Them](https://arxiv.org/abs/2410.14440v2). It says: “It is known that preservation of weak pullbacks is a sufficient condition for a functor to admit a normal lax extension (the Barr extension, which in fact is then even strict)”

**Sources:**

- [Sergey Goncharov, Dirk Hofmann, Pedro Nora, Lutz Schröder, Paul Wild, Identity-Preserving Lax Extensions and Where to Find Them, arXiv:2410.14440 (2025)](https://arxiv.org/abs/2410.14440v2)

### Adhesive categories make double-pushout graph rewriting well-defined

**Remember:** Requiring pushouts along monomorphisms to be van Kampen cubes makes pushout complements unique in graph rewriting.

*Makes the theorem clean to state or prove.* Rank \#12689. MSC 18B50 (Extensive, distributive, and adhesive categories), 68Q42. arXiv math.CT, cs.LO. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An adhesive category has pullbacks and pushouts along monomorphisms, and these pushouts behave like unions of sets by being van Kampen. That is, in every cube over such a pushout whose back and left faces are pullbacks, the top is a pushout exactly when the front and right faces are pullbacks.

**Problem.** In an adhesive category, let m: C → A be a monomorphism and g: A → D any map. A pushout complement, a pair of maps C → B → D that completes m and g to a pushout square, is unique up to unique isomorphism if it exists.

**How the definition helps.** The van Kampen cube compares two candidate pushout complements of the same maps (our own). Lack and Sobociński’s theorem gives a unique isomorphism between them that commutes with their maps. So a double-pushout step with monic left leg does not depend on the complement chosen, whenever one exists.

**nLab:** [adhesive category](https://ncatlab.org/nlab/show/adhesive+category), [span rewriting](https://ncatlab.org/nlab/show/span+rewriting). It says: “In an adhesive category, if m: C → A is mono and g: A → D is any morphism, then if a pushout complement exists, it is unique up to unique isomorphism.”

**Sources:**

- [Stephen Lack, Paweł Sobociński, Adhesive categories, FoSSaCS 2004, Lecture Notes in Computer Science 2987, Springer (2004)](https://doi.org/10.1007/978-3-540-24727-2_20)
- [Stephen Lack, Paweł Sobociński, Adhesive and quasiadhesive categories, RAIRO Theoretical Informatics and Applications 39(3) (2005) 511–545](https://doi.org/10.1051/ita:2005028)

### Algebraically compact categories solve mixed-variance domain equations

**Remember:** When initial algebras and final coalgebras coincide canonically, every mixed-variance equation X ≅ T(X, X) has a solution.

*Makes the theorem clean to state or prove.* Rank \#11985. MSC 18C50 (Categorical semantics of formal languages), 18B35, 03B40. arXiv cs.LO, math.CT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A category is algebraically compact if every endofunctor F has an initial algebra and a final coalgebra that are canonically isomorphic. An algebra is a map FX → X, and a coalgebra is a map X → FX. So one object is both the least and the greatest fixed point of F.

**Problem.** If C is algebraically compact, every mixed-variance equation X ≅ T(X, X), for a functor T : Cᵒᵖ × C → C, has a solution. An example is X ≅ (X → X) for the untyped lambda calculus.

**How the definition helps.** Algebraic compactness passes to Cᵒᵖ × C, where X ≅ T(X, X) becomes an ordinary fixed point of (X, Y) ↦ (T(Y, X), T(X, Y)). A symmetry argument of Freyd shows that its two parts agree. Few categories are compact in the classical sense, so in practice one restricts to enriched functors, for example on pointed complete partial orders.

**nLab:** [algebraically compact category](https://ncatlab.org/nlab/show/algebraically+compact+category). It says: “If C and D are algebraically compact, so is C×D. If C is algebraically compact, so is the dual category Cᵒᵖ.”

**Sources:**

- [Peter Freyd, Algebraically complete categories, in: Category Theory (Como 1990), Lecture Notes in Mathematics 1488 (1991)](https://doi.org/10.1007/BFb0084215)

### Cartesian monads make T-spans a bicategory, so generalized multicategories exist

**Remember:** Pullback-preserving monads with pullback unit and multiplication squares make T-spans compose into a bicategory.

*Makes the theorem clean to state or prove.* Rank \#12989. MSC 18C15 (Monads (= standard construction, triple or triad), algebras for monads, homology and derived functors for monads), 18M65, 18N10. arXiv math.CT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A monad T on a category with pullbacks is cartesian if T preserves pullbacks and every naturality square of its unit and multiplication is a pullback. A T-span from E to E′ is a pair of maps TE ← M → E′.

**Problem.** If T is a cartesian monad, the T-spans T E ← M → E′ form a bicategory, with composition by pullback and the multiplication of T. A T-multicategory is then a monad in this bicategory, as a category is a monad in spans of sets.

**How the definition helps.** The coherence 2-cells of T-span composition are universal maps between pullbacks, and the cartesian condition is exactly what makes them invertible. Then a T-multicategory, such as a globular operad, is just a monad in this bicategory. The free commutative monoid monad is not cartesian, so symmetric multicategories do not fit directly.

**nLab:** [cartesian monad](https://ncatlab.org/nlab/show/cartesian+monad). It says: “In fact, it turns out that requiring the monad T to be cartesian is exactly what is needed to ensure that the coherence 2-cells are isomorphisms, and hence that T-spans do in fact form a bicategory.”

**Sources:**

- [Tom Leinster, Higher Operads, Higher Categories, 2003, arXiv:math/0305049](https://arxiv.org/abs/math/0305049)

### Frobenius monads as two-sided adjunctions make free algebras also cofree

**Remember:** Requiring F ⊣ U ⊣ F makes every free T-algebra simultaneously cofree, matching algebra maps into FX with base maps.

*True by definition. Confidence: medium.* Rank \#12721. MSC 18C15 (Monads (= standard construction, triple or triad), algebras for monads, homology and derived functors for monads), 18M05. arXiv math.CT, math.QA. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Write F for the free-algebra functor and U for the forgetful functor of a monad T. T is Frobenius when F is also right adjoint to U, so that F ⊣ U ⊣ F is an ambidextrous adjunction.

**Problem.** Let T be a Frobenius monad with free-algebra functor F. For every algebra A and object X, algebra maps A → F(X) correspond to maps from the underlying object of A to X.

**How the definition helps.** With this definition the claim is the adjunction U ⊣ F, read on hom-sets (our own). The work sits in the theorem that the usual definition by a Frobenius counit T(X) → X gives this adjunction (Street 2004, Section II, cited by the nLab). That counit gives the counit of the new adjunction (our own).

**nLab:** [Frobenius monad](https://ncatlab.org/nlab/show/Frobenius+monad). It says: “The monad induced from an ambidextrous adjunction is Frobenius. The converse is also true:”

**Sources:**

- [Ross Street, Frobenius monads and pseudomonoids (2004)](https://doi.org/10.1063/1.1788852)

### Split comprehension categories make substitution strictly associative

**Remember:** Choosing reindexing pullbacks that strictly keep identities and composition models dependent type substitution coherently.

*Rules out counterexamples.* Rank \#12595. MSC 18C50 (Categorical semantics of formal languages), 03B38, 18D30. arXiv math.LO, math.CT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A comprehension category interprets types as a fibration over contexts, with substitution as reindexing and a comprehension functor taking Cartesian arrows to pullback squares. It is split when the chosen reindexings preserve identities and composition exactly, as substitution does in syntax.

**Problem.** A split comprehension category with strictly stable interpretations of the required type formers models dependent type theory, with substitution given by reindexing. Hofmann’s construction supplies such a split interpretation from a locally cartesian closed category.

**How the definition helps.** Syntax has strictly associative substitution, and a split comprehension category gives exactly that. Chosen pullbacks in a locally cartesian closed category agree with iterated ones only up to isomorphism, so they give no split model directly (our own). Hofmann’s coherence construction turns such a category into a split model with strictly stable type formers.

**nLab:** [categorical semantics of dependent type theory](https://ncatlab.org/nlab/show/categorical+semantics+of+dependent+type+theory). It says: “The way this is generally dealt with is to introduce a category-theoretic structure which does have a "substitution" operation which is strictly associative, hence does correspond directly to type theory”

**Sources:**

- [Martin Hofmann, On the interpretation of type theory in locally cartesian closed categories, CSL 1994, Lecture Notes in Computer Science 933 (1995) 427–441](https://doi.org/10.1007/BFb0022273)
- [Bart Jacobs, Comprehension categories and the semantics of type dependency, Theoretical Computer Science 107 (1993) 169–207](https://doi.org/10.1016/0304-3975(93)90169-T)
- [Pierre-Louis Curien, Richard Garner, Martin Hofmann, Revisiting the categorical interpretation of dependent type theory, Theoretical Computer Science 546 (2014) 99–119](https://doi.org/10.1016/j.tcs.2014.03.003)

### Codensity monads defined as right Kan extensions get monad laws automatically

**Remember:** Setting T<sup>G</sup> = Ran<sub>G</sub> G gives the monad laws by universal property and recovers ultrafilters from FinSet.

*True by definition.* Rank \#12481. MSC 18C15 (Monads (= standard construction, triple or triad), algebras for monads, homology and derived functors for monads), 18A40. arXiv math.CT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** The codensity monad of G : D → C is the right Kan extension T of G along itself, when it exists, with counit ε : TG → G. Its universal property says that transformations H → T are the same as transformations HG → G, matched by whiskering with G and composing with ε.

**Problem.** Let T be the right Kan extension of G along itself, with counit ε. With the unit that factors the identity of G through ε and the multiplication that factors ε ∘ Tε, T is a monad.

**How the definition helps.** Two transformations into T are equal when they agree after whiskering by G and composing with ε. After this step both unit laws reduce to ε (our own). Both associativity composites reduce to ε ∘ Tε ∘ T²ε by naturality (our own).

**nLab:** [codensity monad](https://ncatlab.org/nlab/show/codensity+monad). It says: “it suffices by universality to check that applying G on the right, followed by ε, results in a commutative diagram.”

**Paper or page:** [Probability monads as codensity monads, Proposition 2.1](https://arxiv.org/abs/2111.01250). It says: “The triple (Tᴳ, η, μ) is a monad.”

**Sources:** none listed.

### Fermat theories get derivatives from Hadamard quotients, with no limits

**Remember:** Requiring unique difference quotients f(x+h) − f(x) = h·q yields sum, product, and chain rules purely algebraically.

*True by definition.* Rank \#12885. MSC 18C10 (Theories (e.g., algebraic theories), structure, and semantics), 18F40. arXiv math.CT, math.DG. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** A Fermat theory is a Lawvere theory extending commutative rings in which every increment divides by its step: each operation f(x,z) has a unique operation q with f(x+h,z) − f(x,z) = h·q(x,h,z). The x-derivative of f is q(x,0,z).

**Problem.** In a Fermat theory, with the derivative of f defined as q(x,0,z), the sum, product and chain rules follow by algebra alone. Each partial derivative is a derivation of the free algebra T(n).

**How the definition helps.** Uniqueness lets one compute q by expanding each increment, so the rules become identities between operations (our own). The product increment is Δf·g + f·Δg + Δf·Δg, and for a composite one substitutes the inner quotient into the outer one. Setting h = 0 gives the sum, product and chain rules.

**nLab:** [Fermat theory](https://ncatlab.org/nlab/show/Fermat+theory), [tangent category](https://ncatlab.org/nlab/show/tangent+category), [Hadamard lemma](https://ncatlab.org/nlab/show/Hadamard+lemma). It says: “is in fact a Fermat theory in that Hadamard's lemma holds for smooth functions in particular on Cartesian spaces.”

**Sources:**

- [Eduardo J. Dubuc, Anders Kock, On 1-form classifiers, Communications in Algebra 12 (1984) 1471–1531](https://doi.org/10.1080/00927878408823064)

### Street fibrations make Grothendieck fibrations respect equivalence of categories

**Remember:** Allowing cartesian lifts to project to f only up to isomorphism makes fibrations invariant under categorical equivalence.

*Makes the theorem clean to state or prove.* Rank \#12495. MSC 18D30 (Fibered categories), 18N10. arXiv math.CT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Street fibration is a functor p : E → B in which each arrow f into p(e) lifts up to isomorphism. That is, some Cartesian arrow u into e has p(u) = fh for an isomorphism h. Cartesian means that every arrow v into e with p(v) = p(u)g factors uniquely as v = uw with p(w) = g.

**Problem.** A functor equivalent to a Street fibration is again a Street fibration, so the notion makes sense in any bicategory. Over B, the 2-category of Street fibrations is equivalent to the 2-category of pseudofunctors Bᵒᵖ → Cat.

**How the definition helps.** An equivalent functor moves objects only up to isomorphism, and the definition already allows an isomorphism at the source, so the lifts survive (our own). Taking fibres and applying the bicategorical Grothendieck construction gives the correspondence with pseudofunctors for Cartesian functors over B (our own).

**nLab:** [Street fibration](https://ncatlab.org/nlab/show/Street+fibration). It says: “A Street fibration, or weak fibration, is a generalization of a Grothendieck fibration which obeys the principle of equivalence, i.e. covariant under equivalence of categories.”

**Sources:**

- [Ross Street, Fibrations in bicategories, Cahiers de topologie et géométrie différentielle catégoriques 21(2) (1980) 111–160](http://www.numdam.org/item/CTGDC_1980__21_2_111_0/)
- [Ross Street, Conspectus of variable categories, Journal of Pure and Applied Algebra 21(3) (1981) 307–338](https://doi.org/10.1016/0022-4049(81)90021-9)

### Under a lax-idempotent (KZ) 2-monad, algebra structures are left adjoint to the unit

**Remember:** Unique lax 2-cells on algebra maps force TA → A ⊣ η<sub>A</sub>, making pseudo-algebra structure unique up to isomorphism.

*True by definition. Confidence: medium.* Rank \#12555. MSC 18D65 (Proarrow equipments, Yoneda structures, KZ doctrines (lax idempotent monads)), 18N15. arXiv math.CT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A 2-monad T is lax-idempotent (Kock–Zöberlein) if every morphism f : A → B between T-algebras carries exactly one 2-cell making it a lax T-morphism. That 2-cell, not necessarily invertible, compares the two ways round the algebra square. Free cocompletion under a class of colimits is the model case, where the 2-cell is the comparison colim(F∘D) → F(colim D) (our own).

**Problem.** For a lax-idempotent 2-monad T, every algebra structure TA → A is left adjoint to the unit A → TA. So an object carries at most one pseudo-algebra structure, up to unique isomorphism.

**How the definition helps.** The unit η: A → TA is a morphism between T-algebras, so it carries one lax 2-cell, of the form 1 ⇒ ηa (our own). With the equation aη = 1 as counit, it makes the algebra structure a: TA → A left adjoint to η (our own). A pseudo-algebra structure is exactly a left adjoint to the unit with invertible counit (our own). Left adjoints are unique up to unique isomorphism, so the structure is unique.

**nLab:** [lax-idempotent 2-monad](https://ncatlab.org/nlab/show/lax-idempotent+2-monad), [lax morphism](https://ncatlab.org/nlab/show/lax+morphism). It says: “If T is a lax-idempotent 2-monad, then (by definition) every morphism in the underlying 2-category K between (the objects underlying) T-algebras has a unique structure of lax T-morphism.”

**Sources:**

- [Anders Kock, Monads for which structures are adjoint to units, J. Pure Appl. Algebra 104 (1995) 41–59](https://doi.org/10.1016/0022-4049(94)00111-U)
- [G. M. Kelly, Stephen Lack, On property-like structures, Theory Appl. Categ. 3 (1997) no. 9](http://www.tac.mta.ca/tac/volumes/1997/n9/3-09abs.html)

### Displayed categories give a Grothendieck construction for every functor

**Remember:** Organizing objects and arrows over a base C without fibration lifts makes displayed categories match all of Cat/C.

*Makes the theorem clean to state or prove.* Rank \#12800. MSC 18D30 (Fibered categories), 18D60, 18N10. arXiv math.CT. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A displayed category over C gives a collection of objects over each object of C. For each arrow f of C and objects over its two ends, it gives a set of arrows over f. Identities and composition lie over those of C and satisfy the category laws, and no lifting condition is asked.

**Problem.** Displayed categories over C are equivalent to the slice Cat/C, that is, to all functors into C (Bénabou). The ordinary Grothendieck construction covers only the fibrations, which come from pseudofunctors Cᵒᵖ → Cat.

**How the definition helps.** A displayed category asks for no lifts, so the fibres of any functor into C form one (our own). Conversely, pairs of a base and a displayed object or arrow form the total category and its projection. These constructions are inverse up to equivalence, and pseudofunctors recover the fibred case.

**nLab:** [displayed category](https://ncatlab.org/nlab/show/displayed+category), [Grothendieck construction](https://ncatlab.org/nlab/show/Grothendieck+construction). It says: “Instead of fibrations over C, such normal lax functors correspond to arbitrary functors into C.”

**Sources:**

- [Benedikt Ahrens, Peter LeFanu Lumsdaine, Displayed categories, Logical Methods in Computer Science 15 (2019), arXiv:1705.04296](https://arxiv.org/abs/1705.04296)

### C\*-categories need a positivity axiom for the GNS representation into Hilbert spaces

**Remember:** Demanding each a\*a = b\*b in a Banach-enriched \*-category yields a faithful GNS representation into Hilbert spaces.

*Rules out counterexamples. Confidence: medium.* Rank \#12362. MSC 18D20 (Enriched categories (over closed or monoidal categories)), 46L05, 18M40. arXiv math.OA, math.CT. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A C\*-category is a complex Banach-enriched category with a conjugate-linear involution a ↦ a\* that fixes objects, reverses composition and satisfies ‖a\*a‖ = ‖a‖². It must also be positive: for every arrow a from x to y, a\*a = b\*b for some endomorphism b of x.

**Problem.** Every small C\*-category has a faithful \*-functor into the category Hilb of Hilbert spaces, an analogue of the GNS representation of a C\*-algebra.

**How the definition helps.** Positivity makes each a\*a positive in the C\*-algebra End(x), so each state φ gives the positive form φ(a\*b) of the GNS construction (our own). The C\*-identity alone does not give this. On two objects with all hom-spaces ℂ, put a\* = conj(a) on endomorphisms and a\* = −conj(a) between the objects. Then a\*a is negative, but a representation makes every a\*a a positive operator, so no faithful one exists.

**nLab:** [C-star-category](https://ncatlab.org/nlab/show/C-star-category). It says: “Unlike C\*-algebras, this does not follow automatically, as can be seen by considering the category with two objects x,y with all morphism sets a copy of ℂ”

**Sources:**

- [P. Ghez, R. Lima, J. E. Roberts, W\*-categories, Pacific Journal of Mathematics 120 (1985) 79–109](https://doi.org/10.2140/pjm.1985.120.79)

### Virtual equipments remove cocompleteness assumptions on the enriching base

**Remember:** Replacing composite proarrows by multi-input cells lets V-profunctors form a virtual equipment for any monoidal V.

*Makes the theorem clean to state or prove.* Rank \#12940. MSC 18D65 (Proarrow equipments, Yoneda structures, KZ doctrines (lax idempotent monads)), 18D20, 18N10. arXiv math.CT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A virtual equipment is a virtual double category, whose cells take a string of proarrows as input with no composite proarrow needed. It must also have units and restrictions, so that every proarrow can be pulled back along vertical arrows at both ends.

**Problem.** For every monoidal category V, V-categories and V-profunctors form a virtual equipment. Internal categories in any category with pullbacks also form one.

**How the definition helps.** Cells with a string of inputs describe compatible families of maps directly, so no coend has to exist and V needs no colimits (our own). Enriched homs give units, and substituting functors gives restrictions. For internal categories, pullbacks build the objects of composable inputs (our own).

**nLab:** [2-category equipped with proarrows](https://ncatlab.org/nlab/show/2-category+equipped+with+proarrows), [virtual equipment](https://ncatlab.org/nlab/show/virtual+equipment). It says: “One can formulate a generalized notion of equipment which includes V Cat for any monoidal category V (and in fact, any multicategory), and Cat(S) for any category S with pullbacks.”

**Sources:**

- [G. S. H. Cruttwell, M. A. Shulman, A unified framework for generalized multicategories, Theory Appl. Categ. 24 (2010), arXiv:0907.2460](https://arxiv.org/abs/0907.2460)

### Proarrow equipments reduce pointwise Kan extensions to weighted limits

**Remember:** Pairing tight functors with profunctors via companions turns pointwise Kan extensions into weighted limits.

*Makes the theorem clean to state or prove.* Rank \#12965. MSC 18D65 (Proarrow equipments, Yoneda structures, KZ doctrines (lax idempotent monads)), 18A40, 18D20. arXiv math.CT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A proarrow equipment has arrows, such as functors, and proarrows, such as profunctors. Each arrow k : D → A gives a proarrow A(1,k), which for enriched categories is the weight (a,d) ↦ A(a,kd). A pointwise right Kan extension along k is a limit weighted by A(1,k).

**Problem.** In the equipment of V-categories and V-profunctors, the pointwise right Kan extensions are exactly the classical enriched pointwise Kan extensions.

**How the definition helps.** A limit weighted by A(1,k) is universal for cones from each point a through the arrows a → kd, which is the pointwise condition (our own). In V-categories this is the classical enriched formula with weights A(a,k−) (our own).

**nLab:** [2-category equipped with proarrows](https://ncatlab.org/nlab/show/2-category+equipped+with+proarrows). It says: “That is, the extra data of a proarrow equipment lets us define the good notion of Kan extension (even in the enriched case) as a special case of a general notion of limit.”

**Sources:**

- [R. J. Wood, Abstract proarrows I, Cahiers de topologie et géométrie différentielle 23(3) (1982) 279–290](http://www.numdam.org/item/CTGDC_1982__23_3_279_0)
- [G. S. H. Cruttwell, M. A. Shulman, A unified framework for generalized multicategories, Theory Appl. Categ. 24 (2010), arXiv:0907.2460](https://arxiv.org/abs/0907.2460)

### Gabriel's spectrum of indecomposable injectives recovers any noetherian scheme

**Remember:** Indecomposable injectives in QCoh(X) recover the topological space and structure sheaf of a noetherian scheme X.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10986. MSC 18E10 (Abelian categories, Grothendieck categories), 14A15, 14A22. arXiv math.CT, math.AG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The Gabriel spectrum of an abelian category is the set of isomorphism classes of its indecomposable injective objects. It is defined from the category alone.

**Problem.** A noetherian scheme can be recovered from its category of quasi-coherent sheaves, with the Gabriel spectrum as its set of points. So two noetherian schemes with equivalent categories of quasi-coherent sheaves are isomorphic.

**How the definition helps.** The Gabriel spectrum is defined from the category alone, so an equivalence of categories gives a bijection of spectra. For a noetherian scheme, the indecomposable injectives are the injective hulls of the residue fields, one for each point (our own). Gabriel then recovers the topology and the structure sheaf from localizing subcategories, which an equivalence also preserves.

**nLab:** [Des Catégories Abéliennes](https://ncatlab.org/nlab/show/Des+Cat%C3%A9gories+Ab%C3%A9liennes), [Gabriel-Rosenberg theorem](https://ncatlab.org/nlab/show/Gabriel-Rosenberg+theorem). It says: “for any abelian category Gabriel introduces a spectrum whose points are (isomorphism classes of) indecomposable injectives”

**Wikipedia:** [Grothendieck category](https://en.wikipedia.org/wiki/Grothendieck_category). It says: “This category encodes all the relevant geometric information about V, and V can be recovered from Qcoh(V) (the Gabriel–Rosenberg reconstruction theorem).”

**Sources:**

- [P. Gabriel, Des catégories abéliennes, Bull. Soc. Math. France 90 (1962) 323–448](https://doi.org/10.24033/bsmf.1583)

### Barr's embedding lets regular-logic statements be checked in Set

**Remember:** Every small regular category embeds fully and regularly into presheaves, transferring Set-valid regular sequents.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10992. MSC 18E20 (Categorical embedding theorems), 18E08. arXiv math.CT, math.LO. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A regular category has finite limits, and every arrow factors as a regular epimorphism followed by a monomorphism. A regular epimorphism is a coequalizer of some pair of arrows, and pullbacks must preserve regular epimorphisms. A regular functor preserves finite limits and regular epimorphisms, so it preserves these image factorizations.

**Problem.** Every small regular category embeds fully, faithfully and regularly into a presheaf category. So regular sequents valid in sets, such as the fact that regular epimorphisms compose, hold in every small regular category.

**How the definition helps.** Regular sequents speak only of finite limits and images, which Barr’s embedding preserves and, being full and faithful, reflects (our own). Presheaves compute these objectwise, as in sets, so a sequent valid in sets holds in presheaves and hence in the category (our own).

**nLab:** [Barr embedding theorem](https://ncatlab.org/nlab/show/Barr+embedding+theorem). It says: “by Barr's embedding theorem, if a category is small and regular, then there exists an embedding, which is a full, faithful and regular, into a category of presheaves over some small category.”

**Sources:**

- [M. Barr, Exact categories, in Exact Categories and Categories of Sheaves, Lecture Notes in Math. 236, Springer (1971) 1–120](https://doi.org/10.1007/BFb0058580)

### The Ziegler spectrum topologizes pure-injectives to classify definable subcategories

**Remember:** Basic opens from pp-formula pairs on indecomposable pure-injectives make closed sets match definable module subcategories.

*Makes the theorem clean to state or prove.* Rank \#12728. MSC 18E45 (Definable subcategories and connections with model theory), 03C60, 16D90. arXiv math.RA, math.LO, math.CT. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The right Ziegler spectrum Zg<sub>R</sub> of a ring R is the topological space of isomorphism classes of indecomposable pure-injective right R-modules, with basic compact open sets (φ/ψ) consisting of modules N where the pp-definable subgroup φ(N) strictly contains φ(N) ∩ ψ(N).

**Problem.** The Ziegler spectrum is always quasi-compact, and its closed subsets stand in order-preserving bijection with definable subcategories of Mod-R (subcategories closed under direct products, direct limits, and pure submodules).

**How the definition helps.** Encoding positive-primitive formula pairs as basic opens turns logical implications between pp-conditions into topological closure, so every definable subcategory is determined completely by its indecomposable pure-injective points (our own). Computing Zg<sub>R</sub> explicitly for wild algebras remains a deep representation-theoretic problem (our own).

**Wikipedia:** [Ziegler spectrum](https://en.wikipedia.org/wiki/Ziegler_spectrum). It says: “In mathematics, the (right) Ziegler spectrum of a ring R is a topological space whose points are (isomorphism classes of) indecomposable pure-injective right R-modules. Its closed subsets correspond to theories of modules closed under arbitrary products and direct summands. ... However they are always compact and have a basis of compact open sets given by the sets (φ/ψ) where φ,ψ are pp-1-formulae.”

**Sources:**

- M. Ziegler, Model theory of modules, Ann. Pure Appl. Logic 26 (1984) 149–213
- M. Prest, Purity, Spectra and Localisation, Cambridge Univ. Press (2009)

### Gabriel–Popescu characterizes Grothendieck categories as module quotients

**Remember:** Every Grothendieck category with generator U embeds as a localizing Serre quotient of right End(U)-modules.

*Makes the theorem clean to state or prove.* Rank \#13185. MSC 18E20 (Categorical embedding theorems), 18E10, 18E35. arXiv math.CT, math.RA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A Grothendieck category is an abelian category with all coproducts, exact filtered colimits and a generator U, an object such that Hom(U, −) is faithful. A Serre subcategory is closed under subobjects, quotients and extensions. A localizing subcategory ℬ of Mod(R) is a Serre subcategory whose quotient functor Mod(R) → Mod(R)/ℬ has a right adjoint.

**Problem.** An abelian category is a Grothendieck category exactly when it is equivalent to Mod(R)/ℬ for a ring R and a localizing subcategory ℬ. One can take R = End(U), with the equivalence induced by Hom(U, −).

**How the definition helps.** Gabriel–Popescu gives a fully faithful functor Hom(U, −) to right End(U)-modules with an exact left adjoint. An exact functor with a fully faithful right adjoint identifies its target with the quotient of its source by its kernel, a localizing subcategory (our own). Conversely, a localizing quotient of a Grothendieck category is Grothendieck (our own).

**Wikipedia:** [Quotient of an abelian category](https://en.wikipedia.org/wiki/Quotient_of_an_abelian_category), [Grothendieck category](https://en.wikipedia.org/wiki/Grothendieck_category). It says: “The Gabriel–Popescu theorem states that any Grothendieck category 𝒜 is equivalent to a Serre quotient of the form Mod(R)/ℬ, where Mod(R) denotes the abelian category of right modules over some unital ring R”

**Paper or page:** [Injectives, Theorem 19.14.3](https://stacks.math.columbia.edu/tag/0F5U). It says: “Then there exists a (noncommutative) ring R and functors G : 𝒜 → Mod<sub>R</sub> and F : Mod<sub>R</sub> → 𝒜 such that F is the left adjoint to G, G is fully faithful, and F is exact.”

**Sources:**

- [M. Takeuchi, A simple proof of Gabriel and Popesco's theorem, J. Algebra 18 (1971) 112–113](https://doi.org/10.1016/0021-8693(71)90130-X)
- [P. Gabriel, Des catégories abéliennes, Bull. Soc. Math. France 90 (1962) 323–448](https://doi.org/10.24033/bsmf.1583)

### Condensed abelian groups repair topological abelian groups into an abelian category

**Remember:** Redefining topological groups as sheaves on profinite sets repairs TopAb into an abelian category.

*Rules out counterexamples.* Rank \#6599. MSC 18F10 (Grothendieck topologies and Grothendieck topoi), 18E10, 18F20. arXiv math.AG, math.CT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A condensed abelian group is a sheaf of abelian groups on profinite sets, where a cover is a finite family of maps that is jointly surjective. Profinite sets are the compact, Hausdorff, totally disconnected spaces.

**Problem.** Condensed abelian groups form an abelian category, with all limits and colimits and enough compact projective objects. Topological abelian groups do not form an abelian category.

**How the definition helps.** Sheaves of abelian groups form an abelian category with small limits and colimits (our own). Free condensed abelian groups on extremally disconnected profinite sets give compact projective generators (our own). Topological groups fail: the identity from discrete ℝ to usual ℝ has zero kernel and cokernel but is not invertible (our own). Condensed abelian groups see a nonzero cokernel there (our own).

**nLab:** [condensed mathematics](https://ncatlab.org/nlab/show/condensed+mathematics), [condensed abelian group](https://ncatlab.org/nlab/show/condensed+abelian+group), [condensed set](https://ncatlab.org/nlab/show/condensed+set), [pyknotic set](https://ncatlab.org/nlab/show/pyknotic+set). It says: “For instance, the category of topological abelian groups is not abelian, which means for instance that it lacks a good theory of exact sequences. But the category of condensed abelian groups is abelian”

**Sources:**

- [Peter Scholze (all results joint with Dustin Clausen), Lectures on Condensed Mathematics, lecture notes, University of Bonn (2019)](https://www.math.uni-bonn.de/people/scholze/Condensed.pdf)
- [Clark Barwick, Peter Haine, Pyknotic objects, I. Basic notions, arXiv:1904.09966 (2019)](https://arxiv.org/abs/1904.09966)

### Additive invariants on stable ∞-categories make finite spectra corepresent K-theory

**Remember:** Sending split exact sequences to cofiber sequences yields a universal motive U(Sp<sup>ω</sup>) that corepresents connective K-theory.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11649. MSC 18F25 (Algebraic K-theory and L-theory (category-theoretic aspects)), 18N60. arXiv math.KT, math.CT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** An additive invariant of small stable ∞-categories is a functor that inverts Morita equivalences, preserves filtered colimits, and sends split exact sequences to cofiber sequences. The universal one, U, sends each category to its motive, and every additive invariant factors uniquely through U by a colimit-preserving functor.

**Problem.** Connective Waldhausen K-theory of A is the mapping spectrum from U(finite spectra) to U(A). For a spectrum-valued additive invariant E, the spectrum of natural transformations from K-theory to E is equivalent to E(finite spectra).

**How the definition helps.** By the universal property of U, an additive invariant is the same as a colimit-preserving functor on motives. The theorem of Blumberg, Gepner and Tabuada says that connective K-theory is the functor of maps out of U(finite spectra). Enriched Yoneda then evaluates natural transformations at the representing object, giving E(finite spectra) (our own).

**nLab:** [K-theory of a stable (∞,1)-category](https://ncatlab.org/nlab/show/K-theory+of+a+stable+%28%E2%88%9E%2C1%29-category), [algebraic K-theory](https://ncatlab.org/nlab/show/algebraic+K-theory), [Waldhausen S-construction](https://ncatlab.org/nlab/show/Waldhausen+S-construction). It says: “universal with the property that it respects filtered colimits and exact sequences in a suitable way.”

**Sources:**

- [Andrew Blumberg, David Gepner, Gonçalo Tabuada, A universal characterization of higher algebraic K-theory, Geom. Topol. 17 (2013) 733–838, arXiv:1001.2282](https://arxiv.org/abs/1001.2282)

### Small presheaves give the locally small free cocompletion of a large category

**Remember:** Small presheaves are small colimits of representables, so Yoneda keeps Hom small and supplies the free cocompletion.

*Makes the theorem clean to state or prove.* Rank \#11767. MSC 18F20 (Presheaves and sheaves, stacks, descent conditions (category-theoretic aspects)), 18A35, 18C35. arXiv math.CT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A small presheaf on a locally small category C is a functor Cᵒᵖ → Set isomorphic to a small colimit of representables.

**Problem.** For a locally small category C, possibly large, the small presheaves on C form a locally small category. It is the free cocompletion of C.

**How the definition helps.** Maps from a small colimit of representables into F form a small limit of values of F by Yoneda (our own). This proves local smallness, and small colimits of small presheaves remain small. Every functor from C into a cocomplete category extends by taking these colimits, uniquely up to natural isomorphism (our own).

**nLab:** [small presheaf](https://ncatlab.org/nlab/show/small+presheaf). It says: “Since small colimits of small colimits are small colimits, P C is cocomplete. In fact, it is easily seen to be the free cocompletion of C, even when C is not small.”

**Sources:**

- [Brian J. Day, Stephen Lack, Limits of small functors, Journal of Pure and Applied Algebra 210 (2007) 651–663, arXiv:math/0610439](https://arxiv.org/abs/math/0610439)

### Defining G-bundles via homotopy quotients makes them locally trivial

**Remember:** In a (2,1)-topos, a principal G-bundle satisfies P//G ≃ X, so pulling back along the cover P → X trivializes it at once.

*True by definition. Confidence: medium.* Rank \#12729. MSC 18F15 (Abstract manifolds and fiber bundles (category-theoretic aspects)), 18N60, 18F20. arXiv math.CT, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A (2,1)-topos is a category of stacks of groupoids on a site. For a group object G in it, a principal G-bundle over X is an object P with a G-action and a map P → X. The map must identify the homotopy quotient P//G with X.

**Problem.** In a (2,1)-topos, every principal G-bundle is locally trivial. In topological spaces, a Cartan principal bundle, where only P × G ≅ P ×ₓ P is required, need not be locally trivial.

**How the definition helps.** The quotient map P → P//G ≃ X is a cover with P ×ₓ P ≃ P × G, as for a quotient of sets (our own). So pulling the bundle back along the cover P → X makes it trivial (our own). Karube’s free topological quotient of an infinite product of circles by coordinatewise signs has no local sections, so Cartan bundles need not be locally trivial (our own).

**nLab:** [principal bundle](https://ncatlab.org/nlab/show/principal+bundle), [principal infinity-bundle](https://ncatlab.org/nlab/show/principal+infinity-bundle). It says: “every G-principal bundle is locally trivial in a (2,1)-topos H; accordingly there is no mismatch between the various definitions anymore as in the context of topological spaces”

**Sources:**

- [Thomas Nikolaus, Urs Schreiber, Danny Stevenson, Principal ∞-bundles – General theory, J. Homotopy Relat. Struct. 10 (2015) 749–801, arXiv:1207.0248](https://arxiv.org/abs/1207.0248)
- [Takashi Karube, On the local cross-sections in locally compact groups, J. Math. Soc. Japan 10 (1958) 343–347](https://doi.org/10.2969/jmsj/01040343)

### C∞-rings carry all smooth operations, so their coproduct is a completed tensor

**Remember:** A C∞-ring interprets every smooth map ℝⁿ → ℝ, so its coproduct C∞(X) ⊗∞ C∞(Y) already captures all of C∞(X × Y).

*Makes the theorem clean to state or prove.* Rank \#11253. MSC 18F40 (Synthetic differential geometry, tangent categories, differential categories), 46J05, 18C10. arXiv math.DG, math.CT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A C∞-ring is a set A with an operation Aⁿ → A for every smooth function ℝⁿ → ℝ, such that composing smooth functions corresponds to composing operations. Equivalently, it is a product-preserving functor from Cartesian spaces ℝⁿ with smooth maps to sets.

**Problem.** For manifolds X and Y, the coproduct of C∞-rings C∞(X) ⊗∞ C∞(Y) is C∞(X × Y). More generally, C∞(−) sends transversal pullbacks of manifolds to pushouts of C∞-rings.

**How the definition helps.** The coproduct of C∞-rings must accept every smooth function of its generators. So it already holds all smooth functions on X × Y, not only finite sums of f ⊗ g. For Cartesian spaces this holds by definition, since C∞(ℝⁿ) is the free C∞-ring on n generators. The general case is a theorem of Moerdijk and Reyes and needs analysis.

**nLab:** [C<sup>∞</sup>-ring](https://ncatlab.org/nlab/show/C%5E%E2%88%9E-ring). It says: “The smooth tensor product is automatically the completed tensor product.”

**Sources:**

- [I. Moerdijk, G. E. Reyes, Models for Smooth Infinitesimal Analysis, Springer (1991)](https://doi.org/10.1007/978-1-4757-4143-8)

### Simplex probes make Δ-generated spaces convenient and locally presentable

**Remember:** A Δ-generated space takes the final topology from maps Δⁿ → X, yielding a cartesian closed, locally presentable category.

*Makes the theorem clean to state or prove.* Rank \#11877. MSC 18F60 (Categories of topological spaces and continuous mappings), 18C35. arXiv math.GN, math.CT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A space X is Δ-generated if its topology is the final topology for all continuous maps from the topological simplices Δⁿ into X. In other words, a set is open when its preimage under every continuous map Δⁿ → X is open.

**Problem.** Δ-generated spaces form a coreflective, cartesian closed subcategory of Top that contains all CW complexes. This category is also locally presentable (Fajstrup and Rosický).

**How the definition helps.** Giving each space the final topology for its simplex probes constructs the coreflector (our own). CW complexes have this topology, and products of simplex probes are triangulable, giving cartesian closure by the productive-class theorem (our own). Local presentability uses the theorem of Fajstrup and Rosický (our own).

**nLab:** [Delta-generated topological space](https://ncatlab.org/nlab/show/Delta-generated+topological+space), [nice category of spaces](https://ncatlab.org/nlab/show/nice+category+of+spaces). It says: “The subcategory of Delta-generated topological spaces is also both cartesian closed and locally presentable.”

**Sources:**

- [Lisbeth Fajstrup, Jiří Rosický, A convenient category for directed homotopy, Theory Appl. Categ. 21 (2008) 7–20, arXiv:0708.3937](https://arxiv.org/abs/0708.3937)
- [Daniel Dugger, Notes on Delta-generated spaces, 2003](https://pages.uoregon.edu/ddugger/delta.html)

### Four site axioms yield a cohesive topos with quadruple adjoints

**Remember:** A cohesive site has connected covers, global points, and sifted opposite, giving Π₀ ⊣ Disc ⊣ Γ ⊣ CoDisc automatically.

*True by definition. Confidence: medium.* Rank \#11936. MSC 18F10 (Grothendieck topologies and Grothendieck topoi), 18B25. arXiv math.CT, math.LO. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A cohesive site is a small site with a terminal object, whose covering sieves are all connected and whose objects all have a global point. Its opposite category must also be sifted: colimits of that shape commute with finite products in sets.

**Problem.** The sheaf topos on a cohesive site is cohesive over sets, with adjoints Π₀ ⊣ Disc ⊣ Γ ⊣ CoDisc and Π₀ preserving finite products. Each connected piece has a global point.

**How the definition helps.** Each condition supplies one piece of cohesion: connected covers make constant presheaves sheaves, so the colimit gives Π₀ ⊣ Disc (our own). Siftedness makes Π₀ preserve finite products, and evaluation at the terminal object gives Γ with a codiscrete right adjoint (our own). Global points of site objects give every piece a point (our own).

**nLab:** [cohesive site](https://ncatlab.org/nlab/show/cohesive+site). It says: “For C a cohesive site, the category of sheaves Sh(C) on C is a cohesive topos over Set for which pieces have points.”

**Sources:**

- [U. Schreiber, Differential cohomology in a cohesive infinity-topos, arXiv:1310.7930 (2013)](https://arxiv.org/abs/1310.7930)

### Lifting large families makes topological functors faithful and self-dual

**Remember:** Requiring initial lifts for possibly large sinks makes a topological functor automatically faithful and dually final-lifting.

*Rules out counterexamples. Confidence: medium.* Rank \#12392. MSC 18F60 (Categories of topological spaces and continuous mappings), 18A22. arXiv math.CT, math.GN. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** A functor U is topological if every family of maps fᵢ: X → U(Sᵢ), even a large one, has an initial lift. A lift of the family is an object T with U(T) = X and maps gᵢ: T → Sᵢ with U(gᵢ) = fᵢ. It is initial if, given h: U(B) → X and lifts kᵢ of all fᵢh, exactly one lift k of h has gᵢk = kᵢ.

**Problem.** Every topological functor is faithful. The notion is self-dual: U is topological exactly when every large family of maps U(Sᵢ) → X has a final lift.

**How the definition helps.** Large families include all maps out of a given object, and initial lifts of such families give faithfulness and, dually, final lifts (our own). Small families are not enough: a functor to the terminal category has their initial lifts whenever its source has small products (our own). Such a category can have parallel arrows or lack coproducts, so neither conclusion follows (our own).

**nLab:** [topological concrete category](https://ncatlab.org/nlab/show/topological+concrete+category). It says: “However, it need not satisfy the dual property (unless C also has all small coproducts) nor need it be faithful.”

**Sources:**

- [Jiří Adámek, Horst Herrlich, George E. Strecker, Abstract and Concrete Categories: The Joy of Cats, Wiley (1990); reprinted in Reprints in Theory and Applications of Categories 17 (2006)](http://www.tac.mta.ca/tac/reprints/articles/17/tr17abs.html)

### The cotangent complex derives Kähler differentials with a transitivity triangle

**Remember:** Deriving Kähler differentials via free simplicial resolutions defines L<sub>B/A</sub>, giving transitivity and detecting smoothness.

*Makes the theorem clean to state or prove.* Rank \#8836. MSC 18G90 (Other (co)homology theories (category-theoretic aspects)), 13D03. arXiv math.AC, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The relative cotangent complex L<sub>B/A</sub> of a commutative ring map A → B is obtained by taking a cofibrant (free) simplicial A-algebra resolution P• → B and forming the normalized chain complex of Ω<sub>P•/A</sub> ⊗<sub>P•</sub> B. Its cohomology with coefficients in a B-module M is André–Quillen cohomology.

**Problem.** For any composite A → B → C, the cotangent complexes fit into a distinguished transitivity triangle L<sub>B/A</sub> ⊗ᴸ<sub>B</sub> C → L<sub>C/A</sub> → L<sub>C/B</sub>, and B is smooth over A exactly when L<sub>B/A</sub> is concentrated in degree 0 as a projective module.

**How the definition helps.** Resolving B by free simplicial algebras makes every degreewise sequence of differentials split exact, turning the right-exact Kähler differential sequence into a full derived distinguished triangle (our own). The hard work is establishing the simplicial model structure on commutative algebras and proving flat base change and vanishing for smooth and lci maps (our own).

**Wikipedia:** [André–Quillen cohomology](https://en.wikipedia.org/wiki/Andr%C3%A9%E2%80%93Quillen_cohomology). It says: “The cotangent complex replaces ΩB/A with an object of the derived category of B-modules. ... One of the fundamental properties of the cotangent complex is the transitivity triangle.”

**Sources:**

- Quillen, On the (Co-)Homology of Commutative Rings (1970)
- Illusie, Complexe cotangent et déformations I (1971)

### Compact generation makes Brown representability hold in triangulated categories

**Remember:** A generating set of compact objects makes every sum-to-product cohomological functor representable by an object.

*Makes the theorem clean to state or prove.* Rank \#2651. MSC 18G80 (Derived categories, triangulated categories), 55U35. arXiv math.CT, math.AT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** An object C of a triangulated category D with direct sums is compact if every map from C into a direct sum factors through a finite subsum. D is compactly generated if a set of compact objects detects zero. That is, X = 0 whenever every map from every shift of an object in the set to X is zero.

**Problem.** (Neeman) In a compactly generated triangulated category D, each cohomological functor H from D to abelian groups that sends sums to products is representable. Here cohomological means contravariant and sending triangles to long exact sequences.

**How the definition helps.** Compactness lets one build a representing object as a countable homotopy colimit, each step checked by maps out of the generators (our own summary of Neeman). Detection of zero then shows the resulting map is an isomorphism of functors (our own).

**Wikipedia:** [Triangulated category](https://en.wikipedia.org/wiki/Triangulated_category). It says: “Let D be a compactly generated triangulated category, H: Dᵒᵖ → Ab a cohomological functor which takes coproducts to products. Then H is representable.”

**Paper or page:** [Derived, Lemma 13.38.1](https://stacks.math.columbia.edu/tag/0A8F), [Derived, Proposition 13.38.2](https://stacks.math.columbia.edu/tag/0A8G). It says: “Let H : D → Ab be a contravariant cohomological functor which transforms direct sums into products. Then H is representable.”

**Sources:**

- [Amnon Neeman, The Grothendieck duality theorem via Bousfield's techniques and Brown representability, J. Amer. Math. Soc. 9 (1996) 205–236](https://doi.org/10.1090/S0894-0347-96-00174-9)

### Bar coderivations encode A∞-algebras and make homotopy transfer clean

**Remember:** Encoding all mₙ as one D² = 0 coderivation on the bar coalgebra makes A∞-maps and homotopy transfer clean.

*Makes the theorem clean to state or prove.* Rank \#10040. MSC 18G70 (A<sub>∞</sub>-categories, relations with homological mirror symmetry), 18M70. arXiv math.QA, math.KT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** An A∞-algebra structure on a graded vector space A consists of degree 2 − n operations mₙ: A⊗ⁿ → A satisfying Stasheff's quadratic identities; equivalently, it is a single degree-1 coderivation D with D² = 0 on the reduced tensor coalgebra T̄ᶜ(sA).

**Problem.** Every A∞-algebra structure transfers across any chain homotopy equivalence (Kadeishvili's minimal model theorem), and A∞-morphisms, quasi-isomorphisms, and homotopies become ordinary maps of dg coalgebras.

**How the definition helps.** Because T̄ᶜ(sA) is cofree, a single square-zero coderivation packages all infinitely many Stasheff coherence equations at once, turning complicated A∞-morphisms into plain dg coalgebra homomorphisms (our own). The homological perturbation lemma then transfers the coalgebra differential across any contraction to build the minimal model on H\*(A) (our own).

**Wikipedia:** [Homotopy associative algebra](https://en.wikipedia.org/wiki/Homotopy_associative_algebra). It says: “an A∞-algebra structure on a graded vector space A is the same thing as a coderivation D on Tc‾(SA) which is a differential, that is, D2=0. ... Many notions are easier to write out by considering A∞-algebras via their bar constructions.”

**Sources:**

- Stasheff, Homotopy Associativity of H-Spaces II (1963)
- Keller, Introduction to A-infinity Algebras and Modules (2001)

### Algebraic compactly generated triangulated categories are derived dg categories

**Remember:** Being stable over a Frobenius category equips compact generators with dg Hom complexes, making D(A) ≃ T (Keller).

*Rules out counterexamples.* Rank \#11186. MSC 18G35 (Chain complexes (category-theoretic aspects), dg categories), 18G80, 55P42. arXiv math.CT, math.KT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A triangulated category is algebraic if it is the stable category of a Frobenius exact category, one with enough projectives and injectives, which coincide. It is compactly generated if it has coproducts and a set of compact objects whose shifts detect every nonzero object. An object G is compact if Hom(G, −) preserves coproducts.

**Problem.** Every algebraic compactly generated triangulated category is equivalent to the derived category of a small dg category (Keller). The algebraic condition is needed: the stable homotopy category is compactly generated but has no dg model.

**How the definition helps.** Being algebraic gives dg morphism complexes between the compact generators, so the generators form a small dg category A (our own). The derived tensor functor D(A) → T is then an equivalence (our own). The condition removes the stable homotopy category, where twice the identity of the cone of 2 on the sphere is nonzero (our own). In an algebraic category, n times the identity of a cone of n is zero (our own).

**nLab:** [algebraic triangulated category](https://ncatlab.org/nlab/show/algebraic+triangulated+category). It says: “A triangulated category is called algebraic (in the sense of B. Keller) if it is equivalent to the stable category of a Quillen exact category of a Frobenius category”

**Wikipedia:** [Differential graded category](https://en.wikipedia.org/wiki/Differential_graded_category). It says: “In general, there need not exist dg enhancements of triangulated categories or functors between them, for example stable homotopy category can be shown not to arise from a dg category in this way.”

**Paper or page:** [Rickard's Derived Morita Theory: Review and Outlook](https://arxiv.org/abs/2509.06369). It says: “Let T be an algebraic compactly generated triangulated category. Then, there exists a small differential graded category and a k-linear equivalence of triangulated categories T → D(A).”

**Sources:**

- [B. Keller, Deriving DG categories, Ann. Sci. École Norm. Sup. 27 (1994) 63–102](https://doi.org/10.24033/asens.1689)
- [S. Schwede, Algebraic versus topological triangulated categories, in Triangulated Categories, LMS Lecture Note Ser. 375 (2010) 389–407](https://doi.org/10.1017/cbo9781139107075.010)

### Recollements glue t-structures from an open stratum and its closed complement

**Remember:** A recollement pairs six adjoints across closed F and open U, letting t-structures on F and U glue canonically onto D.

*Makes the theorem clean to state or prove.* Rank \#6317. MSC 18G80 (Derived categories, triangulated categories), 32S60. arXiv math.AG, math.CT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A recollement glues a triangulated category D from a closed part F and an open part U. The glued D≤0 holds the objects K whose restriction j\*K to U lies in U≤0 and whose restriction i\*K to F lies in F≤0. The glued D≥0 holds the objects K with j\*K in U≥0 and with i!K, the other restriction to F, in F≥0.

**Problem.** Given t-structures on U and on F, the glued halves form a t-structure on D.

**How the definition helps.** The gluing triangles split each object into an open part and a closed part, so each bound can be tested on the parts (our own). The work is the construction of the truncation triangle by Beilinson, Bernstein and Deligne. Perverse sheaves are then built one stratum at a time from shifted local systems (our own).

**nLab:** [recollement](https://ncatlab.org/nlab/show/recollement). It says: “As suggested by this example, recollement may in fact be regarded as the additive or triangulated version of Artin gluing.”

**Wikipedia:** [T-structure](https://en.wikipedia.org/wiki/T-structure). It says: “This t-structure is said to be the gluing of the t-structures on U and F.”

**Sources:** none listed.

### Bridgeland stability conditions pair bounded hearts with Harder–Narasimhan slicing

**Remember:** Pairing a bounded heart with a central charge and Harder–Narasimhan slicing makes stability a manifold.

*Makes the theorem clean to state or prove.* Rank \#11225. MSC 18G80 (Derived categories, triangulated categories), 14F08. arXiv math.AG, math.CT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A stability function on an abelian category A is a homomorphism Z: K₀(A) → ℂ that gives each nonzero object a phase in (0, 1\]. That is, Z(E) = r·exp(iπφ) with r &gt; 0 and phase φ, and E is semistable if no nonzero subobject has larger phase. Z has the Harder–Narasimhan property if every nonzero object has a finite filtration whose factors are semistable of strictly decreasing phase.

**Problem.** A pre-stability condition on a triangulated category D is the same as a bounded heart A with a stability function that has the Harder–Narasimhan property. Here a pre-stability condition has a charge on K₀(D) and semistable objects of every real phase, and a bounded heart comes from a bounded t-structure.

**How the definition helps.** In a pre-stability condition, the objects built from phases in (0, 1\] form a bounded heart on which Z is a stability function (our own). Conversely, a semistable object of the heart with phase φ, shifted n times, is semistable of phase φ + n (Bridgeland, Proposition 5.3). So building a stability condition reduces to one abelian category, where one checks a sign condition and the filtrations (our own).

**Wikipedia:** [Bridgeland stability condition](https://en.wikipedia.org/wiki/Bridgeland_stability_condition). It says: “Conversely if (Z,P) is a stability condition, then the subcategory P(0,1\] is the heart of a bounded t-structure on which Z gives a stability function with Harder—Narasimhan property.”

**Paper or page:** [A short proof of the deformation property of Bridgeland stability conditions](https://arxiv.org/abs/1606.02169v3). It says: “To give a pre-stability condition on D is equivalent to giving a heart A of a bounded t-structure, and a stability function Z on A with the HN property.”

**Sources:**

- [Tom Bridgeland, Stability conditions on triangulated categories, Ann. of Math. 166 (2007) 317–345](https://doi.org/10.4007/annals.2007.166.317)

### Kontsevich's graph complex has H⁰ equal to the Grothendieck–Teichmüller algebra

**Remember:** Vertex-splitting on trivalent edge-ordered graphs defines GC₂, whose degree-zero cohomology is Drinfeld's Lie algebra grt₁.

*Makes the theorem clean to state or prove.* Rank \#9887. MSC 18G85 (Graph complexes and graph homology), 53D55, 18M70. arXiv math.QA, math.AT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Kontsevich's graph complex GC₂ is a complex of vector spaces over ℚ. It is spanned by connected graphs in which every vertex has at least three edges. Each graph carries an ordering of its edges, and an odd permutation of the ordering changes its sign; so a graph with a symmetry that permutes its edges oddly is 0. A graph with v vertices and e edges has degree 2(v − 1) − e. The differential, of degree 1, sends a graph to the signed sum of the graphs made by splitting one vertex into two joined by a new edge. Inserting one graph into a vertex of another gives a Lie bracket.

**Problem.** Willwacher's theorem: the cohomology of GC₂ in degree 0 is isomorphic, as a Lie algebra, to the Grothendieck–Teichmüller Lie algebra 𝔤𝔯𝔱₁. This is Drinfeld's Lie algebra of Lie series in two variables that satisfy an antisymmetry, a hexagon and a pentagon equation. For example the tetrahedron, with 4 vertices and 6 edges, has degree 0 and is a cocycle, and its class corresponds to the element σ₃ of 𝔤𝔯𝔱₁.

**How the definition helps.** The definition is combinatorial, so a cocycle can be checked by hand. Splitting a vertex of the tetrahedron always leaves a vertex with fewer than three edges, so the differential is 0. Every symmetry permutes its six edges evenly, so the graph is not 0 (our own check). For j ≥ 2 the wheel with 2j + 1 spokes is not a cocycle by itself, but σ<sub>2j+1</sub> corresponds to a cocycle that contains it. The theorem is far from the definition: Willwacher's proof goes through the deformations of the Gerstenhaber operad, the homology of the little 2-discs operad (our own summary).

**Paper or page:** [M. Kontsevich's graph complex and the Grothendieck-Teichmueller Lie algebra](https://arxiv.org/abs/1009.1654). It says: “We show that the zeroth cohomology of M. Kontsevich's graph complex is isomorphic to the Grothendieck-Teichmueller Lie algebra grt₁. The map is explicitly described.”

**Sources:**

- [T. Willwacher, M. Kontsevich's graph complex and the Grothendieck–Teichmüller Lie algebra, Inventiones mathematicae 200 (2015), 671–760](https://doi.org/10.1007/s00222-014-0528-x)

### The Balmer spectrum is the universal space supporting tensor-triangulated geometry

**Remember:** Prime thick tensor ideals form Spc(K), the final space carrying a support classifying all radical ideals.

*True by definition.* Rank \#8967. MSC 18G80 (Derived categories, triangulated categories), 14A30. arXiv math.CT, math.AG. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A support datum on a tensor triangulated category K is a space X with a closed subset σ(a) for each object a of K. It requires σ(0) = ∅, σ(1) = X, σ(a⊕b) = σ(a) ∪ σ(b), σ(a⊗b) = σ(a) ∩ σ(b) and σ(a\[1\]) = σ(a). Each triangle a → b → c → a\[1\] gives σ(b) ⊆ σ(a) ∪ σ(c).

**Problem.** For essentially small K, the prime thick tensor ideals form a support datum Spc K, with supp(a) the set of primes not containing a. Every support datum (X, σ) on K comes from it by a unique continuous map f: X → Spc K with σ(a) = f⁻¹(supp a).

**How the definition helps.** For each x, the support axioms make {a ∣ x ∉ σ(a)} a proper prime thick tensor ideal (our own). Taking this ideal as f(x) gives the required inverse images, hence continuity and uniqueness (our own). Balmer support itself satisfies the axioms by the thick tensor ideal and primality conditions (our own).

**nLab:** [spectrum of a tensor triangulated category](https://ncatlab.org/nlab/show/spectrum+of+a+tensor+triangulated+category). It says: “the prime ideals are taken to be the thick subcategories which behave as prime ideals under the tensor product, in the obvious way.”

**Paper or page:** [The Balmer spectrum of certain Deligne-Mumford stacks](https://arxiv.org/abs/2101.01446). It says: “The cohomological support (Specʰ(R),V) is a support data on 𝒯 iff for all X,Y∈𝒯 the set V(X) is closed and V(X⊗Y)=V(X)∩V(Y).”

**Sources:**

- [Paul Balmer, The spectrum of prime ideals in tensor triangulated categories, J. Reine Angew. Math. 588 (2005) 149–168](https://doi.org/10.1515/crll.2005.2005.588.149)

### Twisted complexes over an A∞-category build its universal triangulated envelope

**Remember:** Keeping higher Massey products up to coherent homotopy lets twisted complexes generate a triangulated envelope.

*Makes the theorem clean to state or prove.* Rank \#12046. MSC 18G70 (A<sub>∞</sub>-categories, relations with homological mirror symmetry), 18G35. arXiv math.CT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A twisted complex over an A∞-category A is a finite sum of shifted objects of A with a strictly triangular matrix δ of degree-one morphisms. Here A has compositions mₙ for n ≥ 1 only, and δ must solve the Maurer–Cartan equation ∑ₙ≥₁ mₙ(δ,…,δ) = 0. Twisted complexes form an A∞-category Tw A (our own).

**Problem.** The A∞ Yoneda embedding of A into A∞-modules over A factors through Tw A. It induces an equivalence from H⁰(Tw A) to the triangulated subcategory of the derived category of A generated by its objects (Lefèvre-Hasegawa).

**How the definition helps.** Triangularity makes each twisted complex an iterated cone of shifted objects, so its image lies in the triangulated closure of the objects (our own). Lefèvre-Hasegawa’s Yoneda theorem for twisted complexes identifies H⁰(Tw A) with that whole closure.

**Paper or page:** [Perverse coherent extensions on Calabi-Yau threefolds and representations of cohomological Hall algebras](https://arxiv.org/abs/2309.16582). It says: “inducing an equivalence of triangulated categories H⁰(Y₂): H⁰(Tw A) → Triang(Aᵢ) where Triang(Aᵢ) denotes the triangulated subcategory of D(A) generated by the objects Aᵢ.”

**Sources:**

- [M. Kontsevich, Homological algebra of mirror symmetry, Proceedings of the ICM, Zürich 1994](https://doi.org/10.1007/978-3-0348-9078-6_11)

### Using flat modules instead of projectives gives every module a cover

**Remember:** Relaxing projective covers to flat covers allows direct limits, making flat covers exist uniquely over every ring.

*Rules out counterexamples.* Rank \#9301. MSC 18G25 (Relative homological algebra, projective classes (category-theoretic aspects)), 16D40. arXiv math.RA, math.CT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A flat cover of M is a map F → M, with F flat, through which every map from a flat module to M factors. Also, every endomorphism of F over M must be an automorphism. A projective cover of M is a surjection from a projective module P with superfluous kernel K: N + K = P forces N = P.

**Problem.** Every module over every ring has a flat cover (Bican, El Bashir and Enochs, 2001). Projective covers do not always exist: the ℤ-module ℤ/2ℤ has none.

**How the definition helps.** Flat modules are closed under direct limits, and Enochs showed that such a precovering class is covering (our own summary). Bican and El Bashir showed that flat precovers exist (our own summary). The kernel of a projective cover lies in J(R)P, where J(R) is the Jacobson radical (our own). Since J(ℤ) = 0, a projective cover of ℤ/2ℤ would be an isomorphism from a projective, which is impossible (our own).

**Wikipedia:** [Projective cover](https://en.wikipedia.org/wiki/Projective_cover), [Flat cover](https://en.wikipedia.org/wiki/Flat_cover). It says: “the natural map from Z onto Z/2Z is not a projective cover of the Z-module Z/2Z (which in fact has no projective cover).”

**Sources:**

- [L. Bican, R. El Bashir and E. Enochs, All modules have flat covers, Bulletin of the London Mathematical Society 33 (2001)](https://doi.org/10.1017/S0024609301008104)

### Butterflies describe weak morphisms of 2-groups with ordinary group diagrams

**Remember:** A butterfly replaces a weak 2-functor of crossed modules with a single group extension P bridging both complexes cleanly.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12025. MSC 18G45 (2-groups, crossed modules, crossed complexes), 18N10, 20E22. arXiv math.CT, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A crossed module X is a group map X₁ → X₀ with a compatible action of X₀ on X₁ (our own). A butterfly from X to Y is a group P through which both factor: X₁ → P → X₀ and Y₁ → P → Y₀. Also Y₁ → P → X₀ is short exact, X₁ → P → Y₀ is trivial, and conjugation in P induces both actions.

**Problem.** Under the correspondence of strict 2-groups with crossed modules, weak 2-functors between 2-groups correspond to butterflies between their crossed modules (Noohi, Aldrovandi–Noohi). Strict maps of crossed modules give only the strict 2-functors.

**How the definition helps.** A weak 2-functor need not be strict on X₀, but it becomes strict after passing to a cover of X₀ (our own). In a butterfly, the surjection P → X₀ is that cover, and P → Y₀ carries it to Y₀ (our own). Under the correspondence between crossed modules and categories internal to groups, butterflies are the saturated anafunctors, which are functors defined through a surjective cover.

**nLab:** [butterfly](https://ncatlab.org/nlab/show/butterfly). It says: “Under the correspondence between crossed modules and categories internal to Grp, butterflies are precisely the saturated anafunctors internal to Grp, using the Grothendieck pretopology of surjective homomorphisms.”

**Sources:**

- [Behrang Noohi, On weak maps between 2-groups, arXiv:math/0506313 (2005)](https://arxiv.org/abs/math/0506313)
- [Ettore Aldrovandi, Behrang Noohi, Butterflies I: morphisms of 2-group stacks, Advances in Mathematics 221 (2009) 687–773, arXiv:0808.3627](https://arxiv.org/abs/0808.3627)

### Hovey's correspondence matches abelian model structures with cotorsion pairs

**Remember:** Characterizing cofibrant/fibrant objects by Ext¹-orthogonality matches model structures with cotorsion pairs.

*Makes the theorem clean to state or prove.* Rank \#12674. MSC 18G25 (Relative homological algebra, projective classes (category-theoretic aspects)), 18N40. arXiv math.CT, math.RA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A model structure on a complete and cocomplete abelian category is abelian when two conditions hold. Cofibrations are exactly the monomorphisms with cofibrant cokernel, and fibrations are exactly the epimorphisms with fibrant kernel. So classes of objects fix the classes of maps: the cofibrant objects 𝒞, the fibrant objects ℱ and the trivial objects 𝒲.

**Problem.** Abelian model structures correspond one to one to triples (𝒞, 𝒲, ℱ) in which 𝒲 is thick, and (𝒞 ∩ 𝒲, ℱ) and (𝒞, ℱ ∩ 𝒲) are complete cotorsion pairs (Hovey, 2002). Thick means closed under summands, with two-out-of-three in short exact sequences.

**How the definition helps.** Maps are described by kernels and cokernels, so each model axiom becomes a statement about classes of objects. A monomorphism lifts against an epimorphism when Ext¹ of the cokernel into the kernel vanishes, so lifting becomes a cotorsion pair and factorization becomes completeness (our own summary). Two-out-of-three for weak equivalences becomes thickness of 𝒲.

**nLab:** [abelian model category](https://ncatlab.org/nlab/show/abelian+model+category). It says: “Then there exists a unique abelian model structure on 𝒜 such that 𝒞, ℱ, 𝒲 are the classes of cofibrant, fibrant, and trivial objects, respectively.”

**Sources:**

- [M. Hovey, Cotorsion pairs, model category structures, and representation theory, Mathematische Zeitschrift 241 (2002)](https://doi.org/10.1007/s00209-002-0431-9)

### Operadic Koszul duality pairs Com with Lie and gives minimal resolutions

**Remember:** Quadratic operads have orthogonal Koszul duals P<sup>!</sup>, pairing Com ↔︎ Lie and building minimal resolutions Ω(P<sup>¡</sup>).

*Makes the theorem clean to state or prove.* Rank \#6456. MSC 18M70 (Algebraic operads, cooperads, and Koszul duality), 18G35. arXiv math.QA, math.AT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A quadratic operad P = F(E)/(R) is generated by binary operations E modulo quadratic relations R ⊂ F(E)(3). Its Koszul dual operad P<sup>!</sup> has dual generators E\* and orthogonal relations R⊥, and P is Koszul when the cobar construction Ω(P<sup>¡</sup>) resolves P.

**Problem.** Ginzburg–Kapranov Koszul duality pairs the commutative and Lie operads (Com<sup>!</sup> = Lie) and makes Ass self-dual, yielding minimal cofibrant resolutions (A∞, C∞, L∞) and derived equivalences of algebras.

**How the definition helps.** Restricting to quadratic presentations lets linear orthogonality define P<sup>!</sup> cleanly, and the Koszul property turns the huge bar-cobar resolution into the tiny cobar complex Ω(P<sup>¡</sup>) (our own). The hard work is proving acyclicity of the Koszul complex for specific operads like Ass, Com, Lie, and Poisson (our own).

**Wikipedia:** [Koszul duality](https://en.wikipedia.org/wiki/Koszul_duality). It says: “An extension of the above concept of Koszul duality was formulated by Ginzburg and Kapranov who introduced the notion of a quadratic operad and defined the quadratic dual of such an operad. ... Koszul duality for operads states an equivalence between algebras over dual operads.”

**Sources:**

- Ginzburg &amp; Kapranov, Koszul Duality for Operads (1994)
- Loday &amp; Vallette, Algebraic Operads (2012)

### Framed tangles as the free ribbon category give link invariants from any object

**Remember:** Framed tangles form the free ribbon category on one point, so any object in a ribbon category generates a knot invariant.

*True by definition.* Rank \#5798. MSC 18M15 (Braided monoidal categories and ribbon categories), 57K16. arXiv math.QA, math.GT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** The category of framed oriented tangles has finite sequences of oriented points as objects and isotopy classes of framed tangles between them as morphisms. Composition stacks tangles, and the tensor product places them side by side. A ribbon category is a braided monoidal category with duals and a compatible twist (our own).

**Problem.** The category of framed oriented tangles is the free strict ribbon category on one object, the positively oriented point (Shum). So each object V of a strict ribbon category determines a unique strict ribbon functor from framed oriented tangles that sends the point to V.

**How the definition helps.** A functor out of a free ribbon category is fixed by where it sends the generating point, so each object V gives one such functor (our own). The functor sends crossings, cups, caps and twists of tangles to the braiding, duality maps and twist of the target (our own). The freeness itself is Shum’s coherence theorem (our own).

**nLab:** [Shum's theorem](https://ncatlab.org/nlab/show/Shum%27s+theorem). It says: “The category of framed oriented tangles FrOrTang is equivalently the free ribbon category generated by a single object.”

**Sources:**

- [Mei Chee Shum, Tortile tensor categories (1994)](https://doi.org/10.1016/0022-4049(92)00039-T)

### Moderate tensor-power growth characterizes supergroup representations

**Remember:** Bounding lengths of X⊗ⁿ exponentially inside a symmetric tensor category suffices for Deligne's supergroup reconstruction.

*Makes the theorem clean to state or prove.* Rank \#6558. MSC 18M25 (Tannakian categories), 18M05. arXiv math.QA, math.CT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A tensor category has moderate growth if the lengths of the tensor powers of each object grow at most exponentially. That is, for every object X some real N ≥ 1 has length(X⊗ⁿ) ≤ Nⁿ for all n ≥ 1. Here a tensor category is a rigid symmetric k-linear abelian tensor category with finite-length objects, finite-dimensional morphism spaces and End(𝟙) = k.

**Problem.** Over an algebraically closed field k of characteristic zero, every tensor category of moderate growth is equivalent as a symmetric tensor category to some Rep(G,ε). Here Rep(G,ε) is the category of representations of an affine supergroup G on which an element ε with ε² = 1 acts by parity.

**How the definition helps.** A representation X of a supergroup has length(X⊗ⁿ) ≤ (dim X)ⁿ, so moderate growth is a necessary condition visible inside C (our own). Deligne’s super-Tannakian theorem shows that it is also sufficient, and produces G and ε from C (our own).

**nLab:** [Deligne's theorem on tensor categories](https://ncatlab.org/nlab/show/Deligne%27s+theorem+on+tensor+categories), [Tannakian category](https://ncatlab.org/nlab/show/Tannakian+category). It says: “Categories that do not satisfy sub-exponential growth have come to be known as Deligne categories”

**Sources:**

- [Pierre Deligne, Catégories tensorielles, Moscow Mathematical Journal 2 (2002) no. 2, 227–248](https://www.math.ias.edu/files/deligne/Tensorielles.pdf)
- [Serina Hu, An Introduction to Deligne Categories, arXiv:2404.08689 (2024)](https://arxiv.org/abs/2404.08689)

### Non-degenerate braiding in modular tensor categories makes S invertible for SL₂(ℤ)

**Remember:** Trivial Müger center on a ribbon fusion category makes the S-matrix invertible so SL₂(ℤ) acts on the torus.

*Makes the theorem clean to state or prove.* Rank \#11084. MSC 18M20 (Fusion categories, modular tensor categories, modular functors), 57K16, 81V27. arXiv math.QA, math.CT. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A modular tensor category is a ribbon fusion category over ℂ whose braiding is non-degenerate: the only objects braiding trivially with every object are direct sums of the monoidal unit.

**Problem.** In a modular tensor category the S-matrix is invertible. With the diagonal matrix T of twists, it satisfies the relations of the modular group SL(2, ℤ) up to scalars: (ST)<sup>3</sup> is a nonzero multiple of S<sup>2</sup>, and S<sup>2</sup> is a nonzero multiple of a permutation matrix whose square is 1. So S and T give a projective representation of SL(2, ℤ).

**How the definition helps.** Non-degeneracy is the right condition because, by Bruguières's theorem as quoted, it holds exactly when S is invertible. Only an invertible S can stand for the element of the modular group that sends τ to −1/τ (our own). Invertibility also makes the Gauss sum p = Σ<sub>i</sub> θ<sub>i</sub> d<sub>i</sub><sup>2</sup> nonzero, with θ<sub>i</sub> the twists and d<sub>i</sub> the dimensions, and p is the scalar in (ST)<sup>3</sup> = pS<sup>2</sup> (our own). The relations themselves come from moving strands in diagrams. Without the condition the statement fails: for the representations of a finite group with the usual swap, every double braiding is the identity and S has rank 1 (our own).

**Wikipedia:** [Modular tensor category](https://en.wikipedia.org/wiki/Modular_tensor_category). It says: “The Bruguières modularity theorem asserts that a braided spherical fusion category has non-degenerate braiding if and only if its modular S-matrix is non-degenerate (invertible).”

**Sources:**

- [Vladimir G. Turaev, Modular categories and 3-manifold invariants, International Journal of Modern Physics B 6 (1992) 1807–1824](https://doi.org/10.1142/S0217979292000876)
- [Alain Bruguières, Catégories prémodulaires, modularisations et invariants des variétés de dimension 3, Mathematische Annalen 316 (2000) 215–236](https://doi.org/10.1007/s002080050011)
- [Michael Müger, On the structure of modular categories, Proceedings of the London Mathematical Society 87 (2003) 291–308](https://doi.org/10.1112/S0024611503014187)

### E∞-operads encode commutativity up to all higher homotopies

**Remember:** Replacing Com(n) by contractible free Sₙ-spaces gives E∞-operads recognizing infinite loop spaces and spectra.

*Makes the theorem clean to state or prove.* Rank \#12099. MSC 18M75 (Topological and simplicial operads), 55P48. arXiv math.AT, math.CT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** An E∞-operad is a symmetric topological (or simplicial) operad whose space of n-ary operations is contractible and carries a free action of the symmetric group Sₙ for every n ≥ 0, such as the colimit C<sub>∞</sub> of little n-cubes.

**Problem.** Every grouplike E∞-space is equivalent to an infinite loop space Ω<sup>∞</sup> E of a connective spectrum, and E∞-operads parametrize multiplications that are associative and commutative up to all higher coherent homotopies.

**How the definition helps.** Contractibility makes all n-ary products canonically homotopic while freeness of Sₙ prevents rigid fixed-point obstructions, turning strict commutativity (too rigid for homotopy theory) into a homotopy-invariant structure (our own). Recognizing spectra from E∞-spaces uses May's infinite loop space machine or Segal's Γ-spaces (our own).

**Wikipedia:** [E∞-operad](https://en.wikipedia.org/wiki/E%E2%88%9E-operad). It says: “In the theory of operads in algebra and algebraic topology, an E∞-operad is a parameter space for a multiplication map that is associative and commutative "up to all higher homotopies".”

**Sources:**

- May, The Geometry of Iterated Loop Spaces (1972)
- Boardman &amp; Vogt, Homotopy Invariant Algebraic Structures on Topological Spaces (1973)

### In hypergraph categories, the spider theorem turns network diagrams into hypergraphs

**Remember:** Equipping every object with a special commutative Frobenius algebra fuses connected webs into spiders, yielding hypergraphs.

*Makes the theorem clean to state or prove.* Rank \#10917. MSC 18M35 (Categories of networks and processes, compositionality), 18M30, 18M05. arXiv math.CT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A special commutative Frobenius algebra on an object X is a commutative monoid structure and a cocommutative comonoid structure on X (our own). The two satisfy the Frobenius law, and comultiplication followed by multiplication is the identity (our own). A hypergraph category is a symmetric monoidal category with such an algebra on every object, compatible with tensor products and the unit.

**Problem.** (Spider theorem) Any two connected composites of the Frobenius structure maps from X⊗ᵐ to X⊗ⁿ are equal, and this one morphism is called a spider. So string diagrams in a hypergraph category can be drawn as hypergraphs.

**How the definition helps.** The Frobenius laws fuse connected multiplication and comultiplication trees, and specialness removes the extra loops (our own). Commutativity and cocommutativity remove the ordering of the legs (our own). The spider theorem therefore identifies every connected component by its inputs and outputs, as in a hypergraph.

**nLab:** [hypergraph category](https://ncatlab.org/nlab/show/hypergraph+category). It says: “the real point is that the special commutative Frobenius axioms ensure that any composite of two such morphisms is again another such morphism.”

**Sources:**

- [Brendan Fong, David I. Spivak, Hypergraph categories, 2018, arXiv:1806.08304](https://arxiv.org/abs/1806.08304)

### Quotienting by Drinfeld centers makes braided fusion categories a Witt group

**Remember:** Declaring Drinfeld centers trivial makes reversed braiding the inverse of C, forming the Witt group of modular categories.

*True by definition.* Rank \#10657. MSC 18M20 (Fusion categories, modular tensor categories, modular functors), 18M15, 11E81. arXiv math.QA, math.CT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Work over an algebraically closed field of characteristic 0. A fusion category is a semisimple tensor category with finitely many simple objects, duals and a simple unit. A braiding is a natural isomorphism X ⊗ Y → Y ⊗ X satisfying the hexagon axioms. It is non-degenerate if the unit is the only simple object whose double braiding with every Y is the identity. The Drinfeld centre Z(A) of a fusion category A has as objects the objects X of A with a compatible natural isomorphism X ⊗ Y → Y ⊗ X; it is non-degenerate braided. C and D are Witt equivalent if C ⊠ Z(A) ≃ D ⊠ Z(B) as braided categories for some fusion categories A, B; here ⊠ is the Deligne product.

**Problem.** Witt classes form an abelian group under ⊠. The inverse of the class of C is C with the reversed braiding, and a category lies in the unit class exactly when it is a Drinfeld centre (Davydov, Müger, Nikshych and Ostrik).

**How the definition helps.** Let C′ be C with the reversed braiding. Müger proved C ⊠ C′ ≃ Z(C). Drinfeld centres are trivial by definition, so C′ is the inverse of C. This copies the Witt group of quadratic forms, where q ⊕ (−q) is hyperbolic. The work is Müger's equivalence, and the proof that only centres are trivial, which uses étale algebras.

**Paper or page:** [The Witt group of non-degenerate braided fusion categories](https://arxiv.org/abs/1009.2117). It says: “We give a characterization of Drinfeld centers of fusion categories as non-degenerate braided fusion categories containing a Lagrangian algebra. Further we study the quotient of the monoid of non-degenerate braided fusion categories modulo the submonoid of the Drinfeld centers and show that its formal properties are similar to those of the classical Witt group.”

**Sources:**

- [A. Davydov, M. Müger, D. Nikshych and V. Ostrik, The Witt group of non-degenerate braided fusion categories, Journal für die reine und angewandte Mathematik 677 (2013) 135–177](https://doi.org/10.1515/crelle.2012.014)
- [M. Müger, On the structure of modular categories, Proceedings of the London Mathematical Society 87 (2003) 291–308](https://doi.org/10.1112/S0024611503014187)

### The Drinfeld center upgrades any monoidal category into a braided one

**Remember:** Equipping objects with natural half-braidings forms the Drinfeld center Z(C), whose braiding arises by interchange.

*True by definition. Confidence: medium.* Rank \#11760. MSC 18M15 (Braided monoidal categories and ribbon categories), 18N10. arXiv math.CT, math.QA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Regard a monoidal category C as a bicategory BC with one object, whose composition is the tensor product. The Drinfeld center of C, in this form, has the pseudonatural transformations of the identity of BC as objects and modifications as morphisms. Such a transformation is an object X of C with coherent isomorphisms X⊗A ≅ A⊗X for all A, and transformations compose by tensor product (our own).

**Problem.** The Drinfeld center of a monoidal category is braided.

**How the definition helps.** Evaluating one transformation’s naturality isomorphism at the component of another swaps their order, and this swap is the braiding (our own). Pseudonaturality gives the braiding axioms (our own). The quoted monoidal equivalence transports this braiding to the usual Drinfeld center, whose objects are pairs of an object X and such isomorphisms.

**Paper or page:** [Categorical centers and Yetter--Drinfel\`d-modules as 2-categorical (bi)lax structures](https://arxiv.org/abs/2306.05337v1). It says: “There exists a monoidal equivalence of categories between the Drinfel\`d center of C and the category of pseudonatural transformations and their modifications”

**Sources:**

- [Categorical centers and Yetter--Drinfel\`d-modules as 2-categorical (bi)lax structures](https://arxiv.org/abs/2306.05337v1)

### Equal left and right traces make spherical diagrams invariant on the sphere

**Remember:** Requiring left and right traces to agree in a pivotal category makes closed diagrams invariant under isotopy on S².

*True by definition. Confidence: medium.* Rank \#10994. MSC 18M15 (Braided monoidal categories and ribbon categories). arXiv math.QA, math.CT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A pivotal category is a monoidal category with duals and a monoidal isomorphism from each object to its double dual (our own). There an endomorphism has a left trace and a right trace, which close its strand by a loop on the left or on the right (our own). A spherical category is a pivotal category in which the two traces agree for every endomorphism.

**Problem.** In a spherical category, the value of a closed diagram does not change when the diagram moves on the sphere.

**How the definition helps.** Equal traces supply the one move that plane isotopy lacks (our own explanation). On the sphere, a strand that passes behind the point at infinity turns a left closure into a right closure (our own explanation). Plane isotopy invariance already holds in every pivotal category, by a coherence theorem (our own summary). Every isotopy of the sphere splits into plane moves and such passes (our own).

**nLab:** [spherical category](https://ncatlab.org/nlab/show/spherical+category). It says: “A spherical category is a pivotal category C where the left and right trace operations coincide on all objects.”

**Sources:**

- [John Barrett and Bruce Westbury, Spherical Categories (1999)](https://doi.org/10.1006/aima.1998.1800)

### Algebras over genus-0 moduli space homology solve the WDVV equations

**Remember:** Gluing stable genus-0 curves gives the hypercommutative operad, whose cyclic algebras match solutions of the WDVV equations.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10886. MSC 18M70 (Algebraic operads, cooperads, and Koszul duality), 14H10, 53D45. arXiv math.AG, math.QA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A stable curve of genus 0 with n + 1 marked points is a tree of projective lines with n + 1 distinct marked points, where each line has at least three points that are marked or meet another line. These curves form the moduli space M̄<sub>0,n+1</sub>, a compact complex manifold of dimension n − 2. Their rational homology, with the maps that glue the last marked point of one curve to a marked point of another, is the hypercommutative operad. In an algebra over it, the fundamental class of M̄<sub>0,n+1</sub> gives a symmetric operation (x₁, …, xₙ) of degree 2(n − 2).

**Problem.** Getzler: the operations (x₁, …, xₙ) generate the operad, and all relations follow from ∑ ±((a, b, x<sub>S</sub>), c, x<sub>T</sub>) = ∑ ±(a, (b, c, x<sub>S</sub>), x<sub>T</sub>), with both sums over the splittings of x₁, …, xₙ into two groups, n ≥ 0. Kontsevich and Manin: on a finite-dimensional graded vector space over ℚ with a nondegenerate symmetric pairing, such an algebra with ⟨(x₁, …, xₙ), xₙ₊₁⟩ symmetric in all entries is the same as a formal power series with terms of degree at least 3 that solves the WDVV equations.

**How the definition helps.** M̄<sub>0,4</sub> is the projective line, and its three points where the curve breaks are homologous. Pulled back to M̄<sub>0,n+1</sub>, this gives the relations; for n = 0 it says that (a, b) is associative. The series is the sum over n ≥ 2 of ⟨(x, …, x), x⟩/(n + 1)!, and WDVV says that the sum over m of (a, b, t, …, t)/m!, with m entries t, is an associative product for every t (our own summary). The work is Keel's theorem that the boundary divisors generate the cohomology of M̄<sub>0,n+1</sub>, with relations from M̄<sub>0,4</sub> and from divisors that do not meet.

**Paper or page:** [Operads and moduli spaces of genus 0 Riemann surfaces](https://arxiv.org/abs/alg-geom/9411004), [Gromov-Witten classes, quantum cohomology, and enumerative geometry](https://arxiv.org/abs/hep-th/9402147). It says: “We study a pair of dual operads which arise in the study of moduli spaces of pointed genus 0 curves (this duality is similar to that between commutative and Lie algebras). These operads are both quadratic, and even Koszul, and arise in the theory of quantum cohomology.”

**Sources:**

- [M. Kontsevich and Yu. Manin, Gromov–Witten classes, quantum cohomology, and enumerative geometry, Communications in Mathematical Physics 164 (1994), 525–562](https://doi.org/10.1007/BF02101490)
- [E. Getzler, Operads and moduli spaces of genus 0 Riemann surfaces, in The Moduli Space of Curves, Progress in Mathematics 129, Birkhäuser, 1995, 199–230](https://doi.org/10.1007/978-1-4612-4264-2_8)

### Formality of the little disks operad quantizes every Poisson n-algebra

**Remember:** Quasi-isomorphing little n-disks chains to their homology quantizes every Poisson n-algebra to an E<sub>n</sub>-algebra.

*True by definition.* Rank \#10488. MSC 18M70 (Algebraic operads, cooperads, and Koszul duality), 55P48, 53D55. arXiv math.QA, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For n ≥ 2, the homology of the little n-disks operad Eₙ is the operad of Poisson n-algebras. These are commutative algebras with a Lie bracket of degree 1 − n acting by derivations. Eₙ is formal over a field of characteristic zero if its chain operad is quasi-isomorphic, as an operad, to its homology.

**Problem.** Over a field of characteristic zero and for n ≥ 2, Eₙ-algebras and Poisson n-algebras have equivalent homotopy theories. So every Poisson n-algebra comes from an Eₙ-algebra, a deformation quantization in the sense of factorization algebras.

**How the definition helps.** Quasi-isomorphic operads have equivalent homotopy theories of algebras in characteristic zero. So once Eₙ is formal, quantization is transport along a chosen quasi-isomorphism (our own). The work moves into the formality theorem of Kontsevich and Tamarkin. The choices of formality map form a torsor under the homotopy automorphisms of Eₙ, a higher analogue of the Grothendieck–Teichmüller group.

**nLab:** [Poisson n-algebra](https://ncatlab.org/nlab/show/Poisson+n-algebra), [Kontsevich formality](https://ncatlab.org/nlab/show/Kontsevich+formality). It says: “the E-n operad is formal (see the little n-disk operad is formal), hence equivalent to its homology, and so in this context Eₙ-algebras are equivalent to Poisson n-algebras.”

**Sources:**

- [Maxim Kontsevich, Operads and Motives in Deformation Quantization, Letters in Mathematical Physics 48 (1999) 35–72](https://doi.org/10.1023/A:1007555725247)
- [Dmitry E. Tamarkin, Formality of Chain Operad of Little Discs, Letters in Mathematical Physics 66 (2003) 65–72](https://doi.org/10.1023/B:MATH.0000017651.12703.a1)

### Quotienting by negligible maps makes spherical trace pairings nondegenerate

**Remember:** Defining negligible maps as the trace-pairing kernel makes modding them out produce a nondegenerate semisimplification.

*True by definition.* Rank \#12501. MSC 18M10 (Traced monoidal categories, compact closed categories, star-autonomous categories), 18M20. arXiv math.QA, math.CT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A k-linear spherical category is a tensor category with duals in which the left and right traces of every endomorphism agree. A map f: X → Y in it is negligible if tr(g ∘ f) = 0 for every g: Y → X. The negligible quotient divides each morphism space by its subspace of negligible maps.

**Problem.** Take a spherical category whose maps from the tensor unit to itself are the base-field scalars. On its negligible quotient, the trace pairing (f, g) ↦ tr(g ∘ f) is nondegenerate.

**How the definition helps.** Negligible maps are exactly the kernel of the trace pairing, so dividing them out makes the pairing nondegenerate by construction (our own argument). The work is to prove that negligible maps form a tensor ideal, so that composition and tensor products pass to the quotient (our own explanation). That proof uses the equality of left and right traces (our own explanation). The quoted proposition identifies this ideal with the unique maximal ideal.

**Paper or page:** [Categories generated by a trivalent vertex](https://arxiv.org/abs/1501.06869v3). It says: “An evaluable pivotal category has a unique maximal ideal, the negligible ideal.”

**Sources:**

- [Categories generated by a trivalent vertex (arXiv 1501.06869v3)](https://arxiv.org/abs/1501.06869v3)

### Special commutative Frobenius algebras give the spider rule of the ZX-calculus

**Remember:** An orthonormal qubit basis defines a special commutative Frobenius algebra whose normal form is spider fusion.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11507. MSC 18M40 (Dagger categories, categorical quantum mechanics), 18M30, 81P45. arXiv quant-ph, math.CT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** In the ZX-calculus, an orthonormal basis B of the qubit space gives a special commutative Frobenius algebra. Its comultiplication copies each basis vector, b ↦ b⊗b, and its counit deletes it, b ↦ 1. Its multiplication and unit are the adjoints of these two linear maps.

**Problem.** Two connected diagrams built from these four maps are equal exactly when they have the same numbers of inputs and outputs (Coecke and Duncan). Each such diagram is called a spider.

**How the definition helps.** The Frobenius, special and commutative laws rewrite any connected diagram of these maps into one normal form fixed by its inputs and outputs. That normal form is the spider, and spider fusion then replaces long algebraic checks.

**nLab:** [ZX-calculus](https://ncatlab.org/nlab/show/ZX-calculus). It says: “since the Frobenius algebra-property ensures --- recalled as Coecke &amp; Duncan (2011), Theorem 1 --- that any connected diagrams are equal iff they have the same number of in/outputs”

**Sources:**

- [B. Coecke, R. Duncan, Interacting Quantum Observables: Categorical Algebra and Diagrammatics, New Journal of Physics 13 (2011) 043016, arXiv:0906.4725](https://arxiv.org/abs/0906.4725)

### Dendroidal sets extend simplicial sets to trees to model ∞-operads

**Remember:** Replacing linear chains Δ by rooted trees Ω yields dendroidal sets, whose inner horn fillers model homotopy-coherent operads.

*Makes the theorem clean to state or prove.* Rank \#13441. MSC 18M75 (Topological and simplicial operads), 18N70. arXiv math.AT, math.CT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The Moerdijk–Weiss tree category Ω has finite rooted trees as objects and morphisms generated by operadic face and degeneracy maps of free symmetric operads. A dendroidal set is a presheaf Ωᵒᵖ → Set.

**Problem.** The dendroidal nerve embeds colored symmetric operads fully faithfully into dendroidal sets, and dendroidal inner-horn-filling complexes (∞-operads) carry a model structure Quillen equivalent to simplicial operads.

**How the definition helps.** Linear trees in Ω recover the simplex category Δ verbatim, so replacing simplices by trees generalizes Joyal's quasi-category framework straight from categories to colored operads (our own). Establishing the Cisinski–Moerdijk model structure and its Quillen equivalence with simplicial operads carries the heavy combinatorics (our own).

**Wikipedia:** [Dendroidal set](https://en.wikipedia.org/wiki/Dendroidal_set). It says: “In mathematics, a dendroidal set is a generalization of simplicial sets introduced by Moerdijk &amp; Weiss (2007). They have the same relation to (colored symmetric) operads, also called symmetric multicategories, that simplicial sets have to categories.”

**Sources:**

- Moerdijk &amp; Weiss, Dendroidal Sets (2007)
- Cisinski &amp; Moerdijk, Dendroidal Sets as Models for Homotopy Operads (2011)

### Globular sets and globular operads encode weak ω-categories by cell shapes

**Remember:** Indexing k-cells by globular sets lets a contractible globular operad define weak ω-categories with all coherences.

*Makes the theorem clean to state or prove.* Rank \#13468. MSC 18M90 (Globular operads), 18N20. arXiv math.CT. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A globular set is a sequence of sets X₀, X₁, X₂, … with source and target maps sₙ, tₙ: Xₙ → Xₙ₋₁ obeying the globular identities s·s = s·t and t·s = t·t. A globular operad is a collection of operations indexed by globular pasting diagrams, acting on globular sets.

**Problem.** Algebras for a contractible globular operad (Batanin–Leinster) give a fully algebraic definition of weak ω-categories in which every higher coherence cell exists automatically without listing axioms by dimension.

**How the definition helps.** The globular identities enforce that parallel k-cells share the same source and target boundaries, while contractibility of the globular operad supplies a cell witnessing every possible composition law and every coherence between them (our own). Comparing Batanin–Leinster weak ω-categories with simplicial models remains deep higher-categorical work (our own).

**Wikipedia:** [Globular set](https://en.wikipedia.org/wiki/Globular_set). It says: “a globular set is a higher-dimensional generalization of a directed graph. Precisely, it is a sequence of sets X0,X1,X2,… equipped with pairs of functions sn,tn:Xn→Xn−1 such that sn∘sn+1=sn∘tn+1, tn∘sn+1=tn∘tn+1. ... gave a definition of a weak ∞-category in terms of globular sets.”

**Sources:**

- Batanin, Monoidal Globular Categories as a Natural Environment for the Theory of Weak n-Categories (1998)
- Leinster, Higher Operads, Higher Categories (2004)

### Generalized multicategories as monoids in Span(V, T) recover the right functors

**Remember:** Working in the double category Span(V, T) supplies vertical object maps, so monoid maps match T-multicategory functors.

*Makes the theorem clean to state or prove.* Rank \#12754. MSC 18M65 (Non-symmetric operads, multicategories, generalized multicategories), 18C15, 18N10. arXiv math.CT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let T be a cartesian monad on a category V with pullbacks. A T-multicategory is a monoid for composition of spans X ← R → TX, where R holds operations with sources in TX and targets in X. The double category Span(V,T) has these spans as horizontal arrows and the maps of V as vertical arrows.

**Problem.** Monoid homomorphisms in the double category Span(V,T) are exactly the usual functors between T-multicategories. This holds in the examples, such as categories, multicategories and globular operads.

**How the definition helps.** A functor needs a map of objects, and the vertical arrows of the double category supply exactly that. In the bicategory of T-spans, a colax monad morphism has an arbitrary span as its object part, not a map of V.

**nLab:** [generalized multicategory](https://ncatlab.org/nlab/show/generalized+multicategory). It says: “Thus, a better definition of T-multicategory is "a monoid in the double category Span(V,T)," since this definition recovers the correct morphisms immediately.”

**Sources:**

- [G. S. H. Cruttwell, M. A. Shulman, A unified framework for generalized multicategories, Theory Appl. Categ. 24 (2010) 580–655, arXiv:0907.2460](https://arxiv.org/abs/0907.2460)

### Bi-initiality makes finite sets and bijections the initial symmetric rig category

**Remember:** Using bi-initiality up to unique invertible 2-cell makes the groupoid of finite sets the initial symmetric rig category.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13525. MSC 18M50 (Bimonoidal, skew-monoidal, duoidal categories), 18N10. arXiv math.CT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** An object I of a 2-category is bi-initial if each hom-category Hom(I,A) is equivalent to the terminal category. That is, every object A receives a 1-morphism from I, and exactly one 2-cell joins any two such 1-morphisms. This 2-cell is invertible.

**Problem.** The groupoid of finite sets and bijections is bi-initial in the 2-category of symmetric rig categories, just as ℕ is the initial commutative rig (Elgueta). A symmetric rig category has two symmetric monoidal structures ⊕ and ⊗, with ⊗ distributing over ⊕ up to coherent isomorphism.

**How the definition helps.** Rig functors out of finite sets are unique only up to a unique coherent isomorphism, and bi-initiality is exactly that kind of uniqueness (our own). Elgueta’s coherence theorem proves that finite sets and bijections have this property in the 2-category of symmetric rig categories (our own).

**nLab:** [rig category](https://ncatlab.org/nlab/show/rig+category). It says: “Using the correct definition of the 2-category of symmetric rig categories, the groupoid FinSet× of finite sets and bijections is the initial symmetric rig category, just as ℕ is the initial commutative rig.”

**Sources:**

- [Josep Elgueta, The groupoid of finite sets is biinitial in the 2-category of rig categories, Journal of Pure and Applied Algebra 225 (2021), arXiv:2004.08684](https://arxiv.org/abs/2004.08684)

### Stable ∞-categories give triangulated homotopy categories with functorial cones

**Remember:** Requiring pullback and pushout squares to coincide makes fiber/cofiber sequences functorial and triangulates hC.

*Makes the theorem clean to state or prove.* Rank \#5170. MSC 18N60 ((∞,1)-categories (quasi-categories, Segal spaces, etc.); ∞-topoi, stable ∞-categories), 18G80. arXiv math.CT, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A stable ∞-category has a zero object and all finite limits and colimits, and its pullback squares are exactly its pushout squares. The cone of a map X → Y is its pushout along the map X → 0 (our own).

**Problem.** The homotopy category of a stable ∞-category is triangulated, and the octahedral axiom holds (Lurie). In the stable ∞-category itself, the cone of a morphism is a pushout, so it is functorial.

**How the definition helps.** Pushing out X → Y along X → 0 defines its cone functorially (our own). Pasting pushouts for two composable arrows gives the coherent diagram behind the octahedral axiom. Lurie’s theorem takes these diagrams to distinguished triangles in the homotopy category.

**nLab:** [stable (infinity,1)-category](https://ncatlab.org/nlab/show/stable+%28infinity%2C1%29-category), [triangulated category](https://ncatlab.org/nlab/show/triangulated+category), [enhanced triangulated category](https://ncatlab.org/nlab/show/enhanced+triangulated+category). It says: “The complexity and bad behavior of triangulated categories comes from them being the decategorification of a structure that is natural in higher category theory.”

**Sources:**

- [Jacob Lurie, Stable Infinity Categories, arXiv:math/0608228 (2006)](https://arxiv.org/abs/math/0608228)
- [Fernando Muro, Stefan Schwede, Neil Strickland, Triangulated categories without models, Inventiones Mathematicae 170 (2007) 231–241; arXiv:0704.1378](https://arxiv.org/abs/0704.1378)

### In an ∞-topos, universal colimits and descent make every colimit van Kampen

**Remember:** Axiomatizing universal colimits and effective groupoid objects guarantees descent (van Kampen) for every colimit.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#2509. MSC 18N60 ((∞,1)-categories (quasi-categories, Segal spaces, etc.); ∞-topoi, stable ∞-categories), 18A30. arXiv math.CT, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A colimit is van Kampen if an object over the colimit is the same as a compatible family of objects over its pieces. Precisely, the slice functor x ↦ C/x takes it to a limit of categories.

**Problem.** A presentable (∞,1)-category is an ∞-topos exactly when all its colimits are van Kampen. So, with the circle as the coequalizer of 1 ⇉ 1, descent in ∞-groupoids gives ΩS¹ ≃ ℤ.

**How the definition helps.** Descent for the circle, the coequalizer of 1 ⇉ 1, says that a space over S¹ is a space with a self-equivalence (our own). Translation on ℤ gives one with contractible total space, so its fibre is ΩS¹ ≃ ℤ (our own). Lurie’s characterization of ∞-toposes supplies descent for all small colimits.

**nLab:** [van Kampen colimit](https://ncatlab.org/nlab/show/van+Kampen+colimit), [(infinity,1)-topos](https://ncatlab.org/nlab/show/%28infinity%2C1%29-topos). It says: “gives a concise proof that the loop space of the circle is equivalent to the integers”

**Sources:**

- [Pawel Sobocinski, Tobias Heindel, Being Van Kampen is a universal property, Log. Methods Comput. Sci. 7 (2011), arXiv:1101.4594](https://arxiv.org/abs/1101.4594)
- [Jacob Lurie, Higher Topos Theory, Annals of Mathematics Studies 170 (2009), arXiv:math/0608040](https://arxiv.org/abs/math/0608040)

### Dwyer–Kan simplicial localization retains full mapping spaces instead of just π₀

**Remember:** Simplicial localization L(C, W) inverts W up to homotopy, recovering Ho(C) on π₀ while keeping full mapping spaces.

*Makes the theorem clean to state or prove.* Rank \#11170. MSC 18N55 (Localizations (e.g., simplicial localization, Bousfield localization)), 18N40. arXiv math.AT, math.CT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Given a category C and a class W of weak equivalences, the Dwyer–Kan simplicial localization L(C, W) (or hammock localization Lᴴ(C, W)) is a simplicially enriched category obtained by freely resolving C and inverting W at every simplicial level.

**Problem.** The path-component category π₀L(C, W) recovers the ordinary Gabriel–Zisman localization C\[W⁻¹\], while the simplicial hom-spaces compute the true derived mapping spaces of any model category without losing higher homotopy data.

**How the definition helps.** Replacing strict formal inverses by simplicial resolutions or hammocks of zigzags remembers how two zigzags are homotopic, avoiding the collapse of higher homotopy groups that destroys homotopy limits in Ho(C) (our own). Proving that hammock localization agrees with derived function complexes in a model category is Dwyer and Kan's theorem (our own).

**Wikipedia:** [Simplicial localization](https://en.wikipedia.org/wiki/Simplicial_localization). It says: “the simplicial localization of a category C with respect to a class W of morphisms of C is a simplicial category LC whose π0 is the localization C\[W−1\] of C with respect to W; that is, π0LC(x,y)=C\[W−1\](x,y) for any objects x, y in C. The notion is due to Dwyer and Kan.”

**Sources:**

- Dwyer &amp; Kan, Simplicial Localizations of Categories (1980)
- Dwyer &amp; Kan, Calculating Simplicial Localizations (1980)

### Every weak tricategory is equivalent to a semi-strict Gray-category

**Remember:** Keeping only interchange weak in a Gray-category preserves braidings while strictifying every other tricategory coherence.

*Makes the theorem clean to state or prove.* Rank \#7168. MSC 18N20 (Tricategories, weak n-categories, coherence, semi-strictification). arXiv math.CT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A Gray-category is a 3-category that is strict except for the interchange law. Two 2-cells side by side slide past each other only up to a coherent isomorphism. Formally, it is a category enriched in strict 2-categories with the Gray tensor product.

**Problem.** Every tricategory, the fully weak kind of 3-category, is equivalent to a Gray-category (Gordon, Power and Street). Not every tricategory is equivalent to a strict 3-category.

**How the definition helps.** The interchange isomorphism keeps exactly the data that a braiding needs, so Gray-categories can hold tricategories that strict 3-categories cannot (our own). A nonsymmetric braided monoidal category gives a doubly degenerate tricategory that is not equivalent to a strict 3-category. The coherence theorem of Gordon, Power and Street proves that Gray-categories suffice (our own).

**nLab:** [Gray-category](https://ncatlab.org/nlab/show/Gray-category), [tricategory](https://ncatlab.org/nlab/show/tricategory), [semi-strict infinity-category](https://ncatlab.org/nlab/show/semi-strict+infinity-category). It says: “Not every tricategory is equivalent to a fully strict 3-category; any doubly-degenerate braided monoidal category which is not symmetric is an example.”

**Sources:**

- [Robert Gordon, A. John Power, Ross Street, Coherence for tricategories, Mem. Amer. Math. Soc. 117 no. 558 (1995)](https://doi.org/10.1090/memo/0558)

### E∞-ring spectra give cohomology theories coherent commutative multiplications

**Remember:** Refining a ring spectrum to an E∞-algebra gives a symmetric monoidal ∞-category of modules and power operations.

*Makes the theorem clean to state or prove.* Rank \#10687. MSC 18N70 (∞-operads and higher algebra), 55P43. arXiv math.AT, math.CT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** An E∞-ring spectrum (highly structured commutative ring spectrum) is a spectrum equipped with an action of an E∞-operad—equivalently, a commutative algebra object in the symmetric monoidal ∞-category of spectra.

**Problem.** While ordinary homotopy-commutative ring spectra lack well-behaved categories of modules, E∞-ring spectra admit symmetric monoidal ∞-categories of modules, derived algebraic geometry over the sphere spectrum, and systematic power operations.

**How the definition helps.** Keeping all higher associativity and commutativity homotopies coherent makes the smash product of R-modules associative and lets rings like KU, MU, and TMF act as genuine base rings in spectral algebraic geometry (our own). Constructing point-set symmetric monoidal models of spectra (EKMM, symmetric/orthogonal spectra) or Lurie's ∞-operadic framework takes the deep foundational work (our own).

**Wikipedia:** [Highly structured ring spectrum](https://en.wikipedia.org/wiki/Highly_structured_ring_spectrum). It says: “a highly structured ring spectrum or A∞-ring is an object in homotopy theory encoding a refinement of a multiplicative structure on a cohomology theory. A commutative version of an A∞-ring is called an E∞-ring.”

**Sources:**

- Elmendorf, Kriz, Mandell &amp; May, Rings, Modules, and Algebras in Stable Homotopy Theory (1997)
- Lurie, Higher Algebra (2017)

### Fully dualizable objects make the cobordism hypothesis an exact classification

**Remember:** Requiring duals plus adjoints for all evaluation maps up to dimension n classifies framed nD TQFTs by one object.

*Makes the theorem clean to state or prove.* Rank \#4913. MSC 18N65 ((∞, n)-categories and (∞,∞)-categories), 57R56, 18M10. arXiv math.CT, math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** In a symmetric monoidal (∞,n)-category, an object is fully dualizable if it has a dual and all the structure maps that arise have adjoints. That is, the evaluation and coevaluation maps have left and right adjoints, their units and counits have adjoints, and so on below dimension n.

**Problem.** Let C be a symmetric monoidal (∞,n)-category, and let Bordₙᶠʳ be the (∞,n)-category of framed bordisms. Evaluation at the framed point identifies the space of symmetric monoidal functors Bordₙᶠʳ → C with the space of fully dualizable objects of C.

**How the definition helps.** The framed point is fully dualizable among framed bordisms (our own explanation). Every symmetric monoidal functor preserves duals and adjoints, so it sends the framed point to a fully dualizable object (our own explanation). The framed cobordism hypothesis gives the converse: each such object extends to a field theory with a contractible space of choices.

**nLab:** [cobordism hypothesis](https://ncatlab.org/nlab/show/cobordism+hypothesis), [fully dualizable object](https://ncatlab.org/nlab/show/fully+dualizable+object), [functorial field theory](https://ncatlab.org/nlab/show/functorial+field+theory). It says: “before definitions of these higher category theoretical notions were available.”

**Sources:**

- [Jacob Lurie, On the Classification of Topological Field Theories, Current Developments in Mathematics 2008 (2009) 129–280, arXiv:0905.0465](https://arxiv.org/abs/0905.0465)
- [John C. Baez, James Dolan, Higher-dimensional algebra and topological quantum field theory, J. Math. Phys. 36 (1995) 6073–6105, arXiv:q-alg/9503002](https://arxiv.org/abs/q-alg/9503002)

### Symmetric monoidal ∞-categories as fibrations over Fin\_\* make lax functors easy

**Remember:** Encoding tensor products as a coCartesian fibration over Fin\_\* turns lax monoidal functors into fibration maps.

*Makes the theorem clean to state or prove.* Rank \#9182. MSC 18N70 (∞-operads and higher algebra), 18M05, 18N60. arXiv math.CT, math.AT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A symmetric monoidal ∞-category is a coCartesian fibration C<sup>⊗</sup> → Fin\_\* over finite pointed sets such that for each finite set I, the inert maps I\_+ → {i}\_+ induce an equivalence C<sup>⊗</sup><sub>I</sub> ≃ ∏<sub>i∈I</sub> C.

**Problem.** Let C be a symmetric monoidal ∞-category with fibration T → Fin, and D an ∞-category with finite products. Then lax symmetric monoidal functors from C to D with the product are the same as functors F : T → D that send each family (X<sub>i</sub>) to the product of the F(X<sub>i</sub>). The notes state this and cite Lurie's Higher Algebra. So a 3-functor formalism is one functor with one condition.

**How the definition helps.** For ordinary categories, a symmetric monoidal structure needs associativity and commutativity isomorphisms with axioms, and for ∞-categories such a list has no end. The fibration needs no list: the two ways to bracket three objects are two ways to factor {1, 2, 3} → ∗ through a set with two elements. A functor of such fibrations is lax symmetric monoidal if it preserves the universal (coCartesian) lifts of the maps I ⇢ {i}. It need not preserve the lift of I → ∗; what remains is the map F(X) ⊗ F(Y) → F(X ⊗ Y). The work is Lurie's straightening theorem, which turns such fibrations into functors.

**Paper or page:** [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf), [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf). It says: “A symmetric monoidal ∞-category is a coCartesian fibration C<sup>⊗</sup> → Fin<sup>part</sup> such that, denoting C = C<sup>⊗</sup><sub>∗</sub> the fibre over the one-element set ∗ ∈ Fin<sup>part</sup>, for all finite sets I the functor C<sup>⊗</sup><sub>I</sub> → ∏<sub>i∈I</sub> C, induced by the partially defined maps I ⇢ {i} sending i to i (and the rest nowhere), is an equivalence.”

**Sources:**

- [P. Scholze, Six-Functor Formalisms, lecture notes for a course in Winter 2022/23, updated October 2025](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf)

### Univalent object classifiers in an ∞-topos classify all small maps

**Remember:** A universal κ-compact map Û → U makes Map(X, U) equivalent to the ∞-groupoid of small families over X.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8424. MSC 18N60 ((∞,1)-categories (quasi-categories, Segal spaces, etc.); ∞-topoi, stable ∞-categories), 03B38. arXiv math.CT, math.LO. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** For a pullback-stable class S, an S-classifier is one map p: Û → U in S such that pulling back p turns maps X → U into S-maps over X. Precisely, for every X it identifies Map(X,U) with the maximal ∞-groupoid of S-maps over X.

**Problem.** For every sufficiently large regular cardinal κ, an ∞-topos has a classifier for the relatively κ-compact maps, whose fibers are κ-small in a suitable sense. Conversely, a presentable ∞-category with universal colimits and such classifiers is an ∞-topos.

**How the definition helps.** The mapping space records both families and their equivalences, so one object can classify all small maps up to homotopy (our own). The size bound makes the statement possible (our own). The characterization theorem of Rezk and Lurie supplies existence and the converse (our own).

**nLab:** [(sub)object classifier in an (infinity,1)-topos](https://ncatlab.org/nlab/show/%28sub%29object+classifier+in+an+%28infinity%2C1%29-topos). It says: “When one passes all the way to ∞-toposes, there should be objects that classify all morphisms, subject to some bound on size.”

**Sources:**

- [J. Lurie, Higher Topos Theory, Annals of Math. Studies 170 (2009), arXiv:math/0608040](https://arxiv.org/abs/math/0608040)

### Modeling k-tuply monoidal n-categories by little cubes proves stabilization

**Remember:** Using little k-cubes actions for k-tuply monoidal n-categories makes Baez–Dolan stabilization for k ≥ n + 2 a theorem.

*Makes the theorem clean to state or prove.* Rank \#9168. MSC 18N65 ((∞, n)-categories and (∞,∞)-categories), 18N70. arXiv math.CT, math.AT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A k-tuply monoidal n-category is an n-category with an action of the little k-cubes operad. Each way to place r disjoint, axis-aligned little cubes in the unit k-cube gives an r-fold product, and nesting configurations composes these products.

**Problem.** Let C be an n-category whose j-morphisms are invertible for j &gt; 1. For k ≥ n+2, a k-tuply monoidal structure on C is the same as a symmetric monoidal structure, as the Baez–Dolan stabilization hypothesis predicts.

**How the definition helps.** The cube definition makes the claim precise, since a symmetric monoidal structure is an action of little cubes of unbounded dimension (our own explanation). The claim is that restricting such an action to little k-cubes is an equivalence for k ≥ n+2. The proof uses that the space of r little k-cubes has no homotopy below degree k−1, which C cannot detect when k ≥ n+2 (our own explanation).

**nLab:** [stabilization hypothesis](https://ncatlab.org/nlab/show/stabilization+hypothesis), [k-tuply monoidal n-category](https://ncatlab.org/nlab/show/k-tuply+monoidal+n-category). It says: “makes good sense, as discussed further below. With this definition the stabilization hypothesis is a theorem at least for (n,1)-categories”

**Sources:**

- [Jacob Lurie, Derived Algebraic Geometry VI: E<sub>k</sub> Algebras, arXiv:0911.0018](https://arxiv.org/abs/0911.0018)
- [David Gepner, Rune Haugseng, Enriched ∞-categories via non-symmetric ∞-operads, Adv. Math. (2015), arXiv:1312.3178](https://arxiv.org/abs/1312.3178)
- [John C. Baez, James Dolan, Higher-dimensional algebra and topological quantum field theory, J. Math. Phys. 36 (1995) 6073–6105, arXiv:q-alg/9503002](https://arxiv.org/abs/q-alg/9503002)

### The Gray tensor product makes pseudonatural maps the internal hom of 2-categories

**Remember:** Filling squares in A ⊗ B with invertible 2-cells turns pseudonatural transformations Ps(B, C) into the exact internal hom.

*True by definition. Confidence: medium.* Rank \#12387. MSC 18N10 (2-categories, bicategories, double categories), 18D15, 18N20. arXiv math.CT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A strict 2-category has objects, arrows, and 2-cells between parallel arrows. A pseudonatural transformation between 2-functors F, G: B → C gives an arrow F(b) → G(b) for each object b and an invertible 2-cell in the naturality square of each arrow of B, with coherence conditions. Ps(B, C) is the 2-category of 2-functors, pseudonatural transformations and the maps between these. The Gray tensor product A ⊗ B has arrows (f, b) and (a, g) for arrows f: a → a′ of A and g: b → b′ of B, and an invertible 2-cell between (f, b′)∘(a, g) and (a′, g)∘(f, b) for each such pair.

**Problem.** The Gray tensor product makes the category of strict 2-categories and 2-functors symmetric monoidal closed, with internal hom Ps(B, C) (Gray; Gordon, Power and Street). For the category 𝟚 with one arrow 0 → 1, 𝟚 × 𝟚 is a commuting square and 𝟚 ⊗ 𝟚 is a square filled by an invertible 2-cell.

**How the definition helps.** The relations of A ⊗ B are chosen so that a 2-functor A ⊗ B → C is the same as a 2-functor A → Ps(B, C). So the internal hom is Ps(B, C) by construction. For the cartesian product the internal hom has only strict natural transformations, whose squares commute exactly. Check: a 2-functor 𝟚 → Ps(𝟚, C) is a pseudonatural transformation between two arrows of C, that is a square with an invertible 2-cell (our own check). The work is the proof that ⊗ is associative and symmetric.

**Wikipedia:** [3-category](https://en.wikipedia.org/wiki/3-category). It says: “The Gray tensor product f ⊗ g weakens this so that we merely have a 2-morphism from u to v. Some authors require this 2-morphism to be an isomorphism, amounting to replacing lax with pseudo in the theory.”

**Paper or page:** [The Gray tensor product via factorisation](https://arxiv.org/abs/1508.07789). It says: “We show that this factorisation can be obtained without using a concrete presentation of the Gray tensor product, but merely its defining universal property, and use it to give another proof that the Gray tensor product forms part of a symmetric monoidal structure.”

**Sources:**

- [J. W. Gray, Formal Category Theory: Adjointness for 2-Categories, Lecture Notes in Mathematics 391, Springer, 1974](https://doi.org/10.1007/BFb0061280)
- [R. Gordon, A. J. Power and R. Street, Coherence for tricategories, Memoirs of the American Mathematical Society 117 no. 558 (1995)](https://doi.org/10.1090/memo/0558)

### Completeness makes complete Segal spaces model (∞,1)-categories faithfully

**Remember:** Matching the object space to homotopy equivalences equates complete Segal spaces with quasi-categories.

*Rules out counterexamples.* Rank \#10154. MSC 18N60 ((∞,1)-categories (quasi-categories, Segal spaces, etc.); ∞-topoi, stable ∞-categories), 18N50. arXiv math.CT, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A Segal space is a Reedy-fibrant simplicial space X whose Segal maps identify each Xₙ, up to weak equivalence, with strings of n composable arrows. It is complete if the degeneracy from the space of objects X₀ to the space of equivalences in X₁ is a weak equivalence.

**Problem.** A functor of ordinary categories is an equivalence exactly when the induced map of Rezk's classifying diagrams, which are complete Segal spaces, is a levelwise weak equivalence. For plain nerves, which are complete only when every isomorphism is an identity, such a map detects only isomorphism of categories.

**How the definition helps.** Completeness puts equivalent objects in one path component of X₀, so a levelwise weak equivalence of complete Segal spaces sees exactly an equivalence of categories. Rezk’s diagram in degree n is the nerve of the groupoid of n-arrow strings and their isomorphisms, and degrees 0 and 1 detect essential surjectivity and full faithfulness (our own). The walking isomorphism is equivalent to the terminal category, but their discrete nerves differ already in degree 0 (our own).

**nLab:** [complete Segal space](https://ncatlab.org/nlab/show/complete+Segal+space), [Segal space](https://ncatlab.org/nlab/show/Segal+space). It says: “this says that if a morphism is an equivalence under the explicit composition operation then it is already a morphism in X₀”

**Sources:**

- [Charles Rezk, A model for the homotopy theory of homotopy theory, Trans. Amer. Math. Soc. 353 (2001) 973–1007, arXiv:math/9811037](https://arxiv.org/abs/math/9811037)

### Cartesian fibrations encode ∞-functors into Cat<sub>∞</sub> without coherence bookkeeping

**Remember:** Straightening equates Cartesian fibrations over S with contravariant ∞-functors S<sup>op</sup> → Cat<sub>∞</sub> automatically.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9999. MSC 18N60 ((∞,1)-categories (quasi-categories, Segal spaces, etc.); ∞-topoi, stable ∞-categories), 18D30. arXiv math.CT, math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A Cartesian lift of a base arrow f : d₁ → d₂ at an object x over d₂ is a universal arrow over f ending at x. Universal means that maps into its source are, up to equivalence, maps into its target whose image factors through f. A Cartesian fibration of ∞-categories is an inner fibration in which every base arrow has a Cartesian lift at each object over its target.

**Problem.** In a Cartesian fibration over D, each morphism f : d₁ → d₂ gives a functor from the fiber over d₂ to the fiber over d₁, unique up to contractible choice. By the straightening theorem, Cartesian fibrations over D are equivalent to functors Dᵒᵖ → (∞,1)Cat.

**How the definition helps.** Choosing a Cartesian lift at each object over d₂ defines pullback along f, a functor from the fibre over d₂ to the fibre over d₁, and universality makes the choice contractible. A bare inner fibration gives only correspondences between fibres. The straightening theorem is hard; the definition makes it statable.

**nLab:** [Cartesian fibration](https://ncatlab.org/nlab/show/Cartesian+fibration). It says: “Then the condition of p being a cartesian fibration ensures that the family is actually functorial.”

**Sources:**

- [Jacob Lurie, Higher Topos Theory, 2009, arXiv:math/0608040](https://arxiv.org/abs/math/0608040)

### Stable derivators give triangulated categories with universal homotopy cones

**Remember:** Tracking coherent diagram categories where pullbacks match pushouts equips Ho(C) with universal functorial cones.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10014. MSC 18N40 (Homotopical algebra, Quillen model categories, derivators), 18G80, 55U35. arXiv math.CT, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A derivator is a system of homotopy categories D(X) of diagrams of every shape X, with homotopy Kan extensions between them (our own). It is stable if it has a zero object and a coherent square is a homotopy pullback exactly when it is a homotopy pushout.

**Problem.** For a strong stable derivator D, each diagram category D(X) is canonically triangulated. Suspension is an equivalence, and coherent arrows have cones given by homotopy pushouts.

**How the definition helps.** Stability identifies suspension and loops as inverse equivalences through their defining squares (our own). Taking the homotopy pushout of Y ← X → 0 gives the cone of a coherent arrow X → Y (our own). Strongness supplies coherent representatives for arrows, and the triangulation theorem verifies the triangle axioms (our own).

**nLab:** [stable derivator](https://ncatlab.org/nlab/show/stable+derivator), [pointed derivator](https://ncatlab.org/nlab/show/pointed+derivator). It says: “This resolves many common issues with triangulated categories stemming from the fact that at the level of a homotopy category, certain desirable maps can only be stipulated to exist with some weak properties”

**Sources:**

- [Moritz Groth, Derivators, pointed derivators, and stable derivators, Algebraic &amp; Geometric Topology 13 (2013) 313–374, arXiv:1112.3840](https://arxiv.org/abs/1112.3840)

### Computads (polygraphs) provide the universal generators for free strict n-categories

**Remember:** Letting k-cell boundaries be composite (k−1)-cells makes computads the universal generators for free strict n-categories.

*Makes the theorem clean to state or prove.* Rank \#13277. MSC 18N30 (Strict omega-categories, computads, polygraphs), 18N10. arXiv math.CT, cs.LO. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** An n-computad (Street) or n-polygraph (Burroni) is defined inductively by adjoining generating k-cells whose sources and targets are arbitrary parallel composites in the free (k−1)-category generated by lower-dimensional cells.

**Problem.** Computads are the exact algebraic signatures that freely generate strict n-categories (and ω-categories), unifying higher-dimensional rewriting systems with categorical presentations and providing cofibrant replacements.

**How the definition helps.** Unlike globular sets, whose boundaries must be single cells, polygraphs allow k-cells to connect pasted strings of (k−1)-cells, matching rewriting rules between terms (our own). Studying confluence, termination, and the homotopy theory of polygraphs (Lafont, Métayer) supplies the deep theorems (our own).

**Wikipedia:** [Polygraph (mathematics)](https://en.wikipedia.org/wiki/Polygraph_%28mathematics%29). It says: “In mathematics, and particularly in category theory, a polygraph is a generalisation of a directed graph. It is also known as a computad. ... In the same way that a directed multigraph can freely generate a category, an n-computad is the "most general" structure which can generate a free n-category.”

**Sources:**

- Street, Limits Indexed by Category-Valued 2-Functors (1976)
- Burroni, Higher-Dimensional Word Problems with Applications to Equational Logic (1993)

### Thin simplices in complicial sets characterize nerves of strict ω-categories

**Remember:** Marking composite simplices as thin with unique horn fillers picks out exactly the Street nerves of strict ω-categories.

*Makes the theorem clean to state or prove.* Rank \#11428. MSC 18N30 (Strict omega-categories, computads, polygraphs), 18N50. arXiv math.CT, math.AT. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** A stratified simplicial set marks some positive-dimensional simplices as thin, including every degenerate one, so that thin simplices stand for composites and identities. A strict complicial set is a stratified simplicial set in which every horn of a certain admissible kind has exactly one thin filler. It also satisfies thinness extension conditions that we omit.

**Problem.** The nerves of strict ω-categories are exactly the strict complicial sets. This is the Street–Roberts conjecture, proved by Verity.

**How the definition helps.** Thin simplices record which simplices are composites, and unique fillers make composition single-valued, as in a strict ω-category (our own). A plain simplicial set cannot tell composites from other simplices. The real work is in Verity's long proof.

**nLab:** [thin element](https://ncatlab.org/nlab/show/thin+element). It says: “Street and Roberts conjectured that the nerves of strict ω-categories could be characterized as stratified simplicial sets such that”

**Sources:**

- [D. Verity, Complicial Sets, arXiv:math/0410412 (2004)](https://arxiv.org/abs/math/0410412)

### Inert-active factorization on Fin\_\* lets Segal conditions use inert maps alone

**Remember:** Factoring every map of finite pointed sets uniquely as inert then active isolates the Segal product axioms cleanly.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11664. MSC 18N70 (∞-operads and higher algebra), 18A32, 55P48. arXiv math.CT, math.AT. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** Let ⟨n⟩ be the set {∗, 1, …, n}, and take maps f: ⟨m⟩ → ⟨n⟩ with f(∗) = ∗. Say f throws i away if f(i) = ∗. The map f is inert if each of 1, …, n has exactly one preimage: f throws some elements away and renames the others. It is active if only ∗ goes to ∗: f throws nothing away, but can merge elements and miss elements. In the simplex category Δ, a map \[m\] → \[n\] is inert if it is an interval inclusion i ↦ i + a, and active if it sends 0 to 0 and m to n.

**Problem.** Every map of finite pointed sets is an inert map followed by an active map, and two such factorizations differ by exactly one bijection of the middle set. Every map of Δ is an active map followed by an inert map, in exactly one way. So the Segal condition, that X(⟨n⟩) is the product of n copies of X(⟨1⟩), can be stated with inert maps alone.

**How the definition helps.** The middle set must be the set of elements that f does not throw away (our own proof). In Δ the middle object is the interval from f(0) to f(m). Example: let f: ⟨3⟩ → ⟨2⟩ send 1 and 2 to 1 and 3 to ∗. For a commutative monoid M, f gives (x, y, z) ↦ (xy, e): the inert part forgets z, and the active part multiplies (our own example). So inert maps state the Segal condition and active maps carry the operations; Lurie's ∞-operads build on this.

**Paper or page:** [The decomposition space perspective](https://arxiv.org/abs/2409.19061). It says: “We begin by defining decomposition spaces using the active-inert factorization system on the simplicial category, and show their equivalence to 2-Segal spaces.”

**Sources:**

- [H. Chu and R. Haugseng, Homotopy-coherent algebra via Segal conditions, arXiv:1907.03977 (2019)](https://arxiv.org/abs/1907.03977)
- [I. Gálvez-Carrillo, J. Kock and A. Tonks, Decomposition spaces, incidence algebras and Möbius inversion I: basic theory, Advances in Mathematics 331 (2018) 952–1015, arXiv:1512.07573](https://arxiv.org/abs/1512.07573)

### Doctrinal adjunction for 2-monads becomes conjunction creation in a double category

**Remember:** Putting lax maps horizontally and colax maps vertically turns Kelly's doctrinal adjunction into conjunction creation.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12240. MSC 18N15 (2-dimensional monad theory), 18N10, 18A40. arXiv math.CT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let T be a 2-monad, with strict algebras a: TA → A and b: TB → B. A lax morphism is a map f: A → B with a coherent 2-cell b·Tf ⇒ f·a, and a colax morphism has the 2-cell reversed. The double category T-Alg has lax morphisms as horizontal arrows, colax morphisms as vertical arrows, and squares compatible with both 2-cells.

**Problem.** (Kelly) For an adjunction f ⊣ u between the underlying objects of T-algebras, lax structures on u correspond by mates to colax structures on f. In T-Alg, this says that the forgetful double functor creates conjunctions, which are the adjunctions between a horizontal and a vertical arrow.

**How the definition helps.** A conjunction pairs a horizontal arrow with a vertical one, so it can hold a lax u and a colax f at once. In 2-category terms, the statement mixes morphisms from two different 2-categories. The mate calculus still does the work, and the double category gives it a clean statement.

**nLab:** [doctrinal adjunction](https://ncatlab.org/nlab/show/doctrinal+adjunction), [monoidal adjunction](https://ncatlab.org/nlab/show/monoidal+adjunction). It says: “Doctrinal adjunction can be stated cleanly in terms of double categories.”

**Sources:**

- [G. M. Kelly, Doctrinal adjunction, in: Category Seminar, Lecture Notes in Math. 420 (1974)](https://doi.org/10.1007/BFb0063105)
- [M. Shulman, Comparing composites of left and right derived functors, New York J. Math. 17 (2011) 75–125, arXiv:0706.2868](https://arxiv.org/abs/0706.2868)
