### Union by size bounds depth

**Remember:** Union by size represents sets as rooted trees and merges two by hanging the smaller tree's root below the larger's, breaking ties either way.

*Rules out counterexamples.* MSC 68P05 (Data structures). arXiv cs.DS. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Union by size stores each set as a rooted tree. It unites two sets by hanging the root of the smaller tree below the root of the larger tree. On a tie, either root may go below the other.

**Problem.** Starting with n singletons, union by size keeps every depth at most ⌊log₂ n⌋. Depth counts the edges from a vertex to its root.

**How the definition helps.** A vertex gains depth only when its tree hangs below a tree at least as large, so its set at least doubles (our own explanation). After d such steps its set has at least 2ᵈ ≤ n elements, so d ≤ ⌊log₂ n⌋. Hanging the larger tree below a singleton at each merger can instead build a chain (our own example).

**Wikipedia:** [Disjoint-set data structure](https://en.wikipedia.org/wiki/Disjoint-set_data_structure). It says: “Both strategies ensure that trees do not become too deep.”

**Sources:** none listed.

### Empty transitions make regular languages closed under concatenation

**Remember:** A nondeterministic finite automaton with empty transitions can step without reading a letter, accepting if some run from start reads the whole word to an accepting state.

*True by definition.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A nondeterministic finite automaton with empty transitions may change state without reading a letter. It accepts a word if some run from its start state reads the whole word and ends in an accepting state.

**Problem.** The language formed by joining any word from one regular language to any word from another is regular.

**How the definition helps.** Take an automaton for each language and start in the first, so an empty transition can hand over where the first word ends (our own). Link each accepting state of the first to the second's start by an empty transition, and accept only in the second's accepting states (our own). Removing empty transitions preserves the accepted words, which gives an ordinary automaton (our own).

**Wikipedia:** [Nondeterministic finite automaton](https://en.wikipedia.org/wiki/Nondeterministic_finite_automaton). It says: “A transition without consuming an input symbol is called an ε-transition”

**Sources:** none listed.

### Finite state runs expose the loops in regular languages

**Remember:** A deterministic finite automaton starts at its start state, follows one arrow per letter of a word, and accepts if the final state is accepting.

*True by definition.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A deterministic finite automaton reads a word letter by letter from its start state and follows exactly one arrow for each letter. It accepts the word if the last state is accepting.

**Problem.** Every word of length at least n accepted by a deterministic finite automaton with n states splits as uvw. Here uv has length at most n, v is nonempty, and the automaton accepts uvⁱw for every i ≥ 0.

**How the definition helps.** Reading n letters visits n + 1 states, so the run repeats a state within the first n letters (our own). The letters between the two visits form a loop v, and repeating or skipping v leaves the final state unchanged (our own). The repeat lies within the first n letters, so uv has length at most n, and v is nonempty.

**Paper or page:** [Pumping Lemma for Regular Languages](https://proofwiki.org/wiki/Pumping_Lemma_for_Regular_Languages). It says: “∀ i ∈ ℕ₀: u · vⁱ · w ∈ L”

**Sources:**

- [M. O. Rabin and D. Scott, Finite Automata and Their Decision Problems (1959).](https://doi.org/10.1147/rd.32.0114)

### Paired states give regular languages union and intersection

**Remember:** The product of two deterministic finite automata on one alphabet steps state pairs from the start pair by both parts, accepting on either for union or both for intersection.

*True by definition.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The product of two deterministic finite automata over one alphabet runs both at once. Its states are pairs of states, it starts at the pair of start states, and each letter moves both parts. A pair is accepting when either part is accepting, for union, or when both are, for intersection (our own).

**Problem.** The union and intersection of two regular languages over the same alphabet are regular.

**How the definition helps.** After any word, the pair holds the state each machine reaches, by induction on the number of letters (our own). So the pair’s accepting rule gives exactly the answer for the union or the intersection (our own).

**Wikipedia:** [Deterministic finite automaton](https://en.wikipedia.org/wiki/Deterministic_finite_automaton). It says: “the union/intersection of the languages recognized by two given DFAs.”

**Sources:**

- [M. O. Rabin and D. Scott, Finite Automata and Their Decision Problems (1959).](https://doi.org/10.1147/rd.32.0114)

### Useful cycles characterize infinite regular languages

**Remember:** In a finite automaton, a useful state lies on some start-to-accepting path, and the useful subgraph keeps those states and the arrows between them.

*Rules out counterexamples. Confidence: medium.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In a finite automaton, a state is useful if some path from the start state to an accepting state passes through it. The useful subgraph keeps the useful states and the arrows between them.

**Problem.** A deterministic finite automaton over a finite alphabet accepts infinitely many words exactly when its useful subgraph contains a directed cycle.

**How the definition helps.** A cycle of useful states lies on an accepting path, so going round it again gives ever longer accepted words (our own). Without such a cycle, an accepting path visits each state at most once, so accepted words have bounded length and are finitely many (our own). Keeping only useful states removes loops that never lead to acceptance (our own).

**nLab:** [deterministic automaton](https://ncatlab.org/nlab/show/deterministic+automaton). It says: “In the usual interpretation if the automaton is in state q, and is 'given' the input σ, then it changes to being in state δ(q,σ).”

**Sources:**

- [M. O. Rabin and D. Scott, Finite Automata and Their Decision Problems (1959).](https://doi.org/10.1147/rd.32.0114)

### Mutual reachability removes cycles

**Remember:** A strongly connected component of a directed graph is a maximal mutually reachable vertex set, and condensation merges each into one vertex keeping edges between distinct components.

*True by definition.* MSC 68R10 (Graph theory (including graph drawing) in computer science). arXiv cs.DM, cs.DS. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A strongly connected component of a directed graph is a maximal set of vertices with paths both ways between any two. The condensation merges each strongly connected component into one vertex. It keeps an edge from one component to a different one when some original edge goes that way.

**Problem.** The condensation of any directed graph has no directed cycles.

**How the definition helps.** A directed cycle of components would give paths both ways between any two vertices on it (our own). Those vertices would then lie in one component, so the cycle could not pass through different components.

**Wikipedia:** [Strongly connected component](https://en.wikipedia.org/wiki/Strongly_connected_component). It says: “If each strongly connected component is contracted to a single vertex, the resulting graph is a directed acyclic graph”

**Sources:** none listed.

### Nonnegative edges settle distances

**Remember:** With nonnegative edge lengths, Dijkstra’s algorithm tracks each vertex’s tentative shortest distance from the source and repeatedly finishes the smallest unfinished one.

*Rules out counterexamples.* MSC 68R10 (Graph theory (including graph drawing) in computer science), 05C85. arXiv cs.DS. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Edge lengths in a finite directed graph are nonnegative if every length is zero or more. Dijkstra’s algorithm keeps a tentative distance for each vertex, the length of the shortest path from the source found so far. It repeatedly finishes the unfinished vertex with the smallest tentative distance.

**Problem.** With nonnegative edge lengths, the unfinished vertex with the smallest tentative distance already has its true shortest distance from the source. So Dijkstra’s algorithm can finish it permanently.

**How the definition helps.** With nonnegative lengths, every prefix of a path is at most as long as the whole path. A shorter path to the chosen vertex would leave the finished vertices at a vertex with a smaller tentative distance, against the choice (our own). With lengths s→a = 2, s→b = 3 and b→a = −2, finishing a first misses the shorter path through b (our own).

**Wikipedia:** [Dijkstra's algorithm](https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm). It says: “Dijkstra's algorithm is commonly used on graphs where the edge weights are non-negative integers or real numbers.”

**Sources:**

- [Edsger W. Dijkstra, A Note on Two Problems in Connexion with Graphs (1959)](https://doi.org/10.1007/BF01386390)

### Quorum thresholds force read-write overlap

**Remember:** A read or write quorum is a replica group whose positive vote weights reach that operation’s threshold, with read and write thresholds summing above total weight.

*Rules out counterexamples.* MSC 68M14 (Distributed systems), 68M12. arXiv cs.DC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Each replica of a data item has a fixed positive vote weight. A read quorum or a write quorum is a group of replicas whose total weight reaches the threshold of that operation. The read threshold plus the write threshold must exceed the total weight of all replicas.

**Problem.** Every read quorum intersects every write quorum. If stored versions never decrease, a read after a completed quorum write sees its version or a newer one.

**How the definition helps.** Disjoint read and write quorums would together hold at least the sum of the thresholds, which is more weight than exists. So a read quorum contains a replica from the last write and, since stored versions never decrease, sees that version or a newer one. At equality this fails: with four one-vote replicas, writing to two and reading the other two misses the write (our own example).

**Wikipedia:** [Quorum (distributed computing)](https://en.wikipedia.org/wiki/Quorum_%28distributed_computing%29). It says: “it ensures that a read quorum contains at least one site with the newest version of the data item.”

**Sources:**

- [David K. Gifford, Weighted Voting for Replicated Data (1979)](https://doi.org/10.1145/800215.806583)

### Cartesian trees encode minima

**Remember:** The Cartesian tree of an array of distinct entries is a binary tree whose in-order traversal gives the array and where each parent is smaller than its children.

*True by definition.* MSC 68P05 (Data structures). arXiv cs.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Cartesian tree of an array of distinct entries is a binary tree with one node for each entry. Its in-order traversal gives the array, and each parent is smaller than its children.

**Problem.** The minimum on an inclusive array interval is the value at the lowest common ancestor of its two endpoints. This is the deepest node that is an ancestor of both, where a node counts as its own ancestor.

**How the definition helps.** In-order traversal puts the lowest common ancestor of the two endpoints between them in the array (our own proof). Its subtree is a consecutive block of the array, so it contains the whole interval (our own proof). Each parent is smaller than its children, so that ancestor is the smallest entry of its subtree, hence of the interval. The work moves to building the tree and finding lowest common ancestors.

**Wikipedia:** [Cartesian tree](https://en.wikipedia.org/wiki/Cartesian_tree). It says: “In a Cartesian tree, this minimum value can be found at the lowest common ancestor of the leftmost and rightmost values in the subsequence.”

**Sources:**

- [Erik D. Demaine, Gad M. Landau, and Oren Weimann, On Cartesian Trees and Range Minimum Queries (2009)](https://doi.org/10.1007/978-3-642-02927-1_29)

### Light edges halve subtrees

**Remember:** In a rooted tree, each non-leaf marks one edge to a child with the largest subtree as heavy, and all its other child edges are light.

*True by definition.* MSC 68P05 (Data structures). arXiv cs.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In a rooted tree, each non-leaf node marks one child edge as heavy: the edge to a child with the largest subtree. All its other child edges are light.

**Problem.** A root-to-leaf path in an n-node tree crosses at most log₂ n light edges.

**How the definition helps.** A light child’s subtree has at most half the nodes of its parent’s subtree, since a sibling is at least as large. So each light edge on a root-to-leaf path at least halves the subtree size, and n nodes allow at most log₂ n halvings. Marking an arbitrary child could leave a long chain of light edges, each beside a single leaf (our own example).

**Wikipedia:** [Heavy-light decomposition](https://en.wikipedia.org/wiki/Heavy-light_decomposition). It says: “Therefore, on any root-to-leaf path of a tree with n nodes, there can be at most log₂ n light edges.”

**Sources:**

- [Daniel D. Sleator and Robert Endre Tarjan, A Data Structure for Dynamic Trees (1983)](https://doi.org/10.1016/0022-0000(83)90006-5)

### Path copying preserves versions

**Remember:** Path copying keeps nodes immutable with one root per version, updating by copying only the path to the changed node and sharing all off-path branches.

*True by definition.* MSC 68P05 (Data structures). arXiv cs.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Path copying keeps one root per version and never changes a node. An update copies only the nodes on the path from the root to the changed node. The copies point at the old branches off the path, which the versions share.

**Problem.** Changing one value at depth h creates h + 1 new nodes and preserves every older version. Depth counts edges from the root.

**How the definition helps.** The new root reaches the changed value through the copies, while every old root still reaches exactly its original, unchanged nodes (our own proof). The path has h ancestors plus the changed node, which gives h + 1 new nodes.

**Wikipedia:** [Persistent data structure](https://en.wikipedia.org/wiki/Persistent_data_structure). It says: “Path copying is one of the simple methods to achieve persistency in a certain data structure such as binary search trees.”

**Sources:**

- [James R. Driscoll, Neil Sarnak, Daniel D. Sleator, and Robert E. Tarjan, Making Data Structures Persistent (1989)](https://doi.org/10.1016/0022-0000(89)90034-2)

### Random priorities speed treap searches

**Remember:** A treap is a binary search tree on keys assigned independent random priorities from one continuous distribution, where each parent has higher priority than its children.

*True by definition.* MSC 68P05 (Data structures). arXiv cs.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A treap gives each key an independent random priority from one continuous distribution. It is a binary search tree on the keys in which each parent has a higher priority than its children.

**Problem.** For n distinct keys, the treap has the same distribution as a binary search tree built in uniformly random insertion order. Searching for a fixed key takes O(log(n + 1)) expected comparisons.

**How the definition helps.** The key with the highest priority is the root, exactly as if it had been inserted first, and the same rule applies on each side. So the treap is the search tree built by inserting keys in decreasing priority. Independent continuous priorities make every insertion order equally likely (our own argument). The search bound then comes from the standard analysis of a binary search tree built in random order.

**Wikipedia:** [Treap](https://en.wikipedia.org/wiki/Treap). It says: “inserting the nodes highest priority-first into a binary search tree without doing any rebalancing.”

**Sources:**

- [Raimund Seidel and Cecilia R. Aragon, Randomized Search Trees (1996)](https://doi.org/10.1007/s004539900061)

### Reduction makes decision diagrams unique

**Remember:** A reduced ordered binary decision diagram tests Boolean variables in a fixed order, keeping only reachable nodes, one terminal per output, distinct children, and unique test-child pairs.

*Rules out counterexamples.* MSC 68P05 (Data structures). arXiv cs.DS, cs.LO. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** An ordered binary decision diagram tests Boolean variables in one fixed order along every path, possibly skipping some. It is reduced when it keeps only reachable nodes and one terminal per output value used. Also, no test has two identical children, and no two nodes test the same variable with the same low and high children.

**Problem.** A Boolean function has a unique reduced decision diagram up to renaming nodes for each fixed variable order. Ordinary decision diagrams need not be unique.

**How the definition helps.** The root must test the earliest variable the function depends on, because a test with identical children is banned (our own proof). Its two branches compute functions of later variables, so induction fixes them, and the no-duplicates rule fixes how they share nodes. Without reduction, the constant true can be a terminal or a test whose both outcomes lead to true.

**Wikipedia:** [Binary decision diagram](https://en.wikipedia.org/wiki/Binary_decision_diagram). It says: “it is canonical (unique up to isomorphism) for a particular function and variable order.”

**Sources:**

- [Randal E. Bryant (1986), Graph-Based Algorithms for Boolean Function Manipulation](https://doi.org/10.1109/TC.1986.1676819)

### Binary tests certify sorting networks

**Remember:** A comparator network is a fixed sequence of comparators on wires, each routing the smaller of two wire values to one wire and the larger to the other.

*Rules out counterexamples.* MSC 68P10 (Searching and sorting), 68W10. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A comparator network is a fixed sequence of comparators on a set of wires. Each comparator sends the smaller of two wires’ values to one wire and the larger to the other.

**Problem.** A fixed comparator network sorts every input from a total order if it sorts every binary input.

**How the definition helps.** The network uses only minimum and maximum, so applying a 0-1 threshold before or after it gives the same result (our own). If some input is not sorted, the output has a larger value before a smaller one (our own proof). Send the values above the smaller one to one and the rest to zero. This binary input has an output with a one before a zero.

**Wikipedia:** [Sorting network](https://en.wikipedia.org/wiki/Sorting_network). It says: “if a sorting network can correctly sort all 2ⁿ sequences of zeros and ones, then it is also valid for arbitrary ordered inputs.”

**Sources:**

- [Kenneth E. Batcher, Sorting Networks and Their Applications (1968)](https://doi.org/10.1145/1468075.1468121)

### Canonical databases test query containment

**Remember:** A Boolean conjunctive query checks if some assignment satisfies all its facts, and its canonical database stores those facts with each variable given a distinct fresh value.

*True by definition.* MSC 68P15 (Database theory). arXiv cs.DB. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A Boolean conjunctive query Q asks whether some values of its variables make all its listed facts true in a database. The canonical database of Q stores the facts of Q, with each distinct variable replaced by its own fresh value.

**Problem.** For Boolean conjunctive queries without constants or built-in comparisons, Q implies P on every database exactly when P holds on Q’s canonical database.

**How the definition helps.** Q holds on a database exactly when its canonical database has a fact-preserving map into it (our own explanation). If P holds on Q’s canonical database, compose P’s witness with this map to get a witness for P. Conversely, Q holds on its own canonical database, so containment forces P to hold there.

**Wikipedia:** [Conjunctive query](https://en.wikipedia.org/wiki/Conjunctive_query). It says: “the query containment problem for conjunctive queries is exactly the same problem as the query evaluation problem.”

**Sources:**

- [Ashok K. Chandra and Philip M. Merlin (1977), Optimal implementation of conjunctive queries in relational data bases](https://doi.org/10.1145/800105.803397)

### Join trees make local matching sufficient

**Remember:** A join tree places one table at each vertex so the tables containing any column form a connected subtree, and rows match across an edge when agreeing on shared columns.

*Rules out counterexamples.* MSC 68P15 (Database theory). arXiv cs.DB. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A join tree places one table at each vertex so that, for every column, the tables containing it form a connected subtree. Two rows match across an edge when they agree on every shared column.

**Problem.** On a join tree, suppose each row matches some row across every incident edge. Then every row extends to a full join result, a combined row that restricts to a row of every table.

**How the definition helps.** A column shared by two tables lies in every table on the path between them, so agreement across edges gives agreement everywhere (our own proof). Start from the row and choose matching rows outward along the tree. On a cycle, the bit constraints X≠Y, Y≠Z and Z≠X match pairwise but have no common solution (our own example).

**Wikipedia:** [Yannakakis algorithm](https://en.wikipedia.org/wiki/Yannakakis_algorithm). It says: “After both sweeps, every remaining tuple participates in at least one full join result.”

**Sources:**

- [Philip A. Bernstein and Nathan Goodman (1981), Power of Natural Semijoins](https://doi.org/10.1137/0210059)

### Positive rule closure preserves answers

**Remember:** A positive Datalog program requires only present, never absent, facts in rule premises, and its answers form the smallest rule-closed input superset built by firing satisfied rules.

*Rules out counterexamples.* MSC 68P15 (Database theory). arXiv cs.DB, cs.AI. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A positive Datalog program has rules whose premises only require facts to be present, never absent. Its answers come from the smallest set of facts that contains the input and is closed under the rules. This set is reached by repeatedly adding every conclusion whose premises hold.

**Problem.** Adding input rows cannot remove any answer produced by a positive Datalog query.

**How the definition helps.** More input facts keep every rule application available, so each stage of the closure can only grow (our own proof). Induction carries the inclusion through all stages and their union. A rule with negation could report employees missing from an absence table, and adding an absence would remove a report (our own example).

**Wikipedia:** [Datalog](https://en.wikipedia.org/wiki/Datalog). It says: “adds all of the new ground atoms that can be derived from the rules of the program in a single step.”

**Sources:** none listed.

### Row swaps make joins lossless

**Remember:** On columns X, Y, Z, the multivalued dependency X ↠ Y holds when rows (x, y, z) and (x, y′, z′) imply row (x, y, z′), meaning rows agreeing on X can swap their Z values.

*Rules out counterexamples.* MSC 68P15 (Database theory). arXiv cs.DB. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Split the columns of a table into groups X, Y and Z, and treat its rows as a set. The multivalued dependency X ↠ Y holds if, whenever (x,y,z) and (x,y′,z′) are rows, so is (x,y,z′). So rows that agree on X can swap their Z values.

**Problem.** Joining the projections onto XY and XZ recovers the original table exactly when this multivalued dependency holds.

**How the definition helps.** Each row (x,y,z′) of the join comes from table rows (x,y,·) and (x,·,z′), which is exactly a swap the dependency allows (our own proof). The table’s own rows are always in the join, so the join adds nothing exactly when every swap stays in the table. The table with rows (a,b,c) and (a,d,e) lacks the join row (a,b,e) (our own counterexample).

**Wikipedia:** [Multivalued dependency](https://en.wikipedia.org/wiki/Multivalued_dependency). It says: “A multivalued dependency is a special case of a join dependency, with only two sets of values involved”

**Sources:**

- [Ronald Fagin (1977), Multivalued dependencies and a new normal form for relational databases](https://doi.org/10.1145/320557.320571)

### Determinism defeats chosen-message secrecy

**Remember:** Deterministic public-key encryption fixes one ciphertext per key and message; chosen-message secrecy caps efficient guesses on two chosen equal-length inputs at negligibly over 1/2.

*True by definition.* MSC 68P25 (Data encryption (aspects in computer science)), 94A60. arXiv cs.CR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Deterministic public-key encryption gives each public key and message one fixed ciphertext, which anyone with the public key can recompute. In the chosen-message test, an observer chooses two equal-length messages and sees the encryption of one of them. Chosen-message secrecy requires that no efficient observer guesses which one with probability more than negligibly above one half.

**Problem.** No deterministic public-key encryption with correct decryption has chosen-message secrecy.

**How the definition helps.** The observer encrypts both of its messages with the public key and compares the results with the ciphertext it was shown (our own argument). Correct decryption forces the two ciphertexts to differ, so the comparison identifies the message with certainty.

**Wikipedia:** [Deterministic encryption](https://en.wikipedia.org/wiki/Deterministic_encryption). It says: “While deterministic encryption schemes can never be semantically secure, they have some advantages over probabilistic schemes.”

**Sources:**

- [Shafi Goldwasser and Silvio Micali, Probabilistic Encryption (1984)](https://doi.org/10.1016/0022-0000(84)90070-9)

### A read-only input tape makes logarithmic space a meaningful class

**Remember:** A language is in L when a deterministic Turing machine decides length-n inputs using an uncounted read-only input tape and O(log(n+2)) work-tape cells.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 68Q15 (Complexity classes (hierarchies, relations among complexity classes, etc.)), 68Q04. arXiv cs.CC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A language is in the class L if a deterministic Turing machine decides it using O(log(n+2)) work-tape cells on inputs of length n. The machine reads the input from a separate read-only tape, and the cells of that tape are not counted.

**Problem.** Every language in L is in P, the class of languages decided in polynomial time. Without the separate read-only input tape, every machine would use at least n cells, so no bound below n could be stated.

**How the definition helps.** A machine for a language in L has polynomially many configurations, where a configuration is its state, head positions and work-tape contents (our own argument). A halting run never repeats a configuration, so the machine runs in polynomial time. Counting only the work tape is what allows a bound below n, which the input alone would exceed.

**Wikipedia:** [L (complexity)](https://en.wikipedia.org/wiki/L_%28complexity%29). It says: “Formally, the Turing machine has two tapes, one of which encodes the input and can only be read, whereas the other tape has logarithmic size but can be written as well as read.”

**Sources:** none listed.

### Short certificates prove closure of NP under Kleene star

**Remember:** A language is in NP when a polynomial-time verifier accepts a word w exactly when accompanied by a certificate of length at most p(\|w\|) for some polynomial p.

*True by definition.* MSC 68Q15 (Complexity classes (hierarchies, relations among complexity classes, etc.)). arXiv cs.CC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A language is in NP if membership has short certificates that a polynomial-time verifier can check. For some polynomial p, a word w lies in the language exactly when the verifier accepts w with a certificate of length at most p(\|w\|).

**Problem.** If L is in NP, then L\* is in NP. Here L\* contains all finite concatenations of words from L, including the empty concatenation.

**How the definition helps.** A certificate for w in L\* lists a split of w into nonempty pieces and a certificate for each piece (our own). There are at most \|w\| pieces, so the total length and checking time are polynomial in \|w\|. The verifier accepts the empty word directly.

**Wikipedia:** [NP (complexity)](https://en.wikipedia.org/wiki/NP_%28complexity%29). It says: “NP is closed under union, intersection, concatenation, Kleene star and reversal.”

**Sources:** none listed.

### One NP-complete problem decides whether P equals NP

**Remember:** A problem C is NP-complete if C is in NP and every problem in NP reduces to C by a polynomial-time map preserving instance answers.

*True by definition.* MSC 68Q17 (Computational difficulty of problems (lower bounds, completeness, difficulty of approximation, etc.)), 68Q15. arXiv cs.CC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A problem C is NP-complete if it is in NP and every problem in NP reduces to it. A reduction is a polynomial-time map that sends each instance of the problem to an instance of C with the same answer.

**Problem.** If one NP-complete problem has a polynomial-time algorithm, then every problem in NP has one. So P = NP exactly when a single NP-complete problem is in P.

**How the definition helps.** A problem’s reduction followed by a polynomial-time algorithm for C decides that problem in polynomial time, so NP ⊆ P (our own argument). Since P ⊆ NP always holds, this gives P = NP. Conversely, if P = NP, every NP-complete problem is in P, and one exists, Boolean satisfiability, by the Cook–Levin theorem.

**Wikipedia:** [NP-completeness](https://en.wikipedia.org/wiki/NP-completeness). It says: “Hence, if we could find valid solutions of some NP-complete problem quickly (when they exist), we could quickly find valid solutions for every other problem in which a given solution can be easily verified.”

**Sources:**

- [Cook, S. A. (1971). The complexity of theorem-proving procedures. Proc. 3rd ACM Symposium on Theory of Computing, 151–158.](https://doi.org/10.1145/800157.805047)

### Binary grammar rules fix the length of every nonempty derivation

**Remember:** In Chomsky normal form, every rule sends a variable to two variables or one letter, except the start variable may yield the empty word if it never appears on a right side.

*True by definition.* MSC 68Q42 (Grammars and rewriting systems), 68Q45. arXiv cs.FL. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In Chomsky normal form, every rule either splits one variable into two variables or turns one variable into one letter. Only the start variable may produce the empty word, and then it appears on no right side.

**Problem.** In Chomsky normal form, every derivation of a word of length n greater than zero takes exactly 2n − 1 rule applications.

**How the definition helps.** Each letter rule removes one variable and each split adds one (our own proof). A word of length n needs n letter rules, and going from one variable to none then needs n − 1 splits, so 2n − 1 rules in all.

**Wikipedia:** [Chomsky normal form](https://en.wikipedia.org/wiki/Chomsky_normal_form). It says: “Every grammar in Chomsky normal form is context-free, and conversely, every context-free grammar can be transformed into an equivalent one”

**Sources:**

- [Noam Chomsky. On Certain Formal Properties of Grammars. 1959.](https://doi.org/10.1016/S0019-9958(59)90362-6)

### Chomsky normal form forces repeated symbols along long derivation paths

**Remember:** A grammar is in Chomsky normal form if each rule turns one placeholder into two placeholders or one letter, except the start placeholder may yield the empty word if on no right side.

*True by definition. Confidence: medium.* MSC 68Q42 (Grammars and rewriting systems), 68Q45. arXiv cs.FL. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A grammar is in Chomsky normal form if each rule replaces a placeholder by two placeholders or by one letter. One exception is allowed: the start placeholder may produce the empty word if it occurs on no right-hand side.

**Problem.** Let a grammar in Chomsky normal form have m placeholders. In the derivation tree of any word longer than 2ᵐ⁻¹, some placeholder occurs twice along one path.

**How the definition helps.** The derivation tree of a nonempty word is binary, with one letter below each lowest placeholder. A path with no repeated placeholder has at most m placeholders, hence at most m − 1 branching steps (our own). A binary tree with that bound has at most 2ᵐ⁻¹ leaves, one per letter, so a longer word forces a repeat.

**Wikipedia:** [Pumping lemma for context-free languages](https://en.wikipedia.org/wiki/Pumping_lemma_for_context-free_languages), [Chomsky normal form](https://en.wikipedia.org/wiki/Chomsky_normal_form). It says: “If s is sufficiently long, its derivation tree w.r.t. a Chomsky normal form grammar must contain some nonterminal N twice on some tree path”

**Sources:**

- [N. Chomsky, On certain formal properties of grammars, Information and Control 2 (1959)](https://doi.org/10.1016/S0019-9958(59)90362-6)

### Context-free grammars show context-free languages admit union, concatenation and star

**Remember:** A context-free grammar has finitely many rules replacing one variable by letters and variables, and its language is all letter strings reachable step by step from its start variable.

*True by definition.* MSC 68Q42 (Grammars and rewriting systems), 68Q45. arXiv cs.FL. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A context-free grammar has finitely many rules, each replacing one variable by a string of letters and variables. A derivation starts from the start variable and applies one rule at a time. The language of the grammar is the set of letter strings that it can reach.

**Problem.** Context-free languages are closed under union, concatenation and Kleene star. The star operation takes all finite concatenations, including the empty word.

**How the definition helps.** Each rule depends only on its variable, so grammars with disjoint variables can share a new start variable without interfering (our own). Rename variables so the grammars share none, and add a fresh start variable S (our own constructions). For union use S → S₁ and S → S₂, and for concatenation use S → S₁S₂. For star use S → S₁S and S → ε, where ε is the empty word.

**Wikipedia:** [Context-free language](https://en.wikipedia.org/wiki/Context-free_language). It says: “the union of two context-free languages is always context-free.”

**Sources:** none listed.

### Leftmost expansion keeps grammar ambiguity from counting rule orders

**Remember:** A leftmost derivation always expands the leftmost remaining variable, choosing only which rule to apply, while a parse tree records each variable’s rule and ordered children.

*Rules out counterexamples.* MSC 68Q42 (Grammars and rewriting systems), 68Q45. arXiv cs.FL. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A leftmost derivation always applies its next rule to the leftmost remaining variable, so the only choice at each step is which rule to use. A parse tree records which rule expands each variable and the order of its children.

**Problem.** For a given word, the parse trees of a context-free grammar correspond one-to-one with its leftmost derivations.

**How the definition helps.** A parse tree fixes the rule at each node and the leftmost order fixes when it is applied, so each tree gives exactly one leftmost derivation (our own). Conversely, each leftmost step attaches its rule’s children to one determined node, which rebuilds a unique tree (our own). Without the order, after S → AB, expanding A or B first gives two derivations of one tree (our own).

**Wikipedia:** [Ambiguous grammar](https://en.wikipedia.org/wiki/Ambiguous_grammar). It says: “only multiple leftmost derivations (or, equivalently, multiple parse trees) indicate ambiguity.”

**Sources:** none listed.

### Productive variables make grammar emptiness decidable

**Remember:** A productive variable derives some possibly empty string of letters, found by repeatedly marking variables with a rule of only letters and marked variables on its right.

*True by definition.* MSC 68Q42 (Grammars and rewriting systems), 68Q45. arXiv cs.FL. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A variable is productive if it can derive a string of letters only, possibly empty. Marking is a procedure that marks a variable once one of its rules has a right side made only of letters and marked variables. It repeats until no new variable can be marked.

**Problem.** A context-free grammar generates a nonempty language exactly when marking reaches its start variable. This gives a decision procedure for grammar emptiness.

**How the definition helps.** Each marked variable derives a word built from the words of earlier marks, so it is productive (our own). Conversely, a derivation tree of a productive variable gives marks from its leaves upward (our own). So the start variable is marked exactly when the language is nonempty. Marking stops after at most one round per variable, so it is a decision procedure (our own).

**Wikipedia:** [Context-free language](https://en.wikipedia.org/wiki/Context-free_language). It says: “Emptiness: Given a context-free grammar A, is L(A) = ∅ ?”

**Sources:** none listed.

### Reversing grammar rules reverses context-free languages

**Remember:** The reversed grammar of a context-free grammar keeps the same variables and start variable while reversing the right side of every rule.

*True by definition. Confidence: medium.* MSC 68Q42 (Grammars and rewriting systems), 68Q45. arXiv cs.FL. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The reversed grammar of a context-free grammar keeps its variables and start variable and writes the right side of every rule backwards.

**Problem.** The reversals of the words of any context-free language form a context-free language.

**How the definition helps.** Each step with a reversed rule reverses the matching step of the original derivation, so the reversed grammar derives exactly the reversed words (our own). Reversing twice gives back the original grammar, which gives the converse inclusion (our own).

**nLab:** [context-free grammar](https://ncatlab.org/nlab/show/context-free+grammar). It says: “R ⊆ X × (X + V)⋆ is a finite set of production rules”

**Sources:** none listed.

### A finite length bound makes regular language equivalence decidable

**Remember:** The product of m- and n-state deterministic finite automata over one alphabet tracks mn state pairs, and a disagreement word ends at a pair with exactly one accepting state.

*True by definition. Confidence: medium.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The product of two deterministic finite automata over one alphabet tracks a pair of current states, one for each machine. If the machines have m and n states, the product has mn pairs. A word is a disagreement, accepted by exactly one machine, when it ends at a pair with exactly one accepting state.

**Problem.** Two deterministic automata with m and n states over one alphabet agree everywhere if they agree on all words shorter than mn.

**How the definition helps.** A shortest disagreement visits no pair twice, since cutting the loop between two visits would leave a shorter word ending at the same pair (our own). With only mn pairs, it has fewer than mn letters (our own).

**Wikipedia:** [Regular language](https://en.wikipedia.org/wiki/Regular_language). It says: “Alternatively, a regular language can be defined as a language recognised by a finite automaton.”

**Sources:**

- [M. O. Rabin and D. Scott, Finite Automata and Their Decision Problems (1959).](https://doi.org/10.1147/rd.32.0114)

### A zero threshold turns probabilities into reachability

**Remember:** A finite probabilistic automaton uses a start distribution and stochastic matrices, multiplying path probabilities so threshold zero accepts words with positive accepting-path total.

*True by definition.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finite probabilistic automaton picks its start state from a distribution, and its next state for each letter from a stochastic matrix. The probability of a path is the product of these probabilities. At threshold zero the automaton accepts a word when the accepting paths for that word have positive total probability.

**Problem.** Every language accepted at threshold zero by a finite probabilistic automaton is regular.

**How the definition helps.** A sum of finitely many path probabilities is positive exactly when one of them is, so only which probabilities are positive matters (our own proof). Keep the start states and transitions with positive probability. This gives a nondeterministic finite automaton for the same language, and its equivalence with deterministic automata gives regularity.

**Paper or page:** [On the Theory of Stochastic Automata](https://arxiv.org/abs/2103.14423v1). It says: “Each 0-stochastic language is regular.”

**Sources:**

- [Merve Nur Cakir, Mehwish Saleemi, Karl-Heinz Zimmermann. On the Theory of Stochastic Automata. 2021.](https://arxiv.org/abs/2103.14423v1)

### Binary grammar rules make context-free membership a finite search

**Remember:** A grammar is in Chomsky normal form if each rule turns one variable into two variables or one letter, except the start variable may yield the empty word if never on a right side.

*True by definition.* MSC 68Q45 (Formal languages and automata), 68Q42. arXiv cs.FL. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A grammar is in Chomsky normal form if every rule turns one variable into two variables or into one letter. The start variable may also produce the empty word, and then it never appears on a right side.

**Problem.** Whether a given word belongs to a given context-free language is decidable. For a grammar in Chomsky normal form, a finite table of the word’s substrings decides it.

**How the definition helps.** A variable derives a word of length at least 2 only by splitting it into two shorter nonempty pieces (our own). So record which variables produce each substring, starting with single letters and then trying every split of each longer substring (our own). For empty input, check the start variable’s empty rule (our own). The general theorem uses the conversion of any context-free grammar to this form (our own).

**Wikipedia:** [CYK algorithm](https://en.wikipedia.org/wiki/CYK_algorithm). It says: “The standard version of CYK operates only on context-free grammars given in Chomsky normal form (CNF).”

**Sources:**

- [D. H. Younger, Recognition and Parsing of Context-Free Languages in Time n³ (1967).](https://doi.org/10.1016/S0019-9958(67)80007-X)

### Complete deterministic automata recognize complements by swapping accepting states

**Remember:** A complete deterministic finite automaton has exactly one next state per state and letter, giving each word one run from the start state, accepting when ending in an accepting state.

*True by definition.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A complete deterministic finite automaton has exactly one next state for each state and letter. So each word has exactly one run from the start state. The automaton accepts the word when that run ends in an accepting state.

**Problem.** If a complete deterministic finite automaton accepts a language, another one with the same number of states accepts the complement of that language.

**How the definition helps.** With one run per word, the final state decides both acceptance and rejection, so swapping accepting and rejecting states reverses every verdict. A nondeterministic machine first needs determinization by sets of states, which can increase the number of states exponentially (our own).

**Wikipedia:** [Complementation of automata](https://en.wikipedia.org/wiki/Complementation_of_automata), [Regular language](https://en.wikipedia.org/wiki/Regular_language). It says: “A complete deterministic finite automation can be complemented by switching its accepting and non-accepting states while leaving its transitions and initial state unchanged.”

**Sources:**

- [M. O. Rabin, D. Scott, Finite automata and their decision problems, IBM Journal of Research and Development 3 (1959)](https://doi.org/10.1147/rd.32.0114)

### Deterministic automata keep right quotients regular even by arbitrary languages

**Remember:** The right quotient L / K consists of all prefixes u that some word v ∈ K completes to a word uv ∈ L.

*True by definition. Confidence: medium.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The right quotient L / K contains the prefixes u that some word v of K completes to a word uv of L.

**Problem.** If L is regular and K is any language over the same alphabet, then L / K is regular.

**How the definition helps.** Whether a suitable suffix v exists depends only on the state that a deterministic automaton for L reaches after reading u (our own). So keep the transitions and make accepting exactly the states from which some word of K leads to an original accepting state.

**Wikipedia:** [Regular language](https://en.wikipedia.org/wiki/Regular_language). It says: “Even more, regular languages are closed under quotients with arbitrary languages: If L is regular then L / K is regular for any K.”

**Sources:** none listed.

### Deterministic paths make regular word counts rational

**Remember:** The transition count matrix M of a deterministic finite automaton has entry Mᵢⱼ counting the letters that send state i to state j.

*True by definition.* MSC 68Q45 (Formal languages and automata), 05A15. arXiv cs.FL. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The transition count matrix M of a deterministic finite automaton has entry Mᵢⱼ equal to the number of letters sending state i to state j.

**Problem.** For every regular language, the generating function ∑ₙ≥₀ cₙzⁿ, where cₙ counts accepted words of length n, is rational.

**How the definition helps.** Each word has exactly one path, so (Mⁿ)ᵢⱼ counts the words of length n that lead from state i to state j (our own). Summing zⁿMⁿ over n ≥ 0 gives (I − zM)⁻¹, whose entries are rational functions. The generating function sums the start-row entries of this matrix over the accepting columns.

**Wikipedia:** [Regular language](https://en.wikipedia.org/wiki/Regular_language). It says: “The generating function of a language L is a rational function if L is regular.”

**Sources:** none listed.

### Deterministic stack machines make complementation possible

**Remember:** A deterministic pushdown automaton reads letters using a top-accessible stack with at most one move per situation, and the languages it accepts are deterministic context-free.

*Rules out counterexamples.* MSC 68Q45 (Formal languages and automata), 68Q42. arXiv cs.FL. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A pushdown automaton reads letters while it uses a stack, a store where only the top symbol is accessible. It is deterministic if it has at most one possible move in each situation. A language is deterministic context-free if a deterministic pushdown automaton accepts it.

**Problem.** The complement of every deterministic context-free language is deterministic context-free.

**How the definition helps.** Determinism gives each input one run, hence one verdict to flip (our own). A normal-form theorem gives an equivalent machine that reads the whole input and always decides, so swapping its verdicts recognizes the complement. Without determinism this fails (our own). The words over a, b and c not of the form aⁿbⁿcⁿ form a context-free language, but its complement is not context-free.

**Wikipedia:** [Deterministic context-free language](https://en.wikipedia.org/wiki/Deterministic_context-free_language). It says: “The set of deterministic context-free languages is closed under the following operations: complement”

**Sources:** none listed.

### Epsilon closure removes empty moves without adding states

**Remember:** The epsilon closure of a state is the set of states reachable from it by empty moves alone, including the state itself.

*True by definition.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The epsilon closure of a state is the set of states it reaches by empty moves alone, including the state itself.

**Problem.** A nondeterministic finite automaton with empty transitions has an equivalent one with the same states and no empty transitions.

**How the definition helps.** From each state, allow every letter move that starts anywhere in its closure, and make the state accepting if its closure contains an accepting state (our own). This folds each run’s empty moves into its next letter or its final check, so no new states are needed (our own). Splitting runs at letter moves proves that both machines accept the same words (our own).

**Wikipedia:** [Nondeterministic finite automaton](https://en.wikipedia.org/wiki/Nondeterministic_finite_automaton). It says: “E(q) is known as the epsilon closure”

**Sources:** none listed.

### Keeping grammar variables on one side preserves regularity

**Remember:** A strictly right-linear grammar allows only rules A → aB, A → a, and A → ε for variables A, B, letter a, and empty word ε, while strictly left-linear uses A → Ba in place of A → aB.

*Rules out counterexamples.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A strictly right-linear grammar has only rules of the forms A → aB, A → a and A → ε. Here A and B are variables, a is a letter and ε is the empty word. A strictly left-linear grammar uses A → Ba in place of A → aB.

**Problem.** Strictly right-linear grammars generate exactly the regular languages. The same holds if all rules are strictly left-linear, but not if both forms may be mixed.

**How the definition helps.** In a derivation, the only variable sits at the right end and acts as the current state of a finite automaton (our own). Reading transitions back as rules gives the converse (our own). A letter-only rule leads to a final state, an empty rule marks the state accepting, and reversing words gives the left-linear case (our own). Mixing S → aT, T → Sb and S → ε generates the words aⁿbⁿ, which form a nonregular language (our own).

**Wikipedia:** [Regular grammar](https://en.wikipedia.org/wiki/Regular_grammar). It says: “Hence, the right-regular grammars generate exactly all regular languages.”

**Sources:** none listed.

### Leftmost derivations turn grammars into stack machines

**Remember:** A leftmost derivation always expands the first remaining variable of a context-free grammar, while a pushdown automaton is a finite-state machine with a top-accessible stack.

*True by definition.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A leftmost derivation of a context-free grammar always expands the first remaining variable. A pushdown automaton is a finite-state machine with a stack, a store where only the top symbol is accessible.

**Problem.** Every context-free grammar has a nondeterministic pushdown automaton that accepts exactly the words the grammar generates.

**How the definition helps.** A leftmost derivation changes the unmatched rest of its current string only at the left end, so a stack can hold that rest (our own). The automaton starts with the start variable on its stack and guesses each rule (our own). It replaces a top variable by a rule’s right side, leftmost symbol on top, and removes a top letter that matches the input (our own). It accepts when input and stack are both empty, and every generated word has a leftmost derivation (our own).

**Wikipedia:** [Pushdown automaton](https://en.wikipedia.org/wiki/Pushdown_automaton). It says: “The derivation process of the grammar is simulated in a leftmost way.”

**Sources:**

- [N. Chomsky, Context-Free Grammars and Pushdown Storage (1962).](https://dspace.mit.edu/bitstream/handle/1721.1/53697/RLE_QPR_065_XVII.pdf)

### Matched stack operations become context-free grammar rules

**Remember:** For a pushdown automaton, a stack-equipped finite-state machine, variable \[p,A,q\] generates the inputs read by runs from p to q that remove A without touching the stack below it.

*Makes the theorem clean to state or prove.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a pushdown automaton, a finite-state machine with a stack, take one grammar variable \[p,A,q\] for all states p, q and stack symbols A. This variable generates exactly the inputs read by runs from p to q that remove A without touching the stack below it.

**Problem.** Every language accepted by a nondeterministic pushdown automaton has a context-free grammar.

**How the definition helps.** Such a run splits at the moments when the symbols that replaced A are removed one by one (our own). So each rule writes \[p,A,q\] as the letter read, if any, followed by one variable for each pushed symbol (our own). Adjacent variables share the state where one removal ends and the next begins (our own). A machine that accepts by final state is first converted to acceptance by empty stack (our own).

**Wikipedia:** [Pushdown automaton](https://en.wikipedia.org/wiki/Pushdown_automaton). It says: “one may construct a context-free grammar G such that N(M)=L(G).”

**Sources:**

- [N. Chomsky, Context-Free Grammars and Pushdown Storage (1962).](https://dspace.mit.edu/bitstream/handle/1721.1/53697/RLE_QPR_065_XVII.pdf)

### Nondeterministic automata recognize reversed regular languages by reversing transitions

**Remember:** A nondeterministic finite automaton allows multiple start states and same-letter arrows, accepting words read along a start-to-accept path.

*True by definition.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A nondeterministic finite automaton accepts a word when some path of letter-labelled arrows from a start state to an accepting state reads it. It may have several start states, and several arrows with the same letter from one state.

**Problem.** If L is regular, the language of its words written backwards is also regular.

**How the definition helps.** Reversing every arrow and swapping the start and accepting states turns each accepting path into one that reads its word backwards (our own). The result is still a nondeterministic automaton, because the definition allows several start states and several arrows per letter. Determinization, which shows that both kinds of automaton recognize the same languages, carries the remaining work (our own).

**Wikipedia:** [Regular language](https://en.wikipedia.org/wiki/Regular_language). It says: “Given a nondeterministic finite automaton to recognize L, an automaton for Lᴿ can be obtained by reversing all transitions and interchanging starting and finishing states.”

**Sources:** none listed.

### Path languages turn finite automata into regular expressions

**Remember:** With states 1 to n and 0 ≤ k ≤ n, the path language R(p,q,k) collects words read from p to q with all intermediate states in 1 to k.

*Makes the theorem clean to state or prove.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Number the states of a finite automaton 1 to n. The path language R(p,q,k) is the set of words read along paths from p to q whose intermediate states are all among 1 to k. Here 0 ≤ k ≤ n, and the restriction does not apply to the two ends of the path.

**Problem.** Every language recognized by a finite automaton can be written as a regular expression.

**How the definition helps.** A path through state k splits into an approach, any number of loops back to k, and a departure (our own). So R(p,q,k) = R(p,q,k−1) ∪ R(p,k,k−1)R(k,k,k−1)\*R(k,q,k−1), which builds each expression from earlier ones (our own). With no intermediate states, R(p,q,0) is a finite set of letters, plus the empty word when p = q (our own). The language is the union of R(s,f,n) over the start state s and all accepting states f (our own).

**Wikipedia:** [Kleene's algorithm](https://en.wikipedia.org/wiki/Kleene%27s_algorithm). It says: “going through a state" means entering and leaving it”

**Sources:**

- [S. C. Kleene, Representation of Events in Nerve Nets and Finite Automata (1956).](https://www2.fiit.stuba.sk/~kvasnicka/CognitiveScience/2.prednaska/kleene56representation%5B1%5D.pdf)

### Pushdown automata keep intersections with regular languages context-free

**Remember:** A nondeterministic pushdown automaton pairs finite control with one stack, reading 0 or 1 letter by state and top, and accepts if a full run ends in an accepting state.

*True by definition.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A nondeterministic pushdown automaton has finitely many control states and one stack. A move reads one letter or none, and depends on the state and the top stack symbol. The automaton accepts a word when some run reads the whole word and ends in an accepting state.

**Problem.** The intersection of a context-free language and a regular language is context-free.

**How the definition helps.** Only the stack is unbounded, so the finite control can also carry the state of a finite automaton (our own). Pair each pushdown state with a state of a deterministic finite automaton for the regular language, and accept when both accept (our own). The finite automaton moves on each letter read and stays still on moves that read no letter (our own). The remaining work is the theorem that pushdown automata and context-free grammars define the same languages (our own).

**Wikipedia:** [Context-free language](https://en.wikipedia.org/wiki/Context-free_language). It says: “However, if L is a context-free language and D is a regular language then both their intersection L∩D and their difference L∖D are context-free languages.”

**Sources:** none listed.

### Regular expressions make letter substitution preserve regularity

**Remember:** A string homomorphism maps each letter to a fixed, possibly empty word with h(uv) = h(u)h(v), swapping letter expressions while keeping union, concatenation, and star.

*True by definition.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A string homomorphism h replaces each letter with a fixed word, possibly empty, so it respects joining words: h(uv) = h(u)h(v). Apply it to a regular expression by replacing each letter with an expression for its word, and keep union, concatenation and star in place.

**Problem.** The image of a regular language under any string homomorphism is regular.

**How the definition helps.** Replacing letters commutes with union, concatenation and star, so induction on the expression shows that the new expression describes the image (our own). Kleene’s theorem links this proof to finite automata (our own).

**Wikipedia:** [Regular language](https://en.wikipedia.org/wiki/Regular_language). It says: “the trio operations: string homomorphism, inverse string homomorphism, and intersection with regular languages.”

**Sources:** none listed.

### Regular expressions make regular languages closed under Kleene star

**Remember:** Regular languages come from regular expressions built from the empty language and single letters using union, concatenation, and 0-or-more-word Kleene star.

*True by definition.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A language is regular when a regular expression denotes it. Regular expressions are built from the empty language and single letters by exactly three rules: union, concatenation and Kleene star. Star takes all finite concatenations of words from its operand, including the empty one.

**Problem.** Regular languages are closed under union, concatenation and Kleene star.

**How the definition helps.** The three closure rules are the three building rules, so the theorem holds by definition. For a finite automaton, star needs a construction that restarts the machine after an accepting run (our own). Kleene’s theorem shows that both definitions give the same languages.

**Wikipedia:** [Regular language](https://en.wikipedia.org/wiki/Regular_language). It says: “If A is a regular language, A\* (Kleene star) is a regular language. Due to this, the empty string language {ε} is also regular.”

**Sources:** none listed.

### Sets of reachable states make nondeterministic automata deterministic

**Remember:** The subset machine of an NFA uses sets of states, starts at the initial set, steps to the union of letter destinations, and accepts sets containing an accepting state.

*True by definition.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The subset machine of a nondeterministic finite automaton has as states the sets of original states. From a set, each letter leads to the union of the destinations of all its members. It starts at the set of initial states and accepts a set that contains an accepting state.

**Problem.** Every nondeterministic finite automaton without empty-input moves has an equivalent deterministic finite automaton.

**How the definition helps.** The union gives exactly one next set for each letter, so the subset machine is deterministic, and it is finite because there are finitely many subsets (our own proof). By induction on the input, the set reached after each prefix is exactly the set of states the original machine can reach. So the two machines accept the same words.

**Wikipedia:** [Powerset construction](https://en.wikipedia.org/wiki/Powerset_construction). It says: “In contrast, to simulate an NFA, one needs to keep track of a set of states: all of the states that the automaton could reach after seeing the same prefix of the input”

**Sources:** none listed.

### The Nerode relation makes regularity a finite-index condition

**Remember:** Two strings x and y are Nerode equivalent for a language L when for every ending z, xz ∈ L exactly when yz ∈ L.

*True by definition.* MSC 68Q45 (Formal languages and automata), 68Q70. arXiv cs.FL. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Two strings x and y are Nerode equivalent for a language L when no ending tells them apart. That is, for every string z, xz is in L exactly when yz is in L.

**Problem.** A language L is regular exactly when the Nerode relation has finitely many classes. The number of classes is then the number of states of the minimal deterministic automaton, which is unique up to isomorphism.

**How the definition helps.** Equivalence survives adding a letter, so the classes form an automaton (our own argument). In it, reading a letter c sends the class \[x\] to \[xc\], and the classes inside L accept. Any deterministic automaton for L sends inequivalent strings to different states, so it has at least as many states as classes (our own). In a minimal automaton, sending each state to the class of strings reaching it is an isomorphism onto the class automaton, which gives uniqueness.

**Wikipedia:** [Myhill–Nerode theorem](https://en.wikipedia.org/wiki/Myhill%E2%80%93Nerode_theorem). It says: “The Myhill–Nerode theorem shows that finiteness is necessary and sufficient for language regularity.”

**Sources:**

- [A. Nerode, Linear automaton transformations, Proceedings of the American Mathematical Society 9 (1958) 541–544](https://doi.org/10.1090/S0002-9939-1958-0135681-9)

### The semantic Brzozowski derivative makes derivatives along words compose

**Remember:** The derivative of a language L after a word u is the set of all words w such that uw ∈ L.

*True by definition.* MSC 68Q45 (Formal languages and automata), 68Q70. arXiv cs.FL. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The derivative of a language L after a word u is the set of words w such that uw is in L.

**Problem.** The derivative of L after uv equals the derivative after v of the derivative after u.

**How the definition helps.** Applying the definition twice, both sides contain w exactly when uvw lies in L. The real work lies in the syntax rules for derivatives of expressions, which must be proved to compute this semantic derivative.

**Wikipedia:** [Brzozowski derivative](https://en.wikipedia.org/wiki/Brzozowski_derivative). It says: “The derivative with respect to an arbitrary string reduces to successive derivatives over the symbols of that string”

**Sources:**

- [Janusz A. Brzozowski, Derivatives of Regular Expressions](https://doi.org/10.1145/321239.321249)

### Useful binary grammar rules make language finiteness decidable

**Remember:** Binary form uses two-variable, letter, or unreferenced-start empty rules; useful variables appear in start-to-word derivations, and useful A → BC or A → CB rules add A → B.

*Rules out counterexamples.* MSC 68Q45 (Formal languages and automata), 68Q42. arXiv cs.FL. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** In binary form, each rule gives two variables or one letter, and a start variable on no right side may also give the empty word. A variable is useful if it occurs in some derivation of a word of letters from the start variable. The useful graph has an arrow A → B when a rule A → BC or A → CB has only useful variables.

**Problem.** A context-free grammar in binary form generates infinitely many words exactly when its useful graph contains a directed cycle.

**How the definition helps.** Each trip around a cycle adds a side branch that produces a nonempty word, so the cycle gives longer and longer words (our own). Without a cycle, successful derivation trees have bounded depth, so only finitely many words occur (our own). Without the restrictions, S → S and S → a give a cycle but only one word (our own).

**Wikipedia:** [Context-free language](https://en.wikipedia.org/wiki/Context-free_language). It says: “It is decidable whether such a language is finite”

**Sources:** none listed.

### The least submonoid definition gives induction for word repetition

**Remember:** The star of a language L is the smallest set containing L and the empty word, closed under joining words.

*True by definition.* MSC 68Q70 (Algebraic theory of languages and automata), 68Q45. arXiv cs.FL. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The star of a language L is the smallest set containing L and the empty word that is closed under joining words end to end.

**Problem.** If a property holds for the empty word and every word in L and survives concatenation, it holds throughout the star of L.

**How the definition helps.** The words with the property form a set that contains L and the empty word and is closed under joining (our own). The star of L is the smallest such set, so it lies inside this set. The remaining work is to prove that this smallest set consists of all finite concatenations of words from L (our own).

**nLab:** [regular language](https://ncatlab.org/nlab/show/regular+language). It says: “is the smallest submonoid of V∗ that contains L(R).”

**Sources:** none listed.

### Disjoint blocks reverse independently

**Remember:** A block cellular automaton partitions any finite-alphabet grid into disjoint same-shape finite blocks each step, updating each independently by one block rule.

*True by definition.* MSC 68Q80 (Cellular automata (computational aspects)). arXiv nlin.CG. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A block cellular automaton cuts the grid at each step into disjoint finite blocks of one shape. It updates every block by the same map on block states, the block rule, independently of all other blocks. Every assignment of states from a finite alphabet to the cells is an allowed configuration.

**Problem.** Each step is invertible exactly when the block rule is a permutation. The inverse of a schedule of steps uses the inverse rules in reverse order.

**How the definition helps.** Each cell lies in exactly one block at each step, so a block rule that is a permutation can be undone block by block. If two block states had the same image, changing just that block would give two configurations with the same successor (our own). Undoing a schedule of steps applies the inverse rules in reverse order (our own).

**Wikipedia:** [Block cellular automaton](https://en.wikipedia.org/wiki/Block_cellular_automaton). It says: “As long as the rule for evolving each block is reversible, the entire automaton will also be.”

**Sources:**

- [Norman Margolus (1984), Physics-like models of computation](https://doi.org/10.1016/0167-2789(84)90252-5)

### Shift polynomials generate Rule 90 patterns

**Remember:** Rule 90 sets each bit on ℤ to its neighbors' mod-2 sum, and the shift polynomial ∑<sub>i∈ℤ</sub> bᵢxⁱ over the two-element field encodes finitely many live bits.

*True by definition.* MSC 68Q80 (Cellular automata (computational aspects)). arXiv nlin.CG. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Rule 90 replaces each bit on the integer line by the sum modulo two of its two neighbors. The shift polynomial of a configuration with finitely many live cells is ∑ᵢ bᵢxⁱ, where bᵢ is the bit at cell i. Its coefficients lie in the two-element field, and negative powers of x are allowed.

**Problem.** Start with only the origin live. At time t, every second cell from −t to t gives the parity of the corresponding entry in row t of Pascal’s triangle.

**How the definition helps.** Multiplying by x or by x⁻¹ shifts every bit one place, so one step of Rule 90 is multiplication by x + x⁻¹. So t steps from the origin give (x + x⁻¹)ᵗ (our own proof). By the binomial theorem, its coefficients are row t of Pascal’s triangle modulo two (our own proof). Its exponents run from −t to t in steps of two, so the cells between them are zero.

**Wikipedia:** [Rule 90](https://en.wikipedia.org/wiki/Rule_90). It says: “The diagram has a 1 wherever Pascal's triangle has an odd number, and a 0 wherever Pascal's triangle has an even number.”

**Sources:**

- [Olivier Martin, Andrew M. Odlyzko, and Stephen Wolfram (1984), Algebraic properties of cellular automata](https://doi.org/10.1007/BF01223745)

### Real time excludes stale reads

**Remember:** A completed register history is linearizable if one total order respects finished-before-started order and makes each read match the latest prior write or initial value.

*Rules out counterexamples.* MSC 68Q85 (Models and methods for concurrent and distributed computing (process algebras, bisimulation, transition nets, etc.)). arXiv cs.DC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A history of completed register operations is linearizable when the operations fit in one sequential order that keeps real time and gives every observed result. Keeping real time means that an operation that finishes before another starts comes first. Giving every observed result means that each read returns the latest earlier write, or the initial value.

**Problem.** In a linearizable register, a read that starts after a write completes cannot return the older value if there is no other write.

**How the definition helps.** Real time forces the read after the write in the sequential order, so the read returns the new value (our own). For example, if one process finishes writing 1 and another then reads the initial 0, no valid order exists (our own). Sequential consistency, which drops the real-time rule, allows that result by placing the read first.

**Wikipedia:** [Linearizability](https://en.wikipedia.org/wiki/Linearizability), [Sequential consistency](https://en.wikipedia.org/wiki/Sequential_consistency). It says: “If an operation op₁ completes (gets a response) before op₂ begins (invokes), then op₁ precedes op₂ in σ.”

**Sources:**

- [Maurice P. Herlihy and Jeannette M. Wing, Linearizability: A Correctness Condition for Concurrent Objects (1990)](https://doi.org/10.1145/78969.78972)

### Boundary relations stack strips

**Remember:** For unrotated colored-edge tiles matching neighbors, the row relation links bottom a to top b of a doubly infinite row, and composition relates a to c via a R b and b S c.

*True by definition.* MSC 68R05 (Combinatorics in computer science), 05B45. arXiv cs.DM. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Take square tiles with colored edges that may not be rotated, where touching edges must match. The row relation relates color sequences a and b when some valid doubly infinite row of tiles has bottom boundary a and top boundary b. The composition of two relations R and S relates a to c when R relates a to some b and S relates b to c.

**Problem.** The nth power of the row relation describes the strips of height n. It relates a to b exactly when some valid strip of height n has bottom boundary a and top boundary b.

**How the definition helps.** Two strips stack exactly when the top of one equals the bottom of the other, so composition records stacking without the interior tiles (our own argument). Conversely, cutting a strip of height n after its first row supplies the middle sequence. Induction on n then gives the claim.

**Paper or page:** [The domino problem is decidable for robust tilesets](https://arxiv.org/abs/2402.04438v1). It says: “there exists a valid tiling by τ of ℤ × \[0;n−1\] the horizontal strip of height n.”

**Sources:**

- [Nathalie Aubrun, Manon Blanc, Olivier Bournez, The domino problem is decidable for robust tilesets, arXiv:2402.04438v1](https://arxiv.org/abs/2402.04438v1)

### Augmenting paths test maximum matchings

**Remember:** For a matching of disjoint edges, an augmenting path is a distinct-vertex path between two unmatched vertices alternating outside and inside the matching.

*Makes the theorem clean to state or prove.* MSC 68R10 (Graph theory (including graph drawing) in computer science). arXiv cs.DM, cs.DS. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A matching in a finite undirected graph is a set of edges with no shared endpoints. An augmenting path for a matching is a path with distinct vertices that joins two unmatched vertices. Its edges alternate between edges outside the matching and edges inside it.

**Problem.** A matching has maximum size exactly when it has no augmenting path.

**How the definition helps.** Swapping matching and non-matching edges along an augmenting path gives one more edge, so a maximum matching has no such path (our own argument). Conversely, if a larger matching M′ exists, the edges in exactly one of M and M′ form alternating paths and even cycles. Some path has more edges of M′ than of M, and it is an augmenting path for M.

**Wikipedia:** [Berge's theorem](https://en.wikipedia.org/wiki/Berge%27s_theorem). It says: “D consists of paths and even cycles”

**Sources:** none listed.

### Layered walks test divisibility

**Remember:** In a finite strongly connected digraph with a cycle, the period is the cycle-length gcd, and the k-layer graph copies vertices to (v,i) mod k with edges (u,i)→(v,i+1).

*Makes the theorem clean to state or prove.* MSC 68R10 (Graph theory (including graph drawing) in computer science), 05C20. arXiv cs.DM, cs.DS. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** In a finite strongly connected directed graph with a cycle, the period is the greatest common divisor of the cycle lengths. The k-layer graph has a copy (v,i) of each vertex v for each residue i modulo k. Each arrow u→v becomes arrows (u,i)→(v,i+1), so the layer reached records a walk’s length modulo k.

**Problem.** Let k be a positive integer at most the number of vertices. The period is divisible by k exactly when copy zero of a fixed vertex reaches no other copy of that vertex.

**How the definition helps.** Reaching (v,i) from (v,0) means a closed walk at v of length i modulo k, so the condition says that k divides every closed walk length at v (our own). If k divides every cycle length, it divides each closed walk, which splits into cycles. Otherwise, a closed walk through an offending cycle, taken with and without one extra lap, gives two lengths that k cannot both divide.

**Paper or page:** [The complexity of computing the period and the exponent of a digraph](https://arxiv.org/abs/2408.05762v2). It says: “k divides the period of G if and only if there is no undirected path”

**Sources:**

- [Stefan Kiefer, Andrew Ryzhikov, The complexity of computing the period and the exponent of a digraph, arXiv:2408.05762v2](https://arxiv.org/abs/2408.05762v2)

### Reweighting preserves shortest paths

**Remember:** A vertex potential h on a weighted finite digraph reweights each edge weight w(u,v) to w(u,v) + h(u) − h(v).

*True by definition.* MSC 68R10 (Graph theory (including graph drawing) in computer science), 05C85. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A potential on a finite directed graph with edge weights gives each vertex v a number h(v). Reweighting by h changes each edge weight w(u,v) to w(u,v) + h(u) − h(v).

**Problem.** Reweighting preserves the shortest paths between any fixed pair of vertices. If no cycle has negative weight, some potential makes every edge weight nonnegative.

**How the definition helps.** Along any path the inner potentials cancel, so every path between two fixed vertices changes by the same amount h(start) − h(end) (our own). So the shortest paths stay shortest. For the second claim, add a source with zero-weight edges to all vertices, and let h be the distances from it. These distances exist because no cycle is negative, and h(v) ≤ h(u) + w(u,v) makes every new weight nonnegative.

**Wikipedia:** [Johnson's algorithm](https://en.wikipedia.org/wiki/Johnson%27s_algorithm). It says: “It works by using the Bellman–Ford algorithm to compute a transformation of the input graph that removes all negative weights”

**Sources:**

- [Donald B. Johnson, Efficient Algorithms for Shortest Paths in Sparse Networks (1977)](https://doi.org/10.1145/321992.321993)

### Twin classes replace sets with counts

**Remember:** In a finite simple graph, twins share neighbors outside their pair, a pattern marks the indexed sets holding a vertex, and counts tally each pattern per maximal twin class.

*True by definition. Confidence: medium.* MSC 68R10 (Graph theory (including graph drawing) in computer science), 05C85. arXiv cs.DM, cs.DS. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In a finite simple undirected graph, two vertices are twins if they have the same neighbors outside the pair. For an indexed list of vertex sets, the pattern of a vertex is the set of indices of the sets that contain it. The counts of the list record how many vertices of each pattern lie in each twin class, a maximal set of pairwise twins.

**Problem.** Two lists of vertex sets with the same counts differ only by a relabeling that preserves adjacency. Any property of the sets that ignores vertex names therefore agrees for both lists.

**How the definition helps.** Equal counts let us pair the vertices of each pattern inside each twin class (our own proof). Swapping two twins preserves every edge, so this pairing is a relabeling that preserves adjacency and carries each set to its partner. Any property that ignores vertex names therefore agrees for both lists.

**Paper or page:** [Simplified Algorithmic Metatheorems Beyond MSO: Treewidth and Neighborhood Diversity](https://arxiv.org/abs/1703.00544v5). It says: “Then either each realization μ of σ satisfies φ or no realization of σ satisfies φ.”

**Sources:**

- [Simplified Algorithmic Metatheorems Beyond MSO: Treewidth and Neighborhood Diversity](https://arxiv.org/abs/1703.00544v5)

### Mechanical Sturmian words are balanced because their block sums telescope

**Remember:** A Sturmian word is the binary sequence with nth letter ⌊(n+1)θ + x⌋ − ⌊nθ + x⌋, or the same with ceilings, for irrational θ ∈ (0, 1) and real x.

*True by definition. Confidence: medium.* MSC 68R15 (Combinatorics on words), 37B10. arXiv math.CO, math.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Sturmian word is the binary sequence with nth letter ⌊(n+1)θ+x⌋ − ⌊nθ+x⌋, or the same with ceilings. Here θ is irrational in (0, 1) and x is real.

**Problem.** Every Sturmian word is balanced, meaning that any two blocks of equal length differ in their counts of ones by at most one. The frequency of ones is θ.

**How the definition helps.** The number of ones in a block telescopes: the block of length n starting at m has ⌊(m+n)θ+x⌋ − ⌊mθ+x⌋ ones (our own argument). This number is ⌊nθ⌋ or ⌈nθ⌉, and likewise for ceilings, so any two blocks of length n differ by at most one in their counts. Dividing the count in the first n letters by n gives θ in the limit.

**Wikipedia:** [Sturmian word](https://en.wikipedia.org/wiki/Sturmian_word). It says: “The sequence w is Sturmian if it is the difference of non-homogeneous Beatty sequences, that is, for some x∈\[0,1) and some irrational θ∈(0,1)”

**Sources:**

- [M. Morse, G. A. Hedlund, Symbolic dynamics II. Sturmian trajectories, Amer. J. Math. 62 (1940) 1–42](https://doi.org/10.2307/2371431)

### Consistent heuristics prevent reopening

**Remember:** A remaining-cost heuristic h is consistent when h(goal) = 0 and h(u) ≤ c(u,v) + h(v) on every edge u→v, while A\* expands a vertex minimizing known cost plus h.

*Rules out counterexamples.* MSC 68T20 (Problem solving in the context of artificial intelligence (heuristics, search strategies, etc.)). arXiv cs.AI. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A heuristic h estimates the remaining cost from each vertex to the goal. It is consistent when h(goal) = 0 and h(u) ≤ c(u,v) + h(v) for every edge u→v of cost c(u,v). A\* always expands a vertex that minimizes its known path cost plus h.

**Problem.** On a finite graph with nonnegative edge costs, A\* with a consistent heuristic finds a cheapest path to each vertex by its first expansion.

**How the definition helps.** Consistency makes every reweighted edge cost c(u,v) + h(v) − h(u) nonnegative. Path costs then change by a telescoping constant, so A\* expands vertices in the order of Dijkstra’s algorithm and inherits its correctness. Without consistency it fails on S→A, S→B, B→A and A→G with costs 3, 1, 1 and 3 (our own). With h(B) = 4 and all other estimates zero, A\* expands A at cost 3 before it finds cost 2.

**Wikipedia:** [Consistent heuristic](https://en.wikipedia.org/wiki/Consistent_heuristic). It says: “then A\* is equivalent to best-first search on that graph using Dijkstra's algorithm.”

**Sources:**

- [Peter E. Hart, Nils J. Nilsson, and Bertram Raphael (1968), A Formal Basis for the Heuristic Determination of Minimum Cost Paths](https://doi.org/10.1109/TSSC.1968.300136)

### Stable models reject circular support

**Remember:** In a finite variable-free single-head logic program, I is a stable model when it is the least set closed under the reduct dropping “not a” rules for a ∈ I and erasing other negations.

*Rules out counterexamples.* MSC 68T27 (Logic in artificial intelligence), 68T30. arXiv cs.AI. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** Take a finite logic program without variables, with one atom in each rule head, and a guessed set I of true atoms. The reduct deletes every rule that has a negated premise “not a” with a in I, and erases the remaining negated premises. I is a stable model when it equals the least set of atoms closed under the rules of the reduct.

**Problem.** Each atom in a stable model has a finite derivation by rules of the reduct. A cycle of rules cannot establish its own atoms without an outside derivation.

**How the definition helps.** The least closed set is built by adding only atoms whose premises already hold, so every atom gets a finite derivation (our own explanation). A cycle with no outside seed never fires. The program “p if p” has {p} as an ordinary model, but its only stable model is empty (our own example).

**Wikipedia:** [Stable model semantics](https://en.wikipedia.org/wiki/Stable_model_semantics). It says: “We say that I is a stable model of P if I is the stable model of the reduct of P relative to I.”

**Sources:** none listed.

### Moral graphs make blankets symmetric

**Remember:** In a Bayesian network, a graphical Markov blanket is a vertex's parents, children, and co-parents, while the moral graph links common-child parents and drops directions.

*True by definition.* MSC 68T37 (Reasoning under uncertainty in the context of artificial intelligence). arXiv cs.AI. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In a Bayesian network, the graphical Markov blanket of a vertex is its parents, its children and its children’s other parents. The moral graph joins each pair of parents of a common child and then forgets all edge directions.

**Problem.** In a Bayesian network, one node belongs to another node’s graphical Markov blanket exactly when the reverse holds.

**How the definition helps.** The blanket of a vertex is exactly its set of neighbors in the moral graph. Original arrows give the parents and children, and the added edges give the other parents of each child. Being neighbors in an undirected graph is symmetric, so blanket membership is symmetric (our own proof).

**Paper or page:** [Markov Blanket Discovery using Minimum Message Length](https://arxiv.org/abs/2107.08140). It says: “For any two distinct variables Xᵢ, Xⱼ ∈ X: Xⱼ ∈ MBᵢ ⇔ Xᵢ ∈ MBⱼ.”

**Sources:**

- [Markov Blanket Discovery using Minimum Message Length](https://arxiv.org/abs/2107.08140)

### Coefficients test higher-order monotonicity

**Remember:** With k ≥ 1, k+1 distinct-x planar points are positive if a k-times differentiable fit has kth derivative ≥ 0 on their span, with a unique degree ≤ k interpolating polynomial.

*True by definition. Confidence: medium.* MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)), 52C35. arXiv cs.CG. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Take k+1 points in the plane with distinct horizontal coordinates, where k ≥ 1. The points are positive if some k-times differentiable function through them has a nonnegative kth derivative on the interval they span. Their interpolating polynomial is the unique polynomial of degree at most k through them.

**Problem.** The points are positive exactly when the coefficient of xᵏ in their interpolating polynomial is nonnegative. Likewise, some function through them has a nonpositive kth derivative everywhere exactly when that coefficient is nonpositive.

**How the definition helps.** The kth derivative of the interpolating polynomial P is the constant k! times its xᵏ coefficient. So a nonnegative coefficient makes P a witness (our own proof). For any witness f, f − P vanishes at k+1 points, so repeated Rolle’s theorem gives a point where P⁽ᵏ⁾ = f⁽ᵏ⁾ ≥ 0. Reversing all signs gives the nonpositive case.

**Paper or page:** [Higher-order Erdos--Szekeres theorems](https://arxiv.org/abs/1111.3824v3). It says: “and it equals f⁽ᵏ⁾(x)/k! (which is a constant function).”

**Sources:**

- [Marek Elias, Jiri Matousek, Higher-order Erdos–Szekeres theorems, arXiv:1111.3824v3](https://arxiv.org/abs/1111.3824v3)

### Difference sets turn clearance into distance

**Remember:** The difference set of shapes A and B consists of all vectors a − b with a ∈ A and b ∈ B, each having length equal to the distance from a to b.

*True by definition.* MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)), 52B55. arXiv cs.CG, cs.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The difference set of two shapes A and B is the set of all vectors a − b with a in A and b in B. The length of each such vector is the distance between one point of A and one point of B.

**Problem.** For two nonempty compact shapes, their minimum distance is the distance from the origin to their difference set. Zero distance means the shapes intersect.

**How the definition helps.** So the shortest difference vector gives the minimum distance (our own proof). For compact shapes the difference set is compact, so this minimum is attained. It is zero exactly when some a equals some b, that is, when the shapes meet.

**Wikipedia:** [Gilbert–Johnson–Keerthi distance algorithm](https://en.wikipedia.org/wiki/Gilbert%E2%80%93Johnson%E2%80%93Keerthi_distance_algorithm). It says: “the configuration space obstacle (CSO) of two convex shapes, more commonly known as the Minkowski difference.”

**Sources:**

- [Elmer G. Gilbert, Daniel W. Johnson, and S. Sathiya Keerthi (1988), A fast procedure for computing the distance between complex objects in three-dimensional space](https://doi.org/10.1109/56.2083)

### Half edges encode rotation around vertices

**Remember:** For an oriented mesh with two faces per edge and one ring per vertex, a half-edge structure splits edges into opposite face half edges storing reverse twin and next face-loop edge.

*True by definition. Confidence: medium.* MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)), 68P05. arXiv cs.GR, cs.CG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Take a consistently oriented polygon mesh where every edge borders two faces and every vertex has a single ring of faces around it. A half-edge structure splits each edge into two opposite half edges, one for each face. Each half edge stores its twin, the reverse half edge, and its next, the following half edge around its face.

**Problem.** From any outgoing half edge at a vertex, repeatedly taking the twin and then its next visits every outgoing half edge there before returning.

**How the definition helps.** The twin of a half edge leaving a vertex ends there, and the twin’s next leaves the vertex along the neighboring face (our own proof). So each twin-then-next step moves one face around the ring. A single ring gives one cycle through every outgoing half edge.

**Wikipedia:** [Doubly connected edge list](https://en.wikipedia.org/wiki/Doubly_connected_edge_list). It says: “A half-edge has a pointer to the next half-edge and previous half-edge of the same face.”

**Sources:** none listed.

### Lower envelopes give power diagrams

**Remember:** Given finitely many centers c with real weights w, a center's power at x is \|x − c\|² − w, and its power cell holds all points where its power is smallest, ties included.

*True by definition.* MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)). arXiv cs.CG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Give each of finitely many centers c in Euclidean space a real weight w. The power of a center at a point x is \|x − c\|² − w, which equals x·x − 2c·x + c·c − w. The power cell of a center is the set of points where its power is the smallest, ties included.

**Problem.** There is one affine function for each center, and each power cell is the set where its center’s function is the smallest. An affine function is a linear function plus a constant.

**How the definition helps.** Every center’s power contains the same term x·x, so dropping it changes no comparison and no tie (our own). What remains for center c is the affine function c·c − 2c·x − w, so its minimizing region is exactly the power cell.

**Wikipedia:** [Power diagram](https://en.wikipedia.org/wiki/Power_diagram). It says: “The power diagram of n spheres in d dimensions is combinatorially equivalent to the intersection of a set of n upward-facing halfspaces”

**Sources:**

- [Franz Aurenhammer, Power Diagrams: Properties, Algorithms and Applications (1987)](https://doi.org/10.1137/0216006)

### Minimum trees need empty disks

**Remember:** In the Gabriel graph of a finite planar point set, p and q are adjacent exactly when the closed disk of diameter pq holds no third point.

*Rules out counterexamples.* MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)). arXiv cs.CG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Gabriel graph of a finite planar point set joins p and q exactly when the closed disk with diameter pq contains no third point.

**Problem.** A Euclidean minimum spanning tree connects all the points with minimum total edge length. Every edge of every such tree belongs to the Gabriel graph.

**How the definition helps.** A third point r in the closed disk with diameter pq is strictly closer to both p and q than they are to each other. If a minimum tree had such an edge, delete it and join r to the end of pq in the other component (our own proof). The new edge is shorter than pq, so the tree gets shorter, which contradicts minimality.

**Wikipedia:** [Gabriel graph](https://en.wikipedia.org/wiki/Gabriel_graph), [Euclidean minimum spanning tree](https://en.wikipedia.org/wiki/Euclidean_minimum_spanning_tree). It says: “The Gabriel graph contains, as subgraphs, the Euclidean minimum spanning tree, the relative neighborhood graph, and the nearest neighbor graph.”

**Sources:**

- [K. Ruben Gabriel and Robert R. Sokal, A New Statistical Approach to Geographic Variation Analysis (1969)](https://doi.org/10.2307/2412323)

### Minkowski optimization queries add

**Remember:** The Minkowski sum of nonempty polytopes P₁,…,Pᵣ in one space is all sums p₁+⋯+pᵣ with pᵢ ∈ Pᵢ, over which any linear f splits additively.

*True by definition.* MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)), 52B55. arXiv cs.CG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Minkowski sum of nonempty polytopes P₁,…,Pᵣ in one vector space is the set of all sums p₁+⋯+pᵣ with each pᵢ in Pᵢ. A linear function f splits over such a sum: f(p₁+⋯+pᵣ) = f(p₁)+⋯+f(pᵣ).

**Problem.** One optimization query on a Minkowski sum, which asks for a point maximizing a linear function, needs only one query per summand, followed by addition.

**How the definition helps.** Each term can be maximized on its own summand, so the sum of the maximizing points maximizes f on the whole sum (our own argument). No list of the vertices of the sum is needed.

**Paper or page:** [Efficient edge-skeleton computation for polytopes defined by oracles](https://arxiv.org/abs/1412.3987v1). It says: “If P₁, …, Pᵣ ⊂ ℝᵈ are given by optimization oracles, then we compute an optimization oracle”

**Sources:**

- [Ioannis Z. Emiris, Vissarion Fisikopoulos, Bernd Gärtner, Efficient edge-skeleton computation for polytopes defined by oracles, arXiv:1412.3987v1](https://arxiv.org/abs/1412.3987v1)

### Plane equations transform normals

**Remember:** A normal covector is a nonzero linear functional vanishing on a plane's tangents via nᵀv = 0, and an invertible map A gives a transported plane holding at Av just when nᵀv = 0.

*True by definition.* MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)). arXiv cs.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A normal covector to a plane is a nonzero linear functional that is zero on every tangent vector of the plane. Its coefficient column n gives the plane equation nᵀv = 0. An invertible linear map A transports the plane, and the new equation must hold at Av exactly when the old one holds at v.

**Problem.** When an invertible linear map A transports a plane, the coefficient column of the new plane equation is (A⁻¹)ᵀn. So normals transform by the inverse transpose of A.

**How the definition helps.** A transformed tangent vector w comes from A⁻¹w, so the new equation is nᵀA⁻¹w = 0 (our own derivation). Its coefficient column is (A⁻¹)ᵀn.

**Wikipedia:** [Normal (geometry)](https://en.wikipedia.org/wiki/Normal_%28geometry%29). It says: “Therefore, one should use the inverse transpose of the linear transformation when transforming surface normals.”

**Sources:** none listed.

### Turn signs order rays

**Remember:** For labelled planar points with no three collinear, order type records each triple's turn direction, and hull vertices are corners of their smallest convex superset.

*Rules out counterexamples.* MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)), 52C35. arXiv cs.CG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For labelled planar points with no three on a line, the order type records whether each ordered triple turns clockwise or counterclockwise. A hull vertex is a corner of the convex hull, the smallest convex set containing the points.

**Problem.** At a hull vertex a, put p before q when the turn from a through p to q is counterclockwise. This rule totally orders all other points.

**How the definition helps.** Seen from a hull vertex a, all other points lie within an angle less than a half turn (our own). Inside such an angle, the triple a, p, q turns counterclockwise exactly when q follows p in angular order (our own argument). Angular order within less than a half turn is a total order. At the center of an equilateral triangle the same comparison cycles through the three corners, so a hull vertex is needed.

**Paper or page:** [A canonical tree decomposition for order types, and some applications](https://arxiv.org/abs/2403.10311v2). It says: “defines a strict total order on X ∖ {a}.”

**Sources:**

- [Mathilde Bouvel, Valentin Féray, Xavier Goaoc, Florent Koechlin, A canonical tree decomposition for order types, and some applications, arXiv:2403.10311v2](https://arxiv.org/abs/2403.10311v2)

### Recursive spline bases localize control edits

**Remember:** For nondecreasing knots tᵢ, B-splines start with Nᵢ,₀ = 1 on \[tᵢ,tᵢ₊₁), blend adjacent lower-degree splines by knot fractions dropping zero denominators, and build ∑ᵢ Nᵢ,ₚ(x)Pᵢ.

*True by definition.* MSC 68U07 (Computer science aspects of computer-aided design), 68U05. arXiv cs.GR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For nondecreasing knots tᵢ, the degree-zero B-spline Nᵢ,₀ is 1 on \[tᵢ,tᵢ₊₁) and 0 elsewhere. Each degree-p function blends two neighbors: Nᵢ,ₚ(x) = (x−tᵢ)Nᵢ,ₚ₋₁(x)/(tᵢ₊ₚ−tᵢ) + (tᵢ₊ₚ₊₁−x)Nᵢ₊₁,ₚ₋₁(x)/(tᵢ₊ₚ₊₁−tᵢ₊₁), with zero-denominator terms read as zero. The spline curve ∑ᵢ Nᵢ,ₚ(x)Pᵢ uses the control point Pᵢ only through Nᵢ,ₚ.

**Problem.** Changing the control point Pᵢ of a degree-p B-spline curve changes the curve only on the interval \[tᵢ,tᵢ₊ₚ₊₁\], which covers p+1 knot spans.

**How the definition helps.** So moving Pᵢ changes the curve only where Nᵢ,ₚ is nonzero (our own proof). Nᵢ,₀ vanishes outside one span, and each recursion step joins two neighbors whose supports lie in \[tᵢ,tᵢ₊ₚ₊₁\]. By induction, Nᵢ,ₚ vanishes outside these p+1 spans.

**Wikipedia:** [B-spline](https://en.wikipedia.org/wiki/B-spline). It says: “the supports of the two terms in the B-spline recursion are different (the outermost subintervals are not common).”

**Sources:**

- [M. G. Cox (1972), The Numerical Evaluation of B-Splines](https://doi.org/10.1093/imamat/10.2.134)
- [Carl de Boor (1972), On calculating with B-splines](https://doi.org/10.1016/0021-9045(72)90080-9)

### Containment makes erosions compose

**Remember:** Eroding a shape A by a probe B keeps all translations x where x + B lies completely inside A.

*True by definition.* MSC 68U10 (Computing methodologies for image processing). arXiv cs.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Eroding a shape A by a probe B keeps the positions x where the whole translated probe x + B fits inside A.

**Problem.** Eroding by B and then by C equals one erosion by the set of all sums b+c from B and C.

**How the definition helps.** Eroding by B and then by C keeps x exactly when x+c+B fits in A for every c in C (our own proof). This holds exactly when every point x+c+b lies in A. These points form the sum probe translated by x, so the two erosions agree.

**Wikipedia:** [Erosion (morphology)](https://en.wikipedia.org/wiki/Erosion_%28morphology%29). It says: “The erosion satisfies (A⊖B)⊖C = A⊖(B⊕C), where ⊕ denotes the morphological dilation.”

**Sources:** none listed.

### Arithmetic maps commute with dynamic programming

**Remember:** A dynamic-programming calculation builds an expression from edge weights using two operations, and an arithmetic-preserving map preserves both operations and their identities.

*True by definition.* MSC 68W05 (Nonnumerical algorithms), 05C85. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A dynamic-programming calculation is one expression built from edge weights by two operations, such as addition to choose between paths and multiplication to join edges. A map preserves this arithmetic when it preserves both operations and their identity elements.

**Problem.** For a finite acyclic path calculation, applying a map that preserves both operations and identities commutes with evaluating the calculation.

**How the definition helps.** The map can be pushed through the expression one operation at a time, so mapping the inputs and then calculating gives the value of calculating and then mapping. Induction on the expression proves this once, so each new map needs only the preservation check (our own).

**Paper or page:** [Dynamic programming by polymorphic semiring algebraic shortcut fusion](https://arxiv.org/abs/2107.01752v5). It says: “then \\emph{shortcut fusion }applies to the function $f$”

**Sources:**

- [Dynamic programming by polymorphic semiring algebraic shortcut fusion](https://arxiv.org/abs/2107.01752v5)

### Live frontiers bound memory

**Remember:** In an input-before-use calculation order, live values at a point are earlier results needed later, and frontier width is the largest live-value count.

*True by definition. Confidence: medium.* MSC 68W05 (Nonnumerical algorithms), 68W40. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Order the calculations so that every input comes before its use. At each point in the order, the live values are the earlier results that some later calculation still needs. The frontier width is the largest number of live values at any point.

**Problem.** Assume the order and last uses are available, values and labels occupy constant space, and each update needs bounded input and constant temporary space. Excluding input and streamed output, the calculation needs at most a constant times (1 + frontier width) words of working space.

**How the definition helps.** Only live values can be needed again (our own argument). So one pass suffices that keeps each live value with its label and discards it after its last use. Each kept value takes constant space, and each update adds only constant temporary space.

**Paper or page:** [Universal Hirschberg for Width Bounded Dynamic Programs](https://arxiv.org/abs/2512.10132v1). It says: “can be recomputed using additional workspace O(ω) (in words).”

**Sources:**

- [Universal Hirschberg for Width Bounded Dynamic Programs](https://arxiv.org/abs/2512.10132v1)

### Matchings test cuckoo placements

**Remember:** A cuckoo placement matches each key to its own slot in the allowed-slot bipartite graph, splitting multi-key locations into slots and linking any overflow slots to every key.

*Makes the theorem clean to state or prove.* MSC 68W05 (Nonnumerical algorithms), 05C85. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** In cuckoo hashing, consider the bipartite graph that joins each key to every slot where it may be stored. A location that holds several keys counts as several slots, and each overflow slot, if overflow storage is allowed, is joined to every key. A placement is a matching in this graph that gives every key its own slot.

**Problem.** A placement exists exactly when every set of keys has at least as many neighboring slots as keys.

**How the definition helps.** A placement is a matching that covers every key, and Hall’s theorem says exactly when such a matching exists. Its condition is that every set of keys has at least as many neighboring slots as keys. This tests whether a placement exists, regardless of how the keys are inserted (our own explanation).

**Paper or page:** [Cuckoo Hashing in Cryptography: Optimal Parameters, Robustness and Applications](https://arxiv.org/abs/2306.11220v1). It says: “the construction failure probability is equal to the probability that there exists a subset of left vertices X such that \|N(X)\| &lt; \|X\|”

**Sources:**

- [Cuckoo Hashing in Cryptography: Optimal Parameters, Robustness and Applications](https://arxiv.org/abs/2306.11220v1)

### Residual reachability certifies maximum flow

**Remember:** A feasible flow obeys 0 ≤ f ≤ c and conserves flow outside source and sink, with positive residual edges c − f forward and f backward.

*True by definition.* MSC 68W05 (Nonnumerical algorithms). arXiv cs.DS. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A feasible flow f in a finite network obeys 0 ≤ f ≤ c on each edge, where c is the capacity. It also conserves flow at every vertex other than the source and the sink. Its residual graph has a forward edge of capacity c−f where f &lt; c, and a backward edge of capacity f where f &gt; 0.

**Problem.** A flow is maximum exactly when its residual graph has no path from source to sink.

**How the definition helps.** A source-to-sink path in the residual graph lets the flow grow by its smallest residual capacity, so a maximum flow has none (our own proof). If there is none, the vertices reachable from the source form a cut whose leaving edges are full and whose entering edges are empty. Then the flow value equals the cut capacity, which bounds every flow from above.

**Wikipedia:** [Ford–Fulkerson algorithm](https://en.wikipedia.org/wiki/Ford%E2%80%93Fulkerson_algorithm), [Max-flow min-cut theorem](https://en.wikipedia.org/wiki/Max-flow_min-cut_theorem). It says: “When no more paths in step 2 can be found, s will not be able to reach t in the residual network.”

**Sources:**

- [L. R. Ford Jr. and D. R. Fulkerson, Maximal Flow Through a Network (1956)](https://doi.org/10.4153/CJM-1956-045-5)

### Lamport timestamps extend causal order

**Remember:** Lamport timestamps rise strictly along each process and, at a receipt, exceed both the previous local timestamp and the message’s.

*True by definition.* MSC 68W15 (Distributed algorithms), 68M14. arXiv cs.DC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** One event happens before another if a chain of local steps and message deliveries leads from the first to the second. Lamport timestamps are numbers that increase strictly along each process. A receipt gets a number larger than both the previous timestamp of its process and the timestamp of the message.

**Problem.** Ordering events by timestamp and then by process identifier gives a total order that respects happened-before.

**How the definition helps.** Each link of a chain raises the timestamp, so an event that happens before another has a smaller timestamp. Equal timestamps occur only at different processes, and the fixed order of process identifiers breaks those ties, giving a total order.

**Wikipedia:** [Lamport timestamp](https://en.wikipedia.org/wiki/Lamport_timestamp). It says: “Lamport timestamps can be used to create a total ordering of events in a distributed system”

**Sources:**

- [Leslie Lamport, Time, Clocks, and the Ordering of Events in a Distributed System (1978)](https://doi.org/10.1145/359545.359563)

### Vector clocks detect causality

**Remember:** The vector clock of an event counts each process’s events in the causal history generated by local order and send-to-receipt links.

*True by definition.* MSC 68W15 (Distributed algorithms). arXiv cs.DC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The causal history of an event is the event and everything that causally precedes it. Causal precedence is the transitive closure of local event order and the links from each send to its receipt. The vector clock of an event records, for each process, how many events of that process lie in its causal history.

**Problem.** One event causally precedes another exactly when its vector is at most the other's in every coordinate and smaller in some coordinate.

**How the definition helps.** Each process’s part of a causal history is a prefix of its events, so comparing vectors compares histories by inclusion (our own proof). An event precedes another exactly when its history is a proper subset of the other’s. The remaining work is maintaining the vectors locally by counting events and taking coordinatewise maxima on receipt.

**Wikipedia:** [Vector clock](https://en.wikipedia.org/wiki/Vector_clock). It says: “every process also keeps track of the largest value of each of the other processes' clocks that it has so far been informed of.”

**Sources:**

- [Reinhard Schwarz and Friedemann Mattern, Detecting causal relationships in distributed computations: In search of the holy grail (1994)](https://doi.org/10.1007/BF02277859)

### Random minima measure set overlap

**Remember:** Each nonempty set’s first element in a uniformly random universe order represents it, and Jaccard similarity is \|A ∩ B\| / \|A ∪ B\|.

*True by definition.* MSC 68W20 (Randomized algorithms), 68W25. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Pick one uniformly random order of a finite universe and represent each nonempty set by its first element in that order. The Jaccard similarity of two sets is the size of their intersection divided by the size of their union.

**Problem.** The probability that the two representatives agree equals the Jaccard similarity.

**How the definition helps.** The representatives agree exactly when the first union element belongs to the intersection. Every union element has the same chance of coming first. Counting favorable elements therefore gives the intersection size divided by the union size.

**Wikipedia:** [MinHash](https://en.wikipedia.org/wiki/MinHash). It says: “the element with the minimum hash value lies in the intersection A ∩ B. The probability of this being true is exactly the Jaccard index”

**Sources:**

- [Andrei Z. Broder, On the Resemblance and Containment of Documents (1997)](https://doi.org/10.1109/SEQUEN.1997.666900)

### Universal hashing bounds collisions

**Remember:** A universal family of maps to m bins sends any two distinct keys to the same bin with probability at most 1/m under a uniform choice.

*True by definition.* MSC 68W20 (Randomized algorithms). arXiv cs.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A universal family is a set of functions from keys to m bins. A function chosen uniformly at random from it puts any two fixed distinct keys in the same bin with probability at most 1/m.

**Problem.** Fix n distinct keys before choosing the function. The expected number of unordered pairs sharing a bin is at most n(n − 1)/(2m).

**How the definition helps.** Linearity of expectation adds this bound over the n(n − 1)/2 pairs, even when different pairs collide dependently (our own proof). The remaining work is to construct such a family.

**Wikipedia:** [Universal hashing](https://en.wikipedia.org/wiki/Universal_hashing). It says: “This guarantees a low number of collisions in expectation, even if the data is chosen by an adversary.”

**Sources:**

- [J. Lawrence Carter and Mark N. Wegman, Universal Classes of Hash Functions (1979)](https://doi.org/10.1016/0022-0000(79)90044-8)

### Metric tours admit shortcuts

**Remember:** In the metric traveling salesman problem, edge costs are distances in a finite metric space, so u → w never costs more than u → v → w.

*Rules out counterexamples.* MSC 68W25 (Approximation algorithms). arXiv cs.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In the metric traveling salesman problem, every pair of vertices is joined by an edge whose cost is their distance in a finite metric space. So, by the triangle inequality, going straight from u to w never costs more than going through v.

**Problem.** Any closed walk visiting all vertices can be shortened to a tour that visits each vertex once before returning to its start. The tour costs no more than the walk.

**How the definition helps.** So any repeated visit can be skipped without raising the cost: keep the first visit to each vertex and return to the start. Without the triangle inequality this fails: in a star with three leaves, give center-to-leaf edges cost 1 and leaf-to-leaf edges cost 10 (our own). A walk through the center costs 6, but every tour costs 22.

**Wikipedia:** [Christofides algorithm](https://en.wikipedia.org/wiki/Christofides_algorithm). It says: “Thanks to the triangle inequality, even though the Euler tour might revisit vertices, shortcutting does not increase the weight,”

**Sources:**

- [Nicos Christofides, Worst-Case Analysis of a New Heuristic for the Travelling Salesman Problem (1976, published 2022)](https://doi.org/10.1007/s43069-021-00101-z)

### End markers make rotation sorting reversible

**Remember:** The Burrows–Wheeler transform appends a unique end marker, sorts all cyclic rotations of the string, and keeps the last column.

*Rules out counterexamples.* MSC 68W32 (Algorithms on strings), 68R15. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Burrows–Wheeler transform appends a marker that occurs nowhere else, sorts all cyclic rotations of the marked string, and keeps the last column. The unique marker singles out the rotation that is the original string.

**Problem.** The last column of the sorted rotations determines the original string once a unique end marker is appended.

**How the definition helps.** Starting from empty rows, repeatedly prepend the last column and sort, which gives the sorted prefixes of the rotations, one letter longer each round (our own). After one round per character, the row that ends in the marker is the original marked string. Without the marker, abc and bca give the same last column (our own).

**Wikipedia:** [Burrows–Wheeler transform](https://en.wikipedia.org/wiki/Burrows%E2%80%93Wheeler_transform). It says: “all circular permutations of a string have the same Burrows–Wheeler transform.”

**Sources:** none listed.

### Neighboring suffixes reveal shared prefixes

**Remember:** Sorting all suffixes in dictionary order, the longest-common-prefix array stores the common prefix length of each adjacent pair.

*True by definition.* MSC 68W32 (Algorithms on strings), 68R15. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Sort all suffixes of a string in dictionary order. The longest-common-prefix array records, for each adjacent pair in this order, the length of their longest common prefix.

**Problem.** For two distinct suffixes, the length of their longest common prefix equals the smallest recorded length between their positions in sorted order.

**How the definition helps.** In sorted order, a prefix shared by two suffixes is shared by every suffix between them. So it is shared by each adjacent pair between them, and its length is at most the smallest recorded length. Conversely, each adjacent pair agrees on that many characters, so the endpoints agree on them too (our own proof). Fast repeated queries then need only a range-minimum structure on the array.

**Wikipedia:** [LCP array](https://en.wikipedia.org/wiki/LCP_array). It says: “the length of the longest prefix that is shared by all of these suffixes is the minimum value in the interval”

**Sources:**

- [Toru Kasai and colleagues, Linear-Time Longest-Common-Prefix Computation in Suffix Arrays and Its Applications (2001)](https://doi.org/10.1007/3-540-48194-X_17)

### Sorted suffixes group pattern matches

**Remember:** A suffix array orders a string’s suffix starting positions according to the dictionary order of the suffixes.

*True by definition.* MSC 68W32 (Algorithms on strings), 68R15. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A suffix array lists the starting positions of a string’s suffixes in dictionary order of the suffixes.

**Problem.** For a nonempty pattern, all matching starting positions form one possibly empty interval in the suffix array. Two binary searches find its ends.

**How the definition helps.** A pattern occurs at a position exactly when the suffix there begins with the pattern. In dictionary order, a suffix between two suffixes that begin with the pattern also begins with it, so the matches form one interval (our own). Binary search finds each end of the interval.

**Wikipedia:** [Suffix array](https://en.wikipedia.org/wiki/Suffix_array). It says: “these suffixes will be grouped together in the suffix array and can be found efficiently with two binary searches.”

**Sources:**

- [Udi Manber and Gene Myers, Suffix Arrays: A New Method for On-Line String Searches (1993)](https://doi.org/10.1137/0222058)

### Suffix links list ending matches

**Remember:** In a word-marked prefix tree of nonempty dictionary words, each nonroot node’s suffix link points to its longest proper suffix in the tree.

*True by definition.* MSC 68W32 (Algorithms on strings), 68R15. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Build the tree of all prefixes of the dictionary’s nonempty words, with the empty prefix at the root and the nodes for whole words marked. Each nonroot node has a suffix link to the node of its longest proper suffix that is in the tree.

**Problem.** At a text position, let v be the node of the longest prefix in the tree that ends there. The marked nodes on the suffix-link chain from v, including v, are exactly the dictionary words that end at that position.

**How the definition helps.** Following suffix links from a node lists its suffixes that are in the tree, from longest to shortest. Each dictionary word ending at the position is such a suffix of the longest match, so its node is on the chain (our own proof). The marks pick out the words among the nodes of the chain. The remaining work is building the links and tracking the longest match as characters arrive.

**Wikipedia:** [Aho–Corasick algorithm](https://en.wikipedia.org/wiki/Aho%E2%80%93Corasick_algorithm). It says: “There is a blue directed "suffix" arc from each node to the node that is the longest possible strict suffix of it in the graph.”

**Sources:**

- [Alfred V. Aho and Margaret J. Corasick, Efficient String Matching: An Aid to Bibliographic Search (1975)](https://doi.org/10.1145/360825.360855)

### Potential changes cancel

**Remember:** Assigning a potential number to each state makes an operation’s amortized cost its actual cost plus the change in potential.

*True by definition.* MSC 68W40 (Analysis of algorithms). arXiv cs.DS. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A potential assigns a number to each state of a data structure. The amortized cost of an operation is its actual cost plus the change in potential that it causes.

**Problem.** If the potential starts at zero and stays nonnegative, total amortized cost bounds total actual cost from above.

**How the definition helps.** Over a sequence of operations the changes in potential telescope to the final potential minus the initial one (our own). So total amortized cost equals total actual cost plus the final potential minus the initial zero, and that remainder is nonnegative (our own). The remaining work is finding a useful potential.

**Wikipedia:** [Amortized analysis](https://en.wikipedia.org/wiki/Amortized_analysis). It says: “The amortized cost is the immediate cost plus the change in potential.”

**Sources:** none listed.

### Linearizability can be checked separately

**Remember:** A completed history is linearizable when one serial order gives specified object results and preserves finish-before-start order.

*Makes the theorem clean to state or prove.* MSC 68M14 (Distributed systems), 68W15. arXiv cs.DC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A history of completed operations is linearizable when they fit in one serial order that gives each object its specified results and respects real time. Respecting real time means that an operation that finishes before another starts comes first.

**Problem.** Consider a finite history of completed operations, each on one object, with one outstanding call per process at most. The history is linearizable exactly when each object’s history is linearizable.

**How the definition helps.** Real time only constrains operations whose intervals do not overlap, so each object’s serial order can be placed inside actual time and merged. Give each operation the latest call time among itself and its predecessors in its object’s order (our own proof). Merge all the orders by these times, and keep each object’s order at ties. Restricting a global order to one object keeps both conditions, which gives the converse.

**Wikipedia:** [Linearizability](https://en.wikipedia.org/wiki/Linearizability). It says: “If an operation op₁ completes (gets a response) before op₂ begins (invokes), then op₁ precedes op₂ in σ.”

**Sources:**

- [Maurice P. Herlihy and Jeannette M. Wing, Linearizability: A Correctness Condition for Concurrent Objects (1990)](https://doi.org/10.1145/78969.78972)

### Precise definitions turned Brewer's CAP conjecture into a theorem

**Remember:** Consistency puts register operations in real-time latest-write order, availability answers working nodes, and partition tolerance keeps both when two groups lose all messages.

*Makes the theorem clean to state or prove.* MSC 68M14 (Distributed systems), 68P15. arXiv cs.DC, cs.DB. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Consistency means that completed register operations fit one order that respects real time, and each read returns the latest earlier write, or the initial value. Availability means that every request at a working node gets an answer. Partition tolerance means that both must hold even when all messages between two groups of nodes are lost.

**Problem.** In the Gilbert–Lynch asynchronous register model, no implementation guarantees consistency and availability through every network partition.

**How the definition helps.** A reader cut off from a writer cannot tell whether the write happened, yet it must answer (our own proof). Compare a run with no write to a run where a node in the first group completes a write of a value other than the initial one. A later reader in the second group sees the same messages in both runs, but consistency requires different answers.

**Wikipedia:** [CAP theorem](https://en.wikipedia.org/wiki/CAP_theorem). It says: “In 2002, Seth Gilbert and Nancy Lynch of MIT published a formal proof of Brewer's conjecture, elevating it to a theorem.”

**Sources:**

- [S. Gilbert and N. Lynch, Brewer's conjecture and the feasibility of consistent, available, partition-tolerant web services, ACM SIGACT News 33 (2002) 51–59](https://doi.org/10.1145/564585.564601)

### Replica joins ignore order

**Remember:** Replica states form a partial order from a least initial state where local updates move up and merges take the least upper bound, their join.

*True by definition.* MSC 68M14 (Distributed systems). arXiv cs.DC. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Replica states form a partial order with a least initial state, in which any two states have a least upper bound, called their join. Each local update moves a state upward, and merging two states takes their join.

**Problem.** Replicas that start with the same initial state agree once they incorporate the same set of generated update states. Reordering or repeating those state deliveries does not change the result.

**How the definition helps.** The join of several states is the least state above all of them, and that state does not depend on order or repetition (our own argument). An update at a replica already lies above its previous state, so merging never loses an update. So any delivery order of the same update states gives the same least upper bound.

**Wikipedia:** [Conflict-free replicated data type](https://en.wikipedia.org/wiki/Conflict-free_replicated_data_type). It says: “The merge function should compute the join for any pair of replica states”

**Sources:**

- [Marc Shapiro, Nuno Preguiça, Carlos Baquero, and Marek Zawirski, Conflict-Free Replicated Data Types (2011)](https://doi.org/10.1007/978-3-642-24550-3_29)

### Intrinsically typed terms make type preservation hold by construction

**Remember:** Intrinsically typed terms live in families Term(Γ, A) built by typed constructors, with reduction relating terms inside the same family.

*True by definition.* MSC 68N15 (Theory of programming languages), 03B38. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Intrinsically typed terms come in families Term(Γ,A), one for each context Γ and type A, built only by the typed term constructors. A reduction step is a relation inside one family Term(Γ,A), so each rule must produce a step between two terms of that family.

**Problem.** Every reduction step preserves the type of the term.

**How the definition helps.** A step relates two terms of the same family, so it cannot change their type (our own explanation). The work moves to the rule for function application, which needs a substitution that returns a term of the stated type. Relating these typed steps to steps on untyped terms needs a separate theorem (our own).

**nLab:** [intrinsic and extrinsic views of typing](https://ncatlab.org/nlab/show/intrinsic+and+extrinsic+views+of+typing). It says: “Like the syntactician's parts of speech, as a way of defining the grammar of well-formed expressions.”

**Sources:**

- [Philip Wadler, Wen Kokke and Jeremy G. Siek, Programming Language Foundations in Agda, DeBruijn chapter](https://plfa.github.io/DeBruijn/#reduction)

### Polymorphism only at let keeps type inference decidable

**Remember:** In Hindley–Milner, only let generalizes variables not free in the environment, while uses instantiate to monotypes and lambda parameters keep one.

*Rules out counterexamples.* MSC 68N15 (Theory of programming languages), 03B38. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Hindley–Milner type system makes a name polymorphic, that is, usable at several types, only when a let binds it. The let generalizes the inferred type over the type variables that are not free in the environment. Each use replaces those variables with monotypes, which are types without quantifiers, and a lambda parameter keeps one monotype throughout its scope.

**Problem.** In Hindley–Milner, every typable program without annotations has a principal type, a most general type of which all its other types are instances. Algorithm W finds it.

**How the definition helps.** Monomorphic parameters turn every typing constraint into a first-order unification problem, which has a most general solution whenever it has any solution (our own explanation). Algorithm W solves these constraints with most general unifiers and generalizes only at let, and the Damas–Milner theorem shows the result is principal. For the polymorphic parameters of System F, Wells proved inference undecidable (our own comparison).

**Wikipedia:** [Hindley–Milner type system](https://en.wikipedia.org/wiki/Hindley%E2%80%93Milner_type_system). It says: “the type system to allow only let-bound variable to have polymorphic types, while the parameters in lambda-abstractions must get a monomorphic type, type inference becomes decidable.”

**Sources:**

- [R. Hindley, The principal type-scheme of an object in combinatory logic, Transactions of the AMS 146 (1969) 29–60](https://doi.org/10.2307/1995158)
- [L. Damas and R. Milner, Principal type-schemes for functional programs, POPL 1982](https://doi.org/10.1145/582153.582176)

### Progress and preservation turn type safety into two inductive lemmas

**Remember:** Progress means every closed well-typed program is a value or can step, and preservation means every step keeps a well-typed program’s type.

*Makes the theorem clean to state or prove.* MSC 68N15 (Theory of programming languages), 03B38. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Progress means that every closed, well-typed program is a value or can take a step. Preservation means that every step from a well-typed program yields a program of the same type.

**Problem.** If progress and preservation hold, a closed, well-typed program never reaches a stuck state. The method uses inductive typing arguments and extends to languages with references, exceptions and polymorphism.

**How the definition helps.** Preservation keeps every reachable state well typed by induction on the number of steps (our own). Progress then gives a value or a next step at every reachable state (our own).

**Wikipedia:** [Type safety](https://en.wikipedia.org/wiki/Type_safety). It says: “Computer scientists Andrew K Wright and Matthias Felleisen formulate a definition and proof technique for type safety in languages defined by operational semantics.”

**Sources:**

- [A. K. Wright and M. Felleisen, A syntactic approach to type soundness, Information and Computation 115 (1994) 38–94](https://doi.org/10.1006/inco.1994.1093)

### The value restriction keeps polymorphic references from breaking type safety

**Remember:** The ML value restriction makes a let-bound name polymorphic only if bound to a syntactic value: a variable, constant, function, or immutable constructor of values.

*Rules out counterexamples.* MSC 68N15 (Theory of programming languages), 03B38. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The ML value restriction gives a let-bound name a polymorphic type, one usable at several types, only when the bound expression is a syntactic value. A syntactic value is a variable, a constant, a function, or an immutable constructor applied to values. Allocating a reference cell is an application, so it is not a syntactic value.

**Problem.** ML with mutable references and the value restriction is type safe. With unrestricted let-polymorphism over references, a well-typed program can apply an operation to the wrong type.

**How the definition helps.** Allocating a reference is not a syntactic value, so each reference cell gets one fixed type and cannot hold values of two types. In let c = ref (fn x ⇒ x), storing an integer function fixes the argument type (our own example). Applying the stored function to true is then rejected. Unrestricted generalization would accept both uses of the same cell and break type safety.

**Wikipedia:** [Value restriction](https://en.wikipedia.org/wiki/Value_restriction). It says: “The value restriction prevents reference cells from holding values of different types and preserves type safety.”

**Sources:**

- [A. K. Wright, Simple imperative polymorphism, LISP and Symbolic Computation 8 (1995) 343–355](https://doi.org/10.1007/BF01018828)

### Defining the least Herbrand model as an intersection makes it test consequences

**Remember:** For definite Horn clauses, where conjunctions imply one atom, the least Herbrand model holds the ground atoms true in every ground-term Herbrand model.

*True by definition.* MSC 68N17 (Logic programming), 03B70, 03C05. arXiv cs.LO, math.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A definite Horn clause says that a conjunction of atoms implies one atom. Over a signature with a constant and no built-in equality, a Herbrand model has the ground (variable-free) terms as elements, with functions forming terms. The least Herbrand model of a set of definite Horn clauses is the set of ground atoms true in every Herbrand model of the clauses.

**Problem.** A ground atom follows from a set of definite Horn clauses exactly when it holds in their least Herbrand model.

**How the definition helps.** An atom lies in the least Herbrand model exactly when it holds in every Herbrand model, so the theorem reduces to two lemmas (our own). The intersection is itself a model, because each clause has one conclusion. Any model yields a Herbrand model with the same true ground atoms, because the clauses are universal sentences.

**Wikipedia:** [Horn clause](https://en.wikipedia.org/wiki/Horn_clause). It says: “An atomic formula A is logically implied by D if and only if A is true in M.”

**Sources:**

- [M. H. van Emden and R. A. Kowalski, The Semantics of Predicate Logic as a Programming Language (1976)](https://doi.org/10.1145/321978.321991)

### Continuation-passing form makes call-by-name and call-by-value agree on closed terms

**Remember:** In restricted continuation-passing form, every application’s argument is a variable or lambda abstraction, and functions pass results to a continuation.

*True by definition.* MSC 68N18 (Functional programming and lambda calculus), 68Q55. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A term is in restricted continuation-passing form when every application has a variable or a lambda abstraction as its argument, never a compound expression. Each function passes its result to a continuation instead of returning it.

**Problem.** On closed lambda terms in restricted continuation-passing form, call-by-name and call-by-value evaluation take the same steps. Call-by-value evaluates each argument before the call, and call-by-name passes the argument unevaluated.

**How the definition helps.** At each evaluation step, the argument is a lambda abstraction because the term is closed and neither strategy reduces under abstractions (our own). Both strategies therefore perform the same substitution. Substituting that closed value preserves the argument restriction, so the reasoning repeats.

**nLab:** [continuation-passing style](https://ncatlab.org/nlab/show/continuation-passing+style). It says: “Whenever a procedure in "direct style" would return a value (v), the corresponding procedure in CPS instead invokes the continuation with that value (k(v)).”

**Wikipedia:** [Continuation-passing style](https://en.wikipedia.org/wiki/Continuation-passing_style). It says: “every argument in a function call must be either a variable or a lambda expression (not a more complex expression).”

**Sources:**

- [G. D. Plotkin, Call-by-name, call-by-value and the λ-calculus, Theoretical Computer Science 1 (1975)](https://doi.org/10.1016/0304-3975(75)90017-1)

### The monoidal definition of applicative functors makes their composites applicative

**Remember:** An applicative functor F on sets pairs a unit in F(1) with a natural map F(A) × F(B) → F(A × B) obeying left/right unit and associativity laws.

*True by definition.* MSC 68N18 (Functional programming and lambda calculus), 18M05. arXiv cs.PL, math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An applicative functor F on sets is a functor from sets to sets with a unit element in F(1) and a natural pairing F(A) × F(B) → F(A × B). The pairing obeys left unit, right unit and associativity laws, up to the canonical product identifications.

**Problem.** The composite of two applicative functors on sets is applicative.

**How the definition helps.** Pair the outer layers with F’s pairing, then apply F to G’s pairing inside (our own construction). The unit is F applied to G’s unit map 1 → G(1), evaluated at F’s unit. Naturality and the laws of both functors give the laws of the composite.

**nLab:** [applicative functor](https://ncatlab.org/nlab/show/applicative+functor). It says: “Unlike monads, applicative functors are closed under composition.”

**Sources:**

- [Conor McBride and Ross Paterson, Applicative Programming with Effects](https://www.staff.city.ac.uk/~ross/papers/Applicative.html)

### Sampled catalogs save searches

**Remember:** Fractional cascading copies every second entry from each augmented sorted list backward, linking every item to the first ≥ value in its original and next lists.

*True by definition.* MSC 68P10 (Searching and sorting). arXiv cs.DS. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Fractional cascading augments each sorted list, from the last list backward, with every second entry of the next augmented list. Each entry links to the first value at least as large as its own, both in its original list and in the next augmented list. A link points to an end position if no such value exists.

**Problem.** With n entries across k nonempty sorted lists, this structure uses O(n) space. It finds the first entry at least as large as a query in every list in O(log n + k) time.

**How the definition helps.** Only every second entry is copied, so the link into the next augmented list lands at most one position past the answer there (our own). One binary search in the first list, then one link and one check per list, gives O(log n + k) time. Copies make up at most half of all augmented entries, so the total size is at most 2n.

**Wikipedia:** [Fractional cascading](https://en.wikipedia.org/wiki/Fractional_cascading). It says: “each earlier list Mᵢ is formed by merging Lᵢ with every second item from Mᵢ₊₁.”

**Sources:**

- [Bernard Chazelle and Leonidas J. Guibas, Fractional Cascading: I. A Data Structuring Technique (1986)](https://doi.org/10.1007/BF01840440)

### Universal models test conjunctive queries

**Remember:** A universal model contains the database, satisfies the rules, and maps into every model while preserving facts and fixing named values.

*True by definition.* MSC 68P15 (Database theory), 68T30. arXiv cs.DB, cs.AI. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A model of a database and its rules is a set of facts that contains the database and satisfies the rules. A universal model is a model that maps into every model by a map that keeps every fact and fixes the named values.

**Problem.** A Boolean conjunctive query asks whether some values make a conjunction of facts true. For a database and existential rules with a universal model, such a query holds in every model exactly when it holds in the universal model.

**How the definition helps.** A map from the universal model carries the query’s witnesses into any model and keeps every fact they satisfy (our own proof). So a query true in the universal model is true in every model. Conversely, a query true in every model is true in the universal model, which is one of them.

**Paper or page:** [Connecting Proof Theory and Knowledge Representation: Sequent Calculi and the Chase with Existential Rules](https://arxiv.org/abs/2306.02521). It says: “then a universal model can be constructed witnessing that (D, R) ⊭ ∃x q(x).”

**Sources:**

- [Connecting Proof Theory and Knowledge Representation: Sequent Calculi and the Chase with Existential Rules](https://arxiv.org/abs/2306.02521)

### Ciphertext integrity strengthens privacy

**Remember:** Ciphertext integrity means an efficient attacker querying encryptions has negligible chance of forging a fresh ciphertext accepted by decryption.

*Rules out counterexamples.* MSC 68P25 (Data encryption (aspects in computer science)), 94A60. arXiv cs.CR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A cipher has ciphertext integrity if an efficient attacker who may request encryptions can produce a new valid ciphertext only with negligible probability. Valid means that decryption accepts it, and new means that encryption never returned that exact ciphertext. Negligible means below every inverse polynomial in the security parameter, for large parameters.

**Problem.** Suppose a secret-key cipher has ciphertext integrity and hides which of two chosen equal-length messages a challenge ciphertext encrypts, even with access to encryption. Then it still hides that choice from an attacker who may also request decryptions of any ciphertext except the challenge.

**How the definition helps.** With integrity, a decryption query almost surely returns a rejection or a message the attacker itself had encrypted, so decryption adds nothing (our own proof). A simulator answers from its record of encryptions and rejects everything else, and it errs only on a successful forgery. Guessing which of polynomially many queries is the first forgery turns any noticeable error into a forgery, so privacy carries over.

**Wikipedia:** [Authenticated encryption](https://en.wikipedia.org/wiki/Authenticated_encryption). It says: “Katz and Yung investigated the notion under the name "unforgeable encryption" and proved it implies security against chosen ciphertext attacks.”

**Sources:**

- [Mihir Bellare and Chanathip Namprempre, Authenticated Encryption: Relations among Notions and Analysis of the Generic Composition Paradigm](https://doi.org/10.1007/s00145-008-9026-x)

### Defining differential privacy by a probability ratio makes it compose

**Remember:** A randomized mechanism M is ε-differentially private when Pr\[M(D) ∈ S\] ≤ exp(ε) Pr\[M(D′) ∈ S\] for every measurable S and one-record-apart D, D′.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 68P27 (Privacy of data). arXiv cs.CR, stat.ME. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A randomized mechanism M is ε-differentially private if one person’s record changes the chance of any output event by at most a factor exp(ε). Precisely, Pr\[M(D) ∈ S\] ≤ exp(ε) Pr\[M(D′) ∈ S\] for every measurable event S and all databases D, D′ that differ in one person’s record.

**Problem.** Any t queries that are each ε-differentially private and use independent randomness are together tε-differentially private. Any processing of an ε-differentially private output stays ε-differentially private.

**How the definition helps.** Independent releases multiply the probability bounds, giving exp(ε)ᵗ = exp(tε) for their joint distribution (our own proof). Processing the output tests an event through its preimage. For randomized processing, averaging over independent processing randomness preserves the same bound.

**Wikipedia:** [Differential privacy](https://en.wikipedia.org/wiki/Differential_privacy). It says: “The property of composition permits modular construction and analysis of differentially private mechanisms”

**Sources:**

- [Dwork, C.; McSherry, F.; Nissim, K.; Smith, A. (2006). Calibrating noise to sensitivity in private data analysis. Theory of Cryptography (TCC 2006), LNCS 3876, 265–284.](https://doi.org/10.1007/11681878_14)

### Privacy curves compare testing risks

**Remember:** The privacy curve of P and Q assigns each real ε the maximum P(A) − exp(ε)Q(A) over events A, and prior-π testing risk is the wrong-guess chance when P has prior π.

*Makes the theorem clean to state or prove.* MSC 68P27 (Privacy of data). arXiv cs.CR, cs.IT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The privacy curve of output distributions P and Q gives, for each real ε, the largest value of P(A) − exp(ε)Q(A) over events A. The testing risk at prior π is the chance of guessing wrongly between P and Q when P has prior probability π.

**Problem.** Compare two ordered pairs of output distributions. The first curve lies above or on the second everywhere exactly when its minimum risk is no greater for every prior.

**How the definition helps.** For 0 &lt; π &lt; 1, the minimum testing risk equals π minus π times the curve at ε = log((1 − π)/π) (our own derivation). This follows from guessing P on an event A, which gives risk π − πP(A) + (1 − π)Q(A). These priors cover every real ε, and the priors 0 and 1 give zero minimum risk for both pairs.

**Paper or page:** [Beyond the Calibration Point: Mechanism Comparison in Differential Privacy](https://arxiv.org/abs/2406.08918v3). It says: “∀ π ∈ \[0,1\]: Rₘᵢₙ(π) ≤ R̃ₘᵢₙ(π).”

**Sources:**

- [Georgios Kaissis, Stefan Kolek, Borja Balle, Jamie Hayes, Daniel Rueckert, Beyond the Calibration Point: Mechanism Comparison in Differential Privacy (2025)](https://arxiv.org/abs/2406.08918v3)

### Privacy defined on output distributions cannot be broken by post-processing

**Remember:** ε-differential privacy constrains only output distributions, requiring Pr\[M(D) ∈ S\] ≤ exp(ε) Pr\[M(D′) ∈ S\] for all measurable S when D, D′ differ in one person.

*True by definition.* MSC 68P27 (Privacy of data). arXiv cs.CR, stat.TH. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A mechanism M is ε-differentially private if one person’s data changes the probability of each output event by at most a factor exp(ε). Precisely, Pr\[M(D) ∈ S\] ≤ exp(ε) Pr\[M(D′) ∈ S\] for every measurable event S and all databases D, D′ that differ in one person. The condition looks only at the distribution of the output.

**Problem.** If M is ε-differentially private and g is any function, possibly randomized, that does not look at the data again, then g(M(·)) is ε-differentially private.

**How the definition helps.** Every measurable event after deterministic processing corresponds to its preimage before processing (our own proof). Applying the privacy inequality to that preimage gives the same bound. For randomized processing, condition on its independent randomness and average the bounds.

**Paper or page:** [Differentially Private Algorithms for Synthetic Power System Datasets](https://arxiv.org/abs/2303.11079v1). It says: “If query Q̃ satisfies ε-DP, then g∘Q̃(y), where g is an arbitrary, data-independent post-processing of the query answer, also satisfies ε-DP.”

**Sources:**

- [Vladimir Dvorkin, Audun Botterud, Differentially Private Algorithms for Synthetic Power System Datasets, IEEE Control Systems Letters 7 (2023) 2053–2058, arXiv:2303.11079](https://arxiv.org/abs/2303.11079v1)

### Postselection makes PP a quantum class

**Remember:** A language lies in PostBQP if a uniform polynomial-time quantum algorithm picks a positive-probability event on every input and succeeds given it with probability ≥ 2/3.

*True by definition.* MSC 68Q12 (Quantum algorithms and complexity in the theory of computing), 68Q15. arXiv cs.CC, quant-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** PostBQP is bounded-error quantum polynomial time with the power to condition on an event. A language is in PostBQP if a uniform polynomial-time quantum algorithm names an event that has positive probability on every input. Conditional on that event, the algorithm must answer correctly with probability at least 2/3.

**Problem.** The class PP is closed under intersection. PP consists of the languages whose members are exactly the inputs that a polynomial-time randomized machine accepts with probability above 1/2.

**How the definition helps.** Two independent PostBQP tests can condition on both events at once, and the joint event still has positive probability (our own proof). Amplify each conditional success above 5/6 by majority vote, and accept only if both accept, so the conditional error stays below 1/3. Aaronson’s theorem PostBQP = PP carries this closure to PP.

**Paper or page:** [Quantum Computation with Correlated Measurements: Implications for the Complexity Landscape](https://arxiv.org/abs/2507.03692), [Quantum Computation with Correlated Measurements: Implications for the Complexity Landscape](https://arxiv.org/abs/2507.03692). It says: “In 2004, Aaronson introduced the complexity class PostBQP (BQP with postselection) and showed that it is equal to PP.”

**Sources:**

- [David Miloschewsky, Supartha Podder, Quantum Computation with Correlated Measurements: Implications for the Complexity Landscape, arXiv:2507.03692 (2025)](https://arxiv.org/abs/2507.03692)
- [Scott Aaronson, Quantum computing, postselection, and probabilistic polynomial-time, Proceedings of the Royal Society A (2005)](https://doi.org/10.1098/rspa.2005.1546)

### Alternating machines put the polynomial hierarchy inside PSPACE

**Remember:** Alternating machines branch existentially or universally, and polynomial-time machines making ≤ k − 1 state-type switches per path define level k ≥ 1 of the polynomial hierarchy.

*True by definition.* MSC 68Q15 (Complexity classes (hierarchies, relations among complexity classes, etc.)), 68Q10. arXiv cs.CC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An alternating machine has existential states, which accept if some successor accepts, and universal states, which accept if every successor accepts. Level k of the polynomial hierarchy contains the problems such machines decide in polynomial time with at most k − 1 switches per path. Here k ≥ 1, a switch is a change between existential and universal states, and the first state type picks the Σ or Π class.

**Problem.** Every level of the polynomial hierarchy lies in PSPACE, the class of decision problems solvable with polynomial memory.

**How the definition helps.** Each level is alternating polynomial time with a bound on switches, so it lies inside AP, alternating polynomial time with no bound. The theorem AP = PSPACE then gives the inclusion. This alternating description agrees with the usual oracle definition of the hierarchy (our own).

**Wikipedia:** [Polynomial hierarchy](https://en.wikipedia.org/wiki/Polynomial_hierarchy). It says: “so that we only require that our alternating Turing machine runs in polynomial time, then we have the definition of the class AP, which is equal to PSPACE.”

**Sources:**

- [A. K. Chandra, D. C. Kozen, L. J. Stockmeyer, Alternation, Journal of the ACM 28 (1981)](https://doi.org/10.1145/322234.322243)

### Bounded quantifiers prove polynomial hierarchy collapse when complementary classes agree

**Remember:** A language lies in Σₖ or Πₖ when defined by k alternating blocks of polynomially bounded quantifiers over a polynomial-time predicate, starting existentially or universally.

*True by definition.* MSC 68Q15 (Complexity classes (hierarchies, relations among complexity classes, etc.)). arXiv cs.CC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A language lies in Σₖ if membership has a polynomial-time predicate preceded by k alternating blocks of quantifiers over polynomially bounded strings, starting existentially. For Πₖ the first block is universal.

**Problem.** If Σₖ = Πₖ for some k ≥ 1, then Σⱼ = Πⱼ = Σₖ for every level j ≥ k of the polynomial hierarchy.

**How the definition helps.** Two adjacent existential blocks merge into one by pairing their witnesses (our own proof). A Σₖ₊₁ test is an existential block before a Πₖ test. By hypothesis that Πₖ test is a Σₖ test, whose first block merges with the outer block. So Σₖ₊₁ = Σₖ, complements give Πₖ₊₁ = Πₖ, and induction covers every higher level.

**Wikipedia:** [Polynomial hierarchy](https://en.wikipedia.org/wiki/Polynomial_hierarchy). It says: “If any Σₖᴾ = Σₖ₊₁ᴾ, or if any Σₖᴾ = Πₖᴾ, then the hierarchy collapses to level k: for all i &gt; k, Σᵢᴾ = Σₖᴾ.”

**Sources:** none listed.

### The class BPP does not depend on its error bound

**Remember:** BPP is the class of decision problems solved by a polynomial-time fair-coin machine with error probability at most 1/3 on every input.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 68Q15 (Complexity classes (hierarchies, relations among complexity classes, etc.)), 68Q10. arXiv cs.CC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** BPP is the class of decision problems that a polynomial-time machine flipping fair coins solves with error probability at most 1/3 on every input. So on every input the correct answer has a fixed advantage over a fair guess.

**Problem.** Any constant error bound strictly between 0 and 1/2 in place of 1/3 defines the same class BPP.

**How the definition helps.** Independent repetitions turn a fixed advantage over guessing into exponentially small majority error by the Chernoff bound (our own proof). Any positive constant target error therefore takes only a constant number of repetitions, preserving polynomial time.

**Wikipedia:** [BPP (complexity)](https://en.wikipedia.org/wiki/BPP_%28complexity%29). It says: “the choice of 1/3 in the definition is arbitrary.”

**Sources:**

- [Gill, J. (1977). Computational complexity of probabilistic Turing machines. SIAM Journal on Computing 6(4), 675–695.](https://doi.org/10.1137/0206049)

### Time-constructible bounds make the time hierarchy theorem true

**Remember:** A function f is time-constructible if some deterministic Turing machine computes f(n) in binary from unary n in O(f(n)) steps.

*Rules out counterexamples.* MSC 68Q15 (Complexity classes (hierarchies, relations among complexity classes, etc.)), 68Q04. arXiv cs.CC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function f is time-constructible if a machine can compute it within the time it names. Precisely, some deterministic Turing machine computes f(n) in binary from n in unary in O(f(n)) steps.

**Problem.** For time-constructible f with f(n) ≥ n, DTIME(o(f(n)/log f(n))) is strictly contained in DTIME(f(n)). DTIME(t(n)) consists of problems decidable in deterministic time O(t(n)).

**How the definition helps.** The diagonal machine first computes f(n) and uses it as a clock to stop its simulation in time (our own explanation). Without constructibility, the gap theorem gives bounds T for which even T² adds no new problems. For f = T², the hierarchy conclusion then fails.

**Wikipedia:** [Constructible function](https://en.wikipedia.org/wiki/Constructible_function), [Gap theorem](https://en.wikipedia.org/wiki/Gap_theorem). It says: “To formulate them precisely, it is necessary to have a precise definition for a natural function f for which the theorem is true.”

**Sources:**

- [Hartmanis, J.; Stearns, R. E. (1965). On the computational complexity of algorithms. Transactions of the AMS 117, 285–306.](https://doi.org/10.1090/S0002-9947-1965-0170805-7)
- [Borodin, A. (1972). Computational complexity and the existence of complexity gaps. Journal of the ACM 19(1), 158–174.](https://doi.org/10.1145/321679.321691)

### Log-space reductions keep P-completeness from being trivial

**Remember:** A log-space reduction computes f in logarithmic space with x ∈ A exactly when f(x) ∈ B, and B ∈ P is P-complete if every problem in P reduces to it this way.

*Rules out counterexamples.* MSC 68Q17 (Computational difficulty of problems (lower bounds, completeness, difficulty of approximation, etc.)), 68Q15. arXiv cs.CC. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A log-space reduction from a problem A to a problem B is a function f computable in logarithmic space. It satisfies x ∈ A exactly when f(x) ∈ B. A problem B in P is P-complete under log-space reductions if every problem in P has a log-space reduction to B.

**Problem.** Under log-space reductions, the circuit value problem is P-complete, so a fast parallel algorithm for it would give NC = P. Under polynomial-time reductions, every problem in P other than the empty language and the language of all strings would be P-complete.

**How the definition helps.** A polynomial-time reduction could solve the source problem itself and output a fixed yes-instance or no-instance (our own comparison). Every nontrivial problem would then be complete, and log space does not give this power for free. Ladner showed that the circuit value problem is complete under log-space reductions. These reductions run in uniform NC, so an NC algorithm for circuit value would put all of P in NC.

**Wikipedia:** [P-complete](https://en.wikipedia.org/wiki/P-complete), [Polynomial-time reduction](https://en.wikipedia.org/wiki/Polynomial-time_reduction). It says: “polynomial-time reductions cannot be used to define complete languages: if they were used in this way, every nontrivial problem in P would be complete.”

**Sources:**

- [R. E. Ladner, The circuit value problem is log space complete for P, SIGACT News 7 (1975)](https://doi.org/10.1145/990518.990519)

### Problems hard even with small numbers have no fast approximation scheme

**Remember:** A numerical optimization problem is strongly NP-hard if it remains NP-hard when every input number is bounded by a fixed polynomial in the input length.

*Makes the theorem clean to state or prove.* MSC 68Q17 (Computational difficulty of problems (lower bounds, completeness, difficulty of approximation, etc.)), 68W25. arXiv cs.CC, cs.DS. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A numerical optimization problem is strongly NP-hard if it stays NP-hard when every input number is at most a fixed polynomial in the input length.

**Problem.** A strongly NP-hard optimization problem with nonnegative integer objective bounded by a polynomial has no fully polynomial-time approximation scheme unless P = NP. Such a scheme finds a solution within factor 1 + ε in time polynomial in the input length and 1/ε.

**How the definition helps.** Integer objective values let sufficiently fine approximation recover an exact optimum (our own proof). For objective bound B ≥ 1, take ε = 1/(2B), making the additive error less than one. A fully polynomial scheme would then solve the NP-hard bounded instances in polynomial time.

**Wikipedia:** [Strong NP-completeness](https://en.wikipedia.org/wiki/Strong_NP-completeness). It says: “any strongly NP-hard optimization problem with a polynomially bounded objective function cannot have a fully polynomial-time approximation scheme (or FPTAS) unless P = NP.”

**Sources:**

- [Garey, M. R.; Johnson, D. S. (1978). "Strong" NP-completeness results: motivation, examples, and implications. Journal of the ACM 25(3), 499–508.](https://doi.org/10.1145/322077.322090)

### Fixed-point logic captures polynomial time once structures carry an order

**Remember:** FO\[LFP\] adds positive least-fixed-point relation recursion to first-order logic, and an ordered finite structure carries a built-in linear order.

*Rules out counterexamples.* MSC 68Q19 (Descriptive complexity and finite models), 03C13. arXiv cs.CC, cs.LO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** FO\[LFP\] is first-order logic with a least fixed point operator, which lets a formula define a relation by recursion. The formula must use the relation that it defines only positively. An ordered finite structure carries a built-in relation that linearly orders its elements.

**Problem.** On ordered finite structures, the properties definable in FO\[LFP\] are exactly those decidable in polynomial time (the Immerman–Vardi theorem).

**How the definition helps.** The order lets fixed-point formulas name tape positions and time steps. So the formulas can simulate a polynomial-time machine on an encoding of the structure. Without an order, the parity of the size of a plain set is decidable in polynomial time but not definable in FO\[LFP\] (our own example).

**Wikipedia:** [Descriptive complexity theory](https://en.wikipedia.org/wiki/Descriptive_complexity_theory). It says: “First-order logic with a least fixed point operator gives P, the problems solvable in deterministic polynomial time, but uniquely on ordered structures.”

**Sources:**

- [N. Immerman, Relational queries computable in polynomial time, Information and Control 68 (1986) 86–104](https://doi.org/10.1016/s0019-9958(86)80029-8)
- [M. Y. Vardi, The complexity of relational query languages, STOC 1982](https://doi.org/10.1145/800070.802186)

### MSO gives linear time on bounded treewidth

**Remember:** An MSO₂ graph sentence extends first-order logic with vertex-set and edge-set quantifiers over incidence, equality, and membership.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 68Q19 (Descriptive complexity and finite models), 05C83. arXiv cs.DS, cs.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An MSO₂ graph sentence is a first-order sentence that may also quantify over sets of vertices and sets of edges. It uses incidence, equality and set membership. A property is MSO₂-definable if one such sentence holds exactly on the graphs with that property.

**Problem.** For each fixed k, every MSO₂-definable graph property can be decided in linear time on graphs of treewidth at most k (Courcelle's theorem). Treewidth measures how close a graph is to a tree.

**How the definition helps.** Courcelle’s theorem turns one fixed sentence into a finite tree automaton that runs over a tree decomposition of width at most k. For a fixed sentence and k the automaton is fixed, so running it takes linear time. Bodlaender’s algorithm finds such a decomposition in linear time (our own).

**Paper or page:** [Quantum-Inspired Perfect Matching under Vertex-Color Constraints](https://arxiv.org/abs/2209.13063). It says: “Let f be a formula in extended MSO. Then there is an algorithm which, on every graphs with n vertices and treewidth tw, decides whether f holds in G in O(F(\|f\|, tw)·n), for some computable function F.”

**Sources:**

- [Quantum-Inspired Perfect Matching under Vertex-Color Constraints, arXiv:2209.13063 (2022)](https://arxiv.org/abs/2209.13063)
- [Bruno Courcelle, The monadic second-order logic of graphs. I. Recognizable sets of finite graphs, Information and Computation (1990)](https://doi.org/10.1016/0890-5401(90)90043-h)

### Levin's average polynomial time survives a quadratic slowdown

**Remember:** Average polynomial time means Pr\[T &gt; t\] ≤ Cnᶜ/t<sup>ε</sup> for constants C, c, ε &gt; 0 on uniform length-n inputs and all n, t ≥ 1.

*Rules out counterexamples.* MSC 68Q25 (Analysis of algorithms and problem complexity), 68Q15. arXiv cs.CC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An algorithm runs in average polynomial time, in Levin’s sense, if long running times are polynomially rare. Let T be the running time on a uniformly random binary input of length n. The definition requires constants C, c, ε &gt; 0 with Pr\[T &gt; t\] ≤ Cnᶜ/t<sup>ε</sup> for every n, t ≥ 1.

**Problem.** Under Levin's definition, if A runs in average polynomial time, so does an algorithm B that takes the square of A's time. The naive definition by expected running time lacks this property.

**How the definition helps.** Squaring the time turns the threshold t into √t, so the same bound holds with exponent ε/2 (our own derivation). For the naive definition, take time n² on every length-n input except one, which takes 2ⁿ steps. That input adds one to the mean but 2ⁿ to the mean squared time, while Levin’s bound still holds for small ε.

**Wikipedia:** [Average-case complexity](https://en.wikipedia.org/wiki/Average-case_complexity). It says: “Such a definition has various shortcomings; in particular, it is not robust to changes in the computational model.”

**Sources:**

- [L. A. Levin, Average case complete problems, SIAM Journal on Computing 15 (1986) 285–286](https://doi.org/10.1137/0215020)

### Smoothed complexity explains why the simplex method is fast in practice

**Remember:** Smoothed complexity is the worst-case expected running time over normalized inputs perturbed by noise from a fixed distribution.

*Makes the theorem clean to state or prove.* MSC 68Q25 (Analysis of algorithms and problem complexity), 90C60, 90C05. arXiv cs.CC, math.OC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The smoothed complexity of an algorithm is its worst expected running time over slightly perturbed inputs. For each normalized input of a given size, add random noise from a fixed distribution and average the running time over the noise. Then take the worst input.

**Problem.** Under Spielman and Teng’s normalized Gaussian perturbation model, their shadow vertex simplex algorithm has polynomial smoothed complexity. Many common pivot rules take exponentially many steps in the worst case.

**How the definition helps.** The definition averages separately around each possible input, so a rare slow perturbation contributes only in proportion to its probability (our own). Spielman and Teng’s smoothed simplex theorem bounds those averages uniformly by a polynomial in input size and inverse noise scale.

**Wikipedia:** [Smoothed analysis](https://en.wikipedia.org/wiki/Smoothed_analysis). It says: “Smoothed analysis is a hybrid of worst-case and average-case analyses that inherits advantages of both.”

**Sources:**

- [D. A. Spielman and S.-H. Teng, Smoothed analysis of algorithms: why the simplex algorithm usually takes polynomial time, STOC 2001](https://doi.org/10.1145/380752.380813)

### Prefix-free programs make Kolmogorov complexity subadditive

**Remember:** Prefix-free complexity K(x) is the shortest program length for x on an optimal machine where no program is a proper prefix of another.

*Rules out counterexamples.* MSC 68Q30 (Algorithmic information theory (Kolmogorov complexity, etc.)). arXiv cs.IT, cs.CC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A program set is prefix-free if no program is a proper prefix of another, so each program marks its own end. The prefix-free complexity K(x) is the length of a shortest program for x on a fixed optimal prefix-free machine. Optimal means that the machine simulates every prefix-free machine with constant overhead in program length.

**Problem.** Prefix-free complexity is subadditive, K(x, y) ≤ K(x) + K(y) + O(1). Describing x and y together costs at most the two separate costs plus a constant.

**How the definition helps.** Two prefix-free programs can be concatenated and still decoded in order (our own proof). A fixed machine runs each program and outputs the pair, which adds only constant overhead on the optimal machine. For plain programs the boundary carries information, and some pairs exceed subadditivity by unbounded amounts.

**Wikipedia:** [Kolmogorov complexity](https://en.wikipedia.org/wiki/Kolmogorov_complexity). It says: “To fix this defect, we introduce the prefix-free Kolmogorov complexity.”

**Sources:**

- [Chaitin, G. J. (1975). A theory of program size formally identical to information theory. Journal of the ACM 22(3), 329–340.](https://doi.org/10.1145/321892.321894)

### The invariance theorem makes Kolmogorov complexity well defined

**Remember:** Complexity Cₗ(x) is the least input length making L output x, while a universal interpreter reads L's self-delimiting code plus input to simulate L.

*Makes the theorem clean to state or prove.* MSC 68Q30 (Algorithmic information theory (Kolmogorov complexity, etc.)). arXiv cs.IT, cs.CC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The complexity Cₗ(x) of a string x on a description machine L is the least length of an input on which L outputs x. It is infinite if no such input exists. A universal interpreter U accepts each machine’s fixed self-delimiting code followed by its input and simulates that machine.

**Problem.** For every description machine L, a universal interpreter U admits a constant c with Cᵤ(x) ≤ Cₗ(x) + c for every string x. Thus the complexities for two universal interpreters differ by at most a constant.

**How the definition helps.** Prefix a shortest L-description of x with the fixed interpreter code for L (our own proof). The resulting U-description is longer by only the length of that code. Applying this argument in both directions compares any two such universal interpreters.

**Wikipedia:** [Kolmogorov complexity](https://en.wikipedia.org/wiki/Kolmogorov_complexity). It says: “By default, all equations hold only up to an additive constant.”

**Sources:**

- [Solomonoff, R. J. (1964). A formal theory of inductive inference. Part I. Information and Control 7(1), 1–22.](https://doi.org/10.1016/S0019-9958(64)90223-2)

### Distribution-free learning is characterized by finite VC dimension

**Remember:** PAC learnability achieves error ≤ ε except with probability δ via poly(1/ε, 1/δ) examples for any distribution and target; VC dimension is the supremum shattered finite size.

*Makes the theorem clean to state or prove.* MSC 68Q32 (Computational learning theory), 68T05. arXiv cs.LG, cs.CC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A concept class is PAC learnable if one learner reaches error at most ε, except with probability δ, for every distribution and target. The learner must use a number of independent labeled examples that is polynomial in 1/ε and 1/δ. The VC dimension is the supremum of the sizes of the finite sets that the class shatters, that is, labels in every possible way.

**Problem.** Under mild measurability conditions, a concept class C is PAC learnable exactly when its VC dimension is finite (Blumer, Ehrenfeucht, Haussler and Warmuth).

**How the definition helps.** On a shattered set the labels of unseen points can vary freely, so distributions on ever larger shattered sets defeat any fixed sample size (our own explanation). At finite dimension, the Sauer–Shelah lemma bounds the labelings of a sample by a polynomial. The VC uniform convergence theorem then gives a polynomial sample bound for any consistent learner.

**Wikipedia:** [Probably approximately correct learning](https://en.wikipedia.org/wiki/Probably_approximately_correct_learning), [Vapnik–Chervonenkis dimension](https://en.wikipedia.org/wiki/Vapnik%E2%80%93Chervonenkis_dimension). It says: “Thus, the sample-complexity is a linear function of the VC dimension of the hypothesis space.”

**Sources:**

- [A. Blumer, A. Ehrenfeucht, D. Haussler and M. K. Warmuth, Learnability and the Vapnik–Chervonenkis dimension, Journal of the ACM 36 (1989) 929–965](https://doi.org/10.1145/76359.76371)

### Finite VC dimension is exactly uniform convergence of empirical frequencies

**Remember:** A class 𝒞 shatters S if A ∩ S yields all subsets of S, and is uniform Glivenko–Cantelli when its largest frequency-probability gap vanishes in probability uniformly over all laws.

*Makes the theorem clean to state or prove.* MSC 68Q32 (Computational learning theory), 62G20. arXiv cs.LG, stat.TH. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A class 𝒞 of sets shatters a finite set S if every subset of S is A ∩ S for some A in 𝒞. The VC dimension of 𝒞 is the supremum of the sizes of the finite sets that 𝒞 shatters. The class is uniform Glivenko–Cantelli if the largest gap over 𝒞 between sample frequency and probability tends to zero in probability, uniformly over all laws.

**Problem.** A class of sets, with suitable measurability, is a uniform Glivenko–Cantelli class if and only if its VC dimension is finite. The classical case is the class of half-lines, which gives the Glivenko–Cantelli theorem for distribution functions.

**How the definition helps.** Finite VC dimension means the class sees only polynomially many patterns on a sample by Sauer–Shelah, so symmetrization gives uniform convergence (our own explanation). Conversely, laws spread evenly over ever larger shattered sets keep some empirical frequency far from its probability.

**Wikipedia:** [Glivenko–Cantelli theorem](https://en.wikipedia.org/wiki/Glivenko%E2%80%93Cantelli_theorem). It says: “Under certain consistency conditions, a universally measurable class of sets 𝒞 is a uniform Glivenko-Cantelli class if and only if it is a Vapnik–Chervonenkis class.”

**Sources:**

- [V. N. Vapnik and A. Ya. Chervonenkis, On the Uniform Convergence of Relative Frequencies of Events to Their Probabilities, Theory of Probability and Its Applications 16 (1971)](https://doi.org/10.1137/1116025)

### The Church–Rosser property separates distinct normal forms in lambda calculus

**Remember:** The Church–Rosser property says any two terms linked by forward or backward steps can reach a common term by forward steps, while normal forms admit no forward step.

*True by definition.* MSC 68Q42 (Grammars and rewriting systems), 03B40. arXiv cs.LO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Two terms are convertible if a finite chain of forward or backward rewrite steps connects them. The Church–Rosser property requires every convertible pair to reach a common term by zero or more forward steps. A normal form admits no forward step.

**Problem.** Distinct normal forms cannot be convertible in a Church–Rosser system. In lambda calculus this separates the functions λx y. x and λx y. y, even after allowing renaming of bound variables.

**How the definition helps.** Two convertible normal forms would have to reach a common term, but a normal form reaches only itself, so they are equal (our own). In lambda calculus the real work is proving that beta reduction, which applies a function to its input, is confluent (our own). Confluence then gives the Church–Rosser property by induction on a chain of forward and backward steps (our own).

**Wikipedia:** [Confluence (abstract rewriting)](https://en.wikipedia.org/wiki/Confluence_%28abstract_rewriting%29). It says: “In a Church–Rosser system, an object has at most one normal form”

**Sources:**

- [A. Church, J. B. Rosser, Some properties of conversion, Transactions of the American Mathematical Society 39 (1936)](https://doi.org/10.1090/s0002-9947-1936-1501858-0)

### A basis of output tests decides stochastic state equivalence

**Remember:** A test is an equal-length input-output word pair whose column lists output probabilities per start state, and basis tests have columns forming a basis.

*True by definition.* MSC 68Q45 (Formal languages and automata), 68Q70. arXiv cs.FL. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A test for a stochastic automaton is a pair of an input word and an output word of equal length. The column of a test lists, for each starting state, the probability of that output word on that input word. Basis tests are tests whose columns form a basis of the span of all columns.

**Problem.** Two starting distributions in a stochastic automaton give identical output probabilities on all input words exactly when they agree on the basis tests.

**How the definition helps.** A starting distribution gives each test a probability equal to the dot product of the distribution with the column of the test. Every column is a linear combination of basis columns, so agreement on the basis tests gives agreement on every test (our own proof). Finding the basis needs a bound on when tests on longer words stop enlarging the span.

**Paper or page:** [On the Theory of Stochastic Automata](https://arxiv.org/abs/2103.14423v1). It says: “Two state distributions π and π′ of A are equivalent if and only if π Hₐ = π′ Hₐ.”

**Sources:**

- [Merve Nur Cakir, Mehwish Saleemi, Karl-Heinz Zimmermann. On the Theory of Stochastic Automata. 2021.](https://arxiv.org/abs/2103.14423v1)

### An isolated threshold makes probabilistic acceptance regular

**Remember:** A probabilistic automaton accepts words whose accepting probability exceeds λ, and λ is isolated if every word stays at least a fixed ε &gt; 0 from λ.

*True by definition.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finite probabilistic automaton accepts a word when its probability of ending in an accepting state exceeds a threshold λ. The threshold is isolated if every word’s probability stays at least a fixed ε &gt; 0 away from λ.

**Problem.** A finite probabilistic automaton with an isolated threshold recognizes a regular language, one that a deterministic finite automaton can recognize.

**How the definition helps.** With an isolated threshold, reachable distributions less than ε apart in total variation make the same decision after every continuation, because letters cannot increase that distance (our own proof). Compactness covers the probability simplex by finitely many sets of diameter below ε. So there are finitely many continuation behaviors, and they serve as deterministic states.

**Paper or page:** [On the Theory of Stochastic Automata](https://arxiv.org/abs/2103.14423v1), [On the Theory of Stochastic Automata](https://arxiv.org/abs/2103.14423v1). It says: “Let A be a stochastic acceptor with isolated cut point λ. Then the language L₍A,λ₎ is regular.”

**Sources:**

- [Merve Nur Cakir, Mehwish Saleemi, Karl-Heinz Zimmermann. On the Theory of Stochastic Automata. 2021.](https://arxiv.org/abs/2103.14423v1)
- [Michael O. Rabin. Probabilistic Automata. 1963.](https://doi.org/10.1016/S0019-9958(63)90290-0)

### Brzozowski derivatives give a finite automaton for each regular expression

**Remember:** The u-derivative of L is {v : uv ∈ L}, and the derivative automaton starts at L, steps by single-letter derivatives, and accepts states containing the empty word.

*True by definition.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The derivative of a language L by a word u is the set of suffixes v that complete u to a word uv of L. The derivative automaton starts at L and moves from each language to its derivative by the next letter. Its states are the reachable languages, and it accepts exactly at states containing the empty word.

**Problem.** The derivative automaton of a regular expression is finite and accepts exactly the language of the expression.

**How the definition helps.** After reading u, the state contains the empty word exactly when u belongs to L. For finiteness, take a finite deterministic automaton for the expression using Kleene’s theorem (our own argument). Each derivative is the continuation language of one reachable state, so there are only finitely many.

**Wikipedia:** [Brzozowski derivative](https://en.wikipedia.org/wiki/Brzozowski_derivative). It says: “A string u is a member of the string set denoted by a generalized regular expression R if and only if ε is a member of the string set denoted by the derivative u⁻¹R.”

**Sources:**

- [J. A. Brzozowski, Derivatives of regular expressions, Journal of the ACM 11 (1964)](https://doi.org/10.1145/321239.321249)

### Final-automaton semantics makes automaton maps preserve accepted languages

**Remember:** An automaton map commutes with transitions and preserves acceptance, and a final automaton receives a unique such map from every deterministic automaton.

*True by definition. Confidence: medium.* MSC 68Q45 (Formal languages and automata), 68Q70. arXiv cs.FL, cs.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A map between deterministic automata over one alphabet commutes with every letter transition and preserves each state’s accepting or rejecting status. A final automaton receives exactly one such map from each automaton. The image of a state under that map gives its language.

**Problem.** Every map of automata preserves the language accepted from each state.

**How the definition helps.** Composing an automaton map with the target’s final map gives another final map from the source (our own proof). Uniqueness forces it to equal the source’s final map. Identifying final states with languages then gives equality of accepted languages.

**nLab:** [deterministic automaton](https://ncatlab.org/nlab/show/deterministic+automaton). It says: “This power set is precisely the set of all languages over the alphabet Σ”

**Sources:**

- [Jan Rutten, Universal coalgebra: a theory of systems](https://doi.org/10.1016/S0304-3975(00)00056-6)

### Monadic second-order logic makes regular languages closed under bit-track projection

**Remember:** Monadic second-order logic on finite words quantifies over positions and position sets using position order, letter predicates, and set membership.

*True by definition. Confidence: medium.* MSC 68Q45 (Formal languages and automata), 03B70. arXiv cs.FL, cs.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Over finite words, monadic second-order logic quantifies over positions and sets of positions, using their order, letter predicates and set membership. A sentence defines the language of words satisfying it.

**Problem.** Regular languages over letters (a, b), with b a bit, stay regular when the second coordinate is erased.

**How the definition helps.** Erasing the bit amounts to saying that some set of positions marks where the bit was one, an existential set quantifier (our own argument). By the Büchi–Elgot–Trakhtenbrot theorem a regular language has a defining sentence; replace each paired-letter predicate by its visible letter and membership or nonmembership in the set. Quantify the set existentially, and the same theorem makes the result regular.

**Wikipedia:** [Büchi–Elgot–Trakhtenbrot theorem](https://en.wikipedia.org/wiki/B%C3%BCchi%E2%80%93Elgot%E2%80%93Trakhtenbrot_theorem), [Regular language](https://en.wikipedia.org/wiki/Regular_language). It says: “This boils down to induction over ¬, ∧, and existential quantification over monadic predicates. These correspond to complement, intersection, and projection (a restricted kind of homomorphism).”

**Sources:**

- [J. R. Büchi, Weak second-order arithmetic and finite automata, Zeitschrift für mathematische Logik und Grundlagen der Mathematik 6 (1960)](https://doi.org/10.1002/malq.19600060105)

### Muller acceptance lets deterministic automata recognize every ω-regular language

**Remember:** A Muller automaton accepts when the states visited infinitely often form a set in a given family, whereas a Büchi automaton asks only that they meet an accepting set.

*Makes the theorem clean to state or prove.* MSC 68Q45 (Formal languages and automata), 68Q70. arXiv cs.FL, cs.LO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Muller automaton accepts a run exactly when the set of states visited infinitely often is one of a given family of state sets. A Büchi automaton asks only that this set meet a given set of accepting states.

**Problem.** Every ω-regular language, that is, every language of a Büchi automaton, is recognized by a deterministic Muller automaton (McNaughton's theorem).

**How the definition helps.** A Muller family can name exactly which sets of states may recur, which a deterministic Büchi condition cannot (our own explanation). For words with finitely many ones, a two-state automaton remembering the last letter accepts exactly when only the zero state recurs; no deterministic Büchi automaton recognizes this language. McNaughton’s theorem supplies the determinization for every Büchi language.

**Wikipedia:** [Büchi automaton](https://en.wikipedia.org/wiki/B%C3%BCchi_automaton). It says: “But, McNaughton's Theorem and Safra's construction provide algorithms that can translate a Büchi automaton into a deterministic Muller automaton or deterministic Rabin automaton.”

**Sources:**

- [R. McNaughton, Testing and generating infinite sequences by a finite automaton, Information and Control 9 (1966) 521–530](https://doi.org/10.1016/S0019-9958(66)80013-X)

### Observable transitions let output words determine the final state

**Remember:** A stochastic automaton is observable if each state and input-output letter pair has at most one next state with positive transition probability.

*Rules out counterexamples.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A stochastic automaton reads a letter, emits a letter and changes state according to fixed probabilities. Call it observable if each starting state and pair of input and output letters allow at most one next state with positive probability.

**Problem.** In an observable stochastic automaton, a starting state and a possible input and output word pair determine the final state.

**How the definition helps.** In our own proof, each successive input and output pair determines one successor whenever the observed sequence is possible. Repeating this step determines the final state. In our own counterexample, the machine always emits the same letter but chooses between two successors by flipping a coin.

**Paper or page:** [On the Theory of Stochastic Automata](https://arxiv.org/abs/2103.14423v1). It says: “p(y,s′ ∣ x,s) ≠ 0 ⇒ s′ = γ(y,x,s).”

**Sources:**

- [Merve Nur Cakir, Mehwish Saleemi, Karl-Heinz Zimmermann. On the Theory of Stochastic Automata. 2021.](https://arxiv.org/abs/2103.14423v1)

### Parity acceptance complements deterministic automata by shifting every priority

**Remember:** A deterministic parity automaton gives each state a priority number and accepts an infinite word when the least priority seen infinitely often is even.

*True by definition. Confidence: medium.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL, cs.LO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A deterministic parity automaton with complete transitions has exactly one run on each infinite word. Each state has a number, its priority, and the run accepts when the smallest priority seen infinitely often is even.

**Problem.** The complement of a language accepted by a complete deterministic parity automaton has a complete deterministic parity automaton with the same number of states.

**How the definition helps.** Adding one to every priority leaves the run unchanged and flips the parity of its smallest recurring priority, so acceptance becomes its negation (our own). The Büchi rule, that an accepting state recurs infinitely often, cannot be negated by swapping accepting states (our own). To complement all regular languages of infinite words this way, the work moves to turning nondeterministic Büchi automata into deterministic parity automata.

**Wikipedia:** [Ω-automaton](https://en.wikipedia.org/wiki/%CE%A9-automaton). It says: “accepts ρ if and only if the smallest number in Inf(ρ) is even.”

**Sources:** none listed.

### Visibly pushdown automata preserve intersection by synchronizing stack moves

**Remember:** A visibly pushdown automaton splits letters into calls, returns, and internals: it pushes on calls, pops non-empty stacks on returns, and keeps the stack fixed on internals.

*Rules out counterexamples.* MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A visibly pushdown alphabet splits letters into calls, returns and internal letters. A visibly pushdown automaton pushes one symbol on every call and pops one on every return, unless the stack is empty. It leaves the stack unchanged on every internal letter, so the input alone decides each stack move.

**Problem.** Two visibly pushdown languages over the same split alphabet have a visibly pushdown intersection. General context-free languages need not have a context-free intersection.

**How the definition helps.** Over a shared split alphabet, both machines push and pop at the same letters. So one stack of symbol pairs and one pair of control states run them together. Without this, the context-free languages of words aⁱbʲcᵏ with i = j and with j = k intersect in the words with i = j = k (our own counterexample). That intersection is not context-free.

**Wikipedia:** [Nested word](https://en.wikipedia.org/wiki/Nested_word). It says: “For the intersection operation, one can construct a VPA M simulating two given VPAs M₁ and M₂ by a simple product construction”

**Sources:**

- [R. Alur, P. Madhusudan, Visibly pushdown languages, STOC 2004](https://doi.org/10.1145/1007352.1007390)

### Adding parallel or makes the Scott model of PCF fully abstract

**Remember:** A model is fully abstract when equal meanings match equal closing observations; parallel or gives true if either argument is true, false if both are false, else diverges.

*Rules out counterexamples.* MSC 68Q55 (Semantics in the theory of computing), 06B35, 68N18. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A model is fully abstract if two terms of the same type have equal meanings exactly when all closing observation contexts give identical observable results. Parallel or returns true if either Boolean argument is true, false if both are false, and otherwise diverges.

**Problem.** Scott's model of PCF, built from domains and continuous functions, is not fully abstract (Plotkin). It becomes fully abstract once parallel or is added to the language.

**How the definition helps.** Parallel or supplies a context distinguishing Plotkin’s counterexample terms, whose meanings differ although sequential PCF contexts cannot distinguish them (our own explanation). Plotkin’s finite definability result for the extended language then yields full abstraction of the model.

**Wikipedia:** [Programming Computable Functions](https://en.wikipedia.org/wiki/Programming_Computable_Functions), [Denotational semantics](https://en.wikipedia.org/wiki/Denotational_semantics). It says: “This model is not fully abstract for PCF; but it is fully abstract for the language obtained by adding a parallel or operator to PCF.”

**Sources:**

- [G. D. Plotkin, LCF considered as a programming language, Theoretical Computer Science 5 (1977) 223–255](https://doi.org/10.1016/0304-3975(77)90044-5)
- [R. Milner, Fully abstract models of typed λ-calculi, Theoretical Computer Science 4 (1977) 1–22](https://doi.org/10.1016/0304-3975(77)90053-6)

### Compositional and adequate semantics turns equal meanings into identical observations

**Remember:** Adequacy ties closed numeric results to meaning, compositionality bases context meaning on phrase meaning alone, and observational equivalence matches closing numeric contexts.

*True by definition.* MSC 68Q55 (Semantics in the theory of computing), 68N18. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Two same-type PCF phrases are observationally equivalent if every closing numeric context gives both the same numeral or makes both diverge. A semantics is adequate if each closed numeric program evaluates to a numeral n exactly when its meaning is n. It is compositional if the meaning of a context filled with a phrase depends only on the meaning of the phrase.

**Problem.** Under an adequate and compositional semantics of PCF, a typed functional language with recursion, phrases of the same type with equal meanings are observationally equivalent. This includes agreement about whether a numeric observation terminates.

**How the definition helps.** Compositionality keeps equal meanings equal inside any context, and adequacy turns equal meanings of closed programs into equal observations (our own). The work moves into proving adequacy for the model (our own). Equal observations need not imply equal meanings (our own).

**Wikipedia:** [Denotational semantics](https://en.wikipedia.org/wiki/Denotational_semantics). It says: “An important tenet of denotational semantics is that semantics should be compositional: the denotation of a program phrase should be built out of the denotations of its subphrases.”

**Sources:**

- [G. D. Plotkin, LCF considered as a programming language, Theoretical Computer Science 5 (1977)](https://doi.org/10.1016/0304-3975(77)90044-5)

### Compositional semantics makes replacing equal-meaning subprograms safe by definition

**Remember:** Compositional semantics assigns each program constructor a fixed operation that computes the whole program's meaning from the meanings of its parts.

*True by definition.* MSC 68Q55 (Semantics in the theory of computing), 68N15. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A denotational semantics gives each well-typed program a mathematical object, its meaning. It is compositional when each way of building a program from parts has a fixed operation on meanings. That operation computes the meaning of the whole program from the meanings of the parts.

**Problem.** In a compositional semantics, replacing a subprogram by one with the same meaning keeps the meaning of the whole program.

**How the definition helps.** Each program constructor applies a fixed operation to the meanings of its parts. Replacing an argument by an equal meaning therefore leaves the result equal. Induction on the surrounding program carries this equality to the whole program (our own proof).

**nLab:** [denotational semantics](https://ncatlab.org/nlab/show/denotational+semantics). It says: “the semantics of terms constructed from sub-terms is correspondingly built from the semantics of these sub-terms.”

**Sources:**

- [Dana S. Scott and Christopher Strachey, Toward a Mathematical Semantics for Computer Languages](https://www.cs.ox.ac.uk/files/3228/PRG06.pdf)

### Interpreting function types as exponentials validates applying lambda abstractions

**Remember:** An exponential Yˣ has an evaluation map ev: Yˣ × X → Y through which every f: Z × X → Y factors as ev ∘ (g × idₓ) for a unique curried map g: Z → Yˣ.

*True by definition.* MSC 68Q55 (Semantics in the theory of computing), 18C50. arXiv cs.LO, cs.PL. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** An exponential Yˣ is an object of maps from X to Y with an evaluation map ev: Yˣ × X → Y. Each f: Z × X → Y equals ev ∘ (g × idₓ) for exactly one g: Z → Yˣ. This g is the curried form of f, and lambda abstraction denotes it.

**Problem.** In this semantics, applying a lambda abstraction to an argument has the same meaning as substituting the argument into its body.

**How the definition helps.** The evaluation equation recovers the body’s meaning from its curried map. Composing with the argument’s meaning supplies the value for the bound variable. The substitution lemma identifies that composite with the substituted body’s meaning (our own explanation).

**nLab:** [cartesian closed category](https://ncatlab.org/nlab/show/cartesian+closed+category). It says: “the universal property of Yˣ may be phrased thus: given any ψ: Z × X → Y, there exists a unique map”

**Sources:** none listed.

### Testing in all contexts makes contextual equivalence a congruence by definition

**Remember:** Two same-type terms are contextually equivalent when every well-typed one-hole program context closing both at an observable type yields identical observations.

*True by definition.* MSC 68Q55 (Semantics in the theory of computing), 68N15. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A context is a program with one hole. Two terms of the same type are contextually equivalent if every well-typed context that closes both at an observable type gives identical observations for both.

**Problem.** If two terms are contextually equivalent, then so are their results in any well-typed context.

**How the definition helps.** Any closing observation context around the two larger terms composes with their shared inner context to give a closing context for the original terms. Contextual equivalence gives equal observations in that composite context (our own proof).

**Wikipedia:** [Observational equivalence](https://en.wikipedia.org/wiki/Observational_equivalence). It says: “in all contexts C\[...\] where C\[M\] is a valid term, it is the case that C\[N\] is also a valid term with the same value.”

**Sources:** none listed.

### Every property is a safety property intersected with a liveness property

**Remember:** For infinite executions, safety means every violation has an unrepairable finite prefix, and liveness means every finite prefix extends into the property.

*Makes the theorem clean to state or prove.* MSC 68Q60 (Specification and verification (program logics, model checking, etc.)), 68Q85. arXiv cs.LO, cs.DC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A property is a set of infinite executions, that is, sequences of program states. It is a safety property if every execution that violates it has a finite prefix that no continuation can repair. It is a liveness property if every finite prefix can be extended to an execution that has the property.

**Problem.** Every property is the intersection of a safety property and a liveness property (Alpern and Schneider).

**How the definition helps.** Given a property P, let S be the set of executions whose every finite prefix extends into P. An execution outside S has a prefix that cannot extend into P, so S is a safety property (our own proof). Let L be P together with all executions outside S. Each prefix extends into P or only into executions outside S, so L is a liveness property, and S ∩ L = P.

**Wikipedia:** [Safety and liveness properties](https://en.wikipedia.org/wiki/Safety_and_liveness_properties). It says: “Alpern and Schneider gives the formal definition for liveness, accompanied by a proof that all properties can be constructed using safety properties and liveness properties.”

**Sources:**

- [B. Alpern and F. B. Schneider, Defining liveness, Information Processing Letters 21 (1985) 181–185](https://doi.org/10.1016/0020-0190(85)90056-0)

### The separating conjunction makes the frame rule sound for pointer programs

**Remember:** Separating conjunction P ∗ R holds when a heap splits into disjoint heaps satisfying P and R, and {P} C {Q} requires safe execution from P ending in Q if it terminates.

*Makes the theorem clean to state or prove.* MSC 68Q60 (Specification and verification (program logics, model checking, etc.)), 03B47. arXiv cs.LO, cs.PL. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A heap satisfies the separating conjunction P ∗ R if it splits into two disjoint heaps, one satisfying P and the other satisfying R. A valid partial-correctness triple {P} C {Q} requires safe execution from every P-state and a Q-state after every terminating execution.

**Problem.** For local commands, if {P} C {Q} holds and C modifies no free variable of R, then {P ∗ R} C {Q ∗ R} holds. This frame rule reuses a proof in a larger heap.

**How the definition helps.** Locality lets a safe execution on the P-heap extend to the larger heap while preserving the disjoint R-heap. The side condition preserves the variable values on which R depends. After termination the two heaps thus satisfy Q ∗ R (our own explanation).

**Wikipedia:** [Separation logic](https://en.wikipedia.org/wiki/Separation_logic). It says: “It says that a program that executes safely in a small state (satisfying P), can also execute in any bigger state (satisfying P ∗ R) and that its execution will not affect the additional part of the state”

**Sources:**

- [J. C. Reynolds, Separation logic: a logic for shared mutable data structures, LICS 2002](https://doi.org/10.1109/LICS.2002.1029817)

### Weakest liberal preconditions give Hoare logic a relative completeness proof

**Remember:** A Hoare triple {P} S {R} sends P-states that stop into R, and the weakest liberal precondition holds where S diverges or stops in R.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 68Q60 (Specification and verification (program logics, model checking, etc.)), 03B70. arXiv cs.LO, cs.PL. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A partial-correctness Hoare triple {P} S {R} says that from a state satisfying P, if S stops, it stops in a state satisfying R. The weakest liberal precondition of S and R holds exactly in the states from which S runs forever or stops in a state satisfying R.

**Problem.** For a standard while language, assume the assertion language can express every weakest liberal precondition. Then Hoare logic proves all true partial-correctness triples if it may use all true assertions in the underlying arithmetic.

**How the definition helps.** The weakest liberal precondition supplies every missing middle assertion and loop invariant in Cook’s relative completeness proof (our own explanation). For a sequence, use the second command’s weakest liberal precondition in the middle; for a loop, use the whole loop’s weakest liberal precondition as invariant. Structural induction proves each weakest triple, and the consequence rule gives every true triple.

**Wikipedia:** [Predicate transformer semantics](https://en.wikipedia.org/wiki/Predicate_transformer_semantics). It says: “wlp(S, R), which yields the weakest condition under which S either does not terminate or establishes R.”

**Sources:**

- [S. A. Cook, Soundness and completeness of an axiom system for program verification, SIAM Journal on Computing 7 (1978)](https://doi.org/10.1137/0207005)

### Widening operators make abstract interpretation terminate on infinite lattices

**Remember:** A widening ∇ upper-bounds x and y so that for every increasing sequence yₙ, the iterates x₀ = ⊥, xₙ₊₁ = xₙ ∇ yₙ stabilize.

*True by definition.* MSC 68Q60 (Specification and verification (program logics, model checking, etc.)), 06B35. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** On a complete lattice with bottom ⊥, a widening ∇ jumps upward fast enough to stop: x ∇ y lies above both x and y. For every increasing sequence yₙ, the sequence x₀ = ⊥, xₙ₊₁ = xₙ ∇ yₙ must eventually be constant.

**Problem.** For a monotone lattice endomap f, the iteration x₀ = ⊥, xₙ₊₁ = xₙ ∇ f(xₙ) stabilizes even in the presence of infinite increasing chains. Its final value bounds the least fixed point of f from above.

**How the definition helps.** Each iterate bounds its predecessor, so monotonicity makes f(xₙ) increasing and the widening condition gives stabilization (our own argument). At the stable value x, the upper-bound condition gives f(x) ≤ x. Knaster–Tarski places the least fixed point below every such x.

**Wikipedia:** [Abstract interpretation](https://en.wikipedia.org/wiki/Abstract_interpretation). It says: “For any ascending sequence (y′ₙ)ₙ≥₀, the sequence defined by x′₀ := ⊥ and x′ₙ₊₁ := x′ₙ ∇ y′ₙ is ultimately stationary.”

**Sources:**

- [P. Cousot and R. Cousot, Abstract interpretation: a unified lattice model for static analysis of programs by construction or approximation of fixpoints, POPL 1977](https://doi.org/10.1145/512950.512973)

### A prefix and suffix matrix gives the smallest weighted automaton

**Remember:** A weighted automaton scores words by multiplying letter matrices between a start row and end column, while the Hankel matrix stores each prefix-plus-suffix score.

*Makes the theorem clean to state or prove.* MSC 68Q70 (Algebraic theory of languages and automata), 68Q45. arXiv cs.FL. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A weighted automaton gives a word a real score by multiplying one matrix per letter between a start row and an end column. The Hankel matrix of a score function has one row per prefix and one column per suffix. Its entry is the score of the prefix followed by the suffix, so each row records a prefix’s future scores.

**Problem.** A real word score comes from a finite weighted automaton exactly when its Hankel matrix has finite rank. That rank is the smallest possible state dimension.

**How the definition helps.** Appending a letter acts linearly on Hankel rows, so a basis of the row space gives transition matrices (our own proof). The empty prefix gives the start row and the empty suffix gives the end column. Conversely, an automaton writes each Hankel entry as a prefix row vector times a suffix column vector. So its dimension bounds the rank, which proves minimality.

**Paper or page:** [Neural Network Based Nonlinear Weighted Finite Automata](https://arxiv.org/abs/1709.04380v2). It says: “For any f : Σ∗ → ℝ, rank(f) = rank(H𝒇).”

**Sources:** none listed.

### Aperiodic syntactic monoids let us decide whether automata recognize star-free languages

**Remember:** A finite monoid is aperiodic if some n gives xⁿ = xⁿ⁺¹ for all x, and a language's syntactic monoid comprises the state maps words induce on its minimal automaton.

*True by definition. Confidence: medium.* MSC 68Q70 (Algebraic theory of languages and automata), 20M35. arXiv cs.FL. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A finite monoid is aperiodic if powers settle without cycling: some n gives xⁿ = xⁿ⁺¹ for every element x. The syntactic monoid of a regular language is the finite monoid of state maps that words induce on its minimal deterministic automaton.

**Problem.** Given a finite automaton, one can decide whether its language has a star-free expression, one built from letters by union, concatenation and complement without star.

**How the definition helps.** By Schützenberger’s theorem, a language is star-free exactly when its syntactic monoid is aperiodic, so it suffices to test aperiodicity. Minimize the automaton and generate the monoid of state maps from its letters (our own procedure). For a monoid of size n, test xⁿ = xⁿ⁺¹ for each x, since by then every power sequence has entered its cycle.

**Wikipedia:** [Star-free language](https://en.wikipedia.org/wiki/Star-free_language), [Syntactic monoid](https://en.wikipedia.org/wiki/Syntactic_monoid). It says: “Marcel-Paul Schützenberger characterized star-free languages as those with aperiodic syntactic monoids.”

**Sources:**

- [M.-P. Schützenberger, On finite monoids having only trivial subgroups, Information and Control 8 (1965)](https://doi.org/10.1016/s0019-9958(65)90108-7)

### Finite monoid tests let rational sets survive intersection

**Remember:** A monoid subset is recognizable as a preimage under a homomorphism to a finite monoid, and rational as start-to-end path label products in a finite labelled graph.

*True by definition.* MSC 68Q70 (Algebraic theory of languages and automata), 68Q45. arXiv cs.FL. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A subset of a monoid is recognizable if it is the preimage of some subset under a homomorphism to a finite monoid. It is rational if it consists of the label products along paths from a start vertex to chosen end vertices of a finite edge-labelled graph.

**Problem.** Intersecting a rational subset of a monoid with a recognizable subset gives a rational subset.

**How the definition helps.** A path can carry the finite-monoid image of its product, so one product graph checks both conditions at once (our own proof). Pair each vertex with an element of the finite monoid, start at the identity, and multiply by each edge label’s image. Accept at end vertices whose stored element lies in the recognizing subset.

**Wikipedia:** [Rational set](https://en.wikipedia.org/wiki/Rational_set). It says: “The intersection of a rational subset and a recognizable subset is rational.”

**Sources:** none listed.

### Finite-monoid recognition preserves recognizability under inverse homomorphisms

**Remember:** A monoid subset S is recognizable when S = ψ⁻¹(T) for a homomorphism ψ into a finite monoid and some subset T there.

*True by definition.* MSC 68Q70 (Algebraic theory of languages and automata), 20M35. arXiv cs.FL, math.GR. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A subset S of a monoid is recognizable if a homomorphism ψ into a finite monoid decides it: S = ψ⁻¹(T) for some subset T there. For words under concatenation, these are exactly the languages of finite automata.

**Problem.** If φ is a homomorphism from the monoid N to the monoid M and S is recognizable in M, then φ⁻¹(S) is recognizable in N.

**How the definition helps.** If S = ψ⁻¹(T), then φ⁻¹(S) = (ψ ∘ φ)⁻¹(T), and ψ ∘ φ still maps into the same finite monoid (our own proof).

**Wikipedia:** [Recognizable set](https://en.wikipedia.org/wiki/Recognizable_set), [Regular language](https://en.wikipedia.org/wiki/Regular_language). It says: “Recognizable sets are closed under inverse of homomorphisms. I.e. if N and M are monoids and φ:N→M is a homomorphism then if S∈REC(M) then φ⁻¹(S)={x∣φ(x)∈S}∈REC(N).”

**Sources:** none listed.

### Implications for the star give regular expressions a finite complete axiom system

**Remember:** A Kleene algebra is an idempotent semiring ordered by a + b = b where 1 + aa\* ≤ a\*, 1 + a\*a ≤ a\*, ax ≤ x implies a\*x ≤ x, and xa ≤ x implies xa\* ≤ x.

*Makes the theorem clean to state or prove.* MSC 68Q70 (Algebraic theory of languages and automata), 68Q45. arXiv cs.FL, cs.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A Kleene algebra is an idempotent semiring with a star operation, ordered by a ≤ b when a + b = b. It satisfies 1 + aa\* ≤ a\* and 1 + a\*a ≤ a\*. It also satisfies two induction rules, which are implications: ax ≤ x implies a\*x ≤ x, and xa ≤ x implies xa\* ≤ x.

**Problem.** The Kleene algebra axioms are complete, so every true equation between regular expressions can be derived from them (Kozen, 1994).

**How the definition helps.** The induction implications capture repetition of any length with finitely many rules, which equations alone cannot do (our own explanation). Redko proved that no finite set of equations is complete, and Kozen’s theorem proves that these axioms derive every regular-language identity.

**Wikipedia:** [Kleene algebra](https://en.wikipedia.org/wiki/Kleene_algebra). It says: “Redko proved that no finite set of equational axioms can characterize the algebra of regular languages.”

**Sources:**

- [D. Kozen, A completeness theorem for Kleene algebras and the algebra of regular events, Information and Computation 110 (1994) 366–390](https://doi.org/10.1006/inco.1994.1037)

### Balanced counts preserve the uniform distribution

**Remember:** An update is balanced if on every finite window of cells, every output pattern has equally many preimage assignments on the window's input neighborhood.

*True by definition. Confidence: medium.* MSC 68Q80 (Cellular automata (computational aspects)). arXiv nlin.CG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The input neighborhood of a finite window of cells is the set of cells that the update reads to compute the window. An update is balanced if, on every finite window, each output pattern has equally many preimages among the assignments to the input neighborhood.

**Problem.** A finite-range update on a finite alphabet preserves the uniform independent distribution exactly when it is balanced.

**How the definition helps.** Under the uniform independent law every assignment on a finite input neighborhood is equally likely, so each output pattern’s probability is proportional to its preimage count (our own proof). The output law is uniform on a window exactly when these counts agree. Finite-window probabilities determine the whole distribution.

**Paper or page:** [Reversibility, balance and expansivity of non-uniform cellular automata](https://arxiv.org/abs/2507.06896). It says: “The uniform probability measure μ is invariant under Hθ.”

**Sources:**

- [Reversibility, balance and expansivity of non-uniform cellular automata](https://arxiv.org/abs/2507.06896)

### Finite windows detect surjectivity

**Remember:** An update passes the box test on a finite box B when every pattern on B arises as the output of some assignment on B's input neighborhood.

*Makes the theorem clean to state or prove.* MSC 68Q80 (Cellular automata (computational aspects)). arXiv nlin.CG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The input neighborhood of a finite box B is the set of cells that the update reads when it updates B. An update passes the box test on B if every pattern on B is the output of some assignment on that input neighborhood.

**Problem.** A finite-range update on the full grid ℤᵈ over a finite alphabet is onto exactly when it passes the box test on every finite box.

**How the definition helps.** Compactness turns success on every box into one global preimage (our own proof). For a target configuration, the inputs matching it on growing boxes form nested nonempty closed sets, so their intersection holds a preimage. Conversely, a global preimage of any extension of a box pattern restricts to a preimage of that pattern.

**Paper or page:** [On the surjunctivity and the Garden of Eden theorem for non-uniform cellular automata](https://arxiv.org/abs/2507.06987). It says: “The $d$-dimensional global update rule $H\_\\theta $ is surjective if and only if the partial update rule $H<sub>\\theta \|C</sub>$ is surjective for all hypercubes $C\\subseteq \\mathbb{Z} ^d$”

**Sources:**

- [On the surjunctivity and the Garden of Eden theorem for non-uniform cellular automata](https://arxiv.org/abs/2507.06987)

### Pre-injectivity detects finite collisions

**Remember:** A cellular automaton updates cells by one finite-neighborhood rule and is pre-injective if distinct inputs differing at finitely many cells have different outputs.

*Rules out counterexamples.* MSC 68Q80 (Cellular automata (computational aspects)). arXiv nlin.CG. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A cellular automaton updates every cell by one rule on a fixed finite neighborhood. It is pre-injective if two different inputs that differ at only finitely many cells always have different outputs.

**Problem.** On the full grid ℤᵈ with a finite alphabet, surjectivity is equivalent to pre-injectivity.

**How the definition helps.** A finite collision could be copied into many disjoint boxes, leaving too few outputs to reach every pattern; the Garden of Eden counting argument makes this exact (our own explanation). Injectivity would be too strong a condition. On ℤ, adding each bit to its right neighbor modulo two sends both constant inputs to zero, yet it is onto.

**Paper or page:** [On the surjunctivity and the Garden of Eden theorem for non-uniform cellular automata](https://arxiv.org/abs/2507.06987). It says: “The NUCA Hθ is surjective if and only if it is pre-injective.”

**Sources:**

- [On the surjunctivity and the Garden of Eden theorem for non-uniform cellular automata](https://arxiv.org/abs/2507.06987)

### Bisimilarity as the union of all bisimulations gives proof by coinduction

**Remember:** A bisimulation R relates states whose every step is matched by a same-label step to R-related targets; two states are bisimilar if some bisimulation relates them.

*True by definition.* MSC 68Q85 (Models and methods for concurrent and distributed computing (process algebras, bisimulation, transition nets, etc.)), 03B45. arXiv cs.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A relation R on labelled states is a bisimulation if states p and q related by R always match each other’s steps. That is, each step of p or q has a same-label step of the other, and R relates p’s target to q’s target. Two states are bisimilar if some bisimulation relates them.

**Problem.** Bisimilarity is the largest bisimulation, and it is an equivalence relation. So to prove two states bisimilar, it is enough to give one bisimulation that relates them.

**How the definition helps.** Bisimilarity is the union of all bisimulations, and a union of bisimulations is again one, so it is the largest. Identity, converse and composition preserve the matching condition, which gives reflexivity, symmetry and transitivity (our own argument).

**Wikipedia:** [Bisimulation](https://en.wikipedia.org/wiki/Bisimulation). It says: “Since it is the union of all bisimulations, it is the unique largest bisimulation.”

**Sources:**

- [D. Park, Concurrency and automata on infinite sequences, in Theoretical Computer Science, LNCS 104, Springer 1981, 167–183](https://doi.org/10.1007/BFb0017309)

### Compatible configurations can merge

**Remember:** A configuration is a cause-closed set of events with no conflicting pair, where consistency means no two events conflict.

*Rules out counterexamples.* MSC 68Q85 (Models and methods for concurrent and distributed computing (process algebras, bisimulation, transition nets, etc.)), 68M14. arXiv cs.DC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A configuration is a set of events that contains every cause of each of its events and no conflicting pair. An extension of a configuration is any configuration that contains it. Conflict is binary, so a set of events is consistent exactly when no two of its events conflict.

**Problem.** Two configurations in a binary conflict model have a common extension exactly when no event in one conflicts with an event in the other. Their union is then the least common extension.

**How the definition helps.** The union of two configurations already contains all causes, so it is a configuration exactly when it has no conflicting pair (our own argument). Any common extension contains the union, so it also contains any such pair. Without binary conflict, three events could be forbidden together although every pair is allowed.

**nLab:** [event structure](https://ncatlab.org/nlab/show/event+structure). It says: “pairwise consistency implies mutual consistency.”

**Sources:** none listed.

### Defining behavior by a terminal coalgebra makes bisimilar states behave equally

**Remember:** The terminal F-coalgebra receives a unique map h with d ∘ h = F(h) ∘ c from each coalgebra c: X → F(X), giving each state its behavior.

*True by definition. Confidence: medium.* MSC 68Q85 (Models and methods for concurrent and distributed computing (process algebras, bisimulation, transition nets, etc.)), 68Q55. arXiv cs.LO, math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a set functor F, a coalgebra is a state set X with a map c: X → F(X). A coalgebra map h from (X,c) to (Y,d) is a function with d ∘ h = F(h) ∘ c. A terminal coalgebra receives exactly one coalgebra map from each coalgebra, and the image of a state is its behavior.

**Problem.** A bisimulation between two coalgebras is a relation on their states with a coalgebra structure that makes both projections coalgebra maps. Each related pair then has states with equal behavior.

**How the definition helps.** From the bisimulation there are two coalgebra maps to the terminal coalgebra, each projection followed by a behavior map (our own application). Uniqueness makes them equal, so each related pair has equal behaviors.

**nLab:** [terminal coalgebra for an endofunctor](https://ncatlab.org/nlab/show/terminal+coalgebra+for+an+endofunctor). It says: “By terminality of x, there is a unique coalgebra map f: F x → x.”

**Sources:**

- [Jan Rutten, Universal coalgebra: a theory of systems](https://doi.org/10.1016/S0304-3975(00)00056-6)

### Defining bisimilarity as equal final behavior makes it an equivalence relation

**Remember:** States in finitely branching labelled transition systems are behaviorally equivalent when their images under the unique map to the final system match.

*True by definition. Confidence: medium.* MSC 68Q85 (Models and methods for concurrent and distributed computing (process algebras, bisimulation, transition nets, etc.)), 68Q55. arXiv cs.LO, cs.FL. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A finitely branching labelled transition system gives each state a finite set of labelled successors. The final such system receives exactly one structure-preserving map from every such system, and the image of a state is its behavior. Two states are behaviorally equivalent if they have equal behaviors.

**Problem.** Strong bisimilarity on a finitely branching labelled transition system is an equivalence relation.

**How the definition helps.** Equality of images under one map is reflexive, symmetric and transitive. For finitely branching systems, the final system exists and behavioral equivalence coincides with strong bisimilarity (our own application of Rutten’s coalgebraic characterization).

**Wikipedia:** [Bisimulation](https://en.wikipedia.org/wiki/Bisimulation). It says: “the relation of bisimilarity—the join of all bisimulations—is an equivalence relation”

**Sources:**

- [Jan Rutten, Universal coalgebra: a theory of systems](https://doi.org/10.1016/S0304-3975(00)00056-6)

### Defining bisimulations by relation inclusions makes their composites bisimulations

**Remember:** With RS meaning first R then S and Tₐ the a-step relation, R is a bisimulation when RTₐ ⊆ TₐR and R⁻¹Tₐ ⊆ TₐR⁻¹ for all labels a.

*True by definition. Confidence: medium.* MSC 68Q85 (Models and methods for concurrent and distributed computing (process algebras, bisimulation, transition nets, etc.)), 68Q55. arXiv cs.LO, cs.FL. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let Tₐ relate each state to its a-successors, and write RS for “first R, then S”. A relation R is a bisimulation if each step can be pushed past it in both directions: RTₐ ⊆ TₐR and R⁻¹Tₐ ⊆ TₐR⁻¹ for every label a.

**Problem.** The composite of two strong bisimulations on one labelled transition system is a strong bisimulation.

**How the definition helps.** Pushing a step past S and then past R pushes it past RS (our own proof): (RS)T = R(ST) ⊆ R(TS) = (RT)S ⊆ T(RS). Since (RS)⁻¹ = S⁻¹R⁻¹, the same argument gives the converse inclusion.

**Wikipedia:** [Bisimulation](https://en.wikipedia.org/wiki/Bisimulation). It says: “Bisimulation can be defined in terms of composition of relations as follows.”

**Sources:** none listed.

### Finite branching makes modal logic separate every pair of non-bisimilar states

**Remember:** A finitely branching labelled transition system gives each state finitely many successors per label, and a bisimulation matches labelled steps while keeping states related.

*Rules out counterexamples.* MSC 68Q85 (Models and methods for concurrent and distributed computing (process algebras, bisimulation, transition nets, etc.)), 03B45. arXiv cs.LO, math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A labelled transition system is finitely branching if each state has only finitely many successors for each label. A bisimulation relates states that can match each other’s labelled steps and stay related.

**Problem.** In a finitely branching labelled transition system, two states are bisimilar exactly when they satisfy the same modal formulas. A modal formula combines, by negation and conjunction, statements that some step with a given label reaches a state satisfying a formula.

**How the definition helps.** If a successor of one state had no modally equivalent match, finite branching would let one conjunction separate it from all candidate successors of the other state (our own proof). Under the action diamond, that conjunction would separate the two states, and induction on formulas gives the converse. Without finite branching, a root with paths of every finite length, with and without an extra infinite path, gives modally equivalent states that are not bisimilar.

**Paper or page:** [Quantitative Hennessy-Milner Theorems via Notions of Density](https://arxiv.org/abs/2207.09187v2). It says: “The classical Hennessy-Milner theorem is an important tool in the analysis of concurrent processes; it guarantees that any two non-bisimilar states in finitely branching labelled transition systems can be distinguished by a modal formula.”

**Sources:**

- [Jonas Forster, Sergey Goncharov, Dirk Hofmann, Pedro Nora, Lutz Schröder, Paul Wild, Quantitative Hennessy-Milner Theorems via Notions of Density, arXiv:2207.09187 (2022)](https://arxiv.org/abs/2207.09187v2)
- [Matthew Hennessy, Robin Milner, Algebraic laws for nondeterminism and concurrency, Journal of the ACM 32 (1985)](https://doi.org/10.1145/2455.2460)

### Trace orders forget independent swaps

**Remember:** With a symmetric independence relation on distinct action types, the trace order of a finite execution reflexively and transitively closes execution order on dependent pairs.

*True by definition. Confidence: medium.* MSC 68Q85 (Models and methods for concurrent and distributed computing (process algebras, bisimulation, transition nets, etc.)), 68R15. arXiv cs.DC, cs.DM. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A trace alphabet marks some pairs of distinct action types as independent, symmetrically. The trace order of a finite execution orders each pair of occurrences with dependent types by when they occur, then closes reflexively and transitively.

**Problem.** Two finite action sequences give the same trace order up to a label-preserving isomorphism exactly when swaps of adjacent independent actions connect them.

**How the definition helps.** Swapping adjacent independent occurrences keeps every dependent pair in order, so it keeps the trace order (our own proof). Conversely, given an isomorphism, move the occurrence matched with the other sequence’s first one to the front. It is minimal, so it passes only incomparable occurrences, whose types must be independent; repeat on the rest.

**nLab:** [trace alphabet](https://ncatlab.org/nlab/show/trace+alphabet), [Mazurkiewicz trace](https://ncatlab.org/nlab/show/Mazurkiewicz+trace). It says: “Its models are based on labelled posets, the labelling being by a trace alphabet.”

**Sources:** none listed.

### Bag subtrees bound covers

**Remember:** A tree decomposition of a finite graph assigns vertex bags to a finite tree's nodes so every edge shares a bag and each vertex's bags form a nonempty connected subtree.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 68R10 (Graph theory (including graph drawing) in computer science), 05C85. arXiv cs.DS, cs.DM. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A tree decomposition of a finite graph assigns a set of vertices, called a bag, to each node of a finite tree. Each edge of the graph must lie inside some bag. The bags that contain any one vertex must form a nonempty connected subtree.

**Problem.** In any tree decomposition, a nonempty set of vertices can be covered by at most α bags. Here α is the largest number of pairwise nonadjacent vertices in that set.

**How the definition helps.** Root the tree and repeatedly pick a vertex of the set whose subtree has the deepest top node (our own proof). After each pick, drop every vertex whose subtree contains that top. A remaining subtree that met a chosen one would contain its top, so the chosen subtrees are disjoint and their vertices share no bag. Hence the chosen vertices are pairwise nonadjacent, so at most α bags cover the set, which strengthens the quoted bound 2α − 1.

**Paper or page:** [Computing Tree Decompositions with Small Independence Number](https://arxiv.org/abs/2207.09993v4). It says: “Then W is covered by a set of at most 2α(W)−1 bags of 𝒯.”

**Sources:**

- [Clément Dallard, Fedor V. Fomin, Petr A. Golovach, Tuukka Korhonen, Martin Milanič, Computing Tree Decompositions with Small Independence Number, arXiv:2207.09993v4](https://arxiv.org/abs/2207.09993v4)

### Vertex merging counts restricted maps

**Remember:** A restricted graph map preserves adjacency and separates pairs joined in a restriction graph, whose edges merge connected vertices in the quotient graph.

*Makes the theorem clean to state or prove.* MSC 68R10 (Graph theory (including graph drawing) in computer science), 05C60. arXiv cs.DM, cs.DS. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A restricted graph map sends adjacent vertices to adjacent vertices and gives different images to the source pairs joined in a separate graph of restrictions. The quotient graph of a set of restriction edges merges the vertices that those edges connect.

**Problem.** The number of restricted graph maps is an alternating sum of ordinary graph map counts from quotient graphs.

**How the definition helps.** The graph maps equal on a set of restriction edges are exactly the graph maps from its quotient graph. So inclusion–exclusion over the forbidden equalities counts restricted maps by ordinary counts from quotient graphs (our own derivation). A set of m restriction edges contributes sign (−1)ᵐ. Grouping edge sets that merge the same partition gives the quoted coefficients.

**Paper or page:** [Counting Restricted Homomorphisms via Möbius Inversion over Matroid Lattices](https://arxiv.org/abs/1706.08414v1). It says: “\\\# \\mathsf{Hom}\_\\tau (H,G)=\\sum <sub>\\rho \\geq \\emptyset </sub> \\mu (\\emptyset ,\\rho )\\cdot \\\# \\mathsf{Hom}(H/\\rho ,G)”

**Sources:**

- [Counting Restricted Homomorphisms via Möbius Inversion over Matroid Lattices](https://arxiv.org/abs/1706.08414v1)

### A kernel replaces feature vectors in inner product algorithms

**Remember:** A real kernel k on X is symmetric with positive semidefinite matrices on finite lists, and a feature map Φ into an inner product space gives ⟨Φ(x), Φ(y)⟩ = k(x, y).

*True by definition.* MSC 68T05 (Learning and adaptive systems in artificial intelligence), 46E22. arXiv cs.LG, stat.ML. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A real kernel on X is a symmetric function k whose matrix on every finite list of points is positive semidefinite. A feature map for k is a map Φ from X into an inner product space with ⟨Φ(x), Φ(y)⟩ = k(x,y) for all x, y.

**Problem.** Any algorithm whose only access to the feature vectors is through their pairwise inner products gives the same result from the kernel matrix.

**How the definition helps.** The kernel values are exactly the inner products the algorithm uses, so it runs unchanged on the kernel matrix. The positive semidefinite condition guarantees that a feature space exists, by the reproducing kernel Hilbert space construction (our own). One must still check that a given algorithm uses only inner products (our own).

**nLab:** [kernel method](https://ncatlab.org/nlab/show/kernel+method). It says: “Many linear algebra techniques in H just involve the inner product, and so can be conducted as a form of nonlinear algebra back in X, using the 'kernel trick'.”

**Sources:** none listed.

### Littlestone trees let an adversary force mistakes

**Remember:** A Littlestone tree is an infinite full binary tree of inputs with distinct edge labels at each node such that some function in the class matches every finite root path.

*True by definition.* MSC 68T05 (Learning and adaptive systems in artificial intelligence), 68Q32. arXiv cs.LG. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Littlestone tree for a class of functions is an infinite full binary tree whose nodes carry inputs. The two outgoing edges at each node carry distinct labels. Along every finite path from the root, some function in the class gives each node’s input the label of the edge taken.

**Problem.** If a class of functions has a Littlestone tree, an adaptive adversary can force a learner to make a mistake in every round. Every finite sequence that the adversary reveals stays consistent with some function in the class.

**How the definition helps.** At each node the adversary can take an edge whose label differs from the learner’s prediction (our own proof). Revealing that label forces a mistake. The path condition guarantees a consistent function after every finite number of rounds.

**Paper or page:** [Multiclass Learnability Beyond the PAC Framework: Universal Rates and Partial Concept Classes](https://arxiv.org/abs/2210.02297v3). It says: “If ℋ has an infinite multiclass Littlestone tree, then there is a strategy for the adversary that forces any learner to make a mistake in every round.”

**Sources:** none listed.

### Potential differences preserve the best policies

**Remember:** Potential-based reward shaping assigns each state a potential, zero at terminal states, and adds the next state's potential minus the current state's to each reward.

*Rules out counterexamples.* MSC 68T05 (Learning and adaptive systems in artificial intelligence), 90C40. arXiv cs.LG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Potential-based reward shaping gives each state a real number, its potential, which is zero at every terminal state. It adds to each reward the potential of the next state minus the potential of the current state.

**Problem.** Suppose every policy, a rule for choosing actions, starts in the same state, reaches a terminal state almost surely and has finite expected total reward. Then potential-based reward shaping preserves the ordering of policies by expected total reward.

**How the definition helps.** Along any run to a terminal state, the added terms telescope to minus the starting potential (our own proof). So every policy gets the same total adjustment, and the ordering is unchanged. A change of another kind can reverse the ordering (our own counterexample). If two actions end the task with rewards zero and one, adding two to the first reward reverses their ranking.

**Paper or page:** [Hierarchical Potential-based Reward Shaping from Task Specifications](https://arxiv.org/abs/2110.02792v3). It says: “R′(s, a, s′) = R(s, a, s′) + Ψ(s′) − Ψ(s)”

**Sources:**

- [Andrew Y. Ng, Daishi Harada, and Stuart J. Russell. Policy Invariance under Reward Transformations: Theory and Application to Reward Shaping. 1999.](https://people.eecs.berkeley.edu/~pabbeel/cs287-fa09/readings/NgHaradaRussell-shaping-ICML1999.pdf)

### Replace-one stability bounds the expected generalization gap

**Remember:** Uniform stability ε means replacing any one training example changes the algorithm's expected loss over its randomness on any fixed example by at most ε.

*True by definition.* MSC 68T05 (Learning and adaptive systems in artificial intelligence), 68Q32. arXiv cs.LG, stat.ML. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A learning algorithm has uniform stability ε if replacing any one training example changes its expected loss on any fixed example by at most ε. The expectation is over the algorithm’s own randomness.

**Problem.** Suppose a learning algorithm has uniform stability ε, the training examples are independent draws from one distribution, and expected losses are finite. Then the expected average training loss differs by at most ε from the expected loss on an independent example from that distribution.

**How the definition helps.** Swapping one training example for a fresh copy turns training loss into test loss, and stability says the swap costs at most ε (our own proof). The new learner’s loss on the removed example gives the expected test loss, since that example is independent of the new sample. It differs by at most ε from the original learner’s loss on that example, and averaging over positions gives the claim.

**Paper or page:** [A Unified Analysis for Finite Weight Averaging](https://arxiv.org/abs/2411.13169v1). It says: “Let A be ε-uniformly stable. Then, \|𝔼₍S,A₎\[Rₛ\[Aₛ\] − R𝒟\[Aₛ\]\]\| ≤ ε.”

**Sources:**

- [Moritz Hardt, Benjamin Recht, and Yoram Singer. Train faster, generalize better: Stability of stochastic gradient descent. 2016.](https://proceedings.mlr.press/v48/hardt16)

### Blank symbols make alignment probabilities quick to compute

**Remember:** An alignment assigns a label or blank per step and merges repeats before deleting blanks; a target’s probability sums step-probability products over its alignments.

*Makes the theorem clean to state or prove.* MSC 68T07 (Artificial neural networks and deep learning), 68T50. arXiv cs.LG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** In connectionist temporal classification, an alignment gives one label or blank to each time step. Merging repeated labels and then deleting blanks turns an alignment into its target. The probability of a target is the sum, over its alignments, of the products of the step probabilities.

**Problem.** The probability of a target of length U on T time steps can be computed with O(TU) operations for nonempty targets.

**How the definition helps.** Blanks separate repeated labels, so each alignment is exactly one path through the target padded with a blank before, between and after its labels (our own explanation). At each time step the path stays, advances one position, or skips a blank between different labels. So each of the O(U) positions sums at most three predecessor values per step, which gives O(TU) operations.

**Wikipedia:** [Connectionist temporal classification](https://en.wikipedia.org/wiki/Connectionist_temporal_classification). It says: “Equivalent label sequences can occur in many ways – which makes scoring a non-trivial task, but there is an efficient forward–backward algorithm for that.”

**Sources:**

- [Alex Graves, Santiago Fernández, Faustino Gomez, and Jürgen Schmidhuber. Connectionist Temporal Classification: Labelling Unsegmented Sequence Data with Recurrent Neural Networks. 2006.](https://doi.org/10.1145/1143844.1143891)

### Covered arrows preserve Bayesian models

**Remember:** A Bayesian network on a directed acyclic graph factors a joint law into vertex conditionals given parents, and X → Y is covered if Y’s parents are X plus X’s parents.

*True by definition.* MSC 68T37 (Reasoning under uncertainty in the context of artificial intelligence). arXiv cs.AI. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Bayesian network on a directed acyclic graph allows any joint law that is a product of conditional laws of each vertex given its parents. An edge X → Y is covered if the parents of Y are exactly X together with the parents of X.

**Problem.** For finite variables with unrestricted conditional laws, reversing a covered edge of a Bayesian network preserves the family of joint laws that the network allows.

**How the definition helps.** The factors for X and Y together give any joint law of the pair given their common parents (our own proof). That law also factors in the reverse order, with any choice on null events. Reversal creates no cycle, since another directed path from X to Y would enter Y through a parent of X. The reversed edge is again covered, so the argument runs back and the two families coincide.

**Paper or page:** [Likelihoods and Parameter Priors for Bayesian Networks](https://arxiv.org/abs/2105.06241). It says: “there exists a set of covered arc reversals that transform one structure into the other.”

**Sources:**

- [Likelihoods and Parameter Priors for Bayesian Networks](https://arxiv.org/abs/2105.06241)

### Subtree messages give exact marginals

**Remember:** A factor tree links variables to factors for a normalized product law, and an edge message sums one side’s factor product over its variables with the boundary variable fixed.

*True by definition.* MSC 68T37 (Reasoning under uncertainty in the context of artificial intelligence). arXiv cs.AI. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a factor tree, a bipartite tree joining each variable to the factors that use it, the normalized product of factors is the joint law. The message across an edge sums the factor product on one side over that side’s variables, with the boundary variable fixed.

**Problem.** For finitely many finite-valued variables on a factor tree, one message in each direction along each edge suffices for every single-variable probability.

**How the definition helps.** With the boundary variable fixed, the branches of a tree share no variables, so the sum over all variables splits into a product of branch sums (our own proof). Each message is therefore computed from the messages on the other edges, in one pass inward from the leaves and one pass outward. Multiplying the incoming messages at a variable and normalizing gives its marginal.

**Wikipedia:** [Belief propagation](https://en.wikipedia.org/wiki/Belief_propagation). It says: “the belief propagation algorithm will compute the exact marginals.”

**Sources:** none listed.

### Bounded overlap shrinks separators

**Remember:** For finitely many positive-radius closed Euclidean balls, the ply is the maximum number of ball interiors containing a single point, and the intersection graph joins meeting balls.

*Rules out counterexamples.* MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)), 05C40. arXiv cs.CG, cs.DS. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a finite family of closed Euclidean balls of positive radius, the ply is the largest number of interiors containing one point. The intersection graph joins two balls when they meet.

**Problem.** For n such balls of bounded ply in fixed dimension d, removing O(n⁽¹⁻¹⁄ᵈ⁾) vertices leaves two groups with no edge between them. Each contains at most a fixed fraction less than one of the original vertices.

**How the definition helps.** The sphere separator theorem does the work: bounded ply gives a sphere meeting few balls, with balanced numbers of balls entirely inside and entirely outside. The balls meeting the sphere form the separator. In our own example, unbounded ply allows many concentric balls, whose complete intersection graph has no small balanced separator.

**Paper or page:** [Maximizing the Sum of Radii of Disjoint Balls or Disks](https://arxiv.org/abs/1607.02184v2). It says: “the intersection graph of the balls has separators of size O(n⁽¹⁻¹⁄ᵈ⁾)”

**Sources:**

- [David Eppstein, Maximizing the Sum of Radii of Disjoint Balls or Disks, arXiv:1607.02184v2](https://arxiv.org/abs/1607.02184v2)

### Defining Delaunay cells by a lifted convex hull makes them unique

**Remember:** The Delaunay subdivision of a finite planar set projects the lower faces of the convex hull of its paraboloid lifts (x, ‖x‖²) back onto the plane.

*True by definition. Confidence: medium.* MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)), 52B55. arXiv cs.CG, math.MG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The lift of a planar point x is the point (x, ‖x‖²) on a paraboloid. The Delaunay subdivision of a finite point set is the projection to the plane of the lower faces of the convex hull of the lifts.

**Problem.** A finite set of points in the plane, not all on one line, has exactly one Delaunay subdivision. A circle with no points of the set inside and exactly four on it gives one quadrilateral cell.

**How the definition helps.** The convex hull and its lower faces are unique, so the subdivision is unique (our own argument). If the circle ‖x‖² = a·x + b has no point inside, every lift lies on or above the plane z = a·x + b. The plane touches exactly the lifts of the points on the circle. Four points on an empty circle therefore form one lower face, which projects to a quadrilateral with no diagonal chosen.

**Wikipedia:** [Delaunay triangulation](https://en.wikipedia.org/wiki/Delaunay_triangulation). It says: “As the convex hull is unique, so is the triangulation, assuming all facets of the convex hull are simplices.”

**Sources:** none listed.

### Slack ratios make Hilbert balls polyhedral

**Remember:** With affine facet slacks sᵢ positive inside a polytope and zero on facet i, slack ratios uᵢ(x) = sᵢ(x)/sᵢ(c) give Hilbert distance d(c, x) as log max uᵢ(x)/uⱼ(x) over all i, j.

*True by definition.* MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)), 52B55. arXiv cs.CG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a polytope, the facet slack sᵢ is an affine function that is zero on facet i and positive inside. Fix an interior center c, and call uᵢ(x) = sᵢ(x)/sᵢ(c) the slack ratios of an interior point x. The Hilbert distance d(c,x) is the logarithm of the largest quotient uᵢ(x)/uⱼ(x) over all pairs i, j.

**Problem.** A closed Hilbert ball of positive finite radius inside a bounded full-dimensional polytope with m facets has at most m(m−1) facets.

**How the definition helps.** Inside the polytope, d(c,x) ≤ r means uᵢ(x) ≤ exp(r)uⱼ(x) for each ordered pair i ≠ j, and each such inequality is affine (our own proof). A ball of finite radius stays away from the boundary, so only these m(m−1) half spaces can give its facets.

**Paper or page:** [Voronoi Diagrams in the Hilbert Metric](https://arxiv.org/abs/2112.03056). It says: “is a convex polytope bounded by at most m(m−1) facets.”

**Sources:**

- [Voronoi Diagrams in the Hilbert Metric](https://arxiv.org/abs/2112.03056)

### Ordered channels make snapshot markers reliable

**Remember:** Ordered channels deliver messages once in send order, and a Chandy–Lamport process records state at start or first marker, then sends markers out before further messages.

*Rules out counterexamples.* MSC 68W15 (Distributed algorithms), 68M14. arXiv cs.DC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A channel is ordered if it delivers every message exactly once, in the order sent. In the Chandy–Lamport snapshot algorithm, a process records its state when it starts the snapshot or first receives a marker. It then sends a marker on each outgoing channel before any further message.

**Problem.** With ordered channels, each channel record contains exactly the messages sent before the sender recorded its state and received after the receiver recorded its state.

**How the definition helps.** On an ordered channel, the marker arrives after exactly the messages that its sender sent before recording its state. Each process records arrivals on an incoming channel from its own recording until that channel’s marker arrives (our own explanation). So the channel record holds exactly the messages sent before the sender recorded and received after the receiver recorded. Without ordered delivery, a marker could overtake an earlier message and end recording too soon.

**Wikipedia:** [Chandy–Lamport algorithm](https://en.wikipedia.org/wiki/Chandy%E2%80%93Lamport_algorithm). It says: “The communication channels are unidirectional and FIFO ordered”

**Sources:**

- [K. Mani Chandy and Leslie Lamport, Distributed Snapshots: Determining Global States of Distributed Systems (1985)](https://doi.org/10.1145/214451.214456)

### Paxos counts votes within ballots

**Remember:** A Paxos ballot is a numbered proposal for one value, and a value is chosen only when a majority of acceptors accept the same ballot.

*Rules out counterexamples.* MSC 68W15 (Distributed algorithms), 68M14. arXiv cs.DC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Paxos ballot is a numbered proposal for a single value. A value is chosen when a majority of acceptors accepts the same ballot, not when its votes add up to a majority across ballots.

**Problem.** In single-decision Paxos, once a majority of acceptors accepts a ballot, every later ballot that a majority accepts carries the same value.

**How the definition helps.** Two majorities always share an acceptor (our own proof). A later ballot first collects promises from a majority, so one promise comes from an acceptor of the chosen ballot. That acceptor reports the chosen ballot or a higher one, and by induction every higher ballot carries the chosen value, which the proposer adopts. Votes split across ballots give no single ballot whose majority must meet the later one.

**Wikipedia:** [Paxos (computer science)](https://en.wikipedia.org/wiki/Paxos_%28computer_science%29). It says: “consensus is achieved when a majority of Acceptors accept the same identifier number (rather than the same value).”

**Sources:**

- [Leslie Lamport, Paxos Made Simple (2001)](https://www.microsoft.com/en-us/research/publication/paxos-made-simple/)

### Termination with probability one lets consensus escape the FLP impossibility

**Remember:** Randomized termination keeps agreement on a proposed input absolute while each correct process decides with probability 1 under every admissible scheduler blind to future coin flips.

*Makes the theorem clean to state or prove.* MSC 68W15 (Distributed algorithms), 68W20, 68M14. arXiv cs.DC, cs.DS. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** In asynchronous consensus with crashes, randomized termination keeps agreement on a proposed input absolute but asks only that each correct process decides with probability one. This must hold under every admissible scheduler, which keeps stepping correct processes and delivering their messages but cannot see future coin flips.

**Problem.** No deterministic protocol solves consensus in an asynchronous system if even one process may crash (Fischer, Lynch and Paterson). Randomized consensus, with termination only with probability one, can be solved there when fewer than half the processes may crash.

**How the definition helps.** Almost-sure termination allows a probability-zero set of runs that never decide, so a single nondeciding execution is no longer a contradiction (our own explanation). FLP constructs such an execution for every deterministic protocol that tolerates one crash. Ben-Or’s randomized protocol terminates almost surely when fewer than half the processes may crash.

**Wikipedia:** [Consensus (computer science)](https://en.wikipedia.org/wiki/Consensus_%28computer_science%29). It says: “Randomized consensus algorithms can circumvent the FLP impossibility result by achieving both safety and liveness with overwhelming probability”

**Sources:**

- [M. J. Fischer, N. A. Lynch and M. S. Paterson, Impossibility of distributed consensus with one faulty process, Journal of the ACM 32 (1985) 374–382](https://doi.org/10.1145/3149.214121)
- [M. Ben-Or, Another advantage of free choice: completely asynchronous agreement protocols, PODC 1983](https://doi.org/10.1145/800221.806707)

### Higher-order abstract syntax gets capture-free substitution from the host language

**Remember:** Higher-order abstract syntax represents each object-language binder λx. M as a host-language function of x.

*True by definition.* MSC 68N18 (Functional programming and lambda calculus), 03B40. arXiv cs.LO, cs.PL. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Higher-order abstract syntax represents each binder of an object language, such as λx, by a function of the host language. The body of λx. M becomes a host function of x.

**Problem.** In a suitable encoding, applying the host function implements capture-free substitution for the encoded binder. Renaming a bound variable also leaves the encoding unchanged.

**How the definition helps.** Host application already performs capture-free substitution, and host alpha-equivalence already ignores bound names (our own explanation). An adequacy theorem shows that the encoding matches the intended object syntax and substitution.

**Wikipedia:** [Higher-order abstract syntax](https://en.wikipedia.org/wiki/Higher-order_abstract_syntax). It says: “by reusing the meta-level notion of binding, the encoding enjoys properties such as type-preserving substitution without the need to define or prove them.”

**Sources:**

- [F. Pfenning, C. Elliott, Higher-order abstract syntax, PLDI 1988](https://doi.org/10.1145/53990.54010)

### Dominating laws handle subsampling

**Remember:** (P, Q) dominates if max<sub>A</sub>(R(A) − αS(A)) ≤ max<sub>A</sub>(P(A) − αQ(A)) for α ≥ 0 and add-one pairs, smaller first, and Poisson subsampling keeps each record independently with probability γ.

*Makes the theorem clean to state or prove.* MSC 68P27 (Privacy of data). arXiv cs.CR. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Let D(α,R,S) be the largest value of R(A) − αS(A) over measurable events A. A pair (P,Q) dominates a mechanism if D(α,R,S) ≤ D(α,P,Q) for every α ≥ 0 and every output pair from adding one record, smaller dataset first. Poisson subsampling keeps each record independently with probability γ.

**Problem.** If a pair (P, Q) dominates a mechanism, then the pair (P, (1 − γ)P + γQ) dominates the same mechanism run on a Poisson subsample with rate γ.

**How the definition helps.** Given the shared subsample, the added record appears with probability γ, so the output pair is R and (1 − γ)R + γS (our own proof). With c = 1 − α(1 − γ), that pair’s value is zero when c ≤ 0 and cD(αγ/c,R,S) otherwise. Domination bounds each term, and averaging gives the same expression computed from P and (1 − γ)P + γQ.

**Paper or page:** [Avoiding Pitfalls for Privacy Accounting of Subsampled Mechanisms under Composition](https://arxiv.org/abs/2405.20769v2). It says: “If (P, Q) dominates ℳ for add neighbours then (P, (1−γ)P + γQ) dominates ℳₚₒᵢₛₛₒₙ for add neighbours”

**Sources:** none listed.

### Dominating pairs turn privacy composition into products, so characteristic functions multiply

**Remember:** (P, Q) dominates a mechanism if max<sub>A</sub>(R(A) − αS(A)) ≤ max<sub>A</sub>(P(A) − αQ(A)) for α ≥ 0 and ordered neighboring laws (R, S), with privacy loss L = log(dP/dQ) under P when P ≪ Q.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 68P27 (Privacy of data), 60E10. arXiv cs.LG, cs.CR. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Write Dα(R,S) for the largest value of R(A) − αS(A) over measurable events A. A pair (P,Q) dominates a mechanism if Dα(R,S) ≤ Dα(P,Q) for every α ≥ 0 and every ordered pair (R,S) of neighboring output laws. When P is absolutely continuous with respect to Q, the pair’s privacy loss is L = log(dP/dQ) under P.

**Problem.** If fixed pairs dominate the first step and each conditional second step, their product pair dominates the adaptive composition. For almost surely finite privacy losses, the product pair’s characteristic function is the product of their characteristic functions.

**How the definition helps.** The paper’s composition theorem lets the independent product pair dominate the adaptive composition, even though the second step depends on the first output. For a product pair the density ratios multiply, so the privacy losses add (our own argument). Independence then factors the expectation of exp(itL), so the characteristic functions multiply.

**Paper or page:** [Optimal Accounting of Differential Privacy via Characteristic Function](https://arxiv.org/abs/2106.08567v3). It says: “If (P,Q) dominates ℳ and (P′, Q′) dominates ℳ′, then (P×P′, Q×Q′) dominates the composed mechanism (ℳ, ℳ′).”

**Sources:**

- [Yuqing Zhu, Jinshuo Dong, Yu-Xiang Wang, Optimal Accounting of Differential Privacy via Characteristic Function, arXiv:2106.08567v3 (2022)](https://arxiv.org/abs/2106.08567v3)

### Gaussian differential privacy composes by adding the squares of the parameters

**Remember:** A mechanism is μ-GDP when distinguishing any two neighboring output laws at any type-I error α has at least the optimal type-II error for testing N(0, 1) against N(μ, 1).

*Makes the theorem clean to state or prove.* MSC 68P27 (Privacy of data), 94A13. arXiv stat.TH, cs.CR. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A mechanism is μ-GDP (μ-Gaussian differentially private) if any two neighboring output laws are at least as hard to tell apart as N(0,1) and N(μ,1). Precisely, at every type-I error level α, every test has type-II error at least the optimal one for those two normals.

**Problem.** Composing mechanisms with conditional guarantees μ₁-GDP and μ₂-GDP gives a √(μ₁² + μ₂²)-GDP guarantee. With a bounded number of steps, adaptively chosen conditional guarantees give B-GDP if their squared parameters sum to at most B² almost surely.

**How the definition helps.** Independent unit-variance normal shifts by μ₁ and μ₂ combine into one shift of length √(μ₁² + μ₂²) (our own explanation). The quoted adaptive composition theorem extends this to conditional parameters whose squares sum to at most B² almost surely.

**Paper or page:** [Individual Privacy Accounting with Gaussian Differential Privacy](https://arxiv.org/abs/2209.15596v2), [PRECAD: Privacy-Preserving and Robust Federated Learning via Crypto-Aided Differential Privacy](https://arxiv.org/abs/2110.11578v1). It says: “Let k denote the maximum number of compositions. Suppose that, almost surely, ∑ₘ₌₁ᵏ μₘ² ≤ B². Then, 𝓜⁽ᵏ⁾(X) is B-GDP.”

**Sources:**

- [Antti Koskela, Marlon Tobaben, Antti Honkela, Individual Privacy Accounting with Gaussian Differential Privacy, International Conference on Learning Representations 2023, arXiv:2209.15596](https://arxiv.org/abs/2209.15596v2)
- [Jinshuo Dong, Aaron Roth, Weijie J. Su, Gaussian Differential Privacy, Journal of the Royal Statistical Society Series B (2022)](https://doi.org/10.1111/rssb.12454)

### Local differential privacy is the same as contraction of one divergence

**Remember:** For γ = e<sup>ε</sup> and Eγ(P, Q) = max<sub>S</sub>(P(S) − γQ(S)), K is (ε, δ)-locally private if Eγ(K(x), K(y)) ≤ δ for all x, y, and ηγ(K) is the least c ≥ 0 with Eγ(PK, QK) ≤ cEγ(P, Q).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 68P27 (Privacy of data), 94A17, 94A40. arXiv math.IT, cs.CR. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** For γ = eᵋ, Eγ(P,Q) is the largest value of P(S) − γQ(S) over measurable events S. A channel K, sending each input x to an output law K(x), is (ε, δ)-locally private if Eγ(K(x),K(y)) ≤ δ for all inputs x, y. Its contraction coefficient ηγ(K) is the least c ≥ 0 with Eγ(PK,QK) ≤ cEγ(P,Q) for all input laws P, Q.

**Problem.** A channel K is (ε, δ)-locally private exactly when its contraction coefficient ηγ(K) is at most δ, with γ = eᵋ.

**How the definition helps.** Point masses at distinct inputs have Eγ equal to one, so the contraction bound on them is exactly local privacy (our own explanation). The point-mass characterization of the Eγ contraction coefficient shows that these tests suffice for all input laws.

**Paper or page:** [Local Differential Privacy Is Equivalent to Contraction of Eγ-Divergence](https://arxiv.org/abs/2102.01258v1). It says: “A mechanism 𝖪 is (ε, δ)-LDP if and only if η\[eᵋ\](𝖪) ≤ δ”

**Sources:**

- [Shahab Asoodeh, Maryam Aliakbarpour, Flavio P. Calmon, Local Differential Privacy Is Equivalent to Contraction of Eγ-Divergence, arXiv:2102.01258 (2021); published at ISIT 2021 as Local Differential Privacy Is Equivalent to Contraction of an f-Divergence](https://arxiv.org/abs/2102.01258v1)

### Rényi differential privacy makes the cost of composition simply add

**Remember:** A mechanism is (α, ε)-RDP for α &gt; 1 when every ordered neighboring pair (P, Q) has P ≪ Q and Rényi divergence log E<sub>Q</sub>\[(dP/dQ)<sup>α</sup>\]/(α − 1) ≤ ε.

*Makes the theorem clean to state or prove.* MSC 68P27 (Privacy of data), 94A17. arXiv cs.CR, cs.LG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** For α &gt; 1, the Rényi divergence of laws P and Q is Dα(P,Q) = log E<sub>Q</sub>\[(dP/dQ)ᵅ\]/(α − 1). It is infinite unless P is absolutely continuous with respect to Q. A mechanism is (α, ε)-Rényi differentially private, or (α, ε)-RDP, if Dα(P,Q) ≤ ε for every ordered pair of output laws from neighboring databases.

**Problem.** For fixed α &gt; 1, suppose the first step is (α, ε₁)-RDP and the second is (α, ε₂)-RDP conditional on each possible first output. Then the two steps together are (α, ε₁ + ε₂)-RDP.

**How the definition helps.** Joint likelihood ratios multiply even when the second step depends on the first output, so α-moments can be bounded one step at a time (our own proof). Given any first output, the second ratio’s α-moment is at most exp((α − 1)ε₂), and averaging against the first ratio’s α-power multiplies this by at most exp((α − 1)ε₁). Taking the logarithm and dividing by α − 1 gives ε₁ + ε₂.

**Paper or page:** [Winning the NIST Contest: A scalable and general approach to differentially private synthetic data](https://arxiv.org/abs/2108.04978v1), [Shuffle Gaussian Mechanism for Differential Privacy](https://arxiv.org/abs/2206.09569v2). It says: “Let 𝓜₁ : 𝒟 → ℛ₁ be (α, γ₁)-RDP and 𝓜₂ : 𝒟 × ℛ₁ → ℛ₂ be (α, γ₂)-RDP. Then the mechanism 𝓜 = 𝓜₂(D, 𝓜₁(D)) is (α, γ₁ + γ₂)-RDP.”

**Sources:**

- [Ryan McKenna, Gerome Miklau, Daniel Sheldon, Winning the NIST Contest: A scalable and general approach to differentially private synthetic data, Journal of Privacy and Confidentiality 11 (2021), arXiv:2108.04978](https://doi.org/10.29012/jpc.778)
- [Shuffle Gaussian Mechanism for Differential Privacy, arXiv:2206.09569 (2022)](https://arxiv.org/abs/2206.09569v2)

### Approximate degree with a matrix-norm bound equals quantum query complexity

**Remember:** The completely bounded norm of a degree-d form infimizes, over splittings of its symmetric tensor into permuted order-d tensors, total supremum operator norms on square contractions.

*Makes the theorem clean to state or prove.* MSC 68Q12 (Quantum algorithms and complexity in the theory of computing), 81P68, 46L07. arXiv quant-ph, cs.CC. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** The completely bounded norm of a degree-d form is defined through splittings of its symmetric coefficient tensor into index permutations of order-d tensors. Each tensor costs the supremum operator norm of its ordered multilinear evaluation on square contractions of any common dimension. The norm is the infimum of the total cost over all such splittings.

**Problem.** The expected output signs of t-query quantum algorithms are exactly the functions given by degree-2t forms of completely bounded norm at most one. Each form is evaluated on the input, a point of the Boolean cube, padded with ones.

**How the definition helps.** Quantum queries interleave with unitary matrices, so a t-query algorithm’s output is controlled by matrix evaluations of the kind the norm bounds (our own explanation). The paper’s characterization uses a multilinear representation theorem to construct an algorithm from each admissible form. Its converse turns the algorithm into a bounded form, so approximation transfers in both directions.

**Paper or page:** [Quantum Query Algorithms are Completely Bounded Forms](https://arxiv.org/abs/1711.07285v3). It says: “Based on this, we obtain a refined notion of approximate polynomial degree that equals the quantum query complexity, answering a question of Aaronson et al. (CCC'16).”

**Sources:**

- [Srinivasan Arunachalam, Jop Briët, Carlos Palazuelos, Quantum Query Algorithms are Completely Bounded Forms, arXiv:1711.07285v3 (2022), SIAM Journal on Computing, Vol. 48, 903-925, 2019](https://arxiv.org/abs/1711.07285v3)

### False-clause search links proofs to TFNP

**Remember:** Given an unsatisfiable CNF formula F, the false-clause search problem takes any assignment and asks for a clause of F it falsifies, making it total.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 68Q15 (Complexity classes (hierarchies, relations among complexity classes, etc.)), 03F20. arXiv cs.CC, cs.LO. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** For an unsatisfiable CNF formula F, the false-clause search problem S(F) takes an assignment and asks for a clause of F that the assignment falsifies. Since F is unsatisfiable, every assignment has an answer, so S(F) is a total search problem.

**Problem.** For unsatisfiable n-variable CNF formulas of polylogarithmic clause width, the false-clause search problem lies in PPADᵈᵗ exactly when the formulas have small unary Nullstellensatz refutations. Small means polylogarithmic degree and quasipolynomial size, and unary Sherali–Adams refutations give PPADSᵈᵗ in the same way.

**How the definition helps.** Because S(F) is total, it can sit in the decision-tree classes of total search problems (our own explanation). The paper’s correspondence theorems relate refutation resources to these classes: unary Nullstellensatz to PPADᵈᵗ and unary Sherali–Adams to PPADSᵈᵗ.

**Paper or page:** [Separations in Proof Complexity and TFNP](https://arxiv.org/abs/2205.02168). It says: “For any sequence Fn of poly(log n)-width CNF formulas, Fn has a degree-poly(log n), size-nᵖᵒˡʸ⁽ˡᵒᵍ ⁿ⁾ unary Nullstellensatz proof if and only if S(F) ∈ PPADᵈᵗ.”

**Sources:**

- [Separations in Proof Complexity and TFNP, arXiv:2205.02168 (2022)](https://arxiv.org/abs/2205.02168)

### ∃ℝ gives art galleries an exact complexity

**Remember:** ∃ℝ consists of problems polynomial-time many-one reducible to real solvability of integer polynomial equations, and ∃ℝ-complete problems are equivalent to that problem.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 68Q15 (Complexity classes (hierarchies, relations among complexity classes, etc.)), 03D78, 68U05. arXiv cs.CG, cs.CC. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** ∃ℝ is the class of decision problems with a polynomial-time many-one reduction to deciding whether a system of integer polynomial equations has a real solution. A problem is ∃ℝ-complete if it is in ∃ℝ and that real feasibility problem also reduces to it, so the two are polynomial-time equivalent.

**Problem.** The point-boundary art gallery problem asks whether at most k point guards in a polygon can collectively see its entire boundary. It is ∃ℝ-complete, hence polynomial-time equivalent to real polynomial feasibility.

**How the definition helps.** Completeness expresses the two polynomial-time reductions in one condition (our own explanation). The art gallery completeness theorem supplies both reductions, including the geometric construction encoding real feasibility.

**Paper or page:** [The Point-Boundary Art Gallery Problem is ∃ℝ-hard](https://arxiv.org/abs/2210.12817). It says: “showing that it is ∃ℝ-complete, meaning that it is equivalent under polynomial time reductions to deciding whether a system of polynomial equations has a real solution.”

**Sources:**

- [Jack Stade, The Point-Boundary Art Gallery Problem is ∃ℝ-hard, arXiv:2210.12817 (2025)](https://arxiv.org/abs/2210.12817)
- [Mikkel Abrahamsen, Anna Adamaszek, Tillmann Miltzow, The Art Gallery Problem is ∃ℝ-complete, Journal of the ACM (2021)](https://doi.org/10.1145/3486220)

### Pliability unifies planar and dense approximation

**Remember:** A class is treewidth-pliable if every ε &gt; 0 gives k such that each A has a same-signature structure B of treewidth at most k whose optima match A's within factor exp(ε).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 68Q25 (Analysis of algorithms and problem complexity), 05C83. arXiv cs.CC, cs.DS. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A class of structures is treewidth-pliable if each structure is close to one of bounded treewidth. For every ε &gt; 0, some k gives each A in the class a structure B of treewidth at most k over the same signature. For every target, the optimum values of A and B must agree within a factor exp(ε).

**Problem.** On every bounded-arity treewidth-pliable class, Max-CSP admits a polynomial-time approximation scheme for the optimum value. For each fixed ε &gt; 0 it approximates the value within factor 1 + ε.

**How the definition helps.** A bounded-width proxy preserves the optimum uniformly across targets, which lets one relaxation approximate the original value (our own explanation). The treewidth-pliability approximation theorem supplies the algorithm and covers both the sparse and dense settings in the quote.

**Paper or page:** [Pliability and Approximating Max-CSPs](https://arxiv.org/abs/1911.03204), [Pliability and Approximating Max-CSPs](https://arxiv.org/abs/1911.03204). It says: “The condition unifies the two main approaches for designing a polynomial-time approximation scheme. One is Baker's layering technique, which applies to sparse graphs such as planar or excluded-minor graphs.”

**Sources:**

- [Miguel Romero, Marcin Wrochna, Stanislav Živný, Pliability and Approximating Max-CSPs, Journal of the ACM 70(6) (2023)](https://arxiv.org/abs/1911.03204)

### Multicalibration gives one forecast that serves many losses at once

**Remember:** A binary forecast p is an ε-omnipredictor for C and ℒ if each ℓ ∈ ℒ has a postprocessing k\_ℓ whose expected loss on k\_ℓ(p(X)) is at most ε above C's infimum expected loss.

*Makes the theorem clean to state or prove.* MSC 68Q32 (Computational learning theory), 62C05. arXiv cs.LG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A forecast p of a binary outcome is an ε-omnipredictor for rules C and losses ℒ if it serves every loss in ℒ after postprocessing. That is, each loss ℓ in ℒ has a postprocessing function kℓ of the forecast. The expected loss of kℓ(p(X)) must be at most ε above the infimum expected loss over C.

**Problem.** A forecast that is approximately multicalibrated for C is an omnipredictor for C, for the loss families covered by the paper. Multicalibrated means that, at each forecast value, the forecast error is nearly uncorrelated with every rule in C.

**How the definition helps.** The definition permits a different decision rule for each loss while requiring one forecast for the whole family (our own explanation). The paper’s multicalibration-to-omniprediction theorem supplies the error bound for its admissible loss families.

**Paper or page:** [Omnipredictors](https://arxiv.org/abs/2109.05389v1). It says: “Once the loss function is set, the outputs of the predictor can be post-processed (a simple univariate data-independent transformation of individual predictions) to do well compared with any hypothesis from the class”

**Sources:**

- [Parikshit Gopalan, Adam Tauman Kalai, Omer Reingold, Vatsal Sharan, Udi Wieder, Omnipredictors, arXiv:2109.05389v1 (2021)](https://arxiv.org/abs/2109.05389v1)

### Strong proper computable learning equals having a computable empirical risk minimizer

**Remember:** A strong proper computable agnostic learner halts with a computable in-class hypothesis, within ε of infimum error except with probability δ after computable m(ε, δ) samples.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 68Q32 (Computational learning theory), 03D20. arXiv cs.LG, cs.LO. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A strong proper computable agnostic learner for a binary class is an algorithm that always halts and returns a computable hypothesis in the class. It has a computable sample bound m(ε,δ) for rational ε, δ in (0,1). Given at least m(ε,δ) independent examples from any labelled distribution, its error is at most ε above the class infimum, except with probability δ.

**Problem.** A class of finite Vapnik–Chervonenkis dimension has a strong proper computable agnostic learner exactly when some algorithm performs empirical risk minimization. Such an algorithm returns a hypothesis in the class with least error on the given sample.

**How the definition helps.** The computable sample bound lets one run the learner on every training sequence drawn from the sample’s n labelled points, a finite search (our own proof). With ε &lt; 1/n and δ = 1/2 some run succeeds, and since empirical errors are multiples of 1/n, the best run minimizes error exactly. Conversely, finite VC dimension gives uniform convergence, so a computable minimizer has computable sample bounds.

**Paper or page:** [Computable learning of natural hypothesis classes](https://arxiv.org/abs/2407.16663v2). It says: “proper SCPAC learnable ⇔ there is a computable ERM for ℋ”

**Sources:**

- [Matthew Harrison-Trainor, Syed Akbari, Computable learning of natural hypothesis classes, arXiv:2407.16663v2 (2024)](https://arxiv.org/abs/2407.16663v2)

### Under label shift, unlabelled test data give unbiased risk estimates

**Remember:** Label shift changes label frequencies while fixing input-given-label laws; Cᵢⱼ is training probability of predicting j given positive-prob label i, and e indicates a test prediction.

*True by definition.* MSC 68Q32 (Computational learning theory), 62M20. arXiv cs.LG, stat.ML. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Under label shift, label frequencies may change while the input distribution given each label stays the same. The confusion matrix C of a fixed reference classifier has entries Cᵢⱼ, the training probability of predicting j given true label i. Here every label has positive training probability, and e is the indicator vector of the label that the classifier predicts for one test input.

**Problem.** Under label shift with an invertible confusion matrix C, the vector (Cᵀ)⁻¹e is an unbiased estimate of the test label frequencies. Its dot product with any fixed classifier’s finite class-conditional mean losses is an unbiased estimate of that classifier’s expected test loss.

**How the definition helps.** If q lists test label probabilities, conditioning on the label gives E\[e\] = Cᵀq (our own derivation). Inversion recovers q in expectation. Label shift also preserves each class-conditional mean loss, so weighting those losses by the estimate gives the correct risk in expectation.

**Paper or page:** [Online Adaptation to Label Distribution Shift](https://arxiv.org/abs/2107.04520v2), [Online Adaptation to Label Distribution Shift](https://arxiv.org/abs/2107.04520v2). It says: “we show that the lack of true label does not hinder estimation of the expected test loss, which enables the reduction of online label shift adaptation to conventional online learning.”

**Sources:**

- [Ruihan Wu, Chuan Guo, Yi Su, Kilian Q. Weinberger, Online Adaptation to Label Distribution Shift, arXiv:2107.04520v2 (2022)](https://arxiv.org/abs/2107.04520v2)

### Suffix agreement characterizes finite recognition of probability classes

**Remember:** Given a language model’s next-symbol distributions and an equivalence on them, two prefixes share a prefix class when their distributions stay equivalent after any common suffix.

*Makes the theorem clean to state or prove.* MSC 68Q45 (Formal languages and automata), 68T50. arXiv cs.FL, cs.LG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A language model gives a next-symbol distribution after each prefix, and an equivalence relation on these distributions is fixed. Two prefixes are grouped together if, after appending any common suffix, their distributions are equivalent. The groups are the prefix classes.

**Problem.** A language model has finitely many prefix classes exactly when a finite deterministic automaton can reproduce its output classes.

**How the definition helps.** Grouped prefixes stay grouped after appending a letter, since the test already covers every continuation through that letter (our own proof). So the prefix classes form the states of a deterministic automaton, and the empty suffix gives each state’s output class. Conversely, prefixes that reach the same state of such an automaton agree after every continuation.

**Paper or page:** [Congruence-based Learning of Probabilistic Deterministic Finite Automata](https://arxiv.org/abs/2412.09760v1). It says: “For every equivalence ℰ and language model ℳ, ℳ is ℰ-regular if and only if ℳ is PDFA ℰ-recognizable.”

**Sources:**

- [Matías Carrasco, Franz Mayr, Sergio Yovine. Congruence-based Learning of Probabilistic Deterministic Finite Automata. 2024.](https://arxiv.org/abs/2412.09760v1)

### Tensor cells let automata run in parallel

**Remember:** The tensor product of higher-dimensional automata pairs cells from each, joins their event lists, and acts componentwise on faces, initial, and accepting cells.

*Makes the theorem clean to state or prove.* MSC 68Q45 (Formal languages and automata), 68Q85. arXiv cs.FL. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A higher-dimensional automaton consists of cells, each with a list of events that are active at the same time. The tensor product of two such automata has as cells the pairs of one cell from each, with the two lists placed side by side. Face maps act separately on each component’s selected events, and initial and accepting cells are pairs of initial and accepting cells.

**Problem.** The tensor product accepts exactly the parallel combinations of the two machines’ event languages.

**How the definition helps.** Each step in a paired cell projects to allowed component steps, including an idle component when necessary (our own explanation). Conversely, independent component steps may interleave or overlap as permitted by the parallel event language. The tensor-product language theorem proves that these constructions give precisely the accepted parallel combinations.

**Paper or page:** [Kleene Theorem for Higher-Dimensional Automata](https://arxiv.org/abs/2202.03791v6). It says: “Then ℒ(X ⊗ Y) = ℒ(X) ∥ ℒ(Y).”

**Sources:**

- [Uli Fahrenberg, Christian Johansen, Georg Struth, and Krzysztof Ziemiański. Kleene Theorem for Higher-Dimensional Automata. 2024.](https://lmcs.episciences.org/14922)

### Defining handlers as algebra maps makes them respect the effect equations

**Remember:** A handler is an operation-preserving map from the free model of an effect theory on return values into another model of the theory.

*True by definition. Confidence: medium.* MSC 68Q55 (Semantics in the theory of computing), 18C10. arXiv cs.PL, cs.LO. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Computations are elements of the free model of an effect theory on the return values, so computations that the equations identify are already one element. A handler is a map from this free model into another model of the theory that preserves every operation.

**Problem.** A handler gives equal results on computations that the effect equations identify.

**How the definition helps.** A handler is a function on elements of the free model, so it sends identified computations to one result (our own argument). The free model’s universal property supplies the handler once the target satisfies the equations and return values are interpreted.

**nLab:** [algebraic effect](https://ncatlab.org/nlab/show/algebraic+effect). It says: “Algebraic effects are computational effects that can be represented by an equational theory, or algebraic theory, whose operations produce the effects at hand.”

**Sources:**

- [Matija Pretnar, An Introduction to Algebraic Effects and Handlers](https://www.eff-lang.org/handlers-tutorial.pdf)

### Defining sequencing as an algebra map makes effect operations commute with it

**Remember:** Sequencing along f: X → T(Y) is the unique operation-preserving map T(X) → T(Y) on free effect models that substitutes f(x) at each leaf x.

*True by definition. Confidence: medium.* MSC 68Q55 (Semantics in the theory of computing), 18C15. arXiv cs.PL, math.CT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Let T(X) be the free model of an effect theory on a set X of results, built from operations with results at the leaves. Sequencing with f from X to T(Y) is the unique operation-preserving map T(X) → T(Y) extending f, which substitutes f(x) at each leaf x.

**Problem.** Performing an operation and then sequencing equals performing the operation on the sequenced continuations.

**How the definition helps.** The sequencing map preserves each operation by definition, so applied to an operation it gives that operation applied to the sequenced continuations (our own application).

**nLab:** [algebra over a monad](https://ncatlab.org/nlab/show/algebra+over+a+monad). It says: “all homomorphisms of T-algebras between the free algebras T X and T Y do arise this way.”

**Sources:**

- [Matija Pretnar, An Introduction to Algebraic Effects and Handlers](https://www.eff-lang.org/handlers-tutorial.pdf)

### The later modality gives guarded fixed points without inconsistency

**Remember:** The later modality ▷A shifts a stagewise type A up one stage with a singleton at zero, while next: A → ▷A restricts each stage to the previous one.

*Rules out counterexamples.* MSC 68Q55 (Semantics in the theory of computing), 03B38, 03D65. arXiv cs.LO, math.LO. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** In the topos-of-trees model, a type A is a sequence of sets A(0), A(1), … with restriction maps from each stage to the one before. The delayed type ▷A is A shifted up one stage, with a singleton at stage zero. The map next: A → ▷A restricts each stage to the previous one.

**Problem.** At every type A, each map f from ▷A to A has a guarded fixed point satisfying fix(f) = f(next(fix(f))). Synthetic guarded domain theory with this operator has a consistent model.

**How the definition helps.** A map f from ▷A to A computes stage n + 1 of A from stage n (our own model argument). So the fixed point is built stage by stage from the singleton, and naturality makes the stages compatible. Unguarded Boolean negation has no fixed point, but its type Bool → Bool is not of the form ▷A → A. This model of the theory proves consistency.

**nLab:** [synthetic guarded domain theory](https://ncatlab.org/nlab/show/synthetic+guarded+domain+theory). It says: “yields a restricted fixed-point operator fix : (▷A → A) → A at all types A, which is consistent when viewing this theory as a logical framework.”

**Sources:**

- [Lars Birkedal, Rasmus Ejlers Møgelberg, Jan Schwinghammer, Kristian Støvring, First steps in synthetic guarded domain theory: step-indexing in the topos of trees, Logical Methods in Computer Science 8(4) (2012), arXiv:1208.3596](https://arxiv.org/abs/1208.3596)

### Least stream solutions give Kahn networks one result across fair schedules

**Remember:** A Kahn network links deterministic processes by one-writer, one-reader unbounded FIFO channels with blocking reads and denotes its least stream solution.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 68Q85 (Models and methods for concurrent and distributed computing (process algebras, bisimulation, transition nets, etc.)), 68Q55. arXiv cs.DC, cs.LO. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A Kahn network connects deterministic processes by unbounded first-in-first-out channels, each with one writer and one reader. Reads block until data arrive and a process cannot test for an empty channel, so it is a monotone function on streams ordered by extension. The network denotes the least solution of its channel equations.

**Problem.** For fixed inputs and initial channel data, every fair run of a Kahn network produces the same streams. A fair run does not postpone a process forever when it can keep taking steps.

**How the definition helps.** Kahn’s principle identifies the streams of every fair execution with the least solution of the same equations (our own explanation). That solution is the limit of iteration from empty streams, and fair scheduling eventually produces every finite prefix of it.

**Wikipedia:** [Kahn process networks](https://en.wikipedia.org/wiki/Kahn_process_networks). It says: “Due to these key restrictions, the resulting process network exhibits deterministic behavior that does not depend on the timing of computation nor on communication delays.”

**Sources:** none listed.

### Doubling metrics allow fast closest pair

**Remember:** The doubling dimension of a metric space is the least d such that every ball is covered by at most 2ᵈ balls of half its radius.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 68R12 (Metric embeddings as related to computational problems and algorithms), 68U05. arXiv cs.DS, cs.CG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A metric space has doubling dimension at most d if every ball is covered by at most 2ᵈ balls of half its radius. The doubling dimension is the least such d.

**Problem.** Assume N ≥ 2 points, fixed doubling dimension and constant-time distance queries. A randomized algorithm finds the closest-pair distance in expected O(N log N) time.

**How the definition helps.** Halving repeatedly bounds how many points fit in one ball when their distances exceed a fixed fraction of its radius. The bound depends only on d and that fraction (our own). The paper’s closest-pair theorem uses this packing bound to control its recursive work (our own explanation of the role). With d fixed, the expected number of distance queries and the total running time are O(N log N).

**Paper or page:** [A Simple Randomized O(n log n)--Time Closest-Pair Algorithm in Doubling Metrics](https://arxiv.org/abs/2004.05883), [A Simple Randomized O(n log n)--Time Closest-Pair Algorithm in Doubling Metrics](https://arxiv.org/abs/2004.05883). It says: “Let (P,dist) be a metric space of size N ≥ 2, and let d be its doubling dimension. Assume that d does not depend on N. The closest-pair distance in P can be computed in O(N log N) expected time.”

**Sources:**

- [A Simple Randomized O(n log n)-Time Closest-Pair Algorithm in Doubling Metrics, arXiv:2004.05883 (2020)](https://arxiv.org/abs/2004.05883)

### Comparing infinite words with their suffixes gives unique Lyndon factorizations

**Remember:** At first difference under position-wise orders, generalized Lyndon means smaller than every nonempty proper suffix if infinite, or www… smaller than nontrivial shifts' repeats.

*Makes the theorem clean to state or prove.* MSC 68R15 (Combinatorics on words), 05A05. arXiv math.CO, cs.DM. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Compare infinite words at their first difference, under a total alphabet order fixed for each position. A finite word w is generalized Lyndon if its repetition www… is strictly smaller than that of each nontrivial cyclic shift. An infinite word is generalized Lyndon if it is strictly smaller than each nonempty proper suffix.

**Problem.** Every infinite word has a unique nonincreasing factorization into finite and infinite generalized Lyndon words. This proves a conjecture of Dolce, Restivo and Reutenauer.

**How the definition helps.** Comparing a finite factor through its infinite repetition puts finite and infinite factors under one order, so a nonincreasing factorization makes sense (our own). The generalized Lyndon factorization theorem supplies existence and uniqueness.

**Paper or page:** [Generalized Lyndon Factorizations of Infinite Words](https://arxiv.org/abs/1905.04746v2). It says: “We prove a conjecture of Dolce, Restivo, and Reutenauer: every infinite word has a unique nonincreasing factorization into finite and infinite generalized Lyndon words.”

**Sources:**

- [Amanda Burcroff, Eric Winsor, Generalized Lyndon Factorizations of Infinite Words, arXiv:1905.04746 (2019)](https://arxiv.org/abs/1905.04746v2)
- [Amanda Burcroff and Eric Winsor, Generalized Lyndon factorizations of infinite words, Theoretical Computer Science 809 (2020), 30–38](https://doi.org/10.1016/j.tcs.2019.11.003)

### Kernel evaluations reduce each learned layer to a finite span

**Remember:** A layer's training evaluation span is the linear span of the Hilbert-space vectors whose inner products give each output coordinate at each reaching training input.

*True by definition.* MSC 68T05 (Learning and adaptive systems in artificial intelligence), 68T07, 46E22. arXiv cs.LG, stat.ML. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Each layer is a function in a Hilbert space on which every coordinate evaluation is continuous and linear. So each output coordinate of the layer at each training input reaching it is the layer’s inner product with a fixed vector. The layer’s training evaluation span is the set of linear combinations of these vectors.

**Problem.** Let the objective be a loss on final training predictions plus a positively weighted sum of squared layer norms. Then at any minimizer, each layer lies in its training evaluation span.

**How the definition helps.** Projecting a layer onto its span keeps every training output, because those outputs are inner products with the span’s vectors (our own). So later layers see the same training inputs and the loss does not change. A nonzero removed component would strictly lower the penalty, which contradicts minimality (our own).

**Paper or page:** [A resource-efficient model for deep kernel learning](https://arxiv.org/abs/2410.09926v1). It says: “fulfills $f<sub>i</sub>\\in V<sub>i</sub>\\subset H<sub>i</sub>$”

**Sources:** none listed.
