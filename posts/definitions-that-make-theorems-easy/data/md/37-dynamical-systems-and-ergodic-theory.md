### Repeating a prescribed block makes periodic sequences dense

**Remember:** The one-sided full shift deletes the first letter of infinite sequences over a finite alphabet, where two sequences are close if they share a long prefix.

*True by definition.* MSC 37B10 (Symbolic dynamics), 37C25. arXiv math.DS. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The one-sided full shift is the space of all infinite sequences over a nonempty finite alphabet, and the shift deletes the first letter. Two sequences are close when they share a long prefix, a long string of initial letters.

**Problem.** Periodic sequences are dense in the full shift. This means every finite prefix occurs at the start of a sequence that repeats forever.

**How the definition helps.** Closeness by prefixes means that approximating a sequence only requires copying finitely many letters (our own). Repeating a given nonempty prefix forever gives a periodic sequence with that prefix (our own). The cylinders, which fix a prefix, form a basis, so prefixes test all neighborhoods (our own).

**Paper or page:** [Improved Bounds For Some Asymptotic Formulas for Counting Words in Shift Spaces](https://arxiv.org/abs/2207.13898v5). It says: “All the cylinders form a countable clopen basis.”

**Sources:** none listed.

### Subtracting the identity finds a fixed point on a closed interval

**Remember:** A fixed point of f satisfies f(x) = x, which is a zero of the displacement function f(x) − x.

*Rules out counterexamples.* MSC 37C25 (Fixed points and periodic points of dynamical systems; fixed-point index theory; local dynamics), 37E05. arXiv math.DS. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A fixed point of a map f is a point x with f(x) = x. The displacement of f is the function f(x) − x, so the fixed points of f are the zeros of its displacement.

**Problem.** Every continuous map from a nonempty closed bounded interval to itself has a fixed point.

**How the definition helps.** A self-map f of \[a, b\] satisfies f(a) ≥ a and f(b) ≤ b, because the closed interval includes its endpoints (our own). So the displacement f(x) − x is at least 0 at a and at most 0 at b, and the intermediate value theorem gives a zero (our own). On the open interval (0, 1), the map x ↦ (x + 1)/2 has no fixed point (our own).

**Paper or page:** [Brouwer's Fixed Point Theorem/One-Dimensional Version](https://proofwiki.org/wiki/Brouwer's_Fixed_Point_Theorem/One-Dimensional_Version). It says: “a continuous real function from a closed real interval to itself fixes some point of that interval.”

**Sources:** none listed.

### Unfolding makes corner hits rational

**Remember:** Unfolding a unit-square billiard reflects the square across each hit wall so the ray goes straight across a plane tiling with integer-lattice corners.

*True by definition.* MSC 37C83 (Dynamical systems with singularities (billiards, etc.)). arXiv math.DS. Level 1: early undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Unfold the billiard in a unit square: at each bounce, reflect the table across the wall and continue the ray straight into the reflected square. The reflected squares tile the plane, and their corners are the integer lattice points.

**Problem.** A ray that starts at a corner of a square with irrational slope never reaches a corner again.

**How the definition helps.** A path from a corner reaches another corner exactly when the straight unfolded ray hits another lattice point (our own). A line through two lattice points has rational slope or is vertical, so an irrational slope never does (our own). Equal angles at each bounce make the reflected path straight (our own).

**Paper or page:** [Periodic orbits for square and rectangular billiards](https://arxiv.org/abs/2410.18316v2). It says: “If a billiard trajectory starts at a vertex with an irrational slope then it never terminates at a vertex on the square billiard.”

**Sources:**

- [Periodic orbits for square and rectangular billiards](https://arxiv.org/abs/2410.18316v2)

### A first differing symbol proves the full shift is sensitive

**Remember:** The one-sided full shift on ≥ 2 symbols deletes the first letter, with distance 2⁻ᵏ between sequences first differing at index k ≥ 0.

*True by definition.* MSC 37B10 (Symbolic dynamics), 37B05. arXiv math.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The one-sided full shift, over a finite alphabet with at least two symbols, deletes the first symbol of each infinite sequence. Distinct sequences have distance 2⁻ᵏ, where k is the position of their first difference, counted from zero.

**Problem.** For every pair of distinct sequences, some nonnegative number of shifts makes their distance one. Every sequence has arbitrarily close neighbors that eventually reach this distance from it.

**How the definition helps.** Each shift moves the first difference one place toward the front and doubles the distance, so after k shifts it sits at position zero and the distance is one (our own). Changing one symbol at a late position gives arbitrarily close neighbors, which works because the alphabet has a second symbol.

**Wikipedia:** [Expansive homeomorphism](https://en.wikipedia.org/wiki/Expansive_homeomorphism). It says: “such that, for any x ≠ y in X, there is an n ∈ ℕ such that d(fⁿ(x), fⁿ(y)) ≥ ε₀.”

**Sources:** none listed.

### All long graph walks give exactly the mixing shifts

**Remember:** A graph shift consists of two-sided vertex walks on a directed graph, which is primitive when walks of every large enough length join every ordered vertex pair.

*Rules out counterexamples.* MSC 37B10 (Symbolic dynamics), 37B05. arXiv math.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A graph shift consists of the two-sided walks on a directed graph, read as sequences of vertices. The graph is primitive if every ordered pair of vertices is joined by walks of every sufficiently large length.

**Problem.** Suppose every vertex of a finite directed graph occurs in a two-sided walk. Its shift is mixing, meaning every allowed block can follow any other at every sufficiently large separation, exactly when the graph is primitive.

**How the definition helps.** Placing one allowed block after another at separation n means finding a walk of about that length between them (our own). So mixing asks for walks of every large length between any two vertices, which is primitivity (our own). A directed three-cycle is strongly connected but returns only at multiples of three, so it is not mixing (our own).

**Wikipedia:** [Subshift of finite type](https://en.wikipedia.org/wiki/Subshift_of_finite_type). It says: “It consists of sequences whose transitions between consecutive letters are only those allowed by the graph.”

**Sources:** none listed.

### Closed shift spaces stay closed under sliding block codes

**Remember:** A shift space is a closed subset of the full shift mapped onto itself by the left shift, and a sliding block code is a continuous shift-commuting map to a full shift.

*True by definition.* MSC 37B10 (Symbolic dynamics). arXiv math.DS. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The full shift is the space of all two-sided sequences over a finite alphabet, with the product topology. A shift space is a closed subset of the full shift that the left shift maps onto itself. A sliding block code is a continuous map from a shift space to a full shift that commutes with the left shift.

**Problem.** The image of a shift space under a sliding block code is again a shift space.

**How the definition helps.** The full shift is compact, so a shift space is compact and its continuous image is compact, hence closed. The image is unchanged by the shift because the code commutes with it.

**Wikipedia:** [Shift space](https://en.wikipedia.org/wiki/Shift_space). It says: “An equivalent way to define a shift space is to take a set of forbidden patterns”

**Sources:** none listed.

### Finite forbidden words make violations detectable in open sets

**Remember:** A two-sided shift space consists of sequences avoiding a list of forbidden finite words, while basic open cylinders fix a given block at a given position.

*Rules out counterexamples.* MSC 37B10 (Symbolic dynamics). arXiv math.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A two-sided shift space is the set of all sequences over a finite alphabet in which no word from a given list of forbidden finite words appears anywhere. A cylinder is the set of sequences that show a given block at a given position, and the cylinders are the basic open sets (our own).

**Problem.** A set of two-sided sequences is a shift space exactly when it is closed and invariant under shifts in both directions.

**How the definition helps.** Each sequence containing a forbidden word lies in a cylinder of such sequences, so the complement is open (our own). Conversely, a sequence outside a closed invariant set lies in a cylinder missing the set, and invariance forbids that block at every position (our own). Binary sequences with finitely many ones are invariant but not closed, so invariance alone is not enough (our own).

**Wikipedia:** [Shift space](https://en.wikipedia.org/wiki/Shift_space). It says: “the set of all infinite patterns that do not contain any forbidden finite pattern of F.”

**Sources:** none listed.

### Fixed blocks make the full shift mix

**Remember:** The one-sided full shift deletes the first symbol of infinite sequences over a finite alphabet, with basic open cylinders prescribing a finite prefix.

*True by definition.* MSC 37B10 (Symbolic dynamics), 37B05. arXiv math.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The one-sided full shift is the space of all infinite sequences over a nonempty finite alphabet, and the shift deletes the first symbol. Its basic open sets, the cylinders, each prescribe a finite prefix, so each constrains only finitely many symbols.

**Problem.** The full shift is mixing. For any two nonempty open sets and each sufficiently large n, a sequence in the first enters the second after n steps.

**How the definition helps.** A point of the first cylinder that enters the second after n steps must show one prefix at position 0 and the other at position n (our own). For n longer than the first prefix the two do not overlap, so one sequence meets both (our own). Every nonempty open set contains a cylinder, which reduces the general case to this one (our own).

**Paper or page:** [Improved Bounds For Some Asymptotic Formulas for Counting Words in Shift Spaces](https://arxiv.org/abs/2207.13898v5). It says: “All the cylinders form a countable clopen basis.”

**Sources:** none listed.

### Overlapping blocks turn finite rules into a directed graph

**Remember:** A shift of finite type avoids a finite list of words of length ≤ m + 1, and its higher block code replaces each letter with the m-block starting there.

*True by definition.* MSC 37B10 (Symbolic dynamics). arXiv math.DS. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A shift of finite type is the set of sequences over a finite alphabet that avoid a finite list of forbidden words. Let each forbidden word have length at most m + 1, with m ≥ 1. The higher block code replaces each letter by the block of length m that starts there.

**Problem.** The higher block code is a reversible, continuous correspondence between the original shift and a shift whose rules test only adjacent pairs. It respects each shift step.

**How the definition helps.** Consecutive blocks must overlap in m − 1 letters and together contain no forbidden word, which is a test on adjacent pairs (our own). Every forbidden word fits in a window of m + 1 letters, so the pair tests catch them all (our own). Reading each block's first letter reverses the code, and both directions use finitely many letters per position (our own).

**Wikipedia:** [Subshift of finite type](https://en.wikipedia.org/wiki/Subshift_of_finite_type). It says: “Up to a local recoding of letters, every subshift of finite type can be described by such a directed graph.”

**Sources:** none listed.

### Ternary addresses turn a Cantor map into the full shift

**Remember:** A Cantor point's ternary address uses only digits 0 and 2 in base 3, and T sends x to 3x on the left third and 3x − 2 on the right third.

*True by definition.* MSC 37B10 (Symbolic dynamics), 37E05. arXiv math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The ternary address of a point of the middle-thirds Cantor set is its unique base-three expansion with digits 0 and 2 only. The map T sends x to 3x on the left third and to 3x − 2 on the right third (our own).

**Problem.** The ternary address matches T with the one-sided full shift, which deletes the first symbol of an infinite sequence. This correspondence is continuous and has a continuous inverse.

**How the definition helps.** Multiplying by three moves the first digit before the point, and the branch formula subtracts it, so T drops the first digit of the address (our own). The work lies in showing that the nested Cantor intervals give a continuous bijection with continuous inverse between points and addresses (our own).

**Paper or page:** [Cantor Space as Countably Infinite Product](https://proofwiki.org/wiki/Cantor_Space_as_Countably_Infinite_Product). It says: “Then A is homeomorphic to the Cantor space.”

**Sources:** none listed.

### Continuous maps give bijective cellular automata local inverses

**Remember:** A cellular automaton is a continuous self-map of the two-sided full shift, with the product topology, that commutes with the left shift.

*True by definition.* MSC 37B15 (Dynamical aspects of cellular automata), 68Q80. arXiv math.DS, nlin.CG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A cellular automaton is a continuous map of the full shift to itself that commutes with the left shift. The full shift is the space of two-sided sequences over a finite alphabet, with the product topology.

**Problem.** If a cellular automaton is a bijection, its inverse is also a cellular automaton. So the inverse applies one rule at each cell using a fixed finite window.

**How the definition helps.** A continuous bijection of the compact Hausdorff full shift has a continuous inverse, and the inverse commutes with the shift because the forward map does. So the inverse is a cellular automaton. The Curtis–Hedlund–Lyndon theorem says that every cellular automaton applies one rule at each cell using a fixed finite window. A forward window gives no direct inverse window.

**Wikipedia:** [Curtis–Hedlund–Lyndon theorem](https://en.wikipedia.org/wiki/Curtis%E2%80%93Hedlund%E2%80%93Lyndon_theorem). It says: “It follows by a compactness argument that the function mapping each configuration to its predecessor is itself continuous in the shift space, and it is clearly also shift-invariant.”

**Sources:**

- [G. A. Hedlund, Endomorphisms and automorphisms of the shift dynamical system, Math. Systems Theory 3 (1969) 320–375](https://doi.org/10.1007/BF01691062)

### Minimal invariant sets give recurrent points

**Remember:** Point x is recurrent if x lies in its forward-orbit limit set ω(x), and a minimal set is a smallest nonempty closed set mapped into itself by f.

*True by definition. Confidence: medium.* MSC 37B20 (Notions of recurrence and recurrent behavior in topological dynamical systems). arXiv math.DS. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a continuous map f, the ω-limit set ω(x) is the set of limits of the iterates of x at times tending to infinity. A point x is recurrent if x lies in ω(x). A minimal set is a nonempty closed set that f maps into itself and that contains no smaller such set.

**Problem.** Every continuous map from a nonempty compact metric space to itself has a recurrent point. In fact, every point in a minimal set is recurrent.

**How the definition helps.** For x in a minimal set M, ω(x) is a nonempty closed subset of M that f maps into itself. Minimality makes ω(x) equal to M, so x lies in ω(x). A minimal set exists by Zorn's lemma and compactness.

**Wikipedia:** [Recurrent point](https://en.wikipedia.org/wiki/Recurrent_point). It says: “A point x ∈ X is said to be recurrent (for f) if x ∈ ω(x), i.e. if x belongs to its ω-limit set.”

**Sources:** none listed.

### Nested tails give compact and nonempty ω-limit sets

**Remember:** The ω-limit set of x is the intersection over all times t of the closures of its forward orbit tails after time t.

*True by definition.* MSC 37B20 (Notions of recurrence and recurrent behavior in topological dynamical systems), 37B02. arXiv math.DS. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The ω-limit set of x is the intersection, over all times t, of the closures of the forward orbit tails after time t. Equivalently, it is the set of limits of orbit points at times tending to infinity, with integer times for maps and real times for flows.

**Problem.** In a compact metric space, the ω-limit set of any point is nonempty and compact. It is also connected for a continuous flow.

**How the definition helps.** In a compact space the closed tails are nested nonempty compact sets, so their intersection is nonempty and compact. For a flow each tail is connected, and a nested intersection of compact connected sets is connected. The equivalence with late limits takes a short diagonal argument (our own).

**Wikipedia:** [Limit set](https://en.wikipedia.org/wiki/Limit_set). It says: “Both sets are f-invariant, and if X is compact, they are compact and nonempty.”

**Sources:** none listed.

### Shifting the sequence makes limit sets invariant

**Remember:** For a flow Φ on a metric space, the ω-limit set of x is the set of limits of Φₜₙ(x) along times tₙ → ∞.

*True by definition.* MSC 37B20 (Notions of recurrence and recurrent behavior in topological dynamical systems), 34C05. arXiv math.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a flow Φ on a metric space, the ω-limit set of x is the set of limits of Φₜₙ(x) along times tₙ tending to infinity.

**Problem.** For a continuous flow defined for every real time, every time map takes the ω-limit set onto itself.

**How the definition helps.** If Φₜₙ(x) tends to y, then the times tₙ + s still tend to infinity. The position at time tₙ + s is Φₛ(Φₜₙ(x)), which tends to Φₛ(y) by continuity and the flow law (our own). So Φₛ maps the ω-limit set into itself. Applying this with −s gives the reverse inclusion (our own).

**Wikipedia:** [Limit set](https://en.wikipedia.org/wiki/Limit_set). It says: “Both sets are f-invariant”

**Sources:** none listed.

### Flow maps compose because time shifts preserve autonomous solutions

**Remember:** For a time-independent autonomous equation x′ = f(x), the flow map Φₜ sends each state to the state reached after time t.

*True by definition.* MSC 37C10 (Dynamics induced by flows and semiflows), 34A12. arXiv math.DS, math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For an autonomous equation x′ = f(x), whose right side does not depend on time, the flow map Φₜ sends each state to the state reached after time t.

**Problem.** If the equation has unique solutions for all real times, Φₜ ∘ Φₛ = Φₜ₊ₛ and Φ₋ₜ is the inverse of Φₜ.

**How the definition helps.** Because time does not appear in the equation, a solution shifted in time is again a solution (our own). So, as functions of t, both Φₜ(Φₛ(x)) and Φₜ₊ₛ(x) solve the equation and start at Φₛ(x), and uniqueness makes them equal (our own). Setting s = −t gives the inverse, since Φ₀ leaves every state unchanged.

**nLab:** [flow of a vector field](https://ncatlab.org/nlab/show/flow+of+a+vector+field). It says: “This yields an action of the additive group (ℝ,+) of real numbers”

**Sources:** none listed.

### A full return makes cycle stability a fixed point test

**Remember:** For a cycle of least period n, the return map is fⁿ and its multiplier is (fⁿ)′, the product of slopes of f along the cycle.

*True by definition.* MSC 37C25 (Fixed points and periodic points of dynamical systems; fixed-point index theory; local dynamics), 37E05. arXiv math.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a cycle of least period n, the return map is the n-th iterate fⁿ, which fixes each cycle point (our own). The multiplier is the derivative of fⁿ at a cycle point, which by the chain rule is the product of the slopes of f along the cycle (our own).

**Problem.** If the multiplier has magnitude below 1 for a continuously differentiable interval map, nearby points approach the cycle. Above 1, each sufficiently close point outside the cycle eventually leaves a fixed neighborhood of it.

**How the definition helps.** Each cycle point is a fixed point of fⁿ with slope equal to the multiplier, so the fixed-point slope test applies to fⁿ (our own). The product of slopes is the same at every cycle point, and continuity of the intermediate steps carries attraction or repulsion to the whole cycle (our own).

**Wikipedia:** [Periodic point](https://en.wikipedia.org/wiki/Periodic_point). It says: “that it is attractive if \|fₙ′\| &lt; 1,”

**Sources:** none listed.

### A Lyapunov function that never rises keeps nearby points nearby

**Remember:** On a compact interval, a Lyapunov function for a fixed point p is continuous, zero at p and positive elsewhere, with V(f(x)) ≤ V(x) near p.

*True by definition. Confidence: medium.* MSC 37C25 (Fixed points and periodic points of dynamical systems; fixed-point index theory; local dynamics). arXiv math.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** On a compact interval, a Lyapunov function for a fixed point p of a map f is a continuous function V that is zero at p and positive elsewhere. It must not increase along the map near p, that is, V(f(x)) ≤ V(x) for x near p (our own).

**Problem.** A continuous interval self-map with a Lyapunov function for the fixed point p is stable at p. Every sufficiently close starting point stays as close to p as prescribed.

**How the definition helps.** Outside each small neighborhood of p, compactness gives V a positive minimum (our own). So a low enough sublevel set lies in that neighborhood, where V does not increase (our own). An orbit starting there cannot raise V and stays there, and continuity puts every close enough point there (our own).

**Wikipedia:** [Lyapunov function](https://en.wikipedia.org/wiki/Lyapunov_function). It says: “If V is a Lyapunov function, then the equilibrium is Lyapunov stable.”

**Sources:** none listed.

### A slope away from unit magnitude decides fixed point stability

**Remember:** A fixed point of a differentiable real map is hyperbolic when the slope there has absolute value not equal to 1.

*Rules out counterexamples.* MSC 37C25 (Fixed points and periodic points of dynamical systems; fixed-point index theory; local dynamics), 37E05. arXiv math.DS. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A fixed point p of a differentiable real map is hyperbolic if the slope at p has absolute value different from 1.

**Problem.** For a continuously differentiable interval map, nearby points approach a hyperbolic fixed point if its slope has magnitude below 1. Above 1, every sufficiently close point other than the fixed point eventually leaves a fixed neighborhood of it.

**How the definition helps.** By continuity of the derivative, nearby steps multiply the distance to p by a factor uniformly below or above 1 (our own). At slope exactly 1 higher terms decide: at 0, x ↦ x − x³ attracts but x ↦ x + x³ repels (our own).

**Wikipedia:** [Periodic point](https://en.wikipedia.org/wiki/Periodic_point). It says: “a periodic point is hyperbolic if \|fₙ′\| ≠ 1,”

**Sources:** none listed.

### A transverse fixed point survives small parameter changes

**Remember:** A fixed point of a differentiable map f is transverse when the graph crosses the diagonal with f(x) − x having nonzero derivative.

*Rules out counterexamples. Confidence: medium.* MSC 37C25 (Fixed points and periodic points of dynamical systems; fixed-point index theory; local dynamics), 37E05. arXiv math.DS. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A fixed point of a differentiable map f is transverse if the graph of f crosses the diagonal there with a different slope. That is, the displacement f(x) − x has nonzero derivative at the fixed point.

**Problem.** Suppose an interval map depends continuously differentiably on position and on one real parameter. Near an interior transverse fixed point, each nearby parameter value has exactly one fixed point, and it varies continuously differentiably with the parameter.

**How the definition helps.** The displacement f(x) − x is zero at the fixed point and has nonzero derivative there, so the implicit function theorem gives the branch of fixed points (our own). The condition excludes the tangency in x ↦ x + λ + x², where two fixed points merge and disappear (our own).

**Wikipedia:** [Saddle-node bifurcation](https://en.wikipedia.org/wiki/Saddle-node_bifurcation). It says: “two fixed points (or equilibria) of a dynamical system collide and annihilate each other.”

**Sources:** none listed.

### Conjugacy preserves least periods by matching each step

**Remember:** A topological conjugacy between maps f and g is a homeomorphism h satisfying h ∘ f = g ∘ h.

*Rules out counterexamples.* MSC 37C25 (Fixed points and periodic points of dynamical systems; fixed-point index theory; local dynamics), 37C15. arXiv math.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A topological conjugacy between maps f and g is a homeomorphism h with h ∘ f = g ∘ h. So h carries each step of f to a step of g.

**Problem.** A topological conjugacy h between f and g maps the points of each least period for f bijectively onto those for g.

**How the definition helps.** By induction h ∘ fⁿ = gⁿ ∘ h, and h is injective, so fⁿ(x) = x exactly when gⁿ(h(x)) = h(x) (our own). So x and h(x) have the same least period (our own). A step-matching map that is onto but not injective can collapse a two-cycle to a fixed point (our own).

**Wikipedia:** [Topological conjugacy](https://en.wikipedia.org/wiki/Topological_conjugacy). It says: “orbits of g are mapped to homeomorphic orbits of f through the conjugation.”

**Sources:** none listed.

### Counting all returns separates points of each least period

**Remember:** The time-n return count of f counts points with fⁿ(x) = x, whose least period is their first positive return time.

*True by definition.* MSC 37C25 (Fixed points and periodic points of dynamical systems; fixed-point index theory; local dynamics). arXiv math.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a map f, the time-n return count is the number of points x with fⁿ(x) = x. The least period of such a point is the first positive time at which it returns.

**Problem.** If all return counts are finite, the time-n count sums the counts of points of each least period dividing n. Möbius inversion, the rule for reversing divisor sums, recovers each least-period count.

**How the definition helps.** The least period of a point divides every time at which the point returns, by the division algorithm (our own). So grouping the points that return at time n by their least period gives the divisor sum (our own). Möbius inversion undoes the sum.

**Wikipedia:** [Periodic point](https://en.wikipedia.org/wiki/Periodic_point). It says: “is called the prime period or least period of the point x.”

**Sources:** none listed.

### Hyperbolic equilibria make the linearization a faithful picture of the flow

**Remember:** An equilibrium u\* of du/dt = f(u) is hyperbolic when the Jacobian of f at u\* has no eigenvalue with zero real part.

*Rules out counterexamples. Confidence: medium.* MSC 37C25 (Fixed points and periodic points of dynamical systems; fixed-point index theory; local dynamics), 37D05, 34C41. arXiv math.DS, math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An equilibrium u\* of du/dt = f(u) is hyperbolic if the Jacobian matrix of f at u\* has no eigenvalue with real part zero.

**Problem.** For a smooth vector field near a hyperbolic equilibrium, a local homeomorphism conjugates the flow to the flow of its Jacobian there. The homeomorphism preserves time while the trajectories stay in the conjugacy neighborhoods.

**How the definition helps.** With no neutral directions, the Hartman–Grobman theorem supplies a local time-preserving conjugacy to the linear flow. Neutral directions let higher terms decide: at zero, u′ = u³ repels and u′ = −u³ attracts, although both linearize to u′ = 0 (our own).

**Wikipedia:** [Hartman–Grobman theorem](https://en.wikipedia.org/wiki/Hartman%E2%80%93Grobman_theorem). It says: “hyperbolicity means that no eigenvalue of the linearization has real part equal to zero.”

**Sources:**

- [P. Hartman, A lemma in the theory of structural stability of differential equations, Proceedings of the American Mathematical Society 11 (1960) 610–620](https://doi.org/10.1090/S0002-9939-1960-0121542-7)

### Branch codes let the tent map inherit dense periodic points

**Remember:** For x ∈ \[0, 1\] under the tent map T(x) = 2 min(x, 1 − x), the branch code records whether each Tⁿ(x) hits \[0, ½\] or \[½, 1\].

*True by definition.* MSC 37E05 (Dynamical systems involving maps of the interval), 37B10. arXiv math.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The branch code of a point x of \[0, 1\] under the tent map T(x) = 2 min(x, 1 − x) is the sequence of halves that its orbit visits. The n-th symbol records whether Tⁿ(x) lies in the left half \[0, ½\] or the right half \[½, 1\].

**Problem.** Periodic points of the tent map are dense, and each nonempty open interval reaches any other at every sufficiently late time. Both statements also hold for the logistic map x ↦ 4x(1 − x).

**How the definition helps.** Applying T deletes the first symbol, and each branch doubles lengths, so the points that share the first n symbols form an interval of length 2⁻ⁿ (our own). So each infinite code names one point, and a code that repeats a finite block names a periodic point in the interval of that block (our own). A code with two blocks placed far apart gives a point of one interval that visits the other at any late time (our own). The conjugacy between the tent map and the logistic map carries both conclusions over.

**Wikipedia:** [Tent map](https://en.wikipedia.org/wiki/Tent_map). It says: “The tent map with parameter μ = 2 and the logistic map with parameter r = 4 are topologically conjugate”

**Sources:** none listed.

### Interval coverings turn a three-cycle into all least periods

**Remember:** Closed interval I covers J under continuous f when f(I) contains J, and a covering loop is a cycle I₁ → … → Iₖ → I₁ of coverings.

*Makes the theorem clean to state or prove.* MSC 37E05 (Dynamical systems involving maps of the interval), 37C25. arXiv math.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a continuous map f of an interval, a closed interval I covers a closed interval J when f(I) contains J. A covering loop is a chain I₁ → I₂ → … → Iₖ → I₁ in which each interval covers the next.

**Problem.** A continuous interval map with a cycle of least period three has a cycle of every positive integer least period.

**How the definition helps.** Every covering loop of length k has a point x of I₁ with fᵏ(x) = x whose orbit follows the loop, by the intermediate value theorem. The period-three points bound adjacent intervals I and J, where I covers J and J covers both I and J (our own). The loop that visits I once and then stays in J for n − 1 steps gives a point x with fⁿ(x) = x (our own). Visiting I only once forces least period exactly n, apart from small n and endpoint cases that are checked directly (our own).

**Paper or page:** [Forcing Minimal Interval Patterns as Interval Exchange Transformations](https://arxiv.org/abs/2408.09569v1). It says: “Given any f-loop of intervals α: I₁ → I₂ → … Iₖ₋₁ → Iₖ → I₁ of length k, there exists a periodic point x ∈ I₁”

**Sources:**

- [T. Y. Li and J. A. Yorke, Period Three Implies Chaos (1975)](https://doi.org/10.1080/00029890.1975.11994008)

### Logarithms turn repeated stretching into average slopes

**Remember:** The Lyapunov exponent of the orbit of x₀ under differentiable f is the limit, when it exists, of (1/n) ln \|(fⁿ)′(x₀)\|.

*True by definition.* MSC 37E05 (Dynamical systems involving maps of the interval), 37C25. arXiv math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Lyapunov exponent of the orbit of x₀ under a differentiable map f is its long-run average stretching per step. It is the limit, when it exists, of (1/n) ln \|(fⁿ)′(x₀)\|.

**Problem.** For a differentiable interval map with nonzero slopes along an orbit, the Lyapunov exponent exists exactly when the average logarithmic slope magnitude converges. On an n-cycle it equals the logarithm of the absolute n-step derivative divided by n.

**How the definition helps.** By the chain rule, (fⁿ)′(x₀) is the product of the slopes f′(xᵢ) at the first n orbit points (our own). Taking logarithms turns this product into a sum, so the Lyapunov exponent is the limit of the averages of ln \|f′(xᵢ)\| (our own). On an n-cycle the same n slopes repeat, so the averages converge to (1/n) ln \|(fⁿ)′(x₀)\| (our own).

**Wikipedia:** [Lyapunov exponent](https://en.wikipedia.org/wiki/Lyapunov_exponent). It says: “λ(x₀) = limₙ→∞ (1/n) ∑ᵢ₌₀ⁿ⁻¹ ln \|f′(xᵢ)\|”

**Sources:** none listed.

### Separated branch itineraries identify the logistic Cantor set

**Remember:** For f(x) = rx(1 − x) with r &gt; 4, survivors stay in \[0, 1\] forever and their addresses record which of two disjoint intervals mapping onto \[0, 1\] they visit.

*True by definition. Confidence: medium.* MSC 37E05 (Dynamical systems involving maps of the interval), 37B10. arXiv math.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For f(x) = rx(1 − x) with r &gt; 4, the survivors are the points whose orbits stay in \[0, 1\] forever. Two disjoint intervals map onto \[0, 1\], and a survivor's address records which of them it visits at each step.

**Problem.** The surviving points form a Cantor set, continuously matched in both directions with all infinite binary sequences. Applying f drops the first symbol.

**How the definition helps.** In the variable t with x = sin²(πt/2), each inverse branch multiplies t-distances by at most 1/√r (our own). So each address names one point, disjoint branches give one address per point, and f deletes the first symbol (our own). Shared prefixes mean nearby points, giving continuity both ways (our own).

**Wikipedia:** [Logistic map](https://en.wikipedia.org/wiki/Logistic_map). It says: “The set of initial conditions which remain within \[0,1\] form a Cantor set”

**Sources:** none listed.

### Sharkovskii’s order classifies the possible sets of least periods

**Remember:** Sharkovskii’s order lists 3, 5, 7, …, then 2·3, 2·5, …, then higher 2ᵏ times odds at least 3, and ends with powers of 2 descending: …, 8, 4, 2, 1.

*Makes the theorem clean to state or prove.* MSC 37E05 (Dynamical systems involving maps of the interval), 37C25. arXiv math.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Sharkovskii's order lists the positive integers as 3, 5, 7, …, then 2·3, 2·5, 2·7, …, then 4·3, 4·5, …, and so on through every power of two. The powers of two come last, in decreasing order: …, 8, 4, 2, 1.

**Problem.** For continuous maps from \[0, 1\] to itself, the possible sets of least periods are exactly the nonempty tails of Sharkovskii's order. A tail contains every number that follows any of its members.

**How the definition helps.** A tail is closed under taking later numbers, which is the shape of the forcing rule that period m forces every period after m (our own). The work is proving the forcing rules and building a map for every tail (our own).

**Paper or page:** [On Sets of Periodic Orbit Lengths in Finitely Presented Dynamical Systems](https://arxiv.org/abs/2510.10848v2). It says: “A set S ⊂ ℕ is the LPS of a continuous selfmap f on an interval I ⊂ ℝ if and only if S is a tail in the Sharkovskii ordering.”

**Sources:**

- [O. M. Sharkovskii, Coexistence of Cycles of a Continuous Map of the Line into Itself (1995 English translation of the 1964 paper)](https://doi.org/10.1142/s0218127495000934)

### Subtracting known returns exposes the logistic map’s two-cycle

**Remember:** A two-cycle of f is two distinct points swapped by f, so for f(x) = rx(1 − x) its points satisfy f(f(x)) = x but not f(x) = x.

*True by definition.* MSC 37E05 (Dynamical systems involving maps of the interval), 37C25. arXiv math.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A two-cycle of a map f is a pair of distinct points that f swaps. For the logistic map f(x) = rx(1 − x), the points of a two-cycle solve f(f(x)) = x but not f(x) = x.

**Problem.** For 0 &lt; r ≤ 4, the logistic map has exactly one two-cycle when r &gt; 3 and none when r ≤ 3. The cycle attracts for 3 &lt; r &lt; 1 + √6 and repels for 1 + √6 &lt; r ≤ 4.

**How the definition helps.** Dividing f(f(x)) − x by f(x) − x removes the fixed points and leaves the quadratic r²x² − r(r + 1)x + r + 1 (our own). Its discriminant r²(r + 1)(r − 3) gives two nonfixed roots in \[0, 1\] for r &gt; 3, and at r = 3 the double root is fixed (our own). The sum and product of the roots give the two-step slope 4 + 2r − r² (our own). Its magnitude is below 1 exactly for 3 &lt; r &lt; 1 + √6 (our own).

**Wikipedia:** [Periodic point](https://en.wikipedia.org/wiki/Periodic_point). It says: “there are a pair of period-2 points which together form an attracting sequence”

**Sources:**

- [R. M. May, Simple mathematical models with very complicated dynamics (1976)](https://doi.org/10.1038/261459a0)

### Orbit averages give invariant probabilities

**Remember:** For continuous F on a nonempty compact metric space, the n-th orbit average puts mass 1/n on x, …, Fⁿ⁻¹x with repeats, and weak convergence means continuous integrals converge.

*True by definition.* MSC 37A05 (Dynamical aspects of measure-preserving transformations). arXiv math.DS. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a continuous map F of a nonempty compact metric space, the n-th orbit average of x puts mass 1/n on each of the first n orbit points, counting repeats. A sequence of measures converges weakly when their integrals of every continuous function converge.

**Problem.** For every point x, at least one subsequence of the orbit averages of x converges weakly to a probability measure. Every such limit is invariant, meaning that applying F preserves its probabilities.

**How the definition helps.** Pushing the n-th orbit average forward by F moves mass 1/n from the first orbit point to the next new orbit point (our own). So its integral of a continuous function φ changes by at most 2 max\|φ\|/n, which tends to zero. Continuity of F carries this to any weak limit, so the limit is invariant. Weak compactness of probability measures on the compact space gives a convergent subsequence.

**Wikipedia:** [Krylov–Bogolyubov theorem](https://en.wikipedia.org/wiki/Krylov%E2%80%93Bogolyubov_theorem). It says: “Then F admits an invariant Borel probability measure.”

**Sources:** none listed.

### Cohomologous cocycles give conjugate extensions

**Remember:** Cocycles over measure-preserving T add measurable compact-abelian increments, and a, b are cohomologous when b − a = u∘T − u almost everywhere for measurable u.

*True by definition.* MSC 37A20 (Algebraic ergodic theory, cocycles, orbit equivalence, ergodic equivalence relations). arXiv math.DS. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A cocycle over a measure-preserving map T adds a measurable increment a(x), in a compact abelian group, each time the base point x advances. Increments a and b are cohomologous if b(x) − a(x) = u(Tx) − u(x) almost everywhere for some measurable group-valued u.

**Problem.** A skew product advances the base point and adds its increment to a group coordinate. Over an invertible probability-preserving map, cohomologous increments give isomorphic skew products with uniform probability on the group.

**How the definition helps.** The map (x, g) ↦ (x, g + u(x)) carries one skew product to the other, by the defining equation (our own). Its inverse subtracts u(x), and translation preserves uniform probability on the group. Finding such a u for given increments is the hard part.

**Paper or page:** [Khintchine-type double recurrence in abelian groups](https://arxiv.org/abs/2307.04698v2). It says: “Then $\\mathbf{X}\\times <sub>\\sigma </sub> H\\cong \\mathbf{X}\\times <sub>\\tau </sub> H$.”

**Sources:** none listed.

### An ergodic square rules out nonconstant eigenfunctions

**Remember:** Invertible probability-preserving T is weakly mixing when T × T has only measure 0 or 1 invariant sets, and an eigenfunction is nonzero square-integrable f with f∘T = λf.

*True by definition.* MSC 37A25 (Ergodicity, mixing, rates of mixing), 37A30. arXiv math.DS. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An invertible probability-preserving map T is weakly mixing if its square T × T is ergodic, meaning every invariant set has measure 0 or 1. An eigenfunction of T is a nonzero square-integrable f with f∘T = λf for a complex number λ.

**Problem.** If T is weakly mixing, then every eigenfunction of T is constant almost everywhere.

**How the definition helps.** For an eigenfunction f, the function f(x) times the conjugate of f(y) is unchanged by T × T, since \|λ\| = 1 (our own). Ergodicity of the square makes this function constant almost everywhere (our own). Fixing y with f(y) ≠ 0 shows that f is constant.

**Wikipedia:** [Mixing (mathematics)](https://en.wikipedia.org/wiki/Mixing_%28mathematics%29). It says: “Proposition. A dynamical system (X, μ, T) is weakly mixing if and only if (X², μ ⊗ μ, T × T) is also ergodic.”

**Sources:** none listed.

### Ergodic measures are extreme points, so every compact system has one

**Remember:** An invariant probability measure is ergodic when every invariant set has measure 0 or 1, making it an extreme point of the convex set of invariant probabilities.

*Makes the theorem clean to state or prove.* MSC 37A25 (Ergodicity, mixing, rates of mixing), 37A05, 28D05. arXiv math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** An invariant probability measure is ergodic if every invariant set has measure 0 or 1. Equivalently, it is an extreme point, a corner, of the convex set of invariant probabilities: it is not a proper average of two different invariant measures.

**Problem.** Every continuous self-map of a nonempty compact metric space has an ergodic invariant Borel probability measure. Every invariant Borel probability measure is an average of ergodic ones.

**How the definition helps.** Since ergodic measures are the extreme points, convex geometry gives both results (our own). The invariant probabilities form a nonempty compact convex metrizable set, by Krylov–Bogolyubov and weak compactness. Krein–Milman gives an extreme point, and Choquet's theorem writes every invariant probability as an average of extreme points.

**Wikipedia:** [Ergodicity](https://en.wikipedia.org/wiki/Ergodicity). It says: “a measure is ergodic for T if and only if it is an extreme point of this convex set.”

**Sources:**

- [N. Krylov, N. Bogolyubov, La théorie générale de la mesure dans son application à l'étude des systèmes dynamiques de la mécanique non linéaire, Annals of Mathematics 38 (1937) 65–113](https://doi.org/10.2307/1968511)

### Ergodicity makes time averages equal space averages

**Remember:** A probability-preserving map is ergodic when invariant measurable sets have measure 0 or 1, or invariant integrable functions are constant almost everywhere.

*Makes the theorem clean to state or prove.* MSC 37A25 (Ergodicity, mixing, rates of mixing), 37A30. arXiv math.DS. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A measure-preserving map T of a probability space is ergodic if it cannot be split: every invariant measurable set has measure 0 or 1. Equivalently, every invariant integrable function is constant almost everywhere (our own).

**Problem.** For any integrable f on an ergodic probability system, its orbit averages converge almost everywhere to its integral.

**How the definition helps.** Birkhoff's theorem gives an almost-everywhere limit of the orbit averages that is invariant and has the same integral as f (our own). Ergodicity makes that limit constant, so it equals the integral of f.

**Wikipedia:** [Ergodic theory](https://en.wikipedia.org/wiki/Ergodic_theory), [Ergodicity](https://en.wikipedia.org/wiki/Ergodicity). It says: “In general the time average and space average may be different. But if the transformation is ergodic, and the measure is invariant, then the time average is equal to the space average almost everywhere.”

**Sources:**

- [Birkhoff, G. D. (1931). Proof of the ergodic theorem. Proceedings of the National Academy of Sciences 17, 656–660.](https://doi.org/10.1073/pnas.17.2.656)

### Independent coordinates make Bernoulli shifts mix

**Remember:** A Bernoulli shift shifts a sequence one coordinate under the product measure where all coordinates are independent and identically distributed.

*True by definition.* MSC 37A25 (Ergodicity, mixing, rates of mixing), 37A50. arXiv math.DS. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Bernoulli shift moves each coordinate of a sequence one place, under the measure that makes all coordinates independent with the same distribution. So events that depend on disjoint sets of coordinates are exactly independent.

**Problem.** A Bernoulli shift is mixing of every finite order (our own). That is, the probability of a joint occurrence tends to the product of the separate probabilities as the time gaps grow.

**How the definition helps.** Events on disjoint sets of coordinates are independent, and far shifts make finite sets of coordinates disjoint. So approximate each event by one that depends on finitely many coordinates (our own). Shifted far apart, these events use disjoint coordinates, so their joint probability factors, up to the approximation errors (our own).

**Wikipedia:** [Ergodicity](https://en.wikipedia.org/wiki/Ergodicity). It says: “Bernoulli shifts are mixing”

**Sources:** none listed.

### The ergodic-product definition makes weak mixing closed under products

**Remember:** A probability-preserving map T is weakly mixing when T × R with product measure is ergodic for every ergodic probability-preserving R.

*True by definition.* MSC 37A25 (Ergodicity, mixing, rates of mixing). arXiv math.DS. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A probability-preserving map T is weakly mixing if it keeps every ergodic system ergodic. That is, T × R, with the product measure, is ergodic for every ergodic probability-preserving map R.

**Problem.** The product of two weakly mixing probability systems is weakly mixing.

**How the definition helps.** Regrouping products lets the defining test apply twice (our own). For ergodic R, S × R is ergodic because S is weakly mixing, so T × (S × R) is ergodic because T is. Regrouping gives (T × S) × R, as required.

**Wikipedia:** [Mixing (mathematics)](https://en.wikipedia.org/wiki/Mixing_%28mathematics%29). It says: “Proposition. A dynamical system (X, μ, T) is weakly mixing if and only if, for any ergodic dynamical system (Y, ν, S), the system (X × Y, μ ⊗ ν, T × S) is also ergodic.”

**Sources:** none listed.

### The function definition makes strong mixing an operator invariant

**Remember:** Probability-preserving T is strongly mixing when μ(A ∩ T⁻ⁿB) → μ(A)μ(B), or ⟨Uⁿf, g⟩ → 0 for mean-zero square-integrable f, g with Uf = f∘T.

*True by definition.* MSC 37A25 (Ergodicity, mixing, rates of mixing), 37A30. arXiv math.DS. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A probability-preserving map T is strongly mixing if μ(A ∩ T⁻ⁿB) tends to μ(A)μ(B) for all measurable sets A and B. With the Koopman operator U, which sends f to f∘T, this says ⟨Uⁿf, g⟩ tends to zero for all square-integrable f and g of mean zero.

**Problem.** Suppose an inner-product-preserving linear bijection intertwines the Koopman operators of two probability-preserving maps. Then both maps are strongly mixing or neither is.

**How the definition helps.** The criterion uses only inner products and the constant functions, so an intertwining unitary preserves it once it maps constants to constants (our own). Mixing makes the constants the only fixed functions, and intertwining maps fixed functions onto fixed functions. So the unitary maps constants to constants and mean-zero functions to mean-zero functions, and its inverse gives the converse.

**Wikipedia:** [Mixing (mathematics)](https://en.wikipedia.org/wiki/Mixing_%28mathematics%29). It says: “is strongly mixing if, for any function f ∈ L²(X, μ), the sequence (f \\circ T<sup>n</sup>)<sub>n \\ge 0</sub> converges weakly to \\int<sub>X</sub> f \\, d \\mu”

**Sources:** none listed.

### The invariant-function definition makes ergodic eigenspaces one-dimensional

**Remember:** Probability-preserving T is ergodic when invariant square-integrable functions are constant almost everywhere, and nonzero eigenfunctions satisfy f∘T = λf almost everywhere.

*True by definition.* MSC 37A25 (Ergodicity, mixing, rates of mixing), 37A30. arXiv math.DS. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A probability-preserving map T is ergodic if every square-integrable function unchanged by T is constant almost everywhere, or equivalently if invariant sets have measure 0 or 1. An eigenfunction is a nonzero square-integrable complex function f with f∘T = λf almost everywhere.

**Problem.** For an ergodic map, every eigenfunction has constant absolute value almost everywhere. Each eigenvalue has a one-dimensional eigenspace, and the eigenvalues form a subgroup of the unit circle.

**How the definition helps.** Absolute values and quotients of eigenfunctions are invariant functions, hence constant (our own). Since T preserves the norm, \|λ\| = 1 and \|f\| is invariant, and if g has the same eigenvalue, then g/f is invariant. Products and conjugates of eigenfunctions give products and inverses of eigenvalues.

**Paper or page:** [Characterization of Ergodicity in terms of Koopman Operator](https://proofwiki.org/wiki/Characterization_of_Ergodicity_in_terms_of_Koopman_Operator). It says: “(5): For all f ∈ L² μ: if U<sub>T</sub> f = f for μ-a.e., then f is constant μ-a.e.”

**Sources:** none listed.

### Koopman averages converge to projections

**Remember:** The Koopman operator U of T sends f to f ∘ T, and the n-th orbit average of f is the average of f, Uf, …, Uⁿ⁻¹f.

*Makes the theorem clean to state or prove.* MSC 37A30 (Ergodic theorems, spectral theory, Markov operators). arXiv math.DS. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Koopman operator U of a map T sends a function f to f ∘ T. The n-th orbit average of f is the average of f, Uf, …, Uⁿ⁻¹f.

**Problem.** Suppose T preserves a probability measure and f is square-integrable. The orbit averages of f converge in mean square to its orthogonal projection onto the fixed functions.

**How the definition helps.** When T preserves the measure, U preserves the mean-square norm, so the orbit average is the average of the first n powers of a norm-preserving operator (our own). Von Neumann's mean ergodic theorem says such averages converge to the projection onto the fixed functions, those with f ∘ T = f.

**nLab:** [Koopman operator](https://ncatlab.org/nlab/show/Koopman+operator). It says: “The Koopman operator Cφ of a morphism φ is defined by pre-composing with φ.”

**Paper or page:** [Mean Ergodic Theorem](https://proofwiki.org/wiki/Mean_Ergodic_Theorem). It says: “converges in the L²-norm”

**Sources:**

- [John von Neumann, Proof of the Quasi-Ergodic Hypothesis (1932)](https://doi.org/10.1073/pnas.18.1.70)

### Unique ergodicity forces uniform averages

**Remember:** A continuous map on a compact metric space is uniquely ergodic when exactly one Borel probability measure is invariant under it.

*Rules out counterexamples.* MSC 37A30 (Ergodic theorems, spectral theory, Markov operators), 37A25. arXiv math.DS. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A continuous map of a compact metric space is uniquely ergodic if exactly one Borel probability measure stays unchanged under the map.

**Problem.** For a uniquely ergodic continuous map of a compact metric space, orbit averages of continuous functions converge uniformly to their integrals against the invariant measure.

**How the definition helps.** Every weak limit of orbit-visit measures is invariant, so unique ergodicity makes it the one invariant measure (our own). If convergence were not uniform, longer and longer orbit segments would have averages missing the integral by a fixed amount (our own). A weak limit of their visit measures is invariant but gives a different integral, a contradiction. The identity on two points has two orbits with different averages, so uniqueness is needed (our own).

**nLab:** [ergodicity](https://ncatlab.org/nlab/show/ergodicity). It says: “There is a unique invariant probability measure”

**Paper or page:** [Equidistribution in 2-Nilpotent Polish Groups and triple restricted sumsets](https://arxiv.org/abs/2504.07865v2). It says: “is uniquely ergodic with unique invariant measure μₓ if and only if for every continuous function f ∈ C(X)”

**Sources:** none listed.

### Defining generators by symbolic names makes the system a shift

**Remember:** A finite measurable partition Q is a forward generator for T when distinct points on a full-measure set have distinct sequences of Q-pieces containing x, Tx, T²x, ….

*True by definition. Confidence: medium.* MSC 37A35 (Entropy and other invariants, isomorphism, classification in ergodic theory), 37B10. arXiv math.DS. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finite measurable partition Q is a forward generator for a map T when, on a set of full measure, distinct points have distinct symbolic names. The name of x lists which pieces contain x, Tx, T²x, and so on.

**Problem.** Consider a probability-preserving map on a standard Borel space with a forward generator of k pieces. Up to null sets, it is isomorphic to the one-sided k-symbol shift carrying the law of the names.

**How the definition helps.** The naming map is one-to-one on a set of full measure, and the name of Tx is the name of x with its first symbol dropped. So the naming map is the isomorphism once it has a measurable inverse (our own). The Lusin–Souslin theorem gives that inverse on an invariant Borel set of full measure, because a one-to-one Borel map has a Borel image and a Borel inverse.

**Wikipedia:** [Measure-preserving dynamical system](https://en.wikipedia.org/wiki/Measure-preserving_dynamical_system). It says: “A partition Q is called a generator or generating partition if μ-almost every point x has a unique symbolic name.”

**Sources:** none listed.

### Kolmogorov–Sinai entropy is an isomorphism invariant by its definition

**Remember:** The Kolmogorov–Sinai entropy of measure-preserving T is the supremum over finite measurable partitions Q of limₙ Hₙ/n, the Shannon entropy rate of n orbit labels.

*True by definition.* MSC 37A35 (Entropy and other invariants, isomorphism, classification in ergodic theory), 28D20. arXiv math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Kolmogorov–Sinai entropy of a measure-preserving map T is the supremum, over all finite measurable partitions Q, of the entropy rate of Q. The entropy rate of Q is limₙ Hₙ/n, where Hₙ is the Shannon entropy of the first n labels of Q along an orbit.

**Problem.** The Bernoulli shifts on two and on three equally likely symbols are not isomorphic, because their Kolmogorov–Sinai entropies are log 2 and log 3.

**How the definition helps.** An isomorphism carries each finite partition to one whose label sequences have the same probabilities, so it preserves the supremum (our own). Sinai’s generator theorem lets us compute with the coordinate partition of each shift. There each sequence of n labels has probability k⁻ⁿ, which gives Hₙ = n log k and rate log k.

**Wikipedia:** [Measure-preserving dynamical system](https://en.wikipedia.org/wiki/Measure-preserving_dynamical_system). It says: “where the supremum is taken over all finite measurable partitions. A theorem of Yakov Sinai in 1959 shows that the supremum is actually obtained on partitions that are generators.”

**Sources:**

- [Ya. G. Sinai, On the notion of entropy of a dynamical system, Doklady Akademii Nauk SSSR 124 (1959) 768–771; English version in Ya. G. Sinai, Selecta I, Springer (2010)](https://doi.org/10.1007/978-0-387-87870-6_1)
- [D. Ornstein, Bernoulli shifts with the same entropy are isomorphic, Advances in Mathematics 4 (1970) 337–352](https://doi.org/10.1016/0001-8708(70)90029-0)

### The partition supremum makes entropy decrease under factor maps

**Remember:** The entropy h(T) of probability-preserving T is the supremum over finite measurable partitions Q of h(T, Q) = limₙ Hₙ/n for the n-step Shannon entropy Hₙ.

*True by definition.* MSC 37A35 (Entropy and other invariants, isomorphism, classification in ergodic theory), 28D20. arXiv math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The entropy h(T) of a probability-preserving map T is the supremum, over all finite measurable partitions Q, of the rate h(T,Q) = limₙ Hₙ/n. Here Hₙ is the Shannon entropy of the first n labels of Q along an orbit.

**Problem.** Let T and S preserve probability measures. If a measure-preserving map π from T’s space to S’s satisfies π∘T = S∘π, then h(S) ≤ h(T).

**How the definition helps.** Each partition for S pulls back through π to one for T with the same rate, so each value in the supremum for S appears for T (our own). The rates agree because π preserves measure and π∘T = S∘π, so the two label sequences have the same law. A formula with one generating partition hides this, because a generator upstairs need not give one downstairs.

**Wikipedia:** [Measure-preserving dynamical system](https://en.wikipedia.org/wiki/Measure-preserving_dynamical_system). It says: “where the supremum is taken over all finite measurable partitions. A theorem of Yakov Sinai in 1959 shows that the supremum is actually obtained on partitions that are generators.”

**Sources:** none listed.

### Natural extensions make the maps h∘g and g∘h conjugate

**Remember:** The natural extension of continuous f on compact X maps each backward orbit (x₀, x₁, …) with f(xᵢ₊₁) = xᵢ to (f(x₀), x₀, x₁, …) in the product topology.

*True by definition. Confidence: medium.* MSC 37B02 (Dynamics in general topological spaces), 37C15, 54B35. arXiv math.DS. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The natural extension of a continuous self-map f of a compact space X acts on backward orbits, the sequences (x₀, x₁, …) with f(xᵢ₊₁) = xᵢ, in the product topology. It applies f at the front and keeps the whole past: (x₀, x₁, …) ↦ (f(x₀), x₀, x₁, …).

**Problem.** Let g from X onto Y and h from Y onto X be continuous maps of compact spaces. The natural extensions of h∘g and g∘h are conjugate even when the composites themselves are not.

**How the definition helps.** On backward orbits, g and h induce maps that are inverse to each other and intertwine the two natural extensions (our own proof). Send (x₀, x₁, …) to (g(x₁), g(x₂), …), and send (y₀, y₁, …) to (h(y₀), h(y₁), …). A direct check shows that the two composites are the identity and that both maps commute with the natural extensions.

**Paper or page:** [On conjugacy between natural extensions of 1-dimensional maps](https://arxiv.org/abs/2110.11440v1). It says: “the natural extensions of f and F are conjugate,”

**Sources:**

- [J. Boroński, P. Minc, S. Štimac, On conjugacy between natural extensions of 1-dimensional maps, arXiv:2110.11440 (2021)](https://arxiv.org/abs/2110.11440v1)

### Devaney chaos needs no metric, because sensitivity follows from the rest

**Remember:** A continuous map of an infinite metric space is Devaney chaotic when periodic points are dense and every nonempty open U has a forward iterate meeting every nonempty open V.

*True by definition. Confidence: medium.* MSC 37B05 (Dynamical systems involving transformations and group actions with special properties (minimality, distality, proximality, expansivity, etc.)), 37B20. arXiv math.DS. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A continuous map of an infinite metric space is Devaney chaotic when it is transitive and its periodic points are dense. Transitive means that for any nonempty open sets U and V, some forward iterate of U meets V.

**Problem.** On infinite metric spaces, topological conjugacy preserves Devaney chaos. It need not preserve sensitive dependence alone, which says that near every point some point later moves a fixed distance away.

**How the definition helps.** Both conditions use only open sets and orbits, so a conjugacy preserves them (our own). The theorem of Banks, Brooks, Cairns, Davis and Stacey says that they imply sensitive dependence on infinite metric spaces, so nothing metric is lost. On a non-compact space, a change of metric can destroy sensitive dependence alone (our own).

**Wikipedia:** [Chaos theory](https://en.wikipedia.org/wiki/Chaos_theory). It says: “In some cases, the last two properties above have been shown to actually imply sensitivity to initial conditions.”

**Sources:**

- [J. Banks, J. Brooks, G. Cairns, G. Davis, P. Stacey, On Devaney's definition of chaos, American Mathematical Monthly 99 (1992) 332–334](https://doi.org/10.1080/00029890.1992.11995856)

### On compact spaces, expansivity does not depend on the metric

**Remember:** A homeomorphism f of a metric space is expansive when some fixed ε₀ &gt; 0 puts every distinct pair at least ε₀ apart under some forward or backward iterate fⁿ.

*Rules out counterexamples. Confidence: medium.* MSC 37B05 (Dynamical systems involving transformations and group actions with special properties (minimality, distality, proximality, expansivity, etc.)). arXiv math.DS. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A homeomorphism f of a metric space is expansive if one fixed distance ε₀ &gt; 0 separates every pair. Any two distinct points are moved at least ε₀ apart by some iterate fⁿ, forward or backward.

**Problem.** On a compact metric space, whether a homeomorphism is expansive does not depend on the choice of metric for the topology. So topologically conjugate homeomorphisms are both expansive or both not.

**How the definition helps.** Compactness makes two metrics with the same topology uniformly equivalent, so a gap for one metric gives a gap for the other (our own). Without compactness this fails: x ↦ 2x on ℝ is expansive for the usual metric, but not for the metric \|arctan x − arctan y\| (our own example). There, the points x and (1 + δ)x stay within δ/2 of each other under every iterate.

**Wikipedia:** [Expansive homeomorphism](https://en.wikipedia.org/wiki/Expansive_homeomorphism). It says: “The space X is often assumed to be compact, since under that assumption expansivity is a topological property”

**Sources:** none listed.

### A graph presentation makes shift entropy a matrix growth rate

**Remember:** The vertex shift of a finite directed graph with at most one edge per ordered vertex pair is its left-shifted bi-infinite walks, with entropy limₙ (log Bₙ)/n for length-n walks Bₙ.

*True by definition.* MSC 37B10 (Symbolic dynamics), 37B40. arXiv math.DS. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The vertex shift of a finite directed graph is the set of its bi-infinite walks, written as vertex sequences and moved one step left. The graph has at most one edge from each vertex to each vertex. The entropy of the shift is limₙ log Bₙ/n, where Bₙ counts the distinct length-n blocks, which are finite walks of the graph.

**Problem.** Suppose the graph has an edge and each vertex can reach every other vertex. Then its shift has entropy log λ, where λ is the largest positive eigenvalue of its adjacency matrix.

**How the definition helps.** When each vertex reaches every other, every finite walk extends both ways, so Bₙ₊₁ is the sum of the entries of Aⁿ (our own). Perron–Frobenius gives a positive vector v with Av = λv. Comparing v with the all-ones vector bounds that sum above and below by positive constants times λⁿ.

**Wikipedia:** [Topological entropy](https://en.wikipedia.org/wiki/Topological_entropy), [Subshift of finite type](https://en.wikipedia.org/wiki/Subshift_of_finite_type). It says: “Then h(σ)=log λ where λ is the largest positive eigenvalue of A.”

**Sources:** none listed.

### Images of finite-type shifts make sofic shifts closed under coding

**Remember:** A sofic shift is the image under a continuous shift-commuting sliding block code of a finite-type shift defined by finitely many forbidden blocks.

*True by definition.* MSC 37B10 (Symbolic dynamics), 68Q45. arXiv math.DS. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A shift is sofic if a sliding block code maps a shift of finite type onto it. Here a shift of finite type is defined by a finite list of forbidden blocks, and a sliding block code is a continuous map that commutes with the shift.

**Problem.** The image of a sofic shift under a sliding block code is sofic.

**How the definition helps.** Sliding block codes compose, because a composite of continuous maps that commute with the shift is again one (our own). If X = ψ(Y) for a finite-type shift Y, then φ(X) = (φ∘ψ)(Y).

**Wikipedia:** [Shift space](https://en.wikipedia.org/wiki/Shift_space). It says: “Λ is a sofic shift if it is the image of a shift of finite type under sliding block code”

**Sources:**

- [B. Weiss, Subshifts of finite type and sofic systems, Monatsh. Math. 77 (1973) 462–474](https://doi.org/10.1007/bf01295322)

### Swapping graph halves conjugates shifts

**Remember:** Strong shift equivalence chains elementary steps where nonnegative integer matrices factor as RS and SR for rectangular nonnegative integer R and S.

*True by definition.* MSC 37B10 (Symbolic dynamics), 37C15. arXiv math.DS. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Two nonnegative integer matrices, read as graphs, are elementary strong shift equivalent if they are RS and SR for rectangular nonnegative integer matrices R and S. Read R as edges from one vertex set to a second and S as edges back, so RS and SR count two-step paths. Strong shift equivalence is a chain of such steps.

**Problem.** An edge shift advances one edge along a two-sided infinite path. Strong shift equivalent matrices give conjugate edge shifts, meaning a homeomorphism between their path spaces commutes with the shifts.

**How the definition helps.** An infinite path that alternates R-edges and S-edges can be cut into pairs in two ways, starting with an R-edge or one edge later (our own construction). The first cut gives a path in the graph of RS and the second a path in the graph of SR, and the change of cut is the conjugacy. Williams’s classification theorem gives the hard converse.

**Paper or page:** [Invertible and noninvertible symbolic dynamics and their C\*-algebras](https://arxiv.org/abs/2212.11188v2). It says: “are conjugate if and only if the matrices A and B are strong shift equivalent.”

**Sources:**

- [Robert F. Williams, Classification of Subshifts of Finite Type](https://doi.org/10.2307/1970908)

### Synchronizing words distinguish finite type

**Remember:** An allowed word w in a shift space is synchronizing when whenever uw and wv are allowed, uwv is allowed too.

*Rules out counterexamples.* MSC 37B10 (Symbolic dynamics). arXiv math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An allowed word w of a shift space is synchronizing if whatever may precede w and whatever may follow w can occur together. That is, whenever uw and wv are allowed, so is uwv.

**Problem.** A shift space is of finite type, meaning that a finite list of forbidden blocks defines it, exactly when every sufficiently long allowed word is synchronizing.

**How the definition helps.** In finite type, a word longer than every forbidden block puts each short window of uwv inside uw or inside wv, so it synchronizes (our own). Conversely, if words of length M synchronize, allowed blocks of length M + 1 glue along overlaps of length M, so these blocks alone define the shift. In the even shift, a long odd block of zeros accepts a one on either side, but not on both.

**Paper or page:** [Computational complexity of problems for deterministic presentations of sofic shifts](https://arxiv.org/abs/2112.03484v2). It says: “A shift space X is an SFT if and only if there exists an integer M ≥ 0 such that every word w ∈ ℬ(X) with \|w\| ≥ M is intrinsically synchronizing for X.”

**Sources:** none listed.

### Chain recurrence splits every compact flow into recurrent and gradient-like parts

**Remember:** A point is chain recurrent if for every ε &gt; 0 it returns to itself by orbit steps of duration ≥ 1 with jumps under ε.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 37B20 (Notions of recurrence and recurrent behavior in topological dynamical systems), 37B35. arXiv math.DS. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A point x of a flow is chain recurrent if, for every ε &gt; 0, it returns to itself when jumps shorter than ε are allowed. That is, there are points x = x₀, x₁, …, xₙ = x with n ≥ 1. For each i &lt; n, the orbit of xᵢ comes within ε of xᵢ₊₁ at some time t ≥ 1.

**Problem.** Every continuous flow on a compact metric space has a continuous real function that strictly decreases along each orbit outside the set of chain recurrent points. The function is constant along each orbit of chain recurrent points (our own).

**How the definition helps.** A point outside the chain-recurrent set cannot come back even with small jumps, so a function can decrease along its orbit (our own). The chain-recurrent set is closed and invariant, which the set of ordinary recurrent points need not be, so the split is clean (our own). Conley built the function from the attractor–repeller pairs of the flow (our own).

**Wikipedia:** [Conley's fundamental theorem of dynamical systems](https://en.wikipedia.org/wiki/Conley%27s_fundamental_theorem_of_dynamical_systems). It says: “every flow of a dynamical system with compact phase portrait admits a decomposition into a chain-recurrent part and a gradient-like flow part.”

**Sources:**

- [C. Conley, Isolated Invariant Sets and the Morse Index, CBMS Regional Conference Series in Mathematics 38, American Mathematical Society (1978)](https://doi.org/10.1090/cbms/038)

### Unique shadowing yields topological stability

**Remember:** Shadowing gives each ε &gt; 0 a δ &gt; 0 so a true orbit ε-tracks any two-sided δ-pseudo-orbit, and expansivity separates distinct points by c at some iterate.

*Rules out counterexamples.* MSC 37B25 (Stability of topological dynamical systems), 37B65. arXiv math.DS. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Shadowing for a homeomorphism f means that each ε &gt; 0 has a δ &gt; 0 with the following property. Every bi-infinite sequence with d(f(xᵢ), xᵢ₊₁) &lt; δ has a point y with d(fⁱ(y), xᵢ) &lt; ε for all integers i. Expansivity means that some c &gt; 0 lets an integer iterate of f move any two distinct points at least c apart.

**Problem.** An expansive homeomorphism with shadowing on a compact metric space is topologically stable. Each sufficiently nearby homeomorphism admits a continuous map close to the identity that intertwines it with the original system.

**How the definition helps.** When 2ε &lt; c the shadowing orbit is unique, since two shadowing orbits would stay within 2ε forever, against expansivity (our own). For a nearby homeomorphism g, each g-orbit has step errors below δ for f, and we send its start to the start of its unique shadow (our own). Uniqueness makes this map commute with time, and compactness with uniqueness makes it continuous. For the identity on a Cantor set, nearby constant orbits can shadow the same point, so the shadow is not unique.

**Wikipedia:** [Expansive homeomorphism](https://en.wikipedia.org/wiki/Expansive_homeomorphism). It says: “such that for every pair of points x ≠ y in X there is an integer n such that”

**Paper or page:** [Pointed Gromov-Hausdorff Topological Stability for non-compact metric spaces](https://arxiv.org/abs/2204.06649v1). It says: “If f is 𝒞-expansive and has the 𝒞-shadowing property then it is 𝒞-topologically stable.”

**Sources:**

- [Peter Walters, On the pseudo orbit tracing property and its relationship to stability](https://doi.org/10.1007/BFb0101795)

### The Conley index detects nonempty isolated invariant sets

**Remember:** An isolated invariant set S is all complete orbits inside a compact neighborhood N, and its Conley index is the pointed homotopy type of N/L for exit set L.

*True by definition.* MSC 37B30 (Index theory for dynamical systems, Morse-Conley indices). arXiv math.DS. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An isolated invariant set S of a flow is the set of all complete orbits inside some compact neighborhood of S. An index pair for S is such a neighborhood N with a compact exit set L, through which every orbit leaving N passes, under conditions that we omit. The Conley index of S is the pointed homotopy type of N/L, the space N with L collapsed to a basepoint.

**Problem.** If the Conley index of an isolated invariant set S is not the pointed homotopy type of a point, then S is nonempty.

**How the definition helps.** For empty S, taking N = L to be a single point gives an index pair, so the index of the empty set is a point (our own). Conley’s theorem that the index does not depend on the pair then makes a different index force S to be nonempty, without finding a trajectory.

**Wikipedia:** [Conley index theory](https://en.wikipedia.org/wiki/Conley_index_theory). It says: “If the index is nontrivial then the invariant set S is nonempty. This principle can be amplified to establish existence of fixed points and periodic orbits inside N.”

**Sources:**

- [C. Conley, Isolated invariant sets and the Morse index, CBMS Regional Conference Series in Mathematics 38 (1978)](https://doi.org/10.1090/cbms/038)

### Bundled orbit names scale entropy

**Remember:** Topological entropy is the supremum over finite open covers C of limₙ log N(n)/n, where N(n) is the fewest n-step names from C covering all orbits.

*True by definition.* MSC 37B40 (Topological entropy). arXiv math.DS. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a finite open cover C, an n-step name picks one member of C for each of the first n points of an orbit. The entropy of C is limₙ log N(n)/n, where N(n) is the fewest n-step names needed to cover every orbit. Topological entropy is the supremum of this entropy over all finite open covers.

**Problem.** For a continuous map of a compact metric space, the entropy of its k-th iterate is k times its entropy for each positive integer k.

**How the definition helps.** One reading of fᵏ can record k readings of f, so with the cover of k-step names of C, the rate for fᵏ is k times the rate of C (our own). Taking suprema gives h(fᵏ) ≥ k h(f). The block cover refines C, so the rate of fᵏ with C is at most k times the rate of f with C, and h(fᵏ) ≤ k h(f).

**Paper or page:** [Unifying topological entropy notions for piecewise continuous maps on the interval](https://arxiv.org/abs/2404.10867v1). It says: “hₜₒₚ(fᵏ) = k hₜₒₚ(f) for every integer k ≥ 0.”

**Sources:** none listed.

### Counting separated orbits gives isometries zero topological entropy

**Remember:** Bowen–Dinaburg entropy is the limit as ε → 0 of limsupₙ log N(n, ε)/n, where N(n, ε) is the max points with orbits &gt; ε apart at some k &lt; n.

*True by definition.* MSC 37B40 (Topological entropy). arXiv math.DS. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a continuous self-map f of a compact metric space, the Bowen–Dinaburg entropy counts orbit segments that can be told apart. N(n,ε) is the largest number of points whose orbits are pairwise more than ε apart at some time k &lt; n. The entropy is the limit as ε decreases to zero of limsupₙ log N(n,ε)/n.

**Problem.** Every isometry from a nonempty compact metric space to itself has zero topological entropy.

**How the definition helps.** An isometry keeps every distance, so the distance up to time n equals the original distance and N(n, ε) = N(1, ε) for every n (our own). Compactness makes N(1, ε) finite, so the growth rate is zero. Bowen’s theorem that this count agrees with the open-cover definition makes it the topological entropy.

**Wikipedia:** [Topological entropy](https://en.wikipedia.org/wiki/Topological_entropy). It says: “Since X is compact, N(n, ε) is finite and represents the number of distinguishable orbit segments of length n, assuming that we cannot distinguish points within ε of one another.”

**Sources:**

- [R. Bowen, Entropy for group endomorphisms and homogeneous spaces, Trans. Amer. Math. Soc. 153 (1971) 401–414](https://doi.org/10.1090/S0002-9947-1971-0274707-X)
- [R. L. Adler, A. G. Konheim, M. H. McAndrew, Topological entropy, Trans. Amer. Math. Soc. 114 (1965) 309–319](https://doi.org/10.1090/S0002-9947-1965-0175106-9)

### Defining topological entropy by open covers makes it a conjugacy invariant

**Remember:** Topological entropy is the supremum over finite open covers C of limₙ H(Cₙ)/n, where H is log fewest sets covering X and Cₙ joins C through f⁻⁽ⁿ⁻¹⁾C.

*True by definition.* MSC 37B40 (Topological entropy). arXiv math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a finite open cover C of a compact space X, H(C) is the logarithm of the fewest members of C that cover X. The topological entropy of a continuous map f of X is the supremum over all C of limₙ H(Cₙ)/n. Here Cₙ is the join of C, f⁻¹C, …, f⁻⁽ⁿ⁻¹⁾C, the cover by all intersections of one member from each.

**Problem.** Topologically conjugate maps of compact spaces have the same topological entropy.

**How the definition helps.** A conjugating homeomorphism carries open covers to open covers and joins to joins, so it preserves every term and the supremum. The metric definition of Bowen and Dinaburg needs a separate proof that every compatible metric gives the same value (our own).

**Wikipedia:** [Topological entropy](https://en.wikipedia.org/wiki/Topological_entropy). It says: “Topological entropy is an invariant of topological dynamical systems, meaning that it is preserved by topological conjugacy.”

**Sources:**

- [R. L. Adler, A. G. Konheim, M. H. McAndrew, Topological entropy, Transactions of the American Mathematical Society 114 (1965) 309–319](https://doi.org/10.1090/S0002-9947-1965-0175106-9)

### Koopman products add exponents

**Remember:** A Koopman eigenfunction with exponent λ is a nonzero function u in the chosen space satisfying u(Φₜ(x)) = exp(λt)u(x) for every x and t.

*True by definition.* MSC 37C10 (Dynamics induced by flows and semiflows), 34C14. arXiv math.DS. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a flow Φ and a chosen space of scalar functions, a Koopman eigenfunction with exponent λ is a nonzero function u in that space whose value grows by the factor exp(λt) along every trajectory. That is, u(Φₜ(x)) = exp(λt)u(x) for every state x and time t.

**Problem.** Suppose two such functions have exponents λ and μ. If their product belongs to the chosen space and is nonzero somewhere, it has exponent λ + μ.

**How the definition helps.** Along a trajectory, the product of the two functions picks up the factor exp(λt)exp(μt) = exp((λ + μ)t). A matrix acting on state vectors has no such product rule (our own).

**Paper or page:** [Participation Factors for Nonlinear Autonomous Dynamical Systems in the Koopman Operator Framework](https://arxiv.org/abs/2409.10105v1). It says: “Furthermore, there exist Koopman eigenvalues j₁λ₁ + ⋯ + jₙλₙ for all j₁,…,jₙ ∈ ℕ₀ such that j₁ + ⋯ + jₙ &gt; 1”

**Sources:** none listed.

### Topological equivalence lets systems with periodic orbits be structurally stable

**Remember:** Topological equivalence maps oriented orbits onto oriented orbits by a homeomorphism, and structural stability keeps a vector field equivalent under C¹-small perturbations.

*Makes the theorem clean to state or prove.* MSC 37C15 (Topological and differentiable equivalence, conjugacy, moduli, classification of dynamical systems), 37C20, 37E35. arXiv math.DS. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Two flows are topologically equivalent when a homeomorphism carries the oriented orbits of one onto those of the other, without matching times. A vector field is structurally stable if the flow of every C¹-small perturbation is topologically equivalent to its own flow.

**Problem.** Consider C¹ vector fields on the sphere, or on the closed disk with the field transverse to its boundary. Structural stability holds exactly when equilibria and cycles are finite in number, all are hyperbolic, and no saddle connections occur.

**How the definition helps.** Matching times would forbid any change in the period of a cycle, so no system with a cycle would be stable (our own). The Andronov–Pontryagin criterion then supplies the classification under these hypotheses.

**Wikipedia:** [Structural stability](https://en.wikipedia.org/wiki/Structural_stability). It says: “Without these restrictions, no continuous time system with fixed points or periodic orbits could have been structurally stable.”

**Sources:**

- [A. A. Andronov, L. S. Pontryagin, Coarse systems (1937), reprinted in V. I. Arnold (ed.), Geometric Methods in the Theory of Differential Equations, Springer (1988)](https://archive.org/details/geometricalmetho0000arno_o8o1)

### Lefschetz numbers make the zeta function rational

**Remember:** The Lefschetz number L(f) of a finite polyhedron map is the alternating trace sum on rational homology, and the Lefschetz zeta function is exp(∑ₙ≥₁ L(fⁿ)tⁿ/n).

*True by definition.* MSC 37C25 (Fixed points and periodic points of dynamical systems; fixed-point index theory; local dynamics), 37C30, 55M20. arXiv math.DS, math.AT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let f be a continuous self-map of a finite polyhedron, and let Mᵢ be the map that f induces on the rational homology group Hᵢ. The Lefschetz number L(f) is the alternating sum of the traces of the maps Mᵢ. The Lefschetz zeta function is exp(∑ₙ≥₁ L(fⁿ)tⁿ/n).

**Problem.** The Lefschetz zeta function is the product of the factors det(I − tMᵢ), with exponent −1 for even i and +1 for odd i. So it is rational and does not change when f is continuously deformed.

**How the definition helps.** Since fⁿ induces Mᵢⁿ, the number L(fⁿ) is the alternating sum of the traces tr(Mᵢⁿ). The identity −log det(I − tM) = ∑ₙ≥₁ tr(Mⁿ)tⁿ/n turns each trace series into a determinant (our own). Homotopic maps induce the same maps Mᵢ, so a deformation does not change the product.

**Wikipedia:** [Lefschetz zeta function](https://en.wikipedia.org/wiki/Lefschetz_zeta_function). It says: “Thus it is a rational function. The polynomials occurring in the numerator and denominator are essentially the characteristic polynomials of the map induced by f on the various homology spaces.”

**Sources:** none listed.

### Defining transfer by integration makes invariant densities fixed points

**Remember:** When T⁻¹ keeps null sets null on a σ-finite space, the transfer Lh transports the density h via ∫ (Lh)g dm = ∫ h(g∘T) dm for all bounded measurable g.

*True by definition.* MSC 37C30 (Functional analytic techniques in dynamical systems; zeta functions, (Ruelle-Frobenius) transfer operators, etc.), 37C40. arXiv math.DS. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let T be a measurable map of a σ-finite measure space with measure m, such that preimages of null sets are null. The transfer Lh of an integrable function h is the density of the measure h·m after transport by T. It is the function, unique up to equality almost everywhere, with ∫ (Lh)g dm = ∫ h(g∘T) dm for every bounded measurable g.

**Problem.** A probability density h gives a T-invariant measure h·m exactly when Lh = h almost everywhere.

**How the definition helps.** Pushing h·m forward by T gives the measure whose integral of g is ∫ h(g∘T) dm, which is ∫ (Lh)g dm by definition (our own). So the pushforward is Lh·m, and it equals h·m exactly when Lh = h almost everywhere.

**Wikipedia:** [Transfer operator](https://en.wikipedia.org/wiki/Transfer_operator). It says: “The left-adjoint of the Perron–Frobenius operator is the Koopman operator or composition operator.”

**Sources:** none listed.

### Edge shifts turn periodic-point counts into a rational zeta function

**Remember:** An edge shift is the left shift on two-sided walks in a finite directed graph, and the Artin–Mazur zeta function is exp(∑ₙ≥₁ \|Fix(Tⁿ)\| zⁿ/n) for finite Fix(Tⁿ).

*True by definition.* MSC 37C30 (Functional analytic techniques in dynamical systems; zeta functions, (Ruelle-Frobenius) transfer operators, etc.), 37B10. arXiv math.DS. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Artin–Mazur zeta function of a map T is exp(∑ₙ≥₁ \|Fix(Tⁿ)\| zⁿ/n), where Fix(Tⁿ) is the finite set of points fixed by Tⁿ. An edge shift is the left shift on the two-sided walks in a finite directed graph.

**Problem.** For an edge shift with adjacency matrix A, the zeta function is 1/det(I − zA). In particular, it is rational.

**How the definition helps.** A point fixed by Tⁿ is a closed n-step walk repeated forever, and the number of these walks with a chosen start is tr(Aⁿ) (our own). The formal identity ∑ₙ≥₁ tr(Aⁿ)zⁿ/n = −log det(I − zA) then gives the result by exponentiation. Every shift of finite type can be recoded as an edge shift, so its zeta function is rational too.

**Wikipedia:** [Subshift of finite type](https://en.wikipedia.org/wiki/Subshift_of_finite_type), [Artin–Mazur zeta function](https://en.wikipedia.org/wiki/Artin%E2%80%93Mazur_zeta_function). It says: “For subshifts of finite type, the zeta function is a rational function of z”

**Sources:**

- [M. Artin, B. Mazur, On periodic points, Ann. of Math. 81 (1965) 82–99](https://doi.org/10.2307/1970384)

### Normalized weights undo pullback

**Remember:** A transfer operator sums f over each point's T-preimages with weights, and it is normalized when those weights are nonnegative and sum to 1 at every point.

*True by definition.* MSC 37C30 (Functional analytic techniques in dynamical systems; zeta functions, (Ruelle-Frobenius) transfer operators, etc.), 37D35. arXiv math.DS. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A transfer operator for a map T sends a function f to a weighted sum of its values over the preimages of each point. It is normalized when the weights are nonnegative and add up to one at each point, so it averages f over each fiber.

**Problem.** A normalized transfer operator for a map T is a left inverse of composition with T: it sends f∘T back to f.

**How the definition helps.** Every preimage of y has the same value f(y) under f∘T, so the weighted sum is f(y) times the total weight, which is one (our own).

**Paper or page:** [Measurable multiresolution systems, endomorphisms, and representations of Cuntz relations](https://arxiv.org/abs/2304.14558v1). It says: “The adjoint operator Sσ\* is a transfer operator Sσ\*(g(f ∘ σ)) = f Sσ\*(g).”

**Sources:**

- [David Ruelle, Statistical mechanics of a one-dimensional lattice gas (1968)](https://doi.org/10.1007/BF01654281)

### Writing the Artin–Mazur zeta as a product over orbits gives integer coefficients

**Remember:** For finitely many fixed points per iterate fⁿ, the Artin–Mazur zeta function exp(∑ₙ≥₁ \|Fix(fⁿ)\|zⁿ/n) has orbit product form ∏ 1/(1 − zᵈ) over periodic orbits of length d.

*True by definition.* MSC 37C30 (Functional analytic techniques in dynamical systems; zeta functions, (Ruelle-Frobenius) transfer operators, etc.). arXiv math.DS. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a map f of a set with finitely many points fixed by each iterate fⁿ, the Artin–Mazur zeta function is exp(∑ₙ≥₁ \|Fix(fⁿ)\|zⁿ/n). Its orbit product form is the product, over the periodic orbits, of 1/(1 − zᵈ), where d is the orbit length.

**Problem.** The Artin–Mazur zeta function is a power series with nonnegative integer coefficients.

**How the definition helps.** Each factor 1/(1 − zᵈ) is 1 + zᵈ + z²ᵈ + …, a series with coefficients zero and one (our own). A product of such series has nonnegative integer coefficients, and only finitely many orbits have length at most N, so each coefficient is a finite sum (our own). Formal logarithms show that the product equals the exponential definition, because an orbit of length d contributes d fixed points of fⁿ exactly when d divides n.

**Wikipedia:** [Artin–Mazur zeta function](https://en.wikipedia.org/wiki/Artin%E2%80%93Mazur_zeta_function). It says: “Note that the zeta function is defined only if the set of fixed points is finite for each n.”

**Sources:**

- [Michael Artin and Barry Mazur, On Periodic Points (1965)](https://doi.org/10.2307/1970384)

### Pseudo-orbits make computed orbits of chaotic maps meaningful

**Remember:** A two-sided ε-pseudo-orbit of a self-map f on a metric space is a bi-infinite sequence (xᵢ) satisfying d(f(xᵢ), xᵢ₊₁) &lt; ε for every integer i.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 37C50 (Approximate trajectories (pseudotrajectories, shadowing, etc.) in smooth dynamics), 37B65. arXiv math.DS. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A two-sided ε-pseudo-orbit of a self-map f of a metric space is what a computer produces with an error below ε at each step. Formally, it is a sequence (xᵢ) over all integers i with d(f(xᵢ), xᵢ₊₁) &lt; ε.

**Problem.** Let Λ be a compact invariant set of a diffeomorphism f that is hyperbolic: the derivative uniformly contracts some directions and expands the rest. Then Λ has a neighborhood in which every pseudo-orbit with small enough step errors stays within any prescribed distance δ of a true orbit.

**How the definition helps.** A computed trajectory with step errors below ε is an ε-pseudo-orbit, so the shadowing lemma for hyperbolic sets applies to it. The lemma gives a true orbit that stays within δ at every time, possibly from a different starting point (our own).

**Wikipedia:** [Shadowing lemma](https://en.wikipedia.org/wiki/Shadowing_lemma). It says: “every pseudo-orbit (which one can think of as a numerically computed trajectory with rounding errors on every step) stays uniformly close to some true trajectory”

**Sources:**

- [S. M. Hammel, J. A. Yorke, C. Grebogi, Numerical orbits of chaotic processes represent true orbits, Bulletin of the American Mathematical Society 19 (1988) 465–469](https://doi.org/10.1090/S0273-0979-1988-15701-1)

### Positive invariant volume excludes sinks

**Remember:** An invariant volume of a flow is a measure with a smooth positive density giving every set and its image under the flow the same volume.

*Rules out counterexamples.* MSC 37C70 (Attractors and repellers of smooth dynamical systems and their topological structure), 37J60. arXiv math.DS. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An invariant volume of a flow is a measure with a smooth positive density that gives each set and its image under the flow the same volume.

**Problem.** A smooth flow on a positive-dimensional manifold with a smooth positive invariant volume has no asymptotically stable equilibrium. Such an equilibrium keeps all close enough starting points close for all future time and attracts them.

**How the definition helps.** Asymptotic stability eventually sends a compact neighborhood of positive volume into a ball of smaller volume, which invariance forbids (our own). A positive density gives the neighborhood positive volume and small balls small volume (our own). Any invariant measure would not do: a damped pendulum preserves the point mass at its stable equilibrium (our own).

**Paper or page:** [Invariant measures as obstructions to attractors in dynamical systems and their role in nonholonomic mechanics](https://arxiv.org/abs/2404.14156v1). It says: “Then there are no invariant measures in the class 𝒜.”

**Sources:**

- [Invariant measures as obstructions to attractors in dynamical systems and their role in nonholonomic mechanics](https://arxiv.org/abs/2404.14156v1)

### Rational angles let a billiard table unfold into a compact translation surface

**Remember:** A rational polygon has angles in ℚπ, giving a finite linear reflection group G; its unfolding glues one copy per element of G along matching reflected sides by translation.

*True by definition.* MSC 37C83 (Dynamical systems with singularities (billiards, etc.)), 37E35, 32G15. arXiv math.DS. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A simply connected polygon is rational if each of its angles is a rational multiple of π. Then the reflections in its sides, with their translation parts removed, generate a finite dihedral group G. The unfolding of the polygon takes one copy of the polygon for each element of G and glues each side of each copy, by a translation, to the same side of the copy reflected in that side.

**Problem.** The unfolding of a rational polygon is a compact translation surface, a surface glued from polygons by translations, and every billiard path in the polygon is the image of a straight line on this surface. So a billiard path takes only finitely many directions, and the billiard flow in a fixed direction is the straight-line flow on a compact translation surface.

**How the definition helps.** Reflecting the table at each bounce makes the path of the ball a straight line through the reflected copies, and two copies that differ by a translation count as the same copy. Rational angles are exactly what makes the group G finite, so that finitely many copies suffice and the surface is compact (our own). The usual phase space of the billiard is three-dimensional, the positions and directions of the ball; the unfolding replaces it by a surface on which each direction gives a flow (our own). The work moves into the study of straight-line flows on translation surfaces; for example, Kerckhoff, Masur and Smillie proved that the flow is uniquely ergodic in almost every direction, so that every infinite billiard path in such a direction spreads evenly over the table.

**Wikipedia:** [Translation surface](https://en.wikipedia.org/wiki/Translation_surface). It says: “Namely, if all angles of the polygon P<sub>0</sub> are rational multiples of π there is ramified cover of this surface which is a translation surface, which can be constructed from a union of copies of P<sub>0</sub>. The dynamics of the billiard flow can then be studied through the geodesic flow on the translation surface.”

**Sources:**

- [R. H. Fox, R. B. Kershner, Concerning the transitive properties of geodesics on a rational polyhedron, Duke Mathematical Journal 2 (1936), no. 1, 147–150](https://doi.org/10.1215/S0012-7094-36-00213-2)
- [A. N. Zemlyakov, A. B. Katok, Topological transitivity of billiards in polygons, Mathematical Notes of the Academy of Sciences of the USSR 18 (1975), no. 2, 760–764](https://doi.org/10.1007/BF01818045)
- [S. Kerckhoff, H. Masur, J. Smillie, Ergodicity of billiard flows and quadratic differentials, Annals of Mathematics 124 (1986), no. 2, 293–311](https://doi.org/10.2307/1971280)

### Transversality excludes fragile saddle connections in Morse–Smale flows

**Remember:** A closed-manifold smooth flow is Morse–Smale if its nonwandering set is finitely many hyperbolic equilibria and periodic orbits with stable/unstable tangent spaces spanning TₓM.

*Rules out counterexamples.* MSC 37D15 (Morse-Smale systems), 37C20, 37E35. arXiv math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A smooth flow on a closed manifold is Morse–Smale if two conditions hold. Its nonwandering set consists of finitely many hyperbolic equilibria and periodic orbits, and their stable and unstable manifolds meet transversely. Transversely means that at every intersection point the two tangent spaces together span the tangent space of the manifold.

**Problem.** Morse–Smale flows on closed manifolds are structurally stable. On closed orientable surfaces, Peixoto’s theorem says that structural stability is equivalent to the Morse–Smale condition.

**How the definition helps.** On a surface, an orbit joining two saddles lies in a one-dimensional stable and a one-dimensional unstable manifold, which share its tangent line and so do not span (our own). Such a connection breaks under a small perturbation, as when one tilts an upright torus. The Palis–Smale theorem gives structural stability, and Peixoto’s theorem gives the converse on closed orientable surfaces (our own).

**Wikipedia:** [Morse–Smale system](https://en.wikipedia.org/wiki/Morse%E2%80%93Smale_system), [Peixoto's theorem](https://en.wikipedia.org/wiki/Peixoto%27s_theorem). It says: “the stable and unstable manifolds of the saddle points do not intersect transversely, so the height function does not satisfy the Morse-Smale condition.”

**Sources:**

- [S. Smale, Morse inequalities for a dynamical system, Bulletin of the American Mathematical Society 66 (1960) 43–49](https://doi.org/10.1090/S0002-9904-1960-10386-2)

### Markov rectangles give finite-type coding

**Remember:** A Markov partition finitely covers a hyperbolic set by disjoint-relative-interior closed rectangles; f maps R's stable slice into S's and unstable over S's if x ∈ int R, f(x) ∈ int S.

*Makes the theorem clean to state or prove.* MSC 37D20 (Uniformly hyperbolic systems (expanding, Anosov, Axiom A, etc.)), 37B10. arXiv math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Markov partition of a hyperbolic set is a finite cover by closed rectangles with disjoint relative interiors, under conditions that we omit. Let the map f send an interior point x of a rectangle R into the interior of a rectangle S. Then f maps the stable slice of R through x into that of S, and the unstable slice over the whole unstable slice of S.

**Problem.** Let a diffeomorphism have a compact hyperbolic set made of the orbits that stay in a given neighborhood for all time. For a fine enough Markov partition, a continuous onto map codes this set by the shift on two-sided sequences of rectangles with allowed consecutive pairs.

**How the definition helps.** The slice conditions let any itinerary with allowed consecutive pairs extend one step at a time, so allowed pairs are enough (our own). Compactness gives a point for each infinite itinerary, and expansivity makes it unique for small rectangles, which also gives continuity. Boundary points may have several itineraries, and Bowen’s coding theorem gives surjectivity.

**Wikipedia:** [Markov partition](https://en.wikipedia.org/wiki/Markov_partition). It says: “the movement of a trajectory from one open cover to the next is determined only by the most recent cover, and not the history of the system.”

**Paper or page:** [Geometric Markov partitions for pseudo-Anosov homeomorphisms with prescribed combinatorics](https://arxiv.org/abs/2409.03066v1). It says: “is a continuous, surjective, and finite-to-one map.”

**Sources:**

- [Rufus Bowen, Markov Partitions for Axiom A Diffeomorphisms (1970)](https://doi.org/10.2307/2373370)

### Rotation averages survive coordinate changes

**Remember:** The rotation number of an orientation-preserving circle homeomorphism is limₙ (Fⁿ(x) − x)/n mod 1 for an increasing lift F on ℝ with F(x + 1) = F(x) + 1.

*True by definition.* MSC 37E10 (Dynamical systems involving maps of the circle). arXiv math.DS. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The rotation number of an orientation-preserving circle homeomorphism is its average displacement per step: the limit of (Fⁿ(x) − x)/n modulo integers. Here the circle is ℝ/ℤ and F is an increasing lift to ℝ with F(x + 1) = F(x) + 1.

**Problem.** Two such homeomorphisms f and g have equal rotation numbers if a continuous circle map h satisfies h∘f = g∘h. We require h to have a nondecreasing real lift H with H(x+1) = H(x)+1.

**How the definition helps.** A coordinate change moves points by a bounded amount, which vanishes after dividing by n (our own). Choose lifts with H∘F = G∘H, so H∘Fⁿ = Gⁿ∘H, and note that H(x) − x is bounded because it is periodic. So the n-step displacements of F at x and of G at H(x) differ boundedly, and by Poincaré’s theorem both limits exist and do not depend on x.

**Wikipedia:** [Rotation number](https://en.wikipedia.org/wiki/Rotation_number). It says: “The rotation number is invariant under topological conjugacy, and even monotone topological semiconjugacy”

**Sources:** none listed.

### Translation charts give every direction its own flow on the surface

**Remember:** A translation surface is a closed surface with finitely many cone points whose planar charts away from them change by translations z ↦ z + c.

*True by definition.* MSC 37E35 (Flows on surfaces), 30F30, 57M50. arXiv math.DS, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A translation surface is a closed surface with finitely many cone points and, away from them, charts to the plane whose changes of charts are translations z ↦ z + c. A general flat surface with cone points only has changes of charts that are a rotation followed by a translation.

**Problem.** On a translation surface, each direction θ gives a field of parallel unit vectors away from the cone points. So the straight lines of direction θ are the orbits of one area-preserving flow on the surface itself, defined except on the finitely many lines that run into a cone point, and a straight line never comes back to a point in a new direction.

**How the definition helps.** A translation has derivative the identity, so the constant vector field of direction θ in one chart is the same constant field in every chart, and the fields glue (our own). When the changes of charts include rotations, carrying a vector around a loop can turn it, and the straight lines only form a flow on the three-dimensional space of unit tangent vectors (our own). The work moves into finding translation charts: a holomorphic 1-form ω gives them by integrating ω, and a billiard table with rational angles gives them by unfolding.

**Wikipedia:** [Translation surface](https://en.wikipedia.org/wiki/Translation_surface). It says: “Moreover, the changes of charts are holomorphic maps, more precisely maps of the form z ↦ z + w for some w ∈ ℂ.”

**Sources:**

- [A. Zorich, Flat surfaces, in Frontiers in Number Theory, Physics, and Geometry I, Springer (2006), 437–583](https://doi.org/10.1007/978-3-540-31347-2_13)

### Bounded variation excludes wandering intervals

**Remember:** A circle diffeomorphism has derivative of bounded variation when ∑ \|f′(xᵢ₊₁) − f′(xᵢ)\| stays uniformly bounded over all finite ordered partitions.

*Rules out counterexamples.* MSC 37E45 (Rotation numbers and vectors), 37E10. arXiv math.DS. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A circle diffeomorphism f has derivative of bounded variation when the total change of f′ is bounded. That is, over every finite ordered partition of the circle, the sum of \|f′(xᵢ₊₁) − f′(xᵢ)\| stays below one bound.

**Problem.** Let an orientation-preserving circle diffeomorphism have irrational rotation number and derivative of bounded variation. Then it has no wandering interval, an open interval with pairwise disjoint forward images, and a homeomorphism conjugates it to a rotation.

**How the definition helps.** Since f′ is positive and continuous, log f′ also has bounded variation, and this variation bounds the log distortion of every iterate on an interval with disjoint images (our own). Denjoy’s theorem uses this bound to exclude wandering intervals and give the conjugacy. His C¹ counterexample, which has wandering intervals, shows that the bound is needed.

**Wikipedia:** [Denjoy's theorem on rotation number](https://en.wikipedia.org/wiki/Denjoy%27s_theorem_on_rotation_number). It says: “a continuous function with bounded variation on the interval \[0,1).”

**Sources:**

- [Arnaud Denjoy, Sur les courbes définies par les équations différentielles à la surface du tore (1932)](https://www.numdam.org/item/JMPA_1932_9_11__333_0/)

### Defining Lattès maps as quotients of torus maps makes their Julia set the whole sphere

**Remember:** A Lattès map is a degree ≥ 2 rational sphere map f satisfying f∘Θ = Θ∘L for an affine map L(z) = az + b on a complex torus T = ℂ/Λ and a non-constant holomorphic surjection Θ.

*True by definition.* MSC 37F10 (Dynamics of complex polynomials, rational maps, entire and meromorphic functions; Fatou and Julia sets), 30D05. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Lattès map is a rational map f of the Riemann sphere, of degree at least 2, for which there are a complex torus T = ℂ/Λ, a non-constant holomorphic map Θ from T onto the sphere, and an affine map L(z) = az + b of T with f∘Θ = Θ∘L. So f is the map that the torus map L induces on a quotient of the torus.

**Problem.** The Julia set of a Lattès map is the whole Riemann sphere. The Julia set is the closure of the repelling periodic points, and it is the set on which the iterates of f behave chaotically.

**How the definition helps.** Since deg f = deg L = \|a\|<sup>2</sup> ≥ 2, the torus map L multiplies all lengths by \|a\| &gt; 1, and its periodic points are dense in T, because the points of period n form a coset of the finite subgroup (a<sup>n</sup> − 1)<sup>−1</sup>Λ/Λ, which gets finer as n grows (our own; the article gives only the definition). The map Θ sends them to a dense set of periodic points of f, and each of these is repelling, because its multiplier, the derivative of the return map at the point, is a power of a. The Julia set is closed and contains every repelling periodic point, so it is the whole sphere. The work moved to the existence of such f as explicit rational maps, for example through the duplication formula for the Weierstrass ℘-function, and to the recognition of a torus behind a given formula such as (z<sup>2</sup> + 1)<sup>2</sup>/(4z(z<sup>2</sup> − 1)) (our own).

**Wikipedia:** [Lattès map](https://en.wikipedia.org/wiki/Latt%C3%A8s_map), [Complex dynamics](https://en.wikipedia.org/wiki/Complex_dynamics). It says: “In mathematics, a Lattès map is a rational map f = ΘLΘ<sup>−1</sup> from the complex sphere to itself such that Θ is a holomorphic map from a complex torus to the complex sphere and L is an affine map z → az + b from the complex torus to itself.”

**Sources:**

- [J. Milnor, On Lattès maps, in Dynamics on the Riemann Sphere, European Mathematical Society (2006), 9–43](https://doi.org/10.4171/011-1/1)

### Normalized escape rates scale

**Remember:** The escape rate of z under a polynomial P of degree d ≥ 2 is G(z) = limₙ log⁺\|Pⁿ(z)\|/dⁿ, where log⁺r = log max(1, r).

*True by definition.* MSC 37F10 (Dynamics of complex polynomials, rational maps, entire and meromorphic functions; Fatou and Julia sets), 30D05. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The escape rate of z under a polynomial P of degree d ≥ 2 is G(z) = limₙ log⁺\|Pⁿ(z)\|/dⁿ, where log⁺r = log max(1, r) and Pⁿ is the n-th iterate. Dividing by dⁿ matches the growth of the degree, since \|P(w)\| is roughly \|w\|ᵈ for large w.

**Problem.** The escape rate G exists for every complex polynomial of degree d ≥ 2 and satisfies G(P(z)) = dG(z). It vanishes exactly where the forward orbit is bounded.

**How the definition helps.** Replacing z by P(z) shifts the index by one, so G(P(z)) = dG(z) (our own). The bound \|log⁺\|P(w)\| − d log⁺\|w\|\| ≤ C makes successive terms differ by at most C/dⁿ⁺¹, so the limit exists and stays within a bounded distance of log⁺\|z\|. A bounded orbit gives G = 0, and an unbounded orbit reaches points of large modulus where G &gt; 0, so G &gt; 0 by scaling.

**Wikipedia:** [Julia set](https://en.wikipedia.org/wiki/Julia_set). It says: “those points whose orbits under iterations of f remain bounded.”

**Paper or page:** [Non-autonomous iteration of polynomials in the complex plane](https://arxiv.org/abs/2309.13447v3). It says: “In particular the function sequence \\\[ \\left(\\frac1{ \\deg p<sub>n</sub>\\cdot ...\\cdot \\deg p<sub>1</sub>}\\log ^+\\left\|p<sub>n</sub>\\circ ...\\circ p<sub>1</sub>\\right\|\\right)<sub>n=1</sub><sup>\\infty</sup> \\\]is uniformly convergent in $\\mathbb {C}$.”

**Sources:** none listed.

### Evaluating the Böttcher coordinate at the critical value shows that the Mandelbrot set is connected

**Remember:** For f<sub>c</sub>(z) = z² + c, the Böttcher coordinate Φ<sub>c</sub> satisfies Φ<sub>c</sub>(f<sub>c</sub>(z)) = Φ<sub>c</sub>(z)² and Φ<sub>c</sub>(z)/z → 1 near ∞, giving Φ<sub>M</sub>(c) = Φ<sub>c</sub>(c) outside the Mandelbrot set M of bounded 0-orbits.

*True by definition.* MSC 37F46 (Bifurcations; parameter spaces in holomorphic dynamics; the Mandelbrot and Multibrot sets), 37F10. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For f<sub>c</sub>(z) = z<sup>2</sup> + c, the Böttcher coordinate Φ<sub>c</sub> is the holomorphic function near ∞ with Φ<sub>c</sub>(f<sub>c</sub>(z)) = Φ<sub>c</sub>(z)<sup>2</sup> and Φ<sub>c</sub>(z)/z → 1. It extends to every point that escapes to ∞ faster than the critical point 0, and the critical value c is such a point when c lies outside the Mandelbrot set M, the set of c for which the orbit of 0 stays bounded. For c outside M, Douady and Hubbard define Φ<sub>M</sub>(c) = Φ<sub>c</sub>(c), the Böttcher coordinate of the point c in its own dynamical plane.

**Problem.** The map Φ<sub>M</sub> is a conformal isomorphism from the complement of the Mandelbrot set onto the complement of the closed unit disc. Hence the Mandelbrot set is connected.

**How the definition helps.** The definition replaces a question about the parameter plane by the position of one point in a dynamical plane, where the Böttcher coordinate is already available. Then Φ<sub>M</sub> is holomorphic, \|Φ<sub>M</sub>(c)\| tends to 1 as c tends to M, and Φ<sub>M</sub>(c)/c tends to 1 at ∞, so Φ<sub>M</sub> is a proper map (preimages of compact sets are compact) of degree one (our own summary). The work moved to the proof that Φ<sub>c</sub>(c) depends holomorphically on c and that the escape rate of the point c is continuous in c.

**Wikipedia:** [Mandelbrot set](https://en.wikipedia.org/wiki/Mandelbrot_set), [External ray](https://en.wikipedia.org/wiki/External_ray). It says: “Douady and Hubbard showed that the Mandelbrot set is connected. They constructed an explicit conformal isomorphism between the complement of the Mandelbrot set and the complement of the closed unit disk.”

**Sources:**

- [A. Douady, Julia sets and the Mandelbrot set, in H.-O. Peitgen, P. H. Richter, The Beauty of Fractals, Springer (1986), 161–174](https://doi.org/10.1007/978-3-642-61717-1_13)

### Shared randomness gives unique stationarity

**Remember:** Random maps contract on average when the same map shrinks expected distance by uniform λ &lt; 1, and Wasserstein distance is the infimum expected distance over joint samples of two laws.

*True by definition.* MSC 37H12 (Random iteration), 37A30. arXiv math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Random maps contract on average when moving two points by the same random map shrinks their expected distance by a uniform factor λ &lt; 1. On laws, the matching distance is the Wasserstein distance, the infimum of the expected distance over joint samples with the given laws.

**Problem.** Choose continuous maps independently from a fixed law on a compact parameter space, with continuous dependence on the parameter and point. On a compact metric state space, average contraction gives a unique stationary law, meaning one random step preserves it.

**How the definition helps.** Moving both points of a joint sample by one independent random map gives a joint sample of the new laws, with expected distance shrunk by λ (our own). Taking the infimum shows that one random step contracts Wasserstein distance by λ. Laws on a compact metric space form a complete space, so Banach’s fixed-point theorem gives exactly one stationary law.

**Paper or page:** [The Hutchinson-Barnsley theory for generalized iterated function systems by means of infinite iterated function systems](https://arxiv.org/abs/2204.00373v2). It says: “is contractive in the Monge-Kantorovich metric with Lip(Mℛ) ≤ λ &lt; 1.”

**Sources:** none listed.

### The symplectic definition makes Hamiltonian energy conservation immediate

**Remember:** For a closed, nondegenerate, alternating symplectic form ω, the Hamiltonian vector field X of H satisfies dH(Y) = ω(X, Y) for every tangent vector Y.

*True by definition.* MSC 37J06 (General theory of finite-dimensional Hamiltonian and Lagrangian systems, Hamiltonian and Lagrangian structures, symmetries, invariants), 70H05. arXiv math.SG, math-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Hamiltonian vector field X of an energy H on a symplectic manifold is defined by dH(Y) = ω(X, Y) for every tangent vector Y. Here the symplectic form ω is a closed, nondegenerate pairing of tangent vectors that is alternating, so ω(X, X) = 0.

**Problem.** The energy H remains constant along every trajectory of its Hamiltonian vector field.

**How the definition helps.** Along a trajectory the derivative of H is dH(X) = ω(X, X), which is zero because ω is alternating. In Hamilton’s equations the same fact appears as the cancellation of two terms (our own).

**Wikipedia:** [Hamiltonian vector field](https://en.wikipedia.org/wiki/Hamiltonian_vector_field). It says: “The Hamiltonian H is constant along the integral curves, because ⟨dH, γ̇⟩ = ω(X<sub>H</sub>(γ), X<sub>H</sub>(γ)) = 0.”

**Sources:** none listed.

### Signed products make canonical graphs Lagrangian

**Remember:** The signed form on M₁ × M₂ is the pullback of ω₂ minus ω₁, and a submanifold is Lagrangian when it has half the ambient dimension and the form vanishes on its tangent spaces.

*True by definition.* MSC 37J11 (Symplectic and canonical mappings). arXiv math.SG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let M₁ and M₂ be symplectic manifolds of the same dimension, with forms ω₁ and ω₂. The signed form on the product M₁ × M₂ is ω₂ minus ω₁, each pulled back by its coordinate projection. A submanifold is Lagrangian if it has half the ambient dimension and the form vanishes on its tangent spaces.

**Problem.** A diffeomorphism φ from M₁ to M₂ preserves the symplectic forms exactly when its graph is Lagrangian in the product with the signed form.

**How the definition helps.** On the graph of φ the signed form restricts to φ\*ω₂ − ω₁, which is zero exactly when φ preserves the forms (our own). The graph of a diffeomorphism has the dimension of M₁, half that of the product (our own). The plain sum would restrict to 2ω₁ on the graph of a map that preserves the forms, so it would fail (our own).

**Paper or page:** [Lectures on Symplectic Geometry, Poisson Geometry, Deformation Quantization and Quantum Field Theory](https://arxiv.org/abs/2012.14662v1). It says: “A diffeomorphism φ is a symplectomorphism if and only if Γφ is a Lagrangian submanifold of (M₁ × M₂, ω̃).”

**Sources:** none listed.

### Commuting flows make compact regular level sets tori

**Remember:** A symplectic 2n-manifold system is Liouville integrable with n Poisson-commuting conserved functions of independent differentials, and common levels where independence holds are regular.

*True by definition.* MSC 37J35 (Completely integrable finite-dimensional Hamiltonian systems, integration methods, integrability tests), 70H06. arXiv math.DS, math.SG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Hamiltonian system on a 2n-dimensional symplectic manifold is Liouville integrable when it has n conserved functions with independent differentials whose pairwise Poisson brackets vanish. A regular level set is a common level set of these functions on which the differentials are independent.

**Problem.** Every compact connected regular level set of a Liouville integrable system is an n-dimensional torus. On it the motion is a linear flow with constant velocity.

**How the definition helps.** Vanishing brackets make the n Hamiltonian flows commute, so together they give an action of the additive group ℝⁿ on each level set. This action has open orbits, so a connected level set is ℝⁿ modulo the times that fix a point (our own). Compactness makes those times a lattice ℤⁿ, so the level set is an n-torus with straight-line flows (our own).

**Wikipedia:** [Liouville–Arnold theorem](https://en.wikipedia.org/wiki/Liouville%E2%80%93Arnold_theorem). It says: “is furthermore compact and connected, it is diffeomorphic to the N-torus 𝕋ⁿ.”

**Paper or page:** [Deformational rigidity of integrable metrics on the torus](https://arxiv.org/abs/2210.02961). It says: “is diffeomorphic to an n-dimensional torus 𝕋ⁿ, called a Liouville torus.”

**Sources:**

- [V. I. Arnold, Mathematical Methods of Classical Mechanics, Graduate Texts in Mathematics, Springer (1989)](https://doi.org/10.1007/978-1-4757-2063-1)

### Commuting integrals give Lagrangian fibers

**Remember:** A completely integrable system on a symplectic 2n-manifold has n smooth Poisson-commuting functions with differentials independent on a dense open set and everywhere on regular levels.

*Rules out counterexamples.* MSC 37J35 (Completely integrable finite-dimensional Hamiltonian systems, integration methods, integrability tests), 53D12. arXiv math.DS, math.SG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** On a symplectic manifold of dimension 2n, a completely integrable system is a set of n smooth functions with pairwise zero Poisson brackets. Their differentials must be independent on a dense open set. A common level of the functions is regular if the differentials are independent at every point of it.

**Problem.** Every regular common level of these functions is Lagrangian, meaning it has dimension n and the symplectic form vanishes on its tangent spaces.

**How the definition helps.** A zero bracket means that each function is constant along the Hamiltonian field of the other, and that the two fields pair to zero under the symplectic form (our own). So on a regular level the n Hamiltonian fields are tangent and independent, and they span its n-dimensional tangent spaces (our own). Their pairings are zero, so the form vanishes on the level (our own). Without zero brackets this fails: on ℝ⁴ the common levels of position q₁ and its momentum p₁ are planes on which the form is nonzero (our own).

**Paper or page:** [Lectures on Symplectic Geometry, Poisson Geometry, Deformation Quantization and Quantum Field Theory](https://arxiv.org/abs/2012.14662v1). It says: “The corresponding level set f⁻¹(c) is a Lagrangian submanifold of M.”

**Sources:** none listed.

### Extra noncommuting integrals shrink invariant tori, closing Kepler orbits

**Remember:** A system with n degrees of freedom is superintegrable if k &gt; n independent conserved quantities have Poisson brackets depending on them and constant matrix kernel dimension m = 2n − k.

*Makes the theorem clean to state or prove.* MSC 37J35 (Completely integrable finite-dimensional Hamiltonian systems, integration methods, integrability tests), 70H06. arXiv math.DS, math.SG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A system with n degrees of freedom is superintegrable when it has k &gt; n independent conserved quantities whose Poisson brackets are functions of them. The matrix of these brackets must have a kernel of constant dimension m = 2n − k. This m is also the dimension of the common level sets.

**Problem.** Each compact connected common level set of a superintegrable system is a torus of dimension m = 2n − k, smaller than n. In the Kepler problem, five independent conserved quantities on six-dimensional phase space make these tori circles, so each bounded collision-free orbit is periodic.

**How the definition helps.** The kernel of the bracket matrix gives m functions of the conserved quantities whose commuting flows sweep out each m-dimensional level set (our own). The Liouville–Arnold argument then makes each compact connected level set an m-torus, and k = n gives back the Liouville–Arnold theorem (our own). In the Kepler problem, energy, angular momentum and the Runge–Lenz vector, which points to the nearest approach, give m = 1 (our own).

**Wikipedia:** [Superintegrable Hamiltonian system](https://en.wikipedia.org/wiki/Superintegrable_Hamiltonian_system). It says: “Then the fibered manifold F is a fiber bundle in tori Tᵐ.”

**Sources:**

- [A. S. Mishchenko and A. T. Fomenko, Generalized Liouville method of integration of Hamiltonian systems, Funct. Anal. Appl. 12 (1978) 113–121](https://doi.org/10.1007/BF01076254)

### Lax pairs preserve eigenvalues

**Remember:** A matrix Lax representation writes a system as dL/dt = BL − LB for state-dependent matrices L and B, changing L only by an infinitesimal basis change.

*True by definition.* MSC 37J35 (Completely integrable finite-dimensional Hamiltonian systems, integration methods, integrability tests), 70H06. arXiv math.DS, physics.class-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A matrix Lax representation writes a system as dL/dt = BL − LB, for matrices L and B whose entries depend on the state. This says that L changes only by an infinitesimal change of basis (our own).

**Problem.** In a finite-dimensional matrix Lax equation, the characteristic polynomial is constant along each solution.

**How the definition helps.** Solve dU/dt = BU with U(0) the identity; U stays invertible, and differentiating shows that U⁻¹LU is constant (our own). So L(t) is similar to L(0) and has the same characteristic polynomial (our own).

**Paper or page:** [Linearization, separability and Lax pairs representation of a₄⁽²⁾ Toda lattice](https://arxiv.org/abs/2501.02164v1). It says: “is given by: Ẋ = \[X(λ), Y(λ)\] by taking”

**Sources:**

- [Peter D. Lax, Integrals of nonlinear equations of evolution and solitary waves (1968)](https://doi.org/10.1002/cpa.3160210503)
- [Bruce Lionnel Lietap Ndi, Djagwa Dehainsala and Joseph Dongho, Linearization, separability and Lax pairs representation of a₄⁽²⁾ Toda lattice (2025)](https://arxiv.org/abs/2501.02164v1)

### Isoenergetic nondegeneracy traps orbits between KAM tori

**Remember:** An integrable Hamiltonian h(I) is isoenergetically nondegenerate when, on each energy level, its frequency ratios change with the actions at a nonzero rate.

*Rules out counterexamples. Confidence: medium.* MSC 37J40 (Perturbations of finite-dimensional Hamiltonian systems, normal forms, small divisors, KAM theory, Arnol'd diffusion), 70H08, 37J25. arXiv math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An integrable Hamiltonian h(I) is isoenergetically nondegenerate when, on each energy level, the ratios of its frequencies change with the actions at a nonzero rate. Equivalently, the Hessian of h, with the gradient of h added as an extra row and column, has nonzero determinant.

**Problem.** In two degrees of freedom, let h be isoenergetically nondegenerate. Then, under any small enough analytic perturbation, the actions of every orbit stay close to their initial values for all time.

**How the definition helps.** The condition puts surviving invariant 2-tori close together on every 3-dimensional energy surface, and each torus traps the orbits beside it (our own). Kolmogorov's nonzero Hessian is not enough, since (I₁² − I₂²)/2 + ε sin(θ₁ + θ₂) has orbits whose actions drift at speed ε (our own). With three or more degrees of freedom the tori no longer separate the energy surfaces, so the actions can drift, which is called Arnold diffusion.

**Wikipedia:** [Arnold diffusion](https://en.wikipedia.org/wiki/Arnold_diffusion). It says: “It occurs in systems with more than N=2 degrees of freedom, since the N-dimensional invariant tori do not separate the 2N-1 dimensional phase space any more.”

**Sources:**

- [V. I. Arnol'd, Small denominators and problems of stability of motion in classical and celestial mechanics, Russian Math. Surveys 18 (1963) 85–191](https://doi.org/10.1070/RM1963v018n06ABEH001143)

### Area preservation excludes fixed-point-free twist maps

**Remember:** A twist map of the closed annulus is a homeomorphism, isotopic to the identity, that turns its two boundary circles in opposite directions.

*Rules out counterexamples.* MSC 37J46 (Periodic, homoclinic and heteroclinic orbits of finite-dimensional Hamiltonian systems), 37E40. arXiv math.DS, math.SG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A twist map of the closed annulus is a homeomorphism, isotopic to the identity, that turns its two boundary circles in opposite directions. The Poincaré–Birkhoff theorem also asks that the map preserve area, or more generally a measure with positive density.

**Problem.** Every area-preserving twist map of the closed annulus has at least two fixed points.

**How the definition helps.** The elementary proof builds, from a twist map without fixed points, a loop mapped to one side of itself, which area preservation forbids. Without area preservation the theorem fails: let φ be an increasing bijection of \[0, 1\] with φ(r) &gt; r for 0 &lt; r &lt; 1 (our own). Then the twist map (r, θ) ↦ (φ(r), θ + (r − ½)/2), θ modulo 1, fixes no point (our own).

**Wikipedia:** [Poincaré–Birkhoff theorem](https://en.wikipedia.org/wiki/Poincar%C3%A9%E2%80%93Birkhoff_theorem). It says: “every area-preserving, orientation-preserving homeomorphism of an annulus that rotates the two boundaries in opposite directions has at least two fixed points.”

**Paper or page:** [An Elementary Proof of Poincaré's Last Geometric Theorem](https://arxiv.org/abs/2111.08855). It says: “Moreover, f(C) never crosses over C, and thus violates the existence of a positive integral invariant.”

**Sources:**

- [G. D. Birkhoff, Proof of Poincaré's geometric theorem, Trans. Amer. Math. Soc. 14 (1913) 14–22](https://doi.org/10.2307/1988766)
- [An Elementary Proof of Poincaré's Last Geometric Theorem, arXiv:2111.08855](https://arxiv.org/abs/2111.08855)

### Rescaled contact forms expose Reeb motion

**Remember:** A contact form η on a (2n + 1)-manifold has η ∧ (dη)ⁿ ≠ 0 everywhere, and the contact Hamiltonian field X of H satisfies η(X) = −H with Lie derivative aη for smooth a.

*True by definition.* MSC 37J55 (Contact systems), 53D10. arXiv math.SG, math.DS. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A contact form η on a (2n + 1)-manifold satisfies η ∧ (dη)ⁿ ≠ 0 everywhere. The contact Hamiltonian field X of a function H satisfies η(X) = −H, and its flow only rescales η (our own). That is, the Lie derivative of η along X is aη for a smooth function a.

**Problem.** Where H is nonzero, X is the Reeb field of −η/H. For a contact form α, its Reeb field R satisfies α(R) = 1 and dα(R,v) = 0 for every tangent vector v.

**How the definition helps.** Evaluating the rescaling identity on X shows that H changes along X by the same factor a, so the flow preserves α = −η/H (our own). Then α(X) = 1, and Cartan’s formula gives dα(X, ·) = (Lie derivative of α along X) − d(α(X)) = 0 (our own).

**Paper or page:** [Geometry of Mechanics](https://arxiv.org/abs/2401.12650v2). It says: “L(Xₕ)η = −ℛ(h)η”

**Sources:** none listed.

### Allocations extend Kac's return-time lemma to actions of any countable group

**Remember:** An allocation into A measurably chooses for almost every x a group element moving x into A, where each target point's fiber is the set of points moved to it.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 37A15 (General groups of measure-preserving transformations and dynamical systems), 37A30. arXiv math.DS. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** An allocation into a set A chooses, measurably for almost every point x, a group element that moves x into A. The fiber of a point of A is the set of points moved to it, and its size replaces the return time of Kac’s lemma.

**Problem.** Let a countable group act on a probability space and preserve the measure, and let almost every orbit meet a set A. Then for any allocation into A, the fiber sizes integrate to one over A.

**How the definition helps.** Split the space by which group element the allocation uses; each piece moves into A without changing its measure (our own). Integrating the fiber size over A adds up the measures of all pieces, which is the measure of the whole space, one. No order on the group is needed, unlike for first return times.

**Paper or page:** [Kac's Lemma and countable generators for actions of countable groups](https://arxiv.org/abs/2410.18488v2), [Kac's Lemma and countable generators for actions of countable groups](https://arxiv.org/abs/2410.18488v2). It says: “Using this notion, we formulate and prove generalization of Kac's lemma for an action of a general countable group, and another generalization that applies to probability preserving equivalence relations.”

**Sources:**

- [Tom Meyerovitch, Benjamin Weiss, Kac's Lemma and countable generators for actions of countable groups, arXiv:2410.18488 (2025)](https://arxiv.org/abs/2410.18488v2)

### A generating set makes the Furstenberg correspondence system unique up to isomorphism

**Remember:** A correspondence system is a probability-preserving action with a set A matching E's translate-intersection densities whose translates generate mod null sets.

*Rules out counterexamples. Confidence: medium.* MSC 37A44 (Relations between ergodic theory and number theory), 37A15, 37A35. arXiv math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Fix a subset E of a countable amenable group and a Følner sequence along which every finite intersection of translates of E has a density. A correspondence system is a probability-preserving action of the group with a set A whose finite intersections of translates have exactly those densities as measures. The translates of A must also generate all measurable sets modulo null sets (our own).

**Problem.** Every correspondence system on a standard probability space is isomorphic to the shift on the orbit closure of the indicator of E. The shift carries the measure that those densities determine, so the correspondence system is unique up to measurable isomorphism.

**How the definition helps.** The translates of A give each point a 0–1 name, and the intersection densities fix the law of these names (our own). Because the translates generate, the naming map is an isomorphism onto the shift with that law, for standard probability spaces. Without generation, a product with an unrelated system has the same densities but is not isomorphic.

**Paper or page:** [Uniqueness of a Furstenberg system](https://arxiv.org/abs/2005.07295v1). It says: “is unique up to a measurable isomorphism.”

**Sources:**

- [Vitaly Bergelson, Andreu Ferré Moragues, Uniqueness of a Furstenberg system, arXiv:2005.07295 (2020)](https://arxiv.org/abs/2005.07295v1)

### Banach proximality tests measure isomorphism of factor maps on point pairs

**Remember:** A factor map is Banach proximal when points with equal images have orbit distances averaging to zero along every left Følner sequence.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 37B05 (Dynamical systems involving transformations and group actions with special properties (minimality, distality, proximality, expansivity, etc.)), 37A35. arXiv math.DS. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A factor map π, a continuous equivariant surjection, is Banach proximal if any two points with the same image stay together on average along their orbits. That is, for every such pair x, x′ and every left Følner sequence Fₙ, the average of d(gx, gx′) over g ∈ Fₙ tends to zero.

**Problem.** For compact metric actions of a countable amenable group, a factor map is topo-isomorphic exactly when it is Banach proximal. Topo-isomorphic means that π is a measure isomorphism modulo null sets for every invariant probability on X (our own reading).

**How the definition helps.** A measure isomorphism needs almost every fiber to be one point for every invariant probability, and lifts that stay together on average are the pointwise form of this (our own). The paper’s Theorem 8.1 proves the equivalence.

**Paper or page:** [Mean equicontinuous factor maps](https://arxiv.org/abs/2411.15549v1), [Mean equicontinuous factor maps](https://arxiv.org/abs/2411.15549v1). It says: “We present that the notions of topo-isomorphy and Banach proximality coincide for all factor maps.”

**Sources:**

- [Till Hauser, Mean equicontinuous factor maps, arXiv:2411.15549 (2024)](https://arxiv.org/abs/2411.15549v1)

### Mean fiber diameter tests regularity of factor maps along orbits

**Remember:** The mean fiber diameter at y is the supremum over left Følner sequences of the limsup average of diam π⁻¹(gy) along y's orbit.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 37B05 (Dynamical systems involving transformations and group actions with special properties (minimality, distality, proximality, expansivity, etc.)), 37A35. arXiv math.DS. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** For a continuous equivariant surjection π between compact metric systems, the mean fiber diameter at y averages the diameters of the fibers π⁻¹(gy) along the orbit of y. Exactly, it is the supremum over left Følner sequences Fₙ of the limsup of the average of diam π⁻¹(gy) over g in Fₙ.

**Problem.** A factor map is regular if almost every fiber is a singleton for each invariant probability on the target (our own). For compact metric actions of amenable locally compact σ-compact groups, regularity is equivalent to zero mean fiber diameter at every point y.

**How the definition helps.** A fiber has diameter zero exactly when it is a single point, so zero mean diameter says that fibers are points on average along each orbit (our own). The paper’s Theorem 5.2 turns this orbit test into the condition for every invariant probability.

**Paper or page:** [Mean Diameter, Regularity and Diam-Mean Equicontinuity](https://arxiv.org/abs/2510.22484v1), [Mean Diameter, Regularity and Diam-Mean Equicontinuity](https://arxiv.org/abs/2510.22484v1). It says: “In the context of (not necessarily minimal) actions, we consider the mean diameter and use it to characterize regular factor maps.”

**Sources:**

- [Till Hauser, Mean Diameter, Regularity and Diam-Mean Equicontinuity, arXiv:2510.22484 (2025)](https://arxiv.org/abs/2510.22484v1)

### Orbit histories expose expansivity

**Remember:** A set-valued map is orbit expansive when some c &gt; 0 separates any two distinct right-infinite orbits by more than c in some coordinate.

*True by definition.* MSC 37B05 (Dynamical systems involving transformations and group actions with special properties (minimality, distality, proximality, expansivity, etc.)), 37B02. arXiv math.DS. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** For a set-valued self-map F of a metric space, a right-infinite orbit is a sequence (x₀, x₁, …) with xᵢ₊₁ ∈ F(xᵢ) for every i ≥ 0. The orbit shift drops x₀. F is orbit expansive if some c &gt; 0 lets any two distinct right-infinite orbits differ by more than c in some coordinate.

**Problem.** Suppose a set-valued map on a compact metric space has nonempty compact values and a closed graph. It is orbit expansive exactly when the orbit shift is positively expansive, meaning that forward iterates alone move distinct points a fixed distance apart.

**How the definition helps.** Use the metric ∑ᵢ 2⁻⁽ⁱ⁺¹⁾ min(1, d(xᵢ, yᵢ)) on orbits (our own). Shifting a separating coordinate to the front keeps half its distance, and a distance above c after shifting forces some coordinate distance above c. The closed graph makes the orbit space compact, so all compatible metrics give the same answer.

**Paper or page:** [Shadowing property for set-valued map and its inverse limit](https://arxiv.org/abs/2412.11221v2). It says: “Then F is expansive if and only if (Orbᵣ(X), σᵣF) is expansive.”

**Sources:** none listed.

### Stabilizers vary continuously on the universal irreducible extension of a flow

**Remember:** An extension of a G-flow X is irreducible if no proper closed subset covers X, and the universal one maps equivariantly over X onto all of them.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 37B05 (Dynamical systems involving transformations and group actions with special properties (minimality, distality, proximality, expansivity, etc.)), 22D05. arXiv math.GR, math.DS. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** An extension of a G-flow X, a compact Hausdorff space with a continuous G-action, is another G-flow with an equivariant continuous map onto X. An extension is irreducible if no proper closed subset of it maps onto X. The universal irreducible extension maps onto every irreducible extension of X, compatibly with the maps to X.

**Problem.** For a locally compact group G, the stabilizer map sends each point of a G-flow X to the closed subgroup of G that fixes it. For the Chabauty topology on subgroups, this map can be discontinuous on X, but it is continuous on the universal irreducible extension of X.

**How the definition helps.** Universality picks one canonical extension over X on which the theorem can be stated (our own). For the reflection x ↦ −x on \[−1, 1\], the stabilizer jumps at zero, so continuity fails on X itself. The cited theorem proves continuity on the universal irreducible extension for every locally compact group.

**Paper or page:** [Continuity of the stabilizer map and irreducible extensions](https://arxiv.org/abs/2302.03083v2). It says: “This map is not continuous in general. We prove that if one passes from X to the universal irreducible extension of X, the stabilizer map becomes continuous.”

**Sources:**

- [Adrien Le Boudec, Todor Tsankov, Continuity of the stabilizer map and irreducible extensions, arXiv:2302.03083v2 (2023)](https://arxiv.org/abs/2302.03083v2)

### The Furstenberg boundary turns C\*-simplicity into a freeness condition

**Remember:** The Furstenberg boundary maps continuously and equivariantly onto every compact Hausdorff Γ-space with dense orbits and point masses in weak-\* measure orbit closures.

*Makes the theorem clean to state or prove.* MSC 37B05 (Dynamical systems involving transformations and group actions with special properties (minimality, distality, proximality, expansivity, etc.)), 46L55, 46L05. arXiv math.OA, math.DS. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** The Furstenberg boundary of a discrete group Γ is the universal Γ-boundary: a Γ-boundary that maps continuously and equivariantly onto every other. A Γ-boundary is a compact Hausdorff Γ-space with dense orbits in which the weak-\* orbit closure of every probability measure contains a point mass.

**Problem.** A discrete group Γ is C\*-simple exactly when no nonidentity element fixes a nonempty open set of its Furstenberg boundary pointwise. C\*-simple means that the reduced group C\*-algebra has no closed two-sided ideals except zero and itself.

**How the definition helps.** Universality picks one action of Γ on which to test for fixed open sets (our own). The theorem of Kalantar and Kennedy says that C\*-simplicity is this condition, called topological freeness, on the Furstenberg boundary.

**Paper or page:** [Simplicity of crossed products of the actions of totally disconnected locally compact groups on their boundaries](https://arxiv.org/abs/2312.15754). It says: “(i) The reduced group C\*-algebra C\*λ(Γ) of Γ is simple. (ii) The reduced crossed product C(∂FΓ) ⋊ᵣ Γ is simple. (iii) The action Γ ↷ ∂FΓ is free.”

**Sources:**

- [Ryoya Arimoto, Simplicity of crossed products of the actions of totally disconnected locally compact groups on their boundaries, J. Funct. Anal. 288.3 (2025), 110732, arXiv:2312.15754](https://arxiv.org/abs/2312.15754)
- [Mehrdad Kalantar, Matthew Kennedy, Boundaries of reduced C\*-algebras of discrete groups, J. Reine Angew. Math. (2017)](https://doi.org/10.1515/crelle-2014-0111)
- [Emmanuel Breuillard, Mehrdad Kalantar, Matthew Kennedy, Narutaka Ozawa, C\*-simplicity and the unique trace property for discrete groups, Publ. Math. IHÉS (2017)](https://doi.org/10.1007/s10240-017-0091-2)

### A spacing shift is mixing exactly when it allows all large gaps

**Remember:** The spacing shift Σₚ consists of all 0–1 sequences in which the distance between any two 1s lies in P.

*True by definition.* MSC 37B10 (Symbolic dynamics), 37B05. arXiv math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Fix a set P of positive integers. The spacing shift Σₚ is the set of 0–1 sequences in which any two 1s are a distance in P apart.

**Problem.** The spacing shift Σₚ is topologically mixing exactly when P has finite complement in the positive integers.

**How the definition helps.** Mixing the cylinder with a one at zero with itself forces n ∈ P for every sufficiently large n (our own). Conversely, if P contains all gaps above N, place any two allowed words more than N apart and fill every remaining site with zeros. Every cross-word gap then belongs to P, proving mixing.

**Paper or page:** [On stronger forms of Devaney chaos](https://arxiv.org/abs/2505.15286v1). It says: “Σₚ mixing ⇔ P is co–finite.”

**Sources:**

- [Shital H. Joshi, Ekta Shah, On stronger forms of Devaney chaos, arXiv:2505.15286 (2025)](https://arxiv.org/abs/2505.15286v1)

### Independent coset patterns multiply

**Remember:** The free extension of an H-subshift Y to G consists of all configurations x on G with h ↦ x(gh) in Y for every g ∈ G.

*True by definition.* MSC 37B10 (Symbolic dynamics). arXiv math.DS. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** Let H be a subgroup of a group G and Y a nonempty subshift on H over a finite alphabet. The free extension of Y puts a copy of Y on each left coset gH, independently. Exactly, it consists of the configurations x on G such that h ↦ x(gh) belongs to Y for every g ∈ G.

**Problem.** In a free extension, the number of allowed patterns on a finite window is the product of the numbers of allowed patterns on its parts in each coset.

**How the definition helps.** The constraint acts only within each coset, so allowed patterns on the parts of a window in different cosets combine into one allowed pattern (our own). Each part extends to a configuration on its coset, and configurations on different cosets join freely. General extensions can link cosets, so their counts can be smaller.

**Paper or page:** [Projectional entropy for actions of amenable groups](https://arxiv.org/abs/2403.01230v1). It says: “Let F₁,…,Fₙ ∈ ℱ(G) be subsets of different cosets.”

**Sources:**

- [Michał Prusik, Projectional entropy for actions of amenable groups, Lemma 3.7](https://arxiv.org/abs/2403.01230v1)

### Receptive lifts preserve least periods

**Remember:** A periodic point is receptive when two fixed synchronizing words can bracket every long enough repetition of its least period block.

*Rules out counterexamples.* MSC 37B10 (Symbolic dynamics). arXiv math.DS. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** An irreducible sofic shift is the set of label sequences of two-sided paths in a finite strongly connected labeled graph. A word synchronizes when any allowed left and right contexts of it can occur together. A periodic point w is receptive if two fixed synchronizing words can bracket every long enough repetition of its least period block.

**Problem.** Let w be a periodic point of an irreducible sofic shift Y, and call a continuous shift-commuting surjection onto Y a factor code. Then w is receptive exactly when some factor code from an irreducible finite-type shift maps a point of the same least period to w.

**How the definition helps.** Receptivity excludes a parity obstruction to lifting the least period (our own). In the even shift every synchronizing word contains a one, so between two fixed synchronizing words a block of zeros has a fixed parity, and the all-zero point is not receptive. The cited lifting theorem proves both directions.

**Paper or page:** [Factorizable embeddings and the period of an irreducible sofic shift](https://arxiv.org/abs/2508.02554v2). It says: “Then, w is receptive if and only if there is an irreducible SFT X, a factor code π : X → Y and a periodic point x ∈ X with least period p such that π(x) = w.”

**Sources:**

- [Brian Marcus, Tom Meyerovitch, Klaus Thomsen, and Chengyu Wu, Factorizable embeddings and the period of an irreducible sofic shift, Theorem 4.7](https://arxiv.org/abs/2508.02554v2)

### Trees force linear word complexity

**Remember:** A shift is dendric when every allowed word, empty included, has a tree as its extension graph joining left a to right b for allowed awb.

*True by definition.* MSC 37B10 (Symbolic dynamics). arXiv math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The extension graph of an allowed word w joins a left letter a, with aw allowed, to a right letter b, with wb allowed, whenever awb is allowed. A shift is dendric if the extension graph of every allowed word, including the empty word, is a tree.

**Problem.** In a dendric shift using d letters, there are exactly 1 + (d − 1)n words of length n.

**How the definition helps.** A tree has one fewer edge than vertices (our own). Write p(n) for the number of words of length n. Summing this identity over the words of length n gives p(n + 2) = 2p(n + 1) − p(n), since edges count two-sided extensions (our own). So every increment equals p(1) − p(0) = d − 1.

**Paper or page:** [𝒮-adic characterization of minimal dendric shifts](https://arxiv.org/abs/2206.00333v4). It says: “then pₓ(n) = (pₓ(1) − 1)n + 1 for every n.”

**Sources:** none listed.

### Sofic approximations let one surjunctivity proof cover amenable and residually finite groups

**Remember:** A group is sofic if maps into finite permutations are almost free actions on every finite subset, and surjunctive if every injective cellular automaton over it is surjective.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 37B15 (Dynamical aspects of cellular automata), 20E26, 20F65. arXiv math.GR, math.DS. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A group G is sofic if for every finite set F ⊂ G and every ε &gt; 0 there are a finite set V and a map σ from G to the permutations of V that is almost a free action on F: for g, h in F, σ(gh)v = σ(g)σ(h)v for all but at most ε\|V\| points v, and for g ≠ e in F, σ(g)v ≠ v for all but at most ε\|V\| points v. A cellular automaton over G is a continuous map from A<sup>G</sup> to itself, for a finite alphabet A, that commutes with the shift action of G, and G is surjunctive if every injective cellular automaton over G is surjective.

**Problem.** Gromov's theorem: every sofic group is surjunctive. Amenable groups and residually finite groups are sofic, so both classes are surjunctive.

**How the definition helps.** Følner sets with the translation action, and finite quotients acting on themselves, give such finite models, so both classes fall under the one definition (our own). If an injective automaton were not surjective, its image would miss some finite pattern. On a finite model V the automaton would still be almost injective on the colourings of V, yet its image would avoid that pattern near most points, which leaves too few colourings (our own). The work went into this counting estimate, which needs only the almost-action that the definition provides.

**Wikipedia:** [Sofic group](https://en.wikipedia.org/wiki/Sofic_group), [Surjunctive group](https://en.wikipedia.org/wiki/Surjunctive_group). It says: “They were introduced by Gromov as a common generalization of amenable and residually finite groups.”

**Sources:**

- [M. Gromov, Endomorphisms of symbolic algebraic varieties, Journal of the European Mathematical Society 1 (1999), 109–197](https://doi.org/10.1007/pl00011162)

### Maximum distance ensures set convergence

**Remember:** Tuples of m compact sets use the maximum Hausdorff distance, the greatest point-to-other-set distance, while updates unite m-input images.

*Makes the theorem clean to state or prove.* MSC 37B35 (Gradient-like behavior; isolated (locally maximal) invariant sets; attractors, repellers for topological dynamical systems), 39A30. arXiv math.DS. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** An update takes the latest m compact sets and forms the union of their images under finitely many maps with m inputs. The Hausdorff distance between two compact sets is the greatest distance from a point of either set to the other set. Tuples of m points, or of m sets, are compared by the maximum of their m distances.

**Problem.** Let finitely many maps from m copies of a complete metric space into it each shrink the maximum distance by a factor q &lt; 1. From any m nonempty compact starting sets, the updates converge in Hausdorff distance to the same compact set.

**How the definition helps.** One update sends two tuples of sets to new sets whose Hausdorff distance is at most q times the tuple distance (our own). After m updates every coordinate has been replaced, so the m-step map contracts the complete space of tuples of nonempty compact sets. It has a unique fixed tuple, by Banach's fixed-point theorem. The one-step update preserves this fixed tuple, so its coordinates agree, and every start converges to that one set.

**Paper or page:** [The Hutchinson-Barnsley theory for generalized iterated function systems by means of infinite iterated function systems](https://arxiv.org/abs/2204.00373v2). It says: “converges to A𝒮, the fractal attractor.”

**Sources:** none listed.

### Axioms for abstract entropy make every entropy limit exist at once

**Remember:** An abstract entropy scheme equips descriptions with an associative product, update λ, and size h so block sizes h(α·λα·…·λⁿ⁻¹α) are subadditive.

*True by definition. Confidence: medium.* MSC 37B40 (Topological entropy), 06F05. arXiv math.DS. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** An abstract entropy scheme consists of descriptions with an associative product, an update λ and a size h. Its axioms, which we omit, make block sizes subadditive. That is, aₙ = h(α·λα·…·λⁿ⁻¹α) satisfies aₙ₊ₘ ≤ aₙ + aₘ for all positive integers n and m.

**Problem.** In an abstract entropy scheme, for every description α the ratio aₙ/n converges to its infimum.

**How the definition helps.** The axioms make aₙ subadditive, and Fekete’s lemma says that a subadditive sequence has aₙ/n converging to its infimum. The paper derives subadditivity from the axioms in Lemma 2.3.7. Topological entropy and mean dimension fit the scheme, so each limit exists without a new proof. The work for a concrete entropy moves to checking the axioms (our own).

**Paper or page:** [Abstract entropy and expansiveness](https://arxiv.org/abs/2203.10394v2). It says: “is subadditive, that is, aₙ₊ₘ ≤ aₙ + aₘ for all n,m ≥ 1.”

**Sources:**

- [Mauricio Achigar, Abstract entropy and expansiveness, arXiv:2203.10394 (2023)](https://arxiv.org/abs/2203.10394v2)

### Bowen entropy respects countable unions

**Remember:** Bowen entropy is the r → 0 limit of the infimal s letting covers by long Bowen balls, where d(fⁱx, fⁱy) &lt; r for i &lt; n, cost arbitrarily little at exp(−sn) each.

*Rules out counterexamples.* MSC 37B40 (Topological entropy). arXiv math.DS. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The Bowen ball of length n and radius r about x contains the points y with d(fⁱx, fⁱy) &lt; r for all i &lt; n. With cost exp(−sn) per ball, s(r) is the infimum of the s at which covers of the set by long balls can cost arbitrarily little. The Bowen entropy of the set is the limit of s(r) as r decreases to zero.

**Problem.** For a homeomorphism of a compact metric space, the Bowen entropy of a countable union equals the supremum of its members’ Bowen entropies.

**How the definition helps.** For s above all the members’ entropies and fixed r and minimum ball length N, cover the j-th member at total cost below ε/2ʲ. The joined cover is countable and costs below ε (our own). Monotonicity under inclusion gives the reverse inequality. Counting with one fixed length fails this test, because the countably many periodic points of the full binary shift already show every word.

**Paper or page:** [Entropy properties of mostly expanding partially hyperbolic diffeomorphisms](https://arxiv.org/abs/2401.12465v1). It says: “hₜₒₚ(f,Y) = supₙ hₜₒₚ(f,Yₙ), where Y = ⋃ₙ∈ℕ Yₙ ⊂ X.”

**Sources:**

- [Rufus Bowen, Topological entropy for noncompact sets (1973)](https://doi.org/10.1090/S0002-9947-1973-0338317-X)

### Pattern counts make entropy additive

**Remember:** The entropy of a subshift is the limit of log(allowed patterns on F) / \|F\| over Følner windows F barely moved by translations.

*True by definition.* MSC 37B40 (Topological entropy), 37B10. arXiv math.DS. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** The entropy of a subshift, a closed translation-invariant set of configurations over a finite alphabet, measures how fast its allowed patterns grow. Take finite windows F that each fixed translation barely moves (Følner sets). The entropy is the limit of log(number of allowed patterns on F) divided by \|F\|.

**Problem.** For two subshifts over the same countable amenable group, the topological entropy of their product is the sum of their entropies.

**How the definition helps.** The allowed patterns of the product on a window are exactly the pairs of allowed patterns, so the counts multiply (our own). Logarithms turn the product into a sum, and the limit keeps it. The substantive theorem is that this count-based limit equals topological entropy defined with open covers.

**Paper or page:** [An embedding theorem for subshifts over amenable groups with the comparison property](https://arxiv.org/abs/2211.00215v2). It says: “Let X and T be subshifts. Then h(X × T) = h(X) + h(T).”

**Sources:**

- [Robert Bland, An embedding theorem for subshifts over amenable groups with the comparison property, Lemma 2.20](https://doi.org/10.1017/etds.2024.21)

### Presentation determinants give algebraic entropy

**Remember:** The characteristic element of a finitely generated torsion integer-Laurent module is ∏ p<sup>k</sup> up to a signed monomial, with k its length localized at (p).

*Makes the theorem clean to state or prove.* MSC 37B40 (Topological entropy), 11R06. arXiv math.DS, math.NT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Let R be the integer Laurent polynomial ring in d variables and M a finitely generated torsion R-module. The characteristic element of M is the product, over the irreducibles p, of p to the power ℓₚ, taken up to a signed monomial. Here ℓₚ is the length of M after inverting every element outside the ideal (p).

**Problem.** Let A be a square matrix over R with nonzero determinant, and let the variables act on the character group of Rⁿ/ARⁿ. This action has entropy equal to the logarithmic Mahler measure of det A, the mean of log\|det A\| over the unit torus.

**How the definition helps.** Entropy adds along exact sequences, and only principal prime pieces R/(p) contribute, each with the logarithmic Mahler measure of p. So the entropy is the logarithmic Mahler measure of the characteristic element, since ℓₚ counts the pieces R/(p). Smith normal form over the localization at (p) shows that ℓₚ is the exponent of p in det A, so the characteristic element of Rⁿ/ARⁿ is det A (our own).

**Wikipedia:** [Mahler measure](https://en.wikipedia.org/wiki/Mahler_measure). It says: “the entropy of the action is expressed as a sum of logarithmic Mahler measures over the generators of the principal associated prime ideals of the module.”

**Sources:**

- [Lind, Schmidt and Ward, Mahler measure and entropy for commuting automorphisms of compact groups](https://doi.org/10.1007/BF01231517)

### A safe symbol makes a shift of finite type an absolute retract

**Remember:** A safe symbol of a shift of finite type, defined by finitely many forbidden patterns, may overwrite any sites of a configuration while staying in the shift.

*True by definition. Confidence: medium.* MSC 37B51 (Multidimensional shifts of finite type), 37B10. arXiv math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A safe symbol s of a subshift Y is a symbol that may overwrite any set of sites of a configuration in Y, and the result stays in Y. Here Y is a shift of finite type: forbidding finitely many patterns defines it, so one finite window checks membership.

**Problem.** Over a countable group, a shift of finite type Y with a safe symbol is an absolute retract. That is, every subshift containing Y maps onto Y by a continuous shift-commuting map that fixes each point of Y.

**How the definition helps.** Overwrite with s every site lying in a window whose pattern does not occur in Y (our own). A bad window becomes all s, and a good window becomes a good pattern with some sites set to s, so both occur in Y by safety. The rule is local, commutes with shifts and fixes Y, so it is the required retraction.

**Paper or page:** [An embedding theorem for multidimensional subshifts](https://arxiv.org/abs/2312.05650v5). It says: “with a safe symbol is an absolute retract for the class of subshifts, and in particular has the map extension property.”

**Sources:**

- [Tom Meyerovitch, An embedding theorem for multidimensional subshifts, Ergodic Theory Dynam. Systems 45 (2025) 1870–1914, arXiv:2312.05650](https://arxiv.org/abs/2312.05650v5)

### The map extension property extends Krieger’s embedding theorem to abelian groups

**Remember:** Subshift Y has the map extension property if continuous shift-commuting maps from closed invariant subsets of X to Y extend whenever every x's stabilizer fixes some y ∈ Y.

*Makes the theorem clean to state or prove.* MSC 37B51 (Multidimensional shifts of finite type), 37B10. arXiv math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A subshift Y has the map extension property if partial maps into Y always extend. Take any subshift X in which each point x has some y in Y fixed by every group element that fixes x. Then every continuous shift-commuting map from a closed invariant subset of X into Y extends to such a map on all of X.

**Problem.** A subshift over ℤ has the map extension property exactly when it is a topologically mixing shift of finite type. So the paper's embedding theorem over countable abelian groups, with targets that have this property, contains Krieger's embedding theorem.

**How the definition helps.** Over ℤ the property is exactly Krieger's target condition, so the embedding theorem over abelian groups specializes to Krieger's. The stabilizer condition is needed because a periodic point can map only to a point with at least the same periods (our own).

**Paper or page:** [An embedding theorem for multidimensional subshifts](https://arxiv.org/abs/2312.05650v5). It says: “A ℤ-subshift has the map extension property if and only if it is a topologically mixing subshift of finite type.”

**Sources:**

- [Tom Meyerovitch, An embedding theorem for multidimensional subshifts, Ergodic Theory Dynam. Systems 45 (2025) 1870–1914, arXiv:2312.05650](https://arxiv.org/abs/2312.05650v5)

### Finite shadowing makes chain recurrent linear operators mixing

**Remember:** A continuous linear operator T has finite shadowing when each zero neighborhood U admits V so every finite chain with xᵢ₊₁ − Txᵢ ∈ V satisfies xᵢ − Tⁱy ∈ U for some y.

*Makes the theorem clean to state or prove.* MSC 37B65 (Approximate trajectories, pseudotrajectories, shadowing and related notions for topological dynamical systems), 37B20, 47A16. arXiv math.DS, math.FA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A continuous linear operator T has finite shadowing if every finite chain with small step errors is followed closely by a true orbit. Precisely, each zero neighborhood U has a zero neighborhood V with the following property. Whenever xᵢ₊₁ − Txᵢ ∈ V for all i &lt; n, some y has xᵢ − Tⁱy ∈ U for all i ≤ n.

**Problem.** On a topological vector space, a continuous linear operator with finite shadowing is chain recurrent exactly when it is topologically mixing. Chain recurrent means every point lies on closed chains with arbitrarily small step errors.

**How the definition helps.** Mixing asks only for finite orbit pieces from one open set to another, and finite shadowing turns small-error chains into such pieces (our own). The cited equivalence supplies chains of every large length from chain recurrence and linearity, and it gives the converse.

**Paper or page:** [On Shadowing and Chain Recurrence in Linear Dynamics](https://arxiv.org/abs/2305.02714v2). It says: “Then the following assertions are equivalent: T is chain recurrent; T is transitive; T is ergodic; T is weakly mixing; T is mixing.”

**Sources:**

- [Nilson C. Bernardes, Alfredo Peris, On Shadowing and Chain Recurrence in Linear Dynamics, Adv. Math. 441 (2024) 109539, arXiv:2305.02714](https://arxiv.org/abs/2305.02714v2)

### Periodic shadowing makes periodic points dense in the chain recurrent set

**Remember:** A continuous linear operator T has periodic shadowing when each zero neighborhood U admits V so any periodic chain with xᵢ₊₁ − Txᵢ ∈ V stays within U of a periodic orbit.

*True by definition.* MSC 37B65 (Approximate trajectories, pseudotrajectories, shadowing and related notions for topological dynamical systems), 37B20, 47A16. arXiv math.DS, math.FA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A continuous linear operator T has periodic shadowing if every periodic chain with small step errors is followed closely by a periodic orbit. Precisely, each zero neighborhood U has a zero neighborhood V with the following property. Every periodic sequence with all xᵢ₊₁ − Txᵢ in V has a periodic point y with xᵢ − Tⁱy ∈ U for all i ≥ 0.

**Problem.** Let T be a continuous linear operator on a topological vector space with periodic shadowing. Then periodic points are dense in CR(T), the points that return to themselves along chains with arbitrarily small step errors.

**How the definition helps.** A closed small-error chain through x, repeated forever, is a periodic chain, so periodic shadowing gives a periodic point near x (our own). Choose a symmetric U with x + U inside the target neighborhood, and build the chain with the matching V.

**Paper or page:** [Generalized Hyperbolicity, Stability and Expansivity for Operators on Locally Convex Spaces](https://arxiv.org/abs/2403.02843v2). It says: “Per(T) is dense in CR(T).”

**Sources:**

- [Nilson C. Bernardes, Blas M. Caraballo, Udayan B. Darji, Vinícius V. Fávaro, Alfred Peris, Generalized Hyperbolicity, Stability and Expansivity for Operators on Locally Convex Spaces, J. Funct. Anal. 288 (2025) 110696, arXiv:2403.02843](https://arxiv.org/abs/2403.02843v2)

### Isomorphic equivariant vector fields have the same stable relative equilibria

**Remember:** Equivariant vector fields X and Y are isomorphic when Y(x) − X(x) is the t = 0 velocity of exp(tψ(x))x for a smooth Lie-algebra map ψ with ψ(gx) = Ad(g)ψ(x).

*Makes the theorem clean to state or prove.* MSC 37C81 (Equivariant dynamical systems), 37C75. arXiv math.DS. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Two equivariant vector fields X and Y are isomorphic if they differ only by motion along group orbits. Precisely, Y(x) − X(x) is the velocity at t = 0 of exp(tψ(x))x, for a smooth map ψ to the Lie algebra with ψ(gx) = Ad(g)ψ(x).

**Problem.** Under a proper Lie group action, isomorphic equivariant vector fields have the same stable relative equilibria, points whose trajectories stay in their group orbits. Stable means that nearby trajectories stay near the group orbit.

**How the definition helps.** The fields differ only along group orbits, so they induce the same flow on the orbit space M/G. Stability of a relative equilibrium depends only on this orbit-space flow (our own).

**Paper or page:** [Nonlinear Stability of Relative Equilibria and Isomorphic Vector Fields](https://arxiv.org/abs/1707.02828v4), [Nonlinear Stability of Relative Equilibria and Isomorphic Vector Fields](https://arxiv.org/abs/1707.02828v4). It says: “and induce the same abstract flow on the orbit space M/G.”

**Sources:**

- [Stefan Klajbor-Goderich, Nonlinear Stability of Relative Equilibria and Isomorphic Vector Fields, arXiv:1707.02828 (2018)](https://arxiv.org/abs/1707.02828v4)

### The topological Markov property makes Gibbs and étale Gibbs measures the same

**Remember:** A subshift has the topological Markov property when each finite set A lies in a finite B such that matching on B ∖ A keeps x on A and y elsewhere in the subshift.

*Makes the theorem clean to state or prove.* MSC 37D35 (Thermodynamic formalism, variational principles, equilibrium states for dynamical systems), 37B10, 37B51. arXiv math.DS. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A subshift has the topological Markov property if a finite patch can be swapped in whenever a finite border around it matches. Precisely, each finite set A of sites lies in a finite set B such that, if x and y agree on B ∖ A, then x on A and y elsewhere is in the subshift.

**Problem.** For a subshift with the topological Markov property, a Borel probability measure is Gibbs exactly when it is étale Gibbs. This holds for interactions whose energy differences converge absolutely for configurations that differ at finitely many sites.

**How the definition helps.** Gibbs measures test every finite change of a configuration, while étale Gibbs measures test only changes that extend continuously to nearby configurations (our own). With the property, each finite change depends only on a finite border, so it is such a local change. The two tests then cover the same changes.

**Paper or page:** [The Lanford-Ruelle theorem for actions of sofic groups](https://arxiv.org/abs/2112.02334v4). It says: “then every Borel probability measure is Gibbs with respect f if and only if it is étale Gibbs with respect to f.”

**Sources:**

- [Sebastián Barbieri, Tom Meyerovitch, The Lanford-Ruelle theorem for actions of sofic groups, arXiv:2112.02334 (2022)](https://arxiv.org/abs/2112.02334v4)

### Irreducible permutations exclude the interval exchanges that split in two

**Remember:** An interval exchange translates n pieces of \[0, 1) into an order π, which is irreducible when π maps no {1, …, k} with 0 &lt; k &lt; n to itself.

*Rules out counterexamples.* MSC 37E05 (Dynamical systems involving maps of the interval), 37A25, 32G15. arXiv math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An interval exchange transformation cuts the interval \[0, 1) into n pieces of lengths λ<sub>1</sub>, …, λ<sub>n</sub> and puts them back in a new order, given by a permutation π, moving each piece by a translation. The permutation is irreducible if for no k with 0 &lt; k &lt; n it maps the set {1, …, k} to itself.

**Problem.** For every irreducible permutation and almost every choice of lengths, the interval exchange transformation is uniquely ergodic: Lebesgue measure is its only invariant probability measure (Masur, Veech).

**How the definition helps.** If π maps {1, …, k} to itself, the first k pieces only change places among themselves, so their union is an invariant set of measure strictly between 0 and 1; the map is then not even ergodic, since ergodic means that every invariant set has measure 0 or 1 (our own). The irreducible permutations are exactly the ones that do not split in this way. The theorem itself stays hard: the proofs see the map as the first return map of a straight-line flow on a translation surface, and they use the finite Masur–Veech measure on the space of such surfaces (our own).

**Wikipedia:** [Interval exchange transformation](https://en.wikipedia.org/wiki/Interval_exchange_transformation). It says: “If n&gt;2, and provided π satisfies certain non-degeneracy conditions (namely there is no integer 0 &lt; k &lt; n such that π({1,…,k}) = {1,…,k}), a deep theorem which was a conjecture of M.Keane and due independently to William A. Veech and to Howard Masur asserts that for almost all choices of λ in the unit simplex {(t<sub>1</sub>, …, t<sub>n</sub>) : ∑ t<sub>i</sub> = 1} the interval exchange transformation T<sub>π,λ</sub> is again uniquely ergodic.”

**Sources:**

- [M. Keane, Interval exchange transformations, Mathematische Zeitschrift 141 (1975), no. 1, 25–31](https://doi.org/10.1007/BF01236981)
- [H. Masur, Interval exchange transformations and measured foliations, Annals of Mathematics 115 (1982), no. 1, 169–200](https://doi.org/10.2307/1971341)
- [W. A. Veech, Gauss measures for transformations on the space of interval exchange maps, Annals of Mathematics 115 (1982), no. 2, 201–242](https://doi.org/10.2307/1971391)

### Forbidding cycles of whole disks makes filled-set components of box maps compact

**Remember:** A complex box map sends domain disks properly holomorphically onto disjoint range disks containing them equally or compactly, with no permutation forbidding whole-disk cycles.

*Rules out counterexamples. Confidence: medium.* MSC 37F10 (Dynamics of complex polynomials, rational maps, entire and meromorphic functions; Fatou and Julia sets), 37F25. arXiv math.DS, math.CV. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A complex box map sends finitely many domain disks properly and holomorphically onto finitely many disjoint range disks. Each domain disk lies in a range disk, and either equals it or is compactly inside it. The no permutation condition forbids a cycle of whole disks, the domain disks that equal their range disks.

**Problem.** For a complex box map with the no permutation condition, every connected component of the filled set, the points whose forward iterates are all defined, is compact.

**How the definition helps.** Without the condition, the identity on an open disk has the whole noncompact disk as its filled set (our own). With it, an orbit cannot cycle through whole disks forever, so it keeps entering domain disks with compact closure. Proper pullbacks then give nested pieces whose intersection, the component, is compact (our own).

**Paper or page:** [The dynamics of complex box mappings](https://arxiv.org/abs/2105.08654v2). It says: “each component of K(F) is compact;”

**Sources:**

- [Trevor Clark, Kostiantyn Drach, Oleg Kozlovski, Sebastian van Strien, The dynamics of complex box mappings, arXiv:2105.08654 (2022)](https://arxiv.org/abs/2105.08654v2)

### Invariant Beltrami coefficients turn Sullivan's no-wandering-domain theorem into a dimension count

**Remember:** An f-invariant Beltrami coefficient μ on the sphere has sup\|μ\| &lt; 1 and μ(f)·conj(f′)/f′ = μ a.e., giving quasiconformal deformation φ∘f∘φ⁻¹ via ∂φ/∂z̄ = μ·∂φ/∂z.

*True by definition. Confidence: medium.* MSC 37F31 (Quasiconformal methods in holomorphic dynamics; quasiconformal dynamics), 37F10, 30C62. arXiv math.DS, math.CV. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** Let f be a rational map of the Riemann sphere. An f-invariant Beltrami coefficient is a measurable function μ on the sphere with sup\|μ\| &lt; 1 and μ(f(z))·conj(f′(z))/f′(z) = μ(z) almost everywhere; it is a measurable field of small ellipses that f preserves. The quasiconformal deformation of f by μ is the map φ∘f∘φ<sup>−1</sup>, where φ is the homeomorphism of the sphere that solves the Beltrami equation ∂φ/∂z̄ = μ·∂φ/∂z.

**Problem.** Let f be a rational map of degree at least 2, and let U be a connected component of its Fatou set, the open set on which the iterates of f form a normal family (every sequence of iterates has a locally uniformly convergent subsequence). Then the sequence U, f(U), f(f(U)), … is eventually periodic, so f has no wandering domain.

**How the definition helps.** Each deformation φ∘f∘φ<sup>−1</sup> is holomorphic, so it is again a rational map of the same degree d, and such maps form a space of complex dimension 2d + 1 (our own summary of Sullivan's proof; the article gives only the statement). If U were wandering, its images would be pairwise disjoint, so a Beltrami coefficient chosen freely on one image of U could be spread along the whole orbit of U, forward and backward, to an f-invariant one (our own). This would put an infinite-dimensional family of deformations inside a finite-dimensional space. The work moved to the measurable Riemann mapping theorem, which solves the Beltrami equation with a solution that depends holomorphically on μ, and to the proof that enough of these deformations give different maps, which needs a study of the boundary of U (our own).

**Wikipedia:** [No-wandering-domain theorem](https://en.wikipedia.org/wiki/No-wandering-domain_theorem), [Complex dynamics](https://en.wikipedia.org/wiki/Complex_dynamics). It says: “The theorem states that a rational map f : Ĉ → Ĉ with deg(f) ≥ 2 does not have a wandering domain, where Ĉ denotes the Riemann sphere.”

**Sources:**

- [D. Sullivan, Quasiconformal homeomorphisms and dynamics I. Solution of the Fatou–Julia problem on wandering domains, Annals of Mathematics 122 (1985), 401–418](https://doi.org/10.2307/1971308)

### A conformal density on the limit set gives an eigenfunction with eigenvalue δ(2 − δ)

**Remember:** A conformal density of dimension δ satisfies μ(γA) = ∫<sub>A</sub> \|γ′\|<sup>δ</sup> dμ on the boundary sphere, and the Patterson–Sullivan measure lives on Γ's limit set at critical exponent δ.

*True by definition. Confidence: medium.* MSC 37F32 (Fuchsian and Kleinian groups as dynamical systems), 58J50, 30F40. arXiv math.DS, math.GT. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let Γ be a discrete group of isometries of hyperbolic 3-space ℍ<sup>3</sup> in the unit ball model; it also acts on the boundary sphere. A conformal density of dimension δ for Γ is a finite measure μ on the sphere with μ(γ(A)) = ∫<sub>A</sub> \|γ′\|<sup>δ</sup> dμ for all γ in Γ and all Borel sets A, where \|γ′\| is the factor by which γ stretches the round metric. The Patterson–Sullivan measure is such a μ carried by the limit set of Γ, the set where orbits accumulate, with δ the critical exponent: the infimum of the numbers s for which the sum over γ of e<sup>−s·d(x, γx)</sup> converges.

**Problem.** Let Γ be a finitely generated quasi-Fuchsian group, a discrete group of Möbius maps whose limit set is a Jordan curve, and let d &lt; 2 be the Hausdorff dimension of that curve. Then d(2 − d) is the lowest eigenvalue of the Laplacian on the hyperbolic 3-manifold ℍ<sup>3</sup>/Γ.

**How the definition helps.** For each boundary point ξ, the power P(x, ξ)<sup>δ</sup> of the Poisson kernel P(x, ξ) = (1 − \|x\|<sup>2</sup>)/\|x − ξ\|<sup>2</sup> is an eigenfunction of the hyperbolic Laplacian with eigenvalue δ(2 − δ), and the rule for μ is exactly what makes φ(x) = ∫ P(x, ξ)<sup>δ</sup> dμ(ξ) invariant under Γ (our own; the article states only the result). So φ is a positive eigenfunction on ℍ<sup>3</sup>/Γ with no further calculation, and a positive eigenfunction has eigenvalue at most the bottom of the spectrum, so δ(2 − δ) is at most the lowest eigenvalue (our own). The work moved to Patterson's construction of μ from the series above, to Sullivan's theorem that δ equals the Hausdorff dimension of the limit set for these groups, and to the reverse inequality, which holds because φ is square-integrable on the quotient when δ &gt; 1 (our own).

**Wikipedia:** [Quasicircle](https://en.wikipedia.org/wiki/Quasicircle). It says: “For a quasi-Fuchsian group Bowen (1979) and Sullivan (1982) showed that the Hausdorff dimension d of the limit set is always greater than 1. When d &lt; 2, the quantity λ = d(2 − d) ∈ (0,1) is the lowest eigenvalue of the Laplacian of the corresponding hyperbolic 3-manifold.”

**Sources:**

- [S. J. Patterson, The limit set of a Fuchsian group, Acta Mathematica 136 (1976), 241–273](https://doi.org/10.1007/BF02392046)
- [D. Sullivan, The density at infinity of a discrete group of hyperbolic motions, Publications Mathématiques de l'IHÉS 50 (1979), 171–202](https://doi.org/10.1007/BF02684773)
- [D. Sullivan, Related aspects of positivity in Riemannian geometry, Journal of Differential Geometry 25 (1987), 327–351](https://doi.org/10.4310/jdg/1214440979)

### Wedge powers give stochastic volume conservation

**Remember:** On a 2n-dimensional symplectic manifold, the symplectic volume form is the normalized n-fold wedge power ωⁿ/n! of the symplectic form ω.

*True by definition.* MSC 37J06 (General theory of finite-dimensional Hamiltonian and Lagrangian systems, Hamiltonian and Lagrangian structures, symmetries, invariants). arXiv math.DS. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** On a 2n-dimensional symplectic manifold, the symplectic volume form is ωⁿ/n!, built from the symplectic form ω alone as its normalized n-fold wedge power.

**Problem.** Consider a smooth Hamiltonian flow driven by continuous semimartingale noise, taken in the Stratonovich sense. With probability one it preserves the symplectic volume form wherever a smooth local flow exists.

**How the definition helps.** The volume form is built from ω alone, so any flow preserving ω preserves ωⁿ/n! (our own). Stratonovich integrals obey the ordinary chain rule, so the stochastic flow preserves ω because each driving Hamiltonian field does (our own).

**Paper or page:** [Semimartingale driven mechanics and reduction by symmetry for stochastic and dissipative dynamical systems](https://arxiv.org/abs/2312.09769v3). It says: “the symplectic volume form ωⁿ ≔ ω ∧ ⋯ ∧ ω (n times) is preserved under the flow of”

**Sources:**

- [Oliver D. Street and So Takao, Semimartingale driven mechanics and reduction by symmetry for stochastic and dissipative dynamical systems (2024)](https://arxiv.org/abs/2312.09769v3)

### Algebraic complete integrability makes solutions meromorphic in time

**Remember:** A complex integrable system is algebraically completely integrable when generic level sets are algebraic complex tori minus a hypersurface, with translation-invariant Hamiltonian flows.

*True by definition. Confidence: medium.* MSC 37J35 (Completely integrable finite-dimensional Hamiltonian systems, integration methods, integrability tests), 37J38, 14H70. arXiv math.DS, math.AG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A complex integrable system is algebraically completely integrable when each generic level set is an abelian variety with a divisor, a hypersurface, removed. An abelian variety is a compact complex torus cut out by polynomial equations. The Hamiltonian vector fields must be translation invariant on that torus.

**Problem.** For an algebraically completely integrable system, each coordinate of a generic solution extends to a meromorphic function of complex time. Some coordinate has a pole exactly at the times when the solution meets the removed divisor.

**How the definition helps.** On the torus each flow is a straight line z₀ + tv, and each coordinate is a meromorphic function of the torus point (our own). So each coordinate is meromorphic in t, with poles where the line meets the removed divisor (our own). The work moves into proving that a given system, such as the Kowalevski top, is algebraically completely integrable (our own).

**Wikipedia:** [Integrable system](https://en.wikipedia.org/wiki/Integrable_system). It says: “is an affine part of an abelian variety (usually the jacobian of a spectral curve)”

**Sources:**

- [M. Adler, P. van Moerbeke and P. Vanhaecke, Algebraic Integrability, Painlevé Geometry and Lie Algebras, Springer (2004)](https://doi.org/10.1007/978-3-662-05650-9)

### Casimirs of two pencil brackets Poisson-commute

**Remember:** A Poisson pencil is a line 𝒜 + λℬ of Poisson brackets including ℬ, and a Casimir of a member is a function whose bracket with every function vanishes for it.

*True by definition.* MSC 37J35 (Completely integrable finite-dimensional Hamiltonian systems, integration methods, integrability tests), 53D17, 37J37. arXiv math.SG, math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Poisson pencil is a family of brackets 𝒜 + λℬ in which every member, and ℬ itself, is a Poisson bracket. A Casimir of one member is a function whose bracket with every function vanishes for that member.

**Problem.** Let f be a Casimir of 𝒜 + μℬ and g a Casimir of 𝒜 + νℬ, with μ ≠ ν. Then f and g Poisson-commute for every bracket of the pencil.

**How the definition helps.** The bracket of f and g is affine in λ, and the Casimirs make it vanish at μ and ν, so it vanishes for every λ (our own). For the Lie–Poisson bracket and a constant bracket, this shows that Mishchenko and Fomenko's shifted integrals with different shifts commute (our own). The work moves to Casimirs of one bracket, which need a limit argument and a regular bracket, as in the paper's theorem (our own).

**Paper or page:** [Integrability of bi-Hamiltonian systems using Casimir functions and characteristic polynomials](https://arxiv.org/abs/2410.11032). It says: “are in involution w.r.t. all brackets from the pencil 𝒜\_λ = 𝒜 + λℬ, λ ∈ ℂ̄.”

**Sources:**

- [Integrability of bi-Hamiltonian systems using Casimir functions and characteristic polynomials, arXiv:2410.11032](https://arxiv.org/abs/2410.11032)

### Excluding hyperbolic blocks makes semitoric fibres connected

**Remember:** A semitoric system on a 4-manifold is an integrable pair (J, H) with proper circle-action J and nondegenerate singularities having only elliptic or focus-focus blocks.

*Rules out counterexamples. Confidence: medium.* MSC 37J35 (Completely integrable finite-dimensional Hamiltonian systems, integration methods, integrability tests), 53D20, 37J39. arXiv math.SG, math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A semitoric system on a 4-manifold is an integrable system (J, H) in which J generates a circle action and is proper. Proper means that preimages of compact sets are compact. Every singular point must be nondegenerate with only elliptic or focus-focus blocks, so no hyperbolic block occurs.

**Problem.** Every fibre of a semitoric system is connected (Vũ Ngọc, 2007).

**How the definition helps.** Without hyperbolic blocks, H has no saddles on the surfaces J⁻¹(α)/S¹, and Morse theory there gives connected fibres (our own). On T\*S¹ × S², take J the cylinder momentum p and H a function on S² with two maxima, one saddle and one minimum (our own). Then J is proper, yet for values of H between the saddle and the lower maximum each fibre is two disjoint tori (our own).

**Paper or page:** [Connectedness of fibers beyond semitoric systems I: the non-degenerate case](https://arxiv.org/abs/2402.05814). It says: “Let (M, ω, 𝔱 × ℝ, f = (Φ, g)) be a semitoric system so that Φ is proper. Then the level set f⁻¹(α, c) = Φ⁻¹(α) ∩ g⁻¹(c) is connected for all (α, c) ∈ 𝔱\* × ℝ.”

**Sources:**

- [S. Vũ Ngọc, Moment polytopes for symplectic manifolds with monodromy, Adv. Math. 208 (2007) 909–934](https://doi.org/10.1016/j.aim.2006.04.004)
- [Connectedness of fibers beyond semitoric systems I: the non-degenerate case, arXiv:2402.05814](https://arxiv.org/abs/2402.05814)

### Nondegenerate singularities split into elliptic, hyperbolic and focus-focus blocks

**Remember:** A critical point is nondegenerate when, modulo regular directions, its integrals' Hessians span a Cartan subalgebra of maximal commuting ℂ-diagonalizable quadratic forms.

*True by definition. Confidence: medium.* MSC 37J35 (Completely integrable finite-dimensional Hamiltonian systems, integration methods, integrability tests), 37J39, 70H06. arXiv math.SG, math.DS. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A critical point where all n integrals have zero differential is nondegenerate when their Hessians span a Cartan subalgebra of the quadratic forms. These forms make a Lie algebra under the Poisson bracket, and a Cartan subalgebra is a maximal commutative subalgebra of elements diagonalizable over ℂ. Points of higher rank are treated the same way after the regular directions are split off.

**Problem.** At a nondegenerate critical point there are symplectic coordinates in which suitable combinations of the integrals agree, to second order, with standard blocks. Elliptic blocks are x² + ξ², hyperbolic blocks are xξ, and focus-focus pairs are x₁ξ₂ − x₂ξ₁ and x₁ξ₁ + x₂ξ₂.

**How the definition helps.** Williamson's classification of the Cartan subalgebras of the symplectic Lie algebra lists exactly these blocks, so the second-order model is that classification restated (our own). Asking only that the Hessians be independent would allow nilpotent parts such as ξ², which match no block (our own). The hard work moves into Eliasson's theorem and its sequels, which upgrade the model to a smooth symplectic normal form (our own).

**Paper or page:** [Asymptotics of action variables near semi-toric singularities](https://arxiv.org/abs/1412.2414). It says: “The theorem introduces three classes of possible “components” at a critical point (apart from the regular components ξᵢ) : elliptic (the eᵢ's), hyperbolic (the hᵢ's), and focus-focus (the couples fᵢ = (f¹ᵢ,f²ᵢ)).”

**Sources:**

- [J. Williamson, On the algebraic problem concerning the normal forms of linear dynamical systems, Amer. J. Math. 58 (1936) 141](https://doi.org/10.2307/2371062)
- [L. H. Eliasson, Normal forms for Hamiltonian systems with Poisson commuting integrals—elliptic case, Comment. Math. Helv. 65 (1990) 4–35](https://doi.org/10.1007/BF02566590)

### Period lattices make monodromy obstruct global action–angle coordinates

**Remember:** The period lattice of a compact connected regular fibre is the return times in ℝⁿ of its commuting flows, and Hamiltonian monodromy is its basis change around a regular-value loop.

*True by definition.* MSC 37J35 (Completely integrable finite-dimensional Hamiltonian systems, integration methods, integrability tests), 37J39. arXiv math.DS, math.SG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Take a regular value with a compact connected fibre. The times t in ℝⁿ at which the commuting flows return every point of the fibre to itself form the period lattice. Hamiltonian monodromy is the change of basis of the lattice after one trip around a loop of regular values.

**Problem.** If the monodromy around a loop of regular values is not the identity, no action–angle coordinates exist over that loop. Such coordinates would make every motion a uniform rotation on its torus.

**How the definition helps.** The flows of action variables have period 2π, so they would give a basis of the period lattice that returns unchanged around the loop (our own). Nontrivial monodromy rules them out at once, and Duistermaat found a second obstruction, a Chern class of the torus bundle (our own). The work moves into computing the monodromy of a given system, such as the spherical pendulum (our own).

**Wikipedia:** [Hans Duistermaat](https://en.wikipedia.org/wiki/Hans_Duistermaat). It says: “Duistermaat introduced the notion of monodromy in Hamiltonian systems as obstruction to the existence of global action-angle coordinates”

**Sources:**

- [J. J. Duistermaat, On global action-angle coordinates, Comm. Pure Appl. Math. 33 (1980) 687–706](https://doi.org/10.1002/cpa.3160330602)

### Diophantine frequencies bound the small divisors, so KAM tori survive

**Remember:** A frequency vector ω ∈ ℝᵈ is Diophantine when some γ, τ &gt; 0 give \|ω · k\| ≥ γ / ‖k‖<sup>τ</sup> for every nonzero integer vector k.

*Rules out counterexamples. Confidence: medium.* MSC 37J40 (Perturbations of finite-dimensional Hamiltonian systems, normal forms, small divisors, KAM theory, Arnol'd diffusion), 37C55. arXiv math.DS, math.SG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A frequency vector ω in ℝᵈ is Diophantine if it stays quantitatively away from every resonance ω · k = 0. Precisely, some γ, τ &gt; 0 make \|ω · k\| at least γ divided by ‖k‖ to the power τ for every nonzero integer vector k.

**Problem.** Near a regular torus of a real-analytic integrable Hamiltonian, assume the frequency map has invertible derivative and the torus has Diophantine frequency ω. Every sufficiently small analytic Hamiltonian perturbation on a fixed complex neighborhood retains an invariant torus with frequency ω.

**How the definition helps.** Each KAM step divides Fourier coefficients by ω · k, and the bound keeps these small divisors only polynomially small, which analyticity absorbs (our own). The analytic KAM theorem iterates this estimate to get the perturbed torus. At a resonance ω · k = 0, the corresponding Fourier equation can have no solution (our own).

**Wikipedia:** [Kolmogorov–Arnold–Moser theorem](https://en.wikipedia.org/wiki/Kolmogorov%E2%80%93Arnold%E2%80%93Moser_theorem). It says: “Surviving tori meet the non-resonance condition, i.e., they have sufficiently irrational frequencies.”

**Sources:** none listed.

### Quasi-convexity gives exponentially long stability of actions

**Remember:** An integrable Hamiltonian h(I) is quasi-convex when its Hessian is definite on all directions orthogonal to its frequency gradient ∇h.

*Rules out counterexamples. Confidence: medium.* MSC 37J40 (Perturbations of finite-dimensional Hamiltonian systems, normal forms, small divisors, KAM theory, Arnol'd diffusion), 70H08. arXiv math.DS. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Write an integrable Hamiltonian with n degrees of freedom as h(I), a function of the action variables I that label its invariant tori. It is quasi-convex when its Hessian is definite on directions orthogonal to its gradient ∇h, the frequency vector. So h changes quadratically when the actions move orthogonally to the frequencies.

**Problem.** Take h analytic and quasi-convex, and perturb it to h(I) + εf(I, θ) with f analytic and ε small. Every orbit keeps its actions within Cε to the power 1/(2n) of their start for a time exp(cε to the power −1/(2n)).

**How the definition helps.** Near a resonance the actions drift only orthogonally to the frequencies, where quasi-convexity makes h change quadratically, so energy conservation stops them (our own). Without it the estimate fails, for example for (I₁² − I₂²)/2 + ε sin(θ₁ + θ₂) (our own). From I₁ = I₂ and θ₁ + θ₂ = 0, both actions fall at speed ε and move far by time 1/ε (our own).

**Wikipedia:** [Nekhoroshev estimates](https://en.wikipedia.org/wiki/Nekhoroshev_estimates). It says: “The Nekhoroshev estimates tell us that, nonetheless, all solutions stay close to their integrable counterparts for an exponentially long time.”

**Sources:**

- [J. Pöschel, Nekhoroshev estimates for quasi-convex Hamiltonian systems, Math. Z. 213 (1993) 187–216](https://doi.org/10.1007/BF03025718)

### Contact type gives Viterbo's periodic-orbit theorem

**Remember:** A hypersurface S has contact type when a nearby vector field Y crosses S transversally and expands the symplectic form ω at unit rate along Y's flow.

*Rules out counterexamples. Confidence: medium.* MSC 37J46 (Periodic, homoclinic and heteroclinic orbits of finite-dimensional Hamiltonian systems), 53D10. arXiv math.SG, math.DS. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A hypersurface S has contact type when some vector field Y near S crosses S transversally and expands the symplectic form ω at unit rate. Unit rate means that the rate of change of ω along the flow of Y equals ω. Star-shaped hypersurfaces in ℝ²ⁿ have contact type, with Y half the radial vector field.

**Problem.** Every compact hypersurface of contact type in ℝ²ⁿ carries a closed characteristic. This is a periodic orbit of every Hamiltonian flow that has the hypersurface as a regular energy level.

**How the definition helps.** The flow of Y carries S to nearby hypersurfaces with the same characteristic dynamics, so a closed characteristic on any of them gives one on S (our own). Contact type is Weinstein's version of Rabinowitz's star-shaped condition that symplectic maps preserve, and Viterbo's variational proof uses it (our own). Without it the theorem fails: smooth compact energy surfaces in ℝ⁶, and C² ones in ℝ⁴, may lack closed characteristics (our own).

**Wikipedia:** [Weinstein conjecture](https://en.wikipedia.org/wiki/Weinstein_conjecture), [Seifert conjecture](https://en.wikipedia.org/wiki/Seifert_conjecture). It says: “The Weinstein conjecture was first proved for contact hypersurfaces in ℝ²ⁿ in 1986 by Viterbo”

**Sources:**

- [A. Weinstein, On the hypotheses of Rabinowitz' periodic orbit theorems, J. Differential Equations 33 (1979) 353–358](https://doi.org/10.1016/0022-0396(79)90070-6)
- [C. Viterbo, A proof of Weinstein's conjecture in ℝ²ⁿ, Ann. Inst. H. Poincaré Anal. Non Linéaire 4 (1987) 337–356](https://doi.org/10.1016/s0294-1449(16)30363-8)
- [V. L. Ginzburg and B. Z. Gürel, A C²-smooth counterexample to the Hamiltonian Seifert conjecture in ℝ⁴, Ann. of Math. 158 (2003) 953–976](https://doi.org/10.4007/annals.2003.158.953)
- [V. L. Ginzburg, The Hamiltonian Seifert conjecture: examples and open problems, European Congress of Mathematics (2001) 547–555](https://doi.org/10.1007/978-3-0348-8266-8_47)

### Dynamical convexity gives an invariant global surface of section

**Remember:** A star-shaped hypersurface in ℝ⁴ is dynamically convex when every periodic Hamiltonian orbit has Conley–Zehnder index at least 3.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 37J46 (Periodic, homoclinic and heteroclinic orbits of finite-dimensional Hamiltonian systems), 53D10, 37J55. arXiv math.SG, math.DS. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A star-shaped hypersurface in ℝ⁴ is dynamically convex when every periodic orbit of the Hamiltonian flow on it has Conley–Zehnder index at least 3. This index is an integer that measures how much nearby orbits wind around the orbit. Unlike convexity, the condition is unchanged by symplectomorphisms, the maps that preserve the symplectic form.

**Problem.** Every dynamically convex star-shaped hypersurface in ℝ⁴ has a global surface of section, a disk bounded by one orbit that all others cross repeatedly. So the flow reduces to an area-preserving map of the open disk (Hofer, Wysocki and Zehnder, 1998).

**How the definition helps.** The proof uses convexity only through this index bound, which controls the holomorphic curves, solutions of a Cauchy–Riemann equation, that sweep out the section (our own). A short index estimate shows that strictly convex hypersurfaces are dynamically convex, but the hard work stays in the analysis of the curves (our own).

**Paper or page:** [On closed characteristics of minimal action on a convex three-sphere](https://arxiv.org/abs/2412.01777). It says: “Let X ⊂ ℝ⁴ be a nondegenerate dynamically convex domain and let γ be a simple periodic orbit whose underlying transverse knot type admits a positively immersed symplectic disk. Then γ bounds a global surface of section.”

**Sources:**

- [H. Hofer, K. Wysocki and E. Zehnder, The dynamics on three-dimensional strictly convex energy surfaces, Ann. of Math. 148 (1998) 197–289](https://doi.org/10.2307/120994)
- [On closed characteristics of minimal action on a convex three-sphere, arXiv:2412.01777](https://arxiv.org/abs/2412.01777)

### Non-resonant Hopf links force infinitely many periodic orbits

**Remember:** Two periodic orbits in ℝ⁴ form a Hopf link by deforming without crossing to coordinate circles, non-resonant when rotation numbers satisfy (ρ₁ − 1)(ρ₂ − 1) ≠ 1.

*Rules out counterexamples. Confidence: medium.* MSC 37J46 (Periodic, homoclinic and heteroclinic orbits of finite-dimensional Hamiltonian systems), 53D10, 37J55. arXiv math.SG, math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Two periodic orbits on a star-shaped hypersurface in ℝ⁴ form a Hopf link when they deform together, without crossing, into the two coordinate circles. Each orbit has a rotation number, which measures how fast nearby orbits turn around it. The link is non-resonant when the rotation numbers ρ₁ and ρ₂ satisfy (ρ₁ − 1)(ρ₂ − 1) ≠ 1.

**Problem.** If the Hamiltonian flow on a star-shaped hypersurface in ℝ⁴ has a non-resonant Hopf link of periodic orbits, it has infinitely many periodic orbits. Hryniewicz, Momin and Salomão proved this in 2015.

**How the definition helps.** Non-resonance means that the flow twists the region between the two orbits, so a Poincaré–Birkhoff argument finds orbits for many intermediate twists (our own). On an ellipsoid with axis-circle actions a and b, a/b irrational, these circles have rotation numbers 1 + a/b and 1 + b/a (our own). So the link is resonant, and the ellipsoid has no other periodic orbits, which shows that the theorem needs the condition (our own).

**Paper or page:** [Non-resonant Hopf Links Near a Hamiltonian Equilibrium Point](https://arxiv.org/abs/2503.03226). It says: “carries a pair of periodic orbits γ₁,E, γ₂,E forming a non-resonant Hopf link. In particular, their respective rotation numbers ρ₁,E, ρ₂,E satisfy (ρ₁,E − 1)(ρ₂,E − 1) ≠ 1 and Σ<sub>E</sub> contains infinitely many periodic orbits.”

**Sources:**

- [U. Hryniewicz, A. Momin and P. A. S. Salomão, A Poincaré–Birkhoff theorem for tight Reeb flows on S³, Invent. Math. 199 (2015) 333–422](https://doi.org/10.1007/s00222-014-0515-2)
- [Non-resonant Hopf Links Near a Hamiltonian Equilibrium Point, arXiv:2503.03226](https://arxiv.org/abs/2503.03226)

### Symplectic asphericity excludes sphere rotations from the Conley conjecture

**Remember:** A closed symplectic manifold is symplectically aspherical when the symplectic form and first Chern class integrate to zero on every sphere.

*Rules out counterexamples. Confidence: medium.* MSC 37J46 (Periodic, homoclinic and heteroclinic orbits of finite-dimensional Hamiltonian systems), 37J12, 53D40. arXiv math.SG, math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A closed symplectic manifold is symplectically aspherical when the symplectic form and the first Chern class both integrate to zero over every sphere in it. The first Chern class measures how the tangent bundle twists. Tori and surfaces of positive genus qualify, but the two-sphere does not, since its symplectic form gives it positive area.

**Problem.** Every Hamiltonian diffeomorphism, the time-one map of a time-dependent Hamiltonian flow, of a closed symplectically aspherical manifold has infinitely many periodic points (Ginzburg, 2010).

**How the definition helps.** Asphericity makes the action and the index of a contractible periodic orbit independent of the disk it bounds, so both are well-defined numbers (our own). It also excludes the sphere, where an irrational rotation has only its two poles as periodic points. The proof stays hard, and the work lies in Ginzburg's argument with Floer homology (our own).

**Wikipedia:** [Conley conjecture](https://en.wikipedia.org/wiki/Conley_conjecture). It says: “a rotation of a round sphere S² by an angle equal to an irrational multiple of π, which is a Hamiltonian diffeomorphism, has only 2 geometrically different periodic points.”

**Sources:**

- [V. L. Ginzburg, The Conley conjecture, Ann. of Math. 172 (2010) 1129–1183](https://doi.org/10.4007/annals.2010.172.1129)
- [N. Hingston, Subharmonic solutions of Hamiltonian equations on tori, Ann. of Math. 170 (2009) 529–560](https://doi.org/10.4007/annals.2009.170.529)
