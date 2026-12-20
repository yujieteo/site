### Defining surprisal as −log p makes independent information add

**Remember:** Surprisal −log p turns multiplying independent probabilities into adding information and entropy.

*True by definition. Confidence: medium.* Rank \#340. MSC 94A17 (Measures of information, entropy). arXiv math.IT, cs.IT. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The surprisal of an event of probability p, with 0 &lt; p ≤ 1, is I(p) = −log p. Discrete entropy is the expected surprisal of the observed outcome.

**Problem.** The surprisal of two independent events occurring together is the sum of their surprisals, and the entropy of independent random variables is additive. Conversely, every twice continuously differentiable decreasing function I with I(1) = 0 and this additivity is a constant multiple of −log p.

**How the definition helps.** Independent events multiply their probabilities, so their surprisals add, and averaging makes entropy additive (our own). Conversely, differentiating I(uv) = I(u) + I(v) in v at v = 1 gives uI′(u) = I′(1), and I(1) = 0 then gives I(u) = I′(1) ln u (our own).

**Wikipedia:** [Entropy (information theory)](https://en.wikipedia.org/wiki/Entropy_%28information_theory%29). It says: “In fact, the only possible values of I are I(u) = k log u for k&lt;0.”

**Sources:**

- [C. E. Shannon, A Mathematical Theory of Communication, Bell System Technical Journal 27 (1948)](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x)

### The convention 0 log 0 = 0 makes Shannon entropy continuous

**Remember:** Setting 0 log 0 = 0 fills the boundary limit of t log t, keeping entropy continuous on the simplex.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#5094. MSC 94A17 (Measures of information, entropy). arXiv math.IT, cs.IT. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For a law p on a finite set, Shannon entropy is H(p) = −∑ₓ p(x) log p(x), with each summand where p(x) = 0 set to zero. Zero is the limit of t log t as t tends to zero.

**Problem.** With the convention, entropy is a continuous function on the whole set of probability distributions, including its boundary. Also, adding outcomes of probability zero does not change the entropy.

**How the definition helps.** The convention fills the only gap in the formula with its limit value, so entropy is continuous up to the boundary of the simplex. Zero-probability outcomes add zero terms, so adding them changes nothing.

**Wikipedia:** [Entropy (information theory)](https://en.wikipedia.org/wiki/Entropy_%28information_theory%29). It says: “the value of the corresponding summand ... is taken to be 0, which is consistent with the limit”

**Sources:** none listed.

### Linearity makes minimum distance the lightest nonzero codeword

**Remember:** Making a code a vector space puts every pairwise difference in the code, so min distance = min weight.

*True by definition.* Rank \#441. MSC 94B05 (Linear codes (general theory)). arXiv cs.IT. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A linear code is a vector space of words over a finite field, so the difference of two codewords is a codeword. The weight of a word is its number of nonzero entries. The distance between two words is the weight of their difference.

**Problem.** In a linear code containing two or more words, the smallest distance between distinct words equals the smallest weight of a nonzero codeword.

**How the definition helps.** The differences of distinct codewords are exactly the nonzero codewords, since the code is closed under subtraction and each codeword c equals c − 0 (our own argument). This distance counts mismatches, because the difference is zero exactly where the symbols agree.

**Wikipedia:** [Linear code](https://en.wikipedia.org/wiki/Linear_code). It says: “The non-zero codeword with the smallest weight has then the minimum distance to the zero codeword, and hence determines the minimum distance of the code.”

**Paper or page:** [Minimum Distance of Linear Code is Smallest Weight of Non-Zero Codeword](https://proofwiki.org/wiki/Minimum_Distance_of_Linear_Code_is_Smallest_Weight_of_Non-Zero_Codeword). It says: “where w u denotes the weight of u.”

**Sources:** none listed.

### Counting single-symbol edits makes Hamming distance a metric

**Remember:** Defining Hamming distance as fewest single-symbol edits makes the triangle inequality concatenation.

*True by definition.* Rank \#1985. MSC 94B25 (Combinatorial codes). arXiv math.CO, cs.IT. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Hamming distance between two strings of equal length is the fewest single-symbol replacements that turn one into the other.

**Problem.** Hamming distance is a metric. In particular, passing through a third string cannot shorten the distance.

**How the definition helps.** Joining two sequences of replacements proves the triangle inequality (our own argument). Reversing a sequence preserves its length, and zero replacements work exactly when the strings agree. This agrees with counting mismatches because each differing position needs one replacement.

**Paper or page:** [Hamming Distance is Distance Function](https://proofwiki.org/wiki/Hamming_Distance_is_Distance_Function). It says: “Then d defines a distance function in the sense of a metric space.”

**Sources:**

- [Richard W. Hamming, Error Detecting and Error Correcting Codes (1950)](https://doi.org/10.1002/j.1538-7305.1950.tb00463.x)

### Block interleaving turns length-Mt bursts into t random errors per word

**Remember:** Writing M codewords as rows and sending columns splits any length-Mt burst into at most t errors per row.

*True by definition.* Rank \#8436. MSC 94B20 (Burst-correcting codes), 94B05. arXiv cs.IT. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An M × N block interleaver arranges M codewords of length N as the rows of a matrix and transmits the symbols column by column, reassembling rows at the receiver.

**Problem.** If the base code corrects any t symbol errors, M-way block interleaving corrects every contiguous burst error of length up to M·t.

**How the definition helps.** Reading out column by column spaces consecutive symbols of the same codeword M positions apart (our own). Any contiguous window of at most M·t transmitted positions therefore hits each of the M rows at most t times, staying inside the base decoder's correction radius.

**Wikipedia:** [Burst error-correcting code](https://en.wikipedia.org/wiki/Burst_error-correcting_code). It says: “Here, the input symbols are written sequentially in the rows and the output symbols are obtained by reading the columns sequentially.”

**Sources:**

- S. Lin and D. J. Costello Jr., Error Control Coding, 2nd ed. (2004)

### Odd repetition makes majority decoding unambiguous

**Remember:** Repeating each bit 2t + 1 times prevents ties, so majority vote uniquely corrects up to t flips.

*Rules out counterexamples.* Rank \#8201. MSC 94B30 (Majority codes), 94B05. arXiv cs.IT. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An odd binary repetition code sends each bit as 2t + 1 copies, for an integer t ≥ 0. Majority decoding picks the more frequent bit, which always exists because the length is odd.

**Problem.** Every received word is within t flips of exactly one word of the odd binary repetition code. Majority vote finds that word.

**How the definition helps.** Odd length means one bit occurs at least t + 1 times, so its repeated word is within t flips, while the other needs at least t + 1 (our own argument). With four copies, 0011 ties.

**nLab:** [error correcting code](https://ncatlab.org/nlab/show/error+correcting+code). It says: “The simplest example is the repetition code, where the inclusion is the diagonal on the n-fold Cartesian product”

**Wikipedia:** [Repetition code](https://en.wikipedia.org/wiki/Repetition_code). It says: “If the length of a binary repetition code is odd, then it's a perfect code.”

**Sources:** none listed.

### Shannon expansion splits every Boolean function by one variable

**Remember:** Defining cofactors f\|<sub>x=1</sub> and f\|<sub>x=0</sub> splits f = (x ∧ f₁) ∨ (¬x ∧ f₀), proving circuit universality.

*True by definition.* Rank \#3418. MSC 94C11 (Switching theory, applications of Boolean algebras to circuits and networks), 06E30. arXiv cs.LO, math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a Boolean function f and variable x, the positive and negative Shannon cofactors are the restrictions f₁ = f\|<sub>x=1</sub> and f₀ = f\|<sub>x=0</sub>. Boole's (Shannon's) expansion writes f = (x ∧ f₁) ∨ (¬x ∧ f₀).

**Problem.** Every n-variable Boolean function can be realized by a combinational circuit using only AND, OR, and NOT gates (or using 2-to-1 multiplexers alone).

**How the definition helps.** Splitting on one variable reduces an n-variable function to two (n − 1)-variable cofactors combined by one selector (our own). Induction on n immediately builds a circuit from constants 0 and 1, and each step is literally a 2-to-1 multiplexer.

**Wikipedia:** [Boole's expansion theorem](https://en.wikipedia.org/wiki/Boole%27s_expansion_theorem). It says: “Boole's expansion theorem, often referred to as the Shannon expansion or Shannon decomposition, is the identity F = x·F<sub>x</sub> + x′·F<sub>x′</sub>, where F is any Boolean function, x is a variable, x′ is the complement of x, and F<sub>x</sub> and F<sub>x′</sub> are F with the argument x set equal to 1 and to 0 respectively.”

**Sources:**

- C. E. Shannon, The Synthesis of Two-Terminal Switching Circuits, Bell System Technical Journal 28 (1949) 59–98

### Open-circuit voltage and dead resistance collapse any linear one-port

**Remember:** Capturing a linear one-port by open-circuit V<sub>th</sub> and dead resistance R<sub>th</sub> collapses it to two elements.

*True by definition.* Rank \#2688. MSC 94C05 (Analytic circuit theory). arXiv eess.SY, cs.AR. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a linear electrical one-port network at terminals A–B, the Thévenin equivalent defines V<sub>th</sub> as the open-circuit terminal voltage and R<sub>th</sub> as the terminal resistance when all independent voltage sources are shorted and current sources opened.

**Problem.** Any linear resistive one-port network is externally indistinguishable at terminals A–B from a single voltage source V<sub>th</sub> in series with a single resistor R<sub>th</sub>.

**How the definition helps.** By linearity of Kirchhoff's laws and Ohm's law, the terminal voltage V is an affine function V = V<sub>0</sub> − R I of the outgoing terminal current I (our own). Setting I = 0 pins down the intercept as V<sub>th</sub>, and zeroing internal sources isolates the linear slope as R<sub>th</sub>, leaving no other degrees of freedom.

**Wikipedia:** [Thévenin's theorem](https://en.wikipedia.org/wiki/Th%C3%A9venin%27s_theorem). It says: “Any linear electrical network containing only voltage sources, current sources and resistances can be replaced at terminals A–B by an equivalent combination of a voltage source Vth in a series connection with a resistance Rth.”

**Sources:**

- L. Thévenin, Extension de la loi d'Ohm aux circuits électromoteurs complexes, Annales Télégraphiques 10 (1883) 222–224
- C. A. Desoer and E. S. Kuh, Basic Circuit Theory (1969)

### Tangent-shifted t ln t − t + 1 makes relative entropy nonnegative

**Remember:** Shifting t ln t by its tangent t − 1 makes every KL summand nonnegative, proving Gibbs' inequality.

*True by definition.* Rank \#135. MSC 94A17 (Measures of information, entropy). arXiv cs.IT. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For finite laws p and q with q strictly positive, define the relative entropy as the sum over outcomes of q·f(p/q). Here f(t) = t ln t − t + 1 and f(0) = 1. This f is t ln t minus its tangent line at t = 1.

**Problem.** Relative entropy is nonnegative and is zero exactly when the two laws agree.

**How the definition helps.** Because t ln t is strictly convex, it lies above its tangent line, so f ≥ 0 with equality only at t = 1 (our own argument). So each summand is nonnegative, and the sum is zero exactly when p = q at every outcome (our own argument). The extra terms −p + q sum to zero because both laws sum to one, so this equals the usual log-ratio sum.

**nLab:** [relative entropy](https://ncatlab.org/nlab/show/relative+entropy). It says: “S(p/q) := ∑ₖ₌₁ⁿ pₖ(log pₖ − log qₖ).”

**Wikipedia:** [Kullback–Leibler divergence](https://en.wikipedia.org/wiki/Kullback%E2%80%93Leibler_divergence). It says: “Relative entropy is always non-negative”

**Sources:**

- [Solomon Kullback and Richard A. Leibler, On Information and Sufficiency (1951)](https://doi.org/10.1214/aoms/1177729694)

### Mutual information as relative entropy shows conditioning reduces entropy

**Remember:** Writing I(X;Y) = D(P<sub>XY</sub> ‖ P<sub>X</sub> ⊗ P<sub>Y</sub>) makes nonnegativity, independence, and H(X) ≥ H(X∣Y) immediate.

*True by definition.* Rank \#796. MSC 94A17 (Measures of information, entropy), 62B10. arXiv math.IT, cs.IT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Mutual information is the relative entropy of the joint law from the product of its marginals, so it measures distance from independence. For discrete variables it averages log(p(x,y)/(p(x)p(y))) over pairs with positive joint probability.

**Problem.** Mutual information is nonnegative and vanishes exactly at independence. For discrete variables with finite H(X), this gives H(X) ≥ H(X\|Y).

**How the definition helps.** As a relative entropy, mutual information is nonnegative and zero exactly at independence, by Gibbs’ inequality. The identity I(X;Y) = H(X) − H(X\|Y) then turns nonnegativity into H(X) ≥ H(X\|Y).

**Wikipedia:** [Mutual information](https://en.wikipedia.org/wiki/Mutual_information), [Kullback–Leibler divergence](https://en.wikipedia.org/wiki/Kullback%E2%80%93Leibler_divergence). It says: “Because I(X;Y) is non-negative, consequently, H(X) ≥ H(X∣Y).”

**Sources:**

- [S. Kullback and R. A. Leibler, On Information and Sufficiency, Annals of Mathematical Statistics 22 (1951)](https://doi.org/10.1214/aoms/1177729694)

### Channel capacity as maximum mutual information adds over channels

**Remember:** Defining capacity C = sup I(X;Y) makes independent parallel channel capacities add immediately.

*True by definition.* Rank \#851. MSC 94A24 (Coding theorems (Shannon theory)), 94A40. arXiv math.IT, cs.IT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A channel is a conditional distribution p(y\|x) of output given input. Its capacity is C = sup I(X;Y), the supremum of the mutual information between input and output over all input distributions.

**Problem.** For two independent channels used side by side, the capacity of the product channel equals the sum of the two capacities.

**How the definition helps.** Independent input laws give additive mutual information, hence the lower bound after taking suprema (our own). For arbitrary inputs, the chain rule and data processing give I(X₁,X₂;Y₁,Y₂) ≤ I(X₁;Y₁) + I(X₂;Y₂) for the product channel (our own). Each term is bounded by its channel capacity (our own).

**Wikipedia:** [Channel capacity](https://en.wikipedia.org/wiki/Channel_capacity). It says: “Channel capacity is additive over independent channels. It means that using two independent channels in a combined manner provides the same theoretical capacity as using them independently.”

**Sources:**

- [C. E. Shannon, A Mathematical Theory of Communication, Bell System Technical Journal 27 (1948)](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x)

### The typical set makes Shannon's source coding theorem short

**Remember:** Keeping words with probability 2<sup>(−n(H±ε))</sup> captures almost all mass in ≈ 2<sup>(nH)</sup> strings.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#2239. MSC 94A29 (Source coding), 94A24. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A positive-probability word x of length n is typical if its probability is within a factor 2<sup>(±nε)</sup> of 2<sup>(−nH)</sup>, that is, \|−log₂ P(x)/n − H\| ≤ ε. Here H is the source entropy in bits and ε &gt; 0 is a fixed tolerance.

**Problem.** For independent identically distributed finite-alphabet symbols, fixed-length compression with vanishing block error is achievable at every rate above H bits per symbol. No rate below H permits vanishing block error.

**How the definition helps.** By the weak law, typical words carry probability tending to one, and each has probability at least 2⁻ⁿ⁽ᴴ⁺ε⁾, so at most 2ⁿ⁽ᴴ⁺ε⁾ indices suffice (our own). At rate R &lt; H − ε, the decodable typical words carry total probability at most 2ⁿᴿ2⁻ⁿ⁽ᴴ⁻ε⁾, which tends to zero (our own). Choosing ε smaller than the rate gap proves each claim (our own).

**Wikipedia:** [Typical set](https://en.wikipedia.org/wiki/Typical_set), [Asymptotic equipartition property](https://en.wikipedia.org/wiki/Asymptotic_equipartition_property). It says: “it provides a theoretical means for compressing data, allowing us to represent almost all sequences Xⁿ using nH(X) bits on average, and, hence, justifying the use of entropy as a measure of information from a source.”

**Sources:**

- [Shannon, C. E. (1948). A mathematical theory of communication. Bell System Technical Journal 27, 379–423.](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x)

### Jointly typical sequences make Shannon's channel coding theorem constructive

**Remember:** Jointly ε-typical pairs (xⁿ, yⁿ) have wrong-codeword collision rate ≈ 2<sup>(−nI)</sup>, achieving every rate R &lt; C.

*Makes the theorem clean to state or prove.* Rank \#2150. MSC 94A24 (Coding theorems (Shannon theory)), 94A17. arXiv cs.IT, math.IT. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Sequences (xⁿ, yⁿ) are jointly ε-typical for p(x, y) if xⁿ, yⁿ, and (xⁿ, yⁿ) each have per-symbol surprisal within ε of H(X), H(Y), and H(X, Y). A typicality decoder outputs the unique codeword jointly typical with the received yⁿ.

**Problem.** On a discrete memoryless channel of capacity C = max I(X; Y), every rate R &lt; C admits block codes with vanishing average error probability.

**How the definition helps.** By the joint AEP, the true pair is jointly typical with probability tending to 1, while an independent codeword is jointly typical with yⁿ with probability at most 2^(−n(I(X;Y) − 3ε)) (our own). A union bound over 2<sup>(nR)</sup> random codewords then sends the error to zero whenever R &lt; I(X; Y) − 3ε (our own).

**Wikipedia:** [Typical set](https://en.wikipedia.org/wiki/Typical_set), [Noisy-channel coding theorem](https://en.wikipedia.org/wiki/Noisy-channel_coding_theorem). It says: “Two sequences xⁿ and yⁿ are jointly ε-typical if the pair (xⁿ, yⁿ) is ε-typical with respect to the joint distribution p(xⁿ, yⁿ) = ∏ p(x<sub>i</sub>, y<sub>i</sub>) and both xⁿ and yⁿ are ε-typical with respect to their marginal distributions p(xⁿ) and p(yⁿ).”

**Sources:**

- C. E. Shannon, A Mathematical Theory of Communication, Bell System Technical Journal 27 (1948) 379–423

### Bandlimited spectra make Nyquist–Shannon sampling an exact Fourier expansion

**Remember:** Zeroing Fourier frequencies outside \[−B, B\] makes samples at rate 2B the exact Fourier coefficients of f̂.

*True by definition.* Rank \#1551. MSC 94A20 (Sampling theory in information and communication theory), 94A12. arXiv eess.SP, math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A square-integrable signal f(t) is bandlimited to B if its Fourier transform f̂(ξ) vanishes identically for \|ξ\| &gt; B.

**Problem.** Every B-bandlimited signal is reconstructed uniquely and exactly from its uniform samples f(n/(2B)) by sinc interpolation.

**How the definition helps.** Because f̂ lives on the finite interval \[−B, B\], it expands in a Fourier series on \[−B, B\] whose coefficients are literally the time samples f(n/(2B)) by Fourier inversion (our own). Transforming that series back to time yields the exact sinc interpolation sum (our own).

**Wikipedia:** [Nyquist–Shannon sampling theorem](https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem). It says: “Strictly speaking, the theorem only applies to a class of mathematical functions having a Fourier transform that is zero outside of a finite region of frequencies.”

**Sources:**

- C. E. Shannon, Communication in the Presence of Noise, Proc. IRE 37 (1949) 10–21

### Markov conditional independence makes data processing a two-line identity

**Remember:** Defining X → Y → Z by I(X; Z ∣ Y) = 0 splits I(X; Y, Z) two ways to yield I(X; Z) ≤ I(X; Y) at once.

*True by definition.* Rank \#3179. MSC 94A17 (Measures of information, entropy), 94A24, 60J05. arXiv cs.IT, math.IT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Random variables form a Markov chain X → Y → Z when Z is conditionally independent of X given Y, equivalently when conditional mutual information I(X; Z ∣ Y) vanishes.

**Problem.** For any Markov chain X → Y → Z, post-processing cannot increase mutual information: I(X; Z) ≤ I(X; Y), with equality iff I(X; Y ∣ Z) = 0.

**How the definition helps.** Expanding I(X; Y, Z) in both orders gives I(X; Y) + I(X; Z ∣ Y) = I(X; Z) + I(X; Y ∣ Z). Setting I(X; Z ∣ Y) = 0 and using nonnegativity of I(X; Y ∣ Z) finishes the proof in two lines.

**Wikipedia:** [Data processing inequality](https://en.wikipedia.org/wiki/Data_processing_inequality). It says: “By the relationship X → Y → Z, we know that X and Z are conditionally independent, given Y, which means the conditional mutual information, I(X; Z ∣ Y) = 0. The data processing inequality then follows from the non-negativity of I(X; Y ∣ Z) ≥ 0.”

**Sources:**

- T. M. Cover and J. A. Thomas, Elements of Information Theory (2006)

### Additive Gaussian noise turns power-limited capacity into Shannon–Hartley

**Remember:** Independent Gaussian noise fixes h(Y∣X), so Gaussian max-entropy yields C = ½ log₂(1 + P/N) in one step.

*True by definition.* Rank \#2275. MSC 94A40 (Channel models (including quantum) in information and communication theory), 94A24. arXiv cs.IT, math.IT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A discrete-time additive white Gaussian noise (AWGN) channel outputs Y = X + Z, where Z \~ N(0, N) is independent of input X and inputs satisfy average power constraint 𝔼\[X²\] ≤ P.

**Problem.** The capacity of the power-constrained AWGN channel is C = ½ log₂(1 + P/N) bits per use (or B log₂(1 + S/N) bits per second at bandwidth B).

**How the definition helps.** Independence makes h(Y ∣ X) = h(Z) = ½ log₂(2πeN) constant, while 𝔼\[Y²\] ≤ P + N (our own). Among densities of variance at most P + N, the Gaussian uniquely maximizes differential entropy at ½ log₂(2πe(P + N)), and choosing X \~ N(0, P) attains it (our own).

**Wikipedia:** [Shannon–Hartley theorem](https://en.wikipedia.org/wiki/Shannon%E2%80%93Hartley_theorem), [Additive white Gaussian noise](https://en.wikipedia.org/wiki/Additive_white_Gaussian_noise). It says: “The Shannon–Hartley theorem states the channel capacity C, meaning the theoretical tightest upper bound on the information rate of data that can be communicated at an arbitrarily low error rate using an average received signal power S through an analog communication channel subject to additive white Gaussian noise.”

**Sources:**

- C. E. Shannon, Communication in the Presence of Noise, Proc. IRE 37 (1949) 10–21

### An error indicator bit reveals Fano's inequality

**Remember:** Introducing the error bit E = 1{X̃ ≠ X} splits H(X ∣ X̃) by the chain rule into Fano's bound.

*Makes the theorem clean to state or prove.* Rank \#3623. MSC 94A17 (Measures of information, entropy), 94B70. arXiv math.IT. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The error flag of a guess X̃ of a message X is the random bit E that equals one exactly when the guess is wrong. Here X and X̃ take values in the same set of M ≥ 2 possibilities.

**Problem.** The conditional entropy of X given X̃ is at most h(p) + p log₂(M − 1) bits. Here p is the probability of a wrong guess, and h(p) is the entropy of the error flag.

**How the definition helps.** The error flag splits the uncertainty about X into two parts: whether an error happened and, if so, which wrong value occurred. Since X and X̃ determine E, the chain rule gives H(X\|X̃) = H(E\|X̃) + H(X\|E,X̃) (our own). The first term is at most H(E) = h(p) (our own). A correct guess fixes X and a wrong guess leaves M − 1 values, so the second term is at most p log₂(M − 1) (our own).

**Wikipedia:** [Fano's inequality](https://en.wikipedia.org/wiki/Fano%27s_inequality). It says: “Consider H(E,X\|X̃). We can use the chain rule for entropies to expand this in two different ways”

**Sources:** none listed.

### Kraft–McMillan lets prefix codes stand in for all decodable codes

**Remember:** Uniquely decodable and prefix codes share the exact Kraft length sum ∑ r^(−ℓ<sub>i</sub>) ≤ 1.

*Makes the theorem clean to state or prove.* Rank \#2979. MSC 94A45 (Prefix, length-variable, comma-free codes), 94A29. arXiv math.IT, cs.IT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A code is uniquely decodable if every finite concatenation of codewords determines exactly one source sequence. A prefix code is the special case where distinct symbols get distinct words and no codeword is a proper prefix of another.

**Problem.** Lengths ℓ₁, …, ℓₙ are the codeword lengths of a uniquely decodable code over an alphabet of size r exactly when ∑ r<sup>(−ℓᵢ)</sup> ≤ 1. The same lengths then belong to a prefix code.

**How the definition helps.** McMillan’s inequality puts the lengths of every uniquely decodable code within Kraft’s bound, and Kraft’s converse builds a prefix tree with any lengths in that bound. So the two kinds of code allow the same lengths (our own).

**Wikipedia:** [Kraft–McMillan inequality](https://en.wikipedia.org/wiki/Kraft%E2%80%93McMillan_inequality). It says: “For every uniquely decodable code, there exists a prefix code with the same length distribution.”

**Sources:**

- [B. McMillan, Two inequalities implied by unique decipherability, IRE Transactions on Information Theory 2 (1956)](https://doi.org/10.1109/TIT.1956.1056818)

### Prime field coordinates make RSA decryption work for every message

**Remember:** Splitting residues mod pq into pairs mod p and mod q makes x<sup>(ed)</sup> = x hold for all messages, even 0.

*True by definition.* Rank \#1871. MSC 94A60 (Cryptography). arXiv cs.CR. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** View a residue modulo pq as its pair of remainders modulo the distinct primes p and q, each an element of a field. RSA raises both remainders to the power e to encrypt and d to decrypt. Here e and d are positive and ed ≡ 1 modulo p − 1 and modulo q − 1.

**Problem.** RSA decryption recovers every residue modulo pq, including messages with a common factor with pq.

**How the definition helps.** In each prime field, x<sup>(ed)</sup> = x for every x: zero stays zero, and Fermat’s little theorem handles nonzero x (our own argument). The Chinese remainder theorem turns the pair of remainders back into a unique residue modulo pq.

**Wikipedia:** [RSA cryptosystem](https://en.wikipedia.org/wiki/RSA_cryptosystem). It says: “it suffices (and in fact is equivalent) to check that they are congruent mod p and mod q separately.”

**Paper or page:** [Fermat's Little Theorem](https://proofwiki.org/wiki/Fermat's_Little_Theorem). It says: “nᵖ⁻¹ ≡ 1 mod p”

**Sources:**

- [R. L. Rivest, A. Shamir and L. Adleman, A Method for Obtaining Digital Signatures and Public-Key Cryptosystems (1978)](https://people.csail.mit.edu/rivest/Rsapaper.pdf)

### Types separate symbol frequencies from probabilities

**Remember:** Grouping length-n words by empirical frequency Q gives every word in the type class weight 2<sup>(−nD)</sup>.

*True by definition.* Rank \#6127. MSC 94A17 (Measures of information, entropy), 94A29. arXiv math.IT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The type of a length-n word is its vector of symbol frequencies. The type class T of a type Q is the set of length-n words with type Q.

**Problem.** Draw n symbols independently from a positive law P, and let D be the sum of Q(s) log₂(Q(s)/P(s)) over symbols s with Q(s) &gt; 0. Then the probability of the type class T equals 2<sup>(−nD)</sup> times its probability under independent draws from Q.

**How the definition helps.** Each word of T has exactly nQ(s) copies of each symbol s, so all words of T are equally likely under P, and under Q (our own). So every word of T has the same ratio P(word)/Q(word), equal to 2<sup>(−nD)</sup> (our own). Summing over T keeps that common factor (our own).

**Wikipedia:** [Method of types](https://en.wikipedia.org/wiki/Method_of_types). It says: “The sets of sequences having empirical distribution Q, are called the type classes”

**Sources:** none listed.

### Binary trees make Huffman merging optimal

**Remember:** Viewing prefix codes as trees shows merging the two rarest leaves cuts mean length by their sum.

*Makes the theorem clean to state or prove.* Rank \#2671. MSC 94A45 (Prefix, length-variable, comma-free codes), 94A29. arXiv cs.IT, math.IT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A binary prefix code is a binary tree whose leaves are the symbols, each coded by its root-to-leaf path. Merging two sibling leaves replaces them by their parent, which gets their combined probability.

**Problem.** For finitely many positive symbol probabilities, Huffman’s repeated merging of the two smallest weights minimizes the mean binary prefix code length.

**How the definition helps.** Merging two sibling leaves lowers the mean depth by exactly their combined probability, the same amount in every tree (our own). So an optimal tree for the merged problem splits into an optimal tree for the original (our own). Some optimal tree has the two smallest weights as sibling deepest leaves, because optimal trees have no one-child nodes and exchanging labels does not hurt (our own). Induction on the number of symbols finishes the proof (our own).

**Wikipedia:** [Huffman coding](https://en.wikipedia.org/wiki/Huffman_coding). It says: “equivalently, a tree with minimum weighted path length from the root”

**Sources:**

- [David A. Huffman, A Method for the Construction of Minimum-Redundancy Codes (1952)](https://doi.org/10.1109/JRPROC.1952.273898)

### A uniform fresh key makes an additive pad perfectly secret

**Remember:** Shifting a uniform group key k by any message m leaves m + k uniform, yielding perfect secrecy.

*True by definition.* Rank \#2715. MSC 94A60 (Cryptography). arXiv cs.CR, cs.IT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An additive pad encrypts a message m in a finite abelian group as m + k, where the key k is independent of the message. A one-time pad is an additive pad that chooses the key uniformly and uses it once.

**Problem.** An additive pad has perfect secrecy for every message distribution exactly when its key is uniform. Perfect secrecy means that observing the ciphertext leaves the message probabilities unchanged.

**How the definition helps.** For a fixed message, the ciphertext law is a shift of the key distribution. Every shift of the uniform law is uniform, so a uniform key gives uniform ciphertext whatever the message (our own argument). Conversely, with every message of positive probability, secrecy makes all shifts of the key distribution identical, so all keys are equally likely.

**Wikipedia:** [One-time pad](https://en.wikipedia.org/wiki/One-time_pad). It says: “the ciphertext C gives absolutely no additional information about the plaintext.”

**Sources:**

- [Claude E. Shannon, Communication Theory of Secrecy Systems (1949)](https://doi.org/10.1002/j.1538-7305.1949.tb00928.x)

### Averaged conditional entropy makes the chain rule an identity

**Remember:** Averaging H(Y ∣ X = x) over X turns p(x,y) = p(x)p(y∣x) straight into H(X,Y) = H(X) + H(Y ∣ X).

*True by definition.* Rank \#996. MSC 94A17 (Measures of information, entropy). arXiv math.IT, cs.IT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For discrete X and Y, the conditional entropy H(Y\|X) is the mean of H(Y\|X = x), with each positive-probability x weighted by its probability. Here H(Y\|X = x) is the entropy of the conditional law of Y given X = x.

**Problem.** The joint entropy splits as H(X,Y) = H(X) + H(Y\|X). For many variables, the joint entropy is the sum of each entropy conditioned on the ones before.

**How the definition helps.** Since p(x,y) = p(x)p(y\|x), the logarithm of the joint probability splits into two terms, and taking expectations gives the chain rule at once. A single value of X gives no such identity (our own), and the page notes that H(Y\|X = x) can even exceed H(Y).

**Wikipedia:** [Conditional entropy](https://en.wikipedia.org/wiki/Conditional_entropy). It says: “The chain rule follows from the above definition of conditional entropy”

**Sources:** none listed.

### Zero-information secrecy requires key entropy at least message entropy

**Remember:** Defining perfect secrecy as H(M ∣ C) = H(M) gives H(M) = I(M;K ∣ C) ≤ H(K) in one line.

*True by definition. Confidence: medium.* Rank \#4469. MSC 94A60 (Cryptography), 94A17. arXiv cs.CR, cs.IT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Perfect secrecy means the ciphertext C tells nothing about the message M: their mutual information is zero. Equivalently, the message entropy does not drop once C is seen, so H(M ∣ C) = H(M).

**Problem.** In a perfectly secret scheme with finitely many values and exact decryption, the key entropy is at least the message entropy. This is Shannon's bound.

**How the definition helps.** With C known, the key must still supply all of H(M), because exact decryption gives H(M ∣ C, K) = 0 (our own). Hence H(M) = H(M ∣ C) = I(M; K ∣ C) ≤ H(K ∣ C) ≤ H(K) (our own).

**Wikipedia:** [One-time pad](https://en.wikipedia.org/wiki/One-time_pad). It says: “the ciphertext C gives absolutely no additional information about the plaintext.”

**Sources:**

- [Claude E. Shannon, Communication Theory of Secrecy Systems (1949)](https://doi.org/10.1002/j.1538-7305.1949.tb00928.x)

### Finite fields protect Shamir secret shares

**Remember:** Evaluating a random degree &lt; k finite-field polynomial at nonzero points hides f(0) from &lt; k shares.

*Rules out counterexamples.* Rank \#5126. MSC 94A62 (Authentication, digital signatures and secret sharing). arXiv cs.CR, math.IT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Shamir secret sharing over a finite field gives each participant the value of a random polynomial at a distinct nonzero point. The polynomial has degree at most k − 1 and its constant term is the secret. Its other coefficients are uniform and independent of the secret.

**Problem.** In Shamir secret sharing with k ≥ 2, fewer than k shares give no information about the secret.

**How the definition helps.** Fewer than k shares plus the value at zero are at most k interpolation conditions, so the number of fitting polynomials does not depend on the secret (our own). Polynomials with a given constant term are equally likely, so the shares have the same probability under every secret and reveal nothing (our own). Over the integers this fails: with k = 2, a share at 2 is the secret plus twice a coefficient, so it reveals the secret’s parity (our own).

**Wikipedia:** [Shamir's secret sharing](https://en.wikipedia.org/wiki/Shamir%27s_secret_sharing). It says: “This problem can be remedied by using finite field arithmetic.”

**Sources:**

- [Adi Shamir, How to share a secret (1979)](https://doi.org/10.1145/359168.359176)

### Time-reversed templates make the matched filter maximize SNR

**Remember:** Convolving with the conjugated time-reversed template h(t) = s\*(T − t) maximizes white-noise SNR by Cauchy–Schwarz.

*True by definition.* Rank \#5458. MSC 94A12 (Signal theory (characterization, reconstruction, filtering, etc.)), 94A13. arXiv eess.SP, cs.IT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given a known signal template s(t) on \[0, T\], the matched filter has impulse response h(t) = s\*(T − t), so convolving an observation with h correlates it directly against s.

**Problem.** In additive white noise, the matched filter achieves the maximum possible output signal-to-noise ratio at time T among all linear time-invariant filters.

**How the definition helps.** At time T, output signal energy is \|⟨h̃, s⟩\|² while white-noise variance is proportional to ‖h̃‖², where h̃(t) = h\*(T − t) (our own). Cauchy–Schwarz gives \|⟨h̃, s⟩\|² / ‖h̃‖² ≤ ‖s‖², with equality precisely when h̃ is a scalar multiple of s (our own).

**Wikipedia:** [Matched filter](https://en.wikipedia.org/wiki/Matched_filter). It says: “This is equivalent to convolving the noisy signal with a conjugated time-reversed version of the template. The matched filter is the optimal linear filter for maximizing the signal-to-noise ratio (SNR) in the presence of additive stochastic noise.”

**Sources:**

- D. O. North, An Analysis of the Factors which Determine Signal/Noise Discrimination in Pulsed-Carrier Systems, RCA Labs Report (1943)

### d-disjunct test matrices identify up to d defectives in one pass

**Remember:** Forbidding any column from lying in a union of d others lets negative tests eliminate every non-defective at once.

*True by definition.* Rank \#6074. MSC 94A50 (Theory of questionnaires), 05B30. arXiv cs.IT, math.CO. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A binary group-testing matrix is d-disjunct (a superimposed code) if no set of d columns has a bitwise Boolean union that contains any other single column.

**Problem.** In non-adaptive group testing with at most d defective items, a d-disjunct matrix uniquely identifies the exact defective set in a single parallel round simply by discarding every item appearing in a negative test.

**How the definition helps.** Because the test outcome vector is the Boolean union of the defective columns, every healthy column has at least one row where it is 1 and all ≤ d defective columns are 0 (our own). That row produces a negative test that rules out the healthy item immediately, leaving exactly the defectives.

**Wikipedia:** [Disjunct matrix](https://en.wikipedia.org/wiki/Disjunct_matrix), [Group testing](https://en.wikipedia.org/wiki/Group_testing). It says: “A matrix is said to be d-disjunct if no set of d columns has a boolean sum which is a superset of any other single column.”

**Sources:**

- W. H. Kautz and R. C. Singleton, Nonrandom Binary Superimposed Codes, IEEE Trans. Inf. Theory 10 (1964) 363–377
- D.-Z. Du and F. K. Hwang, Combinatorial Group Testing and Its Applications, 2nd ed. (2000)

### Mutual information survives reparametrization unlike differential entropy

**Remember:** Comparing joint to product laws needs no reference measure, so mutual information is scale-invariant.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8731. MSC 94A17 (Measures of information, entropy), 62B10. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Mutual information is the relative entropy of the joint law from the product of its marginals. This is the mean log density ratio under the joint law, or infinity if the joint law has no such density. It compares two laws with each other, so it needs no reference measure such as length (our own).

**Problem.** For real random variables, mutual information is the limit of the mutual information of quantized versions, along refining finite partitions that generate the Borel sets. Separate homeomorphisms of the two variables preserve mutual information, but rescaling shifts a finite differential entropy, which can also be negative.

**How the definition helps.** The relative entropy approximation theorem gives the partition limit, and homeomorphisms carry partitions to partitions, so mutual information is preserved (our own). Differential entropy uses length as its reference, so rescaling by a &gt; 0 adds log a, and a uniform law on an interval shorter than one has negative entropy (our own).

**Wikipedia:** [Differential entropy](https://en.wikipedia.org/wiki/Differential_entropy), [Kullback–Leibler divergence](https://en.wikipedia.org/wiki/Kullback%E2%80%93Leibler_divergence). It says: “Unlike the discrete analog, the differential entropy has an offset that depends on the units used to measure X.”

**Sources:**

- [Shannon, C. E. (1948). A mathematical theory of communication. Bell System Technical Journal 27, 379–423.](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x)

### Primitive feedback polynomials give shift registers maximal period 2ᵐ − 1

**Remember:** A primitive feedback polynomial over 𝔽₂ makes shifting multiply by a generator of 𝔽\_(2ᵐ)<sup>×</sup>, giving period 2ᵐ − 1.

*True by definition.* Rank \#2388. MSC 94A55 (Shift register sequences and sequences over finite alphabets in information and communication theory), 11T71, 11B50. arXiv cs.IT, math.NT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A binary linear-feedback shift register (LFSR) of length m updates by a linear XOR recurrence whose feedback coefficients form a degree-m polynomial over 𝔽₂; it is maximal when that polynomial is primitive (its root generates 𝔽\_(2ᵐ)<sup>×</sup>).

**Problem.** Starting from any nonzero state, a maximal binary LFSR cycles through all 2ᵐ − 1 nonzero states before repeating, producing a balanced maximum-length sequence.

**How the definition helps.** Identifying each m-bit state with an element of 𝔽\_(2ᵐ) turns one clock tick into multiplication by the primitive root α (our own). Because α generates the entire cyclic group of order 2ᵐ − 1, every nonzero state appears exactly once per period (our own).

**Wikipedia:** [Maximum-length sequence](https://en.wikipedia.org/wiki/Maximum-length_sequence), [Linear-feedback shift register](https://en.wikipedia.org/wiki/Linear-feedback_shift_register). It says: “They are bit sequences generated using maximal linear-feedback shift registers and are so called because they are periodic and reproduce every binary sequence (except the zero vector) that can be represented by the shift registers (i.e., for length-m registers they produce a sequence of length 2ᵐ − 1).”

**Sources:**

- S. W. Golomb, Shift Register Sequences (1967)

### Pairwise independence protects one-time authentication tags

**Remember:** Uniform tag pairs on distinct messages leave any new message's tag uniform after seeing one tag.

*Rules out counterexamples.* Rank \#6580. MSC 94A62 (Authentication, digital signatures and secret sharing). arXiv cs.CR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Pick a secret tag function h uniformly from a finite family, and tag each message m with h(m). The family is pairwise independent if, for any two distinct messages, the pair of tags is uniform over all pairs of tags.

**Problem.** Suppose the family is pairwise independent, and an observer sees one message and its tag, then chooses a different message. Any guess for the new tag succeeds with probability one divided by the number of tags.

**How the definition helps.** Since the pair of tags is uniform, knowing the first tag leaves the second tag uniform. A bound on collisions alone is not enough: a single public injective function has no collisions, yet every tag is known (our own).

**Wikipedia:** [Message authentication code](https://en.wikipedia.org/wiki/Message_authentication_code). It says: “pairwise independent hash functions provide a secure message authentication code as long as the key is used at most once.”

**Sources:**

- [Mark N. Wegman and J. Lawrence Carter, New hash functions and their use in authentication and set equality (1981)](https://doi.org/10.1016/0022-0000(81)90033-7)

### Zeroing negative frequencies makes the analytic signal uniquely track phase

**Remember:** Discarding redundant negative frequencies of a real signal lets Re(z) recover it while \|z\| and arg z track phase.

*True by definition.* Rank \#6998. MSC 94A12 (Signal theory (characterization, reconstruction, filtering, etc.)), 94A14, 78A10. arXiv eess.SP, cs.IT. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The analytic signal z(t) = x(t) + i H\[x\](t) of a real signal x(t) adds its Hilbert transform as imaginary part, equivalently removing all negative Fourier frequencies and doubling positive ones.

**Problem.** The original real signal is recovered lossless as Re(z(t)), while complex modulation and envelope detection avoid overlapping positive and negative sidebands.

**How the definition helps.** Hermitian symmetry of a real signal's spectrum makes negative frequencies completely redundant, so dropping them loses no information. Multiplying z(t) by e<sup>(iω₀t)</sup> shifts only positive frequencies cleanly, and taking Re(·) returns the real passband signal (our own).

**Wikipedia:** [Analytic signal](https://en.wikipedia.org/wiki/Analytic_signal). It says: “These negative frequency components can be discarded with no loss of information, provided one is willing to deal with a complex-valued function instead.”

**Sources:**

- D. Gabor, Theory of Communication, J. IEE 93 (1946) 429–457

### Perfect hiding rules out perfect binding in bit commitments

**Remember:** Equal public distributions for 0 and 1 force shared commitments, breaking unique opening.

*True by definition.* Rank \#4104. MSC 94A60 (Cryptography), 68P25. arXiv cs.CR. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A bit commitment publishes a random value for a bit and later opens it with evidence for that bit. Perfect hiding means both bits give the same distribution of public values. Perfect binding means no public value can be opened to both bits.

**Problem.** Assume finitely many public values and perfect correctness, so every honest opening succeeds. Then no bit commitment has both perfect hiding and perfect binding.

**How the definition helps.** Hiding makes the two bits share every public value of positive probability, while binding needs them to share none (our own). Pick such a value: correctness gives honest openings of it to both bits, which breaks binding (our own).

**Wikipedia:** [Commitment scheme](https://en.wikipedia.org/wiki/Commitment_scheme). It says: “no commitment scheme can be at the same time perfectly binding and perfectly hiding”

**Sources:** none listed.

### Equal column sums let uniform input reach weakly symmetric capacity

**Remember:** Permuted rows fix noise entropy and equal column sums make uniform input give uniform output.

*Rules out counterexamples. Confidence: medium.* Rank \#9262. MSC 94A40 (Channel models (including quantum) in information and communication theory), 94A17. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A finite channel gives a row of output probabilities for each input. It is weakly symmetric if every row is a rearrangement of the same probabilities and all column sums are equal.

**Problem.** A weakly symmetric channel with m possible outputs has capacity log₂ m minus the entropy of one row.

**How the definition helps.** Every row is a rearrangement of the same probabilities, so the noise entropy is the same for every input. Capacity is therefore the largest output entropy minus one row’s entropy (our own argument). Equal column sums make uniform input give uniform output, which reaches the maximum log₂ m. Two identical rows (¾, ¼) have unequal column sums and zero capacity, so the column condition matters.

**Wikipedia:** [Binary symmetric channel](https://en.wikipedia.org/wiki/Binary_symmetric_channel). It says: “a uniform probability distribution of the input results in a uniform probability distribution of the output.”

**Sources:** none listed.

### Reed–Solomon polynomial evaluations attain distance n − k + 1

**Remember:** Evaluating degree &lt; k polynomials at n field points allows &lt; k roots, forcing distance n − k + 1.

*True by definition. Confidence: medium.* Rank \#1941. MSC 94B05 (Linear codes (general theory)), 94B65, 11T71. arXiv cs.IT, math.NT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Reed–Solomon codeword lists the values of a polynomial of degree less than k at n distinct points of a finite field.

**Problem.** A Reed–Solomon code of length n with 1 ≤ k ≤ n has minimum distance n − k + 1.

**How the definition helps.** Two distinct such polynomials differ by a nonzero polynomial of degree less than k, which has fewer than k roots (our own). So two codewords agree in at most k − 1 places, which gives distance at least n − k + 1 (our own). Equality holds: a polynomial of degree k − 1 with k − 1 of the points as roots gives weight n − k + 1 (our own).

**Wikipedia:** [Reed–Solomon error correction](https://en.wikipedia.org/wiki/Reed%E2%80%93Solomon_error_correction). It says: “every codeword of the Reed–Solomon code is a sequence of function values of a polynomial of degree less than k.”

**Sources:**

- [Irving S. Reed and Gustave Solomon, Polynomial Codes Over Certain Finite Fields (1960)](https://doi.org/10.1137/0108018)

### Distinct nonzero check columns make binary Hamming codes perfect

**Remember:** Using every nonzero m-bit vector once as a column of H makes each nonzero syndrome name one flipped bit.

*True by definition. Confidence: medium.* Rank \#2331. MSC 94B05 (Linear codes (general theory)), 94B35. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For m ≥ 1, the binary Hamming code is the set of binary words x with Hx = 0. The columns of the check matrix H are all the nonzero m-bit columns, each used once.

**Problem.** Every binary word of length 2ᵐ − 1 is within one bit change of exactly one codeword of the binary Hamming code. Codes with this property are called perfect.

**How the definition helps.** Flipping bit j adds column j to Hx, so each nonzero result names exactly one bit (our own). If Hx = 0, every single flip gives a nonzero result, so no other codeword is within one change (our own). If Hx ≠ 0, exactly one column equals Hx, so exactly one flip reaches a codeword (our own).

**Wikipedia:** [Hamming code](https://en.wikipedia.org/wiki/Hamming_code). It says: “The parity-check matrix H of a Hamming code is constructed by listing all columns of length m that are pair-wise independent.”

**Sources:**

- [Richard W. Hamming, Error Detecting and Error Correcting Codes (1950)](https://doi.org/10.1002/j.1538-7305.1950.tb00463.x)

### Check-matrix kernel makes distance the fewest dependent columns

**Remember:** Defining a code as ker(H) turns minimum weight into the fewest linearly dependent columns of H.

*True by definition.* Rank \#1336. MSC 94B05 (Linear codes (general theory)), 94B65. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A check matrix of a linear code over a finite field is a matrix H whose kernel is the code. So a word is a codeword exactly when the combination of the columns of H with its entries as coefficients is zero.

**Problem.** Take a nonzero linear code with check matrix H. Its minimum distance equals the smallest number of linearly dependent columns of H.

**How the definition helps.** A nonzero codeword of weight w is a dependence among the w columns on its support, and any dependent set of columns gives a nonzero codeword supported inside it (our own). For a linear code, minimum distance equals the least nonzero weight (our own).

**Wikipedia:** [Linear code](https://en.wikipedia.org/wiki/Linear_code). It says: “The distance d of a linear code C also equals the minimum number of linearly dependent columns of the check matrix H.”

**Sources:** none listed.

### Erasure projection yields the Singleton bound on code size

**Remember:** Distance d survives d − 1 erasures, so projecting off d − 1 coordinates injects C into q<sup>(n−d+1)</sup> words.

*True by definition. Confidence: medium.* Rank \#4302. MSC 94B65 (Bounds on codes), 94B05. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A code corrects e erasures if deleting any e positions never makes two distinct codewords equal.

**Problem.** A code of length n over q symbols, with at least two words and minimum distance d, has at most qⁿ⁻ᵈ⁺¹ words. This is the Singleton bound.

**How the definition helps.** A code of minimum distance d corrects d − 1 erasures, since two distinct codewords still differ outside any d − 1 positions (our own). So deleting a fixed set of d − 1 positions maps the code injectively into the qⁿ⁻ᵈ⁺¹ strings on the remaining positions (our own).

**Wikipedia:** [Erasure code](https://en.wikipedia.org/wiki/Erasure_code). It says: “any k out of the n code word symbols are sufficient to recover the original message”

**Sources:**

- [Richard C. Singleton, Maximum Distance q-nary Codes (1964)](https://doi.org/10.1109/TIT.1964.1053661)

### Layered trellis graphs turn convolutional decoding into shortest paths

**Remember:** Unrolling encoder states across time into a trellis makes maximum-likelihood Viterbi decoding shortest-path search.

*Makes the theorem clean to state or prove.* Rank \#3220. MSC 94B10 (Convolutional codes), 94B35. arXiv cs.IT, math.IT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A trellis is a time-layered directed graph whose vertices at slice t are the finite memory states of a convolutional encoder and whose edges represent single-step transitions labeled by emitted codeword symbols.

**Problem.** On a memoryless channel, finding the maximum-likelihood codeword among exponentially many paths reduces to linear-time dynamic programming over the trellis (the Viterbi algorithm).

**How the definition helps.** Memorylessness makes log-likelihood add across time slices, so edge costs depend only on one transition and received block (our own). Any prefix of an optimal path to state s at time t must itself be optimal, so keeping only the single best survivor path into each state yields the global optimum (our own).

**Wikipedia:** [Trellis (graph)](https://en.wikipedia.org/wiki/Trellis_%28graph%29), [Viterbi algorithm](https://en.wikipedia.org/wiki/Viterbi_algorithm). It says: “A trellis is a graph whose nodes are ordered into vertical slices (time) with every node at almost every time connected to at least one node at an earlier and at least one node at a later time.”

**Sources:**

- A. J. Viterbi, Error Bounds for Convolutional Codes and an Asymptotically Optimum Decoding Algorithm, IEEE Trans. Inf. Theory 13 (1967) 260–269
- G. D. Forney Jr., The Viterbi Algorithm, Proc. IEEE 61 (1973) 268–278

### Hadamard matrix rows give binary codes with constant distance n/2

**Remember:** Mapping ±1 orthogonal Hadamard rows to {0, 1} forces every two distinct codewords to disagree in at least n/2 bits.

*True by definition.* Rank \#5189. MSC 94B25 (Combinatorial codes), 94B05. arXiv cs.IT, math.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Given an n × n Hadamard matrix H with ±1 entries and pairwise orthogonal rows, the Hadamard code maps the 2n rows of H and −H to binary words via 1 ↦ 0 and −1 ↦ 1.

**Problem.** The resulting binary code has length n, 2n codewords, and minimum Hamming distance n/2, attaining the maximal possible relative distance ½ for codes with more than two words.

**How the definition helps.** For ±1 vectors of length n, the dot product equals n − 2 d<sub>H</sub>(u, v) (our own). Row orthogonality immediately sets dot product 0 (distance n/2) for distinct rows of H, and −n (distance n) for a row and its negation.

**Wikipedia:** [Hadamard code](https://en.wikipedia.org/wiki/Hadamard_code). It says: “Hadamard codes are obtained from an n-by-n Hadamard matrix H. In particular, the 2n codewords of the code are the rows of H and the rows of −H.”

**Sources:**

- F. J. MacWilliams and N. J. A. Sloane, The Theory of Error-Correcting Codes (1977)

### Maximal codes cover the space, giving the Gilbert–Varshamov bound

**Remember:** A maximal distance-d code covers qⁿ words with radius-(d−1) balls, forcing \|C\| ≥ qⁿ / V(n, d − 1).

*True by definition.* Rank \#2457. MSC 94B65 (Bounds on codes). arXiv math.IT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Take a code of length-n words over q symbols whose distinct codewords differ in at least d positions, with 1 ≤ d ≤ n. The code is maximal if no word can be added without breaking this distance condition.

**Problem.** A maximal code covers every word with balls of radius d − 1, where a ball contains words within that many changes of its center. Its size is at least the number of all words divided by the size of one such ball.

**How the definition helps.** No word can be added, so every word is within d − 1 changes of some codeword (our own). So the balls of radius d − 1 around codewords cover all qⁿ words (our own). Each ball has the same size, so the code size times that size is at least qⁿ, even with overlaps (our own).

**Wikipedia:** [Gilbert–Varshamov bound](https://en.wikipedia.org/wiki/Gilbert%E2%80%93Varshamov_bound). It says: “since otherwise we could add x to the code whilst maintaining the code's minimum Hamming distance d”

**Sources:** none listed.

### Cyclic codes as polynomial ideals have unique monic generators

**Remember:** Reading shifts as multiplying by x mod (xⁿ − 1) makes cyclic codes principal ideals generated by g ∣ xⁿ − 1.

*True by definition. Confidence: medium.* Rank \#5138. MSC 94B15 (Cyclic codes), 94B05. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Write a length-n word as a polynomial modulo xⁿ − 1, so rotating its positions multiplies it by x. A cyclic code is then an ideal of this ring: a subspace closed under multiplication by any polynomial.

**Problem.** Every cyclic code of length n over a finite field is generated by exactly one monic polynomial, one with leading coefficient one, that divides xⁿ − 1.

**How the definition helps.** The code’s preimage in the polynomial ring is an ideal containing xⁿ − 1, and division with remainder gives it a unique monic generator, which divides xⁿ − 1 (our own). Any monic divisor of xⁿ − 1 that generates the code also generates this preimage, so it is that generator (our own).

**Wikipedia:** [Cyclic code](https://en.wikipedia.org/wiki/Cyclic_code). It says: “Cyclic codes can be linked to ideals in certain rings.”

**Sources:** none listed.

### Rare independent bit flips make nearest decoding maximum-likelihood

**Remember:** A binary symmetric channel with 0 &lt; p &lt; ½ weights errors by (p/(1 − p))ˢ, so fewest flips maximize likelihood.

*Rules out counterexamples.* Rank \#6283. MSC 94B35 (Decoding), 94B70. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A binary symmetric channel flips each sent bit of a length-n word independently with probability p, where 0 &lt; p &lt; ½.

**Problem.** Suppose equally likely codewords are sent over a binary symmetric channel. Given the received word, the most probable sent codewords are exactly those that differ from it in the fewest positions.

**How the definition helps.** A codeword at distance s from the received word produces it with probability pˢ(1 − p)ⁿ⁻ˢ. Each extra mismatch multiplies this probability by p/(1 − p) &lt; 1 (our own argument). Equal priors make the posterior proportional to it, so the fewest mismatches win. At p = ½ all candidates tie.

**Wikipedia:** [Binary symmetric channel](https://en.wikipedia.org/wiki/Binary_symmetric_channel). It says: “D is called a maximum likelihood decoding function.”

**Sources:** none listed.

### Syndromes bijectively label cosets of a linear code

**Remember:** Mapping x to Hx for ker(H) = C gives Hx = Hy iff x − y ∈ C, indexing error cosets cleanly.

*True by definition.* Rank \#6937. MSC 94B35 (Decoding), 94B05. arXiv cs.IT, math.IT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The syndrome of a column word x is Hx, where H is a matrix over a finite field whose kernel is the code C.

**Problem.** Two words have the same syndrome exactly when they belong to the same translate of C.

**How the definition helps.** Since H is linear, two words x and y have equal syndromes exactly when H(x − y) = 0. This says that x − y lies in C, that is, x and y share the translate x + C.

**Paper or page:** [Code-based Cryptography: Lecture Notes](https://arxiv.org/abs/2304.03541v1). It says: “𝒞(a) = 𝒞(b) ⇔ Haᵀ = Hbᵀ.”

**Sources:** none listed.

### Error locators linearize Reed–Solomon decoding

**Remember:** Multiplying by a polynomial E zero on error positions turns Reed–Solomon decoding into linear equations.

*Makes the theorem clean to state or prove.* Rank \#7137. MSC 94B35 (Decoding). arXiv cs.IT, math.IT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Reed–Solomon message is a polynomial f of degree below k, sent as its values at n distinct points aᵢ and received as values rᵢ. An error locator is a nonzero polynomial E of degree at most t that vanishes at every point aᵢ where rᵢ is wrong. The locator equations N(aᵢ) = E(aᵢ)rᵢ, one for every i, are linear in the coefficients of the unknown polynomials N and E.

**Problem.** Suppose at most t errors occur and n − k ≥ 2t. Every nonzero solution (N, E) of the locator equations with deg N &lt; k + t and deg E ≤ t gives f = N/E.

**How the definition helps.** An error locator E gives the solution N = Ef, since E(aᵢ) = 0 wherever rᵢ ≠ f(aᵢ). For any solution, N − Ef has degree below k + t but vanishes at the n − t ≥ k + t correct points (our own proof). So N = Ef, and E ≠ 0 because otherwise N = 0 too.

**Paper or page:** [Code-based Cryptography: Lecture Notes](https://arxiv.org/abs/2304.03541v1). It says: “Then, N₁/E₁ = N₂/E₂ = f.”

**Sources:** none listed.

### Residual codes yield the Griesmer lower bound on linear code length

**Remember:** Puncturing the d support bits of a lightest codeword leaves a (k − 1)-dim residual code of distance ≥ ⌈d/2⌉.

*Makes the theorem clean to state or prove.* Rank \#9772. MSC 94B65 (Bounds on codes), 94B05. arXiv cs.IT, math.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Given a binary \[n, k, d\] linear code C and a codeword c of minimum weight d, the residual code Res(C, c) is obtained by deleting the d coordinates where c is nonzero.

**Problem.** Every binary linear \[n, k, d\] code satisfies the Griesmer bound n ≥ ∑<sub>i=0</sub><sup>k−1</sup> ⌈d/2<sup>i⌉</sup> (and analogously over 𝔽<sub>q</sub> with q<sup>i</sup>).

**How the definition helps.** For any codeword (v ∣ u) ∈ C outside ⟨c⟩, both (v ∣ u) and (v ∣ u) + c have weight at least d, so adding w(v) + w(u) ≥ d and (d − w(v)) + w(u) ≥ d gives 2 w(u) ≥ d, hence distance d′ ≥ ⌈d/2⌉ (our own). Repeating on the \[n − d, k − 1, d′\] residual code sums the geometric ceiling bound immediately.

**Wikipedia:** [Griesmer bound](https://en.wikipedia.org/wiki/Griesmer_bound). It says: “The matrix G′ generates a code C′, which is called the residual code of C. C′ obviously has dimension k′=k−1 and length n′=N(k,d)−d.”

**Sources:**

- J. H. Griesmer, A Bound for Error-Correcting Codes, IBM J. Res. Dev. 4 (1960) 532–542

### Decoding radius ⌊(d − 1)/2⌋ excludes nearest-codeword ties

**Remember:** Keeping 2t &lt; d makes radius-t Hamming balls disjoint, so every word within t flips decodes uniquely.

*Rules out counterexamples.* Rank \#8417. MSC 94B35 (Decoding). arXiv cs.IT, math.IT. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Let d be the least Hamming distance, the number of differing positions, between distinct codewords. The guaranteed decoding radius is ⌊(d − 1)/2⌋, so twice the radius is less than d.

**Problem.** Every word within the guaranteed radius of a codeword has exactly one codeword within that radius.

**How the definition helps.** If two codewords were within this radius of one word, the triangle inequality would put them less than d apart. With radius ⌊d/2⌋ ties occur: in {0000, 1111}, the word 0011 is two positions from both (our own example).

**Paper or page:** [Code-based Cryptography: Lecture Notes](https://arxiv.org/abs/2304.03541v1). It says: “balls of radius (d−1)/2 centered at codewords are disjoint”

**Sources:** none listed.

### Signed ±1 words yield Plotkin's bound via dot products

**Remember:** Mapping 0,1 to +1,−1 turns distance &gt; n/2 into negative dot products, capping code size at 2d/(2d−n).

*True by definition.* Rank \#8193. MSC 94B65 (Bounds on codes). arXiv math.IT. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The signed word of a binary word of length n is the real vector with +1 for each zero and −1 for each one.

**Problem.** For a binary code of length n with at least two words, let d be the smallest number of positions where two distinct words differ. If d &gt; n/2, the code size is at most 2d divided by 2d − n.

**How the definition helps.** Two words that differ at s positions have signed words with dot product n − 2s. So distinct codewords have dot products at most n − 2d &lt; 0, yet the sum of all M signed words has nonnegative squared length (our own proof). Expanding gives 0 ≤ Mn + M(M − 1)(n − 2d), which rearranges to M ≤ 2d/(2d − n).

**Wikipedia:** [Plotkin bound](https://en.wikipedia.org/wiki/Plotkin_bound). It says: “The bound is proved by bounding the quantity ∑\[(x,y) ∈ C², x ≠ y\] d(x,y) in two different ways.”

**Sources:**

- [Morris Plotkin, Binary Codes with Specified Minimum Distance (1960)](https://doi.org/10.1109/TIT.1960.1057584)

### List decoding extends the sphere-packing bound by factor L

**Remember:** Allowing up to L codewords per radius-t ball bounds \|C\|·V(n, t) ≤ L·qⁿ by double counting.

*True by definition.* Rank \#8765. MSC 94B65 (Bounds on codes), 94B35. arXiv math.IT. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A code is list decodable with list size L at radius t if every word has at most L codewords within t changes. Equivalently, no word lies in more than L of the radius-t balls around codewords.

**Problem.** Take a code of length n over q symbols that is list decodable with list size L at radius t. Its size times the size of a radius-t ball is at most L times qⁿ.

**How the definition helps.** Count the pairs of a codeword and a word within t changes of it (our own). By codeword this is the code size times the ball size; by word it is at most L times qⁿ.

**Wikipedia:** [List decoding](https://en.wikipedia.org/wiki/List_decoding). It says: “the number of codewords c ∈ C within Hamming distance pn from y is at most L.”

**Sources:** none listed.

### Reversing the check factor generates the dual cyclic code

**Remember:** Defining check factor h = (xⁿ − 1)/g turns dual orthogonality into polynomial divisibility by the reciprocal of h.

*True by definition.* Rank \#8040. MSC 94B15 (Cyclic codes), 94B05. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A cyclic code of length n over a finite field has a generator g, and its check factor is h = (xⁿ − 1)/g. The reciprocal of a polynomial lists its coefficients in reverse order. The dual of a code is the set of words b with zero dot product with every codeword.

**Problem.** The dual of a cyclic code is cyclic, and its generator is the reciprocal of the check factor h, scaled to have leading coefficient one.

**How the definition helps.** The dot products of b with all shifts of a word c are the coefficients of c(x)b(x⁻¹) modulo xⁿ − 1 (our own). So b is in the dual exactly when g(x)b(x⁻¹) ≡ 0 modulo xⁿ − 1, that is, when b(x⁻¹) is a multiple of h (our own argument). Substituting x⁻¹ back turns h into its reciprocal times a power of x, which is invertible modulo xⁿ − 1.

**Wikipedia:** [Cyclic code](https://en.wikipedia.org/wiki/Cyclic_code). It says: “If C is a cyclic code, the dual code C⊥ is also a cyclic code.”

**Sources:** none listed.

### Systematic encoders give parity checks H = \[−Pᵀ \| I\] without solving

**Remember:** Writing a linear generator as \[I \| P\] makes H = \[−Pᵀ \| I\] an immediate parity-check matrix since GHᵀ = 0.

*True by definition.* Rank \#8338. MSC 94B05 (Linear codes (general theory)). arXiv cs.IT. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A systematic encoder sends a message row u over a finite field to the word (u, uP), for a fixed matrix P. Its check matrix is H = \[−Pᵀ \| I\], where I is an identity matrix.

**Problem.** A row word belongs to this code exactly when multiplying it by the transposed check matrix gives zero.

**How the definition helps.** Multiplying a row word (u, v) by the transposed check matrix gives v − uP. This product is zero exactly when v holds the extra symbols uP that the encoder sends for u (our own argument). Row reduction and a reordering of positions give any linear code a systematic encoder.

**Wikipedia:** [Linear code](https://en.wikipedia.org/wiki/Linear_code). It says: “H = \[−Pᵀ \| Iₙ₋ₖ\] is a check matrix for C.”

**Sources:** none listed.

### Arithmetic weight makes AN codes detect and correct adder errors

**Remember:** Encoding integers as multiples A·N with signed-digit arithmetic weight preserves code closure under addition.

*True by definition.* Rank \#10767. MSC 94B40 (Arithmetic codes), 94B60. arXiv cs.IT, cs.AR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** An AN code encodes integer data N as the product A·N, and defines the arithmetic weight of an integer as the fewest nonzero signed base-r digits (±r<sup>i</sup>) summing to it, with arithmetic distance d<sub>a</sub>(x, y) = w<sub>a</sub>(x − y).

**Problem.** Because A·N₁ + A·N₂ = A(N₁ + N₂), AN codes survive ordinary binary addition while detecting or correcting carry-propagating arithmetic faults whenever minimum arithmetic distance exceeds the fault count.

**How the definition helps.** A single bit fault in an adder changes a sum by ±2<sup>i</sup> even if carries flip many Hamming bits, so signed-digit arithmetic weight equals 1 on every single-position fault (our own). Choosing A coprime to 2 ensures every weight-1 error ±2<sup>i</sup> leaves a nonzero residue modulo A, and larger minimum arithmetic distance separates distinct syndromes.

**Wikipedia:** [AN codes](https://en.wikipedia.org/wiki/AN_codes). It says: “These codes differ from most other codes in that they use arithmetic weight to maximize the arithmetic distance between codewords as opposed to the hamming weight and hamming distance.”

**Sources:**

- D. T. Brown, Error Detecting and Correcting Binary Codes for Arithmetic Operations, IRE Trans. Electron. Comput. EC-9 (1960) 333–337
- T. R. N. Rao, Error Coding for Arithmetic Processors (1974)

### Covering radius equals the heaviest coset leader and caps syndrome weight

**Remember:** Defining covering radius R as max distance to C equates R to the heaviest coset leader and forces \|C\|·V(n, R) ≥ qⁿ.

*True by definition.* Rank \#10007. MSC 94B75 (Applications of the theory of convex sets and geometry of numbers (covering radius, etc.) to coding theory), 94B05. arXiv cs.IT, math.CO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The covering radius R of a code C in an alphabet of size q is the smallest integer such that every length-n word lies within Hamming distance R of at least one codeword.

**Problem.** Every code satisfies the sphere-covering bound \|C\|·V(n, R) ≥ qⁿ, and for a linear code with check matrix H, R equals both the maximum coset-leader weight and the smallest number of columns of H spanning every syndrome.

**How the definition helps.** Covering all qⁿ words with \|C\| balls of volume V(n, R) immediately gives the volume lower bound (our own). For linear codes, the distance from y to C is the least weight in the coset y + C, which equals the fewest columns of H summing to the syndrome Hy (our own).

**Wikipedia:** [Covering code](https://en.wikipedia.org/wiki/Covering_code). It says: “The covering radius of a code C is the smallest R such that C is R-covering.”

**Sources:**

- G. Cohen, I. Honkala, S. Litsyn and A. Lobstein, Covering Codes (1997)

### Overlap-free codewords let self-synchronizing codes recover framing

**Remember:** Forbidding any codeword inside the interior of two joined codewords makes framing self-locking without markers.

*Rules out counterexamples.* Rank \#9517. MSC 94B50 (Synchronization error-correcting codes), 94A45. arXiv cs.IT, math.CO. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A code is self-synchronizing (comma-free) if no codeword appears as a substring of the interior of any concatenation uv of two codewords (after dropping the first symbol of u and last symbol of v).

**Problem.** Every self-synchronizing code is prefix-free and allows a receiver dropped anywhere into an unframed stream to identify exact codeword boundaries automatically.

**How the definition helps.** A codeword cannot straddle a boundary between two codewords by definition, so the first valid codeword matched in the stream must sit on a true frame boundary (our own). If u were a prefix of v, then u would sit inside vu (or as a strict interior overlap when extended), violating the non-overlap rule (our own).

**Wikipedia:** [Self-synchronizing code](https://en.wikipedia.org/wiki/Self-synchronizing_code). It says: “A set of strings (called code words) over an alphabet is called a self-synchronizing code if for each string obtained by concatenating two code words, the substring starting at the second symbol and ending at the second-last symbol does not contain any code word as substring.”

**Sources:**

- S. W. Golomb, B. Gordon and L. R. Welch, Comma-Free Codes, Canadian Journal of Mathematics 10 (1958) 202–209

### Independent generator columns make the dual of an MDS code MDS

**Remember:** Every k generator columns being independent means every nonzero dual word needs &gt; k positions.

*True by definition.* Rank \#9140. MSC 94B05 (Linear codes (general theory)), 94B65. arXiv math.IT. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A linear code of length n and dimension k is maximum distance separable if its minimum distance is n − k + 1. Equivalently, every k columns of a generator matrix are linearly independent. A dual word, one orthogonal to the code, is exactly a linear dependence among those columns.

**Problem.** If 0 &lt; k &lt; n, the dual of a maximum distance separable linear code is also maximum distance separable.

**How the definition helps.** A nonzero dual word is a dependence among the columns on its support, so its support has more than k positions (our own). The dual has dimension n − k, so its Singleton bound is k + 1, which it therefore meets (our own).

**Wikipedia:** [Singleton bound](https://en.wikipedia.org/wiki/Singleton_bound). It says: “C⊥ is an MDS code.”

**Sources:** none listed.

### A nonzero constant term makes a CRC detect all short error bursts

**Remember:** Requiring constant term 1 in degree-r generator g prevents x from dividing g, catching bursts of length ≤ r.

*Rules out counterexamples.* Rank \#5961. MSC 94B20 (Burst-correcting codes), 94B15. arXiv cs.IT, math.IT. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A binary cyclic redundancy check accepts exactly the multiples of its generator polynomial g, which has degree r ≥ 1 and constant term one. A burst of length at most r is a nonzero error xⁱe(x), a shift of a polynomial e of degree below r.

**Problem.** The cyclic redundancy check detects every burst of length at most r, that is, every nonzero error confined to r consecutive positions.

**How the definition helps.** The constant term one means that x does not divide g. So if g divided xⁱe it would divide e, which is impossible for a nonzero e of degree below r (our own). Without the constant term the check fails: for g = x², the one-bit error x² passes (our own).

**Wikipedia:** [Cyclic redundancy check](https://en.wikipedia.org/wiki/Cyclic_redundancy_check). It says: “if it includes the "+1" term, the code will be able to detect error patterns that are confined to a window of r contiguous bits.”

**Sources:**

- [W. W. Peterson and D. T. Brown, Cyclic Codes for Error Detection (1961)](https://doi.org/10.1109/JRPROC.1961.287814)

### Dual distance guarantees uniform projections on small coordinate sets

**Remember:** Having no dual codeword of weight &lt; d⊥ forces linear projections onto &lt; d⊥ coordinates to be uniform.

*True by definition.* Rank \#10275. MSC 94B05 (Linear codes (general theory)), 94B25. arXiv math.IT, cs.IT. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The dual distance of a linear code C over a finite field is the least number of nonzero positions of a nonzero dual codeword. A dual codeword is a vector orthogonal to all of C, and we assume a nonzero one exists. It is a linear relation that every codeword obeys on the positions where the dual codeword is nonzero.

**Problem.** Choose a codeword uniformly. On any set of fewer positions than the dual distance, all patterns of field elements occur equally often.

**How the definition helps.** On fewer positions than the dual distance, the codewords obey no linear relation (our own). So the projection of C there has zero orthogonal complement, and it is the whole space (our own). The projection is linear, so every pattern has the same number of preimages (our own).

**Wikipedia:** [Orthogonal array](https://en.wikipedia.org/wiki/Orthogonal_array). It says: “Then C⊥ (the orthogonal complement of the vector subspace C) is a (linear) OA(qⁿ⁻ᵐ, n, q, d − 1)”

**Sources:** none listed.

### Gray labels convert ℤ₄ Lee distance isometrically to Hamming distance

**Remember:** Encoding 0,1,2,3 as 00,01,11,10 turns ℤ₄ cyclic Lee steps into exact binary Hamming distance.

*True by definition.* Rank \#8777. MSC 94B60 (Other types of codes). arXiv math.IT. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Lee distance on words over the residues 0, 1, 2, 3 counts steps the short way around this four-point circle, summed over positions. The Gray labels of 0, 1, 2, 3 are 00, 01, 11, 10, which go around a two-bit square.

**Problem.** Applying the labels at each position converts Lee distance into Hamming distance, the number of differing bits.

**How the definition helps.** Neighboring residues get labels that differ in one bit, and opposite residues get labels that differ in two. So at each position the Lee distance of two residues equals the Hamming distance of their labels (our own proof). Both distances add over positions.

**Wikipedia:** [Lee distance](https://en.wikipedia.org/wiki/Lee_distance). It says: “However, there exists a Gray isometry (weight-preserving bijection)”

**Sources:** none listed.

### Complex impedance turns linear AC circuit ODEs into algebraic Ohm's law

**Remember:** Defining Z = V/I on sinusoidal phasors replaces inductor and capacitor derivatives with algebraic Ohm's law.

*True by definition.* Rank \#2555. MSC 94C05 (Analytic circuit theory). arXiv eess.SY, math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The complex impedance Z(jω) of a linear two-terminal element is the ratio of its complex sinusoidal voltage phasor to its current phasor (giving R, jωL, and 1/(jωC) for resistors, inductors, and capacitors).

**Problem.** Every steady-state linear RLC circuit obeys the exact same algebraic Ohm's law, voltage division, and series–parallel combination laws as a purely resistive network.

**How the definition helps.** Because differentiation acts as multiplication by jω on e<sup>jωt</sup>, the constitutive differential equations of inductors and capacitors become scalar multiplications V = Z I (our own). Kirchhoff's linear laws pass unchanged to phasors, reducing coupled ODEs to linear algebra over ℂ.

**Wikipedia:** [Electrical impedance](https://en.wikipedia.org/wiki/Electrical_impedance). It says: “The notion of impedance is useful for performing AC analysis of electrical networks, because it allows relating sinusoidal voltages and currents by a simple linear law.”

**Sources:**

- C. P. Steinmetz, Complex Quantities and Their Use in Electrical Engineering, Proc. Int. Electrical Congress (1893)
- C. A. Desoer and E. S. Kuh, Basic Circuit Theory (1969)

### Kirchhoff orthogonality makes Tellegen's power law topology-only

**Remember:** Writing KCL as A i = 0 and KVL as v = Aᵀ u forces vᵀ i = uᵀ(A i) = 0 for any elements on the same graph.

*True by definition.* Rank \#4000. MSC 94C05 (Analytic circuit theory), 94C15. arXiv math.CO, eess.SY. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** On a directed circuit graph with vertex–branch incidence matrix A, Kirchhoff's current law (KCL) says A i = 0 and Kirchhoff's voltage law (KVL) says branch voltages arise from node potentials as v = Aᵀ u.

**Problem.** Tellegen's theorem: ∑ v<sub>k</sub> i<sub>k</sub> = 0 holds for any KVL voltage vector v and any KCL current vector i on the same graph, regardless of whether elements are linear, nonlinear, passive, active, or even from different circuits.

**How the definition helps.** Substituting v = Aᵀ u into the inner product gives vᵀ i = (Aᵀ u)ᵀ i = uᵀ (A i) = 0 in one matrix identity (our own). Because device constitutive equations never enter, conservation of power is purely the orthogonality of the cut and cycle spaces (our own).

**Wikipedia:** [Tellegen's theorem](https://en.wikipedia.org/wiki/Tellegen%27s_theorem). It says: “The basic assumptions for the systems are the conservation of flow of extensive quantities (Kirchhoff's current law, KCL) and the uniqueness of the potentials at the network nodes (Kirchhoff's voltage law, KVL).”

**Sources:**

- B. D. H. Tellegen, A General Network Theorem, with Applications, Philips Research Reports 7 (1952) 259–269

### Middle-stage count m ≥ 2n − 1 makes 3-stage Clos networks strictly nonblocking

**Remember:** Splitting a switch into three stages with m ≥ 2n − 1 middle crossbars guarantees free routing by pigeonhole count.

*True by definition.* Rank \#5449. MSC 94C30 (Applications of design theory to circuits and networks), 94C15, 68M10. arXiv cs.NI, math.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A 3-stage Clos network C(n, m, r) interconnects r ingress n × m crossbar switches, m middle r × r crossbar switches, and r egress m × n crossbar switches.

**Problem.** Whenever m ≥ 2n − 1, the Clos network is strict-sense nonblocking—any idle input can always connect to any idle output without rerouting existing calls—using O(N<sup>3/2</sup>) crosspoints instead of N².

**How the definition helps.** An idle input's ingress switch has at most n − 1 other busy inputs, blocking at most n − 1 middle switches, and the target egress switch similarly blocks at most n − 1 middle switches (our own). With m ≥ 2n − 1 middle switches available, at least one middle switch is simultaneously free to both ends.

**Wikipedia:** [Clos network](https://en.wikipedia.org/wiki/Clos_network). It says: “If m ≥ 2n−1, the Clos network is strict-sense nonblocking, meaning that an unused input on an ingress switch can always be connected to an unused output on an egress switch, without having to re-arrange existing calls.”

**Sources:**

- C. Clos, A Study of Non-Blocking Switching Networks, Bell System Technical Journal 32 (1953) 406–424
- V. E. Beneš, Mathematical Theory of Connecting Networks and Telephone Traffic (1965)

### The reversible 3-bit Toffoli gate is universal for all classical circuits

**Remember:** Defining reversible gates as bijections lets Toffoli (a, b, c) ↦ (a, b, c ⊕ ab) simulate NAND and fan-out.

*True by definition.* Rank \#4229. MSC 94C11 (Switching theory, applications of Boolean algebras to circuits and networks), 68Q06. arXiv cs.AR, quant-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A reversible logic gate is a bijection on {0, 1}ⁿ; the 3-bit Toffoli (CCNOT) gate maps (a, b, c) to (a, b, c ⊕ (a ∧ b)), inverting the target bit if and only if both control bits are 1.

**Problem.** Toffoli gates alone (with constant ancilla inputs 0 and 1) can construct any classical reversible circuit and simulate any irreversible Boolean circuit without erasing intermediate information.

**How the definition helps.** Setting the target ancilla c = 1 makes the Toffoli output literally ¬(a ∧ b) (NAND), while setting b = 1, c = 0 copies a onto the third wire (fan-out) (our own). Since NAND plus fan-out is functionally complete, every classical gate network embeds into a reversible Toffoli circuit.

**Wikipedia:** [Toffoli gate](https://en.wikipedia.org/wiki/Toffoli_gate). It says: “It is a universal reversible logic gate, which means that any classical reversible circuit can be constructed from Toffoli gates.”

**Sources:**

- T. Toffoli, Reversible Computing, Lecture Notes in Computer Science 85 (1980) 632–644

### Spanning-tree twigs and chords yield independent Kirchhoff loop and cut bases

**Remember:** Splitting edges into spanning-tree twigs and chords yields exact minimal independent loop and cut equations.

*True by definition.* Rank \#5040. MSC 94C15 (Applications of graph theory to circuits and networks), 94C05. arXiv math.CO, eess.SY. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Given a connected circuit graph with V vertices and E edges, choosing a spanning tree splits edges into V − 1 twigs and E − V + 1 chords; each chord closes a unique fundamental loop and each twig defines a unique fundamental cut-set.

**Problem.** The fundamental loop currents (one per chord) and fundamental twig voltages (one per twig) form exact linearly independent coordinate bases that completely determine all branch currents and voltages via Kirchhoff's laws.

**How the definition helps.** Each fundamental loop contains its defining chord and no other chord, so the loop matrix has an identity block on the chords and full rank E − V + 1 (our own). Dually, each fundamental cut-set contains its defining twig and no other twig, giving an identity block of rank V − 1 with Q Bᵀ = 0.

**Wikipedia:** [Circuit topology (electrical)](https://en.wikipedia.org/wiki/Circuit_topology_%28electrical%29), [Cycle space](https://en.wikipedia.org/wiki/Cycle_space). It says: “To guarantee a set of independent variables the loop currents must be those associated with a certain set of loops.”

**Sources:**

- S. Seshu and M. B. Reed, Linear Graphs and Electrical Networks (1961)
- W.-K. Chen, Applied Graph Theory: Graphs and Electrical Networks (1976)

### Reduced ordered decision diagrams make Boolean equivalence canonical

**Remember:** Ordering variables and merging duplicate or redundant decision nodes makes every Boolean function's ROBDD unique.

*True by definition.* Rank \#4723. MSC 94C11 (Switching theory, applications of Boolean algebras to circuits and networks), 68Q06, 68P05. arXiv cs.LO, cs.DS. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A reduced ordered binary decision diagram (ROBDD) represents a Boolean function as a rooted acyclic decision graph testing variables in one fixed order, with no node having identical children and no two distinct nodes sharing the same variable and children.

**Problem.** Bryant's canonicity theorem: for a fixed variable ordering, two Boolean functions are logically equivalent if and only if their ROBDDs are isomorphic.

**How the definition helps.** Each node encodes a unique Shannon cofactor on the remaining variables (our own). Induction from the bottom variable shows that deleting redundant tests and merging isomorphic subgraphs quotient away every representation choice, leaving one canonical graph per function (our own).

**Wikipedia:** [Binary decision diagram](https://en.wikipedia.org/wiki/Binary_decision_diagram). It says: “The advantage of an ROBDD is that it is canonical (unique up to isomorphism) for a particular function and variable order.”

**Sources:**

- R. E. Bryant, Graph-Based Algorithms for Boolean Function Manipulation, IEEE Trans. Computers C-35 (1986) 677–691

### Inclusion-minimal prime implicants suffice for every minimum logic circuit

**Remember:** Defining prime implicants as literal-minimal terms implying f guarantees minimal two-level circuits use only primes.

*True by definition.* Rank \#5225. MSC 94C11 (Switching theory, applications of Boolean algebras to circuits and networks), 06E30. arXiv cs.LO, cs.AR. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** An implicant of a Boolean function f is a product term P with P ≤ f; a prime implicant is an implicant that ceases to imply f if any single literal is removed.

**Problem.** Quine's theorem guarantees that every minimum-cost two-level sum-of-products circuit realizing f can be chosen entirely from the prime implicants of f.

**How the definition helps.** If a sum-of-products realization contains a non-prime implicant P, dropping redundant literals replaces P by a prime implicant P′ ≥ P with strictly fewer literals while still implying f (our own). Thus pruning never breaks coverage and never increases gate cost, reducing two-level minimization to set cover over prime implicants.

**Wikipedia:** [Implicant](https://en.wikipedia.org/wiki/Implicant), [Quine–McCluskey algorithm](https://en.wikipedia.org/wiki/Quine%E2%80%93McCluskey_algorithm). It says: “W. V. Quine defined a prime implicant to be an implicant that is minimal—that is, the removal of any literal from P results in a non-implicant for F.”

**Sources:**

- W. V. Quine, The Problem of Simplifying Truth Functions, Amer. Math. Monthly 59 (1952) 521–531
- E. J. McCluskey, Minimization of Boolean Functions, Bell System Technical Journal 35 (1956) 1417–1444

### Planar circuit duality swaps voltage with current and KCL with KVL

**Remember:** Taking a planar circuit's dual graph swaps meshes with nodes and L with C, turning KCL verbatim into KVL.

*True by definition.* Rank \#7277. MSC 94C15 (Applications of graph theory to circuits and networks), 94C05. arXiv math.CO, eess.SY. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The electrical dual of a planar circuit replaces its graph by the planar dual graph (swapping vertices with faces and series with parallel) while exchanging voltage with current, resistance with conductance, and inductance with capacitance.

**Problem.** Every valid circuit theorem or network response for a planar circuit immediately yields a dual theorem—mapping Kirchhoff's current law to Kirchhoff's voltage law and Thévenin's theorem to Norton's theorem.

**How the definition helps.** In a planar dual graph, every vertex cut-set becomes a face mesh loop and vice versa, so the node-incidence equations for currents turn verbatim into mesh-loop equations for voltages (our own). Swapping constitutive constants (R ↔︎ G, L ↔︎ C) keeps the entire system of equations algebraically identical.

**Wikipedia:** [Duality (electrical circuits)](https://en.wikipedia.org/wiki/Duality_%28electrical_circuits%29). It says: “A dual of a relationship is formed by interchanging voltage and current in an expression.”

**Sources:**

- A. Russell, A Treatise on the Theory of Alternating Currents (1904)
- C. A. Desoer and E. S. Kuh, Basic Circuit Theory (1969)

### Full scan chains reduce sequential circuit testing to combinational ATPG

**Remember:** Chaining flip-flops into a test shift register exposes internal state directly for combinational ATPG.

*Makes the theorem clean to state or prove.* Rank \#7715. MSC 94C12 (Fault detection; testing in circuits and networks). arXiv cs.AR. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** In a full scan design, every flip-flop in a sequential circuit has a scan mode that reconnects all state elements into a single serial shift register driven by scan-in and scan-out pins.

**Problem.** Full scan makes every internal state bit directly controllable and observable, reducing sequential fault testing to combinational automatic test pattern generation (ATPG).

**How the definition helps.** Without scan, detecting a single internal stuck-at fault requires searching long multi-clock input sequences to justify and propagate state values (our own). Shifting an arbitrary state vector in, pulsing one normal clock cycle, and shifting the captured response out turns flip-flops into pseudo-primary inputs and outputs.

**Wikipedia:** [Scan chain](https://en.wikipedia.org/wiki/Scan_chain), [Automatic test pattern generation](https://en.wikipedia.org/wiki/Automatic_test_pattern_generation). It says: “In a full scan design, automatic test pattern generation (ATPG) is particularly simple. No sequential pattern generation is required - combinatorial tests, which are much easier to generate, will suffice.”

**Sources:**

- E. B. Eichelberger and T. W. Williams, A Logic Design Structure for LSI Testability, Proc. 14th Design Automation Conf. (1977) 462–468
- M. L. Bushnell and V. D. Agrawal, Essentials of Electronic Testing for Digital, Memory and Mixed-Signal VLSI Circuits (2000)

### Monotone Boolean circuits preserve order and cannot compute negation

**Remember:** Order-preserving functions f(x) ≤ f(y) for x ≤ y are closed under AND and OR, proving NOT is indispensable.

*True by definition.* Rank \#2697. MSC 94C11 (Switching theory, applications of Boolean algebras to circuits and networks), 06E30. arXiv cs.CC, cs.LO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Boolean function f: {0,1}ⁿ → {0,1} is monotone if flipping any input bit from 0 to 1 can only change the output from 0 to 1, never from 1 to 0.

**Problem.** A Boolean function is computable by a circuit using only AND and OR gates (with constants 0, 1) if and only if it is monotone; in particular, NOT cannot be built from AND and OR.

**How the definition helps.** AND and OR preserve coordinatewise order, and composition preserves monotonicity, so every {AND, OR} circuit computes a monotone function (our own). Conversely, dropping all negated literals from a monotone function's DNF leaves its truth table unchanged because raising any bit cannot turn a 1 into 0 (our own).

**Wikipedia:** [Boolean function](https://en.wikipedia.org/wiki/Boolean_function). It says: “Monotone: for every combination of argument values, changing an argument from false to true can only cause the output to switch from false to true and not from true to false.”

**Sources:**

- I. Wegener, The Complexity of Boolean Functions (1987)

### Finite-state Boolean networks trap every circuit trajectory in a periodic attractor

**Remember:** Modeling a regulatory circuit as synchronous Boolean rules on N nodes confines dynamics to finite attractors.

*True by definition.* Rank \#8414. MSC 94C60 (Circuits in qualitative investigation and simulation of models), 94C11. arXiv nlin.CG, q-bio.MN. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A synchronous Boolean network assigns each of N binary nodes a Boolean update function of its input neighbors and evolves deterministically by updating all nodes in parallel on the finite state space {0, 1}ᴺ.

**Problem.** Every initial configuration of a synchronous Boolean network enters a periodic attractor (a fixed point or limit cycle) after finitely many steps, partitioning state space into disjoint basins of attraction.

**How the definition helps.** Because the state space has only 2ᴺ states and the transition map is deterministic, the pigeonhole principle forces any trajectory to revisit a prior state within 2ᴺ steps (our own). Once a state repeats, determinism locks the trajectory permanently into that cycle, making qualitative steady-state analysis purely combinatorial.

**Wikipedia:** [Boolean network](https://en.wikipedia.org/wiki/Boolean_network). It says: “Since a Boolean network has only 2N possible states, a trajectory will sooner or later reach a previously visited state, and thus, since the dynamics are deterministic, the trajectory will fall into a steady state or cycle called an attractor”

**Sources:**

- S. A. Kauffman, Metabolic Stability and Epigenesis in Randomly Constructed Genetic Nets, J. Theor. Biol. 22 (1969) 437–467
- R. Thomas, Boolean Formalization of Genetic Control Circuits, J. Theor. Biol. 42 (1973) 563–585

### Adding consensus terms eliminates static hazards in two-level logic circuits

**Remember:** Inserting the redundant consensus term yz for xy ∨ ¬xz preserves f while holding the output at 1 across x-flips.

*True by definition.* Rank \#7347. MSC 94C11 (Switching theory, applications of Boolean algebras to circuits and networks), 94C12. arXiv cs.AR, cs.LO. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The consensus (resolvent) of two product terms xy and ¬xz with one opposing literal is yz; a static-1 hazard is a transient 1 → 0 → 1 output glitch during a single-input transition caused by unequal gate delays.

**Problem.** By the consensus identity xy ∨ ¬xz ∨ yz = xy ∨ ¬xz, adding the consensus term leaves the Boolean function unchanged while eliminating every static-1 hazard across adjacent 1-minterms in a two-level AND–OR circuit.

**How the definition helps.** When y = z = 1 and x toggles, one of xy and ¬xz turns off before the other turns on, creating a momentary gap; the consensus term yz does not depend on x and stays solidly at 1 throughout the transition (our own). Including enough prime implicants to cover every adjacent 1-pair therefore makes the circuit completely hazard-free.

**Wikipedia:** [Consensus theorem](https://en.wikipedia.org/wiki/Consensus_theorem), [Hazard (logic)](https://en.wikipedia.org/wiki/Hazard_%28logic%29). It says: “The most commonly used method to eliminate static hazards is to add redundant logic (consensus terms in the logic expression).”

**Sources:**

- D. A. Huffman, The Design and Use of Hazard-Free Switching Networks, J. ACM 4 (1957) 47–62
- M. Yoeli and S. Rinon, Application of Ternary Algebra to the Study of Static Hazards, J. ACM 11 (1964) 84–97

### Boolean derivatives pinpoint exactly which inputs detect a wire fault

**Remember:** Defining ∂f/∂x<sub>i</sub> = f\|<sub>x<sub>i</sub>=1</sub> ⊕ f\|<sub>x<sub>i</sub>=0</sub> makes stuck-at fault detection a single algebraic test equation.

*True by definition.* Rank \#8297. MSC 94C12 (Fault detection; testing in circuits and networks), 94C11. arXiv cs.AR, cs.LO. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Boolean derivative (difference) of f with respect to input x<sub>i</sub> is ∂f/∂x<sub>i</sub> = f\|<sub>x<sub>i</sub>=1</sub> ⊕ f\|<sub>x<sub>i</sub>=0</sub>, which equals 1 precisely on input assignments where toggling x<sub>i</sub> toggles the output.

**Problem.** An input vector x detects a stuck-at-0 fault on wire x<sub>i</sub> if and only if x<sub>i</sub> ∧ (∂f/∂x<sub>i</sub>)(x) = 1, and detects a stuck-at-1 fault if and only if (¬x<sub>i</sub>) ∧ (∂f/∂x<sub>i</sub>)(x) = 1.

**How the definition helps.** A stuck-at-0 fault changes the circuit's behavior on x exactly when the healthy wire carries 1 and flipping it to 0 alters f(x) (our own). By definition of XOR, f\|<sub>x<sub>i</sub>=1</sub> ≠ f\|<sub>x<sub>i</sub>=0</sub> is literally ∂f/∂x<sub>i</sub> = 1 (our own).

**Wikipedia:** [Boolean differential calculus](https://en.wikipedia.org/wiki/Boolean_differential_calculus), [Stuck-at fault](https://en.wikipedia.org/wiki/Stuck-at_fault). It says: “Boolean differential operators play a significant role in BDC. They allow the application of differentials as known from classical analysis to be extended to logical functions.”

**Sources:**

- F. F. Sellers Jr., M. Y. Hsiao and L. W. Bearnson, Analyzing Errors with the Boolean Difference, IEEE Trans. Computers C-17 (1968) 676–683

### Walsh–Hadamard expansion turns Boolean correlation into Parseval's identity

**Remember:** Expanding f: {−1,1}ⁿ → {−1,1} in orthonormal parity characters χ<sub>S</sub> makes ∑ f̂(S)² = 1 and Var(f) = ∑<sub>S≠∅</sub> f̂(S)².

*True by definition.* Rank \#2356. MSC 94D10 (Boolean functions), 42C10, 43A70. arXiv cs.CC, math.CO. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Encoding bits as {−1, 1}, the Walsh–Hadamard (Fourier) expansion writes f(x) = ∑<sub>S</sub> f̂(S) χ<sub>S</sub>(x) in the orthonormal parity characters χ<sub>S</sub>(x) = ∏<sub>i∈S</sub> x<sub>i</sub>, with f̂(S) = 𝔼\[f(x) χ<sub>S</sub>(x)\].

**Problem.** Every Boolean function f: {−1, 1}ⁿ → {−1, 1} obeys Parseval's identity ∑<sub>S</sub> f̂(S)² = 1, has variance ∑<sub>S≠∅</sub> f̂(S)², and correlates with parity χ<sub>S</sub> by exactly f̂(S).

**How the definition helps.** The 2ⁿ parity characters form an orthonormal basis of functions on {−1, 1}ⁿ under uniform expectation (our own). Orthonormality turns 𝔼\[f²\] = 1 directly into ∑<sub>S</sub> f̂(S)² = 1, and subtracting f̂(∅)² = 𝔼\[f\]² yields the variance formula (our own).

**Wikipedia:** [Analysis of Boolean functions](https://en.wikipedia.org/wiki/Analysis_of_Boolean_functions), [Hadamard transform](https://en.wikipedia.org/wiki/Hadamard_transform). It says: “This is the Hadamard transform of the function f, which is the Fourier transform in the group ℤ₂ⁿ. The coefficients f̂(S) are known as Fourier coefficients, and the entire sum is known as the Fourier expansion of f.”

**Sources:**

- R. O'Donnell, Analysis of Boolean Functions (2014)

### Algebraic normal form represents every Boolean function uniquely over 𝔽₂

**Remember:** Working in 𝔽₂\[x₁,…,xₙ\]/(x<sub>i</sub>² − x<sub>i</sub>) gives each Boolean function a unique multilinear XOR polynomial and degree.

*True by definition.* Rank \#5708. MSC 94D10 (Boolean functions), 06E30. arXiv math.CO, cs.CR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Algebraic normal form (Zhegalkin polynomial) writes a Boolean function on 𝔽₂ⁿ as an XOR sum of distinct squarefree products of variables, using the identities x² = x and x ⊕ x = 0.

**Problem.** Every n-variable Boolean function has a unique algebraic normal form, making algebraic degree well-defined and computable by Möbius inversion over 𝔽₂.

**How the definition helps.** There are 2ⁿ squarefree monomials, hence 2<sup>(2ⁿ)</sup> multilinear polynomials over 𝔽₂—the exact number of Boolean functions on 𝔽₂ⁿ (our own). Because every indicator function of a single input point expands into a product of x<sub>i</sub> and 1 ⊕ x<sub>i</sub>, evaluation is surjective, hence a bijection (our own).

**Wikipedia:** [Algebraic normal form](https://en.wikipedia.org/wiki/Algebraic_normal_form). It says: “Introduced by the Russian mathematician Ivan Ivanovich Zhegalkin in 1927, they are the polynomial ring over the integers modulo 2.”

**Sources:**

- I. I. Zhegalkin, On the Technique of Calculating Propositions in Symbolic Logic, Mat. Sbornik 34 (1927) 9–28

### α-cuts decompose every fuzzy set into nested crisp sets

**Remember:** Slicing a fuzzy membership μ into crisp sets A\_α = {x : μ(x) ≥ α} reconstructs μ(x) = sup {α : x ∈ A\_α}.

*True by definition.* Rank \#2343. MSC 94D05 (Fuzzy sets and logic (in connection with information, communication, or circuits theory)), 03E72, 47S40. arXiv math.LO, cs.LO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A fuzzy set A on a universe U is a membership function μ: U → \[0, 1\]. For each level α ∈ \[0, 1\], its α-cut is the ordinary crisp subset A\_α = {x ∈ U : μ(x) ≥ α}.

**Problem.** Decomposition theorem: every fuzzy set is uniquely determined by its nested family of α-cuts via μ(x) = sup {α ∈ \[0, 1\] : x ∈ A\_α}, allowing crisp set theorems to lift level by level.

**How the definition helps.** By definition, x ∈ A\_α holds precisely for α ≤ μ(x), so the supremum of levels α with x ∈ A\_α equals μ(x) immediately (our own). Moreover, (A ∩ B)\_α = A\_α ∩ B\_α and (A ∪ B)\_α = A\_α ∪ B\_α under min/max operations, transferring crisp identities directly (our own).

**Wikipedia:** [Fuzzy set](https://en.wikipedia.org/wiki/Fuzzy_set). It says: “A<sub>≥α</sub> = A\_α = {x ∈ U ∣ m(x) ≥ α} is called its α-cut (aka α-level set)”

**Sources:**

- L. A. Zadeh, Fuzzy Sets, Information and Control 8 (1965) 338–353

### T-norm axioms force minimum to be the unique largest fuzzy conjunction

**Remember:** Monotonicity and identity T(a, 1) = a give T(a, b) ≤ T(a, 1) = a and ≤ b, making min the largest t-norm.

*True by definition.* Rank \#9410. MSC 94D05 (Fuzzy sets and logic (in connection with information, communication, or circuits theory)), 03B52. arXiv math.LO, cs.LO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A triangular norm (t-norm) is a commutative, associative, coordinatewise nondecreasing binary operation T: \[0, 1\]² → \[0, 1\] with neutral element 1, i.e., T(a, 1) = a.

**Problem.** Every t-norm satisfies T(a, b) ≤ min(a, b) for all a, b ∈ \[0, 1\], so the Gödel minimum is the pointwise largest t-norm (and the drastic product is the pointwise smallest).

**How the definition helps.** Because b ≤ 1 and T is nondecreasing with identity 1, we get T(a, b) ≤ T(a, 1) = a, and symmetrically T(a, b) ≤ T(1, b) = b (our own). Combining both bounds gives T(a, b) ≤ min(a, b) in two steps, while min itself satisfies all four axioms (our own).

**Wikipedia:** [T-norm](https://en.wikipedia.org/wiki/T-norm). It says: “The drastic t-norm is the pointwise smallest t-norm and the minimum is the pointwise largest t-norm”

**Sources:**

- E. P. Klement, R. Mesiar and E. Pap, Triangular Norms (2000)

### Ciphertext indistinguishability makes semantic security provable

**Remember:** Testing a cipher with one two-message guessing game is equivalent to hiding every function of the plaintext.

*True by definition.* Rank \#3994. MSC 94A60 (Cryptography), 68P25. arXiv cs.CR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A public-key scheme is indistinguishable if no probabilistic polynomial-time adversary wins this game with probability more than negligibly different from one half. The adversary gets a fresh public key and chooses two equal-length messages. It then sees a fresh encryption of one of them, chosen by a fair coin, and guesses which one.

**Problem.** Semantic security, which says that a ciphertext reveals no partial information about its message beyond what prior information gives, is equivalent to indistinguishability. So a proof that the guessing game is hard for a scheme shows that the scheme hides all partial information.

**How the definition helps.** Which of two messages was encrypted is itself partial information, so semantic security gives indistinguishability (our own summary). Conversely, an adversary that learns more from a real ciphertext than from an encryption of a fixed message tells those two messages apart (our own summary). This is Goldwasser and Micali's equivalence theorem. One game is far easier to check against a real cipher than a condition over all functions of the message.

**Wikipedia:** [Semantic security](https://en.wikipedia.org/wiki/Semantic_security). It says: “This latter definition is more common than the original definition of semantic security because it better facilitates proving the security of practical cryptosystems.”

**Sources:**

- [S. Goldwasser and S. Micali, Probabilistic encryption, Journal of Computer and System Sciences 28 (1984) 270–299](https://doi.org/10.1016/0022-0000(84)90070-9)

### Zero knowledge with auxiliary input survives sequential composition

**Remember:** Quantifying over verifier auxiliary input folds prior transcripts into the input, closing ZK under sequence.

*True by definition. Confidence: medium.* Rank \#4115. MSC 94A60 (Cryptography), 68Q10. arXiv cs.CR, cs.CC. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A proof is zero knowledge with auxiliary input if each probabilistic polynomial-time verifier has an efficient simulator. The simulator gets the true statement and the verifier's auxiliary string, which is its prior knowledge. Its output must be computationally indistinguishable from the verifier's real view, for every true statement and auxiliary string.

**Problem.** If a proof is zero knowledge with auxiliary input, then running it polynomially many times in sequence is still zero knowledge.

**How the definition helps.** The verifier's state after earlier runs is just another auxiliary string, so each run can be simulated from the simulated record of the earlier runs (our own summary). Goldreich and Oren's sequential composition theorem turns this into a proof for polynomially many runs (our own attribution).

**Wikipedia:** [Zero-knowledge proof](https://en.wikipedia.org/wiki/Zero-knowledge_proof). It says: “The auxiliary string z in the definition plays the role of "prior knowledge" (including the random coins of V̂).”

**Sources:**

- [O. Goldreich and Y. Oren, Definitions and properties of zero-knowledge proof systems, Journal of Cryptology 7 (1994) 1–32](https://doi.org/10.1007/BF00195207)

### Moment-matched exponential families uniquely maximize entropy

**Remember:** Linear log-density log p\* turns H(p\*) − H(q) into D(q ‖ p\*) ≥ 0 for any q with the same moments.

*True by definition. Confidence: medium.* Rank \#6388. MSC 94A17 (Measures of information, entropy), 62B10, 62E10. arXiv cs.IT, math.ST. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Fix real functions f₁, …, fₙ, target means a₁, …, aₙ and a reference measure. The moment-matched exponential density p\*, taken with respect to the reference measure, is proportional to exp(λ₁f₁ + ⋯ + λₙfₙ). Its coefficients λⱼ are chosen so that p\* exists and each fⱼ has mean aⱼ under p\*.

**Problem.** Among densities with the target means and finite entropy, the moment-matched exponential density p\* uniquely maximizes entropy, provided its entropy is finite. Here entropy means the average of minus the log density.

**How the definition helps.** Since log p\* is a constant plus a combination of the fⱼ, every density q with the same means gives log p\* the same average (our own). Hence H(p\*) − H(q) = D(q‖p\*), the relative entropy of q from p\* (our own). Gibbs’ inequality makes this nonnegative, with equality only when q = p\* almost everywhere (our own).

**Wikipedia:** [Maximum entropy probability distribution](https://en.wikipedia.org/wiki/Maximum_entropy_probability_distribution). It says: “In the case of equality constraints, this theorem is proved with the calculus of variations and Lagrange multipliers.”

**Sources:** none listed.

### Holevo information bounds accessible classical data from quantum ensembles

**Remember:** Writing χ = S(∑ p<sub>i</sub> ρ<sub>i</sub>) − ∑ p<sub>i</sub> S(ρ<sub>i</sub>) as classical–quantum mutual info caps measurement info by data processing.

*Makes the theorem clean to state or prove.* Rank \#6216. MSC 94A40 (Channel models (including quantum) in information and communication theory), 81P45. arXiv quant-ph, cs.IT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For an ensemble η = {(p<sub>i</sub>, ρ<sub>i</sub>)} of quantum density matrices, the Holevo quantity is χ(η) = S(∑ p<sub>i</sub> ρ<sub>i</sub>) − ∑ p<sub>i</sub> S(ρ<sub>i</sub>), where S(ρ) = −Tr(ρ log ρ) is von Neumann entropy.

**Problem.** Holevo's bound: for any quantum measurement chosen by the receiver, the classical mutual information I(X; Y) between preparation X and outcome Y is at most χ(η), hence at most n bits per n qubits.

**How the definition helps.** Representing the preparation and quantum state as the classical–quantum state ∑ p<sub>i</sub> \|i⟩⟨i\| ⊗ ρ<sub>i</sub> makes its quantum mutual information equal to χ(η). Any measurement is a quantum channel on the second register, so quantum data processing (strong subadditivity) immediately gives I(X; Y) ≤ χ(η) (our own).

**Wikipedia:** [Holevo's theorem](https://en.wikipedia.org/wiki/Holevo%27s_theorem). It says: “The Holevo information is also equal to the quantum mutual information of the classical-quantum state corresponding to the ensemble: χ(η) = I(∑ p<sub>i</sub> \|i⟩⟨i\| ⊗ ρ<sub>i</sub>)”

**Sources:**

- A. S. Holevo, Bounds for the Quantity of Information Transmitted by a Quantum Communication Channel, Probl. Peredachi Inf. 9 (1973) 3–11

### Passing the next-bit test passes every efficient statistical test

**Remember:** Yao's hybrid chain swaps one bit at a time, turning any distinguisher into a next-bit predictor.

*True by definition.* Rank \#7524. MSC 94A60 (Cryptography), 68Q15. arXiv cs.CR, cs.CC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Take a family of distributions on bit strings whose length is polynomial in a security parameter n. A predictor gets a uniformly random prefix length i and the first i bits of a sampled string, and guesses bit i + 1. The family passes the next-bit test if every probabilistic polynomial-time predictor is right with probability at most negligibly above one half.

**Problem.** A family that passes the next-bit test also passes Yao's test. That is, no probabilistic polynomial-time algorithm can tell its strings from uniform strings, except with negligible advantage.

**How the definition helps.** Yao's hybrid argument interpolates between the family and uniform strings: hybrid i keeps the first i sampled bits and makes the rest uniform. A test that tells the two ends apart must tell some adjacent hybrids apart (our own summary). Adjacent hybrids differ in one bit, so the test becomes a next-bit predictor at a random prefix length, and loses at most a polynomial factor (our own summary).

**Wikipedia:** [Next-bit test](https://en.wikipedia.org/wiki/Next-bit_test). It says: “The next-bit test is a particular case of Yao's test for random sequences, and passing it is therefore a necessary condition for passing Yao's test. However, it has also been shown a sufficient condition by Yao.”

**Sources:**

- [A. C. Yao, Theory and application of trapdoor functions, FOCS 1982](https://doi.org/10.1109/SFCS.1982.45)

### Donsker–Varadhan supremum makes KL convex and lower semicontinuous

**Remember:** Expressing D(P‖Q) = sup<sub>g</sub> (∫g dP − log ∫eᵍ dQ) makes joint convexity and lower semicontinuity automatic.

*True by definition. Confidence: medium.* Rank \#6103. MSC 94A17 (Measures of information, entropy), 60F10. arXiv cs.IT, math.PR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** By the Donsker–Varadhan formula, relative entropy D(P‖Q) is the supremum of ∫g dP − log ∫eᵍ dQ over bounded measurable functions g.

**Problem.** Relative entropy is jointly convex in P and Q. On a complete separable metric space it is also lower semicontinuous under weak convergence: the value at the limit is at most the lower limit of the values.

**How the definition helps.** Each term in the supremum is linear in P and convex in Q, and continuous under weak convergence when g is continuous (our own). A supremum of jointly convex functions is jointly convex, and a supremum of continuous functions is lower semicontinuous (our own). On a complete separable metric space, bounded continuous g already give the full supremum (our own).

**Wikipedia:** [F-divergence](https://en.wikipedia.org/wiki/F-divergence), [Kullback–Leibler divergence](https://en.wikipedia.org/wiki/Kullback%E2%80%93Leibler_divergence). It says: “D<sub>KL</sub>(P; Q) = sup<sub>g</sub> E<sub>P</sub>\[g(X)\] − ln E<sub>Q</sub>\[e<sup>g(X)</sup>\].”

**Paper or page:** [Large Deviations and Information theory for Sub-Critical SINR Randon Network Models](https://arxiv.org/abs/2104.03443v2). It says: “The function Iᵦ(φ) is convex and lower semi-continuous on the space ℳ(𝒲 × 𝒲).”

**Sources:**

- [M. D. Donsker and S. R. S. Varadhan, Asymptotic evaluation of certain Markov process expectations for large time IV, Communications on Pure and Applied Mathematics 36 (1983) 183–212](https://doi.org/10.1002/cpa.3160360204)

### Test channels make the rate–distortion function convex

**Remember:** Minimizing I(X;X̂) over test channels with mean distortion ≤ D makes R(D) convex by mixing channels.

*Makes the theorem clean to state or prove.* Rank \#4630. MSC 94A34 (Rate-distortion theory in information and communication theory). arXiv math.IT, cs.IT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Fix a source distribution and a distortion cost for each pair of source symbol and reproduction. A test channel gives each source symbol a probability distribution on reproductions. The rate–distortion function at D is the least mutual information between source and reproduction over test channels with mean distortion at most D.

**Problem.** For a finite source and a finite reproduction alphabet, the rate–distortion function is convex on its feasible distortion range.

**How the definition helps.** Mix optimal test channels for D₁ and D₂ with weights t and 1 − t. Mean distortion is linear in the test channel, so the mix has mean distortion at most tD₁ + (1 − t)D₂. Mutual information is convex in the channel for a fixed source distribution, so the mix has at most the mixed mutual information (our own proof).

**Wikipedia:** [Rate–distortion theory](https://en.wikipedia.org/wiki/Rate%E2%80%93distortion_theory). It says: “monotonically decreasing convex (U) function and thus the shape for the function in the examples is typical”

**Sources:** none listed.

### The perspective integrand makes all f-divergences jointly convex

**Remember:** Integrating the perspective q·f(p/q) of convex f makes every f-divergence jointly convex pointwise.

*True by definition.* Rank \#6582. MSC 94A17 (Measures of information, entropy), 62B10. arXiv cs.IT, math.ST. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a convex f on the positive reals with f(1) = 0, the f-divergence of densities p and q integrates q·f(p/q). Where exactly one density vanishes it uses the one-sided limit, and where both vanish it uses zero.

**Problem.** Mix two pairs (P₁, Q₁) and (P₂, Q₂) using the same weight λ between 0 and 1 for the first pair. The divergence of the mixed pair is at most λD(P₁‖Q₁) + (1 − λ)D(P₂‖Q₂).

**How the definition helps.** Mixing the two pairs mixes p and q at every point, and the integrand (p, q) ↦ q·f(p/q) is jointly convex (our own). So the inequality holds at every point and survives integration. The integrand is jointly convex because, where both densities are positive, the mixed ratio is an average of the two ratios (our own). The weights are the shares of the mixed denominator, so convexity of f gives the inequality (our own).

**Wikipedia:** [F-divergence](https://en.wikipedia.org/wiki/F-divergence). It says: “This follows from the convexity of the mapping (p,q) ↦ q f(p/q) on ℝ₊².”

**Sources:** none listed.

### Polar channel splitting preserves total symmetric capacity

**Remember:** Combining U₁ ⊕ U₂ and U₂ while revealing U₁ to the second bit makes the two polar capacities sum to 2I.

*True by definition. Confidence: medium.* Rank \#7419. MSC 94A24 (Coding theorems (Shannon theory)), 94A40. arXiv cs.IT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For independent fair bits U₁ and U₂, send U₁ + U₂ modulo two and U₂ through two uses of a channel. The first new channel sees both outputs and must find U₁; the second sees both outputs and U₁, and must find U₂. Symmetric capacity is the mutual information between a fair input bit and the output.

**Problem.** For a binary-input memoryless channel, the two new channels have total symmetric capacity twice that of the original channel.

**How the definition helps.** With U₁ revealed, the two capacities are the two terms of the chain rule, so they sum to the information both outputs give about (U₁, U₂) (our own proof). The transform is invertible, so the channel inputs are independent fair bits, and this total is twice the original capacity.

**Wikipedia:** [Polar code (coding theory)](https://en.wikipedia.org/wiki/Polar_code_%28coding_theory%29). It says: “The code construction is based on a multiple recursive concatenation of a short kernel code which transforms the physical channel into virtual outer channels. When the number of recursions becomes large, the virtual channels tend to either have high reliability or low reliability (in other words, they polarize or become sparse).”

**Sources:**

- [Erdal Arıkan, Channel Polarization (2009)](https://doi.org/10.1109/TIT.2009.2021379)

### Random binning lets distributed encoders reach conditional entropy rates

**Remember:** Hashing xⁿ randomly into 2<sup>(nR)</sup> bins lets a joint decoder recover X from Y whenever R &gt; H(X ∣ Y).

*Makes the theorem clean to state or prove.* Rank \#10872. MSC 94A29 (Source coding), 94A24. arXiv cs.IT, math.IT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Random binning independently assigns each length-n source sequence xⁿ to a uniform index in {1, …, 2<sup>(nR)</sup>}; the encoder sends only the bin index without seeing the correlated side information Yⁿ.

**Problem.** Slepian–Wolf theorem: two separate encoders with a joint decoder compress correlated i.i.d. sources (X, Y) losslessly whenever R<sub>X</sub> ≥ H(X ∣ Y), R<sub>Y</sub> ≥ H(Y ∣ X), and R<sub>X</sub> + R<sub>Y</sub> ≥ H(X, Y).

**How the definition helps.** Given side information Yⁿ, only about 2<sup>(n H(X∣Y))</sup> sequences xⁿ are jointly typical with Yⁿ (our own). Each false typical candidate lands in the true bin with probability 2<sup>(−nR)</sup>, so the union bound sends decoding error to zero whenever R &gt; H(X ∣ Y) (our own).

**Wikipedia:** [Slepian–Wolf coding](https://en.wikipedia.org/wiki/Slepian%E2%80%93Wolf_coding). It says: “A special case of distributed coding is compression with decoder side information, where source Y is available at the decoder side but not accessible at the encoder side.”

**Sources:**

- D. Slepian and J. K. Wolf, Noiseless Coding of Correlated Information Sources, IEEE Trans. Inf. Theory 19 (1973) 471–480

### Auxiliary reverse channels make Blahut–Arimoto converge to capacity

**Remember:** Lifting capacity to a double max over input and reverse laws makes alternating updates converge to capacity.

*Makes the theorem clean to state or prove.* Rank \#9985. MSC 94A15 (Information theory (general)), 94A24, 94A34. arXiv cs.IT, math.IT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Blahut–Arimoto formulation rewrites channel mutual information as the supremum over auxiliary reverse conditional distributions q(x ∣ y) of ∑ p(x) W(y ∣ x) log(q(x ∣ y)/p(x)), and applies the dual lifting to rate–distortion.

**Problem.** Alternately maximizing this jointly concave functional over p and q produces explicit closed-form updates that monotonically converge to the exact channel capacity (and rate–distortion curve).

**How the definition helps.** Introducing the auxiliary reverse channel q(x ∣ y) decouples the denominator inside the logarithm so holding either distribution fixed gives an exact analytic maximizer via Gibbs's inequality (our own). Joint concavity in (p, q) then turns alternating maximization into globally convergent coordinate ascent.

**Wikipedia:** [Blahut–Arimoto algorithm](https://en.wikipedia.org/wiki/Blahut%E2%80%93Arimoto_algorithm). It says: “They are iterative algorithms that eventually converge to one of the maxima of the optimization problem that is associated with these information theoretic concepts.”

**Sources:**

- R. E. Blahut, Computation of Channel Capacity and Rate-Distortion Functions, IEEE Trans. Inf. Theory 18 (1972) 460–473
- S. Arimoto, An Algorithm for Computing the Capacity of Arbitrary Discrete Memoryless Channels, IEEE Trans. Inf. Theory 18 (1972) 14–20

### Negligible probabilities stay negligible under polynomial repeats

**Remember:** Decaying faster than every 1/p(n) is closed under multiplying by polynomials, surviving repeated attacks.

*True by definition.* Rank \#7053. MSC 94A60 (Cryptography), 68Q15. arXiv cs.CR, cs.CC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A function μ on the natural numbers is negligible if it eventually falls below one over every positive polynomial. That is, for each positive polynomial p, \|μ(n)\| &lt; 1/p(n) for all large n.

**Problem.** If μ is negligible and p is a positive polynomial, then p(n)μ(n) is negligible. So an attack repeated polynomially many times still succeeds only with negligible probability.

**How the definition helps.** To get below 1/q(n), apply the definition to the positive polynomial pq, so that \|p(n)μ(n)\| &lt; 1/q(n) for large n (our own proof). By the union bound, p(n) attempts that each succeed with probability at most μ(n) succeed together with probability at most p(n)μ(n).

**Wikipedia:** [Negligible function](https://en.wikipedia.org/wiki/Negligible_function). It says: “if an attack succeeds in violating a security condition only with negligible probability, and the attack is repeated a polynomial number of times, the success probability of the overall attack still remains negligible.”

**Sources:**

- [O. Goldreich, Foundations of Cryptography, Volume 1: Basic Tools, Cambridge University Press (2001)](https://doi.org/10.1017/CBO9780511546891)

### Pseudorandom functions yield unforgeable message authentication codes

**Remember:** Oracle indistinguishability from a random function makes any tag forger a distinguisher in one step.

*True by definition. Confidence: medium.* Rank \#8375. MSC 94A62 (Authentication, digital signatures and secret sharing), 94A60. arXiv cs.CR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A pseudorandom function family is a family of efficiently computable keyed functions, with common finite input and output sets at each security parameter. An oracle test is a probabilistic polynomial-time algorithm that queries a function at inputs of its choice. No oracle test can tell a function with a uniform key from a uniformly random function, except with negligible advantage.

**Problem.** Tag each message with the value of a secretly keyed pseudorandom function, whose output set is so large that one over its size is negligible. Then no efficient attacker who may request tags of chosen messages produces a valid tag for a new message, except with negligible probability.

**How the definition helps.** A forger becomes an oracle test: answer its tag requests with the oracle, then check its tag on the fresh message. Against a random function that fresh tag is uniform and independent, so the test passes with probability one over the number of tags. Pseudorandomness changes this by at most a negligible amount (our own reduction).

**Wikipedia:** [Pseudorandom function family](https://en.wikipedia.org/wiki/Pseudorandom_function_family). It says: “Constructing deterministic, memoryless authentication schemes”

**Sources:**

- [Oded Goldreich, Shafi Goldwasser and Silvio Micali, On the Cryptographic Applications of Random Functions (1985)](https://doi.org/10.1007/3-540-39568-7_22)
- [Oded Goldreich, Shafi Goldwasser and Silvio Micali, How to Construct Random Functions (1986)](https://doi.org/10.1145/6490.6503)

### Slepian prolate functions doubly diagonalize time- and band-limiting

**Remember:** Eigenfunctions of time-and-band limiting are doubly orthogonal and reveal the 2WT Shannon degrees-of-freedom law.

*True by definition.* Rank \#11249. MSC 94A11 (Application of orthogonal and other special functions), 94A12. arXiv math.CA, cs.IT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Prolate spheroidal wave functions (and discrete Slepian sequences) are the eigenfunctions of the positive-definite operator composing time-limiting to \[−T, T\] with band-limiting to \[−W, W\].

**Problem.** The leading Slepian eigenfunction maximizes energy concentration in both time and frequency, and roughly 2WT eigenvalues cluster near 1 before plunging to 0, fixing the effective dimension of time- and band-limited signals.

**How the definition helps.** Defining the basis as eigenfunctions of the symmetric concentration operator immediately makes the basis orthogonal both on all of ℝ and on \[−T, T\], with each eigenvalue equal to the in-band energy fraction (our own). The sharp transition at index 2WT follows from the trace and Hilbert–Schmidt norm of the kernel.

**Wikipedia:** [Spectral concentration problem](https://en.wikipedia.org/wiki/Spectral_concentration_problem), [Prolate spheroidal wave function](https://en.wikipedia.org/wiki/Prolate_spheroidal_wave_function). It says: “The largest eigenvalue of the above equation corresponds to the largest possible spectral concentration; the corresponding eigenvector is the required optimal sequence wt.”

**Sources:**

- D. Slepian and H. O. Pollak, Prolate Spheroidal Wave Functions, Fourier Analysis and Uncertainty I, Bell System Technical Journal 40 (1961) 43–63
- H. J. Landau and H. O. Pollak, Prolate Spheroidal Wave Functions, Fourier Analysis and Uncertainty III, Bell System Technical Journal 41 (1962) 1295–1336

### Tree factorization turns best distribution matching into a max spanning tree

**Remember:** Factoring a joint law along a rooted tree reduces KL divergence to a constant minus total edge mutual information.

*Makes the theorem clean to state or prove.* Rank \#11377. MSC 94A16 (Informational aspects of data analysis and big data), 94A17. arXiv math.IT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A tree model for a joint law of several variables uses a rooted tree whose vertices are the variables. It multiplies the root probability by one conditional probability per child, given its parent. Its log probability is therefore a sum with one term for the root and one term per edge.

**Problem.** For a finite joint law, a tree of maximum total pairwise mutual information minimizes relative entropy from the original law to the model. The model uses the original root and conditional probabilities.

**How the definition helps.** For a fixed tree, relative entropy splits term by term, and nonnegativity of relative entropy makes each term smallest with the original probabilities (our own). The minimum is then a constant minus the total mutual information on the tree edges, so the maximum-weight tree wins.

**Wikipedia:** [Chow–Liu tree](https://en.wikipedia.org/wiki/Chow%E2%80%93Liu_tree). It says: “only the sum of the pairwise mutual informations”

**Sources:**

- [C. K. Chow and C. N. Liu, Approximating Discrete Probability Distributions with Dependence Trees (1968)](https://doi.org/10.1109/TIT.1968.1054142)

### The information bottleneck turns feature compression into rate–distortion

**Remember:** Minimizing I(X; T) − β I(T; Y) casts lossy feature extraction as rate–distortion with KL distortion.

*Makes the theorem clean to state or prove.* Rank \#7274. MSC 94A16 (Informational aspects of data analysis and big data), 94A34, 94A17. arXiv cs.IT, cs.LG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given jointly distributed variables (X, Y), the information bottleneck defines an optimal compressed representation T of X as a stochastic encoder p(t ∣ x) minimizing I(X; T) − β I(T; Y) for a trade-off parameter β &gt; 0.

**Problem.** Stationary encoders satisfy self-consistent Boltzmann equations with distortion measured by KL(p(y ∣ x) ∥ p(y ∣ t)), generalizing minimal sufficient statistics to arbitrary non-exponential distributions.

**How the definition helps.** Penalizing compression rate I(X; T) against preserved relevance I(T; Y) converts unsupervised summarization into a variational problem whose Euler–Lagrange equations reduce to iterated KL projections (our own). Sending β → ∞ recovers minimal sufficient statistics while finite β traces the optimal rate–relevance frontier.

**Wikipedia:** [Information bottleneck method](https://en.wikipedia.org/wiki/Information_bottleneck_method). It says: “The information bottleneck can also be viewed as a rate distortion problem, with a distortion function that measures how well Y is predicted from a compressed representation T compared to its direct prediction from X.”

**Sources:**

- N. Tishby, F. C. Pereira and W. Bialek, The Information Bottleneck Method, Proc. 37th Allerton Conf. (1999) 368–377

### Hard-core bits turn one-way permutations into pseudorandom generators

**Remember:** If (f(X), b(X)) fools tests against (f(X), B) and f permutes uniform X, then x ↦ (f(x), b(x)) stretches seeds.

*True by definition. Confidence: medium.* Rank \#9009. MSC 94A60 (Cryptography), 68P25. arXiv cs.CR, cs.CC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let f be a function on n-bit strings, X a uniform n-bit string and B an independent fair bit. An efficiently computable bit b(x) is hard-core for f if no probabilistic polynomial-time test tells (f(X), b(X)) from (f(X), B) with non-negligible advantage. A pseudorandom generator is an efficient map to longer strings whose output on a uniform seed no such test tells from a uniform string.

**Problem.** Let f be a one-way permutation of the n-bit strings, easy to compute and hard to invert, with hard-core bit b. Then x ↦ (f(x), b(x)) is a pseudorandom generator that stretches by one bit.

**How the definition helps.** A permutation sends uniform X to uniform f(X), so (f(X), B) is a uniform string of n + 1 bits. The hard-core definition says exactly that the generator output (f(X), b(X)) cannot be told from it (our own proof).

**Wikipedia:** [Hard-core predicate](https://en.wikipedia.org/wiki/Hard-core_predicate). It says: “Hard-core predicates give a way to construct a pseudorandom generator from any one-way permutation.”

**Sources:** none listed.

### Collision resistance reduces hash-and-sign security to short messages

**Remember:** Making collisions H(a) = H(b) unfindable splits any hash-and-sign forgery into a base forgery or hash collision.

*True by definition.* Rank \#6878. MSC 94A60 (Cryptography), 94A62. arXiv cs.CR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A keyed hash family is collision resistant if no probabilistic polynomial-time algorithm finds distinct inputs a ≠ b with H(a) = H(b) except with negligible probability.

**Problem.** Extending a secure fixed-length digital signature scheme to arbitrary-length messages via hash-and-sign preserves existential unforgeability under chosen-message attack.

**How the definition helps.** Suppose an attacker forges a signature on a fresh message m\*. Either H(m\*) equals H(m<sub>i</sub>) for some queried message m<sub>i</sub> ≠ m\*, yielding a direct hash collision, or H(m\*) is fresh, yielding a forgery on the underlying short-message signature scheme (our own).

**Wikipedia:** [Collision resistance](https://en.wikipedia.org/wiki/Collision_resistance). It says: “A hash function H is collision-resistant if it is hard to find two inputs that hash to the same output; that is, two inputs a and b where a ≠ b but H(a) = H(b).”

**Sources:**

- I. B. Damgård, Collision Free Hash Functions and Public Key Signature Schemes, EUROCRYPT 1987

### Entropy power turns independent convolution into superadditivity

**Remember:** Matching X's entropy to an isotropic Gaussian variance N(X) makes the entropy power inequality N(X+Y) ≥ N(X)+N(Y).

*Makes the theorem clean to state or prove.* Rank \#12050. MSC 94A17 (Measures of information, entropy). arXiv math.IT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a random vector X in ℝⁿ with finite differential entropy h(X), its entropy power N(X) = (1/(2πe)) e<sup>(2h(X)/n)</sup> is the per-coordinate variance of an isotropic Gaussian with the same entropy.

**Problem.** For independent random vectors X and Y in ℝⁿ with densities, the entropy power inequality states N(X + Y) ≥ N(X) + N(Y), with equality for Gaussians with proportional covariances.

**How the definition helps.** Passing from differential entropy h(X) to its exponential Gaussian-variance scale N(X) turns the nonlinear effect of convolution into simple superadditivity (our own). For Gaussians with covariances K and cK, N = (det K)<sup>(1/n)</sup> scales linearly, so equality is immediate; the general inequality rests on de Bruijn's identity and Fisher information (our own).

**Wikipedia:** [Entropy power inequality](https://en.wikipedia.org/wiki/Entropy_power_inequality). It says: “It shows that the entropy power of suitably well-behaved random variables is a superadditive function.”

**Sources:** none listed.

### Conditional entropies converge monotonically to the entropy rate

**Remember:** Stationarity and conditioning make H(X<sub>n</sub> ∣ X<sub>1</sub>,…,X<sub>n−1</sub>) nonincreasing, fixing the entropy rate.

*True by definition.* Rank \#4344. MSC 94A17 (Measures of information, entropy), 60G10. arXiv cs.IT, math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a finite-valued process X₁, X₂, …, let hₙ = H(Xₙ ∣ X₁, …, Xₙ₋₁) be the entropy of Xₙ given all earlier symbols. The entropy rate of the process is the limit of hₙ, if the limit exists.

**Problem.** For a stationary process on a finite set of symbols, the conditional entropies hₙ never increase, so the entropy rate exists. The joint entropy per symbol tends to the entropy rate.

**How the definition helps.** Extra conditioning cannot raise entropy, so stationarity gives hₙ₊₁ ≤ H(Xₙ₊₁ ∣ X₂, …, Xₙ) = hₙ, and hₙ ≥ 0 makes the sequence converge (our own). By the chain rule, H(X₁, …, Xₙ)/n is the average of h₁, …, hₙ, so it has the same limit (our own).

**Wikipedia:** [Entropy rate](https://en.wikipedia.org/wiki/Entropy_rate). It says: “For strongly stationary stochastic processes, the entropy rate equals the limit of that sequence”

**Sources:** none listed.

### Zero-error codes as independent sets in strong powers have a limit rate

**Remember:** Confusable words form the strong power Gⁿ, so α(G<sup>(a+b)</sup>) ≥ α(Gᵃ)α(Gᵇ) makes zero-error rate converge.

*True by definition. Confidence: medium.* Rank \#11124. MSC 94A24 (Coding theorems (Shannon theory)), 05C69. arXiv cs.IT, math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The confusability graph G of a channel joins two inputs when they can produce a common output. Its nth strong power Gⁿ joins two distinct words of length n when every position holds equal or joined symbols. A zero-error code of length n is an independent set of Gⁿ, a set with no joined pair.

**Problem.** For a memoryless channel with finite input and output sets, the zero-error rate (1/n) log α(Gⁿ) converges as n grows. Here α(Gⁿ) is the largest size of a zero-error code of length n.

**How the definition helps.** Putting any word of one zero-error code before any word of another gives a zero-error code of the summed length. So α(Gᵃ⁺ᵇ) ≥ α(Gᵃ)α(Gᵇ), and Fekete's lemma makes (1/n) log α(Gⁿ) converge to its supremum (our own argument). The rates are bounded by the log of the number of inputs.

**Wikipedia:** [Shannon capacity of a graph](https://en.wikipedia.org/wiki/Shannon_capacity_of_a_graph). It says: “the graph representing the length-two codewords and their confusable pairs is G ⊠ G”

**Sources:**

- [Claude E. Shannon, The Zero Error Capacity of a Noisy Channel (1956)](https://doi.org/10.1109/TIT.1956.1056798)

### Witness indistinguishability survives parallel repetition

**Remember:** Requiring only indistinguishable witnesses instead of simulation lets a hybrid proof survive parallel runs.

*True by definition.* Rank \#12418. MSC 94A60 (Cryptography), 68Q10. arXiv cs.CR, cs.CC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A witness for a true statement is a string that lets the prover prove it. A proof is witness indistinguishable if the verifier's view is computationally indistinguishable whichever of two valid witnesses the prover uses. This must hold for every efficient verifier, every true statement and every auxiliary input, a string the verifier holds beforehand.

**Problem.** Witness indistinguishability survives polynomially many parallel repetitions with independent prover randomness. Zero knowledge, which asks that the verifier's view can be simulated without the prover, does not always survive parallel repetition.

**How the definition helps.** Change the witness in one parallel copy at a time. A verifier that holds both witnesses as auxiliary input can run the other copies itself. So a non-negligible overall gap would distinguish one copy (our own summary of Feige and Shamir). Zero knowledge has no such hybrid, and Goldreich and Krawczyk give a protocol whose parallel repetition is not zero knowledge (our own attribution).

**Wikipedia:** [Witness-indistinguishable proof](https://en.wikipedia.org/wiki/Witness-indistinguishable_proof). It says: “Unlike zero-knowledge proofs, they remain secure when multiple proofs are being performed in parallel.”

**Sources:**

- [U. Feige and A. Shamir, Witness indistinguishable and witness hiding protocols, STOC 1990](https://doi.org/10.1145/100216.100272)

### Rényi entropy as log-moment chord slope decreases with order

**Remember:** Writing H<sub>1+t</sub> = −F(t)/t for convex F(t) = log 𝔼\[p(X)ᵗ\] makes monotonicity in order a chord slope.

*True by definition. Confidence: medium.* Rank \#11274. MSC 94A17 (Measures of information, entropy). arXiv cs.IT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For X drawn from a finite probability vector p, let F(t) = log 𝔼\[p(X)ᵗ\], so that F(0) = 0. For t ≥ −1 and t ≠ 0, the Rényi entropy of order 1 + t is −F(t)/t. At order one it is −F′(0), the Shannon entropy.

**Problem.** Rényi entropy does not increase as its order α ≥ 0 grows, with Shannon entropy at order one.

**How the definition helps.** Since F(0) = 0, the quotient F(t)/t is the slope of the chord of F from 0 to t. Hölder’s inequality makes F convex, so these slopes increase with t and their negatives decrease (our own proof). The slope F′(0) lies between the chord slopes for negative and positive t, so Shannon entropy fits at order one (our own).

**nLab:** [Rényi entropy](https://ncatlab.org/nlab/show/R%C3%A9nyi+entropy). It says: “The Rényi entropy is an anti-monotone function in the order-parameter α”

**Sources:** none listed.

### Unital quantum channels cannot decrease von Neumann entropy

**Remember:** Fixing the maximally mixed state lets quantum data processing force von Neumann entropy never to drop.

*Rules out counterexamples.* Rank \#11711. MSC 94A40 (Channel models (including quantum) in information and communication theory), 94A17. arXiv cs.IT, quant-ph. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A density matrix is a positive semidefinite n-by-n matrix of trace one. A quantum channel is a linear map that sends density matrices to density matrices, even when tensored with the identity on any auxiliary system. It is unital if it fixes the maximally mixed state, the density matrix whose eigenvalues are all equal.

**Problem.** A finite-dimensional unital quantum channel cannot decrease the Shannon entropy of the eigenvalues of a density matrix.

**How the definition helps.** The entropy of the eigenvalues equals log of the dimension minus the relative entropy from the state to the maximally mixed state. Lindblad's inequality says a channel cannot increase relative entropy, and a unital channel keeps the maximally mixed state fixed, so entropy cannot decrease (our own derivation). Unitality excludes a channel that resets every input to one pure state (our own).

**nLab:** [unital quantum channel](https://ncatlab.org/nlab/show/unital+quantum+channel). It says: “is called unital if it preserves the maximally mixed quantum state.”

**Sources:**

- [Göran Lindblad, Completely positive maps and entropy inequalities (1975)](https://doi.org/10.1007/BF01609396)

### Causal conditioning splits feedback mutual information

**Remember:** Conditioning only on past outputs splits mutual information into forward plus delayed reverse directed info.

*True by definition.* Rank \#13049. MSC 94A17 (Measures of information, entropy), 94A24. arXiv math.IT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Forward directed information adds, over times i, what the inputs through time i tell about Yᵢ beyond past outputs: I(Xⁱ; Yᵢ ∣ Yⁱ⁻¹). Delayed reverse information adds what past outputs tell about Xᵢ beyond past inputs: I(Yⁱ⁻¹; Xᵢ ∣ Xⁱ⁻¹). Here Xⁱ is the history through time i, empty at time zero.

**Problem.** For equal-length streams of finite-valued symbols, forward information plus delayed reverse information equals their mutual information, the average uncertainty either stream removes about the other.

**How the definition helps.** Both sums come from one entropy chain rule in the interleaved order X₁, Y₁, X₂, Y₂, … (our own proof). Subtract that joint entropy from the sum of the two stream entropies, and group the terms by the predicted symbol.

**Wikipedia:** [Directed information](https://en.wikipedia.org/wiki/Directed_information). It says: “except one conditions on "past" and "present" symbols yⁱ rather than all symbols yⁿ.”

**Sources:** none listed.

### Weight enumerator Fourier transform counts dual codewords

**Remember:** Encoding weights as a polynomial in x and y turns MacWilliams duality into substituting (x+y, x−y).

*Makes the theorem clean to state or prove.* Rank \#6656. MSC 94B05 (Linear codes (general theory)). arXiv math.IT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The weight enumerator of a binary code is a polynomial in x and y, the sum of one monomial for each word of the code. The monomial of a word has a factor x for each zero bit and a factor y for each one bit.

**Problem.** For a binary linear code C, substitute x + y for x and x − y for y in its weight enumerator, then divide by \|C\|. The result is the weight enumerator of the dual code, the set of words orthogonal to every word of C.

**How the definition helps.** Each monomial is a product of one-bit factors, so a sum of monomials over all binary words factors bit by bit. Average the sign (−1)<sup>(u·v)</sup> over u in C: the average is one when v is in the dual and zero otherwise. Weight each v by its monomial and sum over v first, for fixed u. The sum factors into x + y where u has a zero and x − y where u has a one (our own proof).

**Wikipedia:** [Enumerator polynomial](https://en.wikipedia.org/wiki/Enumerator_polynomial). It says: “W(C⊥;x,y) = (1/\|C\|) W(C;y−x,y+x).”

**Paper or page:** [Steiner systems S(2,4,2ᵐ) supported by a family of extended cyclic codes](https://arxiv.org/abs/1904.02310v2). It says: “A<sup>\\perp</sup> (z)=q<sup>-\\kappa </sup>\\Big(1+(q-1)z\\Big)<sup>vA\\Big</sup>(\\frac{1-z}{1+(q-1)z}\\Big).”

**Sources:**

- [Jessie MacWilliams, A Theorem on the Distribution of Weights in a Systematic Code (1963)](https://doi.org/10.1002/j.1538-7305.1963.tb04003.x)

### Unique-neighbor expanders make greedy bit-flipping decode in linear time

**Remember:** Bipartite expansion gives every small error set unique-neighbor checks, so greedy bit-flipping decodes in O(n).

*True by definition.* Rank \#9553. MSC 94B25 (Combinatorial codes), 94B35, 94B05. arXiv cs.IT, cs.CC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An expander code is a binary linear block code whose parity-check matrix is the adjacency matrix of a (γ, (1 − ε)c)-bipartite expander where every small left set S of size ≤ γn has more than (1 − ε)c\|S\| check neighbors.

**Problem.** For ε &lt; ¼, expander codes achieve constant positive rate and linear minimum distance, and flipping any bit with more unsatisfied than satisfied parity checks corrects a constant fraction of errors in O(n) time.

**How the definition helps.** If a small nonzero set S had no unique neighbor check, every neighbor would receive at least two edges from S, violating the expansion lower bound (our own). For ε &lt; ¼, unique-neighbor counting guarantees some corrupted bit touches more unsatisfied checks than satisfied ones, strictly shrinking the unsatisfied check count every flip.

**Wikipedia:** [Expander code](https://en.wikipedia.org/wiki/Expander_code). It says: “Note that if a T⊂L has at least 1 unique neighbour, i.e. \|U(T)\|&gt;0, then the corresponding word c corresponding to T cannot be a code word, as it will not multiply to the all zeros vector by the parity check matrix.”

**Sources:**

- M. Sipser and D. A. Spielman, Expander Codes, IEEE Trans. Inf. Theory 42 (1996) 1710–1722

### Dual-containing classical codes decouple quantum bit-flip and phase-flip errors

**Remember:** Nesting classical codes C₂ ⊂ C₁ lets CSS coset states fix bit flips via C₁ and phase flips via C₂⊥ after Hadamard.

*True by definition.* Rank \#7711. MSC 94B60 (Other types of codes), 81P70. arXiv quant-ph, cs.IT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Given classical binary linear codes C₂ ⊂ C₁, the Calderbank–Shor–Steane code CSS(C₁, C₂) is spanned by uniform coset superpositions \|x + C₂⟩ for x ∈ C₁, encoding dim(C₁) − dim(C₂) qubits into n qubits.

**Problem.** If C₁ and C₂⊥ both have minimum distance at least 2t + 1, then CSS(C₁, C₂) corrects arbitrary quantum errors on up to t qubits using separate classical decoders for bit flips and phase flips.

**How the definition helps.** Because the basis states are superpositions over C₂ inside C₁, measuring C₁'s parity checks detects bit flips without collapsing encoded superpositions (our own). Applying bitwise Hadamard transforms sends coset superpositions of C₂ into words of C₂⊥, turning phase flips into classical bit flips detected by C₂⊥'s checks (our own).

**Wikipedia:** [CSS code](https://en.wikipedia.org/wiki/CSS_code). It says: “Let C₁ and C₂ be two (classical) \[n, k₁\] and \[n, k₂\] linear codes such that C₂ ⊂ C₁ and C₁, C₂⊥ both have minimal distance ≥ 2t + 1, where C₂⊥ is the dual code to C₂.”

**Sources:**

- A. R. Calderbank and P. W. Shor, Good Quantum Error-Correcting Codes Exist, Phys. Rev. A 54 (1996) 1098–1105
- A. M. Steane, Error Correcting Codes in Quantum Theory, Phys. Rev. Lett. 77 (1996) 793–797

### Code concatenation multiplies distances with polynomial-time decoding

**Remember:** Encoding outer 𝔽<sub>q<sup>k</sup></sub> symbols with an inner \[n, k, d\] code gives distance ≥ dD and polynomial-time decoding.

*True by definition.* Rank \#8041. MSC 94B35 (Decoding), 94B65, 94B05. arXiv cs.IT, cs.CC. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The concatenation C<sub>out</sub> ∘ C<sub>in</sub> of an outer \[N, K, D\] code over 𝔽<sub>q<sup>k</sup></sub> with an inner \[n, k, d\] code over 𝔽<sub>q</sub> encodes each outer codeword symbol into an inner codeword, yielding an \[nN, kK\] code over 𝔽<sub>q</sub>.

**Problem.** Concatenation multiplies minimum distances to at least d·D and achieves exponentially decaying error probability at all rates below capacity with polynomial-time decoding complexity.

**How the definition helps.** Any nonzero outer codeword has at least D nonzero symbols, each mapping to an inner codeword of weight at least d, so the concatenated weight is at least dD (our own). Keeping the inner block length logarithmic lets brute-force optimal inner decoding run in polynomial time before algebraic outer decoding finishes the job.

**Wikipedia:** [Concatenated error correction code](https://en.wikipedia.org/wiki/Concatenated_error_correction_code). It says: “In his doctoral thesis, Dave Forney showed that concatenated codes could be used to achieve exponentially decreasing error probabilities at all data rates less than capacity, with decoding complexity that increases only polynomially with the code block length.”

**Sources:**

- G. D. Forney Jr., Concatenated Codes, MIT Press (1966)

### The error exponent captures exponential error decay below capacity

**Remember:** Defining E(R) = lim −(1/n) ln P<sub>e</sub> turns random coding into a positive exponential error decay rate for R &lt; C.

*Makes the theorem clean to state or prove.* Rank \#8272. MSC 94B70 (Error probability in coding theory), 94A24. arXiv cs.IT, math.IT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The channel error exponent (reliability function) E(R) of a family of rate-R block codes is the asymptotic exponential decay rate lim<sub>n→∞</sub> −(1/n) ln P<sub>e</sub>(n, R) of the optimal decoding error probability.

**Problem.** For any discrete memoryless channel and every rate R below capacity C, Gallager's random-coding exponent E<sub>r</sub>(R) is strictly positive, proving decoding error decays exponentially as e<sup>−n E<sub>r</sub>(R)</sup>.

**How the definition helps.** Measuring error on the logarithmic per-symbol scale turns products over n memoryless channel uses into additive single-letter exponents (our own). Applying the tilted union bound with exponent ρ ∈ \[0, 1\] then maximizes E<sub>0</sub>(ρ, p) − ρR over ρ to yield a strictly positive slope at R &lt; C.

**Wikipedia:** [Error exponent](https://en.wikipedia.org/wiki/Error_exponent). It says: “Formally, it is defined as the limiting ratio of the negative logarithm of the error probability to the block length of the code for large block lengths.”

**Sources:**

- R. G. Gallager, A Simple Derivation of the Coding Theorem and Some Applications, IEEE Trans. Inf. Theory 11 (1965) 3–18
- R. G. Gallager, Information Theory and Reliable Communication (1968)

### Reed–Muller polynomial evaluations make their duals Reed–Muller codes

**Remember:** Evaluating degree ≤ r binary polynomials on 𝔽₂ᵐ makes low-degree products sum to zero, giving RM(m−r−1, m).

*True by definition.* Rank \#8182. MSC 94B05 (Linear codes (general theory)). arXiv cs.IT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Reed–Muller code RM(r, m) is a binary code of length 2ᵐ. Its words are the value tables of the polynomials in m variables of degree at most r over the two-element field. A value table lists the values at all 2ᵐ points of the binary cube in a fixed order.

**Problem.** For 0 ≤ r &lt; m, the dual of RM(r, m) is RM(m − r − 1, m). The dual is the set of words orthogonal to every codeword.

**How the definition helps.** The dot product of two value tables is the sum over the cube of the product polynomial. The product of polynomials from the two codes has degree below m, so each of its monomials misses a variable. Such a monomial sums to zero over the cube, because the two values of the missing variable cancel, so the codes are orthogonal (our own proof). Squarefree monomials give bases, and complementing variable sets shows that the two dimensions add to 2ᵐ, so each code is the dual of the other.

**Wikipedia:** [Reed–Muller code](https://en.wikipedia.org/wiki/Reed%E2%80%93Muller_code). It says: “The dual code to RM(r,m) is RM(m-r-1,m).”

**Sources:** none listed.

### Consecutive roots of unity bound BCH minimum distance

**Remember:** Requiring code polynomials to vanish at α, α², …, α<sup>(d−1)</sup> forces a Vandermonde check of distance ≥ d.

*True by definition.* Rank \#6796. MSC 94B15 (Cyclic codes), 94B65. arXiv cs.IT, math.IT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let α be an element of multiplicative order n in a finite field F or in a larger field. Read a word of length n over F as a polynomial, with its symbols as coefficients. The narrow-sense BCH code of designed distance d is the set of words whose polynomials vanish at α, α², …, α<sup>(d−1)</sup>.

**Problem.** For 2 ≤ d ≤ n, any two distinct words of the narrow-sense BCH code of designed distance d differ in at least d positions.

**How the definition helps.** A difference of codewords has the same roots, so it suffices that no nonzero codeword has s &lt; d nonzero coefficients (our own). For such a word, the first s root equations form a square matrix with entries (αʲ)ⁱ, where j runs over the nonzero positions. Dividing each column by αʲ gives a Vandermonde matrix on the nodes αʲ, which are distinct because α has order n. Its determinant is nonzero, so every coefficient vanishes, a contradiction.

**Wikipedia:** [BCH code](https://en.wikipedia.org/wiki/BCH_code). It says: “A BCH code has minimal Hamming distance at least d.”

**Sources:** none listed.

### Bipartite Tanner graphs make belief propagation exact on cycle-free codes

**Remember:** Linking variables to parity checks in a bipartite graph makes message-passing exact when the graph has no cycles.

*Makes the theorem clean to state or prove.* Rank \#9968. MSC 94B05 (Linear codes (general theory)), 94B35. arXiv cs.IT, math.IT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Tanner graph of a parity-check matrix H is the bipartite graph joining variable node j to check node i whenever H<sub>ij</sub> ≠ 0.

**Problem.** On a cycle-free Tanner graph, local belief-propagation message passing computes exact bitwise maximum a posteriori probabilities (though cycle-free binary codes cannot simultaneously achieve positive rate and linear distance).

**How the definition helps.** Without cycles, removing any edge splits the graph into independent subtrees, so incoming messages to a node carry statistically independent evidence from disjoint observations (our own). Multiplying subtree likelihoods therefore yields exact marginals, whereas short cycles correlate messages (our own).

**Wikipedia:** [Tanner graph](https://en.wikipedia.org/wiki/Tanner_graph). It says: “The coding algorithm for Tanner graphs is extremely efficient in practice, although it is not guaranteed to converge except for cycle-free graphs, which are known not to admit asymptotically good codes.”

**Sources:**

- R. M. Tanner, A Recursive Approach to Low Complexity Codes, IEEE Trans. Inf. Theory 27 (1981) 533–547
- R. G. Gallager, Low-Density Parity-Check Codes, IRE Trans. Inf. Theory 8 (1962) 21–28

### Set partitioning gives trellis-coded modulation gain without extra bandwidth

**Remember:** Partitioning a constellation into nested subsets of growing distance lets coding protect only the fragile bits.

*Makes the theorem clean to state or prove.* Rank \#8168. MSC 94B12 (Combined modulation schemes (including trellis codes) in coding theory), 94B10. arXiv cs.IT, eess.SP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Ungerboeck's mapping by set partitioning recursively splits a doubled signal constellation into nested subsets whose minimum intra-subset Euclidean distance strictly increases at each level, selecting subsets with a convolutional code and points within subsets by uncoded bits.

**Problem.** Trellis-coded modulation achieves 3–6 dB of asymptotic Euclidean coding gain over uncoded modulation at the same bit rate and symbol rate, requiring zero bandwidth expansion.

**How the definition helps.** Doubling the constellation size absorbs the rate-r/(r + 1) parity redundancy without raising symbol rate, while set partitioning pushes uncoded parallel transitions far apart in Euclidean space (our own). The convolutional trellis then protects only the closely spaced subset-selection bits, raising minimum free squared Euclidean distance.

**Wikipedia:** [Trellis coded modulation](https://en.wikipedia.org/wiki/Trellis_coded_modulation). It says: “Ungerboeck's unique contribution is to apply the parity check for each symbol, instead of the older technique of applying it to the bit stream then modulating the bits. He called the key idea mapping by set partitions.”

**Sources:**

- G. Ungerboeck, Channel Coding with Multilevel/Phase Signals, IEEE Trans. Inf. Theory 28 (1982) 55–67

### Soliton degree distributions let rateless LT codes decode by XOR peeling

**Remember:** Sampling XOR packet degrees from a soliton law keeps a degree-1 ripple alive so peeling recovers all k blocks.

*Makes the theorem clean to state or prove.* Rank \#9428. MSC 94B60 (Other types of codes), 94B35. arXiv cs.IT, cs.DS. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Luby transform (LT) code is a rateless erasure code generating each output packet as the XOR of d uniformly chosen source blocks, with degree d drawn from a soliton distribution designed to release new degree-1 packets steadily.

**Problem.** From any k + O(√k ln²(k/δ)) received packets, iterative XOR peeling of degree-1 packets recovers all k source symbols with probability at least 1 − δ in O(k ln k) operations.

**How the definition helps.** Peeling works because XORing a recovered block M<sub>i</sub> into every neighboring packet cancels M<sub>i</sub> (since A ⊕ A = 0) and drops its degree by 1 (our own). The robust soliton distribution calibrates expected degree-1 releases so the active ripple never empties before all k symbols are uncovered.

**Wikipedia:** [Luby transform code](https://en.wikipedia.org/wiki/Luby_transform_code), [Fountain code](https://en.wikipedia.org/wiki/Fountain_code). It says: “This decoding procedure works because A ⊕ A = 0 for any bit string A. After d − 1 distinct blocks have been exclusive-ored into a packet of degree d, the original unencoded content of the unmatched block is all that remains.”

**Sources:**

- M. Luby, LT Codes, Proc. 43rd IEEE FOCS (2002) 271–280

### Pole budgets on algebraic curves bound AG code distance

**Remember:** Evaluating curve functions with at most m poles allows at most m zeros, forcing distance ≥ n − m.

*True by definition.* Rank \#10496. MSC 94B27 (Geometric methods (including applications of algebraic geometry) applied to coding theory), 94B65. arXiv math.IT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Take a smooth projective geometrically irreducible curve over a finite field, with n distinct rational points. An algebraic-geometry code evaluates at these points every rational function over that field whose only poles lie at other specified rational points. Each pole has a prescribed maximum order, and these maximum orders total m.

**Problem.** If m &lt; n, any two different codewords of the algebraic-geometry code differ in at least n − m positions.

**How the definition helps.** Two different codewords come from a nonzero difference function, which has a zero wherever they agree. A nonzero rational function has as many zeros as poles, counted with multiplicity over the algebraic closure, and this one has at most m poles. So the codewords agree at most at m of the n points (our own proof).

**Paper or page:** [Attaining Sudan's decoding radius with no genus penalty for algebraic geometry codes](https://arxiv.org/abs/2103.11188v2). It says: “d(C) ≥ n − deg G”

**Sources:** none listed.

### Repair locality r imposes a Singleton-like distance bound on storage codes

**Remember:** Requiring repair from at most r symbols reserves local parities and tightens Singleton to d ≤ n − k − ⌈k/r⌉ + 2.

*True by definition.* Rank \#12100. MSC 94B60 (Other types of codes), 94B65. arXiv cs.IT, math.CO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An \[n, k, d, r\]<sub>q</sub> locally recoverable code (LRC) is an \[n, k, d\] linear code in which every coordinate c<sub>i</sub> is a function of at most r other codeword coordinates.

**Problem.** Any \[n, k, d, r\] locally recoverable code satisfies the Singleton-like upper bound d ≤ n − k − ⌈k/r⌉ + 2, trading global erasure resilience directly against local repair bandwidth.

**How the definition helps.** Greedily collecting repair groups of size at most r + 1 until the span reaches dimension k − 1 adds at most r new information degrees per group while consuming one redundant local parity per group (our own). Deleting the resulting set of at most k − 1 + ⌈k/r⌉ − 1 coordinates still leaves a nonzero codeword supported on the remaining positions, bounding d.

**Wikipedia:** [Locally recoverable code](https://en.wikipedia.org/wiki/Locally_recoverable_code). It says: “An \[n,k,d,r\]q LRC is an \[n,k,d\]q linear code such that there is a function fi that takes as input i and a set of r other coordinates of a codeword c=(c1,…,cn)∈C different from ci, and outputs ci.”

**Sources:**

- P. Gopalan, C. Huang, H. Simitci and S. Yekhanin, On the Locality of Codeword Symbols, IEEE Trans. Inf. Theory 58 (2012) 6925–6934
- I. Tamo and A. Barg, A Family of Optimal Locally Recoverable Codes, IEEE Trans. Inf. Theory 60 (2014) 4661–4676

### Linear network coding reaches the min-cut multicast bound on graphs

**Remember:** Forwarding finite-field linear combinations at relay nodes turns multicast capacity into nonzero determinants.

*True by definition.* Rank \#7387. MSC 94C15 (Applications of graph theory to circuits and networks), 94A05, 68M10. arXiv cs.IT, cs.NI. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** In linear network coding over a finite field 𝔽<sub>q</sub>, each intermediate node transmits linear combinations of its incoming edge symbols rather than forwarding unaltered copies.

**Problem.** For a single source multicasting to multiple receivers on a directed acyclic network, linear network coding over a sufficiently large field simultaneously achieves the minimum-cut capacity to every receiver.

**How the definition helps.** Each receiver sees a linear map M<sub>t</sub>(x) of the source vector whose determinant is a polynomial in the local coding coefficients (our own). Having min-cut ≥ h guarantees each det(M<sub>t</sub>) is not identically zero, so over a large field the product ∏ det(M<sub>t</sub>) has a nonzero point where every receiver decodes simultaneously (our own).

**Wikipedia:** [Linear network coding](https://en.wikipedia.org/wiki/Linear_network_coding). It says: “It has been proven that, theoretically, linear coding is enough to achieve the upper bound in multicast problems with one source.”

**Sources:**

- R. Ahlswede, N. Cai, S.-Y. R. Li and R. W. Yeung, Network Information Flow, IEEE Trans. Inf. Theory 46 (2000) 1204–1216
- S.-Y. R. Li, R. W. Yeung and N. Cai, Linear Network Coding, IEEE Trans. Inf. Theory 49 (2003) 371–381

### Lossless LC one-ports force strictly increasing reactance with alternating poles

**Remember:** Purely reactive LC one-ports have dX/dω &gt; 0 everywhere, forcing simple alternating poles and zeros on the jω-axis.

*Makes the theorem clean to state or prove.* Rank \#9783. MSC 94C05 (Analytic circuit theory), 30D15. arXiv eess.SY, math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A passive lossless one-port is a finite network composed solely of ideal positive inductors and capacitors, whose driving-point impedance Z(jω) = jX(ω) is purely imaginary on the frequency axis.

**Problem.** Foster's reactance theorem states that the reactance X(ω) strictly increases with frequency wherever finite, so its poles and zeros are all simple and strictly alternate, yielding exact canonical ladder/series-parallel synthesis.

**How the definition helps.** By Tellegen's energy identity, dX/dω equals four times the total stored magnetic plus electric energy divided by squared port current, which is strictly positive (our own). A rational odd function with strictly positive slope between every pair of poles must cross zero exactly once between adjacent poles, forcing interlacing and positive residues.

**Wikipedia:** [Foster's reactance theorem](https://en.wikipedia.org/wiki/Foster%27s_reactance_theorem). It says: “The theorem states that the reactance of a passive, lossless two-terminal (one-port) network always strictly monotonically increases with frequency.”

**Sources:**

- R. M. Foster, A Reactance Theorem, Bell System Technical Journal 3 (1924) 259–267

### Positive-real functions characterize all passive RLC one-port impedances

**Remember:** Requiring Re Z(s) ≥ 0 on Re(s) &gt; 0 and real Z on ℝ₊ exactly characterizes passive RLC one-port impedances.

*True by definition.* Rank \#10347. MSC 94C05 (Analytic circuit theory), 30C10, 47N70. arXiv eess.SY, math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A rational complex function Z(s) is positive-real if it is real on the positive real axis and satisfies Re Z(s) ≥ 0 whenever Re(s) &gt; 0.

**Problem.** Brune / Bott–Duffin theorem: a rational function Z(s) is realizable as the driving-point impedance of a finite network of passive resistors, inductors, and capacitors if and only if Z(s) is positive-real.

**How the definition helps.** Passivity forces average power Re(V\* I) ≥ 0 in the right half-plane, making every passive RLC impedance positive-real automatically (our own). Conversely, positive-realness is preserved under series/parallel extraction and Richard's transformation, letting Bott–Duffin induction synthesize any rational positive-real Z(s) (our own).

**Wikipedia:** [Positive-real function](https://en.wikipedia.org/wiki/Positive-real_function). It says: “Z(s) is realisable as a one-port rational impedance if and only if it meets the PR condition. Realisable in this sense means that the impedance can be constructed from a finite (hence rational) number of discrete ideal passive linear elements”

**Sources:**

- O. Brune, Synthesis of a Finite Two-Terminal Network Whose Driving-Point Impedance is a Prescribed Function of Frequency, J. Math. Phys. 10 (1931) 191–236
- R. Bott and R. J. Duffin, Impedance Synthesis without Use of Transformers, J. Appl. Phys. 20 (1949) 816

### Strength-t orthogonal arrays test every t-way circuit interaction in λvᵗ runs

**Remember:** Covering every t columns with all vᵗ tuples equally often guarantees t-way circuit fault coverage in λvᵗ runs.

*True by definition.* Rank \#3983. MSC 94C30 (Applications of design theory to circuits and networks), 94C12, 05B15. arXiv math.CO, cs.AR. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An orthogonal array OA(N, k, v, t) of strength t and index λ is an N × k table over v symbols such that every selection of t columns contains each of the vᵗ ordered t-tuples exactly λ times (so N = λvᵗ).

**Problem.** Using the rows of a strength-t orthogonal array as circuit test vectors detects every fault triggered by any combination of up to t interacting inputs using λvᵗ tests instead of all vᵏ exhaustive inputs.

**How the definition helps.** Because any fault depending on a subset S of at most t input wires is activated by some tuple in {0, …, v − 1}<sup>\|S\|</sup>, the strength-t projection property guarantees that exact tuple appears in λ rows of the test suite (our own). Combinatorial design constructions pack exponentially many columns k into a single array.

**Wikipedia:** [Orthogonal array](https://en.wikipedia.org/wiki/Orthogonal_array), [All-pairs testing](https://en.wikipedia.org/wiki/All-pairs_testing). It says: “For t ≤ k, an orthogonal array of type (N, k, v, t) – an OA(N, k, v, t) for short – is an N × k array whose entries are chosen from a set X with v points (a v-set) such that in every subset of t columns of the array, every t-tuple of points of X is repeated the same number of times.”

**Sources:**

- A. S. Hedayat, N. J. A. Sloane and J. Stufken, Orthogonal Arrays: Theory and Applications (1999)
- C. J. Colbourn, Combinatorial Aspects of Covering Arrays, Le Matematiche 59 (2004) 125–172

### Coordinate influence equals spectral degree weight and bounds variance

**Remember:** Defining Inf<sub>i</sub>(f) = Pr\[f(x) ≠ f(x<sup>(⊕i)</sup>)\] gives total influence ∑ \|S\| f̂(S)² ≥ ∑<sub>S≠∅</sub> f̂(S)² = Var(f) in one line.

*True by definition.* Rank \#10940. MSC 94D10 (Boolean functions), 05D40. arXiv cs.CC, math.CO. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For f: {−1, 1}ⁿ → {−1, 1}, the influence Inf<sub>i</sub>(f) of coordinate i is the probability that flipping x<sub>i</sub> changes f(x), and total influence (average sensitivity) is I(f) = ∑<sub>i</sub> Inf<sub>i</sub>(f).

**Problem.** Every Boolean function satisfies Inf<sub>i</sub>(f) = ∑<sub>S∋i</sub> f̂(S)² and I(f) = ∑<sub>S</sub> \|S\| f̂(S)², immediately proving the discrete Poincaré inequality Var(f) ≤ I(f).

**How the definition helps.** Flipping x<sub>i</sub> negates exactly those parity characters χ<sub>S</sub> with i ∈ S, so ½(f(x) − f(x<sup>(⊕i)</sup>)) = ∑<sub>S∋i</sub> f̂(S) χ<sub>S</sub>(x) (our own). Taking the squared norm via Parseval gives Inf<sub>i</sub>(f) = ∑<sub>S∋i</sub> f̂(S)²; summing over i weights each S by \|S\| ≥ 1 for S ≠ ∅, which immediately dominates Var(f) = ∑<sub>S≠∅</sub> f̂(S)² (our own).

**Wikipedia:** [Analysis of Boolean functions](https://en.wikipedia.org/wiki/Analysis_of_Boolean_functions). It says: “The total influence of a Boolean function is also the average sensitivity of the function. The sensitivity of a Boolean function f at a given point is the number of coordinates i such that if we flip the i'th coordinate, the value of the function changes.”

**Sources:**

- R. O'Donnell, Analysis of Boolean Functions (2014)

### Flat Walsh spectra make bent functions achieve maximum nonlinearity

**Remember:** Flat Walsh magnitudes \|f̂(S)\| = 2<sup>(−n/2)</sup> hit Parseval's lower bound, maximizing distance to all affine functions.

*True by definition.* Rank \#9848. MSC 94D10 (Boolean functions), 94A60. arXiv cs.CR, math.CO. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Boolean function f: {−1, 1}ⁿ → {−1, 1} in even n = 2k variables is bent if all 2ⁿ of its Walsh–Hadamard Fourier coefficients have identical magnitude \|f̂(S)\| = 2<sup>(−n/2)</sup>.

**Problem.** Bent functions uniquely attain the maximum possible nonlinearity 2<sup>(n−1)</sup> − 2<sup>(n/2 − 1)</sup> (Hamming distance to the set of all affine Boolean functions), and every nonzero directional derivative of a bent function is balanced.

**How the definition helps.** Parseval's identity ∑ f̂(S)² = 1 over 2ⁿ terms forces max<sub>S</sub> \|f̂(S)\| ≥ 2<sup>(−n/2)</sup>, with equality precisely when all magnitudes are equal (our own). Because Hamming distance to the nearest affine function is 2<sup>(n−1)</sup>(1 − max<sub>S</sub> \|f̂(S)\|), a flat spectrum maximizes nonlinearity directly (our own).

**Wikipedia:** [Bent function](https://en.wikipedia.org/wiki/Bent_function). It says: “A bent function is a Boolean function that is maximally non-linear; it is as different as possible from the set of all linear and affine functions when measured by Hamming distance between truth tables.”

**Sources:**

- O. S. Rothaus, On "Bent" Functions, Journal of Combinatorial Theory, Series A 20 (1976) 300–305

### Order-m correlation immunity caps algebraic degree at n − m

**Remember:** Statistical independence from any m inputs zeroes low-weight Walsh modes and forces Siegenthaler's m + d ≤ n.

*Makes the theorem clean to state or prove.* Rank \#11558. MSC 94D10 (Boolean functions), 94A60. arXiv cs.CR, math.CO. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Boolean function f : 𝔽₂ⁿ → 𝔽₂ is m-th order correlation-immune if its output f(X₁, …, Xₙ) for uniform independent inputs is statistically independent of every subset of at most m input variables.

**Problem.** Siegenthaler's inequality states that an n-variable m-th order correlation-immune Boolean function has algebraic degree d ≤ n − m (and d ≤ n − m − 1 if f is balanced and m &lt; n − 1).

**How the definition helps.** Statistical independence from every m-subset is equivalent via Xiao–Massey's theorem to the Walsh–Hadamard transform vanishing on all nonzero masks of weight 1 ≤ w ≤ m (our own). That spectral vanishing forces every (n − m)-dimensional subcube restriction of f to have the same weight parity, capping the algebraic normal form degree at n − m.

**Wikipedia:** [Correlation immunity](https://en.wikipedia.org/wiki/Correlation_immunity). It says: “Siegenthaler showed that the correlation immunity m of a Boolean function of algebraic degree d of n variables satisfies m + d ≤ n; for a given set of input variables, this means that a high algebraic degree will restrict the maximum possible correlation immunity.”

**Sources:**

- T. Siegenthaler, Correlation-Immunity of Nonlinear Combining Functions for Cryptographic Applications, IEEE Trans. Inf. Theory 30 (1984) 776–780
- G.-Z. Xiao and J. L. Massey, A Spectral Characterization of Correlation-Immune Combining Functions, IEEE Trans. Inf. Theory 34 (1988) 569–571

### Left-continuous t-norms admit a unique residuum making fuzzy modus ponens valid

**Remember:** Defining x ⇒ z = sup{y : x ∗ y ≤ z} via left-continuity gives the exact adjunction for fuzzy modus ponens.

*True by definition.* Rank \#10934. MSC 94D05 (Fuzzy sets and logic (in connection with information, communication, or circuits theory)), 03B52. arXiv math.LO, cs.LO. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a left-continuous t-norm ∗ on \[0, 1\], its residuum (R-implication) is defined by x ⇒ z = sup{y ∈ \[0, 1\] : x ∗ y ≤ z}.

**Problem.** Left-continuity of ∗ is necessary and sufficient for the residuation equivalence x ∗ y ≤ z ⇔ y ≤ (x ⇒ z) to hold universally, making ⇒ the unique weakest implication validating fuzzy modus ponens x ∗ (x ⇒ z) ≤ z.

**How the definition helps.** Left-continuity guarantees that the supremum over {y : x ∗ y ≤ z} is attained inside the set, so x ∗ (x ⇒ z) ≤ z holds directly by definition (our own). Any binary operation obeying the adjunction is forced to coincide with this supremum, turning t-norm fuzzy logics into complete residuated lattices.

**Wikipedia:** [T-norm fuzzy logics](https://en.wikipedia.org/wiki/T-norm_fuzzy_logics), [Residuated lattice](https://en.wikipedia.org/wiki/Residuated_lattice). It says: “The residuum of a left-continuous t-norm thus can be characterized as the weakest function that makes the fuzzy modus ponens valid, which makes it a suitable truth function for implication in fuzzy logic.”

**Sources:**

- P. Hájek, Metamathematics of Fuzzy Logic (1998)
- F. Esteva and L. Godo, Monoidal t-norm Based Logic: Towards a Logic for Left-Continuous t-norms, Fuzzy Sets and Systems 124 (2001) 271–288

### Universally composable security holds inside any larger protocol

**Remember:** Quantifying over arbitrary interactive environments absorbs any outer protocol into the environment test.

*Makes the theorem clean to state or prove.* Rank \#13364. MSC 94A60 (Cryptography), 68M25. arXiv cs.CR. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** Universally composable security compares a protocol with an ideal functionality, a trusted party that performs the task. The protocol securely emulates the ideal functionality if each efficient attacker on the protocol has an efficient simulator that attacks the ideal functionality instead. No efficient environment, which supplies inputs, reads outputs and talks freely with the attacker, can tell the two cases apart.

**Problem.** Take any efficient surrounding protocol that calls an ideal functionality and meets session conditions that we omit. Replacing each call with a securely emulating protocol gives a protocol that securely emulates the original one.

**How the definition helps.** The surrounding protocol can be folded into the environment, which the definition already quantifies over (our own summary of Canetti's proof). So a larger system that told real from ideal would be an environment that does so. Stand-alone security gives no such guarantee.

**Wikipedia:** [Universal composability](https://en.wikipedia.org/wiki/Universal_composability). It says: “Protocols remain secure even if arbitrarily composed with other instances of the same or other protocols.”

**Sources:**

- [R. Canetti, Universally composable security: a new paradigm for cryptographic protocols, FOCS 2001](https://doi.org/10.1109/SFCS.2001.959888)

### Indistinguishability obfuscation escapes black-box impossibility

**Remember:** Asking only that equal-size equivalent circuits look alike avoids Barak et al.'s black-box impossibility.

*Rules out counterexamples.* Rank \#12743. MSC 94A60 (Cryptography), 68Q06. arXiv cs.CR, cs.CC. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** An indistinguishability obfuscator turns a circuit into an equivalent circuit of polynomially bounded size, where equivalent means that it computes the same function. Any two equivalent circuits of equal size must give computationally indistinguishable obfuscations. An inefficient indistinguishability obfuscator may take unbounded time.

**Problem.** Barak et al. showed that black-box obfuscation, which reveals no more than input–output access to the program, is impossible for some programs. Their counterexample does not apply to indistinguishability obfuscation, and an inefficient indistinguishability obfuscator exists for all circuits.

**How the definition helps.** Barak et al.'s counterexample leaks a property that every equivalent circuit shares, which breaks black-box security but not indistinguishability (our own explanation). An inefficient obfuscator outputs the first equivalent circuit in a fixed order by size, testing equivalence on all inputs. Equivalent circuits then have identical obfuscations.

**Wikipedia:** [Indistinguishability obfuscation](https://en.wikipedia.org/wiki/Indistinguishability_obfuscation), [Black-box obfuscation](https://en.wikipedia.org/wiki/Black-box_obfuscation). It says: “Barak et al. constructed a family of unobfuscatable programs, for which an efficient attacker can always learn more from any obfuscated code than from black-box access.”

**Sources:**

- [B. Barak, O. Goldreich, R. Impagliazzo, S. Rudich, A. Sahai, S. Vadhan and K. Yang, On the (im)possibility of obfuscating programs, Journal of the ACM 59 (2012)](https://doi.org/10.1145/2160158.2160159)

### Sibson α-mutual information obeys data processing

**Remember:** Defining Sibson information as min<sub>Q</sub> D\_α(P<sub>XY</sub> ‖ P<sub>X</sub> ⊗ Q) inherits data processing from Rényi divergence.

*True by definition. Confidence: medium.* Rank \#13227. MSC 94A17 (Measures of information, entropy). arXiv cs.IT, math.IT. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Let X and Y be finite random variables with joint law P, let Pₓ be the law of X, and fix α &gt; 0. Sibson information of order α is the least Rényi divergence of order α from P to Pₓ ⊗ Q, over all laws Q for Y. Rényi divergence measures how far one law is from another, and at order one it is relative entropy.

**Problem.** Let X, Y and Z have finitely many values, with Z depending on X only through Y. Then for every order α &gt; 0, Sibson information between X and Z is at most that between X and Y.

**How the definition helps.** The channel that keeps X and sends Y to Z maps the joint law of X and Y to that of X and Z. It maps each product Pₓ ⊗ Q to another product Pₓ ⊗ Q′. Rényi divergence cannot grow under a channel, so the minimizing product for Y gives an admissible value for Z no larger than the minimum (our own proof).

**Paper or page:** [Sibson α-Mutual Information and Its Variational Representations](https://arxiv.org/abs/2405.08352v2). It says: “Data processing inequality: Let X,Y,Z be three random variables jointly distributed”

**Sources:**

- [Sibson α-Mutual Information and Its Variational Representations, Theorem 4.1](https://arxiv.org/abs/2405.08352v2)

### Gabidulin linearized polynomials attain the rank Singleton bound

**Remember:** Evaluating q-polynomials of q-degree &lt; k bounds kernel dimension by k − 1, forcing rank distance n − k + 1.

*True by definition. Confidence: medium.* Rank \#13306. MSC 94B05 (Linear codes (general theory)), 94B65. arXiv cs.IT, math.IT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let K be a degree-m extension of the field with q elements, which we call the small field. Choose n points of K that are linearly independent over the small field, with 1 ≤ k ≤ n ≤ m. The Gabidulin code of dimension k evaluates at these points all polynomials ∑ᵢ aᵢ x<sup>(qⁱ)</sup> with 0 ≤ i &lt; k and coefficients in K.

**Problem.** Every nonzero word of the Gabidulin code of dimension k has rank at least n − k + 1. The rank of a word is the dimension of the span of its entries over the small field.

**How the definition helps.** Each polynomial of the code is a linear map of K over the small field. A nonzero one has at most q<sup>(k−1)</sup> roots, so its kernel has dimension at most k − 1. Rank and nullity on the n-dimensional span of the points give an image of dimension at least n − (k − 1) (our own proof). That image is the span of the codeword's entries.

**Paper or page:** [On the list decodability of rank-metric codes containing Gabidulin codes](https://arxiv.org/abs/2103.07547v1). It says: “be a generalized Gabidulin code with minimum distance d = n − k + 1”

**Sources:** none listed.

### Lifting matrices to graph subspaces doubles their rank distance

**Remember:** Mapping A to row(\[I A\]) gives intersection dimension m − rank(A − B), so subspace distance equals 2 rank(A − B).

*True by definition.* Rank \#13328. MSC 94B60 (Other types of codes), 94B05. arXiv cs.IT, math.IT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The graph of an m-by-n matrix A over a field is the space of pairs (x, xA), where x runs over the row vectors of length m. It is the row space of the block matrix \[I A\], and it has dimension m.

**Problem.** The subspace distance between subspaces U and V is dim U + dim V − 2 dim(U ∩ V). For two matrices of the same size, the subspace distance between their graphs is twice the rank of their difference.

**How the definition helps.** The graphs of A and B share exactly the pairs with xA = xB, that is, with x in the left kernel of A − B. By rank and nullity the intersection has dimension m − rank(A − B). So the subspace distance is 2m − 2(m − rank(A − B)) = 2 rank(A − B) (our own).

**Paper or page:** [On the list decodability of rank-metric codes containing Gabidulin codes](https://arxiv.org/abs/2103.07547v1). It says: “is a constant dimension subspace code with parameters”

**Sources:** none listed.
