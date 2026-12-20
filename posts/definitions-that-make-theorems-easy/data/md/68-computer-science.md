### Two's complement unifies signed and unsigned binary addition in hardware

**Remember:** Encoding −k as 2<sup>n</sup> − k gives one unique zero and lets one unsigned adder compute signed sums identically.

*True by definition.* Rank \#1930. MSC 68M07 (Mathematical problems of computer architecture). arXiv cs.AR. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In n-bit two's complement, nonnegative integers 0 to 2<sup>n−1</sup> − 1 use their ordinary binary encoding, while a negative integer −k is encoded as the bit pattern of 2<sup>n</sup> − k (equivalently, bitwise complement plus one). Every bit string thus represents a unique residue modulo 2<sup>n</sup>.

**Problem.** Signed and unsigned n-bit integers share the exact same addition and subtraction circuits, and zero has a single unique representation.

**How the definition helps.** Because two's complement is a ring isomorphism onto ℤ/2<sup>nℤ</sup>, adding two bit vectors modulo 2<sup>n</sup> produces the correct signed sum whenever no overflow occurs, with x + (2<sup>n</sup> − x) ≡ 0 (mod 2<sup>n</sup>) eliminating negative zero (our own). The remaining hardware work is detecting signed overflow from the final two carry bits (our own).

**Wikipedia:** [Two's complement](https://en.wikipedia.org/wiki/Two%27s_complement). It says: “Furthermore, the same arithmetic implementations can be used on signed as well as unsigned integers and differ only in the integer overflow situations, since the sum of representations of a positive number and its negative is 0”

**Sources:**

- J. L. Hennessy, D. A. Patterson, Computer Architecture: A Quantitative Approach, 6th ed. (2017)

### Three structured control constructs compute every flowchart function

**Remember:** Restricting control flow to sequence, selection, and iteration keeps full computability without arbitrary gotos.

*True by definition.* Rank \#3440. MSC 68N01 (General topics in the theory of software), 68N15. arXiv cs.PL, cs.SE. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A structured control-flow program is built inductively from elementary statements using only three single-entry, single-exit combinators: sequence, conditional selection (if–then–else), and iteration (while loop).

**Problem.** Every computable flowchart function can be expressed as a structured program using only sequence, selection, and iteration (plus auxiliary state bits), without arbitrary goto jumps (Böhm–Jacopini theorem).

**How the definition helps.** Simulating an arbitrary flowchart's program counter in one state variable inside a single while loop with a conditional dispatch reduces any jump graph to the three combinators immediately (our own). Once syntax is inductive, compositional verification like Hoare logic works cleanly on program structure (our own).

**Wikipedia:** [Structured program theorem](https://en.wikipedia.org/wiki/Structured_program_theorem). It says: “the structured program theorem, generally called the Böhm–Jacopini theorem, states that a class of control-flow graphs (historically called flowcharts in this context) can compute any computable function using only the following three control structures to combine subprograms”

**Sources:**

- C. Böhm, G. Jacopini, Flow diagrams, Turing machines and languages with only two formation rules, Commun. ACM 9 (1966), 366–371

### Comparison decision trees prove the Ω(n log n) sorting lower bound

**Remember:** Modeling any comparison sort as a binary tree with ≥ n! leaves forces height ≥ ⌈log₂(n!)⌉ = Ω(n log n).

*Makes the theorem clean to state or prove.* Rank \#2229. MSC 68P10 (Searching and sorting), 68Q17. arXiv cs.DS. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A comparison sort accesses input elements solely through pairwise order comparisons a ≤ b, so its execution on n distinct keys corresponds to a binary decision tree whose leaves output the sorted permutations.

**Problem.** Every comparison-based sorting algorithm performs at least ⌈log₂(n!)⌉ = n log₂ n − O(n) comparisons in the worst case (and in expectation).

**How the definition helps.** Because all n! input permutations require distinct leaf outputs and a binary tree of height h has at most 2<sup>h</sup> leaves, 2<sup>h</sup> ≥ n! yields h ≥ log₂(n!) = Ω(n log n) in two lines via Stirling's approximation (our own). Beating Ω(n log n) requires non-comparison operations like radix bucketing on bounded keys (our own).

**Wikipedia:** [Comparison sort](https://en.wikipedia.org/wiki/Comparison_sort). It says: “A comparison sort is a type of sorting algorithm that only reads the list elements through a single abstract comparison operation (often a "less than or equal to" operator or a three-way comparison) that determines which of two elements should occur first in the final sorted list.”

**Sources:**

- D. E. Knuth, The Art of Computer Programming, Vol. 3: Sorting and Searching, 2nd ed. (1998)

### Red-black color invariants cap binary search tree height at 2 log₂(n + 1)

**Remember:** Equal black-heights with no adjacent red nodes keep longest paths within 2× shortest, capping height at O(log n).

*Rules out counterexamples.* Rank \#2379. MSC 68P05 (Data structures). arXiv cs.DS. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A red–black tree colors every node of a binary search tree red or black so that no red node has a red child and every root-to-leaf path contains the same number bh of black nodes.

**Problem.** Every n-node red–black tree has height at most 2 log₂(n + 1), guaranteeing O(log n) worst-case search, insertion, and deletion with only one color bit per node.

**How the definition helps.** Equal black-height forces a complete black skeleton of at least 2<sup>bh</sup> − 1 nodes, while forbidding consecutive red nodes limits total height to at most 2·bh ≤ 2 log₂(n + 1) immediately (our own). Restoring the two invariants after updates takes O(1) rotations and O(log n) recolorings (our own).

**Wikipedia:** [Red–black tree](https://en.wikipedia.org/wiki/Red%E2%80%93black_tree). It says: “The nodes in a red-black tree hold an extra "color" bit, often drawn as red and black, which help ensure that the tree is always approximately balanced.”

**Sources:**

- L. J. Guibas, R. Sedgewick, A dichromatic framework for balanced trees, FOCS (1978), 8–21

### Prefix-free codes make instantaneous decoding match Kraft's inequality

**Remember:** Forbidding any codeword from starting another places codewords at tree leaves, yielding Kraft's inequality.

*Rules out counterexamples.* Rank \#1311. MSC 68P30 (Coding and information theory (compaction, compression, models of communication, encoding schemes, etc.) (aspects in computer science)), 94A29. arXiv cs.IT, cs.DS. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A prefix code over a D-letter alphabet is a set of codewords in which no codeword is a prefix of any other codeword. Equivalently, codewords sit strictly at the leaves of a D-ary rooted tree.

**Problem.** A D-ary prefix code with codeword lengths l<sub>1</sub>, …, l<sub>m</sub> exists if and only if ∑ D^(−l<sub>i</sub>) ≤ 1, and every uniquely decodable code has a prefix code of the same lengths.

**How the definition helps.** At tree leaves, a codeword of length l<sub>i</sub> claims a disjoint fraction D^(−l<sub>i</sub>) of all long strings, so disjointness immediately gives ∑ D^(−l<sub>i</sub>) ≤ 1 (our own). Conversely, assigning lengths in increasing order greedily leaves enough free subtrees whenever the sum is at most 1; decoding also needs zero lookahead (our own).

**Wikipedia:** [Prefix code](https://en.wikipedia.org/wiki/Prefix_code). It says: “For every uniquely decodable code there is a prefix code that has the same code word lengths. Kraft's inequality characterizes the sets of code word lengths that are possible in a uniquely decodable code.”

**Sources:**

- L. G. Kraft, A device for quantizing, grouping, and coding amplitude-modulated pulses, M.S. thesis, MIT (1949)
- T. M. Cover and J. A. Thomas, Elements of Information Theory, 2nd ed. (2006)

### Inverted indexes turn full-text document retrieval into list merging

**Remember:** Transposing document-to-word tables into term posting lists turns corpus search into merging only matching lists.

*True by definition.* Rank \#3894. MSC 68P20 (Information storage and retrieval of data). arXiv cs.IR, cs.DB. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** An inverted index reverses the forward document-to-terms relation by mapping each distinct term in a vocabulary to a sorted posting list of the documents (and optionally positions) containing that term.

**Problem.** Conjunctive, disjunctive, and phrase queries over a corpus of N documents run in time proportional to the sizes of the queried terms' posting lists rather than scanning all N documents.

**How the definition helps.** Pre-transposing the term-document incidence matrix puts every occurrence of a query word together in one sorted list, reducing multi-word queries to linear-time sorted-list intersection or union (our own). The indexing cost moves to maintaining and compressing posting lists as documents arrive (our own).

**Wikipedia:** [Inverted index](https://en.wikipedia.org/wiki/Inverted_index). It says: “an inverted index is a database index storing a mapping from content, such as words or numbers, to its locations in a table, or in a document or a set of documents (named in contrast to a forward index, which maps from documents to content).”

**Sources:**

- C. D. Manning, P. Raghavan, H. Schütze, Introduction to Information Retrieval (2008)

### Union by size bounds tree depth logarithmically

**Remember:** Hanging the smaller tree under the larger doubles subtree size at every step, capping depth at log₂ n.

*Rules out counterexamples.* Rank \#5307. MSC 68P05 (Data structures). arXiv cs.DS. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Union by size stores each set as a rooted tree. It unites two sets by hanging the root of the smaller tree below the root of the larger tree. On a tie, either root may go below the other.

**Problem.** Starting with n singletons, union by size keeps every depth at most ⌊log₂ n⌋. Depth counts the edges from a vertex to its root.

**How the definition helps.** A vertex gains depth only when its tree hangs below a tree at least as large, so its set at least doubles (our own explanation). After d such steps its set has at least 2ᵈ ≤ n elements, so d ≤ ⌊log₂ n⌋. Hanging the larger tree below a singleton at each merger can instead build a chain (our own example).

**Wikipedia:** [Disjoint-set data structure](https://en.wikipedia.org/wiki/Disjoint-set_data_structure). It says: “Both strategies ensure that trees do not become too deep.”

**Sources:** none listed.

### Universal Turing machines turn self-reference into undecidability

**Remember:** Encoding Turing machines as input strings lets one universal machine simulate all others and diagonalize halting.

*Makes the theorem clean to state or prove.* Rank \#194. MSC 68Q04 (Classical models of computation (Turing machines, etc.)), 03D10. arXiv cs.LO, cs.CC. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A universal Turing machine takes a string encoding ⟨M⟩ of any Turing machine M together with an input w, and simulates M running on w step by step. Programs and data therefore live in the same alphabet of finite strings.

**Problem.** No Turing machine can decide, given an arbitrary pair (⟨M⟩, w), whether M eventually halts on w.

**How the definition helps.** Because machines are encoded as strings, a hypothetical halting decider H can be fed a machine D that runs H(⟨D⟩, ⟨D⟩) and does the opposite (our own). That immediate contradiction proves undecidability in a few lines; the heavy lifting moved into building the string encoding and universal simulator (our own).

**Wikipedia:** [Universal Turing machine](https://en.wikipedia.org/wiki/Universal_Turing_machine). It says: “With this encoding of action tables as strings, it becomes possible, in principle, for Turing machines to answer questions about the behaviour of other Turing machines.”

**Sources:**

- A. M. Turing, On Computable Numbers, with an Application to the Entscheidungsproblem, Proc. LMS (1936–1937)
- M. Sipser, Introduction to the Theory of Computation, 3rd ed. (2012)

### Complete DFAs recognize complements by swapping accepting states

**Remember:** Giving every state one outgoing transition per letter lets flipping accepting states complement the language.

*True by definition.* Rank \#1817. MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A complete deterministic finite automaton has exactly one next state for each state and letter. So each word has exactly one run from the start state. The automaton accepts the word when that run ends in an accepting state.

**Problem.** If a complete deterministic finite automaton accepts a language, another one with the same number of states accepts the complement of that language.

**How the definition helps.** With one run per word, the final state decides both acceptance and rejection, so swapping accepting and rejecting states reverses every verdict. A nondeterministic machine first needs determinization by sets of states, which can increase the number of states exponentially (our own).

**Wikipedia:** [Complementation of automata](https://en.wikipedia.org/wiki/Complementation_of_automata), [Regular language](https://en.wikipedia.org/wiki/Regular_language). It says: “A complete deterministic finite automation can be complemented by switching its accepting and non-accepting states while leaving its transitions and initial state unchanged.”

**Sources:**

- [M. O. Rabin, D. Scott, Finite automata and their decision problems, IBM Journal of Research and Development 3 (1959)](https://doi.org/10.1147/rd.32.0114)

### Mutual reachability removes cycles

**Remember:** Contracting each maximal mutually reachable component into one vertex turns any digraph into a DAG.

*True by definition.* Rank \#1532. MSC 68R10 (Graph theory (including graph drawing) in computer science), 05C20. arXiv cs.DM, cs.DS. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A strongly connected component of a directed graph is a maximal set of vertices with paths both ways between any two. The condensation merges each strongly connected component into one vertex. It keeps an edge from one component to a different one when some original edge goes that way.

**Problem.** The condensation of any directed graph has no directed cycles.

**How the definition helps.** A directed cycle of components would give paths both ways between any two vertices on it (our own). Those vertices would then lie in one component, so the cycle could not pass through different components.

**Wikipedia:** [Strongly connected component](https://en.wikipedia.org/wiki/Strongly_connected_component). It says: “If each strongly connected component is contracted to a single vertex, the resulting graph is a directed acyclic graph”

**Sources:** none listed.

### Nonnegative edge weights let Dijkstra settle shortest paths greedily

**Remember:** Forbidding negative edge lengths guarantees the smallest unfinished tentative distance can never decrease.

*Rules out counterexamples.* Rank \#534. MSC 68R10 (Graph theory (including graph drawing) in computer science), 05C85. arXiv cs.DS. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Edge lengths in a finite directed graph are nonnegative if every length is zero or more. Dijkstra’s algorithm keeps a tentative distance for each vertex, the length of the shortest path from the source found so far. It repeatedly finishes the unfinished vertex with the smallest tentative distance.

**Problem.** With nonnegative edge lengths, the unfinished vertex with the smallest tentative distance already has its true shortest distance from the source. So Dijkstra’s algorithm can finish it permanently.

**How the definition helps.** With nonnegative lengths, every prefix of a path is at most as long as the whole path. A shorter path to the chosen vertex would leave the finished vertices at a vertex with a smaller tentative distance, against the choice (our own). With lengths s→a = 2, s→b = 3 and b→a = −2, finishing a first misses the shorter path through b (our own).

**Wikipedia:** [Dijkstra's algorithm](https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm). It says: “Dijkstra's algorithm is commonly used on graphs where the edge weights are non-negative integers or real numbers.”

**Sources:**

- [Edsger W. Dijkstra, A Note on Two Problems in Connexion with Graphs (1959)](https://doi.org/10.1007/BF01386390)

### Homogeneous coordinates turn affine and perspective maps into matrices

**Remember:** Appending a projective coordinate turns translations, rotations, and perspective projections into matrix products.

*True by definition.* Rank \#151. MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)), 51N15, 97G80. arXiv cs.GR, cs.CG. Level 1: early undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Homogeneous coordinates represent a point (x<sub>1</sub>, …, x<sub>d</sub>) in ℝ<sup>d</sup> by any nonzero scalar multiple of (x<sub>1</sub>, …, x<sub>d</sub>, 1) in ℝ<sup>(d+1)</sup>, identifying points at infinity with last coordinate zero.

**Problem.** Every composition of translations, rotations, scalings, and perspective projections in ℝ<sup>d</sup> is represented by multiplying a single (d+1) × (d+1) matrix.

**How the definition helps.** In ℝ<sup>d</sup> a translation x ↦ x + t is not linear, so transformations cannot compose by matrix multiplication alone (our own). Lifting to the extra coordinate w = 1 makes x + t·w linear, and dividing by the transformed w handles perspective foreshortening uniformly (our own).

**Wikipedia:** [Homogeneous coordinates](https://en.wikipedia.org/wiki/Homogeneous_coordinates). It says: “Homogeneous coordinates have a range of applications, including computer graphics and 3D computer vision, where they allow affine transformations and, in general, projective transformations to be easily represented by a matrix.”

**Sources:**

- J. D. Foley, A. van Dam, S. K. Feiner, J. F. Hughes, Computer Graphics: Principles and Practice (1990)

### Unit roundoff turns floating-point hardware into backward-error algebra

**Remember:** Modeling rounding as fl(x∘y) = (x∘y)(1+δ) with \|δ\| ≤ u turns bit-level floats into clean backward error bounds.

*Makes the theorem clean to state or prove.* Rank \#2585. MSC 68U01 (General topics in computing methodologies), 65G50. arXiv cs.NA, math.NA. Level 1: early undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Unit roundoff u (formal machine epsilon) is the tight upper bound on relative rounding error for a floating-point system: absent overflow or underflow, every basic operation satisfies fl(x ∘ y) = (x ∘ y)(1 + δ) with \|δ\| ≤ u.

**Problem.** Any numerical algorithm's accumulated rounding error can be bounded cleanly as exact execution on slightly perturbed inputs, with relative error scaled by u times the problem's condition number.

**How the definition helps.** Abstracting bit-level rounding into a single multiplicative factor (1 + δ) lets relative errors propagate algebraically through sums, dot products, and matrix factorizations without inspecting bit patterns (our own). The hard work is designing pivoting and orthogonalization rules so amplification factors stay small.

**Wikipedia:** [Machine epsilon](https://en.wikipedia.org/wiki/Machine_epsilon). It says: “Machine epsilon or machine precision is an upper bound on the relative approximation error due to rounding in floating point number systems.”

**Sources:**

- Higham, Accuracy and Stability of Numerical Algorithms (2002)

### Unit single-symbol edits define a true string metric computable by prefixes

**Remember:** Counting minimum single-character edits defines a true string metric computed in O(mn) time by prefix DP.

*True by definition.* Rank \#2446. MSC 68U15 (Computing methodologies for text processing; mathematical typography), 68W32, 97C50. arXiv cs.DS, cs.CL. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Levenshtein distance between two strings is the minimum number of single-character insertions, deletions, or substitutions needed to transform one string into the other.

**Problem.** Levenshtein distance satisfies all metric axioms (including the triangle inequality) and is computed exactly in O(mn) time via Wagner–Fischer prefix dynamic programming.

**How the definition helps.** Reversibility of single-character edits gives symmetry, concatenating edit scripts gives the triangle inequality, and inspecting the last operation on prefixes (i, j) immediately yields the three-way recurrence (our own). The hard work is proving conditional quadratic lower bounds under SETH.

**Wikipedia:** [Levenshtein distance](https://en.wikipedia.org/wiki/Levenshtein_distance). It says: “For two strings, it is the minimum number of single-symbol edits—insertions, deletions, or substitutions—required to transform one string into the other.”

**Sources:**

- Levenshtein, Binary Codes Capable of Correcting Deletions, Insertions, and Reversals (1966)

### Summed-area tables answer any rectangular image sum in four lookups

**Remember:** Storing origin-to-(x,y) prefix sums lets inclusion–exclusion compute any rectangular region sum in four lookups.

*True by definition.* Rank \#5351. MSC 68U10 (Computing methodologies for image processing), 68U05. arXiv cs.CV, cs.GR. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A summed-area table (integral image) I(x,y) stores the sum of all pixel intensities in the axis-aligned rectangle from the origin (0,0) to (x,y).

**Problem.** After one linear-time pass to build the table, the sum of pixel values over any axis-aligned rectangle is computed in exactly four table lookups independent of the rectangle's area.

**How the definition helps.** By 2D inclusion–exclusion, the rectangle \[x<sub>1</sub>, x<sub>2</sub>\] × \[y<sub>1</sub>, y<sub>2</sub>\] equals I(x<sub>2</sub>,y<sub>2</sub>) − I(x<sub>1</sub>−1,y<sub>2</sub>) − I(x<sub>2</sub>,y<sub>1</sub>−1) + I(x<sub>1</sub>−1,y<sub>1</sub>−1), telescoping the entire interior sum into four corners (our own). The hard work is allocating enough bit width to prevent integer overflow on large images.

**Wikipedia:** [Summed-area table](https://en.wikipedia.org/wiki/Summed-area_table). It says: “A summed-area table is a data structure and algorithm for quickly and efficiently generating the sum of values in a rectangular subset of a grid.”

**Sources:**

- Crow, Summed-Area Tables for Texture Mapping (1984)

### Term-vector document embeddings turn text retrieval into inner-product geometry

**Remember:** Embedding documents as L²-normalized term vectors makes length-invariant text retrieval a simple dot product.

*Makes the theorem clean to state or prove.* Rank \#4972. MSC 68U35 (Computing methodologies for information systems (hypertext navigation, interfaces, decision support, etc.)), 68T50. arXiv cs.IR, cs.CL. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The vector space model represents each document and query as a sparse vector in ℝ<sup>V</sup> indexed by vocabulary terms (typically weighted by TF–IDF), scoring relevance by cosine similarity ⟨d, q⟩ / (‖d‖‖q‖).

**Problem.** Ranking documents by cosine similarity is invariant to document length scaling and executes over sparse inverted posting lists by accumulating only shared-term products.

**How the definition helps.** Embedding text into an inner-product space turns fuzzy topical similarity into Euclidean angle, while normalizing vector lengths removes bias toward long documents and lets inverted indexes skip zero coordinates (our own). The hard work is weighting terms and capturing synonymy via low-rank or neural embeddings.

**Wikipedia:** [Vector space model](https://en.wikipedia.org/wiki/Vector_space_model). It says: “Vector space model (VSM) or term vector model is an algebraic model for representing text documents (or more generally, items) as vectors such that the distance between vectors represents the relevance between the documents.”

**Sources:**

- Salton, Wong &amp; Yang, A Vector Space Model for Automatic Indexing (1975)

### Big O notation makes algorithm speed machine-independent

**Remember:** Dropping constant factors and small terms via f = O(g) makes complexity bounds machine-independent.

*True by definition.* Rank \#972. MSC 68W40 (Analysis of algorithms), 68Q25. arXiv cs.DS, cs.CC. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A nonnegative function f(n) is O(g(n)) if there exist constants c &gt; 0 and n<sub>0</sub> such that f(n) ≤ c·g(n) for all n ≥ n<sub>0</sub>. This quotients out constant speedups and small-input overhead, keeping only the asymptotic growth rate.

**Problem.** Running-time bounds in O(g(n)) stay invariant across constant-factor changes of hardware, instruction set, or encoding, and compose additively and multiplicatively.

**How the definition helps.** Multiplying a step count by any fixed hardware constant is absorbed into the constant c, so the same O(g(n)) class holds on every equivalent machine (our own). Likewise, adding O(g) + O(h) gives O(max(g, h)) and multiplying gives O(g·h) directly from the inequality. The work moves to showing that different RAM models simulate each other with constant slowdown (our own).

**Wikipedia:** [Big O notation](https://en.wikipedia.org/wiki/Big_O_notation). It says: “In computer science, big O notation is used to classify algorithms by how their run time or space requirements grow with the input.”

**Sources:**

- D. E. Knuth, Big Omicron and big Omega and big Theta, SIGACT News 8(2) (1976), 18–24
- T. H. Cormen, C. E. Leiserson, R. L. Rivest, C. Stein, Introduction to Algorithms, 3rd ed. (2009)

### Optimal substructure reduces exponential search to Bellman dynamic programming

**Remember:** Structuring states so optimal answers contain optimal subproblems turns exponential search into polynomial DP.

*True by definition.* Rank \#910. MSC 68W01 (General topics in the theory of algorithms), 90C39. arXiv cs.DS. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An optimization problem has optimal substructure when an optimal solution to any instance can be constructed directly from optimal solutions to strictly smaller subproblems.

**Problem.** Whenever a problem has optimal substructure and polynomially many overlapping subproblems, memoized recursion or bottom-up dynamic programming finds the global optimum in polynomial time.

**How the definition helps.** Optimal substructure proves by cut-and-paste contradiction that the value function satisfies Bellman's recurrence over subproblems, so caching each subproblem once eliminates redundant exponential branching (our own). The hard work is choosing a state representation rich enough to make subproblems independent.

**Wikipedia:** [Optimal substructure](https://en.wikipedia.org/wiki/Optimal_substructure). It says: “In computer science, a problem is said to have optimal substructure if an optimal solution can be constructed from optimal solutions of its subproblems.”

**Sources:**

- Bellman, Dynamic Programming (1957)

### Loop invariants turn iterative algorithm correctness into induction

**Remember:** A predicate preserved by every iteration reduces loop correctness to base case, step, and exit condition.

*True by definition.* Rank \#1943. MSC 68W01 (General topics in the theory of algorithms), 68Q60, 97P50. arXiv cs.DS, cs.LO. Level 1: early undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** A loop invariant is a logical predicate over program state that holds immediately before loop entry and is preserved by every execution of the loop body.

**Problem.** When a loop with invariant I terminates with negated guard ¬B, the postcondition I ∧ ¬B holds automatically, proving partial correctness for all input sizes.

**How the definition helps.** Mathematical induction over the iteration count makes preservation of I immediate from one loop body step, so combining I with ¬B at exit directly yields the desired output specification (our own). The hard work is discovering an invariant strong enough to imply the postcondition yet weak enough to be preserved.

**Wikipedia:** [Loop invariant](https://en.wikipedia.org/wiki/Loop_invariant). It says: “The loop invariants will be true on entry into a loop and following each iteration, so that on exit from the loop, both the loop invariants and the loop termination condition can be guaranteed.”

**Sources:**

- Hoare, An Axiomatic Basis for Computer Programming (1969)

### The master theorem classifies divide-and-conquer recurrences by critical exponent

**Remember:** Comparing combine cost f(n) with leaf count n^(log<sub>b</sub> a) reveals immediately which recursion level dominates T(n).

*True by definition.* Rank \#793. MSC 68W40 (Analysis of algorithms), 68W01, 39A60. arXiv cs.DS. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a divide-and-conquer recurrence T(n) = a T(n/b) + f(n) with a ≥ 1, b &gt; 1, the critical exponent c<sub>crit</sub> = log<sub>b</sub> a measures the polynomial growth rate of the number of recursion-tree leaves.

**Problem.** Comparing f(n) polynomially against n^(log<sub>b</sub> a) solves T(n) asymptotically in three cases: leaf-dominated Θ(n^(log<sub>b</sub> a)), balanced Θ(n^(log<sub>b</sub> a) log<sup>(k+1)</sup> n), or root-dominated Θ(f(n)).

**How the definition helps.** Unrolling the recursion tree yields a geometric series whose ratio compares f(n/b<sup>i</sup>) against a<sup>(-i)</sup> f(n), so the dominant term is determined immediately by whether the ratio is &lt; 1, = 1, or &gt; 1 (our own). The hard work is handling unequal subproblem splits via the Akra–Bazzi integral generalization.

**Wikipedia:** [Master theorem (analysis of algorithms)](https://en.wikipedia.org/wiki/Master_theorem_%28analysis_of_algorithms%29). It says: “In the analysis of algorithms, the master theorem for divide-and-conquer recurrences provides an asymptotic analysis for many recurrence relations that occur in the analysis of divide-and-conquer algorithms.”

**Sources:**

- Bentley, Haken &amp; Saxe, A General Method for Solving Divide-and-Conquer Recurrences (1980)

### Sequential consistency reduces concurrent memory traces to one total order

**Remember:** Requiring one global interleaving respecting each processor's program order simplifies shared-memory correctness.

*Makes the theorem clean to state or prove.* Rank \#5508. MSC 68M07 (Mathematical problems of computer architecture), 68M14. arXiv cs.DC, cs.AR. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A multiprocessor execution is sequentially consistent if its outcome equals that of some single global total order of all memory operations in which each processor's operations appear in its own program order.

**Problem.** Correctness of mutual-exclusion and shared-memory algorithms can be proved by reasoning solely over interleavings of program-ordered steps, independent of physical wall-clock timing.

**How the definition helps.** By abstracting caches and interconnects as a single switch feeding one processor at a time into shared memory, sequential consistency eliminates out-of-order visibility anomalies directly in the model (our own). The implementation work shifts to memory fences and cache-coherence protocols that enforce this illusion efficiently (our own).

**Wikipedia:** [Sequential consistency](https://en.wikipedia.org/wiki/Sequential_consistency). It says: “the result of any execution is the same as if the operations of all the processors were executed in some sequential order, and the operations of each individual processor appear in this sequence in the order specified by its program.”

**Sources:**

- L. Lamport, How to make a multiprocessor computer that correctly executes multiprocess programs, IEEE Trans. Comput. C-28 (1979), 690–691

### Consistent hashing limits key remapping to n/m on server churn

**Remember:** Hashing keys and m servers onto one ring ensures adding or removing a server only moves its n/m arc keys.

*True by definition.* Rank \#4180. MSC 68M11 (Internet topics), 68P05. arXiv cs.DC, cs.DS. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Consistent hashing maps both data keys and storage servers onto the same circular hash space, assigning each key to the first server encountered clockwise from its hash value.

**Problem.** When a server joins or leaves an m-server system storing n keys, only n/m keys need to be remapped on average, rather than almost all keys as in modular hashing.

**How the definition helps.** Inserting or deleting one point on the ring changes the clockwise successor only for keys lying in the single adjacent arc of average length 1/m, leaving all other key-to-server assignments untouched (our own). Adding O(log m) virtual nodes per server further concentrates load balance across arcs (our own).

**Wikipedia:** [Consistent hashing](https://en.wikipedia.org/wiki/Consistent_hashing). It says: “consistent hashing is a special kind of hashing technique such that when a hash table is resized, only n/m keys need to be remapped on average where n is the number of keys and m is the number of slots.”

**Sources:**

- D. Karger, E. Lehman, T. Leighton, R. Panigrahy, M. Levine, D. Lewin, Consistent hashing and random trees, STOC (1997), 654–663

### Generate and propagate signals cut carry-lookahead addition to O(log n) depth

**Remember:** Encoding bits as carry-generate and carry-propagate pairs turns addition into an associative O(log n) prefix scan.

*True by definition.* Rank \#5978. MSC 68M07 (Mathematical problems of computer architecture), 68Q06. arXiv cs.AR, cs.CC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A carry-lookahead adder assigns each bit position i a generate bit g<sub>i</sub> = a<sub>i</sub> ∧ b<sub>i</sub> (always creates a carry) and a propagate bit p<sub>i</sub> = a<sub>i</sub> ⊕ b<sub>i</sub> (passes an incoming carry through). Block carry behavior combines adjacent pairs via (G, P) = (g<sub>2</sub> ∨ (p<sub>2</sub> ∧ g<sub>1</sub>), p<sub>2</sub> ∧ p<sub>1</sub>).

**Problem.** Two n-bit binary integers can be added by a Boolean circuit of depth O(log n) and size O(n log n) instead of linear ripple-carry delay.

**How the definition helps.** The block combination operator on (g, p) pairs is associative, so all n prefix carries can be evaluated in parallel by a balanced binary tree of depth ⌈log₂ n⌉ (our own). The engineering work moves to balancing fan-out and wiring area in concrete trees like Kogge–Stone and Brent–Kung (our own).

**Wikipedia:** [Carry-lookahead adder](https://en.wikipedia.org/wiki/Carry-lookahead_adder). It says: “The carry-lookahead adder calculates one or more carry bits before the sum, which reduces the wait time to calculate the result of the larger-value bits of the adder.”

**Sources:**

- R. P. Brent, H. T. Kung, A regular layout for parallel adders, IEEE Trans. Comput. C-31 (1982), 260–264

### Marker messages capture consistent global snapshots without halting execution

**Remember:** Flushing markers along FIFO links splits pre- and post-snapshot messages so recorded states form a consistent cut.

*True by definition.* Rank \#6684. MSC 68M14 (Distributed systems), 68W15. arXiv cs.DC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In the Chandy–Lamport snapshot protocol over FIFO channels, a process records its local state upon seeing the first marker, sends markers on all outgoing links, and logs incoming messages on each other link until a marker arrives there.

**Problem.** The collected local states and channel logs form a causally consistent global state reachable from the initial execution without ever pausing application messages.

**How the definition helps.** Because FIFO channels prevent post-snapshot messages from overtaking a marker, no message sent after a process's snapshot can be recorded as received before another process's snapshot, guaranteeing cut consistency directly (our own). The theorem also implies any stable property like deadlock or termination detected in the snapshot persists forever (our own).

**Wikipedia:** [Chandy–Lamport algorithm](https://en.wikipedia.org/wiki/Chandy%E2%80%93Lamport_algorithm). It says: “The Chandy–Lamport algorithm is a snapshot algorithm that is used in distributed systems for recording a consistent global state of an asynchronous system.”

**Sources:**

- K. M. Chandy, L. Lamport, Distributed snapshots: determining global states of distributed systems, ACM Trans. Comput. Syst. 3 (1985), 63–75

### Additive increase with multiplicative decrease forces fair congestion sharing

**Remember:** Growing rates linearly and shrinking them by a common factor drives competing flows strictly to equal shares.

*True by definition.* Rank \#7120. MSC 68M12 (Network protocols), 68M20. arXiv cs.NI. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An additive-increase/multiplicative-decrease (AIMD) control law updates each flow's rate x<sub>i</sub> by x<sub>i</sub> ← x<sub>i</sub> + α when the link is underutilized and x<sub>i</sub> ← β x<sub>i</sub> (with 0 &lt; β &lt; 1) whenever congestion is signaled.

**Problem.** Multiple flows sharing a bottleneck link under synchronous AIMD feedback converge to equal fair shares, whereas AIAD and MIMD fail to converge to fairness.

**How the definition helps.** Multiplicative scaling by β keeps the ratio x<sub>1</sub> / x<sub>2</sub> unchanged while shrinking the gap \|x<sub>1</sub> − x<sub>2</sub>\|, and additive increase adds the same α to both flows, strictly moving the vector toward the diagonal x<sub>1</sub> = x<sub>2</sub> at every cycle (our own). Real TCP analysis must additionally account for heterogeneous round-trip times and asynchronous loss (our own).

**Wikipedia:** [Additive increase/multiplicative decrease](https://en.wikipedia.org/wiki/Additive_increase/multiplicative_decrease). It says: “Multiple flows using AIMD congestion control will eventually converge to an equal usage of a shared link. The related schemes of multiplicative-increase/multiplicative-decrease (MIMD) and additive-increase/additive-decrease (AIAD) do not reach stability.”

**Sources:**

- D.-M. Chiu, R. Jain, Analysis of the increase and decrease algorithms for congestion avoidance in computer networks, Comput. Networks ISDN Syst. 17 (1989), 1–14

### No-read-up and no-write-down make confidentiality an inductive invariant

**Remember:** Enforcing no-read-up and no-write-down over security labels makes confidentiality hold inductively on all runs.

*True by definition.* Rank \#5950. MSC 68M25 (Computer security). arXiv cs.CR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Bell–LaPadula state-machine model assigns every subject a clearance and every object a security classification from a lattice, enforcing the simple security property (no read up) and the \*-property (no write down).

**Problem.** If a system starts in a secure state and every state transition preserves the no-read-up and no-write-down rules, then every reachable state is secure (the Basic Security Theorem).

**How the definition helps.** Formulating confidentiality as two local per-access inequalities turns global secrecy preservation into a one-step induction over state transitions (our own). The hard work moves into analyzing covert channels and trusted downgraders that lie outside the state-machine model (our own).

**Wikipedia:** [Bell–LaPadula model](https://en.wikipedia.org/wiki/Bell%E2%80%93LaPadula_model). It says: “The model is a formal state transition model of computer security policy that describes a set of access control rules which use security labels on objects and clearances for subjects.”

**Sources:**

- D. E. Bell, L. J. LaPadula, Secure Computer Systems: Unified Exposition and Multics Interpretation, MITRE Tech. Rep. ESD-TR-75-306 (1976)

### Bisection bandwidth lower-bounds all-to-all network throughput

**Remember:** Taking the minimum edge capacity across equal vertex halves immediately bounds worst-case all-to-all throughput.

*Makes the theorem clean to state or prove.* Rank \#8405. MSC 68M10 (Network design and communication in computer systems), 68R10. arXiv cs.NI, cs.DC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The bisection bandwidth BB(G) of a network graph G = (V, E, w) is the minimum total capacity of edges crossing between a subset S ⊂ V of size \|V\|/2 and its complement V \\ S. A topology has full bisection bandwidth when BB(G) ≥ \|V\|/2.

**Problem.** Any permutation routing in which every node sends unit flow across the minimum bisection requires at least \|V\| / (2 · BB(G)) time, so full bisection bandwidth is necessary for bottleneck-free all-to-all matching traffic.

**How the definition helps.** Matching all \|V\|/2 nodes of the bottleneck half S to nodes in V \\ S forces \|V\|/2 units of flow across the cut of capacity BB(G), giving the throughput bound directly from the min-cut definition (our own). The design challenge is achieving high bisection bandwidth with low node degree and wiring cost (our own).

**Wikipedia:** [Bisection bandwidth](https://en.wikipedia.org/wiki/Bisection_bandwidth). It says: “The bisection bandwidth of a network topology is the minimum bandwidth available between any two such partitions.”

**Sources:**

- F. T. Leighton, Introduction to Parallel Algorithms and Architectures: Arrays, Trees, Hypercubes (1992)

### Inverse-period static priorities guarantee schedulability up to ln 2

**Remember:** Setting static priorities inversely to period is optimal and meets all deadlines up to utilization n(2<sup>1/n</sup> − 1).

*True by definition.* Rank \#6039. MSC 68M20 (Performance evaluation, queueing, and scheduling in the context of computer systems), 68W40. arXiv cs.OS, cs.PF. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Rate-monotonic scheduling assigns every periodic real-time task a fixed preemptive priority strictly decreasing with its period T<sub>i</sub>: shorter-period tasks always preempt longer-period ones.

**Problem.** If any fixed-priority schedule can meet all deadlines of n independent periodic tasks, rate-monotonic scheduling can; moreover, total utilization ∑ C<sub>i</sub> / T<sub>i</sub> ≤ n(2<sup>1/n</sup> − 1) (always ≥ ln 2 ≈ 69.3%) suffices for schedulability.

**How the definition helps.** Swapping priorities of two adjacent tasks if a longer period outranks a shorter one only eases the critical-instant workload, proving optimality directly; the utilization bound then comes from minimizing ∑ C<sub>i</sub> / T<sub>i</sub> at the simultaneous-release critical instant (our own). Computing exact worst-case response times above ln 2 requires fixed-point recurrence checks (our own).

**Wikipedia:** [Rate-monotonic scheduling](https://en.wikipedia.org/wiki/Rate-monotonic_scheduling). It says: “The static priorities are assigned according to the cycle duration of the job, so a shorter cycle duration results in a higher job priority.”

**Sources:**

- C. L. Liu, J. W. Layland, Scheduling algorithms for multiprogramming in a hard-real-time environment, J. ACM 20 (1973), 46–61

### Hub and authority scores turn web link analysis into SVD eigenvectors

**Remember:** Coupling hub and authority sums via h = Aa and a = Aᵀh turns link ranking into principal eigenvectors of AᵀA.

*True by definition.* Rank \#6621. MSC 68M11 (Internet topics), 68P20. arXiv cs.IR, cs.SI. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** In Kleinberg's HITS model, each web page carries an authority score proportional to the sum of hub scores of pages linking to it (a = A<sup>T</sup> h) and a hub score proportional to the sum of authority scores of pages it links to (h = A a), where A is the link adjacency matrix.

**Problem.** Iteratively updating and normalizing hub and authority vectors converges to the principal eigenvectors of A A<sup>T</sup> and A<sup>T</sup> A, capturing mutually reinforcing topic communities.

**How the definition helps.** Substituting h = A a into a = A<sup>T</sup> h immediately yields a = (A<sup>T</sup> A) a and h = (A A<sup>T</sup>) h, turning mutual link reinforcement into symmetric positive-semidefinite power iteration (our own). The practical work lies in constructing a focused query subgraph before running the iteration (our own).

**Wikipedia:** [HITS algorithm](https://en.wikipedia.org/wiki/HITS_algorithm). It says: “In other words, a good hub represents a page that pointed to many other pages, while a good authority represents a page that is linked by many different hubs.”

**Sources:**

- J. M. Kleinberg, Authoritative sources in a hyperlinked environment, J. ACM 46 (1999), 604–632

### Slotted time frames double random-access ALOHA peak throughput

**Remember:** Aligning transmissions to discrete slots halves the collision window and doubles peak throughput to 1/e.

*Rules out counterexamples.* Rank \#6679. MSC 68M12 (Network protocols), 68M18. arXiv cs.NI. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In Pure ALOHA, stations transmit fixed-length packets at arbitrary times so any overlap within a two-packet window destroys both frames. Slotted ALOHA restricts transmissions to begin only at synchronized slot boundaries of length one packet.

**Problem.** Under Poisson offered load G packets per slot, Slotted ALOHA achieves throughput G e<sup>−G</sup> peaking at 1/e ≈ 36.8%, exactly double Pure ALOHA's peak of 1/(2e) ≈ 18.4%.

**How the definition helps.** Slot alignment eliminates partial overlaps, cutting each packet's vulnerable collision interval from 2T to T and replacing e<sup>−2G</sup> by e<sup>−G</sup> immediately (our own). Stabilizing the backlog dynamics under retransmissions requires backoff control beyond the static Poisson bound (our own).

**Wikipedia:** [ALOHAnet](https://en.wikipedia.org/wiki/ALOHAnet). It says: “While simple to implement, this results in an efficiency of only 18.4%. A later advancement, Slotted ALOHA, improved the efficiency of the protocol by reducing the chance of collision, improving throughput to 36.8%.”

**Sources:**

- L. G. Roberts, ALOHA packet system with and without slots and capture, ACM SIGCOMM Comput. Commun. Rev. 5 (1975), 28–42

### Unit disk graphs bound wireless independent sets by local disk packing

**Remember:** Connecting nodes within unit Euclidean distance caps every neighborhood's independent set at five by packing.

*True by definition.* Rank \#4861. MSC 68M18 (Wireless sensor networks as related to computer science), 05C62. arXiv cs.CG, cs.NI. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A unit disk graph is the intersection graph of equal-radius disks in the Euclidean plane: vertices represent points in ℝ<sup>2</sup>, with an edge between two vertices whenever their Euclidean distance is at most a fixed unit threshold.

**Problem.** In any unit disk graph, every vertex's closed neighborhood has independence number at most 5, making greedy maximal independent sets a 5-approximation to maximum independent set and bounding dominating-set backbones.

**How the definition helps.** Because any two non-adjacent neighbors of a vertex v lie at distance &gt; 1 from each other and ≤ 1 from v, they subtend an angle &gt; 60° at v, so at most five can fit around 360° (our own). This local geometric packing immediately gives constant-factor approximations where general graphs are inapproximable (our own).

**Wikipedia:** [Unit disk graph](https://en.wikipedia.org/wiki/Unit_disk_graph). It says: “a unit disk graph is the intersection graph of a family of unit disks in the Euclidean plane. That is, it is a graph with one vertex for each disk in the family, and with an edge between two vertices whenever the corresponding vertices lie within a unit distance of each other.”

**Sources:**

- B. N. Clark, C. J. Colbourn, D. S. Johnson, Unit disk graphs, Discrete Math. 86 (1990), 165–177

### Quorum thresholds force every read to intersect every write

**Remember:** Making read and write vote thresholds sum above total weight guarantees every read sees the latest write.

*Rules out counterexamples.* Rank \#9292. MSC 68M14 (Distributed systems), 68M12. arXiv cs.DC. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Each replica of a data item has a fixed positive vote weight. A read quorum or a write quorum is a group of replicas whose total weight reaches the threshold of that operation. The read threshold plus the write threshold must exceed the total weight of all replicas.

**Problem.** Every read quorum intersects every write quorum. If stored versions never decrease, a read after a completed quorum write sees its version or a newer one.

**How the definition helps.** Disjoint read and write quorums would together hold at least the sum of the thresholds, which is more weight than exists. So a read quorum contains a replica from the last write and, since stored versions never decrease, sees that version or a newer one. At equality this fails: with four one-vote replicas, writing to two and reading the other two misses the write (our own example).

**Wikipedia:** [Quorum (distributed computing)](https://en.wikipedia.org/wiki/Quorum_%28distributed_computing%29). It says: “it ensures that a read quorum contains at least one site with the newest version of the data item.”

**Sources:**

- [David K. Gifford, Weighted Voting for Replicated Data (1979)](https://doi.org/10.1145/800215.806583)

### Empty diametral disks make Gabriel graphs locally planar for sensor routing

**Remember:** Keeping edge pq iff its diametral disk is empty builds a connected planar subgraph locally from 1-hop neighbors.

*True by definition.* Rank \#5385. MSC 68M18 (Wireless sensor networks as related to computer science), 68U05. arXiv cs.NI, cs.CG. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Gabriel graph of a planar point set S connects two points p, q ∈ S precisely when the closed disk with diameter pq contains no other point of S. Within a unit disk graph, each node can test this condition using only its one-hop neighbors' coordinates.

**Problem.** The Gabriel graph of any unit disk graph is connected, planar, and computable locally in one round, enabling guaranteed-delivery geographic face routing.

**How the definition helps.** Any two crossing edges would force one endpoint inside the other edge's diametral disk, so the empty-disk rule excludes crossings directly and keeps the graph a subgraph of the Delaunay triangulation (our own). Preserving connectivity follows because deleting any longer triangle edge leaves a two-hop detour of shorter edges (our own).

**Wikipedia:** [Gabriel graph](https://en.wikipedia.org/wiki/Gabriel_graph). It says: “it is the graph G with vertex set S in which any two distinct points p∈S and q∈S are adjacent precisely when the closed disc having pq as a diameter contains no other points.”

**Sources:**

- B. Karp, H. T. Kung, GPSR: Greedy perimeter stateless routing for wireless networks, MobiCom (2000), 243–254

### Earliest-deadline priority makes 100% utilization tight for scheduling

**Remember:** Always running the ready job with nearest deadline makes total utilization ≤ 1 both necessary and sufficient.

*Makes the theorem clean to state or prove.* Rank \#6420. MSC 68M20 (Performance evaluation, queueing, and scheduling in the context of computer systems), 90B35. arXiv cs.OS, cs.DS. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Earliest deadline first (EDF) is a dynamic preemptive uniprocessor policy that at every moment executes whichever released job has the soonest absolute deadline.

**Problem.** If any preemptive schedule meets all deadlines of independent jobs, EDF meets them all; for periodic tasks with deadlines equal to periods, all deadlines are met iff ∑ C<sub>i</sub>/T<sub>i</sub> ≤ 1.

**How the definition helps.** Swapping any out-of-order slice in a feasible schedule to serve the earlier-deadline job first never violates either deadline, turning any feasible schedule into EDF (our own). A missed deadline therefore forces a busy interval whose total demand exceeds its length, giving ∑ C<sub>i</sub>/T<sub>i</sub> &gt; 1 (our own).

**Wikipedia:** [Earliest deadline first scheduling](https://en.wikipedia.org/wiki/Earliest_deadline_first_scheduling). It says: “EDF can guarantee that all deadlines are met provided that the total CPU utilization is not more than 100%.”

**Sources:**

- C. L. Liu and J. W. Layland, Scheduling Algorithms for Multiprogramming in a Hard-Real-Time Environment, JACM 20(1) (1973), 46–61

### Static single assignment turns dataflow chains into direct variable links

**Remember:** Assigning every variable version once (with φ-nodes at joins) makes each use point to a unique definition.

*True by definition.* Rank \#4071. MSC 68N20 (Theory of compilers and interpreters), 68N15. arXiv cs.PL. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A program is in static single-assignment (SSA) form if every variable is assigned syntactically once, with φ-functions at control-flow merge points selecting among incoming versions.

**Problem.** In SSA form, every variable use has a single reaching definition, simplifying sparse constant propagation and dead-code elimination, and making strict SSA interference graphs chordal.

**How the definition helps.** Splitting each assignment into a fresh name collapses quadratic def–use chains into O(1) lookup from any use to its sole definition (our own). Dominance frontiers place minimal φ-nodes, and live ranges become subtrees of the dominator tree, making register interference graphs chordal (our own).

**Wikipedia:** [Static single-assignment form](https://en.wikipedia.org/wiki/Static_single-assignment_form). It says: “SSA makes numerous analyses needed for optimizations easier to perform, such as determining use-define chains, because when looking at a use of a variable there is only one place where that variable may have received a value.”

**Sources:**

- R. Cytron, J. Ferrante, B. K. Rosen, M. N. Wegman, F. K. Zadeck, Efficiently computing static single assignment form and the control dependence graph, TOPLAS 13(4) (1991), 451–490

### Behavioral subtyping makes subclass substitution preserve every proof

**Remember:** Defining S ≤ T so every provable property of T holds for S lets client proofs survive subclass substitution.

*True by definition.* Rank \#3799. MSC 68N19 (Other programming paradigms (object-oriented, sequential, concurrent, automatic, etc.)), 68N30. arXiv cs.PL, cs.SE. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Liskov substitution principle defines strong behavioral subtyping: S is a subtype of T only if every property φ(x) provable about objects x of type T also holds for every object y of type S.

**Problem.** Any client program verified solely against a supertype's specification remains correct when supplied with instances of any behavioral subtype, without re-verifying the client.

**How the definition helps.** Building preservation of all provable behavioral properties directly into the subtyping relation makes client-proof transfer immediate by definition (our own). Concrete verification reduces this global requirement to checking weakened preconditions, strengthened postconditions, and preserved invariants on each overridden method (our own).

**Wikipedia:** [Liskov substitution principle](https://en.wikipedia.org/wiki/Liskov_substitution_principle). It says: “Let φ(x) be a property provable about objects x of type T. Then φ(y) should be true for objects y of type S where S is a subtype of T.”

**Sources:**

- B. H. Liskov, J. M. Wing, A behavioral notion of subtyping, ACM Trans. Program. Lang. Syst. 16 (1994), 1811–1841

### Bounded lookahead LR(k) grammars guarantee linear-time deterministic parsing

**Remember:** Requiring k lookahead tokens to uniquely determine each rightmost handle guarantees linear-time parsing.

*Rules out counterexamples.* Rank \#4086. MSC 68N20 (Theory of compilers and interpreters), 68Q45. arXiv cs.PL, cs.FL. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A context-free grammar is LR(k) if a deterministic bottom-up parser reading left to right can uniquely decide every shift or reduce action of a rightmost derivation in reverse using only its stack contents and at most k lookahead input tokens.

**Problem.** Every LR(k) grammar generates a deterministic context-free language and is parsed in strict O(n) time without backtracking; conversely, every deterministic context-free language has an LR(1) grammar (Knuth).

**How the definition helps.** Because the set of viable prefixes of a context-free grammar is always regular, encoding them into a deterministic finite automaton with k-token lookahead turns each parse decision into an O(1) table lookup (our own). The practical work lies in compressing canonical LR tables via LALR state merging without introducing conflicts (our own).

**Wikipedia:** [LR parser](https://en.wikipedia.org/wiki/LR_parser). It says: “LR parsers are a type of bottom-up parser that analyse deterministic context-free languages in linear time.”

**Sources:**

- D. E. Knuth, On the translation of languages from left to right, Inform. and Control 8 (1965), 607–639

### Contravariant inputs and covariant outputs keep function subtyping sound

**Remember:** Reversing subtyping on function inputs and preserving it on outputs keeps higher-order substitution type-safe.

*Rules out counterexamples.* Rank \#5064. MSC 68N15 (Theory of programming languages). arXiv cs.PL. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Type variance specifies how a type constructor propagates subtyping: A → B is contravariant in its input type A (if A' ≤ A then (A → B) ≤ (A' → B)) and covariant in its output type B (if B ≤ B' then (A → B) ≤ (A → B')). Mutable containers are invariant.

**Problem.** A function of type A → B can safely replace any expected function of type A' → B' whenever A' ≤ A and B ≤ B', whereas making function parameters or mutable arrays covariant breaks type safety.

**How the definition helps.** Requiring A' ≤ A ensures every argument a caller supplies as an A' is already a valid A for the function, while B ≤ B' ensures its result satisfies callers expecting B' (our own). Checking variance across recursive and generic definitions moves the work into polarity tracking during type checking (our own).

**Wikipedia:** [Type variance](https://en.wikipedia.org/wiki/Type_variance). It says: “On the other hand, "function from Animal to String" is a subtype of "function from Cat to String" because the function type constructor is contravariant in the parameter type. Here, the subtyping relation of the simple types is reversed for the complex types.”

**Sources:**

- B. C. Pierce, Types and Programming Languages (2002)

### Monotone finite-height dataflow equations guarantee terminating fixed points

**Remember:** Casting compiler analyses as monotone maps on a finite-height lattice guarantees worklist iteration terminates.

*True by definition.* Rank \#4738. MSC 68N20 (Theory of compilers and interpreters), 06A12. arXiv cs.PL. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A monotone data-flow framework assigns each node of a control-flow graph a monotone transfer function over a finite-height join-semilattice of abstract facts, combining values along incoming edges with the lattice join.

**Problem.** Repeatedly recomputing node equations in any worklist order always terminates in finitely many steps at the unique least fixed point, yielding a sound compiler optimization invariant.

**How the definition helps.** Monotonicity keeps every update moving strictly upward in the lattice, so each of the n nodes can change at most h times (the lattice height), guaranteeing termination in O(h · \|E\|) evaluations by Kleene's fixed-point principle (our own). Proving distributive analyses match the meet-over-all-paths optimum requires Kildall's lemma (our own).

**Wikipedia:** [Data-flow analysis](https://en.wikipedia.org/wiki/Data-flow_analysis). It says: “A simple way to perform data-flow analysis of programs is to set up data-flow equations for each node of the control-flow graph and solve them by repeatedly calculating the output from the input locally at each node until the whole system stabilizes, i.e., it reaches a fixpoint.”

**Sources:**

- G. A. Kildall, A unified approach to global program optimization, POPL (1973), 194–206

### Message-isolated actors eliminate shared-memory data races by design

**Remember:** Confining mutable state inside private actors that interact solely by messages rules out lock-based data races.

*Rules out counterexamples.* Rank \#5703. MSC 68N19 (Other programming paradigms (object-oriented, sequential, concurrent, automatic, etc.)), 68Q85. arXiv cs.PL, cs.DC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In the actor model of concurrency, each actor encapsulates private local state and processes incoming messages one at a time, reacting only by updating its own state, creating new actors, or sending asynchronous messages to other actors.

**Problem.** Concurrent programs structured as actors cannot suffer low-level shared-memory data races and require no mutexes to protect internal actor state.

**How the definition helps.** Because no two actors share mutable memory and each actor handles one message atomically before starting the next, unsynchronized concurrent memory writes are excluded structurally (our own). Concurrency bugs move up a level to message-ordering protocols, livelock, and mailbox overflow (our own).

**Wikipedia:** [Actor model](https://en.wikipedia.org/wiki/Actor_model). It says: “Actors may modify their own private state, but can only affect each other indirectly through messaging (removing the need for lock-based synchronization).”

**Sources:**

- C. Hewitt, P. Bishop, R. Steiger, A universal modular ACTOR formalism for artificial intelligence, IJCAI (1973), 235–245

### SLD resolution keeps Horn-clause proof search linear and complete

**Remember:** Resolving one selected goal literal against definite program clauses stays complete for Horn logic.

*Rules out counterexamples.* Rank \#7425. MSC 68N17 (Logic programming), 68V15. arXiv cs.LO, cs.PL. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** SLD resolution (Selective Linear Definite clause resolution) restricts general resolution to Horn programs by maintaining a single goal clause and always resolving one chosen literal in that goal with the head of a program clause.

**Problem.** SLD resolution is sound and refutation-complete for definite Horn clauses regardless of which literal selection rule is fixed.

**How the definition helps.** Because every definite clause has exactly one positive literal, linear goal-driven chains never need to resolve two program clauses with each other, turning theorem proving into recursive procedure calls (our own). The remaining work lies in fair search ordering so infinite branches do not hide finite refutations (our own).

**Wikipedia:** [SLD resolution](https://en.wikipedia.org/wiki/SLD_resolution). It says: “SLD resolution (Selective Linear Definite clause resolution) is the basic inference rule used in logic programming. It is a refinement of resolution that is both sound and refutation complete for Horn clauses.”

**Sources:**

- J. W. Lloyd, Foundations of Logic Programming, 2nd ed. (1987)

### Safe resource states let the Banker's algorithm prevent deadlock proactively

**Remember:** Granting a resource request only when some completion order lets all processes finish prevents OS deadlocks.

*Rules out counterexamples.* Rank \#5893. MSC 68N25 (Theory of operating systems). arXiv cs.OS. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Given each process's declared maximum claim and current allocation, a system state is safe if there exists a sequence of all processes such that each process's remaining need can be met by currently free resources plus those released by earlier processes in the sequence.

**Problem.** If an operating system starts in a safe state and grants a resource request only when the resulting state remains safe, deadlock can never occur.

**How the definition helps.** By construction, every safe state carries an explicit witness schedule along which all processes finish and release their resources, making deadlock-freedom an invariant of every granted allocation (our own). Checking safety greedily takes O(m n<sup>2</sup>) time, though requiring advance maximum claims limits practical use (our own).

**Wikipedia:** [Banker's algorithm](https://en.wikipedia.org/wiki/Banker%27s_algorithm). It says: “Banker's algorithm is a resource allocation and deadlock avoidance algorithm developed by Edsger Dijkstra that tests for safety by simulating the allocation of predetermined maximum possible amounts of all resources, and then makes an "s-state" check to test for possible deadlock conditions for all other pending activities, before deciding whether allocation should be allowed to continue.”

**Sources:**

- E. W. Dijkstra, Cooperating sequential processes, EWD-123 (1965)

### The stack inclusion property rules out Bélády's paging anomaly

**Remember:** Keeping k-frame cache pages always inside (k + 1)-frame pages guarantees more memory never increases page faults.

*Rules out counterexamples.* Rank \#7017. MSC 68N25 (Theory of operating systems), 68M20. arXiv cs.OS, cs.PF. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A page replacement policy is a stack algorithm (satisfies the inclusion property) if, at every step of any reference string, the set of pages held in a memory of k frames is always a subset of the pages held in k + 1 frames. LRU and optimal replacement are stack algorithms, whereas FIFO is not.

**Problem.** No stack-based page replacement algorithm can exhibit Bélády's anomaly: increasing available page frames never increases the number of page faults on any access sequence.

**How the definition helps.** Because the k-frame page set is contained inside the (k + 1)-frame page set at every memory access, every hit with k frames is automatically a hit with k + 1 frames, so faults are monotonically nonincreasing (our own). Verifying which eviction rules maintain a priority stack independent of cache size is where the design work sits (our own).

**Wikipedia:** [Bélády's anomaly](https://en.wikipedia.org/wiki/B%C3%A9l%C3%A1dy%27s_anomaly). It says: “In FIFO, the page fault may or may not increase as the page frames increase, but in optimal and stack-based algorithms like Least Recently Used (LRU), as the page frames increase, the page fault decreases.”

**Sources:**

- R. L. Mattson, J. Gecsei, D. R. Slutz, I. L. Traiger, Evaluation techniques for storage hierarchies, IBM Syst. J. 9 (1970), 78–117

### Cyclomatic complexity counts the basis paths needed for branch testing

**Remember:** Defining M = E − N + 2P on a control-flow graph gives its cycle-space rank and exact basis-path test count.

*True by definition.* Rank \#6533. MSC 68N30 (Mathematical aspects of software engineering (specification, verification, metrics, requirements, etc.)), 68R10. arXiv cs.SE. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** McCabe's cyclomatic complexity of a program's control-flow graph with N nodes, E directed edges, and P connected components is M = E − N + 2P, equal to the first Betti number after adding a return edge from exit to entry.

**Problem.** The maximum number of linearly independent execution paths through a connected control-flow graph equals M, giving the exact test-suite size for basis-path testing and an upper bound for full branch coverage.

**How the definition helps.** Identifying M with the dimension of the graph's cycle space over GF(2) immediately equates E − N + 2P to the size of a basis of independent paths spanning every path vector (our own). Deciding which syntactic basis paths are semantically feasible under program predicates remains undecidable in general (our own).

**Wikipedia:** [Cyclomatic complexity](https://en.wikipedia.org/wiki/Cyclomatic_complexity). It says: “One testing strategy, called basis path testing by McCabe who first proposed it, is to test each linearly independent path through the program. In this case, the number of test cases will equal the cyclomatic complexity of the program.”

**Sources:**

- T. J. McCabe, A complexity measure, IEEE Trans. Softw. Eng. SE-2 (1976), 308–320

### High-fanout B-trees cut external-memory index height to O(log<sub>B</sub> n)

**Remember:** Keeping all leaves at one depth with Θ(B) keys per node cuts tree height to O(log<sub>B</sub> n), minimizing disk I/Os.

*True by definition.* Rank \#2868. MSC 68P05 (Data structures), 68P15. arXiv cs.DS, cs.DB. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A B-tree of minimum degree t ≥ 2 is a balanced multiway search tree in which every leaf lies at the same depth and every non-root node holds between t − 1 and 2t − 1 sorted keys (and up to 2t children), matching one disk block.

**Problem.** Searching, inserting, or deleting in an n-key B-tree visits at most 1 + log<sub>t</sub>((n + 1)/2) blocks, achieving optimal O(log<sub>B</sub> n) block transfers.

**How the definition helps.** Because every non-root internal node branches at least t ways and all leaves share the same depth h, the tree contains at least 2 t<sup>h−1</sup> − 1 keys, immediately capping height at O(log<sub>t</sub> n) (our own). Splitting full 2t − 1 nodes and merging sparse t − 1 nodes keeps updates localized to one root-to-leaf path (our own).

**Wikipedia:** [B-tree](https://en.wikipedia.org/wiki/B-tree). It says: “By allowing more children under one node than a regular self-balancing binary search tree, the B-tree reduces the height of the tree and puts the data in fewer separate blocks.”

**Sources:**

- R. Bayer, E. McCreight, Organization and maintenance of large ordered indexes, Acta Inform. 1 (1972), 173–189

### Merkle hash trees verify data-block membership with O(log n) hashes

**Remember:** Hashing child labels up a binary tree lets one root digest commit to n blocks with O(log n) inclusion proofs.

*True by definition.* Rank \#3137. MSC 68P25 (Data encryption (aspects in computer science)), 68P05. arXiv cs.CR, cs.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Merkle tree is a tree whose leaves hold cryptographic hashes of data blocks and whose internal nodes hold the hash of the concatenation of their children's labels; the root hash acts as a succinct commitment to the entire dataset.

**Problem.** Under a collision-resistant hash function, proving that a single block belongs to an n-block committed dataset requires revealing and checking only O(log n) sibling hashes instead of all n blocks.

**How the definition helps.** Supplying the sibling hashes along the root-to-leaf path lets a verifier recompute the root in ⌈log₂ n⌉ steps; forging a false block would produce a distinct input hashing to the same node along that path, immediately breaking collision resistance (our own). Balancing dynamic updates moves into authenticated search trees (our own).

**Wikipedia:** [Merkle tree](https://en.wikipedia.org/wiki/Merkle_tree). It says: “Demonstrating that a leaf node is a part of a given binary hash tree requires computing a number of hashes proportional to the logarithm of the number of leaf nodes in the tree.”

**Sources:**

- R. C. Merkle, A digital signature based on a conventional encryption function, CRYPTO (1987), 369–378

### Bloom filters trade tunable false positives for zero false negatives

**Remember:** Setting k hash bits in an m-bit array guarantees zero false negatives with false-positive rate (1 − e<sup>−kn/m</sup>)<sup>k</sup>.

*True by definition.* Rank \#3811. MSC 68P05 (Data structures), 68P20. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Bloom filter stores a set S of n keys in an m-bit array initially all zero by setting k independent hash positions h<sub>1</sub>(x), …, h<sub>k</sub>(x) to 1 for each x ∈ S; membership queries test whether all k positions of y are 1.

**Problem.** Every element of S is always reported present (zero false negatives), while any non-member triggers a false positive with probability roughly (1 − e<sup>−kn/m</sup>)<sup>k</sup>, achieving error ε in O(n log(1/ε)) bits independent of key size.

**How the definition helps.** Because insertions only flip bits from 0 to 1, an inserted key's k bits can never be cleared, making zero false negatives true by definition; independence of bit hits gives the closed-form false-positive bound immediately (our own). Avoiding false positives completely requires Ω(n log(U/n)) bits by information theory (our own).

**Wikipedia:** [Bloom filter](https://en.wikipedia.org/wiki/Bloom_filter). It says: “False positive matches are possible, but false negatives are not – in other words, a query returns either "possibly in set" or "definitely not in set".”

**Sources:**

- B. H. Bloom, Space/time trade-offs in hash coding with allowable errors, Commun. ACM 13 (1970), 422–426

### Arithmetic coding approaches Shannon entropy via nested unit subintervals

**Remember:** Mapping a message of probability p to a width-p subinterval in \[0, 1) encodes it within 2 bits of entropy.

*True by definition.* Rank \#4650. MSC 68P30 (Coding and information theory (compaction, compression, models of communication, encoding schemes, etc.) (aspects in computer science)), 94A29. arXiv cs.IT, cs.DS. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Arithmetic coding encodes an entire symbol sequence by starting with \[0, 1) and subdividing the current interval proportionally to each next symbol's probability, outputting a binary fraction inside the final subinterval.

**Problem.** Any message of probability p is compressed to at most ⌈−log₂ p⌉ + 1 bits, achieving an average rate within 2/n bits per symbol of the source's Shannon entropy without per-symbol integer-bit rounding loss.

**How the definition helps.** Because the final interval has width p, it must contain a dyadic rational k / 2<sup>L</sup> with L ≤ ⌈−log₂ p⌉ + 1, so the bit length follows directly from interval width rather than summing rounded per-symbol code lengths (our own). Streaming finite-precision rescaling avoids unbounded arithmetic in practice (our own).

**Wikipedia:** [Arithmetic coding](https://en.wikipedia.org/wiki/Arithmetic_coding). It says: “rather than separating the input into component symbols and replacing each with a code, arithmetic coding encodes the entire message into a single number, an arbitrary-precision fraction q, where 0.0 ≤ q &lt; 1.0.”

**Sources:**

- J. Rissanen, G. G. Langdon, Arithmetic coding, IBM J. Res. Dev. 23 (1979), 149–162

### Canonical databases reduce conjunctive query containment to evaluation

**Remember:** Freezing a query's variables as distinct constants turns testing Q ⊆ P on all databases into running P once.

*True by definition.* Rank \#8537. MSC 68P15 (Database theory). arXiv cs.DB. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A Boolean conjunctive query Q asks whether some values of its variables make all its listed facts true in a database. The canonical database of Q stores the facts of Q, with each distinct variable replaced by its own fresh value.

**Problem.** For Boolean conjunctive queries without constants or built-in comparisons, Q implies P on every database exactly when P holds on Q’s canonical database.

**How the definition helps.** Q holds on a database exactly when its canonical database has a fact-preserving map into it (our own explanation). If P holds on Q’s canonical database, compose P’s witness with this map to get a witness for P. Conversely, Q holds on its own canonical database, so containment forces P to hold there.

**Wikipedia:** [Conjunctive query](https://en.wikipedia.org/wiki/Conjunctive_query). It says: “the query containment problem for conjunctive queries is exactly the same problem as the query evaluation problem.”

**Sources:**

- [Ashok K. Chandra and Philip M. Merlin (1977), Optimal implementation of conjunctive queries in relational data bases](https://doi.org/10.1145/800105.803397)

### Heavy-light decomposition bounds light edges per path at log₂ n

**Remember:** Marking each node's largest child heavy forces light edges to halve subtrees, capping jumps at log₂ n.

*True by definition.* Rank \#10700. MSC 68P05 (Data structures). arXiv cs.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a rooted tree, each non-leaf node marks one child edge as heavy: the edge to a child with the largest subtree. All its other child edges are light.

**Problem.** A root-to-leaf path in an n-node tree crosses at most log₂ n light edges.

**How the definition helps.** A light child’s subtree has at most half the nodes of its parent’s subtree, since a sibling is at least as large. So each light edge on a root-to-leaf path at least halves the subtree size, and n nodes allow at most log₂ n halvings. Marking an arbitrary child could leave a long chain of light edges, each beside a single leaf (our own example).

**Wikipedia:** [Heavy-light decomposition](https://en.wikipedia.org/wiki/Heavy-light_decomposition). It says: “Therefore, on any root-to-leaf path of a tree with n nodes, there can be at most log₂ n light edges.”

**Sources:**

- [Daniel D. Sleator and Robert Endre Tarjan, A Data Structure for Dynamic Trees (1983)](https://doi.org/10.1016/0022-0000(83)90006-5)

### Deterministic public-key encryption defeats chosen-message secrecy

**Remember:** Fixing one ciphertext per message lets any public-key holder re-encrypt both challenges and guess exactly.

*True by definition.* Rank \#10061. MSC 68P25 (Data encryption (aspects in computer science)), 94A60. arXiv cs.CR. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Deterministic public-key encryption gives each public key and message one fixed ciphertext, which anyone with the public key can recompute. In the chosen-message test, an observer chooses two equal-length messages and sees the encryption of one of them. Chosen-message secrecy requires that no efficient observer guesses which one with probability more than negligibly above one half.

**Problem.** No deterministic public-key encryption with correct decryption has chosen-message secrecy.

**How the definition helps.** The observer encrypts both of its messages with the public key and compares the results with the ciphertext it was shown (our own argument). Correct decryption forces the two ciphertexts to differ, so the comparison identifies the message with certainty.

**Wikipedia:** [Deterministic encryption](https://en.wikipedia.org/wiki/Deterministic_encryption). It says: “While deterministic encryption schemes can never be semantically secure, they have some advantages over probabilistic schemes.”

**Sources:**

- [Shafi Goldwasser and Silvio Micali, Probabilistic Encryption (1984)](https://doi.org/10.1016/0022-0000(84)90070-9)

### Multivalued dependencies characterize lossless two-way joins

**Remember:** Letting X-matching rows swap Z values holds iff projecting onto XY and XZ rejoins losslessly.

*Rules out counterexamples.* Rank \#8133. MSC 68P15 (Database theory). arXiv cs.DB. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Split the columns of a table into groups X, Y and Z, and treat its rows as a set. The multivalued dependency X ↠ Y holds if, whenever (x,y,z) and (x,y′,z′) are rows, so is (x,y,z′). So rows that agree on X can swap their Z values.

**Problem.** Joining the projections onto XY and XZ recovers the original table exactly when this multivalued dependency holds.

**How the definition helps.** Each row (x,y,z′) of the join comes from table rows (x,y,·) and (x,·,z′), which is exactly a swap the dependency allows (our own proof). The table’s own rows are always in the join, so the join adds nothing exactly when every swap stays in the table. The table with rows (a,b,c) and (a,d,e) lacks the join row (a,b,e) (our own counterexample).

**Wikipedia:** [Multivalued dependency](https://en.wikipedia.org/wiki/Multivalued_dependency). It says: “A multivalued dependency is a special case of a join dependency, with only two sets of values involved”

**Sources:**

- [Ronald Fagin (1977), Multivalued dependencies and a new normal form for relational databases](https://doi.org/10.1145/320557.320571)

### Join trees make pairwise consistency guarantee global join answers

**Remember:** Arranging tables so each attribute forms a connected subtree makes local semijoin passes solve the full join.

*Rules out counterexamples.* Rank \#11576. MSC 68P15 (Database theory). arXiv cs.DB. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A join tree places one table at each vertex so that, for every column, the tables containing it form a connected subtree. Two rows match across an edge when they agree on every shared column.

**Problem.** On a join tree, suppose each row matches some row across every incident edge. Then every row extends to a full join result, a combined row that restricts to a row of every table.

**How the definition helps.** A column shared by two tables lies in every table on the path between them, so agreement across edges gives agreement everywhere (our own proof). Start from the row and choose matching rows outward along the tree. On a cycle, the bit constraints X≠Y, Y≠Z and Z≠X match pairwise but have no common solution (our own example).

**Wikipedia:** [Yannakakis algorithm](https://en.wikipedia.org/wiki/Yannakakis_algorithm). It says: “After both sweeps, every remaining tuple participates in at least one full join result.”

**Sources:**

- [Philip A. Bernstein and Nathan Goodman (1981), Power of Natural Semijoins](https://doi.org/10.1137/0210059)

### Cartesian trees turn range minima into lowest common ancestors

**Remember:** Heap-ordering an array into an in-order binary tree turns every range minimum into a lowest common ancestor.

*True by definition.* Rank \#7841. MSC 68P05 (Data structures). arXiv cs.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Cartesian tree of an array of distinct entries is a binary tree with one node for each entry. Its in-order traversal gives the array, and each parent is smaller than its children.

**Problem.** The minimum on an inclusive array interval is the value at the lowest common ancestor of its two endpoints. This is the deepest node that is an ancestor of both, where a node counts as its own ancestor.

**How the definition helps.** In-order traversal puts the lowest common ancestor of the two endpoints between them in the array (our own proof). Its subtree is a consecutive block of the array, so it contains the whole interval (our own proof). Each parent is smaller than its children, so that ancestor is the smallest entry of its subtree, hence of the interval. The work moves to building the tree and finding lowest common ancestors.

**Wikipedia:** [Cartesian tree](https://en.wikipedia.org/wiki/Cartesian_tree). It says: “In a Cartesian tree, this minimum value can be found at the lowest common ancestor of the leftmost and rightmost values in the subsequence.”

**Sources:**

- [Erik D. Demaine, Gad M. Landau, and Oren Weimann, On Cartesian Trees and Range Minimum Queries (2009)](https://doi.org/10.1007/978-3-642-02927-1_29)

### Path copying makes trees persistent without copying unchanged subtrees

**Remember:** Keeping nodes immutable and cloning only the root-to-edit path preserves every old version in O(depth) space.

*True by definition.* Rank \#7422. MSC 68P05 (Data structures). arXiv cs.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Path copying keeps one root per version and never changes a node. An update copies only the nodes on the path from the root to the changed node. The copies point at the old branches off the path, which the versions share.

**Problem.** Changing one value at depth h creates h + 1 new nodes and preserves every older version. Depth counts edges from the root.

**How the definition helps.** The new root reaches the changed value through the copies, while every old root still reaches exactly its original, unchanged nodes (our own proof). The path has h ancestors plus the changed node, which gives h + 1 new nodes.

**Wikipedia:** [Persistent data structure](https://en.wikipedia.org/wiki/Persistent_data_structure). It says: “Path copying is one of the simple methods to achieve persistency in a certain data structure such as binary search trees.”

**Sources:**

- [James R. Driscoll, Neil Sarnak, Daniel D. Sleator, and Robert E. Tarjan, Making Data Structures Persistent (1989)](https://doi.org/10.1016/0022-0000(89)90034-2)

### Monotone comparators let 0–1 inputs certify sorting networks

**Remember:** Because min/max comparators commute with monotone maps, sorting all 0–1 bitstrings certifies sorting all inputs.

*Rules out counterexamples.* Rank \#8300. MSC 68P10 (Searching and sorting), 68W10. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A comparator network is a fixed sequence of comparators on a set of wires. Each comparator sends the smaller of two wires’ values to one wire and the larger to the other.

**Problem.** A fixed comparator network sorts every input from a total order if it sorts every binary input.

**How the definition helps.** The network uses only minimum and maximum, so applying a 0-1 threshold before or after it gives the same result (our own). If some input is not sorted, the output has a larger value before a smaller one (our own proof). Send the values above the smaller one to one and the rest to zero. This binary input has an output with a one before a zero.

**Wikipedia:** [Sorting network](https://en.wikipedia.org/wiki/Sorting_network). It says: “if a sorting network can correctly sort all 2ⁿ sequences of zeros and ones, then it is also valid for arbitrary ordered inputs.”

**Sources:**

- [Kenneth E. Batcher, Sorting Networks and Their Applications (1968)](https://doi.org/10.1145/1468075.1468121)

### One NP-complete problem decides whether P equals NP

**Remember:** Requiring every NP problem to poly-time reduce to C collapses P = NP to deciding C alone.

*True by definition.* Rank \#459. MSC 68Q17 (Computational difficulty of problems (lower bounds, completeness, difficulty of approximation, etc.)), 68Q15. arXiv cs.CC. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A problem C is NP-complete if it is in NP and every problem in NP reduces to it. A reduction is a polynomial-time map that sends each instance of the problem to an instance of C with the same answer.

**Problem.** If one NP-complete problem has a polynomial-time algorithm, then every problem in NP has one. So P = NP exactly when a single NP-complete problem is in P.

**How the definition helps.** A problem’s reduction followed by a polynomial-time algorithm for C decides that problem in polynomial time, so NP ⊆ P (our own argument). Since P ⊆ NP always holds, this gives P = NP. Conversely, if P = NP, every NP-complete problem is in P, and one exists, Boolean satisfiability, by the Cook–Levin theorem.

**Wikipedia:** [NP-completeness](https://en.wikipedia.org/wiki/NP-completeness). It says: “Hence, if we could find valid solutions of some NP-complete problem quickly (when they exist), we could quickly find valid solutions for every other problem in which a given solution can be easily verified.”

**Sources:**

- [Cook, S. A. (1971). The complexity of theorem-proving procedures. Proc. 3rd ACM Symposium on Theory of Computing, 151–158.](https://doi.org/10.1145/800157.805047)

### Short certificates define NP and make closure proofs direct

**Remember:** Defining NP by poly-time verifiers checking poly-size witnesses makes union, concatenation, and star immediate.

*True by definition.* Rank \#510. MSC 68Q15 (Complexity classes (hierarchies, relations among complexity classes, etc.)). arXiv cs.CC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A language is in NP if membership has short certificates that a polynomial-time verifier can check. For some polynomial p, a word w lies in the language exactly when the verifier accepts w with a certificate of length at most p(\|w\|).

**Problem.** If L is in NP, then L\* is in NP. Here L\* contains all finite concatenations of words from L, including the empty concatenation.

**How the definition helps.** A certificate for w in L\* lists a split of w into nonempty pieces and a certificate for each piece (our own). There are at most \|w\| pieces, so the total length and checking time are polynomial in \|w\|. The verifier accepts the empty word directly.

**Wikipedia:** [NP (complexity)](https://en.wikipedia.org/wiki/NP_%28complexity%29). It says: “NP is closed under union, intersection, concatenation, Kleene star and reversal.”

**Sources:** none listed.

### The Myhill–Nerode relation makes regularity a finite-index condition

**Remember:** Grouping strings with identical accepting suffixes makes regularity equal finite index and yields minimal DFAs.

*True by definition.* Rank \#1053. MSC 68Q45 (Formal languages and automata), 68Q70, 20M35. arXiv cs.FL. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Two strings x and y are Nerode equivalent for a language L when no ending tells them apart. That is, for every string z, xz is in L exactly when yz is in L.

**Problem.** A language L is regular exactly when the Nerode relation has finitely many classes. The number of classes is then the number of states of the minimal deterministic automaton, which is unique up to isomorphism.

**How the definition helps.** Equivalence survives adding a letter, so the classes form an automaton (our own argument). In it, reading a letter c sends the class \[x\] to \[xc\], and the classes inside L accept. Any deterministic automaton for L sends inequivalent strings to different states, so it has at least as many states as classes (our own). In a minimal automaton, sending each state to the class of strings reaching it is an isomorphism onto the class automaton, which gives uniqueness.

**Wikipedia:** [Myhill–Nerode theorem](https://en.wikipedia.org/wiki/Myhill%E2%80%93Nerode_theorem). It says: “The Myhill–Nerode theorem shows that finiteness is necessary and sufficient for language regularity.”

**Sources:**

- [A. Nerode, Linear automaton transformations, Proceedings of the American Mathematical Society 9 (1958) 541–544](https://doi.org/10.1090/S0002-9939-1958-0135681-9)

### Subset states turn nondeterministic automata into deterministic ones

**Remember:** Tracking the set of all currently reachable NFA states makes every transition deterministic.

*True by definition.* Rank \#3175. MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The subset machine of a nondeterministic finite automaton has as states the sets of original states. From a set, each letter leads to the union of the destinations of all its members. It starts at the set of initial states and accepts a set that contains an accepting state.

**Problem.** Every nondeterministic finite automaton without empty-input moves has an equivalent deterministic finite automaton.

**How the definition helps.** The union gives exactly one next set for each letter, so the subset machine is deterministic, and it is finite because there are finitely many subsets (our own proof). By induction on the input, the set reached after each prefix is exactly the set of states the original machine can reach. So the two machines accept the same words.

**Wikipedia:** [Powerset construction](https://en.wikipedia.org/wiki/Powerset_construction). It says: “In contrast, to simulate an NFA, one needs to keep track of a set of states: all of the states that the automaton could reach after seeing the same prefix of the input”

**Sources:** none listed.

### Chomsky normal form forces repeated symbols in long derivations

**Remember:** Restricting rules to A → BC or A → a makes derivation trees binary, forcing repeats above length 2<sup>(m−1)</sup>.

*True by definition. Confidence: medium.* Rank \#1725. MSC 68Q42 (Grammars and rewriting systems), 68Q45, 91F20. arXiv cs.FL. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A grammar is in Chomsky normal form if each rule replaces a placeholder by two placeholders or by one letter. One exception is allowed: the start placeholder may produce the empty word if it occurs on no right-hand side.

**Problem.** Let a grammar in Chomsky normal form have m placeholders. In the derivation tree of any word longer than 2ᵐ⁻¹, some placeholder occurs twice along one path.

**How the definition helps.** The derivation tree of a nonempty word is binary, with one letter below each lowest placeholder. A path with no repeated placeholder has at most m placeholders, hence at most m − 1 branching steps (our own). A binary tree with that bound has at most 2ᵐ⁻¹ leaves, one per letter, so a longer word forces a repeat.

**Wikipedia:** [Pumping lemma for context-free languages](https://en.wikipedia.org/wiki/Pumping_lemma_for_context-free_languages), [Chomsky normal form](https://en.wikipedia.org/wiki/Chomsky_normal_form). It says: “If s is sufficiently long, its derivation tree w.r.t. a Chomsky normal form grammar must contain some nonterminal N twice on some tree path”

**Sources:**

- [N. Chomsky, On certain formal properties of grammars, Information and Control 2 (1959)](https://doi.org/10.1016/S0019-9958(59)90362-6)

### Polylog-depth uniform circuits define efficient parallel computation (NC)

**Remember:** Bounding uniform circuit depth by O((log n)<sup>c</sup>) and size by poly(n) captures polylog-time parallel algorithms.

*Makes the theorem clean to state or prove.* Rank \#5852. MSC 68Q06 (Networks and circuits as models of computation; circuit complexity), 68Q10. arXiv cs.CC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A language belongs to NC if it is decided by a log-space uniform family of fan-in-2 Boolean circuits of polynomial size n<sup>O</sup>(1) and polylogarithmic depth O((log n)<sup>c</sup>).

**Problem.** NC equals the class of problems solvable in polylogarithmic time on a polynomial number of parallel processors, and satisfies L ⊆ NL ⊆ NC ⊆ P.

**How the definition helps.** Each circuit layer executes in one parallel step while total gates bound processor count, so circuit depth directly measures parallel time (our own). Uniformity prevents hardwiring uncomputable advice and yields NC ⊆ P by simulating the circuit gate by gate (our own).

**Wikipedia:** [NC (complexity)](https://en.wikipedia.org/wiki/NC_%28complexity%29). It says: “Equivalently, NC can be defined as those decision problems decidable by a uniform Boolean circuit (which can be calculated from the length of the input, for NC, we suppose we can compute the Boolean circuit of size n in logarithmic space in n) with polylogarithmic depth and a polynomial number of gates with a maximum fan-in of 2.”

**Sources:**

- N. Pippenger, On simultaneous resource bounds, FOCS (1979), 307–311
- S. Arora and B. Barak, Computational Complexity: A Modern Approach (2009)

### Cuckoo hashing guarantees worst-case O(1) lookup via two candidate slots

**Remember:** Restricting each key to two hash slots with eviction chains gives worst-case O(1) lookups in at most two probes.

*True by definition.* Rank \#6647. MSC 68Q87 (Probability in computer science (algorithm analysis, random structures, phase transitions, etc.)), 68P05. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Cuckoo hashing maintains two hash functions h<sub>1</sub>, h<sub>2</sub> and stores every inserted key x at either position h<sub>1</sub>(x) or h<sub>2</sub>(x); inserting a new key places it in one slot and recursively evicts any displaced occupant to its alternative slot.

**Problem.** Every lookup and deletion finishes in O(1) worst-case time (at most two array probes), while insertions succeed in O(1) amortized expected time whenever load factor stays strictly below 1/2.

**How the definition helps.** Because the invariant allows each key only two fixed candidate locations, lookup correctness and worst-case O(1) time are immediate by definition (our own). Bounding the expected length of eviction walks and avoiding cycles in the random cuckoo graph requires subcritical Erdős–Rényi path analysis (our own).

**Wikipedia:** [Cuckoo hashing](https://en.wikipedia.org/wiki/Cuckoo_hashing). It says: “Cuckoo hashing is a scheme in computer programming for resolving hash collisions of values of hash functions in a table, with worst-case constant lookup time.”

**Sources:**

- R. Pagh, F. F. Rodler, Cuckoo hashing, J. Algorithms 51 (2004), 122–144

### A read-only input tape makes logarithmic space a nontrivial class

**Remember:** Excluding the read-only input tape from the space count lets O(log n) work space address pointers into the input.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#4457. MSC 68Q15 (Complexity classes (hierarchies, relations among complexity classes, etc.)), 68Q04. arXiv cs.CC. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A language is in the class L if a deterministic Turing machine decides it using O(log(n+2)) work-tape cells on inputs of length n. The machine reads the input from a separate read-only tape, and the cells of that tape are not counted.

**Problem.** Every language in L is in P, the class of languages decided in polynomial time. Without the separate read-only input tape, every machine would use at least n cells, so no bound below n could be stated.

**How the definition helps.** A machine for a language in L has polynomially many configurations, where a configuration is its state, head positions and work-tape contents (our own argument). A halting run never repeats a configuration, so the machine runs in polynomial time. Counting only the work tape is what allows a bound below n, which the input alone would exceed.

**Wikipedia:** [L (complexity)](https://en.wikipedia.org/wiki/L_%28complexity%29). It says: “Formally, the Turing machine has two tapes, one of which encodes the input and can only be read, whereas the other tape has logarithmic size but can be written as well as read.”

**Sources:** none listed.

### Pushdown automata keep context-free languages closed under regular intersection

**Remember:** Pairing a PDA's finite control with a DFA's state runs both at once on one stack, preserving context-freeness.

*True by definition.* Rank \#4360. MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A nondeterministic pushdown automaton has finitely many control states and one stack. A move reads one letter or none, and depends on the state and the top stack symbol. The automaton accepts a word when some run reads the whole word and ends in an accepting state.

**Problem.** The intersection of a context-free language and a regular language is context-free.

**How the definition helps.** Only the stack is unbounded, so the finite control can also carry the state of a finite automaton (our own). Pair each pushdown state with a state of a deterministic finite automaton for the regular language, and accept when both accept (our own). The finite automaton moves on each letter read and stays still on moves that read no letter (our own). The remaining work is the theorem that pushdown automata and context-free grammars define the same languages (our own).

**Wikipedia:** [Context-free language](https://en.wikipedia.org/wiki/Context-free_language). It says: “However, if L is a context-free language and D is a regular language then both their intersection L∩D and their difference L∖D are context-free languages.”

**Sources:** none listed.

### Compressed suffix tries answer substring queries in pattern-length time

**Remember:** Compressing unary chains in the trie of all suffixes cuts size to O(n) while deciding substrings in O(m) time.

*True by definition.* Rank \#4083. MSC 68R15 (Combinatorics on words), 68P05, 68W32. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A suffix tree of a length-n text S (terminated by a unique end sentinel) is the compressed radix trie containing all n nonempty suffixes of S, where unary chains are collapsed into single edges labeled by index intervals.

**Problem.** A suffix tree uses only O(n) nodes and space, can be built in O(n) time (Weiner; McCreight; Ukkonen), and decides substring occurrence in O(m) time independent of text length n.

**How the definition helps.** Every substring of S is a prefix of some suffix, so walking pattern characters from the root decides membership in O(m) time; collapsing unary chains leaves at most n − 1 branching internal nodes for n leaves, making linear size immediate (our own). Achieving O(n) construction time requires suffix links to skip re-traversing shared prefixes (our own).

**Wikipedia:** [Suffix tree](https://en.wikipedia.org/wiki/Suffix_tree). It says: “a suffix tree (also called PAT tree or, in an earlier form, position tree) is a compressed trie containing all the suffixes of the given text as their keys and positions in the text as their values.”

**Sources:**

- P. Weiner, Linear pattern matching algorithms, SWAT (1973), 1–11
- E. Ukkonen, On-line construction of suffix trees, Algorithmica 14 (1995), 249–260

### At most one positive literal makes Horn-SAT solvable in linear time

**Remember:** Limiting each clause to at most one positive literal lets unit propagation decide Horn-SAT in linear time.

*Rules out counterexamples.* Rank \#5970. MSC 68R07 (Computational aspects of satisfiability), 68Q15. arXiv cs.LO, cs.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A propositional Horn clause is a disjunction of literals containing at most one positive literal (the head) and any number of negated literals (the body), equivalent to an implication (p<sub>1</sub> ∧ ⋯ ∧ p<sub>k</sub>) → q.

**Problem.** Horn-satisfiability is decidable in linear time by unit propagation and is P-complete, marking the boundary of tractable clausal satisfiability.

**How the definition helps.** Because each clause can force at most one variable true, starting with all variables false and propagating unit positive clauses builds the unique minimal model; if no all-negative goal clause is violated, the formula is satisfiable (our own). Proving P-completeness reduces monotone circuit value directly to Horn implications (our own).

**Wikipedia:** [Horn-satisfiability](https://en.wikipedia.org/wiki/Horn-satisfiability). It says: “A Horn clause is a clause with at most one positive literal, called the head of the clause, and any number of negative literals, forming the body of the clause. ... Horn satisfiability is actually one of the "hardest" or "most expressive" problems which is known to be computable in polynomial time, in the sense that it is a P-complete problem.”

**Sources:**

- W. F. Dowling, J. H. Gallier, Linear-time algorithms for testing the satisfiability of propositional Horn formulae, J. Logic Program. 1 (1984), 267–284

### Non-rotating Wang tiles encode Turing runs to make plane tiling undecidable

**Remember:** Forbidding rotation of colored-edge square tiles lets rows encode Turing runs, making plane tiling undecidable.

*Makes the theorem clean to state or prove.* Rank \#5265. MSC 68R05 (Combinatorics in computer science), 68Q04, 03D80. arXiv cs.LO, math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Wang tileset is a finite collection of unit squares with colored edges that may be translated without rotation or reflection so that adjacent edges share the same color.

**Problem.** There is no algorithm to decide whether a given finite set of Wang tiles can tile the entire Euclidean plane (Berger's theorem), because finite tilesets exist that tile the plane only aperiodically.

**How the definition helps.** Fixing tile orientation distinguishes left/right tape cells from up/down time steps, so local edge-matching colors encode Turing transition tables row by row, making non-halting equivalent to infinite tiling once forced by an aperiodic background (our own). Constructing the finite aperiodic tileset itself is the deep combinatorial core (our own).

**Wikipedia:** [Wang tile](https://en.wikipedia.org/wiki/Wang_tile). It says: “They are modeled visually by square tiles with a color on each side. A set of such tiles is selected, and copies of the tiles are arranged side by side with matching colors, without rotating or reflecting them. The basic question about a set of Wang tiles is whether it can tile the plane or not”

**Sources:**

- R. Berger, The undecidability of the domino problem, Mem. Amer. Math. Soc. 66 (1966)

### Implication graphs reduce 2-SAT to strongly connected components

**Remember:** Writing each clause (a ∨ b) as edges ¬a → b and ¬b → a makes 2-SAT satisfiable iff no x shares an SCC with ¬x.

*True by definition.* Rank \#6663. MSC 68R07 (Computational aspects of satisfiability), 68R10. arXiv cs.DS, cs.LO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The implication graph of a 2-CNF formula has one vertex for each literal x and ¬x, and two directed edges ¬a → b and ¬b → a for every clause (a ∨ b).

**Problem.** A 2-CNF formula is satisfiable if and only if no variable x lies in the same strongly connected component as its negation ¬x, giving a linear-time decision algorithm.

**How the definition helps.** Directed paths chain logical implications, so x and ¬x in the same component force x ↔︎ ¬x, making the formula unsatisfiable (our own). Conversely, assigning literals true in reverse topological order of the condensation DAG satisfies every implication automatically (our own).

**Wikipedia:** [2-satisfiability](https://en.wikipedia.org/wiki/2-satisfiability). It says: “Alternatively, they may be expressed as a special type of directed graph, the implication graph, which expresses the variables of an instance and their negations as vertices in a graph, and constraints on pairs of variables as directed edges.”

**Sources:**

- B. Aspvall, M. F. Plass, R. E. Tarjan, A linear-time algorithm for testing the truth of certain quantified boolean formulas, IPL 8(3) (1979), 121–123

### Fine and Wilf's threshold collapses two word periods to their gcd

**Remember:** A word of length ≥ p + q − gcd(p, q) with periods p and q also has period gcd(p, q), powering string matching.

*True by definition.* Rank \#10218. MSC 68R15 (Combinatorics on words), 68W32. arXiv cs.DM, cs.FL. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A positive integer p is a period of a word w = w<sub>1</sub> ⋯ w<sub>n</sub> if w<sub>i</sub> = w<sub>i+p</sub> for all 1 ≤ i ≤ n − p.

**Problem.** If a word w has periods p and q and length at least p + q − gcd(p, q), then gcd(p, q) is also a period of w (Fine and Wilf's theorem), and the length threshold is tight by one letter.

**How the definition helps.** When \|w\| ≥ p + q − gcd(p, q), every index i can step forward by q and backward by p without leaving the word, transferring equality along a Euclidean-algorithm step from (p, q) to (p, q − p) until gcd(p, q) is reached (our own). Constructing extremal Fibonacci-like words of length p + q − gcd(p, q) − 1 proves sharpness (our own).

**Wikipedia:** [Fine and Wilf's theorem](https://en.wikipedia.org/wiki/Fine_and_Wilf%27s_theorem). It says: “Fine and Wilf's theorem is a fundamental result describing what happens when a long-enough word has two different periods (i.e., distances at which its letters repeat). Informally, the conclusion is that such words w have also a third, shorter period.”

**Sources:**

- N. J. Fine, H. S. Wilf, Uniqueness theorems for periodic functions, Proc. AMS 16 (1965), 109–114

### Mechanical Sturmian words are balanced because block sums telescope

**Remember:** Defining bits as floor differences ⌊(n+1)θ+x⌋ − ⌊nθ+x⌋ makes equal-length block sums differ by at most 1.

*True by definition. Confidence: medium.* Rank \#6666. MSC 68R15 (Combinatorics on words), 37B10. arXiv math.CO, math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Sturmian word is the binary sequence with nth letter ⌊(n+1)θ+x⌋ − ⌊nθ+x⌋, or the same with ceilings. Here θ is irrational in (0, 1) and x is real.

**Problem.** Every Sturmian word is balanced, meaning that any two blocks of equal length differ in their counts of ones by at most one. The frequency of ones is θ.

**How the definition helps.** The number of ones in a block telescopes: the block of length n starting at m has ⌊(m+n)θ+x⌋ − ⌊mθ+x⌋ ones (our own argument). This number is ⌊nθ⌋ or ⌈nθ⌉, and likewise for ceilings, so any two blocks of length n differ by at most one in their counts. Dividing the count in the first n letters by n gives θ in the limit.

**Wikipedia:** [Sturmian word](https://en.wikipedia.org/wiki/Sturmian_word). It says: “The sequence w is Sturmian if it is the difference of non-homogeneous Beatty sequences, that is, for some x∈\[0,1) and some irrational θ∈(0,1)”

**Sources:**

- [M. Morse, G. A. Hedlund, Symbolic dynamics II. Sturmian trajectories, Amer. J. Math. 62 (1940) 1–42](https://doi.org/10.2307/2371431)

### The Markov property reduces sequential control to Bellman's equation

**Remember:** Transitions depending only on current state and action yield memoryless optimal policies via Bellman recursion.

*True by definition.* Rank \#773. MSC 68T05 (Learning and adaptive systems in artificial intelligence), 90C40. arXiv cs.AI, cs.LG. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Markov decision process (MDP) specifies states, actions, transition probabilities P(s′ \| s, a), and rewards R(s, a) depending solely on the current state and action, never earlier history.

**Problem.** In a finite discounted MDP, there exists a deterministic stationary optimal policy depending only on the current state, and optimal state values satisfy the Bellman optimality equation.

**How the definition helps.** Because the future from state s is statistically identical regardless of how s was reached, history carries no extra value and optimal continuation values depend only on s (our own). Splitting one step from the optimal remainder immediately yields Bellman's fixed-point equation (our own).

**Wikipedia:** [Markov decision process](https://en.wikipedia.org/wiki/Markov_decision_process). It says: “Because of the Markov property, it can be shown that the optimal policy is a function of the current state, as assumed above.”

**Sources:**

- R. Bellman, Dynamic Programming, Princeton University Press (1957)
- M. L. Puterman, Markov Decision Processes: Discrete Stochastic Dynamic Programming (1994)

### Action-value functions Q(s,a) make Bellman optimality model-free

**Remember:** Indexing values by (s,a) pulls max inside the expectation, turning Bellman optimality into model-free updates.

*Makes the theorem clean to state or prove.* Rank \#2232. MSC 68T05 (Learning and adaptive systems in artificial intelligence), 90C40, 93E35. arXiv cs.LG, cs.AI. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In a Markov decision process, the action-value function Q\*(s,a) is the maximum expected discounted return starting from state s, taking action a first, and acting optimally thereafter. Q-learning updates Q(s,a) toward r + γ max<sub>a'</sub> Q(s',a') using sampled transitions.

**Problem.** In any finite Markov decision process with sufficient exploration and decaying step sizes, Q-learning converges with probability 1 to Q\* without knowing the transition probabilities.

**How the definition helps.** Because state-value Bellman optimality maximizes over expectations ∑ P(s'\|s,a) V(s'), sampling transitions directly is biased; shifting to Q(s,a) puts the expectation outside max<sub>a'</sub> Q(s',a'), so every sampled transition is an unbiased estimate of a γ-contractive Bellman operator (our own). The hard work went into Robbins–Monro stochastic approximation convergence.

**Wikipedia:** [Q-learning](https://en.wikipedia.org/wiki/Q-learning). It says: “Q-learning is a reinforcement learning algorithm that trains an agent to assign values to its possible actions based on its current state, without requiring a model of the environment (model-free).”

**Sources:**

- Watkins &amp; Dayan, Q-learning (1992)

### Conditional emission independence makes hidden Markov inference O(TK²)

**Remember:** Making each emission depend only on the current hidden state factors path sums into O(TK²) recurrences.

*True by definition.* Rank \#1562. MSC 68T10 (Pattern recognition, speech recognition), 60J10, 60J20. arXiv cs.LG, cs.CL. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A hidden Markov model pairs an unobserved K-state Markov chain X<sub>1</sub>,…,X<sub>T</sub> with observations Y<sub>1</sub>,…,Y<sub>T</sub> such that each Y<sub>t</sub> is conditionally independent of all past states and observations given X<sub>t</sub>.

**Problem.** Exact sequence likelihoods, state posteriors, and most-probable hidden paths over K<sup>T</sup> trajectories are computed in O(T K²) time by the forward–backward and Viterbi algorithms.

**How the definition helps.** Because X<sub>t</sub> screens off past emissions from future states, summing or maximizing over prefixes factors one step at a time through the K-state boundary at t, avoiding exponential enumeration (our own). The hard work is estimating unknown transition and emission parameters via Baum–Welch EM.

**Wikipedia:** [Hidden Markov model](https://en.wikipedia.org/wiki/Hidden_Markov_model). It says: “an HMM has an additional requirement that the outcome of Y at time t=t0 must be "influenced" exclusively by the outcome of X at t=t0 and that the outcomes of X and Y at t&lt;t0 must be conditionally independent of Y at t=t0 given X at time t=t0.”

**Sources:**

- Rabiner, A Tutorial on Hidden Markov Models and Selected Applications in Speech Recognition (1989)

### Exponential error reweighting boosts weak learners to zero training loss

**Remember:** Reweighting errors exponentially lets any edge-γ weak learner drive training loss down as exp(−2γ²T).

*True by definition.* Rank \#3588. MSC 68T05 (Learning and adaptive systems in artificial intelligence), 68Q32. arXiv cs.LG. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A weak learner has edge γ &gt; 0 if, for every distribution over training examples, it outputs a hypothesis with weighted error at most 1/2 − γ. AdaBoost multiplies each example's weight by exp(−α<sub>t</sub> y<sub>i</sub> h<sub>t</sub>(x<sub>i</sub>)) at round t and outputs the sign of ∑ α<sub>t</sub> h<sub>t</sub>(x).

**Problem.** If every weak hypothesis returned by AdaBoost has edge at least γ &gt; 0, the ensemble's training error drops exponentially fast in the number of rounds T, at most exp(−2γ²T).

**How the definition helps.** By telescoping the normalization factors Z<sub>t</sub>, training error is upper-bounded by ∏ Z<sub>t</sub>, and choosing α<sub>t</sub> = (1/2) ln((1−ε<sub>t</sub>)/ε<sub>t</sub>) sets each Z<sub>t</sub> = 2√(ε<sub>t</sub>(1−ε<sub>t</sub>)) ≤ exp(−2γ²) directly (our own). The hard work is designing the multiplicative weight update so minimizing the exponential loss chooses α<sub>t</sub> cleanly.

**Wikipedia:** [AdaBoost](https://en.wikipedia.org/wiki/AdaBoost). It says: “The individual learners can be weak, but as long as the performance of each one is slightly better than random guessing, the final model can be proven to converge to a strong learner.”

**Sources:**

- Freund &amp; Schapire, A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting (1997)

### Configuration space reduces rigid-body obstacle avoidance to point pathfinding

**Remember:** Mapping every robot pose to a point in C-space turns rigid-body collision avoidance into free-space pathfinding.

*Makes the theorem clean to state or prove.* Rank \#1225. MSC 68T40 (Artificial intelligence for robotics), 68U05. arXiv cs.RO, cs.CG. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A robot's configuration space (C-space) parameterizes every valid pose (position and joint angles) by generalized coordinates as a single point, while C-obstacles are the subset of configurations where the robot intersects any workspace obstacle.

**Problem.** A collision-free motion of an arbitrarily shaped articulated robot exists if and only if its start and goal points lie in the same connected component of the free configuration space C<sub>free</sub>.

**How the definition helps.** By lifting the robot's geometry into the obstacle boundary (C-obstacles), physical clearance becomes point membership in C<sub>free</sub>, so topological roadmaps, cell decompositions, and sampling planners apply uniformly (our own). The hard work is computing or sampling C<sub>free</sub> in high-dimensional manifolds without explicitly building C-obstacles.

**Wikipedia:** [Motion planning](https://en.wikipedia.org/wiki/Motion_planning), [Configuration space (physics)](https://en.wikipedia.org/wiki/Configuration_space_%28physics%29). It says: “Motion planning, also path planning (also known as the navigation problem or the piano mover's problem) is a computational problem to find a sequence of valid configurations that moves the object from the source to destination.”

**Sources:**

- Lozano-Pérez, Spatial Planning: A Configuration Space Approach (1983)

### Residual skip connections add an identity path that stabilizes deep gradients

**Remember:** Writing layers as x + f(x) adds an identity term to every Jacobian, keeping gradients alive at any depth.

*Makes the theorem clean to state or prove.* Rank \#4804. MSC 68T07 (Artificial neural networks and deep learning). arXiv cs.LG, cs.CV. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A residual connection parameterizes a neural network layer as x<sub>ℓ+1</sub> = x\_ℓ + f\_ℓ(x\_ℓ), so the layer learns a residual perturbation f\_ℓ relative to the identity map rather than an unreferenced transformation.

**Problem.** Backpropagated gradients through L stacked residual blocks split into an unattenuated identity term plus higher-order residual derivatives, stabilizing optimization of arbitrarily deep networks.

**How the definition helps.** By the chain rule, ∂x<sub>L</sub>/∂x\_ℓ = ∏ (I + ∂f<sub>k</sub>/∂x<sub>k</sub>) expands to I plus sums of products of residual Jacobians, so signals and gradients flow directly across any depth even when residual weights are small (our own). The hard work is initializing f\_ℓ near zero and normalizing activations so the residual sum does not explode.

**Wikipedia:** [Residual neural network](https://en.wikipedia.org/wiki/Residual_neural_network). It says: “As a point of terminology, "residual connection" refers to the specific architectural motif of x↦f(x)+x, where f is an arbitrary neural network module.”

**Sources:**

- He, Zhang, Ren &amp; Sun, Deep Residual Learning for Image Recognition (2016)

### Guaranteed (α, β) score bounds prune minimax trees without altering play

**Remember:** Tracking Max's floor α and Min's ceiling β cuts off branches once α ≥ β without altering the minimax move.

*True by definition.* Rank \#4487. MSC 68T20 (Problem solving in the context of artificial intelligence (heuristics, search strategies, etc.)), 91A46. arXiv cs.AI. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In a two-player zero-sum game tree, α is the highest score Max is already guaranteed along the path to the root, and β is the lowest score Min is already guaranteed. Alpha–beta pruning halts exploration of a node whenever α ≥ β.

**Problem.** Alpha–beta pruning always returns the exact same root minimax value and optimal move as exhaustive minimax while visiting as few as O(b<sup>(d/2)</sup>) leaves under good move ordering.

**How the definition helps.** Once a minimizing node finds a reply scoring ≤ α, the maximizing ancestor will never choose that branch over its existing α option, so remaining siblings cannot affect the root value (our own). The hard work is ordering moves well so cutoffs occur immediately and halve the effective branching exponent.

**Wikipedia:** [Alpha–beta pruning](https://en.wikipedia.org/wiki/Alpha%E2%80%93beta_pruning). It says: “When applied to a standard minimax tree, it returns the same move as minimax would, but prunes away branches that cannot possibly influence the final decision.”

**Sources:**

- Knuth &amp; Moore, An Analysis of Alpha-Beta Pruning (1975)

### Locality-sensitive hash families turn near-neighbor search into bucket lookups

**Remember:** Maximizing close-point collisions and amplifying with AND/OR turns near-neighbor search sublinear.

*True by definition.* Rank \#5657. MSC 68T09 (Computational aspects of data analysis and big data), 68P05. arXiv cs.DS, cs.IR. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A hash family H is (r<sub>1</sub>, r<sub>2</sub>, p<sub>1</sub>, p<sub>2</sub>)-locality-sensitive if pairs within distance r<sub>1</sub> collide with probability at least p<sub>1</sub> while pairs farther than r<sub>2</sub> collide with probability at most p<sub>2</sub> &lt; p<sub>1</sub>.

**Problem.** Given an (r<sub>1</sub>, r<sub>2</sub>, p<sub>1</sub>, p<sub>2</sub>)-sensitive family, concatenating k hashes across L tables answers approximate near-neighbor queries in sublinear O(n<sup>ρ</sup>) time where ρ = log(1/p<sub>1</sub>) / log(1/p<sub>2</sub>) &lt; 1.

**How the definition helps.** AND-concatenation sharpens the collision gap exponentially to p<sub>1</sub><sup>k</sup> vs p<sub>2</sub><sup>k</sup>, and OR-repetition across L = n<sup>ρ</sup> tables keeps true-neighbor recall constant while capping expected far collisions at O(1) per query (our own). The hard work is constructing metric-specific hash families with small exponent ρ.

**Wikipedia:** [Locality-sensitive hashing](https://en.wikipedia.org/wiki/Locality-sensitive_hashing). It says: “In computer science, locality-sensitive hashing (LSH) is a fuzzy hashing technique that hashes similar input items into the same "buckets" with high probability.”

**Sources:**

- Indyk &amp; Motwani, Approximate Nearest Neighbors: Towards Removing the Curse of Dimensionality (1998)

### d-separation reads conditional independence straight off a Bayesian DAG

**Remember:** Blocking chains/forks via observed nodes and colliders via unobserved descendants characterizes DAG independence.

*True by definition.* Rank \#6978. MSC 68T37 (Reasoning under uncertainty in the context of artificial intelligence), 62H22. arXiv cs.AI, stat.ML. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** In a directed acyclic graph, a trail between u and v is d-separated by a set Z if it contains a non-collider node in Z, or a collider (→ m ←) such that neither m nor any descendant of m lies in Z; u and v are d-separated by Z if every trail between them is blocked.

**Problem.** If u and v are d-separated by Z in a Bayesian network DAG, then u and v are conditionally independent given Z in every distribution factoring over the DAG (and conversely for generic distributions).

**How the definition helps.** Factoring a joint law into parent-conditioned pieces means dependence flows only through unblocked trails, with conditioning opening colliders and closing non-colliders (our own). Graph reachability thus replaces algebraic marginalization over exponentially many variables (our own).

**Wikipedia:** [Bayesian network](https://en.wikipedia.org/wiki/Bayesian_network). It says: “The nodes u and v are d-separated by Z if all trails between them are d-separated.”

**Sources:**

- J. Pearl, Probabilistic Reasoning in Intelligent Systems (1988)
- D. Koller and N. Friedman, Probabilistic Graphical Models (2009)

### Kripke possible worlds turn agent knowledge into equivalence-class modal logic

**Remember:** Defining knowledge as truth across indistinguishable worlds turns epistemology into S5 modal axioms.

*Makes the theorem clean to state or prove.* Rank \#4850. MSC 68T27 (Logic in artificial intelligence), 03B45. arXiv cs.AI, cs.LO. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** In Kripke semantics for epistemic modal logic, each agent i has an indistinguishability relation ∼<sub>i</sub> on possible worlds, and K<sub>i</sub> φ holds at world w iff φ holds at every world w' with w ∼<sub>i</sub> w'.

**Problem.** When each ∼<sub>i</sub> is an equivalence relation, the knowledge operator K<sub>i</sub> automatically satisfies the S5 axioms of truth (K<sub>i</sub> φ → φ), positive introspection, and negative introspection, and common knowledge becomes reachability in the union graph.

**How the definition helps.** Reflexivity, transitivity, and Euclidean symmetry of ∼<sub>i</sub> correspond directly to truthfulness and introspection of K<sub>i</sub>, turning multi-agent epistemic reasoning into graph reachability over worlds (our own). The hard work is handling dynamic epistemic updates as public announcements shrink the model.

**Wikipedia:** [Epistemic modal logic](https://en.wikipedia.org/wiki/Epistemic_modal_logic). It says: “Epistemic modal logic is a subfield of modal logic that is concerned with reasoning about knowledge.”

**Sources:**

- Fagin, Halpern, Moses &amp; Vardi, Reasoning About Knowledge (1995)

### Uniform averaging over all tasks makes every learner tie off-sample

**Remember:** Averaging uniformly over all problems makes every non-repeating learner achieve identical off-sample score.

*True by definition.* Rank \#6600. MSC 68T01 (General topics in artificial intelligence), 68T05. arXiv cs.AI, cs.LG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The uniform prior over all objective functions on a finite domain assigns equal weight to every mapping from inputs to outputs. An optimization or learning algorithm's averaged performance is its expected score over this uniform ensemble.

**Problem.** Any two optimization algorithms that never resample the same point have identical performance when averaged over all possible objective functions.

**How the definition helps.** Because the uniform prior is invariant under arbitrary permutations of unseen outputs, conditioning on observed points leaves all unseen values uniformly distributed, so every next-point rule yields the exact same distribution of outcomes (our own). The hard work is recognizing that practical inductive bias must therefore come from a non-uniform prior over real-world problems.

**Wikipedia:** [No free lunch theorem](https://en.wikipedia.org/wiki/No_free_lunch_theorem). It says: “any two optimization algorithms are equivalent when their performance is averaged across all possible problems”

**Sources:**

- Wolpert &amp; Macready, No Free Lunch Theorems for Optimization (1997)

### Chomsky normal form turns context-free parsing into O(n³\|G\|) CYK tables

**Remember:** Binary Chomsky normal form lets bottom-up span tables decide and score context-free parses in O(n³\|G\|) time.

*True by definition.* Rank \#5255. MSC 68T50 (Natural language processing), 68Q45. arXiv cs.CL, cs.FL. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The CYK parser operates on a context-free grammar in Chomsky normal form (every rule is binary A → BC or terminal A → a), storing for each substring w\[i..j\] the set of nonterminals deriving it.

**Problem.** Membership and optimal probabilistic parsing for any context-free grammar over a length-n sentence are decided in O(n³ \|G\|) time despite exponentially many candidate parse trees.

**How the definition helps.** Binary rules guarantee every derivation of span \[i,j\] splits at a single midpoint k into independent subderivations on \[i,k\] and \[k+1,j\], filling the O(n²) span table bottom-up in O(n) splits per cell (our own). The hard work is binarizing real linguistic grammars without blowing up grammar constant \|G\|.

**Wikipedia:** [CYK algorithm](https://en.wikipedia.org/wiki/CYK_algorithm). It says: “The standard version of CYK operates only on context-free grammars given in Chomsky normal form (CNF).”

**Sources:**

- Hopcroft &amp; Ullman, Introduction to Automata Theory, Languages, and Computation (1979)

### Guarded concept–role constructors keep description-logic reasoning decidable

**Remember:** Guarding quantifiers with binary roles avoids FOL undecidability and gives finite-model tableau solvers.

*Rules out counterexamples.* Rank \#5190. MSC 68T30 (Knowledge representation), 03B70. arXiv cs.AI, cs.LO. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Description logics form a decidable fragment of first-order logic built from unary concepts, binary roles, Boolean connectives, and role-guarded quantification (∃R.C, ∀R.C) without arbitrary multi-variable binding.

**Problem.** Subsumption, satisfiability, and ontology consistency in standard description logics (such as ALC and OWL foundations) are decidable via terminating tableau algorithms.

**How the definition helps.** Guarding every quantifier by a binary role forces satisfiable formulas to admit tree-like models, so cycle-blocking makes tableau expansion terminate cleanly (our own). The hard work is calibrating which extra role constructors preserve decidability and tractable complexity.

**Wikipedia:** [Description logic](https://en.wikipedia.org/wiki/Description_logic). It says: “Many DLs are more expressive than propositional logic but less expressive than first-order logic. In contrast to the latter, the core reasoning problems for DLs are (usually) decidable, and efficient decision procedures have been designed and implemented for these problems.”

**Sources:**

- Baader, Calvanese, McGuinness, Nardi &amp; Patel-Schneider, The Description Logic Handbook (2003)

### Two-tape finite-state transducers close string relations under composition

**Remember:** Modeling string maps as two-tape finite automata lets product construction compose NLP stages into one machine.

*Makes the theorem clean to state or prove.* Rank \#6136. MSC 68T50 (Natural language processing), 68Q45. arXiv cs.CL, cs.FL. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A finite-state transducer (FST) is a finite automaton whose transitions carry both an input symbol and an output symbol, defining a rational relation between input and output string sets (optionally weighted over a semiring).

**Problem.** Rational string relations defined by finite-state transducers are closed under composition, inversion, and projection, allowing multi-stage language pipelines to be compiled into a single searchable transducer.

**How the definition helps.** Matching the output tape of transducer T<sub>1</sub> with the input tape of T<sub>2</sub> on the product state space directly constructs a single FST for T<sub>1</sub> ∘ T<sub>2</sub> (our own). The hard work is handling ε-transition filters so composition never double-counts paths in weighted transducers.

**Wikipedia:** [Finite-state transducer](https://en.wikipedia.org/wiki/Finite-state_transducer). It says: “An FSA defines a formal language by defining a set of accepted strings, while an FST defines a relation between sets of strings.”

**Sources:**

- Mohri, Weighted Automata Algorithms (2009)

### Function-free safe Horn rules make bottom-up Datalog evaluation terminate

**Remember:** Banning function symbols keeps the Herbrand base finite so bottom-up rule firing hits the least model in PTIME.

*Rules out counterexamples.* Rank \#6137. MSC 68T35 (Theory of languages and software systems (knowledge-based systems, expert systems, etc.) for artificial intelligence), 68P15. arXiv cs.DB, cs.LO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Datalog restricts logic programs to finite sets of safe Horn clauses with no function symbols, evaluated bottom-up from extensional database facts by iterating the immediate-consequence operator.

**Problem.** Every Datalog program terminates in polynomial time in the database size and computes a unique least Herbrand model independent of rule evaluation order.

**How the definition helps.** Without function symbols, only finitely many ground tuples can be built from constants in the database, so the monotone consequence operator ascends a finite lattice to its unique least fixed point by Knaster–Tarski (our own). The hard work is optimizing semi-naive evaluation and magic-set rewriting.

**Wikipedia:** [Datalog](https://en.wikipedia.org/wiki/Datalog). It says: “While it is syntactically a subset of Prolog, Datalog generally uses a bottom-up rather than top-down evaluation model. This difference yields significantly different behavior and properties from Prolog.”

**Sources:**

- Ceri, Gottlob &amp; Tanca, What You Always Wanted to Know About Datalog (1989)

### Consistent heuristics keep A\* from reopening expanded states

**Remember:** Requiring h(u) ≤ c(u,v) + h(v) acts as a nonnegative edge potential, so A\* settles every expanded state optimally.

*Rules out counterexamples.* Rank \#9030. MSC 68T20 (Problem solving in the context of artificial intelligence (heuristics, search strategies, etc.)), 90C35. arXiv cs.AI, cs.DS. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A heuristic h estimates the remaining cost from each vertex to the goal. It is consistent when h(goal) = 0 and h(u) ≤ c(u,v) + h(v) for every edge u→v of cost c(u,v). A\* always expands a vertex that minimizes its known path cost plus h.

**Problem.** On a finite graph with nonnegative edge costs, A\* with a consistent heuristic finds a cheapest path to each vertex by its first expansion.

**How the definition helps.** Consistency makes every reweighted edge cost c(u,v) + h(v) − h(u) nonnegative. Path costs then change by a telescoping constant, so A\* expands vertices in the order of Dijkstra’s algorithm and inherits its correctness. Without consistency it fails on S→A, S→B, B→A and A→G with costs 3, 1, 1 and 3 (our own). With h(B) = 4 and all other estimates zero, A\* expands A at cost 3 before it finds cost 2.

**Wikipedia:** [Consistent heuristic](https://en.wikipedia.org/wiki/Consistent_heuristic). It says: “then A\* is equivalent to best-first search on that graph using Dijkstra's algorithm.”

**Sources:**

- [Peter E. Hart, Nils J. Nilsson, and Bertram Raphael (1968), A Formal Basis for the Heuristic Determination of Minimum Cost Paths](https://doi.org/10.1109/TSSC.1968.300136)

### Monotonic warp paths align variable-speed sequences by grid dynamic programming

**Remember:** Pinning endpoints and stepping monotonically on the grid aligns variable-speed sequences in O(nm) time.

*True by definition.* Rank \#6348. MSC 68T10 (Pattern recognition, speech recognition), 68W05. arXiv cs.SD, cs.DS. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A warping path between sequences of lengths n and m is a sequence of index pairs starting at (1,1), ending at (n,m), and advancing monotonically by (1,0), (0,1), or (1,1). Dynamic time warping (DTW) minimizes the sum of pairwise local costs along such a path.

**Problem.** An optimal nonlinear time alignment between two variable-speed sequences of lengths n and m is computed exactly in O(nm) time.

**How the definition helps.** Because every prefix of an optimal monotonic grid path must itself be an optimal path to its endpoint, the minimum cost to (i,j) depends only on its three predecessor cells (i−1,j), (i,j−1), and (i−1,j−1) (our own). The hard work is enforcing Sakoe–Chiba band constraints or lower bounds when indexing large speech databases.

**Wikipedia:** [Dynamic time warping](https://en.wikipedia.org/wiki/Dynamic_time_warping). It says: “In time series analysis, dynamic time warping (DTW) is an algorithm for measuring similarity between two temporal sequences, which may vary in speed.”

**Sources:**

- Sakoe &amp; Chiba, Dynamic Programming Algorithm Optimization for Spoken Word Recognition (1978)

### Local consistency trims constraint domains while preserving all solutions

**Remember:** Deleting unsupported domain values enforces arc consistency safely and makes tree CSPs backtrack-free.

*Makes the theorem clean to state or prove.* Rank \#6254. MSC 68T20 (Problem solving in the context of artificial intelligence (heuristics, search strategies, etc.)), 68T30. arXiv cs.AI. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A constraint satisfaction problem is arc-consistent (a form of local consistency) when every value in each variable's domain has at least one compatible supporting value in every neighboring constraint. Constraint propagation iteratively deletes unsupported values.

**Problem.** Enforcing local consistency preserves the exact solution set of a constraint satisfaction problem, and for acyclic (tree-structured) constraint networks directional arc consistency guarantees backtrack-free linear-time solving.

**How the definition helps.** Deleting a value with no support in a constraint cannot remove any valid global assignment; once every parent-to-child arc is consistent in a tree, any root value extends greedily to every subtree without conflict (our own). The hard work for cyclic networks is bounding induced treewidth.

**Wikipedia:** [Local consistency](https://en.wikipedia.org/wiki/Local_consistency). It says: “Every local consistency condition can be enforced by a transformation that changes the problem without changing its solutions; such a transformation is called constraint propagation.”

**Sources:**

- Mackworth, Consistency in Networks of Relations (1977)

### Moral graphs turn Bayesian Markov blankets into symmetric neighborhoods

**Remember:** Marrying co-parents and dropping arrows makes each node's Markov blanket its ordinary undirected neighborhood.

*True by definition.* Rank \#9150. MSC 68T37 (Reasoning under uncertainty in the context of artificial intelligence). arXiv cs.AI. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** In a Bayesian network, the graphical Markov blanket of a vertex is its parents, its children and its children’s other parents. The moral graph joins each pair of parents of a common child and then forgets all edge directions.

**Problem.** In a Bayesian network, one node belongs to another node’s graphical Markov blanket exactly when the reverse holds.

**How the definition helps.** The blanket of a vertex is exactly its set of neighbors in the moral graph. Original arrows give the parents and children, and the added edges give the other parents of each child. Being neighbors in an undirected graph is symmetric, so blanket membership is symmetric (our own proof).

**Paper or page:** [Markov Blanket Discovery using Minimum Message Length](https://arxiv.org/abs/2107.08140). It says: “For any two distinct variables Xᵢ, Xⱼ ∈ X: Xⱼ ∈ MBᵢ ⇔ Xᵢ ∈ MBⱼ.”

**Sources:**

- [Markov Blanket Discovery using Minimum Message Length](https://arxiv.org/abs/2107.08140)

### Stable models rule out circular self-justification via reducts

**Remember:** Requiring a model to be the least closure of its negation-stripped reduct rejects self-supporting cycles.

*Rules out counterexamples.* Rank \#9098. MSC 68T27 (Logic in artificial intelligence), 68T30. arXiv cs.AI. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** Take a finite logic program without variables, with one atom in each rule head, and a guessed set I of true atoms. The reduct deletes every rule that has a negated premise “not a” with a in I, and erases the remaining negated premises. I is a stable model when it equals the least set of atoms closed under the rules of the reduct.

**Problem.** Each atom in a stable model has a finite derivation by rules of the reduct. A cycle of rules cannot establish its own atoms without an outside derivation.

**How the definition helps.** The least closed set is built by adding only atoms whose premises already hold, so every atom gets a finite derivation (our own explanation). A cycle with no outside seed never fires. The program “p if p” has {p} as an ordinary model, but its only stable model is empty (our own example).

**Wikipedia:** [Stable model semantics](https://en.wikipedia.org/wiki/Stable_model_semantics). It says: “We say that I is a stable model of P if I is the stable model of the reduct of P relative to I.”

**Sources:** none listed.

### Random teleportation guarantees PageRank a unique stationary web ranking

**Remember:** Mixing web links with (1−d) random teleportation makes the Markov matrix positive with one unique ranking vector.

*Rules out counterexamples.* Rank \#2024. MSC 68U35 (Computing methodologies for information systems (hypertext navigation, interfaces, decision support, etc.)), 60J10, 60J20. arXiv cs.IR, cs.SI. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** PageRank models web surfing as a Markov chain that follows a uniform outgoing link with damping probability d ∈ (0,1) and teleports uniformly to any page with probability 1 − d (and always teleports from dangling pages).

**Problem.** Regardless of disconnected components, spider traps, or periodic cycles in the web graph, the PageRank matrix has a unique strictly positive stationary vector to which power iteration converges geometrically at rate d.

**How the definition helps.** Adding the rank-one teleportation matrix makes every entry strictly positive, immediately satisfying the Perron–Frobenius hypothesis and bounding the second eigenvalue magnitude by d (our own). The hard work is executing sparse power iteration at web scale.

**Wikipedia:** [PageRank](https://en.wikipedia.org/wiki/PageRank). It says: “PageRank works by counting the number and quality of links to a page to determine a rough estimate of how important the website is.”

**Sources:**

- Brin &amp; Page, The Anatomy of a Large-Scale Hypertextual Web Search Engine (1998)

### Unit quaternions eliminate gimbal lock and give geodesic 3D interpolation

**Remember:** Lifting SO(3) to unit quaternions S³ eliminates gimbal lock and turns constant-speed rotation into a great circle.

*Rules out counterexamples.* Rank \#5221. MSC 68U01 (General topics in computing methodologies), 68U05. arXiv cs.GR, cs.RO. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A rotation by angle θ about unit axis u = (X, Y, Z) is represented by the unit quaternion q = (cos(θ/2), u sin(θ/2)) ∈ S³, acting on 3D vectors v via conjugation q v q⁻¹.

**Problem.** Unit quaternions cover all 3D rotations smoothly without gimbal lock, compose in 16 multiplications, renormalize cleanly, and interpolate along constant-velocity great-circle arcs (SLERP).

**How the definition helps.** Passing to the double cover S³ → SO(3) replaces singular 3-angle coordinates with a smooth Lie group embedded in ℝ⁴ where unit length is one scalar norm check (our own). The hard work is consistently picking between antipodal representatives q and −q along an interpolation path.

**Wikipedia:** [Quaternions and spatial rotation](https://en.wikipedia.org/wiki/Quaternions_and_spatial_rotation). It says: “A spatial rotation in the amount of θ radians about a fixed unit axis (X,Y,Z) that denotes the Euler axis is given by the quaternion (C,XS,YS,ZS), where C=cos⁡(θ/2) and S=sin⁡(θ/2).”

**Sources:**

- Shoemake, Animating Rotation with Quaternion Curves (1985)

### The rendering equation unifies global illumination into one integral equation

**Remember:** Expressing outgoing light as emission plus a BRDF hemisphere integral unifies rendering into path tracing.

*Makes the theorem clean to state or prove.* Rank \#4036. MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)), 65C05. arXiv cs.GR. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Kajiya's rendering equation states that outgoing spectral radiance L<sub>o</sub>(x, ω<sub>o</sub>) at surface point x equals emitted radiance L<sub>e</sub> plus the hemisphere integral of incoming radiance weighted by the bidirectional reflectance distribution function (BRDF) and cosine foreshortening.

**Problem.** When surface albedo is strictly less than 1, the rendering operator is a contraction whose unique fixed point expands into a convergent sum over light-path lengths estimated unbiasedly by Monte Carlo path tracing.

**How the definition helps.** Packaging reflection physics into the linear integral operator T turns multi-bounce light transport into L = L<sub>e</sub> + T L, immediately solved by the Neumann series ∑ T<sup>k</sup> L<sub>e</sub> via random-walk path sampling (our own). The hard work is variance reduction through importance sampling and bidirectional path estimators.

**Wikipedia:** [Rendering equation](https://en.wikipedia.org/wiki/Rendering_equation). It says: “In computer graphics, the rendering equation is an integral equation that expresses the amount of light leaving a point on a surface as the sum of emitted light and reflected light.”

**Sources:**

- Kajiya, The Rendering Equation (1986)

### Bernstein weights trap every Bézier curve inside its control convex hull

**Remember:** Nonnegative Bernstein weights summing to 1 trap every Bézier curve inside its control polygon's convex hull.

*True by definition.* Rank \#1737. MSC 68U07 (Computer science aspects of computer-aided design), 68U05, 97U70. arXiv cs.GR, cs.CG. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A degree-n Bézier curve with control points P<sub>0</sub>,…,P<sub>n</sub> is B(t) = ∑ C(n,k) (1−t)<sup>(n−k)</sup> t<sup>k</sup> P<sub>k</sub> for t ∈ \[0,1\], where the Bernstein basis polynomials are nonnegative on \[0,1\] and sum identically to 1.

**Problem.** Every Bézier curve lies strictly inside the convex hull of its control points, is invariant under affine maps, and splits cleanly into two sub-curves by iterated linear interpolation.

**How the definition helps.** Because the Bernstein weights form a convex combination at every t ∈ \[0,1\], convex-hull containment and affine equivariance hold immediately without computation, and the binomial identity gives de Casteljau's subdivision triangle (our own). The hard work is stitching curves with higher-order geometric continuity.

**Wikipedia:** [Bézier curve](https://en.wikipedia.org/wiki/B%C3%A9zier_curve). It says: “A sequence of discrete "control points" defines a smooth, continuous curve by means of a formula.”

**Sources:**

- Farin, Curves and Surfaces for CAGD (2002)

### Signed distance functions turn solid Booleans into pointwise min and max

**Remember:** Representing shapes by signed boundary distance turns CSG union, intersection, and offset into min, max, and shifts.

*True by definition.* Rank \#6527. MSC 68U07 (Computer science aspects of computer-aided design), 68U05. arXiv cs.GR, cs.CG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The signed distance function (SDF) of a set Ω gives each point x its Euclidean distance to ∂Ω, signed according to whether x lies inside or outside Ω, so the boundary is the zero level set and \|∇d\| = 1 almost everywhere.

**Problem.** Constructive solid geometry Booleans, morphological offsets, and safe sphere-tracing ray steps reduce to pointwise min, max, constant addition, and direct distance-bounded step sizes.

**How the definition helps.** Because the sign alone encodes set membership, intersection, union, and complement become max, min, and negation (under negative-inside convention), while the 1-Lipschitz bound \|∇d\| = 1 guarantees a ray can safely jump by \|d(x)\| without piercing any surface (our own). The hard work is preserving exact distance after Boolean joins.

**Wikipedia:** [Signed distance function](https://en.wikipedia.org/wiki/Signed_distance_function). It says: “the signed distance function or signed distance field (SDF) is the orthogonal distance of a given point x to the boundary of a set Ω in a metric space (such as the surface of a geometric shape), with the sign determined by whether or not x is in the interior of Ω.”

**Sources:**

- Hart, Sphere Tracing: A Geometric Method for the Antialiased Ray Tracing of Implicit Surfaces (1996)

### Rational B-splines represent exact conic sections with projective invariance

**Remember:** Lifting weighted B-splines to homogeneous coordinates lets one CAD curve model exact conics and freeform shapes.

*Makes the theorem clean to state or prove.* Rank \#5136. MSC 68U07 (Computer science aspects of computer-aided design), 68U05. arXiv cs.GR, cs.NA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A non-uniform rational B-spline (NURBS) assigns each control point P<sub>i</sub> a positive weight w<sub>i</sub>, evaluates an ordinary B-spline on homogeneous points (w<sub>i</sub> P<sub>i</sub>, w<sub>i</sub>) in one higher dimension, and projects back by dividing by ∑ w<sub>i</sub> N<sub>i</sub>(t).

**Problem.** Ordinary polynomial splines cannot represent exact circles or ellipses, whereas NURBS represent all conic sections and quadric surfaces exactly while preserving local support and projective invariance.

**How the definition helps.** Projecting a polynomial spline from homogeneous ℝ<sup>(d+1)</sup> turns degree-2 rational quotients into exact parameterizations of conics, and projective transformations commute with evaluation because they act linearly before division (our own). The hard work is choosing knot vectors and weights for watertight trimmed CAD surfaces.

**Wikipedia:** [Non-uniform rational B-spline](https://en.wikipedia.org/wiki/Non-uniform_rational_B-spline). It says: “Non-uniform rational basis spline (NURBS) is a mathematical model using basis splines (B-splines) that is commonly used in computer graphics for representing curves and surfaces. It offers great flexibility and precision for handling both analytic (defined by common mathematical formulae) and modeled shapes.”

**Sources:**

- Piegl &amp; Tiller, The NURBS Book (1997)

### Power distance cancels quadratic terms to make cells linear halfspaces

**Remember:** Defining power as \|x − c\|² − w cancels \|x\|² between centers, making every power cell a linear halfspace cut.

*True by definition.* Rank \#8290. MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)). arXiv cs.CG. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Give each of finitely many centers c in Euclidean space a real weight w. The power of a center at a point x is \|x − c\|² − w, which equals x·x − 2c·x + c·c − w. The power cell of a center is the set of points where its power is the smallest, ties included.

**Problem.** There is one affine function for each center, and each power cell is the set where its center’s function is the smallest. An affine function is a linear function plus a constant.

**How the definition helps.** Every center’s power contains the same term x·x, so dropping it changes no comparison and no tie (our own). What remains for center c is the affine function c·c − 2c·x − w, so its minimizing region is exactly the power cell.

**Wikipedia:** [Power diagram](https://en.wikipedia.org/wiki/Power_diagram). It says: “The power diagram of n spheres in d dimensions is combinatorially equivalent to the intersection of a set of n upward-facing halfspaces”

**Sources:**

- [Franz Aurenhammer, Power Diagrams: Properties, Algorithms and Applications (1987)](https://doi.org/10.1137/0216006)

### Recursive spline bases localize control edits

**Remember:** Blending adjacent knot spans recursively gives B-splines compact support so control-point edits stay local.

*True by definition.* Rank \#5566. MSC 68U07 (Computer science aspects of computer-aided design), 68U05. arXiv cs.GR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For nondecreasing knots tᵢ, the degree-zero B-spline Nᵢ,₀ is 1 on \[tᵢ,tᵢ₊₁) and 0 elsewhere. Each degree-p function blends two neighbors: Nᵢ,ₚ(x) = (x−tᵢ)Nᵢ,ₚ₋₁(x)/(tᵢ₊ₚ−tᵢ) + (tᵢ₊ₚ₊₁−x)Nᵢ₊₁,ₚ₋₁(x)/(tᵢ₊ₚ₊₁−tᵢ₊₁), with zero-denominator terms read as zero. The spline curve ∑ᵢ Nᵢ,ₚ(x)Pᵢ uses the control point Pᵢ only through Nᵢ,ₚ.

**Problem.** Changing the control point Pᵢ of a degree-p B-spline curve changes the curve only on the interval \[tᵢ,tᵢ₊ₚ₊₁\], which covers p+1 knot spans.

**How the definition helps.** So moving Pᵢ changes the curve only where Nᵢ,ₚ is nonzero (our own proof). Nᵢ,₀ vanishes outside one span, and each recursion step joins two neighbors whose supports lie in \[tᵢ,tᵢ₊ₚ₊₁\]. By induction, Nᵢ,ₚ vanishes outside these p+1 spans.

**Wikipedia:** [B-spline](https://en.wikipedia.org/wiki/B-spline). It says: “the supports of the two terms in the B-spline recursion are different (the outermost subintervals are not common).”

**Sources:**

- [M. G. Cox (1972), The Numerical Evaluation of B-Splines](https://doi.org/10.1093/imamat/10.2.134)
- [Carl de Boor (1972), On calculating with B-splines](https://doi.org/10.1016/0021-9045(72)90080-9)

### Dual (4,8) pixel adjacency restores the discrete Jordan curve theorem

**Remember:** Pairing 4-connected foreground with 8-connected background stops diagonal leaks and restores Jordan separation.

*Rules out counterexamples.* Rank \#7752. MSC 68U03 (Computational aspects of digital topology), 68U10, 54H30. arXiv cs.CV, cs.CG. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** In 2D digital topology on ℤ², 4-adjacency links orthogonal grid neighbors while 8-adjacency also links diagonal neighbors. A dual adjacency pair uses one connectivity (4 or 8) for foreground pixels and the opposite connectivity for background pixels.

**Problem.** Using the same connectivity for foreground and background breaks the Jordan curve theorem on ℤ², whereas a dual (4,8) or (8,4) pair guarantees every simple closed digital curve splits its complement into exactly two components.

**How the definition helps.** Same-connectivity grids allow two diagonal curves to cross without sharing a pixel (4,4) or both stay connected across a checkerboard corner (8,8); dual pairing breaks the symmetry so every curve cleanly blocks background leakage (our own). The hard work is extending dual adjacency and simple-point thinning criteria to 3D voxel grids.

**Wikipedia:** [Digital topology](https://en.wikipedia.org/wiki/Digital_topology), [Pixel connectivity](https://en.wikipedia.org/wiki/Pixel_connectivity). It says: “Digital topology deals with properties and features of two-dimensional (2D) or three-dimensional (3D) digital images that correspond to topological properties (e.g., connectedness) or topological features (e.g., boundaries) of objects.”

**Sources:**

- Kong &amp; Rosenfeld, Digital Topology: Introduction and Survey (1989)

### BSP trees yield exact visibility order from any viewpoint in one traversal

**Remember:** Recursively splitting space by hyperplanes lets an in-order walk draw polygons back-to-front from any viewpoint.

*True by definition.* Rank \#5840. MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)), 68P05. arXiv cs.GR, cs.CG. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A binary space partitioning (BSP) tree recursively splits Euclidean space into two convex halfspaces along chosen hyperplanes, storing scene polygons on splitting planes and recursing on each side.

**Problem.** Given a static BSP tree, exact front-to-back or back-to-front visibility order from any arbitrary camera viewpoint is produced in linear time in the tree size without sorting.

**How the definition helps.** Because no object in the far halfspace of a splitting hyperplane can ever occlude an object in the near halfspace from a camera on the near side, testing the camera's sign at each node orders the whole scene recursively (our own). The hard work is picking splitting planes that keep polygon fragmentation small.

**Wikipedia:** [Binary space partitioning](https://en.wikipedia.org/wiki/Binary_space_partitioning). It says: “The structure of a BSP tree is useful in rendering because it can efficiently give spatial information about the objects in a scene, such as objects being ordered from front-to-back with respect to a viewer at a given location.”

**Sources:**

- Fuchs, Kedem &amp; Naylor, On Visible Surface Generation by A Priori Tree Structures (1980)

### Additive line badness turns optimal paragraph wrapping into shortest paths

**Remember:** Scoring each candidate line by additive raggedness reduces globally optimal paragraph wrapping to shortest paths.

*Makes the theorem clean to state or prove.* Rank \#7067. MSC 68U15 (Computing methodologies for text processing; mathematical typography), 68W05. arXiv cs.DS, cs.CL. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In optimal word wrapping (Knuth–Plass typography), a paragraph is modeled as a sequence of word tokens with feasible line breaks between positions i and j assigned an additive badness cost depending only on the stretch or slack of line (i, j\].

**Problem.** Minimizing total paragraph raggedness over all exponentially many breakpoint choices reduces to finding a shortest path in a directed acyclic graph of feasible breaks.

**How the definition helps.** Because the total badness of a paragraph is the sum of independent per-line badness values, optimal substructure holds across breakpoints and a single left-to-right shortest-path sweep finds the global optimum (our own). The hard work is calibrating glue stretchability and hyphenation penalties so the typography looks balanced.

**Wikipedia:** [Wrapping (text)](https://en.wikipedia.org/wiki/Wrapping_%28text%29). It says: “Word wrap makes it unnecessary to hard-code newline delimiters within paragraphs, and allows the display of text to adapt flexibly and dynamically to displays of varying sizes.”

**Sources:**

- Knuth &amp; Plass, Breaking Paragraphs into Lines (1981)

### Empty diametral disks make the Gabriel graph contain every Euclidean MST

**Remember:** Joining points whose diametral disk is empty guarantees every Euclidean minimum spanning tree edge lies inside.

*Rules out counterexamples.* Rank \#7175. MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)). arXiv cs.CG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The Gabriel graph of a finite planar point set joins p and q exactly when the closed disk with diameter pq contains no third point.

**Problem.** A Euclidean minimum spanning tree connects all the points with minimum total edge length. Every edge of every such tree belongs to the Gabriel graph.

**How the definition helps.** A third point r in the closed disk with diameter pq is strictly closer to both p and q than they are to each other. If a minimum tree had such an edge, delete it and join r to the end of pq in the other component (our own proof). The new edge is shorter than pq, so the tree gets shorter, which contradicts minimality.

**Wikipedia:** [Gabriel graph](https://en.wikipedia.org/wiki/Gabriel_graph), [Euclidean minimum spanning tree](https://en.wikipedia.org/wiki/Euclidean_minimum_spanning_tree). It says: “The Gabriel graph contains, as subgraphs, the Euclidean minimum spanning tree, the relative neighborhood graph, and the nearest neighbor graph.”

**Sources:**

- [K. Ruben Gabriel and Robert R. Sokal, A New Statistical Approach to Geographic Variation Analysis (1969)](https://doi.org/10.2307/2412323)

### Orientation turn signs totally order rays from any convex-hull vertex

**Remember:** Sorting points by counterclockwise turn sign from a hull corner yields a clean total order without angles.

*Rules out counterexamples.* Rank \#8570. MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)), 52C35. arXiv cs.CG. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For labelled planar points with no three on a line, the order type records whether each ordered triple turns clockwise or counterclockwise. A hull vertex is a corner of the convex hull, the smallest convex set containing the points.

**Problem.** At a hull vertex a, put p before q when the turn from a through p to q is counterclockwise. This rule totally orders all other points.

**How the definition helps.** Seen from a hull vertex a, all other points lie within an angle less than a half turn (our own). Inside such an angle, the triple a, p, q turns counterclockwise exactly when q follows p in angular order (our own argument). Angular order within less than a half turn is a total order. At the center of an equilateral triangle the same comparison cycles through the three corners, so a hull vertex is needed.

**Paper or page:** [A canonical tree decomposition for order types, and some applications](https://arxiv.org/abs/2403.10311v2). It says: “defines a strict total order on X ∖ {a}.”

**Sources:**

- [Mathilde Bouvel, Valentin Féray, Xavier Goaoc, Florent Koechlin, A canonical tree decomposition for order types, and some applications, arXiv:2403.10311v2](https://arxiv.org/abs/2403.10311v2)

### Minkowski differences turn clearance into distance to the origin

**Remember:** Collecting all pairwise vectors a − b reduces two-shape distance and collision testing to checking the origin.

*True by definition.* Rank \#9420. MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)), 52B55. arXiv cs.CG, cs.GR. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The difference set of two shapes A and B is the set of all vectors a − b with a in A and b in B. The length of each such vector is the distance between one point of A and one point of B.

**Problem.** For two nonempty compact shapes, their minimum distance is the distance from the origin to their difference set. Zero distance means the shapes intersect.

**How the definition helps.** So the shortest difference vector gives the minimum distance (our own proof). For compact shapes the difference set is compact, so this minimum is attained. It is zero exactly when some a equals some b, that is, when the shapes meet.

**Wikipedia:** [Gilbert–Johnson–Keerthi distance algorithm](https://en.wikipedia.org/wiki/Gilbert%E2%80%93Johnson%E2%80%93Keerthi_distance_algorithm). It says: “the configuration space obstacle (CSO) of two convex shapes, more commonly known as the Minkowski difference.”

**Sources:**

- [Elmer G. Gilbert, Daniel W. Johnson, and S. Sathiya Keerthi (1988), A fast procedure for computing the distance between complex objects in three-dimensional space](https://doi.org/10.1109/56.2083)

### Half-edge pointers encode oriented mesh adjacency in constant time

**Remember:** Splitting each edge into opposite face-oriented twins with next pointers traverses faces and vertex rings in O(1).

*True by definition. Confidence: medium.* Rank \#8606. MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)), 68P05. arXiv cs.GR, cs.CG. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Take a consistently oriented polygon mesh where every edge borders two faces and every vertex has a single ring of faces around it. A half-edge structure splits each edge into two opposite half edges, one for each face. Each half edge stores its twin, the reverse half edge, and its next, the following half edge around its face.

**Problem.** From any outgoing half edge at a vertex, repeatedly taking the twin and then its next visits every outgoing half edge there before returning.

**How the definition helps.** The twin of a half edge leaving a vertex ends there, and the twin’s next leaves the vertex along the neighboring face (our own proof). So each twin-then-next step moves one face around the ring. A single ring gives one cycle through every outgoing half edge.

**Wikipedia:** [Doubly connected edge list](https://en.wikipedia.org/wiki/Doubly_connected_edge_list). It says: “A half-edge has a pointer to the next half-edge and previous half-edge of the same face.”

**Sources:** none listed.

### Treating surface normals as covectors fixes their linear transform

**Remember:** Defining a normal by nᵀv = 0 forces transformed normals to follow (A⁻¹)ᵀ, keeping orthogonality under shear.

*True by definition.* Rank \#3769. MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)). arXiv cs.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A normal covector to a plane is a nonzero linear functional that is zero on every tangent vector of the plane. Its coefficient column n gives the plane equation nᵀv = 0. An invertible linear map A transports the plane, and the new equation must hold at Av exactly when the old one holds at v.

**Problem.** When an invertible linear map A transports a plane, the coefficient column of the new plane equation is (A⁻¹)ᵀn. So normals transform by the inverse transpose of A.

**How the definition helps.** A transformed tangent vector w comes from A⁻¹w, so the new equation is nᵀA⁻¹w = 0 (our own derivation). Its coefficient column is (A⁻¹)ᵀn.

**Wikipedia:** [Normal (geometry)](https://en.wikipedia.org/wiki/Normal_%28geometry%29). It says: “Therefore, one should use the inverse transpose of the linear transformation when transforming surface normals.”

**Sources:** none listed.

### Inclusion-defined morphological erosion composes with Minkowski sums

**Remember:** Defining erosion as translations keeping probe B inside A turns successive erosions into one erosion by B + C.

*True by definition.* Rank \#8117. MSC 68U10 (Computing methodologies for image processing). arXiv cs.CV. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Eroding a shape A by a probe B keeps the positions x where the whole translated probe x + B fits inside A.

**Problem.** Eroding by B and then by C equals one erosion by the set of all sums b+c from B and C.

**How the definition helps.** Eroding by B and then by C keeps x exactly when x+c+B fits in A for every c in C (our own proof). This holds exactly when every point x+c+b lies in A. These points form the sum probe translated by x, so the two erosions agree.

**Wikipedia:** [Erosion (morphology)](https://en.wikipedia.org/wiki/Erosion_%28morphology%29). It says: “The erosion satisfies (A⊖B)⊖C = A⊖(B⊕C), where ⊕ denotes the morphological dilation.”

**Sources:** none listed.

### One resolution rule is refutation-complete for clausal logic

**Remember:** Canceling complementary literals from two clauses gives a single rule that derives the empty clause iff unsat.

*Makes the theorem clean to state or prove.* Rank \#1654. MSC 68V15 (Theorem proving (automated and interactive theorem provers, deduction, resolution, etc.)), 03B35, 03F20. arXiv cs.LO, math.LO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Given two clauses (C ∨ p) and (D ∨ ¬p) containing complementary literals, the resolution rule infers their resolvent (C ∨ D). A clause set is refuted when repeated resolution derives the empty clause.

**Problem.** A finite set of propositional clauses is unsatisfiable if and only if the empty clause is derivable from it by resolution alone.

**How the definition helps.** Every resolution step eliminates one variable while preserving all models of the premises (our own). By induction on the number of variables, resolving away one variable at a time preserves unsatisfiability until zero variables remain—forcing the empty clause (our own).

**Wikipedia:** [Resolution (logic)](https://en.wikipedia.org/wiki/Resolution_%28logic%29). It says: “In mathematical logic and automated theorem proving, resolution is a rule of inference leading to a sound and refutation-complete theorem-proving technique for sentences in propositional logic and first-order logic.”

**Sources:**

- J. A. Robinson, A Machine-Oriented Logic Based on the Resolution Principle, JACM 12(1) (1965), 23–41

### Outwardly rounded intervals turn floating-point bounds into rigorous proofs

**Remember:** Computing on closed intervals \[a,b\] with outward rounding guarantees every exact real result stays inside the box.

*Makes the theorem clean to state or prove.* Rank \#543. MSC 68V05 (Computer assisted proofs of proofs-by-exhaustion type), 65G30, 97N20. arXiv cs.MS, math.NA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Interval arithmetic computes on closed real intervals \[a, b\] by defining each operation \[a,b\] ∘ \[c,d\] to enclose {x ∘ y : x ∈ \[a,b\], y ∈ \[c,d\]}, rounding lower endpoints down and upper endpoints up in finite precision.

**Problem.** By the fundamental theorem of interval arithmetic, the exact real value of any composed expression on inputs in X is provably contained in its interval evaluation F(X), certifying computer-assisted inequalities and existence proofs.

**How the definition helps.** Inclusion monotonicity holds step by step by definition of outward rounding, so induction over the syntax tree immediately guarantees rigorous containment despite floating-point hardware (our own). The hard work is subdividing domains and fighting the dependency problem so interval widths stay tight.

**Wikipedia:** [Interval arithmetic](https://en.wikipedia.org/wiki/Interval_arithmetic). It says: “A function f, when applied to x, produces another interval \[c, d\] which includes all the possible values for f(x) for all x ∈ \[a, b\].”

**Sources:**

- Moore, Interval Analysis (1966)

### Most general unifiers let first-order resolution avoid guessing terms

**Remember:** Defining an MGU as a unifier through which all others factor lets provers instantiate terms only as needed.

*True by definition.* Rank \#2079. MSC 68V15 (Theorem proving (automated and interactive theorem provers, deduction, resolution, etc.)), 68N17. arXiv cs.LO, cs.PL. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A substitution σ unifies two first-order terms s and t if sσ = tσ. It is a most general unifier (MGU) if every unifier θ of s and t factors as θ = τ ∘ σ for some substitution τ.

**Problem.** Every unifiable first-order term pair has a unique MGU up to variable renaming, making lifted first-order resolution refutation-complete without enumerating ground instances.

**How the definition helps.** Because every ground unifier factors through the MGU, resolving with the MGU subsumes all ground resolutions at once (our own). The universal property also forces uniqueness up to renaming, while Robinson's algorithm computes the MGU by peeling matching function symbols (our own).

**Wikipedia:** [Unification (computer science)](https://en.wikipedia.org/wiki/Unification_%28computer_science%29). It says: “Any unifier of the problem is subsumed by the mgu σ.”

**Sources:**

- J. A. Robinson, A Machine-Oriented Logic Based on the Resolution Principle, JACM 12(1) (1965), 23–41
- F. Baader and W. Snyder, Unification Theory, Handbook of Automated Reasoning (2001)

### LCF abstract theorem types confine proof-assistant soundness to a tiny kernel

**Remember:** Making \`thm\` an abstract type built only by primitive kernel rules guarantees soundness for any tactic.

*Rules out counterexamples.* Rank \#5223. MSC 68V15 (Theorem proving (automated and interactive theorem provers, deduction, resolution, etc.)), 68V20. arXiv cs.LO, cs.PL. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The LCF (Logic for Computable Functions) architecture encapsulates proven theorems in an abstract data type whose only constructors are the primitive axioms and inference rules of a small trusted logical kernel.

**Problem.** Arbitrarily intricate proof-search tactics and automation procedures written outside the kernel can never forge an invalid theorem as long as the host language enforces type abstraction.

**How the definition helps.** Because user code has no raw constructor for the theorem type, every produced value must have been assembled through a valid chain of kernel rule calls, decoupling trust from search heuristics (our own). The hard work is keeping the kernel small and bug-free while letting tactics run fast.

**Wikipedia:** [Logic for Computable Functions](https://en.wikipedia.org/wiki/Logic_for_Computable_Functions), [Isabelle (proof assistant)](https://en.wikipedia.org/wiki/Isabelle_%28proof_assistant%29). It says: “As a Logic for Computable Functions (LCF) style theorem prover, it is based on a small logical core (kernel) to increase the trustworthiness of proofs without requiring, yet supporting, explicit proof objects.”

**Sources:**

- Gordon, Milner &amp; Wadsworth, Edinburgh LCF (1979)

### Tseitin naming converts any Boolean circuit to linear-size 3-CNF

**Remember:** Assigning a fresh variable to every gate turns any Boolean circuit into an equisatisfiable linear-size 3-CNF.

*Makes the theorem clean to state or prove.* Rank \#7362. MSC 68V15 (Theorem proving (automated and interactive theorem provers, deduction, resolution, etc.)), 68R07. arXiv cs.LO, cs.CC. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The Tseitin transformation introduces one fresh Boolean variable per gate of a logic circuit, adds constant-size clauses asserting that each variable equals its gate's output, and asserts the top output variable is true.

**Problem.** Every Boolean circuit of size s converts in linear time to an equisatisfiable 3-CNF formula of size O(s), avoiding exponential blowup from distributive expansion.

**How the definition helps.** By naming intermediate subformulas, each gate constrains only its own inputs and output in at most four 3-clauses instead of expanding nested formulas (our own). Any satisfying circuit input extends uniquely to the fresh variables, preserving satisfiability (our own).

**Wikipedia:** [Tseytin transformation](https://en.wikipedia.org/wiki/Tseytin_transformation). It says: “The Tseytin transformation, alternatively written Tseitin transformation, takes as input an arbitrary combinatorial logic circuit and produces an equisatisfiable boolean formula in conjunctive normal form (CNF). The length of the formula is linear in the size of the circuit.”

**Sources:**

- G. S. Tseitin, On the complexity of derivation in propositional calculus, Studies in Constructive Mathematics and Mathematical Logic (1968)

### Coherent formal libraries let new machine-checked proofs reuse prior theorems

**Remember:** Storing machine-checked definitions in one unified dependency library lets new proofs reuse prior results directly.

*Makes the theorem clean to state or prove.* Rank \#7342. MSC 68V35 (Digital mathematics libraries and repositories), 68V20. arXiv cs.LO, cs.DL. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A centralized formalized mathematics library (pioneered by the Mizar Mathematical Library) stores definitions, axioms, and mechanically verified theorems in one shared formal language and coherent acyclic import graph.

**Problem.** Formalizing advanced theorems becomes cumulative rather than isolated because every newly verified lemma can cite and compose with tens of thousands of previously checked facts directly.

**How the definition helps.** Enforcing one canonical definition per concept and a single verified dependency DAG removes incompatible encodings that otherwise block cross-paper reuse (our own). The hard work is refactoring foundational hierarchies as the library grows to cover diverse fields.

**Wikipedia:** [Mizar system](https://en.wikipedia.org/wiki/Mizar_system). It says: “The Mizar system consists of a formal language for writing mathematical definitions and proofs, a proof assistant, which is able to mechanically check proofs written in this language, and a library of formalized mathematics, which can be used in the proof of new theorems.”

**Sources:**

- Grabowski, Korniłowicz &amp; Naumowicz, Mizar in a Nutshell (2010)

### Dual presentation and content MathML decouples layout from operator semantics

**Remember:** Pairing visual layout trees with semantic operator trees makes web math both renderable and machine-evaluable.

*Makes the theorem clean to state or prove.* Rank \#5753. MSC 68V25 (Presentation and content markup for mathematics), 68V30. arXiv cs.MS, cs.DL. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** MathML defines two coordinated XML markup vocabularies for mathematical expressions: Presentation MathML encodes 2D visual layout boxes, while Content MathML encodes explicit semantic operator–argument trees.

**Problem.** Separating visual typography from semantic structure lets the same web mathematical document be rendered cleanly in browsers, read aloud accessibly, and imported into computer algebra systems without ambiguous parsing.

**How the definition helps.** Encoding the intended operator tree directly in Content MathML eliminates notational ambiguities (such as f(x+y) as function call versus multiplication) that defeat visual-only parsers (our own). The hard work is aligning presentation annotations with content trees when authors write notation-heavy math.

**Wikipedia:** [MathML](https://en.wikipedia.org/wiki/MathML). It says: “Mathematical Markup Language (MathML) is a pair of mathematical markup languages, an application of XML for describing mathematical notation and capturing both its structure and content.”

**Sources:**

- W3C, Mathematical Markup Language (MathML) Version 3.0 (2014)

### OpenMath content dictionaries anchor formula symbols to formal semantics

**Remember:** Binding each symbol to a named Content Dictionary lets different algebra systems exchange formulas unambiguously.

*Makes the theorem clean to state or prove.* Rank \#8419. MSC 68V25 (Presentation and content markup for mathematics), 68V30. arXiv cs.MS, cs.SC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** OpenMath represents mathematical objects as structured trees whose atomic symbols reference named definitions inside extensible Content Dictionaries, specifying both informal and formal mathematical properties.

**Problem.** Distinct computer algebra systems and theorem provers can exchange complex formulas without symbol collision or silent convention mismatches.

**How the definition helps.** Replacing bare overloaded notation like \`sin\` or \`log\` with dictionary-qualified symbol identifiers makes semantic translation a well-defined table lookup between Content Dictionaries (our own). The hard work is maintaining community-agreed canonical dictionaries across specialized branches of math.

**Wikipedia:** [OpenMath](https://en.wikipedia.org/wiki/OpenMath). It says: “OpenMath is the name of a markup language for specifying the meaning of mathematical formulae. Among other things, it can be used to complement MathML, a standard which mainly focuses on the presentation of formulae, with information about their semantic meaning.”

**Sources:**

- Buswell et al., The OpenMath Standard (2004)

### OMDoc document-level markup makes theories and proof graphs interoperable

**Remember:** Lifting markup from formulas to statements and theory graphs makes whole math repositories machine-interoperable.

*Makes the theorem clean to state or prove.* Rank \#10108. MSC 68V35 (Digital mathematics libraries and repositories), 68V30. arXiv cs.DL, cs.MS. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** OMDoc (Open Mathematical Documents) is a three-layer semantic markup format that extends formula-level OpenMath/MathML to statement-level objects (definitions, theorems, proofs) and theory-level import graphs.

**Problem.** Mathematical libraries and repositories can be searched by semantic dependencies, checked for structural links, and translated between publishing formats and deduction tools.

**How the definition helps.** Lifting markup from isolated formulas to explicit theory-and-statement graphs exposes the dependency structure of whole documents to automated indexing and knowledge management tools (our own). The hard work is converting legacy LaTeX corpora into semantically annotated theory graphs.

**Wikipedia:** [OMDoc](https://en.wikipedia.org/wiki/OMDoc). It says: “While MathML only covers mathematical formulae and the related OpenMath standard only supports formulae and “content dictionaries” containing definitions of the symbols used in formulae, OMDoc covers the whole range of written mathematics.”

**Sources:**

- Kohlhase, OMDoc — An Open Markup Format for Mathematical Documents (2006)

### Root-of-unity symmetry factors the DFT into O(n log n) polynomial multiplication

**Remember:** Pairing roots of unity ω with −ω splits even and odd terms into two half-size DFTs, cutting cost to O(n log n).

*True by definition.* Rank \#140. MSC 68W30 (Symbolic computation and algebraic computation), 65T50. arXiv cs.DS, cs.SC. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The discrete Fourier transform evaluates a degree-(n−1) polynomial at the n complex (or finite-field) roots of unity ω<sup>k</sup>, turning convolution into pointwise multiplication. The fast Fourier transform (FFT) factors this evaluation recursively using ω<sup>(k + n/2)</sup> = −ω<sup>k</sup>.

**Problem.** The DFT, its inverse, and multiplication of two degree-n polynomials take O(n log n) arithmetic operations instead of O(n²).

**How the definition helps.** Splitting A(x) = A<sub>even</sub>(x²) + x A<sub>odd</sub>(x²) and squaring the nth roots of unity halves the distinct evaluation points to the (n/2)th roots, giving the recurrence T(n) = 2 T(n/2) + O(n) = O(n log n) directly (our own). The hard work is adapting FFT to arbitrary sizes and finite rings without convenient roots of unity.

**Wikipedia:** [Fast Fourier transform](https://en.wikipedia.org/wiki/Fast_Fourier_transform). It says: “An FFT rapidly computes such transformations by factorizing the DFT matrix into a product of sparse (mostly zero) factors. As a result, it manages to reduce the complexity of computing the DFT from O(n2), which arises if one simply applies the definition of DFT, to O(nlog⁡n), where n is the length of the sequence.”

**Sources:**

- Cooley &amp; Tukey, An Algorithm for the Machine Calculation of Complex Fourier Series (1965)

### Potential functions telescope amortized costs across sequences

**Remember:** Defining amortized cost as actual cost plus potential change makes intermediate potentials cancel across runs.

*True by definition.* Rank \#1375. MSC 68W40 (Analysis of algorithms). arXiv cs.DS. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A potential assigns a number to each state of a data structure. The amortized cost of an operation is its actual cost plus the change in potential that it causes.

**Problem.** If the potential starts at zero and stays nonnegative, total amortized cost bounds total actual cost from above.

**How the definition helps.** Over a sequence of operations the changes in potential telescope to the final potential minus the initial one (our own). So total amortized cost equals total actual cost plus the final potential minus the initial zero, and that remainder is nonnegative (our own). The remaining work is finding a useful potential.

**Wikipedia:** [Amortized analysis](https://en.wikipedia.org/wiki/Amortized_analysis). It says: “The amortized cost is the immediate cost plus the change in potential.”

**Sources:** none listed.

### Residual-graph reachability certifies maximum network flow immediately

**Remember:** Encoding slack forward and flow backward makes a flow maximum iff no s–t path remains in the residual graph.

*True by definition.* Rank \#2981. MSC 68W05 (Nonnumerical algorithms). arXiv cs.DS. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A feasible flow f in a finite network obeys 0 ≤ f ≤ c on each edge, where c is the capacity. It also conserves flow at every vertex other than the source and the sink. Its residual graph has a forward edge of capacity c−f where f &lt; c, and a backward edge of capacity f where f &gt; 0.

**Problem.** A flow is maximum exactly when its residual graph has no path from source to sink.

**How the definition helps.** A source-to-sink path in the residual graph lets the flow grow by its smallest residual capacity, so a maximum flow has none (our own proof). If there is none, the vertices reachable from the source form a cut whose leaving edges are full and whose entering edges are empty. Then the flow value equals the cut capacity, which bounds every flow from above.

**Wikipedia:** [Ford–Fulkerson algorithm](https://en.wikipedia.org/wiki/Ford%E2%80%93Fulkerson_algorithm), [Max-flow min-cut theorem](https://en.wikipedia.org/wiki/Max-flow_min-cut_theorem). It says: “When no more paths in step 2 can be found, s will not be able to reach t in the residual network.”

**Sources:**

- [L. R. Ford Jr. and D. R. Fulkerson, Maximal Flow Through a Network (1956)](https://doi.org/10.4153/CJM-1956-045-5)

### LP relaxation drops integrality to certify polynomial-time lower bounds

**Remember:** Replacing x<sub>i</sub> ∈ {0,1} by 0 ≤ x<sub>i</sub> ≤ 1 yields a polynomial-time LP optimum bounding the unknown integer optimum.

*Makes the theorem clean to state or prove.* Rank \#3850. MSC 68W25 (Approximation algorithms), 90C10. arXiv cs.DS, math.OC. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The linear programming relaxation of a 0–1 integer program replaces discrete constraints x<sub>i</sub> ∈ {0, 1} with continuous linear inequalities 0 ≤ x<sub>i</sub> ≤ 1, enlarging the feasible region to a convex polytope.

**Problem.** Because every integer solution stays feasible in the relaxation, the polynomial-time LP optimum OPT<sub>LP</sub> is a provable bound on OPT<sub>IP</sub>, certifying an α-approximation whenever rounding produces cost at most α · OPT<sub>LP</sub>.

**How the definition helps.** Comparing an algorithm's integer output against OPT<sub>LP</sub> eliminates the need to know the intractable OPT<sub>IP</sub> directly, and LP duality further yields dual-fitting lower bounds (our own). The hard work is adding valid strengthening inequalities when the natural relaxation has a large integrality gap.

**Wikipedia:** [Linear programming relaxation](https://en.wikipedia.org/wiki/Linear_programming_relaxation). It says: “This relaxation technique transforms an NP-hard optimization problem (integer programming) into a related problem that is solvable in polynomial time (linear programming); the solution to the relaxed linear program can be used to gain information about the solution to the original integer program.”

**Sources:**

- Williamson &amp; Shmoys, The Design of Approximation Algorithms (2011)

### The Schwartz–Zippel lemma reduces algebraic identity testing to random probing

**Remember:** A nonzero degree-d polynomial vanishes on at most d/\|S\| of any grid S<sup>n</sup>, reducing identity testing to random probes.

*Makes the theorem clean to state or prove.* Rank \#4044. MSC 68W30 (Symbolic computation and algebraic computation), 68W20. arXiv cs.DS, cs.SC. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** For a nonzero total-degree-d polynomial P(x<sub>1</sub>,…,x<sub>n</sub>) over a field (or integral domain) and any finite subset S, the Schwartz–Zippel root bound measures the fraction of grid points in S<sup>n</sup> where P vanishes.

**Problem.** Evaluating P at a uniformly random point of S<sup>n</sup> returns zero with probability at most d/\|S\|, testing symbolic identities (and bipartite perfect matching via the Edmonds matrix) without expanding exponentially many terms.

**How the definition helps.** Writing P as a polynomial in x<sub>1</sub> with coefficients in x<sub>2</sub>,…,x<sub>n</sub> lets induction on n apply the univariate degree bound conditioned on the leading coefficient being nonzero, summing two simple fractions to d/\|S\| (our own). The hard work is derandomizing polynomial identity testing, which is linked to circuit lower bounds.

**Wikipedia:** [Schwartz–Zippel lemma](https://en.wikipedia.org/wiki/Schwartz%E2%80%93Zippel_lemma). It says: “The Schwartz–Zippel lemma (also called the DeMillo–Lipton–Schwartz–Zippel lemma) is a bound on the number of roots of a multivariate polynomial over a finite field described as "remarkably important to theoretical computer science" by Dana Moshkovitz.”

**Sources:**

- Schwartz, Fast Probabilistic Algorithms for Verification of Polynomial Identities (1980)

### Universal hash families bound expected collisions for any input

**Remember:** Randomizing h so distinct keys collide with probability ≤ 1/m bounds lookup time without input assumptions.

*True by definition.* Rank \#2571. MSC 68W20 (Randomized algorithms). arXiv cs.DS. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A universal family is a set of functions from keys to m bins. A function chosen uniformly at random from it puts any two fixed distinct keys in the same bin with probability at most 1/m.

**Problem.** Fix n distinct keys before choosing the function. The expected number of unordered pairs sharing a bin is at most n(n − 1)/(2m).

**How the definition helps.** Linearity of expectation adds this bound over the n(n − 1)/2 pairs, even when different pairs collide dependently (our own proof). The remaining work is to construct such a family.

**Wikipedia:** [Universal hashing](https://en.wikipedia.org/wiki/Universal_hashing). It says: “This guarantees a low number of collisions in expectation, even if the data is chosen by an adversary.”

**Sources:**

- [J. Lawrence Carter and Mark N. Wegman, Universal Classes of Hash Functions (1979)](https://doi.org/10.1016/0022-0000(79)90044-8)

### Lamport timestamps extend distributed happened-before to a total order

**Remember:** Advancing clocks past received stamps plus tie-breaking by node ID turns causal order into a total order.

*True by definition.* Rank \#4563. MSC 68W15 (Distributed algorithms), 68M14. arXiv cs.DC. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** One event happens before another if a chain of local steps and message deliveries leads from the first to the second. Lamport timestamps are numbers that increase strictly along each process. A receipt gets a number larger than both the previous timestamp of its process and the timestamp of the message.

**Problem.** Ordering events by timestamp and then by process identifier gives a total order that respects happened-before.

**How the definition helps.** Each link of a chain raises the timestamp, so an event that happens before another has a smaller timestamp. Equal timestamps occur only at different processes, and the fixed order of process identifiers breaks those ties, giving a total order.

**Wikipedia:** [Lamport timestamp](https://en.wikipedia.org/wiki/Lamport_timestamp). It says: “Lamport timestamps can be used to create a total ordering of events in a distributed system”

**Sources:**

- [Leslie Lamport, Time, Clocks, and the Ordering of Events in a Distributed System (1978)](https://doi.org/10.1145/359545.359563)

### Sorted suffixes group every occurrence of a pattern into one interval

**Remember:** Sorting all suffix start positions puts all matches of any pattern into one contiguous binary-searchable range.

*True by definition.* Rank \#4479. MSC 68W32 (Algorithms on strings), 68R15. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A suffix array lists the starting positions of a string’s suffixes in dictionary order of the suffixes.

**Problem.** For a nonempty pattern, all matching starting positions form one possibly empty interval in the suffix array. Two binary searches find its ends.

**How the definition helps.** A pattern occurs at a position exactly when the suffix there begins with the pattern. In dictionary order, a suffix between two suffixes that begin with the pattern also begins with it, so the matches form one interval (our own). Binary search finds each end of the interval.

**Wikipedia:** [Suffix array](https://en.wikipedia.org/wiki/Suffix_array). It says: “these suffixes will be grouped together in the suffix array and can be found efficiently with two binary searches.”

**Sources:**

- [Udi Manber and Gene Myers, Suffix Arrays: A New Method for On-Line String Searches (1993)](https://doi.org/10.1137/0222058)

### MinHash random minima turn Jaccard set overlap into collision probability

**Remember:** Representing each set by its first item in a random order makes two sketches match with probability \|A∩B\|/\|A∪B\|.

*True by definition.* Rank \#5925. MSC 68W20 (Randomized algorithms), 68W25. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Pick one uniformly random order of a finite universe and represent each nonempty set by its first element in that order. The Jaccard similarity of two sets is the size of their intersection divided by the size of their union.

**Problem.** The probability that the two representatives agree equals the Jaccard similarity.

**How the definition helps.** The representatives agree exactly when the first union element belongs to the intersection. Every union element has the same chance of coming first. Counting favorable elements therefore gives the intersection size divided by the union size.

**Wikipedia:** [MinHash](https://en.wikipedia.org/wiki/MinHash). It says: “the element with the minimum hash value lies in the intersection A ∩ B. The probability of this being true is exactly the Jaccard index”

**Sources:**

- [Andrei Z. Broder, On the Resemblance and Containment of Documents (1997)](https://doi.org/10.1109/SEQUEN.1997.666900)

### Pairwise independence preserves variance bounds in polynomial sample spaces

**Remember:** Weakening full to pairwise independence keeps variance additivity intact while shrinking sample spaces to poly(n).

*Makes the theorem clean to state or prove.* Rank \#4690. MSC 68W20 (Randomized algorithms), 60C05. arXiv cs.DS, cs.CC. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A family of random variables X<sub>1</sub>,…,X<sub>n</sub> is pairwise independent if every pair (X<sub>i</sub>, X<sub>j</sub>) with i ≠ j has a product joint distribution, without requiring higher-order tuples to be independent.

**Problem.** Sums of pairwise independent variables satisfy exact variance additivity and Chebyshev's inequality while needing only O(log n) random bits, enabling complete polynomial-time derandomization.

**How the definition helps.** Because Var(∑ X<sub>i</sub>) = ∑ Var(X<sub>i</sub>) + ∑<sub>i≠j</sub> Cov(X<sub>i</sub>, X<sub>j</sub>) depends solely on two-variable marginals, pairwise independence makes every covariance term vanish while allowing explicit linear constructions over 𝔽<sub>q</sub> of size O(n²) (our own). The hard work is knowing when exponential Chernoff tails truly require higher k-wise independence.

**Wikipedia:** [Pairwise independence](https://en.wikipedia.org/wiki/Pairwise_independence). It says: “In probability theory, a pairwise independent collection of random variables is a set of random variables any two of which are independent. ... Pairwise independent random variables with finite variance are uncorrelated.”

**Sources:**

- Luby, A Simple Parallel Algorithm for the Maximal Independent Set Problem (1986)

### Random edge contraction isolates a global minimum cut with telescoping odds

**Remember:** Contracting a random edge avoids a min-cut with probability ≥ 1 − 2/r, telescoping to ≥ 2/(n(n−1)) survival.

*True by definition.* Rank \#5173. MSC 68W20 (Randomized algorithms), 05C85. arXiv cs.DS, math.CO. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Edge contraction merges the endpoints of a chosen edge into one supernode while keeping parallel edges and deleting self-loops. Karger's algorithm repeats uniformly random edge contraction until two supernodes remain, outputting the cut between them.

**Problem.** In any connected n-vertex multigraph, one run of Karger's contraction algorithm outputs any fixed minimum cut with probability at least 2/(n(n−1)), proving a graph has at most C(n,2) minimum cuts.

**How the definition helps.** When r supernodes remain, every supernode has degree at least the min-cut size k, so there are at least rk/2 edges and avoiding the k cut edges succeeds with probability ≥ 1 − 2/r; multiplying across r = n,…,3 telescopes cleanly to 2/(n(n−1)) (our own). The hard work is branching recursively (Karger–Stein) to cut runtime to O(n² log³ n).

**Wikipedia:** [Karger's algorithm](https://en.wikipedia.org/wiki/Karger%27s_algorithm). It says: “Karger's basic algorithm iteratively contracts randomly chosen edges until only two nodes remain; those nodes represent a cut in the original graph.”

**Sources:**

- Karger, Global Min-cuts in RNC, and Other Ramifications of a Simple Min-Cut Algorithm (1993)

### Count–min sketches bound stream frequencies with one-sided error in sublinear space

**Remember:** Hashing non-negative updates into d tables and returning their minimum never undercounts and bounds noise by ε‖a‖<sub>1</sub>.

*True by definition.* Rank \#8141. MSC 68W27 (Online algorithms; streaming algorithms), 68W20. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A count–min sketch maintains d × w counters indexed by d pairwise-independent hash functions; each increment adds to one cell per row, and a point query returns the minimum of the d cells for that key.

**Problem.** Using O(ε⁻¹ log δ⁻¹) space, a count–min sketch answers every frequency query with an estimate f̂<sub>i</sub> satisfying f<sub>i</sub> ≤ f̂<sub>i</sub> ≤ f<sub>i</sub> + ε ‖f‖₁ with probability at least 1 − δ.

**How the definition helps.** Because nonnegative collisions can only inflate counters, the minimum never underestimates f<sub>i</sub>; Markov's inequality bounds each row's collision excess by ε‖f‖₁ with probability 1/2, so taking the minimum over d = ⌈ln(1/δ)⌉ independent rows drives failure to δ (our own). The hard work is adapting sketches to deletions via median-of-means Count-Sketch.

**Wikipedia:** [Count–min sketch](https://en.wikipedia.org/wiki/Count%E2%80%93min_sketch). It says: “In computing, the count–min sketch (CM sketch) is a probabilistic data structure that serves as a frequency table of events in a stream of data. It uses hash functions to map events to frequencies, but unlike a hash table uses only sub-linear space, at the expense of overcounting some events due to collisions.”

**Sources:**

- Cormode &amp; Muthukrishnan, An Improved Data Stream Summary: The Count-Min Sketch and Its Applications (2005)

### Work and span bound parallel runtime by Brent's theorem

**Remember:** Splitting a parallel DAG into total work W and critical-path depth D bounds p-processor time by W/p + D.

*Makes the theorem clean to state or prove.* Rank \#8360. MSC 68W10 (Parallel algorithms in computer science), 68W40. arXiv cs.DC, cs.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a parallel computation modeled as a DAG of unit operations, its work T<sub>1</sub> is the total number of operations and its span (or depth) T<sub>∞</sub> is the length of the longest directed dependency chain.

**Problem.** Any computation with work T<sub>1</sub> and span T<sub>∞</sub> runs on p processors in time T<sub>p</sub> ≤ T<sub>1</sub>/p + T<sub>∞</sub> (Brent's theorem), matching the lower bounds T<sub>p</sub> ≥ max(T<sub>1</sub>/p, T<sub>∞</sub>) within a factor of 2.

**How the definition helps.** On each of the T<sub>∞</sub> levels of the dependency DAG, a level with w<sub>i</sub> operations takes ⌈w<sub>i</sub>/p⌉ ≤ w<sub>i</sub>/p + 1 steps on p processors (our own). Summing over all T<sub>∞</sub> levels immediately yields T<sub>1</sub>/p + T<sub>∞</sub> without scheduling details (our own).

**Wikipedia:** [Analysis of parallel algorithms](https://en.wikipedia.org/wiki/Analysis_of_parallel_algorithms). It says: “The depth or span is the length of the longest series of operations that have to be performed sequentially due to data dependencies (the critical path).”

**Sources:**

- R. P. Brent, The parallel evaluation of general arithmetic expressions, JACM 21(2) (1974), 201–206
- J. Jájá, An Introduction to Parallel Algorithms (1992)

### Competitive ratio gives distribution-free guarantees for online algorithms

**Remember:** Comparing online cost to an omniscient offline optimum on every request sequence yields distribution-free bounds.

*Makes the theorem clean to state or prove.* Rank \#7911. MSC 68W27 (Online algorithms; streaming algorithms), 68W40. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** An online algorithm serving requests one by one without seeing the future is c-competitive if, on every request sequence σ, its cost is at most c · OPT(σ) + b for a constant b, where OPT(σ) is the optimal offline cost.

**Problem.** Competitive ratio makes worst-case optimality meaningful for online problems such as paging, list update, and ski rental, where absolute cost can grow arbitrarily.

**How the definition helps.** Normalizing by OPT(σ) separates intrinsic difficulty of the sequence from the penalty of not knowing the future (our own). Potential-function arguments then compare online and offline states step by step to prove tight ratio bounds (our own).

**Wikipedia:** [Competitive analysis (online algorithm)](https://en.wikipedia.org/wiki/Competitive_analysis_%28online_algorithm%29). It says: “Competitive analysis is a method invented for analyzing online algorithms, in which the performance of an online algorithm (which must satisfy an unpredictable sequence of requests, completing each request without being able to see the future) is compared to the performance of an optimal offline algorithm that can view the sequence of requests in advance.”

**Sources:**

- D. D. Sleator and R. E. Tarjan, Amortized efficiency of list update and paging rules, CACM 28(2) (1985), 202–208
- A. Borodin and R. El-Yaniv, Online Computation and Competitive Analysis (1998)

### Reservoir sampling keeps an exact uniform stream sample of unknown length

**Remember:** Keeping the first k items and swapping item i in with probability k/i preserves exact k/n uniformity by induction.

*True by definition.* Rank \#6225. MSC 68W27 (Online algorithms; streaming algorithms), 68W20. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** Reservoir sampling stores the first k stream elements in a buffer and, for each subsequent element i &gt; k, includes it with probability k/i by overwriting a uniformly random slot in the buffer.

**Problem.** At every step n ≥ k of an unknown-length single-pass stream, every seen element is present in the k-element reservoir with exact probability k/n, using only O(k) memory.

**How the definition helps.** Assuming uniformity k/(i−1) after i−1 items, item i enters with probability k/i while any prior item survives with probability (k/(i−1)) · (1 − (k/i)(1/k)) = k/i, closing the induction in one line (our own). The hard work is skipping rejected indices via geometric jumps to avoid drawing a random number per item.

**Wikipedia:** [Reservoir sampling](https://en.wikipedia.org/wiki/Reservoir_sampling). It says: “At any point, the current state of the algorithm must permit extraction of a simple random sample without replacement of size k over the part of the population seen so far.”

**Sources:**

- Vitter, Random Sampling with a Reservoir (1985)

### Vector clocks characterize causal order exactly

**Remember:** Counting causal predecessors per process makes componentwise vector comparison match happened-before iff.

*True by definition.* Rank \#7260. MSC 68W15 (Distributed algorithms). arXiv cs.DC. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The causal history of an event is the event and everything that causally precedes it. Causal precedence is the transitive closure of local event order and the links from each send to its receipt. The vector clock of an event records, for each process, how many events of that process lie in its causal history.

**Problem.** One event causally precedes another exactly when its vector is at most the other's in every coordinate and smaller in some coordinate.

**How the definition helps.** Each process’s part of a causal history is a prefix of its events, so comparing vectors compares histories by inclusion (our own proof). An event precedes another exactly when its history is a proper subset of the other’s. The remaining work is maintaining the vectors locally by counting events and taking coordinatewise maxima on receipt.

**Wikipedia:** [Vector clock](https://en.wikipedia.org/wiki/Vector_clock). It says: “every process also keeps track of the largest value of each of the other processes' clocks that it has so far been informed of.”

**Sources:**

- [Reinhard Schwarz and Friedemann Mattern, Detecting causal relationships in distributed computations: In search of the holy grail (1994)](https://doi.org/10.1007/BF02277859)

### Pointer jumping collapses linked-list traversal to O(log n) parallel steps

**Remember:** Replacing every pointer p(v) with p(p(v)) in parallel doubles jump reach each step, ranking an n-list in O(log n).

*True by definition.* Rank \#9914. MSC 68W10 (Parallel algorithms in computer science), 68P05. arXiv cs.DC, cs.DS. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Pointer jumping (path doubling) operates on a forest of parent pointers by simultaneously updating every node's pointer p(v) ← p(p(v)) and accumulating associative edge weights along the merged jump.

**Problem.** List ranking, tree rooting, and connected-component root finding on a chain of length n finish in ⌈log₂ n⌉ synchronous parallel steps.

**How the definition helps.** By induction, after k rounds each node's pointer spans 2<sup>k</sup> original edges (or already hits the root), so every node reaches the list end once 2<sup>k</sup> ≥ n (our own). The hard work is trimming total work from O(n log n) down to optimal O(n) via independent-set contraction.

**Wikipedia:** [Pointer jumping](https://en.wikipedia.org/wiki/Pointer_jumping). It says: “The basic operation of pointer jumping is to replace each neighbor in a pointer structure with its neighbor's neighbor. ... Thus, each step effectively doubles the distance traversed by the explored paths.”

**Sources:**

- Wyllie, The Complexity of Parallel Computations (1979)

### Bisection bandwidth bounds simultaneous communication and VLSI AT² tradeoffs

**Remember:** Defining bisection width as the minimum equal-halves cut immediately yields the VLSI chip bound A T² = Ω(I²).

*True by definition.* Rank \#9255. MSC 68W35 (Hardware implementations of nonnumerical algorithms (VLSI algorithms, etc.)), 68M10. arXiv cs.AR, cs.DC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The bisection bandwidth (or bisection width) of a hardware network or VLSI layout graph is the minimum total link capacity crossing any partition of its nodes into two equal halves.

**Problem.** Any problem requiring I bits of information exchange across a balanced split takes at least T ≥ I / B cycles, and in 2D VLSI layouts where area A ≥ Ω(B²), forces the fundamental area–time tradeoff A T² = Ω(I²).

**How the definition helps.** Every bit crossing between the two equal halves must traverse a bisection wire, giving B · T ≥ I immediately, while planar wire spacing forces a cut of width B to occupy length Ω(B) and area Ω(B²) (our own). The hard work is proving high information-flow lower bounds I for functions like FFT and integer multiplication.

**Wikipedia:** [Bisection bandwidth](https://en.wikipedia.org/wiki/Bisection_bandwidth). It says: “The bisection bandwidth of a network topology is the minimum bandwidth available between any two such partitions.”

**Sources:**

- Thompson, Area-Time Complexity for VLSI (1979)

### Adjacent LCP entries make any two suffixes' shared prefix a range minimum

**Remember:** Recording longest common prefixes of neighboring sorted suffixes turns any pair's shared prefix into a range min.

*True by definition.* Rank \#7589. MSC 68W32 (Algorithms on strings), 68R15. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Sort all suffixes of a string in dictionary order. The longest-common-prefix array records, for each adjacent pair in this order, the length of their longest common prefix.

**Problem.** For two distinct suffixes, the length of their longest common prefix equals the smallest recorded length between their positions in sorted order.

**How the definition helps.** In sorted order, a prefix shared by two suffixes is shared by every suffix between them. So it is shared by each adjacent pair between them, and its length is at most the smallest recorded length. Conversely, each adjacent pair agrees on that many characters, so the endpoints agree on them too (our own proof). Fast repeated queries then need only a range-minimum structure on the array.

**Wikipedia:** [LCP array](https://en.wikipedia.org/wiki/LCP_array). It says: “the length of the longest prefix that is shared by all of these suffixes is the minimum value in the interval”

**Sources:**

- [Toru Kasai and colleagues, Linear-Time Longest-Common-Prefix Computation in Suffix Arrays and Its Applications (2001)](https://doi.org/10.1007/3-540-48194-X_17)

### Schemata with order and defining length track building-block growth in genetic search

**Remember:** Wildcard templates H with order o(H) and span δ(H) bound how short, above-average building blocks survive crossover.

*Makes the theorem clean to state or prove.* Rank \#7993. MSC 68W50 (Evolutionary algorithms, genetic algorithms (computational aspects)), 68T20. arXiv cs.NE. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A schema H is a template over {0, 1, \*} specifying fixed bits at certain positions; its order o(H) is its number of fixed bits and its defining length δ(H) is the distance between its first and last fixed positions.

**Problem.** By Holland's schema theorem, the expected count of instances of schema H in the next generation is at least m(H,t) · (f(H)/f̄) · (1 − p<sub>c</sub> δ(H)/(L−1)) · (1 − p<sub>m</sub>)<sup>o</sup>(H), showing short low-order above-average schemata grow rapidly.

**How the definition helps.** Coarse-graining the population onto cylinder sets H isolates the survival probability of fixed bits under single-point crossover (which cuts inside δ(H) with probability δ(H)/(L−1)) and bit-flip mutation directly (our own). The hard work is accounting for schema creation and epistasis across many generations.

**Wikipedia:** [Holland's schema theorem](https://en.wikipedia.org/wiki/Holland%27s_schema_theorem). It says: “The Schema Theorem says that short, low-order schemata with above-average fitness increase exponentially in frequency in successive generations.”

**Sources:**

- Holland, Adaptation in Natural and Artificial Systems (1975)

### Failure links let Aho–Corasick find all dictionary matches in linear time

**Remember:** Linking each trie node to its longest proper suffix in the trie finds all dictionary matches without backtracking.

*True by definition.* Rank \#7086. MSC 68W32 (Algorithms on strings), 68R15. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Build the tree of all prefixes of the dictionary’s nonempty words, with the empty prefix at the root and the nodes for whole words marked. Each nonroot node has a suffix link to the node of its longest proper suffix that is in the tree.

**Problem.** At a text position, let v be the node of the longest prefix in the tree that ends there. The marked nodes on the suffix-link chain from v, including v, are exactly the dictionary words that end at that position.

**How the definition helps.** Following suffix links from a node lists its suffixes that are in the tree, from longest to shortest. Each dictionary word ending at the position is such a suffix of the longest match, so its node is on the chain (our own proof). The marks pick out the words among the nodes of the chain. The remaining work is building the links and tracking the longest match as characters arrive.

**Wikipedia:** [Aho–Corasick algorithm](https://en.wikipedia.org/wiki/Aho%E2%80%93Corasick_algorithm). It says: “There is a blue directed "suffix" arc from each node to the node that is the longest possible strict suffix of it in the graph.”

**Sources:**

- [Alfred V. Aho and Margaret J. Corasick, Efficient String Matching: An Aid to Bibliographic Search (1975)](https://doi.org/10.1145/360825.360855)

### End markers make the Burrows–Wheeler rotation transform invertible

**Remember:** Appending a unique end marker preserves equal-letter order between first and last columns, making BWT invertible.

*Rules out counterexamples.* Rank \#6950. MSC 68W32 (Algorithms on strings), 68R15. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Burrows–Wheeler transform appends a marker that occurs nowhere else, sorts all cyclic rotations of the marked string, and keeps the last column. The unique marker singles out the rotation that is the original string.

**Problem.** The last column of the sorted rotations determines the original string once a unique end marker is appended.

**How the definition helps.** Starting from empty rows, repeatedly prepend the last column and sort, which gives the sorted prefixes of the rotations, one letter longer each round (our own). After one round per character, the row that ends in the marker is the original marked string. Without the marker, abc and bca give the same last column (our own).

**Wikipedia:** [Burrows–Wheeler transform](https://en.wikipedia.org/wiki/Burrows%E2%80%93Wheeler_transform). It says: “all circular permutations of a string have the same Burrows–Wheeler transform.”

**Sources:** none listed.

### Bipartite slot matchings reduce cuckoo-hashing feasibility to Hall's theorem

**Remember:** Modeling allowed cuckoo buckets as a bipartite graph makes key placement exist iff Hall's condition holds.

*Makes the theorem clean to state or prove.* Rank \#8936. MSC 68W05 (Nonnumerical algorithms), 05C85. arXiv cs.DS. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In cuckoo hashing, consider the bipartite graph that joins each key to every slot where it may be stored. A location that holds several keys counts as several slots, and each overflow slot, if overflow storage is allowed, is joined to every key. A placement is a matching in this graph that gives every key its own slot.

**Problem.** A placement exists exactly when every set of keys has at least as many neighboring slots as keys.

**How the definition helps.** A placement is a matching that covers every key, and Hall’s theorem says exactly when such a matching exists. Its condition is that every set of keys has at least as many neighboring slots as keys. This tests whether a placement exists, regardless of how the keys are inserted (our own explanation).

**Paper or page:** [Cuckoo Hashing in Cryptography: Optimal Parameters, Robustness and Applications](https://arxiv.org/abs/2306.11220v1). It says: “the construction failure probability is equal to the probability that there exists a subset of left vertices X such that \|N(X)\| &lt; \|X\|”

**Sources:**

- [Cuckoo Hashing in Cryptography: Optimal Parameters, Robustness and Applications](https://arxiv.org/abs/2306.11220v1)

### Triangle inequality lets metric TSP tours shortcut to a 2-approximation

**Remember:** Requiring edge costs to obey d(u,w) ≤ d(u,v) + d(v,w) lets bypassing repeated MST tour nodes never add cost.

*Rules out counterexamples.* Rank \#8813. MSC 68W25 (Approximation algorithms). arXiv cs.DS. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** In the metric traveling salesman problem, every pair of vertices is joined by an edge whose cost is their distance in a finite metric space. So, by the triangle inequality, going straight from u to w never costs more than going through v.

**Problem.** Any closed walk visiting all vertices can be shortened to a tour that visits each vertex once before returning to its start. The tour costs no more than the walk.

**How the definition helps.** So any repeated visit can be skipped without raising the cost: keep the first visit to each vertex and return to the start. Without the triangle inequality this fails: in a star with three leaves, give center-to-leaf edges cost 1 and leaf-to-leaf edges cost 10 (our own). A walk through the center costs 6, but every tour costs 22.

**Wikipedia:** [Christofides algorithm](https://en.wikipedia.org/wiki/Christofides_algorithm). It says: “Thanks to the triangle inequality, even though the Euler tour might revisit vertices, shortcutting does not increase the weight,”

**Sources:**

- [Nicos Christofides, Worst-Case Analysis of a New Heuristic for the Travelling Salesman Problem (1976, published 2022)](https://doi.org/10.1007/s43069-021-00101-z)

### Byzantine fault models make the 3f + 1 consensus threshold sharp

**Remember:** Letting faulty nodes send conflicting messages proves unauthenticated consensus requires n ≥ 3f + 1 nodes.

*Rules out counterexamples.* Rank \#3586. MSC 68M15 (Reliability, testing and fault tolerance of networks and computer systems), 68M14. arXiv cs.DC, cs.CR. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Byzantine fault models a faulty process that may deviate arbitrarily from its protocol, including crashing, colluding, or sending contradictory messages to different honest observers.

**Problem.** Without unforgeable digital signatures, Byzantine agreement among n processes tolerating f faulty nodes is solvable if and only if n ≥ 3f + 1.

**How the definition helps.** Because a single faulty node among three can present mutually consistent conflicting stories to the two loyal nodes, a 3-node impossibility witness lifts directly to any n ≤ 3f by partitioning into three groups of size at most f (our own). Achieving agreement for n ≥ 3f + 1 takes recursive majority-voting rounds (our own).

**Wikipedia:** [Byzantine fault](https://en.wikipedia.org/wiki/Byzantine_fault). It says: “A Byzantine fault is a condition of a system, particularly a distributed computing system, where a fault occurs such that different symptoms are presented to different observers, including imperfect information on whether a system component has failed.”

**Sources:**

- L. Lamport, R. Shostak, M. Pease, The Byzantine Generals Problem, ACM Trans. Program. Lang. Syst. 4 (1982), 382–401

### Formal CAP definitions turn Brewer's conjecture into a theorem

**Remember:** Defining consistency as linearizability and availability as total response rules out surviving partitions.

*Makes the theorem clean to state or prove.* Rank \#5047. MSC 68M14 (Distributed systems), 68P15. arXiv cs.DC, cs.DB. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Consistency means that completed register operations fit one order that respects real time, and each read returns the latest earlier write, or the initial value. Availability means that every request at a working node gets an answer. Partition tolerance means that both must hold even when all messages between two groups of nodes are lost.

**Problem.** In the Gilbert–Lynch asynchronous register model, no implementation guarantees consistency and availability through every network partition.

**How the definition helps.** A reader cut off from a writer cannot tell whether the write happened, yet it must answer (our own proof). Compare a run with no write to a run where a node in the first group completes a write of a value other than the initial one. A later reader in the second group sees the same messages in both runs, but consistency requires different answers.

**Wikipedia:** [CAP theorem](https://en.wikipedia.org/wiki/CAP_theorem). It says: “In 2002, Seth Gilbert and Nancy Lynch of MIT published a formal proof of Brewer's conjecture, elevating it to a theorem.”

**Sources:**

- [S. Gilbert and N. Lynch, Brewer's conjecture and the feasibility of consistent, available, partition-tolerant web services, ACM SIGACT News 33 (2002) 51–59](https://doi.org/10.1145/564585.564601)

### Linearizability composes one concurrent object at a time

**Remember:** Requiring serial orders to respect real-time finish-before-start lets linearizability compose per object.

*Makes the theorem clean to state or prove.* Rank \#7173. MSC 68M14 (Distributed systems), 68W15. arXiv cs.DC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A history of completed operations is linearizable when they fit in one serial order that gives each object its specified results and respects real time. Respecting real time means that an operation that finishes before another starts comes first.

**Problem.** Consider a finite history of completed operations, each on one object, with one outstanding call per process at most. The history is linearizable exactly when each object’s history is linearizable.

**How the definition helps.** Real time only constrains operations whose intervals do not overlap, so each object’s serial order can be placed inside actual time and merged. Give each operation the latest call time among itself and its predecessors in its object’s order (our own proof). Merge all the orders by these times, and keep each object’s order at ties. Restricting a global order to one object keeps both conditions, which gives the converse.

**Wikipedia:** [Linearizability](https://en.wikipedia.org/wiki/Linearizability). It says: “If an operation op₁ completes (gets a response) before op₂ begins (invokes), then op₁ precedes op₂ in σ.”

**Sources:**

- [Maurice P. Herlihy and Jeannette M. Wing, Linearizability: A Correctness Condition for Concurrent Objects (1990)](https://doi.org/10.1145/78969.78972)

### Unreliable failure detectors pinpoint the minimal synchrony for consensus

**Remember:** Specifying crash oracles by completeness and accuracy pinpoints ◊S as the weakest detector solving consensus.

*Makes the theorem clean to state or prove.* Rank \#10398. MSC 68M14 (Distributed systems), 68W15. arXiv cs.DC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An unreliable failure detector is a distributed oracle providing each process with a list of processes suspected to have crashed, specified abstractly by completeness (crashed nodes are eventually suspected) and accuracy (some correct node is eventually never suspected).

**Problem.** Asynchronous crash-tolerant consensus with a majority of correct processes is solvable with an eventually strong detector ◊S, and any failure detector that solves consensus can emulate ◊S (Chandra–Hadzilacos–Toueg).

**How the definition helps.** Decoupling timing assumptions from protocol logic lets algorithms treat the detector as an abstract predicate, isolating FLP impossibility inside the implementation of the oracle rather than the consensus proof (our own). Proving ◊S is the weakest detector requires simulating an adversary's decision-tree runs to extract an eventual leader (our own).

**Wikipedia:** [Failure detector](https://en.wikipedia.org/wiki/Failure_detector). It says: “Failure detectors were first introduced in 1996 by Chandra and Toueg in their book Unreliable Failure Detectors for Reliable Distributed Systems. The book depicts the failure detector as a tool to improve consensus (the achievement of reliability) and atomic broadcast (the same sequence of messages) in the distributed system.”

**Sources:**

- T. D. Chandra, S. Toueg, Unreliable failure detectors for reliable distributed systems, J. ACM 43 (1996), 225–267

### Parameter-free recursion makes cache-oblivious bounds hold at every level

**Remember:** Omitting cache parameters (M, B) from recursive algorithms makes optimal I/O bounds hold at every cache level.

*Makes the theorem clean to state or prove.* Rank \#8809. MSC 68M01 (General theory of computer systems), 68P05. arXiv cs.DS, cs.AR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A cache-oblivious algorithm operates in the ideal-cache model without knowing the cache capacity M or cache-line size B. Its memory transfers are analyzed against an optimal replacement policy for arbitrary unknown parameters (M, B).

**Problem.** An optimal cache-oblivious algorithm simultaneously achieves asymptotically optimal block transfers between every adjacent pair of levels in an arbitrary multi-level memory hierarchy.

**How the definition helps.** Because the algorithm's instruction sequence does not depend on M or B, proving an optimal transfer bound for a generic two-level cache applies identically to every level (M<sub>i</sub>, B<sub>i</sub>) of a multi-level hierarchy at once (our own). The hard work moves into designing recursive layouts and proving the tall-cache base case (our own).

**Wikipedia:** [Cache-oblivious algorithm](https://en.wikipedia.org/wiki/Cache-oblivious_algorithm). It says: “Thus, a cache-oblivious algorithm is designed to perform well, without modification, on multiple machines with different cache sizes, or for a memory hierarchy with different levels of cache having different sizes.”

**Sources:**

- M. Frigo, C. E. Leiserson, H. Prokop, S. Ramachandran, Cache-oblivious algorithms, FOCS (1999), 285–297

### Wait-free and lock-free progress isolate concurrency from stalled threads

**Remember:** Guaranteeing every thread (wait-free) or some thread (lock-free) finishes in finite steps eliminates deadlocks.

*Rules out counterexamples.* Rank \#7793. MSC 68M14 (Distributed systems), 68Q85. arXiv cs.DC. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A concurrent algorithm is non-blocking if halting or delaying any thread cannot prevent other threads from making progress. It is lock-free when some active operation always finishes in finitely many steps, and wait-free when every active thread finishes its own operation in a bounded number of steps.

**Problem.** Non-blocking implementations are immune to deadlock and priority inversion, and wait-free consensus power partitions atomic primitives into Herlihy's strict consensus hierarchy.

**How the definition helps.** Quantifying progress over arbitrary thread schedules immediately forbids waiting for another thread to release a lock, ruling out deadlock and convoying by definition (our own). Proving which primitives like compare-and-swap can implement wait-free consensus for n threads requires bivalency arguments (our own).

**Wikipedia:** [Non-blocking algorithm](https://en.wikipedia.org/wiki/Non-blocking_algorithm). It says: “A non-blocking algorithm is lock-free if there is guaranteed system-wide progress, and wait-free if there is also guaranteed per-thread progress.”

**Sources:**

- M. Herlihy, Wait-free synchronization, ACM Trans. Program. Lang. Syst. 13 (1991), 124–149

### The Dolev–Yao term algebra turns protocol attacks into formal deduction

**Remember:** Idealizing crypto as a black-box term algebra under an active network attacker makes protocol checking decidable.

*Makes the theorem clean to state or prove.* Rank \#9790. MSC 68M25 (Computer security), 68P25. arXiv cs.CR, cs.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Dolev–Yao adversary model treats messages as abstract symbolic terms built from keys, nonces, and black-box encryption constructors; the attacker controls the entire network (intercepting, replaying, and forging terms) but can decrypt only with the matching key.

**Problem.** Secrecy and authentication flaws in interactive cryptographic protocols become symbolic term-reachability questions that are decidable for a bounded number of sessions.

**How the definition helps.** Replacing probabilistic bit-string attacks by a free term algebra with finitely many deduction rules isolates logical protocol bugs—like man-in-the-middle reflection—from computational hardness proofs (our own). Bridging symbolic security back to computational IND-CPA/CCA soundness requires separate soundness theorems (our own).

**Wikipedia:** [Dolev–Yao model](https://en.wikipedia.org/wiki/Dolev%E2%80%93Yao_model). It says: “The Dolev–Yao model, named after its authors Danny Dolev and Andrew Yao, is a formal model used to prove properties of interactive cryptographic protocols.”

**Sources:**

- D. Dolev, A. C. Yao, On the security of public key protocols, IEEE Trans. Inform. Theory 29 (1983), 198–208

### Self-stabilization guarantees recovery from arbitrary transient faults

**Remember:** Requiring finite convergence from any initial state guarantees automatic recovery from all transient faults.

*True by definition.* Rank \#10290. MSC 68M15 (Reliability, testing and fault tolerance of networks and computer systems), 68M14. arXiv cs.DC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A distributed system is self-stabilizing with respect to a set of legitimate states if, starting from any arbitrary global state, every execution reaches a legitimate state in finitely many steps (convergence) and remains legitimate thereafter (closure).

**Problem.** A self-stabilizing protocol automatically recovers from any finite burst of transient state corruptions, memory glitches, or uncoordinated restarts without external intervention.

**How the definition helps.** Modeling any transient fault simply as resetting the system to an arbitrary initial configuration makes recovery follow immediately from the convergence axiom once faults stop (our own). Designing local transition rules with a strictly decreasing global variant function—and breaking symmetry in rings—is where the proof work goes (our own).

**Wikipedia:** [Self-stabilization](https://en.wikipedia.org/wiki/Self-stabilization). It says: “Given any initial state, a self-stabilizing distributed system will end up in a correct state in a finite number of execution steps.”

**Sources:**

- E. W. Dijkstra, Self-stabilizing systems in spite of distributed control, Commun. ACM 17 (1974), 643–644

### Inverse-power long links make decentralized small-world routing polylogarithmic

**Remember:** Choosing lattice shortcuts with probability ∝ d(u, v)<sup>−r</sup> gives O(log² n) local greedy routing iff r = d.

*Makes the theorem clean to state or prove.* Rank \#11054. MSC 68M11 (Internet topics), 68R10. arXiv cs.SI, cs.DS. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** In Kleinberg's small-world grid model on a d-dimensional lattice, each node connects to its local grid neighbors plus random long-range contacts chosen with probability proportional to lattice distance d(u, v)<sup>−r</sup>. Decentralized greedy routing forwards each message to the neighbor closest to the target using only local coordinates.

**Problem.** Expected greedy delivery time is O(log<sup>2</sup> n) when the clustering exponent equals the grid dimension (r = d), whereas any exponent r ≠ d incurs polynomial Ω(n<sup>c</sup>) expected routing steps.

**How the definition helps.** At the scale-invariant exponent r = d, every concentric distance shell \[2<sup>k</sup>, 2<sup>k+1</sup>) receives equal probability mass Θ(1 / log n), so greedy hops halve remaining distance every O(log n) steps across O(log n) scales (our own). Proving the polynomial lower bound for r ≠ d requires showing shells either miss nearby targets or fail to bridge long gaps (our own).

**Wikipedia:** [Small-world routing](https://en.wikipedia.org/wiki/Small-world_routing). It says: “Networks of this type are peculiar in that relatively short paths exist between any two nodes. Determining these paths, however, can be a difficult problem from the perspective of an individual routing node in the network if no further information is known about the network as a whole.”

**Sources:**

- J. M. Kleinberg, Navigation in a small world, Nature 406 (2000), 845

### Min-plus arrival and service curves linearize multi-hop delay bounds

**Remember:** Bounding traffic and servers by min-plus curves collapses multi-hop delay and backlog into one convolution.

*True by definition.* Rank \#10569. MSC 68M20 (Performance evaluation, queueing, and scheduling in the context of computer systems), 68M12. arXiv cs.NI, cs.PF. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** In deterministic network calculus, a cumulative traffic flow R(t) has arrival curve α if R(t) − R(s) ≤ α(t − s) for all s ≤ t, and a network element offers service curve β if its output satisfies R\*(t) ≥ inf<sub>0 ≤ s ≤ t</sub> (R(s) + β(t − s)), written R\* ≥ R ⊗ β in min-plus convolution.

**Problem.** Concatenating servers with service curves β<sub>1</sub> and β<sub>2</sub> yields a single aggregate server with service curve β<sub>1</sub> ⊗ β<sub>2</sub>, and worst-case backlog and delay equal the maximum vertical and horizontal gaps between α and β.

**How the definition helps.** Because min-plus convolution is associative and monotone, chaining R<sub>2</sub> ≥ R<sub>1</sub> ⊗ β<sub>2</sub> ≥ (R<sub>0</sub> ⊗ β<sub>1</sub>) ⊗ β<sub>2</sub> = R<sub>0</sub> ⊗ (β<sub>1</sub> ⊗ β<sub>2</sub>) collapses an entire multi-hop path into one end-to-end service curve (our own). Computing tight bounds under cross-traffic multiplexing shifts the work to leftover-service derivations (our own).

**Wikipedia:** [Network calculus](https://en.wikipedia.org/wiki/Network_calculus). It says: “Constraint curves can be combined using convolution under min-plus algebra. Network calculus can also be used to express traffic arrival and departure functions as well as service curves.”

**Sources:**

- J.-Y. Le Boudec, P. Thiran, Network Calculus: A Theory of Deterministic Queuing Systems for the Internet (2001)

### Noninterference turns information-flow security into output invariance

**Remember:** Requiring low outputs to be invariant under all high inputs makes secrecy checkable via step-by-step unwinding.

*True by definition.* Rank \#12725. MSC 68M25 (Computer security), 68Q60. arXiv cs.CR, cs.LO. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Partition inputs and outputs into low (public) and high (secret) levels. A system satisfies noninterference if every sequence of low inputs produces the exact same low outputs regardless of what high inputs occur.

**Problem.** A system satisfies noninterference whenever a low-equivalence relation on states is preserved by every low step and invariant under every high step (the Goguen–Meseguer unwinding theorem).

**How the definition helps.** Because noninterference compares executions on all possible secret inputs simultaneously, induction on execution length reduces global trace secrecy to local single-step unwinding conditions (our own).

**Wikipedia:** [Non-interference (security)](https://en.wikipedia.org/wiki/Non-interference_%28security%29). It says: “A computer has the noninterference property if and only if any sequence of low inputs will produce the same low outputs, regardless of what the high level inputs are.”

**Sources:**

- J. A. Goguen and J. Meseguer, Security policies and security models, IEEE Symposium on Security and Privacy (1982), 11–20
- J. A. Goguen and J. Meseguer, Unwinding and inference control, IEEE Symposium on Security and Privacy (1984), 75–86

### Join-semilattice replicas converge regardless of message order

**Remember:** Making replica merge a commutative, associative, idempotent least upper bound guarantees CRDT convergence.

*True by definition.* Rank \#9915. MSC 68M14 (Distributed systems). arXiv cs.DC. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Replica states form a partial order with a least initial state, in which any two states have a least upper bound, called their join. Each local update moves a state upward, and merging two states takes their join.

**Problem.** Replicas that start with the same initial state agree once they incorporate the same set of generated update states. Reordering or repeating those state deliveries does not change the result.

**How the definition helps.** The join of several states is the least state above all of them, and that state does not depend on order or repetition (our own argument). An update at a replica already lies above its previous state, so merging never loses an update. So any delivery order of the same update states gives the same least upper bound.

**Wikipedia:** [Conflict-free replicated data type](https://en.wikipedia.org/wiki/Conflict-free_replicated_data_type). It says: “The merge function should compute the join for any pair of replica states”

**Sources:**

- [Marc Shapiro, Nuno Preguiça, Carlos Baquero, and Marek Zawirski, Conflict-Free Replicated Data Types (2011)](https://doi.org/10.1007/978-3-642-24550-3_29)

### Progress and preservation turn type safety into two inductive lemmas

**Remember:** Splitting 'well-typed programs never get stuck' into progress and preservation yields pure structural induction.

*Makes the theorem clean to state or prove.* Rank \#2561. MSC 68N15 (Theory of programming languages), 03B38, 97P40. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Progress means that every closed, well-typed program is a value or can take a step. Preservation means that every step from a well-typed program yields a program of the same type.

**Problem.** If progress and preservation hold, a closed, well-typed program never reaches a stuck state. The method uses inductive typing arguments and extends to languages with references, exceptions and polymorphism.

**How the definition helps.** Preservation keeps every reachable state well typed by induction on the number of steps (our own). Progress then gives a value or a next step at every reachable state (our own).

**Wikipedia:** [Type safety](https://en.wikipedia.org/wiki/Type_safety). It says: “Computer scientists Andrew K Wright and Matthias Felleisen formulate a definition and proof technique for type safety in languages defined by operational semantics.”

**Sources:**

- [A. K. Wright and M. Felleisen, A syntactic approach to type soundness, Information and Computation 115 (1994) 38–94](https://doi.org/10.1006/inco.1994.1093)

### Monads isolate side effects inside pure equational functional programs

**Remember:** Packaging effects as a type constructor with return, bind, and three monad laws preserves equational reasoning.

*True by definition.* Rank \#3379. MSC 68N18 (Functional programming and lambda calculus), 18C15. arXiv cs.PL, math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A monad in functional programming is a type constructor M with operations return : A → M(A) and bind : M(A) × (A → M(B)) → M(B) satisfying left unit, right unit, and associativity laws.

**Problem.** Impure effects such as state, exceptions, nondeterminism, and I/O can be sequenced uniformly inside a purely functional language while preserving referential transparency and algebraic refactoring laws.

**How the definition helps.** Because return and bind obey the Kleisli category axioms, sequencing effectful steps becomes associative composition of pure functions A → M(B), keeping substitution valid everywhere (our own). Combining multiple distinct effects shifts the work to monad transformers or algebraic effect handlers (our own).

**Wikipedia:** [Monad (functional programming)](https://en.wikipedia.org/wiki/Monad_%28functional_programming%29). It says: “More formally, a monad is a type constructor M equipped with two operations, return : &lt;A&gt;(a : A) -&gt; M(A) which lifts a value into the monadic context, and bind : &lt;A,B&gt;(m<sub>a</sub> : M(A), f : A -&gt; M(B)) -&gt; M(B) which chains monadic computations.”

**Sources:**

- E. Moggi, Notions of computation and monads, Inform. and Comput. 93 (1991), 55–92

### Let-polymorphism keeps Hindley–Milner type inference decidable

**Remember:** Generalizing type variables only at let-bindings keeps principal types computable by first-order unification.

*Rules out counterexamples.* Rank \#6422. MSC 68N15 (Theory of programming languages), 03B38. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** The Hindley–Milner type system makes a name polymorphic, that is, usable at several types, only when a let binds it. The let generalizes the inferred type over the type variables that are not free in the environment. Each use replaces those variables with monotypes, which are types without quantifiers, and a lambda parameter keeps one monotype throughout its scope.

**Problem.** In Hindley–Milner, every typable program without annotations has a principal type, a most general type of which all its other types are instances. Algorithm W finds it.

**How the definition helps.** Monomorphic parameters turn every typing constraint into a first-order unification problem, which has a most general solution whenever it has any solution (our own explanation). Algorithm W solves these constraints with most general unifiers and generalizes only at let, and the Damas–Milner theorem shows the result is principal. For the polymorphic parameters of System F, Wells proved inference undecidable (our own comparison).

**Wikipedia:** [Hindley–Milner type system](https://en.wikipedia.org/wiki/Hindley%E2%80%93Milner_type_system). It says: “the type system to allow only let-bound variable to have polymorphic types, while the parameters in lambda-abstractions must get a monomorphic type, type inference becomes decidable.”

**Sources:**

- [R. Hindley, The principal type-scheme of an object in combinatory logic, Transactions of the AMS 146 (1969) 29–60](https://doi.org/10.2307/1995158)
- [L. Damas and R. Milner, Principal type-schemes for functional programs, POPL 1982](https://doi.org/10.1145/582153.582176)

### Relational parametricity yields free algebraic laws from types alone

**Remember:** Polymorphic functions preserving arbitrary relations between type arguments obey free laws from types alone.

*True by definition.* Rank \#9074. MSC 68N18 (Functional programming and lambda calculus), 68Q55. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A polymorphic function is relationally parametric if, for every relation R between instantiating types A and B, instantiating the function at A and B maps R-related inputs to R-related outputs.

**Problem.** Every well-typed polymorphic function automatically obeys an equational 'free theorem' determined solely by its type (e.g., any f : ∀α. \[α\] → \[α\] commutes with map).

**How the definition helps.** Specializing the relation R to the graph of an arbitrary function g : A → B forces the polymorphic function to commute with g without ever inspecting its code (our own). Reynolds' abstraction theorem proves every System F term is parametric (our own).

**Wikipedia:** [Parametricity](https://en.wikipedia.org/wiki/Parametricity). It says: “In his paper "Theorems for free!", Philip Wadler described an application of parametricity to derive theorems about parametrically polymorphic functions based on their types.”

**Sources:**

- J. C. Reynolds, Types, abstraction and parametric polymorphism, IFIP Congress (1983), 513–523
- P. Wadler, Theorems for free!, FPCA (1989), 347–359

### Substructural types enforce single-use resource safety at compile time

**Remember:** Dropping contraction and weakening lets types enforce unique ownership and forbid use-after-free statically.

*Rules out counterexamples.* Rank \#9798. MSC 68N19 (Other programming paradigms (object-oriented, sequential, concurrent, automatic, etc.)), 68N15. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A substructural type system restricts one or more structural typing rules—such as contraction (duplicating a variable) or weakening (discarding a variable)—so linear values must be used exactly once and affine values at most once.

**Problem.** Well-typed programs in a linear or affine type system are statically guaranteed free of double-frees, use-after-free errors, unclosed handles, and unsynchronized aliasing.

**How the definition helps.** Forbidding contraction ensures a linear resource has only one owner at any program point, so consuming or freeing it removes its variable from scope immediately and makes subsequent use ill-typed (our own). Making this ergonomic in real languages shifts the work to borrowing and lifetime disciplines (our own).

**Wikipedia:** [Substructural type system](https://en.wikipedia.org/wiki/Substructural_type_system). It says: “Substructural type systems are a family of type systems analogous to substructural logics where one or more of the structural rules are absent or only allowed under controlled circumstances. Such systems can constrain access to system resources such as files, locks, and memory by keeping track of changes of state and prohibiting invalid states.”

**Sources:**

- D. Walker, Substructural type systems, in Advanced Topics in Types and Programming Languages, ed. B. C. Pierce (2005), 3–43

### The value restriction keeps polymorphic references type-safe

**Remember:** Restricting let-polymorphism to syntactic values stops mutable references from breaking type safety.

*Rules out counterexamples.* Rank \#11643. MSC 68N15 (Theory of programming languages), 03B38. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** The ML value restriction gives a let-bound name a polymorphic type, one usable at several types, only when the bound expression is a syntactic value. A syntactic value is a variable, a constant, a function, or an immutable constructor applied to values. Allocating a reference cell is an application, so it is not a syntactic value.

**Problem.** ML with mutable references and the value restriction is type safe. With unrestricted let-polymorphism over references, a well-typed program can apply an operation to the wrong type.

**How the definition helps.** Allocating a reference is not a syntactic value, so each reference cell gets one fixed type and cannot hold values of two types. In let c = ref (fn x ⇒ x), storing an integer function fixes the argument type (our own example). Applying the stored function to true is then rejected. Unrestricted generalization would accept both uses of the same cell and break type safety.

**Wikipedia:** [Value restriction](https://en.wikipedia.org/wiki/Value_restriction). It says: “The value restriction prevents reference cells from holding values of different types and preserves type safety.”

**Sources:**

- [A. K. Wright, Simple imperative polymorphism, LISP and Symbolic Computation 8 (1995) 343–355](https://doi.org/10.1007/BF01018828)

### Hoare-triple preservation makes stepwise program refinement transitive

**Remember:** Defining B to refine A iff B satisfies every Hoare triple of A makes stepwise program derivation transitive.

*True by definition.* Rank \#12154. MSC 68N30 (Mathematical aspects of software engineering (specification, verification, metrics, requirements, etc.)), 68Q60. arXiv cs.SE, cs.LO. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** In the refinement calculus, both abstract specifications and executable programs live in one wide-spectrum language; program B refines A (A ⊑ B) if every Hoare triple {P} A {Q} satisfied by A is also satisfied by B (equivalently, wp(A, Q) ⇒ wp(B, Q) for all postconditions Q).

**Problem.** Refinement is a reflexive, transitive preorder preserved by monotone program constructors, so chaining local refinement laws from an abstract specification yields a provably correct executable program.

**How the definition helps.** Defining A ⊑ B universally over all Hoare triples makes transitivity (A ⊑ B ⊑ C ⇒ A ⊑ C) immediate from implication transitivity, letting derivations proceed one local algebraic step at a time (our own). Proving soundness of each concrete refinement law (such as loop introduction) moves into weakest-precondition calculus (our own).

**Wikipedia:** [Refinement calculus](https://en.wikipedia.org/wiki/Refinement_calculus). It says: “Behaviour-preserving in this case means that any Hoare triple satisfied by a program should also be satisfied by any refinement of it, which notion leads directly to specification statements as pre- and postconditions standing, on their own, for any program that could soundly be placed between them.”

**Sources:**

- C. Morgan, Programming from Specifications, 2nd ed. (1994)

### Intrinsically typed terms make type preservation hold by construction

**Remember:** Indexing syntax by context and type turns type preservation into an invariant checked by construction.

*True by definition.* Rank \#9654. MSC 68N15 (Theory of programming languages), 03B38. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Intrinsically typed terms come in families Term(Γ,A), one for each context Γ and type A, built only by the typed term constructors. A reduction step is a relation inside one family Term(Γ,A), so each rule must produce a step between two terms of that family.

**Problem.** Every reduction step preserves the type of the term.

**How the definition helps.** A step relates two terms of the same family, so it cannot change their type (our own explanation). The work moves to the rule for function application, which needs a substitution that returns a term of the stated type. Relating these typed steps to steps on untyped terms needs a separate theorem (our own).

**nLab:** [intrinsic and extrinsic views of typing](https://ncatlab.org/nlab/show/intrinsic+and+extrinsic+views+of+typing). It says: “Like the syntactician's parts of speech, as a way of defining the grammar of well-formed expressions.”

**Sources:**

- [Philip Wadler, Wen Kokke and Jeremy G. Siek, Programming Language Foundations in Agda, DeBruijn chapter](https://plfa.github.io/DeBruijn/#reduction)

### Defunctionalization compiles higher-order functions into one apply switch

**Remember:** Tagging the finitely many lambdas in a program turns every higher-order call into a first-order apply dispatch.

*True by definition.* Rank \#11948. MSC 68N20 (Theory of compilers and interpreters), 68N18. arXiv cs.PL. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Defunctionalization replaces every function abstraction in a whole program with a data constructor tagged by a unique identifier storing its free variables, and replaces every function application with a call to a single first-order apply dispatcher.

**Problem.** Any higher-order functional program can be systematically transformed into an equivalent first-order program while preserving evaluation semantics.

**How the definition helps.** Because a static program contains only finitely many lambda expressions, enumerating them as a finite tagged union immediately captures all runtime closures in first-order data (our own). Preserving polymorphism or modular compilation shifts the work to generalized algebraic data types or closure conversion (our own).

**Wikipedia:** [Defunctionalization](https://en.wikipedia.org/wiki/Defunctionalization). It says: “Reynolds' observation was that a given program contains only finitely many function abstractions, so that each can be assigned and replaced by a unique identifier. Every function application within the program is then replaced by a call to the apply function with the function identifier as the first argument.”

**Sources:**

- J. C. Reynolds, Definitional interpreters for higher-order programming languages, ACM Annual Conf. (1972), 717–740

### Continuation-passing form equates call-by-name and call-by-value

**Remember:** Passing an explicit continuation for the rest of the program makes evaluation order explicit and invariant.

*True by definition.* Rank \#8664. MSC 68N18 (Functional programming and lambda calculus), 68Q55. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A term is in restricted continuation-passing form when every application has a variable or a lambda abstraction as its argument, never a compound expression. Each function passes its result to a continuation instead of returning it.

**Problem.** On closed lambda terms in restricted continuation-passing form, call-by-name and call-by-value evaluation take the same steps. Call-by-value evaluates each argument before the call, and call-by-name passes the argument unevaluated.

**How the definition helps.** At each evaluation step, the argument is a lambda abstraction because the term is closed and neither strategy reduces under abstractions (our own). Both strategies therefore perform the same substitution. Substituting that closed value preserves the argument restriction, so the reasoning repeats.

**nLab:** [continuation-passing style](https://ncatlab.org/nlab/show/continuation-passing+style). It says: “Whenever a procedure in "direct style" would return a value (v), the corresponding procedure in CPS instead invokes the continuation with that value (k(v)).”

**Wikipedia:** [Continuation-passing style](https://en.wikipedia.org/wiki/Continuation-passing_style). It says: “every argument in a function call must be either a variable or a lambda expression (not a more complex expression).”

**Sources:**

- [G. D. Plotkin, Call-by-name, call-by-value and the λ-calculus, Theoretical Computer Science 1 (1975)](https://doi.org/10.1016/0304-3975(75)90017-1)

### Lax monoidal applicative functors automatically close under composition

**Remember:** Defining applicative functors by a unit and product pairing makes their composites applicative directly.

*True by definition.* Rank \#10504. MSC 68N18 (Functional programming and lambda calculus), 18M05. arXiv cs.PL, math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An applicative functor F on sets is a functor from sets to sets with a unit element in F(1) and a natural pairing F(A) × F(B) → F(A × B). The pairing obeys left unit, right unit and associativity laws, up to the canonical product identifications.

**Problem.** The composite of two applicative functors on sets is applicative.

**How the definition helps.** Pair the outer layers with F’s pairing, then apply F to G’s pairing inside (our own construction). The unit is F applied to G’s unit map 1 → G(1), evaluated at F’s unit. Naturality and the laws of both functors give the laws of the composite.

**nLab:** [applicative functor](https://ncatlab.org/nlab/show/applicative+functor). It says: “Unlike monads, applicative functors are closed under composition.”

**Sources:**

- [Conor McBride and Ross Paterson, Applicative Programming with Effects](https://www.staff.city.ac.uk/~ross/papers/Applicative.html)

### The least Herbrand model tests all consequences of Horn clauses

**Remember:** Intersecting all Herbrand models yields one canonical model whose ground facts equal all logical consequences.

*True by definition.* Rank \#9827. MSC 68N17 (Logic programming), 03B70, 03C05. arXiv cs.LO, math.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A definite Horn clause says that a conjunction of atoms implies one atom. Over a signature with a constant and no built-in equality, a Herbrand model has the ground (variable-free) terms as elements, with functions forming terms. The least Herbrand model of a set of definite Horn clauses is the set of ground atoms true in every Herbrand model of the clauses.

**Problem.** A ground atom follows from a set of definite Horn clauses exactly when it holds in their least Herbrand model.

**How the definition helps.** An atom lies in the least Herbrand model exactly when it holds in every Herbrand model, so the theorem reduces to two lemmas (our own). The intersection is itself a model, because each clause has one conclusion. Any model yields a Herbrand model with the same true ground atoms, because the clauses are universal sentences.

**Wikipedia:** [Horn clause](https://en.wikipedia.org/wiki/Horn_clause). It says: “An atomic formula A is logically implied by D if and only if A is true in M.”

**Sources:**

- [M. H. van Emden and R. A. Kowalski, The Semantics of Predicate Logic as a Programming Language (1976)](https://doi.org/10.1145/321978.321991)

### Simulation defines zero-knowledge proofs without leaking the witness

**Remember:** Matching the verifier's transcript with a witness-free simulator formalizes zero leakage and proves composition.

*Makes the theorem clean to state or prove.* Rank \#2676. MSC 68P25 (Data encryption (aspects in computer science)), 68Q10. arXiv cs.CR, cs.CC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An interactive proof (P, V) is zero-knowledge if, for every efficient verifier V̂, there is an efficient simulator S given only the statement x (and no witness) whose output distribution is indistinguishable from V̂'s view when interacting with P.

**Problem.** Because anything the verifier could compute after the interaction could already be computed alone by running the simulator, the proof reveals zero information beyond truth and composes sequentially.

**How the definition helps.** Replacing the vague claim 'learns nothing' with existence of a witness-free simulator turns secrecy into a clean indistinguishability test (our own). Chaining simulators one round at a time makes sequential composition immediate (our own).

**Wikipedia:** [Zero-knowledge proof](https://en.wikipedia.org/wiki/Zero-knowledge_proof). It says: “Zero-knowledge: if the statement is true, then no verifier learns anything other than the fact that the statement is true. In other words, just knowing the statement (not the secret) is sufficient to imagine a scenario showing that the prover knows the secret.”

**Sources:**

- S. Goldwasser, S. Micali, C. Rackoff, The knowledge complexity of interactive proof systems, SIAM J. Comput. 18(1) (1989), 186–208
- O. Goldreich, Foundations of Cryptography, Vol. 1 (2001)

### Probability-ratio privacy composes and resists post-processing

**Remember:** Bounding Pr\[M(D)∈S\] ≤ exp(ε)Pr\[M(D′)∈S\] makes independent releases add ε and post-processing preserve ε.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#4074. MSC 68P27 (Privacy of data). arXiv cs.CR, stat.ME. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A randomized mechanism M is ε-differentially private if one person’s record changes the chance of any output event by at most a factor exp(ε). Precisely, Pr\[M(D) ∈ S\] ≤ exp(ε) Pr\[M(D′) ∈ S\] for every measurable event S and all databases D, D′ that differ in one person’s record.

**Problem.** Any t queries that are each ε-differentially private and use independent randomness are together tε-differentially private. Any processing of an ε-differentially private output stays ε-differentially private.

**How the definition helps.** Independent releases multiply the probability bounds, giving exp(ε)ᵗ = exp(tε) for their joint distribution (our own proof). Processing the output tests an event through its preimage. For randomized processing, averaging over independent processing randomness preserves the same bound.

**Wikipedia:** [Differential privacy](https://en.wikipedia.org/wiki/Differential_privacy). It says: “The property of composition permits modular construction and analysis of differentially private mechanisms”

**Sources:**

- [Dwork, C.; McSherry, F.; Nissim, K.; Smith, A. (2006). Calibrating noise to sensitivity in private data analysis. Theory of Cryptography (TCC 2006), LNCS 3876, 265–284.](https://doi.org/10.1007/11681878_14)

### Locality-sensitive hashing turns high-dimensional search into bucket lookup

**Remember:** Hashing close points to collide with probability p₁ &gt; p₂ solves approximate nearest neighbor in O(n<sup>ρ</sup>) time.

*True by definition.* Rank \#7870. MSC 68P20 (Information storage and retrieval of data), 68P10. arXiv cs.DS, cs.IR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A hash family is (r, c r, p<sub>1</sub>, p<sub>2</sub>)-locality-sensitive if any two points within distance r collide with probability at least p<sub>1</sub>, while points farther than c r collide with probability at most p<sub>2</sub> &lt; p<sub>1</sub>.

**Problem.** Amplifying an LSH family with k-way conjunctions and L independent tables answers c-approximate nearest-neighbor queries in sublinear O(d n<sup>ρ</sup>) time where ρ = log(1/p<sub>1</sub>) / log(1/p<sub>2</sub>) &lt; 1.

**How the definition helps.** Because p<sub>1</sub> &gt; p<sub>2</sub> creates a strict collision-probability gap, concatenating k = log<sub>1/p<sub>2</sub></sub>(n) hashes cuts expected distant collisions to O(1) while repeating L = n<sup>ρ</sup> tables keeps near-neighbor hit probability constant (our own). Constructing tight LSH families for ℓ<sub>1</sub>, ℓ<sub>2</sub>, and angular distances is where the geometric work goes (our own).

**Wikipedia:** [Locality-sensitive hashing](https://en.wikipedia.org/wiki/Locality-sensitive_hashing). It says: “locality-sensitive hashing (LSH) is a fuzzy hashing technique that hashes similar input items into the same "buckets" with high probability. The number of buckets is much smaller than the universe of possible input items.”

**Sources:**

- P. Indyk, R. Motwani, Approximate nearest neighbors: towards removing the curse of dimensionality, STOC (1998), 604–613

### The cell-probe model yields unconditional data-structure lower bounds

**Remember:** Making CPU work free and charging only memory reads isolates information bottlenecks for unconditional bounds.

*Makes the theorem clean to state or prove.* Rank \#10732. MSC 68P01 (General topics in the theory of data), 68Q17. arXiv cs.DS, cs.CC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** In Yao's cell-probe model, a data structure is stored in memory words of w bits; an algorithm answering queries or performing updates pays unit cost per memory cell read or written while all internal computation is completely free.

**Problem.** Unconditional lower bounds—such as Ω(log n / log log n) per operation for dynamic prefix sums and Ω(α(n)) for union-find—hold against every possible RAM algorithm regardless of instruction set.

**How the definition helps.** Throwing away computational cost removes algorithmic cleverness from the analysis and leaves only the information-theoretic flow of w-bit cells between updates and queries, enabling chronogram and communication-complexity proofs (our own). Designing hard update-query distributions that force high information transfer is where the proof work goes (our own).

**Wikipedia:** [Cell-probe model](https://en.wikipedia.org/wiki/Cell-probe_model). It says: “In computer science, the cell-probe model is a model of computation similar to the random-access machine, except that all operations are free except memory access. This model is useful for proving lower bounds of algorithms for data structure problems.”

**Sources:**

- A. C.-C. Yao, Should tables be sorted?, J. ACM 28 (1981), 615–628

### Succinct Z + o(Z) space matches information limits without decompression

**Remember:** Measuring space against the optimum Z = ⌈log₂ \|C\|⌉ defines Z + o(Z) structures answering queries in place.

*Makes the theorem clean to state or prove.* Rank \#8978. MSC 68P01 (General topics in the theory of data), 68P05. arXiv cs.DS. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For a combinatorial family of size \|C\| whose information-theoretic minimum encoding uses Z = ⌈log₂ \|C\|⌉ bits, a data structure is succinct if it uses Z + o(Z) bits while still supporting direct query operations without decompressing.

**Problem.** Bitvectors, ordered trees, and planar graphs can all be stored in Z + o(Z) bits while supporting constant-time rank, select, and navigational queries.

**How the definition helps.** Allowing an explicit o(Z) redundancy budget makes room for tiny two-level directory tables of precomputed block counts on top of the optimal Z-bit encoding, turning global queries into O(1) table lookups (our own). Carefully packing sub-logarithmic lookup tables so directory space stays o(Z) is where the engineering sits (our own).

**Wikipedia:** [Succinct data structure](https://en.wikipedia.org/wiki/Succinct_data_structure). It says: “Suppose that Z is the information-theoretical optimal number of bits needed to store some data. A representation of this data is called: implicit if it takes Z+O(1) bits of space, succinct if it takes Z+o(Z) bits of space, and compact if it takes O(Z) bits of space.”

**Sources:**

- G. Jacobson, Space-efficient static trees and graphs, FOCS (1989), 549–554

### Fractional cascading searches k sorted lists in O(log n + k) time

**Remember:** Copying every second key backward with bridge pointers turns k binary searches into one search plus k hops.

*True by definition.* Rank \#10712. MSC 68P10 (Searching and sorting). arXiv cs.DS. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Fractional cascading augments each sorted list, from the last list backward, with every second entry of the next augmented list. Each entry links to the first value at least as large as its own, both in its original list and in the next augmented list. A link points to an end position if no such value exists.

**Problem.** With n entries across k nonempty sorted lists, this structure uses O(n) space. It finds the first entry at least as large as a query in every list in O(log n + k) time.

**How the definition helps.** Only every second entry is copied, so the link into the next augmented list lands at most one position past the answer there (our own). One binary search in the first list, then one link and one check per list, gives O(log n + k) time. Copies make up at most half of all augmented entries, so the total size is at most 2n.

**Wikipedia:** [Fractional cascading](https://en.wikipedia.org/wiki/Fractional_cascading). It says: “each earlier list Mᵢ is formed by merging Lᵢ with every second item from Mᵢ₊₁.”

**Sources:**

- [Bernard Chazelle and Leonidas J. Guibas, Fractional Cascading: I. A Data Structuring Technique (1986)](https://doi.org/10.1007/BF01840440)

### Ciphertext integrity lifts CPA secrecy to chosen-ciphertext security

**Remember:** Combining IND-CPA secrecy with unforgeable ciphertexts turns decryption oracles useless, giving IND-CCA security.

*Rules out counterexamples.* Rank \#9020. MSC 68P25 (Data encryption (aspects in computer science)), 94A60. arXiv cs.CR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A cipher has ciphertext integrity if an efficient attacker who may request encryptions can produce a new valid ciphertext only with negligible probability. Valid means that decryption accepts it, and new means that encryption never returned that exact ciphertext. Negligible means below every inverse polynomial in the security parameter, for large parameters.

**Problem.** Suppose a secret-key cipher has ciphertext integrity and hides which of two chosen equal-length messages a challenge ciphertext encrypts, even with access to encryption. Then it still hides that choice from an attacker who may also request decryptions of any ciphertext except the challenge.

**How the definition helps.** With integrity, a decryption query almost surely returns a rejection or a message the attacker itself had encrypted, so decryption adds nothing (our own proof). A simulator answers from its record of encryptions and rejects everything else, and it errs only on a successful forgery. Guessing which of polynomially many queries is the first forgery turns any noticeable error into a forgery, so privacy carries over.

**Wikipedia:** [Authenticated encryption](https://en.wikipedia.org/wiki/Authenticated_encryption). It says: “Katz and Yung investigated the notion under the name "unforgeable encryption" and proved it implies security against chosen ciphertext attacks.”

**Sources:**

- [Mihir Bellare and Chanathip Namprempre, Authenticated Encryption: Relations among Notions and Analysis of the Generic Composition Paradigm](https://doi.org/10.1007/s00145-008-9026-x)

### Local spot-checking of proofs (PCP) turns NP into hardness of approximation

**Remember:** Checking NP proofs with O(1) random queries makes NP = PCP\[O(log n), O(1)\] yield MAX-3SAT inapproximability.

*Makes the theorem clean to state or prove.* Rank \#2147. MSC 68Q10 (Modes of computation (nondeterministic, parallel, interactive, probabilistic, etc.)), 68Q17. arXiv cs.CC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A language lies in PCP\[r(n), q(n)\] if a polynomial-time verifier using O(r(n)) random bits and querying O(q(n)) bits of a proof accepts every yes-instance for some proof with probability 1 and rejects every no-instance with probability ≥ 1/2.

**Problem.** Every NP language has a proof verifiable with O(log n) random bits and O(1) bit queries (NP = PCP\[O(log n), O(1)\]), which directly implies constant-factor NP-hardness of approximating MAX-3SAT.

**How the definition helps.** Each of the poly(n) random strings defines a constant-arity local constraint on proof bits, so a PCP verifier IS a gap-CSP instance where yes-instances satisfy all constraints and no-instances miss a constant fraction (our own). The hard work moves into proving the PCP theorem itself (our own).

**Wikipedia:** [Probabilistically checkable proof](https://en.wikipedia.org/wiki/Probabilistically_checkable_proof). It says: “The class PCP\[r(n), q(n)\] refers to the set of decision problems that have probabilistically checkable proofs that can be verified in polynomial time using at most r(n) random bits and by reading at most q(n) bits of the proof.”

**Sources:**

- S. Arora, C. Lund, R. Motwani, M. Sudan, M. Szegedy, Proof verification and the hardness of approximation problems, JACM 45(3) (1998), 501–555
- I. Dinur, The PCP theorem by gap amplification, JACM 54(3) (2007), Article 12

### Finite VC dimension characterizes distribution-free PAC learning

**Remember:** Bounding the largest shattered sample size characterizes uniform convergence and distribution-free learnability.

*Makes the theorem clean to state or prove.* Rank \#2858. MSC 68Q32 (Computational learning theory), 68T05. arXiv cs.LG, cs.CC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A concept class is PAC learnable if one learner reaches error at most ε, except with probability δ, for every distribution and target. The learner must use a number of independent labeled examples that is polynomial in 1/ε and 1/δ. The VC dimension is the supremum of the sizes of the finite sets that the class shatters, that is, labels in every possible way.

**Problem.** Under mild measurability conditions, a concept class C is PAC learnable exactly when its VC dimension is finite (Blumer, Ehrenfeucht, Haussler and Warmuth).

**How the definition helps.** On a shattered set the labels of unseen points can vary freely, so distributions on ever larger shattered sets defeat any fixed sample size (our own explanation). At finite dimension, the Sauer–Shelah lemma bounds the labelings of a sample by a polynomial. The VC uniform convergence theorem then gives a polynomial sample bound for any consistent learner.

**Wikipedia:** [Probably approximately correct learning](https://en.wikipedia.org/wiki/Probably_approximately_correct_learning), [Vapnik–Chervonenkis dimension](https://en.wikipedia.org/wiki/Vapnik%E2%80%93Chervonenkis_dimension). It says: “Thus, the sample-complexity is a linear function of the VC dimension of the hypothesis space.”

**Sources:**

- [A. Blumer, A. Ehrenfeucht, D. Haussler and M. K. Warmuth, Learnability and the Vapnik–Chervonenkis dimension, Journal of the ACM 36 (1989) 929–965](https://doi.org/10.1145/76359.76371)

### Interactive randomized verification boosts proof power from NP to PSPACE

**Remember:** Trading random challenges between a poly verifier and unbounded prover boosts NP all the way to IP = PSPACE.

*Makes the theorem clean to state or prove.* Rank \#2073. MSC 68Q10 (Modes of computation (nondeterministic, parallel, interactive, probabilistic, etc.)), 68Q15. arXiv cs.CC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An interactive proof system (IP) lets a randomized polynomial-time verifier exchange polynomially many messages with an unbounded prover, accepting true inputs with probability ≥ 2/3 and false inputs with probability ≤ 1/3.

**Problem.** The class IP of languages with polynomial-round interactive proofs equals PSPACE (Shamir's theorem).

**How the definition helps.** Allowing bounded soundness error and interactive challenges lets the verifier check low-degree polynomial identities via random evaluation points instead of reading exponential tables (our own). Arithmetizing quantified Boolean formulas then turns every PSPACE problem into a sum-check protocol (our own).

**Wikipedia:** [Interactive proof system](https://en.wikipedia.org/wiki/Interactive_proof_system). It says: “In 1992, Adi Shamir revealed in one of the central results of complexity theory that IP equals PSPACE, the class of problems solvable by an ordinary deterministic Turing machine in polynomial space.”

**Sources:**

- S. Goldwasser, S. Micali, C. Rackoff, The knowledge complexity of interactive proof systems, SIAM J. Comput. 18(1) (1989), 186–208
- A. Shamir, IP = PSPACE, JACM 39(4) (1992), 869–877

### A universal machine makes Kolmogorov complexity machine-independent

**Remember:** Defining C(x) via a universal interpreter changes shortest description lengths by at most an additive constant.

*Makes the theorem clean to state or prove.* Rank \#1514. MSC 68Q30 (Algorithmic information theory (Kolmogorov complexity, etc.)). arXiv cs.IT, cs.CC. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The complexity Cₗ(x) of a string x on a description machine L is the least length of an input on which L outputs x. It is infinite if no such input exists. A universal interpreter U accepts each machine’s fixed self-delimiting code followed by its input and simulates that machine.

**Problem.** For every description machine L, a universal interpreter U admits a constant c with Cᵤ(x) ≤ Cₗ(x) + c for every string x. Thus the complexities for two universal interpreters differ by at most a constant.

**How the definition helps.** Prefix a shortest L-description of x with the fixed interpreter code for L (our own proof). The resulting U-description is longer by only the length of that code. Applying this argument in both directions compares any two such universal interpreters.

**Wikipedia:** [Kolmogorov complexity](https://en.wikipedia.org/wiki/Kolmogorov_complexity). It says: “By default, all equations hold only up to an additive constant.”

**Sources:**

- [Solomonoff, R. J. (1964). A formal theory of inductive inference. Part I. Information and Control 7(1), 1–22.](https://doi.org/10.1016/S0019-9958(64)90223-2)

### Combinatorial rectangles turn communication protocols into matrix partitions

**Remember:** Every k-bit protocol transcript defines a monochromatic rectangle M × N, bounding bits below by log₂(rank).

*True by definition.* Rank \#2693. MSC 68Q11 (Communication complexity, information complexity), 68Q17. arXiv cs.CC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A subset R ⊆ X × Y is a combinatorial rectangle if R = M × N for subsets M ⊆ X and N ⊆ Y; it is f-monochromatic if f is constant on R.

**Problem.** Any deterministic protocol exchanging at most k bits partitions X × Y into at most 2<sup>k</sup> monochromatic rectangles, forcing communication complexity D(f) ≥ log₂ rank(M<sub>f</sub>).

**How the definition helps.** Each bit sent by Alice splits the current rectangle horizontally and each bit from Bob splits it vertically, so by induction every transcript induces a rectangle (our own). Each monochromatic 1-rectangle has matrix rank 1, so subadditivity of rank immediately bounds 2<sup>k</sup> ≥ rank(M<sub>f</sub>) (our own).

**Wikipedia:** [Communication complexity](https://en.wikipedia.org/wiki/Communication_complexity). It says: “More formally, a set R⊆X×Y is called a (combinatorial) rectangle if whenever (x1,y1)∈R and (x2,y2)∈R then (x1,y2)∈R. Equivalently, R is a combinatorial rectangle if it can be expressed as R=M×N for some M⊆X and N⊆Y.”

**Sources:**

- A. C.-C. Yao, Some complexity questions related to distributive computing, STOC (1979), 209–213
- E. Kushilevitz and N. Nisan, Communication Complexity, Cambridge University Press (1997)

### Smoothed complexity explains why the simplex method is fast in practice

**Remember:** Taking the worst input's expected time under small random noise averages away brittle worst-case spikes.

*Makes the theorem clean to state or prove.* Rank \#3407. MSC 68Q25 (Analysis of algorithms and problem complexity), 90C60, 90C05. arXiv cs.CC, math.OC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The smoothed complexity of an algorithm is its worst expected running time over slightly perturbed inputs. For each normalized input of a given size, add random noise from a fixed distribution and average the running time over the noise. Then take the worst input.

**Problem.** Under Spielman and Teng’s normalized Gaussian perturbation model, their shadow vertex simplex algorithm has polynomial smoothed complexity. Many common pivot rules take exponentially many steps in the worst case.

**How the definition helps.** The definition averages separately around each possible input, so a rare slow perturbation contributes only in proportion to its probability (our own). Spielman and Teng’s smoothed simplex theorem bounds those averages uniformly by a polynomial in input size and inverse noise scale.

**Wikipedia:** [Smoothed analysis](https://en.wikipedia.org/wiki/Smoothed_analysis). It says: “Smoothed analysis is a hybrid of worst-case and average-case analyses that inherits advantages of both.”

**Sources:**

- [D. A. Spielman and S.-H. Teng, Smoothed analysis of algorithms: why the simplex algorithm usually takes polynomial time, STOC 2001](https://doi.org/10.1145/380752.380813)

### Bisimilarity as the largest bisimulation gives proof by coinduction

**Remember:** Defining bisimilarity as the union of all bisimulations proves behavioral equality via one witness relation.

*True by definition.* Rank \#4170. MSC 68Q85 (Models and methods for concurrent and distributed computing (process algebras, bisimulation, transition nets, etc.)), 03B45. arXiv cs.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A relation R on labelled states is a bisimulation if states p and q related by R always match each other’s steps. That is, each step of p or q has a same-label step of the other, and R relates p’s target to q’s target. Two states are bisimilar if some bisimulation relates them.

**Problem.** Bisimilarity is the largest bisimulation, and it is an equivalence relation. So to prove two states bisimilar, it is enough to give one bisimulation that relates them.

**How the definition helps.** Bisimilarity is the union of all bisimulations, and a union of bisimulations is again one, so it is the largest. Identity, converse and composition preserve the matching condition, which gives reflexivity, symmetry and transitivity (our own argument).

**Wikipedia:** [Bisimulation](https://en.wikipedia.org/wiki/Bisimulation). It says: “Since it is the union of all bisimulations, it is the unique largest bisimulation.”

**Sources:**

- [D. Park, Concurrency and automata on infinite sequences, in Theoretical Computer Science, LNCS 104, Springer 1981, 167–183](https://doi.org/10.1007/BFb0017309)

### Yao's minimax principle turns randomized lower bounds into deterministic ones

**Remember:** Viewing randomized algorithms as mixtures of deterministic ones equates randomized and average lower bounds.

*True by definition.* Rank \#4824. MSC 68Q11 (Communication complexity, information complexity), 68Q17, 68W20. arXiv cs.CC, cs.DS. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a finite problem, a randomized algorithm is modeled as a probability distribution over deterministic algorithms, and its worst-case expected cost is compared with the optimal average cost of a deterministic algorithm over a hard input distribution.

**Problem.** The minimum worst-case expected cost of any randomized algorithm equals the maximum over input distributions of the minimum expected cost of a deterministic algorithm (Yao's principle).

**How the definition helps.** Viewing deterministic algorithms and inputs as pure strategies of a finite two-player zero-sum game makes the equality an immediate corollary of von Neumann's minimax theorem, letting lower-bound proofs fix one hard input distribution and analyze only deterministic algorithms (our own). Constructing an input distribution hard for every deterministic algorithm is where the lower-bound ingenuity goes (our own).

**Wikipedia:** [Yao's principle](https://en.wikipedia.org/wiki/Yao%27s_principle). It says: “Yao's principle is often used to prove limitations on the performance of randomized algorithms, by finding a probability distribution on inputs that is difficult for deterministic algorithms, and inferring that randomized algorithms have the same limitation on their worst case performance.”

**Sources:**

- A. C.-C. Yao, Probabilistic computations: toward a unified measure of complexity, FOCS (1977), 222–227

### Separating conjunction makes the frame rule sound for pointer programs

**Remember:** Splitting heaps into disjoint parts via P ∗ R guarantees commands touching P leave any disjoint invariant R intact.

*Makes the theorem clean to state or prove.* Rank \#4916. MSC 68Q60 (Specification and verification (program logics, model checking, etc.)), 03B47. arXiv cs.LO, cs.PL. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A heap satisfies the separating conjunction P ∗ R if it splits into two disjoint heaps, one satisfying P and the other satisfying R. A valid partial-correctness triple {P} C {Q} requires safe execution from every P-state and a Q-state after every terminating execution.

**Problem.** For local commands, if {P} C {Q} holds and C modifies no free variable of R, then {P ∗ R} C {Q ∗ R} holds. This frame rule reuses a proof in a larger heap.

**How the definition helps.** Locality lets a safe execution on the P-heap extend to the larger heap while preserving the disjoint R-heap. The side condition preserves the variable values on which R depends. After termination the two heaps thus satisfy Q ∗ R (our own explanation).

**Wikipedia:** [Separation logic](https://en.wikipedia.org/wiki/Separation_logic). It says: “It says that a program that executes safely in a small state (satisfying P), can also execute in any bigger state (satisfying P ∗ R) and that its execution will not affect the additional part of the state”

**Sources:**

- [J. C. Reynolds, Separation logic: a logic for shared mutable data structures, LICS 2002](https://doi.org/10.1109/LICS.2002.1029817)

### Bounded two-sided error makes BPP invariant under error amplification

**Remember:** Capping two-sided error at 1/3 lets majority voting over poly runs shrink error exponentially inside BPP.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#3271. MSC 68Q15 (Complexity classes (hierarchies, relations among complexity classes, etc.)), 68Q10. arXiv cs.CC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** BPP is the class of decision problems that a polynomial-time machine flipping fair coins solves with error probability at most 1/3 on every input. So on every input the correct answer has a fixed advantage over a fair guess.

**Problem.** Any constant error bound strictly between 0 and 1/2 in place of 1/3 defines the same class BPP.

**How the definition helps.** Independent repetitions turn a fixed advantage over guessing into exponentially small majority error by the Chernoff bound (our own proof). Any positive constant target error therefore takes only a constant number of repetitions, preserving polynomial time.

**Wikipedia:** [BPP (complexity)](https://en.wikipedia.org/wiki/BPP_%28complexity%29). It says: “the choice of 1/3 in the definition is arbitrary.”

**Sources:**

- [Gill, J. (1977). Computational complexity of probabilistic Turing machines. SIAM Journal on Computing 6(4), 675–695.](https://doi.org/10.1137/0206049)

### Counting accepting paths defines \#P and makes the permanent complete

**Remember:** Defining \#P as the count of accepting NP computation paths turns counting perfect matchings into a complete pillar.

*Makes the theorem clean to state or prove.* Rank \#5646. MSC 68Q15 (Complexity classes (hierarchies, relations among complexity classes, etc.)), 68Q17. arXiv cs.CC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The function class \#P consists of all functions f(x) that equal the number of accepting computation paths of a polynomial-time nondeterministic Turing machine on input x.

**Problem.** Computing the permanent of a 0–1 matrix (equivalently counting bipartite perfect matchings) is \#P-complete, even though deciding whether a matching exists lies in P (Valiant's theorem).

**How the definition helps.** Replacing existence of a witness with the count of witnesses captures combinatorial enumeration cleanly inside one machine model (our own). Parsimonious reductions preserve path counts, and Toda's theorem even shows P<sup>\#P</sup> contains the entire polynomial hierarchy (our own).

**Wikipedia:** [♯P](https://en.wikipedia.org/wiki/%E2%99%AFP). It says: “More formally, \#P is the class of function problems of the form "compute f(x)", where f is the number of accepting paths of a nondeterministic Turing machine running in polynomial time.”

**Sources:**

- L. G. Valiant, The complexity of computing the permanent, Theor. Comput. Sci. 8(2) (1979), 189–201
- S. Arora and B. Barak, Computational Complexity: A Modern Approach (2009)

### Fixed-parameter tractability isolates combinatorial explosion in one parameter

**Remember:** Separating f(k)·n<sup>O(1)</sup> runtimes from n<sup>f(k)</sup> splits tractable k-vertex cover from W-hard k-dominating set.

*Makes the theorem clean to state or prove.* Rank \#3542. MSC 68Q27 (Parameterized complexity, tractability and kernelization), 68Q15. arXiv cs.CC, cs.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A parameterized problem with instance size n and parameter k is fixed-parameter tractable (FPT) if it is solvable in time f(k)·n<sup>c</sup> for some computable function f and constant c independent of k, as opposed to slicewise polynomial time n<sup>f(k)</sup> (XP).

**Problem.** NP-complete problems split sharply under parameterization: k-vertex cover lies in FPT (O(2<sup>k</sup> n)), whereas k-clique and k-dominating set are W\[1\]- and W\[2\]-complete and unlikely to admit f(k)·n<sup>O(1)</sup> algorithms.

**How the definition helps.** Decoupling the exponent of n from the parameter k captures when small structural parameters (like solution size or treewidth) yield fast exact algorithms, while FPT reductions transfer hardness across the W-hierarchy (our own). Designing bounded search trees, color-coding, or treewidth DP is where concrete FPT algorithms live (our own).

**Wikipedia:** [Parameterized complexity](https://en.wikipedia.org/wiki/Parameterized_complexity). It says: “In computer science, parameterized complexity is a branch of computational complexity theory that focuses on classifying computational problems according to their inherent difficulty with respect to multiple parameters of the input or output.”

**Sources:**

- R. G. Downey, M. R. Fellows, Parameterized Complexity (1999)

### Uniform bounded-error quantum circuits make BQP closed and inside PSPACE

**Remember:** Defining BQP via uniform poly-size quantum circuits with ≤ 1/3 error makes BQP amplify, compose, and lie in PSPACE.

*Makes the theorem clean to state or prove.* Rank \#3238. MSC 68Q12 (Quantum algorithms and complexity in the theory of computing), 81P68. arXiv quant-ph, cs.CC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A language lies in BQP if a polynomial-time uniform family of polynomial-size quantum circuits accepts every yes-instance with probability ≥ 2/3 and rejects every no-instance with probability ≥ 2/3.

**Problem.** BQP is independent of the error bound 1/3, closed under quantum subroutine calls (BQP<sup>BQP</sup> = BQP), and contained in PSPACE.

**How the definition helps.** Majority voting over independent runs amplifies error exponentially by Chernoff bounds, and uncomputing garbage qubits lets amplified BQP subroutines compose cleanly (our own). Summing gate amplitudes recursively along Feynman paths computes acceptance probabilities using only polynomial space (our own).

**Wikipedia:** [BQP](https://en.wikipedia.org/wiki/BQP). It says: “Similarly to other "bounded error" probabilistic classes, the choice of 1/3 in the definition is arbitrary. We can run the algorithm a constant number of times and take a majority vote to achieve any desired probability of correctness less than 1, using the Chernoff bound.”

**Sources:**

- E. Bernstein and U. Vazirani, Quantum complexity theory, SIAM J. Comput. 26(5) (1997), 1411–1473
- M. A. Nielsen and I. L. Chuang, Quantum Computation and Quantum Information (2000)

### Amplitude amplification turns any p-success quantum subroutine into O(1/√p)

**Remember:** Composing two subspace reflections rotates amplitude by 2 arcsin(√p), boosting p-success routines in O(1/√p) calls.

*True by definition.* Rank \#4430. MSC 68Q12 (Quantum algorithms and complexity in the theory of computing), 81P68. arXiv quant-ph, cs.CC. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Given a quantum algorithm A preparing a state with good-subspace success probability p = sin² θ, amplitude amplification repeatedly applies the unitary operator Q = −A S<sub>0</sub> A<sup>−1</sup> S\_χ, reflecting across the good subspace and the initial state.

**Problem.** Amplitude amplification boosts success probability from p to Θ(1) using only O(1/√p) invocations of A and A<sup>−1</sup>, yielding a quadratic speedup over the Θ(1/p) classical repetitions (Brassard–Høyer–Mosca–Tapp).

**How the definition helps.** The two reflections preserve the two-dimensional plane spanned by the good and bad projections of A\|0⟩ and rotate within it by angle 2θ per step, so ≈ π / (4θ) = O(1/√p) steps rotate the state onto the good axis immediately (our own). Handling unknown p without overshooting uses exponentially growing trial counts (our own).

**Wikipedia:** [Amplitude amplification](https://en.wikipedia.org/wiki/Amplitude_amplification). It says: “Amplitude amplification is a technique in quantum computing that generalizes the idea behind Grover's search algorithm, and gives rise to a family of quantum algorithms. ... In a quantum computer, amplitude amplification can be used to obtain a quadratic speedup over several classical algorithms.”

**Sources:**

- G. Brassard, P. Høyer, M. Mosca, A. Tapp, Quantum amplitude amplification and estimation, Contemp. Math. 305 (2002), 53–74

### Blum's two axioms prove Speedup and Gap theorems machine-independently

**Remember:** Requiring only halting agreement and decidable cost bounds makes Speedup and Gap theorems hold for all models.

*Makes the theorem clean to state or prove.* Rank \#4538. MSC 68Q01 (General topics in the theory of computing), 68Q15, 03D15. arXiv cs.CC, cs.LO. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Blum complexity measure assigns each Turing-machine index i a partial cost function Φ<sub>i</sub> satisfying two axioms: Φ<sub>i</sub>(x) halts if and only if program i halts on x, and the predicate Φ<sub>i</sub>(x) ≤ k is decidable for all i, x, k.

**Problem.** Every complexity measure obeying Blum's axioms—including time and space on any model—exhibits arbitrary computable speedup (Blum's speedup theorem) and arbitrarily wide empty complexity gaps (Borodin's gap theorem).

**How the definition helps.** Stripping away tape geometry and instruction details leaves just the two recursion-theoretic properties needed to simulate and diagonalize bounded runs uniformly across indices (our own). Constructing the actual diagonalized functions with no optimal program requires intricate priority cancellation (our own).

**Wikipedia:** [Blum axioms](https://en.wikipedia.org/wiki/Blum_axioms). It says: “Importantly, Blum's speedup theorem and the gap theorem hold for any complexity measure satisfying these axioms. The most well-known measures satisfying these axioms are those of time (i.e., running time) and space (i.e., memory usage).”

**Sources:**

- M. Blum, A machine-independent theory of the complexity of recursive functions, J. ACM 14 (1967), 322–336

### Strong NP-hardness rules out fully polynomial approximation schemes

**Remember:** Staying NP-hard with polynomially bounded numbers makes any FPTAS solve exact optima in polynomial time.

*Makes the theorem clean to state or prove.* Rank \#5132. MSC 68Q17 (Computational difficulty of problems (lower bounds, completeness, difficulty of approximation, etc.)), 68W25. arXiv cs.CC, cs.DS. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A numerical optimization problem is strongly NP-hard if it stays NP-hard when every input number is at most a fixed polynomial in the input length.

**Problem.** A strongly NP-hard optimization problem with nonnegative integer objective bounded by a polynomial has no fully polynomial-time approximation scheme unless P = NP. Such a scheme finds a solution within factor 1 + ε in time polynomial in the input length and 1/ε.

**How the definition helps.** Integer objective values let sufficiently fine approximation recover an exact optimum (our own proof). For objective bound B ≥ 1, take ε = 1/(2B), making the additive error less than one. A fully polynomial scheme would then solve the NP-hard bounded instances in polynomial time.

**Wikipedia:** [Strong NP-completeness](https://en.wikipedia.org/wiki/Strong_NP-completeness). It says: “any strongly NP-hard optimization problem with a polynomially bounded objective function cannot have a fully polynomial-time approximation scheme (or FPTAS) unless P = NP.”

**Sources:**

- [Garey, M. R.; Johnson, D. S. (1978). "Strong" NP-completeness results: motivation, examples, and implications. Journal of the ACM 25(3), 499–508.](https://doi.org/10.1145/322077.322090)

### Time-constructible bounds make the time hierarchy theorem true

**Remember:** Computing f(n) in O(f(n)) steps lets a diagonalizing simulator clock itself and strictly separate time classes.

*Rules out counterexamples.* Rank \#8474. MSC 68Q15 (Complexity classes (hierarchies, relations among complexity classes, etc.)), 68Q04, 03D15. arXiv cs.CC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A function f is time-constructible if a machine can compute it within the time it names. Precisely, some deterministic Turing machine computes f(n) in binary from n in unary in O(f(n)) steps.

**Problem.** For time-constructible f with f(n) ≥ n, DTIME(o(f(n)/log f(n))) is strictly contained in DTIME(f(n)). DTIME(t(n)) consists of problems decidable in deterministic time O(t(n)).

**How the definition helps.** The diagonal machine first computes f(n) and uses it as a clock to stop its simulation in time (our own explanation). Without constructibility, the gap theorem gives bounds T for which even T² adds no new problems. For f = T², the hierarchy conclusion then fails.

**Wikipedia:** [Constructible function](https://en.wikipedia.org/wiki/Constructible_function), [Gap theorem](https://en.wikipedia.org/wiki/Gap_theorem). It says: “To formulate them precisely, it is necessary to have a precise definition for a natural function f for which the theorem is true.”

**Sources:**

- [Hartmanis, J.; Stearns, R. E. (1965). On the computational complexity of algorithms. Transactions of the AMS 117, 285–306.](https://doi.org/10.1090/S0002-9947-1965-0170805-7)
- [Borodin, A. (1972). Computational complexity and the existence of complexity gaps. Journal of the ACM 19(1), 158–174.](https://doi.org/10.1145/321679.321691)

### Alternating machines put the polynomial hierarchy inside PSPACE

**Remember:** Viewing PH levels as alternating existential/universal states lets depth-first tree evaluation decide PH in PSPACE.

*True by definition.* Rank \#4602. MSC 68Q15 (Complexity classes (hierarchies, relations among complexity classes, etc.)), 68Q10. arXiv cs.CC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** An alternating machine has existential states, which accept if some successor accepts, and universal states, which accept if every successor accepts. Level k of the polynomial hierarchy contains the problems such machines decide in polynomial time with at most k − 1 switches per path. Here k ≥ 1, a switch is a change between existential and universal states, and the first state type picks the Σ or Π class.

**Problem.** Every level of the polynomial hierarchy lies in PSPACE, the class of decision problems solvable with polynomial memory.

**How the definition helps.** Each level is alternating polynomial time with a bound on switches, so it lies inside AP, alternating polynomial time with no bound. The theorem AP = PSPACE then gives the inclusion. This alternating description agrees with the usual oracle definition of the hierarchy (our own).

**Wikipedia:** [Polynomial hierarchy](https://en.wikipedia.org/wiki/Polynomial_hierarchy). It says: “so that we only require that our alternating Turing machine runs in polynomial time, then we have the definition of the class AP, which is equal to PSPACE.”

**Sources:**

- [A. K. Chandra, D. C. Kozen, L. J. Stockmeyer, Alternation, Journal of the ACM 28 (1981)](https://doi.org/10.1145/322234.322243)

### Kernelization characterizes fixed-parameter tractability by preprocessing

**Remember:** A decidable parameterized problem is FPT iff poly-time preprocessing shrinks every instance to size g(k).

*Makes the theorem clean to state or prove.* Rank \#8620. MSC 68Q27 (Parameterized complexity, tractability and kernelization), 68W05. arXiv cs.DS, cs.CC. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A parameterized problem with parameter k is fixed-parameter tractable (FPT) if it is solvable in f(k)·n<sup>O</sup>(1) time. A kernelization is a polynomial-time algorithm reducing any instance (x, k) to an equivalent instance (x′, k′) of size at most g(k).

**Problem.** A decidable parameterized problem is fixed-parameter tractable if and only if it admits a kernelization.

**How the definition helps.** Given a kernel of size g(k), brute-forcing the kernel after polynomial preprocessing runs in FPT time (our own). Conversely, if an f(k)·n<sup>c</sup> FPT algorithm exists, running it for n<sup>(c+1)</sup> steps either solves the instance when n ≥ f(k) or leaves n &lt; f(k), which is already a kernel (our own).

**Wikipedia:** [Kernelization](https://en.wikipedia.org/wiki/Kernelization). It says: “Indeed, every problem that can be solved by a fixed-parameter tractable algorithm can be solved by a kernelization algorithm of this type.”

**Sources:**

- R. G. Downey and M. R. Fellows, Parameterized Complexity (1999)
- M. Cygan et al., Parameterized Algorithms (2015)

### MSO₂ logic runs in linear time on graphs of bounded treewidth

**Remember:** Quantifying over vertex and edge sets compiles into finite tree automata on a tree decomposition (Courcelle).

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#6931. MSC 68Q19 (Descriptive complexity and finite models), 05C83. arXiv cs.DS, cs.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An MSO₂ graph sentence is a first-order sentence that may also quantify over sets of vertices and sets of edges. It uses incidence, equality and set membership. A property is MSO₂-definable if one such sentence holds exactly on the graphs with that property.

**Problem.** For each fixed k, every MSO₂-definable graph property can be decided in linear time on graphs of treewidth at most k (Courcelle's theorem). Treewidth measures how close a graph is to a tree.

**How the definition helps.** Courcelle’s theorem turns one fixed sentence into a finite tree automaton that runs over a tree decomposition of width at most k. For a fixed sentence and k the automaton is fixed, so running it takes linear time. Bodlaender’s algorithm finds such a decomposition in linear time (our own).

**Paper or page:** [Quantum-Inspired Perfect Matching under Vertex-Color Constraints](https://arxiv.org/abs/2209.13063). It says: “Let f be a formula in extended MSO. Then there is an algorithm which, on every graphs with n vertices and treewidth tw, decides whether f holds in G in O(F(\|f\|, tw)·n), for some computable function F.”

**Sources:**

- [Quantum-Inspired Perfect Matching under Vertex-Color Constraints, arXiv:2209.13063 (2022)](https://arxiv.org/abs/2209.13063)
- [Bruno Courcelle, The monadic second-order logic of graphs. I. Recognizable sets of finite graphs, Information and Computation (1990)](https://doi.org/10.1016/0890-5401(90)90043-h)

### Constant-depth AC⁰ circuits collapse under random restrictions to exclude parity

**Remember:** Bounding circuit depth to O(1) with alternating gates lets random restrictions collapse circuits, excluding parity.

*Rules out counterexamples.* Rank \#5659. MSC 68Q06 (Networks and circuits as models of computation; circuit complexity), 68Q17. arXiv cs.CC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The circuit class AC⁰ consists of polynomial-size families of Boolean circuits of constant depth O(1) built from alternating layers of unbounded-fanin AND and OR gates, with negations pushed to the input literals.

**Problem.** The parity function cannot be computed by any AC⁰ circuit family, and in fact requires exponential size 2<sup>{Ω</sup>(n<sup>1/(d−1)</sup>)} at depth d (Furst–Saxe–Sipser; Håstad).

**How the definition helps.** Because the circuit has only O(1) alternating layers, each round of Håstad's switching lemma applies a random restriction that converts a bottom DNF/CNF layer into its dual and merges adjacent same-type gates, reducing depth by one until a constant function remains while parity stays nonconstant (our own). Proving the switching lemma's exponential tail bound is where the combinatorics lies (our own).

**Wikipedia:** [AC0](https://en.wikipedia.org/wiki/AC0). It says: “AC0 (alternating circuit) is a complexity class used in circuit complexity. It is the smallest class in the AC hierarchy, and consists of all families of circuits of depth O(1) and polynomial size, with unlimited-fanin AND gates and OR gates (we allow NOT gates only at the inputs).”

**Sources:**

- J. Håstad, Almost optimal lower bounds for small depth circuits, STOC (1986), 6–20

### Bounded alternating quantifiers prove polynomial hierarchy collapse

**Remember:** Defining Σ<sub>k</sub> and Π<sub>k</sub> by k alternating bounded quantifier blocks collapses the hierarchy once Σ<sub>k</sub> = Π<sub>k</sub>.

*True by definition.* Rank \#6163. MSC 68Q15 (Complexity classes (hierarchies, relations among complexity classes, etc.)). arXiv cs.CC. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A language lies in Σₖ if membership has a polynomial-time predicate preceded by k alternating blocks of quantifiers over polynomially bounded strings, starting existentially. For Πₖ the first block is universal.

**Problem.** If Σₖ = Πₖ for some k ≥ 1, then Σⱼ = Πⱼ = Σₖ for every level j ≥ k of the polynomial hierarchy.

**How the definition helps.** Two adjacent existential blocks merge into one by pairing their witnesses (our own proof). A Σₖ₊₁ test is an existential block before a Πₖ test. By hypothesis that Πₖ test is a Σₖ test, whose first block merges with the outer block. So Σₖ₊₁ = Σₖ, complements give Πₖ₊₁ = Πₖ, and induction covers every higher level.

**Wikipedia:** [Polynomial hierarchy](https://en.wikipedia.org/wiki/Polynomial_hierarchy). It says: “If any Σₖᴾ = Σₖ₊₁ᴾ, or if any Σₖᴾ = Πₖᴾ, then the hierarchy collapses to level k: for all i &gt; k, Σᵢᴾ = Σₖᴾ.”

**Sources:** none listed.

### Initial F-algebras give algebraic data types induction and unique folds

**Remember:** Defining an algebraic data type as an initial F-algebra gives unique structural folds and induction straight away.

*True by definition.* Rank \#8074. MSC 68Q65 (Abstract data types; algebraic specification), 18C20, 08A70. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For an endofunctor F encoding a data type's constructors, an F-algebra is a carrier X with a map F(X) → X; an initial F-algebra is an initial object in this category, possessing a unique F-algebra homomorphism to every other F-algebra.

**Problem.** Every algebraic data type defined as an initial F-algebra automatically supports unique structural recursion (catamorphisms/folds) and structural induction, with no junk values and no unintended identifications.

**How the definition helps.** Initiality literally states that defining an algebra structure on any target type Y produces a unique fold map out of the data type, and any subalgebra closed under constructors must equal the whole carrier by uniqueness (our own). Showing a given functor F actually admits an initial algebra relies on Lambek's lemma and ω-cocontinuity (our own).

**Wikipedia:** [Initial algebra](https://en.wikipedia.org/wiki/Initial_algebra). It says: “In mathematics, an initial algebra is an initial object in the category of F-algebras for a given endofunctor F. This initiality provides a general framework for induction and recursion.”

**Sources:**

- J. A. Goguen, J. W. Thatcher, E. G. Wagner, An initial algebra approach to the specification, correctness, and implementation of abstract data types, Current Trends in Programming Methodology IV (1978), 80–149

### Confluence guarantees uniqueness of normal forms

**Remember:** Requiring diverging rewrite paths to reconverge makes any two convertible normal forms syntactically equal.

*True by definition.* Rank \#7930. MSC 68Q42 (Grammars and rewriting systems), 03B40. arXiv cs.LO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Two terms are convertible if a finite chain of forward or backward rewrite steps connects them. The Church–Rosser property requires every convertible pair to reach a common term by zero or more forward steps. A normal form admits no forward step.

**Problem.** Distinct normal forms cannot be convertible in a Church–Rosser system. In lambda calculus this separates the functions λx y. x and λx y. y, even after allowing renaming of bound variables.

**How the definition helps.** Two convertible normal forms would have to reach a common term, but a normal form reaches only itself, so they are equal (our own). In lambda calculus the real work is proving that beta reduction, which applies a function to its input, is confluent (our own). Confluence then gives the Church–Rosser property by induction on a chain of forward and backward steps (our own).

**Wikipedia:** [Confluence (abstract rewriting)](https://en.wikipedia.org/wiki/Confluence_%28abstract_rewriting%29). It says: “In a Church–Rosser system, an object has at most one normal form”

**Sources:**

- [A. Church, J. B. Rosser, Some properties of conversion, Transactions of the American Mathematical Society 39 (1936)](https://doi.org/10.1090/s0002-9947-1936-1501858-0)

### Aperiodic syntactic monoids decide whether a regular language is star-free

**Remember:** A regular language is star-free iff its minimal automaton's transition monoid satisfies x<sup>n</sup> = x<sup>(n+1)</sup>.

*True by definition. Confidence: medium.* Rank \#6200. MSC 68Q70 (Algebraic theory of languages and automata), 20M35. arXiv cs.FL. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A finite monoid is aperiodic if powers settle without cycling: some n gives xⁿ = xⁿ⁺¹ for every element x. The syntactic monoid of a regular language is the finite monoid of state maps that words induce on its minimal deterministic automaton.

**Problem.** Given a finite automaton, one can decide whether its language has a star-free expression, one built from letters by union, concatenation and complement without star.

**How the definition helps.** By Schützenberger’s theorem, a language is star-free exactly when its syntactic monoid is aperiodic, so it suffices to test aperiodicity. Minimize the automaton and generate the monoid of state maps from its letters (our own procedure). For a monoid of size n, test xⁿ = xⁿ⁺¹ for each x, since by then every power sequence has entered its cycle.

**Wikipedia:** [Star-free language](https://en.wikipedia.org/wiki/Star-free_language), [Syntactic monoid](https://en.wikipedia.org/wiki/Syntactic_monoid). It says: “Marcel-Paul Schützenberger characterized star-free languages as those with aperiodic syntactic monoids.”

**Sources:**

- [M.-P. Schützenberger, On finite monoids having only trivial subgroups, Information and Control 8 (1965)](https://doi.org/10.1016/s0019-9958(65)90108-7)

### Weakest liberal preconditions give Hoare logic relative completeness

**Remember:** Defining wlp(S, R) as the largest set safe for R builds the exact loop invariants needed for completeness.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#7424. MSC 68Q60 (Specification and verification (program logics, model checking, etc.)), 03B70. arXiv cs.LO, cs.PL. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A partial-correctness Hoare triple {P} S {R} says that from a state satisfying P, if S stops, it stops in a state satisfying R. The weakest liberal precondition of S and R holds exactly in the states from which S runs forever or stops in a state satisfying R.

**Problem.** For a standard while language, assume the assertion language can express every weakest liberal precondition. Then Hoare logic proves all true partial-correctness triples if it may use all true assertions in the underlying arithmetic.

**How the definition helps.** The weakest liberal precondition supplies every missing middle assertion and loop invariant in Cook’s relative completeness proof (our own explanation). For a sequence, use the second command’s weakest liberal precondition in the middle; for a loop, use the whole loop’s weakest liberal precondition as invariant. Structural induction proves each weakest triple, and the consequence rule gives every true triple.

**Wikipedia:** [Predicate transformer semantics](https://en.wikipedia.org/wiki/Predicate_transformer_semantics). It says: “wlp(S, R), which yields the weakest condition under which S either does not terminate or establishes R.”

**Sources:**

- [S. A. Cook, Soundness and completeness of an axiom system for program verification, SIAM Journal on Computing 7 (1978)](https://doi.org/10.1137/0207005)

### Every trace property splits into safety intersected with liveness

**Remember:** Defining safety as closed and liveness as dense factors every trace property into safety ∩ liveness.

*Makes the theorem clean to state or prove.* Rank \#11275. MSC 68Q60 (Specification and verification (program logics, model checking, etc.)), 68Q85. arXiv cs.LO, cs.DC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A property is a set of infinite executions, that is, sequences of program states. It is a safety property if every execution that violates it has a finite prefix that no continuation can repair. It is a liveness property if every finite prefix can be extended to an execution that has the property.

**Problem.** Every property is the intersection of a safety property and a liveness property (Alpern and Schneider).

**How the definition helps.** Given a property P, let S be the set of executions whose every finite prefix extends into P. An execution outside S has a prefix that cannot extend into P, so S is a safety property (our own proof). Let L be P together with all executions outside S. Each prefix extends into P or only into executions outside S, so L is a liveness property, and S ∩ L = P.

**Wikipedia:** [Safety and liveness properties](https://en.wikipedia.org/wiki/Safety_and_liveness_properties). It says: “Alpern and Schneider gives the formal definition for liveness, accompanied by a proof that all properties can be constructed using safety properties and liveness properties.”

**Sources:**

- [B. Alpern and F. B. Schneider, Defining liveness, Information Processing Letters 21 (1985) 181–185](https://doi.org/10.1016/0020-0190(85)90056-0)

### Widening operators force abstract interpretation to terminate

**Remember:** Defining ∇ to upper-bound iterates and stabilize every ascending chain guarantees termination on infinite lattices.

*True by definition.* Rank \#7056. MSC 68Q60 (Specification and verification (program logics, model checking, etc.)), 06B35. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** On a complete lattice with bottom ⊥, a widening ∇ jumps upward fast enough to stop: x ∇ y lies above both x and y. For every increasing sequence yₙ, the sequence x₀ = ⊥, xₙ₊₁ = xₙ ∇ yₙ must eventually be constant.

**Problem.** For a monotone lattice endomap f, the iteration x₀ = ⊥, xₙ₊₁ = xₙ ∇ f(xₙ) stabilizes even in the presence of infinite increasing chains. Its final value bounds the least fixed point of f from above.

**How the definition helps.** Each iterate bounds its predecessor, so monotonicity makes f(xₙ) increasing and the widening condition gives stabilization (our own argument). At the stable value x, the upper-bound condition gives f(x) ≤ x. Knaster–Tarski places the least fixed point below every such x.

**Wikipedia:** [Abstract interpretation](https://en.wikipedia.org/wiki/Abstract_interpretation). It says: “For any ascending sequence (y′ₙ)ₙ≥₀, the sequence defined by x′₀ := ⊥ and x′ₙ₊₁ := x′ₙ ∇ y′ₙ is ultimately stationary.”

**Sources:**

- [P. Cousot and R. Cousot, Abstract interpretation: a unified lattice model for static analysis of programs by construction or approximation of fixpoints, POPL 1977](https://doi.org/10.1145/512950.512973)

### Muller acceptance lets deterministic automata recognize all ω-regular sets

**Remember:** Accepting runs by the exact set of infinitely visited states lets deterministic automata capture ω-regularity.

*Makes the theorem clean to state or prove.* Rank \#6483. MSC 68Q45 (Formal languages and automata), 68Q70. arXiv cs.FL, cs.LO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Muller automaton accepts a run exactly when the set of states visited infinitely often is one of a given family of state sets. A Büchi automaton asks only that this set meet a given set of accepting states.

**Problem.** Every ω-regular language, that is, every language of a Büchi automaton, is recognized by a deterministic Muller automaton (McNaughton's theorem).

**How the definition helps.** A Muller family can name exactly which sets of states may recur, which a deterministic Büchi condition cannot (our own explanation). For words with finitely many ones, a two-state automaton remembering the last letter accepts exactly when only the zero state recurs; no deterministic Büchi automaton recognizes this language. McNaughton’s theorem supplies the determinization for every Büchi language.

**Wikipedia:** [Büchi automaton](https://en.wikipedia.org/wiki/B%C3%BCchi_automaton). It says: “But, McNaughton's Theorem and Safra's construction provide algorithms that can translate a Büchi automaton into a deterministic Muller automaton or deterministic Rabin automaton.”

**Sources:**

- [R. McNaughton, Testing and generating infinite sequences by a finite automaton, Information and Control 9 (1966) 521–530](https://doi.org/10.1016/S0019-9958(66)80013-X)

### Cartesian-closed exponentials validate β-reduction by universal property

**Remember:** Interpreting function types as exponentials makes applying a curried abstraction match substitution directly.

*True by definition.* Rank \#6167. MSC 68Q55 (Semantics in the theory of computing), 18C50. arXiv cs.LO, cs.PL. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** An exponential Yˣ is an object of maps from X to Y with an evaluation map ev: Yˣ × X → Y. Each f: Z × X → Y equals ev ∘ (g × idₓ) for exactly one g: Z → Yˣ. This g is the curried form of f, and lambda abstraction denotes it.

**Problem.** In this semantics, applying a lambda abstraction to an argument has the same meaning as substituting the argument into its body.

**How the definition helps.** The evaluation equation recovers the body’s meaning from its curried map. Composing with the argument’s meaning supplies the value for the bound variable. The substitution lemma identifies that composite with the substituted body’s meaning (our own explanation).

**nLab:** [cartesian closed category](https://ncatlab.org/nlab/show/cartesian+closed+category). It says: “the universal property of Yˣ may be phrased thus: given any ψ: Z × X → Y, there exists a unique map”

**Sources:** none listed.

### k-independent hashing achieves provable concentration from tiny random seeds

**Remember:** Requiring only k-tuple hash independence matches k-th moment bounds of full randomness using O(k log n) bits.

*True by definition.* Rank \#11171. MSC 68Q87 (Probability in computer science (algorithm analysis, random structures, phase transitions, etc.)), 68W20. arXiv cs.DS, cs.CC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A family of hash functions is k-independent (k-wise independent) if choosing a random function from the family makes the hash values of any k distinct keys mutually independent and uniform.

**Problem.** Randomized algorithms and hash tables needing only k-th moment bounds (such as pairwise Chebyshev variance or O(log n)-wise Chernoff concentration) retain their guarantees over polynomial-size explicit families like degree-(k − 1) finite-field polynomials.

**How the definition helps.** Expanding the k-th central moment of a sum of indicator variables involves expectations of products of at most k variables at a time, so k-independence makes those expectations identical to full mutual independence (our own). Constructing fast O(1)-evaluation families like tabulation hashing moves into specialized combinatorics (our own).

**Wikipedia:** [K-independent hashing](https://en.wikipedia.org/wiki/K-independent_hashing). It says: “a family of hash functions is said to be k-independent, k-wise independent if selecting a function at random from the family guarantees that the hash codes of any designated k keys are independent random variables”

**Sources:**

- M. N. Wegman, J. L. Carter, New hash functions and their use in authentication and set equality, J. Comput. System Sci. 22 (1981), 265–279

### Blum–Shub–Smale machines lift NP-completeness cleanly to real computation

**Remember:** Giving registers exact reals and unit rational steps defines P\_ℝ and NP\_ℝ with quartic root-finding NP\_ℝ-complete.

*Makes the theorem clean to state or prove.* Rank \#9586. MSC 68Q09 (Other nonclassical models of computation), 68Q15. arXiv cs.CC, math.LO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Blum–Shub–Smale (BSS) machine is a register machine over ℝ whose registers store arbitrary real numbers and whose elementary instructions evaluate rational functions and branch on sign tests x ≥ 0 in unit time.

**Problem.** Over the reals, the classes P\_ℝ and NP\_ℝ admit a natural analogue of Cook–Levin: deciding whether a system of degree-4 real polynomial equations has a real root is NP\_ℝ-complete.

**How the definition helps.** Because every finite BSS computation path is defined by polynomial equations and inequalities in the input and witness reals, encoding a polynomial-time verifier's trace directly yields a real quartic system (our own). Lowering the degree to 4 uses auxiliary variables to break higher-degree terms into quadratic steps (our own).

**Wikipedia:** [Blum–Shub–Smale machine](https://en.wikipedia.org/wiki/Blum%E2%80%93Shub%E2%80%93Smale_machine). It says: “Essentially, a BSS machine is a random-access machine with registers that can store arbitrary real numbers and that can compute rational functions over reals in a single time step.”

**Sources:**

- L. Blum, M. Shub, S. Smale, On a theory of computation and complexity over the real numbers, Bull. AMS 21 (1989), 1–46

### Testing in all contexts makes contextual equivalence a congruence

**Remember:** Equating terms that yield equal outcomes in every closing program context makes substitutivity hold by definition.

*True by definition.* Rank \#11141. MSC 68Q55 (Semantics in the theory of computing), 68N15. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A context is a program with one hole. Two terms of the same type are contextually equivalent if every well-typed context that closes both at an observable type gives identical observations for both.

**Problem.** If two terms are contextually equivalent, then so are their results in any well-typed context.

**How the definition helps.** Any closing observation context around the two larger terms composes with their shared inner context to give a closing context for the original terms. Contextual equivalence gives equal observations in that composite context (our own proof).

**Wikipedia:** [Observational equivalence](https://en.wikipedia.org/wiki/Observational_equivalence). It says: “in all contexts C\[...\] where C\[M\] is a valid term, it is the case that C\[N\] is also a valid term with the same value.”

**Sources:** none listed.

### Brzozowski derivatives build finite automata directly from regexes

**Remember:** Stepping a regular expression by suffix derivatives yields finitely many states recognizing its exact language.

*True by definition.* Rank \#11241. MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The derivative of a language L by a word u is the set of suffixes v that complete u to a word uv of L. The derivative automaton starts at L and moves from each language to its derivative by the next letter. Its states are the reachable languages, and it accepts exactly at states containing the empty word.

**Problem.** The derivative automaton of a regular expression is finite and accepts exactly the language of the expression.

**How the definition helps.** After reading u, the state contains the empty word exactly when u belongs to L. For finiteness, take a finite deterministic automaton for the expression using Kleene’s theorem (our own argument). Each derivative is the continuation language of one reachable state, so there are only finitely many.

**Wikipedia:** [Brzozowski derivative](https://en.wikipedia.org/wiki/Brzozowski_derivative). It says: “A string u is a member of the string set denoted by a generalized regular expression R if and only if ε is a member of the string set denoted by the derivative u⁻¹R.”

**Sources:**

- [J. A. Brzozowski, Derivatives of regular expressions, Journal of the ACM 11 (1964)](https://doi.org/10.1145/321239.321249)

### Visibly pushdown alphabets keep pushdown languages closed under intersection

**Remember:** Splitting symbols into calls, returns, and internals synchronizes stacks so products preserve intersection.

*Rules out counterexamples.* Rank \#11116. MSC 68Q45 (Formal languages and automata). arXiv cs.FL. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A visibly pushdown alphabet splits letters into calls, returns and internal letters. A visibly pushdown automaton pushes one symbol on every call and pops one on every return, unless the stack is empty. It leaves the stack unchanged on every internal letter, so the input alone decides each stack move.

**Problem.** Two visibly pushdown languages over the same split alphabet have a visibly pushdown intersection. General context-free languages need not have a context-free intersection.

**How the definition helps.** Over a shared split alphabet, both machines push and pop at the same letters. So one stack of symbol pairs and one pair of control states run them together. Without this, the context-free languages of words aⁱbʲcᵏ with i = j and with j = k intersect in the words with i = j = k (our own counterexample). That intersection is not context-free.

**Wikipedia:** [Nested word](https://en.wikipedia.org/wiki/Nested_word). It says: “For the intersection operation, one can construct a VPA M simulating two given VPAs M₁ and M₂ by a simple product construction”

**Sources:**

- [R. Alur, P. Madhusudan, Visibly pushdown languages, STOC 2004](https://doi.org/10.1145/1007352.1007390)

### Log-space reductions keep P-completeness from becoming trivial

**Remember:** Restricting reductions to O(log n) space (closed under composition) prevents reductions from solving P themselves.

*Rules out counterexamples.* Rank \#6528. MSC 68Q17 (Computational difficulty of problems (lower bounds, completeness, difficulty of approximation, etc.)), 68Q15. arXiv cs.CC. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A log-space reduction from a problem A to a problem B is a function f computable in logarithmic space. It satisfies x ∈ A exactly when f(x) ∈ B. A problem B in P is P-complete under log-space reductions if every problem in P has a log-space reduction to B.

**Problem.** Under log-space reductions, the circuit value problem is P-complete, so a fast parallel algorithm for it would give NC = P. Under polynomial-time reductions, every problem in P other than the empty language and the language of all strings would be P-complete.

**How the definition helps.** A polynomial-time reduction could solve the source problem itself and output a fixed yes-instance or no-instance (our own comparison). Every nontrivial problem would then be complete, and log space does not give this power for free. Ladner showed that the circuit value problem is complete under log-space reductions. These reductions run in uniform NC, so an NC algorithm for circuit value would put all of P in NC.

**Wikipedia:** [P-complete](https://en.wikipedia.org/wiki/P-complete), [Polynomial-time reduction](https://en.wikipedia.org/wiki/Polynomial-time_reduction). It says: “polynomial-time reductions cannot be used to define complete languages: if they were used in this way, every nontrivial problem in P would be complete.”

**Sources:**

- [R. E. Ladner, The circuit value problem is log space complete for P, SIGACT News 7 (1975)](https://doi.org/10.1145/990518.990519)

### Prefix-free programs make Kolmogorov complexity subadditive

**Remember:** Prefix-free programs concatenate without delimiters, making Kolmogorov complexity subadditive: K(x,y) ≤ K(x)+K(y)+O(1).

*Rules out counterexamples.* Rank \#7928. MSC 68Q30 (Algorithmic information theory (Kolmogorov complexity, etc.)). arXiv cs.IT, cs.CC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A program set is prefix-free if no program is a proper prefix of another, so each program marks its own end. The prefix-free complexity K(x) is the length of a shortest program for x on a fixed optimal prefix-free machine. Optimal means that the machine simulates every prefix-free machine with constant overhead in program length.

**Problem.** Prefix-free complexity is subadditive, K(x, y) ≤ K(x) + K(y) + O(1). Describing x and y together costs at most the two separate costs plus a constant.

**How the definition helps.** Two prefix-free programs can be concatenated and still decoded in order (our own proof). A fixed machine runs each program and outputs the pair, which adds only constant overhead on the optimal machine. For plain programs the boundary carries information, and some pairs exceed subadditivity by unbounded amounts.

**Wikipedia:** [Kolmogorov complexity](https://en.wikipedia.org/wiki/Kolmogorov_complexity). It says: “To fix this defect, we introduce the prefix-free Kolmogorov complexity.”

**Sources:**

- [Chaitin, G. J. (1975). A theory of program size formally identical to information theory. Journal of the ACM 22(3), 329–340.](https://doi.org/10.1145/321892.321894)

### Population protocols compute precisely the semilinear predicates

**Remember:** Anonymous finite-state agents meeting at random reduce state to count vectors, computing exactly semilinear sets.

*Makes the theorem clean to state or prove.* Rank \#12627. MSC 68Q09 (Other nonclassical models of computation), 68M14. arXiv cs.DC, cs.FL. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A population protocol consists of anonymous finite-state mobile agents that interact in randomly chosen pairs, updating their two states via a fixed transition table until every agent's output stabilizes to the same answer.

**Problem.** The predicates stably computable by population protocols are exactly the semilinear predicates (equivalently, those definable in Presburger arithmetic) (Angluin–Aspnes–Eisenstat–Ruppert).

**How the definition helps.** Because agents are anonymous and interchangeable, a configuration is completely determined by its state-count vector in ℕ<sup>Q</sup>, so pairwise transitions act like vector addition systems whose stable acceptance sets align with linear thresholds and modulo counters (our own). Proving that no non-semilinear predicate can stabilize under fair schedules requires Dickson's lemma and pumping arguments (our own).

**Wikipedia:** [Population protocol](https://en.wikipedia.org/wiki/Population_protocol). It says: “A population protocol is a distributed computing model formed by resource-limited mobile agents which meet in a random way according to an interaction graph. Functions are computed by updating the state of agents whenever they meet based on their previous state, and the result of the computation can be read in the states of the agents once the computation has converged.”

**Sources:**

- D. Angluin, J. Aspnes, Z. Diamadi, M. J. Fischer, R. Peralta, Computation in networks of passively mobile finite-state sensors, Distrib. Comput. 18 (2006), 235–253

### Parity acceptance complements deterministic ω-automata by shifting priorities

**Remember:** Accepting when the least recurring priority is even complements a deterministic ω-automaton by adding 1.

*True by definition. Confidence: medium.* Rank \#7194. MSC 68Q45 (Formal languages and automata). arXiv cs.FL, cs.LO. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A deterministic parity automaton with complete transitions has exactly one run on each infinite word. Each state has a number, its priority, and the run accepts when the smallest priority seen infinitely often is even.

**Problem.** The complement of a language accepted by a complete deterministic parity automaton has a complete deterministic parity automaton with the same number of states.

**How the definition helps.** Adding one to every priority leaves the run unchanged and flips the parity of its smallest recurring priority, so acceptance becomes its negation (our own). The Büchi rule, that an accepting state recurs infinitely often, cannot be negated by swapping accepting states (our own). To complement all regular languages of infinite words this way, the work moves to turning nondeterministic Büchi automata into deterministic parity automata.

**Wikipedia:** [Ω-automaton](https://en.wikipedia.org/wiki/%CE%A9-automaton). It says: “accepts ρ if and only if the smallest number in Inf(ρ) is even.”

**Sources:** none listed.

### Finite branching makes modal logic characterize bisimilarity

**Remember:** Restricting states to finitely many successors per label lets modal logic separate non-bisimilar states.

*Rules out counterexamples.* Rank \#10970. MSC 68Q85 (Models and methods for concurrent and distributed computing (process algebras, bisimulation, transition nets, etc.)), 03B45. arXiv cs.LO, math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A labelled transition system is finitely branching if each state has only finitely many successors for each label. A bisimulation relates states that can match each other’s labelled steps and stay related.

**Problem.** In a finitely branching labelled transition system, two states are bisimilar exactly when they satisfy the same modal formulas. A modal formula combines, by negation and conjunction, statements that some step with a given label reaches a state satisfying a formula.

**How the definition helps.** If a successor of one state had no modally equivalent match, finite branching would let one conjunction separate it from all candidate successors of the other state (our own proof). Under the action diamond, that conjunction would separate the two states, and induction on formulas gives the converse. Without finite branching, a root with paths of every finite length, with and without an extra infinite path, gives modally equivalent states that are not bisimilar.

**Paper or page:** [Quantitative Hennessy-Milner Theorems via Notions of Density](https://arxiv.org/abs/2207.09187v2). It says: “The classical Hennessy-Milner theorem is an important tool in the analysis of concurrent processes; it guarantees that any two non-bisimilar states in finitely branching labelled transition systems can be distinguished by a modal formula.”

**Sources:**

- [Jonas Forster, Sergey Goncharov, Dirk Hofmann, Pedro Nora, Lutz Schröder, Paul Wild, Quantitative Hennessy-Milner Theorems via Notions of Density, arXiv:2207.09187 (2022)](https://arxiv.org/abs/2207.09187v2)
- [Matthew Hennessy, Robin Milner, Algebraic laws for nondeterminism and concurrency, Journal of the ACM 32 (1985)](https://doi.org/10.1145/2455.2460)

### Nested membrane P systems turn multiset chemistry into universal computation

**Remember:** Compartmentalizing multiset rewriting rules inside nested cell membranes yields a parallel Turing-universal model.

*Makes the theorem clean to state or prove.* Rank \#8154. MSC 68Q07 (Biologically inspired models of computation (DNA computing, membrane computing, etc.)), 68Q42. arXiv cs.ET, cs.FL. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A P system (membrane computing model) consists of a hierarchical tree of nested membranes, each containing a multiset of symbol objects and local rewriting or transport rules applied in maximal parallel steps.

**Problem.** Even P systems with a small constant number of membranes and simple catalytic or cooperative rules are Turing-complete, matching register machines in computational power.

**How the definition helps.** Representing each register's nonnegative integer by the multiplicity of a symbol inside a membrane compartment lets local multiset rules simulate increment and zero-tested decrement directly (our own). Minimizing membrane count and rule complexity while preserving universality drives the technical constructions (our own).

**Wikipedia:** [P system](https://en.wikipedia.org/wiki/P_system). It says: “A P system is a computational model in the field of computer science that performs calculations using a biologically inspired process. They are based upon the structure of biological cells, abstracting from the way in which chemicals interact and cross cell membranes.”

**Sources:**

- G. Păun, Computing with membranes, J. Comput. System Sci. 61 (2000), 108–143

### Adding parallel-or makes the Scott model of PCF fully abstract

**Remember:** Defining full abstraction by matching observational equivalence pinpoints parallel-or as the missing PCF primitive.

*Rules out counterexamples.* Rank \#8337. MSC 68Q55 (Semantics in the theory of computing), 06B35, 68N18. arXiv cs.PL, cs.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A model is fully abstract if two terms of the same type have equal meanings exactly when all closing observation contexts give identical observable results. Parallel or returns true if either Boolean argument is true, false if both are false, and otherwise diverges.

**Problem.** Scott's model of PCF, built from domains and continuous functions, is not fully abstract (Plotkin). It becomes fully abstract once parallel or is added to the language.

**How the definition helps.** Parallel or supplies a context distinguishing Plotkin’s counterexample terms, whose meanings differ although sequential PCF contexts cannot distinguish them (our own explanation). Plotkin’s finite definability result for the extended language then yields full abstraction of the model.

**Wikipedia:** [Programming Computable Functions](https://en.wikipedia.org/wiki/Programming_Computable_Functions), [Denotational semantics](https://en.wikipedia.org/wiki/Denotational_semantics). It says: “This model is not fully abstract for PCF; but it is fully abstract for the language obtained by adding a parallel or operator to PCF.”

**Sources:**

- [G. D. Plotkin, LCF considered as a programming language, Theoretical Computer Science 5 (1977) 223–255](https://doi.org/10.1016/0304-3975(77)90044-5)
- [R. Milner, Fully abstract models of typed λ-calculi, Theoretical Computer Science 4 (1977) 1–22](https://doi.org/10.1016/0304-3975(77)90053-6)

### Postselection turns quantum polynomial time into PP

**Remember:** Conditioning a poly quantum circuit on a nonzero-probability outcome makes PostBQP equal the counting class PP.

*True by definition.* Rank \#11412. MSC 68Q12 (Quantum algorithms and complexity in the theory of computing), 68Q15. arXiv cs.CC, quant-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** PostBQP is bounded-error quantum polynomial time with the power to condition on an event. A language is in PostBQP if a uniform polynomial-time quantum algorithm names an event that has positive probability on every input. Conditional on that event, the algorithm must answer correctly with probability at least 2/3.

**Problem.** The class PP is closed under intersection. PP consists of the languages whose members are exactly the inputs that a polynomial-time randomized machine accepts with probability above 1/2.

**How the definition helps.** Two independent PostBQP tests can condition on both events at once, and the joint event still has positive probability (our own proof). Amplify each conditional success above 5/6 by majority vote, and accept only if both accept, so the conditional error stays below 1/3. Aaronson’s theorem PostBQP = PP carries this closure to PP.

**Paper or page:** [Quantum Computation with Correlated Measurements: Implications for the Complexity Landscape](https://arxiv.org/abs/2507.03692), [Quantum Computation with Correlated Measurements: Implications for the Complexity Landscape](https://arxiv.org/abs/2507.03692). It says: “In 2004, Aaronson introduced the complexity class PostBQP (BQP with postselection) and showed that it is equal to PP.”

**Sources:**

- [David Miloschewsky, Supartha Podder, Quantum Computation with Correlated Measurements: Implications for the Complexity Landscape, arXiv:2507.03692 (2025)](https://arxiv.org/abs/2507.03692)
- [Scott Aaronson, Quantum computing, postselection, and probabilistic polynomial-time, Proceedings of the Royal Society A (2005)](https://doi.org/10.1098/rspa.2005.1546)

### Levin's average polynomial time survives polynomial slowdowns

**Remember:** Requiring E\[T<sup>ε</sup> / n\] ≤ O(1) instead of E\[T\] ≤ poly(n) keeps average-case P closed under squaring and composition.

*Rules out counterexamples.* Rank \#10981. MSC 68Q25 (Analysis of algorithms and problem complexity), 68Q15. arXiv cs.CC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An algorithm runs in average polynomial time, in Levin’s sense, if long running times are polynomially rare. Let T be the running time on a uniformly random binary input of length n. The definition requires constants C, c, ε &gt; 0 with Pr\[T &gt; t\] ≤ Cnᶜ/t<sup>ε</sup> for every n, t ≥ 1.

**Problem.** Under Levin's definition, if A runs in average polynomial time, so does an algorithm B that takes the square of A's time. The naive definition by expected running time lacks this property.

**How the definition helps.** Squaring the time turns the threshold t into √t, so the same bound holds with exponent ε/2 (our own derivation). For the naive definition, take time n² on every length-n input except one, which takes 2ⁿ steps. That input adds one to the mean but 2ⁿ to the mean squared time, while Levin’s bound still holds for small ε.

**Wikipedia:** [Average-case complexity](https://en.wikipedia.org/wiki/Average-case_complexity). It says: “Such a definition has various shortcomings; in particular, it is not robust to changes in the computational model.”

**Sources:**

- [L. A. Levin, Average case complete problems, SIAM Journal on Computing 15 (1986) 285–286](https://doi.org/10.1137/0215020)

### Hankel matrix rank gives the minimal weighted automaton

**Remember:** Arranging word weights in a prefix-by-suffix Hankel matrix makes its rank equal the minimal state count.

*Makes the theorem clean to state or prove.* Rank \#11927. MSC 68Q70 (Algebraic theory of languages and automata), 68Q45. arXiv cs.FL. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A weighted automaton gives a word a real score by multiplying one matrix per letter between a start row and an end column. The Hankel matrix of a score function has one row per prefix and one column per suffix. Its entry is the score of the prefix followed by the suffix, so each row records a prefix’s future scores.

**Problem.** A real word score comes from a finite weighted automaton exactly when its Hankel matrix has finite rank. That rank is the smallest possible state dimension.

**How the definition helps.** Appending a letter acts linearly on Hankel rows, so a basis of the row space gives transition matrices (our own proof). The empty prefix gives the start row and the empty suffix gives the end column. Conversely, an automaton writes each Hankel entry as a prefix row vector times a suffix column vector. So its dimension bounds the rank, which proves minimality.

**Paper or page:** [Neural Network Based Nonlinear Weighted Finite Automata](https://arxiv.org/abs/1709.04380v2). It says: “For any f : Σ∗ → ℝ, rank(f) = rank(H𝒇).”

**Sources:** none listed.

### Pre-injectivity characterizes surjective cellular automata

**Remember:** Testing injectivity only on finite-support differences characterizes global surjectivity (Garden of Eden theorem).

*Rules out counterexamples.* Rank \#12120. MSC 68Q80 (Cellular automata (computational aspects)). arXiv nlin.CG. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A cellular automaton updates every cell by one rule on a fixed finite neighborhood. It is pre-injective if two different inputs that differ at only finitely many cells always have different outputs.

**Problem.** On the full grid ℤᵈ with a finite alphabet, surjectivity is equivalent to pre-injectivity.

**How the definition helps.** A finite collision could be copied into many disjoint boxes, leaving too few outputs to reach every pattern; the Garden of Eden counting argument makes this exact (our own explanation). Injectivity would be too strong a condition. On ℤ, adding each bit to its right neighbor modulo two sends both constant inputs to zero, yet it is onto.

**Paper or page:** [On the surjunctivity and the Garden of Eden theorem for non-uniform cellular automata](https://arxiv.org/abs/2507.06987). It says: “The NUCA Hθ is surjective if and only if it is pre-injective.”

**Sources:**

- [On the surjunctivity and the Garden of Eden theorem for non-uniform cellular automata](https://arxiv.org/abs/2507.06987)

### Tree decompositions localize graph problems via vertex bags

**Remember:** Covering every edge in a bag with connected vertex subtrees lets tree DP solve hard graph problems in bounded width.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#2674. MSC 68R10 (Graph theory (including graph drawing) in computer science), 05C85. arXiv cs.DS, cs.DM. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A tree decomposition of a finite graph assigns a set of vertices, called a bag, to each node of a finite tree. Each edge of the graph must lie inside some bag. The bags that contain any one vertex must form a nonempty connected subtree.

**Problem.** In any tree decomposition, a nonempty set of vertices can be covered by at most α bags. Here α is the largest number of pairwise nonadjacent vertices in that set.

**How the definition helps.** Root the tree and repeatedly pick a vertex of the set whose subtree has the deepest top node (our own proof). After each pick, drop every vertex whose subtree contains that top. A remaining subtree that met a chosen one would contain its top, so the chosen subtrees are disjoint and their vertices share no bag. Hence the chosen vertices are pairwise nonadjacent, so at most α bags cover the set, which strengthens the quoted bound 2α − 1.

**Paper or page:** [Computing Tree Decompositions with Small Independence Number](https://arxiv.org/abs/2207.09993v4). It says: “Then W is covered by a set of at most 2α(W)−1 bags of 𝒯.”

**Sources:**

- [Clément Dallard, Fedor V. Fomin, Petr A. Golovach, Tuukka Korhonen, Martin Milanič, Computing Tree Decompositions with Small Independence Number, arXiv:2207.09993v4](https://arxiv.org/abs/2207.09993v4)

### O(√n) planar separators unlock subexponential divide-and-conquer

**Remember:** Guaranteeing a balanced O(√n) vertex cut in every planar graph builds hierarchies for 2<sup>O(√n)</sup> algorithms.

*Makes the theorem clean to state or prove.* Rank \#3258. MSC 68R10 (Graph theory (including graph drawing) in computer science), 05C10. arXiv cs.DS, cs.DM. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A balanced separator of an n-vertex graph G is a vertex subset S whose removal partitions V \\ S into disjoint sets A and B with no edges between them and \|A\|, \|B\| ≤ 2n/3.

**Problem.** Every n-vertex planar graph admits a balanced separator of size O(√n) computable in linear time (Lipton–Tarjan), yielding treewidth O(√n) and 2<sup>O(√n)</sup> divide-and-conquer algorithms for NP-hard planar problems.

**How the definition helps.** Once a graph decomposes recursively across O(√n) cuts into pieces of size at most 2n/3, branching over boundary assignments solves independent set, coloring, and shortest paths in geometric-series time 2<sup>O(√n)</sup> (our own). Constructing the O(√n) cut uses a breadth-first spanning tree plus a fundamental cycle enclosing roughly half the vertices (our own).

**Wikipedia:** [Planar separator theorem](https://en.wikipedia.org/wiki/Planar_separator_theorem). It says: “In graph theory, the planar separator theorem is a form of isoperimetric inequality for planar graphs, that states that any planar graph can be split into smaller pieces by removing a small number of vertices.”

**Sources:**

- R. J. Lipton, R. E. Tarjan, A separator theorem for planar graphs, SIAM J. Appl. Math. 36 (1979), 177–189

### Submodular diminishing returns give greedy maximization a 1 − 1/e guarantee

**Remember:** Shrinking marginal gains f(S ∪ {x}) − f(S) as S grows prove greedy k-set selection hits (1 − 1/e) of optimal.

*True by definition.* Rank \#8026. MSC 68R01 (General topics of discrete mathematics in relation to computer science), 68W25. arXiv cs.DS, math.CO. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A set function f : 2<sup>V</sup> → ℝ is submodular if adding an element x to a larger set T yields no more marginal gain than adding x to a subset S ⊆ T: f(T ∪ {x}) − f(T) ≤ f(S ∪ {x}) − f(S).

**Problem.** For any nonnegative monotone submodular function, greedily picking k elements of largest marginal gain achieves at least (1 − 1/e) ≈ 63.2% of the optimal k-element value (Nemhauser–Wolsey–Fisher), which is tight under oracle queries.

**How the definition helps.** Diminishing returns bounds the remaining gap f(OPT) − f(S<sub>i</sub>) by the sum of marginal gains of the k elements of OPT, so the best single element closes at least a 1/k fraction of the gap at each step, giving 1 − (1 − 1/k)<sup>k</sup> ≥ 1 − 1/e immediately (our own). Proving no polynomial algorithm can beat 1 − 1/e moves into Feige's max-cover hardness reduction (our own).

**Wikipedia:** [Submodular set function](https://en.wikipedia.org/wiki/Submodular_set_function). It says: “a submodular set function (also known as a submodular function) is a set function that, informally, describes the relationship between a set of inputs and an output, where adding more of one input has a decreasing additional benefit (diminishing returns).”

**Sources:**

- G. L. Nemhauser, L. A. Wolsey, M. L. Fisher, An analysis of approximations for maximizing submodular set functions—I, Math. Program. 14 (1978), 265–294

### Six relation closure properties split every Boolean CSP into P or NP-complete

**Remember:** Classifying Boolean constraint sets by six polymorphisms splits every CSP cleanly into P or NP-complete.

*Makes the theorem clean to state or prove.* Rank \#9133. MSC 68R07 (Computational aspects of satisfiability), 68Q17. arXiv cs.CC, cs.LO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** For a finite set S of Boolean relations, CSP(S) asks whether variables can be assigned bits satisfying a conjunction of constraints from S. Six tractable classes arise when every relation in S is closed under a constant (0 or 1), min (Horn), max (dual-Horn), majority (2-SAT), or ternary XOR (affine).

**Problem.** Schaefer's dichotomy theorem proves that CSP(S) lies in P if S falls into one of those six classes and is NP-complete in every other case, ruling out NP-intermediate Boolean CSPs.

**How the definition helps.** Expressing tractability via closure under concrete polymorphisms (Post's clone lattice) classifies every constraint language cleanly: each polymorphism yields a polynomial-time algorithm, while its absence lets gadgets simulate 3-SAT or NAE-3SAT (our own). Extending the polymorphism method to arbitrary finite domains culminated in the Bulatov–Zhuk CSP dichotomy (our own).

**Wikipedia:** [Schaefer's dichotomy theorem](https://en.wikipedia.org/wiki/Schaefer%27s_dichotomy_theorem). It says: “It is called a dichotomy theorem because the complexity of the problem defined by S is either in P or is NP-complete, as opposed to one of the classes of intermediate complexity that exist assuming P ≠ NP (by Ladner's theorem).”

**Sources:**

- T. J. Schaefer, The complexity of satisfiability problems, STOC (1978), 216–226

### Bounded-stretch geometric spanners preserve all distances in linear size

**Remember:** Allowing shortest paths up to factor t stretch lets an O(n)-edge sparse graph replace the quadratic metric.

*True by definition.* Rank \#10323. MSC 68R12 (Metric embeddings as related to computational problems and algorithms), 68U05. arXiv cs.CG, cs.DS. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A geometric t-spanner on a point set P in ℝ<sup>d</sup> is a weighted graph on P such that for every pair p, q ∈ P, the shortest-path length in the graph is at most t times the Euclidean distance ‖p − q‖.

**Problem.** For every fixed dimension d and stretch factor t = 1 + ε &gt; 1, every n-point Euclidean set admits a (1 + ε)-spanner with only O(ε<sup>−d</sup> n) edges and O(n log n) construction time.

**How the definition helps.** Relaxing exact pairwise distances to a (1 + ε) multiplicative stretch lets each point keep only one shortest neighbor inside each narrow angular cone (Yao/Theta graphs), slashing edges from Θ(n<sup>2</sup>) to O(n) while induction along cones bounds path stretch (our own). Achieving low hop-diameter or total weight near the MST takes well-separated pair decompositions (our own).

**Wikipedia:** [Geometric spanner](https://en.wikipedia.org/wiki/Geometric_spanner). It says: “A geometric spanner or a t-spanner graph or a t-spanner was initially introduced as a weighted graph over a set of points as its vertices for which there is a t-path between any pair of vertices for a fixed parameter t. A t-path is defined as a path through the graph with weight at most t times the spatial distance between its endpoints.”

**Sources:**

- G. Narasimhan, M. Smid, Geometric Spanner Networks (2007)

### Incidence-poset dimension ≤ 3 characterizes planarity and straight-line grids

**Remember:** Realizing a graph's incidence poset by three linear orders characterizes planarity and gives (n−2)² grid drawings.

*True by definition.* Rank \#9687. MSC 68R10 (Graph theory (including graph drawing) in computer science), 05C10. arXiv cs.CG, math.CO. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The incidence poset P(G) of a graph G = (V, E) orders v &lt; e whenever vertex v is an endpoint of edge e. Its order dimension is the minimum number of linear orders whose intersection equals P(G).

**Problem.** A graph G is planar if and only if the order dimension of its incidence poset P(G) is at most 3 (Schnyder's theorem), and the three realizers yield a linear-time straight-line crossing-free drawing on an (n − 2) × (n − 2) integer grid.

**How the definition helps.** Decomposing a plane triangulation's interior edges into three oriented trees (a Schnyder wood) defines three linear extensions whose region counts serve directly as barycentric integer coordinates without crossings (our own). Showing nonplanar K<sub>5</sub> and K<sub>3,3</sub> force dimension ≥ 4 completes the characterization (our own).

**Wikipedia:** [Schnyder's theorem](https://en.wikipedia.org/wiki/Schnyder%27s_theorem). It says: “Schnyder's theorem states that a graph G is planar if and only if the order dimension of P(G) is at most three.”

**Sources:**

- W. Schnyder, Planar graphs and poset dimension, Order 5 (1989), 323–343

### Doubling dimension bounds ball coverings and speeds proximity search

**Remember:** Covering every ball by at most 2<sup>d</sup> half-radius balls generalizes Euclidean packing to speed nearest-neighbor search.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12123. MSC 68R12 (Metric embeddings as related to computational problems and algorithms), 68U05. arXiv cs.DS, cs.CG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A metric space has doubling dimension at most d if every ball is covered by at most 2ᵈ balls of half its radius. The doubling dimension is the least such d.

**Problem.** Assume N ≥ 2 points, fixed doubling dimension and constant-time distance queries. A randomized algorithm finds the closest-pair distance in expected O(N log N) time.

**How the definition helps.** Halving repeatedly bounds how many points fit in one ball when their distances exceed a fixed fraction of its radius. The bound depends only on d and that fraction (our own). The paper’s closest-pair theorem uses this packing bound to control its recursive work (our own explanation of the role). With d fixed, the expected number of distance queries and the total running time are O(N log N).

**Paper or page:** [A Simple Randomized O(n log n)--Time Closest-Pair Algorithm in Doubling Metrics](https://arxiv.org/abs/2004.05883), [A Simple Randomized O(n log n)--Time Closest-Pair Algorithm in Doubling Metrics](https://arxiv.org/abs/2004.05883). It says: “Let (P,dist) be a metric space of size N ≥ 2, and let d be its doubling dimension. Assume that d does not depend on N. The closest-pair distance in P can be computed in O(N log N) expected time.”

**Sources:**

- [A Simple Randomized O(n log n)-Time Closest-Pair Algorithm in Doubling Metrics, arXiv:2004.05883 (2020)](https://arxiv.org/abs/2004.05883)

### Positive-definite kernels replace explicit feature vectors

**Remember:** Defining k(x,y) via positive-semidefinite Gram matrices yields implicit Hilbert inner products without features.

*True by definition.* Rank \#1643. MSC 68T05 (Learning and adaptive systems in artificial intelligence), 46E22. arXiv cs.LG, stat.ML. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A real kernel on X is a symmetric function k whose matrix on every finite list of points is positive semidefinite. A feature map for k is a map Φ from X into an inner product space with ⟨Φ(x), Φ(y)⟩ = k(x,y) for all x, y.

**Problem.** Any algorithm whose only access to the feature vectors is through their pairwise inner products gives the same result from the kernel matrix.

**How the definition helps.** The kernel values are exactly the inner products the algorithm uses, so it runs unchanged on the kernel matrix. The positive semidefinite condition guarantees that a feature space exists, by the reproducing kernel Hilbert space construction (our own). One must still check that a given algorithm uses only inner products (our own).

**nLab:** [kernel method](https://ncatlab.org/nlab/show/kernel+method). It says: “Many linear algebra techniques in H just involve the inner product, and so can be conducted as a form of nonlinear algebra back in X, using the 'kernel trick'.”

**Sources:** none listed.

### Multiplicative weight updates bound regret without probabilistic assumptions

**Remember:** Scaling expert weights by (1 − ηℓ<sub>i</sub>) sandwiches total weight to prove O(√(T log N)) adversarial regret.

*Makes the theorem clean to state or prove.* Rank \#5287. MSC 68T05 (Learning and adaptive systems in artificial intelligence), 68W27. arXiv cs.LG, cs.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In prediction from expert advice, the multiplicative weights algorithm starts with equal weights w<sub>i</sub> = 1 on N experts, plays proportional to weights, and updates w<sub>i</sub> ← w<sub>i</sub> (1 − η ℓ<sub>t,i</sub>) after observing bounded adversarial losses ℓ<sub>t,i</sub> ∈ \[0,1\]. Regret is cumulative loss minus the best single expert's loss in hindsight.

**Problem.** Against any adversarial loss sequence, multiplicative weights achieves expected regret at most O(√(T log N)) over T rounds.

**How the definition helps.** The total weight Φ<sub>T</sub> = ∑ w<sub>T,i</sub> is at least the best expert's final weight while shrinking each round by a factor determined by the algorithm's expected loss; taking logarithms compares the upper and lower bounds in two lines (our own). The hard work went into replacing stochastic priors with the hindsight regret benchmark.

**Wikipedia:** [Multiplicative weight update method](https://en.wikipedia.org/wiki/Multiplicative_weight_update_method). It says: “The method assigns initial weights to the experts (usually identical initial weights), and updates these weights multiplicatively and iteratively according to the feedback of how well an expert performed: reducing it in case of poor performance, and increasing it otherwise.”

**Sources:**

- Arora, Hazan &amp; Kale, The Multiplicative Weights Update Method: a Meta-Algorithm and Applications (2012)

### Rademacher complexity turns uniform generalization into random-sign correlation

**Remember:** Measuring how well a function class fits random ±1 signs bounds the expected generalization gap by 2 R<sub>n</sub>(F).

*Makes the theorem clean to state or prove.* Rank \#5194. MSC 68T05 (Learning and adaptive systems in artificial intelligence), 68Q32. arXiv cs.LG, stat.ML. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Rademacher complexity R<sub>n</sub>(F) of a real-valued function class F on n samples is the expected supremum over f ∈ F of the empirical average (1/n) ∑ σ<sub>i</sub> f(X<sub>i</sub>), where σ<sub>i</sub> are independent uniform ±1 Rademacher signs.

**Problem.** For any bounded loss class F, the expected supremum of the gap between true risk and empirical risk over all f ∈ F is at most twice the Rademacher complexity R<sub>n</sub>(F).

**How the definition helps.** Introducing a ghost sample and swapping paired points with symmetric ±1 signs immediately reduces the supremum risk deviation to 2 R<sub>n</sub>(F) by Jensen's inequality and the triangle inequality (our own). The hard work shifts to bounding R<sub>n</sub>(F) for specific architectures via contraction and chaining.

**Wikipedia:** [Rademacher complexity](https://en.wikipedia.org/wiki/Rademacher_complexity). It says: “Rademacher complexity, named after Hans Rademacher, measures richness of a class of sets with respect to a probability distribution. The concept can also be extended to real valued functions.”

**Sources:**

- Bartlett &amp; Mendelson, Rademacher and Gaussian Complexities (2002)

### Structural causal DAGs let observational data identify interventional effects

**Remember:** Defining do(X=x) by deleting X's incoming DAG edges turns causal identification into graphical backdoor rules.

*Makes the theorem clean to state or prove.* Rank \#4747. MSC 68T37 (Reasoning under uncertainty in the context of artificial intelligence), 62D20. arXiv cs.AI, stat.ME. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A structural causal model encodes causal mechanisms as deterministic equations over a directed acyclic graph plus exogenous noise. An intervention do(X = x) modifies the model by replacing X's equation with a constant, deleting all edges entering X.

**Problem.** Whenever a covariate set Z blocks all backdoor paths from X to Y without containing descendants of X, the interventional law P(Y \| do(X = x)) is identified exactly from observational data by adjusting for Z.

**How the definition helps.** Deleting edges into X separates causal paths from spurious backdoor confounding; conditioning on a d-separating backdoor set Z makes the mutilated-graph conditional coincide with the observational one (our own). The hard work is proving completeness of Pearl's three do-calculus rules for arbitrary causal diagrams.

**Wikipedia:** [Causal model](https://en.wikipedia.org/wiki/Causal_model). It says: “Causal models often employ formal causal notation, such as structural equation modeling or causal directed acyclic graphs (DAGs), to describe relationships among variables and to guide inference.”

**Sources:**

- Pearl, Causality: Models, Reasoning, and Inference (2000)

### Non-polynomial activations make one hidden layer dense in continuous functions

**Remember:** Requiring a non-polynomial activation rules out degree collapse and makes one hidden layer dense in C(K).

*Rules out counterexamples.* Rank \#4967. MSC 68T07 (Artificial neural networks and deep learning), 41A30, 62M45. arXiv cs.LG, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A single-hidden-layer feedforward network computes finite linear combinations ∑ c<sub>i</sub> σ(w<sub>i</sub> · x + b<sub>i</sub>) for an activation function σ : ℝ → ℝ. Non-polynomiality excludes activations that coincide almost everywhere with a polynomial.

**Problem.** A continuous activation σ makes arbitrary-width single-hidden-layer networks dense in C(K) for every compact K ⊂ ℝ<sup>d</sup> if and only if σ is not a polynomial.

**How the definition helps.** If σ were a polynomial of degree m, all finite combinations would stay inside degree-m polynomials; conversely, non-polynomiality ensures no nonzero signed Radon measure annihilates all affine ridges σ(w·x+b), so Hahn–Banach gives density directly (our own). The hard work went into characterizing ridge-function annihilation via distributions.

**Wikipedia:** [Universal approximation theorem](https://en.wikipedia.org/wiki/Universal_approximation_theorem). It says: “It states that if the layer's activation function is non-polynomial (which is true for common choices like the sigmoid function or ReLU), then the network can act as a "universal approximator".”

**Sources:**

- Leshno, Lin, Pinkus &amp; Schocken, Multilayer Feedforward Networks with a Nonpolynomial Activation Function Can Approximate Any Function (1993)

### Infinite-width scaling freezes the neural tangent kernel during training

**Remember:** Scaling wide layers by 1/√width freezes Θ = J J<sup>T</sup>, turning gradient descent into exact kernel regression.

*Makes the theorem clean to state or prove.* Rank \#7003. MSC 68T07 (Artificial neural networks and deep learning), 68T05, 62M45. arXiv cs.LG, stat.ML. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The neural tangent kernel (NTK) of a parameterized network f(x; θ) is the positive-semidefinite kernel Θ(x, x') = ⟨∇\_θ f(x; θ), ∇\_θ f(x'; θ)⟩. Under NTK initialization scaling by 1/√width, parameter perturbations shrink while function outputs change by O(1).

**Problem.** In the infinite-width limit, the NTK stays constant throughout gradient flow, so minimizing squared loss over a wide neural network is mathematically identical to ridgeless kernel gradient descent with the deterministic initial NTK.

**How the definition helps.** Once Θ is frozen at initialization, the output dynamics df/dt = −Θ (f − y) become a constant-coefficient linear ODE whose closed-form solution converges exponentially to the minimum-norm kernel interpolant (our own). The hard work is proving uniform concentration of Θ around its infinite-width limit over training time.

**Wikipedia:** [Neural tangent kernel](https://en.wikipedia.org/wiki/Neural_tangent_kernel). It says: “However, in the limit of large layer width the NTK becomes constant, revealing a duality between training the wide neural network and kernel methods: gradient descent in the infinite-width limit is fully equivalent to kernel gradient descent with the NTK.”

**Sources:**

- Jacot, Gabriel &amp; Hongler, Neural Tangent Kernel: Convergence and Generalization in Neural Networks (2018)

### A universal algorithmic prior dominates every computable data law

**Remember:** Weighting each program by 2<sup>(−length)</sup> gives a universal prior whose Bayes predictor tracks any computable law.

*Makes the theorem clean to state or prove.* Rank \#8491. MSC 68T01 (General topics in artificial intelligence), 68Q30. arXiv cs.AI, cs.IT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Solomonoff's universal prior assigns every computable data-generating hypothesis a strictly positive probability weighted by 2<sup>(−ℓ)</sup>, where ℓ is its prefix-free program length on a fixed universal machine. Posterior predictions follow Bayes' rule on observed prefixes.

**Problem.** For data generated by any computable probability measure μ, Solomonoff's Bayes predictor achieves finite total squared prediction error bounded by a constant times the description length of μ.

**How the definition helps.** Because the universal prior assigns positive mass w\_μ ≥ 2<sup>(−K(μ))</sup> to the true computable measure μ, the universal mixture M(x) ≥ w\_μ μ(x) dominates μ multiplicatively, forcing cumulative KL divergence and squared prediction error to stay finite (our own). The hard work went into choosing a prefix-free universal machine so the prior weights sum to at most 1.

**Wikipedia:** [Solomonoff's theory of inductive inference](https://en.wikipedia.org/wiki/Solomonoff%27s_theory_of_inductive_inference). It says: “This posterior probability is derived from Bayes' rule and some universal prior, that is, a prior that assigns a positive probability to any computable theory.”

**Sources:**

- Solomonoff, A Formal Theory of Inductive Inference (1964)

### Correlated signals turn equilibrium computation into a linear program

**Remember:** Relaxing independent mixed strategies to one joint signal distribution makes obedience constraints purely linear.

*Makes the theorem clean to state or prove.* Rank \#5505. MSC 68T42 (Agent technology and artificial intelligence), 91A10. arXiv cs.GT, cs.MA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A correlated equilibrium of a finite game is a joint probability distribution p over action profiles such that, given a privately recommended action a<sub>i</sub> drawn from p, no player i can strictly increase expected payoff by deviating to another action.

**Problem.** Correlated equilibria form a nonempty convex polytope defined by linear inequalities, so an exact correlated equilibrium can be computed in polynomial time and reached by simple no-regret learning.

**How the definition helps.** Replacing nonlinear product distributions p<sub>1</sub>(a<sub>1</sub>)⋯p<sub>n</sub>(a<sub>n</sub>) with a single joint table p(a) makes every obedience condition a linear inequality in p, turning non-convex Nash fixed points into linear programming (our own). The hard work for succinct games with exponentially many profiles is designing separation oracles.

**Wikipedia:** [Correlated equilibrium](https://en.wikipedia.org/wiki/Correlated_equilibrium). It says: “If no player would want to deviate from their strategy (assuming the others also don't deviate), the distribution from which the signals are drawn is called a correlated equilibrium.”

**Sources:**

- Aumann, Subjectivity and Correlation in Randomized Strategies (1974)

### Potential-based reward shaping preserves optimal policies by telescoping

**Remember:** Adding Φ(s') − Φ(s) with Φ = 0 at terminals telescopes along trajectories and preserves every optimal policy.

*Rules out counterexamples.* Rank \#9537. MSC 68T05 (Learning and adaptive systems in artificial intelligence), 90C40. arXiv cs.LG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Potential-based reward shaping gives each state a real number, its potential, which is zero at every terminal state. It adds to each reward the potential of the next state minus the potential of the current state.

**Problem.** Suppose every policy, a rule for choosing actions, starts in the same state, reaches a terminal state almost surely and has finite expected total reward. Then potential-based reward shaping preserves the ordering of policies by expected total reward.

**How the definition helps.** Along any run to a terminal state, the added terms telescope to minus the starting potential (our own proof). So every policy gets the same total adjustment, and the ordering is unchanged. A change of another kind can reverse the ordering (our own counterexample). If two actions end the task with rewards zero and one, adding two to the first reward reverses their ranking.

**Paper or page:** [Hierarchical Potential-based Reward Shaping from Task Specifications](https://arxiv.org/abs/2110.02792v3). It says: “R′(s, a, s′) = R(s, a, s′) + Ψ(s′) − Ψ(s)”

**Sources:**

- [Andrew Y. Ng, Daishi Harada, and Stuart J. Russell. Policy Invariance under Reward Transformations: Theory and Application to Reward Shaping. 1999.](https://people.eecs.berkeley.edu/~pabbeel/cs287-fa09/readings/NgHaradaRussell-shaping-ICML1999.pdf)

### Factor-tree messages compute exact marginals without exponential sums

**Remember:** Summarizing each subtree's factor product along edges turns exponential marginalization into two linear passes.

*True by definition.* Rank \#7433. MSC 68T37 (Reasoning under uncertainty in the context of artificial intelligence). arXiv cs.AI. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a factor tree, a bipartite tree joining each variable to the factors that use it, the normalized product of factors is the joint law. The message across an edge sums the factor product on one side over that side’s variables, with the boundary variable fixed.

**Problem.** For finitely many finite-valued variables on a factor tree, one message in each direction along each edge suffices for every single-variable probability.

**How the definition helps.** With the boundary variable fixed, the branches of a tree share no variables, so the sum over all variables splits into a product of branch sums (our own proof). Each message is therefore computed from the messages on the other edges, in one pass inward from the leaves and one pass outward. Multiplying the incoming messages at a variable and normalizing gives its marginal.

**Wikipedia:** [Belief propagation](https://en.wikipedia.org/wiki/Belief_propagation). It says: “the belief propagation algorithm will compute the exact marginals.”

**Sources:** none listed.

### Weighted ε-coresets preserve optimization costs on a size-independent subset

**Remember:** Preserving every query's cost within (1±ε) on a weighted subset reduces big-data optimization to a tiny proxy.

*Makes the theorem clean to state or prove.* Rank \#12093. MSC 68T09 (Computational aspects of data analysis and big data), 68W25. arXiv cs.CG, cs.DS. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A strong ε-coreset for a dataset P and cost function f(P, q) is a small weighted subset S such that for every candidate query q, the weighted cost f(S, q) lies within (1 ± ε) of f(P, q).

**Problem.** An optimal or α-approximate solution computed on a strong ε-coreset S is automatically an α(1+ε)/(1−ε)-approximation for the entire dataset P, and coresets are closed under union and reduction.

**How the definition helps.** Because the (1 ± ε) guarantee holds uniformly over all queries q, comparing q<sub>S</sub>\* and q<sub>P</sub>\* on S immediately transfers back to P by two inequalities, and merge-and-reduce builds streaming coresets automatically (our own). The hard work is proving sensitivity-sampling bounds whose size depends only on ε and dimension, not \|P\|.

**Wikipedia:** [Coreset](https://en.wikipedia.org/wiki/Coreset). It says: “In computational geometry and approximation algorithms, a coreset is a small, possibly weighted subset of an input point set that approximately preserves the value of a specified optimization problem.”

**Sources:**

- Agarwal, Har-Peled &amp; Varadarajan, Geometric Approximation via Coresets (2005)

### Scale-space axioms uniquely single out Gaussian convolution for multi-scale vision

**Remember:** Linearity, shift-invariance, semigroup scaling, and no new extrema uniquely single out the Gaussian kernel.

*Rules out counterexamples.* Rank \#9061. MSC 68T45 (Machine vision and scene understanding), 68U10, 35Q68. arXiv cs.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A linear scale-space representation embeds an image f(x) into a one-parameter family L(x; t) smoothed at scale t ≥ 0 obeying linearity, shift invariance, semigroup composition, and non-creation of new local extrema as t increases.

**Problem.** Convolution with the Gaussian kernel (equivalently, solving the heat equation ∂L/∂t = (1/2) ΔL) is the unique linear scale-space representation that never introduces spurious structures at coarser scales.

**How the definition helps.** The non-enhancement of local extrema translates to a maximum principle for the infinitesimal generator, which together with spatial homogeneity and isotropy forces the Laplacian and hence the Gaussian semigroup (our own). The hard work is selecting automatic characteristic scales using scale-normalized derivatives.

**Wikipedia:** [Scale space](https://en.wikipedia.org/wiki/Scale_space). It says: “The main type of scale space is the linear (Gaussian) scale space, which has wide applicability as well as the attractive property of being possible to derive from a small set of scale-space axioms.”

**Sources:**

- Lindeberg, Scale-Space Theory in Computer Vision (1994)

### Blank symbols make CTC sequence alignment probabilities O(TU)

**Remember:** Inserting blanks and merging repeats lets dynamic programming sum all CTC alignments in O(TU) time.

*Makes the theorem clean to state or prove.* Rank \#11007. MSC 68T07 (Artificial neural networks and deep learning), 68T50. arXiv cs.LG. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** In connectionist temporal classification, an alignment gives one label or blank to each time step. Merging repeated labels and then deleting blanks turns an alignment into its target. The probability of a target is the sum, over its alignments, of the products of the step probabilities.

**Problem.** The probability of a target of length U on T time steps can be computed with O(TU) operations for nonempty targets.

**How the definition helps.** Blanks separate repeated labels, so each alignment is exactly one path through the target padded with a blank before, between and after its labels (our own explanation). At each time step the path stays, advances one position, or skips a blank between different labels. So each of the O(U) positions sums at most three predecessor values per step, which gives O(TU) operations.

**Wikipedia:** [Connectionist temporal classification](https://en.wikipedia.org/wiki/Connectionist_temporal_classification). It says: “Equivalent label sequences can occur in many ways – which makes scoring a non-trivial task, but there is an efficient forward–backward algorithm for that.”

**Sources:**

- [Alex Graves, Santiago Fernández, Faustino Gomez, and Jürgen Schmidhuber. Connectionist Temporal Classification: Labelling Unsegmented Sequence Data with Recurrent Neural Networks. 2006.](https://doi.org/10.1145/1143844.1143891)

### Three-valued well-founded semantics gives every negated logic program one model

**Remember:** Adding a third 'undefined' truth value gives every logic program with negation a unique polynomial-time model.

*Makes the theorem clean to state or prove.* Rank \#12552. MSC 68T35 (Theory of languages and software systems (knowledge-based systems, expert systems, etc.) for artificial intelligence), 68T27. arXiv cs.LO, cs.AI. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The well-founded semantics assigns each ground atom of a logic program with negation one of three truth values—true, false, or undefined—computed as the least fixed point of the monotone double-reduct operator (alternating under- and over-approximations).

**Problem.** Unlike two-valued stable models (which may fail to exist or be multiple), every general logic program has a unique well-founded model computable in polynomial time for propositional programs.

**How the definition helps.** Composing the antimonotone Gelfond–Lifschitz reduct with itself yields a monotone operator on a complete lattice, so Knaster–Tarski guarantees a unique least fixed point separating provably true, provably false, and paradoxical undefined atoms (our own). The hard work is extending computation cleanly to non-ground rules.

**Wikipedia:** [Well-founded semantics](https://en.wikipedia.org/wiki/Well-founded_semantics). It says: “In computer science, the well-founded semantics is a three-valued semantics for logic programming, which gives a precise meaning to general logic programs.”

**Sources:**

- Van Gelder, Ross &amp; Schlipf, The Well-Founded Semantics for General Logic Programs (1991)

### Circumscription turns default reasoning into minimal-extension models

**Remember:** Minimizing an abnormality predicate's extension turns 'normal unless forced' into minimal-model logic.

*Makes the theorem clean to state or prove.* Rank \#10535. MSC 68T27 (Logic in artificial intelligence), 03B60. arXiv cs.AI, cs.LO. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Circumscription augments a first-order theory T with a second-order minimization axiom restricting models to those whose extension of designated abnormality predicates is inclusion-minimal among models of T.

**Problem.** Circumscription formalizes non-monotonic default reasoning—concluding that objects are normal unless facts force exceptions—purely via model-theoretic minimization without ad-hoc procedural rules.

**How the definition helps.** Preferring models with the smallest possible abnormality extension immediately entails default conclusions while cleanly retracting them whenever new evidence forces an exception into the extension (our own). The hard work is deciding when the second-order circumscription axiom collapses to a computable first-order formula.

**Wikipedia:** [Circumscription (logic)](https://en.wikipedia.org/wiki/Circumscription_%28logic%29). It says: “To implement circumscription in its initial formulation, McCarthy augmented first-order logic to allow the minimization of the extension of some predicates, where the extension of a predicate is the set of tuples of values the predicate is true on.”

**Sources:**

- McCarthy, Circumscription—A Form of Non-Monotonic Reasoning (1980)

### Covered edges characterize reversals that preserve Bayesian models

**Remember:** An edge X → Y whose parents satisfy pa(Y) = pa(X) ∪ {X} can be reversed without changing allowed joint laws.

*True by definition.* Rank \#11810. MSC 68T37 (Reasoning under uncertainty in the context of artificial intelligence). arXiv cs.AI. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Bayesian network on a directed acyclic graph allows any joint law that is a product of conditional laws of each vertex given its parents. An edge X → Y is covered if the parents of Y are exactly X together with the parents of X.

**Problem.** For finite variables with unrestricted conditional laws, reversing a covered edge of a Bayesian network preserves the family of joint laws that the network allows.

**How the definition helps.** The factors for X and Y together give any joint law of the pair given their common parents (our own proof). That law also factors in the reverse order, with any choice on null events. Reversal creates no cycle, since another directed path from X to Y would enter Y through a parent of X. The reversed edge is again covered, so the argument runs back and the two families coincide.

**Paper or page:** [Likelihoods and Parameter Priors for Bayesian Networks](https://arxiv.org/abs/2105.06241). It says: “there exists a set of covered arc reversals that transform one structure into the other.”

**Sources:**

- [Likelihoods and Parameter Priors for Bayesian Networks](https://arxiv.org/abs/2105.06241)

### Littlestone trees characterize exact online mistake bounds

**Remember:** Shattered binary decision trees of depth d give an adversary strategy forcing d mistakes in online learning.

*True by definition.* Rank \#12184. MSC 68T05 (Learning and adaptive systems in artificial intelligence), 68Q32. arXiv cs.LG. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Littlestone tree for a class of functions is an infinite full binary tree whose nodes carry inputs. The two outgoing edges at each node carry distinct labels. Along every finite path from the root, some function in the class gives each node’s input the label of the edge taken.

**Problem.** If a class of functions has a Littlestone tree, an adaptive adversary can force a learner to make a mistake in every round. Every finite sequence that the adversary reveals stays consistent with some function in the class.

**How the definition helps.** At each node the adversary can take an edge whose label differs from the learner’s prediction (our own proof). Revealing that label forces a mistake. The path condition guarantees a consistent function after every finite number of rounds.

**Paper or page:** [Multiclass Learnability Beyond the PAC Framework: Universal Rates and Partial Concept Classes](https://arxiv.org/abs/2210.02297v3). It says: “If ℋ has an infinite multiclass Littlestone tree, then there is a strategy for the adversary that forces any learner to make a mistake in every round.”

**Sources:** none listed.

### Replace-one stability directly bounds the generalization gap

**Remember:** Bounding loss sensitivity to swapping one training point by ε caps expected train–test generalization error by ε.

*True by definition.* Rank \#11848. MSC 68T05 (Learning and adaptive systems in artificial intelligence), 68Q32. arXiv cs.LG, stat.ML. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A learning algorithm has uniform stability ε if replacing any one training example changes its expected loss on any fixed example by at most ε. The expectation is over the algorithm’s own randomness.

**Problem.** Suppose a learning algorithm has uniform stability ε, the training examples are independent draws from one distribution, and expected losses are finite. Then the expected average training loss differs by at most ε from the expected loss on an independent example from that distribution.

**How the definition helps.** Swapping one training example for a fresh copy turns training loss into test loss, and stability says the swap costs at most ε (our own proof). The new learner’s loss on the removed example gives the expected test loss, since that example is independent of the new sample. It differs by at most ε from the original learner’s loss on that example, and averaging over positions gives the claim.

**Paper or page:** [A Unified Analysis for Finite Weight Averaging](https://arxiv.org/abs/2411.13169v1). It says: “Let A be ε-uniformly stable. Then, \|𝔼₍S,A₎\[Rₛ\[Aₛ\] − R𝒟\[Aₛ\]\]\| ≤ ε.”

**Sources:**

- [Moritz Hardt, Benjamin Recht, and Yoram Singer. Train faster, generalize better: Stability of stochastic gradient descent. 2016.](https://proceedings.mlr.press/v48/hardt16)

### Lifting to a paraboloid defines Delaunay cells as lower hull faces

**Remember:** Lifting points x to (x, ‖x‖²) turns empty-circle Delaunay cells into lower convex-hull faces one dimension up.

*True by definition. Confidence: medium.* Rank \#5581. MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)), 52B55. arXiv cs.CG, math.MG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The lift of a planar point x is the point (x, ‖x‖²) on a paraboloid. The Delaunay subdivision of a finite point set is the projection to the plane of the lower faces of the convex hull of the lifts.

**Problem.** A finite set of points in the plane, not all on one line, has exactly one Delaunay subdivision. A circle with no points of the set inside and exactly four on it gives one quadrilateral cell.

**How the definition helps.** The convex hull and its lower faces are unique, so the subdivision is unique (our own argument). If the circle ‖x‖² = a·x + b has no point inside, every lift lies on or above the plane z = a·x + b. The plane touches exactly the lifts of the points on the circle. Four points on an empty circle therefore form one lower face, which projects to a quadrilateral with no diagonal chosen.

**Wikipedia:** [Delaunay triangulation](https://en.wikipedia.org/wiki/Delaunay_triangulation). It says: “As the convex hull is unique, so is the triangulation, assuming all facets of the convex hull are simplices.”

**Sources:** none listed.

### Cubical complexes give voxel grids exact homology without triangulation bias

**Remember:** Building voxel grids from axis-aligned cubes yields exact boundary homology ∂² = 0 without triangulation choices.

*Makes the theorem clean to state or prove.* Rank \#11028. MSC 68U03 (Computational aspects of digital topology), 55N31. arXiv cs.CG, math.AT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A cubical complex is a collection of elementary vertices, edges, squares, cubes, and higher-dimensional unit grid cells closed under taking faces, equipped with an alternating signed boundary map ∂ satisfying ∂² = 0.

**Problem.** Topological invariants (components, tunnels, voids, and persistent homology) of d-dimensional digital images are computed canonically from cubical complexes without arbitrary diagonal triangulations.

**How the definition helps.** Representing pixels and voxels natively as products of grid intervals avoids choosing how to split each cube into simplices, keeping chain complexes smaller and symmetry-preserving (our own). The hard work is reducing large cubical complexes by elementary collapses before matrix homology reduction.

**Wikipedia:** [Cubical complex](https://en.wikipedia.org/wiki/Cubical_complex). It says: “In mathematics, a cubical complex (also called cubical set and Cartesian complex) is a set composed of points, line segments, squares, cubes, and their higher-dimensional counterparts. They are used analogously to simplicial complexes and CW complexes in the computation of the homology of topological spaces.”

**Sources:**

- Kaczynski, Mischaikow &amp; Mrozek, Computational Homology (2004)

### Bounded ply of Euclidean balls guarantees sublinear geometric separators

**Remember:** Capping how many ball interiors cover any point yields O(n<sup>(1−1/d)</sup>) balanced vertex separators in ℝ<sup>d</sup>.

*Rules out counterexamples.* Rank \#10418. MSC 68U05 (Computer graphics; computational geometry (digital and algorithmic aspects)), 05C40. arXiv cs.CG, cs.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a finite family of closed Euclidean balls of positive radius, the ply is the largest number of interiors containing one point. The intersection graph joins two balls when they meet.

**Problem.** For n such balls of bounded ply in fixed dimension d, removing O(n⁽¹⁻¹⁄ᵈ⁾) vertices leaves two groups with no edge between them. Each contains at most a fixed fraction less than one of the original vertices.

**How the definition helps.** The sphere separator theorem does the work: bounded ply gives a sphere meeting few balls, with balanced numbers of balls entirely inside and entirely outside. The balls meeting the sphere form the separator. In our own example, unbounded ply allows many concentric balls, whose complete intersection graph has no small balanced separator.

**Paper or page:** [Maximizing the Sum of Radii of Disjoint Balls or Disks](https://arxiv.org/abs/1607.02184v2). It says: “the intersection graph of the balls has separators of size O(n⁽¹⁻¹⁄ᵈ⁾)”

**Sources:**

- [David Eppstein, Maximizing the Sum of Radii of Disjoint Balls or Disks, arXiv:1607.02184v2](https://arxiv.org/abs/1607.02184v2)

### Curry–Howard correspondence turns proof checking into type checking

**Remember:** Identifying propositions with types and proofs with λ-terms reduces formal proof verification to type checking.

*True by definition.* Rank \#844. MSC 68V20 (Formalization of mathematics in connection with theorem provers), 68N18, 03B38. arXiv cs.LO, cs.PL. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Under the Curry–Howard correspondence, logical formulas correspond to types, natural deduction proofs correspond to typed λ-terms, and proof normalization corresponds to β-reduction.

**Problem.** A proposition is provable in intuitionistic logic if and only if its corresponding type is inhabited, so verifying a formal proof is equivalent to type-checking a program.

**How the definition helps.** Modus ponens becomes function application, implication introduction becomes λ-abstraction, and cut elimination becomes program evaluation (our own). Interactive theorem provers therefore need only a small trusted type checker as their kernel (our own).

**Wikipedia:** [Curry–Howard correspondence](https://en.wikipedia.org/wiki/Curry%E2%80%93Howard_correspondence). It says: “In programming language theory and proof theory, the Curry–Howard correspondence is a direct relationship between computer programs and mathematical proofs.”

**Sources:**

- W. A. Howard, The formulae-as-types notion of construction, in To H. B. Curry: Essays on Combinatory Logic, Lambda Calculus and Formalism (1980)
- M. H. Sørensen and P. Urzyczyn, Lectures on the Curry–Howard Isomorphism (2006)

### Dependent Π and Σ types extend Curry–Howard to full predicate logic

**Remember:** Letting types depend on values encodes ∀ as Π-functions and ∃ as Σ-pairs inside one dependent type checker.

*Makes the theorem clean to state or prove.* Rank \#2094. MSC 68V20 (Formalization of mathematics in connection with theorem provers), 03B38. arXiv cs.LO, math.LO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A dependent type is a type family B(x) indexed by values x : A. Dependent function types Π(x:A).B(x) return a value in B(x) for each x : A, and dependent pair types Σ(x:A).B(x) pair a witness x : A with a proof in B(x).

**Problem.** Dependent types extend the propositions-as-types correspondence from propositional logic to full constructive predicate logic and formalized mathematics, where proof verification remains type checking.

**How the definition helps.** A function producing a proof of B(x) for arbitrary x : A literally proves ∀x:A, B(x), and a pair (a, p) with p : B(a) literally witnesses ∃x:A, B(x), unifying programs, specifications, and proofs in one language (our own). The hard work is ensuring type checking remains decidable via strong normalization.

**Wikipedia:** [Dependent type](https://en.wikipedia.org/wiki/Dependent_type). It says: “In computer science and logic, a dependent type is a type whose definition depends on a value. ... In intuitionistic type theory, dependent types are used to encode logic's quantifiers like "for all" and "there exists".”

**Sources:**

- Martin-Löf, Intuitionistic Type Theory (1984)

### Herbrand's theorem reduces first-order unsatisfiability to ground clauses

**Remember:** Instantiating variables over ground Herbrand terms turns first-order unsatisfiability into finite propositional SAT.

*Makes the theorem clean to state or prove.* Rank \#2633. MSC 68V15 (Theorem proving (automated and interactive theorem provers, deduction, resolution, etc.)), 03B35. arXiv cs.LO, math.LO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Herbrand universe of a Skolemized first-order formula is the set of all ground terms built from its constants and function symbols. Ground instances are obtained by substituting Herbrand-universe terms for universal variables.

**Problem.** A universal first-order formula is unsatisfiable if and only if some finite conjunction of its ground instances over the Herbrand universe is propositionally unsatisfiable.

**How the definition helps.** Any model restricts to a syntactic Herbrand interpretation on ground terms, so compactness of propositional logic turns absence of a Herbrand model into a finite propositional contradiction (our own). The hard work in automated provers is avoiding blind enumeration of ground terms by lifting via unification.

**Wikipedia:** [Herbrand's theorem](https://en.wikipedia.org/wiki/Herbrand%27s_theorem). It says: “Herbrand's theorem is a fundamental result of mathematical logic obtained by Jacques Herbrand (1930). It essentially allows a certain kind of reduction of first-order logic to propositional logic.”

**Sources:**

- Herbrand, Recherches sur la théorie de la démonstration (1930)

### The de Bruijn criterion separates proof search from small independent checking

**Remember:** Emitting explicit proof terms in a minimal language lets tiny independent checkers verify giant formalizations.

*Rules out counterexamples.* Rank \#8084. MSC 68V20 (Formalization of mathematics in connection with theorem provers), 03B38. arXiv cs.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The de Bruijn criterion requires a proof assistant to output complete formal proof objects in a small, well-specified core language that can be checked independently by a compact, human-auditable verifier program.

**Problem.** Even million-line formalized proofs produced with heavy automation achieve maximal mathematical reliability because trust reduces solely to a small independent proof checker.

**How the definition helps.** By emitting an explicit checkable witness term rather than trusting the search process, any bug in tactics, heuristics, or AI proof search is caught immediately by the independent kernel (our own). The hard work is keeping proof objects compact enough to check quickly.

**Wikipedia:** [De Bruijn criterion](https://en.wikipedia.org/wiki/De_Bruijn_criterion). It says: “The de Bruijn criterion is the requirement for formal proofs to be expressed in a small subset of the language available to a proof assistant, allowing them to be checked by small independently developed computer programs that can check the validity of statements in that small language.”

**Sources:**

- Barendregt &amp; Wiedijk, The Challenge of Computer Mathematics (2005)

### Conflict-driven clause learning records implied cuts to backjump safely

**Remember:** Resolving the implication graph at a conflict learns an entailed clause that backjumps safely without losing models.

*True by definition.* Rank \#8006. MSC 68V15 (Theorem proving (automated and interactive theorem provers, deduction, resolution, etc.)), 68R07. arXiv cs.LO, cs.AI. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** In conflict-driven clause learning (CDCL), a SAT solver tracks unit-propagated implications in a directed graph; upon hitting a falsified clause, it resolves backwards to extract a learned conflict clause entailed by the input formula and backjumps to the clause's asserting level.

**Problem.** CDCL is sound and complete for Boolean satisfiability, never repeats the same conflicting partial assignment, and simulates general resolution proofs exponentially shorter than tree-like DPLL.

**How the definition helps.** Because every learned clause is a resolution consequence of existing clauses, conjoining it preserves the exact set of satisfying assignments while permanently pruning the conflicting search region (our own). The hard work is clause-deletion heuristics, restarts, and watched-literal engineering.

**Wikipedia:** [Conflict-driven clause learning](https://en.wikipedia.org/wiki/Conflict-driven_clause_learning). It says: “Inspired by the DPLL algorithm, CDCL makes use of non-chronological backtracking (or backjumping), and adds new clauses to the clause database whenever a conflict occurs.”

**Sources:**

- Marques-Silva &amp; Sakallah, GRASP: A Search Algorithm for Propositional Satisfiability (1999)

### SMT separates Boolean structure from background theory decision procedures

**Remember:** Abstracting theory atoms as Booleans lets CDCL drive theory solvers and combine disjoint theories via equalities.

*Makes the theorem clean to state or prove.* Rank \#6101. MSC 68V15 (Theorem proving (automated and interactive theorem provers, deduction, resolution, etc.)), 03B35. arXiv cs.LO, cs.PL. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Satisfiability modulo theories (SMT) decides satisfiability of formulas combining Boolean connectives with atomic predicates interpreted in background first-order theories (such as linear arithmetic, arrays, or uninterpreted functions).

**Problem.** In DPLL(T) and Nelson–Oppen combination, a propositional SAT solver coupled with theory solvers for stably infinite disjoint theories gives a sound and complete decision procedure for their combined quantifier-free theory.

**How the definition helps.** Treating theory atoms as opaque Booleans lets CDCL handle case splits while theory solvers check conjunction consistency and return blocking lemmas; over disjoint stably infinite theories, sharing variable equalities suffices for combination (our own). The hard work is designing incremental theory propagators and minimal conflict explanations.

**Wikipedia:** [Satisfiability modulo theories](https://en.wikipedia.org/wiki/Satisfiability_modulo_theories). It says: “It generalizes the Boolean satisfiability problem (SAT) to more complex formulas involving real numbers, integers, and/or various data structures such as lists, arrays, bit vectors, and strings.”

**Sources:**

- Barrett, Sebastiani, Seshia &amp; Tinelli, Satisfiability Modulo Theories (2009)

### Knuth–Bendix completion turns equations into confluent normal-form decision rules

**Remember:** Orienting equations by a well-founded order and joining critical pairs yields a canonical normal-form decider.

*Makes the theorem clean to state or prove.* Rank \#9835. MSC 68V15 (Theorem proving (automated and interactive theorem provers, deduction, resolution, etc.)), 68Q42. arXiv cs.LO, cs.SC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** Knuth–Bendix completion orients algebraic equations into terminating rewrite rules using a reduction ordering and iteratively computes overlapping critical pairs, adding their distinct normal forms as new oriented rules until every critical pair joins.

**Problem.** When Knuth–Bendix completion succeeds, the resulting terminating and confluent rewrite system decides equational equality of any two terms simply by reducing both to their unique normal forms.

**How the definition helps.** By Newman's lemma and the critical-pair lemma, termination plus joinability of all finitely many critical pairs guarantees global confluence, so equal terms always share one unique normal form (our own). The hard work is choosing a reduction ordering under which completion terminates without infinite divergence.

**Wikipedia:** [Knuth–Bendix completion algorithm](https://en.wikipedia.org/wiki/Knuth%E2%80%93Bendix_completion_algorithm). It says: “The Knuth–Bendix completion algorithm (named after Donald Knuth and Peter Bendix) is a semi-decision algorithm for transforming a set of equations (over terms) into a confluent term rewriting system. When the algorithm succeeds, it effectively solves the word problem for the specified algebra.”

**Sources:**

- Knuth &amp; Bendix, Simple Word Problems in Universal Algebras (1970)

### Charge-conserving discharging forces unavoidable machine-checkable subgraphs

**Remember:** Conservatively redistributing Euler charge leaves some element positive, forcing a machine-checkable subgraph.

*Makes the theorem clean to state or prove.* Rank \#9851. MSC 68V05 (Computer assisted proofs of proofs-by-exhaustion type), 05C15. arXiv math.CO, cs.DM. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In the discharging method, each vertex and face of a planar graph receives an initial charge whose total is strictly positive by Euler's formula, followed by local redistribution rules that conserve total charge.

**Problem.** If every element retaining positive charge after discharging must belong to a finite list of reducible configurations, then no minimal counterexample exists (as in the computer-assisted proof of the four color theorem).

**How the definition helps.** Because local transfers never change the global positive sum, at least one vertex or face must end with positive charge, reducing an infinite graph class to finite computer-verifiable reducibility checks (our own). The hard work is engineering discharging rules and checking hundreds of configurations by machine.

**Wikipedia:** [Discharging method (discrete mathematics)](https://en.wikipedia.org/wiki/Discharging_method_%28discrete_mathematics%29). It says: “During the Discharging Phase the charge at each face or vertex may be redistributed to nearby faces and vertices, as required by a set of discharging rules. However, each discharging rule maintains the sum of the charges.”

**Sources:**

- Appel &amp; Haken, Every Planar Map is Four Colorable (1977)

### Logical frameworks reduce object-logic provability to meta-type inhabitation

**Remember:** Declaring a logic's rules as a dependent-type signature lets one meta-checker verify proofs across many logics.

*Makes the theorem clean to state or prove.* Rank \#10369. MSC 68V30 (Mathematical knowledge management), 03B70. arXiv cs.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A logical framework (such as Edinburgh LF or Isabelle/Pure) embeds an object logic as a signature of constants and inference-rule types inside a higher-order dependent type theory, representing derivations as well-typed meta-terms.

**Problem.** Provability of a judgment in any represented object logic reduces faithfully to type inhabitation in the framework, allowing one trusted kernel to verify proofs across diverse logics.

**How the definition helps.** Encoding binders via higher-order abstract syntax and inference rules as dependent function types makes α-equivalence, substitution, and rule-application checking automatic properties of the framework's type checker (our own). The hard work is proving adequacy bijections between canonical framework terms and object-logic derivations.

**Wikipedia:** [Logical framework](https://en.wikipedia.org/wiki/Logical_framework). It says: “In logic, a logical framework provides a means to define (or present) a logic as a signature in a higher-order type theory in such a way that provability of a formula in the original logic reduces to a type inhabitation problem in the framework type theory.”

**Sources:**

- Harper, Honsell &amp; Plotkin, A Framework for Defining Logics (1993)

### Institutions axiomatize satisfaction invariance to transport proofs across logics

**Remember:** Axiomatizing satisfaction invariance along signature morphisms lets theorems and specs transfer across logics.

*Makes the theorem clean to state or prove.* Rank \#10908. MSC 68V30 (Mathematical knowledge management), 18C10. arXiv cs.LO, math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** An institution consists of a category of signatures, functors mapping signatures to sentences and models, and a satisfaction relation satisfying the satisfaction condition: M' ⊨ σ(φ) iff M'\|\_σ ⊨ φ for every signature morphism σ.

**Problem.** Modular specification structuring, refinement, and borrowing of theorems across theories and heterogeneous logics hold uniformly for any logical system satisfying the institution axioms.

**How the definition helps.** The satisfaction condition expresses that truth is invariant under change of notation, so entailment transfers along every theory morphism without ever peeking inside a logic's syntax or proof rules (our own). The hard work is constructing institution comorphisms bridging radically different logics.

**Wikipedia:** [Institution (computer science)](https://en.wikipedia.org/wiki/Institution_%28computer_science%29). It says: “The use of institutions makes it possible to develop concepts of specification languages (like structuring of specifications, parameterization, implementation, refinement, and development), proof calculi, and even tools in a way completely independent of the underlying logical system.”

**Sources:**

- Goguen &amp; Burstall, Institutions: Abstract Model Theory for Specification and Programming (1992)

### Byzantine 3f + 1 quorums force an honest node into every quorum overlap

**Remember:** With n ≥ 3f+1 nodes, any two (n−f) quorums share ≥ f+1 nodes, guaranteeing an honest witness against equivocation.

*Rules out counterexamples.* Rank \#5749. MSC 68W15 (Distributed algorithms), 68M14. arXiv cs.DC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Byzantine fault allows a faulty process to behave arbitrarily, including sending conflicting messages to different peers. Byzantine fault-tolerant consensus requires honest replicas to agree despite up to f Byzantine processes.

**Problem.** In asynchronous or unauthenticated networks, Byzantine consensus tolerating f faulty nodes requires n ≥ 3f + 1 total nodes, and quorums of size n − f prevent conflicting decisions.

**How the definition helps.** Quorums must have size at most n − f for liveness when f nodes stay silent; with n ≥ 3f + 1, any two such quorums overlap in at least n − 2f ≥ f + 1 replicas, ensuring at least one honest node witnesses any prior commit and refuses to equivocate (our own). The hard work is achieving view-change liveness under partial synchrony.

**Wikipedia:** [Byzantine fault](https://en.wikipedia.org/wiki/Byzantine_fault). It says: “A Byzantine fault is a condition of a system, particularly a distributed computing system, where a fault occurs such that different symptoms are presented to different observers, including imperfect information on whether a system component has failed.”

**Sources:**

- Lamport, Shostak &amp; Pease, The Byzantine Generals Problem (1982)

### Randomized rounding treats fractional LP optima as independent probabilities

**Remember:** Setting X<sub>i</sub> = 1 with probability x<sub>i</sub>\* matches expected LP cost automatically and lets Chernoff bound constraints.

*Makes the theorem clean to state or prove.* Rank \#9542. MSC 68W25 (Approximation algorithms), 68W20. arXiv cs.DS. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Randomized rounding solves a relaxed linear program to obtain fractional values x<sub>i</sub>\* ∈ \[0,1\] and independently sets each integer variable X<sub>i</sub> = 1 with probability x<sub>i</sub>\* (or a scaled function of x<sub>i</sub>\*).

**Problem.** Randomized rounding automatically matches the LP optimum in expectation and yields tight logarithmic or constant-factor approximations for set cover, MAX-SAT, and congestion routing.

**How the definition helps.** By linearity of expectation, E\[∑ c<sub>i</sub> X<sub>i</sub>\] = ∑ c<sub>i</sub> x<sub>i</sub>\* equals the fractional optimum immediately, while independence across coordinates lets Chernoff bounds control constraint violation probabilities (our own). The hard work is altering rounding curves (such as 1 − (1−x)<sup>k</sup>) or derandomizing via conditional expectations.

**Wikipedia:** [Randomized rounding](https://en.wikipedia.org/wiki/Randomized_rounding). It says: “The basic idea of randomized rounding is to convert an optimal solution of a relaxation of the problem into an approximately-optimal solution to the original problem. The resulting algorithm is usually analyzed using the probabilistic method.”

**Sources:**

- Raghavan &amp; Thompson, Randomized Rounding: A Technique for Provably Good Algorithms and Algorithmic Proofs (1987)

### Smoothed analysis replaces brittle worst-case complexity with perturbed expectation

**Remember:** Worst-case expected time under tiny Gaussian noise σ explains fast practical algorithms despite brittle worst cases.

*Makes the theorem clean to state or prove.* Rank \#7696. MSC 68W40 (Analysis of algorithms), 68W20. arXiv cs.DS, cs.CC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The smoothed complexity of an algorithm at noise scale σ is the maximum, over all adversarial inputs x, of its expected running time on a randomly perturbed input x + g where g is Gaussian noise of standard deviation σ.

**Problem.** Algorithms with exponential worst-case inputs—most famously the simplex method for linear programming—have smoothed complexity polynomial in input dimension and 1/σ.

**How the definition helps.** Bridging worst-case (σ → 0) and average-case analysis removes measure-zero pathological constructions like Klee–Minty cubes without assuming a benign global input distribution (our own). The hard work is proving that perturbed linear constraints have small shadow-vertex expected perimeter.

**Wikipedia:** [Smoothed analysis](https://en.wikipedia.org/wiki/Smoothed_analysis). It says: “Smoothed analysis is a hybrid of worst-case and average-case analyses that inherits advantages of both. It measures the expected performance of algorithms under slight random perturbations of worst-case inputs.”

**Sources:**

- Spielman &amp; Teng, Smoothed Analysis of Algorithms: Why the Simplex Algorithm Usually Takes Polynomial Time (2004)

### Ballot-numbered majorities guarantee Paxos consensus safety

**Remember:** Numbered proposals and intersecting majorities force higher ballots to inherit any previously chosen value.

*Rules out counterexamples.* Rank \#9006. MSC 68W15 (Distributed algorithms), 68M14. arXiv cs.DC. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Paxos ballot is a numbered proposal for a single value. A value is chosen when a majority of acceptors accepts the same ballot, not when its votes add up to a majority across ballots.

**Problem.** In single-decision Paxos, once a majority of acceptors accepts a ballot, every later ballot that a majority accepts carries the same value.

**How the definition helps.** Two majorities always share an acceptor (our own proof). A later ballot first collects promises from a majority, so one promise comes from an acceptor of the chosen ballot. That acceptor reports the chosen ballot or a higher one, and by induction every higher ballot carries the chosen value, which the proposer adopts. Votes split across ballots give no single ballot whose majority must meet the later one.

**Wikipedia:** [Paxos (computer science)](https://en.wikipedia.org/wiki/Paxos_%28computer_science%29). It says: “consensus is achieved when a majority of Acceptors accept the same identifier number (rather than the same value).”

**Sources:**

- [Leslie Lamport, Paxos Made Simple (2001)](https://www.microsoft.com/en-us/research/publication/paxos-made-simple/)

### Almost-sure termination lets consensus escape FLP impossibility

**Remember:** Relaxing guaranteed halting to probability-1 termination lets randomized protocols solve asynchronous consensus.

*Makes the theorem clean to state or prove.* Rank \#7760. MSC 68W15 (Distributed algorithms), 68W20, 68M14. arXiv cs.DC, cs.DS. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** In asynchronous consensus with crashes, randomized termination keeps agreement on a proposed input absolute but asks only that each correct process decides with probability one. This must hold under every admissible scheduler, which keeps stepping correct processes and delivering their messages but cannot see future coin flips.

**Problem.** No deterministic protocol solves consensus in an asynchronous system if even one process may crash (Fischer, Lynch and Paterson). Randomized consensus, with termination only with probability one, can be solved there when fewer than half the processes may crash.

**How the definition helps.** Almost-sure termination allows a probability-zero set of runs that never decide, so a single nondeciding execution is no longer a contradiction (our own explanation). FLP constructs such an execution for every deterministic protocol that tolerates one crash. Ben-Or’s randomized protocol terminates almost surely when fewer than half the processes may crash.

**Wikipedia:** [Consensus (computer science)](https://en.wikipedia.org/wiki/Consensus_%28computer_science%29). It says: “Randomized consensus algorithms can circumvent the FLP impossibility result by achieving both safety and liveness with overwhelming probability”

**Sources:**

- [M. J. Fischer, N. A. Lynch and M. S. Paterson, Impossibility of distributed consensus with one faulty process, Journal of the ACM 32 (1985) 374–382](https://doi.org/10.1145/3149.214121)
- [M. Ben-Or, Another advantage of free choice: completely asynchronous agreement protocols, PODC 1983](https://doi.org/10.1145/800221.806707)

### Higher-order abstract syntax inherits capture-free substitution

**Remember:** Encoding object binders as host-language functions delegates α-renaming and substitution to the metalanguage.

*True by definition.* Rank \#13403. MSC 68N18 (Functional programming and lambda calculus), 03B40. arXiv cs.LO, cs.PL. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Higher-order abstract syntax represents each binder of an object language, such as λx, by a function of the host language. The body of λx. M becomes a host function of x.

**Problem.** In a suitable encoding, applying the host function implements capture-free substitution for the encoded binder. Renaming a bound variable also leaves the encoding unchanged.

**How the definition helps.** Host application already performs capture-free substitution, and host alpha-equivalence already ignores bound names (our own explanation). An adequacy theorem shows that the encoding matches the intended object syntax and substitution.

**Wikipedia:** [Higher-order abstract syntax](https://en.wikipedia.org/wiki/Higher-order_abstract_syntax). It says: “by reusing the meta-level notion of binding, the encoding enjoys properties such as type-preserving substitution without the need to define or prove them.”

**Sources:**

- [F. Pfenning, C. Elliott, Higher-order abstract syntax, PLDI 1988](https://doi.org/10.1145/53990.54010)

### Rényi differential privacy makes adaptive composition strictly additive

**Remember:** Bounding order-α Rényi divergence lets likelihood moments multiply cleanly so adaptive privacy losses simply add.

*Makes the theorem clean to state or prove.* Rank \#13001. MSC 68P27 (Privacy of data), 94A17. arXiv cs.CR, cs.LG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** For α &gt; 1, the Rényi divergence of laws P and Q is Dα(P,Q) = log E<sub>Q</sub>\[(dP/dQ)ᵅ\]/(α − 1). It is infinite unless P is absolutely continuous with respect to Q. A mechanism is (α, ε)-Rényi differentially private, or (α, ε)-RDP, if Dα(P,Q) ≤ ε for every ordered pair of output laws from neighboring databases.

**Problem.** For fixed α &gt; 1, suppose the first step is (α, ε₁)-RDP and the second is (α, ε₂)-RDP conditional on each possible first output. Then the two steps together are (α, ε₁ + ε₂)-RDP.

**How the definition helps.** Joint likelihood ratios multiply even when the second step depends on the first output, so α-moments can be bounded one step at a time (our own proof). Given any first output, the second ratio’s α-moment is at most exp((α − 1)ε₂), and averaging against the first ratio’s α-power multiplies this by at most exp((α − 1)ε₁). Taking the logarithm and dividing by α − 1 gives ε₁ + ε₂.

**Paper or page:** [Winning the NIST Contest: A scalable and general approach to differentially private synthetic data](https://arxiv.org/abs/2108.04978v1), [Shuffle Gaussian Mechanism for Differential Privacy](https://arxiv.org/abs/2206.09569v2). It says: “Let 𝓜₁ : 𝒟 → ℛ₁ be (α, γ₁)-RDP and 𝓜₂ : 𝒟 × ℛ₁ → ℛ₂ be (α, γ₂)-RDP. Then the mechanism 𝓜 = 𝓜₂(D, 𝓜₁(D)) is (α, γ₁ + γ₂)-RDP.”

**Sources:**

- [Ryan McKenna, Gerome Miklau, Daniel Sheldon, Winning the NIST Contest: A scalable and general approach to differentially private synthetic data, Journal of Privacy and Confidentiality 11 (2021), arXiv:2108.04978](https://doi.org/10.29012/jpc.778)
- [Shuffle Gaussian Mechanism for Differential Privacy, arXiv:2206.09569 (2022)](https://arxiv.org/abs/2206.09569v2)

### Natural proofs explain why combinatorial barriers cannot separate P from NP

**Remember:** Defining a lower-bound property as large and constructive turns it into a distinguisher breaking pseudorandomness.

*Makes the theorem clean to state or prove.* Rank \#5670. MSC 68Q06 (Networks and circuits as models of computation; circuit complexity), 68Q17. arXiv cs.CC, cs.CR. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A combinatorial property of Boolean truth tables is natural against a circuit class C if it holds for no function in C (usefulness), holds for at least a non-negligible fraction of all truth tables (largeness), and can be decided in time polynomial in truth-table size (constructivity).

**Problem.** If exponentially strong pseudorandom function generators exist, no natural proof can prove super-polynomial circuit lower bounds (P/poly ≠ NP) (Razborov–Rudich).

**How the definition helps.** Any natural property immediately serves as a polynomial-time distinguisher: it accepts a random function with high probability by largeness, yet rejects every efficiently computable pseudorandom function by usefulness, contradicting pseudorandomness in one step (our own). Constructing non-natural lower-bound techniques remains a central open challenge (our own).

**Wikipedia:** [Natural proof](https://en.wikipedia.org/wiki/Natural_proof). It says: “While these proofs are in some sense "natural", it can be shown (assuming a widely believed conjecture on the existence of pseudorandom functions) that no such proof can possibly be used to solve the P vs. NP problem.”

**Sources:**

- A. A. Razborov, S. Rudich, Natural proofs, J. Comput. System Sci. 55 (1997), 24–35

### Institutions make algebraic specification modular across arbitrary logics

**Remember:** Axiomatizing logics via signatures, sentences, models, and satisfaction makes specification structuring logic-free.

*Makes the theorem clean to state or prove.* Rank \#13124. MSC 68Q65 (Abstract data types; algebraic specification), 03C95. arXiv cs.LO, cs.SE. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Goguen and Burstall's institution abstracts a logical system as a category of signatures, a sentence functor, a contravariant model functor, and a satisfaction relation obeying the satisfaction condition: truth is invariant under signature change.

**Problem.** Specification structuring operations—union, renaming, hiding, parameterization, and refinement—can be proved sound once and for all independently of whether the underlying logic is equational, first-order, modal, or higher-order.

**How the definition helps.** Requiring M' ⊨ σ(φ) ⇔ M'\|\_σ ⊨ φ whenever signatures translate along σ lets colimits of signatures compose modular specifications uniformly without inspecting syntax or proof rules of any specific logic (our own). Verifying exactness and Craig interpolation for a concrete institution remains logic-specific (our own).

**Wikipedia:** [Institution (computer science)](https://en.wikipedia.org/wiki/Institution_%28computer_science%29). It says: “The use of institutions makes it possible to develop concepts of specification languages (like structuring of specifications, parameterization, implementation, refinement, and development), proof calculi, and even tools in a way completely independent of the underlying logical system.”

**Sources:**

- J. A. Goguen, R. M. Burstall, Institutions: abstract model theory for specification and programming, J. ACM 39 (1992), 95–146

### Multicalibrated omnipredictors serve many loss functions at once

**Remember:** Calibrating across a function class lets one forecast post-process optimally for every convex loss at once.

*Makes the theorem clean to state or prove.* Rank \#12956. MSC 68Q32 (Computational learning theory), 62C05. arXiv cs.LG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A forecast p of a binary outcome is an ε-omnipredictor for rules C and losses ℒ if it serves every loss in ℒ after postprocessing. That is, each loss ℓ in ℒ has a postprocessing function kℓ of the forecast. The expected loss of kℓ(p(X)) must be at most ε above the infimum expected loss over C.

**Problem.** A forecast that is approximately multicalibrated for C is an omnipredictor for C, for the loss families covered by the paper. Multicalibrated means that, at each forecast value, the forecast error is nearly uncorrelated with every rule in C.

**How the definition helps.** The definition permits a different decision rule for each loss while requiring one forecast for the whole family (our own explanation). The paper’s multicalibration-to-omniprediction theorem supplies the error bound for its admissible loss families.

**Paper or page:** [Omnipredictors](https://arxiv.org/abs/2109.05389v1). It says: “Once the loss function is set, the outputs of the predictor can be post-processed (a simple univariate data-independent transformation of individual predictions) to do well compared with any hypothesis from the class”

**Sources:**

- [Parikshit Gopalan, Adam Tauman Kalai, Omer Reingold, Vatsal Sharan, Udi Wieder, Omnipredictors, arXiv:2109.05389v1 (2021)](https://arxiv.org/abs/2109.05389v1)

### The later modality gives guarded fixed points without inconsistency

**Remember:** Shifting step-indexed types by one tick via ▷A makes contractive recursion yield unique fixed points safely.

*Rules out counterexamples.* Rank \#12876. MSC 68Q55 (Semantics in the theory of computing), 03B38, 03D65. arXiv cs.LO, math.LO. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** In the topos-of-trees model, a type A is a sequence of sets A(0), A(1), … with restriction maps from each stage to the one before. The delayed type ▷A is A shifted up one stage, with a singleton at stage zero. The map next: A → ▷A restricts each stage to the previous one.

**Problem.** At every type A, each map f from ▷A to A has a guarded fixed point satisfying fix(f) = f(next(fix(f))). Synthetic guarded domain theory with this operator has a consistent model.

**How the definition helps.** A map f from ▷A to A computes stage n + 1 of A from stage n (our own model argument). So the fixed point is built stage by stage from the singleton, and naturality makes the stages compatible. Unguarded Boolean negation has no fixed point, but its type Bool → Bool is not of the form ▷A → A. This model of the theory proves consistency.

**nLab:** [synthetic guarded domain theory](https://ncatlab.org/nlab/show/synthetic+guarded+domain+theory). It says: “yields a restricted fixed-point operator fix : (▷A → A) → A at all types A, which is consistent when viewing this theory as a logical framework.”

**Sources:**

- [Lars Birkedal, Rasmus Ejlers Møgelberg, Jan Schwinghammer, Kristian Støvring, First steps in synthetic guarded domain theory: step-indexing in the topos of trees, Logical Methods in Computer Science 8(4) (2012), arXiv:1208.3596](https://arxiv.org/abs/1208.3596)

### Least stream solutions make Kahn networks schedule-independent

**Remember:** Modeling FIFO stream networks as continuous maps makes their least fixed point invariant across all fair schedules.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12971. MSC 68Q85 (Models and methods for concurrent and distributed computing (process algebras, bisimulation, transition nets, etc.)), 68Q55. arXiv cs.DC, cs.LO. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A Kahn network connects deterministic processes by unbounded first-in-first-out channels, each with one writer and one reader. Reads block until data arrive and a process cannot test for an empty channel, so it is a monotone function on streams ordered by extension. The network denotes the least solution of its channel equations.

**Problem.** For fixed inputs and initial channel data, every fair run of a Kahn network produces the same streams. A fair run does not postpone a process forever when it can keep taking steps.

**How the definition helps.** Kahn’s principle identifies the streams of every fair execution with the least solution of the same equations (our own explanation). That solution is the limit of iteration from empty streams, and fair scheduling eventually produces every finite prefix of it.

**Wikipedia:** [Kahn process networks](https://en.wikipedia.org/wiki/Kahn_process_networks). It says: “Due to these key restrictions, the resulting process network exhibits deterministic behavior that does not depend on the timing of computation nor on communication delays.”

**Sources:** none listed.

### Homotopy type theory makes equivalence transport structural via paths

**Remember:** Treating types as spaces and identities as paths makes univalence transport all properties across equivalences.

*Makes the theorem clean to state or prove.* Rank \#1398. MSC 68V20 (Formalization of mathematics in connection with theorem provers), 03B38. arXiv math.LO, math.AT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Homotopy type theory interprets Martin-Löf's identity type a =<sub>A</sub> b as the space of paths from a to b in a topological space A, extended by Voevodsky's univalence axiom identifying type equivalence (A ≃ B) with type identity (A = B).

**Problem.** In univalent foundations, every mathematical construction and theorem formulated in type theory is automatically invariant under equivalence of structures without manually proving isomorphism-invariance lemmas.

**How the definition helps.** Because Martin-Löf's path induction transports any property along an identity p : A = B, equating equivalences with identities turns structure transport into ordinary substitution (our own). The hard work is giving univalence constructive computational meaning (e.g., cubical type theory).

**Wikipedia:** [Homotopy type theory](https://en.wikipedia.org/wiki/Homotopy_type_theory). It says: “homotopy type theory (HoTT) includes various lines of development of intuitionistic type theory, based on the interpretation of types as objects to which the intuition of (abstract) homotopy theory applies.”

**Sources:**

- The Univalent Foundations Program, Homotopy Type Theory: Univalent Foundations of Mathematics (2013)
