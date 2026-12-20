### Semantic consequence defines entailment across all interpretations

**Remember:** Γ ⊨ φ holds when every interpretation making all of Γ true also makes φ true, separating logic from facts.

*Makes the theorem clean to state or prove.* Rank \#782. MSC 03A05 (Philosophical and critical aspects of logic and foundations), 03B10. arXiv math.LO. Level 1: early undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A sentence φ is a semantic logical consequence of a set of sentences Γ (written Γ ⊨ φ) if every interpretation of the nonlogical symbols that makes every sentence in Γ true also makes φ true.

**Problem.** Logical validity becomes independent of contingent facts, allowing soundness and completeness theorems to equate formal derivability (Γ ⊢ φ) with semantic consequence (Γ ⊨ φ).

**How the definition helps.** Quantifying over all possible interpretations strips away accidental truth in any single domain, isolating what follows from logical form alone (our own). Without a domain-independent definition of ⊨, Gödel's completeness theorem could not even be stated (our own).

**Wikipedia:** [Logical consequence](https://en.wikipedia.org/wiki/Logical_consequence). It says: “A sentence is said to be a logical consequence of a set of sentences, for a given language, if, using only logic (i.e., without regard to any personal interpretations of the sentences) the sentence must be true if every sentence in the set is true.”

**Sources:**

- Tarski, A. (1936). On the concept of logical consequence. In Logic, Semantics, Metamathematics (1956).

### Popperian falsifiability makes universal laws refutable by one observation

**Remember:** Requiring a scientific theory to logically forbid some basic observation makes modus tollens refute it cleanly.

*Makes the theorem clean to state or prove.* Rank \#4060. MSC 03A10 (Logic in the philosophy of science), 03A05. arXiv math.LO. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** A statement or theory is falsifiable if its logical structure entails the negation of at least one singular basic observation statement, called a potential falsifier.

**Problem.** While an unrestricted universal law ∀x P(x) cannot be verified by finitely many positive instances, a single observed counterexample ¬P(a) deductively refutes it by modus tollens.

**How the definition helps.** Defining empirical content by the nonempty class of forbidden observation statements exploits the logical asymmetry between universal verification and existential refutation (our own). In practice, Duhem–Quine holism shows auxiliary hypotheses share the blame when a prediction fails.

**Wikipedia:** [Falsifiability](https://en.wikipedia.org/wiki/Falsifiability). It says: “A statement is falsifiable if it belongs to a language or logical structure capable of describing an empirical observation that contradicts it.”

**Sources:**

- Popper, The Logic of Scientific Discovery (1934)

### False rows build conjunctive normal form

**Remember:** CNF is an AND of OR-clauses of literals; one clause kills each false row, so every formula has a CNF.

*True by definition.* Rank \#3491. MSC 03B05 (Classical propositional logic). arXiv math.LO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A conjunctive normal form is an AND of clauses. Each clause is an OR of letters or negated letters.

**Problem.** Every propositional formula has an equivalent conjunctive normal form.

**How the definition helps.** One clause can rule out exactly one row: negate the letters that are true on that row and keep the others. Take this clause for each false row of the truth table. The AND of these clauses is false exactly on the false rows, so it has the formula's truth table. An empty AND counts as true (our own convention).

**Wikipedia:** [Conjunctive normal form](https://en.wikipedia.org/wiki/Conjunctive_normal_form). It says: “A CNF equivalent of a formula can be derived from its truth table.”

**Paper or page:** [Existence of Conjunctive Normal Form of Statement](https://proofwiki.org/wiki/Existence_of_Conjunctive_Normal_Form_of_Statement). It says: “Any propositional formula can be expressed in conjunctive normal form (CNF).”

**Sources:** none listed.

### Prenex normal form pulls all quantifiers to the front for uniform proofs

**Remember:** Putting all quantifiers into a front prefix over a quantifier-free matrix makes Skolemization and hierarchies direct.

*True by definition.* Rank \#3012. MSC 03B10 (Classical first-order logic). arXiv math.LO. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A first-order formula is in prenex normal form if it consists of a string of quantifiers and bound variables (the prefix) followed by a quantifier-free formula (the matrix).

**Problem.** Every classical first-order formula is logically equivalent to a formula in prenex normal form.

**How the definition helps.** After renaming bound variables to avoid capture, structural induction pulls quantifiers past ¬, ∧, ∨, and → by classical quantifier equivalences (our own). Once in prenex form, Skolemization and quantifier-alternation counts (Σₙ, Πₙ) apply immediately.

**Wikipedia:** [Prenex normal form](https://en.wikipedia.org/wiki/Prenex_normal_form). It says: “A formula of the predicate calculus is in prenex normal form (PNF) if it is written as a string of quantifiers and bound variables, called the prefix, followed by a quantifier-free part, called the matrix.”

**Sources:**

- Enderton, A Mathematical Introduction to Logic (2001)

### Material implication turns valid entailment into a tautology

**Remember:** Defining A → B as false only when A is true and B is false makes A ⊨ B equivalent to ⊨ A → B.

*True by definition.* Rank \#6026. MSC 03B05 (Classical propositional logic). arXiv math.LO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The implication A → B is false exactly when A is true and B is false. A conclusion follows from premises when no assignment makes all the premises true and the conclusion false.

**Problem.** B follows from a set of premises together with A exactly when A → B follows from those premises alone.

**How the definition helps.** Both sides fail exactly when one assignment makes the premises and A true and B false (our own comparison). In a proof system based on axioms, the same fact needs a deduction theorem (our own).

**Paper or page:** [Propositional Logic: Syntax And Semantics](https://builds.openlogicproject.org/open-logic-complete.pdf). It says: “Γ ⊨ A → B if and only if Γ ∪ {A} ⊨ B.”

**Sources:** none listed.

### Explicit brackets make every formula parse uniquely

**Remember:** Requiring parentheses around every binary connective forces unique parsing, enabling structural induction.

*Rules out counterexamples.* Rank \#8129. MSC 03B05 (Classical propositional logic). arXiv math.LO. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Formulas are the strings built from propositional variables, ⊥ and ⊤ by two rules. From B form ¬B, and from B and C form (B ◦ C), where ◦ is ∧, ∨, → or ↔︎. Each binary step adds its own pair of brackets.

**Problem.** Unique readability: every formula is built by these rules in exactly one way. So definitions by recursion on formulas, such as the truth value under a valuation, are well defined.

**How the definition helps.** The brackets ensure that no formula is a proper prefix of another, so the first operand, then the connective and the second operand, are fixed (our own argument). Induction then fixes the whole parse. Without brackets, p ∧ q ∨ r has two parses (our own example).

**Paper or page:** [Open Logic Project: Propositional Logic: Syntax And Semantics](https://builds.openlogicproject.org/open-logic-complete.pdf), [Open Logic Project: Propositional Logic: Syntax And Semantics](https://builds.openlogicproject.org/open-logic-complete.pdf), [Open Logic Project: Lambda Calculus: Syntax](https://builds.openlogicproject.org/open-logic-complete.pdf). It says: “No proper initial segment of a formula is a formula.”

**Sources:**

- [The Open Logic Project, The Open Logic Text (complete build)](https://builds.openlogicproject.org/open-logic-complete.pdf)

### Indicator functions turn Cantor's diagonal into a single bit flip

**Remember:** Viewing subsets of A as 0–1 functions makes any map A → P(A) a table whose flipped diagonal misses every row.

*True by definition. Confidence: medium.* Rank \#616. MSC 03E10 (Ordinal and cardinal numbers). arXiv math.LO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Treat the power set of A as the set of indicator functions on A, which are 1 at members and 0 elsewhere. A function from A to the power set is then a table whose row x is a 0–1 sequence indexed by A.

**Problem.** No function from A onto its power set exists. The power set is strictly larger than A.

**How the definition helps.** The indicator whose value at x is the opposite of row x's value at x differs from every row, so no function from A onto the power set exists (our own proof). Sending x to {x} is one-to-one, so the power set is strictly larger.

**Paper or page:** [Cantor's Theorem](https://proofwiki.org/wiki/Cantor's_Theorem). It says: “There is no surjection from a set S to its power set for any set S.”

**Sources:** none listed.

### Kuratowski pairs reduce ordered pairs and relations to pure sets

**Remember:** Defining (a, b) = {{a}, {a, b}} forces equal pairs to match coordinatewise using only set membership.

*True by definition.* Rank \#72. MSC 03E20 (Other classical set theory (including functions, relations, and set algebra)). arXiv math.LO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Kuratowski ordered pair (a, b) is the set {{a}, {a, b}}.

**Problem.** With this definition, (a, b) = (c, d) if and only if a = c and b = d.

**How the definition helps.** The intersection of the members is {a} and their union is {a, b}, so a pair determines a and then b (our own proof). If the union contains only a, then b = a.

**Wikipedia:** [Ordered pair](https://en.wikipedia.org/wiki/Ordered_pair). It says: “This can be done in several ways and has the advantage that existence and the characteristic property can be proven from the axioms that define the set theory.”

**Sources:**

- [Kuratowski, C. (1921). Sur la notion de l'ordre dans la Théorie des Ensembles. Fundamenta Mathematicae 2, 161–171.](https://doi.org/10.4064/fm-2-1-161-171)

### Defining countability by injections lets subsets stay countable

**Remember:** A set is countable if some injection maps it into ℕ, so every subset—even ∅—keeps those labels.

*True by definition.* Rank \#1517. MSC 03E10 (Ordinal and cardinal numbers). arXiv math.LO. Level 1: early undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A set is countable if some injection sends it into the natural numbers, so that each element gets its own label.

**Problem.** Every subset of a countable set is countable, including the empty set.

**How the definition helps.** An injection restricted to a subset is still an injection. With this definition the empty set is countable, while a list indexed by all natural numbers could not list it (our own comparison).

**Wikipedia:** [Countable set](https://en.wikipedia.org/wiki/Countable_set). It says: “A subset of a countable set is countable.”

**Sources:** none listed.

### Maps as relations make mⁿ count functions even on empty sets

**Remember:** A map X → Y is a relation pairing each x ∈ X to a unique y ∈ Y, so the empty relation makes 0⁰ = 1 hold.

*True by definition.* Rank \#7005. MSC 03E20 (Other classical set theory (including functions, relations, and set algebra)), 05A05. arXiv math.CO, math.LO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A mapping from X to Y is a relation R ⊆ X × Y that relates each x in X to exactly one y in Y. When X is empty, the empty relation meets this condition vacuously.

**Problem.** For all m, n ≥ 0, including empty sets, there are exactly mⁿ mappings from an n-element set to an m-element set.

**How the definition helps.** Each of the n inputs picks one of m outputs, so the product rule gives mⁿ (our own count). With no inputs the empty relation is the one mapping, matching m⁰ = 1. With inputs but no outputs no relation qualifies, matching 0ⁿ = 0.

**Paper or page:** [Empty Mapping to Empty Set is Bijective](https://proofwiki.org/wiki/Empty_Mapping_to_Empty_Set_is_Bijective), [Empty Mapping is Injective](https://proofwiki.org/wiki/Empty_Mapping_is_Injective), [Relation to Empty Set is Mapping iff Domain is Empty](https://proofwiki.org/wiki/Relation_to_Empty_Set_is_Mapping_iff_Domain_is_Empty), [Cardinality of Set of All Mappings from Empty Set](https://proofwiki.org/wiki/Cardinality_of_Set_of_All_Mappings_from_Empty_Set). It says: “Let ν: ∅ → ∅ be an empty mapping. Then ν is a bijection.”

**Sources:**

- [ProofWiki, Empty Mapping to Empty Set is Bijective](https://proofwiki.org/wiki/Empty_Mapping_to_Empty_Set_is_Bijective)
- [ProofWiki, Empty Mapping is Injective](https://proofwiki.org/wiki/Empty_Mapping_is_Injective)
- [ProofWiki, Relation to Empty Set is Mapping iff Domain is Empty](https://proofwiki.org/wiki/Relation_to_Empty_Set_is_Mapping_iff_Domain_is_Empty)
- [ProofWiki, Cardinality of Set of All Mappings from Empty Set](https://proofwiki.org/wiki/Cardinality_of_Set_of_All_Mappings_from_Empty_Set)

### Mod-2 indicators make symmetric difference associative at once

**Remember:** A subset's indicator takes values 0 or 1, turning symmetric difference into associative mod-2 addition.

*True by definition.* Rank \#472. MSC 03E20 (Other classical set theory (including functions, relations, and set algebra)), 06E20. arXiv math.LO, math.CO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Describe a subset of U by its indicator, which is 1 on the subset and 0 elsewhere in U. The symmetric difference of two subsets is the subset whose indicator is the sum of their indicators modulo two.

**Problem.** For any three subsets A, B and C of a common set, A Δ (B Δ C) = (A Δ B) Δ C.

**How the definition helps.** At each point, both sides have as indicator the sum of the three indicators modulo two, because that addition is associative (our own argument). Equal indicators give equal sets.

**nLab:** [symmetric difference](https://ncatlab.org/nlab/show/symmetric+difference). It says: “The term symmetric difference, however, is usually used as the addition in a Boolean ring and so interpreted as an associative operation”

**Wikipedia:** [Symmetric difference](https://en.wikipedia.org/wiki/Symmetric_difference). It says: “the indicator function (denoted here by χ) of the symmetric difference, being the XOR (or addition mod 2) of the indicator functions of its two arguments”

**Paper or page:** [Symmetric Difference is Associative](https://proofwiki.org/wiki/Symmetric_Difference_is_Associative). It says: “Symmetric difference is associative”

**Sources:** none listed.

### Defining ℕ as a closure makes induction true by definition

**Remember:** A Dedekind algebra is the smallest set containing 0 closed under injective s avoiding 0, so induction is built in.

*True by definition.* Rank \#739. MSC 03F30 (First-order arithmetic and fragments), 03E20. arXiv math.LO. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** A Dedekind algebra is a set N with an element o and an injective map s from N to N whose values never equal o. N must be the closure of o under s, the smallest set that contains o and is closed under s.

**Problem.** Arithmetical induction: any set that contains o and is closed under s on N contains all of N.

**How the definition helps.** The smallest such set lies inside every subset of N that contains o and is closed under s. For X as in the theorem, X ∩ N is such a subset (our own argument), so N ⊆ X.

**Paper or page:** [Open Logic Project: Sets Functions Relations: Infinite](https://builds.openlogicproject.org/open-logic-complete.pdf), [Open Logic Project: Sets Functions Relations: Infinite](https://builds.openlogicproject.org/open-logic-complete.pdf), [Open Logic Project: Sets Functions Relations: Infinite](https://builds.openlogicproject.org/open-logic-complete.pdf). It says: “Let N, s, o comprise a Dedekind algebra. Then for any set X: if o ∈ X and (∀n ∈ N ∩ X) s(n) ∈ X, then N ⊆ X.”

**Sources:**

- [The Open Logic Project, The Open Logic Text (complete build)](https://builds.openlogicproject.org/open-logic-complete.pdf)

### The deduction theorem lets Hilbert systems discharge hypotheses without rules

**Remember:** Choosing the K and S implication axioms lets any proof from Δ ∪ {A} to B compile inductively into a proof of A → B from Δ.

*True by definition.* Rank \#1652. MSC 03F07 (Structure of proofs), 03B05. arXiv math.LO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The deduction theorem for a proof system states that whenever Δ ∪ {A} ⊢ B (with no quantified free variables of A generalized), we also have Δ ⊢ A → B.

**Problem.** In Hilbert-style axiomatic systems with modus ponens, the K and S axiom schemas make conditional reasoning valid as a metatheorem without needing natural-deduction discharge rules.

**How the definition helps.** Prefixing 'A →' to every line of a derivation from Δ ∪ {A} works line-by-line: K handles axioms and assumptions, while S distributes 'A →' across modus ponens. The hard work in predicate logic is tracking the side condition on universal generalization (our own).

**Wikipedia:** [Deduction theorem](https://en.wikipedia.org/wiki/Deduction_theorem). It says: “In more detail, the propositional logic deduction theorem states that if a formula B is deducible from a set of assumptions Δ∪{A} then the implication A→B is deducible from Δ; in symbols, Δ∪{A}⊢B implies Δ⊢A→B.”

**Sources:**

- Herbrand (1930); Tarski, Über einige fundamentalen Begriffe der Metamathematik (1930)

### Convention T makes Tarski's undefinability of truth two lines

**Remember:** Requiring T(⌜φ⌝) ↔︎ φ for every sentence turns the diagonal lemma into a two-line proof of Tarski's undefinability.

*Makes the theorem clean to state or prove.* Rank \#2428. MSC 03A05 (Philosophical and critical aspects of logic and foundations), 03F40. arXiv math.LO. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Tarski's Convention T states that a formula Tr(x) adequately defines truth for a formal language in a structure M if and only if M satisfies the T-biconditional Tr(⌜φ⌝) ↔︎ φ for every sentence φ of the language.

**Problem.** Tarski's undefinability theorem: no formula in the language of arithmetic defines the set of Gödel numbers of true sentences of standard arithmetic ℕ.

**How the definition helps.** If a formula Tr(x) satisfied Convention T in ℕ, applying the diagonal lemma to ¬Tr(x) would produce a liar sentence λ with ℕ ⊨ λ ↔︎ ¬Tr(⌜λ⌝) (our own). Combining this with the T-biconditional Tr(⌜λ⌝) ↔︎ λ yields an immediate contradiction (our own).

**Wikipedia:** [Semantic theory of truth](https://en.wikipedia.org/wiki/Semantic_theory_of_truth). It says: “Tarski's material adequacy condition, also known as Convention T, holds that an adequate definition of truth must entail, for every sentence "P" of the object language, a sentence of the following form (known as "form (T)")”

**Sources:**

- Tarski, A. (1933/1935). Der Wahrheitsbegriff in den formalisierten Sprachen. Studia Philosophica 1, 261–405.

### The BHK interpretation defines intuitionistic truth as proof transformations

**Remember:** Reading proofs of ∧ as pairs, ∨ as tagged witnesses, and → as functions makes constructive validity transparent.

*True by definition.* Rank \#3360. MSC 03A05 (Philosophical and critical aspects of logic and foundations), 03F55. arXiv math.LO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Brouwer–Heyting–Kolmogorov (BHK) interpretation defines a proof of P ∧ Q as a pair of proofs, a proof of P ∨ Q as a tagged proof of P or of Q, a proof of P → Q as a method turning any proof of P into a proof of Q, and ⊥ as having no proof.

**Problem.** Intuitionistic logic is sound for constructive proof transformations, and closed theorems satisfy the disjunction and existence properties while rejecting unrestricted excluded middle.

**How the definition helps.** Because every connective directly encodes a witness or transformation, verifying the intuitionistic axioms becomes checking elementary constructions like projections and function composition, while P ∨ ¬P requires a universal decision method (our own). Formalizing these constructions yields Kleene realizability and the Curry–Howard correspondence.

**Wikipedia:** [Brouwer–Heyting–Kolmogorov interpretation](https://en.wikipedia.org/wiki/Brouwer%E2%80%93Heyting%E2%80%93Kolmogorov_interpretation). It says: “This is specified by induction on the structure of that formula: A proof of P∧Q is a pair ⟨a,b⟩ where a is a proof of P and b is a proof of Q.”

**Sources:**

- Troelstra &amp; van Dalen, Constructivism in Mathematics (1988)

### Ramsey sentences eliminate theoretical terms with identical observations

**Remember:** Replacing theoretical predicates by existentially bound variables keeps the exact same observational consequences.

*True by definition.* Rank \#6547. MSC 03A10 (Logic in the philosophy of science), 03C85. arXiv math.LO. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Given a scientific theory Θ(O₁,…,Oₘ, T₁,…,Tₙ) written with observational terms Oᵢ and theoretical terms Tⱼ, its Ramsey sentence is the second-order sentence ∃X₁…∃Xₙ Θ(O₁,…,Oₘ, X₁,…,Xₙ) quantifying out every theoretical predicate.

**Problem.** A theory and its Ramsey sentence entail the exact same sentences in the purely observational language.

**How the definition helps.** Any model of Θ automatically witnesses the existential quantifiers via its own interpretations of Tⱼ, while any observational sentence entailed by Θ follows from the Ramsey sentence by existential elimination since the observation sentence contains no Tⱼ (our own). The subtle Newman objection later asks how much nontrivial structural content remains.

**Wikipedia:** [Ramsey sentence](https://en.wikipedia.org/wiki/Ramsey_sentence). It says: “A Ramsey sentence aims at rendering propositions containing non-observable theoretical terms (terms employed by a theoretical language) clear by substituting them with observational terms (terms employed by an observation language, also called empirical language).”

**Sources:**

- Ramsey, Theories (1929); Carnap, Philosophical Foundations of Physics (1966)

### Rigid designators make Kripke's necessity of identity immediate

**Remember:** A rigid designator picks the same object in every world, making a = b → □(a = b) follow from substitution.

*True by definition.* Rank \#6413. MSC 03A05 (Philosophical and critical aspects of logic and foundations), 03B45. arXiv math.LO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A term is a rigid designator if it designates the very same object in every possible world in which that object exists, unlike a non-rigid definite description whose referent varies across worlds.

**Problem.** If a and b are rigid designators and a = b holds in the actual world, then □(a = b) holds: true identities between rigid names are necessary.

**How the definition helps.** Because a and b denote the exact same object x in the actual world and retain x as their referent in every accessible world, x = x holds throughout all worlds (our own). Non-rigid descriptions like 'the morning star' fail because their referents can diverge in another world.

**Wikipedia:** [Rigid designator](https://en.wikipedia.org/wiki/Rigid_designator). It says: “In modal logic and the philosophy of language, a term is a rigid designator or absolute substantial term when it designates (picks out, denotes, refers to) the same thing in all possible worlds in which that thing exists.”

**Sources:**

- Kripke, Naming and Necessity (1980)

### Permutation invariance separates logical constants from empirical predicates

**Remember:** Defining a logical constant as an operation fixed by all domain bijections isolates topic-neutral logic.

*Makes the theorem clean to state or prove.* Rank \#6531. MSC 03A05 (Philosophical and critical aspects of logic and foundations), 03C95. arXiv math.LO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A logical constant of a language is a symbol whose semantic value is fixed across all interpretations; under the Tarski–Sher criterion, an operation on a domain is logical when it is invariant under every permutation of the domain.

**Problem.** Truth-functional connectives, equality, and cardinal quantifiers like ∀, ∃, and 'at least κ' are exactly the topic-neutral logical operations on sets.

**How the definition helps.** Invariance under all bijections erases every property of individual elements except identity and cardinality, so only Boolean operations, equality, and cardinal quantifiers survive (our own). Checking whether an operation is logical reduces to testing bijection equivariance.

**Wikipedia:** [Logical constant](https://en.wikipedia.org/wiki/Logical_constant). It says: “In logic, a logical constant or constant symbol of a language ℒ is a symbol that has the same semantic value under every interpretation of ℒ.”

**Sources:**

- Tarski, What are Logical Notions? (1986)

### Supervaluationism preserves classical tautologies across truth-value gaps

**Remember:** Calling a formula supertrue when it holds in every classical precisification keeps every tautology true despite gaps.

*True by definition.* Rank \#10845. MSC 03A05 (Philosophical and critical aspects of logic and foundations), 03B52. arXiv math.LO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In supervaluationism, a partial or vague valuation is extended to all its classical total completions (precisifications), and a sentence is supertrue if it is true in every precisification and superfalse if false in every one.

**Problem.** Even when atomic sentences lack a truth value, every classical tautology such as p ∨ ¬p remains supertrue, and classical consequence is preserved.

**How the definition helps.** Each precisification is an ordinary classical valuation, so every classical tautology evaluates to true in every precisification and is therefore supertrue by definition (our own). The tradeoff is that supertruth is not truth-functional: p ∨ ¬p is supertrue even when neither p nor ¬p is.

**Wikipedia:** [Supervaluationism](https://en.wikipedia.org/wiki/Supervaluationism). It says: “If, in general, something is true in all precisifications, supervaluationism describes it as "supertrue", while something false in all precisifications is described as "superfalse".”

**Sources:**

- van Fraassen, Singular Terms, Truth-Value Gaps, and Free Logic (1966)

### Hume's principle derives Peano arithmetic without Basic Law V

**Remember:** Equating \#F = \#G iff F and G are in bijection yields all of Peano arithmetic in second-order logic consistently.

*Rules out counterexamples.* Rank \#5550. MSC 03A05 (Philosophical and critical aspects of logic and foundations), 03F35. arXiv math.LO. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Hume's principle asserts in second-order logic that for any concepts F and G, the cardinal number \#F equals \#G if and only if there is a bijection between the objects falling under F and those falling under G.

**Problem.** Frege's theorem: second-order logic augmented only by Hume's principle derives all the Dedekind–Peano axioms of arithmetic, and unlike Frege's Basic Law V, it is consistent (equiconsistent with second-order arithmetic).

**How the definition helps.** Defining 0 as \#(x ≠ x) and defining n to precede m when a concept of size m loses one object to have size n builds the successor relation directly from bijections (our own). Avoiding unrestricted set extensions sidesteps Russell's paradox while preserving induction via Frege's ancestral (our own).

**Wikipedia:** [Hume's principle](https://en.wikipedia.org/wiki/Hume%27s_principle). It says: “Frege shows that HP and suitable definitions of arithmetical notions entail all axioms of what we now call second-order arithmetic.”

**Sources:**

- Frege, G. (1884). Die Grundlagen der Arithmetik (The Foundations of Arithmetic).
- Boolos, G. (1987). The consistency of Frege's Foundations of Arithmetic. In On Being and Saying, MIT Press.

### Maximal consistent sets supply satisfying truth assignments

**Remember:** A maximal consistent set decides every formula without contradiction, so membership defines a truth assignment.

*Rules out counterexamples.* Rank \#1147. MSC 03B05 (Classical propositional logic). arXiv math.LO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In classical propositional natural deduction, a set of formulas is consistent if no contradiction follows from it. It is maximal consistent if it is consistent and adding any missing formula makes it inconsistent. A maximal consistent set gives a truth assignment: a letter is true exactly when it belongs to the set.

**Problem.** Every consistent set of propositional formulas has a truth assignment that makes all its formulas true.

**How the definition helps.** Lindenbaum's lemma extends any consistent set to a maximal consistent one. The truth lemma shows that a formula is true under its assignment exactly when it belongs to the set, so all the original formulas are true. For the set {p ∨ q}, which is not maximal, the same rule makes both letters false (our own example).

**Paper or page:** [Propositional Logic: Syntax And Semantics](https://builds.openlogicproject.org/open-logic-complete.pdf). It says: “If Γ is consistent then Γ is satisfiable.”

**Sources:** none listed.

### Finite proofs make compactness follow directly from completeness

**Remember:** Because every formal derivation uses only finitely many premises, completeness forces semantic compactness.

*True by definition.* Rank \#1307. MSC 03B10 (Classical first-order logic). arXiv math.LO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A formal proof is a finite list of steps. A sentence is a proof-theoretic consequence of premises if some formal proof derives it from them. It is a semantic consequence if it is true in every model of the premises.

**Problem.** If a first-order sentence is a semantic consequence of a set of premises, it is a semantic consequence of some finite subset.

**How the definition helps.** A formal proof is finite, so it uses only finitely many premises. Completeness turns a semantic consequence into a formal proof. Soundness makes the sentence a semantic consequence of the finitely many premises that the proof uses (our own wording).

**nLab:** [compactness theorem](https://ncatlab.org/nlab/show/compactness+theorem). It says: “the essential finitude of the notion of formal proof”

**Sources:** none listed.

### Skolem functions remove existentials without losing satisfiability

**Remember:** Replacing each existential witness by a fresh function of prior universals preserves satisfiability.

*Makes the theorem clean to state or prove.* Rank \#2162. MSC 03B10 (Classical first-order logic), 03C07, 68V15. arXiv math.LO, cs.LO. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A Skolem function belongs to a sentence with all its quantifiers at the front. It names the witness for an existential variable as a function of the earlier universal variables. Each witness gets a fresh function symbol, or a fresh constant when no universal variable comes before it.

**Problem.** Every first-order sentence can be converted to a sentence with only universal quantifiers, all at the front. The new sentence uses an expanded language and is satisfiable exactly when the original is.

**How the definition helps.** The new symbols name the witnesses, so the existential quantifiers can be dropped. Given a model of the original, choose a witness for each tuple of earlier values to interpret the symbols (our own proof). A model of the new sentence supplies witnesses by evaluating the added symbols.

**Wikipedia:** [Skolem normal form](https://en.wikipedia.org/wiki/Skolem_normal_form). It says: “it is satisfiable if and only if the original one is satisfiable.”

**Sources:** none listed.

### Hoare triples turn loop verification into finding one loop invariant

**Remember:** Packaging precondition, code, and postcondition as {P} C {Q} reduces while-loop correctness to one invariant.

*Makes the theorem clean to state or prove.* Rank \#1965. MSC 03B70 (Logic in computer science), 68Q60. arXiv cs.LO, cs.PL. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Hoare triple {P} C {Q} asserts partial correctness: if precondition P holds before executing program C and C terminates, then postcondition Q holds afterward.

**Problem.** Hoare logic is sound and relatively complete (Cook's theorem) for imperative programs, reducing verification of an arbitrary while-loop to proving one invariant I preserved by the loop body.

**How the definition helps.** The while rule checks only a single iteration ({I ∧ B} C {I}) and deduces {I} while B do C {I ∧ ¬B} by mathematical induction on iteration count (our own). Relative completeness isolates program structure from the arithmetic oracle needed for implications between assertions.

**Wikipedia:** [Hoare logic](https://en.wikipedia.org/wiki/Hoare_logic). It says: “The central feature of Hoare logic is the Hoare triple. A triple describes how the execution of a piece of code changes the state of the computation.”

**Sources:**

- Hoare, An Axiomatic Basis for Computer Programming (1969)

### Fixed-point combinators make general recursion definable from pure λ-terms

**Remember:** Defining Y = λf.(λx. f (x x))(λx. f (x x)) yields Y f = f (Y f) in two β-steps, giving recursion without primitives.

*True by definition.* Rank \#1830. MSC 03B40 (Combinatory logic and lambda calculus), 03D20. arXiv math.LO, cs.PL. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A fixed-point combinator in untyped λ-calculus is a closed term Y such that Y f β-converts to f (Y f) for every term f; Curry's canonical witness is Y = λf. (λx. f (x x)) (λx. f (x x)).

**Problem.** Every λ-term has a fixed point, so arbitrary recursive definitions and all partial computable functions are representable in the pure untyped λ-calculus.

**How the definition helps.** Applying Y to f substitutes f into (λx. f (x x))(λx. f (x x)), whose self-application immediately reproduces f applied to the same self-application (our own). Any recursive equation g = F g is therefore solved explicitly by setting g = Y F.

**Wikipedia:** [Fixed-point combinator](https://en.wikipedia.org/wiki/Fixed-point_combinator). It says: “Formally, if fix is a fixed-point combinator and the function f has one or more fixed points, then fix f is one of these fixed points, i.e., fix f =f (fix f).”

**Sources:**

- Barendregt, The Lambda Calculus: Its Syntax and Semantics (1984)

### Post's five maximal clones give a finite test for functional completeness

**Remember:** A Boolean connective set generates all truth tables iff it escapes all five closed clones: T₀, T₁, M, D, and L.

*Makes the theorem clean to state or prove.* Rank \#2901. MSC 03B05 (Classical propositional logic), 06E30, 94C11. arXiv math.LO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A clone on {0, 1} is a set of Boolean functions containing all projections and closed under composition; Post's five maximal proper clones are the 0-preserving, 1-preserving, monotone, self-dual, and affine (mod-2 linear) functions.

**Problem.** Post's functional completeness theorem: a set of propositional connectives expresses every Boolean function if and only if it is not contained in any of those five clones.

**How the definition helps.** Because the five maximal clones are closed under composition, a set inside one of them can never leave it; conversely, escaping all five provides explicit witnesses to build constants, negation, and conjunction (our own). Checking five simple algebraic invariants replaces searching infinitely many formulas.

**Wikipedia:** [Post's lattice](https://en.wikipedia.org/wiki/Post%27s_lattice), [Functional completeness](https://en.wikipedia.org/wiki/Functional_completeness). It says: “As a special case, the lattice implies Post's functional completeness theorem: any set of Boolean operations is functionally complete if and only if it is not a subset of either the monotone, affine, self-dual, truth-preserving, or false-preserving functions.”

**Sources:**

- Post, The Two-Valued Iterative Systems of Mathematical Logic (1941)

### The canonical Kripke model makes modal completeness immediate

**Remember:** Taking maximal K-consistent sets as worlds with w R v when {A : □A ∈ w} ⊆ v proves K complete in one stroke.

*True by definition.* Rank \#2313. MSC 03B45 (Modal logic (including the logic of norms)). arXiv math.LO, cs.LO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The canonical model of K has the maximal K-consistent sets of formulas as worlds. World w sees v when v contains every A with □A in w, and an atom holds at w when w contains it.

**Problem.** Completeness: every formula valid in all Kripke frames is provable in K, the smallest normal modal logic.

**How the definition helps.** The canonical truth lemma shows that a formula holds at a world exactly when the world contains it. If K does not prove φ, Lindenbaum’s lemma extends {¬φ} to a maximal K-consistent set, and φ fails at that world (our own argument).

**Wikipedia:** [Kripke semantics](https://en.wikipedia.org/wiki/Kripke_semantics). It says: “The main application of canonical models are completeness proofs. Properties of the canonical model of K immediately imply completeness of K with respect to the class of all Kripke frames.”

**Sources:**

- [D. Makinson, On some completeness theorems in modal logic, Zeitschrift für mathematische Logik und Grundlagen der Mathematik 12 (1966) 379–384](https://doi.org/10.1002/malq.19660120131)
- [Kripke, S. A. (1963). Semantical analysis of modal logic I. Normal modal propositional calculi. Zeitschrift für mathematische Logik und Grundlagen der Mathematik 9, 67–96.](https://doi.org/10.1002/malq.19630090502)

### Monotonic Kripke frames make intuitionistic countermodels effortless

**Remember:** Requiring atomic truth to persist upward along a preorder makes intuitionistic soundness and non-classical models easy.

*True by definition.* Rank \#3294. MSC 03B20 (Subsystems of classical logic (including intuitionistic logic)), 03B45. arXiv math.LO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** An intuitionistic Kripke model is a preordered set of worlds (W, ≤) where atomic truth is hereditary (if w ⊨ p and w ≤ v then v ⊨ p) and w ⊨ A → B means every v ≥ w with v ⊨ A satisfies v ⊨ B.

**Problem.** Intuitionistic propositional logic is sound and complete for preordered Kripke frames, and a two-world chain immediately refutes p ∨ ¬p.

**How the definition helps.** Persistence of atoms extends by structural induction to all formulas, directly validating intuitionistic axioms while letting a world where p fails today but holds tomorrow falsify both p and ¬p (our own). Completeness follows from taking prime theories as worlds.

**Wikipedia:** [Kripke semantics](https://en.wikipedia.org/wiki/Kripke_semantics). It says: “Kripke semantics for intuitionistic logic follows the same principles as the semantics of modal logic, but it uses a different definition of satisfaction.”

**Sources:**

- Kripke, Semantical Analysis of Intuitionistic Logic I (1965)

### Linear temporal logic with Until captures first-order order on (ℕ, &lt;)

**Remember:** Adding Next and binary Until over linear timelines captures all first-order order properties and compiles to Büchi automata.

*Makes the theorem clean to state or prove.* Rank \#3303. MSC 03B44 (Temporal logic), 68Q60. arXiv cs.LO, math.LO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Linear temporal logic (LTL) extends propositional logic over infinite state sequences with the unary Next operator Xφ and binary Until operator φ U ψ (meaning ψ holds at some future step and φ holds at every step until then).

**Problem.** Kamp's theorem shows LTL has the exact expressive power of first-order logic over (ℕ, &lt;), and every LTL formula compiles to an equivalent Büchi automaton for PSPACE model checking.

**How the definition helps.** The binary Until operator encodes both safety (always) and liveness (eventually) while keeping quantifier nesting flat; standard tableaux turn subformula obligations into Büchi automaton states (our own). Kamp's separation theorem supplies the hard converse.

**Wikipedia:** [Linear temporal logic](https://en.wikipedia.org/wiki/Linear_temporal_logic). It says: “In LTL, one can encode formulae about the future of paths, e.g., a condition will eventually be true, a condition will be true until another fact becomes true, etc.”

**Sources:**

- Pnueli, The Temporal Logic of Programs (1977)

### Dutch book coherence forces fair betting odds to obey probability axioms

**Remember:** Defining coherent degrees of belief by immunity to sure-loss bet books forces them to be probability measures.

*Rules out counterexamples.* Rank \#3835. MSC 03B48 (Probability and inductive logic), 60A05, 62A01. arXiv math.LO, math.PR. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A set of betting quotients assigning price q(A) to a unit payoff on event A is coherent if no finite combination of fair bets (a Dutch book) guarantees a strict net loss in every possible outcome.

**Problem.** Ramsey–de Finetti Dutch book theorem: a credence function on an algebra of events is coherent if and only if it satisfies the axioms of finite additive probability.

**How the definition helps.** Any violation of non-negativity, normalization, or finite additivity explicitly writes down a finite linear combination of bets with strictly negative payoff in every state (our own). Conversely, linearity of expectation guarantees that a probability measure has zero expected net loss on every fair book, barring sure loss.

**Wikipedia:** [Dutch book arguments](https://en.wikipedia.org/wiki/Dutch_book_arguments). It says: “A Dutch book, sometimes also called a money pump, is a set of bets that ensures a guaranteed loss, i.e., the gambler will lose money no matter what happens. A set of bets is called coherent if it cannot result in a Dutch book.”

**Sources:**

- de Finetti, Foresight: Its Logical Laws, Its Subjective Sources (1937)

### Discharging an assumption makes the deduction theorem one rule

**Remember:** Implication introduction discharges temporary assumption A from a proof of B, making the deduction theorem one rule.

*True by definition.* Rank \#3215. MSC 03B05 (Classical propositional logic). arXiv math.LO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** In natural deduction, the implication introduction rule turns a proof of B from a temporary assumption A into a proof of A → B. The rule discharges A, so the new proof no longer depends on A. The proof of B may leave A unused.

**Problem.** In natural deduction, B is provable from given premises and A exactly when A → B is provable from the premises alone.

**How the definition helps.** The introduction rule gives the forward direction in one step, and for the reverse, A and A → B give B (our own step). In a Hilbert proof system the same theorem needs an induction on the proof of B.

**nLab:** [deduction theorem](https://ncatlab.org/nlab/show/deduction+theorem). It says: “it is the introduction rule for the implication/function type in natural deduction.”

**Paper or page:** [First Order Logic: Axiomatic Deduction](https://builds.openlogicproject.org/open-logic-complete.pdf). It says: “Γ ∪ {A} ⊢ B if and only if Γ ⊢ A → B.”

**Sources:** none listed.

### Tarski's consequence operator makes compactness and Lindenbaum syntax-free

**Remember:** Axiomatizing deduction as an extensive, monotone, idempotent closure operator makes abstract logic metatheorems uniform.

*Makes the theorem clean to state or prove.* Rank \#2616. MSC 03B22 (Abstract deductive systems), 03G27. arXiv math.LO. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** An abstract deductive system is a set of formulas equipped with a Tarski consequence (closure) operator Cn satisfying X ⊆ Cn(X), X ⊆ Y ⇒ Cn(X) ⊆ Cn(Y), and Cn(Cn(X)) = Cn(X); it is finitary when Cn(X) is the union of Cn(F) over finite F ⊆ X.

**Problem.** In any finitary Tarski deductive system, consistent theories extend to maximally consistent theories (abstract Lindenbaum lemma) and closed theories form an algebraic lattice.

**How the definition helps.** Finitariness ensures a union of a chain of consistent sets stays consistent, so Zorn's lemma gives maximal consistent extensions without inspecting any connectives or rules (our own). Concrete proof calculi enter only to show their derivability operator satisfies the closure axioms.

**Wikipedia:** [Closure operator](https://en.wikipedia.org/wiki/Closure_operator). It says: “Closure operators are determined by their closed sets, i.e., by the sets of the form cl(X), since the closure cl(X) of a set X is the smallest closed set containing X.”

**Sources:**

- Tarski, On Some Fundamental Concepts of Metamathematics (1930)

### Simple types stratify higher-order logic to block Russell's paradox

**Remember:** Assigning individuals and predicates finite types makes self-application ill-typed while keeping full induction.

*Rules out counterexamples.* Rank \#1951. MSC 03B16 (Higher-order logic), 03B38. arXiv math.LO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Simple higher-order logic stratifies variables and predicates into finite types built from base types of individuals and propositions, permitting a predicate of type (τ → o) to apply only to arguments of strictly matching type τ.

**Problem.** Church's simple theory of types rules out Russell's self-membership paradox x ∈ x by syntax alone while cleanly formalizing higher-order mathematical induction and comprehension.

**How the definition helps.** Self-application P(P) requires a type τ to equal τ → o, which has no finite solution, so the paradoxical formula cannot even be written (our own). Unlike untyped comprehension, standard models in set theory exist straightforwardly by iterating power sets.

**Wikipedia:** [Higher-order logic](https://en.wikipedia.org/wiki/Higher-order_logic). It says: “The term "higher-order logic" is commonly used to mean higher-order simple predicate logic.”

**Sources:**

- Church, A Formulation of the Simple Theory of Types (1940)

### Filtrations through subformulas give modal logic K finite models

**Remember:** Merging worlds that agree on a formula's subformulas shrinks any Kripke model to ≤ 2ⁿ worlds, giving K the FMP.

*True by definition.* Rank \#4644. MSC 03B45 (Modal logic (including the logic of norms)). arXiv math.LO, cs.LO. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A filtration of a Kripke model through a finite set Γ of formulas, closed under subformulas, merges worlds that agree on every formula in Γ. It keeps the truth values of atoms in Γ, and class C sees class D whenever a world in C sees a world in D. Class C may see class D only if A holds throughout D whenever □A in Γ holds throughout C.

**Problem.** The basic modal logic K has the finite model property: every satisfiable formula has a finite model. The same holds for S5, the logic of models whose accessibility relation is an equivalence relation.

**How the definition helps.** The filtration lemma keeps the truth of every formula in Γ, and a formula with n subformulas gives at most 2ⁿ classes (our own count). For K the induced edges alone form a filtration. For S5 the equivalence closure of the induced edges is also a filtration (our own argument). Each □A in Γ keeps its truth value along every induced edge, and reflexivity then gives A.

**Paper or page:** [Open Logic Project: Normal Modal Logic: Filtrations](https://builds.openlogicproject.org/open-logic-complete.pdf), [Open Logic Project: Normal Modal Logic: Filtrations](https://builds.openlogicproject.org/open-logic-complete.pdf), [Open Logic Project: Normal Modal Logic: Filtrations](https://builds.openlogicproject.org/open-logic-complete.pdf), [Open Logic Project: Normal Modal Logic: Filtrations](https://builds.openlogicproject.org/open-logic-complete.pdf). It says: “If M\* is a filtration of M through Γ, then for every A ∈ Γ and w ∈ W, we have M, w ⊩ A if and only if M\*, \[w\] ⊩ A.”

**Sources:**

- [The Open Logic Project, The Open Logic Text (complete build)](https://builds.openlogicproject.org/open-logic-complete.pdf)

### Łukasiewicz truncated implication equates many-valued logic to MV-algebras

**Remember:** Defining x → y = min(1, 1 − x + y) on \[0, 1\] makes infinite-valued tautologies match Chang's MV-algebra identities.

*True by definition.* Rank \#3371. MSC 03B50 (Many-valued logic), 06D35. arXiv math.LO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Infinite-valued Łukasiewicz logic takes truth values in \[0, 1\] with negation ¬x = 1 − x and truncated linear implication x → y = min(1, 1 − x + y), with 1 as the designated truth value.

**Problem.** Chang's completeness theorem: a formula is provable in infinite-valued Łukasiewicz logic if and only if it evaluates to 1 for all assignments in \[0, 1\], equivalently in every MV-algebra.

**How the definition helps.** Because x → y is continuous and piecewise linear, logical consequence corresponds to identities in MV-algebras (unit intervals of lattice-ordered abelian groups), reducing completeness to linearly ordered MV-chains and the real unit interval (our own).

**Wikipedia:** [Łukasiewicz logic](https://en.wikipedia.org/wiki/%C5%81ukasiewicz_logic). It says: “It was originally defined in the early 20th century by Jan Łukasiewicz as a three-valued modal logic; it was later generalized to n-valued (for all finite integers n) as well as infinitely-many-valued (ℵ0-valued) variants, both propositional and first order.”

**Sources:**

- Chang, Algebraic Analysis of Many-Valued Logics (1958)

### Unit propagation turns CNF backtracking into a complete SAT solver

**Remember:** Forcing single-literal clauses immediately inside CNF backtracking makes DPLL sound, complete, and polynomial-space.

*True by definition.* Rank \#4444. MSC 03B35 (Mechanization of proofs and logical operations), 68T20. arXiv cs.LO, math.LO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The DPLL algorithm decides CNF satisfiability by recursively branching on an unassigned variable while eagerly applying unit propagation (fixing any literal that stands alone in a clause) and pure-literal elimination.

**Problem.** DPLL is a sound and complete decision procedure for propositional CNF-SAT running in polynomial space, forming the backbone of modern CDCL SAT solvers.

**How the definition helps.** Because CNF is a conjunction of disjunctions, a singleton clause leaves only one possible truth value for its literal, pruning whole subtrees immediately without losing any satisfying assignment (our own). Backtracking reuses space linearly in the number of variables.

**Wikipedia:** [DPLL algorithm](https://en.wikipedia.org/wiki/DPLL_algorithm). It says: “In logic and computer science, the Davis–Putnam–Logemann–Loveland (DPLL) algorithm is a complete, backtracking-based search algorithm for deciding the satisfiability of propositional logic formulae in conjunctive normal form, i.e. for solving the CNF-SAT problem.”

**Sources:**

- Davis, Logemann &amp; Loveland, A Machine Program for Theorem-Proving (1962)

### Paired path-temporal operators give CTL linear-time model checking

**Remember:** Forcing every path quantifier (A, E) to pair immediately with one temporal operator keeps CTL model checking linear.

*Rules out counterexamples.* Rank \#5364. MSC 03B44 (Temporal logic), 68Q60. arXiv cs.LO, math.LO. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Computation tree logic (CTL) is a branching-time temporal logic over Kripke state trees in which every temporal operator (X, F, G, U) must be immediately preceded by a path quantifier (A for all paths, E for some path).

**Problem.** Checking whether a finite Kripke transition system satisfies a CTL formula runs in time linear in the product of the model size and formula length.

**How the definition helps.** Because path quantifiers cannot nest arbitrarily around Boolean combinations of path formulas, each CTL connective reduces to a monotone fixed-point operator on state subsets evaluated bottom-up over subformulas (our own). Lifting this restriction to CTL\* jumps complexity to PSPACE-complete.

**Wikipedia:** [Computation tree logic](https://en.wikipedia.org/wiki/Computation_tree_logic). It says: “Computation tree logic (CTL) is a branching-time logic, meaning that its model of time is a tree-like structure in which the future is not determined; there are different paths in the future, any one of which might be an actual path that is realized.”

**Sources:**

- Clarke &amp; Emerson, Design and Synthesis of Synchronization Skeletons (1981)

### Valuations as points of a compact product give compactness

**Remember:** Viewing valuations as points of {0, 1}<sup>V</sup> turns propositional compactness into Tychonoff's theorem.

*True by definition.* Rank \#4273. MSC 03B05 (Classical propositional logic), 54B10. arXiv math.LO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The valuation space is the product of two-point discrete spaces, one for each propositional variable. A valuation is a point of this space: its coordinates are the truth values of the variables.

**Problem.** A set of propositional formulas has a satisfying valuation if every finite subset has one.

**How the definition helps.** Tychonoff's theorem makes the valuation space compact. The valuations that satisfy one formula form a closed set, because the formula uses only finitely many variables (our own argument). Finite satisfiability says that every finite family of these closed sets meets, so by compactness they all share a point, which satisfies every formula.

**Wikipedia:** [Compactness theorem](https://en.wikipedia.org/wiki/Compactness_theorem). It says: “The compactness theorem for the propositional calculus is a consequence of Tychonoff's theorem”

**Sources:** none listed.

### Equivalence partitions make epistemic S5 knowledge truthful and introspective

**Remember:** Modeling an agent's uncertainty by an equivalence relation makes truth and positive/negative introspection automatic.

*True by definition.* Rank \#6256. MSC 03B42 (Logics of knowledge and belief (including belief change)), 03B45. arXiv math.LO, cs.LO. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In epistemic modal logic, each agent i has an indistinguishability equivalence relation ∼ᵢ on possible worlds, and agent i knows φ at world w (w ⊨ Kᵢ φ) when φ holds at every world v with w ∼ᵢ v.

**Problem.** Partition semantics is sound and complete for multi-agent epistemic logic S5, validating veracity (Kᵢ φ → φ), positive introspection (Kᵢ φ → Kᵢ Kᵢ φ), and negative introspection (¬Kᵢ φ → Kᵢ ¬Kᵢ φ).

**How the definition helps.** Reflexivity of ∼ᵢ immediately gives veracity, transitivity gives positive introspection, and Euclidean symmetry gives negative introspection (our own). Common knowledge then arises cleanly as truth across the transitive union of all agents' partitions.

**Wikipedia:** [Epistemic modal logic](https://en.wikipedia.org/wiki/Epistemic_modal_logic). It says: “Epistemic modal logic is a subfield of modal logic that is concerned with reasoning about knowledge.”

**Sources:**

- Fagin, Halpern, Moses &amp; Vardi, Reasoning About Knowledge (1995)

### Belnap's four truth values isolate contradictions without explosion

**Remember:** Using subsets of {T, F} as four truth values (True, False, Both, Neither) contains contradictions without explosion.

*Rules out counterexamples.* Rank \#3505. MSC 03B53 (Paraconsistent logics), 03B50. arXiv math.LO, cs.LO. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Belnap's four-valued logic (FDE) assigns each proposition a subset of {True, False}—representing True, False, Both (overdetermined), or Neither (underdetermined)—with truth and both designated.

**Problem.** Belnap's logic is paraconsistent: a local contradiction A ∧ ¬A (value Both) does not entail an unrelated false statement B, blocking the principle of explosion.

**How the definition helps.** Setting A to Both makes both A and ¬A designated while B remains False, directly giving a finite countermodel to (A ∧ ¬A) ⊢ B (our own). Meanwhile, the four values form a bilattice ordering both truth and information cleanly.

**Wikipedia:** [Four-valued logic](https://en.wikipedia.org/wiki/Four-valued_logic), [Paraconsistent logic](https://en.wikipedia.org/wiki/Paraconsistent_logic). It says: “Belnap proposed a four-valued logic as a means of containing contradiction.”

**Sources:**

- Belnap, A Useful Four-Valued Logic (1977)

### Minimal logic drops explosion so negation is plain implication to ⊥

**Remember:** Treating ⊥ as an ordinary proposition without ex falso makes replacing ⊥ by any A preserve every minimal proof.

*True by definition.* Rank \#8122. MSC 03B20 (Subsystems of classical logic (including intuitionistic logic)), 03B53. arXiv math.LO. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Minimal logic is the subsystem of intuitionistic logic that keeps all positive rules and defines ¬φ as φ → ⊥, but omits the principle of explosion (⊥ → ψ).

**Problem.** Every proof in minimal logic remains valid when ⊥ is uniformly substituted by any formula A, yielding Friedman's A-translation and direct embeddings of intuitionistic and classical logic.

**How the definition helps.** Because no rule singles out ⊥, ⊥ behaves like an uninterpreted propositional variable, so substituting A for ⊥ turns any minimal proof into a valid minimal proof at once (our own). In particular, minimal logic is automatically paraconsistent.

**Wikipedia:** [Minimal logic](https://en.wikipedia.org/wiki/Minimal_logic). It says: “It is a paraconsistent logic weaker than intuitionistic logic that rejects the principle of explosion (ex falso quodlibet), according to which any statement can be proven from a contradiction, as well as the law of the excluded middle.”

**Sources:**

- Johansson, Der Minimalkalkül (1937)

### Prime theories as worlds make canonical intuitionistic models split ∨

**Remember:** Ordering consistent, disjunction-splitting theories by ⊆ builds a Kripke model complete for intuitionistic logic.

*Rules out counterexamples.* Rank \#9303. MSC 03B20 (Subsystems of classical logic (including intuitionistic logic)), 03F55. arXiv math.LO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A prime theory is a consistent set of formulas that contains everything it proves, and contains B or C whenever it contains B ∨ C. The canonical Kripke model takes these theories as worlds, ordered by inclusion, with an atom true at a world exactly when the world contains it.

**Problem.** Truth lemma: in the canonical Kripke model, a formula is true at a world exactly when the world contains it. So intuitionistic logic is complete: if Γ does not prove A, some world makes Γ true and A false.

**How the definition helps.** Primeness is exactly the disjunction step of the truth lemma, since a Kripke disjunction needs a true disjunct (our own argument). The prime extension lemma gives the implication step and extends Γ to a prime world that omits A. A closed theory generated by p ∨ q contains neither disjunct, so it could not serve as a world.

**Paper or page:** [Open Logic Project: Intuitionistic Logic: Soundness Completeness](https://builds.openlogicproject.org/open-logic-complete.pdf), [Open Logic Project: Intuitionistic Logic: Soundness Completeness](https://builds.openlogicproject.org/open-logic-complete.pdf). It says: “If Γ ⊬ A, there is a Γ\* ⊇ Γ such that Γ\* is prime and Γ\* ⊬ A.”

**Sources:**

- [The Open Logic Project, The Open Logic Text (complete build)](https://builds.openlogicproject.org/open-logic-complete.pdf)

### Church numerals turn arithmetic into composing function iterations

**Remember:** Representing n as λf x. fⁿ(x) makes addition and multiplication simple compositions of iterates.

*True by definition.* Rank \#3604. MSC 03B40 (Combinatory logic and lambda calculus), 68N18. arXiv cs.LO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Church numeral for n is λf x. f(f(⋯(f x))), the function that applies f to x n times.

**Problem.** For Church numerals m and n, the term λf x. m f (n f x) represents their sum. The term λf x. m (n f) x represents their product.

**How the definition helps.** Church numerals already contain the iteration that arithmetic needs. The sum applies f n times and then m more times, and the product repeats the n-fold iterate m times (our own).

**Wikipedia:** [Mogensen–Scott encoding](https://en.wikipedia.org/wiki/Mogensen%E2%80%93Scott_encoding), [Church encoding](https://en.wikipedia.org/wiki/Church_encoding). It says: “Church numerals, on the other hand, already embody the primitive recursion and perform the folding / looping on their own”

**Paper or page:** [Open Logic Project: Lambda Calculus: Lambda Definability](https://builds.openlogicproject.org/open-logic-complete.pdf). It says: “Multiplication is lambda definable by the term Mult ≡ λab. λfx. a (b f) x”

**Sources:** none listed.

### Free logic separates naming from existence to allow empty terms and domains

**Remember:** Guarding quantifier instantiation with an existence predicate E!t keeps first-order rules sound with empty terms.

*Rules out counterexamples.* Rank \#7784. MSC 03B60 (Other nonclassical logic), 03B10. arXiv math.LO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Free logic weakens classical first-order logic by allowing singular terms that denote no object (and in inclusive free logic, empty domains), replacing ∀x φ(x) → φ(t) with (∀x φ(x) ∧ E!t) → φ(t).

**Problem.** Free logic eliminates existential import from singular terms so that ∀x (x = x) no longer entails ∃x (x = x) or ∃x (x = t) for non-denoting names like 'Pegasus' or undefined partial functions 1/0.

**How the definition helps.** Making existence explicit via E!t stops universal instantiation from smuggling nonexistent referents into the quantifier domain (our own). This directly accommodates partial functions in mathematics and computer science.

**Wikipedia:** [Free logic](https://en.wikipedia.org/wiki/Free_logic). It says: “A free logic is a logic with fewer existential presuppositions than classical logic. Free logics may allow for terms that do not denote any object. Free logics may also allow models that have an empty domain.”

**Sources:**

- Lambert, Free Logic: Selected Essays (2003)

### Nonempty domains keep the classical quantifier laws valid

**Remember:** Requiring every first-order structure to have a nonempty domain keeps ∀x φ(x) → ∃x φ(x) universally valid.

*Rules out counterexamples.* Rank \#4215. MSC 03B10 (Classical first-order logic), 03B60. arXiv math.LO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** In standard first-order semantics, every structure has a domain D with at least one element, and individual variables range over D.

**Problem.** With nonempty domains, ∀x φ → ∃x φ and ∃x (x = x) are valid. If x is not free in ψ, then (∀x φ) ∧ ψ is equivalent to ∀x (φ ∧ ψ).

**How the definition helps.** Any element of D witnesses x = x and turns a universal truth into an existential witness (our own argument). A ψ without free x has one truth value at every choice of x, and some choice exists. In an empty domain the first two laws fail, and a false ψ breaks the third.

**Wikipedia:** [Empty domain](https://en.wikipedia.org/wiki/Empty_domain), [Free logic](https://en.wikipedia.org/wiki/Free_logic), [Prenex normal form](https://en.wikipedia.org/wiki/Prenex_normal_form). It says: “In traditional and classical logic, domains are restrictedly non-empty in order that certain theorems be valid.”

**Sources:**

- [Quine, W. V. (1951). Mathematical Logic, revised edition. Harvard University Press.](https://doi.org/10.4159/9780674042469)
- [Hailperin, T. (1957). A theory of restricted quantification I. Journal of Symbolic Logic 22, 19–35.](https://doi.org/10.2307/2964055)

### Tarski defines satisfaction for all formulas to handle free variables

**Remember:** Defining satisfaction recursively on variable assignments handles quantifiers and yields sentence truth.

*Makes the theorem clean to state or prove.* Rank \#1763. MSC 03C07 (Basic properties of first-order languages and structures). arXiv math.LO. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Satisfaction is a relation between formulas and assignments, which give an object to each variable. It is defined by recursion on the formula: for example, an assignment satisfies ∀x φ when every reassignment of x satisfies φ. A sentence is true when every assignment satisfies it.

**Problem.** Truth for a first-order language with quantifiers has a recursive definition that satisfies Convention T. That is, each sentence is true exactly when what it asserts holds under the interpretation.

**How the definition helps.** Removing a quantifier leaves a formula with a free variable, and assignments give that formula a value, so the recursion goes through. Induction on sentences then matches each sentence’s truth condition with what it asserts (our own argument).

**Wikipedia:** [Semantic theory of truth](https://en.wikipedia.org/wiki/Semantic_theory_of_truth). It says: “Removing a quantifier from a sentence can produce a free variable, which is not a sentence and thus cannot have a truth value.”

**Sources:** none listed.

### Henkin witness constants turn any consistent theory into a term model

**Remember:** Adding a constant c\_φ with axiom ∃x φ(x) → φ(c\_φ) makes a maximal consistent theory directly its own model.

*True by definition.* Rank \#1056. MSC 03C30 (Other model constructions), 03B10. arXiv math.LO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Henkin theory in an expanded language contains, for every formula φ(x) with one free variable, a witness constant c\_φ together with the Henkin axiom ∃x φ(x) → φ(c\_φ).

**Problem.** Gödel's completeness theorem (Henkin's proof): every consistent first-order theory has a model of cardinality at most the size of the language.

**How the definition helps.** Adjoining witness constants preserves consistency and extends to a maximally consistent Henkin theory T\*, on whose quotient set of closed terms truth of every formula matches membership in T\* by structural induction (our own). Existentials hold on the nose because c\_φ sits right in the term domain.

**Wikipedia:** [Gödel's completeness theorem](https://en.wikipedia.org/wiki/G%C3%B6del%27s_completeness_theorem). It says: “The completeness theorem applies to any first-order theory: If T is such a theory, and φ is a sentence (in the same language) and every model of T is a model of φ, then there is a (first-order) proof of φ using the statements of T as axioms.”

**Sources:**

- Henkin, The Completeness of the First-Order Functional Calculus (1949)

### Back-and-forth families turn countable enumerations into isomorphisms

**Remember:** Finite partial isomorphisms extendable to any element on either side stitch countable models together.

*True by definition.* Rank \#2048. MSC 03C07 (Basic properties of first-order languages and structures). arXiv math.LO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A back-and-forth family is a nonempty set of bijections between finite subsets of two structures, each preserving and reflecting all basic formulas. Every map in the family extends, inside the family, to include any chosen object on either side.

**Problem.** Two countable structures with such a family are isomorphic.

**How the definition helps.** The two extension rules let one build an isomorphism one object at a time (our own construction). Alternate between enumerations of the two structures, extending the current map to include the next object. The union is a bijection, and it respects each basic fact because that fact involves only finitely many objects.

**Paper or page:** [Model Theory: Basics](https://builds.openlogicproject.org/open-logic-complete.pdf). It says: “If M ≅ₚ N and M and N are enumerable, then M ≅ N.”

**Sources:** none listed.

### Elementary chains preserve first-order truth at their union

**Remember:** When each stage is elementary in every later one, witnesses in the union pull back, keeping every stage elementary.

*Rules out counterexamples.* Rank \#1910. MSC 03C07 (Basic properties of first-order languages and structures). arXiv math.LO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A substructure is elementary if it agrees with the larger structure on all first-order formulas with parameters from the substructure. A chain of structures is elementary when each stage is an elementary substructure of every later stage.

**Problem.** In an elementary chain, every stage is an elementary substructure of the union.

**How the definition helps.** Induction on formulas shows that each stage agrees with the union (our own argument). For an existential formula, any witness in the union lies in some later stage, and elementarity carries the truth back. Our own counterexample is the ordinary chain of initial segments {0, …, n} of ℕ, whose stages have greatest elements while the union does not.

**nLab:** [elementary embedding](https://ncatlab.org/nlab/show/elementary+embedding). It says: “it is an injection f: M → N such that for any first-order formula φ written in the language of σ”

**Sources:**

- [Alfred Tarski and Robert L. Vaught, Arithmetical extensions of relational systems (1957), Theorem 1.9](https://www.numdam.org/item/CM_1956-1958__13__81_0/)

### The Tarski–Vaught test checks elementarity using only witnesses

**Remember:** A substructure N ⊆ M is elementary once every M-satisfiable formula over N already has a witness in N.

*Makes the theorem clean to state or prove.* Rank \#3537. MSC 03C07 (Basic properties of first-order languages and structures). arXiv math.LO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A substructure N of M passes the Tarski–Vaught test if, whenever a formula with parameters from N has a solution in M, some solution lies in N. Truth is always checked in M.

**Problem.** A substructure N of M is elementary exactly when it passes the Tarski–Vaught test. Elementary means that N and M agree on every formula with parameters from N.

**How the definition helps.** The test supplies the existential step in an induction on formulas that compares truth in N and in M (our own proof). Atomic formulas agree by restriction, and connectives keep agreement. Conversely, an elementary N inherits every true existence statement, and its witness also works in M.

**Wikipedia:** [Elementary equivalence](https://en.wikipedia.org/wiki/Elementary_equivalence). It says: “A substructure N of M is elementary if and only if it passes the Tarski–Vaught test”

**Sources:**

- [Alfred Tarski and Robert L. Vaught, Arithmetical extensions of relational systems (1957), Theorem 1.10](https://www.numdam.org/item/CM_1956-1958__13__81_0/)

### Negative facts make atomic diagrams characterize embeddings

**Remember:** Naming every element and listing true and negated false atoms forces any diagram model to embed the structure.

*Rules out counterexamples.* Rank \#5662. MSC 03C07 (Basic properties of first-order languages and structures). arXiv math.LO. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** In a language with equality, the atomic diagram of a structure gives each object its own name. It lists every true atomic statement about the named terms and the negation of every false one.

**Problem.** A structure with these names satisfies the atomic diagram exactly when interpreting the names gives an embedding. An embedding preserves and reflects the basic facts.

**How the definition helps.** The negative facts keep distinct names on distinct objects and keep false relations false, so the map reflects basic facts. The positive facts make it preserve functions, constants and true relations. Our own counterexample uses equality alone: mapping two objects to one preserves every true equation but is not an embedding.

**nLab:** [diagram of a first-order structure](https://ncatlab.org/nlab/show/diagram+of+a+first-order+structure). It says: “into which M embeds as a substructure and elementary substructure, respectively.”

**Sources:** none listed.

### Model-relative countability dissolves Skolem's paradox

**Remember:** A set is countable in a model M only when M itself contains an injection from it into M's natural numbers.

*True by definition.* Rank \#4544. MSC 03C62 (Models of arithmetic and set theory), 03C15. arXiv math.LO. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A model M regards a set a as countable if M contains an injection from a into M’s own natural numbers.

**Problem.** If ZFC has a model, then by the Löwenheim–Skolem theorem it has a countable model. That model contains sets that it calls uncountable, and this is no contradiction.

**How the definition helps.** The definition asks for an injection that lies in M, and a countable M can lack one even when one exists outside. Downward Löwenheim–Skolem gives a countable model of ZFC, where some set a is uncountable in M’s sense (our own explanation). Seen from outside, a has only countably many members, but no injection that shows this lies in M.

**Wikipedia:** [Skolem's paradox](https://en.wikipedia.org/wiki/Skolem%27s_paradox). It says: “He explained that the countability of a set is not absolute, but relative to the model in which the cardinality is measured.”

**Sources:** none listed.

### Defining computability via Turing machines makes unsolvability provable

**Remember:** Fixing a computable function as one computed by a Turing machine turns unsolvability into a provable theorem.

*Makes the theorem clean to state or prove.* Rank \#276. MSC 03D10 (Turing machines and related notions), 03D35, 03B10. arXiv math.LO, cs.LO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A numerical function is computable if some Turing machine halts with its value on every input in its domain and diverges elsewhere. For a decision problem, the function returns 1 for yes and 0 for no on every input.

**Problem.** Hilbert's Entscheidungsproblem has a negative answer: no effective method decides whether a first-order formula is valid.

**How the definition helps.** Coding formulas gives validity a yes-or-no function, so undecidability says that no machine computes that function (our own formulation). Church’s theorem establishes this for first-order validity. The Church–Turing thesis connects the machine definition to the informal idea of an effective method.

**Wikipedia:** [Church–Turing thesis](https://en.wikipedia.org/wiki/Church%E2%80%93Turing_thesis). It says: “Clearly the existence of CC and RC \[meaning Church's and Rosser's proofs of the statement that there is no effective method for deciding truth\] presupposes a precise definition of 'effective'.”

**Sources:**

- [Church, A. (1936). An unsolvable problem of elementary number theory. American Journal of Mathematics 58, 345–363.](https://doi.org/10.2307/2371045)
- [Turing, A. M. (1937). On computable numbers, with an application to the Entscheidungsproblem. Proceedings of the London Mathematical Society (2) 42, 230–265.](https://doi.org/10.1112/plms/s2-42.1.230)

### Partial functions escape diagonalization so one machine lists all

**Remember:** Allowing programs to diverge breaks the diagonal paradox, so one universal machine enumerates all partial computable maps.

*Makes the theorem clean to state or prove.* Rank \#958. MSC 03D20 (Recursive functions and relations, subrecursive hierarchies), 03D45. arXiv math.LO, cs.LO. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A unary partial computable function is one computed by a program that halts with its value on every input in its domain and diverges elsewhere. An effective list of such functions is a list f₀, f₁, … where one program computes fₙ(x) from n and x.

**Problem.** The unary partial computable functions admit an effective list containing them all. No effective list of total unary computable functions contains every total unary computable function.

**How the definition helps.** A universal machine simulates the program with any given code, so its rows enumerate the partial computable functions. For an effective list of total functions, g(n) = fₙ(n) + 1 would be total computable and differ from each row (our own argument). For a partial list, g and row e can agree even at e if both diverge there.

**Wikipedia:** [Primitive recursive function](https://en.wikipedia.org/wiki/Primitive_recursive_function). It says: “Note however that the partial computable functions (those that need not be defined for all arguments) can be explicitly enumerated, for instance by enumerating Turing machine encodings.”

**Sources:**

- [Ackermann, W. (1928). Zum Hilbertschen Aufbau der reellen Zahlen. Mathematische Annalen. (The counterexample: a total computable function that is not primitive recursive.)](https://doi.org/10.1007/BF01459088)

### Kleene's recursion theorem fixes the function, not the code

**Remember:** Fixing an index e with φ<sub>e</sub> = φ<sub>F(e)</sub> instead of e = F(e) gives every computable code transform a fixed point.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#1260. MSC 03D20 (Recursive functions and relations, subrecursive hierarchies), 03D45. arXiv math.LO, cs.LO. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A fixed point of a program transformation F is an index e such that programs e and F(e) compute the same partial function. Indices come from an acceptable numbering, one with universal simulation and effective specialization of parameters.

**Problem.** Every total computable transformation of programs has a fixed point. This is Rogers's theorem, a form of Kleene's second recursion theorem.

**How the definition helps.** The definition asks only for the same computed function, so even F(e) = e + 1 has a fixed point (our own example). Effective specialization gives a total computable d where program d(x) runs the program whose index program x outputs on input x (our own outline). Let v be an index of the composite of F after d, and put e = d(v). Then program e runs program F(d(v)), which is program F(e).

**Wikipedia:** [Kleene's recursion theorem](https://en.wikipedia.org/wiki/Kleene%27s_recursion_theorem). It says: “Note that the comparison of in- and outputs here is not in terms of numerical values, but in terms of their associated partial recursive functions.”

**Sources:**

- [Kleene, S. C. (1938). On notation for ordinal numbers. Journal of Symbolic Logic 3, 150–155.](https://doi.org/10.2307/2267778)

### Oracle machines relativize computability and complexity uniformly

**Remember:** Granting single-step black-box queries to a set R defines Turing reducibility and relativizes every theorem uniformly.

*Makes the theorem clean to state or prove.* Rank \#1118. MSC 03D10 (Turing machines and related notions), 03D28, 03D15. arXiv math.LO, cs.CC. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** An oracle Turing machine is a Turing machine equipped with a black-box query tape that decides membership in a fixed oracle set R in a single step.

**Problem.** Oracle machines define Turing reducibility, the Turing jump hierarchy, and relativized complexity classes such as P<sup>R</sup> and NP<sup>R</sup> (Baker–Gill–Solovay).

**How the definition helps.** Abstracting an arbitrary set as an atomic transition keeps all finite-step simulation arguments unchanged relative to R, so diagonalization and normal forms lift automatically. The hard work in complexity is finding separating oracles (Baker–Gill–Solovay) to diagnose proof barriers (our own).

**Wikipedia:** [Oracle machine](https://en.wikipedia.org/wiki/Oracle_machine). It says: “In complexity theory and computability theory, an oracle machine is an abstract machine that can query a black box called an oracle, which is able to give an answer to any instance of a certain problem R in a single operation.”

**Sources:**

- Turing, Systems of logic based on ordinals (1939)

### Polynomial-time reductions make NP-completeness transitive

**Remember:** Bounding reduction time by a polynomial ensures reductions compose, propagating Cook–Levin NP-completeness across problems.

*True by definition.* Rank \#1617. MSC 03D15 (Complexity of computation (including implicit computational complexity)), 68Q17, 97P20. arXiv cs.CC, math.LO. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A problem A is polynomial-time reducible to B if an algorithm transforms instances of A into instances of B (or calls B as a subroutine) in time polynomial in input length.

**Problem.** Polynomial-time reducibility is reflexive and transitive, so once SAT is NP-complete, reducing SAT to any NP problem proves it NP-complete as well.

**How the definition helps.** Because polynomials are closed under composition, chaining polynomial-time transformations preserves polynomial tractability and lets one base theorem (Cook–Levin) propagate to thousands of problems. The hard work is designing faithful local combinatorial gadgets for each target problem (our own).

**Wikipedia:** [Polynomial-time reduction](https://en.wikipedia.org/wiki/Polynomial-time_reduction). It says: “A polynomial-time reduction proves that the first problem is no more difficult than the second one, because whenever an efficient algorithm exists for the second problem, one exists for the first problem as well. ... Polynomial-time reductions are frequently used in complexity theory for defining both complexity classes and complete problems for those classes.”

**Sources:**

- Karp, Reducibility among combinatorial problems (1972)

### Adding unbounded minimization μ captures all Turing-computable functions

**Remember:** Closing primitive recursion under unbounded least-root search μ yields precisely the partial Turing-computable functions.

*True by definition.* Rank \#1214. MSC 03D20 (Recursive functions and relations, subrecursive hierarchies). arXiv math.LO. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** The μ-recursive (general recursive) partial functions are the smallest class containing zero, successor, and projections closed under composition, primitive recursion, and minimization μy\[g(x, y) = 0\].

**Problem.** Kleene's equivalence theorem proves that the μ-recursive functions are exactly the partial functions computable by Turing machines.

**How the definition helps.** Once computation histories are primitive recursively checkable via Kleene's T-predicate, a single application of μ searches for the least halting transcript, collapsing arbitrary loops into one algebraic operator. The hard work is coding machine configurations as primitive recursive integers (our own).

**Wikipedia:** [General recursive function](https://en.wikipedia.org/wiki/General_recursive_function). It says: “In computability theory, it is shown that the μ-recursive functions are precisely the functions that can be computed by Turing machines (this is one of the theorems that supports the Church–Turing thesis). The μ-recursive functions are closely related to primitive recursive functions, and their inductive definition (below) builds upon that of the primitive recursive functions.”

**Sources:**

- Kleene, General recursive functions of natural numbers (1936)

### Rice's theorem needs properties that are semantic and nontrivial

**Remember:** A semantic property depends only on the computed function; if nontrivial, reducing halting makes it undecidable.

*Rules out counterexamples.* Rank \#2006. MSC 03D35 (Undecidability and degrees of sets of sentences), 03D20, 68Q04. arXiv math.LO, cs.LO. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A property of programs is semantic if it depends only on the partial function that a program computes. It is nontrivial if some programs have it and some do not.

**Problem.** Rice's theorem: every nontrivial semantic property of programs is undecidable.

**How the definition helps.** Semantic invariance lets a halting reduction carry the answer in a program’s behavior, not its text (our own outline). Complement the property if needed, so that programs that never halt lack it and some program P has it. The program that first runs a halting instance and then runs P has the property exactly when the instance halts.

**Wikipedia:** [Rice's theorem](https://en.wikipedia.org/wiki/Rice%27s_theorem). It says: “A semantic property is one about the program's behavior (for instance, "does the program terminate for all inputs?"), unlike a syntactic property”

**Sources:**

- [Rice, H. G. (1953). Classes of recursively enumerable sets and their decision problems. Transactions of the American Mathematical Society 74, 358–366.](https://doi.org/10.1090/s0002-9947-1953-0053041-6)

### Kolmogorov complexity turns counting short programs into incompleteness

**Remember:** Measuring strings by shortest program length makes incompressibility automatic and yields Chaitin's bound.

*True by definition.* Rank \#681. MSC 03D32 (Algorithmic randomness and dimension), 68Q30. arXiv cs.IT, math.LO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Kolmogorov complexity K(x) of a finite string x is the length of a shortest program on a fixed universal Turing machine that outputs x and halts.

**Problem.** Kolmogorov complexity is uncomputable, and Chaitin's incompleteness theorem shows no sound formal system can prove K(x) &gt; L for any string beyond a constant L depending on the system.

**How the definition helps.** A program that finds the first string provably having complexity above L would itself be shorter than L, giving an immediate Berry-paradox contradiction. The hard work is proving invariance up to an additive constant via a universal machine (our own).

**Wikipedia:** [Kolmogorov complexity](https://en.wikipedia.org/wiki/Kolmogorov_complexity). It says: “the Kolmogorov complexity of an object, such as a piece of text, is the length of a shortest computer program (in a predetermined programming language) that produces the object as output. ... no program P computing a lower bound for each text's Kolmogorov complexity can return a value essentially larger than P's own length”

**Sources:**

- Kolmogorov, Three approaches to the quantitative definition of information (1965)

### Program prefixes make fixed parameters computable from code

**Remember:** Prepending fixed inputs to a program's code yields the s-m-n theorem for computable specialization.

*Makes the theorem clean to state or prove.* Rank \#4365. MSC 03D20 (Recursive functions and relations, subrecursive hierarchies), 03D10. arXiv math.LO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A specialization of a register-machine program fixes its first few inputs to given values. The specialized program loads those values, then runs the original instructions on the remaining inputs.

**Problem.** For fixed input counts, an algorithm takes a program code and fixed values and returns a specialized program code. The new program behaves on the remaining inputs as the original does with the fixed values supplied first.

**How the definition helps.** A program code encodes the instruction list, so building the specialized code is a computation on codes, not a run of the program (our own). A prefix moves the remaining inputs to their expected cells and loads the fixed values (our own). The original instructions follow, with jump addresses shifted by the length of the prefix (our own). The coding must make these list and address operations computable (our own).

**Paper or page:** [Computability: Computability Theory, Theorem 1.1.](https://builds.openlogicproject.org/open-logic-complete.pdf). It says: “For each pair of natural numbers n and m, there is a primitive recursive function sᵐₙ”

**Sources:** none listed.

### Post correspondence strips undecidability down to matching string tiles

**Remember:** Matching top and bottom concatenations of string tiles strips undecidability down to a clean reduction hub.

*Makes the theorem clean to state or prove.* Rank \#4199. MSC 03D03 (Thue and Post systems, etc.), 03D35. arXiv math.LO, cs.FL. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Given finitely many pairs of strings (α<sub>1</sub>, β<sub>1</sub>), …, (α<sub>k</sub>, β<sub>k</sub>), the Post correspondence problem asks for a nonempty index sequence i<sub>1</sub>, …, i<sub>m</sub> with α<sub>i<sub>1</sub></sub>⋯α<sub>i<sub>m</sub></sub> = β<sub>i<sub>1</sub></sub>⋯β<sub>i<sub>m</sub></sub>.

**Problem.** The Post correspondence problem is undecidable, and immediately yields undecidability of context-free grammar ambiguity and matrix mortality.

**How the definition helps.** Eliminating states, tapes, and logical connectives in favor of bare string concatenation lets undecidability travel into formal grammars, matrices, and tilings via short gadget encodings. The hard work is the one-time simulation of Turing machine computation histories by domino pairs (our own).

**Wikipedia:** [Post correspondence problem](https://en.wikipedia.org/wiki/Post_correspondence_problem). It says: “The Post correspondence problem is an undecidable decision problem that was introduced by Emil Post in 1946. Because it is simpler than the halting problem and the Entscheidungsproblem it is often used in proofs of undecidability.”

**Sources:**

- Post, A variant of a recursively unsolvable problem (1946)

### Total computable reductions cannot hide nontermination

**Remember:** Many-one reductions are total computable maps preserving membership, so they compose and pull back decidability.

*Rules out counterexamples.* Rank \#5358. MSC 03D30 (Other degrees and reducibilities in computability and recursion theory), 03D10. arXiv math.LO. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A many-one reduction from A to B is a computable function f defined on every input. It must satisfy x ∈ A exactly when f(x) ∈ B.

**Problem.** Many-one reductions compose, and any set that reduces to a decidable set is itself decidable.

**How the definition helps.** A total translation always reaches the decider for B, so the decider for A halts too (our own). A partial translation could simulate the input and return 0 only on halting (our own). Counting divergence as a no would then reduce the undecidable halting set to the decidable set {0} (our own).

**Paper or page:** [Computability: Computability Theory, Proposition 1.1.](https://builds.openlogicproject.org/open-logic-complete.pdf). It says: “If A ≤ₘ B and B ≤ₘ C, then A ≤ₘ C.”

**Sources:** none listed.

### Ackermann's diagonal recurrence outgrows every primitive recursive function

**Remember:** Iterating A(m+1, n+1) = A(m, A(m+1, n)) outgrows every primitive recursive function while staying total computable.

*True by definition.* Rank \#4175. MSC 03D20 (Recursive functions and relations, subrecursive hierarchies). arXiv math.LO. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Ackermann–Péter function is defined by double recursion A(0, n) = n + 1, A(m + 1, 0) = A(m, 1), and A(m + 1, n + 1) = A(m, A(m + 1, n)).

**Problem.** The Ackermann function is total and computable yet grows faster than every primitive recursive function, proving primitive recursion is strictly weaker than general recursion.

**How the definition helps.** Each row m bounds all level-m Grzegorczyk functions, so taking the diagonal n ↦ A(n, n) eventually dominates every fixed level by construction. The hard work is verifying by structural induction that every primitive recursive function sits below some fixed row A(m, ·) (our own).

**Wikipedia:** [Ackermann function](https://en.wikipedia.org/wiki/Ackermann_function). It says: “All primitive recursive functions are total and computable, but the Ackermann function illustrates that not all total computable functions are primitive recursive. It is essentially constructed by diagonalizing a sequence of primitive recursive functions f1,f2,… selected from the Grzegorczyk hierarchy.”

**Sources:**

- Ackermann, Zum Hilbertschen Aufbau der reellen Zahlen (1928)

### The busy beaver function maximizes finite runs to outgrow all computable bounds

**Remember:** Taking the maximum output over the finitely many halting n-state Turing machines builds an explicit noncomputable function.

*True by definition.* Rank \#2728. MSC 03D80 (Applications of computability and recursion theory), 03D10. arXiv math.LO, cs.CC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The n-state busy beaver score Σ(n) is the maximum number of non-blank symbols written on a blank tape by any n-state Turing machine that eventually halts.

**Problem.** Radó proved that Σ(n) eventually exceeds every computable function and is therefore uncomputable; moreover, exact values of Σ(n) become independent of ZFC for sufficiently large n.

**How the definition helps.** Restricting to halting machines keeps the supremum finite for each n while guaranteeing that any computable function f(n) is outpaced once a machine computes f(n) + 1 in fewer than n states. The hard work for small n is proving non-halting for every stubborn holdout machine (our own).

**Wikipedia:** [Busy beaver](https://en.wikipedia.org/wiki/Busy_beaver). It says: “Consider all Turing machines that have n states and, when run on a blank tape, will halt eventually. Only finitely many such machines exist. Such a machine B is called an n-state busy beaver if no other such machine writes more non-blank symbols on the tape than B. The number of non-blank symbols written by B is called its score, and symbolized as Σ(n).”

**Sources:**

- Radó, On non-computable functions (1962)

### Finite accepting branches make nondeterministic computation simulable

**Remember:** Finitely branching nondeterminism accepts via some finite path, so deterministic breadth-first search simulates it.

*True by definition.* Rank \#1127. MSC 03D10 (Turing machines and related notions). arXiv math.LO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A nondeterministic Turing machine can have several possible next moves, with finitely many choices at each step. It recognizes a word if some finite sequence of moves reaches acceptance, regardless of what other sequences do.

**Problem.** Every language recognized by a nondeterministic Turing machine is recognized by a deterministic Turing machine.

**How the definition helps.** Acceptance has a finite witness even when other branches run forever (our own). A deterministic machine tests all possible runs in order of length and accepts when one reaches acceptance (our own). Each length has only finitely many runs, so the search eventually reaches every witness (our own).

**Wikipedia:** [Nondeterministic Turing machine](https://en.wikipedia.org/wiki/Nondeterministic_Turing_machine). It says: “we can stop the entire simulation as soon as any branch reaches an accepting state.”

**Sources:** none listed.

### Semi-Thue string rewriting matches monoid presentations and Turing machines

**Remember:** Substring rules s → t model monoid presentations and Turing steps, proving the semigroup word problem unsolvable.

*Makes the theorem clean to state or prove.* Rank \#5420. MSC 03D03 (Thue and Post systems, etc.), 20M05, 08A50. arXiv math.LO, cs.LO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A semi-Thue system (string rewriting system) over an alphabet consists of rewrite rules s → t applied to any substring, turning usv into utv.

**Problem.** Post and Markov proved in 1947 that the word problem for finitely presented semigroups and monoids is undecidable.

**How the definition helps.** Because local substring replacements coincide with monoid defining relations and directly simulate local tape-head transitions of a Turing machine, halting reduces straight to word reachability. The hard work is making the simulation reversible enough to bridge directed rewriting to symmetric semigroup equality (our own).

**Wikipedia:** [Semi-Thue system](https://en.wikipedia.org/wiki/Semi-Thue_system). It says: “Given a binary relation R between fixed strings over the alphabet, called rewrite rules, denoted by s→t, an SRS extends the rewriting relation to all strings in which the left- and right-hand side of the rules appear as substrings, that is usv→utv, where s, t, u, and v are strings. The notion of a semi-Thue system essentially coincides with the presentation of a monoid.”

**Sources:**

- Post, Recursive unsolvability of a problem of Thue (1947)

### Defining c.e. sets as halting domains removes the empty-set exception

**Remember:** Taking c.e. sets as domains of partial computable functions includes ∅ cleanly and makes intersections trivial.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#3998. MSC 03D25 (Recursively (computably) enumerable sets and degrees). arXiv math.LO, cs.LO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A set S of natural numbers is computably enumerable if some partial computable function is defined exactly on S. An older definition says S is the range of a total computable function, or S is empty.

**Problem.** The intersection of two computably enumerable sets is computably enumerable. A set is computable if and only if it and its complement are computably enumerable.

**How the definition helps.** Programs recognize sets by halting, and the empty set is the domain of a program that never halts, so no exception is needed. For an intersection, run both programs and halt once both halt (our own). For a set and its complement, alternate steps of the two programs until one halts; conversely, a decider can halt on exactly one side (our own).

**Wikipedia:** [Computably enumerable set](https://en.wikipedia.org/wiki/Computably_enumerable_set). It says: “The definition of a computably enumerable set as the domain of a partial function, rather than the range of a total computable function, is common in contemporary texts.”

**Sources:**

- [Post, E. L. (1944). Recursively enumerable sets of positive integers and their decision problems. Bulletin of the American Mathematical Society 50, 284–316.](https://doi.org/10.1090/S0002-9904-1944-08111-1)

### Increasing enumerations turn an infinite search into a decision

**Remember:** A strictly increasing computable list passes every target quickly, making infinite decidable sets easy to spot.

*True by definition.* Rank \#3990. MSC 03D25 (Recursively (computably) enumerable sets and degrees), 03D10. arXiv math.LO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** An increasing computable enumeration of a set is a total computable function whose outputs strictly increase and whose range is the set.

**Problem.** An infinite set of natural numbers is decidable exactly when it has an increasing computable enumeration.

**How the definition helps.** An increasing list decides whether n is a member: compute outputs until one reaches or passes n (our own). For the converse, use the decision procedure to find the first member, then each next larger member, and infinitude makes every search end (our own). An unordered list never signals that a missing number will not appear (our own).

**Wikipedia:** [Computable set](https://en.wikipedia.org/wiki/Computable_set). It says: “A is computable if and only if it is either the image (or range) of a nondecreasing total computable function, or the empty set.”

**Sources:** none listed.

### Separation instead of comprehension blocks Russell's paradox

**Remember:** Restricting {x ∈ A : φ(x)} to an existing set A turns Russell's paradox into a proof that no universal set exists.

*Rules out counterexamples.* Rank \#1238. MSC 03E30 (Axiomatics of classical set theory and its fragments), 97E20. arXiv math.LO. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** For each set A and each set-theoretic formula φ(x) with fixed parameters, separation gives the set of exactly those x ∈ A satisfying φ(x).

**Problem.** With separation, no set contains all sets. For every set A, the subset {x ∈ A : x ∉ x} lies outside A.

**How the definition helps.** Separation only cuts subsets out of a given set A, so R = {x ∈ A : x ∉ x} exists (our own). If R were in A, then R ∈ R exactly when R ∉ R, so R lies outside A (our own). Unrestricted comprehension would give the set {x : x ∉ x}, which belongs to itself exactly when it does not (our own).

**Wikipedia:** [Axiom schema of specification](https://en.wikipedia.org/wiki/Axiom_schema_of_specification), [Axiom of regularity](https://en.wikipedia.org/wiki/Axiom_of_regularity). It says: “Because restricting comprehension avoids Russell's paradox, several mathematicians including Zermelo, Fraenkel, and Gödel considered it the most important axiom of set theory.”

**Sources:**

- [Zermelo, E. (1908). Untersuchungen über die Grundlagen der Mengenlehre. I. Mathematische Annalen, 261–281.](https://doi.org/10.1007/BF01449999)

### Zorn's lemma packages transfinite induction into one chain check

**Remember:** Calling a poset inductive when every chain (including ∅) has an upper bound makes maximal objects one-line proofs.

*True by definition.* Rank \#35. MSC 03E25 (Axiom of choice and related propositions). arXiv math.LO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A partially ordered set is inductive if every chain, meaning every subset of pairwise comparable elements, has an upper bound in it, the empty chain included.

**Problem.** Every vector space has a basis, and every nontrivial ring with 1 has a maximal ideal.

**How the definition helps.** Zorn's lemma gives every inductive set a maximal element, so only chains need checking. Under inclusion, independent sets and proper ideals are inductive: chain unions stay independent or omit 1, and ∅ or the zero ideal bounds the empty chain (our own). A maximal independent set spans, since any vector outside its span could be added (our own).

**Wikipedia:** [Zorn's lemma](https://en.wikipedia.org/wiki/Zorn%27s_lemma). It says: “Zorn's lemma tidies up the conditions a situation needs to satisfy in order for such an argument to work and enables mathematicians to not have to repeat the transfinite induction argument by hand each time”

**Sources:**

- [Kuratowski, C. (1922). Une méthode d'élimination des nombres transfinis des raisonnements mathématiques. Fundamenta Mathematicae 3, 76–108.](https://doi.org/10.4064/fm-3-1-76-108)
- [Zorn, M. (1935). A remark on method in transfinite algebra. Bulletin of the American Mathematical Society.](https://doi.org/10.1090/S0002-9904-1935-06166-X)

### Von Neumann ordinals represent every well-order as one set

**Remember:** A von Neumann ordinal is a transitive set well-ordered by ∈, so each ordinal is the set of all smaller ordinals.

*Makes the theorem clean to state or prove.* Rank \#337. MSC 03E10 (Ordinal and cardinal numbers), 97F20. arXiv math.LO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A von Neumann ordinal is a transitive set that membership strictly well-orders. A set is transitive if it contains every element of each member (our own). So each ordinal is the set of the ordinals below it (our own).

**Problem.** Every well-ordered set is order-isomorphic to exactly one von Neumann ordinal, and that ordinal is a set, not a proper class.

**How the definition helps.** Since an ordinal is the set of its predecessors, send each point of the well-order to the set of images of its predecessors (our own). Well-founded recursion and replacement make this an isomorphism onto an ordinal (our own). Distinct ordinals are never isomorphic, because one is a proper initial segment of the other (our own).

**Wikipedia:** [Ordinal number](https://en.wikipedia.org/wiki/Ordinal_number), [Set-theoretic definition of natural numbers](https://en.wikipedia.org/wiki/Set-theoretic_definition_of_natural_numbers). It says: “Every well-ordered set S is order-isomorphic to exactly one ordinal, known as its order type.”

**Sources:** none listed.

### The axiom of regularity gives every set a well-founded rank

**Remember:** Requiring every nonempty set to contain a disjoint member makes ∈ well-founded and stratifies sets into V\_α.

*Rules out counterexamples.* Rank \#1740. MSC 03E30 (Axiomatics of classical set theory and its fragments), 03E10. arXiv math.LO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The axiom of regularity says that every nonempty set A has a member sharing no element with A, so membership ∈ is well-founded.

**Problem.** Over the other ZF axioms, regularity places every set in some stage V(α) of the cumulative hierarchy. Every set has an ordinal rank, and induction on membership reaches every set.

**How the definition helps.** Well-founded recursion assigns each set the supremum of its members' successor ranks, and a set of rank α lies in V(α + 1) (our own). Induction on rank then gives induction on membership (our own). Regularity excludes a Quine atom x = {x}, which could have no rank (our own).

**Wikipedia:** [Axiom of regularity](https://en.wikipedia.org/wiki/Axiom_of_regularity), [Well-founded relation](https://en.wikipedia.org/wiki/Well-founded_relation). It says: “However, regularity makes some properties of ordinals easier to prove; and it not only allows induction to be done on well-ordered sets but also on proper classes that are well-founded relational structures”

**Sources:**

- [Zermelo, E. (1930). Über Grenzzahlen und Mengenbereiche. Fundamenta Mathematicae 16, 29–47.](https://doi.org/10.4064/fm-16-1-29-47)

### Cardinals as initial ordinals make infinite sizes comparable sets

**Remember:** With choice, defining \|X\| as the least ordinal bijective with X makes cardinals sets linearly ordered by ∈.

*True by definition. Confidence: medium.* Rank \#668. MSC 03E10 (Ordinal and cardinal numbers), 03E25. arXiv math.LO. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Assuming choice, the cardinal of a set X is the least ordinal in bijection with X.

**Problem.** With the axiom of choice, every set has a cardinal that is itself a set, and any two cardinals are comparable.

**How the definition helps.** The well-ordering theorem gives X a well-order and hence an ordinal of the same size (our own argument). Among that ordinal and its predecessors of the same size there is a least one. Ordinals are sets, and their usual order compares every pair.

**Wikipedia:** [Cardinal number](https://en.wikipedia.org/wiki/Cardinal_number), [Ordinal number](https://en.wikipedia.org/wiki/Ordinal_number). It says: “The most commonly used (strong) cardinal assignment, which relies on the axiom of choice, is the von Neumann cardinal assignment”

**Sources:** none listed.

### Well-orders have no nontrivial automorphisms, making comparisons unique

**Remember:** Every nonempty subset having a least element forces any order-embedding to be nondecreasing, yielding rigidity.

*True by definition.* Rank \#711. MSC 03E10 (Ordinal and cardinal numbers), 06A05. arXiv math.LO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A well-order is a total order in which every nonempty subset, or every nonempty subclass for a class (our own), has a least element.

**Problem.** Every order automorphism of a well-ordered set or class is the identity. So between two well-ordered sets there is at most one order isomorphism.

**How the definition helps.** Take the least point a that an automorphism moves (our own). It fixes everything below a, so it maps the points from a upward onto themselves and must fix their least point a (our own). Two isomorphisms differ by an automorphism, so they agree (our own).

**nLab:** [well-order](https://ncatlab.org/nlab/show/well-order). It says: “Note that any simulation of S in T must be unique.”

**Paper or page:** [Order Automorphism on Well-Ordered Class is Identity Mapping](https://proofwiki.org/wiki/Order_Automorphism_on_Well-Ordered_Class_is_Identity_Mapping), [Well-Ordered Classes are Isomorphic at Most Uniquely](https://proofwiki.org/wiki/Well-Ordered_Classes_are_Isomorphic_at_Most_Uniquely). It says: “Let (A, ≼) be a well-ordered class. Let φ be an order isomorphism on (A, ≼). Then φ is the identity mapping”

**Sources:**

- [ProofWiki, Order Automorphism on Well-Ordered Class is Identity Mapping](https://proofwiki.org/wiki/Order_Automorphism_on_Well-Ordered_Class_is_Identity_Mapping)
- [ProofWiki, Well-Ordered Classes are Isomorphic at Most Uniquely](https://proofwiki.org/wiki/Well-Ordered_Classes_are_Isomorphic_at_Most_Uniquely)

### Finite character makes the existence of a basis one line

**Remember:** A property of finite character holds iff all finite subsets have it, giving Zorn's lemma chain unions at once.

*True by definition.* Rank \#3113. MSC 03E25 (Axiom of choice and related propositions), 15A03. arXiv math.LO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A family of subsets of a set has finite character if a set belongs to it exactly when all its finite subsets belong.

**Problem.** Every vector space has a basis.

**How the definition helps.** The linearly independent sets have finite character, since every linear relation uses only finitely many vectors (our own). The Teichmüller–Tukey lemma gives a maximal member of every nonempty family of finite character, and this family contains ∅. A maximal independent set spans, since a vector outside its span could be added while keeping independence (our own).

**Wikipedia:** [Teichmüller–Tukey lemma](https://en.wikipedia.org/wiki/Teichm%C3%BCller%E2%80%93Tukey_lemma). It says: “This is a collection of finite character. Thus, a maximal set exists, which must then span V and be a basis for V.”

**Sources:**

- [Tukey, J. W. (1940). Convergence and Uniformity in Topology. Annals of Mathematics Studies 2, Princeton University Press.](https://doi.org/10.1515/9781400882199)

### Dedekind's definition of infinite needs no natural numbers

**Remember:** A set bijective with a proper subset is Dedekind-infinite, letting you construct ℕ without circularity.

*Makes the theorem clean to state or prove.* Rank \#6298. MSC 03E10 (Ordinal and cardinal numbers), 03E25. arXiv math.LO. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A set is Dedekind-infinite if it is in one-to-one correspondence with a proper subset of itself. For example, the natural numbers correspond to the even numbers. A set is Dedekind-finite if this is not possible.

**Problem.** Every Dedekind-infinite set contains a copy of the natural numbers, an infinite sequence without repeats. So the natural numbers can be built from such a set, without a circular definition of infinite.

**How the definition helps.** Choose an injection f of the set into itself that misses an element a (our own construction). The least subset containing a and closed under f forms a successor system. Its successor is injective, misses a, and satisfies induction by minimality, so Dedekind’s characterization identifies it with the natural numbers.

**Wikipedia:** [Dedekind-infinite set](https://en.wikipedia.org/wiki/Dedekind-infinite_set). It says: “It is notable that this definition was the first definition of "infinite" that did not rely on the definition of the natural numbers”

**Sources:**

- [Dedekind, R. (1888). Was sind und was sollen die Zahlen? Vieweg, Braunschweig. Reprint, 1961.](https://doi.org/10.1007/978-3-663-02788-1)

### Nonzero coefficients and decreasing exponents make Cantor normal form unique

**Remember:** Writing ordinals as finite sums of ω<sup>β·c</sup> with strictly decreasing β and c &gt; 0 makes normal forms unique.

*Rules out counterexamples.* Rank \#3810. MSC 03E10 (Ordinal and cardinal numbers). arXiv math.LO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Cantor normal form for α is a finite ordinal sum equal to α. Its terms have the form ωᵝ · c with strictly decreasing ordinal exponents β and positive integer coefficients c. The empty sum represents zero.

**Problem.** Every ordinal has exactly one Cantor normal form. Two ordinals in normal form can be compared term by term, like numbers written in a base.

**How the definition helps.** Each nonzero remainder determines its largest power ωᵝ and then its largest finite coefficient, so the two conditions leave no choice (our own outline). The remainder after that block is below ωᵝ, so exponents decrease, the process stops, and the first differing term decides comparison. Repeated exponents would also allow ω + ω for ω · 2, and zero coefficients would add unused terms.

**Wikipedia:** [Ordinal arithmetic](https://en.wikipedia.org/wiki/Ordinal_arithmetic). It says: “This decomposition of α is called the Cantor normal form of α, and can be considered the base-ω positional numeral system.”

**Sources:**

- [Cantor, G. (1897). Beiträge zur Begründung der transfiniten Mengenlehre (Zweiter Artikel). Mathematische Annalen 49, 207–246.](https://doi.org/10.1007/BF01444205)

### Unit-interval membership functions generalize indicator sets to fuzzy sets

**Remember:** Replacing {0, 1}-indicators with \[0, 1\]-valued membership functions extends set algebra smoothly to graded sets.

*True by definition.* Rank \#3123. MSC 03E72 (Theory of fuzzy sets, etc.), 91B86, 54A40. arXiv math.LO, econ.TH. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A fuzzy set on a universe X is a membership function μ: X → \[0, 1\], reducing to a classical subset via its indicator function when values lie in {0, 1}.

**Problem.** Fuzzy sets support lattice operations, α-cut decompositions into nested crisp sets, and Zadeh's extension principle for graded reasoning and approximate control.

**How the definition helps.** Identifying crisp sets with {0, 1}-indicators lets pointwise min, max, and 1 − μ (or general t-norms) lift Boolean algebra directly to \[0, 1\] without losing the classical case. The hard work is choosing t-norm/residuum pairs that preserve desired algebraic or logical laws (our own).

**Wikipedia:** [Fuzzy set](https://en.wikipedia.org/wiki/Fuzzy_set). It says: “By contrast, fuzzy set theory permits the gradual assessment of the membership of elements in a set; this is described with the aid of a membership function valued in the real unit interval \[0,1\]. Fuzzy sets generalize classical sets, since the indicator functions (aka characteristic functions) of classical sets are special cases of the membership functions of fuzzy sets”

**Sources:**

- Zadeh, Fuzzy sets (1965)

### Gödel numbering turns statements about proofs into arithmetic

**Remember:** Effectively coding formulas and proofs as natural numbers lets arithmetic formalize its own provability.

*Makes the theorem clean to state or prove.* Rank \#401. MSC 03F40 (Gödel numberings and issues of incompleteness), 03F30. arXiv math.LO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Gödel numbering effectively assigns distinct natural numbers to formulas, proofs and other syntactic objects. In prime-power coding, a sequence of positive symbol codes becomes the product of the successive primes raised to those codes (our own).

**Problem.** With this coding, a system with primitive recursive axioms and rules has a primitive recursive test for being a proof. Sufficiently strong arithmetic can express provability and construct a sentence asserting its own unprovability.

**How the definition helps.** Factoring a code recovers its symbols by bounded searches, so checking formulas, axioms and proof steps is primitive recursive (our own). Arithmetic represents these checks, and the diagonal lemma supplies the self-referential sentence (our own).

**Wikipedia:** [Gödel numbering](https://en.wikipedia.org/wiki/G%C3%B6del_numbering). It says: “syntactic properties of a statement—such as being a well-formed formula, being an axiom, or being provable—correspond to arithmetical properties of its Gödel number, so that questions about the system become questions about numbers.”

**Sources:**

- [Gödel, K. (1931). Über formal unentscheidbare Sätze der Principia Mathematica und verwandter Systeme I. Monatshefte für Mathematik und Physik 38, 173–198.](https://doi.org/10.1007/BF01700692)

### The diagonal lemma gives self-reference to every arithmetic predicate

**Remember:** Representing diagonal substitution inside arithmetic gives any predicate ψ a sentence φ with T ⊢ φ ↔︎ ψ(⌜φ⌝).

*Makes the theorem clean to state or prove.* Rank \#1803. MSC 03F40 (Gödel numberings and issues of incompleteness), 03F30. arXiv math.LO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In a theory T interpreting Robinson arithmetic Q, the diagonal function sends the Gödel number ⌜α(x)⌝ of a formula to the Gödel number ⌜α(⌜α⌝)⌝ of its self-substitution. Representing this computable function in T produces, for every formula ψ(x), a fixed-point sentence φ.

**Problem.** Diagonal lemma (Gödel–Carnap): for every formula ψ(x) in the language of T, there exists a sentence φ such that T proves φ ↔︎ ψ(⌜φ⌝). This yields Gödel's incompleteness theorem, Tarski's undefinability theorem, and Löb's theorem as immediate corollaries.

**How the definition helps.** Let δ(x) say 'the diagonalization of x satisfies ψ', and let φ be δ(⌜δ⌝) (our own). Because T represents the diagonal function, T proves that ⌜φ⌝ equals the diagonalization of ⌜δ⌝, so φ ↔︎ ψ(⌜φ⌝) drops out in two lines (our own).

**Wikipedia:** [Diagonal lemma](https://en.wikipedia.org/wiki/Diagonal_lemma). It says: “A particular instance of the diagonal lemma was used by Kurt Gödel in 1931 to construct his proof of the incompleteness theorems as well as in 1933 by Tarski to prove his undefinability theorem.”

**Sources:**

- Carnap, R. (1934). Logische Syntax der Sprache. Springer.
- Gödel, K. (1931). Über formal unentscheidbare Sätze der Principia Mathematica und verwandter Systeme I. Monatsh. Math. Phys. 38, 173–198.

### Rosser's provability predicate removes the need for ω-consistency

**Remember:** Requiring no smaller code proves ¬φ turns Gödel's first incompleteness proof into one using plain consistency.

*Makes the theorem clean to state or prove.* Rank \#3370. MSC 03F40 (Gödel numberings and issues of incompleteness), 03F30. arXiv math.LO. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A sentence φ is Rosser provable if some proof of φ has a code p and no code smaller than p proves ¬φ. The Rosser sentence ρ is a diagonal fixed point asserting that ρ is not Rosser provable (our own).

**Problem.** In any consistent, effectively axiomatized extension of Robinson arithmetic, the Rosser sentence is neither provable nor refutable. Consistency alone suffices.

**How the definition helps.** The Rosser condition compares proof codes, a finite check that the theory can verify (our own). If ρ had a proof, consistency leaves no proof of ¬ρ, so the theory proves that ρ is Rosser provable and so refutes ρ (our own). If ¬ρ had a proof with code q, the theory checks that no smaller code proves ρ, and so it proves ρ (our own). Both cases contradict consistency (our own).

**Wikipedia:** [Rosser's trick](https://en.wikipedia.org/wiki/Rosser%27s_trick). It says: “Rosser's trick is a method for proving a variant of Gödel's incompleteness theorems not relying on the assumption that the theory being considered is ω-consistent”

**Sources:**

- [Rosser, J. B. (1936). Extensions of some theorems of Gödel and Church. Journal of Symbolic Logic 1, 87–91.](https://doi.org/10.2307/2269028)
- [Gödel, K. (1931). Über formal unentscheidbare Sätze der Principia Mathematica und verwandter Systeme I. Monatshefte für Mathematik und Physik 38, 173–198.](https://doi.org/10.1007/BF01700692)

### Second-order induction makes ℕ unique up to isomorphism

**Remember:** Quantifying induction over every subset of the domain rules out nonstandard models, making Peano arithmetic categorical.

*Rules out counterexamples.* Rank \#1420. MSC 03F35 (Second- and higher-order arithmetic and fragments), 03C85, 03C35. arXiv math.LO. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** Peano's induction axiom is second-order: every set of numbers that contains 0 and is closed under successor contains all numbers.

**Problem.** Under full second-order semantics, any two Peano models admit exactly one isomorphism preserving zero and successor.

**How the definition helps.** The iterates of successor from zero form such a set, so in every model they are all the numbers, leaving no nonstandard extras (our own). Successor is injective and zero has no predecessor, so these iterates are distinct (our own). An isomorphism must match corresponding iterates, and this matching works (our own).

**Wikipedia:** [Peano axioms](https://en.wikipedia.org/wiki/Peano_axioms). It says: “any two models of the Peano axioms (including the second-order induction axiom) are isomorphic.”

**Sources:** none listed.

### Natural deduction matches introduction and elimination rules to normalize proofs

**Remember:** Pairing an introduction rule with a matching elimination rule for each connective makes proof detours locally reducible.

*True by definition.* Rank \#814. MSC 03F03 (Proof theory in general (including proof-theoretic semantics)), 03F05. arXiv math.LO, cs.LO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Natural deduction defines each logical connective by introduction rules (how to derive it, possibly discharging temporary assumptions) and matching elimination rules (how to use it).

**Problem.** Prawitz's normalization theorem removes every introduction-followed-by-elimination detour in intuitionistic natural deduction, yielding the subformula property and disjunction/existence properties.

**How the definition helps.** Symmetry between introduction and elimination ensures any maximum formula immediately cancels via a local reduction step, directly mirroring β-reduction. The hard work is proving termination of reduction sequences (normalization) via degree induction or reducibility candidates (our own).

**Wikipedia:** [Natural deduction](https://en.wikipedia.org/wiki/Natural_deduction). It says: “In logic and proof theory, natural deduction is a kind of proof calculus in which logical reasoning is expressed by inference rules closely related to the "natural" way of reasoning, such as introducing temporary assumptions (to introduce an "if") or reasoning by cases (to eliminate an "or").”

**Sources:**

- Gentzen, Untersuchungen über das logische Schließen (1935)

### The BHK interpretation defines intuitionistic connectives by proof constructions

**Remember:** Reading A → B as a proof-transformer explains intuitionism and spawns realizability and type theory.

*True by definition.* Rank \#4243. MSC 03F50 (Metamathematics of constructive systems), 03B20. arXiv math.LO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Brouwer–Heyting–Kolmogorov (BHK) interpretation defines a proof of A ∧ B as a pair of proofs, A ∨ B as a tagged proof of one disjunct, A → B as a construction mapping proofs of A to proofs of B, and ∃x A(x) as a witness paired with a proof.

**Problem.** The BHK clauses explain why excluded middle fails constructively and directly inspire Kleene realizability, Martin-Löf type theory, and Curry–Howard.

**How the definition helps.** Replacing abstract truth values with concrete proof-transforming procedures immediately forces constructive disjunction and existence witnesses while rejecting unproven case splits. The hard work is formalizing the informal notion of 'construction' via realizability or dependent types (our own).

**Wikipedia:** [Brouwer–Heyting–Kolmogorov interpretation](https://en.wikipedia.org/wiki/Brouwer%E2%80%93Heyting%E2%80%93Kolmogorov_interpretation). It says: “In mathematical logic, the Brouwer–Heyting–Kolmogorov interpretation, or BHK interpretation, is an explanation of the meaning of proof in intuitionistic logic, proposed by L. E. J. Brouwer and Arend Heyting, and independently by Andrey Kolmogorov.”

**Sources:**

- Heyting, Die formalen Regeln der intuitionistischen Logik (1930)

### One formula on the right turns Gentzen's LK into intuitionistic LJ

**Remember:** Restricting sequents Γ ⊢ Δ to at most one formula in Δ blocks excluded middle and yields intuitionistic logic.

*Makes the theorem clean to state or prove.* Rank \#2731. MSC 03F05 (Cut-elimination and normal-form theorems), 03B20. arXiv math.LO. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Gentzen's LJ is the sequent calculus LK restricted so that each sequent Γ ⊢ Δ has at most one formula in Δ.

**Problem.** Intuitionistic logic has the disjunction property. If A ∨ B is provable with no assumptions, then A is provable or B is provable.

**How the definition helps.** In a cut-free proof of ⊢ A ∨ B, with no assumptions and one conclusion, the last rule must introduce the disjunction and so picks one disjunct (our own). Its premise proves that disjunct with no assumptions (our own). Gentzen's cut-elimination theorem supplies the cut-free proof.

**Wikipedia:** [Sequent calculus](https://en.wikipedia.org/wiki/Sequent_calculus), [Disjunction and existence properties](https://en.wikipedia.org/wiki/Disjunction_and_existence_properties). It says: “The resulting system is called LJ. It is sound and complete with respect to intuitionistic logic and admits a similar cut-elimination proof. This can be used in proving disjunction and existence properties.”

**Sources:**

- [Gentzen, G. (1935). Untersuchungen über das logische Schließen. I. Mathematische Zeitschrift 39, 176–210.](https://doi.org/10.1007/BF01201353)

### Craig's trick pads axiom copies to make any c.e. theory decidably axiomatized

**Remember:** Padding the nth axiom φ to φ ∧ ⋯ ∧ φ (n copies) turns any c.e. axiom list into a decidable axiom set.

*True by definition.* Rank \#10031. MSC 03F40 (Gödel numberings and issues of incompleteness), 03D25. arXiv math.LO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Given a computable enumeration φ<sub>0</sub>, φ<sub>1</sub>, … of a theory's axioms, Craig's axiomatization replaces each φ<sub>n</sub> by its (n + 1)-fold conjunction φ<sub>n</sub> ∧ ⋯ ∧ φ<sub>n</sub>.

**Problem.** Craig's theorem proves that every computably enumerable first-order theory has a logically equivalent primitive-recursive (even polynomial-time decidable) set of axioms.

**How the definition helps.** Reading off the number of repeated conjuncts tells a verifier the exact stage n to run the enumerator, turning an unbounded search into a bounded check without changing logical consequences. The hard work is nothing beyond checking the tautological equivalence of φ<sub>n</sub> with its n-fold self-conjunction (our own).

**Wikipedia:** [Craig's theorem](https://en.wikipedia.org/wiki/Craig%27s_theorem). It says: “In mathematical logic, Craig's theorem (also known as Craig's trick) states that any recursively enumerable set of well-formed formulas of a first-order language is recursively axiomatizable, and even primitively recursively axiomatizable, and even decidable in polynomial time.”

**Sources:**

- Craig, On axiomatizability within a system (1953)

### Defining well-foundedness by induction makes induction valid constructively

**Remember:** Defining well-foundedness as having no proper inductive subset makes transfinite induction valid without LEM.

*True by definition.* Rank \#4627. MSC 03F65 (Other constructive mathematics), 06A06. arXiv math.LO. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A subset A of a set S is ≺-inductive if x is in A whenever every t ≺ x is in A. A relation ≺ on S is well-founded if the only ≺-inductive subset of S is S itself.

**Problem.** For a well-founded relation ≺, induction along ≺ is valid, also in constructive mathematics without excluded middle.

**How the definition helps.** For any inductive property, its satisfying elements form an inductive subset (our own). Well-foundedness in this sense makes that subset all of S, without using excluded middle (our own).

**nLab:** [well-founded relation](https://ncatlab.org/nlab/show/well-founded+relation). It says: “the infinite descent condition is too weak to be of much use in constructive mathematics. It is the inductive notion of well-foundedness that is just right.”

**Sources:**

- [Paul Taylor, Intuitionistic sets and ordinals, Journal of Symbolic Logic 61 (1996) 705–744](https://doi.org/10.2307/2275781)

### Positive apartness replaces negated equality in constructive algebra and analysis

**Remember:** Axiomatizing positive apartness x \# y with cotransitivity lets constructive fields invert nonzero elements without LEM.

*True by definition.* Rank \#9313. MSC 03F65 (Other constructive mathematics), 03F60. arXiv math.LO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** An apartness relation \# on a set is irreflexive, symmetric, and cotransitive (if x \# y, then for every z either x \# z or y \# z), and tight if ¬(x \# y) implies x = y.

**Problem.** Positive apartness makes multiplicative inverses, Dedekind real order, and Heyting fields work cleanly in constructive mathematics where negated equality ¬(x = y) is too weak.

**How the definition helps.** Because x \# y carries positive witness data (such as a rational gap \|x − y\| &gt; 1/n), cotransitivity provides constructive case splits that classical ¬(x = y) cannot supply without excluded middle. The hard work is verifying that metric and algebraic constructions stay strongly extensional with respect to \# (our own).

**Wikipedia:** [Apartness relation](https://en.wikipedia.org/wiki/Apartness_relation). It says: “In constructive mathematics, an apartness relation is a constructive form of inequality, and is often taken to be more basic than equality. An apartness relation is often written as \# to distinguish from the negation of equality (the denial inequality), which is weaker.”

**Sources:**

- Heyting, Intuitionism: An Introduction (1956)

### Multiset sequents make reordering formulas need no exchange rule

**Remember:** Treating sequent sides as multisets ignores order while keeping multiplicity, absorbing exchange automatically.

*True by definition.* Rank \#8137. MSC 03F07 (Structure of proofs). arXiv math.LO. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Treat each side of a sequent as a multiset, a collection that keeps repetitions but ignores order.

**Problem.** In the classical sequent calculus with multiset contexts, permuting either side does not change a sequent or its derivability.

**How the definition helps.** A reordered sequent is then the very same sequent, so no exchange rule is needed. Our own comparison turns each multiset proof into a proof with ordered sequences by inserting swaps of adjacent formulas where a rule needs them.

**Wikipedia:** [Sequent calculus](https://en.wikipedia.org/wiki/Sequent_calculus). It says: “A common simplification involves the use of multisets of formulas in the interpretation of the sequent, rather than sequences, eliminating the need for an explicit permutation rule.”

**Sources:**

- [Negri and von Plato (2001), Structural Proof Theory, Cambridge University Press](https://doi.org/10.1017/CBO9780511527340)

### Lindenbaum–Tarski algebras turn complete theories into ultrafilters

**Remember:** Quotienting sentences by provable equivalence yields a Boolean algebra whose ultrafilters are complete theories.

*Makes the theorem clean to state or prove.* Rank \#2389. MSC 03G05 (Logical aspects of Boolean algebras), 06E05. arXiv math.LO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Lindenbaum–Tarski algebra of a theory T consists of the sentences up to provable equivalence in T, with the connectives as operations. For classical logic it is a Boolean algebra.

**Problem.** Every consistent classical first-order theory extends to a complete consistent theory. In its Lindenbaum–Tarski algebra, this says that every proper filter extends to an ultrafilter.

**How the definition helps.** A deductively closed consistent extension of T is a proper filter in the algebra, and it is complete exactly when that filter is an ultrafilter (our own). So extending a consistent theory to a complete one is extending a proper filter to an ultrafilter. The Boolean ultrafilter lemma gives that extension.

**Wikipedia:** [Lindenbaum–Tarski algebra](https://en.wikipedia.org/wiki/Lindenbaum%E2%80%93Tarski_algebra). It says: “Moreover, an ultrafilter in A corresponds to a complete consistent theory, establishing the equivalence between Lindenbaum's lemma and the ultrafilter lemma.”

**Sources:** none listed.

### Heyting implication by residuation forces distributivity automatically

**Remember:** Defining a → b as the greatest x with x ∧ a ≤ b makes a ∧ − a left adjoint, forcing distributivity for free.

*True by definition.* Rank \#413. MSC 03G10 (Logical aspects of lattices and related structures), 03G25, 18B35. arXiv math.LO, math.CT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A Heyting algebra is a bounded lattice equipped with a binary operation a → b such that c ∧ a ≤ b if and only if c ≤ (a → b) for all elements a, b, c. Negation is defined by ¬a = (a → 0).

**Problem.** Every Heyting algebra is automatically a distributive lattice, and a propositional formula is intuitionistically provable if and only if it evaluates to 1 in every Heyting algebra.

**How the definition helps.** The equivalence c ∧ a ≤ b ⇔ c ≤ (a → b) makes meeting with a a lower adjoint of a Galois connection, so it preserves all existing joins—giving distributivity immediately. The Lindenbaum algebra of intuitionistic logic is a Heyting algebra, making algebraic completeness direct (our own).

**Wikipedia:** [Heyting algebra](https://en.wikipedia.org/wiki/Heyting_algebra). It says: “The distributive law is sometimes stated as an axiom, but in fact it follows from the existence of relative pseudo-complements. The reason is that, being the lower adjoint of a Galois connection, ∧ preserves all existing suprema.”

**Sources:**

- Heyting, A. (1930). Die formalen Regeln der intuitionistischen Logik. Sitzungsber. Preuss. Akad. Wiss.
- Rasiowa, H. &amp; Sikorski, R. (1963). The Mathematics of Metamathematics. PWN.

### Microcontinuity turns ε-δ continuity and uniform continuity into halo preservation

**Remember:** Requiring x ≈ a ⇒ f(x) ≈ f(a) characterizes continuity at standard points and uniform continuity across all hyperreals.

*True by definition.* Rank \#6852. MSC 03H05 (Nonstandard models in mathematics), 26E35, 54J05. arXiv math.LO, math.CA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An internal function f is microcontinuous (S-continuous) at a if x ≈ a implies f(x) ≈ f(a), i.e. f maps the halo of a into the halo of f(a).

**Problem.** Robinson's theorem shows a standard real function is continuous at c iff \*f is microcontinuous at c, and uniformly continuous on A iff \*f is microcontinuous at every point of \*A, making Heine–Cantor one line.

**How the definition helps.** Quantifier alternation (∀ε ∃δ) collapses into a single implication on infinitesimals, so compactness (every hyperreal in \*\[a, b\] lies in a standard halo) makes pointwise and uniform continuity identical on \[a, b\]. The hard work is proving the transfer equivalence between microcontinuity and ε-δ continuity (our own).

**Wikipedia:** [Microcontinuity](https://en.wikipedia.org/wiki/Microcontinuity). It says: “In nonstandard analysis, a discipline within classical mathematics, microcontinuity (or S-continuity) of an internal function f at a point a is defined as follows: for all x infinitely close to a, the value f(x) is infinitely close to f(a). ... f is microcontinuous at c∈ℝ if and only if f(hal(c))⊆hal(f(c))”

**Sources:**

- Robinson, Non-standard Analysis (1966)

### Nonstandard models of arithmetic split into ℕ plus densely ordered ℤ-blocks

**Remember:** Any model of first-order PA starts with an initial copy of ℕ; nonstandard elements partition into ℤ-chains ordered like ℚ.

*Makes the theorem clean to state or prove.* Rank \#6359. MSC 03H15 (Nonstandard models of arithmetic), 03C62. arXiv math.LO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A nonstandard model of first-order Peano arithmetic is a model of PA containing elements strictly above the standard initial segment 0, 1, 2, … .

**Problem.** Every countable nonstandard model of PA has exact order type ℕ + ℤ × ℚ, revealing why first-order Peano arithmetic is non-categorical and anchoring independence proofs via cuts.

**How the definition helps.** Equivalence under finite difference groups nonstandard elements into copies of ℤ, while divisibility by 2 and arithmetic averages force those blocks to have no endpoints and be dense between any two. The hard work is using Cantor's back-and-forth theorem to identify the block order with ℚ (our own).

**Wikipedia:** [Non-standard model of arithmetic](https://en.wikipedia.org/wiki/Non-standard_model_of_arithmetic). It says: “The elements of any model of Peano arithmetic are linearly ordered and possess an initial segment isomorphic to the standard natural numbers. A non-standard model is one that has additional elements outside this initial segment.”

**Sources:**

- Kaye, Models of Peano Arithmetic (1991)

### A constant above every numeral yields nonstandard arithmetic

**Remember:** Adding c &gt; 0, c &gt; 1, c &gt; 2, … to true arithmetic is finitely satisfiable, so compactness yields a nonstandard model.

*Makes the theorem clean to state or prove.* Rank \#8760. MSC 03H15 (Nonstandard models of arithmetic), 03C62. arXiv math.LO. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** True arithmetic is the set of all first-order sentences true in ℕ. The extended theory adds a fresh constant c and the sentences c &gt; 0, c &gt; 1, c &gt; 2, and so on.

**Problem.** Some countable model satisfies all of true arithmetic but is not isomorphic to the natural numbers.

**How the definition helps.** Every finite part of the extended theory holds in ℕ with c a large number, so compactness gives a model (our own argument). The downward Löwenheim–Skolem theorem makes the model countable. In that model c lies above every numeral, so no isomorphism with ℕ exists.

**Paper or page:** [Model Theory: Basics](https://builds.openlogicproject.org/open-logic-complete.pdf). It says: “There are non-standard enumerable models of true arithmetic.”

**Sources:**

- [Herbert B. Enderton, A Mathematical Introduction to Logic, 2nd ed. (2001), Section 2.6](https://www.cs.mcgill.ca/~akroit/math/logic/Enderton%20A%20Mathematical%20Introduction%20to%20Logic.pdf)

### Craig's trick turns any c.e. observational theory into a computable axiom set

**Remember:** Replacing the n-th enumerated theorem φₙ by an n-fold conjunction makes membership in the axiom set decidable.

*True by definition.* Rank \#11234. MSC 03A10 (Logic in the philosophy of science), 03B30. arXiv math.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Given a computable enumeration φ₁, φ₂, … of a recursively enumerable set of first-order sentences (such as the observational consequences of a theory), Craig's axiom set replaces each φₙ by the n-fold conjunction φₙ ∧ φₙ ∧ ⋯ ∧ φₙ.

**Problem.** Craig's theorem: every recursively enumerable first-order theory has a primitive-recursive (and even polynomial-time decidable) set of axioms with the exact same deductive closure.

**How the definition helps.** To test whether a formula ψ is in Craig's axiom set, count how many identical conjuncts k it has and run the enumerator for k steps to check if φₖ matches the conjunct (our own). Since a k-fold conjunction is logically equivalent to φₖ, the deductive consequences are unchanged while the theoretical vocabulary disappears.

**Wikipedia:** [Craig's theorem](https://en.wikipedia.org/wiki/Craig%27s_theorem). It says: “In mathematical logic, Craig's theorem (also known as Craig's trick) states that any recursively enumerable set of well-formed formulas of a first-order language is recursively axiomatizable, and even primitively recursively axiomatizable, and even decidable in polynomial time.”

**Sources:**

- Craig, On Axiomatizability Within a System (1953)

### Predicative stratification avoids circular definitions up to ordinal Γ₀

**Remember:** Forbidding a definition to quantify over sets containing itself builds a ramified hierarchy capped at Γ₀.

*Rules out counterexamples.* Rank \#9366. MSC 03A05 (Philosophical and critical aspects of logic and foundations), 03F15. arXiv math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A definition is impredicative if it quantifies over a totality containing the object being defined; predicative mathematics stratifies sets into levels indexed by ordinals so each level only quantifies over strictly earlier levels.

**Problem.** Predicative analysis avoids Russell-type circularity and admits a sharp proof-theoretic boundary: the Feferman–Schütte ordinal Γ₀ is the least ordinal not autonomously reachable by predicative iteration.

**How the definition helps.** Stratification makes membership well-founded along previously built layers, blocking self-referential paradoxes directly (our own). The hard proof-theoretic work of Feferman and Schütte determines Γ₀ as the exact autonomous closure limit of ramified analysis (our own).

**Wikipedia:** [Impredicativity](https://en.wikipedia.org/wiki/Impredicativity), [Feferman–Schütte ordinal](https://en.wikipedia.org/wiki/Feferman%E2%80%93Sch%C3%BCtte_ordinal). It says: “Roughly speaking, a definition is impredicative if it invokes (mentions or quantifies over) the set being defined, or (more commonly) another set that contains the thing being defined.”

**Sources:**

- Feferman, Systems of Predicative Analysis (1964)

### Univalence makes isomorphic structures equal

**Remember:** Equating paths A = B with equivalences A ≃ B transports every structure and proof automatically across isomorphisms.

*True by definition.* Rank \#454. MSC 03B38 (Type theory). arXiv math.LO, math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The univalence axiom concerns the canonical map from identifications A = B to equivalences A ≃ B, for types A and B in a universe. It says that this map is itself an equivalence.

**Problem.** Under univalence, the type of identifications of two groups is equivalent to the type of group isomorphisms between them. So isomorphic groups are equal, and every property of one transfers to the other.

**How the definition helps.** Univalence turns an identification of the carrier types into a bijection of carriers. It also gives extensionality principles for dependent pairs and dependent functions, the type formers that build a group structure. So an identification of two groups unfolds, layer by layer, into a bijection of carriers with the homomorphism property.

**nLab:** [structure identity principle](https://ncatlab.org/nlab/show/structure+identity+principle), [univalence axiom](https://ncatlab.org/nlab/show/univalence+axiom). It says: “the above extensionality principles (eq:ExtensionalityPrinciples) imply that the type of identifications of groups is equivalently that of bijections of the underlying types and equipped with the group homomorphism-property”

**Sources:**

- [Thierry Coquand, Nils Anders Danielsson, Isomorphism is equality, Indagationes Mathematicae 24 (2013) 1105–1120](https://doi.org/10.1016/j.indag.2013.09.002)
- [Benedikt Ahrens, Paige Randall North, Michael Shulman, Dimitris Tsementzis, A higher structure identity principle, LICS 2020, arXiv:2004.06572](https://arxiv.org/abs/2004.06572)
- [The Univalent Foundations Program, Homotopy Type Theory: Univalent Foundations of Mathematics, Institute for Advanced Study (2013)](https://homotopytypetheory.org/book/)

### Real closed fields make real algebra complete and decidable

**Remember:** Axiomatizing ordered fields with positive square roots and odd-degree roots gives quantifier elimination for ℝ.

*Makes the theorem clean to state or prove.* Rank \#519. MSC 03B25 (Decidability of theories and sets of sentences), 03C10, 12J15. arXiv math.LO, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A real closed field is an ordered field in which every positive element has a square root and every polynomial of odd degree has a root (equivalently, a field with the same first-order theory as ℝ).

**Problem.** Tarski–Seidenberg theorem: the first-order theory of real closed fields has quantifier elimination, is complete and decidable, and projections of semialgebraic sets stay semialgebraic.

**How the definition helps.** Replacing second-order Dedekind completeness with the first-order intermediate value property for polynomials captures every elementary fact about ℝ while remaining first-order axiomatizable (our own). Sturm's theorem then eliminates quantifiers constructively over any real closed field.

**Wikipedia:** [Real closed field](https://en.wikipedia.org/wiki/Real_closed_field), [Tarski–Seidenberg theorem](https://en.wikipedia.org/wiki/Tarski%E2%80%93Seidenberg_theorem). It says: “This theorem was proved by Alfred Tarski in 1930 in view of his proof that the theory of real closed fields is complete (every formula can be proved either as true or as false) and admits quantifier elimination.”

**Sources:**

- Tarski, A Decision Method for Elementary Algebra and Geometry (1951)

### Linear logic isolates weakening and contraction in exponentials to track resources

**Remember:** Removing unrestricted weakening and contraction and gating them with ! turns proofs into resource-sensitive maps.

*True by definition.* Rank \#1826. MSC 03B47 (Substructural logics (including relevance, entailment, linear logic, Lambek calculus, BCK and BCI logics)), 03F52. arXiv math.LO, cs.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Linear logic drops the structural rules of weakening and contraction for ordinary formulas—splitting conjunction into multiplicative ⊗ and additive &amp;—and restores controlled copying and discarding exclusively via the exponential modalities ! and ?.

**Problem.** Linear logic retains involutive classical duality (A⊥⊥ = A) and cut-elimination while embedding intuitionistic logic cleanly via Girard's translation (A → B) ↦ (!A ⊸ B).

**How the definition helps.** Because every linear hypothesis must be used exactly once unless marked with !, proofs compose like linear maps in a \*-autonomous category and preserve constructive symmetry without collapsing classical negation (our own).

**Wikipedia:** [Linear logic](https://en.wikipedia.org/wiki/Linear_logic). It says: “Proof-theoretically, it derives from an analysis of classical sequent calculus in which uses of (the structural rules) contraction and weakening are carefully controlled.”

**Sources:**

- Girard, Linear Logic (1987)

### Typed reducibility predicates prove strong normalization by induction

**Remember:** Calling a function term reducible when it maps reducible inputs to reducible outputs makes strong normalization inductive.

*Makes the theorem clean to state or prove.* Rank \#2687. MSC 03B40 (Combinatory logic and lambda calculus), 03B38. arXiv cs.LO, cs.PL. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Tait defines the reducible terms of the simply typed λ-calculus by induction on type. At a base type they are the strongly normalizing terms, those with no infinite reduction sequence. At U → V, a term t is reducible when t u is reducible for every reducible u of type U.

**Problem.** Strong normalization: in the simply typed λ-calculus, every reduction sequence of a well-typed term ends.

**How the definition helps.** The arrow clause makes reducibility pass through application, so an induction on typings goes through where strong normalization alone fails (our own). Type induction shows that reducible terms are strongly normalizing, and typing induction shows that substituting reducible terms for variables gives a reducible term (our own). Variables are reducible, so every well-typed term is reducible and hence strongly normalizing (our own).

**nLab:** [logical relation](https://ncatlab.org/nlab/show/logical+relation). It says: “Although there is no precise definition, typically a logical relation (or logical predicate) corresponds to a family of (sometimes unary) relations defined by induction on types”

**Sources:**

- [W. W. Tait, Intensional interpretations of functionals of finite type I, Journal of Symbolic Logic 32 (1967) 198–212](https://doi.org/10.2307/2271658)

### Monadic second-order logic restricts to unary sets to keep decidability

**Remember:** Quantifying only over unary sets (not binary relations) equates MSO on strings to finite automata and keeps it decidable.

*Rules out counterexamples.* Rank \#6571. MSC 03B16 (Higher-order logic), 03B25. arXiv math.LO, cs.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Monadic second-order logic (MSO) is the fragment of second-order logic in which second-order quantifiers range only over unary predicates (subsets of the domain), never over binary or higher-arity relations.

**Problem.** By the Büchi–Elgot–Trakhtenbrot theorem, MSO sentences on finite strings define exactly the regular languages, and MSO on (ℕ, &lt;) and the infinite binary tree is decidable.

**How the definition helps.** Unary sets encode bitstreams over a finite alphabet, so existential set quantification translates directly to nondeterministic projection of finite or Büchi automata (our own). Binary relations would encode arbitrary Turing computations and immediately trigger undecidability.

**Wikipedia:** [Monadic second-order logic](https://en.wikipedia.org/wiki/Monadic_second-order_logic). It says: “It is also of fundamental importance in automata theory, where the Büchi–Elgot–Trakhtenbrot theorem gives a logical characterization of the regular languages.”

**Sources:**

- Büchi, Weak Second-Order Arithmetic and Finite Automata (1960)

### Separation logic's \* conjunction makes local heap reasoning sound

**Remember:** Requiring P \* Q to hold on disjoint heap pieces makes the frame rule preserve untouched memory automatically.

*True by definition.* Rank \#6374. MSC 03B70 (Logic in computer science), 03B47. arXiv cs.LO, cs.PL. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Separation logic extends Hoare logic over stores and partial-function heaps with the separating conjunction P \* Q, meaning the heap splits into two disjoint subheaps satisfying P and Q separately.

**Problem.** The frame rule is sound: from a local specification {P} C {Q} touching only variables in P, one infers {P \* R} C {Q \* R} for any disjoint invariant R without checking global aliasing.

**How the definition helps.** Disjointness built into \* guarantees that pointers allocated in P cannot alias addresses described by R, so code running safely inside P's footprint leaves R's subheap completely untouched (our own). This scales pointer verification modularly.

**Wikipedia:** [Separation logic](https://en.wikipedia.org/wiki/Separation_logic). It says: “The assertion language of separation logic is a special case of the logic of bunched implications (BI).”

**Sources:**

- Reynolds, Separation Logic: A Logic for Shared Mutable Data Structures (2002)

### Büchi's infinitely-often acceptance decides monadic logic of (ℕ, &lt;)

**Remember:** Accepting an ω-word when a run visits accepting states infinitely often closes automata under complementation, deciding S1S.

*True by definition.* Rank \#4632. MSC 03B25 (Decidability of theories and sets of sentences), 68Q45. arXiv math.LO, cs.FL. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A nondeterministic Büchi automaton is a finite-state machine reading infinite ω-words that accepts an input if some run passes through an accepting state infinitely many times.

**Problem.** Büchi's theorem: ω-regular languages are closed under Boolean operations and projection, so monadic second-order logic on (ℕ, &lt;) (S1S) is decidable.

**How the definition helps.** Because accepting states must recur infinitely often, emptiness reduces to finding a reachable cycle containing an accepting state (our own). The deep work is Büchi's Ramsey-theoretic complementation theorem, which compiles negation of MSO formulas into Büchi automata (our own).

**Wikipedia:** [Büchi automaton](https://en.wikipedia.org/wiki/B%C3%BCchi_automaton). It says: “The machine accepts an input if and only if it will pass through an accepting state infinitely many times as it reads the input.”

**Sources:**

- Büchi, On a Decision Method in Restricted Second Order Arithmetic (1962)

### Sahlqvist formulas guarantee first-order frame conditions and completeness

**Remember:** Restricting negative boxed variables syntactically ensures every Sahlqvist modal axiom is canonical and first-order.

*Makes the theorem clean to state or prove.* Rank \#9096. MSC 03B45 (Modal logic (including the logic of norms)). arXiv math.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A Sahlqvist formula is a modal implication φ → ψ whose consequent ψ is positive and whose antecedent φ avoids positive occurrences of boxes over disjunctions or diamonds (built from boxed atoms, negative formulas, ∧, ∨, and ◇).

**Problem.** Sahlqvist's theorem: every Sahlqvist formula defines a computable first-order condition on Kripke frames and is canonical, yielding automatic completeness for its modal logic.

**How the definition helps.** The syntactic restriction forces a minimal substitution for propositional variables in the antecedent, eliminating the second-order quantification over valuations into a first-order frame formula (our own). The same minimal-valuation witness transfers validity directly to the canonical frame.

**Wikipedia:** [Sahlqvist formula](https://en.wikipedia.org/wiki/Sahlqvist_formula). It says: “The Sahlqvist correspondence theorem states that every Sahlqvist formula is canonical, and corresponds to a class of Kripke frames definable by a first-order formula.”

**Sources:**

- Sahlqvist, Completeness and Correspondence in the First and Second Order Semantics for Modal Logic (1975)

### Parallel reduction gives a short proof of Church–Rosser

**Remember:** Contracting any subset of redexes simultaneously obeys the diamond property, making λ-calculus confluence short.

*Makes the theorem clean to state or prove.* Rank \#6536. MSC 03B40 (Combinatory logic and lambda calculus), 68N18. arXiv cs.LO, cs.PL. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Parallel β-reduction M ⇒ M′ contracts any chosen set of redexes in M at once, possibly none. Formally, it is the least relation that fixes variables and acts on all immediate subterms at once. It also sends (λx.M)N to M′\[x := N′\] whenever M ⇒ M′ and N ⇒ N′ (our own).

**Problem.** If a λ-term reduces to N₁ and to N₂, then N₁ and N₂ reduce to a common term (the Church–Rosser theorem).

**How the definition helps.** Parallel reduction has the diamond property: two parallel reducts of one term have a common parallel reduct. Its reflexive transitive closure is ordinary many-step β-reduction, so the diamond extends to many steps. The diamond holds because every parallel reduct of M reduces in one parallel step to the term that contracts all redexes of M (our own).

**Wikipedia:** [Church–Rosser theorem](https://en.wikipedia.org/wiki/Church%E2%80%93Rosser_theorem). It says: “We introduce a new reduction →∥ whose reflexive transitive closure is ↠β and which satisfies the diamond property.”

**Sources:**

- [Church, A. and Rosser, J. B. (1936). Some properties of conversion. Transactions of the American Mathematical Society 39, 472–482.](https://doi.org/10.1090/S0002-9947-1936-1501858-0)

### Relational parametricity gives polymorphic types free theorems

**Remember:** Requiring polymorphic functions to preserve every binary relation derives algebraic laws from their type alone.

*True by definition.* Rank \#5380. MSC 03B38 (Type theory), 03B40, 68N18. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Let f be a family of maps f₍A,B₎ : A × B → A, one for each pair of sets A and B. Take any relation R between sets A and C and any relation S between sets B and D. The family is parametric if, whenever a R c and b S d, the outputs f₍A,B₎(a, b) and f₍C,D₎(c, d) are R-related (our own).

**Problem.** Every parametric family f satisfies α ∘ f₍A,B₎ = f₍C,D₎ ∘ (α × β) for all functions α : A → C and β : B → D. Every closed term of type ∀A B. A × B → A in System F, the polymorphic lambda calculus, gives a parametric family.

**How the definition helps.** Take the graphs of α and β as the relations R and S: then the outputs lie in the graph of α, which is the stated equation (our own). Reynolds' abstraction theorem makes every closed System F term parametric.

**nLab:** [polymorphism](https://ncatlab.org/nlab/show/polymorphism). It says: “In type systems with parametric polymorphism, such as System F, there is a family of proofs for every polymorphic type signature which each give an algebraic law for any function with that signature.”

**Sources:**

- [P. Wadler, Theorems for free!, Proceedings of FPCA 1989, ACM](https://doi.org/10.1145/99370.99404)

### Binder-free S and K combinators get confluence from orthogonality

**Remember:** Building terms from S and K with nonoverlapping linear rules makes combinatory logic confluent by orthogonality.

*True by definition. Confidence: medium.* Rank \#2856. MSC 03B40 (Combinatory logic and lambda calculus), 68Q42. arXiv cs.LO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Combinatory logic builds terms by application alone from the constants S and K, with no variable binding. It rewrites by K x y → x and S x y z → x z (y z).

**Problem.** The S and K rules are confluent. Any two terms obtained from one term by rewriting can be rewritten further to a common term.

**How the definition helps.** In the two left sides K x y and S x y z, each variable occurs once, and the left sides do not overlap (our own). A rewriting system with these two properties is called orthogonal (our own). The confluence theorem for orthogonal term rewriting then gives a common reduct (our own).

**nLab:** [combinatory logic](https://ncatlab.org/nlab/show/combinatory+logic). It says: “Since this move circumvents the necessity of variable management, combinatory logic is important for applications in computer science and linguistics.”

**Wikipedia:** [Combinatory logic](https://en.wikipedia.org/wiki/Combinatory_logic). It says: “In contrast, evaluating expressions in combinatory logic is much simpler, because there is no notion of substitution.”

**Sources:** none listed.

### Modal μ-calculus fixed points unify temporal logics under bisimulation

**Remember:** Adding least (μ) and greatest (ν) monotone fixed points to modal logic captures all bisimulation-invariant MSO.

*Makes the theorem clean to state or prove.* Rank \#8249. MSC 03B70 (Logic in computer science), 03B44. arXiv cs.LO, math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The modal μ-calculus extends multimodal logic with least (μX.φ) and greatest (νX.φ) fixed-point binders over monotone formulas (where X occurs only positively).

**Problem.** By the Knaster–Tarski theorem every fixed point exists uniquely on the power-set lattice, and the Janin–Walukiewicz theorem shows μ-calculus is the exact bisimulation-invariant fragment of MSO.

**How the definition helps.** Positivity guarantees monotonicity on the complete lattice of state sets so μ and ν are well-defined by Knaster–Tarski (our own). Expressing reachability as μ and invariance as ν subsumes LTL, CTL, and PDL in one parity-game framework.

**Wikipedia:** [Modal μ-calculus](https://en.wikipedia.org/wiki/Modal_%CE%BC-calculus). It says: “An algebraic view is to see it as an algebra of monotonic functions over a complete lattice, with operators consisting of functional composition plus the least and greatest fixed point operators”

**Sources:**

- Kozen, Results on the Propositional μ-Calculus (1983)

### Base theory RCA₀ equates compactness theorems to Weak König's Lemma

**Remember:** Computable comprehension RCA₀ as base theory equates Heine–Borel, completeness, and binary-tree paths (WKL₀).

*Makes the theorem clean to state or prove.* Rank \#9209. MSC 03B30 (Foundations of classical theories (including reverse mathematics)), 03F35. arXiv math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In second-order arithmetic, RCA₀ has Robinson arithmetic, Σ⁰₁ induction, and Δ⁰₁ (computable) comprehension. WKL₀ adds Weak König's Lemma: every infinite subtree of the binary tree {0, 1}<sup>&lt;ω</sup> has an infinite path.

**Problem.** Over RCA₀, Weak König's Lemma is equivalent to Heine–Borel compactness of \[0, 1\], Gödel's completeness theorem for countable languages, and the existence of prime ideals in countable commutative rings.

**How the definition helps.** Because RCA₀ only proves the existence of computable sets, it is strong enough to code ordinary mathematics yet too weak to prove non-computable compactness theorems, allowing exact reversals from theorems back to axioms (our own).

**Wikipedia:** [Reverse mathematics](https://en.wikipedia.org/wiki/Reverse_mathematics). It says: “The subsystem WKL0 consists of RCA0 plus a weak form of Kőnig's lemma, namely the statement that every infinite subtree of the full binary tree (the tree of all finite sequences of 0s and 1s) has an infinite path.”

**Sources:**

- Simpson, S. G. (2009). Subsystems of Second Order Arithmetic (2nd ed.). Cambridge University Press.

### An interval type with computation rules proves function extensionality

**Remember:** An interval type with judgmental endpoints turns pointwise paths into a path of functions in one step.

*True by definition.* Rank \#4580. MSC 03B38 (Type theory). arXiv math.LO, cs.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The interval type is generated by two points 0 and 1 and a path s between them. Its recursion rule gives, for each path p from b to c in a type, a function from the interval that sends s to p. This function sends 0 to b and 1 to c judgmentally, that is, by computation and not only up to a path.

**Problem.** In type theory with this interval and the η-rule for functions, pointwise equal functions are equal. The η-rule says that f and x ↦ f(x) are the same by computation.

**How the definition helps.** A pointwise equality gives, for each x, a path from f(x) to g(x), and so a function hₓ from the interval (our own). By computation, hₓ(0) is f(x) and hₓ(1) is g(x) (our own). Applying i ↦ (x ↦ hₓ(i)) to s gives a path from x ↦ f(x) to x ↦ g(x) (our own). The η-rule identifies these endpoints with f and g (our own).

**nLab:** [function extensionality](https://ncatlab.org/nlab/show/function+extensionality), [cubical type theory](https://ncatlab.org/nlab/show/cubical+type+theory). It says: “Postulating an interval type with judgmental computation rules for the point constructors of the interval type implies function extensionality.”

**Sources:**

- [Mike Shulman, An interval type implies function extensionality, Homotopy Type Theory blog (4 April 2011)](https://homotopytypetheory.org/2011/04/04/an-interval-type-implies-function-extensionality/)
- [Cyril Cohen, Thierry Coquand, Simon Huber, Anders Mörtberg, Cubical Type Theory: a constructive interpretation of the univalence axiom, TYPES 2015, LIPIcs 69 (2018); arXiv:1611.02108](https://arxiv.org/abs/1611.02108)

### Generalized quantifiers give natural-language noun phrases uniform semantics

**Remember:** Interpreting every noun phrase as a set of sets makes Montague semantics compositional for all quantifiers.

*True by definition.* Rank \#7762. MSC 03B65 (Logic of natural languages), 03C80. arXiv cs.CL, math.LO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** In Montague grammar and formal semantics, a generalized quantifier interprets a quantified noun phrase as a second-order property—a set of subsets of the domain, such as 'every boy' denoting {X : boys ⊆ X}.

**Problem.** All noun phrases—proper names, 'every boy', 'most dogs', 'at least three cats'—share the same semantic type ((e → t) → t), allowing uniform compositional interpretation by function application.

**How the definition helps.** Lifting even a proper name a to its principal ultrafilter {X : a ∈ X} lets every subject combine with every verb phrase by one rule (our own). Quantifiers like 'most' that cannot be written in first-order logic fit seamlessly alongside 'every' and 'some'.

**Wikipedia:** [Generalized quantifier](https://en.wikipedia.org/wiki/Generalized_quantifier), [Montague grammar](https://en.wikipedia.org/wiki/Montague_grammar). It says: “In formal semantics, a generalized quantifier (GQ) is an expression that denotes a set of sets. This is the standard semantics assigned to quantified noun phrases.”

**Sources:**

- Barwise &amp; Cooper, Generalized Quantifiers and Natural Language (1981)

### Univalent categories make ff-eso functors equivalences without AC

**Remember:** Identifying object equality with isomorphism gives each target object a unique preimage, avoiding choice.

*True by definition.* Rank \#6354. MSC 03B38 (Type theory), 18A05. arXiv math.LO, math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A precategory is a category in type theory with no condition on when two objects are equal (our own). It is a univalent category if equalities of objects are the same as isomorphisms between them. Precisely, for every two objects, the canonical function from their equality type to their isomorphism type is an equivalence.

**Problem.** A fully faithful and essentially surjective functor whose domain is a univalent category is an equivalence of categories, with no choice principle.

**How the definition helps.** By full faithfulness and univalence of the domain, a preimage of a target object up to isomorphism is unique when it exists (our own). So essential surjectivity gives one such preimage for each target object, with no choice principle (our own). Full faithfulness lifts arrows, which gives the inverse functor (our own).

**nLab:** [univalent category](https://ncatlab.org/nlab/show/univalent+category), [Rezk completion](https://ncatlab.org/nlab/show/Rezk+completion). It says: “the statement "a fully faithful and essentially surjective functor is an equivalence" for strict categories is equivalent to the axiom of choice, for precategories it is just false, and for univalent categories it is just true.”

**Sources:**

- [Benedikt Ahrens, Chris Kapulkin, Michael Shulman, Univalent categories and the Rezk completion, Mathematical Structures in Computer Science 25 (2015) 1010–1039, arXiv:1303.0584](https://arxiv.org/abs/1303.0584)
- [The Univalent Foundations Program, Homotopy Type Theory: Univalent Foundations of Mathematics, Institute for Advanced Study (2013)](https://homotopytypetheory.org/book/)

### Unique existence makes extensions by definitions conservative

**Remember:** Requiring the old theory to prove unique outputs expands every model uniquely, so new definitions add no theorems.

*Rules out counterexamples.* Rank \#11934. MSC 03B10 (Classical first-order logic). arXiv math.LO. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An extension by definitions adds a new symbol to a theory, with an axiom that defines it by a formula of the old language. For a function symbol, the old theory must prove that each input tuple has exactly one output satisfying the formula (our own).

**Problem.** An extension by definitions proves no new sentences in the old language. In other words, it is a conservative extension.

**How the definition helps.** Unique existence gives the new symbol exactly one interpretation in every model of the old theory (our own). So every old model expands to a model of the new theory, and by the completeness theorem no new old-language sentence becomes provable (our own). Without unique existence, adjoining a square root of 2 to field theory proves a new old-language sentence, that such a root exists (our own).

**Wikipedia:** [Extension by definition](https://en.wikipedia.org/wiki/Extension_by_definition). It says: “The fact that T' is a conservative extension of T shows that the defining axiom of R cannot be used to prove new theorems.”

**Sources:** none listed.

### De Bruijn indices make α-equivalence syntactic equality

**Remember:** Replacing bound names by binder distances erases renaming, turning α-equivalence into literal tree equality.

*True by definition.* Rank \#9427. MSC 03B40 (Combinatory logic and lambda calculus), 68N18. arXiv cs.LO, cs.PL. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A de Bruijn index replaces each bound variable by the number of λs between it and its binder, counting the binder, so λx. λy. x becomes λ λ 2.

**Problem.** With de Bruijn indices, two terms are α-equivalent exactly when they are syntactically equal, and substitution needs no renaming of bound variables.

**How the definition helps.** An index names its binder by position, so the name of the bound variable disappears. Thus, with free variables fixed, two terms are α-equivalent exactly when they have the same indexed tree (our own). Substitution shifts indices under binders and never renames (our own).

**Wikipedia:** [De Bruijn index](https://en.wikipedia.org/wiki/De_Bruijn_index). It says: “Terms written using these indices are invariant with respect to α-conversion, so the check for α-equivalence is the same as that for syntactic equality.”

**Sources:**

- [de Bruijn, N. G. (1972). Lambda calculus notation with nameless dummies, a tool for automatic formula manipulation, with application to the Church–Rosser theorem. Indagationes Mathematicae 34, 381–392.](https://doi.org/10.1016/1385-7258(72)90034-0)

### Arithmetical comprehension ACA₀ calibrates Bolzano–Weierstrass and König

**Remember:** Adding set comprehension for arithmetical formulas makes ACA₀ exact for Bolzano–Weierstrass and König's lemma.

*Makes the theorem clean to state or prove.* Rank \#10587. MSC 03B30 (Foundations of classical theories (including reverse mathematics)), 03F35. arXiv math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In reverse mathematics over second-order arithmetic, ACA₀ extends the base theory RCA₀ by the arithmetical comprehension axiom: every formula without set quantifiers defines a subset of ℕ.

**Problem.** Over RCA₀, ACA₀ is equivalent to the Bolzano–Weierstrass theorem, the monotone convergence theorem, König's lemma for finitely branching trees, and the existence of maximal ideals in countable commutative rings.

**How the definition helps.** Arithmetical comprehension supplies the Turing jump of any set, which directly builds limits of bounded monotone sequences and infinite paths through trees (our own). Conversely, encoding the range of any injection into a monotone sequence recovers arithmetical comprehension.

**Wikipedia:** [Reverse mathematics](https://en.wikipedia.org/wiki/Reverse_mathematics). It says: “Reverse mathematics is usually carried out using subsystems of second-order arithmetic, where many of its definitions and methods are inspired by previous work in constructive analysis and proof theory.”

**Sources:**

- Simpson, Subsystems of Second Order Arithmetic (2009)

### Gödel–Dummett linearity characterizes linear Kripke frames among intermediate logics

**Remember:** Adding prelinearity (A → B) ∨ (B → A) to intuitionistic logic pins down linearly ordered Kripke frames and \[0, 1\].

*True by definition.* Rank \#8708. MSC 03B55 (Intermediate logics), 03B52. arXiv math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Gödel–Dummett logic (LC) is the intermediate logic obtained by adding the linearity axiom (A → B) ∨ (B → A) to intuitionistic propositional logic.

**Problem.** Dummett's completeness theorem: a formula is a theorem of LC if and only if it is valid on all finite linearly ordered Kripke frames, equivalently on the standard Gödel algebra \[0, 1\].

**How the definition helps.** In a Kripke frame, (A → B) ∨ (B → A) holds exactly when any two successors of a world are comparable, forcing connected components to be linear chains (our own). Because every finite chain embeds into \[0, 1\], Gödel–Dummett logic also coincides with infinite-valued Gödel fuzzy logic.

**Wikipedia:** [Gödel logic](https://en.wikipedia.org/wiki/G%C3%B6del_logic), [Intermediate logic](https://en.wikipedia.org/wiki/Intermediate_logic). It says: “Specifically, Gödel logics are: logics of linearly-ordered Heyting algebras logics of (classes of) linearly ordered and countable intuitionistic Kripke structures with constant domains”

**Sources:**

- Dummett, A Propositional Calculus with Denumerable Matrix (1959)

### Hilbert's ε-operator gives quantifiers and choice from one axiom

**Remember:** The ε-axiom P(a) → P(εx.P(x)) picks a witness whenever one exists, unifying ∃ and the axiom of choice.

*True by definition.* Rank \#8785. MSC 03B10 (Classical first-order logic), 03E25. arXiv math.LO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Hilbert's ε-operator gives a term εx.P(x) for each property P(x), with the ε-axiom P(a) → P(εx.P(x)). In words: if anything has the property, then the chosen term εx.P(x) has it.

**Problem.** With the ε-axiom, ∃x P(x) is equivalent to P(εx.P(x)). For any family (Aᵤ) of inhabited sets, u ↦ εx.(x ∈ Aᵤ) is a choice function.

**How the definition helps.** If P has a witness, the ε-axiom gives P(εx.P(x)). Conversely, that term itself witnesses the existential statement (our own). Applying the same rule to membership in each inhabited Aᵤ gives the required choice function (our own).

**nLab:** [choice operator](https://ncatlab.org/nlab/show/choice+operator). It says: “This has the advantage of also allowing the existential and universal quantifiers to be constructed explicitly, since ∃x translates to P(ε<sub>x</sub>(P(x))).”

**Sources:**

- [David Hilbert, Über das Unendliche, Mathematische Annalen 95 (1926)](https://doi.org/10.1007/BF01206605)

### Restricting to two variables makes relational first-order logic decidable

**Remember:** Limiting function-free first-order formulas to two reusable variables forces finite models and decidability.

*Rules out counterexamples.* Rank \#12146. MSC 03B25 (Decidability of theories and sets of sentences), 03B70. arXiv math.LO, cs.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Two-variable logic (FO²) is the fragment of relational first-order logic (without function symbols) in which every formula uses at most two distinct variable symbols, though they may be re-quantified.

**Problem.** Mortimer's theorem: FO² has the finite model property and its satisfiability problem is decidable (NEXPTIME-complete), whereas three-variable logic is undecidable.

**How the definition helps.** With only two variables, formulas cannot assert transitivity of a binary relation, so every satisfiable formula can be collapsed to a bounded finite model over atomic 1-types (our own). Allowing a third variable restores transitivity and lets formulas encode Turing machine grids.

**Wikipedia:** [Two-variable logic](https://en.wikipedia.org/wiki/Two-variable_logic). It says: “Some important problems about two-variable logic, such as satisfiability and finite satisfiability, are decidable.”

**Sources:**

- Mortimer, On Languages with Two Variables (1975)

### Cox's plausibility postulates force logical degrees of belief to be probabilities

**Remember:** Requiring real-valued plausibilities to combine consistently with logic forces them to be isomorphic to probability.

*Makes the theorem clean to state or prove.* Rank \#5008. MSC 03B48 (Probability and inductive logic), 60A05, 62A01. arXiv math.LO, math.PR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Cox's postulates represent the plausibility of proposition A given B as a real number that obeys monotone functional rules for negation and conjunction consistent with classical Boolean equivalence.

**Problem.** Cox's theorem: under regularity assumptions, any plausibility scale satisfying these logical consistency postulates is strictly increasing-reparametrizable to a conditional probability function obeying the sum and product rules.

**How the definition helps.** Associativity of conjunction (A ∧ B) ∧ C = A ∧ (B ∧ C) translates directly into the associativity functional equation F(F(x, y), z) = F(x, F(y, z)), whose continuous monotone solutions rescale to multiplication (our own). Negation consistency then yields the sum rule.

**Wikipedia:** [Cox's theorem](https://en.wikipedia.org/wiki/Cox%27s_theorem). It says: “Cox's theorem, named after the physicist Richard Threlkeld Cox, is a derivation of the laws of probability theory from a certain set of postulates.”

**Sources:**

- Cox, Probability, Frequency and Reasonable Expectation (1946)

### Left-continuous t-norms with residua unify standard-complete fuzzy logics

**Remember:** Defining conjunction by a left-continuous t-norm and implication as its residuum gives \[0, 1\] completeness cleanly.

*True by definition.* Rank \#10184. MSC 03B52 (Fuzzy logic; logic of vagueness), 03B50, 06D72. arXiv math.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A t-norm fuzzy logic evaluates conjunction by a commutative, associative, monotone binary operation \* on \[0, 1\] with identity 1; requiring \* to be left-continuous guarantees a unique residuated implication x → y = sup{z : z \* x ≤ y}.

**Problem.** Left-continuity is the exact condition making the residuation law (z \* x ≤ y iff z ≤ x → y) hold on \[0, 1\], yielding standard completeness for Hájek's BL and Esteva–Godo's MTL.

**How the definition helps.** Left-continuity means \* preserves arbitrary suprema, so the adjoint residuum exists automatically by lattice adjunction and makes modus ponens sound (our own). Choosing minimum, Łukasiewicz, or product t-norm recovers Gödel, Łukasiewicz, and Product fuzzy logics as special cases.

**Wikipedia:** [T-norm fuzzy logics](https://en.wikipedia.org/wiki/T-norm_fuzzy_logics). It says: “In order to generate a well-behaved implication, the t-norms are usually required to be left-continuous; logics of left-continuous t-norms further belong in the class of substructural logics, among which they are marked with the validity of the law of prelinearity, (A → B) ∨ (B → A).”

**Sources:**

- Hájek, Metamathematics of Fuzzy Logic (1998)

### Streams as a terminal coalgebra make unique corecursion definitional

**Remember:** Defining streams as the terminal coalgebra of head-and-tail makes unique stream generation hold by definition.

*True by definition.* Rank \#8908. MSC 03B38 (Type theory). arXiv math.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A stream coalgebra is a set of states S with an output map S → A and a next-state map S → S. Streams form the terminal one: every stream coalgebra has exactly one map into streams that preserves output and next state (our own).

**Problem.** Given an output and a next state for every state, exactly one map from states to streams respects both operations.

**How the definition helps.** The theorem is terminality read in words (our own). A map preserves the two operations exactly when each state's stream has the current output as head and the next state's stream as tail (our own).

**nLab:** [coinductive type](https://ncatlab.org/nlab/show/coinductive+type). It says: “it is possible instead to dualize the alternative characterization of inductive types as initial algebras for a notion of coinductive types as terminal coalgebras”

**Sources:**

- [Ahrens, Capriotti and Spadotti (2015), Non-wellfounded Trees in Homotopy Type Theory, TLCA 2015, LIPIcs 38](https://doi.org/10.4230/LIPIcs.TLCA.2015.17)

### Terms without head normal form, not normal form, are meaningless

**Remember:** Equating unsolvable terms (no head normal form) stays consistent via Böhm trees, while equating non-normal terms collapses.

*Rules out counterexamples.* Rank \#11541. MSC 03B40 (Combinatory logic and lambda calculus), 68N18. arXiv cs.LO, cs.PL. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A head normal form is a λ-term λx₁…xₙ. y M₁ … Mₖ with a variable y at its head, where n, k ≥ 0 (our own). A λ-term is unsolvable if no sequence of β-reductions takes it to a head normal form (our own).

**Problem.** Equating all unsolvable terms, those without a head normal form, gives a consistent theory of the untyped λ-calculus. Equating all terms without a normal form, as Church proposed, is inconsistent.

**How the definition helps.** Unsolvable terms never expose a head variable, so Böhm-tree semantics can send them all to ⊥ and still separate distinct heads, which gives consistency (our own). Terms without a normal form can still have a head: with Ω = (λx.xx)(λx.xx), the terms λx.xKΩ and λx.xSΩ give K and S when applied to K (our own). Equating these two terms would thus equate K and S, which collapses the calculus (our own).

**Wikipedia:** [Böhm tree](https://en.wikipedia.org/wiki/B%C3%B6hm_tree). It says: “We thus see that not all non-normalizing terms are equivalent.”

**Sources:**

- [H. P. Barendregt, The type free lambda calculus, in Handbook of Mathematical Logic, North-Holland 1977, 1091–1132](https://doi.org/10.1016/S0049-237X(08)71129-7)

### AGM postulates characterize rational belief revision by plausibility spheres

**Remember:** Axiomatizing minimal-change revision and contraction via AGM postulates matches choosing closest worlds in a sphere system.

*Makes the theorem clean to state or prove.* Rank \#7800. MSC 03B42 (Logics of knowledge and belief (including belief change)), 68T27. arXiv cs.LO, cs.AI. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The AGM framework models a belief state as a deductively closed set K and axiomatizes rational expansion, contraction (K ÷ φ), and revision (K \* φ) by minimal-change postulates linked by the Levi identity K \* φ = (K ÷ ¬φ) + φ.

**Problem.** Grove's representation theorem: an operator satisfies the AGM revision postulates if and only if it selects the models of φ in the innermost sphere of a nested plausibility ordering around K.

**How the definition helps.** The AGM postulates capture inclusion, consistency, extensionality, and minimal loss of prior beliefs without prescribing a mechanism; Grove's theorem shows they are equivalent to minimizing distance to K in a total preorder of worlds (our own).

**Wikipedia:** [Belief revision](https://en.wikipedia.org/wiki/Belief_revision). It says: “Three operations are considered: expansion (addition of a belief without a consistency check), revision (addition of a belief while maintaining consistency), and contraction (removal of a belief).”

**Sources:**

- Alchourrón, Gärdenfors &amp; Makinson, On the Logic of Theory Change (1985)

### Reiter extensions formalize non-monotonic default reasoning as fixed points

**Remember:** Defining extensions as fixed points of consistent default rules makes defeasible conclusions withdrawable on new facts.

*Makes the theorem clean to state or prove.* Rank \#7994. MSC 03B60 (Other nonclassical logic), 68T27. arXiv cs.LO, cs.AI. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A default rule α : β₁,…,βₙ / γ says that if prerequisite α is proved and each justification βᵢ is consistent with the final belief set E, then conclude γ; a Reiter extension is a fixed point E of closing the facts under applicable defaults.

**Problem.** Default logic supports non-monotonic reasoning: adding a new exception can invalidate a justification and retract prior default conclusions, while normal defaults (α : γ / γ) always guarantee at least one extension.

**How the definition helps.** Checking consistency against the target fixed point E instead of the current stage keeps mutually conflicting defaults from firing together, splitting incompatible defaults into separate extensions (our own).

**Wikipedia:** [Default logic](https://en.wikipedia.org/wiki/Default_logic). It says: “Default logic is a non-monotonic logic proposed by Raymond Reiter to formalize reasoning with default assumptions.”

**Sources:**

- Reiter, A Logic for Default Reasoning (1980)

### Description logics restrict to concepts and roles to keep ontologies decidable

**Remember:** Restricting ontology axioms to unary concepts and binary roles (guarded modal syntax) keeps subsumption decidable.

*Rules out counterexamples.* Rank \#8626. MSC 03B80 (Other applications of logic), 68T30. arXiv cs.LO, cs.AI. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Description logics are fragments of first-order logic built from unary predicates (concepts) and binary predicates (roles) via restricted quantifiers ∀R.C and ∃R.C, forming a notational variant of multimodal logic.

**Problem.** Core reasoning tasks—concept satisfiability, subsumption, and ontology consistency—are decidable via tableau algorithms, powering semantic-web standards like OWL.

**How the definition helps.** Guarding every quantifier by a binary role edge forces the tree-model property, so tableau expansion terminates on finite tree-like countermodels instead of encoding undecidable grids (our own).

**Wikipedia:** [Description logic](https://en.wikipedia.org/wiki/Description_logic). It says: “Many DLs are more expressive than propositional logic but less expressive than first-order logic. In contrast to the latter, the core reasoning problems for DLs are (usually) decidable, and efficient decision procedures have been designed and implemented for these problems.”

**Sources:**

- Baader, Calvanese, McGuinness, Nardi &amp; Patel-Schneider, The Description Logic Handbook (2003)

### Contractible fibers make being an equivalence a mere proposition

**Remember:** Defining f to be an equivalence via contractible fibers ensures the proof of equivalence is unique up to homotopy.

*Rules out counterexamples.* Rank \#9761. MSC 03B38 (Type theory). arXiv math.LO, math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A function f is an equivalence if every fiber of f is contractible, that is, has a center with a path to every point. The fiber over y is the type of pairs (x, p) with p a path from f(x) to y. Equivalently, f is bi-invertible: it has a left inverse and a separate right inverse, each up to homotopy.

**Problem.** With either definition and function extensionality, the type of proofs that f is an equivalence is a mere proposition. That is, any two such proofs are equal, so two equivalences with equal underlying functions are equal.

**How the definition helps.** Contractibility of each fiber is a mere proposition, and function extensionality keeps this for the whole family of fibers (our own). The type of bi-invertibility data is equivalent to it (our own). The naive definition, one inverse with two homotopies, fails: it can carry extra loop data, as for the identity on the circle (our own).

**nLab:** [equivalence of types](https://ncatlab.org/nlab/show/equivalence+of+types). It says: “Moreover, at least if we assume function extensionality, the evident types of "homotopy isomorphisms" and of functions with contractible fibers are equivalent and are h-propositions.”

**Sources:**

- [Vladimir Voevodsky, Univalent Foundations Project (2010), a modified version of an NSF grant application, p. 8 and p. 10](http://www.math.ias.edu/~vladimir/Site3/Univalent_Foundations_files/univalent_foundations_project.pdf)
- [The Univalent Foundations Program, Homotopy Type Theory: Univalent Foundations of Mathematics, Institute for Advanced Study (2013)](https://homotopytypetheory.org/book/)

### Bisimulations mirror the diamond clause to preserve modal truth

**Remember:** Relating worlds with matching atoms and matched successors makes modal invariance hold by formula induction.

*True by definition. Confidence: medium.* Rank \#9246. MSC 03B45 (Modal logic (including the logic of norms)), 03B42, 68Q85. arXiv math.LO, cs.LO. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A bisimulation is a relation between worlds of two Kripke models such that related worlds agree on every propositional variable. For each accessibility relation, every successor of either related world must have a related successor of the other.

**Problem.** Two worlds related by a bisimulation satisfy the same modal formulas.

**How the definition helps.** The back-and-forth clause is exactly what the truth clause for ◇ needs, so induction on the formula goes through (our own). Variables and Boolean connectives are immediate, and for ◇ a witnessing successor on one side has a related successor on the other side (our own).

**Paper or page:** [Open Logic Project: Applied Modal Logic: Epistemic Logic](https://builds.openlogicproject.org/open-logic-complete.pdf). It says: “If ⟨M₁, w₁⟩ ↔︎ ⟨M₂, w₂⟩, then for every formula A, we have that M₁, w₁ ⊩ A iff M₂, w₂ ⊩ A.”

**Sources:**

- [The Open Logic Project, The Open Logic Text (complete build)](https://builds.openlogicproject.org/open-logic-complete.pdf)

### Abstract algebraic logic transfers deduction theorems to algebra

**Remember:** Mutually inverse translations between formulas and equations equate a logic's metalogical rules to algebraic laws.

*Makes the theorem clean to state or prove.* Rank \#11211. MSC 03B22 (Abstract deductive systems), 03G27. arXiv math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** In abstract algebraic logic, a deductive system is algebraizable (Blok–Pigozzi) when structural translations map formulas to sets of equations and equations back to formulas so that derivability matches equational consequence in a quasivariety.

**Problem.** For an algebraizable logic, metalogical properties such as the deduction theorem and Craig interpolation correspond directly to algebraic properties like definable principal congruences and amalgamation.

**How the definition helps.** The mutually inverse translations induce an isomorphism between the lattice of theories of the logic and the congruence lattice of its Lindenbaum–Tarski algebra (our own). Hard syntactic metatheorems can thus be proved or refuted purely algebraically.

**Wikipedia:** [Abstract algebraic logic](https://en.wikipedia.org/wiki/Abstract_algebraic_logic). It says: “In mathematical logic, abstract algebraic logic is the study of the algebraization of deductive systems arising as an abstraction of the well-known Lindenbaum–Tarski algebra, and how the resulting algebras are related to logical systems.”

**Sources:**

- Blok &amp; Pigozzi, Algebraizable Logics (1989)

### Relevance logic drops weakening to enforce variable sharing in implications

**Remember:** Omitting weakening forces every derivable implication A → B to share a propositional variable, blocking explosion.

*Rules out counterexamples.* Rank \#9104. MSC 03B47 (Substructural logics (including relevance, entailment, linear logic, Lambek calculus, BCK and BCI logics)). arXiv math.LO. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Relevance logic is a substructural logic that rejects the structural rule of weakening so that every premise of an implication must actually be used in deriving its consequent.

**Problem.** Belnap's variable-sharing property holds: if A → B is a theorem of relevance logic R or E, then A and B share at least one propositional variable, ruling out both A → (B → A) and (A ∧ ¬A) → B.

**How the definition helps.** Without weakening, irrelevant hypotheses cannot be smuggled into a derivation, and a small four-valued or Routley–Meyer ternary-frame model separates disjoint variable sets directly (our own).

**Wikipedia:** [Relevance logic](https://en.wikipedia.org/wiki/Relevance_logic). It says: “Relevance logic, also called relevant logic, is a kind of non-classical logic requiring the antecedent and consequent of implications to be relevantly related.”

**Sources:**

- Anderson &amp; Belnap, Entailment: The Logic of Relevance and Necessity (1975)

### Categorial grammar turns grammatical parsing into directional type cancellation

**Remember:** Assigning words directional slash types A\\B and B/A makes sentence parsing coincide with non-commutative deduction.

*True by definition.* Rank \#8672. MSC 03B65 (Logic of natural languages), 03B47, 91F20. arXiv cs.CL, math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Categorial grammar (and the Lambek calculus) assigns words directional functional types—A/B seeking a B on the right and B\\A seeking a B on the left—so adjacent constituents combine like function and argument.

**Problem.** Syntax and semantic composition align in one derivation, and the associative Lambek calculus recognizes exactly the context-free languages (Pentus's theorem).

**How the definition helps.** Dropping the exchange rule splits implication into left and right residuals that track word order automatically, while Curry–Howard reads off the sentence's λ-calculus meaning straight from the parse tree (our own).

**Wikipedia:** [Categorial grammar](https://en.wikipedia.org/wiki/Categorial_grammar). It says: “Categorial grammar is a family of formalisms in natural language syntax that share the central assumption that syntactic constituents combine as functions and arguments.”

**Sources:**

- Lambek, The Mathematics of Sentence Structure (1958)

### Multimodal logic combines modalities over shared worlds via independent relations

**Remember:** Giving each modality its own relation on one Kripke frame lets fused logics keep completeness and decidability.

*Makes the theorem clean to state or prove.* Rank \#11176. MSC 03B62 (Combined logics), 03B45. arXiv math.LO, cs.LO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A multimodal logic combines multiple primitive modal operators □₁,…,□ₙ interpreted over a single Kripke frame equipped with separate accessibility relations R₁,…,Rₙ; the fusion L₁ ⊗ L₂ takes their union with no interaction axioms.

**Problem.** Kracht–Wolter transfer theorem: the fusion of consistent Kripke-complete (or decidable, or FMP) modal logics automatically preserves Kripke completeness, decidability, and the finite model property.

**How the definition helps.** Without cross-modality axioms, countermodels for each component logic can be grafted onto one another at shared worlds like a tree without interfering with the other relations (our own). Adding interaction axioms such as commutativity (products) breaks transfer and can cause undecidability.

**Wikipedia:** [Multimodal logic](https://en.wikipedia.org/wiki/Multimodal_logic). It says: “A multimodal logic is a modal logic that has more than one primitive modal operator. They find substantial applications in theoretical computer science.”

**Sources:**

- Kracht &amp; Wolter, Properties of Independently Axiomatizable Bimodal Logics (1991)

### Untruncated Σ-types make type-theoretic choice a theorem

**Remember:** When an existential witness is a dependent pair (y, p), projections extract a choice function directly.

*True by definition.* Rank \#1918. MSC 03B38 (Type theory), 03E25. arXiv math.LO. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** An untruncated existential witness for R(x, y) is a pair consisting of y and a proof of R(x, y). A dependent function witnessing this existence for every x assigns such a pair to each x (our own).

**Problem.** Given g assigning each x ∈ A a pair (y, r) with y ∈ B and r witnessing R(x, y), a choice function exists. It assigns f(x) ∈ B with a witness of R(x, f(x)) for every x.

**How the definition helps.** Set f(x) to the first component of g(x) (our own). Its second component then has exactly the required type R(x, f(x)) (our own).

**nLab:** [type theoretic axiom of choice](https://ncatlab.org/nlab/show/type+theoretic+axiom+of+choice), [axiom of choice](https://ncatlab.org/nlab/show/axiom+of+choice). It says: “Despite its name, the type theoretic axiom of choice is provable in dependent type theory from the inference rules of dependent product types, dependent sum types, and identity types”

**Sources:**

- [The Univalent Foundations Program, Homotopy Type Theory: Univalent Foundations of Mathematics, Institute for Advanced Study (2013)](https://homotopytypetheory.org/book/)

### Ultrafilters make Łoś's theorem hold for every first-order formula

**Remember:** Requiring an ultrafilter to contain A or its complement handles negation, giving Łoś's theorem for all formulas.

*Rules out counterexamples. Confidence: medium.* Rank \#920. MSC 03C20 (Ultraproducts and related constructions). arXiv math.LO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** An ultrafilter on a set X is a family of subsets that is closed under finite intersections and supersets and does not contain ∅. It also contains A or its complement for every A ⊆ X. The ultraproduct of structures indexed by X identifies families of elements that agree on a set in the ultrafilter.

**Problem.** A first-order formula holds of an ultraproduct tuple exactly when its coordinate truth set belongs to the ultrafilter. In particular, an ultrapower of a model of T is again a model of T.

**How the definition helps.** The ultrafilter contains A or its complement, so the truth set of ¬φ lies in it exactly when that of φ does not. This is the negation step of the induction on formulas. Atoms hold by the product structure, conjunction uses intersections, and ∃ uses witnesses chosen coordinate by coordinate (our own). The filter on two indices whose only member is the whole set fails at negation for any sentence true at exactly one index (our own).

**nLab:** [ultrapower](https://ncatlab.org/nlab/show/ultrapower), [Łoś ultraproduct theorem](https://ncatlab.org/nlab/show/%C5%81o%C5%9B+ultraproduct+theorem). It says: “Here one needs all of the ultrafilter conditions, in particular one needs condition 4 in order to accommodate satisfaction of formulas involving instances of negation.”

**Sources:**

- [Hisashi Aratake, Sheaves of Structures, Heyting-Valued Structures, and a Generalization of Łoś's Theorem, 2020, arXiv:2012.04317](https://arxiv.org/abs/2012.04317)

### Stable theories forbid infinite definable orders to bound types

**Remember:** Forbidding any formula from defining an infinite half-graph bounds types and unlocks Shelah's non-forking.

*Rules out counterexamples.* Rank \#4388. MSC 03C45 (Classification theory, stability, and related concepts in model theory). arXiv math.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A complete first-order theory T is stable if no formula φ(x, y) has the order property—meaning there are no infinite sequences (a<sub>i</sub>), (b<sub>j</sub>) in a model of T with φ(a<sub>i</sub>, b<sub>j</sub>) holding iff i ≤ j. Equivalently, \|S(A)\| ≤ \|A\| for infinitely many cardinals \|A\|.

**Problem.** Shelah's stability dichotomy: unstable theories have the maximal number 2<sup>κ</sup> of non-isomorphic models of size κ, whereas stable theories admit a canonical symmetric independence relation (non-forking) enabling classification.

**How the definition helps.** An infinite definable order lets cuts proliferate into 2<sup>κ</sup> distinct types and models, while excluding the order property collapses Boolean combinations of definable sets into definable types with well-behaved rank and independence (our own).

**Wikipedia:** [Stable theory](https://en.wikipedia.org/wiki/Stable_theory). It says: “A common alternate definition of stable theories is that they do not have the order property.”

**Sources:**

- Shelah, S. (1978/1990). Classification Theory and the Number of Non-Isomorphic Models. North-Holland.

### Skolem hulls turn downward Löwenheim–Skolem into a closure

**Remember:** Closing A under witness-picking Skolem functions automatically passes Tarski–Vaught to give an elementary submodel.

*True by definition.* Rank \#901. MSC 03C30 (Other model constructions), 03C07. arXiv math.LO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Skolem function for a formula φ(y, x) returns a witness y for parameters x whenever one exists in M, and any element otherwise. Choose one for each formula. The Skolem hull of A is the least subset of M that contains A and is closed under all these functions, nullary ones included (our own).

**Problem.** Every structure M in a language σ has an elementary substructure containing a given set A, of size at most \|A\| + \|σ\| + ℵ₀ (the downward Löwenheim–Skolem theorem). An elementary substructure has the same first-order truths about its elements as M.

**How the definition helps.** The Skolem hull contains a witness for every existential statement with parameters in it that is true in M (our own). Taking the formulas y = f(x) shows that it is a substructure, and the Tarski–Vaught test then makes it elementary (our own). There are at most \|σ\| + ℵ₀ Skolem functions, each of finite arity, so countably many closure stages give the size bound (our own).

**Wikipedia:** [Löwenheim–Skolem theorem](https://en.wikipedia.org/wiki/L%C3%B6wenheim%E2%80%93Skolem_theorem), [Skolem normal form](https://en.wikipedia.org/wiki/Skolem_normal_form). It says: “The trick used in this proof is essentially due to Skolem, who introduced function symbols for the Skolem functions fᵩ into the language.”

**Sources:**

- [Löwenheim, L. (1915). Über Möglichkeiten im Relativkalkül. Mathematische Annalen 76, 447–470.](https://doi.org/10.1007/BF01458217)

### Ehrenfeucht–Fraïssé games turn inexpressibility into a strategy

**Remember:** Duplicator winning every n-round matching game proves two structures agree on all quantifier-rank-n sentences.

*Makes the theorem clean to state or prove.* Rank \#4511. MSC 03C40 (Interpolation, preservation, definability), 03C13. arXiv math.LO, cs.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In the n-round Ehrenfeucht–Fraïssé game on structures A and B, each round Spoiler picks an element in either structure and Duplicator answers in the other. Duplicator wins if the chosen elements satisfy the same atomic formulas in both, so each round mirrors one quantifier (our own).

**Problem.** If Duplicator has a winning strategy for n rounds, the structures agree on every sentence of quantifier depth at most n. Consequently, no first-order sentence defines even length among finite linear orders.

**How the definition helps.** Each quantifier is one move, so a winning strategy for n rounds keeps agreement through quantifier depth n, by the Ehrenfeucht–Fraïssé theorem (our own). On linear orders, Duplicator keeps corresponding gaps equal or both at least 2ʳ − 1 with r rounds left, matching short distances to the nearest end (our own). So orders of even and odd length at least 2ⁿ agree up to depth n (our own).

**Wikipedia:** [Ehrenfeucht–Fraïssé game](https://en.wikipedia.org/wiki/Ehrenfeucht%E2%80%93Fra%C3%AFss%C3%A9_game). It says: “It is easy to prove that if Duplicator wins this game for all finite n, that is, 𝔄 ∼ 𝔅, then 𝔄 and 𝔅 are elementarily equivalent.”

**Sources:**

- [Ehrenfeucht, A. (1961). An application of games to the completeness problem for formalized theories. Fundamenta Mathematicae 49, 129–141.](https://doi.org/10.4064/fm-49-2-129-141)

### Morley rank generalizes algebraic dimension to prove uncountable categoricity

**Remember:** Assigning Cantor–Bendixson rank to definable sets turns ω-stability into dimension theory for Morley's theorem.

*Makes the theorem clean to state or prove.* Rank \#3140. MSC 03C35 (Categoricity and completeness of theories), 03C45. arXiv math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Morley rank assigns an ordinal to each nonempty definable set X inductively: RM(X) ≥ α + 1 if X contains infinitely many pairwise disjoint definable subsets of Morley rank ≥ α (with RM(X) = 0 for finite nonempty sets).

**Problem.** Morley's categoricity theorem: a countable theory categorical in one uncountable cardinal is totally transcendental (every formula has ordinal Morley rank) and hence categorical in every uncountable cardinal.

**How the definition helps.** Finite-rank minimal sets behave like irreducible algebraic curves (strongly minimal sets), letting every uncountable model be prime and atomic over a basis of fixed cardinality (our own). Uniqueness of the basis dimension then forces uniqueness of the model at every uncountable size.

**Wikipedia:** [Morley rank](https://en.wikipedia.org/wiki/Morley_rank). It says: “In mathematical logic, Morley rank, introduced by Michael D. Morley (1965), is a means of measuring the size of a subset of a model of a theory, generalizing the notion of dimension in algebraic geometry.”

**Sources:**

- Morley, Categoricity in Power (1965)

### Existential second-order logic characterizes NP without Turing machines

**Remember:** Quantifying existentially over finite relations captures polynomial-time certificates, making ESO = NP.

*Makes the theorem clean to state or prove.* Rank \#2808. MSC 03C13 (Model theory of finite structures), 68Q19, 03D15. arXiv cs.LO, cs.CC. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Existential second-order logic (∃SO) consists of formulas ∃R₁…∃Rₖ φ where Rᵢ range over relations on a finite structure and φ is first-order.

**Problem.** Fagin's theorem: a class of finite structures is decidable in nondeterministic polynomial time (NP) if and only if it is definable by a sentence of existential second-order logic.

**How the definition helps.** A finite relation Rᵢ of fixed arity has size polynomial in the domain, so guessing Rᵢ matches guessing a polynomial certificate (or an entire accepting Turing tableau) while the first-order φ verifies local consistency in polynomial time (our own).

**Wikipedia:** [Fagin's theorem](https://en.wikipedia.org/wiki/Fagin%27s_theorem). It says: “The theorem states that the set of all properties expressible in existential second-order logic is precisely the complexity class NP.”

**Sources:**

- Fagin, Generalized First-Order Spectra and Polynomial-Time Recognizable Sets (1974)

### Finite type spaces characterize ℵ₀-categoricity (Ryll-Nardzewski)

**Remember:** Having finitely many n-types isolates every type by a single formula, letting back-and-forth make countable models unique.

*Makes the theorem clean to state or prove.* Rank \#6185. MSC 03C15 (Model theory of denumerable and separable structures), 03C35. arXiv math.LO. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A complete countable theory T is ℵ₀-categorical (ω-categorical) when all its countably infinite models are isomorphic; its n-type space Sₙ(T) consists of all complete consistent n-variable formula sets.

**Problem.** Engeler–Ryll-Nardzewski–Svenonius theorem: a complete countable theory with infinite models is ℵ₀-categorical iff Sₙ(T) is finite for every n iff every countable model's automorphism group is oligomorphic.

**How the definition helps.** When Sₙ(T) is finite, every type is isolated by one formula separating it from the finitely many others, so every countable model is atomic and any two are isomorphic by back-and-forth (our own). Conversely, an infinite Sₙ(T) yields a non-isolated type that one countable model realizes and another omits.

**Wikipedia:** [Omega-categorical theory](https://en.wikipedia.org/wiki/Omega-categorical_theory). It says: “In 1959 Erwin Engeler, Czesław Ryll-Nardzewski and Lars Svenonius, proved several independently. Despite this, the literature still widely refers to the Ryll-Nardzewski theorem as a name for these conditions.”

**Sources:**

- Ryll-Nardzewski, On the Categoricity in Power ≤ ℵ₀ (1959)

### Henselian valued fields transfer completeness to ℚ<sub>p</sub> (Ax–Kochen–Ershov)

**Remember:** Lifting simple residue roots lets Ax–Kochen transfer elementary truth between ℚ<sub>p</sub> and 𝔽<sub>p</sub>((t)) for large p.

*Makes the theorem clean to state or prove.* Rank \#2564. MSC 03C60 (Model-theoretic algebra), 11S05. arXiv math.LO, math.NT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A valued field is Henselian if its valuation ring satisfies Hensel's lemma: every simple root of a polynomial over the residue field lifts uniquely to a root in the valuation ring.

**Problem.** Ax–Kochen–Ershov theorem: the first-order theory of an unramified characteristic-0 Henselian valued field is determined by its residue field and value group, proving Artin's conjecture on ℚ<sub>p</sub> for all but finitely many primes p.

**How the definition helps.** Any non-principal ultraproduct of ℚ<sub>p</sub> and the corresponding ultraproduct of 𝔽<sub>p</sub>((t)) are both characteristic-0 Henselian fields with the same residue field and value group, hence elementarily equivalent by AKE (our own). Transferring Chevalley–Warning on 𝔽<sub>p</sub>((t)) via Łoś's theorem yields nontrivial zeros in ℚ<sub>p</sub> for all sufficiently large primes.

**Wikipedia:** [Henselian ring](https://en.wikipedia.org/wiki/Henselian_ring), [Ax–Kochen theorem](https://en.wikipedia.org/wiki/Ax%E2%80%93Kochen_theorem). It says: “The Ax–Kochen theorem, named for James Ax and Simon B. Kochen, states that for each positive integer d there is a finite set Yd of prime numbers, such that if p is any prime not in Yd then every homogeneous polynomial of degree d over the p-adic numbers in at least d2 + 1 variables has a nontrivial zero.”

**Sources:**

- Ax &amp; Kochen, Diophantine Problems over Local Fields I (1965)

### Craig interpolation gives Beth explicit definability as a corollary

**Remember:** An interpolant between two copies of an implicit definition mentions neither copy, yielding an explicit definition.

*True by definition. Confidence: medium.* Rank \#3797. MSC 03C40 (Interpolation, preservation, definability), 03B45. arXiv cs.LO, math.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Craig interpolation says that whenever φ ⊨ ψ, some formula θ in only their shared nonlogical symbols has φ ⊨ θ and θ ⊨ ψ. A formula φ implicitly fixes p if any two models of φ that agree on the other symbols agree on p (our own).

**Problem.** For propositional logics with classical Boolean connectives and uniform renaming, Craig interpolation gives Beth definability. Every propositional symbol implicitly fixed by a formula has an explicit definition using its other symbols.

**How the definition helps.** Implicit definability is an entailment between two copies of φ, so its interpolant is an explicit definition (our own). With q fresh, φ(p) ∧ p ⊨ φ(q) → q, and an interpolant θ mentions neither p nor q (our own). Then φ(p) ∧ p ⊨ θ and, renaming q to p, φ(p) ∧ θ ⊨ p, so φ(p) ⊨ p ↔︎ θ (our own).

**Paper or page:** [Interpolation for the two-way modal mu-calculus](https://arxiv.org/abs/2505.12899v3), [Propositional Dynamic Logic has Craig Interpolation: a tableau-based proof](https://arxiv.org/abs/2503.13276v1). It says: “The two-way modal μ-calculus has the Craig interpolation property and, as a corollary, the Beth definability property.”

**Sources:**

- [Interpolation for the two-way modal mu-calculus, arXiv:2505.12899 (2025)](https://arxiv.org/abs/2505.12899v3)
- [William Craig, Three uses of the Herbrand-Gentzen theorem in relating model theory and proof theory, Journal of Symbolic Logic 22 (1957)](https://doi.org/10.2307/2963594)

### Order indiscernibles build models of every size with prescribed symmetries

**Remember:** Generating Skolem hulls from order-indiscernibles turns every order automorphism of the spine into a model automorphism.

*True by definition.* Rank \#3696. MSC 03C30 (Other model constructions), 03C50. arXiv math.LO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A linearly ordered subset I of a structure M is a set of order indiscernibles if any two strictly increasing n-tuples from I satisfy the exact same first-order formulas in M.

**Problem.** Ehrenfeucht–Mostowski theorem: every theory with an infinite model has models of every infinite size containing any linear order I as indiscernibles, so every automorphism of I extends to an automorphism of the model.

**How the definition helps.** Compactness plus Ramsey's theorem produces indiscernible skeletons for every finite set of formulas, and taking the Skolem hull over I fixes the full elementary diagram from I's order alone (our own). Any order-preserving bijection of I then lifts canonically to the hull.

**Wikipedia:** [Ehrenfeucht–Mostowski theorem](https://en.wikipedia.org/wiki/Ehrenfeucht%E2%80%93Mostowski_theorem), [Indiscernibles](https://en.wikipedia.org/wiki/Indiscernibles). It says: “A linearly ordered set X is called a set of indiscernibles of a model if the truth of a statement about elements of X depends only on their order.”

**Sources:**

- Ehrenfeucht &amp; Mostowski, Models of Axiomatic Theories Admitting Automorphisms (1956)

### Types as ultrafilters of formulas make the Stone type space compact

**Remember:** Viewing complete types as ultrafilters of formulas modulo T makes type spaces compact Stone spaces.

*True by definition.* Rank \#3218. MSC 03C07 (Basic properties of first-order languages and structures), 06E15. arXiv math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A complete type in variables x of a classical first-order theory T is an ultrafilter on the Boolean algebra of x-formulas modulo provable equivalence in T. Each formula gives a basic open set: the types that contain it.

**Problem.** The space of complete types of a first-order theory is compact.

**How the definition helps.** This makes the type space exactly the Stone space of the formula algebra. Stone spaces are compact, by the ultrafilter lemma (our own).

**nLab:** [type (in model theory)](https://ncatlab.org/nlab/show/type+%28in+model+theory%29). It says: “By Stone duality, the set of all complete x-types of a theory T inherits a Stone topology”

**Sources:** none listed.

### Finite amalgamation builds a unique ultrahomogeneous Fraïssé limit

**Remember:** A countable class of finite structures with HP, JEP, and amalgamation yields a unique countable homogeneous limit.

*Makes the theorem clean to state or prove.* Rank \#4043. MSC 03C15 (Model theory of denumerable and separable structures), 03C50, 20B27. arXiv math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Fraïssé class is a nonempty, essentially countable class K of finitely generated structures closed under substructures (HP), joint embedding (JEP), and amalgamation (AP: any two extensions of A ∈ K glue inside some D ∈ K).

**Problem.** Fraïssé's theorem: every Fraïssé class K is the age of a unique countable ultrahomogeneous structure Flim(K)—recovering (ℚ, &lt;), the Rado random graph, and the countable atomless Boolean algebra in one theorem.

**How the definition helps.** Amalgamation supplies the exact extension step needed to build a countable union witnessing every finite extension, and back-and-forth turns that one-point extension property into uniqueness and ultrahomogeneity (our own).

**Wikipedia:** [Fraïssé limit](https://en.wikipedia.org/wiki/Fra%C3%AFss%C3%A9_limit). It says: “In that case, we say that K is a Fraïssé class, and there is a unique (up to isomorphism), countable, homogeneous structure Flim(K) whose age is exactly K.”

**Sources:**

- Fraïssé, R. (1954). Sur l'extension aux relations de quelques propriétés des ordres. Ann. Sci. ÉNS 71, 363–388.
- Hodges, W. (1993). Model Theory. Cambridge University Press.

### Henkin semantics gives second-order logic a complete proof system

**Remember:** Letting second-order quantifiers range over chosen relation collections reduces second-order logic to first-order.

*Makes the theorem clean to state or prove.* Rank \#2956. MSC 03C85 (Second- and higher-order model theory), 03B16. arXiv math.LO. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Henkin model of second-order logic gives a domain and, for each arity, a chosen collection of relations satisfying the comprehension axioms. Relation quantifiers range only over the chosen collections (our own).

**Problem.** With Henkin semantics, the standard first-order deductive system is sound, complete and effective for second-order logic. With standard semantics no such system exists, by Gödel's incompleteness theorem.

**How the definition helps.** Each collection then acts as one more first-order sort with an application relation, so first-order soundness and completeness apply (our own). Standard semantics uses all relations, which makes second-order arithmetic categorical (our own). A complete effective system would then list all true arithmetic sentences, which Gödel's theorem forbids (our own).

**Wikipedia:** [Second-order logic](https://en.wikipedia.org/wiki/Second-order_logic). It says: “Henkin proved that the standard deductive system for first-order logic is sound, complete, and effective for second-order logic with Henkin semantics”

**Sources:**

- [Henkin, L. (1950). Completeness in the theory of types. Journal of Symbolic Logic 15, 81–91.](https://doi.org/10.2307/2266967)

### Elementary diagrams turn elementary embeddings into models of one theory

**Remember:** Listing every true sentence with constants for M makes models of ElDiag(M) coincide with elementary extensions.

*True by definition.* Rank \#3716. MSC 03C07 (Basic properties of first-order languages and structures), 03C30. arXiv math.LO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The elementary diagram of a structure M is the set of all sentences true in M, in the language with a new constant naming each element of M.

**Problem.** A structure N in the expanded language models the elementary diagram of M exactly when the named values define an elementary embedding M → N. This embedding preserves and reflects every first-order formula in the original language.

**How the definition helps.** N satisfies the diagram exactly when every true statement about named elements of M stays true of their values in N, which is what an elementary embedding requires (our own). The diagram holds each such sentence or its negation, so truth is reflected too, and the sentences a ≠ b give injectivity (our own).

**nLab:** [diagram of a first-order structure](https://ncatlab.org/nlab/show/diagram+of+a+first-order+structure). It says: “The elementary diagram of M, written EDiag(M), is the set of all ℒ-sentences possibly using constants cₘ which are true in M”

**Sources:** none listed.

### Small parameter sets make κ-saturated models exist and unique by size

**Remember:** Realizing types over sets of size &lt; κ avoids the diagonal type x ≠ m and lets back-and-forth build isomorphisms.

*Rules out counterexamples.* Rank \#4711. MSC 03C50 (Models with special properties (saturated, rigid, etc.)). arXiv math.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A model M is κ-saturated if it realizes every complete type, a consistent description of a possible element, over every parameter set of size less than κ. M is saturated if it is \|M\|-saturated.

**Problem.** Any two saturated models of a complete theory with the same cardinality are isomorphic. Without the limit on the size of parameter sets, no infinite model would be saturated.

**How the definition helps.** Small parameter sets let saturation extend a partial elementary bijection by one element on either side, so a back-and-forth construction gives the isomorphism (our own). Over all of an infinite M, the formulas x ≠ m for m ∈ M are finitely satisfiable (our own). By compactness they extend to a complete type that M does not realize (our own).

**Wikipedia:** [Saturated model](https://en.wikipedia.org/wiki/Saturated_model). It says: “The reason we only require parameter sets that are strictly smaller than the model is trivial: without this restriction, no infinite model is saturated.”

**Sources:**

- [Morley, M.; Vaught, R. (1962). Homogeneous universal models. Mathematica Scandinavica 11, 37–57.](https://doi.org/10.7146/math.scand.a-10648)

### Non-isolated types power the omitting types theorem in countable languages

**Remember:** No single formula forces a non-isolated type, so a countable Henkin construction lets every tuple miss it.

*Rules out counterexamples. Confidence: medium.* Rank \#3880. MSC 03C50 (Models with special properties (saturated, rigid, etc.)), 03C07. arXiv math.LO. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A type p is isolated if one formula consistent with the theory implies every formula in p. A model omits p if no tuple in it satisfies all formulas of p.

**Problem.** For a consistent theory in a countable language, any non-isolated type in finitely many variables is omitted by some at most countable model.

**How the definition helps.** A non-isolated type has no single formula forcing it, so a Henkin construction can make each named tuple miss some formula of the type at a finite stage (our own). A countable language gives countably many such tasks, so all of them can be met (our own). An isolated type cannot be omitted in a complete theory, since its isolating formula is realized in every model (our own).

**Wikipedia:** [Type (model theory)](https://en.wikipedia.org/wiki/Type_%28model_theory%29). It says: “The omitting types theorem says that conversely if p is not isolated then there is a countable model omitting p (provided that the language is countable).”

**Sources:** none listed.

### Coded initial segments prove no nonstandard PA model is computable

**Remember:** Overspill codes a computably inseparable pair by prime divisibility inside any nonstandard PA model, refuting computability.

*Rules out counterexamples.* Rank \#7383. MSC 03C62 (Models of arithmetic and set theory), 03C57, 03F30. arXiv math.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A nonstandard model M of Peano arithmetic is a model containing infinite elements beyond the standard initial segment ℕ; it is recursive (computable) if its domain can be identified with ℕ so that +<sup>M</sup> and ·<sup>M</sup> are computable functions.

**Problem.** Tennenbaum's theorem: no countable nonstandard model of first-order Peano arithmetic has computable addition or computable multiplication.

**How the definition helps.** Take two computably inseparable c.e. sets A and B; PA proves every finite prefix is coded by prime divisibility, so overspill yields a nonstandard element c whose standard prime divisors separate A from B (our own). If +<sup>M</sup> or ·<sup>M</sup> were computable, testing p \| c would compute a separating set, contradiction.

**Wikipedia:** [Tennenbaum's theorem](https://en.wikipedia.org/wiki/Tennenbaum%27s_theorem), [Non-standard model of arithmetic](https://en.wikipedia.org/wiki/Non-standard_model_of_arithmetic). It says: “Tennenbaum's theorem, named for Stanley Tennenbaum who presented the theorem in 1959, is a result in mathematical logic that states that no countable nonstandard model of first-order Peano arithmetic (PA) can be recursive.”

**Sources:**

- Kaye, Models of Peano Arithmetic (1991)

### With no finite models, κ-categoricity gives completeness

**Remember:** A theory with only infinite models that is unique in one size κ ≥ \|L\| must be complete by Löwenheim–Skolem.

*Rules out counterexamples.* Rank \#7832. MSC 03C35 (Categoricity and completeness of theories). arXiv math.LO. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A theory is complete if it proves each sentence or its negation. It is κ-categorical if it has exactly one model of cardinality κ, up to isomorphism.

**Problem.** Łoś–Vaught test: a satisfiable theory with no finite models that is κ-categorical for some infinite κ at least the size of its language is complete. So the theories of dense linear orders without endpoints and of algebraically closed fields of a fixed characteristic are complete.

**How the definition helps.** Every model is infinite, so Löwenheim–Skolem gives it an elementarily equivalent model of size κ, and categoricity makes all these the same model (our own). So all models agree on every sentence, and the completeness theorem turns this into proofs (our own). Without the hypothesis, pure equality is categorical in every infinite size but does not decide whether exactly two elements exist (our own).

**Wikipedia:** [Łoś–Vaught test](https://en.wikipedia.org/wiki/%C5%81o%C5%9B%E2%80%93Vaught_test), [Categorical theory](https://en.wikipedia.org/wiki/Categorical_theory). It says: “Therefore, the theory is complete as all models are equivalent. The assumption that the theory have no finite models is necessary.”

**Sources:**

- [Łoś, J. (1954). On the categoricity in power of elementary deductive systems and some related problems. Colloquium Mathematicum 3, 58–62.](https://doi.org/10.4064/cm-3-1-58-62)
- [Vaught, R. L. (1954). Applications of the Löwenheim–Skolem–Tarski theorem to problems of completeness and decidability. Indagationes Mathematicae 16, 467–472.](https://doi.org/10.1016/S1385-7258(54)50058-2)

### Strong minimality classifies models by algebraic dimension

**Remember:** Definable sets being finite or cofinite in every model makes algebraic closure a matroid with a well-defined dimension.

*Rules out counterexamples. Confidence: medium.* Rank \#10299. MSC 03C45 (Classification theory, stability, and related concepts in model theory), 03C35. arXiv math.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A complete theory with infinite models is strongly minimal if, in every model, every subset of the model definable with parameters is finite or cofinite (our own).

**Problem.** A model of a strongly minimal theory is determined up to isomorphism by one cardinal, its dimension. So such a theory in a countable language has exactly one model of each uncountable size, up to isomorphism.

**How the definition helps.** Strong minimality makes algebraic closure behave like linear span, with exchange, and gives a unique non-algebraic type over each set (our own). So each model is fixed by its dimension, the size of a basis for algebraic closure (our own). In a countable language, an uncountable model has dimension equal to its size (our own). The order (ℕ, &lt;) is minimal but not strongly minimal: a nonstandard element splits an extension into two infinite definable parts (our own).

**Wikipedia:** [Strongly minimal theory](https://en.wikipedia.org/wiki/Strongly_minimal_theory), [O-minimal theory](https://en.wikipedia.org/wiki/O-minimal_theory). It says: “It is called a strongly minimal set if this is true even in all elementary extensions.”

**Sources:**

- [Baldwin, J. T.; Lachlan, A. H. (1971). On strongly minimal sets. Journal of Symbolic Logic 36, 79–96.](https://doi.org/10.2307/2271517)

### In a monster model, complete types become automorphism orbits

**Remember:** Inside one huge saturated homogeneous model, elementary maps extend to automorphisms and types become orbits.

*True by definition. Confidence: medium.* Rank \#4605. MSC 03C50 (Models with special properties (saturated, rigid, etc.)). arXiv math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A monster model of a complete theory is a model of large size κ, in which small means of size below κ. It realizes every complete one-variable type over every small set, and it extends every elementary map between small sets to an automorphism.

**Problem.** Two small tuples in a monster model have the same type over a small set A exactly when an automorphism fixing A pointwise matches them. Every small model of T embeds elementarily into the monster.

**How the definition helps.** Equal types over A give an elementary map fixing A, which homogeneity extends to an automorphism, and conversely such an automorphism preserves all formulas over A (our own). A small model embeds by realizing, one element at a time, the type of the next element over the image so far (our own).

**nLab:** [monster model](https://ncatlab.org/nlab/show/monster+model), [type (in model theory)](https://ncatlab.org/nlab/show/type+%28in+model+theory%29). It says: “The most important aspects of monster models are saturation and homogeneity: all types over parameter sets of a certain size are realized, and all elementary embeddings of subsets can be extended to automorphisms.”

**Sources:**

- [John Baldwin, The Monster Model (notes)](http://homepages.math.uic.edu/~jbaldwin/pub/monster.pdf)

### Abstract regular logics make Lindström's theorem statable

**Remember:** Axiomatizing regular isomorphism-invariant logics lets Lindström characterize FOL by compactness and Löwenheim–Skolem.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#7020. MSC 03C95 (Abstract model theory). arXiv math.LO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An abstract logic assigns to each relational vocabulary a set of sentences and a satisfaction relation between structures and sentences (our own). Satisfaction must be invariant under isomorphism and must respect renaming and expansion of the vocabulary, and each sentence uses finitely many symbols (our own). An abstract logic is regular if it contains first-order logic and is closed under Boolean operations, existential quantification and relativization to unary predicates (our own).

**Problem.** Among regular abstract logics, first-order logic is the strongest with countable compactness and the downward Löwenheim–Skolem property. These say that every countable finitely satisfiable theory has a model, and every sentence with an infinite model has a countable model.

**How the definition helps.** A class of all logics, compared by the classes of structures they define, is needed before “strongest” means anything (our own). Lindström's proof then shows that each sentence of such a logic defines a first-order definable class (our own).

**Wikipedia:** [Lindström's theorem](https://en.wikipedia.org/wiki/Lindstr%C3%B6m%27s_theorem). It says: “Lindström's theorem is perhaps the best known result of what later became known as abstract model theory, the basic notion of which is an abstract logic”

**Sources:**

- [Lindström, P. (1969). On extensions of elementary logic. Theoria 35, 1–11.](https://doi.org/10.1111/j.1755-2567.1969.tb00356.x)

### Model completeness forces every embedding to be elementary

**Remember:** Requiring every embedding between models to be elementary equates every formula to an existential (and universal) one.

*True by definition.* Rank \#8349. MSC 03C10 (Quantifier elimination, model completeness, and related topics), 03C60. arXiv math.LO. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A first-order theory T is model complete if whenever M and N are models of T with M ⊆ N, M is an elementary substructure of N.

**Problem.** Robinson's model-completeness test: T is model complete iff every formula is equivalent modulo T to a universal (and to an existential) formula; if T also has a prime model, then T is complete.

**How the definition helps.** Because any two models extending M agree on existential sentences over M, model completeness turns T plus the atomic diagram of M into a complete theory, and compactness yields an existential equivalent for every formula (our own). A prime model embeds into every model elementarily, giving completeness at once.

**Wikipedia:** [Model complete theory](https://en.wikipedia.org/wiki/Model_complete_theory). It says: “In model theory, a first-order theory is called model complete if every embedding of its models is an elementary embedding. Equivalently, every first-order formula is equivalent to a universal formula.”

**Sources:**

- Robinson, Complete Theories (1956)

### Least fixed-point logic captures polynomial time on ordered finite structures

**Remember:** Adding monotone least fixed points to first-order logic over ordered finite structures characterizes P exactly.

*Makes the theorem clean to state or prove.* Rank \#3670. MSC 03C13 (Model theory of finite structures), 68Q19, 03D70. arXiv cs.LO, cs.CC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Least fixed-point logic (FO(LFP)) extends first-order logic with an operator closing any positive formula φ(R, x̄) to its least fixed-point relation R = φ(R).

**Problem.** Immerman–Vardi theorem: on finite structures equipped with a linear order, the properties expressible in FO(LFP) are precisely those decidable in deterministic polynomial time (P).

**How the definition helps.** On an n-element structure, a k-ary monotone operator stabilizes in at most nᵏ iterations, putting every FO(LFP) query in P (our own). Conversely, the linear order lets LFP index Turing machine time and tape cells up to nᵏ to simulate any polynomial-time machine (our own).

**Wikipedia:** [Descriptive complexity theory](https://en.wikipedia.org/wiki/Descriptive_complexity_theory), [Fixed-point logic](https://en.wikipedia.org/wiki/Fixed-point_logic). It says: “First-order logic with a least fixed point operator gives P, the problems solvable in deterministic polynomial time, but uniquely on ordered structures.”

**Sources:**

- Immerman, Relational Queries Computable in Polynomial Time (1986); Vardi (1982)

### Robinson's joint consistency turns complete intersections into consistent unions

**Remember:** Requiring two consistent theories to agree completely on their shared language makes their union consistent.

*Makes the theorem clean to state or prove.* Rank \#7992. MSC 03C40 (Interpolation, preservation, definability), 03C07. arXiv math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Two first-order theories T₁ in L₁ and T₂ in L₂ have a complete common restriction when T₁ ∩ T₂ decides every sentence in the shared language L₁ ∩ L₂.

**Problem.** Robinson's joint consistency theorem: if T₁ and T₂ are consistent and T₁ ∩ T₂ is complete in L₁ ∩ L₂, then T₁ ∪ T₂ is consistent; Craig interpolation follows immediately.

**How the definition helps.** Because T₁ ∩ T₂ is complete, models of T₁ and T₂ are elementarily equivalent on L₁ ∩ L₂ and can be amalgamated into one model via elementary chains (our own). If φ ⊨ ψ had no shared-language interpolant, compactness would yield a complete shared theory contradicting Robinson's theorem.

**Wikipedia:** [Robinson's joint consistency theorem](https://en.wikipedia.org/wiki/Robinson%27s_joint_consistency_theorem). It says: “Let T1 and T2 be first-order theories. If T1 and T2 are consistent and the intersection T1∩T2 is complete (in the common language of T1 and T2), then the union T1∪T2 is consistent.”

**Sources:**

- Robinson, A Result on Consistency and its Application to the Theory of Definition (1956)

### Bounded treewidth lets Courcelle's theorem decide MSO graph properties in linear time

**Remember:** Bounding a graph's treewidth turns its structure into a labeled tree so any MSO formula compiles to a linear-time automaton.

*Makes the theorem clean to state or prove.* Rank \#2658. MSC 03C13 (Model theory of finite structures), 68Q19. arXiv cs.LO, cs.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A graph has treewidth at most k if it admits a tree decomposition into bags of size ≤ k + 1 covering every edge with connected occurrences of each vertex.

**Problem.** Courcelle's theorem: every graph property definable in monadic second-order logic (such as 3-colorability or Hamiltonicity) is decidable in linear time on graphs of bounded treewidth.

**How the definition helps.** A width-k tree decomposition encodes the graph as a finite-alphabet labeled tree, and any MSO formula on graphs translates to an MSO formula on that tree (our own). By Thatcher–Wright, tree MSO compiles to a bottom-up finite tree automaton that runs in one linear pass.

**Wikipedia:** [Courcelle's theorem](https://en.wikipedia.org/wiki/Courcelle%27s_theorem). It says: “In the study of graph algorithms, Courcelle's theorem is the statement that every graph property definable in the monadic second-order logic of graphs can be decided in linear time on graphs of bounded treewidth.”

**Sources:**

- Courcelle, The Monadic Second-Order Logic of Graphs I (1990)

### Combinatorial pregeometries give strongly minimal sets a basis and dimension

**Remember:** Axiomatizing finite-character closure with the Steinitz exchange law makes every basis have the same dimension.

*True by definition.* Rank \#8313. MSC 03C45 (Classification theory, stability, and related concepts in model theory), 05B35, 51D05. arXiv math.LO, math.CO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A pregeometry (matroid closure) on a set X is an operator cl : 𝒫(X) → 𝒫(X) that is extensive, monotone, idempotent, has finite character, and satisfies the Steinitz exchange property: if a ∈ cl(A ∪ {b}) \\ cl(A), then b ∈ cl(A ∪ {a}).

**Problem.** In any pregeometry, all independent generating sets (bases) have the same cardinality, so algebraic closure on any strongly minimal set yields a well-defined dimension classifying its models.

**How the definition helps.** The exchange axiom is the exact property needed to swap basis elements one by one as in linear algebra, proving dimension invariance in a few lines (our own). In a strongly minimal set, algebraic closure automatically obeys exchange because non-algebraic points realize a unique generic type.

**Wikipedia:** [Pregeometry (model theory)](https://en.wikipedia.org/wiki/Pregeometry_%28model_theory%29). It says: “It turns out that many fundamental concepts of linear algebra – closure, independence, subspace, basis, dimension – are available in the general framework of pregeometries.”

**Sources:**

- Marker, Model Theory: An Introduction (2002)

### Countable conjunctions in L<sub>ω₁,ω</sub> pin down every countable structure by one sentence

**Remember:** Allowing countable conjunctions lets Scott's sentence characterize any countable structure up to isomorphism.

*Makes the theorem clean to state or prove.* Rank \#4536. MSC 03C75 (Other infinitary logic), 03C15. arXiv math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The infinitary logic L<sub>ω₁,ω</sub> extends first-order logic by allowing conjunctions and disjunctions of countably many formulas (while keeping finite quantifier blocks).

**Problem.** Scott's isomorphism theorem: every countable structure M in a countable language has a single L<sub>ω₁,ω</sub> sentence σ<sub>M</sub> whose countable models are precisely the structures isomorphic to M.

**How the definition helps.** By transfinite recursion over countable ordinals, countable conjunctions record the exact back-and-forth type of every finite tuple in M until the partition stabilizes at some countable Scott rank α (our own). Any countable model of σ<sub>M</sub> then shares M's back-and-forth family and is isomorphic to M.

**Wikipedia:** [Infinitary logic](https://en.wikipedia.org/wiki/Infinitary_logic). It says: “An infinitary logic is a logic that allows infinitely long statements and/or infinitely long proofs.”

**Sources:**

- Scott, Logic with Denumerably Long Formulas and Finite Strings of Quantifiers (1965)

### Sheaf semantics interprets logic locally over open covers in any topos

**Remember:** Evaluating disjunctions and existentials locally on open covers makes sheaf topoi constructive models of mathematics.

*True by definition.* Rank \#359. MSC 03C90 (Nonclassical models (Boolean-valued, sheaf, etc.)), 03G30, 18F20. arXiv math.LO, math.CT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In Kripke–Joyal sheaf semantics over a topological space (or Grothendieck topos), a formula holds at an open set U if it holds on every smaller open set, with U ⊩ φ ∨ ψ or U ⊩ ∃x φ(x) meaning some open cover of U witnesses the disjunct or local section on each piece.

**Problem.** Every intuitionistic higher-order theorem is sound in every sheaf topos, turning continuous families of algebraic objects into single internal objects of the topos.

**How the definition helps.** Requiring witnesses only locally on an open cover matches the sheaf gluing axiom, so existence and disjunction stay preserved by restriction while global choice and excluded middle can fail (our own). Constructive proofs then automatically produce continuous, parametrized theorems.

**Wikipedia:** [Sheaf (mathematics)](https://en.wikipedia.org/wiki/Sheaf_%28mathematics%29), [Topos](https://en.wikipedia.org/wiki/Topos). It says: “Such data are well-behaved in that they can be restricted to smaller open sets, and also the data assigned to an open set are equivalent to all collections of compatible data assigned to collections of smaller open sets covering the original open set”

**Sources:**

- Mac Lane &amp; Moerdijk, Sheaves in Geometry and Logic (1992)

### Restricting to finite models makes validity non-r.e. (Trakhtenbrot's theorem)

**Remember:** Finite structures can be enumerated by size, so encoding halting computations makes finite validity non-r.e.

*Rules out counterexamples.* Rank \#7982. MSC 03C13 (Model theory of finite structures), 03D35. arXiv math.LO, cs.LO. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A first-order sentence is finitely valid if it holds in every finite structure, and finitely satisfiable if it has at least one finite model.

**Problem.** Trakhtenbrot's theorem: the set of finitely valid first-order sentences is not recursively enumerable (hence no sound, complete proof system exists for finite validity), while finite satisfiability is r.e. but undecidable.

**How the definition helps.** A halting Turing run is finite, so one first-order sentence asserts that a finite model encodes a halting run of machine M, making M halt iff the sentence is finitely satisfiable (our own). Since finite satisfiability is r.e. by enumerating finite models, its complement—finite validity—cannot be r.e.

**Wikipedia:** [Trakhtenbrot's theorem](https://en.wikipedia.org/wiki/Trakhtenbrot%27s_theorem). It says: “In fact, the class of valid sentences over finite models is not recursively enumerable (though it is co-recursively enumerable). Trakhtenbrot's theorem implies that Gödel's completeness theorem (that is fundamental to first-order logic) does not hold in the finite case.”

**Sources:**

- Trakhtenbrot, Impossibility of an Algorithm for the Decision Problem in Finite Classes (1950)

### Rado graph extension axioms force the first-order 0–1 law for finite graphs

**Remember:** Finite vertex-extension axioms are ℵ₀-categorical and hold asymptotically a.s., forcing every sentence to prob 0 or 1.

*True by definition.* Rank \#6148. MSC 03C13 (Model theory of finite structures), 03C35. arXiv math.LO, math.CO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The extension axiom E<sub>m,n</sub> asserts that for any disjoint m-set U and n-set V of vertices, some vertex is adjacent to every vertex in U and none in V; the countable model of all E<sub>m,n</sub> is the Rado (random) graph.

**Problem.** Glebskii–Kogan–Liogon'kii–Talanov and Fagin 0–1 law: every first-order graph sentence holds on random n-vertex graphs with asymptotic probability either 0 or 1, matching its truth in the Rado graph.

**How the definition helps.** Back-and-forth proves the theory of all E<sub>m,n</sub> is ℵ₀-categorical and hence complete, so every sentence φ or ¬φ follows from finitely many extension axioms (our own). Each single extension axiom holds with probability → 1 as n → ∞, dragging φ's probability to 1 or 0.

**Wikipedia:** [Rado graph](https://en.wikipedia.org/wiki/Rado_graph). It says: “The first-order logic sentences that are true of the Rado graph are also true of almost all random finite graphs, and the sentences that are false for the Rado graph are also false for almost all finite graphs.”

**Sources:**

- Fagin, Probabilities on Finite Models (1976)

### Atomic models realize only principal types, making them prime

**Remember:** Realizing only formula-isolated types lets a countable model embed elementarily into every model of the theory.

*True by definition.* Rank \#9332. MSC 03C15 (Model theory of denumerable and separable structures), 03C50. arXiv math.LO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A model M of a complete theory T is atomic if the complete type of every finite tuple in M is principal (isolated by a single formula); a model P is prime if it embeds elementarily into every model of T.

**Problem.** Vaught's theorem: for a complete theory in a countable language, a model is prime if and only if it is countable and atomic, and any two prime models are isomorphic.

**How the definition helps.** Enumerating an atomic countable model one element at a time, each element's type over earlier elements is isolated by a single consistent formula, whose witness exists in every model of T, building an elementary embedding inductively (our own). Conversely, any non-isolated type can be omitted by some model, blocking primeness.

**Wikipedia:** [Atomic model (mathematical logic)](https://en.wikipedia.org/wiki/Atomic_model_%28mathematical_logic%29), [Prime model](https://en.wikipedia.org/wiki/Prime_model). It says: “In model theory, a subfield of mathematical logic, an atomic model is a model such that the complete type of every tuple is axiomatized by a single formula.”

**Sources:**

- Vaught, Denumerable Models of Complete Theories (1961)

### Feferman–Vaught reduces product truth to Boolean combinations of factor sets

**Remember:** Translating a product sentence into factor truth-sets inside the index Boolean algebra decides direct products.

*Makes the theorem clean to state or prove.* Rank \#10974. MSC 03C20 (Ultraproducts and related constructions), 03B25. arXiv math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a direct or generalized product ∏ᵢ Mᵢ, the Feferman–Vaught reduction associates to each formula φ a finite list of factor formulas ψ₁,…,ψₘ and a Boolean-algebra formula Φ about the index sets {i : Mᵢ ⊨ ψⱼ}.

**Problem.** Feferman–Vaught theorem: truth of φ in ∏ᵢ Mᵢ is algorithmically determined by whether Φ holds of the truth-sets in 𝒫(I), so direct products preserve elementary equivalence and decidability.

**How the definition helps.** Structural induction on φ handles Boolean connectives pointwise and replaces an existential quantifier on the product by partitioning the index set I among finitely many consistent factor behaviors (our own). Because the reduction is effective, decidability of factors transfers to their product.

**Wikipedia:** [Feferman–Vaught theorem](https://en.wikipedia.org/wiki/Feferman%E2%80%93Vaught_theorem). It says: “The Feferman–Vaught theorem in model theory is a theorem by Solomon Feferman and Robert Lawson Vaught that shows how to reduce, in an algorithmic way, the first-order theory of a product of structures to the first-order theory of elements of the structure.”

**Sources:**

- Feferman &amp; Vaught, The First Order Properties of Products of Algebraic Systems (1959)

### Universal sentences match semantic preservation under substructures

**Remember:** A first-order sentence passes to every substructure iff it is equivalent to a universal sentence.

*True by definition.* Rank \#10177. MSC 03C40 (Interpolation, preservation, definability), 03C07, 08C10. arXiv math.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A sentence is universal (∀₁) if it is in prenex form with only universal quantifiers; a sentence φ is preserved under substructures if whenever M ⊨ φ and A ⊆ M is a substructure, then A ⊨ φ.

**Problem.** Łoś–Tarski preservation theorem: a first-order sentence is preserved under substructures if and only if it is logically equivalent to a universal sentence.

**How the definition helps.** Universal sentences pass to substructures immediately because restricting relations leaves quantifier-free truth unchanged on fewer tuples (our own). Conversely, if φ is preserved under substructures, compactness on the universal consequences of φ plus an atomic diagram finds a superstructure forcing φ to match a finite conjunction of universal sentences.

**Wikipedia:** [Łoś–Tarski preservation theorem](https://en.wikipedia.org/wiki/%C5%81o%C5%9B%E2%80%93Tarski_preservation_theorem). It says: “It states that a first-order sentence is preserved under substructures if and only if it is logically equivalent to a universal sentence.”

**Sources:**

- Łoś (1955); Tarski, Contributions to the Theory of Models (1954)

### Interpretability transfers stability, NIP, and decidability between structures

**Remember:** Defining M as a definable quotient inside N pulls back every M-formula to N, transferring stability and decidability.

*True by definition.* Rank \#9864. MSC 03C68 (Other classical first-order model theory), 03C45. arXiv math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A structure M is interpretable in a structure N if M is isomorphic to D/E for a definable subset D ⊆ Nᵏ and a definable equivalence relation E on D such that the preimages of M's operations and relations are definable in N.

**Problem.** If M is interpretable in N, then stability, ω-stability, NIP, o-minimality-induced tameness, and decidability of Th(N) transfer automatically to Th(M).

**How the definition helps.** Replacing every quantifier over M by a quantifier over D and every equality by E translates every L<sub>M</sub>-formula faithfully into an L<sub>N</sub>-formula (our own). Hence any order, independence property, or decision query in M reduces directly to one in N.

**Wikipedia:** [Interpretation (model theory)](https://en.wikipedia.org/wiki/Interpretation_%28model_theory%29). It says: “Many model-theoretic properties are preserved under interpretability. For example, if the theory of N is stable and M is interpretable in N, then the theory of M is also stable.”

**Sources:**

- Hodges, Model Theory (1993)

### The spectrum function I(T, κ) frames Shelah's main gap and Vaught's conjecture

**Remember:** Tracking the model count I(T, κ) across cardinals reveals sharp dichotomies between classifiable and wild theories.

*Makes the theorem clean to state or prove.* Rank \#8910. MSC 03C35 (Categoricity and completeness of theories), 03C45. arXiv math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The spectrum function I(T, κ) of a complete theory T maps each infinite cardinal κ to the number of non-isomorphic models of T of cardinality κ.

**Problem.** Shelah's Main Gap theorem shows that for uncountable κ, I(T, κ) is either the maximum 2<sup>κ</sup> for every κ or bounded strictly below 2<sup>κ</sup> by structural invariants; Vaught's conjecture asks whether I(T, ℵ₀) is always finite, ℵ₀, or 2<sup>ℵ₀</sup>.

**How the definition helps.** Packaging model-theoretic complexity into one cardinal invariant I(T, κ) exposes clean structural thresholds—stability, superstability, and DOP—whose failure constructs 2<sup>κ</sup> non-isomorphic models via independent trees (our own).

**Wikipedia:** [Spectrum of a theory](https://en.wikipedia.org/wiki/Spectrum_of_a_theory), [Vaught conjecture](https://en.wikipedia.org/wiki/Vaught_conjecture). It says: “More precisely, for any complete theory T in a language we write I(T, κ) for the number of models of T (up to isomorphism) of cardinality κ.”

**Sources:**

- Shelah, Classification Theory and the Number of Non-Isomorphic Models (1990)

### Substructure completeness gives a semantic test for quantifier elimination

**Remember:** A theory eliminates quantifiers iff fixing any substructure's quantifier-free facts makes the theory complete.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#7926. MSC 03C10 (Quantifier elimination, model completeness, and related topics). arXiv math.LO. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A theory T is substructure complete if, for every substructure A of a model of T, T plus all quantifier-free facts about A is complete. In words, all models of T that contain A agree on every statement about A.

**Problem.** Allow empty substructures and the quantifier-free sentences true and false. Then a first-order theory eliminates quantifiers exactly when it is substructure complete.

**How the definition helps.** Quantifier elimination reduces each statement about A to a quantifier-free fact, which the facts about A decide (our own). Conversely, tuples with the same quantifier-free type generate isomorphic substructures, so they get the same full type (our own). Compactness turns this into a quantifier-free equivalent for each formula (our own).

**nLab:** [substructure complete theory](https://ncatlab.org/nlab/show/substructure+complete+theory). It says: “One wants an equivalent and purely semantic characterization of quantifier elimination.”

**Sources:**

- [David Marker, Model Theory: An Introduction, Graduate Texts in Mathematics 217, Springer, 2002 (theorem 3.14 as cited by the nLab)](https://doi.org/10.1007/b98860)

### Existentially closed models capture generic solutions even without a companion

**Remember:** Requiring every consistent existential system over M to be solved inside M yields Robinson's generic models.

*True by definition.* Rank \#10507. MSC 03C25 (Model-theoretic forcing), 03C10. arXiv math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A model M of an inductive theory T is existentially closed in T if every quantifier-free system of equations and relations with parameters from M that has a solution in some superstructure N ⊨ T already has a solution in M.

**Problem.** Every model of an inductive theory embeds in an existentially closed model; in Robinson's model-theoretic forcing, generic models are always existentially closed even for theories like groups that lack a model companion.

**How the definition helps.** Taking the union of a chain that adds witnesses for every consistent existential formula produces an existentially closed model by construction (our own). Model-theoretic forcing refines this chain via finite conditions to control which infinitary and first-order sentences the generic model satisfies.

**Wikipedia:** [Existentially closed model](https://en.wikipedia.org/wiki/Existentially_closed_model). It says: “A model M of a theory T is called existentially closed in T if it is existentially closed in every superstructure N that is itself a model of T.”

**Sources:**

- Hirschfeld &amp; Wheeler, Forcing, Arithmetic, Division Rings (1975)

### Elementary classes match closure under isomorphisms, ultraproducts, and ultraroots

**Remember:** A class of structures is first-order axiomatizable iff it is closed under isomorphisms, ultraproducts, and ultraroots.

*Makes the theorem clean to state or prove.* Rank \#8269. MSC 03C52 (Properties of classes of models), 03C20. arXiv math.LO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A class K of L-structures is an elementary class (EC\_Δ) if K is the class of all models of some set of first-order L-sentences, and basic elementary (EC) if one sentence suffices.

**Problem.** Keisler–Shelah axiomatizability theorem: K is elementary iff K is closed under isomorphisms and ultraproducts while its complement is closed under ultrapowers (closure under ultraroots).

**How the definition helps.** Łoś's theorem immediately forces every elementary class to be closed under ultraproducts and ultraroots (our own). Conversely, the Keisler–Shelah isomorphism theorem shows that any model of Th(K) shares an isomorphic ultrapower with an ultraproduct of members of K, pulling it back into K.

**Wikipedia:** [Elementary class](https://en.wikipedia.org/wiki/Elementary_class). It says: “In model theory, a branch of mathematical logic, an elementary class (or axiomatizable class) is a class consisting of all structures satisfying a fixed first-order theory.”

**Sources:**

- Shelah, Every Two Elementarily Equivalent Models Have Isomorphic Ultrapowers (1971)

### A model companion supplies a unique model-complete closure of a theory

**Remember:** A mutually embeddable model-complete theory T\* is unique when it exists, unifying ACF, RCF, and DCF₀.

*True by definition.* Rank \#11957. MSC 03C10 (Quantifier elimination, model completeness, and related topics), 03C25. arXiv math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A theory T\* is a model companion of a theory T if T\* is model complete and T and T\* are mutually model-consistent (every model of T embeds in a model of T\* and vice versa, i.e., they have the same universal consequences).

**Problem.** A theory T has at most one model companion up to logical equivalence, and when it exists its models are precisely the existentially closed models of T.

**How the definition helps.** If T₁\* and T₂\* are both companions, mutual embeddability builds an alternating chain M₀ ⊆ N₀ ⊆ M₁ ⊆ N₁ ⊆ … whose stages are elementary inside their own theory, so the union models both and forces T₁\* ≡ T₂\* (our own).

**Wikipedia:** [Model complete theory](https://en.wikipedia.org/wiki/Model_complete_theory). It says: “A companion of a theory T is a theory T\* such that every model of T can be embedded in a model of T\* and vice versa.”

**Sources:**

- Chang &amp; Keisler, Model Theory (1990)

### Single conclusions make universal Horn sentences pass to reduced products

**Remember:** Filters close under finite intersections, so Horn clauses with one conclusion survive in every reduced product.

*Rules out counterexamples.* Rank \#3993. MSC 03C20 (Ultraproducts and related constructions), 08C15. arXiv math.LO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A universal Horn sentence says: for all x, if finitely many atomic formulas hold, then one atomic formula holds, or falsity. In a reduced product modulo a proper filter, an atomic formula holds when the set of factors where it holds lies in the filter (our own).

**Problem.** A universal Horn sentence that is true in every factor is true in their reduced product.

**How the definition helps.** A filter is closed under finite intersections, so the premises hold together on one filter set, and the single conclusion holds there too (our own). Falsity as conclusion would make that set empty, against properness (our own). Two conclusions fail: singleton factors satisfying only P and only Q both satisfy ∀x (P(x) ∨ Q(x)), but their direct product satisfies neither at its one point (our own).

**Wikipedia:** [Horn clause](https://en.wikipedia.org/wiki/Horn_clause). It says: “From the model-theoretical point of view, Horn sentences are important since they are exactly (up to logical equivalence) those sentences preserved under reduced products”

**Sources:**

- [Alfred Horn, On sentences which are true of direct unions of algebras (1951)](https://doi.org/10.2307/2268661)

### Amalgamation lets compatible structures glue into universal homogeneous models

**Remember:** Gluing any two extensions of a common substructure powers Jónsson universal homogeneous models and Fraïssé limits.

*True by definition.* Rank \#12200. MSC 03C50 (Models with special properties (saturated, rigid, etc.)), 03C15. arXiv math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A class K of structures has the amalgamation property (AP) if whenever embeddings f : A → B and g : A → C exist in K, some D ∈ K and embeddings f' : B → D, g' : C → D satisfy f' ∘ f = g' ∘ g.

**Problem.** Jónsson's theorem: an inductive class with JEP and AP has a unique universal homogeneous model in each sufficiently large regular cardinal κ = κ<sup>&lt;κ</sup>, generalizing saturated models.

**How the definition helps.** Amalgamation guarantees that any partial isomorphism on a small substructure extends past one new element inside a larger model, so transfinite chains realize every possible extension and back-and-forth proves uniqueness (our own).

**Wikipedia:** [Amalgamation property](https://en.wikipedia.org/wiki/Amalgamation_property). It says: “In the mathematical field of model theory, the amalgamation property is a property of collections of structures that guarantees, under certain conditions, that two structures in the collection can be regarded as substructures of a larger one.”

**Sources:**

- Jónsson, Universal Relational Systems (1956)

### Computable and decidable structures make effective completeness precise

**Remember:** Requiring a structure's atomic or elementary diagram to be computable makes effective Henkin models exact.

*True by definition.* Rank \#9112. MSC 03C57 (Computable structure theory, computable model theory), 03D45. arXiv math.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A countable structure with domain ℕ is computable if its atomic diagram is computable, and decidable if its full elementary diagram (truth of all first-order formulas with parameters) is computable.

**Problem.** Effective completeness theorem: every consistent decidable first-order theory has a decidable model, whereas consistent computable theories need only have a model computable in 0' (low basis theorem).

**How the definition helps.** When the theory is decidable, each Henkin step effectively tests whether a sentence stays consistent before adding it, producing a computable elementary diagram directly (our own). Without decidability, consistency checks require the halting oracle 0'.

**Wikipedia:** [Computable model theory](https://en.wikipedia.org/wiki/Computable_model_theory). It says: “Computable model theory introduces the ideas of computable and decidable models and theories, and one of the basic problems is discovering whether or not computable or decidable models fulfilling certain model-theoretic conditions can be shown to exist.”

**Sources:**

- Ash &amp; Knight, Computable Structures and the Hyperarithmetical Hierarchy (2000)

### Naming every orbit of an oligomorphic group gives quantifier elimination

**Remember:** With finitely many n-tuple orbits named by relations, every invariant formula is a finite disjunction of orbits.

*True by definition. Confidence: medium.* Rank \#8615. MSC 03C10 (Quantifier elimination, model completeness, and related topics), 03C35, 20B07. arXiv math.LO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A permutation group on a countable set is oligomorphic if it has finitely many orbits on n-tuples for every n. Its canonical structure has one relation for each orbit, interpreted as exactly that orbit (our own).

**Problem.** The theory of the canonical structure of an oligomorphic permutation group eliminates quantifiers. That is, every formula is equivalent to a formula without quantifiers.

**How the definition helps.** Every group element preserves the named orbits, so each parameter-free formula defines a union of orbits (our own). There are finitely many orbits, so that union is a finite disjunction of orbit relations, or false if it is empty (our own).

**nLab:** [omega-categorical structure](https://ncatlab.org/nlab/show/omega-categorical+structure). It says: “The canonical (orbit) structure induced by an oligomorphic (finitely many orbits in each power) permutation group on a countable set is ω-categorical.”

**Sources:** none listed.

### Lindström quantifiers turn any isomorphism-closed class into a uniform quantifier

**Remember:** Defining a quantifier Q<sub>K</sub> by membership of a definable tuple structure in class K unifies all logic extensions.

*True by definition.* Rank \#11731. MSC 03C80 (Logic with extra quantifiers and operators), 03C95. arXiv math.LO, cs.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Given any isomorphism-closed class K of relational structures of signature (r₁,…,rₘ), the Lindström quantifier Q<sub>K</sub> binds tuple variables so that M ⊨ Q<sub>K</sub> x̄₁…x̄ₘ (φ₁,…,φₘ) iff (\|M\|, φ₁<sup>M</sup>,…,φₘ<sup>M</sup>) ∈ K.

**Problem.** Lindström quantifiers uniformly express every generalized quantifier—existence, counting, uncountability, graph connectivity, and Hamiltonian paths—and enable systematic study of extensions of first-order logic.

**How the definition helps.** Encoding a quantifier directly by the isomorphism-closed class it tests makes every logic extension closed under isomorphisms by definition and reduces expressibility questions to generalized Ehrenfeucht–Fraïssé games (our own).

**Wikipedia:** [Lindström quantifier](https://en.wikipedia.org/wiki/Lindstr%C3%B6m_quantifier). It says: “Lindström quantifiers generalize first-order quantifiers, such as the existential quantifier, the universal quantifier, and the counting quantifiers.”

**Sources:**

- Lindström, First Order Predicate Logic with Generalized Quantifiers (1966)

### The joint embedding property turns model completeness into completeness

**Remember:** Embedding any two models into a common third model forces every model-complete theory to be complete.

*True by definition.* Rank \#12505. MSC 03C25 (Model-theoretic forcing), 03C10. arXiv math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A theory T (or class of structures K) has the joint embedding property (JEP) if for any two models A and B of T, there exists a model C of T into which both A and B embed.

**Problem.** A model-complete theory with the joint embedding property is complete, and JEP is one of the three exact axioms governing Fraïssé ages and generic forcing classes.

**How the definition helps.** Given any two models A and B of T, JEP embeds both into a common model C; model completeness makes both embeddings elementary, so A ≡ C ≡ B and every sentence gets the same truth value in all models (our own).

**Wikipedia:** [Joint embedding property](https://en.wikipedia.org/wiki/Joint_embedding_property). It says: “A complete theory has the joint embedding property. Conversely a model-complete theory with the joint embedding property is complete.”

**Sources:**

- Hodges, Model Theory (1993)

### Quasivarieties generalize varieties to conditional equations via ultraproducts

**Remember:** Dropping homomorphic images and adding ultraproducts characterizes classes defined by conditional equations.

*Makes the theorem clean to state or prove.* Rank \#12039. MSC 03C05 (Equational classes, universal algebra in model theory), 08C15. arXiv math.LO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A quasivariety is a class of algebras definable by quasi-identities—universal Horn implications of the form (s₁ = t₁ ∧ ⋯ ∧ sₙ = tₙ) → s = t—such as torsion-free abelian groups or cancellative monoids.

**Problem.** Mal'cev's theorem: a class of algebras is a quasivariety if and only if it contains the trivial algebra and is closed under isomorphisms, subalgebras, direct products, and ultraproducts.

**How the definition helps.** Quasi-identities survive subalgebras, products, and ultraproducts (by Łoś's theorem) while failing under quotients; conversely, closure under these operations guarantees free algebras and compactness forces axiomatization by universal Horn implications (our own).

**Wikipedia:** [Quasivariety](https://en.wikipedia.org/wiki/Quasivariety). It says: “In mathematics, a quasivariety is a class of algebraic structures generalizing the notion of variety by allowing equational conditions on the axioms defining the class.”

**Sources:**

- Mal'cev, Algebraic Systems (1973)

### Existentially closed fields make the weak Nullstellensatz direct

**Remember:** Being existentially closed means every polynomial system solvable in an extension already solves inside the field.

*True by definition. Confidence: medium.* Rank \#12460. MSC 03C10 (Quantifier elimination, model completeness, and related topics), 03C60, 14A10. arXiv math.LO, math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A model M of a theory T is existentially closed if every existential statement with parameters in M that holds in some extension of M modelling T also holds in M.

**Problem.** If polynomials generate a proper ideal in K\[x₁, …, xₙ\], with K algebraically closed, then they have a common zero in Kⁿ (the weak Nullstellensatz).

**How the definition helps.** A proper ideal has a common zero in some extension field of K, namely the quotient by a maximal ideal containing it (our own). By Hilbert's basis theorem finitely many generators suffice, so this zero is an existential statement, and algebraically closed fields are existentially closed among fields (our own). That last fact follows from quantifier elimination for algebraically closed fields and the existence of algebraic closures (our own).

**Wikipedia:** [Existentially closed model](https://en.wikipedia.org/wiki/Existentially_closed_model), [Model complete theory](https://en.wikipedia.org/wiki/Model_complete_theory). It says: “If A is a subfield of B, then A is existentially closed in B if and only if every system of polynomials over A that has a solution in B also has a solution in A.”

**Sources:**

- [Robinson, A. (1956). Complete Theories. Studies in Logic and the Foundations of Mathematics, North-Holland, Amsterdam.](https://doi.org/10.1016/S0049-237X(08)X7071-5)

### Shelah's T<sup>eq</sup> adds definable quotients to eliminate imaginaries

**Remember:** Adjoining a sort for every ∅-definable equivalence relation codes every definable quotient as a single element.

*True by definition. Confidence: medium.* Rank \#11037. MSC 03C45 (Classification theory, stability, and related concepts in model theory), 03C40. arXiv math.LO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** An imaginary of a theory T is an equivalence class of a definable equivalence relation E on tuples (our own). Tᵉᵠ adds to T a sort of E-classes for every such E without parameters, with a map sending each tuple to its class (our own). A theory eliminates imaginaries if a tuple of its own elements codes each imaginary (our own).

**Problem.** Tᵉᵠ eliminates imaginaries. It is a conservative extension of T and is universal among the theories that interpret T and eliminate imaginaries.

**How the definition helps.** A quotient of imaginary tuples pulls back along the class maps to a quotient of real tuples, which already has a sort (our own). Every model of T expands uniquely by its actual quotients, which gives conservativity (our own). An interpretation in a theory that eliminates imaginaries extends along the quotient codes, uniquely up to definable isomorphism (our own).

**nLab:** [elimination of imaginaries](https://ncatlab.org/nlab/show/elimination+of+imaginaries). It says: “Shelah found he needed to eliminate imaginaries in a universal way, so he found a way to conservatively interpret each theory T in a theory Tᵉᵠ which eliminated all the imaginaries of T.”

**Sources:**

- [Bruno Poizat, Une théorie de Galois imaginaire, Journal of Symbolic Logic 48 no. 4 (1983) 1151–1170](https://doi.org/10.2307/2273680)

### Diophantine sets coincide with c.e. sets, refuting Hilbert's tenth problem

**Remember:** Defining Diophantine sets as existential projections of integer polynomials makes them match all c.e. sets (MRDP theorem).

*Makes the theorem clean to state or prove.* Rank \#1025. MSC 03D35 (Undecidability and degrees of sets of sentences), 11U05. arXiv math.LO, math.NT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A subset S ⊆ ℕ<sup>j</sup> is Diophantine if some integer polynomial P satisfies x ∈ S exactly when there exist y<sub>1</sub>, …, y<sub>k</sub> ∈ ℕ with P(x, y) = 0.

**Problem.** The Matiyasevich–Robinson–Davis–Putnam (MRDP) theorem proves every computably enumerable set is Diophantine, so no algorithm decides solvability of arbitrary Diophantine equations (Hilbert's tenth problem).

**How the definition helps.** Equating polynomial existential projections with c.e. sets transfers the undecidable halting set directly into a single universal Diophantine equation. The hard work is giving a polynomial-only definition of exponential growth via Pell/Fibonacci recurrences (our own).

**Wikipedia:** [Diophantine set](https://en.wikipedia.org/wiki/Diophantine_set). It says: “A Diophantine set is a subset S of ℕj, the set of all j-tuples of natural numbers, so that for some Diophantine equation P(x, y) = 0, x¯∈S⟺(∃y¯∈ℕk)(P(x¯,y¯)=0). That is, a parameter value is in the Diophantine set S if and only if the associated Diophantine equation is satisfiable under that parameter value.”

**Sources:**

- Matiyasevich, Enumerable sets are Diophantine (1970)

### The Turing jump climbs degrees and matches the arithmetical hierarchy

**Remember:** The halting set X′ of oracle machines with oracle X strictly climbs Turing degrees and indexes Σ⁰<sub>n</sub> via Post.

*Makes the theorem clean to state or prove.* Rank \#4431. MSC 03D28 (Other Turing degree structures), 03D30. arXiv math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For any set X ⊆ ℕ, the Turing jump X′ is the set of codes e of oracle Turing machines that halt on input e when given X as an oracle. Iterating gives ∅<sup>(n)</sup>.

**Problem.** For every X, X′ is strictly above X in Turing reducibility; and by Post's theorem, a set is Σ⁰<sub>n+1</sub> iff it is c.e. in ∅<sup>(n)</sup>, and Δ⁰<sub>n+1</sub> iff it is Turing-reducible to ∅<sup>(n)</sup>.

**How the definition helps.** Relativizing the halting problem diagonalization shows X′ is never X-computable, while enumerating halting runs with oracle X makes X′ complete for X-c.e. sets (our own). Induction on n aligns each quantifier alternation with one jump (our own).

**Wikipedia:** [Turing jump](https://en.wikipedia.org/wiki/Turing_jump). It says: “Post's theorem establishes a relationship between the Turing jump operator and the arithmetical hierarchy of sets of natural numbers.”

**Sources:**

- Post, E. L. (1948). Degrees of recursive unsolvability. Bull. Amer. Math. Soc. 54, 641–642.
- Soare, R. I. (2016). Turing Computability: Theory and Applications. Springer.

### Coding full histories makes Kleene's halting check primitive recursive

**Remember:** Kleene's primitive-recursive T(e, i, x) verifies full runs, giving every computable function with one μ-search.

*True by definition.* Rank \#4956. MSC 03D20 (Recursive functions and relations, subrecursive hierarchies), 03D10. arXiv math.LO, cs.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Kleene's T predicate T(e, i, x) says that x codes a whole halting computation of program e on input i. The function U reads the output off such a code x.

**Problem.** Kleene's normal form theorem: T and U are primitive recursive, and every computable function f satisfies f(n) = U(μx T(e, n, x)) for some index e. Here μx means the least x with the property.

**How the definition helps.** Because x is the finished history, checking T(e, i, x) needs only bounded loops over x, so T is primitive recursive (our own). Only the search for x is unbounded, so f(n) = U(μx T(e, n, x)) for an index e of f (our own). The search diverges exactly when the computation does (our own).

**Wikipedia:** [Kleene's T predicate](https://en.wikipedia.org/wiki/Kleene%27s_T_predicate). It says: “By the theorem, the definition of every general recursive function f can be rewritten into a normal form such that the μ operator is used only once”

**Sources:**

- [Kleene, S. C. (1943). Recursive predicates and quantifiers. Transactions of the American Mathematical Society 53, 41–73.](https://doi.org/10.1090/S0002-9947-1943-0007371-8)

### Büchi acceptance turns monadic second-order logic on ω into automata

**Remember:** Repeating an accepting state infinitely often on ω-words matches ω-regular sets to decidable S1S logic.

*Makes the theorem clean to state or prove.* Rank \#8415. MSC 03D05 (Automata and formal grammars in connection with logical questions), 03B25. arXiv cs.LO, math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Büchi automaton is a finite-state machine over infinite words that accepts an ω-word if some run visits an accepting state infinitely many times.

**Problem.** Büchi's theorem shows ω-regular languages are closed under complementation and coincide with S1S-definable sets, making the monadic second-order theory of (ℕ, &lt;) decidable.

**How the definition helps.** Translating logical connectives and set quantifiers into Boolean operations and projection on Büchi automata reduces S1S validity to checking whether a finite graph has a reachable accepting cycle. The hard work is proving complementation via Ramsey-type congruence partitions (our own).

**Wikipedia:** [Büchi automaton](https://en.wikipedia.org/wiki/B%C3%BCchi_automaton). It says: “The machine accepts an input if and only if it will pass through an accepting state infinitely many times as it reads the input. ... Büchi automata recognize the ω-regular languages, the infinite word version of regular languages.”

**Sources:**

- Büchi, On a decision method in restricted second order arithmetic (1962)

### Generator-independent word problems bring undecidability into group theory

**Remember:** Testing word equality in any finite generating set gives a group invariant, letting Novikov–Boone embed undecidability.

*True by definition.* Rank \#5902. MSC 03D40 (Word problems, etc. in computability and recursion theory), 20F10. arXiv math.GR, math.LO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The word problem for a finitely generated group G asks for an algorithm deciding whether a word in its generators and their inverses represents the identity element of G.

**Problem.** Decidability of the word problem is independent of the chosen finite generating set, and Novikov and Boone proved there exist finitely presented groups with undecidable word problem.

**How the definition helps.** Rewriting generators from one finite generating set as fixed words in another translates any decision procedure across presentations in one step, making solvability an algebraic invariant. The hard work is encoding Turing machine steps inside group relations without collapsing the group (our own).

**Wikipedia:** [Word problem for groups](https://en.wikipedia.org/wiki/Word_problem_for_groups). It says: “If B is another finite generating set for G, then the word problem over the generating set B is equivalent to the word problem over the generating set A. Thus one can speak unambiguously of the decidability of the word problem for the finitely generated group G.”

**Sources:**

- Boone, The word problem (1959)

### Bounded quantifiers in Σ₀ make Σ₁ sets exactly the c.e. sets

**Remember:** Restricting Σ₀ formulas to bounded quantifiers makes them decidable, so adding ∃ captures exactly the c.e. sets.

*True by definition. Confidence: medium.* Rank \#3729. MSC 03D55 (Hierarchies of computability and definability), 03D25. arXiv math.LO, cs.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A bounded formula has only quantifiers bounded by terms that do not contain the quantified variable. A set of natural numbers is Σ⁰₁ if a block of existential quantifiers in front of a bounded formula defines membership (our own).

**Problem.** A set of natural numbers is Σ⁰₁ if and only if it is computably enumerable, that is, some program lists its members. This is the first level of Post's theorem.

**How the definition helps.** A bounded formula can be checked by a finite search, so searching through witness tuples semidecides membership (our own). Conversely, membership in an enumerable set is witnessed by a finite computation, and checking a coded computation needs only bounded quantifiers (our own).

**Wikipedia:** [Arithmetical hierarchy](https://en.wikipedia.org/wiki/Arithmetical_hierarchy). It says: “The Σ⁰₁ sets of numbers are those definable by a formula of the form ∃n₁ ⋯ ∃nₖ ψ(n₁,…,nₖ,m) where ψ has only bounded quantifiers. These are exactly the recursively enumerable sets.”

**Sources:**

- [Kleene, S. C. (1943). Recursive predicates and quantifiers. Transactions of the American Mathematical Society 53, 41–73.](https://doi.org/10.1090/S0002-9947-1943-0007371-8)

### Infinite-tree automata reduce Rabin's S2S logic to finite emptiness

**Remember:** Finite-state acceptance along every infinite branch reduces monadic second-order tree logic S2S to emptiness.

*Makes the theorem clean to state or prove.* Rank \#7503. MSC 03D05 (Automata and formal grammars in connection with logical questions), 03B25. arXiv cs.LO, math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An infinite-tree automaton is a finite-state machine whose transitions branch along the children of an infinite labeled tree, accepting when every branch satisfies an infinitary acceptance condition.

**Problem.** Rabin's tree theorem proves the monadic second-order theory of the infinite binary tree (S2S) is decidable, yielding decidability for dozens of logical theories.

**How the definition helps.** Because sets of tree nodes encode as binary tree labellings, S2S formulas compile inductively into tree automata whose emptiness is decidable. The hard work is proving complementation of infinite-tree automata via determinacy of parity or Rabin games (our own).

**Wikipedia:** [Infinite-tree automaton](https://en.wikipedia.org/wiki/Infinite-tree_automaton). It says: “A finite automaton which runs on an infinite tree was first used by Michael Rabin for proving decidability of S2S, the monadic second-order theory with two successors. It has been further observed that tree automata and logical theories are closely connected and it allows decision problems in logic to be reduced into decision problems for automata.”

**Sources:**

- Rabin, Decidability of second-order theories and automata on infinite trees (1969)

### Function quantifiers extend arithmetic into the analytical hierarchy

**Remember:** Counting alternating function quantifiers classifies lightface projective sets and pins hyperarithmetical sets to Δ¹<sub>1</sub>.

*Makes the theorem clean to state or prove.* Rank \#5162. MSC 03D55 (Hierarchies of computability and definability), 03E15. arXiv math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The analytical hierarchy stratifies formulas of second-order arithmetic into Σ¹<sub>n</sub> and Π¹<sub>n</sub> by the number of alternating quantifiers over functions ℕ → ℕ in front of an arithmetical kernel.

**Problem.** Kleene's hierarchy theorem shows every level Σ¹<sub>n</sub> is strict, and Suslin–Kleene identifies Δ¹<sub>1</sub> sets of natural numbers with the hyperarithmetical sets.

**How the definition helps.** Grouping number quantifiers inside the arithmetical base and counting only function-quantifier alternations aligns logical complexity with trees, well-foundedness (Π¹<sub>1</sub>), and projective sets. The hard work is coding universal Σ¹<sub>n</sub> predicates to diagonalize each level (our own).

**Wikipedia:** [Analytical hierarchy](https://en.wikipedia.org/wiki/Analytical_hierarchy). It says: “The analytical hierarchy of formulas includes formulas in the language of second-order arithmetic, which can have quantifiers over both the set of natural numbers, ℕ, and over functions from ℕ to ℕ. The analytical hierarchy of sets classifies sets by the formulas that can be used to define them; it is the lightface version of the projective hierarchy.”

**Sources:**

- Kleene, Arithmetical predicates and function quantifiers (1955)

### Martin-Löf random sequences pass every effective null test

**Remember:** Uniformly c.e. open covers U<sub>n</sub> of measure ≤ 2⁻ⁿ admit a universal null test, giving well-defined random sequences.

*Rules out counterexamples.* Rank \#9884. MSC 03D32 (Algorithmic randomness and dimension). arXiv math.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A Martin-Löf test is a uniformly computably enumerable sequence of open sets Uₙ of binary sequences, each of fair-coin measure at most 2⁻ⁿ. A sequence is Martin-Löf random if no test catches it, that is, for every test it lies outside some Uₙ (our own).

**Problem.** Almost every infinite binary sequence is Martin-Löf random. Every random sequence obeys every probability-one law with effectively null exceptions, including the large-number and iterated-logarithm laws for fair coin tosses.

**How the definition helps.** Each test catches only a null set, and there are countably many tests, so almost every sequence is random (our own). Effective forms of the large-number and iterated-logarithm laws cover their exceptions by tests (our own). Allowing all null sets would exclude every sequence, since each singleton is null (our own).

**Wikipedia:** [Algorithmically random sequence](https://en.wikipedia.org/wiki/Algorithmically_random_sequence). It says: “defined "Martin-Löf randomness" by only allowing laws of randomness that are Turing-computable.”

**Sources:**

- [Martin-Löf, P. (1966). The definition of random sequences. Information and Control 9(6), 602–619.](https://doi.org/10.1016/S0019-9958(66)80018-9)

### Low paths through infinite computable binary trees power the low basis theorem

**Remember:** Forcing jump-halting formulas on infinite computable binary trees yields a path whose Turing jump stays as weak as ∅′.

*Makes the theorem clean to state or prove.* Rank \#9577. MSC 03D25 (Recursively (computably) enumerable sets and degrees), 03D28. arXiv math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A set A ⊆ ℕ is low if its Turing jump A′ has the same Turing degree as the halting problem ∅′; a Π⁰<sub>1</sub> class is the set of infinite paths through a computable binary tree.

**Problem.** The Jockusch–Soare low basis theorem proves that every nonempty Π⁰<sub>1</sub> class (every infinite computable binary tree) contains a low path.

**How the definition helps.** Because the halting question for an oracle machine along a tree defines an open condition, intersecting with an infinite subtree decides each jump bit with only a ∅′ oracle, forcing A′ ≤<sub>T</sub> ∅′ step by step. The hard work is organizing the compactness test for infinite subtrees inside ∅′ (our own).

**Wikipedia:** [Low basis theorem](https://en.wikipedia.org/wiki/Low_basis_theorem). It says: “The low basis theorem is one of several basis theorems in computability theory, each of which show that, given an infinite subtree of the binary tree 2&lt;ω, it is possible to find an infinite path through the tree with particular computability properties. The low basis theorem, in particular, shows that there must be a path which is low; that is, the Turing jump of the path is Turing equivalent to the halting problem ∅︀′.”

**Sources:**

- Jockusch &amp; Soare, Π⁰₁ classes and degrees of theories (1972)

### Alternating Turing machines unify NP, co-NP, and PSPACE via branching

**Remember:** Labeling states existential or universal generalizes NP and co-NP so alternating polynomial time equals PSPACE.

*Makes the theorem clean to state or prove.* Rank \#7488. MSC 03D15 (Complexity of computation (including implicit computational complexity)), 03D10. arXiv cs.CC, math.LO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** An alternating Turing machine is a nondeterministic Turing machine whose states are partitioned into existential states (accepting if some branch accepts) and universal states (accepting if all branches accept).

**Problem.** Chandra, Kozen, and Stockmeyer proved AP = PSPACE and ALOGSPACE = P, equating parallel alternating time with deterministic space.

**How the definition helps.** Baking quantifier alternation directly into machine transitions mirrors Savitch's midpoint recursion and quantified Boolean formulas, turning space-bounded reachability into short alternating trees. The hard work is simulating alternating trees in deterministic space by depth-first evaluation (our own).

**Wikipedia:** [Alternating Turing machine](https://en.wikipedia.org/wiki/Alternating_Turing_machine). It says: “In computational complexity theory, an alternating Turing machine (ATM) is a non-deterministic Turing machine (NTM) with a rule for accepting computations that generalizes the rules used in the definition of the complexity classes NP and co-NP.”

**Sources:**

- Chandra, Kozen &amp; Stockmeyer, Alternation (1981)

### Mutual 1-reductions give a computable bijection via Myhill's theorem

**Remember:** Injective computable reductions both ways yield a computable bijection, giving an effective Schröder–Bernstein.

*True by definition.* Rank \#11446. MSC 03D50 (Recursive equivalence types of sets and structures, isols), 03D45, 03D25. arXiv math.LO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Two sets A, B ⊆ ℕ are 1-equivalent if there are injective total computable functions reducing A to B and B to A; they are computably isomorphic if a computable bijection of ℕ maps A onto B.

**Problem.** Myhill's isomorphism theorem proves two sets are 1-equivalent if and only if they are computably isomorphic, anchoring recursive equivalence types and creative-set uniqueness.

**How the definition helps.** Injectivity lets a back-and-forth chase resolve collisions in finitely many steps, turning two one-to-one reductions into a single total computable permutation. The hard work is checking that every forward-backward orbit escapes previously paired elements cleanly (our own).

**Wikipedia:** [Myhill isomorphism theorem](https://en.wikipedia.org/wiki/Myhill_isomorphism_theorem). It says: “In computability theory the Myhill isomorphism theorem, named after John Myhill, provides a characterization for two numberings to induce the same notion of computability on a set. It is reminiscent of the Schröder–Bernstein theorem in set theory and has been called a constructive version of it.”

**Sources:**

- Myhill, Creative sets (1955)

### Admissible numberings make computability independent of the programming language

**Remember:** Requiring computable translation to and from the standard indexing makes all admissible numberings computably isomorphic.

*True by definition.* Rank \#10905. MSC 03D45 (Theory of numerations, effectively presented structures), 03D20. arXiv math.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** An admissible (acceptable) numbering of the partial computable functions is an enumeration that has computable translation functions in both directions to the standard Gödel numbering (equivalently satisfying universal and s-m-n properties).

**Problem.** Rogers's isomorphism theorem shows any two admissible numberings are linked by a computable bijection of indices, making index-set theorems language-independent.

**How the definition helps.** Mutual computable translation turns any two acceptable programming systems into effective embeddings of each other, which padding upgrades to a computable bijection. The hard work is the back-and-forth construction (Myhill's theorem) pairing indices one-to-one (our own).

**Wikipedia:** [Admissible numbering](https://en.wikipedia.org/wiki/Admissible_numbering). It says: “In computability theory, admissible numberings are enumerations (numberings) of the set of partial computable functions that can be converted to and from the standard numbering of partial computable functions. ... Rogers' equivalence theorem shows that all acceptable programming systems are equivalent to each other in the formal sense of numbering theory.”

**Sources:**

- Rogers, Gödel numberings of partial recursive functions (1958)

### Kleene's O provides canonical codes for every computable ordinal

**Remember:** Inductively coding zero, successors, and computable limit sequences builds canonical notations for all ordinals below ω<sub>1</sub><sup>CK</sup>.

*Makes the theorem clean to state or prove.* Rank \#11213. MSC 03D55 (Hierarchies of computability and definability), 03F15. arXiv math.LO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Kleene's 𝒪 is the inductively generated set of natural-number notations assigning 1 to 0, 2<sup>a</sup> to \|a\| + 1, and 3·5<sup>e</sup> to the supremum of a computable increasing sequence of notations φ<sub>e</sub>(n).

**Problem.** Kleene's 𝒪 represents every computable ordinal below ω<sub>1</sub><sup>CK</sup>, is Π¹<sub>1</sub>-complete, and indexes the transfinite Turing jump hierarchy of hyperarithmetical sets.

**How the definition helps.** Packing the limit-producing algorithm directly into the code 3·5<sup>e</sup> makes effective transfinite recursion along 𝒪 work uniformly across all computable ordinals. The hard work is proving Spector's uniqueness theorem that the resulting jump degree depends only on the ordinal, not the notation (our own).

**Wikipedia:** [Kleene's O](https://en.wikipedia.org/wiki/Kleene%27s_O). It says: “Kleene's 𝒪 is a canonical subset of the natural numbers when regarded as ordinal notations. It contains ordinal notations for every computable ordinal, that is, ordinals below Church–Kleene ordinal, ω1CK.”

**Sources:**

- Kleene, On notation for ordinal numbers (1938)

### Every computable function on the real numbers is continuous

**Remember:** Computable real functions read finite rational name prefixes, forcing every output bound to depend continuously on input.

*True by definition. Confidence: medium.* Rank \#11647. MSC 03D78 (Computation over the reals, computable analysis). arXiv cs.LO, math.LO. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A name for x is a rational sequence (qₙ) satisfying \|qₙ − x\| ≤ 2⁻ⁿ for every natural number n. A function f is computable if one algorithm, reading any name for any x, produces a name for f(x).

**Problem.** Every computable function from ℝ to ℝ is continuous.

**How the definition helps.** An algorithm writes each output approximation after reading finitely many input terms, so points close to x get that same approximation (our own). Precisely, take a name of x with strict error bounds. Every nearby point has a name with the same first terms, so its value lies within twice that output error of f(x).

**Wikipedia:** [Computable analysis](https://en.wikipedia.org/wiki/Computable_analysis). It says: “One of the basic results of computable analysis is that every computable function from ℝ to ℝ is continuous.”

**Sources:**

- [K. Weihrauch, Computable Analysis: An Introduction, Springer (2000)](https://doi.org/10.1007/978-3-642-56999-9)

### Effective Polish spaces unify computable analysis via computable dense nets

**Remember:** A numbered dense sequence with computable rational distances unifies computable analysis on Polish spaces.

*Makes the theorem clean to state or prove.* Rank \#11930. MSC 03D78 (Computation over the reals, computable analysis), 03E15. arXiv math.LO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An effective Polish space is a complete separable metric space with a numbered dense sequence (c<sub>i</sub>) for which the rational distance comparisons d(c<sub>i</sub>, c<sub>j</sub>) ≤ m/(k+1) and d(c<sub>i</sub>, c<sub>j</sub>) &lt; m/(k+1) are computable.

**Problem.** Effective Polish spaces provide a unified setting for effective descriptive set theory, computable probability, and computable analysis on ℝ, 2<sup>ℕ</sup>, and ℕ<sup>ℕ</sup>.

**How the definition helps.** Reducing metric topology to computable rational balls around a numbered dense skeleton lets every point be named by fast Cauchy sequences of indices, transferring recursion theory across analysis. The hard work is proving effective analogues of Baire category and Borel isomorphism theorems (our own).

**Wikipedia:** [Effective Polish space](https://en.wikipedia.org/wiki/Effective_Polish_space). It says: “Formally, an effective Polish space is a complete separable metric space X with metric d such that there is a countable dense subset C=(c0,c1,…) of X that makes the following two relations on ℕ4 computable: P(i,j,k,m)⟺d(ci,cj)≤mk+1,Q(i,j,k,m)⟺d(ci,cj)&lt;mk+1.”

**Sources:**

- Moschovakis, Descriptive Set Theory (1980)

### Computable presentations turn algebraic structures into effective objects

**Remember:** Presenting countable models on ℕ with computable operations makes effective categoricity sharp and testable.

*Makes the theorem clean to state or prove.* Rank \#11421. MSC 03D45 (Theory of numerations, effectively presented structures), 03C57. arXiv math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A computable presentation of a countable structure has domain ℕ (or a computable subset) with all basic functions and relations computable uniformly.

**Problem.** Computable model theory determines which classical structures (fields, groups, linear orders) admit computable or decidable copies and whether copies are computably isomorphic.

**How the definition helps.** Pinning elements to natural-number codes lets priority arguments and effective Henkin constructions measure the exact algorithmic cost of algebraic invariants like transcendence bases or Scott ranks. The hard work is building non-computably-isomorphic computable copies via injury constructions (our own).

**Wikipedia:** [Computable model theory](https://en.wikipedia.org/wiki/Computable_model_theory). It says: “Computable model theory introduces the ideas of computable and decidable models and theories, and one of the basic problems is discovering whether or not computable or decidable models fulfilling certain model-theoretic conditions can be shown to exist.”

**Sources:**

- Ash &amp; Knight, Computable Structures and the Hyperarithmetical Hierarchy (2000)

### Higher-order functionals lift computability from integers to function inputs

**Remember:** Treating functions as inputs to higher-type functionals extends recursion to operators of arbitrary finite type.

*Makes the theorem clean to state or prove.* Rank \#7818. MSC 03D65 (Higher-type and set recursion theory), 03B40. arXiv math.LO, cs.LO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A higher-order function (functional) takes one or more functions as arguments or returns a function as output, carrying finite types built by τ<sub>1</sub> → τ<sub>2</sub>.

**Problem.** Kleene's higher-type recursion and typed λ-calculus extend computability and proof-theoretic functionals smoothly across all finite types.

**How the definition helps.** Allowing procedures to invoke function arguments as sub-computations unifies oracle recursion, System T, and bar recursion inside a single typed hierarchy. The hard work is characterizing continuity and extensionality for type-3 and higher functionals (our own).

**Wikipedia:** [Higher-order function](https://en.wikipedia.org/wiki/Higher-order_function). It says: “In mathematics and computer science, a higher-order function (HOF) is a function that does at least one of the following: takes one or more functions as arguments (i.e. a procedural parameter, which is a parameter of a procedure that is itself a procedure), returns a function as its result. ... in a typed lambda calculus, from which most functional programming languages are derived, higher-order functions that take one function as argument are values with types of the form (τ1→τ2)→τ3.”

**Sources:**

- Kleene, Recursive functionals and quantifiers of finite types I (1959)

### Truth-table reductions freeze oracle queries into a finite Boolean formula

**Remember:** Fixing all oracle queries and their Boolean table in advance strictly refines adaptive Turing reducibility.

*True by definition.* Rank \#12107. MSC 03D30 (Other degrees and reducibilities in computability and recursion theory). arXiv math.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A set A is truth-table reducible to B if a total computable function maps each x to finitely many query elements and a Boolean formula (truth table) whose value on B's answers decides x ∈ A.

**Problem.** Truth-table reducibility is strictly stronger than Turing reducibility and corresponds to total continuous functionals on Cantor space (Nerode's theorem).

**How the definition helps.** Removing adaptive query dependence guarantees termination on every oracle, turning a reduction into a uniformly continuous map on 2<sup>ℕ</sup> and exposing strict separations from Turing degrees. The hard work is building a set Turing-reducible but not truth-table reducible to another (our own).

**Wikipedia:** [Truth-table reduction](https://en.wikipedia.org/wiki/Truth-table_reduction). It says: “In contrast, a truth-table reduction or a weak truth-table reduction must present all of its (finitely many) oracle queries at the same time. In a truth-table reduction, the reduction also gives a boolean formula (a truth table) that, when given the answers to the queries, will produce the final answer of the reduction.”

**Sources:**

- Post, Recursively enumerable sets of positive integers and their decision problems (1944)

### Defining computable reals by approximations avoids digit traps

**Remember:** Defining computable reals by ε-rational approximations avoids infinite carry traps, keeping addition computable.

*Makes the theorem clean to state or prove.* Rank \#5410. MSC 03D78 (Computation over the reals, computable analysis). arXiv math.LO, cs.LO. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A real number a is computable if some algorithm, given any positive rational error bound ε, returns a rational r with \|r − a\| ≤ ε.

**Problem.** With ε-approximations, one algorithm computes the sum and the product of any two computable reals from the programs that represent them. With decimal digits, no such algorithm exists.

**How the definition helps.** With error bounds, an algorithm can ask for its inputs to whatever precision the output needs (our own). For a product, a coarse first approximation bounds the inputs and so how much errors grow. With digits, the first digit of a sum can depend on whether a run of 9s in an input ever ends, which no algorithm can decide (our own).

**Wikipedia:** [Computable number](https://en.wikipedia.org/wiki/Computable_number). It says: “This lack of uniformity is one reason why the contemporary definition of computable numbers uses ε approximations rather than decimal expansions.”

**Sources:**

- [Turing, A. M. (1936/1937). On computable numbers, with an application to the Entscheidungsproblem. Proc. London Math. Soc. (2) 42, 230–265.](https://doi.org/10.1112/plms/s2-42.1.230)
- [Hirst, J. L. (2007). Representations of reals in reverse mathematics. Bull. Polish Acad. Sci. Math. 55(4), 303–316.](https://doi.org/10.4064/ba55-4-2)

### Enumeration reducibility compares sets using only positive membership facts

**Remember:** Transforming any enumeration of B into one of A extends reducibility to partial information and preserves c.e. sets.

*True by definition.* Rank \#12748. MSC 03D30 (Other degrees and reducibilities in computability and recursion theory), 03D25. arXiv math.LO. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A set A is enumeration-reducible to B if an effective procedure turns every enumeration of B (in any order) into an enumeration of A, using only finite subsets of B as positive axioms.

**Problem.** Enumeration degrees embed the Turing degrees faithfully while capturing partial-function computability and preserving computable enumerability downward.

**How the definition helps.** Dropping negative oracle queries turns reducibility into a monotone c.e. operator on finite sets, so computably enumerable sets sit cleanly at the bottom degree. The hard work is constructing quasiminimal enumeration degrees that lie above no nonzero total degree (our own).

**Wikipedia:** [Enumeration reducibility](https://en.wikipedia.org/wiki/Enumeration_reducibility). It says: “Roughly speaking, A is enumeration-reducible to B if an enumeration of B can be algorithmically converted to an enumeration of A. In particular, if B is computably enumerable, then A also is.”

**Sources:**

- Friedberg &amp; Rogers, Reducibility and completeness for sets of integers (1959)

### Prefix-free programs make Chaitin's halting probability Ω converge

**Remember:** Forbidding any program from being a prefix of another forces ∑ 2<sup>-\|p\|</sup> ≤ 1, making Chaitin's Ω converge.

*True by definition.* Rank \#3463. MSC 03D32 (Algorithmic randomness and dimension), 68Q30. arXiv math.LO, cs.IT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Chaitin's constant Ω is the sum of 2 to the power −\|p\| over all halting programs p of a universal machine. The halting programs must be prefix-free, meaning that no halting program is the start of another.

**Problem.** Chaitin's constant Ω, the halting probability of a prefix-free universal machine, is a real number between 0 and 1.

**How the definition helps.** Prefix-free programs mark disjoint sets of infinite binary sequences, of measure 2 to the power −\|p\| (our own), so the sum is at most 1 by Kraft's inequality. Universality gives a halting program, so Ω &gt; 0. If Ω were 1, enumerating halting programs until the sum passes 1 − 2⁻ⁿ would decide halting for all programs of length n, which is impossible (our own).

**Wikipedia:** [Chaitin's constant](https://en.wikipedia.org/wiki/Chaitin%27s_constant), [Kraft–McMillan inequality](https://en.wikipedia.org/wiki/Kraft%E2%80%93McMillan_inequality). It says: “The requirement that the domain be prefix-free, together with Kraft's inequality, ensures that this sum converges to a real number between 0 and 1.”

**Sources:**

- [Chaitin, G. J. (1975). A theory of program size formally identical to information theory. Journal of the ACM 22, 329–340.](https://doi.org/10.1145/321892.321894)

### Medvedev reducibility compares mass problems by one uniform oracle machine

**Remember:** Requiring one oracle machine to map any solution of Q to one of P gives mass problems a Brouwer-algebra degree lattice.

*Makes the theorem clean to state or prove.* Rank \#13106. MSC 03D30 (Other degrees and reducibilities in computability and recursion theory), 03B20. arXiv math.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A mass problem P ⊆ ℕ<sup>ℕ</sup> is Medvedev-reducible to Q if a single oracle Turing machine computes some function in P whenever supplied with any function from Q as oracle.

**Problem.** The Medvedev degrees form a distributive lattice with a dual Heyting structure that interprets intuitionistic propositional logic as a calculus of computational problems.

**How the definition helps.** Demanding uniformity across all solutions in Q makes joins and meets mirror logical conjunction and disjunction directly, generalizing Turing degrees from singletons to solution sets. The hard work is matching the lattice identities to Jankov's logic rather than pure IPC (our own).

**Wikipedia:** [Medvedev reducibility](https://en.wikipedia.org/wiki/Medvedev_reducibility). It says: “In computability theory, a set P of functions ℕ→ℕ is said to be Medvedev-reducible to another set Q of functions ℕ→ℕ when there exists an oracle Turing machine that computes some function in P whenever it is given some function from Q as an oracle.”

**Sources:**

- Medvedev, Degrees of difficulty of the mass problem (1955)

### Productive sets make Gödel's first incompleteness one sentence

**Remember:** A productive set has a computable witness f(e) ∈ P \\ W<sub>e</sub> for every W<sub>e</sub> ⊆ P, blocking any c.e. complete arithmetic.

*True by definition.* Rank \#10843. MSC 03D25 (Recursively (computably) enumerable sets and degrees), 03F40. arXiv math.LO, cs.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A set P is productive if a computable function f escapes every computably enumerable subset of P. That is, whenever the e-th computably enumerable set Wₑ lies inside P, f(e) lies in P but not in Wₑ.

**Problem.** Gödel's first incompleteness theorem: no sound, effectively axiomatized theory proves all true sentences of arithmetic.

**How the definition helps.** The set of true arithmetic sentences is productive, so no effective list of truths is complete (our own). The theorems of a sound, effectively axiomatized theory form such a list, so some true sentence is missing (our own).

**Wikipedia:** [Creative and productive sets](https://en.wikipedia.org/wiki/Creative_and_productive_sets). It says: “whenever W is a recursively enumerable set of true sentences, there is at least one true sentence that is not in W.”

**Sources:**

- [Post, E. L. (1944). Recursively enumerable sets of positive integers and their decision problems. Bulletin of the American Mathematical Society 50, 284–316.](https://doi.org/10.1090/S0002-9904-1944-08111-1)
- [Myhill, J. (1955). Creative sets. Zeitschrift für mathematische Logik und Grundlagen der Mathematik 1, 97–108.](https://doi.org/10.1002/malq.19550010205)

### Post's simple sets are noncomputable c.e. sets by definition

**Remember:** A simple set is c.e. with infinite complement holding no infinite c.e. subset, so its complement cannot be c.e.

*True by definition.* Rank \#11271. MSC 03D25 (Recursively (computably) enumerable sets and degrees). arXiv math.LO, cs.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A set S is simple if it is computably enumerable, its complement is infinite, and its complement contains no infinite computably enumerable set.

**Problem.** Every simple set is computably enumerable but not computable.

**How the definition helps.** Computable enumerability is part of simplicity. If S were computable, its infinite complement would itself be computably enumerable, contrary to the defining condition (our own).

**Wikipedia:** [Simple set](https://en.wikipedia.org/wiki/Simple_set). It says: “He succeeded in the first part (which is obvious by definition), but for the other part, he managed only to prove nonexistence of a many-one reduction.”

**Sources:**

- [Post, E. L. (1944). Recursively enumerable sets of positive integers and their decision problems. Bulletin of the American Mathematical Society 50, 284–316.](https://doi.org/10.1090/S0002-9904-1944-08111-1)

### Gödel's constructible sets L come with a definable well-order

**Remember:** Building L\_α from definable subsets gives L a canonical well-order, proving Con(ZF) implies Con(ZFC + GCH).

*True by definition.* Rank \#1446. MSC 03E45 (Inner models, including constructibility, ordinal definability, and core models), 03E35, 03E50. arXiv math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The constructible universe L is built in stages indexed by the ordinals, starting from ∅ and taking unions at limit stages. Each successor stage consists of the subsets of the previous stage that are definable over it with parameters. A set is constructible if it belongs to some stage.

**Problem.** The constructible universe L has a well-order of all its sets that a formula without parameters defines in L. So the axiom of choice holds in L, and if ZF is consistent, so is ZF with the axiom of choice.

**How the definition helps.** Every constructible set has a definition, made of a formula and finitely many parameters from an earlier stage. Definitions can be ordered, so each set inherits the order of its least definition (our own). By recursion on stages, compare formula numbers first and then parameter tuples by the earlier order, which defines a well-order in L without parameters. Gödel's theorem that ZF holds in L then gives choice in L and the relative consistency.

**Wikipedia:** [Constructible universe](https://en.wikipedia.org/wiki/Constructible_universe). It says: “Notice that this well-ordering can be defined within L itself by a formula of set theory with no parameters, only the free-variables x and y.”

**Sources:**

- [Gödel, K. (1938). The consistency of the axiom of choice and of the generalized continuum-hypothesis. Proceedings of the National Academy of Sciences 24, 556–557.](https://doi.org/10.1073/pnas.24.12.556)

### Generic extensions V\[G\] prove the independence of CH and AC by forcing

**Remember:** Adjoining a filter G meeting every ground-model dense set builds a ZFC extension V\[G\] whose truth is decided inside V.

*Makes the theorem clean to state or prove.* Rank \#1960. MSC 03E35 (Consistency and independence results), 03E40. arXiv math.LO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a poset P in a ground model M, a generic extension M\[G\] evaluates P-names using a filter G ⊆ P that intersects every dense subset of P belonging to M.

**Problem.** Cohen used forcing extensions to prove the Continuum Hypothesis and the Axiom of Choice are independent of ZF and ZFC.

**How the definition helps.** Because every sentence true in M\[G\] is already forced by some single condition p ∈ G via a relation definable inside M, checking ZFC axioms and cardinalities in M\[G\] reduces to combinatorics of P in M. The hard work is proving the Truth and Definability Lemmas for the forcing relation (our own).

**Wikipedia:** [Forcing (mathematics)](https://en.wikipedia.org/wiki/Forcing_%28mathematics%29). It says: “Intuitively, forcing can be thought of as a technique to expand the set theoretical universe V to a larger universe V\[G\] by introducing a new "generic" object G. Forcing was first used by Paul Cohen in 1963, to prove the independence of the axiom of choice and the continuum hypothesis from Zermelo–Fraenkel set theory.”

**Sources:**

- Cohen, The independence of the continuum hypothesis (1963)

### The countable chain condition stops forcing from collapsing cardinals

**Remember:** Requiring every antichain of forcing conditions to be countable preserves all cardinals and cofinalities.

*Rules out counterexamples.* Rank \#813. MSC 03E40 (Other aspects of forcing and Boolean-valued models). arXiv math.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A partial order of forcing conditions has the countable chain condition, or is ccc, if every antichain is countable. An antichain is a set of conditions in which no two have a common extension.

**Problem.** Forcing with a ccc partial order preserves all cardinals. In particular, Cohen's forcing that adds ℵ₂ new real numbers keeps ℵ₁ and ℵ₂ as cardinals.

**How the definition helps.** Under ccc, each value f(α) of a function in the extension has only countably many possible values in the ground model (our own). So a surjection in the extension from an infinite cardinal λ onto a larger cardinal κ gives λ countable ground-model sets that cover κ. Their union has size λ, which is impossible. Finite partial maps from ω to ω₁ are not ccc, and their generic union maps ω onto ω₁.

**Wikipedia:** [Forcing (mathematics)](https://en.wikipedia.org/wiki/Forcing_%28mathematics%29), [Countable chain condition](https://en.wikipedia.org/wiki/Countable_chain_condition). It says: “In the theory of forcing, ccc partial orders are used because forcing with any generic set over such an order preserves cardinals and cofinalities.”

**Sources:**

- [Cohen, P. J. (1963). The independence of the continuum hypothesis. Proceedings of the National Academy of Sciences 50, 1143–1148.](https://doi.org/10.1073/pnas.50.6.1143)

### Stationary sets meet every club, powering Fodor's lemma

**Remember:** Calling S ⊆ κ stationary when it meets every club makes every regressive map constant on a stationary subset.

*Makes the theorem clean to state or prove.* Rank \#3969. MSC 03E05 (Other combinatorial set theory). arXiv math.LO. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a regular uncountable cardinal κ, a subset C ⊆ κ is club if it is unbounded and closed under limits below κ. A subset S ⊆ κ is stationary if S intersects every club subset of κ.

**Problem.** Fodor's pressing-down lemma: if f: S → κ is regressive (f(α) &lt; α for all α ∈ S) on a stationary set S ⊆ κ, then f is constant on some stationary subset of S.

**How the definition helps.** Because the club filter on regular uncountable κ is closed under diagonal intersections, if every fiber f⁻¹({γ}) missed some club C\_γ, the diagonal intersection Δ\_γ C\_γ would be a club disjoint from S—contradicting stationarity (our own).

**Wikipedia:** [Stationary set](https://en.wikipedia.org/wiki/Stationary_set). It says: “If κ is a cardinal of uncountable cofinality, S ⊆ κ, and S intersects every club set in κ, then S is called a stationary set.”

**Sources:**

- Fodor, G. (1956). Eine Bemerkung zur Theorie der regressiven Funktionen. Acta Sci. Math. (Szeged) 17, 139–142.
- Jech, T. (2003). Set Theory (3rd Millennium ed.). Springer.

### Measurable cardinals are critical points of embeddings of V

**Remember:** The least ordinal κ moved by an elementary embedding j: V → M carries the κ-complete ultrafilter {A : κ ∈ j(A)}.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#1245. MSC 03E55 (Large cardinals). arXiv math.LO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** An elementary embedding j: V → M maps the universe V of all sets into a transitive class M and preserves truth. That is, a first-order formula holds of sets in V exactly when it holds of their images in M. The critical point of j is the least ordinal κ with j(κ) ≠ κ.

**Problem.** The critical point κ of every elementary embedding j: V → M other than the identity is a measurable cardinal. That is, κ is uncountable, and some ultrafilter on κ contains no singleton and contains every intersection of fewer than κ members.

**How the definition helps.** The sets A ⊆ κ with κ ∈ j(A) form an ultrafilter, by elementarity for complements and intersections (our own). Because j fixes every ordinal below κ, this ultrafilter contains no singleton and is closed under intersections of fewer than κ members. A standard lemma shows that κ is an uncountable cardinal, so κ is measurable.

**Wikipedia:** [Critical point (set theory)](https://en.wikipedia.org/wiki/Critical_point_%28set_theory%29). It says: “If N is V, then κ (the critical point of j) is always a measurable cardinal”

**Sources:** none listed.

### Extensional well-founded relations collapse to a transitive set

**Remember:** Defining π(x) = {π(y) : y E x} on a well-founded extensional relation produces a unique Mostowski collapse.

*Rules out counterexamples.* Rank \#2985. MSC 03E30 (Axiomatics of classical set theory and its fragments), 03E20. arXiv math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A relation R on a class is well-founded if every nonempty subset has an R-minimal element, and set-like if the predecessors of each element form a set. It is extensional if different elements always have different sets of R-predecessors.

**Problem.** Every set-like, well-founded, extensional relation is isomorphic to the membership relation on a transitive class, a class that contains every element of its elements. The transitive class and the isomorphism are both unique.

**How the definition helps.** Well-founded recursion defines the collapse, which sends each x to the set of images of its R-predecessors, and extensionality is exactly what makes it one-to-one. Without extensionality, two elements with no predecessors both go to ∅ (our own example). Without well-foundedness the lemma fails, as for a model of ZF that is not well-founded.

**Wikipedia:** [Mostowski collapse lemma](https://en.wikipedia.org/wiki/Mostowski_collapse_lemma). It says: “The homomorphism F is an isomorphism if and only if R is extensional.”

**Sources:**

- [Mostowski, A. (1949). An undecidable arithmetical statement. Fundamenta Mathematicae 36, 143–164.](https://doi.org/10.4064/fm-36-1-143-164)

### Martin's axiom extends Baire category to fewer than continuum dense sets

**Remember:** Extending Rasiowa–Sikorski to &lt; 2<sup>ℵ<sub>0</sub></sup> dense sets in ccc posets settles Suslin's problem without assuming CH.

*Makes the theorem clean to state or prove.* Rank \#2458. MSC 03E50 (Continuum hypothesis and Martin's axiom), 03E57, 54A35. arXiv math.LO, math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Martin's axiom MA(κ) asserts that for every ccc partial order P and every family D of at most κ dense subsets of P, there exists a filter in P meeting every member of D; MA states MA(κ) for all κ &lt; 2<sup>ℵ<sub>0</sub></sup>.

**Problem.** Solovay and Tennenbaum proved MA + ¬CH is consistent with ZFC, and MA(ℵ<sub>1</sub>) refutes the existence of Suslin trees and forces unions of &lt; 2<sup>ℵ<sub>0</sub></sup> null or meager sets to stay null or meager.

**How the definition helps.** Packaging iterated ccc forcing into one combinatorial axiom lets mathematicians construct generic objects meeting &lt; 2<sup>ℵ<sub>0</sub></sup> requirements just like a countable Rasiowa–Sikorski diagonalization. The hard work is Solovay–Tennenbaum's theorem that finite-support iterations of ccc forcings stay ccc (our own).

**Wikipedia:** [Martin's axiom](https://en.wikipedia.org/wiki/Martin%27s_axiom). It says: “Informally, it says that all cardinals less than the cardinality of the continuum, 𝔠, behave roughly like ℵ0. The intuition behind this can be understood by studying the proof of the Rasiowa–Sikorski lemma. It is a principle that is used to control certain forcing arguments.”

**Sources:**

- Martin &amp; Solovay, Internal Cohen extensions (1970)

### The axiom of determinacy makes every set of reals regular via infinite games

**Remember:** Winning strategies for all ω-games force every set of reals to be Lebesgue measurable and have the perfect set property.

*Makes the theorem clean to state or prove.* Rank \#2898. MSC 03E60 (Determinacy principles), 03E15, 28E15. arXiv math.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The axiom of determinacy (AD) states that for every subset A ⊆ ℕ<sup>ℕ</sup>, one of the two players has a winning strategy in the infinite perfect-information game where players alternate choosing natural numbers.

**Problem.** Under ZF + AD, every subset of ℝ is Lebesgue measurable, has the Baire property, and has the perfect set property; Martin–Steel–Woodin proved AD holds in L(ℝ) from infinitely many Woodin cardinals.

**How the definition helps.** Encoding regularity properties as tailor-made games (Banach–Mazur, unfolding, covering games) turns a winning strategy for either player directly into a witnessing open set, null cover, or perfect tree. The hard work is Martin–Steel–Woodin's proof of projective and L(ℝ) determinacy from large cardinals (our own).

**Wikipedia:** [Axiom of determinacy](https://en.wikipedia.org/wiki/Axiom_of_determinacy). It says: “AD states that every game of a certain type is determined; that is, one of the two players has a winning strategy. ... Mycielski and Stanisław Świerczkowski contributed another one: AD implies that all sets of real numbers are Lebesgue measurable.”

**Sources:**

- Mycielski &amp; Steinhaus, A mathematical axiom contradicting the axiom of choice (1962)

### Complete Boolean algebras give quantified formulas truth values

**Remember:** Having arbitrary joins and meets lets ‖∃x φ(x)‖ be the join over names, powering Boolean-valued models of ZFC.

*Makes the theorem clean to state or prove.* Rank \#3865. MSC 03E40 (Other aspects of forcing and Boolean-valued models), 03C90, 06E10. arXiv math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Boolean algebra B is complete if every subset of B has a supremum, called its join, and an infimum, called its meet.

**Problem.** Let B be a complete Boolean algebra in a model of ZFC, and let Vᴮ be its class of B-valued names for sets. Then every set-theoretic formula with parameters in Vᴮ has a truth value in B, and every ZFC axiom has truth value 1.

**How the definition helps.** The truth value of ∃x φ(x) is the join of the truth values of φ(a) over all names a, and ∀ uses the meet (our own). These families of truth values can be infinite, so completeness is what makes the joins and meets exist. Atomic formulas and connectives have recursive clauses, so every formula gets a truth value. The Boolean-valued model theorem then gives every ZFC axiom truth value 1.

**Wikipedia:** [Boolean-valued model](https://en.wikipedia.org/wiki/Boolean-valued_model). It says: “The completeness of the Boolean algebra is required to define truth values for quantified formulas.”

**Sources:** none listed.

### The Lévy hierarchy makes bounded Δ<sub>0</sub> formulas absolute across transitive models

**Remember:** Bounding Δ<sub>0</sub> quantifiers to set members makes Δ<sub>0</sub> truth absolute across transitive models and anchors reflection.

*True by definition.* Rank \#8451. MSC 03E47 (Other notions of set-theoretic definability), 03E30. arXiv math.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** The Lévy hierarchy puts formulas with only bounded quantifiers (∀x ∈ y, ∃x ∈ y) in Δ<sub>0</sub>, and builds Σ<sub>n</sub> and Π<sub>n</sub> by alternating unbounded existential and universal quantifiers.

**Problem.** Every Δ<sub>0</sub> formula is absolute between transitive models of set theory, so Σ<sub>1</sub> formulas are upward absolute and basic set operations keep their meaning in L, V\_α, and forcing extensions.

**How the definition helps.** Transitivity guarantees every element of a set in M is already in M, so bounded quantifiers never see outside M and Δ<sub>0</sub> truth cannot change upon moving to a larger transitive universe. The hard work is checking which mathematical properties (like well-foundedness) can be rewritten in Δ<sub>1</sub> form (our own).

**Wikipedia:** [Lévy hierarchy](https://en.wikipedia.org/wiki/L%C3%A9vy_hierarchy). It says: “In set theory and mathematical logic, the Lévy hierarchy, introduced by Azriel Lévy in 1965, is a hierarchy of formulas in the formal language of the Zermelo–Fraenkel set theory (ZFC), which is typically called just the language of set theory.”

**Sources:**

- Lévy, A hierarchy of formulas in set theory (1965)

### Sunflowers (Δ-systems) prove the countable chain condition for Cohen forcing

**Remember:** Forcing all pairwise intersections to equal one root kernel lets the Δ-system lemma prove Cohen forcing is ccc in two lines.

*True by definition.* Rank \#5820. MSC 03E05 (Other combinatorial set theory), 03E40. arXiv math.LO, math.CO. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A sunflower (Δ-system) is a family of sets whose pairwise intersections all equal one common set, called the kernel (or root).

**Problem.** The Δ-system lemma guarantees that any uncountable family of finite sets contains an uncountable sunflower, proving product Cohen forcing has the countable chain condition.

**How the definition helps.** Once an uncountable family of finite partial functions has domains forming a sunflower, uncountably many must agree on the finite kernel and are therefore pairwise compatible. The hard work is the pigeonhole induction on finite set size extracting the sunflower (our own).

**Wikipedia:** [Sunflower (mathematics)](https://en.wikipedia.org/wiki/Sunflower_%28mathematics%29). It says: “In the mathematical fields of set theory and extremal combinatorics, a sunflower or Δ-system is a collection of sets in which the intersection of any two distinct sets is the same. This common intersection is called the kernel of the sunflower.”

**Sources:**

- Shanidze / Erdős &amp; Rado, Intersection theorems for systems of sets (1960)

### Uncountability keeps ℵ₀ out of strongly inaccessible cardinals

**Remember:** Requiring an inaccessible cardinal to be uncountable, regular, and strong limit makes V\_κ an unprovable ZFC model.

*Rules out counterexamples.* Rank \#6588. MSC 03E55 (Large cardinals), 03E30. arXiv math.LO. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A cardinal κ is strongly inaccessible if it is uncountable, regular and a strong limit. Regular means that κ is not a union of fewer than κ sets, each smaller than κ. Strong limit means that 2<sup>λ</sup> &lt; κ for every cardinal λ &lt; κ.

**Problem.** If κ is strongly inaccessible, then Vκ, the set of all sets of rank less than κ, is a model of ZFC. So, if ZFC is consistent, it does not prove that a strongly inaccessible cardinal exists.

**How the definition helps.** Uncountability makes Vκ satisfy the axiom of infinity, and regularity and the strong limit property close Vκ under the other axioms (our own remark). Without uncountability, ℵ₀ would qualify, since it is regular and a strong limit, but Vω does not satisfy the axiom of infinity. Gödel's second incompleteness theorem turns the model Vκ into the unprovability (our own remark).

**Wikipedia:** [Inaccessible cardinal](https://en.wikipedia.org/wiki/Inaccessible_cardinal). It says: “From some perspectives, the requirement that a weakly or strongly inaccessible cardinal be uncountable is unnatural or unnecessary. Even though ℵ₀ is countable, it is regular and is a strong limit cardinal.”

**Sources:**

- [Sierpiński, W. and Tarski, A. (1930). Sur une propriété caractéristique des nombres inaccessibles. Fundamenta Mathematicae 15, 292–300.](https://doi.org/10.4064/fm-15-1-292-300)
- [Zermelo, E. (1930). Über Grenzzahlen und Mengenbereiche. Fundamenta Mathematicae 16, 29–47.](https://doi.org/10.4064/fm-16-1-29-47)

### Alternating projections and complements build the projective hierarchy of reals

**Remember:** Alternating projections and complements from Borel sets builds the projective hierarchy tied to large cardinals.

*Makes the theorem clean to state or prove.* Rank \#4898. MSC 03E47 (Other notions of set-theoretic definability), 03E15, 54H05. arXiv math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a Polish space X, Σ¹<sub>1</sub> sets are analytic (projections of Borel sets), Π¹<sub>n</sub> sets are complements of Σ¹<sub>n</sub> sets, and Σ¹<sub>n+1</sub> sets are projections of Π¹<sub>n</sub> sets in X × Y.

**Problem.** Lusin's projective hierarchy classifies definable subsets of ℝ beyond Borel sets, where ZFC settles level 1 while projective determinacy (from Woodin cardinals) settles regularity at all levels.

**How the definition helps.** Mirroring existential and negation steps geometrically as projection and complementation links real analysis directly to second-order arithmetic and infinite games. The hard work is establishing universal sets at each level and proving determinacy from large cardinals (our own).

**Wikipedia:** [Projective hierarchy](https://en.wikipedia.org/wiki/Projective_hierarchy). It says: “In the mathematical field of descriptive set theory, a subset A of a Polish space X is projective if it is Σ1n for some positive integer n. Here A is Σ11 if A is analytic, Π1n if the complement of A is Σ1n, Σ1n+1 if there is a Polish space Y and a Π1n subset C⊆X×Y such that A is the projection of C onto X”

**Sources:**

- Kechris, Classical Descriptive Set Theory (1995)

### Jensen's diamond principle guesses every subset on a stationary set

**Remember:** A sequence ⟨A\_α⟩ guessing every X ⊆ ω<sub>1</sub> stationarily often builds Suslin trees in one transfinite recursion.

*Makes the theorem clean to state or prove.* Rank \#7018. MSC 03E65 (Other set-theoretic hypotheses and axioms), 03E05, 03E45. arXiv math.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Jensen's diamond principle ◊ asserts the existence of a sequence ⟨A\_α ⊆ α : α &lt; ω<sub>1</sub>⟩ such that for every subset X ⊆ ω<sub>1</sub>, the set {α &lt; ω<sub>1</sub> : X ∩ α = A\_α} is stationary in ω<sub>1</sub>.

**Problem.** ◊ holds in Gödel's constructible universe L, implies CH, and directly yields a Suslin tree, an Ostaszewski space, and non-free Whitehead groups.

**How the definition helps.** Anticipating every future antichain or map at a stationary set of countable stages lets a transfinite construction diagonalize against all ℵ<sub>1</sub>-sized objects using only local countable decisions. The hard work is Jensen's fine-structural proof that ◊ holds in L (our own).

**Wikipedia:** [Diamond principle](https://en.wikipedia.org/wiki/Diamond_principle). It says: “In set theory, the diamond principle, denoted ◊, is a combinatorial principle introduced by Ronald Jensen that holds in the constructible universe and that implies the continuum hypothesis. Jensen extracted the diamond principle from his proof that the axiom of constructibility implies the existence of a Suslin tree.”

**Sources:**

- Jensen, The fine structure of the constructible hierarchy (1972)

### Cofinality as shortest unbounded sequence is always regular

**Remember:** Defining cf(α) as the least length of a cofinal sequence in α forces cf(cf(α)) = cf(α) by composing sequences.

*True by definition. Confidence: medium.* Rank \#2605. MSC 03E10 (Ordinal and cardinal numbers). arXiv math.LO. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The cofinality cf(α) of a nonzero limit ordinal α is the length of the shortest nondecreasing sequence in α with no upper bound below α. A nonzero limit ordinal is regular if it equals its cofinality.

**Problem.** For every nonzero limit ordinal α, cf(α) is regular, that is, cf(cf(α)) = cf(α).

**How the definition helps.** Composing two nondecreasing unbounded maps gives another one, so an unbounded sequence in cf(α) shorter than cf(α) would give a shorter unbounded sequence in α (our own). Here cf(α) is a nonzero limit, since a sequence with a last value is bounded. The identity on cf(α) gives the other inequality.

**nLab:** [cofinality](https://ncatlab.org/nlab/show/cofinality). It says: “In general, an ordinal number α such that ocf(α) = α is called regular, so every ordinal cofinality is regular.”

**Sources:** none listed.

### Separating sets from proper classes makes NBG finitely axiomatizable

**Remember:** Restricting class comprehension to set-quantified formulas makes NBG a finitely axiomatized conservative extension.

*True by definition.* Rank \#4090. MSC 03E70 (Nonclassical and second-order set theories), 03E30. arXiv math.LO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Von Neumann–Bernays–Gödel set theory (NBG) distinguishes sets (classes that belong to some class) from proper classes, allowing comprehension only for formulas whose quantifiers range over sets.

**Problem.** NBG is a finitely axiomatizable conservative extension of ZFC: it proves the exact same set-theoretic sentences as ZFC while naming proper classes like V and Ord.

**How the definition helps.** Because every predicative formula is assembled from membership, equality, Boolean connectives, and set projection, finitely many Bernays–Gödel class operations generate all definable classes by induction on formula length. The hard work is verifying conservativity over ZFC via forcing or model-theoretic expansion (our own).

**Wikipedia:** [Von Neumann–Bernays–Gödel set theory](https://en.wikipedia.org/wiki/Von_Neumann%E2%80%93Bernays%E2%80%93G%C3%B6del_set_theory). It says: “NBG introduces the notion of class, which is a collection of sets defined by a formula whose quantifiers range only over sets. ... NBG is finitely axiomatizable, while ZFC and MK are not. A key theorem of NBG is the class existence theorem, which states that for every formula whose quantifiers range only over sets, there is a class consisting of the sets satisfying the formula.”

**Sources:**

- Gödel, The Consistency of the Continuum Hypothesis (1940)

### Partition calculus arrow notation lifts Ramsey's theorem to uncountable cardinals

**Remember:** Packaging homogeneous-set existence into κ → (λ)<sup>r\_μ</sup> lets Erdős–Rado step up iterated power cardinals cleanly.

*Makes the theorem clean to state or prove.* Rank \#7890. MSC 03E02 (Partition relations), 05D10. arXiv math.LO, math.CO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The partition relation κ → (λ)<sup>r\_μ</sup> asserts that every coloring of r-element subsets of κ with μ colors has a homogeneous subset of size λ whose r-subsets all get the same color.

**Problem.** The Erdős–Rado theorem proves (ℶ<sub>r</sub>(κ))<sup>+</sup> → (κ<sup>+</sup>)<sup>r+1</sup>\_κ for every infinite cardinal κ, extending Ramsey's theorem throughout the transfinite cardinal hierarchy.

**How the definition helps.** Abstracting homogeneous-set guarantees into arrow calculus turns iterated branching-tree arguments into an induction on exponent r with exact beth-number jumps. The hard work is constructing the end-homogeneous splitting tree of height κ<sup>+</sup> (our own).

**Wikipedia:** [Erdős–Rado theorem](https://en.wikipedia.org/wiki/Erd%C5%91s%E2%80%93Rado_theorem). It says: “In partition calculus, part of combinatorial set theory, a branch of mathematics, the Erdős–Rado theorem is a basic result extending Ramsey's theorem to uncountable sets.”

**Sources:**

- Erdős &amp; Rado, A partition calculus in set theory (1956)

### Aronszajn trees separate König's lemma at ω from uncountable cardinals

**Remember:** An ω<sub>1</sub>-tree with countable levels and no uncountable branch refutes König's lemma at ℵ<sub>1</sub> and tests compactness.

*Rules out counterexamples.* Rank \#9394. MSC 03E05 (Other combinatorial set theory), 03E55. arXiv math.LO. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A κ-Aronszajn tree is a tree of height κ in which every level has size less than κ yet every branch has height less than κ; an Aronszajn tree is an ℵ<sub>1</sub>-Aronszajn tree.

**Problem.** Aronszajn proved in ZFC that an ℵ<sub>1</sub>-Aronszajn tree exists, refuting the uncountable analogue of König's lemma, whereas the absence of κ-Aronszajn trees (the tree property) characterizes weak compactness among inaccessibles.

**How the definition helps.** Building rational-indexed bounded increasing sequences of countable ordinals keeps levels countable while preventing any ω<sub>1</sub>-branch from embedding into ℚ. The hard work is maintaining extendability at limit levels inductively (our own).

**Wikipedia:** [Aronszajn tree](https://en.wikipedia.org/wiki/Aronszajn_tree). It says: “In set theory, an Aronszajn tree is a tree of uncountable height with no uncountable branches and no uncountable levels. ... A cardinal κ for which no κ-Aronszajn trees exist is said to have the tree property”

**Sources:**

- Kurepa, Ensembles ordonnés et ramifiés (1935)

### Defining properness by preserved stationary sets makes iterations proper

**Remember:** Proper forcings preserve every stationary set of countable subsets, a property closed under two-step iterations.

*True by definition.* Rank \#9110. MSC 03E40 (Other aspects of forcing and Boolean-valued models). arXiv math.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A forcing order is proper if, for every uncountable set X, it keeps every stationary family of countable subsets of X stationary (our own formulation). A family is stationary if it meets every family of countable subsets that is unbounded under inclusion and closed under unions of increasing ω-sequences.

**Problem.** Let P be proper, and suppose P forces that Q is proper. Then the two-step iteration, P followed by Q, is proper.

**How the definition helps.** Preservation done twice is still preservation (our own). P preserves ω₁, so X stays uncountable, and a stationary family stays stationary after P and again after Q. Shelah's theorem matches this definition with the usual definition of properness.

**Wikipedia:** [Proper forcing axiom](https://en.wikipedia.org/wiki/Proper_forcing_axiom). It says: “forcing with P preserves stationary subsets”

**Sources:**

- [Thomas Jech, Set Theory (2003)](https://doi.org/10.1007/3-540-44761-X)

### Cardinal characteristics stratify the continuum between ℵ<sub>1</sub> and 2<sup>ℵ<sub>0</sub></sup>

**Remember:** Minimum sizes of unbounded or dominating real families turn continuum combinatorics into sharp cardinal bounds.

*Makes the theorem clean to state or prove.* Rank \#8860. MSC 03E17 (Cardinal characteristics of the continuum), 03E35. arXiv math.LO. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A cardinal characteristic of the continuum is an infinite cardinal invariant defined from combinatorial or analytic properties of ℝ (such as the bounding number 𝔟 and dominating number 𝔡) lying between ℵ<sub>1</sub> and 2<sup>ℵ<sub>0</sub></sup>.

**Problem.** ZFC proves a rich web of inequalities among continuum characteristics while iterated forcing separates almost every compatible pair consistently.

**How the definition helps.** Pinpointing the smallest family witnessing failure of an ℵ<sub>0</sub>-property (like eventual domination or splitting) turns vague questions about the size of the continuum into sharp cardinal invariants. The hard work is constructing specialized forcing notions (Hechler, Mathias, Cohen, Random) to separate specific pairs (our own).

**Wikipedia:** [Cardinal characteristic of the continuum](https://en.wikipedia.org/wiki/Cardinal_characteristic_of_the_continuum). It says: “In the mathematical discipline of set theory, a cardinal characteristic of the continuum is an infinite cardinal number that may consistently lie strictly between ℵ0 (the cardinality of the set of natural numbers), and the cardinality of the continuum, that is, the cardinality of the set ℝ of all real numbers.”

**Sources:**

- Blass, Combinatorial cardinal characteristics of the continuum (2010)

### Scott's trick defines cardinality as the lowest-rank sets of that size

**Remember:** Collecting only minimal-rank sets bijective with X makes cardinals actual sets in ZF without choice.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#3727. MSC 03E10 (Ordinal and cardinal numbers), 03E25. arXiv math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The stages V\_α of the set hierarchy are built from ∅ by repeated power sets. The rank of a set is the least ordinal α such that V\_α contains every element of the set. The Scott cardinal of a set X is the collection of sets in bijection with X whose rank is least among all such sets.

**Problem.** With the axiom of foundation and without the axiom of choice, the Scott cardinal of every set is a set. Two sets have the same Scott cardinal exactly when they are in bijection.

**How the definition helps.** Foundation gives every set a rank, so the sets in bijection with X have a least rank ρ (our own). All sets of rank ρ lie in the stage V<sub>ρ+1</sub>, so separation collects the Scott cardinal from that stage without choice (our own). Sets in bijection have the same Scott cardinal, since they are in bijection with the same sets. Conversely, equal Scott cardinals share a member, and composing bijections through it gives a bijection.

**nLab:** [cardinal number](https://ncatlab.org/nlab/show/cardinal+number). It says: “This will follow directly from the axiom of foundation; it will also follow from the axiom of choice, since then every set is isomorphic to a von Neumann ordinal.”

**Sources:**

- [Dana Scott, Definitions by abstraction in axiomatic set theory (abstract), Bulletin of the American Mathematical Society 61 (1955) 442](https://doi.org/10.1090/S0002-9904-1955-09941-5)

### Hereditarily ordinal definable sets build a ZFC inner model without V = L

**Remember:** Collecting sets hereditarily definable from ordinals yields an inner model HOD of ZFC with a canonical well-order.

*True by definition.* Rank \#10397. MSC 03E45 (Inner models, including constructibility, ordinal definability, and core models), 03E47. arXiv math.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A set is ordinal definable (OD) if it is definable in some V\_α from finitely many ordinals by a first-order formula; HOD consists of all sets whose transitive closure contains only OD sets.

**Problem.** In ZF alone, HOD is an inner model of ZFC that preserves large cardinals much better than L and proves the relative consistency of AC directly.

**How the definition helps.** Because every ordinal-definable set is uniquely named by its least (α, formula, ordinal tuple) code, HOD inherits a global definable well-ordering automatically. The hard work is verifying Reflection to define OD inside ZF without violating Tarski's undefinability of truth (our own).

**Wikipedia:** [Ordinal definable set](https://en.wikipedia.org/wiki/Ordinal_definable_set). It says: “In mathematical set theory, a set S is said to be ordinal definable if, informally, it can be defined in terms of a finite number of ordinals by a first-order formula. Ordinal definable sets were introduced by Gödel (1965).”

**Sources:**

- Myhill &amp; Scott, Ordinal definability (1971)

### The compactness definition gives weakly compact cardinals the tree property

**Remember:** Defining weak compactness by L<sub>κ,κ</sub> compactness yields branches in every κ-tree from consistent level conditions.

*True by definition. Confidence: medium.* Rank \#9624. MSC 03E55 (Large cardinals). arXiv math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An inaccessible cardinal κ is weakly compact if the following holds for every theory T of κ sentences of L<sub>κ,κ</sub>. If each subtheory of T with fewer than κ sentences has a model, then T has a model. In L<sub>κ,κ</sub>, conjunctions, disjunctions and quantifier blocks may have any length less than κ.

**Problem.** Let κ be weakly compact. Every tree of height κ whose levels all have fewer than κ nodes has a branch through every level.

**How the definition helps.** A branch is a choice of one node per level with all choices comparable, and this can be written as a theory of κ sentences (our own). Use one propositional variable per node, a disjunction at each level saying some node there is chosen, and a ban on choosing two incomparable nodes. Fewer than κ of these sentences mention boundedly many levels, by regularity, so the predecessors of one high node satisfy them, and compactness gives a model.

**Wikipedia:** [Weakly compact cardinal](https://en.wikipedia.org/wiki/Weakly_compact_cardinal). It says: “and every subset with less than κ elements has a model, then Σ has a model”

**Sources:** none listed.

### Cichoń's diagram organizes measure and category via four ideal invariants

**Remember:** Measuring additivity, covering, uniformity, and cofinality of null and meager ideals unifies real-line cardinal inequalities.

*Makes the theorem clean to state or prove.* Rank \#11022. MSC 03E17 (Cardinal characteristics of the continuum), 03E15. arXiv math.LO. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Cichoń's diagram arranges ten cardinal invariants of the continuum: additivity, covering, uniformity, and cofinality of the Lebesgue null ideal and the meager ideal, together with 𝔟 and 𝔡.

**Problem.** ZFC proves every arrow in Cichoń's diagram (including Bartoszyński's add(𝒩) ≤ add(ℳ)), and forcing proves all remaining consistent separations.

**How the definition helps.** Applying the same four ideal operators (add, cov, non, cof) to both null and meager sets exposes exact measure-category dualities and forces inequalities to fall out of Tukey connections. The hard work is proving the nontrivial cross-ideal inequalities (Bartoszyński, Miller) and ten-value forcing separations (our own).

**Wikipedia:** [Cichoń's diagram](https://en.wikipedia.org/wiki/Cicho%C5%84%27s_diagram). It says: “In set theory, Cichoń's diagram or Cichon's diagram is a table of 10 infinite cardinal numbers related to the set theory of the reals displaying the provable relations between these cardinal characteristics of the continuum. ... Four cardinals describe properties of the ideal of sets of measure zero; four more describe the corresponding properties of the ideal of meager sets (first category sets).”

**Sources:**

- Bartoszyński &amp; Judah, Set Theory: On the Structure of the Real Line (1995)

### Ramsey cardinals generalize infinite homogeneity to all finite subsets at once

**Remember:** Requiring one κ-sized set homogeneous simultaneously for all finite tuple lengths forces 0\# to exist and refutes V = L.

*True by definition.* Rank \#11048. MSC 03E02 (Partition relations), 03E55. arXiv math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An uncountable cardinal κ is Ramsey if every 2-coloring of all finite subsets \[κ\]<sup>&lt;ω</sup> admits a subset A of size κ such that for every n, all n-element subsets of A receive the same color.

**Problem.** Every Ramsey cardinal implies the existence of 0\# (Silver indiscernibles for L), proving V ≠ L and surpassing all weakly compact cardinals.

**How the definition helps.** Simultaneous homogeneity across all arities n supplies a full set of order indiscernibles for L\_κ directly from Skolem hull truth colorings. The hard work is extracting the canonical blueprint 0\# from those indiscernibles (our own).

**Wikipedia:** [Ramsey cardinal](https://en.wikipedia.org/wiki/Ramsey_cardinal). It says: “A cardinal number κ is called Ramsey if, for every function f: \[κ\]&lt;ω → {0, 1} there is a set A of cardinality κ that is homogeneous for f. That is, for every n, the function f is constant on the subsets of cardinality n from A. ... The existence of any of these kinds of Ramsey cardinal is sufficient to prove the existence of 0\#”

**Sources:**

- Erdős &amp; Hajnal, Some remarks concerning our paper 'On the structure of set-mappings' (1962)

### Bi-analytic Borel sets make Borel bijections into isomorphisms

**Remember:** By Suslin's theorem, Borel equals analytic with analytic complement, so injective Borel images stay Borel.

*True by definition.* Rank \#11270. MSC 03E15 (Descriptive set theory), 28A05. arXiv math.LO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A Polish space is a separable topological space whose topology comes from a complete metric. A subset of a Polish space is analytic if it is the image of a Polish space under a continuous map. Call a subset of a Polish space Borel if both it and its complement are analytic.

**Problem.** Let f be a measurable bijection between standard Borel spaces, spaces whose measurable sets are the Borel sets of a Polish topology. Then the inverse of f is measurable.

**How the definition helps.** The inverse is measurable when f sends Borel sets to Borel sets, so f must send each Borel set and its complement to analytic sets (our own). Each image is a projection of the Borel graph of f, and bijectivity makes the two images complements. Souslin's theorem matches this definition with the usual one.

**Wikipedia:** [Standard Borel space](https://en.wikipedia.org/wiki/Standard_Borel_space). It says: “a set that is both analytic and coanalytic is necessarily Borel”

**Sources:**

- [Alexander S. Kechris, Classical Descriptive Set Theory (1995)](https://doi.org/10.1007/978-1-4612-4190-4)

### Continuity at limits gives every normal function arbitrarily large fixed points

**Remember:** Strictly increasing ordinal maps taking suprema at limits hit fixed points by iterating ω steps from any start.

*Rules out counterexamples.* Rank \#12125. MSC 03E10 (Ordinal and cardinal numbers). arXiv math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A function f on the ordinals is normal if it is strictly increasing and continuous at limits. Continuity means that, at every nonzero limit ordinal γ, f(γ) is the supremum of the values f(ν) for ν &lt; γ.

**Problem.** Every normal function has arbitrarily large fixed points. For example, α ↦ ℵ\_α is normal, so some cardinals κ satisfy κ = ℵ\_κ.

**How the definition helps.** Iterate f from any ordinal: the iterates increase to a limit, and continuity makes that limit a fixed point (our own). Strict increase gives f(α) ≥ α, so the iterates never decrease. The successor map α ↦ α + 1 is strictly increasing but not continuous at limits, and it has no fixed point.

**Wikipedia:** [Normal function](https://en.wikipedia.org/wiki/Normal_function). It says: “But f(α) = α + 1 is not normal because it is not continuous at any limit ordinal”

**Sources:**

- [Veblen, O. (1908). Continuous increasing functions of finite and transfinite ordinals. Transactions of the American Mathematical Society 9, 280–292.](https://doi.org/10.1090/S0002-9947-1908-1500814-9)

### Ackermann coding makes the natural numbers a model of finite set theory

**Remember:** Encoding hereditarily finite sets as bitmasks ∑ 2<sup>c</sup> turns (ℕ, bit-in) directly into a model of ZF − Infinity.

*True by definition.* Rank \#10359. MSC 03E30 (Axiomatics of classical set theory and its fragments), 03C62. arXiv math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Ackermann coding numbers each hereditarily finite set, a finite set built from ∅ whose elements are again such sets. The code of a set is the sum of 2<sup>c</sup> over the codes c of its elements, so the elements are read off from the 1-bits.

**Problem.** Define i ∈ j on the natural numbers to hold exactly when bit i of j is 1, counting bits from zero. With this membership, the natural numbers model Zermelo–Fraenkel set theory without infinity.

**How the definition helps.** The coding is a bijection that turns membership into this bit test, so it carries the model of hereditarily finite sets to the natural numbers (our own). Uniqueness of binary expansion makes it bijective, and the 1-bit positions of n are smaller than n, so decoding works by induction.

**Wikipedia:** [Hereditarily finite set](https://en.wikipedia.org/wiki/Hereditarily_finite_set). It says: “The Ackermann coding can be used to construct a model of finitary set theory in the natural numbers.”

**Sources:**

- [Ackermann, W. (1937). Die Widerspruchsfreiheit der allgemeinen Mengenlehre. Mathematische Annalen 114, 305–315.](https://doi.org/10.1007/bf01594179)

### Filter extension makes strongly compact cardinals measurable at once

**Remember:** Extending every κ-complete filter to a κ-complete ultrafilter immediately turns the co-bounded filter into a measure.

*True by definition.* Rank \#9937. MSC 03E55 (Large cardinals). arXiv math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An uncountable regular cardinal κ is strongly compact if every proper κ-complete filter on any set extends to a κ-complete ultrafilter there. A filter is κ-complete if it contains every intersection of fewer than κ members.

**Problem.** Every strongly compact cardinal κ is measurable. That means κ carries a κ-complete ultrafilter that contains no singleton.

**How the definition helps.** Extending the filter of subsets of κ with complements of size less than κ gives a κ-complete ultrafilter with no singleton (our own). Regularity makes that filter κ-complete. The ultrafilter contains the complement of each singleton, so it contains no singleton.

**nLab:** [strongly compact cardinal](https://ncatlab.org/nlab/show/strongly+compact+cardinal). It says: “Strongly compact cardinals are measurable cardinals.”

**Sources:**

- [Thomas Jech, Set Theory (2003)](https://doi.org/10.1007/3-540-44761-X)

### Game Wadge reducibility turns Borel determinacy into Wadge's lemma

**Remember:** Defining A ≤<sub>W</sub> B by a passing-allowed game turns Borel determinacy directly into linear Wadge comparison.

*True by definition.* Rank \#12572. MSC 03E15 (Descriptive set theory), 03E60. arXiv math.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A set A of infinite sequences of natural numbers Wadge-reduces to a set B if the second player has a winning strategy in this game. The players alternately write natural numbers, building sequences x and y respectively, and only the second player may pass. The second player wins exactly when y is infinite and x ∈ A holds exactly when y ∈ B.

**Problem.** Let A and B be Borel subsets of Baire space, the space of infinite sequences of natural numbers. Then A Wadge-reduces to B, or B Wadge-reduces to the complement of A.

**How the definition helps.** Borel determinacy gives one player a winning strategy, and a second-player win is a Wadge reduction of A to B by definition. A winning first-player strategy turns each y continuously into an x with x ∉ A exactly when y ∈ B (our own). By the Wadge game characterization, such a continuous map gives a Wadge reduction of B to the complement of A.

**Wikipedia:** [Wadge hierarchy](https://en.wikipedia.org/wiki/Wadge_hierarchy). It says: “Since Borel determinacy is proved in ZFC, ZFC implies Wadge's lemma for Borel sets.”

**Sources:**

- [Donald A. Martin, Borel Determinacy (1975)](https://doi.org/10.2307/1971035)

### Aczel's anti-foundation axiom gives every pointed graph a unique circular set

**Remember:** Declaring every accessible pointed graph to have a unique decoration makes circular and coinductive sets uniquely solvable.

*True by definition.* Rank \#7702. MSC 03E70 (Nonclassical and second-order set theories), 03E65. arXiv math.LO, cs.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Aczel's anti-foundation axiom (AFA) replaces Regularity by stating that every accessible pointed directed graph has a unique decoration assigning a set to each node whose elements are the sets of its children.

**Problem.** Under ZFC⁻ + AFA, every system of set equations (such as Ω = {Ω}) has a unique solution, giving coinductive streams, processes, and bisimulation a canonical set-theoretic universe.

**How the definition helps.** Unique graph decorations turn the Mostowski collapse into a universal principle for arbitrary (not just well-founded) graphs, so bisimilar graphs collapse to equal sets immediately. The hard work is proving relative consistency of AFA with ZFC⁻ by quotienting graphs by bisimulation inside ZFC (our own).

**Wikipedia:** [Aczel's anti-foundation axiom](https://en.wikipedia.org/wiki/Aczel%27s_anti-foundation_axiom). It says: “In the foundations of mathematics, Aczel's anti-foundation axiom is an axiom set forth by Peter Aczel (1988), as an alternative to the axiom of foundation in Zermelo–Fraenkel set theory. It states that every accessible pointed directed graph corresponds to exactly one set.”

**Sources:**

- Aczel, Non-Well-Founded Sets (1988)

### Perfect trees make the Sacks fusion lemma statable by splitting levels

**Remember:** Perfect binary trees always extend to splitting nodes, letting level-by-level fusion keep intersections perfect.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12709. MSC 03E40 (Other aspects of forcing and Boolean-valued models). arXiv math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A perfect tree is a nonempty set of finite binary strings, closed under prefixes, in which every node extends to a splitting node. A splitting node is a node whose two one-bit extensions are both in the tree. It is an nth splitting node if exactly n splitting nodes are proper prefixes of it.

**Problem.** Let p₀ ⊇ p₁ ⊇ … be perfect trees such that each pₙ₊₁ keeps every nth splitting node of pₙ as a splitting node. Then their intersection is a perfect tree, so it is again a condition of Sacks forcing.

**How the definition helps.** Keeping the nth splitting nodes keeps every earlier one too, since each earlier one extends to an nth one (our own). For a node t of the intersection, take n greater than its length, so some nth splitting node of pₙ extends t. Every later tree keeps that node splitting, so it splits in the intersection.

**Wikipedia:** [List of forcing notions](https://en.wikipedia.org/wiki/List_of_forcing_notions). It says: “A tree p is stronger than q if p is contained in q.”

**Sources:**

- [Gerald E. Sacks, Forcing with perfect closed sets (1971)](https://doi.org/10.1090/pspum/013.1/0276079)

### The Hessenberg sum makes ordinal addition commutative

**Remember:** Adding Cantor normal forms like polynomials in ω makes Hessenberg ordinal addition commutative and associative.

*True by definition.* Rank \#8288. MSC 03E10 (Ordinal and cardinal numbers). arXiv math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Cantor normal form writes an ordinal as a polynomial in ω, with ordinal exponents and natural number coefficients. The natural sum of two ordinals, also called the Hessenberg sum, adds the coefficients of matching powers of ω. The natural product multiplies the two polynomials term by term, adds exponents by natural sum, and collects the terms by natural sum.

**Problem.** The natural sum is commutative and associative, and the natural product distributes over it.

**How the definition helps.** Both operations work coefficient by coefficient, so they inherit the laws of natural number arithmetic (our own). Adding coefficients is commutative and associative. Multiplying out and collecting equal exponents gives distributivity, as for polynomials.

**Wikipedia:** [Ordinal arithmetic](https://en.wikipedia.org/wiki/Ordinal_arithmetic). It says: “The natural sum and product are commutative and associative, and natural product distributes over natural sum.”

**Sources:** none listed.

### Hartogs numbers make cardinal trichotomy imply the axiom of choice

**Remember:** The least ordinal ℵ(X) not injecting into X must inject X if sizes compare, well-ordering X directly.

*Makes the theorem clean to state or prove.* Rank \#10163. MSC 03E10 (Ordinal and cardinal numbers), 03E25. arXiv math.LO. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Hartogs number of a set X is the least ordinal that does not inject into X.

**Problem.** If any two cardinalities are comparable, then every set can be well-ordered. So trichotomy for cardinals is equivalent to the axiom of choice.

**How the definition helps.** If cardinalities are comparable, X must inject into its Hartogs number, since that ordinal does not inject into X (our own). Hartogs' theorem shows, without the axiom of choice, that every set has a Hartogs number. Pulling back the ordinal order along this injection well-orders X, and the well-ordering theorem turns this into choice. Conversely, under choice every cardinality is an initial ordinal, and ordinals are comparable.

**Wikipedia:** [Hartogs number](https://en.wikipedia.org/wiki/Hartogs_number). It says: “Conversely, trichotomy for cardinal numbers (the statement that any two cardinal numbers are comparable) thus implies that every set can be well-ordered, and hence implies the axiom of choice.”

**Sources:**

- [Hartogs, F. (1915). Über das Problem der Wohlordnung. Mathematische Annalen 76, 438–443.](https://doi.org/10.1007/BF01458215)

### Banach–Mazur games make determinacy yield the Baire property

**Remember:** Characterizing the Baire property via winning strategies on finite strings makes determinacy yield Baire sets.

*True by definition.* Rank \#8013. MSC 03E60 (Determinacy principles), 54E52, 91A44. arXiv math.LO, math.GN. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A set A of infinite sequences of natural numbers has the Baire property if its Banach–Mazur game is determined from every finite starting string. In that game the players alternately append nonempty finite strings, and the first player wins exactly when the infinite result lies in A. A game is determined if one of the players has a winning strategy.

**Problem.** The axiom of determinacy says that in every infinite game with natural-number moves, one of the players has a winning strategy. It implies that every set of infinite sequences of natural numbers has the Baire property.

**How the definition helps.** Finite strings can be coded by natural numbers, so each Banach–Mazur game is a game that the axiom covers, and it is determined (our own). The Banach–Mazur game characterization matches this condition with the usual one, differing from an open set by a meager set.

**Wikipedia:** [Banach–Mazur game](https://en.wikipedia.org/wiki/Banach%E2%80%93Mazur_game). It says: “X is comeager in some non-empty open subset”

**Sources:**

- [Alexander S. Kechris, Classical Descriptive Set Theory (1995)](https://doi.org/10.1007/978-1-4612-4190-4)

### Tree codes keep disjoint analytic sets disjoint after forcing

**Remember:** Coding analytic sets by trees on sequence pairs turns disjointness into an ordinal rank that survives forcing.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#4557. MSC 03E15 (Descriptive set theory), 03E40. arXiv math.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A tree on pairs is a set of pairs of equally long finite sequences of natural numbers, closed under prefixes. Its projection is the set of infinite sequences x such that some y has every prefix pair (x↾n, y↾n) in the tree. In a forcing extension, the same tree defines its projection from the sequences of that extension.

**Problem.** Let S and T be trees on pairs whose projections are disjoint. Then their projections stay disjoint in every forcing extension.

**How the definition helps.** Two projections meet exactly when the tree of triples (s, t, u), with (s, t) ∈ S and (s, u) ∈ T, has an infinite branch (our own). Disjointness in the ground model makes this tree well-founded, so it has a rank function into the ordinals. The rank function survives forcing and still rules out a branch.

**Wikipedia:** [Analytic set](https://en.wikipedia.org/wiki/Analytic_set). It says: “the projections of trees”

**Sources:**

- [Thomas Jech, Set Theory (2003)](https://doi.org/10.1007/3-540-44761-X)

### Cut-free proofs contain only subformulas of their conclusion

**Remember:** Dropping Gentzen's cut rule confines proofs to subformulas of the conclusion, making consistency immediate.

*True by definition.* Rank \#1437. MSC 03F05 (Cut-elimination and normal-form theorems), 03F07. arXiv math.LO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A cut-free derivation is a proof tree in Gentzen's sequent calculus that never uses cut. Cut is the one rule whose premises contain a formula A that need not be a subformula of its conclusion (our own). From Γ ⊢ Δ,A and A,Π ⊢ Λ it infers Γ,Π ⊢ Δ,Λ.

**Problem.** In the sequent calculus without cut, the empty sequent ⊢, which stands for a contradiction, has no proof.

**How the definition helps.** Without cut, no rule can empty a sequent, so the empty sequent has no proof (our own). Initial sequents contain a formula, and each other rule turns nonempty premises into a nonempty conclusion. Gentzen's cut-elimination theorem carries this to the calculus with cut.

**nLab:** [subformula property](https://ncatlab.org/nlab/show/subformula+property), [sequent calculus](https://ncatlab.org/nlab/show/sequent+calculus). It says: “while it is not obvious in a cut-full system that the contradiction/empty sequent · ⊢ · is not derivable, it is a corollary of the subformula property that · ⊢ · is not derivable”

**Sources:**

- [Gerhard Gentzen, Untersuchungen über das logische Schließen I, Mathematische Zeitschrift 39 (1935) 176–210](https://doi.org/10.1007/BF01201353)

### Three derivability conditions prove Gödel's second theorem cleanly

**Remember:** Requiring □ to obey necessitation, distribution, and □φ → □□φ reduces Gödel's second theorem to a few lines.

*True by definition.* Rank \#4822. MSC 03F40 (Gödel numberings and issues of incompleteness), 03F45. arXiv math.LO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The derivability conditions are three conditions on □φ, the sentence of arithmetic that says that the theory T proves φ. First, if T proves φ, then T proves □φ. Also, T proves □(φ → ψ) → (□φ → □ψ) and □φ → □□φ for all sentences φ and ψ.

**Problem.** A consistent, computably axiomatized extension T of Peano arithmetic cannot prove its own standard consistency statement ¬□⊥.

**How the definition helps.** These conditions and the diagonal lemma prove Löb's theorem: if T proves □φ → φ, then T proves φ (our own). If T proved ¬□⊥, it would prove □⊥ → ⊥, and Löb's theorem would give a proof of ⊥, contrary to consistency.

**Wikipedia:** [Hilbert–Bernays–Löb provability conditions](https://en.wikipedia.org/wiki/Hilbert%E2%80%93Bernays%E2%80%93L%C3%B6b_provability_conditions). It says: “The Hilbert–Bernays–Löb provability conditions, combined with the diagonal lemma, allow proving both of Gödel's incompleteness theorems shortly.”

**Sources:**

- [Löb, M. H. (1955). Solution of a problem of Leon Henkin. Journal of Symbolic Logic 20, 115–118.](https://doi.org/10.2307/2266895)

### Subsystems of second-order arithmetic turn theorems into exact axiom equivalences

**Remember:** Working over a computable base RCA<sub>0</sub> turns classical theorems into exact equivalences with five axiom systems.

*Makes the theorem clean to state or prove.* Rank \#2735. MSC 03F35 (Second- and higher-order arithmetic and fragments), 03D28. arXiv math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Reverse mathematics classifies theorems of countable mathematics over the base theory RCA<sub>0</sub> by identifying the weakest comprehension subsystem (RCA<sub>0</sub>, WKL<sub>0</sub>, ACA<sub>0</sub>, ATR<sub>0</sub>, Π¹<sub>1</sub>-CA<sub>0</sub>) that proves them.

**Problem.** Remarkably many theorems across analysis, algebra, and combinatorics reverse to one of the Big Five subsystems—for example, Bolzano–Weierstrass and König's lemma are equivalent to ACA<sub>0</sub>.

**How the definition helps.** Fixing a minimal recursive base theory lets a mathematician prove the axiom back from the theorem by coding Turing jumps or trees inside standard mathematical objects (like sequences or ideals). The hard work is designing clean codings that keep every step inside RCA<sub>0</sub> (our own).

**Wikipedia:** [Reverse mathematics](https://en.wikipedia.org/wiki/Reverse_mathematics). It says: “Reverse mathematics is a program in mathematical logic that seeks to determine which axioms are required to prove theorems of mathematics. Its defining method can briefly be described as "going backwards from the theorems to the axioms", in contrast to the ordinary mathematical practice of deriving theorems from axioms. ... Reverse mathematics is usually carried out using subsystems of second-order arithmetic”

**Sources:**

- Simpson, Subsystems of Second Order Arithmetic (1999)

### Double-negation translation embeds Peano into Heyting arithmetic

**Remember:** Double-negating atoms, ∨, and ∃ turns every classical Peano proof into a constructive Heyting proof.

*Makes the theorem clean to state or prove.* Rank \#6095. MSC 03F50 (Metamathematics of constructive systems), 03F25. arXiv math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Gödel–Gentzen negative translation maps each first-order formula φ to φ<sup>N</sup> by placing ¬¬ before atomic formulas, replacing A ∨ B with ¬(¬A<sup>N</sup> ∧ ¬B<sup>N</sup>) and ∃x A with ¬∀x ¬A<sup>N</sup>, while preserving ∧, →, ¬, and ∀.

**Problem.** Peano arithmetic PA proves φ if and only if intuitionistic Heyting arithmetic HA proves φ<sup>N</sup>; in particular, PA is consistent if and only if HA is consistent.

**How the definition helps.** Every translated formula is intuitionistically equivalent to its own double negation, so classical excluded middle and double-negation elimination become derivable in HA (our own). Since ⊥<sup>N</sup> is still ⊥, any contradiction in PA translates directly into one in HA (our own).

**Wikipedia:** [Double-negation translation](https://en.wikipedia.org/wiki/Double-negation_translation). It says: “If a formula φ is provable from the axioms of Peano arithmetic then φN is provable from the axioms of Heyting arithmetic. This result shows that if Heyting arithmetic is consistent then so is Peano arithmetic.”

**Sources:**

- Gödel, K. (1933). Zur intuitionistischen Arithmetik und Zahlentheorie. Ergeb. Math. Kolloq. 4, 34–38.

### Herbrand's theorem reduces first-order validity to finite propositional disjunctions

**Remember:** A cut-free proof of an existential sentence extracts a finite disjunction of closed instances that is already a tautology.

*Makes the theorem clean to state or prove.* Rank \#3999. MSC 03F05 (Cut-elimination and normal-form theorems), 03B35. arXiv math.LO, cs.LO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Herbrand disjunction for an existential prenex sentence ∃x<sub>1</sub>⋯∃x<sub>k</sub> φ(x<sub>1</sub>, …, x<sub>k</sub>) is a finite disjunction ⋁i φ(t{i,1}, …, t<sub>i,k</sub>) of quantifier-free substitution instances.

**Problem.** Herbrand's theorem proves an existential first-order sentence is valid if and only if some finite Herbrand disjunction of its instances is a propositional tautology.

**How the definition helps.** In Gentzen's midsequent theorem, moving all quantifier inferences below propositional steps in a cut-free proof leaves a propositional tautology at the midsequent whose witness terms form the Herbrand disjunction. The hard work is Gentzen's cut-elimination theorem producing the cut-free proof (our own).

**Wikipedia:** [Herbrand's theorem](https://en.wikipedia.org/wiki/Herbrand%27s_theorem). It says: “Herbrand's theorem is a fundamental result of mathematical logic obtained by Jacques Herbrand (1930). It essentially allows a certain kind of reduction of first-order logic to propositional logic. Herbrand's theorem is the logical foundation for most automatic theorem provers.”

**Sources:**

- Herbrand, Recherches sur la théorie de la démonstration (1930)

### Adding congruence predicates gives Presburger arithmetic quantifier elimination

**Remember:** Expanding (ℕ, 0, 1, +) with order and mod-n congruences eliminates every quantifier, making Presburger decidable.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#2497. MSC 03F30 (First-order arithmetic and fragments), 03C10, 03B25. arXiv math.LO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Presburger arithmetic is the theory of the natural numbers with 0, 1 and addition. Add to its language the order and, for each n ≥ 2, congruence modulo n, both already definable from addition.

**Problem.** Presburger arithmetic is decidable and complete.

**How the definition helps.** In the expanded language every formula is equivalent to one without quantifiers, by Presburger's theorem, so every sentence reduces effectively to closed arithmetic tests (our own). Evaluating those tests decides the sentence, and the theory proves each result, which gives completeness. The new predicates are definable from addition, so this holds for the original language.

**Wikipedia:** [Presburger arithmetic](https://en.wikipedia.org/wiki/Presburger_arithmetic). It says: “The decidability of Presburger arithmetic can be shown using quantifier elimination, supplemented by reasoning about arithmetical congruence.”

**Sources:** none listed.

### Gödel's Dialectica reduces arithmetic consistency to System T functionals

**Remember:** Translating each formula into ∃x ∀y A<sub>D</sub>(x, y) over finite-type functionals extracts witnesses and proves consistency of PA.

*Makes the theorem clean to state or prove.* Rank \#7916. MSC 03F10 (Functionals in proof theory), 03F50, 03D65. arXiv math.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Gödel's Dialectica interpretation assigns each formula A of Heyting arithmetic a quantifier-free formula A<sub>D</sub>(x, y) over finite-type functionals in System T, reading A as ∃x ∀y A<sub>D</sub>(x, y).

**Problem.** Combined with the double-negation translation, Dialectica proves the consistency of Peano arithmetic relative to System T and characterizes PA's provably total functions (and powers proof mining).

**How the definition helps.** Turning implications into pairs of higher-type functionals that transform witnesses forward and counterexamples backward preserves every HA inference rule structurally, reducing 0 = 1 to evaluating closed terms. The hard work is showing System T terms normalize to numerals (our own).

**Wikipedia:** [Dialectica interpretation](https://en.wikipedia.org/wiki/Dialectica_interpretation). It says: “In proof theory, the Dialectica interpretation is a proof interpretation of intuitionistic logic (Heyting arithmetic) into a finite type extension of primitive recursive arithmetic, the so-called System T. It was developed by Kurt Gödel to provide a consistency proof of arithmetic.”

**Sources:**

- Gödel, Über eine bisher noch nicht benützte Erweiterung des finiten Standpunktes (1958)

### Proof-theoretic ordinals calibrate consistency strength and provably total functions

**Remember:** Assigning countable ordinals to derivations makes cut reduction strictly decrease rank, measuring a theory's exact strength.

*Makes the theorem clean to state or prove.* Rank \#5728. MSC 03F15 (Recursive ordinals and ordinal notations), 03F05. arXiv math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The proof-theoretic ordinal \|T\| of an arithmetic theory T is the supremum of the order types of primitive recursive well-orderings that T proves to be well-founded (e.g. ε<sub>0</sub> for PA).

**Problem.** Gentzen's ordinal analysis proves Con(PA) by quantifier-free transfinite induction up to ε<sub>0</sub> and classifies PA's provably total functions via the fast-growing hierarchy below ε<sub>0</sub>.

**How the definition helps.** Unfolding finite derivations into infinitary ω-rule trees with ordinal height bounds turns cut elimination into an explicit ordinal collapse (from height α and cut-rank n to ω<sub>n</sub>(α)). The hard work is building recursive notation systems and collapsing functions for impredicative theories (our own).

**Wikipedia:** [Ordinal analysis](https://en.wikipedia.org/wiki/Ordinal_analysis). It says: “In proof theory, ordinal analysis assigns ordinals (often large countable ordinals) to mathematical theories as a measure of their strength. If theories have the same proof-theoretic ordinal they are often equiconsistent, and if one theory has a larger proof-theoretic ordinal than another it can often prove the consistency of the second theory.”

**Sources:**

- Gentzen, Die Widerspruchsfreiheit der reinen Zahlentheorie (1936)

### Craig interpolants isolate shared vocabulary from cut-free sequent splits

**Remember:** Requiring an intermediate formula in the shared language of φ and ψ lets cut-free sequent induction build interpolants.

*Makes the theorem clean to state or prove.* Rank \#4336. MSC 03F05 (Cut-elimination and normal-form theorems), 03C40. arXiv math.LO, cs.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An interpolant for a valid implication φ → ψ is a formula ρ using only non-logical symbols occurring in both φ and ψ such that φ → ρ and ρ → ψ are both valid.

**Problem.** Craig's interpolation theorem proves every valid first-order implication has an interpolant, immediately yielding Beth's definability theorem and Robinson's joint consistency lemma.

**How the definition helps.** Splitting every sequent in a cut-free proof into left (φ-side) and right (ψ-side) partitions lets Maehara's lemma construct the interpolant by a straightforward structural induction on the proof tree. The hard work is cut elimination ensuring no foreign symbols ever enter the proof (our own).

**Wikipedia:** [Craig interpolation](https://en.wikipedia.org/wiki/Craig_interpolation). It says: “Roughly stated, the theorem says that if a formula φ implies a formula ψ, and the two have at least one atomic variable symbol in common, then there is a formula ρ, called an interpolant, such that every non-logical symbol in ρ occurs both in φ and ψ, φ implies ρ, and ρ implies ψ.”

**Sources:**

- Craig, Three uses of the Herbrand–Gentzen theorem in relating model theory and proof theory (1957)

### Cook–Reckhow proof systems equate polynomial-size proofs with NP = co-NP

**Remember:** Defining a propositional proof system as any poly-time map onto TAUT makes polynomial proof bounds equivalent to NP = co-NP.

*True by definition.* Rank \#4257. MSC 03F20 (Complexity of proofs), 03D15, 68Q15. arXiv cs.CC, math.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Cook–Reckhow propositional proof system is a polynomial-time computable function whose range is precisely the set TAUT of all propositional tautologies; it is polynomially bounded if every tautology has a polynomial-length proof.

**Problem.** Cook and Reckhow proved that NP = co-NP holds if and only if some propositional proof system is polynomially bounded, founding proof complexity.

**How the definition helps.** Abstracting a proof system to its polynomial-time proof checker turns TAUT membership with polynomial witnesses into the exact definition of NP, uniting logic with complexity lower bounds. The hard work is proving superpolynomial proof-length lower bounds for strong concrete systems like Frege (our own).

**Wikipedia:** [Proof complexity](https://en.wikipedia.org/wiki/Proof_complexity). It says: “Systematic study of proof complexity began with the work of Stephen Cook and Robert Reckhow (1979), who provided the basic definition of a propositional proof system from the perspective of computational complexity. Specifically, Cook and Reckhow observed that proving proof size lower bounds on stronger and stronger propositional proof systems can be viewed as a step towards separating NP from co-NP”

**Sources:**

- Cook &amp; Reckhow, The relative efficiency of propositional proof systems (1979)

### Controlling contraction and weakening turns logic into Girard's linear resources

**Remember:** Controlling weakening and contraction splits connectives into resources and decomposes A → B as !A ⊸ B.

*True by definition.* Rank \#3627. MSC 03F52 (Proof-theoretic aspects of linear logic and other substructural logics), 03B47. arXiv cs.LO, math.LO. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Linear logic removes the structural rules of weakening and contraction from sequent calculus, restoring controlled reuse only through explicit exponential modalities !A and ?A.

**Problem.** Linear logic refines both classical and intuitionistic logic via involutive duality and decomposes intuitionistic implication as A → B ≡ (!A) ⊸ B, powering proof nets and game semantics.

**How the definition helps.** Tracking each hypothesis as a single-use resource makes classical involutive negation compatible with constructive proof-transformation and reveals why conjunction splits into tensor ⊗ and with &amp;. The hard work is proving cut elimination in the presence of the exponentials (our own).

**Wikipedia:** [Linear logic](https://en.wikipedia.org/wiki/Linear_logic). It says: “Proof-theoretically, it derives from an analysis of classical sequent calculus in which uses of (the structural rules) contraction and weakening are carefully controlled. Operationally, this means that logical deduction is no longer merely about an ever-expanding collection of persistent "truths", but also a way of manipulating resources that cannot always be duplicated or thrown away at will.”

**Sources:**

- Girard, Linear logic (1987)

### Relatively large Ramsey sets give a natural true theorem unprovable in PA

**Remember:** Requiring the homogeneous set H to satisfy \|H\| ≥ min(H) turns finite Ramsey into a true Π⁰<sub>2</sub> statement unprovable in PA.

*Makes the theorem clean to state or prove.* Rank \#6371. MSC 03F30 (First-order arithmetic and fragments), 05D10, 03F40. arXiv math.LO, math.CO. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A finite set H of natural numbers is relatively large if \|H\| ≥ min(H); the strengthened finite Ramsey theorem asks for a relatively large homogeneous set for any coloring of r-subsets of {1, …, N}.

**Problem.** The Paris–Harrington theorem proves that strengthened finite Ramsey is true (by infinite Ramsey + compactness) yet unprovable in first-order Peano arithmetic.

**How the definition helps.** The single extra condition \|H\| ≥ min(H) boosts the threshold function N(r, k, m) past every PA-provably recursive function (equivalently yielding a nonstandard initial segment modeling PA). The hard work is extracting indicators or matching the threshold growth rate to ε<sub>0</sub> (our own).

**Wikipedia:** [Paris–Harrington theorem](https://en.wikipedia.org/wiki/Paris%E2%80%93Harrington_theorem). It says: “In mathematical logic, the Paris–Harrington theorem states that a certain claim in Ramsey theory, namely the strengthened finite Ramsey theorem, which is expressible in Peano arithmetic, is not provable in this system. That Ramsey-theoretic claim is, however, provable in slightly stronger systems.”

**Sources:**

- Paris &amp; Harrington, A mathematical incompleteness in Peano arithmetic (1977)

### Relative interpretability transfers consistency and undecidability between theories

**Remember:** Translating a theory's symbols and domain inside another preserves proofs, transferring consistency directly.

*True by definition.* Rank \#10855. MSC 03F25 (Relative consistency and interpretations), 03D35. arXiv math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A theory T<sub>1</sub> is relatively interpretable in T<sub>2</sub> if T<sub>2</sub> defines a nonempty domain formula and interpretations of T<sub>1</sub>'s symbols under which every axiom of T<sub>1</sub> becomes a theorem of T<sub>2</sub>.

**Problem.** Relative interpretability immediately transfers consistency from T<sub>2</sub> to T<sub>1</sub> and essential undecidability from T<sub>1</sub> to T<sub>2</sub> (Tarski–Mostowski–Robinson).

**How the definition helps.** Replacing every symbol of a T<sub>1</sub>-proof by its T<sub>2</sub>-translation produces a valid T<sub>2</sub>-proof of the translated conclusion, turning semantic model-building into a purely syntactic reduction. The hard work is constructing faithful codings (such as Robinson arithmetic Q inside a target algebraic theory) (our own).

**Wikipedia:** [Interpretability](https://en.wikipedia.org/wiki/Interpretability). It says: “In mathematical logic, interpretability is a relation between formal theories that expresses the possibility of interpreting or translating one into the other.”

**Sources:**

- Tarski, Mostowski &amp; Robinson, Undecidable Theories (1953)

### Friedman's A-translation extracts Π⁰<sub>2</sub> conservativity of PA over HA in one shift

**Remember:** Replacing every atomic formula P by P ∨ A preserves intuitionistic proofs, proving PA and HA share all Π⁰<sub>2</sub> theorems.

*True by definition.* Rank \#11691. MSC 03F50 (Metamathematics of constructive systems), 03F30. arXiv math.LO. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Friedman A-translation replaces every atomic formula P (including ⊥) in a formula φ by P ∨ A, shifting falsity to a fixed target formula A.

**Problem.** Combined with the double-negation translation, Friedman's A-translation gives an elementary proof that Peano arithmetic is Π⁰<sub>2</sub>-conservative over Heyting arithmetic (every PA-provably total function is HA-provably total).

**How the definition helps.** Applying the translation with A equal to the target existential formula ∃y R(x, y) turns ¬¬A into (A → A) → A, which collapses straight to A inside HA without cut elimination or realizability. The hard work is checking inductively that all Heyting arithmetic axioms survive the A-translation (our own).

**Wikipedia:** [Friedman translation](https://en.wikipedia.org/wiki/Friedman_translation). It says: “In mathematical logic, the Friedman translation is a certain transformation of formulas. Among other things it can be used to show that the Π02-theorems of various first-order theories of classical mathematics are also theorems of intuitionistic mathematics.”

**Sources:**

- Friedman, Classically and intuitionistically provably recursive functions (1978)

### Specker sequences show recursive analysis needs explicit convergence moduli

**Remember:** A computable bounded increasing rational sequence with no computable limit proves convergence needs a modulus.

*Rules out counterexamples.* Rank \#10168. MSC 03F60 (Constructive and recursive analysis), 03D78. arXiv math.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Specker sequence is a computable, bounded, monotonically increasing sequence of rational numbers whose real supremum is not a computable real number.

**Problem.** Specker's construction refutes the least upper bound principle in recursive analysis, showing why Bishop's constructive reals require an explicit modulus of convergence.

**How the definition helps.** Summing 2<sup>-f(k)</sup> over a computable enumeration f of an undecidable c.e. set makes the limit encode membership in that set, so no algorithm can compute the supremum. The hard work is decoding c.e. membership back from any rational approximation of the binary expansion (our own).

**Wikipedia:** [Specker sequence](https://en.wikipedia.org/wiki/Specker_sequence). It says: “In computability theory, a Specker sequence is a computable, monotonically increasing, bounded sequence of rational numbers whose supremum is not a computable real number. ... A common way to resolve this difficulty is to consider only sequences that are accompanied by a modulus of convergence; no Specker sequence has a computable modulus of convergence.”

**Sources:**

- Specker, Nicht konstruktiv beweisbare Sätze der Analysis (1949)

### The Church–Kleene ordinal ω<sub>1</sub><sup>CK</sup> bounds all computable ordinal notations

**Remember:** Taking the least non-computable ordinal ω<sub>1</sub><sup>CK</sup> gives the first admissible ordinal above ω and caps recursive notations.

*True by definition.* Rank \#10125. MSC 03F15 (Recursive ordinals and ordinal notations), 03D60. arXiv math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A recursive ordinal is the order type of a computable well-ordering of ℕ; the Church–Kleene ordinal ω<sub>1</sub><sup>CK</sup> is the least non-recursive ordinal (supremum of all recursive ordinals).

**Problem.** ω<sub>1</sub><sup>CK</sup> is the exact closure ordinal of positive arithmetical inductive definitions, the first admissible ordinal beyond ω, and the length of the hyperarithmetical hierarchy.

**How the definition helps.** Because every computable well-ordering has a countable ordinal type and there are only countably many Turing machines, their supremum is countable yet unreachable by any computable notation system. The hard work is proving L\_{ω<sub>1</sub><sup>CK</sup>} models Kripke–Platek set theory (our own).

**Wikipedia:** [Nonrecursive ordinal](https://en.wikipedia.org/wiki/Nonrecursive_ordinal). It says: “In mathematics, particularly set theory, non-recursive ordinals are large countable ordinals greater than all the recursive ordinals, and therefore can not be expressed using recursive ordinal notations.”

**Sources:**

- Church &amp; Kleene, Formal definitions in the theory of ordinal numbers (1937)

### Bounded arithmetic aligns restricted induction with polynomial-time computation

**Remember:** Limiting induction quantifiers to bounded terms matches provably total functions of Buss's S¹<sub>2</sub> exactly to polynomial time.

*True by definition.* Rank \#11701. MSC 03F30 (First-order arithmetic and fragments), 03F20, 03D15. arXiv math.LO, cs.CC. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Bounded arithmetic theories (such as IΔ<sub>0</sub> and Buss's S¹<sub>2</sub>) restrict induction to formulas whose quantifiers are bounded by arithmetic terms (∀x ≤ t, ∃x ≤ t).

**Problem.** Buss's witnessing theorem proves that the Σ<sup>b</sup><sub>1</sub>-definable provably total functions of S¹<sub>2</sub> are precisely the polynomial-time computable functions, mirroring propositional proof systems.

**How the definition helps.** Bounding quantifiers prevents proofs from invoking exponential-growth induction steps, so cut-free derivations extract polynomial-time witnesses directly. The hard work is establishing the witnessing theorem via free-cut elimination in sequent calculus for S¹<sub>2</sub> (our own).

**Wikipedia:** [Bounded arithmetic](https://en.wikipedia.org/wiki/Bounded_arithmetic). It says: “Such theories are typically obtained by requiring that quantifiers be bounded in the induction axiom or equivalent postulates (a bounded quantifier is of the form ∀x ≤ t or ∃x ≤ t, where t is a term not containing x). The main purpose is to characterize one or another class of computational complexity in the sense that a function is provably total if and only if it belongs to a given complexity class.”

**Sources:**

- Buss, Bounded Arithmetic (1986)

### Finite Robinson arithmetic Q makes first-order validity undecidable

**Remember:** Conjoining Q's seven axioms into one sentence reduces arithmetic provability to first-order validity via deduction.

*True by definition.* Rank \#4138. MSC 03F30 (First-order arithmetic and fragments), 03D35. arXiv math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Robinson arithmetic Q is a first-order theory with seven axioms about 0, successor, addition and multiplication.

**Problem.** Church's theorem: no algorithm decides which first-order sentences are valid, that is, true in every structure.

**How the definition helps.** Q has finitely many axioms, so their conjunction θ is a single sentence. By the completeness theorem, Q proves φ exactly when θ → φ is valid (our own). It is a theorem that no algorithm decides which sentences Q proves. So an algorithm for validity would decide Q, which is impossible.

**Wikipedia:** [Robinson arithmetic](https://en.wikipedia.org/wiki/Robinson_arithmetic). It says: “Q is important and interesting because it is a finitely axiomatized fragment of PA that is recursively incompletable and essentially undecidable.”

**Sources:**

- [Church, A. (1936). A note on the Entscheidungsproblem. Journal of Symbolic Logic 1, 40–41.](https://doi.org/10.2307/2269326)

### Kleene realizers carry witnesses, giving HA the existence property

**Remember:** Assigning a program code pairing witness n with a realizer of A(n) extracts explicit witnesses from Heyting proofs.

*True by definition.* Rank \#10423. MSC 03F50 (Metamathematics of constructive systems), 03F55, 03F30. arXiv math.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Realizability with truth assigns to each formula of Heyting arithmetic a set of numbers, called its realizers, by recursion on the formula. A realizer of ∃x A(x) is a pair of a witness n and a realizer of A(n), and A(n) must also be true (our own variant).

**Problem.** Heyting arithmetic, Peano arithmetic without excluded middle, has the existence property: if it proves ∃x A(x), then it proves A(n) for some numeral n.

**How the definition helps.** By the formalized soundness theorem, a proof of ∃x A(x) yields a closed realizer whose correctness Heyting arithmetic proves (our own). Its first component evaluates to a numeral n, and the truth clause in the correctness statement gives a proof of A(n).

**Wikipedia:** [Realizability](https://en.wikipedia.org/wiki/Realizability), [Disjunction and existence properties](https://en.wikipedia.org/wiki/Disjunction_and_existence_properties). It says: “A pair (n,m) realizes a formula (∃ x)A(x) if and only if m is a realizer for A(n). Thus a realizer for an existential formula produces an explicit witness for the quantifier”

**Sources:**

- [Kleene, S. C. (1945). On the interpretation of intuitionistic number theory. Journal of Symbolic Logic 10, 109–124.](https://doi.org/10.2307/2269016)

### Bar induction reduces choice-sequence theorems to inductive finite prefixes

**Remember:** Inducting backward from a bar hitting every infinite sequence derives Brouwer's fan theorem and uniform continuity.

*Makes the theorem clean to state or prove.* Rank \#12654. MSC 03F55 (Intuitionistic mathematics). arXiv math.LO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A bar is a set of finite sequences that intersects every infinite sequence; bar induction asserts that any hereditary property holding on a decidable (or monotone) bar holds at the empty root.

**Problem.** Bar induction derives Brouwer's fan theorem, which in turn proves the intuitionistic uniform continuity theorem for all functions on \[0, 1\].

**How the definition helps.** Turning statements about infinite paths into backward induction on finite tree nodes lets intuitionistic proofs avoid excluded middle and classical König's lemma. The hard work is justifying the bar-induction schema itself from Brouwer's analysis of canonical proofs (our own).

**Wikipedia:** [Bar induction](https://en.wikipedia.org/wiki/Bar_induction). It says: “Bar induction is a reasoning principle used in intuitionistic mathematics, introduced by L. E. J. Brouwer. Bar induction's main use is the intuitionistic derivation of the fan theorem, a key result used in the derivation of the uniform continuity theorem. ... The goal of the principle is to prove properties for all infinite sequences of natural numbers (called choice sequences in intuitionistic terminology), by inductively reducing them to properties of finite lists.”

**Sources:**

- Brouwer, Über Definitionsbereiche von Funktionen (1927)

### Choice sequences replace completed infinities with open-ended finite prefixes

**Remember:** Treating infinite sequences as unfolding finite prefixes forces every total intuitionistic map on ℝ to be continuous.

*Makes the theorem clean to state or prove.* Rank \#12707. MSC 03F55 (Intuitionistic mathematics). arXiv math.LO. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** In Brouwer's intuitionism, a choice sequence is a potentially infinite sequence of natural numbers generated step-by-step without necessarily being fixed in advance by a law.

**Problem.** Because only a finite initial segment of a free choice sequence is ever available at any moment, every total intuitionistic function ℕ<sup>ℕ</sup> → ℕ is locally constant (Brouwer's continuity principle).

**How the definition helps.** Withholding completed infinite information turns continuity from an extra hypothesis into a built-in consequence of constructive computation on sequences. The hard work is axiomatizing lawless and lawlike choice sequences consistently inside intuitionistic analysis (Troelstra–Kreisel) (our own).

**Wikipedia:** [Choice sequence](https://en.wikipedia.org/wiki/Choice_sequence). It says: “Since the Intuitionistic school of mathematics, as formulated by L. E. J. Brouwer, rejects the idea of a completed infinity, in order to use a sequence (which is, in classical mathematics, an infinite object), we must have a formulation of a finite, constructible object that can serve the same purpose as a sequence. Thus, Brouwer formulated the choice sequence”

**Sources:**

- Troelstra, Choice Sequences: A Chapter of Intuitionistic Mathematics (1977)

### Magari algebras algebraize provability logic with Löb's equational identity

**Remember:** Adding Löb's equation □(−□x ∨ x) = □x to a modal algebra turns arithmetic provability fixed points into explicit polynomials.

*True by definition.* Rank \#11996. MSC 03F45 (Provability logics and related algebras (e.g., diagonalizable algebras)), 03G25. arXiv math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Magari algebra (diagonalizable algebra) is a modal Boolean algebra ⟨A, ∧, ∨, −, 0, 1, □⟩ satisfying the Löb identity □(−□x ∨ x) = □x.

**Problem.** Magari algebras form the exact algebraic semantics of Gödel–Löb provability logic GL, in which modalized fixed points exist uniquely and explicitly (Bernardi–Sambin).

**How the definition helps.** Expressing Löb's theorem as a single equational identity lets algebraic calculation compute self-referential Gödel and Rosser fixed points uniformly across all theories extending PA. The hard work is proving the explicit fixed-point theorem and completeness with respect to finite irreflexive transitive frames (our own).

**Wikipedia:** [Modal algebra](https://en.wikipedia.org/wiki/Modal_algebra). It says: “A Magari algebra (or diagonalizable algebra) is a modal algebra satisfying ◻(−◻x∨x)=◻x. Magari algebras correspond to provability logic and are named after Roberto Magari.”

**Sources:**

- Magari, The diagonalizable algebras (1975)

### Löb's modal axiom captures arithmetic provability in system GL

**Remember:** Adding □(□p → p) → □p to modal logic K gives GL, whose theorems are exactly the provable modal laws of PA.

*True by definition.* Rank \#7509. MSC 03F45 (Provability logics and related algebras (e.g., diagonalizable algebras)), 03B45. arXiv math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Gödel–Löb provability logic GL is the normal modal logic obtained from K by adding Löb's axiom □(□p → p) → □p, where □ is read as formal provability in Peano arithmetic.

**Problem.** Solovay's arithmetical completeness theorem: a modal formula is a theorem of GL if and only if every substitution of Peano arithmetic sentences for its propositional variables is provable in PA.

**How the definition helps.** Löb's axiom encodes Löb's theorem—and hence Gödel's second incompleteness theorem—as a single modal schema, and forces Kripke frames to be transitive and conversely well-founded (our own). Solovay embeds finite conversely well-founded countermodels into PA via self-reference to prove completeness (our own).

**Wikipedia:** [Provability logic](https://en.wikipedia.org/wiki/Provability_logic). It says: “The basic system is generally referred to as GL (for Gödel–Löb) or L or K4W (W stands for well-foundedness). It can be obtained by adding the modal version of Löb's theorem to the logic K (or K4).”

**Sources:**

- Solovay, R. M. (1976). Provability interpretations of modal logic. Israel J. Math. 25, 287–304.
- Boolos, G. (1993). The Logic of Provability. Cambridge University Press.

### Proof-theoretic semantics defines connective meaning directly from inference rules

**Remember:** Defining connective meaning by inferential harmony separates valid rules from Prior's explosive tonk.

*Makes the theorem clean to state or prove.* Rank \#10743. MSC 03F03 (Proof theory in general (including proof-theoretic semantics)), 03A05. arXiv math.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Proof-theoretic semantics defines the meaning of logical connectives by their canonical introduction rules and determines valid inferences via provability over atomic rule bases (base-extension semantics).

**Problem.** Logical harmony (inversion principles) separates legitimate connectives from Prior's explosive connective tonk and provides an inferential completeness semantics for intuitionistic logic.

**How the definition helps.** Requiring elimination rules to extract no more than introduction rules put in makes local soundness and conservative extension direct consequences of rule harmony. The hard work is proving completeness of base-extension semantics for full intuitionistic logic (our own).

**Wikipedia:** [Proof-theoretic semantics](https://en.wikipedia.org/wiki/Proof-theoretic_semantics). It says: “Proof-theoretic semantics is a branch of proof theory and an approach to the semantics of logic in which the meaning of propositions and logical connectives is explained by the role they play within a system of inference.”

**Sources:**

- Prawitz, Ideas and results in proof theory (1971)

### Finiteness by a covering list survives surjections without excluded middle

**Remember:** Defining finiteness by a surjection from {1, …, n} makes surjective images stay finite constructively.

*True by definition.* Rank \#12350. MSC 03F65 (Other constructive mathematics), 03E20. arXiv math.LO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A set is finitely indexed if some finite list x₁, …, xₙ, with repeats allowed, contains every element of the set. Equivalently, some map from {1, …, n} onto the set exists.

**Problem.** In constructive mathematics, without excluded middle, a surjective image of a finitely indexed set is finitely indexed. A surjective image of a finite set, one in bijection with some {1, …, n}, need not be finite.

**How the definition helps.** Applying the surjection to the covering list gives a list that covers the image (our own). For the second claim, glue 0 and 1 in {0, 1} exactly when a proposition p holds. A bijection of the quotient with some {1, …, n} would decide whether the two classes are equal, and so decide p.

**nLab:** [finite set](https://ncatlab.org/nlab/show/finite+set). It says: “that is, it is a quotient set of a finite set.”

**Sources:** none listed.

### Heyting fields make the real numbers a field constructively

**Remember:** Defining a field as a local ring whose only non-unit is 0 makes the constructive reals a field without excluded middle.

*Rules out counterexamples.* Rank \#3183. MSC 03F65 (Other constructive mathematics), 26E40. arXiv math.LO, math.AC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Heyting field is a commutative local ring with 0 ≠ 1 in which every element that lacks an inverse equals zero. Local means that whenever x + y is invertible, x is invertible or y is invertible.

**Problem.** In constructive mathematics, without the law of excluded middle, the located Dedekind real numbers form a Heyting field. It cannot be shown that every nonzero real number is invertible, nor that every real number is zero or invertible.

**How the definition helps.** A located real is invertible exactly when its distance from zero exceeds some positive rational, and if no such bound exists it equals zero (our own). Locatedness also makes the ring local, since one of x and 1 − x has distance from zero greater than 1/3. Constructively, a real that is not zero need not have such a bound, and a zero-or-invertible test would decide equality with zero.

**nLab:** [Heyting field](https://ncatlab.org/nlab/show/Heyting+field), [field](https://ncatlab.org/nlab/show/field). It says: “This is how 'practising' constructive analysts of the Bishop school usually define the simple word 'field'. An advantage is that the (located Dedekind) real numbers form a Heyting field”

**Sources:**

- [Peter Johnstone, Rings, Fields, and Spectra, Journal of Algebra 49 (1977) 238–260](https://doi.org/10.1016/0021-8693(77)90284-8)
- [Ray Mines, Fred Richman, Wim Ruitenburg, A Course in Constructive Algebra, Springer (1988)](https://doi.org/10.1007/978-1-4419-8640-5)

### A subobject classifier equips any elementary topos with higher-order internal logic

**Remember:** Finite limits, exponentials, and a subobject classifier Ω equip a category with higher-order internal logic.

*True by definition.* Rank \#291. MSC 03G30 (Categorical logic, topoi), 18B25. arXiv math.CT, math.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** An elementary topos is a cartesian closed category with finite limits and a subobject classifier true: 1 → Ω such that every monomorphism is uniquely a pullback of true.

**Problem.** Lawvere and Tierney showed that every elementary topos interprets higher-order intuitionistic type theory (Mitchell–Bénabou language), unifying sheaves, forcing models, and realizability.

**How the definition helps.** Classifying subobjects by morphisms into Ω turns power objects into exponentials Ω<sup>X</sup> and makes logical connectives and quantifiers emerge automatically from adjunctions. The hard work is verifying Kripke–Joyal forcing semantics and checking that sheafification and realizability satisfy the topos axioms (our own).

**Wikipedia:** [Topos](https://en.wikipedia.org/wiki/Topos). It says: “Topoi behave much like the category of sets and possess a notion of localization. Grothendieck topoi find applications in algebraic geometry. They are generalized by elementary topoi, which are used in logic.”

**Sources:**

- Mac Lane &amp; Moerdijk, Sheaves in Geometry and Logic (1992)

### Rasiowa–Sikorski generic filters bridge Boolean algebras, completeness, and forcing

**Remember:** A filter hitting countably many dense sets exists in any poset, yielding both Boolean completeness and forcing.

*True by definition.* Rank \#5191. MSC 03G05 (Logical aspects of Boolean algebras), 03E40. arXiv math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a family D of dense subsets of a poset (P, ≤), a filter F is D-generic if F ∩ E ≠ ∅ for every E ∈ D.

**Problem.** The Rasiowa–Sikorski lemma guarantees a D-generic filter through any p ∈ P whenever D is countable, yielding both Boolean-algebraic completeness of first-order logic and generic filters over countable transitive models.

**How the definition helps.** Enumerating the dense sets E<sub>0</sub>, E<sub>1</sub>, … lets a single descending chain p ≥ p<sub>0</sub> ≥ p<sub>1</sub> ≥ … hit every dense set in ω steps, whose upward closure is the desired filter. The hard work in completeness is encoding quantifier witnesses as countably many suprema in the Lindenbaum algebra (our own).

**Wikipedia:** [Rasiowa–Sikorski lemma](https://en.wikipedia.org/wiki/Rasiowa%E2%80%93Sikorski_lemma). It says: “If D is a set of dense subsets of P, then a filter F in P is called D-generic if F ∩ E ≠ ∅ for all E ∈ D. Now we can state the Rasiowa–Sikorski lemma: Let (P, ≤) be a poset and p ∈ P. If D is a countable set of dense subsets of P then there exists a D-generic filter F in P such that p ∈ F.”

**Sources:**

- Rasiowa &amp; Sikorski, A proof of the completeness theorem of Gödel (1950)

### Complete Heyting algebras unify intuitionistic logic with point-free topology

**Remember:** Complete lattices where finite meets distribute over arbitrary joins model both intuitionistic logic and frames.

*True by definition.* Rank \#3655. MSC 03G10 (Logical aspects of lattices and related structures), 06D22, 54A05. arXiv math.LO, math.GN. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A complete Heyting algebra (frame) is a complete lattice in which finite meets distribute over arbitrary joins, uniquely determining Heyting implication a → b as the join of all x with x ∧ a ≤ b.

**Problem.** Complete Heyting algebras model propositional and geometric intuitionistic logic and form the category of locales, where Tychonoff's theorem holds constructively without the axiom of choice.

**How the definition helps.** The infinite distributive law makes implication exist automatically by the adjoint functor theorem and matches the exact lattice axioms of open sets in a topological space, freeing topology from points. The hard work is constructing spatial covers and proving constructive localic Tychonoff (our own).

**Wikipedia:** [Complete Heyting algebra](https://en.wikipedia.org/wiki/Complete_Heyting_algebra). It says: “In mathematics, especially in order theory, a complete Heyting algebra is a Heyting algebra that is complete as a lattice. Complete Heyting algebras are the objects of three different categories; the category CHey, the category Loc of locales, and its opposite, the category Frm of frames. ... Locales and frames form the foundation of pointless topology”

**Sources:**

- Johnstone, Stone Spaces (1982)

### Modal algebras turn normal modal logics into varieties dual to Kripke frames

**Remember:** Equipping a Boolean algebra with a meet-preserving □ turns normal modal logics into varieties dual to general Kripke frames.

*True by definition.* Rank \#8592. MSC 03G25 (Other algebras related to logic), 03B45, 06E25. arXiv math.LO. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A modal algebra is a Boolean algebra equipped with a unary operator □ satisfying □1 = 1 and □(x ∧ y) = □x ∧ □y.

**Problem.** The lattice of normal modal logics is dually isomorphic to the lattice of varieties of modal algebras, and Jónsson–Tarski duality represents every modal algebra inside the complex algebra of a Kripke frame.

**How the definition helps.** Turning □ into a finite-meet-preserving operator lets ultrafilter spaces carry a canonical accessibility relation R(u, v) ⇔ (□a ∈ u ⇒ a ∈ v), uniting algebraic and relational modal semantics. The hard work is proving canonical equations survive completion (Sahlqvist correspondence) (our own).

**Wikipedia:** [Modal algebra](https://en.wikipedia.org/wiki/Modal_algebra). It says: “In particular, the variety of all modal algebras is the equivalent algebraic semantics of the modal logic K in the sense of abstract algebraic logic, and the lattice of its subvarieties is dually isomorphic to the lattice of normal modal logics. Stone's representation theorem can be generalized to the Jónsson–Tarski duality, which ensures that each modal algebra can be represented as the algebra of admissible sets in a modal general frame.”

**Sources:**

- Jónsson &amp; Tarski, Boolean algebras with operators I (1951)

### Residuated lattices unify substructural, fuzzy, and Heyting logics in one variety

**Remember:** Adjoining left and right adjoint residuals to a lattice-ordered monoid captures implication across all substructural logics.

*True by definition.* Rank \#5744. MSC 03G10 (Logical aspects of lattices and related structures), 06F05. arXiv math.LO, math.RA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A residuated lattice is a lattice with a monoid operation • possessing left and right residuals \\ and / satisfying x • y ≤ z iff y ≤ x \\ z iff x ≤ z / y.

**Problem.** Residuated lattices form a single algebraic variety encompassing Boolean, Heyting, MV-, BL-, and relation algebras, providing equivalent algebraic semantics for substructural logics.

**How the definition helps.** Defining implication by adjunction (residuation) to the monoid product automatically makes • preserve all joins and translates modus ponens and deduction rules into order-theoretic adjunctions. The hard work is classifying subvarieties matching structural rules like contraction, weakening, and exchange (our own).

**Wikipedia:** [Residuated lattice](https://en.wikipedia.org/wiki/Residuated_lattice). It says: “In abstract algebra, a residuated lattice is an algebraic structure that is simultaneously a lattice x ≤ y and a monoid x•y that admits operations x\\z and z/y, loosely analogous to division or implication, when x•y is viewed as multiplication or conjunction, respectively. ... Examples, some of which existed prior to the general concept, include Boolean algebras, Heyting algebras, residuated Boolean algebras, relation algebras, and MV-algebras.”

**Sources:**

- Galatos, Jipsen, Kowalski &amp; Ono, Residuated Lattices: An Algebraic Glimpse at Substructural Logics (2007)

### Chang's MV-algebras give equational completeness for Łukasiewicz logic

**Remember:** A commutative monoid with involution and Chang's axiom gives equational completeness for Łukasiewicz logic.

*True by definition.* Rank \#7280. MSC 03G20 (Logical aspects of ?ukasiewicz and Post algebras), 03B50, 06D35. arXiv math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An MV-algebra is a commutative monoid (A, ⊕, 0) with a unary negation ¬ satisfying ¬¬x = x, x ⊕ ¬0 = ¬0, and ¬(¬x ⊕ y) ⊕ y = ¬(¬y ⊕ x) ⊕ x.

**Problem.** Chang's completeness theorem proves that an equation holds in all MV-algebras if and only if it holds in the standard algebra on \[0, 1\], establishing completeness of ℵ<sub>0</sub>-valued Łukasiewicz logic.

**How the definition helps.** Chang's axiom forces every subdirectly irreducible MV-algebra to be totally ordered, reducing universal equations to the unit interval \[0, 1\] (and matching Mundici's functor to abelian ℓ-groups). The hard work is proving every totally ordered MV-algebra embeds elementarily into \[0, 1\] via divisible ordered abelian groups (our own).

**Wikipedia:** [MV-algebra](https://en.wikipedia.org/wiki/MV-algebra). It says: “In abstract algebra, a branch of pure mathematics, an MV-algebra is an algebraic structure with a binary operation ⊕, a unary operation ¬, and the constant 0, satisfying certain axioms. MV-algebras are the algebraic semantics of Łukasiewicz logic; the letters MV refer to the many-valued logic of Łukasiewicz.”

**Sources:**

- Chang, Algebraic analysis of many valued logics (1958)

### The Leibniz operator classifies logics by their largest theory-compatible congruence

**Remember:** Taking the largest theory-compatible congruence Ω(T) generalizes Lindenbaum–Tarski to classify all logics.

*True by definition.* Rank \#11251. MSC 03G27 (Abstract algebraic logic), 08C15. arXiv math.LO. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a deductive theory T on a formula algebra, the Leibniz congruence Ω(T) is the largest congruence relation θ on the algebra that never equates a member of T with a non-member of T.

**Problem.** Blok and Pigozzi proved a propositional logic is algebraizable if and only if its Leibniz operator Ω is injective and continuous on theories, organizing all logics into the Leibniz hierarchy.

**How the definition helps.** Defining congruence compatibility purely from membership in T removes any dependence on an explicit biconditional connective, making algebraic semantics definable for arbitrary structural consequence relations. The hard work is proving the isomorphism between the theory lattice and the congruence lattice of the equivalent quasivariety (our own).

**Wikipedia:** [Leibniz operator](https://en.wikipedia.org/wiki/Leibniz_operator). It says: “The Leibniz operator was introduced by Wim Blok and Don Pigozzi, two of the founders of the field, as a means to abstract the well-known Lindenbaum–Tarski process, that leads to the association of Boolean algebras to classical propositional calculus, and make it applicable to as wide a variety of sentential logics as possible. It is an operator that assigns to a given theory of a given sentential logic, perceived as a term algebra with a consequence operation on its universe, the largest congruence on the algebra that is compatible with the theory.”

**Sources:**

- Blok &amp; Pigozzi, Algebraizable Logics (1989)

### Natural numbers as an initial algebra make successor injective and never zero

**Remember:** Uniqueness of recursion out of (ℕ, 0, s) proves 0 is not a successor and s is injective purely categorically.

*True by definition.* Rank \#8568. MSC 03G30 (Categorical logic, topoi), 18A30. arXiv math.LO, math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The natural numbers are a set ℕ with a point 0 and a self-map s that is initial among such sets. That is, let X be any set with a point a and a self-map f. Then exactly one map h: ℕ → X satisfies h(0) = a and h∘s = f∘h.

**Problem.** In ℕ, zero is not a successor, and the successor map is injective.

**How the definition helps.** By Lambek's lemma, the structure map of an initial algebra is an isomorphism. So the map from 1 + ℕ to ℕ that sends the extra point to 0 and n to s(n) is a bijection (our own). Injectivity across the two parts says 0 is not a successor, and injectivity on the copy says s is injective.

**nLab:** [initial algebra of an endofunctor](https://ncatlab.org/nlab/show/initial+algebra+of+an+endofunctor). It says: “If F has an initial algebra α: F(X) → X, then X is isomorphic to F(X) via α.”

**Sources:**

- [Joachim Lambek, A fixpoint theorem for complete categories (1968)](https://doi.org/10.1007/bf01110627)

### Geometric logic is chosen so that inverse images preserve its formulas

**Remember:** Allowing finite ∧, arbitrary ∨, and ∃ matches exactly the operations preserved by topos inverse-image functors.

*True by definition.* Rank \#9078. MSC 03G30 (Categorical logic, topoi), 18B25. arXiv math.LO, math.CT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** Geometric formulas are built from atomic formulas, including equality, by finite conjunctions, set-indexed disjunctions and existential quantification. A geometric sequent says that one such formula implies another in their shared context.

**Problem.** Inverse image along a geometric morphism sends models of a geometric theory to models and keeps geometric sequents true.

**How the definition helps.** Inverse images preserve finite limits by definition and all colimits as left adjoints, so they preserve the conjunctions, unions and images that interpret geometric formulas (our own). They therefore preserve the subobject inclusions that interpret sequents, and they carry models to models.

**nLab:** [geometric morphism](https://ncatlab.org/nlab/show/geometric+morphism), [geometric theory](https://ncatlab.org/nlab/show/geometric+theory). It says: “necessarily preserves all constructions in geometric logic.”

**Sources:**

- [Saunders Mac Lane and Ieke Moerdijk, Sheaves in Geometry and Logic, Springer (1992; Universitext printing 1994)](https://doi.org/10.1007/978-1-4612-0927-0)

### Relation algebras eliminate variables from binary-relation logic and set theory

**Remember:** Combining Boolean algebra with composition, identity, and converse algebraizes binary relations and even variable-free ZFC.

*True by definition.* Rank \#9791. MSC 03G15 (Cylindric and polyadic algebras; relation algebras), 06E25. arXiv math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A relation algebra is a Boolean algebra expanded with an associative binary composition ;, an identity constant 1′, and an involutive converse ˘ satisfying the Peirce/De Morgan residuation laws.

**Problem.** Tarski and Givant proved that ZFC set theory can be formalized purely equationally in relation algebra without any variables or quantifiers.

**How the definition helps.** Encoding ordered pairing via conjugated projections inside binary relations lets three-variable first-order formulas compile into variable-free relation terms. The hard work is separating representable relation algebras from abstract ones (Lyndon and Monk's non-finite axiomatizability) (our own).

**Wikipedia:** [Relation algebra](https://en.wikipedia.org/wiki/Relation_algebra). It says: “In mathematics and abstract algebra, a relation algebra is a residuated Boolean algebra expanded with an involution called converse, a unary operation. ... Tarski and Givant (1987) applied relation algebra to a variable-free treatment of axiomatic set theory, with the implication that mathematics founded on set theory could itself be conducted without variables.”

**Sources:**

- Tarski &amp; Givant, A Formalization of Set Theory without Variables (1987)

### Continuous t-norms define Hájek's basic fuzzy logic BL and its BL-algebras

**Remember:** Capturing all continuous t-norms by divisibility and prelinearity unites Łukasiewicz, Gödel, and Product fuzzy logics in BL.

*True by definition.* Rank \#12696. MSC 03G25 (Other algebras related to logic), 03B52. arXiv math.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Hájek's basic fuzzy logic BL is the logic of all continuous t-norms on \[0, 1\] and their residua, algebraized by BL-algebras (bounded commutative residuated lattices satisfying prelinearity and divisibility).

**Problem.** Cignoli–Esteva–Godo–Torrens proved that BL is complete with respect to continuous t-norms on \[0, 1\], unifying Łukasiewicz, Gödel, and Product logics as its three principal extensions.

**How the definition helps.** Prelinearity decomposes every BL-algebra into subdirect products of chains, while divisibility matches the Mostert–Shields ordinal-sum decomposition of continuous t-norms. The hard work is embedding arbitrary BL-chains into ordinal sums of the three standard t-norms (our own).

**Wikipedia:** [BL (logic)](https://en.wikipedia.org/wiki/BL_%28logic%29). It says: “In mathematical logic, basic fuzzy logic (or shortly BL), the logic of the continuous t-norms, is one of the t-norm fuzzy logics. It belongs to the broader class of substructural logics, or logics of residuated lattices; it extends the logic MTL of all left-continuous t-norms.”

**Sources:**

- Hájek, Metamathematics of Fuzzy Logic (1998)

### Morleyization turns Deligne's theorem into classical completeness

**Remember:** Adding complementary predicates for every formula converts classical logic into coherent logic so Deligne gives models.

*Makes the theorem clean to state or prove.* Rank \#10289. MSC 03G30 (Categorical logic, topoi), 03B10, 18F10. arXiv math.LO, math.CT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A coherent theory has axioms of the form φ ⊢ ψ, where φ and ψ use only atomic formulas, finite ∧, finite ∨ and ∃. The Morleyization of a classical first-order theory adds a predicate for each first-order formula and one for its negation. Coherent axioms make the two predicates complementary and match the clauses for atoms, ∧, ∨ and ∃.

**Problem.** Gödel's completeness theorem: in classical first-order logic, a statement that holds in every model in Set is provable.

**How the definition helps.** Morleyization turns classical provability and truth in Set-models into coherent provability and truth. Deligne's theorem gives the classifying topos of the coherent theory enough points, which are models in Set, so models in Set detect coherent provability. Morleyization translates this back into classical completeness.

**nLab:** [coherent logic](https://ncatlab.org/nlab/show/coherent+logic). It says: “It follows that models in Set are sufficient to detect provability in coherent logic. By Morleyization, we can obtain from this the classical completeness theorem for first-order logic.”

**Sources:**

- [M. Makkai, G. E. Reyes, First Order Categorical Logic, Lecture Notes in Mathematics 611, Springer (1977)](https://doi.org/10.1007/BFb0066201)

### Polyadic algebras add variable substitutions to algebraize full first-order logic

**Remember:** Pairing quantifiers with arbitrary variable substitutions yields Halmos's algebraic first-order completeness.

*True by definition.* Rank \#12091. MSC 03G15 (Cylindric and polyadic algebras; relation algebras). arXiv math.LO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A polyadic algebra is a Boolean algebra equipped with existential quantifiers ∃(J) for subsets of variables and Boolean endomorphisms S(τ) representing variable substitutions.

**Problem.** Halmos's representation theorem proves every locally finite polyadic algebra of infinite degree is representable as an algebra of first-order relations, yielding Gödel's completeness algebraically.

**How the definition helps.** Making variable substitution a primitive algebraic action avoids the diagonal-element pathologies of finite-dimensional cylindric algebras and lets rich ultrafilters build models cleanly. The hard work is constructing the dilations and constants witnessing existential quantifiers (our own).

**Wikipedia:** [Polyadic algebra](https://en.wikipedia.org/wiki/Polyadic_algebra). It says: “Polyadic algebras (more recently called Halmos algebras) are algebraic structures introduced by Paul Halmos, designed to study first-order logic. ... The relationship between polyadic algebra and first-order logic is analogous to the relationship between Boolean algebras and propositional logic”

**Sources:**

- Halmos, Algebraic Logic (1962)

### A classifying topos tests geometric sequents via one universal model

**Remember:** A classifying topos S\[T\] with universal model U representing T-models makes U test every geometric sequent.

*True by definition.* Rank \#7501. MSC 03G30 (Categorical logic, topoi), 18B25. arXiv math.LO, math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A classifying topos for a geometric theory T is a Grothendieck topos S\[T\] with a universal T-model U. For every Grothendieck topos E, sending a geometric morphism f: E → S\[T\] to f\*(U) is an equivalence onto the T-models in E.

**Problem.** A geometric sequent holds in every model of T in every Grothendieck topos exactly when it holds in the universal model.

**How the definition helps.** Every model is a pullback f\*(U) of the one model U, so checking U suffices (our own). Inverse images keep geometric sequents true, so truth in U passes to every model, and the converse holds because U is itself a model (our own).

**nLab:** [classifying topos](https://ncatlab.org/nlab/show/classifying+topos). It says: “f\* maps the T-model U to the model X.”

**Sources:**

- [Saunders Mac Lane and Ieke Moerdijk, Sheaves in Geometry and Logic, Springer (1992; Universitext printing 1994)](https://doi.org/10.1007/978-1-4612-0927-0)

### Boolean reflection of a Heyting algebra yields Glivenko's theorem

**Remember:** Regular elements ¬¬x = x of a Heyting algebra form a Boolean algebra, proving φ classically iff ¬¬φ intuitionistically.

*Makes the theorem clean to state or prove.* Rank \#11988. MSC 03G05 (Logical aspects of Boolean algebras), 03F55, 03F25. arXiv math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Heyting algebra is a lattice with an implication ⇒, the algebraic form of intuitionistic logic, and ¬x means x ⇒ 0. The Boolean reflection of a Heyting algebra H is the set of its elements with ¬¬x = x. Its operations are those of H followed by ¬¬, and the map x ↦ ¬¬x sends H onto it.

**Problem.** Glivenko's theorem: a propositional formula p is a classical tautology if and only if ¬¬p is an intuitionistic tautology. In particular, p ⇒ q is a classical tautology if and only if ¬¬p ⇒ ¬¬q is an intuitionistic tautology.

**How the definition helps.** The Boolean reflection is a Boolean algebra, and the map x ↦ ¬¬x preserves the operations. So the Boolean reflection of the free Heyting algebra is the free Boolean algebra. Hence p is a classical tautology exactly when ¬¬p equals 1 in the free Heyting algebra (our own). For an implication, ¬¬(p ⇒ q) = 1 exactly when ¬¬p ≤ ¬¬q, which is intuitionistic validity of ¬¬p ⇒ ¬¬q.

**nLab:** [double negation translation](https://ncatlab.org/nlab/show/double+negation+translation). It says: “To say p ⇒ q is a classical tautology means that 1 ≤ (p ⇒ q) holds when interpreted in Bool(S). But since Bool(S) = Heyt(S)\_¬¬, this is equivalent to saying that”

**Sources:** none listed.

### Cylindric algebras algebraize first-order logic with equality

**Remember:** Adding cylindrification operators c<sub>i</sub> and diagonals d<sub>ij</sub> to a Boolean algebra turns quantifiers into algebra.

*Makes the theorem clean to state or prove.* Rank \#11684. MSC 03G15 (Cylindric and polyadic algebras; relation algebras), 03C05. arXiv math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A cylindric algebra of dimension α is a Boolean algebra equipped with unary cylindrification operators c<sub>i</sub> (modeling ∃v<sub>i</sub>) and distinguished diagonal elements d<sub>ij</sub> (modeling v<sub>i</sub> = v<sub>j</sub>) obeying equational laws for closure, commutation, and substitution.

**Problem.** First-order theories with equality correspond to cylindric algebras, generalizing how Lindenbaum–Tarski Boolean algebras capture propositional logic, and representable cylindric algebras match set-theoretic models.

**How the definition helps.** Geometrically, c<sub>i</sub> expands a relation set into a cylinder parallel to axis i, exactly matching existential projection, while d<sub>ij</sub> encodes the diagonal hyperplane v<sub>i</sub> = v<sub>j</sub> (our own). Logical laws become algebraic identities amenable to universal algebra (our own).

**Wikipedia:** [Cylindric algebra](https://en.wikipedia.org/wiki/Cylindric_algebra). It says: “Cylindric algebras are Boolean algebras equipped with additional cylindrification operations that model quantification and equality.”

**Sources:**

- Henkin, L., Monk, J. D., &amp; Tarski, A. (1971/1985). Cylindric Algebras, Parts I–II. North-Holland.

### Ultrapower hyperreals make the transfer principle a corollary of Łoś

**Remember:** Defining \*ℝ as ℝ<sup>ℕ</sup> modulo a non-principal ultrafilter makes Leibniz's transfer principle follow from Łoś's theorem.

*True by definition.* Rank \#2543. MSC 03H05 (Nonstandard models in mathematics), 03C20. arXiv math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The hyperreal field \*ℝ is the ultrapower ℝ<sup>ℕ</sup>/U of the real numbers modulo a non-principal ultrafilter U on ℕ, identifying sequences that agree on a set in U. Infinitesimals are elements x with \|x\| &lt; 1/n for every positive integer n.

**Problem.** Transfer principle: every first-order statement true in ℝ holds in \*ℝ, and \*ℝ is a non-Archimedean ordered field containing genuine nonzero infinitesimals (such as the class of (1/n)).

**How the definition helps.** By Łoś's theorem, the diagonal embedding ℝ ↪︎ ℝ<sup>ℕ</sup>/U is elementary, so transfer is immediate (our own). Non-principality means U contains all cofinite sets, so (1/n) is strictly positive yet smaller than every constant sequence 1/k (our own).

**Wikipedia:** [Hyperreal number](https://en.wikipedia.org/wiki/Hyperreal_number). It says: “The transfer principle states that true first-order statements about ℝ are also valid in \*ℝ. ... The transfer principle for ultrapowers is a consequence of Łoś's theorem of 1955.”

**Sources:**

- Robinson, A. (1966). Non-standard Analysis. North-Holland.
- Goldblatt, R. (1998). Lectures on the Hyperreals. Springer.

### Overspill coding makes every nonstandard model of PA noncomputable

**Remember:** Coding recursively inseparable c.e. sets via overspill proves no countable nonstandard PA model is computable.

*True by definition.* Rank \#7307. MSC 03H15 (Nonstandard models of arithmetic), 03D45, 03C62. arXiv math.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A countable model of arithmetic is computable (recursive) if its domain is ℕ and its addition and multiplication operations are computable functions.

**Problem.** Tennenbaum's theorem proves that no countable nonstandard model of first-order Peano arithmetic is computable—in fact, neither its addition nor its multiplication can be computable.

**How the definition helps.** By overspill, a single nonstandard element c encodes via prime divisibility a separating set for a pair of recursively inseparable c.e. sets; any computable addition or multiplication would read off those prime-divisibility bits and compute a forbidden separator. The hard work is coding prime divisibility using addition alone via Euclidean division (our own).

**Wikipedia:** [Tennenbaum's theorem](https://en.wikipedia.org/wiki/Tennenbaum%27s_theorem). It says: “Tennenbaum's theorem, named for Stanley Tennenbaum who presented the theorem in 1959, is a result in mathematical logic that states that no countable nonstandard model of first-order Peano arithmetic (PA) can be recursive.”

**Sources:**

- Tennenbaum, Non-Archimedean models for arithmetic (1959)

### Loeb spaces turn internal hyperfinite counting into standard σ-additive measure

**Remember:** Extending standard parts of internal finitely additive measures builds genuine σ-additive probability spaces.

*Makes the theorem clean to state or prove.* Rank \#6758. MSC 03H05 (Nonstandard models in mathematics), 28E05, 54J05. arXiv math.LO, math.PR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Given an internal finitely additive finite measure μ on an internal algebra in an ℵ<sub>1</sub>-saturated universe, the Loeb space is the Carathéodory completion of the real-valued pre-measure st(μ).

**Problem.** Loeb's theorem proves st(μ) is automatically countably additive on the internal algebra, extending to a standard σ-additive measure space that yields Lebesgue measure and Wiener measure from uniform counting.

**How the definition helps.** Countable saturation guarantees that any decreasing sequence of internal sets with empty intersection must become empty at a finite stage, forcing countable additivity vacuously. The hard work is connecting standard pushforwards (like st) to measurable lifting theorems (our own).

**Wikipedia:** [Loeb space](https://en.wikipedia.org/wiki/Loeb_space). It says: “In mathematics, a Loeb space is a type of measure space introduced by Loeb (1975) using nonstandard analysis.”

**Sources:**

- Loeb, Conversion from nonstandard to standard measure spaces and applications in probability theory (1975)

### Hyperfinite sets let infinite spaces inherit finite sums and extrema by transfer

**Remember:** An internal bijection with {1, …, H} gives a hyperfinite set exact finite sums and extrema while approximating continua.

*True by definition.* Rank \#8901. MSC 03H05 (Nonstandard models in mathematics), 26E35, 54J05. arXiv math.LO, math.CA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** An internal set H is hyperfinite (\*-finite) if there exists an internal bijection between H and {1, 2, …, g} for some hypernatural number g ∈ \*ℕ.

**Problem.** Every hyperfinite set has maxima, minima, and well-defined internal sums by transfer, turning Riemann integration, Fourier series, and differential equations into literal finite sums.

**How the definition helps.** Because the defining property is first-order inside the nonstandard universe, every finite combinatorial identity transfers automatically to hyperfinite grids with infinitesimal mesh. The hard work is connecting standard parts of hyperfinite approximations back to classical limits and integrals (our own).

**Wikipedia:** [Hyperfinite set](https://en.wikipedia.org/wiki/Hyperfinite_set). It says: “An internal set H of internal cardinality g ∈ \*N (the hypernaturals) is hyperfinite if and only if there exists an internal bijection between G = {1,2,3,...,g} and H. Hyperfinite sets share the properties of finite sets: A hyperfinite set has minimal and maximal elements ... The sum of the elements of any hyperfinite subset of \*R always exists, leading to the possibility of well-defined integration.”

**Sources:**

- Goldblatt, Lectures on the Hyperreals (1998)

### Monads and standard parts turn continuity and compactness algebraic

**Remember:** Grouping hyperreals infinitesimally close to x into its monad turns continuity and compactness into algebraic tests.

*Makes the theorem clean to state or prove.* Rank \#9647. MSC 03H05 (Nonstandard models in mathematics), 54J05. arXiv math.LO, math.GN. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The monad (or halo) of a hyperreal x is the set of all y ∈ \*ℝ such that x − y is infinitesimal. Every finite hyperreal x lies in the monad of a unique real number st(x), called its standard part.

**Problem.** Robinson's characterizations: a real function f is continuous at c iff f maps the monad of c into the monad of f(c), and a set K ⊆ ℝ is compact iff every point of \*K has its standard part in K.

**How the definition helps.** Infinitesimal closeness replaces nested ε–δ quantifiers with a single membership test y ≈ c ⇒ f(y) ≈ f(c) (our own). Completeness of ℝ guarantees every bounded hyperreal has a unique shadow st(x), turning open-cover compactness into nearstandardness (our own).

**Wikipedia:** [Monad (nonstandard analysis)](https://en.wikipedia.org/wiki/Monad_%28nonstandard_analysis%29). It says: “Given a hyperreal number x in ℝ\*, the monad of x is the set monad(x) = {y ∈ ℝ\* \| x − y is infinitesimal}. If x is finite (limited), the unique real number in the monad of x is called the standard part of x.”

**Sources:**

- Robinson, A. (1966). Non-standard Analysis. North-Holland.

### Internal Set Theory axiomatizes infinitesimals directly inside ZFC

**Remember:** Adding one predicate 'standard' with axioms I, S, T gives nonstandard analysis directly inside ZFC.

*Makes the theorem clean to state or prove.* Rank \#9229. MSC 03H05 (Nonstandard models in mathematics), 03E70, 54J05. arXiv math.LO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Nelson's Internal Set Theory (IST) enriches ZFC with a single undefined unary predicate 'standard' governed by three axiom schemas: Idealization (I), Standardization (S), and Transfer (T).

**Problem.** IST is a conservative extension of ZFC in which ℝ itself already contains infinitesimals and unlimited numbers, letting analysts use nonstandard methods without constructing superstructures or ultrapowers.

**How the definition helps.** Separating internal (pure ZFC) formulas from external ones mentioning 'standard' lets Idealization supply infinitesimals while Transfer keeps all classical theorems intact. The hard work is Powell's proof that IST is conservative over ZFC via iterated ultrapowers (our own).

**Wikipedia:** [Internal set theory](https://en.wikipedia.org/wiki/Internal_set_theory). It says: “Instead of adding new elements to the real numbers, Nelson's approach modifies the axiomatic foundations through syntactic enrichment. Thus, the axioms introduce a new term, "standard", which can be used to make discriminations not possible under the conventional ZFC axioms for sets. Thus, IST is an enrichment of ZFC: all axioms of ZFC are satisfied for all classical predicates, while the new unary predicate "standard" satisfies three additional axioms I, S, and T.”

**Sources:**

- Nelson, Internal set theory: a new approach to nonstandard analysis (1977)

### Countable saturation keeps nested internal sets intersecting in hyperreal ultrapowers

**Remember:** ℵ<sub>1</sub>-saturation keeps nested nonempty internal sets intersecting, powering Loeb measure and sequential lifting.

*True by definition.* Rank \#10470. MSC 03H05 (Nonstandard models in mathematics), 03C50, 54J05. arXiv math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A nonstandard universe is ℵ<sub>1</sub>-saturated if every countable family of internal sets with the finite intersection property has a nonempty intersection.

**Problem.** Countable ultrapowers of ℝ are automatically ℵ<sub>1</sub>-saturated, yielding Robinson's sequential lemma (extending standard sequences internally while preserving infinitesimality) and Loeb's countable additivity.

**How the definition helps.** Requiring countable descending internal chains to stay nonempty guarantees that diagonal witnesses exist internally without ever stepping outside the nonstandard model. The hard work is choosing a non-principal ultrafilter (or countably incomplete ultrafilter) that forces ℵ<sub>1</sub>-saturation (our own).

**Wikipedia:** [Saturated model](https://en.wikipedia.org/wiki/Saturated_model). It says: “For example, an ultrapower model of the hyperreals is ℵ1-saturated, meaning that every descending nested sequence of internal sets has a nonempty intersection.”

**Sources:**

- Luxemburg, A general theory of monads (1969)

### Kripke's partial truth predicate lets a language state its own truth

**Remember:** Leaving paradoxical sentences undefined makes Kripke's jump monotone, yielding an internal fixed-point truth predicate.

*Rules out counterexamples. Confidence: medium.* Rank \#13478. MSC 03A05 (Philosophical and critical aspects of logic and foundations), 03B60. arXiv math.LO. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A partial truth predicate is a pair of disjoint sets T and F of sentence codes, the sentences called true and the sentences called false. All other sentences are undefined. Kripke’s jump re-evaluates every sentence by the strong Kleene rules, which may leave a sentence undefined, and gives the next pair.

**Problem.** Kripke's jump has a least fixed point. This fixed point is a consistent partial truth predicate of a language for its own sentences, in which the liar is undefined.

**How the definition helps.** The jump is monotone, so iterating it from empty sets, with unions at limits, grows until it stops at a least fixed point. The liar cannot consistently enter T or F, so strong Kleene evaluation leaves it undefined (our own).

**Wikipedia:** [Semantic theory of truth](https://en.wikipedia.org/wiki/Semantic_theory_of_truth). It says: “Based on partial logic (a logic of partially defined truth predicates instead of Tarski's logic of totally defined truth predicates), Kripke allows a language to contain its own truth predicate”

**Sources:**

- [Kripke, S. (1975). Outline of a theory of truth. Journal of Philosophy 72, 690–716.](https://doi.org/10.2307/2024634)

### In hybrid logic every pure axiom is complete for its frames

**Remember:** Adding nominals that name single worlds lets variable-free pure axioms define frames with automatic completeness.

*Makes the theorem clean to state or prove.* Rank \#12802. MSC 03B45 (Modal logic (including the logic of norms)). arXiv cs.LO, math.LO. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** In hybrid logic, nominals name single worlds, @ᵢ evaluates at the world named i, and ↓x binds x to the current world. A pure sentence has no ordinary propositional variables and no free state variables.

**Problem.** The basic hybrid calculus with @ and ↓ plus any set Σ of pure sentences is sound and strongly complete for the frames satisfying Σ.

**How the definition helps.** A pure sentence has no ordinary propositional variables, so its validity depends only on the frame (our own). The pure completeness theorem builds a named model for each consistent set, and the construction enforces every instance of the pure axioms, so its frame satisfies Σ.

**Paper or page:** [Sahlqvist-Type Completeness Theory for Hybrid Logic with Binder](https://arxiv.org/abs/2207.01288v1), [Sahlqvist-Type Completeness Theory for Hybrid Logic with Binder](https://arxiv.org/abs/2207.01288v1). It says: “For any set Σ of pure ℒ(@,↓)-sentences, 𝐊ℋ(@,↓) + Σ is sound and strongly complete with respect to the class of frames defined by Σ.”

**Sources:**

- [Sahlqvist-Type Completeness Theory for Hybrid Logic with Binder, arXiv:2207.01288 (2022)](https://arxiv.org/abs/2207.01288v1)
- [Patrick Blackburn, Balder ten Cate, Pure Extensions, Proof Rules, and Hybrid Axiomatics, Studia Logica (2006)](https://doi.org/10.1007/s11225-006-9009-6)

### In the antithesis interpretation, one affine proof gives two constructive ones

**Remember:** Reading P as disjoint proof-refutation pair (P⁺, P⁻) with negation swapping sides makes affine proofs yield both.

*Makes the theorem clean to state or prove.* Rank \#13045. MSC 03B47 (Substructural logics (including relevance, entailment, linear logic, Lambek calculus, BCK and BCI logics)), 03F25, 03F65. arXiv math.LO. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** The antithesis interpretation reads an affine proposition P as a pair (P⁺,P⁻) of intuitionistic propositions that cannot both hold. P⁺ is the proof side and P⁻ is the refutation side. P entails Q when P⁺ implies Q⁺ and Q⁻ implies P⁻, and linear negation swaps the two sides.

**Problem.** The antithesis interpretation is sound: if P ⊢ Q in affine logic, then P⁺ ⊢ Q⁺ and Q⁻ ⊢ P⁻ in intuitionistic logic.

**How the definition helps.** The soundness theorem checks that every affine rule preserves this two-way order (our own reading). Reading off the two sides of a derivable entailment gives the two intuitionistic sequents.

**nLab:** [antithesis interpretation](https://ncatlab.org/nlab/show/antithesis+interpretation). It says: “The point of the antithesis interpretation is that the pair (P⁺, P⁻) may be derived systematically from a single statement Pᴸ in affine logic.”

**Sources:**

- [M. Shulman, Affine logic for constructive mathematics, Bull. Symb. Logic 28 (2022) 327–386, arXiv:1805.07518](https://arxiv.org/abs/1805.07518)

### Shelah's non-forking generalizes algebraic independence to all stable theories

**Remember:** Defining free type extensions via non-forking imports symmetry, transitivity, and base monotonicity to stable theories.

*Makes the theorem clean to state or prove.* Rank \#8078. MSC 03C45 (Classification theory, stability, and related concepts in model theory). arXiv math.LO. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A formula φ(x, b) divides over A if an A-indiscernible sequence of copies of b makes {φ(x, bᵢ)} k-inconsistent, and a type forks over A if it implies a finite disjunction of dividing formulas; a non-forking extension is as free as possible.

**Problem.** In any stable theory, non-forking independence satisfies existence, stationarity over models, finite character, transitivity, and symmetry (a ⫫<sub>C</sub> b iff b ⫫<sub>C</sub> a).

**How the definition helps.** Dividing captures the exact combinatorial obstruction to extending a type freely—generalizing linear dependence in vector spaces and algebraic dependence in fields (our own). Stability forbids infinite orders, which turns asymmetric dividing into a symmetric independence relation.

**Wikipedia:** [Forking extension](https://en.wikipedia.org/wiki/Forking_extension). It says: “In model theory, a forking extension of a type is an extension of that type that is not free whereas a non-forking extension is an extension that is as free as possible. This can be used to extend the notions of linear or algebraic independence to stable theories.”

**Sources:**

- Shelah, Classification Theory (1978)

### O-minimal point counting splits algebraic and transcendental parts for André–Oort

**Remember:** Removing the algebraic part of an o-minimal definable set bounds its height-H rational points by O(H<sup>ε</sup>) to prove André–Oort.

*Makes the theorem clean to state or prove.* Rank \#7959. MSC 03C98 (Applications of model theory), 03C64, 11G18. arXiv math.LO, math.NT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a set X ⊆ ℝⁿ definable in an o-minimal structure, its algebraic part X<sup>alg</sup> is the union of all infinite connected semialgebraic subsets of X, and its transcendental part is X<sup>trans</sup> = X \\ X<sup>alg</sup>.

**Problem.** Pila–Wilkie theorem: for every ε &gt; 0, X<sup>trans</sup> contains at most c(X, ε) · H<sup>ε</sup> rational points of height ≤ H; combined with Galois lower bounds, this yields Pila–Zannier's unconditional proof of André–Oort for products of modular curves and Shimura varieties.

**How the definition helps.** Because algebraic curves can hold polynomially many rational points, stripping X<sup>alg</sup> isolates the purely transcendental geometry where o-minimal smooth reparametrization forces rational points onto very few hypersurfaces (our own). Matching the subpolynomial upper bound against polynomial Galois orbits forces special points into algebraic subvarieties.

**Wikipedia:** [Jonathan Pila](https://en.wikipedia.org/wiki/Jonathan_Pila), [André–Oort conjecture](https://en.wikipedia.org/wiki/Andr%C3%A9%E2%80%93Oort_conjecture). It says: “The conjecture concerns itself with a characterization of the Zariski closure of sets of special points in Shimura varieties.”

**Sources:**

- Pila &amp; Wilkie, The Rational Points of a Definable Set (2006); Pila (2011)

### Wilkie's model completeness makes the real exponential field o-minimal

**Remember:** Model completeness of (ℝ, +, ·, exp) turns Khovanskii's fewnomial bounds into o-minimality of ℝ<sub>exp</sub>.

*Makes the theorem clean to state or prove.* Rank \#11053. MSC 03C64 (Model theory of ordered structures; o-minimality), 03C10. arXiv math.LO, math.AG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The real exponential field ℝ<sub>exp</sub> is the ordered field (ℝ, +, −, ·, &lt;, 0, 1, exp) expanded with the real exponential function.

**Problem.** Wilkie's theorem: the first-order theory of ℝ<sub>exp</sub> is model complete, so every definable subset is the projection of an exponential variety and ℝ<sub>exp</sub> is o-minimal.

**How the definition helps.** By model completeness, every 1-variable definable set is an existential projection of zeros of exponential polynomials (our own). Khovanskii's fewnomial theorem bounds the number of connected components of such varieties finitely, immediately forcing o-minimality.

**Wikipedia:** [Wilkie's theorem](https://en.wikipedia.org/wiki/Wilkie%27s_theorem). It says: “In terms of model theory, Wilkie's theorem deals with Lexp=(+,−,⋅,&lt;,0,1,ex), the language of ordered rings with an exponential function ex.”

**Sources:**

- Wilkie, Model Completeness Results for Expansions of the Ordered Field of Real Numbers by Restricted Pfaffian Functions and the Exponential Function (1996)

### Zariski geometries axiomatize algebraic curves via dimension of closed sets

**Remember:** Axiomatizing Noetherian closed topologies with a dimension theorem forces a 1D non-modular geometry to be an algebraic curve.

*Makes the theorem clean to state or prove.* Rank \#9377. MSC 03C65 (Models of other mathematical theories), 03C45, 14A10. arXiv math.LO, math.AG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A Zariski geometry is a 1-dimensional structure equipped with Noetherian topologies on all Cartesian powers Dⁿ whose closed sets satisfy projection, fiber-dimension, and smooth intersection-dimension axioms.

**Problem.** Hrushovski–Zilber theorem: every ample (non-locally-modular) Zariski geometry comes from a smooth algebraic curve over an algebraically closed field.

**How the definition helps.** The dimension theorem forces intersections of curves in D² to behave like algebraic tangencies, letting one construct a definable group and field purely from the topology (our own). This supplies the geometric engine behind Hrushovski's proof of Mordell–Lang.

**Wikipedia:** [Zariski geometry](https://en.wikipedia.org/wiki/Zariski_geometry). It says: “In mathematics, a Zariski geometry consists of an abstract structure introduced by Ehud Hrushovski and Boris Zilber, in order to give a characterisation of the Zariski topology on an algebraic curve, and all its powers.”

**Sources:**

- Hrushovski &amp; Zilber, Zariski Geometries (1996)

### NIP theories forbid shattering arbitrary sets, bringing VC-dimension to model theory

**Remember:** Forbidding any formula from shattering arbitrarily large finite sets bounds type counts polynomially beyond stability.

*Rules out counterexamples.* Rank \#12229. MSC 03C45 (Classification theory, stability, and related concepts in model theory). arXiv math.LO. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A complete theory T is NIP (has Not the Independence Property) if no formula φ(x, y) can shatter arbitrarily large finite sets—i.e., for every formula there is n such that no n-element set has all 2ⁿ subsets cut out by instances φ(x, b).

**Problem.** NIP includes all stable, o-minimal, and p-adic field theories, and Sauer–Shelah gives polynomial bounds on definable set families and invariant Keisler measures.

**How the definition helps.** Equating NIP with finite Vapnik–Chervonenkis dimension for every partitioned formula replaces stability's ban on linear orders with a purely combinatorial ban on random graphs (our own). That keeps dense orders like ℝ and ℚ<sub>p</sub> inside a tame framework.

**Wikipedia:** [NIP (model theory)](https://en.wikipedia.org/wiki/NIP_%28model_theory%29). It says: “In model theory, a branch of mathematical logic, a complete theory T is said to satisfy NIP ("not the independence property") if none of its formulae satisfy the independence property—that is, if none of its formulae can pick out any given subset of an arbitrarily large finite set.”

**Sources:**

- Simon, A Guide to NIP Theories (2015)

### Metric ultralimits give continuous model theory compactness for Banach spaces

**Remember:** Replacing {0, 1} by \[0, 1\] and taking metric ultralimits extends Łoś's theorem and compactness to metric structures.

*True by definition.* Rank \#789. MSC 03C66 (Continuous model theory, model theory of metric structures), 03C20. arXiv math.LO, math.FA. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** In continuous model theory, structures are complete bounded metric spaces with uniformly continuous operations, predicates take values in \[0, 1\], quantifiers are inf and sup, and the ultraproduct is the metric ultralimit modulo distance-0 equivalence.

**Problem.** Continuous Łoś's theorem and compactness hold: a set of real-valued conditions is satisfiable in a complete metric structure iff every finite subset is approximately satisfiable.

**How the definition helps.** Because \[0, 1\] is compact, every bounded sequence has a unique ultralimit along an ultrafilter U, so metric ultralimits commute with continuous connectives and inf/sup automatically (our own). This lets stability and saturation act directly on Hilbert spaces, Banach spaces, and C\*-algebras.

**Wikipedia:** [Ultralimit](https://en.wikipedia.org/wiki/Ultralimit), [Model theory](https://en.wikipedia.org/wiki/Model_theory). It says: “The concept captures the limiting behavior of finite configurations in the Xn spaces employing an ultrafilter to bypass the need for repeated consideration of subsequences to ensure convergence.”

**Sources:**

- Ben Yaacov, Berenstein, Henson &amp; Usvyatsov, Model Theory for Metric Structures (2008)

### Abstract elementary classes extend classification theory beyond first-order logic

**Remember:** Axiomatizing strong substructures via Tarski–Vaught chains and Löwenheim–Skolem lets categoricity work syntax-free.

*Makes the theorem clean to state or prove.* Rank \#12423. MSC 03C48 (Abstract elementary classes and related topics), 03C75. arXiv math.LO. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** An abstract elementary class (AEC) is a class of structures K with a strong-substructure partial order ≺<sub>K</sub> closed under isomorphisms, satisfying coherence, the Tarski–Vaught union-of-chains axioms, and a Löwenheim–Skolem cardinality bound.

**Problem.** AECs capture L<sub>ω₁,ω</sub> classes, Zilber's pseudo-exponentiation, and metric classes without compactness, enabling Shelah's presentation theorem and eventual categoricity transfer.

**How the definition helps.** Extracting the purely structural properties of elementary substructures—chains, coherence, and small hulls—replaces syntactic formulas with orbital Galois types (our own). The hard work is rebuilding amalgamation and stability without the compactness theorem.

**Wikipedia:** [Abstract elementary class](https://en.wikipedia.org/wiki/Abstract_elementary_class). It says: “In model theory, a discipline within mathematical logic, an abstract elementary class, or AEC for short, is a class of models with a partial order similar to the relation of an elementary substructure of an elementary class in first-order model theory.”

**Sources:**

- Shelah, Classification Theory for Abstract Elementary Classes (2009)

### Countable admissible sets restore compactness for infinitary logic L<sub>A</sub>

**Remember:** Replacing finite subsets with A-finite subsets on a countable admissible set A gives L<sub>A</sub> the Barwise compactness theorem.

*Makes the theorem clean to state or prove.* Rank \#11474. MSC 03C70 (Logic on admissible sets), 03C75. arXiv math.LO. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** An admissible set is a transitive model A of Kripke–Platek set theory (KP); the fragment L<sub>A</sub> consists of L<sub>∞,ω</sub> formulas that lie inside A, and A-finite subsets are the elements of A.

**Problem.** Barwise compactness theorem: for any countable admissible set A and any Σ₁-on-A set T of L<sub>A</sub>-sentences, T has a model if and only if every A-finite subset of T has a model.

**How the definition helps.** KP's Δ₀-collection guarantees that countable Henkin/consistency-property witnesses stay inside A, replacing literal finiteness with membership in A (our own). When A = HF (hereditarily finite sets), Barwise compactness recovers ordinary first-order compactness.

**Wikipedia:** [Barwise compactness theorem](https://en.wikipedia.org/wiki/Barwise_compactness_theorem), [Admissible set](https://en.wikipedia.org/wiki/Admissible_set). It says: “In set theory, a discipline within mathematics, an admissible set is a transitive set A such that ⟨A,∈⟩ is a model of Kripke–Platek set theory (Barwise 1975).”

**Sources:**

- Barwise, Admissible Sets and Structures (1975)

### The Löwenheim number calibrates downward size collapse for any abstract logic

**Remember:** Defining ℓ(L) as the least cardinal forcing small models calibrates expressive strength across all abstract logics.

*Makes the theorem clean to state or prove.* Rank \#12838. MSC 03C95 (Abstract model theory). arXiv math.LO. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Löwenheim number ℓ(L) of an abstract logic L is the least infinite cardinal κ such that every satisfiable L-sentence in a countable vocabulary has a model of cardinality at most κ.

**Problem.** Every set-sized abstract logic has a well-defined Löwenheim number (for first-order logic ℓ = ℵ₀; for L<sub>ω₁,ω</sub> also ℵ₀), whereas second-order logic's Löwenheim number exceeds measurable and supercompact cardinals.

**How the definition helps.** Taking the supremum of minimal model cardinalities across the set of satisfiable sentences in L guarantees ℓ(L) exists by replacement (our own). Comparing ℓ(L) with the Hanf number turns abstract model theory into cardinal arithmetic.

**Wikipedia:** [Löwenheim number](https://en.wikipedia.org/wiki/L%C3%B6wenheim_number). It says: “In mathematical logic the Löwenheim number of an abstract logic is the smallest cardinal number for which a weak downward Löwenheim–Skolem theorem holds.”

**Sources:**

- Barwise &amp; Feferman, Model-Theoretic Logics (1985)

### Two-cardinal types (α, β) link model-theoretic transfer to large cardinals

**Remember:** Tracking both universe size and a predicate's size in type (α, β) connects downward transfer to Erdős cardinals.

*Makes the theorem clean to state or prove.* Rank \#13410. MSC 03C55 (Set-theoretic model theory), 03E55. arXiv math.LO. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A structure M in a language with a unary predicate U has two-cardinal type (α, β) if \|M\| = α and \|U<sup>M\|</sup> = β; the transfer relation (α, β) ↠ (γ, δ) says every type-(α, β) model has an elementary submodel of type (γ, δ).

**Problem.** Chang's conjecture—that (ω₂, ω₁) ↠ (ω₁, ω) holds for every countable language—is independent of ZFC: it fails in L (V = L) and is equiconsistent with an ω₁-Erdős cardinal (Silver).

**How the definition helps.** Measuring a distinguished subset's size alongside the full domain refines Löwenheim–Skolem into a sharp combinatorial principle whose failure is witnessed by Jensen's □ or morasses and whose consistency requires large-cardinal indiscernibles (our own).

**Wikipedia:** [Chang's conjecture](https://en.wikipedia.org/wiki/Chang%27s_conjecture). It says: “A model is of type (α,β) if it is of cardinality α and a unary relation is represented by a subset of cardinality β. The usual notation is (ω2,ω1)↠(ω1,ω).”

**Sources:**

- Chang &amp; Keisler, Model Theory (1990)

### Fullness is the exact condition for Łoś's theorem in Boolean-valued models

**Remember:** Witnessing each existential value by a finite join of instances is necessary and sufficient for ultrafilter quotients.

*True by definition. Confidence: medium.* Rank \#12629. MSC 03C90 (Nonclassical models (Boolean-valued, sheaf, etc.)), 03E40. arXiv math.LO. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A Boolean-valued model is full if each existential value is attained by finitely many witnesses together. For every formula φ(x) with parameters, some a₁,…,aₙ satisfy ‖φ(a₁)‖ ∨ ⋯ ∨ ‖φ(aₙ)‖ = ‖∃x φ(x)‖.

**Problem.** A Boolean-valued model satisfies Łoś's theorem exactly when it is full. This theorem says that, for each ultrafilter G on the Boolean algebra, the quotient by G satisfies φ(\[a\]) exactly when ‖φ(a)‖ is in G.

**How the definition helps.** An ultrafilter that contains a finite join contains one of its terms, so it contains the value of a witness, and induction on formulas gives Łoś’s theorem (our own). Conversely, if no finite join suffices, the existential value and the complements of all instance values have the finite intersection property. An ultrafilter containing them contains ‖∃x φ(x)‖ but no instance value, so Łoś’s theorem fails for ∃x φ(x).

**Paper or page:** [Boolean valued models, presheaves, and étalé spaces](https://arxiv.org/abs/2006.14852). It says: “We also give an exact topological characterization (the so called fullness property) of which boolean valued models satisfy Loś Theorem”

**Sources:**

- [Moreno Pierobon and Matteo Viale, Boolean valued models, presheaves, and étalé spaces, arXiv:2006.14852 (2023)](https://arxiv.org/abs/2006.14852)

### A geometric covering axiom pins down ℕ uniquely across all topoi

**Remember:** Adding the infinite disjunction ∀x ⋁ₙ (x = sⁿ(0)) eliminates nonstandard numbers in every Grothendieck topos.

*Rules out counterexamples. Confidence: medium.* Rank \#12088. MSC 03C75 (Other infinitary logic), 03G30, 03C35. arXiv math.LO, math.CT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The standard successor theory has a sort N, a constant 0 and an injective successor s whose image omits 0. Its geometric covering axiom, an infinite disjunction over all natural numbers n, says that every element equals sⁿ(0) for some n.

**Problem.** Set classifies the standard successor theory. Every Grothendieck topos therefore has a unique model up to isomorphism, its natural numbers object, and the theory has no proper consistent quotient.

**How the definition helps.** The covering axiom leaves no elements beyond the numerals. Injectivity, with 0 outside the image of s, keeps the numerals distinct, so every model is one point per numeral (our own). This model is preserved by inverse images and has only the identity endomorphism, so Set classifies the theory. Set has no proper subtopos except the degenerate one, so no proper quotient is consistent.

**nLab:** [geometric theory](https://ncatlab.org/nlab/show/geometric+theory). It says: “The classifying topos is Set. But due to the trivial subtopos lattice, theories classified by Set admit no consistent quotient theories; thus the geometric theory of natural numbers is complete!”

**Sources:**

- [Steven Vickers, Locales and Toposes as Spaces, in Handbook of Spatial Logics, Springer (2007) 429–496](https://doi.org/10.1007/978-1-4020-5587-4_8)

### Finite-group axioms make definable injections on pseudofinite groups surjective

**Remember:** Satisfying every sentence true of all finite groups imports pigeonhole surjectivity for every definable injection.

*True by definition. Confidence: medium.* Rank \#12452. MSC 03C60 (Model-theoretic algebra), 20A15, 03C13. arXiv math.LO. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A group is pseudofinite if it is infinite and satisfies every first-order sentence that is true in all finite groups.

**Problem.** In a pseudofinite group, every injective map from the group to itself that a formula defines, even with parameters, is surjective.

**How the definition helps.** Fix a formula. One first-order sentence says that, for every choice of parameters, if the formula defines an injective self-map, then that map is surjective (our own). Every finite group satisfies this sentence by counting, so every pseudofinite group satisfies it too.

**Paper or page:** [A note on pseudofinite groups of finite centraliser dimension](https://arxiv.org/abs/2106.05698v1). It says: “Let G ≡ ∏ᵢ∈I Gᵢ/U be a pseudofinite group with cd(G) = k.”

**Sources:** none listed.

### Jónsson cardinals forbid proper elementary submodels of the same size

**Remember:** Requiring every countable-language algebra on κ to have a proper size-κ subalgebra ties algebra to large cardinals.

*Rules out counterexamples.* Rank \#13489. MSC 03C55 (Set-theoretic model theory), 03E55. arXiv math.LO. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** An uncountable cardinal κ is a Jónsson cardinal if every algebra on κ with countably many finitary operations has a proper subalgebra of cardinality κ (equivalently, no Jónsson algebra exists on κ).

**Problem.** Every measurable and every Rowbottom cardinal is Jónsson, while Erdős–Hajnal and Shelah showed many small cardinals like ℵ\_ω fail to be Jónsson in L, linking universal algebra to inner models.

**How the definition helps.** Translating 'proper subalgebra of size κ' into Skolem functions on κ equates Jónsson cardinals directly to omitting a value on a size-κ subset for every function f : \[κ\]<sup>&lt;ω</sup> → κ (our own).

**Wikipedia:** [Jónsson cardinal](https://en.wikipedia.org/wiki/J%C3%B3nsson_cardinal). It says: “An uncountable cardinal number κ is said to be Jónsson if for every function f:\[κ\]&lt;ω→κ there is a set H of order-type κ, such that for each n, f restricted to n-element subsets of H omits at least one value in κ.”

**Sources:**

- Jónsson, Algebras Whose Congruence Lattices Are Distributive (1967); Tryba (1984)

### Coalgebras of the pebbling comonad characterize bounded tree-width

**Remember:** Mapping each element to a consistent k-pebble play defines a tree decomposition, equating coalgebras to treewidth &lt; k.

*Makes the theorem clean to state or prove.* Rank \#12073. MSC 03C13 (Model theory of finite structures), 18C15, 68Q19. arXiv cs.LO, math.CT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The pebbling comonad sends a relational structure A to the structure ℙₖA of k-pebble plays on A. A play is a nonempty finite sequence of moves, each placing one of k pebbles on an element of A. A coalgebra is a homomorphism α : A → ℙₖA that gives each element a play ending at it, whose prefixes are the plays given to the earlier elements.

**Problem.** A relational structure A has a coalgebra A → ℙₖA if and only if its tree-width is at most k − 1.

**How the definition helps.** These consistent plays form a forest in which each element ends its own branch, a pebble forest cover (our own). The pebbling coalgebra theorem shows that such covers exist exactly when the tree-width is below k.

**Paper or page:** [Lovász-Type Theorems and Game Comonads](https://arxiv.org/abs/2105.03274v1), [An invitation to game comonads](https://arxiv.org/abs/2407.00606v1), [The Pebble-Relation Comonad in Finite Model Theory](https://arxiv.org/abs/2110.08196v6). It says: “A σ-structure A admits a coalgebra structure α : A → ℙₖ(A) if, and only if, it has tree-width at most k−1.”

**Sources:**

- [Samson Abramsky, Anuj Dawar, Pengming Wang, The pebbling comonad in Finite Model Theory, LICS 2017](https://doi.org/10.1109/LICS.2017.8005129)
- [Anuj Dawar, Tomáš Jakl, Luca Reggio, Lovász-Type Theorems and Game Comonads, LICS 2021, arXiv:2105.03274](https://doi.org/10.1109/LICS52264.2021.9470609)
- [Samson Abramsky, Luca Reggio, An invitation to game comonads, arXiv:2407.00606 (2024)](https://arxiv.org/abs/2407.00606v1)
- [Yoàv Montacute, Nihil Shah, The Pebble-Relation Comonad in Finite Model Theory, Logical Methods in Computer Science 20(2) (2024), arXiv:2110.08196](https://arxiv.org/abs/2110.08196v6)

### Admissible ordinals generalize recursion theory via Σ<sub>0</sub>-collection in L\_α

**Remember:** Defining α admissible by L\_α ⊧ KP makes α-finite sets act like finite sets, lifting computability to transfinite ordinals.

*True by definition.* Rank \#12760. MSC 03D60 (Computability and recursion theory on ordinals, admissible sets, etc.), 03E45. arXiv math.LO. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A limit ordinal α is admissible if Gödel's constructible level L\_α models Kripke–Platek set theory (equivalently L\_α satisfies Σ<sub>0</sub>-collection, so Σ<sub>1</sub> maps keep α-finite sets bounded below α).

**Problem.** Sacks–Simpson α-recursion theory lifts Post's problem, priority arguments, and Church–Kleene hyperarithmetic theory uniformly to every admissible ordinal α.

**How the definition helps.** Σ<sub>0</sub>-collection replaces the finiteness axiom of ℕ by ensuring every α-recursive process over an α-finite domain finishes before stage α. The hard work is managing non-trivial projecta when α is not Σ<sub>2</sub>-admissible (our own).

**Wikipedia:** [Admissible ordinal](https://en.wikipedia.org/wiki/Admissible_ordinal). It says: “In set theory, an ordinal number α is an admissible ordinal if Lα is an admissible set (that is, a transitive model of Kripke–Platek set theory); in other words, α is admissible when α is a limit ordinal and Lα ⊧ Σ0-collection. ... Therefore, admissible ordinals seem to be the recursive analogue of regular cardinal numbers.”

**Sources:**

- Sacks, Higher Recursion Theory (1990)

### Partial combinatory algebras abstract computability with just k and s

**Remember:** Axiomatizing partial application with combinators k and s gives combinatory completeness and realizability without machines.

*True by definition.* Rank \#13278. MSC 03D75 (Abstract and axiomatic computability and recursion theory), 03F50, 03G30. arXiv math.LO, cs.LO. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A partial combinatory algebra (PCA) is a set with a partial binary application and elements k, s satisfying kxy = x and sxy↓ with sxyz ≃ xz(yz).

**Problem.** Every PCA supports λ-abstraction, a fixed-point recursion theorem, and a realizability topos modeling higher-order intuitionistic logic.

**How the definition helps.** Encoding variable binding via k and s gives combinatory completeness in a few lines, unifying Kleene's first algebra, Scott's graph model, and oracle computability under one axiomatic roof. The hard work is constructing the realizability topos (tripos-to-topos) over an arbitrary PCA (our own).

**Wikipedia:** [Partial combinatory algebra](https://en.wikipedia.org/wiki/Partial_combinatory_algebra). It says: “In theoretical computer science and mathematical logic, specifically in realizability, a partial combinatory algebra (pca) is an algebraic structure which abstracts a model of computation. The definition of pcas uses an idea from combinatory logic. The realizability topos over a pca is a model of higher-order intuitionistic logic where informally every function is computable in the model of computation specified by the pca.”

**Sources:**

- van Oosten, Realizability: An Introduction to its Categorical Side (2008)

### Weihrauch reducibility calibrates the uniform computable strength of theorems

**Remember:** Comparing multivalued problems by single-call computable wrappers measures the uniform strength of theorems.

*Makes the theorem clean to state or prove.* Rank \#13487. MSC 03D30 (Other degrees and reducibilities in computability and recursion theory), 03D78, 03F35. arXiv math.LO. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A multivalued problem f on represented spaces Weihrauch-reduces to g if computable maps H and K transform any input name x for f into an input K(x) for g and turn any solution y of g(K(x)) into a solution H(x, y) of f(x).

**Problem.** Weihrauch degrees refine reverse mathematics by separating theorems (like Weak König's Lemma and Intermediate Value Theorem) by uniform single-use computable power.

**How the definition helps.** Allowing exactly one call to the oracle problem g prevents hidden iterations, sharply distinguishing parallel versus sequential computational resources across analysis. The hard work is building diagonal separating inputs in represented spaces for each non-reduction (our own).

**Wikipedia:** [Weihrauch reducibility](https://en.wikipedia.org/wiki/Weihrauch_reducibility). It says: “In computable analysis, Weihrauch reducibility is a notion of reducibility between multi-valued functions on represented spaces that roughly captures the uniform computational strength of computational problems.”

**Sources:**

- Brattka &amp; Gherardi, Weihrauch degrees, omniscience principles and weak computability (2011)

### Church's thesis as an axiom gives synthetic proofs of Tennenbaum's theorem

**Remember:** Assuming every function ℕ → ℕ is representable in PA yields Tennenbaum's noncomputability theorem synthetically.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13225. MSC 03D75 (Abstract and axiomatic computability and recursion theory), 03B38, 03C62. arXiv math.LO. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** Church’s thesis, in the form used here, says that every function from ℕ to ℕ has a representing arithmetic formula. For each input numeral, Peano arithmetic proves that the formula holds of exactly the numeral for its output.

**Problem.** Synthetic Tennenbaum theorem: assume Church's thesis and Markov's principle. Then every model of Peano arithmetic with decidable equality, whose elements some function from ℕ lists, is the standard model.

**How the definition helps.** Under the thesis, every function on ℕ is computable in a form that PA expresses, so no external coding of computability is needed (our own). An enumeration with decidable equality tracks the model’s operations by functions on ℕ. The paper’s constructive Tennenbaum argument with Markov’s principle then gives standardness.

**Paper or page:** [An Analysis of Tennenbaum's Theorem in Constructive Type Theory](https://arxiv.org/abs/2302.14699). It says: “assuming a version of Church's thesis, which expresses that any function on natural numbers is representable by a formula in PA. This assumption provides for a conveniently abstract setup to carry out rigorous computability arguments”

**Sources:**

- [Marc Hermes and Dominik Kirst, An Analysis of Tennenbaum's Theorem in Constructive Type Theory, Logical Methods in Computer Science 20(1) (2024), arXiv:2302.14699](https://arxiv.org/abs/2302.14699)

### Possible cofinalities (pcf) unlock ZFC bounds on singular cardinal powers

**Remember:** Collecting cofinalities of reduced products ∏a/D over regular cardinals yields Shelah's ZFC bound ℵ\_ω<sup>ℵ<sub>0</sub></sup> &lt; ℵ<sub>ω<sub>4</sub></sub>.

*Makes the theorem clean to state or prove.* Rank \#8301. MSC 03E04 (Ordered sets and their cofinalities; pcf theory), 03E10. arXiv math.LO. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a progressive set a of regular cardinals (\|a\| &lt; min(a)), pcf(a) is the set of cofinalities of all ultraproducts ∏a / D over ultrafilters D on a.

**Problem.** Shelah's pcf theory proves deep ZFC theorems on singular cardinal arithmetic, notably that if ℵ\_ω is a strong limit then 2<sup>ℵ\_ω</sup> &lt; ℵ<sub>ω<sub>4</sub></sub>.

**How the definition helps.** Replacing exact cardinal exponentiation (which forcing bends wildly) with cofinalities of reduced products exposes rigid ZFC order structure (generators and scales) that traps 2<sup>ℵ\_ω</sup>. The hard work is constructing pcf generators and bounding \|pcf(a)\| (our own).

**Wikipedia:** [Pcf theory](https://en.wikipedia.org/wiki/Pcf_theory). It says: “Pcf theory is the name of a mathematical theory, introduced by Saharon Shelah (1978), that deals with the cofinality of the ultraproducts of ordered sets. It gives strong upper bounds on the cardinalities of power sets of singular cardinals, among other applications. The abbreviation "pcf" stands for "possible cofinalities".”

**Sources:**

- Shelah, Cardinal Arithmetic (1994)

### Solovay's symmetric Lévy collapse makes every set of reals measurable

**Remember:** Ordinal-real definable sets after collapsing an inaccessible yield a ZF+DC model where all real sets are measurable.

*Makes the theorem clean to state or prove.* Rank \#9401. MSC 03E35 (Consistency and independence results), 03E40, 03E25. arXiv math.LO. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Solovay model is the inner model HOD(ℝ)<sup>V\[G\]</sup> obtained after Lévy-collapsing an inaccessible cardinal κ to ω<sub>1</sub>, keeping only sets hereditarily definable from ordinals and reals.

**Problem.** Solovay proved that if ZFC + an inaccessible cardinal is consistent, then ZF + Dependent Choice is consistent with every subset of ℝ being Lebesgue measurable, having the Baire property, and having the perfect set property.

**How the definition helps.** Homogeneity of the Lévy collapse means every real parameter sees only a small intermediate collapse, so every set of reals in the symmetric submodel is coded by a Borel set modulo a single random real. The hard work is factoring the collapse cleanly at every real and applying random-real absoluteness (our own).

**Wikipedia:** [Solovay model](https://en.wikipedia.org/wiki/Solovay_model). It says: “In the mathematical field of set theory, the Solovay model is a model constructed by Robert M. Solovay in which all of the axioms of Zermelo–Fraenkel set theory (ZF) hold, exclusive of the axiom of choice, but in which all sets of real numbers are Lebesgue measurable. The construction relies on the existence of an inaccessible cardinal.”

**Sources:**

- Solovay, A model of set-theory in which every set of reals is Lebesgue measurable (1970)

### Jensen's square principle captures incompactness via coherent small clubs

**Remember:** A coherent sequence of short clubs on limit ordinals below κ<sup>+</sup> blocks stationary reflection and builds κ<sup>+-Aronszajn</sup> trees.

*Makes the theorem clean to state or prove.* Rank \#13392. MSC 03E65 (Other set-theoretic hypotheses and axioms), 03E45. arXiv math.LO. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The square principle □\_κ asserts a sequence ⟨C\_α : α &lt; κ<sup>+</sup> limit⟩ where each C\_α is club in α of order type ≤ κ and coheres on limit points: β ∈ lim(C\_α) implies C\_β = C\_α ∩ β.

**Problem.** □\_κ holds for every infinite cardinal κ in L, yields special κ<sup>+-Aronszajn</sup> trees and non-reflecting stationary sets, and fails above a supercompact cardinal.

**How the definition helps.** Coherence lets local constructions along C\_α glue cleanly at limits without ever threading into a club of full length κ<sup>+</sup>, turning fine structure into a modular combinatorial engine. The hard work is proving □\_κ in L via Jensen's fine structure and refuting it from large cardinals (our own).

**Wikipedia:** [Square principle](https://en.wikipedia.org/wiki/Square_principle). It says: “In mathematical set theory, a square principle is a combinatorial principle asserting the existence of a cohering sequence of short closed unbounded (club) sets so that no one (long) club set coheres with them all. As such they may be viewed as a kind of incompactness phenomenon. They were introduced by Ronald Jensen in his analysis of the fine structure of the constructible universe L.”

**Sources:**

- Jensen, The fine structure of the constructible hierarchy (1972)

### Mathias's criterion makes infinite subsequences of Prikry sequences generic

**Remember:** Being eventually inside every set of a normal measure characterizes Prikry genericity and passes to subsequences.

*True by definition. Confidence: medium.* Rank \#13506. MSC 03E40 (Other aspects of forcing and Boolean-valued models), 03E55. arXiv math.LO. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Let M be a ground model with a normal measure U on a cardinal κ. An increasing ω-sequence cofinal in κ is Prikry generic over M if it lies eventually in every member of U. That is, each member of U contains all but finitely many terms of the sequence.

**Problem.** Every infinite subsequence of a Prikry generic sequence is Prikry generic over the same ground model.

**How the definition helps.** This definition is a condition on tails, and an infinite subsequence inherits it (our own). The subsequence is still cofinal in κ, and it lies eventually in every set that the sequence eventually lies in (our own). The work is Mathias’s theorem that this condition is the same as genericity for Prikry forcing over M.

**Wikipedia:** [List of forcing notions](https://en.wikipedia.org/wiki/List_of_forcing_notions). It says: “change the cofinality of κ while preserving all cardinals”

**Sources:**

- [A. R. D. Mathias, On sequences generic in the sense of Prikry (1973)](https://doi.org/10.1017/S1446788700028755)

### Compact preimages make universally Baire sets closed under continuous pullback

**Remember:** Requiring Baire property in every compact Hausdorff preimage makes universal Baireness survive continuous pullbacks.

*True by definition.* Rank \#13508. MSC 03E15 (Descriptive set theory). arXiv math.LO. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A subset A of Baire space is universally Baire if every continuous preimage of it in a compact Hausdorff space has the Baire property. That is, for each compact Hausdorff K and continuous f from K to Baire space, f⁻¹(A) differs from an open set by a meager set.

**Problem.** Let g be a continuous map from Baire space to itself, and let A be universally Baire. Then the preimage of A under g is universally Baire.

**How the definition helps.** If f tests g⁻¹(A), then g ∘ f tests A, and f⁻¹(g⁻¹(A)) = (g ∘ f)⁻¹(A) has the Baire property (our own). The Feng–Magidor–Woodin theorem shows that this definition agrees with the tree formulation.

**Wikipedia:** [Universally Baire set](https://en.wikipedia.org/wiki/Universally_Baire_set). It says: “the preimage of A under f has the property of Baire in Ω.”

**Sources:**

- [Qi Feng, Menachem Magidor, and W. Hugh Woodin, Universally Baire Sets of Reals (1992)](https://doi.org/10.1007/978-1-4613-9754-0_15)

### Martin's Maximum fixes the continuum at ℵ₂

**Remember:** Requiring generic filters for all stationary-preserving posets over ℵ₁ dense sets pushes the continuum to ℵ₂.

*Makes the theorem clean to state or prove.* Rank \#13419. MSC 03E57 (Generic absoluteness and forcing axioms), 03E50, 03E35. arXiv math.LO. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** Let P be a partially ordered set. A subset D is dense if every element of P has an element of D below it. A filter is a nonempty upward-closed subset in which any two elements have a common lower bound. Martin's axiom for ℵ₁ says: if P has no uncountable set of elements, no two with a common lower bound, then for any ℵ₁ dense sets some filter meets them all. Martin's Maximum says the same for every P that preserves stationary sets: subsets of ω₁ that meet every closed unbounded subset, and that must keep this property after forcing with P. For every other P the statement fails, hence the name.

**Problem.** Theorem of Foreman, Magidor and Shelah (1988): Martin's Maximum implies that the continuum 2<sup>ℵ₀</sup> is equal to ℵ₂. They also proved that Martin's Maximum is consistent with the axioms of set theory if the existence of a supercompact cardinal is. Martin's axiom for ℵ₁ implies only that the continuum is at least ℵ₂.

**How the definition helps.** The axiom is stronger when it covers more partial orders. The lower bound needs only Martin's axiom for the finite partial functions from ω to {0, 1}: a filter that meets ℵ₁ suitable dense sets gives a function different from ℵ₁ given ones (our own). The upper bound is the work. It needs partial orders without the countable chain condition, which Martin's Maximum allows; Foreman, Magidor and Shelah prove 2<sup>ℵ₁</sup> = ℵ₂, and 2<sup>ℵ₀</sup> ≤ 2<sup>ℵ₁</sup> (our own account). Asperó and Schindler proved in 2021 that the stronger Martin's Maximum⁺⁺ implies Woodin's axiom (∗) (our own).

**Wikipedia:** [Martin's maximum](https://en.wikipedia.org/wiki/Martin%27s_maximum). It says: “MM implies that the value of the continuum is ℵ₂ and that the ideal of nonstationary sets on ω₁ is ℵ₂-saturated.”

**Sources:**

- [M. Foreman, M. Magidor and S. Shelah, Martin's maximum, saturated ideals, and non-regular ultrafilters. Part I, Ann. of Math. 127 (1988), 1–47](https://doi.org/10.2307/1971415)
- [D. Asperó and R. Schindler, Martin's Maximum⁺⁺ implies Woodin's axiom (∗), Ann. of Math. 193 (2021), 793–835](https://doi.org/10.4007/annals.2021.193.3.3)

### Woodin cardinals put measurable cardinals in every club

**Remember:** Finding for every f: δ → δ a κ &lt; δ closed under f with a j(f)(κ)-strong embedding puts measurables in every club.

*True by definition.* Rank \#13144. MSC 03E55 (Large cardinals). arXiv math.LO. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A cardinal δ is Woodin if, for every function f : δ → δ, some κ &lt; δ has two properties. First, κ is closed under f, that is, f(α) &lt; κ for every α &lt; κ. Second, κ is the critical point of an elementary embedding j : V → M, where M is transitive and contains every set of rank below j(f)(κ).

**Problem.** Let δ be a Woodin cardinal and C a club in δ, a closed unbounded subset that contains each of its limit points below δ. Then C contains a measurable cardinal.

**How the definition helps.** Let f send each β &lt; δ to the least point of C above β (our own). A κ closed under f is a limit of points of C, so κ ∈ C, and a critical point is measurable.

**Wikipedia:** [Woodin cardinal](https://en.wikipedia.org/wiki/Woodin_cardinal). It says: “preceded by a stationary set of measurable cardinals”

**Sources:**

- [Akihiro Kanamori, The Higher Infinite (2003)](https://doi.org/10.1007/978-3-540-88867-3)

### Zadeh's fuzzy extension of a map commutes with taking iterates

**Remember:** Defining the fuzzy image by supremum over fibers makes Zadeh's extension functorial under map iteration.

*True by definition.* Rank \#12722. MSC 03E72 (Theory of fuzzy sets, etc.), 37B02. arXiv math.DS. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A fuzzy set on a space gives each point a membership value in \[0, 1\]. The Zadeh extension of a map f sends a fuzzy set u to a new fuzzy set. Its value at y is the supremum of u over the preimage of y under f, or zero if that preimage is empty.

**Problem.** For a continuous map on a metric space, iterating its Zadeh extension gives the Zadeh extension of the iterated map.

**How the definition helps.** The preimage of y under f∘f is the union of the preimages under f of the points of the preimage of y under f (our own). So taking the supremum in two stages equals taking it at once (our own). The remaining work is to show that the extension keeps the fuzzy sets in the class under study.

**Paper or page:** [Topological dynamics for the endograph metric II: Extremely radical properties](https://arxiv.org/abs/2510.19337v1). It says: “the composition of f̂ with itself n times coincides with the fuzzification of fⁿ;”

**Sources:**

- [Antoni López-Martínez, Topological dynamics for the endograph metric II: Extremely radical properties, arXiv:2510.19337 (2025)](https://arxiv.org/abs/2510.19337v1)

### The Feferman–Schütte ordinal Γ<sub>0</sub> pinpoints the exact limit of predicativity

**Remember:** The least fixed point of the Veblen hierarchy Γ<sub>0</sub> marks the exact proof-theoretic ordinal of predicative analysis and ATR<sub>0</sub>.

*Makes the theorem clean to state or prove.* Rank \#12280. MSC 03F35 (Second- and higher-order arithmetic and fragments), 03F15. arXiv math.LO. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The Feferman–Schütte ordinal Γ<sub>0</sub> is the least nonzero ordinal closed under the binary Veblen function φ(α, β), equivalently the first ordinal not reachable from below by iterating Veblen fixed points.

**Problem.** Feferman and Schütte independently proved that Γ<sub>0</sub> is the supremum of all ordinals provably well-ordered in predicative ramified analysis (and is the proof-theoretic ordinal of ATR<sub>0</sub>).

**How the definition helps.** Predicative definitions can only iterate ramified comprehension along ordinals already proven well-founded, closing off autonomously right at the first ordinal closed under Veblen iteration. The hard work is matching autonomous progressions of ramified theories against cut elimination up to Γ<sub>0</sub> (our own).

**Wikipedia:** [Feferman–Schütte ordinal](https://en.wikipedia.org/wiki/Feferman%E2%80%93Sch%C3%BCtte_ordinal). It says: “In mathematics, the Feferman–Schütte ordinal (Γ0) is a large countable ordinal. It is the proof-theoretic ordinal of several mathematical theories, such as arithmetical transfinite recursion.”

**Sources:**

- Feferman, Systems of predicative analysis (1964)

### With display logic, one theorem gives cut elimination for many logics

**Remember:** Reversible structural rules isolating any substructure as a full side let Belnap's theorem eliminate cut uniformly.

*Makes the theorem clean to state or prove.* Rank \#12690. MSC 03F05 (Cut-elimination and normal-form theorems), 03F52. arXiv math.LO, cs.LO. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A sequent calculus has the display property if reversible structural rules can isolate any substructure as an entire side of a sequent. A display calculus has structural connectives and rules with this property.

**Problem.** Belnap’s cut-elimination theorem makes cut admissible in every display calculus satisfying his eight conditions.

**How the definition helps.** Displaying the cut formula gives one cut rule for all these calculi. Belnap’s theorem then reduces cut admissibility for a particular calculus to checking his conditions on its rules.

**nLab:** [display logic](https://ncatlab.org/nlab/show/display+logic). It says: “Any display logic satisfying a list of eight natural conditions automatically satisfies cut admissibility.”

**Sources:**

- [N. D. Belnap, Display logic, Journal of Philosophical Logic 11 (1982) 375–417](https://doi.org/10.1007/BF00284976)

### Proof nets forget rule order in linear logic and keep only links

**Remember:** Representing linear proofs as graphs of formula trees and axiom links quotients out irrelevant rule permutations.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12529. MSC 03F52 (Proof-theoretic aspects of linear logic and other substructural logics), 18M45. arXiv math.LO, cs.LO. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** In unit-free multiplicative linear logic, a proof structure is the formula trees of a sequent together with links that pair each atom with a dual atom. A proof net is a proof structure that comes from a cut-free sequent proof. A switching of a proof structure keeps one of the two premise edges at each par and deletes the other.

**Problem.** Permuting independent rules in a cut-free sequent proof does not change its proof net. Without the Mix rule, a proof structure is a proof net exactly when every switching gives a connected acyclic graph.

**How the definition helps.** Permuting independent rules preserves the formula trees and the links between dual atoms (our own). The Danos–Regnier correctness theorem characterizes the resulting graphs by their switchings.

**nLab:** [proof net](https://ncatlab.org/nlab/show/proof+net). It says: “can be viewed as graphical normal forms of proofs freed from 'the bureaucracy of syntax' (Girard).”

**Sources:**

- [Jean-Yves Girard, Linear logic, Theoretical Computer Science 50 (1987) 1–101](https://doi.org/10.1016/0304-3975(87)90045-4)
- [Vincent Danos, Laurent Regnier, The structure of multiplicatives, Archive for Mathematical Logic 28 (1989) 181–203](https://doi.org/10.1007/BF01622878)

### An infinite orthonormal set forces an orthomodular space to be a Hilbert space

**Remember:** Adding just an infinite orthonormal sequence to an orthomodular form forces the base division ring to be ℝ, ℂ, or ℍ.

*True by definition.* Rank \#12408. MSC 03G12 (Quantum logic), 46C05, 81P10. arXiv math.LO, quant-ph. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An orthomodular space is a Hermitian vector space over a \*-division ring in which every orthogonally closed subspace splits the space as W ⊕ W<sup>⊥</sup>.

**Problem.** Solèr's theorem proves that every orthomodular space containing an infinite orthonormal sequence must be a classical Hilbert space over ℝ, ℂ, or ℍ, completing Piron's quantum-logic reconstruction.

**How the definition helps.** Purely algebraic orthomodularity plus an infinite orthogonal basis encodes completeness and Archimedean order inside the scalar division ring without mentioning continuity or the continuum. The hard work is Solèr's delicate construction of bounded operators forcing the division ring to embed ℝ (our own).

**Wikipedia:** [Solèr's theorem](https://en.wikipedia.org/wiki/Sol%C3%A8r%27s_theorem). It says: “It states that any orthomodular form that has an infinite orthonormal set is a Hilbert space over the real numbers, complex numbers or quaternions. Originally proved by Maria Pia Solèr, the result is significant for quantum logic and the foundations of quantum mechanics.”

**Sources:**

- Solèr, Characterization of Hilbert spaces by orthomodular spaces (1995)

### Models as functors make elementary embeddings exactly natural transformations

**Remember:** Viewing first-order models as structure-preserving functors turns elementary embeddings into natural transformations.

*True by definition.* Rank \#6695. MSC 03G30 (Categorical logic, topoi), 03C07. arXiv math.LO, math.CT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** The model functor of a classical first-order model sends each formula in context to its solution set and each definable function to its interpretation. A natural transformation between two model functors gives a map on each solution set, and these maps commute with every definable function. The definable functions include the inclusions of a definable set and of its complement.

**Problem.** The natural transformations between two such model functors are exactly those induced by elementary embeddings of their models. An elementary embedding is a map of models that preserves the truth and the falsity of every formula.

**How the definition helps.** A natural transformation commutes with the inclusion of each solution set, so its map preserves each formula. It commutes with the inclusion of the complement too, so it preserves each negation and is elementary. Naturality along projections makes the maps act coordinatewise by one map on each sort (our own). Conversely, an elementary embedding preserves each definable function’s graph, so it gives a natural transformation (our own).

**nLab:** [elementary embedding](https://ncatlab.org/nlab/show/elementary+embedding). It says: “Elementary embeddings are natural transformations between these functors.”

**Sources:** none listed.

### Pretoposes are exactly the conceptually complete coherent categories

**Remember:** Completing a coherent category with disjoint sums and quotients makes model-category equivalence force equivalence.

*Makes the theorem clean to state or prove.* Rank \#12330. MSC 03G30 (Categorical logic, topoi), 18E08, 03C40. arXiv math.LO, math.CT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A coherent category is a category that interprets the logic of ∧, ∨ and ∃, with its objects as the sorts. A pretopos is a coherent category that already contains the sorts a theory can build by cases or by quotients. Exactly: it has disjoint, pullback-stable finite coproducts, and every internal equivalence relation is the kernel pair of its quotient map.

**Problem.** Conceptual completeness (Makkai–Reyes): suppose a functor of small pretoposes preserves the coherent logic and induces an equivalence of their categories of set-valued models. Then the functor is itself an equivalence.

**How the definition helps.** A coherent category and its pretopos completion have the same set-valued models, because the completion only adds coproduct and quotient sorts. So the statement fails for a coherent category that lacks some of these sorts, and a pretopos has them all. The Makkai–Reyes theorem does the real work for pretoposes. For theories, it says that an interpretation that induces an equivalence of models is a bi-interpretation once those sorts are added.

**nLab:** [conceptual completeness](https://ncatlab.org/nlab/show/conceptual+completeness). It says: “the conceptual completeness theorem can be rephrased by saying that pretoposes are conceptually complete, thus characterizing pretoposes as the conceptually complete (coherent) categories.”

**Sources:**

- [M. Makkai, G. E. Reyes, First Order Categorical Logic, Lecture Notes in Math. 611, Springer (1977)](https://doi.org/10.1007/BFb0066201)

### Equality in a hyperdoctrine is ∃ along the diagonal

**Remember:** Defining equality as the left adjoint ∃\_δ(⊤) along the diagonal δ: A → A × A derives Leibniz substitution directly.

*True by definition. Confidence: medium.* Rank \#12574. MSC 03G30 (Categorical logic, topoi), 18C10. arXiv math.LO, math.CT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A hyperdoctrine gives each object A an ordered set of predicates, and gives each map a substitution operation on predicates. Equality on A is the predicate ∃δ(⊤): here ⊤ is truth and ∃δ is left adjoint to substitution along the diagonal δ ∶ A→A×A. Equivalently, it is the least predicate on A × A that is true on the diagonal.

**Problem.** In a first-order hyperdoctrine with equality, this equality predicate gives a sound interpretation of first-order logic with equality, including reflexivity and substitution of equals.

**How the definition helps.** Being least among predicates true on the diagonal gives exactly reflexivity and substitution of equals. The unit of the adjunction gives reflexivity, and the adjunction says that a predicate true on the diagonal holds on all equal pairs. The doctrine requires these adjoints to satisfy the Beck–Chevalley condition, which keeps this stable when parameters change.

**nLab:** [first-order hyperdoctrine](https://ncatlab.org/nlab/show/first-order+hyperdoctrine). It says: “This assures that the equality predicate is well behaved in the sense that it allows a sound interpretation of first order logic with equality in the hyperdoctrine.”

**Sources:**

- [F. William Lawvere, Equality in hyperdoctrines and comprehension schema as an adjoint functor, in: Applications of Categorical Algebra, Proc. Sympos. Pure Math. 17, AMS (1970)](https://doi.org/10.1090/pspum/017/0257175)

### Program tracking makes maps ℕ → ℕ in the effective topos computable

**Remember:** Requiring morphisms of realized sets to be tracked by halting programs makes Church's thesis hold internally.

*True by definition. Confidence: medium.* Rank \#13115. MSC 03G30 (Categorical logic, topoi), 03D80. arXiv math.LO, math.CT. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** A realized set is a set in which each element has at least one realizer, a natural number that serves as its code. A map between realized sets in the effective topos is a function that some program tracks. The program halts on every realizer of each input and returns a realizer of the output.

**Problem.** Each map from the natural numbers object to itself in the effective topos gives a total computable function on ordinary natural numbers.

**How the definition helps.** In the natural numbers object, the only realizer of the number n is n itself. A tracker for a map f from this object to itself then halts on each n and returns f(n), so it computes f everywhere (our own). The work lies in the fact that maps between such realized sets are exactly the tracked functions (our own).

**nLab:** [effective topos](https://ncatlab.org/nlab/show/effective+topos). It says: “it is provable that every total function from natural numbers to natural numbers is recursive”

**Sources:**

- [J. M. E. Hyland, The effective topos, in A. S. Troelstra, D. van Dalen (eds.), The L. E. J. Brouwer Centenary Symposium, North-Holland (1982), 165–216](https://doi.org/10.1016/S0049-237X(09)70129-6)

### Hyperfinite random walks construct Brownian motion directly via Loeb measure

**Remember:** Taking standard parts of a hyperfinite ±√dt coin walk under Loeb measure builds Brownian motion cleanly.

*Makes the theorem clean to state or prove.* Rank \#12978. MSC 03H10 (Other applications of nonstandard models (economics, physics, etc.)), 60J65, 03H05. arXiv math.PR, math.LO. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** Anderson's hyperfinite random walk takes H independent fair steps of size ±1/√H over time increments 1/H (for an infinite hyperinteger H) on the internal coin-flip space equipped with uniform Loeb probability.

**Problem.** Anderson's theorem proves the standard part of this hyperfinite random walk is almost surely a standard continuous Brownian motion, and Itô stochastic integration reduces to ordinary hyperfinite Stieltjes sums.

**How the definition helps.** Because the discrete step size is literally infinitesimal, Donsker's invariance principle collapses into taking the standard part of a finite coin-toss sum on a Loeb probability space. The hard work is checking almost-sure S-continuity of sample paths via hyperfinite Doob inequalities (our own).

**Wikipedia:** [Influence of nonstandard analysis](https://en.wikipedia.org/wiki/Influence_of_nonstandard_analysis). It says: “together with Loeb measure theory allows one to define Brownian motion as a hyperfinite random walk, obviating the need for cumbersome measure-theoretic developments”

**Sources:**

- Anderson, A non-standard representation for Brownian motion and Itô integration (1976)
