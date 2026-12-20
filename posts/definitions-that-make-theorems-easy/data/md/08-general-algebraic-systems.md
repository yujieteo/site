### Congruences make quotient operations well defined

**Remember:** A congruence is an operation-compatible equivalence relation, so operations on classes ignore representatives.

*Rules out counterexamples.* Rank \#1167. MSC 08A30 (Subalgebras, congruence relations). arXiv math.LO. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A congruence on an algebra is an equivalence relation such that every operation sends equivalent inputs to equivalent outputs.

**Problem.** Every congruence defines a quotient algebra, and the map sending an element to its class preserves all operations.

**How the definition helps.** Compatibility says exactly that the result's class does not depend on representatives, so the quotient operations are well defined and the class map preserves them. Our own counterexample is the relation "equal absolute values" on the integers. It relates 1 and −1, but adding 1 gives 2 and 0, which it does not relate.

**Wikipedia:** [Congruence relation](https://en.wikipedia.org/wiki/Congruence_relation). It says: “A congruence relation on the structure is then defined as an equivalence relation that is also compatible.”

**Paper or page:** [Absolute Value induces Equivalence not Compatible with Integer Addition](https://proofwiki.org/wiki/Absolute_Value_induces_Equivalence_not_Compatible_with_Integer_Addition). It says: “Then R is not a congruence relation for integer addition.”

**Sources:** none listed.

### Homomorphism kernels give the First Isomorphism Theorem

**Remember:** Defining ker(f) = {(a,b) : f(a) = f(b)} makes it a congruence, turning A/ker(f) ≅ im(f) into a one-line check.

*True by definition.* Rank \#1561. MSC 08A30 (Subalgebras, congruence relations). arXiv math.RA. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The kernel of an algebra homomorphism f: A → B is the equivalence relation ker(f) = {(a, b) ∈ A × A : f(a) = f(b)}.

**Problem.** For any algebra homomorphism f: A → B, ker(f) is a congruence on A, im(f) is a subalgebra of B, and A/ker(f) is isomorphic to im(f).

**How the definition helps.** Because f preserves operations, f(a<sub>i</sub>) = f(b<sub>i</sub>) implies f(op(a)) = op(f(a)) = op(f(b)) = f(op(b)), so ker(f) is a congruence (our own proof). Sending the class \[a\] to f(a) is then well defined, injective by the definition of ker(f), surjective onto im(f), and operation-preserving.

**Wikipedia:** [Kernel (algebra)](https://en.wikipedia.org/wiki/Kernel_%28algebra%29). It says: “The first isomorphism theorem in universal algebra states that this quotient algebra is naturally isomorphic to the image of f (which is a subalgebra of B).”

**Sources:**

- Stanley Burris and H. P. Sankappanavar, A Course in Universal Algebra, Chapter II, Theorem 6.12 (1981)
- Paul M. Cohn, Universal Algebra (1965)

### Signatures unify homomorphisms across all algebras

**Remember:** Fixing an arity signature defines algebras and homomorphisms uniformly, proving isomorphism theorems once for all.

*True by definition.* Rank \#3998. MSC 08A05 (Structure theory of algebraic structures). arXiv math.RA. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A signature (or type) lists operation symbols with their arities. An algebra of that type is a set equipped with an n-ary operation for each n-ary symbol, and a homomorphism is a map commuting with every basic operation.

**Problem.** Basic structural facts—such as composition of homomorphisms, preservation of derived terms, and the isomorphism theorems—hold simultaneously for groups, rings, lattices, and monoids.

**How the definition helps.** Abstracting operations to an indexed family of arities removes structure-specific axioms from basic map arguments, so induction on term depth proves preservation of every composite expression once and for all (our own summary). Each signature's algebras and homomorphisms automatically form a category.

**Wikipedia:** [Universal algebra](https://en.wikipedia.org/wiki/Universal_algebra). It says: “Before universal algebra came along, many theorems (most notably the isomorphism theorems) were proved separately in all of these classes, but with universal algebra, they can be proven once and for all for every kind of algebraic system.”

**Sources:**

- Stanley Burris and H. P. Sankappanavar, A Course in Universal Algebra (1981)
- Garrett Birkhoff, On the structure of abstract algebras, Proc. Cambridge Philos. Soc. 31 (1935)

### Operation closure turns intersections into generated subalgebras

**Remember:** Subalgebras are closed under operations, so intersections stay closed and define the generated subalgebra.

*True by definition.* Rank \#5369. MSC 08A30 (Subalgebras, congruence relations). arXiv math.RA. Level 1: early undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A subalgebra of an algebra A is a subset of A closed under every basic operation (including nullary constants), carrying the restricted operations.

**Problem.** Every family of subalgebras has a subalgebra intersection, so every subset X ⊆ A generates a unique smallest subalgebra ⟨X⟩, consisting of all term values on X.

**How the definition helps.** If every set in a family is closed under each operation, inputs from the intersection lie in every member, so their output stays in every member and hence in the intersection (our own proof). Intersecting all subalgebras containing X gives ⟨X⟩ top-down, while term values on X form a closed subset containing X and lying inside every such subalgebra (our own).

**Wikipedia:** [Subalgebra](https://en.wikipedia.org/wiki/Subalgebra). It says: “In mathematics, a subalgebra is a subset of an algebra, closed under all its operations, and carrying the induced operations.”

**Sources:**

- Stanley Burris and H. P. Sankappanavar, A Course in Universal Algebra, Chapter II, §3 (1981)

### Coordinatewise operations give universal direct products

**Remember:** Equipping ∏ A<sub>i</sub> with coordinatewise operations makes projections homomorphisms and yields the categorical product.

*True by definition.* Rank \#6074. MSC 08A05 (Structure theory of algebraic structures), 08B25. arXiv math.RA. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** For a family of algebras (A<sub>i</sub>) of the same signature, the direct product ∏ A<sub>i</sub> is the Cartesian product equipped with operations evaluated coordinate by coordinate, together with coordinate projections π<sub>i</sub>: ∏ A<sub>i</sub> → A<sub>i</sub>.

**Problem.** Each projection π<sub>i</sub> is a surjective homomorphism (when factors are nonempty), and a map into ∏ A<sub>i</sub> is a homomorphism iff every coordinate composite π<sub>i</sub> ∘ f is a homomorphism.

**How the definition helps.** Because every operation on ∏ A<sub>i</sub> is defined coordinatewise, checking f(op(x)) = op(f(x)) is equivalent to checking π<sub>i</sub>(f(op(x))) = op(π<sub>i</sub>(f(x))) in every coordinate i simultaneously (our own proof). Thus a tuple of homomorphisms B → A<sub>i</sub> induces a unique homomorphism B → ∏ A<sub>i</sub>.

**Wikipedia:** [Direct product](https://en.wikipedia.org/wiki/Direct_product). It says: “For each i∈I, the ith projection πi:A→Ai is defined by πi(a)=a(i). It is a surjective homomorphism between the Σ algebras A and Ai.”

**Sources:**

- Stanley Burris and H. P. Sankappanavar, A Course in Universal Algebra, Chapter II, §7 (1981)

### Simple algebras admit only injective or constant maps

**Remember:** A simple algebra has only two congruences (0 and 1), so every homomorphism out is injective or constant.

*True by definition.* Rank \#7480. MSC 08A05 (Structure theory of algebraic structures), 08A30. arXiv math.RA. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An algebra A is simple if it has no nontrivial congruences—its only congruence relations are the diagonal equality relation and the universal relation A × A.

**Problem.** An algebra is simple if and only if every homomorphism out of it is either injective or constant. Moreover, by Magari's theorem, every nontrivial variety contains a simple algebra.

**How the definition helps.** The kernel of any homomorphism f: A → B is a congruence on A: equality means f is injective, and A × A means f is constant (our own proof). Conversely, any proper nontrivial congruence gives a canonical quotient map that is neither injective nor constant. Magari's theorem finds a maximal proper congruence on a finitely generated free algebra via Zorn's lemma (our own).

**Wikipedia:** [Simple algebra (universal algebra)](https://en.wikipedia.org/wiki/Simple_algebra_%28universal_algebra%29). It says: “In universal algebra, an abstract algebra A is called simple if and only if it has no nontrivial congruence relations, or equivalently, if every homomorphism with domain A is either injective or constant.”

**Sources:**

- Roberto Magari, Una dimostrazione del fatto che ogni varietà ammette algebre semplici, Ann. Univ. Ferrara 14 (1969)
- Stanley Burris and H. P. Sankappanavar, A Course in Universal Algebra, Chapter II, §8 (1981)

### Congruence intervals match quotients of quotients

**Remember:** Congruences on A/Ψ correspond bijectively to the interval \[Ψ, A×A\] in Con(A), giving (A/Ψ)/(Φ/Ψ) ≅ A/Φ.

*True by definition.* Rank \#8079. MSC 08A30 (Subalgebras, congruence relations). arXiv math.RA. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For congruences Ψ ⊆ Φ on an algebra A, the quotient congruence Φ/Ψ on A/Ψ relates \[a\]\_Ψ to \[b\]\_Ψ whenever (a, b) ∈ Φ. The interval \[Ψ, A × A\] is the set of all congruences on A containing Ψ.

**Problem.** Correspondence and Third Isomorphism Theorems: Φ ↦ Φ/Ψ is a lattice isomorphism from \[Ψ, A × A\] onto Con(A/Ψ), and (A/Ψ)/(Φ/Ψ) is isomorphic to A/Φ.

**How the definition helps.** Pulling back a congruence on A/Ψ along the canonical surjection A → A/Ψ produces a congruence containing Ψ, inverse to Φ ↦ Φ/Ψ, and both maps preserve inclusion (our own proof). The canonical map A/Ψ → A/Φ has kernel Φ/Ψ, so the First Isomorphism Theorem yields (A/Ψ)/(Φ/Ψ) ≅ A/Φ immediately (our own).

**Wikipedia:** [Isomorphism theorems](https://en.wikipedia.org/wiki/Isomorphism_theorems). It says: “Let A be an algebra and Φ,Ψ two congruence relations on A such that Ψ⊆Φ. Then Φ/Ψ={(\[a′\]Ψ,\[a″\]Ψ):(a′,a″)∈Φ}=\[ \]Ψ∘Φ∘\[ \]Ψ−1 is a congruence on A/Ψ, and A/Φ is isomorphic to (A/Ψ)/(Φ/Ψ).”

**Sources:**

- Stanley Burris and H. P. Sankappanavar, A Course in Universal Algebra, Chapter II, Theorems 6.18–6.20 (1981)

### The Sheffer stroke generates the entire Boolean clone from one binary operation

**Remember:** Defining x \| y = ¬(x ∧ y) breaks all five Post symmetries at once, generating every Boolean operation alone.

*True by definition.* Rank \#8517. MSC 08A40 (Operations and polynomials in algebraic structures, primal algebras), 03B05, 06E30. arXiv math.LO, math.RA. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Sheffer stroke (NAND) is the binary Boolean operation x \| y = ¬(x ∧ y) returning false only when both inputs are true. A single finitary operation on a finite set is a Sheffer function if its compositions generate the clone of all operations on that set.

**Problem.** Every finitary Boolean function can be expressed as a term built solely from the single binary operation NAND (and dually from NOR).

**How the definition helps.** Because x \| x = ¬x and (x \| y) \| (x \| y) = x ∧ y, the single operation immediately constructs the standard functionally complete basis {¬, ∧} (our own derivation) while escaping all five maximal clones of Post's lattice. Characterizing Sheffer operations on larger finite sets shifts the work to Rosenberg's primal-clone theorem.

**Wikipedia:** [Sheffer stroke](https://en.wikipedia.org/wiki/Sheffer_stroke). It says: “Like its dual, NAND can be used by itself, without any other logical operator, to constitute a logical formal system (making NAND functionally complete).”

**Sources:**

- Henry Maurice Sheffer, A set of five independent postulates for Boolean algebras, Trans. Amer. Math. Soc. 14 (1913), 481–488

### Nullary constants force homomorphisms to preserve units

**Remember:** A constant is a 0-ary operation, so operation-preserving homomorphisms automatically preserve identity elements.

*Rules out counterexamples.* Rank \#12444. MSC 08A05 (Structure theory of algebraic structures). arXiv math.RA. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A nullary operation is an operation with no inputs, so it names one constant element. A homomorphism is a map that preserves each operation, including the nullary ones.

**Problem.** Every homomorphism between monoids preserves the unit as well as multiplication.

**How the definition helps.** The unit of a monoid is a nullary operation, so unit preservation is one case of operation preservation. Without it, a map can preserve multiplication but not the unit (our own example). Send the sole element of the trivial monoid to 0 in the multiplicative monoid {0, 1}.

**Wikipedia:** [Universal algebra](https://en.wikipedia.org/wiki/Universal_algebra). It says: “if e is a constant (nullary operation)”

**Sources:**

- [Stanley Burris and H. P. Sankappanavar, A Course in Universal Algebra, Chapter II, §§1 and 6](https://www.math.uwaterloo.ca/~snburris/htdocs/UALG/univ-algebra2012.pdf)

### Self-homomorphisms form endomorphism monoids and symmetry groups

**Remember:** Self-homomorphisms close under composition, making End(A) a monoid and Aut(A) its symmetry group of units.

*True by definition.* Rank \#12761. MSC 08A35 (Automorphisms and endomorphisms of algebraic structures). arXiv math.RA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An endomorphism of an algebra A is a homomorphism A → A, and an automorphism is a bijective endomorphism.

**Problem.** For any algebra A, End(A) is a monoid under composition, and Aut(A) is its group of invertible elements.

**How the definition helps.** Composing two maps that commute with every operation yields a map commuting with every operation, and the identity map preserves all operations trivially (our own proof). For a bijection f preserving each operation, applying f⁻¹ to f(op(a)) = op(f(a)) shows f⁻¹ is also a homomorphism, so Aut(A) is closed under inverses (our own).

**Wikipedia:** [Endomorphism](https://en.wikipedia.org/wiki/Endomorphism), [Automorphism](https://en.wikipedia.org/wiki/Automorphism). It says: “In any category, the composition of any two endomorphisms of X is again an endomorphism of X. It follows that the set of all endomorphisms of X forms a monoid”

**Sources:**

- George Grätzer, Universal Algebra, 2nd ed. (1979)

### Term algebras are absolutely free on their variables

**Remember:** Formal expressions built from variables X and operations form T(X), extending every assignment X → A uniquely.

*True by definition.* Rank \#2261. MSC 08B20 (Free algebras), 08A05. arXiv math.RA, math.LO. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** For a signature and a variable set X, the term algebra T(X) has all well-formed formal terms over X as elements, with each operation symbol acting by formal term construction.

**Problem.** Every map X → A into any algebra A of the same signature extends uniquely to a homomorphism T(X) → A, so every algebra is a homomorphic image of a term algebra.

**How the definition helps.** Because terms are built inductively and uniquely from variables and operation symbols, defining h(op(t<sub>1</sub>,…,t<sub>n</sub>)) = op<sub>A</sub>(h(t<sub>1</sub>),…,h(t<sub>n</sub>)) gives a well-defined homomorphism by structural recursion, and uniqueness follows by induction on term depth (our own proof). Choosing X = A and extending the identity map maps T(A) surjectively onto A (our own).

**Wikipedia:** [Term algebra](https://en.wikipedia.org/wiki/Term_algebra). It says: “From a category theory perspective, a term algebra is the initial object for the category of all X-generated algebras of the same signature, and this object, unique up to isomorphism, is called an initial algebra; it generates by homomorphic projection all algebras in the category.”

**Sources:**

- Stanley Burris and H. P. Sankappanavar, A Course in Universal Algebra, Chapter II, §10 (1981)

### Finitary closure makes subalgebra lattices algebraic

**Remember:** Finitary operations make subalgebra closure finitary, so finitely generated subalgebras are the compact elements.

*True by definition.* Rank \#4718. MSC 08A30 (Subalgebras, congruence relations), 06B23, 08A62. arXiv math.RA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A closure operator c on subsets is finitary if c(A) is the union of c(F) over the finite subsets F of A. A lattice element is compact if, whenever it lies below a join, it lies below the join of finitely many of the joined elements. A complete lattice is algebraic if every element is a join of compact elements.

**Problem.** Let each operation of an algebra take finitely many inputs, and count all subsets closed under the operations as subalgebras. Then the subalgebras form an algebraic lattice, whose compact elements are exactly the finitely generated subalgebras.

**How the definition helps.** Subalgebra generation is a finitary closure operator, because each generated element uses finitely many inputs. So if a join contains finitely many generators, finitely many joined subalgebras already supply them, and finitely generated subalgebras are compact (our own argument). Each subalgebra is the join of its finitely generated parts, so the lattice is algebraic. A compact subalgebra lies below finitely many of these parts, so it is finitely generated.

**Wikipedia:** [Closure operator](https://en.wikipedia.org/wiki/Closure_operator). It says: “Given a finitary closure operator on a set, the closures of finite sets are exactly the compact elements of the set C of closed sets. It follows that C is an algebraic poset.”

**Paper or page:** [Image of Directed Suprema Preserving Closure Operator is Algebraic Lattice](https://proofwiki.org/wiki/Image_of_Directed_Suprema_Preserving_Closure_Operator_is_Algebraic_Lattice). It says: “Let c: S → S be a closure operator that preserves directed suprema.”

**Sources:**

- [Garrett Birkhoff and Orrin Frink, Representations of lattices by sets, Transactions of the American Mathematical Society (1948)](https://doi.org/10.1090/S0002-9947-1948-0027263-2)

### Clones abstract algebras away from their chosen signature

**Remember:** Closing operations under projections and composition yields a clone, classifying algebras without a signature.

*Makes the theorem clean to state or prove.* Rank \#5666. MSC 08A40 (Operations and polynomials in algebraic structures, primal algebras). arXiv math.RA, math.LO. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A clone on a set A is a set of finitary operations on A containing all coordinate projections π<sub>k</sub><sup>n</sup> and closed under multiple composition f(g<sub>1</sub>,…,g<sub>m</sub>). An abstract clone axiomatizes projections and substitution without fixing A.

**Problem.** The term operations of any algebra form a clone, every clone arises from an algebra, and abstract clones correspond bijectively to algebraic theories up to categorical isomorphism.

**How the definition helps.** Projections supply variables and multiple composition builds every term, so replacing basic operations by their generated clone discards arbitrary choices of signature (our own explanation). Two algebras on A are term equivalent iff they generate the exact same clone, and two algebraic theories have isomorphic categories of algebras iff their abstract clones are isomorphic.

**Wikipedia:** [Clone (algebra)](https://en.wikipedia.org/wiki/Clone_%28algebra%29). It says: “Two theories determine isomorphic clones if and only if the corresponding categories of algebras are isomorphic. Conversely every abstract clone determines an algebraic theory with an n-ary operation for each element of Cn.”

**Sources:**

- Ágnes Szendrei, Clones in Universal Algebra (1986)
- Dietlinde Lau, Function Algebras on Finite Sets (2006)

### Reducts inherit congruence lattice laws from a simpler set of operations

**Remember:** Omitting operations to form a reduct embeds Con(A) as a complete sublattice, inheriting congruence laws free.

*True by definition. Confidence: medium.* Rank \#9488. MSC 08A62 (Finitary algebras), 08A30, 08A05. arXiv math.RA, math.LO. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A reduct of a finitary algebraic structure A = (X, (f<sub>i</sub>)<sub>i∈I</sub>) is the algebra (X, (f<sub>j</sub>)<sub>j∈J</sub>) on the same carrier X obtained by keeping only a subset J ⊆ I of its operations; conversely, A is an expansion of that reduct.

**Problem.** Every congruence and subalgebra of A remains one in any reduct A<sub>red</sub>, making Con(A) a complete sublattice of Con(A<sub>red</sub>); consequently congruence permutability, modularity, and distributivity pass automatically from any group, lattice, or Mal'cev reduct to A.

**How the definition helps.** Because compatibility with all operations in I implies compatibility with the subset J, the inclusion Con(A) ⊆ Con(A<sub>red</sub>) preserves arbitrary meets and finitary congruence joins automatically (our own proof). Thus rings and Lie algebras inherit congruence permutability from their additive group reduct, and Heyting or Boolean algebras inherit congruence distributivity from their lattice reduct, focusing the proof effort on the simpler reduct.

**Wikipedia:** [Reduct](https://en.wikipedia.org/wiki/Reduct). It says: “In universal algebra and in model theory, a reduct of an algebraic structure is obtained by omitting some of the operations and relations of that structure. The opposite of "reduct" is "expansion".”

**Sources:**

- Stanley Burris and H. P. Sankappanavar, A Course in Universal Algebra (1981)

### Mediality makes a binary operation its own homomorphism and linearizes quasigroups

**Remember:** The medial law (x·y)·(u·v) = (x·u)·(y·v) makes · a homomorphism M×M → M, turning medial quasigroups affine.

*Makes the theorem clean to state or prove.* Rank \#10251. MSC 08A05 (Structure theory of algebraic structures), 08A02, 20N05. arXiv math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A magma (M, ·) is medial (or entropic) if it satisfies (x · y) · (u · v) = (x · u) · (y · v) for all x, y, u, v ∈ M. Equivalently, the binary operation · : M × M → M is itself a magma homomorphism from M × M to M.

**Problem.** Bruck–Murdoch–Toyoda theorem: every medial quasigroup is isomorphic to an abelian group A equipped with x · y = φ(x) + ψ(y) + c for commuting automorphisms φ, ψ of A and a fixed constant c ∈ A.

**How the definition helps.** Because mediality says multiplication preserves multiplication, left and right translation bijections become commuting automorphisms of an induced loop operation, exposing the underlying abelian group structure (our own summary). The nontrivial work is proving that the principal isotope x + y = R<sub>e</sub>⁻¹(x) · L<sub>e</sub>⁻¹(y) is associative and commutative from mediality and cancellation.

**Wikipedia:** [Medial magma](https://en.wikipedia.org/wiki/Medial_magma). It says: “Hence, a magma M is medial if and only if its binary operation is a magma homomorphism from M × M to M.”

**Sources:**

- Richard H. Bruck, Some results in the theory of quasigroups, Trans. Amer. Math. Soc. 55 (1944), 19–52
- Kôshichi Toyoda, On axioms of linear functions, Proc. Imp. Acad. Tokyo 17 (1941), 221–227

### Faithful actions realize every semigroup as a transformation semigroup

**Remember:** Requiring distinct elements to act differently lets left translation on S¹ embed any semigroup in set maps.

*True by definition.* Rank \#10734. MSC 08A35 (Automorphisms and endomorphisms of algebraic structures), 08A60, 20M20. arXiv math.RA, math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A transformation semigroup on a set X is a collection of functions X → X closed under composition; an action of a semigroup S on X is faithful if distinct elements of S induce distinct transformations of X.

**Problem.** Cayley's representation theorem for semigroups: every abstract semigroup S is isomorphic to a transformation semigroup on some set, realizing S concretely as unary operations.

**How the definition helps.** Faithfulness is directly injectivity of the homomorphism S → X<sup>X</sup>, so any faithful action embeds S as a transformation semigroup. Because left translation on S alone can collapse distinct elements in a non-unital semigroup, adjoining a formal identity to form S¹ = S ∪ {1} makes s · 1 = s separate every element immediately (our own explanation).

**Wikipedia:** [Transformation semigroup](https://en.wikipedia.org/wiki/Transformation_semigroup). It says: “A transformation semigroup of a set has a tautological semigroup action on that set. Such actions are characterized by being faithful, i.e., if two elements of the semigroup have the same action, then they are equal. An analogue of Cayley's theorem shows that any semigroup can be realized as a transformation semigroup of some set.”

**Sources:**

- John M. Howie, Fundamentals of Semigroup Theory (1995)

### Critical pair convergence completes equational theories

**Remember:** Overlapping rewrite left-hand sides yield critical pairs; checking them alone decides local confluence.

*Makes the theorem clean to state or prove.* Rank \#10848. MSC 08A50 (Word problems (aspects of algebraic structures)), 68Q42. arXiv cs.LO, math.RA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A critical pair of a term rewriting system is the pair of terms obtained by applying two rewrite rules whose left-hand sides overlap nontrivially at a single unified term.

**Problem.** Critical Pair Lemma (Knuth–Bendix): a term rewriting system is locally confluent if and only if every critical pair converges, enabling Knuth–Bendix completion to solve equational word problems.

**How the definition helps.** Non-overlapping redexes in a term commute trivially in one step, and nested variable overlaps replay the inner reduction in each copy, so only genuine rule overlaps can break local confluence (our own explanation). For a finite terminating system, checking finitely many critical pairs therefore certifies global confluence via Newman's lemma.

**Wikipedia:** [Knuth–Bendix completion algorithm](https://en.wikipedia.org/wiki/Knuth%E2%80%93Bendix_completion_algorithm). It says: “The critical pair lemma states that a term rewriting system is locally confluent (or weakly confluent) if and only if all its critical pairs are convergent.”

**Sources:**

- Donald E. Knuth and Peter B. Bendix, Simple word problems in universal algebras, in Computational Problems in Abstract Algebra (1970)

### Finite chains compute joins of congruences

**Remember:** For finitary operations, finite chains of steps from given congruences already form their congruence join.

*True by definition.* Rank \#11899. MSC 08A30 (Subalgebras, congruence relations). arXiv math.RA. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** The join of a family of congruences is the least congruence containing them all. The path description relates two elements when a finite chain links them, each step related by one of the given congruences.

**Problem.** If each operation takes finitely many inputs, the path description gives the join of any family of congruences.

**How the definition helps.** Every congruence containing the family contains every finite chain, so it suffices that chains give a congruence. Empty chains, reversal and joining chains give an equivalence relation (our own proof). For compatibility, change one input at a time along its chain, which takes finitely many steps because each operation has finitely many inputs.

**Wikipedia:** [Congruence relation](https://en.wikipedia.org/wiki/Congruence_relation). It says: “A congruence relation on the structure is then defined as an equivalence relation that is also compatible.”

**Sources:** none listed.

### Term equivalence preserves subalgebras, congruences, and maps

**Remember:** Algebras with the same term operations share the exact same subalgebras, congruences, and endomorphisms.

*True by definition.* Rank \#11986. MSC 08A40 (Operations and polynomials in algebraic structures, primal algebras), 08A30. arXiv math.RA, math.LO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Two algebras on the same set are term equivalent if each basic operation of either is a term operation of the other. A term operation is a composite of basic operations and coordinate projections.

**Problem.** Term equivalent algebras have the same subalgebras, congruences and endomorphisms.

**How the definition helps.** Subsets, equivalence relations and self-maps that respect the basic operations respect every composite of them, so they respect every term operation. Both algebras have the same term operations, so the three collections agree (our own argument).

**Wikipedia:** [Clone (algebra)](https://en.wikipedia.org/wiki/Clone_%28algebra%29), [Functional completeness](https://en.wikipedia.org/wiki/Functional_completeness). It says: “If A and B are algebras with the same carrier such that every basic function of A is a term function in B and vice versa, then A and B have the same clone.”

**Sources:** none listed.

### Relational systems embed total and partial algebras alike

**Remember:** Encoding each n-ary total or partial operation as its (n+1)-ary graph embeds all algebras in relational systems.

*Makes the theorem clean to state or prove.* Rank \#13278. MSC 08A02 (Relational systems, laws of composition), 08A55. arXiv math.LO, math.RA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A partial algebra (A, P) has operations defined only on subsets of A<sup>n</sup>. A relational system (A, R) replaces operations by a family of finitary relations on A.

**Problem.** Every total or partial algebra embeds as a relational system by replacing each n-ary operation with its (n+1)-ary graph, unifying homomorphisms across algebras, partial algebras, and ordered structures.

**How the definition helps.** An n-ary partial function f: D ⊆ A<sup>n</sup> → A is completely specified by the (n+1)-ary relation {(a<sub>1</sub>,…,a<sub>n</sub>, f(a<sub>1</sub>,…,a<sub>n</sub>)) : (a<sub>1</sub>,…,a<sub>n</sub>) ∈ D}, dropping totality cleanly (our own explanation). Weak homomorphisms of partial algebras become exactly relation-preserving maps between their graph relational systems (our own).

**Wikipedia:** [Partial algebra](https://en.wikipedia.org/wiki/Partial_algebra). It says: “Since an n-ary operation is a special case of an (n+1)-ary relation, we see that algebras may be regarded as a special case of relational structures.”

**Sources:**

- George Grätzer, Universal Algebra, 2nd ed., Chapter 2 (1979)
- Peter Burmeister, A Model Theoretic Oriented Approach to Partial Algebras (1986)

### Many-sorted signatures type operations across disjoint carriers

**Remember:** Splitting the carrier into sorts S lets typed operations model modules and datatypes without ill-formed terms.

*Makes the theorem clean to state or prove.* Rank \#13343. MSC 08A68 (Heterogeneous algebras). arXiv math.LO, cs.LO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A many-sorted (heterogeneous) algebra assigns a carrier set A<sub>s</sub> to each sort s in a set S, and interprets each typed operation symbol f: s<sub>1</sub> × ⋯ × s<sub>n</sub> → s as a function A<sub>s<sub>1</sub></sub> × ⋯ × A<sub>s<sub>n</sub></sub> → A<sub>s</sub>.

**Problem.** Multi-carrier structures such as modules, vector spaces, graphs, and typed abstract data types obey universal-algebraic constructions (homomorphisms, subalgebras, congruences, and free algebras) without undefined mixed operations.

**How the definition helps.** Typing every operation's input and output sorts discards ill-formed terms syntactically instead of forcing partial operations on a single union carrier (our own explanation). Homomorphisms, subalgebras, and congruences become S-indexed families, so the isomorphism theorems and term-algebra recursion carry over sort-by-sort (our own).

**Wikipedia:** [Many-sorted logic](https://en.wikipedia.org/wiki/Many-sorted_logic). It says: “The domain of discourse of any structure of that signature is then fragmented into disjoint subsets, one for every sort.”

**Sources:**

- Garrett Birkhoff and John D. Lipson, Heterogeneous algebras, J. Combinatorial Theory 8 (1970)
- Philip J. Higgins, Algebras with a scheme of operators, Math. Nachr. 27 (1963)

### Unary algebras are exactly monoid actions on sets

**Remember:** Composing unary operations turns any unary algebra into a free-monoid act, uniting unary algebras and automata.

*Makes the theorem clean to state or prove.* Rank \#13401. MSC 08A60 (Unary algebras). arXiv math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A unary algebra is an algebra whose basic operations all have arity 1. A monoid action (act) of a monoid M on a set X is a map M × X → X with (st)·x = s·(t·x) and 1·x = x.

**Problem.** A unary algebra with operation symbols Σ is equivalent to an action of the free monoid Σ\* on its carrier set, and homomorphisms of unary algebras are exactly equivariant maps of acts.

**How the definition helps.** Currying an act M × X → X yields a monoid homomorphism M → End<sub>Set</sub>(X) into the full transformation monoid, which for M = Σ\* is uniquely determined by choosing one unary transformation per symbol in Σ (our own proof). Thus subalgebras become invariant subsets and automata become unary algebras.

**Wikipedia:** [Semigroup action](https://en.wikipedia.org/wiki/Semigroup_action). It says: “That is, T is a semigroup action of S on X if and only if curry(T) is a semigroup homomorphism from S to the full transformation monoid of X.”

**Sources:**

- Mati Kilp, Ulrich Knauer, and Alexander V. Mikhalev, Monoids, Acts and Categories (2000)

### Tolerances drop transitivity to match compatible covers

**Remember:** Dropping transitivity from congruences yields tolerances, which correspond bijectively to compatible block covers.

*Makes the theorem clean to state or prove.* Rank \#13455. MSC 08A30 (Subalgebras, congruence relations). arXiv math.RA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A tolerance relation on an algebra A is a reflexive, symmetric binary relation compatible with every basic operation—a congruence without requiring transitivity.

**Problem.** Tolerance relations on an algebra correspond bijectively to compatible covers by maximal cliques (blocks), and form an algebraic lattice Tol(A) containing Con(A).

**How the definition helps.** Dropping transitivity relaxes disjoint congruence classes into overlapping maximal cliques whose blocks still map into blocks under every operation, via Zorn's lemma (our own summary). Intersections of reflexive, symmetric subalgebras of A × A remain tolerances, making Tol(A) a finitary closure system and hence an algebraic lattice (our own).

**Wikipedia:** [Tolerance relation](https://en.wikipedia.org/wiki/Tolerance_relation). It says: “Thus a tolerance is like a congruence, except that the assumption of transitivity is dropped.”

**Sources:**

- Ivan Chajda, Algebraic Theory of Tolerance Relations (1991)

### HSP closure characterizes equational varieties completely

**Remember:** A class is defined by equations iff it is closed under quotients, subalgebras, and products (so fields fail).

*Makes the theorem clean to state or prove.* Rank \#777. MSC 08B05 (Equational logic, Mal'tsev conditions), 03C05, 18C05. arXiv math.RA, math.LO. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** An identity is an equation between terms holding for every variable assignment, and a variety is the class of all algebras of a fixed signature satisfying a set of identities. A class is HSP-closed if it is closed under homomorphic images (H), subalgebras (S), and arbitrary direct products (P).

**Problem.** Birkhoff's HSP theorem: a class of algebras of a fixed signature is a variety if and only if it is closed under H, S, and P. In particular, fields do not form a variety in the ring signature.

**How the definition helps.** Identities survive coordinatewise evaluation in products, restriction to subalgebras, and surjective homomorphic images, immediately ruling out fields since ℚ × ℚ has zero divisors (our own example). Conversely, an HSP-closed class contains free algebras inside products of generated quotients, and every algebra satisfying its identities is a quotient of such a free algebra (our own summary).

**Wikipedia:** [Variety (universal algebra)](https://en.wikipedia.org/wiki/Variety_%28universal_algebra%29). It says: “One direction of the equivalence mentioned above, namely that a class of algebras satisfying some set of identities must be closed under the HSP operations, follows immediately from the definitions.”

**Sources:**

- [G. Birkhoff, On the structure of abstract algebras, Mathematical Proceedings of the Cambridge Philosophical Society 31 (1935)](https://doi.org/10.1017/S0305004100013463)

### Subalgebra and product closure builds free algebras

**Remember:** Any nonempty class closed under subalgebras and products builds its free algebra inside a product of quotients.

*True by definition.* Rank \#2908. MSC 08B20 (Free algebras), 08C15. arXiv math.RA, math.LO. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A free algebra on S in a class K is a member F with a map i from S to F. For every A in K, each assignment from S to A extends uniquely along i to a homomorphism from F to A.

**Problem.** Consider a nonempty class of nonempty algebras with fixed operations of finite arity. If it is closed under subalgebras, products and isomorphic copies, it has a free algebra on every nonempty set.

**How the definition helps.** Closure under products and subalgebras lets one build the free algebra inside a product of all S-generated members. List one copy of each with its generating map; they form a set since every element is a term in the generators (our own construction). In the product, take the subalgebra generated by the tuples of generators, where each assignment extends by a projection, uniquely since generators fix it.

**Wikipedia:** [Variety (universal algebra)](https://en.wikipedia.org/wiki/Variety_%28universal_algebra%29). It says: “One can show that for every set S, the variety V contains a free algebra Fₛ on S.”

**Sources:**

- [G. Birkhoff, On the structure of abstract algebras, Mathematical Proceedings of the Cambridge Philosophical Society 31 (1935)](https://doi.org/10.1017/S0305004100013463)

### Finite algebras generate locally finite varieties

**Remember:** A finite algebra has only finitely many n-ary functions, forcing the n-generated free algebra in V(A) to be finite.

*True by definition.* Rank \#9596. MSC 08B20 (Free algebras). arXiv math.RA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The variety generated by an algebra A is the class of algebras satisfying every equation valid in A.

**Problem.** Every finitely generated member of the variety generated by a finite algebra is finite.

**How the definition helps.** Two terms in n variables are equal in the free algebra of the variety exactly when they define the same n-input function on A. A finite algebra has only finitely many n-input functions, so the free algebra on n generators is finite (our own proof). Every n-generated member is a quotient of this free algebra.

**Wikipedia:** [Locally finite variety](https://en.wikipedia.org/wiki/Locally_finite_variety). It says: “One calls a variety locally finite if every finitely generated algebra has finite cardinality”

**Sources:**

- [Stanley Burris and H. P. Sankappanavar, A Course in Universal Algebra, Chapter II, Theorems 10.15–10.16](https://www.math.uwaterloo.ca/~snburris/htdocs/UALG/univ-algebra2012.pdf)

### Direct limits build every algebra from finitely generated parts

**Remember:** Gluing elements that eventually agree builds a direct limit, expressing every finitary algebra from finite pieces.

*True by definition.* Rank \#10958. MSC 08B25 (Products, amalgamated products, and other kinds of limits and colimits), 08A05. arXiv math.RA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The direct limit of a directed system (A<sub>i</sub>, f<sub>ij</sub>) of algebras quotients the disjoint union of the A<sub>i</sub> by identifying elements that become equal at some later stage k ≥ i, j.

**Problem.** Every finitary algebra is isomorphic to the direct limit of its finitely generated subalgebras, and direct limits carry the universal property of filtered colimits.

**How the definition helps.** For any finitary operation, finitely many arguments live together inside one finitely generated subalgebra (the one generated by their union), so operations are well defined on eventual equivalence classes (our own proof). Universality holds because compatible homomorphisms from every A<sub>i</sub> agree on eventually equal elements and descend uniquely (our own).

**Wikipedia:** [Direct limit](https://en.wikipedia.org/wiki/Direct_limit). It says: “Similarly, the collection of finitely generated subgroups Hi of a given group G can be partially ordered by inclusion. ... With the inclusion morphisms fi,j:Hi→Hj, the direct limit is simply (isomorphic to) G.”

**Sources:**

- George Grätzer, Universal Algebra, 2nd ed., Chapter 3 (1979)

### Retracts of free algebras are exactly projectives

**Remember:** Free algebras lift maps through surjections by choosing preimages of generators, and retracts inherit every lift.

*True by definition.* Rank \#12059. MSC 08B30 (Injectives, projectives). arXiv math.LO. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** An algebra P is a retract of F if homomorphisms i from P to F and r from F to P satisfy ri = id<sub>P</sub>. P lifts maps through surjections if every homomorphism g from P to C factors as g = qh through every surjective homomorphism q from B onto C.

**Problem.** In a variety of algebras, every retract of a free algebra lifts maps through surjective homomorphisms.

**How the definition helps.** A free algebra lifts maps through surjections: send each generator to a preimage of its image. For a retract P, precompose the given map with r, lift the result from the free algebra, and compose the lift with i (our own proof). This lifts the original map because ri = id<sub>P</sub>.

**Paper or page:** [Generalization of terms via universal algebra](https://arxiv.org/abs/2502.18259). It says: “If a class of algebras K contains all its free algebras, an algebra P is projective in K if and only if it is a retract of a free algebra in K.”

**Sources:** none listed.

### Terminating unique decomposition makes magmas free

**Remember:** A magma is free on indecomposables when every product splits uniquely and decomposition always terminates.

*Rules out counterexamples.* Rank \#13506. MSC 08B20 (Free algebras). arXiv math.RA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A magma, a set with a binary operation, is uniquely decomposable if each product determines both its factors. It is well founded if every element is built in finitely many steps from the elements that are not products.

**Problem.** A magma with these two properties is free on the elements that are not products. Every assignment of those elements to another magma extends uniquely to a map that preserves multiplication.

**How the definition helps.** Each element has exactly one finite decomposition tree, so evaluating that tree in the target gives the required map, and any multiplicative map must do this (our own). Unique decomposition alone allows the one-element magma with a·a = a, which has no starting elements and is not free (our own).

**Paper or page:** [Equidecomposable magmas](https://arxiv.org/abs/2407.17698). It says: “A magma is free iff it is initial and equidec.”

**Sources:**

- [Equidecomposable magmas](https://arxiv.org/abs/2407.17698)

### Quasi-identities capture torsion-free groups without quotients

**Remember:** Quasi-identities (finite equational implications) define torsion-free groups, which fail to be a variety.

*Makes the theorem clean to state or prove.* Rank \#9699. MSC 08C15 (Quasivarieties), 03C05. arXiv math.LO. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A quasi-identity is an implication: if a finite list of equations holds for an assignment, then one more equation holds. A quasivariety is a class defined by quasi-identities, and a variety is one defined by identities, the quasi-identities with no hypotheses.

**Problem.** Torsion-free groups form a quasivariety but not a variety.

**How the definition helps.** Torsion-freeness is the list of quasi-identities xⁿ = 1 ⇒ x = 1 for n ≥ 2 (our own argument). It is not a variety because varieties are closed under quotients, and the torsion-free group ℤ has the quotient ℤ/2.

**Wikipedia:** [Quasivariety](https://en.wikipedia.org/wiki/Quasivariety). It says: “Every variety is a quasivariety by virtue of an equation being a quasi-identity for which n = 0.”

**Sources:** none listed.

### Free generators recover natural operations

**Remember:** Natural n-ary operations on a variety commute with all homomorphisms, so their value at free generators fixes them.

*True by definition.* Rank \#5026. MSC 08A40 (Operations and polynomials in algebraic structures, primal algebras). arXiv math.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A variety is a class of algebras defined by equations. A natural n-input operation on a variety picks a function f<sub>A</sub> on n-tuples in each algebra A and commutes with every homomorphism h. That is, h(f<sub>A</sub>(a)) = f<sub>B</sub>(h(a)), with h acting coordinatewise.

**Problem.** In a variety, every natural n-input operation is given by a term. The term is unique up to the equations that hold in the variety.

**How the definition helps.** A natural operation is fixed by its value at the n free generators, because every tuple is their image under some homomorphism. That value is an element of the free algebra, a term modulo the identities, and naturality makes this term compute f on every tuple (our own proof). Two terms that agree at the free generators are equal modulo the identities, which gives uniqueness.

**nLab:** [Malcev variety](https://ncatlab.org/nlab/show/Malcev+variety). It says: “may be identified with elements of F(n), the free T-algebra on n generators”

**Sources:** none listed.

### Majority operations reconstruct relations from binary projections

**Remember:** A majority term votes out single-coordinate errors, reconstructing invariant relations from binary projections.

*Rules out counterexamples.* Rank \#7233. MSC 08A40 (Operations and polynomials in algebraic structures, primal algebras). arXiv cs.CC, math.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A majority operation m takes three inputs and returns the repeated value whenever two agree. It preserves a relation if applying m coordinate by coordinate to three tuples of the relation gives a tuple of the relation.

**Problem.** Consider a relation on tuples of fixed finite length at least two. If a majority operation preserves it, a tuple belongs exactly when each coordinate pair occurs in the corresponding projection.

**How the definition helps.** Majority lets three witnesses, each possibly wrong in a different single coordinate, vote out their errors. Induct on arity from two: omitting each of three coordinates gives three witnesses, and their majority is the wanted tuple (our own proof). Without majority, even-parity triples have all pair projections but exclude 111, the majority of 110, 101 and 011.

**Paper or page:** [A polynomial-time algorithm for median-closed semilinear constraints](https://arxiv.org/abs/1808.10068v2). It says: “Let Γ be a structure with domain D and a majority polymorphism. Then every relation in Γ is 2-decomposable.”

**Sources:**

- [Manuel Bodirsky, Marcello Mamino. A polynomial-time algorithm for median-closed semilinear constraints, Theorem 2.1.](https://arxiv.org/abs/1808.10068v2)

### Ternary discriminators witness finite polynomial completeness

**Remember:** A finite algebra is polynomially complete iff it has the ternary discriminator d(x,y,z) acting as an equality test.

*True by definition.* Rank \#9975. MSC 08A40 (Operations and polynomials in algebraic structures, primal algebras). arXiv math.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A finite algebra is polynomially complete if every operation with finitely many inputs is a polynomial, an expression built from variables, fixed elements and the operations. The discriminator d(x,y,z) returns z when x = y and x otherwise, so it is an equality test.

**Problem.** For a finite algebra, polynomial completeness is equivalent to having a polynomial expression for the discriminator.

**How the definition helps.** Equality tests against fixed elements build any finite lookup table, so the discriminator gives every operation (our own). The expression d(d(x,y,u), d(x,y,v), v) gives u when x = y and v otherwise, and nesting such tests fills each leaf (our own). Conversely, polynomial completeness supplies the discriminator directly (our own).

**Paper or page:** [Proof complexity of universal algebra in a CSP dichotomy proof](https://arxiv.org/abs/2403.06704). It says: “A finite algebra is polynomially complete if and only if it has the ternary discriminator as a polynomial operation.”

**Sources:** none listed.

### Final coalgebras and bisimulation dualize algebraic induction

**Remember:** Reversing F(X) → X to X → F(X) gives final coalgebras for streams and automata, where bisimulation proves equality.

*True by definition.* Rank \#10472. MSC 08A70 (Applications of universal algebra in computer science), 08C05, 18C50. arXiv cs.LO, math.CT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An F-coalgebra is a set X with a transition map α: X → FX (dual to an F-algebra FX → X). A final coalgebra is a terminal object in the category of F-coalgebras, and a bisimulation relates states whose transitions match step by step.

**Problem.** Final coalgebras model infinite behaviors (streams, conatural numbers, transition systems), support unique corecursive definitions, and identify bisimilar states via coinduction.

**How the definition helps.** Reversing arrows turns constructors into observers: the unique coalgebra homomorphism into the final coalgebra maps each state to its observable behavior (our own explanation). Because bisimilar states yield equal homomorphic images into the final coalgebra, proving two infinite streams equal reduces to exhibiting one bisimulation relation (our own).

**Wikipedia:** [F-coalgebra](https://en.wikipedia.org/wiki/F-coalgebra), [Initial algebra](https://en.wikipedia.org/wiki/Initial_algebra). It says: “Dually, a final coalgebra is a terminal object in the category of F-coalgebras. The finality provides a general framework for coinduction and corecursion.”

**Sources:**

- Jan J. M. M. Rutten, Universal coalgebra: a theory of systems, Theoret. Comput. Sci. 249 (2000)
- Bart Jacobs, Introduction to Coalgebra (2016)

### Equational domains let limits carry partial composition

**Remember:** When partial operations live on equational domains, limits of algebras compute composition coordinatewise.

*Makes the theorem clean to state or prove.* Rank \#12325. MSC 08A55 (Partial algebras). arXiv math.CT, math.LO. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An essentially algebraic theory allows operations defined only on inputs that satisfy given equations. For categories, composition is defined on pairs of arrows where the target of the first equals the source of the second.

**Problem.** Every diagram of small categories indexed by a small category has a limit. Its graph consists of the compatible tuples of objects and arrows.

**How the definition helps.** A tuple of arrows is composable exactly when its endpoints match in every coordinate, so the limit is computed coordinatewise. Coordinatewise composition gives a compatible tuple because the diagram functors preserve composition, and identities and category laws hold coordinatewise (our own proof). The induced maps into the limit preserve these operations, so they are functors.

**nLab:** [essentially algebraic theory](https://ncatlab.org/nlab/show/essentially+algebraic+theory). It says: “As the domains of the operations are given by the solutions to equations, they may be understood using the notion of equalizer.”

**Sources:** none listed.

### Infinitary operations can destroy the existence of free algebras

**Remember:** Allowing arbitrary infinitary meets and joins breaks term cardinality bounds, so no free complete lattice exists.

*Rules out counterexamples.* Rank \#13184. MSC 08A65 (Infinitary algebras), 08B20. arXiv math.LO, math.RA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An infinitary algebra allows operations taking infinite families of inputs, such as arbitrary meets and joins in a complete lattice with complete homomorphisms.

**Problem.** Hales's Theorem: unlike varieties of finitary algebras, the free complete lattice on three generators does not exist because there are arbitrarily large 3-generated complete lattices.

**How the definition helps.** For finitary algebras, every element of an S-generated algebra is named by a finite term, bounding the cardinality of S-generated algebras and letting Birkhoff build free algebras inside a set-sized product (our own explanation). Infinitary operations allow a proper class of terms, and Hales constructed complete lattices of unbounded cardinality generated by three elements, ruling out a set-sized free object.

**Wikipedia:** [Complete lattice](https://en.wikipedia.org/wiki/Complete_lattice). It says: “The free complete lattice on three generators does not exist; it is a proper class.”

**Sources:**

- Alfred W. Hales, On the non-existence of free complete Boolean algebras, Fund. Math. 54 (1964)
- Peter T. Johnstone, Stone Spaces (1982)

### Algebraic compactness turns pure embeddings into retractions

**Remember:** When every finitely solvable equation system has a global solution, every pure embedding splits as a retraction.

*Makes the theorem clean to state or prove.* Rank \#13204. MSC 08A45 (Equational compactness), 16D50. arXiv math.RA, math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An algebra (or R-module M) is equationally (algebraically) compact if every system of equations with parameters from M that is finitely satisfiable has a simultaneous solution in M. An embedding M → K is pure if finite systems solved in K already have solutions in M.

**Problem.** A module M is algebraically compact if and only if it is pure-injective—every pure embedding M ↪︎ K splits via a retraction K → M.

**How the definition helps.** To build a retraction K → M, treat every element of K as a variable constrained by all relations it satisfies in K; purity makes every finite subsystem solvable in M, and algebraic compactness yields a global solution defining the retraction (our own proof). Conversely, finite-subsystem solutions embed M purely into an ultraproduct where a global solution exists, and pure-injectivity retracts it back to M (our own).

**Wikipedia:** [Algebraically compact module](https://en.wikipedia.org/wiki/Algebraically_compact_module). It says: “It turns out that a module is algebraically compact if and only if it is pure-injective.”

**Sources:**

- Jan Mycielski, Some compactifications of general algebras, Colloq. Math. 13 (1964)
- Christian U. Jensen and Helmut Lenzing, Model Theoretic Algebra (1989)

### Subdirect irreducibles decompose every algebra and test equations

**Remember:** Every algebra embeds subdirectly into its subdirectly irreducible quotients, which alone test every identity.

*Makes the theorem clean to state or prove.* Rank \#1105. MSC 08B26 (Subdirect products and subdirect irreducibility). arXiv math.LO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A subdirect product is a subalgebra of a product that maps onto each factor. A nontrivial algebra is subdirectly irreducible if every such representation has an injective coordinate map.

**Problem.** An equation holds throughout a variety, a class defined by equations, if it holds in all its subdirectly irreducible members.

**How the definition helps.** Birkhoff’s theorem embeds every algebra in a product of its subdirectly irreducible quotients, so it suffices to test those factors. They are quotients, so they lie in the variety and satisfy the equation (our own deduction). Then the two sides agree in every coordinate, hence in the embedded algebra.

**Wikipedia:** [Subdirectly irreducible algebra](https://en.wikipedia.org/wiki/Subdirectly_irreducible_algebra). It says: “every algebra is subdirectly representable by its subdirectly irreducible quotients.”

**Sources:**

- [Garrett Birkhoff. Subdirect unions in universal algebra (1944).](https://doi.org/10.1090/S0002-9904-1944-08235-9)

### Mal'cev terms make congruences permute and lattices modular

**Remember:** A Mal'cev term t(x,y,y) = x and t(x,x,y) = y makes congruences permute and congruence lattices modular.

*True by definition.* Rank \#1491. MSC 08B05 (Equational logic, Mal'tsev conditions), 08B10. arXiv math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Mal'cev term is a ternary term t satisfying t(x,y,y) = x and t(x,x,y) = y for all x and y.

**Problem.** On an algebra A with a Mal'cev term, every reflexive relation that is a subalgebra of A × A is a congruence. Any two congruences α and β permute, meaning α∘β = β∘α, and the congruence lattice is modular.

**How the definition helps.** Closure under t gives symmetry from (x,x), (x,y), (y,y) ↦ (y,x) and transitivity from (x,y), (y,y), (y,z) ↦ (x,z) (our own proof). From x α y β z, the element t(x,y,z) is β-related to x and α-related to z, so congruences permute. Permuting equivalence relations always form a modular lattice.

**nLab:** [Malcev variety](https://ncatlab.org/nlab/show/Malcev+variety). It says: “If T is a Malcev theory, then the lattice of congruences Equiv(X) on any T-algebra X is a modular lattice.”

**Sources:**

- [Francis Borceux, Dominique Bourn, Mal'cev, Protomodular, Homological and Semi-Abelian Categories, Kluwer 2004](https://doi.org/10.1007/978-1-4020-1962-3)

### Congruence distributivity bounds subdirectly irreducible factors

**Remember:** Jónsson's lemma puts subdirectly irreducibles in H S P<sub>u</sub>(K), bounding sizes in finitely generated CD varieties.

*Makes the theorem clean to state or prove.* Rank \#2166. MSC 08B26 (Subdirect products and subdirect irreducibility), 08B10. arXiv math.RA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A variety, a class of algebras defined by equations, is congruence-distributive if each member's lattice of congruences satisfies the distributive law. A nontrivial algebra is subdirectly irreducible if it cannot be split: every embedding into a product with surjective coordinate maps has an injective coordinate map.

**Problem.** Suppose finitely many finite algebras generate a congruence-distributive variety. Each subdirectly irreducible member has at most as many elements as the largest generator.

**How the definition helps.** Jónsson's lemma places each subdirectly irreducible member in a quotient of a subalgebra of an ultraproduct of generators, up to isomorphism. An ultraproduct of algebras from a finite list of finite algebras is isomorphic to one of them. Subalgebras and quotients cannot increase size (our own deduction).

**Wikipedia:** [Subdirectly irreducible algebra](https://en.wikipedia.org/wiki/Subdirectly_irreducible_algebra). It says: “By Jónsson's Lemma, subdirectly irreducible algebras of a congruence-distributive variety generated by a finite set of finite algebras are no larger than the generating algebras”

**Paper or page:** [Structural completeness in quasivarieties](https://arxiv.org/abs/2401.02754v1). It says: “Suppose that K is a class of algebras such that V(K) = V is congruence distributive”

**Sources:**

- [Bjarni Jónsson, Algebras whose congruence lattices are distributive](https://doi.org/10.7146/math.scand.a-10850)

### Ultraproducts preserve all first-order algebraic properties

**Remember:** Quotienting a product by agreement on an ultrafilter makes Łoś's theorem preserve every first-order sentence.

*Makes the theorem clean to state or prove.* Rank \#3206. MSC 08B25 (Products, amalgamated products, and other kinds of limits and colimits), 08C10, 13L05. arXiv math.LO, math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Given a family of algebras (M<sub>i</sub>)<sub>i ∈ I</sub> and an ultrafilter U on I, the ultraproduct (∏ M<sub>i</sub>)/U identifies two tuples when the set of indices where they agree belongs to U.

**Problem.** Łoś's Theorem: a first-order formula holds in an ultraproduct iff it holds in M<sub>i</sub> for a U-large set of indices i, powering compactness, Jónsson's lemma, and quasivariety characterizations.

**How the definition helps.** Because an ultrafilter contains either a subset or its complement, negation passes cleanly through the quotient, while filter closure under supersets and finite intersections handles ∧ and ∃ via choice (our own summary). Unlike ordinary products, ultraproducts even preserve finite bounds and non-equational axioms like fields (our own).

**Wikipedia:** [Ultraproduct](https://en.wikipedia.org/wiki/Ultraproduct). It says: “It states that any first-order formula is true in the ultraproduct if and only if the set of indices i such that the formula is true in Mi is a member of U.”

**Sources:**

- Jerzy Łoś, Quelques remarques, théorèmes et problèmes sur les classes définissables d'algèbres (1955)
- C. C. Chang and H. J. Keisler, Model Theory (1990)

### Jónsson and Day terms encode congruence lattice laws as equations

**Remember:** Jónsson and Day terms encode congruence distributivity and modularity across a variety as pure term identities.

*Makes the theorem clean to state or prove.* Rank \#5145. MSC 08B10 (Congruence modularity, congruence distributivity), 08B05. arXiv math.RA, math.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Mal'tsev condition characterizes a structural property of every algebra in a variety by the existence of finitely many terms satisfying fixed identities—Jónsson ternary terms for congruence distributivity, and Day quaternary terms for congruence modularity.

**Problem.** A variety is congruence-distributive iff it admits Jónsson terms (Jónsson 1967), and congruence-modular iff it admits Day terms (Day 1969).

**How the definition helps.** Evaluating the congruence lattice law on the 3- or 4-generated free algebra produces a chain of congruence steps whose intermediate elements are terms—the Jónsson or Day terms (our own explanation). Conversely, applying those terms along a congruence join chain transfers the identity to every algebra in the variety (our own).

**Wikipedia:** [Quotient (universal algebra)](https://en.wikipedia.org/wiki/Quotient_%28universal_algebra%29). It says: “In 1967 Bjarni Jónsson found the conditions for varieties having congruence lattices that are distributive (thus called congruence-distributive varieties), while in 1969 Alan Day did the same for varieties having congruence lattices that are modular”

**Sources:**

- Bjarni Jónsson, Algebras whose congruence lattices are distributive, Math. Scand. 21 (1967)
- Alan Day, A characterization of modularity for congruence lattices of algebras, Canad. Math. Bull. 12 (1969)

### A single monolith pair detects subdirect irreducibility

**Remember:** An algebra is subdirectly irreducible iff one pair merges in every proper quotient, generating a least congruence.

*True by definition.* Rank \#6532. MSC 08B26 (Subdirect products and subdirect irreducibility). arXiv math.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A nontrivial algebra is subdirectly irreducible if it has a least congruence strictly above equality. Equivalently, every embedding into a product that maps onto each factor has an injective projection.

**Problem.** A nontrivial algebra is subdirectly irreducible exactly when some distinct pair merges under every noninjective quotient map.

**How the definition helps.** Any distinct pair in that least congruence merges under every noninjective quotient, and a pair that always merges generates that least congruence. This matches the product form, because the map into a product of quotients is injective exactly when each distinct pair stays distinct in some factor (our own explanation).

**Wikipedia:** [Subdirectly irreducible algebra](https://en.wikipedia.org/wiki/Subdirectly_irreducible_algebra). It says: “two elements that are identified by every proper quotient”

**Sources:**

- [Garrett Birkhoff. Subdirect unions in universal algebra (1944).](https://doi.org/10.1090/S0002-9904-1944-08235-9)

### Majority terms make congruence lattices distributive

**Remember:** Applying a majority term m(x,y,z) pulls any congruence path into one class, making congruences distributive.

*Rules out counterexamples.* Rank \#6655. MSC 08B10 (Congruence modularity, congruence distributivity). arXiv math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A majority term m returns x whenever at least two of its three inputs equal x. The join S ∨ T relates two elements linked by a finite path whose steps lie in S or T.

**Problem.** If an algebra has a majority term, its congruences satisfy R ∩ (S ∨ T) = (R ∩ S) ∨ (R ∩ T).

**How the definition helps.** Majority moves a whole path into one R-class: replace each vertex y by m(x, y, z), where x and z are the R-related endpoints (our own proof). Each new vertex is R-related to m(x, y, x) = x, each step keeps its relation, and the endpoints stay x and z. Without majority, the three order-two subgroups of the Klein four-group give congruences that violate distributivity.

**Wikipedia:** [Quotient (universal algebra)](https://en.wikipedia.org/wiki/Quotient_%28universal_algebra%29). It says: “In 1967 Bjarni Jónsson found the conditions for varieties having congruence lattices that are distributive”

**Sources:**

- [Stanley Burris and H. P. Sankappanavar, A Course in Universal Algebra, Chapter II, §12](https://www.math.uwaterloo.ca/~snburris/htdocs/UALG/univ-algebra2012.pdf)

### Permuting congruences collapse joins to single composition

**Remember:** When congruences permute (α ∘ β = β ∘ α), their lattice join collapses to one step: α ∨ β = α ∘ β.

*True by definition.* Rank \#8958. MSC 08B10 (Congruence modularity, congruence distributivity). arXiv math.RA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Two congruences α, β on an algebra permute if their relational compositions commute: α ∘ β = β ∘ α. An algebra or variety is congruence-permutable if every pair of congruences permutes.

**Problem.** If congruences α and β permute, then their join in Con(A) equals their composition α ∘ β, and whenever α ∨ β = 1<sub>A</sub> the Chinese Remainder Theorem holds for α and β.

**How the definition helps.** Normally α ∨ β requires arbitrary alternating chains α ∘ β ∘ α ∘ ⋯, but permutability lets adjacent factors swap and absorb via transitivity: (α ∘ β) ∘ (α ∘ β) = α ∘ α ∘ β ∘ β = α ∘ β (our own proof). When α ∘ β = 1<sub>A</sub>, any pair (a, b) admits an intermediate c with a α c β b, solving simultaneous congruences (our own).

**Wikipedia:** [Quotient (universal algebra)](https://en.wikipedia.org/wiki/Quotient_%28universal_algebra%29), [Congruence-permutable algebra](https://en.wikipedia.org/wiki/Congruence-permutable_algebra). It says: “If two congruences permute (commute) with the composition of relations as operation, i.e. α∘β=β∘α, then their join (in the congruence lattice) is equal to their composition: α∘β=α∨β.”

**Sources:**

- Anatoly I. Mal'cev, On the general theory of algebraic systems, Mat. Sb. 35 (1954)
- Stanley Burris and H. P. Sankappanavar, A Course in Universal Algebra, Chapter II, §12 (1981)

### Mal'cev terms turn subdirect products into quotient isomorphisms

**Remember:** A Mal'cev term completes three corners of a rectangle in A × B, yielding Goursat's quotient isomorphism.

*Makes the theorem clean to state or prove.* Rank \#9087. MSC 08B26 (Subdirect products and subdirect irreducibility). arXiv math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A subdirect product of A and B is a subalgebra R of A × B whose projections are onto. A Malcev variety is a variety with a term p such that p(x,x,z) = z and p(x,z,z) = x.

**Problem.** In a Malcev variety, every subdirect product R of two algebras A and B comes from an isomorphism between quotients A/α and B/β. A pair (a, b) lies in R exactly when this isomorphism sends the class of a to the class of b.

**How the definition helps.** Applying p to pairs (a, u), (b, u), (b, v) of R gives (a, v), so R obeys a rectangle rule: it contains (a, v) too (our own proof). On A, relate two elements when they share a partner in B, and similarly on B. This rectangle rule makes these relations equivalences with matching classes. Closure under the operations makes them congruences and the matching an isomorphism.

**Wikipedia:** [Goursat's lemma](https://en.wikipedia.org/wiki/Goursat%27s_lemma). It says: “It can be stated more generally in a Goursat variety (and consequently it also holds in any Maltsev variety)”

**Sources:** none listed.

### Profinite ω-identities characterize pseudovarieties of finite algebras

**Remember:** Adding ω-powers x<sup>ω</sup> = lim x<sup>(n!)</sup> gives profinite identities like x<sup>ω</sup> = 1 that pick out finite groups.

*Makes the theorem clean to state or prove.* Rank \#9208. MSC 08B05 (Equational logic, Mal'tsev conditions). arXiv math.RA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The ω-power of an element x of a finite monoid is the value that x raised to n! takes for all large n. A profinite identity may use ω-powers as well as ordinary words.

**Problem.** A finite monoid is a group exactly when the ω-power of each element equals 1. Ordinary monoid identities cannot give this test.

**How the definition helps.** Large factorials are multiples of every element order, so ω-powers are 1 in a finite group, and an ω-power equal to 1 gives x an inverse (our own proof). An ordinary identity valid in all finite cyclic groups uses each variable equally often on both sides. Such an identity also holds in {0, 1} under maximum, which is not a group, since both sides use the same variables.

**Wikipedia:** [Variety (universal algebra)](https://en.wikipedia.org/wiki/Variety_%28universal_algebra%29). It says: “Namely, a class of finite monoids is a variety of finite monoids if and only if it can be defined by a set of profinite identities.”

**Paper or page:** [Unveiling Eilenberg-type Correspondences: Birkhoff's Theorem for (finite) Algebras + Duality](https://arxiv.org/abs/1702.02822v1). It says: “Additionally, pseudovarieties of T–algebras are in one–to–one correspondence with pseudoequational T–theories on D₀.”

**Sources:**

- [Jan Reiterman, The Birkhoff theorem for finite algebras](https://doi.org/10.1007/BF02483902)

### Congruence distributivity rules out skew product congruences

**Remember:** Distributivity splits every congruence C on A × B as (C ∨ P) ∩ (C ∨ Q), ruling out diagonal skew congruences.

*Rules out counterexamples.* Rank \#11170. MSC 08B10 (Congruence modularity, congruence distributivity). arXiv math.RA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The congruences of an algebra are distributive if C ∩ (D ∨ E) = (C ∩ D) ∨ (C ∩ E) for all congruences C, D and E. Here D ∨ E is the least congruence containing both.

**Problem.** Suppose the congruences of A × B are distributive. Then every congruence on A × B compares the two coordinates by separate congruences on A and B.

**How the definition helps.** Let P and Q be the kernels of the two projections of A × B, which intersect in equality. Distributivity splits each congruence C as (C ∨ P) ∩ (C ∨ Q). Each join contains a projection kernel, so it compares one coordinate by a congruence on that factor (our own proof). In the group ℤ/2 × ℤ/2, the diagonal subgroup’s congruence compares coordinate sums, which no pair of separate tests expresses.

**Paper or page:** [Cross-Relation is Congruence Relation](https://proofwiki.org/wiki/Cross-Relation_is_Congruence_Relation). It says: “The cross-relation ⊠ is a congruence relation on ⟨S₁ × S₂, ⊕⟩.”

**Sources:**

- [Grant A. Fraser and Alfred Horn, Congruence relations in direct products](https://doi.org/10.1090/S0002-9939-1970-0265258-1)

### Essential embeddings characterize unique injective hulls

**Remember:** An essential embedding into an injective object is minimal and maximal, fixing the injective hull uniquely.

*True by definition.* Rank \#11571. MSC 08B30 (Injectives, projectives), 18A20. arXiv math.RA, math.CT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An object Q is injective if every morphism X → Q extends along every monomorphism X ↪︎ Y. A monomorphism g: X ↪︎ G is essential if a composite fg is monic only when f itself is monic.

**Problem.** An injective hull of X—an essential embedding of X into an injective object—is unique up to isomorphism.

**How the definition helps.** Given two injective hulls g<sub>1</sub>: X ↪︎ G<sub>1</sub> and g<sub>2</sub>: X ↪︎ G<sub>2</sub>, injectivity of G<sub>2</sub> extends g<sub>2</sub> along g<sub>1</sub> to a map h: G<sub>1</sub> → G<sub>2</sub> with h ∘ g<sub>1</sub> = g<sub>2</sub> (our own proof). Essentiality of g<sub>1</sub> forces h to be monic, injectivity of G<sub>1</sub> splits h, and essentiality of g<sub>2</sub> forces the retraction to have no kernel, making h an isomorphism (our own).

**Wikipedia:** [Injective object](https://en.wikipedia.org/wiki/Injective_object). It says: “If g is an essential monomorphism with domain X and an injective codomain G, then G is called an injective hull of X. The injective hull is then uniquely determined by X up to a non-canonical isomorphism.”

**Sources:**

- Bernhard Banaschewski, Injectivity and essential extensions in equational classes of algebras (1970)
- Jiří Adámek, Horst Herrlich, and George E. Strecker, Abstract and Concrete Categories (1990)

### Amalgamation merges overlapping embeddings into one algebra

**Remember:** Amalgamation merges any two extensions of A inside one algebra, powering Fraïssé limits and interpolation.

*Makes the theorem clean to state or prove.* Rank \#12386. MSC 08B25 (Products, amalgamated products, and other kinds of limits and colimits), 03C50. arXiv math.LO, math.RA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A class K of algebras has the amalgamation property if for any embeddings f: A ↪︎ B and g: A ↪︎ C in K (with A nonempty), there exist D ∈ K and embeddings f′: B ↪︎ D, g′: C ↪︎ D with f′ ∘ f = g′ ∘ g.

**Problem.** Amalgamation guarantees that extensions over a shared subalgebra can be fused without collapsing A, characterizing Fraïssé classes and controlling Craig interpolation and surjective epimorphisms in varieties.

**How the definition helps.** Requiring compatible embeddings into a single extension D turns the messy question of whether two partial extensions contradict each other into a single square-completion axiom (our own explanation). Iterating amalgamation over countable chains builds a universal homogeneous Fraïssé limit whose finite substructures are exactly K (our own).

**Wikipedia:** [Amalgamation property](https://en.wikipedia.org/wiki/Amalgamation_property). It says: “A class K of structures has the amalgamation property if for every amalgam with A,B,C ∈ K and A ≠ ∅, there exist both a structure D ∈ K and embeddings f': B → D, g': C → D such that f′∘f=g′∘g.”

**Sources:**

- Bjarni Jónsson, Universal relational systems, Math. Scand. 4 (1956)
- Roland Fraïssé, Sur l'extension aux relations de quelques propriétés des ordres, Ann. Sci. ÉNS 71 (1954)

### Common sections make reflexive coequalizers compute on sets

**Remember:** A common section lifts fixed arguments into a reflexive pair, so its set quotient respects all operations.

*Rules out counterexamples.* Rank \#12636. MSC 08B25 (Products, amalgamated products, and other kinds of limits and colimits), 08C05. arXiv math.CT, math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Parallel homomorphisms f, g from A to B form a reflexive pair if they share a section. This is a homomorphism s from B to A with fs = gs = id<sub>B</sub>. The coequalizer of f and g is the most general quotient algebra of B that merges f(a) with g(a) for every a.

**Problem.** Consider algebras defined by equations using operations with finitely many inputs. For a reflexive pair, the underlying set of the coequalizer is the set quotient of B that merges f(a) with g(a) for every a.

**How the definition helps.** The section lifts fixed inputs b to s(b), so a step f(a) \~ g(a) can change one input of an operation (our own proof). Hence the generated equivalence respects the operations. Without a section this fails: send the free generator x to a and to b in the free monoid on a, b. The set quotient merges a with b but keeps ab and bb apart.

**nLab:** [cocompleteness of varieties of algebras](https://ncatlab.org/nlab/show/cocompleteness+of+varieties+of+algebras). It says: “If T is a finitary monad defined on a cocomplete cartesian closed category X, then T preserves reflexive coequalizers”

**Sources:** none listed.

### Presented free quotients encode equational consequences

**Remember:** An equation follows from Σ in a quasivariety iff it holds in the free algebra modulo Σ's relative congruence.

*True by definition.* Rank \#13068. MSC 08B05 (Equational logic, Mal'tsev conditions). arXiv math.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A quasivariety is a class of algebras defined by implications between equations. In it, the algebra presented by generators X and equations Σ is the most general member generated by X in which Σ holds. It is the free algebra on X modulo the least congruence that imposes Σ with a quotient in the quasivariety.

**Problem.** An equation in the variables X follows from Σ in a quasivariety exactly when its two sides are equal in the algebra presented by X and Σ. Here follows means that the equation holds under every assignment into a member that satisfies Σ.

**How the definition helps.** Every assignment satisfying Σ in a member factors through the presented algebra, so equations true there hold under every such assignment. It factors because the induced homomorphism's kernel imposes Σ and its image lies in the quasivariety (our own proof). Conversely, the generators of the presented algebra themselves satisfy Σ.

**Paper or page:** [Structural completeness in quasivarieties](https://arxiv.org/abs/2401.02754v1). It says: “if p ≈ q is an equation in variables from X then the following are equivalent: FQ(X,Σ) ⊨ p ≈ q; Σ ⊢Q p ≈ q; (p,q) ∈ θQ(Σ).”

**Sources:**

- [Paolo Aglianó, Alex Citkin. Structural completeness in quasivarieties, Lemma 2.11.](https://arxiv.org/abs/2401.02754v1)

### Bijective pairing makes finite free bases interchangeable

**Remember:** Bijective pairing in a Jónsson–Tarski algebra swaps two free generators for one, making finite free bases isomorphic.

*True by definition.* Rank \#13476. MSC 08B20 (Free algebras). arXiv math.RA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Jónsson–Tarski algebra has a pairing operation that is a bijection from ordered pairs to elements, with two operations recovering the coordinates. In a free algebra on a set, every assignment of the generators extends uniquely to a homomorphism.

**Problem.** The free Jónsson–Tarski algebras on any two nonempty finite sets are isomorphic.

**How the definition helps.** Pairing lets one generator stand for two, so replace a generator by its two coordinates (our own proof). Pairing recovers the old generator and the coordinate maps recover the new ones, so the extended homomorphisms are inverse to each other. Repeating this connects every positive finite number of generators.

**nLab:** [Jónsson-Tarski algebra](https://ncatlab.org/nlab/show/J%C3%B3nsson-Tarski+algebra). It says: “Any two Jónsson-Tarski algebras freely generated from finite non empty sets are isomorphic.”

**Sources:** none listed.

### The open-set and point adjunction restricts to general Stone duality

**Remember:** Pairing spaces with open-set frames via Ω ⊣ pt restricts directly to a duality of sober spaces and spatial frames.

*Makes the theorem clean to state or prove.* Rank \#3300. MSC 08C20 (Natural dualities for classes of algebras), 06D22, 18A40. arXiv math.CT, math.GN. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Sending a topological space X to its frame of open sets Ω(X) and a frame L to its space of points pt(L) = Hom<sub>Frm</sub>(L, 2) defines a contravariant adjunction Ω ⊣ pt between Top and Frm (equivalently Top and Loc = Frm<sup>op</sup>). The fixed objects where unit and counit are isomorphisms are the sober spaces and spatial frames.

**Problem.** General Stone duality: the category Sob of sober spaces is dually equivalent to the category SFrm of spatial frames, and restricting to coherent or Stone spaces recovers Stone duality for bounded distributive lattices and Boolean algebras uniformly.

**How the definition helps.** Evaluating points against open sets (both represented by maps into the two-element dualizing object) automatically builds the adjunction Ω ⊣ pt and its canonical comparison maps, so isolating the fixed subcategories Sob and SFrm yields a categorical duality immediately (our own explanation). Showing that coherent or Boolean frames are spatial carries the non-constructive load via the Boolean prime ideal theorem.

**Wikipedia:** [Stone duality](https://en.wikipedia.org/wiki/Stone_duality). It says: “Probably the most general duality that is classically referred to as "Stone duality" is the duality between the category Sob of sober spaces with continuous functions and the category SFrm of spatial frames with appropriate frame homomorphisms.”

**Sources:**

- Peter T. Johnstone, Stone Spaces (1982)
- David M. Clark and Brian A. Davey, Natural Dualities for the Working Algebraist (1998)

### Subalgebras, products, and ultraproducts characterize quasivarieties

**Remember:** A class is a quasivariety iff it has a trivial algebra and is closed under I, S, P, and ultraproducts.

*Makes the theorem clean to state or prove.* Rank \#3755. MSC 08C15 (Quasivarieties), 08C10. arXiv math.LO, math.RA. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A quasivariety is a class of algebras defined by quasi-identities (definite universal Horn sentences of the form s<sub>1</sub> ≈ t<sub>1</sub> ∧ ⋯ ∧ s<sub>n</sub> ≈ t<sub>n</sub> → s ≈ t).

**Problem.** Mal'cev's Quasivariety Theorem: a class K of algebras is a quasivariety iff it contains a trivial algebra and is closed under isomorphisms, subalgebras, direct products, and ultraproducts (equivalently, reduced products).

**How the definition helps.** Quasi-identities are universal Horn sentences, so they survive subalgebras, direct products, and ultraproducts (and hold trivially in a one-element algebra) (our own summary). Conversely, closure under I, S, P, and P<sub>u</sub> lets compactness separate any algebra outside K by a single finite-premise implication true on K (our own).

**Wikipedia:** [Quasivariety](https://en.wikipedia.org/wiki/Quasivariety), [Horn clause](https://en.wikipedia.org/wiki/Horn_clause). It says: “K contains a trivial algebra and is closed under isomorphisms, subalgebras, direct products, and ultraproducts.”

**Sources:**

- Anatoly I. Mal'cev, Several remarks on quasivarieties of algebraic systems, Algebra i Logika 5 (1966)
- Viktor A. Gorbunov, Algebraic Theory of Quasivarieties (1998)

### Lawvere theories encode varieties as finite-product functors

**Remember:** Making n-ary terms morphisms x<sup>n</sup> → x lets product-preserving functors define models in Set, Top, or Man uniformly.

*Makes the theorem clean to state or prove.* Rank \#4435. MSC 08C05 (Categories of algebras), 18C10. arXiv math.CT, math.RA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A Lawvere theory is a small category L with finite products whose objects are powers x<sup>0</sup>, x<sup>1</sup>, x<sup>2</sup>, … of one generic object x. A model of L in a category C with finite products is a finite-product-preserving functor M: L → C.

**Problem.** Lawvere theories capture equational varieties independently of presentation, and their models in Set, Top, or Man automatically yield classical, topological, and Lie algebras of the same theory.

**How the definition helps.** Representing each n-ary derived operation as a morphism x<sup>n</sup> → x builds composition and identities straight into categorical composition, independent of chosen basic operations (our own explanation). A functor preserving finite products sends x<sup>n</sup> to M(x)<sup>n</sup> and morphisms to structure maps, making homomorphisms simply natural transformations (our own).

**Wikipedia:** [Lawvere theory](https://en.wikipedia.org/wiki/Lawvere_theory). It says: “A model of a Lawvere theory in a category C with finite products is a finite-product preserving functor M:L→C. A morphism of models h:M→N where M and N are models of L is a natural transformation of functors.”

**Sources:**

- F. William Lawvere, Functorial semantics of algebraic theories, Proc. Natl. Acad. Sci. 50 (1963)
- Jiří Adámek, Jiří Rosický, and Enrico M. Vitale, Algebraic Theories (2010)

### Finitary monads and Beck's theorem recognize algebraic categories

**Remember:** Beck's theorem detects monadic algebraic categories via a left adjoint, isomorphism reflection, and coequalizers.

*Makes the theorem clean to state or prove.* Rank \#5263. MSC 08C05 (Categories of algebras), 18C15. arXiv math.CT, math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A monad (T, η, μ) on a category D encodes free-algebra generation T, variable insertion η, and term flattening μ. A functor U: C → D is monadic if C is equivalent to the category of T-algebras for the monad T = UF.

**Problem.** Beck's Monadicity Theorem: U: C → D is monadic iff U has a left adjoint, reflects isomorphisms, and C has and U preserves coequalizers of U-split parallel pairs. Over Set, finitary monads recover exactly varieties of finitary algebras.

**How the definition helps.** Every algebra A is presented canonically as a split coequalizer of free algebras FUFU(A) ⇉ FU(A) → A, so creating those coequalizers reconstructs every object from its free presentations (our own explanation). Over Set, preserving filtered colimits restricts operations to finite arity, matching varieties precisely (our own).

**Wikipedia:** [Beck's monadicity theorem](https://en.wikipedia.org/wiki/Beck%27s_monadicity_theorem), [Variety (universal algebra)](https://en.wikipedia.org/wiki/Variety_%28universal_algebra%29). It says: “Beck's monadicity theorem asserts that a functor U:C→D is monadic if and only if U has a left adjoint; U reflects isomorphisms (if U(f) is an isomorphism then so is f); and C has coequalizers of U-split parallel pairs ... and U preserves those coequalizers.”

**Sources:**

- Jonathan M. Beck, Triples, Algebras and Cohomology, PhD Thesis, Columbia University (1967)
- Saunders Mac Lane, Categories for the Working Mathematician, Chapter VI (1971)

### Isbell conjugacy sets up a universal space–algebra duality via Yoneda

**Remember:** Pairing presheaves and copresheaves via Yoneda yields an adjunction O ⊣ Spec whose fixed points give dualities.

*Makes the theorem clean to state or prove.* Rank \#5948. MSC 08C20 (Natural dualities for classes of algebras), 18A40, 18D20. arXiv math.CT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a small (possibly V-enriched) category A, Isbell conjugacy (Isbell duality) is the contravariant adjunction O ⊣ Spec : \[A<sup>op</sup>, V\] ⇄ \[A, V\]<sup>op</sup> sending a presheaf (space) X to its copresheaf of functions O(X)(a) = Hom(X, y(a)) and a copresheaf (algebra) F to its presheaf of points Spec(F)(a) = Hom(F, z(a)).

**Problem.** Isbell duality establishes a canonical contravariant adjunction between geometry (presheaves) and algebra (copresheaves) on any category A, restricting to a duality on its fixed subcategories and unifying Stone, Gelfand, and Gabriel–Ulmer dualities.

**How the definition helps.** Because O and Spec arise as left Kan extensions of the co-Yoneda and Yoneda embeddings against each other, the adjunction O ⊣ Spec holds formally with zero hypotheses on A (our own explanation). The mathematical work shifts to identifying which concrete spaces and algebras are Isbell-complete (fixed by Spec ∘ O and O ∘ Spec) for a chosen probe category A.

**Wikipedia:** [Isbell duality](https://en.wikipedia.org/wiki/Isbell_duality). It says: “These two functors are not typically inverses, or even natural isomorphisms. Isbell duality asserts that the relationship between these two functors is an adjunction.”

**Sources:**

- F. William Lawvere, Taking categories seriously, Rev. Colombiana Mat. 20 (1986), 147–178
- John C. Baez, Isbell Duality, Notices Amer. Math. Soc. 70 (2023), 140–141

### Ehresmann sketches extend Lawvere theories to partial and multi-sorted algebras

**Remember:** Specifying limit cones in a small category encodes partial and multi-sorted algebras as cone-preserving functors.

*Makes the theorem clean to state or prove.* Rank \#6769. MSC 08C05 (Categories of algebras), 18C30. arXiv math.CT, math.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A sketch is a small category D equipped with a designated set of cones and a designated set of cocones. A model of the sketch in a category C is a functor M : D → C taking each specified cone to a limit cone and each specified cocone to a colimit cocone in C.

**Problem.** Finite-limit sketches characterize precisely the locally finitely presentable categories (Gabriel–Ulmer), generalizing Lawvere theories from varieties to essentially algebraic and partial-operation structures such as small categories, posets, and partial algebras.

**How the definition helps.** Allowing arbitrary pullback and equalizer cones beyond finite products lets the domain of a partial operation be defined as a limit object inside D, so limit-preserving functors automatically enforce partial domains in any ambient category C (our own explanation). Proving that every locally presentable category is sketchable by limits is the Gabriel–Ulmer theorem.

**Wikipedia:** [Sketch (mathematics)](https://en.wikipedia.org/wiki/Sketch_%28mathematics%29). It says: “In mathematics, a sketch is a category D together with a set of cones as limits and a set of cocones as colimits. A model of the sketch in a category C is a functor M:D→C that takes each specified cone to a limit cone in C and each specified cocone to a colimit cocone in C.”

**Sources:**

- Charles Ehresmann, Esquisses et types des structures algébriques, Bul. Inst. Politehn. Iaşi 14 (1968), 1–14
- Michael Barr and Charles Wells, Toposes, Triples and Theories (1985)

### Reduced products interpolate direct products and ultraproducts to test Horn laws

**Remember:** Modding a direct product by agreement on a proper filter unites direct and ultraproducts and preserves Horn laws.

*Makes the theorem clean to state or prove.* Rank \#7352. MSC 08C10 (Axiomatic model classes), 03C20, 08C15. arXiv math.LO, math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Given structures {S<sub>i</sub>}<sub>i∈I</sub> of the same signature and a proper filter F on I, the reduced product ∏<sub>i∈I</sub> S<sub>i</sub> / F quotients the Cartesian product by identifying (a<sub>i</sub>) \~ (b<sub>i</sub>) whenever {i ∈ I : a<sub>i</sub> = b<sub>i</sub>} ∈ F, interpreting operations pointwise and relations on filter-large index sets.

**Problem.** Reduced products generalize both direct products (F = {I}) and ultraproducts (F an ultrafilter), and every Horn sentence is preserved under reduced products (with Keisler–Galvin proving the converse up to logical equivalence).

**How the definition helps.** Relaxing ultrafilters to arbitrary proper filters keeps preservation for Horn implications whose premises intersect stably inside F while breaking arbitrary disjunctions (our own explanation). Proving that preservation under reduced products characterizes Horn sentences carries the deep work via the Keisler–Shelah isomorphism theorem.

**Wikipedia:** [Reduced product](https://en.wikipedia.org/wiki/Reduced_product). It says: “In model theory, a branch of mathematical logic, and in algebra, the reduced product is a construction that generalizes both direct product and ultraproduct.”

**Sources:**

- Chen Chung Chang and H. Jerome Keisler, Model Theory (1990)
- Alfred Horn, On sentences which are true of direct unions of algebras, J. Symbolic Logic 16 (1951), 14–21

### Basic elementary classes are exactly those with elementary complements

**Remember:** By compactness, a first-order class needs only one axiom iff its complement is also first-order axiomatizable.

*Makes the theorem clean to state or prove.* Rank \#11659. MSC 08C10 (Axiomatic model classes), 03C20. arXiv math.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** An elementary class is the class of all structures satisfying a first-order theory T; a basic elementary class is one defined by a single first-order sentence (equivalently, finitely many axioms).

**Problem.** A class K of structures of a fixed signature is basic elementary if and only if both K and its complement are elementary classes.

**How the definition helps.** If K is defined by one sentence φ, its complement is defined by ¬φ (our own proof). Conversely, if K = Mod(T) and its complement is Mod(S), then T ∪ S is inconsistent; compactness yields finite subsets whose conjunctions are contradictory, so the finite conjunction of those T-axioms alone defines K (our own).

**Wikipedia:** [Elementary class](https://en.wikipedia.org/wiki/Elementary_class). It says: “Moreover, as an easy consequence of the compactness theorem, a class of σ-structures is basic elementary if and only if it is elementary and its complement is also elementary.”

**Sources:**

- Wilfrid Hodges, Model Theory (1993)

### Regular epimorphisms recover algebra surjections

**Remember:** In any variety, surjections are exactly regular epimorphisms (coequalizers of their kernel pairs), unlike ℤ → ℚ.

*Rules out counterexamples.* Rank \#11729. MSC 08C05 (Categories of algebras). arXiv math.RA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A regular epimorphism is a homomorphism e that is a coequalizer of some parallel pair u, v. That is, eu = ev, and every homomorphism h with hu = hv factors uniquely as h = h′e.

**Problem.** In every variety of algebras, a homomorphism is surjective exactly when it is a regular epimorphism.

**How the definition helps.** The map from the source onto the image of e equalizes u, v, so it factors through e, and uniqueness forces the image to be everything (our own proof). Conversely, a surjection coequalizes the two projections from its kernel relation, since maps constant on its fibres descend uniquely. The ring epimorphism ℤ → ℚ is not regular, because its image is proper.

**nLab:** [regular epimorphism](https://ncatlab.org/nlab/show/regular+epimorphism), [epimorphism](https://ncatlab.org/nlab/show/epimorphism). It says: “the inclusion ℤ → ℚ is an epimorphism of rings, and of commutative rings.”

**Sources:** none listed.

### Relative congruences keep quotients inside a quasivariety

**Remember:** Relative congruences are closed under intersections because products of quotients stay inside a quasivariety.

*Rules out counterexamples.* Rank \#13223. MSC 08C15 (Quasivarieties). arXiv math.LO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A quasivariety is a class defined by implications from finite lists of equations to one equation. A congruence is relative to the class when its quotient lies in the class.

**Problem.** Relative congruences are closed under intersections. Their least upper bounds may differ from ordinary congruence joins.

**How the definition helps.** The quotient by an intersection embeds in the product of the separate quotients, and quasivarieties are closed under products and subalgebras (our own proof). In torsion-free abelian groups, ℤ² modulo the subgroup generated by (1,0), or by (1,2), is ℤ. Their ordinary join is the subgroup generated by both, whose quotient has order two, so it is not relative.

**Wikipedia:** [Quasivariety](https://en.wikipedia.org/wiki/Quasivariety). It says: “K contains a trivial algebra and is closed under isomorphisms, subalgebras, direct products, and ultraproducts.”

**Sources:** none listed.

### Cyclic polymorphisms decide the finite CSP dichotomy

**Remember:** A finite template's CSP is in P iff it has a cyclic polymorphism f(x₁,…,xₙ) = f(x₂,…,xₙ,x₁) of arity ≥ 2.

*Makes the theorem clean to state or prove.* Rank \#2926. MSC 08A70 (Applications of universal algebra in computer science), 08A40, 68Q25. arXiv cs.CC, math.RA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A polymorphism of a structure A is a map from Aⁿ to A that preserves every relation of A coordinatewise. A polymorphism f is cyclic when rotating its inputs one place never changes its value: f(x₁, x₂, …, xₙ) = f(x₂, …, xₙ, x₁).

**Problem.** Let A be a finite relational structure, and let CSP(A) ask whether a given finite structure maps homomorphically to A. Then CSP(A) is solvable in polynomial time if A has a cyclic polymorphism with at least 2 inputs, and NP-hard otherwise.

**How the definition helps.** A single cyclic symmetry is the feature whose presence separates tractable templates from NP-hard ones (our own explanation). The finite CSP dichotomy theorem of Bulatov and Zhuk, in its cyclic polymorphism form, gives both conclusions.

**Paper or page:** [Solving promise equations over monoids and groups](https://arxiv.org/abs/2402.08434), [Solving promise equations over monoids and groups](https://arxiv.org/abs/2402.08434). It says: “Let A be a finite relational structure. Then CSP(A) is tractable if Pol(A) contains a cyclic polymorphism of arity at least 2. Otherwise CSP(A) is NP-hard.”

**Sources:**

- [Alberto Larrauri, Stanislav Živný, Solving promise equations over monoids and groups, ACM Transactions on Computational Logic 26(1) (2024), arXiv:2402.08434](https://arxiv.org/abs/2402.08434)
- [Dmitriy Zhuk, A Proof of the CSP Dichotomy Conjecture, Journal of the ACM (2020)](https://doi.org/10.1145/3402029)
- [Mikael Goldmann, Alexander Russell, The Complexity of Solving Equations over Finite Groups, Information and Computation (2002)](https://doi.org/10.1006/inco.2002.3173)

### Clone inclusions detect primitive-positive definability

**Remember:** On a finite set, A pp-defines B iff Pol(A) ⊆ Pol(B), turning relational definability into clone inclusion.

*Makes the theorem clean to state or prove.* Rank \#4176. MSC 08A40 (Operations and polynomials in algebraic structures, primal algebras). arXiv math.LO. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A polymorphism of a structure is an operation that preserves every basic relation: applied coordinatewise to member tuples, it gives a member tuple. A primitive positive formula is built from basic relations, equality and falsity by conjunction and existential quantifiers.

**Problem.** Take two relational structures on the same finite set. The first defines every relation of the second by primitive positive formulas exactly when its polymorphisms preserve those relations.

**How the definition helps.** Preservation survives equality, conjunction and existential quantifiers, so polymorphisms of the first structure preserve every relation it defines (our own explanation). For an existential quantifier, apply the operation to the witnesses as well as the visible inputs (our own explanation). The finite preservation theorem supplies the converse.

**Paper or page:** [Mal'cev clones over a three-element set up to minor-equivalence](https://arxiv.org/abs/2508.06918v1). It says: “Then A pp-defines B if and only if Pol(A) ⊆ Pol(B).”

**Sources:**

- [David Geiger, Closed systems of functions and predicates](https://doi.org/10.2140/pjm.1968.27.95)

### Minion homomorphisms are exactly promise CSP gadget reductions

**Remember:** Closing operations under variable-renaming minors turns promise CSP gadget reductions into minion homomorphisms.

*Makes the theorem clean to state or prove.* Rank \#8226. MSC 08A70 (Applications of universal algebra in computer science), 08A40, 68Q25. arXiv cs.CC, math.RA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A minor of an n-input operation f assigns one of m variables to each input, so it may merge or permute inputs. A minion is a set of operations closed under minors, such as the polymorphisms Pol(A,A′), the homomorphisms from powers Aⁿ to A′. A minion homomorphism is a map between minions that keeps the number of inputs and commutes with taking minors.

**Problem.** For finite A that maps homomorphically to A′, PCSP(A,A′) asks to tell inputs that map to A from inputs that do not map to A′. For two such pairs, PCSP(A,A′) reduces to PCSP(B,B′) by a gadget reduction exactly when a minion homomorphism sends Pol(B,B′) to Pol(A,A′).

**How the definition helps.** A gadget reduction replaces each constraint by a pattern of constraints on renamed variables, and renaming variables in constraints matches taking minors of polymorphisms (our own explanation). The characterization of Barto, Bulín, Krokhin and Opršal turns such a reduction into a minion homomorphism in the reverse direction.

**Paper or page:** [An invitation to the promise constraint satisfaction problem](https://arxiv.org/abs/2208.13538). It says: “the following two statements are equivalent: PCSP(A, A′) is reducible to PCSP(B, B′) by a gadget reduction (and hence in log-space), there is a minion homomorphism Pol(B, B′) → Pol(A, A′).”

**Sources:**

- [Andrei Krokhin, Jakub Opršal, An invitation to the promise constraint satisfaction problem, ACM SIGLOG News (2022)](https://doi.org/10.1145/3559736.3559740)
- [Libor Barto, Jakub Bulín, Andrei Krokhin, Jakub Opršal, Algebraic Approach to Promise Constraint Satisfaction, Journal of the ACM (2021)](https://doi.org/10.1145/3457606)

### Primitive-positive definitions give log-space CSP reductions

**Remember:** Replacing each constraint by its pp-defining formula turns pp-definability directly into a log-space CSP reduction.

*True by definition. Confidence: medium.* Rank \#11455. MSC 08A70 (Applications of universal algebra in computer science), 03C13, 68Q25. arXiv cs.CC, cs.LO. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A primitive positive (pp) formula is built from atomic relations and equality using only conjunction and existential quantifiers. A promise template is a pair (A, B) of relational structures with the same relation names and a homomorphism from A to B. It pp-defines (A′, B′) on the same domains if one pp formula per new relation defines that relation in A′ from A and in B′ from B.

**Problem.** If a promise template (A, B) pp-defines (A′, B′), then PCSP(A′, B′) reduces to PCSP(A, B) in logarithmic space. Here PCSP(A, B) is the problem of telling the instances satisfiable in A from those not satisfiable in B.

**How the definition helps.** Replace each new constraint by its defining pp formula, read as a group of old constraints with fresh variables for the existential witnesses (our own reduction). Witnesses extend each satisfying assignment, and restricting a solution recovers one, on either side of the template. Equalities merge variables, which logarithmic-space undirected connectivity handles, and fixed formulas let a logarithmic-space transducer list the constraints. With A = B, this shows that adding a pp-definable relation to A does not make CSP(A) harder (our own).

**Paper or page:** [1-in-3 vs. Not-All-Equal: Dichotomy of a broken promise](https://arxiv.org/abs/2302.03456), [Generalisations of Matrix Partitions : Complexity and Obstructions](https://arxiv.org/abs/2107.13809). It says: “Suppose the template (A,B) pp-defines (A′, B′). Then PCSP(A′, B′) reduces to PCSP(A, B) in logarithmic space.”

**Sources:**

- [1-in-3 vs. Not-All-Equal: Dichotomy of a broken promise, arXiv:2302.03456 (2023)](https://arxiv.org/abs/2302.03456)
- [Peter Jeavons, On the algebraic structure of combinatorial problems, Theoretical Computer Science (1998)](https://doi.org/10.1016/s0304-3975(97)00230-2)

### Named constants on cores force idempotent polymorphisms

**Remember:** Passing to a finite core and naming singleton relations forces f(a,…,a) = a while preserving CSP complexity.

*Rules out counterexamples.* Rank \#12977. MSC 08A70 (Applications of universal algebra in computer science). arXiv math.LO. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A finite structure C is a core if every homomorphism from C to itself is a bijection. To name the constants of C, add the one-element relation {a} for each element a of C. A polymorphism is an operation that preserves every basic relation coordinatewise.

**Problem.** Naming the constants of a finite core forces each polymorphism f to satisfy f(a,…,a) = a. With finitely many relations, the problem of deciding which finite structures map to the core keeps its complexity, up to polynomial-time reductions in both directions.

**How the definition helps.** The constant tuple (a,…,a) has all entries in {a}, so a polymorphism that preserves {a} returns a on it (our own explanation). For example, swapping two elements preserves equality but preserves neither singleton (our own example). The cited core theorem gives polynomial-time reductions between the two constraint problems in both directions.

**Paper or page:** [Mal'cev clones over a three-element set up to minor-equivalence](https://arxiv.org/abs/2508.06918v1). It says: “For a finite relational structure A, let A′ denote its core, extended by all constants. Then A pp-constructs A′ and vice-versa.”

**Sources:** none listed.

### Loop identities force compatible digraphs to have loops

**Remember:** A loop identity t(x₁,…,xₙ) = t(y₁,…,yₙ) holds iff every compatible digraph receiving its pattern has a loop.

*Makes the theorem clean to state or prove.* Rank \#12770. MSC 08B05 (Equational logic, Mal'tsev conditions). arXiv math.LO. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A loop condition asks for one term t with t(x₁,…,xₙ) = t(y₁,…,yₙ) identically, for two given lists of variables. Its pattern graph has the variables as vertices and an edge from each xᵢ to yᵢ. A directed graph on an algebra is compatible if applying any operation coordinatewise to edges gives another edge.

**Problem.** A variety is a class of algebras defined by equations. A loop condition holds throughout a variety exactly when every compatible graph on a member that receives an edge-preserving map from the pattern graph has a loop.

**How the definition helps.** Applying the term coordinatewise to the mapped pattern edges gives an edge by compatibility, and the identity makes its two ends equal (our own proof). Conversely, take the compatible graph generated by the pattern edges in the free algebra on the variables. Its loop is a term applied to those edges, and equality in the free algebra gives the identity.

**Paper or page:** [Loop conditions with strongly connected graphs](https://arxiv.org/abs/1810.03177v1). It says: “For any algebra A ∈ V and any digraph G compatible with A, if there is a digraph homomorphism G꜀ → G, then G has a loop.”

**Sources:**

- [Miroslav Olšák. Loop conditions with strongly connected graphs, Proposition 2.2.](https://arxiv.org/abs/1810.03177v1)

### Mal'cev theories are those whose simplicial algebras are Kan

**Remember:** An algebraic theory is Mal'cev iff every simplicial algebra is a Kan complex, with p(x,y,z) filling every horn.

*Makes the theorem clean to state or prove.* Rank \#12807. MSC 08B05 (Equational logic, Mal'tsev conditions), 18N50. arXiv math.AT, math.RA. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** A theory is Malcev if some ternary term p satisfies p(x,x,y) = y and p(x,y,y) = x for all x and y. A simplicial set is Kan if, in every positive dimension, every horn, a simplex boundary with one face missing, extends to a full simplex.

**Problem.** An algebraic theory is Malcev exactly when all its simplicial algebras are Kan. A simplicial algebra is a simplicial set whose simplices in each dimension form an algebra of the theory, with homomorphisms as face and degeneracy maps.

**How the definition helps.** The Malcev–Kan characterization turns one cancellation term into fillers for all horns. In our own explanation, p lets the filler construction correct one face while keeping the earlier faces matched. Conversely, the characterization recovers such a term from horn filling. For groups, p(x,y,z) = xy⁻¹z gives Moore's theorem that simplicial groups are Kan (our own).

**Paper or page:** [Examples and cofibrant generation of effective Kan fibrations](https://arxiv.org/abs/2402.10568). It says: “Let 𝒯 be an algebraic theory. The following are equivalent: (i) 𝒯 is a Malcev theory. … (iii) All simplicial algebras of 𝒯 are Kan complexes.”

**Sources:**

- [Benno van den Berg, Freek Geerligs, Examples and cofibrant generation of effective Kan fibrations, arXiv:2402.10568 (2024)](https://arxiv.org/abs/2402.10568)

### Free algebras give structural cores of quasivarieties

**Remember:** A quasivariety is structurally complete iff its countably free algebra generates it, forming its structural core.

*True by definition.* Rank \#13005. MSC 08C15 (Quasivarieties). arXiv math.LO. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A quasivariety is a class of algebras defined by implications from finitely many equations to one equation. It is structurally complete if it is the smallest quasivariety containing its own free algebra on countably infinitely many generators.

**Problem.** The quasivariety generated by the countably generated free algebra of any quasivariety is structurally complete.

**How the definition helps.** The free algebra stays free in the smaller quasivariety it generates, because every assignment into that class still extends uniquely (our own proof). So that class is generated by its own free algebra, which is the definition. The cited characterization matches this with minimality among quasivarieties having the same equations.

**Paper or page:** [Structural completeness in quasivarieties](https://arxiv.org/abs/2401.02754v1). It says: “is structurally complete and it is the structural core of Q.”

**Sources:**

- [Paolo Aglianó, Alex Citkin. Structural completeness in quasivarieties, Corollary 3.2.](https://arxiv.org/abs/2401.02754v1)

### Equational Noetherianity yields separating homomorphisms

**Remember:** When finite subsystems capture all solutions, finitely generated quasivariety members embed into products from K.

*True by definition.* Rank \#13155. MSC 08C15 (Quasivarieties), 08A45. arXiv math.RA. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Take a class K of algebras with the same operations, and systems of equations in finitely many variables. The class K is equationally Noetherian if every such system has a finite subsystem with the same solutions in each member of K.

**Problem.** Let K be an equationally Noetherian class, and call an implication from finitely many equations to one equation a conditional equation. Every finitely generated member of its quasivariety, the algebras satisfying all conditional equations true in K, embeds into a product of members of K.

**How the definition helps.** A finite subsystem turns all relations of a finite generating tuple into one conditional equation, so each pair of distinct elements is separated by some homomorphism into K (our own proof). Otherwise that conditional equation, concluding that the two elements are equal, would hold throughout the quasivariety, which contradicts their distinctness. The product of the separating homomorphisms is injective.

**Paper or page:** [Coherent Conditions: Algebraic Geometry for Arbitrary Classes of Algebras](https://arxiv.org/abs/2510.23647v1). It says: “A is separated by K”

**Sources:**

- [K. R. van Nispen, Coherent Conditions: Algebraic Geometry for Arbitrary Classes of Algebras, Theorem 4.6](https://arxiv.org/abs/2510.23647v1)
