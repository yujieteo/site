### Clock trees give ultrametric distances

**Remember:** A clock tree is a rooted tree with edge lengths where every tip lies at the exact same distance from the root.

*Rules out counterexamples.* MSC 92B10 (Taxonomy, cladistics, statistics in mathematical biology). arXiv q-bio.PE. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A clock tree is a rooted tree with edge lengths in which every tip is at the same distance from the root. This models a strict evolutionary clock with all tips sampled at one time.

**Problem.** For any three tips of a clock tree with positive edge lengths, the largest two pair distances are equal. Its tip distances are therefore an ultrametric.

**How the definition helps.** The distance between two tips is twice the height of their most recent common ancestor above the tips (our own). Among three tips, two pairs share the oldest common ancestor, so their distances tie for largest (our own). This tie is the ultrametric inequality: each distance is at most the larger of the other two (our own). A three-tip star with edge lengths 1, 2 and 3 gives distances 3, 4 and 5 instead (our own).

**Paper or page:** [Hit and Run Sampling from Tropically Convex Sets](https://arxiv.org/abs/2209.15045v1). It says: “Then, u is an ultrametric if and only if T is an equidistant tree.”

**Sources:**

- [Peter Buneman, A note on the metric properties of trees (1974).](https://doi.org/10.1016/0095-8956(74)90047-1)

### Fitch sets count minimum changes

**Remember:** On a rooted binary tree with fixed leaves, a vertex's Fitch set holds every state it takes in some subtree assignment with the fewest edge changes.

*True by definition.* MSC 92B10 (Taxonomy, cladistics, statistics in mathematical biology). arXiv q-bio.PE, q-bio.QM. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Take a rooted binary tree with known leaf states, where a change is an edge whose two ends have different states. The Fitch set of a vertex holds every state that the vertex takes in some assignment with the fewest changes within its subtree.

**Problem.** The Fitch set of a vertex is the intersection of its two children's Fitch sets if that is nonempty, and their union otherwise. The number of vertices where the union is used equals the smallest possible number of changes on the tree.

**How the definition helps.** A parent state in a child's Fitch set adds no change for that child, and any other parent state adds exactly one, on the joining edge (our own). So if some state lies in both child sets, exactly those states are cheapest, at no extra charge (our own). Otherwise the states in either set are cheapest, at one extra change (our own). Keeping a single minimizing state instead of the whole set can overcount (our own).

**Wikipedia:** [Ancestral reconstruction](https://en.wikipedia.org/wiki/Ancestral_reconstruction). It says: “if the intersection is the empty set, then it is the set union.”

**Sources:**

- [W. M. Fitch, Toward Defining the Course of Evolution: Minimum Change for a Specific Tree Topology (1971)](https://doi.org/10.2307/2412116)

### Split counts give a tree metric

**Remember:** The Robinson–Foulds distance between two unrooted trees on the same labeled tips counts the edge-cut tip bipartitions appearing in exactly one tree.

*True by definition.* MSC 92B10 (Taxonomy, cladistics, statistics in mathematical biology). arXiv q-bio.PE. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For two unrooted evolutionary trees on the same labeled tips, list each tree’s splits, the two-part partitions of the tips made by cutting one edge. The Robinson–Foulds distance is the number of splits that appear in exactly one list.

**Problem.** This distance is a metric on unweighted trees with the same labeled tips and no degree-two internal nodes. Identify trees when an isomorphism preserves their tip labels.

**How the definition helps.** Each tree becomes a 0–1 list over all possible splits, and the distance counts unequal entries, so the triangle inequality holds as for Hamming distance (our own). Distance zero identifies the trees by the theorem that a tree’s splits determine it (our own).

**Wikipedia:** [Robinson–Foulds metric](https://en.wikipedia.org/wiki/Robinson%E2%80%93Foulds_metric). It says: “the number of splits that differ between a pair of trees”

**Sources:**

- [D. F. Robinson and L. R. Foulds, Comparison of phylogenetic trees (1981).](https://doi.org/10.1016/0025-5564(81)90043-2)

### Tree splits explain four-point ties

**Remember:** The distance between two tips in an evolutionary tree sums the lengths of their path edges, the edges whose removal separates them.

*True by definition.* MSC 92B10 (Taxonomy, cladistics, statistics in mathematical biology). arXiv q-bio.PE. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The distance between two tips of an evolutionary tree is the total length of the edges on their path, that is, of the edges whose removal separates the two tips.

**Problem.** For four distinct tips, sum the two distances in each of the three possible pairings. The largest sum occurs at least twice in any tree with nonnegative edge lengths.

**How the definition helps.** Each pairing sum counts every edge once for each of its pairs that the edge separates (our own). An edge that cuts one of the four tips from the other three adds its length to all three sums (our own). All edges that split the four tips two against two give the same split, because tree splits are compatible (our own). Those edges add twice their length to the two crossing pairings and nothing to the third, so the crossing sums tie for largest (our own).

**Paper or page:** [Tropical Grassmannian and Tropical Linear Varieties from phylogenetic trees](https://arxiv.org/abs/1312.0752v2). It says: “the maximum of three number is achieved at least twice D({i,j}) + D({k,l}), D({i,k}) + D({j,l}) and D({i,l}) + D({j,k}).”

**Sources:**

- [Peter Buneman, A note on the metric properties of trees (1974).](https://doi.org/10.1016/0095-8956(74)90047-1)

### Single-neuron updates prevent Hopfield cycles

**Remember:** A finite ±1 Hopfield network has symmetric loopless weights, pair energy −∑<sub>i&lt;j</sub> w<sub>ij</sub>s<sub>is</sub><sub>j</sub>, and asynchronous one-neuron updates to input sign, fixed at zero input.

*Rules out counterexamples.* MSC 92B20 (Neural networks for/in biological studies, artificial life and related topics). arXiv q-bio.NC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Hopfield network has finitely many neurons with states ±1, symmetric weights between pairs, and no self-connections. An asynchronous update sets one neuron to the sign of its weighted input and keeps its state at zero input. The energy of a state is minus the sum, over pairs of neurons, of the weight times the product of the two states.

**Problem.** If asynchronous updates visit every neuron infinitely often, the network eventually reaches a state that no update changes.

**How the definition helps.** Because weights are symmetric and only one neuron moves, a flip changes the energy by minus the neuron's input times its state change, which is negative (our own). The energy takes finitely many values, so only finitely many flips occur (our own). After the last flip, repeated visits show that every neuron agrees with its input, so the state is fixed (our own). Under simultaneous updates, two positively coupled neurons in opposite states swap forever (our own).

**Wikipedia:** [Hopfield network](https://en.wikipedia.org/wiki/Hopfield_network). It says: “The constraint that weights are symmetric guarantees that the energy function decreases monotonically while following the activation rules.”

**Sources:**

- [J. J. Hopfield, Neural networks and physical systems with emergent collective computational abilities (1982)](https://doi.org/10.1073/pnas.79.8.2554)
- [J. Bruck, On the convergence properties of the Hopfield model (1990)](https://doi.org/10.1109/5.58341)

### Crossover distances add across intervals

**Remember:** Genetic distance in morgans is the expected crossover count between two markers, while recombination fraction is the probability they come from different parental chromosomes.

*True by definition.* MSC 92D10 (Genetics and epigenetics). arXiv q-bio.GN, q-bio.PE. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Genetic distance in morgans is the expected number of crossovers, exchanges of segments between paired chromosomes, between two markers on a transmitted chromosome. The recombination fraction is instead the probability that the two markers come from different parental chromosomes.

**Problem.** Genetic distances add across adjacent intervals. If the crossover count has a Poisson distribution with mean d, the recombination fraction equals (1 − exp(−2d))/2.

**How the definition helps.** Crossover counts on adjacent intervals add on each chromosome, so their expectations add without any independence assumption (our own). The markers come from different parental chromosomes exactly when the count N is odd (our own). For a Poisson count with mean d, E\[(−1)ᴺ\] = exp(−2d), and this equals one minus twice the probability of an odd count (our own).

**Wikipedia:** [Centimorgan](https://en.wikipedia.org/wiki/Centimorgan). It says: “the distance in centimorgans does not correspond exactly to the probability of genetic recombination.”

**Sources:** none listed.

### Linkage excess decays geometrically

**Remember:** Linkage disequilibrium D equals the joint chromosome frequency of two variants minus the product of their separate frequencies.

*True by definition.* MSC 92D10 (Genetics and epigenetics). arXiv q-bio.PE. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Linkage disequilibrium D is the frequency of chromosomes carrying both chosen variants at two positions, minus the product of the two variants’ separate frequencies. It measures the excess over independent pairing.

**Problem.** In a deterministic random-mating model with no selection, mutation or migration, D becomes (1 − c)D each generation. Here c is the fixed fraction of reproductive cells in which recombination separates the two positions.

**How the definition helps.** Let p and q be the two variants' frequencies and J the frequency of chromosomes carrying both. Each generation, recombinant chromosomes carry both variants with the independent frequency pq, and the others keep the joint frequency J (our own). So J′ = (1 − c)J + cpq while p and q stay fixed, and subtracting pq gives D′ = (1 − c)D (our own).

**Wikipedia:** [Linkage disequilibrium](https://en.wikipedia.org/wiki/Linkage_disequilibrium). It says: “recombination is expected to decrease the value of D in each generation by a factor (1 - c)”

**Sources:** none listed.

### Relative fitness isolates selection

**Remember:** When each descendant has one ancestor and at least one exists, an ancestor's relative fitness is its descendant count divided by the mean count per ancestor.

*True by definition.* MSC 92D15 (Problems related to evolution). arXiv q-bio.PE. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Assign each descendant to one ancestor, and assume at least one descendant exists. An ancestor’s relative fitness is its descendant count divided by the mean count per ancestor, so relative fitnesses average to one (our own).

**Problem.** The change in mean trait equals the covariance of relative fitness with ancestral trait, plus the average of relative fitness times the change from each ancestor’s trait to its descendants’ mean trait. Both averages weight ancestors equally, and childless ancestors add zero.

**How the definition helps.** Because relative fitness has mean one, the fitness-weighted ancestral mean differs from the plain mean by exactly the covariance (our own). Adding and subtracting this weighted mean splits the change into that covariance and the change within families (our own). Predicting either term still needs a model of reproduction and transmission (our own).

**Wikipedia:** [Price equation](https://en.wikipedia.org/wiki/Price_equation). It says: “The equation uses a covariance between a characteristic and fitness, to give a mathematical description of evolution and natural selection.”

**Sources:**

- [George R. Price, Selection and Covariance (1970).](https://doi.org/10.1038/227520a0)

### Log populations preserve volume

**Remember:** In a Lotka–Volterra system without self-terms, each species' per capita growth rate is a constant plus multiples of other species' sizes, and log coordinates are log sizes.

*True by definition.* MSC 92D25 (Population dynamics (general)). arXiv math.DS, q-bio.PE. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In a Lotka–Volterra system, each species' per capita growth rate is a constant plus multiples of the species' sizes. Assume that no growth rate has a term in its own species' size. The log coordinates of the system are the logarithms of the population sizes.

**Problem.** The flow preserves ordinary volume in log coordinates wherever the solutions exist and stay positive.

**How the definition helps.** The velocity of each log coordinate is that species' per capita growth rate, which does not depend on the coordinate itself (our own). So the divergence is zero, and Liouville's theorem gives preservation of volume in log coordinates (our own). In population coordinates, the same volume weights each region by the reciprocal product of the population sizes (our own).

**Paper or page:** [On a quadratic Poisson algebra and integrable Lotka-Volterra systems with solutions in terms of Lambert's W function](https://arxiv.org/abs/2408.14720v2). It says: “with aᵢᵢ = 0 are measure preserving with density M = (∏ᵢ₌₁ⁿ xᵢ)⁻¹.”

**Sources:**

- [Peter H. van der Kamp, D. I. McLaren and G. R. W. Quispel, On a quadratic Poisson algebra and integrable Lotka-Volterra systems with solutions in terms of Lambert's W function (2024).](https://arxiv.org/abs/2408.14720v2)

### Reproductive value gives exact growth

**Remember:** For an age projection matrix A with dominant eigenvalue λ, reproductive values form a positive left eigenvector w with wA = λw, and the weighted total dots w with age counts.

*True by definition.* MSC 92D25 (Population dynamics (general)). arXiv q-bio.PE, math.DS. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** An age projection matrix A sends the vector of age counts at one step to the vector at the next step. Its reproductive values are the entries of a positive left eigenvector w for its dominant eigenvalue λ, so wA = λw (our own). The weighted total adds each age count times its reproductive value.

**Problem.** For a primitive age projection matrix, the weighted total grows by its dominant eigenvalue every step, from any starting age distribution. Primitive means that some power of the matrix has strictly positive entries.

**How the definition helps.** Since wA = λw, one step multiplies the weighted total by exactly λ, from any starting age counts (our own). The Perron–Frobenius theorem supplies the positive w for a primitive matrix, and the age model ties it to discounted future offspring (our own). The plain head count’s growth factor generally approaches λ only in the limit (our own).

**Wikipedia:** [Reproductive value (population genetics)](https://en.wikipedia.org/wiki/Reproductive_value_%28population_genetics%29). It says: “he proposed that future offspring be discounted at the rate of growth of the population”

**Sources:**

- [Ronald A. Fisher, The Genetical Theory of Natural Selection (1930).](https://doi.org/10.5962/bhl.title.27468)
- [P. H. Leslie, On the use of matrices in certain population mathematics (1945).](https://doi.org/10.1093/biomet/33.3.183)

### Effective reproduction locates infection peaks

**Remember:** In the closed SIR model S′ = −βSI, I′ = βSI − γI with β, γ &gt; 0, the effective reproduction number is R = βS/γ, transmission rate per infected divided by recovery rate.

*True by definition.* MSC 92D30 (Epidemiology). arXiv q-bio.PE. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The closed SIR model is S′ = −βSI, I′ = βSI − γI, where S and I count susceptible and infected people and β, γ &gt; 0 are constants. Its effective reproduction number is R = βS/γ, the transmission rate per infected person divided by the recovery rate.

**Problem.** If I starts positive and R starts above one, I has a unique peak when R reaches one.

**How the definition helps.** Since I′ = γI(R − 1), infections grow exactly while R &gt; 1 (our own). S only decreases, so R falls through one at most once, and I′ changes sign there from positive to negative (our own). While R ≥ 1, I stays above its positive start, so S decreases at least at the fixed rate γI(0) and reaches γ/β in finite time (our own).

**Paper or page:** [The SIR model of an epidemic](https://arxiv.org/abs/2104.12029). It says: “The peak infection takes place when the effective reproduction number r₀ S = 1.”

**Sources:**

- [The SIR model of an epidemic](https://arxiv.org/abs/2104.12029)

### Effective diversity scales with replication

**Remember:** Order-one Hill diversity is exp(H) for Shannon entropy H = −∑ p ln p over positive species frequencies p, equaling the count of equally common species giving entropy H.

*True by definition.* MSC 92D40 (Ecology). arXiv q-bio.QM. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For each species with positive frequency p, form −p ln p and sum over species to obtain Shannon entropy H. Define order-one Hill diversity as exp(H), the number of equally common species that would give the same entropy.

**Problem.** Pool equally weighted communities with disjoint species and the same species frequency pattern. The pooled order-one Hill diversity equals the diversity of one community times the number of communities.

**How the definition helps.** Exponentiation turns the additive entropy increase into a multiplicative change in diversity (our own). Pooling m equal communities replaces each frequency p with m copies of p/m because the species sets are disjoint (our own). Substitution in the entropy sum adds ln m, so the effective number of species grows by a factor of m (our own).

**Wikipedia:** [Diversity index](https://en.wikipedia.org/wiki/Diversity_index). It says: “Hill numbers of order q or effective number of species”

**Sources:**

- [Lou Jost, Entropy and diversity (2006).](https://doi.org/10.1111/j.2006.0030-1299.14714.x)

### Weighted contrasts give independent comparisons

**Remember:** With branch-length variance tip-to-root, sisters x, y of variances a, b give independent contrast (x − y)/√(a + b) and parent (bx + ay)/(a + b) of variance ab/(a + b) plus its branch.

*True by definition.* MSC 92B10 (Taxonomy, cladistics, statistics in mathematical biology), 92B15. arXiv q-bio.QM. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Independent contrasts are computed from the tips of a tree toward the root, where each branch adds trait variance equal to its length. For sister estimates x, y with variances a, b, the contrast is (x − y)/√(a + b). Their parent gets the weighted mean (bx + ay)/(a + b), with variance ab/(a + b) plus the variance of the branch above the parent.

**Problem.** Suppose changes on separate branches are independent centered Gaussian variables with variance equal to the positive branch length. Then the contrasts are independent centered Gaussian variables with variance one.

**How the definition helps.** Each contrast cancels the common ancestral value, and the weights make it have zero covariance with the mean passed up (our own). Jointly Gaussian variables with zero covariance are independent (our own). An unweighted mean lacks this property when the variances differ (our own). The updated variance lets the same argument repeat at each parent (our own).

**Wikipedia:** [Phylogenetic comparative methods](https://en.wikipedia.org/wiki/Phylogenetic_comparative_methods). It says: “transform the original tip data (mean values for a set of species) into values that are statistically independent and identically distributed.”

**Sources:**

- [J. Felsenstein, Phylogenies and the Comparative Method (1985)](https://doi.org/10.1086/284325)

### Spike edit costs vary continuously

**Remember:** The Victor–Purpura distance at q ≥ 0 minimizes unpaired spikes plus q times total displacement over chronological spike pairings.

*True by definition.* MSC 92C20 (Neural biology). arXiv q-bio.NC, q-bio.QM. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For two finite spike trains, pair any subsets of their spikes one-to-one in chronological order. The Victor–Purpura distance at q ≥ 0 minimizes the number of unpaired spikes plus q times total absolute timing displacement over all such pairings.

**Problem.** For trains with at most one spike at each integer time from 0 to T, the distance is Lipschitz in q ≥ 0. Its change is at most T(T + 1) ÷ 2 times the absolute change in q.

**How the definition helps.** Each pairing’s cost is affine in q with slope equal to its total displacement, and a minimum of such functions is Lipschitz with the largest slope (our own). With k pairs matched in order, the two times in each pair differ by at most T + 1 − k (our own). So the total displacement is at most k(T + 1 − k) ≤ T(T + 1)/2 (our own).

**Paper or page:** [A Persistent Homology Pipeline for the Analysis of Neural Spike Train Data](https://arxiv.org/abs/2512.08637). It says: “Let 𝖲 and 𝖲′ be two spike trains over the time domain X = {0, 1, 2, …, T}. For any q,q′ ≥ 0, we have \|VP<sub>q</sub>(𝖲, 𝖲′) − VP<sub>q</sub>′(𝖲, 𝖲′)\| ≤ T(T+1)/2 \|q−q′\|”

**Sources:**

- [A Persistent Homology Pipeline for the Analysis of Neural Spike Train Data](https://arxiv.org/abs/2512.08637)

### Harmonic normalization removes sample-size bias

**Remember:** Watterson's estimator for n ≥ 2 gene copies divides the count of differing sites by 1 + 1/2 + ⋯ + 1/(n − 1).

*True by definition.* MSC 92D10 (Genetics and epigenetics), 92B15. arXiv q-bio.PE, q-bio.GN. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Sample n ≥ 2 gene copies from one randomly mating population of constant size, and count the sites where at least two copies differ. Watterson's estimator divides this count by the harmonic sum H = 1 + 1/2 + ⋯ + 1/(n − 1) (our own).

**Problem.** Assume the standard neutral coalescent without recombination, with mutations at a constant rate, each at a new site. Then the estimator has expectation θ, the population-scaled mutation rate for the sequence.

**How the definition helps.** The expected count is θ/2 times the expected total tree length, measured in units where each pair of lines merges at rate one (our own). A stage with k lines lasts 2/\[k(k − 1)\] on average and so adds 2/(k − 1) to that length (our own). Summing gives θH, so dividing by H leaves θ (our own).

**Wikipedia:** [Watterson estimator](https://en.wikipedia.org/wiki/Watterson_estimator). It says: “When its assumptions are met, the estimator is unbiased”

**Sources:**

- [G. A. Watterson, On the number of segregating sites in genetical models without recombination (1975)](https://doi.org/10.1016/0040-5809(75)90020-9)

### Evolutionary stability rejects neutral ties

**Remember:** A strategy is evolutionarily stable if no alternative outscores it against itself, and it outscores any tying alternative against that alternative.

*Rules out counterexamples.* MSC 92D15 (Problems related to evolution). arXiv q-bio.PE, math.DS. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A strategy of a symmetric game is evolutionarily stable if it earns more than each alternative in a population with a small enough positive share of that alternative. Equivalently, it does at least as well against itself as any alternative does, and in a tie it does strictly better against the alternative.

**Problem.** Under replicator dynamics, each strategy’s share grows at its payoff minus the mean payoff. Every evolutionarily stable strategy of a finite symmetric two-player game is then locally asymptotically stable.

**How the definition helps.** Evolutionary stability gives the resident a strict payoff advantage over every nearby population mix (our own). Under replicator dynamics, relative entropy from the resident to the population then strictly decreases, a local Lyapunov function that proves attraction and stability (our own). If only mutual B earns one, all-A is a Nash equilibrium but a rare B grows (our own).

**Wikipedia:** [Evolutionarily stable strategy](https://en.wikipedia.org/wiki/Evolutionarily_stable_strategy). It says: “the population of players who continue to play strategy S has an advantage when playing against T.”

**Sources:**

- [John Maynard Smith and George R. Price, The Logic of Animal Conflict (1973).](https://doi.org/10.1038/246015a0)
- [Peter D. Taylor and Leo B. Jonker, Evolutionary stable strategies and game dynamics (1978).](https://doi.org/10.1016/0025-5564(78)90077-9)

### Weak reversibility excludes one-way sinks

**Remember:** A reaction network is weakly reversible if every complex arrow lies on a directed cycle, with deficiency counting complexes minus components minus reaction-span dimension.

*Rules out counterexamples.* MSC 92E20 (Classical flows, reactions, etc. in chemistry), 92C42. arXiv q-bio.MN. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A complex is the combination of species on one side of a reaction arrow. A reaction network is weakly reversible if every arrow between complexes lies on a directed cycle of arrows. Its deficiency is the number of complexes, minus the number of connected components of the reaction graph, minus the dimension spanned by the reaction change vectors.

**Problem.** Suppose each reaction rate equals a positive constant times the product of reactant concentrations raised to their reaction coefficients. Every weakly reversible network of deficiency zero then has a positive equilibrium where incoming and outgoing rates balance at each complex.

**How the definition helps.** A return path excludes complexes that can only lose material through a one-way reaction (our own). For example, A → B has deficiency zero but no equilibrium with A positive (our own). The deficiency-zero theorem proves existence for every choice of positive rate constants (our own).

**Paper or page:** [Advancing Mathematical Epidemiology and Chemical Reaction Network Theory via Synergies Between Them](https://arxiv.org/abs/2411.00488). It says: “𝒩 admits a “complex-balanced” equilibrium, and all its equilibria are complex-balanced.”

**Sources:**

- [Advancing Mathematical Epidemiology and Chemical Reaction Network Theory via Synergies Between Them](https://arxiv.org/abs/2411.00488)

### Any orchard cherry reduction works

**Remember:** A rooted binary network is orchard if cherry reductions shrink it to one leaf by deleting a sibling leaf or cutting one leaf's branching parent to another's two-parent vertex.

*Makes the theorem clean to state or prove.* MSC 92B10 (Taxonomy, cladistics, statistics in mathematical biology). arXiv q-bio.PE. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A cherry reduction either deletes one of two leaves sharing a parent, or cuts the edge from one leaf's branching parent to the other leaf's two-parent vertex. Vertices left with one parent and one child, and a root left with one child, are then suppressed. A rooted binary network is orchard if some sequence of cherry reductions shrinks it to one leaf.

**Problem.** Every maximal sequence of cherry reductions in an orchard network ends at one leaf.

**How the definition helps.** The key step proves that any legal reduction of an orchard network leaves an orchard network (our own). Each move shrinks the network, and every nontrivial orchard network has another move, so no maximal sequence gets stuck (our own).

**Paper or page:** [Defining phylogenetic networks using ancestral profiles](https://arxiv.org/abs/2012.00109). It says: “Let 𝒩 be an orchard network, and let 𝒩 = 𝒩₀, 𝒩₁, …, 𝒩ₗ be a maximal cherry-reduction sequence. Then this sequence is complete.”

**Sources:**

- [Defining phylogenetic networks using ancestral profiles](https://arxiv.org/abs/2012.00109)

### Child labels identify tree-child networks

**Remember:** A network is tree-child if every vertex with children has a single-parent child, and its cover lists each such vertex's set of child labels.

*True by definition.* MSC 92B10 (Taxonomy, cladistics, statistics in mathematical biology). arXiv q-bio.PE. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A network is tree-child if every vertex with children has a child with exactly one parent. The paper encodes a network by its cover: the collection of sets of children's labels, one set for each vertex with children.

**Problem.** For networks admitting this encoding, the network is tree-child exactly when every set of its cover contains a label occurring only once in the cover.

**How the definition helps.** A label occurs in the cover once for each parent of its vertex (our own). So a child with one parent is a label that occurs once, and tree-child asks for such a label in every set (our own). The work lies in the paper's bijection between these covers and the networks that admit the labeling (our own).

**Paper or page:** [Phylogenetic network classes through the lens of expanding covers](https://arxiv.org/abs/2306.06519v2). It says: “Tree-child networks are in bijection with expanding covers for which each set contains an integer that appears exactly once in the cover.”

**Sources:**

- [Andrew Francis, Daniele Marchei and Mike Steel, Phylogenetic network classes through the lens of expanding covers (2024).](https://arxiv.org/abs/2306.06519v2)

### Leaf correlations contract forest space

**Remember:** Wald space encodes each positive-edge forest, distinctly labeled on all vertices of degree ≤ 2, via correlation exp(−d) at path distance d and 0 when disconnected.

*True by definition.* MSC 92B10 (Taxonomy, cladistics, statistics in mathematical biology). arXiv q-bio.PE, q-bio.QM. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Wald space records each labeled forest with positive edge lengths by its correlation matrix. Connected labels get correlation exp(−d), where d is their path distance, and disconnected labels get zero. The forests have distinct labels on distinct vertices, and every vertex of degree at most two carries a label.

**Problem.** Wald space is contractible: it can shrink continuously, within itself, to the matrix for isolated labels.

**How the definition helps.** Because correlation is exp(−distance), moving each label onto a new pendant edge of length −ln(t)/2 multiplies every off-diagonal correlation by t, for 0 &lt; t &lt; 1 (our own). Pruning unlabeled dead ends and suppressing unlabeled degree-two vertices keeps label distances and returns a forest of the allowed kind (our own). Letting t run from 1 to 0 contracts the space continuously to the matrix of isolated labels (our own).

**Paper or page:** [Foundations of the Wald Space for Phylogenetic Trees](https://arxiv.org/abs/2209.05332). It says: “Conveyed by the homeomorphism φ, 𝒲 is star shaped as a subset ℝᴺˣᴺ with respect to F∞ and hence contractible.”

**Sources:**

- [Foundations of the Wald Space for Phylogenetic Trees](https://arxiv.org/abs/2209.05332)

### Stack-free networks have unique profiles

**Remember:** A network is stack-free if no edge joins two multi-parent vertices, and its ancestral profile lists path counts from all ordered internal vertices to each leaf.

*Rules out counterexamples.* MSC 92B10 (Taxonomy, cladistics, statistics in mathematical biology), 92D15. arXiv q-bio.PE. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A network is stack-free if no edge joins two vertices that both have several parents. Its ancestral profile lists, for each leaf label, the numbers of paths to that leaf from all internal vertices, in a common vertex order.

**Problem.** A network is orchard if moves called cherry reductions can shrink it to one leaf. Among rooted phylogenetic networks on the same leaf labels, a stack-free orchard network is the only one with its ancestral profile, up to relabeling internal vertices.

**How the definition helps.** Stacked reticulations can give different orchard networks the same path counts, and stack-freeness removes these counterexamples (our own). The proof reads a legal cherry reduction from the profile and shows that it can be reversed in only one way (our own).

**Paper or page:** [Defining phylogenetic networks using ancestral profiles](https://arxiv.org/abs/2012.00109). It says: “Then, up to isomorphism, 𝒩 is the unique phylogenetic network on X realising Σ𝒩.”

**Sources:**

- [A. Bai, P. L. Erdős, C. Semple and M. Steel, Defining phylogenetic networks using ancestral profiles (2021)](https://doi.org/10.1016/j.mbs.2021.108537)

### Finite phase shifts test synchrony

**Remember:** Two identical pulse-coupled oscillators advance uniformly until one hits 1, resets to 0, and pushes the other via an increasing differentiable map F(x) fixing 0 and 1.

*Makes the theorem clean to state or prove.* MSC 92B25 (Biological rhythms and synchronization), 92C20. arXiv q-bio.NC. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Two identical pulse-coupled oscillators advance uniformly in phase. When one reaches phase one, it fires, resets to zero and moves the other's phase from x to F(x) = x + g(x). The map F is increasing, fixes 0 and 1, and is differentiable on \[0, 1\], one-sided at the ends.

**Problem.** For two such oscillators that advance uniformly between pulses, simultaneous firing attracts nearby phases if \|F′(0)F′(1)\| &lt; 1. It repels nearby phases if this product has absolute value above one.

**How the definition helps.** Each firing sends the phase gap x to 1 − F(x) (our own). Two firings give the map x ↦ 1 − F(1 − F(x)), whose derivative at zero is F′(1)F′(0) by the chain rule (our own). A derivative of absolute value below one attracts nearby gaps, and above one repels them (our own). A first-order approximation in pulse strength can give the wrong stability prediction.

**Paper or page:** [Infinitesimal phase response functions can be misleading](https://arxiv.org/abs/2302.08392). It says: “Synchrony is g-attracting if \|(1 + ∂g/∂φ(0, ε))(1 + ∂g/∂φ(1, ε))\| &lt; 1,”

**Sources:**

- [Infinitesimal phase response functions can be misleading](https://arxiv.org/abs/2302.08392)

### Subsamples inherit the same genealogy

**Remember:** The ancestral process traces sampled labels back through one population pedigree, recording at each past generation which labels share an ancestor and its type.

*True by definition.* MSC 92D10 (Genetics and epigenetics), 60J10. arXiv q-bio.PE. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The ancestral process of a sample traces each sampled label back through one realized population pedigree. At each past generation it records which labels share an ancestor, and that ancestor's type.

**Problem.** Suppose each type has fixed population size and relabeling parents within types leaves the joint offspring law unchanged. Keeping the first m of n sampled labels gives an ancestral process with the same law as sampling those m labels directly.

**How the definition helps.** Because the labels share one pedigree, the history of a subsample is the full history with the other labels deleted (our own). The probabilistic work shows that this restricted history has the law of a directly sampled one, using the relabeling assumption (our own).

**Paper or page:** [On the genealogy of multi-type Cannings models and their limiting exchangeable coalescents](https://arxiv.org/abs/2504.10744). It says: “has the same distribution as the multi-type ancestral process”

**Sources:**

- [On the genealogy of multi-type Cannings models and their limiting exchangeable coalescents](https://arxiv.org/abs/2504.10744)
